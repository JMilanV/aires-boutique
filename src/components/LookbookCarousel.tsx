"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface LookbookSlide {
  slug: string;
  image: string;
  title: string;
  category: string;
}

/**
 * Orden editorial equilibrado del Lookbook:
 * alterna Vestidos/Gala, Carteras, Gafas y Sportswear/Zapatillas
 * para mantener ritmo visual y variedad de siluetas.
 */
const LOOKBOOK_SLIDES: LookbookSlide[] = [
  // Bloque 1 — Gala & Accesorios de Lujo
  {
    slug: "vestido-largo-celeste-hielo",
    image: "/productos/vestido-celeste-hielo.jpg",
    title: "Vestido Largo Celeste Hielo",
    category: "Vestidos",
  },
  {
    slug: "cartera-curva-blanca-texturizada",
    image: "/productos/cartera-curva-blanca.jpg",
    title: "Cartera Curva Blanca",
    category: "Carteras",
  },
  {
    slug: "gafas-fendi-negro-dorado",
    image: "/productos/gafas-fendi-negra.jpg",
    title: "Gafas Fendi Negro & Dorado",
    category: "Gafas",
  },
  {
    slug: "enterito-strapless-negro",
    image: "/productos/enterito-negro-strapless.jpg",
    title: "Enterito Strapless Negro",
    category: "Vestidos",
  },

  // Bloque 2 — Sportswear & Rosa Editorial
  {
    slug: "conjunto-adidas-rosado",
    image: "/productos/conjunto-adidas-rosado.jpg",
    title: "Conjunto Deportivo Adidas Rosado",
    category: "Ropa Deportiva",
  },
  {
    slug: "new-balance-9060-pink-edition",
    image: "/productos/zapatillas-nb-9060-pink.jpg",
    title: "New Balance 9060 Pink",
    category: "Zapatillas",
  },
  {
    slug: "gafas-prada-modernas",
    image: "/productos/gafas-prada-modelo.jpg",
    title: "Gafas Prada Modernas",
    category: "Gafas",
  },
  {
    slug: "vestido-corset-purpura-gala",
    image: "/productos/vestido-corset-purpura.jpg",
    title: "Vestido Corset Púrpura Gala",
    category: "Vestidos",
  },

  // Bloque 3 — Clásicos & Noche
  {
    slug: "conjunto-tennis-azul-marino",
    image: "/productos/conjunto-tennis-azul.jpg",
    title: "Conjunto Tennis Nike & Adidas",
    category: "Ropa Deportiva",
  },
  {
    slug: "gafas-dolce-gabbana",
    image: "/productos/gafas-dg-modelo.jpg",
    title: "Gafas Dolce & Gabbana",
    category: "Gafas",
  },
  {
    slug: "vestido-terracota-detalle-dorado",
    image: "/productos/vestido-terracota-dorado.jpg",
    title: "Vestido Largo Terracota Dorado",
    category: "Vestidos",
  },
  {
    slug: "vestido-lila-lentejuelas",
    image: "/productos/vestido-lila-lentejuelas.jpg",
    title: "Vestido Largo Lila Lentejuelas",
    category: "Vestidos",
  },
];

export function LookbookCarousel() {
  const track = [...LOOKBOOK_SLIDES, ...LOOKBOOK_SLIDES];

  return (
    <section
      aria-label="Lookbook Aires Boutique"
      className="relative w-full overflow-hidden border-b border-blush/50 bg-ivory py-6 sm:py-8 lg:py-10"
    >
      <div className="lookbook-mask overflow-hidden">
        <div className="animate-lookbook gap-4 px-3 sm:gap-6 sm:px-4">
          {track.map((slide, index) => (
            <Link
              key={`${slide.slug}-${index}`}
              href={`/producto/${slide.slug}`}
              className="group relative block h-[52vh] min-h-[320px] max-h-[540px] w-[72vw] shrink-0 overflow-hidden border border-blush/50 bg-white shadow-xs transition-all duration-700 hover:border-rose/60 hover:shadow-md sm:h-[56vh] sm:min-h-[360px] sm:w-[46vw] md:w-[38vw] lg:w-[26vw] xl:w-[23vw]"
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-charcoal/75 via-charcoal/25 to-transparent opacity-85 transition-opacity duration-500 sm:opacity-65 sm:group-hover:opacity-95" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-white sm:p-5">
                <div className="min-w-0 sm:translate-y-1 sm:transition-transform sm:duration-500 sm:group-hover:translate-y-0">
                  <p className="text-[9px] tracking-[0.24em] text-blush uppercase sm:text-[10px] sm:tracking-[0.26em]">
                    {slide.category}
                  </p>
                  <p className="mt-0.5 truncate font-sans text-sm font-light tracking-[0.04em] sm:mt-1 sm:text-base lg:text-lg">
                    {slide.title}
                  </p>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/10 opacity-90 backdrop-blur-xs transition-all duration-300 group-hover:scale-105 group-hover:border-rose group-hover:bg-rose group-hover:opacity-100 sm:h-9 sm:w-9">
                  <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
