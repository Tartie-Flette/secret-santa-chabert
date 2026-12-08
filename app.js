/* ==========================================================================
   CONFIGURATION — Les Bédoules Secret Santa
   Modifiez uniquement ces variables pour brancher votre Google Form et Sheet.
   ========================================================================== */

// 1. Lien "Publier sur le web" au format CSV de votre Google Sheet (voir README.md)
const GOOGLE_SHEET_CSV_URL = "";

// 2. Lien de partage de votre Google Form pour que chacun modifie ses envies
const GOOGLE_FORM_URL = "";

// 3. Photos du carrousel plein écran (dossier images/carousel/). Ajoutez/retirez des lignes librement.
const CAROUSEL_PHOTOS = [
  "images/carousel/photo1.jpg",
  "images/carousel/photo2.jpg",
  "images/carousel/photo3.jpg"
];
const CAROUSEL_INTERVAL_MS = 6000;

// 4. Liste des participants et données d'exemple par défaut (fallback)
const MEMBERS = [
  {
    id: "gabriel",
    name: "Gabriel C",
    role: "Fils",
    badge: "fils",
    photo: "images/gabriel.jpg",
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
    photo: "images/gilles.jpg",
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
    photo: "images/sandy.jpg",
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
    photo: "images/valerie.jpg",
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
    photo: "images/gilbert.jpg",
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
    role: "Beau-frère (mari de Sandy)",
    badge: "beau-frere",
    photo: "images/laurent.jpg",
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

let currentMembers = MEMBERS.map((m) => ({
  ...m,
  wishlist: [...m.wishlist]
}));
let lastFocusedCard = null;

document.addEventListener("DOMContentLoaded", () => {
  setupFormButton();
  initSnow();
  initHeroCarousel();
  renderCards(currentMembers);
  setupModalEvents();
  loadSheetData();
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
    current = nextIndex;
    setActive(current);
    schedule();
  }

  if (photos.length === 1) {
    hero.classList.add("hero--single");
    setActive(0);
    return;
  }

  prevBtn.addEventListener("click", () => goTo(current - 1));
  nextBtn.addEventListener("click", () => goTo(current + 1));

  hero.addEventListener("mouseenter", () => {
    pauseReasons.add("hover");
    clearTimer();
  });
  hero.addEventListener("mouseleave", () => {
    pauseReasons.delete("hover");
    schedule();
  });

  let touchStartX = 0;
  let touchStartY = 0;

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

      touchResumeTimer = setTimeout(() => {
        pauseReasons.delete("touch");
        touchResumeTimer = null;
        schedule();
      }, 4000);
    },
    { passive: true }
  );

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearTimer();
    } else {
      schedule();
    }
  });

  document.addEventListener("keydown", (event) => {
    const modal = document.getElementById("modal");
    if (modal && !modal.hidden) return;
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
   BOUTON GOOGLE FORM
   ========================================================================== */

function setupFormButton() {
  const btn = document.getElementById("form-btn");
  if (!btn) return;

  const url = (GOOGLE_FORM_URL || "").trim();
  if (url) {
    btn.href = url;
  } else {
    btn.href = "#";
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Le lien du formulaire n'est pas encore configuré.");
    });
  }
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
    card.className = "card";
    card.setAttribute("aria-label", `Voir la liste d'envies de ${member.name}`);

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
    if (event.key === "Escape" && !modal.hidden) {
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

function openModal(member, triggerEl) {
  const modal = document.getElementById("modal");
  if (!modal) return;

  lastFocusedCard = triggerEl || document.activeElement;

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
    li.textContent = item;
    wishlistEl.appendChild(li);
  });
  toggleModalSection("modal-wishlist-section", items.length > 0);

  const sizesText = (member.sizes || "").trim();
  sizesEl.textContent = sizesText;
  toggleModalSection("modal-sizes-section", Boolean(sizesText));

  const allergiesText = (member.allergies || "").trim();
  allergiesEl.textContent = allergiesText;
  toggleModalSection("modal-allergies-section", Boolean(allergiesText));

  modal.hidden = false;
  document.body.classList.add("modal-open");

  const closeBtn = document.getElementById("modal-close");
  if (closeBtn) closeBtn.focus();
}

function closeModal() {
  const modal = document.getElementById("modal");
  if (!modal || modal.hidden) return;

  modal.hidden = true;
  document.body.classList.remove("modal-open");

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

async function loadSheetData() {
  const csvUrl = (GOOGLE_SHEET_CSV_URL || "").trim();
  if (!csvUrl) {
    setDataStatus("Données d'exemple affichées (Google Sheet non encore connecté)");
    return;
  }

  setDataStatus("Mise à jour des listes depuis Google Sheet…");
  const cacheBuster = (csvUrl.includes("?") ? "&" : "?") + "t=" + Date.now();

  try {
    const response = await fetch(csvUrl + cacheBuster, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const csvText = await response.text();
    const rows = parseCsv(csvText);

    if (rows.length < 2) {
      setDataStatus("Google Sheet connecté (aucune réponse enregistrée pour l'instant)");
      return;
    }

    const updatedCount = mergeSheetRows(rows);
    renderCards(currentMembers);

    if (updatedCount > 0) {
      setDataStatus(
        `Mis à jour depuis Google Sheet (${updatedCount} profil${updatedCount > 1 ? "s" : ""} synchronisé${updatedCount > 1 ? "s" : ""})`
      );
    } else {
      setDataStatus("Google Sheet connecté (aucune correspondance trouvée — données d'exemple)");
    }
  } catch (error) {
    console.warn("Impossible de charger le Google Sheet CSV :", error);
    setDataStatus("Données d'exemple (Google Sheet indisponible)");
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
    allergies: -1,
    photo: -1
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
    } else if (cols.photo === -1 && h.includes("photo")) {
      cols.photo = index;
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

function normalizePhotoUrl(raw) {
  const url = String(raw || "").trim();
  if (!url) return "";

  const fileMatch = url.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i);
  if (fileMatch) {
    return `https://drive.google.com/thumbnail?id=${fileMatch[1]}&sz=w400`;
  }

  const idMatch = url.match(/drive\.google\.com\/open\?id=([^&#]+)/i);
  if (idMatch) {
    return `https://drive.google.com/thumbnail?id=${idMatch[1]}&sz=w400`;
  }

  return url;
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

    const photo = normalizePhotoUrl(getCell(cols.photo));
    if (photo) member.photo = photo;

    updatedCount++;
  });

  return updatedCount;
}

/* ==========================================================================
   ANIMATION DES FLOCONS DE NEIGE
   ========================================================================== */

function initSnow() {
  const canvas = document.getElementById("snow");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let flakes = [];
  let rafId = null;

  function createFlake(randomY) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10,
      r: 1.2 + Math.random() * 2.8,
      speed: 0.45 + Math.random() * 1.15,
      driftPhase: Math.random() * Math.PI * 2,
      driftAmp: 0.25 + Math.random() * 0.55,
      opacity: 0.35 + Math.random() * 0.55
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = prefersReducedMotion
      ? 24
      : Math.min(150, Math.max(35, Math.floor(width / 10)));
    flakes = Array.from({ length: targetCount }, () => createFlake(true));

    if (prefersReducedMotion) {
      drawFrame(false);
    }
  }

  function drawFrame(animate) {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];

      if (animate) {
        f.y += f.speed;
        f.driftPhase += 0.012;
        f.x += Math.sin(f.driftPhase) * f.driftAmp;

        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x > width + 10) f.x = -10;
        if (f.x < -10) f.x = width + 10;
      }

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(251, 246, 234, ${f.opacity})`;
      ctx.fill();
    }
  }

  function loop() {
    if (!document.hidden) {
      drawFrame(true);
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
