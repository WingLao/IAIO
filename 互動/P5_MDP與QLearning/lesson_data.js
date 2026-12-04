window.LESSON = {
 "title": "Problem 5｜MDP、Bellman 方程與 Q-Learning（考場逐步實戰）",
 "subtitle": "讀題 → 轉移表合併機率 → 下排歸零降維 → 聯立方程求解 → Q-Learning・男老師×男孩對話＋考場提示",
 "voice": "zh-CN-YunyangNeural",
 "rate": "-4%",
 "bpm": 102,
 "theme": {
  "accent": "#7c4dff"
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
  "done": "完成第 5 題",
  "restart": "再看一次",
  "step": "步驟",
  "paused": "暫停中・請在作答紙寫好這步再按「下一步」",
  "finished": "Problem 5 滿分通關！",
  "finishedSub": "你已完全掌握 MDP 轉移表、降維技巧、矩陣聯立求解與 Q-learning 更新！",
  "manual": "重點"
 },
 "codeTitle": "比賽作答紙｜Word 方程式 / LaTeX（Problem 5）",
 "code": [
  "=== Problem 5: MDP, Bellman Equations & Q-Learning (14 pts) ===",
  "[讀題] 2x3 Grid:  Top [s1, s2, s3]  |  Bottom [s4, s5, s6]",
  "  Dynamics: 0.7 intended + 0.1 left + 0.1 right + 0.1 down (wall -> stay)",
  "  Policy pi: pi(s1)=right ; pi(s2..s6)=down  |  gamma = 0.8",
  "  Rewards: R(s1,right)=2, R(s2,down)=3, all others = 0",
  "",
  "(a) Transition Table P(s' | s, pi(s)) [3 pts]:",
  "  s1 (right): 0.7->s2, 0.1 left->s1(wall), 0.1 right->s2, 0.1 down->s4",
  "              => s1: 0.1,  s2: 0.8,  s4: 0.1  (Sum = 1.0 OK)",
  "  s2 (down) : 0.7->s5, 0.1 left->s1, 0.1 right->s3, 0.1 down->s5",
  "              => s1: 0.1,  s3: 0.1,  s5: 0.8  (Sum = 1.0 OK)",
  "  s3 (down) : 0.7->s6, 0.1 left->s2, 0.1 right->s3(wall), 0.1 down->s6",
  "              => s2: 0.1,  s3: 0.1,  s6: 0.8  (Sum = 1.0 OK)",
  "",
  "(b) Initial Q^(0) & Bellman Equation for V_pi(s1) [3 pts]:",
  "  With V^(0)(s) = 0 for all s:",
  "    Q^(0)(s1, right) = 2 + 0.8*(0.1*0 + 0.8*0 + 0.1*0) = 2",
  "  Bellman expectation equation for V_pi(s1):",
  "    V_pi(s1) = 2 + 0.8 * (0.1*V_pi(s1) + 0.8*V_pi(s2) + 0.1*V_pi(s4))",
  "",
  "(c) State Reduction, Matrix Form & Exact Solution [6 pts]:",
  "  1) Bottom row: No action or slip moves UP, so once in {s4,s5,s6}",
  "     the agent can never return to top row; all rewards there are 0.",
  "     Hence V_pi(s4) = V_pi(s5) = V_pi(s6) = 0.",
  "  2) Substitute V4=V5=V6=0 into the 3 top-row Bellman equations:",
  "     V1 = 2 + 0.8(0.1*V1 + 0.8*V2)  =>  0.92*V1 - 0.64*V2         = 2  (1)",
  "     V2 = 3 + 0.8(0.1*V1 + 0.1*V3)  => -0.08*V1 + 1.00*V2 - 0.08*V3 = 3  (2)",
  "     V3 = 0 + 0.8(0.1*V2 + 0.1*V3)  =>           -0.08*V2 + 0.92*V3 = 0  (3)",
  "     Matrix form:  [ 0.92  -0.64   0   ] [V1]   [2]",
  "                   [-0.08   1.00 -0.08 ] [V2] = [3]",
  "                   [ 0     -0.08  0.92 ] [V3]   [0]",
  "  3) Step-by-step Elimination:",
  "     From (3): V3 = (0.08/0.92)*V2 = (2/23)*V2",
  "     Plug V3 into (2): -0.08*V1 + (1 - 0.08*2/23)*V2 = 3",
  "       => -46*V1 + 571*V2 = 1725   (times 575)",
  "     From (1) * 50:  46*V1 - 32*V2 = 100",
  "     Add both:  539*V2 = 1825  =>  V2 = 1825/539 = 3.3859",
  "     Back-sub:  V1 = (50 + 16*V2)/23 = 56150/12397 = 4.5293",
  "                V3 = (2/23)*V2       =  3650/12397 = 0.2944",
  "",
  "(d) One-Step Q-Learning Update [2 pts]:",
  "  Q_new = Q_old + alpha * [ r + gamma * max_a' Q(s',a') - Q_old ]",
  "        = 1.0 + 0.5 * [ 2 + 0.8 * 2.5 - 1.0 ]",
  "        = 1.0 + 0.5 * [ 2 + 2.0 - 1.0 ] = 1.0 + 1.5 = 2.5000"
 ],
 "steps": [
  {
   "title": "Step 1｜讀題：看懂 2×3 網格、隨機偏移與撞牆規則",
   "code": {
    "add": [
     "1-6"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "Problem 5 是全卷配分最高（14 分）的強化學習大題，我們一步一步拆開其實非常順手！先讀清楚規則："
    },
    {
     "speaker": "老師",
     "text": "網格共 6 格：上排 s1、s2、s3，下排 s4、s5、s6。策略規定在 s1 往右走，其他五格全都往下走。折扣因子 gamma 是 0.8。"
    },
    {
     "speaker": "男孩",
     "text": "隨機偏移是什麼意思？每次選完方向後有 0.7 照走，另外 0.1 往左、0.1 往右、0.1 往下，而且撞牆會留在原地？"
    },
    {
     "speaker": "老師",
     "text": "沒錯！而且注意回報寫在「狀態＋動作」上：只有 (s1, 右) 拿 2 分、(s2, 下) 拿 3 分，其他全都是 0。"
    },
    {
     "speaker": "老師",
     "text": "讀題畫圖提示：立刻在草稿紙畫一個 2×3 格子，把策略箭頭（到 或 ↓）和獎勵（R=2, R=3）直接標在格子裡，看圖列轉移機率才不會眼花！"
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
       "end": 5.305,
       "text": "Problem 5 是全卷配分最高（14 分）的強化學習大題，"
      },
      {
       "start": 5.305,
       "end": 7.823,
       "text": "我們一步一步拆開其實非常順手！"
      },
      {
       "start": 7.773,
       "end": 9.635,
       "text": "先讀清楚規則："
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
       "end": 4.764,
       "text": "網格共 6 格：上排 s1、s2、s3，"
      },
      {
       "start": 4.764,
       "end": 7.563,
       "text": "下排 s4、s5、s6。"
      },
      {
       "start": 7.513,
       "end": 10.258,
       "text": "策略規定在 s1 往右走，"
      },
      {
       "start": 10.258,
       "end": 12.37,
       "text": "其他五格全都往下走。"
      },
      {
       "start": 12.37,
       "end": 15.313,
       "text": "折扣因子 gamma 是 0.8。"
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
       "end": 2.81,
       "text": "隨機偏移是什麼意思？"
      },
      {
       "start": 2.76,
       "end": 6.335,
       "text": "每次選完方向後有 0.7 照走，"
      },
      {
       "start": 6.335,
       "end": 10.134,
       "text": "另外 0.1 往左、0.1 往右、"
      },
      {
       "start": 10.134,
       "end": 13.932,
       "text": "0.1 往下，而且撞牆會留在原地？"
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
       "end": 1.209,
       "text": "沒錯！"
      },
      {
       "start": 1.159,
       "end": 4.123,
       "text": "而且注意回報寫在「狀態＋動作」上："
      },
      {
       "start": 4.123,
       "end": 7.609,
       "text": "只有 (s1,右) 拿 2 分、(s2,"
      },
      {
       "start": 7.609,
       "end": 10.573,
       "text": "下) 拿 3 分，其他全都是 0。"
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
       "end": 1.543,
       "text": "讀題畫圖提示："
      },
      {
       "start": 1.543,
       "end": 5.046,
       "text": "立刻在草稿紙畫一個 2×3 格子，"
      },
      {
       "start": 5.046,
       "end": 9.168,
       "text": "把策略箭頭（到,或 ↓）和獎勵（R=2,"
      },
      {
       "start": 9.168,
       "end": 11.642,
       "text": "R=3）直接標在格子裡，"
      },
      {
       "start": 11.642,
       "end": 14.321,
       "text": "看圖列轉移機率才不會眼花！"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 2｜(a) 建立轉移機率表：合併同向機率＋檢查總和為 1",
   "code": {
    "add": [
     "7-14"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第一小題是整題的地基，一定要算到零失誤！我們逐格把四個方向列出來合併。"
    },
    {
     "speaker": "老師",
     "text": "先看 s1 選「右」：0.7 往右到 s2；0.1 往左撞牆留在 s1；0.1 往右又到 s2；0.1 往下到 s4。合併兩個 s2，得到 s1 0.1、s2 0.8、s4 0.1，加起來 1.0！"
    },
    {
     "speaker": "男孩",
     "text": "那 s2 選「下」呢？0.7 往下到 s5，0.1 往左到 s1，0.1 往右到 s3，0.1 往下又到 s5！合併後是 s1 0.1、s3 0.1、s5 0.8，總和也是 1.0！"
    },
    {
     "speaker": "老師",
     "text": "最後 s3 選「下」：0.7 加 0.1 往下到 s6 等於 0.8，0.1 往左到 s2，0.1 往右撞牆留在 s3！三列機率加總全是 1.0，3 分穩穩到手！"
    },
    {
     "speaker": "老師",
     "text": "轉移表防錯鐵律：算完每一列的機率後，務必做兩次檢查——第一，同一個目的地的 0.7 和 0.1 有沒有合併成 0.8？第二，整列加起來是不是剛好等於 1.0？"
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
       "end": 4.034,
       "text": "第一小題是整題的地基，一定要算到零失誤！"
      },
      {
       "start": 3.984,
       "end": 7.382,
       "text": "我們逐格把四個方向列出來合併。"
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
       "end": 2.144,
       "text": "先看 s1 選「右」："
      },
      {
       "start": 2.144,
       "end": 4.189,
       "text": "0.7 往右到 s2；"
      },
      {
       "start": 4.189,
       "end": 6.791,
       "text": "0.1 往左撞牆留在 s1；"
      },
      {
       "start": 6.791,
       "end": 9.021,
       "text": "0.1 往右又到 s2；"
      },
      {
       "start": 9.021,
       "end": 11.066,
       "text": "0.1 往下到 s4。"
      },
      {
       "start": 11.016,
       "end": 14.49,
       "text": "合併兩個 s2，得到 s1 0.1、"
      },
      {
       "start": 14.49,
       "end": 17.193,
       "text": "s2 0.8、s4 0.1，"
      },
      {
       "start": 17.193,
       "end": 18.737,
       "text": "加起來 1.0！"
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
       "end": 2.016,
       "text": "那 s2 選「下」呢？"
      },
      {
       "start": 1.966,
       "end": 4.086,
       "text": "0.7 往下到 s5，"
      },
      {
       "start": 4.086,
       "end": 6.206,
       "text": "0.1 往左到 s1，"
      },
      {
       "start": 6.206,
       "end": 8.326,
       "text": "0.1 往右到 s3，"
      },
      {
       "start": 8.326,
       "end": 10.638,
       "text": "0.1 往下又到 s5！"
      },
      {
       "start": 10.638,
       "end": 15.013,
       "text": "合併後是 s1 0.1、s3 0.1、"
      },
      {
       "start": 15.013,
       "end": 18.698,
       "text": "s5 0.8，總和也是 1.0！"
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
       "end": 2.024,
       "text": "最後 s3 選「下」："
      },
      {
       "start": 2.024,
       "end": 6.223,
       "text": "0.7 加 0.1 往下到 s6 等於 0.8，"
      },
      {
       "start": 6.223,
       "end": 8.148,
       "text": "0.1 往左到 s2，"
      },
      {
       "start": 8.148,
       "end": 10.597,
       "text": "0.1 往右撞牆留在 s3！"
      },
      {
       "start": 10.547,
       "end": 13.167,
       "text": "三列機率加總全是 1.0，"
      },
      {
       "start": 13.167,
       "end": 14.779,
       "text": "3 分穩穩到手！"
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
       "end": 3.239,
       "text": "轉移表防錯鐵律：算完每一列的機率後，"
      },
      {
       "start": 3.239,
       "end": 5.331,
       "text": "務必做兩次檢查——第一，"
      },
      {
       "start": 5.331,
       "end": 10.389,
       "text": "同一個目的地的 0.7 和 0.1 有沒有合併成 0.8？"
      },
      {
       "start": 10.339,
       "end": 14.271,
       "text": "第二，整列加起來是不是剛好等於 1.0？"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 3｜(b) 初始 Q 值與寫出 V_pi(s1) 的 Bellman 方程",
   "code": {
    "add": [
     "15-20"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第二小題超送分！如果一開始所有狀態價值 V 都是 0，問 Q(s1, 右) 等於多少？"
    },
    {
     "speaker": "男孩",
     "text": "後面乘上 0.8 的未來價值全部都是 0，所以只剩下即時回報 R(s1, 右) 等於 2！"
    },
    {
     "speaker": "老師",
     "text": "答對了！再把剛剛第一小題算好的 s1 轉移機率填進 Bellman 方程：V(s1) 等於 2 加上 0.8 乘以括號（0.1 倍 V(s1) 加 0.8 倍 V(s2) 加 0.1 倍 V(s4)）。切記別漏乘 0.8！"
    },
    {
     "speaker": "老師",
     "text": "寫方程避坑提示：Bellman 方程最常掉的坑是「忘記乘折扣因子 gamma = 0.8」！記住架構：即時回報 R，加上 gamma 乘以未來期望價值。"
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
       "end": 2.081,
       "text": "第二小題超送分！"
      },
      {
       "start": 2.031,
       "end": 5.335,
       "text": "如果一開始所有狀態價值 V 都是 0，"
      },
      {
       "start": 5.335,
       "end": 7.943,
       "text": "問 Q(s1,右) 等於多少？"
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
       "end": 4.638,
       "text": "後面乘上 0.8 的未來價值全部都是 0，"
      },
      {
       "start": 4.638,
       "end": 7.879,
       "text": "所以只剩下即時回報 R(s1,"
      },
      {
       "start": 7.879,
       "end": 9.607,
       "text": "右) 等於 2！"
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
       "end": 1.339,
       "text": "答對了！"
      },
      {
       "start": 1.289,
       "end": 6.193,
       "text": "再把剛剛第一小題算好的 s1 轉移機率填進 Bellman 方程："
      },
      {
       "start": 6.193,
       "end": 15.703,
       "text": "V(s1) 等於 2 加上 0.8 乘以括號（0.1 倍 V(s1) 加 0.8 倍 V(s2) 加 0.1 倍 V(s4)）。"
      },
      {
       "start": 15.703,
       "end": 17.865,
       "text": "切記別漏乘 0.8！"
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
       "end": 1.357,
       "text": "寫方程避坑提示："
      },
      {
       "start": 1.357,
       "end": 7.329,
       "text": "Bellman 方程最常掉的坑是「忘記乘折扣因子 gamma = 0.8」！"
      },
      {
       "start": 7.279,
       "end": 9.378,
       "text": "記住架構：即時回報 R，"
      },
      {
       "start": 9.378,
       "end": 12.526,
       "text": "加上 gamma 乘以未來期望價值。"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 4｜(c) 關鍵降維：為什麼下排 s4、s5、s6 價值全為 0？",
   "code": {
    "add": [
     "21-31"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "第三小題看似要解 6 個未知數，但我們先觀察整個網格的移動方向：策略沒選過「上」，隨機偏移也只有左、右、下，根本沒有任何機會往上走！"
    },
    {
     "speaker": "男孩",
     "text": "所以一旦掉進下排 s4、s5、s6，就永遠回不去上排拿獎勵了，而且下排本身回報全是 0，所以 V(s4) = V(s5) = V(s6) = 0！"
    },
    {
     "speaker": "老師",
     "text": "太厲害了！把這三個 0 代進上排三條方程，再把未知數移到左邊：第一條 0.92 V1 減 0.64 V2 等於 2；第二條負 0.08 V1 加 V2 減 0.08 V3 等於 3；第三條負 0.08 V2 加 0.92 V3 等於 0！"
    },
    {
     "speaker": "老師",
     "text": "最後寫成右邊的 3 乘 3 矩陣方程 Av = b。提醒同學：就算考場時間不夠，寫到這裡就已經穩拿一半以上的步驟分！"
    },
    {
     "speaker": "老師",
     "text": "考場搶分策略提示：解 Bellman 系統第一步永遠先找「值為 0 或只依賴自己」的狀態砍掉！另外在 Word 打 3×3 矩陣可用 (\\matrix(0.92&-0.64&0@-0.08&1&-0.08@0&-0.08&0.92))，矩陣寫出來就有步驟分！"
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
       "end": 3.352,
       "text": "第三小題看似要解 6 個未知數，"
      },
      {
       "start": 3.352,
       "end": 6.604,
       "text": "但我們先觀察整個網格的移動方向："
      },
      {
       "start": 6.604,
       "end": 10.668,
       "text": "策略沒選過「上」，隨機偏移也只有左、右、"
      },
      {
       "start": 10.668,
       "end": 13.514,
       "text": "下，根本沒有任何機會往上走！"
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
       "end": 4.374,
       "text": "所以一旦掉進下排 s4、s5、s6，"
      },
      {
       "start": 4.374,
       "end": 7.461,
       "text": "就永遠回不去上排拿獎勵了，"
      },
      {
       "start": 7.461,
       "end": 10.547,
       "text": "而且下排本身回報全是 0，"
      },
      {
       "start": 10.547,
       "end": 17.433,
       "text": "所以 V(s4) = V(s5) = V(s6) = 0！"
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
       "end": 1.521,
       "text": "太厲害了！"
      },
      {
       "start": 1.471,
       "end": 4.09,
       "text": "把這三個 0 代進上排三條方程，"
      },
      {
       "start": 4.09,
       "end": 5.726,
       "text": "再把未知數移到左邊："
      },
      {
       "start": 5.726,
       "end": 10.144,
       "text": "第一條 0.92 V1 減 0.64 V2 等於 2；"
      },
      {
       "start": 10.144,
       "end": 15.544,
       "text": "第二條負 0.08 V1 加 V2 減 0.08 V3 等於 3；"
      },
      {
       "start": 15.544,
       "end": 20.126,
       "text": "第三條負 0.08 V2 加 0.92 V3 等於 0！"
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
       "end": 4.751,
       "text": "最後寫成右邊的 3 乘 3 矩陣方程 Av = b。"
      },
      {
       "start": 4.701,
       "end": 7.549,
       "text": "提醒同學：就算考場時間不夠，"
      },
      {
       "start": 7.549,
       "end": 11.211,
       "text": "寫到這裡就已經穩拿一半以上的步驟分！"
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
       "end": 1.606,
       "text": "考場搶分策略提示："
      },
      {
       "start": 1.606,
       "end": 7.967,
       "text": "解 Bellman 系統第一步永遠先找「值為 0 或只依賴自己」的狀態砍掉！"
      },
      {
       "start": 7.917,
       "end": 21.423,
       "text": "另外在 Word 打 3×3 矩陣可用 (\\matrix(0.92&-0.64&0@-0.08&1&-0.08@0&-0.08&0.92))，"
      },
      {
       "start": 21.423,
       "end": 23.516,
       "text": "矩陣寫出來就有步驟分！"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 5｜(c) 不跳步代入消元，算出 V1、V2、V3",
   "code": {
    "add": [
     "32-39"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "有時間我們就把這三元一次聯立方程穩穩解完！觀察第三條最簡單：直接解出 V3 等於 0.92 分之 0.08 倍 V2，約分就是 23 分之 2 倍 V2。"
    },
    {
     "speaker": "老師",
     "text": "把 V3 代入第二條方程，整條乘上 575 去掉小數和分母，變成負 46 V1 加 571 V2 等於 1725。"
    },
    {
     "speaker": "男孩",
     "text": "剛好第一條乘上 50 是 46 V1 減 32 V2 等於 100！兩式相加直接消掉 V1！"
    },
    {
     "speaker": "老師",
     "text": "漂亮！571 減 32 等於 539，所以 539 V2 等於 1825，除出來 V2 約 3.3859！再代回去立刻算出 V1 約 4.5293，V3 約 0.2944！"
    },
    {
     "speaker": "老師",
     "text": "解方程技巧提示：遇到 0.92、0.08 這種小數方程，先整條乘上 100 或 25 換成整數再消元，手算準確率直接提高十倍！算完把結果代回第一條驗算 0.92×4.5293 − 0.64×3.3859 ≈ 2.0000！"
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
       "end": 4.868,
       "text": "有時間我們就把這三元一次聯立方程穩穩解完！"
      },
      {
       "start": 4.818,
       "end": 6.329,
       "text": "觀察第三條最簡單："
      },
      {
       "start": 6.329,
       "end": 11.197,
       "text": "直接解出 V3 等於 0.92 分之 0.08 倍 V2，"
      },
      {
       "start": 11.197,
       "end": 14.219,
       "text": "約分就是 23 分之 2 倍 V2。"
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
       "end": 2.515,
       "text": "把 V3 代入第二條方程，"
      },
      {
       "start": 2.515,
       "end": 5.673,
       "text": "整條乘上 575 去掉小數和分母，"
      },
      {
       "start": 5.673,
       "end": 10.688,
       "text": "變成負 46 V1 加 571 V2 等於 1725。"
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
       "end": 6.261,
       "text": "剛好第一條乘上 50 是 46 V1 減 32 V2 等於 100！"
      },
      {
       "start": 6.211,
       "end": 9.479,
       "text": "兩式相加直接消掉 V1！"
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
       "end": 1.222,
       "text": "漂亮！"
      },
      {
       "start": 1.172,
       "end": 4.351,
       "text": "571 減 32 等於 539，"
      },
      {
       "start": 4.351,
       "end": 7.928,
       "text": "所以 539 V2 等於 1825，"
      },
      {
       "start": 7.928,
       "end": 11.107,
       "text": "除出來 V2 約 3.3859！"
      },
      {
       "start": 11.107,
       "end": 15.059,
       "text": "再代回去立刻算出 V1 約 4.5293，"
      },
      {
       "start": 15.059,
       "end": 17.318,
       "text": "V3 約 0.2944！"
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
       "end": 3.183,
       "text": "解方程技巧提示：遇到 0.92、"
      },
      {
       "start": 3.183,
       "end": 5.494,
       "text": "0.08 這種小數方程，"
      },
      {
       "start": 5.494,
       "end": 9.926,
       "text": "先整條乘上 100 或 25 換成整數再消元，"
      },
      {
       "start": 9.926,
       "end": 12.238,
       "text": "手算準確率直接提高十倍！"
      },
      {
       "start": 12.188,
       "end": 22.409,
       "text": "算完把結果代回第一條驗算 0.92×4.5293 − 0.64×3.3859 ≈ 2.0000！"
      }
     ]
    }
   ]
  },
  {
   "title": "Step 6｜(d) Q-Learning 單步更新（直接代入拿 2 分！）",
   "code": {
    "add": [
     "40-44"
    ]
   },
   "lines": [
    {
     "speaker": "老師",
     "text": "最後第四小題是獨立的 2 分送分題，就算前面聯立方程跳過也能直接做！"
    },
    {
     "speaker": "老師",
     "text": "照著題目給的 Q-learning 更新公式代入數字：舊值 1.0，加上學習率 0.5 乘以中括號「即時回報 2，加上折扣 0.8 乘未來最大 Q 值 2.5，再減去舊值 1.0」。"
    },
    {
     "speaker": "男孩",
     "text": "先算括號內：0.8 乘 2.5 等於 2.0，所以 2 加 2.0 減 1.0 等於 3.0！再乘 0.5 得 1.5，最後 1.0 加 1.5 等於 2.5000！"
    },
    {
     "speaker": "老師",
     "text": "完全精準！Problem 5 十四分全部拆解完畢！"
    },
    {
     "speaker": "老師",
     "text": "時間管理提示：如果這題前面卡關，務必先跳下來做 (d) 小題的 Q-learning！它跟前面聯立方程完全獨立，代入一次加減乘除 30 秒穩拿 2 分！"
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
       "end": 3.83,
       "text": "最後第四小題是獨立的 2 分送分題，"
      },
      {
       "start": 3.83,
       "end": 7.146,
       "text": "就算前面聯立方程跳過也能直接做！"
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
       "end": 4.474,
       "text": "照著題目給的 Q-learning 更新公式代入數字："
      },
      {
       "start": 4.474,
       "end": 5.608,
       "text": "舊值 1.0，"
      },
      {
       "start": 5.608,
       "end": 9.334,
       "text": "加上學習率 0.5 乘以中括號「即時回報 2，"
      },
      {
       "start": 9.334,
       "end": 13.06,
       "text": "加上折扣 0.8 乘未來最大 Q 值 2.5，"
      },
      {
       "start": 13.06,
       "end": 14.842,
       "text": "再減去舊值 1.0」。"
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
       "end": 1.224,
       "text": "先算括號內："
      },
      {
       "start": 1.224,
       "end": 4.408,
       "text": "0.8 乘 2.5 等於 2.0，"
      },
      {
       "start": 4.408,
       "end": 8.904,
       "text": "所以 2 加 2.0 減 1.0 等於 3.0！"
      },
      {
       "start": 8.854,
       "end": 11.233,
       "text": "再乘 0.5 得 1.5，"
      },
      {
       "start": 11.233,
       "end": 15.443,
       "text": "最後 1.0 加 1.5 等於 2.5000！"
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
       "end": 1.704,
       "text": "完全精準！"
      },
      {
       "start": 1.654,
       "end": 4.857,
       "text": "Problem 5 十四分全部拆解完畢！"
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
       "end": 2.654,
       "text": "時間管理提示：如果這題前面卡關，"
      },
      {
       "start": 2.654,
       "end": 6.964,
       "text": "務必先跳下來做 (d) 小題的 Q-learning！"
      },
      {
       "start": 6.914,
       "end": 9.484,
       "text": "它跟前面聯立方程完全獨立，"
      },
      {
       "start": 9.484,
       "end": 13.438,
       "text": "代入一次加減乘除 30 秒穩拿 2 分！"
      }
     ]
    }
   ]
  }
 ]
};
