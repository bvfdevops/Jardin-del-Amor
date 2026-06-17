# Imágenes del sitio

Imágenes referenciadas desde `index.html` y `js/products.js`.
Optimizar antes de subir (TinyPNG o Squoosh) y preferir **WebP** para fotos.

## Catálogo por categorías

Las fotos de producto van en subcarpetas, igual que el catálogo de WhatsApp:

| Carpeta | Categoría |
|---|---|
| `condolencia/`   | Condolencia (coronas, arreglos fúnebres) |
| `chocolates/`    | Chocolates |
| `peluches/`      | Peluches |
| `ramos-eternos/` | Ramos eternos (flores preservadas / artificiales) |
| `otros/`         | Otros productos (variado) |

Nombre de archivo: `nombre-del-producto_precio.webp` (minúsculas, sin tildes/espacios,
`_` antes del precio, `_consultar` si no tiene precio fijo). El nombre y el precio se
leen de ahí; ver `js/products.js`.

## Imágenes del diseño / marca (raíz de `img/`)

| Archivo | Dónde aparece |
|---|---|
| `margaritabackground.webp`       | Fondo de margaritas de la zona central |
| `roses_lateral.webp`             | Franjas de rosas en los costados de la página |
| `favicon-rosa.png`              | Icono de la pestaña (favicon) |
| `og-image.jpg`                  | Vista previa al compartir (1200×630, Open Graph) |
| `nosotros-floreria.webp`        | Sección "Nosotros" (imagen principal) |
| `atelier.webp`                  | Sección "Nosotros" (inset) |
| `*-removebg.webp` (×5)           | Vitrina "Lo más pedido" (fotos sin fondo) |

Las 5 `*-removebg.webp` son versiones **sin fondo** de productos reales del catálogo
(`ramocoquet`, `pinkdeluxe`, `ramopinklovedeluxe`, `rosasygirasoles`, `rosasred`).

## Licencias / origen

- **Fotos de producto, tienda y `*-removebg.webp`:** se asumen **propias de la florería**
  (fotos del negocio o cedidas). ✅ OK. Reemplazar cualquier foto de ejemplo que quede
  por la real antes de publicar.
- **`margaritabackground.webp`:** descargada de **Unsplash**. ✅ Uso comercial libre,
  sin atribución obligatoria (licencia Unsplash).
- **`roses_lateral.webp`:** **diseño propio** (rosas del diseño anterior recoloreadas a
  rojo). ✅ Material propio.
- **`favicon-rosa.png` y `og-image.jpg`:** material de marca de la florería. ✅ OK.

> Si alguna foto de catálogo se descargó de Unsplash como ejemplo, no hay problema legal
> (Unsplash permite uso comercial sin atribución), pero conviene reemplazarla por la foto
> real del producto antes del lanzamiento.
