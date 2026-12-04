// Problem 1：不平衡資料評估（考場逐步實戰 3D 動畫）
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
  const C_DARK = 0x1d2433, C_BLUE = 0x2b6ef5, C_GREEN = 0x26b36b, C_ORANGE = 0xf07d2b, C_RED = 0xe34c4c, C_MUTED = 0x7b8599;

  // Step 1: 5000 筆交易不平衡比例視覺化 (50 顆球裡只有 1 顆紅球 = 2%)
  api.add('s1_head', card('讀題：信用卡盜刷測試集 = 5,000 筆', '5000 × 2% = 100 筆盜刷｜4,900 筆正常', 2.45, 0.48, C_DARK, '#ffffff', '#ffd27a', [0, 2.55, 0]));
  const balls = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 10; c++) {
    const isFraud = (r === 4 && c === 9);
    balls.push(api.sphere(isFraud ? 0.075 : 0.055, isFraud ? C_RED : 0xb8c4d9, [-0.90 + c * 0.20, 1.95 - r * 0.19, 0]));
  }
  api.add('s1_balls', api.group(balls, [0, 0, 0]));
  api.add('s1_warn', card('嚴重類別不平衡（Class Imbalance）', '每 50 筆交易裡只有 1 筆紅球是盜刷！', 2.40, 0.44, C_RED, '#ffffff', '#ffe5e5', [0, 0.72, 0]));

  // Step 2: (a) 懶惰模型反例
  api.add('s2_c1', card('思考：造一個「全猜正常」的懶惰模型', '5,000 筆交易通通預測 y = 0（正常）', 2.42, 0.48, C_BLUE, '#ffffff', '#e6f0ff', [0, 2.55, 0]));
  api.add('s2_a1', arrow3D([0, 2.29, 0], [0, 2.02, 0], C_MUTED));
  api.add('s2_c2', card('代入數據：TN = 4,900｜FN = 100', 'TP = 0（抓到 0 筆）｜FP = 0', 2.42, 0.48, 0xffffff, '#1d2433', '#556070', [0, 1.76, 0]));
  api.add('s2_a2', arrow3D([0, 1.50, 0], [0, 1.23, 0], C_MUTED));
  api.add('s2_c3', card('Accuracy = 4900 / 5000 = 98%！', '但 Recall = 0 / 100 = 0%（完全沒用！）', 2.42, 0.50, C_RED, '#ffffff', '#ffd27a', [0, 0.96, 0]));

  // Step 3: (b) 混淆矩陣 + Acc & P
  const mx = [
    card('TP = 80', '抓對盜刷', 1.02, 0.52, C_GREEN, '#ffffff', '#e8fff2', [-0.55, 2.28, 0], 0.12),
    card('FN = 20', '漏掉盜刷', 1.02, 0.52, C_ORANGE, '#ffffff', '#fff2e6', [0.55, 2.28, 0], 0.12),
    card('FP = 40', '誤鎖好卡', 1.02, 0.52, C_ORANGE, '#ffffff', '#fff2e6', [-0.55, 1.66, 0], 0.12),
    card('TN = 4,860', '放行正常', 1.02, 0.52, C_GREEN, '#ffffff', '#e8fff2', [0.55, 1.66, 0], 0.12)
  ];
  const lb = (t, x, y, w = 1.0) => { const m = textPanel([{ t, size: 0.78, bold: true, color: '#475266' }], w, 0.20); m.position.set(x, y, 0.08); return m; };
  mx.push(lb('預測：盜刷', -0.55, 2.68), lb('預測：正常', 0.55, 2.68), lb('實際100', -1.42, 2.28, 0.65), lb('實際4900', -1.42, 1.66, 0.65));
  api.add('s3_mx', api.group(mx, [0.22, 0, 0]));
  api.add('s3_ap', card('Accuracy = 4940/5000 = 0.9880', 'Precision = 80/(80+40) = 2/3 ≈ 0.6667', 2.45, 0.50, C_DARK, '#ffd27a', '#ffffff', [0, 0.92, 0.1]));

  // Step 4: (b) Recall + F1 兩種算法
  api.add('s4_r', card('Recall = 80 / (80 + 20) = 4/5 = 0.8000', '抓到了 80% 的真實盜刷', 2.42, 0.46, C_BLUE, '#ffffff', '#e6f0ff', [0, 2.55, 0]));
  api.add('s4_a1', arrow3D([0, 2.30, 0], [0, 2.04, 0], C_MUTED));
  api.add('s4_f1', card('F1 = (2 × 2/3 × 4/5) ÷ (2/3 + 4/5)', '= (16/15) ÷ (22/15) = 16/22 = 8/11 ≈ 0.7273', 2.45, 0.52, C_GREEN, '#ffffff', '#e8fff2', [0, 1.76, 0]));
  api.add('s4_a2', arrow3D([0, 1.48, 0], [0, 1.22, 0], C_MUTED));
  api.add('s4_chk', card('考場快速驗算：2TP ÷ (2TP + FP + FN)', '= 160 ÷ (160 + 40 + 20) = 160/220 = 8/11 ✓', 2.45, 0.48, C_DARK, '#ffd27a', '#ffffff', [0, 0.95, 0]));

  // Step 5: (c) 兩種鑽漏洞模型
  api.add('s5_warn', card('⚠ 避開陷阱：全猜正常 → P = 0/0 無定義！', '改用「只抓最有把握 1 筆」最嚴謹', 2.45, 0.44, C_DARK, '#ffd27a', '#ffffff', [0, 2.58, 0]));
  api.add('s5_m1', card('鑽 Precision 漏洞', '只抓 1 筆：P = 100%｜R = 1%', 1.18, 0.58, C_ORANGE, '#ffffff', '#fff3e6', [-0.64, 1.75, 0]));
  api.add('s5_m2', card('鑽 Recall 漏洞', '5000 筆全抓：R = 100%｜P = 2%', 1.18, 0.58, C_RED, '#ffffff', '#ffe5e5', [0.64, 1.75, 0]));
  api.add('s5_bot', card('單看 P 或單看 R，都能被無用模型拿 100%！', '左漏掉 99 筆盜刷｜右誤鎖 4,900 張好卡', 2.45, 0.46, 0xffffff, '#e34c4c', '#1d2433', [0, 0.96, 0]));

  // Step 6: (c) F1 調和平均 + FP/FN 權衡
  api.add('s6_f1', card('F1 調和平均：分子是 P × R', '模型1 F1≈0.02｜模型2 F1≈0.04 → 雙高才高！', 2.45, 0.50, C_GREEN, '#ffffff', '#e8fff2', [0, 2.48, 0]));
  api.add('s6_fn', card('FN 漏報盜刷（代價高）', '銀行與客戶直接金錢損失', 1.18, 0.54, C_RED, '#ffffff', '#ffe5e5', [-0.64, 1.66, 0]));
  api.add('s6_fp', card('FP 誤報正常（可緩解）', '改發簡訊驗證 OTP 降衝擊', 1.18, 0.54, C_BLUE, '#ffffff', '#e6f0ff', [0.64, 1.66, 0]));
  api.add('s6_done', card('Problem 1 滿分關鍵檢查', '公式 ✓｜約分與 4 位小數 ✓｜情境例子 ✓', 2.45, 0.46, C_DARK, '#ffd27a', '#ffffff', [0, 0.92, 0]));

  const pop = (part, delay = 0, dur = 0.65) => ({ part, from: { scale: 0.01 }, delay, dur, ease: 'outBack' });
  const grow = (part, delay = 0, dur = 0.45) => ({ part, from: { scale: 0.01 }, delay, dur, ease: 'out' });

  return {
    camera: { pos: [0, 1.75, 6.4], target: [0, 1.68, 0] },
    steps: [
      { camera: { pos: [0, 1.72, 6.4], target: [0, 1.65, 0] },
        anims: [pop('s1_head', 0), pop('s1_balls', 0.6), pop('s1_warn', 1.6)], highlight: ['s1_warn'] },
      { camera: { pos: [0, 1.75, 6.4], target: [0, 1.72, 0] }, hide: ['s1_head', 's1_balls', 's1_warn'],
        anims: [pop('s2_c1', 0), grow('s2_a1', 0.6), pop('s2_c2', 0.9), grow('s2_a2', 1.5), pop('s2_c3', 1.8)], highlight: ['s2_c3'] },
      { camera: { pos: [0.1, 1.78, 6.4], target: [0.05, 1.72, 0] }, hide: ['s2_c1', 's2_a1', 's2_c2', 's2_a2', 's2_c3'],
        anims: [pop('s3_mx', 0, 0.9), pop('s3_ap', 1.4)], highlight: ['s3_ap'],
        update(t) { api.parts.s3_mx.rotation.y = Math.sin(t * 0.7) * 0.05; } },
      { camera: { pos: [0, 1.75, 6.4], target: [0, 1.72, 0] }, hide: ['s3_mx', 's3_ap'],
        anims: [pop('s4_r', 0), grow('s4_a1', 0.6), pop('s4_f1', 0.9), grow('s4_a2', 1.6), pop('s4_chk', 1.9)], highlight: ['s4_f1', 's4_chk'] },
      { camera: { pos: [0, 1.75, 6.4], target: [0, 1.72, 0] }, hide: ['s4_r', 's4_a1', 's4_f1', 's4_a2', 's4_chk'],
        anims: [pop('s5_warn', 0), pop('s5_m1', 0.8), pop('s5_m2', 1.3), pop('s5_bot', 2.0)], highlight: ['s5_warn'] },
      { camera: { pos: [0, 1.75, 6.4], target: [0, 1.70, 0] }, hide: ['s5_warn', 's5_m1', 's5_m2', 's5_bot'],
        anims: [pop('s6_f1', 0), pop('s6_fn', 0.8), pop('s6_fp', 1.2), pop('s6_done', 1.9)], highlight: ['s6_done'] }
    ]
  };
};
