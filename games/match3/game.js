(function () {
  'use strict';
  var ID = 'match3';
  var $ = function (id) { return document.getElementById(id); };
  var N = 8, TYPES = ['🍎', '🍋', '🍇', '🍒', '🥝', '🔵'];
  var CH = ['春醒', '盛夏', '金秋'];

  /* ===== 12 关配置 ===== */
  var LEVELS = [
    { ch: 1, moves: 25, goal: { t: 'collect', c: 0, n: 15 }, ice: 0, vine: 0 },
    { ch: 1, moves: 22, goal: { t: 'collect', c: 1, n: 18 }, ice: 0, vine: 0 },
    { ch: 1, moves: 22, goal: { t: 'collect', c: 2, n: 20 }, ice: 4, vine: 0 },
    { ch: 2, moves: 20, goal: { t: 'ice', n: 6 }, ice: 6, vine: 0 },
    { ch: 2, moves: 20, goal: { t: 'collect', c: 3, n: 22 }, ice: 8, vine: 0 },
    { ch: 2, moves: 18, goal: { t: 'vine', n: 8 }, ice: 0, vine: 8 },
    { ch: 2, moves: 18, goal: { t: 'collect', c: 4, n: 24 }, ice: 4, vine: 6 },
    { ch: 3, moves: 18, goal: { t: 'vine', n: 10 }, ice: 6, vine: 8 },
    { ch: 3, moves: 16, goal: { t: 'ice', n: 10 }, ice: 10, vine: 4 },
    { ch: 3, moves: 16, goal: { t: 'collect', c: 5, n: 26 }, ice: 6, vine: 6 },
    { ch: 3, moves: 16, goal: { t: 'combo', n: 3 }, ice: 6, vine: 6 },
    { ch: 3, moves: 20, goal: { t: 'boss', n: 30 }, ice: 4, vine: 4, boss: true }
  ];
  var DECOR = [
    { i: '🚪', n: '大门', need: 3 }, { i: '🛤️', n: '小径', need: 6 },
    { i: '🌷', n: '花圃', need: 9 }, { i: '🎡', n: '水车', need: 12 },
    { i: '🏚️', n: '谷仓', need: 15 }, { i: '👑', n: '果树王座', need: 18 }
  ];
  var ACHS = [
    { k: 'first', i: '🍎', n: '初次收获' }, { k: 'combo5', i: '⚡', n: '连击 ×5' },
    { k: 'special', i: '🚀', n: '造出火箭' }, { k: 'rainbow', i: '🌈', n: '造出彩虹果' },
    { k: 'boss', i: '👑', n: '唤醒果树王' }, { k: 'allstar', i: '⭐', n: '36 星' },
    { k: 'nohitem', i: '💎', n: '无道具通关' }, { k: 'allclear', i: '🏆', n: '通关 12 关' }
  ];

  /* ===== 状态 ===== */
  var S = {
    lv: 0, board: [], sel: null, moves: 0, score: 0, total: 0, lives: 5,
    coins: 0, stars: 0, ach: {}, busy: false, started: false, over: false,
    goalProgress: 0, combo: 0, bossHp: 0, hammerMode: false, itemsUsed: 0, daily: false
  };
  var K = { coins: 'm3_coins', stars: 'm3_stars', ach: 'm3_ach', lv: 'm3_lv' };
  function load(k, d) { try { var v = localStorage.getItem('yuconfin_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem('yuconfin_' + k, JSON.stringify(v)); } catch (e) {} }
  function cfg() { return LEVELS[S.lv]; }

  function toast(msg) {
    var t = $('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('show'); }, 1300);
  }
  function unlock(k, msg) {
    if (S.ach[k]) return;
    S.ach[k] = true; save(K.ach, S.ach); toast('🏅 ' + msg); YG.good();
  }

  /* ===== 棋盘生成 ===== */
  function newCell(t, ice, vine) { return { t: t, ice: ice || 0, vine: vine || 0, sp: null }; }
  function fill() {
    S.board = [];
    var c = cfg();
    for (var y = 0; y < N; y++) {
      S.board[y] = [];
      for (var x = 0; x < N; x++) S.board[y][x] = newCell(YG.randInt(TYPES.length));
    }
    while (findMatches().length) {
      var m = findMatches();
      m.forEach(function (p) { S.board[p.y][p.x].t = YG.randInt(TYPES.length); });
    }
    var iceCells = YG.shuffle(allCells()).slice(0, c.ice);
    iceCells.forEach(function (p) { S.board[p.y][p.x].ice = 2; });
    var vineCells = YG.shuffle(allCells().filter(function (p) { return S.board[p.y][p.x].ice === 0; })).slice(0, c.vine);
    vineCells.forEach(function (p) { S.board[p.y][p.x].vine = 1; });
    if (c.boss) {
      var m2 = allCells().filter(function (p) { return p.y <= 2; });
      m2.forEach(function (p) { S.board[p.y][p.x].vine = 1; });
    }
  }
  function allCells() {
    var a = [];
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) a.push({ x: x, y: y });
    return a;
  }

  /* ===== 匹配检测（返回 {cells, groups}） ===== */
  function findMatches() {
    var mark = {}, groups = [];
    for (var y = 0; y < N; y++) {
      var run = 1;
      for (var x = 1; x <= N; x++) {
        var same = x < N && S.board[y][x] && S.board[y][x - 1] && S.board[y][x].t >= 0 && S.board[y][x].t === S.board[y][x - 1].t;
        if (same) run++;
        else {
          if (run >= 3) { var g = []; for (var k = 0; k < run; k++) { var p = { x: x - 1 - k, y: y }; mark[p.x + ',' + p.y] = p; g.push(p); } groups.push({ dir: 'h', cells: g }); }
          run = 1;
        }
      }
    }
    for (var x2 = 0; x2 < N; x2++) {
      var run2 = 1;
      for (var y2 = 1; y2 <= N; y2++) {
        var same2 = y2 < N && S.board[y2][x2] && S.board[y2 - 1][x2] && S.board[y2][x2].t >= 0 && S.board[y2][x2].t === S.board[y2 - 1][x2].t;
        if (same2) run2++;
        else {
          if (run2 >= 3) { var g2 = []; for (var k2 = 0; k2 < run2; k2++) { var p2 = { x: x2, y: y2 - 1 - k2 }; mark[p2.x + ',' + p2.y] = p2; g2.push(p2); } groups.push({ dir: 'v', cells: g2 }); }
          run2 = 1;
        }
      }
    }
    return Object.keys(mark).map(function (kk) { return mark[kk]; });
  }
  function specialFromGroups(groups) {
    var out = [];
    groups.forEach(function (g) {
      if (g.cells.length >= 5) out.push({ p: g.cells[Math.floor(g.cells.length / 2)], sp: 'rainbow' });
      else if (g.cells.length === 4) out.push({ p: g.cells[1], sp: g.dir === 'h' ? 'rocketH' : 'rocketV' });
    });
    // L/T 型：同一格在横竖两组中
    if (groups.length >= 2) {
      for (var i = 0; i < groups.length; i++) for (var j = i + 1; j < groups.length; j++) {
        if (groups[i].dir === groups[j].dir) continue;
        for (var a = 0; a < groups[i].cells.length; a++) for (var b = 0; b < groups[j].cells.length; b++) {
          if (groups[i].cells[a].x === groups[j].cells[b].x && groups[i].cells[a].y === groups[j].cells[b].y) {
            out.push({ p: groups[i].cells[a], sp: 'rainbow' });
          }
        }
      }
    }
    return out;
  }

  /* ===== 渲染 ===== */
  function cellClass(cell) {
    var c = 'gem';
    if (cell.ice) c += cell.ice >= 2 ? ' ice ice2' : ' ice';
    if (cell.vine) c += ' vine';
    if (cell.sp) c += ' ' + cell.sp;
    return c;
  }
  function draw() {
    var h = '';
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var cell = S.board[y][x];
      var sel = S.sel && S.sel.x === x && S.sel.y === y ? ' sel' : '';
      var spIcon = cell.sp === 'rainbow' ? '🌈' : '';
      h += '<div class="' + cellClass(cell) + sel + '" data-x="' + x + '" data-y="' + y + '">' + TYPES[cell.t] +
        (spIcon ? '<span class="sp">' + spIcon + '</span>' : '') + '</div>';
    }
    $('m3Board').innerHTML = h;
  }
  function hud() {
    var c = cfg();
    $('lvNum').textContent = S.daily ? '每日' : (S.lv + 1) + '/12';
    $('moves').textContent = S.moves;
    $('score').textContent = S.score;
    $('lives').textContent = S.lives;
    $('best').textContent = YG.best(ID) || '0';
    $('coins').textContent = S.coins;
    $('stars').textContent = S.stars;
    $('lvTag').textContent = S.daily ? '📅 每日果园' : ('第 ' + (S.lv + 1) + ' 关 · ' + CH[c.ch - 1]);
    $('lvTag').className = 'lv-tag' + (c.boss ? ' boss' : '');
    var gt = '', prog = 0, total = 0;
    if (c.goal.t === 'collect') {
      gt = '目标：收集 ' + S.goalProgress + '/' + c.goal.n + ' 个' + TYPES[c.goal.c]; total = c.goal.n; prog = S.goalProgress;
    } else if (c.goal.t === 'ice') {
      gt = '目标：敲碎冰封 ' + S.goalProgress + '/' + c.goal.n; total = c.goal.n; prog = S.goalProgress;
    } else if (c.goal.t === 'vine') {
      gt = '目标：清除藤蔓 ' + S.goalProgress + '/' + c.goal.n; total = c.goal.n; prog = S.goalProgress;
    } else if (c.goal.t === 'combo') {
      gt = '目标：达成 ' + S.goalProgress + '/' + c.goal.n + ' 次连击'; total = c.goal.n; prog = S.goalProgress;
    } else if (c.goal.t === 'boss') {
      gt = '目标：击败果树之王'; total = c.goal.n; prog = c.goal.n - S.bossHp;
      $('bossHp').classList.remove('hidden'); $('bossBar').style.width = Math.max(0, S.bossHp / c.goal.n * 100) + '%';
    } else { $('bossHp').classList.add('hidden'); }
    if (c.goal.t !== 'boss') $('bossHp').classList.add('hidden');
    $('goalText').textContent = gt;
    $('goalBar').style.width = Math.min(100, prog / total * 100) + '%';
    renderDecor(); renderAch(); renderMap();
  }
  function renderDecor() {
    var h = '';
    DECOR.forEach(function (d) { h += '<div class="decor-cell' + (S.stars >= d.need ? ' got' : '') + '" title="' + d.n + '（' + d.need + '星）">' + d.i + '</div>'; });
    $('decor').innerHTML = h;
  }
  function renderAch() {
    var h = ''; ACHS.forEach(function (a) { h += '<div class="ach' + (S.ach[a.k] ? ' got' : '') + '" title="' + a.n + '">' + a.i + '</div>'; });
    $('achGrid').innerHTML = h;
  }
  function renderMap() {
    var h = '';
    for (var i = 0; i < 12; i++) {
      var cls = 'map-cell' + (i < S.lv ? ' done' : i === S.lv ? ' open cur' : '') + (LEVELS[i].boss ? ' boss' : '');
      h += '<div class="' + cls + '" title="第' + (i + 1) + '关">' + (LEVELS[i].boss ? '👑' : (i + 1)) + '</div>';
    }
    $('map').innerHTML = h;
  }

  /* ===== 消除处理 ===== */
  function countIce() { var n = 0; allCells().forEach(function (p) { if (S.board[p.y][p.x].ice) n++; }); return n; }
  function countVine() { var n = 0; allCells().forEach(function (p) { if (S.board[p.y][p.x].vine) n++; }); return n; }
  function applyProgress(type, amount) {
    var c = cfg(), g = c.goal;
    if (g.t === 'collect' && type === g.c) S.goalProgress += amount;
    else if (g.t === 'ice') S.goalProgress = c.ice - countIce();
    else if (g.t === 'vine') S.goalProgress = c.vine + (c.boss ? 6 : 0) - countVine();
    else if (g.t === 'boss') S.bossHp = Math.max(0, S.bossHp - amount);
  }
  function clearCell(p) {
    var cell = S.board[p.y][p.x];
    if (cell.ice > 0) { cell.ice--; return false; } // 冰抵消一次消除
    if (cell.vine) { cell.vine = 0; S.goalProgress++; }
    return true;
  }
  function activateSpecial(p, cell) {
    var type = cell.sp, extra = [];
    if (type === 'rocketH') for (var x = 0; x < N; x++) extra.push({ x: x, y: p.y });
    else if (type === 'rocketV') for (var y = 0; y < N; y++) extra.push({ x: p.x, y: y });
    else if (type === 'bomb') for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) if (p.x + dx >= 0 && p.x + dx < N && p.y + dy >= 0 && p.y + dy < N) extra.push({ x: p.x + dx, y: p.y + dy });
    else if (type === 'rainbow') {
      var color = cell.t;
      allCells().forEach(function (q) { if (S.board[q.y][q.x].t === color) extra.push(q); });
    }
    return extra;
  }
  function cascade(cb) {
    var matches = findMatches();
    if (!matches.length) { S.busy = false; draw(); hud(); checkEnd(); if (cb) cb(); return; }
    S.combo++;
    if (S.combo >= 2) {
      var cp = $('comboPop'); cp.textContent = '连击 ×' + S.combo + '!';
      cp.classList.remove('show'); void cp.offsetWidth; cp.classList.add('show');
      if (S.combo === 5) unlock('combo5', '连击 ×5');
    }
    var groups = [];
    // 用完整 groups 重新检测以生成特殊棋子
    var mark = {};
    matches.forEach(function (p) { mark[p.x + ',' + p.y] = true; });
    var spList = detectSpecialFromBoard(mark);
    var toClear = matches.slice();
    spList.forEach(function (sp) {
      var key = sp.p.x + ',' + sp.p.y;
      var cell = S.board[sp.p.y][sp.p.x];
      // 特殊棋子留在棋盘上：从本轮清除集合移除，并换色避免立即再次匹配
      cell.sp = sp.sp;
      var oldT = cell.t;
      do { cell.t = YG.randInt(TYPES.length); } while (cell.t === oldT);
      delete mark[key];
      toClear = toClear.filter(function (p) { return p.x !== sp.p.x || p.y !== sp.p.y; });
      S.score += 50;
      if (sp.sp === 'rainbow') unlock('rainbow', '造出彩虹果'); else unlock('special', '造出火箭');
    });
    // 已存在的特殊棋子被消除时触发
    var triggered = [];
    toClear.forEach(function (p) {
      var c = S.board[p.y][p.x];
      if (c.sp) {
        var ex = activateSpecial(p, c);
        ex.forEach(function (q) { if (!mark[q.x + ',' + q.y]) { mark[q.x + ',' + q.y] = true; triggered.push(q); } });
      }
    });
    toClear = toClear.concat(triggered);

    var cleared = 0, collected = {}, bossDmg = 0;
    toClear.forEach(function (p) {
      var cell = S.board[p.y][p.x];
      if (cell.t < 0) return;
      if (cell.vine) { cell.vine = 0; S.goalProgress++; }
      if (cell.ice > 0) { cell.ice--; }
      else {
        collected[cell.t] = (collected[cell.t] || 0) + 1;
        if (cfg().boss) bossDmg++;
        cell.t = -1; cell.sp = null; cleared++;
      }
    });
    Object.keys(collected).forEach(function (t) { applyProgress(Number(t), collected[t]); });
    if (cfg().boss && bossDmg) applyProgress('boss', bossDmg);
    S.score += cleared * 10 * S.combo + toClear.length * 2;
    YG.tone(500 + S.combo * 60, .1, 'sine', .055);
    draw();
    setTimeout(function () {
      for (var x = 0; x < N; x++) {
        var w = N - 1;
        for (var y = N - 1; y >= 0; y--) if (S.board[y][x].t >= 0) S.board[w--][x] = S.board[y][x];
        for (; w >= 0; w--) S.board[w][x] = newCell(YG.randInt(TYPES.length));
      }
      hud(); draw();
      setTimeout(function () { cascade(cb); }, 100);
    }, 140);
  }
  function detectSpecialFromBoard(mark) {
    // 简化：从当前匹配集合推导 4/5 连
    var out = [];
    for (var y = 0; y < N; y++) {
      var run = [];
      for (var x = 0; x <= N; x++) {
        if (x < N && mark[x + ',' + y]) run.push({ x: x, y: y });
        else { if (run.length >= 4) out.push({ p: run[1], sp: run.length >= 5 ? 'rainbow' : 'rocketH' }); run = []; }
      }
    }
    for (var x2 = 0; x2 < N; x2++) {
      var run2 = [];
      for (var y2 = 0; y2 <= N; y2++) {
        if (y2 < N && mark[x2 + ',' + y2]) run2.push({ x: x2, y: y2 });
        else { if (run2.length >= 4) out.push({ p: run2[1], sp: run2.length >= 5 ? 'rainbow' : 'rocketV' }); run2 = []; }
      }
    }
    // 生成特殊棋子留在棋盘上（不清除该格）
    out.forEach(function (o) { S.board[o.p.y][o.p.x].sp = o.sp; });
    return out;
  }
  function checkEnd() {
    var c = cfg(), g = c.goal, done = false;
    if (g.t === 'collect' || g.t === 'ice' || g.t === 'vine' || g.t === 'combo') done = S.goalProgress >= g.n;
    else if (g.t === 'boss') done = S.bossHp <= 0;
    if (done) { winLevel(); return; }
    if (S.moves <= 0) loseLevel();
  }

  /* ===== 关卡流转 ===== */
  function setupLevel() {
    var c = cfg();
    S.moves = c.moves; S.score = 0; S.goalProgress = 0; S.combo = 0;
    S.bossHp = c.goal.t === 'boss' ? c.goal.n : 0; S.busy = false; S.sel = null;
    S.over = false; S.hammerMode = false; S.itemsUsed = 0;
    $('overlay').classList.add('hidden'); $('bossHp').classList.add('hidden');
    fill(); draw(); hud();
  }
  function winLevel() {
    S.over = true; S.busy = true;
    var c = cfg(), ratio = S.moves / c.moves;
    var stars = ratio >= .3 ? 3 : ratio >= .15 ? 2 : 1;
    var gain = 30 * stars + S.moves * 3;
    S.coins += gain; S.stars += stars;
    S.total += S.score + stars * 100;
    if (S.itemsUsed === 0) unlock('nohitem', '无道具通关');
    if (c.boss) unlock('boss', '唤醒果树王');
    if (S.stars >= 36) unlock('allstar', '36 星');
    save(K.coins, S.coins); save(K.stars, S.stars);
    var isNew = YG.best(ID, S.total);
    $('ovIcon').textContent = '🌟'; $('ovTitle').textContent = c.boss ? '果树之王苏醒！' : '关卡完成';
    $('ovText').innerHTML = '<b style="color:var(--gold)">' + '★'.repeat(stars) + '☆'.repeat(3 - stars) + '</b> · 本关 ' + S.score + ' 分<br>+' + gain + ' 金币 · 累计 ' + S.stars + ' 星' + (isNew ? '<br>🎉 新纪录！' : '');
    $('ovAgain').textContent = S.lv >= 11 ? '完成果园' : '下一关';
    $('overlay').classList.remove('hidden'); hud(); YG.good();
  }
  function loseLevel() {
    S.over = true; S.busy = true; S.lives--;
    save(K.coins, S.coins);
    var isNew = YG.best(ID, S.total);
    if (S.lives <= 0) {
      $('ovIcon').textContent = '🥀'; $('ovTitle').textContent = '果园失守';
      $('ovText').innerHTML = '生命耗尽。累计 ' + S.total + ' 分 · ' + S.stars + ' 星' + (isNew ? '<br>🎉 新纪录！' : '');
      $('ovAgain').textContent = '重新开始';
    } else {
      $('ovIcon').textContent = '💧'; $('ovTitle').textContent = '步数用尽';
      $('ovText').innerHTML = '目标未完成，剩余生命 ' + S.lives + '。可重试本关，星星与金币已保留。';
      $('ovAgain').textContent = '重试本关';
    }
    $('overlay').classList.remove('hidden'); hud(); YG.bad();
  }
  function nextLevel() {
    if (S.lives <= 0) { reset(); return; }
    S.lv++;
    if (S.lv >= 12) { unlock('allclear', '通关 12 关'); endGame(); return; }
    setupLevel();
  }
  function endGame() {
    S.over = true; S.started = false;
    var isNew = YG.best(ID, S.total);
    $('ovIcon').textContent = '🏆'; $('ovTitle').textContent = '果园焕然一新';
    $('ovText').innerHTML = '12 关全部通关！累计 ' + S.total + ' 分 · ' + S.stars + ' 星 · 金币 ' + S.coins + (isNew ? '<br>🎉 新纪录！' : '');
    $('ovAgain').textContent = '再来一局'; $('overlay').classList.remove('hidden'); hud();
  }

  /* ===== 交互 ===== */
  function clickCell(x, y) {
    if (S.busy || S.over || !S.started) return;
    var cell = S.board[y][x];
    if (S.hammerMode) {
      if (S.coins < 40) { toast('金币不足'); return; }
      S.coins -= 40; S.itemsUsed++; S.hammerMode = false;
      cell.t = -1; cell.ice = 0; cell.vine = 0; cell.sp = null;
      toast('🔨 敲碎一格'); YG.click(); draw(); hud(); S.busy = true;
      setTimeout(function () { cascade(); }, 60); return;
    }
    if (!S.sel) { S.sel = { x: x, y: y }; draw(); YG.click(); return; }
    var dx = Math.abs(S.sel.x - x), dy = Math.abs(S.sel.y - y);
    if (dx + dy !== 1) { S.sel = { x: x, y: y }; draw(); YG.click(); return; }
    var a = S.sel, b = { x: x, y: y }; S.sel = null;
    var tmp = S.board[a.y][a.x]; S.board[a.y][a.x] = S.board[b.y][b.x]; S.board[b.y][b.x] = tmp;
    var spA = tmp.sp, spB = S.board[a.y][a.x].sp;
    var m = findMatches();
    if (!m.length && !(spA && spB)) {
      var t2 = S.board[a.y][a.x]; S.board[a.y][a.x] = S.board[b.y][b.x]; S.board[b.y][b.x] = t2;
      YG.bad(); draw(); return;
    }
    S.moves--; S.busy = true; hud();
    if (spA && spB) {
      // 双特殊组合：清屏大招
      var mark = {};
      allCells().forEach(function (q) { if (S.board[q.y][q.x].t === S.board[b.y][b.x].t || S.board[q.y][q.x].t === S.board[a.y][a.x].t) mark[q.x + ',' + q.y] = true; });
      allCells().forEach(function (q) { mark[q.x + ',' + q.y] = true; });
      S.score += 500; toast('🌈 双特殊组合技！');
    }
    draw();
    setTimeout(function () { cascade(); }, 90);
  }
  function useItem(kind) {
    if (S.busy || S.over || !S.started) return;
    if (kind === 'extra') {
      if (S.coins < 60) { toast('金币不足'); YG.bad(); return; }
      S.coins -= 60; S.moves += 5; S.itemsUsed++;
      toast('➕ 步数 +5'); YG.good(); hud();
    } else if (kind === 'hammer') {
      if (S.coins < 40) { toast('金币不足'); YG.bad(); return; }
      S.hammerMode = true; toast('🔨 点击任意格子敲碎'); YG.click();
    } else if (kind === 'shuffle') {
      if (S.coins < 30) { toast('金币不足'); YG.bad(); return; }
      S.coins -= 30; S.itemsUsed++;
      var ts = []; allCells().forEach(function (p) { ts.push(S.board[p.y][p.x].t); });
      ts = YG.shuffle(ts); var i = 0;
      allCells().forEach(function (p) { S.board[p.y][p.x].t = ts[i++]; });
      while (findMatches().length) { var m = findMatches(); m.forEach(function (p) { S.board[p.y][p.x].t = YG.randInt(TYPES.length); }); }
      toast('🔀 已洗牌'); YG.good(); draw(); hud();
    }
  }

  function reset() {
    S.lv = 0; S.lives = 5; S.total = 0; S.coins = load(K.coins, 0);
    S.stars = load(K.stars, 0); S.ach = load(K.ach, {});
    S.daily = false; S.started = true; S.over = false;
    $('startOverlay').classList.add('hidden'); setupLevel();
  }
  $('startBtn').addEventListener('click', reset);
  $('newBtn').addEventListener('click', reset);
  $('ovAgain').addEventListener('click', function () { if (S.lives <= 0 || S.lv >= 11) reset(); else nextLevel(); });
  $('m3Board').addEventListener('click', function (e) {
    var g = e.target.closest('.gem'); if (g) clickCell(+g.dataset.x, +g.dataset.y);
  });
  document.querySelectorAll('[data-item]').forEach(function (b) {
    b.addEventListener('click', function () { useItem(b.dataset.item); });
  });
  $('dailyBtn').addEventListener('click', function () {
    S.daily = true; S.started = true; S.over = false; S.lives = 5; S.total = 0;
    S.coins = load(K.coins, 0); S.stars = load(K.stars, 0); S.ach = load(K.ach, {});
    $('startOverlay').classList.add('hidden'); setupLevel(); toast('📅 每日果园已载入');
  });

  S.coins = load(K.coins, 0); S.stars = load(K.stars, 0); S.ach = load(K.ach, {});
  fill(); draw(); hud();
})();
