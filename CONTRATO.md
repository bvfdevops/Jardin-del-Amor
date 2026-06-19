# Acuerdo de servicio — Sitio web "Jardín de Amor"

> **Nota:** Este documento es una plantilla base para dejar por escrito el alcance del
> trabajo entre las partes. No constituye asesoría legal. Para montos altos o cláusulas
> sensibles, conviene que lo revise un abogado. Completar los campos entre `[corchetes]`.

---

## 1. Partes

- **Prestador del servicio (desarrollador):** [Nombre / RUT / correo / teléfono]
- **Cliente:** [Nombre o razón social / RUT / correo / teléfono]
- **Fecha:** [DD/MM/AAAA]

---

## 2. Objeto del servicio

El Prestador desarrolla y entrega un **sitio web informativo de una sola página**
(landing) para la florería del Cliente, con catálogo de productos y generación de pedidos
a través de **WhatsApp**. El sitio es **estático** (no requiere servidor de aplicación ni
base de datos).

---

## 3. Qué hace la página (alcance incluido)

- **Página única** con secciones: portada, productos destacados ("Lo más pedido"),
  catálogo por categorías, cómo pedir, nosotros, reseñas, información de despacho y
  contacto.
- **Catálogo de productos** organizado por categorías, con nombre y precio.
- **Carrito de compra** donde el cliente final agrega productos, ajusta cantidades y ve un
  total estimado.
- **Pedido por WhatsApp:** el botón "Enviar pedido" abre WhatsApp con el detalle del
  pedido y el total ya escritos. **El cierre de la venta ocurre por WhatsApp**, no en el
  sitio.
- **Ficha de producto** con foto ampliada, descripción y navegación entre productos.
- **Mapa de ubicación** con botones para abrir Google Maps y Waze.
- **Diseño responsivo** (se adapta a celular, tablet y computador).
- **SEO básico:** título, descripción, ícono de pestaña (favicon) e imagen para compartir
  en redes (Open Graph).
- **Optimización de carga:** imágenes en formato WebP, carga diferida del catálogo.
- **Publicación** en un hosting estático (ej. Vercel) y, si se acuerda, conexión del
  dominio.

---

## 4. Qué NO hace la página (exclusiones)

Para evitar malentendidos, el servicio **no incluye** lo siguiente, salvo que se acuerde y
cotice por separado:

- **No procesa pagos en línea.** No es una tienda con pasarela de pago (Webpay, Mercado
  Pago, etc.). Los pagos se coordinan por fuera (WhatsApp, transferencia, presencial).
- **No tiene backend ni base de datos.** No hay cuentas de usuario, inicio de sesión,
  panel de administración ni control de stock automático.
- **No envía correos ni notificaciones automáticas.** Los pedidos llegan por WhatsApp.
- **No gestiona inventario en tiempo real.** Si un producto se agota, debe actualizarse
  manualmente.
- **No incluye creación de contenido.** Las **fotos, textos, precios y datos** los entrega
  el Cliente.
- **No incluye campañas de marketing, pauta pagada ni posicionamiento SEO avanzado.**
- **No incluye registro de marca, diseño de logo profesional ni sesión fotográfica**
  (salvo acuerdo aparte).
- **No incluye soporte de redes sociales** ni respuesta de los WhatsApp del negocio.

---

## 5. Entregables

- Código fuente del sitio en un repositorio Git (transferible al Cliente).
- Sitio publicado y funcionando en la URL acordada.
- Breve guía (este repositorio incluye un `README`) para editar productos y precios.

---

## 6. Responsabilidades del Cliente

- Entregar **a tiempo** los materiales: fotos, textos, precios, dirección, horarios y
  número de WhatsApp.
- Garantizar que **tiene derecho a usar** las imágenes y textos que entrega (fotos propias
  o con licencia). El Prestador no se hace responsable por material entregado por el
  Cliente que infrinja derechos de terceros.
- Revisar y aprobar los avances dentro de un plazo razonable.
- Mantener sus propias cuentas (dominio, WhatsApp, redes) y sus credenciales.

---

## 7. Propiedad, cuentas y dominio

- El **dominio** (ej. `.cl` en NIC Chile) se registra **a nombre del Cliente** y es de su
  propiedad.
- El **código y diseño** del sitio pasan a ser del Cliente una vez pagado el total
  acordado.
- **Tipografías:** se usan fuentes de Google Fonts bajo licencia SIL Open Font License
  (libre para uso comercial).
- **Imágenes de fondo decorativas:** de banco con licencia libre (Unsplash) o de diseño
  propio. Las fotos de producto son del Cliente.

---

## 8. Plazos de entrega

- **Proyecto inicial:** [X días/semanas] desde la entrega completa de materiales y el pago
  del anticipo.
- Los plazos comienzan a contar **desde que el Cliente entrega todos los insumos**, no
  desde la fecha del pedido.

### Cambios posteriores (referencia de tiempos)
| Tipo de cambio | Ejemplos | Plazo referencial |
|---|---|---|
| **Leve** | Cambiar una foto, un precio, un texto, el nº de WhatsApp | El mismo día (sujeto a recibir el material) |
| **Medio** | Cambiar paleta de colores, fuentes, vitrina de destacados, agregar una sección | ~1 día hábil |
| **Crítico / mayor** | Página nueva completa, formulario, multi-idioma, pasarela de pago | Se evalúa el alcance y se entrega plazo y costo antes de empezar |

---

## 9. Mantención y cambios futuros

Tras la entrega, los cambios se cobran según una de estas modalidades (marcar la acordada):

- [ ] **Por bloque de tiempo:** $[valor] por bloque de 1 hora de trabajo.
- [ ] **Plan de mantención mensual:** $[valor]/mes incluye [X horas] de cambios menores.
- [ ] **Por cambio puntual:** se cotiza cada solicitud por separado.

Los **cambios mayores** (sección 8, fila "crítico") se cotizan aparte en todos los casos.

---

## 10. Precio y forma de pago

- **Valor del proyecto inicial:** $[monto] CLP.
- **Forma de pago:** [ej. 50% de anticipo al iniciar y 50% contra entrega].
- **Hosting/dominio:** [indicar si está incluido, por cuánto tiempo, o si lo paga el
  Cliente directamente]. El hosting estático puede tener plan gratuito; el dominio `.cl`
  tiene costo anual a cargo del Cliente.
- Los valores no incluyen servicios de terceros (dominio, pasarelas, etc.) salvo que se
  indique.

---

## 11. Garantía y correcciones

- El Prestador corrige **sin costo** errores o fallas atribuibles al desarrollo (bugs)
  durante [ej. 15–30 días] desde la entrega.
- No se consideran garantía los **cambios de contenido, de diseño o nuevas
  funcionalidades** solicitados después de la aprobación; estos se rigen por la sección 9.

---

## 12. Limitación de responsabilidad

- El Prestador no responde por caídas o cambios de los servicios de terceros (hosting,
  Google Fonts, WhatsApp, Google Maps, dominio).
- El Prestador no responde por pérdidas de venta, contenido entregado por el Cliente, ni
  por el uso que el Cliente haga del sitio.

---

## 13. Vigencia y término

- Este acuerdo rige desde la fecha de firma hasta la entrega final y el pago total.
- Cualquiera de las partes puede terminarlo avisando por escrito; se pagará el trabajo
  efectivamente realizado hasta ese momento.

---

## 14. Aceptación

Las partes declaran estar de acuerdo con el alcance, plazos y condiciones aquí descritos.

| Prestador | Cliente |
|---|---|
| Nombre: ________________ | Nombre: ________________ |
| RUT: ___________________ | RUT: ___________________ |
| Firma: _________________ | Firma: _________________ |
| Fecha: _________________ | Fecha: _________________ |
