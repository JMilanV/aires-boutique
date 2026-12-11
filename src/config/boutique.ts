/**
 * Configuración centralizada de Aires Boutique.
 * Actualiza aquí las redes sociales, ubicación y mensajes de conversión.
 */
export const BOUTIQUE_CONFIG = {
  nombre: "Aires Boutique",
  subtitulo: "by Andrea Hernández",
  logo: "/logo-aires.png",
  ubicacion: "Osorno, Región de Los Lagos, Chile",
  direccionReferencial: "Osorno · Envíos a todo Chile",
  metodosPago: "Todo método de pago",
  horarioAtencion: "Preguntas por DM · Atención personalizada",
  instagram: {
    usuario: "@airesbq.cl",
    urlPerfil: "https://www.instagram.com/airesbq.cl/",
    urlDM: "https://www.instagram.com/airesbq.cl/",
  },
  facebook: {
    nombre: "Aires Boutique",
    urlPerfil: "https://facebook.com/pages/Aires-Boutique/",
  },
  tiktok: {
    usuario: "@airesboutique.cl",
    urlPerfil: "https://www.tiktok.com/@airesboutique.cl",
  },
  correo: "hola@airesboutique.cl",
  envios: {
    local: "Entrega presencial o courier local en Osorno (24 hrs).",
    nacional: "Envíos por pagar a todo Chile vía Starken / Chilexpress.",
  },
} as const;

/**
 * Construye el mensaje exacto que se copia al portapapeles antes de abrir Instagram DM.
 */
export function buildInstagramDMMessage(
  nombreProducto: string,
  talla?: string | null
): string {
  const tallaTexto = talla && talla.trim().length > 0 ? talla : "por confirmar";
  return `Hola Aires Boutique! Me interesa ${nombreProducto} en talla ${tallaTexto}. ¿Tienen disponibilidad?`;
}

/**
 * Formatea un valor numérico en Pesos Chilenos (ej. $45.990),
 * o muestra "Consultar valor" cuando la publicación no tiene precio visible.
 */
export function formatCLP(monto?: number | null): string {
  if (monto === undefined || monto === null) {
    return "Consultar valor";
  }
  return `$${monto.toLocaleString("es-CL")}`;
}
