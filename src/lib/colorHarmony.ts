export type SkinUndertone = "calido" | "frio" | "neutro";

export interface ColorHarmonyReport {
  subtono: SkinUndertone;
  etiquetaSubtono: string;
  puntuacion: number;
  titulo: string;
  detalle: string;
}

const GARMENT_COLOR_PROFILE: Record<
  string,
  { tone: "frio" | "calido" | "neutro"; label: string }
> = {
  "vestido-largo-celeste-hielo": { tone: "frio", label: "Celeste Hielo" },
  "enterito-strapless-negro": { tone: "neutro", label: "Negro Clásico" },
  "vestido-corset-purpura-gala": { tone: "frio", label: "Púrpura Profundo" },
  "vestido-estampado-abstracto-bn": { tone: "neutro", label: "Blanco & Negro" },
  "vestido-lila-lentejuelas": { tone: "frio", label: "Lila Luminoso" },
  "vestido-negro-brillos-drapeado": { tone: "neutro", label: "Negro Brillos" },
  "vestido-terracota-detalle-dorado": { tone: "calido", label: "Terracota Dorado" },
  "conjunto-adidas-rosado": { tone: "frio", label: "Rosa Empolvado" },
  "conjunto-tennis-azul-marino": { tone: "neutro", label: "Azul Marino" },
  "conjunto-adidas-negro-clasico": { tone: "neutro", label: "Negro & Blanco" },
  "peto-nike-burdeo": { tone: "calido", label: "Burdeo Intenso" },
  "peto-under-armour-blanco": { tone: "neutro", label: "Blanco Puro" },
  "peto-nike-negro": { tone: "neutro", label: "Negro Mate" },
  "peto-adidas-negro": { tone: "neutro", label: "Negro Clásico" },
};

/**
 * Analiza en el navegador el subtono aproximado desde la región superior-central
 * de la fotografía subida (sin enviar datos ni gastar cuota externa).
 */
export async function detectUndertoneFromDataUrl(
  dataUrl: string
): Promise<SkinUndertone> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        const size = 64;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve("neutro");

        ctx.drawImage(img, 0, 0, size, size);
        // Zona aproximada de rostro / cuello (x: 30%..70%, y: 12%..40%)
        const data = ctx.getImageData(18, 8, 28, 18).data;
        let rSum = 0;
        let gSum = 0;
        let bSum = 0;
        let count = 0;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          // Filtrar fondo blanco puro o negro puro
          if (r + g + b < 710 && r + g + b > 120) {
            rSum += r;
            gSum += g;
            bSum += b;
            count += 1;
          }
        }

        if (count === 0) return resolve("neutro");
        const avgR = rSum / count;
        const avgB = bSum / count;
        const diff = avgR - avgB;

        if (diff > 34) return resolve("calido");
        if (diff < 16) return resolve("frio");
        return resolve("neutro");
      } catch {
        return resolve("neutro");
      }
    };
    img.onerror = () => resolve("neutro");
    img.src = dataUrl;
  });
}

export function buildColorHarmonyReport(
  slug: string,
  subtono: SkinUndertone
): ColorHarmonyReport {
  const profile = GARMENT_COLOR_PROFILE[slug] ?? {
    tone: "neutro",
    label: "Tono Boutique",
  };

  const etiquetaSubtono =
    subtono === "calido"
      ? "Subtono Cálido"
      : subtono === "frio"
      ? "Subtono Frío"
      : "Subtono Neutro";

  if (profile.tone === "neutro" || subtono === "neutro" || profile.tone === subtono) {
    return {
      subtono,
      etiquetaSubtono,
      puntuacion: 96,
      titulo: `${profile.label} armoniza muy bien con tu piel`,
      detalle: `Tu ${etiquetaSubtono.toLowerCase()} equilibra naturalmente el tono ${profile.label.toLowerCase()}, aportando luminosidad al rostro sin endurecer las facciones.`,
    };
  }

  return {
    subtono,
    etiquetaSubtono,
    puntuacion: 88,
    titulo: `Contraste elegante con ${profile.label}`,
    detalle: `El tono ${profile.label.toLowerCase()} genera un contraste sofisticado frente a tu ${etiquetaSubtono.toLowerCase()}. Combínalo con accesorios dorados o perlas para equilibrar el look.`,
  };
}
