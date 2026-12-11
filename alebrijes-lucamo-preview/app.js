{
// ====== CONFIGURACIÓN (reemplazar con datos reales del cliente) ======
const WHATSAPP = "5219510000000"; // número de ejemplo: lada país + número, sin "+"
const MXN = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });

// Precios y medidas son de ejemplo. stock: 0 = vendida (se ofrece encargar una similar).
const PRODUCTS = [
  { id: "venado",               name: "Venado del Bosque",         cat: "Fauna",       price: 12500, size: "Por confirmar", stock: 1, imgs: ["venado-2","venado-1","venado-3"], desc: "Venado con cornamenta tallada y pintada con hojas, habitada por pequeñas catarinas, escarabajos, un pájaro y un caracol. Grecas en turquesa, morado y oro." },
  { id: "rana",                 name: "Rana de Grecas",            cat: "Fauna",       price:  8400, size: "Por confirmar", stock: 1, imgs: ["rana-1","rana-2","rana-3"], desc: "Rana en verdes con una greca escalonada en oro a lo largo del lomo y la flor de la vida pintada en las patas." },
  { id: "toro-plata-oro",       name: "Toro de Plata y Oro",       cat: "Toros",       price: 18500, size: "Por confirmar", stock: 1, desc: "Toro en embestida cubierto de espirales y grecas en plata, oro y gris carbón. Una de las piezas más elaboradas del taller." },
  { id: "jaguares-duales",      name: "Jaguares: Día y Noche",     cat: "Felinos",     price: 14500, size: "Por confirmar", stock: 1, desc: "Par de jaguares frente a frente, uno en blanco y negro y otro en ocre y oro. Se venden juntos.", pair: true },
  { id: "ballena",              name: "Ballena y Ballenato",       cat: "Mar",         price: 10900, size: "Por confirmar", stock: 1, desc: "Ballena jorobada nadando con su cría, en azules, turquesa y naranja, montada sobre base metálica." },
  { id: "jaguar-alado-turquesa",name: "Jaguar Alado Turquesa",     cat: "Seres alados",price: 13500, size: "Por confirmar", stock: 1, desc: "Jaguar rugiente con alas abiertas talladas pluma por pluma, en turquesa, morado y oro." },
  { id: "toro-bravo",           name: "Toro Bravo en Copal",       cat: "Toros",       price: 11900, size: "Por confirmar", stock: 1, desc: "Toro reparando, pintado en negro y plata, sobre una base de raíz de copal natural." },
  { id: "buho-nahual",          name: "Búho Nahual",               cat: "Seres alados",price:  7600, size: "Por confirmar", stock: 1, desc: "Criatura mitad búho, mitad felino, con alas doradas y grecas en morado, azul y turquesa." },
  { id: "orca",                 name: "Orca Monocromática",        cat: "Mar",         price:  8900, size: "Por confirmar", stock: 1, desc: "Orca en grises, negro y blanco con grecas geométricas, montada sobre base metálica." },
  { id: "jaguar-alado-plata",   name: "Jaguar Alado de Plata",     cat: "Seres alados",price: 12800, size: "Por confirmar", stock: 1, desc: "Jaguar al acecho con grandes alas, todo en blanco, negro y plata." },
  { id: "toro-multicolor",      name: "Toro Multicolor",           cat: "Toros",       price:  9800, size: "Por confirmar", stock: 1, desc: "Toro en morado, naranja, azul y rosa, cada parte del cuerpo con su propio patrón, con pezuñas doradas." },
  { id: "coyote-alado",         name: "Coyote Alado Nocturno",     cat: "Seres alados",price:  9600, size: "Por confirmar", stock: 1, desc: "Coyote alado aullando, en negro y grises con grecas finas." },
  { id: "jaguar-alado-fuego",   name: "Jaguar Alado de Fuego",     cat: "Seres alados",price: 13900, size: "Por confirmar", stock: 1, desc: "Jaguar con penacho de plumas en ocre y terracota, y grecas en verde y morado." },
  { id: "xolos",                name: "Xolos de Día de Muertos",   cat: "Día de Muertos", price: 6400, size: "Por confirmar", stock: 1, desc: "Par de perritos con esqueleto pintado, flores de cempasúchil y grecas azules.", pair: true },
  { id: "leon-dorado",          name: "León Dorado",               cat: "Felinos",     price: 16800, size: "Por confirmar", stock: 0, desc: "León sentado con melena tallada en capas y pintada en oro, terracota y turquesa." },
  { id: "toro-terracota",       name: "Toro Terracota",            cat: "Toros",       price:  9200, size: "Por confirmar", stock: 0, desc: "Toro en terracota con cuernos turquesa y grecas en verde y oro." },
];
// ====================================================================

const $ = s => document.querySelector(s);
const pic = name => `img/${name}.webp`;
const photos = p => p.imgs || [p.id];
const img = id => pic(photos(find(id))[0]);
const find = id => PRODUCTS.find(p => p.id === id);
const wa = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

let cart = {};
try { cart = JSON.parse(localStorage.getItem("lucamo-cart") || "{}"); } catch { cart = {}; }
for (const id of Object.keys(cart)) if (!find(id)) delete cart[id];
const save = () => { try { localStorage.setItem("lucamo-cart", JSON.stringify(cart)); } catch {} };

let filter = "Todas";

/* ---------- Colección ---------- */
function renderFilters() {
  const cats = ["Todas", ...new Set(PRODUCTS.map(p => p.cat))];
  $("#filters").innerHTML = cats.map(c => `<button role="tab" aria-selected="${c === filter}" data-cat="${c}">${c}</button>`).join("");
}
function renderGrid() {
  const list = PRODUCTS.filter(p => filter === "Todas" || p.cat === filter);
  $("#grid").innerHTML = list.map(p => `
    <article class="card" data-id="${p.id}" tabindex="0" aria-label="${p.name}">
      <div class="ph"><img src="${img(p.id)}" alt="${p.name}, alebrije de Lucamo" loading="lazy">${p.imgs ? `<img class="alt" src="${pic(p.imgs[1])}" alt="" loading="lazy">` : ""}
        ${p.stock === 0 ? `<span class="tag sold">Vendida</span>` : `<span class="tag">${p.pair ? "Par · pieza única" : "Pieza única"}${p.imgs ? ` · ${p.imgs.length} vistas` : ""}</span>`}</div>
      <div class="info"><div><h3>${p.name}</h3><span class="cat">${p.cat}</span></div>
        <span class="price">${p.stock === 0 ? "Por encargo" : MXN.format(p.price)}</span></div>
      <button class="add" data-add="${p.id}">${p.stock === 0 ? "Encargar una similar" : inCart(p.id) ? "En tu selección ✓" : "Agregar a la selección"}</button>
    </article>`).join("");
}
const inCart = id => (cart[id] || 0) > 0;

$("#filters").addEventListener("click", e => {
  const b = e.target.closest("[data-cat]"); if (!b) return;
  filter = b.dataset.cat; renderFilters(); renderGrid();
});
$("#grid").addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add) {
    const p = find(add.dataset.add);
    if (p.stock === 0) window.open(wa(`Hola Lucamo, me interesa encargar una pieza similar a "${p.name}".`), "_blank");
    else if (inCart(p.id)) openCart(true);
    else addToCart(p.id);
    return;
  }
  const card = e.target.closest(".card"); if (card) openProduct(card.dataset.id);
});
$("#grid").addEventListener("keydown", e => {
  const card = e.target.closest(".card");
  if (card && e.target === card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openProduct(card.dataset.id); }
});
document.querySelectorAll("[data-open]").forEach(b => b.addEventListener("click", () => openProduct(b.dataset.open)));

/* ---------- Detalle ---------- */
const modal = $("#productModal");
let current = null;
function openProduct(id) {
  current = id;
  const p = find(id), sold = p.stock === 0;
  $("#modalBody").innerHTML = `
    <div class="ph"><img id="mainPic" src="${img(p.id)}" alt="${p.name}">
      ${p.imgs ? `<div class="thumbs">${p.imgs.map((n, i) => `<button data-pic="${n}" aria-current="${i === 0}" aria-label="Vista ${i + 1}"><img src="${pic(n)}" alt=""></button>`).join("")}</div>` : ""}</div>
    <div class="detail">
      <p class="kicker">${p.cat}</p>
      <h3>${p.name}</h3>
      <span class="price">${sold ? "Vendida · disponible por encargo" : MXN.format(p.price)}</span>
      <p>${p.desc}</p>
      <dl class="spec">
        <dt>Material</dt><dd>Madera de copal, pintura acrílica</dd>
        <dt>Medidas</dt><dd>${p.size}</dd>
        <dt>Técnica</dt><dd>Tallado y pintado a mano</dd>
        <dt>Incluye</dt><dd>Certificado de autenticidad</dd>
        <dt>Origen</dt><dd>Oaxaca, México</dd>
      </dl>
      ${sold
        ? `<a class="btn gold" target="_blank" rel="noopener" href="${wa(`Hola Lucamo, me interesa encargar una pieza similar a "${p.name}".`)}">Encargar una similar</a>`
        : `<button class="btn gold" id="modalAdd">${inCart(p.id) ? "Ver mi selección" : "Agregar a la selección"}</button>
           <a class="btn line" target="_blank" rel="noopener" href="${wa(`Hola Lucamo, tengo una pregunta sobre "${p.name}".`)}">Preguntar por WhatsApp</a>`}
    </div>`;
  modal.showModal();
}
modal.addEventListener("click", e => {
  if (e.target === modal || e.target.closest("[data-close]")) modal.close();
  const t = e.target.closest("[data-pic]");
  if (t) {
    $("#mainPic").src = pic(t.dataset.pic);
    modal.querySelectorAll("[data-pic]").forEach(b => b.setAttribute("aria-current", String(b === t)));
  }
  if (e.target.id === "modalAdd") {
    const id = current;
    modal.close();
    inCart(id) ? openCart(true) : addToCart(id);
  }
});

/* ---------- Carrito (cada pieza es única: cantidad máxima = existencias) ---------- */
function addToCart(id) {
  const p = find(id);
  if ((cart[id] || 0) >= p.stock) return toast("Esta pieza ya está en tu selección");
  cart[id] = (cart[id] || 0) + 1; save(); renderCart(); renderGrid();
  const b = $("#openCart"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  toast(`${p.name} agregada a tu selección`);
}
function renderCart() {
  const lines = Object.entries(cart).filter(([, q]) => q > 0);
  const total = lines.reduce((t, [id, q]) => t + find(id).price * q, 0);
  $("#cartCount").textContent = lines.reduce((t, [, q]) => t + q, 0);
  $("#cartTotal").textContent = MXN.format(total);
  $("#checkout").disabled = !lines.length;
  $("#cartItems").innerHTML = lines.length ? lines.map(([id, q]) => {
    const p = find(id);
    return `<div class="cline"><img src="${img(id)}" alt="">
      <div><b>${p.name}</b><small>${p.cat}${q > 1 ? ` · ${q} piezas` : ""}</small><small>${MXN.format(p.price * q)}</small></div>
      <button class="rm" data-rm="${id}">Quitar</button></div>`;
  }).join("") : `<p class="empty">Aún no has elegido ninguna pieza.</p>`;
}
$("#cartItems").addEventListener("click", e => {
  const rm = e.target.closest("[data-rm]"); if (!rm) return;
  delete cart[rm.dataset.rm]; save(); renderCart(); renderGrid();
});
function openCart(open) {
  $("#drawer").classList.toggle("open", open);
  $("#overlay").classList.toggle("show", open);
  $("#drawer").setAttribute("aria-hidden", String(!open));
}
$("#openCart").addEventListener("click", () => openCart(true));
$("#closeCart").addEventListener("click", () => openCart(false));
$("#overlay").addEventListener("click", () => openCart(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") openCart(false); });

$("#checkout").addEventListener("click", () => {
  const lines = Object.entries(cart).filter(([, q]) => q > 0)
    .map(([id, q]) => `• ${find(id).name}${q > 1 ? ` (×${q})` : ""}: ${MXN.format(find(id).price * q)}`);
  window.open(wa(`Hola Lucamo, me interesan estas piezas:\n\n${lines.join("\n")}\n\nSubtotal: ${$("#cartTotal").textContent}\nMi código postal es: `), "_blank");
});

function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- Inicio ---------- */
$("#customBtn").href = wa("Hola Lucamo, quiero cotizar una pieza por encargo.");
$("#waLink").href = wa("Hola Lucamo, vengo de su tienda en línea.");
$("#year").textContent = new Date().getFullYear();
renderFilters(); renderGrid(); renderCart();
}
