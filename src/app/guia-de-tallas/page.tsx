import React from "react";
import { SizeCalculatorClient } from "@/components/SizeCalculatorClient";

export const metadata = {
  title: "Guía de Tallas | Aires Boutique Osorno",
  description:
    "Tablas de medidas referenciales y calculadora rápida de tallas para vestidos, ropa deportiva y calzado.",
};

const TABLA_PRENDAS = [
  { talla: "XS", busto: "80 – 84 cm", cintura: "60 – 64 cm", cadera: "86 – 90 cm" },
  { talla: "S", busto: "85 – 89 cm", cintura: "65 – 69 cm", cadera: "91 – 95 cm" },
  { talla: "M", busto: "90 – 95 cm", cintura: "70 – 75 cm", cadera: "96 – 101 cm" },
  { talla: "L", busto: "96 – 102 cm", cintura: "76 – 82 cm", cadera: "102 – 108 cm" },
];

const TABLA_CALZADO = [
  { talla: "36", pie: "22.5 – 23.1 cm" },
  { talla: "37", pie: "23.2 – 23.8 cm" },
  { talla: "38", pie: "23.9 – 24.5 cm" },
  { talla: "39", pie: "24.6 – 25.2 cm" },
  { talla: "40", pie: "25.3 – 25.9 cm" },
];

export default function GuiaDeTallasPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-blush/70 pb-6">
        <p className="text-[11px] tracking-[0.26em] text-warmgray uppercase">
          Calce & Medidas
        </p>
        <h1 className="mt-2 font-sans text-3xl font-light tracking-[0.12em] text-charcoal uppercase sm:text-4xl">
          Guía de Tallas
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm font-light text-warmgray">
          Usa nuestra calculadora rápida o revisa las tablas referenciales para
          encontrar tu calce perfecto antes de reservar por Instagram DM.
        </p>
      </div>

      {/* Calculadora rápida */}
      <SizeCalculatorClient />

      {/* Tablas */}
      <div className="grid gap-8 md:grid-cols-2">
        <section className="overflow-hidden border border-blush/70 bg-white">
          <div className="border-b border-blush/60 bg-ivory/70 px-6 py-4">
            <h2 className="font-sans text-base font-light tracking-[0.14em] text-charcoal uppercase">
              Vestidos & Ropa Deportiva
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-blush/50 text-[11px] tracking-wider text-warmgray uppercase">
                  <th className="px-5 py-3.5 font-medium">Talla</th>
                  <th className="px-5 py-3.5 font-medium">Busto</th>
                  <th className="px-5 py-3.5 font-medium">Cintura</th>
                  <th className="px-5 py-3.5 font-medium">Cadera</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blush/40 text-charcoal">
                {TABLA_PRENDAS.map((row) => (
                  <tr key={row.talla} className="hover:bg-ivory/50">
                    <td className="px-5 py-3.5 font-medium">{row.talla}</td>
                    <td className="px-5 py-3.5 text-warmgray">{row.busto}</td>
                    <td className="px-5 py-3.5 text-warmgray">{row.cintura}</td>
                    <td className="px-5 py-3.5 text-warmgray">{row.cadera}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="overflow-hidden border border-blush/70 bg-white">
          <div className="border-b border-blush/60 bg-ivory/70 px-6 py-4">
            <h2 className="font-sans text-base font-light tracking-[0.14em] text-charcoal uppercase">
              Zapatos y Zapatillas
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-blush/50 text-[11px] tracking-wider text-warmgray uppercase">
                  <th className="px-6 py-3.5 font-medium">Talla CL</th>
                  <th className="px-6 py-3.5 font-medium">Largo del pie</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blush/40 text-charcoal">
                {TABLA_CALZADO.map((row) => (
                  <tr key={row.talla} className="hover:bg-ivory/50">
                    <td className="px-6 py-3.5 font-medium">{row.talla}</td>
                    <td className="px-6 py-3.5 text-warmgray">{row.pie}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
