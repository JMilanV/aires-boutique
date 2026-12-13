export type CategoriaProducto =
  | "Vestidos"
  | "Carteras"
  | "Ropa Deportiva"
  | "Gafas"
  | "Zapatos y Zapatillas"
  | "Accesorios";

export const CATEGORIAS: CategoriaProducto[] = [
  "Vestidos",
  "Carteras",
  "Ropa Deportiva",
  "Gafas",
  "Zapatos y Zapatillas",
  "Accesorios",
];

export interface MedidaTalla {
  bustoCm?: [number, number];
  cinturaCm?: [number, number];
  caderaCm?: [number, number];
  largoCm?: number;
  pieCm?: [number, number];
  detalle?: string;
}

export interface Producto {
  slug: string;
  nombre: string;
  categoria: CategoriaProducto;
  precioCLP: number | null;
  precioAnteriorCLP?: number;
  tallasDisponibles: string[];
  descripcionBreve: string;
  imagenes: string[];
  medidasPorTalla: Record<string, MedidaTalla>;
  aptoParaProbadorIA: boolean;
  etiqueta?: string;
  isNew?: boolean;
  esCloset?: boolean;
  estadoPrenda?: string;
}

/**
 * Catálogo de Aires Boutique (@airesbq.cl).
 * Incluye prendas reales de las colecciones actuales de Instagram (Nov–Dic 2026)
 * junto a piezas curadas de las categorías Carteras, Gafas y Calzado.
 */
export const PRODUCTS: Producto[] = [
  // ==========================================================================
  // VESTIDOS Y ENTERITOS (Fotos reales @airesbq.cl)
  // ==========================================================================
  {
    slug: "vestido-largo-celeste-hielo",
    nombre: "Vestido Largo Celeste Hielo",
    categoria: "Vestidos",
    precioCLP: null,
    tallasDisponibles: ["XS", "S"],
    descripcionBreve:
      "Vestido largo en tono celeste hielo con textura brillante, escote delicado y silueta ajustada. Ideal para galas y eventos especiales.",
    imagenes: [
      "/productos/vestido-celeste-hielo.jpg",
      "/productos/vestido-celeste-hielo-2.jpg",
    ],
    medidasPorTalla: {
      XS: { bustoCm: [80, 84], cinturaCm: [60, 64], caderaCm: [86, 90], largoCm: 142 },
      S: { bustoCm: [85, 89], cinturaCm: [65, 69], caderaCm: [91, 95], largoCm: 144 },
    },
    aptoParaProbadorIA: true,
    isNew: true,
  },
  {
    slug: "enterito-strapless-negro",
    nombre: "Enterito Strapless Negro",
    categoria: "Vestidos",
    precioCLP: null,
    tallasDisponibles: ["M", "L"],
    descripcionBreve:
      "Sofisticado enterito en tono negro con diseño strapless, botones dorados y pantalón de pierna ancha.",
    imagenes: [
      "/productos/enterito-negro-strapless.jpg",
      "/productos/enterito-negro-strapless-2.jpg",
    ],
    medidasPorTalla: {
      M: { bustoCm: [89, 94], cinturaCm: [69, 74], caderaCm: [95, 100], largoCm: 138 },
      L: { bustoCm: [95, 101], cinturaCm: [75, 81], caderaCm: [101, 107], largoCm: 140 },
    },
    aptoParaProbadorIA: true,
    isNew: true,
  },
  {
    slug: "vestido-corset-purpura-gala",
    nombre: "Vestido Corset Púrpura Gala",
    categoria: "Vestidos",
    precioCLP: null,
    tallasDisponibles: ["S"],
    descripcionBreve:
      "Vestido largo en tono púrpura profundo con corsé estructurado y falda fluida. Pensado para noches de gala.",
    imagenes: [
      "/productos/vestido-corset-purpura.jpg",
      "/productos/vestido-corset-purpura-2.jpg",
    ],
    medidasPorTalla: {
      S: { bustoCm: [85, 89], cinturaCm: [65, 69], caderaCm: [91, 95], largoCm: 145 },
    },
    aptoParaProbadorIA: true,
  },
  {
    slug: "vestido-estampado-abstracto-bn",
    nombre: "Vestido Estampado Abstracto B&N",
    categoria: "Vestidos",
    precioCLP: null,
    tallasDisponibles: ["M"],
    descripcionBreve:
      "Diseño moderno en blanco y negro con estampado artístico de alto contraste y caída favorecedora.",
    imagenes: ["/productos/vestido-estampado-bn.jpg"],
    medidasPorTalla: {
      M: { bustoCm: [89, 94], cinturaCm: [69, 74], caderaCm: [95, 100], largoCm: 116 },
    },
    aptoParaProbadorIA: true,
  },
  {
    slug: "vestido-lila-lentejuelas",
    nombre: "Vestido Largo Lila Lentejuelas",
    categoria: "Vestidos",
    precioCLP: null,
    tallasDisponibles: ["XS", "S"],
    descripcionBreve:
      "Vestido largo en tono lila con aplicaciones de lentejuelas, escote halter y silueta que estiliza.",
    imagenes: ["/productos/vestido-lila-lentejuelas.jpg"],
    medidasPorTalla: {
      XS: { bustoCm: [80, 84], cinturaCm: [60, 64], caderaCm: [86, 90], largoCm: 144 },
      S: { bustoCm: [85, 89], cinturaCm: [65, 69], caderaCm: [91, 95], largoCm: 146 },
    },
    aptoParaProbadorIA: true,
  },
  {
    slug: "vestido-negro-brillos-drapeado",
    nombre: "Vestido Negro Brillos Drapeado",
    categoria: "Vestidos",
    precioCLP: null,
    tallasDisponibles: ["S"],
    descripcionBreve:
      "Diseño en tono negro con delicados brillos, tirantes finos y escote drapeado que realza la silueta.",
    imagenes: ["/productos/vestido-negro-brillos.jpg"],
    medidasPorTalla: {
      S: { bustoCm: [85, 89], cinturaCm: [65, 69], caderaCm: [91, 95], largoCm: 120 },
    },
    aptoParaProbadorIA: true,
  },
  {
    slug: "vestido-terracota-detalle-dorado",
    nombre: "Vestido Largo Terracota Dorado",
    categoria: "Vestidos",
    precioCLP: null,
    tallasDisponibles: ["M"],
    descripcionBreve:
      "Vestido largo en tono terracota con delicado detalle dorado en el escote. Sofisticado y sutil.",
    imagenes: ["/productos/vestido-terracota-dorado.jpg"],
    medidasPorTalla: {
      M: { bustoCm: [89, 94], cinturaCm: [69, 74], caderaCm: [95, 100], largoCm: 143 },
    },
    aptoParaProbadorIA: true,
  },

  // ==========================================================================
  // CARTERAS (Fotos y precios reales @airesbq.cl)
  // ==========================================================================
  {
    slug: "cartera-curva-blanca-texturizada",
    nombre: "Cartera Curva Blanca Texturizada",
    categoria: "Carteras",
    precioCLP: 180000,
    tallasDisponibles: ["Única"],
    descripcionBreve:
      "Delicada, elegante y atemporal. Diseño de líneas curvas, acabado texturizado y detalles dorados. El complemento perfecto para cualquier ocasión.",
    imagenes: ["/productos/cartera-curva-blanca.jpg"],
    medidasPorTalla: {
      Única: { detalle: "Consultar medidas exactas por Instagram DM" },
    },
    aptoParaProbadorIA: false,
    etiqueta: "Disponible · @airesbq.cl",
  },
  {
    slug: "cartera-mini-gamuza-vintage",
    nombre: "Cartera Mini Gamuza Vintage",
    categoria: "Carteras",
    precioCLP: 79990,
    tallasDisponibles: ["Única"],
    descripcionBreve:
      "Un toque vintage que enamora. Acabado tipo gamuza en tono café, diseño elegante y cierre dorado que aporta sofisticación.",
    imagenes: ["/productos/cartera-mini-gamuza.jpg"],
    medidasPorTalla: {
      Única: { detalle: "Consultar medidas exactas por Instagram DM" },
    },
    aptoParaProbadorIA: false,
    etiqueta: "Disponible",
  },
  {
    slug: "cartera-hobo-negra-gamuza",
    nombre: "Cartera Hobo Negra Gamuza",
    categoria: "Carteras",
    precioCLP: 160000,
    tallasDisponibles: ["Única"],
    descripcionBreve:
      "Un clásico que nunca falla. Diseño estilo hobo, acabado tipo gamuza y detalles dorados para un look moderno y sofisticado.",
    imagenes: ["/productos/cartera-hobo-negra.jpg"],
    medidasPorTalla: {
      Única: { detalle: "Consultar medidas exactas por Instagram DM" },
    },
    aptoParaProbadorIA: false,
  },
  {
    slug: "cartera-estructurada-cafe-gamuza",
    nombre: "Cartera Estructurada Café Gamuza",
    categoria: "Carteras",
    precioCLP: 130000,
    tallasDisponibles: ["Única"],
    descripcionBreve:
      "El encanto de lo clásico y sofisticado. Diseño estructurado, acabado tipo gamuza y detalles dorados que aportan elegancia.",
    imagenes: ["/productos/cartera-estructurada-cafe.jpg"],
    medidasPorTalla: {
      Única: { detalle: "Consultar medidas exactas por Instagram DM" },
    },
    aptoParaProbadorIA: false,
  },

  // ==========================================================================
  // ROPA DEPORTIVA (Fotos reales @airesbq.cl — ingresos más recientes)
  // ==========================================================================
  {
    slug: "conjunto-adidas-rosado",
    nombre: "Conjunto Deportivo Adidas Rosado",
    categoria: "Ropa Deportiva",
    precioCLP: null,
    tallasDisponibles: ["M", "L"],
    descripcionBreve:
      "Conjunto deportivo Adidas en tono rosado con detalles de la marca y diseño moderno. Cómodo y versátil.",
    imagenes: [
      "/productos/conjunto-adidas-rosado.jpg",
      "/productos/conjunto-adidas-rosado-2.jpg",
    ],
    medidasPorTalla: {
      M: { bustoCm: [89, 94], cinturaCm: [69, 74], caderaCm: [95, 100] },
      L: { bustoCm: [95, 101], cinturaCm: [75, 81], caderaCm: [101, 107] },
    },
    aptoParaProbadorIA: true,
    isNew: true,
  },
  {
    slug: "conjunto-tennis-azul-marino",
    nombre: "Conjunto Tennis Nike & Adidas",
    categoria: "Ropa Deportiva",
    precioCLP: null,
    tallasDisponibles: ["S", "M"],
    descripcionBreve:
      "Conjunto en azul marino compuesto por polera manga larga con cierre Nike y falda Adidas con broches laterales.",
    imagenes: [
      "/productos/conjunto-tennis-azul.jpg",
      "/productos/conjunto-tennis-azul-2.jpg",
    ],
    medidasPorTalla: {
      S: { bustoCm: [84, 88], cinturaCm: [64, 68], caderaCm: [90, 94] },
      M: { bustoCm: [89, 94], cinturaCm: [69, 74], caderaCm: [95, 100] },
    },
    aptoParaProbadorIA: true,
    isNew: true,
  },
  {
    slug: "conjunto-adidas-negro-clasico",
    nombre: "Conjunto Adidas Negro Clásico",
    categoria: "Ropa Deportiva",
    precioCLP: null,
    tallasDisponibles: ["M", "L"],
    descripcionBreve:
      "Conjunto Adidas en color negro con detalles blancos e icónico logo. Peto deportivo y pantalón cómodo.",
    imagenes: ["/productos/conjunto-adidas-negro.jpg"],
    medidasPorTalla: {
      M: { bustoCm: [89, 94], cinturaCm: [69, 74], caderaCm: [95, 100] },
      L: { bustoCm: [95, 101], cinturaCm: [75, 81], caderaCm: [101, 107] },
    },
    aptoParaProbadorIA: true,
    isNew: true,
  },
  {
    slug: "peto-nike-burdeo",
    nombre: "Peto Deportivo Nike Burdeo",
    categoria: "Ropa Deportiva",
    precioCLP: null,
    tallasDisponibles: ["M"],
    descripcionBreve:
      "Peto deportivo Nike en color burdeo con diseño femenino y calce que destaca.",
    imagenes: ["/productos/peto-nike-burdeo.jpg"],
    medidasPorTalla: {
      M: { bustoCm: [89, 94], cinturaCm: [69, 74] },
    },
    aptoParaProbadorIA: true,
    isNew: true,
  },
  {
    slug: "peto-under-armour-blanco",
    nombre: "Peto Under Armour Blanco",
    categoria: "Ropa Deportiva",
    precioCLP: null,
    tallasDisponibles: ["L"],
    descripcionBreve:
      "Peto Under Armour blanco con tirantes ajustables y banda elástica con logo distintivo.",
    imagenes: ["/productos/peto-under-armour-blanco.jpg"],
    medidasPorTalla: {
      L: { bustoCm: [95, 101], cinturaCm: [75, 81] },
    },
    aptoParaProbadorIA: true,
    isNew: true,
  },
  {
    slug: "peto-nike-negro",
    nombre: "Peto Deportivo Nike Negro",
    categoria: "Ropa Deportiva",
    precioCLP: null,
    tallasDisponibles: ["L"],
    descripcionBreve:
      "Peto deportivo Nike con diseño moderno, espalda deportiva y calce adaptable.",
    imagenes: ["/productos/peto-nike-negro.jpg"],
    medidasPorTalla: {
      L: { bustoCm: [95, 101], cinturaCm: [75, 81] },
    },
    aptoParaProbadorIA: true,
    isNew: true,
  },
  {
    slug: "peto-adidas-negro",
    nombre: "Peto Deportivo Adidas Negro",
    categoria: "Ropa Deportiva",
    precioCLP: null,
    tallasDisponibles: ["L"],
    descripcionBreve:
      "Peto deportivo Adidas negro con espalda deportiva y el icónico logo de la marca.",
    imagenes: ["/productos/peto-adidas-negro.jpg"],
    medidasPorTalla: {
      L: { bustoCm: [95, 101], cinturaCm: [75, 81] },
    },
    aptoParaProbadorIA: true,
    isNew: true,
  },

  // ==========================================================================
  // GAFAS (Fotos reales @airesbq.cl)
  // ==========================================================================
  {
    slug: "gafas-fendi-negro-dorado",
    nombre: "Gafas Fendi Negro & Dorado",
    categoria: "Gafas",
    precioCLP: null,
    tallasDisponibles: ["Única"],
    descripcionBreve:
      "Lujo, carácter y sofisticación. Diseño audaz de Fendi con imponente montura negra y distintivo detalle dorado en sus varillas.",
    imagenes: [
      "/productos/gafas-fendi-negra.jpg",
      "/productos/gafas-fendi-negra-2.jpg",
    ],
    medidasPorTalla: {
      Única: { detalle: "Incluye funda y paño · Consultar disponibilidad" },
    },
    aptoParaProbadorIA: false,
    isNew: true,
  },
  {
    slug: "gafas-prada-modernas",
    nombre: "Gafas Prada Modernas",
    categoria: "Gafas",
    precioCLP: null,
    tallasDisponibles: ["Única"],
    descripcionBreve:
      "Un toque de elegancia y sofisticación. Diseño moderno y llamativo ideal para complementar tus outfits favoritos.",
    imagenes: ["/productos/gafas-prada-modelo.jpg"],
    medidasPorTalla: {
      Única: { detalle: "Incluye funda y paño · Consultar disponibilidad" },
    },
    aptoParaProbadorIA: false,
  },
  {
    slug: "gafas-dolce-gabbana",
    nombre: "Gafas Dolce & Gabbana",
    categoria: "Gafas",
    precioCLP: null,
    tallasDisponibles: ["Única"],
    descripcionBreve:
      "Actitud, glamour y sofisticación. Diseño exclusivo con detalles que no pasan desapercibidos.",
    imagenes: ["/productos/gafas-dg-modelo.jpg"],
    medidasPorTalla: {
      Única: { detalle: "Incluye funda y paño · Consultar disponibilidad" },
    },
    aptoParaProbadorIA: false,
  },
  {
    slug: "gafas-guess-negro-dorado",
    nombre: "Gafas Guess Negro & Dorado",
    categoria: "Gafas",
    precioCLP: null,
    tallasDisponibles: ["Única"],
    descripcionBreve:
      "Glamour que no pasa desapercibido. Diseño imponente en negro acompañado de exclusivo detalle dorado en sus varillas.",
    imagenes: ["/productos/gafas-guess-negra.jpg"],
    medidasPorTalla: {
      Única: { detalle: "Incluye funda y paño · Consultar disponibilidad" },
    },
    aptoParaProbadorIA: false,
    isNew: true,
  },
  {
    slug: "gafas-miu-miu-clasicas",
    nombre: "Gafas Miu Miu",
    categoria: "Gafas",
    precioCLP: 59990,
    tallasDisponibles: ["Única"],
    descripcionBreve:
      "Modelo Miu Miu femenino y lleno de clase. Incluye pañito para limpiar, funda y su caja.",
    imagenes: ["/productos/gafas-miumiu.jpg"],
    medidasPorTalla: {
      Única: { detalle: "Incluye pañito, funda y caja" },
    },
    aptoParaProbadorIA: false,
  },
  {
    slug: "gafas-celine-clasicas",
    nombre: "Gafas Celine",
    categoria: "Gafas",
    precioCLP: 59990,
    tallasDisponibles: ["Única"],
    descripcionBreve:
      "Hermoso modelo de gafas Celine. Incluyen su pañito para limpiar, la funda y su caja.",
    imagenes: ["/productos/gafas-celine.jpg"],
    medidasPorTalla: {
      Única: { detalle: "Incluye pañito, funda y caja" },
    },
    aptoParaProbadorIA: false,
  },

  // ==========================================================================
  // ZAPATOS Y ZAPATILLAS (Fotos y precios reales @airesbq.cl)
  // ==========================================================================
  {
    slug: "new-balance-9060-pink-edition",
    nombre: "New Balance 9060 – Pink Edition",
    categoria: "Zapatos y Zapatillas",
    precioCLP: 160000,
    tallasDisponibles: ["36", "37", "38", "39"],
    descripcionBreve:
      "Equilibrio perfecto entre estilo retro, tendencia y comodidad. Silueta chunky en rosado pastel, blanco crema y detalles plateados.",
    imagenes: [
      "/productos/zapatillas-nb-9060-pink.jpg",
      "/productos/zapatillas-nb-9060-pink-2.jpg",
    ],
    medidasPorTalla: {
      "36": { pieCm: [22.5, 23.1], detalle: "Consultar talla disponible por DM" },
      "37": { pieCm: [23.2, 23.8], detalle: "Consultar talla disponible por DM" },
      "38": { pieCm: [23.9, 24.5], detalle: "Consultar talla disponible por DM" },
      "39": { pieCm: [24.6, 25.2], detalle: "Consultar talla disponible por DM" },
    },
    aptoParaProbadorIA: false,
    etiqueta: "Disponible · @airesbq.cl",
  },
  {
    slug: "nike-pink-sneakers-edition",
    nombre: "Nike Pink Sneakers – Pink Edition",
    categoria: "Zapatos y Zapatillas",
    precioCLP: 100000,
    tallasDisponibles: ["36", "37", "38", "39"],
    descripcionBreve:
      "Diseño deportivo, moderno y femenino en tonos rosados con detalles fucsia y suela de diseño robusto.",
    imagenes: ["/productos/zapatillas-nike-pink.jpg"],
    medidasPorTalla: {
      "36": { pieCm: [22.5, 23.1], detalle: "Consultar talla disponible por DM" },
      "37": { pieCm: [23.2, 23.8], detalle: "Consultar talla disponible por DM" },
      "38": { pieCm: [23.9, 24.5], detalle: "Consultar talla disponible por DM" },
      "39": { pieCm: [24.6, 25.2], detalle: "Consultar talla disponible por DM" },
    },
    aptoParaProbadorIA: false,
    etiqueta: "Disponible",
  },

  // ==========================================================================
  // ACCESORIOS (Gorras reales @airesbq.cl)
  // ==========================================================================
  {
    slug: "gorra-new-balance-rosa-pastel",
    nombre: "Gorra New Balance Rosa Pastel",
    categoria: "Accesorios",
    precioCLP: null,
    tallasDisponibles: ["Única"],
    descripcionBreve:
      "Gorra New Balance en tono rosa pastel con logo bordado al tono. Toque femenino y casual.",
    imagenes: [
      "/productos/gorra-new-balance-rosa.jpg",
      "/productos/gorra-new-balance-rosa-2.jpg",
    ],
    medidasPorTalla: {
      Única: { detalle: "Ajuste regulable posterior" },
    },
    aptoParaProbadorIA: false,
    isNew: true,
  },
  {
    slug: "gorra-adidas-burdeo-vintage",
    nombre: "Gorra Adidas Burdeo Vintage",
    categoria: "Accesorios",
    precioCLP: null,
    tallasDisponibles: ["Única"],
    descripcionBreve:
      "Gorra Adidas en tono burdeo con bordados estilo vintage y detalles en contraste.",
    imagenes: ["/productos/gorra-adidas-burdeo.jpg"],
    medidasPorTalla: {
      Única: { detalle: "Ajuste regulable posterior" },
    },
    aptoParaProbadorIA: false,
  },
  {
    slug: "gorra-calvin-klein-cafe",
    nombre: "Gorra Calvin Klein Café Oscuro",
    categoria: "Accesorios",
    precioCLP: null,
    tallasDisponibles: ["Única"],
    descripcionBreve:
      "Minimalismo y estilo en tono café oscuro con placa distintiva Calvin Klein.",
    imagenes: ["/productos/gorra-ck-cafe.jpg"],
    medidasPorTalla: {
      Única: { detalle: "Ajuste regulable posterior" },
    },
    aptoParaProbadorIA: false,
  },
  {
    slug: "gorra-ralph-lauren-azul",
    nombre: "Gorra Ralph Lauren Azul Marino",
    categoria: "Accesorios",
    precioCLP: null,
    tallasDisponibles: ["Única"],
    descripcionBreve:
      "Clásico atemporal en azul marino con su icónico logo bordado en blanco.",
    imagenes: ["/productos/gorra-ralph-lauren-azul.jpg"],
    medidasPorTalla: {
      Única: { detalle: "Ajuste regulable posterior" },
    },
    aptoParaProbadorIA: false,
  },
  {
    slug: "gorra-adidas-floral-verde",
    nombre: "Gorra Adidas Originals Floral",
    categoria: "Accesorios",
    precioCLP: null,
    tallasDisponibles: ["Única"],
    descripcionBreve:
      "Gorra Adidas Originals en tono verde con delicados detalles florales y bordados.",
    imagenes: ["/productos/gorra-adidas-floral.jpg"],
    medidasPorTalla: {
      Única: { detalle: "Ajuste regulable posterior" },
    },
    aptoParaProbadorIA: false,
  },
];

/**
 * Clóset Aires — Selección Pre-Loved (ropa usada en excelente estado a precios accesibles).
 * Reemplaza o agrega piezas fácilmente manteniendo el mismo formato de Producto.
 */
export const CLOSET_PRODUCTS: Producto[] = [
  {
    slug: "closet-blazer-lino-beige",
    nombre: "Blazer Lino Sastre Beige",
    categoria: "Vestidos",
    precioCLP: 16990,
    precioAnteriorCLP: 38990,
    tallasDisponibles: ["M"],
    descripcionBreve:
      "Blazer sastre liviano en mezcla de lino beige con caída relajada y botones nacarados. Pieza única pre-loved en estado impecable.",
    imagenes: ["/productos/closet-blazer-lino-beige.jpg"],
    medidasPorTalla: {
      M: { bustoCm: [90, 96], cinturaCm: [72, 78], largoCm: 70 },
    },
    aptoParaProbadorIA: true,
    esCloset: true,
    estadoPrenda: "Impecable · 9.5/10",
  },
  {
    slug: "closet-cardigan-rosa-tejido",
    nombre: "Cárdigan Tejido Rosa Empolvado",
    categoria: "Ropa Deportiva",
    precioCLP: 12990,
    precioAnteriorCLP: 27990,
    tallasDisponibles: ["S"],
    descripcionBreve:
      "Cárdigan suave en punto fino rosado con botones perlados. Ideal para media estación, higienizado y sin detalles.",
    imagenes: ["/productos/closet-cardigan-rosa-tejido.jpg"],
    medidasPorTalla: {
      S: { bustoCm: [84, 90], cinturaCm: [66, 72], largoCm: 52 },
    },
    aptoParaProbadorIA: true,
    esCloset: true,
    estadoPrenda: "Como nuevo · 10/10",
  },
  {
    slug: "closet-vestido-satin-negro",
    nombre: "Vestido Slip Satín Negro",
    categoria: "Vestidos",
    precioCLP: 15990,
    precioAnteriorCLP: 34990,
    tallasDisponibles: ["S"],
    descripcionBreve:
      "Vestido lencero midi en satín negro de tirantes finos y corte al bies. Usado en una sola ocasión, listo para estrenar.",
    imagenes: ["/productos/closet-vestido-satin-negro.jpg"],
    medidasPorTalla: {
      S: { bustoCm: [82, 88], cinturaCm: [64, 70], caderaCm: [90, 96], largoCm: 118 },
    },
    aptoParaProbadorIA: true,
    esCloset: true,
    estadoPrenda: "1 solo uso · 10/10",
  },
  {
    slug: "closet-chaqueta-denim-clasica",
    nombre: "Chaqueta Denim Clásica Lavado Claro",
    categoria: "Accesorios",
    precioCLP: 14990,
    precioAnteriorCLP: 32990,
    tallasDisponibles: ["M"],
    descripcionBreve:
      "Chaqueta de mezclilla clásica en lavado azul claro con calce atemporal. Prenda circular revisada y en excelente estado.",
    imagenes: ["/productos/closet-chaqueta-denim-clasica.jpg"],
    medidasPorTalla: {
      M: { bustoCm: [90, 96], cinturaCm: [74, 80], largoCm: 56 },
    },
    aptoParaProbadorIA: true,
    esCloset: true,
    estadoPrenda: "Excelente · 9/10",
  },
];

export const ALL_PRODUCTS: Producto[] = [...PRODUCTS, ...CLOSET_PRODUCTS];

export function getProductBySlug(slug: string): Producto | undefined {
  return ALL_PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(categoria: CategoriaProducto | "Todos"): Producto[] {
  if (categoria === "Todos") return PRODUCTS;
  return PRODUCTS.filter((p) => p.categoria === categoria);
}

export function getTryOnProducts(): Producto[] {
  return ALL_PRODUCTS.filter((p) => p.aptoParaProbadorIA);
}
