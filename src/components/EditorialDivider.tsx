import React from "react";

interface EditorialDividerProps {
  className?: string;
}

/**
 * Ornamento editorial inspirado en las tres estrellas del monograma de Aires Boutique.
 */
export function SparkleCluster({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Estrella principal */}
      <path d="M14 4C14.4 10.2 15.8 11.6 22 12C15.8 12.4 14.4 13.8 14 20C13.6 13.8 12.2 12.4 6 12C12.2 11.6 13.6 10.2 14 4Z" />
      {/* Estrella superior derecha */}
      <path d="M27 6C27.2 8.6 27.9 9.3 30.5 9.5C27.9 9.7 27.2 10.4 27 13C26.8 10.4 26.1 9.7 23.5 9.5C26.1 9.3 26.8 8.6 27 6Z" />
      {/* Estrella inferior derecha */}
      <path d="M26 20C26.2 23.2 27 24 30.2 24.2C27 24.4 26.2 25.2 26 28.4C25.8 25.2 25 24.4 21.8 24.2C25 24 25.8 23.2 26 20Z" />
    </svg>
  );
}

export function EditorialDivider({ className = "" }: EditorialDividerProps) {
  return (
    <div
      className={`mx-auto flex max-w-7xl items-center gap-5 px-4 sm:px-6 lg:px-8 ${className}`}
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-blush to-rose/40" />
      <SparkleCluster className="h-5 w-5 text-rose/80" />
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-blush to-rose/40" />
    </div>
  );
}
