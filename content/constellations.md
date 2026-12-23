---
title: Созвездия — Earthly Journey
unlisted: true
---

<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;600&family=Comfortaa:wght@400;600&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=JetBrains+Mono:wght@400;600&family=Kurale&family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,600;1,7..72,400&family=Marck+Script&family=Oswald:wght@400;600&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet" />

<style>
.ej-constellations-dynamic {
  position: relative;
  overflow-x: hidden;
  --ej-r-bg: #0f131e;
  --ej-bg-backdrop: none;
  --ej-bg-tint: transparent;
  --ej-card-bg: rgba(14, 18, 29, 0.56);
  --ej-ctrl-bg: rgba(14, 18, 29, 0.64);
  --ej-r-text: #ebe6da;
  --ej-r-heading: #f6e8c9;
  --ej-r-accent: #d4af6a;
  --ej-r-muted: #b0aa9d;
  --ej-r-border: rgba(212, 175, 106, 0.36);
  --ej-r-code-bg: rgba(212, 175, 106, 0.14);
  --ej-r-quote-bg: rgba(255, 255, 255, 0.05);
  --ej-r-scheme: dark;
  --ej-r-font: inherit;
}

.ej-constellations-dynamic::before {
  content: "";
  position: fixed;
  inset: 0;
  background: var(--ej-bg-tint);
  backdrop-filter: var(--ej-bg-backdrop);
  -webkit-backdrop-filter: var(--ej-bg-backdrop);
  pointer-events: none;
  z-index: 0;
  transition: backdrop-filter 0.25s ease, background 0.25s ease;
}

.ej-constellations-dynamic[data-reader-theme="light"] {
  --ej-r-bg: #f4f1ea;
  --ej-bg-backdrop: invert(0.88) hue-rotate(180deg) saturate(0.75) brightness(1.06);
  --ej-bg-tint: rgba(255, 252, 246, 0.18);
  --ej-card-bg: rgba(255, 252, 246, 0.54);
  --ej-ctrl-bg: rgba(255, 252, 246, 0.66);
  --ej-r-text: #1c1914;
  --ej-r-heading: #12100d;
  --ej-r-accent: #825d21;
  --ej-r-muted: #453f34;
  --ej-r-border: rgba(130, 93, 33, 0.42);
  --ej-r-code-bg: rgba(130, 93, 33, 0.12);
  --ej-r-quote-bg: rgba(28, 25, 20, 0.06);
  --ej-r-scheme: light;
}
.ej-constellations-dynamic[data-reader-theme="invert"] {
  --ej-r-bg: #eef2f7;
  --ej-bg-backdrop: invert(0.95) hue-rotate(180deg) contrast(1.05);
  --ej-bg-tint: rgba(255, 255, 255, 0.08);
  --ej-card-bg: rgba(245, 248, 252, 0.5);
  --ej-ctrl-bg: rgba(245, 248, 252, 0.62);
  --ej-r-text: #111622;
  --ej-r-heading: #070a10;
  --ej-r-accent: #1d4e89;
  --ej-r-muted: #384152;
  --ej-r-border: rgba(29, 78, 137, 0.38);
  --ej-r-code-bg: rgba(29, 78, 137, 0.12);
  --ej-r-quote-bg: rgba(17, 22, 34, 0.06);
  --ej-r-scheme: light;
}
.ej-constellations-dynamic[data-reader-theme="sepia"] {
  --ej-r-bg: #261d14;
  --ej-bg-backdrop: sepia(0.88) brightness(0.82) contrast(1.06);
  --ej-bg-tint: rgba(64, 42, 18, 0.18);
  --ej-card-bg: rgba(38, 28, 18, 0.58);
  --ej-ctrl-bg: rgba(38, 28, 18, 0.68);
  --ej-r-text: #f0e1c6;
  --ej-r-heading: #ffe9be;
  --ej-r-accent: #e0a95c;
  --ej-r-muted: #cbb796;
  --ej-r-border: rgba(224, 169, 92, 0.38);
  --ej-r-code-bg: rgba(224, 169, 92, 0.14);
  --ej-r-quote-bg: rgba(255, 233, 190, 0.06);
  --ej-r-scheme: dark;
}
.ej-constellations-dynamic[data-reader-theme="aurora"] {
  --ej-r-bg: #0c1b1d;
  --ej-bg-backdrop: hue-rotate(115deg) saturate(1.45) brightness(0.92);
  --ej-bg-tint: rgba(10, 42, 46, 0.16);
  --ej-card-bg: rgba(10, 29, 32, 0.56);
  --ej-ctrl-bg: rgba(10, 29, 32, 0.66);
  --ej-r-text: #ddf3ef;
  --ej-r-heading: #c6fff4;
  --ej-r-accent: #5eead4;
  --ej-r-muted: #9ec5bf;
  --ej-r-border: rgba(94, 234, 212, 0.35);
  --ej-r-code-bg: rgba(94, 234, 212, 0.13);
  --ej-r-quote-bg: rgba(94, 234, 212, 0.06);
  --ej-r-scheme: dark;
}
.ej-constellations-dynamic[data-reader-theme="mars"] {
  --ej-r-bg: #1c1012;
  --ej-bg-backdrop: hue-rotate(-58deg) saturate(1.55) brightness(0.86);
  --ej-bg-tint: rgba(58, 16, 20, 0.18);
  --ej-card-bg: rgba(31, 16, 18, 0.58);
  --ej-ctrl-bg: rgba(31, 16, 18, 0.68);
  --ej-r-text: #f3e2de;
  --ej-r-heading: #ffd7cc;
  --ej-r-accent: #f08c70;
  --ej-r-muted: #cca9a0;
  --ej-r-border: rgba(240, 140, 112, 0.36);
  --ej-r-code-bg: rgba(240, 140, 112, 0.14);
  --ej-r-quote-bg: rgba(240, 140, 112, 0.06);
  --ej-r-scheme: dark;
}
.ej-constellations-dynamic[data-reader-theme="ether"] {
  --ej-r-bg: #161124;
  --ej-bg-backdrop: hue-rotate(48deg) saturate(1.55) brightness(0.92);
  --ej-bg-tint: rgba(38, 18, 66, 0.16);
  --ej-card-bg: rgba(24, 17, 42, 0.56);
  --ej-ctrl-bg: rgba(24, 17, 42, 0.66);
  --ej-r-text: #eae3f7;
  --ej-r-heading: #efe5ff;
  --ej-r-accent: #c4a1ff;
  --ej-r-muted: #b6aacd;
  --ej-r-border: rgba(196, 161, 255, 0.36);
  --ej-r-code-bg: rgba(196, 161, 255, 0.13);
  --ej-r-quote-bg: rgba(196, 161, 255, 0.06);
  --ej-r-scheme: dark;
}
.ej-constellations-dynamic[data-reader-theme="mono"] {
  --ej-r-bg: #141414;
  --ej-bg-backdrop: grayscale(1) contrast(1.18) brightness(0.9);
  --ej-bg-tint: rgba(0, 0, 0, 0.12);
  --ej-card-bg: rgba(20, 20, 20, 0.58);
  --ej-ctrl-bg: rgba(20, 20, 20, 0.68);
  --ej-r-text: #ededed;
  --ej-r-heading: #ffffff;
  --ej-r-accent: #c8c8c8;
  --ej-r-muted: #a6a6a6;
  --ej-r-border: rgba(255, 255, 255, 0.3);
  --ej-r-code-bg: rgba(255, 255, 255, 0.1);
  --ej-r-quote-bg: rgba(255, 255, 255, 0.05);
  --ej-r-scheme: dark;
}
.ej-constellations-dynamic[data-reader-theme="slate"] {
  --ej-r-bg: #1a1f28;
  --ej-bg-backdrop: grayscale(0.58) brightness(0.84) contrast(1.04);
  --ej-bg-tint: rgba(22, 28, 38, 0.16);
  --ej-card-bg: rgba(28, 34, 44, 0.58);
  --ej-ctrl-bg: rgba(28, 34, 44, 0.68);
  --ej-r-text: #dce2ec;
  --ej-r-heading: #f2f5fa;
  --ej-r-accent: #c8a96e;
  --ej-r-muted: #a3aec0;
  --ej-r-border: rgba(200, 169, 110, 0.32);
  --ej-r-code-bg: rgba(255, 255, 255, 0.08);
  --ej-r-quote-bg: rgba(255, 255, 255, 0.04);
  --ej-r-scheme: dark;
}

.ej-constellations-dynamic,
.ej-constellations-dynamic .ej-title,
.ej-constellations-dynamic .ej-subtitle,
.ej-constellations-dynamic .ej-card-title,
.ej-constellations-dynamic .ej-card-desc,
.ej-constellations-dynamic .ej-const-meta,
.ej-constellations-dynamic .ej-back-link,
.ej-constellations-dynamic .ej-auth-btn,
.ej-constellations-dynamic .ej-user-pill,
.ej-constellations-dynamic .ej-user-pill button,
.ej-constellations-dynamic .ej-action-btn,
.ej-constellations-dynamic .ej-cta,
.ej-constellations-dynamic .ej-sort-label,
.ej-constellations-dynamic .ej-const-select,
.ej-constellations-dynamic .ej-pref-select,
.ej-constellations-dynamic .ej-const-status,
.ej-constellations-dynamic .ej-const-preview-item {
  font-family: var(--ej-r-font) !important;
}

.ej-constellations-dynamic .ej-topbar {
  position: relative;
  z-index: 50;
  display: flex;
  justify-content: space-between;
  align-items: center !important;
  gap: 0.75rem;
}
.ej-constellations-dynamic .ej-topbar-right {
  display: flex;
  align-items: center !important;
  gap: 0.55rem;
  flex-wrap: wrap;
  justify-content: flex-end;
  position: relative;
  z-index: 51;
  margin: 0 !important;
  padding: 0 !important;
}
.ej-constellations-dynamic .ej-prefs-bar {
  display: inline-flex;
  align-items: center !important;
  gap: 0.4rem;
  flex-wrap: wrap;
  margin: 0 !important;
  padding: 0 !important;
}
.ej-constellations-dynamic .ej-auth-bar,
.ej-constellations-dynamic .ej-user-pill {
  margin: 0 !important;
  align-self: center !important;
}
.ej-constellations-dynamic .ej-const-wrap {
  position: relative;
  z-index: 1;
  width: 100%;
  box-sizing: border-box;
}

.ej-constellations-dynamic .ej-title,
.ej-constellations-dynamic .ej-card-title,
.ej-constellations-dynamic .ej-const-author-name {
  color: var(--ej-r-heading) !important;
}
.ej-constellations-dynamic .ej-small-star,
.ej-constellations-dynamic .ej-card-go,
.ej-constellations-dynamic .ej-const-more {
  color: var(--ej-r-accent) !important;
}
.ej-constellations-dynamic .ej-line {
  background: var(--ej-r-border) !important;
}
.ej-constellations-dynamic .ej-subtitle,
.ej-constellations-dynamic .ej-card-desc,
.ej-constellations-dynamic .ej-sort-label,
.ej-constellations-dynamic .ej-const-status,
.ej-constellations-dynamic .ej-const-meta,
.ej-constellations-dynamic .ej-const-author-meta {
  color: var(--ej-r-muted) !important;
}
.ej-constellations-dynamic .ej-card {
  background: var(--ej-card-bg) !important;
  border-color: var(--ej-r-border) !important;
  color: var(--ej-r-text) !important;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}
.ej-constellations-dynamic .ej-card:hover {
  border-color: var(--ej-r-accent) !important;
}
.ej-constellations-dynamic .ej-back-link,
.ej-constellations-dynamic .ej-auth-btn,
.ej-constellations-dynamic .ej-user-pill,
.ej-constellations-dynamic .ej-action-btn,
.ej-constellations-dynamic .ej-cta,
.ej-constellations-dynamic .ej-const-select,
.ej-constellations-dynamic .ej-pref-select {
  background: var(--ej-ctrl-bg) !important;
  color: var(--ej-r-text) !important;
  border-color: var(--ej-r-border) !important;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}
.ej-constellations-dynamic .ej-pref-select {
  appearance: none;
  border-width: 1px;
  border-style: solid;
  border-radius: 3px;
  padding: 0.36rem 0.65rem;
  font-size: 0.74rem;
  line-height: 1.25;
  margin: 0;
  cursor: pointer;
  outline: none;
}
.ej-constellations-dynamic .ej-user-pill button {
  color: var(--ej-r-accent) !important;
}
.ej-constellations-dynamic .ej-const-select option,
.ej-constellations-dynamic .ej-pref-select option {
  background: var(--ej-r-bg);
  color: var(--ej-r-text);
}

.ej-constellations-dynamic .ej-grid {
  display: flex !important;
  flex-wrap: wrap !important;
  justify-content: center !important;
  gap: 1rem;
  width: 100%;
  box-sizing: border-box;
}
.ej-constellations-dynamic .ej-grid > .ej-card {
  flex: 0 1 calc((100% - 1rem) / 2);
  min-width: 290px;
  max-width: calc((100% - 1rem) / 2);
  box-sizing: border-box;
}
.ej-constellations-dynamic .ej-grid > .ej-card-wide {
  flex: 0 0 100% !important;
  max-width: 100% !important;
}

.ej-const-author-head {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 0.85rem;
}
.ej-const-author-ava {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid var(--ej-r-border);
  flex-shrink: 0;
}
.ej-const-author-name {
  font-size: 1.15rem;
  font-weight: 600;
  line-height: 1.25;
}
.ej-const-author-meta {
  font-size: 0.78rem;
  margin-top: 0.15rem;
}
.ej-const-preview-list {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
.ej-const-preview-item {
  font-size: 0.88rem;
  color: var(--ej-r-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ej-const-more {
  font-size: 0.78rem;
  margin-top: 0.45rem;
}

.ej-constellations-dynamic .ej-modal-box {
  background: var(--ej-r-bg) !important;
  color: var(--ej-r-text) !important;
  border-color: var(--ej-r-border) !important;
  color-scheme: var(--ej-r-scheme);
  font-family: var(--ej-r-font) !important;
}
.ej-constellations-dynamic .ej-reader-prefs {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
  margin-bottom: 0.85rem;
  padding-bottom: 0.65rem;
  border-bottom: 1px solid var(--ej-r-border);
  padding-right: 2.2rem;
}
.ej-constellations-dynamic .ej-reader-body,
.ej-constellations-dynamic .ej-reader-body p,
.ej-constellations-dynamic .ej-reader-body li,
.ej-constellations-dynamic .ej-reader-body div,
.ej-constellations-dynamic .ej-reader-body span {
  color: var(--ej-r-text) !important;
  font-family: var(--ej-r-font) !important;
  line-height: 1.72;
}
.ej-constellations-dynamic .ej-reader-body h1,
.ej-constellations-dynamic .ej-reader-body h2,
.ej-constellations-dynamic .ej-reader-body h3,
.ej-constellations-dynamic .ej-reader-title {
  color: var(--ej-r-heading) !important;
  font-family: var(--ej-r-font) !important;
}
.ej-constellations-dynamic .ej-reader-body a {
  color: var(--ej-r-accent) !important;
  text-decoration: underline;
  word-break: break-all;
}
.ej-constellations-dynamic .ej-reader-body code {
  background: var(--ej-r-code-bg) !important;
  color: var(--ej-r-text) !important;
  padding: 0.1em 0.35em;
  border-radius: 3px;
}
.ej-constellations-dynamic .ej-reader-body blockquote {
  color: var(--ej-r-muted) !important;
  border-left: 3px solid var(--ej-r-accent) !important;
  background: var(--ej-r-quote-bg) !important;
  padding: 0.5rem 0.9rem;
}

@media (max-width: 768px) {
  .ej-constellations-dynamic .ej-topbar {
    flex-wrap: wrap;
    align-items: flex-start !important;
  }
  .ej-constellations-dynamic .ej-grid > .ej-card {
    flex: 0 0 100% !important;
    max-width: 100% !important;
  }
  .ej-constellations-dynamic .ej-const-toolbar {
    flex-direction: column;
    align-items: stretch;
    gap: 0.65rem;
  }
}
</style>

<div id="ej-const-root" class="ej-hero ej-constellations-page ej-constellations-dynamic" data-reader-theme="dark">
  <div class="ej-topbar">
    <a href="/" class="ej-back-link" data-router-ignore onclick="window.location.href='/'; return false;">← НА ГЛАВНУЮ</a>
    <div class="ej-topbar-right">
      <div class="ej-prefs-bar">
        <select id="ej-const-font" class="ej-pref-select" title="Шрифт текста" aria-label="Шрифт текста"></select>
        <select id="ej-const-theme" class="ej-pref-select" title="Тема сайта и читалки" aria-label="Тема сайта и читалки"></select>
      </div>
      <div id="ej-const-auth-bar" class="ej-auth-bar"></div>
    </div>
  </div>
  <main class="ej-const-wrap">
    <div class="ej-small-star">✦</div>
    <div class="ej-title-wrap">
      <span class="ej-line"></span>
      <h1 id="ej-const-title" class="ej-title ej-title-sm">Созвездия</h1>
      <span class="ej-line"></span>
    </div>
    <div id="ej-const-subtitle" class="ej-subtitle">ЛИЧНЫЕ ХРОНИКИ И СВИДЕТЕЛЬСТВА ЗВЁЗДНЫХ</div>
    <div class="ej-const-toolbar">
      <div class="ej-toolbar-left">
        <button id="ej-const-back-authors" class="ej-action-btn" style="display:none;">← ВСЕ СОЗВЕЗДИЯ</button>
        <div class="ej-sort-box">
          <label for="ej-const-sort" class="ej-sort-label">Сортировка:</label>
          <select id="ej-const-sort" class="ej-const-select">
            <option value="date-desc">Сначала новые</option>
            <option value="date-asc">Сначала старые</option>
            <option value="name-asc">По имени / названию (А → Я)</option>
            <option value="count-desc">По числу записей</option>
          </select>
        </div>
      </div>
      <div class="ej-toolbar-right">
        <button id="ej-const-new-doc" class="ej-cta ej-cta-sm" style="display:none;">+ СОЗДАТЬ ЗАПИСЬ</button>
      </div>
    </div>
    <div id="ej-const-status" class="ej-const-status">Загрузка созвездий...</div>
    <div id="ej-const-grid" class="ej-grid"></div>
  </main>
  <div id="ej-const-modal" class="ej-modal" style="display:none;">
    <div class="ej-modal-box">
      <button id="ej-const-modal-close" class="ej-modal-close">✕</button>
      <div id="ej-const-modal-content"></div>
    </div>
  </div>
</div>

<script>
(function() {
  const OWNER = "Favilandia";
  const REPO = "Earthly_Journey";
  const PREFERRED_CATEGORIES = ["Созвездия", "General", "Разделы"];
  const SCHEMA_TITLE = "__sections_schema__";
  const PRESENCE_TITLE = "__user_presence__";
  const META_TITLE = "__constellation_meta__";
  const SECTION_MARKER_RE = /^<!--\s*ej:sec=/;
  const IGNORED_BOTS = new Set(["giscus", "github-actions", "dependabot"]);

  const READER_FONTS = [
    { id: "default", label: "Шрифт: По умолчанию", css: "inherit" },
    { id: "literata", label: "Шрифт: Literata", css: "'Literata', Georgia, serif" },
    { id: "cormorant", label: "Шрифт: Cormorant", css: "'Cormorant Garamond', Georgia, serif" },
    { id: "playfair", label: "Шрифт: Playfair", css: "'Playfair Display', Georgia, serif" },
    { id: "kurale", label: "Шрифт: Kurale", css: "'Kurale', Georgia, serif" },
    { id: "comfortaa", label: "Шрифт: Comfortaa", css: "'Comfortaa', system-ui, sans-serif" },
    { id: "oswald", label: "Шрифт: Oswald", css: "'Oswald', system-ui, sans-serif" },
    { id: "caveat", label: "Шрифт: Caveat", css: "'Caveat', cursive" },
    { id: "marck", label: "Шрифт: Marck Script", css: "'Marck Script', cursive" },
    { id: "jetbrains", label: "Шрифт: JetBrains Mono", css: "'JetBrains Mono', monospace" }
  ];

  const READER_THEMES = [
    { id: "dark", label: "Тема: Ночь" },
    { id: "light", label: "Тема: Светлая" },
    { id: "invert", label: "Тема: Инверсия" },
    { id: "sepia", label: "Тема: Сепия" },
    { id: "aurora", label: "Тема: Аврора" },
    { id: "mars", label: "Тема: Марс" },
    { id: "ether", label: "Тема: Эфир" },
    { id: "mono", label: "Тема: Монохром" },
    { id: "slate", label: "Тема: Графит" }
  ];

  let currentUser = null;
  let isAdmin = false;
  let repoId = null;
  let targetCategoryId = null;
  let schemaAdmins = [];
  let userNames = {};
  let entries = [];
  let activeAuthor = null;

  function getReaderFontId() {
    const saved = localStorage.getItem("ej_sec_font");
    return READER_FONTS.some(f => f.id === saved) ? saved : "default";
  }
  function getReaderThemeId() {
    const saved = localStorage.getItem("ej_sec_theme");
    return READER_THEMES.some(t => t.id === saved) ? saved : "dark";
  }
  function applyReaderFont(fontId) {
    const found = READER_FONTS.find(f => f.id === fontId) || READER_FONTS[0];
    const root = document.getElementById("ej-const-root");
    if (root) root.style.setProperty("--ej-r-font", found.css);
    localStorage.setItem("ej_sec_font", found.id);
    const topSel = document.getElementById("ej-const-font");
    if (topSel && topSel.value !== found.id) topSel.value = found.id;
    const modalSel = document.getElementById("ej-c-reader-font");
    if (modalSel && modalSel.value !== found.id) modalSel.value = found.id;
  }
  function applyReaderTheme(themeId) {
    const found = READER_THEMES.find(t => t.id === themeId) || READER_THEMES[0];
    const root = document.getElementById("ej-const-root");
    if (root) root.setAttribute("data-reader-theme", found.id);
    localStorage.setItem("ej_sec_theme", found.id);
    const topSel = document.getElementById("ej-const-theme");
    if (topSel && topSel.value !== found.id) topSel.value = found.id;
    const modalSel = document.getElementById("ej-c-reader-theme");
    if (modalSel && modalSel.value !== found.id) modalSel.value = found.id;
  }
  function buildFontOptionsHtml(selectedId) {
    return READER_FONTS.map(f => `<option value="${f.id}" ${f.id === selectedId ? "selected" : ""}>${f.label}</option>`).join("");
  }
  function buildThemeOptionsHtml(selectedId) {
    return READER_THEMES.map(t => `<option value="${t.id}" ${t.id === selectedId ? "selected" : ""}>${t.label}</option>`).join("");
  }
  function initReaderPrefs() {
    const fontSel = document.getElementById("ej-const-font");
    const themeSel = document.getElementById("ej-const-theme");
    const curFont = getReaderFontId();
    const curTheme = getReaderThemeId();
    if (fontSel) {
      fontSel.innerHTML = buildFontOptionsHtml(curFont);
      fontSel.onchange = () => applyReaderFont(fontSel.value);
    }
    if (themeSel) {
      themeSel.innerHTML = buildThemeOptionsHtml(curTheme);
      themeSel.onchange = () => applyReaderTheme(themeSel.value);
    }
    applyReaderFont(curFont);
    applyReaderTheme(curTheme);
  }

  function getToken() {
    return localStorage.getItem("ej_gh_token");
  }
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function isOwnerLogin(login) {
    return String(login || "").toLowerCase() === OWNER.toLowerCase();
  }
  function isAdminLogin(login) {
    if (!login) return false;
    if (isOwnerLogin(login)) return true;
    const lower = String(login).toLowerCase();
    return schemaAdmins.some(a => String(a).toLowerCase() === lower);
  }
  function getUserDisplayName(login) {
    if (!login) return "";
    return userNames[String(login).toLowerCase()] || login;
  }
  function isBotAccount(login) {
    const lower = String(login || "").toLowerCase();
    return !lower || lower === "unknown" || IGNORED_BOTS.has(lower) || lower.endsWith("[bot]") || lower.endsWith("-bot");
  }
  function renderMarkdown(md) {
    let html = escapeHtml(md);
    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');
    html = html.replace(/^---$/gim, '<hr>');
    html = html.replace(/^&gt; (.*$)/gim, '<blockquote>$1</blockquote>');
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    html = html.replace(/!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/g, '<img src="$2" alt="$1" style="max-width:100%;border-radius:4px;margin:0.8rem 0;">');
    html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    html = html.replace(/(<a\b[^>]*>.*?<\/a>|<img\b[^>]*>|<code\b[^>]*>.*?<\/code>)|(https?:\/\/[^\s<)"'\]`]+)/gi, (m, tag, url) => {
      if (tag) return tag;
      const cleanUrl = url.replace(/[.,;:!?]+$/, "");
      const trailing = url.slice(cleanUrl.length);
      return `<a href="${cleanUrl}" target="_blank" rel="noopener noreferrer">${cleanUrl}</a>${trailing}`;
    });
    html = html.replace(/\n\n/g, '</p><p>');
    html = html.replace(/\n/g, '<br>');
    return '<p>' + html + '</p>';
  }
  function pluralEntries(n) {
    const mod10 = n % 10, mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} запись`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return `${n} записи`;
    return `${n} записей`;
  }
  async function ghGraphQL(query, variables = {}) {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + getToken()
      },
      body: JSON.stringify({ query, variables })
    });
    const json = await res.json();
    if (json.errors) throw new Error(json.errors[0].message);
    return json.data;
  }

  async function initAuth() {
    const bar = document.getElementById("ej-const-auth-bar");
    if (!bar) return;
    const token = getToken();
    if (!token) {
      currentUser = null;
      isAdmin = false;
      bar.innerHTML = '<a href="/api/auth" class="ej-auth-btn" data-router-ignore>ВОЙТИ ЧЕРЕЗ GITHUB</a>';
      return;
    }
    try {
      const res = await fetch("https://api.github.com/user", {
        headers: { "Authorization": "Bearer " + token }
      });
      if (!res.ok) throw new Error("Invalid token");
      currentUser = await res.json();
      isAdmin = isAdminLogin(currentUser.login);
      bar.innerHTML = `
        <div class="ej-user-pill">
          <img src="${escapeHtml(currentUser.avatar_url)}" alt="" />
          <span>${escapeHtml(getUserDisplayName(currentUser.login))}</span>
          <button id="ej-const-logout" title="Выйти">Выйти</button>
        </div>
      `;
      document.getElementById("ej-const-logout").onclick = () => {
        localStorage.removeItem("ej_gh_token");
        currentUser = null;
        isAdmin = false;
        initAuth();
        renderView();
      };
    } catch (e) {
      localStorage.removeItem("ej_gh_token");
      currentUser = null;
      isAdmin = false;
      bar.innerHTML = '<a href="/api/auth" class="ej-auth-btn" data-router-ignore>ВОЙТИ ЧЕРЕЗ GITHUB</a>';
    }
  }

  async function loadAllData() {
    const status = document.getElementById("ej-const-status");
    try {
      const token = getToken();
      let rawItems = [];
      if (token) {
        let hasNextPage = true;
        let cursor = null;
        while (hasNextPage) {
          const data = await ghGraphQL(`query($owner: String!, $repo: String!, $cursor: String) { repository(owner: $owner, name: $repo) { id discussionCategories(first: 20) { nodes { id name } } discussions(first: 100, after: $cursor, orderBy: {field: UPDATED_AT, direction: DESC}) { pageInfo { hasNextPage endCursor } nodes { id number title body updatedAt author { login avatarUrl } } } } }`, { owner: OWNER, repo: REPO, cursor });
          repoId = data.repository.id;
          const cats = data.repository.discussionCategories.nodes;
          for (const pref of PREFERRED_CATEGORIES) {
            const found = cats.find(c => c.name === pref);
            if (found) { targetCategoryId = found.id; break; }
          }
          if (!targetCategoryId && cats.length > 0) targetCategoryId = cats[0].id;
          rawItems = rawItems.concat(data.repository.discussions.nodes.map(d => ({
            id: d.id,
            number: d.number,
            title: d.title,
            body: d.body,
            updatedAt: d.updatedAt,
            author: d.author ? d.author.login : "unknown",
            avatar: d.author ? d.author.avatarUrl : ""
          })));
          hasNextPage = data.repository.discussions.pageInfo.hasNextPage;
          cursor = data.repository.discussions.pageInfo.endCursor;
        }
      } else {
        const cacheKey = `ej_const_guest_cache_${OWNER}_${REPO}`;
        let cached = null;
        try {
          const saved = localStorage.getItem(cacheKey);
          if (saved) cached = JSON.parse(saved);
        } catch (e) {}
        if (cached && Array.isArray(cached.items) && (Date.now() - cached.ts < 10 * 60 * 1000)) {
          rawItems = cached.items;
        } else {
          let page = 1, keep = true;
          while (keep) {
            const res = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/discussions?per_page=100&page=${page}`);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const items = await res.json();
            rawItems = rawItems.concat(items.map(d => ({
              id: d.node_id,
              number: d.number,
              title: d.title,
              body: d.body,
              updatedAt: d.updated_at,
              author: d.user ? d.user.login : "unknown",
              avatar: d.user ? d.user.avatar_url : ""
            })));
            if (items.length < 100) keep = false;
            else page++;
          }
          try {
            localStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), items: rawItems }));
          } catch (e) {}
        }
      }

      schemaAdmins = [];
      userNames = {};
      const ownerSchema = rawItems
        .filter(i => i.title === SCHEMA_TITLE && isOwnerLogin(i.author))
        .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))[0];
      if (ownerSchema) {
        try {
          const parsed = JSON.parse(ownerSchema.body);
          if (Array.isArray(parsed.admins)) schemaAdmins = parsed.admins;
          if (parsed.userNames && typeof parsed.userNames === "object") userNames = parsed.userNames;
        } catch (e) {}
      }
      isAdmin = currentUser ? isAdminLogin(currentUser.login) : false;
      if (currentUser) {
        const pillName = document.querySelector("#ej-const-auth-bar .ej-user-pill span");
        if (pillName) pillName.textContent = getUserDisplayName(currentUser.login);
      }

      // Отсеиваем служебные записи и все записи из «Разделов» (ej:sec=...)
      entries = rawItems.filter(item => {
        if (isBotAccount(item.author)) return false;
        if (item.title === SCHEMA_TITLE || item.title === PRESENCE_TITLE || item.title === META_TITLE) return false;
        if (SECTION_MARKER_RE.test(String(item.body || ""))) return false;
        return true;
      });

      renderView();
    } catch (err) {
      if (status) status.textContent = "Ошибка загрузки: " + err.message;
    }
  }

  function renderView() {
    const grid = document.getElementById("ej-const-grid");
    const status = document.getElementById("ej-const-status");
    const titleEl = document.getElementById("ej-const-title");
    const subEl = document.getElementById("ej-const-subtitle");
    const backBtn = document.getElementById("ej-const-back-authors");
    const newBtn = document.getElementById("ej-const-new-doc");
    const sortMode = document.getElementById("ej-const-sort").value;
    if (!grid) return;

    if (newBtn) newBtn.style.display = currentUser ? "inline-flex" : "none";

    if (!activeAuthor) {
      if (backBtn) backBtn.style.display = "none";
      if (titleEl) titleEl.textContent = "Созвездия";
      if (subEl) subEl.textContent = "ЛИЧНЫЕ ХРОНИКИ И СВИДЕТЕЛЬСТВА ЗВЁЗДНЫХ";

      const byAuthor = new Map();
      for (const item of entries) {
        const key = item.author.toLowerCase();
        if (!byAuthor.has(key)) {
          byAuthor.set(key, {
            login: item.author,
            displayName: getUserDisplayName(item.author),
            avatar: item.avatar,
            items: [],
            updatedAt: item.updatedAt
          });
        }
        const grp = byAuthor.get(key);
        grp.items.push(item);
        if (new Date(item.updatedAt) > new Date(grp.updatedAt)) grp.updatedAt = item.updatedAt;
      }

      const authors = Array.from(byAuthor.values());
      authors.sort((a, b) => {
        if (sortMode === "date-asc") return new Date(a.updatedAt) - new Date(b.updatedAt);
        if (sortMode === "name-asc") return a.displayName.localeCompare(b.displayName, "ru", { sensitivity: "base" });
        if (sortMode === "count-desc") return b.items.length - a.items.length;
        return new Date(b.updatedAt) - new Date(a.updatedAt);
      });

      if (status) status.textContent = authors.length === 0 ? "Записей в Созвездиях пока нет." : "";

      grid.innerHTML = authors.map(a => {
        const sortedPosts = [...a.items].sort((x, y) => new Date(y.updatedAt) - new Date(x.updatedAt));
        const preview = sortedPosts.slice(0, 3).map(p => `<div class="ej-const-preview-item">✦ ${escapeHtml(p.title)}</div>`).join("");
        const more = sortedPosts.length > 3 ? `<div class="ej-const-more">+ ещё ${sortedPosts.length - 3}</div>` : "";
        const dateStr = new Date(a.updatedAt).toLocaleDateString("ru-RU");
        return `
          <div class="ej-card ej-const-card" data-author="${escapeHtml(a.login)}">
            <div class="ej-card-body">
              <div class="ej-const-author-head">
                ${a.avatar ? `<img class="ej-const-author-ava" src="${escapeHtml(a.avatar)}" alt="" />` : `<div class="ej-const-author-ava ej-ava-placeholder">✦</div>`}
                <div>
                  <div class="ej-const-author-name">${escapeHtml(a.displayName)}</div>
                  <div class="ej-const-author-meta">@${escapeHtml(a.login)} • ${pluralEntries(a.items.length)} • обновлено ${dateStr}</div>
                </div>
              </div>
              <div class="ej-const-preview-list">${preview}</div>
              ${more}
            </div>
            <div class="ej-card-go">→</div>
          </div>
        `;
      }).join("");

      grid.querySelectorAll(".ej-const-card").forEach(card => {
        card.onclick = () => {
          activeAuthor = card.getAttribute("data-author");
          renderView();
          window.scrollTo({ top: 0, behavior: "smooth" });
        };
      });
    } else {
      const disp = getUserDisplayName(activeAuthor);
      if (backBtn) backBtn.style.display = "inline-flex";
      if (titleEl) titleEl.textContent = disp;
      if (subEl) subEl.textContent = `@${activeAuthor.toUpperCase()} • ЛИЧНОЕ СОЗВЕЗДИЕ`;

      const list = entries.filter(e => e.author.toLowerCase() === activeAuthor.toLowerCase());
      list.sort((a, b) => {
        if (sortMode === "date-asc") return new Date(a.updatedAt) - new Date(b.updatedAt);
        if (sortMode === "name-asc") return a.title.localeCompare(b.title, "ru", { sensitivity: "base" });
        return new Date(b.updatedAt) - new Date(a.updatedAt);
      });

      if (status) status.textContent = list.length === 0 ? "У этого автора пока нет записей." : "";

      grid.innerHTML = list.map(doc => {
        const dateStr = new Date(doc.updatedAt).toLocaleDateString("ru-RU");
        return `
          <div class="ej-card ej-const-card" data-doc-id="${escapeHtml(doc.id)}">
            <div class="ej-card-body">
              <div class="ej-const-meta"><span>${dateStr}</span></div>
              <div class="ej-card-title">${escapeHtml(doc.title)}</div>
            </div>
            <div class="ej-card-go">→</div>
          </div>
        `;
      }).join("");

      grid.querySelectorAll(".ej-const-card").forEach(card => {
        card.onclick = () => {
          const doc = entries.find(x => x.id === card.getAttribute("data-doc-id"));
          if (doc) openReader(doc);
        };
      });
    }
  }

  function openModal(html) {
    const modal = document.getElementById("ej-const-modal");
    document.getElementById("ej-const-modal-content").innerHTML = html;
    modal.style.display = "flex";
  }
  function closeModal() {
    document.getElementById("ej-const-modal").style.display = "none";
  }

  function openReader(doc) {
    const canModify = isAdmin || (currentUser && currentUser.login.toLowerCase() === doc.author.toLowerCase());
    const dateStr = new Date(doc.updatedAt).toLocaleDateString("ru-RU");
    openModal(`
      <div class="ej-reader">
        <div class="ej-reader-prefs">
          <select id="ej-c-reader-font" class="ej-pref-select">${buildFontOptionsHtml(getReaderFontId())}</select>
          <select id="ej-c-reader-theme" class="ej-pref-select">${buildThemeOptionsHtml(getReaderThemeId())}</select>
        </div>
        <div class="ej-const-meta">
          ${doc.avatar ? `<img src="${escapeHtml(doc.avatar)}" alt="" />` : ""}
          <span>Автор: <strong>${escapeHtml(getUserDisplayName(doc.author))}</strong></span>
          <span>•</span>
          <span>Обновлено: ${dateStr}</span>
        </div>
        <h2 class="ej-reader-title">${escapeHtml(doc.title)}</h2>
        ${canModify ? `<div class="ej-owner-actions"><button id="ej-cdoc-edit" class="ej-action-btn">Редактировать</button><button id="ej-cdoc-del" class="ej-action-btn ej-danger">Удалить</button></div>` : ""}
        <div class="ej-reader-body">${renderMarkdown(doc.body)}</div>
      </div>
    `);
    document.getElementById("ej-c-reader-font").onchange = (e) => applyReaderFont(e.target.value);
    document.getElementById("ej-c-reader-theme").onchange = (e) => applyReaderTheme(e.target.value);
    if (canModify) {
      document.getElementById("ej-cdoc-edit").onclick = () => openEditor(doc);
      document.getElementById("ej-cdoc-del").onclick = async () => {
        if (!confirm("Удалить эту запись безвозвратно?")) return;
        try {
          await ghGraphQL(`mutation($id: ID!) { deleteDiscussion(input: {id: $id}) { clientMutationId } }`, { id: doc.id });
          closeModal();
          await loadAllData();
        } catch (e) {
          alert("Ошибка удаления: " + e.message);
        }
      };
    }
  }

  function openEditor(existing = null) {
    openModal(`
      <div class="ej-editor">
        <h2 class="ej-reader-title">${existing ? "Редактировать запись" : "Новая запись в Созвездия"}</h2>
        <input type="text" id="ej-ced-title" class="ej-ed-input" placeholder="Заголовок записи" value="${existing ? escapeHtml(existing.title) : ""}" />
        <textarea id="ej-ced-body" class="ej-ed-textarea" placeholder="Текст... Поддерживается Markdown.">${existing ? escapeHtml(existing.body) : ""}</textarea>
        <div class="ej-ed-footer">
          <button id="ej-ced-save" class="ej-cta ej-cta-sm">СОХРАНИТЬ</button>
          <span id="ej-ced-msg" style="font-size:0.82rem;color:#b89968;"></span>
        </div>
      </div>
    `);
    document.getElementById("ej-ced-save").onclick = async () => {
      const title = document.getElementById("ej-ced-title").value.trim();
      const body = document.getElementById("ej-ced-body").value.trim();
      const msg = document.getElementById("ej-ced-msg");
      if (!title || !body) { msg.textContent = "Заполни заголовок и текст."; return; }
      if ([SCHEMA_TITLE, PRESENCE_TITLE, META_TITLE].includes(title)) { msg.textContent = "Этот заголовок зарезервирован."; return; }
      if (SECTION_MARKER_RE.test(body)) { msg.textContent = "Текст не должен начинаться со служебной метки <!-- ej:sec=... -->."; return; }
      msg.textContent = "Сохранение...";
      try {
        if (existing) {
          await ghGraphQL(`mutation($id: ID!, $title: String!, $body: String!) { updateDiscussion(input: {discussionId: $id, title: $title, body: $body}) { discussion { id } } }`, { id: existing.id, title, body });
        } else {
          if (!targetCategoryId) throw new Error("Не найдена категория в GitHub Discussions.");
          await ghGraphQL(`mutation($repoId: ID!, $catId: ID!, $title: String!, $body: String!) { createDiscussion(input: {repositoryId: $repoId, categoryId: $catId, title: $title, body: $body}) { discussion { id } } }`, { repoId, catId: targetCategoryId, title, body });
        }
        closeModal();
        await loadAllData();
      } catch (e) {
        msg.textContent = "Ошибка: " + e.message;
      }
    };
  }

  async function boot() {
    if (!document.getElementById("ej-const-grid")) return;
    activeAuthor = null;
    initReaderPrefs();
    document.getElementById("ej-const-back-authors").onclick = () => { activeAuthor = null; renderView(); };
    document.getElementById("ej-const-sort").onchange = renderView;
    document.getElementById("ej-const-new-doc").onclick = () => openEditor(null);
    document.getElementById("ej-const-modal-close").onclick = closeModal;
    document.getElementById("ej-const-modal").onclick = (e) => {
      if (e.target.id === "ej-const-modal") closeModal();
    };
    await initAuth();
    await loadAllData();
  }

  document.addEventListener("nav", boot);
  if (document.readyState !== "loading") boot();
  else document.addEventListener("DOMContentLoaded", boot);
})();
</script>