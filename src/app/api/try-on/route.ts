import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import zlib from "node:zlib";
import { Client } from "@gradio/client";
import { getProductBySlug } from "@/data/products";

export const maxDuration = 120;

// Caché simple en memoria para evitar gastar cuota si una clienta reintenta la misma foto + prenda
const tryOnCache = new Map<string, string>();

type GarmentSilhouette = "crop_top" | "two_piece_set" | "full_dress";

interface GarmentAnalysis {
  silhouette: GarmentSilhouette;
  isFullBody: boolean;
  promptDescription: string;
}

/**
 * Analiza el tipo de prenda antes de enviarla al probador IA para:
 * - Petos (crop_top): evitar que el elástico/logo baje a la cadera y reemplazar la polera previa.
 * - Conjuntos (two_piece_set): vestir top + pantalón/falda en conjunto.
 * - Vestidos/Enteritos (full_dress): cubrir torso y piernas de forma continua.
 */
function analyzeGarmentForTryOn(
  producto: { nombre: string; categoria: string; descripcionBreve: string },
  bodyContext?: string
): GarmentAnalysis {
  const nameLower = producto.nombre.toLowerCase();
  const fitNote = bodyContext ? ` Fit context: ${bodyContext}.` : "";

  if (nameLower.includes("peto")) {
    return {
      silhouette: "crop_top",
      isFullBody: false,
      promptDescription: `Short cropped athletic sports bra (${producto.nombre}) ending right under the bust above the waist, with the elastic logo band sitting cleanly at the ribcage, NOT extending to the hips. Remove any underlying t-shirt sleeves or hem completely and expose natural midriff/waist.${fitNote}`,
    };
  }

  if (nameLower.includes("conjunto")) {
    return {
      silhouette: "two_piece_set",
      isFullBody: true,
      promptDescription: `Complete matching two-piece athletic outfit (${producto.nombre}) including both the top and matching high-waisted bottoms/skirt covering upper torso and legs.${fitNote}`,
    };
  }

  return {
    silhouette: "full_dress",
    isFullBody: true,
    promptDescription: `Full length women's dress or jumpsuit (${producto.nombre}) covering upper torso and lower legs seamlessly. ${producto.descripcionBreve}${fitNote}`,
  };
}
function getHfTokens(): (`hf_${string}` | undefined)[] {
  const multi = process.env.HF_TOKENS
    ?.split(",")
    .map((t) => t.trim())
    .filter((t): t is `hf_${string}` => t.startsWith("hf_"));
  if (multi && multi.length > 0) return multi;

  const single = process.env.HF_TOKEN?.trim();
  if (single && single.startsWith("hf_")) return [single as `hf_${string}`];

  return [undefined];
}

/**
 * Genera una máscara PNG RGBA (768x1024) que cubre torso y piernas (y=22%..92%, x=22%..78%)
 * para que IDM-VTON reemplace vestido completo o conjunto (arriba y abajo) cuando is_checked=false.
 */
function createFullBodyMaskPng(): Buffer {
  const w = 768;
  const h = 1024;
  const rgba = Buffer.alloc(w * h * 4, 0);
  const yStart = Math.floor(h * 0.22);
  const yEnd = Math.floor(h * 0.92);
  const xStart = Math.floor(w * 0.22);
  const xEnd = Math.floor(w * 0.78);

  for (let y = yStart; y < yEnd; y++) {
    for (let x = xStart; x < xEnd; x++) {
      const idx = (y * w + x) * 4;
      rgba[idx] = 255;
      rgba[idx + 1] = 255;
      rgba[idx + 2] = 255;
      rgba[idx + 3] = 255;
    }
  }

  function crc32(buf: Buffer): number {
    let c = 0xffffffff;
    for (let i = 0; i < buf.length; i++) {
      c ^= buf[i];
      for (let k = 0; k < 8; k++) {
        c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
      }
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function chunk(type: string, data: Buffer): Buffer {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const t = Buffer.from(type);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
    return Buffer.concat([len, t, data, crc]);
  }

  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

/**
 * ============================================================================
 * ROUTE HANDLER: VIRTUAL TRY-ON (/api/try-on)
 * ============================================================================
 * Soporta 4 niveles automáticos:
 * 1. VTON Externo (VTON_API_URL + VTON_API_KEY): FASHN AI, Replicate, etc.
 * 2. Gemini Image Synthesis (GEMINI_API_KEY con facturación activa).
 * 3. IDM-VTON Gratuito (yisol/IDM-VTON vía Hugging Face Gradio): 100% gratis,
 *    sin API key ni tarjeta, viste directamente la fotografía de la clienta.
 * 4. Modo Comparativo de respaldo si el espacio público estuviera saturado.
 */

interface TryOnRequestBody {
  productSlug?: string;
  recommendedSize?: string;
  userImageDataUrl?: string;
  bodyContext?: string;
}

function parseDataUrl(
  dataUrl: string
): { mimeType: string; base64: string; buffer: Buffer } | null {
  const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/.exec(dataUrl);
  if (!match) return null;
  const buffer = Buffer.from(match[2], "base64");
  return { mimeType: match[1], base64: match[2], buffer };
}

async function loadGarmentBuffer(
  imagePath: string,
  slug?: string
): Promise<{ mimeType: string; buffer: Buffer } | null> {
  try {
    if (slug) {
      const isolatedPath = path.join(
        process.cwd(),
        "public",
        "productos-tryon",
        `${slug}.jpg`
      );
      try {
        const buffer = await fs.readFile(isolatedPath);
        return { mimeType: "image/jpeg", buffer };
      } catch {
        // Si aún no existe versión aislada, usa la foto original
      }
    }
    if (imagePath.startsWith("/")) {
      const fullPath = path.join(process.cwd(), "public", imagePath.slice(1));
      const buffer = await fs.readFile(fullPath);
      const ext = path.extname(fullPath).toLowerCase();
      const mimeType = ext === ".png" ? "image/png" : "image/jpeg";
      return { mimeType, buffer };
    }
    const res = await fetch(imagePath);
    if (!res.ok) return null;
    const arrayBuffer = await res.arrayBuffer();
    const mimeType = res.headers.get("content-type") ?? "image/jpeg";
    return { mimeType, buffer: Buffer.from(arrayBuffer) };
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as TryOnRequestBody;
    const { productSlug, recommendedSize, userImageDataUrl, bodyContext } = body;

    if (!productSlug) {
      return NextResponse.json(
        { error: "Debes seleccionar una prenda del catálogo." },
        { status: 400 }
      );
    }

    const producto = getProductBySlug(productSlug);
    if (!producto) {
      return NextResponse.json(
        { error: "La prenda seleccionada no existe en el catálogo." },
        { status: 404 }
      );
    }

    const sizeLabel = recommendedSize ?? producto.tallasDisponibles[0];

    // Verificar caché por (prenda + hash de foto) para ahorrar cuota
    const cacheKey = userImageDataUrl
      ? `${producto.slug}:${crypto.createHash("sha256").update(userImageDataUrl).digest("hex").slice(0, 16)}`
      : null;

    if (cacheKey && tryOnCache.has(cacheKey)) {
      return NextResponse.json({
        mode: "live",
        resultImageUrl: tryOnCache.get(cacheKey),
        productName: producto.nombre,
        recommendedSize: sizeLabel,
        message: "Vista previa lista (recuperada al instante sin gastar cuota).",
      });
    }

    // ------------------------------------------------------------------------
    // MODO 1: API EXTERNA DEDICADA (FASHN AI / fal.ai / VTON_API_URL + VTON_API_KEY)
    // ------------------------------------------------------------------------
    const apiKey = process.env.VTON_API_KEY;
    const apiUrl = process.env.VTON_API_URL;
    const userImg = userImageDataUrl ? parseDataUrl(userImageDataUrl) : null;
    const garmentImg = await loadGarmentBuffer(producto.imagenes[0], producto.slug);
    const garmentAnalysis = analyzeGarmentForTryOn(producto, bodyContext);

    if (apiKey && apiUrl && userImageDataUrl && garmentImg) {
      const fashnCategory =
        garmentAnalysis.silhouette === "crop_top" ? "tops" : "one-pieces";
      const garmentDataUrl = `data:${garmentImg.mimeType};base64,${garmentImg.buffer.toString("base64")}`;

      // Soporte nativo para fal.ai (https://fal.run/fal-ai/fashn/tryon/v1.6)
      if (apiUrl.includes("fal.run")) {
        const falRes = await fetch(apiUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Key ${apiKey}`,
          },
          body: JSON.stringify({
            model_image: userImageDataUrl,
            garment_image: garmentDataUrl,
            category: fashnCategory,
            mode: "quality",
            garment_photo_type: "flat-lay",
          }),
        });

        if (falRes.ok) {
          const falData = (await falRes.json()) as {
            images?: Array<{ url?: string }>;
          };
          const outUrl = falData.images?.[0]?.url;
          if (outUrl) {
            if (cacheKey) tryOnCache.set(cacheKey, outUrl);
            return NextResponse.json({
              mode: "live",
              resultImageUrl: outUrl,
              productName: producto.nombre,
              recommendedSize: sizeLabel,
              message: "Prenda real aplicada en alta fidelidad.",
            });
          }
        }
      } else {
        // Soporte genérico / FASHN AI directo
        const externalResponse = await fetch(apiUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            person_image: userImageDataUrl,
            garment_image: garmentDataUrl,
            category: fashnCategory,
            size: sizeLabel,
          }),
        });

        if (externalResponse.ok) {
          const data = (await externalResponse.json()) as {
            resultImageUrl?: string;
            output?: string;
          };
          if (data.resultImageUrl || data.output) {
            return NextResponse.json({
              mode: "live",
              resultImageUrl: data.resultImageUrl ?? data.output,
              productName: producto.nombre,
              recommendedSize: sizeLabel,
              message: "Prenda aplicada con Virtual Try-On profesional.",
            });
          }
        }
      }
    }

    // ------------------------------------------------------------------------
    // MODO 2: GOOGLE GEMINI IMAGE SYNTHESIS (GEMINI_API_KEY con cuota activa)
    // ------------------------------------------------------------------------
    const geminiKey = process.env.GEMINI_API_KEY;

    if (geminiKey && userImg && garmentImg) {
      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Virtual fashion try-on: Dress the woman from the first photo in the exact "${producto.nombre}" garment shown in the second photo (recommended size ${sizeLabel}). Preserve her exact face, skin tone, hair, body proportions, pose, and background naturally. Return only the resulting photorealistic image.`,
                  },
                  {
                    inline_data: {
                      mime_type: userImg.mimeType,
                      data: userImg.base64,
                    },
                  },
                  {
                    inline_data: {
                      mime_type: garmentImg.mimeType,
                      data: garmentImg.buffer.toString("base64"),
                    },
                  },
                ],
              },
            ],
            generationConfig: {
              responseModalities: ["TEXT", "IMAGE"],
            },
          }),
        }
      );

      if (geminiRes.ok) {
        const geminiJson = (await geminiRes.json()) as {
          candidates?: Array<{
            content?: {
              parts?: Array<{
                inlineData?: { mimeType?: string; data?: string };
              }>;
            };
          }>;
        };

        const imagePart = geminiJson.candidates?.[0]?.content?.parts?.find(
          (p) => p.inlineData?.data
        );

        if (imagePart?.inlineData?.data) {
          const mime = imagePart.inlineData.mimeType ?? "image/png";
          return NextResponse.json({
            mode: "live",
            resultImageUrl: `data:${mime};base64,${imagePart.inlineData.data}`,
            productName: producto.nombre,
            recommendedSize: sizeLabel,
            message: "Prenda aplicada con síntesis visual IA sobre tu fotografía.",
          });
        }
      }
    }

    // ------------------------------------------------------------------------
    // MODO 3A: IDM-VTON (con HF_TOKENS — analiza silueta antes de vestir)
    // ------------------------------------------------------------------------
    const hfTokens = getHfTokens();
    const isFullBodyGarment = garmentAnalysis.isFullBody;

    let idmErrorNote: string | undefined;
    if (userImg && garmentImg) {
      for (const token of hfTokens) {
        try {
          const client = await Client.connect(
            "yisol/IDM-VTON",
            token ? { token } : undefined
          );
          const personBlob = new Blob([new Uint8Array(userImg.buffer)], {
            type: userImg.mimeType,
          });
          const garmBlob = new Blob([new Uint8Array(garmentImg.buffer)], {
            type: garmentImg.mimeType,
          });

          const layers = isFullBodyGarment
            ? [new Blob([new Uint8Array(createFullBodyMaskPng())], { type: "image/png" })]
            : [];

          const prediction = await client.predict("/tryon", {
            dict: {
              background: personBlob,
              layers,
              composite: null,
            },
            garm_img: garmBlob,
            garment_des: garmentAnalysis.promptDescription,
            is_checked: !isFullBodyGarment,
            is_checked_crop: false,
            denoise_steps: 35,
            seed: 42,
          });

          const outputs = prediction.data as Array<
            { url?: string; path?: string } | string
          >;
          const firstOutput = outputs?.[0];
          const outputUrl =
            typeof firstOutput === "string" ? firstOutput : firstOutput?.url;

          if (outputUrl) {
            const imgRes = await fetch(outputUrl);
            if (imgRes.ok) {
              const arrBuf = await imgRes.arrayBuffer();
              const contentType = imgRes.headers.get("content-type") ?? "image/png";
              const dataUri = `data:${contentType};base64,${Buffer.from(arrBuf).toString("base64")}`;
              if (cacheKey) tryOnCache.set(cacheKey, dataUri);

              return NextResponse.json({
                mode: "live",
                resultImageUrl: dataUri,
                productName: producto.nombre,
                recommendedSize: sizeLabel,
                message:
                  "Prenda aplicada conservando tu rostro, estatura y fondo original.",
              });
            }

            if (cacheKey) tryOnCache.set(cacheKey, outputUrl);
            return NextResponse.json({
              mode: "live",
              resultImageUrl: outputUrl,
              productName: producto.nombre,
              recommendedSize: sizeLabel,
              message:
                "Prenda aplicada conservando tu rostro, estatura y fondo original.",
            });
          }
        } catch {
          idmErrorNote =
            "Vista comparativa lista con tu análisis personalizado de talla y armonía de color.";
        }
      }
    }

    // ------------------------------------------------------------------------
    // MODO 3B: OOTDiffusion (respaldo si IDM-VTON no respondió)
    // ------------------------------------------------------------------------
    if (userImg && garmentImg && isFullBodyGarment) {
      for (const token of hfTokens) {
        if (!token) continue;
        try {
          const ootClient = await Client.connect("levihsu/OOTDiffusion", {
            token,
          });
          const personBlob = new Blob([new Uint8Array(userImg.buffer)], {
            type: userImg.mimeType,
          });
          const garmBlob = new Blob([new Uint8Array(garmentImg.buffer)], {
            type: garmentImg.mimeType,
          });

          const ootRes = await ootClient.predict("/process_dc", {
            vton_img: personBlob,
            garm_img: garmBlob,
            category: "Dress",
            n_samples: 1,
            n_steps: 30,
            image_scale: 2.2,
            seed: 42,
          });

          const items = ootRes.data as Array<Array<{ image?: { url?: string } }>>;
          const outUrl = items?.[0]?.[0]?.image?.url;
          if (outUrl) {
            const imgRes = await fetch(outUrl);
            if (imgRes.ok) {
              const arrBuf = await imgRes.arrayBuffer();
              const contentType = imgRes.headers.get("content-type") ?? "image/png";
              const dataUri = `data:${contentType};base64,${Buffer.from(arrBuf).toString("base64")}`;
              if (cacheKey) tryOnCache.set(cacheKey, dataUri);
              return NextResponse.json({
                mode: "live",
                resultImageUrl: dataUri,
                productName: producto.nombre,
                recommendedSize: sizeLabel,
                message:
                  "Look completo aplicado sobre tu silueta con OOTDiffusion.",
              });
            }
          }
        } catch {
          // Prueba el siguiente token si este alcanzó cuota
        }
      }
    }

    // ------------------------------------------------------------------------
    // MODO 4: RESPALDO COMPARATIVO (si no subió foto o el espacio gratuito está saturado)
    // ------------------------------------------------------------------------
    await new Promise((resolve) => setTimeout(resolve, 900));

    return NextResponse.json({
      mode: "demo",
      resultImageUrl: producto.imagenes[0],
      userPreviewUrl: userImageDataUrl ?? null,
      productName: producto.nombre,
      recommendedSize: sizeLabel,
      message:
        idmErrorNote ??
        "Sube tu fotografía en el Paso 2 para probar la prenda directamente sobre tu silueta.",
    });
  } catch {
    return NextResponse.json(
      { error: "No pudimos procesar la solicitud de prueba virtual." },
      { status: 400 }
    );
  }
}
