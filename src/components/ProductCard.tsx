"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import type { Producto } from "@/data/products";
import { formatCLP } from "@/config/boutique";
import { SparkleCluster } from "@/components/EditorialDivider";
import { useWishlist } from "@/components/WishlistContext";
import { useToast } from "@/components/ToastContext";

interface ProductCardProps {
  producto: Producto;
}

export function ProductCard({ producto }: ProductCardProps) {
  const { isSaved, toggleItem } = useWishlist();
  const { showToast } = useToast();
  const saved = isSaved(producto.slug);
  const hasSecondImage = producto.imagenes.length > 1;
  const [secondReady, setSecondReady] = React.useState(false);
  const [secondFailed, setSecondFailed] = React.useState(false);
  const canSwap = hasSecondImage && secondReady && !secondFailed;

  const handleToggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(producto.slug);
    showToast(
      saved
        ? `Quitado de Mi Selección.`
        : `${producto.nombre} guardado en Mi Selección.`
    );
  };

  return (
    <article className="group flex flex-col">
      <div className="relative w-full">
        {/* Etiqueta colgante minimalista de atelier */}
        {producto.isNew && (
          <div className="pointer-events-none absolute -top-1.5 right-2 sm:right-3 z-20 origin-top scale-90 sm:scale-100 -rotate-2 drop-shadow-[0_6px_14px_rgba(34,32,33,0.12)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-3">
            <div className="relative h-[56px] w-[28px]">
              <svg
                width="28"
                height="56"
                viewBox="0 0 28 56"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="block h-full w-full"
              >
                {/* Hilo fino superior */}
                <path
                  d="M14 0V11"
                  stroke="#B88793"
                  strokeWidth="1"
                  strokeLinecap="round"
                />

                {/* Cuerpo minimalista papel marfil */}
                <path
                  d="M7.5 8H20.5L26 14V53.5C26 54.3284 25.3284 55 24.5 55H3.5C2.67157 55 2 54.3284 2 53.5V14L7.5 8Z"
                  fill="#FAF8F6"
                  stroke="#DFC4CC"
                  strokeWidth="0.9"
                />

                {/* Ojalillo metálico sutil */}
                <circle
                  cx="14"
                  cy="14.5"
                  r="1.8"
                  fill="#FFFFFF"
                  stroke="#C996A3"
                  strokeWidth="0.9"
                />
              </svg>

              {/* Tipografía NEW centrada ópticamente */}
              <div className="absolute inset-x-0 top-[19px] bottom-[2px] flex items-center justify-center">
                <span className="rotate-90 font-sans text-[8.5px] font-semibold leading-none tracking-[0.22em] pl-[0.22em] text-charcoal select-none">
                  NEW
                </span>
              </div>
            </div>
          </div>
        )}

        <Link
          href={`/producto/${producto.slug}`}
          className="relative block aspect-square w-full overflow-hidden border border-blush/50 bg-ivory transition-colors duration-500 group-hover:border-rose/50"
        >
          {/* Imagen principal */}
          <img
            src={producto.imagenes[0]}
            alt={producto.nombre}
            className={`h-full w-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${
              canSwap ? "group-hover:opacity-0" : ""
            }`}
          />

          {/* Segunda foto en hover (Hover Swap) precargada y segura */}
          {hasSecondImage && !secondFailed && (
            <img
              src={producto.imagenes[1]}
              alt={`${producto.nombre} vista alternativa`}
              onLoad={() => setSecondReady(true)}
              onError={() => setSecondFailed(true)}
              className={`absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-105 ${
                canSwap ? "group-hover:opacity-100" : ""
              }`}
            />
          )}

          {/* Etiquetas superiores discretas a la izquierda + botón guardar */}
          <div className="absolute left-3.5 top-3.5 z-10 flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleToggleSave}
              aria-label={
                saved ? "Quitar de Mi Selección" : "Guardar en Mi Selección"
              }
              className={`flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-xs transition ${
                saved
                  ? "border-rose bg-rose text-white shadow-xs"
                  : "border-blush/70 bg-white/90 text-charcoal hover:border-rose hover:text-rose"
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${saved ? "fill-current" : "stroke-[1.6]"}`}
              />
            </button>

            {producto.esCloset && (
              <span className="border border-rose/40 bg-blush/90 px-2.5 py-1 text-[9px] font-medium tracking-[0.18em] text-charcoal uppercase backdrop-blur-xs">
                Pre-Loved
              </span>
            )}
            {producto.etiqueta && (
              <span className="border border-blush/60 bg-white/95 px-3 py-1 text-[9px] font-medium tracking-[0.2em] text-charcoal uppercase backdrop-blur-xs">
                {producto.etiqueta}
              </span>
            )}
            {producto.aptoParaProbadorIA && (
              <span className="inline-flex items-center gap-1 bg-charcoal/85 px-2.5 py-1 text-[9px] font-medium tracking-[0.16em] text-white uppercase backdrop-blur-xs">
                <SparkleCluster className="h-3 w-3 text-blush" />
                <span>Probador</span>
              </span>
            )}
          </div>

          {/* Barra editorial deslizante en hover (desktop/tablet) */}
          <div className="pointer-events-none hidden sm:flex absolute inset-x-0 bottom-0 translate-y-full items-center justify-between border-t border-white/15 bg-charcoal/85 px-4 py-3 text-[10px] tracking-[0.22em] text-white uppercase backdrop-blur-xs transition-transform duration-300 ease-out group-hover:translate-y-0">
            <span>Ver pieza</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-blush" />
          </div>
        </Link>
      </div>

      <div className="mt-3 sm:mt-4 flex flex-col gap-1 sm:gap-1.5">
        <div className="flex items-center justify-between gap-2 text-[9px] sm:text-[10px] font-light tracking-[0.18em] sm:tracking-[0.22em] text-warmgray uppercase">
          <span className="truncate">
            {producto.esCloset && producto.estadoPrenda
              ? producto.estadoPrenda
              : producto.categoria}
          </span>
          <span className="hidden sm:inline shrink-0">{producto.tallasDisponibles.join(" · ")}</span>
        </div>
        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3 border-b border-blush/40 pb-2 sm:pb-2.5">
          <Link
            href={`/producto/${producto.slug}`}
            className="line-clamp-2 font-sans text-sm sm:text-base lg:text-lg font-light tracking-[0.03em] text-charcoal transition group-hover:text-rose"
          >
            {producto.nombre}
          </Link>
          <div className="flex shrink-0 items-baseline gap-2">
            {producto.precioAnteriorCLP && (
              <span className="text-[11px] font-light text-warmgray/75 line-through">
                {formatCLP(producto.precioAnteriorCLP)}
              </span>
            )}
            <span className="text-xs sm:text-sm font-normal tracking-wider text-charcoal">
              {formatCLP(producto.precioCLP)}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
