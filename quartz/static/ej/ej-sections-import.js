(function() {
  const S = window.EJ_SEC;
  if (!S) return;

  function openBulkImportModal(sec, fld, sub = null) {
    if (!S.currentUser || !S.isAdmin) return;
    let selectedFiles = [];
    const targetName = sub ? `${sec.title} / ${fld.title} / ${sub.title}` : `${sec.title} / ${fld.title}`;

    S.openModal(`
      <h2 class="ej-reader-title" style="margin-bottom:0.6rem;">⇧ Пакетный импорт файлов</h2>
      <div class="ej-const-meta" style="margin-bottom:1rem;">
        Куда: <strong>${S.escapeHtml(targetName)}</strong>
      </div>

      <div style="margin-bottom:1rem;">
        <label class="ej-sort-label" style="display:block;margin-bottom:0.4rem;">Выберите файлы (.txt, .md):</label>
        <input id="ej-imp-files" type="file" accept=".txt,.md,text/plain,text/markdown" multiple style="width:100%;font-size:0.85rem;color:var(--ej-r-text);" />
        <div id="ej-imp-file-info" class="ej-const-meta" style="margin-top:0.4rem;">Файлы не выбраны.</div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;margin-bottom:1rem;">
        <div>
          <label class="ej-sort-label" style="display:block;margin-bottom:0.35rem;">Пауза между файлами (мс):</label>
          <input id="ej-imp-delay" type="number" min="0" step="100" value="800" class="ej-const-select" style="width:100%;" />
        </div>
        <div>
          <label class="ej-sort-label" style="display:block;margin-bottom:0.35rem;">Режим дубликатов:</label>
          <select id="ej-imp-dup" class="ej-const-select" style="width:100%;">
            <option value="skip">Пропускать совпадения по названию</option>
            <option value="create">Всё равно создавать новые</option>
          </select>
        </div>
      </div>

      <div id="ej-imp-progress-wrap" style="display:none;margin-bottom:1rem;">
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:0.35rem;">
          <span id="ej-imp-status-text">Подготовка...</span>
          <span id="ej-imp-counter">0 / 0</span>
        </div>
        <div style="width:100%;height:8px;background:var(--ej-r-quote-bg);border-radius:4px;overflow:hidden;border:1px solid var(--ej-r-border);">
          <div id="ej-imp-bar" style="width:0%;height:100%;background:var(--ej-r-accent);transition:width 0.2s;"></div>
        </div>
        <div id="ej-imp-log" style="margin-top:0.65rem;max-height:180px;overflow-y:auto;font-size:0.76rem;line-height:1.45;padding:0.5rem;background:var(--ej-r-quote-bg);border:1px solid var(--ej-r-border);border-radius:4px;font-family:monospace;"></div>
      </div>

      <div style="display:flex;gap:0.6rem;flex-wrap:wrap;justify-content:flex-end;">
        <button id="ej-imp-stop" class="ej-action-btn" style="display:none;border-color:#e06c75;color:#e06c75;">■ Остановить</button>
        <button id="ej-imp-close" class="ej-action-btn">Закрыть</button>
        <button id="ej-imp-start" class="ej-cta ej-cta-sm" disabled>Начать импорт</button>
      </div>
    `);

    const fileInput = document.getElementById("ej-imp-files");
    const fileInfo = document.getElementById("ej-imp-file-info");
    const startBtn = document.getElementById("ej-imp-start");
    const stopBtn = document.getElementById("ej-imp-stop");
    const closeBtn = document.getElementById("ej-imp-close");
    const progressWrap = document.getElementById("ej-imp-progress-wrap");
    const statusText = document.getElementById("ej-imp-status-text");
    const counterEl = document.getElementById("ej-imp-counter");
    const barEl = document.getElementById("ej-imp-bar");
    const logEl = document.getElementById("ej-imp-log");

    function appendLog(msg, color = "") {
      const div = document.createElement("div");
      if (color) div.style.color = color;
      div.textContent = msg;
      logEl.appendChild(div);
      logEl.scrollTop = logEl.scrollHeight;
    }

    fileInput.onchange = () => {
      selectedFiles = Array.from(fileInput.files || []).sort((a, b) =>
        a.name.localeCompare(b.name, "ru", { numeric: true, sensitivity: "base" })
      );
      if (selectedFiles.length === 0) {
        fileInfo.textContent = "Файлы не выбраны.";
        startBtn.disabled = true;
      } else {
        const totalKb = Math.round(selectedFiles.reduce((s, f) => s + f.size, 0) / 1024);
        fileInfo.textContent = `Выбрано файлов: ${selectedFiles.length} (~${totalKb} КБ)`;
        startBtn.disabled = false;
      }
    };

    closeBtn.onclick = () => {
      if (S.ejImportAbortController) S.ejImportAbortController.abort();
      S.closeModal();
    };

    stopBtn.onclick = () => {
      if (S.ejImportAbortController) {
        S.ejImportAbortController.abort();
        stopBtn.disabled = true;
        statusText.textContent = "Остановка...";
      }
    };

    startBtn.onclick = async () => {
      if (selectedFiles.length === 0) return;
      const delayMs = Math.max(0, Number(document.getElementById("ej-imp-delay").value) || 0);
      const dupMode = document.getElementById("ej-imp-dup").value;
      const existingTitles = new Set(
        S.allDocs
          .filter(d => d.sectionId === sec.id && d.folderId === fld.id && (d.subfolderId || "") === (sub ? sub.id : ""))
          .map(d => d.title.trim().toLowerCase())
      );

      S.ejImportAbortController = new AbortController();
      const signal = S.ejImportAbortController.signal;

      startBtn.disabled = true;
      fileInput.disabled = true;
      stopBtn.style.display = "inline-flex";
      stopBtn.disabled = false;
      progressWrap.style.display = "block";
      logEl.innerHTML = "";

      let created = 0;
      let skipped = 0;
      let failed = 0;

      for (let i = 0; i < selectedFiles.length; i++) {
        if (signal.aborted) {
          appendLog("Импорт прерван пользователем.", "#e0a95c");
          break;
        }
        const file = selectedFiles[i];
        counterEl.textContent = `${i + 1} / ${selectedFiles.length}`;
        barEl.style.width = `${Math.round(((i) / selectedFiles.length) * 100)}%`;
        statusText.textContent = `Обработка: ${file.name}`;

        try {
          const rawText = await file.text();
          const parsed = S.parseImportedFile(file.name, rawText);
          const normTitle = parsed.title.trim().toLowerCase();

          if (dupMode === "skip" && existingTitles.has(normTitle)) {
            skipped++;
            appendLog(`↷ Пропущен (дубликат): ${parsed.title}`, "#b0aa9d");
            continue;
          }

          const saved = await S.saveDocWithParts(
            null,
            sec.id,
            fld.id,
            sub ? sub.id : "",
            parsed.title,
            parsed.body,
            (subMsg) => { statusText.textContent = `${parsed.title}: ${subMsg}`; }
          );

          S.allDocs.unshift({
            id: saved.id,
            number: saved.number,
            title: parsed.title,
            body: saved.firstBody,
            sectionId: sec.id,
            folderId: fld.id,
            subfolderId: sub ? sub.id : "",
            partsCount: saved.partsCount,
            updatedAt: new Date().toISOString(),
            author: S.currentUser.login,
            avatar: S.currentUser.avatar_url
          });
          existingTitles.add(normTitle);
          created++;
          appendLog(`✓ Создан: ${parsed.title}${saved.partsCount > 1 ? ` (${saved.partsCount} ч.)` : ""}`, "#5eead4");

          if (i < selectedFiles.length - 1 && delayMs > 0) {
            await S.sleepWithAbort(delayMs, signal);
          }
        } catch (err) {
          if (err && err.name === "AbortError") {
            appendLog("Импорт остановлен.", "#e0a95c");
            break;
          }
          failed++;
          appendLog(`✕ Ошибка (${file.name}): ${err.message}`, "#e06c75");
        }
      }

      barEl.style.width = "100%";
      statusText.textContent = `Готово: создано ${created}, пропущено ${skipped}, ошибок ${failed}`;
      stopBtn.style.display = "none";
      fileInput.disabled = false;
      startBtn.disabled = false;
      S.ejImportAbortController = null;
      S.renderView();
    };
  }

  function openBulkDeleteModal(sec, fld, sub = null) {
    if (!S.currentUser || !S.isAdmin) return;
    const subId = sub ? sub.id : "";
    const docs = S.allDocs.filter(d =>
      d.sectionId === sec.id &&
      d.folderId === fld.id &&
      (d.subfolderId || "") === subId
    );
    if (docs.length === 0) {
      alert("В этой папке нет записей для удаления.");
      return;
    }

    S.openModal(`
      <h2 class="ej-reader-title" style="margin-bottom:0.5rem;">🗑 Пакетное удаление записей</h2>
      <div class="ej-const-meta" style="margin-bottom:0.85rem;">
        Папка: <strong>${S.escapeHtml(sub ? `${sec.title} / ${fld.title} / ${sub.title}` : `${sec.title} / ${fld.title}`)}</strong><br/>
        Найдено записей: <strong>${docs.length}</strong>
      </div>
      <div style="display:flex;gap:0.6rem;margin-bottom:0.65rem;">
        <button id="ej-bdel-all" class="ej-action-btn" style="font-size:0.75rem;">Выбрать все</button>
        <button id="ej-bdel-none" class="ej-action-btn" style="font-size:0.75rem;">Снять выделение</button>
      </div>
      <div id="ej-bdel-list" style="max-height:260px;overflow-y:auto;border:1px solid var(--ej-r-border);border-radius:4px;padding:0.4rem;margin-bottom:1rem;background:var(--ej-r-quote-bg);">
        ${docs.map(d => `
          <label style="display:flex;align-items:center;gap:0.5rem;padding:0.35rem 0.45rem;font-size:0.85rem;cursor:pointer;border-bottom:1px solid rgba(255,255,255,0.06);">
            <input type="checkbox" class="ej-bdel-chk" value="${S.escapeHtml(d.id)}" />
            <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${S.escapeHtml(d.title)}</span>
          </label>
        `).join("")}
      </div>
      <div id="ej-bdel-status" class="ej-const-meta" style="margin-bottom:0.75rem;"></div>
      <div style="display:flex;justify-content:flex-end;gap:0.6rem;">
        <button id="ej-bdel-cancel" class="ej-action-btn">Отмена</button>
        <button id="ej-bdel-go" class="ej-action-btn" style="border-color:#e06c75;color:#e06c75;">Удалить выбранные</button>
      </div>
    `);

    const chks = () => Array.from(document.querySelectorAll(".ej-bdel-chk"));
    document.getElementById("ej-bdel-all").onclick = () => chks().forEach(c => { c.checked = true; });
    document.getElementById("ej-bdel-none").onclick = () => chks().forEach(c => { c.checked = false; });
    document.getElementById("ej-bdel-cancel").onclick = () => S.closeModal();

    document.getElementById("ej-bdel-go").onclick = async () => {
      const selectedIds = chks().filter(c => c.checked).map(c => c.value);
      if (selectedIds.length === 0) {
        alert("Выберите хотя бы одну запись.");
        return;
      }
      if (!confirm(`Точно удалить выбранные записи (${selectedIds.length} шт.) из GitHub Discussions? Это действие необратимо.`)) {
        return;
      }

      const statusEl = document.getElementById("ej-bdel-status");
      const goBtn = document.getElementById("ej-bdel-go");
      goBtn.disabled = true;

      let deleted = 0;
      let failed = 0;
      for (let i = 0; i < selectedIds.length; i++) {
        const id = selectedIds[i];
        statusEl.textContent = `Удаление ${i + 1} / ${selectedIds.length}...`;
        try {
          await S.ghGraphQL(`mutation($id: ID!) { deleteDiscussion(input: {id: $id}) { clientMutationId } }`, { id });
          S.allDocs = S.allDocs.filter(d => d.id !== id);
          deleted++;
          await S.sleep(350);
        } catch (e) {
          failed++;
        }
      }

      statusEl.textContent = `Удалено: ${deleted}, ошибок: ${failed}`;
      S.renderView();
      if (failed === 0) setTimeout(() => S.closeModal(), 600);
      else goBtn.disabled = false;
    };
  }

  S.openBulkImportModal = openBulkImportModal;
  S.openBulkDeleteModal = openBulkDeleteModal;
})();