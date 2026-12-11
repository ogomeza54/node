# Alebrijes Oaxaca Lucamo — Preview de e-commerce

Sitio estático (HTML/CSS/JS, sin build). Listo para Vercel:

```bash
npm i -g vercel
vercel          # preview
vercel --prod   # producción
```

## Qué reemplazar con datos reales del cliente
- `app.js` → `PRODUCTS` (nombres, precios, medidas, piezas) y `WHATSAPP` (número con lada, sin +).
- Imágenes: hoy cada pieza usa una ilustración generada por CSS/SVG. Poner fotos en `/img` y llenar el campo `img` del producto.
- Textos de "Nuestra historia" y datos de contacto en `index.html`.

El carrito se guarda en `localStorage` y el checkout arma el pedido y lo envía por WhatsApp.
`noindex` está activo para que el preview no lo indexe Google.
