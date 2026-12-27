(function() {
  const S = window.EJ_SEC;
  if (!S) return;

  function openUsersModal() {
    const effUser = S.getEffectiveUser();
    if (!effUser || !S.isEffectiveAdmin()) return;
    const isEffOwner = S.isEffectiveOwner();
    const allUsers = Array.from(S.usersDirectory.values()).sort((a, b) => {
      const aRank = S.isOwnerLogin(a.login) ? 4 : (S.isLockedAdminLogin(a.login) ? 3 : (S.isAdminLogin(a.login) ? 2 : (S.isBannedLogin(a.login) ? -1 : 0)));
      const bRank = S.isOwnerLogin(b.login) ? 4 : (S.isLockedAdminLogin(b.login) ? 3 : (S.isAdminLogin(b.login) ? 2 : (S.isBannedLogin(b.login) ? -1 : 0)));
      if (aRank !== bRank) return bRank - aRank;
      return new Date(b.lastSeen || 0) - new Date(a.lastSeen || 0);
    });

    const onlineCount = allUsers.filter(u => S.formatLastSeen(u.lastSeen).online).length;
    const bannedCount = allUsers.filter(u => S.isBannedLogin(u.login)).length;

    const rowsHtml = allUsers.map(u => {
      const login = u.login;
      const lower = login.toLowerCase();
      const display = S.getUserDisplayName(login);
      const seen = S.formatLastSeen(u.lastSeen);
      const isOwner = S.isOwnerLogin(login);
      const isAdm = S.isAdminLogin(login);
      const isLocked = S.isLockedAdminLogin(login);
      const isBanned = S.isBannedLogin(login);
      const cannotDemote = isLocked && !isEffOwner;
      const avatar = u.avatar || `https://github.com/${encodeURIComponent(login)}.png?size=64`;
      return `
        <div class="ej-u-row ${isBanned ? "is-banned" : ""}" data-login="${S.escapeHtml(login)}">
          <div class="ej-u-info">
            <img class="ej-u-ava" src="${S.escapeHtml(avatar)}" alt="" />
            <div class="ej-u-meta">
              <div class="ej-u-name">
                <span>${S.escapeHtml(display)}</span>
                ${isOwner ? '<span class="ej-role-badge ej-role-owner">★ Владелец</span>' : ''}
                ${!isOwner && isAdm ? `<span class="ej-role-badge ej-role-admin">${isLocked ? '👑 ' : '✦ '}Админ</span>` : ''}
                ${isBanned ? '<span class="ej-role-badge ej-role-banned">✕ Забанен</span>' : ''}
              </div>
              <div class="ej-u-seen">
                <span>@${S.escapeHtml(login)}</span>
                <span>·</span>
                <span class="ej-status-dot ${seen.online ? "is-online" : ""}"></span>
                <span class="${seen.online ? "ej-u-online-txt" : ""}">${S.escapeHtml(seen.text)}</span>
              </div>
            </div>
          </div>
          <div class="ej-u-controls">
            <input type="text" class="ej-const-select ej-u-name-input" data-login="${S.escapeHtml(lower)}" value="${S.escapeHtml((S.schema.userNames && S.schema.userNames[lower]) || '')}" placeholder="Псевдоним" />
            ${isOwner ? '' : `
              <label class="ej-u-chk-label ${cannotDemote ? 'is-disabled' : ''}" title="${cannotDemote ? 'Зафиксирован владельцем — снять может только владелец' : 'Права администратора'}">
                <input type="checkbox" class="ej-u-adm-chk" data-login="${S.escapeHtml(login)}" ${isAdm ? 'checked' : ''} ${cannotDemote ? 'disabled data-locked="1"' : ''} />
                <span>Админ</span>
              </label>
              ${isEffOwner ? `
                <button type="button" class="ej-u-crown-btn ${isLocked ? 'is-active' : ''}" data-login="${S.escapeHtml(login)}" title="${isLocked ? 'Снять фиксацию (другие админы смогут снять права)' : 'Зафиксировать админа (снять права сможет только владелец)'}" ${!isAdm ? 'disabled' : ''}>👑</button>
              ` : (isLocked ? '<span class="ej-u-crown-static" title="Зафиксирован владельцем">👑</span>' : '')}
              <label class="ej-u-chk-label ej-u-ban-label ${isAdm ? 'is-disabled' : ''}" title="${isAdm ? 'Нельзя забанить администратора — сначала снимите права' : 'Забанить участника'}">
                <input type="checkbox" class="ej-u-ban-chk" data-login="${S.escapeHtml(login)}" ${isBanned ? 'checked' : ''} ${isAdm ? 'disabled' : ''} />
                <span>Бан</span>
              </label>
            `}
          </div>
        </div>
      `;
    }).join("");

    S.openModal(`
      <h2 class="ej-reader-title" style="margin-bottom:0.45rem;">✦ Участники и роли</h2>
      <div class="ej-const-meta ej-u-summary" style="margin-bottom:0.9rem;">
        Всего: <strong>${allUsers.length}</strong> · Онлайн: <strong>${onlineCount}</strong>${bannedCount ? ` · Забанено: <strong>${bannedCount}</strong>` : ""}
      </div>
      <div class="ej-u-toolbar">
        <input id="ej-u-add-login" type="text" class="ej-const-select ej-u-add-input" placeholder="GitHub логин участника" />
        <button id="ej-u-add-btn" class="ej-action-btn" type="button">+ Добавить</button>
        <button id="ej-u-refresh-btn" class="ej-action-btn" type="button" title="Загрузить свежий список из GitHub">↻ Обновить</button>
      </div>
      <div id="ej-u-status" class="ej-const-meta" style="margin-bottom:0.5rem;min-height:1em;"></div>
      <div class="ej-u-list">
        ${rowsHtml || '<div class="ej-u-empty">Пока нет участников</div>'}
      </div>
      <div class="ej-u-footer">
        <button id="ej-u-cancel" class="ej-action-btn" type="button">Закрыть</button>
        <button id="ej-u-save" class="ej-action-btn ej-btn-primary" type="button">Сохранить изменения</button>
      </div>
    `);

    document.getElementById("ej-u-cancel").onclick = () => S.closeModal();
    document.getElementById("ej-u-add-btn").onclick = () => {
      const inp = document.getElementById("ej-u-add-login");
      const val = String(inp.value || "").trim().replace(/^@/, "");
      if (!val || S.isBotAccount(val)) return;
      S.upsertUserRecord(val, "", null, false);
      openUsersModal();
    };
    document.getElementById("ej-u-refresh-btn").onclick = async () => {
      const refBtn = document.getElementById("ej-u-refresh-btn");
      const stEl = document.getElementById("ej-u-status");
      refBtn.disabled = true;
      refBtn.textContent = "Обновление...";
      if (stEl) stEl.textContent = "Загрузка свежего списка участников...";
      try {
        await S.loadAllData({ forceRefresh: true });
        openUsersModal();
      } catch (e) {
        if (stEl) stEl.textContent = "Ошибка обновления: " + e.message;
        refBtn.disabled = false;
        refBtn.textContent = "↻ Обновить";
      }
    };

    document.querySelectorAll(".ej-u-crown-btn").forEach(btn => {
      btn.onclick = () => {
        if (btn.disabled) return;
        btn.classList.toggle("is-active");
      };
    });

    document.querySelectorAll(".ej-u-adm-chk").forEach(chk => {
      chk.onchange = () => {
        const row = chk.closest(".ej-u-row");
        if (!row) return;
        const banChk = row.querySelector(".ej-u-ban-chk");
        const banLbl = row.querySelector(".ej-u-ban-label");
        const crownBtn = row.querySelector(".ej-u-crown-btn");
        if (chk.checked) {
          if (banChk) {
            banChk.checked = false;
            banChk.disabled = true;
          }
          if (banLbl) banLbl.classList.add("is-disabled");
          row.classList.remove("is-banned");
          if (crownBtn) crownBtn.disabled = false;
        } else {
          if (banChk) banChk.disabled = false;
          if (banLbl) banLbl.classList.remove("is-disabled");
          if (crownBtn) {
            crownBtn.classList.remove("is-active");
            crownBtn.disabled = true;
          }
        }
      };
    });

    document.querySelectorAll(".ej-u-ban-chk").forEach(chk => {
      chk.onchange = () => {
        const row = chk.closest(".ej-u-row");
        if (!row) return;
        const admChk = row.querySelector(".ej-u-adm-chk");
        if (admChk && admChk.checked) {
          chk.checked = false;
          return;
        }
        row.classList.toggle("is-banned", chk.checked);
      };
    });

    document.getElementById("ej-u-save").onclick = async () => {
      const btn = document.getElementById("ej-u-save");
      btn.disabled = true;
      btn.textContent = "Сохранение...";
      const newNames = {};
      document.querySelectorAll(".ej-u-name-input").forEach(inp => {
        const key = inp.getAttribute("data-login");
        const val = String(inp.value || "").trim();
        if (key && val) newNames[key] = val;
      });
      const newAdmins = [];
      const adminSet = new Set();
      document.querySelectorAll(".ej-u-adm-chk").forEach(chk => {
        if (chk.checked) {
          const lg = chk.getAttribute("data-login");
          newAdmins.push(lg);
          adminSet.add(lg.toLowerCase());
        }
      });
      const newLocked = isEffOwner ? [] : [...(S.schema.lockedAdmins || [])];
      if (isEffOwner) {
        document.querySelectorAll(".ej-u-crown-btn").forEach(cb => {
          const lg = cb.getAttribute("data-login");
          if (cb.classList.contains("is-active") && adminSet.has(lg.toLowerCase())) {
            newLocked.push(lg);
          }
        });
      }
      const newBanned = [];
      document.querySelectorAll(".ej-u-ban-chk").forEach(chk => {
        if (chk.checked) {
          const lg = chk.getAttribute("data-login");
          if (!adminSet.has(lg.toLowerCase())) newBanned.push(lg);
        }
      });
      try {
        await S.applySchemaMutation((next) => {
          next.userNames = newNames;
          next.admins = newAdmins;
          next.lockedAdmins = newLocked;
          next.banned = newBanned;
        }, "Список участников обновлён");
        S.closeModal();
      } catch (e) {
        alert("Ошибка сохранения: " + e.message);
        btn.disabled = false;
        btn.textContent = "Сохранить изменения";
      }
    };
  }

  function openManageSectionsModal() {
    if (!S.getEffectiveUser() || !S.isEffectiveAdmin()) return;
    const secs = S.schema.sections || [];
    const listHtml = secs.map((sec, idx) => {
      const isConst = sec.link === "/constellations" || sec.id === "sec_constellations";
      const docsCount = isConst ? (S.constellationsDocs || []).length : S.countDocsInSectionDeep(sec.id);
      const fldCount = (sec.folders || []).length;
      return `
        <div style="display:flex;align-items:center;gap:0.65rem;padding:0.65rem;border-bottom:1px solid var(--ej-r-border);flex-wrap:wrap;">
          <div style="flex:1;min-width:160px;">
            <div style="font-size:0.95rem;color:var(--ej-r-heading);font-weight:600;">${S.escapeHtml(sec.title)}</div>
            <div style="font-size:0.75rem;color:var(--ej-r-muted);">
              ${isConst ? `По авторам · Записей: ${docsCount}` : (sec.link ? `Ссылка: ${S.escapeHtml(sec.link)}` : `Папок: ${fldCount} · Записей: ${docsCount}`)}
            </div>
          </div>
          <button class="ej-action-btn ej-sec-up" data-idx="${idx}" ${idx === 0 ? "disabled" : ""} title="Вверх" style="padding:0.35rem 0.55rem;">↑</button>
          <button class="ej-action-btn ej-sec-down" data-idx="${idx}" ${idx === secs.length - 1 ? "disabled" : ""} title="Вниз" style="padding:0.35rem 0.55rem;">↓</button>
          <button class="ej-action-btn ej-sec-edit" data-id="${S.escapeHtml(sec.id)}" style="padding:0.35rem 0.6rem;">✎</button>
          <button class="ej-action-btn ej-sec-del" data-id="${S.escapeHtml(sec.id)}" style="padding:0.35rem 0.6rem;border-color:#e06c75;color:#e06c75;">✕</button>
        </div>
      `;
    }).join("");

    S.openModal(`
      <h2 class="ej-reader-title" style="margin-bottom:0.6rem;">⚙ Управление разделами</h2>
      <div style="max-height:320px;overflow-y:auto;border:1px solid var(--ej-r-border);border-radius:4px;margin-bottom:1rem;background:var(--ej-r-quote-bg);">
        ${listHtml || '<div style="padding:1rem;color:var(--ej-r-muted);text-align:center;">Разделов пока нет</div>'}
      </div>
      <div style="display:flex;justify-content:space-between;gap:0.6rem;flex-wrap:wrap;">
        <button id="ej-msec-add" class="ej-action-btn ej-btn-primary" type="button">+ Создать раздел</button>
        <button id="ej-msec-close" class="ej-action-btn" type="button">Закрыть</button>
      </div>
    `);

    document.getElementById("ej-msec-close").onclick = () => S.closeModal();
    document.getElementById("ej-msec-add").onclick = () => openSectionFormModal(null);

    document.querySelectorAll(".ej-sec-edit").forEach(btn => {
      btn.onclick = () => {
        const sec = (S.schema.sections || []).find(s => s.id === btn.getAttribute("data-id"));
        if (sec) openSectionFormModal(sec);
      };
    });
    document.querySelectorAll(".ej-sec-up").forEach(btn => {
      btn.onclick = async () => {
        const i = Number(btn.getAttribute("data-idx"));
        if (i <= 0) return;
        await S.applySchemaMutation((next) => {
          const arr = next.sections;
          [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]];
        }, "Порядок разделов изменён", openManageSectionsModal);
        openManageSectionsModal();
      };
    });
    document.querySelectorAll(".ej-sec-down").forEach(btn => {
      btn.onclick = async () => {
        const i = Number(btn.getAttribute("data-idx"));
        await S.applySchemaMutation((next) => {
          const arr = next.sections;
          if (i < arr.length - 1) [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        }, "Порядок разделов изменён", openManageSectionsModal);
        openManageSectionsModal();
      };
    });
    document.querySelectorAll(".ej-sec-del").forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute("data-id");
        const sec = (S.schema.sections || []).find(s => s.id === id);
        if (!sec) return;
        openDeleteSectionFlow(sec, { returnToManage: true });
      };
    });
  }

  function openSectionFormModal(existing = null) {
    const isEffOwner = S.isEffectiveOwner();
    const isLocked = Boolean(existing && existing.locked);
    S.openModal(`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.6rem;margin-bottom:0.8rem;">
        <h2 class="ej-reader-title" style="margin:0;">${existing ? "Редактировать раздел" : "Новый раздел"}</h2>
        ${existing && isEffOwner ? `<button id="ej-sf-crown" type="button" class="ej-u-crown-btn ${isLocked ? "is-active" : ""}" title="${isLocked ? "Снять защиту (администраторы смогут менять и удалять раздел)" : "Зафиксировать владельцем (администраторы не смогут переименовывать и удалять раздел)"}">👑</button>` : ""}
      </div>
      <div style="display:flex;flex-direction:column;gap:0.75rem;margin-bottom:1rem;">
        <div>
          <label class="ej-sort-label" style="display:block;margin-bottom:0.3rem;">Название раздела:</label>
          <input id="ej-sf-title" type="text" class="ej-const-select" style="width:100%;" value="${S.escapeHtml(existing ? existing.title : "")}" placeholder="Например: Библиотека" />
        </div>
        <div>
          <label class="ej-sort-label" style="display:block;margin-bottom:0.3rem;">Описание:</label>
          <textarea id="ej-sf-desc" class="ej-const-select" style="width:100%;height:70px;padding:0.5rem;resize:vertical;">${S.escapeHtml(existing ? (existing.desc || "") : "")}</textarea>
        </div>
        <div>
          <label class="ej-sort-label" style="display:block;margin-bottom:0.3rem;">Внешняя ссылка (необязательно, напр. /constellations):</label>
          <input id="ej-sf-link" type="text" class="ej-const-select" style="width:100%;" value="${S.escapeHtml(existing ? (existing.link || "") : "")}" placeholder="Оставьте пустым для раздела с папками" />
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;gap:0.6rem;flex-wrap:wrap;">
        <div>
          ${existing ? `<button id="ej-sf-del" class="ej-action-btn" type="button" style="border-color:#e06c75;color:#e06c75;">✕ Удалить</button>` : ""}
        </div>
        <div style="display:flex;gap:0.6rem;">
          <button id="ej-sf-cancel" class="ej-action-btn" type="button">Назад</button>
          <button id="ej-sf-save" class="ej-action-btn ej-btn-primary" type="button">${existing ? "Сохранить" : "Создать"}</button>
        </div>
      </div>
    `);

    const crownBtn = document.getElementById("ej-sf-crown");
    if (crownBtn) {
      crownBtn.onclick = () => crownBtn.classList.toggle("is-active");
    }
    if (existing) {
      document.getElementById("ej-sf-del").onclick = () => openDeleteSectionFlow(existing, { returnToManage: false });
    }
    document.getElementById("ej-sf-cancel").onclick = () => openManageSectionsModal();
    document.getElementById("ej-sf-save").onclick = async () => {
      if (existing && !isEffOwner && existing.locked) {
        S.denyInsufficientRights();
        return;
      }
      const title = String(document.getElementById("ej-sf-title").value || "").trim();
      const desc = String(document.getElementById("ej-sf-desc").value || "").trim();
      const link = String(document.getElementById("ej-sf-link").value || "").trim();
      const lockState = isEffOwner && crownBtn ? crownBtn.classList.contains("is-active") : isLocked;
      if (!title) return alert("Введите название раздела.");
      await S.applySchemaMutation((next) => {
        if (existing) {
          const target = (next.sections || []).find(s => s.id === existing.id);
          if (target) {
            target.title = title;
            target.desc = desc;
            target.link = link || undefined;
            if (isEffOwner) {
              if (lockState) target.locked = true;
              else delete target.locked;
            }
            delete target.span;
            delete target.publicWrite;
          }
        } else {
          next.sections = next.sections || [];
          next.sections.push({
            id: S.genId("sec"),
            type: "section",
            title,
            desc,
            ...(link ? { link } : {}),
            folders: []
          });
        }
      }, existing ? `Раздел «${title}» обновлён` : `Раздел «${title}» создан`);
      openManageSectionsModal();
    };
  }

  function openFolderFormModal(sec, existing = null, parentFolder = null) {
    const effUser = S.getEffectiveUser();
    if (!effUser) return;
    if (sec && (sec.link === "/constellations" || sec.id === "sec_constellations")) return;
    if (existing && !S.canEditFolder(existing)) {
      alert("Недостаточно прав для редактирования этой папки.");
      return;
    }
    if (!existing && !S.canCreateInFolder()) {
      alert("Доступ к созданию папок ограничен.");
      return;
    }

    const isEffOwner = S.isEffectiveOwner();
    const isLocked = Boolean(existing && existing.locked);
    const isSub = Boolean(parentFolder);
    const labelKind = isSub ? "подпапку" : "папку";

    S.openModal(`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.6rem;margin-bottom:0.8rem;">
        <h2 class="ej-reader-title" style="margin:0;">${existing ? `Редактировать ${labelKind}` : `Создать ${labelKind}`}</h2>
        ${existing && isEffOwner ? `<button id="ej-ff-crown" type="button" class="ej-u-crown-btn ${isLocked ? "is-active" : ""}" title="${isLocked ? "Снять защиту (администраторы смогут менять и удалять)" : "Зафиксировать владельцем (администраторы не смогут переименовывать и удалять)"}">👑</button>` : ""}
      </div>
      <div style="display:flex;flex-direction:column;gap:0.75rem;margin-bottom:1rem;">
        <div>
          <label class="ej-sort-label" style="display:block;margin-bottom:0.3rem;">Название:</label>
          <input id="ej-ff-title" type="text" class="ej-const-select" style="width:100%;" value="${S.escapeHtml(existing ? existing.title : "")}" placeholder="Название" />
        </div>
        <div>
          <label class="ej-sort-label" style="display:block;margin-bottom:0.3rem;">Описание:</label>
          <textarea id="ej-ff-desc" class="ej-const-select" style="width:100%;height:70px;padding:0.5rem;resize:vertical;">${S.escapeHtml(existing ? (existing.desc || "") : "")}</textarea>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;gap:0.6rem;flex-wrap:wrap;">
        <div>
          ${existing ? `<button id="ej-ff-del" class="ej-action-btn" type="button" style="border-color:#e06c75;color:#e06c75;">✕ Удалить</button>` : ""}
        </div>
        <div style="display:flex;gap:0.6rem;">
          <button id="ej-ff-cancel" class="ej-action-btn" type="button">Отмена</button>
          <button id="ej-ff-save" class="ej-action-btn ej-btn-primary" type="button">${existing ? "Сохранить" : "Создать"}</button>
        </div>
      </div>
    `);

    const crownBtn = document.getElementById("ej-ff-crown");
    if (crownBtn) {
      crownBtn.onclick = () => crownBtn.classList.toggle("is-active");
    }
    document.getElementById("ej-ff-cancel").onclick = () => S.closeModal();
    if (existing) {
      document.getElementById("ej-ff-del").onclick = () => openDeleteFolderFlow(sec, existing, parentFolder);
    }

    document.getElementById("ej-ff-save").onclick = async () => {
      if (existing && !isEffOwner && existing.locked) {
        S.denyInsufficientRights();
        return;
      }
      const title = String(document.getElementById("ej-ff-title").value || "").trim();
      const desc = String(document.getElementById("ej-ff-desc").value || "").trim();
      const lockState = isEffOwner && crownBtn ? crownBtn.classList.contains("is-active") : isLocked;
      if (!title) return alert("Введите название.");
      await S.applySchemaMutation((next) => {
        const sTarget = (next.sections || []).find(s => s.id === sec.id);
        if (!sTarget) return;
        sTarget.folders = sTarget.folders || [];
        if (isSub) {
          const fTarget = sTarget.folders.find(f => f.id === parentFolder.id);
          if (!fTarget) return;
          fTarget.subfolders = fTarget.subfolders || [];
          if (existing) {
            const subT = fTarget.subfolders.find(sf => sf.id === existing.id);
            if (subT) {
              subT.title = title;
              subT.desc = desc;
              if (isEffOwner) {
                if (lockState) subT.locked = true;
                else delete subT.locked;
              }
            }
          } else {
            fTarget.subfolders.push({ id: S.genId("sub"), title, desc, author: effUser.login, createdAt: new Date().toISOString() });
          }
        } else {
          if (existing) {
            const fTarget = sTarget.folders.find(f => f.id === existing.id);
            if (fTarget) {
              fTarget.title = title;
              fTarget.desc = desc;
              if (isEffOwner) {
                if (lockState) fTarget.locked = true;
                else delete fTarget.locked;
              }
            }
          } else {
            sTarget.folders.push({ id: S.genId("fld"), title, desc, author: effUser.login, createdAt: new Date().toISOString(), subfolders: [] });
          }
        }
      }, existing ? `Обновлено: «${title}»` : `Создано: «${title}»`);
      S.closeModal();
    };
  }

  async function openDeleteFolderFlow(sec, existing, parentFolder = null) {
    const effUser = S.getEffectiveUser();
    if (!effUser || !existing) return;
    const isEffAdmin = S.isEffectiveAdmin();
    if (!isEffAdmin && S.isBannedLogin(effUser.login)) {
      alert("Доступ к удалению папок ограничен.");
      return;
    }
    if (!S.isEffectiveOwner() && S.folderHasLockedInside(sec, existing, parentFolder)) {
      S.denyInsufficientRights();
      return;
    }

    const isSub = Boolean(parentFolder);
    const labelKind = isSub ? "подпапку" : "папку";
    const subCount = (!isSub && Array.isArray(existing.subfolders)) ? existing.subfolders.length : 0;
    const docsInside = S.allDocs.filter(d => {
      if (d.sectionId !== sec.id) return false;
      if (isSub) return d.folderId === parentFolder.id && (d.subfolderId || "") === existing.id;
      return d.folderId === existing.id;
    });

    const removeFromSchema = async () => {
      await S.applySchemaMutation((next) => {
        const sTarget = (next.sections || []).find(s => s.id === sec.id);
        if (!sTarget) return;
        if (isSub) {
          const fTarget = (sTarget.folders || []).find(f => f.id === parentFolder.id);
          if (fTarget) fTarget.subfolders = (fTarget.subfolders || []).filter(sf => sf.id !== existing.id);
        } else {
          sTarget.folders = (sTarget.folders || []).filter(f => f.id !== existing.id);
        }
      }, `Удалено: «${existing.title}»`);
      if (isSub && S.activeSubfolderId === existing.id) S.activeSubfolderId = null;
      if (!isSub && S.activeFolderId === existing.id) { S.activeFolderId = null; S.activeSubfolderId = null; }
    };

    if (docsInside.length === 0) {
      const subNote = subCount > 0 ? ` (вместе с пустыми подпапками: ${subCount})` : "";
      if (!confirm(`Удалить ${labelKind} «${existing.title}»${subNote}?`)) return;
      try {
        await removeFromSchema();
        S.closeModal();
      } catch (e) {
        alert("Ошибка удаления: " + e.message);
      }
      return;
    }

    const myLogin = String(effUser.login || "").toLowerCase();
    const foreignDocs = docsInside.filter(d => String(d.author || "").toLowerCase() !== myLogin);
    if (!isEffAdmin && foreignDocs.length > 0) {
      S.openModal(`
        <h2 class="ej-reader-title" style="margin-bottom:0.65rem;">Удаление запрещено</h2>
        <div class="ej-const-meta" style="margin-bottom:1.1rem;line-height:1.55;">
          Нельзя удалить ${labelKind} <strong>«${S.escapeHtml(existing.title)}»</strong>: внутри есть чужие записи (<strong>${foreignDocs.length}</strong> из ${docsInside.length}).<br />
          Обычный участник может удалить только пустую папку либо папку, в которой все записи принадлежат ему.
        </div>
        <div style="display:flex;justify-content:flex-end;">
          <button id="ej-df-close" class="ej-action-btn" type="button">Понятно</button>
        </div>
      `);
      document.getElementById("ej-df-close").onclick = () => S.closeModal();
      return;
    }

    const expectedName = String(existing.title || "").trim();
    S.openModal(`
      <h2 class="ej-reader-title" style="margin-bottom:0.6rem;color:#f39ca3;">Удалить ${labelKind} вместе с содержимым</h2>
      <div class="ej-const-meta" style="margin-bottom:0.9rem;line-height:1.55;">
        В ${isSub ? "подпапке" : "папке"} <strong>«${S.escapeHtml(existing.title)}»</strong> найдено записей: <strong>${docsInside.length}</strong>${subCount ? ` · подпапок: <strong>${subCount}</strong>` : ""}.<br />
        Все записи будут удалены навсегда. Для подтверждения введите название ${isSub ? "подпапки" : "папки"}:
      </div>
      <input id="ej-df-confirm-input" type="text" class="ej-const-select" style="width:100%;margin-bottom:0.85rem;box-sizing:border-box;" placeholder="${S.escapeHtml(expectedName)}" />
      <div id="ej-df-progress-box" style="display:none;margin-bottom:0.85rem;">
        <div class="ej-del-progress-wrap">
          <div id="ej-df-progress-bar" class="ej-del-progress-bar" style="width:0%;"></div>
        </div>
        <div id="ej-df-status" class="ej-const-meta" style="margin-top:0.4rem;">Подготовка...</div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:0.6rem;flex-wrap:wrap;">
        <button id="ej-df-stop" class="ej-action-btn" type="button" style="display:none;">Остановить</button>
        <button id="ej-df-cancel" class="ej-action-btn" type="button">Отмена</button>
        <button id="ej-df-start" class="ej-action-btn" type="button" disabled style="border-color:#e06c75;color:#e06c75;">✕ Удалить всё (${docsInside.length})</button>
      </div>
    `);

    const inp = document.getElementById("ej-df-confirm-input");
    const startBtn = document.getElementById("ej-df-start");
    const cancelBtn = document.getElementById("ej-df-cancel");
    const stopBtn = document.getElementById("ej-df-stop");
    const progBox = document.getElementById("ej-df-progress-box");
    const progBar = document.getElementById("ej-df-progress-bar");
    const stEl = document.getElementById("ej-df-status");

    inp.oninput = () => {
      startBtn.disabled = String(inp.value || "").trim() !== expectedName;
    };
    cancelBtn.onclick = () => S.closeModal();

    startBtn.onclick = async () => {
      if (String(inp.value || "").trim() !== expectedName) return;
      const controller = new AbortController();
      S.ejImportAbortController = controller;
      const signal = controller.signal;

      inp.disabled = true;
      startBtn.disabled = true;
      cancelBtn.style.display = "none";
      stopBtn.style.display = "inline-flex";
      progBox.style.display = "block";

      stopBtn.onclick = () => {
        controller.abort();
        stopBtn.disabled = true;
        stEl.textContent = "Остановка...";
      };

      const total = docsInside.length;
      let deleted = 0;
      let failed = 0;
      const isMock = S.getToken() === "local-dev-mock";

      for (let i = 0; i < total; i++) {
        if (signal.aborted) break;
        const doc = docsInside[i];
        stEl.textContent = `Удаление ${i + 1} / ${total}: ${doc.title}`;
        try {
          if (!isMock) {
            await S.ghGraphQL(`mutation($id: ID!) { deleteDiscussion(input: {id: $id}) { clientMutationId } }`, { id: doc.id });
          }
          S.allDocs = S.allDocs.filter(d => d.id !== doc.id);
          deleted++;
        } catch (err) {
          failed++;
        }
        progBar.style.width = `${Math.round(((i + 1) / total) * 100)}%`;
        if (i < total - 1 && !signal.aborted && !isMock) {
          try { await S.sleepWithAbort(350, signal); } catch (e) { break; }
        }
      }

      if (S.ejImportAbortController === controller) S.ejImportAbortController = null;
      stopBtn.style.display = "none";
      cancelBtn.style.display = "inline-flex";
      cancelBtn.textContent = "Закрыть";

      if (signal.aborted) {
        stEl.textContent = `Остановлено. Удалено ${deleted} из ${total}. Папка не удалена.`;
        S.renderView();
        return;
      }

      if (failed > 0) {
        stEl.textContent = `Удалено ${deleted} из ${total}, ошибок: ${failed}. Папка не удалена — попробуйте ещё раз.`;
        S.renderView();
        return;
      }

      stEl.textContent = "Все записи удалены. Удаление папки...";
      try {
        await removeFromSchema();
        S.closeModal();
      } catch (e) {
        stEl.textContent = "Записи удалены, но не удалось удалить папку из схемы: " + e.message;
        S.renderView();
      }
    };
  }

  async function openDeleteSectionFlow(sec, opts = {}) {
    const effUser = S.getEffectiveUser();
    if (!effUser || !S.isEffectiveAdmin() || !sec) return;
    if (!S.isEffectiveOwner() && S.sectionHasLockedInside(sec)) {
      S.denyInsufficientRights();
      return;
    }

    const returnToManage = Boolean(opts && opts.returnToManage);
    const docsInside = S.allDocs.filter(d => d.sectionId === sec.id);
    const fldCount = (sec.folders || []).length;

    const removeFromSchema = async () => {
      await S.applySchemaMutation((next) => {
        next.sections = (next.sections || []).filter(s => s.id !== sec.id);
      }, `Раздел «${sec.title}» удалён`, returnToManage ? openManageSectionsModal : null);
      if (S.activeSectionId === sec.id) {
        S.activeSectionId = null;
        S.activeFolderId = null;
        S.activeSubfolderId = null;
      }
    };

    if (docsInside.length === 0) {
      const fldNote = fldCount > 0 ? ` (вместе с пустыми папками: ${fldCount})` : "";
      if (!confirm(`Удалить раздел «${sec.title}»${fldNote}?`)) return;
      try {
        await removeFromSchema();
        if (returnToManage) openManageSectionsModal();
        else S.closeModal();
      } catch (e) {
        alert("Ошибка удаления: " + e.message);
      }
      return;
    }

    const expectedName = String(sec.title || "").trim();
    S.openModal(`
      <h2 class="ej-reader-title" style="margin-bottom:0.6rem;color:#f39ca3;">Удалить раздел вместе с содержимым</h2>
      <div class="ej-const-meta" style="margin-bottom:0.9rem;line-height:1.55;">
        В разделе <strong>«${S.escapeHtml(sec.title)}»</strong> найдено записей: <strong>${docsInside.length}</strong>${fldCount ? ` · папок: <strong>${fldCount}</strong>` : ""}.<br />
        Все записи будут удалены навсегда. Для подтверждения введите название раздела:
      </div>
      <input id="ej-ds-confirm-input" type="text" class="ej-const-select" style="width:100%;margin-bottom:0.85rem;box-sizing:border-box;" placeholder="${S.escapeHtml(expectedName)}" />
      <div id="ej-ds-progress-box" style="display:none;margin-bottom:0.85rem;">
        <div class="ej-del-progress-wrap">
          <div id="ej-ds-progress-bar" class="ej-del-progress-bar" style="width:0%;"></div>
        </div>
        <div id="ej-ds-status" class="ej-const-meta" style="margin-top:0.4rem;">Подготовка...</div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:0.6rem;flex-wrap:wrap;">
        <button id="ej-ds-stop" class="ej-action-btn" type="button" style="display:none;">Остановить</button>
        <button id="ej-ds-cancel" class="ej-action-btn" type="button">Отмена</button>
        <button id="ej-ds-start" class="ej-action-btn" type="button" disabled style="border-color:#e06c75;color:#e06c75;">✕ Удалить всё (${docsInside.length})</button>
      </div>
    `);

    const inp = document.getElementById("ej-ds-confirm-input");
    const startBtn = document.getElementById("ej-ds-start");
    const cancelBtn = document.getElementById("ej-ds-cancel");
    const stopBtn = document.getElementById("ej-ds-stop");
    const progBox = document.getElementById("ej-ds-progress-box");
    const progBar = document.getElementById("ej-ds-progress-bar");
    const stEl = document.getElementById("ej-ds-status");

    inp.oninput = () => {
      startBtn.disabled = String(inp.value || "").trim() !== expectedName;
    };
    cancelBtn.onclick = () => {
      if (returnToManage) openManageSectionsModal();
      else S.closeModal();
    };

    startBtn.onclick = async () => {
      if (String(inp.value || "").trim() !== expectedName) return;
      const controller = new AbortController();
      S.ejImportAbortController = controller;
      const signal = controller.signal;

      inp.disabled = true;
      startBtn.disabled = true;
      cancelBtn.style.display = "none";
      stopBtn.style.display = "inline-flex";
      progBox.style.display = "block";

      stopBtn.onclick = () => {
        controller.abort();
        stopBtn.disabled = true;
        stEl.textContent = "Остановка...";
      };

      const total = docsInside.length;
      let deleted = 0;
      let failed = 0;
      const isMock = S.getToken() === "local-dev-mock";

      for (let i = 0; i < total; i++) {
        if (signal.aborted) break;
        const doc = docsInside[i];
        stEl.textContent = `Удаление ${i + 1} / ${total}: ${doc.title}`;
        try {
          if (!isMock) {
            await S.ghGraphQL(`mutation($id: ID!) { deleteDiscussion(input: {id: $id}) { clientMutationId } }`, { id: doc.id });
          }
          S.allDocs = S.allDocs.filter(d => d.id !== doc.id);
          deleted++;
        } catch (err) {
          failed++;
        }
        progBar.style.width = `${Math.round(((i + 1) / total) * 100)}%`;
        if (i < total - 1 && !signal.aborted && !isMock) {
          try { await S.sleepWithAbort(350, signal); } catch (e) { break; }
        }
      }

      if (S.ejImportAbortController === controller) S.ejImportAbortController = null;
      stopBtn.style.display = "none";
      cancelBtn.style.display = "inline-flex";
      cancelBtn.textContent = "Закрыть";

      if (signal.aborted) {
        stEl.textContent = `Остановлено. Удалено ${deleted} из ${total}. Раздел не удалён.`;
        S.renderView();
        return;
      }

      if (failed > 0) {
        stEl.textContent = `Удалено ${deleted} из ${total}, ошибок: ${failed}. Раздел не удалён — попробуйте ещё раз.`;
        S.renderView();
        return;
      }

      stEl.textContent = "Все записи удалены. Удаление раздела...";
      try {
        await removeFromSchema();
        if (returnToManage) openManageSectionsModal();
        else S.closeModal();
      } catch (e) {
        stEl.textContent = "Записи удалены, но не удалось удалить раздел из схемы: " + e.message;
        S.renderView();
      }
    };
  }

  S.openUsersModal = openUsersModal;
  S.openManageSectionsModal = openManageSectionsModal;
  S.openSectionFormModal = openSectionFormModal;
  S.openFolderFormModal = openFolderFormModal;
  S.openDeleteFolderFlow = openDeleteFolderFlow;
  S.openDeleteSectionFlow = openDeleteSectionFlow;
})();
