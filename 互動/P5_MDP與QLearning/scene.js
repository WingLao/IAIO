// Problem 5：MDP、Bellman 方程與 Q-Learning（考場逐步實戰 3D 動畫）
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
  const C_DARK = 0x1d2433, C_BLUE = 0x2b6ef5, C_TEAL = 0x18a39a, C_GREEN = 0x26b36b, C_ORANGE = 0xf07d2b, C_PURPLE = 0x7c4dff;

  // Shared 3D 2x3 Grid Floor
  const xs = [-0.72, 0, 0.72];
  const topNames = ['s1 (→ R=2)', 's2 (↓ R=3)', 's3 (↓)'];
  const botNames = ['s4 (↓ R=0)', 's5 (↓ R=0)', 's6 (↓ R=0)'];
  const floor = [];
  for (let i = 0; i < 3; i++) {
    floor.push(api.box(0.66, 0.08, 0.66, 0xdbe9ff, [xs[i], 0.55, -0.36], [0, 0, 0], 0.02));
    const t1 = textPanel([{ t: topNames[i], size: 0.58, bold: true, color: '#163d70' }], 0.62, 0.22);
    t1.rotation.x = -Math.PI / 2; t1.position.set(xs[i], 0.60, -0.14);
    floor.push(t1);

    floor.push(api.box(0.66, 0.08, 0.66, 0xd5dbe5, [xs[i], 0.55, 0.36], [0, 0, 0], 0.02));
    const t2 = textPanel([{ t: botNames[i], size: 0.58, bold: true, color: '#5c667a' }], 0.62, 0.22);
    t2.rotation.x = -Math.PI / 2; t2.position.set(xs[i], 0.60, 0.36);
    floor.push(t2);
  }
  api.add('m_grid', api.group(floor, [0, 0, 0]));

  // Value pillars for Step 5-6
  const makePillar = (x, hVal, label, col) => {
    const H = Math.max(0.14, hVal * 0.27);
    const bar = api.box(0.32, H, 0.32, col, [0, H / 2, 0], [0, 0, 0], 0.02);
    const tx = textPanel([{ t: label, size: 0.72, bold: true, color: '#1d2433' }], 0.58, 0.20);
    tx.position.set(0, H + 0.16, 0.12);
    return api.group([bar, tx], [x, 0.59, -0.40]);
  };
  api.add('m_v1', makePillar(xs[0], 4.5293, 'V1=4.5293', C_BLUE));
  api.add('m_v2', makePillar(xs[1], 3.3859, 'V2=3.3859', C_TEAL));
  api.add('m_v3', makePillar(xs[2], 0.2944, 'V3=0.2944', C_ORANGE));

  // Top banner cards for each step (cleanly below pause pill!)
  api.add('b1', card('讀題：0.7 照走＋0.1 左＋0.1 右＋0.1 下', '撞牆停原地｜γ = 0.8｜僅 (s1,右)=2、(s2,下)=3', 2.48, 0.46, C_DARK, '#ffd27a', '#ffffff', [0, 2.30, -0.2]));
  api.add('b2', card('(a) 合併同向機率（每列總和 = 1 ✓）', 's1→s2:0.8,s1:0.1,s4:0.1｜s2→s5:0.8｜s3→s6:0.8', 2.48, 0.46, C_BLUE, '#ffffff', '#e6f0ff', [0, 2.30, -0.2]));
  api.add('b3', card('(b) 初始 Q⁰(s1,右) = 2（未來價值全 0）', 'V(s1) = 2 + 0.8(0.1 V1 + 0.8 V2 + 0.1 V4)', 2.48, 0.46, C_PURPLE, '#ffffff', '#efe8ff', [0, 2.30, -0.2]));
  api.add('b4', card('(c) 不能往上走 → 下排 V4=V5=V6=0！', '6 個未知數秒變 3×3 矩陣方程 A v = b', 2.48, 0.46, C_TEAL, '#ffffff', '#e6fffc', [0, 2.30, -0.2]));
  api.add('b5', card('(c) 消元求解：V3=(2/23)V2 → 539 V2 = 1825', 'V1 = 4.5293｜V2 = 3.3859｜V3 = 0.2944', 2.48, 0.46, C_GREEN, '#ffffff', '#e8fff2', [0, 2.42, -0.2]));
  api.add('b6', card('(d) Q-learning：1.0 + 0.5[2 + 0.8×2.5 − 1.0]', '= 1.0 + 0.5 × 3.0 = 2.5000（直接拿 2 分！）', 2.48, 0.46, C_DARK, '#ffd27a', '#ffffff', [0, 2.42, -0.2]));

  const pop = (part, delay = 0, dur = 0.65) => ({ part, from: { scale: 0.01 }, delay, dur, ease: 'outBack' });

  return {
    camera: { pos: [0.35, 2.55, 6.2], target: [0, 1.40, -0.1] },
    steps: [
      { camera: { pos: [0.35, 2.55, 6.2], target: [0, 1.40, -0.1] },
        anims: [pop('m_grid', 0), pop('b1', 0.7)], highlight: ['b1'] },
      { hide: ['b1'], anims: [pop('b2', 0.2)], highlight: ['b2'] },
      { hide: ['b2'], anims: [pop('b3', 0.2)], highlight: ['b3'] },
      { hide: ['b3'], anims: [pop('b4', 0.2)],
        labels: [{ text: '無法返回上排 → V=0', part: 'm_grid', at: [0, 0.75, 0.40], delay: 0.8 }], highlight: ['b4'] },
      { hide: ['b4'],
        anims: [{ part: 'm_v1', from: { scale: [1, 0.01, 1] }, delay: 0.3, dur: 0.9, ease: 'outBack' },
                { part: 'm_v2', from: { scale: [1, 0.01, 1] }, delay: 0.6, dur: 0.9, ease: 'outBack' },
                { part: 'm_v3', from: { scale: [1, 0.01, 1] }, delay: 0.9, dur: 0.7, ease: 'outBack' },
                pop('b5', 1.6)], highlight: ['m_v1', 'b5'] },
      { hide: ['b5'], anims: [pop('b6', 0.2)], highlight: ['b6'] }
    ]
  };
};
