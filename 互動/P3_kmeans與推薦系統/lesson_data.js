window.LESSON = {
 "title": "Problem 3｜k-means 分群與推薦系統（考場逐步實戰）",
 "subtitle": "讀題 → 平方距離速算 → 中心更新與收斂證明 → 餘弦相似度預測・男老師×男孩對話＋考場提示",
 "voice": "zh-CN-YunyangNeural",
 "rate": "-4%",
 "bpm": 102,
 "theme": {
  "accent": "#18a39a"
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
  "done": "完成第 3 題",
  "restart": "再看一次",
  "step": "步驟",
  "paused": "暫停中・請跟著寫好這步再按「下一步」",
  "finished": "Problem 3 滿分通關！",
  "finishedSub": "你已學會平方距離比大小、兩句話收斂證明、以及共同評分餘弦相似度！",
  "manual": "重點"
 },
 "codeTitle": "比賽作答紙｜Word 方程式 / LaTeX（Problem 3）",
 "code": [
  "=== Problem 3: k-means & Recommender Systems (12 pts) ===",
  "--- Part I: k-means (k=2) [8 pts] ---",
  "Points: P1(1,2), P2(2,1), P3(3,3), P4(5,4), P5(6,5), P6(4,6)",
  "Initial Centroids: theta_A0 = (1, 2) [P1],  theta_B0 = (4, 6) [P6]",
  "",
  "(a) First Assignment Step (compare squared distances first!) [3 pts]:",
  "  P1(1,2): dA^2 = 0^2+0^2 = 0  (dA=0.0000) | dB^2 = 3^2+4^2 = 25 (dB=5.0000) -> A",
  "  P2(2,1): dA^2 = 1^2+1^2 = 2  (dA=1.4142) | dB^2 = 2^2+5^2 = 29 (dB=5.3852) -> A",
  "  P3(3,3): dA^2 = 2^2+1^2 = 5  (dA=2.2361) | dB^2 = 1^2+3^2 = 10 (dB=3.1623) -> A",
  "  P4(5,4): dA^2 = 4^2+2^2 = 20 (dA=4.4721) | dB^2 = 1^2+2^2 = 5  (dB=2.2361) -> B",
  "  P5(6,5): dA^2 = 5^2+3^2 = 34 (dA=5.8310) | dB^2 = 2^2+1^2 = 5  (dB=2.2361) -> B",
  "  P6(4,6): dA^2 = 3^2+4^2 = 25 (dA=5.0000) | dB^2 = 0^2+0^2 = 0  (dB=0.0000) -> B",
  "  Cluster A = {P1, P2, P3}  |  Cluster B = {P4, P5, P6}",
  "",
  "(b) Centroid Update Formula & Convergence Check [3 pts]:",
  "  Formula: theta_{c,1} = (1 / |C_c|) * sum_{x in C_c} x",
  "  theta_A1 = ((1+2+3)/3, (2+1+3)/3) = (6/3, 6/3) = (2, 2)",
  "  theta_B1 = ((5+6+4)/3, (4+5+6)/3) = (15/3, 15/3) = (5, 5)",
  "  Re-assign check (squared distances to (2,2) vs (5,5)):",
  "    P1: 1<25 (A) | P2: 1<25 (A) | P3: 2<8 (A)",
  "    P4: 1<13 (B) | P5: 1<25 (B) | P6: 2<20 (B)",
  "  No point changes cluster => k-means has CONVERGED! (J: 17 -> 8)",
  "",
  "(c) Proof of Finite Termination [2 pts]:",
  "  Let J = sum_i ||x_i - theta_{c(i)}||^2 be total squared error.",
  "  1) Assignment moves each point to nearest centroid (J non-increasing);",
  "     Update sets centroid to cluster mean (minimizes sum of squares).",
  "     With fixed tie-breaking, every partition change STRICTLY decreases J.",
  "  2) Each partition has a unique J, so no partition can repeat.",
  "     Since at most k^n = 2^6 = 64 partitions exist, it MUST stop finitely.",
  "",
  "--- Part II: User-Based Collaborative Filtering [4 pts] ---",
  "Co-rated items {I1, I2, I3, I4} ONLY (NEVER plug 0 for '?'):",
  "  u1 = (4, 2, 2, 1) -> ||u1|| = sqrt(16+4+4+1) = sqrt(25) = 5",
  "  u2 = (4, 2, 1, 2) -> ||u2|| = sqrt(16+4+1+4) = sqrt(25) = 5",
  "  u3 = (1, 2, 2, 4) -> ||u3|| = sqrt(1+4+4+16) = sqrt(25) = 5",
  "Cosine Similarities [2 pts]:",
  "  sim(U1,U2) = (4*4 + 2*2 + 2*1 + 1*2)/(5*5) = (16+4+2+2)/25 = 24/25 = 0.9600",
  "  sim(U1,U3) = (4*1 + 2*2 + 2*2 + 1*4)/(5*5) = (4+4+4+4)/25  = 16/25 = 0.6400",
  "Weighted Prediction for I5 (r_{U2,I5}=5, r_{U3,I5}=2) [2 pts]:",
  "  r_hat(U1, I5) = (0.96*5 + 0.64*2) / (0.96 + 0.64)",
  "                = (4.80 + 1.28) / 1.60 = 6.08 / 1.60 = 3.8000"
 ],
 "steps": [
  {
   "title": "Step 1｜讀題與絕招：先比平方距離、最後再開根號",
   "code": {
    "add": [
     "1-5"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "我們來看 Problem 3！第一部分是 k-means 分群，共有六個二維點 P1 到 P6，初始中心 A 在 P1(1,2)，中心 B 在 P6(4,6)。"
    },
    {
     "speaker": "男孩",
     "text": "每個點都要算到 A 和 B 兩次開根號，六個點要開 12 次根號好花時間喔！"
    },
    {
     "speaker": "老師",
     "text": "教你考場省時絕招：因為開根號不改變大小順序，判斷歸哪一群時只要比「平方距離」就行！而且 P1 和 P6 本身就是中心，距離直接寫 0！"
    },
    {
     "speaker": "老師",
     "text": "考場省時提示：比較哪個中心比較近時，一律只算平方距離 d 平方！確定歸屬後，最後填表時才統一開根號保留 4 位小數，計算量直接砍半！"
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
       "end": 2.316,
       "text": "我們來看 Problem 3！"
      },
      {
       "start": 2.266,
       "end": 5.194,
       "text": "第一部分是 k-means 分群，"
      },
      {
       "start": 5.194,
       "end": 7.951,
       "text": "共有六個二維點 P1 到 P6，"
      },
      {
       "start": 7.951,
       "end": 10.879,
       "text": "初始中心 A 在 P1(1,2)，"
      },
      {
       "start": 10.879,
       "end": 13.464,
       "text": "中心 B 在 P6(4,6)。"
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
       "end": 4.055,
       "text": "每個點都要算到 A 和 B 兩次開根號，"
      },
      {
       "start": 4.055,
       "end": 7.615,
       "text": "六個點要開 12 次根號好花時間喔！"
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
       "end": 1.841,
       "text": "教你考場省時絕招："
      },
      {
       "start": 1.841,
       "end": 4.356,
       "text": "因為開根號不改變大小順序，"
      },
      {
       "start": 4.356,
       "end": 8.032,
       "text": "判斷歸哪一群時只要比「平方距離」就行！"
      },
      {
       "start": 7.982,
       "end": 11.434,
       "text": "而且 P1 和 P6 本身就是中心，"
      },
      {
       "start": 11.434,
       "end": 12.969,
       "text": "距離直接寫 0！"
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
       "end": 3.741,
       "text": "考場省時提示：比較哪個中心比較近時，"
      },
      {
       "start": 3.741,
       "end": 6.573,
       "text": "一律只算平方距離 d 平方！"
      },
      {
       "start": 6.523,
       "end": 7.714,
       "text": "確定歸屬後，"
      },
      {
       "start": 7.714,
       "end": 11.681,
       "text": "最後填表時才統一開根號保留 4 位小數，"
      },
      {
       "start": 11.681,
       "end": 13.268,
       "text": "計算量直接砍半！"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 2｜(a) 逐點代入座標算平方距離與歸屬",
   "code": {
    "add": [
     "6-13"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "我們一個點都不跳，一起算完六個點！P1(1,2) 到 A 是 0，到 B 是 (1-4)平方加(2-6)平方，9 加 16 等於 25，開根號剛好 5，歸 A。"
    },
    {
     "speaker": "老師",
     "text": "P2(2,1) 到 A 平方是 1 加 1 等於 2，到 B 是 4 加 25 等於 29，2 小於 29 歸 A。P3(3,3) 最靠近中間要小心算：到 A 是 4 加 1 等於 5，到 B 是 1 加 9 等於 10，5 小於 10 歸 A！"
    },
    {
     "speaker": "男孩",
     "text": "那 P4(5,4) 到 B 是 1 加 4 等於 5，P5(6,5) 到 B 是 4 加 1 等於 5，P6 到 B 是 0，全部都遠小於到 A，所以歸 B！"
    },
    {
     "speaker": "老師",
     "text": "完全正確！最後把開根號寫進表格（寫根號 2、根號 5 加上 4 位小數最保險），得到 A 群是 {P1, P2, P3}，B 群是 {P4, P5, P6}。"
    },
    {
     "speaker": "老師",
     "text": "表格驗算提示：P1 和 P6 本身就是初始中心，距離直接填 0；對稱距離 d(P1, P6) 和 d(P6, P1) 都是 5，算一次抄兩次！"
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
       "end": 3.318,
       "text": "我們一個點都不跳，一起算完六個點！"
      },
      {
       "start": 3.268,
       "end": 6.201,
       "text": "P1(1,2) 到 A 是 0，"
      },
      {
       "start": 6.201,
       "end": 10.235,
       "text": "到 B 是 (1-4)平方加(2-6)平方，"
      },
      {
       "start": 10.235,
       "end": 12.618,
       "text": "9 加 16 等於 25，"
      },
      {
       "start": 12.618,
       "end": 14.818,
       "text": "開根號剛好 5，歸 A。"
      }
     ]
    },
    {
     "src": "audio/s02_l02.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 0.892,
       "text": "P2(2,"
      },
      {
       "start": 0.892,
       "end": 4.374,
       "text": "1) 到 A 平方是 1 加 1 等於 2，"
      },
      {
       "start": 4.374,
       "end": 7.382,
       "text": "到 B 是 4 加 25 等於 29，"
      },
      {
       "start": 7.382,
       "end": 9.282,
       "text": "2 小於 29 歸 A。"
      },
      {
       "start": 9.232,
       "end": 12.106,
       "text": "P3(3,3) 最靠近中間要小心算："
      },
      {
       "start": 12.106,
       "end": 14.82,
       "text": "到 A 是 4 加 1 等於 5，"
      },
      {
       "start": 14.82,
       "end": 17.694,
       "text": "到 B 是 1 加 9 等於 10，"
      },
      {
       "start": 17.694,
       "end": 19.609,
       "text": "5 小於 10 歸 A！"
      }
     ]
    },
    {
     "src": "audio/s02_l03.mp3",
     "speaker": "男孩",
     "voice": "zh-CN-YunxiaNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.364,
       "text": "那 P4(5,"
      },
      {
       "start": 1.364,
       "end": 4.974,
       "text": "4) 到 B 是 1 加 4 等於 5，"
      },
      {
       "start": 4.974,
       "end": 5.876,
       "text": "P5(6,"
      },
      {
       "start": 5.876,
       "end": 9.486,
       "text": "5) 到 B 是 4 加 1 等於 5，"
      },
      {
       "start": 9.486,
       "end": 11.472,
       "text": "P6 到 B 是 0，"
      },
      {
       "start": 11.472,
       "end": 14.36,
       "text": "全部都遠小於到 A，所以歸 B！"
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
       "end": 1.547,
       "text": "完全正確！"
      },
      {
       "start": 1.497,
       "end": 4.685,
       "text": "最後把開根號寫進表格（寫根號 2、"
      },
      {
       "start": 4.685,
       "end": 8.06,
       "text": "根號 5 加上 4 位小數最保險），"
      },
      {
       "start": 8.06,
       "end": 11.622,
       "text": "得到 A 群是 {P1,P2,P3}，"
      },
      {
       "start": 11.622,
       "end": 14.622,
       "text": "B 群是 {P4,P5,P6}。"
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
       "end": 1.454,
       "text": "表格驗算提示："
      },
      {
       "start": 1.454,
       "end": 4.743,
       "text": "P1 和 P6 本身就是初始中心，"
      },
      {
       "start": 4.743,
       "end": 8.225,
       "text": "距離直接填 0；對稱距離 d(P1,"
      },
      {
       "start": 8.225,
       "end": 12.094,
       "text": "P6) 和 d(P6,P1) 都是 5，"
      },
      {
       "start": 12.094,
       "end": 13.448,
       "text": "算一次抄兩次！"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 3｜(b) 寫公式算新中心，再驗證是否收斂",
   "code": {
    "add": [
     "14-22"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第二小題注意評分規則：公式本身就佔 1 分！一定要先打出平均中心公式，再把 x 和 y 座標分開求平均。"
    },
    {
     "speaker": "男孩",
     "text": "A 群 x 相加 1+2+3 等於 6，除以 3 得 2；y 相加 2+1+3 等於 6，除以 3 得 2，所以新中心 A1 是 (2, 2)！"
    },
    {
     "speaker": "老師",
     "text": "B 群呢？x 是 (5+6+4)/3 = 5，y 是 (4+5+6)/3 = 5，新中心 B1 剛好是 (5, 5)！看左邊金色圓環平滑移到新位置。"
    },
    {
     "speaker": "老師",
     "text": "再檢查第二輪分組：最靠邊界的 P3(3,3)，到 (2,2) 平方距離是 2，到 (5,5) 平方距離是 8，依然歸 A；六個點通通沒換群，證明演算法已經收斂！"
    },
    {
     "speaker": "老師",
     "text": "步驟分大提示：算新中心前一定要先把平均值公式打進 Word！另外檢查收斂時，重點檢驗離邊界最近的那一兩顆點（像 P3），最快確認有沒有換群。"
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
       "end": 2.217,
       "text": "第二小題注意評分規則："
      },
      {
       "start": 2.217,
       "end": 4.334,
       "text": "公式本身就佔 1 分！"
      },
      {
       "start": 4.284,
       "end": 6.823,
       "text": "一定要先打出平均中心公式，"
      },
      {
       "start": 6.823,
       "end": 10.143,
       "text": "再把 x 和 y 座標分開求平均。"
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
       "end": 3.845,
       "text": "A 群 x 相加 1+2+3 等於 6，"
      },
      {
       "start": 3.845,
       "end": 5.531,
       "text": "除以 3 得 2；"
      },
      {
       "start": 5.531,
       "end": 8.527,
       "text": "y 相加 2+1+3 等於 6，"
      },
      {
       "start": 8.527,
       "end": 10.213,
       "text": "除以 3 得 2，"
      },
      {
       "start": 10.213,
       "end": 13.396,
       "text": "所以新中心 A1 是 (2,2)！"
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
       "end": 1.365,
       "text": "B 群呢？"
      },
      {
       "start": 1.315,
       "end": 5.627,
       "text": "x 是 (5+6+4)/3 = 5，"
      },
      {
       "start": 5.627,
       "end": 9.938,
       "text": "y 是 (4+5+6)/3 = 5，"
      },
      {
       "start": 9.938,
       "end": 14.01,
       "text": "新中心 B1 剛好是 (5,5)！"
      },
      {
       "start": 14.01,
       "end": 17.526,
       "text": "看左邊金色圓環平滑移到新位置。"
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
       "end": 4.121,
       "text": "再檢查第二輪分組：最靠邊界的 P3(3,"
      },
      {
       "start": 4.121,
       "end": 7.94,
       "text": "3)，到 (2,2) 平方距離是 2，"
      },
      {
       "start": 7.94,
       "end": 11.157,
       "text": "到 (5,5) 平方距離是 8，"
      },
      {
       "start": 11.157,
       "end": 14.172,
       "text": "依然歸 A；六個點通通沒換群，"
      },
      {
       "start": 14.172,
       "end": 16.183,
       "text": "證明演算法已經收斂！"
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
       "end": 1.437,
       "text": "步驟分大提示："
      },
      {
       "start": 1.437,
       "end": 5.831,
       "text": "算新中心前一定要先把平均值公式打進 Word！"
      },
      {
       "start": 5.781,
       "end": 7.354,
       "text": "另外檢查收斂時，"
      },
      {
       "start": 7.354,
       "end": 11.68,
       "text": "重點檢驗離邊界最近的那一兩顆點（像 P3），"
      },
      {
       "start": 11.68,
       "end": 13.646,
       "text": "最快確認有沒有換群。"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 4｜(c) 兩步骨幹證明：為什麼 k-means 必在有限步停止？",
   "code": {
    "add": [
     "23-30"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第三小題是 2 分證明題，教你用「兩個關鍵零件」輕鬆拿滿分！"
    },
    {
     "speaker": "老師",
     "text": "第一件：定義誤差平方和 J。指派步驟把點移到最近中心，J 不會變大；更新步驟取平均值是令平方和最小的點，J 也不會變大。只要分組改變，J 就嚴格下降！"
    },
    {
     "speaker": "男孩",
     "text": "既然 J 每次都嚴格變小，就不可能回到之前出現過的分組！"
    },
    {
     "speaker": "老師",
     "text": "第二件：6 個點分 2 群，所有可能分法最多只有 2 的 6 次方等於 64 種，數量是有限的。有限種分法又不能重複，所以必定在有限步內停止！"
    },
    {
     "speaker": "老師",
     "text": "證明題背誦口訣：k-means 終止證明固定寫三句——「定義誤差平方和 J 到 兩步都不增且換群嚴格下降 到 分組總數最多 k^n 有限」，三句全寫滿分必拿！"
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
       "end": 2.51,
       "text": "第三小題是 2 分證明題，"
      },
      {
       "start": 2.51,
       "end": 5.662,
       "text": "教你用「兩個關鍵零件」輕鬆拿滿分！"
      }
     ]
    },
    {
     "src": "audio/s04_l02.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 2.876,
       "text": "第一件：定義誤差平方和 J。"
      },
      {
       "start": 2.826,
       "end": 7.145,
       "text": "指派步驟把點移到最近中心，J 不會變大；"
      },
      {
       "start": 7.145,
       "end": 11.033,
       "text": "更新步驟取平均值是令平方和最小的點，"
      },
      {
       "start": 11.033,
       "end": 12.76,
       "text": "J 也不會變大。"
      },
      {
       "start": 12.76,
       "end": 16.185,
       "text": "只要分組改變，J 就嚴格下降！"
      }
     ]
    },
    {
     "src": "audio/s04_l03.mp3",
     "speaker": "男孩",
     "voice": "zh-CN-YunxiaNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 3.057,
       "text": "既然 J 每次都嚴格變小，"
      },
      {
       "start": 3.057,
       "end": 6.469,
       "text": "就不可能回到之前出現過的分組！"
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
       "end": 2.459,
       "text": "第二件：6 個點分 2 群，"
      },
      {
       "start": 2.459,
       "end": 7.009,
       "text": "所有可能分法最多只有 2 的 6 次方等於 64 種，"
      },
      {
       "start": 7.009,
       "end": 8.188,
       "text": "數量是有限的。"
      },
      {
       "start": 8.138,
       "end": 10.455,
       "text": "有限種分法又不能重複，"
      },
      {
       "start": 10.455,
       "end": 12.982,
       "text": "所以必定在有限步內停止！"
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
       "end": 1.59,
       "text": "證明題背誦口訣："
      },
      {
       "start": 1.59,
       "end": 7.551,
       "text": "k-means 終止證明固定寫三句——「定義誤差平方和 J 到,"
      },
      {
       "start": 7.551,
       "end": 10.345,
       "text": "兩步都不增且換群嚴格下降,到,"
      },
      {
       "start": 10.345,
       "end": 13.139,
       "text": "分組總數最多 k^n 有限」，"
      },
      {
       "start": 13.139,
       "end": 14.816,
       "text": "三句全寫滿分必拿！"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 5｜(d) 推薦系統：只取共同評分算向量長度與餘弦相似度",
   "code": {
    "add": [
     "31-39"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "進入第二部分推薦系統！我們要預測 U1 對電影 I5 的評分。第一步避開大陷阱：算相似度時，只能用大家都有評分的 I1 到 I4，絕對不要把問號補成 0！"
    },
    {
     "speaker": "老師",
     "text": "先算三個向量的長度：U1 是 (4,2,2,1)，平方和 16+4+4+1 等於 25，開根號剛好等於 5！U2 和 U3 平方和也都是 25，長度通通是 5！"
    },
    {
     "speaker": "男孩",
     "text": "那分母都是 5 乘 5 等於 25！算內積：U1 點乘 U2 是 16+4+2+2 等於 24，所以相似度是 25 分之 24 等於 0.96！"
    },
    {
     "speaker": "老師",
     "text": "再算 U1 點乘 U3：4+4+4+4 等於 16，相似度是 25 分之 16 等於 0.64！兩分輕鬆到手。"
    },
    {
     "speaker": "老師",
     "text": "推薦系統大避坑：只拿目標用戶「已評分的共同項目」來算餘弦相似度，絕對不要把問號補 0！另外看到 (4,2,2,1) 平方和是 25 開根號是 5，這種漂亮數字代表你沒算錯！"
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
       "end": 2.446,
       "text": "進入第二部分推薦系統！"
      },
      {
       "start": 2.396,
       "end": 5.508,
       "text": "我們要預測 U1 對電影 I5 的評分。"
      },
      {
       "start": 5.508,
       "end": 8.187,
       "text": "第一步避開大陷阱：算相似度時，"
      },
      {
       "start": 8.187,
       "end": 11.581,
       "text": "只能用大家都有評分的 I1 到 I4，"
      },
      {
       "start": 11.581,
       "end": 13.724,
       "text": "絕對不要把問號補成 0！"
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
       "end": 3.93,
       "text": "先算三個向量的長度：U1 是 (4,2,"
      },
      {
       "start": 3.93,
       "end": 4.887,
       "text": "2,1)，"
      },
      {
       "start": 4.887,
       "end": 8.526,
       "text": "平方和 16+4+4+1 等於 25，"
      },
      {
       "start": 8.526,
       "end": 10.441,
       "text": "開根號剛好等於 5！"
      },
      {
       "start": 10.391,
       "end": 13.816,
       "text": "U2 和 U3 平方和也都是 25，"
      },
      {
       "start": 13.816,
       "end": 15.339,
       "text": "長度通通是 5！"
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
       "end": 3.605,
       "text": "那分母都是 5 乘 5 等於 25！"
      },
      {
       "start": 3.555,
       "end": 4.383,
       "text": "算內積："
      },
      {
       "start": 4.383,
       "end": 9.769,
       "text": "U1 點乘 U2 是 16+4+2+2 等於 24，"
      },
      {
       "start": 9.769,
       "end": 14.74,
       "text": "所以相似度是 25 分之 24 等於 0.96！"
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
       "end": 2.145,
       "text": "再算 U1 點乘 U3："
      },
      {
       "start": 2.145,
       "end": 4.53,
       "text": "4+4+4+4 等於 16，"
      },
      {
       "start": 4.53,
       "end": 8.279,
       "text": "相似度是 25 分之 16 等於 0.64！"
      },
      {
       "start": 8.229,
       "end": 10.143,
       "text": "兩分輕鬆到手。"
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
       "end": 1.677,
       "text": "推薦系統大避坑："
      },
      {
       "start": 1.677,
       "end": 6.41,
       "text": "只拿目標用戶「已評分的共同項目」來算餘弦相似度，"
      },
      {
       "start": 6.41,
       "end": 8.579,
       "text": "絕對不要把問號補 0！"
      },
      {
       "start": 8.529,
       "end": 10.931,
       "text": "另外看到 (4,2,2,"
      },
      {
       "start": 10.931,
       "end": 14.533,
       "text": "1) 平方和是 25 開根號是 5，"
      },
      {
       "start": 14.533,
       "end": 17.135,
       "text": "這種漂亮數字代表你沒算錯！"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 6｜(d) 代入加權平均公式，算出最終預測評分 3.8000",
   "code": {
    "add": [
     "40-42"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "最後一步！題目已經把加權平均公式給我們了，只要看準 U2 給 I5 打 5 分、U3 給 I5 打 2 分，把剛才的 0.96 和 0.64 代進去。"
    },
    {
     "speaker": "男孩",
     "text": "分子是 0.96 乘 5 等於 4.80，加上 0.64 乘 2 等於 1.28，合起來是 6.08！"
    },
    {
     "speaker": "老師",
     "text": "分母是 0.96 加 0.64 等於 1.60。最後算 6.08 除以 1.60，把小數點各右移兩位變成 608 除以 160，剛好整除等於 3.8000！寫進作答紙，Problem 3 十二分完美收官！"
    },
    {
     "speaker": "老師",
     "text": "合理性驗算提示：預測出來的評分一定要落在鄰居評分之間！U2 給 5 分且相似度高達 0.96，U3 給 2 分相似度 0.64，結果 3.8 偏向 5 分且介於 2 和 5 之間，超級合理！"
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
       "end": 1.482,
       "text": "最後一步！"
      },
      {
       "start": 1.432,
       "end": 3.968,
       "text": "題目已經把加權平均公式給我們了，"
      },
      {
       "start": 3.968,
       "end": 6.979,
       "text": "只要看準 U2 給 I5 打 5 分、"
      },
      {
       "start": 6.979,
       "end": 9.198,
       "text": "U3 給 I5 打 2 分，"
      },
      {
       "start": 9.198,
       "end": 12.526,
       "text": "把剛才的 0.96 和 0.64 代進去。"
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
       "end": 4.025,
       "text": "分子是 0.96 乘 5 等於 4.80，"
      },
      {
       "start": 4.025,
       "end": 7.764,
       "text": "加上 0.64 乘 2 等於 1.28，"
      },
      {
       "start": 7.764,
       "end": 9.633,
       "text": "合起來是 6.08！"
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
       "end": 4.451,
       "text": "分母是 0.96 加 0.64 等於 1.60。"
      },
      {
       "start": 4.401,
       "end": 7.746,
       "text": "最後算 6.08 除以 1.60，"
      },
      {
       "start": 7.746,
       "end": 12.271,
       "text": "把小數點各右移兩位變成 608 除以 160，"
      },
      {
       "start": 12.271,
       "end": 15.026,
       "text": "剛好整除等於 3.8000！"
      },
      {
       "start": 15.026,
       "end": 16.048,
       "text": "寫進作答紙，"
      },
      {
       "start": 16.048,
       "end": 19.115,
       "text": "Problem 3 十二分完美收官！"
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
       "end": 1.717,
       "text": "合理性驗算提示："
      },
      {
       "start": 1.717,
       "end": 5.558,
       "text": "預測出來的評分一定要落在鄰居評分之間！"
      },
      {
       "start": 5.508,
       "end": 8.763,
       "text": "U2 給 5 分且相似度高達 0.96，"
      },
      {
       "start": 8.763,
       "end": 11.53,
       "text": "U3 給 2 分相似度 0.64，"
      },
      {
       "start": 11.53,
       "end": 15.762,
       "text": "結果 3.8 偏向 5 分且介於 2 和 5 之間，"
      },
      {
       "start": 15.762,
       "end": 16.576,
       "text": "超級合理！"
      }
     ]
    }
   ]
  }
 ]
};
