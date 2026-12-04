// Problem 2：A* 搜尋與 CSP 弧一致性（考場逐步實戰 3D 動畫）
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

  // Shared A* Graph (used across Steps 1-4!)
  const gPos = { S: [-1.12, 1.95, 0], A: [-0.36, 2.52, 0], B: [-0.36, 1.38, 0], C: [0.40, 2.52, 0], D: [0.40, 1.38, 0], G: [1.14, 1.95, 0] };
  const gH = { S: 8, A: 7, B: 4, C: 4, D: 2, G: 0 };
  const nodeObjs = [];
  for (const [k, p] of Object.entries(gPos)) {
    const col = k === 'G' ? C_GREEN : (k === 'S' ? C_BLUE : 0x4b5b75);
    nodeObjs.push(api.sphere(0.16, col, p));
    const tx = textPanel([{ t: k, size: 0.56, bold: true, color: '#ffffff' }, { t: `h=${gH[k]}`, size: 0.34, color: '#e6f0ff' }], 0.34, 0.28);
    tx.position.set(p[0], p[1], 0.18);
    nodeObjs.push(tx);
  }
  api.add('g_nodes', api.group(nodeObjs, [0, 0, 0]));

  const edges = [['S','A',2,false],['S','B',5,true],['A','C',4,false],['A','D',7,false],['B','D',2,true],['C','G',5,false],['D','G',3,true]];
  const normE = [], optE = [];
  for (const [u, v, cost, isOpt] of edges) {
    const p1 = gPos[u], p2 = gPos[v], dx = p2[0]-p1[0], dy = p2[1]-p1[1], d = Math.hypot(dx, dy);
    const q1 = [p1[0]+dx/d*0.18, p1[1]+dy/d*0.18, 0], q2 = [p2[0]-dx/d*0.18, p2[1]-dy/d*0.18, 0];
    const arr = arrow3D(q1, q2, isOpt ? C_GREEN : C_MUTED, isOpt ? 0.022 : 0.014);
    const wt = textPanel([{ t: `${cost}`, size: 0.78, bold: true, color: isOpt ? '#198754' : '#6c757d' }], 0.28, 0.22);
    wt.position.set((p1[0]+p2[0])/2, (p1[1]+p2[1])/2 + (dy===0 ? 0.15 : 0.12), 0.08);
    if (isOpt) optE.push(arr, wt); else normE.push(arr, wt);
  }
  api.add('g_norm', api.group(normE, [0, 0, 0]));
  api.add('g_opt', api.group(optE, [0, 0, 0]));

  api.add('b_s1', card('讀題：起點 S → 終點 G（7 條有向邊）', '平手規則：f 相同時按字母順序（A先於B、C先於G）', 2.48, 0.44, C_DARK, '#ffd27a', '#ffffff', [0, 0.65, 0]));
  api.add('b_s2', card('倒推 h*：S=10, A=9, B=5, C=5, D=3, G=0', '7 條邊全滿足 h(u) ≤ c(u,v)+h(v) → 一致且可採納 ✓', 2.48, 0.46, C_TEAL, '#ffffff', '#e6fffc', [0, 0.65, 0]));
  api.add('b_s3', card('Step 1→3：Pop S → A → B（關鍵更新！）', 'B→D 得 g=7 < 9，更新 D(g=7, f=9)！', 2.48, 0.46, C_ORANGE, '#ffffff', '#fff3e6', [0, 0.65, 0]));
  api.add('b_s4', card('Step 4→6：Pop D → C → G（彈出才停！）', '最優路徑：S → B → D → G｜總代價 = 10', 2.48, 0.46, C_GREEN, '#ffffff', '#e8fff2', [0, 0.65, 0]));

  // Steps 5-6: CSP AC-3
  const cols = [['X1', -0.82], ['X2', 0], ['X3', 0.82]];
  const board = [];
  for (const [name, x] of cols) {
    board.push(card(name, null, 0.60, 0.28, C_DARK, '#ffffff', null, [x, 2.58, 0], 0.06));
    board.push(api.box(0.60, 1.40, 0.04, 0xeef3fa, [x, 1.72, -0.08], [0, 0, 0], 0.02));
  }
  api.add('c_board', api.group(board, [0, 0, 0]));
  const valY = { 1: 2.18, 2: 1.72, 3: 1.26 };
  const makeBall = (x, v, col) => {
    const t = textPanel([{ t: `${v}`, size: 0.72, bold: true, color: '#ffffff' }], 0.24, 0.24);
    t.position.z = 0.16;
    return api.group([api.sphere(0.15, col, [0, 0, 0]), t], [x, valY[v], 0.04]);
  };
  api.add('c_keep', api.group([makeBall(-0.82,1,C_TEAL), makeBall(-0.82,2,C_TEAL), makeBall(0,2,C_TEAL), makeBall(0,3,C_TEAL), makeBall(0.82,2,C_TEAL), makeBall(0.82,3,C_TEAL)], [0, 0, 0]));
  api.add('c_cut1', makeBall(-0.82, 3, C_RED));
  api.add('c_cut2', makeBall(0, 1, C_RED));
  api.add('c_cut3', makeBall(0.82, 1, C_RED));
  api.add('b_s5', card('約束 X1 < X2：砍掉 X1=3 與 X2=1！', 'D(X1)={1,2}｜D(X2)={2,3}｜D(X3) 暫={1,2,3}', 2.48, 0.44, C_BLUE, '#ffffff', '#e6f0ff', [0, 0.65, 0]));
  api.add('b_s6', card('連鎖重檢 X1+X3=4 → 砍掉 X3=1！', '完整解只有兩組：(1, 2, 3) 與 (2, 3, 2)', 2.48, 0.46, C_GREEN, '#ffffff', '#e8fff2', [0, 0.65, 0]));

  const pop = (part, delay = 0, dur = 0.65) => ({ part, from: { scale: 0.01 }, delay, dur, ease: 'outBack' });
  const grow = (part, delay = 0, dur = 0.5) => ({ part, from: { scale: 0.01 }, delay, dur, ease: 'out' });

  return {
    camera: { pos: [0, 1.70, 6.2], target: [0, 1.62, 0] },
    steps: [
      { camera: { pos: [0, 1.70, 6.2], target: [0, 1.62, 0] },
        anims: [pop('g_nodes', 0), grow('g_norm', 0.6), grow('g_opt', 0.6), pop('b_s1', 1.3)] },
      { hide: ['b_s1'], anims: [pop('b_s2', 0.2)], highlight: ['g_opt', 'b_s2'] },
      { hide: ['b_s2'], anims: [pop('b_s3', 0.2)],
        labels: [{ text: 'B→D: g=7 < 9 更新!', part: 'g_nodes', at: [0.40, 1.06, 0.2], delay: 0.8 }], highlight: ['b_s3'] },
      { hide: ['b_s3'], anims: [pop('b_s4', 0.2)],
        labels: [{ text: 'Step 6 彈出 G 才停', part: 'g_nodes', at: [1.14, 2.30, 0.2], delay: 0.8 }], highlight: ['g_opt', 'b_s4'] },
      { hide: ['g_nodes', 'g_norm', 'g_opt', 'b_s4'],
        anims: [pop('c_board', 0), pop('c_keep', 0.3), pop('c_cut1', 0.3), pop('c_cut2', 0.3), pop('c_cut3', 0.3),
                { part: 'c_cut1', to: { scale: 0.01 }, delay: 1.3, dur: 0.6, ease: 'in' },
                { part: 'c_cut2', to: { scale: 0.01 }, delay: 1.7, dur: 0.6, ease: 'in' },
                pop('b_s5', 2.3)], highlight: ['b_s5'] },
      { hide: ['b_s5'],
        anims: [{ part: 'c_cut3', to: { scale: 0.01 }, delay: 0.8, dur: 0.7, ease: 'in' }, pop('b_s6', 1.6)],
        labels: [{ text: 'X1=3 沒了 → 砍 X3=1!', part: 'c_board', at: [0.82, 2.35, 0.2], delay: 0.5 }], highlight: ['b_s6'] }
    ]
  };
};
