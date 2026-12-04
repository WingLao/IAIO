// Problem 4：Transformer 參數量速算（考場逐步實戰 3D 動畫）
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
  const C_DARK = 0x1d2433, C_BLUE = 0x2b6ef5, C_TEAL = 0x18a39a, C_GREEN = 0x26b36b, C_ORANGE = 0xf07d2b, C_GOLD = 0xf5b82e;

  // Step 1: 2 的次方換算表
  api.add('s1_top', card('必背神數字：2²⁰ = 1,048,576', '把所有超參數都換成 2 的次方！', 2.42, 0.50, C_GOLD, '#1d2433', '#3b2d0c', [0, 2.45, 0]));
  api.add('s1_v', card('V = 16,384', '= 2¹⁴', 0.78, 0.46, C_DARK, '#ffffff', '#ffd27a', [-0.84, 1.65, 0]));
  api.add('s1_d', card('d = 512', '= 2⁹ (h=8)', 0.78, 0.46, C_BLUE, '#ffffff', '#e6f0ff', [0, 1.65, 0]));
  api.add('s1_f', card('f = 2,048', '= 2¹¹ (L=6)', 0.78, 0.46, C_ORANGE, '#ffffff', '#fff3e6', [0.84, 1.65, 0]));
  api.add('s1_note', card('第一行先寫明假設', '僅計權重矩陣（不計 bias 與 LayerNorm）', 2.42, 0.44, 0xffffff, '#1d2433', '#556070', [0, 0.95, 0]));

  // Steps 2-5: 3D Transformer Tower built layer by layer!
  api.add('t_emb', card('(a) Embedding：V × d = 2²³', '= 8 × 2²⁰ = 8,388,608', 2.30, 0.40, C_DARK, '#ffffff', '#ffd27a', [0, 0.62, 0], 0.34));
  api.add('t_mha1', card('(b) 單層 MHA = 4d² = 2²⁰', 'Q, K, V (3d²) ＋ 別漏 W_O (1d²) = 1,048,576', 2.20, 0.44, C_BLUE, '#ffffff', '#e6f0ff', [0, 1.20, 0], 0.30));
  api.add('t_ffn1', card('(c) 單層 FFN = 2df = 2²¹', 'd→f→d 兩次線性 = 2,097,152（含bias: 2,099,712）', 2.20, 0.46, C_ORANGE, '#ffffff', '#fff3e6', [0, 1.78, 0], 0.30));

  // Extra 5 layers stacked above for Step 5!
  const upper5 = [];
  for (let i = 0; i < 5; i++) {
    const y = 2.15 + i * 0.16;
    upper5.push(api.box(2.05, 0.06, 0.26, C_BLUE, [0, y, 0], [0, 0, 0], 0.01));
    upper5.push(api.box(2.05, 0.07, 0.26, C_ORANGE, [0, y + 0.07, 0], [0, 0, 0], 0.01));
  }
  const badge5 = card('× 6 層合計 = 18 × 2²⁰ = 18,874,368', null, 2.00, 0.28, C_DARK, '#ffd27a', null, [0, 2.52, 0.18], 0.04);
  upper5.push(badge5);
  api.add('t_upper', api.group(upper5, [0, 0, 0]));
  api.add('t_tot', card('(d) 全模型總和 = 26 × 2²⁰ = 27,262,976', 'Embedding (8) ＋ 6 Layers (18) = 26 個 2²⁰', 2.45, 0.46, C_GREEN, '#ffffff', '#e8fff2', [0, 3.05, 0]));

  const pop = (part, delay = 0, dur = 0.65) => ({ part, from: { scale: 0.01 }, delay, dur, ease: 'outBack' });

  return {
    camera: { pos: [0, 1.75, 6.4], target: [0, 1.68, 0] },
    steps: [
      { camera: { pos: [0, 1.75, 6.4], target: [0, 1.68, 0] },
        anims: [pop('s1_top', 0), pop('s1_v', 0.6), pop('s1_d', 0.8), pop('s1_f', 1.0), pop('s1_note', 1.6)], highlight: ['s1_top'] },
      { camera: { pos: [0.5, 1.65, 6.2], target: [0, 1.45, 0] }, hide: ['s1_top', 's1_v', 's1_d', 's1_f', 's1_note'],
        anims: [pop('t_emb', 0.1, 0.9)], highlight: ['t_emb'] },
      { camera: { pos: [0.5, 1.65, 6.2], target: [0, 1.45, 0] },
        anims: [{ part: 't_mha1', from: { offset: [0, 1.0, 0], scale: 0.01 }, delay: 0.2, dur: 0.9, ease: 'outBack' }],
        labels: [{ text: '千萬別忘記 W_O！', part: 't_mha1', at: [0.65, 0.32, 0.2], delay: 1.3 }], highlight: ['t_mha1'] },
      { camera: { pos: [0.5, 1.65, 6.2], target: [0, 1.50, 0] },
        anims: [{ part: 't_ffn1', from: { offset: [0, 1.0, 0], scale: 0.01 }, delay: 0.2, dur: 0.9, ease: 'outBack' }], highlight: ['t_ffn1'] },
      { camera: { pos: [0.7, 2.05, 7.2], target: [0, 1.85, 0] },
        anims: [{ part: 't_upper', from: { offset: [0, 1.0, 0], scale: 0.01 }, delay: 0.2, dur: 1.0, ease: 'outBack' },
                pop('t_tot', 1.4, 0.8)], highlight: ['t_tot'] }
    ]
  };
};
