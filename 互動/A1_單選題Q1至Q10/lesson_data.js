window.LESSON = {
 "title": "Part A1｜單選題 Q1–Q10（一題一題不跳步實戰）",
 "subtitle": "10 大考綱必考單選：讀題 → 抓陷阱 → 代入算式 → 電腦點選提交・男老師×男孩對話＋考場提示",
 "voice": "zh-CN-YunyangNeural",
 "rate": "-4%",
 "bpm": 104,
 "theme": {
  "accent": "#0ea5e9"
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
  "start": "開始練單選題",
  "prev": "上一題",
  "replay": "重播這題",
  "next": "下一題",
  "done": "完成 Q1–Q10",
  "restart": "再看一次",
  "step": "題目",
  "paused": "暫停中・確認選對選項後按「下一題」",
  "finished": "Part A1 單選題 20 分全拿！",
  "finishedSub": "你已把 10 題單選的概念陷阱與計算公式全部練熟，接下來攻破 A2 倫理多選！",
  "manual": "重點"
 },
 "codeTitle": "比賽電腦選擇題作答紀錄｜Part A1（Q1–Q10）",
 "code": [
  "=== Part A1: Single-Choice Questions (10 x 2 pts = 20 pts) ===",
  "",
  "[Q1] Data Preparation — One-Hot & StandardScaler -> 選 (B)",
  "  - 2,000 筆樣本數是干擾資訊！特徵欄數 = 4 (Weather) + 3 = 7 欄",
  "  - StandardScaler 只能 fit 在「訓練集」，再用同組均值/標準差轉測試集",
  "  - (若先全體 fit 再切分 => Data Leakage 資料洩漏！)",
  "",
  "[Q2] Regularization — L1 (Lasso) vs L2 (Ridge) -> 選 (B)",
  "  - L1 (||w||_1): 菱形約束在座標軸有尖角 -> 許多權重變「精確的 0」(稀疏/選特徵)",
  "  - L2 (||w||_2^2): 縮小權重但不易歸零 ; 增大 lambda 是降低過擬合",
  "",
  "[Q3] Decision Tree — Gini Impurity Reduction -> 選 (B) 0.08",
  "  - G_parent = 1 - (0.6^2 + 0.4^2) = 1 - (0.36 + 0.16) = 0.48",
  "  - G_left   = 1 - (0.8^2 + 0.2^2) = 1 - (0.64 + 0.04) = 0.32",
  "  - G_right  = 1 - (0.4^2 + 0.6^2) = 1 - (0.16 + 0.36) = 0.48",
  "  - G_split  = 0.5*0.32 + 0.5*0.48 = 0.16 + 0.24 = 0.40",
  "  - Gain dG  = 0.48 - 0.40 = 0.08",
  "",
  "[Q4] AI Search — A* Admissibility & Consistency -> 選 (C)",
  "  - (A) 錯：可採納是 h(n) <= h*(n) (不高估)，寫反了！",
  "  - (B) 錯：h=0 時 A* 退化為 UCS，不是 DFS",
  "  - (C) 對：一致性 h(u) <= c(u,v)+h(v) 必蘊含可採納，保證圖搜尋最優",
  "",
  "[Q5] Logical Reasoning — Equivalent to ~(P -> Q) -> 選 (B) P ^ ~Q",
  "  - Step 1: (P -> Q) == (~P v Q)",
  "  - Step 2: ~(~P v Q) == P ^ ~Q  (德摩根律；唯一反例是 P 真且 Q 假)",
  "",
  "[Q6] CSP — Minimum Remaining Values (MRV) -> 選 (B)",
  "  - MRV (選變數)：挑剩餘合法值最少的「未賦值變數」(Fail-First)",
  "  - (A) 描寫的是 LCV (選值)：挑排除鄰居最少選擇的值，別搞混！",
  "",
  "[Q7] Unsupervised Learning — PCA -> 選 (B)",
  "  - 第一主成分 v1：投影後「資料方差最大」的方向 (最大特徵值對應特徵向量)",
  "",
  "[Q8] Deep Learning — CNN Output Dimension -> 選 (C) 16 x 16",
  "  - 公式：O = floor((I - K + 2P) / S) + 1",
  "  - 代入：I=32, K=5, P=2, S=2",
  "  - O = floor((32 - 5 + 4) / 2) + 1 = floor(31 / 2) + 1 = 15 + 1 = 16",
  "",
  "[Q9] Reinforcement Learning — Discounted Return -> 選 (B) 7.0",
  "  - 公式：G0 = R1 + gamma*R2 + gamma^2*R3",
  "  - 代入：4 + 0.5*(2) + (0.5^2)*(8) = 4 + 1 + 0.25*8 = 4 + 1 + 2 = 7.0",
  "",
  "[Q10] Recommender Systems — Brand-New Film -> 選 (C)",
  "  - 零評分新電影：協同過濾與 SVD 全無互動紀錄 => Item Cold-Start (物品冷啟動)",
  "  - 解法：利用類型/導演/簡介做 Content-Based Filtering (內容過濾)"
 ],
 "steps": [
  {
   "title": "Q1｜資料準備：One-Hot 欄數與防資料洩漏",
   "code": {
    "add": [
     "1-6"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "同學，現在進入 Part A 電腦選擇題！第一題讀題：有 2000 筆樣本、1 個有 4 種取值的 Weather 類別特徵、加 3 個數值特徵。"
    },
    {
     "speaker": "男孩",
     "text": "那 2000 筆樣本會讓欄位變成 2003 欄嗎？"
    },
    {
     "speaker": "老師",
     "text": "抓到干擾項了！2000 是「列數」不是欄數！Weather 做 One-Hot 變 4 欄，加 3 個數值特徵一共 7 欄。再來 StandardScaler 必須只在「訓練集」fit，否則測試集資訊偷跑進去就叫資料洩漏！所以選 B。"
    },
    {
     "speaker": "老師",
     "text": "考場小提示：看到超大樣本數（例如 2000 筆、5000 筆）先冷靜！One-Hot 欄數只看「類別種類數」，跟幾筆資料完全無關；標準化口訣就是「訓練集 fit，測試集只 transform」。"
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
       "end": 0.588,
       "text": "同學，"
      },
      {
       "start": 0.588,
       "end": 3.514,
       "text": "現在進入 Part A 電腦選擇題！"
      },
      {
       "start": 3.464,
       "end": 5.869,
       "text": "第一題讀題：有 2000 筆樣本、"
      },
      {
       "start": 5.869,
       "end": 9.406,
       "text": "1 個有 4 種取值的 Weather 類別特徵、"
      },
      {
       "start": 9.406,
       "end": 10.82,
       "text": "加 3 個數值特徵。"
      }
     ]
    },
    {
     "src": "audio/s01_l02.mp3",
     "speaker": "男孩",
     "voice": "zh-CN-YunxiaNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 4.659,
       "text": "那 2000 筆樣本會讓欄位變成 2003 欄嗎？"
      }
     ]
    },
    {
     "src": "audio/s01_l03.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.938,
       "text": "抓到干擾項了！"
      },
      {
       "start": 1.888,
       "end": 4.427,
       "text": "2000 是「列數」不是欄數！"
      },
      {
       "start": 4.427,
       "end": 7.411,
       "text": "Weather 做 One-Hot 變 4 欄，"
      },
      {
       "start": 7.411,
       "end": 9.401,
       "text": "加 3 個數值特徵一共 7 欄。"
      },
      {
       "start": 9.401,
       "end": 14.154,
       "text": "再來 StandardScaler 必須只在「訓練集」fit，"
      },
      {
       "start": 14.154,
       "end": 16.914,
       "text": "否則測試集資訊偷跑進去就叫資料洩漏！"
      },
      {
       "start": 16.914,
       "end": 18.477,
       "text": "所以選 B。"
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
       "end": 1.145,
       "text": "考場小提示："
      },
      {
       "start": 1.145,
       "end": 4.28,
       "text": "看到超大樣本數（例如 2000 筆、"
      },
      {
       "start": 4.28,
       "end": 6.196,
       "text": "5000 筆）先冷靜！"
      },
      {
       "start": 6.146,
       "end": 9.124,
       "text": "One-Hot 欄數只看「類別種類數」，"
      },
      {
       "start": 9.124,
       "end": 10.613,
       "text": "跟幾筆資料完全無關；"
      },
      {
       "start": 10.613,
       "end": 12.995,
       "text": "標準化口訣就是「訓練集 fit，"
      },
      {
       "start": 12.995,
       "end": 15.378,
       "text": "測試集只 transform」。"
      }
     ]
    }
   ]
  },
  {
   "title": "Q2｜正則化：L1（Lasso）對比 L2（Ridge）",
   "code": {
    "add": [
     "7-10"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第二題比較 L1 Lasso 和 L2 Ridge 正則化。記住一個視覺口訣：L1 的約束是菱形，在座標軸上有尖角，最容易把不重要的權重壓成「精確的 0」！"
    },
    {
     "speaker": "男孩",
     "text": "權重變 0 就等於自動幫我們做特徵選擇、產生稀疏解，所以正確答案是 B！"
    },
    {
     "speaker": "老師",
     "text": "沒錯！順便排除 C 和 D：增大 lambda 是抑制過擬合（降低方差、增加偏差），lambda 等於 0 反而容易過擬合。"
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
       "end": 4.23,
       "text": "第二題比較 L1 Lasso 和 L2 Ridge 正則化。"
      },
      {
       "start": 4.18,
       "end": 7.777,
       "text": "記住一個視覺口訣：L1 的約束是菱形，"
      },
      {
       "start": 7.777,
       "end": 9.481,
       "text": "在座標軸上有尖角，"
      },
      {
       "start": 9.481,
       "end": 13.268,
       "text": "最容易把不重要的權重壓成「精確的 0」！"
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
       "end": 4.781,
       "text": "權重變 0 就等於自動幫我們做特徵選擇、"
      },
      {
       "start": 4.781,
       "end": 8.527,
       "text": "產生稀疏解，所以正確答案是 B！"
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
       "end": 1.209,
       "text": "沒錯！"
      },
      {
       "start": 1.159,
       "end": 2.858,
       "text": "順便排除 C 和 D："
      },
      {
       "start": 2.858,
       "end": 6.257,
       "text": "增大 lambda 是抑制過擬合（降低方差、"
      },
      {
       "start": 6.257,
       "end": 7.184,
       "text": "增加偏差），"
      },
      {
       "start": 7.184,
       "end": 10.273,
       "text": "lambda 等於 0 反而容易過擬合。"
      }
     ]
    }
   ]
  },
  {
   "title": "Q3｜決策樹：不跳步手算 Gini 不純度增益",
   "code": {
    "add": [
     "11-17"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第三題是計算單選！父節點 10 筆（6 正 4 負），拆成左 5 筆（4 正 1 負）和右 5 筆（2 正 3 負）。我們一步步代入 Gini 公式 1 減去機率平方和！"
    },
    {
     "speaker": "男孩",
     "text": "父節點是 1 減 0.6 平方加 0.4 平方，1 減 0.52 等於 0.48。左節點 4/5 是 0.8、1/5 是 0.2，1 減 0.68 等於 0.32！"
    },
    {
     "speaker": "老師",
     "text": "右節點 2/5 是 0.4、3/5 是 0.6，跟父節點比例對稱也是 0.48！左右各佔一半，加權平均是 0.5 乘 0.32 加 0.5 乘 0.48 等於 0.40。下降量 0.48 減 0.40 等於 0.08，果斷選 B！"
    },
    {
     "speaker": "老師",
     "text": "速算提示：算 Gini 時先看對稱性！像這題右節點 2 比 3 跟父節點 6 比 4 比例完全一樣，可以直接抄 0.48，省掉一次計算！"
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
       "end": 2.316,
       "text": "第三題是計算單選！"
      },
      {
       "start": 2.266,
       "end": 4.834,
       "text": "父節點 10 筆（6 正 4 負），"
      },
      {
       "start": 4.834,
       "end": 9.401,
       "text": "拆成左 5 筆（4 正 1 負）和右 5 筆（2 正 3 負）。"
      },
      {
       "start": 9.401,
       "end": 13.672,
       "text": "我們一步步代入 Gini 公式 1 減去機率平方和！"
      }
     ]
    },
    {
     "src": "audio/s03_l02.mp3",
     "speaker": "男孩",
     "voice": "zh-CN-YunxiaNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 4.446,
       "text": "父節點是 1 減 0.6 平方加 0.4 平方，"
      },
      {
       "start": 4.446,
       "end": 7.524,
       "text": "1 減 0.52 等於 0.48。"
      },
      {
       "start": 7.474,
       "end": 10.199,
       "text": "左節點 4/5 是 0.8、"
      },
      {
       "start": 10.199,
       "end": 12.146,
       "text": "1/5 是 0.2，"
      },
      {
       "start": 12.146,
       "end": 15.456,
       "text": "1 減 0.68 等於 0.32！"
      }
     ]
    },
    {
     "src": "audio/s03_l03.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 2.726,
       "text": "右節點 2/5 是 0.4、"
      },
      {
       "start": 2.726,
       "end": 4.601,
       "text": "3/5 是 0.6，"
      },
      {
       "start": 4.601,
       "end": 7.602,
       "text": "跟父節點比例對稱也是 0.48！"
      },
      {
       "start": 7.552,
       "end": 8.79,
       "text": "左右各佔一半，"
      },
      {
       "start": 8.79,
       "end": 15.508,
       "text": "加權平均是 0.5 乘 0.32 加 0.5 乘 0.48 等於 0.40。"
      },
      {
       "start": 15.508,
       "end": 19.747,
       "text": "下降量 0.48 減 0.40 等於 0.08，"
      },
      {
       "start": 19.747,
       "end": 20.807,
       "text": "果斷選 B！"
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
       "end": 3.566,
       "text": "速算提示：算 Gini 時先看對稱性！"
      },
      {
       "start": 3.516,
       "end": 8.582,
       "text": "像這題右節點 2 比 3 跟父節點 6 比 4 比例完全一樣，"
      },
      {
       "start": 8.582,
       "end": 11.523,
       "text": "可以直接抄 0.48，省掉一次計算！"
      }
     ]
    }
   ]
  },
  {
   "title": "Q4｜A* 搜尋：可採納與一致性的概念陷阱",
   "code": {
    "add": [
     "18-22"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第四題考 A 星啟發式觀念，我們用刪去法一個個戳破陷阱！"
    },
    {
     "speaker": "男孩",
     "text": "A 寫 h(n) 大於等於 h*(n)，可是可採納應該是不高估、小於等於才對，所以 A 錯！B 說 h=0 會變 DFS，也不對，f=g 應該是均一成本搜尋 UCS！"
    },
    {
     "speaker": "老師",
     "text": "超精準！看 C：若每條邊滿足三角不等式 h(u) 小於等於邊代價加 h(v) 且終點為 0，就叫「一致」，一致性一定保證可採納，而且讓 A 星圖搜尋最優，所以選 C！"
    },
    {
     "speaker": "老師",
     "text": "考場避坑提示：口訣「可採納不高估（h 小於等於 h*），一致看單邊（h(u) 小於等於 c + h(v)）」。只要記住一致必蘊含可採納，這類概念單選十秒秒殺！"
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
       "end": 2.914,
       "text": "第四題考 A 星啟發式觀念，"
      },
      {
       "start": 2.914,
       "end": 5.727,
       "text": "我們用刪去法一個個戳破陷阱！"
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
       "end": 4.443,
       "text": "A 寫 h(n) 大於等於 h*(n)，"
      },
      {
       "start": 4.443,
       "end": 8.569,
       "text": "可是可採納應該是不高估、小於等於才對，"
      },
      {
       "start": 8.569,
       "end": 10.089,
       "text": "所以 A 錯！"
      },
      {
       "start": 10.039,
       "end": 14.499,
       "text": "B 說 h=0 會變 DFS，也不對，"
      },
      {
       "start": 14.499,
       "end": 18.724,
       "text": "f=g 應該是均一成本搜尋 UCS！"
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
       "end": 1.482,
       "text": "超精準！"
      },
      {
       "start": 1.432,
       "end": 2.161,
       "text": "看 C："
      },
      {
       "start": 2.161,
       "end": 9.089,
       "text": "若每條邊滿足三角不等式 h(u) 小於等於邊代價加 h(v) 且終點為 0，"
      },
      {
       "start": 9.089,
       "end": 12.37,
       "text": "就叫「一致」，一致性一定保證可採納，"
      },
      {
       "start": 12.37,
       "end": 15.833,
       "text": "而且讓 A 星圖搜尋最優，所以選 C！"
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
       "end": 1.328,
       "text": "考場避坑提示："
      },
      {
       "start": 1.328,
       "end": 5.013,
       "text": "口訣「可採納不高估（h 小於等於 h*），"
      },
      {
       "start": 5.013,
       "end": 9.751,
       "text": "一致看單邊（h(u) 小於等於 c + h(v)）」。"
      },
      {
       "start": 9.701,
       "end": 12.571,
       "text": "只要記住一致必蘊含可採納，"
      },
      {
       "start": 12.571,
       "end": 15.0,
       "text": "這類概念單選十秒秒殺！"
      }
     ]
    }
   ]
  },
  {
   "title": "Q5｜命題邏輯：求 ¬(P → Q) 的邏輯等價式",
   "code": {
    "add": [
     "23-26"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第五題問哪個式子等價於「否定（若 P 則 Q）」。這題一定要背一個黃金換算：P 推 Q 等價於「非 P 或 Q」。"
    },
    {
     "speaker": "男孩",
     "text": "外面再加一個否定，用德摩根律把或變成且、裡外各加否定，非非 P 變 P，Q 變非 Q，所以是 P 且非 Q！"
    },
    {
     "speaker": "老師",
     "text": "也可以用生活直覺秒驗：「如果下雨就帶傘」這句話什麼時候是騙人的？只有「下雨了（P 真）卻沒帶傘（Q 假）」！所以選 B！"
    },
    {
     "speaker": "老師",
     "text": "驗算小提示：邏輯等價忘記德摩根律沒關係，直接代四組真值表，找唯一讓 P 推 Q 為假的組合（P 真、Q 假），馬上驗證答案就是 P 且非 Q！"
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
       "end": 4.099,
       "text": "第五題問哪個式子等價於「否定（若 P 則 Q）」。"
      },
      {
       "start": 4.049,
       "end": 6.202,
       "text": "這題一定要背一個黃金換算："
      },
      {
       "start": 6.202,
       "end": 9.349,
       "text": "P 推 Q 等價於「非 P 或 Q」。"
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
       "end": 4.518,
       "text": "外面再加一個否定，用德摩根律把或變成且、"
      },
      {
       "start": 4.518,
       "end": 8.053,
       "text": "裡外各加否定，非非 P 變 P，"
      },
      {
       "start": 8.053,
       "end": 12.029,
       "text": "Q 變非 Q，所以是 P 且非 Q！"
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
       "end": 2.079,
       "text": "也可以用生活直覺秒驗："
      },
      {
       "start": 2.079,
       "end": 5.857,
       "text": "「如果下雨就帶傘」這句話什麼時候是騙人的？"
      },
      {
       "start": 5.807,
       "end": 9.31,
       "text": "只有「下雨了（P 真）卻沒帶傘（Q 假）」！"
      },
      {
       "start": 9.31,
       "end": 10.846,
       "text": "所以選 B！"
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
       "end": 3.915,
       "text": "驗算小提示：邏輯等價忘記德摩根律沒關係，"
      },
      {
       "start": 3.915,
       "end": 5.632,
       "text": "直接代四組真值表，"
      },
      {
       "start": 5.632,
       "end": 9.638,
       "text": "找唯一讓 P 推 Q 為假的組合（P 真、"
      },
      {
       "start": 9.638,
       "end": 10.592,
       "text": "Q 假），"
      },
      {
       "start": 10.592,
       "end": 13.644,
       "text": "馬上驗證答案就是 P 且非 Q！"
      }
     ]
    }
   ]
  },
  {
   "title": "Q6｜CSP 回溯搜尋：別把 MRV 和 LCV 搞混！",
   "code": {
    "add": [
     "27-30"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第六題問 CSP 的 MRV（最小剩餘值）啟發式是做什麼的？這題最大的干擾選項是 A！"
    },
    {
     "speaker": "男孩",
     "text": "A 說的是挑選「值」，B 說的是挑選「變數」，哪個才是 MRV？"
    },
    {
     "speaker": "老師",
     "text": "記住：MRV 是「選變數」的策略，優先挑剩餘合法值最少的變數，早點撞牆早點回溯（Fail-First）；而 A 是「選值」的 LCV！認清這兩個詞，立刻選 B！"
    },
    {
     "speaker": "老師",
     "text": "關鍵字提示：英文題看到 variable（變數）就想 MRV；看到 value（值）就想 LCV，一字之差千萬別看錯！"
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
       "end": 5.74,
       "text": "第六題問 CSP 的 MRV（最小剩餘值）啟發式是做什麼的？"
      },
      {
       "start": 5.69,
       "end": 8.438,
       "text": "這題最大的干擾選項是 A！"
      }
     ]
    },
    {
     "src": "audio/s06_l02.mp3",
     "speaker": "男孩",
     "voice": "zh-CN-YunxiaNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 2.303,
       "text": "A 說的是挑選「值」，"
      },
      {
       "start": 2.303,
       "end": 4.706,
       "text": "B 說的是挑選「變數」，"
      },
      {
       "start": 4.706,
       "end": 6.508,
       "text": "哪個才是 MRV？"
      }
     ]
    },
    {
     "src": "audio/s06_l03.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 2.866,
       "text": "記住：MRV 是「選變數」的策略，"
      },
      {
       "start": 2.866,
       "end": 5.144,
       "text": "優先挑剩餘合法值最少的變數，"
      },
      {
       "start": 5.144,
       "end": 8.56,
       "text": "早點撞牆早點回溯（Fail-First）；"
      },
      {
       "start": 8.56,
       "end": 11.001,
       "text": "而 A 是「選值」的 LCV！"
      },
      {
       "start": 10.951,
       "end": 13.776,
       "text": "認清這兩個詞，立刻選 B！"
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
       "end": 1.095,
       "text": "關鍵字提示："
      },
      {
       "start": 1.095,
       "end": 5.239,
       "text": "英文題看到 variable（變數）就想 MRV；"
      },
      {
       "start": 5.239,
       "end": 8.223,
       "text": "看到 value（值）就想 LCV，"
      },
      {
       "start": 8.223,
       "end": 9.881,
       "text": "一字之差千萬別看錯！"
      }
     ]
    }
   ]
  },
  {
   "title": "Q7｜非監督式學習：PCA 第一主成分代表什麼？",
   "code": {
    "add": [
     "31-33"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第七題考 PCA 主成分分析。想想我們幫高維資料拍照壓扁到低維時，最希望保留什麼？"
    },
    {
     "speaker": "男孩",
     "text": "最希望資料點散得越開越好、不要全部糊在一起，也就是投影後的「方差最大」！"
    },
    {
     "speaker": "老師",
     "text": "答對了！PCA 第一主成分就是令投影方差最大的單位方向，數學上對應協方差矩陣「最大特徵值」的特徵向量，直接選 B！"
    },
    {
     "speaker": "老師",
     "text": "考場直覺提示：把 PCA 想成「找最好拍的攝影角度」，讓所有點在照片上拉得最開（方差最大），對應最大特徵值！"
    }
   ],
   "audio": [
    {
     "src": "audio/s07_l01.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 3.162,
       "text": "第七題考 PCA 主成分分析。"
      },
      {
       "start": 3.112,
       "end": 6.808,
       "text": "想想我們幫高維資料拍照壓扁到低維時，"
      },
      {
       "start": 6.808,
       "end": 8.451,
       "text": "最希望保留什麼？"
      }
     ]
    },
    {
     "src": "audio/s07_l02.mp3",
     "speaker": "男孩",
     "voice": "zh-CN-YunxiaNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 2.851,
       "text": "最希望資料點散得越開越好、"
      },
      {
       "start": 2.851,
       "end": 4.756,
       "text": "不要全部糊在一起，"
      },
      {
       "start": 4.756,
       "end": 7.719,
       "text": "也就是投影後的「方差最大」！"
      }
     ]
    },
    {
     "src": "audio/s07_l03.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.339,
       "text": "答對了！"
      },
      {
       "start": 1.289,
       "end": 5.817,
       "text": "PCA 第一主成分就是令投影方差最大的單位方向，"
      },
      {
       "start": 5.817,
       "end": 10.157,
       "text": "數學上對應協方差矩陣「最大特徵值」的特徵向量，"
      },
      {
       "start": 10.157,
       "end": 11.289,
       "text": "直接選 B！"
      }
     ]
    },
    {
     "src": "audio/s07_l04.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.456,
       "text": "考場直覺提示："
      },
      {
       "start": 1.456,
       "end": 5.329,
       "text": "把 PCA 想成「找最好拍的攝影角度」，"
      },
      {
       "start": 5.329,
       "end": 9.009,
       "text": "讓所有點在照片上拉得最開（方差最大），"
      },
      {
       "start": 9.009,
       "end": 10.558,
       "text": "對應最大特徵值！"
      }
     ]
    }
   ]
  },
  {
   "title": "Q8｜深度學習：一步代入 CNN 輸出尺寸公式",
   "code": {
    "add": [
     "34-38"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第八題考 CNN 卷積輸出維度！背熟必考公式：O 等於「I 減 K 加 2P，除以 S，向下取整，再加 1」。"
    },
    {
     "speaker": "男孩",
     "text": "代入題目數字：I=32、K=5、P=2、S=2。分子是 32 減 5 加 4 等於 31！"
    },
    {
     "speaker": "老師",
     "text": "31 除以步長 2 是 15.5，向下取整變成 15，千萬別忘記最後的「加 1」：15 加 1 等於 16！輸出是 16 乘 16，選 C！"
    },
    {
     "speaker": "老師",
     "text": "避坑大提示：CNN 輸出公式 90% 的同學都錯在忘記最後的「加 1」！算完向下取整之後，心裡默念一次「加一」，這 2 分絕不丟！"
    }
   ],
   "audio": [
    {
     "src": "audio/s08_l01.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 3.149,
       "text": "第八題考 CNN 卷積輸出維度！"
      },
      {
       "start": 3.099,
       "end": 4.312,
       "text": "背熟必考公式："
      },
      {
       "start": 4.312,
       "end": 7.084,
       "text": "O 等於「I 減 K 加 2P，"
      },
      {
       "start": 7.084,
       "end": 9.857,
       "text": "除以 S，向下取整，再加 1」。"
      }
     ]
    },
    {
     "src": "audio/s08_l02.mp3",
     "speaker": "男孩",
     "voice": "zh-CN-YunxiaNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 5.744,
       "text": "代入題目數字：I=32、K=5、P=2、"
      },
      {
       "start": 5.744,
       "end": 6.873,
       "text": "S=2。"
      },
      {
       "start": 6.823,
       "end": 11.276,
       "text": "分子是 32 減 5 加 4 等於 31！"
      }
     ]
    },
    {
     "src": "audio/s08_l03.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 2.884,
       "text": "31 除以步長 2 是 15.5，"
      },
      {
       "start": 2.884,
       "end": 4.522,
       "text": "向下取整變成 15，"
      },
      {
       "start": 4.522,
       "end": 6.814,
       "text": "千萬別忘記最後的「加 1」："
      },
      {
       "start": 6.814,
       "end": 8.943,
       "text": "15 加 1 等於 16！"
      },
      {
       "start": 8.893,
       "end": 11.888,
       "text": "輸出是 16 乘 16，選 C！"
      }
     ]
    },
    {
     "src": "audio/s08_l04.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.144,
       "text": "避坑大提示："
      },
      {
       "start": 1.144,
       "end": 6.365,
       "text": "CNN 輸出公式 90% 的同學都錯在忘記最後的「加 1」！"
      },
      {
       "start": 6.315,
       "end": 9.826,
       "text": "算完向下取整之後，心裡默念一次「加一」，"
      },
      {
       "start": 9.826,
       "end": 11.406,
       "text": "這 2 分絕不丟！"
      }
     ]
    }
   ]
  },
  {
   "title": "Q9｜強化學習：逐步代入計算折扣回報 G0",
   "code": {
    "add": [
     "39-42"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第九題算 3 步回合的總折扣回報 G0：回報依序是 4、2、8，折扣因子 gamma 等於 0.5。"
    },
    {
     "speaker": "男孩",
     "text": "代入公式：第一步 4 不打折；第二步 2 乘 0.5 等於 1；第三步 8 乘 0.5 平方（也就是 0.25）等於 2！"
    },
    {
     "speaker": "老師",
     "text": "三項相加 4 加 1 加 2 等於 7.0！清清楚楚完全不會錯，選 B！"
    },
    {
     "speaker": "老師",
     "text": "驗算小提示：折扣回報也可以「從後往前倒算」：8 乘 0.5 加 2 等於 6，再乘 0.5 加 4 等於 7.0，倒著算不用算高次方更不容易錯！"
    }
   ],
   "audio": [
    {
     "src": "audio/s09_l01.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 3.674,
       "text": "第九題算 3 步回合的總折扣回報 G0："
      },
      {
       "start": 3.674,
       "end": 5.818,
       "text": "回報依序是 4、2、8，"
      },
      {
       "start": 5.818,
       "end": 9.034,
       "text": "折扣因子 gamma 等於 0.5。"
      }
     ]
    },
    {
     "src": "audio/s09_l02.mp3",
     "speaker": "男孩",
     "voice": "zh-CN-YunxiaNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 2.88,
       "text": "代入公式：第一步 4 不打折；"
      },
      {
       "start": 2.88,
       "end": 6.03,
       "text": "第二步 2 乘 0.5 等於 1；"
      },
      {
       "start": 6.03,
       "end": 11.404,
       "text": "第三步 8 乘 0.5 平方（也就是 0.25）等於 2！"
      }
     ]
    },
    {
     "src": "audio/s09_l03.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 3.722,
       "text": "三項相加 4 加 1 加 2 等於 7.0！"
      },
      {
       "start": 3.672,
       "end": 6.901,
       "text": "清清楚楚完全不會錯，選 B！"
      }
     ]
    },
    {
     "src": "audio/s09_l04.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.069,
       "text": "驗算小提示："
      },
      {
       "start": 1.069,
       "end": 3.654,
       "text": "折扣回報也可以「從後往前倒算」："
      },
      {
       "start": 3.654,
       "end": 6.399,
       "text": "8 乘 0.5 加 2 等於 6，"
      },
      {
       "start": 6.399,
       "end": 9.307,
       "text": "再乘 0.5 加 4 等於 7.0，"
      },
      {
       "start": 9.307,
       "end": 11.73,
       "text": "倒著算不用算高次方更不容易錯！"
      }
     ]
    }
   ]
  },
  {
   "title": "Q10｜推薦系統：零評分新電影與冷啟動問題",
   "code": {
    "add": [
     "43-46"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "單選最後一題！新電影剛上架「沒有任何人看過或評分」，但我們有類型、導演、演員跟簡介，該怎麼推薦？"
    },
    {
     "speaker": "男孩",
     "text": "沒有評分資料的話，協同過濾跟矩陣分解都沒辦法算相似度，這就是「物品冷啟動問題（Item Cold-Start）」！"
    },
    {
     "speaker": "老師",
     "text": "太棒了！這時候就必須靠電影本身的文字與標籤特徵來做「內容過濾（Content-Based Filtering）」，所以選 C！恭喜你，10 題單選 20 分全部拿下！"
    },
    {
     "speaker": "老師",
     "text": "考場關鍵字提示：題目只要出現「new user / new item / no ratings yet」，腦中立刻跳出「Cold-Start 冷啟動」，解法就是用 Metadata 做 Content-Based！"
    }
   ],
   "audio": [
    {
     "src": "audio/s10_l01.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.886,
       "text": "單選最後一題！"
      },
      {
       "start": 1.836,
       "end": 5.553,
       "text": "新電影剛上架「沒有任何人看過或評分」，"
      },
      {
       "start": 5.553,
       "end": 8.683,
       "text": "但我們有類型、導演、演員跟簡介，"
      },
      {
       "start": 8.683,
       "end": 9.857,
       "text": "該怎麼推薦？"
      }
     ]
    },
    {
     "src": "audio/s10_l02.mp3",
     "speaker": "男孩",
     "voice": "zh-CN-YunxiaNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.667,
       "text": "沒有評分資料的話，"
      },
      {
       "start": 1.667,
       "end": 4.801,
       "text": "協同過濾跟矩陣分解都沒辦法算相似度，"
      },
      {
       "start": 4.801,
       "end": 10.024,
       "text": "這就是「物品冷啟動問題（Item Cold-Start）」！"
      }
     ]
    },
    {
     "src": "audio/s10_l03.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.391,
       "text": "太棒了！"
      },
      {
       "start": 1.341,
       "end": 8.628,
       "text": "這時候就必須靠電影本身的文字與標籤特徵來做「內容過濾（Content-Based Filtering）」，"
      },
      {
       "start": 8.628,
       "end": 9.453,
       "text": "所以選 C！"
      },
      {
       "start": 9.453,
       "end": 12.969,
       "text": "恭喜你，10 題單選 20 分全部拿下！"
      }
     ]
    },
    {
     "src": "audio/s10_l04.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 0.998,
       "text": "考場關鍵字提示："
      },
      {
       "start": 0.998,
       "end": 6.048,
       "text": "題目只要出現「new user / new item / no ratings yet」，"
      },
      {
       "start": 6.048,
       "end": 8.629,
       "text": "腦中立刻跳出「Cold-Start 冷啟動」，"
      },
      {
       "start": 8.629,
       "end": 12.107,
       "text": "解法就是用 Metadata 做 Content-Based！"
      }
     ]
    }
   ]
  }
 ]
};
