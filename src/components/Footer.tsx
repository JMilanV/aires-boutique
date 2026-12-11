import React from "react";
import Link from "next/link";
import { BOUTIQUE_CONFIG } from "@/config/boutique";

export function Footer() {
  return (
    <footer className="border-t border-blush/70 bg-ivory text-charcoal">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <img
              src={BOUTIQUE_CONFIG.logo}
              alt={BOUTIQUE_CONFIG.nombre}
              className="h-20 w-auto object-contain"
            />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-warmgray">
              De todo un poco · {BOUTIQUE_CONFIG.metodosPago} ·{" "}
              {BOUTIQUE_CONFIG.ubicacion}.
            </p>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="text-xs font-medium tracking-[0.18em] text-warmgray uppercase">
              Explorar
            </p>
            <ul className="space-y-2">
              <li>
                <Link href="/catalogo" className="hover:text-rose transition">
                  Catálogo completo
                </Link>
              </li>
              <li>
                <Link href="/probador-ia" className="hover:text-rose transition">
                  Probador Virtual IA
                </Link>
              </li>
              <li>
                <Link href="/guia-de-tallas" className="hover:text-rose transition">
                  Guía de tallas
                </Link>
              </li>
              <li>
                <Link href="/nosotros" className="hover:text-rose transition">
                  Sobre Aires & Envíos
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="text-xs font-medium tracking-[0.18em] text-warmgray uppercase">
              Contacto Directo
            </p>
            <p className="text-warmgray">{BOUTIQUE_CONFIG.direccionReferencial}</p>
            <p className="text-warmgray">{BOUTIQUE_CONFIG.horarioAtencion}</p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href={BOUTIQUE_CONFIG.instagram.urlPerfil}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium tracking-[0.14em] uppercase underline decoration-rose/60 underline-offset-4 hover:text-rose"
              >
                Instagram
              </a>
              <a
                href={BOUTIQUE_CONFIG.facebook.urlPerfil}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium tracking-[0.14em] uppercase underline decoration-rose/60 underline-offset-4 hover:text-rose"
              >
                Facebook
              </a>
              <a
                href={BOUTIQUE_CONFIG.tiktok.urlPerfil}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium tracking-[0.14em] uppercase underline decoration-rose/60 underline-offset-4 hover:text-rose"
              >
                TikTok
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-blush/60 pt-6 text-xs text-warmgray sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {BOUTIQUE_CONFIG.nombre}. Osorno, Chile.</p>
          <p>Atención personalizada vía Instagram DM ({BOUTIQUE_CONFIG.instagram.usuario})</p>
        </div>
      </div>
    </footer>
  );
}
