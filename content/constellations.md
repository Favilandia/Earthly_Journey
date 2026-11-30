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
<div class="ej-small-star">✦</div>
<div class="ej-title-wrap">
<span class="ej-line"></span>
<h1 class="ej-title ej-title-sm">Созвездия</h1>
<span class="ej-line"></span>
</div>
<div class="ej-subtitle">ЛИЧНЫЕ ХРОНИКИ И СВИДЕТЕЛЬСТВА ЗВЁЗДНЫХ</div>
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
        renderGrid();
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

      if (status) {
        status.textContent = allDiscussions.length === 0
          ? "Пока здесь тихо. Стань первым, кто зажжёт своё созвездие."
          : "";
      }
      renderGrid();
    } catch (err) {
      if (status) status.textContent = "Ошибка загрузки: " + err.message;
    }
  }

  function renderGrid() {
    const grid = document.getElementById("ej-const-grid");
    const searchInput = document.getElementById("ej-const-search");
    if (!grid) return;

    const q = (searchInput ? searchInput.value : "").toLowerCase().trim();
    const filtered = allDiscussions.filter(d =>
      d.title.toLowerCase().includes(q) ||
      d.author.toLowerCase().includes(q) ||
      d.body.toLowerCase().includes(q)
    );

    grid.innerHTML = filtered.map(d => {
      const snippet = d.body.replace(/[#>*`_\[\]]/g, "").slice(0, 140) + (d.body.length > 140 ? "..." : "");
      const dateStr = new Date(d.updatedAt).toLocaleDateString("ru-RU");
      return `
        <div class="ej-card ej-const-card" data-id="${escapeHtml(d.id)}">
          <div class="ej-card-body">
            <div class="ej-const-meta">
              ${d.avatar ? `<img src="${escapeHtml(d.avatar)}" alt="" />` : ""}
              <span>${escapeHtml(d.author)}</span>
              <span>•</span>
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
        <h2 class="ej-reader-title">${existing ? "Редактировать запись" : "Новое созвездие"}</h2>
        <input type="text" id="ej-ed-title" class="ej-ed-input" placeholder="Заголовок (имя, тема или название хроники)" value="${existing ? escapeHtml(existing.title) : ""}" />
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

    if (btnNew) btnNew.onclick = () => openEditor(null);
    if (closeBtn) closeBtn.onclick = closeModal;
    if (modal) modal.onclick = (e) => { if (e.target === modal) closeModal(); };
    if (searchInput) searchInput.oninput = renderGrid;

    await initAuth();
    await loadDiscussions();
  }

  document.addEventListener("nav", boot);
  if (document.readyState !== "loading") boot();
  else document.addEventListener("DOMContentLoaded", boot);
})();
</script>