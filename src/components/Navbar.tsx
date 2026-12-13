"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, X } from "lucide-react";
import { BOUTIQUE_CONFIG } from "@/config/boutique";
import { WomanSilhouetteIcon } from "@/components/WomanSilhouetteIcon";
import { useWishlist } from "@/components/WishlistContext";

const LEFT_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/guia-de-tallas", label: "Guía de Tallas" },
];

const RIGHT_LINKS = [
  { href: "/closet", label: "Clóset" },
  { href: "/probador-ia", label: "Probador", isAtelier: true },
  { href: "/nosotros", label: "Nosotros" },
];

const ALL_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/closet", label: "Clóset Pre-Loved" },
  { href: "/probador-ia", label: "Probador", isAtelier: true },
  { href: "/guia-de-tallas", label: "Guía de Tallas" },
  { href: "/nosotros", label: "Nosotros" },
];

export function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { items, setDrawerOpen: setWishlistOpen } = useWishlist();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-500 ${
          scrolled
            ? "border-blush/30 bg-white/65 backdrop-blur-md shadow-xs"
            : "border-blush/60 bg-white/95 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto grid h-20 max-w-7xl grid-cols-3 items-center px-4 sm:h-24 sm:px-6 lg:px-8">
          {/* Columna Izquierda: Botón móvil + Links izquierdos desktop */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir menú de navegación"
              className="inline-flex items-center justify-center rounded-full p-2 text-charcoal transition hover:bg-ivory lg:hidden"
            >
              <Menu className="h-5 w-5 stroke-[1.5]" />
            </button>

            <nav
              aria-label="Navegación izquierda"
              className="hidden items-center gap-5 xl:gap-7 lg:flex"
            >
              {LEFT_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`group relative text-[11px] tracking-[0.18em] uppercase transition-colors ${
                      isActive
                        ? "font-medium text-charcoal"
                        : "text-warmgray hover:text-charcoal"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      className={`absolute -bottom-1.5 left-0 h-[1px] bg-rose transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Columna Central: Monograma A grande que cambia a rosado al pasar el cursor */}
          <div className="flex justify-center">
            <Link
              href="/"
              aria-label={BOUTIQUE_CONFIG.nombre}
              className="group flex items-center justify-center gap-3 sm:gap-4"
            >
              <span className="hidden font-sans text-sm font-light tracking-[0.34em] text-charcoal uppercase transition-colors duration-300 group-hover:text-rose lg:inline">
                Aires
              </span>
              <span className="relative block h-14 sm:h-16 transition-transform duration-500 group-hover:scale-105">
                <img
                  src="/logo-a.png"
                  alt={BOUTIQUE_CONFIG.nombre}
                  className="h-full w-auto opacity-0"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-charcoal transition-colors duration-300 group-hover:bg-rose"
                  style={{
                    WebkitMaskImage: "url('/logo-a.png')",
                    maskImage: "url('/logo-a.png')",
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                    maskPosition: "center",
                    WebkitMaskSize: "contain",
                    maskSize: "contain",
                  }}
                />
              </span>
              <span className="hidden text-[9px] font-light leading-relaxed tracking-[0.26em] text-warmgray uppercase transition-colors duration-300 group-hover:text-rose lg:inline">
                by Andrea
                <br />
                Hernández
              </span>
            </Link>
          </div>

          {/* Columna Derecha: Links derechos desktop + Silueta Probador móvil/tablet */}
          <div className="flex items-center justify-end gap-2 sm:gap-3 lg:gap-5 xl:gap-6">
            <nav
              aria-label="Navegación derecha"
              className="hidden items-center gap-5 xl:gap-7 lg:flex"
            >
              {RIGHT_LINKS.map((link) => {
                const isActive = pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`group relative inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase transition-colors ${
                      isActive
                        ? "font-medium text-charcoal"
                        : "text-warmgray hover:text-charcoal"
                    }`}
                  >
                    {link.isAtelier && (
                      <WomanSilhouetteIcon className="h-4 w-3.5 text-rose transition-transform duration-300 group-hover:scale-110" />
                    )}
                    <span>{link.label}</span>
                    <span
                      className={`absolute -bottom-1.5 left-0 h-[1px] bg-rose transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}

              <a
                href={BOUTIQUE_CONFIG.instagram.urlPerfil}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden text-[11px] tracking-[0.18em] text-warmgray uppercase transition hover:text-rose xl:inline-block"
              >
                {BOUTIQUE_CONFIG.instagram.usuario}
              </a>
            </nav>

            {/* Botón Mi Selección (Favoritos) */}
            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              aria-label="Abrir Mi Selección"
              className="relative inline-flex items-center justify-center rounded-full p-2 text-charcoal transition hover:bg-ivory hover:text-rose"
            >
              <Heart className="h-4 w-4 stroke-[1.5]" />
              {items.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-rose px-1 text-[9px] font-medium text-white">
                  {items.length}
                </span>
              )}
            </button>

            {/* Acceso rápido móvil y tablet con silueta femenina */}
            <Link
              href="/probador-ia"
              aria-label="Ir al Probador Virtual"
              className="inline-flex items-center gap-1.5 rounded-full border border-blush bg-ivory px-2.5 py-1.5 text-[10px] font-medium tracking-[0.14em] text-charcoal uppercase transition hover:border-rose sm:px-3 sm:tracking-[0.16em] lg:hidden"
            >
              <WomanSilhouetteIcon className="h-4 w-3 text-rose" />
              <span>Probar</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Drawer Móvil y Tablet Elegante */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-charcoal/30 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative flex h-full w-4/5 max-w-xs flex-col justify-between bg-ivory p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-blush/70 pb-5">
                <img
                  src={BOUTIQUE_CONFIG.logo}
                  alt={BOUTIQUE_CONFIG.nombre}
                  className="h-14 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Cerrar menú"
                  className="rounded-full p-2 text-charcoal hover:bg-blush/40"
                >
                  <X className="h-5 w-5 stroke-[1.5]" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-5">
                {ALL_LINKS.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`flex items-center justify-between border-b border-blush/40 pb-3.5 font-sans text-xl font-light tracking-[0.06em] transition ${
                        isActive ? "text-rose" : "text-charcoal hover:text-rose"
                      }`}
                    >
                      <span>{link.label}</span>
                      {link.isAtelier && (
                        <WomanSilhouetteIcon className="h-5 w-4 text-rose" />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-3 border-t border-blush/70 pt-5 text-xs text-warmgray">
              <p className="font-medium tracking-wider text-charcoal uppercase">
                {BOUTIQUE_CONFIG.ubicacion}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={BOUTIQUE_CONFIG.instagram.urlPerfil}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-rose/50 underline-offset-4 hover:text-charcoal"
                >
                  Instagram
                </a>
                <a
                  href={BOUTIQUE_CONFIG.facebook.urlPerfil}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-rose/50 underline-offset-4 hover:text-charcoal"
                >
                  Facebook
                </a>
                <a
                  href={BOUTIQUE_CONFIG.tiktok.urlPerfil}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-rose/50 underline-offset-4 hover:text-charcoal"
                >
                  TikTok
                </a>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
