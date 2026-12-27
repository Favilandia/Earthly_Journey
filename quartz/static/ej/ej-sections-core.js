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
    lockedAdmins: [],
    lockedDocs: [],
    banned: [],
    userNames: {},
    sections: [
      {
        id: "sec_constellations",
        type: "section",
        title: "Созвездия",
        desc: "Личные пространства, дневники, сны и свидетельства Звёздных.",
        link: "/constellations",
        folders: []
      }
    ]
  };

  const state = {
    OWNER,
    REPO,
    PREFERRED_CATEGORIES,
    SCHEMA_TITLE,
    PRESENCE_TITLE,
    META_TITLE,
    MAX_DOC_CHARS,
    IGNORED_BOTS,
    READER_FONTS,
    READER_THEMES,
    DEFAULT_SCHEMA,
    currentUser: null,
    isAdmin: false,
    repoId: null,
    targetCategoryId: null,
    schemaDiscussionId: null,
    myOwnSchemaId: null,
    schema: JSON.parse(JSON.stringify(DEFAULT_SCHEMA)),
    allDocs: [],
    constellationsDocs: [],
    usersDirectory: new Map(),
    myPresenceId: null,
    presenceTimer: null,
    activeSectionId: null,
    activeFolderId: null,
    activeSubfolderId: null,
    activeConstellations: false,
    activeConstAuthor: null,
    searchQuery: "",
    activeTag: "",
    currentPage: 1,
    undoTimer: null,
    undoTickInterval: null,
    ejImportAbortController: null,
    renderView: () => {},
    openModal: () => {},
    closeModal: () => {},
    openDocEditor: () => {},
    openBulkImportModal: () => {},
    openBulkDeleteModal: () => {}
  };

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
    return (state.schema.admins || []).some(a => String(a).toLowerCase() === lower);
  }
  function isLockedAdminLogin(login) {
    if (!login) return false;
    if (isOwnerLogin(login)) return true;
    const lower = String(login).toLowerCase();
    return (state.schema.lockedAdmins || []).some(a => String(a).toLowerCase() === lower);
  }
  function isBannedLogin(login) {
    if (!login || isOwnerLogin(login)) return false;
    const lower = String(login).toLowerCase();
    return (state.schema.banned || []).some(b => String(b).toLowerCase() === lower);
  }
  function isRealOwnerLogin() {
    return Boolean(state.currentUser && isOwnerLogin(state.currentUser.login));
  }
  function getViewRole() {
    if (isRealOwnerLogin()) {
      const saved = localStorage.getItem("ej_owner_view_mode");
      if (["owner", "admin", "user", "guest"].includes(saved)) return saved;
      return "owner";
    }
    if (!state.currentUser) return "guest";
    if (isAdminLogin(state.currentUser.login)) return "admin";
    return "user";
  }
  function setViewRole(mode) {
    if (!isRealOwnerLogin()) return;
    const valid = ["owner", "admin", "user", "guest"].includes(mode) ? mode : "owner";
    localStorage.setItem("ej_owner_view_mode", valid);
    state.renderView();
  }
  function getEffectiveUser() {
    if (getViewRole() === "guest") return null;
    return state.currentUser;
  }
  function isEffectiveOwner() {
    return getViewRole() === "owner";
  }
  function isEffectiveAdmin() {
    const r = getViewRole();
    return r === "owner" || r === "admin";
  }
  function canCreateInFolder() {
    const u = getEffectiveUser();
    if (!u) return false;
    if (isEffectiveAdmin()) return true;
    return !isBannedLogin(u.login);
  }
  function canEditFolder(fld) {
    const u = getEffectiveUser();
    if (!u || !fld) return false;
    if (isEffectiveAdmin()) return true;
    if (isBannedLogin(u.login)) return false;
    return Boolean(fld.author && String(fld.author).toLowerCase() === String(u.login).toLowerCase());
  }
  function isDocLocked(docId) {
    if (!docId) return false;
    return (state.schema.lockedDocs || []).includes(docId);
  }
  function isSectionLocked(sec) {
    return Boolean(sec && sec.locked);
  }
  function isFolderLocked(fld) {
    return Boolean(fld && fld.locked);
  }
  function sectionHasLockedInside(sec) {
    if (!sec) return false;
    if (sec.locked) return true;
    for (const f of (sec.folders || [])) {
      if (f.locked) return true;
      for (const sf of (f.subfolders || [])) {
        if (sf.locked) return true;
      }
    }
    const lockedSet = new Set(state.schema.lockedDocs || []);
    return state.allDocs.some(d => d.sectionId === sec.id && lockedSet.has(d.id));
  }
  function folderHasLockedInside(sec, fld, parentFolder = null) {
    if (!fld) return false;
    if (fld.locked) return true;
    if (!parentFolder) {
      for (const sf of (fld.subfolders || [])) {
        if (sf.locked) return true;
      }
    }
    const lockedSet = new Set(state.schema.lockedDocs || []);
    return state.allDocs.some(d => {
      if (d.sectionId !== sec.id) return false;
      if (parentFolder) return d.folderId === parentFolder.id && (d.subfolderId || "") === fld.id && lockedSet.has(d.id);
      return d.folderId === fld.id && lockedSet.has(d.id);
    });
  }
  function denyInsufficientRights() {
    alert("Недостаточно прав.");
  }
  function getUserDisplayName(login) {
    if (!login) return "";
    const custom = state.schema.userNames && state.schema.userNames[String(login).toLowerCase()];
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
  function normalizeTagsInput(raw) {
    const arr = Array.isArray(raw) ? raw : String(raw || "").split(/[\s,;]+/);
    const out = [];
    const seen = new Set();
    for (const item of arr) {
      const clean = String(item || "")
        .trim()
        .replace(/^#+/, "")
        .replace(/[;><\r\n]+/g, "")
        .toLowerCase();
      if (clean && !seen.has(clean)) {
        seen.add(clean);
        out.push(clean);
      }
    }
    return out;
  }
  function parseConstellationBody(rawBody) {
    const str = String(rawBody || "");
    const match = str.match(/^<!--\s*ej:tags=([^;>]*)\s*-->\r?\n?/);
    if (!match) return { tags: [], cleanBody: str };
    return {
      tags: normalizeTagsInput(match[1].split(",")),
      cleanBody: str.slice(match[0].length)
    };
  }
  function packConstellationBody(cleanBody, tags = []) {
    const cleanTags = normalizeTagsInput(tags);
    if (!cleanTags.length) return String(cleanBody || "");
    return `<!-- ej:tags=${cleanTags.join(",")} -->\n${cleanBody || ""}`;
  }
  function parseDocBody(rawBody) {
    const match = String(rawBody || "").match(/^<!--\s*ej:sec=([^;]*);fld=([^;\s>]*)(?:;sub=([^\s>;]*))?(?:;parts=(\d+))?(?:;tags=([^;>]*))?\s*-->\r?\n?/);
    if (!match) return null;
    return {
      sectionId: match[1] || "",
      folderId: match[2] || "",
      subfolderId: match[3] || "",
      partsCount: match[4] ? Number(match[4]) : 1,
      tags: match[5] ? normalizeTagsInput(match[5].split(",")) : [],
      cleanBody: rawBody.slice(match[0].length)
    };
  }
  function packDocBody(sectionId, folderId, subfolderId, cleanBody, partsCount = 1, tags = []) {
    const subPart = subfolderId ? `;sub=${subfolderId}` : "";
    const cntPart = partsCount > 1 ? `;parts=${partsCount}` : "";
    const cleanTags = normalizeTagsInput(tags);
    const tagsPart = cleanTags.length > 0 ? `;tags=${cleanTags.join(",")}` : "";
    return `<!-- ej:sec=${sectionId || ""};fld=${folderId || ""}${subPart}${cntPart}${tagsPart} -->\n${cleanBody}`;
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
  async function fetchDocPartComments(docId) {
    if (!getToken()) return [];
    const data = await ghGraphQL(`query($id: ID!) { node(id: $id) { ... on Discussion { comments(first: 100) { nodes { id body } } } } }`, { id: docId });
    const nodes = (data && data.node && data.node.comments && data.node.comments.nodes) ? data.node.comments.nodes : [];
    const parts = [];
    for (const c of nodes) {
      const parsed = parsePartComment(c.body);
      if (parsed) parts.push({ id: c.id, partNum: parsed.partNum, body: parsed.cleanBody });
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
      if (parsed) parts.push({ id: c.node_id || c.id, partNum: parsed.partNum, body: parsed.cleanBody });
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
  async function adminProxy(action, payload = {}) {
    const token = getToken();
    const res = await fetch("/api/admin-proxy", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({ action, ...payload })
    });
    let json = {};
    try { json = await res.json(); } catch (e) {}
    if (!res.ok || json.error) {
      throw new Error(json.error || `Ошибка прокси (HTTP ${res.status})`);
    }
    return json.data;
  }
  function shouldUseAdminProxy(doc) {
    const token = getToken();
    if (!doc || !token || token === "local-dev-mock") return false;
    const u = getEffectiveUser();
    if (!u || !isEffectiveAdmin()) return false;
    if (isRealOwnerLogin()) return false;
    return String(doc.author || "").toLowerCase() !== String(u.login || "").toLowerCase();
  }
  async function smartUpdateDiscussion(doc, title, body) {
    if (shouldUseAdminProxy(doc)) {
      return await adminProxy("updateDiscussion", { docId: doc.id, title, body });
    }
    return await ghGraphQL(`mutation($id: ID!, $title: String!, $body: String!) { updateDiscussion(input: {discussionId: $id, title: $title, body: $body}) { discussion { id } } }`, { id: doc.id, title, body });
  }
  async function smartDeleteDiscussion(doc) {
    if (shouldUseAdminProxy(doc)) {
      return await adminProxy("deleteDiscussion", { docId: doc.id });
    }
    return await ghGraphQL(`mutation($id: ID!) { deleteDiscussion(input: {id: $id}) { clientMutationId } }`, { id: doc.id });
  }
  async function saveDocWithParts(existingDoc, secId, fldId, subId, title, fullText, onStatus = null, tags = []) {
    const cleanTags = normalizeTagsInput(tags);
    const chunks = splitTextIntoChunks(fullText, MAX_DOC_CHARS);
    const totalParts = chunks.length;
    const packedFirst = packDocBody(secId, fldId, subId, chunks[0], totalParts, cleanTags);
    if (!existingDoc) {
      if (!state.targetCategoryId) throw new Error("Не найдена категория в GitHub Discussions.");
      const res = await ghGraphQL(`mutation($repoId: ID!, $catId: ID!, $title: String!, $body: String!) { createDiscussion(input: {repositoryId: $repoId, categoryId: $catId, title: $title, body: $body}) { discussion { id number } } }`, { repoId: state.repoId, catId: state.targetCategoryId, title, body: packedFirst });
      const newDocId = res.createDiscussion.discussion.id;
      const newDocNumber = res.createDiscussion.discussion.number;
      for (let k = 1; k < chunks.length; k++) {
        if (onStatus) onStatus(`Сохранение части ${k + 1}/${chunks.length}...`);
        await ghGraphQL(`mutation($discussionId: ID!, $body: String!) { addDiscussionComment(input: {discussionId: $discussionId, body: $body}) { comment { id } } }`, { discussionId: newDocId, body: packPartComment(k + 1, chunks[k]) });
        if (k < chunks.length - 1) await sleep(600);
      }
      return { id: newDocId, number: newDocNumber, firstBody: chunks[0], partsCount: totalParts };
    } else {
      const useProxy = shouldUseAdminProxy(existingDoc);
      const existingParts = await fetchDocPartComments(existingDoc.id);
      if (useProxy) {
        await adminProxy("updateDiscussion", { docId: existingDoc.id, title, body: packedFirst });
      } else {
        await ghGraphQL(`mutation($id: ID!, $title: String!, $body: String!) { updateDiscussion(input: {discussionId: $id, title: $title, body: $body}) { discussion { id } } }`, { id: existingDoc.id, title, body: packedFirst });
      }
      for (let k = 1; k < chunks.length; k++) {
        const partNum = k + 1;
        const packedComment = packPartComment(partNum, chunks[k]);
        const oldComment = existingParts[k - 1];
        if (onStatus) onStatus(`Обновление части ${partNum}/${chunks.length}...`);
        if (oldComment) {
          if (useProxy) {
            await adminProxy("updateComment", { docId: existingDoc.id, commentId: oldComment.id, body: packedComment });
          } else {
            await ghGraphQL(`mutation($id: ID!, $body: String!) { updateDiscussionComment(input: {commentId: $id, body: $body}) { comment { id } } }`, { id: oldComment.id, body: packedComment });
          }
        } else {
          if (useProxy) {
            await adminProxy("addComment", { docId: existingDoc.id, body: packedComment });
          } else {
            await ghGraphQL(`mutation($discussionId: ID!, $body: String!) { addDiscussionComment(input: {discussionId: $discussionId, body: $body}) { comment { id } } }`, { discussionId: existingDoc.id, body: packedComment });
          }
        }
        await sleep(400);
      }
      for (let j = chunks.length - 1; j < existingParts.length; j++) {
        if (useProxy) {
          await adminProxy("deleteComment", { docId: existingDoc.id, commentId: existingParts[j].id });
        } else {
          await ghGraphQL(`mutation($id: ID!) { deleteDiscussionComment(input: {id: $id}) { clientMutationId } }`, { id: existingParts[j].id });
        }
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
    return state.allDocs.filter(d => d.sectionId === sectionId).length;
  }
  function countDocsInFolderDeep(sectionId, folderId) {
    return state.allDocs.filter(d => d.sectionId === sectionId && d.folderId === folderId).length;
  }
  function countDocsInSubfolder(sectionId, folderId, subfolderId) {
    return state.allDocs.filter(d => d.sectionId === sectionId && d.folderId === folderId && d.subfolderId === subfolderId).length;
  }
  function blockDeleteWithAlert(kindLabel, title, count) {
    alert(`Нельзя удалить ${kindLabel} «${title}», пока внутри есть записи (${count} шт.).\nСначала очистите или перенесите записи.`);
  }
  function clearUndoToast() {
    if (state.undoTimer) {
      clearTimeout(state.undoTimer);
      state.undoTimer = null;
    }
    if (state.undoTickInterval) {
      clearInterval(state.undoTickInterval);
      state.undoTickInterval = null;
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
    state.undoTickInterval = setInterval(() => {
      secondsLeft--;
      if (secondsLeft > 0) btn.textContent = `↶ Отменить действие (${secondsLeft})`;
    }, 1000);
    state.undoTimer = setTimeout(() => { clearUndoToast(); }, 10000);
    btn.onclick = async () => {
      btn.disabled = true;
      btn.textContent = "Отмена...";
      try {
        await saveSchema(prevSchemaSnapshot);
        clearUndoToast();
        state.renderView();
        if (onAfterUndo) onAfterUndo();
      } catch (e) {
        alert("Не удалось отменить действие: " + e.message);
        clearUndoToast();
      }
    };
  }
  function bindLocalAuthButton(bar) {
    const isLocal = location.hostname === "localhost" || location.hostname === "127.0.0.1";
    const btn = bar.querySelector(".ej-auth-btn");
    if (!isLocal || !btn) return;
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.setItem("ej_gh_token", "local-dev-mock");
      initAuth();
      state.renderView();
    });
  }
  async function initAuth() {
    const bar = document.getElementById("ej-sec-auth-bar");
    if (!bar) return;
    const isLocal = location.hostname === "localhost" || location.hostname === "127.0.0.1";
    const token = getToken();
    if (!token) {
      state.currentUser = null;
      state.isAdmin = false;
      bar.innerHTML = '<a href="/api/auth" class="ej-auth-btn" data-router-ignore>ВОЙТИ ЧЕРЕЗ GITHUB</a>';
      bindLocalAuthButton(bar);
      return;
    }
    try {
      if (isLocal && token === "local-dev-mock") {
        state.currentUser = {
          login: "Favilandia",
          avatar_url: "https://github.com/Favilandia.png"
        };
      } else {
        const res = await fetch("https://api.github.com/user", {
          headers: { "Authorization": "Bearer " + token }
        });
        if (!res.ok) throw new Error("Invalid token");
        state.currentUser = await res.json();
      }
      state.isAdmin = isAdminLogin(state.currentUser.login);
      bar.innerHTML = `
        <div class="ej-user-pill">
          <img src="${escapeHtml(state.currentUser.avatar_url)}" alt="" />
          <span>${escapeHtml(getUserDisplayName(state.currentUser.login))}</span>
          <button id="ej-sec-logout" title="Выйти">Выйти</button>
        </div>
      `;
      document.getElementById("ej-sec-logout").onclick = () => {
        localStorage.removeItem("ej_gh_token");
        state.currentUser = null;
        state.isAdmin = false;
        initAuth();
        state.renderView();
      };
    } catch (e) {
      localStorage.removeItem("ej_gh_token");
      state.currentUser = null;
      state.isAdmin = false;
      bar.innerHTML = '<a href="/api/auth" class="ej-auth-btn" data-router-ignore>ВОЙТИ ЧЕРЕЗ GITHUB</a>';
      bindLocalAuthButton(bar);
    }
  }
  function upsertUserRecord(login, avatar, lastSeen, isPresenceRecord = false) {
    if (isBotAccount(login)) return;
    const key = login.toLowerCase();
    const existing = state.usersDirectory.get(key) || {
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
    state.usersDirectory.set(key, existing);
  }
  async function syncPresence(force = false) {
    if (!state.currentUser || !getToken() || getToken() === "local-dev-mock" || !state.repoId || !state.targetCategoryId) return;
    const key = state.currentUser.login.toLowerCase();
    const existing = state.usersDirectory.get(key);
    const nowIso = new Date().toISOString();
    if (!force && existing && existing.hasPresence && existing.lastSeen) {
      const age = Date.now() - new Date(existing.lastSeen).getTime();
      if (age < 90 * 1000) return;
    }
    try {
      if (state.myPresenceId) {
        await ghGraphQL(`mutation($id: ID!, $title: String!, $body: String!) { updateDiscussion(input: {discussionId: $id, title: $title, body: $body}) { discussion { id } } }`, { id: state.myPresenceId, title: PRESENCE_TITLE, body: nowIso });
      } else {
        const res = await ghGraphQL(`mutation($repoId: ID!, $catId: ID!, $title: String!, $body: String!) { createDiscussion(input: {repositoryId: $repoId, categoryId: $catId, title: $title, body: $body}) { discussion { id } } }`, { repoId: state.repoId, catId: state.targetCategoryId, title: PRESENCE_TITLE, body: nowIso });
        state.myPresenceId = res.createDiscussion.discussion.id;
      }
      upsertUserRecord(state.currentUser.login, state.currentUser.avatar_url, nowIso, true);
    } catch (e) {}
  }
  async function loadAllData(opts = {}) {
    const forceRefresh = Boolean(opts && opts.forceRefresh);
    const status = document.getElementById("ej-sec-status");
    try {
      const token = getToken();
      let rawItems = [];
      if (token && token !== "local-dev-mock") {
        let hasNextPage = true;
        let cursor = null;
        while (hasNextPage) {
          const data = await ghGraphQL(`query($owner: String!, $repo: String!, $cursor: String) { repository(owner: $owner, name: $repo) { id discussionCategories(first: 20) { nodes { id name } } discussions(first: 100, after: $cursor, orderBy: {field: UPDATED_AT, direction: DESC}) { pageInfo { hasNextPage endCursor } nodes { id number title body updatedAt author { login avatarUrl } } } } }`, { owner: OWNER, repo: REPO, cursor });
          state.repoId = data.repository.id;
          const cats = data.repository.discussionCategories.nodes;
          for (const pref of PREFERRED_CATEGORIES) {
            const found = cats.find(c => c.name === pref);
            if (found) { state.targetCategoryId = found.id; break; }
          }
          if (!state.targetCategoryId && cats.length > 0) state.targetCategoryId = cats[0].id;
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

        const cacheFresh = !forceRefresh && cached && Array.isArray(cached.items) && (Date.now() - cached.ts < GUEST_CACHE_TTL_MS);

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
      state.schemaDiscussionId = null;
      state.myOwnSchemaId = null;
      state.allDocs = [];
      state.constellationsDocs = [];
      state.usersDirectory = new Map();
      state.myPresenceId = null;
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
        state.schemaDiscussionId = latestSchema.id;
        try {
          const parsed = JSON.parse(latestSchema.body);
          if (parsed && Array.isArray(parsed.sections)) {
            state.schema = {
              admins: Array.isArray(parsed.admins) ? parsed.admins : [],
              lockedAdmins: Array.isArray(parsed.lockedAdmins) ? parsed.lockedAdmins : [],
              lockedDocs: Array.isArray(parsed.lockedDocs) ? parsed.lockedDocs : [],
              banned: Array.isArray(parsed.banned) ? parsed.banned : [],
              userNames: (parsed.userNames && typeof parsed.userNames === "object") ? parsed.userNames : {},
              sections: parsed.sections
            };
          }
        } catch (e) {}
      }
      if (token === "local-dev-mock") {
        try {
          const localSaved = localStorage.getItem("ej_local_mock_schema");
          if (localSaved) {
            const parsedLocal = JSON.parse(localSaved);
            if (parsedLocal && Array.isArray(parsedLocal.sections)) {
              state.schema = {
                admins: Array.isArray(parsedLocal.admins) ? parsedLocal.admins : [],
                lockedAdmins: Array.isArray(parsedLocal.lockedAdmins) ? parsedLocal.lockedAdmins : [],
                lockedDocs: Array.isArray(parsedLocal.lockedDocs) ? parsedLocal.lockedDocs : [],
                banned: Array.isArray(parsedLocal.banned) ? parsedLocal.banned : [],
                userNames: (parsedLocal.userNames && typeof parsedLocal.userNames === "object") ? parsedLocal.userNames : {},
                sections: parsedLocal.sections
              };
            }
          }
        } catch (e) {}
      }
      if (state.currentUser) {
        const mySchema = rawItems.find(i => i.title === SCHEMA_TITLE && i.author.toLowerCase() === state.currentUser.login.toLowerCase());
        if (mySchema) state.myOwnSchemaId = mySchema.id;
      }
      (state.schema.admins || []).forEach(adm => upsertUserRecord(adm, "", null, false));
      (state.schema.lockedAdmins || []).forEach(adm => upsertUserRecord(adm, "", null, false));
      (state.schema.banned || []).forEach(bn => upsertUserRecord(bn, "", null, false));
      Object.keys(state.schema.userNames || {}).forEach(uKey => upsertUserRecord(uKey, "", null, false));
      rawItems.forEach(item => {
        if (item.title === SCHEMA_TITLE) {
          upsertUserRecord(item.author, item.avatar, item.updatedAt, false);
          return;
        }
        if (item.title === PRESENCE_TITLE) {
          const cleanTs = String(item.body || "").trim();
          const validTs = !isNaN(new Date(cleanTs).getTime()) ? cleanTs : item.updatedAt;
          upsertUserRecord(item.author, item.avatar, validTs, true);
          if (state.currentUser && item.author.toLowerCase() === state.currentUser.login.toLowerCase() && !state.myPresenceId) {
            state.myPresenceId = item.id;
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
          state.allDocs.push({
            id: item.id,
            number: item.number,
            title: item.title,
            body: parsedDoc.cleanBody,
            sectionId: parsedDoc.sectionId,
            folderId: parsedDoc.folderId,
            subfolderId: parsedDoc.subfolderId,
            partsCount: parsedDoc.partsCount || 1,
            tags: parsedDoc.tags || [],
            updatedAt: item.updatedAt,
            author: item.author,
            avatar: item.avatar
          });
        } else if (!isBotAccount(item.author)) {
          const parsedConst = parseConstellationBody(item.body);
          state.constellationsDocs.push({
            id: item.id,
            number: item.number,
            title: item.title,
            body: parsedConst.cleanBody,
            tags: parsedConst.tags || [],
            partsCount: 1,
            updatedAt: item.updatedAt,
            author: item.author,
            avatar: item.avatar
          });
        }
      });
      state.isAdmin = state.currentUser ? isAdminLogin(state.currentUser.login) : false;
      if (state.currentUser) {
        const prevServerPresence = state.usersDirectory.get(state.currentUser.login.toLowerCase());
        const needPresenceSync = !prevServerPresence || !prevServerPresence.hasPresence || !prevServerPresence.lastSeen || (Date.now() - new Date(prevServerPresence.lastSeen).getTime() >= 90 * 1000);
        upsertUserRecord(state.currentUser.login, state.currentUser.avatar_url, new Date().toISOString(), true);
        const pillName = document.querySelector("#ej-sec-auth-bar .ej-user-pill span");
        if (pillName) pillName.textContent = getUserDisplayName(state.currentUser.login);
        if (needPresenceSync || forceRefresh) syncPresence(true);
        if (!state.presenceTimer && getToken() && getToken() !== "local-dev-mock") {
          state.presenceTimer = setInterval(() => syncPresence(true), 120 * 1000);
        }
      }
      state.renderView();
    } catch (err) {
      if (status) status.textContent = "Ошибка загрузки: " + err.message;
    }
  }
  async function saveSchema(newSchema) {
    const canTouchLocked = isRealOwnerLogin();
    const prevLocked = Array.isArray(state.schema.lockedAdmins) ? state.schema.lockedAdmins : [];
    const rawLocked = canTouchLocked
      ? (Array.isArray(newSchema.lockedAdmins) ? newSchema.lockedAdmins : prevLocked)
      : prevLocked;
    const cleanLocked = Array.from(new Set(
      rawLocked
        .map(a => String(a).trim())
        .filter(a => a && !isOwnerLogin(a))
    ));
    const lockedLowerSet = new Set(cleanLocked.map(a => a.toLowerCase()));

    const rawAdmins = Array.isArray(newSchema.admins) ? newSchema.admins : [];
    const mergedAdmins = canTouchLocked ? rawAdmins : [...rawAdmins, ...cleanLocked];
    const cleanAdmins = Array.from(new Set(
      mergedAdmins
        .map(a => String(a).trim())
        .filter(a => a && !isOwnerLogin(a))
    ));
    const adminLowerSet = new Set(cleanAdmins.map(a => a.toLowerCase()));

    const cleanBanned = Array.from(new Set(
      (newSchema.banned || [])
        .map(b => String(b).trim())
        .filter(b => b && !isOwnerLogin(b) && !adminLowerSet.has(b.toLowerCase()) && !lockedLowerSet.has(b.toLowerCase()))
    ));
    const cleanNames = {};
    Object.entries(newSchema.userNames || {}).forEach(([k, v]) => {
      const val = String(v || "").trim();
      if (k && val) cleanNames[k.toLowerCase()] = val;
    });
    const prevLockedDocs = Array.isArray(state.schema.lockedDocs) ? state.schema.lockedDocs : [];
    const rawLockedDocs = canTouchLocked
      ? (Array.isArray(newSchema.lockedDocs) ? newSchema.lockedDocs : prevLockedDocs)
      : prevLockedDocs;
    const cleanLockedDocs = Array.from(new Set(
      rawLockedDocs.map(d => String(d || "").trim()).filter(Boolean)
    ));
    let cleanSections = newSchema.sections || [];
    if (!canTouchLocked) {
      const prevLockMap = new Map();
      (state.schema.sections || []).forEach(ps => {
        if (ps.locked) prevLockMap.set(`sec:${ps.id}`, true);
        (ps.folders || []).forEach(pf => {
          if (pf.locked) prevLockMap.set(`fld:${pf.id}`, true);
          (pf.subfolders || []).forEach(psf => {
            if (psf.locked) prevLockMap.set(`sub:${psf.id}`, true);
          });
        });
      });
      cleanSections = (cleanSections || []).map(ns => {
        const nextSec = { ...ns };
        if (prevLockMap.has(`sec:${ns.id}`)) nextSec.locked = true;
        else delete nextSec.locked;
        if (Array.isArray(ns.folders)) {
          nextSec.folders = ns.folders.map(nf => {
            const nextFld = { ...nf };
            if (prevLockMap.has(`fld:${nf.id}`)) nextFld.locked = true;
            else delete nextFld.locked;
            if (Array.isArray(nf.subfolders)) {
              nextFld.subfolders = nf.subfolders.map(nsf => {
                const nextSub = { ...nsf };
                if (prevLockMap.has(`sub:${nsf.id}`)) nextSub.locked = true;
                else delete nextSub.locked;
                return nextSub;
              });
            }
            return nextFld;
          });
        }
        return nextSec;
      });
    }
    const normalized = {
      admins: cleanAdmins,
      lockedAdmins: cleanLocked.filter(a => adminLowerSet.has(a.toLowerCase())),
      lockedDocs: cleanLockedDocs,
      banned: cleanBanned,
      userNames: cleanNames,
      sections: cleanSections
    };
    if (getToken() === "local-dev-mock") {
      try { localStorage.setItem("ej_local_mock_schema", JSON.stringify(normalized)); } catch (e) {}
      state.schema = normalized;
      state.isAdmin = state.currentUser ? isAdminLogin(state.currentUser.login) : false;
      return;
    }
    const payload = JSON.stringify(normalized, null, 2);
    if (state.schemaDiscussionId) {
      try {
        await ghGraphQL(`mutation($id: ID!, $title: String!, $body: String!) { updateDiscussion(input: {discussionId: $id, title: $title, body: $body}) { discussion { id } } }`, { id: state.schemaDiscussionId, title: SCHEMA_TITLE, body: payload });
        state.schema = normalized;
        state.isAdmin = state.currentUser ? isAdminLogin(state.currentUser.login) : false;
        return;
      } catch (e) {}
    }
    if (state.myOwnSchemaId) {
      await ghGraphQL(`mutation($id: ID!, $title: String!, $body: String!) { updateDiscussion(input: {discussionId: $id, title: $title, body: $body}) { discussion { id } } }`, { id: state.myOwnSchemaId, title: SCHEMA_TITLE, body: payload });
      state.schemaDiscussionId = state.myOwnSchemaId;
    } else {
      if (!state.targetCategoryId) throw new Error("Не найдена категория в GitHub Discussions.");
      const res = await ghGraphQL(`mutation($repoId: ID!, $catId: ID!, $title: String!, $body: String!) { createDiscussion(input: {repositoryId: $repoId, categoryId: $catId, title: $title, body: $body}) { discussion { id } } }`, { repoId: state.repoId, catId: state.targetCategoryId, title: SCHEMA_TITLE, body: payload });
      state.myOwnSchemaId = res.createDiscussion.discussion.id;
      state.schemaDiscussionId = state.myOwnSchemaId;
    }
    state.schema = normalized;
    state.isAdmin = state.currentUser ? isAdminLogin(state.currentUser.login) : false;
  }
  async function applySchemaMutation(mutateFn, undoLabel, onAfterUndo = null) {
    const prevSnapshot = JSON.parse(JSON.stringify(state.schema));
    const nextSchema = JSON.parse(JSON.stringify(state.schema));
    mutateFn(nextSchema);
    await saveSchema(nextSchema);
    state.renderView();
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

  Object.assign(state, {
    getReaderFontId,
    getReaderThemeId,
    applyReaderFont,
    applyReaderTheme,
    buildFontOptionsHtml,
    buildThemeOptionsHtml,
    initReaderPrefs,
    getGridCols,
    getPageSizeValue,
    applyGridCols,
    getToken,
    escapeHtml,
    genId,
    sleep,
    sleepWithAbort,
    slugifyPathPart,
    isBotAccount,
    isOwnerLogin,
    isAdminLogin,
    isLockedAdminLogin,
    isBannedLogin,
    isRealOwnerLogin,
    getViewRole,
    setViewRole,
    getEffectiveUser,
    isEffectiveOwner,
    isEffectiveAdmin,
    canCreateInFolder,
    canEditFolder,
    isDocLocked,
    isSectionLocked,
    isFolderLocked,
    sectionHasLockedInside,
    folderHasLockedInside,
    denyInsufficientRights,
    getUserDisplayName,
    formatLastSeen,
    renderMarkdown,
    parseDocBody,
    packDocBody,
    normalizeTagsInput,
    parseConstellationBody,
    packConstellationBody,
    parsePartComment,
    packPartComment,
    splitTextIntoChunks,
    ghGraphQL,
    fetchDocPartComments,
    fetchDocPartCommentsPublic,
    fetchDocFullText,
    adminProxy,
    shouldUseAdminProxy,
    smartUpdateDiscussion,
    smartDeleteDiscussion,
    saveDocWithParts,
    parseImportedFile,
    countDocsInSectionDeep,
    countDocsInFolderDeep,
    countDocsInSubfolder,
    blockDeleteWithAlert,
    clearUndoToast,
    showUndoToast,
    initAuth,
    upsertUserRecord,
    syncPresence,
    loadAllData,
    saveSchema,
    applySchemaMutation,
    sortItems
  });

  window.EJ_SEC = state;
})();