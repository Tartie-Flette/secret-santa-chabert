/* ==========================================================================
   CONFIGURATION — Les Bédoules Secret Santa
   Modifiez uniquement ces variables pour brancher votre Google Form et Sheet.
   ========================================================================== */

// 1. Lien CSV de votre Google Sheet (URL gviz générée par le script ou URL « Publier sur le web » CSV)
const GOOGLE_SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/14EpVgGrHnHkWYIxAeEtsh34umvs00vcto10DhuXLR0I/gviz/tq?tqx=out:csv&gid=389517730";

// 2. Lien de partage de votre Google Form pour que chacun modifie ses envies
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSfxDNEL1Zgg8xw_Yr2dtQN-_87Zhz-vXjxZhZdo6bDEt7PeGQ/viewform";

// Identifiants des questions du Google Form (fournis par le script google-apps-script/creer-formulaire.gs).
// Permettent d'ouvrir le formulaire déjà pré-rempli avec le prénom et la fiche actuelle.
const GOOGLE_FORM_ENTRIES = {
  "name": "entry.451154711",
  "anecdote": "entry.1112173896",
  "wishlist": "entry.1607472833",
  "sizes": "entry.1730052595",
  "allergies": "entry.2065658406"
};

// 3. Photos du carrousel plein écran (dossier images/carousel/). Ajoutez/retirez des lignes librement.
const CAROUSEL_PHOTOS = [
  "images/carousel/WhatsApp Image 2026-10-26 at 11.17.37.jpeg",
  "images/carousel/WhatsApp Image 2026-10-27 at 20.28.39.jpeg",
  "images/carousel/WhatsApp Image 2026-10-27 at 23.23.55.jpeg",
  "images/carousel/WhatsApp Image 2026-10-31 at 19.34.46.jpeg",
  "images/carousel/WhatsApp Image 2026-11-07 at 12.00.30.jpeg",
  "images/carousel/WhatsApp Image 2026-11-07 at 12.15.19.jpeg",
  "images/carousel/WhatsApp Image 2026-11-07 at 12.45.35.jpeg",
  "images/carousel/WhatsApp Image 2026-11-07 at 12.48.18.jpeg",
  "images/carousel/WhatsApp Image 2026-11-08 at 01.24.47.jpeg",
  "images/carousel/WhatsApp Image 2026-11-08 at 16.05.04.jpeg",
  "images/carousel/WhatsApp Image 2026-12-02 at 11.30.45.jpeg",
  "images/carousel/WhatsApp Image 2026-12-06 at 12.29.44.jpeg",
  "images/carousel/WhatsApp Image 2026-12-06 at 12.31.15.jpeg",
  "images/carousel/WhatsApp Image 2026-12-06 at 12.32.25.jpeg",
  "images/carousel/WhatsApp Image 2026-12-08 at 21.21.16.jpeg",
  "images/carousel/WhatsApp Image 2026-12-08 at 21.21.57 (1).jpeg",
  "images/carousel/WhatsApp Image 2026-12-08 at 21.21.57.jpeg",
  "images/carousel/WhatsApp Image 2026-12-08 at 21.23.13.jpeg"
];
const CAROUSEL_INTERVAL_MS = 1300;

// 4. Tirage au sort chiffré par code PIN (généré avec outils/generateur-tirage.html)
// Chaque personne ne peut déchiffrer que son propre destinataire avec son code secret.
const SECRET_DRAW = {
  "gabriel": {
    "s": "nbXIrnmQ3WQrGSAYe0V1EQ==",
    "c": "m0TyL5oVOQRe+5C2/WsI8RO7SeQ8VtiYTlDiLg==",
    "t": "ZnRW7D89hrkpJH5jXZEIIw=="
  },
  "gilles": {
    "s": "vtZrXRjVFTpntqRVrIQhLQ==",
    "c": "AVPllk//S3uEkCdOnVpW8NXGVs/4PRbUCYhWzw==",
    "t": "wkc0EncPor60gJ9F+IhCcA=="
  },
  "sandy": {
    "s": "l7iMSpaddl0VSvdsSxebug==",
    "c": "gJy7jxQ6ZLYvp38+xzxUPPuY/kbkDVgP2e1uaw==",
    "t": "XpARcKWJ90bSGJpDoxRKEw=="
  },
  "valerie": {
    "s": "wh60JVtlg/ZAgFtYsut1cw==",
    "c": "LlZl+g03sTteqkK+49ew/NXQnM1eL0JnFDulOw==",
    "t": "v1JZWzunuN18qKdWjutghA=="
  },
  "gilbert": {
    "s": "Y2a4DumU8DQmyH4o/E93Vw==",
    "c": "mA0pWEXZiNE+1cE/L+yxXdhpr6kcysTvVxM=",
    "t": "WdMWxPt1ZNf3reSj/kJ/ig=="
  },
  "laurent": {
    "s": "CrF2+gadVOvdT/pwKvkbfg==",
    "c": "wrf+E2hZNeeNNonXwneqc5eHTMHflR9ZnNXV",
    "t": "voY2avq7/p7BKTmx2A2p+A=="
  }
};

// 5. URL d'application Web Google Apps Script (optionnel) pour synchroniser le compteur « Cadeau acheté »
const GIFT_TRACKER_URL = "https://script.google.com/macros/s/AKfycbwNg6lF4S9fqn5_8uJf8OquFfkGv85s_MZ6sknGrjoeNDUjxuPgrYcTl3QZK_hMepCh/exec";

// Budget conseillé affiché en haut de la page (laissez "" pour masquer)
const GIFT_BUDGET = "entre 20 et 30 €";

// 6. Liste des participants et données d'exemple par défaut (fallback)
const MEMBERS = [
  {
    id: "gabriel",
    name: "Gabriel",
    role: "Fils",
    badge: "fils",
    photo: "images/icone/gabriel.jpg",
    anecdote:
      "Toujours prêt pour tester un nouveau café de spécialité, bricoler un projet de nuit ou lancer une partie de jeu de société beaucoup trop longue.",
    wishlist: [
      "Un paquet de café en grains torréfaction artisanale",
      "Un beau carnet à couverture rigide (format A5)",
      "Une paire de chaussettes originales et bien chaudes",
      "Un jeu de société coopératif ou un bon livre SF"
    ],
    sizes: "Pull / T-shirt : M · Pointure : 43",
    allergies: ""
  },
  {
    id: "gilles",
    name: "Gilles",
    role: "Fils aîné",
    badge: "fils-aine",
    photo: "images/icone/gilles.jpg",
    anecdote:
      "Le grand frère qui jure ne pas avoir besoin de liste… jusqu'au 23 décembre au soir. Amateur de bons moments, de cuisine et de sorties en plein air.",
    wishlist: [
      "Une bonne bouteille de vin rouge ou une bière artisanale locale",
      "Des accessoires de cuisine malins (thermomètre, pierre à pizza…)",
      "Un polo ou pull sobre en coton ou laine mérinos",
      "Des places de concert ou de spectacle"
    ],
    sizes: "Haut : L · Pointure : 44",
    allergies: ""
  },
  {
    id: "sandy",
    name: "Sandy",
    role: "Fille aînée",
    badge: "fille-aine",
    photo: "images/icone/sandy.jpg",
    anecdote:
      "Reine des soirées cocooning, des playlists de Noël lancées dès novembre et des petits détails qui font plaisir à toute la famille.",
    wishlist: [
      "Une bougie parfumée aux senteurs d'hiver (cèdre, ambre ou vanille)",
      "Un thé ou une infusion bio en coffret",
      "Un joli plaid tout doux pour le canapé",
      "Un roman feel-good ou un polar captivant"
    ],
    sizes: "Haut : S/M · Pointure : 38",
    allergies: "Éviter les parfums trop sucrés"
  },
  {
    id: "valerie",
    name: "Valérie",
    role: "Maman",
    badge: "maman",
    photo: "images/icone/valerie.jpg",
    anecdote:
      "Celle qui veille à ce que tout le monde ait repris deux fois du gratin avant même d'ouvrir les cadeaux. Imbattable pour dénicher des petites attentions.",
    wishlist: [
      "Un foulard ou une écharpe toute douce dans des tons chauds",
      "Une belle plante d'intérieur ou un cache-pot en céramique",
      "Des chocolats noirs fins ou des spécialités régionales",
      "Un album photo ou un cadre avec une photo de famille"
    ],
    sizes: "Haut : M · Pointure : 38",
    allergies: "Pas de chocolat au lait trop sucré"
  },
  {
    id: "gilbert",
    name: "Gilbert",
    role: "Papa",
    badge: "papa",
    photo: "images/icone/gilbert.jpg",
    anecdote:
      "Toujours le premier à vérifier que le feu crépite bien et que les outils sont bien rangés. Apprécie autant les belles balades que les plaisirs de la table.",
    wishlist: [
      "Une bonne bouteille à partager ou un coffret dégustation",
      "Un livre d'histoire, de voyage ou une biographie",
      "Une paire de gants chauds pour l'hiver",
      "Des spécialités salées du terroir (terrine, fromage affiné…)"
    ],
    sizes: "Haut : L · Pointure : 42",
    allergies: ""
  },
  {
    id: "laurent",
    name: "Laurent Castelbou",
    role: "Beau-frère",
    badge: "beau-frere",
    photo: "images/icone/laurent.jpg",
    anecdote:
      "Toujours partant pour un apéro convivial, une bonne blague au dîner ou un défi culinaire. Officiellement adopté par la team Chabert !",
    wishlist: [
      "Un coffret de bières artisanales ou un rhum arrangé",
      "Un ustensile barbecue / plancha ou épices du monde",
      "Un t-shirt graphique ou un bonnet stylé",
      "Un jeu d'ambiance rapide pour les soirées en famille"
    ],
    sizes: "Haut : L · Pointure : 43",
    allergies: ""
  }
];

/* ==========================================================================
   INITIALISATION & ÉTAT
   ========================================================================== */

const SHEET_CACHE_KEY = "secretSanta.sheetCache.v1";
const DRAW_UNLOCKED_KEY = "secretSanta.unlockedDraw.v1";
const GIFT_BOUGHT_KEY = "secretSanta.boughtMap.v1";

function cloneFallback() {
  return MEMBERS.map((m) => ({
    ...m,
    wishlist: [...m.wishlist],
    fromSheet: false
  }));
}

let currentMembers = cloneFallback();
let lastFocusedCard = null;
let openMemberId = null;
let isFetching = false;
let lastFetchAt = 0;
let hasCachedData = false;
let unlockedDraw = null;
let serverGiftStatuses = null;
let serverBoughtCount = null;

document.addEventListener("DOMContentLoaded", () => {
  initHeaderPills();
  setupFormButton();
  setupPickerEvents();
  setupGiftEditor();
  setupDrawModal();
  initSnow();
  initHeroCarousel();
  renderCards(currentMembers);
  setupModalEvents();
  updateGiftProgressUI();
  loadSheetData();
  loadGiftTrackerStatus();

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      if ((GOOGLE_SHEET_CSV_URL || "").trim() && Date.now() - lastFetchAt > 60000) {
        loadSheetData({ silent: true });
      }
      if ((GIFT_TRACKER_URL || "").trim()) {
        loadGiftTrackerStatus();
      }
    }
  });
});

/* ==========================================================================
   CARROUSEL HERO PLEIN ÉCRAN
   ========================================================================== */

function initHeroCarousel() {
  const hero = document.getElementById("hero");
  const slidesContainer = document.getElementById("hero-slides");
  const dotsContainer = document.getElementById("hero-dots");
  const prevBtn = document.getElementById("hero-prev");
  const nextBtn = document.getElementById("hero-next");
  if (!hero || !slidesContainer || !dotsContainer || !prevBtn || !nextBtn) return;

  const photos = Array.isArray(CAROUSEL_PHOTOS)
    ? CAROUSEL_PHOTOS.map((p) => String(p || "").trim()).filter(Boolean)
    : [];
  if (photos.length === 0) {
    hero.classList.add("hero--single");
    return;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const slideEls = [];
  const dotEls = [];
  const imgEls = [];

  function loadImage(img) {
    if (img && !img.getAttribute("src") && img.dataset.src) {
      img.src = img.dataset.src;
      delete img.dataset.src;
    }
  }

  photos.forEach((src, index) => {
    const slide = document.createElement("div");
    slide.className = "hero-slide";

    const img = document.createElement("img");
    img.className = "hero-img";
    img.alt = "";
    img.decoding = "async";
    img.onerror = () => {
      img.onerror = null;
      slide.classList.add("is-broken");
    };

    if (index === 0) {
      img.fetchPriority = "high";
      img.src = src;
    } else {
      img.dataset.src = src;
    }

    slide.appendChild(img);
    slidesContainer.appendChild(slide);
    slideEls.push(slide);
    imgEls.push(img);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "hero-dot";
    dot.setAttribute("aria-label", `Photo ${index + 1}`);
    dot.addEventListener("click", () => goTo(index));
    dotsContainer.appendChild(dot);
    dotEls.push(dot);
  });

  const loadRemaining = () => {
    imgEls.forEach((img) => loadImage(img));
  };
  if (document.readyState === "complete") {
    loadRemaining();
  } else {
    window.addEventListener("load", loadRemaining, { once: true });
  }

  let current = 0;
  let timerId = null;
  let touchResumeTimer = null;
  const pauseReasons = new Set();

  function setActive(index) {
    slideEls.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === index);
    });
    dotEls.forEach((dot, i) => {
      const active = i === index;
      dot.classList.toggle("is-active", active);
      if (active) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  }

  function clearTimer() {
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
  }

  function schedule() {
    clearTimer();
    if (photos.length <= 1 || reducedMotion || pauseReasons.size > 0 || document.hidden) {
      return;
    }
    timerId = setTimeout(() => {
      goTo(current + 1);
    }, CAROUSEL_INTERVAL_MS);
  }

  function goTo(index) {
    const nextIndex = ((index % photos.length) + photos.length) % photos.length;
    loadImage(imgEls[nextIndex]);
    loadImage(imgEls[(nextIndex + 1) % photos.length]);
    loadImage(imgEls[(nextIndex + 2) % photos.length]);
    current = nextIndex;
    setActive(current);
    schedule();
  }

  if (photos.length === 1) {
    hero.classList.add("hero--single");
    setActive(0);
    return;
  }

  loadImage(imgEls[1 % photos.length]);
  loadImage(imgEls[2 % photos.length]);

  prevBtn.addEventListener("click", () => goTo(current - 1));
  nextBtn.addEventListener("click", () => goTo(current + 1));

  hero.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse") return;
    pauseReasons.add("hover");
    clearTimer();
  });
  hero.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "mouse") return;
    pauseReasons.delete("hover");
    schedule();
  });

  let touchStartX = 0;
  let touchStartY = 0;

  function resumeAfterTouch() {
    if (touchResumeTimer !== null) {
      clearTimeout(touchResumeTimer);
    }
    touchResumeTimer = setTimeout(() => {
      pauseReasons.delete("touch");
      touchResumeTimer = null;
      schedule();
    }, 1800);
  }

  hero.addEventListener(
    "touchstart",
    (event) => {
      if (touchResumeTimer !== null) {
        clearTimeout(touchResumeTimer);
        touchResumeTimer = null;
      }
      pauseReasons.add("touch");
      clearTimer();

      if (event.touches && event.touches.length > 0) {
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
      }
    },
    { passive: true }
  );

  hero.addEventListener(
    "touchend",
    (event) => {
      if (event.changedTouches && event.changedTouches.length > 0) {
        const dx = event.changedTouches[0].clientX - touchStartX;
        const dy = event.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
          if (dx < 0) {
            goTo(current + 1);
          } else {
            goTo(current - 1);
          }
        }
      }

      resumeAfterTouch();
    },
    { passive: true }
  );

  hero.addEventListener("touchcancel", resumeAfterTouch, { passive: true });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearTimer();
    } else {
      schedule();
    }
  });

  document.addEventListener("keydown", (event) => {
    const modal = document.getElementById("modal");
    const picker = document.getElementById("picker");
    const drawModal = document.getElementById("draw-modal");
    if (
      (modal && !modal.hidden) ||
      (picker && !picker.hidden) ||
      (drawModal && !drawModal.hidden)
    ) {
      return;
    }
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    if (event.key === "ArrowLeft") {
      goTo(current - 1);
    } else if (event.key === "ArrowRight") {
      goTo(current + 1);
    }
  });

  setActive(0);
  schedule();
}

/* ==========================================================================
   CHIFFREMENT / DÉCHIFFREMENT PAR CODE PIN (SHA-256)
   ========================================================================== */

const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
]);

function sha256Bytes(bytes) {
  const len = bytes.length;
  const bitLen = len * 8;
  const paddedLen = Math.ceil((len + 9) / 64) * 64;
  const buf = new Uint8Array(paddedLen);
  buf.set(bytes);
  buf[len] = 0x80;

  const view = new DataView(buf.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const w = new Uint32Array(64);

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 =
        ((w[i - 15] >>> 7) | (w[i - 15] << 25)) ^
        ((w[i - 15] >>> 18) | (w[i - 15] << 14)) ^
        (w[i - 15] >>> 3);
      const s1 =
        ((w[i - 2] >>> 17) | (w[i - 2] << 15)) ^
        ((w[i - 2] >>> 19) | (w[i - 2] << 13)) ^
        (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i++) {
      const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  const out = new Uint8Array(32);
  const outView = new DataView(out.buffer);
  outView.setUint32(0, h0, false);
  outView.setUint32(4, h1, false);
  outView.setUint32(8, h2, false);
  outView.setUint32(12, h3, false);
  outView.setUint32(16, h4, false);
  outView.setUint32(20, h5, false);
  outView.setUint32(24, h6, false);
  outView.setUint32(28, h7, false);
  return out;
}

function concatBytes(...arrays) {
  const total = arrays.reduce((sum, arr) => sum + arr.length, 0);
  const out = new Uint8Array(total);
  let pos = 0;
  arrays.forEach((arr) => {
    out.set(arr, pos);
    pos += arr.length;
  });
  return out;
}

function base64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function bytesToHex(bytes) {
  let hex = "";
  for (let i = 0; i < bytes.length; i++) {
    hex += bytes[i].toString(16).padStart(2, "0");
  }
  return hex;
}

function deriveDrawKey(pin, memberId, saltBytes) {
  const encoder = new TextEncoder();
  let h = sha256Bytes(
    encoder.encode(`${memberId}:${String(pin || "").trim()}:${bytesToHex(saltBytes)}`)
  );
  for (let i = 0; i < 15000; i++) {
    h = sha256Bytes(h);
  }
  return h;
}

function decryptDrawEntry(entry, memberId, pin) {
  if (!entry || !entry.s || !entry.c || !entry.t) return null;
  try {
    const encoder = new TextEncoder();
    const salt = base64ToBytes(entry.s);
    const cipher = base64ToBytes(entry.c);
    const tag = base64ToBytes(entry.t);

    const key = deriveDrawKey(pin, memberId, salt);
    const encKey = sha256Bytes(concatBytes(key, encoder.encode("enc")));
    const macKey = sha256Bytes(concatBytes(key, encoder.encode("mac")));

    const expectedTag = sha256Bytes(concatBytes(macKey, salt, cipher)).slice(0, 16);
    if (expectedTag.length !== tag.length) return null;
    let diff = 0;
    for (let i = 0; i < tag.length; i++) {
      diff |= expectedTag[i] ^ tag[i];
    }
    if (diff !== 0) return null;

    const plain = new Uint8Array(cipher.length);
    for (let offset = 0; offset < cipher.length; offset += 32) {
      const blockIndex = Math.floor(offset / 32);
      const mask = sha256Bytes(concatBytes(encKey, new Uint8Array([blockIndex])));
      const end = Math.min(32, cipher.length - offset);
      for (let j = 0; j < end; j++) {
        plain[offset + j] = cipher[offset + j] ^ mask[j];
      }
    }

    const decoded = new TextDecoder("utf-8", { fatal: true }).decode(plain);
    const payload = JSON.parse(decoded);
    return payload && payload.targetId ? String(payload.targetId) : null;
  } catch (e) {
    return null;
  }
}

/* ==========================================================================
   MODALE TIRAGE SECRET & SUIVI « CADEAU ACHETÉ »
   ========================================================================== */

function readLocalJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed || fallback;
  } catch (e) {
    return fallback;
  }
}

function writeLocalJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // Stockage local indisponible
  }
}

function getLocalBoughtMap() {
  const map = readLocalJson(GIFT_BOUGHT_KEY, {});
  return typeof map === "object" && map !== null ? map : {};
}

function isGiftBoughtFor(giverId) {
  if (serverGiftStatuses && typeof serverGiftStatuses[giverId] === "boolean") {
    return serverGiftStatuses[giverId];
  }
  const localMap = getLocalBoughtMap();
  return Boolean(localMap[giverId]);
}

function updateGiftProgressUI() {
  const total = MEMBERS.length;
  let boughtCount = 0;

  if (typeof serverBoughtCount === "number" && Number.isFinite(serverBoughtCount)) {
    boughtCount = Math.max(0, Math.min(total, serverBoughtCount));
  } else {
    const localMap = getLocalBoughtMap();
    boughtCount = MEMBERS.filter((m) => Boolean(localMap[m.id])).length;
  }

  const countEl = document.getElementById("gift-progress-count");
  const fillEl = document.getElementById("gift-progress-fill");
  const trackEl = document.getElementById("gift-progress-track");
  const noteEl = document.getElementById("gift-progress-note");

  if (countEl) {
    countEl.textContent = `${boughtCount} / ${total} acheté${boughtCount > 1 ? "s" : ""}`;
  }
  if (fillEl) {
    const pct = total > 0 ? Math.round((boughtCount / total) * 100) : 0;
    fillEl.style.width = `${pct}%`;
  }
  if (trackEl) {
    trackEl.setAttribute("aria-valuemax", String(total));
    trackEl.setAttribute("aria-valuenow", String(boughtCount));
  }
  if (noteEl) {
    if ((GIFT_TRACKER_URL || "").trim()) {
      noteEl.textContent =
        boughtCount === total
          ? "🎄 Bravo ! Tout le monde est prêt pour le réveillon !"
          : "Compteur anonyme synchronisé en direct avec toute la famille.";
    } else {
      noteEl.textContent =
        "Coche « Cadeau acheté » dans ton tirage secret pour garder ton pense-bête sur cet appareil.";
    }
  }
}

async function loadGiftTrackerStatus() {
  const url = (GIFT_TRACKER_URL || "").trim();
  if (!url) return;

  try {
    const sep = url.includes("?") ? "&" : "?";
    const response = await fetch(`${url}${sep}action=status&t=${Date.now()}`, {
      cache: "no-store"
    });
    if (!response.ok) return;
    const data = await response.json();
    if (data && typeof data.boughtCount === "number") {
      serverBoughtCount = data.boughtCount;
      if (data.statuses && typeof data.statuses === "object") {
        serverGiftStatuses = data.statuses;
      }
      updateGiftProgressUI();
      if (unlockedDraw) {
        syncDrawResultCheckbox();
      }
    }
  } catch (e) {
    // Silencieux : garde l'état local si hors ligne
  }
}

async function saveGiftBoughtStatus(giverId, bought) {
  const localMap = getLocalBoughtMap();
  localMap[giverId] = Boolean(bought);
  writeLocalJson(GIFT_BOUGHT_KEY, localMap);

  if (serverGiftStatuses && typeof serverGiftStatuses === "object") {
    serverGiftStatuses[giverId] = Boolean(bought);
    serverBoughtCount = MEMBERS.filter((m) => Boolean(serverGiftStatuses[m.id])).length;
  }
  updateGiftProgressUI();

  const hintEl = document.getElementById("draw-sync-hint");
  const url = (GIFT_TRACKER_URL || "").trim();
  if (!url) {
    if (hintEl) {
      hintEl.textContent = "Enregistré sur cet appareil.";
    }
    return;
  }

  if (hintEl) hintEl.textContent = "Enregistrement en cours…";
  try {
    const sep = url.includes("?") ? "&" : "?";
    const response = await fetch(
      `${url}${sep}action=set&giver=${encodeURIComponent(giverId)}&bought=${bought ? "1" : "0"}&t=${Date.now()}`,
      { cache: "no-store" }
    );
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (data && typeof data.boughtCount === "number") {
      serverBoughtCount = data.boughtCount;
      if (data.statuses && typeof data.statuses === "object") {
        serverGiftStatuses = data.statuses;
      }
      updateGiftProgressUI();
    }
    if (hintEl) hintEl.textContent = "Synchronisé avec toute la famille ✅";
  } catch (e) {
    if (hintEl) {
      hintEl.textContent = "Enregistré localement (synchronisation indisponible pour le moment).";
    }
  }
}

function updateDrawButtonLabel() {
  const btn = document.getElementById("draw-btn");
  if (!btn) return;
  if (unlockedDraw && unlockedDraw.giverId) {
    const giver = currentMembers.find((m) => m.id === unlockedDraw.giverId);
    btn.textContent = giver ? `🎁 Mon tirage (${giver.name})` : "🎁 Mon tirage secret";
  } else {
    btn.textContent = "🔐 Découvrir mon tirage";
  }
}

function syncDrawResultCheckbox() {
  const checkbox = document.getElementById("draw-bought-checkbox");
  const textEl = document.getElementById("draw-bought-text");
  if (!checkbox || !unlockedDraw) return;

  const isBought = isGiftBoughtFor(unlockedDraw.giverId);
  checkbox.checked = isBought;
  if (textEl) {
    textEl.textContent = isBought
      ? "Cadeau acheté ! 🎁✅"
      : "Je n'ai pas encore acheté le cadeau";
  }
}

function renderDrawResult() {
  if (!unlockedDraw) return;
  const unlockView = document.getElementById("draw-unlock-view");
  const resultView = document.getElementById("draw-result-view");
  const giverLabel = document.getElementById("draw-giver-label");
  const photoEl = document.getElementById("draw-target-photo");
  const nameEl = document.getElementById("draw-target-name");
  const badgeEl = document.getElementById("draw-target-badge");

  const giver = currentMembers.find((m) => m.id === unlockedDraw.giverId);
  const target = currentMembers.find((m) => m.id === unlockedDraw.targetId);
  if (!giver || !target) return;

  if (giverLabel) giverLabel.textContent = giver.name;
  if (photoEl) applyAvatarSource(photoEl, target.photo, target.name);
  if (nameEl) nameEl.textContent = target.name;
  if (badgeEl) {
    badgeEl.className = `badge badge-${target.badge}`;
    badgeEl.textContent = target.role;
  }

  syncDrawResultCheckbox();

  if (unlockView) unlockView.hidden = true;
  if (resultView) resultView.hidden = false;
}

function showDrawUnlockView() {
  const unlockView = document.getElementById("draw-unlock-view");
  const resultView = document.getElementById("draw-result-view");
  const errorEl = document.getElementById("draw-error");
  const pinInput = document.getElementById("draw-pin");

  if (errorEl) errorEl.hidden = true;
  if (pinInput) pinInput.value = "";
  if (resultView) resultView.hidden = true;
  if (unlockView) unlockView.hidden = false;
}

function setupDrawModal() {
  const drawBtn = document.getElementById("draw-btn");
  const drawModal = document.getElementById("draw-modal");
  const closeBtn = document.getElementById("draw-close");
  const giverSelect = document.getElementById("draw-giver");
  const form = document.getElementById("draw-form");
  const pinInput = document.getElementById("draw-pin");
  const pinToggle = document.getElementById("draw-pin-toggle");
  const rememberCheck = document.getElementById("draw-remember");
  const errorEl = document.getElementById("draw-error");
  const unavailableEl = document.getElementById("draw-unavailable");
  const seeWishlistBtn = document.getElementById("draw-see-wishlist");
  const boughtCheckbox = document.getElementById("draw-bought-checkbox");
  const lockBtn = document.getElementById("draw-lock-btn");

  if (!drawBtn || !drawModal) return;

  if (giverSelect) {
    giverSelect.innerHTML = "";
    MEMBERS.forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m.id;
      opt.textContent = `${m.name} (${m.role})`;
      giverSelect.appendChild(opt);
    });
  }

  const hasDraw =
    SECRET_DRAW && typeof SECRET_DRAW === "object" && Object.keys(SECRET_DRAW).length > 0;
  if (!hasDraw && unavailableEl && form) {
    unavailableEl.hidden = false;
    form.hidden = true;
  }

  const saved = readLocalJson(DRAW_UNLOCKED_KEY, null);
  if (
    saved &&
    saved.giverId &&
    saved.targetId &&
    MEMBERS.some((m) => m.id === saved.giverId) &&
    MEMBERS.some((m) => m.id === saved.targetId)
  ) {
    unlockedDraw = saved;
    updateDrawButtonLabel();
  }

  drawBtn.addEventListener("click", openDrawModal);
  if (closeBtn) closeBtn.addEventListener("click", closeDrawModal);
  drawModal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close-draw")) {
      closeDrawModal();
    }
  });

  if (pinToggle && pinInput) {
    pinToggle.addEventListener("click", () => {
      const isPassword = pinInput.type === "password";
      pinInput.type = isPassword ? "text" : "password";
      pinInput.focus();
    });
  }

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!errorEl || !giverSelect || !pinInput) return;

      errorEl.hidden = true;
      const giverId = giverSelect.value;
      const pin = pinInput.value.trim();

      if (!pin) {
        errorEl.textContent = "Entre ton code secret pour débloquer ton tirage.";
        errorEl.hidden = false;
        pinInput.focus();
        return;
      }

      const targetId = decryptDrawEntry(SECRET_DRAW[giverId], giverId, pin);
      if (!targetId || !MEMBERS.some((m) => m.id === targetId)) {
        errorEl.textContent = "Code secret incorrect pour ce prénom. Vérifie ton message WhatsApp !";
        errorEl.hidden = false;
        pinInput.select();
        return;
      }

      unlockedDraw = { giverId, targetId };
      if (rememberCheck && rememberCheck.checked) {
        writeLocalJson(DRAW_UNLOCKED_KEY, unlockedDraw);
      } else {
        try {
          localStorage.removeItem(DRAW_UNLOCKED_KEY);
        } catch (e) {}
      }

      updateDrawButtonLabel();
      renderCards(currentMembers);
      renderDrawResult();
    });
  }

  if (seeWishlistBtn) {
    seeWishlistBtn.addEventListener("click", () => {
      if (!unlockedDraw) return;
      const target = currentMembers.find((m) => m.id === unlockedDraw.targetId);
      closeDrawModal();
      if (target) {
        openModal(target, drawBtn);
      }
    });
  }

  if (boughtCheckbox) {
    boughtCheckbox.addEventListener("change", () => {
      if (!unlockedDraw) return;
      const checked = boughtCheckbox.checked;
      const textEl = document.getElementById("draw-bought-text");
      if (textEl) {
        textEl.textContent = checked
          ? "Cadeau acheté ! 🎁✅"
          : "Je n'ai pas encore acheté le cadeau";
      }
      if (checked) {
        launchConfettiBurst();
      }
      saveGiftBoughtStatus(unlockedDraw.giverId, checked);
    });
  }

  if (lockBtn) {
    lockBtn.addEventListener("click", () => {
      unlockedDraw = null;
      try {
        localStorage.removeItem(DRAW_UNLOCKED_KEY);
      } catch (e) {}
      updateDrawButtonLabel();
      renderCards(currentMembers);
      showDrawUnlockView();
      if (pinInput) pinInput.focus();
    });
  }
}

function openDrawModal() {
  const drawModal = document.getElementById("draw-modal");
  if (!drawModal) return;

  if (unlockedDraw) {
    renderDrawResult();
  } else {
    showDrawUnlockView();
  }

  drawModal.hidden = false;
  document.body.classList.add("modal-open");

  if (unlockedDraw) {
    const btn = document.getElementById("draw-see-wishlist");
    if (btn) btn.focus();
  } else {
    const pinInput = document.getElementById("draw-pin");
    const closeBtn = document.getElementById("draw-close");
    if (pinInput && !pinInput.closest("form").hidden) {
      pinInput.focus();
    } else if (closeBtn) {
      closeBtn.focus();
    }
  }
}

function closeDrawModal() {
  const drawModal = document.getElementById("draw-modal");
  if (!drawModal || drawModal.hidden) return;

  drawModal.hidden = true;
  const modal = document.getElementById("modal");
  const picker = document.getElementById("picker");
  if ((!modal || modal.hidden) && (!picker || picker.hidden)) {
    document.body.classList.remove("modal-open");
  }

  const drawBtn = document.getElementById("draw-btn");
  if (drawBtn) drawBtn.focus();
}

/* ==========================================================================
   COMPTE À REBOURS NOËL, BUDGET & CONFETTIS
   ========================================================================== */

function initHeaderPills() {
  const countdownEl = document.getElementById("countdown-pill");
  if (countdownEl) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let christmas = new Date(now.getFullYear(), 11, 25);
    if (today > christmas) {
      christmas = new Date(now.getFullYear() + 1, 11, 25);
    }
    const diffDays = Math.round((christmas - today) / 86400000);
    if (diffDays === 0) {
      countdownEl.textContent = "🎅 Joyeux Noël !";
    } else if (diffDays === 1) {
      countdownEl.textContent = "🎄 C'est le réveillon ce soir !";
    } else {
      countdownEl.textContent = `⏳ J-${diffDays} avant Noël !`;
    }
  }

  const budgetEl = document.getElementById("budget-pill");
  const budget = (GIFT_BUDGET || "").trim();
  if (budgetEl && budget) {
    budgetEl.textContent = `💰 Budget conseillé : ${budget}`;
    budgetEl.hidden = false;
  }
}

function launchConfettiBurst() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const layer = document.createElement("div");
  layer.className = "confetti-layer";
  layer.setAttribute("aria-hidden", "true");

  const colors = ["#f3d27a", "#d4af37", "#fbf6ea", "#ff4d63", "#2ea86f"];
  for (let i = 0; i < 36; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.setProperty("--dur", `${(1.3 + Math.random() * 0.8).toFixed(2)}s`);
    piece.style.setProperty("--drift", `${Math.round((Math.random() - 0.5) * 160)}px`);
    piece.style.setProperty("--rot", `${Math.round(360 + Math.random() * 540)}deg`);
    layer.appendChild(piece);
  }

  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 2300);
}

/* ==========================================================================
   BOUTON GOOGLE FORM & SÉLECTEUR « QUI ES-TU ? »
   ========================================================================== */

function setupFormButton() {
  const btn = document.getElementById("form-btn");
  if (!btn) return;

  const url = (GOOGLE_FORM_URL || "").trim();
  if (url) {
    btn.href = url;
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      openPicker();
    });
  } else {
    btn.href = "#";
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Le lien du formulaire n'est pas encore configuré.");
    });
  }
}

function buildFormUrl(member, { wishlist, sizes, anecdote, allergies }) {
  const rawUrl = (GOOGLE_FORM_URL || "").trim();
  const base = rawUrl.split("?")[0];
  if (!GOOGLE_FORM_ENTRIES || !GOOGLE_FORM_ENTRIES.name || !/\/viewform$/.test(base)) {
    return rawUrl;
  }

  const params = new URLSearchParams({ usp: "pp_url" });
  params.set(GOOGLE_FORM_ENTRIES.name, member.name);

  const answers = {
    wishlist: wishlist.join("\n"),
    sizes,
    anecdote: anecdote !== undefined ? anecdote : member.anecdote,
    allergies: allergies !== undefined ? allergies : member.allergies
  };
  for (const [field, answer] of Object.entries(answers)) {
    const entry = GOOGLE_FORM_ENTRIES[field];
    if (entry && answer) params.set(entry, answer);
  }

  return `${base}?${params.toString()}`;
}

function setupPickerEvents() {
  const picker = document.getElementById("picker");
  const closeBtn = document.getElementById("picker-close");
  if (!picker || !closeBtn) return;

  closeBtn.addEventListener("click", closePicker);
  picker.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close-picker")) {
      closePicker();
    }
  });
}

function openPicker() {
  const picker = document.getElementById("picker");
  const list = document.getElementById("picker-list");
  if (!picker || !list) return;

  list.innerHTML = "";
  currentMembers.forEach((member) => {
    const button = document.createElement("button");
    button.className = "picker-item";
    button.type = "button";

    const img = document.createElement("img");
    img.className = "avatar";
    applyAvatarSource(img, member.photo, member.name);

    const nameSpan = document.createElement("span");
    nameSpan.textContent = member.name;

    button.append(img, nameSpan);
    button.addEventListener("click", () => {
      closePicker();
      openGiftEditor(member);
    });
    list.appendChild(button);
  });

  picker.hidden = false;
  document.body.classList.add("modal-open");

  const firstItem = list.querySelector(".picker-item");
  if (firstItem) {
    firstItem.focus();
  } else {
    const closeBtn = document.getElementById("picker-close");
    if (closeBtn) closeBtn.focus();
  }
}

function closePicker() {
  const picker = document.getElementById("picker");
  if (!picker || picker.hidden) return;

  picker.hidden = true;
  const modal = document.getElementById("modal");
  const drawModal = document.getElementById("draw-modal");
  if ((!modal || modal.hidden) && (!drawModal || drawModal.hidden)) {
    document.body.classList.remove("modal-open");
  }

  const formBtn = document.getElementById("form-btn");
  if (formBtn) formBtn.focus();
}

const GIFT_OPTIONS = [
  ["livres", "Livres"],
  ["musique", "Musique & audio"],
  ["jeux", "Jeux de société"],
  ["gourmandises", "Gourmandises"],
  ["vetements", "Vêtements & accessoires"],
  ["bien-etre", "Bien-être"],
  ["sorties", "Sorties & spectacles"],
  ["sport", "Sport & loisirs"],
  ["surprise", "Surprise"]
];
const GIFT_LIMIT = 3;
const EMPTY_WISHLIST = "Pas d’envie particulière";
const EMPTY_SIZES = "Non renseignées";
const CLOTHING_SIZES = [
  {
    label: "T-shirt",
    aliases: ["T-shirt", "Tee-shirt", "Haut", "Pull / T-shirt"],
    values: ["XXS", "XS", "S", "S/M", "M", "M/L", "L", "L/XL", "XL", "XXL", "3XL", "4XL"]
  },
  {
    label: "Pantalon",
    aliases: ["Pantalon"],
    values: Array.from({ length: 15 }, (_, index) => String(32 + index * 2))
  },
  {
    label: "Chaussettes",
    aliases: ["Chaussettes"],
    values: ["31–34", "35–38", "39–42", "43–46", "47–50"]
  }
];

function giftImage(slug) {
  const image = document.createElement("img");
  image.src = `images/cadeaux/${slug}.webp`;
  image.alt = "";
  image.width = 256;
  image.height = 256;
  return image;
}

function setupGiftEditor() {
  const dialog = document.getElementById("gift-editor");
  document.getElementById("gift-editor-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    document.getElementById("form-btn").focus({ preventScroll: true });
  });
}

function openGiftEditor(member) {
  const dialog = document.getElementById("gift-editor");
  const form = document.getElementById("gift-editor-form");
  const title = document.getElementById("gift-editor-title");
  const options = document.getElementById("gift-editor-options");
  const count = document.getElementById("gift-editor-count");
  const extra = document.getElementById("gift-editor-existing");
  const notes = document.getElementById("gift-editor-notes");
  const anecdoteInput = document.getElementById("gift-editor-anecdote");
  const allergiesInput = document.getElementById("gift-editor-allergies");
  const sizeFields = document.getElementById("gift-editor-sizes");
  const submitBtn = document.getElementById("gift-editor-submit");
  const statusEl = document.getElementById("gift-editor-status");

  const labels = GIFT_OPTIONS.map(([, label]) => label);
  const oldWishlist = member.wishlist.filter((item) => item !== EMPTY_WISHLIST);
  const selected = new Set(oldWishlist.filter((item) => labels.includes(item)).slice(0, GIFT_LIMIT));
  const oldSizes = (member.sizes || "").split("·").map((part) => part.trim())
    .filter((part) => part && part !== EMPTY_SIZES);

  title.textContent = `La fiche de ${member.name}`;
  notes.value = oldWishlist.filter((item) => !labels.includes(item)).join("\n");
  extra.hidden = false;
  extra.open = Boolean(notes.value);
  anecdoteInput.value = member.fromSheet ? (member.anecdote || "") : "";
  allergiesInput.value = member.fromSheet ? (member.allergies || "") : "";
  if (statusEl) statusEl.textContent = "";
  if (submitBtn) submitBtn.disabled = false;

  options.replaceChildren();
  sizeFields.replaceChildren();

  function updateSelection() {
    count.textContent = `${selected.size} / ${GIFT_LIMIT}`;
    for (const button of options.children) {
      const active = selected.has(button.dataset.label);
      button.setAttribute("aria-pressed", String(active));
      button.setAttribute("aria-disabled", String(!active && selected.size === GIFT_LIMIT));
    }
  }

  for (const [slug, label] of GIFT_OPTIONS) {
    const button = document.createElement("button");
    const caption = document.createElement("span");
    button.type = "button";
    button.className = "gift-option";
    button.dataset.label = label;
    caption.textContent = label;
    button.append(giftImage(slug), caption);
    button.addEventListener("click", () => {
      if (selected.has(label)) selected.delete(label);
      else if (selected.size < GIFT_LIMIT) selected.add(label);
      updateSelection();
    });
    options.appendChild(button);
  }
  updateSelection();

  const sizeSelects = CLOTHING_SIZES.map(({ label, aliases, values }, index) => {
    const field = document.createElement("div");
    const caption = document.createElement("label");
    const select = document.createElement("select");
    select.id = `gift-editor-size-${index}`;
    caption.htmlFor = select.id;
    caption.textContent = label;
    select.add(new Option("Non renseignée", ""));
    const existingIndex = oldSizes.findIndex((part) =>
      aliases.some((alias) => part.startsWith(`${alias} :`))
    );
    const existing = existingIndex < 0 ? "" : oldSizes.splice(existingIndex, 1)[0].split(":")[1].trim();
    const available = existing && !values.includes(existing) ? [existing, ...values] : values;
    for (const value of available) select.add(new Option(value, value));
    select.value = existing;
    field.append(caption, select);
    sizeFields.appendChild(field);
    return { label, select };
  });

  form.onsubmit = async (event) => {
    event.preventDefault();
    const wishlist = [...selected, ...parseWishlist(notes.value).filter((item) => !labels.includes(item))];
    const finalWishlist = wishlist.length ? wishlist : [EMPTY_WISHLIST];
    const sizesArr = sizeSelects
      .filter(({ select }) => select.value)
      .map(({ label, select }) => `${label} : ${select.value}`)
      .concat(oldSizes);
    const finalSizes = sizesArr.length ? sizesArr.join(" · ") : EMPTY_SIZES;
    const anecdote = anecdoteInput.value.trim();
    const allergies = allergiesInput.value.trim();

    const trackerUrl = (GIFT_TRACKER_URL || "").trim();
    if (trackerUrl) {
      if (submitBtn) submitBtn.disabled = true;
      if (statusEl) statusEl.textContent = "Enregistrement en cours…";

      const sep = trackerUrl.includes("?") ? "&" : "?";
      const qs = new URLSearchParams({
        action: "saveprofile",
        name: member.name,
        anecdote,
        wishlist: finalWishlist.join("\n"),
        sizes: finalSizes,
        allergies,
        t: String(Date.now())
      });

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      try {
        const response = await fetch(`${trackerUrl}${sep}${qs.toString()}`, {
          cache: "no-store",
          signal: controller.signal
        });
        if (response.ok) {
          const data = await response.json();
          if (data && data.saved === true) {
            const targetMember = currentMembers.find((m) => m.id === member.id);
            if (targetMember) {
              targetMember.wishlist = finalWishlist;
              targetMember.sizes = finalSizes;
              if (anecdote) targetMember.anecdote = anecdote;
              targetMember.allergies = allergies;
              targetMember.fromSheet = true;
            }
            try {
              localStorage.removeItem(SHEET_CACHE_KEY);
            } catch (e) {}
            renderCards(currentMembers);
            if (statusEl) statusEl.textContent = "✅ Fiche enregistrée !";
            setTimeout(() => {
              if (submitBtn) submitBtn.disabled = false;
              dialog.close();
            }, 900);
            return;
          }
        }
      } catch (e) {
        // Repli automatique vers Google Forms si l'Apps Script n'est pas encore redéployé ou hors ligne
      } finally {
        clearTimeout(timeoutId);
      }
      if (submitBtn) submitBtn.disabled = false;
    }

    const url = buildFormUrl(member, {
      wishlist: finalWishlist,
      sizes: finalSizes,
      anecdote,
      allergies
    });
    window.open(url, "_blank", "noopener,noreferrer");
    dialog.close();
  };

  dialog.showModal();
  dialog.scrollTop = 0;
  title.focus();
  document.body.classList.add("modal-open");
}

/* ==========================================================================
   RENDU DES CARTES & AVATARS DE SECOURS
   ========================================================================== */

function getInitials(name) {
  const parts = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function createFallbackAvatarDataUri(name) {
  const initials = getInitials(name).replace(/[^A-Z0-9À-Ý?]/gi, "");
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">` +
    `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0%" stop-color="#5a1022"/>` +
    `<stop offset="100%" stop-color="#d4af37"/>` +
    `</linearGradient></defs>` +
    `<rect width="200" height="200" fill="url(#g)"/>` +
    `<text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" ` +
    `font-family="Georgia, serif" font-weight="bold" font-size="74" fill="#fbf6ea">${initials}</text>` +
    `</svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function applyAvatarSource(imgEl, photoUrl, memberName) {
  const fallbackUri = createFallbackAvatarDataUri(memberName);
  imgEl.onerror = () => {
    imgEl.onerror = null;
    imgEl.src = fallbackUri;
  };
  imgEl.src = photoUrl || fallbackUri;
  imgEl.alt = "Photo de " + memberName;
}

function renderCards(members) {
  const grid = document.getElementById("cards");
  if (!grid) return;
  grid.innerHTML = "";

  members.forEach((member) => {
    const card = document.createElement("button");
    card.type = "button";
    const isTarget = Boolean(unlockedDraw && unlockedDraw.targetId === member.id);
    card.className = isTarget ? "card card--target" : "card";
    card.setAttribute("aria-label", `Voir la liste d'envies de ${member.name}`);

    if (isTarget) {
      const targetBadge = document.createElement("span");
      targetBadge.className = "card-target-badge";
      targetBadge.textContent = "🎯 À qui j'offre";
      card.appendChild(targetBadge);
    }

    const img = document.createElement("img");
    img.className = "avatar";
    img.loading = "lazy";
    applyAvatarSource(img, member.photo, member.name);

    const nameEl = document.createElement("h2");
    nameEl.className = "card-name";
    nameEl.textContent = member.name;

    const badgeEl = document.createElement("span");
    badgeEl.className = `badge badge-${member.badge}`;
    badgeEl.textContent = member.role;

    const anecdoteEl = document.createElement("p");
    anecdoteEl.className = "card-anecdote";
    anecdoteEl.textContent = member.anecdote || "Aucune anecdote pour le moment.";

    const ctaEl = document.createElement("span");
    ctaEl.className = "card-cta";
    ctaEl.textContent = "Voir ses envies 🎁";

    card.append(img, nameEl, badgeEl, anecdoteEl, ctaEl);

    card.addEventListener("touchstart", () => card.classList.add("is-touched"), {
      passive: true
    });
    card.addEventListener("touchend", () => {
      setTimeout(() => card.classList.remove("is-touched"), 180);
    });
    card.addEventListener("touchcancel", () => card.classList.remove("is-touched"));
    card.addEventListener("click", () => openModal(member, card));

    grid.appendChild(card);
  });
}

/* ==========================================================================
   MODALE DE DÉTAIL
   ========================================================================== */

function setupModalEvents() {
  const modal = document.getElementById("modal");
  const closeBtn = document.getElementById("modal-close");
  if (!modal || !closeBtn) return;

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close-modal")) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const drawModal = document.getElementById("draw-modal");
    if (drawModal && !drawModal.hidden) {
      closeDrawModal();
      return;
    }
    const picker = document.getElementById("picker");
    if (picker && !picker.hidden) {
      closePicker();
      return;
    }
    if (!modal.hidden) {
      closeModal();
    }
  });
}

function toggleModalSection(sectionId, hasContent) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.hidden = !hasContent;
  }
}

function appendLinkifiedText(parent, text) {
  const parts = String(text || "").split(/(https?:\/\/[^\s]+)/g);
  parts.forEach((part) => {
    if (!part) return;
    if (part.startsWith("http://") || part.startsWith("https://")) {
      const a = document.createElement("a");
      a.href = part;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "wish-link";
      try {
        a.textContent = new URL(part).hostname.replace(/^www\./, "") + " ↗";
      } catch (e) {
        a.textContent = part;
      }
      parent.appendChild(a);
    } else {
      parent.appendChild(document.createTextNode(part));
    }
  });
}

function fillModal(member) {
  const photoEl = document.getElementById("modal-photo");
  const nameEl = document.getElementById("modal-name");
  const badgeEl = document.getElementById("modal-badge");
  const anecdoteEl = document.getElementById("modal-anecdote");
  const wishlistEl = document.getElementById("modal-wishlist");
  const sizesEl = document.getElementById("modal-sizes");
  const allergiesEl = document.getElementById("modal-allergies");

  applyAvatarSource(photoEl, member.photo, member.name);
  nameEl.textContent = member.name;
  badgeEl.className = `badge badge-${member.badge}`;
  badgeEl.textContent = member.role;

  const anecdoteText = (member.anecdote || "").trim();
  anecdoteEl.textContent = anecdoteText;
  toggleModalSection("modal-anecdote-section", Boolean(anecdoteText));

  wishlistEl.innerHTML = "";
  const items = Array.isArray(member.wishlist)
    ? member.wishlist.map((item) => String(item).trim()).filter(Boolean)
    : [];
  items.forEach((item) => {
    const li = document.createElement("li");
    const gift = GIFT_OPTIONS.find(([, label]) => label === item);
    if (gift) {
      li.classList.add("gift-wish-item");
      li.appendChild(giftImage(gift[0]));
    }
    appendLinkifiedText(li, item);
    wishlistEl.appendChild(li);
  });
  toggleModalSection("modal-wishlist-section", items.length > 0);

  const sizesText = member.sizes === EMPTY_SIZES ? "" : (member.sizes || "").trim();
  sizesEl.textContent = sizesText;
  toggleModalSection("modal-sizes-section", Boolean(sizesText));

  const allergiesText = (member.allergies || "").trim();
  allergiesEl.textContent = allergiesText;
  toggleModalSection("modal-allergies-section", Boolean(allergiesText));
}

function openModal(member, triggerEl) {
  const modal = document.getElementById("modal");
  if (!modal) return;

  lastFocusedCard = triggerEl || document.activeElement;
  openMemberId = member.id;

  fillModal(member);

  modal.hidden = false;
  document.body.classList.add("modal-open");

  const closeBtn = document.getElementById("modal-close");
  if (closeBtn) closeBtn.focus();
}

function closeModal() {
  const modal = document.getElementById("modal");
  if (!modal || modal.hidden) return;

  modal.hidden = true;
  openMemberId = null;
  const picker = document.getElementById("picker");
  const drawModal = document.getElementById("draw-modal");
  if ((!picker || picker.hidden) && (!drawModal || drawModal.hidden)) {
    document.body.classList.remove("modal-open");
  }

  if (lastFocusedCard && typeof lastFocusedCard.focus === "function") {
    lastFocusedCard.focus();
  }
}

/* ==========================================================================
   SYNCHRONISATION GOOGLE SHEET (CSV)
   ========================================================================== */

function setDataStatus(text) {
  const el = document.getElementById("data-status");
  if (el) el.textContent = text;
}

function readSheetCache() {
  try {
    const raw = localStorage.getItem(SHEET_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.csv === "string") {
      return parsed;
    }
  } catch (e) {
    return null;
  }
  return null;
}

function writeSheetCache(csvText) {
  try {
    localStorage.setItem(
      SHEET_CACHE_KEY,
      JSON.stringify({ csv: csvText, savedAt: Date.now() })
    );
  } catch (e) {
    // Stockage local indisponible (navigation privée ou quota dépassé)
  }
}

function applyCsv(csvText) {
  const rows = parseCsv(csvText);
  currentMembers = cloneFallback();
  const updatedCount = rows.length >= 2 ? mergeSheetRows(rows) : 0;
  renderCards(currentMembers);

  if (openMemberId) {
    const modal = document.getElementById("modal");
    if (modal && !modal.hidden) {
      const fresh = currentMembers.find((m) => m.id === openMemberId);
      if (fresh) fillModal(fresh);
    }
  }

  if (unlockedDraw) {
    const drawModal = document.getElementById("draw-modal");
    if (drawModal && !drawModal.hidden) {
      renderDrawResult();
    }
  }

  return updatedCount;
}

async function loadSheetData({ silent = false } = {}) {
  const csvUrl = (GOOGLE_SHEET_CSV_URL || "").trim();
  if (!csvUrl) {
    setDataStatus("Données d'exemple affichées (Google Sheet non encore connecté)");
    return;
  }

  if (!silent) {
    const cached = readSheetCache();
    if (cached) {
      applyCsv(cached.csv);
      hasCachedData = true;
      setDataStatus("Données en cache — mise à jour en cours…");
    } else {
      setDataStatus("Mise à jour des listes depuis Google Sheet…");
    }
  }

  if (isFetching) return;
  isFetching = true;
  lastFetchAt = Date.now();

  const cacheBuster = (csvUrl.includes("?") ? "&" : "?") + "t=" + Date.now();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(csvUrl + cacheBuster, {
      cache: "no-store",
      signal: controller.signal
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const csvText = await response.text();
    if (/^\s*</.test(csvText)) {
      throw new Error("Réponse HTML reçue (vérifiez le partage du Google Sheet)");
    }

    writeSheetCache(csvText);
    hasCachedData = true;
    const updatedCount = applyCsv(csvText);

    const heure = new Date()
      .toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
      .replace(":", "h");

    if (updatedCount > 0) {
      setDataStatus(
        `Mis à jour depuis Google Sheet à ${heure} (${updatedCount} profil${updatedCount > 1 ? "s" : ""} synchronisé${updatedCount > 1 ? "s" : ""})`
      );
    } else {
      setDataStatus("Google Sheet connecté — aucune réponse pour l'instant (données d'exemple)");
    }
  } catch (error) {
    console.warn("Impossible de charger le Google Sheet CSV :", error);
    if (hasCachedData) {
      setDataStatus("Google Sheet indisponible — dernières données en cache");
    } else {
      setDataStatus("Données d'exemple (Google Sheet indisponible)");
    }
  } finally {
    clearTimeout(timeoutId);
    isFetching = false;
  }
}

function normalizeText(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Parseur CSV RFC 4180 (gère guillemets, "" échappés, virgules et retours à la ligne)
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  const clean = String(text || "").replace(/^\uFEFF/, "");

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\r" && next === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
      i++;
    } else if (ch === "\n" || ch === "\r") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((r) => r.some((cell) => cell.trim() !== ""));
}

function detectColumns(headers) {
  const cols = {
    timestamp: -1,
    name: -1,
    anecdote: -1,
    wishlist: -1,
    sizes: -1,
    allergies: -1
  };

  headers.forEach((rawHeader, index) => {
    const h = normalizeText(rawHeader);
    if (cols.timestamp === -1 && (h.includes("horodat") || h.includes("timestamp"))) {
      cols.timestamp = index;
    } else if (cols.name === -1 && (h.includes("prenom") || h.includes("qui es"))) {
      cols.name = index;
    } else if (cols.anecdote === -1 && h.includes("anecdote")) {
      cols.anecdote = index;
    } else if (cols.wishlist === -1 && h.includes("envie")) {
      cols.wishlist = index;
    } else if (cols.sizes === -1 && h.includes("taille")) {
      cols.sizes = index;
    } else if (cols.allergies === -1 && h.includes("allerg")) {
      cols.allergies = index;
    }
  });

  return cols;
}

function findMatchingMember(rawName) {
  const target = normalizeText(rawName);
  if (!target) return null;

  return (
    currentMembers.find((member) => {
      const normName = normalizeText(member.name);
      const normId = normalizeText(member.id);
      const firstWord = normName.split(/\s+/)[0];
      return target === normName || target === normId || target === firstWord;
    }) || null
  );
}

function parseTimestamp(raw) {
  const text = String(raw || "").trim();
  if (!text) return null;

  // Format français Google Forms : jj/mm/aaaa hh:mm:ss (ou jj/mm/aaaa hh:mm)
  const frMatch = text.match(
    /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/
  );
  if (frMatch) {
    const day = Number(frMatch[1]);
    const month = Number(frMatch[2]) - 1;
    const year = Number(frMatch[3]);
    const hour = Number(frMatch[4] || 0);
    const minute = Number(frMatch[5] || 0);
    const second = Number(frMatch[6] || 0);
    const d = new Date(year, month, day, hour, minute, second);
    if (!Number.isNaN(d.getTime())) return d.getTime();
  }

  const parsed = Date.parse(text);
  return Number.isNaN(parsed) ? null : parsed;
}

function parseWishlist(raw) {
  return String(raw || "")
    .split(/[\r\n;]+/)
    .map((line) => line.replace(/^\s*[-•*]\s*/, "").trim())
    .filter(Boolean);
}

function mergeSheetRows(rows) {
  const cols = detectColumns(rows[0]);
  if (cols.name === -1) return 0;

  // Conserver uniquement la dernière réponse soumise par personne
  const latestByMember = new Map();

  for (let rowIndex = 1; rowIndex < rows.length; rowIndex++) {
    const row = rows[rowIndex];
    const member = findMatchingMember(row[cols.name]);
    if (!member) continue;

    const ts = cols.timestamp !== -1 ? parseTimestamp(row[cols.timestamp]) : null;
    const prev = latestByMember.get(member.id);

    if (!prev) {
      latestByMember.set(member.id, { row, ts, rowIndex });
      continue;
    }

    const shouldReplace =
      ts !== null && prev.ts !== null
        ? ts > prev.ts || (ts === prev.ts && rowIndex > prev.rowIndex)
        : rowIndex > prev.rowIndex;

    if (shouldReplace) {
      latestByMember.set(member.id, { row, ts, rowIndex });
    }
  }

  let updatedCount = 0;
  latestByMember.forEach(({ row }, memberId) => {
    const member = currentMembers.find((m) => m.id === memberId);
    if (!member) return;

    const getCell = (idx) => (idx !== -1 && row[idx] !== undefined ? row[idx].trim() : "");

    const anecdote = getCell(cols.anecdote);
    if (anecdote) member.anecdote = anecdote;

    const wishlistRaw = getCell(cols.wishlist);
    if (wishlistRaw) {
      const parsedWishlist = parseWishlist(wishlistRaw);
      if (parsedWishlist.length > 0) member.wishlist = parsedWishlist;
    }

    const sizes = getCell(cols.sizes);
    if (sizes) member.sizes = sizes;

    const allergies = getCell(cols.allergies);
    if (allergies) member.allergies = allergies;

    member.fromSheet = true;
    updatedCount++;
  });

  return updatedCount;
}

/* ==========================================================================
   CIEL POLAIRE VIVANT (AURORES BORÉALES + NEIGE 3 PLANS SUR CANVAS)
   ========================================================================== */

function initSnow() {
  const snowCanvas = document.getElementById("snow");
  if (!snowCanvas) return;
  const snowCtx = snowCanvas.getContext("2d");
  if (!snowCtx) return;

  const auroraCanvas = document.getElementById("polar-aurora");
  const auroraCtx = auroraCanvas ? auroraCanvas.getContext("2d") : null;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let flakes = [];
  let rafId = null;
  let time = 0;
  let lastScrollY = window.scrollY || 0;
  let scrollVelocity = 0;

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY || 0;
      scrollVelocity = Math.max(-18, Math.min(18, (y - lastScrollY) * 0.25));
      lastScrollY = y;
    },
    { passive: true }
  );

  // 3 plans de profondeur : 0 = lointain fin, 1 = moyen, 2 = premier plan doux
  function createFlake(randomY) {
    const roll = Math.random();
    const depth = roll < 0.45 ? 0 : roll < 0.85 ? 1 : 2;
    const radius =
      depth === 0
        ? 0.9 + Math.random() * 1.1
        : depth === 1
          ? 1.7 + Math.random() * 1.5
          : 3.1 + Math.random() * 2.1;
    const speed =
      depth === 0
        ? 0.35 + Math.random() * 0.45
        : depth === 1
          ? 0.75 + Math.random() * 0.7
          : 1.25 + Math.random() * 0.85;
    const opacity =
      depth === 0
        ? 0.28 + Math.random() * 0.25
        : depth === 1
          ? 0.48 + Math.random() * 0.32
          : 0.62 + Math.random() * 0.3;

    return {
      depth,
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -12,
      r: radius,
      speed,
      driftPhase: Math.random() * Math.PI * 2,
      driftAmp: 0.2 + depth * 0.22 + Math.random() * 0.35,
      opacity
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;

    snowCanvas.width = Math.floor(width * dpr);
    snowCanvas.height = Math.floor(height * dpr);
    snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (auroraCanvas && auroraCtx) {
      // Résolution 1x suffisante pour des vagues d'aurores douces = 4x plus rapide sur mobile
      auroraCanvas.width = width;
      auroraCanvas.height = height;
    }

    const targetCount = prefersReducedMotion
      ? 24
      : Math.min(140, Math.max(42, Math.floor(width / 10)));
    flakes = Array.from({ length: targetCount }, () => createFlake(true));

    if (prefersReducedMotion) {
      drawAurora(0);
      drawSnow(false);
    }
  }

  function drawAuroraRibbon(ctx, t, baseY, amp, freq, phase, colorTop, colorMid) {
    const skyH = height * 0.52;
    const bandH = height * 0.28;
    const step = width < 600 ? 28 : 22;

    const grad = ctx.createLinearGradient(0, baseY - bandH * 0.7, 0, baseY + bandH);
    grad.addColorStop(0, "rgba(0, 0, 0, 0)");
    grad.addColorStop(0.35, colorTop);
    grad.addColorStop(0.68, colorMid);
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");

    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (let x = 0; x <= width + step; x += step) {
      const wave =
        Math.sin(x * freq + t + phase) * amp +
        Math.cos(x * freq * 0.55 - t * 0.7 + phase) * (amp * 0.55);
      const y = Math.min(skyH, Math.max(12, baseY + wave));
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width + step, baseY + bandH);
    for (let x = width + step; x >= 0; x -= step) {
      const wave =
        Math.sin(x * freq + t * 0.85 + phase + 0.8) * (amp * 0.8) +
        Math.cos(x * freq * 0.45 - t * 0.5) * (amp * 0.45);
      ctx.lineTo(x, baseY + bandH * 0.78 + wave);
    }
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
  }

  function drawAurora(t) {
    if (!auroraCtx || !auroraCanvas) return;
    auroraCtx.clearRect(0, 0, width, height);

    drawAuroraRibbon(
      auroraCtx,
      t * 0.45,
      height * 0.14,
      height * 0.045,
      0.0032,
      0,
      "rgba(42, 195, 138, 0.24)",
      "rgba(212, 175, 55, 0.14)"
    );
    drawAuroraRibbon(
      auroraCtx,
      t * 0.35,
      height * 0.21,
      height * 0.038,
      0.0026,
      2.1,
      "rgba(196, 65, 108, 0.14)",
      "rgba(46, 168, 111, 0.2)"
    );
  }

  function drawSnow(animate) {
    snowCtx.clearRect(0, 0, width, height);

    if (animate) {
      scrollVelocity *= 0.9;
    }

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];

      if (animate) {
        const parallax = (f.depth + 1) * 0.22 * scrollVelocity;
        f.y += f.speed - parallax;
        f.driftPhase += 0.011 + f.depth * 0.003;
        f.x += Math.sin(f.driftPhase) * f.driftAmp;

        if (f.y > height + 14) {
          f.y = -12;
          f.x = Math.random() * width;
        } else if (f.y < -16) {
          f.y = height + 10;
          f.x = Math.random() * width;
        }
        if (f.x > width + 14) f.x = -12;
        if (f.x < -14) f.x = width + 12;
      }

      if (f.depth === 2) {
        // Premier plan : léger halo doux
        snowCtx.beginPath();
        snowCtx.arc(f.x, f.y, f.r * 1.9, 0, Math.PI * 2);
        snowCtx.fillStyle = `rgba(243, 210, 122, ${f.opacity * 0.14})`;
        snowCtx.fill();
      }

      snowCtx.beginPath();
      snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      snowCtx.fillStyle = `rgba(251, 246, 234, ${f.opacity})`;
      snowCtx.fill();
    }
  }

  function loop() {
    if (!document.hidden) {
      time += 0.016;
      drawAurora(time);
      drawSnow(true);
    }
    rafId = requestAnimationFrame(loop);
  }

  resize();
  window.addEventListener("resize", resize);

  if (!prefersReducedMotion) {
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && rafId === null) {
        rafId = requestAnimationFrame(loop);
      }
    });
    rafId = requestAnimationFrame(loop);
  }
}
