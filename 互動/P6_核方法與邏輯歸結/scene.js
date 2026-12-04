// Problem 6：核方法、對偶感知機與邏輯歸結（考場逐步實戰 3D 動畫）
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
  const C_DARK = 0x1d2433, C_BLUE = 0x2b6ef5, C_TEAL = 0x18a39a, C_GREEN = 0x26b36b, C_ORANGE = 0xf07d2b, C_RED = 0xe34c4c, C_MUTED = 0x7b8599;

  // Step 1: Polynomial kernel expansion -> 6D phi(x)
  api.add('s1_k', card('κ(x, z) = (1 + x₁z₁ + x₂z₂)²', '三項完全平方展開成 6 項', 2.42, 0.48, C_DARK, '#ffd27a', '#ffffff', [0, 2.50, 0]));
  api.add('s1_a', arrow3D([0, 2.24, 0], [0, 1.98, 0], C_MUTED));
  api.add('s1_p', card('六維特徵向量 ϕ(x) ∈ ℝ⁶', '( 1, √2 x₁, √2 x₂, x₁², √2 x₁x₂, x₂² )ᵀ', 2.45, 0.54, C_BLUE, '#ffffff', '#ffd27a', [0, 1.68, 0]));
  api.add('s1_w', card('⚠ 必考扣分點：2 = √2 × √2', '三個交叉項千萬別忘記寫 √2！', 2.42, 0.46, C_RED, '#ffffff', '#ffe5e5', [0, 0.92, 0]));

  // Step 2: 3x3 Kernel Matrix K
  const Kvals = [[1,1,1],[1,4,1],[1,1,4]];
  const kObjs = [card('3×3 對稱核矩陣 K（Kᵀ = K）', 'x1=(0,0)｜x2=(1,0)｜x3=(0,1)', 2.20, 0.44, C_DARK, '#ffffff', '#ffd27a', [0, 2.50, 0])];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const v = Kvals[r][c];
    kObjs.push(card(`${v}`, null, 0.44, 0.40, v === 4 ? C_BLUE : 0xffffff, v === 4 ? '#ffffff' : '#1d2433', null, [(c - 1) * 0.50, 1.88 - r * 0.46, 0], 0.12));
  }
  api.add('s2_mat', api.group(kObjs, [0, 0, 0]));

  // Step 3: Dual Perceptron prediction
  api.add('s3_f', card('對偶核化預測式（不需展開 ϕ！）', 'ŷ(x) = sgn( ∑ αⱼ yⱼ κ(xⱼ, x) )', 2.45, 0.48, C_DARK, '#ffd27a', '#ffffff', [0, 2.52, 0]));
  api.add('s3_v', card('x_test=(1,1) 與三點核值：1, 4, 4', '乘 α=(1,1,1) 與 y=(-1,+1,+1)：−1 + 4 + 4 = +7', 2.45, 0.50, C_BLUE, '#ffffff', '#e6f0ff', [0, 1.74, 0]));
  api.add('s3_r', card('最終預測：ŷ(1, 1) = sgn(+7) = +1 ✓', '直接用低維核函數完成六維空間分類！', 2.45, 0.48, C_GREEN, '#ffffff', '#e8fff2', [0, 0.96, 0]));

  // Step 4: CNF conversion
  api.add('s4_c1', card('口訣：(A → B) ≡ (¬A ∨ B)', 'C1: ¬P∨Q｜C2: ¬Q∨R｜C3: P∨S｜C4: ¬S', 2.45, 0.50, C_ORANGE, '#ffffff', '#fff3e6', [0, 2.35, 0]));
  api.add('s4_a', arrow3D([0, 2.08, 0], [0, 1.80, 0], C_MUTED));
  api.add('s4_c2', card('反證法必加：目標否定 C5 = ¬R', '把全部 5 條子句放進歸結池！', 2.45, 0.50, C_RED, '#ffffff', '#ffe5e5', [0, 1.52, 0]));

  // Step 5: Resolution Domino Chain
  api.add('s5_1', card('① (P ∨ S) ＋ ¬S  ⇒  P', null, 2.15, 0.38, C_TEAL, '#ffffff', null, [0, 2.55, 0]));
  api.add('s5_a1', arrow3D([0, 2.35, 0], [0, 2.16, 0], C_MUTED));
  api.add('s5_2', card('② P ＋ (¬P ∨ Q)  ⇒  Q', null, 2.15, 0.38, C_BLUE, '#ffffff', null, [0, 1.96, 0]));
  api.add('s5_a2', arrow3D([0, 1.76, 0], [0, 1.57, 0], C_MUTED));
  api.add('s5_3', card('③ Q ＋ (¬Q ∨ R)  ⇒  R', null, 2.15, 0.38, C_ORANGE, '#ffffff', null, [0, 1.37, 0]));
  api.add('s5_a3', arrow3D([0, 1.17, 0], [0, 0.98, 0], C_MUTED));
  api.add('s5_4', card('④ R ＋ ¬R  ⇒  □ 空子句（反證成功！）', 'KB ⊨ R 證畢！全卷 6 大題完美收官', 2.45, 0.46, C_GREEN, '#ffffff', '#e8fff2', [0, 0.72, 0]));

  const pop = (part, delay = 0, dur = 0.65) => ({ part, from: { scale: 0.01 }, delay, dur, ease: 'outBack' });
  const grow = (part, delay = 0, dur = 0.45) => ({ part, from: { scale: 0.01 }, delay, dur, ease: 'out' });

  return {
    camera: { pos: [0, 1.75, 6.4], target: [0, 1.68, 0] },
    steps: [
      { camera: { pos: [0, 1.75, 6.4], target: [0, 1.68, 0] },
        anims: [pop('s1_k', 0), grow('s1_a', 0.6), pop('s1_p', 0.9), pop('s1_w', 1.7)], highlight: ['s1_w'] },
      { camera: { pos: [0.3, 1.75, 6.2], target: [0, 1.65, 0] }, hide: ['s1_k', 's1_a', 's1_p', 's1_w'],
        anims: [pop('s2_mat', 0, 0.9)], highlight: ['s2_mat'],
        update(t) { api.parts.s2_mat.rotation.y = Math.sin(t * 0.7) * 0.06; } },
      { camera: { pos: [0, 1.75, 6.4], target: [0, 1.68, 0] }, hide: ['s2_mat'],
        anims: [pop('s3_f', 0), pop('s3_v', 0.9), pop('s3_r', 1.8)], highlight: ['s3_r'] },
      { camera: { pos: [0, 1.85, 6.2], target: [0, 1.80, 0] }, hide: ['s3_f', 's3_v', 's3_r'],
        anims: [pop('s4_c1', 0), grow('s4_a', 0.7), pop('s4_c2', 1.1)], highlight: ['s4_c2'] },
      { camera: { pos: [0, 1.68, 6.5], target: [0, 1.62, 0] }, hide: ['s4_c1', 's4_a', 's4_c2'],
        anims: [pop('s5_1', 0), grow('s5_a1', 0.45), pop('s5_2', 0.7), grow('s5_a2', 1.15),
                pop('s5_3', 1.4), grow('s5_a3', 1.85), pop('s5_4', 2.1)], highlight: ['s5_4'] }
    ]
  };
};
