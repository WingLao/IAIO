// Part A1：單選題 Q1–Q10（一題一題 3D 動畫）
window.SCENE_BUILDER = function (THREE, api) {
  const FONT = '"PingFang TC","Noto Sans TC","Helvetica Neue",sans-serif';
  function textPanel(lines, w, h) {
    const W = 1024, H = Math.max(64, Math.round(W * h / w));
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d');
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const total = lines.reduce((s, l) => s + l.size, 0);
    let y = H * (1 - total) / 2;
    for (const l of lines) {
      let px = Math.round(H * l.size * 0.78);
      g.font = `${l.bold ? 800 : 600} ${px}px ${FONT}`;
      while (g.measureText(l.t).width > W * 0.92 && px > 12) { px -= 2; g.font = `${l.bold ? 800 : 600} ${px}px ${FONT}`; }
      g.fillStyle = l.color;
      g.fillText(l.t, W / 2, y + H * l.size / 2);
      y += H * l.size;
    }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
  }
  function card(title, sub, w, h, bg, ink, subInk, pos, depth = 0.08) {
    const lines = sub ? [{ t: title, size: 0.44, bold: true, color: ink }, { t: sub, size: 0.35, color: subInk || ink }]
                      : [{ t: title, size: 0.56, bold: true, color: ink }];
    const t = textPanel(lines, w * 0.95, h * 0.90);
    t.position.z = depth / 2 + 0.008;
    return api.group([api.box(w, h, depth, bg, [0, 0, 0], [0, 0, 0], 0.03), t], pos);
  }
  function arrow3D(p1, p2, col, r = 0.016) {
    const mat = api.mat(col, { roughness: 0.4 });
    const dx = p2[0] - p1[0], dy = p2[1] - p1[1], dz = (p2[2] || 0) - (p1[2] || 0);
    const dist = Math.hypot(dx, dy, dz), len = Math.max(0.02, dist - 0.10);
    const dir = new THREE.Vector3(dx, dy, dz).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    const eu = new THREE.Euler().setFromQuaternion(q);
    return api.group([
      api.cyl(r, r, len, mat, [p1[0] + dir.x * len / 2, p1[1] + dir.y * len / 2, (p1[2] || 0) + dir.z * len / 2], [eu.x, eu.y, eu.z]),
      api.cone(r * 2.8, 0.11, mat, [p2[0] - dir.x * 0.055, p2[1] - dir.y * 0.055, (p2[2] || 0) - dir.z * 0.055], [eu.x, eu.y, eu.z])
    ], [0, 0, 0]);
  }
  const C_DARK = 0x1d2433, C_SKY = 0x0ea5e9, C_BLUE = 0x2b6ef5, C_TEAL = 0x18a39a, C_GREEN = 0x26b36b, C_ORANGE = 0xf07d2b, C_RED = 0xe34c4c, C_MUTED = 0x7b8599;

  // Build a crisp 3-card vertical thinking stack for each of the 10 MCQs!
  const specs = [
    ['Q1｜讀題：2000 筆樣本是列數（干擾項！）', 'Weather 4 欄 ＋ 數值 3 欄 = 7 欄特徵',
     'StandardScaler 僅 fit 訓練集', '全體先 fit 會造成 Data Leakage 資料洩漏！',
     '正確答案：(B) 7 欄・僅在訓練集 fit', C_SKY],
    ['Q2｜比較 L1（Lasso）vs L2（Ridge）', 'L1 = ‖w‖₁（菱形尖角）｜L2 = ‖w‖₂²（圓形）',
     'L1 把不重要權重壓成「精確的 0」', '產生稀疏解、自動特徵選擇；增大 λ 降過擬合',
     '正確答案：(B) L1 產生精確 0 與稀疏解', C_BLUE],
    ['Q3｜父節點 6正4負 → 左(4正1負) 右(2正3負)', 'G_parent = 1−(0.36+0.16) = 0.48',
     'G_L = 0.32｜G_R = 0.48｜加權平均 = 0.40', 'ΔG = 0.48 − 0.40 = 0.08',
     '正確答案：(B) 0.08', C_TEAL],
    ['Q4｜逐項排雷：A* 可採納與一致性', 'A 錯(應 ≤ h*)｜B 錯(h=0 變 UCS 非 DFS)',
     '一致性：h(u) ≤ c(u,v) + h(v) 且 h(G)=0', '必蘊含可採納，並保證 A* 圖搜尋最優！',
     '正確答案：(C) 一致性必可採納且圖搜尋最優', C_BLUE],
    ['Q5｜求 ¬(P → Q) 的等價公式', '先背黃金轉換：(P → Q) ≡ (¬P ∨ Q)',
     '套德摩根律：¬(¬P ∨ Q) ≡ P ∧ ¬Q', '生活驗算：「下雨就帶傘」反例＝下雨且沒帶傘',
     '正確答案：(B) P ∧ ¬Q', C_ORANGE],
    ['Q6｜CSP 回溯搜尋：認清 MRV vs LCV', '⚠ 最常搞混：A 是選「值」的 LCV！',
     'MRV 是選「變數」的 Fail-First 策略', '挑剩餘合法值最少的未賦值變數、提早剪枝',
     '正確答案：(B) 選剩餘值最少的未賦值變數', C_SKY],
    ['Q7｜PCA 降維：保留最多資訊的方向', '投影後點散得越開 ＝ 方差（Variance）最大',
     '數學對應：協方差矩陣最大特徵值', '其對應單位特徵向量即為第一主成分 v₁',
     '正確答案：(B) 最大化投影方差（最大特徵值）', C_TEAL],
    ['Q8｜CNN 輸出公式：⌊(I − K + 2P) / S⌋ + 1', '代入 I=32, K=5, P=2, S=2',
     '分子 32 − 5 + 4 = 31 → 31 ÷ 2 = 15.5', '向下取整得 15，別忘記最後 ＋1 ＝ 16！',
     '正確答案：(C) 16 × 16', C_ORANGE],
    ['Q9｜RL 折扣回報：G₀ = R₁ + γR₂ + γ²R₃', '代入 R₁=4, R₂=2, R₃=8, γ=0.5',
     '4 ＋ 0.5×2 ＋ 0.25×8 ＝ 4 ＋ 1 ＋ 2', '三項相加剛好等於 7.0！',
     '正確答案：(B) 7.0', C_BLUE],
    ['Q10｜新電影零評分，但有類型/導演/簡介', '無評分 → 協同過濾 & SVD 失效（物品冷啟動）',
     '解法：改用電影 Metadata 內容特徵推薦', '即 Content-Based Filtering（內容過濾）',
     '正確答案：(C) 內容過濾・物品冷啟動問題', C_TEAL]
  ];

  const pop = (part, delay = 0, dur = 0.6) => ({ part, from: { scale: 0.01 }, delay, dur, ease: 'outBack' });
  const grow = (part, delay = 0, dur = 0.4) => ({ part, from: { scale: 0.01 }, delay, dur, ease: 'out' });

  const steps = [];
  for (let i = 0; i < specs.length; i++) {
    const [t1, s1, t2, s2, ans, col] = specs[i];
    const p = `q${i + 1}`;
    api.add(`${p}_c1`, card(t1, s1, 2.46, 0.48, C_DARK, '#ffd27a', '#ffffff', [0, 2.52, 0]));
    api.add(`${p}_a1`, arrow3D([0, 2.26, 0], [0, 2.00, 0], C_MUTED));
    api.add(`${p}_c2`, card(t2, s2, 2.46, 0.50, col, '#ffffff', '#eef6ff', [0, 1.72, 0]));
    api.add(`${p}_a2`, arrow3D([0, 1.45, 0], [0, 1.19, 0], C_MUTED));
    api.add(`${p}_c3`, card(ans, null, 2.46, 0.46, C_GREEN, '#ffffff', null, [0, 0.94, 0]));

    const stepObj = {
      camera: { pos: [0, 1.75, 6.4], target: [0, 1.70, 0] },
      anims: [pop(`${p}_c1`, 0), grow(`${p}_a1`, 0.5), pop(`${p}_c2`, 0.8), grow(`${p}_a2`, 1.4), pop(`${p}_c3`, 1.7)],
      highlight: [`${p}_c3`]
    };
    if (i > 0) {
      const prev = `q${i}`;
      stepObj.hide = [`${prev}_c1`, `${prev}_a1`, `${prev}_c2`, `${prev}_a2`, `${prev}_c3`];
    }
    steps.push(stepObj);
  }

  return {
    camera: { pos: [0, 1.75, 6.4], target: [0, 1.70, 0] },
    steps
  };
};
