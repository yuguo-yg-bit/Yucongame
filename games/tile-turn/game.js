(function () {
  'use strict';
  var ID = 'tile-turn';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;

  /* ============ 关卡表（20 关，4 章） ============ */
  function levelCfg(n) {
    var size = n <= 4 ? 4 : n <= 12 ? 5 : 6;
    var scramble = 2 + Math.floor(n * 0.7);          // 逆推步数（=最优步）
    var maxSteps = scramble + 4 + Math.max(0, 6 - Math.floor(n / 3)); // 步数上限
    var special = { lock: 0, virus: 0, warp: 0 };
    if (n >= 6) special.lock = Math.min(3, Math.floor((n - 4) / 3));
    if (n >= 11) special.virus = Math.min(2, Math.floor((n - 9) / 4));
    if (n >= 13) special.warp = Math.min(2, Math.floor((n - 11) / 5));
    var boss = (n === 5 || n === 10 || n === 15 || n === 20);
    if (boss) { scramble += 2; maxSteps += 1; }
    return { n: n, size: size, scramble: scramble, max: maxSteps, sp: special, boss: boss,
      chapter: Math.floor((n - 1) / 5) + 1 };
  }
  var CHAPTERS = ['见习地宫', '符文律', '异变回廊', '虚蚀封印'];
  var BOSS_NAME = { 5: '虚蚀核心·初形', 10: '虚蚀核心·蔓延', 15: '虚蚀核心·噬光', 20: '虚蚀之影·终焉' };
  var ACH = [
    { k: 'first', n: '初识符文', d: '点亮第一个矩阵' },
    { k: 'star10', n: '完美主义', d: '累计 10 颗星' },
    { k: 'star30', n: '符文大师', d: '累计 30 颗星' },
    { k: 'notool', n: '徒手破阵', d: '不用道具通关一关' },
    { k: 'boss1', n: '破蚀者', d: '击破第一个虚蚀核心' },
    { k: 'boss4', n: '封印者', d: '击破全部 4 个核心' },
    { k: 'optimal', n: '一步不差', d: '以最优步数通关' },
    { k: 'clear20', n: '首席符文师', d: '通关全部 20 关' }
  ];
  var TOOLS = [
    { k: 'single', n: '单点符', e: '✴️', cost: 25, d: '只翻一格（破锁定格）' },
    { k: 'reset', n: '重置符', e: '↩️', cost: 15, d: '还原到本关初始' },
    { k: 'preview', n: '预览符', e: '🔮', cost: 20, d: '高亮下一步范围' }
  ];

  /* ============ 状态 ============ */
  var G = null;
  function fresh() {
    return { level: 1, totalStars: 0, stardust: 40, tools: { single: 1, reset: 1, preview: 0 },
      ach: {}, rank: 1, screen: 'menu', usedTool: false, optimalHits: 0, bossKilled: 0,
      grid: [], init: [], sp: [], N: 0, steps: 0, maxSteps: 0, optimal: 0,
      cfg: null, anim: [], preview: false };
  }
  function rankName(lv) { return lv <= 5 ? '见习符文师' : lv <= 12 ? '正式符文师' : lv <= 20 ? '高级符文师' : '首席符文师'; }
  function unlockAch(k) {
    if (G.ach[k]) return; G.ach[k] = 1;
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    toast('🏆 ' + (a ? a.n : k)); YG.good();
  }
  function toast(t) { var el = $('lvmsg'); if (el) el.textContent = t; }
  function totalScore() { return G.totalStars * 100 + (G.level - 1) * 50 + G.stardust; }
  function reportScore() { YG.best(ID, Math.max(0, totalScore())); }

  /* ============ 关卡生成（逆推法保证有解） ============ */
  function buildLevel() {
    var cfg = levelCfg(G.level), N = cfg.size;
    G.N = N; G.cfg = cfg; G.optimal = cfg.scramble; G.maxSteps = cfg.max; G.steps = 0;
    G.preview = false; G.usedTool = false;
    // 初始全亮；特殊格数组 0=普通 1=锁定 2=病毒 3=传送
    var grid = [], sp = [], i, j;
    for (i = 0; i < N; i++) { grid[i] = []; sp[i] = []; for (j = 0; j < N; j++) { grid[i][j] = 1; sp[i][j] = 0; } }
    // 随机放置特殊格（避开首行首列以免覆盖太多）
    var cells = [];
    for (i = 0; i < N; i++) for (j = 0; j < N; j++) cells.push([i, j]);
    shuffle(cells);
    var p = 0;
    for (i = 0; i < cfg.sp.lock && p < cells.length; i++) { var c = cells[p++]; sp[c[0]][c[1]] = 1; }
    for (i = 0; i < cfg.sp.virus && p < cells.length; i++) { c = cells[p++]; sp[c[0]][c[1]] = 2; }
    for (i = 0; i < cfg.sp.warp && p < cells.length; i++) { c = cells[p++]; sp[c[0]][c[1]] = 3; }
    // 逆推 scramble 次十字翻转（跳过锁定格作为落点，保证可解）
    var normal = cells.filter(function (cc) { return sp[cc[0]][cc[1]] !== 1; });
    G.solution = [];
    for (i = 0; i < cfg.scramble && normal.length; i++) {
      var pick = normal[Math.floor(Math.random() * normal.length)];
      applyFlip(grid, sp, pick[0], pick[1], false);
      G.solution.push([pick[0], pick[1]]);
    }
    // 若逆推后已全亮，再翻一次确保有步可走
    if (allLit(grid)) { var pk = normal[0] || [0, 0]; applyFlip(grid, sp, pk[0], pk[1], false); G.solution.push([pk[0], pk[1]]); G.optimal++; }
    G.grid = grid;
    G.init = grid.map(function (row) { return row.slice(); });
    G.sp = sp;
    draw();
  }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } }
  function applyFlip(grid, sp, r, cl, count) {
    var cells = [[r, cl], [r - 1, cl], [r + 1, cl], [r, cl - 1], [r, cl + 1]];
    cells.forEach(function (cc) {
      var rr = cc[0], ccl = cc[1];
      if (rr < 0 || ccl < 0 || rr >= G.N || ccl >= G.N) return;
      if (sp[rr][ccl] === 1 && !(rr === r && ccl === cl)) return; // 锁定格不被十字波及
      grid[rr][ccl] = grid[rr][ccl] ? 0 : 1;
      if (count) G.anim.push({ r: rr, c: ccl, t: 1 });
    });
    // 传送格：点亮时额外翻对角
    if (sp[r][cl] === 3 && grid[r][cl]) {
      [[r - 1, cl - 1], [r - 1, cl + 1], [r + 1, cl - 1], [r + 1, cl + 1]].forEach(function (cc) {
        var rr = cc[0], ccl = cc[1];
        if (rr >= 0 && ccl >= 0 && rr < G.N && ccl < G.N && sp[rr][ccl] !== 1) { grid[rr][ccl] = grid[rr][ccl] ? 0 : 1; if (count) G.anim.push({ r: rr, c: ccl, t: 1 }); }
      });
    }
  }
  function allLit(grid) {
    for (var i = 0; i < G.N; i++) for (var j = 0; j < G.N; j++) if (!grid[i][j]) return false;
    return true;
  }
  function virusTick() {
    // 每 3 步感染一个亮格变暗（选普通亮格）
    if (G.steps % 3 !== 0) return;
    var cand = [];
    for (var i = 0; i < G.N; i++) for (var j = 0; j < G.N; j++) if (G.grid[i][j] && G.sp[i][j] !== 1) cand.push([i, j]);
    var hasVirus = false;
    for (i = 0; i < G.N; i++) for (j = 0; j < G.N; j++) if (G.sp[i][j] === 2) hasVirus = true;
    if (hasVirus && cand.length) { var p = cand[Math.floor(Math.random() * cand.length)]; G.grid[p[0]][p[1]] = 0; toast('🦠 病毒扩散！一格熄灭'); YG.bad(); }
  }

  /* ============ 交互 ============ */
  function tap(r, cl) {
    if (G.screen !== 'play') return;
    G.anim = [];
    applyFlip(G.grid, G.sp, r, cl, true);
    G.steps++;
    YG.click();
    virusTick();
    if (allLit(G.grid)) { winLevel(); return; }
    if (G.steps >= G.maxSteps) { loseLevel(); return; }
    draw(); updateHUD();
  }
  function winLevel() {
    var stars = G.steps <= G.optimal ? 3 : G.steps <= G.optimal + 3 ? 2 : 1;
    var reward = stars === 3 ? 30 : stars === 2 ? 20 : 10;
    if (G.cfg.boss) reward *= 2;
    G.totalStars += stars; G.stardust += reward;
    if (!G.usedTool) unlockAch('notool');
    if (G.steps === G.optimal) { G.optimalHits++; unlockAch('optimal'); }
    if (!G.ach.first) unlockAch('first');
    if (G.totalStars >= 10) unlockAch('star10');
    if (G.totalStars >= 30) unlockAch('star30');
    if (G.cfg.boss) { G.bossKilled++; if (G.bossKilled >= 4) unlockAch('boss4'); else unlockAch('boss1'); }
    G.rank = rankName(G.level);
    reportScore();
    G.screen = 'result';
    updateHUD();
    YG.good();
    var title = G.cfg.boss ? '🕳️ ' + BOSS_NAME[G.level] + ' 击破！' : '✨ 矩阵点亮';
    showOverlay(title, '第 ' + G.level + ' 关 · 步数 ' + G.steps + '（最优 ' + G.optimal + '）· ' + '★'.repeat(stars) + '　星尘 +' + reward,
      G.level >= 20 ? '查看结算' : '进入第 ' + (G.level + 1) + ' 关', 'next');
  }
  function loseLevel() {
    reportScore();
    G.screen = 'fail';
    YG.bad();
    showOverlay('💥 符文崩塌', '第 ' + G.level + ' 关步数耗尽（上限 ' + G.maxSteps + '）。花星尘续步或重来本关。', '重开本关', 'retry');
  }
  function useTool(k) {
    if (G.screen !== 'play' || G.tools[k] <= 0) return;
    G.tools[k]--;
    G.usedTool = true;
    if (k === 'single') {
      // 单点符：进入选格模式
      G.singleMode = true; toast('✴️ 点击任意一格单独翻转（可破锁定格）'); draw(); return;
    }
    if (k === 'reset') { G.grid = G.init.map(function (row) { return row.slice(); }); G.steps = 0; toast('↩️ 矩阵已重置'); }
    if (k === 'preview') { G.preview = true; toast('🔮 高亮：指针悬停显示影响范围'); }
    YG.click(); draw(); updateHUD();
  }
  function singleTap(r, cl) {
    G.grid[r][cl] = G.grid[r][cl] ? 0 : 1;
    G.anim = [{ r: r, c: cl, t: 1 }];
    G.singleMode = false;
    YG.good();
    if (allLit(G.grid)) { winLevel(); return; }
    draw(); updateHUD();
  }

  /* ============ 绘制 ============ */
  function cellXY(r, cl) {
    var s = Math.min(84, Math.floor(430 / G.N)), gap = 8;
    var total = G.N * s + (G.N - 1) * gap;
    return { s: s, gap: gap, ox: (W - total) / 2, oy: (H - total) / 2 + 8 };
  }
  var pulse = 0;
  function draw() {
    if (!G.grid.length) return;
    var s = cellXY(0, 0).s, gap = cellXY(0, 0).gap, ox = cellXY(0, 0).ox, oy = cellXY(0, 0).oy;
    c.fillStyle = G.cfg && G.cfg.boss ? '#1a0a1e' : '#0a1710'; c.fillRect(0, 0, W, H);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#8fae9e'; c.font = '14px sans-serif';
    c.fillText('第 ' + G.level + ' 关 · ' + (G.cfg.boss ? BOSS_NAME[G.level] : CHAPTERS[G.cfg.chapter - 1]) +
      '　步数 ' + G.steps + '/' + G.maxSteps + '　最优 ' + G.optimal, W / 2, 26);
    if (G.cfg && G.cfg.boss) {
      pulse += 0.05;
      c.fillStyle = 'rgba(192,132,252,' + (0.05 + Math.sin(pulse) * 0.04) + ')'; c.fillRect(0, 0, W, H);
    }
    for (var r = 0; r < G.N; r++) for (var cl = 0; cl < G.N; cl++) {
      var x = ox + cl * (s + gap), y = oy + r * (s + gap), on = G.grid[r][cl], spv = G.sp[r][cl];
      var anim = null;
      for (var a = 0; a < G.anim.length; a++) if (G.anim[a].r === r && G.anim[a].c === cl) anim = G.anim[a];
      var scale = anim ? 1 + anim.t * 0.12 : 1;
      c.save(); c.translate(x + s / 2, y + s / 2); c.scale(scale, scale); c.translate(-s / 2, -s / 2);
      var fill = on ? (spv === 2 ? '#a855f7' : spv === 3 ? '#38bdf8' : '#4ade80') : '#143424';
      c.fillStyle = fill; c.fillRect(0, 0, s, s);
      c.strokeStyle = spv === 1 ? '#fbbf24' : on ? '#a3e635' : 'rgba(74,222,128,.3)';
      c.lineWidth = spv === 1 ? 4 : 2; c.strokeRect(0, 0, s, s);
      var label = spv === 1 ? '🔒' : spv === 2 ? '🦠' : spv === 3 ? '🌀' : on ? '✦' : '';
      c.fillStyle = on ? '#04150d' : '#3f6b52'; c.font = (s * 0.42) + 'px sans-serif';
      c.fillText(label, s / 2, s / 2);
      c.restore();
    }
    // 动画衰减
    for (a = G.anim.length - 1; a >= 0; a--) { G.anim[a].t -= 0.08; if (G.anim[a].t <= 0) G.anim.splice(a, 1); }
    // 预览符：高亮悬停格的影响范围
    if (G.preview && hover && G.screen === 'play') {
      var cells = [[hover.r, hover.c], [hover.r - 1, hover.c], [hover.r + 1, hover.c], [hover.r, hover.c - 1], [hover.r, hover.c + 1]];
      c.fillStyle = 'rgba(192,132,252,.3)';
      cells.forEach(function (cc) {
        if (cc[0] < 0 || cc[1] < 0 || cc[0] >= G.N || cc[1] >= G.N) return;
        var gx = ox + cc[1] * (s + gap), gy = oy + cc[0] * (s + gap);
        c.fillRect(gx, gy, s, s);
      });
    }
    c.fillStyle = 'rgba(233,247,239,.7)'; c.font = '12px sans-serif';
    c.fillText(G.singleMode ? '✴️ 单点模式：点一格单独翻转' : '点击方块翻转它与上下左右，点亮全阵', W / 2, H - 16);
  }
  function updateHUD() {
    var e;
    if ((e = $('score'))) e.textContent = totalScore();
    if ((e = $('extra'))) e.textContent = G.rank;
    if ((e = $('best'))) e.textContent = YG.best(ID) || '--';
    if ((e = $('hudstars'))) e.textContent = '★' + G.totalStars;
    if ((e = $('huddust'))) e.textContent = '✦' + G.stardust;
    ['single', 'reset', 'preview'].forEach(function (k) {
      var el = $('tool-' + k); if (el) el.textContent = TOOLS.filter(function (t) { return t.k === k; })[0].e + ' ' + TOOLS.filter(function (t) { return t.k === k; })[0].n + ' ×' + G.tools[k];
    });
  }
  function showOverlay(title, text, btn, mode) {
    $('ovTitle').textContent = title; $('ovText').textContent = text;
    $('ovAgain').textContent = btn; overlayMode = mode || 'restart';
    $('overlay').classList.remove('hidden');
  }

  /* ============ 指针 ============ */
  var hover = null;
  function pointerCell(e) {
    var rct = cv.getBoundingClientRect(), px = (e.clientX - rct.left) * (W / rct.width), py = (e.clientY - rct.top) * (H / rct.height);
    var g = cellXY(0, 0), cl = Math.floor((px - g.ox) / (g.s + g.gap)), rw = Math.floor((py - g.oy) / (g.s + g.gap));
    if (rw < 0 || cl < 0 || rw >= G.N || cl >= G.N) return null;
    return { r: rw, c: cl };
  }
  cv.addEventListener('pointermove', function (e) { if (G.screen === 'play' && G.preview) { hover = pointerCell(e); draw(); } });
  cv.addEventListener('pointerdown', function (e) {
    if (G.screen !== 'play') return;
    var cell = pointerCell(e); if (!cell) return;
    if (G.singleMode) singleTap(cell.r, cell.c);
    else tap(cell.r, cell.c);
    e.preventDefault();
  });
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === '1') useTool('single');
    else if (k === '2') useTool('reset');
    else if (k === '3') useTool('preview');
  });

  /* ============ 商店 ============ */
  function renderShop() {
    var box = $('toolshop'); if (!box) return;
    box.innerHTML = TOOLS.map(function (t) {
      return '<button class="act" data-buy="' + t.k + '" ' + (G.stardust < t.cost ? 'disabled' : '') + '>' + t.e + ' ' + t.n + ' ✦' + t.cost + '</button>';
    }).join('');
    Array.prototype.forEach.call(box.querySelectorAll('[data-buy]'), function (b) {
      b.onclick = function () {
        var k = b.getAttribute('data-buy'), t = TOOLS.filter(function (x) { return x.k === k; })[0];
        if (G.stardust < t.cost) return;
        G.stardust -= t.cost; G.tools[k]++; YG.good(); updateHUD(); renderShop();
      };
    });
  }

  /* ============ 生命周期 ============ */
  var overlayMode = 'restart';
  function startGame() {
    G = fresh();
    $('overlay').classList.add('hidden');
    G.screen = 'play';
    buildLevel(); updateHUD(); renderShop();
  }
  function nextLevel() {
    G.level++;
    if (G.level > 20) { endGame(); return; }
    $('overlay').classList.add('hidden');
    G.screen = 'play';
    buildLevel(); updateHUD();
  }
  function retryLevel() {
    if (G.stardust >= 15) { G.stardust -= 15; }
    $('overlay').classList.add('hidden');
    G.screen = 'play';
    buildLevel(); updateHUD();
  }
  function endGame() {
    reportScore();
    if (G.level > 20) unlockAch('clear20');
    var title = G.totalStars >= 50 ? '👑 首席符文师' : G.totalStars >= 30 ? '🏅 高级符文师' : '🎓 符文师';
    showOverlay(title, '20 关全部完成！累计 ' + G.totalStars + ' 星 · 最优步数通关 ' + G.optimalHits + ' 次 · 击破核心 ' + G.bossKilled +
      ' · 成就 ' + Object.keys(G.ach).length + '/' + ACH.length + ' · 总分 ' + totalScore() + '。', '再来一局', 'restart');
    G.screen = 'end';
  }
  $('newBtn').onclick = function () { YG.click(); startGame(); };
  $('ovAgain').onclick = function () {
    YG.click();
    if (overlayMode === 'next') nextLevel();
    else if (overlayMode === 'retry') retryLevel();
    else startGame();
  };
  $('tool-single').onclick = function () { useTool('single'); };
  $('tool-reset').onclick = function () { useTool('reset'); };
  $('tool-preview').onclick = function () { useTool('preview'); };

  G = fresh();
  updateHUD(); renderShop();
})();
