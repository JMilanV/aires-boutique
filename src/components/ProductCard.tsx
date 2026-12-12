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
        {/* Cinta satinada costurada con pliegue 3D exacto y destello sutil */}
        {producto.isNew && (
          <div className="pointer-events-none absolute -right-2 -top-2 z-20 h-32 w-32 overflow-hidden">
            <span
              aria-hidden="true"
              className="absolute left-[14px] top-0 h-2 w-2.5 bg-[#9E5668]"
              style={{ clipPath: "polygon(100% 0, 0 100%, 100% 100%)" }}
            />
            <span
              aria-hidden="true"
              className="absolute bottom-[14px] right-0 h-2.5 w-2 bg-[#9E5668]"
              style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
            />
            <div className="absolute -right-[44px] top-[26px] w-44 rotate-45 overflow-hidden bg-gradient-to-r from-[#FDF1F4] via-[#F2CCD6] to-[#DC92A4] py-1.5 text-center shadow-[0_8px_18px_-4px_rgba(158,86,104,0.45)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/55 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[320%]"
              />
              <div className="relative flex items-center justify-center gap-1.5 border-y border-white/80 py-0.5 text-[10px] font-medium tracking-[0.28em] text-charcoal uppercase">
                <span className="text-[8px] text-rose">✦</span>
                <span>NEW</span>
                <span className="text-[8px] text-rose">✦</span>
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
