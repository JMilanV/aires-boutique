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
        {/* Etiqueta colgante minimalista de atelier */}
        {producto.isNew && (
          <div className="pointer-events-none absolute -top-1.5 right-3 z-20 origin-top -rotate-2 drop-shadow-[0_4px_10px_rgba(34,32,33,0.10)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-3">
            <svg
              width="26"
              height="52"
              viewBox="0 0 26 52"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Hilo fino superior */}
              <path
                d="M13 0V11.5"
                stroke="#B88793"
                strokeWidth="0.9"
                strokeLinecap="round"
              />

              {/* Cuerpo minimalista papel marfil */}
              <path
                d="M7 9H19L24 14.5V49.5C24 50.3284 23.3284 51 22.5 51H3.5C2.67157 51 2 50.3284 2 49.5V14.5L7 9Z"
                fill="#FAF8F6"
                stroke="#DFC4CC"
                strokeWidth="0.85"
              />

              {/* Ojalillo sutil */}
              <circle
                cx="13"
                cy="14.5"
                r="1.7"
                fill="#FFFFFF"
                stroke="#C996A3"
                strokeWidth="0.85"
              />

              {/* Tipografía vertical NEW */}
              <text
                x="13"
                y="34"
                textAnchor="middle"
                fill="#222021"
                fontSize="6.5"
                fontWeight="500"
                letterSpacing="2.4"
                transform="rotate(90 13 34)"
              >
                NEW
              </text>
            </svg>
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
