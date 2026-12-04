window.LESSON = {
 "title": "Problem 1｜不平衡資料評估（考場逐步實戰）",
 "subtitle": "讀題 → 思考 → 不跳步代入數據 → Word / LaTeX 作答示範・男老師×男孩對話＋考場提示",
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
  "done": "完成第 1 題",
  "restart": "再看一次",
  "step": "步驟",
  "paused": "暫停中・請在 Word/LaTeX 跟著打完再按「下一步」",
  "finished": "Problem 1 滿分通關！",
  "finishedSub": "你已掌握不平衡反例、四大指標公式化簡、以及鑽漏洞模型批評！",
  "manual": "重點"
 },
 "codeTitle": "比賽作答紙｜Word 方程式 / LaTeX（Problem 1）",
 "code": [
  "=== Problem 1: Evaluation on Imbalanced Data (10 pts) ===",
  "[讀題草稿] Total = 5,000 筆交易",
  "  盜刷 (y=1): 5000 x 2%  = 100 筆 (極少數類!)",
  "  正常 (y=0): 5000 x 98% = 4,900 筆 (多數類)",
  "",
  "--- (a) Why Accuracy Is Misleading [2 pts] ---",
  "Accuracy is misleading on severely imbalanced data because",
  "a trivial model always predicting the majority class gets",
  "high accuracy while detecting zero minority cases.",
  "Example (5,000 txns): Always predict 'legitimate' (y=0):",
  "  TN = 4900, FN = 100, TP = 0, FP = 0",
  "  Accuracy = (0 + 4900) / 5000 = 4900/5000 = 98%",
  "  Recall   = 0 / (0 + 100) = 0  (finds 0 frauds!)",
  "",
  "--- (b) Model M Metrics [4 pts] ---",
  "[驗算] 實際盜刷 TP+FN = 80+20 = 100 ; 實際正常 FP+TN = 40+4860 = 4900",
  "1) Accuracy  = (TP + TN) / Total",
  "             = (80 + 4860) / 5000 = 4940 / 5000 = 247/250 = 0.9880",
  "2) Precision = TP / (TP + FP)",
  "             = 80 / (80 + 40) = 80 / 120 = 2/3 = 0.6667",
  "3) Recall    = TP / (TP + FN)",
  "             = 80 / (80 + 20) = 80 / 100 = 4/5 = 0.8000",
  "4) F1-score  = (2 * P * R) / (P + R)",
  "             = (2 * 2/3 * 4/5) / (2/3 + 4/5)",
  "             = (16/15) / (10/15 + 12/15) = (16/15) / (22/15)",
  "             = 16 / 22 = 8/11 = 0.7273",
  "   [驗算公式] 2TP / (2TP+FP+FN) = 160 / (160+40+20) = 160/220 = 8/11",
  "",
  "--- (c) Precision/Recall Gaming & Trade-off [4 pts] ---",
  "1) Gaming Precision (ignore FN):",
  "   Flag ONLY the 1 most certain fraud -> TP=1, FP=0, FN=99",
  "   Precision = 1/1 = 100%, but Recall = 1/100 = 1% (useless!)",
  "2) Gaming Recall (ignore FP):",
  "   Flag ALL 5,000 txns as fraud -> TP=100, FN=0, FP=4900",
  "   Recall = 100/100 = 100%, but Precision = 100/5000 = 2%",
  "3) Why F1 helps:",
  "   F1 = 2PR/(P+R) is the harmonic mean; if P or R -> 0, F1 -> 0.",
  "   (Model 1: F1=0.0198 ; Model 2: F1=0.0392) -> High only if BOTH high!",
  "4) Fraud Trade-off (FN vs FP):",
  "   FN = missed fraud (direct financial loss -> usually costlier).",
  "   FP = blocking real card (bad UX -> mitigate via SMS OTP)."
 ],
 "steps": [
  {
   "title": "Step 1｜先讀題、把百分比換成實際筆數",
   "code": {
    "add": [
     "1-5"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "同學，現在我們直接模擬明天考場！請先打開你的 Word 或 LaTeX，先別急著算，我們一起把 Problem 1 的題目讀清楚。"
    },
    {
     "speaker": "老師",
     "text": "題目說：一家支付公司偵測信用卡盜刷。測試集共有五千筆交易，其中只有百分之二是真實盜刷，百分之九十八是正常交易。"
    },
    {
     "speaker": "男孩",
     "text": "第一步先把百分比算成筆數對嗎？五千乘百分之二是 100 筆盜刷，剩下 4900 筆是正常交易。"
    },
    {
     "speaker": "老師",
     "text": "太棒了！看到 100 對 4900 這麼懸殊，腦中立刻亮起紅燈：這就是「嚴重類別不平衡」的題型。"
    },
    {
     "speaker": "老師",
     "text": "考場第一步提示：讀完應用題，先把「百分比」換算成「實際整數筆數」寫在草稿紙最上面，後面舉反例和驗算全靠這兩個數字！"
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
       "end": 3.553,
       "text": "同學，現在我們直接模擬明天考場！"
      },
      {
       "start": 3.503,
       "end": 6.218,
       "text": "請先打開你的 Word 或 LaTeX，"
      },
      {
       "start": 6.218,
       "end": 7.033,
       "text": "先別急著算，"
      },
      {
       "start": 7.033,
       "end": 10.156,
       "text": "我們一起把 Problem 1 的題目讀清楚。"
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
       "end": 4.021,
       "text": "題目說：一家支付公司偵測信用卡盜刷。"
      },
      {
       "start": 3.971,
       "end": 6.201,
       "text": "測試集共有五千筆交易，"
      },
      {
       "start": 6.201,
       "end": 9.039,
       "text": "其中只有百分之二是真實盜刷，"
      },
      {
       "start": 9.039,
       "end": 11.471,
       "text": "百分之九十八是正常交易。"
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
       "end": 3.761,
       "text": "第一步先把百分比算成筆數對嗎？"
      },
      {
       "start": 3.711,
       "end": 7.46,
       "text": "五千乘百分之二是 100 筆盜刷，"
      },
      {
       "start": 7.46,
       "end": 10.768,
       "text": "剩下 4900 筆是正常交易。"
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
       "end": 1.391,
       "text": "太棒了！"
      },
      {
       "start": 1.341,
       "end": 4.484,
       "text": "看到 100 對 4900 這麼懸殊，"
      },
      {
       "start": 4.484,
       "end": 5.973,
       "text": "腦中立刻亮起紅燈："
      },
      {
       "start": 5.973,
       "end": 8.62,
       "text": "這就是「嚴重類別不平衡」的題型。"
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
       "end": 2.8,
       "text": "考場第一步提示：讀完應用題，"
      },
      {
       "start": 2.8,
       "end": 8.006,
       "text": "先把「百分比」換算成「實際整數筆數」寫在草稿紙最上面，"
      },
      {
       "start": 8.006,
       "end": 11.092,
       "text": "後面舉反例和驗算全靠這兩個數字！"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 2｜(a) 思考反例：為什麼 Accuracy 會騙人？",
   "code": {
    "add": [
     "6-14"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第一小題問：為什麼用 Accuracy 會誤導人？還要用這五千筆交易舉出具體數字反例。"
    },
    {
     "speaker": "老師",
     "text": "想想看：有沒有一個完全不會抓盜刷的「懶惰模型」，卻能拿到超高的準確率？"
    },
    {
     "speaker": "男孩",
     "text": "如果模型不管三七二十一，五千筆全部都猜「正常交易」呢？"
    },
    {
     "speaker": "老師",
     "text": "對！代入數據：4900 筆正常全猜對，TN 等於 4900；100 筆盜刷全放走，FN 等於 100，TP 和 FP 都是 0。"
    },
    {
     "speaker": "老師",
     "text": "算一下 Accuracy：4900 除以 5000 等於百分之 98！看起來超高，但 Recall 是 0 除以 100 等於 0，一筆盜刷都沒抓到！請照右邊把英文理由和算式打進作答紙。"
    },
    {
     "speaker": "老師",
     "text": "Word 打字提示：解釋題用三段結構「概念一句＋原因一句＋帶數字的例子」，每 1 分對應 1 個要點，字不用多但一定要提到 5000 筆與 98%。"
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
       "end": 1.079,
       "text": "第一小題問："
      },
      {
       "start": 1.079,
       "end": 4.178,
       "text": "為什麼用 Accuracy 會誤導人？"
      },
      {
       "start": 4.128,
       "end": 7.943,
       "text": "還要用這五千筆交易舉出具體數字反例。"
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
       "end": 0.835,
       "text": "想想看："
      },
      {
       "start": 0.835,
       "end": 4.512,
       "text": "有沒有一個完全不會抓盜刷的「懶惰模型」，"
      },
      {
       "start": 4.512,
       "end": 6.534,
       "text": "卻能拿到超高的準確率？"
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
       "end": 2.838,
       "text": "如果模型不管三七二十一，"
      },
      {
       "start": 2.838,
       "end": 6.261,
       "text": "五千筆全部都猜「正常交易」呢？"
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
       "end": 1.014,
       "text": "對！"
      },
      {
       "start": 0.964,
       "end": 3.845,
       "text": "代入數據：4900 筆正常全猜對，"
      },
      {
       "start": 3.845,
       "end": 5.709,
       "text": "TN 等於 4900；"
      },
      {
       "start": 5.709,
       "end": 7.573,
       "text": "100 筆盜刷全放走，"
      },
      {
       "start": 7.573,
       "end": 9.268,
       "text": "FN 等於 100，"
      },
      {
       "start": 9.268,
       "end": 11.471,
       "text": "TP 和 FP 都是 0。"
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
       "end": 2.026,
       "text": "算一下 Accuracy："
      },
      {
       "start": 2.026,
       "end": 5.284,
       "text": "4900 除以 5000 等於百分之 98！"
      },
      {
       "start": 5.234,
       "end": 6.166,
       "text": "看起來超高，"
      },
      {
       "start": 6.166,
       "end": 10.048,
       "text": "但 Recall 是 0 除以 100 等於 0，"
      },
      {
       "start": 10.048,
       "end": 11.445,
       "text": "一筆盜刷都沒抓到！"
      },
      {
       "start": 11.445,
       "end": 15.69,
       "text": "請照右邊把英文理由和算式打進作答紙。"
      }
     ]
    },
    {
     "src": "audio/s02_l06.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.754,
       "text": "Word 打字提示："
      },
      {
       "start": 1.754,
       "end": 6.221,
       "text": "解釋題用三段結構「概念一句＋原因一句＋帶數字的例子」，"
      },
      {
       "start": 6.221,
       "end": 8.537,
       "text": "每 1 分對應 1 個要點，"
      },
      {
       "start": 8.537,
       "end": 12.342,
       "text": "字不用多但一定要提到 5000 筆與 98%。"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 3｜(b) 先驗算四格表，再算 Accuracy 與 Precision",
   "code": {
    "add": [
     "15-20"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第二小題給了模型 M 的四個數字：TP 80、FN 20、FP 40、TN 4860。動手算之前，先驗算加總！"
    },
    {
     "speaker": "男孩",
     "text": "實際盜刷 TP 加 FN 是 80 加 20 等於 100；實際正常 FP 加 TN 是 40 加 4860 等於 4900，合起來剛好 5000！"
    },
    {
     "speaker": "老師",
     "text": "沒錯！現在一步不跳代入公式。第一，Accuracy 是猜對的除以全部：80 加 4860 等於 4940，除以 5000，約分是 250 分之 247，小數剛好是 0.9880。"
    },
    {
     "speaker": "老師",
     "text": "第二，Precision 是「模型喊盜刷的裡面，有多少是真的」：分母是 TP 加 FP，80 加 40 等於 120。80 除以 120 約掉 40，等於三分之二，約 0.6667。"
    },
    {
     "speaker": "老師",
     "text": "公式記憶提示：Precision（精確率）分母是「模型預測為正的」；Recall（召回率）分母是「實際為正的」。在 Word 按 Alt 加等號輸入 TP/(TP+FP) 按空白鍵就能自動變漂亮分數！"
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
       "end": 3.349,
       "text": "第二小題給了模型 M 的四個數字："
      },
      {
       "start": 3.349,
       "end": 6.789,
       "text": "TP 80、FN 20、FP 40、"
      },
      {
       "start": 6.789,
       "end": 8.318,
       "text": "TN 4860。"
      },
      {
       "start": 8.268,
       "end": 11.016,
       "text": "動手算之前，先驗算加總！"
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
       "end": 5.781,
       "text": "實際盜刷 TP 加 FN 是 80 加 20 等於 100；"
      },
      {
       "start": 5.781,
       "end": 12.03,
       "text": "實際正常 FP 加 TN 是 40 加 4860 等於 4900，"
      },
      {
       "start": 12.03,
       "end": 14.113,
       "text": "合起來剛好 5000！"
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
       "end": 1.209,
       "text": "沒錯！"
      },
      {
       "start": 1.159,
       "end": 3.62,
       "text": "現在一步不跳代入公式。"
      },
      {
       "start": 3.62,
       "end": 4.168,
       "text": "第一，"
      },
      {
       "start": 4.168,
       "end": 7.459,
       "text": "Accuracy 是猜對的除以全部："
      },
      {
       "start": 7.459,
       "end": 10.749,
       "text": "80 加 4860 等於 4940，"
      },
      {
       "start": 10.749,
       "end": 12.212,
       "text": "除以 5000，"
      },
      {
       "start": 12.212,
       "end": 14.954,
       "text": "約分是 250 分之 247，"
      },
      {
       "start": 14.954,
       "end": 17.331,
       "text": "小數剛好是 0.9880。"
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
       "end": 0.568,
       "text": "第二，"
      },
      {
       "start": 0.568,
       "end": 3.846,
       "text": "Precision 是「模型喊盜刷的裡面，"
      },
      {
       "start": 3.846,
       "end": 6.967,
       "text": "有多少是真的」：分母是 TP 加 FP，"
      },
      {
       "start": 6.967,
       "end": 9.308,
       "text": "80 加 40 等於 120。"
      },
      {
       "start": 9.258,
       "end": 12.09,
       "text": "80 除以 120 約掉 40，"
      },
      {
       "start": 12.09,
       "end": 14.922,
       "text": "等於三分之二，約 0.6667。"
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
       "end": 1.148,
       "text": "公式記憶提示："
      },
      {
       "start": 1.148,
       "end": 5.192,
       "text": "Precision（精確率）分母是「模型預測為正的」；"
      },
      {
       "start": 5.192,
       "end": 8.488,
       "text": "Recall（召回率）分母是「實際為正的」。"
      },
      {
       "start": 8.438,
       "end": 15.547,
       "text": "在 Word 按 Alt 加等號輸入 TP/(TP+FP) 按空白鍵就能自動變漂亮分數！"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 4｜(b) 算 Recall 與兩種方法算 F1（不跳步通分！）",
   "code": {
    "add": [
     "21-28"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "接著算第三個指標 Recall：「所有真的盜刷裡面，抓到了多少」：80 除以 80 加 20，也就是 100 分之 80，等於五分之四，剛好 0.8000。"
    },
    {
     "speaker": "男孩",
     "text": "第四個 F1 是分數套分數，計算的時候怎麼避免算錯？"
    },
    {
     "speaker": "老師",
     "text": "我們一步一步來：分子是 2 乘三分之二乘五分之四，等於 15 分之 16。分母三分之二加五分之四，先通分成 15 分之 10 加 15 分之 12，等於 15 分之 22。"
    },
    {
     "speaker": "老師",
     "text": "分子分母同乘 15 消掉分母，變成 22 分之 16，再約掉 2 就是 11 分之 8，除出來約 0.7273！"
    },
    {
     "speaker": "老師",
     "text": "最後教你一個考場驗算神招：直接用 2TP 除以 2TP 加 FP 加 FN，160 除以 220 也是 11 分之 8，保證百分百算對！"
    },
    {
     "speaker": "老師",
     "text": "考場驗算雙保險：算完 2PR/(P+R) 後，一定要用 2TP/(2TP+FP+FN) 再算一次，兩個都等於 11 分之 8 才寫下 0.7273！"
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
       "end": 2.587,
       "text": "接著算第三個指標 Recall："
      },
      {
       "start": 2.587,
       "end": 5.23,
       "text": "「所有真的盜刷裡面，抓到了多少」："
      },
      {
       "start": 5.23,
       "end": 7.406,
       "text": "80 除以 80 加 20，"
      },
      {
       "start": 7.406,
       "end": 9.582,
       "text": "也就是 100 分之 80，"
      },
      {
       "start": 9.582,
       "end": 12.224,
       "text": "等於五分之四，剛好 0.8000。"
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
       "end": 3.256,
       "text": "第四個 F1 是分數套分數，"
      },
      {
       "start": 3.256,
       "end": 5.961,
       "text": "計算的時候怎麼避免算錯？"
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
       "end": 1.463,
       "text": "我們一步一步來："
      },
      {
       "start": 1.463,
       "end": 4.36,
       "text": "分子是 2 乘三分之二乘五分之四，"
      },
      {
       "start": 4.36,
       "end": 6.404,
       "text": "等於 15 分之 16。"
      },
      {
       "start": 6.354,
       "end": 8.271,
       "text": "分母三分之二加五分之四，"
      },
      {
       "start": 8.271,
       "end": 12.263,
       "text": "先通分成 15 分之 10 加 15 分之 12，"
      },
      {
       "start": 12.263,
       "end": 14.18,
       "text": "等於 15 分之 22。"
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
       "end": 2.57,
       "text": "分子分母同乘 15 消掉分母，"
      },
      {
       "start": 2.57,
       "end": 4.546,
       "text": "變成 22 分之 16，"
      },
      {
       "start": 4.546,
       "end": 7.345,
       "text": "再約掉 2 就是 11 分之 8，"
      },
      {
       "start": 7.345,
       "end": 9.321,
       "text": "除出來約 0.7273！"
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
       "end": 2.313,
       "text": "最後教你一個考場驗算神招："
      },
      {
       "start": 2.313,
       "end": 6.57,
       "text": "直接用 2TP 除以 2TP 加 FP 加 FN，"
      },
      {
       "start": 6.57,
       "end": 10.316,
       "text": "160 除以 220 也是 11 分之 8，"
      },
      {
       "start": 10.316,
       "end": 11.678,
       "text": "保證百分百算對！"
      }
     ]
    },
    {
     "src": "audio/s04_l06.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.498,
       "text": "考場驗算雙保險："
      },
      {
       "start": 1.498,
       "end": 4.119,
       "text": "算完 2PR/(P+R) 後，"
      },
      {
       "start": 4.119,
       "end": 8.663,
       "text": "一定要用 2TP/(2TP+FP+FN) 再算一次，"
      },
      {
       "start": 8.663,
       "end": 13.032,
       "text": "兩個都等於 11 分之 8 才寫下 0.7273！"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 5｜(c) 如何各造一個「鑽漏洞」模型破解 P 與 R？",
   "code": {
    "add": [
     "29-35"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第三小題問：為什麼不能只看 Precision，或只看 Recall？思考方式很簡單：各造一個「分數很高但毫無用處」的極端模型！"
    },
    {
     "speaker": "男孩",
     "text": "想讓 Precision 拿 100%，我可以像第一小題一樣「全部猜正常」嗎？"
    },
    {
     "speaker": "老師",
     "text": "千萬小心這個大陷阱！如果一筆盜刷都不喊，TP 和 FP 都是 0，Precision 會變成 0 除以 0 無定義！"
    },
    {
     "speaker": "老師",
     "text": "正確舉法是：只標記「全場最有把握的 1 筆」真實盜刷！這樣 Precision 是 1 除以 1 等於 100%，但漏掉 99 筆盜刷，Recall 只有 1%。"
    },
    {
     "speaker": "老師",
     "text": "反過來要鑽 Recall 的漏洞就簡單了：把五千筆交易「全部喊盜刷」！Recall 是 100%，但 Precision 只剩 5000 分之 100，也就是 2%，把 4900 位正常客人的卡全鎖死了！"
    },
    {
     "speaker": "老師",
     "text": "超級避坑提示：舉 Precision 漏洞例子時，絕對別寫「全猜正常」，那會讓分母是 0 無定義！背起來「只抓最有把握的 1 筆」，永遠最安全。"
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
       "end": 0.94,
       "text": "第三小題問："
      },
      {
       "start": 0.94,
       "end": 3.459,
       "text": "為什麼不能只看 Precision，"
      },
      {
       "start": 3.459,
       "end": 4.998,
       "text": "或只看 Recall？"
      },
      {
       "start": 4.948,
       "end": 6.539,
       "text": "思考方式很簡單："
      },
      {
       "start": 6.539,
       "end": 10.716,
       "text": "各造一個「分數很高但毫無用處」的極端模型！"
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
       "end": 3.533,
       "text": "想讓 Precision 拿 100%，"
      },
      {
       "start": 3.533,
       "end": 6.795,
       "text": "我可以像第一小題一樣「全部猜正常」嗎？"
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
       "end": 2.537,
       "text": "千萬小心這個大陷阱！"
      },
      {
       "start": 2.487,
       "end": 3.974,
       "text": "如果一筆盜刷都不喊，"
      },
      {
       "start": 3.974,
       "end": 5.906,
       "text": "TP 和 FP 都是 0，"
      },
      {
       "start": 5.906,
       "end": 9.622,
       "text": "Precision 會變成 0 除以 0 無定義！"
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
       "end": 1.151,
       "text": "正確舉法是："
      },
      {
       "start": 1.151,
       "end": 4.829,
       "text": "只標記「全場最有把握的 1 筆」真實盜刷！"
      },
      {
       "start": 4.779,
       "end": 9.039,
       "text": "這樣 Precision 是 1 除以 1 等於 100%，"
      },
      {
       "start": 9.039,
       "end": 10.602,
       "text": "但漏掉 99 筆盜刷，"
      },
      {
       "start": 10.602,
       "end": 12.448,
       "text": "Recall 只有 1%。"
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
       "end": 3.375,
       "text": "反過來要鑽 Recall 的漏洞就簡單了："
      },
      {
       "start": 3.375,
       "end": 5.558,
       "text": "把五千筆交易「全部喊盜刷」！"
      },
      {
       "start": 5.508,
       "end": 7.491,
       "text": "Recall 是 100%，"
      },
      {
       "start": 7.491,
       "end": 11.316,
       "text": "但 Precision 只剩 5000 分之 100，"
      },
      {
       "start": 11.316,
       "end": 12.308,
       "text": "也就是 2%，"
      },
      {
       "start": 12.308,
       "end": 15.0,
       "text": "把 4900 位正常客人的卡全鎖死了！"
      }
     ]
    },
    {
     "src": "audio/s05_l06.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.211,
       "text": "超級避坑提示："
      },
      {
       "start": 1.211,
       "end": 4.067,
       "text": "舉 Precision 漏洞例子時，"
      },
      {
       "start": 4.067,
       "end": 5.813,
       "text": "絕對別寫「全猜正常」，"
      },
      {
       "start": 5.813,
       "end": 7.876,
       "text": "那會讓分母是 0 無定義！"
      },
      {
       "start": 7.826,
       "end": 10.857,
       "text": "背起來「只抓最有把握的 1 筆」，"
      },
      {
       "start": 10.857,
       "end": 11.927,
       "text": "永遠最安全。"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 6｜(c) 為什麼 F1 能防作弊？盜刷中 FP 與 FN 誰代價大？",
   "code": {
    "add": [
     "36-41"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "那為什麼 F1 能同時堵死這兩種作弊？看公式 2PR 除以 P 加 R，這叫調和平均，分子是 P 乘以 R。"
    },
    {
     "speaker": "老師",
     "text": "只要 P 或 R 任何一個接近 0，F1 就會立刻暴跌到接近 0！像剛剛兩個作弊模型，F1 分別只有 0.02 和 0.04，只有兩個都高 F1 才會高。"
    },
    {
     "speaker": "男孩",
     "text": "那在真實信用卡盜刷裡，誤報 FP 和漏報 FN 哪個比較嚴重？"
    },
    {
     "speaker": "老師",
     "text": "FN 漏掉盜刷會造成直接金錢損失，通常代價更高；FP 鎖錯正常卡則是惹毛客人。實務上會優先拉高 Recall，遇到可疑交易先發簡訊驗證碼確認，就不會誤傷好客人。"
    },
    {
     "speaker": "老師",
     "text": "照著右邊作答紙檢查一下：公式、分數、4 位小數、和情境解釋全部寫齊，Problem 1 的 10 分就穩穩入袋了！"
    },
    {
     "speaker": "老師",
     "text": "最後檢查提示：寫完 (c) 小題回頭掃一眼：P 的漏洞、R 的漏洞、F1 調和平均、FP/FN 權衡四點有沒有齊全？四點齊全就是 4 分滿分！"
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
       "end": 3.943,
       "text": "那為什麼 F1 能同時堵死這兩種作弊？"
      },
      {
       "start": 3.893,
       "end": 6.739,
       "text": "看公式 2PR 除以 P 加 R，"
      },
      {
       "start": 6.739,
       "end": 9.753,
       "text": "這叫調和平均，分子是 P 乘以 R。"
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
       "end": 3.311,
       "text": "只要 P 或 R 任何一個接近 0，"
      },
      {
       "start": 3.311,
       "end": 5.988,
       "text": "F1 就會立刻暴跌到接近 0！"
      },
      {
       "start": 5.938,
       "end": 7.846,
       "text": "像剛剛兩個作弊模型，"
      },
      {
       "start": 7.846,
       "end": 11.664,
       "text": "F1 分別只有 0.02 和 0.04，"
      },
      {
       "start": 11.664,
       "end": 14.336,
       "text": "只有兩個都高 F1 才會高。"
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
       "end": 2.485,
       "text": "那在真實信用卡盜刷裡，"
      },
      {
       "start": 2.485,
       "end": 6.821,
       "text": "誤報 FP 和漏報 FN 哪個比較嚴重？"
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
       "end": 3.864,
       "text": "FN 漏掉盜刷會造成直接金錢損失，"
      },
      {
       "start": 3.864,
       "end": 5.414,
       "text": "通常代價更高；"
      },
      {
       "start": 5.414,
       "end": 8.735,
       "text": "FP 鎖錯正常卡則是惹毛客人。"
      },
      {
       "start": 8.685,
       "end": 11.52,
       "text": "實務上會優先拉高 Recall，"
      },
      {
       "start": 11.52,
       "end": 14.356,
       "text": "遇到可疑交易先發簡訊驗證碼確認，"
      },
      {
       "start": 14.356,
       "end": 15.951,
       "text": "就不會誤傷好客人。"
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
       "end": 3.238,
       "text": "照著右邊作答紙檢查一下：公式、分數、"
      },
      {
       "start": 3.238,
       "end": 6.027,
       "text": "4 位小數、和情境解釋全部寫齊，"
      },
      {
       "start": 6.027,
       "end": 10.037,
       "text": "Problem 1 的 10 分就穩穩入袋了！"
      }
     ]
    },
    {
     "src": "audio/s06_l06.mp3",
     "speaker": "老師",
     "voice": "zh-CN-YunyangNeural",
     "cues": [
      {
       "start": 0.1,
       "end": 1.414,
       "text": "最後檢查提示："
      },
      {
       "start": 1.414,
       "end": 4.23,
       "text": "寫完 (c) 小題回頭掃一眼："
      },
      {
       "start": 4.23,
       "end": 7.984,
       "text": "P 的漏洞、R 的漏洞、F1 調和平均、"
      },
      {
       "start": 7.984,
       "end": 10.988,
       "text": "FP/FN 權衡四點有沒有齊全？"
      },
      {
       "start": 10.938,
       "end": 13.763,
       "text": "四點齊全就是 4 分滿分！"
      }
     ]
    }
   ]
  }
 ]
};
