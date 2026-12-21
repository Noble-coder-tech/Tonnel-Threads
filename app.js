/* =========================================================
   TONNEL THREADS — BESPOKE MENSWEAR ATELIER
   PART 1 OF 2: Config, Data, Helpers, Init, Theme & Navigation
   SWAP YOUR REAL NUMBER & SOCIAL LINKS HERE 👇
========================================================= */
const CONFIG = {
  whatsappNumber: "2340000000000",
  instagramUrl: "https://instagram.com/your_username",
  facebookUrl: "https://facebook.com/your_page",
  brandName: "Tonnel Threads"
};

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80";

const VAULT_STYLES = [
  {
    id: "senator-royal",
    name: "Imperial Senator Set",
    cat: "senator",
    basePrice: 45000,
    img: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80",
    desc: "Structured tunic & tailored trousers built for clean posture."
  },
  {
    id: "agbada-grand",
    name: "Sovereign 3-Piece Agbada",
    cat: "agbada",
    basePrice: 95000,
    img: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=800&q=80",
    desc: "Commanding drape with precision chest stitching."
  },
  {
    id: "suit-exec",
    name: "Savile Two-Piece Suit",
    cat: "suit",
    basePrice: 120000,
    img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
    desc: "Boardroom silhouette with breathable lining and sharp lapels."
  },
  {
    id: "shirt-tailor",
    name: "Atelier Long-Sleeve Shirt",
    cat: "shirt",
    basePrice: 25000,
    img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
    desc: "Crisp tailoring for blazers, smart casual, or evening drip."
  }
];

const FABRICS = [
  {
    id: "cashmere-180",
    name: "Italian Cashmere 180s",
    addPrice: 15000,
    weight: "Medium",
    breath: "High",
    vibe: "Boardroom",
    img: "https://images.unsplash.com/photo-1558171813-4c088753af8f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "atiku-luxe",
    name: "Premium Atiku Cotton",
    addPrice: 8000,
    weight: "Light",
    breath: "Very High",
    vibe: "Owambe",
    img: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "wool-blend",
    name: "Merino Wool Blend",
    addPrice: 22000,
    weight: "Structured",
    breath: "Medium",
    vibe: "Suits",
    img: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "linen-gold",
    name: "Pure Irish Linen",
    addPrice: 12000,
    weight: "Light",
    breath: "Max",
    vibe: "Friday Drip",
    img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80"
  }
];

const INSPIRATIONS = [
  {
    title: "Crimson & Obsidian Groom",
    vibe: "wedding",
    img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    tip: "Imperial Senator in Cashmere 180s with hidden placket."
  },
  {
    title: "Boardroom Authority",
    vibe: "executive",
    img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
    tip: "Savile Two-Piece Suit in Merino Wool Blend."
  },
  {
    title: "Soft-Life Friday",
    vibe: "casual",
    img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
    tip: "Short-sleeve Atelier Shirt in Pure Irish Linen."
  },
  {
    title: "Royal Owambe Entrance",
    vibe: "traditional",
    img: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=800&q=80",
    tip: "Sovereign 3-Piece Agbada with royal chest stitch."
  }
];

/* ---------- Helpers ---------- */
const naira = (n) => "₦" + Number(n).toLocaleString("en-NG");
let bag = JSON.parse(localStorage.getItem("tt_bag") || "[]");
let measurements = JSON.parse(localStorage.getItem("tt_measurements") || "{}");

function showToast(text) {
  const wrap = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = text;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

const waUrl = (text) =>
  `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;

const measSummary = () => {
  const items = Object.entries(measurements).filter(([, v]) => v && v.trim());
  return items.length
    ? "Measurements:\n" + items.map(([k, v]) => `• ${k}: ${v}`).join("\n")
    : "Measurements: To be confirmed";
};

/* ---------- Init Links, Splash & Scroll ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

const defaultWa = waUrl(
  `Hello ${CONFIG.brandName}, I'd like to inquire about menswear.`
);
["link-whatsapp", "dock-wa"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.href = defaultWa;
});
["link-instagram", "dock-ig"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.href = CONFIG.instagramUrl;
});
["link-facebook", "dock-fb"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.href = CONFIG.facebookUrl;
});

window.addEventListener("load", () => {
  setTimeout(() => {
    const splash = document.getElementById("splash");
    if (splash) splash.classList.add("hide");
  }, 750);
});

window.addEventListener("scroll", () => {
  const d = document.documentElement;
  const pct = (d.scrollTop / (d.scrollHeight - d.clientHeight || 1)) * 100;
  document.getElementById("scroll-progress").style.width = `${pct}%`;
});

/* ---------- WAT Atelier Hours ---------- */
(() => {
  const hr = Number(
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      hour12: false,
      timeZone: "Africa/Lagos"
    }).format(new Date())
  );
  const open = hr >= 8 && hr < 19;
  document.getElementById("status-text").textContent = open
    ? "Atelier Open Now (WAT)"
    : "Closed — Taking Orders for Tomorrow";
  document.getElementById("status-dot").classList.toggle("closed", !open);
})();

/* ---------- Theme Toggle ---------- */
const themeBtn = document.getElementById("theme-toggle");
const initTheme = localStorage.getItem("tt_theme") || "light";
document.documentElement.setAttribute("data-theme", initTheme);
themeBtn.textContent = initTheme === "light" ? "🌙" : "☀️";

themeBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("tt_theme", next);
  themeBtn.textContent = next === "light" ? "🌙" : "☀️";
  showToast(`Switched to ${next} atelier mode`);
});

/* ---------- Tab Navigation ---------- */
function switchTab(tab) {
  document.querySelectorAll(".tab-section").forEach((s) => {
    s.classList.remove("active");
  });
  const target = document.getElementById(`tab-${tab}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tab);
  });
  document.getElementById("main-nav").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-tab], [data-goto]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    switchTab(el.dataset.tab || el.dataset.goto);
  });
});

document.getElementById("mobile-menu-btn").addEventListener("click", () => {
  document.getElementById("main-nav").classList.toggle("open");
});
/* =========================================================
   TONNEL THREADS — PART 2 OF 2
   3D Tilt, Lightbox, Configurator, Renders, Bag, Measurements & Contact
========================================================= */

/* ---------- 3D Tilt + Lightbox ---------- */
function attachCardEffects() {
  document.querySelectorAll(".item-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -8;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
      card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

const lbModal = document.getElementById("lightbox-modal");
window.openLightbox = (title, img, caption) => {
  document.getElementById("lb-title").textContent = title;
  document.getElementById("lb-img").src = img;
  document.getElementById("lb-caption").textContent = caption;
  lbModal.classList.add("open");
};

document.getElementById("lb-close").addEventListener("click", () => {
  lbModal.classList.remove("open");
});
lbModal.addEventListener("click", (e) => {
  if (e.target === lbModal) lbModal.classList.remove("open");
});

/* ---------- Bespoke Fit Configurator ---------- */
const cfgStyle = document.getElementById("cfg-style");
const cfgFabric = document.getElementById("cfg-fabric");
const cfgCollar = document.getElementById("cfg-collar");
const cfgEmb = document.getElementById("cfg-embroidery");
const cfgSleeve = document.getElementById("cfg-sleeve");
const cfgButton = document.getElementById("cfg-button");

cfgStyle.innerHTML = VAULT_STYLES.map(
  (s) => `<option value="${s.id}">${s.name} (${naira(s.basePrice)})</option>`
).join("");

cfgFabric.innerHTML = FABRICS.map(
  (f) => `<option value="${f.id}">${f.name} (+${naira(f.addPrice)})</option>`
).join("");

function buildQuote() {
  const s = VAULT_STYLES.find((x) => x.id === cfgStyle.value);
  const f = FABRICS.find((x) => x.id === cfgFabric.value);
  const collarAdd = Number(cfgCollar.selectedOptions[0].dataset.add || 0);
  const embAdd = Number(cfgEmb.selectedOptions[0].dataset.add || 0);

  return {
    title: `${s.name} — ${f.name}`,
    details: `${cfgCollar.value} • ${cfgEmb.value} • ${cfgSleeve.value} • ${cfgButton.value}`,
    price: s.basePrice + f.addPrice + collarAdd + embAdd
  };
}

function refreshQuote() {
  const q = buildQuote();
  document.getElementById("cfg-price").textContent = naira(q.price);
  document.getElementById("cfg-summary").textContent = q.details;
}

[cfgStyle, cfgFabric, cfgCollar, cfgEmb, cfgSleeve, cfgButton].forEach((el) => {
  el.addEventListener("change", refreshQuote);
});
refreshQuote();

document.getElementById("cfg-add-bag").addEventListener("click", () => {
  bag.push(buildQuote());
  saveBag();
  showToast("Added custom fit to Wardrobe Bag");
});

document.getElementById("cfg-whatsapp").addEventListener("click", () => {
  const q = buildQuote();
  const msg =
    `Hello ${CONFIG.brandName}!\n` +
    `Order: ${q.title}\n` +
    `Specs: ${q.details}\n` +
    `Estimate: ${naira(q.price)}\n\n` +
    `${measSummary()}`;
  window.open(waUrl(msg), "_blank");
});

/* ---------- Vault Grid Render ---------- */
function renderVault(filter = "all") {
  const list =
    filter === "all"
      ? VAULT_STYLES
      : VAULT_STYLES.filter((s) => s.cat === filter);

  document.getElementById("vault-grid").innerHTML = list
    .map(
      (s) => `
    <article class="item-card">
      <div class="item-img-wrap" onclick="openLightbox('${s.name}','${s.img}','${s.desc}')">
        <span class="item-badge">${s.cat}</span>
        <img src="${s.img}" alt="${s.name}" onerror="this.src='${FALLBACK_IMG}'" />
      </div>
      <div class="item-body">
        <h3>${s.name}</h3>
        <p class="muted">${s.desc}</p>
        <div class="item-price">From ${naira(s.basePrice)}</div>
        <button class="cta-secondary full" onclick="pickStyle('${s.id}')">Customize</button>
      </div>
    </article>`
    )
    .join("");
  attachCardEffects();
}

window.pickStyle = (id) => {
  cfgStyle.value = id;
  refreshQuote();
  document.getElementById("configurator").scrollIntoView({ behavior: "smooth" });
};

document.querySelectorAll("#vault-filters .filter-btn").forEach((b) => {
  b.addEventListener("click", () => {
    document
      .querySelectorAll("#vault-filters .filter-btn")
      .forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    renderVault(b.dataset.filter);
  });
});
renderVault();

/* ---------- Fabrics Grid Render ---------- */
document.getElementById("fabrics-grid").innerHTML = FABRICS.map(
  (f) => `
  <article class="item-card">
    <div class="item-img-wrap" onclick="openLightbox('${f.name}','${f.img}','Weight: ${f.weight} • Breathability: ${f.breath}')">
      <span class="item-badge">${f.vibe}</span>
      <img src="${f.img}" alt="${f.name}" onerror="this.src='${FALLBACK_IMG}'" />
    </div>
    <div class="item-body">
      <h3>${f.name}</h3>
      <div class="tag-row">
        <span class="tag">${f.weight}</span>
        <span class="tag">${f.breath} Breath</span>
      </div>
      <div class="item-price">+${naira(f.addPrice)}</div>
      <button class="cta-primary full" onclick="pickFabric('${f.id}')">Use in Vault</button>
    </div>
  </article>`
).join("");

window.pickFabric = (id) => {
  cfgFabric.value = id;
  refreshQuote();
  switchTab("vault");
};

/* ---------- Inspiration Grid Render ---------- */
function renderInspo(vibe = "all") {
  const list =
    vibe === "all"
      ? INSPIRATIONS
      : INSPIRATIONS.filter((i) => i.vibe === vibe);

  document.getElementById("inspo-grid").innerHTML = list
    .map(
      (i) => `
    <article class="item-card">
      <div class="item-img-wrap" onclick="openLightbox('${i.title}','${i.img}','${i.tip}')">
        <span class="item-badge">${i.vibe}</span>
        <img src="${i.img}" alt="${i.title}" onerror="this.src='${FALLBACK_IMG}'" />
      </div>
      <div class="item-body">
        <h3>${i.title}</h3>
        <p class="muted">${i.tip}</p>
      </div>
    </article>`
    )
    .join("");
  attachCardEffects();
}

document.querySelectorAll("#inspo-filters .filter-btn").forEach((b) => {
  b.addEventListener("click", () => {
    document
      .querySelectorAll("#inspo-filters .filter-btn")
      .forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    renderInspo(b.dataset.vibe);
  });
});
renderInspo();

/* ---------- Wardrobe Bag Drawer ---------- */
const bagModal = document.getElementById("bag-modal");

function saveBag() {
  localStorage.setItem("tt_bag", JSON.stringify(bag));
  document.getElementById("bag-count").textContent = bag.length;
  renderBag();
}

function renderBag() {
  const box = document.getElementById("bag-items");
  if (!bag.length) {
    box.innerHTML = `<p class="muted">Bag is empty. Customize a piece in the Vault.</p>`;
    document.getElementById("bag-total").textContent = naira(0);
    return;
  }

  box.innerHTML = bag
    .map(
      (item, i) => `
    <div class="bag-row">
      <div>
        <strong>${item.title}</strong>
        <div class="muted" style="font-size:.8rem">${item.details}</div>
        <div class="item-price">${naira(item.price)}</div>
      </div>
      <button class="icon-btn" onclick="removeBag(${i})">🗑️</button>
    </div>`
    )
    .join("");

  const totalVal = bag.reduce((s, x) => s + x.price, 0);
  document.getElementById("bag-total").textContent = naira(totalVal);
}

window.removeBag = (i) => {
  bag.splice(i, 1);
  saveBag();
};

document.getElementById("bag-open-btn").addEventListener("click", () => {
  renderBag();
  bagModal.classList.add("open");
});

document.getElementById("bag-close").addEventListener("click", () => {
  bagModal.classList.remove("open");
});

document.getElementById("bag-clear").addEventListener("click", () => {
  bag = [];
  saveBag();
  showToast("Bag cleared");
});

document.getElementById("bag-checkout").addEventListener("click", () => {
  if (!bag.length) return showToast("Your bag is empty");
  const lines = bag
    .map((x, i) => `${i + 1}. ${x.title} (${naira(x.price)}) — ${x.details}`)
    .join("\n");
  const total = naira(bag.reduce((s, x) => s + x.price, 0));
  const msg =
    `Hello ${CONFIG.brandName}! Wardrobe Bag Order:\n\n` +
    `${lines}\n\nTotal: ${total}\n\n${measSummary()}`;
  window.open(waUrl(msg), "_blank");
});
saveBag();

/* ---------- Smart Measurement Vault ---------- */
const mModal = document.getElementById("measure-modal");
const mFields = [
  "chest",
  "waist",
  "shoulder",
  "sleeve",
  "neck",
  "trouser",
  "thigh",
  "hip"
];

document.getElementById("measure-open-btn").addEventListener("click", () => {
  mFields.forEach((f) => {
    document.getElementById(`m-${f}`).value = measurements[f] || "";
  });
  mModal.classList.add("open");
});

document.getElementById("measure-close").addEventListener("click", () => {
  mModal.classList.remove("open");
});

document.getElementById("measure-clear").addEventListener("click", () => {
  measurements = {};
  localStorage.removeItem("tt_measurements");
  mFields.forEach((f) => {
    document.getElementById(`m-${f}`).value = "";
  });
  showToast("Measurements cleared");
});

document.getElementById("measure-form").addEventListener("submit", (e) => {
  e.preventDefault();
  mFields.forEach((f) => {
    measurements[f] = document.getElementById(`m-${f}`).value.trim();
  });
  localStorage.setItem("tt_measurements", JSON.stringify(measurements));
  mModal.classList.remove("open");
  showToast("Measurement profile saved");
});

/* ---------- Contact Form ---------- */
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const n = document.getElementById("inq-name").value;
  const ev = document.getElementById("inq-event").value;
  const msg = document.getElementById("inq-msg").value;
  window.open(
    waUrl(`Hello ${CONFIG.brandName}!\nName: ${n}\nOccasion: ${ev}\nMessage: ${msg}`),
    "_blank"
  );
});
