---
title: Созвездия — Личные пространства
unlisted: true
---

<div class="ej-hero ej-constellations-page">
<div class="ej-topbar">
<a href="/sections" class="ej-back-link">← К РАЗДЕЛАМ</a>
<div id="ej-auth-bar" class="ej-auth-bar"></div>
</div>
<main class="ej-const-wrap">
<div id="ej-author-back-wrap" class="ej-author-back-wrap" style="display:none;">
<button id="ej-back-to-authors" class="ej-action-btn">← ВСЕ СОЗВЕЗДИЯ</button>
</div>
<div id="ej-header-avatar" class="ej-header-avatar" style="display:none;"></div>
<div id="ej-header-star" class="ej-small-star">✦</div>
<div class="ej-title-wrap">
<span class="ej-line"></span>
<h1 id="ej-page-title" class="ej-title ej-title-sm">Созвездия</h1>
<span class="ej-line"></span>
</div>
<div id="ej-page-subtitle" class="ej-subtitle">ЛИЧНЫЕ ХРОНИКИ И СВИДЕТЕЛЬСТВА ЗВЁЗДНЫХ</div>
<div id="ej-const-toolbar" class="ej-const-toolbar">
<input type="text" id="ej-const-search" class="ej-const-search" placeholder="Поиск по авторам, названиям и текстам..." />
<button id="ej-btn-new" class="ej-cta ej-cta-sm" style="display:none;">+ СОЗДАТЬ ЗАПИСЬ</button>
</div>
<div id="ej-const-status" class="ej-const-status">Загрузка созвездий...</div>
<div id="ej-const-grid" class="ej-grid"></div>
</main>
<div id="ej-modal" class="ej-modal" style="display:none;">
<div class="ej-modal-box">
<button id="ej-modal-close" class="ej-modal-close">✕</button>
<div id="ej-modal-content"></div>
</div>
</div>
</div>

<script>
(function() {
  const OWNER = "Favilandia";
  const REPO = "Earthly_Journey";
  const CATEGORY_NAME = "Созвездия";

  let currentUser = null;
  let allDiscussions = [];
  let repoId = null;
  let categoryId = null;
  let selectedAuthor = null;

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

  function pluralizeEntries(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return n + " запись";
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return n + " записи";
    return n + " записей";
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
    html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    html = html.replace(/\n\n/g, '</p><p>');
    html = html.replace(/\n/g, '<br>');
    return '<p>' + html + '</p>';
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
    const bar = document.getElementById("ej-auth-bar");
    const btnNew = document.getElementById("ej-btn-new");
    if (!bar) return;

    const token = getToken();
    if (!token) {
      bar.innerHTML = '<a href="/api/auth" class="ej-auth-btn">ВОЙТИ ЧЕРЕЗ GITHUB</a>';
      if (btnNew) btnNew.style.display = "none";
      return;
    }

    try {
      const res = await fetch("https://api.github.com/user", {
        headers: { "Authorization": "Bearer " + token }
      });
      if (!res.ok) throw new Error("Invalid token");
      currentUser = await res.json();
      bar.innerHTML = `
        <div class="ej-user-pill">
          <img src="${escapeHtml(currentUser.avatar_url)}" alt="" />
          <span>${escapeHtml(currentUser.login)}</span>
          <button id="ej-logout" title="Выйти">Выйти</button>
        </div>
      `;
      if (btnNew) btnNew.style.display = "inline-flex";
      document.getElementById("ej-logout").onclick = () => {
        localStorage.removeItem("ej_gh_token");
        currentUser = null;
        initAuth();
        renderView();
      };
    } catch (e) {
      localStorage.removeItem("ej_gh_token");
      currentUser = null;
      bar.innerHTML = '<a href="/api/auth" class="ej-auth-btn">ВОЙТИ ЧЕРЕЗ GITHUB</a>';
    }
  }

  async function loadDiscussions() {
    const status = document.getElementById("ej-const-status");
    try {
      const token = getToken();
      if (token) {
        const data = await ghGraphQL(`
          query($owner: String!, $repo: String!) {
            repository(owner: $owner, name: $repo) {
              id
              discussionCategories(first: 20) {
                nodes { id name }
              }
              discussions(first: 100, orderBy: {field: UPDATED_AT, direction: DESC}) {
                nodes {
                  id
                  number
                  title
                  body
                  updatedAt
                  category { name }
                  author { login avatarUrl }
                }
              }
            }
          }
        `, { owner: OWNER, repo: REPO });

        repoId = data.repository.id;
        const cat = data.repository.discussionCategories.nodes.find(c => c.name === CATEGORY_NAME);
        if (cat) categoryId = cat.id;

        allDiscussions = data.repository.discussions.nodes
          .filter(d => d.category && d.category.name === CATEGORY_NAME)
          .map(d => ({
            id: d.id,
            title: d.title,
            body: d.body,
            updatedAt: d.updatedAt,
            author: d.author ? d.author.login : "unknown",
            avatar: d.author ? d.author.avatarUrl : ""
          }));
      } else {
        const res = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/discussions?per_page=100`);
        if (!res.ok) throw new Error("Не удалось загрузить архив");
        const items = await res.json();
        allDiscussions = items
          .filter(d => d.category && d.category.name === CATEGORY_NAME)
          .map(d => ({
            id: d.node_id,
            title: d.title,
            body: d.body,
            updatedAt: d.updated_at,
            author: d.user ? d.user.login : "unknown",
            avatar: d.user ? d.user.avatar_url : ""
          }));
      }

      renderView();
    } catch (err) {
      if (status) status.textContent = "Ошибка загрузки: " + err.message;
    }
  }

  function groupByAuthor(items) {
    const map = new Map();
    items.forEach(item => {
      const key = item.author.toLowerCase();
      if (!map.has(key)) {
        map.set(key, {
          author: item.author,
          avatar: item.avatar,
          latestAt: item.updatedAt,
          posts: []
        });
      }
      const group = map.get(key);
      group.posts.push(item);
      if (new Date(item.updatedAt) > new Date(group.latestAt)) {
        group.latestAt = item.updatedAt;
      }
    });
    return Array.from(map.values()).sort((a, b) => new Date(b.latestAt) - new Date(a.latestAt));
  }

  function renderView() {
    const grid = document.getElementById("ej-const-grid");
    const status = document.getElementById("ej-const-status");
    const searchInput = document.getElementById("ej-const-search");
    const titleEl = document.getElementById("ej-page-title");
    const subEl = document.getElementById("ej-page-subtitle");
    const backWrap = document.getElementById("ej-author-back-wrap");
    const avatarWrap = document.getElementById("ej-header-avatar");
    const starWrap = document.getElementById("ej-header-star");
    const btnNew = document.getElementById("ej-btn-new");

    if (!grid) return;
    const q = (searchInput ? searchInput.value : "").toLowerCase().trim();

    if (!selectedAuthor) {
      // Режим 1: Список всех авторов (Созвездий)
      if (backWrap) backWrap.style.display = "none";
      if (avatarWrap) avatarWrap.style.display = "none";
      if (starWrap) starWrap.style.display = "block";
      if (titleEl) titleEl.textContent = "Созвездия";
      if (subEl) subEl.textContent = "ЛИЧНЫЕ ХРОНИКИ И СВИДЕТЕЛЬСТВА ЗВЁЗДНЫХ";
      if (searchInput) searchInput.placeholder = "Поиск по авторам, названиям и текстам...";
      if (btnNew && currentUser) btnNew.style.display = "inline-flex";

      const filteredPosts = allDiscussions.filter(d =>
        d.title.toLowerCase().includes(q) ||
        d.author.toLowerCase().includes(q) ||
        d.body.toLowerCase().includes(q)
      );
      const groups = groupByAuthor(filteredPosts);

      if (status) {
        status.textContent = allDiscussions.length === 0
          ? "Пока здесь тихо. Стань первым, кто зажжёт своё созвездие."
          : (groups.length === 0 ? "Ничего не найдено." : "");
      }

      grid.innerHTML = groups.map(g => {
        const dateStr = new Date(g.latestAt).toLocaleDateString("ru-RU");
        const previewTitles = g.posts.slice(0, 3).map(p => `<li>✦ ${escapeHtml(p.title)}</li>`).join("");
        const moreCount = g.posts.length > 3 ? `<div class="ej-author-more">+ ещё ${g.posts.length - 3}</div>` : "";
        return `
          <div class="ej-card ej-const-card ej-author-card" data-author="${escapeHtml(g.author)}">
            <div class="ej-card-body">
              <div class="ej-author-head">
                ${g.avatar ? `<img class="ej-author-ava" src="${escapeHtml(g.avatar)}" alt="" />` : ""}
                <div>
                  <div class="ej-card-title" style="margin-bottom:0.1rem;">${escapeHtml(g.author)}</div>
                  <div class="ej-const-meta" style="margin-bottom:0;">
                    <span>${pluralizeEntries(g.posts.length)}</span>
                    <span>•</span>
                    <span>обновлено ${dateStr}</span>
                  </div>
                </div>
              </div>
              <ul class="ej-author-list">${previewTitles}</ul>
              ${moreCount}
            </div>
            <div class="ej-card-go">→</div>
          </div>
        `;
      }).join("");

      grid.querySelectorAll(".ej-author-card").forEach(card => {
        card.onclick = () => {
          selectedAuthor = card.getAttribute("data-author");
          if (searchInput) searchInput.value = "";
          renderView();
          window.scrollTo({ top: 0, behavior: "smooth" });
        };
      });

    } else {
      // Режим 2: Личное пространство выбранного автора
      const authorPosts = allDiscussions.filter(d => d.author.toLowerCase() === selectedAuthor.toLowerCase());
      const authorAvatar = authorPosts.length > 0 ? authorPosts[0].avatar : (currentUser && currentUser.login.toLowerCase() === selectedAuthor.toLowerCase() ? currentUser.avatar_url : "");
      const isOwnSpace = currentUser && currentUser.login.toLowerCase() === selectedAuthor.toLowerCase();

      if (backWrap) backWrap.style.display = "block";
      if (starWrap) starWrap.style.display = "none";
      if (avatarWrap) {
        avatarWrap.style.display = authorAvatar ? "block" : "none";
        avatarWrap.innerHTML = authorAvatar ? `<img src="${escapeHtml(authorAvatar)}" alt="" />` : "";
      }
      if (titleEl) titleEl.textContent = selectedAuthor;
      if (subEl) subEl.textContent = "ЛИЧНОЕ СОЗВЕЗДИЕ • " + pluralizeEntries(authorPosts.length).toUpperCase();
      if (searchInput) searchInput.placeholder = "Поиск внутри созвездия " + selectedAuthor + "...";

      if (btnNew) {
        btnNew.style.display = isOwnSpace ? "inline-flex" : "none";
      }

      const filtered = authorPosts.filter(d =>
        d.title.toLowerCase().includes(q) ||
        d.body.toLowerCase().includes(q)
      );

      if (status) {
        status.textContent = filtered.length === 0
          ? "В этом созвездии пока нет записей."
          : "";
      }

      grid.innerHTML = filtered.map(d => {
        const snippet = d.body.replace(/[#>*`_\[\]]/g, "").slice(0, 150) + (d.body.length > 150 ? "..." : "");
        const dateStr = new Date(d.updatedAt).toLocaleDateString("ru-RU");
        return `
          <div class="ej-card ej-const-card" data-id="${escapeHtml(d.id)}">
            <div class="ej-card-body">
              <div class="ej-const-meta">
                <span>${dateStr}</span>
              </div>
              <div class="ej-card-title">${escapeHtml(d.title)}</div>
              <div class="ej-card-desc">${escapeHtml(snippet)}</div>
            </div>
            <div class="ej-card-go">→</div>
          </div>
        `;
      }).join("");

      grid.querySelectorAll(".ej-const-card").forEach(card => {
        card.onclick = () => {
          const item = allDiscussions.find(x => x.id === card.getAttribute("data-id"));
          if (item) openReader(item);
        };
      });
    }
  }

  function openModal(html) {
    const modal = document.getElementById("ej-modal");
    const content = document.getElementById("ej-modal-content");
    content.innerHTML = html;
    modal.style.display = "flex";
  }

  function closeModal() {
    const modal = document.getElementById("ej-modal");
    if (modal) modal.style.display = "none";
  }

  function openReader(item) {
    const isOwner = currentUser && currentUser.login.toLowerCase() === item.author.toLowerCase();
    const dateStr = new Date(item.updatedAt).toLocaleDateString("ru-RU");
    openModal(`
      <div class="ej-reader">
        <div class="ej-const-meta">
          ${item.avatar ? `<img src="${escapeHtml(item.avatar)}" alt="" />` : ""}
          <span>Автор: <strong>${escapeHtml(item.author)}</strong></span>
          <span>•</span>
          <span>Обновлено: ${dateStr}</span>
        </div>
        <h2 class="ej-reader-title">${escapeHtml(item.title)}</h2>
        ${isOwner ? `
          <div class="ej-owner-actions">
            <button id="ej-edit-btn" class="ej-action-btn">Редактировать</button>
            <button id="ej-del-btn" class="ej-action-btn ej-danger">Удалить</button>
          </div>
        ` : ""}
        <div class="ej-reader-body">${renderMarkdown(item.body)}</div>
      </div>
    `);

    if (isOwner) {
      document.getElementById("ej-edit-btn").onclick = () => openEditor(item);
      document.getElementById("ej-del-btn").onclick = async () => {
        if (!confirm("Удалить эту запись безвозвратно?")) return;
        try {
          await ghGraphQL(`mutation($id: ID!) { deleteDiscussion(input: {id: $id}) { clientMutationId } }`, { id: item.id });
          closeModal();
          await loadDiscussions();
        } catch (e) {
          alert("Ошибка удаления: " + e.message);
        }
      };
    }
  }

  function openEditor(existing = null) {
    openModal(`
      <div class="ej-editor">
        <h2 class="ej-reader-title">${existing ? "Редактировать запись" : "Новая запись в созвездие"}</h2>
        <input type="text" id="ej-ed-title" class="ej-ed-input" placeholder="Заголовок (тема, дата дневника или название)" value="${existing ? escapeHtml(existing.title) : ""}" />
        <textarea id="ej-ed-body" class="ej-ed-textarea" placeholder="Свободное пространство: воспоминания, дневники, сны, посылы, размышления... Поддерживается Markdown (**жирный**, *курсив*, ## заголовки, > цитаты, ссылки).">${existing ? escapeHtml(existing.body) : ""}</textarea>
        <div class="ej-ed-footer">
          <button id="ej-ed-save" class="ej-cta ej-cta-sm">СОХРАНИТЬ В АРХИВ</button>
          <span id="ej-ed-msg" style="font-size:0.82rem;color:#b89968;"></span>
        </div>
      </div>
    `);

    document.getElementById("ej-ed-save").onclick = async () => {
      const title = document.getElementById("ej-ed-title").value.trim();
      const body = document.getElementById("ej-ed-body").value.trim();
      const msg = document.getElementById("ej-ed-msg");

      if (!title || !body) {
        msg.textContent = "Заполни заголовок и текст.";
        return;
      }

      msg.textContent = "Запись в хроники...";
      try {
        if (existing) {
          await ghGraphQL(`
            mutation($id: ID!, $title: String!, $body: String!) {
              updateDiscussion(input: {discussionId: $id, title: $title, body: $body}) {
                discussion { id }
              }
            }
          `, { id: existing.id, title, body });
        } else {
          if (!categoryId) throw new Error("Категория 'Созвездия' не найдена в Discussions репозитория.");
          await ghGraphQL(`
            mutation($repoId: ID!, $catId: ID!, $title: String!, $body: String!) {
              createDiscussion(input: {repositoryId: $repoId, categoryId: $catId, title: $title, body: $body}) {
                discussion { id }
              }
            }
          `, { repoId, catId: categoryId, title, body });
          if (currentUser) {
            selectedAuthor = currentUser.login;
          }
        }
        closeModal();
        await loadDiscussions();
      } catch (e) {
        msg.textContent = "Ошибка: " + e.message;
      }
    };
  }

  async function boot() {
    if (!document.getElementById("ej-const-grid")) return;
    const btnNew = document.getElementById("ej-btn-new");
    const closeBtn = document.getElementById("ej-modal-close");
    const searchInput = document.getElementById("ej-const-search");
    const modal = document.getElementById("ej-modal");
    const backBtn = document.getElementById("ej-back-to-authors");

    selectedAuthor = null;
    if (btnNew) btnNew.onclick = () => openEditor(null);
    if (closeBtn) closeBtn.onclick = closeModal;
    if (modal) modal.onclick = (e) => { if (e.target === modal) closeModal(); };
    if (searchInput) searchInput.oninput = renderView;
    if (backBtn) backBtn.onclick = () => {
      selectedAuthor = null;
      if (searchInput) searchInput.value = "";
      renderView();
    };

    await initAuth();
    await loadDiscussions();
  }

  document.addEventListener("nav", boot);
  if (document.readyState !== "loading") boot();
  else document.addEventListener("DOMContentLoaded", boot);
})();
</script>