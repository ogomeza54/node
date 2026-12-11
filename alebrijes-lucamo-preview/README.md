# Alebrijes Oaxaca Lucamo — Preview de e-commerce

Sitio estático (HTML/CSS/JS, sin build). Listo para Vercel:

```bash
npm i -g vercel
vercel          # preview
vercel --prod   # producción
```

## Qué reemplazar con datos reales del cliente
- `app.js` → `PRODUCTS` (nombres, precios, medidas, piezas) y `WHATSAPP` (número con lada, sin +).
- Imágenes: `/img/<id>.webp` (fotos del Instagram del cliente, recortadas para quitar los elementos de la interfaz de Instagram). Para agregar una pieza, poner su foto con el mismo `id` que en `PRODUCTS`.
- Textos de "Nuestra historia" y datos de contacto en `index.html`.

El carrito se guarda en `localStorage` y el checkout arma el pedido y lo envía por WhatsApp.
`noindex` está activo para que el preview no lo indexe Google.
