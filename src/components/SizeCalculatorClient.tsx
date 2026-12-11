"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { recommendSizeForProduct } from "@/lib/sizing";

export function SizeCalculatorClient() {
  const garments = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          p.categoria === "Vestidos" ||
          p.categoria === "Ropa Deportiva" ||
          p.categoria === "Zapatos y Zapatillas"
      ),
    []
  );

  const [selectedSlug, setSelectedSlug] = useState(garments[0].slug);
  const [bustoCm, setBustoCm] = useState("88");
  const [cinturaCm, setCinturaCm] = useState("68");
  const [caderaCm, setCaderaCm] = useState("94");
  const [largoPieCm, setLargoPieCm] = useState("24.0");
  const [estaturaCm, setEstaturaCm] = useState("165");

  const producto = useMemo(
    () => garments.find((p) => p.slug === selectedSlug) ?? garments[0],
    [garments, selectedSlug]
  );

  const isFootwear = producto.categoria === "Zapatos y Zapatillas";

  const recomendacion = useMemo(
    () =>
      recommendSizeForProduct(producto, {
        estaturaCm: estaturaCm ? Number(estaturaCm) : undefined,
        bustoCm: bustoCm ? Number(bustoCm) : undefined,
        cinturaCm: cinturaCm ? Number(cinturaCm) : undefined,
        caderaCm: caderaCm ? Number(caderaCm) : undefined,
        largoPieCm: largoPieCm ? Number(largoPieCm) : undefined,
      }),
    [producto, estaturaCm, bustoCm, cinturaCm, caderaCm, largoPieCm]
  );

  return (
    <div className="rounded-3xl border border-blush/70 bg-ivory/70 p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div>
            <h2 className="font-serif text-2xl text-charcoal">
              Calculadora rápida de talla
            </h2>
            <p className="mt-1 text-xs text-warmgray">
              Elige una prenda o calzado y ajusta tus medidas en centímetros.
            </p>
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] font-medium tracking-wider text-charcoal uppercase">
              Prenda o Calzado
            </label>
            <select
              value={selectedSlug}
              onChange={(e) => setSelectedSlug(e.target.value)}
              className="w-full rounded-xl border border-blush bg-white px-4 py-2.5 text-sm text-charcoal outline-none focus:border-rose"
            >
              {garments.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.nombre} ({item.categoria})
                </option>
              ))}
            </select>
          </div>

          {isFootwear ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[11px] font-medium tracking-wider text-charcoal uppercase">
                  Largo de pie (cm)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={largoPieCm}
                  onChange={(e) => setLargoPieCm(e.target.value)}
                  className="w-full rounded-xl border border-blush bg-white px-4 py-2.5 text-sm text-charcoal outline-none focus:border-rose"
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <label className="mb-1.5 block text-[11px] font-medium tracking-wider text-charcoal uppercase">
                  Estatura (cm)
                </label>
                <input
                  type="number"
                  value={estaturaCm}
                  onChange={(e) => setEstaturaCm(e.target.value)}
                  className="w-full rounded-xl border border-blush bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-rose"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-medium tracking-wider text-charcoal uppercase">
                  Busto (cm)
                </label>
                <input
                  type="number"
                  value={bustoCm}
                  onChange={(e) => setBustoCm(e.target.value)}
                  className="w-full rounded-xl border border-blush bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-rose"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-medium tracking-wider text-charcoal uppercase">
                  Cintura (cm)
                </label>
                <input
                  type="number"
                  value={cinturaCm}
                  onChange={(e) => setCinturaCm(e.target.value)}
                  className="w-full rounded-xl border border-blush bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-rose"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-medium tracking-wider text-charcoal uppercase">
                  Cadera (cm)
                </label>
                <input
                  type="number"
                  value={caderaCm}
                  onChange={(e) => setCaderaCm(e.target.value)}
                  className="w-full rounded-xl border border-blush bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-rose"
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-rose/40 bg-white p-6 lg:col-span-5">
          <div>
            <p className="text-[11px] font-medium tracking-[0.18em] text-warmgray uppercase">
              Resultado sugerido
            </p>
            <p className="mt-2 font-serif text-4xl text-charcoal">
              Talla {recomendacion.tallaRecomendada}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-warmgray">
              {recomendacion.motivo}
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <Link
              href={`/producto/${producto.slug}`}
              className="flex-1 rounded-full bg-charcoal px-5 py-3 text-center text-xs font-medium tracking-[0.14em] text-white uppercase transition hover:bg-rose"
            >
              Ver prenda
            </Link>
            {producto.aptoParaProbadorIA && (
              <Link
                href={`/probador-ia?producto=${encodeURIComponent(producto.slug)}`}
                className="flex-1 rounded-full border border-rose/60 bg-blush/35 px-5 py-3 text-center text-xs font-medium tracking-[0.14em] text-charcoal uppercase transition hover:bg-blush/70"
              >
                Probar con IA
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
