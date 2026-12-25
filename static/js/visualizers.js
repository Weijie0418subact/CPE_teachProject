// 14 Interactive Step-by-Step Algorithm Visualizers for Amber CPE Academy.
window.Visualizers = (() => {
  const META = [
    { key: "cppTypesViz", title: "int / long long 溢位與除法", tag: "Unit 0.1" },
    { key: "arrayIndexViz", title: "陣列 0-based 索引與 ASCII", tag: "Unit 0.2" },
    { key: "passByRefViz", title: "函式傳值 vs 傳參考 (&)", tag: "Unit 0.3" },
    { key: "f91RecursionViz", title: "f91 巢狀遞迴與記憶化", tag: "CPE26F1" },
    { key: "queueCardsViz", title: "std::queue 丟撲克牌", tag: "CPE26F3" },
    { key: "minesweeperGridViz", title: "八方向 dr/dc 踩地雷", tag: "CPE26D2" },
    { key: "brainfuckTapeViz", title: "環狀陣列與負數安全取模", tag: "CPE26D3" },
    { key: "containersLisViz", title: "貨櫃堆疊 lower_bound/LIS", tag: "CPE26D5" },
    { key: "pigeonholesSymViz", title: "鴿舍雙指標對稱貪婪", tag: "CPE26F4" },
    { key: "sumsetsMitmViz", title: "折半枚舉 a+b = d-c", tag: "CPE26F5" },
    { key: "dijkstraGraphViz", title: "Dijkstra 點權轉邊權", tag: "CPE26F6" },
    { key: "quadtreeCanvasViz", title: "四元樹 32×32 畫布聯集", tag: "CPE26D6" },
    { key: "turtleDpViz", title: "疊烏龜倒序 0/1 背包 DP", tag: "CPE26F7" },
    { key: "inclusionExclusionViz", title: "廣義錯排與排容原理", tag: "CPE26D7" },
    { key: "backtrack23Viz", title: "23 Out of 5 回溯搜尋樹", tag: "CPE26H4" },
    { key: "extGcdViz", title: "擴展歐幾里得回推係數", tag: "CPE26H6" },
    { key: "digitDpViz", title: "數位 DP 與 KMP 自動機", tag: "CPE26H7" }
  ];

  function el(tag, cls = "", text = "") {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== "") e.textContent = text;
    return e;
  }

  function makePlayer(container, { controlsHtml = "", buildSteps, renderStep }) {
    container.innerHTML = "";
    const box = el("div", "viz-box");
    const ctrl = el("div", "viz-controls");
    ctrl.innerHTML = controlsHtml;

    const btnReset = el("button", "btn btn-sm btn-ghost", "⟲ 重置");
    const btnPrev = el("button", "btn btn-sm btn-ghost", "◀ 上一步");
    const btnPlay = el("button", "btn btn-sm btn-primary", "▶ 播放");
    const btnNext = el("button", "btn btn-sm btn-ghost", "下一步 ▶");
    const stepInfo = el("span", "pill muted", "0 / 0");
    ctrl.append(btnReset, btnPrev, btnPlay, btnNext, stepInfo);

    const stage = el("div", "viz-stage");
    const caption = el("div", "viz-caption", "");
    box.append(ctrl, stage, caption);
    container.appendChild(box);

    let steps = [];
    let idx = 0;
    let timer = null;

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      btnPlay.textContent = "▶ 播放";
    }

    function draw() {
      if (steps.length === 0) {
        stage.innerHTML = "";
        caption.textContent = "";
        stepInfo.textContent = "0 / 0";
        return;
      }
      idx = Math.max(0, Math.min(idx, steps.length - 1));
      stepInfo.textContent = `${idx + 1} / ${steps.length}`;
      renderStep(steps[idx], stage, caption);
      btnPrev.disabled = idx === 0;
      btnNext.disabled = idx === steps.length - 1;
    }

    function rebuild() {
      stop();
      steps = buildSteps(ctrl) || [];
      idx = 0;
      draw();
    }

    btnReset.onclick = () => { stop(); idx = 0; draw(); };
    btnPrev.onclick = () => { stop(); idx--; draw(); };
    btnNext.onclick = () => { stop(); idx++; draw(); };
    btnPlay.onclick = () => {
      if (timer) {
        stop();
        return;
      }
      if (idx >= steps.length - 1) idx = 0;
      btnPlay.textContent = "⏸ 暫停";
      timer = setInterval(() => {
        if (idx >= steps.length - 1) {
          stop();
          return;
        }
        idx++;
        draw();
      }, 850);
    };

    ctrl.querySelectorAll("[data-rebuild]").forEach((inp) => {
      inp.addEventListener("change", rebuild);
    });

    rebuild();
    return { destroy: stop, rebuild };
  }

  // 1. f91 Recursion & Memoization
  function f91RecursionViz(container) {
    return makePlayer(container, {
      controlsHtml: `<label class="mono">N = <input data-rebuild type="number" id="vizF91N" class="text-input" value="99" min="1" max="120" style="width:70px"/></label>`,
      buildSteps: (ctrl) => {
        const nInput = Math.max(1, Math.min(120, parseInt(ctrl.querySelector("#vizF91N").value || "99", 10)));
        const memo = {};
        const events = [];
        let callsWithMemo = 0;
        let rawCalls = 0;

        function simRaw(x) {
          rawCalls++;
          if (rawCalls > 50000) return 91;
          if (x >= 101) return x - 10;
          return simRaw(simRaw(x + 11));
        }
        simRaw(nInput);

        const stack = [];
        function f91(x) {
          callsWithMemo++;
          stack.push(`f91(${x})`);
          if (events.length < 40) {
            events.push({
              stack: [...stack],
              memo: { ...memo },
              msg: `進入 f91(${x})`,
              cur: x,
              hit: false
            });
          }
          let res;
          if (x >= 101) {
            res = x - 10;
            if (events.length < 40) {
              events.push({
                stack: [...stack],
                memo: { ...memo },
                msg: `${x} ≥ 101，觸發 Base Case，回傳 ${res}`,
                cur: x,
                hit: false
              });
            }
          } else if (memo[x] !== undefined) {
            res = memo[x];
            if (events.length < 40) {
              events.push({
                stack: [...stack],
                memo: { ...memo },
                msg: `命中快取 memo[${x}] = ${res}！直接回傳不展開`,
                cur: x,
                hit: true
              });
            }
          } else {
            const inner = f91(x + 11);
            res = f91(inner);
            memo[x] = res;
            if (events.length < 40) {
              events.push({
                stack: [...stack],
                memo: { ...memo },
                msg: `寫入快取 memo[${x}] = ${res}`,
                cur: x,
                hit: true
              });
            }
          }
          stack.pop();
          return res;
        }
        const ans = f91(nInput);
        events.push({
          stack: [],
          memo: { ...memo },
          msg: `完成！f91(${nInput}) = ${ans}。呼叫次數：記憶化 ${callsWithMemo} 次 vs 無記憶化 ${rawCalls >= 50000 ? "50,000+" : rawCalls} 次。`,
          cur: ans,
          hit: true
        });
        return events;
      },
      renderStep: (st, stage, caption) => {
        stage.innerHTML = "";
        const row1 = el("div", "mb-sm");
        row1.innerHTML = `<div class="tiny amber" style="font-weight:700;margin-bottom:4px">呼叫堆疊 Call Stack</div>`;
        const stackWrap = el("div", "viz-chip-row");
        if (st.stack.length === 0) {
          stackWrap.appendChild(el("span", "pill success", "堆疊已清空"));
        } else {
          st.stack.forEach((s, i) => {
            const c = el("div", "viz-cell" + (i === st.stack.length - 1 ? " active" : ""), s);
            stackWrap.appendChild(c);
          });
        }
        row1.appendChild(stackWrap);

        const row2 = el("div", "mt-sm");
        row2.innerHTML = `<div class="tiny" style="color:var(--fg-dim);font-weight:700;margin-bottom:4px">memo[] 已快取結果</div>`;
        const memoWrap = el("div", "viz-chip-row");
        const keys = Object.keys(st.memo).sort((a, b) => Number(a) - Number(b));
        if (keys.length === 0) memoWrap.appendChild(el("span", "pill muted", "尚未快取"));
        keys.slice(0, 18).forEach((k) => {
          memoWrap.appendChild(el("div", "viz-cell ok", `[${k}]=${st.memo[k]}`));
        });
        row2.appendChild(memoWrap);

        stage.append(row1, row2);
        caption.textContent = st.msg;
      }
    });
  }

  // 2. std::queue Throwing Cards Away I
  function queueCardsViz(container) {
    return makePlayer(container, {
      controlsHtml: `<label class="mono">牌數 N = <input data-rebuild type="number" id="vizCardN" class="text-input" value="7" min="1" max="15" style="width:65px"/></label>`,
      buildSteps: (ctrl) => {
        const n = Math.max(1, Math.min(15, parseInt(ctrl.querySelector("#vizCardN").value || "7", 10)));
        const q = Array.from({ length: n }, (_, i) => i + 1);
        const discarded = [];
        const steps = [{
          q: [...q],
          discarded: [],
          msg: n === 1
            ? "特例 N = 1！佇列僅有 1 張牌，while (q.size() >= 2) 不執行 → Discarded cards: 後面無空白！"
            : `初始將 1..${n} 依序 push 進 queue（左端為 front）。`
        }];
        while (q.length >= 2) {
          const top = q.shift();
          discarded.push(top);
          steps.push({
            q: [...q],
            discarded: [...discarded],
            msg: `步驟① 丟棄頂牌 q.front() = ${top} 並呼叫 q.pop()`
          });
          const moved = q.shift();
          q.push(moved);
          steps.push({
            q: [...q],
            discarded: [...discarded],
            msg: `步驟② 將新頂牌 ${moved} 移至尾端：q.push(${moved}); q.pop();`
          });
        }
        const outLine = discarded.length ? `Discarded cards: ${discarded.join(", ")}` : `Discarded cards:`;
        steps.push({
          q: [...q],
          discarded: [...discarded],
          msg: `模擬結束！輸出：「${outLine}」 / 「Remaining card: ${q[0]}」`
        });
        return steps;
      },
      renderStep: (st, stage, caption) => {
        stage.innerHTML = "";
        const l1 = el("div", "", "");
        l1.innerHTML = `<div style="font-size:12px;color:var(--fg-dim);margin-bottom:6px">Queue 佇列（左 = front 頂端，右 = back 牌底）</div>`;
        const row = el("div", "viz-chip-row");
        st.q.forEach((v, i) => {
          row.appendChild(el("div", "viz-cell" + (i === 0 ? " active" : ""), String(v)));
        });
        l1.appendChild(row);

        const l2 = el("div", "mt-md");
        l2.innerHTML = `<div style="font-size:12px;color:var(--fg-dim);margin-bottom:6px">Discarded cards:</div>`;
        const drow = el("div", "viz-chip-row");
        if (st.discarded.length === 0) {
          drow.appendChild(el("span", "pill muted", "（空 — 冒號後不可有多餘空白！）"));
        } else {
          st.discarded.forEach((v) => drow.appendChild(el("div", "viz-cell ok", String(v))));
        }
        l2.appendChild(drow);
        stage.append(l1, l2);
        caption.textContent = st.msg;
      }
    });
  }

  // 3. Minesweeper 8-direction interactive grid
  function minesweeperGridViz(container) {
    container.innerHTML = "";
    const box = el("div", "viz-box");
    const grid = [
      ["*", ".", ".", ".", "."],
      [".", ".", "*", ".", "."],
      [".", ".", ".", ".", "*"],
      [".", "*", ".", ".", "."]
    ];
    const R = grid.length, C = grid[0].length;
    const dr = [-1, -1, -1, 0, 0, 1, 1, 1];
    const dc = [-1, 0, 1, -1, 1, -1, 0, 1];
    let sel = { r: 1, c: 1 };

    const ctrl = el("div", "viz-controls");
    ctrl.innerHTML = `<span class="pill">點擊任意格子觀察八方向掃描</span><span class="pill muted">雙擊切換地雷 *</span>`;
    const stage = el("div", "viz-stage");
    const caption = el("div", "viz-caption");
    box.append(ctrl, stage, caption);
    container.appendChild(box);

    function render() {
      stage.innerHTML = "";
      const g = el("div", "viz-grid");
      g.style.gridTemplateColumns = `repeat(${C}, 42px)`;

      const neighbors = new Set();
      let mines = 0;
      for (let d = 0; d < 8; d++) {
        const nr = sel.r + dr[d], nc = sel.c + dc[d];
        if (nr >= 0 && nr < R && nc >= 0 && nc < C) {
          neighbors.add(`${nr},${nc}`);
          if (grid[nr][nc] === "*") mines++;
        }
      }

      for (let r = 0; r < R; r++) {
        for (let c = 0; c < C; c++) {
          const isMine = grid[r][c] === "*";
          let cnt = 0;
          if (!isMine) {
            for (let d = 0; d < 8; d++) {
              const nr = r + dr[d], nc = c + dc[d];
              if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === "*") cnt++;
            }
          }
          const cell = el("div", "viz-cell", isMine ? "*" : String(cnt));
          if (r === sel.r && c === sel.c) cell.classList.add("active");
          else if (neighbors.has(`${r},${c}`) && isMine) cell.classList.add("mine");
          else if (neighbors.has(`${r},${c}`)) cell.classList.add("ok");
          else if (isMine) cell.classList.add("mine");

          cell.onclick = () => { sel = { r, c }; render(); };
          cell.ondblclick = () => {
            grid[r][c] = grid[r][c] === "*" ? "." : "*";
            sel = { r, c };
            render();
          };
          g.appendChild(cell);
        }
      }
      stage.appendChild(g);
      caption.textContent = grid[sel.r][sel.c] === "*"
        ? `(${sel.r}, ${sel.c}) 本身是地雷 '*'，直接輸出 '*'。`
        : `掃描 (${sel.r}, ${sel.c}) 的 8 個偏移鄰格：在邊界內共 ${neighbors.size} 格，其中 ${mines} 顆地雷！`;
    }
    render();
    return { destroy: () => {} };
  }

  // 4. Brainfuck Circular Tape (10 visible cells around 0..9 + wrap demo)
  function brainfuckTapeViz(container) {
    return makePlayer(container, {
      controlsHtml: `<label class="mono">指令 = <input data-rebuild type="text" id="vizBfCmd" class="text-input" value="<<--->>+++++++" style="width:180px"/></label>`,
      buildSteps: (ctrl) => {
        const cmd = (ctrl.querySelector("#vizBfCmd").value || "").replace(/[^><+\-]/g, "");
        const M = 10;
        const mem = Array(M).fill(0);
        let ptr = 0;
        const steps = [{ mem: [...mem], ptr, cmd: "開始", msg: `示範用 ${M} 格環狀陣列（實題為 100 格），指標 ptr = 0，數值 mod 256。` }];
        for (const ch of cmd.slice(0, 32)) {
          let msg = "";
          if (ch === ">") {
            const old = ptr;
            ptr = (ptr + 1) % M;
            msg = `'>' 右移：(${old} + 1) % ${M} = ${ptr}`;
          } else if (ch === "<") {
            const old = ptr;
            ptr = (ptr + M - 1) % M;
            msg = `'<' 左移防負數：(${old} + ${M - 1}) % ${M} = ${ptr}`;
          } else if (ch === "+") {
            const old = mem[ptr];
            mem[ptr] = (mem[ptr] + 1) % 256;
            msg = `'+' 加一：mem[${ptr}] = (${old} + 1) % 256 = ${mem[ptr]} (0x${mem[ptr].toString(16).toUpperCase().padStart(2, "0")})`;
          } else if (ch === "-") {
            const old = mem[ptr];
            mem[ptr] = (mem[ptr] + 255) % 256;
            msg = `'-' 減一防負數：mem[${ptr}] = (${old} + 255) % 256 = ${mem[ptr]} (0x${mem[ptr].toString(16).toUpperCase().padStart(2, "0")})`;
          }
          steps.push({ mem: [...mem], ptr, cmd: ch, msg });
        }
        return steps;
      },
      renderStep: (st, stage, caption) => {
        stage.innerHTML = "";
        const row = el("div", "viz-chip-row");
        st.mem.forEach((v, i) => {
          const hex = v.toString(16).toUpperCase().padStart(2, "0");
          const cell = el("div", "viz-cell" + (i === st.ptr ? " active" : ""));
          cell.innerHTML = `<div style="font-size:10px;opacity:.65">[${i}]</div><div>${hex}</div><div style="font-size:10px;opacity:.65">(${v})</div>`;
          row.appendChild(cell);
        });
        stage.appendChild(row);
        caption.textContent = st.msg;
      }
    });
  }

  // 5. Containers / Patience Sorting / lower_bound LIS
  function containersLisViz(container) {
    return makePlayer(container, {
      controlsHtml: `<label class="mono">貨櫃序列 = <input data-rebuild type="text" id="vizContStr" class="text-input" value="ACMICPC" style="width:180px"/></label>`,
      buildSteps: (ctrl) => {
        const s = (ctrl.querySelector("#vizContStr").value || "ACMICPC").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 20);
        const tops = [];
        const stacks = [];
        const steps = [{ tops: [], stacks: [], hi: -1, msg: `準備依序進場：${s}` }];
        for (let i = 0; i < s.length; i++) {
          const c = s[i];
          let pos = tops.length;
          for (let j = 0; j < tops.length; j++) {
            if (tops[j] >= c) { pos = j; break; }
          }
          let msg;
          if (pos === tops.length) {
            tops.push(c);
            stacks.push([c]);
            msg = `貨櫃 '${c}'：所有頂端都 < '${c}'，lower_bound 回傳 end() → 開新堆疊 #${pos + 1}。`;
          } else {
            const old = tops[pos];
            tops[pos] = c;
            stacks[pos].push(c);
            msg = `貨櫃 '${c}'：lower_bound 找到第一個 >= '${c}' 的堆疊 #${pos + 1}（原頂端 '${old}'），覆蓋為 '${c}'！`;
          }
          steps.push({ tops: [...tops], stacks: stacks.map((st) => [...st]), hi: pos, msg });
        }
        steps.push({
          tops: [...tops],
          stacks: stacks.map((st) => [...st]),
          hi: -1,
          msg: `完成！最少需要 ${tops.length} 個堆疊（同時也是字串的 Strict LIS 長度）。`
        });
        return steps;
      },
      renderStep: (st, stage, caption) => {
        stage.innerHTML = "";
        const cols = el("div", "stack-cols");
        if (st.stacks.length === 0) {
          cols.appendChild(el("span", "pill muted", "尚無堆疊"));
        }
        st.stacks.forEach((arr, idx) => {
          const col = el("div", "stack-col" + (idx === st.hi ? " highlight" : ""));
          arr.forEach((ch, k) => {
            col.appendChild(el("div", "stack-box" + (k === arr.length - 1 ? " top" : ""), ch));
          });
          cols.appendChild(col);
        });
        stage.appendChild(cols);
        const topsBar = el("div", "mt-sm mono");
        topsBar.style.fontSize = "12.5px";
        topsBar.textContent = `tops = [${st.tops.join(", ")}]（永遠保持遞增！）`;
        stage.appendChild(topsBar);
        caption.textContent = st.msg;
      }
    });
  }

  // 6. Pigeonholes Symmetric Two-Pointer Greedy (Demo from PDF Example 4 N=10)
  function pigeonholesSymViz(container) {
    const weights = { A: 3, B: 1, C: 0, D: 6, E: 8, F: 6, G: 9, H: 7, I: 4, J: 7 };
    const letters = Object.keys(weights);
    return makePlayer(container, {
      controlsHtml: `<span class="pill">PDF 範例 4 (N=10)：對稱等距字典序最小化</span>`,
      buildSteps: () => {
        const n = letters.length;
        const used = new Set();
        const ans = Array(n).fill(null);
        let l = 0, r = n - 1;
        const steps = [{ ans: [...ans], l, r, msg: "初始空架子：雙指標 l=0, r=9 由外向內配對。" }];
        while (l <= r) {
          let w1 = -1;
          letters.forEach((ch) => { if (!used.has(ch) && weights[ch] > w1) w1 = weights[ch]; });
          const s1 = letters.filter((ch) => !used.has(ch) && weights[ch] === w1);
          if (s1.length >= 2) {
            const u = s1[0], v = s1[s1.length - 1];
            ans[l] = u; ans[r] = v; used.add(u); used.add(v);
            steps.push({
              ans: [...ans], l, r,
              msg: `情況 A（最大權重 ${w1} 有 ${s1.length} 個：${s1.join(",")}）：左端 l=${l} 放最小 '${u}'，右端 r=${r} 放最大 '${v}'。`
            });
          } else {
            const u = s1[0];
            let w2 = -1;
            letters.forEach((ch) => { if (!used.has(ch) && ch !== u && weights[ch] > w2) w2 = weights[ch]; });
            const s2 = letters.filter((ch) => !used.has(ch) && ch !== u && weights[ch] === w2);
            if (s2[0] < u) {
              const v = s2[0];
              ans[l] = v; ans[r] = u; used.add(u); used.add(v);
              steps.push({
                ans: [...ans], l, r,
                msg: `情況 B①：唯一最大 '${u}'(${w1})，次大集合 {${s2.join(",")}}(${w2}) 中 '${v}' < '${u}' → 互換！左放 '${v}'、右放 '${u}'！`
              });
            } else {
              const v = s2[s2.length - 1];
              ans[l] = u; ans[r] = v; used.add(u); used.add(v);
              steps.push({
                ans: [...ans], l, r,
                msg: `情況 B②：唯一最大 '${u}'(${w1})，次大集合全 > '${u}' → 左放 '${u}'、右放最大 '${v}'！`
              });
            }
          }
          l++; r--;
        }
        return steps;
      },
      renderStep: (st, stage, caption) => {
        stage.innerHTML = "";
        const row = el("div", "viz-chip-row");
        st.ans.forEach((ch, idx) => {
          const cell = el("div", "viz-cell" + (idx === st.l || idx === st.r ? " active" : (ch ? " ok" : "")));
          cell.innerHTML = ch
            ? `<div><strong>${ch}</strong></div><div style="font-size:10.5px">(${weights[ch]})</div><div style="font-size:10px;opacity:.6">i=${idx}</div>`
            : `<div style="opacity:.4">_</div><div style="font-size:10px;opacity:.4">i=${idx}</div>`;
          row.appendChild(cell);
        });
        stage.appendChild(row);
        caption.textContent = st.msg;
      }
    });
  }

  // 7. Sumsets Meet-in-the-Middle a+b = d-c
  function sumsetsMitmViz(container) {
    const arr = [2, 3, 5, 7, 12];
    return makePlayer(container, {
      controlsHtml: `<span class="pill">範例 S = [2, 3, 5, 7, 12]｜移項 a+b = d-c</span>`,
      buildSteps: () => {
        const pairs = [];
        for (let i = 0; i < arr.length; i++) {
          for (let j = i + 1; j < arr.length; j++) {
            pairs.push({ sum: arr[i] + arr[j], i, j, txt: `${arr[i]}+${arr[j]}=${arr[i] + arr[j]}` });
          }
        }
        pairs.sort((a, b) => a.sum - b.sum);
        const steps = [{ pairs, hiPair: -1, d: -1, c: -1, msg: `步驟① 預建所有兩數之和 a+b 並排序（共 ${pairs.length} 組）。` }];
        let found = false;
        for (let d = arr.length - 1; d >= 0 && !found; d--) {
          for (let c = 0; c < arr.length && !found; c++) {
            if (c === d) continue;
            const target = arr[d] - arr[c];
            const idx = pairs.findIndex((p) => p.sum >= target);
            const hit = idx !== -1 && pairs[idx].sum === target;
            const distinct = hit && pairs[idx].i !== d && pairs[idx].i !== c && pairs[idx].j !== d && pairs[idx].j !== c;
            steps.push({
              pairs,
              hiPair: hit ? idx : -1,
              d, c,
              msg: hit
                ? (distinct
                  ? `命中！d=${arr[d]}, c=${arr[c]} → target=${target}，配對 ${pairs[idx].txt}（四索引皆相異）→ 答案 = ${arr[d]}！`
                  : `撞到重複索引！d=${arr[d]}, c=${arr[c]} → target=${target}，但 ${pairs[idx].txt} 與 c/d 重疊，跳過。`)
                : `檢查 d=${arr[d]}, c=${arr[c]} → 二分搜 target = ${target}（未找到）`
            });
            if (distinct) found = true;
          }
        }
        return steps;
      },
      renderStep: (st, stage, caption) => {
        stage.innerHTML = "";
        const top = el("div", "viz-chip-row mb-sm");
        arr.forEach((v, i) => {
          const cls = i === st.d ? " active" : (i === st.c ? " mine" : "");
          top.appendChild(el("div", "viz-cell" + cls, `${v}${i === st.d ? " (d)" : i === st.c ? " (c)" : ""}`));
        });
        const label = el("div", "mb-sm");
        label.style.fontSize = "12px";
        label.style.color = "var(--fg-dim)";
        label.textContent = "已排序的 (a + b) 數對陣列：";
        const prow = el("div", "viz-chip-row");
        st.pairs.forEach((p, idx) => {
          prow.appendChild(el("div", "viz-cell" + (idx === st.hiPair ? " ok" : ""), p.txt));
        });
        stage.append(top, label, prow);
        caption.textContent = st.msg;
      }
    });
  }

  // 8. Dijkstra Graph Visualizer (PDF Map #1)
  function dijkstraGraphViz(container) {
    const nodes = [
      { id: 0, name: "mirpur12", fee: 5, x: 85, y: 118 },
      { id: 1, name: "farmgate", fee: 8, x: 350, y: 50 },
      { id: 2, name: "newmarket", fee: 5, x: 350, y: 186 },
      { id: 3, name: "gulistan", fee: 10, x: 615, y: 118 }
    ];
    const edges = [
      { u: 0, v: 1, d: 12 },
      { u: 0, v: 2, d: 20 },
      { u: 1, v: 3, d: 10 },
      { u: 2, v: 3, d: 8 }
    ];
    return makePlayer(container, {
      controlsHtml: `<span class="pill">PDF Map #1：mirpur12 → gulistan（油資 2/km + 進站費）</span>`,
      buildSteps: () => {
        const adj = nodes.map(() => []);
        edges.forEach((e) => {
          adj[e.u].push({ to: e.v, cost: e.d * 2 + nodes[e.v].fee });
          adj[e.v].push({ to: e.u, cost: e.d * 2 + nodes[e.u].fee });
        });
        const dist = [nodes[0].fee, Infinity, Infinity, Infinity];
        const parent = [-1, -1, -1, -1];
        const pq = [{ d: dist[0], u: 0 }];
        const visited = new Set();
        const steps = [{ dist: [...dist], parent: [...parent], pq: [...pq], cur: 0, path: [], msg: `初始化起點 mirpur12：dist[0] = 起點站費 ${nodes[0].fee}，放入 Min-Heap。` }];
        while (pq.length > 0) {
          pq.sort((a, b) => a.d - b.d);
          const { d, u } = pq.shift();
          if (d > dist[u]) continue;
          visited.add(u);
          steps.push({ dist: [...dist], parent: [...parent], pq: [...pq], cur: u, path: [], msg: `彈出最小成本節點 ${nodes[u].name} (dist=${d})` });
          if (u === 3) break;
          for (const e of adj[u]) {
            if (dist[u] + e.cost < dist[e.to]) {
              dist[e.to] = dist[u] + e.cost;
              parent[e.to] = u;
              pq.push({ d: dist[e.to], u: e.to });
              steps.push({
                dist: [...dist], parent: [...parent], pq: [...pq], cur: u, path: [],
                msg: `鬆弛 ${nodes[u].name} → ${nodes[e.to].name}（邊權 ${e.cost}）：dist[${nodes[e.to].name}] 更新為 ${dist[e.to]}`
              });
            }
          }
        }
        const path = [];
        for (let cur = 3; cur !== -1; cur = parent[cur]) path.push(cur);
        path.reverse();
        const fare = ((dist[3] * 1.1) / 30).toFixed(2);
        steps.push({
          dist: [...dist], parent: [...parent], pq: [], cur: -1, path,
          msg: `回溯最佳路徑：${path.map((i) => nodes[i].name).join(" → ")}，總成本 = ${dist[3]}，每人票價 = ${dist[3]}×1.1/30 = ${fare} taka！`
        });
        return steps;
      },
      renderStep: (st, stage, caption) => {
        const pathEdges = new Set();
        for (let i = 0; i + 1 < st.path.length; i++) {
          pathEdges.add(`${st.path[i]}-${st.path[i + 1]}`);
          pathEdges.add(`${st.path[i + 1]}-${st.path[i]}`);
        }
        const svgEdges = edges.map((e) => {
          const a = nodes[e.u], b = nodes[e.v];
          const onPath = pathEdges.has(`${e.u}-${e.v}`);
          const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
          return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${onPath ? "var(--success)" : "var(--border-strong)"}" stroke-width="${onPath ? 4 : 2}"/>
            <rect x="${mx - 38}" y="${my - 12}" width="76" height="22" rx="6" fill="var(--card)" stroke="var(--card-border)"/>
            <text x="${mx}" y="${my + 3}" text-anchor="middle" font-size="11" fill="var(--fg-muted)">${e.d}km (${e.d * 2})</text>`;
        }).join("");
        const svgNodes = nodes.map((nd) => {
          const active = nd.id === st.cur;
          const inPath = st.path.includes(nd.id);
          const stroke = active ? "var(--primary)" : inPath ? "var(--success)" : "var(--card-border-strong)";
          const fill = active ? "var(--primary-soft)" : inPath ? "var(--success-soft)" : "var(--card)";
          const dv = st.dist[nd.id] === Infinity ? "∞" : st.dist[nd.id];
          return `<g>
            <rect x="${nd.x - 66}" y="${nd.y - 28}" width="132" height="56" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
            <text x="${nd.x}" y="${nd.y - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--fg)">${nd.name}</text>
            <text x="${nd.x}" y="${nd.y + 12}" text-anchor="middle" font-size="11" fill="var(--fg-dim)">站費 ${nd.fee}｜dist=${dv}</text>
          </g>`;
        }).join("");
        stage.innerHTML = `<svg class="svg-graph" viewBox="0 0 700 235">${svgEdges}${svgNodes}</svg>`;
        caption.textContent = st.msg;
      }
    });
  }

  // 9. Quadtree 32x32 Canvas Union Visualizer
  function quadtreeCanvasViz(container) {
    container.innerHTML = "";
    const box = el("div", "viz-box");
    const ctrl = el("div", "viz-controls");
    ctrl.innerHTML = `
      <label class="mono">s1: <input id="qtS1" class="text-input" value="ppeeefpffeefe" style="width:155px"/></label>
      <label class="mono">s2: <input id="qtS2" class="text-input" value="pefepeefe" style="width:140px"/></label>
      <button class="btn btn-sm btn-primary" id="qtDrawBtn">繪製聯集</button>`;
    const stage = el("div", "viz-stage");
    stage.style.display = "flex";
    stage.style.gap = "18px";
    stage.style.flexWrap = "wrap";
    stage.style.alignItems = "center";

    function makeCv(label) {
      const wrap = el("div", "");
      wrap.style.textAlign = "center";
      const cv = document.createElement("canvas");
      cv.width = 160; cv.height = 160;
      cv.className = "quad-canvas";
      wrap.append(cv, el("div", "mt-xs mono", label));
      return { wrap, cv };
    }
    const c1 = makeCv("影像 s1（琥珀）");
    const c2 = makeCv("影像 s2（草綠）");
    const cu = makeCv("聯集 s1 ∪ s2");
    stage.append(c1.wrap, c2.wrap, cu.wrap);
    const caption = el("div", "viz-caption");
    box.append(ctrl, stage, caption);
    container.appendChild(box);

    function parse(s) {
      const grid = Array.from({ length: 32 }, () => Array(32).fill(false));
      const state = { idx: 0 };
      function draw(r, c, len) {
        if (state.idx >= s.length) return;
        const ch = s[state.idx++];
        if (ch === "f") {
          for (let i = r; i < r + len; i++)
            for (let j = c; j < c + len; j++) grid[i][j] = true;
        } else if (ch === "p") {
          const h = len >> 1;
          draw(r, c + h, h);
          draw(r, c, h);
          draw(r + h, c, h);
          draw(r + h, c + h, h);
        }
      }
      draw(0, 0, 32);
      return grid;
    }

    function renderGrid(cv, g1, g2) {
      const ctx = cv.getContext("2d");
      ctx.clearRect(0, 0, 160, 160);
      const scale = 5;
      for (let r = 0; r < 32; r++) {
        for (let c = 0; c < 32; c++) {
          const a = g1 && g1[r][c], b = g2 && g2[r][c];
          if (a && b) ctx.fillStyle = "#e4b25c";
          else if (a) ctx.fillStyle = "#d98a42";
          else if (b) ctx.fillStyle = "#8fb37c";
          else continue;
          ctx.fillRect(c * scale, r * scale, scale, scale);
        }
      }
    }

    function update() {
      const s1 = ctrl.querySelector("#qtS1").value.trim().toLowerCase();
      const s2 = ctrl.querySelector("#qtS2").value.trim().toLowerCase();
      const g1 = parse(s1), g2 = parse(s2);
      let cnt1 = 0, cnt2 = 0, cntU = 0;
      for (let r = 0; r < 32; r++)
        for (let c = 0; c < 32; c++) {
          if (g1[r][c]) cnt1++;
          if (g2[r][c]) cnt2++;
          if (g1[r][c] || g2[r][c]) cntU++;
        }
      renderGrid(c1.cv, g1, null);
      renderGrid(c2.cv, null, g2);
      renderGrid(cu.cv, g1, g2);
      caption.textContent = `s1 黑點 = ${cnt1}，s2 黑點 = ${cnt2} → 聯集結果：There are ${cntU} black pixels.`;
    }
    ctrl.querySelector("#qtDrawBtn").onclick = update;
    update();
    return { destroy: () => {} };
  }

  // 10. Turtle Stacking 0/1 Knapsack DP
  function turtleDpViz(container) {
    const raw = [{ w: 300, s: 1000 }, { w: 1000, s: 1200 }, { w: 200, s: 600 }, { w: 100, s: 101 }];
    const turtles = [...raw].sort((a, b) => a.s - b.s || a.w - b.w);
    return makePlayer(container, {
      controlsHtml: `<span class="pill">按負重 s 排序：(100,101) → (200,600) → (300,1000) → (1000,1200)</span>`,
      buildSteps: () => {
        const n = turtles.length;
        const INF = 1e9;
        const dp = Array(n + 1).fill(INF);
        dp[0] = 0;
        let maxH = 0;
        const steps = [{ dp: [...dp], ti: -1, k: -1, msg: "初始化 dp[0] = 0（0 隻總重 0），其餘為 INF。" }];
        for (let i = 0; i < n; i++) {
          const t = turtles[i];
          for (let k = maxH + 1; k >= 1; k--) {
            if (dp[k - 1] < INF) {
              const nw = dp[k - 1] + t.w;
              if (nw <= t.s && nw < dp[k]) {
                dp[k] = nw;
                if (k > maxH) maxH = k;
                steps.push({
                  dp: [...dp], ti: i, k,
                  msg: `放入烏龜 #${i + 1}(w=${t.w}, s=${t.s})：倒序檢查 k=${k}，${dp[k - 1]}+${t.w}=${nw} ≤ ${t.s} ✔ → 更新 dp[${k}]=${nw}`
                });
              } else {
                steps.push({
                  dp: [...dp], ti: i, k,
                  msg: `檢查烏龜 #${i + 1}(w=${t.w}, s=${t.s}) 於 k=${k}：${dp[k - 1]}+${t.w}=${nw} ${nw > t.s ? `> ${t.s} 壓垮！` : `≥ dp[${k}] 不更新`}`
                });
              }
            }
          }
        }
        steps.push({ dp: [...dp], ti: -1, k: maxH, msg: `完成！最大合法疊高 maxHeight = ${maxH} 隻。` });
        return steps;
      },
      renderStep: (st, stage, caption) => {
        stage.innerHTML = "";
        const row = el("div", "viz-chip-row");
        st.dp.forEach((v, k) => {
          const cell = el("div", "viz-cell" + (k === st.k ? " active" : (v < 1e9 ? " ok" : "")));
          cell.innerHTML = `<div style="font-size:10px;opacity:.7">dp[${k}]</div><div>${v >= 1e9 ? "∞" : v}</div>`;
          row.appendChild(cell);
        });
        stage.appendChild(row);
        caption.textContent = st.msg;
      }
    });
  }

  // 11. Inclusion-Exclusion (Arrange the Numbers)
  function inclusionExclusionViz(container) {
    container.innerHTML = "";
    const box = el("div", "viz-box");
    const ctrl = el("div", "viz-controls");
    ctrl.innerHTML = `
      <label class="mono">N=<input id="ieN" type="number" class="text-input" value="5" min="1" max="10" style="width:55px"/></label>
      <label class="mono">M=<input id="ieM" type="number" class="text-input" value="3" min="1" max="10" style="width:55px"/></label>
      <label class="mono">K=<input id="ieK" type="number" class="text-input" value="2" min="0" max="10" style="width:55px"/></label>
      <button class="btn btn-sm btn-primary" id="ieCalc">計算拆解</button>`;
    const stage = el("div", "viz-stage");
    const caption = el("div", "viz-caption");
    box.append(ctrl, stage, caption);
    container.appendChild(box);

    function fact(x) { let r = 1; for (let i = 2; i <= x; i++) r *= i; return r; }
    function comb(n, k) { if (k < 0 || k > n) return 0; return fact(n) / (fact(k) * fact(n - k)); }

    function update() {
      let N = Math.max(1, Math.min(10, parseInt(ctrl.querySelector("#ieN").value || "5", 10)));
      let M = Math.max(1, Math.min(N, parseInt(ctrl.querySelector("#ieM").value || "3", 10)));
      let K = Math.max(0, Math.min(M, parseInt(ctrl.querySelector("#ieK").value || "2", 10)));
      ctrl.querySelector("#ieM").value = M;
      ctrl.querySelector("#ieK").value = K;

      const cmk = comb(M, K);
      const terms = [];
      let sum = 0;
      for (let j = 0; j <= M - K; j++) {
        const sign = j % 2 === 1 ? -1 : 1;
        const val = comb(M - K, j) * fact(N - K - j);
        sum += sign * val;
        terms.push({ j, sign, val, label: `${sign === -1 ? "−" : (j === 0 ? "" : "+")} C(${M - K},${j})·${N - K - j}! = ${sign === -1 ? "-" : ""}${val}` });
      }
      stage.innerHTML = "";
      const row = el("div", "viz-chip-row mb-sm");
      row.appendChild(el("div", "viz-cell ok", `固定原位 K=${K} → C(${M},${K})=${cmk}`));
      row.appendChild(el("div", "viz-cell mine", `前段禁區 M-K=${M - K}`));
      row.appendChild(el("div", "viz-cell", `後段自由 N-M=${N - M}`));
      stage.appendChild(row);

      const trow = el("div", "viz-chip-row");
      terms.forEach((t) => {
        trow.appendChild(el("div", "viz-cell" + (t.sign === 1 ? " ok" : " mine"), t.label));
      });
      stage.appendChild(trow);
      caption.textContent = `總排列數 = C(${M},${K}) × (${sum}) = ${cmk} × ${sum} = ${cmk * sum}（試試 N=3, M=2, K=1 驗證為何不能套純錯排 D(1)=0！）`;
    }
    ctrl.querySelector("#ieCalc").onclick = update;
    ["#ieN", "#ieM", "#ieK"].forEach((s) => ctrl.querySelector(s).addEventListener("change", update));
    update();
    return { destroy: () => {} };
  }

  // U0.1: int vs long long overflow & integer vs floating-point division sandbox
  function cppTypesViz(container) {
    container.innerHTML = "";
    const box = el("div", "viz-box");
    const ctrl = el("div", "viz-controls");
    ctrl.innerHTML = `
      <label class="mono">a = <input id="tvA" type="number" class="text-input" value="100000" style="width:110px"/></label>
      <label class="mono">b = <input id="tvB" type="number" class="text-input" value="100000" style="width:110px"/></label>
      <button class="btn btn-sm btn-ghost" id="tvPresetOv">溢位範例</button>
      <button class="btn btn-sm btn-ghost" id="tvPresetDiv">除法範例 (5, 2)</button>`;
    const stage = el("div", "viz-stage");
    const caption = el("div", "viz-caption");
    box.append(ctrl, stage, caption);
    container.appendChild(box);

    function toInt32(big) {
      return Number(BigInt.asIntN(32, big));
    }

    function update() {
      const aNum = parseInt(ctrl.querySelector("#tvA").value || "0", 10);
      const bNum = parseInt(ctrl.querySelector("#tvB").value || "0", 10);
      const aBig = BigInt(aNum);
      const bBig = BigInt(bNum);
      const exactProd = aBig * bBig;
      const int32Prod = toInt32(exactProd);
      const overflow = exactProd !== BigInt(int32Prod);
      const intDiv = bNum === 0 ? "ERR (除以 0)" : String(Math.trunc(aNum / bNum));
      const dblDiv = bNum === 0 ? "ERR (除以 0)" : (aNum / bNum).toFixed(4);

      stage.innerHTML = `
        <div class="mem-grid">
          <div class="mem-panel">
            <div class="mem-panel-title">乘法：int vs long long</div>
            <div class="mem-slot ${overflow ? "mine" : "ok"}" style="border-color:${overflow ? "var(--error)" : "var(--success)"};background:${overflow ? "var(--error-soft)" : "var(--success-soft)"}">
              <span>int (32-bit)</span><span>${int32Prod}${overflow ? " 溢位!" : ""}</span>
            </div>
            <div class="mem-slot changed">
              <span>long long (64-bit)</span><span>${exactProd.toString()}</span>
            </div>
          </div>
          <div class="mem-panel">
            <div class="mem-panel-title">除法：整數除法 vs 浮點除法</div>
            <div class="mem-slot">
              <span>a / b (int)</span><span>${intDiv}</span>
            </div>
            <div class="mem-slot alias">
              <span>(double)a / b</span><span>${dblDiv}</span>
            </div>
          </div>
        </div>`;

      caption.textContent = overflow
        ? `警告！${aNum} × ${bNum} 超過 32 位元 int 上限 (2,147,483,647)，會溢位變成 ${int32Prod}！請改用 long long。`
        : `目前結果仍在 int 安全範圍內；但若題目數字可能 ≥ 10^5 相乘或 ≥ 10^9 相加，一律宣告 long long 最保險。`;
    }

    ctrl.querySelector("#tvPresetOv").onclick = () => {
      ctrl.querySelector("#tvA").value = "100000";
      ctrl.querySelector("#tvB").value = "100000";
      update();
    };
    ctrl.querySelector("#tvPresetDiv").onclick = () => {
      ctrl.querySelector("#tvA").value = "5";
      ctrl.querySelector("#tvB").value = "2";
      update();
    };
    ctrl.querySelector("#tvA").addEventListener("input", update);
    ctrl.querySelector("#tvB").addEventListener("input", update);
    update();
    return { destroy: () => {} };
  }

  // U0.2: 0-based string/array index & ASCII c - 'a' explorer
  function arrayIndexViz(container) {
    container.innerHTML = "";
    const box = el("div", "viz-box");
    const ctrl = el("div", "viz-controls");
    ctrl.innerHTML = `<label class="mono">字串 s = <input id="aiStr" class="text-input" value="amber" maxlength="14" style="width:160px"/></label><span class="pill">點擊任一格子查看索引與 ASCII</span>`;
    const stage = el("div", "viz-stage");
    const caption = el("div", "viz-caption");
    box.append(ctrl, stage, caption);
    container.appendChild(box);

    let sel = 0;
    function render() {
      const raw = (ctrl.querySelector("#aiStr").value || "amber").slice(0, 14);
      if (sel >= raw.length) sel = Math.max(0, raw.length - 1);
      stage.innerHTML = "";
      const row = el("div", "viz-chip-row");
      for (let i = 0; i < raw.length; i++) {
        const ch = raw[i];
        const cell = el("div", "viz-cell" + (i === sel ? " active" : ""));
        cell.style.cursor = "pointer";
        cell.innerHTML = `<div style="font-size:10px;opacity:.65">s[${i}]</div><div><strong>'${ch}'</strong></div><div style="font-size:10px;opacity:.65">${ch.charCodeAt(0)}</div>`;
        cell.onclick = () => { sel = i; render(); };
        row.appendChild(cell);
      }
      stage.appendChild(row);
      if (raw.length === 0) {
        caption.textContent = "字串長度 s.size() = 0（空字串）。";
        return;
      }
      const ch = raw[sel];
      const code = ch.charCodeAt(0);
      let extra = "";
      if (ch >= "a" && ch <= "z") extra = `小寫字母：'${ch}' - 'a' = ${code - 97}（可直接當 cnt[0..25] 索引！）`;
      else if (ch >= "A" && ch <= "Z") extra = `大寫字母：'${ch}' - 'A' = ${code - 65}（可直接當 cnt[0..25] 索引！）`;
      else if (ch >= "0" && ch <= "9") extra = `數字字元：'${ch}' - '0' = ${code - 48}（轉成真正的整數值！）`;
      else extra = `非英數字元（ASCII = ${code}），做陣列索引前務必先用 if 檢查範圍！`;
      caption.textContent = `s.size() = ${raw.length}（合法索引 0 ~ ${raw.length - 1}）｜目前選取 s[${sel}] = '${ch}'，ASCII = ${code}｜${extra}`;
    }
    ctrl.querySelector("#aiStr").addEventListener("input", render);
    render();
    return { destroy: () => {} };
  }

  // U0.3: Pass-by-value (int x) vs Pass-by-reference (int& x) memory comparison
  function passByRefViz(container) {
    return makePlayer(container, {
      controlsHtml: `<span class="pill">比較 addOne(int x) vs addOneRef(int&amp; x)</span>`,
      buildSteps: () => [
        { valA: 10, valX: null, valB: 10, refLinked: false, changedB: false, msg: "初始狀態：main() 中宣告了 a = 10（左邊）與 b = 10（右邊）。" },
        { valA: 10, valX: 10, valB: 10, refLinked: true, changedB: false, msg: "呼叫函式：左邊「傳值」複製出一份新的 x = 10；右邊「傳參考 int& r」直接綁定 b 本人（共用同一個記憶體位址）！" },
        { valA: 10, valX: 11, valB: 11, refLinked: true, changedB: true, msg: "函式內執行 +1：左邊改的是影本 x（變成 11），a 紋絲不動仍是 10；右邊改的是 r 就是改 b 本人（b 變成 11）！" },
        { valA: 10, valX: null, valB: 11, refLinked: false, changedB: true, msg: "函式結束：x 被銷毀，所以 a 還是 10；但 b 永久變成 11！這就是四元樹 int& idx 與 swap(int& a, int& b) 能生效的秘密！" }
      ],
      renderStep: (st, stage, caption) => {
        stage.innerHTML = `
          <div class="mem-grid">
            <div class="mem-panel">
              <div class="mem-panel-title">傳值 Pass by Value：void addOne(int x)</div>
              <div class="mem-slot"><span>main::a</span><span>${st.valA}</span></div>
              <div class="mem-slot" style="opacity:${st.valX === null ? 0.35 : 1}">
                <span>函式複本 x</span><span>${st.valX === null ? "（不存在）" : st.valX}</span>
              </div>
            </div>
            <div class="mem-panel">
              <div class="mem-panel-title">傳參考 Pass by Reference：void addOneRef(int&amp; r)</div>
              <div class="mem-slot ${st.changedB ? "changed" : st.refLinked ? "alias" : ""}">
                <span>main::b ${st.refLinked ? "（與 r 同位址）" : ""}</span><span>${st.valB}</span>
              </div>
              <div class="mem-slot ${st.refLinked ? "alias" : ""}" style="opacity:${st.refLinked ? 1 : 0.35}">
                <span>別名 r → b</span><span>${st.refLinked ? `${st.valB} (共用)` : "（已解除）"}</span>
              </div>
            </div>
          </div>`;
        caption.textContent = st.msg;
      }
    });
  }

  // 15. Backtracking 23 Out of 5 (CPE26H4)
  function backtrack23Viz(container) {
    return makePlayer(container, {
      controlsHtml: `<span class="pill muted">範例：1 2 3 4 5 → 找 = 23</span>`,
      buildSteps: () => {
        const nums = [1, 2, 3, 4, 5];
        const steps = [];
        const used = [false, false, false, false, false];
        const path = [];
        let found = false;
        function dfs(idx, cur, expr) {
          if (found || steps.length > 24) return;
          if (idx === 5) {
            const ok = cur === 23;
            steps.push({ used: [...used], path: [...path], expr, cur, ok, msg: ok ? `命中目標！${expr} = 23 → 立刻回傳 Possible！` : `葉節點 ${expr} = ${cur} ≠ 23 → 回溯還原 used[]` });
            if (ok) found = true;
            return;
          }
          for (let i = 0; i < 5; i++) {
            if (used[i]) continue;
            used[i] = true;
            path.push(nums[i]);
            if (steps.length < 18) steps.push({ used: [...used], path: [...path], expr, cur, ok: false, msg: `選取數字 ${nums[i]}（used[${i}]=true），準備嘗試 + / - / *` });
            if (idx === 0) dfs(1, nums[i], `${nums[i]}`);
            else {
              dfs(idx + 1, cur + nums[i], `(${expr}+${nums[i]})`);
              if (found) return;
              dfs(idx + 1, cur * nums[i], `(${expr}*${nums[i]})`);
              if (found) return;
              dfs(idx + 1, cur - nums[i], `(${expr}-${nums[i]})`);
            }
            if (found) return;
            path.pop();
            used[i] = false;
          }
        }
        dfs(0, 0, "");
        return steps;
      },
      renderStep: (st, stage, caption) => {
        const chips = [1, 2, 3, 4, 5].map((v, i) => `<span class="pill ${st.used[i] ? "amber" : "muted"}">${v}${st.used[i] ? " ✓" : ""}</span>`).join(" ");
        stage.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:10px;align-items:center">
            <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">${chips}</div>
            <div class="mono" style="font-size:15px;padding:10px 14px;border-radius:10px;border:1px solid ${st.ok ? "var(--success)" : "var(--border)"};background:var(--bg-deep)">
              ${st.expr || "（尚未選取）"} = <strong>${st.expr ? st.cur : "?"}</strong>
            </div>
          </div>`;
        caption.textContent = st.msg;
      }
    });
  }

  // 16. Extended Euclidean Algorithm (CPE26H6)
  function extGcdViz(container) {
    return makePlayer(container, {
      controlsHtml: `
        <label class="mono">a=<input id="egA" type="number" class="text-input" value="240" min="1" style="width:76px" data-rebuild/></label>
        <label class="mono">b=<input id="egB" type="number" class="text-input" value="46" min="1" style="width:76px" data-rebuild/></label>`,
      buildSteps: (ctrl) => {
        let a = Math.max(1, parseInt(ctrl.querySelector("#egA").value || "240", 10));
        let b = Math.max(1, parseInt(ctrl.querySelector("#egB").value || "46", 10));
        const chain = [];
        let ca = a, cb = b;
        while (cb !== 0) {
          chain.push({ a: ca, b: cb, q: Math.floor(ca / cb), r: ca % cb });
          const nr = ca % cb;
          ca = cb; cb = nr;
        }
        chain.push({ a: ca, b: 0, q: 0, r: 0 });
        const steps = [];
        for (let i = 0; i < chain.length; i++) {
          const row = chain[i];
          steps.push({ phase: "down", chain, active: i, coefs: null, msg: row.b === 0 ? `抵達基底 b=0：gcd = ${row.a}，設 (x, y) = (1, 0) 開始回推！` : `遞迴向下：${row.a} = ${row.b} × ${row.q} + ${row.r}` });
        }
        let x = 1, y = 0;
        const coefs = {};
        coefs[chain.length - 1] = { x, y };
        for (let i = chain.length - 2; i >= 0; i--) {
          const row = chain[i];
          const nx = y;
          const ny = x - row.q * y;
          x = nx; y = ny;
          coefs[i] = { x, y };
          steps.push({ phase: "up", chain, active: i, coefs: { ...coefs }, msg: `回推：x = y₁ = ${x}，y = x₁ - ${row.q}·y₁ = ${y}（驗證：${row.a}×(${x}) + ${row.b}×(${y}) = ${ca}）` });
        }
        return steps;
      },
      renderStep: (st, stage, caption) => {
        const rows = st.chain.map((r, i) => {
          const cf = st.coefs && st.coefs[i] ? `x=${st.coefs[i].x}, y=${st.coefs[i].y}` : "—";
          return `<tr style="${i === st.active ? "background:rgba(245,158,11,0.16)" : ""}"><td>(${r.a}, ${r.b})</td><td>${r.b === 0 ? "基底" : `q=${r.q}, r=${r.r}`}</td><td class="mono">${cf}</td></tr>`;
        }).join("");
        stage.innerHTML = `<table class="dp-table" style="width:100%;max-width:540px"><thead><tr><th>(a, b)</th><th>除法</th><th>回推 (x, y)</th></tr></thead><tbody>${rows}</tbody></table>`;
        caption.textContent = st.msg;
      }
    });
  }

  // 17. Digit DP + KMP Automaton (CPE26H7)
  function digitDpViz(container) {
    return makePlayer(container, {
      controlsHtml: `<span class="pill muted">目標子字串 N = "12"，追蹤數字 3124</span>`,
      buildSteps: () => [
        { pos: -1, st: 0, dig: "", msg: "起始狀態 st = 0（尚未匹配 '12' 的任何前綴）。" },
        { pos: 0, st: 0, dig: "3", msg: "填入 '3'：不符合 '1'，狀態維持 st = 0。" },
        { pos: 1, st: 1, dig: "1", msg: "填入 '1'：匹配 '12' 的第 1 位，轉移到 st = 1！" },
        { pos: 2, st: 2, dig: "2", msg: "填入 '2'：完成 '12' 匹配！抵達接受狀態 st = 2（已命中）。" },
        { pos: 3, st: 2, dig: "4", msg: "填入 '4'：一旦 st == 2 就永久留在接受狀態，最終計入答案 +1！" }
      ],
      renderStep: (st, stage, caption) => {
        const nodes = [0, 1, 2].map((s) => {
          const active = st.st === s;
          const label = s === 0 ? "st=0 (無)" : s === 1 ? "st=1 (\"1\")" : "st=2 (命中✓)";
          return `<div class="pill ${active ? (s === 2 ? "ok" : "amber") : "muted"}" style="padding:10px 14px">${label}</div>`;
        }).join(`<span style="color:var(--fg-dim)">→</span>`);
        const digs = ["3", "1", "2", "4"].map((d, i) => `<span class="pill ${i === st.pos ? "amber" : "muted"}" style="min-width:34px;text-align:center">${d}</span>`).join(" ");
        stage.innerHTML = `<div style="display:flex;flex-direction:column;gap:14px;align-items:center"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center">${nodes}</div><div style="display:flex;gap:6px">${digs}</div></div>`;
        caption.textContent = st.msg;
      }
    });
  }

  const MAP = {
    cppTypesViz,
    arrayIndexViz,
    passByRefViz,
    f91RecursionViz,
    queueCardsViz,
    minesweeperGridViz,
    brainfuckTapeViz,
    containersLisViz,
    pigeonholesSymViz,
    sumsetsMitmViz,
    dijkstraGraphViz,
    quadtreeCanvasViz,
    turtleDpViz,
    inclusionExclusionViz,
    backtrack23Viz,
    extGcdViz,
    digitDpViz
  };

  function mount(key, container) {
    const fn = MAP[key];
    if (!fn) {
      container.innerHTML = "";
      return null;
    }
    return fn(container);
  }

  return { META, mount };
})();
