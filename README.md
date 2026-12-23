# Amber CPE Academy（琥珀書房・CPE C++ 演算法互動學院）

![Platform](https://img.shields.io/badge/Platform-Windows%20x64-d98a42?style=flat-square)
![Judge](https://img.shields.io/badge/Judge-C%2B%2B17%20(g%2B%2B%20%7C%20MSVC)-8fb37c?style=flat-square)
![Curriculum](https://img.shields.io/badge/Curriculum-9%20Units%20%7C%2034%20Nodes%20%7C%2014%20CPE-e4b25c?style=flat-square)
![Theme](https://img.shields.io/badge/Theme-Amber%20Study%20Dark%20%2F%20Light-221b17?style=flat-square)

結合 **CodingPass 互動實作教學**、**多鄰國（Duolingo）遊戲化闖關**、[**simpleCPPExamJudge**](https://github.com/Weijie0418subact/simpleCPPExamJudge) 離線 C++ 評測架構與 **Amber Study 琥珀書房雙主題** 的桌面學習學院。

從 C++ 基礎輸出入陷阱與 STL 標準模板庫出發，循序漸進帶你徹底學會 **貪婪演算法、折半枚舉、Dijkstra 圖論最短路徑、四元樹分治、0/1 背包動態規劃與組合排容原理**，最後親手完成 **CPE26F & CPE26D 精選 14 題（70 組測資）**！

---

## 核心特色

- **Amber Study 琥珀書房視覺風格**：完整還原深色（`#181310` + 暖琥珀 `#d98a42`）與淺色（`#f6efe4` + 焙茶棕 `#a45420`）雙主題，同步切換 Windows 原生標題列深淺色與程式碼語法配色。
- **多鄰國式 9 大單元（Unit 0 ~ Unit 8）× 34 個關卡**：
  - **20 堂互動微課程**：包含專為只會 `for / while / if` 初學者設計的 **第 0 章銜接預備營（5 堂課）**，每課依序結合觀念圖解、快問快答、語法填空積木、程式邏輯重排（Parsons）、防坑追蹤與 **20 個即時 C++ 微實作實驗**。
  - **14 題 Boss 實戰題**：直接進入完整三欄式 Online Judge 工作區挑戰。
  - 內建 **XP 經驗值、等級稱號、連續學習天數、每日目標、連擊數、錯題複習本**，並可隨時切換 **自由探索模式 / 循序解鎖模式**。
- **14 套互動演算法視覺化實驗室**：支援播放、暫停、上一步、下一步、重置與自訂輸入：
  - `int`/`long long` 溢位與除法、0-based 陣列與 ASCII `c - 'a'`、函式傳值 vs 傳參考（`&`）、`f91` 巢狀遞迴與記憶化、`std::queue` 丟撲克牌（含 `N=1` 特例）、踩地雷八方向 `dr[8]/dc[8]`、Brainfuck 環狀陣列安全取模、貨櫃堆疊 `lower_bound`/LIS、鴿舍雙指標對稱貪婪、折半枚舉 `a+b = d-c`、Dijkstra 點權轉邊權、四元樹 `32×32` 畫布疊塗聯集、疊烏龜倒序 `0/1` 背包 DP、廣義錯排排容拆解。
- **零連接埠衝突的雙編譯器離線 Judge**：
  - 透過 Microsoft Edge WebView2 `postMessage` 與本機 C# `JudgeEngine` 直接通訊，**不綁定 TCP Port**。
  - 支援 **g++ (C++17)** 與 **Visual Studio MSVC (cl.exe C++17)**。
  - 精準區分 **AC / PE（格式錯誤與行尾空白診斷）/ WA / CE / RE / TLE**，並保留 `CPE26F2` 等合法空行。
- **考場防坑速查**：內建「CPE 考場繳交前 10 秒防坑檢核表」與 14 題一行破題心法總表。

---

## 系統架構

```mermaid
flowchart LR
    UI["Amber Study 互動前端 static/<br/>學習路徑 / 6 種題型 / 14 套視覺化 / IDE"]
    WIN["Windows 桌面殼 CPEAcademy.exe<br/>.NET 10 WinForms + WebView2"]
    ENGINE["JudgeEngine.cs<br/>AC / PE / WA / CE / RE / TLE"]
    DATA["data/<br/>curriculum.json (9單元34關)<br/>problems.json (14題×5測資)"]
    CC["本機 C++17 編譯器<br/>g++ / MSVC cl.exe"]

    UI <-->|postMessage RPC| WIN
    WIN --> ENGINE
    ENGINE --> DATA
    ENGINE --> CC
```

---

## 9 大單元學習路線圖（含第 0 章初學銜接）

| 單元 | 主題 | 對應核心觀念 | Boss CPE 實戰題 |
|------|------|--------------|-----------------|
| **Unit 0** | C++ 初學者銜接預備營 | `int`/`long long`、陣列字串 ASCII、函式傳參考 `&`、`vector`/`sort`/`struct`、解題四步驟 | 5 堂銜接微實作 |
| **Unit 1** | 基礎理論與 C++ 競賽起手式 | 高速 I/O、`<iomanip>` 與 PE 防坑、`dr[8]/dc[8]`、負數安全取模 | `CPE26D1` Guard the Land<br/>`CPE26D2` Minesweeper<br/>`CPE26D3` Brainfuck |
| **Unit 2** | 字串處理、遞迴記憶化與 STL | `getline` 防空行、計數排序、`memo[105]`、`std::queue` | `CPE26F2` Common Permutation<br/>`CPE26F1` f91<br/>`CPE26F3` Throwing cards away I |
| **Unit 3** | 窮舉假設檢定與 `struct` 封裝 | 枚舉 `2N` 種假設驗證取代人腦消去 | `CPE26D4` False coin |
| **Unit 4** | 貪婪演算法與二分搜尋 | Best-Fit + `lower_bound`/LIS、排序不等式雙指標對稱決策 | `CPE26D5` Containers<br/>`CPE26F4` Pigeonholes |
| **Unit 5** | 折半枚舉 Meet-in-the-Middle | 移項 `a+b = d-c`、`O(N⁴) → O(N² log N)`、四索引互斥 | `CPE26F5` Sumsets |
| **Unit 6** | Dijkstra 圖論最短路徑 | `map` 站名映射、點權轉邊權、`priority_queue` 最小堆積、路徑回溯 | `CPE26F6` Cheapest way |
| **Unit 7** | 四元樹分治法 | 前序遞迴、傳參考 `int& idx`、`32×32` 畫布 OR 聯集 | `CPE26D6` Quadtrees |
| **Unit 8** | 0/1 背包 DP 與組合排容原理 | 鄰項交換貪婪＋倒序 `dp[k]`、帕斯卡三角形、廣義錯排模運算 | `CPE26F7` Weights and Measures<br/>`CPE26D7` Arrange the Numbers |

---

## 下載與安裝（Windows x64 / macOS Universal）

請前往 [**GitHub Releases**](https://github.com/Weijie0418subact/CPE_teachProject/releases/latest) 下載對應系統版本：

### Windows x64
1. 下載 **`CPEAcademy-Windows-x64.zip`** 並完整解壓縮（確保 `CPEAcademy.exe`、`static/` 與 `data/` 位於同一資料夾）。
2. **雙擊 `CPEAcademy.exe`** 即可啟動！
3. **系統需求**：Windows 10 / 11（內建 Microsoft Edge WebView2 Runtime）、[.NET 10 Desktop Runtime](https://dotnet.microsoft.com/download/dotnet/10.0) 與本機 C++ 編譯器（MSYS2 `g++` 或 Visual Studio `MSVC cl.exe`）。

### macOS (Universal: Apple Silicon & Intel)
1. 若尚未安裝 C++ 編譯器，請先於終端機執行一次：
   ```bash
   xcode-select --install
   ```
2. 下載 **`CPEAcademy-macOS.zip`** 解壓縮後雙擊 **`CPEAcademy.app`**！
3. 若首次開啟出現「無法打開」或「無法驗證開發者」（Gatekeeper 隔離屬性），請在解壓資料夾執行：
   ```bash
   xattr -cr CPEAcademy.app start_mac.command
   ```
   （或直接雙擊 `start_mac.command` 以瀏覽器模式啟動。）

---

## Windows → Mac 紀錄與程式碼遷移教學

1. **在 Windows 版更新至 `v1.2.0`**（舊的 `progress.json` 與編輯器內打過的 C++ 程式碼會自動保留！）。
2. 點擊左下角 **「📦 備份／遷移紀錄」→「⬇ 匯出 .json 備份檔」**，會將 **XP、等級、連續天數、已完成課程、已 AC 題目、錯題本與每一題打過的程式碼** 完整匯出。
3. 將 `.json` 檔透過雲端硬碟 / AirDrop / USB 傳到 Mac。
4. 在 Mac 版點擊左下角 **「📦 備份／遷移紀錄」**，選擇該 `.json` 檔（建議選 **「合併還原」**）即可無縫接續！

---

## 本地開發與自行驗證

```bash
# 1. 重新編譯並驗證全部 14 題 CPE 與 15 個微實作解答（g++ -std=c++17 -O2 -Wall -Wextra）
node scripts/build_data.mjs

# 2. 瀏覽器預覽開發模式（零相依 Node.js 伺服器）
node dev_server.mjs

# 3. 打包 Windows 發行版與執行自我檢測
pwsh ./scripts/package_release.ps1
./CPEAcademy.exe --self-test
```

學習進度、XP、連擊天數與錯題本會自動儲存於 `%LocalAppData%\CPEAcademy\progress.json`。
