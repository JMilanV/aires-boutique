import React from "react";
import Link from "next/link";
import { Instagram, MapPin, PackageCheck, Sparkles } from "lucide-react";
import { BOUTIQUE_CONFIG } from "@/config/boutique";

export const metadata = {
  title: "Nosotros | Aires Boutique Osorno",
  description:
    "Conoce Aires Boutique en Osorno, Región de Los Lagos. Calidad curada, envíos a todo Chile y atención personalizada por Instagram DM.",
};

export default function NosotrosPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-14 px-4 py-10 sm:px-6 lg:px-8">
      {/* Cabecera editorial */}
      <section className="grid items-center gap-10 md:grid-cols-2">
        <div className="space-y-5">
          <p className="text-[11px] tracking-[0.22em] text-rose uppercase">
            {BOUTIQUE_CONFIG.nombre} · {BOUTIQUE_CONFIG.subtitulo}
          </p>
          <h1 className="font-serif text-4xl leading-tight text-charcoal sm:text-5xl">
            Moda femenina desde{" "}
            <span className="italic">Osorno</span> con envíos a todo Chile.
          </h1>
          <p className="text-sm leading-relaxed text-warmgray sm:text-base">
            De todo un poco en un solo lugar: ropa deportiva, vestidos, gafas,
            calzado y accesorios seleccionados con dedicación. Aceptamos{" "}
            <strong className="font-medium text-charcoal">
              todo método de pago
            </strong>{" "}
            y respondemos tus consultas directamente por Instagram DM.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={BOUTIQUE_CONFIG.instagram.urlPerfil}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-xs font-medium tracking-[0.16em] text-white uppercase transition hover:bg-rose"
            >
              <Instagram className="h-4 w-4" />
              <span>Seguir en Instagram</span>
            </a>
            <a
              href={BOUTIQUE_CONFIG.facebook.urlPerfil}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-blush px-6 py-3 text-xs font-medium tracking-[0.16em] text-charcoal uppercase transition hover:border-rose"
            >
              <span>Facebook</span>
            </a>
            <a
              href={BOUTIQUE_CONFIG.tiktok.urlPerfil}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-blush px-6 py-3 text-xs font-medium tracking-[0.16em] text-charcoal uppercase transition hover:border-rose"
            >
              <span>TikTok</span>
            </a>
          </div>
        </div>

        <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-ivory">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80"
            alt="Aires Boutique Osorno"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Pilares: Ubicación, Calidad y Envíos */}
      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-blush/70 bg-ivory/60 p-6">
          <MapPin className="h-5 w-5 text-rose" />
          <h2 className="mt-4 font-serif text-2xl text-charcoal">
            Osorno, Los Lagos
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-warmgray">
            {BOUTIQUE_CONFIG.direccionReferencial}. {BOUTIQUE_CONFIG.horarioAtencion}.
          </p>
        </div>

        <div className="rounded-3xl border border-blush/70 bg-ivory/60 p-6">
          <Sparkles className="h-5 w-5 text-rose" />
          <h2 className="mt-4 font-serif text-2xl text-charcoal">
            Calidad & Calce
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-warmgray">
            Medimos cada prenda para ofrecerte una{" "}
            <Link href="/guia-de-tallas" className="underline decoration-rose">
              guía de tallas real
            </Link>{" "}
            y nuestro Probador Virtual IA antes de comprar.
          </p>
        </div>

        <div className="rounded-3xl border border-blush/70 bg-ivory/60 p-6">
          <PackageCheck className="h-5 w-5 text-rose" />
          <h2 className="mt-4 font-serif text-2xl text-charcoal">
            Envíos a Todo Chile
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-warmgray">
            {BOUTIQUE_CONFIG.envios.local} {BOUTIQUE_CONFIG.envios.nacional}
          </p>
        </div>
      </section>
    </div>
  );
}
