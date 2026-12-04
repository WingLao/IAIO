window.LESSON = {
 "title": "Problem 2｜A* 搜尋與 CSP 弧一致性（考場逐步實戰）",
 "subtitle": "讀題 → 一致性逐邊驗證 → A* 逐步追蹤 → AC-3 剪枝・男老師×男孩對話＋考場提示",
 "voice": "zh-CN-YunyangNeural",
 "rate": "-4%",
 "bpm": 102,
 "theme": {
  "accent": "#2b6ef5"
 },
 "speakers": {
  "老師": {
   "voice": "zh-CN-YunyangNeural",
   "color": "#ffd27a"
  },
  "男孩": {
   "voice": "zh-CN-YunxiaNeural",
   "color": "#8fd3ff"
  }
 },
 "ui": {
  "start": "進入考場開始解題",
  "prev": "上一步",
  "replay": "重播這步",
  "next": "下一步",
  "done": "完成第 2 題",
  "restart": "再看一次",
  "step": "步驟",
  "paused": "暫停中・請在作答紙寫好這步再按「下一步」",
  "finished": "Problem 2 滿分通關！",
  "finishedSub": "你已精通 A* 可採納/一致性檢驗、Frontier 更新，以及 AC-3 連鎖剪枝！",
  "manual": "重點"
 },
 "codeTitle": "比賽作答紙｜Word 方程式 / LaTeX（Problem 2）",
 "code": [
  "=== Problem 2: A* Search & CSP (12 pts) ===",
  "--- Part I: A* Search [7 pts] ---",
  "Edges: S->A(2), S->B(5), A->C(4), A->D(7), B->D(2), C->G(5), D->G(3)",
  "h(n):  S=8, A=7, B=4, C=4, D=2, G=0  |  Tie-breaking: Alphabetical",
  "",
  "(a) Admissibility (h(n) <= h*(n)) & Consistency [3 pts]:",
  "  True shortest cost h*(n) to G (work backwards from G):",
  "    h*(G)=0, h*(D)=3, h*(C)=5, h*(B)=2+3=5",
  "    h*(A)=min(4+5, 7+3)=9,  h*(S)=min(2+9, 5+5)=10",
  "  Check h<=h*: 8<=10, 7<=9, 4<=5, 4<=5, 2<=3, 0<=0 => ADMISSIBLE!",
  "  Check Consistency h(u) <= c(u,v) + h(v) for all 7 edges:",
  "    S->A: 8<=2+7=9 (OK) | S->B: 8<=5+4=9 (OK)",
  "    A->C: 7<=4+4=8 (OK) | A->D: 7<=7+2=9 (OK)",
  "    B->D: 4<=2+2=4 (OK) | C->G: 4<=5+0=5 (OK) | D->G: 2<=3+0=3 (OK)",
  "  Since h(G)=0 and all 7 edges hold => CONSISTENT!",
  "",
  "(b) A* Graph Search Trace (f = g + h) [4 pts]:",
  "  Init: Frontier = [ S(g=0, f=8) ]",
  "  Step 1: Pop S (g=0,h=8,f=8)  -> Frontier: [ A(g=2,f=9), B(g=5,f=9) ]",
  "  Step 2: Pop A (tie f=9, A<B) -> Frontier: [ B(g=5,f=9), C(g=6,f=10), D(g=9,f=11) ]",
  "  Step 3: Pop B (g=5,h=4,f=9)  -> B->D gives g=7 < 9! UPDATE D!",
  "          Frontier: [ D(g=7,f=9), C(g=6,f=10) ]",
  "  Step 4: Pop D (g=7,h=2,f=9)  -> Push G(g=10,f=10) (DO NOT STOP YET!)",
  "          Frontier: [ C(g=6,f=10), G(g=10,f=10) ]",
  "  Step 5: Pop C (tie f=10, C<G)-> C->G gives g=11 > 10 (ignored)",
  "          Frontier: [ G(g=10,f=10) ]",
  "  Step 6: Pop G (g=10,h=0,f=10)-> GOAL POPPED! Terminate.",
  "  Optimal Path: S -> B -> D -> G  |  Total Cost = 10",
  "",
  "--- Part II: CSP & Arc Consistency (AC-3) [5 pts] ---",
  "Initial: D(X1)={1,2,3}, D(X2)={1,2,3}, D(X3)={1,2,3}",
  "Constraints: (1) X1 < X2   (2) X2 != X3   (3) X1 + X3 = 4",
  "(c) AC-3 Pruning Steps [3 pts]:",
  "  1) Arc X1->X2 (X1 < X2): X1=3 has no X2>3 -> remove 3 => D(X1)={1,2}",
  "  2) Arc X2->X1 (X1 < X2): X2=1 has no X1<1 -> remove 1 => D(X2)={2,3}",
  "  3) Re-check Arc X3->X1 (X1+X3=4): X3=1 needs X1=3 (gone!)",
  "     -> remove 1 => D(X3)={2,3}",
  "  4) Arc X2<->X3 (X2 != X3): both {2,3} have valid partners (done).",
  "  Final AC-3 Domains: D(X1)={1,2}, D(X2)={2,3}, D(X3)={2,3}",
  "All Valid Complete Solutions [2 pts]:",
  "  If X1=1 -> X3=3 -> X2!=3 & X2>1 -> X2=2  => (1, 2, 3)",
  "  If X1=2 -> X3=2 -> X2!=2 & X2>2 -> X2=3  => (2, 3, 2)"
 ],
 "steps": [
  {
   "title": "Step 1｜讀題：看懂有向加權圖與啟發值 h(n)",
   "code": {
    "add": [
     "1-5"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "我們來看 Problem 2，共 12 分，分成 A 星搜尋和 CSP 兩大塊。先看第一部分的有向圖！"
    },
    {
     "speaker": "老師",
     "text": "起點是 S、終點是 G，共有 7 條有向邊，每個節點旁邊標了啟發估計值 h(n)：S 是 8、A 是 7、B 和 C 都是 4、D 是 2、G 是 0。"
    },
    {
     "speaker": "男孩",
     "text": "題目說 f 值相同的時候「按字母順序優先」，這句話很重要嗎？"
    },
    {
     "speaker": "老師",
     "text": "超重要！寫追蹤表時，這決定了平手時先彈出 A 還是 B、先彈出 C 還是 G，圈起來別忘了！"
    },
    {
     "speaker": "老師",
     "text": "讀題畫圖提示：如果考場題目只給邊表沒給圖，請立刻花 30 秒在草稿紙把節點和箭頭畫出來，把每個 h 值寫在圓圈旁邊，解題速度直接翻倍！"
    }
   ],
   "audio": [
    {
     "src": "audio/s01_l01.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 2.435,
       "text": "我們來看 Problem 2，"
      },
      {
       "start": 2.435,
       "end": 3.524,
       "text": "共 12 分，"
      },
      {
       "start": 3.524,
       "end": 6.326,
       "text": "分成 A 星搜尋和 CSP 兩大塊。"
      },
      {
       "start": 6.276,
       "end": 8.659,
       "text": "先看第一部分的有向圖！"
      }
     ]
    },
    {
     "src": "audio/s01_l02.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 2.271,
       "text": "起點是 S、終點是 G，"
      },
      {
       "start": 2.271,
       "end": 4.081,
       "text": "共有 7 條有向邊，"
      },
      {
       "start": 4.081,
       "end": 7.519,
       "text": "每個節點旁邊標了啟發估計值 h(n)："
      },
      {
       "start": 7.519,
       "end": 9.69,
       "text": "S 是 8、A 是 7、"
      },
      {
       "start": 9.69,
       "end": 12.766,
       "text": "B 和 C 都是 4、D 是 2、"
      },
      {
       "start": 12.766,
       "end": 13.852,
       "text": "G 是 0。"
      }
     ]
    },
    {
     "src": "audio/s01_l03.mp3",
     "speaker": "男孩",
     "voice": "zh-CN-YunxiaNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 4.704,
       "text": "題目說 f 值相同的時候「按字母順序優先」，"
      },
      {
       "start": 4.704,
       "end": 6.378,
       "text": "這句話很重要嗎？"
      }
     ]
    },
    {
     "src": "audio/s01_l04.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.43,
       "text": "超重要！"
      },
      {
       "start": 1.38,
       "end": 2.517,
       "text": "寫追蹤表時，"
      },
      {
       "start": 2.517,
       "end": 5.926,
       "text": "這決定了平手時先彈出 A 還是 B、"
      },
      {
       "start": 5.926,
       "end": 9.336,
       "text": "先彈出 C 還是 G，圈起來別忘了！"
      }
     ]
    },
    {
     "src": "audio/s01_l05.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.466,
       "text": "讀題畫圖提示："
      },
      {
       "start": 1.466,
       "end": 4.198,
       "text": "如果考場題目只給邊表沒給圖，"
      },
      {
       "start": 4.198,
       "end": 8.687,
       "text": "請立刻花 30 秒在草稿紙把節點和箭頭畫出來，"
      },
      {
       "start": 8.687,
       "end": 11.419,
       "text": "把每個 h 值寫在圓圈旁邊，"
      },
      {
       "start": 11.419,
       "end": 13.175,
       "text": "解題速度直接翻倍！"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 2｜(a) 倒推真實最短路 h*，逐邊驗證一致性",
   "code": {
    "add": [
     "6-16"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第一小題問：h 是否可採納（admissible），以及是否一致（consistent）？先用「從終點倒推」算出每個點到 G 的真實最短代價 h 星！"
    },
    {
     "speaker": "男孩",
     "text": "從 G 倒著算：G 是 0，D 到 G 是 3，C 到 G 是 5，B 走 D 到 G 是 2 加 3 等於 5。"
    },
    {
     "speaker": "老師",
     "text": "對！A 有兩條路：經 C 是 4 加 5 等於 9，經 D 是 7 加 3 等於 10，取小的所以 h 星(A) 等於 9。S 經 A 是 11、經 B 是 10，取小所以 h 星(S) 等於 10。每個 h 都小於等於 h 星，可採納成立！"
    },
    {
     "speaker": "老師",
     "text": "再驗一致性：對全部 7 條邊檢查 h(u) 小於等於邊代價加 h(v)。像 B 到 D 是 4 小於等於 2 加 2 等於 4，剛好壓線成立！7 條邊全過且 h(G)=0，所以一致性成立！"
    },
    {
     "speaker": "老師",
     "text": "驗算小提示：算真實最短路 h 星時，一律「從終點 G 倒推回起點 S」，最不容易漏看路徑；驗一致性時數一下總共 7 條邊，確定 7 個不等式一個都沒少寫！"
    }
   ],
   "audio": [
    {
     "src": "audio/s02_l01.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 0.862,
       "text": "第一小題問："
      },
      {
       "start": 0.862,
       "end": 3.404,
       "text": "h 是否可採納（admissible），"
      },
      {
       "start": 3.404,
       "end": 5.818,
       "text": "以及是否一致（consistent）？"
      },
      {
       "start": 5.768,
       "end": 11.328,
       "text": "先用「從終點倒推」算出每個點到 G 的真實最短代價 h 星！"
      }
     ]
    },
    {
     "src": "audio/s02_l02.mp3",
     "speaker": "男孩",
     "voice": "zh-CN-YunxiaNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 2.454,
       "text": "從 G 倒著算：G 是 0，"
      },
      {
       "start": 2.454,
       "end": 5.818,
       "text": "D 到 G 是 3，C 到 G 是 5，"
      },
      {
       "start": 5.818,
       "end": 9.685,
       "text": "B 走 D 到 G 是 2 加 3 等於 5。"
      }
     ]
    },
    {
     "src": "audio/s02_l03.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.014,
       "text": "對！"
      },
      {
       "start": 0.964,
       "end": 2.018,
       "text": "A 有兩條路："
      },
      {
       "start": 2.018,
       "end": 4.578,
       "text": "經 C 是 4 加 5 等於 9，"
      },
      {
       "start": 4.578,
       "end": 7.289,
       "text": "經 D 是 7 加 3 等於 10，"
      },
      {
       "start": 7.289,
       "end": 10.0,
       "text": "取小的所以 h 星(A) 等於 9。"
      },
      {
       "start": 10.0,
       "end": 13.173,
       "text": "S 經 A 是 11、經 B 是 10，"
      },
      {
       "start": 13.173,
       "end": 16.029,
       "text": "取小所以 h 星(S) 等於 10。"
      },
      {
       "start": 16.029,
       "end": 18.912,
       "text": "每個 h 都小於等於 h 星，"
      },
      {
       "start": 18.912,
       "end": 20.065,
       "text": "可採納成立！"
      }
     ]
    },
    {
     "src": "audio/s02_l04.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.162,
       "text": "再驗一致性："
      },
      {
       "start": 1.162,
       "end": 6.469,
       "text": "對全部 7 條邊檢查 h(u) 小於等於邊代價加 h(v)。"
      },
      {
       "start": 6.419,
       "end": 10.732,
       "text": "像 B 到 D 是 4 小於等於 2 加 2 等於 4，"
      },
      {
       "start": 10.732,
       "end": 11.81,
       "text": "剛好壓線成立！"
      },
      {
       "start": 11.81,
       "end": 15.249,
       "text": "7 條邊全過且 h(G)=0，"
      },
      {
       "start": 15.249,
       "end": 17.083,
       "text": "所以一致性成立！"
      }
     ]
    },
    {
     "src": "audio/s02_l05.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 3.443,
       "text": "驗算小提示：算真實最短路 h 星時，"
      },
      {
       "start": 3.443,
       "end": 6.785,
       "text": "一律「從終點 G 倒推回起點 S」，"
      },
      {
       "start": 6.785,
       "end": 8.457,
       "text": "最不容易漏看路徑；"
      },
      {
       "start": 8.457,
       "end": 11.428,
       "text": "驗一致性時數一下總共 7 條邊，"
      },
      {
       "start": 11.428,
       "end": 14.399,
       "text": "確定 7 個不等式一個都沒少寫！"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 3｜(b) A* 追蹤 Step 1–3（關鍵：更新 D！）",
   "code": {
    "add": [
     "17-22"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "現在一步不跳追蹤 A 星圖搜尋！記住公式 f(n) 等於已走代價 g(n) 加上預估剩餘 h(n)。"
    },
    {
     "speaker": "老師",
     "text": "Step 1 彈出起點 S，g=0, f=8。展開後放入 A（g=2, f=2+7=9）和 B（g=5, f=5+4=9）。"
    },
    {
     "speaker": "男孩",
     "text": "A 和 B 的 f 都是 9，按字母順序先彈出 A！"
    },
    {
     "speaker": "老師",
     "text": "沒錯！Step 2 彈出 A，放入 C（g=6, f=10）和 D（g=9, f=11）。這時佇列最小是 B（f=9）。"
    },
    {
     "speaker": "老師",
     "text": "Step 3 彈出 B！看 B 到 D：新代價 g 等於 5 加 2 等於 7，比原本經 A 的 9 還短！一定要把 D 更新成 g=7, f=7+2=9，並記住路徑改為 S→B→D！"
    },
    {
     "speaker": "老師",
     "text": "追蹤表排版提示：在 Word 插入一個表格，欄位寫 Step、彈出節點、g、h、f、更新後 Frontier！每次發現更短路徑（像 D 從 9 變 7），用粗體標註更新，閱卷老師一眼給滿分。"
    }
   ],
   "audio": [
    {
     "src": "audio/s03_l01.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 3.396,
       "text": "現在一步不跳追蹤 A 星圖搜尋！"
      },
      {
       "start": 3.346,
       "end": 9.154,
       "text": "記住公式 f(n) 等於已走代價 g(n) 加上預估剩餘 h(n)。"
      }
     ]
    },
    {
     "src": "audio/s03_l02.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 4.086,
       "text": "Step 1 彈出起點 S，g=0,"
      },
      {
       "start": 4.086,
       "end": 4.972,
       "text": "f=8。"
      },
      {
       "start": 4.922,
       "end": 7.832,
       "text": "展開後放入 A（g=2,"
      },
      {
       "start": 7.832,
       "end": 11.711,
       "text": "f=2+7=9）和 B（g=5,"
      },
      {
       "start": 11.711,
       "end": 13.893,
       "text": "f=5+4=9）。"
      }
     ]
    },
    {
     "src": "audio/s03_l03.mp3",
     "speaker": "男孩",
     "voice": "zh-CN-YunxiaNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 2.896,
       "text": "A 和 B 的 f 都是 9，"
      },
      {
       "start": 2.896,
       "end": 4.946,
       "text": "按字母順序先彈出 A！"
      }
     ]
    },
    {
     "src": "audio/s03_l04.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.209,
       "text": "沒錯！"
      },
      {
       "start": 1.159,
       "end": 3.616,
       "text": "Step 2 彈出 A，"
      },
      {
       "start": 3.616,
       "end": 5.459,
       "text": "放入 C（g=6,"
      },
      {
       "start": 5.459,
       "end": 9.349,
       "text": "f=10）和 D（g=9,f=11）。"
      },
      {
       "start": 9.349,
       "end": 12.852,
       "text": "這時佇列最小是 B（f=9）。"
      }
     ]
    },
    {
     "src": "audio/s03_l05.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 2.094,
       "text": "Step 3 彈出 B！"
      },
      {
       "start": 2.044,
       "end": 3.22,
       "text": "看 B 到 D："
      },
      {
       "start": 3.22,
       "end": 6.159,
       "text": "新代價 g 等於 5 加 2 等於 7，"
      },
      {
       "start": 6.159,
       "end": 8.216,
       "text": "比原本經 A 的 9 還短！"
      },
      {
       "start": 8.216,
       "end": 11.51,
       "text": "一定要把 D 更新成 g=7,"
      },
      {
       "start": 11.51,
       "end": 13.267,
       "text": "f=7+2=9，"
      },
      {
       "start": 13.267,
       "end": 16.341,
       "text": "並記住路徑改為 S→B→D！"
      }
     ]
    },
    {
     "src": "audio/s03_l06.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.557,
       "text": "追蹤表排版提示："
      },
      {
       "start": 1.557,
       "end": 4.106,
       "text": "在 Word 插入一個表格，"
      },
      {
       "start": 4.106,
       "end": 7.748,
       "text": "欄位寫 Step、彈出節點、g、h、f、"
      },
      {
       "start": 7.748,
       "end": 10.115,
       "text": "更新後 Frontier！"
      },
      {
       "start": 10.065,
       "end": 14.176,
       "text": "每次發現更短路徑（像 D 從 9 變 7），"
      },
      {
       "start": 14.176,
       "end": 17.539,
       "text": "用粗體標註更新，閱卷老師一眼給滿分。"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 4｜(b) A* 追蹤 Step 4–6（G 入隊千萬別停！）",
   "code": {
    "add": [
     "23-28"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "現在佇列裡 D 的 f 等於 9 最小，Step 4 彈出 D！D 連到終點 G，算出 g=7+3=10, f=10+0=10，把 G 放進佇列。"
    },
    {
     "speaker": "男孩",
     "text": "我們已經看到 G 了，是不是可以馬上結束寫答案？"
    },
    {
     "speaker": "老師",
     "text": "千萬不行！A 星的鐵律是「看到終點入隊不能停，必須等到終點從佇列彈出才停」！"
    },
    {
     "speaker": "老師",
     "text": "現在佇列有 C（f=10）和 G（f=10），字母順序 C 在前，所以 Step 5 先彈出 C，算出經 C 到 G 代價是 11，比 10 差就忽略。直到 Step 6 彈出 G，才正式結束！最優路徑 S→B→D→G，總代價 10。"
    },
    {
     "speaker": "老師",
     "text": "A 星最常扣分提醒：心裡默念「Goal 入隊不算贏，Goal 彈出才算停」！還有平手規則一定看清題目是字母順序還是小 g 優先。"
    }
   ],
   "audio": [
    {
     "src": "audio/s04_l01.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 3.112,
       "text": "現在佇列裡 D 的 f 等於 9 最小，"
      },
      {
       "start": 3.112,
       "end": 4.92,
       "text": "Step 4 彈出 D！"
      },
      {
       "start": 4.87,
       "end": 6.71,
       "text": "D 連到終點 G，"
      },
      {
       "start": 6.71,
       "end": 9.163,
       "text": "算出 g=7+3=10,"
      },
      {
       "start": 9.163,
       "end": 13.047,
       "text": "f=10+0=10，把 G 放進佇列。"
      }
     ]
    },
    {
     "src": "audio/s04_l02.mp3",
     "speaker": "男孩",
     "voice": "zh-CN-YunxiaNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 2.339,
       "text": "我們已經看到 G 了，"
      },
      {
       "start": 2.339,
       "end": 4.985,
       "text": "是不是可以馬上結束寫答案？"
      }
     ]
    },
    {
     "src": "audio/s04_l03.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.547,
       "text": "千萬不行！"
      },
      {
       "start": 1.497,
       "end": 5.02,
       "text": "A 星的鐵律是「看到終點入隊不能停，"
      },
      {
       "start": 5.02,
       "end": 7.956,
       "text": "必須等到終點從佇列彈出才停」！"
      }
     ]
    },
    {
     "src": "audio/s04_l04.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 4.041,
       "text": "現在佇列有 C（f=10）和 G（f=10），"
      },
      {
       "start": 4.041,
       "end": 5.755,
       "text": "字母順序 C 在前，"
      },
      {
       "start": 5.755,
       "end": 8.496,
       "text": "所以 Step 5 先彈出 C，"
      },
      {
       "start": 8.496,
       "end": 11.409,
       "text": "算出經 C 到 G 代價是 11，"
      },
      {
       "start": 11.409,
       "end": 13.123,
       "text": "比 10 差就忽略。"
      },
      {
       "start": 13.073,
       "end": 15.668,
       "text": "直到 Step 6 彈出 G，"
      },
      {
       "start": 15.668,
       "end": 16.706,
       "text": "才正式結束！"
      },
      {
       "start": 16.706,
       "end": 20.326,
       "text": "最優路徑 S→B→D→G，總代價 10。"
      }
     ]
    },
    {
     "src": "audio/s04_l05.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.694,
       "text": "A 星最常扣分提醒："
      },
      {
       "start": 1.694,
       "end": 4.244,
       "text": "心裡默念「Goal 入隊不算贏，"
      },
      {
       "start": 4.244,
       "end": 6.157,
       "text": "Goal 彈出才算停」！"
      },
      {
       "start": 6.107,
       "end": 11.458,
       "text": "還有平手規則一定看清題目是字母順序還是小 g 優先。"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 5｜(c) CSP 讀約束，先用 X1 < X2 剪掉兩個值",
   "code": {
    "add": [
     "29-35"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "進入第二部分 CSP：三個變數 X1、X2、X3 初始都可以選 1、2、3。約束有三條：X1 小於 X2、X2 不等於 X3、以及 X1 加 X3 等於 4。"
    },
    {
     "speaker": "老師",
     "text": "什麼叫弧一致性 AC-3？白話講就是：一個變數裡的每個候選值，都必須在鄰居裡找得到至少一個「合法搭檔」，找不到就立刻刪掉！"
    },
    {
     "speaker": "男孩",
     "text": "看第一條約束 X1 小於 X2：如果 X1 選 3，X2 裡沒有比 3 大的數，所以刪掉 X1 等於 3！"
    },
    {
     "speaker": "老師",
     "text": "完全正確！反過來檢查 X2 到 X1：如果 X2 選 1，X1 裡沒有比 1 小的數，所以刪掉 X2 等於 1！這時 D(X1) 變 {1,2}，D(X2) 變 {2,3}。"
    },
    {
     "speaker": "老師",
     "text": "CSP 思考提示：執行 AC-3 時，每條約束都要「雙向檢查」：檢查完 X1 到 X2，別忘記反過來檢查 X2 到 X1！"
    }
   ],
   "audio": [
    {
     "src": "audio/s05_l01.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 4.294,
       "text": "進入第二部分 CSP：三個變數 X1、"
      },
      {
       "start": 4.294,
       "end": 8.488,
       "text": "X2、X3 初始都可以選 1、2、3。"
      },
      {
       "start": 8.438,
       "end": 11.477,
       "text": "約束有三條：X1 小於 X2、"
      },
      {
       "start": 11.477,
       "end": 13.503,
       "text": "X2 不等於 X3、"
      },
      {
       "start": 13.503,
       "end": 16.745,
       "text": "以及 X1 加 X3 等於 4。"
      }
     ]
    },
    {
     "src": "audio/s05_l02.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 3.136,
       "text": "什麼叫弧一致性 AC-3？"
      },
      {
       "start": 3.086,
       "end": 6.445,
       "text": "白話講就是：一個變數裡的每個候選值，"
      },
      {
       "start": 6.445,
       "end": 10.365,
       "text": "都必須在鄰居裡找得到至少一個「合法搭檔」，"
      },
      {
       "start": 10.365,
       "end": 12.044,
       "text": "找不到就立刻刪掉！"
      }
     ]
    },
    {
     "src": "audio/s05_l03.mp3",
     "speaker": "男孩",
     "voice": "zh-CN-YunxiaNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 3.332,
       "text": "看第一條約束 X1 小於 X2："
      },
      {
       "start": 3.332,
       "end": 5.352,
       "text": "如果 X1 選 3，"
      },
      {
       "start": 5.352,
       "end": 8.179,
       "text": "X2 裡沒有比 3 大的數，"
      },
      {
       "start": 8.179,
       "end": 10.805,
       "text": "所以刪掉 X1 等於 3！"
      }
     ]
    },
    {
     "src": "audio/s05_l04.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.547,
       "text": "完全正確！"
      },
      {
       "start": 1.497,
       "end": 3.996,
       "text": "反過來檢查 X2 到 X1："
      },
      {
       "start": 3.996,
       "end": 5.78,
       "text": "如果 X2 選 1，"
      },
      {
       "start": 5.78,
       "end": 8.279,
       "text": "X1 裡沒有比 1 小的數，"
      },
      {
       "start": 8.279,
       "end": 10.599,
       "text": "所以刪掉 X2 等於 1！"
      },
      {
       "start": 10.599,
       "end": 14.133,
       "text": "這時 D(X1) 變 {1,2}，"
      },
      {
       "start": 14.133,
       "end": 17.044,
       "text": "D(X2) 變 {2,3}。"
      }
     ]
    },
    {
     "src": "audio/s05_l05.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 3.674,
       "text": "CSP 思考提示：執行 AC-3 時，"
      },
      {
       "start": 3.674,
       "end": 6.119,
       "text": "每條約束都要「雙向檢查」："
      },
      {
       "start": 6.119,
       "end": 8.376,
       "text": "檢查完 X1 到 X2，"
      },
      {
       "start": 8.376,
       "end": 11.573,
       "text": "別忘記反過來檢查 X2 到 X1！"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 6｜(c) AC-3 連鎖反應刪掉 X3=1，列出完整解",
   "code": {
    "add": [
     "36-42"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "接下來是 AC-3 最容易被扣分的地方：只要某個變數的定義域變小了，所有連到它的約束都要「回頭重新檢查」！"
    },
    {
     "speaker": "老師",
     "text": "剛才 X1 刪掉了 3，立刻回頭重檢 X1 加 X3 等於 4：如果 X3 選 1，它需要 X1 等於 3 來湊 4，可是 3 已經被砍掉了！"
    },
    {
     "speaker": "男孩",
     "text": "所以 X3 等於 1 也找不到搭檔，必須跟著刪除，D(X3) 變成 {2, 3}！"
    },
    {
     "speaker": "老師",
     "text": "漂亮！檢查 X2 不等於 X3，兩邊都是 {2,3} 互相都有搭檔，AC-3 結束！最後分兩種情況代回去：X1=1 時 X3=3、X2 只能是 2；X1=2 時 X3=2、X2 只能是 3。全部共兩組解：(1,2,3) 與 (2,3,2)！"
    },
    {
     "speaker": "老師",
     "text": "AC-3 連鎖提示：只要某個變數刪了值，馬上在草稿紙把「所有碰到它的約束」打星號重檢一次！最後把求出的兩組解代回三條約束全驗一遍，保證 100% 正確！"
    }
   ],
   "audio": [
    {
     "src": "audio/s06_l01.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 3.874,
       "text": "接下來是 AC-3 最容易被扣分的地方："
      },
      {
       "start": 3.874,
       "end": 6.516,
       "text": "只要某個變數的定義域變小了，"
      },
      {
       "start": 6.516,
       "end": 10.102,
       "text": "所有連到它的約束都要「回頭重新檢查」！"
      }
     ]
    },
    {
     "src": "audio/s06_l02.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 2.143,
       "text": "剛才 X1 刪掉了 3，"
      },
      {
       "start": 2.143,
       "end": 5.547,
       "text": "立刻回頭重檢 X1 加 X3 等於 4："
      },
      {
       "start": 5.547,
       "end": 7.249,
       "text": "如果 X3 選 1，"
      },
      {
       "start": 7.249,
       "end": 10.143,
       "text": "它需要 X1 等於 3 來湊 4，"
      },
      {
       "start": 10.143,
       "end": 12.185,
       "text": "可是 3 已經被砍掉了！"
      }
     ]
    },
    {
     "src": "audio/s06_l03.mp3",
     "speaker": "男孩",
     "voice": "zh-CN-YunxiaNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 3.986,
       "text": "所以 X3 等於 1 也找不到搭檔，"
      },
      {
       "start": 3.986,
       "end": 8.087,
       "text": "必須跟著刪除，D(X3) 變成 {2,"
      },
      {
       "start": 8.087,
       "end": 8.735,
       "text": "3}！"
      }
     ]
    },
    {
     "src": "audio/s06_l04.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.222,
       "text": "漂亮！"
      },
      {
       "start": 1.172,
       "end": 3.75,
       "text": "檢查 X2 不等於 X3，"
      },
      {
       "start": 3.75,
       "end": 7.32,
       "text": "兩邊都是 {2,3} 互相都有搭檔，"
      },
      {
       "start": 7.32,
       "end": 8.906,
       "text": "AC-3 結束！"
      },
      {
       "start": 8.906,
       "end": 11.401,
       "text": "最後分兩種情況代回去："
      },
      {
       "start": 11.401,
       "end": 14.122,
       "text": "X1=1 時 X3=3、"
      },
      {
       "start": 14.122,
       "end": 16.163,
       "text": "X2 只能是 2；"
      },
      {
       "start": 16.163,
       "end": 18.884,
       "text": "X1=2 時 X3=2、"
      },
      {
       "start": 18.884,
       "end": 20.924,
       "text": "X2 只能是 3。"
      },
      {
       "start": 20.924,
       "end": 25.31,
       "text": "全部共兩組解：(1,2,3) 與 (2,"
      },
      {
       "start": 25.31,
       "end": 26.406,
       "text": "3,2)！"
      }
     ]
    },
    {
     "src": "audio/s06_l05.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 3.793,
       "text": "AC-3 連鎖提示：只要某個變數刪了值，"
      },
      {
       "start": 3.793,
       "end": 8.409,
       "text": "馬上在草稿紙把「所有碰到它的約束」打星號重檢一次！"
      },
      {
       "start": 8.359,
       "end": 12.551,
       "text": "最後把求出的兩組解代回三條約束全驗一遍，"
      },
      {
       "start": 12.551,
       "end": 14.857,
       "text": "保證 100% 正確！"
      }
     ]
    }
   ]
  }
 ]
};
