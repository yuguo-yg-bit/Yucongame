/* 玉国游戏 · 表情寻宝：表情侦探社 · 十二案卷
 * 12案卷 / 单目标·多目标计数·排他·伪装 / 相似干扰 / 洞察力道具 / 声望侦探等级 / 星级 / 千面大盗BOSS */
(function () {
  'use strict';
  var ID = 'emoji-hunt';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = cv.width, H = cv.height;

  function jload(k, d) { try { return JSON.parse(localStorage.getItem('yuconfin_eh_' + k)) || d; } catch (e) { return d; } }
  function jsave(k, v) { try { localStorage.setItem('yuconfin_eh_' + k, JSON.stringify(v)); } catch (e) {} }
  var P = {
    rep: jload('rep', 0), stars: jload('stars', {}), ach: jload('ach', {}),
    cleared: jload('cleared', 0), maxCombo: jload('maxCombo', 0)
  };
  function saveP() { jsave('rep', P.rep); jsave('stars', P.stars); jsave('ach', P.ach); jsave('cleared', P.cleared); jsave('maxCombo', P.maxCombo); }

  var RANKS = [
    { n: '见习侦探', need: 0, insight: 0, itemMax: 100 },
    { n: '正式侦探', need: 300, insight: 15, itemMax: 110 },
    { n: '王牌名探', need: 800, insight: 30, itemMax: 120 },
    { n: '传奇神探', need: 1600, insight: 50, itemMax: 130 }
  ];
  function rank() { var r = 0; for (var i = 0; i < RANKS.length; i++) if (P.rep >= RANKS[i].need) r = i; return r; }
  var ACH = [
    { k: 'flawless', n: '零失误破案' }, { k: 'combo50', n: '洞察连击 50' },
    { k: 'allstars', n: '全案卷三星' }, { k: 'boss', n: '识破千面大盗' }
  ];
  function ach(k, n) { if (P.ach[k]) return; P.ach[k] = 1; saveP(); banner('🏅 ' + n); YG.note(7); }

  var SETS = {
    fruit: ['🍎', '🍅', '🍓', '🍇', '🍌', '🍊', '🥝', '🍑', '🥑', '🍍'],
    face: ['😊', '😄', '😃', '🙂', '😁', '😆', '😉', '😍', '🤓', '😎'],
    animal: ['🐱', '🐶', '🦊', '🐻', '🐼', '🐰', '🐯', '🦁', '🐸', '🐵'],
    zodiac: ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑']
  };
  var LEVELS = [
    { n: '失窃的苹果', set: 'fruit', cols: 8, rows: 5, mode: 'single', dur: 45, goal: 300, targets: 3 },
    { n: '葡萄园谜案', set: 'fruit', cols: 8, rows: 5, mode: 'single', dur: 45, goal: 450, targets: 2 },
    { n: '果园清点', set: 'fruit', cols: 8, rows: 5, mode: 'count', dur: 45, goal: 600, targets: 4 },
    { n: '微笑面具', set: 'face', cols: 8, rows: 5, mode: 'count', dur: 42, goal: 800, targets: 5 },
    { n: '双胞胎证人', set: 'face', cols: 8, rows: 5, mode: 'exclusive', dur: 42, goal: 1000, targets: 4 },
    { n: '表情舞会', set: 'face', cols: 8, rows: 5, mode: 'count', dur: 42, goal: 1200, targets: 6 },
    { n: '动物园骚动', set: 'animal', cols: 9, rows: 6, mode: 'exclusive', dur: 40, goal: 1450, targets: 5 },
    { n: '狐狸的伪装', set: 'animal', cols: 9, rows: 6, mode: 'exclusive', dur: 40, goal: 1700, targets: 5 },
    { n: '十二宫线索', set: 'zodiac', cols: 9, rows: 6, mode: 'exclusive', dur: 38, goal: 2000, targets: 6 },
    { n: '星盘迷踪', set: 'zodiac', cols: 9, rows: 6, mode: 'count', dur: 38, goal: 2300, targets: 7 },
    { n: ' Special 千面预兆', set: 'face', cols: 9, rows: 6, mode: 'exclusive', dur: 38, goal: 2600, targets: 6 },
    { n: '千面大盗', set: 'face', cols: 9, rows: 6, mode: 'boss', dur: 48, goal: 3000, targets: 5, boss: true }
  ];

  var S = {
    level: 0, score: 0, levelScore: 0, timeLeft: 0, running: false, last: 0, raf: 0, t: 0,
    target: '', decoyEmo: '', cells: [], found: 0, needFound: 0, combo: 0, maxCombo: 0,
    insight: 0, mistakes: 0, flash: -1, hint: -1, hintT: 0, freeze: 0, morphT: 0, ovAction: null
  };
  var bannerTimer = 0;
  function banner(txt) { var el = $('banner'); el.textContent = txt; el.classList.add('show'); clearTimeout(bannerTimer); bannerTimer = setTimeout(function () { el.classList.remove('show'); }, 1300); }
  function floatText(x, y, txt, color) { S.floats.push({ x: x, y: y, txt: txt, color: color, life: 0.8 }); }
  S.floats = [];
  function comboMul() { return Math.min(5, 1 + Math.floor(S.combo / 3)); }

  function layout() {
    var L = LEVELS[S.level], set = SETS[L.set];
    var ti = YG.randInt(set.length); S.target = set[ti];
    // 排他/伪装模式：选一个相似干扰表情
    S.decoyEmo = set[(ti + 1 + YG.randInt(3)) % set.length];
    var cells = [], i;
    for (i = 0; i < L.cols * L.rows; i++) cells.push(set[YG.randInt(set.length)]);
    // 保证有目标且有干扰
    var spots = YG.shuffle(cells.map(function (_, idx) { return idx; }));
    var tCount = L.mode === 'single' ? 1 : L.targets;
    for (i = 0; i < tCount; i++) cells[spots[i]] = S.target;
    if (L.mode === 'exclusive') {
      for (i = tCount; i < Math.min(spots.length, tCount + 4); i++) cells[spots[i]] = S.decoyEmo;
    }
    S.cells = cells; S.needFound = L.mode === 'single' ? 1 : L.targets; S.morphT = 0;
    if (L.mode !== 'boss') S.found = 0;
    draw();
  }
  function grid() {
    var L = LEVELS[S.level], cw = Math.floor((W - 40) / L.cols), ch = Math.floor((H - 150) / L.rows);
    return { cw: cw, ch: ch, ox: (W - L.cols * cw) / 2, oy: 130 };
  }

  function hud() {
    $('score').textContent = S.score; $('combo').textContent = 'x' + comboMul();
    $('insight').textContent = Math.floor(S.insight) + '/' + RANKS[rank()].itemMax;
    $('best').textContent = YG.best(ID + '_best') || 0; $('rep').textContent = P.rep;
    $('rankTag').textContent = '🕵 ' + RANKS[rank()].n + ' · 第 ' + (S.level + 1) + ' 案';
    for (var it = 0; it < 3; it++) { var b = $('itm-' + it); if (b) b.disabled = !S.running; }
  }

  function findCell(idx) {
    if (!S.running) return;
    var L = LEVELS[S.level];
    if (S.cells[idx] !== S.target) {
      S.combo = 0; S.mistakes++; S.score = Math.max(0, S.score - 8); S.timeLeft = Math.max(0, S.timeLeft - 1.5);
      S.flash = idx; setTimeout(function () { if (S.flash === idx) S.flash = -1; }, 300);
      floatText(gridCenter(idx).x, gridCenter(idx).y, '错误 -1.5s', '#f87171'); YG.bad();
      hud(); return;
    }
    S.combo++; if (S.combo > S.maxCombo) S.maxCombo = S.combo;
    var gain = (L.mode === 'count' ? 15 : 20) * comboMul();
    S.score += gain; S.levelScore += gain; S.insight = Math.min(RANKS[rank()].itemMax, S.insight + 8);
    if (S.combo >= 50) ach('combo50', ACH[1].n);
    S.found++;
    floatText(gridCenter(idx).x, gridCenter(idx).y, '+' + gain, '#a3e635'); YG.note(S.combo % 8);
    if (L.mode === 'boss') {
      if (S.found >= S.needFound) { S.score += 600; banner('🎭 识破真身！'); S.found = 0; layout(); }
      else layout();
    } else if (S.found >= S.needFound) {
      layout();
    } else {
      S.cells[idx] = SETS[L.set][YG.randInt(SETS[L.set].length)];
      if (S.cells[idx] === S.target) S.cells[idx] = S.decoyEmo;
      draw();
    }
    hud();
  }
  function gridCenter(idx) { var g = grid(); return { x: g.ox + (idx % LEVELS[S.level].cols) * g.cw + g.cw / 2, y: g.oy + Math.floor(idx / LEVELS[S.level].cols) * g.ch + g.ch / 2 }; }
  function useItem(k) {
    if (!S.running) return;
    var cost = k === 0 ? 25 : (k === 1 ? 35 : 50);
    if (S.insight < cost) return;
    S.insight -= cost; YG.click();
    if (k === 0) { var spots = []; for (var i = 0; i < S.cells.length; i++) if (S.cells[i] === S.target) spots.push(i); if (spots.length) { S.hint = spots[0]; S.hintT = 2; banner('🔍 放大镜：目标已高亮'); } }
    else if (k === 1) { S.freeze = 5; banner('⏸ 时间冻结 5 秒'); }
    else if (k === 2) { var sp = []; for (var j = 0; j < S.cells.length; j++) if (S.cells[j] === S.target) sp.push(j); if (sp.length) { findCell(sp[0]); banner('💡 直觉：锁定一个目标'); } }
    hud();
  }

  function startLevel(lv) {
    S.level = lv; if (lv === 0) S.score = 0;
    S.levelScore = 0; S.combo = 0; S.insight = RANKS[rank()].insight; S.mistakes = 0;
    S.flash = -1; S.hint = -1; S.hintT = 0; S.freeze = 0; S.floats = []; S.t = 0;
    S.timeLeft = LEVELS[lv].dur; S.running = true;
    $('overlay').classList.add('hidden'); banner('📁 第 ' + (lv + 1) + ' 案 · ' + LEVELS[lv].n);
    layout(); hud(); cancelAnimationFrame(S.raf); S.last = performance.now(); S.raf = requestAnimationFrame(tick);
  }
  function restart() { S.score = 0; startLevel(S.level); }
  function endLevel(pass) {
    if (!S.running) return; S.running = false; cancelAnimationFrame(S.raf);
    var L = LEVELS[S.level], isNew = YG.best(ID + '_best', S.score), stars = 0;
    if (pass) {
      var r = S.levelScore / L.goal; stars = r >= 1.5 ? 3 : (r >= 1 ? 2 : 1);
      var prev = P.stars[S.level] || 0; if (stars > prev) P.stars[S.level] = stars;
      P.rep += 40 * stars + S.level * 12;
      if (S.level + 1 > P.cleared && S.level < LEVELS.length - 1) P.cleared = S.level + 1;
      if (S.mistakes === 0) ach('flawless', ACH[0].n);
      if (L.boss) ach('boss', ACH[3].n);
      var full = true; for (var i = 0; i < LEVELS.length; i++) if ((P.stars[i] || 0) < 3) { full = false; break; }
      if (full) ach('allstars', ACH[2].n);
      saveP();
    }
    var newRank = RANKS[rank()].n;
    $('ovTitle').textContent = pass ? (L.boss ? '🎉 真凶落网！' : '✅ 案件告破') : '❌ 线索中断';
    $('ovText').innerHTML = (pass ? ('星级 <b>' + '★'.repeat(stars) + '☆'.repeat(3 - stars) + '</b> · ') : '') +
      '本案 ' + S.levelScore + ' 分 · 总分 <b>' + S.score + '</b> · 误判 ' + S.mistakes + (isNew ? ' · 🎉新纪录' : '') +
      '<br><small class="muted">声望 ' + P.rep + ' · 侦探等级 ' + newRank + '</small>';
    if (pass && S.level < LEVELS.length - 1) { S.ovAction = function () { startLevel(S.level + 1); }; $('ovAgain').textContent = '下一案 →'; }
    else if (pass && L.boss) { S.ovAction = function () { S.score = 0; startLevel(0); }; $('ovAgain').textContent = '再查一轮'; }
    else { S.ovAction = function () { startLevel(S.level); }; $('ovAgain').textContent = '重查本案'; }
    $('overlay').classList.remove('hidden');
    if (pass) { YG.good(); setTimeout(function () { YG.note(6); }, 140); }
    hud();
  }

  function tick(now) {
    if (!S.running) return;
    var dt = Math.min(0.05, (now - S.last) / 1000); S.last = now; S.t += dt;
    if (S.freeze > 0) S.freeze = Math.max(0, S.freeze - dt); else S.timeLeft -= dt;
    if (S.hintT > 0) { S.hintT -= dt; if (S.hintT <= 0) S.hint = -1; }
    for (var f = S.floats.length - 1; f >= 0; f--) { S.floats[f].life -= dt; if (S.floats[f].life <= 0) S.floats.splice(f, 1); }
    // BOSS：目标每 3 秒伪装变换
    if (LEVELS[S.level].boss) {
      S.morphT += dt;
      if (S.morphT >= 3) { S.morphT = 0; layout(); banner('🎭 千面大盗变换伪装'); }
    }
    if (S.timeLeft <= 0) { endLevel(S.levelScore >= LEVELS[S.level].goal); return; }
    draw(); S.raf = requestAnimationFrame(tick);
  }

  function draw() {
    c.fillStyle = '#0a1016'; c.fillRect(0, 0, W, H);
    var L = LEVELS[S.level], g = grid();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    // 通缉令
    c.fillStyle = 'rgba(96,165,250,.08)'; c.fillRect(20, 12, W - 40, 104);
    c.strokeStyle = 'rgba(96,165,250,.3)'; c.strokeRect(20, 12, W - 40, 104);
    c.fillStyle = '#93c5fd'; c.font = '12px sans-serif'; c.fillText('📋 通缉令 · ' + L.n + (L.mode === 'count' ? '（找出全部同类）' : (L.mode === 'exclusive' ? '（当心相似伪装，只点真目标）' : '')), W / 2, 28);
    c.fillStyle = '#fff'; c.font = 'bold 46px sans-serif'; c.fillText(S.target, W / 2, 66);
    c.fillStyle = '#8fa8c0'; c.font = '12px sans-serif';
    c.fillText(L.boss ? ('锁定真身 ' + S.found + '/' + S.needFound + ' · 目标会变换伪装') : ('找到 ' + S.found + '/' + S.needFound + ' · ⏱ ' + Math.ceil(S.timeLeft) + 's'), W / 2, 100);
    if (S.freeze > 0) { c.fillStyle = '#7dd3fc'; c.fillText('⏸ ' + S.freeze.toFixed(1) + 's', W - 60, 30); }
    // 证物格
    for (var i = 0; i < S.cells.length; i++) {
      var x = g.ox + (i % L.cols) * g.cw, y = g.oy + Math.floor(i / L.cols) * g.ch;
      var hl = (S.hint === i) || (S.flash === i);
      c.fillStyle = S.flash === i ? 'rgba(248,113,113,.35)' : (hl ? 'rgba(250,204,21,.28)' : 'rgba(96,165,250,.05)');
      c.fillRect(x + 2, y + 2, g.cw - 4, g.ch - 4);
      c.strokeStyle = hl ? '#fde047' : 'rgba(96,165,250,.18)'; c.lineWidth = hl ? 2 : 1; c.strokeRect(x + 2, y + 2, g.cw - 4, g.ch - 4);
      c.fillStyle = '#e8f1fb'; c.font = (g.ch * 0.5) + 'px sans-serif'; c.fillText(S.cells[i], x + g.cw / 2, y + g.ch / 2);
    }
    // 飘字
    for (var f = 0; f < S.floats.length; f++) { var fl = S.floats[f]; c.globalAlpha = Math.min(1, fl.life); c.fillStyle = fl.color; c.font = 'bold 16px sans-serif'; c.fillText(fl.txt, fl.x, fl.y - (0.8 - fl.life) * 36); c.globalAlpha = 1; }
    if (S.combo >= 3) { c.fillStyle = '#fbbf24'; c.font = 'bold 18px sans-serif'; c.fillText('🔥 x' + comboMul() + ' 洞察连击', W / 2, H - 10); }
  }

  function ptr(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) }; }
  cv.addEventListener('pointerdown', function (e) {
    if (!S.running) return; var p = ptr(e), L = LEVELS[S.level], g = grid();
    var cx = Math.floor((p.x - g.ox) / g.cw), cy = Math.floor((p.y - g.oy) / g.ch);
    if (cx >= 0 && cx < L.cols && cy >= 0 && cy < L.rows) { YG.click(); findCell(cy * L.cols + cx); }
    e.preventDefault();
  });
  window.addEventListener('keydown', function (e) { if (!S.running) return; if (e.key === '1') useItem(0); else if (e.key === '2') useItem(1); else if (e.key === '3') useItem(2); });
  $('itemList').addEventListener('click', function (e) { var b = e.target.closest('[data-itm]'); if (b) useItem(Number(b.getAttribute('data-itm'))); });
  $('newBtn').addEventListener('click', function () { YG.click(); restart(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); if (S.ovAction) S.ovAction(); });

  S.ovAction = function () { S.score = 0; startLevel(0); };
  hud(); draw();
})();
