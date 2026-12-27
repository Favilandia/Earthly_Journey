---
title: Разделы — Earthly Journey
unlisted: true
---

<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;600&family=Comfortaa:wght@400;600&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=JetBrains+Mono:wght@400;600&family=Kurale&family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,600;1,7..72,400&family=Marck+Script&family=Oswald:wght@400;600&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="/static/ej/ej-sections.css" />

<div id="ej-sec-root" class="ej-hero ej-constellations-page ej-sections-dynamic" data-cols="2" data-reader-theme="dark">
<div class="ej-topbar">
<div class="ej-topbar-left">
<a href="/" class="ej-back-link" data-router-ignore onclick="window.location.href='/'; return false;">← НА ГЛАВНУЮ</a>
<button id="ej-sec-back-up" class="ej-back-link ej-back-up" style="display:none;" type="button">← НАЗАД</button>
</div>
<div class="ej-topbar-right">
<div class="ej-prefs-bar">
<select id="ej-sec-font" class="ej-pref-select" title="Шрифт текста" aria-label="Шрифт текста"></select>
<select id="ej-sec-theme" class="ej-pref-select" title="Тема сайта и читалки" aria-label="Тема сайта и читалки"></select>
</div>
<div class="ej-auth-col">
<div id="ej-sec-auth-bar" class="ej-auth-bar"></div>
<button id="ej-sec-users-btn" class="ej-action-btn ej-users-side-btn" type="button" style="display:none;">✦ УЧАСТНИКИ</button>
<select id="ej-sec-role-preview" class="ej-pref-select ej-role-preview-sel" style="display:none;" title="Предпросмотр интерфейса от лица роли" aria-label="Режим отображения">
<option value="owner">Вид: Владелец</option>
<option value="admin">Вид: Администратор</option>
<option value="user">Вид: Пользователь</option>
<option value="guest">Вид: Не авторизован</option>
</select>
</div>
</div>
</div>
<main class="ej-const-wrap">
<div class="ej-small-star">✦</div>
<div class="ej-title-wrap">
<span class="ej-line"></span>
<h1 id="ej-sec-title" class="ej-title ej-title-sm">Разделы</h1>
<button id="ej-sec-title-edit" type="button" class="ej-title-edit-btn" style="display:none;" title="Редактировать" aria-label="Редактировать">✎</button>
<span class="ej-line"></span>
</div>
<div id="ej-sec-subtitle" class="ej-subtitle">АРХИВ И ПРОСТРАНСТВА ПУТИ</div>
<div class="ej-search-row">
<div id="ej-sec-search-wrap" class="ej-search-wrap">
<svg class="ej-search-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="20" y1="20" x2="16.2" y2="16.2"></line></svg>
<input id="ej-sec-search" type="search" class="ej-search-input" placeholder="Глобальный поиск по папкам, записям, #тегам..." autocomplete="off" aria-label="Поиск по папкам, записям и тегам" />
<button id="ej-sec-search-clear" type="button" class="ej-search-clear" style="display:none;" title="Очистить поиск" aria-label="Очистить поиск">✕</button>
</div>
<div class="ej-tags-dropdown-wrap">
<button id="ej-sec-tags-btn" type="button" class="ej-tags-star-btn" title="Все теги" aria-label="Показать все теги" aria-expanded="false">✦</button>
<div id="ej-sec-tags-menu" class="ej-tags-dropdown" style="display:none;"></div>
</div>
</div>
<div id="ej-sec-tags-bar" class="ej-tags-bar" style="display:none;"></div>
<div id="ej-sec-toolbar" class="ej-const-toolbar">
<div class="ej-toolbar-left">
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

<script src="/static/ej/ej-sections-core.js"></script>
<script src="/static/ej/ej-sections-import.js"></script>
<script src="/static/ej/ej-sections-admin.js"></script>
<script src="/static/ej/ej-sections.js"></script>