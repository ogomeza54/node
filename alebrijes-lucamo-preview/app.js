// ====== CONFIGURACIÓN (reemplazar con datos reales del cliente) ======
const WHATSAPP = "5219510000000"; // número de ejemplo: lada país + número, sin "+"
const CURRENCY = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });

const PRODUCTS = [
  { id: "jaguar-sol",   name: "Jaguar del Sol",     cat: "Felinos",  kind: "cat",    price: 2450, size: "25 × 12 cm", artisan: "Taller Lucamo", stock: 1, palette: ["#f2811d","#f6c026","#1d1430","#d6246e"], desc: "Jaguar en posición de acecho, con manchas en espiral y grecas zapotecas en el lomo." },
  { id: "gato-luna",    name: "Gato Luna",          cat: "Felinos",  kind: "cat",    price: 1350, size: "18 × 10 cm", artisan: "Taller Lucamo", stock: 3, palette: ["#5b2a86","#14a6a0","#f6c026","#fbf6ee"], desc: "Gato nocturno en tonos morados con lunas y estrellas pintadas a pincel fino." },
  { id: "buho-sabio",   name: "Búho Sabio",         cat: "Aves",     kind: "owl",    price: 980,  size: "14 × 9 cm",  artisan: "Taller Lucamo", stock: 4, palette: ["#14a6a0","#f2811d","#fbf6ee","#1d1430"], desc: "Búho guardián de mirada profunda, ideal para escritorio o librero." },
  { id: "colibri",      name: "Colibrí Mensajero",  cat: "Aves",     kind: "bird",   price: 1150, size: "16 × 12 cm", artisan: "Taller Lucamo", stock: 2, palette: ["#d6246e","#14a6a0","#f6c026","#5b2a86"], desc: "Colibrí con alas abiertas, símbolo de buenas noticias y alegría." },
  { id: "dragon-copal", name: "Dragón de Copal",    cat: "Fantasía", kind: "dragon", price: 3800, size: "38 × 20 cm", artisan: "Taller Lucamo", stock: 1, palette: ["#14a6a0","#d6246e","#f6c026","#1d1430"], desc: "Pieza de colección: dragón con alas talladas por separado y cola en espiral." },
  { id: "pez-agua",     name: "Pez del Río",        cat: "Acuáticos",kind: "fish",   price: 760,  size: "15 × 8 cm",  artisan: "Taller Lucamo", stock: 6, palette: ["#f6c026","#14a6a0","#d6246e","#fbf6ee"], desc: "Pez de escamas multicolor, perfecto como primer alebrije o regalo." },
  { id: "tortuga",      name: "Tortuga Paciente",   cat: "Acuáticos",kind: "turtle", price: 890,  size: "14 × 10 cm", artisan: "Taller Lucamo", stock: 5, palette: ["#14a6a0","#f2811d","#5b2a86","#fbf6ee"], desc: "Tortuga con caparazón de grecas, símbolo de sabiduría y larga vida." },
  { id: "venado",       name: "Venado Nahual",      cat: "Fantasía", kind: "deer",   price: 2900, size: "30 × 22 cm", artisan: "Taller Lucamo", stock: 0, palette: ["#d6246e","#f6c026","#14a6a0","#1d1430"], desc: "Venado con cornamenta tallada de una sola pieza. Disponible bajo pedido." },
];
// ====================================================================

const $ = (s, el = document) => el.querySelector(s);
const state = { filter: "Todos", cart: JSON.parse(localStorage.getItem("lucamo-cart") || "{}") };

/* ---------- Ilustraciones SVG generadas (placeholder hasta tener fotos) ---------- */
function dots(n, w, h, colors, seed, rMax = 7) {
  let s = seed, out = "";
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < n; i++) out += `<circle cx="${(rnd() * w).toFixed(1)}" cy="${(rnd() * h).toFixed(1)}" r="${(2 + rnd() * rMax).toFixed(1)}" fill="${colors[i % colors.length]}" opacity=".9"/>`;
  return out;
}
function creature(p, opts = {}) {
  const [a, b, c, d] = p.palette;
  const seed = [...p.id].reduce((t, ch) => t + ch.charCodeAt(0), 0);
  const id = p.id + (opts.suffix || "");
  const pat = `<pattern id="pt-${id}" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="${a}"/><circle cx="6" cy="6" r="3" fill="${c}"/><circle cx="17" cy="15" r="2" fill="${d}"/><path d="M0 22 L11 14 L22 22" stroke="${b}" stroke-width="2" fill="none"/></pattern>`;
  const body = `url(#pt-${id})`, stroke = `stroke="${d === "#fbf6ee" ? "#1d1430" : d}" stroke-width="3" stroke-linejoin="round"`;
  const eye = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${stroke}/><circle cx="${x + 1}" cy="${y}" r="${r / 2.2}" fill="#1d1430"/>`;
  const shapes = {
    cat: `<path d="M110 250 q-40 -10 -50 -60 q60 30 70 40z" fill="${b}" ${stroke}/>
          <ellipse cx="200" cy="230" rx="95" ry="52" fill="${body}" ${stroke}/>
          ${[140,175,225,260].map(x=>`<rect x="${x}" y="255" width="22" height="60" rx="10" fill="${b}" ${stroke}/>`).join("")}
          <path d="M270 150 l10 -40 l25 30 l25 -30 l8 42z" fill="${c}" ${stroke}/>
          <circle cx="300" cy="180" r="45" fill="${body}" ${stroke}/>${eye(285,172)}${eye(318,172)}
          <path d="M296 198 q6 8 12 0" stroke="#1d1430" stroke-width="3" fill="none"/>`,
    deer: `<ellipse cx="200" cy="230" rx="95" ry="48" fill="${body}" ${stroke}/>
          ${[140,170,230,260].map(x=>`<rect x="${x}" y="250" width="16" height="75" rx="8" fill="${b}" ${stroke}/>`).join("")}
          <path d="M275 200 l20 -50" stroke="${b}" stroke-width="26" stroke-linecap="round"/>
          <path d="M290 110 q-20 -40 -5 -70 M290 95 q-25 -10 -35 -30 M310 110 q20 -40 5 -70 M310 95 q25 -10 35 -30" stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round"/>
          <ellipse cx="300" cy="135" rx="35" ry="30" fill="${body}" ${stroke}/>${eye(292,130,6)}${eye(315,130,6)}`,
    owl: `<ellipse cx="200" cy="215" rx="95" ry="115" fill="${body}" ${stroke}/>
          <path d="M120 120 l20 -50 l30 40z M280 120 l-20 -50 l-30 40z" fill="${c}" ${stroke}/>
          <ellipse cx="200" cy="245" rx="55" ry="65" fill="${c}" opacity=".9"/>
          ${eye(165,160,26)}${eye(235,160,26)}<path d="M190 190 l10 18 l10 -18z" fill="${b}" ${stroke}/>
          <path d="M105 210 q-30 60 15 100 M295 210 q30 60 -15 100" fill="${b}" ${stroke}/>`,
    bird: `<path d="M190 190 q-90 -120 -150 -60 q50 20 70 80z" fill="${b}" ${stroke}/>
          <path d="M210 190 q60 -140 140 -90 q-60 20 -80 90z" fill="${c}" ${stroke}/>
          <ellipse cx="200" cy="230" rx="70" ry="45" fill="${body}" ${stroke} transform="rotate(-20 200 230)"/>
          <path d="M130 270 l-60 40 l70 -10z" fill="${b}" ${stroke}/>
          <circle cx="265" cy="185" r="32" fill="${body}" ${stroke}/>${eye(272,180,7)}
          <path d="M292 182 l85 -12 l-82 22z" fill="#1d1430"/>`,
    fish: `<path d="M300 200 l80 -60 l-10 60 l10 60z" fill="${b}" ${stroke}/>
          <ellipse cx="200" cy="200" rx="120" ry="75" fill="${body}" ${stroke}/>
          <path d="M170 130 q30 -50 80 -10 M170 270 q30 50 70 10" fill="${c}" ${stroke}/>
          <path d="M150 140 q-30 60 0 120" stroke="${d === "#fbf6ee" ? "#1d1430" : d}" stroke-width="4" fill="none"/>${eye(120,185,12)}`,
    turtle: `${[130,260].map(x=>`<ellipse cx="${x}" cy="275" rx="25" ry="18" fill="${b}" ${stroke}/>`).join("")}
          <path d="M290 230 q50 -10 60 -40 q20 30 -10 60z" fill="${b}" ${stroke}/>
          <circle cx="335" cy="200" r="30" fill="${b}" ${stroke}/>${eye(343,193,7)}
          <path d="M80 260 q0 -140 120 -140 q120 0 120 140z" fill="${body}" ${stroke}/>
          <path d="M140 260 l20 -70 l80 0 l20 70 M160 190 l40 -50 l40 50" stroke="${c}" stroke-width="5" fill="none"/>`,
    dragon: `<path d="M110 240 q-90 0 -70 -80 q30 40 70 30 q-40 40 0 50" fill="${b}" ${stroke}/>
          <path d="M170 190 q-10 -140 110 -150 q-30 60 -20 140z" fill="${c}" ${stroke}/>
          <ellipse cx="200" cy="235" rx="95" ry="50" fill="${body}" ${stroke}/>
          ${[150,240].map(x=>`<path d="M${x} 270 l-5 55 l30 0 l-5 -55" fill="${b}" ${stroke}/>`).join("")}
          <path d="M270 210 q40 -50 70 -50 q40 0 30 35 q-30 20 -70 30z" fill="${body}" ${stroke}/>
          <path d="M320 160 l-5 -35 l20 30 M345 162 l10 -30 l5 35" fill="${c}" ${stroke}/>${eye(338,178,8)}
          ${[150,180,210,240].map(x=>`<path d="M${x} 188 l12 -22 l12 22" fill="${c}" ${stroke}/>`).join("")}`,
  };
  return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${p.name}">
    <defs>${pat}</defs><rect width="400" height="400" fill="${opts.bg || "#f3e8d6"}"/>
    ${dots(18, 400, 400, [a, b, c], seed, 5)}
    <ellipse cx="200" cy="345" rx="150" ry="14" fill="#1d1430" opacity=".1"/>
    ${shapes[p.kind] || shapes.cat}</svg>`;
}
const art = (p, o) => p.img ? `<img src="${p.img}" alt="${p.name}" loading="lazy">` : creature(p, o);

/* ---------- Tienda ---------- */
function renderFilters() {
  const cats = ["Todos", ...new Set(PRODUCTS.map(p => p.cat))];
  $("#filters").innerHTML = cats.map(c => `<button class="${c === state.filter ? "active" : ""}" data-cat="${c}">${c}</button>`).join("");
}
function renderGrid() {
  const list = PRODUCTS.filter(p => state.filter === "Todos" || p.cat === state.filter);
  $("#grid").innerHTML = list.map(p => `
    <article class="card" data-id="${p.id}">
      <div class="art">${art(p)}${p.stock === 0 ? `<span class="tag sold">Bajo pedido</span>` : p.stock === 1 ? `<span class="tag">Pieza única</span>` : ""}</div>
      <div class="info">
        <h3>${p.name}</h3><span class="meta">${p.cat} · ${p.size}</span>
        <div class="row"><span class="price">${CURRENCY.format(p.price)}</span>
          <button class="add" data-add="${p.id}" ${p.stock === 0 ? "disabled" : ""}>${p.stock === 0 ? "Agotado" : "Agregar"}</button></div>
      </div>
    </article>`).join("");
}
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("[data-cat]"); if (!b) return;
  state.filter = b.dataset.cat; renderFilters(); renderGrid();
});
$("#grid").addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add) { e.stopPropagation(); addToCart(add.dataset.add, 1); return; }
  const card = e.target.closest(".card"); if (card) openProduct(card.dataset.id);
});

/* ---------- Modal de producto ---------- */
function openProduct(id) {
  const p = PRODUCTS.find(x => x.id === id); let q = 1;
  const sold = p.stock === 0;
  $("#modalBody").innerHTML = `
    <div class="art">${art(p, { suffix: "-m" })}</div>
    <div class="detail">
      <p class="eyebrow">${p.cat}</p><h3>${p.name}</h3>
      <span class="price">${CURRENCY.format(p.price)}</span>
      <p>${p.desc}</p>
      <dl class="spec"><dt>Medidas</dt><dd>${p.size}</dd><dt>Material</dt><dd>Madera de copal, pintura acrílica</dd>
        <dt>Hecho por</dt><dd>${p.artisan}</dd><dt>Disponibles</dt><dd>${sold ? "Bajo pedido (3–4 semanas)" : p.stock}</dd></dl>
      ${sold ? `<a class="btn primary" target="_blank" rel="noopener" href="${wa(`Hola, me interesa encargar el alebrije "${p.name}".`)}">Encargar por WhatsApp</a>` : `
      <div class="qty"><button data-q="-1">−</button><b id="q">1</b><button data-q="1">+</button></div>
      <button class="btn primary" id="modalAdd">Agregar al carrito</button>`}
    </div>`;
  const m = $("#productModal"); m.showModal();
  m.onclick = e => {
    if (e.target === m || e.target.closest("[data-close]")) m.close();
    const qb = e.target.closest("[data-q]");
    if (qb) { q = Math.max(1, Math.min(p.stock, q + +qb.dataset.q)); $("#q").textContent = q; }
    if (e.target.id === "modalAdd") { addToCart(p.id, q); m.close(); }
  };
}

/* ---------- Carrito ---------- */
const save = () => localStorage.setItem("lucamo-cart", JSON.stringify(state.cart));
function addToCart(id, n) {
  const p = PRODUCTS.find(x => x.id === id);
  const cur = state.cart[id] || 0;
  if (cur + n > p.stock) { toast(`Solo hay ${p.stock} disponible${p.stock > 1 ? "s" : ""}`); return; }
  state.cart[id] = cur + n; save(); renderCart();
  const btn = $("#openCart"); btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
  toast(`${p.name} agregado al carrito`);
}
function renderCart() {
  const lines = Object.entries(state.cart).filter(([, q]) => q > 0);
  const count = lines.reduce((t, [, q]) => t + q, 0);
  const total = lines.reduce((t, [id, q]) => t + PRODUCTS.find(p => p.id === id).price * q, 0);
  $("#cartCount").textContent = count;
  $("#cartTotal").textContent = CURRENCY.format(total);
  $("#checkout").disabled = !count;
  $("#cartItems").innerHTML = count ? lines.map(([id, q]) => {
    const p = PRODUCTS.find(x => x.id === id);
    return `<div class="line"><div class="thumb">${art(p, { suffix: "-c" })}</div>
      <div><b>${p.name}</b><br><small>${q} × ${CURRENCY.format(p.price)}</small></div>
      <button class="rm" data-rm="${id}">Quitar</button></div>`;
  }).join("") : `<p class="empty">Tu carrito está vacío.<br>¡Encuentra tu alebrije!</p>`;
}
$("#cartItems").addEventListener("click", e => {
  const rm = e.target.closest("[data-rm]"); if (!rm) return;
  delete state.cart[rm.dataset.rm]; save(); renderCart();
});
const setDrawer = open => {
  $("#drawer").classList.toggle("open", open); $("#overlay").classList.toggle("show", open);
  $("#drawer").setAttribute("aria-hidden", !open);
};
$("#openCart").onclick = () => setDrawer(true);
$("#closeCart").onclick = $("#overlay").onclick = () => setDrawer(false);
document.addEventListener("keydown", e => e.key === "Escape" && setDrawer(false));

const wa = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
$("#checkout").onclick = () => {
  const lines = Object.entries(state.cart).filter(([, q]) => q > 0).map(([id, q]) => {
    const p = PRODUCTS.find(x => x.id === id); return `• ${q} × ${p.name} — ${CURRENCY.format(p.price * q)}`;
  });
  const total = $("#cartTotal").textContent;
  window.open(wa(`¡Hola Lucamo! Quiero hacer este pedido:\n\n${lines.join("\n")}\n\nSubtotal: ${total}\n\nMi código postal es: `), "_blank");
};

function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- Init ---------- */
$("#heroArt").innerHTML = creature(PRODUCTS[0], { suffix: "-hero", bg: "#5b2a86" });
$("#storyArt").innerHTML = creature(PRODUCTS[4], { suffix: "-story", bg: "#14a6a0" });
$("#customBtn").href = wa("Hola, quiero cotizar un alebrije personalizado.");
$("#waLink").href = wa("Hola, vengo de su tienda en línea.");
$("#year").textContent = new Date().getFullYear();
renderFilters(); renderGrid(); renderCart();
