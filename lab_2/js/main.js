// ===== КОШИК =====
let cart = JSON.parse(localStorage.getItem("cart") || "[]");

function saveCart() { localStorage.setItem("cart", JSON.stringify(cart)); }
function fmt(n) { return n.toLocaleString("uk-UA") + " ₴"; }

function updateBadge() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll(".cart-badge").forEach(b => {
    b.textContent = count;
    b.style.display = count > 0 ? "flex" : "none";
  });
}

function renderCart() {
  const body = document.getElementById("cartBody");
  const foot = document.getElementById("cartFoot");
  if (!body) return;
  if (!cart.length) {
    body.innerHTML = '<p class="cart-empty">Кошик порожній 🛒</p>';
    if (foot) foot.style.display = "none";
    return;
  }
  if (foot) foot.style.display = "block";
  body.innerHTML = cart.map(i => `
    <div class="cp-item">
      <div class="cp-img"><img src="${i.img}" alt="${i.name}" onerror="this.parentElement.innerHTML='📱'"></div>
      <div style="flex:1">
        <div class="cp-name">${i.name}</div>
        <div class="cp-price">${fmt(i.price)}</div>
        <div class="qty">
          <button class="qty-btn" onclick="chQty(${i.id},-1)">−</button>
          <span>${i.qty}</span>
          <button class="qty-btn" onclick="chQty(${i.id},1)">+</button>
          <button class="btn-rm" onclick="rmItem(${i.id})">✕</button>
        </div>
      </div>
    </div>`).join("");
  const total = document.getElementById("cartTotal");
  if (total) total.textContent = fmt(cart.reduce((s, i) => s + i.price * i.qty, 0));
}

function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const ex = cart.find(x => x.id === id);
  ex ? ex.qty++ : cart.push({ id: p.id, name: p.name, price: p.price, img: p.img, qty: 1 });
  saveCart(); updateBadge(); renderCart();
  showToast("✓ " + p.name + " додано");
}

function chQty(id, d) {
  const i = cart.find(x => x.id === id);
  if (!i) return;
  i.qty += d;
  if (i.qty <= 0) cart = cart.filter(x => x.id !== id);
  saveCart(); updateBadge(); renderCart();
}

function rmItem(id) {
  cart = cart.filter(x => x.id !== id);
  saveCart(); updateBadge(); renderCart();
}

// ===== UI УТИЛІТИ =====
function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg; t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}

function openModal(id) { document.getElementById(id)?.classList.add("open"); }
function closeModal(id) { document.getElementById(id)?.classList.remove("open"); }

// ===== NAVBAR =====
function initNavbar() {
  const page = location.pathname.split("/").pop() || "home.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });
  window.addEventListener("scroll", () => {
    const btn = document.getElementById("scrollTopBtn");
    if (btn) btn.classList.toggle("show", window.scrollY > window.innerHeight * 2 / 3);
  });
  document.getElementById("scrollTopBtn")?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

// ===== CART PANEL =====
function initCart() {
  document.querySelector(".btn-cart")?.addEventListener("click", () => {
    openModal("cartPanel"); openModal("cartOverlay");
    document.body.style.overflow = "hidden";
  });
  const close = () => {
    closeModal("cartPanel"); closeModal("cartOverlay");
    document.body.style.overflow = "";
  };
  document.getElementById("cartClose")?.addEventListener("click", close);
  document.getElementById("cartOverlay")?.addEventListener("click", close);
  updateBadge(); renderCart();
}

// ===== AUTH =====
function initAuth() {
  document.getElementById("authOpen")?.addEventListener("click", () => openModal("authModal"));
  document.getElementById("authClose")?.addEventListener("click", () => closeModal("authModal"));
  document.getElementById("authModal")?.addEventListener("click", e => { if (e.target.id === "authModal") closeModal("authModal"); });
  document.querySelectorAll(".tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById("loginForm").style.display = tab.dataset.tab === "login" ? "block" : "none";
      document.getElementById("regForm").style.display = tab.dataset.tab === "reg" ? "block" : "none";
    });
  });
}

// ===== AD MODAL =====
function initAd() {
  const modal = document.getElementById("adModal");
  const btn = document.getElementById("adClose");
  const timer = document.getElementById("adTimer");
  if (!modal || sessionStorage.getItem("ad")) return;
  let s = 5, shown = false;

  function show() {
    if (shown) return; shown = true;
    sessionStorage.setItem("ad", "1");
    openModal("adModal");
    const iv = setInterval(() => {
      s--;
      if (timer) timer.textContent = "Закрити через " + s + " с...";
      if (s <= 0) { clearInterval(iv); if (btn) btn.disabled = false; if (timer) timer.textContent = ""; }
    }, 1000);
  }

  setTimeout(show, 8000);
  window.addEventListener("scroll", function f() {
    if (window.scrollY / (document.body.scrollHeight - window.innerHeight) > 0.5) { show(); window.removeEventListener("scroll", f); }
  });
  btn?.addEventListener("click", () => closeModal("adModal"));
  modal?.addEventListener("click", e => { if (e.target === modal && !btn.disabled) closeModal("adModal"); });
}

// ===== ПІДПИСКА =====
function initSubscribe() {
  const banner = document.getElementById("subBanner");
  if (!banner || localStorage.getItem("sub")) return;
  setTimeout(() => banner.classList.add("show"), 5000);
  document.getElementById("subYes")?.addEventListener("click", () => {
    localStorage.setItem("sub", "1"); banner.classList.remove("show"); showToast("🎉 Дякуємо за підписку!");
  });
  document.getElementById("subNo")?.addEventListener("click", () => banner.classList.remove("show"));
}

// ===== ТОВАРИ =====
let activeFilter = "all", sortMode = "def", pMin = 0, pMax = 999999;

function renderProducts() {
  const grid = document.getElementById("grid");
  if (!grid) return;
  let list = [...products].filter(p => activeFilter === "all" || p.model === activeFilter)
                          .filter(p => p.price >= pMin && p.price <= pMax);
  if (sortMode === "na") list.sort((a, b) => a.name.localeCompare(b.name));
  else if (sortMode === "nd") list.sort((a, b) => b.name.localeCompare(a.name));
  else if (sortMode === "pa") list.sort((a, b) => a.price - b.price);
  else if (sortMode === "pd") list.sort((a, b) => b.price - a.price);
  if (!list.length) { grid.innerHTML = '<p style="color:var(--muted);text-align:center;width:100%;padding:40px">Нічого не знайдено</p>'; return; }
  const badgeLabel = { new: "НОВЕ", sale: "АКЦІЯ", hit: "ХІТ" };
  grid.innerHTML = list.map(p => `
    <div class="card">
      <div class="card-img">
        <img src="${p.img}" alt="${p.name}" onerror="this.parentElement.innerHTML='<span style=font-size:2.5rem>📱</span>'">
        ${p.badge ? `<span class="c-badge b-${p.badge}">${badgeLabel[p.badge]}</span>` : ""}
      </div>
      <div class="card-body">
        <div class="card-name">${p.name}</div>
        <div class="card-desc">${p.desc}</div>
        <div class="card-full" id="full-${p.id}">${p.full}</div>
        <button class="btn-more" onclick="toggleFull(${p.id},this)">Докладніше ▾</button>
        <div class="card-footer">
          <div class="card-price">
            ${p.oldPrice ? `<span class="price-old">${fmt(p.oldPrice)}</span>` : ""}
            ${fmt(p.price)}
          </div>
          <button class="btn-add" onclick="addToCart(${p.id})">+</button>
        </div>
      </div>
    </div>`).join("");
}

function toggleFull(id, btn) {
  const el = document.getElementById("full-" + id);
  const open = el.style.display === "block";
  el.style.display = open ? "none" : "block";
  btn.textContent = open ? "Докладніше ▾" : "Сховати ▴";
}

function initFilters() {
  document.querySelectorAll(".f-btn").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".f-btn").forEach(x => x.classList.remove("active"));
    b.classList.add("active"); activeFilter = b.dataset.f; renderProducts();
  }));
  document.getElementById("sortSel")?.addEventListener("change", e => { sortMode = e.target.value; renderProducts(); });
  document.getElementById("pMin")?.addEventListener("input", e => { pMin = +e.target.value || 0; renderProducts(); });
  document.getElementById("pMax")?.addEventListener("input", e => { pMax = +e.target.value || 999999; renderProducts(); });
}

// ===== НОВИНИ =====
function initNews() {
  const items = document.querySelectorAll(".n-item");
  if (!items.length) return;
  function show(i) {
    items.forEach(x => x.classList.remove("active"));
    items[i].classList.add("active");
    const n = news[i];
    const map = { normal: "sl-normal", important: "sl-important", critical: "sl-critical" };
    document.getElementById("newsDetail").innerHTML = `
      <span class="status-label ${map[n.status]}"><span class="n-dot s-${n.status}"></span>${n.label}</span>
      <h2>${n.title}</h2>
      <div class="nd-date">📅 ${n.date}</div>
      <img src="${n.img}" alt="${n.title}" onerror="this.style.display='none'">
      <p>${n.text}</p>`;
  }
  items.forEach((item, i) => item.addEventListener("click", () => show(i)));
  show(0);
}

// ===== КАРУСЕЛЬ =====
function initCarousel() {
  const track = document.getElementById("carTrack");
  if (!track) return;
  const slides = track.querySelectorAll(".carousel-slide");
  const dots = document.querySelectorAll(".dot");
  let cur = 0, timer;
  const go = i => {
    cur = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${cur * 100}%)`;
    dots.forEach((d, j) => d.classList.toggle("active", j === cur));
  };
  const play = () => { timer = setInterval(() => go(cur + 1), 5000); };
  document.getElementById("prevBtn")?.addEventListener("click", () => { clearInterval(timer); go(cur - 1); play(); });
  document.getElementById("nextBtn")?.addEventListener("click", () => { clearInterval(timer); go(cur + 1); play(); });
  dots.forEach((d, i) => d.addEventListener("click", () => { clearInterval(timer); go(i); play(); }));
  go(0); play();
}

// ===== КОНТАКТНА ФОРМА =====
function initContacts() {
  document.getElementById("cForm")?.addEventListener("submit", e => {
    e.preventDefault(); showToast("✉️ Повідомлення надіслано!"); e.target.reset();
  });
}

// ===== ПОШУК =====
function initSearch() {
  document.querySelectorAll(".search-input").forEach(inp => {
    inp.addEventListener("input", () => {
      const q = inp.value.toLowerCase();
      const grid = document.getElementById("grid");
      if (!grid) return;
      if (!q) { renderProducts(); return; }
      const res = products.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.full.toLowerCase().includes(q));
      grid.innerHTML = res.map(p => `
        <div class="card">
          <div class="card-img"><img src="${p.img}" alt="${p.name}" onerror="this.parentElement.innerHTML='<span style=font-size:2.5rem>📱</span>'"></div>
          <div class="card-body">
            <div class="card-name">${p.name}</div>
            <div class="card-desc">${p.desc}</div>
            <div class="card-footer">
              <div class="card-price">${fmt(p.price)}</div>
              <button class="btn-add" onclick="addToCart(${p.id})">+</button>
            </div>
          </div>
        </div>`).join("");
    });
  });
}

// ===== СТАРТ =====
document.addEventListener("DOMContentLoaded", () => {
  initNavbar(); initCart(); initAuth(); initAd(); initSubscribe();
  initFilters(); renderProducts(); initNews(); initCarousel(); initContacts(); initSearch();
});
