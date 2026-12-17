// Mushq learning demo — all interactivity. Data lives in js/data.js.
// Cart is stored in localStorage, so it only exists in this browser.
"use strict";

const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
const CART_KEY = "mushq_cart";

/* ---------- helpers ---------- */

const money = (n) => "Rs. " + n.toLocaleString("en-PK");
const productById = (id) => PRODUCTS.find((p) => p.id === id);

function readCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(raw) ? raw.filter((i) => productById(i.id)) : [];
  } catch {
    return [];
  }
}
function writeCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  updateCartBadge();
}
function cartQuantity(items) {
  return items.reduce((sum, i) => sum + i.qty, 0);
}
function updateCartBadge() {
  const badge = $("[data-cart-badge]");
  if (badge) badge.textContent = cartQuantity(readCart());
}

let toastTimer = null;
function toast(message) {
  const el = $("[data-toast]");
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
}

function swatchStyle(p) {
  return `--p1:${p.palette[0]};--p2:${p.palette[1]}`;
}

function productCard(p) {
  return `
  <article class="product-card">
    <a class="card-media" href="product.html?id=${p.id}" aria-label="View ${p.name}">
      <div class="swatch" style="${swatchStyle(p)}" role="img" aria-label="${p.name} fabric swatch in ${p.fabric.toLowerCase()}"></div>
      ${p.tag ? `<span class="card-tag">${p.tag}</span>` : ""}
    </a>
    <button class="card-quick" type="button" data-quick-add="${p.id}">Quick add</button>
    <div class="card-info">
      <div>
        <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
        <p class="card-cat">${CATEGORY_LABELS[p.category]}, ${p.fabric}</p>
      </div>
      <p class="card-price">${money(p.price)}</p>
    </div>
  </article>`;
}

function addToCart(id, size, qty = 1) {
  const items = readCart();
  const found = items.find((i) => i.id === id && i.size === size);
  if (found) found.qty += qty;
  else items.push({ id, size, qty });
  writeCart(items);
  toast(`${productById(id).name} added to cart`);
}

/* ---------- shared header behaviour ---------- */

function wireHeader() {
  const menuBtn = $("[data-menu-open]");
  const closeBtn = $("[data-menu-close]");

  function closeMenu() {
    document.body.classList.remove("nav-open");
    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.focus();
    }
  }

  if (menuBtn) menuBtn.addEventListener("click", () => {
    document.body.classList.add("nav-open");
    menuBtn.setAttribute("aria-expanded", "true");
  });
  if (closeBtn) closeBtn.addEventListener("click", () => {
    document.body.classList.remove("nav-open");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
  });

  // Tap the darkened area beside the drawer to close it.
  document.addEventListener("click", (e) => {
    if (document.body.classList.contains("nav-open") && e.target.closest(".main-nav") === null && !e.target.closest("[data-menu-open]")) {
      closeMenu();
    }
  });

  const searchBtn = $("[data-search-toggle]");
  const panel = $("[data-search-panel]");
  if (searchBtn && panel) {
    searchBtn.addEventListener("click", () => {
      const open = panel.hidden;
      panel.hidden = !open;
      searchBtn.setAttribute("aria-expanded", String(open));
      if (open) $("input", panel).focus();
    });
  }

  // Escape closes whichever overlay is open.
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (document.body.classList.contains("nav-open")) closeMenu();
    if (searchBtn && panel && !panel.hidden) {
      panel.hidden = true;
      searchBtn.setAttribute("aria-expanded", "false");
      searchBtn.focus();
    }
  });

  // Highlight the current house in the nav based on the page query.
  const params = new URLSearchParams(location.search);
  const cat = params.get("cat");
  if (cat) {
    const link = $(`.main-nav a[href="shop.html?cat=${cat}"]`);
    if (link) link.setAttribute("aria-current", "page");
  }
}

function wireNewsletter() {
  $$(".newsletter-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const note = $("[data-form-note]", form);
      const email = $("input[type='email']", form).value.trim();
      if (!note) return;
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        note.textContent = "Please enter a valid email address.";
        note.className = "form-note err";
        return;
      }
      note.textContent = "Thanks for subscribing. See you in the next letter.";
      note.className = "form-note ok";
      form.reset();
    });
  });
}

/* ---------- page: home ---------- */

function pageHome() {
  const grid = $("[data-featured-grid]");
  if (grid) {
    const featured = PRODUCTS.filter((p) => p.tag === "New in").slice(0, 8);
    grid.innerHTML = featured.map(productCard).join("");
  }
}

/* ---------- page: shop ---------- */

function pageShop() {
  const grid = $("[data-shop-grid]");
  if (!grid) return;
  const params = new URLSearchParams(location.search);
  const catSel = $("#f-cat"), fabricSel = $("#f-fabric"), seasonSel = $("#f-season"), sortSel = $("#f-sort");

  // Fill the fabric select from the data.
  const fabrics = [...new Set(PRODUCTS.map((p) => p.fabric))].sort();
  fabrics.forEach((f) => {
    const opt = document.createElement("option");
    opt.value = f; opt.textContent = f;
    fabricSel.appendChild(opt);
  });

  // Apply URL params (from nav links and the header search).
  const q = (params.get("q") || "").toLowerCase();
  if (params.get("cat")) catSel.value = params.get("cat");
  if (params.get("fabric")) fabricSel.value = params.get("fabric");
  if (params.get("season")) seasonSel.value = params.get("season");
  if (params.get("tag") === "new") sortSel.value = "featured";

  const title = $("[data-shop-title]");
  const cat = catSel.value;
  if (cat && CATEGORY_LABELS[cat]) title.textContent = CATEGORY_LABELS[cat];
  else if (params.get("tag") === "new") title.textContent = "New in";
  else if (q) title.textContent = `Results for "${q}"`;
  else title.textContent = "Shop all";

  function apply() {
    const cat = catSel.value, fabric = fabricSel.value, season = seasonSel.value, sort = sortSel.value;
    let list = PRODUCTS.filter((p) =>
      (!cat || p.category === cat) &&
      (!fabric || p.fabric === fabric) &&
      (!season || p.season === season) &&
      (!q || (p.name + " " + p.fabric + " " + CATEGORY_LABELS[p.category]).toLowerCase().includes(q))
    );
    if (params.get("tag") === "new") list = list.filter((p) => p.tag === "New in");
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));

    grid.innerHTML = list.map(productCard).join("");
    $("[data-result-count]").textContent =
      list.length === 1 ? "1 piece" : `${list.length} pieces`;
    $("[data-empty-state]").hidden = list.length > 0;
  }

  [catSel, fabricSel, seasonSel, sortSel].forEach((sel) => sel.addEventListener("change", apply));
  $("[data-clear-filters]").addEventListener("click", () => setTimeout(apply, 0));
  apply();
}

/* ---------- page: product ---------- */

function pageProduct() {
  const detail = $("[data-product-detail]");
  if (!detail) return;
  const id = new URLSearchParams(location.search).get("id");
  const p = productById(id);
  if (!p) { location.href = "shop.html"; return; }

  document.title = `${p.name} — MUSHQ`;
  detail.hidden = false;
  $("[data-crumb-cat]").textContent = CATEGORY_LABELS[p.category];
  $("[data-crumb-cat]").href = `shop.html?cat=${p.category}`;
  $("[data-crumb-name]").textContent = p.name;
  $("[data-pd-tag]").textContent = p.tag || CATEGORY_LABELS[p.category];
  $("[data-pd-name]").textContent = p.name;
  $("[data-pd-price]").textContent = money(p.price);
  $("[data-pd-fabric]").textContent = p.fabric;
  $("[data-pd-season]").textContent = p.season;
  $("[data-pd-category]").textContent = CATEGORY_LABELS[p.category];
  $("[data-pd-desc]").textContent = p.desc;

  const main = $("[data-pd-swatch]", detail);
  main.style.cssText = swatchStyle(p);
  main.setAttribute("aria-label", `${p.name} fabric swatch in ${p.fabric.toLowerCase()}`);
  $$("[data-pd-thumb]", detail).forEach((t, i) => {
    // Slightly shifted palettes as alternate "shots".
    t.style.cssText = `--p1:${p.palette[i % 2]};--p2:${p.palette[(i + 1) % 2]}`;
  });

  // Size picker as accessible radio group.
  const picker = $("[data-size-picker]");
  SIZE_MAP[p.category].forEach((size, i) => {
    const input = document.createElement("input");
    input.type = "radio"; input.name = "size"; input.id = `size-${i}`; input.value = size;
    if (i === 0) input.checked = true;
    const label = document.createElement("label");
    label.htmlFor = `size-${i}`; label.textContent = size;
    picker.append(input, label);
  });

  // Quantity stepper.
  let qty = 1;
  const out = $("[data-qty-out]");
  $("[data-qty-minus]").addEventListener("click", () => { qty = Math.max(1, qty - 1); out.textContent = qty; });
  $("[data-qty-plus]").addEventListener("click", () => { qty = Math.min(9, qty + 1); out.textContent = qty; });

  const chosenSize = () => $("input[name='size']:checked", picker).value;
  $("[data-add-cart]").addEventListener("click", () => addToCart(p.id, chosenSize(), qty));
  $("[data-buy-now]").addEventListener("click", () => {
    addToCart(p.id, chosenSize(), qty);
    location.href = "cart.html";
  });

  // Related pieces from the same house.
  const related = PRODUCTS.filter((r) => r.category === p.category && r.id !== p.id).slice(0, 4);
  if (related.length) {
    $("[data-related-section]").hidden = false;
    $("[data-related-grid]").innerHTML = related.map(productCard).join("");
  }
}

/* ---------- page: cart ---------- */

function pageCart() {
  const layout = $("[data-cart-layout]");
  const empty = $("[data-cart-empty]");
  const success = $("[data-order-success]");
  if (!layout) return;

  function render() {
    const items = readCart();
    const hasItems = items.length > 0;
    layout.hidden = !hasItems;
    empty.hidden = hasItems;
    success.hidden = true;
    $("[data-cart-count-note]").textContent = hasItems
      ? (cartQuantity(items) === 1 ? "1 item" : `${cartQuantity(items)} items`)
      : "";

    const list = $("[data-cart-list]");
    list.innerHTML = items.map((item) => {
      const p = productById(item.id);
      return `
      <li class="cart-row">
        <a href="product.html?id=${p.id}" aria-label="View ${p.name}">
          <div class="swatch" style="${swatchStyle(p)}" role="img" aria-label="${p.name} fabric swatch"></div>
        </a>
        <div>
          <h3>${p.name}</h3>
          <p class="row-meta">${CATEGORY_LABELS[p.category]}, size ${item.size}, ${money(p.price)} each</p>
        </div>
        <div class="row-end">
          <div class="qty-stepper">
            <button type="button" aria-label="Decrease quantity of ${p.name}" data-dec="${item.id}|${item.size}">−</button>
            <output aria-label="Quantity">${item.qty}</output>
            <button type="button" aria-label="Increase quantity of ${p.name}" data-inc="${item.id}|${item.size}">+</button>
          </div>
          <span class="row-price">${money(p.price * item.qty)}</span>
          <button class="row-remove" type="button" data-remove="${item.id}|${item.size}">Remove</button>
        </div>
      </li>`;
    }).join("");

    const subtotal = items.reduce((sum, i) => sum + productById(i.id).price * i.qty, 0);
    $("[data-subtotal]").textContent = money(subtotal);

    $$("[data-inc]", list).forEach((b) => b.addEventListener("click", () => changeQty(b.dataset.inc, 1)));
    $$("[data-dec]", list).forEach((b) => b.addEventListener("click", () => changeQty(b.dataset.dec, -1)));
    $$("[data-remove]", list).forEach((b) => b.addEventListener("click", () => removeItem(b.dataset.remove)));
  }

  function changeQty(key, delta) {
    const [id, size] = key.split("|");
    const items = readCart();
    const found = items.find((i) => i.id === id && i.size === size);
    if (!found) return;
    found.qty = Math.max(1, Math.min(9, found.qty + delta));
    writeCart(items);
    render();
  }

  function removeItem(key) {
    const [id, size] = key.split("|");
    writeCart(readCart().filter((i) => !(i.id === id && i.size === size)));
    render();
    toast("Removed from cart");
  }

  $("[data-place-order]").addEventListener("click", () => {
    const orderNo = "MSQ-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    $("[data-order-number]").textContent = orderNo;
    writeCart([]);
    layout.hidden = true;
    empty.hidden = true;
    success.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  render();
}

/* ---------- boot ---------- */

document.addEventListener("DOMContentLoaded", () => {
  $$("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
  updateCartBadge();
  wireHeader();
  wireNewsletter();

  // Quick add works on any page that renders product cards.
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-quick-add]");
    if (btn) {
      const p = productById(btn.dataset.quickAdd);
      addToCart(p.id, SIZE_MAP[p.category][Math.min(1, SIZE_MAP[p.category].length - 1)]);
    }
  });

  const page = document.body.dataset.page;
  if (page === "home") pageHome();
  if (page === "shop") pageShop();
  if (page === "product") pageProduct();
  if (page === "cart") pageCart();
});