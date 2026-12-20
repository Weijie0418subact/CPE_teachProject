// Amber CPE Academy — Main Application Controller.
(() => {
  const DEFAULT_PROGRESS = {
    xp: 0,
    dailyXp: 0,
    lastDate: todayKey(),
    streak: 1,
    completedNodes: [],
    solvedProblems: [],
    mistakes: [],
    freeExplore: true,
    theme: "dark"
  };

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  let progress = { ...DEFAULT_PROGRESS };
  let curriculum = null;
  let problems = [];
  let health = null;
  let currentView = "path";
  let activeLabKey = "f91RecursionViz";

  const VIEW_META = {
    path: ["循序學習路徑", "從第 0 章初學者銜接到 0/1 背包 DP 與組合排容，一步一步點亮琥珀書房"],
    lesson: ["互動微課程", "概念圖解 → 快問快答 → 語法填空 → 程式重排 → 即時 C++ 實作"],
    judge: ["14 題實戰評測（CPE26F & CPE26D）", "雙編譯器離線 Online Judge：精準區分 AC / PE / WA / CE / RE / TLE"],
    lab: ["演算法互動實驗室", "14 套視覺化教具自由操作，一步一步看懂型別、記憶體與演算法"],
    cheatsheet: ["語法速查與考前 10 秒防坑手冊", "濃縮 38 頁講義的 STL 工具、四大讀取模式與 14 題一行心法"],
    mistakes: ["錯題複習本", "自動收錄練習與評測中的失誤，考前重點複習零遺漏"]
  };

  function toast(msg) {
    const host = document.getElementById("toastHost");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(() => el.remove(), 2900);
  }

  function persist() {
    try { localStorage.setItem("cpe_academy_progress", JSON.stringify(progress)); } catch {}
    window.Bridge.saveProgress(progress).catch(() => {});
  }

  function getLevel(xp) {
    const lvl = Math.floor(xp / 200) + 1;
    const titles = ["初學旅人", "語法學徒", "STL 匠人", "貪婪策士", "搜尋專家", "圖論行者", "分治建築師", "DP 宗師", "組合賢者", "CPE 滿分傳奇"];
    const name = titles[Math.min(titles.length - 1, lvl - 1)];
    const pct = Math.min(100, Math.round(((xp % 200) / 200) * 100));
    return { lvl, name, pct };
  }

  function updateHud() {
    const { lvl, name, pct } = getLevel(progress.xp);
    document.getElementById("sidebarXp").textContent = `${progress.xp} XP`;
    document.getElementById("topXpChip").textContent = `${progress.xp} XP`;
    document.getElementById("levelFill").style.width = `${pct}%`;
    document.getElementById("sidebarLevel").textContent = `Lv.${lvl} ${name}`;
    document.getElementById("sidebarMastered").textContent = `${progress.solvedProblems.length} / 14 AC`;
    document.getElementById("sidebarStreak").textContent = `${progress.streak} 天`;
    document.getElementById("dailyGoalText").textContent = `今日 ${progress.dailyXp} / 100 XP`;
    document.getElementById("modeToggleLabel").textContent = progress.freeExplore ? "🔓 自由探索模式" : "🔒 循序解鎖模式";

    const badge = document.getElementById("mistakeBadge");
    if (progress.mistakes.length > 0) {
      badge.textContent = String(progress.mistakes.length);
      badge.classList.remove("hidden");
    } else {
      badge.classList.add("hidden");
    }
  }

  function addXp(amount, label = "") {
    const today = todayKey();
    if (progress.lastDate !== today) {
      progress.dailyXp = 0;
      progress.streak++;
      progress.lastDate = today;
    }
    progress.xp += amount;
    progress.dailyXp += amount;
    updateHud();
    persist();
    if (label) toast(`+${amount} XP · ${label}`);
  }

  function applyTheme(theme) {
    progress.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", progress.theme);
    document.getElementById("themeIcon").textContent = progress.theme === "dark" ? "☀️" : "🌙";
    document.getElementById("themeLabel").textContent = progress.theme === "dark" ? "淺色書房" : "深色書房";
    window.Bridge.setTheme(progress.theme).catch(() => {});
  }

  function switchView(view) {
    if (currentView === "lesson" && view !== "lesson") {
      window.Exercises.destroyViz();
    }
    currentView = view;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.getElementById(`view-${view}`).classList.add("active");
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
    const [t, s] = VIEW_META[view] || VIEW_META.path;
    document.getElementById("topbarTitle").textContent = t;
    document.getElementById("topbarSub").textContent = s;

    if (view === "path") renderPath();
    if (view === "judge") mountJudge();
    if (view === "lab") renderLab();
    if (view === "cheatsheet") renderCheatSheet();
    if (view === "mistakes") renderMistakes();
  }

  function isNodeUnlocked(flatIdx, flatNodes) {
    if (progress.freeExplore || flatIdx === 0) return true;
    const prev = flatNodes[flatIdx - 1];
    return progress.completedNodes.includes(prev.id) || (prev.type === "boss" && progress.solvedProblems.includes(prev.problem_id));
  }

  function renderPath() {
    const host = document.getElementById("view-path");
    if (!curriculum) return;
    const doneSet = new Set(progress.completedNodes);
    const solvedSet = new Set(progress.solvedProblems);

    const flatNodes = [];
    curriculum.units.forEach((u) => u.nodes.forEach((n) => flatNodes.push(n)));
    let globalIdx = 0;

    const totalNodes = flatNodes.length;
    const completedCount = flatNodes.filter((n) => doneSet.has(n.id) || (n.type === "boss" && solvedSet.has(n.problem_id))).length;

    host.innerHTML = `
      <div class="path-container">
        <div class="hero-banner">
          <div>
            <h2>歡迎回到琥珀書房</h2>
            <p>專為初學者打造的 9 大單元（含第 0 章基礎銜接），循序闖過 14 題 CPE 實戰魔王題！</p>
          </div>
          <div class="hero-stats">
            <div class="hero-stat"><strong>${completedCount}/${totalNodes}</strong><span>關卡進度</span></div>
            <div class="hero-stat"><strong>${solvedSet.size}/14</strong><span>CPE AC</span></div>
            <div class="hero-stat"><strong>${progress.xp}</strong><span>總 XP</span></div>
          </div>
        </div>
        <div id="pathUnits"></div>
      </div>`;

    const unitsHost = host.querySelector("#pathUnits");
    curriculum.units.forEach((unit) => {
      const uDone = unit.nodes.filter((n) => doneSet.has(n.id) || (n.type === "boss" && solvedSet.has(n.problem_id))).length;
      const block = document.createElement("div");
      block.className = "unit-block";
      block.innerHTML = `
        <div class="unit-header">
          <div>
            <span class="unit-badge">${unit.badge}</span>
            <h3 class="unit-title">Unit ${unit.index}｜${unit.title}</h3>
            <p class="unit-sub">${unit.subtitle}</p>
          </div>
          <div class="unit-progress">${uDone} / ${unit.nodes.length} 完成</div>
        </div>
        <div class="path-nodes"></div>`;
      const nodesHost = block.querySelector(".path-nodes");

      unit.nodes.forEach((node, ni) => {
        const myIdx = globalIdx++;
        const unlocked = isNodeUnlocked(myIdx, flatNodes);
        const isDone = doneSet.has(node.id) || (node.type === "boss" && solvedSet.has(node.problem_id));
        const isBoss = node.type === "boss";
        const offsetClass = ni % 3 === 1 ? "offset-right" : (ni % 3 === 2 ? "offset-left" : "");

        const wrap = document.createElement("div");
        wrap.className = `path-node-wrap ${offsetClass}`;
        wrap.innerHTML = `
          <div class="node-circle ${isBoss ? "boss" : ""} ${isDone ? "done" : ""} ${!unlocked ? "locked" : ""}">
            ${isDone ? "✓" : isBoss ? "⚔" : "📖"}
          </div>
          <div class="node-card ${isBoss ? "boss" : ""} ${isDone ? "done" : ""} ${!unlocked ? "locked" : ""}">
            <div>
              <div class="node-card-title">${node.title}</div>
              <div class="node-card-sub">${node.subtitle} · 約 ${node.est_min || 8} 分鐘</div>
            </div>
            <div class="node-meta">
              <span class="pill ${isDone ? "success" : isBoss ? "warning" : ""}">${isDone ? "已完成" : isBoss ? "Boss 評測" : `+${node.xp} XP`}</span>
            </div>
          </div>`;

        const openNode = async () => {
          if (!unlocked) {
            toast("請先完成上一關，或點擊左下角切換「自由探索模式」");
            return;
          }
          if (isBoss) {
            switchView("judge");
            await window.JudgeUI.openProblem(node.problem_id);
          } else {
            switchView("lesson");
            window.Exercises.startLesson(document.getElementById("view-lesson"), node, {
              onExit: () => switchView("path"),
              onXp: (x) => addXp(x),
              onMistake: (m) => {
                progress.mistakes.unshift({ ...m, time: new Date().toLocaleString() });
                progress.mistakes = progress.mistakes.slice(0, 60);
                updateHud();
                persist();
              },
              onComplete: (doneNode) => {
                if (!progress.completedNodes.includes(doneNode.id)) {
                  progress.completedNodes.push(doneNode.id);
                  addXp(doneNode.xp, `完成「${doneNode.title}」`);
                } else {
                  addXp(20, `複習「${doneNode.title}」`);
                }
                switchView("path");
              }
            });
          }
        };
        wrap.querySelector(".node-circle").onclick = openNode;
        wrap.querySelector(".node-card").onclick = openNode;
        nodesHost.appendChild(wrap);
      });
      unitsHost.appendChild(block);
    });
  }

  async function mountJudge() {
    await window.JudgeUI.mount(document.getElementById("view-judge"), {
      problemList: problems,
      healthInfo: health,
      getSolvedSet: () => new Set(progress.solvedProblems),
      onAc: (pid) => {
        if (!progress.solvedProblems.includes(pid)) {
          progress.solvedProblems.push(pid);
          addXp(120, `AC 征服 ${pid}！`);
        } else {
          toast(`再次 AC 通過 ${pid}！`);
        }
        updateHud();
        persist();
      },
      onFail: (detail, verdict) => {
        progress.mistakes.unshift({
          nodeId: detail.id,
          nodeTitle: `${detail.id} (${detail.uva})`,
          prompt: `評測結果：${verdict} — ${detail.title}`,
          explanation: detail.one_liner + " ／ " + (detail.traps[0] || ""),
          time: new Date().toLocaleString()
        });
        progress.mistakes = progress.mistakes.slice(0, 60);
        updateHud();
        persist();
      }
    });
  }

  function renderLab() {
    const host = document.getElementById("view-lab");
    host.innerHTML = `
      <div class="lab-layout">
        <div class="lab-tabs" id="labTabs">
          ${window.Visualizers.META.map((m) => `
            <button class="lab-tab ${m.key === activeLabKey ? "active" : ""}" data-k="${m.key}">
              ${m.tag} · ${m.title}
            </button>`).join("")}
        </div>
        <div id="labStage"></div>
      </div>`;
    host.querySelectorAll(".lab-tab").forEach((b) => {
      b.onclick = () => {
        activeLabKey = b.dataset.k;
        host.querySelectorAll(".lab-tab").forEach((x) => x.classList.toggle("active", x === b));
        window.Visualizers.mount(activeLabKey, host.querySelector("#labStage"));
      };
    });
    window.Visualizers.mount(activeLabKey, host.querySelector("#labStage"));
  }

  function getCheatSheetChecklistHtml() {
    const ioChecks = [
      "輸入可能含空白行嗎？若有（如 UVa 10252），一律用 getline(cin, s) 並過濾 '\\r'。",
      "cin >> t 後面有接 getline 嗎？若有（如 UVa 11956），讀完 t 立刻先呼叫一次 getline 吃換行。",
      "題目要求「測資之間」空一行嗎？（UVa 10436, 10189, 00665）用 if (tc > 1) cout << \"\\n\"; 放印標題之前！",
      "邊界測資會讓清單為空嗎？（UVa 10935 N=1）Discarded cards: 後面不能有空白。",
      "用過 cout << hex 嗎？（UVa 11956）下一筆印十進位題號 Case X: 前務必加 cout << dec << tc！"
    ];
    const mathChecks = [
      "加減乘會超過 2.14×10^9 嗎？（UVa 10125, 11481）變數與陣列一律改用 long long。",
      "有負數取模嗎？環狀左移寫 (ptr + M - 1) % M；排容減法寫 (ans - term + MOD) % MOD。",
      "多筆測資的全域陣列重置了嗎？每筆開頭 memset 或宣告為迴圈內區域 vector。",
      "0/1 背包 DP 迴圈方向對嗎？（UVa 10154）索引 k 必須由大到小倒序更新！",
      "前序樹遞迴解析的游標加 & 了嗎？（UVa 00297）必須寫 int& idx 才能跨分支推進。"
    ];
    return `
      <div class="sheet-grid">
        <div class="card">
          <h3 style="margin:0 0 8px;color:var(--primary)">輸入與輸出格式五項必查</h3>
          ${ioChecks.map((t) => `<label class="checklist-item"><input type="checkbox"/><span>${window.CodeEditor.escHtml(t)}</span></label>`).join("")}
        </div>
        <div class="card">
          <h3 style="margin:0 0 8px;color:var(--primary)">數值溢位、取模與記憶體五項必查</h3>
          ${mathChecks.map((t) => `<label class="checklist-item"><input type="checkbox"/><span>${window.CodeEditor.escHtml(t)}</span></label>`).join("")}
        </div>
      </div>`;
  }

  function renderCheatSheet() {
    const host = document.getElementById("view-cheatsheet");
    host.innerHTML = `
      <div class="sheet-container">
        <h2 style="margin:0 0 12px">CPE 考場繳交前 10 秒防坑檢核表</h2>
        ${getCheatSheetChecklistHtml()}

        <div class="card mt-lg">
          <h3 style="margin:0 0 10px">14 題核心解題公式 / 一行心法總回顧</h3>
          <div style="overflow-x:auto">
            <table class="sheet-table">
              <thead>
                <tr><th>題號</th><th>UVa 題目</th><th>難度</th><th>複雜度</th><th>一句話破題心法</th><th></th></tr>
              </thead>
              <tbody>
                ${problems.map((p) => `
                  <tr>
                    <td class="mono"><strong>${p.id}</strong></td>
                    <td>${window.CodeEditor.escHtml(p.uva)} — ${window.CodeEditor.escHtml(p.title)}</td>
                    <td>${"★".repeat(p.stars)}</td>
                    <td class="mono">${window.CodeEditor.escHtml(p.time_complexity)}</td>
                    <td>${window.CodeEditor.escHtml(p.one_liner)}</td>
                    <td><button class="btn btn-sm btn-ghost" data-jump="${p.id}">去練習</button></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>`;

    host.querySelectorAll("[data-jump]").forEach((b) => {
      b.onclick = async () => {
        switchView("judge");
        await window.JudgeUI.openProblem(b.dataset.jump);
      };
    });
  }

  function renderMistakes() {
    const host = document.getElementById("view-mistakes");
    if (progress.mistakes.length === 0) {
      host.innerHTML = `<div class="sheet-container"><div class="card" style="text-align:center;padding:48px">
        <div style="font-size:32px;margin-bottom:8px">🕯️</div>
        <h3 style="margin:0 0 6px">目前沒有任何錯題！</h3>
        <p style="color:var(--fg-dim);margin:0">在互動課程或 14 題實戰評測中的失誤都會自動收錄於此，方便考前總複習。</p>
      </div></div>`;
      return;
    }

    host.innerHTML = `
      <div class="sheet-container">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <h2 style="margin:0">共 ${progress.mistakes.length} 筆待複習錯題</h2>
          <button class="btn btn-sm btn-ghost" id="clearMistakesBtn">清空錯題本</button>
        </div>
        ${progress.mistakes.map((m, idx) => `
          <div class="card mb-sm">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <span class="pill warning">${window.CodeEditor.escHtml(m.nodeTitle)}</span>
              <div class="toolbar-group">
                <span style="font-size:11px;color:var(--fg-dim)">${window.CodeEditor.escHtml(m.time || "")}</span>
                <button class="btn btn-sm btn-ghost" data-del="${idx}">已掌握 ✓</button>
              </div>
            </div>
            <div style="font-weight:600;margin-bottom:4px">${window.CodeEditor.escHtml(m.prompt)}</div>
            <div style="font-size:13px;color:var(--fg-muted);white-space:pre-wrap">${window.CodeEditor.escHtml(m.explanation)}</div>
          </div>`).join("")}
      </div>`;

    host.querySelector("#clearMistakesBtn").onclick = () => {
      progress.mistakes = [];
      updateHud();
      persist();
      renderMistakes();
    };
    host.querySelectorAll("[data-del]").forEach((b) => {
      b.onclick = () => {
        progress.mistakes.splice(Number(b.dataset.del), 1);
        updateHud();
        persist();
        renderMistakes();
      };
    });
  }

  function openHelpModal() {
    document.getElementById("modalTitle").textContent = "CPE 考場繳交前 10 秒防坑速查";
    document.getElementById("modalBody").innerHTML = getCheatSheetChecklistHtml();
    document.getElementById("modalBackdrop").classList.remove("hidden");
  }

  async function init() {
    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.onclick = () => switchView(b.dataset.view);
    });
    document.getElementById("themeToggleBtn").onclick = () => {
      applyTheme(progress.theme === "dark" ? "light" : "dark");
      persist();
    };
    document.getElementById("modeToggleBtn").onclick = () => {
      progress.freeExplore = !progress.freeExplore;
      updateHud();
      persist();
      if (currentView === "path") renderPath();
      toast(progress.freeExplore ? "已切換為自由探索模式" : "已切換為循序解鎖模式");
    };
    document.getElementById("quickHelpBtn").onclick = openHelpModal;
    document.getElementById("modalCloseBtn").onclick = () => document.getElementById("modalBackdrop").classList.add("hidden");
    document.getElementById("modalBackdrop").onclick = (e) => {
      if (e.target.id === "modalBackdrop") e.target.classList.add("hidden");
    };

    try {
      const saved = await window.Bridge.loadProgress();
      if (saved && typeof saved === "object") progress = { ...DEFAULT_PROGRESS, ...saved };
    } catch {
      try {
        const ls = localStorage.getItem("cpe_academy_progress");
        if (ls) progress = { ...DEFAULT_PROGRESS, ...JSON.parse(ls) };
      } catch {}
    }

    if (progress.lastDate !== todayKey()) {
      progress.dailyXp = 0;
      progress.lastDate = todayKey();
    }

    applyTheme(progress.theme);
    updateHud();

    const [hRes, cRes, pRes] = await Promise.all([
      window.Bridge.getHealth(),
      window.Bridge.getCurriculum(),
      window.Bridge.getProblems()
    ]);

    health = hRes;
    curriculum = cRes;
    problems = pRes.problems || [];

    const pill = document.getElementById("compilerPill");
    if (health.gpp_available) {
      pill.textContent = "g++ 就緒";
      pill.title = health.gpp_version || "g++";
      pill.classList.remove("warn");
    } else if (health.msvc_available) {
      pill.textContent = "MSVC 就緒";
      pill.title = health.msvc_version || "cl.exe";
      pill.classList.remove("warn");
    } else {
      pill.textContent = "未偵測編譯器";
      pill.title = "請安裝 MSYS2 g++ 或 Visual Studio C++ 工具";
      pill.classList.add("warn");
    }

    renderPath();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
