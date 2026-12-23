// ================= Content you can edit =================
const PHONE_INTL = "972526545250";

// Social profiles, shown in the "Follow" section (footer of every page + about page).
// To add Facebook later, copy the Instagram line and change it.
const SOCIAL = [
  { he: "אינסטגרם", en: "Instagram", handle: "@katzeff_photos", url: "https://www.instagram.com/katzeff_photos/",
    icon: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" class="fill"/>' },
];

// The one photo on the home page.
const HOME_PHOTO = "self-portrait-001";

// Each category is its own page at /<slug>/ (pages are made by tools/build_pages.py).
// "lead" = the photo the home page opens with in a link made for that kind of client,
// e.g. zoharkatzeff.com/?for=events
// "show" = the photo for this category in the opening, the home page list and the top of its page
// ("pos" = which part of it stays in view when it is cropped).
// "book: false" = not offered in the booking form.
const CATEGORIES = [
  {
    key: "events", slug: "events", lead: "beit-asaf-032", show: "beit-asaf-032", pos: "40% 70%",
    he: "אירועים וקבוצות", en: "Events & Groups",
    heText: "צילום אירועים, קבוצות וימי חברה.",
    enText: "Photography for events, groups and company days.",
  },
  {
    key: "portraits", slug: "portraits", lead: "portraits-003", show: "engagement-001", pos: "50% 52%",
    he: "פורטרייטים", en: "Portraits",
    heText: "צילום פורטרייטים, זוגות ואירוסין.",
    enText: "Photography for portraits, couples and engagements.",
  },
  {
    key: "commercial", slug: "commercial", lead: "malka-002", show: "fitness-001", pos: "50% 37%",
    he: "צילום מסחרי", en: "Commercial",
    heText: "צילום לעסקים, מותגים ורשתות חברתיות.",
    enText: "Photography for businesses, brands and social media.",
  },
  {
    key: "property", slug: "real-estate", lead: "architecture-001", show: "architecture-001", pos: "60% 35%",
    he: "נדל״ן ואדריכלות", en: "Real Estate & Architecture",
    heText: "צילום נכסים, חללים ואדריכלות.",
    enText: "Photography for properties, interiors and architecture.",
  },
  {
    key: "vehicles", slug: "vehicles", lead: "transport-013", show: "transport-013", pos: "50% 68%",
    he: "כלי תחבורה", en: "Vehicles",
    heText: "צילום מכוניות, רכבות, סירות ומטוסים.",
    enText: "Photography of cars, trains, boats and planes.",
  },
  {
    key: "artistic", slug: "artistic", lead: "bw-portraits-005", show: "bw-portraits-005", pos: "50% 58%", book: false,
    he: "אמנותי", en: "Artistic",
    heText: "צילום רחוב, שחור-לבן ופרויקטים אישיים.",
    enText: "Photography of streets, black and white, and personal projects.",
  },
];
// ========================================================

const P = window.PHOTOS;
const $ = (s, el = document) => el.querySelector(s);
const BASE = document.body.dataset.base || "";
const PAGE = document.body.dataset.page || "home";
const thumb = (id) => `${BASE}media/thumb/${id}.jpg`;
const full = (id) => `${BASE}media/full/${id}.jpg`;
const href = (path) => BASE + path || "./";
// a part of the home page: just "#id" when already on it (so the page scrolls instead of reloading)
const sec = (id) => (PAGE === "home" ? "" : BASE || "./") + "#" + id;
let lang = "he";
const canHover = matchMedia("(hover: hover)").matches;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const t = (o, k = "") => o[lang + k];
const tt = (he, en) => (lang === "en" ? en : he);
const NAME = () => tt("זוהר קאצף", "Zohar Katzeff");
const cat = CATEGORIES.find((c) => c.slug === PAGE);

// ---------- Language ----------
// flags drawn as images (Windows shows flag emoji as plain letters)
const FLAG_UK = `<svg class="flag" viewBox="0 0 60 30" aria-hidden="true"><clipPath id="fuk"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><path d="M0 0v30h60V0z" fill="#012169"/><path d="M0 0l60 30m0-30L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30m0-30L0 30" clip-path="url(#fuk)" stroke="#C8102E" stroke-width="4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/></svg>`;
const FLAG_IL = `<svg class="flag" viewBox="0 0 220 160" aria-hidden="true"><path fill="#fff" d="M0 0h220v160H0z"/><path fill="#0038b8" d="M0 15h220v25H0zM0 120h220v25H0z"/><path fill="none" stroke="#0038b8" stroke-width="5.5" d="M110 52.5l24.25 42H85.75zM110 107.5l-24.25-42h48.5z"/></svg>`;
function initLang() {
  let saved = new URLSearchParams(location.search).get("lang");
  if (saved) { try { localStorage.setItem("lang", saved); } catch (e) {} }
  else { try { saved = localStorage.getItem("lang"); } catch (e) {} }
  document.querySelectorAll("[data-en]").forEach((el) => (el.dataset.he = el.innerHTML));
  document.querySelectorAll("[data-en-placeholder]").forEach((el) => (el.dataset.hePlaceholder = el.placeholder));
  setLang(saved === "en" ? "en" : "he", false);
}
function setLang(l, remember) {
  lang = l;
  const html = document.documentElement;
  html.lang = l; html.dir = l === "en" ? "ltr" : "rtl";
  document.querySelectorAll("[data-en]").forEach((el) => (el.innerHTML = l === "en" ? el.dataset.en : el.dataset.he));
  document.querySelectorAll("[data-en-placeholder]").forEach((el) => (el.placeholder = l === "en" ? el.dataset.enPlaceholder : el.dataset.hePlaceholder));
  // titles match the ones in the page files (Google reads these)
  const brand = tt("זוהר קאצף צלם", "Zohar Katzeff Photography");
  document.title = cat ? `${t(cat)} · ${brand}`
    : PAGE === "about" ? `${tt("אודות וצור קשר", "About & contact")} · ${brand}`
    : `${NAME()} · ${tt("צלם אירועים, פורטרייטים, עסקים ונדל״ן", "Photographer for events, portraits, business & real estate")}`;
  // the English version is its own address for Google (…/?lang=en)
  const canon = document.querySelector('link[rel="canonical"]');
  if (canon) { const u = canon.href.split("?")[0]; canon.href = l === "en" ? u + "?lang=en" : u; }
  if (remember) { try { localStorage.setItem("lang", l); } catch (e) {} }
  renderAll();
}

// ---------- Header with the drop-down menu ----------
function renderHeader() {
  const h = $("#nav");
  const items = CATEGORIES.map((c) =>
    `<a href="${href(c.slug + "/")}" ${c === cat ? 'aria-current="page"' : ""}>${t(c)}</a>`).join("");
  h.innerHTML = `
    <a class="brand" href="${href("")}" aria-label="${NAME()}">
      <span class="brand-mark">Z</span><span class="brand-name">Zohar Katzeff</span>
    </a>
    <div class="nav-end">
      <div class="menu" id="menu">
        <button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="menuList">
          <span class="menu-label">${tt("עבודות", "Work")}</span>
          <svg class="menu-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          <svg class="menu-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
        </button>
        <div class="menu-list" id="menuList" hidden>
          <a class="menu-home" href="${sec("top")}">${tt("דף הבית", "Home")}</a>
          ${items}
          <a class="menu-about" href="${sec("packages")}">${tt("חבילות צילום", "Packages")}</a>
          <a class="menu-about menu-pkg" href="${sec("about")}">${tt("אודות", "About")}</a>
          <a class="menu-about menu-pkg" href="${sec("contact")}">${tt("צור קשר", "Contact")}</a>
        </div>
      </div>
      <a class="nav-link" href="${sec("top")}">${tt("דף הבית", "Home")}</a>
      <a class="nav-link" href="${sec("packages")}">${tt("חבילות", "Packages")}</a>
      <a class="nav-link" href="${sec("about")}">${tt("אודות", "About")}</a>
      <a class="nav-link" href="${sec("contact")}">${tt("צור קשר", "Contact")}</a>
      <button class="lang" id="langBtn" type="button" aria-label="${tt("Switch to English", "עברית")}">${tt(FLAG_UK, FLAG_IL)}<span>${tt("EN", "עב")}</span></button>
      <a href="${sec("contact")}" class="btn btn-sm">${tt("ליצירת קשר והזמנה", "Contact &amp; Booking")}</a>
    </div>`;
  $("#langBtn").onclick = () => setLang(lang === "en" ? "he" : "en", true);
  const btn = $("#menuBtn"), list = $("#menuList");
  const setOpen = (o) => { list.hidden = !o; btn.setAttribute("aria-expanded", o); };
  btn.onclick = (e) => { e.stopPropagation(); setOpen(list.hidden); };
  document.onclick = (e) => { if (!$("#menu").contains(e.target)) setOpen(false); };
  document.onkeydown = (e) => { if (e.key === "Escape" && !list.hidden) { setOpen(false); btn.focus(); } };
}
const nav = $("#nav");
const onScroll = () => nav.classList.toggle("scrolled", scrollY > 20);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

const socialLinks = () => SOCIAL.map((s) =>
  `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${t(s)} ${s.handle}"><svg viewBox="0 0 24 24" aria-hidden="true">${s.icon}</svg><span>${t(s)}</span></a>`).join("");

function renderFooter() {
  $("#footer").innerHTML = `<span>© ${new Date().getFullYear()} Zohar Katzeff</span>`;
  // floating Instagram + WhatsApp buttons, always on screen
  const ig = SOCIAL[0];
  let fab = $(".fab");
  if (!fab) { fab = document.createElement("div"); fab.className = "fab"; document.body.appendChild(fab); }
  fab.innerHTML = `<a class="fab-ig" href="${ig.url}" target="_blank" rel="noopener" aria-label="${tt("אינסטגרם", "Instagram")} ${ig.handle}"><svg viewBox="0 0 24 24" aria-hidden="true">${ig.icon}</svg></a>
    <a class="fab-wa" href="https://wa.me/${PHONE_INTL}" target="_blank" rel="noopener" aria-label="${tt("וואטסאפ", "WhatsApp")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill" d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.2 21.8l4.9-1.3A9.8 9.8 0 1 0 12 2.2zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3z"/></svg></a>`;
  const block = $("#follow");
  if (block) block.innerHTML = `<p class="contact-label">${tt("עקבו אחריי:", "Follow me:")}</p><div class="social social-big">${socialLinks()}</div>`;
}

// ---------- Home: one photo, the name, the menu ----------
function renderHome() {
  const forSlug = new URLSearchParams(location.search).get("for");
  const lead = CATEGORIES.find((c) => c.slug === forSlug)?.lead || HOME_PHOTO;
  const [w, h] = P.sizes[lead];
  const alt = lead === HOME_PHOTO ? NAME() : tt("צילום של זוהר קאצף", "Photo by Zohar Katzeff");
  $("#home").innerHTML = `
    <figure class="home-photo" id="homePhoto"><img class="home-main" src="${full(lead)}" width="${w}" height="${h}" alt="${alt}" fetchpriority="high"></figure>
    <div class="home-text">
      <header class="page-head">
        <h1>${NAME()}</h1>
        <p class="lede" id="homeLede">${tt("צלם", "Photographer")}</p>
      </header>
      <nav class="home-cats" aria-label="${tt("קטגוריות", "Categories")}">
        ${CATEGORIES.map((c, i) => `<a href="${href(c.slug + "/")}"><span>0${i + 1}</span>${t(c)}</a>`).join("")}
      </nav>
    </div>`;
  renderFly();
  if (!document.documentElement.classList.contains("intro")) startCatPhotos();
}

// ---------- Home: the flight ----------
// Scrolling moves a camera forward through the photos, one category after another,
// until the last photo fills the screen. The flight uses 1000px copies in media/fly (lighter to move):
// a new photo here needs one too:  sips -Z 1000 media/full/ID.jpg --out media/fly/ID.jpg
// FLY_PHOTOS = the two photos beside each category name.
const FLY_PHOTOS = {
  events: ["beit-asaf-009", "party-001"],
  portraits: ["portraits-003", "engagement-010"],
  commercial: ["malka-013", "malka-002"],
  property: ["drone-005", "architecture-006"],
  vehicles: ["transport-004", "transport-016"],
  artistic: ["bw-001", "street-026"],
};
const FLY_LAST = "events"; // this category's "show" photo ends the flight
const FLY_GAP = 1050, FLY_EYE = 1000; // distance between categories, and from the camera to the screen
// Phones skip the flight (too much scrolling on a small screen): just the last photo opening up.
const flyShort = matchMedia("(max-width: 700px)");
flyShort.onchange = () => { if (PAGE === "home") { renderFly(); motion(); } };
let flyItems = [];
function renderFly() {
  if (calm) return;
  let sec = $("#fly");
  if (!sec) {
    sec = document.createElement("section");
    sec.id = "fly"; sec.className = "fly"; sec.setAttribute("aria-hidden", "true");
    $("#home").after(sec);
  }
  const last = CATEGORIES.find((c) => c.key === FLY_LAST);
  sec.innerHTML = `<div class="fly-view"><div class="fly-space">${flyShort.matches ? "" : CATEGORIES.map((c, i) => `
    <b class="fly-word" data-z="${i * FLY_GAP}">${t(c)}</b>
    ${FLY_PHOTOS[c.key].map((id, k) => {
      const [w, h] = P.sizes[id], side = (i + k) % 2 ? 1 : -1;
      return `<a class="fly-photo" tabindex="-1" href="${href(c.slug + "/")}" data-z="${i * FLY_GAP + 260 + k * 380}"
        data-x="${side * (k ? 31 : 35)}" data-y="${(k ? 1 : -1) * (10 + (i % 3) * 4)}" data-turn="${side * -16}"
        style="--r:${w / h}"><img src="${BASE}media/fly/${id}.jpg" alt="" decoding="async"></a>`;
    }).join("")}`).join("")}
    </div><img class="fly-last" src="${full(last.show)}" alt="" style="object-position:${last.pos}"></div>`;
  flyItems = [...sec.querySelectorAll("[data-z]")].map((el) => ({
    el, z: +el.dataset.z, x: +(el.dataset.x || 0), y: +(el.dataset.y || 0), turn: +(el.dataset.turn || 0), word: el.tagName === "B",
  }));
  flyAt = -1; sec._night = -1;
  // unpack the photos ahead of time, one by one, so the flight doesn't stutter
  addEventListener("load", async () => { for (const im of sec.querySelectorAll("img")) await im.decode().catch(() => {}); }, { once: true });
}
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ramp = (v, a, b) => clamp((v - a) / (b - a));
const mixTo = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
let flyAt = -1;
function flyFrame() {
  const sec = $("#fly");
  if (!sec) return false;
  const r = sec.getBoundingClientRect(), room = r.height - innerHeight;
  const want = clamp(-r.top / room), near = r.top < innerHeight && r.bottom > 0;
  nav.classList.toggle("away", r.top < -innerHeight * 0.15 && r.bottom > innerHeight * 0.6);
  if (!near) { if (flyAt !== want) { flyAt = want; flyDraw(sec, want); } return false; }
  // glide towards the scroll position, so a mouse wheel feels as smooth as a trackpad
  if (flyAt < 0) flyAt = want;
  const gap = want - flyAt;
  flyAt = Math.abs(gap) < 0.0004 ? want : flyAt + gap * 0.13;
  flyDraw(sec, flyAt);
  return flyAt !== want;
}
function flyDraw(sec, p) {
  if (flyShort.matches) {
    const k = ramp(p, 0, 0.8), e = k * k * (3 - 2 * k), last = sec.querySelector(".fly-last");
    sec.style.background = sec.firstChild.style.background = "";
    last.style.visibility = "visible"; last.style.opacity = 1;
    last.style.clipPath = `inset(${(1 - e) * 20}% ${(1 - e) * 6}% round ${(1 - e) * 14}px)`;
    last.style.transform = `scale(${1.15 - 0.15 * e})`;
    return;
  }
  const trip = CATEGORIES.length * FLY_GAP + 500;
  const cam = ramp(p, 0, 0.86) * trip - 750;
  const night = ramp(p, 0.0, 0.07);
  if (sec._night !== night) {
    sec._night = night;
    sec.style.background = sec.firstChild.style.background = `rgb(${mixTo([245, 240, 232], [14, 12, 10], night)})`;
  }
  flyItems.forEach((o) => {
    const z = cam - o.z; // 0 = at the screen, FLY_EYE = at the camera
    const seen = o.word ? ramp(z, -700, -300) * (1 - ramp(z, -40, 300)) : ramp(z, -1900, -900) * (1 - ramp(z, 420, 860));
    // unseen photos stay drawn at an invisible 0.3% (at 0 the browser drops them), because loading them mid-scroll makes it stutter
    const on = seen > 0.004;
    if (on !== o.on) { o.on = on; o.el.style.pointerEvents = on && !o.word ? "auto" : "none"; if (!on) o.el.style.opacity = 0.003; }
    if (!on) return;
    o.el.style.opacity = seen;
    const x = (o.x * innerWidth) / 100, y = (o.y * innerHeight) / 100;
    o.el.style.transform = `translate(-50%,-50%) translate3d(${x}px,${y}px,${z}px) rotateY(${o.turn * (1 - ramp(z, -1500, 500))}deg) scale(.6667)`; // laid out 1.5x too big: sharp up close
  });
  const end = ramp(p, 0.76, 0.96), e = end * end * (3 - 2 * end), last = sec.querySelector(".fly-last");
  last.style.visibility = end > 0 ? "visible" : "hidden";
  last.style.opacity = ramp(end, 0, 0.25);
  // a window opening from the centre while the photo inside settles
  last.style.clipPath = `inset(${(1 - e) * 42}% ${(1 - e) * 42}% round ${(1 - e) * 14}px)`;
  last.style.transform = `scale(${1.35 - 0.35 * e})`;
}

// ---------- Things that swing into place as you scroll ----------
const pageTop = (el) => { let y = 0; for (; el; el = el.offsetParent) y += el.offsetTop; return y; };
// t: 0 = just below the screen, 1 = in place. c: -1 (left edge) … 1 (right edge)
function swing(el, t, c) {
  if (el._t === t) return;
  el._t = t;
  if (t >= 1) { el.style.translate = el.style.rotate = el.style.scale = el.style.opacity = ""; return; }
  const k = (1 - t) ** 2;
  el.style.translate = `${c * 90 * k}px ${150 * k}px ${-260 * k}px`;
  el.style.rotate = `${1} ${(-c * 0.7).toFixed(2)} ${(c * 0.15).toFixed(2)} ${52 * k}deg`;
  el.style.scale = 1 - 0.1 * k;
  el.style.opacity = clamp(t * 2.2);
}
function swingFrame() {
  const y = scrollY, vh = innerHeight, atEnd = y + vh >= document.documentElement.scrollHeight - 4;
  const rtl = document.documentElement.dir === "rtl", jobs = [];
  const add = (el, top, c, late = 0) => jobs.push([el, atEnd ? 1 : ramp(y + vh - top, late, vh * 0.55 + late), c]);
  // all positions are read first and everything is moved after: much faster than mixing the two
  document.querySelectorAll(".row").forEach((row) => {
    const top = pageTop(row), n = row.children.length;
    [...row.children].forEach((el, k) => {
      const m = n > 1 ? (k / (n - 1)) * 2 - 1 : 0; // children run right to left in Hebrew
      add(el, top, rtl ? -m : m, k * 22);
    });
  });
  document.querySelectorAll(".pkg").forEach((el, k) => add(el, pageTop(el), (k % 3) - 1, (k % 3) * 40));
  document.querySelectorAll(".about-img, .steps li, .contact-inner").forEach((el) => add(el, pageTop(el), 0));
  jobs.forEach((j) => swing(...j));
  const top = $(".cat-photo");
  if (top) { // the wide photo sinks back as the gallery comes over it
    const k = clamp(y / (top.offsetHeight || 1));
    top.style.scale = 1 - 0.12 * k; top.style.translate = `0 ${k * 60}px`; top.style.opacity = 1 - 0.75 * k;
  }
}
let ticking = false;
function motion() {
  if (ticking || calm) return;
  ticking = true;
  requestAnimationFrame(function step() {
    swingFrame();
    if (flyFrame()) requestAnimationFrame(step); else ticking = false;
  });
}
addEventListener("scroll", motion, { passive: true });
addEventListener("resize", motion);
addEventListener("load", motion);

// ---------- Home: the photo follows the category list ----------
// Mouse: point at a category and its photo appears. Touch: the photos change by themselves
// (two rounds, then back to the first photo) and the matching category lights up.
let catTimer;
function startCatPhotos() {
  clearInterval(catTimer);
  const box = $("#homePhoto"), lede = $("#homeLede"), links = [...document.querySelectorAll(".home-cats a")];
  const imgs = CATEGORIES.map((c) => {
    const im = new Image();
    im.className = "home-cat-photo"; im.alt = ""; im.decoding = "async";
    im.style.objectPosition = c.pos;
    im.sizes = "(max-width: 860px) 100vw, 45vw";
    im.srcset = `${thumb(c.show)} 720w, ${full(c.show)} 1800w`;
    im.src = full(c.show);
    box.appendChild(im);
    return im;
  });
  let at = -1;
  const show = (i) => {
    at = i;
    imgs.forEach((im, n) => im.classList.toggle("on", n === i));
    if (!canHover) {
      links.forEach((a, n) => a.classList.toggle("on", n === i));
      lede.textContent = i < 0 ? tt("צלם", "Photographer") : t(CATEGORIES[i]);
    }
  };
  if (canHover) {
    links.forEach((a, i) => {
      a.onmouseenter = a.onfocus = () => show(i);
      a.onblur = () => show(-1);
    });
    $(".home-cats").onmouseleave = () => show(-1);
    return;
  }
  // tapping the photo opens the category it shows
  box.onclick = () => { if (at >= 0) location.href = href(CATEGORIES[at].slug + "/"); };
  if (calm) return;
  let step = 0;
  catTimer = setInterval(() => {
    if (document.hidden || box.getBoundingClientRect().bottom < 80) return;
    const n = CATEGORIES.length + 1, next = (++step % n) - 1;
    if (next >= 0 && !(imgs[next].complete && imgs[next].naturalWidth)) { step--; return; }
    show(next);
    if (step >= n * 2) clearInterval(catTimer);
  }, 2400);
}

// ---------- Home: the opening ----------
// One photo per category slides up full screen, then the home photo shrinks into its place.
// Goes from dark photos to bright ones on purpose, so the screen never flickers.
const INTRO_ORDER = ["artistic", "property", "commercial", "vehicles", "events", "portraits"];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function playIntro() {
  const root = document.documentElement, main = $(".home-main");
  const layer = document.createElement("div");
  layer.className = "intro-layer"; layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);
  let skip; const skipped = new Promise((r) => (skip = r));
  let stop = false;
  const onSkip = () => { stop = true; skip(); };
  ["pointerdown", "keydown", "wheel"].forEach((ev) => addEventListener(ev, onSkip, { once: true, passive: true }));
  document.body.classList.add("locked");
  try { sessionStorage.setItem("intro", "1"); } catch (e) {}
  const ease = "cubic-bezier(.22,.8,.2,1)";
  const slide = (src, pos) => {
    const f = document.createElement("div"), im = new Image();
    f.className = "intro-photo"; im.alt = ""; im.src = src; im.style.objectPosition = pos;
    f.appendChild(im);
    f.ready = im.decode().then(() => (f.ok = true), () => {});
    return f;
  };
  const up = (f) => {
    layer.appendChild(f);
    f.animate([{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 480, easing: ease });
    f.firstChild.animate([{ transform: "scale(1.18)" }, { transform: "none" }], { duration: 900, easing: ease });
  };
  try {
    const shots = INTRO_ORDER.map((k) => CATEGORIES.find((c) => c.key === k)).map((c) => slide(full(c.show), c.pos));
    const last = slide(main.src, "50% 30%");
    // slow connection: play whatever arrived in time instead of making people wait
    await Promise.race([Promise.all([...shots, last].map((f) => f.ready)), wait(1500), skipped]);
    for (const f of shots) {
      if (stop) break;
      if (!f.ok) continue;
      up(f);
      await Promise.race([wait(230), skipped]);
    }
    if (!stop) { up(last); await Promise.race([wait(480), skipped]); }
    else layer.appendChild(last);

    // shrink into the real photo's place while the page appears around it
    const r = main.getBoundingClientRect();
    main.style.visibility = "hidden";
    layer.replaceChildren(last);
    layer.classList.add("clear");
    root.classList.remove("intro");
    const rtl = root.dir === "rtl";
    const come = (el, i) => el && el.animate(
      [{ opacity: 0, transform: `translateX(${rtl ? 40 : -40}px)` }, { opacity: 1, transform: "none" }],
      { duration: 650, delay: 180 + i * 70, easing: ease, fill: "backwards" });
    [$(".home h1"), $("#homeLede"), ...document.querySelectorAll(".home-cats a")].forEach(come);
    nav.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 250, fill: "backwards" });
    await last.animate([
      { left: 0, top: 0, width: `${innerWidth}px`, height: `${innerHeight}px`, borderRadius: "0px" },
      { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, borderRadius: getComputedStyle(main).borderRadius },
    ], { duration: stop ? 350 : 800, easing: "cubic-bezier(.65,0,.2,1)", fill: "forwards" }).finished;
  } catch (e) {}
  main.style.visibility = "";
  root.classList.remove("intro");
  document.body.classList.remove("locked");
  layer.remove();
  startCatPhotos();
}

// ---------- Category page ----------
function renderCategory() {
  const i = CATEGORIES.indexOf(cat), next = CATEGORIES[(i + 1) % CATEGORIES.length];
  // the page slides in once, not again when the language is switched
  const first = !$(".cat-photo");
  $("#main").classList.add("has-photo");
  $("#main").innerHTML = `
    <figure class="cat-photo ${first ? "enter" : ""}"><img src="${full(cat.show)}" alt="" fetchpriority="high" style="object-position:${cat.pos}"></figure>
    <header class="page-head ${first ? "enter" : ""}">
      <h1>${t(cat)}</h1>
      <p class="lede">${t(cat, "Text")}</p>
    </header>
    <div class="grid" id="grid"></div>
    <div class="page-end">
      ${cat.book === false ? `<a class="btn" href="${sec("contact")}">${tt("ליצירת קשר והזמנה", "Contact &amp; Booking")}</a>` : `<a class="btn" href="${BASE || "./"}?service=${cat.key}#contact">${tt("ליצירת קשר והזמנה", "Contact &amp; Booking")}</a>`}
      <a class="btn btn-ghost" href="${href("")}"><span aria-hidden="true">${tt("→", "←")}</span> ${tt("חזרה לדף הבית", "Back to home")}</a>
      <a class="next" href="${href(next.slug + "/")}">${tt("הבא", "Next")}: ${t(next)} <span aria-hidden="true">${tt("←", "→")}</span></a>
    </div>`;
  masonry($("#grid"), P.services[cat.key]);
}

// ---------- Photo rows ----------
// Each row is filled edge to edge with whole photos at their own shape (nothing cropped),
// in list order, so the number in the viewer matches the order on the page.
const revealer = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); revealer.unobserve(e.target); } });
}, { rootMargin: "0px 0px -30px 0px" });

// lay out again when the grid's width changes (window resize, scrollbar showing up)
let resizeT;
const gridSizer = new ResizeObserver(() => {
  clearTimeout(resizeT);
  resizeT = setTimeout(() => {
    const g = $("#grid");
    if (g && gridIds && Math.abs(g.clientWidth - gridW) > 1) masonry(g, gridIds);
  }, 120);
});

const rowTarget = (w) => (w < 600 ? 240 : w < 1000 ? 300 : 380);
let gridIds = null, gridW = 0;
function masonry(grid, ids) {
  gridIds = ids;
  gridSizer.disconnect(); gridSizer.observe(grid);
  const W = grid.clientWidth; gridW = W;
  const gap = parseFloat(getComputedStyle(grid).rowGap) || 0;
  const H = rowTarget(W);
  const ratio = (id) => P.sizes[id][0] / P.sizes[id][1];
  const fitH = (row) => (W - gap * (row.length - 1)) / row.reduce((a, id) => a + ratio(id), 0);
  // split into rows so every row fills the width and all rows stay close to the target height
  // (tries every way of splitting and keeps the one with the most even rows)
  const best = [0], cut = [0];
  for (let j = 1; j <= ids.length; j++) {
    best[j] = Infinity;
    for (let i = Math.max(0, j - 7); i < j; i++) {
      const h = fitH(ids.slice(i, j));
      const off = Math.log(h / H);
      const cost = best[i] + off * off * 10 + (h > H * 1.6 || h < H * 0.55 ? 50 : 0);
      if (cost < best[j]) { best[j] = cost; cut[j] = i; }
    }
  }
  const rows = [];
  for (let j = ids.length; j > 0; j = cut[j]) rows.unshift(ids.slice(cut[j], j));
  grid.innerHTML = "";
  let n = 0;
  rows.forEach((r) => {
    const h = fitH(r);
    const rowEl = document.createElement("div");
    rowEl.className = "row"; rowEl.style.height = `${h}px`;
    r.forEach((id) => {
      const i = n++;
      const [w, hh] = P.sizes[id];
      const tw = Math.round(ratio(id) * h);
      const tile = document.createElement("div");
      tile.className = "tile"; tile.tabIndex = 0;
      tile.style.flex = `${ratio(id) * 100} 1 0`; // x100: grow values under 1 would not fill the row
      tile.setAttribute("role", "button");
      tile.setAttribute("aria-label", `${t(cat)} ${i + 1}`);
      const img = document.createElement("img");
      img.loading = "lazy"; img.decoding = "async"; img.width = w; img.height = hh; img.alt = t(cat);
      img.onload = () => img.classList.add("loaded");
      img.srcset = `${thumb(id)} 720w, ${full(id)} 1800w`;
      img.sizes = `${tw}px`;
      img.src = thumb(id);
      tile.appendChild(img);
      tile.onclick = () => openLb(ids, i);
      tile.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLb(ids, i); } };
      rowEl.appendChild(tile);
      revealer.observe(tile);
    });
    grid.appendChild(rowEl);
  });
  motion();
}
// ---------- Photo viewer ----------
// The photo you click lifts off the page, turns in the air and lands in the middle of the screen,
// with its own colours glowing behind it. Closing sends it back to its place.
const lb = $("#lightbox"), lbImg = $("#lbImg");
let lbList = [], lbIdx = 0, lbBusy = false;
const lbTile = () => document.querySelectorAll("#grid .tile")[lbIdx];
const LB_EASE = "cubic-bezier(.2,.9,.25,1)";
let lbBack, lbGlow;
function lbSize(id) {
  const [w, h] = P.sizes[id], k = Math.min((innerWidth * 0.92) / w, (innerHeight * 0.84) / h);
  lbImg.style.width = `${w * k}px`; lbImg.style.height = `${h * k}px`;
}
function lbShow(i) {
  const old = lbTile(); if (old) old.classList.remove("lifted");
  lbIdx = (i + lbList.length) % lbList.length;
  const id = lbList[lbIdx], tile = lbTile();
  if (tile) tile.classList.add("lifted");
  lbSize(id);
  lbImg.src = thumb(id); lbImg.alt = t(cat);
  const big = new Image();
  big.src = full(id);
  big.decode().then(() => { if (lbList[lbIdx] === id) lbImg.src = big.src; }, () => {});
  // the glow: the photo itself, very blurred. Two layers so colours melt into each other.
  const g = new Image(); g.alt = ""; g.src = thumb(id);
  lbGlow.appendChild(g);
  g.animate([{ opacity: 0 }, { opacity: 1 }], { duration: calm ? 0 : 700 }).finished.then(() => {
    while (lbGlow.firstChild !== g && lbGlow.contains(g)) lbGlow.firstChild.remove();
  }, () => {});
  $("#lbCount").textContent = `${lbIdx + 1} / ${lbList.length}`;
  [1, -1].forEach((d) => (new Image().src = full(lbList[(lbIdx + d + lbList.length) % lbList.length])));
}
// where the tile is, seen from the photo's final place in the viewer
function lbFromTile(tile) {
  const a = tile.getBoundingClientRect(), b = { w: lbImg.offsetWidth, h: lbImg.offsetHeight }, f = lbImg.getBoundingClientRect();
  return { x: a.left + a.width / 2 - (f.left + f.width / 2), y: a.top + a.height / 2 - (f.top + f.height / 2), s: a.width / b.w };
}
function openLb(list, i) {
  if (lb.classList.contains("open") || lbBusy) return;
  lbList = list; lbIdx = i;
  lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
  document.body.classList.add("locked"); $("#lbClose").focus({ preventScroll: true });
  lbShow(i);
  if (calm) return;
  const { x, y, s } = lbFromTile(lbTile()), side = x > 0 ? 1 : -1;
  lbImg.animate([
    { transform: `translate3d(${x}px,${y}px,0) scale(${s})`, borderRadius: "6px" },
    { transform: `translate3d(${x * 0.45}px,${y * 0.45 - 30}px,260px) rotateY(${side * -48}deg) rotateX(14deg) rotateZ(${side * 5}deg) scale(${s + (1 - s) * 0.5})`, offset: 0.42 },
    { transform: `translate3d(0,0,60px) rotateY(${side * 7}deg) scale(1.02)`, offset: 0.78 },
    { transform: "none", borderRadius: "4px" },
  ], { duration: 950, easing: "cubic-bezier(.35,.1,.2,1)" });
}
// d: 1 = next, -1 = previous. from: how far a finger already dragged the photo
function setLb(i, d = i > lbIdx ? 1 : -1, from = 0) {
  if (calm) return lbShow(i);
  const dir = d * (document.documentElement.dir === "rtl" ? -1 : 1);
  const gone = lbImg.cloneNode();
  gone.removeAttribute("id"); gone.className = "lb-gone"; gone.style.transform = "";
  gone.style.left = `${lbImg.offsetLeft}px`; gone.style.top = `${lbImg.offsetTop}px`;
  lbImg.parentNode.appendChild(gone);
  lbImg.getAnimations().forEach((a) => a.cancel());
  lbImg.style.transform = "";
  gone.animate([
    { transform: `translateX(${from}px)`, opacity: 1 },
    { transform: `translate3d(${-dir * innerWidth * 0.6}px,0,-500px) rotateY(${dir * 65}deg)`, opacity: 0 },
  ], { duration: 520, easing: "cubic-bezier(.4,0,.7,.6)", fill: "forwards" }).finished.then(() => gone.remove(), () => gone.remove());
  lbShow(i);
  lbImg.animate([
    { transform: `translate3d(${dir * innerWidth * 0.65}px,0,-600px) rotateY(${-dir * 70}deg)`, opacity: 0 },
    { opacity: 1, offset: 0.35 },
    { transform: "none", opacity: 1 },
  ], { duration: 750, easing: LB_EASE });
}
async function closeLb() {
  if (!lb.classList.contains("open") || lbBusy) return;
  lbBusy = true;
  const tile = lbTile();
  lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true");
  lbImg.parentNode.style.transform = "";
  if (!calm && tile) {
    const at = lbImg.style.transform || "none";
    // looked through to a photo further down? bring its place on screen first
    const r = tile.getBoundingClientRect();
    if (r.top < 0 || r.bottom > innerHeight) { tile.scrollIntoView({ block: "center", behavior: "instant" }); swingFrame(); }
    lbImg.getAnimations().forEach((a) => a.cancel());
    lbImg.style.transform = "";
    const { x, y, s } = lbFromTile(tile), side = x > 0 ? 1 : -1;
    lb.classList.add("landing");
    try {
      await lbImg.animate([
        { transform: at },
        { transform: `translate3d(${x * 0.55}px,${y * 0.55 - 20}px,120px) rotateY(${side * 32}deg) rotateX(-8deg) scale(${1 + (s - 1) * 0.6})`, offset: 0.5 },
        { transform: `translate3d(${x}px,${y}px,0) scale(${s})` },
      ], { duration: 620, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" }).finished;
    } catch (e) {}
  }
  if (tile) { tile.classList.remove("lifted"); tile.focus({ preventScroll: true }); }
  lb.classList.remove("landing");
  lbImg.getAnimations().forEach((a) => a.cancel());
  document.body.classList.remove("locked");
  lbBusy = false;
}
if (lb) {
  lbBack = document.createElement("div"); lbBack.className = "lb-back";
  lbGlow = document.createElement("div"); lbGlow.className = "lb-glow";
  lbBack.appendChild(lbGlow); lb.prepend(lbBack);
  const fig = lbImg.parentNode;
  $("#lbNext").onclick = () => setLb(lbIdx + 1, 1);
  $("#lbPrev").onclick = () => setLb(lbIdx - 1, -1);
  $("#lbClose").onclick = closeLb;
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target === lbBack || e.target.tagName === "FIGURE") closeLb(); });
  // the photo leans towards the mouse
  if (canHover && !calm) lb.addEventListener("mousemove", (e) => {
    if (!lb.classList.contains("open")) return;
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    fig.style.transform = `rotateY(${x * 9}deg) rotateX(${y * -9}deg)`;
  });
  // finger: sideways = next / previous, down = close
  let sx = null, sy = 0;
  lb.addEventListener("touchstart", (e) => {
    sx = e.touches.length === 1 ? e.touches[0].clientX : null; sy = e.touches[0].clientY;
  }, { passive: true });
  lb.addEventListener("touchmove", (e) => {
    if (sx === null || calm) return;
    if (e.touches.length > 1) { sx = null; lbImg.style.transform = ""; return; }
    const dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy;
    lbImg.style.transform = Math.abs(dx) > Math.abs(dy)
      ? `translateX(${dx}px) rotateY(${dx / 14}deg)` : `translateY(${Math.max(0, dy)}px) scale(${1 - clamp(dy / 1600, 0, 0.3)})`;
  }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    sx = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      const d = (dx > 0) === (lang !== "en") ? 1 : -1;
      return setLb(lbIdx + d, d, dx);
    }
    if (dy > 90) return closeLb();
    lbImg.style.transform = "";
  });
  addEventListener("resize", () => { if (lb.classList.contains("open")) lbSize(lbList[lbIdx]); });
  addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    const d = e.key === (lang === "en" ? "ArrowRight" : "ArrowLeft") ? 1 : e.key === (lang === "en" ? "ArrowLeft" : "ArrowRight") ? -1 : 0;
    if (d) setLb(lbIdx + d, d);
  });
}

// ---------- About page: booking form -> WhatsApp ----------
const form = $("#bookForm"), sel = $("#serviceSelect");
function renderSelect() {
  const v = sel.value || new URLSearchParams(location.search).get("service");
  sel.innerHTML = CATEGORIES.filter((c) => c.book !== false).map((c) => `<option value="${c.key}">${t(c)}</option>`).join("") +
    `<option value="other">${tt("משהו אחר", "Something else")}</option>`;
  if (v && sel.querySelector(`option[value="${v}"]`)) sel.value = v;
}
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, name = f.name.value.trim();
    $("#formErr").hidden = !!name;
    if (!name) { f.name.focus(); return; }
    const svc = sel.options[sel.selectedIndex].text;
    // Day-first date ("יום רביעי, 13/01/2027"), not the input's raw 2027-01-13 which reads backwards in Hebrew.
    let date = "";
    if (f.date.value) {
      const [y, m, d] = f.date.value.split("-").map(Number);
      const day = new Date(y, m - 1, d).toLocaleDateString(lang === "en" ? "en-GB" : "he-IL", { weekday: "long" });
      const num = `${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${y}`;
      date = lang === "en" ? `${day} ${num}` : `${day}, ⁦${num}⁩`;
    }
    const lines = lang === "en"
      ? [`Hi Zohar, I'm ${name}.`, `I'm interested in: ${svc}.`, date && `Date: ${date}`, f.details.value.trim()]
      : [`היי זוהר, אני ${name}.`, `מתעניין/ת ב: ${svc}.`, date && `תאריך: ${date}`, f.details.value.trim()];
    window.open(`https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(lines.filter(Boolean).join("\n"))}`, "_blank", "noopener");
  });
}

// ---------- Render ----------
function renderAll() {
  renderHeader(); renderFooter();
  if (PAGE === "home") renderHome();
  else if (cat) renderCategory();
  if (form) renderSelect();
  motion();
}
initLang();
if (document.documentElement.classList.contains("intro")) playIntro();
// coming from another page to /#about etc.: land on the section once photos have loaded and the layout is settled
if (PAGE === "home" && location.hash.length > 1) addEventListener("load", () => {
  try { document.querySelector(location.hash)?.scrollIntoView({ behavior: "instant" }); } catch (e) {}
});
