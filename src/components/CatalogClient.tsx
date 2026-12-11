"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  CATEGORIAS,
  type CategoriaProducto,
  getProductsByCategory,
} from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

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
    const byCat = getProductsByCategory(selectedCategory);
    return onlyTryOn ? byCat.filter((p) => p.aptoParaProbadorIA) : byCat;
  }, [selectedCategory, onlyTryOn]);

  return (
    <div className="mt-6 space-y-8">
      {/* Barra de filtros Mobile-First */}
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
          <p className="font-serif text-2xl text-charcoal">
            No encontramos prendas con ese filtro
          </p>
          <p className="mt-2 text-sm text-warmgray">
            Prueba seleccionando otra categoría o quitando el filtro de Probador
            IA.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((producto) => (
            <ProductCard key={producto.slug} producto={producto} />
          ))}
        </div>
      )}
    </div>
  );
}
