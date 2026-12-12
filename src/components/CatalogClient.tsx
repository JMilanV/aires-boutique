"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import {
  CATEGORIAS,
  type CategoriaProducto,
  getProductsByCategory,
} from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

type SortOption = "destacados" | "nuevos" | "precio-asc" | "precio-desc";

export function CatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const categoriaParam = searchParams.get("categoria");

  const initialCategory: CategoriaProducto | "Todos" =
    categoriaParam && CATEGORIAS.includes(categoriaParam as CategoriaProducto)
      ? (categoriaParam as CategoriaProducto)
      : "Todos";

  const [selectedCategory, setSelectedCategory] = useState<
    CategoriaProducto | "Todos"
  >(initialCategory);

  const [onlyTryOn, setOnlyTryOn] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("destacados");

  const handleCategoryChange = (cat: CategoriaProducto | "Todos") => {
    setSelectedCategory(cat);
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "Todos") {
      params.delete("categoria");
    } else {
      params.set("categoria", cat);
    }
    const query = params.toString();
    router.replace(query ? `/catalogo?${query}` : "/catalogo", { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    let list = getProductsByCategory(selectedCategory);

    if (onlyTryOn) {
      list = list.filter((p) => p.aptoParaProbadorIA);
    }

    const q = searchQuery.trim().toLowerCase();
    if (q.length > 0) {
      list = list.filter(
        (p) =>
          p.nombre.toLowerCase().includes(q) ||
          p.descripcionBreve.toLowerCase().includes(q) ||
          p.categoria.toLowerCase().includes(q)
      );
    }

    if (sortBy === "nuevos") {
      list = [...list].sort(
        (a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew))
      );
    } else if (sortBy === "precio-asc") {
      list = [...list].sort(
        (a, b) => (a.precioCLP ?? Infinity) - (b.precioCLP ?? Infinity)
      );
    } else if (sortBy === "precio-desc") {
      list = [...list].sort(
        (a, b) => (b.precioCLP ?? -1) - (a.precioCLP ?? -1)
      );
    }

    return list;
  }, [selectedCategory, onlyTryOn, searchQuery, sortBy]);

  return (
    <div className="mt-6 space-y-8">
      {/* Buscador y Ordenamiento */}
      <div className="flex flex-col gap-3 border-b border-blush/50 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-warmgray" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar prenda, marca o tono..."
            className="w-full rounded-full border border-blush bg-ivory/70 py-2.5 pl-10 pr-9 text-xs text-charcoal placeholder:text-warmgray/80 outline-none transition focus:border-rose focus:bg-white"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Limpiar búsqueda"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-warmgray hover:text-charcoal"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
          <span className="text-[11px] tracking-[0.18em] text-warmgray uppercase">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "pieza" : "piezas"}
          </span>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Ordenar catálogo"
            className="rounded-full border border-blush bg-white px-4 py-2 text-xs tracking-wider text-charcoal outline-none focus:border-rose"
          >
            <option value="destacados">Orden: Destacados</option>
            <option value="nuevos">Primero novedades (NEW)</option>
            <option value="precio-asc">Menor precio</option>
            <option value="precio-desc">Mayor precio</option>
          </select>
        </div>
      </div>

      {/* Barra de filtros por categoría */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:pb-0">
          {(["Todos", ...CATEGORIAS] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs tracking-[0.12em] uppercase transition ${
                  active
                    ? "bg-charcoal text-white"
                    : "border border-blush bg-ivory text-warmgray hover:border-rose hover:text-charcoal"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2.5 self-start text-xs text-warmgray sm:self-auto">
          <input
            type="checkbox"
            checked={onlyTryOn}
            onChange={(e) => setOnlyTryOn(e.target.checked)}
            className="h-4 w-4 rounded border-blush accent-rose"
          />
          <span>Solo aptas para Probador IA</span>
        </label>
      </div>

      {/* Grilla de productos */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-blush/70 bg-ivory/60 px-6 py-14 text-center">
          <p className="text-xl font-light tracking-wide text-charcoal">
            No encontramos prendas con ese filtro
          </p>
          <p className="mt-2 text-sm text-warmgray">
            Prueba limpiando el buscador o seleccionando otra categoría.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3">
          {filteredProducts.map((producto) => (
            <ProductCard key={producto.slug} producto={producto} />
          ))}
        </div>
      )}
    </div>
  );
}
