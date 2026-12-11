# Handoff: Alebrijes Lucamo, preview de e-commerce

Contexto para continuar este proyecto en otra conversación con Claude (en la laptop).

## Qué es
Preview de tienda en línea para un cliente: **Alebrijes Lucamo**, un taller de alebrijes de autor de Oaxaca.
- Instagram: https://www.instagram.com/alebrijes_oaaxaca_lucamo
- Facebook: https://www.facebook.com/alebrijeslucamo

Objetivo: publicarlo como **preview en Vercel** (igual que se hizo con Mezcal Hecerriles) para enseñárselo al cliente.

## Dónde está todo
| Qué | Dónde |
|---|---|
| Código del sitio | GitHub `ogomeza54/node`, rama `claude/zealous-allen-tw25sp`, carpeta `alebrijes-lucamo-preview/` |
| Vista previa actual (privada) | https://claude.ai/artifact/4Et3tmUi45q8UEwMPKWWpr |
| Imágenes ya procesadas | `alebrijes-lucamo-preview/img/` (en la misma rama) |

Para bajarlo en la laptop:
```bash
git clone --depth 1 --branch claude/zealous-allen-tw25sp --filter=blob:none --sparse https://github.com/ogomeza54/node.git lucamo-tmp
cd lucamo-tmp && git sparse-checkout set alebrijes-lucamo-preview
cp -r alebrijes-lucamo-preview ../alebrijes-lucamo && cd .. && rm -rf lucamo-tmp
```
(El fork `node` es enorme; el `sparse` + `--filter=blob:none` evita bajar todo Node.js.)

## Stack
Sitio estático sin build: `index.html`, `styles.css`, `app.js`, `vercel.json` (`cleanUrls` + `X-Robots-Tag: noindex`) e `img/`.
- Fuentes: Google Fonts (Cormorant Garamond para títulos, Jost para texto).
- Carrito en `localStorage` (clave `lucamo-cart`). El checkout arma el pedido y lo manda por WhatsApp (`wa.me`).
- Cada pieza es única: no se puede agregar más de una (`stock`). Si `stock: 0` aparece "Vendida" y un botón de "Encargar una similar".
- Piezas con varias fotos: campo `imgs: [...]`. Muestra miniaturas en la ficha y la segunda foto al pasar el mouse.

## Diseño (aprobado por el usuario: "me gusta mucho")
- Estilo de galería de arte: fondo negro carbón `#0c0c0d`, texto marfil `#f1ede6`, oro `#cda55c`.
- Logo del cliente extraído de sus fotos:
  - `img/mask-gold.png`, `img/mask-light.png`, `img/mask-dark.png`: máscara de jaguar (limpia y simétrica).
  - `img/wordmark-light.png`, `img/wordmark-dark.png`: logotipo "LUCAMO".
- Secciones: héroe (Toro de Plata y Oro) → franja animada con la máscara como separador → colección con filtros → pieza destacada (Jaguares Día y Noche) → el oficio (4 pasos) → encargos → footer.
- A las fotos de Instagram ya se les quitó la interfaz: contadores "1/3", barra de scroll y avatar de repost.

## Catálogo actual (16 piezas, en `PRODUCTS` dentro de `app.js`)
Venado del Bosque (3 vistas), Rana de Grecas (3 vistas), Toro de Plata y Oro, Jaguares: Día y Noche (par), Ballena y Ballenato, Jaguar Alado Turquesa, Toro Bravo en Copal, Búho Nahual, Orca Monocromática, Jaguar Alado de Plata, Toro Multicolor, Coyote Alado Nocturno, Jaguar Alado de Fuego, Xolos de Día de Muertos (par), León Dorado (vendida), Toro Terracota (vendida).

## Pendiente
1. **Repo propio + Vercel.** Claude en la nube no pudo crear el repo: GitHub respondió 403 "Resource not accessible by integration". Tampoco pudo usar la API de Vercel porque no hay token. En la laptop:
   ```bash
   cd alebrijes-lucamo
   git init && git add . && git commit -m "Alebrijes Lucamo preview"
   gh repo create alebrijes-lucamo --private --source=. --push
   npx vercel        # preview
   ```
   O importar el repo en vercel.com (Add New → Project → Import). Framework: **Other**, sin build.
2. **Datos reales del cliente** (hoy son de ejemplo, y la barra amarilla superior lo indica):
   - Número de WhatsApp: constante `WHATSAPP` en `app.js` (hoy `5219510000000`).
   - Precios (hoy de $6,400 a $18,500 MXN) y medidas (hoy "Por confirmar").
   - Nombres de las piezas (los puso Claude según cada foto).
   - Confirmar si el taller da **certificado de autenticidad**. Se menciona en la ficha y en la pieza destacada; si no, quitarlo.
   - Historia del taller (opcional).
3. Cuando el cliente apruebe: quitar la `.preview-bar` y el `noindex` de `vercel.json`, y conectar su dominio.

## Notas
- Para agregar una pieza: poner la foto en `img/<id>.webp` (o varias como `<id>-1.webp`, … y usar `imgs`) y agregar el objeto a `PRODUCTS`.
- Los fondos de las fotos (negro y gris de estudio) se funden con la página; conviene mantener ese tipo de foto.
