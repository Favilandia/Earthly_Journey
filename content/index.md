---
title: Земной путь — Исследовательский архив
---

<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;600&family=Comfortaa:wght@400;600&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=JetBrains+Mono:wght@400;600&family=Kurale&family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,600;1,7..72,400&family=Marck+Script&family=Oswald:wght@400;600&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet" />

<style>
.ej-home-dynamic {
  position: relative;
  overflow-x: hidden;
  --ej-r-bg: #0f131e;
  --ej-bg-backdrop: none;
  --ej-bg-tint: transparent;
  --ej-ctrl-bg: rgba(14, 18, 29, 0.64);
  --ej-r-text: #ebe6da;
  --ej-r-heading: #f6e8c9;
  --ej-r-accent: #d4af6a;
  --ej-r-muted: #b0aa9d;
  --ej-r-border: rgba(212, 175, 106, 0.36);
  --ej-r-font: inherit;
}

.ej-home-dynamic::before {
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

.ej-home-dynamic[data-reader-theme="light"] {
  --ej-r-bg: #f4f1ea;
  --ej-bg-backdrop: invert(0.88) hue-rotate(180deg) saturate(0.75) brightness(1.06);
  --ej-bg-tint: rgba(255, 252, 246, 0.18);
  --ej-ctrl-bg: rgba(255, 252, 246, 0.66);
  --ej-r-text: #1c1914;
  --ej-r-heading: #12100d;
  --ej-r-accent: #825d21;
  --ej-r-muted: #453f34;
  --ej-r-border: rgba(130, 93, 33, 0.42);
}
.ej-home-dynamic[data-reader-theme="invert"] {
  --ej-r-bg: #eef2f7;
  --ej-bg-backdrop: invert(0.95) hue-rotate(180deg) contrast(1.05);
  --ej-bg-tint: rgba(255, 255, 255, 0.08);
  --ej-ctrl-bg: rgba(245, 248, 252, 0.62);
  --ej-r-text: #111622;
  --ej-r-heading: #070a10;
  --ej-r-accent: #1d4e89;
  --ej-r-muted: #384152;
  --ej-r-border: rgba(29, 78, 137, 0.38);
}
.ej-home-dynamic[data-reader-theme="sepia"] {
  --ej-r-bg: #261d14;
  --ej-bg-backdrop: sepia(0.88) brightness(0.82) contrast(1.06);
  --ej-bg-tint: rgba(64, 42, 18, 0.18);
  --ej-ctrl-bg: rgba(38, 28, 18, 0.68);
  --ej-r-text: #f0e1c6;
  --ej-r-heading: #ffe9be;
  --ej-r-accent: #e0a95c;
  --ej-r-muted: #cbb796;
  --ej-r-border: rgba(224, 169, 92, 0.38);
}
.ej-home-dynamic[data-reader-theme="aurora"] {
  --ej-r-bg: #0c1b1d;
  --ej-bg-backdrop: hue-rotate(115deg) saturate(1.45) brightness(0.92);
  --ej-bg-tint: rgba(10, 42, 46, 0.16);
  --ej-ctrl-bg: rgba(10, 29, 32, 0.66);
  --ej-r-text: #ddf3ef;
  --ej-r-heading: #c6fff4;
  --ej-r-accent: #5eead4;
  --ej-r-muted: #9ec5bf;
  --ej-r-border: rgba(94, 234, 212, 0.35);
}
.ej-home-dynamic[data-reader-theme="mars"] {
  --ej-r-bg: #1c1012;
  --ej-bg-backdrop: hue-rotate(-58deg) saturate(1.55) brightness(0.86);
  --ej-bg-tint: rgba(58, 16, 20, 0.18);
  --ej-ctrl-bg: rgba(31, 16, 18, 0.68);
  --ej-r-text: #f3e2de;
  --ej-r-heading: #ffd7cc;
  --ej-r-accent: #f08c70;
  --ej-r-muted: #cca9a0;
  --ej-r-border: rgba(240, 140, 112, 0.36);
}
.ej-home-dynamic[data-reader-theme="ether"] {
  --ej-r-bg: #161124;
  --ej-bg-backdrop: hue-rotate(48deg) saturate(1.55) brightness(0.92);
  --ej-bg-tint: rgba(38, 18, 66, 0.16);
  --ej-ctrl-bg: rgba(24, 17, 42, 0.66);
  --ej-r-text: #eae3f7;
  --ej-r-heading: #efe5ff;
  --ej-r-accent: #c4a1ff;
  --ej-r-muted: #b6aacd;
  --ej-r-border: rgba(196, 161, 255, 0.36);
}
.ej-home-dynamic[data-reader-theme="mono"] {
  --ej-r-bg: #141414;
  --ej-bg-backdrop: grayscale(1) contrast(1.18) brightness(0.9);
  --ej-bg-tint: rgba(0, 0, 0, 0.12);
  --ej-ctrl-bg: rgba(20, 20, 20, 0.68);
  --ej-r-text: #ededed;
  --ej-r-heading: #ffffff;
  --ej-r-accent: #c8c8c8;
  --ej-r-muted: #a6a6a6;
  --ej-r-border: rgba(255, 255, 255, 0.3);
}
.ej-home-dynamic[data-reader-theme="slate"] {
  --ej-r-bg: #1a1f28;
  --ej-bg-backdrop: grayscale(0.58) brightness(0.84) contrast(1.04);
  --ej-bg-tint: rgba(22, 28, 38, 0.16);
  --ej-ctrl-bg: rgba(28, 34, 44, 0.68);
  --ej-r-text: #dce2ec;
  --ej-r-heading: #f2f5fa;
  --ej-r-accent: #c8a96e;
  --ej-r-muted: #a3aec0;
  --ej-r-border: rgba(200, 169, 110, 0.32);
}

.ej-home-dynamic .ej-content {
  position: relative;
  z-index: 2;
}
.ej-home-dynamic,
.ej-home-dynamic .ej-title,
.ej-home-dynamic .ej-subtitle,
.ej-home-dynamic .ej-text,
.ej-home-dynamic .ej-text p,
.ej-home-dynamic .ej-cta,
.ej-home-dynamic .ej-pref-select {
  font-family: var(--ej-r-font) !important;
}
.ej-home-dynamic .ej-title {
  color: var(--ej-r-heading) !important;
}
.ej-home-dynamic .ej-subtitle {
  color: var(--ej-r-muted) !important;
}
.ej-home-dynamic .ej-text,
.ej-home-dynamic .ej-text p {
  color: var(--ej-r-text) !important;
}
.ej-home-dynamic .ej-line {
  background: var(--ej-r-border) !important;
}
.ej-home-dynamic .ej-small-star,
.ej-home-dynamic .ej-arrow {
  color: var(--ej-r-accent) !important;
}
.ej-home-dynamic .ej-cta {
  background: var(--ej-ctrl-bg) !important;
  color: var(--ej-r-text) !important;
  border-color: var(--ej-r-border) !important;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}
.ej-home-dynamic .ej-cta:hover {
  border-color: var(--ej-r-accent) !important;
  color: var(--ej-r-heading) !important;
}
.ej-home-dynamic .ej-burger {
  z-index: 60 !important;
}
.ej-home-dynamic .ej-burger span {
  background: var(--ej-r-heading) !important;
}

.ej-home-prefs {
  position: fixed;
  top: 1.5rem;
  right: 1.5rem;
  z-index: 60;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  flex-wrap: wrap;
  justify-content: flex-end;
}
.ej-home-dynamic .ej-pref-select {
  appearance: none;
  background: var(--ej-ctrl-bg);
  color: var(--ej-r-text);
  border: 1px solid var(--ej-r-border);
  border-radius: 3px;
  padding: 0.36rem 0.65rem;
  font-size: 0.74rem;
  line-height: 1.25;
  margin: 0;
  cursor: pointer;
  outline: none;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  transition: border-color 0.2s, background 0.2s, color 0.2s;
}
.ej-home-dynamic .ej-pref-select option {
  background: var(--ej-r-bg);
  color: var(--ej-r-text);
}
.ej-home-dynamic .ej-pref-select:hover,
.ej-home-dynamic .ej-pref-select:focus {
  border-color: var(--ej-r-accent);
}

@media (max-width: 768px) {
  .ej-home-prefs {
    top: 1rem;
    right: 0.85rem;
    gap: 0.35rem;
  }
  .ej-home-dynamic .ej-pref-select {
    font-size: 0.7rem;
    padding: 0.3rem 0.45rem;
  }
}
</style>

<div id="ej-home-root" class="ej-hero ej-home-dynamic" data-reader-theme="dark">
<div class="ej-bg"></div>
<a href="/sections" class="ej-burger" data-router-ignore onclick="window.location.href='/sections'; return false;" aria-label="Открыть разделы" title="Разделы архива">
<span></span>
<span></span>
<span></span>
</a>
<div class="ej-home-prefs">
<select id="ej-home-font" class="ej-pref-select" title="Шрифт текста" aria-label="Шрифт текста"></select>
<select id="ej-home-theme" class="ej-pref-select" title="Тема сайта" aria-label="Тема сайта"></select>
</div>
<main class="ej-content">
<svg class="ej-astrolabe" viewBox="0 0 960 820" fill="none" xmlns="http://www.w3.org/2000/svg">
<defs>
<radialGradient id="ejRingMain" cx="50%" cy="42%" r="52%">
<stop offset="0%" stop-color="#f7dca0" stop-opacity="0.95"/>
<stop offset="55%" stop-color="#c9a263" stop-opacity="0.45"/>
<stop offset="100%" stop-color="#8c6d3b" stop-opacity="0.08"/>
</radialGradient>
<radialGradient id="ejRingSoft" cx="50%" cy="45%" r="50%">
<stop offset="0%" stop-color="#f5d593" stop-opacity="0.6"/>
<stop offset="65%" stop-color="#b89968" stop-opacity="0.22"/>
<stop offset="100%" stop-color="#b89968" stop-opacity="0"/>
</radialGradient>
<linearGradient id="ejBeamGrad" x1="480" y1="-160" x2="480" y2="95" gradientUnits="userSpaceOnUse">
<stop offset="0%" stop-color="#fff6db" stop-opacity="0.35"/>
<stop offset="60%" stop-color="#fff0c2" stop-opacity="0.95"/>
<stop offset="100%" stop-color="#f5d593" stop-opacity="1"/>
</linearGradient>
<radialGradient id="ejStarHalo" cx="50%" cy="50%" r="50%">
<stop offset="0%" stop-color="#fff3cf" stop-opacity="0.75"/>
<stop offset="45%" stop-color="#e5bd73" stop-opacity="0.22"/>
<stop offset="100%" stop-color="#e5bd73" stop-opacity="0"/>
</radialGradient>
<filter id="ejGlow" x="-40%" y="-40%" width="180%" height="180%">
<feGaussianBlur stdDeviation="3.5" result="blur"/>
<feMerge>
<feMergeNode in="blur"/>
<feMergeNode in="SourceGraphic"/>
</feMerge>
</filter>
</defs>
<line x1="480" y1="-160" x2="480" y2="95" stroke="url(#ejBeamGrad)" stroke-width="1.8"/>
<circle cx="480" cy="95" r="46" fill="url(#ejStarHalo)"/>
<circle cx="480" cy="425" r="330" stroke="url(#ejRingMain)" stroke-width="1.15"/>
<circle cx="480" cy="425" r="296" stroke="url(#ejRingSoft)" stroke-width="0.65" stroke-dasharray="2 6"/>
<ellipse cx="480" cy="425" rx="395" ry="260" transform="rotate(-24 480 425)" stroke="url(#ejRingSoft)" stroke-width="0.85"/>
<ellipse cx="480" cy="425" rx="395" ry="260" transform="rotate(24 480 425)" stroke="url(#ejRingSoft)" stroke-width="0.85"/>
<g transform="translate(480, 95)" filter="url(#ejGlow)">
<path d="M0 -34 L4 -6 L34 0 L4 6 L0 34 L-4 6 L-34 0 L-4 -6 Z" fill="#fff0c4"/>
<path d="M0 -18 L3 -3 L18 0 L3 3 L0 18 L-3 3 L-18 0 L-3 -3 Z" transform="rotate(45)" fill="#d4af6a"/>
</g>
<g filter="url(#ejGlow)">
<circle cx="194" cy="260" r="2.6" fill="#f7dca0"/>
<circle cx="766" cy="260" r="2.6" fill="#f7dca0"/>
<circle cx="152" cy="390" r="2.2" fill="#e5c17b"/>
<circle cx="808" cy="390" r="2.2" fill="#e5c17b"/>
<circle cx="215" cy="565" r="2" fill="#c9a263" opacity="0.85"/>
<circle cx="745" cy="565" r="2" fill="#c9a263" opacity="0.85"/>
<path d="M168 318 L170 324 L176 326 L170 328 L168 334 L166 328 L160 326 L166 324 Z" fill="#f7dca0"/>
<path d="M792 318 L794 324 L800 326 L794 328 L792 334 L790 328 L784 326 L790 324 Z" fill="#f7dca0"/>
</g>
</svg>
<div class="ej-title-wrap">
<span class="ej-line"></span>
<h1 class="ej-title">Земной путь</h1>
<span class="ej-line"></span>
</div>
<div class="ej-subtitle">ИССЛЕДОВАТЕЛЬСКИЙ АРХИВ</div>
<div class="ej-text">
<p>Земной путь — это живой архив воспоминаний, знаний,<br>опыта и гипотез о мире Звёздных.</p>
<p>Здесь мы собираем любые свидетельства: личные истории,<br>наблюдения, практики, исследования и размышления.<br>Сопоставляем, обсуждаем, находим пересечения<br>и постепенно формируем более цельную картину.</p>
<p>Мы рассматриваем магию как область исследования —<br>со своими закономерностями, методами и открытыми вопросами.<br>Мы не ищем единственно верной версии, а изучаем, сравниваем<br>и сохраняем многообразие взглядов.</p>
</div>
<div class="ej-small-star">✦</div>
<a href="/sections" class="ej-cta" data-router-ignore onclick="window.location.href='/sections'; return false;">
<span>ПЕРЕЙТИ К РАЗДЕЛАМ</span>
<span class="ej-arrow">→</span>
</a>
</main>
</div>

<script>
(function() {
  const OWNER = "Favilandia";
  const REPO = "Earthly_Journey";
  const PRESENCE_TITLE = "__user_presence__";
  const PREFERRED_CATEGORIES = ["Разделы", "Созвездия", "General"];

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

  function getSavedFont() {
    const saved = localStorage.getItem("ej_sec_font");
    return READER_FONTS.some(f => f.id === saved) ? saved : "default";
  }
  function getSavedTheme() {
    const saved = localStorage.getItem("ej_sec_theme");
    return READER_THEMES.some(t => t.id === saved) ? saved : "dark";
  }
  function applyFont(fontId) {
    const found = READER_FONTS.find(f => f.id === fontId) || READER_FONTS[0];
    const root = document.getElementById("ej-home-root");
    if (root) root.style.setProperty("--ej-r-font", found.css);
    localStorage.setItem("ej_sec_font", found.id);
    const sel = document.getElementById("ej-home-font");
    if (sel && sel.value !== found.id) sel.value = found.id;
  }
  function applyTheme(themeId) {
    const found = READER_THEMES.find(t => t.id === themeId) || READER_THEMES[0];
    const root = document.getElementById("ej-home-root");
    if (root) root.setAttribute("data-reader-theme", found.id);
    localStorage.setItem("ej_sec_theme", found.id);
    const sel = document.getElementById("ej-home-theme");
    if (sel && sel.value !== found.id) sel.value = found.id;
  }
  function initHomePrefs() {
    const fontSel = document.getElementById("ej-home-font");
    const themeSel = document.getElementById("ej-home-theme");
    if (!fontSel || !themeSel) return;
    const curFont = getSavedFont();
    const curTheme = getSavedTheme();
    fontSel.innerHTML = READER_FONTS.map(f => `<option value="${f.id}" ${f.id === curFont ? "selected" : ""}>${f.label}</option>`).join("");
    themeSel.innerHTML = READER_THEMES.map(t => `<option value="${t.id}" ${t.id === curTheme ? "selected" : ""}>${t.label}</option>`).join("");
    fontSel.onchange = () => applyFont(fontSel.value);
    themeSel.onchange = () => applyTheme(themeSel.value);
    applyFont(curFont);
    applyTheme(curTheme);
  }

  async function pingHomePresence() {
    const token = localStorage.getItem("ej_gh_token");
    if (!token) return;
    try {
      const uRes = await fetch("https://api.github.com/user", {
        headers: { "Authorization": "Bearer " + token }
      });
      if (!uRes.ok) return;
      const user = await uRes.json();
      const gqlRes = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token
        },
        body: JSON.stringify({
          query: "query($owner: String!, $repo: String!) { repository(owner: $owner, name: $repo) { id discussionCategories(first: 20) { nodes { id name } } discussions(first: 100, orderBy: {field: UPDATED_AT, direction: DESC}) { nodes { id title author { login } } } } }",
          variables: { owner: OWNER, repo: REPO }
        })
      });
      const json = await gqlRes.json();
      if (!json.data) return;
      const repo = json.data.repository;
      const existing = repo.discussions.nodes.find(
        d => d.title === PRESENCE_TITLE && d.author && d.author.login.toLowerCase() === user.login.toLowerCase()
      );
      const nowIso = new Date().toISOString();
      if (existing) {
        await fetch("https://api.github.com/graphql", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
          body: JSON.stringify({
            query: "mutation($id: ID!, $title: String!, $body: String!) { updateDiscussion(input: {discussionId: $id, title: $title, body: $body}) { discussion { id } } }",
            variables: { id: existing.id, title: PRESENCE_TITLE, body: nowIso }
          })
        });
      } else {
        let catId = null;
        for (const pref of PREFERRED_CATEGORIES) {
          const found = repo.discussionCategories.nodes.find(c => c.name === pref);
          if (found) { catId = found.id; break; }
        }
        if (!catId && repo.discussionCategories.nodes.length > 0) {
          catId = repo.discussionCategories.nodes[0].id;
        }
        if (!catId) return;
        await fetch("https://api.github.com/graphql", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
          body: JSON.stringify({
            query: "mutation($repoId: ID!, $catId: ID!, $title: String!, $body: String!) { createDiscussion(input: {repositoryId: $repoId, categoryId: $catId, title: $title, body: $body}) { discussion { id } } }",
            variables: { repoId: repo.id, catId, title: PRESENCE_TITLE, body: nowIso }
          })
        });
      }
    } catch (e) {}
  }

  function bootHome() {
    initHomePrefs();
    pingHomePresence();
  }
  document.addEventListener("nav", bootHome);
  if (document.readyState !== "loading") bootHome();
  else document.addEventListener("DOMContentLoaded", bootHome);
})();
</script>