// Progressive 9-Unit Duolingo / CodingPass Curriculum (34 nodes: 20 interactive lessons + 14 Boss CPE challenges).

export const UNITS = [
  {
    id: "unit0",
    index: 0,
    title: "C++ 初學者銜接預備營",
    subtitle: "專為只會 for / while / if 的初學者設計：從型別、陣列字串、函式傳參考一路銜接到 vector / sort / struct",
    badge: "STAGE 0・零基礎銜接",
    nodes: [
      {
        id: "u0_l1",
        type: "lesson",
        title: "0.1 程式骨架、型別與 cin/cout 輸出入",
        subtitle: "從 hello world 到不溢位的 long long 與除法陷阱",
        xp: 40,
        est_min: 6,
        visualizer: "cppTypesViz",
        steps: [
          {
            type: "concept",
            title: "看懂競賽程式骨架與型別溢位",
            body:
              "會寫 `if`、`for`、`while` 就已經跨出最大一步了！在進入 CPE 之前，先確認三個基礎觀念：\n" +
              "1. **`int` 最多只能存約 `2.14 × 10^9`**：只要兩數相乘可能破十億（例如 `100000 * 100000`），請改用 **`long long`**。\n" +
              "2. **整數除法會無條件捨去小數**：`5 / 2` 是 `2`，要寫 `(double)5 / 2` 才是 `2.5`！\n" +
              "3. **`cin >> a >> b`** 會自動跳過空白與換行；`cout` 換行優先用 `\"\\n\"`。",
            visualizer: "cppTypesViz",
            code_example:
`#include <iostream>
using namespace std;

int main() {
    long long a, b;
    cin >> a >> b;
    cout << a + b << " " << a * b << "\\n";
    return 0;
}`,
            key_points: [
              "int 範圍約 ±2.14×10^9；long long 範圍約 ±9.22×10^18。",
              "兩顆整數相除 int/int 永遠得到整數，求平均時要轉型為 (double)sum / n。",
              "main() 結尾寫 return 0; 代表程式正常結束。"
            ]
          },
          {
            type: "quiz",
            prompt: "假設 `int a = 5, b = 2;`，執行 `cout << a / b;` 會印出什麼？",
            options: ["2.5", "2", "3", "編譯錯誤"],
            answer: 1,
            explanation: "兩個 int 相除是「整數除法」，會直接捨去小數部分得到 2！若要小數結果請寫 (double)a / b。"
          },
          {
            type: "fill_blank",
            prompt: "補齊可安全計算大整數 `a × b`（a, b 可達 10^9）的程式片段：",
            template: "#include <{{0}}>\nusing namespace std;\nint main() {\n    {{1}} a, b;\n    cin >> a >> b;\n    cout << a * b << {{2}};\n    return 0;\n}",
            blanks: ["iostream", "long long", "\"\\n\""],
            choices: ["iostream", "vector", "long long", "int", "\"\\n\"", "char"]
          },
          {
            type: "trace",
            prompt: "在 C++ 中，`int x = 100000; cout << x * x;` 為什麼可能印出負數或奇怪的數字？",
            code:
`int x = 100000;
cout << x * x << "\\n";`,
            options: [
              "cout 不能印出偶數",
              "100000 × 100000 = 10^10 超過 32 位元 int 上限，發生整數溢位",
              "需要引入 <cmath>",
              "x 沒有加 const"
            ],
            answer: 1,
            explanation: "int 上限約 2.14×10^9，而 10^10 遠超上限會溢位！把 x 改宣告為 long long 即可安全得到 10000000000。"
          },
          {
            type: "mini_code",
            title: "微實作：大整數相加與相乘",
            prompt: "讀入兩個整數 `a` 與 `b`（`|a|, |b| ≤ 10^9`），輸出兩行：第一行為 `a + b`，第二行為 `a * b`（注意避免 `int` 溢位！）。",
            starter_code:
`#include <iostream>
using namespace std;

int main() {
    // TODO: 宣告能容納大整數乘積的型別，讀入 a, b 並輸出和與積
    return 0;
}
`,
            reference_code:
`#include <iostream>
using namespace std;

int main() {
    long long a, b;
    cin >> a >> b;
    cout << a + b << "\\n";
    cout << a * b << "\\n";
    return 0;
}
`,
            testcases: [
              { input: "3 4\n", output: "7\n12\n" },
              { input: "100000 100000\n", output: "200000\n10000000000\n" },
              { input: "-1000000000 1000000000\n", output: "0\n-1000000000000000000\n" }
            ]
          }
        ]
      },
      {
        id: "u0_l2",
        type: "lesson",
        title: "0.2 一維陣列、string 字串與 ASCII 索引",
        subtitle: "徹底搞懂 0-based 編號與 c - 'a' 的小魔法",
        xp: 45,
        est_min: 7,
        visualizer: "arrayIndexViz",
        steps: [
          {
            type: "concept",
            title: "為什麼 C++ 陣列與字串都從 0 開始數？",
            body:
              "若宣告長度為 `n` 的陣列或讀取字串 `s`，合法的索引範圍是 **`0` 到 `n - 1`**（不是 `1` 到 `n`！）。\n" +
              "點擊下方任意字元，親自觀察 `s[i]` 的 **ASCII 編碼**，以及如何用 **`c - 'a'`** 把 `'a'..'z'` 轉成 `0..25`！",
            visualizer: "arrayIndexViz",
            code_example:
`string s;
cin >> s;
for (int i = 0; i < (int)s.size(); i++) {
    if (s[i] >= 'a' && s[i] <= 'z') {
        int idx = s[i] - 'a'; // 'a'->0, 'b'->1, ..., 'z'->25
        cout << idx << " ";
    }
}`,
            key_points: [
              "長度為 5 的陣列 a[5]，合法索引是 a[0], a[1], a[2], a[3], a[4]（存取 a[5] 會越界！）。",
              "s.size() 取得字串長度；s[i] 取得第 i 個字元。",
              "字元轉整數：'c' - 'a' = 2；'7' - '0' = 7。"
            ]
          },
          {
            type: "quiz",
            prompt: "字串 `string s = \"code\";`，請問 `s[1]` 與 `s[3]` 分別是什麼？",
            options: ["'c' 與 'd'", "'o' 與 'e'", "'c' 與 'e'", "'o' 與 'd'"],
            answer: 1,
            explanation: "C++ 字串從 0 開始索引：s[0]='c', s[1]='o', s[2]='d', s[3]='e'！"
          },
          {
            type: "fill_blank",
            prompt: "補齊迴圈遍歷整個字串 `s` 並把小寫字母轉成 `0~25` 索引的寫法：",
            template: "for (int i = {{0}}; i < {{1}}; i++) {\n    int idx = {{2}};\n    cnt[idx]++;\n}",
            blanks: ["0", "(int)s.size()", "s[i] - 'a'"],
            choices: ["0", "1", "(int)s.size()", "s.length", "s[i] - 'a'", "s[i] - '0'"]
          },
          {
            type: "mini_code",
            title: "微實作：陣列總和與最大值",
            prompt: "讀入整數 `n`（`1 ≤ n ≤ 100`），接著讀入 `n` 個整數（可能全為負數！），輸出「總和」與「最大值」（以單一空白分隔）。",
            starter_code:
`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int a[105];
    // TODO: 讀入 n 個整數，小心全為負數時 maxVal 初值別設成 0！
    return 0;
}
`,
            reference_code:
`#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int a[105];
    long long sum = 0;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        sum += a[i];
    }
    int maxVal = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] > maxVal) maxVal = a[i];
    }
    cout << sum << " " << maxVal << "\\n";
    return 0;
}
`,
            testcases: [
              { input: "5\n3 9 2 7 4\n", output: "25 9\n" },
              { input: "3\n-10 -5 -20\n", output: "-35 -5\n" },
              { input: "1\n42\n", output: "42 42\n" }
            ]
          }
        ]
      },
      {
        id: "u0_l3",
        type: "lesson",
        title: "0.3 函式、傳值 vs 傳參考 (&) 與二維網格",
        subtitle: "把重複邏輯封裝起來，並親眼看懂 & 的威力",
        xp: 50,
        est_min: 7,
        visualizer: "passByRefViz",
        steps: [
          {
            type: "concept",
            title: "函式傳值 (int x) vs 傳參考 (int& x)",
            body:
              "寫演算法題時（例如後面 `CPE26D6` 四元樹的 `int& idx`），如果分不清傳值與傳參考，會非常容易卡關！\n" +
              "點擊播放下方動畫，觀察**加了 `&` 的參數**為什麼能直接修改呼叫端的變數本體！",
            visualizer: "passByRefViz",
            code_example:
`void swapTwo(int& a, int& b) {
    int tmp = a;
    a = b;
    b = tmp;
}
// 二維網格走訪模板（行 r = 0..R-1，列 c = 0..C-1）
for (int r = 0; r < R; r++) {
    for (int c = 0; c < C; c++) {
        cout << grid[r][c];
    }
    cout << "\\n";
}`,
            key_points: [
              "參數沒加 &（傳值）：函式收到的是「影本」，改了不會影響原本變數。",
              "參數有加 &（傳參考）：函式拿到的是「本尊的別名」，改了外面也跟著變，且不浪費複製大型 vector 的時間！"
            ]
          },
          {
            type: "quiz",
            prompt: "以下哪一個函式宣告能真正把 `main()` 中的 `x` 值加 1？",
            options: [
              "void inc(int x) { x++; }",
              "void inc(int& x) { x++; }",
              "void inc(const int x) { x++; }",
              "int inc(int x) { x++; return 0; }"
            ],
            answer: 1,
            explanation: "加上 & 的傳參考參數 int& x 直接綁定呼叫端的變數 x，因此 x++ 會真正改變 main() 裡的 x！"
          },
          {
            type: "parsons",
            prompt: "排列出正確的雙層迴圈，用來計算 `R × C` 二維陣列 `grid` 所有數字的總和：",
            lines: [
              "int total = 0;",
              "for (int r = 0; r < R; r++) {",
              "    for (int c = 0; c < C; c++) {",
              "        total += grid[r][c];",
              "    }",
              "}"
            ]
          },
          {
            type: "mini_code",
            title: "微實作：撰寫傳參考交換函式 swapTwo",
            prompt: "請完成 `void swapTwo(int& a, int& b)` 函式，讓程式讀入 `x, y` 後呼叫 `swapTwo(x, y)`，能正確交換並輸出 `x y`。",
            starter_code:
`#include <iostream>
using namespace std;

void swapTwo(int& a, int& b) {
    // TODO: 交換 a 與 b 的值
}

int main() {
    int x, y;
    cin >> x >> y;
    swapTwo(x, y);
    cout << x << " " << y << "\\n";
    return 0;
}
`,
            reference_code:
`#include <iostream>
using namespace std;

void swapTwo(int& a, int& b) {
    int tmp = a;
    a = b;
    b = tmp;
}

int main() {
    int x, y;
    cin >> x >> y;
    swapTwo(x, y);
    cout << x << " " << y << "\\n";
    return 0;
}
`,
            testcases: [
              { input: "3 7\n", output: "7 3\n" },
              { input: "-5 12\n", output: "12 -5\n" },
              { input: "100 100\n", output: "100 100\n" }
            ]
          }
        ]
      },
      {
        id: "u0_l4",
        type: "lesson",
        title: "0.4 現代 C++：vector、sort 與 struct 封裝",
        subtitle: "告別寫死陣列長度，解鎖 CPE 必備三大神兵",
        xp: 50,
        est_min: 7,
        steps: [
          {
            type: "concept",
            title: "學會這三招，你就正式踏進競程世界！",
            body:
              "比起固定長度的 `int a[100]`，CPE 更推薦使用標準函式庫工具：\n" +
              "1. **`vector<int> v;`**（`#include <vector>`）：自動長大的動態陣列，用 `v.push_back(x)` 加元素、`v.size()` 查長度。\n" +
              "2. **`sort(v.begin(), v.end());`**（`#include <algorithm>`）：一行完成 `O(N log N)` 遞增排序！\n" +
              "3. **`struct`**：把相關資料打包成一個物件（例如學生的姓名與分數、烏龜的重量與負重上限）。",
            code_example:
`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Item {
    int w, s;
};

int main() {
    vector<int> v;
    v.push_back(30);
    v.push_back(10);
    v.push_back(20);
    sort(v.begin(), v.end()); // 變成 10, 20, 30
    for (int i = 0; i < (int)v.size(); i++) {
        cout << v[i] << (i + 1 == (int)v.size() ? "\\n" : " ");
    }
}`,
            key_points: [
              "sort 需要引入 <algorithm>；vector 需要引入 <vector>。",
              "若要由大到小排序，可寫 sort(v.rbegin(), v.rend()); 或搭配自訂 operator<。"
            ]
          },
          {
            type: "quiz",
            prompt: "想使用 `sort(v.begin(), v.end());` 排序一個 `vector<int> v`，必須引入哪個標頭檔？",
            options: ["<iostream>", "<vector>", "<algorithm>", "<string>"],
            answer: 2,
            explanation: "std::sort、std::min、std::max 與 std::lower_bound 都定義在 <algorithm> 標頭檔中！"
          },
          {
            type: "fill_blank",
            prompt: "補齊將讀入的 `x` 加入 `vector<int> v` 並遞增排序的程式碼：",
            template: "vector<int> v;\nfor (int i = 0; i < n; i++) {\n    int x; cin >> x;\n    v.{{0}}(x);\n}\n{{1}}(v.begin(), v.end());",
            blanks: ["push_back", "sort"],
            choices: ["push_back", "push", "sort", "reverse", "pop_back"]
          },
          {
            type: "mini_code",
            title: "微實作：動態陣列排序輸出",
            prompt: "讀入 `n`（`1 ≤ n ≤ 1000`）與 `n` 個整數，使用 `vector<int>` 與 `sort` 由小到大輸出（以單一空白分隔，行尾無多餘空白）。",
            starter_code:
`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    // TODO: 讀入、排序並輸出（注意行尾不可有多餘空白！）
    return 0;
}
`,
            reference_code:
`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int i = 0; i < n; i++) {
        cin >> v[i];
    }
    sort(v.begin(), v.end());
    for (int i = 0; i < n; i++) {
        cout << v[i] << (i + 1 == n ? "\\n" : " ");
    }
    return 0;
}
`,
            testcases: [
              { input: "5\n42 7 19 3 10\n", output: "3 7 10 19 42\n" },
              { input: "4\n-1 -5 0 2\n", output: "-5 -1 0 2\n" },
              { input: "1\n99\n", output: "99\n" }
            ]
          }
        ]
      },
      {
        id: "u0_l5",
        type: "lesson",
        title: "0.5 銜接總複習：串成完整解題流程",
        subtitle: "把 for / while / if、函式與陣列組合起來，準備前進第一章！",
        xp: 60,
        est_min: 7,
        steps: [
          {
            type: "concept",
            title: "每一道 CPE 題目的通用解題四步驟",
            body:
              "不管題目看起來多長、多嚇人，程式結構永遠離不開這四步：\n" +
              "1. **讀入測資**（看清楚是 `T` 筆、遇到 `0` 結束、還是讀到 EOF）\n" +
              "2. **儲存資料**（用 `int` / `long long` / `string` / `vector` / `struct`）\n" +
              "3. **邏輯處理**（迴圈 `for/while` + 判斷 `if` + 演算法）\n" +
              "4. **精準輸出**（檢查空白、小數點、換行與大小寫，避開 PE！）",
            code_example:
`int t;
cin >> t;
for (int tc = 1; tc <= t; tc++) {
    int n;
    cin >> n;
    int pass = 0;
    double sum = 0;
    for (int i = 0; i < n; i++) {
        int score; cin >> score;
        sum += score;
        if (score >= 60) pass++;
    }
    cout << "Case " << tc << ": " << fixed << setprecision(1)
         << (sum / n) << " " << pass << "\\n";
}`,
            key_points: [
              "把 sum 宣告成 double（或轉型 (double)sum / n），才不會變成整數除法！",
              "完成這堂課後，你就具備學習 Unit 1 ~ Unit 8 全部 CPE 題目的完整基礎了！"
            ]
          },
          {
            type: "quiz",
            prompt: "承上，若 `n` 固定為 3，分數為 `60, 70, 50`，程式輸出應該是？",
            options: [
              "Case 1: 60 2",
              "Case 1: 60.0 2",
              "Case 1: 60.0 3",
              "Case 1: 60.00 2"
            ],
            answer: 1,
            explanation: "fixed << setprecision(1) 會固定輸出小數點後 1 位 (60.0)，及格 (>=60) 的有 60 與 70 共 2 人。"
          },
          {
            type: "trace",
            prompt: "以下程式想統計及格（≥ 60）人數，哪一行藏著初學者最常犯的 bug？",
            code:
`int pass;
for (int i = 0; i < n; i++) {
    int s;
    cin >> s;
    if (s >= 60) pass++;
}
cout << pass << "\\n";`,
            options: [
              "cin >> s; 不能寫在迴圈裡",
              "int pass; 沒有初始化為 0（區域變數初始值是垃圾值！）",
              "s >= 60 應該寫成 s > 60",
              "cout 應該放在迴圈裡面"
            ],
            answer: 1,
            explanation: "區域變數 int pass; 不會自動歸零，裡面是記憶體殘留的隨機值！務必寫 int pass = 0;。"
          },
          {
            type: "mini_code",
            title: "銜接畢業考：多筆測資成績統計",
            prompt: "讀入測資筆數 `T`。每筆測資給 `n` 與 `n` 個整數成績（0~100），輸出 `Case X: 平均 及格人數`（平均四捨五入至小數點後 1 位，及格標準為 `≥ 60`）。",
            starter_code:
`#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int t;
    cin >> t;
    for (int tc = 1; tc <= t; tc++) {
        // TODO: 計算平均（小數後 1 位）與 >= 60 的人數，記得變數初始化為 0！
    }
    return 0;
}
`,
            reference_code:
`#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int t;
    cin >> t;
    for (int tc = 1; tc <= t; tc++) {
        int n;
        cin >> n;
        double sum = 0;
        int pass = 0;
        for (int i = 0; i < n; i++) {
            int score;
            cin >> score;
            sum += score;
            if (score >= 60) pass++;
        }
        cout << "Case " << tc << ": "
             << fixed << setprecision(1) << (sum / n)
             << " " << pass << "\\n";
    }
    return 0;
}
`,
            testcases: [
              { input: "2\n3\n60 70 50\n4\n100 80 40 59\n", output: "Case 1: 60.0 2\nCase 2: 69.8 2\n" },
              { input: "1\n2\n0 0\n", output: "Case 1: 0.0 0\n" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "unit1",
    index: 1,
    title: "基礎理論與 C++ 競賽起手式",
    subtitle: "高速 I/O、複雜度直覺、<iomanip> 格式化、ASCII、負數安全取模與二維方向陣列",
    badge: "STAGE 1・入門基石",
    nodes: [
      {
        id: "u1_l1",
        type: "lesson",
        title: "1.1 高速 I/O 與四大輸入模式",
        subtitle: "告別 TLE 與讀取錯位的第一課",
        xp: 50,
        est_min: 6,
        steps: [
          {
            type: "concept",
            title: "C++ 萬用起手式與四大輸入模式",
            body:
              "UVa / CPE 測資常有數十萬筆輸入（例如 `f91` 多達 25 萬筆），若每行使用 `endl` 會強制 flush 緩衝區導致 **TLE（逾時）**。\n" +
              "開啟高速 I/O 並改用 `\"\\n\"`，搭配四大標準讀取模式，就能涵蓋全部 14 題！",
            code_example:
`ios::sync_with_stdio(false);
cin.tie(NULL);

// 模式 A：指定 T 筆  -> int t; cin >> t; while (t--) { ... }
// 模式 B：哨兵值結束 -> while (cin >> n && n != 0) { ... }
// 模式 C：讀到 EOF   -> while (cin >> w >> s) { ... }
// 模式 D：整行防空行 -> while (getline(cin, a) && getline(cin, b)) { ... }`,
            key_points: [
              "開啟 sync_with_stdio(false) 後切勿混用 cin/scanf 或 cout/printf。",
              "換行一律用 \"\\n\" 而非 endl。",
              "cin >> t 後若緊接 getline，務必先多呼叫一次 getline 吃掉殘留換行！"
            ]
          },
          {
            type: "quiz",
            prompt: "某題測資有 250,000 行輸出，以下哪一種寫法最不容易 TLE？",
            options: [
              "每行都寫 cout << ans << endl;",
              "開啟 ios::sync_with_stdio(false); cin.tie(NULL); 且每行用 \"\\n\"",
              "不開高速 I/O 但多加幾個變數快取",
              "在迴圈內每次都重新呼叫 cin.tie(NULL);"
            ],
            answer: 1,
            explanation: "endl 會強制 flush 緩衝區 25 萬次；關閉同步＋解除綁定＋使用 \"\\n\" 可快上數倍至十倍。"
          },
          {
            type: "fill_blank",
            prompt: "補齊讀到哨兵值 0 為止的高速 I/O 迴圈：",
            template: "ios::sync_with_stdio({{0}});\ncin.tie({{1}});\nint n;\nwhile (cin >> n && {{2}}) {\n    cout << n << {{3}};\n}",
            blanks: ["false", "NULL", "n != 0", "\"\\n\""],
            choices: ["false", "true", "NULL", "n != 0", "n == 0", "\"\\n\"", "endl"]
          },
          {
            type: "trace",
            prompt: "這段程式讀取輸入 `2\\nhello\\nworld\\n`，請問第一個 `getline(cin, s)` 讀到什麼？",
            code:
`int t;
cin >> t;
string s;
getline(cin, s);
cout << "[" << s << "]";`,
            options: [
              "[hello]",
              "[world]",
              "[]（空字串）",
              "[2]"
            ],
            answer: 2,
            explanation: "cin >> t 只讀走整數 2，把後面的換行字元 '\\n' 留在緩衝區！所以第一個 getline 會立刻讀到空字串。"
          },
          {
            type: "mini_code",
            title: "微實作：哨兵值總和器",
            prompt: "讀入多組整數直到遇見 `0` 為止，對每個非零整數輸出它的平方（每行一個，用 `\"\\n\"` 換行）。",
            starter_code:
`#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int x;
    // TODO: 讀到 0 結束，輸出 x * x
    return 0;
}
`,
            reference_code:
`#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int x;
    while (cin >> x && x != 0) {
        cout << x * x << "\\n";
    }
    return 0;
}
`,
            testcases: [
              { input: "3\n5\n-2\n0\n", output: "9\n25\n4\n" },
              { input: "0\n", output: "" },
              { input: "10\n100\n0\n", output: "100\n10000\n" }
            ]
          }
        ]
      },
      {
        id: "u1_b1",
        type: "boss",
        problem_id: "CPE26D1",
        title: "Boss：CPE26D1 Guard the Land",
        subtitle: "矩形交集 max/min 與兩集合排容",
        xp: 100,
        est_min: 10
      },
      {
        id: "u1_l2",
        type: "lesson",
        title: "1.2 格式化輸出與 PE 防坑鐵律",
        subtitle: "掌握 <iomanip> 與「測資之間」空行",
        xp: 50,
        est_min: 6,
        steps: [
          {
            type: "concept",
            title: "Presentation Error (PE) 兩大口訣與 <iomanip>",
            body:
              "許多同學演算法全對，卻因為多一個空白行或忘記切回十進位 `dec` 拿到 **PE / WA**。\n" +
              "牢記兩大口訣：**「測資之間空一行（放開頭）」**與**「行尾無多餘空白」**！",
            code_example:
`// 1. 測資之間空一行（最後一筆後絕不多印）
if (tc > 1) cout << "\\n";
cout << "Field #" << tc << ":\\n";

// 2. 固定小數點後兩位
cout << fixed << setprecision(2) << fare;

// 3. 兩位大寫 16 進位補零（注意 hex 是永久狀態，下一筆記得切回 dec！）
cout << "Case " << dec << tc << ":";
cout << uppercase << hex << setfill('0') << " " << setw(2) << val;`,
            key_points: [
              "hex 是永久旗標，印下一個十進位數字前務必加上 dec。",
              "setw(2) 只對「下一個輸出項」有效，迴圈內每次都要寫！",
              "行尾分隔符可用三元運算子：(i + 1 == n ? \"\\n\" : \" \")。"
            ]
          },
          {
            type: "quiz",
            prompt: "題目規定「blank line between two consecutive cases」，哪種寫法保證最後一筆後面不會多印空行？",
            options: [
              "在 while 迴圈結尾寫 cout << \"\\n\";",
              "在 while 迴圈開頭（確認讀到下一筆後）寫 if (tc > 1) cout << \"\\n\";",
              "在 main() 結束前寫 cout << \"\\n\";",
              "每一筆前後都各印一次 cout << \"\\n\";"
            ],
            answer: 1,
            explanation: "寫在確認讀到下一筆之後、印標題之前，就能精準只在相鄰兩筆之間插入空行。"
          },
          {
            type: "trace",
            prompt: "執行以下程式，當 `tc = 10` 時會印出什麼？",
            code:
`cout << hex << uppercase << setfill('0');
cout << setw(2) << 15 << "\\n";
int tc = 10;
cout << "Case " << tc << ":";`,
            options: [
              "0F 與 Case 10:",
              "0F 與 Case A:",
              "15 與 Case 10:",
              "0f 與 Case a:"
            ],
            answer: 1,
            explanation: "hex 與 uppercase 都是永久狀態！忘記寫 dec 會讓 10 被印成十六進位的 A，這是 UVa 11956 頭號大坑！"
          },
          {
            type: "fill_blank",
            prompt: "補齊陣列輸出且行尾無多餘空白的標準寫法：",
            template: "for (int i = 0; i < n; i++) {\n    cout << a[i] << ({{0}} ? {{1}} : {{2}});\n}",
            blanks: ["i + 1 == n", "\"\\n\"", "\" \""],
            choices: ["i + 1 == n", "i == n", "\"\\n\"", "\" \"", "\", \""]
          },
          {
            type: "mini_code",
            title: "微實作：十進位轉兩位大寫 16 進位",
            prompt: "讀入 T，接下來有 T 個 0~255 的整數，每筆輸出 `Case X: HH`（X 為十進位從 1 開始，HH 為兩位大寫 16 進位補 0）。",
            starter_code:
`#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int t;
    cin >> t;
    for (int tc = 1; tc <= t; tc++) {
        int val;
        cin >> val;
        // TODO: 注意印 tc 前切回 dec，印 val 用 uppercase hex 補零兩位
    }
    return 0;
}
`,
            reference_code:
`#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int t;
    cin >> t;
    for (int tc = 1; tc <= t; tc++) {
        int val;
        cin >> val;
        cout << "Case " << dec << tc << ": "
             << uppercase << hex << setfill('0') << setw(2) << val << "\\n";
    }
    return 0;
}
`,
            testcases: [
              { input: "3\n0\n10\n255\n", output: "Case 1: 00\nCase 2: 0A\nCase 3: FF\n" },
              { input: "11\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n31\n", output: "Case 1: 01\nCase 2: 02\nCase 3: 03\nCase 4: 04\nCase 5: 05\nCase 6: 06\nCase 7: 07\nCase 8: 08\nCase 9: 09\nCase 10: 0A\nCase 11: 1F\n" }
            ]
          }
        ]
      },
      {
        id: "u1_l3",
        type: "lesson",
        title: "1.3 方向陣列與安全負數取模",
        subtitle: "踩地雷與環狀記憶體的核心武器",
        xp: 60,
        est_min: 7,
        visualizer: "minesweeperGridViz",
        steps: [
          {
            type: "concept",
            title: "二維八方向偏移表 dr[8] / dc[8]",
            body: "點擊下方盤面任意格子，親自體驗 `dr[8]` 與 `dc[8]` 如何在一次迴圈內安全掃描八個鄰居並用短路求值保護邊界！",
            visualizer: "minesweeperGridViz",
            code_example:
`const int dr[8] = {-1, -1, -1, 0, 0, 1, 1, 1};
const int dc[8] = {-1,  0,  1,-1, 1,-1, 0, 1};

for (int d = 0; d < 8; d++) {
    int nr = r + dr[d];
    int nc = c + dc[d];
    if (nr >= 0 && nr < n && nc >= 0 && nc < m && grid[nr][nc] == '*') {
        mines++;
    }
}`,
            key_points: [
              "C++ 的 && 由左至右短路求值，越界時不會真的存取 grid[nr][nc]。",
              "環狀陣列減一防負數：(ptr + M - 1) % M 永遠保持非負。"
            ]
          },
          {
            type: "concept",
            title: "環狀陣列與負數安全取模互動模擬",
            body: "在 C++ 中 `(-1) % 100` 是 `-1` 而非 `99`！試著輸入 `<<-` 觀察 `(ptr + 99) % 100` 與 `(val + 255) % 256` 如何無分支環繞。",
            visualizer: "brainfuckTapeViz",
            key_points: [
              "往左一格：(ptr + 99) % 100",
              "數值減一：(mem[ptr] + 255) % 256",
              "0 減 1 立刻繞回 255 (0xFF)。"
            ]
          },
          {
            type: "quiz",
            prompt: "在 C++ 中，若 `int ptr = 0;`，執行 `(ptr - 1) % 100` 的結果為何？",
            options: ["99", "0", "-1", "1"],
            answer: 2,
            explanation: "C++ 的取餘運算保留被除數正負號，所以 (-1) % 100 == -1，會導致陣列負索引越界！必須寫 (ptr + 99) % 100。"
          },
          {
            type: "parsons",
            prompt: "排列出正確且「不會越界」的八方向地雷統計程式碼：",
            lines: [
              "for (int d = 0; d < 8; d++) {",
              "    int nr = r + dr[d];",
              "    int nc = c + dc[d];",
              "    if (nr >= 0 && nr < n && nc >= 0 && nc < m && grid[nr][nc] == '*')",
              "        mines++;",
              "}"
            ]
          },
          {
            type: "mini_code",
            title: "微實作：環狀指標與值計算",
            prompt: "給定長度 10 的環狀陣列（初始全 0，指標從 0 開始）與一串含 `>`、`<`、`+`、`-` 的指令（無空白），輸出最後的 `ptr` 與 `mem[ptr]`（模 256）。",
            starter_code:
`#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    int mem[10] = {0};
    int ptr = 0;
    // TODO: 處理 >, <, +, -，注意負數安全取模
    cout << ptr << " " << mem[ptr] << "\\n";
    return 0;
}
`,
            reference_code:
`#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    int mem[10] = {0};
    int ptr = 0;
    for (char c : s) {
        if (c == '>') ptr = (ptr + 1) % 10;
        else if (c == '<') ptr = (ptr + 9) % 10;
        else if (c == '+') mem[ptr] = (mem[ptr] + 1) % 256;
        else if (c == '-') mem[ptr] = (mem[ptr] + 255) % 256;
    }
    cout << ptr << " " << mem[ptr] << "\\n";
    return 0;
}
`,
            testcases: [
              { input: "<-", output: "9 255\n" },
              { input: ">>+++<--", output: "1 254\n" },
              { input: ">>>>>>>>>>+++++", output: "0 5\n" }
            ]
          }
        ]
      },
      {
        id: "u1_b2",
        type: "boss",
        problem_id: "CPE26D2",
        title: "Boss：CPE26D2 Minesweeper",
        subtitle: "二維盤面八方向掃描與測資間空行",
        xp: 110,
        est_min: 12
      },
      {
        id: "u1_b3",
        type: "boss",
        problem_id: "CPE26D3",
        title: "Boss：CPE26D3 Brainfuck",
        subtitle: "環狀陣列安全取模與 16 進位傾印",
        xp: 110,
        est_min: 12
      }
    ]
  },

  {
    id: "unit2",
    index: 2,
    title: "字串處理、遞迴記憶化與 STL 函式庫",
    subtitle: "getline 防空行、計數排序、巢狀遞迴 memo[] 與 std::queue 佇列模擬",
    badge: "STAGE 1・STL 入門",
    nodes: [
      {
        id: "u2_l1",
        type: "lesson",
        title: "2.1 getline 防空行與計數統計",
        subtitle: "O(|A| + |B|) 秒殺共同字母交集",
        xp: 60,
        est_min: 6,
        steps: [
          {
            type: "concept",
            title: "為什麼不用 sort() 而用計數陣列 cnt[26]？",
            body:
              "題目問「共同字母構成的最長、字典序最小字串」。\n" +
              "利用 ASCII 連續特性，把 `'a'..'z'` 映射到 `0..25` 索引，只需統計 `cntA[c]` 與 `cntB[c]`，再從 `'a'` 到 `'z'` 各印 `min(cntA[c], cntB[c])` 次即可！",
            code_example:
`string a, b;
while (getline(cin, a) && getline(cin, b)) {
    int cntA[26] = {0}, cntB[26] = {0};
    for (char ch : a) if (ch >= 'a' && ch <= 'z') cntA[ch - 'a']++;
    for (char ch : b) if (ch >= 'a' && ch <= 'z') cntB[ch - 'a']++;
    for (int c = 0; c < 26; c++) {
        for (int k = 0; k < min(cntA[c], cntB[c]); k++)
            cout << (char)('a' + c);
    }
    cout << "\\n";
}`,
            key_points: [
              "遇到可能含空白行的測資，禁用 cin >> s，一律使用 getline(cin, s)。",
              "輸出記得 (char)('a' + c) 強制轉型，否則會印出整數 ASCII 碼（97, 98...）！"
            ]
          },
          {
            type: "quiz",
            prompt: "執行 `cout << ('a' + 2);` 會輸出什麼？",
            options: ["c", "99", "a2", "編譯錯誤"],
            answer: 1,
            explanation: "'a' + 2 會自動整數提升為 int（97 + 2 = 99）！必須寫 (char)('a' + 2) 才會印出字元 c。"
          },
          {
            type: "fill_blank",
            prompt: "補齊字元頻率統計並安全過濾 `\\r` 的寫法：",
            template: "if (s[i] >= 'a' && s[i] <= 'z') {\n    cnt[{{0}}]++;\n}\ncout << {{1}}('a' + c);",
            blanks: ["s[i] - 'a'", "(char)"],
            choices: ["s[i] - 'a'", "s[i] - 'A'", "(char)", "(int)", "s[i]"]
          },
          {
            type: "trace",
            prompt: "輸入 `a = \"walking\"`, `b = \"down\"`，依 `'a'..'z'` 順序輸出的共同字母字串為何？",
            options: ["wn", "nw", "dnw", "no"],
            answer: 1,
            explanation: "共同字母只有 'w' 與 'n'；依字典序 'n' < 'w'，因此輸出 \"nw\"。"
          },
          {
            type: "mini_code",
            title: "微實作：統計出現最多次的小寫字母",
            prompt: "讀入一整行字串（可能含空白），輸出出現次數最多的小寫字母（平手時輸出字典序較小者）。",
            starter_code:
`#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    int cnt[26] = {0};
    // TODO: 統計小寫字母頻率並找出最大頻率字母
    return 0;
}
`,
            reference_code:
`#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    int cnt[26] = {0};
    for (char ch : s) {
        if (ch >= 'a' && ch <= 'z') cnt[ch - 'a']++;
    }
    int best = 0;
    for (int i = 1; i < 26; i++) {
        if (cnt[i] > cnt[best]) best = i;
    }
    cout << (char)('a' + best) << "\\n";
    return 0;
}
`,
            testcases: [
              { input: "hello world\n", output: "l\n" },
              { input: "ccbbaa\n", output: "a\n" },
              { input: "a z z a z\n", output: "z\n" }
            ]
          }
        ]
      },
      {
        id: "u2_b1",
        type: "boss",
        problem_id: "CPE26F2",
        title: "Boss：CPE26F2 Common Permutation",
        subtitle: "getline 防空行與字母頻率交集",
        xp: 110,
        est_min: 10
      },
      {
        id: "u2_l2",
        type: "lesson",
        title: "2.2 遞迴與記憶化 Memoization",
        subtitle: "把指數級重複展開壓成 O(1) 查表",
        xp: 60,
        est_min: 6,
        visualizer: "f91RecursionViz",
        steps: [
          {
            type: "concept",
            title: "McCarthy f91 巢狀遞迴與記憶化視覺化",
            body: "試著輸入 `99` 或 `91` 點擊播放，比較「有 `memo[105]`」與「暴力遞迴」的呼叫次數差異，並理解為什麼所有 `N ≤ 100` 都會收斂在 `91`！",
            visualizer: "f91RecursionViz",
            code_example:
`int memo[105];
int f91(int n) {
    if (n >= 101) return n - 10;
    if (memo[n] != 0) return memo[n];
    return memo[n] = f91(f91(n + 11));
}`,
            key_points: [
              "遞迴一定要有明確的終止條件（Base Case）。",
              "全域陣列自動初始化為 0，適合作為記憶化快取表。"
            ]
          },
          {
            type: "quiz",
            prompt: "以下哪一個值是 `f91(100)` 的正確結果？",
            options: ["90", "91", "100", "101"],
            answer: 1,
            explanation: "f91(100) = f91(f91(111)) = f91(101) = 101 - 10 = 91！"
          },
          {
            type: "fill_blank",
            prompt: "補齊記憶化遞迴函式：",
            template: "int f91(int n) {\n    if ({{0}}) return {{1}};\n    if (memo[n] != 0) return {{2}};\n    return memo[n] = {{3}};\n}",
            blanks: ["n >= 101", "n - 10", "memo[n]", "f91(f91(n + 11))"],
            choices: ["n >= 101", "n > 101", "n - 10", "91", "memo[n]", "f91(f91(n + 11))", "f91(n + 11)"]
          },
          {
            type: "mini_code",
            title: "微實作：記憶化費氏數列 mod 1000000007",
            prompt: "讀入 n (0 ≤ n ≤ 50)，用記憶化遞迴計算 F(n) mod 1000000007（F(0)=0, F(1)=1）。",
            starter_code:
`#include <iostream>
using namespace std;

const long long MOD = 1000000007LL;
long long memo[55];

long long fib(int n) {
    // TODO: 記憶化遞迴
    return 0;
}

int main() {
    int n;
    cin >> n;
    cout << fib(n) << "\\n";
    return 0;
}
`,
            reference_code:
`#include <iostream>
using namespace std;

const long long MOD = 1000000007LL;
long long memo[55];

long long fib(int n) {
    if (n <= 1) return n;
    if (memo[n] != 0) return memo[n];
    return memo[n] = (fib(n - 1) + fib(n - 2)) % MOD;
}

int main() {
    int n;
    cin >> n;
    cout << fib(n) << "\\n";
    return 0;
}
`,
            testcases: [
              { input: "0\n", output: "0\n" },
              { input: "10\n", output: "55\n" },
              { input: "45\n", output: "134903163\n" }
            ]
          }
        ]
      },
      {
        id: "u2_b2",
        type: "boss",
        problem_id: "CPE26F1",
        title: "Boss：CPE26F1 f91",
        subtitle: "巢狀遞迴記憶化與高速 I/O",
        xp: 100,
        est_min: 8
      },
      {
        id: "u2_l3",
        type: "lesson",
        title: "2.3 STL 佇列 std::queue 與容器總覽",
        subtitle: "先進先出 FIFO 與 O(1) 模擬丟撲克牌",
        xp: 60,
        est_min: 6,
        visualizer: "queueCardsViz",
        steps: [
          {
            type: "concept",
            title: "std::queue 丟撲克牌互動模擬",
            body: "試著設定 `N = 7` 或特例 **`N = 1`** 逐步播放！觀察為什麼 `first` 旗標能完美避開 `Discarded cards: ` 後的多餘空白。",
            visualizer: "queueCardsViz",
            code_example:
`cout << "Discarded cards:";
bool first = true;
while (q.size() >= 2) {
    cout << (first ? " " : ", ") << q.front();
    first = false;
    q.pop();
    q.push(q.front());
    q.pop();
}
cout << "\\nRemaining card: " << q.front() << "\\n";`,
            key_points: [
              "C++ queue::pop() 回傳 void，必須先呼叫 q.front() 取值再 pop()。",
              "N = 1 時迴圈不會執行，\"Discarded cards:\" 後面絕不可有空白！"
            ]
          },
          {
            type: "quiz",
            prompt: "以下哪行 C++ 程式碼會導致編譯錯誤？",
            options: [
              "int x = q.front(); q.pop();",
              "int x = q.pop();",
              "q.push(q.front()); q.pop();",
              "if (q.size() >= 2) { ... }"
            ],
            answer: 1,
            explanation: "STL queue 的 pop() 回傳型別是 void，不能指定給 int x！"
          },
          {
            type: "parsons",
            prompt: "排列出丟牌並將下一張牌移到底部的正確步驟：",
            lines: [
              "cout << (first ? \" \" : \", \") << q.front();",
              "first = false;",
              "q.pop();",
              "q.push(q.front());",
              "q.pop();"
            ]
          },
          {
            type: "mini_code",
            title: "微實作：佇列模擬最後倖存者",
            prompt: "輸入 N (1 ≤ N ≤ 50)，重複「丟掉頂牌、把下一張移到底部」，只輸出最後剩下的那一張牌編號。",
            starter_code:
`#include <iostream>
#include <queue>
using namespace std;

int main() {
    int n;
    cin >> n;
    queue<int> q;
    for (int i = 1; i <= n; i++) q.push(i);
    // TODO: 模擬到剩 1 張並輸出
    return 0;
}
`,
            reference_code:
`#include <iostream>
#include <queue>
using namespace std;

int main() {
    int n;
    cin >> n;
    queue<int> q;
    for (int i = 1; i <= n; i++) q.push(i);
    while (q.size() >= 2) {
        q.pop();
        q.push(q.front());
        q.pop();
    }
    cout << q.front() << "\\n";
    return 0;
}
`,
            testcases: [
              { input: "1\n", output: "1\n" },
              { input: "7\n", output: "6\n" },
              { input: "10\n", output: "4\n" }
            ]
          }
        ]
      },
      {
        id: "u2_b3",
        type: "boss",
        problem_id: "CPE26F3",
        title: "Boss：CPE26F3 Throwing cards away I",
        subtitle: "std::queue FIFO 模擬與 N=1 格式陷阱",
        xp: 110,
        est_min: 10
      }
    ]
  },

  {
    id: "unit3",
    index: 3,
    title: "窮舉假設檢定與 struct 封裝",
    subtitle: "用程式的暴力驗證取代容易漏判的人腦分類討論",
    badge: "STAGE 2・思維轉折",
    nodes: [
      {
        id: "u3_l1",
        type: "lesson",
        title: "3.1 假設檢定法 vs 集合消去法",
        subtitle: "200 種假設 1 毫秒驗完零漏判",
        xp: 65,
        est_min: 7,
        steps: [
          {
            type: "concept",
            title: "先算複雜度，再決定要不要聰明過頭！",
            body:
              "在 UVa 00665（False coin）中，許多人嘗試手寫各種規則判斷 `<`、`>`、`=` 交集，卻常在**方向矛盾**或**全為 `=` 只剩一顆未秤過**時漏判。\n" +
              "看清楚資料規模：`N ≤ 100`，總共只有 `N × 2 = 200` 種「(假幣編號, 較輕/較重)」假設！直接全部代入重算不到 20 萬次運算，乾淨又 100% 正確！",
            code_example:
`struct Weighing {
    vector<int> leftPan, rightPan;
    char op;
};

vector<int> candidates;
for (int c = 1; c <= n; c++) {
    // 重要！用 || 以「硬幣」為單位，而非把 -1 與 +1 算成兩個候選！
    if (checkHypothesis(c, -1, logs) || checkHypothesis(c, +1, logs)) {
        candidates.push_back(c);
    }
}`,
            key_points: [
              "struct 能把相關資料（左盤、右盤、結果符號）打包在一起，讓驗證函式極易閱讀。",
              "若所有秤重皆 '=' 且只剩硬幣 3 未上天平，(3,-1) 與 (3,+1) 都合法；用 || 才不會誤計成 2 個解！"
            ]
          },
          {
            type: "quiz",
            prompt: "當所有天平紀錄都是 `=`，且 N=3 中只有硬幣 3 沒秤過時，若我們寫成兩個獨立 `if` 分別 `candidates.push_back(c)` 會發生什麼事？",
            options: [
              "正確輸出 3",
              "candidates 會變成 {3, 3}（size=2），誤判為無法確定而輸出 0",
              "發生陣列越界 RE",
              "程式進入無窮迴圈 TLE"
            ],
            answer: 1,
            explanation: "因為 (3, -1) 與 (3, +1) 都會通過驗證！必須用 `||` 合併，每枚硬幣最多只加入一次。"
          },
          {
            type: "fill_blank",
            prompt: "補齊單次假設檢定的核心判斷：",
            template: "char expected = '=';\nif (leftSum < rightSum) expected = {{0}};\nelse if (leftSum > rightSum) expected = {{1}};\nif (expected != logs[i].op) return {{2}};",
            blanks: ["'<'", "'>'", "false"],
            choices: ["'<'", "'>'", "'='", "false", "true"]
          },
          {
            type: "mini_code",
            title: "微實作：單枚硬幣輕重檢驗",
            prompt: "有 3 枚硬幣（編號 1, 2, 3），讀入 1 筆秤重 `a b op`（左盤 a、右盤 b、op 為 `<` `>` `=`），依序輸出所有「可能是假幣（輕或重皆可）」的編號（空白分隔）。",
            starter_code:
`#include <iostream>
using namespace std;

int main() {
    int a, b;
    char op;
    cin >> a >> b >> op;
    // TODO: 窮舉 c = 1..3，檢查 delta = -1 或 +1 是否符合 op
    return 0;
}
`,
            reference_code:
`#include <iostream>
using namespace std;

bool ok(int c, int delta, int a, int b, char op) {
    int l = (a == c ? delta : 0);
    int r = (b == c ? delta : 0);
    char exp = (l < r ? '<' : (l > r ? '>' : '='));
    return exp == op;
}

int main() {
    int a, b;
    char op;
    cin >> a >> b >> op;
    bool first = true;
    for (int c = 1; c <= 3; c++) {
        if (ok(c, -1, a, b, op) || ok(c, 1, a, b, op)) {
            if (!first) cout << " ";
            cout << c;
            first = false;
        }
    }
    cout << "\\n";
    return 0;
}
`,
            testcases: [
              { input: "1 2 =\n", output: "3\n" },
              { input: "1 2 <\n", output: "1 2\n" },
              { input: "2 3 >\n", output: "2 3\n" }
            ]
          }
        ]
      },
      {
        id: "u3_b1",
        type: "boss",
        problem_id: "CPE26D4",
        title: "Boss：CPE26D4 False coin",
        subtitle: "窮舉假設檢定法與 struct 封裝",
        xp: 120,
        est_min: 12
      }
    ]
  },

  {
    id: "unit4",
    index: 4,
    title: "貪婪演算法與二分搜尋",
    subtitle: "Best-Fit + lower_bound (LIS / Dilworth) 與雙指標對稱字典序決策",
    badge: "STAGE 2・貪婪核心",
    nodes: [
      {
        id: "u4_l1",
        type: "lesson",
        title: "4.1 Best-Fit 貪婪與 lower_bound / LIS",
        subtitle: "Patience Sorting 與 Dilworth 定理",
        xp: 75,
        est_min: 8,
        visualizer: "containersLisViz",
        steps: [
          {
            type: "concept",
            title: "貨櫃堆疊互動模擬（lower_bound vs upper_bound）",
            body: "試著輸入 `ACMICPC` 或 `CCCCBBBBAAAA` 點擊播放！觀察 `tops` 陣列如何永遠維持遞增，並用 `lower_bound` 找到第一個 `>= c` 的位置。",
            visualizer: "containersLisViz",
            code_example:
`vector<char> tops;
for (char c : s) {
    auto it = lower_bound(tops.begin(), tops.end(), c);
    if (it == tops.end()) tops.push_back(c);
    else *it = c;
}`,
            key_points: [
              "lower_bound 找第一個 >= target；upper_bound 找第一個 > target。",
              "相同字母可以疊在一起，所以必須用 lower_bound！"
            ]
          },
          {
            type: "quiz",
            prompt: "字串 `\"CCCCBBBBAAAA\"` 若不小心把 `lower_bound` 寫成 `upper_bound`，會算出幾個堆疊？",
            options: ["1", "3", "4", "12"],
            answer: 2,
            explanation: "四個連續 'C' 在 upper_bound 下會找不到 > 'C' 的頂端，被迫開出 4 個堆疊！正確答案是 1。"
          },
          {
            type: "fill_blank",
            prompt: "補齊 O(N log N) 維護最小堆疊頂端的程式碼：",
            template: "auto it = {{0}}(tops.begin(), tops.end(), c);\nif (it == tops.end()) {{1}};\nelse {{2}} = c;",
            blanks: ["lower_bound", "tops.push_back(c)", "*it"],
            choices: ["lower_bound", "upper_bound", "tops.push_back(c)", "tops.pop_back()", "*it", "it"]
          },
          {
            type: "mini_code",
            title: "微實作：最長嚴格遞增子序列 (LIS) 長度",
            prompt: "讀入 n 與 n 個整數，利用 `vector<int> tails` 與 `lower_bound` 計算 LIS 長度（O(N log N)）。",
            starter_code:
`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> tails;
    // TODO: 讀入 n 個整數並用 lower_bound 維護 tails
    cout << tails.size() << "\\n";
    return 0;
}
`,
            reference_code:
`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> tails;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    cout << tails.size() << "\\n";
    return 0;
}
`,
            testcases: [
              { input: "7\n3 1 5 2 6 4 9\n", output: "4\n" },
              { input: "5\n5 5 5 5 5\n", output: "1\n" },
              { input: "5\n5 4 3 2 1\n", output: "1\n" }
            ]
          }
        ]
      },
      {
        id: "u4_b1",
        type: "boss",
        problem_id: "CPE26D5",
        title: "Boss：CPE26D5 Containers",
        subtitle: "貪婪最小頂端覆蓋與 lower_bound",
        xp: 120,
        est_min: 10
      },
      {
        id: "u4_l2",
        type: "lesson",
        title: "4.2 排序不等式與雙指標對稱貪婪",
        subtitle: "徹底征服字典序平手決策魔王題",
        xp: 85,
        est_min: 9,
        visualizer: "pigeonholesSymViz",
        steps: [
          {
            type: "concept",
            title: "對稱槽位 (l, r) 等距互換視覺化",
            body: "觀察範例 4 (`N = 10`)：為什麼最外層 `(l=0, r=9)` 放的是 `E(8)` 在左、`G(9)` 在右？因為距離中心相等，互換不影響受力，而 `'E' < 'G'` 字典序更小！",
            visualizer: "pigeonholesSymViz",
            key_points: [
              "情況 A (|S1| ≥ 2)：左端放 S1.front()，右端放 S1.back()（保留小字母給內層）。",
              "情況 B (|S1| == 1)：比較 S2.front() 與 u：若 S2.front() < u，把 S2.front() 放左、u 放右；否則 u 放左、S2.back() 放右！"
            ]
          },
          {
            type: "quiz",
            prompt: "假設最外層對稱槽位 (l, r) 中，剩餘最大權重集合只有 `S1 = {G(9)}`，次大權重集合有 `S2 = {E(8), H(8)}`，請問左端 l 與右端 r 應該放誰？",
            options: [
              "左 G(9)、右 E(8)",
              "左 G(9)、右 H(8)",
              "左 E(8)、右 G(9)",
              "左 H(8)、右 G(9)"
            ],
            answer: 2,
            explanation: "S2.front() 為 'E' < 'G'！把 E(8) 放左端、G(9) 放右端不影響力矩，且字典序更小。"
          },
          {
            type: "fill_blank",
            prompt: "補齊情況 A（最大權重至少有 2 個字母）的雙指標配置：",
            template: "if (s1.size() >= 2) {\n    int u = s1.{{0}};\n    int v = s1.{{1}};\n    ans[l] = u;\n    ans[r] = v;\n}",
            blanks: ["front()", "back()"],
            choices: ["front()", "back()", "size()", "begin()"]
          },
          {
            type: "mini_code",
            title: "微實作：字元流雜訊過濾器",
            prompt: "讀入整數 N（1 ≤ N ≤ 26），接著逐字元讀取直到 `'#'`，忽略所有換行與超出 `'A' .. 'A'+N-1` 的雜訊字元，輸出前 N 個大寫字母各自出現的次數（單一空白分隔）。",
            starter_code:
`#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> cnt(n, 0);
    // TODO: while (cin >> ch && ch != '#') 並過濾雜訊字元
    return 0;
}
`,
            reference_code:
`#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> cnt(n, 0);
    char ch;
    while (cin >> ch && ch != '#') {
        if (ch >= 'A' && ch < 'A' + n) {
            cnt[ch - 'A']++;
        }
    }
    for (int i = 0; i < n; i++) {
        cout << cnt[i] << (i + 1 == n ? "\\n" : " ");
    }
    return 0;
}
`,
            testcases: [
              { input: "5\nABZ\nVCDAA#\n", output: "3 1 1 1 0\n" },
              { input: "3\nXXXYYY#\n", output: "0 0 0\n" },
              { input: "4\nDCBADCB#\n", output: "1 2 2 2\n" }
            ]
          }
        ]
      },
      {
        id: "u4_b2",
        type: "boss",
        problem_id: "CPE26F4",
        title: "Boss：CPE26F4 Pigeonholes",
        subtitle: "排序不等式、雙指標對稱與字典序平手",
        xp: 160,
        est_min: 18
      }
    ]
  },

  {
    id: "unit5",
    index: 5,
    title: "折半枚舉 Meet-in-the-Middle",
    subtitle: "巧妙移項把 O(N⁴) 降維打擊成 O(N² log N)",
    badge: "STAGE 2・降維搜尋",
    nodes: [
      {
        id: "u5_l1",
        type: "lesson",
        title: "5.1 移項降維 a + b = d - c",
        subtitle: "自訂 struct 排序與四索引互斥檢查",
        xp: 80,
        est_min: 8,
        visualizer: "sumsetsMitmViz",
        steps: [
          {
            type: "concept",
            title: "折半枚舉 Meet-in-the-Middle 互動演示",
            body: "直接四重迴圈枚舉 `a + b + c = d` 在 `N = 1000` 時高達 `10^12` 次必逾時！移項為 **`a + b = d - c`**，預建左半邊並排序，右半邊直接 `lower_bound` 二分搜尋！",
            visualizer: "sumsetsMitmViz",
            code_example:
`struct PairSum {
    long long sum;
    int i, j;
    bool operator<(const PairSum& o) const {
        return sum < o.sum;
    }
};
// 注意：一定要檢查四個索引兩兩相異！
if (it->i != d && it->i != c && it->j != d && it->j != c) { ... }`,
            key_points: [
              "整數相加減範圍可能超過 32 位元 int，請一律用 long long。",
              "若集合含 0，d - 0 = d 可能撞到 (d, 0)，必須檢查四索引互不相等。",
              "因所有元素皆相異，相同和的數對索引必不重疊，內層 while 最多走 3 步！"
            ]
          },
          {
            type: "quiz",
            prompt: "當集合元素為 `{-2, 0, 2, 5}`，如果枚舉 `d = 5, c = 0`（值為 0），搜到 `sum = 5` 時為何仍需檢查 `i != d && i != c && j != d && j != c`？",
            options: [
              "避免記憶體洩漏",
              "避免搜到 (5 + 0) 重複使用 d 或 c 本身",
              "讓排序速度更快",
              "防止浮點數誤差"
            ],
            answer: 1,
            explanation: "雖然 5 + 0 = 5 - 0，但索引重複了 d 與 c，違反四數相異的條件！"
          },
          {
            type: "fill_blank",
            prompt: "補齊 `PairSum` 結構體的比較運算子與四索引互斥判斷：",
            template: "bool operator<(const PairSum& o) const {\n    return {{0}};\n}\nif (it->i != d && it->i != c && {{1}}) { found = true; }",
            blanks: ["sum < o.sum", "it->j != d && it->j != c"],
            choices: ["sum < o.sum", "sum > o.sum", "it->j != d && it->j != c", "it->i != it->j"]
          },
          {
            type: "mini_code",
            title: "微實作：折半計數（兩陣列和為目標值）",
            prompt: "讀入 n 與目標 target，接著讀入排序好的整數陣列 a[0..n-1]，用 `lower_bound` 判斷是否存在相異索引 `i < j` 使得 `a[i] + a[j] == target`（輸出 `YES` 或 `NO`）。",
            starter_code:
`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    long long target;
    cin >> n >> target;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // TODO: 用 lower_bound 搜尋 target - a[i]
    return 0;
}
`,
            reference_code:
`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    long long target;
    cin >> n >> target;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    bool ok = false;
    for (int i = 0; i < n && !ok; i++) {
        long long need = target - a[i];
        auto it = lower_bound(a.begin() + i + 1, a.end(), need);
        if (it != a.end() && *it == need) ok = true;
    }
    cout << (ok ? "YES\\n" : "NO\\n");
    return 0;
}
`,
            testcases: [
              { input: "5 9\n1 2 4 6 7\n", output: "YES\n" },
              { input: "4 10\n1 2 3 5\n", output: "NO\n" },
              { input: "4 2000000000\n-1000000000 0 1000000000 1000000000\n", output: "YES\n" }
            ]
          }
        ]
      },
      {
        id: "u5_b1",
        type: "boss",
        problem_id: "CPE26F5",
        title: "Boss：CPE26F5 Sumsets",
        subtitle: "折半枚舉 a+b=d-c 與 lower_bound",
        xp: 140,
        est_min: 14
      }
    ]
  },

  {
    id: "unit6",
    index: 6,
    title: "Dijkstra 圖論最短路徑",
    subtitle: "map 字串編號、點權吸收進邊權、priority_queue 最小堆積與路徑回溯",
    badge: "STAGE 2・圖論演算法",
    nodes: [
      {
        id: "u6_l1",
        type: "lesson",
        title: "6.1 map 字串映射與點權轉邊權",
        subtitle: "讓 Dijkstra 同時處理過站費與道路油錢",
        xp: 75,
        est_min: 7,
        steps: [
          {
            type: "concept",
            title: "站名轉編號 & 把點權吸收進邊權",
            body:
              "題目給的車站名稱是字串（如 `\"mirpur12\"`），而且每個車站有過站費。建模兩步驟：\n" +
              "1. 用 `map<string, int> idOf` 將站名轉成 `0 ~ N-1`，並用 `nameOf[i]` 反查。\n" +
              "2. **點權轉邊權**：起點初始化 `dist[src] = fee[src]`；往 `v` 的有向邊權重設為 `2 * d + fee[v]`！",
            code_example:
`adj[u].push_back(Edge{v, dist * 2 + stationFee[v]});
adj[v].push_back(Edge{u, dist * 2 + stationFee[u]});
// 起點也要繳站費！
dist[src] = stationFee[src];`,
            key_points: [
              "雖然道路雙向，但 u->v 與 v->u 抵達站的站費不同，所以兩方向有向邊權重不同！",
              "所有邊權皆非負整數，保證適用 Dijkstra 演算法。"
            ]
          },
          {
            type: "quiz",
            prompt: "假設 A 站費 5 元、B 站費 8 元、A 與 B 相距 12 公里（每公里油錢 2 元），從 A 開往 B 的有向邊權重應設為多少？",
            options: ["12", "24", "32", "37"],
            answer: 2,
            explanation: "A->B 邊權 = 12 * 2 + fee[B] = 24 + 8 = 32；起點站費 5 元已放在 dist[src] 初值中，總成本才是 5 + 32 = 37！"
          },
          {
            type: "fill_blank",
            prompt: "補齊雙向道路拆為兩條有向邊（吸收抵達站過站費）的寫法：",
            template: "adj[u].push_back(Edge{v, {{0}} + {{1}}});\nadj[v].push_back(Edge{u, {{0}} + {{2}}});",
            blanks: ["dist * 2", "stationFee[v]", "stationFee[u]"],
            choices: ["dist * 2", "dist", "stationFee[v]", "stationFee[u]"]
          },
          {
            type: "mini_code",
            title: "微實作：map 字串站名編號映射",
            prompt: "讀入 N 與 N 個站名，再讀入查詢站名 S，輸出 S 對應的 0-based 編號。",
            starter_code:
`#include <iostream>
#include <string>
#include <map>
using namespace std;

int main() {
    int n;
    cin >> n;
    map<string, int> idOf;
    // TODO: 讀入 N 個站名存入 idOf，再查詢輸出
    return 0;
}
`,
            reference_code:
`#include <iostream>
#include <string>
#include <map>
using namespace std;

int main() {
    int n;
    cin >> n;
    map<string, int> idOf;
    for (int i = 0; i < n; i++) {
        string name;
        cin >> name;
        idOf[name] = i;
    }
    string q;
    cin >> q;
    cout << idOf[q] << "\\n";
    return 0;
}
`,
            testcases: [
              { input: "3\nmirpur12\nfarmgate\ngulistan\nfarmgate\n", output: "1\n" },
              { input: "4\na\nb\nc\nd\nd\n", output: "3\n" }
            ]
          }
        ]
      },
      {
        id: "u6_l2",
        type: "lesson",
        title: "6.2 priority_queue 最小堆積與路徑回溯",
        subtitle: "親自操作 Dijkstra 鬆弛與 parent[] 倒推",
        xp: 85,
        est_min: 9,
        visualizer: "dijkstraGraphViz",
        steps: [
          {
            type: "concept",
            title: "Dijkstra 最小堆積與路徑回溯互動圖解",
            body: "點擊播放或單步執行，觀察 `priority_queue` 每次彈出最小成本節點、更新 `dist[]` 並記錄 `parent[]`，最後倒推 `reverse` 出完整路線！",
            visualizer: "dijkstraGraphViz",
            code_example:
`using PII = pair<int, int>; // (累積成本, 節點編號)
priority_queue<PII, vector<PII>, greater<PII>> pq;
dist[src] = stationFee[src];
pq.push({dist[src], src});

while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d > dist[u]) continue; // 過期資料直接跳過
    for (auto& e : adj[u]) {
        if (dist[u] + e.cost < dist[e.to]) {
            dist[e.to] = dist[u] + e.cost;
            parent[e.to] = u;
            pq.push({dist[e.to], e.to});
        }
    }
}`,
            key_points: [
              "C++ priority_queue 預設是最大堆；最小堆要加 vector<PII>, greater<PII>！",
              "if (d > dist[u]) continue; 用來忽略舊的過期狀態。"
            ]
          },
          {
            type: "quiz",
            prompt: "以下哪一個宣告在 C++ 中代表「最小堆積（每次 top 都是最小值）」？",
            options: [
              "priority_queue<pair<int,int>> pq;",
              "priority_queue<pair<int,int>, vector<pair<int,int>>, less<pair<int,int>>> pq;",
              "priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> pq;",
              "queue<pair<int,int>> pq;"
            ],
            answer: 2,
            explanation: "STL priority_queue 預設 comparator 是 less（最大堆）；改傳 greater<> 才是最小堆。"
          },
          {
            type: "parsons",
            prompt: "排列出 Dijkstra 鬆弛並更新前驅節點的正確順序：",
            lines: [
              "if (d > dist[u]) continue;",
              "for (size_t i = 0; i < adj[u].size(); i++) {",
              "    int v = adj[u][i].to, w = adj[u][i].cost;",
              "    if (dist[u] + w < dist[v]) {",
              "        dist[v] = dist[u] + w;",
              "        parent[v] = u;",
              "        pq.push(make_pair(dist[v], v));",
              "    }",
              "}"
            ]
          },
          {
            type: "mini_code",
            title: "微實作：簡易 Dijkstra 最短距離",
            prompt: "讀入節點數 N (0..N-1)、邊數 M，接著 M 條無向邊 `u v w`，輸出從 `0` 到 `N-1` 的最短距離。",
            starter_code:
`#include <iostream>
#include <vector>
#include <queue>
using namespace std;

const int INF = 1000000000;

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<pair<int,int>>> adj(n);
    for (int i = 0; i < m; i++) {
        int u, v, w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
        adj[v].push_back({u, w});
    }
    // TODO: 跑 Dijkstra 並輸出 dist[n - 1]
    return 0;
}
`,
            reference_code:
`#include <iostream>
#include <vector>
#include <queue>
using namespace std;

const int INF = 1000000000;

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<pair<int,int>>> adj(n);
    for (int i = 0; i < m; i++) {
        int u, v, w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
        adj[v].push_back({u, w});
    }
    using PII = pair<int, int>;
    priority_queue<PII, vector<PII>, greater<PII>> pq;
    vector<int> dist(n, INF);
    dist[0] = 0;
    pq.push({0, 0});
    while (!pq.empty()) {
        int d = pq.top().first;
        int u = pq.top().second;
        pq.pop();
        if (d > dist[u]) continue;
        for (auto& e : adj[u]) {
            if (dist[u] + e.second < dist[e.first]) {
                dist[e.first] = dist[u] + e.second;
                pq.push({dist[e.first], e.first});
            }
        }
    }
    cout << dist[n - 1] << "\\n";
    return 0;
}
`,
            testcases: [
              { input: "4 4\n0 1 5\n1 3 10\n0 2 3\n2 3 2\n", output: "5\n" },
              { input: "3 3\n0 2 100\n0 1 10\n1 2 5\n", output: "15\n" }
            ]
          }
        ]
      },
      {
        id: "u6_b1",
        type: "boss",
        problem_id: "CPE26F6",
        title: "Boss：CPE26F6 Cheapest way",
        subtitle: "點權轉邊權 Dijkstra 與票價計算",
        xp: 150,
        est_min: 16
      }
    ]
  },

  {
    id: "unit7",
    index: 7,
    title: "四元樹分治法 Quadtrees",
    subtitle: "前序字串遞迴解析、關鍵傳參考 int& idx 與 32×32 畫布聯集",
    badge: "STAGE 2・分治技巧",
    nodes: [
      {
        id: "u7_l1",
        type: "lesson",
        title: "7.1 傳參考 int& idx 與畫布疊塗",
        subtitle: "15 行遞迴免建指標樹、零記憶體洩漏",
        xp: 75,
        est_min: 8,
        visualizer: "quadtreeCanvasViz",
        steps: [
          {
            type: "concept",
            title: "四元樹前序編碼與 32×32 畫布疊塗視覺化",
            body: "試著切換不同範例或修改前序字串！觀察 `s1`（琥珀色）與 `s2`（草綠色）疊加在 32×32 畫布上如何自動完成 OR 聯集。",
            visualizer: "quadtreeCanvasViz",
            code_example:
`void draw(const string& s, int& idx, int r, int c, int len) {
    char ch = s[idx++];
    if (ch == 'f') {
        for (int i = r; i < r + len; i++)
            for (int j = c; j < c + len; j++)
                canvas[i][j] = true;
    } else if (ch == 'p') {
        int half = len / 2;
        draw(s, idx, r, c + half, half);       // NE
        draw(s, idx, r, c, half);              // NW
        draw(s, idx, r + half, c, half);       // SW
        draw(s, idx, r + half, c + half, half);// SE
    }
}`,
            key_points: [
              "第二個參數 int& idx 必須「傳參考」，讓四個子象限共用同一個游標！",
              "每筆測資前務必用 memset(canvas, 0, sizeof(canvas)); 清空畫布。"
            ]
          },
          {
            type: "quiz",
            prompt: "如果把 `void draw(const string& s, int& idx, ...)` 不小心少寫 `&` 變成 `int idx`，會發生什麼事？",
            options: [
              "完全正常運作，只是慢一點",
              "每個子象限都拿到 idx 的複本，重複讀同一段字串導致結果錯誤",
              "C++ 語法錯誤無法編譯",
              "自動改成後序走訪"
            ],
            answer: 1,
            explanation: "傳值會複製整數 idx，子遞迴的 idx++ 不會反映回上一層，四個子象限無法推進到各自對應的編碼段落！"
          },
          {
            type: "fill_blank",
            prompt: "補齊四元樹畫布清空與傳參考游標呼叫：",
            template: "memset(canvas, 0, {{0}});\nvoid draw(const string& s, {{1}} idx, int r, int c, int len);",
            blanks: ["sizeof(canvas)", "int&"],
            choices: ["sizeof(canvas)", "1024", "int&", "int", "const int"]
          },
          {
            type: "mini_code",
            title: "微實作：單張四元樹計算黑像素數",
            prompt: "讀入一個 32×32 四元樹前序字串，不須建樹，直接用遞迴計算這張影像包含幾個黑色像素（提示：遇到 `'f'` 貢獻 `len * len`，遇到 `'p'` 遞迴 4 個 `len / 2`）。",
            starter_code:
`#include <iostream>
#include <string>
using namespace std;

int countBlack(const string& s, int& idx, int len) {
    // TODO: 解析 s[idx++] 計算黑像素
    return 0;
}

int main() {
    string s;
    cin >> s;
    int idx = 0;
    cout << countBlack(s, idx, 32) << "\\n";
    return 0;
}
`,
            reference_code:
`#include <iostream>
#include <string>
using namespace std;

int countBlack(const string& s, int& idx, int len) {
    char ch = s[idx++];
    if (ch == 'f') return len * len;
    if (ch == 'e') return 0;
    int half = len / 2;
    return countBlack(s, idx, half)
         + countBlack(s, idx, half)
         + countBlack(s, idx, half)
         + countBlack(s, idx, half);
}

int main() {
    string s;
    cin >> s;
    int idx = 0;
    cout << countBlack(s, idx, 32) << "\\n";
    return 0;
}
`,
            testcases: [
              { input: "f\n", output: "1024\n" },
              { input: "peeef\n", output: "256\n" },
              { input: "peepefefe\n", output: "128\n" }
            ]
          }
        ]
      },
      {
        id: "u7_b1",
        type: "boss",
        problem_id: "CPE26D6",
        title: "Boss：CPE26D6 Quadtrees",
        subtitle: "前序分治解析與 32×32 畫布聯集",
        xp: 140,
        est_min: 12
      }
    ]
  },

  {
    id: "unit8",
    index: 8,
    title: "0/1 背包動態規劃與組合排容原理",
    subtitle: "鄰項交換證明 + 狀態對調 DP（疊烏龜），以及帕斯卡表 + 廣義錯排排容壓軸",
    badge: "STAGE 3・王者壓軸",
    nodes: [
      {
        id: "u8_l1",
        type: "lesson",
        title: "8.1 鄰項交換貪婪＋0/1 背包狀態對調",
        subtitle: "掌握倒序更新與 dp[k] 最小總重技巧",
        xp: 90,
        est_min: 10,
        visualizer: "turtleDpViz",
        steps: [
          {
            type: "concept",
            title: "疊烏龜 0/1 背包 DP 互動演練",
            body:
              "先用**鄰項交換法（Exchange Argument）**證明必須按負重上限 `s` 由小到大排；再把 DP 狀態對調：**`dp[k]` = 疊 k 隻烏龜的最小總重量**。\n" +
              "點擊播放看看為什麼 `k` 必須**由大到小倒序**更新！",
            visualizer: "turtleDpViz",
            code_example:
`sort(turtles.begin(), turtles.end()); // 按 s 遞增排序
vector<int> dp(n + 1, INF);
dp[0] = 0;
int maxHeight = 0;
for (int i = 0; i < n; i++) {
    for (int k = maxHeight + 1; k >= 1; k--) {
        if (dp[k - 1] + turtles[i].w <= turtles[i].s &&
            dp[k - 1] + turtles[i].w < dp[k]) {
            dp[k] = dp[k - 1] + turtles[i].w;
            if (k > maxHeight) maxHeight = k;
        }
    }
}`,
            key_points: [
              "按 s - w 排序有反例會 WA，務必按總負重 s 由小到大排！",
              "0/1 背包一維滾動迴圈必須倒序，正序會讓同一隻烏龜被疊好幾次。"
            ]
          },
          {
            type: "quiz",
            prompt: "在疊烏龜 DP 中，若把 `for (int k = maxHeight + 1; k >= 1; k--)` 寫成正序 `k++`，會發生什麼錯誤？",
            options: [
              "只是多算幾次，答案不變",
              "同一隻烏龜會在一輪內被重複疊上去好幾次（變成無限背包）",
              "陣列越界 RE",
              "dp[0] 會被蓋掉"
            ],
            answer: 1,
            explanation: "正序更新時，dp[k - 1] 可能已經是放過第 i 隻烏龜的新狀態，導致同一隻烏龜重複使用！"
          },
          {
            type: "fill_blank",
            prompt: "補齊 0/1 背包倒序轉移條件：",
            template: "for (int k = maxHeight + 1; {{0}}; {{1}}) {\n    if (dp[k - 1] + t[i].w <= {{2}}) {\n        dp[k] = min(dp[k], dp[k - 1] + t[i].w);\n    }\n}",
            blanks: ["k >= 1", "k--", "t[i].s"],
            choices: ["k >= 1", "k <= n", "k--", "k++", "t[i].s", "t[i].s - t[i].w"]
          },
          {
            type: "mini_code",
            title: "微實作：經典 0/1 背包（倒序一維陣列）",
            prompt: "讀入物品數 N 與容量 W，接下來 N 行每行重量 `wt` 與價值 `val`，用倒序一維 `dp[W+1]` 輸出最大總價值。",
            starter_code:
`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n, W;
    cin >> n >> W;
    vector<int> dp(W + 1, 0);
    // TODO: 讀入每件物品並用倒序迴圈更新 dp
    cout << dp[W] << "\\n";
    return 0;
}
`,
            reference_code:
`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n, W;
    cin >> n >> W;
    vector<int> dp(W + 1, 0);
    for (int i = 0; i < n; i++) {
        int wt, val;
        cin >> wt >> val;
        for (int c = W; c >= wt; c--) {
            dp[c] = max(dp[c], dp[c - wt] + val);
        }
    }
    cout << dp[W] << "\\n";
    return 0;
}
`,
            testcases: [
              { input: "3 5\n2 3\n3 4\n4 5\n", output: "7\n" },
              { input: "2 10\n4 10\n5 12\n", output: "22\n" }
            ]
          }
        ]
      },
      {
        id: "u8_b1",
        type: "boss",
        problem_id: "CPE26F7",
        title: "Boss：CPE26F7 Weights and Measures",
        subtitle: "鄰項交換貪婪＋0/1 背包疊烏龜 DP",
        xp: 180,
        est_min: 18
      },
      {
        id: "u8_l2",
        type: "lesson",
        title: "8.2 帕斯卡表、廣義錯排與排容模運算",
        subtitle: "不用模逆元也能優雅解決 10⁹+7 組合數學",
        xp: 90,
        est_min: 10,
        visualizer: "inclusionExclusionViz",
        steps: [
          {
            type: "concept",
            title: "Arrange the Numbers 排容公式互動拆解",
            body: "調整 `N`、`M`、`K` 觀察前段 K 個固定原位、M-K 個禁區與 N-M 個自由區，並看每一個正負交替項 `(-1)^j · C(M-K, j) · (N-K-j)!` 如何精確算出合法排列數！",
            visualizer: "inclusionExclusionViz",
            code_example:
`long long validRest = 0;
for (int j = 0; j <= m - k; j++) {
    long long term = (C[m - k][j] * fact[n - k - j]) % MOD;
    if (j % 2 == 1) validRest = (validRest - term + MOD) % MOD;
    else validRest = (validRest + term) % MOD;
}
long long ans = (C[m][k] * validRest) % MOD;`,
            key_points: [
              "千萬別誤套純錯排 D(M-K)，因為後段 N-M 個數字可與前段互換！",
              "減法取模務必先 + MOD 再 % MOD，且乘法皆用 long long。"
            ]
          },
          {
            type: "quiz",
            prompt: "當 `N = 3, M = 2, K = 1` 時，若誤套純錯排 `D(M - K) = D(1) = 0` 會答錯！請問實際合法排列有幾種？",
            options: ["0", "1", "2", "3"],
            answer: 2,
            explanation: "(1, 3, 2) 與 (3, 2, 1) 皆合法！數字 3 可以換進前段解救那個禁區，公式算出 C(2,1)*(C(1,0)*2! - C(1,1)*1!) = 2*(2-1) = 2。"
          },
          {
            type: "fill_blank",
            prompt: "補齊帕斯卡三角形建表與防負數取模減法：",
            template: "C[i][j] = (C[i - 1][j - 1] + C[i - 1][j]) % MOD;\n// 奇數項相減\nvalidRest = ({{0}} + {{1}}) % {{2}};",
            blanks: ["validRest - term", "MOD", "MOD"],
            choices: ["validRest - term", "term - validRest", "MOD", "0"]
          },
          {
            type: "mini_code",
            title: "微實作：帕斯卡三角形組合數 C(n, k) mod 10⁹+7",
            prompt: "讀入 `n` 與 `k`（0 ≤ k ≤ n ≤ 1000），用帕斯卡三角形 DP 輸出 `C(n, k) mod 1000000007`。",
            starter_code:
`#include <iostream>
using namespace std;

const long long MOD = 1000000007LL;
long long C[1005][1005];

int main() {
    int n, k;
    cin >> n >> k;
    // TODO: 建帕斯卡表並輸出 C[n][k]
    return 0;
}
`,
            reference_code:
`#include <iostream>
using namespace std;

const long long MOD = 1000000007LL;
long long C[1005][1005];

int main() {
    int n, k;
    cin >> n >> k;
    for (int i = 0; i <= n; i++) {
        C[i][0] = C[i][i] = 1;
        for (int j = 1; j < i; j++) {
            C[i][j] = (C[i - 1][j - 1] + C[i - 1][j]) % MOD;
        }
    }
    cout << C[n][k] << "\\n";
    return 0;
}
`,
            testcases: [
              { input: "5 2\n", output: "10\n" },
              { input: "10 3\n", output: "120\n" },
              { input: "1000 500\n", output: "159835829\n" }
            ]
          }
        ]
      },
      {
        id: "u8_b2",
        type: "boss",
        problem_id: "CPE26D7",
        title: "Boss：CPE26D7 Arrange the Numbers",
        subtitle: "帕斯卡組合數、廣義錯排與排容模運算",
        xp: 200,
        est_min: 20
      }
    ]
  }
];
