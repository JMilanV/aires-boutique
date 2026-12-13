import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { CLOSET_PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { BOUTIQUE_CONFIG } from "@/config/boutique";

export const metadata: Metadata = {
  title: "Clóset Aires (Pre-Loved) | Aires Boutique",
  description:
    "Prendas de segunda vida cuidadosamente seleccionadas en excelente estado y a precios más accesibles en Osorno, Chile.",
};

export default function ClosetPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Encabezado editorial */}
      <div className="border-b border-blush/60 pb-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.26em] text-rose uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Segunda Vida · Moda Circular</span>
            </p>
            <h1 className="mt-2 font-sans text-3xl font-light tracking-[0.12em] text-charcoal uppercase sm:text-4xl">
              Clóset Aires
            </h1>
            <p className="mt-3 text-sm font-light leading-relaxed text-warmgray sm:text-base">
              Piezas únicas pre-loved en estado impecable, revisadas e
              higienizadas una a una para ofrecerte moda femenina de calidad a
              precios más accesibles.
            </p>
          </div>

          <a
            href={BOUTIQUE_CONFIG.instagram.urlPerfil}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded-full border border-blush bg-ivory px-6 py-3 text-[11px] font-medium tracking-[0.18em] text-charcoal uppercase transition hover:border-rose hover:text-rose"
          >
            Consultar disponibilidad por DM →
          </a>
        </div>

        {/* Garantías del Clóset */}
        <div className="mt-6 flex flex-wrap gap-3">
          {[
            "Estado 9/10 a 10/10 verificado",
            "Prendas únicas e irrepetibles",
            "Precios accesibles · Envíos a todo Chile",
          ].map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full border border-blush/70 bg-ivory/70 px-3.5 py-1.5 text-[11px] font-light tracking-wide text-charcoal"
            >
              <Check className="h-3.5 w-3.5 text-rose" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Grilla de prendas Pre-Loved */}
      <div className="mt-10 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-14">
        {CLOSET_PRODUCTS.map((producto) => (
          <ProductCard key={producto.slug} producto={producto} />
        ))}
      </div>

      {/* Invitación a Catálogo nuevo */}
      <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-blush/60 pt-10 text-center sm:flex-row sm:text-left">
        <div>
          <p className="text-[10px] tracking-[0.24em] text-warmgray uppercase">
            ¿Buscas estrenos de temporada?
          </p>
          <p className="mt-1 font-sans text-lg font-light tracking-wide text-charcoal">
            Explora nuestras piezas nuevas recién llegadas de Instagram.
          </p>
        </div>
        <Link
          href="/catalogo"
          className="shrink-0 rounded-full bg-charcoal px-7 py-3 text-xs font-medium tracking-[0.18em] text-white uppercase transition hover:bg-rose"
        >
          Ir al Catálogo Nuevo
        </Link>
      </div>
    </div>
  );
}
