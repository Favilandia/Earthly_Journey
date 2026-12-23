---
title: Разделы — Earthly Journey
unlisted: true
---

<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;600&family=Comfortaa:wght@400;600&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=JetBrains+Mono:wght@400;600&family=Kurale&family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,600;1,7..72,400&family=Marck+Script&family=Oswald:wght@400;600&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet" />

<style>
.ej-sections-dynamic {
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

/* Фильтр темы прямо на космический фон (не трогает текст и кнопки) */
.ej-sections-dynamic::before {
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

/* Светлая: мягкая инверсия космоса с прозрачностью */
.ej-sections-dynamic[data-reader-theme="light"] {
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
/* Инверсия: контрастный «негатив» космоса */
.ej-sections-dynamic[data-reader-theme="invert"] {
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
/* Сепия: винтажный тёплый архив */
.ej-sections-dynamic[data-reader-theme="sepia"] {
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
/* Аврора: изумрудно-бирюзовый космос */
.ej-sections-dynamic[data-reader-theme="aurora"] {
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
/* Марс: багрово-терракотовый космос */
.ej-sections-dynamic[data-reader-theme="mars"] {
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
/* Эфир: аметистово-фиолетовый космос */
.ej-sections-dynamic[data-reader-theme="ether"] {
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
/* Монохром: строгий чёрно-белый космос */
.ej-sections-dynamic[data-reader-theme="mono"] {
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
/* Графит: приглушённый стальной космос */
.ej-sections-dynamic[data-reader-theme="slate"] {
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

/* Применение выбранного шрифта ко всему интерфейсу сайта */
.ej-sections-dynamic,
.ej-sections-dynamic .ej-title,
.ej-sections-dynamic .ej-subtitle,
.ej-sections-dynamic .ej-card-title,
.ej-sections-dynamic .ej-card-desc,
.ej-sections-dynamic .ej-const-meta,
.ej-sections-dynamic .ej-back-link,
.ej-sections-dynamic .ej-auth-btn,
.ej-sections-dynamic .ej-user-pill,
.ej-sections-dynamic .ej-user-pill button,
.ej-sections-dynamic .ej-action-btn,
.ej-sections-dynamic .ej-cta,
.ej-sections-dynamic .ej-sort-label,
.ej-sections-dynamic .ej-const-select,
.ej-sections-dynamic .ej-pref-select,
.ej-sections-dynamic .ej-const-status,
.ej-sections-dynamic .ej-page-info {
  font-family: var(--ej-r-font) !important;
}

/* Слои поверх фильтра и ровное выравнивание верхнего бара */
.ej-topbar {
  position: relative;
  z-index: 50;
  display: flex;
  justify-content: space-between;
  align-items: center !important;
  gap: 0.75rem;
}
.ej-topbar-right {
  display: flex;
  align-items: center !important;
  gap: 0.55rem;
  flex-wrap: wrap;
  justify-content: flex-end;
  position: relative;
  z-index: 51;
  margin: 0 !important;
  padding: 0 !important;
  pointer-events: auto !important;
}
.ej-prefs-bar {
  display: inline-flex;
  align-items: center !important;
  gap: 0.4rem;
  flex-wrap: wrap;
  position: relative;
  z-index: 52;
  margin: 0 !important;
  padding: 0 !important;
  pointer-events: auto !important;
}
.ej-sections-dynamic .ej-auth-bar,
.ej-sections-dynamic .ej-user-pill {
  margin: 0 !important;
  align-self: center !important;
}
.ej-sections-dynamic .ej-const-wrap {
  position: relative;
  z-index: 1;
  width: 100%;
  box-sizing: border-box;
  transition: max-width 0.2s ease;
}

/* Адаптация цветов элементов сайта под активную тему */
.ej-sections-dynamic .ej-title,
.ej-sections-dynamic .ej-card-title,
.ej-sections-dynamic .ej-sec-group-header span {
  color: var(--ej-r-heading) !important;
}
.ej-sections-dynamic .ej-small-star,
.ej-sections-dynamic .ej-card-num,
.ej-sections-dynamic .ej-card-go {
  color: var(--ej-r-accent) !important;
}
.ej-sections-dynamic .ej-line {
  background: var(--ej-r-border) !important;
}
.ej-sections-dynamic .ej-subtitle,
.ej-sections-dynamic .ej-card-desc,
.ej-sections-dynamic .ej-sort-label,
.ej-sections-dynamic .ej-const-status,
.ej-sections-dynamic .ej-page-info,
.ej-sections-dynamic .ej-const-meta {
  color: var(--ej-r-muted) !important;
}
.ej-sections-dynamic .ej-card {
  background: var(--ej-card-bg) !important;
  border-color: var(--ej-r-border) !important;
  color: var(--ej-r-text) !important;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}
.ej-sections-dynamic .ej-card:hover {
  border-color: var(--ej-r-accent) !important;
}
.ej-sections-dynamic .ej-back-link,
.ej-sections-dynamic .ej-auth-btn,
.ej-sections-dynamic .ej-user-pill,
.ej-sections-dynamic .ej-action-btn,
.ej-sections-dynamic .ej-cta,
.ej-sections-dynamic .ej-const-select {
  background: var(--ej-ctrl-bg) !important;
  color: var(--ej-r-text) !important;
  border-color: var(--ej-r-border) !important;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}
.ej-sections-dynamic .ej-user-pill button {
  color: var(--ej-r-accent) !important;
}
.ej-sections-dynamic .ej-action-btn:hover,
.ej-sections-dynamic .ej-cta:hover,
.ej-sections-dynamic .ej-back-link:hover,
.ej-sections-dynamic .ej-auth-btn:hover,
.ej-sections-dynamic .ej-const-select:hover {
  border-color: var(--ej-r-accent) !important;
  color: var(--ej-r-heading) !important;
}
.ej-sections-dynamic .ej-const-select option {
  background: var(--ej-r-bg);
  color: var(--ej-r-text);
}

.ej-pref-select {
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
  position: relative;
  z-index: 53;
  pointer-events: auto !important;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  transition: border-color 0.2s, background 0.2s, color 0.2s;
}
.ej-pref-select option {
  background: var(--ej-r-bg);
  color: var(--ej-r-text);
}
.ej-pref-select:hover,
.ej-pref-select:focus {
  border-color: var(--ej-r-accent);
}
.ej-reader-prefs {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
  margin-bottom: 0.85rem;
  padding-bottom: 0.65rem;
  border-bottom: 1px solid var(--ej-r-border);
  padding-right: 2.2rem;
}
.ej-reader-prefs .ej-pref-select {
  background: var(--ej-r-quote-bg);
  color: var(--ej-r-text);
  border-color: var(--ej-r-border);
}

.ej-sections-dynamic[data-cols="3"] .ej-const-wrap {
  max-width: 1480px;
}
.ej-sections-dynamic[data-cols="4"] .ej-const-wrap {
  max-width: 1760px;
}

/* Центрирование карточек в неполностью заполненных рядах */
.ej-sections-dynamic .ej-grid {
  display: flex !important;
  flex-wrap: wrap !important;
  justify-content: center !important;
  gap: 1rem;
  width: 100%;
  box-sizing: border-box;
}
.ej-sections-dynamic .ej-grid > .ej-card {
  flex: 0 1 calc((100% - (var(--ej-cols, 2) - 1) * 1rem) / var(--ej-cols, 2));
  min-width: 0;
  max-width: calc((100% - (var(--ej-cols, 2) - 1) * 1rem) / var(--ej-cols, 2));
  box-sizing: border-box;
}
.ej-sections-dynamic .ej-grid > .ej-card-wide,
.ej-sections-dynamic .ej-grid > .ej-sec-group-header {
  flex: 0 0 100% !important;
  max-width: 100% !important;
  width: 100%;
}
.ej-sections-dynamic .ej-card-body {
  min-width: 0;
  max-width: 100%;
  box-sizing: border-box;
}
.ej-sections-dynamic .ej-card-title,
.ej-sections-dynamic .ej-card-desc,
.ej-sections-dynamic .ej-const-meta {
  overflow-wrap: anywhere;
  word-break: break-word;
}
.ej-sections-dynamic[data-cols="3"] .ej-card-title {
  font-size: 1.08rem;
}
.ej-sections-dynamic[data-cols="4"] .ej-card-title {
  font-size: 0.98rem;
  line-height: 1.3;
}
.ej-sections-dynamic[data-cols="4"] .ej-card-desc {
  font-size: 0.8rem;
}
.ej-sections-dynamic[data-cols="3"] .ej-card,
.ej-sections-dynamic[data-cols="4"] .ej-card {
  padding: 1.1rem 1.15rem;
}
.ej-view-controls {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  flex-wrap: wrap;
}
.ej-sections-dynamic .ej-sort-box {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}
.ej-sections-dynamic .ej-sec-card-centered {
  position: relative;
  justify-content: center;
  text-align: center;
  padding-left: 2.8rem;
  padding-right: 2.8rem;
}
.ej-sections-dynamic .ej-sec-card-centered .ej-card-body {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
}
.ej-sections-dynamic .ej-sec-card-centered .ej-card-title,
.ej-sections-dynamic .ej-sec-card-centered .ej-card-desc {
  text-align: center;
}
.ej-sections-dynamic .ej-sec-card-centered .ej-card-go {
  position: absolute;
  right: 1.35rem;
  top: 50%;
  transform: translateY(-50%);
}

/* Жёсткая привязка цветов и шрифта модалки к выбранной теме */
.ej-sections-dynamic .ej-modal-box {
  background: var(--ej-r-bg) !important;
  color: var(--ej-r-text) !important;
  border-color: var(--ej-r-border) !important;
  color-scheme: var(--ej-r-scheme);
  font-family: var(--ej-r-font) !important;
  transition: background 0.2s ease, color 0.2s ease;
}
.ej-sections-dynamic .ej-modal-close {
  color: var(--ej-r-muted) !important;
}
.ej-sections-dynamic .ej-modal-close:hover {
  color: var(--ej-r-heading) !important;
}
.ej-sections-dynamic .ej-reader .ej-const-meta,
.ej-sections-dynamic .ej-reader .ej-const-meta span,
.ej-sections-dynamic .ej-reader .ej-const-meta strong {
  color: var(--ej-r-muted) !important;
}
.ej-sections-dynamic .ej-reader-body,
.ej-sections-dynamic .ej-reader-body p,
.ej-sections-dynamic .ej-reader-body li,
.ej-sections-dynamic .ej-reader-body div,
.ej-sections-dynamic .ej-reader-body span,
.ej-sections-dynamic .ej-reader-body strong,
.ej-sections-dynamic .ej-reader-body em {
  color: var(--ej-r-text) !important;
  font-family: var(--ej-r-font) !important;
  opacity: 1 !important;
  line-height: 1.72;
}
.ej-sections-dynamic .ej-reader-body h1,
.ej-sections-dynamic .ej-reader-body h2,
.ej-sections-dynamic .ej-reader-body h3,
.ej-sections-dynamic .ej-reader-title {
  color: var(--ej-r-heading) !important;
  font-family: var(--ej-r-font) !important;
  opacity: 1 !important;
}
.ej-sections-dynamic .ej-reader-body a {
  color: var(--ej-r-accent) !important;
  background: transparent !important;
  text-decoration: underline;
  word-break: break-all;
}
.ej-sections-dynamic .ej-reader-body a:hover {
  color: var(--ej-r-heading) !important;
}
.ej-sections-dynamic .ej-reader-body code {
  background: var(--ej-r-code-bg) !important;
  color: var(--ej-r-text) !important;
  padding: 0.1em 0.35em;
  border-radius: 3px;
}
.ej-sections-dynamic .ej-reader-body blockquote {
  color: var(--ej-r-muted) !important;
  border-left: 3px solid var(--ej-r-accent) !important;
  background: var(--ej-r-quote-bg) !important;
  padding: 0.5rem 0.9rem;
  margin: 0.8rem 0;
}
.ej-sections-dynamic .ej-reader-body hr {
  border: none;
  border-top: 1px solid var(--ej-r-border);
  margin: 1.1rem 0;
}
.ej-sections-dynamic .ej-reader .ej-action-btn {
  color: var(--ej-r-text) !important;
  border-color: var(--ej-r-border) !important;
  background: var(--ej-r-quote-bg) !important;
}

@media (max-width: 768px) {
  .ej-desktop-only {
    display: none !important;
  }
  .ej-topbar {
    align-items: flex-start !important;
    flex-wrap: wrap;
  }
  .ej-topbar-right {
    gap: 0.4rem;
  }
  .ej-pref-select {
    font-size: 0.7rem;
    padding: 0.3rem 0.45rem;
  }
  .ej-sections-dynamic .ej-const-wrap {
    padding-left: 0.85rem !important;
    padding-right: 0.85rem !important;
    max-width: 100% !important;
  }
  .ej-sections-dynamic .ej-grid {
    gap: 0.85rem !important;
  }
  .ej-sections-dynamic .ej-grid > .ej-card {
    flex: 0 0 100% !important;
    max-width: 100% !important;
  }
  .ej-sections-dynamic .ej-card {
    padding: 1rem 0.95rem !important;
    overflow: hidden;
  }
  .ej-sections-dynamic .ej-card-title {
    font-size: 1.05rem !important;
    line-height: 1.3 !important;
  }
  .ej-sections-dynamic .ej-card-desc {
    font-size: 0.82rem !important;
    line-height: 1.45 !important;
  }
  .ej-sections-dynamic .ej-card-go {
    display: none;
  }
  .ej-sections-dynamic .ej-const-toolbar {
    flex-direction: column;
    align-items: stretch;
    gap: 0.65rem;
  }
  .ej-sections-dynamic .ej-toolbar-left,
  .ej-sections-dynamic .ej-toolbar-right {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
    width: 100%;
  }
  .ej-sections-dynamic .ej-sort-box {
    width: 100%;
    justify-content: space-between;
  }
  .ej-sections-dynamic .ej-const-select {
    flex: 1;
    max-width: 210px;
  }
  .ej-sections-dynamic .ej-action-btn,
  .ej-sections-dynamic .ej-cta-sm {
    font-size: 0.72rem;
    padding: 0.5rem 0.75rem;
  }
  .ej-sections-dynamic .ej-pagination {
    gap: 0.5rem;
    flex-wrap: wrap;
    justify-content: center;
  }
}
</style>

<div id="ej-sec-root" class="ej-hero ej-constellations-page ej-sections-dynamic" data-cols="2" data-reader-theme="dark">
<div class="ej-topbar">
<a href="/" class="ej-back-link" data-router-ignore onclick="window.location.href='/'; return false;">← НА ГЛАВНУЮ</a>
<div class="ej-topbar-right">
<div class="ej-prefs-bar">
<select id="ej-sec-font" class="ej-pref-select" title="Шрифт текста" aria-label="Шрифт текста"></select>
<select id="ej-sec-theme" class="ej-pref-select" title="Тема сайта и читалки" aria-label="Тема сайта и читалки"></select>
</div>
<div id="ej-sec-auth-bar" class="ej-auth-bar"></div>
</div>
</div>
<main class="ej-const-wrap">
<div class="ej-small-star">✦</div>
<div class="ej-title-wrap">
<span class="ej-line"></span>
<h1 id="ej-sec-title" class="ej-title ej-title-sm">Разделы</h1>
<span class="ej-line"></span>
</div>
<div id="ej-sec-subtitle" class="ej-subtitle">АРХИВ И ПРОСТРАНСТВА ПУТИ</div>
<div id="ej-sec-toolbar" class="ej-const-toolbar">
<div class="ej-toolbar-left">
<button id="ej-sec-back-root" class="ej-action-btn" style="display:none;">← ВСЕ РАЗДЕЛЫ</button>
<button id="ej-sec-back-parent" class="ej-action-btn" style="display:none;">← НАЗАД В РАЗДЕЛ</button>
<button id="ej-sec-users-btn" class="ej-action-btn" style="display:none;">✦ УЧАСТНИКИ</button>
<button id="ej-sec-manage-btn" class="ej-action-btn" style="display:none;">⚙ УПРАВЛЕНИЕ РАЗДЕЛАМИ</button>
<div id="ej-sec-view-controls" class="ej-view-controls" style="display:none;">
<div class="ej-sort-box">
<label for="ej-sec-sort" class="ej-sort-label">Сортировка:</label>
<select id="ej-sec-sort" class="ej-const-select">
<option value="date-desc">Сначала новые</option>
<option value="date-asc">Сначала старые</option>
<option value="name-asc">По названию (А → Я)</option>
<option value="name-desc">По названию (Я → А)</option>
</select>
</div>
<div class="ej-sort-box ej-desktop-only">
<label for="ej-sec-cols" class="ej-sort-label">Сетка:</label>
<select id="ej-sec-cols" class="ej-const-select">
<option value="1">1 кол.</option>
<option value="2">2 кол.</option>
<option value="3">3 кол.</option>
<option value="4">4 кол.</option>
</select>
</div>
<div class="ej-sort-box">
<label for="ej-sec-pagesize" class="ej-sort-label">На странице:</label>
<select id="ej-sec-pagesize" class="ej-const-select">
<option value="12">12</option>
<option value="24">24</option>
<option value="48">48</option>
<option value="96">96</option>
<option value="all">Все</option>
</select>
</div>
</div>
</div>
<div class="ej-toolbar-right">
<button id="ej-sec-import-btn" class="ej-action-btn" style="display:none;">⇧ ИМПОРТ ФАЙЛОВ</button>
<button id="ej-sec-new-folder" class="ej-cta ej-cta-sm" style="display:none;">+ СОЗДАТЬ ПАПКУ</button>
<button id="ej-sec-new-doc" class="ej-cta ej-cta-sm" style="display:none;">+ СОЗДАТЬ ЗАПИСЬ</button>
</div>
</div>
<div id="ej-sec-status" class="ej-const-status">Загрузка архива...</div>
<div id="ej-sec-grid" class="ej-grid"></div>
<div id="ej-sec-pagination" class="ej-pagination" style="display:none;"></div>
</main>
<div id="ej-sec-modal" class="ej-modal" style="display:none;">
<div class="ej-modal-box">
<button id="ej-sec-modal-close" class="ej-modal-close">✕</button>
<div id="ej-sec-modal-content"></div>
</div>
</div>
<div id="ej-sec-undo-toast" style="display:none;position:fixed;bottom:1.5rem;left:50%;transform:translateX(-50%);z-index:10050;background:#10141f;border:1px solid #d4af6a;box-shadow:0 12px 32px rgba(0,0,0,0.75);padding:0.75rem 1.2rem;border-radius:4px;align-items:center;gap:1rem;font-family:inherit;">
<span id="ej-sec-undo-text" style="font-size:0.85rem;color:#e8e4d9;">Изменения сохранены</span>
<button id="ej-sec-undo-btn" class="ej-action-btn" style="border-color:#d4af6a;color:#d4af6a;white-space:nowrap;">↶ Отменить действие</button>
</div>
</div>

<script>
(function() {
  const OWNER = "Favilandia";
  const REPO = "Earthly_Journey";
  const PREFERRED_CATEGORIES = ["Разделы", "Созвездия", "General"];
  const SCHEMA_TITLE = "__sections_schema__";
  const PRESENCE_TITLE = "__user_presence__";
  const META_TITLE = "__constellation_meta__";
  const MAX_DOC_CHARS = 60000;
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

  const DEFAULT_SCHEMA = {
    admins: [],
    userNames: {},
    sections: [
      {
        id: "sec_constellations",
        type: "section",
        title: "Созвездия",
        desc: "Личные пространства, дневники, сны и свидетельства Звёздных.",
        span: 2,
        publicWrite: true,
        link: "/constellations",
        folders: []
      }
    ]
  };
  let currentUser = null;
  let isAdmin = false;
  let repoId = null;
  let targetCategoryId = null;
  let schemaDiscussionId = null;
  let myOwnSchemaId = null;
  let schema = JSON.parse(JSON.stringify(DEFAULT_SCHEMA));
  let allDocs = [];
  let usersDirectory = new Map();
  let myPresenceId = null;
  let presenceTimer = null;
  let activeSectionId = null;
  let activeFolderId = null;
  let activeSubfolderId = null;
  let currentPage = 1;
  let undoTimer = null;
  let undoTickInterval = null;
  let ejImportAbortController = null;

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
    const root = document.getElementById("ej-sec-root");
    if (root) root.style.setProperty("--ej-r-font", found.css);
    localStorage.setItem("ej_sec_font", found.id);
    const topSel = document.getElementById("ej-sec-font");
    if (topSel && topSel.value !== found.id) topSel.value = found.id;
    const modalSel = document.getElementById("ej-reader-font-sel");
    if (modalSel && modalSel.value !== found.id) modalSel.value = found.id;
  }
  function applyReaderTheme(themeId) {
    const found = READER_THEMES.find(t => t.id === themeId) || READER_THEMES[0];
    const root = document.getElementById("ej-sec-root");
    if (root) root.setAttribute("data-reader-theme", found.id);
    localStorage.setItem("ej_sec_theme", found.id);
    const topSel = document.getElementById("ej-sec-theme");
    if (topSel && topSel.value !== found.id) topSel.value = found.id;
    const modalSel = document.getElementById("ej-reader-theme-sel");
    if (modalSel && modalSel.value !== found.id) modalSel.value = found.id;
  }
  function buildFontOptionsHtml(selectedId) {
    return READER_FONTS.map(f => `<option value="${f.id}" ${f.id === selectedId ? "selected" : ""}>${f.label}</option>`).join("");
  }
  function buildThemeOptionsHtml(selectedId) {
    return READER_THEMES.map(t => `<option value="${t.id}" ${t.id === selectedId ? "selected" : ""}>${t.label}</option>`).join("");
  }
  function initReaderPrefs() {
    const fontSel = document.getElementById("ej-sec-font");
    const themeSel = document.getElementById("ej-sec-theme");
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

  function getGridCols() {
    const saved = Number(localStorage.getItem("ej_sec_cols"));
    return [1, 2, 3, 4].includes(saved) ? saved : 2;
  }
  function getPageSizeValue() {
    const saved = localStorage.getItem("ej_sec_page_size");
    return ["12", "24", "48", "96", "all"].includes(saved) ? saved : "12";
  }
  function applyGridCols(cols) {
    const root = document.getElementById("ej-sec-root");
    const grid = document.getElementById("ej-sec-grid");
    if (root) root.setAttribute("data-cols", String(cols));
    if (grid) grid.style.setProperty("--ej-cols", String(cols));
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
  function genId(prefix) {
    return prefix + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }
  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  function sleepWithAbort(ms, signal) {
    return new Promise((resolve, reject) => {
      const id = setTimeout(resolve, ms);
      if (signal) {
        if (signal.aborted) {
          clearTimeout(id);
          return reject(new DOMException("Импорт остановлен", "AbortError"));
        }
        signal.addEventListener("abort", () => {
          clearTimeout(id);
          reject(new DOMException("Импорт остановлен", "AbortError"));
        }, { once: true });
      }
    });
  }
  function slugifyPathPart(str) {
    return String(str || "item")
      .trim()
      .replace(/[\\/:*?"<>|]+/g, "_")
      .replace(/\s+/g, "_")
      .replace(/_+/g, "_")
      .replace(/^_+|_+$/g, "");
  }
  function isBotAccount(login) {
    const lower = String(login || "").toLowerCase();
    if (!lower || lower === "unknown") return true;
    if (IGNORED_BOTS.has(lower)) return true;
    if (lower.endsWith("[bot]") || lower.endsWith("-bot")) return true;
    return false;
  }
  function isOwnerLogin(login) {
    return String(login || "").toLowerCase() === OWNER.toLowerCase();
  }
  function isAdminLogin(login) {
    if (!login) return false;
    if (isOwnerLogin(login)) return true;
    const lower = String(login).toLowerCase();
    return (schema.admins || []).some(a => String(a).toLowerCase() === lower);
  }
  function getUserDisplayName(login) {
    if (!login) return "";
    const custom = schema.userNames && schema.userNames[String(login).toLowerCase()];
    return custom ? custom : login;
  }
  function formatLastSeen(isoDate) {
    if (!isoDate) return { text: "Не заходил(а)", online: false };
    const ts = new Date(isoDate).getTime();
    if (isNaN(ts)) return { text: "Не заходил(а)", online: false };
    const diffMs = Math.max(0, Date.now() - ts);
    const mins = Math.floor(diffMs / 60000);
    if (mins < 5) return { text: "Онлайн", online: true };
    if (mins < 60) return { text: mins + " мин. назад", online: false };
    const hours = Math.floor(mins / 60);
    if (hours < 24) return { text: hours + " ч. назад", online: false };
    const days = Math.floor(hours / 24);
    if (days === 1) return { text: "Вчера", online: false };
    if (days < 30) return { text: days + " дн. назад", online: false };
    const months = Math.floor(days / 30);
    return { text: months + " мес. назад", online: false };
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
    html = html.replace(/`([^`]+)`/g, (_, inner) => {
      const trimmed = inner.trim();
      if (/^https?:\/\/[^\s<>"]+$/i.test(trimmed)) {
        return `<a href="${trimmed}" target="_blank" rel="noopener noreferrer">${trimmed}</a>`;
      }
      return `<code>${inner}</code>`;
    });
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
  function parseDocBody(rawBody) {
    const match = String(rawBody || "").match(/^<!--\s*ej:sec=([^;]*);fld=([^;\s>]*)(?:;sub=([^\s>;]*))?(?:;parts=(\d+))?\s*-->\r?\n?/);
    if (!match) return null;
    return {
      sectionId: match[1] || "",
      folderId: match[2] || "",
      subfolderId: match[3] || "",
      partsCount: match[4] ? Number(match[4]) : 1,
      cleanBody: rawBody.slice(match[0].length)
    };
  }
  function packDocBody(sectionId, folderId, subfolderId, cleanBody, partsCount = 1) {
    const subPart = subfolderId ? `;sub=${subfolderId}` : "";
    const cntPart = partsCount > 1 ? `;parts=${partsCount}` : "";
    return `<!-- ej:sec=${sectionId || ""};fld=${folderId || ""}${subPart}${cntPart} -->\n${cleanBody}`;
  }
  function parsePartComment(rawBody) {
    const match = String(rawBody || "").match(/^<!--\s*ej:part=(\d+)\s*-->\r?\n?/);
    if (!match) return null;
    return {
      partNum: Number(match[1]),
      cleanBody: rawBody.slice(match[0].length)
    };
  }
  function packPartComment(partNum, cleanBody) {
    return `<!-- ej:part=${partNum} -->\n${cleanBody}`;
  }
  function splitTextIntoChunks(text, maxLen = MAX_DOC_CHARS) {
    const str = String(text || "");
    if (str.length <= maxLen) return [str];
    const chunks = [];
    let rest = str;
    while (rest.length > maxLen) {
      let cut = rest.lastIndexOf("\n\n", maxLen);
      if (cut < maxLen * 0.5) cut = rest.lastIndexOf("\n", maxLen);
      if (cut < maxLen * 0.5) cut = maxLen;
      chunks.push(rest.slice(0, cut).trim());
      rest = rest.slice(cut).trim();
    }
    if (rest) chunks.push(rest);
    return chunks;
  }
  async function fetchDocPartComments(docId) {
    if (!getToken()) return [];
    const data = await ghGraphQL(`query($id: ID!) { node(id: $id) { ... on Discussion { comments(first: 100) { nodes { id body } } } } }`, { id: docId });
    const nodes = (data && data.node && data.node.comments && data.node.comments.nodes) ? data.node.comments.nodes : [];
    const parts = [];
    for (const c of nodes) {
      const parsed = parsePartComment(c.body);
      if (parsed) {
        parts.push({ id: c.id, partNum: parsed.partNum, body: parsed.cleanBody });
      }
    }
    parts.sort((a, b) => a.partNum - b.partNum);
    return parts;
  }
  async function fetchDocPartCommentsPublic(docNumber) {
    if (!docNumber) return [];
    const res = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/discussions/${docNumber}/comments?per_page=100`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const nodes = await res.json();
    const parts = [];
    for (const c of nodes) {
      const parsed = parsePartComment(c.body);
      if (parsed) {
        parts.push({ id: c.node_id || c.id, partNum: parsed.partNum, body: parsed.cleanBody });
      }
    }
    parts.sort((a, b) => a.partNum - b.partNum);
    return parts;
  }
  async function fetchDocFullText(doc) {
    if (!doc) return "";
    if (!doc.partsCount || doc.partsCount <= 1) return doc.body;
    const parts = getToken()
      ? await fetchDocPartComments(doc.id)
      : await fetchDocPartCommentsPublic(doc.number);
    if (parts.length === 0) return doc.body;
    return [doc.body, ...parts.map(p => p.body)].join("\n\n");
  }
  async function saveDocWithParts(existingDoc, secId, fldId, subId, title, fullText, onStatus = null) {
    const chunks = splitTextIntoChunks(fullText, MAX_DOC_CHARS);
    const totalParts = chunks.length;
    const packedFirst = packDocBody(secId, fldId, subId, chunks[0], totalParts);
    if (!existingDoc) {
      if (!targetCategoryId) throw new Error("Не найдена категория в GitHub Discussions.");
      const res = await ghGraphQL(`mutation($repoId: ID!, $catId: ID!, $title: String!, $body: String!) { createDiscussion(input: {repositoryId: $repoId, categoryId: $catId, title: $title, body: $body}) { discussion { id number } } }`, { repoId, catId: targetCategoryId, title, body: packedFirst });
      const newDocId = res.createDiscussion.discussion.id;
      const newDocNumber = res.createDiscussion.discussion.number;
      for (let k = 1; k < chunks.length; k++) {
        if (onStatus) onStatus(`Сохранение части ${k + 1}/${chunks.length}...`);
        await ghGraphQL(`mutation($discussionId: ID!, $body: String!) { addDiscussionComment(input: {discussionId: $discussionId, body: $body}) { comment { id } } }`, { discussionId: newDocId, body: packPartComment(k + 1, chunks[k]) });
        if (k < chunks.length - 1) await sleep(600);
      }
      return { id: newDocId, number: newDocNumber, firstBody: chunks[0], partsCount: totalParts };
    } else {
      const existingParts = await fetchDocPartComments(existingDoc.id);
      await ghGraphQL(`mutation($id: ID!, $title: String!, $body: String!) { updateDiscussion(input: {discussionId: $id, title: $title, body: $body}) { discussion { id } } }`, { id: existingDoc.id, title, body: packedFirst });
      for (let k = 1; k < chunks.length; k++) {
        const partNum = k + 1;
        const packedComment = packPartComment(partNum, chunks[k]);
        const oldComment = existingParts[k - 1];
        if (onStatus) onStatus(`Обновление части ${partNum}/${chunks.length}...`);
        if (oldComment) {
          await ghGraphQL(`mutation($id: ID!, $body: String!) { updateDiscussionComment(input: {commentId: $id, body: $body}) { comment { id } } }`, { id: oldComment.id, body: packedComment });
        } else {
          await ghGraphQL(`mutation($discussionId: ID!, $body: String!) { addDiscussionComment(input: {discussionId: $discussionId, body: $body}) { comment { id } } }`, { discussionId: existingDoc.id, body: packedComment });
        }
        await sleep(400);
      }
      for (let j = chunks.length - 1; j < existingParts.length; j++) {
        await ghGraphQL(`mutation($id: ID!) { deleteDiscussionComment(input: {id: $id}) { clientMutationId } }`, { id: existingParts[j].id });
      }
      return { id: existingDoc.id, number: existingDoc.number, firstBody: chunks[0], partsCount: totalParts };
    }
  }
  function parseImportedFile(filename, rawText) {
    const text = String(rawText || "").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();
    const title = String(filename || "Без названия").replace(/\.(txt|md)$/i, "").replace(/_/g, " ").trim();
    const parts = text.split(/\n{2,}/);
    const firstBlock = parts[0] || "";
    const firstLines = firstBlock.split("\n").map(l => l.trim()).filter(Boolean);
    const isHeaderBlock = firstLines.some(l => /^(Видео|Ссылка|Тема|Тайминг)\s*:/i.test(l));
    let headerLines = [];
    let finalBody = text || "(пусто)";
    if (isHeaderBlock) {
      headerLines = firstLines;
      const mainBody = parts.slice(1).join("\n\n").trim();
      const headerText = headerLines.join("\n");
      finalBody = mainBody ? `${headerText}\n\n---\n\n${mainBody}` : headerText;
    }
    return { filename, title: title || "Без названия", headerLines, body: finalBody };
  }
  function countDocsInSectionDeep(sectionId) {
    return allDocs.filter(d => d.sectionId === sectionId).length;
  }
  function countDocsInFolderDeep(sectionId, folderId) {
    return allDocs.filter(d => d.sectionId === sectionId && d.folderId === folderId).length;
  }
  function countDocsInSubfolder(sectionId, folderId, subfolderId) {
    return allDocs.filter(d => d.sectionId === sectionId && d.folderId === folderId && d.subfolderId === subfolderId).length;
  }
  function blockDeleteWithAlert(kindLabel, title, count) {
    alert(`Нельзя удалить ${kindLabel} «${title}», пока внутри есть записи (${count} шт.).\nСначала очистите или перенесите записи.`);
  }
  function clearUndoToast() {
    if (undoTimer) {
      clearTimeout(undoTimer);
      undoTimer = null;
    }
    if (undoTickInterval) {
      clearInterval(undoTickInterval);
      undoTickInterval = null;
    }
    const toast = document.getElementById("ej-sec-undo-toast");
    if (toast) toast.style.display = "none";
  }
  function showUndoToast(label, prevSchemaSnapshot, onAfterUndo = null) {
    clearUndoToast();
    const toast = document.getElementById("ej-sec-undo-toast");
    const textEl = document.getElementById("ej-sec-undo-text");
    const btn = document.getElementById("ej-sec-undo-btn");
    if (!toast || !textEl || !btn) return;
    let secondsLeft = 10;
    textEl.textContent = label || "Изменения сохранены";
    btn.disabled = false;
    btn.textContent = `↶ Отменить действие (${secondsLeft})`;
    toast.style.display = "flex";
    undoTickInterval = setInterval(() => {
      secondsLeft--;
      if (secondsLeft > 0) {
        btn.textContent = `↶ Отменить действие (${secondsLeft})`;
      }
    }, 1000);
    undoTimer = setTimeout(() => {
      clearUndoToast();
    }, 10000);
    btn.onclick = async () => {
      btn.disabled = true;
      btn.textContent = "Отмена...";
      try {
        await saveSchema(prevSchemaSnapshot);
        clearUndoToast();
        renderView();
        if (onAfterUndo) onAfterUndo();
      } catch (e) {
        alert("Не удалось отменить действие: " + e.message);
        clearUndoToast();
      }
    };
  }
  async function ghGraphQL(query, variables = {}) {
    const token = getToken();
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({ query, variables })
    });
    const json = await res.json();
    if (json.errors) throw new Error(json.errors[0].message);
    return json.data;
  }
  async function initAuth() {
    const bar = document.getElementById("ej-sec-auth-bar");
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
          <button id="ej-sec-logout" title="Выйти">Выйти</button>
        </div>
      `;
      document.getElementById("ej-sec-logout").onclick = () => {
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
  function upsertUserRecord(login, avatar, lastSeen, isPresenceRecord = false) {
    if (isBotAccount(login)) return;
    const key = login.toLowerCase();
    const existing = usersDirectory.get(key) || {
      login,
      avatar: avatar || "",
      lastSeen: null,
      hasPresence: false
    };
    if (avatar && !existing.avatar) existing.avatar = avatar;
    if (lastSeen) {
      if (isPresenceRecord) {
        if (!existing.hasPresence || new Date(lastSeen) > new Date(existing.lastSeen || 0)) {
          existing.lastSeen = lastSeen;
          existing.hasPresence = true;
        }
      } else if (!existing.hasPresence) {
        if (!existing.lastSeen || new Date(lastSeen) > new Date(existing.lastSeen)) {
          existing.lastSeen = lastSeen;
        }
      }
    }
    usersDirectory.set(key, existing);
  }
  async function syncPresence(force = false) {
    if (!currentUser || !getToken() || !repoId || !targetCategoryId) return;
    const key = currentUser.login.toLowerCase();
    const existing = usersDirectory.get(key);
    const nowIso = new Date().toISOString();
    if (!force && existing && existing.hasPresence && existing.lastSeen) {
      const age = Date.now() - new Date(existing.lastSeen).getTime();
      if (age < 90 * 1000) return;
    }
    try {
      if (myPresenceId) {
        await ghGraphQL(`mutation($id: ID!, $title: String!, $body: String!) { updateDiscussion(input: {discussionId: $id, title: $title, body: $body}) { discussion { id } } }`, { id: myPresenceId, title: PRESENCE_TITLE, body: nowIso });
      } else {
        const res = await ghGraphQL(`mutation($repoId: ID!, $catId: ID!, $title: String!, $body: String!) { createDiscussion(input: {repositoryId: $repoId, categoryId: $catId, title: $title, body: $body}) { discussion { id } } }`, { repoId, catId: targetCategoryId, title: PRESENCE_TITLE, body: nowIso });
        myPresenceId = res.createDiscussion.discussion.id;
      }
      upsertUserRecord(currentUser.login, currentUser.avatar_url, nowIso, true);
    } catch (e) {}
  }
  async function loadAllData() {
    const status = document.getElementById("ej-sec-status");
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
          const nodes = data.repository.discussions.nodes.map(d => ({
            id: d.id,
            number: d.number,
            title: d.title,
            body: d.body,
            updatedAt: d.updatedAt,
            author: d.author ? d.author.login : "unknown",
            avatar: d.author ? d.author.avatarUrl : ""
          }));
          rawItems = rawItems.concat(nodes);
          hasNextPage = data.repository.discussions.pageInfo.hasNextPage;
          cursor = data.repository.discussions.pageInfo.endCursor;
        }
      } else {
        const GUEST_CACHE_KEY = `ej_sec_guest_cache_${OWNER}_${REPO}`;
        const GUEST_CACHE_TTL_MS = 10 * 60 * 1000;
        let cached = null;
        try {
          const saved = localStorage.getItem(GUEST_CACHE_KEY);
          if (saved) cached = JSON.parse(saved);
        } catch (e) {}

        const cacheFresh = cached && Array.isArray(cached.items) && (Date.now() - cached.ts < GUEST_CACHE_TTL_MS);

        if (cacheFresh) {
          rawItems = cached.items;
        } else {
          try {
            let page = 1;
            let keepFetching = true;
            while (keepFetching) {
              const res = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/discussions?per_page=100&page=${page}`);
              if (!res.ok) {
                if (res.status === 403 && res.headers.get("x-ratelimit-remaining") === "0") {
                  const resetSec = Number(res.headers.get("x-ratelimit-reset"));
                  const resetTime = resetSec
                    ? new Date(resetSec * 1000).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })
                    : "";
                  const err = new Error(
                    `Лимит GitHub API для гостей исчерпан${resetTime ? ` (сброс в ${resetTime})` : ""}. Войдите через GitHub или попробуйте позже.`
                  );
                  err.isRateLimit = true;
                  throw err;
                }
                throw new Error(`Не удалось загрузить данные (HTTP ${res.status})`);
              }
              const items = await res.json();
              const mapped = items.map(d => ({
                id: d.node_id,
                number: d.number,
                title: d.title,
                body: d.body,
                updatedAt: d.updated_at,
                author: d.user ? d.user.login : "unknown",
                avatar: d.user ? d.user.avatar_url : ""
              }));
              rawItems = rawItems.concat(mapped);
              if (items.length < 100) keepFetching = false;
              else page++;
            }
            try {
              localStorage.setItem(GUEST_CACHE_KEY, JSON.stringify({ ts: Date.now(), items: rawItems }));
            } catch (e) {}
          } catch (fetchErr) {
            if (cached && Array.isArray(cached.items)) {
              rawItems = cached.items;
              console.warn("Показана сохранённая копия архива:", fetchErr.message);
            } else {
              throw fetchErr;
            }
          }
        }
      }
      schemaDiscussionId = null;
      myOwnSchemaId = null;
      allDocs = [];
      usersDirectory = new Map();
      myPresenceId = null;
      upsertUserRecord(OWNER, "", null, false);
      let seedAdmins = [];
      const ownerSchemaItem = rawItems.find(i => i.title === SCHEMA_TITLE && isOwnerLogin(i.author));
      if (ownerSchemaItem) {
        try {
          const parsedOwner = JSON.parse(ownerSchemaItem.body);
          if (parsedOwner && Array.isArray(parsedOwner.admins)) {
            seedAdmins = parsedOwner.admins.map(a => String(a).toLowerCase());
          }
        } catch (e) {}
      }
      const validSchemas = rawItems
        .filter(i => i.title === SCHEMA_TITLE && (isOwnerLogin(i.author) || seedAdmins.includes(i.author.toLowerCase())))
        .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
      if (validSchemas.length > 0) {
        const latestSchema = validSchemas[0];
        schemaDiscussionId = latestSchema.id;
        try {
          const parsed = JSON.parse(latestSchema.body);
          if (parsed && Array.isArray(parsed.sections)) {
            schema = {
              admins: Array.isArray(parsed.admins) ? parsed.admins : [],
              userNames: (parsed.userNames && typeof parsed.userNames === "object") ? parsed.userNames : {},
              sections: parsed.sections
            };
          }
        } catch (e) {}
      }
      if (currentUser) {
        const mySchema = rawItems.find(i => i.title === SCHEMA_TITLE && i.author.toLowerCase() === currentUser.login.toLowerCase());
        if (mySchema) myOwnSchemaId = mySchema.id;
      }
      (schema.admins || []).forEach(adm => upsertUserRecord(adm, "", null, false));
      Object.keys(schema.userNames || {}).forEach(uKey => upsertUserRecord(uKey, "", null, false));
      rawItems.forEach(item => {
        if (item.title === SCHEMA_TITLE) {
          upsertUserRecord(item.author, item.avatar, item.updatedAt, false);
          return;
        }
        if (item.title === PRESENCE_TITLE) {
          const cleanTs = String(item.body || "").trim();
          const validTs = !isNaN(new Date(cleanTs).getTime()) ? cleanTs : item.updatedAt;
          upsertUserRecord(item.author, item.avatar, validTs, true);
          if (currentUser && item.author.toLowerCase() === currentUser.login.toLowerCase() && !myPresenceId) {
            myPresenceId = item.id;
          }
          return;
        }
        if (item.title === META_TITLE) {
          upsertUserRecord(item.author, item.avatar, item.updatedAt, false);
          return;
        }
        upsertUserRecord(item.author, item.avatar, item.updatedAt, false);
        const parsedDoc = parseDocBody(item.body);
        if (parsedDoc) {
          allDocs.push({
            id: item.id,
            number: item.number,
            title: item.title,
            body: parsedDoc.cleanBody,
            sectionId: parsedDoc.sectionId,
            folderId: parsedDoc.folderId,
            subfolderId: parsedDoc.subfolderId,
            partsCount: parsedDoc.partsCount || 1,
            updatedAt: item.updatedAt,
            author: item.author,
            avatar: item.avatar
          });
        }
      });
      isAdmin = currentUser ? isAdminLogin(currentUser.login) : false;
      if (currentUser) {
        upsertUserRecord(currentUser.login, currentUser.avatar_url, new Date().toISOString(), true);
        const pillName = document.querySelector("#ej-sec-auth-bar .ej-user-pill span");
        if (pillName) pillName.textContent = getUserDisplayName(currentUser.login);
        syncPresence(false);
      }
      renderView();
    } catch (err) {
      if (status) status.textContent = "Ошибка загрузки: " + err.message;
    }
  }
  async function saveSchema(newSchema) {
    const cleanAdmins = Array.from(new Set(
      (newSchema.admins || [])
        .map(a => String(a).trim())
        .filter(a => a && !isOwnerLogin(a))
    ));
    const cleanNames = {};
    Object.entries(newSchema.userNames || {}).forEach(([k, v]) => {
      const val = String(v || "").trim();
      if (k && val) cleanNames[k.toLowerCase()] = val;
    });
    const normalized = {
      admins: cleanAdmins,
      userNames: cleanNames,
      sections: newSchema.sections || []
    };
    const payload = JSON.stringify(normalized, null, 2);
    if (schemaDiscussionId) {
      try {
        await ghGraphQL(`mutation($id: ID!, $title: String!, $body: String!) { updateDiscussion(input: {discussionId: $id, title: $title, body: $body}) { discussion { id } } }`, { id: schemaDiscussionId, title: SCHEMA_TITLE, body: payload });
        schema = normalized;
        isAdmin = currentUser ? isAdminLogin(currentUser.login) : false;
        return;
      } catch (e) {}
    }
    if (myOwnSchemaId) {
      await ghGraphQL(`mutation($id: ID!, $title: String!, $body: String!) { updateDiscussion(input: {discussionId: $id, title: $title, body: $body}) { discussion { id } } }`, { id: myOwnSchemaId, title: SCHEMA_TITLE, body: payload });
      schemaDiscussionId = myOwnSchemaId;
    } else {
      if (!targetCategoryId) throw new Error("Не найдена категория в GitHub Discussions.");
      const res = await ghGraphQL(`mutation($repoId: ID!, $catId: ID!, $title: String!, $body: String!) { createDiscussion(input: {repositoryId: $repoId, categoryId: $catId, title: $title, body: $body}) { discussion { id } } }`, { repoId, catId: targetCategoryId, title: SCHEMA_TITLE, body: payload });
      myOwnSchemaId = res.createDiscussion.discussion.id;
      schemaDiscussionId = myOwnSchemaId;
    }
    schema = normalized;
    isAdmin = currentUser ? isAdminLogin(currentUser.login) : false;
  }
  async function applySchemaMutation(mutateFn, undoLabel, onAfterUndo = null) {
    const prevSnapshot = JSON.parse(JSON.stringify(schema));
    const nextSchema = JSON.parse(JSON.stringify(schema));
    mutateFn(nextSchema);
    await saveSchema(nextSchema);
    renderView();
    showUndoToast(undoLabel, prevSnapshot, onAfterUndo);
  }
  function sortItems(list, mode) {
    const arr = [...list];
    arr.sort((a, b) => {
      if (mode === "date-asc") {
        const ta = a.updatedAt || a.createdAt || 0;
        const tb = b.updatedAt || b.createdAt || 0;
        if (ta !== tb) return new Date(ta) - new Date(tb);
        return String(a.id).localeCompare(String(b.id));
      }
      if (mode === "name-asc") {
        return String(a.title || "").localeCompare(String(b.title || ""), "ru", { numeric: true, sensitivity: "base" });
      }
      if (mode === "name-desc") {
        return String(b.title || "").localeCompare(String(a.title || ""), "ru", { numeric: true, sensitivity: "base" });
      }
      const ta = a.updatedAt || a.createdAt || 0;
      const tb = b.updatedAt || b.createdAt || 0;
      if (ta !== tb) return new Date(tb) - new Date(ta);
      return String(b.id).localeCompare(String(a.id));
    });
    return arr;
  }
  function renderPagination(totalItems, pageSize) {
    const pagEl = document.getElementById("ej-sec-pagination");
    if (!pagEl) return;
    if (pageSize >= totalItems) {
      pagEl.style.display = "none";
      pagEl.innerHTML = "";
      return;
    }
    const totalPages = Math.ceil(totalItems / pageSize);
    if (totalPages <= 1) {
      pagEl.style.display = "none";
      pagEl.innerHTML = "";
      return;
    }
    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;
    pagEl.style.display = "flex";
    pagEl.innerHTML = `
      <button id="ej-sec-prev" class="ej-action-btn" ${currentPage <= 1 ? "disabled" : ""}>← НАЗАД</button>
      <span class="ej-page-info">Страница ${currentPage} из ${totalPages}</span>
      <button id="ej-sec-next" class="ej-action-btn" ${currentPage >= totalPages ? "disabled" : ""}>ВПЕРЁД →</button>
    `;
    const prev = document.getElementById("ej-sec-prev");
    const next = document.getElementById("ej-sec-next");
    if (prev && currentPage > 1) {
      prev.onclick = () => { currentPage--; renderView(); window.scrollTo({ top: 0, behavior: "smooth" }); };
    }
    if (next && currentPage < totalPages) {
      next.onclick = () => { currentPage++; renderView(); window.scrollTo({ top: 0, behavior: "smooth" }); };
    }
  }
  function canWriteToSection(sec) {
    if (!currentUser || !sec) return false;
    if (isAdmin) return true;
    return Boolean(sec.publicWrite);
  }
  function renderView() {
    const grid = document.getElementById("ej-sec-grid");
    const status = document.getElementById("ej-sec-status");
    const titleEl = document.getElementById("ej-sec-title");
    const subEl = document.getElementById("ej-sec-subtitle");
    const backRootBtn = document.getElementById("ej-sec-back-root");
    const backParentBtn = document.getElementById("ej-sec-back-parent");
    const usersBtn = document.getElementById("ej-sec-users-btn");
    const manageBtn = document.getElementById("ej-sec-manage-btn");
    const importBtn = document.getElementById("ej-sec-import-btn");
    const newFolderBtn = document.getElementById("ej-sec-new-folder");
    const newDocBtn = document.getElementById("ej-sec-new-doc");
    const viewControls = document.getElementById("ej-sec-view-controls");
    const sortSelect = document.getElementById("ej-sec-sort");
    const pageSizeSelect = document.getElementById("ej-sec-pagesize");
    const pagEl = document.getElementById("ej-sec-pagination");
    if (!grid) return;
    const currentSection = activeSectionId
      ? schema.sections.find(s => s.id === activeSectionId && s.type !== "group")
      : null;
    if (activeSectionId && !currentSection) {
      activeSectionId = null;
      activeFolderId = null;
      activeSubfolderId = null;
    }
    if (!currentSection) {
      applyGridCols(2);
      if (backRootBtn) backRootBtn.style.display = "none";
      if (backParentBtn) backParentBtn.style.display = "none";
      if (viewControls) viewControls.style.display = "none";
      if (importBtn) importBtn.style.display = "none";
      if (newFolderBtn) newFolderBtn.style.display = "none";
      if (newDocBtn) newDocBtn.style.display = "none";
      if (pagEl) pagEl.style.display = "none";
      if (usersBtn) usersBtn.style.display = currentUser ? "inline-flex" : "none";
      if (manageBtn) {
        manageBtn.textContent = "⚙ УПРАВЛЕНИЕ РАЗДЕЛАМИ";
        manageBtn.style.display = isAdmin ? "inline-flex" : "none";
      }
      if (titleEl) titleEl.textContent = "Разделы";
      if (subEl) subEl.textContent = "АРХИВ И ПРОСТРАНСТВА ПУТИ";
      if (status) {
        status.textContent = schema.sections.length === 0 ? "Разделы пока не созданы." : "";
      }
      grid.innerHTML = schema.sections.map(item => {
        if (item.type === "group") {
          return `<div class="ej-sec-group-header ej-card-wide"><span>${escapeHtml(item.title)}</span></div>`;
        }
        const wideClass = Number(item.span) === 2 ? " ej-card-wide" : "";
        return `
          <div class="ej-card ej-const-card ej-sec-card-centered${wideClass}" data-sec-id="${escapeHtml(item.id)}" data-link="${escapeHtml(item.link || "")}">
            <div class="ej-card-body">
              <div class="ej-card-title">${escapeHtml(item.title)}</div>
              ${item.desc ? `<div class="ej-card-desc">${escapeHtml(item.desc)}</div>` : ""}
            </div>
            <div class="ej-card-go">→</div>
          </div>
        `;
      }).join("");
      grid.querySelectorAll(".ej-const-card").forEach(card => {
        card.onclick = () => {
          const link = card.getAttribute("data-link");
          if (link) { window.location.href = link; return; }
          clearUndoToast();
          activeSectionId = card.getAttribute("data-sec-id");
          activeFolderId = null;
          activeSubfolderId = null;
          currentPage = 1;
          renderView();
          window.scrollTo({ top: 0, behavior: "smooth" });
        };
      });
    } else {
      applyGridCols(getGridCols());
      const folders = currentSection.folders || [];
      const currentFolder = activeFolderId ? folders.find(f => f.id === activeFolderId) : null;
      if (activeFolderId && !currentFolder) {
        activeFolderId = null;
        activeSubfolderId = null;
      }
      const subfolders = (currentFolder && Array.isArray(currentFolder.subfolders)) ? currentFolder.subfolders : [];
      const currentSubfolder = activeSubfolderId ? subfolders.find(sf => sf.id === activeSubfolderId) : null;
      if (activeSubfolderId && !currentSubfolder) activeSubfolderId = null;
      const writable = canWriteToSection(currentSection);
      if (backRootBtn) backRootBtn.style.display = "inline-flex";
      if (backParentBtn) {
        if (currentSubfolder) {
          backParentBtn.style.display = "inline-flex";
          backParentBtn.textContent = "← НАЗАД В ПАПКУ";
        } else if (currentFolder) {
          backParentBtn.style.display = "inline-flex";
          backParentBtn.textContent = "← НАЗАД В РАЗДЕЛ";
        } else {
          backParentBtn.style.display = "none";
        }
      }
      if (usersBtn) usersBtn.style.display = "none";
      if (manageBtn) {
        if (currentSubfolder) manageBtn.textContent = "⚙ УПРАВЛЕНИЕ ПОДПАПКОЙ";
        else if (currentFolder) manageBtn.textContent = "⚙ УПРАВЛЕНИЕ ПАПКОЙ";
        else manageBtn.textContent = "⚙ УПРАВЛЕНИЕ РАЗДЕЛОМ";
        manageBtn.style.display = isAdmin ? "inline-flex" : "none";
      }
      if (viewControls) viewControls.style.display = "flex";
      if (importBtn) importBtn.style.display = writable ? "inline-flex" : "none";
      if (newFolderBtn) {
        if (isAdmin && !currentSubfolder) {
          newFolderBtn.style.display = "inline-flex";
          newFolderBtn.textContent = currentFolder ? "+ СОЗДАТЬ ПОДПАПКУ" : "+ СОЗДАТЬ ПАПКУ";
        } else {
          newFolderBtn.style.display = "none";
        }
      }
      if (newDocBtn) newDocBtn.style.display = writable ? "inline-flex" : "none";
      if (titleEl) {
        titleEl.textContent = currentSubfolder ? currentSubfolder.title : (currentFolder ? currentFolder.title : currentSection.title);
      }
      if (subEl) {
        const accessLabel = currentSection.publicWrite ? "ПУБЛИЧНЫЙ РАЗДЕЛ" : "ТОЛЬКО ЧТЕНИЕ";
        if (currentSubfolder) {
          subEl.textContent = `${currentSection.title.toUpperCase()} • ${currentFolder.title.toUpperCase()} • ПОДПАПКА${currentSubfolder.desc ? " • " + currentSubfolder.desc.toUpperCase() : ""}`;
        } else if (currentFolder) {
          subEl.textContent = `${currentSection.title.toUpperCase()} • ПАПКА${currentFolder.desc ? " • " + currentFolder.desc.toUpperCase() : ""}`;
        } else {
          subEl.textContent = `${accessLabel}${currentSection.desc ? " • " + currentSection.desc.toUpperCase() : ""}`;
        }
      }
      const sortMode = sortSelect ? sortSelect.value : "date-desc";
      const psRaw = pageSizeSelect ? pageSizeSelect.value : getPageSizeValue();
      const pageSize = psRaw === "all" ? Infinity : (Number(psRaw) || 12);
      const sectionDocs = allDocs.filter(d => {
        if (d.sectionId !== currentSection.id) return false;
        if (currentSubfolder) return d.folderId === currentFolder.id && d.subfolderId === currentSubfolder.id;
        if (currentFolder) return d.folderId === currentFolder.id && !d.subfolderId;
        return !d.folderId;
      });
      const sortedDocs = sortItems(sectionDocs, sortMode);
      const rawChildFolders = currentSubfolder ? [] : (currentFolder ? subfolders : folders);
      const visibleFolders = sortItems(rawChildFolders, sortMode);
      const totalItems = visibleFolders.length + sortedDocs.length;
      if (status) {
        status.textContent = totalItems === 0 ? "Здесь пока пусто." : "";
      }
      renderPagination(sortedDocs.length, pageSize);
      const start = pageSize === Infinity ? 0 : (currentPage - 1) * pageSize;
      const pageDocs = pageSize === Infinity ? sortedDocs : sortedDocs.slice(start, start + pageSize);
      const foldersHtml = visibleFolders.map(fld => {
        const isSub = Boolean(currentFolder);
        const cnt = isSub
          ? countDocsInSubfolder(currentSection.id, currentFolder.id, fld.id)
          : countDocsInFolderDeep(currentSection.id, fld.id);
        const subCount = (!isSub && Array.isArray(fld.subfolders)) ? fld.subfolders.length : 0;
        const metaText = fld.link
          ? "Переход в раздел"
          : (subCount > 0 ? `Подпапок: ${subCount} • Записей: ${cnt}` : `Записей: ${cnt}`);
        return `
          <div class="ej-card ej-const-card ej-folder-card" data-folder-id="${escapeHtml(fld.id)}" data-is-sub="${isSub ? "1" : "0"}" data-folder-link="${escapeHtml(fld.link || "")}">
            <div class="ej-card-num">❖</div>
            <div class="ej-card-body">
              <div class="ej-card-title">${escapeHtml(fld.title)}</div>
              ${fld.desc ? `<div class="ej-card-desc">${escapeHtml(fld.desc)}</div>` : ""}
              <div class="ej-const-meta" style="margin-top:0.4rem;margin-bottom:0;">
                <span>${metaText}</span>
              </div>
            </div>
            <div class="ej-card-go">→</div>
          </div>
        `;
      }).join("");
      const docsHtml = pageDocs.map(d => {
        const dateStr = new Date(d.updatedAt).toLocaleDateString("ru-RU");
        return `
          <div class="ej-card ej-const-card ej-doc-card" data-doc-id="${escapeHtml(d.id)}">
            <div class="ej-card-body">
              <div class="ej-const-meta">
                <span>${escapeHtml(getUserDisplayName(d.author))}</span>
                <span>•</span>
                <span>${dateStr}</span>
              </div>
              <div class="ej-card-title">${escapeHtml(d.title)}</div>
            </div>
            <div class="ej-card-go">→</div>
          </div>
        `;
      }).join("");
      grid.innerHTML = foldersHtml + docsHtml;
      grid.querySelectorAll(".ej-folder-card").forEach(card => {
        card.onclick = () => {
          const fldLink = card.getAttribute("data-folder-link");
          if (fldLink) { window.location.href = fldLink; return; }
          clearUndoToast();
          const fid = card.getAttribute("data-folder-id");
          if (card.getAttribute("data-is-sub") === "1") {
            activeSubfolderId = fid;
          } else {
            activeFolderId = fid;
            activeSubfolderId = null;
          }
          currentPage = 1;
          renderView();
          window.scrollTo({ top: 0, behavior: "smooth" });
        };
      });
      grid.querySelectorAll(".ej-doc-card").forEach(card => {
        card.onclick = () => {
          const doc = allDocs.find(x => x.id === card.getAttribute("data-doc-id"));
          if (doc) openReader(doc, currentSection);
        };
      });
    }
  }
  function openModal(html) {
    const modal = document.getElementById("ej-sec-modal");
    const content = document.getElementById("ej-sec-modal-content");
    content.innerHTML = html;
    modal.style.display = "flex";
  }
  function closeModal() {
    if (ejImportAbortController) {
      ejImportAbortController.abort();
      ejImportAbortController = null;
    }
    clearUndoToast();
    const modal = document.getElementById("ej-sec-modal");
    if (modal) modal.style.display = "none";
  }
  function openUsersModal() {
    if (!currentUser) return;
    function renderUsersList(statusMsg = "") {
      const users = Array.from(usersDirectory.values())
        .filter(u => !isBotAccount(u.login))
        .sort((a, b) => {
          const sa = formatLastSeen(a.lastSeen);
          const sb = formatLastSeen(b.lastSeen);
          if (sa.online !== sb.online) return sa.online ? -1 : 1;
          const ta = a.lastSeen ? new Date(a.lastSeen).getTime() : 0;
          const tb = b.lastSeen ? new Date(b.lastSeen).getTime() : 0;
          return tb - ta;
        });
      const rowsHtml = users.map(u => {
        const seen = formatLastSeen(u.lastSeen);
        const ownerFlag = isOwnerLogin(u.login);
        const adminFlag = isAdminLogin(u.login);
        const dispName = getUserDisplayName(u.login);
        const hasAlias = dispName !== u.login;
        const roleBadge = ownerFlag
          ? `<span class="ej-role-badge ej-role-owner">Владелец</span>`
          : (adminFlag
              ? `<span class="ej-role-badge ej-role-admin">Администратор</span>`
              : `<span class="ej-role-badge">Участник</span>`);
        const renameBtn = isAdmin
          ? `<button class="ej-action-btn" data-rename-user="${escapeHtml(u.login)}" title="Задать имя">✎ Имя</button>`
          : "";
        const adminControl = (isAdmin && !ownerFlag)
          ? `<button class="ej-action-btn ${adminFlag ? "ej-danger" : ""}" data-toggle-admin="${escapeHtml(u.login)}">${adminFlag ? "Снять админа" : "Сделать админом"}</button>`
          : "";
        return `
          <div class="ej-user-row">
            <div class="ej-user-row-left">
              ${u.avatar ? `<img class="ej-user-row-ava" src="${escapeHtml(u.avatar)}" alt="" />` : `<div class="ej-user-row-ava ej-ava-placeholder">✦</div>`}
              <div>
                <div class="ej-user-row-name">
                  <span>${escapeHtml(dispName)}</span>
                  ${hasAlias ? `<span style="font-size:0.78rem;color:#9b9890;">@${escapeHtml(u.login)}</span>` : ""}
                  ${roleBadge}
                </div>
                <div class="ej-user-row-seen">
                  <span class="ej-status-dot ${seen.online ? "is-online" : ""}"></span>
                  <span>${seen.text}</span>
                </div>
              </div>
            </div>
            <div class="ej-user-row-right" style="display:flex;gap:0.45rem;flex-wrap:wrap;justify-content:flex-end;">
              ${renameBtn}
              ${adminControl}
            </div>
          </div>
        `;
      }).join("");
      openModal(`
        <div class="ej-editor">
          <h2 class="ej-reader-title">Авторизованные участники (${users.length})</h2>
          ${isAdmin ? `<div style="display:flex;gap:0.6rem;margin-bottom:1.1rem;"><input type="text" id="ej-add-admin-input" class="ej-ed-input" style="margin-bottom:0;" placeholder="GitHub-логин для выдачи прав администратора..." /><button id="ej-add-admin-btn" class="ej-cta ej-cta-sm">НАЗНАЧИТЬ</button></div>` : ""}
          <div id="ej-users-msg" style="font-size:0.82rem;color:#b89968;margin-bottom:0.8rem;">${escapeHtml(statusMsg)}</div>
          <div class="ej-users-list">${rowsHtml}</div>
        </div>
      `);
      if (isAdmin) {
        const addBtn = document.getElementById("ej-add-admin-btn");
        if (addBtn) {
          addBtn.onclick = async () => {
            const inp = document.getElementById("ej-add-admin-input");
            const login = inp.value.trim().replace(/^@/, "");
            if (!login) return;
            if (isOwnerLogin(login)) { renderUsersList("Владелец уже обладает всеми правами."); return; }
            if (isAdminLogin(login)) { renderUsersList("Этот пользователь уже администратор."); return; }
            renderUsersList("Назначение прав...");
            try {
              await applySchemaMutation(s => { s.admins = [...(s.admins || []), login]; }, `Назначен администратор: ${login}`, () => renderUsersList("Назначение отменено."));
              upsertUserRecord(login, "", null, false);
              renderUsersList(`Пользователь ${login} назначен администратором.`);
            } catch (e) { renderUsersList("Ошибка: " + e.message); }
          };
        }
        document.querySelectorAll("[data-rename-user]").forEach(btn => {
          btn.onclick = async () => {
            const targetLogin = btn.getAttribute("data-rename-user");
            const currentCustom = getUserDisplayName(targetLogin);
            const newName = prompt(`Новое имя для ${targetLogin} (оставь пустым, чтобы вернуть логин):`, currentCustom !== targetLogin ? currentCustom : "");
            if (newName === null) return;
            renderUsersList("Сохранение имени...");
            try {
              await applySchemaMutation(s => {
                if (!s.userNames) s.userNames = {};
                if (newName.trim()) s.userNames[targetLogin.toLowerCase()] = newName.trim();
                else delete s.userNames[targetLogin.toLowerCase()];
              }, `Имя для ${targetLogin} обновлено`, () => renderUsersList("Изменение имени отменено."));
              if (currentUser && currentUser.login.toLowerCase() === targetLogin.toLowerCase()) {
                const pillName = document.querySelector("#ej-sec-auth-bar .ej-user-pill span");
                if (pillName) pillName.textContent = getUserDisplayName(targetLogin);
              }
              renderUsersList(`Имя для ${targetLogin} обновлено.`);
            } catch (e) { renderUsersList("Ошибка: " + e.message); }
          };
        });
        document.querySelectorAll("[data-toggle-admin]").forEach(btn => {
          btn.onclick = async () => {
            const targetLogin = btn.getAttribute("data-toggle-admin");
            const currentlyAdmin = isAdminLogin(targetLogin);
            renderUsersList("Обновление прав...");
            try {
              await applySchemaMutation(s => {
                const list = s.admins || [];
                if (currentlyAdmin) s.admins = list.filter(a => String(a).toLowerCase() !== targetLogin.toLowerCase());
                else s.admins = [...list, targetLogin];
              }, currentlyAdmin ? `Права сняты: ${targetLogin}` : `Назначен админ: ${targetLogin}`, () => renderUsersList("Изменение прав отменено."));
              renderUsersList(currentlyAdmin ? `Права администратора сняты с ${targetLogin}.` : `${targetLogin} назначен администратором.`);
            } catch (e) { renderUsersList("Ошибка: " + e.message); }
          };
        });
      }
    }
    renderUsersList();
  }
  function openManageSectionsModal() {
    if (!isAdmin) return;
    function renderList(statusMsg = "") {
      const sectionsList = schema.sections || [];
      const listHtml = sectionsList.map((item, idx) => {
        if (item.type === "group") {
          return `
            <div class="ej-mgr-item ej-mgr-group">
              <div class="ej-mgr-info"><strong>Заголовок группы: ${escapeHtml(item.title)}</strong></div>
              <div class="ej-mgr-btns">
                <button class="ej-action-btn" data-act="up" data-idx="${idx}" ${idx === 0 ? "disabled" : ""}>↑</button>
                <button class="ej-action-btn" data-act="down" data-idx="${idx}" ${idx === sectionsList.length - 1 ? "disabled" : ""}>↓</button>
                <button class="ej-action-btn" data-act="edit" data-idx="${idx}">✎</button>
                <button class="ej-action-btn ej-danger" data-act="del" data-idx="${idx}">✕</button>
              </div>
            </div>
          `;
        }
        const docCount = countDocsInSectionDeep(item.id);
        const folderCount = (item.folders || []).length;
        const statsText = item.link ? `Ссылка: ${escapeHtml(item.link)}` : `Папок: ${folderCount} • Записей: ${docCount}`;
        return `
          <div class="ej-mgr-item">
            <div class="ej-mgr-info">
              <div><strong>${escapeHtml(item.title)}</strong></div>
              <div style="font-size:0.78rem;color:#9b9890;">${Number(item.span) === 2 ? "На всю ширину" : "1 колонка"} • ${item.publicWrite ? "Публичное редактирование" : "Только чтение"} • ${statsText}</div>
            </div>
            <div class="ej-mgr-btns">
              <button class="ej-action-btn" data-act="up" data-idx="${idx}" ${idx === 0 ? "disabled" : ""}>↑</button>
              <button class="ej-action-btn" data-act="down" data-idx="${idx}" ${idx === sectionsList.length - 1 ? "disabled" : ""}>↓</button>
              <button class="ej-action-btn" data-act="edit" data-idx="${idx}">✎</button>
              <button class="ej-action-btn ej-danger" data-act="del" data-idx="${idx}">✕</button>
            </div>
          </div>
        `;
      }).join("");
      openModal(`
        <div class="ej-editor">
          <h2 class="ej-reader-title">Управление разделами и сеткой</h2>
          <div style="display:flex;gap:0.7rem;margin-bottom:1rem;flex-wrap:wrap;">
            <button id="ej-mgr-add-sec" class="ej-action-btn">+ Добавить раздел</button>
            <button id="ej-mgr-add-grp" class="ej-action-btn">+ Добавить заголовок группы</button>
          </div>
          <div id="ej-mgr-msg" style="font-size:0.82rem;color:#b89968;margin-bottom:0.8rem;">${escapeHtml(statusMsg)}</div>
          <div class="ej-mgr-list">${listHtml || "<p style='color:#9b9890;'>Список пуст.</p>"}</div>
        </div>
      `);
      document.getElementById("ej-mgr-add-sec").onclick = () => {
        openSectionForm(null, async (newItem) => {
          renderList("Сохранение раздела...");
          try {
            await applySchemaMutation(s => { s.sections.push(newItem); }, `Добавлен раздел «${newItem.title}»`, () => renderList("Добавление отменено."));
            renderList();
          } catch (e) { renderList("Ошибка: " + e.message); }
        }, () => renderList());
      };
      document.getElementById("ej-mgr-add-grp").onclick = async () => {
        const grpTitle = prompt("Название группы разделов:");
        if (!grpTitle || !grpTitle.trim()) return;
        renderList("Сохранение группы...");
        try {
          await applySchemaMutation(s => { s.sections.push({ id: genId("grp"), type: "group", title: grpTitle.trim() }); }, `Добавлена группа «${grpTitle.trim()}»`, () => renderList("Добавление отменено."));
          renderList();
        } catch (e) { renderList("Ошибка: " + e.message); }
      };
      document.querySelectorAll(".ej-mgr-btns button").forEach(btn => {
        btn.onclick = async () => {
          const idx = Number(btn.getAttribute("data-idx"));
          const act = btn.getAttribute("data-act");
          const target = (schema.sections || [])[idx];
          if (!target) return;
          if (act === "up" && idx > 0) {
            renderList("Перемещение...");
            try {
              await applySchemaMutation(s => { [s.sections[idx - 1], s.sections[idx]] = [s.sections[idx], s.sections[idx - 1]]; }, "Порядок разделов изменён", () => renderList("Перемещение отменено."));
              renderList();
            } catch (e) { renderList("Ошибка: " + e.message); }
          } else if (act === "down" && idx < (schema.sections || []).length - 1) {
            renderList("Перемещение...");
            try {
              await applySchemaMutation(s => { [s.sections[idx + 1], s.sections[idx]] = [s.sections[idx], s.sections[idx + 1]]; }, "Порядок разделов изменён", () => renderList("Перемещение отменено."));
              renderList();
            } catch (e) { renderList("Ошибка: " + e.message); }
          } else if (act === "del") {
            if (target.type !== "group") {
              const cnt = countDocsInSectionDeep(target.id);
              if (cnt > 0) {
                blockDeleteWithAlert("раздел", target.title, cnt);
                return;
              }
            }
            renderList("Удаление...");
            try {
              await applySchemaMutation(s => { s.sections.splice(idx, 1); }, `Удалён элемент «${target.title}»`, () => renderList("Удаление отменено."));
              renderList();
            } catch (e) { renderList("Ошибка: " + e.message); }
          } else if (act === "edit") {
            if (target.type === "group") {
              const nextTitle = prompt("Новое название группы:", target.title);
              if (!nextTitle || !nextTitle.trim()) return;
              renderList("Сохранение...");
              try {
                await applySchemaMutation(s => { s.sections[idx].title = nextTitle.trim(); }, `Группа переименована в «${nextTitle.trim()}»`, () => renderList("Переименование отменено."));
                renderList();
              } catch (e) { renderList("Ошибка: " + e.message); }
            } else {
              openSectionForm(target, async (updated) => {
                renderList("Сохранение...");
                try {
                  await applySchemaMutation(s => { s.sections[idx] = updated; }, `Раздел «${updated.title}» обновлён`, () => renderList("Изменения отменены."));
                  renderList();
                } catch (e) { renderList("Ошибка: " + e.message); }
              }, () => renderList());
            }
          }
        };
      });
    }
    renderList();
  }
  function openManageSectionModal(sectionId) {
    if (!isAdmin || !sectionId) return;
    function renderSectionManager(statusMsg = "") {
      const section = (schema.sections || []).find(s => s.id === sectionId);
      if (!section) { closeModal(); return; }
      const folders = section.folders || [];
      const rootDocs = sortItems(allDocs.filter(d => d.sectionId === section.id && !d.folderId), "date-desc");
      const allSectionDocs = allDocs.filter(d => d.sectionId === section.id);
      const totalSectionDocs = allSectionDocs.length;
      const foldersHtml = folders.map((fld, idx) => {
        const cnt = countDocsInFolderDeep(section.id, fld.id);
        const subCnt = Array.isArray(fld.subfolders) ? fld.subfolders.length : 0;
        const subText = fld.link ? `Ссылка: ${escapeHtml(fld.link)}` : `Подпапок: ${subCnt} • Записей: ${cnt}${fld.desc ? " • " + escapeHtml(fld.desc) : ""}`;
        return `
          <div class="ej-mgr-item">
            <div class="ej-mgr-info">
              <div><strong>❖ ${escapeHtml(fld.title)}</strong></div>
              <div style="font-size:0.78rem;color:#9b9890;">${subText}</div>
            </div>
            <div class="ej-mgr-btns">
              <button class="ej-action-btn" data-fact="edit" data-idx="${idx}" title="Редактировать папку">✎</button>
              <button class="ej-action-btn ej-danger" data-fact="del" data-idx="${idx}" title="Удалить папку">✕</button>
            </div>
          </div>
        `;
      }).join("");
      const docsHtml = rootDocs.map(doc => {
        const dateStr = new Date(doc.updatedAt).toLocaleDateString("ru-RU");
        return `
          <div class="ej-mgr-item">
            <div class="ej-mgr-info">
              <div><strong>${escapeHtml(doc.title)}</strong></div>
              <div style="font-size:0.78rem;color:#9b9890;">${escapeHtml(getUserDisplayName(doc.author))} • ${dateStr}</div>
            </div>
            <div class="ej-mgr-btns">
              <button class="ej-action-btn" data-dact="edit" data-doc-id="${escapeHtml(doc.id)}" title="Редактировать / перенести">✎</button>
              <button class="ej-action-btn ej-danger" data-dact="del" data-doc-id="${escapeHtml(doc.id)}" title="Удалить запись">✕</button>
            </div>
          </div>
        `;
      }).join("");
      openModal(`
        <div class="ej-editor">
          <h2 class="ej-reader-title">Управление разделом: ${escapeHtml(section.title)}</h2>
          <div style="font-size:0.82rem;color:#9b9890;margin-bottom:1rem;">Папок: ${folders.length} • Всего записей в разделе: ${totalSectionDocs} • ${section.publicWrite ? "Публичное редактирование" : "Только чтение"}</div>
          <div style="display:flex;gap:0.7rem;margin-bottom:1rem;flex-wrap:wrap;">
            <button id="ej-fmgr-add" class="ej-action-btn">+ Добавить папку</button>
            <button id="ej-fmgr-add-doc" class="ej-action-btn">+ Создать запись</button>
            <button id="ej-fmgr-import" class="ej-action-btn">⇧ Импорт файлов</button>
            <button id="ej-fmgr-settings" class="ej-action-btn">✎ Настроить раздел</button>
            ${totalSectionDocs > 0 ? `<button id="ej-fmgr-clear" class="ej-action-btn ej-danger">🗑 Очистить раздел (${totalSectionDocs})</button>` : ""}
          </div>
          <div id="ej-fmgr-msg" style="font-size:0.82rem;color:#b89968;margin-bottom:0.8rem;">${escapeHtml(statusMsg)}</div>
          <div style="font-size:0.78rem;letter-spacing:0.12em;text-transform:uppercase;color:#d4af6a;margin:0.8rem 0 0.5rem 0;">Папки раздела</div>
          <div class="ej-mgr-list">${foldersHtml || "<p style='color:#9b9890;font-size:0.84rem;'>Папок пока нет.</p>"}</div>
          <div style="font-size:0.78rem;letter-spacing:0.12em;text-transform:uppercase;color:#d4af6a;margin:1.2rem 0 0.5rem 0;">Записи в корне раздела (${rootDocs.length})</div>
          <div class="ej-mgr-list">${docsHtml || "<p style='color:#9b9890;font-size:0.84rem;'>Записей в корне раздела нет.</p>"}</div>
        </div>
      `);
      document.getElementById("ej-fmgr-add").onclick = () => {
        openFolderForm(null, false, async (newFld) => {
          renderSectionManager("Создание папки...");
          try {
            await applySchemaMutation(s => {
              const sec = s.sections.find(x => x.id === sectionId);
              if (sec) {
                if (!sec.folders) sec.folders = [];
                sec.folders.push({ ...newFld, subfolders: [] });
              }
            }, `Создана папка «${newFld.title}»`, () => renderSectionManager("Создание папки отменено."));
            renderSectionManager();
          } catch (e) { renderSectionManager("Ошибка: " + e.message); }
        }, () => renderSectionManager());
      };
      document.getElementById("ej-fmgr-add-doc").onclick = () => openDocEditor(null, () => renderSectionManager());
      document.getElementById("ej-fmgr-import").onclick = () => openBulkImportModal(sectionId, "", "");
      const clearSecBtn = document.getElementById("ej-fmgr-clear");
      if (clearSecBtn) {
        clearSecBtn.onclick = () => {
          openBulkDeleteModal(section.title, allSectionDocs, () => renderSectionManager(), "раздел");
        };
      }
      document.getElementById("ej-fmgr-settings").onclick = () => {
        openSectionForm(section, async (updated) => {
          renderSectionManager("Сохранение настроек...");
          try {
            await applySchemaMutation(s => {
              const idx = s.sections.findIndex(x => x.id === sectionId);
              if (idx !== -1) s.sections[idx] = updated;
            }, `Настройки раздела «${updated.title}» обновлены`, () => renderSectionManager("Изменения отменены."));
            renderSectionManager();
          } catch (e) { renderSectionManager("Ошибка: " + e.message); }
        }, () => renderSectionManager());
      };
      document.querySelectorAll("[data-fact]").forEach(btn => {
        btn.onclick = async () => {
          const idx = Number(btn.getAttribute("data-idx"));
          const act = btn.getAttribute("data-fact");
          const targetFld = folders[idx];
          if (!targetFld) return;
          if (act === "del") {
            const cnt = countDocsInFolderDeep(sectionId, targetFld.id);
            if (cnt > 0) {
              blockDeleteWithAlert("папку", targetFld.title, cnt);
              return;
            }
            renderSectionManager("Удаление папки...");
            try {
              await applySchemaMutation(s => {
                const sec = s.sections.find(x => x.id === sectionId);
                if (sec && sec.folders) sec.folders.splice(idx, 1);
              }, `Удалена папка «${targetFld.title}»`, () => renderSectionManager("Удаление папки отменено."));
              renderSectionManager();
            } catch (e) { renderSectionManager("Ошибка: " + e.message); }
          } else if (act === "edit") {
            openFolderForm(targetFld, false, async (updatedFld) => {
              renderSectionManager("Сохранение папки...");
              try {
                await applySchemaMutation(s => {
                  const sec = s.sections.find(x => x.id === sectionId);
                  if (sec && sec.folders) sec.folders[idx] = { ...updatedFld, subfolders: targetFld.subfolders || [] };
                }, `Папка «${updatedFld.title}» обновлена`, () => renderSectionManager("Изменения отменены."));
                renderSectionManager();
              } catch (e) { renderSectionManager("Ошибка: " + e.message); }
            }, () => renderSectionManager(), async () => {
              const cnt = countDocsInFolderDeep(sectionId, targetFld.id);
              if (cnt > 0) {
                blockDeleteWithAlert("папку", targetFld.title, cnt);
                return;
              }
              renderSectionManager("Удаление папки...");
              try {
                await applySchemaMutation(s => {
                  const sec = s.sections.find(x => x.id === sectionId);
                  if (sec && sec.folders) sec.folders.splice(idx, 1);
                }, `Удалена папка «${targetFld.title}»`, () => renderSectionManager("Удаление папки отменено."));
                renderSectionManager();
              } catch (e) { renderSectionManager("Ошибка: " + e.message); }
            });
          }
        };
      });
      document.querySelectorAll("[data-dact]").forEach(btn => {
        btn.onclick = async () => {
          const docId = btn.getAttribute("data-doc-id");
          const act = btn.getAttribute("data-dact");
          const doc = allDocs.find(x => x.id === docId);
          if (!doc) return;
          if (act === "edit") {
            openDocEditor(doc, () => renderSectionManager());
          } else if (act === "del") {
            if (!confirm(`Удалить запись «${doc.title}» безвозвратно?`)) return;
            renderSectionManager("Удаление записи...");
            try {
              await ghGraphQL(`mutation($id: ID!) { deleteDiscussion(input: {id: $id}) { clientMutationId } }`, { id: doc.id });
              await loadAllData();
              renderSectionManager();
            } catch (e) { renderSectionManager("Ошибка: " + e.message); }
          }
        };
      });
    }
    renderSectionManager();
  }
  function openManageSingleFolderModal(sectionId, folderId) {
    if (!isAdmin || !sectionId || !folderId) return;
    function renderFolderView(statusMsg = "") {
      const section = (schema.sections || []).find(s => s.id === sectionId);
      const folder = section && (section.folders || []).find(f => f.id === folderId);
      if (!section || !folder) { closeModal(); return; }
      const subfolders = Array.isArray(folder.subfolders) ? folder.subfolders : [];
      const folderDocs = sortItems(allDocs.filter(d => d.sectionId === section.id && d.folderId === folder.id && !d.subfolderId), "date-desc");
      const totalDeep = countDocsInFolderDeep(section.id, folder.id);
      const subfoldersHtml = subfolders.map((sf, idx) => {
        const cnt = countDocsInSubfolder(section.id, folder.id, sf.id);
        const subText = sf.link ? `Ссылка: ${escapeHtml(sf.link)}` : `Записей: ${cnt}${sf.desc ? " • " + escapeHtml(sf.desc) : ""}`;
        return `
          <div class="ej-mgr-item">
            <div class="ej-mgr-info">
              <div><strong>❖ ${escapeHtml(sf.title)}</strong></div>
              <div style="font-size:0.78rem;color:#9b9890;">${subText}</div>
            </div>
            <div class="ej-mgr-btns">
              <button class="ej-action-btn" data-sfact="edit" data-idx="${idx}" title="Редактировать подпапку">✎</button>
              <button class="ej-action-btn ej-danger" data-sfact="del" data-idx="${idx}" title="Удалить подпапку">✕</button>
            </div>
          </div>
        `;
      }).join("");
      const docsHtml = folderDocs.map(doc => {
        const dateStr = new Date(doc.updatedAt).toLocaleDateString("ru-RU");
        return `
          <div class="ej-mgr-item">
            <div class="ej-mgr-info">
              <div><strong>${escapeHtml(doc.title)}</strong></div>
              <div style="font-size:0.78rem;color:#9b9890;">${escapeHtml(getUserDisplayName(doc.author))} • ${dateStr}</div>
            </div>
            <div class="ej-mgr-btns">
              <button class="ej-action-btn" data-fdact="edit" data-doc-id="${escapeHtml(doc.id)}" title="Редактировать / перенести">✎</button>
              <button class="ej-action-btn ej-danger" data-fdact="del" data-doc-id="${escapeHtml(doc.id)}" title="Удалить запись">✕</button>
            </div>
          </div>
        `;
      }).join("");
      openModal(`
        <div class="ej-editor">
          <h2 class="ej-reader-title">Управление папкой: ${escapeHtml(folder.title)}</h2>
          <div style="font-size:0.82rem;color:#9b9890;margin-bottom:1rem;">Подпапок: ${subfolders.length} • Всего записей в папке: ${totalDeep}${folder.link ? " • Ссылка: " + escapeHtml(folder.link) : ""}</div>
          <div style="display:flex;gap:0.7rem;margin-bottom:1rem;flex-wrap:wrap;">
            <button id="ej-sfmgr-add-sub" class="ej-action-btn">+ Добавить подпапку</button>
            <button id="ej-sfmgr-add-doc" class="ej-action-btn">+ Создать запись</button>
            <button id="ej-sfmgr-import" class="ej-action-btn">⇧ Импорт файлов</button>
            <button id="ej-sfmgr-settings" class="ej-action-btn">✎ Настроить папку</button>
            ${totalDeep > 0 ? `<button id="ej-sfmgr-clear" class="ej-action-btn ej-danger">🗑 Очистить папку (${totalDeep})</button>` : ""}
          </div>
          <div id="ej-sfmgr-msg" style="font-size:0.82rem;color:#b89968;margin-bottom:0.8rem;">${escapeHtml(statusMsg)}</div>
          <div style="font-size:0.78rem;letter-spacing:0.12em;text-transform:uppercase;color:#d4af6a;margin:0.8rem 0 0.5rem 0;">Подпапки</div>
          <div class="ej-mgr-list">${subfoldersHtml || "<p style='color:#9b9890;font-size:0.84rem;'>Подпапок пока нет.</p>"}</div>
          <div style="font-size:0.78rem;letter-spacing:0.12em;text-transform:uppercase;color:#d4af6a;margin:1.2rem 0 0.5rem 0;">Записи в корне папки (${folderDocs.length})</div>
          <div class="ej-mgr-list">${docsHtml || "<p style='color:#9b9890;font-size:0.84rem;'>Записей в корне папки нет.</p>"}</div>
        </div>
      `);
      document.getElementById("ej-sfmgr-add-sub").onclick = () => {
        openFolderForm(null, true, async (newSub) => {
          renderFolderView("Создание подпапки...");
          try {
            await applySchemaMutation(s => {
              const sec = s.sections.find(x => x.id === sectionId);
              const fld = sec && (sec.folders || []).find(f => f.id === folderId);
              if (fld) {
                if (!Array.isArray(fld.subfolders)) fld.subfolders = [];
                fld.subfolders.push(newSub);
              }
            }, `Создана подпапка «${newSub.title}»`, () => renderFolderView("Создание подпапки отменено."));
            renderFolderView();
          } catch (e) { renderFolderView("Ошибка: " + e.message); }
        }, () => renderFolderView());
      };
      document.getElementById("ej-sfmgr-add-doc").onclick = () => openDocEditor(null, () => renderFolderView());
      document.getElementById("ej-sfmgr-import").onclick = () => openBulkImportModal(sectionId, folderId, "");
      const clearFolderBtn = document.getElementById("ej-sfmgr-clear");
      if (clearFolderBtn) {
        clearFolderBtn.onclick = () => {
          const allFolderDocs = allDocs.filter(d => d.sectionId === sectionId && d.folderId === folderId);
          openBulkDeleteModal(folder.title, allFolderDocs, () => renderFolderView(), "папку");
        };
      }
      document.getElementById("ej-sfmgr-settings").onclick = () => {
        openFolderForm(folder, false, async (updatedFld) => {
          renderFolderView("Сохранение...");
          try {
            await applySchemaMutation(s => {
              const sec = s.sections.find(x => x.id === sectionId);
              if (sec && sec.folders) {
                const idx = sec.folders.findIndex(f => f.id === folderId);
                if (idx !== -1) sec.folders[idx] = { ...updatedFld, subfolders: folder.subfolders || [] };
              }
            }, `Папка «${updatedFld.title}» обновлена`, () => renderFolderView("Изменения отменены."));
            renderFolderView();
          } catch (e) { renderFolderView("Ошибка: " + e.message); }
        }, () => renderFolderView(), async () => {
          const cnt = countDocsInFolderDeep(sectionId, folderId);
          if (cnt > 0) {
            blockDeleteWithAlert("папку", folder.title, cnt);
            return;
          }
          const deletedTitle = folder.title;
          renderFolderView("Удаление папки...");
          try {
            const prevSnapshot = JSON.parse(JSON.stringify(schema));
            const nextSchema = JSON.parse(JSON.stringify(schema));
            const sec = nextSchema.sections.find(x => x.id === sectionId);
            if (sec && sec.folders) sec.folders = sec.folders.filter(f => f.id !== folderId);
            await saveSchema(nextSchema);
            activeFolderId = null;
            activeSubfolderId = null;
            const modal = document.getElementById("ej-sec-modal");
            if (modal) modal.style.display = "none";
            renderView();
            showUndoToast(`Удалена папка «${deletedTitle}»`, prevSnapshot);
          } catch (e) { renderFolderView("Ошибка: " + e.message); }
        });
      };
      document.querySelectorAll("[data-sfact]").forEach(btn => {
        btn.onclick = async () => {
          const idx = Number(btn.getAttribute("data-idx"));
          const act = btn.getAttribute("data-sfact");
          const targetSub = subfolders[idx];
          if (!targetSub) return;
          if (act === "del") {
            const cnt = countDocsInSubfolder(sectionId, folderId, targetSub.id);
            if (cnt > 0) {
              blockDeleteWithAlert("подпапку", targetSub.title, cnt);
              return;
            }
            renderFolderView("Удаление подпапки...");
            try {
              await applySchemaMutation(s => {
                const sec = s.sections.find(x => x.id === sectionId);
                const fld = sec && (sec.folders || []).find(f => f.id === folderId);
                if (fld && Array.isArray(fld.subfolders)) fld.subfolders.splice(idx, 1);
              }, `Удалена подпапка «${targetSub.title}»`, () => renderFolderView("Удаление отменено."));
              renderFolderView();
            } catch (e) { renderFolderView("Ошибка: " + e.message); }
          } else if (act === "edit") {
            openFolderForm(targetSub, true, async (updatedSub) => {
              renderFolderView("Сохранение подпапки...");
              try {
                await applySchemaMutation(s => {
                  const sec = s.sections.find(x => x.id === sectionId);
                  const fld = sec && (sec.folders || []).find(f => f.id === folderId);
                  if (fld && Array.isArray(fld.subfolders)) fld.subfolders[idx] = updatedSub;
                }, `Подпапка «${updatedSub.title}» обновлена`, () => renderFolderView("Изменения отменены."));
                renderFolderView();
              } catch (e) { renderFolderView("Ошибка: " + e.message); }
            }, () => renderFolderView(), async () => {
              const cnt = countDocsInSubfolder(sectionId, folderId, targetSub.id);
              if (cnt > 0) {
                blockDeleteWithAlert("подпапку", targetSub.title, cnt);
                return;
              }
              renderFolderView("Удаление подпапки...");
              try {
                await applySchemaMutation(s => {
                  const sec = s.sections.find(x => x.id === sectionId);
                  const fld = sec && (sec.folders || []).find(f => f.id === folderId);
                  if (fld && Array.isArray(fld.subfolders)) fld.subfolders.splice(idx, 1);
                }, `Удалена подпапка «${targetSub.title}»`, () => renderFolderView("Удаление отменено."));
                renderFolderView();
              } catch (e) { renderFolderView("Ошибка: " + e.message); }
            });
          }
        };
      });
      document.querySelectorAll("[data-fdact]").forEach(btn => {
        btn.onclick = async () => {
          const docId = btn.getAttribute("data-doc-id");
          const act = btn.getAttribute("data-fdact");
          const doc = allDocs.find(x => x.id === docId);
          if (!doc) return;
          if (act === "edit") {
            openDocEditor(doc, () => renderFolderView());
          } else if (act === "del") {
            if (!confirm(`Удалить запись «${doc.title}» безвозвратно?`)) return;
            renderFolderView("Удаление записи...");
            try {
              await ghGraphQL(`mutation($id: ID!) { deleteDiscussion(input: {id: $id}) { clientMutationId } }`, { id: doc.id });
              await loadAllData();
              renderFolderView();
            } catch (e) { renderFolderView("Ошибка: " + e.message); }
          }
        };
      });
    }
    renderFolderView();
  }
  function openManageSingleSubfolderModal(sectionId, folderId, subfolderId) {
    if (!isAdmin || !sectionId || !folderId || !subfolderId) return;
    function renderSubfolderView(statusMsg = "") {
      const section = (schema.sections || []).find(s => s.id === sectionId);
      const folder = section && (section.folders || []).find(f => f.id === folderId);
      const subfolder = folder && Array.isArray(folder.subfolders) ? folder.subfolders.find(sf => sf.id === subfolderId) : null;
      if (!section || !folder || !subfolder) { closeModal(); return; }
      const subDocs = sortItems(allDocs.filter(d => d.sectionId === section.id && d.folderId === folder.id && d.subfolderId === subfolder.id), "date-desc");
      const docsHtml = subDocs.map(doc => {
        const dateStr = new Date(doc.updatedAt).toLocaleDateString("ru-RU");
        return `
          <div class="ej-mgr-item">
            <div class="ej-mgr-info">
              <div><strong>${escapeHtml(doc.title)}</strong></div>
              <div style="font-size:0.78rem;color:#9b9890;">${escapeHtml(getUserDisplayName(doc.author))} • ${dateStr}</div>
            </div>
            <div class="ej-mgr-btns">
              <button class="ej-action-btn" data-sdact="edit" data-doc-id="${escapeHtml(doc.id)}" title="Редактировать / перенести">✎</button>
              <button class="ej-action-btn ej-danger" data-sdact="del" data-doc-id="${escapeHtml(doc.id)}" title="Удалить запись">✕</button>
            </div>
          </div>
        `;
      }).join("");
      openModal(`
        <div class="ej-editor">
          <h2 class="ej-reader-title">Управление подпапкой: ${escapeHtml(subfolder.title)}</h2>
          <div style="font-size:0.82rem;color:#9b9890;margin-bottom:1rem;">Папка: ${escapeHtml(folder.title)} • Записей: ${subDocs.length}${subfolder.link ? " • Ссылка: " + escapeHtml(subfolder.link) : ""}</div>
          <div style="display:flex;gap:0.7rem;margin-bottom:1rem;flex-wrap:wrap;">
            <button id="ej-submgr-add-doc" class="ej-action-btn">+ Создать запись</button>
            <button id="ej-submgr-import" class="ej-action-btn">⇧ Импорт файлов</button>
            <button id="ej-submgr-settings" class="ej-action-btn">✎ Настроить подпапку</button>
            ${subDocs.length > 0 ? `<button id="ej-submgr-clear" class="ej-action-btn ej-danger">🗑 Очистить подпапку (${subDocs.length})</button>` : ""}
          </div>
          <div id="ej-submgr-msg" style="font-size:0.82rem;color:#b89968;margin-bottom:0.8rem;">${escapeHtml(statusMsg)}</div>
          <div style="font-size:0.78rem;letter-spacing:0.12em;text-transform:uppercase;color:#d4af6a;margin:0.8rem 0 0.5rem 0;">Записи в подпапке</div>
          <div class="ej-mgr-list">${docsHtml || "<p style='color:#9b9890;font-size:0.84rem;'>В этой подпапке пока нет записей.</p>"}</div>
        </div>
      `);
      document.getElementById("ej-submgr-add-doc").onclick = () => openDocEditor(null, () => renderSubfolderView());
      document.getElementById("ej-submgr-import").onclick = () => openBulkImportModal(sectionId, folderId, subfolderId);
      const clearSubBtn = document.getElementById("ej-submgr-clear");
      if (clearSubBtn) {
        clearSubBtn.onclick = () => {
          openBulkDeleteModal(subfolder.title, subDocs, () => renderSubfolderView(), "подпапку");
        };
      }
      document.getElementById("ej-submgr-settings").onclick = () => {
        openFolderForm(subfolder, true, async (updatedSub) => {
          renderSubfolderView("Сохранение...");
          try {
            await applySchemaMutation(s => {
              const sec = s.sections.find(x => x.id === sectionId);
              const fld = sec && (sec.folders || []).find(f => f.id === folderId);
              if (fld && Array.isArray(fld.subfolders)) {
                const idx = fld.subfolders.findIndex(sf => sf.id === subfolderId);
                if (idx !== -1) fld.subfolders[idx] = updatedSub;
              }
            }, `Подпапка «${updatedSub.title}» обновлена`, () => renderSubfolderView("Изменения отменены."));
            renderSubfolderView();
          } catch (e) { renderSubfolderView("Ошибка: " + e.message); }
        }, () => renderSubfolderView(), async () => {
          const cnt = countDocsInSubfolder(sectionId, folderId, subfolderId);
          if (cnt > 0) {
            blockDeleteWithAlert("подпапку", subfolder.title, cnt);
            return;
          }
          const deletedTitle = subfolder.title;
          renderSubfolderView("Удаление подпапки...");
          try {
            const prevSnapshot = JSON.parse(JSON.stringify(schema));
            const nextSchema = JSON.parse(JSON.stringify(schema));
            const sec = nextSchema.sections.find(x => x.id === sectionId);
            const fld = sec && (sec.folders || []).find(f => f.id === folderId);
            if (fld && Array.isArray(fld.subfolders)) fld.subfolders = fld.subfolders.filter(sf => sf.id !== subfolderId);
            await saveSchema(nextSchema);
            activeSubfolderId = null;
            const modal = document.getElementById("ej-sec-modal");
            if (modal) modal.style.display = "none";
            renderView();
            showUndoToast(`Удалена подпапка «${deletedTitle}»`, prevSnapshot);
          } catch (e) { renderSubfolderView("Ошибка: " + e.message); }
        });
      };
      document.querySelectorAll("[data-sdact]").forEach(btn => {
        btn.onclick = async () => {
          const docId = btn.getAttribute("data-doc-id");
          const act = btn.getAttribute("data-sdact");
          const doc = allDocs.find(x => x.id === docId);
          if (!doc) return;
          if (act === "edit") {
            openDocEditor(doc, () => renderSubfolderView());
          } else if (act === "del") {
            if (!confirm(`Удалить запись «${doc.title}» безвозвратно?`)) return;
            renderSubfolderView("Удаление записи...");
            try {
              await ghGraphQL(`mutation($id: ID!) { deleteDiscussion(input: {id: $id}) { clientMutationId } }`, { id: doc.id });
              await loadAllData();
              renderSubfolderView();
            } catch (e) { renderSubfolderView("Ошибка: " + e.message); }
          }
        };
      });
    }
    renderSubfolderView();
  }
  function openSectionForm(existing, onDone, onCancel) {
    const item = existing || { id: genId("sec"), type: "section", title: "", desc: "", span: 1, publicWrite: false, link: "", folders: [] };
    const statsLine = existing ? `<div style="font-size:0.82rem;color:#9b9890;margin-bottom:1rem;">Статистика: папок — ${(existing.folders || []).length}, записей — ${countDocsInSectionDeep(existing.id)}</div>` : "";
    openModal(`
      <div class="ej-editor">
        <h2 class="ej-reader-title">${existing ? "Настроить раздел" : "Новый раздел"}</h2>
        ${statsLine}
        <input type="text" id="ej-sf-title" class="ej-ed-input" placeholder="Название раздела" value="${escapeHtml(item.title)}" />
        <textarea id="ej-sf-desc" class="ej-ed-textarea" style="min-height:110px;" placeholder="Краткое описание раздела">${escapeHtml(item.desc || "")}</textarea>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1rem;">
          <div>
            <label class="ej-sort-label" style="display:block;margin-bottom:0.4rem;">Ширина в сетке</label>
            <select id="ej-sf-span" class="ej-const-select" style="width:100%;">
              <option value="1" ${Number(item.span) !== 2 ? "selected" : ""}>Обычная (1 колонка)</option>
              <option value="2" ${Number(item.span) === 2 ? "selected" : ""}>Широкая (на всю ширину)</option>
            </select>
          </div>
          <div>
            <label class="ej-sort-label" style="display:block;margin-bottom:0.4rem;">Права доступа</label>
            <select id="ej-sf-access" class="ej-const-select" style="width:100%;">
              <option value="readonly" ${!item.publicWrite ? "selected" : ""}>Только чтение (пишут только админы)</option>
              <option value="public" ${item.publicWrite ? "selected" : ""}>Публичное редактирование</option>
            </select>
          </div>
        </div>
        <input type="text" id="ej-sf-link" class="ej-ed-input" placeholder="Ссылка на раздел или функционал (необязательно, например /constellations)" value="${escapeHtml(item.link || "")}" />
        <div class="ej-ed-footer">
          <button id="ej-sf-ok" class="ej-cta ej-cta-sm">ПРИМЕНИТЬ</button>
          ${onCancel ? `<button id="ej-sf-cancel" class="ej-action-btn">Отмена</button>` : ""}
        </div>
      </div>
    `);
    if (onCancel) document.getElementById("ej-sf-cancel").onclick = onCancel;
    document.getElementById("ej-sf-ok").onclick = () => {
      const title = document.getElementById("ej-sf-title").value.trim();
      if (!title) { alert("Укажи название раздела."); return; }
      onDone({
        ...item,
        title,
        desc: document.getElementById("ej-sf-desc").value.trim(),
        span: Number(document.getElementById("ej-sf-span").value),
        publicWrite: document.getElementById("ej-sf-access").value === "public",
        link: document.getElementById("ej-sf-link").value.trim()
      });
    };
  }
  function openFolderForm(existing, isSubfolder, onDone, onCancel, onDelete = null) {
    const noun = isSubfolder ? "подпапку" : "папку";
    const heading = existing ? (isSubfolder ? "Настроить подпапку" : "Настроить папку") : (isSubfolder ? "Новая подпапка" : "Новая папка");
    const fld = existing || {
      id: genId(isSubfolder ? "sub" : "fld"),
      title: "",
      desc: "",
      link: "",
      createdAt: new Date().toISOString()
    };
    openModal(`
      <div class="ej-editor">
        <h2 class="ej-reader-title">${heading}</h2>
        <input type="text" id="ej-fld-title" class="ej-ed-input" placeholder="${isSubfolder ? "Название подпапки" : "Название папки"}" value="${escapeHtml(fld.title)}" />
        <input type="text" id="ej-fld-desc" class="ej-ed-input" placeholder="Описание (необязательно)" value="${escapeHtml(fld.desc || "")}" />
        <input type="text" id="ej-fld-link" class="ej-ed-input" placeholder="Ссылка на функционал (оставь пустым для обычной папки, например /constellations)" value="${escapeHtml(fld.link || "")}" />
        <div class="ej-ed-footer" style="flex-wrap:wrap;">
          <button id="ej-fld-ok" class="ej-cta ej-cta-sm">СОХРАНИТЬ</button>
          ${onCancel ? `<button id="ej-fld-cancel" class="ej-action-btn">Отмена</button>` : ""}
          ${onDelete ? `<button id="ej-fld-del" class="ej-action-btn ej-danger">Удалить ${noun}</button>` : ""}
          <span id="ej-fld-msg" style="font-size:0.82rem;color:#b89968;"></span>
        </div>
      </div>
    `);
    if (onCancel) document.getElementById("ej-fld-cancel").onclick = onCancel;
    if (onDelete) document.getElementById("ej-fld-del").onclick = onDelete;
    document.getElementById("ej-fld-ok").onclick = async () => {
      const title = document.getElementById("ej-fld-title").value.trim();
      if (!title) { alert(`Введи название (${noun}).`); return; }
      const updatedFld = {
        ...fld,
        title,
        desc: document.getElementById("ej-fld-desc").value.trim(),
        link: document.getElementById("ej-fld-link").value.trim()
      };
      await onDone(updatedFld);
    };
  }
  async function commitFilesSingleCommit({
    branch = "v5",
    files,
    message = `Пакетный импорт (${files.length} файлов)`,
    chunkSize = 100,
    delayMs = 1000,
    signal,
    onStatus = () => {},
    onProgress = () => {}
  }) {
    const token = getToken();
    if (!token) throw new Error("Не найден токен GitHub. Войди через GitHub.");
    if (!files || !files.length) return null;

    const apiBase = `https://api.github.com/repos/${OWNER}/${REPO}`;
    const headers = {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json"
    };

    async function ghFetch(url, options = {}) {
      const res = await fetch(url, { ...options, headers, signal });
      if (!res.ok) {
        const errBody = await res.text();
        throw new Error(`GitHub API ${res.status}: ${errBody}`);
      }
      return res.json();
    }

    const chunks = [];
    for (let i = 0; i < files.length; i += chunkSize) {
      chunks.push(files.slice(i, i + chunkSize));
    }

    onStatus("Получение текущего состояния ветки...");
    onProgress(5);
    const refData = await ghFetch(`${apiBase}/git/ref/heads/${encodeURIComponent(branch)}`);
    const latestCommitSha = refData.object.sha;

    const commitData = await ghFetch(`${apiBase}/git/commits/${latestCommitSha}`);
    let currentTreeSha = commitData.tree.sha;

    for (let i = 0; i < chunks.length; i++) {
      const chunk = chunks[i];
      const processed = i * chunkSize + chunk.length;
      const partLabel = chunks.length > 1 ? ` (чанк ${i + 1}/${chunks.length})` : "";
      onStatus(`[${processed}/${files.length}] Сборка дерева${partLabel}...`);

      const tree = chunk.map((file) => ({
        path: file.path.replace(/^\/+/, ""),
        mode: "100644",
        type: "blob",
        content: file.content
      }));

      const newTreeData = await ghFetch(`${apiBase}/git/trees`, {
        method: "POST",
        body: JSON.stringify({
          base_tree: currentTreeSha,
          tree
        })
      });

      currentTreeSha = newTreeData.sha;
      onProgress(10 + Math.round((processed / files.length) * 75));

      if (i < chunks.length - 1 && delayMs > 0) {
        await sleepWithAbort(delayMs, signal);
      }
    }

    onStatus("Создание единого коммита...");
    onProgress(90);
    const newCommitData = await ghFetch(`${apiBase}/git/commits`, {
      method: "POST",
      body: JSON.stringify({
        message,
        tree: currentTreeSha,
        parents: [latestCommitSha]
      })
    });

    onStatus("Обновление ветки...");
    onProgress(96);
    await ghFetch(`${apiBase}/git/refs/heads/${encodeURIComponent(branch)}`, {
      method: "PATCH",
      body: JSON.stringify({
        sha: newCommitData.sha,
        force: false
      })
    });

    onProgress(100);
    onStatus(`Готово! Загружено ${files.length} файлов в ${branch} за 1 коммит.`);
    return newCommitData.sha;
  }
  function openBulkImportModal(defaultSecId, defaultFldId = "", defaultSubId = "") {
    if (!currentUser) return;
    if (ejImportAbortController) {
      ejImportAbortController.abort();
      ejImportAbortController = null;
    }
    let parsedFiles = [];
    const availableSections = (schema.sections || []).filter(s => s.type !== "group" && !s.link && (isAdmin || s.publicWrite || s.id === defaultSecId));
    const secOptionsHtml = availableSections.map(s => `<option value="${escapeHtml(s.id)}" ${s.id === defaultSecId ? "selected" : ""}>${escapeHtml(s.title)}</option>`).join("");
    openModal(`
      <div class="ej-editor">
        <h2 class="ej-reader-title">Пакетный импорт файлов</h2>
        <div style="margin-bottom:0.85rem;">
          <label class="ej-sort-label" style="display:block;margin-bottom:0.3rem;">Режим импорта</label>
          <select id="ej-imp-mode" class="ej-const-select" style="width:100%;">
            <option value="repo-single">В репозиторий (${OWNER}/${REPO}, ветка v5) — 1 коммит (рекомендуется)</option>
            <option value="discussions">В GitHub Discussions (поштучно, сразу в списке разделов)</option>
          </select>
        </div>
        <div id="ej-imp-repo-opts" style="display:grid;grid-template-columns:1fr 2fr;gap:0.65rem;margin-bottom:0.85rem;">
          <div>
            <label class="ej-sort-label" style="display:block;margin-bottom:0.3rem;">Ветка</label>
            <input type="text" id="ej-imp-branch" class="ej-ed-input" style="margin-bottom:0;" value="v5" />
          </div>
          <div>
            <label class="ej-sort-label" style="display:block;margin-bottom:0.3rem;">Папка в репозитории</label>
            <input type="text" id="ej-imp-repo-path" class="ej-ed-input" style="margin-bottom:0;" placeholder="content/imported/..." />
          </div>
        </div>
        <div style="font-size:0.8rem;color:#9b9890;margin-bottom:0.85rem;">
          Название записи берётся из имени файла. Шапка (<b>Видео:</b>, <b>Ссылка:</b>, <b>Тема:</b>, <b>Тайминг:</b>) сохраняется в начале текста перед разделителем.
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:0.65rem;margin-bottom:0.9rem;">
          <div>
            <label class="ej-sort-label" style="display:block;margin-bottom:0.3rem;">Раздел</label>
            <select id="ej-imp-sec" class="ej-const-select" style="width:100%;">${secOptionsHtml}</select>
          </div>
          <div>
            <label class="ej-sort-label" style="display:block;margin-bottom:0.3rem;">Папка</label>
            <select id="ej-imp-fld" class="ej-const-select" style="width:100%;"></select>
          </div>
          <div>
            <label class="ej-sort-label" style="display:block;margin-bottom:0.3rem;">Подпапка</label>
            <select id="ej-imp-sub" class="ej-const-select" style="width:100%;"></select>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:0.65rem;margin-bottom:1rem;font-size:0.86rem;color:#e8e4d9;">
          <label style="display:flex;align-items:center;gap:0.6rem;line-height:1.3;"><span>Пауза между запросами/файлами (мс):</span> <input type="number" id="ej-imp-delay" value="1000" min="200" max="10000" step="100" style="width:82px;background:#0b0e17;color:#e8e4d9;border:1px solid #3a3d4a;padding:0.25rem 0.45rem;border-radius:3px;" /></label>
        </div>
        <div style="margin-bottom:0.9rem;">
          <input type="file" id="ej-imp-files" multiple accept=".txt,.md,text/plain,text/markdown" style="color:#e8e4d9;font-size:0.85rem;max-width:100%;" />
        </div>
        <div id="ej-imp-preview" style="max-height:190px;overflow-y:auto;border:1px solid rgba(212,175,106,0.22);border-radius:4px;padding:0.65rem;font-size:0.8rem;color:#9b9890;margin-bottom:0.9rem;">
          Файлы не выбраны. Можно выделить сразу десятки или сотни .txt/.md файлов.
        </div>
        <div id="ej-imp-progress-wrap" style="display:none;margin-bottom:0.9rem;">
          <div style="height:6px;background:#1c2030;border-radius:3px;overflow:hidden;margin-bottom:0.45rem;">
            <div id="ej-imp-bar" style="height:100%;width:0%;background:#d4af6a;transition:width 0.25s;"></div>
          </div>
          <div id="ej-imp-status" style="font-size:0.82rem;color:#d4af6a;"></div>
        </div>
        <div class="ej-ed-footer" style="flex-wrap:wrap;">
          <button id="ej-imp-start" class="ej-cta ej-cta-sm" disabled>НАЧАТЬ ИМПОРТ</button>
          <button id="ej-imp-stop" class="ej-action-btn ej-danger" style="display:none;">Остановить</button>
          <span id="ej-imp-msg" style="font-size:0.82rem;color:#b89968;"></span>
        </div>
      </div>
    `);

    const modeSelect = document.getElementById("ej-imp-mode");
    const repoOpts = document.getElementById("ej-imp-repo-opts");
    const branchInput = document.getElementById("ej-imp-branch");
    const repoPathInput = document.getElementById("ej-imp-repo-path");
    const secSelect = document.getElementById("ej-imp-sec");
    const fldSelect = document.getElementById("ej-imp-fld");
    const subSelect = document.getElementById("ej-imp-sub");
    const fileInput = document.getElementById("ej-imp-files");
    const delayInput = document.getElementById("ej-imp-delay");
    const previewEl = document.getElementById("ej-imp-preview");
    const startBtn = document.getElementById("ej-imp-start");
    const stopBtn = document.getElementById("ej-imp-stop");
    const progWrap = document.getElementById("ej-imp-progress-wrap");
    const barEl = document.getElementById("ej-imp-bar");
    const statusEl = document.getElementById("ej-imp-status");
    const msgEl = document.getElementById("ej-imp-msg");

    function updateDefaultRepoPath() {
      const sec = (schema.sections || []).find(s => s.id === secSelect.value);
      const fld = sec && (sec.folders || []).find(f => f.id === fldSelect.value);
      const sub = fld && Array.isArray(fld.subfolders) ? fld.subfolders.find(sf => sf.id === subSelect.value) : null;
      const parts = ["content", "imported"];
      if (sec) parts.push(slugifyPathPart(sec.title));
      if (fld) parts.push(slugifyPathPart(fld.title));
      if (sub) parts.push(slugifyPathPart(sub.title));
      repoPathInput.value = parts.join("/");
    }

    function populateFolders(secId, selFld = "", selSub = "") {
      const sec = (schema.sections || []).find(s => s.id === secId);
      const folders = (sec && sec.folders) ? sec.folders.filter(f => !f.link) : [];
      fldSelect.innerHTML = `<option value="">Корень раздела</option>` + folders.map(f => `<option value="${escapeHtml(f.id)}" ${f.id === selFld ? "selected" : ""}>❖ ${escapeHtml(f.title)}</option>`).join("");
      populateSubfolders(secId, fldSelect.value, selSub);
    }

    function populateSubfolders(secId, fldId, selSub = "") {
      const sec = (schema.sections || []).find(s => s.id === secId);
      const fld = sec && (sec.folders || []).find(f => f.id === fldId);
      const subs = (fld && Array.isArray(fld.subfolders)) ? fld.subfolders.filter(sf => !sf.link) : [];
      if (!fldId || subs.length === 0) {
        subSelect.innerHTML = `<option value="">— нет —</option>`;
        subSelect.disabled = true;
      } else {
        subSelect.disabled = false;
        subSelect.innerHTML = `<option value="">Корень папки</option>` + subs.map(sf => `<option value="${escapeHtml(sf.id)}" ${sf.id === selSub ? "selected" : ""}>❖ ${escapeHtml(sf.title)}</option>`).join("");
      }
      updateDefaultRepoPath();
    }

    modeSelect.onchange = () => {
      repoOpts.style.display = modeSelect.value === "discussions" ? "none" : "grid";
      delayInput.value = modeSelect.value === "repo-single" ? "1000" : "1500";
    };

    populateFolders(secSelect.value, defaultFldId, defaultSubId);
    secSelect.onchange = () => populateFolders(secSelect.value, "", "");
    fldSelect.onchange = () => populateSubfolders(secSelect.value, fldSelect.value, "");
    subSelect.onchange = updateDefaultRepoPath;

    async function refreshPreview() {
      const files = Array.from(fileInput.files || []);
      if (files.length === 0) {
        parsedFiles = [];
        previewEl.innerHTML = "Файлы не выбраны.";
        startBtn.disabled = true;
        return;
      }
      parsedFiles = [];
      for (const f of files) {
        const text = await f.text();
        parsedFiles.push(parseImportedFile(f.name, text));
      }
      startBtn.disabled = false;
      const sample = parsedFiles.slice(0, 8).map(p => {
        const partsCount = splitTextIntoChunks(p.body, MAX_DOC_CHARS).length;
        const partNote = partsCount > 1 ? ` • большой файл (${partsCount} блока внутри)` : "";
        return `<div style="margin-bottom:0.45rem;padding-bottom:0.45rem;border-bottom:1px solid rgba(255,255,255,0.06);"><div style="color:#e8e4d9;"><b>${escapeHtml(p.title)}</b></div><div style="color:#8f8c84;font-size:0.74rem;">${p.headerLines.length ? "Шапка: " + p.headerLines.length + " стр. • " : "Без шапки • "}файл: ${escapeHtml(p.filename)}${partNote}</div></div>`;
      }).join("");
      const more = parsedFiles.length > 8 ? `<div style="color:#d4af6a;margin-top:0.4rem;">...и ещё ${parsedFiles.length - 8} файлов</div>` : "";
      previewEl.innerHTML = `<div style="color:#d4af6a;margin-bottom:0.5rem;">Выбрано файлов: ${parsedFiles.length}</div>${sample}${more}`;
    }

    fileInput.onchange = refreshPreview;

    stopBtn.onclick = () => {
      if (ejImportAbortController) ejImportAbortController.abort();
      stopBtn.disabled = true;
      statusEl.textContent = "Остановка...";
    };

    startBtn.onclick = async () => {
      if (parsedFiles.length === 0) return;
      const mode = modeSelect.value;
      const delayMs = Math.max(200, Number(delayInput.value) || 1000);

      if (ejImportAbortController) ejImportAbortController.abort();
      ejImportAbortController = new AbortController();
      const signal = ejImportAbortController.signal;

      startBtn.disabled = true;
      fileInput.disabled = true;
      modeSelect.disabled = true;
      stopBtn.style.display = "inline-flex";
      stopBtn.disabled = false;
      progWrap.style.display = "block";
      barEl.style.width = "0%";
      msgEl.textContent = "";

      try {
        if (mode === "repo-single") {
          const branch = (branchInput.value || "v5").trim();
          const baseDir = (repoPathInput.value || "content/imported").trim().replace(/^\/+|\/+$/g, "");
          const filesToUpload = parsedFiles.map(item => {
            const safeName = slugifyPathPart(item.title) + ".md";
            const safeTitle = String(item.title || "").replace(/"/g, '\\"');
            const mdContent = `---\ntitle: "${safeTitle}"\n---\n\n${item.body}\n`;
            return { path: `${baseDir}/${safeName}`, content: mdContent };
          });

          const sha = await commitFilesSingleCommit({
            branch,
            files: filesToUpload,
            message: `Пакетный импорт (${filesToUpload.length} файлов)`,
            chunkSize: 100,
            delayMs,
            signal,
            onStatus: (text) => { statusEl.textContent = text; },
            onProgress: (pct) => { barEl.style.width = pct + "%"; }
          });
          msgEl.textContent = sha ? `Коммит: ${sha.slice(0, 7)}` : "";
          return;
        }

        if (!targetCategoryId) { msgEl.textContent = "Не найдена категория в GitHub Discussions."; return; }
        const secId = secSelect.value;
        const fldId = fldSelect.value || "";
        const subId = subSelect.disabled ? "" : (subSelect.value || "");
        const existingTitles = new Set(
          allDocs
            .filter(d => d.sectionId === secId && (d.folderId || "") === fldId && (d.subfolderId || "") === subId)
            .map(d => d.title.trim().toLowerCase())
        );
        let created = 0, skipped = 0, failed = 0;
        for (let i = 0; i < parsedFiles.length; i++) {
          if (signal.aborted) break;
          const item = parsedFiles[i];
          const pct = Math.round(((i + 1) / parsedFiles.length) * 100);
          if (existingTitles.has(item.title.trim().toLowerCase())) {
            skipped++;
            barEl.style.width = pct + "%";
            statusEl.textContent = `[${i + 1}/${parsedFiles.length}] Пропущен дубликат: ${item.title}`;
            continue;
          }
          statusEl.textContent = `[${i + 1}/${parsedFiles.length}] Загрузка: ${item.title}...`;
          let ok = false, lastErr = "";
          for (let attempt = 0; attempt < 3; attempt++) {
            if (signal.aborted) break;
            try {
              const saved = await saveDocWithParts(null, secId, fldId, subId, item.title, item.body, (subMsg) => {
                statusEl.textContent = `[${i + 1}/${parsedFiles.length}] ${item.title} — ${subMsg}`;
              });
              allDocs.push({
                id: saved.id,
                number: saved.number,
                title: item.title,
                body: saved.firstBody,
                sectionId: secId,
                folderId: fldId,
                subfolderId: subId,
                partsCount: saved.partsCount,
                updatedAt: new Date().toISOString(),
                author: currentUser.login,
                avatar: currentUser.avatar_url || ""
              });
              existingTitles.add(item.title.trim().toLowerCase());
              created++;
              ok = true;
              break;
            } catch (e) {
              lastErr = e.message || String(e);
              if (/rate limit|secondary|abuse|submitted too quickly|403/i.test(lastErr)) {
                statusEl.textContent = `[${i + 1}/${parsedFiles.length}] Пауза 15 сек (лимит GitHub API)...`;
                await sleepWithAbort(15000, signal);
              } else {
                await sleepWithAbort(2000, signal);
              }
            }
          }
          if (!ok && !signal.aborted) {
            failed++;
            msgEl.textContent = `Ошибки: ${failed} (последняя: ${lastErr})`;
          }
          barEl.style.width = pct + "%";
          if (i < parsedFiles.length - 1 && !signal.aborted) await sleepWithAbort(delayMs, signal);
        }
        statusEl.textContent = signal.aborted
          ? `Остановлено. Загружено: ${created}, пропущено: ${skipped}, ошибок: ${failed}.`
          : `Готово! Загружено: ${created}, пропущено: ${skipped}, ошибок: ${failed}.`;
        renderView();
      } catch (err) {
        if (err.name === "AbortError") {
          statusEl.textContent = "Импорт остановлен.";
        } else {
          statusEl.textContent = `Ошибка: ${err.message}`;
        }
      } finally {
        ejImportAbortController = null;
        stopBtn.style.display = "none";
        fileInput.disabled = false;
        modeSelect.disabled = false;
        startBtn.disabled = false;
      }
    };
  }
  function openBulkDeleteModal(label, docsToDelete, onDone, scopeNoun = "папку") {
    if (!isAdmin || !Array.isArray(docsToDelete) || docsToDelete.length === 0) return;
    let stopFlag = false;
    const scopeDesc = scopeNoun === "раздел"
      ? "из этого раздела (включая все папки и подпапки)"
      : (scopeNoun === "подпапку" ? "из этой подпапки" : "из этой папки (включая вложенные подпапки)");
    const stayDesc = scopeNoun === "раздел" ? "Сам раздел и его структура останутся." : "Сама папка и её структура останутся.";
    openModal(`
      <div class="ej-editor">
        <h2 class="ej-reader-title">Очистка: ${escapeHtml(label)}</h2>
        <div style="font-size:0.86rem;color:var(--ej-r-text);margin-bottom:0.9rem;">
          Будут <b>безвозвратно удалены</b> все записи ${scopeDesc}: <b>${docsToDelete.length}</b> шт. ${stayDesc}
        </div>
        <div style="display:flex;align-items:center;gap:0.6rem;margin-bottom:1rem;font-size:0.86rem;color:var(--ej-r-text);">
          <span>Пауза между удалениями (мс):</span>
          <input type="number" id="ej-del-delay" value="1500" min="300" max="10000" step="100" style="width:82px;background:#0b0e17;color:#e8e4d9;border:1px solid #3a3d4a;padding:0.25rem 0.45rem;border-radius:3px;" />
        </div>
        <div id="ej-del-progress-wrap" style="display:none;margin-bottom:0.9rem;">
          <div style="height:6px;background:#1c2030;border-radius:3px;overflow:hidden;margin-bottom:0.45rem;">
            <div id="ej-del-bar" style="height:100%;width:0%;background:#c96b6b;transition:width 0.25s;"></div>
          </div>
          <div id="ej-del-status" style="font-size:0.82rem;color:#e08a8a;"></div>
        </div>
        <div class="ej-ed-footer" style="flex-wrap:wrap;">
          <button id="ej-del-start" class="ej-action-btn ej-danger">Удалить всё (${docsToDelete.length})</button>
          <button id="ej-del-stop" class="ej-action-btn" style="display:none;">Остановить</button>
          <button id="ej-del-back" class="ej-action-btn">Назад</button>
          <span id="ej-del-msg" style="font-size:0.82rem;color:#b89968;"></span>
        </div>
      </div>
    `);
    const delayInput = document.getElementById("ej-del-delay");
    const progWrap = document.getElementById("ej-del-progress-wrap");
    const barEl = document.getElementById("ej-del-bar");
    const statusEl = document.getElementById("ej-del-status");
    const startBtn = document.getElementById("ej-del-start");
    const stopBtn = document.getElementById("ej-del-stop");
    const backBtn = document.getElementById("ej-del-back");
    const msgEl = document.getElementById("ej-del-msg");
    backBtn.onclick = () => { stopFlag = true; if (onDone) onDone(); };
    stopBtn.onclick = () => {
      stopFlag = true;
      stopBtn.disabled = true;
      statusEl.textContent = "Остановка после текущей записи...";
    };
    startBtn.onclick = async () => {
      if (!confirm(`Точно удалить ${docsToDelete.length} записей из «${label}» безвозвратно?`)) return;
      stopFlag = false;
      startBtn.disabled = true;
      backBtn.disabled = true;
      stopBtn.style.display = "inline-flex";
      stopBtn.disabled = false;
      progWrap.style.display = "block";
      msgEl.textContent = "";
      const delayMs = Math.max(300, Number(delayInput.value) || 1500);
      let deleted = 0;
      let failed = 0;
      for (let i = 0; i < docsToDelete.length; i++) {
        if (stopFlag) break;
        const doc = docsToDelete[i];
        const pct = Math.round(((i + 1) / docsToDelete.length) * 100);
        statusEl.textContent = `[${i + 1}/${docsToDelete.length}] Удаление: ${doc.title}...`;
        let ok = false;
        let lastErr = "";
        for (let attempt = 0; attempt < 3; attempt++) {
          if (stopFlag) break;
          try {
            await ghGraphQL(`mutation($id: ID!) { deleteDiscussion(input: {id: $id}) { clientMutationId } }`, { id: doc.id });
            allDocs = allDocs.filter(x => x.id !== doc.id);
            deleted++;
            ok = true;
            break;
          } catch (e) {
            lastErr = e.message || String(e);
            if (/not found|could not resolve/i.test(lastErr)) {
              allDocs = allDocs.filter(x => x.id !== doc.id);
              ok = true;
              break;
            }
            if (/rate limit|secondary|abuse|submitted too quickly|403/i.test(lastErr)) {
              statusEl.textContent = `[${i + 1}/${docsToDelete.length}] Пауза 15 сек (лимит GitHub API)...`;
              await sleep(15000);
            } else {
              await sleep(2000);
            }
          }
        }
        if (!ok && !stopFlag) {
          failed++;
          msgEl.textContent = `Ошибки: ${failed} (последняя: ${lastErr})`;
        }
        barEl.style.width = pct + "%";
        if (i < docsToDelete.length - 1 && !stopFlag) {
          await sleep(delayMs);
        }
      }
      stopBtn.style.display = "none";
      backBtn.disabled = false;
      startBtn.style.display = "none";
      statusEl.textContent = stopFlag
        ? `Остановлено. Удалено: ${deleted}, ошибок: ${failed}.`
        : `Готово! Удалено: ${deleted}, ошибок: ${failed}.`;
      renderView();
    };
  }
  async function openReader(doc, section) {
    const canModify = isAdmin || (currentUser && section.publicWrite && currentUser.login.toLowerCase() === doc.author.toLowerCase());
    const dateStr = new Date(doc.updatedAt).toLocaleDateString("ru-RU");
    const needParts = doc.partsCount > 1;
    const curFont = getReaderFontId();
    const curTheme = getReaderThemeId();
    openModal(`
      <div class="ej-reader">
        <div class="ej-reader-prefs">
          <select id="ej-reader-font-sel" class="ej-pref-select" title="Шрифт текста" aria-label="Шрифт текста">${buildFontOptionsHtml(curFont)}</select>
          <select id="ej-reader-theme-sel" class="ej-pref-select" title="Тема читалки" aria-label="Тема читалки">${buildThemeOptionsHtml(curTheme)}</select>
        </div>
        <div class="ej-const-meta">
          ${doc.avatar ? `<img src="${escapeHtml(doc.avatar)}" alt="" />` : ""}
          <span>Автор: <strong>${escapeHtml(getUserDisplayName(doc.author))}</strong></span>
          <span>•</span>
          <span>Обновлено: ${dateStr}</span>
        </div>
        <h2 class="ej-reader-title">${escapeHtml(doc.title)}</h2>
        ${canModify ? `<div class="ej-owner-actions"><button id="ej-sec-doc-edit" class="ej-action-btn">Редактировать / Перенести</button><button id="ej-sec-doc-del" class="ej-action-btn ej-danger">Удалить</button></div>` : ""}
        <div id="ej-sec-reader-body" class="ej-reader-body">${renderMarkdown(doc.body)}${needParts ? `<p id="ej-sec-parts-loading" style="color:var(--ej-r-accent);font-size:0.85rem;">Загрузка полного текста...</p>` : ""}</div>
      </div>
    `);
    const modalFontSel = document.getElementById("ej-reader-font-sel");
    const modalThemeSel = document.getElementById("ej-reader-theme-sel");
    if (modalFontSel) modalFontSel.onchange = () => applyReaderFont(modalFontSel.value);
    if (modalThemeSel) modalThemeSel.onchange = () => applyReaderTheme(modalThemeSel.value);

    if (canModify) {
      document.getElementById("ej-sec-doc-edit").onclick = () => openDocEditor(doc);
      document.getElementById("ej-sec-doc-del").onclick = async () => {
        if (!confirm("Удалить эту запись безвозвратно?")) return;
        try {
          await ghGraphQL(`mutation($id: ID!) { deleteDiscussion(input: {id: $id}) { clientMutationId } }`, { id: doc.id });
          closeModal();
          await loadAllData();
        } catch (e) { alert("Ошибка удаления: " + e.message); }
      };
    }
    if (needParts) {
      try {
        const fullText = await fetchDocFullText(doc);
        const bodyEl = document.getElementById("ej-sec-reader-body");
        if (bodyEl) bodyEl.innerHTML = renderMarkdown(fullText);
      } catch (e) {
        const noteEl = document.getElementById("ej-sec-parts-loading");
        if (noteEl) noteEl.textContent = "Не удалось загрузить продолжение: " + (e.message || e);
      }
    }
  }
  async function openDocEditor(existing = null, onAfterSave = null) {
    const initialSecId = existing ? existing.sectionId : activeSectionId;
    const initialFldId = existing ? (existing.folderId || "") : (activeFolderId || "");
    const initialSubId = existing ? (existing.subfolderId || "") : (activeSubfolderId || "");
    const availableSections = (schema.sections || []).filter(s => s.type !== "group" && !s.link && (isAdmin || s.publicWrite || s.id === initialSecId));
    const secOptionsHtml = availableSections.map(s => `<option value="${escapeHtml(s.id)}" ${s.id === initialSecId ? "selected" : ""}>${escapeHtml(s.title)}</option>`).join("");
    const needLoadFull = existing && getToken() && existing.partsCount > 1;
    openModal(`
      <div class="ej-editor">
        <h2 class="ej-reader-title">${existing ? "Редактировать запись" : "Новая запись"}</h2>
        <input type="text" id="ej-sdoc-title" class="ej-ed-input" placeholder="Заголовок записи" value="${existing ? escapeHtml(existing.title) : ""}" />
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:0.65rem;margin-bottom:0.9rem;">
          <div>
            <label class="ej-sort-label" style="display:block;margin-bottom:0.35rem;">Раздел</label>
            <select id="ej-sdoc-sec" class="ej-const-select" style="width:100%;">${secOptionsHtml}</select>
          </div>
          <div>
            <label class="ej-sort-label" style="display:block;margin-bottom:0.35rem;">Папка</label>
            <select id="ej-sdoc-fld" class="ej-const-select" style="width:100%;"></select>
          </div>
          <div>
            <label class="ej-sort-label" style="display:block;margin-bottom:0.35rem;">Подпапка</label>
            <select id="ej-sdoc-sub" class="ej-const-select" style="width:100%;"></select>
          </div>
        </div>
        <textarea id="ej-sdoc-body" class="ej-ed-textarea" placeholder="Текст документа... Поддерживается Markdown (**жирный**, *курсив*, ## заголовки, > цитаты, ссылки).">${existing ? escapeHtml(existing.body) : ""}</textarea>
        <div class="ej-ed-footer">
          <button id="ej-sdoc-save" class="ej-cta ej-cta-sm" ${needLoadFull ? "disabled" : ""}>СОХРАНИТЬ</button>
          ${onAfterSave ? `<button id="ej-sdoc-cancel" class="ej-action-btn">Отмена</button>` : ""}
          <span id="ej-sdoc-msg" style="font-size:0.82rem;color:#b89968;">${needLoadFull ? "Загрузка полного текста..." : ""}</span>
        </div>
      </div>
    `);
    const secSelect = document.getElementById("ej-sdoc-sec");
    const fldSelect = document.getElementById("ej-sdoc-fld");
    const subSelect = document.getElementById("ej-sdoc-sub");
    const bodyArea = document.getElementById("ej-sdoc-body");
    const saveBtn = document.getElementById("ej-sdoc-save");
    const msgEl = document.getElementById("ej-sdoc-msg");
    function populateFolderSelect(targetSecId, selectedFldId = "", selectedSubId = "") {
      const sec = (schema.sections || []).find(s => s.id === targetSecId);
      const folders = (sec && sec.folders) ? sec.folders.filter(f => !f.link) : [];
      fldSelect.innerHTML = `<option value="">Корень раздела</option>` + folders.map(f => `<option value="${escapeHtml(f.id)}" ${f.id === selectedFldId ? "selected" : ""}>❖ ${escapeHtml(f.title)}</option>`).join("");
      populateSubSelect(targetSecId, fldSelect.value, selectedSubId);
    }
    function populateSubSelect(targetSecId, targetFldId, selectedSubId = "") {
      const sec = (schema.sections || []).find(s => s.id === targetSecId);
      const fld = sec && (sec.folders || []).find(f => f.id === targetFldId);
      const subs = (fld && Array.isArray(fld.subfolders)) ? fld.subfolders.filter(sf => !sf.link) : [];
      if (!targetFldId || subs.length === 0) {
        subSelect.innerHTML = `<option value="">— нет —</option>`;
        subSelect.disabled = true;
      } else {
        subSelect.disabled = false;
        subSelect.innerHTML = `<option value="">Корень папки</option>` + subs.map(sf => `<option value="${escapeHtml(sf.id)}" ${sf.id === selectedSubId ? "selected" : ""}>❖ ${escapeHtml(sf.title)}</option>`).join("");
      }
    }
    populateFolderSelect(secSelect.value, initialFldId, initialSubId);
    secSelect.onchange = () => populateFolderSelect(secSelect.value, "", "");
    fldSelect.onchange = () => populateSubSelect(secSelect.value, fldSelect.value, "");
    if (onAfterSave) document.getElementById("ej-sdoc-cancel").onclick = onAfterSave;
    if (needLoadFull) {
      try {
        const fullText = await fetchDocFullText(existing);
        if (bodyArea) bodyArea.value = fullText;
        if (saveBtn) saveBtn.disabled = false;
        if (msgEl) msgEl.textContent = "";
      } catch (e) {
        if (saveBtn) saveBtn.disabled = false;
        if (msgEl) msgEl.textContent = "Не удалось догрузить все части: " + e.message;
      }
    }
    saveBtn.onclick = async () => {
      const title = document.getElementById("ej-sdoc-title").value.trim();
      const rawText = bodyArea.value.trim();
      if (!title || !rawText) { msgEl.textContent = "Заполни заголовок и текст."; return; }
      if (title === SCHEMA_TITLE || title === PRESENCE_TITLE || title === META_TITLE) { msgEl.textContent = "Этот заголовок зарезервирован."; return; }
      saveBtn.disabled = true;
      msgEl.textContent = "Сохранение...";
      try {
        const secId = secSelect.value || initialSecId;
        const fldId = fldSelect.value || "";
        const subId = subSelect.disabled ? "" : (subSelect.value || "");
        await saveDocWithParts(existing, secId, fldId, subId, title, rawText, (subMsg) => {
          msgEl.textContent = subMsg;
        });
        closeModal();
        currentPage = 1;
        await loadAllData();
        if (onAfterSave) onAfterSave();
      } catch (e) {
        saveBtn.disabled = false;
        msgEl.textContent = "Ошибка: " + e.message;
      }
    };
  }
  async function boot() {
    if (!document.getElementById("ej-sec-grid")) return;
    activeSectionId = null;
    activeFolderId = null;
    activeSubfolderId = null;
    currentPage = 1;
    clearUndoToast();
    if (presenceTimer) clearInterval(presenceTimer);
    initReaderPrefs();
    const colsSelect = document.getElementById("ej-sec-cols");
    const pageSizeSelect = document.getElementById("ej-sec-pagesize");
    if (colsSelect) {
      colsSelect.value = String(getGridCols());
      colsSelect.onchange = () => {
        localStorage.setItem("ej_sec_cols", colsSelect.value);
        applyGridCols(Number(colsSelect.value) || 2);
      };
    }
    if (pageSizeSelect) {
      pageSizeSelect.value = getPageSizeValue();
      pageSizeSelect.onchange = () => {
        localStorage.setItem("ej_sec_page_size", pageSizeSelect.value);
        currentPage = 1;
        renderView();
      };
    }
    document.getElementById("ej-sec-back-root").onclick = () => {
      clearUndoToast();
      activeSectionId = null;
      activeFolderId = null;
      activeSubfolderId = null;
      currentPage = 1;
      renderView();
    };
    document.getElementById("ej-sec-back-parent").onclick = () => {
      clearUndoToast();
      if (activeSubfolderId) {
        activeSubfolderId = null;
      } else {
        activeFolderId = null;
      }
      currentPage = 1;
      renderView();
    };
    document.getElementById("ej-sec-users-btn").onclick = openUsersModal;
    document.getElementById("ej-sec-manage-btn").onclick = () => {
      if (!activeSectionId) openManageSectionsModal();
      else if (activeSubfolderId) openManageSingleSubfolderModal(activeSectionId, activeFolderId, activeSubfolderId);
      else if (activeFolderId) openManageSingleFolderModal(activeSectionId, activeFolderId);
      else openManageSectionModal(activeSectionId);
    };
    document.getElementById("ej-sec-import-btn").onclick = () => {
      if (!activeSectionId) return;
      openBulkImportModal(activeSectionId, activeFolderId || "", activeSubfolderId || "");
    };
    document.getElementById("ej-sec-new-folder").onclick = () => {
      const secId = activeSectionId;
      if (!secId) return;
      if (activeFolderId && !activeSubfolderId) {
        const fldId = activeFolderId;
        openFolderForm(null, true, async (newSub) => {
          const msg = document.getElementById("ej-fld-msg");
          if (msg) msg.textContent = "Создание подпапки...";
          try {
            await applySchemaMutation(s => {
              const targetSec = s.sections.find(x => x.id === secId);
              const targetFld = targetSec && (targetSec.folders || []).find(f => f.id === fldId);
              if (targetFld) {
                if (!Array.isArray(targetFld.subfolders)) targetFld.subfolders = [];
                targetFld.subfolders.push(newSub);
              }
            }, `Создана подпапка «${newSub.title}»`);
            const modal = document.getElementById("ej-sec-modal");
            if (modal) modal.style.display = "none";
          } catch (e) { if (msg) msg.textContent = "Ошибка: " + e.message; }
        }, closeModal);
      } else if (!activeFolderId) {
        openFolderForm(null, false, async (newFld) => {
          const msg = document.getElementById("ej-fld-msg");
          if (msg) msg.textContent = "Создание папки...";
          try {
            await applySchemaMutation(s => {
              const targetSec = s.sections.find(x => x.id === secId);
              if (targetSec) {
                if (!targetSec.folders) targetSec.folders = [];
                targetSec.folders.push({ ...newFld, subfolders: [] });
              }
            }, `Создана папка «${newFld.title}»`);
            const modal = document.getElementById("ej-sec-modal");
            if (modal) modal.style.display = "none";
          } catch (e) { if (msg) msg.textContent = "Ошибка: " + e.message; }
        }, closeModal);
      }
    };
    document.getElementById("ej-sec-new-doc").onclick = () => openDocEditor(null);
    document.getElementById("ej-sec-sort").onchange = () => { currentPage = 1; renderView(); };
    document.getElementById("ej-sec-modal-close").onclick = closeModal;
    document.getElementById("ej-sec-modal").onclick = (e) => {
      if (e.target.id === "ej-sec-modal") closeModal();
    };
    await initAuth();
    await loadAllData();
    presenceTimer = setInterval(() => {
      if (document.getElementById("ej-sec-grid") && currentUser) {
        syncPresence(true);
      }
    }, 120000);
  }
  document.addEventListener("nav", boot);
  if (document.readyState !== "loading") boot();
  else document.addEventListener("DOMContentLoaded", boot);
})();
</script>