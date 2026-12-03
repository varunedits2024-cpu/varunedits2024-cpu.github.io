/* ==========================================================================
   Builds the website from config.js. Day-to-day changes (text, colors,
   fonts, videos, sections) belong in config.js, not here.
   ========================================================================== */
(() => {
  "use strict";

  const S = window.SITE;
  if (!S) return;
  const T = S.theme || {};
  const root = document.documentElement;
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------- helpers */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rich = (s) => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>");          // *word* → highlighted
  const digits = (s) => String(s || "").replace(/[^\d+]/g, "");
  const safeUrl = (u) => { u = String(u || "").trim(); return /^(javascript|vbscript|data):/i.test(u) ? "" : u; };
  const isCaps = (s) => !!s && s === s.toUpperCase() && /[A-Z]/.test(s);
  const initials = (name) => String(name || "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
  const waLink = () => {
    const c = S.contact || {};
    if (!c.whatsapp) return "";
    return `https://wa.me/${digits(c.whatsapp).replace(/^\+/, "")}?text=${encodeURIComponent(c.whatsappMessage || "")}`;
  };

  /* --------------------------------------------------------------- icons */
  const ICONS = {
    play: '<path d="M8 5.2v13.6L19 12z" fill="currentColor" stroke="none"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" fill="currentColor" stroke="none"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    phone: '<path d="M5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 5.7 5.7l1.3-2 4 1.5v3a2 2 0 0 1-2 2A14.5 14.5 0 0 1 3 5.5a2 2 0 0 1 2-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',
    whatsapp: '<path d="M12 2.8a9.2 9.2 0 0 0-7.9 13.9L2.8 21.2l4.6-1.2A9.2 9.2 0 1 0 12 2.8z"/><path d="M8.9 7.7c.3-.3.8-.3 1 .1l.9 1.9c.1.3 0 .6-.2.8l-.6.6c.6 1.3 1.6 2.3 2.9 2.9l.6-.6c.2-.2.5-.3.8-.2l1.9.9c.4.2.4.7.1 1l-.8.8c-.6.6-1.5.7-2.3.4a9.1 9.1 0 0 1-5-5c-.3-.8-.2-1.7.4-2.3z" fill="currentColor" stroke="none"/>',
    // services
    youtube: '<rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9.3v5.4l4.6-2.7z" fill="currentColor" stroke="none"/>',
    reel: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 9.5v5l4-2.5z" fill="currentColor" stroke="none"/>',
    ad: '<path d="M3.5 10v4a1 1 0 0 0 1 1h2l5 4V5l-5 4h-2a1 1 0 0 0-1 1z"/><path d="M15.5 8.8a4.5 4.5 0 0 1 0 6.4M18.3 6a8.5 8.5 0 0 1 0 12"/>',
    podcast: '<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v4M8.5 21.5h7"/>',
    color: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/>',
    motion: '<path d="M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
    wedding: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
    camera: '<path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.5"/>',
    music: '<path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    scissors: '<circle cx="6" cy="6" r="2.8"/><circle cx="6" cy="18" r="2.8"/><path d="M8.2 7.8L20 19M8.2 16.2L20 5"/>',
    // socials
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7.5 10.5V17M7.5 7.2v.1M11.5 17v-6.5M11.5 13.5a2.5 2.5 0 0 1 5 0V17"/>',
    x: '<path d="M4 4h4.5L20 20h-4.5zM19.5 4l-6.4 7M4.5 20l6.4-7"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.8 2.3 4.5 5 4.8"/>',
    behance: '<path d="M3 6h5a3 3 0 0 1 0 6H3zM3 12h5.5a3 3 0 0 1 0 6H3zM14.5 14h6.5a3.3 3.3 0 1 0-1 2.4M15.5 7h4"/>',
    vimeo: '<path d="M3 8.5l1 1.2s2-1.5 2.6-.7c.6.8 2.7 9.6 4.2 9.6 1.6 0 6.3-5.7 8.4-10.5 1.2-2.8-1.9-4.8-5-1.6 1.6-.9 3 .5 1.9 2.4-1.1 2-2.6 4-3.2 4-.6 0-1.8-6.8-2.6-8.4-.7-1.5-3.2.3-7.3 4z"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
  };
  // Real brand logos (white, sitting on the brand-coloured tile from styles.css)
  const brandLogo = (name) => ({
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2" fill="none" stroke="#fff" stroke-width="1.9"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="#fff" stroke-width="1.9"/><circle cx="17.25" cy="6.75" r="1.25" fill="#fff"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#fff" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>'
  }[name] || icon(name));
  const icon = (name, cls = "") =>
    `<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ICONS.link}</svg>`;

  /* --------------------------------------------------------------- theme */
  function luminance(hex) {
    const m = /^#?([\da-f]{6})$/i.exec(String(hex || "").trim());
    if (!m) return 0;
    const n = parseInt(m[1], 16);
    const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  // A font setting is either one Google Fonts family ("Inter") or a full CSS
  // font list ('"SF Pro Display", -apple-system, Inter, sans-serif').
  const isFontList = (v) => /,/.test(String(v || ""));

  function loadFonts(f) {
    const families = f.load || [f.heading, f.body, f.accent].filter((v) => v && !isFontList(v));
    const add = (q) => {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = `https://fonts.googleapis.com/css2?family=${q}&display=swap`;
      document.head.appendChild(l);
      return l;
    };
    // Ask for the richest version first (optical sizes, all weights), then step down
    // until Google Fonts accepts the request for that family.
    const tryLoad = (fam, options) => {
      const [first, ...rest] = options;
      const l = add(first ? `${fam}:${first}` : fam);
      l.onerror = () => { l.remove(); if (rest.length) tryLoad(fam, rest); };
    };
    const options = ["opsz,wght@14..32,400..700", "wght@400;500;600;700", "ital@0;1", "wght@400;700", ""];
    const enc = (s) => encodeURIComponent(s.trim()).replace(/%20/g, "+");
    [...new Set(families)].forEach((entry) => {
      // "Family:axes" asks for exactly those styles; a bare family name tries the list above
      const [name, axes] = entry.split(":");
      if (axes) add(`${enc(name)}:${axes.trim()}`);
      else tryLoad(enc(name), options);
    });
  }

  function applyTheme() {
    const c = T.colors || {};
    const map = { background: "--bg", surface: "--surface", surface2: "--surface-2", text: "--text", muted: "--muted", border: "--border", accent: "--accent", accentText: "--accent-text", frame: "--frame", online: "--online" };
    Object.entries(map).forEach(([k, v]) => c[k] && root.style.setProperty(v, c[k]));

    const f = T.fonts || {};
    const stack = (name, fallback) => (!name ? fallback : isFontList(name) ? name : `"${name}", ${fallback}`);
    root.style.setProperty("--font-heading", stack(f.heading, "ui-sans-serif, system-ui, sans-serif"));
    root.style.setProperty("--font-body", stack(f.body, "ui-sans-serif, system-ui, sans-serif"));
    root.style.setProperty("--font-accent", stack(f.accent, "Georgia, serif"));
    const bold = f.boldWeight || f.headingWeight;
    if (bold) { root.style.setProperty("--w-bold", bold); root.style.setProperty("--heading-weight", bold); }
    if (f.lightWeight) root.style.setProperty("--w-light", f.lightWeight);
    if (T.radius != null) root.style.setProperty("--radius", `${T.radius}px`);
    if (T.maxWidth) root.style.setProperty("--max", `${T.maxWidth}px`);
    loadFonts(f);

    root.dataset.mode = luminance(c.background) > 0.4 ? "light" : "dark";
    // when buttons and video frames share a color, play buttons switch to white so they stay visible
    root.classList.toggle("accent-is-frame", !!c.frame && String(c.accent).toLowerCase() === String(c.frame).toLowerCase());
    const fx = T.effects || {};
    root.classList.toggle("fx-grain", fx.filmGrain !== false);
    root.classList.toggle("fx-glow", fx.glow !== false);
    root.classList.toggle("fx-grad", fx.gradients !== false);
    root.classList.toggle("fx-bands", fx.bands !== false);
    root.classList.toggle("fx-anim", fx.animations !== false && !reduceMotion);

    // favicon and mobile browser bar follow the theme colors
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='${c.accent || "#FF5A1F"}'/><path d='M12.5 9.5v13l10-6.5z' fill='${c.accentText || "#0B0B0C"}'/></svg>`;
    const fav = $('link[rel="icon"]');
    if (fav) fav.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    const meta = $('meta[name="theme-color"]');
    if (meta && c.background) meta.content = c.background;
  }

  /* -------------------------------------------------------------- videos */
  // Turns a share link into something we can embed + a cover image.
  function parseVideo(url, format) {
    url = safeUrl(url);
    if (!url) return null;
    let m;
    if ((m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/))) {
      const id = m[1];
      const vertical = format === "vertical" || /shorts\//.test(url);
      return {
        type: "youtube",
        // enablejsapi lets initPlayers switch YouTube's subtitles off (normal controls stay)
        embed: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1&enablejsapi=1${location.origin.startsWith("http") ? `&origin=${encodeURIComponent(location.origin)}` : ""}`,
        thumb: `https://i.ytimg.com/vi/${id}/${vertical ? "oardefault" : "maxresdefault"}.jpg`,
        thumbFallback: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
      };
    }
    if ((m = url.match(/vimeo\.com\/(?:.*\/)?(\d+)(?:\/([\da-f]+))?/))) {
      return { type: "vimeo", embed: `https://player.vimeo.com/video/${m[1]}?autoplay=1${m[2] ? `&h=${m[2]}` : ""}` };
    }
    if ((m = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/))) {
      return { type: "drive", embed: `https://drive.google.com/file/d/${m[1]}/preview`, thumb: `https://drive.google.com/thumbnail?id=${m[1]}&sz=w1280` };
    }
    if ((m = url.match(/instagram\.com\/(?:reel|reels|p)\/([\w-]+)/))) {
      return { type: "instagram", embed: `https://www.instagram.com/reel/${m[1]}/embed/` };
    }
    if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) return { type: "file", url };
    return { type: "link", url };
  }

  const img = (src, fallback, eager) =>
    src ? `<img src="${esc(safeUrl(src))}" alt="" decoding="async" ${eager ? "" : 'loading="lazy"'} ${fallback ? `data-fallback="${esc(fallback)}"` : ""}>` : "";

  // One video card (cover + play button + length), used by the work grids.
  // No title/client/category = no text under the video at all.
  const isShort = (v) => v.format === "vertical" || v.format === "square";
  function videoCard(v, i, { reveal = true } = {}) {
    const fmt = v.format === "vertical" ? "vertical" : v.format === "square" ? "square" : "horizontal";
    const p = parseVideo(v.url, fmt);
    const thumb = v.thumbnail || p?.thumb || "";
    const sub = [v.client, v.category].filter(Boolean).map(esc).join(" · ");
    const meta = v.title || sub ? `
        <span class="card-meta">
          ${v.title ? `<span class="card-title">${esc(v.title)}</span>` : ""}
          ${sub ? `<span class="card-sub">${sub}</span>` : ""}
        </span>` : "";
    const label = v.title || v.label || `${fmt === "horizontal" ? "long-form" : "short-form"} video ${i + 1}`;
    return `
      <div class="card ${reveal ? "reveal" : ""}" role="button" tabindex="0" aria-label="Play ${esc(label)}" data-cat="${esc(v.category)}" data-video="${esc(v.url || "")}" data-format="${fmt}" data-title="${esc(label)}">
        <span class="thumb ${fmt}">
          <span class="thumb-art" style="--a:${150 + ((i * 37) % 80)}deg;--x:${20 + ((i * 41) % 60)}%;--y:${15 + ((i * 29) % 55)}%"></span>
          ${img(thumb, p?.thumbFallback)}
          <span class="thumb-play">${icon("play")}</span>
          ${v.duration ? `<span class="badge">${esc(v.duration)}</span>` : ""}
        </span>${meta}
      </div>`;
  }

  // The showreel box as a silent preview: every work video slides past slowly and endlessly
  // (long-form row on top, short-form row below), playing its short silent `preview` clip
  // over its cover (initReelPreview). A click goes down to the full videos. Each row's list is repeated so it is always wider than the box,
  // then written out twice so the CSS loop (moving by -50%) joins up seamlessly.
  function reelPreview(videos) {
    const cover = (v) => {
      const fmt = isShort(v) ? "vertical" : "horizontal";
      const p = parseVideo(v.url, fmt);
      const src = v.thumbnail || p?.thumb;
      const clip = safeUrl(v.preview);
      if (!src && !clip) return "";
      return `<span class="rp-item ${fmt}">${img(src, p?.thumbFallback, true)}${clip ? `<video class="rp-video" data-src="${esc(clip)}" muted loop playsinline preload="none" disablepictureinpicture disableremoteplayback tabindex="-1" aria-hidden="true"></video>` : ""}</span>`;
    };
    const row = (list, dir, minCount, secsEach) => {
      if (!list.length) return "";
      let set = [];
      while (set.length < minCount) set = set.concat(list);
      const html = set.map(cover).join("");
      return `
        <span class="rp-row" data-dir="${dir}">
          <span class="rp-track" style="--dur:${(set.length * secsEach).toFixed(1)}s">${html}${html}</span>
        </span>`;
    };
    const long = videos.filter((v) => !isShort(v));
    const short = videos.filter(isShort);
    return `
      <a class="reel reel-preview reveal" href="#work" aria-label="A preview of my work. Go to all videos">
        ${row(long, "left", 4, 10)}
        ${row(short, "right", 8, 3.6)}
      </a>`;
  }

  /* ------------------------------------------------------------ sections */
  const head = (o, cls = "") => `
    <div class="sec-head ${cls} reveal">
      ${o.eyebrow ? `<span class="eyebrow">${esc(o.eyebrow)}</span>` : ""}
      <h2>${rich(o.heading)}</h2>
      ${o.text ? `<p class="lead">${esc(o.text)}</p>` : ""}
    </div>`;

  const bookBtn = (cls = "") => `<a class="btn btn-primary ${cls}" href="#book">${icon("calendar")}<span>${esc(S.booking?.buttonLabel || "Book a Call")}</span></a>`;

  const SECTIONS = {
    hero() {
      const h = S.hero || {};
      const sr = h.showreel || {};
      const v = parseVideo(sr.url, "horizontal");
      const thumb = sr.thumbnail || v?.thumb || "";
      const works = (S.work?.videos || []).filter((x) => x.url || x.thumbnail);
      return `
      <section class="hero ${h.backgroundVideo ? "has-bg" : ""}" aria-label="Introduction">
        ${h.backgroundVideo ? `<video class="hero-bg" src="${esc(safeUrl(h.backgroundVideo))}" autoplay muted loop playsinline aria-hidden="true"></video>` : ""}
        <div class="wrap hero-inner">
          <div class="hero-copy">
            ${h.availability ? `<p class="status reveal"><span class="dot"></span>${esc(h.availability)}</p>` : ""}
            ${h.headline?.includes("\n")
              ? `<h1 class="reveal h1-lines">${rich(h.headline).split("\n").map((l) => `<span class="h1-line">${l}</span>`).join("")}</h1>`
              : `<h1 class="reveal">${rich(h.headline)}</h1>`}
            ${h.subheadline ? `<p class="hero-sub reveal ${isCaps(h.subheadline) ? "caps" : ""}">${esc(h.subheadline)}</p>` : ""}
            <div class="hero-ctas reveal">
              ${h.primaryButton ? `<a class="btn btn-primary btn-glossy btn-lg" href="${esc(safeUrl(h.primaryLink || "#work"))}"><span>${esc(h.primaryButton)}</span>${icon("arrowRight")}</a>` : ""}
              ${h.secondaryButton ? `<a class="btn btn-ghost btn-lg" href="${esc(safeUrl(h.secondaryLink || "#process"))}"><span>${esc(h.secondaryButton)}</span></a>` : ""}
            </div>
            ${trusted()}
          </div>
          ${h.preview && works.length ? reelPreview(works) : `
          <div class="reel reveal" role="button" tabindex="0" data-video="${esc(sr.url || "")}" data-format="horizontal" data-title="${esc(sr.label || "Showreel")}" aria-label="Play ${esc(sr.label || "showreel")}">
            <span class="reel-art">${img(thumb, v?.thumbFallback, true)}</span>
            <span class="play-big" aria-hidden="true">${icon("play")}</span>
          </div>`}
        </div>
      </section>`;
    },

    // Only used if "clients" is added to `sections`; normally the logos sit in the hero.
    clients() {
      const row = trusted();
      return row ? `<section class="section clients"><div class="wrap">${row}</div></section>` : "";
    },

    work() {
      const w = S.work || {};
      const videos = w.videos || [];
      const cats = [...new Set(videos.map((v) => v.category).filter(Boolean))];
      const card = (v, i) => videoCard(v, i);
      const long = videos.filter((v) => v.format !== "vertical" && v.format !== "square");
      const short = videos.filter((v) => v.format === "vertical" || v.format === "square");
      const group = (label, list, cls, offset) => list.length ? `
        <div class="work-group">
          ${label ? `<h3 class="group-label">${esc(label)}</h3>` : ""}
          <div class="${cls}">${list.map((v, i) => card(v, i + offset)).join("")}</div>
        </div>` : "";
      return `
      <section class="section" id="work">
        <div class="wrap">
          ${w.heading ? head(w) : ""}
          ${w.filters !== false && cats.length > 1 ? `
          <div class="filters reveal" role="group" aria-label="Filter videos">
            <button class="chip" type="button" aria-pressed="true" data-filter="*">${esc(w.allLabel || "All")}</button>
            ${cats.map((c) => `<button class="chip" type="button" aria-pressed="false" data-filter="${esc(c)}">${esc(c)}</button>`).join("")}
          </div>` : ""}
          ${group(long.length && short.length ? w.longLabel : "", long, "grid-h", 0)}
          ${group(long.length && short.length ? w.shortLabel : "", short, "grid-v", long.length)}
          <p class="empty" hidden>${esc(w.emptyText || "No videos here yet.")}</p>
        </div>
      </section>`;
    },

    services() {
      const s = S.services || {};
      return `
      <section class="section" id="services">
        <div class="wrap">
          ${head(s)}
          <div class="services-grid">
            ${(s.items || []).map((it) => `
              <article class="service reveal">
                <span class="service-icon">${icon(it.icon)}</span>
                <h3>${esc(it.title)}</h3>
                <p>${esc(it.description)}</p>
                ${(it.features || []).length ? `<ul class="checks">${it.features.map((f) => `<li>${icon("check")}<span>${esc(f)}</span></li>`).join("")}</ul>` : ""}
                ${it.price ? `<p class="price">${esc(it.price)}</p>` : ""}
              </article>`).join("")}
          </div>
          ${s.ctaText ? `<div class="services-cta reveal"><span>${esc(s.ctaText)}</span>${bookBtn("btn-sm")}</div>` : ""}
        </div>
      </section>`;
    },

    // Small step path: a dot travels along a curve from point to point (see initFlow)
    process() {
      const p = S.process || {};
      const steps = p.steps || [];
      if (!steps.length) return "";
      return `
      <section class="section process" id="process">
        <div class="wrap">
          ${head(p, "center")}
          <div class="flow reveal" data-flow>
            <svg class="flow-svg" aria-hidden="true" focusable="false"><defs><linearGradient id="flow-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="flow-grad-a"/><stop offset="1" class="flow-grad-b"/></linearGradient></defs><path class="flow-track"/><path class="flow-fill"/><path class="flow-measure"/></svg>
            <span class="flow-dot" aria-hidden="true"></span>
            <ol class="flow-steps">
              ${steps.map((st, i) => `
                <li class="flow-step">
                  <span class="flow-node">${String(i + 1).padStart(2, "0")}</span>
                  <div class="flow-text"><h3>${esc(st.title)}</h3><p>${esc(st.text)}</p></div>
                </li>`).join("")}
            </ol>
          </div>
        </div>
      </section>`;
    },

    about() {
      const a = S.about || {};
      const c = S.contact || {};
      return `
      <section class="section" id="about">
        <div class="wrap about-grid">
          <div class="about-photo reveal">
            <span class="ph" aria-hidden="true"><b>${esc(initials(S.brand?.name))}</b><small>${esc(a.photoLabel || "")}</small></span>
            ${a.photo ? `<img src="${esc(safeUrl(a.photo))}" alt="${esc(S.brand?.name)}" loading="lazy">` : ""}
          </div>
          <div class="about-text">
            ${a.eyebrow ? `<span class="eyebrow reveal">${esc(a.eyebrow)}</span>` : ""}
            <h2 class="reveal">${rich(a.heading)}</h2>
            ${(a.paragraphs || []).map((t) => `<p class="reveal">${esc(t)}</p>`).join("")}
            ${(a.tools || []).length ? `
              <p class="label reveal">${esc(a.toolsLabel || "")}</p>
              <ul class="tools reveal">${a.tools.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
            ${c.location ? `<p class="location reveal">${icon("pin")}<span>${esc(c.location)}</span></p>` : ""}
          </div>
        </div>
      </section>`;
    },

    testimonials() {
      const t = S.testimonials || {};
      return `
      <section class="section" id="testimonials">
        <div class="wrap">
          ${head(t, "center")}
          <div class="t-stack">
            ${(t.items || []).map((q) => q.image ? `
              <figure class="t-card t-card-img${q.fade ? " t-fade" : ""}"><img src="${esc(safeUrl(q.image))}" alt="${esc(q.alt || (q.name ? `Message from ${q.name}` : "Client review"))}" ${q.width && q.height ? `width="${+q.width}" height="${+q.height}"` : ""} loading="lazy" decoding="async"></figure>` : `
              <figure class="t-card">
                <figcaption class="t-head">
                  <span class="avatar">${esc(initials(q.name))}${q.photo ? `<img src="${esc(safeUrl(q.photo))}" alt="" loading="lazy">` : ""}</span>
                  <span class="t-who"><strong>${esc(q.name)}</strong><small>${esc(q.role)}</small></span>
                  <span class="stars" aria-label="5 out of 5 stars">${icon("star").repeat(5)}</span>
                </figcaption>
                <blockquote class="t-bubble">${esc(q.quote)}</blockquote>
              </figure>`).join("")}
          </div>
        </div>
      </section>`;
    },

    // Instagram / X cards with their logos (sits just before the FAQ)
    socials() {
      const list = (S.socials || []).filter((s) => s.url);
      if (!list.length) return "";
      const fo = S.follow || {};
      const handle = (u) => {
        try { const first = new URL(u).pathname.split("/").filter(Boolean)[0]; return first ? `@${first}` : ""; }
        catch { return ""; }
      };
      return `
      <section class="section socials" id="socials">
        <div class="wrap">
          ${fo.heading ? head(fo, "center") : ""}
          <div class="social-cards">
            ${list.map((s) => {
              const h = s.handle || handle(s.url);
              return `
              <a class="social-card reveal" href="${esc(safeUrl(s.url))}" target="_blank" rel="noopener" aria-label="${esc(s.name)} ${esc(h)} (opens in a new tab)">
                <span class="social-logo ${esc(s.icon)}">${brandLogo(s.icon)}</span>
                <span class="social-text"><strong>${esc(s.name)}</strong>${h ? `<span>${esc(h)}</span>` : ""}</span>
                <span class="social-go" aria-hidden="true">${icon("arrowRight")}</span>
              </a>`;
            }).join("")}
          </div>
        </div>
      </section>`;
    },

    faq() {
      const f = S.faq || {};
      return `
      <section class="section" id="faq">
        <div class="wrap faq-grid">
          <div class="sec-head reveal">
            ${f.eyebrow ? `<span class="eyebrow">${esc(f.eyebrow)}</span>` : ""}
            <h2>${rich(f.heading)}</h2>
            ${f.text ? `<p class="lead">${esc(f.text)}</p>` : ""}
          </div>
          <div class="faq-list reveal">
            ${(f.items || []).map((it, i) => `
              <details ${i === 0 ? "open" : ""}>
                <summary>${esc(it.q)}<span class="plus" aria-hidden="true"></span></summary>
                <p>${esc(it.a)}</p>
              </details>`).join("")}
          </div>
        </div>
      </section>`;
    },

    booking() {
      const b = S.booking || {};
      const url = safeUrl(b.url);
      return `
      <section class="section" id="book">
        <div class="wrap">
          <div class="book-card reveal">
            <div class="book-info">
              ${b.eyebrow ? `<span class="eyebrow">${esc(b.eyebrow)}</span>` : ""}
              <h2>${rich(b.heading)}</h2>
              ${b.text ? `<p class="lead">${esc(b.text)}</p>` : ""}
              ${(b.points || []).length ? `<ul class="checks">${b.points.map((p) => `<li>${icon("check")}<span>${esc(p)}</span></li>`).join("")}</ul>` : ""}
              ${quickButtons() ? `<p class="label">${esc(b.directLabel || "")}</p><div class="quick">${quickButtons()}</div>` : ""}
            </div>
            <div class="book-cal" ${url ? `data-booking-url="${esc(url)}"` : ""}>
              ${url ? `<div class="cal-loading">Loading calendar…</div>` : placeholderCalendar()}
            </div>
          </div>
        </div>
      </section>`;
    }
  };

  // Round overlapping client logos + a line of text (sits under the hero buttons)
  function trusted() {
    const c = S.clients || {};
    const logos = (c.logos || []).filter((l) => l.image);
    if (!logos.length) return "";
    return `
      <div class="trusted reveal">
        <span class="trusted-logos">
          ${logos.map((l) => `<span class="trusted-logo" title="${esc(l.name)}"><img src="${esc(safeUrl(l.image))}" alt="${esc(l.name)}" decoding="async"></span>`).join("")}
        </span>
        ${c.heading ? `<span class="trusted-text">${esc(c.heading)}</span>` : ""}
      </div>`;
  }

  function quickButtons() {
    const c = S.contact || {};
    const btn = (href, ic, label, sub, external) => `
      <a class="quick-btn" href="${esc(href)}" ${external ? 'target="_blank" rel="noopener"' : ""}>
        <span class="quick-icon">${icon(ic)}</span>
        <span><strong>${esc(label)}</strong>${sub ? `<small>${esc(sub)}</small>` : ""}</span>
        ${icon("arrowRight", "arrow")}
      </a>`;
    return [
      c.phone && btn(`tel:${digits(c.phone)}`, "phone", c.callLabel || "Call now", c.showNumbers ? c.phone : ""),
      c.whatsapp && btn(waLink(), "whatsapp", c.whatsappLabel || "WhatsApp", c.showNumbers ? c.whatsapp : "", true),
      c.email && btn(`mailto:${c.email}`, "mail", c.emailLabel || "Email", c.email)
    ].filter(Boolean).join("");
  }

  // Shown until a real Calendly / Cal.com link is added in config.js.
  function placeholderCalendar() {
    const b = S.booking || {};
    const days = [];
    const d = new Date();
    while (days.length < 5) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0) days.push(new Date(d));
    }
    const wd = new Intl.DateTimeFormat(undefined, { weekday: "short" });
    const mon = new Intl.DateTimeFormat(undefined, { month: "long", year: "numeric" });
    const times = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30"];
    return `
      <div class="cal-ph">
        <div class="cal-ph-head">
          <span class="quick-icon">${icon("calendar")}</span>
          <span><strong>${esc(b.callName)}</strong><small>${esc(b.callDetails)}</small></span>
        </div>
        <div class="cal-body" inert aria-hidden="true">
          <p class="label">${esc(mon.format(days[0]))}</p>
          <div class="cal-days">${days.map((x, i) => `<span class="cal-day${i === 1 ? " on" : ""}"><small>${esc(wd.format(x))}</small><b>${x.getDate()}</b></span>`).join("")}</div>
          <p class="label">Available times</p>
          <div class="cal-times">${times.map((t, i) => `<span class="cal-time${i === 1 ? " on" : ""}">${t}</span>`).join("")}</div>
          <span class="btn btn-primary cal-confirm">Confirm ${times[1]}</span>
        </div>
        <p class="cal-note">${icon("calendar")}<span><strong>Preview only.</strong> Your real booking calendar (Calendly or Cal.com) appears here once the link is added.</span></p>
      </div>`;
  }

  /* ---------------------------------------------------------- nav/footer */
  function renderNav() {
    const b = S.brand || {};
    const n = S.nav || {};
    const email = S.contact?.email;
    const links = Object.entries(n.links || {}).map(([k, label]) => {
      if (k === "email") return email ? `<a class="nav-email" href="mailto:${esc(email)}">${esc(label)}</a>` : "";
      return S.sections.includes(k) ? `<a href="#${k}">${esc(label)}</a>` : "";
    }).join("");
    const avatar = safeUrl(b.avatar || S.about?.photo || "");
    $("#nav").innerHTML = `
      <div class="nav-inner">
        <a class="brand ${b.logo ? "has-img" : ""}" href="#top" aria-label="${esc(b.name)}, back to top">
          ${b.logo ? `<img class="brand-logo" src="${esc(safeUrl(b.logo))}" alt="">` : ""}
          <span class="brand-avatar" aria-hidden="true">${esc(initials(b.name))}${avatar ? `<img src="${esc(avatar)}" alt="">` : ""}</span>
          <span class="brand-name">${rich(b.wordmark || b.name)}</span>
        </a>
        <nav class="nav-links" id="nav-links" aria-label="Main">${links}</nav>
        <div class="nav-actions">
          <a class="btn btn-primary btn-glossy nav-cta" href="#book">${esc(n.button || S.booking?.buttonLabel || "Contact us")}</a>
          <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="Open menu">${icon("menu")}</button>
        </div>
      </div>`;
  }

  function renderFooter() {
    const f = S.footer || {};
    const b = S.brand || {};
    const c = S.contact || {};
    // the "socials" section shows these above the FAQ, so the footer skips them then
    const socials = (S.sections || []).includes("socials") ? [] : (S.socials || []).filter((s) => s.url);
    const name = b.name || "";
    $("#footer").innerHTML = `
      <div class="wrap">
        <div class="footer-top">
          <div class="footer-cta reveal">
            ${f.tagline ? `<h2>${rich(f.tagline)}</h2>` : ""}
          </div>
          <div class="footer-cols reveal">
            <div>
              <p class="label">${esc(f.contactLabel || "Contact")}</p>
              ${c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : ""}
              ${c.phone ? `<a href="tel:${esc(digits(c.phone))}">${esc(c.phone)}</a>` : ""}
              ${c.whatsapp ? `<a href="${esc(waLink())}" target="_blank" rel="noopener">${esc(c.whatsappLabel || "WhatsApp")}</a>` : ""}
            </div>
            ${socials.length ? `
            <div>
              <p class="label">${esc(f.socialLabel || "Follow")}</p>
              ${socials.map((s) => `<a href="${esc(safeUrl(s.url))}" target="_blank" rel="noopener">${icon(s.icon)}${esc(s.name)}</a>`).join("")}
            </div>` : ""}
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} ${esc(name)}. ${esc(f.note || "")}</span>
          <a href="#top">${esc(f.backToTop || "Back to top")} ${icon("arrowUp")}</a>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------- interactions */
  function wireImages() {
    $$("img").forEach((im) => {
      const fail = () => {
        const fb = im.dataset.fallback;
        if (fb) { delete im.dataset.fallback; im.src = fb; return; }
        im.parentElement?.classList.remove("has-img");
        im.remove();
      };
      // images fade in softly once loaded
      im.classList.add("fade");
      const shown = () => im.classList.add("loaded");
      im.addEventListener("error", fail);
      im.addEventListener("load", () => {
        // YouTube serves a tiny grey image when a high-res cover doesn't exist
        if (im.src.includes("ytimg.com") && im.naturalWidth <= 120) return fail();
        shown();
      });
      if (im.complete && im.naturalWidth) shown();
    });
  }

  /* ------------------------------------------------------ smooth motion */
  // Gliding mouse-wheel scroll (like Apple / Framer sites). Touch screens keep
  // their native scrolling, which is already smooth.
  function initSmoothScroll() {
    if (reduceMotion || T.effects?.smoothScroll === false) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    root.classList.add("smooth-scroll");

    const maxY = () => document.documentElement.scrollHeight - window.innerHeight;
    const clamp = (y) => Math.max(0, Math.min(maxY(), y));
    let lastSet = null;
    const set = (y) => { window.scrollTo({ top: y, behavior: "instant" }); lastSet = window.scrollY; };
    let current = window.scrollY, target = current, raf = 0, last = 0;
    let tween = null;   // { from, to, start, dur } for clicks on menu links

    const frame = (now) => {
      // something else moved the page (keyboard, scrollbar, find-in-page): let it win
      if (lastSet !== null && Math.abs(window.scrollY - lastSet) > 3) {
        current = target = window.scrollY;
        tween = null; raf = 0; last = 0; lastSet = null;
        return;
      }
      const dt = Math.min(64, now - (last || now)) || 16.7;
      last = now;
      if (tween) {
        const t = Math.min(1, (now - tween.start) / tween.dur);
        const e = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);   // expo-out
        current = tween.from + (tween.to - tween.from) * e;
        target = current;
        if (t === 1) tween = null;
      } else {
        current += (target - current) * (1 - Math.pow(1 - 0.09, dt / 16.7));
        if (Math.abs(target - current) < 0.4) current = target;
      }
      set(current);
      if (tween || current !== target) raf = requestAnimationFrame(frame);
      else { raf = 0; last = 0; lastSet = null; }
    };
    const run = () => { if (!raf) raf = requestAnimationFrame(frame); };

    window.addEventListener("wheel", (e) => {
      if (e.ctrlKey || e.defaultPrevented) return;                // pinch-zoom
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;        // sideways scrolling
      if ($("dialog[open]") || $("#nav.open")) return;
      if (e.target.closest("[data-native-scroll]")) return;
      e.preventDefault();
      if (!raf) current = target = window.scrollY;
      tween = null;
      const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1;
      target = clamp(target + e.deltaY * unit);
      run();
    }, { passive: false });

    // keyboard, scrollbar dragging, find-in-page… keep our position in sync
    window.addEventListener("scroll", () => { if (!raf) current = target = window.scrollY; }, { passive: true });

    // in-page links glide to their section
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || e.defaultPrevented) return;
      const id = a.getAttribute("href");
      const el = id === "#" || id === "#top" ? document.body : document.getElementById(id.slice(1));
      if (!el) return;
      e.preventDefault();
      const pad = el === document.body ? 0 : parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const to = clamp(el.getBoundingClientRect().top + window.scrollY - pad);
      const dist = Math.abs(to - window.scrollY);
      current = window.scrollY;
      tween = { from: current, to, start: performance.now(), dur: Math.min(1600, 700 + dist * 0.12) };
      run();
    });
  }

  // Scroll-linked touches: the headline drifts up and fades as you leave it,
  // and the showreel grows gently into place as it comes into view.
  function initScrollFx() {
    if (!root.classList.contains("fx-anim")) return;
    const copy = $(".hero-copy");
    const reel = $(".reel");
    if (!copy && !reel) return;
    let queued = false;
    const update = () => {
      queued = false;
      const vh = window.innerHeight;
      if (copy) {
        const p = Math.min(1, Math.max(0, window.scrollY / (vh * 0.8)));
        copy.style.transform = `translate3d(0, ${(-p * 48).toFixed(2)}px, 0)`;
        copy.style.opacity = (1 - p * 0.7).toFixed(3);
      }
      if (reel) {
        const top = reel.offsetTop - window.scrollY;
        const p = Math.min(1, Math.max(0, (vh - top) / (vh * 0.85)));
        reel.style.transform = `scale(${(0.88 + 0.12 * p).toFixed(4)})`;
      }
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    update();
  }

  function initNav() {
    const nav = $("#nav");
    const btn = $(".menu-btn", nav);
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const setOpen = (open) => {
      nav.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      btn.innerHTML = icon(open ? "close" : "menu");
    };
    btn.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
    $$("a", nav).forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) setOpen(false); });
  }

  // Keep the header on one line like desktop. If it doesn't fit, tuck things away in
  // this order: the "Email" link, then the name, and only then use a menu button.
  function fitNav() {
    const nav = $("#nav");
    const inner = $(".nav-inner", nav);
    if (!inner) return;
    const steps = [[], ["hide-email"], ["hide-email", "hide-name"], ["compact"], ["compact", "hide-name"]];
    const fits = () => {
      const cs = getComputedStyle(inner);
      const avail = inner.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const kids = [...inner.children].filter((el) => {
        const s = getComputedStyle(el);
        return s.display !== "none" && s.position !== "absolute";
      });
      const gap = parseFloat(cs.columnGap) || 0;
      const need = kids.reduce((sum, el) => sum + el.getBoundingClientRect().width, 0) + gap * Math.max(0, kids.length - 1);
      return need <= avail + 0.5;
    };
    const all = ["hide-email", "hide-name", "compact"];
    for (const step of steps) {
      nav.classList.remove(...all);
      nav.classList.add(...step);
      if (fits()) break;
    }
    if (!nav.classList.contains("compact")) {
      nav.classList.remove("open");
      const btn = $(".menu-btn", nav);
      if (btn) { btn.setAttribute("aria-expanded", "false"); btn.innerHTML = icon("menu"); }
    }
  }

  // Headline written on separate lines (\n in config) keeps exactly those lines on every
  // screen, like desktop. styles.css sizes it to the phone's width; this only shrinks it a
  // little more if a line would still stick out (other fonts, very narrow phones).
  function fitHeadline() {
    const h1 = $(".hero h1.h1-lines");
    if (!h1) return;
    h1.style.fontSize = "";
    const box = h1.closest(".wrap");
    const cs = getComputedStyle(box);
    const room = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const widest = Math.max(...$$(".h1-line", h1).map((l) => l.scrollWidth));
    if (room > 0 && widest > room) {
      h1.style.fontSize = `${(parseFloat(getComputedStyle(h1).fontSize) * room / widest * 0.98).toFixed(2)}px`;
    }
  }

  function initFitNav() {
    const fit = () => { fitNav(); fitHeadline(); };
    fit();
    let queued = false;
    window.addEventListener("resize", () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; fit(); });
    });
    if (document.fonts?.ready) document.fonts.ready.then(fit);
  }

  function initFilters() {
    const chips = $$("#work .chip");
    chips.forEach((chip) => chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      $$("#work .card").forEach((card) => { card.hidden = !(f === "*" || card.dataset.cat === f); });
      $$("#work .work-group").forEach((g) => { g.hidden = !$(".card:not([hidden])", g); });
      const empty = $("#work .empty");
      if (empty) empty.hidden = !!$("#work .card:not([hidden])");
    }));
  }

  // Videos play right inside their own card or frame (no popup). Only one plays at a
  // time, and a video stops by itself when it scrolls out of view.
  function initPlayers() {
    let current = null;   // { el, box, html, io }
    const ytSend = (frame, msg) => frame.contentWindow?.postMessage(JSON.stringify(msg), "https://www.youtube.com");
    const ytCaptionsOff = (frame) => ytSend(frame, { event: "command", func: "unloadModule", args: ["captions"] });
    // when a video first starts playing (which can take a while on slow internet), hide its subtitles
    window.addEventListener("message", (e) => {
      if (e.origin !== "https://www.youtube.com" || !current) return;
      const frame = $("iframe.inline-player", current.box);
      if (!frame || e.source !== frame.contentWindow || frame.dataset.ccOff) return;
      let d;
      try { d = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch { return; }
      const state = d?.event === "onStateChange" ? d.info : d?.event === "infoDelivery" ? d.info?.playerState : undefined;
      if (state === 1) {
        frame.dataset.ccOff = "1";
        ytCaptionsOff(frame);
        setTimeout(() => ytCaptionsOff(frame), 700);
      }
    });

    const stop = () => {
      if (!current) return;
      const { el, box, html, io } = current;
      io?.disconnect();
      box.innerHTML = html;               // put the cover image + play button back
      el.classList.remove("playing");
      el.setAttribute("role", "button");
      el.tabIndex = 0;
      current = null;
    };

    const play = (el) => {
      if (el.classList.contains("playing")) return;
      const p = parseVideo(el.dataset.video, el.dataset.format);
      if (p?.type === "link") { window.open(p.url, "_blank", "noopener"); return; }

      // no link yet: a short note inside the card
      if (!p) {
        if ($(".inline-msg", el)) return;
        const box = $(".thumb", el) || el;
        box.insertAdjacentHTML("beforeend", `<span class="inline-msg">${icon("play")}<strong>Video coming soon</strong></span>`);
        setTimeout(() => $(".inline-msg", el)?.remove(), 2200);
        return;
      }

      stop();
      const box = $(".thumb", el) || el;
      const html = box.innerHTML;
      const title = esc(el.dataset.title || "Video");
      box.innerHTML = p.type === "file"
        ? `<video class="inline-player" src="${esc(p.url)}" controls autoplay playsinline></video>`
        : `<iframe class="inline-player" src="${esc(p.embed)}" title="${title}" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe>`;
      el.classList.add("playing");
      // YouTube subtitles start switched off; visitors can still turn them on with the CC button
      const frame = $("iframe.inline-player", box);
      if (p.type === "youtube" && frame) {
        frame.addEventListener("load", () => {
          ytSend(frame, { event: "listening", id: 1, channel: "widget" });
          [800, 2000, 4000].forEach((ms) => setTimeout(() => ytCaptionsOff(frame), ms));
        }, { once: true });
      }
      el.removeAttribute("role");
      el.removeAttribute("tabindex");

      let io = null;
      if ("IntersectionObserver" in window) {
        io = new IntersectionObserver((e) => { if (!e[0].isIntersecting && current?.el === el) stop(); }, { threshold: 0 });
        setTimeout(() => io.observe(el), 300);
      }
      current = { el, box, html, io };
    };

    document.addEventListener("click", (e) => {
      const el = e.target.closest("[data-video]");
      if (!el || el.classList.contains("playing")) return;
      e.preventDefault();
      play(el);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const el = e.target.closest?.("[data-video][role='button']");
      if (!el) return;
      e.preventDefault();
      play(el);
    });
  }

  // Silent clips in the showreel preview play only while they're actually in view (inside the
  // box and on screen), so only a few play at once and the rest don't download yet. Skipped for
  // reduced motion and data-saver, where the covers stay.
  function initReelPreview() {
    const vids = $$(".rp-video");
    if (!vids.length) return;
    if (!root.classList.contains("fx-anim") || navigator.connection?.saveData || !("IntersectionObserver" in window)) {
      vids.forEach((v) => v.remove());
      return;
    }
    const start = (v) => {
      if (!v.src) { v.src = v.dataset.src; v.preload = "auto"; }
      v.muted = true;
      const p = v.play();
      if (p) p.catch(() => {});   // e.g. iPhone Low Power Mode: the cover just stays
    };
    vids.forEach((v) => {
      v.addEventListener("playing", () => v.classList.add("on"), { once: true });
      v.addEventListener("error", () => v.remove());
    });
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) start(e.target);
      else if (!e.target.paused) e.target.pause();
    }), { threshold: 0.01 });
    vids.forEach((v) => io.observe(v));
  }

  function initBooking() {
    const el = $(".book-cal[data-booking-url]");
    if (!el) return;
    const url = el.dataset.bookingUrl;
    const c = T.colors || {};
    const hex = (v) => (/^#[\da-f]{6}$/i.test(v || "") ? v.slice(1) : null);
    const sep = url.includes("?") ? "&" : "?";
    const load = () => {
      if (/calendly\.com/i.test(url)) {
        const q = new URLSearchParams({ hide_gdpr_banner: "1" });
        if (hex(c.surface)) q.set("background_color", hex(c.surface));
        if (hex(c.text)) q.set("text_color", hex(c.text));
        if (hex(c.accent)) q.set("primary_color", hex(c.accent));
        el.innerHTML = `<div class="calendly-inline-widget" data-url="${esc(url + sep + q)}"></div>`;
        const s = document.createElement("script");
        s.src = "https://assets.calendly.com/assets/external/widget.js";
        s.async = true;
        document.body.appendChild(s);
      } else {
        let src = url;
        if (/cal\.com/i.test(url)) src += `${sep}embed=true&theme=${root.dataset.mode}`;
        el.innerHTML = `<iframe src="${esc(src)}" title="Book a call" loading="lazy"></iframe>`;
      }
    };
    if (!("IntersectionObserver" in window)) return load();
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); load(); }
    }, { rootMargin: "800px 0px" });
    io.observe(el);
  }

  // Process path: builds a curve through the numbered points, then loops a dot
  // along it — pausing at each point and lighting that step up.
  function initFlow() {
    const flow = $("[data-flow]");
    if (!flow) return;
    const svg = $(".flow-svg", flow);
    const [track, fill, measure] = $$("path", svg);
    const dot = $(".flow-dot", flow);
    const steps = $$(".flow-step", flow);
    const n = steps.length;
    let len = 0;
    let stops = [0];
    let state = { dist: 0, reached: 0 };

    const render = (s) => {
      state = s;
      if (!len) return;
      const p = fill.getPointAtLength(Math.min(s.dist, len));
      dot.style.transform = `translate(${p.x}px, ${p.y}px)`;
      fill.style.strokeDashoffset = String(len - s.dist);
      steps.forEach((el, i) => el.classList.toggle("on", i <= s.reached));
    };

    const build = () => {
      const box = flow.getBoundingClientRect();
      if (!box.width || n < 2) return;
      svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
      const pts = steps.map((el) => {
        const r = $(".flow-node", el).getBoundingClientRect();
        return [r.left - box.left + r.width / 2, r.top - box.top + r.height / 2];
      });
      let d = `M${pts[0][0]} ${pts[0][1]}`;
      stops = [0];
      for (let i = 1; i < n; i++) {
        const [x1, y1] = pts[i - 1];
        const [x2, y2] = pts[i];
        if (Math.abs(x2 - x1) >= Math.abs(y2 - y1)) {
          const mx = (x1 + x2) / 2;
          d += ` C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
        } else {
          const my = (y1 + y2) / 2;
          d += ` C${x1} ${my} ${x2} ${my} ${x2} ${y2}`;
        }
        measure.setAttribute("d", d);
        stops.push(measure.getTotalLength());
      }
      track.setAttribute("d", d);
      fill.setAttribute("d", d);
      len = fill.getTotalLength();
      fill.style.strokeDasharray = String(len);
      render({ dist: stops[state.reached] ?? 0, reached: state.reached });
    };

    build();
    if ("ResizeObserver" in window) new ResizeObserver(build).observe(flow);
    else window.addEventListener("resize", build);
    if (n < 2) { steps.forEach((el) => el.classList.add("on")); return; }
    flow.classList.add("flow-ready");
    if (reduceMotion) { render({ dist: len, reached: n - 1 }); return; }

    const MOVE = 1100, PAUSE = 700, HOLD = 2400, FADE = 450;
    const cycle = PAUSE + (n - 1) * (MOVE + PAUSE) + HOLD;
    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const at = (t) => {
      if (t < PAUSE) return { dist: 0, reached: 0 };
      t -= PAUSE;
      for (let i = 0; i < n - 1; i++) {
        if (t < MOVE) return { dist: stops[i] + (stops[i + 1] - stops[i]) * ease(t / MOVE), reached: i };
        t -= MOVE;
        if (t < PAUSE) return { dist: stops[i + 1], reached: i + 1 };
        t -= PAUSE;
      }
      return { dist: len, reached: n - 1 };
    };

    let running = false, start = 0, elapsed = 0, raf = 0;
    const tick = (now) => {
      if (!running) return;
      const t = (now - start) % cycle;
      flow.classList.toggle("fade", t > cycle - FADE);
      render(at(t));
      raf = requestAnimationFrame(tick);
    };
    const play = () => { if (running) return; running = true; start = performance.now() - elapsed; raf = requestAnimationFrame(tick); };
    const pause = () => { if (!running) return; running = false; cancelAnimationFrame(raf); elapsed = performance.now() - start; };
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((e) => (e[0].isIntersecting ? play() : pause()), { threshold: 0.2 }).observe(flow);
    } else play();
  }

  function initReveal() {
    const els = $$(".reveal");
    if (!root.classList.contains("fx-anim") || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    els.forEach((el) => {
      const sibs = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
      el.style.setProperty("--d", sibs.indexOf(el) % 4);
    });
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    els.forEach((el) => io.observe(el));
  }

  function initWhatsApp() {
    const el = $("#wa-float");
    const link = waLink();
    if (!el || !link || S.contact?.floatingWhatsApp === false) return;
    el.href = link;
    el.innerHTML = icon("whatsapp");
    el.hidden = false;
  }

  /* ---------------------------------------------------------------- go! */
  applyTheme();
  renderNav();
  $("#main").innerHTML = (S.sections || []).map((k) => (SECTIONS[k] ? SECTIONS[k]() : "")).join("");
  renderFooter();
  wireImages();
  initNav();
  initFitNav();
  initFilters();
  initPlayers();
  initReelPreview();
  initBooking();
  initSmoothScroll();
  initScrollFx();
  initFlow();
  initWhatsApp();
  initReveal();
})();
