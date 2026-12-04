// Problem 3：k-means 與推薦系統（考場逐步實戰 3D 動畫）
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
  const C_DARK = 0x1d2433, C_BLUE = 0x2b6ef5, C_TEAL = 0x18a39a, C_GREEN = 0x26b36b, C_ORANGE = 0xf07d2b, C_GOLD = 0xf5b82e, C_MUTED = 0x7b8599;

  // Steps 1-3: 3D k-means coordinate board
  const kmPos = (x, y) => [-1.12 + (x / 7) * 2.24, 1.05 + (y / 7) * 1.65, 0.08];
  const board = [
    api.box(2.40, 1.85, 0.04, 0xf4f7fc, [0, 1.88, 0], [0, 0, 0], 0.02),
    api.box(2.28, 0.015, 0.02, C_MUTED, [0, 1.08, 0.03], [0, 0, 0], 0.005),
    api.box(0.015, 1.72, 0.02, C_MUTED, [-1.10, 1.88, 0.03], [0, 0, 0], 0.005)
  ];
  const pts = [['P1',1,2,C_BLUE],['P2',2,1,C_BLUE],['P3',3,3,C_BLUE],['P4',5,4,C_ORANGE],['P5',6,5,C_ORANGE],['P6',4,6,C_ORANGE]];
  for (const [name, x, y, col] of pts) {
    const p = kmPos(x, y);
    board.push(api.sphere(0.08, col, p));
    const tx = textPanel([{ t: `${name}(${x},${y})`, size: 0.65, bold: true, color: '#1d2433' }], 0.50, 0.15);
    tx.position.set(p[0], p[1] - 0.15, 0.12);
    board.push(tx);
  }
  api.add('km_board', api.group(board, [0, 0, 0]));
  const makeCent = (label, col, p) => {
    const t = textPanel([{ t: label, size: 0.70, bold: true, color: '#1d2433' }], 0.36, 0.20);
    t.position.set(0, 0.19, 0.06);
    return api.group([api.torus(0.105, 0.03, col, [0,0,0], [0,0,0]), api.sphere(0.055, C_GOLD, [0,0,0]), t], p);
  };
  api.add('km_cA', makeCent('θA', C_BLUE, kmPos(1, 2)));
  api.add('km_cB', makeCent('θB', C_ORANGE, kmPos(4, 6)));
  api.add('b_s1', card('讀題：初始中心 θ_A0=(1,2)、θ_B0=(4,6)', '省時絕招：先比平方距離 d²，最後才開根號！', 2.45, 0.44, C_DARK, '#ffd27a', '#ffffff', [0, 0.62, 0]));
  api.add('b_s2', card('A 群：{P1, P2, P3}｜B 群：{P4, P5, P6}', '關鍵點 P3(3,3)：dA² = 5 < dB² = 10 → 歸 A！', 2.45, 0.44, C_BLUE, '#ffffff', '#e6f0ff', [0, 0.62, 0]));
  api.add('b_s3', card('新中心 θ_A1=(2,2)、θ_B1=(5,5)', '第二輪分組完全不變 → 收斂！(J: 17 → 8)', 2.45, 0.44, C_GREEN, '#ffffff', '#e8fff2', [0, 0.62, 0]));

  // Step 4: Convergence proof 3D flowchart
  api.add('p_c1', card('① 目標函數 J = ∑ ‖xᵢ − θ_c(i)‖²', '指派與更新兩步皆令 J 不增；換群則 J 嚴格下降', 2.45, 0.48, C_BLUE, '#ffffff', '#e6f0ff', [0, 2.48, 0]));
  api.add('p_a1', arrow3D([0, 2.22, 0], [0, 1.96, 0], C_MUTED));
  api.add('p_c2', card('② 絕不重複＋有限分法（≤ 2⁶ = 64）', '每個分組對應唯一 J 值，J 嚴格遞減 → 不會重訪', 2.45, 0.48, C_TEAL, '#ffffff', '#e6fffc', [0, 1.70, 0]));
  api.add('p_a2', arrow3D([0, 1.44, 0], [0, 1.18, 0], C_MUTED));
  api.add('p_c3', card('結論：必在有限步內終止！', '（注意：收斂到局部最優，結果取決於初始中心）', 2.45, 0.46, C_GREEN, '#ffffff', '#e8fff2', [0, 0.92, 0]));

  // Steps 5-6: Recommender system
  api.add('r_u1', card('目標用戶 U1 = (4, 2, 2, 1)', '只取共同評分 I1~I4｜長度 ‖U1‖ = √25 = 5', 2.40, 0.46, C_DARK, '#ffffff', '#ffd27a', [0, 2.55, 0]));
  api.add('r_a1', arrow3D([-0.55, 2.30, 0], [-0.64, 1.92, 0], C_BLUE));
  api.add('r_a2', arrow3D([0.55, 2.30, 0], [0.64, 1.92, 0], C_TEAL));
  api.add('r_u2', card('U2 (I5=5)｜‖U2‖=5', 'sim = 24/25 = 0.96', 1.16, 0.50, C_BLUE, '#ffffff', '#e6f0ff', [-0.64, 1.64, 0]));
  api.add('r_u3', card('U3 (I5=2)｜‖U3‖=5', 'sim = 16/25 = 0.64', 1.16, 0.50, C_TEAL, '#ffffff', '#e6fffc', [0.64, 1.64, 0]));
  api.add('r_a3', arrow3D([-0.64, 1.36, 0], [-0.24, 1.02, 0], C_BLUE));
  api.add('r_a4', arrow3D([0.64, 1.36, 0], [0.24, 1.02, 0], C_TEAL));
  api.add('r_pred', card('加權預測 r̂(U1, I5) = 3.8000', '(4.80 + 1.28) ÷ 1.60 = 6.08 ÷ 1.60 = 3.8', 2.45, 0.50, C_GREEN, '#ffffff', '#e8fff2', [0, 0.74, 0]));

  const pop = (part, delay = 0, dur = 0.65) => ({ part, from: { scale: 0.01 }, delay, dur, ease: 'outBack' });
  const grow = (part, delay = 0, dur = 0.45) => ({ part, from: { scale: 0.01 }, delay, dur, ease: 'out' });

  return {
    camera: { pos: [0, 1.72, 6.4], target: [0, 1.65, 0] },
    steps: [
      { camera: { pos: [0, 1.72, 6.4], target: [0, 1.65, 0] },
        anims: [pop('km_board', 0), pop('km_cA', 0.6), pop('km_cB', 0.6), pop('b_s1', 1.2)] },
      { hide: ['b_s1'], anims: [pop('b_s2', 0.2)], highlight: ['b_s2'] },
      { hide: ['b_s2'],
        anims: [{ part: 'km_cA', to: { pos: kmPos(2, 2) }, delay: 0.4, dur: 1.2, ease: 'inOut' },
                { part: 'km_cB', to: { pos: kmPos(5, 5) }, delay: 0.4, dur: 1.2, ease: 'inOut' },
                pop('b_s3', 1.7)], highlight: ['km_cA', 'km_cB', 'b_s3'] },
      { hide: ['km_board', 'km_cA', 'km_cB', 'b_s3'],
        anims: [pop('p_c1', 0), grow('p_a1', 0.7), pop('p_c2', 1.0), grow('p_a2', 1.7), pop('p_c3', 2.0)], highlight: ['p_c3'] },
      { hide: ['p_c1', 'p_a1', 'p_c2', 'p_a2', 'p_c3'],
        anims: [pop('r_u1', 0), grow('r_a1', 0.6), grow('r_a2', 0.6), pop('r_u2', 0.9), pop('r_u3', 1.2)], highlight: ['r_u2', 'r_u3'] },
      { anims: [grow('r_a3', 0.2), grow('r_a4', 0.2), pop('r_pred', 0.6)], highlight: ['r_pred'] }
    ]
  };
};
