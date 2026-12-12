"use client";

import React, { useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Camera,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  Sparkles,
  Sun,
  Upload,
  UserCheck,
  Shirt,
} from "lucide-react";
import { getProductBySlug, getTryOnProducts } from "@/data/products";
import { recommendSizeForProduct } from "@/lib/sizing";
import {
  buildColorHarmonyReport,
  detectUndertoneFromDataUrl,
  type ColorHarmonyReport,
  type SkinUndertone,
} from "@/lib/colorHarmony";
import { formatCLP } from "@/config/boutique";
import { InstagramDMButton } from "@/components/InstagramDMButton";

interface TryOnResult {
  mode: "demo" | "live";
  resultImageUrl: string;
  productName: string;
  recommendedSize: string;
  message?: string;
}

export function VirtualTryOnClient() {
  const searchParams = useSearchParams();
  const slugParam = searchParams.get("producto");

  const tryOnProducts = useMemo(() => getTryOnProducts(), []);
  const initialProduct = useMemo(() => {
    if (slugParam) {
      const found = getProductBySlug(slugParam);
      if (found && found.aptoParaProbadorIA) return found;
    }
    return tryOnProducts[0];
  }, [slugParam, tryOnProducts]);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedSlug, setSelectedSlug] = useState(initialProduct.slug);

  // Medidas opcionales para Paso 1
  const [estaturaCm, setEstaturaCm] = useState<string>("");
  const [pesoKg, setPesoKg] = useState<string>("");
  const [bustoCm, setBustoCm] = useState<string>("");
  const [cinturaCm, setCinturaCm] = useState<string>("");
  const [caderaCm, setCaderaCm] = useState<string>("");
  const [tallaHabitual, setTallaHabitual] = useState<string>("S");
  const [preferenciaCalce, setPreferenciaCalce] = useState<
    "ajustado" | "normal" | "holgado"
  >("normal");

  // Foto de la clienta para Paso 2
  const [userImagePreview, setUserImagePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Estado de procesamiento y resultado para Paso 3
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<TryOnResult | null>(null);
  const [showOriginal, setShowOriginal] = useState(false);
  const [subtono, setSubtono] = useState<SkinUndertone>("neutro");

  const selectedProduct = useMemo(
    () => getProductBySlug(selectedSlug) ?? tryOnProducts[0],
    [selectedSlug, tryOnProducts]
  );

  const sizingRecommendation = useMemo(() => {
    return recommendSizeForProduct(selectedProduct, {
      estaturaCm: estaturaCm ? Number(estaturaCm) : undefined,
      pesoKg: pesoKg ? Number(pesoKg) : undefined,
      bustoCm: bustoCm ? Number(bustoCm) : undefined,
      cinturaCm: cinturaCm ? Number(cinturaCm) : undefined,
      caderaCm: caderaCm ? Number(caderaCm) : undefined,
      tallaHabitual,
      preferenciaCalce,
    });
  }, [
    selectedProduct,
    estaturaCm,
    pesoKg,
    bustoCm,
    cinturaCm,
    caderaCm,
    tallaHabitual,
    preferenciaCalce,
  ]);

  const colorHarmony: ColorHarmonyReport = useMemo(
    () => buildColorHarmonyReport(selectedProduct.slug, subtono),
    [selectedProduct.slug, subtono]
  );

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrorMsg("Por favor selecciona una imagen en formato JPG, PNG o WEBP.");
      return;
    }
    setErrorMsg(null);
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === "string") {
        setUserImagePreview(reader.result);
        const detected = await detectUndertoneFromDataUrl(reader.result);
        setSubtono(detected);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRunTryOn = async () => {
    setStep(3);
    setIsProcessing(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/try-on", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productSlug: selectedProduct.slug,
          recommendedSize: sizingRecommendation.tallaRecomendada,
          userImageDataUrl: userImagePreview ?? undefined,
          bodyContext: `${estaturaCm ? `${estaturaCm}cm ` : ""}${pesoKg ? `${pesoKg}kg ` : ""}fit:${preferenciaCalce} size:${sizingRecommendation.tallaRecomendada}`,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? "No pudimos generar la vista previa.");
      }

      setResult(data as TryOnResult);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Ocurrió un error al procesar la prueba virtual."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Indicador de 3 pasos progresivos */}
      <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-blush/70 bg-ivory/70 p-1.5 sm:gap-3 sm:p-2">
        {[
          { num: 1 as const, label: "1. Prenda y Talla" },
          { num: 2 as const, label: "2. Tu Fotografía" },
          { num: 3 as const, label: "3. Resultado IA" },
        ].map((item) => {
          const active = step === item.num;
          const completed = step > item.num;
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => {
                if (item.num <= step || (item.num === 2 && selectedProduct)) {
                  setStep(item.num);
                }
              }}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-1.5 py-2 text-center text-[10px] font-medium leading-tight tracking-wide uppercase transition sm:gap-2 sm:px-3 sm:py-2.5 sm:text-xs sm:tracking-wider ${
                active
                  ? "bg-charcoal text-white shadow-xs"
                  : completed
                  ? "bg-blush/60 text-charcoal"
                  : "text-warmgray"
              }`}
            >
              {completed && (
                <CheckCircle2 className="hidden h-3.5 w-3.5 text-rose sm:inline" />
              )}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* PASO 1: PRENDA Y TALLA EXACTA */}
      {step === 1 && (
        <div className="grid gap-8 lg:grid-cols-12 animate-fade-up">
          {/* Selección de prenda */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-baseline justify-between">
              <h2 className="font-serif text-2xl text-charcoal">
                Elige tu prenda
              </h2>
              <span className="text-xs text-warmgray">
                {tryOnProducts.length} prendas disponibles
              </span>
            </div>
            <div className="grid max-h-[540px] grid-cols-2 gap-3 overflow-y-auto pr-1 sm:grid-cols-3">
              {tryOnProducts.map((prod) => {
                const isSelected = prod.slug === selectedProduct.slug;
                return (
                  <button
                    key={prod.slug}
                    type="button"
                    onClick={() => setSelectedSlug(prod.slug)}
                    className={`flex flex-col overflow-hidden rounded-2xl border text-left transition ${
                      isSelected
                        ? "border-rose bg-blush/20 ring-1 ring-rose"
                        : "border-blush/70 bg-white hover:border-rose/60"
                    }`}
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden bg-ivory">
                      <img
                        src={prod.imagenes[0]}
                        alt={prod.nombre}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-3">
                      <p className="text-[10px] tracking-wider text-warmgray uppercase">
                        {prod.categoria}
                      </p>
                      <p className="mt-0.5 font-serif text-sm leading-tight text-charcoal sm:text-base">
                        {prod.nombre}
                      </p>
                      <p className="mt-1 text-xs font-medium text-charcoal">
                        {formatCLP(prod.precioCLP)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Formulario asistido de talla */}
          <div className="space-y-6 rounded-3xl border border-blush/70 bg-ivory/60 p-6 lg:col-span-5">
            <div>
              <h2 className="font-serif text-2xl text-charcoal">
                Calcula tu talla exacta
              </h2>
              <p className="mt-1 text-xs text-warmgray">
                Ingresa tus medidas en centímetros (opcional) o selecciona tu
                talla habitual.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-[11px] font-medium tracking-wider text-charcoal uppercase">
                  Estatura (cm)
                </label>
                <input
                  type="number"
                  placeholder="Ej. 165"
                  value={estaturaCm}
                  onChange={(e) => setEstaturaCm(e.target.value)}
                  className="w-full rounded-xl border border-blush bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-rose"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-medium tracking-wider text-charcoal uppercase">
                  Peso aprox. (kg)
                </label>
                <input
                  type="number"
                  placeholder="Ej. 58"
                  value={pesoKg}
                  onChange={(e) => setPesoKg(e.target.value)}
                  className="w-full rounded-xl border border-blush bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-rose"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-medium tracking-wider text-charcoal uppercase">
                  Talla habitual
                </label>
                <select
                  value={tallaHabitual}
                  onChange={(e) => setTallaHabitual(e.target.value)}
                  className="w-full rounded-xl border border-blush bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-rose"
                >
                  {["XS", "S", "M", "L"].map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-medium tracking-wider text-charcoal uppercase">
                  Calce preferido
                </label>
                <select
                  value={preferenciaCalce}
                  onChange={(e) =>
                    setPreferenciaCalce(
                      e.target.value as "ajustado" | "normal" | "holgado"
                    )
                  }
                  className="w-full rounded-xl border border-blush bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-rose"
                >
                  <option value="ajustado">Ajustado</option>
                  <option value="normal">Normal</option>
                  <option value="holgado">Holgado</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-medium tracking-wider text-charcoal uppercase">
                  Busto (cm)
                </label>
                <input
                  type="number"
                  placeholder="Ej. 88"
                  value={bustoCm}
                  onChange={(e) => setBustoCm(e.target.value)}
                  className="w-full rounded-xl border border-blush bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-rose"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-medium tracking-wider text-charcoal uppercase">
                  Cintura (cm)
                </label>
                <input
                  type="number"
                  placeholder="Ej. 68"
                  value={cinturaCm}
                  onChange={(e) => setCinturaCm(e.target.value)}
                  className="w-full rounded-xl border border-blush bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-rose"
                />
              </div>
              <div className="col-span-2">
                <label className="mb-1.5 block text-[11px] font-medium tracking-wider text-charcoal uppercase">
                  Cadera (cm)
                </label>
                <input
                  type="number"
                  placeholder="Ej. 94"
                  value={caderaCm}
                  onChange={(e) => setCaderaCm(e.target.value)}
                  className="w-full rounded-xl border border-blush bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-rose"
                />
              </div>
            </div>

            {/* Resultado de talla recomendada */}
            <div className="rounded-2xl border border-rose/40 bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium tracking-[0.16em] text-warmgray uppercase">
                  Talla recomendada
                </span>
                <span className="rounded-full bg-blush px-3 py-0.5 text-[10px] font-medium tracking-wider text-charcoal uppercase">
                  Precisión {sizingRecommendation.confianza}
                </span>
              </div>
              <p className="mt-1 font-serif text-3xl text-charcoal">
                Talla {sizingRecommendation.tallaRecomendada}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-warmgray">
                {sizingRecommendation.motivo}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full rounded-full bg-charcoal px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-white uppercase transition hover:bg-rose"
            >
              Continuar al Paso 2
            </button>
          </div>
        </div>
      )}

      {/* PASO 2: FOTOGRAFÍA DE LA CLIENTA */}
      {step === 2 && (
        <div className="mx-auto max-w-2xl space-y-6 animate-fade-up">
          <div className="text-center">
            <h2 className="font-serif text-3xl text-charcoal">
              Sube tu fotografía
            </h2>
            <p className="mt-1 text-sm text-warmgray">
              Prenda seleccionada:{" "}
              <span className="font-medium text-charcoal">
                {selectedProduct.nombre}
              </span>{" "}
              (Talla {sizingRecommendation.tallaRecomendada})
            </p>
          </div>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              handleFile(e.dataTransfer.files?.[0]);
            }}
            className={`relative flex flex-col items-center justify-center rounded-3xl border-2 border-dashed p-8 text-center transition ${
              isDragging
                ? "border-rose bg-blush/30"
                : "border-blush bg-ivory/60 hover:border-rose/70"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="user"
              onChange={(e) => handleFile(e.target.files?.[0])}
              className="hidden"
            />

            {userImagePreview ? (
              <div className="space-y-4">
                <div className="mx-auto aspect-[3/4] w-52 overflow-hidden rounded-2xl border border-blush bg-white shadow-xs">
                  <img
                    src={userImagePreview}
                    alt="Vista previa de clienta"
                    className="h-full w-full object-cover"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-xs font-medium tracking-wider text-rose uppercase underline underline-offset-4"
                >
                  Cambiar fotografía
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blush/70 text-charcoal">
                  <Camera className="h-6 w-6 stroke-[1.5]" />
                </div>
                <div>
                  <p className="font-serif text-xl text-charcoal">
                    Arrastra tu foto aquí o selecciona desde tu galería
                  </p>
                  <p className="mt-1 text-xs text-warmgray">
                    Compatible con cámara móvil y archivos JPG / PNG
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-full border border-charcoal bg-white px-6 py-2.5 text-xs font-medium tracking-[0.14em] text-charcoal uppercase transition hover:bg-charcoal hover:text-white"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>Elegir foto</span>
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-2xl border border-blush/60 bg-white p-3.5 text-xs text-warmgray">
              <Sun className="h-4 w-4 shrink-0 text-rose" />
              <span>Buena iluminación natural</span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-blush/60 bg-white p-3.5 text-xs text-warmgray">
              <UserCheck className="h-4 w-4 shrink-0 text-rose" />
              <span>Foto de frente y cuerpo visible</span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-blush/60 bg-white p-3.5 text-xs text-warmgray">
              <Shirt className="h-4 w-4 shrink-0 text-rose" />
              <span>Ropa ligera o ajustada normal</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-center text-xs text-warmgray">
            <ShieldCheck className="h-4 w-4 shrink-0 text-rose" />
            <p>
              Tu foto se procesa únicamente para esta prueba visual y no se
              guarda en nuestros servidores.
            </p>
          </div>

          {errorMsg && (
            <p className="text-center text-xs text-red-600">{errorMsg}</p>
          )}

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-full rounded-full border border-blush px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-charcoal uppercase transition hover:border-charcoal sm:w-1/3"
            >
              Volver
            </button>
            <button
              type="button"
              onClick={handleRunTryOn}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-white uppercase transition hover:bg-rose sm:w-2/3"
            >
              <Sparkles className="h-4 w-4" />
              <span>
                {userImagePreview
                  ? "Probar atuendo en mi foto"
                  : "Ver demostración sin foto"}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* PASO 3: PROCESAMIENTO Y RESULTADO */}
      {step === 3 && (
        <div className="mx-auto max-w-4xl animate-fade-up">
          {isProcessing ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-blush/70 bg-ivory/70 px-6 py-24 text-center">
              <Loader2 className="h-9 w-9 animate-spin text-rose" />
              <p className="mt-4 font-serif text-2xl text-charcoal">
                Vistiendo {selectedProduct.nombre} sobre tu foto...
              </p>
              <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-warmgray">
                Calculando calce en talla {sizingRecommendation.tallaRecomendada}.
                Este proceso con IA suele tardar entre 15 y 35 segundos.
              </p>
            </div>
          ) : result ? (
            <div className="grid gap-8 rounded-3xl border border-blush/70 bg-ivory/50 p-4 sm:p-8 lg:grid-cols-12">
              {/* Visor de resultado en escena Atelier */}
              <div className="space-y-4 md:col-span-6">
                {result.mode === "live" || !userImagePreview ? (
                  <div className="space-y-3">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-blush/80 bg-gradient-to-b from-[#F4E9EC] via-[#FAF5F2] to-[#EDE2DE] p-3 shadow-sm">
                      <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-white/80 shadow-inner">
                        <img
                          src={
                            showOriginal && userImagePreview
                              ? userImagePreview
                              : result.resultImageUrl
                          }
                          alt={result.productName}
                          className="h-full w-full object-contain transition-opacity duration-300"
                        />
                      </div>
                      <span className="absolute left-5 top-5 rounded-full bg-charcoal/80 px-3 py-1 text-[10px] tracking-[0.18em] text-white uppercase backdrop-blur-xs">
                        {showOriginal ? "Tu foto original" : "Escena Atelier"}
                      </span>
                    </div>

                    {userImagePreview && result.mode === "live" && (
                      <div className="flex justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => setShowOriginal(false)}
                          className={`rounded-full px-4 py-1.5 text-[11px] font-medium tracking-wider uppercase transition ${
                            !showOriginal
                              ? "bg-charcoal text-white"
                              : "border border-blush bg-white text-warmgray"
                          }`}
                        >
                          Con la prenda
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowOriginal(true)}
                          className={`rounded-full px-4 py-1.5 text-[11px] font-medium tracking-wider uppercase transition ${
                            showOriginal
                              ? "bg-charcoal text-white"
                              : "border border-blush bg-white text-warmgray"
                          }`}
                        >
                          Tu foto original
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <div className="aspect-[3/4] overflow-hidden rounded-2xl border border-blush/60 bg-white">
                        <img
                          src={userImagePreview}
                          alt="Tu fotografía"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <p className="text-center text-[10px] tracking-[0.18em] text-warmgray uppercase">
                        Tu fotografía
                      </p>
                    </div>
                    <div className="space-y-2">
                      <div className="aspect-[3/4] overflow-hidden rounded-2xl border border-rose/40 bg-white">
                        <img
                          src={result.resultImageUrl}
                          alt={result.productName}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <p className="text-center text-[10px] tracking-[0.18em] text-rose uppercase">
                        Prenda · Talla {result.recommendedSize}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Resumen y conversión */}
              <div className="flex flex-col justify-between space-y-6 md:col-span-6">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blush/80 px-3 py-1 text-[10px] font-medium tracking-[0.16em] text-charcoal uppercase">
                    <Sparkles className="h-3 w-3 text-rose" />
                    <span>
                      {result.mode === "live"
                        ? "Síntesis IA Completada"
                        : "Probador Atelier Interactivo"}
                    </span>
                  </span>

                  <h2 className="font-serif text-3xl text-charcoal sm:text-4xl">
                    {result.productName}
                  </h2>

                  <div className="rounded-2xl border border-blush bg-white p-5">
                    <p className="text-[11px] tracking-[0.18em] text-warmgray uppercase">
                      Talla recomendada para ti
                    </p>
                    <p className="mt-1 font-serif text-4xl text-rose">
                      Talla {result.recommendedSize}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-warmgray">
                      {sizingRecommendation.motivo}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-blush/70 bg-white p-4 text-xs leading-relaxed text-warmgray">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-medium tracking-wider text-charcoal uppercase">
                        Armonía de color · {colorHarmony.etiquetaSubtono}
                      </p>
                      <span className="rounded-full bg-blush/70 px-2.5 py-0.5 text-[10px] font-medium text-charcoal">
                        {colorHarmony.puntuacion}% match
                      </span>
                    </div>
                    <p className="mt-1.5 font-medium text-charcoal">
                      {colorHarmony.titulo}
                    </p>
                    <p className="mt-1">{colorHarmony.detalle}</p>
                    <div className="mt-3 flex items-center gap-2">
                      {(["calido", "neutro", "frio"] as const).map((tone) => (
                        <button
                          key={tone}
                          type="button"
                          onClick={() => setSubtono(tone)}
                          className={`rounded-full px-3 py-1 text-[10px] tracking-wider uppercase transition ${
                            subtono === tone
                              ? "bg-charcoal text-white"
                              : "border border-blush bg-ivory text-warmgray hover:border-rose"
                          }`}
                        >
                          {tone === "calido"
                            ? "Cálido"
                            : tone === "frio"
                            ? "Frío"
                            : "Neutro"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-blush/70 bg-ivory p-4 text-xs leading-relaxed text-warmgray">
                    <p className="font-medium tracking-wider text-charcoal uppercase">
                      ¿Te gustó cómo te queda el color y el calce?
                    </p>
                    <p className="mt-1">
                      Reserva tu talla {result.recommendedSize} directamente por
                      Instagram DM con respuesta rápida desde Osorno.
                    </p>
                  </div>

                  {result.message && (
                    <p className="text-xs leading-relaxed text-warmgray">
                      {result.message}
                    </p>
                  )}
                </div>

                <div className="space-y-3">
                  <InstagramDMButton
                    nombreProducto={result.productName}
                    tallaSeleccionada={result.recommendedSize}
                  />
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-full rounded-full border border-blush bg-white px-6 py-3 text-xs font-medium tracking-[0.14em] text-charcoal uppercase transition hover:border-charcoal"
                  >
                    Probar otra prenda
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-blush p-8 text-center">
              <p className="text-sm text-warmgray">
                {errorMsg ?? "No se pudo generar la vista previa."}
              </p>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="mt-4 rounded-full bg-charcoal px-6 py-2.5 text-xs tracking-wider text-white uppercase"
              >
                Intentar nuevamente
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
