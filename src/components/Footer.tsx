import React from "react";
import Link from "next/link";
import { BOUTIQUE_CONFIG } from "@/config/boutique";

export function Footer() {
  return (
    <footer className="border-t border-blush/70 bg-ivory text-charcoal">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <img
              src={BOUTIQUE_CONFIG.logo}
              alt={BOUTIQUE_CONFIG.nombre}
              className="h-20 w-auto object-contain"
            />
            <p className="mt-4 max-w-xs text-xs font-light leading-relaxed tracking-wide text-warmgray">
              De todo un poco · {BOUTIQUE_CONFIG.metodosPago} ·{" "}
              {BOUTIQUE_CONFIG.ubicacion}.
            </p>
          </div>

          <div className="space-y-3 text-xs lg:col-span-3">
            <p className="text-[10px] font-medium tracking-[0.24em] text-warmgray uppercase">
              Tienda
            </p>
            <ul className="space-y-2.5 font-light tracking-wide">
              <li>
                <Link href="/catalogo" className="transition hover:text-rose">
                  Catálogo completo
                </Link>
              </li>
              <li>
                <Link href="/closet" className="transition hover:text-rose">
                  Clóset Aires (Pre-Loved)
                </Link>
              </li>
              <li>
                <Link href="/probador-ia" className="transition hover:text-rose">
                  Probador Virtual IA
                </Link>
              </li>
              <li>
                <Link
                  href="/guia-de-tallas"
                  className="transition hover:text-rose"
                >
                  Guía de tallas
                </Link>
              </li>
              <li>
                <Link href="/nosotros" className="transition hover:text-rose">
                  Sobre Aires & Envíos
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-xs lg:col-span-3">
            <p className="text-[10px] font-medium tracking-[0.24em] text-warmgray uppercase">
              Atención
            </p>
            <p className="font-light text-warmgray">
              {BOUTIQUE_CONFIG.direccionReferencial}
            </p>
            <p className="font-light text-warmgray">
              {BOUTIQUE_CONFIG.horarioAtencion}
            </p>
          </div>

          <div className="space-y-3 text-xs lg:col-span-2">
            <p className="text-[10px] font-medium tracking-[0.24em] text-warmgray uppercase">
              Redes
            </p>
            <div className="flex flex-col gap-2.5 font-light tracking-wider uppercase">
              <a
                href={BOUTIQUE_CONFIG.instagram.urlPerfil}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-rose"
              >
                Instagram →
              </a>
              <a
                href={BOUTIQUE_CONFIG.facebook.urlPerfil}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-rose"
              >
                Facebook →
              </a>
              <a
                href={BOUTIQUE_CONFIG.tiktok.urlPerfil}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-rose"
              >
                TikTok →
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-blush/60 pt-6 text-[11px] font-light tracking-wider text-warmgray sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BOUTIQUE_CONFIG.nombre} ·{" "}
            {BOUTIQUE_CONFIG.subtitulo}
          </p>
          <p>Consultas vía Instagram {BOUTIQUE_CONFIG.instagram.usuario}</p>
        </div>
      </div>
    </footer>
  );
}
