"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import Link from "next/link";
import { Instagram, Trash2, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { BOUTIQUE_CONFIG, formatCLP } from "@/config/boutique";
import { useToast } from "@/components/ToastContext";

interface WishlistContextValue {
  items: string[];
  toggleItem: (slug: string) => void;
  isSaved: (slug: string) => boolean;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
}

const WishlistContext = createContext<WishlistContextValue | undefined>(
  undefined
);

const STORAGE_KEY = "aires_boutique_wishlist_v1";

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          setItems(parsed.filter((s): s is string => typeof s === "string"));
        }
      }
    } catch {
      // Ignorar errores de almacenamiento
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignorar
    }
  }, [items]);

  const toggleItem = useCallback((slug: string) => {
    setItems((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }, []);

  const isSaved = useCallback(
    (slug: string) => items.includes(slug),
    [items]
  );

  const savedProducts = PRODUCTS.filter((p) => items.includes(p.slug));

  const handleSendAllToDM = async () => {
    if (savedProducts.length === 0) return;
    const listText = savedProducts
      .map((p) => `- ${p.nombre} (${formatCLP(p.precioCLP)})`)
      .join("\n");
    const mensaje = `Hola Aires Boutique! Me interesan estas piezas de mi selección:\n${listText}\n¿Tienen disponibilidad?`;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(mensaje);
      }
      showToast("Selección copiada. Pégala en nuestro Instagram DM.");
    } catch {
      showToast("Abriendo Instagram @airesbq.cl.");
    }

    window.open(
      BOUTIQUE_CONFIG.instagram.urlDM,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <WishlistContext.Provider
      value={{ items, toggleItem, isSaved, drawerOpen, setDrawerOpen }}
    >
      {children}

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mi Selección"
        >
          <div
            className="fixed inset-0 bg-charcoal/35 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative flex h-full w-full max-w-md flex-col justify-between bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-blush/70 pb-4">
              <div>
                <p className="text-[10px] tracking-[0.24em] text-warmgray uppercase">
                  Aires Boutique
                </p>
                <h2 className="mt-0.5 text-lg font-light tracking-[0.12em] text-charcoal uppercase">
                  Mi Selección ({savedProducts.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Cerrar Mi Selección"
                className="rounded-full p-2 text-charcoal transition hover:bg-ivory"
              >
                <X className="h-5 w-5 stroke-[1.5]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-5">
              {savedProducts.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="text-sm font-light text-warmgray">
                    Aún no has guardado piezas en tu selección.
                  </p>
                  <Link
                    href="/catalogo"
                    onClick={() => setDrawerOpen(false)}
                    className="mt-4 rounded-full border border-charcoal px-6 py-2.5 text-[11px] tracking-[0.18em] text-charcoal uppercase transition hover:bg-charcoal hover:text-white"
                  >
                    Explorar catálogo
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {savedProducts.map((prod) => (
                    <li
                      key={prod.slug}
                      className="flex items-center gap-4 border-b border-blush/50 pb-4"
                    >
                      <Link
                        href={`/producto/${prod.slug}`}
                        onClick={() => setDrawerOpen(false)}
                        className="h-20 w-16 shrink-0 overflow-hidden bg-ivory"
                      >
                        <img
                          src={prod.imagenes[0]}
                          alt={prod.nombre}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] tracking-[0.18em] text-warmgray uppercase">
                          {prod.categoria}
                        </p>
                        <Link
                          href={`/producto/${prod.slug}`}
                          onClick={() => setDrawerOpen(false)}
                          className="mt-0.5 block truncate text-sm font-light text-charcoal hover:text-rose"
                        >
                          {prod.nombre}
                        </Link>
                        <p className="mt-1 text-xs font-medium text-charcoal">
                          {formatCLP(prod.precioCLP)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleItem(prod.slug)}
                        aria-label={`Quitar ${prod.nombre}`}
                        className="rounded-full p-2 text-warmgray transition hover:bg-ivory hover:text-rose"
                      >
                        <Trash2 className="h-4 w-4 stroke-[1.5]" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {savedProducts.length > 0 && (
              <div className="border-t border-blush/70 pt-4">
                <button
                  type="button"
                  onClick={handleSendAllToDM}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-charcoal px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-white uppercase transition hover:bg-rose"
                >
                  <Instagram className="h-4 w-4" />
                  <span>Consultar selección por DM</span>
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error("useWishlist debe utilizarse dentro de WishlistProvider");
  }
  return ctx;
}
