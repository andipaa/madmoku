"use strict";

/* ============================================================
   KONFIGURASI SUPABASE — isi dua baris ini setelah project dibuat.
   Ambil dari Supabase Dashboard > Project Settings > API:
   - SUPABASE_URL  : Project URL
   - SUPABASE_KEY  : publishable key (aman di browser, RLS yang menjaga)
   Selama kosong, web memakai data bawaan di bawah (fallback).
   ============================================================ */
const SUPABASE_URL = "https://hnlpnljnygitkdraemyh.supabase.co";
const SUPABASE_KEY = "sb_publishable_D9cYE6_2sT2EdZCADhfdyA_NK9nfR8s";

/* Data bawaan lengkap — dipakai bila field belum ada di database.
   Struktur content v2 per section; field lama (cookHours, heroText,
   waNumber, prices, heroPhoto) tetap dipertahankan sebagai cermin
   supaya data lama di DB tetap kompatibel. */
const DEFAULTS = {
  theme: "auto",
  badgeTexts: {},
  cookHours: 3,
  heroText: "Tape ketan hitam resep keluarga, dimasak berjam-jam sampai legit. Bungkus plastik bunder atau kertas warna-warni lonjong, tinggal pilih.",
  waNumber: "6287860919981",
  prices: [25000, 45000, 90000],
  heroPhoto: "assets/hero.webp",
  hero: {
    kicker: "MADUMONGSO · MADIUN",
    hoursWord: "jam",
    title1: "dimasak perlahan,",
    title2: "baru jadi",
    titleEm: "legit"
  },
  strip: { text: "LEGIT ★ MANIS ★ RESEP KELUARGA ★ DARI MADIUN ★ PLASTIK BUNDER / KERTAS WARNA-WARNI ★" },
  varian: {
    kicker: "VARIAN & HARGA",
    heading: "Mau ukuran berapa?",
    note: "Pilih ukuran dan kemasan, pesanan WhatsApp terisi otomatis.",
    packagingTitle: "Pilih kemasan",
    packagingOptions: ["Plastik (bunder)", "Kertas warna-warni (lonjong)"],
    items: [
      { name: "1/4 kg", price: 25000, desc: "Buat coba dulu", img: "assets/hero.webp" },
      { name: "1/2 kg", price: 45000, desc: "Buat keluarga", img: "assets/varian.webp" },
      { name: "1 kg", price: 90000, desc: "Buat oleh-oleh", img: "assets/hampers.webp" }
    ]
  },
  proses: {
    kicker: "DARI BAHAN HINGGA LEGIT",
    heading: "Perjalanan legitnya",
    steps: [
      { title: "Fermentasi", desc: "Ketan hitam pilihan jadi tape lewat fermentasi alami." },
      { title: "Masak perlahan", desc: "Santan dan gula, diaduk api kecil {jam} jam sampai mengental." },
      { title: "Batch kecil", desc: "Porsi kecil biar rasa tidak pernah meleset." },
      { title: "Kemas segar", desc: "Dibungkus plastik bunder atau kertas warna-warni lonjong, siap dimakan atau jadi hampers." }
    ],
    note: "Madumongso adalah tape ketan hitam fermentasi yang dimasak perlahan dengan santan dan gula sampai kental, legit, dan kenyal. Manis pas, aroma fermentasi khas, tanpa perisa."
  },
  galeri: {
    kicker: "DARI DAPUR KAMI",
    heading: "Lihat sendiri",
    items: [
      { img: "assets/masak.webp", caption: "Dimasak perlahan" },
      { img: "assets/bungkus.webp", caption: "Plastik bunder · kertas warna-warni lonjong" },
      { img: "assets/hero.webp", caption: "Siap disajikan" }
    ]
  },
  lokasi: {
    kicker: "KUNJUNGI KAMI",
    heading: "Lokasi & pengiriman",
    store: "Madu Mongso MADMOKU",
    address: "Jl. Dungus Manis No.2, Manisrejo, Kec. Taman, Kota Madiun 63181",
    hours: "Senin–Sabtu 09.00–17.00 · Minggu tutup",
    checks: ["Ambil langsung / COD area Madiun", "Kirim luar kota via ekspedisi"],
    mapsText: "Buka di Maps",
    mapsUrl: "https://maps.app.goo.gl/vgAbCWrQLn8mtTX98",
    ongkirText: "Tanya Ongkir",
    img: "assets/lokasi.webp"
  },
  faq: {
    kicker: "FAQ",
    heading: "Sering ditanyakan",
    items: [
      { q: "Tahan berapa lama?", a: "Umumnya beberapa hari di suhu ruang dalam wadah tertutup. Tanya via WA sesuai batch terbaru biar pasti." },
      { q: "Cara simpan yang benar?", a: "Wadah tertutup, hindari panas langsung. Sendok selalu kering dan bersih." },
      { q: "Bisa kirim luar kota?", a: "Bisa via ekspedisi. Kirim kecamatan dan kota tujuan ke WA untuk cek ongkir." },
      { q: "Bayar bagaimana?", a: "Transfer atau COD area Madiun. Pesanan diproses setelah konfirmasi." }
    ]
  },
  closing: {
    title: "Mau coba yang legit?",
    address: "Jl. Dungus Manis No.2, Manisrejo, Kota Madiun",
    mode: "color",
    color: "#33200d",
    img: ""
  },
  nav: { logo: "MADMOKU", menus: ["Proses", "Varian", "Galeri", "Lokasi", "FAQ"] },
  footer: { left: "MADMOKU · Madumongso legit dari Madiun", right: "© {tahun} Madmoku" }
};

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function rupiah(n) {
  return "Rp" + Number(n || 0).toLocaleString("id-ID");
}
function cleanWa(v) {
  const d = String(v || "").replace(/\D/g, "");
  return d.length >= 9 && d.length <= 15 ? d : DEFAULTS.waNumber;
}
function cleanPrice(v, fallback) {
  const n = Math.round(Number(v));
  return Number.isFinite(n) && n > 0 && n < 100000000 ? n : fallback;
}
function cleanImg(v, fallback) {
  const s = String(v || "");
  if (/["'\\\s]/.test(s) || /\.svg($|\?)/i.test(s)) return fallback;
  return /^(https:\/\/|assets\/)/.test(s) ? s : fallback;
}
function cleanText(v, fallback, max) {
  return typeof v === "string" && v.trim() ? v.slice(0, max || 300) : fallback;
}
function cleanUrl(v, fallback) {
  const s = String(v || "");
  return /^https:\/\//.test(s) ? s : fallback;
}
function cleanColor(v, fallback) {
  const s = String(v || "");
  return /^#[0-9a-fA-F]{6}$/.test(s) ? s : fallback;
}
function obj(v) { return (v && typeof v === "object" && !Array.isArray(v)) ? v : {}; }
function arr(v) { return Array.isArray(v) ? v : null; }


/* ============================================================
   TEMA — 12 tema + mode Otomatis jadwal Asia/Jakarta.
   Event di atas musim meteorologi, sama seperti portfolio.
   ============================================================ */
const THEMES = {
  "default":   { label: "Default",     icon: "",    glyph: "" },
  "natal":     { label: "Natal",       icon: "🎄 ", glyph: "❄" },
  "ramadan":   { label: "Ramadan",     icon: "☾ ",  glyph: "☾" },
  "lebaran":   { label: "Lebaran",     icon: "🌙 ", glyph: "◆" },
  "agustus":   { label: "17 Agustus",  icon: "🇮🇩 ", glyph: "★" },
  "adha":      { label: "Idul Adha",   icon: "🌙 ", glyph: "◆" },
  "valentine": { label: "Valentine",   icon: "💗 ", glyph: "♥" },
  "halloween": { label: "Halloween",   icon: "🎃 ", glyph: "🎃" },
  "winter":    { label: "Winter",      icon: "❄️ ", glyph: "❄" },
  "spring":    { label: "Spring",      icon: "🌸 ", glyph: "🌸" },
  "summer":    { label: "Summer",      icon: "☀️ ", glyph: "☀" },
  "autumn":    { label: "Autumn",      icon: "🍂 ", glyph: "🍂" }
};
function jakartaParts(date, calendar) {
  const parts = new Intl.DateTimeFormat("en-u-ca-" + calendar, {
    timeZone: "Asia/Jakarta", day: "numeric", month: "numeric"
  }).formatToParts(date);
  const out = {};
  parts.forEach(function (p) { out[p.type] = Number(p.value); });
  return out;
}
function scheduledTheme(date) {
  date = date || new Date();
  const g = jakartaParts(date, "gregory");
  const h = jakartaParts(date, "islamic");
  /* Event dulu */
  if (g.month === 12 && g.day >= 20 && g.day <= 26) return "natal";
  if (h.month === 10 && h.day >= 1 && h.day <= 3) return "lebaran";
  if (h.month === 9) return "ramadan";
  if (h.month === 12 && h.day >= 10 && h.day <= 13) return "adha";
  if (g.month === 2 && (g.day === 13 || g.day === 14)) return "valentine";
  if (g.month === 8 && g.day >= 10 && g.day <= 17) return "agustus";
  if (g.month === 10 && (g.day === 30 || g.day === 31)) return "halloween";
  /* Musim meteorologi */
  if (g.month === 12 || g.month <= 2) return "winter";
  if (g.month <= 5) return "spring";
  if (g.month <= 8) return "summer";
  return "autumn";
}
function effectiveTheme(setting) {
  return setting === "auto" || !THEMES[setting] ? scheduledTheme() : setting;
}
let appliedTheme = null;
function applyTheme(content) {
  const eff = effectiveTheme(content.theme);
  document.documentElement.setAttribute("data-theme", eff);
  document.title = THEMES[eff].icon + "MADMOKU — Madumongso Legit dari Madiun";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content",
    getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#f7ecd7");
  if (appliedTheme !== eff) {
    appliedTheme = eff;
    const box = document.getElementById("themeOrnaments");
    if (box) {
      box.innerHTML = "";
      const glyph = THEMES[eff].glyph;
      if (glyph && !reduceMotion) {
        for (let i = 0; i < 16; i++) {
          const s = document.createElement("span");
          s.textContent = glyph;
          s.style.left = ((i * 61) % 100) + "%";
          s.style.fontSize = (13 + (i % 4) * 5) + "px";
          s.style.animationDuration = (9 + (i % 5) * 2.4) + "s";
          s.style.animationDelay = (-(i * 1.37) % 12) + "s";
          s.style.setProperty("--sway", ((i % 2 ? 1 : -1) * (24 + (i % 3) * 18)) + "px");
          box.appendChild(s);
        }
      }
    }
  }
  return eff;
}

function normalize(raw) {
  const d = obj(raw);
  const D = DEFAULTS;
  const hours = Number(d.cookHours);
  const hero = obj(d.hero), strip = obj(d.strip), varian = obj(d.varian),
    proses = obj(d.proses), galeri = obj(d.galeri), lokasi = obj(d.lokasi),
    faq = obj(d.faq), closing = obj(d.closing), nav = obj(d.nav), footer = obj(d.footer);

  const legacyPrices = arr(d.prices) || [];
  const vItems = arr(varian.items) || [];
  const items = D.varian.items.map(function (def, i) {
    const it = obj(vItems[i]);
    return {
      name: cleanText(it.name, def.name, 40),
      price: cleanPrice(it.price != null ? it.price : legacyPrices[i], def.price),
      desc: cleanText(it.desc, def.desc, 120),
      img: cleanImg(it.img, def.img)
    };
  });

  const stepsRaw = arr(proses.steps);
  const steps = (stepsRaw && stepsRaw.length ? stepsRaw.slice(0, 10) : D.proses.steps).map(function (s, i) {
    const st = obj(s), def = D.proses.steps[i] || { title: "Langkah", desc: "" };
    return { title: cleanText(st.title, def.title, 80), desc: cleanText(st.desc, def.desc, 300) };
  });

  const galRaw = arr(galeri.items) || [];
  const galItems = D.galeri.items.map(function (def, i) {
    const g = obj(galRaw[i]);
    return { img: cleanImg(g.img, def.img), caption: cleanText(g.caption, def.caption, 80) };
  });

  const checksRaw = arr(lokasi.checks);
  const checks = (checksRaw && checksRaw.length ? checksRaw.slice(0, 8) : D.lokasi.checks)
    .map(function (c) { return cleanText(c, "", 120); }).filter(Boolean);

  const faqRaw = arr(faq.items);
  const faqItems = (faqRaw && faqRaw.length ? faqRaw.slice(0, 12) : D.faq.items).map(function (f, i) {
    const it = obj(f), def = D.faq.items[i] || { q: "Pertanyaan?", a: "" };
    return { q: cleanText(it.q, def.q, 160), a: cleanText(it.a, def.a, 600) };
  });

  const menusRaw = arr(nav.menus) || [];
  const badgeRaw = obj(d.badgeTexts);
  const badgeTexts = {};
  Object.keys(THEMES).forEach(function (k) {
    if (typeof badgeRaw[k] === "string" && badgeRaw[k].trim())
      badgeTexts[k] = badgeRaw[k].slice(0, 80);
  });
  return {
    theme: (d.theme === "auto" || THEMES[d.theme]) ? d.theme : "auto",
    badgeTexts: badgeTexts,
    cookHours: Number.isFinite(hours) && hours > 0 && hours <= 48 ? hours : D.cookHours,
    heroText: cleanText(d.heroText, D.heroText, 300),
    waNumber: cleanWa(d.waNumber),
    prices: items.map(function (i) { return i.price; }),
    heroPhoto: cleanImg(d.heroPhoto, D.heroPhoto),
    hero: {
      kicker: cleanText(hero.kicker, D.hero.kicker, 80),
      hoursWord: cleanText(hero.hoursWord, D.hero.hoursWord, 20),
      title1: cleanText(hero.title1, D.hero.title1, 80),
      title2: cleanText(hero.title2, D.hero.title2, 80),
      titleEm: cleanText(hero.titleEm, D.hero.titleEm, 40)
    },
    strip: { text: cleanText(strip.text, D.strip.text, 200) },
    varian: {
      kicker: cleanText(varian.kicker, D.varian.kicker, 80),
      heading: cleanText(varian.heading, D.varian.heading, 100),
      note: cleanText(varian.note, D.varian.note, 200),
      packagingTitle: cleanText(varian.packagingTitle, D.varian.packagingTitle, 60),
      packagingOptions: D.varian.packagingOptions.map(function (def, i) {
        return cleanText((arr(varian.packagingOptions) || [])[i], def, 60);
      }),
      items: items
    },
    proses: {
      kicker: cleanText(proses.kicker, D.proses.kicker, 80),
      heading: cleanText(proses.heading, D.proses.heading, 100),
      steps: steps,
      note: cleanText(proses.note, D.proses.note, 500)
    },
    galeri: {
      kicker: cleanText(galeri.kicker, D.galeri.kicker, 80),
      heading: cleanText(galeri.heading, D.galeri.heading, 100),
      items: galItems
    },
    lokasi: {
      kicker: cleanText(lokasi.kicker, D.lokasi.kicker, 80),
      heading: cleanText(lokasi.heading, D.lokasi.heading, 100),
      store: cleanText(lokasi.store, D.lokasi.store, 100),
      address: cleanText(lokasi.address, D.lokasi.address, 200),
      hours: cleanText(lokasi.hours, D.lokasi.hours, 120),
      checks: checks.length ? checks : D.lokasi.checks,
      mapsText: cleanText(lokasi.mapsText, D.lokasi.mapsText, 40),
      mapsUrl: cleanUrl(lokasi.mapsUrl, D.lokasi.mapsUrl),
      ongkirText: cleanText(lokasi.ongkirText, D.lokasi.ongkirText, 40),
      img: cleanImg(lokasi.img, D.lokasi.img)
    },
    faq: {
      kicker: cleanText(faq.kicker, D.faq.kicker, 80),
      heading: cleanText(faq.heading, D.faq.heading, 100),
      items: faqItems
    },
    closing: {
      title: cleanText(closing.title, D.closing.title, 100),
      address: cleanText(closing.address, D.closing.address, 200),
      mode: closing.mode === "image" ? "image" : "color",
      color: cleanColor(closing.color, D.closing.color),
      img: cleanImg(closing.img, "")
    },
    nav: {
      logo: cleanText(nav.logo, D.nav.logo, 40),
      menus: D.nav.menus.map(function (def, i) { return cleanText(menusRaw[i], def, 30); })
    },
    footer: {
      left: cleanText(footer.left, D.footer.left, 120),
      right: cleanText(footer.right, D.footer.right, 80)
    }
  };
}

let selected = 1;
let selectedPackaging = 0;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let currentHours = DEFAULTS.cookHours;
let hoursCounted = false;
let displayedPrice = null;
let priceAnim = null;

function animateValue(from, to, duration, onUpdate) {
  const start = performance.now();
  function frame(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    onUpdate(from + (to - from) * eased);
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function fmtHours(v) {
  return Number.isInteger(currentHours) ? String(Math.round(v)) : String(Math.round(v * 10) / 10);
}
function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function render(content, animatePrice) {
  const effTheme = applyTheme(content);
  currentHours = content.cookHours;
  const items = content.varian.items;
  if (selected >= items.length) selected = 0;

  /* Navbar & footer */
  setText("navLogo", content.nav.logo);
  document.querySelectorAll("[data-menu]").forEach(function (a) {
    a.textContent = content.nav.menus[Number(a.getAttribute("data-menu"))] || a.textContent;
  });
  setText("footerLeft", content.footer.left);
  setText("footerRight", content.footer.right.replace("{tahun}", new Date().getFullYear()));

  /* Hero */
  setText("heroKicker", content.badgeTexts[effTheme] || content.hero.kicker);
  document.getElementById("cookHours").textContent =
    (reduceMotion || hoursCounted) ? content.cookHours : "0";
  setText("heroHoursWord", " " + content.hero.hoursWord);
  setText("heroTitle1", content.hero.title1);
  setText("heroTitle2", content.hero.title2);
  setText("heroTitleEm", content.hero.titleEm);
  setText("heroText", content.heroText);
  document.getElementById("heroPhoto").src = content.heroPhoto;
  setText("stripText", content.strip.text);

  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = "https://wa.me/" + content.waNumber + "?text=" + encodeURIComponent(a.getAttribute("data-wa"));
  });
  const ld = document.getElementById("ldJson");
  if (ld) {
    try {
      const o = JSON.parse(ld.textContent);
      o.telephone = "+" + content.waNumber;
      ld.textContent = JSON.stringify(o);
    } catch (e) {}
  }

  /* Varian */
  setText("varianKicker", content.varian.kicker);
  setText("varianHeading", content.varian.heading);
  setText("varianNote", content.varian.note);
  setText("packagingTitle", content.varian.packagingTitle);
  if (selectedPackaging >= content.varian.packagingOptions.length) selectedPackaging = 0;
  const packOpts = document.getElementById("packOpts");
  packOpts.setAttribute("aria-label", content.varian.packagingTitle);
  packOpts.innerHTML = content.varian.packagingOptions.map(function (label, i) {
    return '<button type="button" class="pack-opt' + (i === selectedPackaging ? " on" : "") +
      '" role="radio" aria-checked="' + (i === selectedPackaging) + '" data-pack="' + i + '">' +
      esc(label) + "</button>";
  }).join("");
  packOpts.querySelectorAll(".pack-opt").forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectedPackaging = Number(btn.getAttribute("data-pack"));
      render(content, false);
    });
  });
  const opts = document.getElementById("sizeOpts");
  opts.innerHTML = items.map(function (s, i) {
    return '<button type="button" class="opt' + (i === selected ? " on" : "") + '" role="radio" aria-checked="' +
      (i === selected) + '" data-i="' + i + '">' +
      '<img src="' + esc(s.img) + '" alt="Madumongso ' + esc(s.name) + '" loading="lazy" />' +
      '<div class="w">' + esc(s.name) + '</div><div class="p">' + esc(rupiah(s.price)) + "</div>" +
      "<div>" + esc(s.desc) + "</div></button>";
  }).join("");
  opts.querySelectorAll(".opt").forEach(function (btn) {
    btn.addEventListener("click", function () {
      selected = Number(btn.getAttribute("data-i"));
      render(content, true);
    });
  });

  const targetPrice = items[selected].price;
  const totalEl = document.getElementById("totalText");
  const packLabel = content.varian.packagingOptions[selectedPackaging];
  const label = "Pilihanmu: " + items[selected].name + " · " + packLabel + " · ";
  if (priceAnim) cancelAnimationFrame(priceAnim);
  if (animatePrice && !reduceMotion && displayedPrice !== null && displayedPrice !== targetPrice) {
    const from = displayedPrice;
    const start = performance.now();
    const step = function (now) {
      const t = Math.min(1, (now - start) / 450);
      const eased = 1 - Math.pow(1 - t, 3);
      displayedPrice = Math.round(from + (targetPrice - from) * eased);
      totalEl.textContent = label + rupiah(displayedPrice);
      if (t < 1) priceAnim = requestAnimationFrame(step);
    };
    priceAnim = requestAnimationFrame(step);
  } else {
    displayedPrice = targetPrice;
    totalEl.textContent = label + rupiah(targetPrice);
  }
  document.getElementById("orderBtn").href =
    "https://wa.me/" + content.waNumber + "?text=" + encodeURIComponent(
      "Halo Madmoku, saya mau pesan madumongso " + items[selected].name +
      " kemasan " + packLabel.charAt(0).toLowerCase() + packLabel.slice(1) +
      ", " + rupiah(items[selected].price) + ". Apakah masih tersedia?");

  /* Proses */
  setText("prosesKicker", content.proses.kicker);
  setText("prosesHeading", content.proses.heading);
  const tl = document.getElementById("timeline");
  const prevState = Array.prototype.map.call(tl.querySelectorAll(".tl"), function (el) {
    return { in: el.classList.contains("in"), active: el.classList.contains("active") };
  });
  tl.querySelectorAll(".tl").forEach(function (el) { el.remove(); });
  content.proses.steps.forEach(function (s, i) {
    const div = document.createElement("div");
    div.className = "tl" + (reduceMotion ? " in active" :
      (prevState[i] && prevState[i].in ? " in" : "") +
      (prevState[i] && prevState[i].active ? " active" : ""));
    if (!div.classList.contains("in")) div.style.transitionDelay = (i * 90) + "ms";
    const b = document.createElement("b");
    b.textContent = String(i + 1).padStart(2, "0") + " · " + s.title;
    const p = document.createElement("p");
    p.textContent = s.desc.replace("{jam}", content.cookHours);
    div.appendChild(b); div.appendChild(p);
    tl.appendChild(div);
  });
  if (typeof window.__tlSetup === "function") window.__tlSetup();
  setText("prosesNote", content.proses.note);

  /* Galeri */
  setText("galeriKicker", content.galeri.kicker);
  setText("galeriHeading", content.galeri.heading);
  content.galeri.items.forEach(function (g, i) {
    const img = document.getElementById("galImg" + i);
    if (img) img.src = g.img;
    setText("galCap" + i, g.caption);
  });

  /* Lokasi */
  const L = content.lokasi;
  setText("lokasiKicker", L.kicker);
  setText("lokasiHeading", L.heading);
  setText("lokasiStore", L.store);
  setText("lokasiAddress", L.address);
  setText("lokasiHours", L.hours);
  const checksEl = document.getElementById("lokasiChecks");
  checksEl.innerHTML = "";
  L.checks.forEach(function (c) {
    const li = document.createElement("li");
    li.textContent = c;
    checksEl.appendChild(li);
  });
  const mapsBtn = document.getElementById("mapsBtn");
  mapsBtn.textContent = L.mapsText;
  mapsBtn.href = L.mapsUrl;
  setText("ongkirBtn", L.ongkirText);
  document.getElementById("lokasiImg").src = L.img;

  /* FAQ */
  setText("faqKicker", content.faq.kicker);
  setText("faqHeading", content.faq.heading);
  const faqGrid = document.getElementById("faqGrid");
  faqGrid.innerHTML = "";
  content.faq.items.forEach(function (f) {
    const det = document.createElement("details");
    const sum = document.createElement("summary");
    sum.textContent = f.q;
    const p = document.createElement("p");
    p.textContent = f.a;
    det.appendChild(sum); det.appendChild(p);
    faqGrid.appendChild(det);
  });

  /* Penutup */
  setText("closingTitle", content.closing.title);
  setText("closingAddress", content.closing.address);
  const closing = document.getElementById("closing");
  const closingBg = document.getElementById("closingBg");
  if (content.closing.mode === "image" && content.closing.img) {
    closing.classList.add("has-bg");
    closing.style.background = content.closing.color;
    closingBg.style.backgroundImage = "url(" + JSON.stringify(content.closing.img) + ")";
  } else {
    closing.classList.remove("has-bg");
    closing.style.background = content.closing.color;
    closingBg.style.backgroundImage = "";
  }
}

async function loadContent() {
  if (!SUPABASE_URL || !SUPABASE_KEY) return normalize(null);
  try {
    const res = await fetch(SUPABASE_URL + "/rest/v1/site_content?id=eq.1&select=content", {
      headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY }
    });
    if (!res.ok) return normalize(null);
    const rows = await res.json();
    return normalize(rows && rows[0] ? rows[0].content : null);
  } catch (e) {
    return normalize(null);
  }
}

var yearEl = document.getElementById("year"); if (yearEl) yearEl.textContent = new Date().getFullYear();
render(normalize(null));
loadContent().then(render);

if (reduceMotion || !("IntersectionObserver" in window)) {
  document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
} else {
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
}

/* ---------- Animasi interaktif ---------- */
// 1. Angka jam menghitung naik sekali saat hero terlihat
(function () {
  const el = document.getElementById("cookHours");
  if (reduceMotion) { hoursCounted = true; el.textContent = currentHours; return; }
  const start = function () {
    if (hoursCounted) return;
    hoursCounted = true;
    animateValue(0, currentHours, 1000, function (v) { el.textContent = fmtHours(v); });
  };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { start(); io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(el);
  } else { start(); }
})();

// 2. Foto hero miring halus mengikuti mouse (bukan layar sentuh)
(function () {
  if (reduceMotion) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const hero = document.querySelector(".hero");
  const photo = document.getElementById("heroPhoto");
  if (!hero || !photo) return;
  let raf = null;
  hero.addEventListener("mousemove", function (e) {
    if (raf) return;
    raf = requestAnimationFrame(function () {
      raf = null;
      const r = photo.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      const clamp = function (v) { return Math.max(-6, Math.min(6, v)); };
      photo.style.setProperty("--tilt-y", clamp(dx * 8) + "deg");
      photo.style.setProperty("--tilt-x", clamp(-dy * 8) + "deg");
    });
  });
  hero.addEventListener("mouseleave", function () {
    photo.style.setProperty("--tilt-x", "0deg");
    photo.style.setProperty("--tilt-y", "0deg");
  });
})();

// 3. Foto hero bisa di-drag, spring kembali saat dilepas
(function () {
  const wrap = document.querySelector(".hero-photo-wrap");
  const photo = document.getElementById("heroPhoto");
  const hero = document.querySelector(".hero");
  if (!wrap || !photo || !hero) return;
  let dragging = false, startX = 0, startY = 0, bounds = null;
  wrap.addEventListener("pointerdown", function (e) {
    if (e.button !== undefined && e.button !== 0) return;
    const r = wrap.getBoundingClientRect();
    const h = hero.getBoundingClientRect();
    const btn = hero.querySelector(".btn-wa, .cta, a[href*='wa.me']");
    const limitBottom = btn ? btn.getBoundingClientRect().top - 8 : h.bottom - 8;
    bounds = {
      minX: h.left + 8 - r.left, maxX: h.right - 8 - r.right,
      minY: h.top + 8 - r.top, maxY: limitBottom - r.bottom
    };
    if (bounds.maxX < bounds.minX) bounds.maxX = bounds.minX;
    if (bounds.maxY < bounds.minY) bounds.maxY = bounds.minY;
    dragging = true; startX = e.clientX; startY = e.clientY;
    wrap.classList.remove("springing");
    wrap.classList.add("dragging");
    try { wrap.setPointerCapture(e.pointerId); } catch (err) {}
    e.preventDefault();
  });
  wrap.addEventListener("pointermove", function (e) {
    if (!dragging || !bounds) return;
    const dx = Math.max(bounds.minX, Math.min(bounds.maxX, e.clientX - startX));
    const dy = Math.max(bounds.minY, Math.min(bounds.maxY, e.clientY - startY));
    photo.style.setProperty("--drag-x", dx + "px");
    photo.style.setProperty("--drag-y", dy + "px");
  });
  function release() {
    if (!dragging) return;
    dragging = false;
    wrap.classList.remove("dragging");
    wrap.classList.add("springing");
    photo.style.setProperty("--drag-x", "0px");
    photo.style.setProperty("--drag-y", "0px");
    setTimeout(function () { wrap.classList.remove("springing"); }, reduceMotion ? 300 : 800);
  }
  wrap.addEventListener("pointerup", release);
  wrap.addEventListener("pointercancel", release);
})();

// 4. Alur proses: garis terisi mengikuti scroll, langkah muncul
//    bergantian, titik menyala saat terlewati garis pengisi
(function () {
  const tl = document.getElementById("timeline");
  const fill = document.getElementById("timelineFill");
  if (!tl || !fill) return;
  let ticking = false;
  let io = null;
  function steps() { return tl.querySelectorAll(".tl"); }
  function update() {
    ticking = false;
    const r = tl.getBoundingClientRect();
    if (!r.height) return;
    const progress = Math.max(0, Math.min(1,
      (window.innerHeight * 0.75 - r.top) / r.height));
    fill.style.transform = "scaleY(" + progress + ")";
    const fillBottom = r.top + progress * r.height;
    steps().forEach(function (el) {
      const dotY = el.getBoundingClientRect().top + 29.5;
      const passed = dotY <= fillBottom + 1;
      el.classList.toggle("active", passed);
      if (passed) el.classList.add("in");
    });
  }
  window.__tlSetup = function () {
    if (io) io.disconnect();
    if (reduceMotion || !("IntersectionObserver" in window)) {
      tl.classList.remove("tl-anim");
      fill.style.transform = "scaleY(1)";
      steps().forEach(function (el) { el.classList.add("in", "active"); });
      return;
    }
    tl.classList.add("tl-anim");
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.35, rootMargin: "0px 0px -8% 0px" });
    steps().forEach(function (el) {
      if (!el.classList.contains("in")) io.observe(el);
    });
    update();
  };
  if (!reduceMotion) {
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
  }
  window.__tlSetup();
})();
