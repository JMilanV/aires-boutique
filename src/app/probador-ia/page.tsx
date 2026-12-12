import React, { Suspense } from "react";
import { WomanSilhouetteIcon } from "@/components/WomanSilhouetteIcon";
import { VirtualTryOnClient } from "@/components/VirtualTryOnClient";

export const metadata = {
  title: "Probador Virtual IA | Aires Boutique Osorno",
  description:
    "Calcula tu talla exacta y previsualiza nuestras prendas antes de consultar por Instagram DM.",
};

export default function ProbadorIAPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col items-center gap-4 border-b border-blush/70 pb-6 text-center md:flex-row md:text-left">
        <div className="flex h-16 w-14 shrink-0 items-center justify-center rounded-full border border-rose/40 bg-ivory text-rose">
          <WomanSilhouetteIcon className="h-10 w-8" />
        </div>
        <div>
          <p className="text-[11px] font-medium tracking-[0.22em] text-rose uppercase">
            Atelier Aires
          </p>
          <h1 className="mt-1 font-sans text-3xl font-light tracking-[0.12em] text-charcoal uppercase sm:text-4xl">
            Probador Virtual IA
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-warmgray">
            Descubre tu talla ideal en 3 pasos simples y visualiza la prenda
            seleccionada antes de confirmar disponibilidad por Instagram DM.
          </p>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="py-12 text-center text-sm text-warmgray">
            Cargando probador virtual...
          </div>
        }
      >
        <VirtualTryOnClient />
      </Suspense>
    </div>
  );
}
