"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Ruler } from "lucide-react";
import { WomanSilhouetteIcon } from "@/components/WomanSilhouetteIcon";
import type { Producto } from "@/data/products";
import { formatCLP } from "@/config/boutique";
import { InstagramDMButton } from "@/components/InstagramDMButton";

interface ProductDetailClientProps {
  producto: Producto;
}

export function ProductDetailClient({ producto }: ProductDetailClientProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(
    producto.tallasDisponibles[0] ?? "Única"
  );

  const medidasActuales = producto.medidasPorTalla[selectedSize];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <Link
        href="/catalogo"
        className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-warmgray uppercase transition hover:text-rose"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Volver al catálogo</span>
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Galería */}
        <div className="space-y-3">
          <div className="aspect-[3/4] overflow-hidden rounded-3xl bg-ivory">
            <img
              src={producto.imagenes[selectedImage] ?? producto.imagenes[0]}
              alt={producto.nombre}
              className="h-full w-full object-cover"
            />
          </div>

          {producto.imagenes.length > 1 && (
            <div className="flex gap-3">
              {producto.imagenes.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-[3/4] w-20 overflow-hidden rounded-xl border-2 transition ${
                    selectedImage === idx
                      ? "border-rose"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${producto.nombre} vista ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Información y acciones */}
        <div className="flex flex-col justify-center space-y-6">
          <div>
            <p className="text-[11px] tracking-[0.22em] text-warmgray uppercase">
              {producto.categoria}
            </p>
            <h1 className="mt-1.5 font-serif text-3xl text-charcoal sm:text-4xl">
              {producto.nombre}
            </h1>
            <p className="mt-3 text-xl font-medium text-charcoal">
              {formatCLP(producto.precioCLP)}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-warmgray sm:text-base">
            {producto.descripcionBreve}
          </p>

          {/* Selector de tallas */}
          <div className="space-y-3 border-t border-blush/60 pt-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium tracking-[0.16em] text-charcoal uppercase">
                Talla seleccionada: {selectedSize}
              </span>
              <Link
                href="/guia-de-tallas"
                className="inline-flex items-center gap-1.5 text-xs text-warmgray underline decoration-rose/50 underline-offset-4 hover:text-charcoal"
              >
                <Ruler className="h-3.5 w-3.5 text-rose" />
                <span>Guía de tallas</span>
              </Link>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {producto.tallasDisponibles.map((talla) => {
                const active = selectedSize === talla;
                return (
                  <button
                    key={talla}
                    type="button"
                    onClick={() => setSelectedSize(talla)}
                    className={`min-w-[3.25rem] rounded-full px-4 py-2 text-xs font-medium tracking-wider transition ${
                      active
                        ? "bg-charcoal text-white"
                        : "border border-blush bg-ivory text-charcoal hover:border-rose"
                    }`}
                  >
                    {talla}
                  </button>
                );
              })}
            </div>

            {/* Medidas de la talla seleccionada */}
            {medidasActuales && (
              <div className="rounded-2xl border border-blush/70 bg-ivory/70 p-4 text-xs text-warmgray">
                <p className="mb-1.5 font-medium tracking-wider text-charcoal uppercase">
                  Referencias talla {selectedSize}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-1">
                  {medidasActuales.bustoCm && (
                    <span>
                      Busto: {medidasActuales.bustoCm[0]}–{medidasActuales.bustoCm[1]} cm
                    </span>
                  )}
                  {medidasActuales.cinturaCm && (
                    <span>
                      Cintura: {medidasActuales.cinturaCm[0]}–{medidasActuales.cinturaCm[1]} cm
                    </span>
                  )}
                  {medidasActuales.caderaCm && (
                    <span>
                      Cadera: {medidasActuales.caderaCm[0]}–{medidasActuales.caderaCm[1]} cm
                    </span>
                  )}
                  {medidasActuales.pieCm && (
                    <span>
                      Largo pie: {medidasActuales.pieCm[0]}–{medidasActuales.pieCm[1]} cm
                    </span>
                  )}
                  {medidasActuales.largoCm && (
                    <span>Largo prenda: {medidasActuales.largoCm} cm</span>
                  )}
                  {medidasActuales.detalle && (
                    <span>{medidasActuales.detalle}</span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Botones de acción */}
          <div className="space-y-3 pt-2">
            <InstagramDMButton
              nombreProducto={producto.nombre}
              tallaSeleccionada={selectedSize}
            />

            {producto.aptoParaProbadorIA && (
              <Link
                href={`/probador-ia?producto=${encodeURIComponent(producto.slug)}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-rose/60 bg-blush/35 px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-charcoal uppercase transition hover:bg-blush/70"
              >
                <WomanSilhouetteIcon className="h-4 w-3.5 text-rose" />
                <span>Probar esta prenda con IA</span>
              </Link>
            )}
          </div>

          <p className="text-xs leading-relaxed text-warmgray">
            Envíos a todo Chile desde Osorno. Al presionar consultar, copiamos
            tu mensaje personalizado para que solo lo pegues en nuestro Instagram
            DM.
          </p>
        </div>
      </div>
    </div>
  );
}
