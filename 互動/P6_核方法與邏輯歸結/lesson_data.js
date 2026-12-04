window.LESSON = {
 "title": "Problem 6｜核方法、對偶感知機與邏輯歸結（考場逐步實戰）",
 "subtitle": "讀題 → 展開多項式核 → 手算核矩陣與預測 → CNF 歸結反證・男老師×男孩對話＋考場提示",
 "voice": "zh-CN-YunyangNeural",
 "rate": "-4%",
 "bpm": 102,
 "theme": {
  "accent": "#e34c4c"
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
  "done": "完成第 6 題",
  "restart": "再看一次",
  "step": "步驟",
  "paused": "暫停中・請在作答紙寫好這步再按「下一步」",
  "finished": "全套 6 大題全部通關！",
  "finishedSub": "你已經把 IAIO 2027 模擬卷 Part B 每一題的思考與步驟全部練透，明天加油！",
  "manual": "重點"
 },
 "codeTitle": "比賽作答紙｜Word 方程式 / LaTeX（Problem 6）",
 "code": [
  "=== Problem 6: Kernel Methods & Logical Resolution (12 pts) ===",
  "--- Part I: Polynomial Kernel & Dual Perceptron [8 pts] ---",
  "Kernel: kappa(x, z) = (x^T z + 1)^2 = (x1*z1 + x2*z2 + 1)^2",
  "",
  "(a) Explicit 6D Feature Map phi(x) [3 pts]:",
  "  Expand (1 + x1*z1 + x2*z2)^2 into 6 terms:",
  "    = 1 + 2*x1*z1 + 2*x2*z2 + x1^2*z1^2 + 2*x1*x2*z1*z2 + x2^2*z2^2",
  "  Factor each term as a product of x-part and z-part (DO NOT drop sqrt(2)!):",
  "    phi(x) = ( 1,  sqrt(2)*x1,  sqrt(2)*x2,  x1^2,  sqrt(2)*x1*x2,  x2^2 )^T",
  "  Check: <phi(x), phi(z)> = kappa(x, z) for all x, z in R^2.",
  "",
  "(b) 3x3 Kernel Matrix K for x1=(0,0), x2=(1,0), x3=(0,1) [2 pts]:",
  "  K_1j = K_j1 = (0 + 1)^2 = 1",
  "  K_22 = (1*1 + 0*0 + 1)^2 = 2^2 = 4  |  K_33 = (0*0 + 1*1 + 1)^2 = 4",
  "  K_23 = K_32 = (1*0 + 0*1 + 1)^2 = 1^2 = 1",
  "  K = [ [1, 1, 1],",
  "        [1, 4, 1],",
  "        [1, 1, 4] ]   Clearly K^T = K (Symmetric!)",
  "",
  "(c) Dual Perceptron Kernel Prediction [3 pts]:",
  "  Given w = sum_j alpha_j * y_j * phi(x_j), by linearity of inner product:",
  "    y_hat(x) = sgn(<sum_j alpha_j*y_j*phi(x_j), phi(x)>)",
  "             = sgn( sum_j alpha_j * y_j * kappa(x_j, x) )",
  "  Test point x_test = (1, 1), alpha = (1, 1, 1), y = (-1, +1, +1):",
  "    kappa(x1, x_test) = (0*1 + 0*1 + 1)^2 = 1^2 = 1",
  "    kappa(x2, x_test) = (1*1 + 0*1 + 1)^2 = 2^2 = 4",
  "    kappa(x3, x_test) = (0*1 + 1*1 + 1)^2 = 2^2 = 4",
  "  Score = (1)(-1)(1) + (1)(+1)(4) + (1)(+1)(4) = -1 + 4 + 4 = +7",
  "  Prediction: y_hat(x_test) = sgn(+7) = +1",
  "",
  "--- Part II: Propositional Logic & Resolution [4 pts] ---",
  "KB: (1) P -> Q   (2) Q -> R   (3) P v S   (4) ~S   |   Prove: KB |= R",
  "(d) Step 1: Convert KB + Negated Query (~R) to CNF [2 pts]:",
  "  Use (A -> B) == (~A v B):",
  "    C1: ~P v Q    (from P -> Q)",
  "    C2: ~Q v R    (from Q -> R)",
  "    C3:  P v S    (already CNF)",
  "    C4: ~S        (already CNF)",
  "    C5: ~R        (NEGATED query for proof by contradiction!)",
  "(d) Step 2: Resolution Derivation [2 pts]:",
  "  1) Resolve C3 (P v S)  and C4 (~S)     => C6: P",
  "  2) Resolve C6 (P)      and C1 (~P v Q) => C7: Q",
  "  3) Resolve C7 (Q)      and C2 (~Q v R) => C8: R",
  "  4) Resolve C8 (R)      and C5 (~R)     => [] (Empty Clause / Contradiction!)",
  "  Conclusion: KB U {~R} is unsatisfiable, hence KB |= R.  Q.E.D."
 ],
 "steps": [
  {
   "title": "Step 1｜(a) 展開二次多項式核，別漏了根號 2！",
   "code": {
    "add": [
     "1-10"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "來到最後一題 Problem 6！很多同學看到「核方法」就害怕，其實只要一步不跳展開，這題超好拿分！"
    },
    {
     "speaker": "老師",
     "text": "題目給了二次多項式核：(1 加 x1z1 加 x2z2) 的平方。回憶國中三項完全平方公式 (a+b+c)平方，展開共有 6 項：1、2x1z1、2x2z2、x1平方z1平方、2x1x2z1z2、和 x2平方z2平方。"
    },
    {
     "speaker": "男孩",
     "text": "那把每個項拆成「只有 x 的部分」乘上「只有 z 的部分」，中間係數是 2 的項怎麼拆？"
    },
    {
     "speaker": "老師",
     "text": "超關鍵！2 要拆成「根號 2 乘上根號 2」！所以六維特徵向量 phi(x) 就是：1、根號 2 x1、根號 2 x2、x1 平方、根號 2 x1x2、x2 平方。千萬別忘記那三個根號 2！"
    },
    {
     "speaker": "老師",
     "text": "考場展開提示：展開三項平方 (a+b+c)² = a² + b² + c² + 2ab + 2ac + 2bc，一定數清楚剛好 6 項！凡是係數為 2 的項，拆成兩向量內積時兩邊各分一個 根號 2！"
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
       "end": 2.849,
       "text": "來到最後一題 Problem 6！"
      },
      {
       "start": 2.799,
       "end": 5.842,
       "text": "很多同學看到「核方法」就害怕，"
      },
      {
       "start": 5.842,
       "end": 9.492,
       "text": "其實只要一步不跳展開，這題超好拿分！"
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
       "end": 2.232,
       "text": "題目給了二次多項式核："
      },
      {
       "start": 2.232,
       "end": 6.495,
       "text": "(1 加 x1z1 加 x2z2) 的平方。"
      },
      {
       "start": 6.445,
       "end": 11.627,
       "text": "回憶國中三項完全平方公式 (a+b+c)平方，"
      },
      {
       "start": 11.627,
       "end": 15.457,
       "text": "展開共有 6 項：1、2x1z1、"
      },
      {
       "start": 15.457,
       "end": 18.837,
       "text": "2x2z2、x1平方z1平方、"
      },
      {
       "start": 18.837,
       "end": 21.089,
       "text": "2x1x2z1z2、"
      },
      {
       "start": 21.089,
       "end": 23.568,
       "text": "和 x2平方z2平方。"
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
       "end": 5.313,
       "text": "那把每個項拆成「只有 x 的部分」乘上「只有 z 的部分」，"
      },
      {
       "start": 5.313,
       "end": 7.745,
       "text": "中間係數是 2 的項怎麼拆？"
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
       "end": 1.404,
       "text": "超關鍵！"
      },
      {
       "start": 1.354,
       "end": 4.531,
       "text": "2 要拆成「根號 2 乘上根號 2」！"
      },
      {
       "start": 4.531,
       "end": 8.28,
       "text": "所以六維特徵向量 phi(x) 就是："
      },
      {
       "start": 8.28,
       "end": 11.831,
       "text": "1、根號 2 x1、根號 2 x2、"
      },
      {
       "start": 11.831,
       "end": 14.988,
       "text": "x1 平方、根號 2 x1x2、"
      },
      {
       "start": 14.988,
       "end": 16.172,
       "text": "x2 平方。"
      },
      {
       "start": 16.172,
       "end": 19.141,
       "text": "千萬別忘記那三個根號 2！"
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
       "end": 1.419,
       "text": "考場展開提示："
      },
      {
       "start": 1.419,
       "end": 10.653,
       "text": "展開三項平方 (a+b+c)² = a² + b² + c² + 2ab + 2ac + 2bc，"
      },
      {
       "start": 10.653,
       "end": 12.915,
       "text": "一定數清楚剛好 6 項！"
      },
      {
       "start": 12.865,
       "end": 14.898,
       "text": "凡是係數為 2 的項，"
      },
      {
       "start": 14.898,
       "end": 18.594,
       "text": "拆成兩向量內積時兩邊各分一個,根號 2！"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 2｜(b) 逐格手算 3×3 對稱核矩陣 K",
   "code": {
    "add": [
     "11-18"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第二小題給了三個點：x1=(0,0)、x2=(1,0)、x3=(0,1)，求 3 乘 3 核矩陣 K。直接代 kappa 公式，完全不用算六維向量！"
    },
    {
     "speaker": "男孩",
     "text": "x1 是原點 (0,0)，跟誰做內積都是 0，加 1 平方都是 1！所以第一列跟第一行通通是 1！"
    },
    {
     "speaker": "老師",
     "text": "太快了！再看對角線：x2 跟自己內積是 1，加 1 變 2，平方等於 4；x3 跟自己一樣是 4。而 x2=(1,0) 和 x3=(0,1) 垂直內積是 0，加 1 平方是 1！"
    },
    {
     "speaker": "老師",
     "text": "所以核矩陣 K 就是 [[1,1,1], [1,4,1], [1,1,4]]，轉置後跟自己完全一樣，明顯是對稱矩陣！"
    },
    {
     "speaker": "老師",
     "text": "核矩陣速算提示：核矩陣一定是對稱的（K_ij = K_ji），所以 3×3 矩陣其實只需要算上三角 6 格，對角線跟下三角直接對稱抄過去，又快又不會錯！"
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
       "end": 4.51,
       "text": "第二小題給了三個點：x1=(0,0)、"
      },
      {
       "start": 4.51,
       "end": 8.688,
       "text": "x2=(1,0)、x3=(0,1)，"
      },
      {
       "start": 8.688,
       "end": 11.938,
       "text": "求 3 乘 3 核矩陣 K。"
      },
      {
       "start": 11.888,
       "end": 14.103,
       "text": "直接代 kappa 公式，"
      },
      {
       "start": 14.103,
       "end": 15.807,
       "text": "完全不用算六維向量！"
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
       "end": 2.68,
       "text": "x1 是原點 (0,0)，"
      },
      {
       "start": 2.68,
       "end": 4.664,
       "text": "跟誰做內積都是 0，"
      },
      {
       "start": 4.664,
       "end": 6.847,
       "text": "加 1 平方都是 1！"
      },
      {
       "start": 6.797,
       "end": 10.469,
       "text": "所以第一列跟第一行通通是 1！"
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
       "end": 1.469,
       "text": "太快了！"
      },
      {
       "start": 1.419,
       "end": 4.831,
       "text": "再看對角線：x2 跟自己內積是 1，"
      },
      {
       "start": 4.831,
       "end": 7.674,
       "text": "加 1 變 2，平方等於 4；"
      },
      {
       "start": 7.674,
       "end": 9.948,
       "text": "x3 跟自己一樣是 4。"
      },
      {
       "start": 9.948,
       "end": 14.042,
       "text": "而 x2=(1,0) 和 x3=(0,"
      },
      {
       "start": 14.042,
       "end": 16.413,
       "text": "1) 垂直內積是 0，"
      },
      {
       "start": 16.413,
       "end": 18.568,
       "text": "加 1 平方是 1！"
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
       "end": 4.253,
       "text": "所以核矩陣 K 就是 [[1,1,1],"
      },
      {
       "start": 4.253,
       "end": 7.784,
       "text": "[1,4,1],[1,1,4]]，"
      },
      {
       "start": 7.784,
       "end": 11.73,
       "text": "轉置後跟自己完全一樣，明顯是對稱矩陣！"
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
       "end": 1.812,
       "text": "核矩陣速算提示："
      },
      {
       "start": 1.812,
       "end": 6.734,
       "text": "核矩陣一定是對稱的（K_ij = K_ji），"
      },
      {
       "start": 6.734,
       "end": 11.657,
       "text": "所以 3×3 矩陣其實只需要算上三角 6 格，"
      },
      {
       "start": 11.657,
       "end": 14.867,
       "text": "對角線跟下三角直接對稱抄過去，"
      },
      {
       "start": 14.867,
       "end": 16.365,
       "text": "又快又不會錯！"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 3｜(c) 對偶感知機核化公式＋分類測試點 (1,1)",
   "code": {
    "add": [
     "19-29"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第三小題前半：把 w 等於求和 alpha_j y_j phi(x_j) 代進內積，利用內積線性把求和符號提出來，裡面的內積換成 kappa(x_j, x)，這一行一定要寫出來拿 1 分！"
    },
    {
     "speaker": "老師",
     "text": "後半直接代入測試點 (1,1)！三個核值分別是：對 x1(0,0) 是 1 平方等於 1；對 x2(1,0) 是 (1+1) 平方等於 4；對 x3(0,1) 也是 (1+1) 平方等於 4。"
    },
    {
     "speaker": "男孩",
     "text": "再乘上 alpha=(1,1,1) 和標籤 y=(-1, +1, +1)：分數是負 1 加 4 加 4 等於正 7！"
    },
    {
     "speaker": "老師",
     "text": "取正負號 sgn(+7) 等於正 1！你完全沒算過六維 phi 向量就完成高維空間分類，這就是核技巧的威力！"
    },
    {
     "speaker": "老師",
     "text": "拿分關鍵提示：(c) 小題有 1 分專門給「把求和符號從內積裡提出來」的推導步驟，千萬別直接跳答案！算分數時小心 y1 是負 1，正負號看清楚再相加。"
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
       "end": 1.436,
       "text": "第三小題前半："
      },
      {
       "start": 1.436,
       "end": 8.115,
       "text": "把 w 等於求和 alpha_j y_j phi(x_j) 代進內積，"
      },
      {
       "start": 8.115,
       "end": 10.977,
       "text": "利用內積線性把求和符號提出來，"
      },
      {
       "start": 10.977,
       "end": 14.412,
       "text": "裡面的內積換成 kappa(x_j,"
      },
      {
       "start": 14.412,
       "end": 17.847,
       "text": "x)，這一行一定要寫出來拿 1 分！"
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
       "end": 3.865,
       "text": "後半直接代入測試點 (1,1)！"
      },
      {
       "start": 3.815,
       "end": 7.086,
       "text": "三個核值分別是：對 x1(0,"
      },
      {
       "start": 7.086,
       "end": 10.138,
       "text": "0) 是 1 平方等於 1；"
      },
      {
       "start": 10.138,
       "end": 11.665,
       "text": "對 x2(1,"
      },
      {
       "start": 11.665,
       "end": 15.59,
       "text": "0) 是 (1+1) 平方等於 4；"
      },
      {
       "start": 15.59,
       "end": 17.116,
       "text": "對 x3(0,"
      },
      {
       "start": 17.116,
       "end": 21.259,
       "text": "1) 也是 (1+1) 平方等於 4。"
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
       "end": 3.205,
       "text": "再乘上 alpha=(1,1,"
      },
      {
       "start": 3.205,
       "end": 7.344,
       "text": "1) 和標籤 y=(-1,+1,+1)："
      },
      {
       "start": 7.344,
       "end": 11.691,
       "text": "分數是負 1 加 4 加 4 等於正 7！"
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
       "end": 3.774,
       "text": "取正負號 sgn(+7) 等於正 1！"
      },
      {
       "start": 3.724,
       "end": 8.542,
       "text": "你完全沒算過六維 phi 向量就完成高維空間分類，"
      },
      {
       "start": 8.542,
       "end": 10.469,
       "text": "這就是核技巧的威力！"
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
       "end": 1.294,
       "text": "拿分關鍵提示："
      },
      {
       "start": 1.294,
       "end": 7.095,
       "text": "(c) 小題有 1 分專門給「把求和符號從內積裡提出來」的推導步驟，"
      },
      {
       "start": 7.095,
       "end": 8.631,
       "text": "千萬別直接跳答案！"
      },
      {
       "start": 8.581,
       "end": 11.76,
       "text": "算分數時小心 y1 是負 1，"
      },
      {
       "start": 11.76,
       "end": 13.88,
       "text": "正負號看清楚再相加。"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 4｜(d) 邏輯歸結第一步：轉 CNF＋加入目標否定 ~R",
   "code": {
    "add": [
     "30-39"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "最後四分是邏輯歸結反證法，步驟非常固定！先把所有箭頭換成「非左或右」，因為 A 推 B 等價於非 A 或 B。"
    },
    {
     "speaker": "男孩",
     "text": "所以 P 推 Q 變成「非 P 或 Q」；Q 推 R 變成「非 Q 或 R」；原本的 P 或 S 和 非 S 已經是 CNF 不用改！"
    },
    {
     "speaker": "老師",
     "text": "對！最容易忘記的是第五條：因為歸結法是「反證法」，我們要證明 R，就必須把「目標的否定：非 R」加進子句集合裡！"
    },
    {
     "speaker": "老師",
     "text": "CNF 轉換口訣：見到箭頭 A 到 B 就改成 非A 或 B！而且反證法一定要記得把「要證明結論的否定 非R」放進去，沒放 非R 就永遠推不出空子句！"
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
       "end": 4.738,
       "text": "最後四分是邏輯歸結反證法，步驟非常固定！"
      },
      {
       "start": 4.688,
       "end": 7.294,
       "text": "先把所有箭頭換成「非左或右」，"
      },
      {
       "start": 7.294,
       "end": 10.768,
       "text": "因為 A 推 B 等價於非 A 或 B。"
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
       "end": 3.774,
       "text": "所以 P 推 Q 變成「非 P 或 Q」；"
      },
      {
       "start": 3.774,
       "end": 6.923,
       "text": "Q 推 R 變成「非 Q 或 R」；"
      },
      {
       "start": 6.923,
       "end": 9.022,
       "text": "原本的 P 或 S 和,"
      },
      {
       "start": 9.022,
       "end": 11.821,
       "text": "非 S 已經是 CNF 不用改！"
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
       "end": 1.014,
       "text": "對！"
      },
      {
       "start": 0.964,
       "end": 2.889,
       "text": "最容易忘記的是第五條："
      },
      {
       "start": 2.889,
       "end": 6.39,
       "text": "因為歸結法是「反證法」，我們要證明 R，"
      },
      {
       "start": 6.39,
       "end": 8.316,
       "text": "就必須把「目標的否定："
      },
      {
       "start": 8.316,
       "end": 10.417,
       "text": "非 R」加進子句集合裡！"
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
       "end": 1.775,
       "text": "CNF 轉換口訣："
      },
      {
       "start": 1.775,
       "end": 4.567,
       "text": "見到箭頭 A 到 B 就改成,"
      },
      {
       "start": 4.567,
       "end": 5.87,
       "text": "非A 或 B！"
      },
      {
       "start": 5.82,
       "end": 10.183,
       "text": "而且反證法一定要記得把「要證明結論的否定,"
      },
      {
       "start": 10.183,
       "end": 12.26,
       "text": "非R」放進去，沒放,"
      },
      {
       "start": 12.26,
       "end": 14.961,
       "text": "非R 就永遠推不出空子句！"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 5｜(d) 四步歸結消元推出空子句 □，反證大功告成！",
   "code": {
    "add": [
     "40-45"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "現在開始像骨牌一樣，找一正一負互相消掉！"
    },
    {
     "speaker": "男孩",
     "text": "第一步：拿 (P 或 S) 跟 (非 S) 消掉 S，推出 P！第二步：拿 P 跟 (非 P 或 Q) 消掉 P，推出 Q！"
    },
    {
     "speaker": "老師",
     "text": "第三步：拿 Q 跟 (非 Q 或 R) 消掉 Q，推出 R！第四步：拿剛推出的 R 跟目標否定 (非 R) 對消，兩個都消光光，得出空子句方塊 □！"
    },
    {
     "speaker": "老師",
     "text": "最後補上一句結論：加入非 R 導致矛盾，因此原知識庫必然蘊含 R！恭喜你，把整份模擬卷六大題從頭到尾、一步不跳全部學會了，明天上場放輕鬆，照著這套思考流程穩穩拿高分！"
    },
    {
     "speaker": "老師",
     "text": "歸結排版提示：每一步寫清楚「由 C3 與 C4 歸結得 C6: P」，像走樓梯一樣把編號標好，最後寫出空子句方塊 空子句 並補一句「導致矛盾，故 KB 蘊含 R」，閱卷老師直接給滿分！"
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
       "end": 4.451,
       "text": "現在開始像骨牌一樣，找一正一負互相消掉！"
      }
     ]
    },
    {
     "src": "audio/s05_l02.mp3",
     "speaker": "男孩",
     "voice": "zh-CN-YunxiaNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 0.95,
       "text": "第一步："
      },
      {
       "start": 0.95,
       "end": 5.837,
       "text": "拿 (P 或 S) 跟 (非 S) 消掉 S，"
      },
      {
       "start": 5.837,
       "end": 6.899,
       "text": "推出 P！"
      },
      {
       "start": 6.849,
       "end": 7.646,
       "text": "第二步："
      },
      {
       "start": 7.646,
       "end": 11.829,
       "text": "拿 P 跟 (非 P 或 Q) 消掉 P，"
      },
      {
       "start": 11.829,
       "end": 12.826,
       "text": "推出 Q！"
      }
     ]
    },
    {
     "src": "audio/s05_l03.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 0.758,
       "text": "第三步："
      },
      {
       "start": 0.758,
       "end": 4.214,
       "text": "拿 Q 跟 (非 Q 或 R) 消掉 Q，"
      },
      {
       "start": 4.214,
       "end": 5.037,
       "text": "推出 R！"
      },
      {
       "start": 4.987,
       "end": 5.701,
       "text": "第四步："
      },
      {
       "start": 5.701,
       "end": 9.805,
       "text": "拿剛推出的 R 跟目標否定 (非 R) 對消，"
      },
      {
       "start": 9.805,
       "end": 12.839,
       "text": "兩個都消光光，得出空子句方塊 □！"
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
       "end": 3.85,
       "text": "最後補上一句結論：加入非 R 導致矛盾，"
      },
      {
       "start": 3.85,
       "end": 6.287,
       "text": "因此原知識庫必然蘊含 R！"
      },
      {
       "start": 6.237,
       "end": 10.31,
       "text": "恭喜你，把整份模擬卷六大題從頭到尾、"
      },
      {
       "start": 10.31,
       "end": 14.384,
       "text": "一步不跳全部學會了，明天上場放輕鬆，"
      },
      {
       "start": 14.384,
       "end": 17.552,
       "text": "照著這套思考流程穩穩拿高分！"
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
       "end": 1.363,
       "text": "歸結排版提示："
      },
      {
       "start": 1.363,
       "end": 5.694,
       "text": "每一步寫清楚「由 C3 與 C4 歸結得 C6:"
      },
      {
       "start": 5.694,
       "end": 8.401,
       "text": "P」，像走樓梯一樣把編號標好，"
      },
      {
       "start": 8.401,
       "end": 10.927,
       "text": "最後寫出空子句方塊,空子句,"
      },
      {
       "start": 10.927,
       "end": 12.732,
       "text": "並補一句「導致矛盾，"
      },
      {
       "start": 12.732,
       "end": 14.717,
       "text": "故 KB 蘊含 R」，"
      },
      {
       "start": 14.717,
       "end": 16.521,
       "text": "閱卷老師直接給滿分！"
      }
     ]
    }
   ]
  }
 ]
};
