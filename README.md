# Aires Boutique — Aplicación Web (Osorno, Chile)

Aplicación web multipágina construida con **Next.js (App Router) + TypeScript + Tailwind CSS** para **Aires Boutique**.

## Rutas principales
- `/` — Inicio editorial
- `/catalogo` — Catálogo completo con filtros por categoría
- `/producto/[slug]` — Ficha individual de producto
- `/probador-ia` — Probador Virtual con IA y recomendador de tallas en 3 pasos
- `/guia-de-tallas` — Tablas de medidas y calculadora rápida
- `/nosotros` — Historia, ubicación en Osorno, envíos y contacto

---

## 1. Cómo cargar tus productos reales de Instagram
Edita el archivo `src/data/products.ts`:
- Agrega o modifica elementos en el arreglo `PRODUCTS`.
- Categorías soportadas: `"Vestidos"`, `"Gafas"`, `"Ropa Deportiva"`, `"Zapatos y Zapatillas"`, `"Accesorios"`.
- Usa `precioCLP` como número entero (ej. `45990`, se formatea automáticamente a `$45.990`).
- Guarda tus fotos en `public/productos/` y referencia la ruta (ej. `"/productos/vestido-aura.jpg"`) o usa URLs directas.
- Actualiza tu usuario real de Instagram y TikTok en `src/config/boutique.ts`.

## 2. Cómo ajustar las reglas de tallas
Edita `src/lib/sizing.ts`:
- La función `recommendSizeForProduct(producto, input)` compara las medidas ingresadas (`bustoCm`, `cinturaCm`, `caderaCm`, `largoPieCm`, `estaturaCm`, `tallaHabitual`) contra `medidasPorTalla` de cada prenda.
- Puedes ajustar la constante `TOLERANCIA_CM` o agregar reglas específicas por categoría (por ejemplo, telas elásticas vs. telas rígidas).

## 3. Cómo conectar la API real de Virtual Try-On
El endpoint `src/app/api/try-on/route.ts` funciona en **Modo Atelier Interactivo** cuando no existen API keys configuradas.

Para vestir automáticamente la fotografía de la clienta con IA generativa, crea un archivo `.env.local` en la raíz del proyecto con **una** de estas dos opciones:

**Opción A — Google Gemini Image Synthesis:**
```env
GEMINI_API_KEY=tu_api_key_de_gemini
```

**Opción B — fal.ai / FASHN AI (Recomendado para producción):**
```env
VTON_API_URL=https://fal.run/fal-ai/fashn/tryon/v1.6
VTON_API_KEY=tu_api_key_de_fal_ai
```

### Imágenes limpias para el Probador IA
- Para máxima fidelidad sin alterar la prenda real, guarda la foto recortada sobre fondo blanco (sin pared ni objetos detrás) en `public/productos-tryon/<slug>.jpg` (ej. `public/productos-tryon/peto-under-armour-blanco.jpg`).
- El servidor detecta automáticamente ese archivo si existe; si no, usa la foto principal del catálogo.

El Route Handler detectará automáticamente ambas variables y enviará la petición al proveedor real.
