import type { MedidaTalla, Producto } from "@/data/products";

export interface SizingInput {
  estaturaCm?: number;
  pesoKg?: number;
  bustoCm?: number;
  cinturaCm?: number;
  caderaCm?: number;
  largoPieCm?: number;
  tallaHabitual?: string;
  preferenciaCalce?: "ajustado" | "normal" | "holgado";
}

export interface SizingRecommendation {
  tallaRecomendada: string;
  confianza: "alta" | "media" | "referencial";
  motivo: string;
}

/**
 * ============================================================================
 * MOTOR DE RECOMENDACIÓN DE TALLAS — AIRES BOUTIQUE
 * ============================================================================
 * Este archivo está diseñado de forma modular para que puedas reemplazar
 * fácilmente las reglas de calce exactas según cada proveedor o prenda.
 *
 * Cómo personalizarlo:
 * 1. Si deseas ajustar tolerancias (por ejemplo, telas con mayor elasticidad
 *    en Ropa Deportiva o calce holgado en Vestidos), modifica `TOLERANCIA_CM`.
 * 2. Cada producto en `src/data/products.ts` define `medidasPorTalla` con los
 *    rangos [min, max] en centímetros para busto, cintura, cadera o pie.
 * 3. `recommendSizeForProduct()` evalúa la cercanía de las medidas de la
 *    clienta contra cada talla disponible y retorna la mejor coincidencia.
 */

const TOLERANCIA_CM = 2;

function distanceToRange(value: number, [min, max]: [number, number]): number {
  if (value >= min && value <= max) return 0;
  if (value < min) return min - value;
  return value - max;
}

function scoreMeasurements(
  input: SizingInput,
  medidas: MedidaTalla
): { score: number; matchedFields: number } {
  let score = 0;
  let matchedFields = 0;

  if (input.bustoCm && medidas.bustoCm) {
    score += distanceToRange(input.bustoCm, medidas.bustoCm);
    matchedFields += 1;
  }
  if (input.cinturaCm && medidas.cinturaCm) {
    score += distanceToRange(input.cinturaCm, medidas.cinturaCm) * 1.15;
    matchedFields += 1;
  }
  if (input.caderaCm && medidas.caderaCm) {
    score += distanceToRange(input.caderaCm, medidas.caderaCm);
    matchedFields += 1;
  }
  if (input.largoPieCm && medidas.pieCm) {
    score += distanceToRange(input.largoPieCm, medidas.pieCm) * 3;
    matchedFields += 1;
  }

  return { score, matchedFields };
}

/**
 * Calcula la talla exacta recomendada para un producto específico.
 */
export function recommendSizeForProduct(
  producto: Producto,
  input: SizingInput
): SizingRecommendation {
  const tallas = producto.tallasDisponibles;

  // Caso 1: Prendas o accesorios de talla única
  if (tallas.length === 1 && tallas[0] === "Única") {
    return {
      tallaRecomendada: "Única",
      confianza: "alta",
      motivo: "Esta pieza está diseñada en talla única adaptable.",
    };
  }

  // Caso 2: Calzado por largo de pie
  if (producto.categoria === "Zapatos y Zapatillas" && input.largoPieCm) {
    let bestSize = tallas[0];
    let bestScore = Infinity;

    for (const talla of tallas) {
      const m = producto.medidasPorTalla[talla];
      if (!m?.pieCm) continue;
      const dist = distanceToRange(input.largoPieCm, m.pieCm);
      if (dist < bestScore) {
        bestScore = dist;
        bestSize = talla;
      }
    }

    return {
      tallaRecomendada: bestSize,
      confianza: bestScore <= 0.4 ? "alta" : "media",
      motivo: `Calculado según largo de pie (${input.largoPieCm} cm) y horma del modelo.`,
    };
  }

  // Caso 3: Evaluación por medidas corporales (busto, cintura, cadera)
  const hasBodyMeasurements = Boolean(
    input.bustoCm || input.cinturaCm || input.caderaCm
  );

  if (hasBodyMeasurements) {
    let bestSize = tallas[0];
    let bestScore = Infinity;
    let bestMatched = 0;

    for (const talla of tallas) {
      const m = producto.medidasPorTalla[talla];
      if (!m) continue;
      const { score, matchedFields } = scoreMeasurements(input, m);
      if (matchedFields > 0 && score < bestScore) {
        bestScore = score;
        bestSize = talla;
        bestMatched = matchedFields;
      }
    }

    if (bestMatched > 0) {
      const avgDeviation = bestScore / bestMatched;
      const ajusteEstatura =
        input.estaturaCm && input.estaturaCm >= 172 && bestSize === "S" && tallas.includes("M")
          ? " Por tu estatura, considera M si prefieres mayor largo."
          : "";

      return {
        tallaRecomendada: bestSize,
        confianza: avgDeviation <= TOLERANCIA_CM ? "alta" : "media",
        motivo: `Basado en tus medidas corporales comparadas con la tabla de ${producto.nombre}.${ajusteEstatura}`,
      };
    }
  }

  // Caso 4: Respaldo con talla habitual ingresada por la clienta
  if (input.tallaHabitual && tallas.includes(input.tallaHabitual.toUpperCase())) {
    const normalized = input.tallaHabitual.toUpperCase();
    return {
      tallaRecomendada: normalized,
      confianza: "media",
      motivo: `Sugerida según tu talla habitual (${normalized}). Para mayor precisión, agrega busto, cintura o cadera.`,
    };
  }

  // Caso 5: Estimación combinada por estatura y peso si no ingresó medidas de contorno
  if (input.estaturaCm || input.pesoKg) {
    let sugerida = tallas.includes("M") ? "M" : tallas[Math.floor(tallas.length / 2)];
    const peso = input.pesoKg;
    const est = input.estaturaCm;

    if (peso) {
      if (peso < 54 && tallas.includes("XS")) sugerida = "XS";
      else if (peso < 61 && tallas.includes("S")) sugerida = "S";
      else if (peso < 70 && tallas.includes("M")) sugerida = "M";
      else if (peso >= 70 && tallas.includes("L")) sugerida = "L";
    } else if (est) {
      if (est < 160 && tallas.includes("XS")) sugerida = "XS";
      else if (est < 165 && tallas.includes("S")) sugerida = "S";
      else if (est >= 172 && tallas.includes("L")) sugerida = "L";
    }

    if (input.preferenciaCalce === "holgado") {
      const idx = tallas.indexOf(sugerida);
      if (idx >= 0 && idx < tallas.length - 1) {
        sugerida = tallas[idx + 1];
      }
    }

    return {
      tallaRecomendada: sugerida,
      confianza: peso && est ? "media" : "referencial",
      motivo: `Estimación según ${est ? `${est} cm` : "tu estatura"}${peso ? ` y ${peso} kg` : ""}${input.preferenciaCalce ? ` (calce ${input.preferenciaCalce})` : ""}.`,
    };
  }

  // Respaldo por defecto
  const fallback = tallas.includes("M") ? "M" : tallas[0];
  return {
    tallaRecomendada: fallback,
    confianza: "referencial",
    motivo: "Ingresa tus medidas o talla habitual para obtener una recomendación personalizada.",
  };
}
