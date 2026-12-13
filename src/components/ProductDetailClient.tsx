"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Heart, Maximize2, Ruler, X } from "lucide-react";
import { PRODUCTS, type Producto } from "@/data/products";
import { formatCLP } from "@/config/boutique";
import { InstagramDMButton } from "@/components/InstagramDMButton";
import { WomanSilhouetteIcon } from "@/components/WomanSilhouetteIcon";
import { ProductCard } from "@/components/ProductCard";
import { useWishlist } from "@/components/WishlistContext";
import { useToast } from "@/components/ToastContext";

interface ProductDetailClientProps {
  producto: Producto;
}

export function ProductDetailClient({ producto }: ProductDetailClientProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(
    producto.tallasDisponibles[0] ?? "Única"
  );
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const { isSaved, toggleItem } = useWishlist();
  const { showToast } = useToast();
  const saved = isSaved(producto.slug);

  const medidasActuales = producto.medidasPorTalla[selectedSize];

  // Sugerir 3 piezas complementarias de otras categorías ("Completa el look")
  const complementary = useMemo(() => {
    const others = PRODUCTS.filter(
      (p) => p.slug !== producto.slug && p.categoria !== producto.categoria
    );
    return others.slice(0, 3);
  }, [producto.slug, producto.categoria]);

  const handleToggleWishlist = () => {
    toggleItem(producto.slug);
    showToast(
      saved
        ? "Quitado de Mi Selección."
        : `${producto.nombre} guardado en Mi Selección.`
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 pb-24 sm:px-6 md:pb-12 lg:px-8 lg:py-12">
      <Link
        href={producto.esCloset ? "/closet" : "/catalogo"}
        className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-warmgray uppercase transition hover:text-rose"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>{producto.esCloset ? "Volver al Clóset Aires" : "Volver al catálogo"}</span>
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Galería con Lightbox al hacer clic */}
        <div className="space-y-3">
          <div className="group relative aspect-[3/4] overflow-hidden border border-blush/50 bg-ivory">
            <img
              src={producto.imagenes[selectedImage] ?? producto.imagenes[0]}
              alt={producto.nombre}
              onClick={() => setLightboxOpen(true)}
              className="h-full w-full cursor-zoom-in object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Ampliar fotografía"
              className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-blush/70 bg-white/90 text-charcoal shadow-xs backdrop-blur-xs transition hover:border-rose hover:text-rose"
            >
              <Maximize2 className="h-4 w-4 stroke-[1.5]" />
            </button>
          </div>

          {producto.imagenes.length > 1 && (
            <div className="flex gap-3">
              {producto.imagenes.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-[3/4] w-20 overflow-hidden border-2 transition ${
                    selectedImage === idx
                      ? "border-rose"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${producto.nombre} vista ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Información y acciones */}
        <div className="flex flex-col justify-center space-y-6">
          <div>
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[11px] tracking-[0.22em] text-warmgray uppercase">
                  {producto.esCloset ? "Clóset Aires · Pre-Loved" : producto.categoria}
                </p>
                {producto.estadoPrenda && (
                  <span className="rounded-full border border-rose/40 bg-blush/50 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-charcoal uppercase">
                    {producto.estadoPrenda}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={handleToggleWishlist}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[10px] tracking-[0.16em] uppercase transition ${
                  saved
                    ? "border-rose bg-rose text-white"
                    : "border-blush bg-ivory text-charcoal hover:border-rose"
                }`}
              >
                <Heart
                  className={`h-3.5 w-3.5 ${saved ? "fill-current" : "stroke-[1.5]"}`}
                />
                <span>{saved ? "Guardado" : "Guardar"}</span>
              </button>
            </div>

            <h1 className="mt-2 font-sans text-3xl font-light tracking-[0.04em] text-charcoal sm:text-4xl">
              {producto.nombre}
            </h1>
            <div className="mt-3 flex items-baseline gap-3">
              <p className="text-xl font-normal tracking-wide text-charcoal">
                {formatCLP(producto.precioCLP)}
              </p>
              {producto.precioAnteriorCLP && (
                <p className="text-sm font-light text-warmgray/80 line-through">
                  {formatCLP(producto.precioAnteriorCLP)}
                </p>
              )}
            </div>
          </div>

          <p className="text-sm leading-relaxed text-warmgray sm:text-base">
            {producto.descripcionBreve}
          </p>

          {/* Selector de tallas */}
          <div className="space-y-3 border-t border-blush/60 pt-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium tracking-[0.16em] text-charcoal uppercase">
                Talla seleccionada: {selectedSize}
              </span>
              <Link
                href="/guia-de-tallas"
                className="inline-flex items-center gap-1.5 text-xs text-warmgray underline decoration-rose/50 underline-offset-4 hover:text-charcoal"
              >
                <Ruler className="h-3.5 w-3.5 text-rose" />
                <span>Guía de tallas</span>
              </Link>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {producto.tallasDisponibles.map((talla) => {
                const active = selectedSize === talla;
                return (
                  <button
                    key={talla}
                    type="button"
                    onClick={() => setSelectedSize(talla)}
                    className={`min-w-[3.25rem] rounded-full px-4 py-2 text-xs font-medium tracking-wider transition ${
                      active
                        ? "bg-charcoal text-white"
                        : "border border-blush bg-ivory text-charcoal hover:border-rose"
                    }`}
                  >
                    {talla}
                  </button>
                );
              })}
            </div>

            {/* Medidas de la talla seleccionada */}
            {medidasActuales && (
              <div className="rounded-2xl border border-blush/70 bg-ivory/70 p-4 text-xs text-warmgray">
                <p className="mb-1.5 font-medium tracking-wider text-charcoal uppercase">
                  Referencias talla {selectedSize}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-1">
                  {medidasActuales.bustoCm && (
                    <span>
                      Busto: {medidasActuales.bustoCm[0]}–{medidasActuales.bustoCm[1]} cm
                    </span>
                  )}
                  {medidasActuales.cinturaCm && (
                    <span>
                      Cintura: {medidasActuales.cinturaCm[0]}–{medidasActuales.cinturaCm[1]} cm
                    </span>
                  )}
                  {medidasActuales.caderaCm && (
                    <span>
                      Cadera: {medidasActuales.caderaCm[0]}–{medidasActuales.caderaCm[1]} cm
                    </span>
                  )}
                  {medidasActuales.pieCm && (
                    <span>
                      Largo pie: {medidasActuales.pieCm[0]}–{medidasActuales.pieCm[1]} cm
                    </span>
                  )}
                  {medidasActuales.largoCm && (
                    <span>Largo prenda: {medidasActuales.largoCm} cm</span>
                  )}
                  {medidasActuales.detalle && (
                    <span>{medidasActuales.detalle}</span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Botones de acción */}
          <div className="space-y-3 pt-2">
            <InstagramDMButton
              nombreProducto={producto.nombre}
              tallaSeleccionada={selectedSize}
            />

            {producto.aptoParaProbadorIA && (
              <Link
                href={`/probador-ia?producto=${encodeURIComponent(producto.slug)}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-rose/60 bg-blush/35 px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-charcoal uppercase transition hover:bg-blush/70"
              >
                <WomanSilhouetteIcon className="h-4 w-3.5 text-rose" />
                <span>Probar esta prenda con IA</span>
              </Link>
            )}
          </div>

          <p className="text-xs leading-relaxed text-warmgray">
            Envíos a todo Chile desde Osorno. Al presionar consultar, copiamos
            tu mensaje personalizado para que solo lo pegues en nuestro Instagram
            DM.
          </p>
        </div>
      </div>

      {/* Completa el Look */}
      <section className="mt-20 border-t border-blush/60 pt-14">
        <div className="flex items-end justify-between border-b border-blush/50 pb-4">
          <div>
            <p className="text-[11px] tracking-[0.24em] text-warmgray uppercase">
              Sugerencias Aires
            </p>
            <h2 className="mt-1 font-sans text-2xl font-light tracking-[0.12em] text-charcoal uppercase sm:text-3xl">
              Completa el look
            </h2>
          </div>
          <Link
            href="/catalogo"
            className="text-xs tracking-[0.16em] text-charcoal uppercase hover:text-rose"
          >
            Ver todo →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-8 md:grid-cols-3 md:gap-x-6 md:gap-y-10">
          {complementary.map((item) => (
            <ProductCard key={item.slug} producto={item} />
          ))}
        </div>
      </section>

      {/* Barra fija inferior en móvil (para tráfico de TikTok / Instagram) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-blush/70 bg-white/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-light text-charcoal">
              {producto.nombre}
            </p>
            <p className="text-xs font-medium text-charcoal">
              {formatCLP(producto.precioCLP)} · Talla {selectedSize}
            </p>
          </div>
          <div className="w-36 shrink-0 sm:w-44">
            <InstagramDMButton
              nombreProducto={producto.nombre}
              tallaSeleccionada={selectedSize}
              className="py-2.5 text-[10px]"
            />
          </div>
        </div>
      </div>

      {/* Lightbox para ampliar fotografía */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/85 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Cerrar vista ampliada"
            className="absolute right-5 top-5 rounded-full bg-white/15 p-2.5 text-white transition hover:bg-rose"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={producto.imagenes[selectedImage] ?? producto.imagenes[0]}
            alt={producto.nombre}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-full object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
