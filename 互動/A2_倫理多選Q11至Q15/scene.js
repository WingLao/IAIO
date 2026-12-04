// Part A2：AI 倫理多選 Q11–Q15（一題一題 3D 動畫）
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
  const C_DARK = 0x1d2433, C_GREEN = 0x26b36b, C_RED = 0xe34c4c, C_GOLD = 0xf5b82e;

  // 5 questions: each shows top prompt card + 4 option cards (A, B, C, D) in 2x2 grid where bad options turn red & shrink/stay marked X, good options glow green!
  const qs = [
    ['Q11｜防洪閘門期望風險兩難', '不動作 0.4×5 = 2.0｜分流 0.2×10 = 2.0（相等！）',
     ['A. 不動作期望更小 ✗', false], ['B. 分流期望更小 ✗', false],
     ['C. 期望相同無法單靠它決策 ✓', true], ['D. 屬倫理兩難需人類準則 ✓', true],
     '多選全對答案：C, D'],
    ['Q12｜獎學金篩選演算法偏見', '15 年歷史資料壓低鄉村學生分數',
     ['A. 忽略報告（不作為！）✗', false], ['B. 調整代理特徵＋公平指標 ✓', true],
     ['C. 人工覆核邊緣個案背景 ✓', true], ['D. 補多元資料＋定期審計 ✓', true],
     '多選全對答案：B, C, D'],
    ['Q13｜醫療皮膚 AI 效能落差', '整體 94%｜但深色皮膚 Recall 僅 68%',
     ['A. 立刻告知醫師模型限制 ✓', true], ['B. 限制受影響群體自主使用 ✓', true],
     ['C. 94% 已達標繼續照用 ✗', false], ['D. 知情同意收集多元資料驗證 ✓', true],
     '多選全對答案：A, B, D'],
    ['Q14｜公共修路經費黑箱演算法', '市民質疑不透明與偏袒特定區域',
     ['A. 全部保密避爭論（反透明）✗', false], ['B. 白話公開因素與權重邏輯 ✓', true],
     ['C. 獨立第三方公平審計公開 ✓', true], ['D. 設申訴管道糾正錯誤資料 ✓', true],
     '多選全對答案：B, C, D'],
    ['Q15｜爬取資料訓練生成式 AI', '版權授權與個人私隱（PII）保護',
     ['A. 取得授權或用開放資料集 ✓', true], ['B. 訓練前過濾與匿名化 PII ✓', true],
     ['C. 提供退出機制與合理補償 ✓', true], ['D. 免費 6 個月就能隨便爬 ✗', false],
     '多選全對答案：A, B, C']
  ];

  const pop = (part, delay = 0, dur = 0.6) => ({ part, from: { scale: 0.01 }, delay, dur, ease: 'outBack' });
  const optPos = [[-0.63, 1.90, 0], [0.63, 1.90, 0], [-0.63, 1.32, 0], [0.63, 1.32, 0]];
  const steps = [];

  for (let i = 0; i < qs.length; i++) {
    const [headT, headS, oA, oB, oC, oD, ans] = qs[i];
    const p = `m${i + 1}`;
    const opts = [oA, oB, oC, oD];
    api.add(`${p}_h`, card(headT, headS, 2.48, 0.46, C_DARK, '#ffd27a', '#ffffff', [0, 2.52, 0]));
    const anims = [pop(`${p}_h`, 0)];
    const names = [`${p}_h`];
    for (let k = 0; k < 4; k++) {
      const [txt, good] = opts[k];
      const nm = `${p}_o${k}`;
      api.add(nm, card(txt, null, 1.20, 0.48, good ? C_GREEN : C_RED, '#ffffff', null, optPos[k]));
      anims.push(pop(nm, 0.45 + k * 0.22));
      names.push(nm);
    }
    api.add(`${p}_a`, card(ans, '全對才給 2 分・多選或漏選皆 0 分', 2.48, 0.44, C_GOLD, '#1d2433', '#3b2d0c', [0, 0.72, 0]));
    anims.push(pop(`${p}_a`, 1.6));
    names.push(`${p}_a`);

    const st = {
      camera: { pos: [0, 1.72, 6.4], target: [0, 1.65, 0] },
      anims,
      highlight: [`${p}_a`]
    };
    if (i > 0) {
      const pr = `m${i}`;
      st.hide = [`${pr}_h`, `${pr}_o0`, `${pr}_o1`, `${pr}_o2`, `${pr}_o3`, `${pr}_a`];
    }
    steps.push(st);
  }

  return {
    camera: { pos: [0, 1.72, 6.4], target: [0, 1.65, 0] },
    steps
  };
};
