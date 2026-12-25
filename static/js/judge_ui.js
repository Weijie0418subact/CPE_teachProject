// Full 14-Problem CodingPass / simpleCPPExamJudge IDE & Online Judge Workspace.
window.JudgeUI = (() => {
  let problems = [];
  let currentId = null;
  let currentDetail = null;
  let filter = "ALL";
  let editor = null;
  let consoleTab = "result";
  let lastResult = null;
  let lastRun = null;
  let revealedHints = 0;
  let showingRef = false;
  let initialized = false;
  let health = null;
  let rootEl = null;
  let callbacks = {};

  function getSavedCode(id, fallback) {
    if (callbacks.getSavedCode) {
      const fromProg = callbacks.getSavedCode(id);
      if (typeof fromProg === "string") return fromProg;
    }
    try {
      const s = localStorage.getItem(`cpe_code_${id}`);
      return s !== null ? s : fallback;
    } catch {
      return fallback;
    }
  }
  function saveCode(id, code) {
    try { localStorage.setItem(`cpe_code_${id}`, code); } catch {}
    if (callbacks.onSaveCode) callbacks.onSaveCode(id, code);
  }

  function renderLayout() {
    rootEl.innerHTML = `
      <div class="judge-layout">
        <aside class="judge-list" id="jList">
          <div class="judge-list-header">
            <div id="jListTitle" style="font-weight:700;font-size:13px">精選 ${problems.length} 題 CPE 實戰題庫</div>
            <div class="filter-tabs" id="jFilterTabs">
              <button class="filter-tab active" data-f="ALL">全部 (${problems.length})</button>
              <button class="filter-tab" data-f="CPE26F">26F (${problems.filter((p) => p.series === "CPE26F").length})</button>
              <button class="filter-tab" data-f="CPE26D">26D (${problems.filter((p) => p.series === "CPE26D").length})</button>
              <button class="filter-tab" data-f="CPE26H">26H (${problems.filter((p) => p.series === "CPE26H").length})</button>
            </div>
          </div>
          <div class="problem-items" id="jProblemItems"></div>
        </aside>
        <div class="resizer-v" id="jResizer1"></div>
        <div class="judge-center" id="jCenter">
          <div class="editor-toolbar">
            <div class="toolbar-group">
              <select id="jLangSelect" class="select-input">
                <option value="cpp_gpp">C++17 (g++)</option>
                <option value="cpp_msvc">C++17 (MSVC cl.exe)</option>
              </select>
              <button class="btn btn-sm btn-ghost" id="jResetCodeBtn">重置骨架</button>
              <button class="btn btn-sm btn-ghost" id="jToggleRefBtn">參考解答</button>
            </div>
            <div class="toolbar-group">
              <button class="btn btn-sm" id="jRunBtn" title="自訂測試 (Ctrl+Enter)">▶ 執行測資</button>
              <button class="btn btn-sm btn-primary" id="jSubmitBtn">🚀 提交評測</button>
            </div>
          </div>
          <div class="editor-container" id="jEditorHost"></div>
          <div class="resizer-h" id="jResizerH"></div>
          <div class="judge-console" id="jConsole">
            <div class="console-tabs">
              <button class="console-tab active" data-ct="result">評測結果</button>
              <button class="console-tab" data-ct="stdin">自訂輸入 / 輸出</button>
              <button class="console-tab" data-ct="viz" id="jVizTab">互動圖解</button>
            </div>
            <div class="console-body" id="jConsoleBody"></div>
          </div>
        </div>
        <div class="resizer-v" id="jResizer2"></div>
        <aside class="judge-right" id="jRight"></aside>
      </div>`;

    rootEl.querySelectorAll("#jFilterTabs .filter-tab").forEach((b) => {
      b.onclick = () => {
        filter = b.dataset.f;
        rootEl.querySelectorAll("#jFilterTabs .filter-tab").forEach((x) => x.classList.toggle("active", x === b));
        renderProblemList();
      };
    });

    rootEl.querySelectorAll(".console-tab").forEach((b) => {
      b.onclick = () => {
        consoleTab = b.dataset.ct;
        rootEl.querySelectorAll(".console-tab").forEach((x) => x.classList.toggle("active", x === b));
        renderConsole();
      };
    });

    rootEl.querySelector("#jResetCodeBtn").onclick = () => {
      if (!currentDetail) return;
      showingRef = false;
      editor.setValue(currentDetail.starter_code);
      saveCode(currentDetail.id, currentDetail.starter_code);
    };
    rootEl.querySelector("#jToggleRefBtn").onclick = () => {
      if (!currentDetail) return;
      showingRef = !showingRef;
      if (showingRef) {
        editor.setValue(currentDetail.reference_code);
        rootEl.querySelector("#jToggleRefBtn").textContent = "返回我的程式";
      } else {
        editor.setValue(getSavedCode(currentDetail.id, currentDetail.starter_code));
        rootEl.querySelector("#jToggleRefBtn").textContent = "參考解答";
      }
    };
    rootEl.querySelector("#jRunBtn").onclick = () => doRunCustom();
    rootEl.querySelector("#jSubmitBtn").onclick = () => doSubmit();

    editor = window.CodeEditor.create(rootEl.querySelector("#jEditorHost"), {
      initialCode: "// 選擇左側題目開始練習",
      minHeight: "180px",
      onRun: () => doRunCustom(),
      onChange: (code) => {
        if (currentDetail && !showingRef) saveCode(currentDetail.id, code);
      }
    });

    setupResizers();
    applyHealth();
  }

  function applyHealth() {
    if (!rootEl || !health) return;
    const sel = rootEl.querySelector("#jLangSelect");
    if (!sel) return;
    const opts = [];
    if (health.clang_available) opts.push(`<option value="cpp_clang">C++17 (Clang++)</option>`);
    if (health.gpp_available) opts.push(`<option value="cpp_gpp">C++17 (g++)</option>`);
    if (health.msvc_available) opts.push(`<option value="cpp_msvc">C++17 (MSVC cl.exe)</option>`);
    if (!opts.length) {
      opts.push(`<option value="cpp_clang">C++17 (Clang++)</option>`);
      opts.push(`<option value="cpp_gpp">C++17 (g++)</option>`);
    }
    sel.innerHTML = opts.join("");
    if (window.Bridge.defaultLanguage && [...sel.options].some((o) => o.value === window.Bridge.defaultLanguage)) {
      sel.value = window.Bridge.defaultLanguage;
    } else if (!health.gpp_available && health.msvc_available) {
      sel.value = "cpp_msvc";
    }
  }

  function setupResizers() {
    const r1 = rootEl.querySelector("#jResizer1");
    const list = rootEl.querySelector("#jList");
    r1.onmousedown = (e) => {
      const startX = e.clientX;
      const startW = list.getBoundingClientRect().width;
      const move = (ev) => {
        list.style.width = Math.max(180, Math.min(360, startW + ev.clientX - startX)) + "px";
      };
      const up = () => {
        window.removeEventListener("mousemove", move);
        window.removeEventListener("mouseup", up);
      };
      window.addEventListener("mousemove", move);
      window.addEventListener("mouseup", up);
    };

    const r2 = rootEl.querySelector("#jResizer2");
    const right = rootEl.querySelector("#jRight");
    r2.onmousedown = (e) => {
      const startX = e.clientX;
      const startW = right.getBoundingClientRect().width;
      const move = (ev) => {
        right.style.flex = "none";
        right.style.width = Math.max(260, Math.min(620, startW - (ev.clientX - startX))) + "px";
      };
      const up = () => {
        window.removeEventListener("mousemove", move);
        window.removeEventListener("mouseup", up);
      };
      window.addEventListener("mousemove", move);
      window.addEventListener("mouseup", up);
    };

    const rh = rootEl.querySelector("#jResizerH");
    const cons = rootEl.querySelector("#jConsole");
    rh.onmousedown = (e) => {
      const startY = e.clientY;
      const startH = cons.getBoundingClientRect().height;
      const move = (ev) => {
        cons.style.flex = "none";
        cons.style.height = Math.max(110, Math.min(420, startH - (ev.clientY - startY))) + "px";
      };
      const up = () => {
        window.removeEventListener("mousemove", move);
        window.removeEventListener("mouseup", up);
      };
      window.addEventListener("mousemove", move);
      window.addEventListener("mouseup", up);
    };
  }

  function renderProblemList() {
    if (!initialized || !rootEl) return;
    const itemsEl = rootEl.querySelector("#jProblemItems");
    if (!itemsEl) return;
    const solved = callbacks.getSolvedSet ? callbacks.getSolvedSet() : new Set();
    const list = problems.filter((p) => filter === "ALL" || p.series === filter);
    itemsEl.innerHTML = "";
    list.forEach((p) => {
      const btn = document.createElement("button");
      btn.className = "prob-item" + (p.id === currentId ? " active" : "");
      const isAc = solved.has(p.id);
      btn.innerHTML = `
        <div class="prob-item-top">
          <span>${p.id} · ${p.uva}</span>
          <span class="pill ${isAc ? "success" : "muted"}">${isAc ? "AC" : "★".repeat(p.stars)}</span>
        </div>
        <div class="prob-item-title">${window.CodeEditor.escHtml(p.title)}</div>`;
      btn.onclick = () => selectProblem(p.id);
      itemsEl.appendChild(btn);
    });
  }

  async function selectProblem(id) {
    currentId = id;
    revealedHints = 0;
    showingRef = false;
    lastResult = null;
    lastRun = null;
    consoleTab = "result";
    rootEl.querySelector("#jToggleRefBtn").textContent = "參考解答";
    renderProblemList();

    currentDetail = await window.Bridge.getProblemDetail(id);
    editor.setValue(getSavedCode(id, currentDetail.starter_code));
    rootEl.querySelector("#jVizTab").classList.toggle("hidden", !currentDetail.visualizer);
    rootEl.querySelectorAll(".console-tab").forEach((x) => x.classList.toggle("active", x.dataset.ct === consoleTab));
    renderProblemDetail();
    renderConsole();
  }

  function renderProblemDetail() {
    const right = rootEl.querySelector("#jRight");
    if (!currentDetail) {
      right.innerHTML = "";
      return;
    }
    const d = currentDetail;
    const esc = window.CodeEditor.escHtml;
    const rich = window.Exercises.renderRichText;

    right.innerHTML = `
      <div class="toolbar-group" style="justify-content:space-between">
        <span class="pill">${d.id} · ${d.uva}</span>
        <span class="pill warning">${d.difficulty} ${"★".repeat(d.stars)}</span>
      </div>
      <h2 class="prob-title-h">${esc(d.title)}</h2>
      <div class="tag-row">
        ${(d.tags || []).map((t) => `<span class="pill muted">${esc(t)}</span>`).join("")}
        <span class="pill muted">時間 ${esc(d.time_complexity)}</span>
        <span class="pill muted">空間 ${esc(d.space_complexity)}</span>
      </div>

      <div class="spec-box">
        <h4>題目敘述</h4>
        <div>${rich(d.statement)}</div>
      </div>
      <div class="spec-box">
        <h4>輸入格式</h4>
        <div>${rich(d.input_spec)}</div>
      </div>
      <div class="spec-box">
        <h4>輸出格式</h4>
        <div>${rich(d.output_spec)}</div>
      </div>

      <div class="spec-box">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <h4 style="margin:0">官方範例測資</h4>
          <button class="btn btn-sm btn-ghost" id="jFillSampleBtn">填入自訂輸入</button>
        </div>
        ${(d.samples || []).map((s, i) => `
          <div class="sample-grid">
            <div><div class="tiny" style="color:var(--fg-dim)">Sample Input #${i + 1}</div><pre class="sample-pre">${esc(s.input)}</pre></div>
            <div><div class="tiny" style="color:var(--fg-dim)">Sample Output #${i + 1}</div><pre class="sample-pre">${esc(s.output)}</pre></div>
          </div>`).join("")}
      </div>

      <div class="spec-box">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <h4 style="margin:0">漸進式提示（${revealedHints} / ${(d.hints || []).length}）</h4>
          <button class="btn btn-sm btn-ghost" id="jHintBtn" ${revealedHints >= (d.hints || []).length ? "disabled" : ""}>顯示下一層提示</button>
        </div>
        ${(d.hints || []).slice(0, revealedHints).map((h, i) => `<div class="hint-card"><strong>提示 ${i + 1}：</strong>${esc(h)}</div>`).join("")}
      </div>

      <div class="spec-box">
        <h4>必備 C++ 語法 / STL</h4>
        ${(d.syntax_tools || []).map((st) => `
          <div style="margin-bottom:8px">
            <pre class="sample-pre">${esc(st.code)}</pre>
            <div style="font-size:12px;color:var(--fg-muted);margin-top:3px">${esc(st.desc)}</div>
          </div>`).join("")}
      </div>

      <div class="spec-box">
        <h4>演算法核心推導</h4>
        <div>${rich(d.algorithm_guide)}</div>
      </div>

      <div class="spec-box">
        <h4>考場易錯陷阱</h4>
        ${(d.traps || []).map((tr) => `<div class="trap-card">${rich(tr)}</div>`).join("")}
      </div>

      <div class="spec-box">
        <h4>考前一行心法</h4>
        <div style="color:var(--primary);font-weight:600">${esc(d.one_liner)}</div>
      </div>`;

    right.querySelector("#jHintBtn").onclick = () => {
      if (revealedHints < (d.hints || []).length) {
        revealedHints++;
        renderProblemDetail();
      }
    };
    right.querySelector("#jFillSampleBtn").onclick = () => {
      consoleTab = "stdin";
      rootEl.querySelectorAll(".console-tab").forEach((x) => x.classList.toggle("active", x.dataset.ct === "stdin"));
      renderConsole();
      const stdinEl = rootEl.querySelector("#jStdinInput");
      if (stdinEl && d.samples && d.samples[0]) stdinEl.value = d.samples[0].input;
    };
  }

  function renderConsole() {
    const body = rootEl.querySelector("#jConsoleBody");
    const esc = window.CodeEditor.escHtml;

    if (consoleTab === "viz" && currentDetail && currentDetail.visualizer) {
      window.Visualizers.mount(currentDetail.visualizer, body);
      return;
    }

    if (consoleTab === "stdin") {
      const defIn = currentDetail && currentDetail.samples && currentDetail.samples[0] ? currentDetail.samples[0].input : "";
      body.innerHTML = `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <div>
            <div class="tiny mb-sm" style="color:var(--fg-dim)">自訂輸入 (stdin)</div>
            <textarea class="stdin-area" id="jStdinInput">${esc(lastRun ? lastRun.stdin : defIn)}</textarea>
          </div>
          <div>
            <div class="tiny mb-sm" style="color:var(--fg-dim)">執行輸出 (stdout / stderr) ${lastRun ? `· ${lastRun.status} (${lastRun.time_ms} ms)` : ""}</div>
            <pre class="sample-pre" style="height:90px;max-height:90px">${esc(lastRun ? (lastRun.compile_error || lastRun.stdout || lastRun.stderr) : "按下「執行測資」或 Ctrl+Enter 查看輸出")}</pre>
          </div>
        </div>`;
      return;
    }

    if (!lastResult) {
      body.innerHTML = `<div style="color:var(--fg-dim);padding:10px 0">寫好程式碼後按下「🚀 提交評測」，本機 C++ 編譯器將自動執行全部 ${currentDetail ? currentDetail.testcase_count : 5} 筆測資（區分 AC / PE / WA / CE / RE / TLE）。</div>`;
      return;
    }

    if (lastResult.loading) {
      body.innerHTML = `<div style="color:var(--primary);font-weight:600;padding:12px 0">正在編譯並執行全部測資，請稍候…</div>`;
      return;
    }

    const r = lastResult;
    body.innerHTML = `
      <div class="verdict-banner ${r.verdict}">
        <span>${r.verdict} ${r.verdict === "AC" ? "— 恭喜通過全部測資！" : r.verdict === "PE" ? "— 格式錯誤（Presentation Error）" : ""}</span>
        <span>${r.passed} / ${r.total} 通過 · ${r.score} 分 · ${r.total_time_ms} ms</span>
      </div>
      ${r.compile_error ? `<pre class="sample-pre">${esc(r.compile_error)}</pre>` : ""}
      ${(r.cases || []).map((c) => `
        <div class="case-row">
          <div class="case-header" data-toggle="${c.index}">
            <span>測資 #${c.index} ${c.is_sample ? "(範例)" : "(隱藏邊界)"}</span>
            <span><span class="pill ${c.status === "AC" ? "success" : c.status === "PE" ? "warning" : "error"}">${c.status}</span> ${c.time_ms} ms</span>
          </div>
          <div class="case-detail ${c.status === "AC" ? "hidden" : ""}" id="caseDet-${c.index}">
            ${c.message ? `<div class="mb-sm" style="color:var(--warning);font-weight:600">${esc(c.message)}</div>` : ""}
            <div class="sample-grid">
              <div><div class="tiny" style="color:var(--fg-dim)">輸入 (Input)</div><pre class="sample-pre">${esc(c.input)}</pre></div>
              <div><div class="tiny" style="color:var(--fg-dim)">預期輸出 (Expected)</div><pre class="sample-pre">${esc(c.expected)}</pre></div>
            </div>
            <div class="mt-sm">
              <div class="tiny" style="color:var(--fg-dim)">你的實際輸出 (Actual / Stderr)</div>
              <pre class="sample-pre">${esc(c.actual || c.stderr)}</pre>
            </div>
          </div>
        </div>`).join("")}`;

    body.querySelectorAll("[data-toggle]").forEach((h) => {
      h.onclick = () => {
        const el = body.querySelector(`#caseDet-${h.dataset.toggle}`);
        if (el) el.classList.toggle("hidden");
      };
    });
  }

  async function doRunCustom() {
    if (!currentDetail) return;
    const lang = rootEl.querySelector("#jLangSelect").value;
    const code = editor.getValue();
    let stdin = currentDetail.samples && currentDetail.samples[0] ? currentDetail.samples[0].input : "";
    const stdinEl = rootEl.querySelector("#jStdinInput");
    if (stdinEl) stdin = stdinEl.value;
    try {
      const res = await window.Bridge.runCustom(lang, code, stdin);
      lastRun = { ...res, stdin };
    } catch (err) {
      lastRun = { status: "ERR", stdout: "", stderr: err.message, time_ms: 0, stdin };
    }
    consoleTab = "stdin";
    rootEl.querySelectorAll(".console-tab").forEach((x) => x.classList.toggle("active", x.dataset.ct === "stdin"));
    renderConsole();
  }

  async function doSubmit() {
    if (!currentDetail) return;
    const lang = rootEl.querySelector("#jLangSelect").value;
    const code = editor.getValue();
    lastResult = { loading: true };
    consoleTab = "result";
    rootEl.querySelectorAll(".console-tab").forEach((x) => x.classList.toggle("active", x.dataset.ct === "result"));
    renderConsole();

    try {
      const res = await window.Bridge.submit(currentDetail.id, lang, code);
      lastResult = res;
      if (res.verdict === "AC" && callbacks.onAc) {
        callbacks.onAc(currentDetail.id);
      } else if (res.verdict !== "AC" && callbacks.onFail) {
        callbacks.onFail(currentDetail, res.verdict);
      }
      renderProblemList();
    } catch (err) {
      lastResult = { verdict: "CE", score: 0, passed: 0, total: 0, total_time_ms: 0, compile_error: err.message, cases: [] };
    }
    renderConsole();
  }

  async function mount(container, { problemList, healthInfo, onAc, onFail, getSolvedSet, getSavedCode: gsc, onSaveCode: osc }) {
    rootEl = container;
    problems = problemList;
    health = healthInfo;
    callbacks = { onAc, onFail, getSolvedSet, getSavedCode: gsc, onSaveCode: osc };
    if (!initialized) {
      renderLayout();
      initialized = true;
    } else {
      applyHealth();
    }
    renderProblemList();
    if (!currentId && problems.length > 0) {
      await selectProblem(problems[0].id);
    }
  }

  function reloadCurrentEditor() {
    if (initialized && rootEl && editor && currentDetail && !showingRef) {
      editor.setValue(getSavedCode(currentDetail.id, currentDetail.starter_code));
    }
  }

  async function openProblem(id) {
    if (initialized) await selectProblem(id);
  }

  async function updateProblems(newProblemList) {
    problems = Array.isArray(newProblemList) ? newProblemList : [];
    if (!initialized || !rootEl) return;
    const titleEl = rootEl.querySelector("#jListTitle");
    if (titleEl) titleEl.textContent = `精選 ${problems.length} 題 CPE 實戰題庫`;
    const allBtn = rootEl.querySelector('#jFilterTabs .filter-tab[data-f="ALL"]');
    if (allBtn) allBtn.textContent = `全部 (${problems.length})`;
    const fBtn = rootEl.querySelector('#jFilterTabs .filter-tab[data-f="CPE26F"]');
    if (fBtn) fBtn.textContent = `26F (${problems.filter((p) => p.series === "CPE26F").length})`;
    const dBtn = rootEl.querySelector('#jFilterTabs .filter-tab[data-f="CPE26D"]');
    if (dBtn) dBtn.textContent = `26D (${problems.filter((p) => p.series === "CPE26D").length})`;
    const hBtn = rootEl.querySelector('#jFilterTabs .filter-tab[data-f="CPE26H"]');
    if (hBtn) hBtn.textContent = `26H (${problems.filter((p) => p.series === "CPE26H").length})`;
    renderProblemList();
    if (currentId && problems.some((p) => p.id === currentId)) {
      const keepCode = editor ? editor.getValue() : null;
      await selectProblem(currentId);
      if (keepCode !== null && !showingRef && editor) editor.setValue(keepCode);
    } else if (problems.length > 0 && !currentId) {
      await selectProblem(problems[0].id);
    }
  }

  return { mount, openProblem, renderProblemList, reloadCurrentEditor, updateProblems };
})();
