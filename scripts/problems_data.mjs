// All 14 CPE26F & CPE26D problems extracted from the lecture handout.
// Standard C++17 reference solutions (no C99 compound literals) for g++ & MSVC compatibility.

export const PROBLEMS = [
  {
    id: "CPE26F1",
    uva: "UVa 10696",
    series: "CPE26F",
    title: "f91（麥卡錫 91 函數）",
    difficulty: "入門",
    stars: 1,
    stage: 1,
    unit_id: "unit2",
    tags: ["遞迴", "記憶化", "數學歸納", "高速 I/O"],
    time_complexity: "O(1) / 筆",
    space_complexity: "O(1)",
    time_limit_sec: 2.0,
    visualizer: "f91RecursionViz",
    statement:
      "電腦科學大師 John McCarthy 定義了著名的巢狀遞迴函數 `f91(N)`：\n" +
      "- 當正整數 N ≤ 100 時：`f91(N) = f91(f91(N + 11))`\n" +
      "- 當正整數 N ≥ 101 時：`f91(N) = N - 10`\n\n" +
      "給定多筆正整數 N，請輸出對應的 `f91(N)` 值。",
    input_spec: "每行一個正整數 N（1 ≤ N ≤ 1,000,000），最多達 250,000 筆測資。讀到 N = 0 代表輸入結束（該筆不輸出）。",
    output_spec: "對每筆測資輸出一行：`f91(N) = 結果`（注意括號內無空白、等號兩側各一個半形空白）。",
    syntax_tools: [
      { code: "int f91(int n)", desc: "遞迴函式定義，務必寫出終止條件（Base Case: n >= 101）避免 Stack Overflow。" },
      { code: "int memo[105];", desc: "全域陣列預設全為 0，紀錄 1 ≤ n ≤ 100 已計算過的結果，避免重複遞迴。" },
      { code: "ios::sync_with_stdio(false);\ncin.tie(NULL);", desc: "關閉 C/C++ I/O 同步並解除綁定，搭配 \"\\n\" 換行可避免 25 萬筆測資 TLE。" }
    ],
    algorithm_guide:
      "1. **遞迴加記憶化（Recursion + Memoization）**：若直接暴力遞迴，25 萬筆 N=1 會造成超過 2,500 萬次呼叫。加上 `memo[105]` 後每個 `n ≤ 100` 只會計算一次，後續查詢 O(1)。\n" +
      "2. **數學歸納法閉合解**：`f91(101) = 91`，`f91(100) = f91(f91(111)) = f91(101) = 91`；對任意 `90 ≤ N ≤ 99` 都有 `f91(N) = f91(N + 1)`，故所有 `N ≤ 100` 恆收斂於 `91`！",
    traps: [
      "陷阱 1（使用 `endl` 導致 TLE）：25 萬筆輸出每行 flush 會大幅拖慢速度，請改用 `\"\\n\"`。",
      "陷阱 2（輸出格式空白）：必須為 `f91(91) = 91`，等號兩側各一個空白，且 `N = 0` 不可印出。"
    ],
    one_liner: "記憶化 memo[105] 或數學性質：N ≤ 100 恆為 91，N ≥ 101 為 N - 10。",
    hints: [
      "觀察終止條件：當 n >= 101 時直接回傳 n - 10。",
      "當 n <= 100 時，可用全域陣列 memo[105] 儲存 f91(f91(n + 11)) 的結果。",
      "記得開啟 ios::sync_with_stdio(false); cin.tie(NULL);，換行一律使用 \"\\n\"，且讀到 0 立刻停止迴圈。"
    ],
    starter_code: `#include <iostream>
using namespace std;

int memo[105];

int f91(int n) {
    // TODO: 完成終止條件與記憶化巢狀遞迴
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int n;
    while (cin >> n && n != 0) {
        cout << "f91(" << n << ") = " << f91(n) << "\\n";
    }
    return 0;
}
`,
    reference_code: `#include <iostream>
using namespace std;

int memo[105];

int f91(int n) {
    if (n >= 101) {
        return n - 10;
    }
    if (memo[n] != 0) {
        return memo[n];
    }
    return memo[n] = f91(f91(n + 11));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int n;
    while (cin >> n && n != 0) {
        cout << "f91(" << n << ") = " << f91(n) << "\\n";
    }
    return 0;
}
`,
    samples: [
      {
        input: "500\n91\n0\n",
        expected: "f91(500) = 490\nf91(91) = 91\n"
      }
    ],
    hidden_inputs: [
      "1\n10\n50\n99\n100\n101\n102\n0\n",
      "1000000\n999999\n111\n89\n90\n0\n",
      "1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n2\n3\n100\n101\n0\n",
      "101\n200\n300\n400\n500\n100\n99\n98\n0\n"
    ]
  },

  {
    id: "CPE26F2",
    uva: "UVa 10252",
    series: "CPE26F",
    title: "Common Permutation（共同排列子序列）",
    difficulty: "入門",
    stars: 1,
    stage: 1,
    unit_id: "unit2",
    tags: ["字串處理", "計數排序", "getline", "字典序"],
    time_complexity: "O(|A| + |B|)",
    space_complexity: "O(26) = O(1)",
    time_limit_sec: 2.0,
    visualizer: null,
    statement:
      "給定兩行由小寫英文字母組成的字串 `a` 與 `b`，請找出最長的字串 `x`，使得 `x` 的某種排列是 `a` 的子序列，且 `x` 的某種排列也是 `b` 的子序列。若有多組最長解，輸出字典序最小的那一組。",
    input_spec: "包含多組測資直到檔案結尾（EOF）。每組由連續兩行組成（字串 a 與 b，長度 ≤ 1000，**可能為空行**）。",
    output_spec: "對每組測資輸出一行最長且字典序最小的字串 x（若無共同字母則輸出一個空行）。",
    syntax_tools: [
      { code: "while (getline(cin, a) && getline(cin, b))", desc: "一次精準讀兩整行，即使某行是空字串也不會錯位。" },
      { code: "int cntA[26] = {0};", desc: "聚合初始化將 26 個字母計數器歸零。" },
      { code: "if (a[i] >= 'a' && a[i] <= 'z')\n  cntA[a[i] - 'a']++;", desc: "轉為 0~25 陣列索引，並順便過濾跨平台可能殘留的 '\\r' 字元。" },
      { code: "min(cntA[c], cntB[c])", desc: "定義於 <algorithm>，求該字母能共同配對的最大次數。" }
    ],
    algorithm_guide:
      "破題關鍵：將「排列＋子序列」化簡為「**字母頻率交集**」。\n" +
      "只要字串 `a` 含至少 k 個 `'e'`，不論分散在哪都能依原順序挑出成為子序列。因此只需統計兩字串各字母出現次數 `cntA[c]`、`cntB[c]`，再從 `c = 0 ('a')` 到 `25 ('z')` 依序輸出 `min(cntA[c], cntB[c])` 次即可，天然字典序最小且僅需線性時間 `O(|A| + |B|)`！",
    traps: [
      "陷阱 1（用 `cin >> a >> b` 必拿 WA）：官方測資可能包含「空行（空字串）」！`cin >>` 會跳過空行導致後面兩兩配對全錯。",
      "陷阱 2（未過濾 `\\r`）：Linux 評測機讀取 CRLF 檔時 `getline` 可能殘留 `'\\r'`，直接 `c - 'a'` 會造成負數索引越界。"
    ],
    one_liner: "getline 讀兩行，統計 26 字母頻率，按 a~z 各印 min(cntA[c], cntB[c]) 次。",
    hints: [
      "輸入可能包含空白行，務必使用 while (getline(cin, a) && getline(cin, b))。",
      "不需要排序字串本身！分別用 cntA[26] 與 cntB[26] 統計出現次數即可。",
      "由 c = 0 到 25 依序印出 (char)('a' + c) 共 min(cntA[c], cntB[c]) 次，最後輸出 \"\\n\"（即使無共同字母也要印空行）。"
    ],
    starter_code: `#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    string a, b;
    // TODO: 使用 getline 讀取兩行，統計字元頻率並依 a~z 輸出 min(cntA[c], cntB[c]) 次
    while (getline(cin, a) && getline(cin, b)) {
        cout << "\\n";
    }
    return 0;
}
`,
    reference_code: `#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    string a, b;
    while (getline(cin, a) && getline(cin, b)) {
        int cntA[26] = {0};
        int cntB[26] = {0};

        for (size_t i = 0; i < a.size(); i++) {
            if (a[i] >= 'a' && a[i] <= 'z') {
                cntA[a[i] - 'a']++;
            }
        }
        for (size_t i = 0; i < b.size(); i++) {
            if (b[i] >= 'a' && b[i] <= 'z') {
                cntB[b[i] - 'a']++;
            }
        }

        for (int c = 0; c < 26; c++) {
            int common = min(cntA[c], cntB[c]);
            for (int k = 0; k < common; k++) {
                cout << (char)('a' + c);
            }
        }
        cout << "\\n";
    }
    return 0;
}
`,
    samples: [
      {
        input: "pretty\nwomen\nwalking\ndown\nthe\nstreet\n",
        expected: "e\nnw\net\n"
      }
    ],
    hidden_inputs: [
      "\nabc\nhello\n\nabc\ndef\n",
      "aaaabbbbcccc\nccbbbaaa\nzzzz\nzz\n",
      "programming\nalgorithm\ncompetitive\npractice\n",
      "abcdefghijklmnopqrstuvwxyz\nzyxwvutsrqponmlkjihgfedcba\n\n\n"
    ]
  },

  {
    id: "CPE26F3",
    uva: "UVa 10935",
    series: "CPE26F",
    title: "Throwing cards away I（丟撲克牌佇列模擬）",
    difficulty: "入門",
    stars: 1,
    stage: 1,
    unit_id: "unit2",
    tags: ["STL", "std::queue", "模擬", "格式控制"],
    time_complexity: "O(N)",
    space_complexity: "O(N)",
    time_limit_sec: 2.0,
    visualizer: "queueCardsViz",
    statement:
      "有一疊由上到下編號為 `1` 到 `n` 的撲克牌。當牌堆至少還有兩張牌時，重複以下兩個動作：\n" +
      "1. 把最上面那張牌丟棄；\n" +
      "2. 把新的最上面那張牌放到牌堆最底部。\n\n" +
      "請依序輸出所有被丟棄的牌，以及最後剩下的唯一一張牌。",
    input_spec: "每行一個整數 n（1 ≤ n ≤ 50），以 n = 0 代表輸入結束。",
    output_spec:
      "每筆測資輸出兩行：\n" +
      "- 第 1 行：`Discarded cards: x1, x2, ...`（若 N=1 無丟棄牌，只印 `Discarded cards:`，**冒號後無空白**）\n" +
      "- 第 2 行：`Remaining card: y`",
    syntax_tools: [
      { code: "#include <queue>\nqueue<int> q;", desc: "引入 STL 先進先出（FIFO）佇列容器。" },
      { code: "q.push(x);", desc: "將元素 x 放到牌堆最底部，O(1)。" },
      { code: "q.front(); q.pop();", desc: "先用 front() 讀取頂牌，再用 pop() 移除（注意 pop() 回傳 void）。" },
      { code: "q.size() >= 2", desc: "只要剩餘牌數至少 2 張就持續模擬。" }
    ],
    algorithm_guide:
      "使用 `std::queue<int>` 每次丟牌與移牌都是 `O(1)`，總共執行 `n - 1` 輪，整體時間嚴格 `O(N)`。\n" +
      "格式控制口訣：先印不帶空白的 `\"Discarded cards:\"`，並設 `bool first = true;`，迴圈內印 `(first ? \" \" : \", \") << q.front()`，如此當 `N = 1` 時迴圈不執行，自然不會多出結尾空白！",
    traps: [
      "陷阱 1（N=1 冒號後多一個空白）：寫死 `\"Discarded cards: \"` 在 N=1 時會造成 PE/WA！",
      "陷阱 2（誤以為 `q.pop()` 會回傳值）：C++ STL 的 `pop()` 回傳型別是 `void`，必須先讀 `q.front()`。"
    ],
    one_liner: "queue 循環「印 front → pop → push(front) → pop」直到剩 1 張，小心 N=1 無空白。",
    hints: [
      "先將 1 到 n 依序 push 進 queue<int> q。",
      "當 q.size() >= 2：印出並 pop 頂牌，再將新的 q.front() push 到尾端後 pop。",
      "用 bool first = true 控制輸出前綴 (first ? \" \" : \", \")，確保 N=1 時 \"Discarded cards:\" 後面沒有空白。"
    ],
    starter_code: `#include <iostream>
#include <queue>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int n;
    while (cin >> n && n != 0) {
        // TODO: 使用 queue<int> 模擬丟牌與移牌，小心 N=1 輸出格式
    }
    return 0;
}
`,
    reference_code: `#include <iostream>
#include <queue>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int n;
    while (cin >> n && n != 0) {
        queue<int> q;
        for (int i = 1; i <= n; i++) {
            q.push(i);
        }

        cout << "Discarded cards:";
        bool first = true;
        while (q.size() >= 2) {
            cout << (first ? " " : ", ") << q.front();
            first = false;
            q.pop();

            q.push(q.front());
            q.pop();
        }
        cout << "\\nRemaining card: " << q.front() << "\\n";
    }
    return 0;
}
`,
    samples: [
      {
        input: "7\n19\n10\n6\n0\n",
        expected:
          "Discarded cards: 1, 3, 5, 7, 4, 2\nRemaining card: 6\n" +
          "Discarded cards: 1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 4, 8, 12, 16, 2, 10, 18, 14\nRemaining card: 6\n" +
          "Discarded cards: 1, 3, 5, 7, 9, 2, 6, 10, 8\nRemaining card: 4\n" +
          "Discarded cards: 1, 3, 5, 2, 6\nRemaining card: 4\n"
      }
    ],
    hidden_inputs: [
      "1\n0\n",
      "2\n3\n4\n5\n0\n",
      "16\n32\n50\n0\n",
      "1\n2\n49\n50\n0\n"
    ]
  },

  {
    id: "CPE26F4",
    uva: "UVa 10665",
    series: "CPE26F",
    title: "Diatribe against Pigeonholes（鴿舍信箱對稱負重排列）",
    difficulty: "挑戰",
    stars: 3,
    stage: 3,
    unit_id: "unit4",
    tags: ["貪婪", "排序不等式", "雙指標", "字典序"],
    time_complexity: "O(|S| + N²)",
    space_complexity: "O(N)",
    time_limit_sec: 2.0,
    visualizer: "pigeonholesSymViz",
    statement:
      "辦公室有一排共 `N` 個並排的信箱槽位（對應前 `N` 個大寫字母 `'A'` ~ `'A'+N-1`）。由於架子中央最脆弱，必須將信件總數（權重）越重的信箱放得離中央越遠（越靠近左右兩端），越輕的放越中間。\n\n若有多種擺法滿足最佳負重分佈，必須選出由左到右**字母字典序最小**的排列。",
    input_spec: "第一行為測資筆數 T。每筆測資給整數 N（1 ≤ N ≤ 26），接著一串以 `'#'` 結尾的信件紀錄（可能跨行，且含超出前 N 個字母的無效雜訊字元）。",
    output_spec: "每筆測資輸出兩行：第 1 行為由左至右排列的 N 個字母；第 2 行為對應的信件權重，皆以單一空白分隔且行尾無空白。",
    syntax_tools: [
      { code: "while (cin >> ch && ch != '#')", desc: "字元流讀取法，自動忽略換行與空白直到 '#'。" },
      { code: "if (ch >= 'A' && ch < 'A' + n)", desc: "過濾範圍外雜訊字元（如 N=5 卻出現 'V'）。" },
      { code: "s1.front() / s1.back()", desc: "依序掃描收集的 vector 天然字典序遞增，front() 最小、back() 最大。" }
    ],
    algorithm_guide:
      "任意一對左右對稱槽位 `(l, r)` 距離中心 `(N-1)/2` 完全相等！由排序不等式可知，最外層對稱槽位必須放入目前剩餘最重的兩個信箱，且**左右互換完全不影響架子受力**。\n" +
      "每輪由外向內配對 `(l, r)`，設剩餘最大權重集合為 `S1`：\n" +
      "- **情況 A（|S1| ≥ 2）**：`ans[l] = S1.front()`（最小字母），`ans[r] = S1.back()`（最大字母，把小字母留給內層）。\n" +
      "- **情況 B（|S1| == 1，唯一字母 u）**：從次大權重集合 `S2` 挑配對 `v`：\n" +
      "  - 若 `S2.front() < u`：放 `v = S2.front()` 在左、`u` 在右！\n" +
      "  - 否則：放 `u` 在左、`v = S2.back()` 在右！",
    traps: [
      "陷阱 1（誤以為左邊權重一定 ≥ 右邊）：對稱位置等距，當次大權重有更小字母時必須把次大者放左端以讓字典序最小。",
      "陷阱 2（未過濾 `>= 'A' + N` 的雜訊）：範例 1 含 `'V'`、範例 2 含 `'X'`，未過濾會統計錯誤甚至越界。"
    ],
    one_liner: "雙指標對稱等距：同權重左放最小、右放最大；唯一最大配次大時比較字母決定誰放左端。",
    hints: [
      "先用 while (cin >> ch && ch != '#') 統計有效字母 'A'..'A'+n-1 的出現次數。",
      "用雙指標 l = 0, r = n - 1 由外向內填；若 l == r 把唯一剩下的字母放入正中央。",
      "找剩餘最大權重集合 s1：若 s1.size()>=2 取頭尾；否則找次大集合 s2，比較 s2.front() 與 s1[0] 決定左右！"
    ],
    starter_code: `#include <iostream>
#include <vector>
using namespace std;

void solve() {
    int n;
    if (!(cin >> n)) return;
    // TODO: 讀入直到 '#'，用雙指標對稱配置並維持字典序最小
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int t;
    if (cin >> t) {
        while (t--) solve();
    }
    return 0;
}
`,
    reference_code: `#include <iostream>
#include <vector>
using namespace std;

void solve() {
    int n;
    if (!(cin >> n)) return;

    vector<int> weight(n, 0);
    char ch;
    while (cin >> ch && ch != '#') {
        if (ch >= 'A' && ch < 'A' + n) {
            weight[ch - 'A']++;
        }
    }

    vector<bool> used(n, false);
    vector<int> ans(n, 0);
    int l = 0, r = n - 1;

    while (l <= r) {
        if (l == r) {
            for (int i = 0; i < n; i++) {
                if (!used[i]) {
                    ans[l] = i;
                    break;
                }
            }
            break;
        }

        int w1 = -1;
        for (int i = 0; i < n; i++) {
            if (!used[i] && weight[i] > w1) w1 = weight[i];
        }
        vector<int> s1;
        for (int i = 0; i < n; i++) {
            if (!used[i] && weight[i] == w1) s1.push_back(i);
        }

        if (s1.size() >= 2) {
            int u = s1.front();
            int v = s1.back();
            ans[l] = u;
            ans[r] = v;
            used[u] = used[v] = true;
        } else {
            int u = s1[0];
            int w2 = -1;
            for (int i = 0; i < n; i++) {
                if (!used[i] && i != u && weight[i] > w2) w2 = weight[i];
            }
            vector<int> s2;
            for (int i = 0; i < n; i++) {
                if (!used[i] && i != u && weight[i] == w2) s2.push_back(i);
            }

            if (s2.front() < u) {
                int v = s2.front();
                ans[l] = v;
                ans[r] = u;
                used[u] = used[v] = true;
            } else {
                int v = s2.back();
                ans[l] = u;
                ans[r] = v;
                used[u] = used[v] = true;
            }
        }
        l++;
        r--;
    }

    for (int i = 0; i < n; i++) {
        cout << (char)('A' + ans[i]) << (i == n - 1 ? "\\n" : " ");
    }
    for (int i = 0; i < n; i++) {
        cout << weight[ans[i]] << (i == n - 1 ? "\\n" : " ");
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int t;
    if (cin >> t) {
        while (t--) {
            solve();
        }
    }
    return 0;
}
`,
    samples: [
      {
        input:
          "4\n" +
          "5\nBDCECDCBCBCDECDABCEDVBCDBCDBCDABCAED#\n" +
          "7\nBGFADCEDGFCDEGCFCGDGCXXDAEDACEACEGFAGFCEDGCEDGBCD#\n" +
          "24\nAABACDEDFGHMMJNTBNHGTDFACCDLLPPPERRAMMMMKKKKJJJHHHAAAAGGGQQQLLLLPPPAA#\n" +
          "10\nPDJFGEDFANGEHIAEJBHJGEDGJGJEINDFJHEIEDGHFFGHDHGFHAJGIE#\n",
        expected:
          "C B A E D\n11 8 3 4 9\n" +
          "C D A B F E G\n10 9 5 2 5 7 9\n" +
          "A L G D C B E F I O S U V W X N R T Q J K H M P\n11 6 5 4 3 2 2 2 0 0 0 0 0 0 0 2 2 2 3 4 4 5 6 6\n" +
          "E H D A B C I F J G\n8 7 6 3 1 0 4 6 7 9\n"
      }
    ],
    hidden_inputs: [
      "2\n1\nABCZ#\n2\nAAABZ#\n",
      "2\n4\nDDDDCCCBBZA#\n6\nFFFFFFEEEEEDDDCCBB#\n",
      "1\n8\nH\nH\nH\nG\nG\nA\nB\nC\nZ\n#\n",
      "1\n26\nABCDEFGHIJKLMNOPQRSTUVWXYZ#\n"
    ]
  },

  {
    id: "CPE26F5",
    uva: "UVa 10125",
    series: "CPE26F",
    title: "Sumsets（四數相異和集合最大值）",
    difficulty: "進階",
    stars: 2,
    stage: 2,
    unit_id: "unit5",
    tags: ["折半枚舉", "二分搜尋", "lower_bound", "long long"],
    time_complexity: "O(N² log N)",
    space_complexity: "O(N²)",
    time_limit_sec: 2.0,
    visualizer: "sumsetsMitmViz",
    statement:
      "給定一個包含 `N` 個互不相同整數的集合 `S`，請找出集合中最大的元素 `d ∈ S`，使得存在另外三個元素 `a, b, c ∈ S` 滿足 `a + b + c = d`，且 `a, b, c, d` 四個元素必須**完全相異**。",
    input_spec: "多筆測資。每筆測資先給整數 N（1 ≤ N ≤ 1000），接著有 N 個整數（範圍 -536870912 ~ +536870911）。當 N = 0 時結束。",
    output_spec: "對每筆測資輸出滿足條件的最大 d 值；若不存在任何合法四元組，輸出 `no solution`。",
    syntax_tools: [
      { code: "long long sum;", desc: "避免 32 位元 int 加減溢位（最大可達 ±1.07 × 10^9 以上）。" },
      { code: "struct PairSum {\n  long long sum; int i, j;\n  bool operator<(const PairSum& o) const { return sum < o.sum; }\n};", desc: "自訂排序規則讓 sort 與 lower_bound 直接依兩數之和 sum 比較。" },
      { code: "pairs.reserve(n * (n - 1) / 2);", desc: "預先配置空間避免 push_back 重複擴容搬移。" },
      { code: "lower_bound(pairs.begin(), pairs.end(), key)", desc: "以 O(log N) 跳到第一個 sum >= d - c 的位置。" }
    ],
    algorithm_guide:
      "1. **折半枚舉（Meet-in-the-Middle）**：四重迴圈 `O(N⁴)` 必逾時！將等式移項為 **`a + b = d - c`**。\n" +
      "   先預建所有 `N(N-1)/2` 組 `(s[i]+s[j], i, j)` 並排序，耗時 `O(N² log N)`；再將 `S` 排序後由大到小枚舉 `d`、枚舉 `c`，二分搜 `target = s[d] - s[c]`。\n" +
      "2. **為什麼不會退化？**：集合元素互不相同，任何兩組相同和的數對索引必定完全不重疊！因此 `c, d` 最多只能撞到 2 組，第 3 組必然合法並 `break`。",
    traps: [
      "陷阱 1（忘記檢查四索引相異）：特別是集合含 `0` 或負數時，`d - c` 可能剛好等於 `d + 0`，必須檢查 `i!=d && i!=c && j!=d && j!=c`。",
      "陷阱 2（未先由大到小枚舉 `d`）：若照原順序找到第一個就結束，可能不是最大的 `d`。"
    ],
    one_liner: "移項 a + b = d - c 預建數對排序，d 由大到小枚舉並 lower_bound 檢查四索引相異。",
    hints: [
      "全部整數與兩數和請使用 long long 避免溢位。",
      "定義 struct PairSum { long long sum; int i, j; } 並多載 operator< 依 sum 排序。",
      "外層 d 從 n - 1 倒序枚舉，用 lower_bound 搜尋 sum == s[d] - s[c] 的區間，逐一檢查 i, j, c, d 四者皆相異。"
    ],
    starter_code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct PairSum {
    long long sum;
    int i, j;
    bool operator<(const PairSum& other) const {
        return sum < other.sum;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int n;
    while (cin >> n && n != 0) {
        // TODO: 折半枚舉 a + b = d - c 並檢查四索引相異
    }
    return 0;
}
`,
    reference_code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct PairSum {
    long long sum;
    int i, j;
    bool operator<(const PairSum& other) const {
        return sum < other.sum;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int n;
    while (cin >> n && n != 0) {
        vector<long long> s(n);
        for (int i = 0; i < n; i++) {
            cin >> s[i];
        }
        sort(s.begin(), s.end());

        vector<PairSum> pairs;
        pairs.reserve(n * (n - 1) / 2);
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                pairs.push_back(PairSum{s[i] + s[j], i, j});
            }
        }
        sort(pairs.begin(), pairs.end());

        bool found = false;
        long long ans = 0;

        for (int d = n - 1; d >= 0 && !found; d--) {
            for (int c = 0; c < n && !found; c++) {
                if (c == d) continue;
                long long target = s[d] - s[c];
                PairSum key{target, -1, -1};
                auto it = lower_bound(pairs.begin(), pairs.end(), key);
                while (it != pairs.end() && it->sum == target) {
                    if (it->i != d && it->i != c && it->j != d && it->j != c) {
                        ans = s[d];
                        found = true;
                        break;
                    }
                    ++it;
                }
            }
        }

        if (found) cout << ans << "\\n";
        else cout << "no solution\\n";
    }
    return 0;
}
`,
    samples: [
      {
        input: "5\n2\n3\n5\n7\n12\n5\n2\n16\n64\n256\n1024\n0\n",
        expected: "12\nno solution\n"
      }
    ],
    hidden_inputs: [
      "4\n0\n1\n2\n3\n4\n0\n1\n2\n4\n0\n",
      "6\n-10\n-5\n-2\n0\n7\n15\n3\n1\n2\n3\n0\n",
      "5\n-536870912\n536870911\n0\n1\n-1\n0\n",
      "7\n-100\n-50\n10\n20\n30\n60\n100\n0\n"
    ]
  },

  {
    id: "CPE26F6",
    uva: "UVa 10436",
    series: "CPE26F",
    title: "Cheapest way（Dijkstra 最便宜客運路線）",
    difficulty: "進階",
    stars: 2,
    stage: 2,
    unit_id: "unit6",
    tags: ["圖論", "Dijkstra", "priority_queue", "map", "路徑回溯"],
    time_complexity: "O(Q(V+E) log V)",
    space_complexity: "O(V + E)",
    time_limit_sec: 2.0,
    visualizer: "dijkstraGraphViz",
    statement:
      "客運公司規劃路線：每經過一個車站（**包含起點站與終點站**）都要繳交該站的過站費；每行駛 1 公里道路則需花費 `2` taka 的油錢。\n\n" +
      "針對每筆查詢（起點、終點、乘客人數），找出總成本最低的路線，並計算加上 `10%` 利潤後每位乘客應分攤的票價（四捨五入至小數點後第 2 位）。",
    input_spec: "第一行為地圖數 T。每張地圖給車站數 N 與各站「站名 過站費」；再給雙向道路數 M 與各路「站 A 站 B 距離」；最後給查詢數 Q 與每筆「起點 終點 乘客人數」。",
    output_spec:
      "每張地圖先印 `Map #X`（相鄰兩張地圖之間空一行）。每筆查詢印 3 行：\n" +
      "`Query #Y`\n" +
      "最短路徑經過的所有站名（空白分隔，行尾無空白）\n" +
      "`Each passenger has to pay : Z.ZZ taka`（注意冒號前有空白）",
    syntax_tools: [
      { code: "map<string, int> idOf;", desc: "將字串站名一對一映射為整數編號 0 ~ N-1。" },
      { code: "priority_queue<PII, vector<PII>, greater<PII>> pq;", desc: "最小堆積（Min-Heap），first 存累積成本、second 存點編號。" },
      { code: "parent[v] = u;\nreverse(path.begin(), path.end());", desc: "鬆弛成功時記錄前驅節點，最後從終點倒推反轉取得完整路線。" },
      { code: "cout << fixed << setprecision(2);", desc: "固定輸出至小數點後兩位。" }
    ],
    algorithm_guide:
      "**圖論建模神技：點權吸收進邊權！**\n" +
      "- 起點初始化：`dist[src] = stationFee[src]`（而非 0！因為起點站也要付過站費）。\n" +
      "- 有向邊轉換：雙向道路拆成兩條有向邊：`u → v` 邊權為 `2*d + fee[v]`；`v → u` 邊權為 `2*d + fee[u]`。\n" +
      "- 所有費用皆非負，使用 Dijkstra + 最小堆積保證找到全域最小總成本，最後計算 `(dist[dst] * 1.10) / passengers`。",
    traps: [
      "陷阱 1（漏乘油錢 2 或漏加起點站費）：題目明確規定每公里 2 taka，且起點與終點都要收費。",
      "陷阱 2（空白行與冒號格式）：空白行只在 `Map #1` 與 `Map #2` 之間（同張 Map 的 Query 間無空行）；`pay : ` 冒號前後皆有空白！"
    ],
    one_liner: "起點初值設 fee[src]，邊權設 2*dist + fee[to] 跑 Dijkstra，總成本 * 1.1 / 人數。",
    hints: [
      "用 map<string,int> 將站名轉成 0..n-1，並用 vector<string> nameOf 反查。",
      "建圖時 u->v 權重 = dist*2 + stationFee[v]，v->u 權重 = dist*2 + stationFee[u]；Dijkstra 起點 dist[src] = stationFee[src]。",
      "記得用 parent[] 回溯路徑再 reverse；空白行只印在相鄰兩張 Map 之間。"
    ],
    starter_code: `#include <iostream>
#include <vector>
#include <string>
#include <map>
#include <queue>
#include <iomanip>
#include <algorithm>
using namespace std;

const int INF = 1000000000;

struct Edge {
    int to;
    int cost;
};

void solve(int mapIdx) {
    // TODO: 讀入車站與道路，點權轉邊權後跑 Dijkstra 並回溯路徑
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int t;
    if (cin >> t) {
        for (int i = 1; i <= t; i++) {
            if (i > 1) cout << "\\n";
            solve(i);
        }
    }
    return 0;
}
`,
    reference_code: `#include <iostream>
#include <vector>
#include <string>
#include <map>
#include <queue>
#include <iomanip>
#include <algorithm>
using namespace std;

const int INF = 1000000000;

struct Edge {
    int to;
    int cost;
};

void solve(int mapIdx) {
    int n;
    cin >> n;

    map<string, int> idOf;
    vector<string> nameOf(n);
    vector<int> stationFee(n);

    for (int i = 0; i < n; i++) {
        cin >> nameOf[i] >> stationFee[i];
        idOf[nameOf[i]] = i;
    }

    int m;
    cin >> m;
    vector<vector<Edge>> adj(n);
    for (int i = 0; i < m; i++) {
        string uName, vName;
        int dist;
        cin >> uName >> vName >> dist;
        int u = idOf[uName];
        int v = idOf[vName];
        adj[u].push_back(Edge{v, dist * 2 + stationFee[v]});
        adj[v].push_back(Edge{u, dist * 2 + stationFee[u]});
    }

    cout << "Map #" << mapIdx << "\\n";

    int q;
    cin >> q;
    for (int qi = 1; qi <= q; qi++) {
        string srcName, dstName;
        int passengers;
        cin >> srcName >> dstName >> passengers;
        int src = idOf[srcName];
        int dst = idOf[dstName];

        using PII = pair<int, int>;
        priority_queue<PII, vector<PII>, greater<PII>> pq;
        vector<int> dist(n, INF);
        vector<int> parent(n, -1);

        dist[src] = stationFee[src];
        pq.push(make_pair(dist[src], src));

        while (!pq.empty()) {
            int d = pq.top().first;
            int u = pq.top().second;
            pq.pop();

            if (d > dist[u]) continue;
            if (u == dst) break;

            for (size_t i = 0; i < adj[u].size(); i++) {
                int v = adj[u][i].to;
                int w = adj[u][i].cost;
                if (dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    parent[v] = u;
                    pq.push(make_pair(dist[v], v));
                }
            }
        }

        vector<int> path;
        for (int cur = dst; cur != -1; cur = parent[cur]) {
            path.push_back(cur);
        }
        reverse(path.begin(), path.end());

        cout << "Query #" << qi << "\\n";
        for (size_t i = 0; i < path.size(); i++) {
            cout << nameOf[path[i]] << (i + 1 == path.size() ? "\\n" : " ");
        }

        double fare = (dist[dst] * 1.10) / passengers;
        cout << fixed << setprecision(2);
        cout << "Each passenger has to pay : " << fare << " taka\\n";
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int t;
    if (cin >> t) {
        for (int i = 1; i <= t; i++) {
            if (i > 1) cout << "\\n";
            solve(i);
        }
    }
    return 0;
}
`,
    samples: [
      {
        input:
          "2\n4\nmirpur12 5\nfarmgate 8\ngulistan 10\nnewmarket 5\n4\nmirpur12 farmgate 12\nmirpur12 newmarket 20\nfarmgate gulistan 10\nnewmarket gulistan 8\n2\nmirpur12 gulistan 30\nmirpur12 newmarket 30\n3\nuttara 2\nfarmgate 8\ngulistan 10\n2\nuttara farmgate 35\nfarmgate gulistan 10\n1\nuttara gulistan 30\n",
        expected:
          "Map #1\nQuery #1\nmirpur12 farmgate gulistan\nEach passenger has to pay : 2.46 taka\n" +
          "Query #2\nmirpur12 newmarket\nEach passenger has to pay : 1.83 taka\n\n" +
          "Map #2\nQuery #1\nuttara farmgate gulistan\nEach passenger has to pay : 4.03 taka\n"
      }
    ],
    hidden_inputs: [
      "1\n2\nA 10\nB 20\n1\nA B 5\n2\nA B 10\nA A 5\n",
      "1\n5\nS 3\nX 100\nY 2\nZ 2\nT 4\n6\nS X 1\nX T 1\nS Y 5\nY Z 5\nZ T 5\nS Z 20\n1\nS T 10\n",
      "1\n3\ndhaka 15\ncomilla 5\nctg 12\n3\ndhaka comilla 50\ncomilla ctg 60\ndhaka ctg 120\n2\ndhaka ctg 25\nctg dhaka 25\n",
      "3\n2\ns1 1\ns2 2\n1\ns1 s2 3\n1\ns1 s2 1\n2\np1 0\np2 0\n1\np1 p2 10\n1\np1 p2 2\n3\nn1 5\nn2 5\nn3 5\n2\nn1 n2 4\nn2 n3 4\n1\nn1 n3 3\n"
    ]
  },

  {
    id: "CPE26F7",
    uva: "UVa 10154",
    series: "CPE26F",
    title: "Weights and Measures（疊烏龜動態規劃）",
    difficulty: "挑戰",
    stars: 3,
    stage: 3,
    unit_id: "unit8",
    tags: ["貪婪", "鄰項交換證明", "動態規劃", "0/1 背包"],
    time_complexity: "O(N²)",
    space_complexity: "O(N)",
    time_limit_sec: 2.0,
    visualizer: "turtleDpViz",
    statement:
      "每隻烏龜都有「自身重量 `w`」與「最大總負重上限 `s`」（注意：`s` 包含烏龜**自己的體重**！）。\n\n" +
      "給定最多約 5,600 隻烏龜的數據，請問最多可以把幾隻烏龜由上到下疊成一疊，且每隻烏龜承受的總重量（自己＋上方所有烏龜）都不超過其負重上限 `s`？",
    input_spec: "包含若干行直到檔案結尾（EOF），每行兩個整數 w 與 s。",
    output_spec: "輸出單一整數，代表最多能疊起的烏龜數量。",
    syntax_tools: [
      { code: "while (cin >> w >> s)", desc: "整檔單筆測資無結束符號，直接讀到 EOF。" },
      { code: "struct Turtle { int w, s; bool operator<(const Turtle& o) const { ... } };", desc: "先按負重上限 s 由小到大排序（平手時 w 小者優先）。" },
      { code: "vector<int> dp(n + 1, INF); dp[0] = 0;", desc: "狀態對調：dp[k] = 疊出高度 k 隻所需的「最小總重量」。" },
      { code: "for (int k = maxHeight + 1; k >= 1; k--)", desc: "0/1 背包倒序滾動，確保每隻烏龜只被選用一次。" }
    ],
    algorithm_guide:
      "1. **貪婪排序（鄰項交換證明 Exchange Argument）**：若烏龜 A 在 B 上方且 `s_A > s_B`，交換後 B 承受更輕、A 承受仍 `≤ s_B < s_A`，故任何合法疊法都能重排成 **`s` 由上往下遞增**。\n" +
      "2. **狀態對調的 0/1 背包 DP**：重量太大無法當陣列索引，但隻數 `N ≤ 5607`！定義 `dp[k]` 為「疊 `k` 隻的最小總重」。對每隻烏龜**倒序**枚舉 `k`：若 `dp[k-1] + w ≤ s`，則 `dp[k] = min(dp[k], dp[k-1] + w)`。",
    traps: [
      "陷阱 1（誤按 `s - w` 剩餘負重排序）：有反例會 WA！必須按總負重 `s` 遞增排序。",
      "陷阱 2（DP 迴圈正序更新）：正序會讓同一隻烏龜被重複疊好幾次（變成無限背包）。"
    ],
    one_liner: "按總負重 s 遞增排序，dp[k] 記疊 k 隻的最小總重，倒序更新 dp[k-1] + w ≤ s。",
    hints: [
      "讀入時過濾掉 w > s 的烏龜（連自己都扛不動），再依 s 由小到大排序。",
      "定義 dp[k] = 疊 k 隻的最小總重量，初始化 dp[0] = 0，其餘為 INF = 1e9。",
      "外層依序枚舉烏龜 i，內層 k 從 maxHeight + 1 倒序到 1 更新 dp[k]。"
    ],
    starter_code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

const int INF = 1000000000;

struct Turtle {
    int w, s;
    bool operator<(const Turtle& other) const {
        if (s != other.s) return s < other.s;
        return w < other.w;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);
    // TODO: 排序後執行倒序 0/1 背包 DP
    return 0;
}
`,
    reference_code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

const int INF = 1000000000;

struct Turtle {
    int w;
    int s;
    bool operator<(const Turtle& other) const {
        if (s != other.s) return s < other.s;
        return w < other.w;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    vector<Turtle> turtles;
    int w, s;
    while (cin >> w >> s) {
        if (w <= s) {
            turtles.push_back(Turtle{w, s});
        }
    }

    sort(turtles.begin(), turtles.end());

    int n = (int)turtles.size();
    vector<int> dp(n + 1, INF);
    dp[0] = 0;
    int maxHeight = 0;

    for (int i = 0; i < n; i++) {
        for (int k = maxHeight + 1; k >= 1; k--) {
            if (dp[k - 1] + turtles[i].w <= turtles[i].s) {
                if (dp[k - 1] + turtles[i].w < dp[k]) {
                    dp[k] = dp[k - 1] + turtles[i].w;
                    if (k > maxHeight) maxHeight = k;
                }
            }
        }
    }

    cout << maxHeight << "\\n";
    return 0;
}
`,
    samples: [
      {
        input: "300 1000\n1000 1200\n200 600\n100 101\n",
        expected: "3\n"
      }
    ],
    hidden_inputs: [
      "50 40\n100 99\n",
      "10 100\n20 100\n30 100\n40 100\n50 100\n",
      "1 10\n2 10\n5 10\n90 100\n100 105\n",
      "10 15\n1 10\n10 20\n10 30\n10 40\n10 50\n10 60\n"
    ]
  },

  {
    id: "CPE26D1",
    uva: "UVa 11639",
    series: "CPE26D",
    title: "Guard the Land（巡邏矩形重疊面積與排容）",
    difficulty: "入門",
    stars: 1,
    stage: 1,
    unit_id: "unit1",
    tags: ["計算幾何", "矩形交集", "排容原理", "O(1)"],
    time_complexity: "O(1) / 筆",
    space_complexity: "O(1)",
    time_limit_sec: 2.0,
    visualizer: null,
    statement:
      "在一塊 `100 × 100`（總面積 `10,000`）的土地上，有兩位警衛各自負責一個軸對齊矩形巡邏區域（由左下角 `(x1, y1)` 與右上角 `(x2, y2)` 定義）。\n\n" +
      "請分別計算：**強保護區**（兩人重疊巡邏）、**弱保護區**（恰好一人巡邏）與**無保護區**（無人巡邏）的面積。",
    input_spec: "第一行為測資筆數 T（T ≤ 100）。每筆測資兩行，每行 4 個整數 x1 y1 x2 y2（0 ≤ x1 < x2 ≤ 100, 0 ≤ y1 < y2 ≤ 100）。",
    output_spec: "對第 k 筆測資輸出：`Night k: 強保護面積 弱保護面積 無保護面積`",
    syntax_tools: [
      { code: "#include <algorithm>\nmax(a, b) / min(a, b)", desc: "壓縮 X 與 Y 軸投影區間的交集範圍。" },
      { code: "if (ix1 < ix2 && iy1 < iy2)", desc: "確認交集為正面積矩形，避免兩軸同時分離時負負得正。" }
    ],
    algorithm_guide:
      "1. **二維交集轉一維投影**：左下角取 `max`（`ix1 = max(x1,x3), iy1 = max(y1,y3)`）、右上角取 `min`（`ix2 = min(x2,x4), iy2 = min(y2,y4)`）。若 `ix1 < ix2 && iy1 < iy2`，則 `strong = (ix2-ix1)*(iy2-iy1)`。\n" +
      "2. **集合排容**：`weak = area1 + area2 - 2 * strong`（注意是減 2 次重疊區！），`unsecured = 10000 - strong - weak`。",
    traps: [
      "陷阱 1（未判斷 `ix1 < ix2 && iy1 < iy2`）：兩矩形完全分離時 `(ix2-ix1)` 與 `(iy2-iy1)` 皆負，相乘會負負得正！",
      "陷阱 2（單人面積只減一次 `strong`）：`area1 + area2 - strong` 是聯集（至少一人），減兩次才是恰好一人。"
    ],
    one_liner: "交集左下取 max、右上取 min（判正長寬）；單人 = A + B - 2*重疊。",
    hints: [
      "分別計算兩個矩形面積 area1 與 area2。",
      "ix1 = max(x1, x3), iy1 = max(y1, y3), ix2 = min(x2, x4), iy2 = min(y2, y4)。",
      "只有 ix1 < ix2 && iy1 < iy2 時 strong 才為 (ix2-ix1)*(iy2-iy1)；weak = area1 + area2 - 2*strong。"
    ],
    starter_code: `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int t;
    if (!(cin >> t)) return 0;

    for (int tc = 1; tc <= t; tc++) {
        int x1, y1, x2, y2, x3, y3, x4, y4;
        cin >> x1 >> y1 >> x2 >> y2 >> x3 >> y3 >> x4 >> y4;
        // TODO: 計算 strong, weak, unsecured
    }
    return 0;
}
`,
    reference_code: `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int t;
    if (!(cin >> t)) return 0;

    for (int tc = 1; tc <= t; tc++) {
        int x1, y1, x2, y2;
        int x3, y3, x4, y4;
        cin >> x1 >> y1 >> x2 >> y2;
        cin >> x3 >> y3 >> x4 >> y4;

        int area1 = (x2 - x1) * (y2 - y1);
        int area2 = (x4 - x3) * (y4 - y3);

        int ix1 = max(x1, x3);
        int iy1 = max(y1, y3);
        int ix2 = min(x2, x4);
        int iy2 = min(y2, y4);

        int strong = 0;
        if (ix1 < ix2 && iy1 < iy2) {
            strong = (ix2 - ix1) * (iy2 - iy1);
        }

        int weak = area1 + area2 - 2 * strong;
        int unsecured = 100 * 100 - strong - weak;

        cout << "Night " << tc << ": "
             << strong << " " << weak << " " << unsecured << "\\n";
    }
    return 0;
}
`,
    samples: [
      {
        input: "4\n44 4 55 24\n66 66 90 69\n26 0 68 12\n10 70 61 83\n13 5 50 71\n23 14 44 27\n25 1 80 84\n13 34 91 90\n",
        expected: "Night 1: 0 292 9708\nNight 2: 0 1167 8833\nNight 3: 273 2169 7558\nNight 4: 2750 3433 3817\n"
      }
    ],
    hidden_inputs: [
      "2\n0 0 100 100\n0 0 100 100\n0 0 50 50\n50 50 100 100\n",
      "3\n10 10 20 20\n30 30 40 40\n0 0 50 100\n50 0 100 100\n10 10 90 90\n20 20 80 80\n",
      "1\n0 0 1 1\n99 99 100 100\n",
      "2\n10 20 60 80\n30 0 90 50\n5 5 15 95\n0 40 100 60\n"
    ]
  },

  {
    id: "CPE26D2",
    uva: "UVa 10189",
    series: "CPE26D",
    title: "Minesweeper（經典踩地雷八方向統計）",
    difficulty: "入門",
    stars: 1,
    stage: 1,
    unit_id: "unit1",
    tags: ["二維陣列", "方向向量", "邊界檢查", "測資間空行"],
    time_complexity: "O(N × M)",
    space_complexity: "O(N × M)",
    time_limit_sec: 2.0,
    visualizer: "minesweeperGridViz",
    statement:
      "給定一個 `N × M` 的踩地雷盤面，其中 `'*'` 代表地雷、`'.'` 代表安全格。請將所有安全格替換成其周圍八格（上、下、左、右與四個對角線）包含的地雷總數（0 ~ 8）。",
    input_spec: "多組盤面。每組第一行給 N M（0 < N, M ≤ 100），接著 N 行長度為 M 的字串。當 N = M = 0 時結束。",
    output_spec: "每組先印 `Field #X:`，接著印 N 行轉換後的盤面。**相鄰兩組盤面之間必須空一行**（最後一組後不可多印空行）。",
    syntax_tools: [
      { code: "vector<string> grid(n);", desc: "將一維 string vector 當作二維字元盤面。" },
      { code: "const int dr[8] = {-1,-1,-1,0,0,1,1,1};\nconst int dc[8] = {-1,0,1,-1,1,-1,0,1};", desc: "八方向偏移向量，用一個迴圈乾淨走訪八鄰格。" },
      { code: "if (fieldId > 0) cout << \"\\n\";", desc: "「測資之間」印空白行的萬用寫法。" }
    ],
    algorithm_guide:
      "對每個非地雷格 `(r, c)` 用 `d = 0..7` 算出 `(nr, nc) = (r + dr[d], c + dc[d])`，利用 C++ `&&` 短路求值特性，**先檢查邊界**再存取 `grid[nr][nc]`：`if (nr >= 0 && nr < n && nc >= 0 && nc < m && grid[nr][nc] == '*') mines++;`。",
    traps: [
      "陷阱 1（最後一組後多印空白行）：務必把 `if (fieldId > 0) cout << \"\\n\";` 寫在每筆輸出開頭，而非結尾！",
      "陷阱 2（邊界檢查順序寫反）：`grid[nr][nc]` 必須放在範圍判斷右邊，否則越界存取直接當機。"
    ],
    one_liner: "dr[8], dc[8] 八方向掃描數 '*'，僅在兩組盤面「之間」印空白行。",
    hints: [
      "宣告常數陣列 dr[8] 與 dc[8] 表示八個鄰居偏移量。",
      "若 grid[r][c] == '*' 直接印 '*'，否則走訪八鄰格計算地雷數。",
      "在印 \"Field #\" 之前寫 if (fieldId > 0) cout << \"\\n\";。"
    ],
    starter_code: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

const int dr[8] = {-1, -1, -1, 0, 0, 1, 1, 1};
const int dc[8] = {-1, 0, 1, -1, 1, -1, 0, 1};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int n, m, fieldId = 0;
    while (cin >> n >> m && (n != 0 || m != 0)) {
        // TODO: 讀入盤面、控制測資間空行、用八方向陣列計算地雷數
    }
    return 0;
}
`,
    reference_code: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

const int dr[8] = {-1, -1, -1, 0, 0, 1, 1, 1};
const int dc[8] = {-1, 0, 1, -1, 1, -1, 0, 1};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int n, m, fieldId = 0;
    while (cin >> n >> m && (n != 0 || m != 0)) {
        vector<string> grid(n);
        for (int r = 0; r < n; r++) {
            cin >> grid[r];
        }

        if (fieldId > 0) cout << "\\n";
        cout << "Field #" << ++fieldId << ":\\n";

        for (int r = 0; r < n; r++) {
            for (int c = 0; c < m; c++) {
                if (grid[r][c] == '*') {
                    cout << '*';
                } else {
                    int mines = 0;
                    for (int d = 0; d < 8; d++) {
                        int nr = r + dr[d];
                        int nc = c + dc[d];
                        if (nr >= 0 && nr < n && nc >= 0 && nc < m && grid[nr][nc] == '*') {
                            mines++;
                        }
                    }
                    cout << mines;
                }
            }
            cout << "\\n";
        }
    }
    return 0;
}
`,
    samples: [
      {
        input: "4 4\n*...\n....\n.*..\n....\n3 5\n**...\n.....\n.*...\n0 0\n",
        expected: "Field #1:\n*100\n2210\n1*10\n1110\n\nField #2:\n**100\n33200\n1*100\n"
      }
    ],
    hidden_inputs: [
      "1 1\n.\n1 1\n*\n0 0\n",
      "3 3\n***\n*.*\n***\n0 0\n",
      "5 1\n*\n.\n*\n.\n*\n0 0\n",
      "1 5\n.*.*.\n2 2\n..\n..\n0 0\n"
    ]
  },

  {
    id: "CPE26D3",
    uva: "UVa 11956",
    series: "CPE26D",
    title: "Brainfuck（環狀記憶體模擬與十六進位傾印）",
    difficulty: "入門",
    stars: 1,
    stage: 1,
    unit_id: "unit1",
    tags: ["模擬", "環狀陣列", "模運算", "十六進位"],
    time_complexity: "O(|S| + 100)",
    space_complexity: "O(100) = O(1)",
    time_limit_sec: 2.0,
    visualizer: "brainfuckTapeViz",
    statement:
      "模擬簡化版 Brainfuck 虛擬機：擁有一條長度為 `100` bytes 的環狀記憶體陣列（初始全為 0），指標初始指向索引 0。\n\n" +
      "給定由 `'>'`（右移）、`'<'`（左移）、`'+'`（加 1）、`'-'`（減 1）、`'.'`（輸出，本題忽略）組成的指令字串（長度最長 100,000），請輸出執行完畢後 100 個 byte 的兩位大寫十六進位值。",
    input_spec: "第一行為正整數 T（T ≤ 100），接下來 T 行，每行一串指令字串。",
    output_spec: "每筆測資輸出一行：`Case X: B0 B1 ... B99`，每個 byte 皆為兩位數大寫十六進位（不足補 0，如 `00`、`0A`、`1F`）。",
    syntax_tools: [
      { code: "ptr = (ptr + 99) % 100;\nmem[ptr] = (mem[ptr] + 255) % 256;", desc: "無分支負數安全取模，避免 C++ 中 (-1) % 100 == -1。" },
      { code: "cout << \"Case \" << dec << tc << \":\";", desc: "永久狀態旗標防坑！印題號務必切回 dec 十進位。" },
      { code: "cout << uppercase << hex << setfill('0');\ncout << \" \" << setw(2) << mem[i];", desc: "setw(2) 只對下一個輸出項有效，每格都要寫！" }
    ],
    algorithm_guide:
      "本題沒有迴圈指令 `[` `]`，只需線性掃描字串一次：\n" +
      "- `>`：`ptr = (ptr + 1) % 100`\n" +
      "- `<`：`ptr = (ptr + 99) % 100`\n" +
      "- `+`：`mem[ptr] = (mem[ptr] + 1) % 256`\n" +
      "- `-`：`mem[ptr] = (mem[ptr] + 255) % 256`\n" +
      "輸出前先用 `dec` 印 `Case X:`，再切 `uppercase << hex << setfill('0')` 逐格配 `setw(2)`。",
    traps: [
      "陷阱 1（忘記切回 `dec`）：`cout << hex` 是永久狀態！第 10 筆會被印成 `Case A:` 而拿 WA！",
      "陷阱 2（讀完 `T` 後沒吃掉換行）：緊接 `getline(cin, line)` 會先讀到空字串，務必先多呼叫一次 `getline`。"
    ],
    one_liner: "< 用 +99%100、- 用 +255%256；印題號切回 dec，印記憶體用兩位大寫 hex。",
    hints: [
      "讀完 int t 後，先呼叫一次 getline(cin, line) 消耗殘留換行。",
      "左移指標寫 (ptr + 99) % 100，記憶體減一寫 (mem[ptr] + 255) % 256。",
      "印 Case 編號時務必加上 dec，印每個 byte 前都要寫 setw(2)。"
    ],
    starter_code: `#include <iostream>
#include <string>
#include <iomanip>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int t;
    if (!(cin >> t)) return 0;
    string line;
    getline(cin, line); // 吃掉第一行換行

    for (int tc = 1; tc <= t; tc++) {
        getline(cin, line);
        // TODO: 模擬環狀記憶體與指標，並以正確進位格式輸出
    }
    return 0;
}
`,
    reference_code: `#include <iostream>
#include <string>
#include <iomanip>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int t;
    if (!(cin >> t)) return 0;
    string line;
    getline(cin, line);

    for (int tc = 1; tc <= t; tc++) {
        getline(cin, line);
        int mem[100] = {0};
        int ptr = 0;

        for (size_t i = 0; i < line.size(); i++) {
            char cmd = line[i];
            if (cmd == '>') {
                ptr = (ptr + 1) % 100;
            } else if (cmd == '<') {
                ptr = (ptr + 99) % 100;
            } else if (cmd == '+') {
                mem[ptr] = (mem[ptr] + 1) % 256;
            } else if (cmd == '-') {
                mem[ptr] = (mem[ptr] + 255) % 256;
            }
        }

        cout << "Case " << dec << tc << ":";
        cout << uppercase << hex << setfill('0');
        for (int i = 0; i < 100; i++) {
            cout << " " << setw(2) << mem[i];
        }
        cout << "\\n";
    }
    return 0;
}
`,
    samples: [
      {
        input: "1\n..++<><<+++>>++++++++++++++++++++++++++>>>+++<+...++<><<+++>>++++++++++++++++++++++++++>>>+++<+...++<><<+++>>++++++++++++++++++++++++++>>>+++<+.\n",
        expected:
          "Case 1: 1F 00 20 03 1D 03 01 03 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 03 00\n"
      }
    ],
    hidden_inputs: [
      "1\n<->+\n",
      "11\n+\n++\n+++\n++++\n+++++\n++++++\n+++++++\n++++++++\n+++++++++\n++++++++++\n-\n",
      "2\n\n...<<-->>++..\n",
      "1\n+++++++++++++++++>-<++<--->++++\n"
    ]
  },

  {
    id: "CPE26D4",
    uva: "UVa 00665",
    series: "CPE26D",
    title: "False coin（天平秤重找唯一假幣）",
    difficulty: "進階",
    stars: 2,
    stage: 2,
    unit_id: "unit3",
    tags: ["窮舉驗證", "邏輯推理", "struct", "測資間空行"],
    time_complexity: "O(N × K × P)",
    space_complexity: "O(K × P)",
    time_limit_sec: 2.0,
    visualizer: null,
    statement:
      "有 `N` 枚編號 `1 ~ N` 的硬幣，其中恰好有 1 枚假幣（重量與真幣不同，可能較輕也可能較重）。給定 `K` 次天平秤重紀錄（每次左右盤各放 `P` 枚硬幣，結果為 `'<'`、`'>'` 或 `'='`），請判斷能否**唯一確定**哪一枚是假幣。",
    input_spec: "第一行為資料組數 M（組間有空行）。每組先給 N K（N, K ≤ 100），接著每筆秤重兩行：第 1 行先給單盤硬幣數 P 與 2P 個編號；第 2 行給一個字元 `<`、`>` 或 `=`。",
    output_spec: "若能唯一確定假幣則輸出其編號，否則輸出 `0`。**相鄰兩組輸出之間必須空一行**。",
    syntax_tools: [
      { code: "struct Weighing {\n  vector<int> leftPan, rightPan;\n  char op;\n};", desc: "封裝每次天平秤重紀錄，結構清晰好驗證。" },
      { code: "if (checkHypothesis(c, -1, logs) || checkHypothesis(c, +1, logs))", desc: "以硬幣 c 為單位用 || 判斷，避免把同一枚硬幣的輕/重算成兩個候選。" }
    ],
    algorithm_guide:
      "**窮舉假設檢定法（Hypothesis Verification）**比手寫集合消去法可靠一百倍！\n" +
      "因為 `N ≤ 100`，總共只有 `2N ≤ 200` 種假設：假設真幣重 `0`、假幣 `c` 重 `δ ∈ {-1, +1}`，逐一重算全部 `K` 次秤重看結果是否 100% 吻合。收集所有「至少有一種輕重假設吻合」的**相異硬幣編號**，若 `candidates.size() == 1` 即為唯一解，否則輸出 `0`。",
    traps: [
      "陷阱 1（把 `(c, -1)` 與 `(c, +1)` 當成兩個答案）：當唯一未上天平的硬幣 3 兩種輕重都通過時，若直接累計通過次數會誤判為 0！",
      "陷阱 2（忘記測資間空行）：多組輸出之間需印一空行，最後一組後不印。"
    ],
    one_liner: "枚舉硬幣 1..N 搭配 -1/+1 驗全部天平紀錄，相異合法候選硬幣恰 1 枚才輸出編號。",
    hints: [
      "用 struct Weighing 保存左盤、右盤與比較符號 op。",
      "撰寫 checkHypothesis(coin, delta, logs) 計算每筆秤重左右盤總重並比對 op。",
      "對每個硬幣 c = 1..n 用 || 檢查 -1 與 +1，將合法的 c 加入 candidates；恰 1 枚輸出它，否則輸出 0。"
    ],
    starter_code: `#include <iostream>
#include <vector>
using namespace std;

struct Weighing {
    vector<int> leftPan;
    vector<int> rightPan;
    char op;
};

bool checkHypothesis(int coin, int delta, const vector<Weighing>& logs) {
    // TODO: 驗證假設 (coin, delta) 是否符合所有秤重紀錄
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int m;
    if (!(cin >> m)) return 0;
    for (int tc = 0; tc < m; tc++) {
        // TODO: 讀入紀錄、枚舉候選並注意組間空行
    }
    return 0;
}
`,
    reference_code: `#include <iostream>
#include <vector>
using namespace std;

struct Weighing {
    vector<int> leftPan;
    vector<int> rightPan;
    char op;
};

bool checkHypothesis(int coin, int delta, const vector<Weighing>& logs) {
    for (size_t i = 0; i < logs.size(); i++) {
        int leftSum = 0, rightSum = 0;
        for (size_t j = 0; j < logs[i].leftPan.size(); j++) {
            if (logs[i].leftPan[j] == coin) leftSum += delta;
        }
        for (size_t j = 0; j < logs[i].rightPan.size(); j++) {
            if (logs[i].rightPan[j] == coin) rightSum += delta;
        }

        char expected = '=';
        if (leftSum < rightSum) expected = '<';
        else if (leftSum > rightSum) expected = '>';

        if (expected != logs[i].op) return false;
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int m;
    if (!(cin >> m)) return 0;

    for (int tc = 0; tc < m; tc++) {
        int n, k;
        cin >> n >> k;

        vector<Weighing> logs(k);
        for (int i = 0; i < k; i++) {
            int p;
            cin >> p;
            logs[i].leftPan.resize(p);
            logs[i].rightPan.resize(p);
            for (int j = 0; j < p; j++) cin >> logs[i].leftPan[j];
            for (int j = 0; j < p; j++) cin >> logs[i].rightPan[j];
            cin >> logs[i].op;
        }

        vector<int> candidates;
        for (int c = 1; c <= n; c++) {
            if (checkHypothesis(c, -1, logs) || checkHypothesis(c, +1, logs)) {
                candidates.push_back(c);
            }
        }

        if (tc > 0) cout << "\\n";
        if (candidates.size() == 1) cout << candidates[0] << "\\n";
        else cout << 0 << "\\n";
    }
    return 0;
}
`,
    samples: [
      {
        input: "2\n\n5 3\n2 1 2 3 4\n<\n1 1 4\n=\n1 2 5\n=\n\n6 4\n3 1 2 3 4 5 6\n<\n1 1 2\n=\n2 1 3 4 5\n<\n2 4 5 2 6\n>\n",
        expected: "3\n\n0\n"
      }
    ],
    hidden_inputs: [
      "1\n\n4 2\n1 1 2\n=\n1 3 4\n=\n",
      "1\n\n3 2\n1 1 2\n<\n1 2 3\n<\n",
      "2\n\n3 2\n1 1 2\n<\n1 2 3\n>\n\n3 1\n1 1 2\n=\n",
      "1\n\n1 0\n"
    ]
  },

  {
    id: "CPE26D5",
    uva: "UVa 01062",
    series: "CPE26D",
    title: "Containers（碼頭貨櫃最少堆疊數）",
    difficulty: "進階",
    stars: 2,
    stage: 2,
    unit_id: "unit4",
    tags: ["貪婪", "lower_bound", "LIS", "Dilworth 定理"],
    time_complexity: "O(L log 26) = O(L)",
    space_complexity: "O(26) = O(1)",
    time_limit_sec: 2.0,
    visualizer: "containersLisViz",
    statement:
      "貨櫃依序抵達碼頭，每個貨櫃以大寫字母 `'A'` ~ `'Z'` 表示目的地船隻（字母越小越早出航）。新進貨櫃 `c` 只能疊在**目前頂端字母 ≥ c** 的堆疊上（或另開新堆疊）。求裝完所有貨櫃最少需要幾個堆疊。",
    input_spec: "多筆測資，每行一個長度 1 ~ 1000 的大寫字母字串，讀到 `\"end\"` 時結束。",
    output_spec: "對每筆測資輸出一行：`Case X: 最少堆疊數`。",
    syntax_tools: [
      { code: "vector<char> tops;", desc: "維護各堆疊頂端字母，陣列永遠自動保持遞增且長度 ≤ 26。" },
      { code: "auto it = lower_bound(tops.begin(), tops.end(), c);", desc: "二分搜尋第一個 >= c 的堆疊頂端。" },
      { code: "if (it == tops.end()) tops.push_back(c);\nelse *it = c;", desc: "找不到則開新疊；找到則覆蓋頂端字母。" }
    ],
    algorithm_guide:
      "1. **貪婪 Best-Fit**：若有多疊頂端都 `≥ c`，放頂端**最小且 ≥ c** 的那一疊，把較大字母留給未來使用。\n" +
      "2. **Dilworth 定理 / Patience Sorting**：維護遞增的 `tops` 陣列，與求最長**嚴格遞增子序列（Strict LIS）**長度的演算法完全等價！",
    traps: [
      "陷阱（誤用 `upper_bound`）：相同字母可以疊在同一疊（`>= c` 即可，例如 `\"CCCCBBBBAAAA\"` 只需 1 疊），用找 `> c` 的 `upper_bound` 會拿 WA！"
    ],
    one_liner: "維護遞增堆疊頂端陣列 tops，對每個字母用 lower_bound 找第一個 >= c 覆蓋或新增。",
    hints: [
      "只需要記錄每個堆疊目前「最頂端」的字母，底下的貨櫃永遠不會再影響後續決策。",
      "使用 lower_bound(tops.begin(), tops.end(), c) 而非 upper_bound。",
      "若 it == tops.end() 就 push_back(c)，否則 *it = c；最後輸出 tops.size()。"
    ],
    starter_code: `#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    string s;
    int tc = 0;
    while (cin >> s && s != "end") {
        // TODO: 維護 vector<char> tops 並使用 lower_bound
    }
    return 0;
}
`,
    reference_code: `#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    string s;
    int tc = 0;
    while (cin >> s && s != "end") {
        vector<char> tops;
        for (size_t i = 0; i < s.size(); i++) {
            char c = s[i];
            auto it = lower_bound(tops.begin(), tops.end(), c);
            if (it == tops.end()) {
                tops.push_back(c);
            } else {
                *it = c;
            }
        }
        cout << "Case " << ++tc << ": " << tops.size() << "\\n";
    }
    return 0;
}
`,
    samples: [
      {
        input: "A\nCBACBACBACBACBA\nCCCCBBBBAAAA\nACMICPC\nend\n",
        expected: "Case 1: 1\nCase 2: 3\nCase 3: 1\nCase 4: 4\n"
      }
    ],
    hidden_inputs: [
      "ABCDEFGHIJKLMNOPQRSTUVWXYZ\nZYXWVUTSRQPONMLKJIHGFEDCBA\nZZZZZ\nend\n",
      "ABABABAB\nBCBCBC\nDCBAABCD\nend\n",
      "AZBYCXDWEV\nQQQPPPOOONNN\nM\nend\n",
      "THEQUICKBROWNFOXJUMPSOVERTHELAZYDOG\nend\n"
    ]
  },

  {
    id: "CPE26D6",
    uva: "UVa 00297",
    series: "CPE26D",
    title: "Quadtrees（四元樹黑白影像聯集合併）",
    difficulty: "進階",
    stars: 2,
    stage: 2,
    unit_id: "unit7",
    tags: ["四元樹", "前序走訪", "分治法", "傳參考 int& idx"],
    time_complexity: "O(|S1| + |S2| + 1024)",
    space_complexity: "O(32 × 32) = O(1)",
    time_limit_sec: 2.0,
    visualizer: "quadtreeCanvasViz",
    statement:
      "一張 `32 × 32`（共 1,024 像素）的黑白影像可用四元樹前序字串表示：`'f'` 代表全黑（Full）、`'e'` 代表全白（Empty）、`'p'` 代表父節點（Parent），緊接著依序描述四個子象限（右上 NE → 左上 NW → 左下 SW → 右下 SE）。\n\n" +
      "給定兩張影像的前序字串，求兩張影像疊合（黑＋白＝黑）後的總黑色像素數。",
    input_spec: "第一行為測資筆數 T。每筆測資兩行字串 s1 與 s2，代表兩張影像的四元樹前序編碼。",
    output_spec: "對每筆測資輸出一行：`There are X black pixels.`（注意結尾有句點 `.`）。",
    syntax_tools: [
      { code: "void draw(const string& s, int& idx, int r, int c, int len)", desc: "關鍵傳參考 int& idx！讓四個子象限遞迴共用同一個讀取游標。" },
      { code: "memset(canvas, 0, sizeof(canvas));", desc: "每筆測資前將 32×32 布林畫布清為全白（false）。" }
    ],
    algorithm_guide:
      "**化繁為簡：32×32 畫布疊塗法！**\n" +
      "不需用指標建樹，直接開 `bool canvas[32][32]`：\n" +
      "- 讀到 `'f'`：把 `(r, c)` 起邊長 `len` 的正方形全塗 `true`；\n" +
      "- 讀到 `'p'`：`half = len / 2`，依 NE → NW → SW → SE 遞迴呼叫 4 次；\n" +
      "- 讀到 `'e'`：什麼都不用做。\n" +
      "把兩字串先後畫在同一張畫布上自動達成 OR 聯集，最後數 `true` 格數即可！",
    traps: [
      "陷阱 1（少了 `&` 寫成傳值 `int idx`）：四個子象限會重複讀同一段字串導致大錯甚至越界！",
      "陷阱 2（漏掉結尾句點 `.` 或單複數）：即使結果為 0 或 1，固定皆輸出 `There are X black pixels.`。"
    ],
    one_liner: "int& idx 傳參考前序遞迴，將兩字串的 'f' 區塊同畫上 32×32 布林畫布後數黑點。",
    hints: [
      "宣告全域 bool canvas[32][32]，每筆測資開頭 memset 清零。",
      "draw 的第二個參數務必是 int& idx（傳參考）！",
      "兩次 draw(s1, idx1, 0, 0, 32) 與 draw(s2, idx2, 0, 0, 32) 後，雙層迴圈統計 true 的個數。"
    ],
    starter_code: `#include <iostream>
#include <string>
#include <cstring>
using namespace std;

bool canvas[32][32];

void draw(const string& s, int& idx, int r, int c, int len) {
    // TODO: 解析 'f', 'p', 'e' 並將黑色區塊塗上 canvas
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int t;
    if (!(cin >> t)) return 0;
    while (t--) {
        // TODO: 清空畫布、呼叫兩次 draw、統計黑像素並輸出
    }
    return 0;
}
`,
    reference_code: `#include <iostream>
#include <string>
#include <cstring>
using namespace std;

bool canvas[32][32];

void draw(const string& s, int& idx, int r, int c, int len) {
    char ch = s[idx++];
    if (ch == 'f') {
        for (int i = r; i < r + len; i++) {
            for (int j = c; j < c + len; j++) {
                canvas[i][j] = true;
            }
        }
    } else if (ch == 'p') {
        int half = len / 2;
        draw(s, idx, r, c + half, half);
        draw(s, idx, r, c, half);
        draw(s, idx, r + half, c, half);
        draw(s, idx, r + half, c + half, half);
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int t;
    if (!(cin >> t)) return 0;

    while (t--) {
        string s1, s2;
        cin >> s1 >> s2;

        memset(canvas, 0, sizeof(canvas));
        int idx1 = 0, idx2 = 0;
        draw(s1, idx1, 0, 0, 32);
        draw(s2, idx2, 0, 0, 32);

        int blackPixels = 0;
        for (int i = 0; i < 32; i++) {
            for (int j = 0; j < 32; j++) {
                if (canvas[i][j]) blackPixels++;
            }
        }
        cout << "There are " << blackPixels << " black pixels.\\n";
    }
    return 0;
}
`,
    samples: [
      {
        input: "3\nppeeefpffeefe\npefepeefe\npeeef\npeefe\npeeef\npeepefefe\n",
        expected: "There are 640 black pixels.\nThere are 512 black pixels.\nThere are 384 black pixels.\n"
      }
    ],
    hidden_inputs: [
      "3\ne\ne\nf\ne\nf\npfeee\n",
      "2\npfefe\npefef\npppfeeeee\npppppfeeeeeeeee\n",
      "1\npppppefeee\ne\n",
      "2\npfeee\npfefe\nppefepfefe\nppeefpeefe\n"
    ]
  },

  {
    id: "CPE26D7",
    uva: "UVa 11481",
    series: "CPE26D",
    title: "Arrange the Numbers（廣義錯排與排容原理）",
    difficulty: "挑戰",
    stars: 3,
    stage: 3,
    unit_id: "unit8",
    tags: ["組合數學", "帕斯卡三角形", "排容原理", "模運算"],
    time_complexity: "O(N² + T × M)",
    space_complexity: "O(N²)",
    time_limit_sec: 2.0,
    visualizer: "inclusionExclusionViz",
    statement:
      "將 `1 ~ N` 這 `N` 個整數排成一列，要求在前 `M` 個位置（位置 `1 ~ M`）當中，**恰好有 `K` 個數字停留在原本的位置上**（即 `p[i] == i`），而後面的 `N - M` 個位置（`M+1 ~ N`）則沒有任何限制。\n\n" +
      "請問共有幾種合法排列？答案對 `1,000,000,007` 取餘數。",
    input_spec: "第一行為測資筆數 T（T ≤ 1000）。每筆測資一行三個整數 N M K（1 ≤ M ≤ N ≤ 1000, 0 ≤ K ≤ M）。",
    output_spec: "對每筆測資輸出一行：`Case X: 排列數`（對 1,000,000,007 取餘數）。",
    syntax_tools: [
      { code: "const long long MOD = 1000000007LL;", desc: "兩數相乘可達 10^18，必須使用 64 位元 long long。" },
      { code: "C[i][j] = (C[i-1][j-1] + C[i-1][j]) % MOD;", desc: "帕斯卡三角形純加法 DP 預建組合數，免寫模逆元。" },
      { code: "validRest = (validRest - term + MOD) % MOD;", desc: "排容奇數項相減可能變負數，務必先 + MOD 再 % MOD。" }
    ],
    algorithm_guide:
      "千萬別直接套純錯排公式 `D(M - K)`！因為後段 `N - M` 個自由位置可以與前段互換。\n" +
      "1. **選定固定原位的 K 個位置**：`C(M, K)` 種選法。\n" +
      "2. **對前段剩餘 `M - K` 個禁區做排容**：枚舉其中「至少 j 個違規留在原位」：\n" +
      "   `ans = C(M, K) × ∑_{j=0..M-K} (-1)^j · C(M-K, j) · (N-K-j)!  (mod 10⁹+7)`",
    traps: [
      "陷阱 1（誤套純錯排 `D[M - K]`）：例如 `N=3, M=2, K=1` 純錯排 `D[1]=0`，但實際上 `(1,3,2)` 與 `(3,2,1)` 都合法（答案為 2）！",
      "陷阱 2（在測資迴圈內重複建表）：`T` 高達 1000，`precompute()` 務必放 `main()` 開頭只跑一次。"
    ],
    one_liner: "帕斯卡表算 C(n,k)，排容公式 C(M,K) * Σ (-1)^j * C(M-K, j) * (N-K-j)! mod (10^9+7)。",
    hints: [
      "用 long long 預建帕斯卡三角形 C[1005][1005] 與階乘表 fact[1005]（皆 mod 1000000007LL）。",
      "對於每筆 (n, m, k)，枚舉 j = 0 .. m - k 計算 term = C[m - k][j] * fact[n - k - j] % MOD。",
      "j 為奇數時使用 (validRest - term + MOD) % MOD 相減，最後乘上 C[m][k] 取模輸出。"
    ],
    starter_code: `#include <iostream>
using namespace std;

const int MAXN = 1005;
const long long MOD = 1000000007LL;

long long C[MAXN][MAXN];
long long fact[MAXN];

void precompute() {
    // TODO: 預建階乘表與帕斯卡三角形
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);
    precompute();
    // TODO: 套用廣義錯排排容公式
    return 0;
}
`,
    reference_code: `#include <iostream>
using namespace std;

const int MAXN = 1005;
const long long MOD = 1000000007LL;

long long C[MAXN][MAXN];
long long fact[MAXN];

void precompute() {
    fact[0] = 1;
    for (int i = 1; i < MAXN; i++) {
        fact[i] = (fact[i - 1] * i) % MOD;
    }

    for (int i = 0; i < MAXN; i++) {
        C[i][0] = C[i][i] = 1;
        for (int j = 1; j < i; j++) {
            C[i][j] = (C[i - 1][j - 1] + C[i - 1][j]) % MOD;
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    precompute();

    int t;
    if (!(cin >> t)) return 0;

    for (int tc = 1; tc <= t; tc++) {
        int n, m, k;
        cin >> n >> m >> k;

        long long validRest = 0;
        for (int j = 0; j <= m - k; j++) {
            long long term = (C[m - k][j] * fact[n - k - j]) % MOD;
            if (j % 2 == 1) {
                validRest = (validRest - term + MOD) % MOD;
            } else {
                validRest = (validRest + term) % MOD;
            }
        }

        long long ans = (C[m][k] * validRest) % MOD;
        cout << "Case " << tc << ": " << ans << "\\n";
    }
    return 0;
}
`,
    samples: [
      {
        input: "2\n5 3 2\n10 6 3\n",
        expected: "Case 1: 12\nCase 2: 64320\n"
      }
    ],
    hidden_inputs: [
      "4\n3 2 1\n4 4 0\n5 5 5\n1 1 0\n",
      "3\n10 10 0\n20 10 5\n100 50 10\n",
      "2\n1000 1000 0\n1000 500 250\n",
      "3\n6 3 0\n6 3 3\n7 4 1\n"
    ]
  }
];
