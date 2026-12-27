(function() {
  const S = window.EJ_SEC;
  if (!S) return;

  function getReaderMode() {
    const saved = localStorage.getItem("ej_sec_reader_mode");
    return saved === "pages" ? "pages" : "monolith";
  }

  function setReaderMode(mode) {
    const val = mode === "pages" ? "pages" : "monolith";
    localStorage.setItem("ej_sec_reader_mode", val);
    return val;
  }

  function splitIntoReaderPages(text, pageChars = 3500) {
    const str = String(text || "").trim();
    if (!str) return [""];
    if (str.length <= pageChars) return [str];
    const pages = [];
    let rest = str;
    while (rest.length > pageChars) {
      let cut = rest.lastIndexOf("\n\n", pageChars);
      if (cut < pageChars * 0.45) cut = rest.lastIndexOf("\n", pageChars);
      if (cut < pageChars * 0.45) cut = rest.lastIndexOf(" ", pageChars);
      if (cut < pageChars * 0.45) cut = pageChars;
      pages.push(rest.slice(0, cut).trim());
      rest = rest.slice(cut).trim();
    }
    if (rest) pages.push(rest);
    return pages;
  }

  function isConstellationsSection(sec) {
    return Boolean(sec && (sec.link === "/constellations" || sec.id === "sec_constellations"));
  }

  function openModal(html, opts = {}) {
    const modal = document.getElementById("ej-sec-modal");
    const box = modal ? modal.querySelector(".ej-modal-box") : null;
    const content = document.getElementById("ej-sec-modal-content");
    if (!modal || !content) return;
    if (box) box.classList.toggle("is-reader", Boolean(opts.hideCloseBtn));
    content.innerHTML = html;
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (S.ejImportAbortController) {
      S.ejImportAbortController.abort();
      S.ejImportAbortController = null;
    }
    const modal = document.getElementById("ej-sec-modal");
    const box = modal ? modal.querySelector(".ej-modal-box") : null;
    const content = document.getElementById("ej-sec-modal-content");
    if (box) box.classList.remove("is-reader");
    if (modal) modal.style.display = "none";
    if (content) content.innerHTML = "";
    document.body.style.overflow = "";
  }

  function canWriteInSection() {
    const u = S.getEffectiveUser();
    if (!u) return false;
    if (S.isEffectiveAdmin()) return true;
    return !S.isBannedLogin(u.login);
  }

  function canEditDoc(doc) {
    const u = S.getEffectiveUser();
    if (!u || !doc) return false;
    if (S.isEffectiveAdmin()) return true;
    if (S.isBannedLogin(u.login)) return false;
    return String(doc.author || "").toLowerCase() === String(u.login || "").toLowerCase();
  }

  function renderTagChipsHtml(tags) {
    if (!Array.isArray(tags) || tags.length === 0) return "";
    return `<div class="ej-card-tags">${tags.map(t => `<button type="button" class="ej-tag-chip ${S.activeTag === t ? "is-active" : ""}" data-tag="${S.escapeHtml(t)}">#${S.escapeHtml(t)}</button>`).join("")}</div>`;
  }

  function applyTagToSearch(tag, closeReaderFirst = false) {
    const clean = String(tag || "").trim().replace(/^#+/, "").toLowerCase();
    if (!clean) return;
    const nextQ = `#${clean}`;
    S.searchQuery = nextQ;
    S.activeTag = "";
    S.currentPage = 1;
    const inp = document.getElementById("ej-sec-search");
    const clr = document.getElementById("ej-sec-search-clear");
    if (inp) inp.value = nextQ;
    if (clr) clr.style.display = "inline-flex";
    const menu = document.getElementById("ej-sec-tags-menu");
    const starBtn = document.getElementById("ej-sec-tags-btn");
    if (menu) menu.style.display = "none";
    if (starBtn) starBtn.setAttribute("aria-expanded", "false");
    if (closeReaderFirst) closeModal();
    renderView();
  }

  function bindTagChipClicks(container, closeReaderFirst = false) {
    if (!container) return;
    container.querySelectorAll("[data-tag]").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const tag = String(btn.getAttribute("data-tag") || "").toLowerCase();
        if (!tag) return;
        applyTagToSearch(tag, closeReaderFirst);
      };
    });
  }

  function renderTagsDropdown() {
    const menu = document.getElementById("ej-sec-tags-menu");
    const bar = document.getElementById("ej-sec-tags-bar");
    if (bar) {
      bar.style.display = "none";
      bar.innerHTML = "";
    }
    if (!menu) return;
    const counts = new Map();
    [...(S.allDocs || []), ...(S.constellationsDocs || [])].forEach(d => {
      (d.tags || []).forEach(t => {
        counts.set(t, (counts.get(t) || 0) + 1);
      });
    });
    const sorted = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "ru", { sensitivity: "base" }));
    if (sorted.length === 0) {
      menu.innerHTML = `<div class="ej-tags-dropdown-empty">Тегов пока нет</div>`;
      return;
    }
    menu.innerHTML = sorted.map(([t, cnt]) => {
      return `<button type="button" class="ej-tags-dropdown-item" data-tag="${S.escapeHtml(t)}"><span>#${S.escapeHtml(t)}</span><span class="ej-tag-cnt">${cnt}</span></button>`;
    }).join("");
    bindTagChipClicks(menu, false);
  }

  function getDocPathLabel(doc, isConst) {
    if (isConst) return `Созвездия / @${doc.author || "unknown"}`;
    const sec = (S.schema.sections || []).find(s => s.id === doc.sectionId);
    if (!sec) return "";
    const fld = doc.folderId ? (sec.folders || []).find(f => f.id === doc.folderId) : null;
    const sub = (fld && doc.subfolderId) ? (fld.subfolders || []).find(sf => sf.id === doc.subfolderId) : null;
    return [sec.title, fld ? fld.title : "", sub ? sub.title : ""].filter(Boolean).join(" / ");
  }

  function renderSearchResultsView(ctx) {
    const { statusEl, grid, viewControls, importBtn, newFolderBtn, newDocBtn, sortMode, pageSizeVal } = ctx;
    const rawQ = String(S.searchQuery || "").trim();
    const qLower = rawQ.toLowerCase();
    const qTagClean = qLower.replace(/^#+/, "");
    const activeTag = String(S.activeTag || "").toLowerCase();

    grid.classList.remove("ej-sec-root-grid");
    viewControls.style.display = "inline-flex";
    importBtn.style.display = "none";
    newFolderBtn.style.display = "none";
    newDocBtn.style.display = "none";

    // Global search across ALL sections, folders, and subfolders
    const folderMatches = [];
    if (rawQ && !rawQ.startsWith("#")) {
      const sectionsToScan = (S.schema.sections || []).filter(s => !isConstellationsSection(s));
      sectionsToScan.forEach(s => {
        (s.folders || []).forEach(f => {
          if (String(f.title || "").toLowerCase().includes(qLower)) {
            folderMatches.push({ kind: "folder", sec: s, fld: f, sub: null, title: f.title, desc: f.desc || "", path: s.title, count: S.countDocsInFolderDeep(s.id, f.id) });
          }
          (f.subfolders || []).forEach(sf => {
            if (String(sf.title || "").toLowerCase().includes(qLower)) {
              folderMatches.push({ kind: "subfolder", sec: s, fld: f, sub: sf, title: sf.title, desc: sf.desc || "", path: `${s.title} / ${f.title}`, count: S.countDocsInSubfolder(s.id, f.id, sf.id) });
            }
          });
        });
      });
    }

    // Global search across ALL records (sections + Constellations)
    const docCandidates = [
      ...(S.allDocs || []).map(d => ({ doc: d, isConst: false })),
      ...(S.constellationsDocs || []).map(d => ({ doc: d, isConst: true }))
    ];

    const docMatches = docCandidates.filter(({ doc }) => {
      const tags = doc.tags || [];
      if (activeTag && !tags.includes(activeTag)) return false;
      if (!rawQ) return true;
      if (rawQ.startsWith("#")) {
        return qTagClean ? tags.some(t => t.includes(qTagClean)) : true;
      }
      const inTitle = String(doc.title || "").toLowerCase().includes(qLower);
      const inTags = qTagClean ? tags.some(t => t.includes(qTagClean)) : false;
      return inTitle || inTags;
    });

    const sortedDocs = docMatches.sort((a, b) => {
      const da = a.doc;
      const db = b.doc;
      if (sortMode === "date-asc") return new Date(da.updatedAt || 0) - new Date(db.updatedAt || 0);
      if (sortMode === "name-asc") return String(da.title || "").localeCompare(String(db.title || ""), "ru", { numeric: true, sensitivity: "base" });
      if (sortMode === "name-desc") return String(db.title || "").localeCompare(String(da.title || ""), "ru", { numeric: true, sensitivity: "base" });
      return new Date(db.updatedAt || 0) - new Date(da.updatedAt || 0);
    });

    let slice = sortedDocs;
    if (pageSizeVal !== "all") {
      const perPage = Number(pageSizeVal) || 12;
      const start = (S.currentPage - 1) * perPage;
      slice = sortedDocs.slice(start, start + perPage);
    }

    const filterDesc = [
      rawQ ? `«${rawQ}»` : "",
      activeTag ? `#${activeTag}` : ""
    ].filter(Boolean).join(" · ");
    statusEl.textContent = `Поиск ${filterDesc}: папок ${folderMatches.length} · записей ${sortedDocs.length}`;
    renderPagination(sortedDocs.length, pageSizeVal);

    if (folderMatches.length === 0 && slice.length === 0) {
      grid.innerHTML = `<div class="ej-const-status" style="width:100%;text-align:center;">По запросу ничего не найдено.</div>`;
      return;
    }

    let html = "";
    if (folderMatches.length > 0) {
      html += folderMatches.map((m, idx) => `
        <div class="ej-card ej-sec-card-centered" data-srch-fld="${idx}" style="cursor:pointer;">
          <div class="ej-card-body">
            <div class="ej-card-title"><span class="ej-folder-diamond">${m.kind === "subfolder" ? "◇" : "◈"}</span> ${S.escapeHtml(m.title)}</div>
            <div class="ej-card-desc">${S.escapeHtml(m.path)} · записей: ${m.count}</div>
          </div>
          <div class="ej-card-go">→</div>
        </div>
      `).join("");
    }
    if (slice.length > 0) {
      html += slice.map(({ doc: d, isConst }) => {
        const dt = d.updatedAt ? new Date(d.updatedAt).toLocaleDateString("ru-RU") : "";
        const pathLbl = getDocPathLabel(d, isConst);
        return `
          <div class="ej-card" data-srch-doc="${S.escapeHtml(d.id)}" data-srch-const="${isConst ? "1" : "0"}" style="cursor:pointer;">
            <div class="ej-card-body">
              <div class="ej-card-title">${S.escapeHtml(d.title)}</div>
              <div class="ej-const-meta">${pathLbl ? `${S.escapeHtml(pathLbl)} · ` : ""}${S.escapeHtml(S.getUserDisplayName(d.author))}${dt ? ` · ${dt}` : ""}${d.partsCount > 1 ? ` · ${d.partsCount} ч.` : ""}</div>
              ${renderTagChipsHtml(d.tags)}
            </div>
            <div class="ej-card-go">→</div>
          </div>
        `;
      }).join("");
    }
    grid.innerHTML = html;

    bindTagChipClicks(grid, false);

    grid.querySelectorAll("[data-srch-fld]").forEach(el => {
      el.onclick = () => {
        const m = folderMatches[Number(el.getAttribute("data-srch-fld"))];
        if (!m) return;
        S.searchQuery = "";
        S.activeTag = "";
        const inp = document.getElementById("ej-sec-search");
        const clr = document.getElementById("ej-sec-search-clear");
        if (inp) inp.value = "";
        if (clr) clr.style.display = "none";
        S.activeConstellations = false;
        S.activeConstAuthor = null;
        S.activeSectionId = m.sec.id;
        S.activeFolderId = m.fld.id;
        S.activeSubfolderId = m.sub ? m.sub.id : null;
        S.currentPage = 1;
        renderView();
      };
    });
    grid.querySelectorAll("[data-srch-doc]").forEach(el => {
      el.onclick = () => {
        const id = el.getAttribute("data-srch-doc");
        const isConst = el.getAttribute("data-srch-const") === "1";
        const found = sortedDocs.find(x => x.doc.id === id && x.isConst === isConst);
        if (found) openDocReader(found.doc, { isConstellation: found.isConst });
      };
    });
  }

  async function openDocReader(doc, opts = {}) {
    const curFont = S.getReaderFontId();
    const curTheme = S.getReaderThemeId();
    let curMode = getReaderMode();
    let readerPage = 1;
    let fullText = doc.body || "";

    const dateStr = doc.updatedAt
      ? new Date(doc.updatedAt).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })
      : "";
    const editable = canEditDoc(doc);

    openModal(`
      <div class="ej-reader">
        <div class="ej-reader-prefs">
          <select id="ej-reader-font-sel" class="ej-pref-select" title="Шрифт текста">${S.buildFontOptionsHtml(curFont)}</select>
          <select id="ej-reader-theme-sel" class="ej-pref-select" title="Тема читалки">${S.buildThemeOptionsHtml(curTheme)}</select>
          <select id="ej-reader-mode-sel" class="ej-pref-select" title="Режим отображения">
            <option value="monolith" ${curMode === "monolith" ? "selected" : ""}>Отображение: Монолит</option>
            <option value="pages" ${curMode === "pages" ? "selected" : ""}>Отображение: Страницы</option>
          </select>
          ${editable ? `
            <button id="ej-reader-edit" class="ej-action-btn" style="margin-left:auto;">✎ Редактировать</button>
          ` : ""}
        </div>
        <h2 class="ej-reader-title" style="margin-bottom:0.4rem;">${S.escapeHtml(doc.title)}</h2>
        <div class="ej-const-meta" style="margin-bottom:${(doc.tags && doc.tags.length) ? "0.55rem" : "1.1rem"};">
          Автор: <strong>${S.escapeHtml(S.getUserDisplayName(doc.author))}</strong>
          ${dateStr ? ` · ${S.escapeHtml(dateStr)}` : ""}
          ${doc.partsCount > 1 ? ` · частей: ${doc.partsCount}` : ""}
        </div>
        ${(doc.tags && doc.tags.length) ? `<div style="margin-bottom:1.1rem;">${renderTagChipsHtml(doc.tags)}</div>` : ""}
        <div id="ej-reader-body" class="ej-reader-body">
          ${doc.partsCount > 1 ? '<div class="ej-const-meta">Загрузка полного текста...</div>' : ""}
        </div>
        <div id="ej-reader-pagination" class="ej-pagination ej-reader-pagination" style="display:none;"></div>
      </div>
    `, { hideCloseBtn: true });

    bindTagChipClicks(document.getElementById("ej-sec-modal-content"), true);

    function renderReaderContent(scrollTop = false) {
      const bodyEl = document.getElementById("ej-reader-body");
      const pagEl = document.getElementById("ej-reader-pagination");
      if (!bodyEl || !pagEl) return;

      if (curMode === "pages") {
        const pages = splitIntoReaderPages(fullText, 3500);
        if (readerPage > pages.length) readerPage = pages.length;
        if (readerPage < 1) readerPage = 1;
        bodyEl.innerHTML = S.renderMarkdown(pages[readerPage - 1]);
        if (pages.length > 1) {
          pagEl.style.display = "flex";
          pagEl.innerHTML = `
            <button id="ej-rp-prev" class="ej-action-btn" type="button" ${readerPage <= 1 ? "disabled" : ""}>← Назад</button>
            <span class="ej-page-info">Стр. ${readerPage} из ${pages.length}</span>
            <button id="ej-rp-next" class="ej-action-btn" type="button" ${readerPage >= pages.length ? "disabled" : ""}>Вперёд →</button>
          `;
          document.getElementById("ej-rp-prev").onclick = () => {
            if (readerPage > 1) { readerPage--; renderReaderContent(true); }
          };
          document.getElementById("ej-rp-next").onclick = () => {
            if (readerPage < pages.length) { readerPage++; renderReaderContent(true); }
          };
        } else {
          pagEl.style.display = "none";
          pagEl.innerHTML = "";
        }
      } else {
        bodyEl.innerHTML = S.renderMarkdown(fullText);
        pagEl.style.display = "none";
        pagEl.innerHTML = "";
      }

      if (scrollTop) {
        const box = document.querySelector("#ej-sec-modal .ej-modal-box");
        if (box) box.scrollTop = 0;
      }
    }

    const fontSel = document.getElementById("ej-reader-font-sel");
    const themeSel = document.getElementById("ej-reader-theme-sel");
    const modeSel = document.getElementById("ej-reader-mode-sel");
    if (fontSel) fontSel.onchange = () => S.applyReaderFont(fontSel.value);
    if (themeSel) themeSel.onchange = () => S.applyReaderTheme(themeSel.value);
    if (modeSel) {
      modeSel.onchange = () => {
        curMode = setReaderMode(modeSel.value);
        readerPage = 1;
        renderReaderContent(true);
      };
    }

    if (doc.partsCount > 1) {
      try {
        fullText = await S.fetchDocFullText(doc);
        renderReaderContent(false);
      } catch (e) {
        const bodyEl = document.getElementById("ej-reader-body");
        if (bodyEl) bodyEl.innerHTML = S.renderMarkdown(doc.body) + `<p style="color:#e06c75;font-size:0.8rem;">Не удалось догрузить остальные части: ${S.escapeHtml(e.message)}</p>`;
      }
    } else {
      renderReaderContent(false);
    }

    if (editable) {
      const editBtn = document.getElementById("ej-reader-edit");
      if (editBtn) {
        editBtn.onclick = () => {
          if (opts.isConstellation) {
            openConstellationEditor(doc, fullText);
            return;
          }
          const sec = (S.schema.sections || []).find(s => s.id === doc.sectionId);
          const fld = sec ? (sec.folders || []).find(f => f.id === doc.folderId) : null;
          const sub = (fld && doc.subfolderId) ? (fld.subfolders || []).find(sf => sf.id === doc.subfolderId) : null;
          openDocEditor(sec, fld, sub, doc, fullText);
        };
      }
    }
  }

  function openConstellationEditor(existingDoc = null, initialBody = "") {
    const u = S.getEffectiveUser();
    if (!u || !canWriteInSection()) {
      alert("Доступ к созданию записей ограничен.");
      return;
    }
    const isEffOwner = S.isEffectiveOwner();
    const isLocked = Boolean(existingDoc && S.isDocLocked(existingDoc.id));
    const startTitle = existingDoc ? existingDoc.title : "";
    const startBody = existingDoc ? (initialBody || existingDoc.body) : "";
    const startTags = (existingDoc && Array.isArray(existingDoc.tags)) ? existingDoc.tags.join(", ") : "";

    openModal(`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.6rem;margin-bottom:0.8rem;">
        <h2 class="ej-reader-title" style="margin:0;">${existingDoc ? "Редактировать запись" : "Новая запись в «Созвездиях»"}</h2>
        ${existingDoc && isEffOwner ? `<button id="ej-doc-crown" type="button" class="ej-u-crown-btn ${isLocked ? "is-active" : ""}" title="${isLocked ? "Снять защиту (администраторы смогут менять и удалять запись)" : "Зафиксировать владельцем (администраторы не смогут редактировать и удалять запись)"}">👑</button>` : ""}
      </div>
      <div class="ej-const-meta" style="margin-bottom:0.8rem;">
        Личная хроника (${S.escapeHtml(S.getUserDisplayName(u.login))})
      </div>
      <div style="display:flex;flex-direction:column;gap:0.75rem;margin-bottom:1rem;">
        <input id="ej-doc-title" type="text" class="ej-const-select" style="width:100%;" value="${S.escapeHtml(startTitle)}" placeholder="Заголовок записи" />
        <input id="ej-doc-tags" type="text" class="ej-const-select" style="width:100%;" value="${S.escapeHtml(startTags)}" placeholder="Теги через запятую или пробел: философия, сны, архив" />
        <textarea id="ej-doc-body" class="ej-const-select" style="width:100%;min-height:300px;padding:0.75rem;resize:vertical;line-height:1.55;font-family:var(--ej-r-font);" placeholder="Текст записи (поддерживается Markdown)...">${S.escapeHtml(startBody)}</textarea>
      </div>
      <div id="ej-doc-status" class="ej-const-meta" style="margin-bottom:0.65rem;"></div>
      <div style="display:flex;justify-content:space-between;gap:0.6rem;flex-wrap:wrap;">
        <div>
          ${existingDoc ? `<button id="ej-doc-del" class="ej-action-btn" type="button" style="border-color:#e06c75;color:#e06c75;">✕ Удалить</button>` : ""}
        </div>
        <div style="display:flex;gap:0.6rem;">
          <button id="ej-doc-cancel" class="ej-action-btn" type="button">Отмена</button>
          <button id="ej-doc-save" class="ej-action-btn ej-btn-primary" type="button">${existingDoc ? "Сохранить изменения" : "Опубликовать"}</button>
        </div>
      </div>
    `);

    const crownBtn = document.getElementById("ej-doc-crown");
    if (crownBtn) crownBtn.onclick = () => crownBtn.classList.toggle("is-active");
    const delBtn = document.getElementById("ej-doc-del");
    if (delBtn && existingDoc) {
      delBtn.onclick = async () => {
        if (!isEffOwner && S.isDocLocked(existingDoc.id)) {
          S.denyInsufficientRights();
          return;
        }
        if (!confirm(`Удалить запись «${existingDoc.title}»?`)) return;
        delBtn.disabled = true;
        delBtn.textContent = "Удаление...";
        try {
          await S.smartDeleteDiscussion(existingDoc);
          S.constellationsDocs = (S.constellationsDocs || []).filter(d => d.id !== existingDoc.id);
          closeModal();
          renderView();
        } catch (e) {
          alert("Ошибка удаления: " + e.message);
          delBtn.disabled = false;
          delBtn.textContent = "✕ Удалить";
        }
      };
    }
    document.getElementById("ej-doc-cancel").onclick = () => closeModal();
    document.getElementById("ej-doc-save").onclick = async () => {
      if (existingDoc && !isEffOwner && S.isDocLocked(existingDoc.id)) {
        S.denyInsufficientRights();
        return;
      }
      const title = String(document.getElementById("ej-doc-title").value || "").trim();
      const body = String(document.getElementById("ej-doc-body").value || "").trim();
      const tags = S.normalizeTagsInput(document.getElementById("ej-doc-tags").value || "");
      const packedBody = S.packConstellationBody(body, tags);
      const statusEl = document.getElementById("ej-doc-status");
      const saveBtn = document.getElementById("ej-doc-save");
      if (!title) return alert("Введите заголовок.");
      if ([S.SCHEMA_TITLE, S.PRESENCE_TITLE, S.META_TITLE].includes(title)) return alert("Этот заголовок зарезервирован.");
      if (!body) return alert("Введите текст записи.");
      saveBtn.disabled = true;
      statusEl.textContent = "Сохранение...";
      try {
        if (existingDoc) {
          await S.smartUpdateDiscussion(existingDoc, title, packedBody);
          existingDoc.title = title;
          existingDoc.body = body;
          existingDoc.tags = tags;
          existingDoc.updatedAt = new Date().toISOString();
          if (isEffOwner && crownBtn) {
            const wantLocked = crownBtn.classList.contains("is-active");
            if (wantLocked !== isLocked) {
              const nextSchema = JSON.parse(JSON.stringify(S.schema));
              const set = new Set(nextSchema.lockedDocs || []);
              if (wantLocked) set.add(existingDoc.id);
              else set.delete(existingDoc.id);
              nextSchema.lockedDocs = Array.from(set);
              await S.saveSchema(nextSchema);
            }
          }
        } else {
          if (!S.targetCategoryId) throw new Error("Не найдена категория в GitHub Discussions.");
          const res = await S.ghGraphQL(`mutation($repoId: ID!, $catId: ID!, $title: String!, $body: String!) { createDiscussion(input: {repositoryId: $repoId, categoryId: $catId, title: $title, body: $body}) { discussion { id number } } }`, { repoId: S.repoId, catId: S.targetCategoryId, title, body: packedBody });
          const created = res.createDiscussion.discussion;
          S.constellationsDocs.unshift({
            id: created.id,
            number: created.number,
            title,
            body,
            tags,
            partsCount: 1,
            updatedAt: new Date().toISOString(),
            author: u.login,
            avatar: u.avatar_url || ""
          });
        }
        closeModal();
        renderView();
      } catch (e) {
        statusEl.textContent = "Ошибка: " + e.message;
        saveBtn.disabled = false;
      }
    };
  }

  function openDocEditor(sec, fld, sub = null, existingDoc = null, initialBody = "") {
    const u = S.getEffectiveUser();
    if (!u) return;
    if (!existingDoc && !canWriteInSection()) {
      alert("Доступ к созданию записей ограничен.");
      return;
    }
    const isEffOwner = S.isEffectiveOwner();
    const isLocked = Boolean(existingDoc && S.isDocLocked(existingDoc.id));
    const startTitle = existingDoc ? existingDoc.title : "";
    const startBody = existingDoc ? (initialBody || existingDoc.body) : "";
    const startTags = (existingDoc && Array.isArray(existingDoc.tags)) ? existingDoc.tags.join(", ") : "";

    openModal(`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.6rem;margin-bottom:0.8rem;">
        <h2 class="ej-reader-title" style="margin:0;">${existingDoc ? "Редактировать запись" : "Новая запись"}</h2>
        ${existingDoc && isEffOwner ? `<button id="ej-doc-crown" type="button" class="ej-u-crown-btn ${isLocked ? "is-active" : ""}" title="${isLocked ? "Снять защиту (администраторы смогут менять и удалять запись)" : "Зафиксировать владельцем (администраторы не смогут редактировать и удалять запись)"}">👑</button>` : ""}
      </div>
      <div class="ej-const-meta" style="margin-bottom:0.8rem;">
        ${S.escapeHtml(sec ? sec.title : "")}${fld ? ` / ${S.escapeHtml(fld.title)}` : ""}${sub ? ` / ${S.escapeHtml(sub.title)}` : ""}
      </div>
      <div style="display:flex;flex-direction:column;gap:0.75rem;margin-bottom:1rem;">
        <input id="ej-doc-title" type="text" class="ej-const-select" style="width:100%;" value="${S.escapeHtml(startTitle)}" placeholder="Заголовок записи" />
        <input id="ej-doc-tags" type="text" class="ej-const-select" style="width:100%;" value="${S.escapeHtml(startTags)}" placeholder="Теги через запятую или пробел: философия, сны, архив" />
        <textarea id="ej-doc-body" class="ej-const-select" style="width:100%;min-height:300px;padding:0.75rem;resize:vertical;line-height:1.55;font-family:var(--ej-r-font);" placeholder="Текст записи (поддерживается Markdown)...">${S.escapeHtml(startBody)}</textarea>
      </div>
      <div id="ej-doc-status" class="ej-const-meta" style="margin-bottom:0.65rem;"></div>
      <div style="display:flex;justify-content:space-between;gap:0.6rem;flex-wrap:wrap;">
        <div>
          ${existingDoc ? `<button id="ej-doc-del" class="ej-action-btn" type="button" style="border-color:#e06c75;color:#e06c75;">✕ Удалить</button>` : ""}
        </div>
        <div style="display:flex;gap:0.6rem;">
          <button id="ej-doc-cancel" class="ej-action-btn" type="button">Отмена</button>
          <button id="ej-doc-save" class="ej-action-btn ej-btn-primary" type="button">${existingDoc ? "Сохранить изменения" : "Опубликовать"}</button>
        </div>
      </div>
    `);

    const crownBtn = document.getElementById("ej-doc-crown");
    if (crownBtn) crownBtn.onclick = () => crownBtn.classList.toggle("is-active");
    const delBtn = document.getElementById("ej-doc-del");
    if (delBtn && existingDoc) {
      delBtn.onclick = async () => {
        if (!isEffOwner && S.isDocLocked(existingDoc.id)) {
          S.denyInsufficientRights();
          return;
        }
        if (!confirm(`Удалить запись «${existingDoc.title}»?`)) return;
        delBtn.disabled = true;
        delBtn.textContent = "Удаление...";
        try {
          await S.smartDeleteDiscussion(existingDoc);
          S.allDocs = S.allDocs.filter(d => d.id !== existingDoc.id);
          closeModal();
          renderView();
        } catch (e) {
          alert("Ошибка удаления: " + e.message);
          delBtn.disabled = false;
          delBtn.textContent = "✕ Удалить";
        }
      };
    }
    document.getElementById("ej-doc-cancel").onclick = () => closeModal();
    document.getElementById("ej-doc-save").onclick = async () => {
      if (existingDoc && !isEffOwner && S.isDocLocked(existingDoc.id)) {
        S.denyInsufficientRights();
        return;
      }
      const title = String(document.getElementById("ej-doc-title").value || "").trim();
      const body = String(document.getElementById("ej-doc-body").value || "").trim();
      const tags = S.normalizeTagsInput(document.getElementById("ej-doc-tags").value || "");
      const statusEl = document.getElementById("ej-doc-status");
      const saveBtn = document.getElementById("ej-doc-save");
      if (!title) return alert("Введите заголовок.");
      if (!body) return alert("Введите текст записи.");
      saveBtn.disabled = true;
      statusEl.textContent = "Сохранение...";
      try {
        const saved = await S.saveDocWithParts(
          existingDoc,
          sec ? sec.id : (existingDoc ? existingDoc.sectionId : ""),
          fld ? fld.id : (existingDoc ? existingDoc.folderId : ""),
          sub ? sub.id : (existingDoc ? (existingDoc.subfolderId || "") : ""),
          title,
          body,
          (msg) => { statusEl.textContent = msg; },
          tags
        );
        if (existingDoc) {
          existingDoc.title = title;
          existingDoc.body = saved.firstBody;
          existingDoc.partsCount = saved.partsCount;
          existingDoc.tags = tags;
          existingDoc.updatedAt = new Date().toISOString();
          if (isEffOwner && crownBtn) {
            const wantLocked = crownBtn.classList.contains("is-active");
            if (wantLocked !== isLocked) {
              const nextSchema = JSON.parse(JSON.stringify(S.schema));
              const set = new Set(nextSchema.lockedDocs || []);
              if (wantLocked) set.add(existingDoc.id);
              else set.delete(existingDoc.id);
              nextSchema.lockedDocs = Array.from(set);
              await S.saveSchema(nextSchema);
            }
          }
        } else {
          S.allDocs.unshift({
            id: saved.id,
            number: saved.number,
            title,
            body: saved.firstBody,
            sectionId: sec ? sec.id : "",
            folderId: fld ? fld.id : "",
            subfolderId: sub ? sub.id : "",
            partsCount: saved.partsCount,
            tags,
            updatedAt: new Date().toISOString(),
            author: u.login,
            avatar: u.avatar_url
          });
        }
        closeModal();
        renderView();
      } catch (e) {
        statusEl.textContent = "Ошибка: " + e.message;
        saveBtn.disabled = false;
      }
    };
  }

  function renderPagination(totalItems, pageSizeVal) {
    const pag = document.getElementById("ej-sec-pagination");
    if (!pag) return;
    if (pageSizeVal === "all") {
      pag.style.display = "none";
      return;
    }
    const perPage = Number(pageSizeVal) || 12;
    const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
    if (S.currentPage > totalPages) S.currentPage = totalPages;
    if (totalPages <= 1) {
      pag.style.display = "none";
      return;
    }
    pag.style.display = "flex";
    pag.innerHTML = `
      <button id="ej-pg-prev" class="ej-action-btn" ${S.currentPage <= 1 ? "disabled" : ""}>← Назад</button>
      <span class="ej-page-info">Стр. ${S.currentPage} из ${totalPages}</span>
      <button id="ej-pg-next" class="ej-action-btn" ${S.currentPage >= totalPages ? "disabled" : ""}>Вперёд →</button>
    `;
    document.getElementById("ej-pg-prev").onclick = () => {
      if (S.currentPage > 1) { S.currentPage--; renderView(); window.scrollTo({ top: 0, behavior: "smooth" }); }
    };
    document.getElementById("ej-pg-next").onclick = () => {
      if (S.currentPage < totalPages) { S.currentPage++; renderView(); window.scrollTo({ top: 0, behavior: "smooth" }); }
    };
  }

  function syncRolePreviewControl() {
    const roleSel = document.getElementById("ej-sec-role-preview");
    if (!roleSel) return;
    if (S.isRealOwnerLogin()) {
      roleSel.style.display = "block";
      roleSel.value = S.getViewRole();
    } else {
      roleSel.style.display = "none";
    }
  }

  function renderConstellationsView(el) {
    const { titleEl, subEl, statusEl, grid, viewControls, importBtn, newFolderBtn, newDocBtn, sortMode, pageSizeVal } = el;
    grid.classList.remove("ej-sec-root-grid");
    viewControls.style.display = "inline-flex";
    importBtn.style.display = "none";
    newFolderBtn.style.display = "none";

    if (canWriteInSection()) {
      newDocBtn.style.display = "inline-flex";
      newDocBtn.onclick = () => openConstellationEditor(null, "");
    } else {
      newDocBtn.style.display = "none";
    }

    const docs = S.constellationsDocs || [];

    if (!S.activeConstAuthor) {
      titleEl.textContent = "Созвездия";
      subEl.textContent = "ЛИЧНЫЕ ХРОНИКИ И СВИДЕТЕЛЬСТВА ЗВЁЗДНЫХ";
      document.getElementById("ej-sec-pagination").style.display = "none";

      const byAuthor = new Map();
      docs.forEach(d => {
        const key = String(d.author || "unknown").toLowerCase();
        if (!byAuthor.has(key)) {
          byAuthor.set(key, {
            login: d.author || "unknown",
            avatar: d.avatar || `https://github.com/${encodeURIComponent(d.author || "unknown")}.png?size=96`,
            docs: [],
            latest: d.updatedAt || ""
          });
        }
        const entry = byAuthor.get(key);
        entry.docs.push(d);
        if (d.updatedAt && (!entry.latest || new Date(d.updatedAt) > new Date(entry.latest))) {
          entry.latest = d.updatedAt;
        }
      });

      const authors = Array.from(byAuthor.values());
      authors.sort((a, b) => {
        if (sortMode === "date-asc") return new Date(a.latest || 0) - new Date(b.latest || 0);
        if (sortMode === "name-asc") return S.getUserDisplayName(a.login).localeCompare(S.getUserDisplayName(b.login), "ru", { sensitivity: "base" });
        if (sortMode === "name-desc") return S.getUserDisplayName(b.login).localeCompare(S.getUserDisplayName(a.login), "ru", { sensitivity: "base" });
        return new Date(b.latest || 0) - new Date(a.latest || 0);
      });

      statusEl.textContent = `Авторов: ${authors.length} · Записей: ${docs.length}`;
      if (authors.length === 0) {
        grid.innerHTML = `<div class="ej-const-status" style="width:100%;text-align:center;">В «Созвездиях» пока нет записей.</div>`;
        return;
      }

      grid.innerHTML = authors.map(a => {
        const display = S.getUserDisplayName(a.login);
        const dt = a.latest ? new Date(a.latest).toLocaleDateString("ru-RU") : "";
        const preview = a.docs[0] ? a.docs[0].title : "";
        return `
          <div class="ej-card ej-const-author-card" data-const-author="${S.escapeHtml(a.login.toLowerCase())}" style="cursor:pointer;">
            <div class="ej-card-body">
              <div class="ej-const-author-head">
                <img class="ej-const-author-ava" src="${S.escapeHtml(a.avatar)}" alt="" />
                <div class="ej-const-author-info">
                  <div class="ej-card-title">${S.escapeHtml(display)}</div>
                  <div class="ej-const-meta">@${S.escapeHtml(a.login)} · записей: ${a.docs.length}${dt ? ` · обновлено ${dt}` : ""}</div>
                </div>
              </div>
              ${preview ? `<div class="ej-card-desc ej-const-author-preview">✦ ${S.escapeHtml(preview)}</div>` : ""}
            </div>
            <div class="ej-card-go">→</div>
          </div>
        `;
      }).join("");

      grid.querySelectorAll("[data-const-author]").forEach(card => {
        card.onclick = () => {
          S.activeConstAuthor = card.getAttribute("data-const-author");
          S.currentPage = 1;
          renderView();
        };
      });
      return;
    }

    const authorDocs = docs.filter(d => String(d.author || "").toLowerCase() === S.activeConstAuthor);
    const authorLogin = authorDocs[0] ? authorDocs[0].author : S.activeConstAuthor;
    titleEl.textContent = S.getUserDisplayName(authorLogin);
    subEl.textContent = `СОЗВЕЗДИЯ / @${authorLogin}`;

    const sorted = S.sortItems(authorDocs, sortMode);
    let slice = sorted;
    if (pageSizeVal !== "all") {
      const perPage = Number(pageSizeVal) || 12;
      const start = (S.currentPage - 1) * perPage;
      slice = sorted.slice(start, start + perPage);
    }

    statusEl.textContent = `Записей: ${sorted.length}`;
    renderPagination(sorted.length, pageSizeVal);

    if (slice.length === 0) {
      grid.innerHTML = `<div class="ej-const-status" style="width:100%;text-align:center;">Записей пока нет.</div>`;
      return;
    }

    grid.innerHTML = slice.map(d => {
      const dt = d.updatedAt ? new Date(d.updatedAt).toLocaleDateString("ru-RU") : "";
      return `
        <div class="ej-card" data-const-doc-id="${S.escapeHtml(d.id)}" style="cursor:pointer;">
          <div class="ej-card-body">
            <div class="ej-card-title">${S.escapeHtml(d.title)}</div>
            <div class="ej-const-meta">${S.escapeHtml(S.getUserDisplayName(d.author))}${dt ? ` · ${dt}` : ""}</div>
            ${renderTagChipsHtml(d.tags)}
          </div>
          <div class="ej-card-go">→</div>
        </div>
      `;
    }).join("");

    bindTagChipClicks(grid, false);

    grid.querySelectorAll("[data-const-doc-id]").forEach(card => {
      card.onclick = () => {
        const doc = authorDocs.find(x => x.id === card.getAttribute("data-const-doc-id"));
        if (doc) openDocReader(doc, { isConstellation: true });
      };
    });
  }

  function renderView() {
    const titleEl = document.getElementById("ej-sec-title");
    const subEl = document.getElementById("ej-sec-subtitle");
    const statusEl = document.getElementById("ej-sec-status");
    const grid = document.getElementById("ej-sec-grid");
    const backUpBtn = document.getElementById("ej-sec-back-up");
    const usersBtn = document.getElementById("ej-sec-users-btn");
    const manageBtn = document.getElementById("ej-sec-manage-btn");
    const viewControls = document.getElementById("ej-sec-view-controls");
    const importBtn = document.getElementById("ej-sec-import-btn");
    const newFolderBtn = document.getElementById("ej-sec-new-folder");
    const newDocBtn = document.getElementById("ej-sec-new-doc");
    const sortSel = document.getElementById("ej-sec-sort");
    const pageSizeSel = document.getElementById("ej-sec-pagesize");
    if (!grid) return;

    syncRolePreviewControl();

    const cols = S.getGridCols();
    S.applyGridCols(cols);
    const sortMode = sortSel ? sortSel.value : "date-desc";
    const pageSizeVal = pageSizeSel ? pageSizeSel.value : S.getPageSizeValue();
    const effAdmin = S.isEffectiveAdmin();

    const inConstellations = Boolean(S.activeConstellations);
    const sec = (!inConstellations && S.activeSectionId) ? (S.schema.sections || []).find(s => s.id === S.activeSectionId) : null;
    const fld = (sec && S.activeFolderId) ? (sec.folders || []).find(f => f.id === S.activeFolderId) : null;
    const sub = (fld && S.activeSubfolderId) ? (fld.subfolders || []).find(sf => sf.id === S.activeSubfolderId) : null;

    const toolbar = document.getElementById("ej-sec-toolbar");
    usersBtn.style.display = effAdmin ? "inline-flex" : "none";
    manageBtn.style.display = "none";

    const titleEditBtn = document.getElementById("ej-sec-title-edit");
    if (titleEditBtn) {
      if (!inConstellations && !sec && effAdmin) {
        titleEditBtn.style.display = "inline-flex";
        titleEditBtn.title = "Управление разделами";
        titleEditBtn.onclick = () => S.openManageSectionsModal();
      } else if (inConstellations || !sec) {
        titleEditBtn.style.display = "none";
        titleEditBtn.onclick = null;
      } else if (sub && S.canEditFolder(sub)) {
        titleEditBtn.style.display = "inline-flex";
        titleEditBtn.title = "Редактировать подпапку";
        titleEditBtn.onclick = () => S.openFolderFormModal(sec, sub, fld);
      } else if (fld && !sub && S.canEditFolder(fld)) {
        titleEditBtn.style.display = "inline-flex";
        titleEditBtn.title = "Редактировать папку";
        titleEditBtn.onclick = () => S.openFolderFormModal(sec, fld, null);
      } else if (!fld && effAdmin) {
        titleEditBtn.style.display = "inline-flex";
        titleEditBtn.title = "Редактировать раздел";
        titleEditBtn.onclick = () => S.openSectionFormModal(sec);
      } else {
        titleEditBtn.style.display = "none";
        titleEditBtn.onclick = null;
      }
    }

    if (backUpBtn) {
      backUpBtn.style.display = (inConstellations || sec) ? "inline-flex" : "none";
    }

    renderTagsDropdown();

    const searchInp = document.getElementById("ej-sec-search");
    const searchClr = document.getElementById("ej-sec-search-clear");
    if (searchInp && searchInp.value !== S.searchQuery) searchInp.value = S.searchQuery;
    if (searchClr) searchClr.style.display = (S.searchQuery || "").trim() ? "inline-flex" : "none";

    if (String(S.searchQuery || "").trim() || S.activeTag) {
      if (toolbar) toolbar.style.display = "";
      statusEl.style.display = "";
      renderSearchResultsView({
        statusEl, grid, viewControls, importBtn, newFolderBtn, newDocBtn,
        sortMode, pageSizeVal, scopeSec: sec, scopeFld: fld, scopeSub: sub, inConstellations
      });
      return;
    }

    if (inConstellations) {
      if (toolbar) toolbar.style.display = "";
      statusEl.style.display = "";
      renderConstellationsView({ titleEl, subEl, statusEl, grid, viewControls, importBtn, newFolderBtn, newDocBtn, sortMode, pageSizeVal });
      return;
    }

    if (!sec) {
      grid.classList.add("ej-sec-root-grid");
      titleEl.textContent = "Разделы";
      subEl.textContent = "АРХИВ И ПРОСТРАНСТВА ПУТИ";
      if (toolbar) toolbar.style.display = "none";
      viewControls.style.display = "none";
      importBtn.style.display = "none";
      newFolderBtn.style.display = "none";
      newDocBtn.style.display = "none";
      document.getElementById("ej-sec-pagination").style.display = "none";

      const secs = S.schema.sections || [];
      statusEl.textContent = "";
      statusEl.style.display = "none";
      grid.innerHTML = secs.map(s => {
        const isConst = isConstellationsSection(s);
        const cnt = isConst ? ` · записей: ${(S.constellationsDocs || []).length}` : (s.link ? "" : ` · записей: ${S.countDocsInSectionDeep(s.id)}`);
        return `
          <div class="ej-card ej-sec-card-centered ej-sec-cta-card" data-sec-id="${S.escapeHtml(s.id)}" style="cursor:pointer;">
            <div class="ej-card-body">
              <div class="ej-card-title">${S.escapeHtml(s.title)}</div>
              <div class="ej-card-desc">${S.escapeHtml(s.desc || "")}${cnt}</div>
            </div>
            <div class="ej-card-go">→</div>
          </div>
        `;
      }).join("");

      grid.querySelectorAll("[data-sec-id]").forEach(el => {
        el.onclick = () => {
          const target = secs.find(x => x.id === el.getAttribute("data-sec-id"));
          if (!target) return;
          if (isConstellationsSection(target)) {
            S.activeConstellations = true;
            S.activeConstAuthor = null;
            S.activeSectionId = null;
            S.activeFolderId = null;
            S.activeSubfolderId = null;
            S.currentPage = 1;
            if (location.hash !== "#constellations") history.replaceState(null, "", "#constellations");
            renderView();
            return;
          }
          if (target.link) {
            window.location.href = target.link;
            return;
          }
          S.activeSectionId = target.id;
          S.activeFolderId = null;
          S.activeSubfolderId = null;
          S.currentPage = 1;
          renderView();
        };
      });
      return;
    }

    if (toolbar) toolbar.style.display = "";
    grid.classList.remove("ej-sec-root-grid");
    viewControls.style.display = "inline-flex";

    if (!fld) {
      titleEl.textContent = sec.title;
      subEl.textContent = sec.desc || "ПАПКИ РАЗДЕЛА";
      importBtn.style.display = "none";
      newFolderBtn.style.display = S.canCreateInFolder() ? "inline-flex" : "none";
      newFolderBtn.textContent = "+ СОЗДАТЬ ПАПКУ";
      newFolderBtn.onclick = () => S.openFolderFormModal(sec, null, null);
      if (canWriteInSection()) {
        newDocBtn.style.display = "inline-flex";
        newDocBtn.onclick = () => openDocEditor(sec, null, null, null, "");
      } else {
        newDocBtn.style.display = "none";
      }

      const folders = S.sortItems(sec.folders || [], sortMode);
      const rootDocsAll = S.allDocs.filter(d => d.sectionId === sec.id && !d.folderId);
      const rootDocsSorted = S.sortItems(rootDocsAll, sortMode);
      statusEl.textContent = "";
      statusEl.style.display = "none";
      document.getElementById("ej-sec-pagination").style.display = "none";

      if (folders.length === 0 && rootDocsSorted.length === 0) {
        grid.innerHTML = `<div class="ej-const-status" style="width:100%;text-align:center;">В этом разделе пока нет папок и записей.</div>`;
        return;
      }

      let secHtml = folders.map(f => {
        const editable = S.canEditFolder(f);
        const fCount = S.countDocsInFolderDeep(sec.id, f.id);
        const canQuickDel = !editable && S.canCreateInFolder() && fCount === 0;
        return `
          <div class="ej-card ej-sec-card-centered" data-fld-id="${S.escapeHtml(f.id)}" style="cursor:pointer;">
            ${editable ? `<button type="button" class="ej-folder-edit-btn" data-edit-fld-id="${S.escapeHtml(f.id)}" title="Редактировать папку">✎</button>` : (canQuickDel ? `<button type="button" class="ej-folder-edit-btn ej-folder-del-btn" data-del-fld-id="${S.escapeHtml(f.id)}" title="Удалить пустую папку">✕</button>` : "")}
            <div class="ej-card-body">
              <div class="ej-card-title"><span class="ej-folder-diamond">◈</span> ${S.escapeHtml(f.title)}</div>
              <div class="ej-card-desc">${S.escapeHtml(f.desc || "")} · записей: ${fCount}</div>
            </div>
            <div class="ej-card-go">→</div>
          </div>
        `;
      }).join("");

      if (rootDocsSorted.length > 0) {
        secHtml += rootDocsSorted.map(d => {
          const dt = d.updatedAt ? new Date(d.updatedAt).toLocaleDateString("ru-RU") : "";
          return `
            <div class="ej-card" data-doc-id="${S.escapeHtml(d.id)}" style="cursor:pointer;">
              <div class="ej-card-body">
                <div class="ej-card-title">${S.escapeHtml(d.title)}</div>
                <div class="ej-const-meta">${S.escapeHtml(S.getUserDisplayName(d.author))}${dt ? ` · ${dt}` : ""}${d.partsCount > 1 ? ` · ${d.partsCount} ч.` : ""}</div>
                ${renderTagChipsHtml(d.tags)}
              </div>
              <div class="ej-card-go">→</div>
            </div>
          `;
        }).join("");
      }

      grid.innerHTML = secHtml;
      bindTagChipClicks(grid, false);

      grid.querySelectorAll("[data-edit-fld-id]").forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const target = folders.find(x => x.id === btn.getAttribute("data-edit-fld-id"));
          if (target) S.openFolderFormModal(sec, target, null);
        };
      });

      grid.querySelectorAll("[data-del-fld-id]").forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const target = folders.find(x => x.id === btn.getAttribute("data-del-fld-id"));
          if (target) S.openDeleteFolderFlow(sec, target, null);
        };
      });

      grid.querySelectorAll("[data-fld-id]").forEach(el => {
        el.onclick = () => {
          S.activeFolderId = el.getAttribute("data-fld-id");
          S.activeSubfolderId = null;
          S.currentPage = 1;
          renderView();
        };
      });

      grid.querySelectorAll("[data-doc-id]").forEach(el => {
        el.onclick = () => {
          const doc = rootDocsAll.find(d => d.id === el.getAttribute("data-doc-id"));
          if (doc) openDocReader(doc);
        };
      });
      return;
    }

    titleEl.textContent = sub ? sub.title : fld.title;
    subEl.textContent = sub ? `${sec.title} / ${fld.title}` : sec.title;

    importBtn.style.display = effAdmin ? "inline-flex" : "none";
    importBtn.onclick = () => S.openBulkImportModal(sec, fld, sub);

    if (!sub && S.canCreateInFolder()) {
      newFolderBtn.style.display = "inline-flex";
      newFolderBtn.textContent = "+ ПОДПАПКА";
      newFolderBtn.onclick = () => S.openFolderFormModal(sec, null, fld);
    } else {
      newFolderBtn.style.display = "none";
    }

    if (canWriteInSection()) {
      newDocBtn.style.display = "inline-flex";
      newDocBtn.onclick = () => openDocEditor(sec, fld, sub, null, "");
    } else {
      newDocBtn.style.display = "none";
    }

    const subfolders = !sub ? S.sortItems(fld.subfolders || [], sortMode) : [];
    const docsAll = S.allDocs.filter(d =>
      d.sectionId === sec.id &&
      d.folderId === fld.id &&
      (d.subfolderId || "") === (sub ? sub.id : "")
    );
    const docsSorted = S.sortItems(docsAll, sortMode);

    let docsSlice = docsSorted;
    if (pageSizeVal !== "all") {
      const perPage = Number(pageSizeVal) || 12;
      const start = (S.currentPage - 1) * perPage;
      docsSlice = docsSorted.slice(start, start + perPage);
    }

    statusEl.textContent = "";
    statusEl.style.display = "none";
    renderPagination(docsSorted.length, pageSizeVal);

    let html = "";
    if (subfolders.length > 0) {
      html += subfolders.map(sf => {
        const editable = S.canEditFolder(sf);
        const sfCount = S.countDocsInSubfolder(sec.id, fld.id, sf.id);
        const canQuickDel = !editable && S.canCreateInFolder() && sfCount === 0;
        return `
          <div class="ej-card ej-sec-card-centered" data-sub-id="${S.escapeHtml(sf.id)}" style="cursor:pointer;">
            ${editable ? `<button type="button" class="ej-folder-edit-btn" data-edit-sub-id="${S.escapeHtml(sf.id)}" title="Редактировать подпапку">✎</button>` : (canQuickDel ? `<button type="button" class="ej-folder-edit-btn ej-folder-del-btn" data-del-sub-id="${S.escapeHtml(sf.id)}" title="Удалить пустую подпапку">✕</button>` : "")}
            <div class="ej-card-body">
              <div class="ej-card-title"><span class="ej-folder-diamond">◇</span> ${S.escapeHtml(sf.title)}</div>
              <div class="ej-card-desc">${S.escapeHtml(sf.desc || "")} · записей: ${sfCount}</div>
            </div>
            <div class="ej-card-go">→</div>
          </div>
        `;
      }).join("");
    }
    if (docsSlice.length > 0) {
      html += docsSlice.map(d => {
        const dt = d.updatedAt ? new Date(d.updatedAt).toLocaleDateString("ru-RU") : "";
        return `
          <div class="ej-card" data-doc-id="${S.escapeHtml(d.id)}" style="cursor:pointer;">
            <div class="ej-card-body">
              <div class="ej-card-title">${S.escapeHtml(d.title)}</div>
              <div class="ej-const-meta">${S.escapeHtml(S.getUserDisplayName(d.author))}${dt ? ` · ${dt}` : ""}${d.partsCount > 1 ? ` · ${d.partsCount} ч.` : ""}</div>
              ${renderTagChipsHtml(d.tags)}
            </div>
            <div class="ej-card-go">→</div>
          </div>
        `;
      }).join("");
    }
    if (!html) {
      html = `<div class="ej-const-status" style="width:100%;text-align:center;">Пока пусто.</div>`;
    }
    grid.innerHTML = html;
    bindTagChipClicks(grid, false);

    grid.querySelectorAll("[data-edit-sub-id]").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const target = subfolders.find(x => x.id === btn.getAttribute("data-edit-sub-id"));
        if (target) S.openFolderFormModal(sec, target, fld);
      };
    });

    grid.querySelectorAll("[data-del-sub-id]").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const target = subfolders.find(x => x.id === btn.getAttribute("data-del-sub-id"));
        if (target) S.openDeleteFolderFlow(sec, target, fld);
      };
    });

    grid.querySelectorAll("[data-sub-id]").forEach(el => {
      el.onclick = () => {
        S.activeSubfolderId = el.getAttribute("data-sub-id");
        S.currentPage = 1;
        renderView();
      };
    });
    grid.querySelectorAll("[data-doc-id]").forEach(el => {
      el.onclick = () => {
        const doc = docsAll.find(d => d.id === el.getAttribute("data-doc-id"));
        if (doc) openDocReader(doc);
      };
    });
  }

  function boot() {
    S.openModal = openModal;
    S.closeModal = closeModal;
    S.openDocEditor = openDocEditor;
    S.renderView = renderView;

    if (location.hash === "#constellations") {
      S.activeConstellations = true;
      S.activeConstAuthor = null;
    }

    S.initReaderPrefs();

    const closeBtn = document.getElementById("ej-sec-modal-close");
    if (closeBtn) closeBtn.onclick = closeModal;
    const modal = document.getElementById("ej-sec-modal");
    if (modal) modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

    const roleSel = document.getElementById("ej-sec-role-preview");
    if (roleSel) {
      roleSel.onchange = () => S.setViewRole(roleSel.value);
    }

    const searchInp = document.getElementById("ej-sec-search");
    const searchClr = document.getElementById("ej-sec-search-clear");
    if (searchInp) {
      let srchTimer = null;
      searchInp.addEventListener("input", () => {
        S.searchQuery = searchInp.value || "";
        if (searchClr) searchClr.style.display = S.searchQuery.trim() ? "inline-flex" : "none";
        clearTimeout(srchTimer);
        srchTimer = setTimeout(() => {
          S.currentPage = 1;
          renderView();
        }, 120);
      });
    }
    if (searchClr) {
      searchClr.onclick = () => {
        S.searchQuery = "";
        S.activeTag = "";
        if (searchInp) searchInp.value = "";
        searchClr.style.display = "none";
        S.currentPage = 1;
        renderView();
        if (searchInp) searchInp.focus();
      };
    }

    const tagsBtn = document.getElementById("ej-sec-tags-btn");
    const tagsMenu = document.getElementById("ej-sec-tags-menu");
    if (tagsBtn && tagsMenu) {
      tagsBtn.onclick = (e) => {
        e.stopPropagation();
        const isOpen = tagsMenu.style.display !== "none";
        if (isOpen) {
          tagsMenu.style.display = "none";
          tagsBtn.setAttribute("aria-expanded", "false");
        } else {
          renderTagsDropdown();
          tagsMenu.style.display = "flex";
          tagsBtn.setAttribute("aria-expanded", "true");
        }
      };
      document.addEventListener("click", (e) => {
        if (tagsMenu.style.display !== "none" && !tagsMenu.contains(e.target) && e.target !== tagsBtn) {
          tagsMenu.style.display = "none";
          tagsBtn.setAttribute("aria-expanded", "false");
        }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && tagsMenu.style.display !== "none") {
          tagsMenu.style.display = "none";
          tagsBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    const homeLink = document.getElementById("ej-sec-home-link");
    if (homeLink) {
      homeLink.onclick = (e) => {
        const isAtRootSections =
          !S.activeConstellations &&
          !S.activeSectionId &&
          !S.activeFolderId &&
          !S.activeSubfolderId &&
          !String(S.searchQuery || "").trim() &&
          !S.activeTag;
        if (isAtRootSections) {
          e.preventDefault();
          window.location.href = "/";
          return false;
        }
        e.preventDefault();
        S.searchQuery = "";
        S.activeTag = "";
        if (searchInp) searchInp.value = "";
        if (searchClr) searchClr.style.display = "none";
        S.activeConstellations = false;
        S.activeConstAuthor = null;
        S.activeSectionId = null;
        S.activeFolderId = null;
        S.activeSubfolderId = null;
        S.currentPage = 1;
        if (location.hash === "#constellations") history.replaceState(null, "", location.pathname);
        renderView();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return false;
      };
    }

    const backUpBtn = document.getElementById("ej-sec-back-up");
    if (backUpBtn) {
      backUpBtn.onclick = () => {
        S.searchQuery = "";
        S.activeTag = "";
        if (searchInp) searchInp.value = "";
        if (searchClr) searchClr.style.display = "none";
        if (S.activeConstellations) {
          if (S.activeConstAuthor) {
            S.activeConstAuthor = null;
          } else {
            S.activeConstellations = false;
            if (location.hash === "#constellations") history.replaceState(null, "", location.pathname);
          }
        } else if (S.activeSubfolderId) {
          S.activeSubfolderId = null;
        } else if (S.activeFolderId) {
          S.activeFolderId = null;
        } else if (S.activeSectionId) {
          S.activeSectionId = null;
        }
        S.currentPage = 1;
        renderView();
      };
    }

    const usersBtn = document.getElementById("ej-sec-users-btn");
    if (usersBtn) usersBtn.onclick = () => S.openUsersModal();

    const manageBtn = document.getElementById("ej-sec-manage-btn");
    if (manageBtn) manageBtn.onclick = () => S.openManageSectionsModal();

    const sortSel = document.getElementById("ej-sec-sort");
    if (sortSel) sortSel.onchange = () => { S.currentPage = 1; renderView(); };

    const colsSel = document.getElementById("ej-sec-cols");
    if (colsSel) {
      colsSel.value = String(S.getGridCols());
      colsSel.onchange = () => {
        localStorage.setItem("ej_sec_cols", colsSel.value);
        S.applyGridCols(Number(colsSel.value));
      };
    }

    const pageSizeSel = document.getElementById("ej-sec-pagesize");
    if (pageSizeSel) {
      pageSizeSel.value = S.getPageSizeValue();
      pageSizeSel.onchange = () => {
        localStorage.setItem("ej_sec_page_size", pageSizeSel.value);
        S.currentPage = 1;
        renderView();
      };
    }

    S.initAuth().then(() => S.loadAllData());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
