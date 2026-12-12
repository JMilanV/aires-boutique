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
        {/* Etiqueta minimalista con forma real de etiqueta boutique (SVG trazo fino) */}
        {producto.isNew && (
          <div className="pointer-events-none absolute right-3 top-3 z-10 flex items-center drop-shadow-xs transition-transform duration-300 group-hover:scale-105">
            <div className="relative flex h-6 items-center pl-3.5 pr-2.5">
              <svg
                viewBox="0 0 68 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute inset-0 h-full w-full"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M9 1H66C66.5523 1 67 1.44772 67 2V22C67 22.5523 66.5523 23 66 23H9L1.5 12L9 1Z"
                  fill="rgba(255,255,255,0.95)"
                  stroke="#D48A9B"
                  strokeWidth="1"
                />
                <circle cx="9.5" cy="12" r="1.8" fill="#D48A9B" />
              </svg>
              <span className="relative z-10 pl-1 text-[9px] font-medium tracking-[0.24em] text-charcoal uppercase">
                NEW
              </span>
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
            loading="lazy"
            className={`h-full w-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${
              hasSecondImage ? "group-hover:opacity-0" : ""
            }`}
          />

          {/* Segunda foto en hover (Hover Swap) si existe */}
          {hasSecondImage && (
            <img
              src={producto.imagenes[1]}
              alt={`${producto.nombre} vista alternativa`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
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

          {/* Barra editorial deslizante en hover */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between border-t border-white/15 bg-charcoal/85 px-4 py-3 text-[10px] tracking-[0.22em] text-white uppercase backdrop-blur-xs transition-transform duration-300 ease-out group-hover:translate-y-0">
            <span>Ver pieza</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-blush" />
          </div>
        </Link>
      </div>

      <div className="mt-4 flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-[10px] font-light tracking-[0.22em] text-warmgray uppercase">
          <span>{producto.categoria}</span>
          <span>{producto.tallasDisponibles.join(" · ")}</span>
        </div>
        <div className="flex items-baseline justify-between gap-3 border-b border-blush/40 pb-2.5">
          <Link
            href={`/producto/${producto.slug}`}
            className="font-sans text-base font-light tracking-[0.04em] text-charcoal transition group-hover:text-rose sm:text-lg"
          >
            {producto.nombre}
          </Link>
          <span className="shrink-0 text-sm font-normal tracking-wider text-charcoal">
            {formatCLP(producto.precioCLP)}
          </span>
        </div>
      </div>
    </article>
  );
}
