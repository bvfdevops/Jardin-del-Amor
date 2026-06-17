# Florería Jardín de Amor — Landing

Landing tipo vitrina de catálogo con carrito y pedido por WhatsApp. Sitio **estático**
(sin build ni dependencias) para que cargue rápido y sea fácil de mantener.

## Estructura

```
index.html        → todo: estructura, estilos (CSS embebido) y lógica (JS embebido)
js/products.js    → catálogo: productos por categoría + número de WhatsApp (lo que se edita)
img/              → imágenes (ver detalle abajo)
README.md         → esta guía
```

Todo el CSS y el JavaScript viven **dentro de `index.html`**. El único archivo externo de
datos es `js/products.js`. No hay frameworks, librerías ni paso de compilación.

### Contenido de `img/`

```
img/condolencia/  · img/chocolates/  · img/peluches/  · img/ramos-eternos/  · img/otros/
                   → fotos de producto del catálogo (.webp)

img/margaritabackground.jpg     → fondo de margaritas de la zona central
img/roses_lateral.png           → franjas de rosas que recorren los costados
img/favicon-rosa.png            → icono de la pestaña (favicon)
img/og-image.jpg                → imagen de vista previa al compartir (Open Graph)
img/nosotros-floreria.webp      → foto de la sección "Nosotros"
img/atelier.webp                → foto secundaria de "Nosotros"
img/*-removebg.png              → 5 fotos sin fondo para la vitrina "Lo más pedido"
```

## Diseño (tri-zona)

La página tiene **tres identidades visuales distintas**, una por zona:

- **Header** — estilo tecno: verde oscuro `#0f241b` + dorado `#c9a24b`, tipografías
  *Space Grotesk* / *Space Mono*. Menú hamburguesa en móvil y botón de carrito.
- **Body (centro)** — editorial romántico: crema · terracota · salvia, *Fraunces* +
  *EB Garamond*. Contiene: hero, vitrina **Top 5**, **catálogo**, **cómo pedir**,
  **nosotros**, **reseñas** e **información de despacho**.
- **Footer** — lujo: verde esmeralda + dorado, *Playfair Display* + *Jost*.

Funcionalidad JS (toda embebida en `index.html`): render del catálogo desde
`products.js`, filtros por categoría, **carrito** con panel lateral (cantidades, total y
envío del pedido completo por WhatsApp), **modal de detalle** de producto con navegación,
vitrina **Top 5**, menú móvil y *scroll-reveal* (respeta `prefers-reduced-motion`).

## Cómo se edita el catálogo

El catálogo se arma a partir de la lista en `js/products.js`. El **nombre y el precio
salen del nombre del archivo** de cada foto:

```
img/<categoria>/nombre-del-producto_precio.webp
ej:  img/condolencia/coronaconpedestal_35000.webp   →   "Corona con pedestal · $35.000"
```

Reglas del nombre: minúsculas y sin tildes/espacios, un guion bajo `_` antes del precio,
precio solo en números (usar `_consultar` si no tiene precio fijo), extensión `.webp`.
El campo opcional `nombre` en `products.js` permite mostrar un nombre "bonito".

- **Agregar un producto:** (1) deja la foto en la carpeta de su categoría en `img/`;
  (2) añade su archivo a la lista de esa categoría en `js/products.js`.
- **Quitarlo:** borra su línea de `js/products.js`.

Categorías actuales: Condolencia · Chocolates · Peluches · Ramos eternos · Otros.

### WhatsApp

El número está en `js/products.js` (`window.WHATSAPP`). Hoy es `56950306560`.
Cambiarlo ahí actualiza todos los enlaces y el envío del carrito.

### Vitrina "Lo más pedido" (Top 5)

Los 5 destacados están escritos directamente en `index.html` (sección `#top5`). Cada uno
usa una foto **sin fondo** (`img/*-removebg.png`) para el display y el `data-id` del
producto real del catálogo, de modo que "Agregar" usa el mismo carrito. Para cambiar los
destacados, editar esa sección y, si hace falta, dejar la nueva foto sin fondo en `img/`.

---

## Licencias / aspectos legales

- **Tipografías (Google Fonts):** Space Grotesk, Space Mono, Fraunces, EB Garamond,
  Playfair Display y Jost. Todas bajo **SIL Open Font License (OFL)** → uso comercial
  libre, sin atribución requerida en la página. Se cargan desde el CDN de Google Fonts.
- **Código:** HTML/CSS/JS propio, **sin librerías ni dependencias de terceros** → sin
  obligaciones de licencia de software.
- **Fotos de producto y de la tienda** (`img/<categoria>/`, `nosotros-floreria.webp`,
  `atelier.webp`, `*-removebg.png`, `favicon-rosa.png`, `og-image.jpg`): se asume que son
  **propias de la florería**. ✅ OK siempre que sean fotos tomadas por el negocio o
  encargadas con cesión de derechos.
- **Imágenes decorativas de fondo:**
  - `margaritabackground.jpg` → descargada de **Unsplash**. ✅ Licencia Unsplash: uso
    comercial libre, sin atribución obligatoria.
  - `roses_lateral.png` → **diseño propio**, derivado de las láminas de rosas del diseño
    anterior del proyecto (recoloreadas a rojo). ✅ Material propio.

✅ **Sin pendientes de licencia:** todo el material (fuentes OFL, código propio, fotos
de la florería, fondo Unsplash y rosas de diseño propio) es apto para uso comercial.

---

## Publicar (estático)

1. **GitHub** — subir el proyecto (`index.html`, `js/`, `img/`, `README.md`).
2. **Vercel / Netlify / GitHub Pages** — importar el repo. Al ser estático, sin build:
   *Deploy*. Queda online en una URL pública.
3. **Dominio .cl** — registrar en NIC Chile (nic.cl) y apuntar los DNS según el panel del
   hosting elegido.

## Checklist de QA

- [ ] Se ve bien en **celular** y desktop.
- [ ] El **carrito** suma, ajusta cantidades y "Enviar pedido" abre WhatsApp con todo.
- [ ] El **modal de detalle** abre y navega entre productos.
- [ ] La vitrina **Top 5** agrega al carrito correctamente.
- [ ] Todos los **links** (WhatsApp, Instagram, dirección) funcionan.
- [ ] **Imágenes optimizadas**; carga rápida.
- [ ] **SEO/Compartir**: title, meta description, og:image y favicon presentes.
- [x] **Origen/licencia** de las imágenes de fondo verificado (Unsplash + diseño propio).
