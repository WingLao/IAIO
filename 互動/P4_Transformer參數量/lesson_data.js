window.LESSON = {
 "title": "Problem 4｜Transformer 參數量速算（考場逐步實戰）",
 "subtitle": "讀題 → 2 的次方速算法 → Embedding / MHA / FFN 逐層拆解・男老師×男孩對話＋考場提示",
 "voice": "zh-CN-YunyangNeural",
 "rate": "-4%",
 "bpm": 102,
 "theme": {
  "accent": "#f07d2b"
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
  "done": "完成第 4 題",
  "restart": "再看一次",
  "step": "步驟",
  "paused": "暫停中・請在作答紙寫好這步再按「下一步」",
  "finished": "Problem 4 滿分通關！",
  "finishedSub": "背熟 2^20 = 1,048,576，考場 3 分鐘輕鬆抱走 10 分滿分！",
  "manual": "重點"
 },
 "codeTitle": "比賽作答紙｜Word 方程式 / LaTeX（Problem 4）",
 "code": [
  "=== Problem 4: Transformer Parameter Counting (10 pts) ===",
  "[讀題轉換成 2 的次方]  (必背：2^10 = 1,024 ; 2^20 = 1,048,576)",
  "  V = 16,384 = 2^14   |   d = 512 = 2^9   |   h = 8, d_k = d_v = 64",
  "  f = 2,048  = 2^11   |   L = 6 layers",
  "  Assumption: Weight matrices ONLY (biases & LayerNorm excluded).",
  "",
  "(a) Token Embedding Matrix [2 pts]:",
  "  One row of length d per token => V * d",
  "  = 16,384 * 512 = 2^14 * 2^9 = 2^23",
  "  = 8 * 2^20 = 8 * 1,048,576 = 8,388,608",
  "",
  "(b) Multi-Head Self-Attention (1 layer) [3 pts]:",
  "  Per head (i=1..8): W_Q^(i), W_K^(i), W_V^(i) each in R^(d x d_k)",
  "  All 8 heads Q, K, V: 3 * h * (d * d_k) = 3 * d * (h*d_k) = 3 * d^2",
  "  Output projection W_O in R^((h*d_v) x d) = R^(d x d) => + 1 * d^2",
  "  Total MHA (1 layer) = 4 * d^2 = 4 * 512^2",
  "                      = 2^2 * (2^9)^2 = 2^20 = 1,048,576",
  "",
  "(c) Position-wise FFN (1 layer: d -> f -> d) [2 pts]:",
  "  First linear map  (d -> f): d * f = 512 * 2,048 = 2^20 = 1,048,576",
  "  Second linear map (f -> d): f * d = 2,048 * 512 = 2^20 = 1,048,576",
  "  Total FFN (weights only)  = 2 * d * f = 2^21 = 2,097,152",
  "  (Note: if biases included: + f + d = +2048 + 512 => 2,099,712)",
  "",
  "(d) Total Model Parameters (Embedding + 6 layers) [3 pts]:",
  "  1 Transformer layer = MHA + FFN",
  "                      = 2^20 + 2 * 2^20 = 3 * 2^20 = 3,145,728",
  "  6 Transformer layers = 6 * (3 * 2^20) = 18 * 2^20 = 18,874,368",
  "  Grand Total = Embedding + 6 layers",
  "              = 8 * 2^20 + 18 * 2^20 = 26 * 2^20",
  "              = 26 * 1,048,576 = 27,262,976"
 ],
 "steps": [
  {
   "title": "Step 1｜讀題必勝技巧：全部換成 2 的次方！",
   "code": {
    "add": [
     "1-6"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "Problem 4 是全卷最快拿滿分 10 分的送分題！我們先讀題：詞彙量 V=16384、模型維度 d=512、8 個注意力頭、FFN 隱藏層 f=2048、共 L=6 層。"
    },
    {
     "speaker": "男孩",
     "text": "這些數字好大，一萬六千多乘五百多，手算長乘法好容易算錯！"
    },
    {
     "speaker": "老師",
     "text": "千萬不要硬做長乘法！全部換成 2 的次方：V 是 2 的 14 次方、d 是 2 的 9 次方、f 是 2 的 11 次方。只要背住 2 的 20 次方等於 1,048,576，整題用加減就能算完！"
    },
    {
     "speaker": "老師",
     "text": "還有第一行一定先寫明假設：只計權重矩陣，不計 bias 和 LayerNorm。"
    },
    {
     "speaker": "老師",
     "text": "考場搶分秘訣：這一題應該排在 Part B 第一個寫！只要先在草稿紙寫下 2^10 = 1024、2^20 = 1,048,576，全題完全不用做大數乘法，三分鐘穩拿 10 分！"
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
       "end": 4.099,
       "text": "Problem 4 是全卷最快拿滿分 10 分的送分題！"
      },
      {
       "start": 4.049,
       "end": 8.018,
       "text": "我們先讀題：詞彙量 V=16384、"
      },
      {
       "start": 8.018,
       "end": 12.207,
       "text": "模型維度 d=512、8 個注意力頭、"
      },
      {
       "start": 12.207,
       "end": 15.515,
       "text": "FFN 隱藏層 f=2048、"
      },
      {
       "start": 15.515,
       "end": 17.279,
       "text": "共 L=6 層。"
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
       "end": 4.449,
       "text": "這些數字好大，一萬六千多乘五百多，"
      },
      {
       "start": 4.449,
       "end": 7.264,
       "text": "手算長乘法好容易算錯！"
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
       "end": 2.433,
       "text": "千萬不要硬做長乘法！"
      },
      {
       "start": 2.383,
       "end": 4.0,
       "text": "全部換成 2 的次方："
      },
      {
       "start": 4.0,
       "end": 6.057,
       "text": "V 是 2 的 14 次方、"
      },
      {
       "start": 6.057,
       "end": 7.968,
       "text": "d 是 2 的 9 次方、"
      },
      {
       "start": 7.968,
       "end": 10.026,
       "text": "f 是 2 的 11 次方。"
      },
      {
       "start": 10.026,
       "end": 13.663,
       "text": "只要背住 2 的 20 次方等於 1,"
      },
      {
       "start": 13.663,
       "end": 17.109,
       "text": "048,576，整題用加減就能算完！"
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
       "end": 3.089,
       "text": "還有第一行一定先寫明假設：只計權重矩陣，"
      },
      {
       "start": 3.089,
       "end": 6.079,
       "text": "不計 bias 和 LayerNorm。"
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
       "end": 1.316,
       "text": "考場搶分秘訣："
      },
      {
       "start": 1.316,
       "end": 4.79,
       "text": "這一題應該排在 Part B 第一個寫！"
      },
      {
       "start": 4.74,
       "end": 9.425,
       "text": "只要先在草稿紙寫下 2^10 = 1024、"
      },
      {
       "start": 9.425,
       "end": 13.045,
       "text": "2^20 = 1,048,576，"
      },
      {
       "start": 13.045,
       "end": 15.6,
       "text": "全題完全不用做大數乘法，"
      },
      {
       "start": 15.6,
       "end": 17.943,
       "text": "三分鐘穩拿 10 分！"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 2｜(a) Token Embedding 矩陣：V × d",
   "code": {
    "add": [
     "7-11"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第一小題問 Token Embedding 矩陣參數量。想一下 Embedding 怎麼運作：詞彙表裡每個詞都有一列長度為 d 的向量。"
    },
    {
     "speaker": "男孩",
     "text": "共有 V 個詞，每個詞 d 個數字，所以矩陣大小就是 V 乘 d！"
    },
    {
     "speaker": "老師",
     "text": "沒錯！代入 2 的次方：2 的 14 次方乘 2 的 9 次方等於 2 的 23 次方，也就是 8 個 2 的 20 次方。拿 1,048,576 乘 8，立刻得到 8,388,608！"
    },
    {
     "speaker": "老師",
     "text": "符號提示：Embedding 矩陣別不小心寫成 V 加 d！記住「矩陣參數量永遠是輸入維度乘輸出維度」，V 列每列 d 個數，所以是 V 乘 d。"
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
       "end": 3.735,
       "text": "第一小題問 Token Embedding 矩陣參數量。"
      },
      {
       "start": 3.685,
       "end": 6.759,
       "text": "想一下 Embedding 怎麼運作："
      },
      {
       "start": 6.759,
       "end": 10.156,
       "text": "詞彙表裡每個詞都有一列長度為 d 的向量。"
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
       "end": 3.73,
       "text": "共有 V 個詞，每個詞 d 個數字，"
      },
      {
       "start": 3.73,
       "end": 6.756,
       "text": "所以矩陣大小就是 V 乘 d！"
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
       "end": 2.458,
       "text": "代入 2 的次方："
      },
      {
       "start": 2.458,
       "end": 7.076,
       "text": "2 的 14 次方乘 2 的 9 次方等於 2 的 23 次方，"
      },
      {
       "start": 7.076,
       "end": 9.674,
       "text": "也就是 8 個 2 的 20 次方。"
      },
      {
       "start": 9.674,
       "end": 13.035,
       "text": "拿 1,048,576 乘 8，"
      },
      {
       "start": 13.035,
       "end": 16.185,
       "text": "立刻得到 8,388,608！"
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
       "end": 0.851,
       "text": "符號提示："
      },
      {
       "start": 0.851,
       "end": 4.607,
       "text": "Embedding 矩陣別不小心寫成 V 加 d！"
      },
      {
       "start": 4.557,
       "end": 8.421,
       "text": "記住「矩陣參數量永遠是輸入維度乘輸出維度」，"
      },
      {
       "start": 8.421,
       "end": 10.353,
       "text": "V 列每列 d 個數，"
      },
      {
       "start": 10.353,
       "end": 12.109,
       "text": "所以是 V 乘 d。"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 3｜(b) 單層 MHA 多頭注意力：別漏了 W_O！",
   "code": {
    "add": [
     "12-18"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第二小題考單層多頭自注意力 MHA。先拆開來看：每個頭都有 Q、K、V 三個矩陣，大小是 d 乘 dk。"
    },
    {
     "speaker": "老師",
     "text": "因為 8 個頭拼起來 h 乘 dk 等於 8 乘 64 剛好等於 d=512，所以全部 8 個頭的 Q、K、V 合起來就是 3 倍的 d 平方！"
    },
    {
     "speaker": "男孩",
     "text": "那答案是 3 倍 d 平方嗎？"
    },
    {
     "speaker": "老師",
     "text": "小心！這是全場最高頻的扣分陷阱！多頭拼接之後，最後還要經過一個輸出投影矩陣 W_O，大小是 d 乘 d，再加 1 倍 d 平方！所以 MHA 總共是 4 倍 d 平方，也就是 2 的 2 次方乘 2 的 18 次方，剛好等於 1 個 2 的 20 次方：1,048,576！"
    },
    {
     "speaker": "老師",
     "text": "全場最高頻陷阱提示：MHA 有四個 d×d 矩陣——W_Q、W_K、W_V，再加最後合併多頭的輸出矩陣 W_O！把「4d²」圈起來，千萬別漏掉 W_O 寫成 3d²！"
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
       "end": 4.139,
       "text": "第二小題考單層多頭自注意力 MHA。"
      },
      {
       "start": 4.089,
       "end": 7.195,
       "text": "先拆開來看：每個頭都有 Q、K、"
      },
      {
       "start": 7.195,
       "end": 10.69,
       "text": "V 三個矩陣，大小是 d 乘 dk。"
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
       "end": 6.858,
       "text": "因為 8 個頭拼起來 h 乘 dk 等於 8 乘 64 剛好等於 d=512，"
      },
      {
       "start": 6.858,
       "end": 9.457,
       "text": "所以全部 8 個頭的 Q、K、"
      },
      {
       "start": 9.457,
       "end": 12.576,
       "text": "V 合起來就是 3 倍的 d 平方！"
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
       "end": 3.396,
       "text": "那答案是 3 倍 d 平方嗎？"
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
       "end": 1.235,
       "text": "小心！"
      },
      {
       "start": 1.185,
       "end": 4.219,
       "text": "這是全場最高頻的扣分陷阱！"
      },
      {
       "start": 4.219,
       "end": 5.512,
       "text": "多頭拼接之後，"
      },
      {
       "start": 5.512,
       "end": 9.022,
       "text": "最後還要經過一個輸出投影矩陣 W_O，"
      },
      {
       "start": 9.022,
       "end": 10.869,
       "text": "大小是 d 乘 d，"
      },
      {
       "start": 10.869,
       "end": 13.086,
       "text": "再加 1 倍 d 平方！"
      },
      {
       "start": 13.086,
       "end": 16.257,
       "text": "所以 MHA 總共是 4 倍 d 平方，"
      },
      {
       "start": 16.257,
       "end": 20.063,
       "text": "也就是 2 的 2 次方乘 2 的 18 次方，"
      },
      {
       "start": 20.063,
       "end": 23.076,
       "text": "剛好等於 1 個 2 的 20 次方："
      },
      {
       "start": 23.076,
       "end": 24.661,
       "text": "1,048,576！"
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
       "end": 2.556,
       "text": "全場最高頻陷阱提示："
      },
      {
       "start": 2.556,
       "end": 7.467,
       "text": "MHA 有四個 d×d 矩陣——W_Q、"
      },
      {
       "start": 7.467,
       "end": 9.432,
       "text": "W_K、W_V，"
      },
      {
       "start": 9.432,
       "end": 13.852,
       "text": "再加最後合併多頭的輸出矩陣 W_O！"
      },
      {
       "start": 13.802,
       "end": 16.213,
       "text": "把「4d²」圈起來，"
      },
      {
       "start": 16.213,
       "end": 20.313,
       "text": "千萬別漏掉 W_O 寫成 3d²！"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 4｜(c) 單層 FFN 前饋網路：兩次線性變換",
   "code": {
    "add": [
     "19-24"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第三小題考單層 FFN。FFN 會先把維度從 d 放大到 f，再從 f 縮回 d，共有兩個權重矩陣！"
    },
    {
     "speaker": "男孩",
     "text": "第一個矩陣是 512 乘 2048 等於 2 的 20 次方；第二個矩陣是 2048 乘 512，也是 2 的 20 次方！"
    },
    {
     "speaker": "老師",
     "text": "對！兩個加起來剛好是 2 倍的 2 的 20 次方，等於 2,097,152。題目還括號問了「若計入 bias 會是多少」，別忘了補寫一句：加上第一層 f=2048 個 bias 和第二層 d=512 個 bias，總共 2,099,712，把這 0.5 分穩穩賺進來！"
    },
    {
     "speaker": "老師",
     "text": "拿滿分細節提示：FFN 兩層分別是 d到f 和 f到d，共 2df；就算題目說只算權重，順手補一句「若計入 bias 需加 f+d 得 2,099,712」，既符合括號要求又展現專業！"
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
       "end": 3.019,
       "text": "第三小題考單層 FFN。"
      },
      {
       "start": 2.969,
       "end": 6.374,
       "text": "FFN 會先把維度從 d 放大到 f，"
      },
      {
       "start": 6.374,
       "end": 9.779,
       "text": "再從 f 縮回 d，共有兩個權重矩陣！"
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
       "end": 6.52,
       "text": "第一個矩陣是 512 乘 2048 等於 2 的 20 次方；"
      },
      {
       "start": 6.52,
       "end": 10.248,
       "text": "第二個矩陣是 2048 乘 512，"
      },
      {
       "start": 10.248,
       "end": 12.941,
       "text": "也是 2 的 20 次方！"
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
       "end": 5.051,
       "text": "兩個加起來剛好是 2 倍的 2 的 20 次方，"
      },
      {
       "start": 5.051,
       "end": 7.266,
       "text": "等於 2,097,152。"
      },
      {
       "start": 7.266,
       "end": 11.18,
       "text": "題目還括號問了「若計入 bias 會是多少」，"
      },
      {
       "start": 11.18,
       "end": 12.541,
       "text": "別忘了補寫一句："
      },
      {
       "start": 12.541,
       "end": 19.008,
       "text": "加上第一層 f=2048 個 bias 和第二層 d=512 個 bias，"
      },
      {
       "start": 19.008,
       "end": 21.22,
       "text": "總共 2,099,712，"
      },
      {
       "start": 21.22,
       "end": 23.603,
       "text": "把這 0.5 分穩穩賺進來！"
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
       "end": 1.63,
       "text": "拿滿分細節提示："
      },
      {
       "start": 1.63,
       "end": 5.454,
       "text": "FFN 兩層分別是 d到f 和 f到d，"
      },
      {
       "start": 5.454,
       "end": 8.513,
       "text": "共 2df；就算題目說只算權重，"
      },
      {
       "start": 8.513,
       "end": 13.485,
       "text": "順手補一句「若計入 bias 需加 f+d 得 2,"
      },
      {
       "start": 13.485,
       "end": 15.205,
       "text": "099,712」，"
      },
      {
       "start": 15.205,
       "end": 17.691,
       "text": "既符合括號要求又展現專業！"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 5｜(d) 全模型總參數量：用「幾個 2^20」秒殺！",
   "code": {
    "add": [
     "25-31"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "最後一題算全模型總參數量！看 2 的次方有多好用：單層 Transformer 是 MHA（1 個 2^20）加 FFN（2 個 2^20），等於 3 個 2^20，也就是 3,145,728。"
    },
    {
     "speaker": "男孩",
     "text": "共有 6 層，所以 6 層合起來是 6 乘 3 等於 18 個 2^20，也就是 18,874,368！"
    },
    {
     "speaker": "老師",
     "text": "再加上底層 Embedding 的 8 個 2^20，全模型總共是 8 加 18 等於 26 個 2^20！算一次 26 乘 1,048,576，得到 27,262,976！整個 Problem 4 乾乾淨淨、毫無誤差，10 分全拿！"
    },
    {
     "speaker": "老師",
     "text": "最終驗算技巧：全部統一換成「幾個 2^20」相加（8 + 6×3 = 26），最後才乘一次 1,048,576，算完用尾數檢驗：6×6 尾數是 6，跟 27,262,976 完美吻合！"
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
       "end": 2.993,
       "text": "最後一題算全模型總參數量！"
      },
      {
       "start": 2.943,
       "end": 4.981,
       "text": "看 2 的次方有多好用："
      },
      {
       "start": 4.981,
       "end": 12.796,
       "text": "單層 Transformer 是 MHA（1 個 2^20）加 FFN（2 個 2^20），"
      },
      {
       "start": 12.796,
       "end": 15.854,
       "text": "等於 3 個 2^20，也就是 3,"
      },
      {
       "start": 15.854,
       "end": 17.214,
       "text": "145,728。"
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
       "end": 1.555,
       "text": "共有 6 層，"
      },
      {
       "start": 1.555,
       "end": 7.791,
       "text": "所以 6 層合起來是 6 乘 3 等於 18 個 2^20，"
      },
      {
       "start": 7.791,
       "end": 10.909,
       "text": "也就是 18,874,368！"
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
       "end": 4.222,
       "text": "再加上底層 Embedding 的 8 個 2^20，"
      },
      {
       "start": 4.222,
       "end": 8.344,
       "text": "全模型總共是 8 加 18 等於 26 個 2^20！"
      },
      {
       "start": 8.294,
       "end": 12.71,
       "text": "算一次 26 乘 1,048,576，"
      },
      {
       "start": 12.71,
       "end": 15.964,
       "text": "得到 27,262,976！"
      },
      {
       "start": 15.964,
       "end": 18.714,
       "text": "整個 Problem 4 乾乾淨淨、"
      },
      {
       "start": 18.714,
       "end": 20.547,
       "text": "毫無誤差，10 分全拿！"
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
       "text": "最終驗算技巧："
      },
      {
       "start": 1.547,
       "end": 8.164,
       "text": "全部統一換成「幾個 2^20」相加（8 + 6×3 = 26），"
      },
      {
       "start": 8.164,
       "end": 11.679,
       "text": "最後才乘一次 1,048,576，"
      },
      {
       "start": 11.679,
       "end": 15.401,
       "text": "算完用尾數檢驗：6×6 尾數是 6，"
      },
      {
       "start": 15.401,
       "end": 19.123,
       "text": "跟 27,262,976 完美吻合！"
      }
     ]
    }
   ]
  }
 ]
};
