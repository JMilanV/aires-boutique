import React from "react";

interface WomanSilhouetteIconProps {
  className?: string;
}

/**
 * Emblema minimalista de silueta femenina (croquis de alta costura)
 * para el Atelier / Probador Virtual de Aires Boutique.
 */
export function WomanSilhouetteIcon({
  className = "h-5 w-5",
}: WomanSilhouetteIconProps) {
  return (
    <svg
      viewBox="0 0 32 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Cabeza */}
      <circle
        cx="16"
        cy="6.5"
        r="3.2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      {/* Cuello y hombros */}
      <path
        d="M16 9.8V12.5M10 15.5C12.2 13.4 14.1 12.6 16 12.6C17.9 12.6 19.8 13.4 22 15.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Silueta cintura y vestido fluido */}
      <path
        d="M11.5 15.2L13.6 24.5C13.8 25.4 13.5 26.4 12.8 27.6L8.5 41.5C8.3 42.2 8.8 42.8 9.5 42.8H22.5C23.2 42.8 23.7 42.2 23.5 41.5L19.2 27.6C18.5 26.4 18.2 25.4 18.4 24.5L20.5 15.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Detalle sutil de cintura */}
      <path
        d="M13.6 24.5C14.8 25.1 17.2 25.1 18.4 24.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
