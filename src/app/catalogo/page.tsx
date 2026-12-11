import React, { Suspense } from "react";
import { CatalogClient } from "@/components/CatalogClient";

export const metadata = {
  title: "Catálogo | Aires Boutique Osorno",
  description:
    "Explora vestidos, gafas, ropa deportiva, zapatos y accesorios en Aires Boutique.",
};

export default function CatalogoPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-blush/70 pb-6">
        <p className="text-[11px] tracking-[0.22em] text-warmgray uppercase">
          Colección Completa
        </p>
        <h1 className="mt-1 font-serif text-4xl text-charcoal sm:text-5xl">
          Catálogo Aires
        </h1>
        <p className="mt-2 max-w-xl text-sm text-warmgray">
          Selecciona una categoría para filtrar las piezas disponibles. Cada
          prenda incluye su tabla de medidas y acceso directo a consulta por
          Instagram DM.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="py-12 text-center text-sm text-warmgray">
            Cargando catálogo...
          </div>
        }
      >
        <CatalogClient />
      </Suspense>
    </div>
  );
}
