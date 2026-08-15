// ============================================================
// Blue Cave Smokeshop — shared behavior
// ============================================================

// ---------- SVG icon library (line art, inherits stroke) ----------
const ICONS = {
  beaker: '<path d="M26 8h12M29 8v18L14 52a6 6 0 0 0 5 9h26a6 6 0 0 0 5-9L35 26V8M20 44h24"/>',
  rig: '<path d="M24 10h10M29 10v14M29 24c-9 2-15 9-15 17a15 15 0 0 0 30 0c0-8-6-15-15-17ZM44 20l8-8M52 12l4 4"/>',
  pipe: '<path d="M10 44a10 10 0 0 0 20 0c0-6-4-9-4-9h14c8 0 14-5 16-13M14 40a6 6 0 0 1 12 0"/>',
  banger: '<path d="M20 22v20a10 10 0 0 0 20 0V22M14 22h32M40 22l10-8"/>',
  vape: '<rect x="26" y="8" width="12" height="40" rx="5"/><path d="M30 16h4M32 48v8"/>',
  mod: '<rect x="20" y="14" width="24" height="36" rx="6"/><circle cx="32" cy="42" r="3"/><path d="M28 14v-4h8v4M27 24h10M27 30h10"/>',
  battery: '<rect x="24" y="12" width="16" height="42" rx="6"/><path d="M29 12V8h6v4M32 24v10M28 30h8"/>',
  cigar: '<rect x="8" y="27" width="48" height="10" rx="5"/><path d="M46 27v10M14 42c6 3 6 6 0 9M22 42c6 3 6 6 0 9"/>',
  pack: '<rect x="18" y="12" width="28" height="40" rx="4"/><path d="M18 24h28M26 12v12M38 12v12"/>',
  tin: '<ellipse cx="32" cy="20" rx="18" ry="7"/><path d="M14 20v20c0 4 8 7 18 7s18-3 18-7V20"/>',
  papers: '<path d="M16 20h26l6 6v22H16zM42 20v6h6M22 30h14M22 37h14"/>',
  hookah: '<path d="M32 6v14M26 10h12M32 20c0 6-8 6-8 14a8 8 0 0 0 16 0c0-8-8-8-8-14ZM24 52h16l-3-8h-10zM40 30c6 0 10 4 10 10"/>',
  shisha: '<path d="M22 10h20v8H22zM24 18c0 10-8 12-8 24a16 16 0 0 0 32 0c0-12-8-14-8-24"/>',
  coals: '<path d="M18 40l7-12 7 12zM32 40l7-12 7 12zM25 52l7-12 7 12z"/>',
  grinder: '<ellipse cx="32" cy="16" rx="16" ry="6"/><path d="M16 16v10c0 3 7 6 16 6s16-3 16-6V16M20 34v10c0 3 5 5 12 5s12-2 12-5V34"/>',
  bag: '<path d="M18 24h28l-3 30H21zM24 24v-4a8 8 0 0 1 16 0v4"/>',
  torch: '<path d="M24 20h16v34a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4zM28 20v-6h8v6M32 6v4M40 34h6"/>',
  tray: '<rect x="10" y="24" width="44" height="18" rx="5"/><path d="M16 30h20M16 36h12"/>',
  lighter: '<rect x="24" y="22" width="16" height="34" rx="5"/><path d="M28 22v-4h8v4M32 8c-3 3-3 6 0 8 3-2 3-5 0-8Z"/>',
  check: '<circle cx="32" cy="32" r="26"/><path d="M20 33l8 8 16-17"/>',
};

function icon(name, cls) {
  return `<svg class="${cls || ''}" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ICONS.pipe}</svg>`;
}

// ---------- age gate ----------
function initAgeGate() {
  if (sessionStorage.getItem("bc-21")) return;
  const gate = document.createElement("div");
  gate.className = "age-gate";
  gate.innerHTML = `
    <div class="age-card">
      ${caveMark(46)}
      <h2>Are you 21 or older?</h2>
      <p>You must be of legal smoking age to enter this site.</p>
      <div class="age-btns">
        <button class="btn btn-glow" id="age-yes">Yes, I'm 21+</button>
        <a class="btn btn-ghost" href="https://www.google.com">No, exit</a>
      </div>
    </div>`;
  document.body.appendChild(gate);
  document.body.classList.add("gated");
  gate.querySelector("#age-yes").addEventListener("click", () => {
    sessionStorage.setItem("bc-21", "1");
    gate.remove();
    document.body.classList.remove("gated");
  });
}

// ---------- brand mark: cave mouth ----------
function caveMark(size) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none">
    <path d="M6 42V26a18 18 0 0 1 36 0v16" stroke="var(--glow)" stroke-width="3" stroke-linecap="round"/>
    <path d="M16 42V28a8 8 0 0 1 16 0v14" stroke="var(--ember)" stroke-width="3" stroke-linecap="round"/>
  </svg>`;
}

// ---------- open-now ----------
function openState() {
  const now = new Date();
  const [open, close] = SHOP.hours[now.getDay()];
  const h = now.getHours() + now.getMinutes() / 60;
  const isOpen = h >= open && h < close;
  const fmt = (x) => {
    const ampm = x >= 12 ? "PM" : "AM";
    const hr = x % 12 === 0 ? 12 : x % 12;
    return `${hr} ${ampm}`;
  };
  return {
    isOpen,
    label: isOpen ? `Open now · closes ${fmt(close)}` : `Closed · opens ${fmt(open)}`,
  };
}

// ---------- renderers ----------
function renderNav(active) {
  const el = document.getElementById("nav");
  if (!el) return;
  el.innerHTML = `
    <div class="wrap nav-inner">
      <a class="brand" href="index.html">${caveMark(28)}<span>BLUE CAVE</span></a>
      <div class="nav-links" id="nav-links">
        <a href="shop.html" ${active === "shop" ? 'class="active"' : ""}>In Stock</a>
        <a href="orders.html" ${active === "orders" ? 'class="active"' : ""}>Custom Orders</a>
        <a href="index.html#reviews">Reviews</a>
        <a href="index.html#visit">Visit Us</a>
      </div>
      <a class="nav-call" href="${SHOP.phoneHref}">${SHOP.phone}</a>
      <button class="nav-toggle" id="nav-toggle" aria-label="Menu">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>`;
  document.getElementById("nav-toggle").addEventListener("click", () => {
    document.getElementById("nav-links").classList.toggle("open");
  });
}

function productCard(p) {
  const badge = { in: ["in", "In Stock"], low: ["low", "Low Stock"], order: ["order", "Special Order"] }[p.stock];
  return `
    <div class="card" data-cat="${p.category}">
      <div class="card-art">${icon(p.icon)}</div>
      <div class="card-body">
        <div class="card-cat">${p.category}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-foot">
          <span class="price">$${p.price.toFixed(2)}</span>
          <span class="badge ${badge[0]}">${badge[1]}</span>
        </div>
      </div>
    </div>`;
}

function renderProducts(targetId, list) {
  const el = document.getElementById(targetId);
  if (el) el.innerHTML = list.map(productCard).join("");
}

function renderReviews(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;
  el.innerHTML = REVIEWS.map((r) => `
    <div class="review">
      <div class="stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
      <p>“${r.text}”</p>
      <div class="review-meta">
        <span><strong>${r.name}</strong> · ${r.when}</span>
        <a href="${SHOP.yelpUrl}" target="_blank" rel="noopener">Read on Yelp →</a>
      </div>
    </div>`).join("");
}

function renderHours(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const today = new Date().getDay();
  const fmt = (x) => `${x % 12 === 0 ? 12 : x % 12}:00 ${x >= 12 ? "PM" : "AM"}`;
  el.innerHTML = days.map((d, i) => {
    const [o, c] = SHOP.hours[i];
    return `<tr${i === today ? ' class="today"' : ""}><td>${d}</td><td>${fmt(o)} – ${fmt(c)}</td></tr>`;
  }).join("");
}

function renderOpenPills() {
  const s = openState();
  document.querySelectorAll(".open-pill").forEach((el) => {
    el.classList.toggle("closed", !s.isOpen);
    el.innerHTML = `<span class="dot"></span>${s.label}`;
  });
}

// ---------- boot ----------
document.addEventListener("DOMContentLoaded", () => {
  initAgeGate();
  renderNav(document.body.dataset.page);
  renderOpenPills();
  renderHours("hours-body");
});
