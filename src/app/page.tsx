import React from "react";
import Link from "next/link";
import { ArrowUpRight, CreditCard, MapPin, Truck } from "lucide-react";
import {
  CATEGORIAS,
  CLOSET_PRODUCTS,
  type CategoriaProducto,
  PRODUCTS,
} from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { LookbookCarousel } from "@/components/LookbookCarousel";
import { WomanSilhouetteIcon } from "@/components/WomanSilhouetteIcon";
import {
  EditorialDivider,
  SparkleCluster,
} from "@/components/EditorialDivider";
import { BOUTIQUE_CONFIG } from "@/config/boutique";

const CATEGORY_SHOWCASE: Record<
  CategoriaProducto,
  { image: string; subtitle: string }
> = {
  Vestidos: {
    image: "/productos/vestido-celeste-hielo.jpg",
    subtitle: "Gala, cóctel y enteritos",
  },
  Carteras: {
    image: "/productos/cartera-curva-blanca.jpg",
    subtitle: "Diseños estructurados y gamuza",
  },
  "Ropa Deportiva": {
    image: "/productos/conjunto-adidas-rosado.jpg",
    subtitle: "Conjuntos y petos",
  },
  Gafas: {
    image: "/productos/gafas-fendi-negra.jpg",
    subtitle: "Fendi, Prada, D&G y más",
  },
  "Zapatos y Zapatillas": {
    image: "/productos/zapatillas-nb-9060-pink.jpg",
    subtitle: "New Balance y Nike",
  },
  Accesorios: {
    image: "/productos/gorra-new-balance-rosa.jpg",
    subtitle: "Gorras exclusivas",
  },
};

export default function HomePage() {
  const destacados = [
    PRODUCTS.find((p) => p.slug === "vestido-largo-celeste-hielo"),
    PRODUCTS.find((p) => p.slug === "cartera-curva-blanca-texturizada"),
    PRODUCTS.find((p) => p.slug === "new-balance-9060-pink-edition"),
    PRODUCTS.find((p) => p.slug === "gafas-fendi-negro-dorado"),
    PRODUCTS.find((p) => p.slug === "conjunto-adidas-rosado"),
    PRODUCTS.find((p) => p.slug === "gorra-new-balance-rosa-pastel"),
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="bg-white">
      {/* Carrusel Lookbook Editorial (Sin ticker debajo) */}
      <LookbookCarousel />

      {/* Colecciones en formato cuadrado grande */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-blush/60 pb-5 sm:flex-row sm:items-end sm:pb-6">
          <div>
            <p className="text-[11px] tracking-[0.28em] text-warmgray uppercase">
              Curaduría {BOUTIQUE_CONFIG.instagram.usuario}
            </p>
            <h2 className="mt-2 font-sans text-2xl font-light tracking-[0.14em] text-charcoal uppercase sm:text-4xl">
              Colecciones
            </h2>
          </div>
          <Link
            href="/catalogo"
            className="text-xs font-medium tracking-[0.2em] text-charcoal uppercase transition hover:text-rose"
          >
            Ver catálogo completo →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:mt-10 sm:gap-6 md:grid-cols-3 lg:gap-7">
          {CATEGORIAS.map((cat) => {
            const count = PRODUCTS.filter((p) => p.categoria === cat).length;
            const info = CATEGORY_SHOWCASE[cat];
            return (
              <Link
                key={cat}
                href={`/catalogo?categoria=${encodeURIComponent(cat)}`}
                className="group relative aspect-square overflow-hidden border border-blush/40 bg-ivory transition-all duration-500 hover:border-rose/60 hover:shadow-lg"
              >
                <img
                  src={info.image}
                  alt={cat}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent transition-opacity duration-500 group-hover:from-charcoal/85" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5 text-white sm:p-5 lg:p-6">
                  <div className="min-w-0">
                    <p className="text-[9px] tracking-[0.22em] text-blush uppercase sm:text-[10px] sm:tracking-[0.24em]">
                      {count} {count === 1 ? "pieza" : "piezas"}
                    </p>
                    <h3 className="mt-0.5 truncate font-sans text-sm font-light tracking-[0.06em] uppercase sm:mt-1 sm:text-lg lg:text-xl lg:tracking-[0.08em]">
                      {cat}
                    </h3>
                    <p className="mt-1 hidden max-h-0 overflow-hidden text-[11px] font-light tracking-wide text-white/85 opacity-0 transition-all duration-500 sm:block sm:group-hover:max-h-10 sm:group-hover:opacity-100">
                      {info.subtitle}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/10 backdrop-blur-xs transition-all duration-300 group-hover:border-rose group-hover:bg-rose sm:h-10 sm:w-10">
                    <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Separador editorial con estrellas del logo */}
      <EditorialDivider />

      {/* Piezas Destacadas — Fotos cuadradas grandes */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-blush/60 pb-5 sm:flex-row sm:items-end sm:pb-6">
          <div>
            <p className="text-[11px] tracking-[0.28em] text-warmgray uppercase">
              Selección de Temporada
            </p>
            <h2 className="mt-2 font-sans text-2xl font-light tracking-[0.14em] text-charcoal uppercase sm:text-4xl">
              Piezas destacadas
            </h2>
          </div>
          <Link
            href="/catalogo"
            className="text-xs font-medium tracking-[0.2em] text-charcoal uppercase transition hover:text-rose"
          >
            Explorar todo →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:mt-12 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-14">
          {destacados.map((producto) => (
            <ProductCard key={producto.slug} producto={producto} />
          ))}
        </div>
      </section>

      {/* Editorial Split — Shop the Look */}
      <section className="border-t border-blush/60 bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-7">
            <Link
              href="/producto/vestido-largo-celeste-hielo"
              className="group relative block aspect-[4/5] overflow-hidden border border-blush/50 bg-ivory"
            >
              <img
                src="/productos/vestido-celeste-hielo.jpg"
                alt="Editorial Aires — Look de Gala"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <div className="absolute bottom-5 left-5 border border-white/60 bg-white/90 px-4 py-2 text-[10px] tracking-[0.24em] text-charcoal uppercase backdrop-blur-xs">
                Edit de Gala · @airesbq.cl
              </div>
            </Link>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-[11px] tracking-[0.26em] text-rose uppercase">
                Completa el Look
              </p>
              <h2 className="mt-2 font-sans text-3xl font-light tracking-[0.1em] text-charcoal uppercase sm:text-4xl">
                Curaduría de Noche
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-warmgray">
                Combina siluetas de gala con carteras estructuradas y gafas de
                diseñador disponibles ahora en Aires Boutique.
              </p>
            </div>

            <div className="divide-y divide-blush/60 border-y border-blush/60">
              {[
                {
                  slug: "vestido-largo-celeste-hielo",
                  img: "/productos/vestido-celeste-hielo.jpg",
                  title: "Vestido Largo Celeste Hielo",
                  sub: "Vestidos · Tallas XS / S",
                },
                {
                  slug: "cartera-curva-blanca-texturizada",
                  img: "/productos/cartera-curva-blanca.jpg",
                  title: "Cartera Curva Blanca Texturizada",
                  sub: "Carteras · $180.000",
                },
                {
                  slug: "gafas-fendi-negro-dorado",
                  img: "/productos/gafas-fendi-negra.jpg",
                  title: "Gafas Fendi Negro & Dorado",
                  sub: "Gafas · Consultar valor",
                },
              ].map((piece) => (
                <Link
                  key={piece.slug}
                  href={`/producto/${piece.slug}`}
                  className="group flex items-center gap-4 py-4 transition hover:bg-ivory/60"
                >
                  <div className="h-16 w-16 shrink-0 overflow-hidden border border-blush/50 bg-ivory">
                    <img
                      src={piece.img}
                      alt={piece.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-light tracking-wide text-charcoal group-hover:text-rose">
                      {piece.title}
                    </p>
                    <p className="mt-0.5 text-[11px] tracking-wider text-warmgray uppercase">
                      {piece.sub}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-warmgray transition group-hover:text-rose" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clóset Aires — Moda Circular & Precios Accesibles */}
      <section className="border-t border-blush/60 bg-ivory/45 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-blush/60 pb-5 sm:flex-row sm:items-end sm:pb-6">
            <div>
              <p className="text-[11px] tracking-[0.28em] text-rose uppercase">
                Segunda Vida · Precios Accesibles
              </p>
              <h2 className="mt-2 font-sans text-2xl font-light tracking-[0.14em] text-charcoal uppercase sm:text-4xl">
                Clóset Aires
              </h2>
            </div>
            <Link
              href="/closet"
              className="text-xs font-medium tracking-[0.2em] text-charcoal uppercase transition hover:text-rose"
            >
              Explorar el Clóset →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:mt-10 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
            {CLOSET_PRODUCTS.map((producto) => (
              <ProductCard key={producto.slug} producto={producto} />
            ))}
          </div>
        </div>
      </section>

      {/* Banner Probador Virtual con Silueta Femenina */}
      <section className="border-y border-blush/60 bg-ivory">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 py-14 text-center sm:px-6 sm:py-20 md:flex-row md:text-left lg:px-8">
          <div className="flex flex-col items-center gap-6 md:flex-row">
            <div className="flex h-24 w-20 shrink-0 items-center justify-center rounded-full border border-rose/40 bg-white text-rose shadow-xs">
              <WomanSilhouetteIcon className="h-14 w-10" />
            </div>
            <div className="max-w-xl space-y-2.5">
              <p className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.26em] text-rose uppercase">
                <SparkleCluster className="h-4 w-4 text-rose" />
                <span>Atelier Digital Aires</span>
              </p>
              <h2 className="font-sans text-2xl font-light leading-snug tracking-[0.06em] text-charcoal sm:text-4xl">
                Pruébate el look antes de escribirnos por DM.
              </h2>
              <p className="text-sm leading-relaxed text-warmgray sm:text-base">
                Calcula tu talla exacta y visualiza nuestras prendas sobre tu
                fotografía en segundos.
              </p>
            </div>
          </div>
          <Link
            href="/probador-ia"
            className="shrink-0 rounded-full bg-charcoal px-9 py-4 text-xs font-medium tracking-[0.2em] text-white uppercase shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-rose hover:shadow-md"
          >
            Ir al Probador
          </Link>
        </div>
      </section>

      {/* Pilares de Servicio — Simétricos y Minimalistas */}
      <section className="border-t border-blush/50 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-1 divide-y divide-blush/50 md:grid-cols-3 md:divide-x md:divide-y-0">
            {[
              {
                icon: MapPin,
                title: "Osorno, Chile",
                desc: "Asesoría cercana y coordinación directa vía Instagram DM.",
              },
              {
                icon: Truck,
                title: "Envíos a todo Chile",
                desc: "Despachos rápidos desde la Región de Los Lagos a tu ciudad.",
              },
              {
                icon: CreditCard,
                title: "Todo método de pago",
                desc: "Transferencia, tarjetas de débito y crédito disponibles.",
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col items-center px-6 py-8 text-center md:px-8 md:py-4"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-blush bg-ivory text-rose">
                    <Icon className="h-5 w-5 stroke-[1.4]" />
                  </div>
                  <h3 className="mt-4 font-sans text-xs font-medium tracking-[0.22em] text-charcoal uppercase sm:text-[13px]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 max-w-[250px] text-xs font-light leading-relaxed text-warmgray">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
