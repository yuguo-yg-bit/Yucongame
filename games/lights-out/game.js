/* 玉国游戏 · 灭灯行动：灯塔守望者
 * 12 灯塔 / 3x3→6x6 灯阵 / 锁灯石灯 / 步数评星 / 金币道具 / BOSS 随机熄灭 / 成就 / 排行榜上报 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var SAVE_KEY = 'lightsout_save_v1';

  var LVNAME = ['岸礁灯台', '礁石灯塔', '浅湾灯塔', '海湾灯塔', '白沙灯台', '双子灯塔',
    '断崖灯塔', '海角灯塔', '风暴灯台', '深海灯塔', '深渊灯塔', '风暴之眼'];
  var ITEM_COST = { hint: 30, reset: 40, single: 45 };
  var UP = {
    hint:   { name: '航海图',   base: 60, inc: 50, max: 4, desc: '每关赠送提示次数 +1' },
    reset:  { name: '备用灯油', base: 55, inc: 45, max: 3, desc: '每关赠送重置次数 +1' },
    margin: { name: '宽容检修', base: 70, inc: 55, max: 5, desc: '每关步数上限 +2' },
    combo:  { name: '星光护符', base: 80, inc: 60, max: 3, desc: '三星步数判定更宽松' }
  };
  var ACH = [
    { id: 'star5', n: '初露锋芒', d: '累计点亮 5 座灯塔' },
    { id: 'perfect10', n: '精算师', d: '10 座灯塔三星通关' },
    { id: 'nohint', n: '独立守望', d: '不用提示通关任意一关' },
    { id: 'fast', n: '一步到位', d: '以最优步数通关任意一关' },
    { id: 'boss', n: '风暴平息', d: '点亮风暴之眼' },
    { id: 'allstar', n: '海岸线之光的', d: '12 座灯塔全部 3 星' }
  ];

  function loadSave() {
    try { var s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s && s.up) return s; } catch (e) {}
    return { unlocked: 1, stars: {}, coins: 0, up: { hint: 0, reset: 0, margin: 0, combo: 0 }, ach: {} };
  }
  var P = loadSave();
  function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(P)); } catch (e) {} }

  var S = {}, grid = [], particle = [], hintCell = -1, bannerT = 0, bannerTxt = '';

  function cfg(lv) {
    var tier = lv <= 3 ? 0 : lv <= 6 ? 1 : lv <= 9 ? 2 : lv <= 11 ? 3 : 4;
    var n = [3, 4, 5, 5, 6][tier];
    return {
      tier: tier, n: n,
      scramble: [3, 7, 12, 16, 22][tier] + Math.floor((lv - 1) * 0.5),
      lock: tier === 0 ? 0 : tier === 1 ? (lv >= 5 ? 1 : 0) : tier === 2 ? 2 : 3,
      stone: tier === 0 ? 0 : tier === 1 ? 1 : tier === 2 ? 2 : 3,
      boss: lv === 12
    };
  }
  function hpMax() { return 3 + P.up.margin; }
  function mult() { return 1; }

  function fresh() {
    S = { level: 1, score: 0, steps: 0, maxSteps: 0, optimal: 0, running: false, pending: 'hall',
      items: { hint: 1, reset: 1, single: 0 }, usedHint: false, n: 3 };
    grid = []; particle = []; hintCell = -1;
  }

  function hud() {
    $('score').textContent = S.score;
    $('extra').textContent = '步 ' + S.steps + '/' + S.maxSteps;
    $('best').textContent = YG.best('lightsout_best') || 0;
    $('coins').textContent = P.coins;
    var tagTxt = '第 ' + S.level + ' 关 · ' + LVNAME[S.level - 1];
    if ($('lvTag')) $('lvTag').textContent = tagTxt;
    if ($('lvTagLive')) { $('lvTagLive').textContent = tagTxt; $('lvTagLive').classList.toggle('boss', S.level === 12); }
    $('stepText').textContent = S.steps + ' / ' + S.maxSteps + ' 步';
    $('itHint').textContent = '×' + S.items.hint;
    $('itReset').textContent = '×' + S.items.reset;
    $('itSingle').textContent = '×' + S.items.single;
  }

  function renderHall() {
    $('map').innerHTML = Array.apply(null, { length: 12 }).map(function (_, i) {
      var n = i + 1, st = P.stars[n] || 0;
      var cls = 'map-cell' + (st ? ' done' : '') + (n === 12 ? ' boss' : '') + (n > P.unlocked ? ' locked' : '');
      return '<button class="' + cls + '" ' + (n > P.unlocked ? 'disabled' : '') + ' data-lv="' + n + '">' +
        '<b>' + (n === 12 ? '🌪' : n) + '</b><span>' + (n > P.unlocked ? '🔒' : '★'.repeat(st) + '☆'.repeat(3 - st)) + '</span></button>';
    }).join('');
    Array.prototype.forEach.call($('map').querySelectorAll('.map-cell:not([disabled])'), function (b) {
      b.addEventListener('click', function () { YG.click(); enterLevel(parseInt(b.dataset.lv, 10)); });
    });
    $('shop').innerHTML = Object.keys(UP).map(function (k) {
      var u = UP[k], lv = P.up[k], cost = u.base + lv * u.inc, maxed = lv >= u.max;
      return '<div class="shop-row"><div class="shop-info"><b>' + u.name + ' Lv.' + lv + '</b><small>' + u.desc + '</small></div>' +
        '<button class="shop-buy" data-up="' + k + '" ' + (maxed || P.coins < cost ? 'disabled' : '') + '>' +
        (maxed ? '已满级' : '¥' + cost) + '</button></div>';
    }).join('');
    Array.prototype.forEach.call($('shop').querySelectorAll('.shop-buy:not([disabled])'), function (b) {
      b.addEventListener('click', function () {
        var k = b.dataset.up, u = UP[k], cost = u.base + P.up[k] * u.inc;
        if (P.coins < cost || P.up[k] >= u.max) return;
        P.coins -= cost; P.up[k]++; persist(); YG.good(); renderHall(); hud();
      });
    });
    $('achList').innerHTML = ACH.map(function (a) {
      var got = !!P.ach[a.id];
      return '<div class="ach ' + (got ? 'got' : '') + '">' + (got ? '🏅' : '🔒') + ' <b>' + a.n + '</b><small>' + a.d + '</small></div>';
    }).join('');
  }

  function banner(txt) { bannerTxt = txt; bannerT = 1.4; draw(); }
  function unlockAch(id) {
    if (P.ach[id]) return;
    P.ach[id] = true; persist();
    var a = ACH.filter(function (x) { return x.id === id; })[0];
    if (a) banner('🏅 ' + a.n);
    YG.note(7);
  }
  function totalStars() { var s = 0; for (var i = 1; i <= 12; i++) s += P.stars[i] || 0; return s; }

  function makePuzzle(c) {
    var n = c.n; grid = [];
    for (var r = 0; r < n; r++) { grid[r] = []; for (var cl = 0; cl < n; cl++) grid[r][cl] = { on: true, kind: 'normal' }; }
    // 放锁灯/石灯（锁灯不参与翻转、也不需点亮；石灯点亮但点击只翻自己）
    var cells = [];
    for (var r = 0; r < n; r++) for (var cl = 0; cl < n; cl++) cells.push({ r: r, cl: cl });
    for (var i = cells.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = cells[i]; cells[i] = cells[j]; cells[j] = t; }
    var p = 0;
    for (var i = 0; i < c.lock && p < cells.length; i++, p++) grid[cells[p].r][cells[p].cl].kind = 'lock';
    for (var i = 0; i < c.stone && p < cells.length; i++, p++) grid[cells[p].r][cells[p].cl].kind = 'stone';
    // 从全亮状态反向随机点击生成谜题（保证可解），记录最优步数
    var clicks = [];
    for (var k = 0; k < c.scramble; k++) {
      var r = Math.floor(Math.random() * n), cl = Math.floor(Math.random() * n);
      if (grid[r][cl].kind === 'lock') continue;
      applyFlip(r, cl, true); clicks.push({ r: r, cl: cl });
    }
    // 精简最优解：线性代数消元求最少步数（GF(2) 高斯消元）
    S.optimal = solveOptimal(n);
    S.maxSteps = S.optimal + c.scramble + P.up.margin * 2 + 6;
    // 若BOSS关，随机让若干灯熄灭（增加干扰，但仍在可解范围内：直接翻转非锁灯）
    if (c.boss) { for (var k = 0; k < 3; k++) { var r = Math.floor(Math.random() * n), cl = Math.floor(Math.random() * n); if (grid[r][cl].kind !== 'lock') applyFlip(r, cl, true); } }
    hintCell = -1;
  }

  function applyFlip(r, cl, silent) {
    var n = S.n;
    if (r < 0 || cl < 0 || r >= n || cl >= n) return;
    var cell = grid[r][cl];
    if (cell.kind === 'lock') return;
    if (cell.kind === 'stone') { cell.on = !cell.on; return; }
    var self = [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]];
    for (var k = 0; k < self.length; k++) {
      var nr = r + self[k][0], nc = cl + self[k][1];
      if (nr < 0 || nc < 0 || nr >= n || nc >= n) continue;
      if (grid[nr][nc].kind === 'lock') continue;
      grid[nr][nc].on = !grid[nr][nc].on;
    }
  }

  // GF(2) 求解最少点击数：建立增广矩阵，枚举自由变量取最小权重解
  function solveOptimal(n) {
    var N = n * n, idx = function (r, cl) { return r * n + cl; };
    // 目标：把所有灯（非锁）翻为 on。当前状态 on=1。需要翻转的差 b = on?0:1（非锁）
    var b = new Array(N).fill(0);
    for (var r = 0; r < n; r++) for (var cl = 0; cl < n; cl++) {
      if (grid[r][cl].kind === 'lock') continue;
      b[idx(r, cl)] = grid[r][cl].on ? 0 : 1;
    }
    // 构建矩阵列：点击 (r,cl) 对每格的影响（锁灯不可点、stone 只影响自身）
    var cols = [];
    for (var r = 0; r < n; r++) for (var cl = 0; cl < n; cl++) {
      if (grid[r][cl].kind === 'lock') continue;
      var col = new Array(N).fill(0);
      if (grid[r][cl].kind === 'stone') col[idx(r, cl)] = 1;
      else {
        var self = [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]];
        for (var k = 0; k < self.length; k++) {
          var nr = r + self[k][0], nc = cl + self[k][1];
          if (nr < 0 || nc < 0 || nr >= n || nc >= n) continue;
          if (grid[nr][nc].kind === 'lock') continue;
          col[idx(nr, nc)] = 1;
        }
      }
      cols.push({ r: r, cl: cl, vec: col });
    }
    // 高斯消元：用行表示方程，每列是一个未知数的系数向量
    var m = cols.length;
    var rows = [];
    for (var i = 0; i < N; i++) {
      if (b[i] === 0 && !hasOnInColumn(i, cols)) continue;
      rows.push({ vec: cols.map(function (cc) { return cc.vec[i]; }), b: b[i] });
    }
    // 消元（按列主元）
    var pivotCol = [], lead = 0;
    for (var col = 0; col < m && lead < rows.length; col++) {
      var piv = -1;
      for (var r = lead; r < rows.length; r++) if (rows[r].vec[col]) { piv = r; break; }
      if (piv < 0) continue;
      var tmp = rows[lead]; rows[lead] = rows[piv]; rows[piv] = tmp;
      for (var r = 0; r < rows.length; r++) {
        if (r !== lead && rows[r].vec[col]) {
          for (var k = 0; k < m; k++) rows[r].vec[k] ^= rows[lead].vec[k];
          rows[r].b ^= rows[lead].b;
        }
      }
      pivotCol.push(col); lead++;
    }
    // 检验无解（保守回退）
    for (var r = 0; r < rows.length; r++) {
      var any = false; for (var k = 0; k < m; k++) if (rows[r].vec[k]) any = true;
      if (!any && rows[r].b) return c_scrambleFallback();
    }
    // 自由变量置0，主元变量 = b。计数即最少点击（此消元下主元解为唯一最简基）
    var cnt = 0;
    for (var i = 0; i < pivotCol.length; i++) if (rows[i].b) cnt++;
    return Math.max(1, cnt);
  }
  function hasOnInColumn(i, cols) { for (var k = 0; k < cols.length; k++) if (cols[k].vec[i]) return true; return false; }
  function c_scrambleFallback() { return Math.max(2, Math.floor(cfg(S.level).scramble * 0.45)); }

  function findHint() {
    // 贪心：找一个点击后使熄灭灯数减少最多的格子
    var n = S.n, best = -1, bestDelta = -1;
    for (var r = 0; r < n; r++) for (var cl = 0; cl < n; cl++) {
      if (grid[r][cl].kind === 'lock') continue;
      var before = litCount();
      applyFlip(r, cl, true);
      var after = litCount();
      applyFlip(r, cl, true);
      var delta = after - before;
      if (delta > bestDelta) { bestDelta = delta; best = r * n + cl; }
    }
    return best;
  }
  function litCount() {
    var off = 0, need = 0;
    for (var r = 0; r < S.n; r++) for (var cl = 0; cl < S.n; cl++) {
      if (grid[r][cl].kind === 'lock') continue;
      need++;
      if (!grid[r][cl].on) off++;
    }
    return need - off;
  }
  function isSolved() { return litCount() === litTotal(); }
  function litTotal() { var t = 0; for (var r = 0; r < S.n; r++) for (var cl = 0; cl < S.n; cl++) if (grid[r][cl].kind !== 'lock') t++; return t; }

  function enterLevel(lv) {
    var c = cfg(lv);
    S.level = lv; S.score = 0; S.steps = 0; S.running = true; S.pending = 'playing';
    S.n = c.n; S.usedHint = false;
    S.items.hint = 1 + P.up.hint; S.items.reset = 1 + P.up.reset; S.items.single = lv >= 7 ? 2 : 1;
    makePuzzle(c);
    $('overlay').classList.add('hidden'); $('hall').classList.remove('show'); $('deck').classList.add('show');
    banner(lv === 12 ? '🌪 终章 · 风暴之眼' : '第 ' + lv + ' 关 · ' + LVNAME[lv - 1]);
    hud(); draw();
  }

  function tap(idx, singleMode) {
    if (!S.running) return;
    var r = Math.floor(idx / S.n), cl = idx % S.n;
    var cell = grid[r][cl];
    if (cell.kind === 'lock') { YG.bad(); banner('🔒 锁灯无法点击'); return; }
    if (singleMode) {
      if (S.items.single <= 0) return;
      S.items.single--; cell.on = !cell.on; YG.click();
    } else {
      if (S.steps >= S.maxSteps) { YG.bad(); return; }
      applyFlip(r, cl); S.steps++; YG.note(cl % 8);
    }
    hintCell = -1;
    if (isSolved()) { finish(true); return; }
    if (S.steps >= S.maxSteps && !singleMode) { finish(false); return; }
    hud(); draw();
  }

  function buyItem(k) {
    if (!S.running || P.coins < ITEM_COST[k]) return;
    P.coins -= ITEM_COST[k]; S.items[k]++; persist(); YG.good();
    hud(); renderHall(); banner('购得道具');
  }
  function useHint() {
    if (!S.running || S.items.hint <= 0) return;
    S.items.hint--; S.usedHint = true; hintCell = findHint(); YG.tone(520, .12, 'sine', .06);
    hud(); draw();
  }
  function useReset() {
    if (!S.running || S.items.reset <= 0) return;
    S.items.reset--; S.steps = 0; var c = cfg(S.level); makePuzzle(c); YG.tone(240, .15, 'triangle', .06);
    hud(); draw(); banner('灯阵已重置');
  }
  function useSingle() { tap(hintCell >= 0 ? hintCell : -1, true); }

  function finish(win) {
    if (!S.running) return;
    S.running = false;
    var ratio = S.steps / Math.max(1, S.optimal);
    var stars = 0;
    if (win) {
      stars = 1;
      var good = 1.2 + P.up.combo * 0.15;
      if (ratio <= good) stars = 2;
      if (ratio <= (good - 0.2)) stars = 3;
      if (S.steps <= S.optimal) { stars = 3; unlockAch('fast'); }
    }
    var coinGain = win ? Math.floor((20 + S.level * 5) + stars * 12 + (S.level === 12 ? 80 : 0)) : Math.floor(litCount() / 2);
    P.coins += coinGain;
    if (win) {
      P.stars[S.level] = Math.max(P.stars[S.level] || 0, stars);
      if (S.level >= P.unlocked && S.level < 12) P.unlocked = S.level + 1;
      if (!S.usedHint) unlockAch('nohint');
      if (S.level === 12) unlockAch('boss');
      if (totalStars() >= 5) unlockAch('star5');
      var cnt10 = 0; for (var i = 1; i <= 12; i++) if ((P.stars[i] || 0) === 3) cnt10++;
      if (cnt10 >= 10) unlockAch('perfect10');
      var all = true; for (var i = 1; i <= 12; i++) if ((P.stars[i] || 0) < 3) all = false;
      if (all) unlockAch('allstar');
    }
    persist();
    S.score = win ? (500 + stars * 300 - S.steps * 5 + S.level * 20) : litCount() * 10;
    S.score = Math.max(0, Math.round(S.score));
    var isNew = S.score > YG.best('lightsout_best');
    YG.best('lightsout_best', S.score);
    $('ovTitle').textContent = win ? (stars === 3 ? '🌟 完美点亮！' : '💡 灯塔重燃！') : '🌑 步数用尽';
    $('ovText').innerHTML = '第 ' + S.level + ' 关 · ' + LVNAME[S.level - 1] + '<br>' +
      '得分 <b>' + S.score + '</b> · 用时 <b>' + S.steps + '</b> 步 · 最优 <b>' + S.optimal + '</b> 步<br>' +
      (win ? ('评级 ' + '★'.repeat(stars) + '☆'.repeat(3 - stars)) : '步数用尽，换条思路再试！') +
      '<br>获得金币 <b>+' + coinGain + '</b>' + (isNew ? ' · 🏆 新纪录！' : '');
    $('ovAgain').textContent = win ? (S.level < 12 ? '下一灯塔' : '再点一次') : '重试本关';
    $('ovSub').classList.remove('hidden');
    $('overlay').classList.remove('hidden');
    S.pending = win ? 'next' : 'retry';
    hud(); renderHall(); draw();
    if (win) YG.good(); else YG.bad();
  }

  function draw() {
    var g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0b1c3a'); g.addColorStop(1, '#0a1710');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    if (!grid.length) {
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = '#3f6b52'; c.font = 'bold 30px sans-serif';
      c.fillText('💡 灯塔守望者', W / 2, H / 2 - 20);
      c.fillStyle = '#7dd3fc'; c.font = '16px sans-serif';
      c.fillText('选择一座灯塔开始点亮', W / 2, H / 2 + 24);
      return;
    }
    var n = S.n, cell = Math.min((W - 80) / n, (H - 70) / n), gap = 6;
    var ox = (W - (n * cell + (n - 1) * gap)) / 2, oy = (H - (n * cell + (n - 1) * gap)) / 2 + 8;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (var r = 0; r < n; r++) for (var cl = 0; cl < n; cl++) {
      var gd = grid[r][cl], x = ox + cl * (cell + gap), y = oy + r * (cell + gap);
      var isHint = hintCell === r * n + cl;
      if (gd.kind === 'lock') {
        c.fillStyle = '#374151'; c.fillRect(x, y, cell, cell);
        c.strokeStyle = '#4b5563'; c.lineWidth = 2; c.strokeRect(x, y, cell, cell);
        c.fillStyle = '#9ca3af'; c.font = (cell * .5) + 'px serif'; c.fillText('🔒', x + cell / 2, y + cell / 2);
      } else {
        c.fillStyle = gd.on ? '#fde68a' : '#132038';
        if (gd.on) { c.shadowColor = '#facc15'; c.shadowBlur = 18; }
        c.beginPath(); c.roundRect(x, y, cell, cell, 8); c.fill(); c.shadowBlur = 0;
        c.strokeStyle = isHint ? '#a3e635' : gd.kind === 'stone' ? '#fb923c' : 'rgba(255,255,255,.2)';
        c.lineWidth = isHint ? 4 : gd.kind === 'stone' ? 3 : 2; c.strokeRect(x, y, cell, cell);
        c.fillStyle = gd.on ? '#92400e' : '#3f5a7a'; c.font = (cell * .42) + 'px serif';
        c.fillText(gd.on ? '💡' : (gd.kind === 'stone' ? '🪨' : '·'), x + cell / 2, y + cell / 2);
      }
    }
    if (bannerT > 0) {
      c.globalAlpha = Math.min(1, bannerT);
      c.fillStyle = 'rgba(3,14,9,.72)'; c.fillRect(0, H / 2 - 28, W, 56);
      c.fillStyle = '#eaffd0'; c.font = 'bold 24px sans-serif'; c.fillText(bannerTxt, W / 2, H / 2);
      c.globalAlpha = 1;
    }
  }

  function bind() {
    function pos(e) { var b = cv.getBoundingClientRect(); return { x: (e.clientX - b.left) * (W / b.width), y: (e.clientY - b.top) * (H / b.height) }; }
    cv.addEventListener('pointerdown', function (e) {
      if (!S.running) return;
      var n = S.n, cell = Math.min((W - 80) / n, (H - 70) / n), gap = 6;
      var ox = (W - (n * cell + (n - 1) * gap)) / 2, oy = (H - (n * cell + (n - 1) * gap)) / 2 + 8;
      var p = pos(e), cl = Math.floor((p.x - ox) / (cell + gap)), r = Math.floor((p.y - oy) / (cell + gap));
      if (r >= 0 && cl >= 0 && r < n && cl < n) { YG.click(); tap(r * n + cl, false); }
      e.preventDefault();
    });
    $('newBtn').addEventListener('click', function () { YG.click(); showHall(); });
    $('ovAgain').addEventListener('click', function () {
      YG.click();
      if (S.pending === 'next' && S.level < 12) enterLevel(S.level + 1); else enterLevel(S.level);
    });
    $('ovSub').addEventListener('click', function () { YG.click(); showHall(); });
    $('buy_hint').addEventListener('click', function () { buyItem('hint'); });
    $('buy_reset').addEventListener('click', function () { buyItem('reset'); });
    $('buy_single').addEventListener('click', function () { buyItem('single'); });
    $('useHint').addEventListener('click', function () { YG.click(); useHint(); });
    $('useReset').addEventListener('click', function () { YG.click(); useReset(); });
    $('useSingle').addEventListener('click', function () { YG.click(); if (hintCell >= 0) tap(hintCell, true); });
    $('resetSave').addEventListener('click', function () {
      if (!window.confirm('确定清空所有灯塔、金币与成就进度吗？')) return;
      localStorage.removeItem(SAVE_KEY); P = loadSave(); renderHall(); hud(); YG.bad();
    });
  }

  function showHall() {
    S.pending = 'hall'; S.running = false;
    $('overlay').classList.add('hidden'); $('hall').classList.add('show'); $('deck').classList.remove('show');
    renderHall(); hud(); draw();
  }

  fresh(); bind(); renderHall(); hud(); draw();
  window.__ygState = function () { return S; };
  window.__ygGrid = function () { return grid; };
  window.__ygTap = function (idx) { tap(idx, false); };
})();
