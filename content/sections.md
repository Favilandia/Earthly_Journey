---
title: Разделы — Earthly Journey
unlisted: true
---

<div class="ej-hero ej-constellations-page ej-sections-dynamic">
<div class="ej-topbar">
<a href="/" class="ej-back-link">← НА ГЛАВНУЮ</a>
<div id="ej-sec-auth-bar" class="ej-auth-bar"></div>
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
<div id="ej-sec-sort-box" class="ej-sort-box" style="display:none;">
<label for="ej-sec-sort" class="ej-sort-label">Сортировка:</label>
<select id="ej-sec-sort" class="ej-const-select">
<option value="date-desc">Сначала новые</option>
<option value="date-asc">Сначала старые</option>
<option value="name-asc">По названию (А → Я)</option>
<option value="name-desc">По названию (Я → А)</option>
</select>
</div>
</div>
<div class="ej-toolbar-right">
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
  const PAGE_SIZE = 12;
  const IGNORED_BOTS = new Set(["giscus", "github-actions", "dependabot"]);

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
  let currentPage = 1;

  let undoTimer = null;
  let undoTickInterval = null;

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
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    html = html.replace(/!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/g, '<img src="$2" alt="$1" style="max-width:100%;border-radius:4px;margin:0.8rem 0;">');
    html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    html = html.replace(/\n\n/g, '</p><p>');
    html = html.replace(/\n/g, '<br>');
    return '<p>' + html + '</p>';
  }

  function parseDocBody(rawBody) {
    const match = String(rawBody || "").match(/^<!--\s*ej:sec=([^;]*);fld=([^\s>]*)\s*-->\r?\n?/);
    if (!match) return null;
    return {
      sectionId: match[1] || "",
      folderId: match[2] || "",
      cleanBody: rawBody.slice(match[0].length)
    };
  }

  function packDocBody(sectionId, folderId, cleanBody) {
    return `<!-- ej:sec=${sectionId || ""};fld=${folderId || ""} -->\n${cleanBody}`;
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
      bar.innerHTML = '<a href="/api/auth" class="ej-auth-btn">ВОЙТИ ЧЕРЕЗ GITHUB</a>';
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
      bar.innerHTML = '<a href="/api/auth" class="ej-auth-btn">ВОЙТИ ЧЕРЕЗ GITHUB</a>';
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
        await ghGraphQL(`
          mutation($id: ID!, $title: String!, $body: String!) {
            updateDiscussion(input: {discussionId: $id, title: $title, body: $body}) {
              discussion { id }
            }
          }
        `, { id: myPresenceId, title: PRESENCE_TITLE, body: nowIso });
      } else {
        const res = await ghGraphQL(`
          mutation($repoId: ID!, $catId: ID!, $title: String!, $body: String!) {
            createDiscussion(input: {repositoryId: $repoId, categoryId: $catId, title: $title, body: $body}) {
              discussion { id }
            }
          }
        `, { repoId, catId: targetCategoryId, title: PRESENCE_TITLE, body: nowIso });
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
          const data = await ghGraphQL(`
            query($owner: String!, $repo: String!, $cursor: String) {
              repository(owner: $owner, name: $repo) {
                id
                discussionCategories(first: 20) {
                  nodes { id name }
                }
                discussions(first: 100, after: $cursor, orderBy: {field: UPDATED_AT, direction: DESC}) {
                  pageInfo { hasNextPage endCursor }
                  nodes {
                    id
                    title
                    body
                    updatedAt
                    author { login avatarUrl }
                  }
                }
              }
            }
          `, { owner: OWNER, repo: REPO, cursor });

          repoId = data.repository.id;
          const cats = data.repository.discussionCategories.nodes;
          for (const pref of PREFERRED_CATEGORIES) {
            const found = cats.find(c => c.name === pref);
            if (found) { targetCategoryId = found.id; break; }
          }
          if (!targetCategoryId && cats.length > 0) targetCategoryId = cats[0].id;

          const nodes = data.repository.discussions.nodes.map(d => ({
            id: d.id,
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
        let page = 1;
        let keepFetching = true;
        while (keepFetching) {
          const res = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/discussions?per_page=100&page=${page}`);
          if (!res.ok) throw new Error("Не удалось загрузить данные");
          const items = await res.json();
          const mapped = items.map(d => ({
            id: d.node_id,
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
            title: item.title,
            body: parsedDoc.cleanBody,
            sectionId: parsedDoc.sectionId,
            folderId: parsedDoc.folderId,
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
        await ghGraphQL(`
          mutation($id: ID!, $title: String!, $body: String!) {
            updateDiscussion(input: {discussionId: $id, title: $title, body: $body}) {
              discussion { id }
            }
          }
        `, { id: schemaDiscussionId, title: SCHEMA_TITLE, body: payload });
        schema = normalized;
        isAdmin = currentUser ? isAdminLogin(currentUser.login) : false;
        return;
      } catch (e) {}
    }

    if (myOwnSchemaId) {
      await ghGraphQL(`
        mutation($id: ID!, $title: String!, $body: String!) {
          updateDiscussion(input: {discussionId: $id, title: $title, body: $body}) {
            discussion { id }
          }
        }
      `, { id: myOwnSchemaId, title: SCHEMA_TITLE, body: payload });
      schemaDiscussionId = myOwnSchemaId;
    } else {
      if (!targetCategoryId) throw new Error("Не найдена категория в GitHub Discussions.");
      const res = await ghGraphQL(`
        mutation($repoId: ID!, $catId: ID!, $title: String!, $body: String!) {
          createDiscussion(input: {repositoryId: $repoId, categoryId: $catId, title: $title, body: $body}) {
            discussion { id }
          }
        }
      `, { repoId, catId: targetCategoryId, title: SCHEMA_TITLE, body: payload });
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

  function renderPagination(totalItems) {
    const pagEl = document.getElementById("ej-sec-pagination");
    if (!pagEl) return;

    const totalPages = Math.ceil(totalItems / PAGE_SIZE);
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
    const newFolderBtn = document.getElementById("ej-sec-new-folder");
    const newDocBtn = document.getElementById("ej-sec-new-doc");
    const sortBox = document.getElementById("ej-sec-sort-box");
    const sortSelect = document.getElementById("ej-sec-sort");
    const pagEl = document.getElementById("ej-sec-pagination");

    if (!grid) return;

    const currentSection = activeSectionId
      ? schema.sections.find(s => s.id === activeSectionId && s.type !== "group")
      : null;

    if (activeSectionId && !currentSection) {
      activeSectionId = null;
      activeFolderId = null;
    }

    if (!currentSection) {
      if (backRootBtn) backRootBtn.style.display = "none";
      if (backParentBtn) backParentBtn.style.display = "none";
      if (sortBox) sortBox.style.display = "none";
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
          return `
            <div class="ej-sec-group-header ej-card-wide">
              <span>${escapeHtml(item.title)}</span>
            </div>
          `;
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
          if (link) {
            window.location.href = link;
            return;
          }
          clearUndoToast();
          activeSectionId = card.getAttribute("data-sec-id");
          activeFolderId = null;
          currentPage = 1;
          renderView();
          window.scrollTo({ top: 0, behavior: "smooth" });
        };
      });

    } else {
      const folders = currentSection.folders || [];
      const currentFolder = activeFolderId ? folders.find(f => f.id === activeFolderId) : null;
      if (activeFolderId && !currentFolder) activeFolderId = null;

      const writable = canWriteToSection(currentSection);

      if (backRootBtn) backRootBtn.style.display = "inline-flex";
      if (backParentBtn) backParentBtn.style.display = currentFolder ? "inline-flex" : "none";
      if (usersBtn) usersBtn.style.display = "none";
      if (manageBtn) {
        manageBtn.textContent = currentFolder ? "⚙ УПРАВЛЕНИЕ ПАПКОЙ" : "⚙ УПРАВЛЕНИЕ РАЗДЕЛОМ";
        manageBtn.style.display = isAdmin ? "inline-flex" : "none";
      }
      if (sortBox) sortBox.style.display = "flex";
      if (newFolderBtn) newFolderBtn.style.display = (isAdmin && !currentFolder) ? "inline-flex" : "none";
      if (newDocBtn) newDocBtn.style.display = writable ? "inline-flex" : "none";

      if (titleEl) titleEl.textContent = currentFolder ? currentFolder.title : currentSection.title;
      if (subEl) {
        const accessLabel = currentSection.publicWrite ? "ПУБЛИЧНЫЙ РАЗДЕЛ" : "ТОЛЬКО ЧТЕНИЕ";
        subEl.textContent = currentFolder
          ? `${currentSection.title.toUpperCase()} • ПАПКА${currentFolder.desc ? " • " + currentFolder.desc.toUpperCase() : ""}`
          : `${accessLabel}${currentSection.desc ? " • " + currentSection.desc.toUpperCase() : ""}`;
      }

      const sortMode = sortSelect ? sortSelect.value : "date-desc";
      const sectionDocs = allDocs.filter(d =>
        d.sectionId === currentSection.id &&
        (currentFolder ? d.folderId === currentFolder.id : !d.folderId)
      );
      const sortedDocs = sortItems(sectionDocs, sortMode);

      const rawFolders = currentFolder ? [] : folders;
      const visibleFolders = sortItems(rawFolders, sortMode);
      const totalItems = visibleFolders.length + sortedDocs.length;

      if (status) {
        status.textContent = totalItems === 0 ? "Здесь пока пусто." : "";
      }

      renderPagination(sortedDocs.length);
      const start = (currentPage - 1) * PAGE_SIZE;
      const pageDocs = sortedDocs.slice(start, start + PAGE_SIZE);

      const foldersHtml = visibleFolders.map(fld => {
        const cnt = allDocs.filter(d => d.sectionId === currentSection.id && d.folderId === fld.id).length;
        const metaText = fld.link ? "Переход в раздел" : `Записей: ${cnt}`;
        return `
          <div class="ej-card ej-const-card ej-folder-card" data-folder-id="${escapeHtml(fld.id)}" data-folder-link="${escapeHtml(fld.link || "")}">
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
        const snippet = d.body.replace(/[#>*`_\[\]]/g, "").slice(0, 150) + (d.body.length > 150 ? "..." : "");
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
              <div class="ej-card-desc">${escapeHtml(snippet)}</div>
            </div>
            <div class="ej-card-go">→</div>
          </div>
        `;
      }).join("");

      grid.innerHTML = foldersHtml + docsHtml;

      grid.querySelectorAll(".ej-folder-card").forEach(card => {
        card.onclick = () => {
          const fldLink = card.getAttribute("data-folder-link");
          if (fldLink) {
            window.location.href = fldLink;
            return;
          }
          clearUndoToast();
          activeFolderId = card.getAttribute("data-folder-id");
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
    clearUndoToast();
    const modal = document.getElementById("ej-sec-modal");
    if (modal) modal.style.display = "none";
  }

  // === МОДАЛЬНОЕ ОКНО: УЧАСТНИКИ, ОНЛАЙН, ПЕРЕИМЕНОВАНИЕ И РОЛИ ===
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
          ? `<button class="ej-action-btn ${adminFlag ? "ej-danger" : ""}" data-toggle-admin="${escapeHtml(u.login)}">
              ${adminFlag ? "Снять админа" : "Сделать админом"}
            </button>`
          : "";

        return `
          <div class="ej-user-row">
            <div class="ej-user-row-left">
              ${u.avatar
                ? `<img class="ej-user-row-ava" src="${escapeHtml(u.avatar)}" alt="" />`
                : `<div class="ej-user-row-ava ej-ava-placeholder">✦</div>`}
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
          ${isAdmin ? `
            <div style="display:flex;gap:0.6rem;margin-bottom:1.1rem;">
              <input type="text" id="ej-add-admin-input" class="ej-ed-input" style="margin-bottom:0;" placeholder="GitHub-логин для выдачи прав администратора..." />
              <button id="ej-add-admin-btn" class="ej-cta ej-cta-sm">НАЗНАЧИТЬ</button>
            </div>
          ` : ""}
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
            if (isOwnerLogin(login)) {
              renderUsersList("Владелец уже обладает всеми правами.");
              return;
            }
            if (isAdminLogin(login)) {
              renderUsersList("Этот пользователь уже администратор.");
              return;
            }
            renderUsersList("Назначение прав...");
            try {
              await applySchemaMutation(
                s => { s.admins = [...(s.admins || []), login]; },
                `Назначен администратор: ${login}`,
                () => renderUsersList("Назначение отменено.")
              );
              upsertUserRecord(login, "", null, false);
              renderUsersList(`Пользователь ${login} назначен администратором.`);
            } catch (e) {
              renderUsersList("Ошибка: " + e.message);
            }
          };
        }

        document.querySelectorAll("[data-rename-user]").forEach(btn => {
          btn.onclick = async () => {
            const targetLogin = btn.getAttribute("data-rename-user");
            const currentCustom = getUserDisplayName(targetLogin);
            const newName = prompt(
              `Новое имя для ${targetLogin} (оставь пустым, чтобы вернуть логин):`,
              currentCustom !== targetLogin ? currentCustom : ""
            );
            if (newName === null) return;
            renderUsersList("Сохранение имени...");
            try {
              await applySchemaMutation(
                s => {
                  if (!s.userNames) s.userNames = {};
                  if (newName.trim()) s.userNames[targetLogin.toLowerCase()] = newName.trim();
                  else delete s.userNames[targetLogin.toLowerCase()];
                },
                `Имя для ${targetLogin} обновлено`,
                () => renderUsersList("Изменение имени отменено.")
              );
              if (currentUser && currentUser.login.toLowerCase() === targetLogin.toLowerCase()) {
                const pillName = document.querySelector("#ej-sec-auth-bar .ej-user-pill span");
                if (pillName) pillName.textContent = getUserDisplayName(targetLogin);
              }
              renderUsersList(`Имя для ${targetLogin} обновлено.`);
            } catch (e) {
              renderUsersList("Ошибка: " + e.message);
            }
          };
        });

        document.querySelectorAll("[data-toggle-admin]").forEach(btn => {
          btn.onclick = async () => {
            const targetLogin = btn.getAttribute("data-toggle-admin");
            const currentlyAdmin = isAdminLogin(targetLogin);
            renderUsersList("Обновление прав...");
            try {
              await applySchemaMutation(
                s => {
                  const list = s.admins || [];
                  if (currentlyAdmin) {
                    s.admins = list.filter(a => String(a).toLowerCase() !== targetLogin.toLowerCase());
                  } else {
                    s.admins = [...list, targetLogin];
                  }
                },
                currentlyAdmin ? `Права сняты: ${targetLogin}` : `Назначен админ: ${targetLogin}`,
                () => renderUsersList("Изменение прав отменено.")
              );
              renderUsersList(currentlyAdmin
                ? `Права администратора сняты с ${targetLogin}.`
                : `${targetLogin} назначен администратором.`);
            } catch (e) {
              renderUsersList("Ошибка: " + e.message);
            }
          };
        });
      }
    }

    renderUsersList();
  }

  // === МОДАЛЬНОЕ ОКНО: УПРАВЛЕНИЕ ГЛАВНЫМИ РАЗДЕЛАМИ (МГНОВЕННОЕ СОХРАНЕНИЕ) ===
  function openManageSectionsModal() {
    if (!isAdmin) return;

    function renderList(statusMsg = "") {
      const sectionsList = schema.sections || [];
      const listHtml = sectionsList.map((item, idx) => {
        if (item.type === "group") {
          return `
            <div class="ej-mgr-item ej-mgr-group">
              <div class="ej-mgr-info">
                <strong>Заголовок группы: ${escapeHtml(item.title)}</strong>
              </div>
              <div class="ej-mgr-btns">
                <button class="ej-action-btn" data-act="up" data-idx="${idx}" ${idx === 0 ? "disabled" : ""}>↑</button>
                <button class="ej-action-btn" data-act="down" data-idx="${idx}" ${idx === sectionsList.length - 1 ? "disabled" : ""}>↓</button>
                <button class="ej-action-btn" data-act="edit" data-idx="${idx}">✎</button>
                <button class="ej-action-btn ej-danger" data-act="del" data-idx="${idx}">✕</button>
              </div>
            </div>
          `;
        }
        const docCount = allDocs.filter(d => d.sectionId === item.id).length;
        const folderCount = (item.folders || []).length;
        const statsText = item.link
          ? `Ссылка: ${escapeHtml(item.link)}`
          : `Папок: ${folderCount} • Записей: ${docCount}`;

        return `
          <div class="ej-mgr-item">
            <div class="ej-mgr-info">
              <div><strong>${escapeHtml(item.title)}</strong></div>
              <div style="font-size:0.78rem;color:#9b9890;">
                ${Number(item.span) === 2 ? "На всю ширину" : "1 колонка"} •
                ${item.publicWrite ? "Публичное редактирование" : "Только чтение"} •
                ${statsText}
              </div>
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
            await applySchemaMutation(
              s => { s.sections.push(newItem); },
              `Добавлен раздел «${newItem.title}»`,
              () => renderList("Добавление отменено.")
            );
            renderList();
          } catch (e) {
            renderList("Ошибка: " + e.message);
          }
        }, () => renderList());
      };

      document.getElementById("ej-mgr-add-grp").onclick = async () => {
        const grpTitle = prompt("Название группы разделов:");
        if (!grpTitle || !grpTitle.trim()) return;
        renderList("Сохранение группы...");
        try {
          await applySchemaMutation(
            s => { s.sections.push({ id: genId("grp"), type: "group", title: grpTitle.trim() }); },
            `Добавлена группа «${grpTitle.trim()}»`,
            () => renderList("Добавление отменено.")
          );
          renderList();
        } catch (e) {
          renderList("Ошибка: " + e.message);
        }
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
              await applySchemaMutation(
                s => { [s.sections[idx - 1], s.sections[idx]] = [s.sections[idx], s.sections[idx - 1]]; },
                "Порядок разделов изменён",
                () => renderList("Перемещение отменено.")
              );
              renderList();
            } catch (e) {
              renderList("Ошибка: " + e.message);
            }
          } else if (act === "down" && idx < (schema.sections || []).length - 1) {
            renderList("Перемещение...");
            try {
              await applySchemaMutation(
                s => { [s.sections[idx + 1], s.sections[idx]] = [s.sections[idx], s.sections[idx + 1]]; },
                "Порядок разделов изменён",
                () => renderList("Перемещение отменено.")
              );
              renderList();
            } catch (e) {
              renderList("Ошибка: " + e.message);
            }
          } else if (act === "del") {
            renderList("Удаление...");
            try {
              await applySchemaMutation(
                s => { s.sections.splice(idx, 1); },
                `Удалён элемент «${target.title}»`,
                () => renderList("Удаление отменено.")
              );
              renderList();
            } catch (e) {
              renderList("Ошибка: " + e.message);
            }
          } else if (act === "edit") {
            if (target.type === "group") {
              const nextTitle = prompt("Новое название группы:", target.title);
              if (!nextTitle || !nextTitle.trim()) return;
              renderList("Сохранение...");
              try {
                await applySchemaMutation(
                  s => { s.sections[idx].title = nextTitle.trim(); },
                  `Группа переименована в «${nextTitle.trim()}»`,
                  () => renderList("Переименование отменено.")
                );
                renderList();
              } catch (e) {
                renderList("Ошибка: " + e.message);
              }
            } else {
              openSectionForm(target, async (updated) => {
                renderList("Сохранение...");
                try {
                  await applySchemaMutation(
                    s => { s.sections[idx] = updated; },
                    `Раздел «${updated.title}» обновлён`,
                    () => renderList("Изменения отменены.")
                  );
                  renderList();
                } catch (e) {
                  renderList("Ошибка: " + e.message);
                }
              }, () => renderList());
            }
          }
        };
      });
    }

    renderList();
  }

  // === МОДАЛЬНОЕ ОКНО: УПРАВЛЕНИЕ РАЗДЕЛОМ (МГНОВЕННОЕ СОХРАНЕНИЕ) ===
  function openManageSectionModal(sectionId) {
    if (!isAdmin || !sectionId) return;

    function renderSectionManager(statusMsg = "") {
      const section = (schema.sections || []).find(s => s.id === sectionId);
      if (!section) {
        closeModal();
        return;
      }
      const folders = section.folders || [];
      const rootDocs = sortItems(
        allDocs.filter(d => d.sectionId === section.id && !d.folderId),
        "date-desc"
      );
      const totalSectionDocs = allDocs.filter(d => d.sectionId === section.id).length;

      const foldersHtml = folders.map((fld, idx) => {
        const cnt = allDocs.filter(d => d.sectionId === section.id && d.folderId === fld.id).length;
        const subText = fld.link
          ? `Ссылка: ${escapeHtml(fld.link)}`
          : `Записей: ${cnt}${fld.desc ? " • " + escapeHtml(fld.desc) : ""}`;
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
              <button class="ej-action-btn" data-dact="edit" data-doc-id="${escapeHtml(doc.id)}" title="Редактировать запись">✎</button>
              <button class="ej-action-btn ej-danger" data-dact="del" data-doc-id="${escapeHtml(doc.id)}" title="Удалить запись">✕</button>
            </div>
          </div>
        `;
      }).join("");

      openModal(`
        <div class="ej-editor">
          <h2 class="ej-reader-title">Управление разделом: ${escapeHtml(section.title)}</h2>
          <div style="font-size:0.82rem;color:#9b9890;margin-bottom:1rem;">
            Папок: ${folders.length} • Всего записей в разделе: ${totalSectionDocs} •
            ${section.publicWrite ? "Публичное редактирование" : "Только чтение"}
          </div>
          <div style="display:flex;gap:0.7rem;margin-bottom:1rem;flex-wrap:wrap;">
            <button id="ej-fmgr-add" class="ej-action-btn">+ Добавить папку</button>
            <button id="ej-fmgr-add-doc" class="ej-action-btn">+ Создать запись</button>
            <button id="ej-fmgr-settings" class="ej-action-btn">✎ Настроить раздел</button>
          </div>
          <div id="ej-fmgr-msg" style="font-size:0.82rem;color:#b89968;margin-bottom:0.8rem;">${escapeHtml(statusMsg)}</div>
          <div style="font-size:0.78rem;letter-spacing:0.12em;text-transform:uppercase;color:#d4af6a;margin:0.8rem 0 0.5rem 0;">Папки раздела</div>
          <div class="ej-mgr-list">${foldersHtml || "<p style='color:#9b9890;font-size:0.84rem;'>Папок пока нет.</p>"}</div>
          <div style="font-size:0.78rem;letter-spacing:0.12em;text-transform:uppercase;color:#d4af6a;margin:1.2rem 0 0.5rem 0;">Записи в корне раздела (${rootDocs.length})</div>
          <div class="ej-mgr-list">${docsHtml || "<p style='color:#9b9890;font-size:0.84rem;'>Записей в корне раздела нет.</p>"}</div>
        </div>
      `);

      document.getElementById("ej-fmgr-add").onclick = () => {
        openFolderForm(null, async (newFld) => {
          renderSectionManager("Создание папки...");
          try {
            await applySchemaMutation(
              s => {
                const sec = s.sections.find(x => x.id === sectionId);
                if (sec) {
                  if (!sec.folders) sec.folders = [];
                  sec.folders.push(newFld);
                }
              },
              `Создана папка «${newFld.title}»`,
              () => renderSectionManager("Создание папки отменено.")
            );
            renderSectionManager();
          } catch (e) {
            renderSectionManager("Ошибка: " + e.message);
          }
        }, () => renderSectionManager());
      };

      document.getElementById("ej-fmgr-add-doc").onclick = () => {
        openDocEditor(null, () => renderSectionManager());
      };

      document.getElementById("ej-fmgr-settings").onclick = () => {
        openSectionForm(section, async (updated) => {
          renderSectionManager("Сохранение настроек...");
          try {
            await applySchemaMutation(
              s => {
                const idx = s.sections.findIndex(x => x.id === sectionId);
                if (idx !== -1) s.sections[idx] = updated;
              },
              `Настройки раздела «${updated.title}» обновлены`,
              () => renderSectionManager("Изменения отменены.")
            );
            renderSectionManager();
          } catch (e) {
            renderSectionManager("Ошибка: " + e.message);
          }
        }, () => renderSectionManager());
      };

      document.querySelectorAll("[data-fact]").forEach(btn => {
        btn.onclick = async () => {
          const idx = Number(btn.getAttribute("data-idx"));
          const act = btn.getAttribute("data-fact");
          const targetFld = folders[idx];
          if (!targetFld) return;

          if (act === "del") {
            renderSectionManager("Удаление папки...");
            try {
              await applySchemaMutation(
                s => {
                  const sec = s.sections.find(x => x.id === sectionId);
                  if (sec && sec.folders) sec.folders.splice(idx, 1);
                },
                `Удалена папка «${targetFld.title}»`,
                () => renderSectionManager("Удаление папки отменено.")
              );
              renderSectionManager();
            } catch (e) {
              renderSectionManager("Ошибка: " + e.message);
            }
          } else if (act === "edit") {
            openFolderForm(
              targetFld,
              async (updatedFld) => {
                renderSectionManager("Сохранение папки...");
                try {
                  await applySchemaMutation(
                    s => {
                      const sec = s.sections.find(x => x.id === sectionId);
                      if (sec && sec.folders) sec.folders[idx] = updatedFld;
                    },
                    `Папка «${updatedFld.title}» обновлена`,
                    () => renderSectionManager("Изменения отменены.")
                  );
                  renderSectionManager();
                } catch (e) {
                  renderSectionManager("Ошибка: " + e.message);
                }
              },
              () => renderSectionManager(),
              async () => {
                renderSectionManager("Удаление папки...");
                try {
                  await applySchemaMutation(
                    s => {
                      const sec = s.sections.find(x => x.id === sectionId);
                      if (sec && sec.folders) sec.folders.splice(idx, 1);
                    },
                    `Удалена папка «${targetFld.title}»`,
                    () => renderSectionManager("Удаление папки отменено.")
                  );
                  renderSectionManager();
                } catch (e) {
                  renderSectionManager("Ошибка: " + e.message);
                }
              }
            );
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
            } catch (e) {
              renderSectionManager("Ошибка: " + e.message);
            }
          }
        };
      });
    }

    renderSectionManager();
  }

  // === МОДАЛЬНОЕ ОКНО: УПРАВЛЕНИЕ ПАПКОЙ (МГНОВЕННОЕ СОХРАНЕНИЕ) ===
  function openManageSingleFolderModal(sectionId, folderId) {
    if (!isAdmin || !sectionId || !folderId) return;

    function renderFolderView(statusMsg = "") {
      const section = (schema.sections || []).find(s => s.id === sectionId);
      const folder = section && (section.folders || []).find(f => f.id === folderId);
      if (!section || !folder) {
        closeModal();
        return;
      }

      const folderDocs = sortItems(
        allDocs.filter(d => d.sectionId === section.id && d.folderId === folder.id),
        "date-desc"
      );

      const docsHtml = folderDocs.map(doc => {
        const dateStr = new Date(doc.updatedAt).toLocaleDateString("ru-RU");
        return `
          <div class="ej-mgr-item">
            <div class="ej-mgr-info">
              <div><strong>${escapeHtml(doc.title)}</strong></div>
              <div style="font-size:0.78rem;color:#9b9890;">${escapeHtml(getUserDisplayName(doc.author))} • ${dateStr}</div>
            </div>
            <div class="ej-mgr-btns">
              <button class="ej-action-btn" data-fdact="edit" data-doc-id="${escapeHtml(doc.id)}" title="Редактировать запись">✎</button>
              <button class="ej-action-btn ej-danger" data-fdact="del" data-doc-id="${escapeHtml(doc.id)}" title="Удалить запись">✕</button>
            </div>
          </div>
        `;
      }).join("");

      openModal(`
        <div class="ej-editor">
          <h2 class="ej-reader-title">Управление папкой: ${escapeHtml(folder.title)}</h2>
          <div style="font-size:0.82rem;color:#9b9890;margin-bottom:1rem;">
            Записей в папке: ${folderDocs.length}${folder.link ? " • Ссылка: " + escapeHtml(folder.link) : ""}
          </div>
          <div style="display:flex;gap:0.7rem;margin-bottom:1rem;flex-wrap:wrap;">
            <button id="ej-sfmgr-add-doc" class="ej-action-btn">+ Создать запись</button>
            <button id="ej-sfmgr-settings" class="ej-action-btn">✎ Настроить папку</button>
          </div>
          <div id="ej-sfmgr-msg" style="font-size:0.82rem;color:#b89968;margin-bottom:0.8rem;">${escapeHtml(statusMsg)}</div>
          <div style="font-size:0.78rem;letter-spacing:0.12em;text-transform:uppercase;color:#d4af6a;margin:0.8rem 0 0.5rem 0;">Записи в папке</div>
          <div class="ej-mgr-list">${docsHtml || "<p style='color:#9b9890;font-size:0.84rem;'>В этой папке пока нет записей.</p>"}</div>
        </div>
      `);

      document.getElementById("ej-sfmgr-add-doc").onclick = () => {
        openDocEditor(null, () => renderFolderView());
      };

      document.getElementById("ej-sfmgr-settings").onclick = () => {
        openFolderForm(
          folder,
          async (updatedFld) => {
            renderFolderView("Сохранение...");
            try {
              await applySchemaMutation(
                s => {
                  const sec = s.sections.find(x => x.id === sectionId);
                  if (sec && sec.folders) {
                    const idx = sec.folders.findIndex(f => f.id === folderId);
                    if (idx !== -1) sec.folders[idx] = updatedFld;
                  }
                },
                `Папка «${updatedFld.title}» обновлена`,
                () => renderFolderView("Изменения отменены.")
              );
              renderFolderView();
            } catch (e) {
              renderFolderView("Ошибка: " + e.message);
            }
          },
          () => renderFolderView(),
          async () => {
            const deletedTitle = folder.title;
            renderFolderView("Удаление папки...");
            try {
              const prevSnapshot = JSON.parse(JSON.stringify(schema));
              const nextSchema = JSON.parse(JSON.stringify(schema));
              const sec = nextSchema.sections.find(x => x.id === sectionId);
              if (sec && sec.folders) {
                sec.folders = sec.folders.filter(f => f.id !== folderId);
              }
              await saveSchema(nextSchema);
              activeFolderId = null;
              const modal = document.getElementById("ej-sec-modal");
              if (modal) modal.style.display = "none";
              renderView();
              showUndoToast(`Удалена папка «${deletedTitle}»`, prevSnapshot);
            } catch (e) {
              renderFolderView("Ошибка: " + e.message);
            }
          }
        );
      };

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
            } catch (e) {
              renderFolderView("Ошибка: " + e.message);
            }
          }
        };
      });
    }

    renderFolderView();
  }

  function openSectionForm(existing, onDone, onCancel) {
    const item = existing || {
      id: genId("sec"),
      type: "section",
      title: "",
      desc: "",
      span: 1,
      publicWrite: false,
      link: "",
      folders: []
    };

    const statsLine = existing
      ? `<div style="font-size:0.82rem;color:#9b9890;margin-bottom:1rem;">
          Статистика: папок — ${(existing.folders || []).length}, записей — ${allDocs.filter(d => d.sectionId === existing.id).length}
        </div>`
      : "";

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

    if (onCancel) {
      document.getElementById("ej-sf-cancel").onclick = onCancel;
    }

    document.getElementById("ej-sf-ok").onclick = () => {
      const title = document.getElementById("ej-sf-title").value.trim();
      if (!title) {
        alert("Укажи название раздела.");
        return;
      }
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

  // === ФОРМА СОЗДАНИЯ / НАСТРОЙКИ ПАПКИ ===
  function openFolderForm(existing, onDone, onCancel, onDelete = null) {
    const fld = existing || {
      id: genId("fld"),
      title: "",
      desc: "",
      link: "",
      createdAt: new Date().toISOString()
    };

    openModal(`
      <div class="ej-editor">
        <h2 class="ej-reader-title">${existing ? "Настроить папку" : "Новая папка"}</h2>
        <input type="text" id="ej-fld-title" class="ej-ed-input" placeholder="Название папки" value="${escapeHtml(fld.title)}" />
        <input type="text" id="ej-fld-desc" class="ej-ed-input" placeholder="Описание (необязательно)" value="${escapeHtml(fld.desc || "")}" />
        <input type="text" id="ej-fld-link" class="ej-ed-input" placeholder="Ссылка на функционал (оставь пустым для обычной папки, например /constellations)" value="${escapeHtml(fld.link || "")}" />
        <div class="ej-ed-footer" style="flex-wrap:wrap;">
          <button id="ej-fld-ok" class="ej-cta ej-cta-sm">СОХРАНИТЬ</button>
          ${onCancel ? `<button id="ej-fld-cancel" class="ej-action-btn">Отмена</button>` : ""}
          ${onDelete ? `<button id="ej-fld-del" class="ej-action-btn ej-danger">Удалить папку</button>` : ""}
          <span id="ej-fld-msg" style="font-size:0.82rem;color:#b89968;"></span>
        </div>
      </div>
    `);

    if (onCancel) {
      document.getElementById("ej-fld-cancel").onclick = onCancel;
    }
    if (onDelete) {
      document.getElementById("ej-fld-del").onclick = onDelete;
    }

    document.getElementById("ej-fld-ok").onclick = async () => {
      const title = document.getElementById("ej-fld-title").value.trim();
      if (!title) {
        alert("Введи название папки.");
        return;
      }
      const updatedFld = {
        ...fld,
        title,
        desc: document.getElementById("ej-fld-desc").value.trim(),
        link: document.getElementById("ej-fld-link").value.trim()
      };
      await onDone(updatedFld);
    };
  }

  // === ЧТЕНИЕ И РЕДАКТИРОВАНИЕ ДОКУМЕНТОВ (С ПЕРЕНОСОМ) ===
  function openReader(doc, section) {
    const canModify = isAdmin || (currentUser && section.publicWrite && currentUser.login.toLowerCase() === doc.author.toLowerCase());
    const dateStr = new Date(doc.updatedAt).toLocaleDateString("ru-RU");

    openModal(`
      <div class="ej-reader">
        <div class="ej-const-meta">
          ${doc.avatar ? `<img src="${escapeHtml(doc.avatar)}" alt="" />` : ""}
          <span>Автор: <strong>${escapeHtml(getUserDisplayName(doc.author))}</strong></span>
          <span>•</span>
          <span>Обновлено: ${dateStr}</span>
        </div>
        <h2 class="ej-reader-title">${escapeHtml(doc.title)}</h2>
        ${canModify ? `
          <div class="ej-owner-actions">
            <button id="ej-sec-doc-edit" class="ej-action-btn">Редактировать / Перенести</button>
            <button id="ej-sec-doc-del" class="ej-action-btn ej-danger">Удалить</button>
          </div>
        ` : ""}
        <div class="ej-reader-body">${renderMarkdown(doc.body)}</div>
      </div>
    `);

    if (canModify) {
      document.getElementById("ej-sec-doc-edit").onclick = () => openDocEditor(doc);
      document.getElementById("ej-sec-doc-del").onclick = async () => {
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

  function openDocEditor(existing = null, onAfterSave = null) {
    const initialSecId = existing ? existing.sectionId : activeSectionId;
    const initialFldId = existing ? (existing.folderId || "") : (activeFolderId || "");

    const availableSections = (schema.sections || []).filter(s =>
      s.type !== "group" &&
      !s.link &&
      (isAdmin || s.publicWrite || s.id === initialSecId)
    );

    const secOptionsHtml = availableSections.map(s =>
      `<option value="${escapeHtml(s.id)}" ${s.id === initialSecId ? "selected" : ""}>${escapeHtml(s.title)}</option>`
    ).join("");

    openModal(`
      <div class="ej-editor">
        <h2 class="ej-reader-title">${existing ? "Редактировать запись" : "Новая запись"}</h2>
        <input type="text" id="ej-sdoc-title" class="ej-ed-input" placeholder="Заголовок записи" value="${existing ? escapeHtml(existing.title) : ""}" />
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.8rem;margin-bottom:0.9rem;">
          <div>
            <label class="ej-sort-label" style="display:block;margin-bottom:0.35rem;">Раздел</label>
            <select id="ej-sdoc-sec" class="ej-const-select" style="width:100%;">${secOptionsHtml}</select>
          </div>
          <div>
            <label class="ej-sort-label" style="display:block;margin-bottom:0.35rem;">Папка</label>
            <select id="ej-sdoc-fld" class="ej-const-select" style="width:100%;"></select>
          </div>
        </div>
        <textarea id="ej-sdoc-body" class="ej-ed-textarea" placeholder="Текст документа... Поддерживается Markdown (**жирный**, *курсив*, ## заголовки, > цитаты, ссылки).">${existing ? escapeHtml(existing.body) : ""}</textarea>
        <div class="ej-ed-footer">
          <button id="ej-sdoc-save" class="ej-cta ej-cta-sm">СОХРАНИТЬ</button>
          ${onAfterSave ? `<button id="ej-sdoc-cancel" class="ej-action-btn">Отмена</button>` : ""}
          <span id="ej-sdoc-msg" style="font-size:0.82rem;color:#b89968;"></span>
        </div>
      </div>
    `);

    const secSelect = document.getElementById("ej-sdoc-sec");
    const fldSelect = document.getElementById("ej-sdoc-fld");

    function populateFolderSelect(targetSecId, selectedFldId = "") {
      const sec = (schema.sections || []).find(s => s.id === targetSecId);
      const folders = (sec && sec.folders) ? sec.folders.filter(f => !f.link) : [];
      fldSelect.innerHTML =
        `<option value="">Корень раздела (без папки)</option>` +
        folders.map(f =>
          `<option value="${escapeHtml(f.id)}" ${f.id === selectedFldId ? "selected" : ""}>❖ ${escapeHtml(f.title)}</option>`
        ).join("");
    }

    populateFolderSelect(secSelect.value, initialFldId);
    secSelect.onchange = () => populateFolderSelect(secSelect.value, "");

    if (onAfterSave) {
      document.getElementById("ej-sdoc-cancel").onclick = onAfterSave;
    }

    document.getElementById("ej-sdoc-save").onclick = async () => {
      const title = document.getElementById("ej-sdoc-title").value.trim();
      const rawText = document.getElementById("ej-sdoc-body").value.trim();
      const msg = document.getElementById("ej-sdoc-msg");

      if (!title || !rawText) {
        msg.textContent = "Заполни заголовок и текст.";
        return;
      }
      if (title === SCHEMA_TITLE || title === PRESENCE_TITLE || title === META_TITLE) {
        msg.textContent = "Этот заголовок зарезервирован.";
        return;
      }

      msg.textContent = "Сохранение...";
      try {
        const secId = secSelect.value || initialSecId;
        const fldId = fldSelect.value || "";
        const packedBody = packDocBody(secId, fldId, rawText);

        if (existing) {
          await ghGraphQL(`
            mutation($id: ID!, $title: String!, $body: String!) {
              updateDiscussion(input: {discussionId: $id, title: $title, body: $body}) {
                discussion { id }
              }
            }
          `, { id: existing.id, title, body: packedBody });
        } else {
          if (!targetCategoryId) throw new Error("Не найдена категория в GitHub Discussions.");
          await ghGraphQL(`
            mutation($repoId: ID!, $catId: ID!, $title: String!, $body: String!) {
              createDiscussion(input: {repositoryId: $repoId, categoryId: $catId, title: $title, body: $body}) {
                discussion { id }
              }
            }
          `, { repoId, catId: targetCategoryId, title, body: packedBody });
        }
        closeModal();
        currentPage = 1;
        await loadAllData();
        if (onAfterSave) onAfterSave();
      } catch (e) {
        msg.textContent = "Ошибка: " + e.message;
      }
    };
  }

  async function boot() {
    if (!document.getElementById("ej-sec-grid")) return;

    activeSectionId = null;
    activeFolderId = null;
    currentPage = 1;
    clearUndoToast();
    if (presenceTimer) clearInterval(presenceTimer);

    document.getElementById("ej-sec-back-root").onclick = () => {
      clearUndoToast();
      activeSectionId = null;
      activeFolderId = null;
      currentPage = 1;
      renderView();
    };
    document.getElementById("ej-sec-back-parent").onclick = () => {
      clearUndoToast();
      activeFolderId = null;
      currentPage = 1;
      renderView();
    };
    document.getElementById("ej-sec-users-btn").onclick = openUsersModal;
    document.getElementById("ej-sec-manage-btn").onclick = () => {
      if (!activeSectionId) {
        openManageSectionsModal();
      } else if (activeFolderId) {
        openManageSingleFolderModal(activeSectionId, activeFolderId);
      } else {
        openManageSectionModal(activeSectionId);
      }
    };
    document.getElementById("ej-sec-new-folder").onclick = () => {
      const secId = activeSectionId;
      if (!secId) return;
      openFolderForm(null, async (newFld) => {
        const msg = document.getElementById("ej-fld-msg");
        if (msg) msg.textContent = "Создание папки...";
        try {
          await applySchemaMutation(
            s => {
              const targetSec = s.sections.find(x => x.id === secId);
              if (targetSec) {
                if (!targetSec.folders) targetSec.folders = [];
                targetSec.folders.push(newFld);
              }
            },
            `Создана папка «${newFld.title}»`
          );
          const modal = document.getElementById("ej-sec-modal");
          if (modal) modal.style.display = "none";
        } catch (e) {
          if (msg) msg.textContent = "Ошибка: " + e.message;
        }
      }, closeModal);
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