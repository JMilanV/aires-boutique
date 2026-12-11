"use client";

import React from "react";
import { Instagram } from "lucide-react";
import {
  BOUTIQUE_CONFIG,
  buildInstagramDMMessage,
} from "@/config/boutique";
import { useToast } from "@/components/ToastContext";

interface InstagramDMButtonProps {
  nombreProducto: string;
  tallaSeleccionada?: string | null;
  className?: string;
  variant?: "primary" | "outline";
}

export function InstagramDMButton({
  nombreProducto,
  tallaSeleccionada,
  className = "",
  variant = "primary",
}: InstagramDMButtonProps) {
  const { showToast } = useToast();

  const handleClick = async () => {
    const mensaje = buildInstagramDMMessage(nombreProducto, tallaSeleccionada);

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(mensaje);
      }
      showToast("Mensaje copiado. Pégalo en nuestro DM de Instagram.");
    } catch {
      showToast("Abriendo Instagram DM. Indícanos tu prenda y talla.");
    }

    window.open(BOUTIQUE_CONFIG.instagram.urlDM, "_blank", "noopener,noreferrer");
  };

  const baseStyles =
    "inline-flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-xs font-medium tracking-[0.16em] uppercase transition-all duration-300";

  const variantStyles =
    variant === "primary"
      ? "bg-charcoal text-white hover:bg-rose"
      : "border border-charcoal text-charcoal hover:border-rose hover:bg-blush/40";

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      <Instagram className="h-4 w-4 stroke-[1.75]" />
      <span>Consultar por Instagram DM</span>
    </button>
  );
}
