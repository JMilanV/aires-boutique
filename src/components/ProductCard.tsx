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
        {/* Etiqueta colgante de lujo (hang-tag SVG con cordón, ojalillo y balanceo natural) */}
        {producto.isNew && (
          <div className="pointer-events-none absolute -top-2.5 right-3.5 z-20 origin-top -rotate-6 drop-shadow-[0_10px_18px_rgba(194,114,133,0.38)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-6">
            <svg
              width="44"
              height="84"
              viewBox="0 0 44 84"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="airesTagPaper"
                  x1="22"
                  y1="14"
                  x2="22"
                  y2="82"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="55%" stopColor="#FDF6F8" />
                  <stop offset="100%" stopColor="#F4DDE3" />
                </linearGradient>
              </defs>

              {/* Cordón fino anclado arriba */}
              <path
                d="M22 0V19"
                stroke="#B86E80"
                strokeWidth="1.2"
                strokeLinecap="round"
              />

              {/* Cuerpo biselado de la etiqueta de atelier */}
              <path
                d="M11 14H33L42 24V79C42 80.6569 40.6569 82 39 82H5C3.34315 82 2 80.6569 2 79V24L11 14Z"
                fill="url(#airesTagPaper)"
                stroke="#D48A9B"
                strokeWidth="1.1"
              />

              {/* Marco interior fino tipo costura */}
              <path
                d="M12.5 17.5H31.5L38.5 25.5V77.5C38.5 78.0523 38.0523 78.5 37.5 78.5H6.5C5.94772 78.5 5.5 78.0523 5.5 77.5V25.5L12.5 17.5Z"
                stroke="#E5B8C4"
                strokeWidth="0.7"
                strokeDasharray="2 2"
              />

              {/* Ojalillo metálico rosado */}
              <circle
                cx="22"
                cy="23"
                r="3.2"
                fill="#FFFFFF"
                stroke="#C27285"
                strokeWidth="1.2"
              />

              {/* Estrella superior */}
              <path
                d="M22 31C22.25 33.4 22.8 33.95 25.2 34.2C22.8 34.45 22.25 35 22 37.4C21.75 35 21.2 34.45 18.8 34.2C21.2 33.95 21.75 33.4 22 31Z"
                fill="#D48A9B"
              />

              {/* Texto vertical NEW */}
              <text
                x="22"
                y="54"
                textAnchor="middle"
                fill="#222021"
                fontSize="8.5"
                fontWeight="500"
                letterSpacing="3"
                transform="rotate(90 22 54)"
              >
                NEW
              </text>

              {/* Firma inferior sutil */}
              <line
                x1="13"
                y1="71"
                x2="31"
                y2="71"
                stroke="#D48A9B"
                strokeWidth="0.7"
              />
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
