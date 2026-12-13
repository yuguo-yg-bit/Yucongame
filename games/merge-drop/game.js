(function () {
  'use strict';
  var ID = 'mergedrop_best';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('mergeCanvas'), ctx = cv.getContext('2d');
  var COLS = 5, ROWS = 6, W = 400, H = 500, CW = W / COLS, CH = 70, TOP = 80;

  // ===== 9 张订单 =====
  var ORDERS = [
    { target: 32, moves: 26, hazard: 'none', desc: '目标：合成 32 级结晶' },
    { target: 64, moves: 32, hazard: 'none', desc: '目标：合成 64 级结晶' },
    { target: 64, moves: 34, hazard: 'bomb', desc: '目标：64 · 当心炸弹格' },
    { target: 128, moves: 42, hazard: 'bomb', desc: '目标：128 · 炸弹格变多' },
    { target: 128, moves: 46, hazard: 'ice', desc: '目标：128 · 冰冻格需相邻合并解冻' },
    { target: 256, moves: 56, hazard: 'ice', desc: '目标：256 · 冰封严重' },
    { target: 256, moves: 60, hazard: 'lock', desc: '目标：256 · 锁定格不可落' },
    { target: 512, moves: 72, hazard: 'all', desc: '目标：512 · 全干扰混合' },
    { target: 2048, moves: 120, hazard: 'all', desc: 'BOSS：合成贤者之石 2048', boss: true }
  ];

  // ===== 存档 =====
  var SKEY = 'yuconfin_merge_save';
  var save = { coins: 0, up: { craft: 0, catalyst: 0, bag: 0, preview: 0 }, ach: {} };
  function loadSave() {
    try { var s = JSON.parse(localStorage.getItem(SKEY) || 'null');
      if (s) { save.coins = s.coins || 0; if (s.up) for (var k in save.up) save.up[k] = s.up[k] || 0; if (s.ach) save.ach = s.ach; }
    } catch (e) {}
  }
  function store() { try { localStorage.setItem(SKEY, JSON.stringify(save)); } catch (e) {} }
  var ACH = [
    { k: 'chain5', n: '五连锁', d: '单次触发 5 连锁' },
    { k: 'noproxy', n: '徒手炼金', d: '不用道具完成一单' },
    { k: 'order5', n: '熟练炼金师', d: '完成 5 张订单' },
    { k: 'stone', n: '贤者之石', d: '合成 2048' }
  ];
  function ach(k) {
    if (save.ach[k]) return; save.ach[k] = 1; store();
    var d = ACH.filter(function (a) { return a.k === k; })[0];
    if (d) { banner('🎖 ' + d.n); YG_tone(880, .14, 'sine', .07); setTimeout(function () { YG_tone(1174, .2, 'sine', .07); }, 130); renderAch(); }
  }
  function YG_tone() { try { YG.tone.apply(YG, arguments); } catch (e) {} }

  // ===== 运行时 =====
  var order = 1, grid = [], score = 0, moves = 0, cur = 2, next = 2;
  var over = false, busy = false, state = 'menu', raf = 0, bannerT = 0, last = 0;
  var items = { undo: 0, recast: 0, blast: 0 }, usedItem = false, history = [];

  function hazard() { return ORDERS[order - 1].hazard; }
  function bombRadius() { return Math.max(1, 1 - Math.floor(save.up.catalyst / 2)); }

  function banner(txt) { var el = $('banner'); el.textContent = txt; el.classList.add('show'); bannerT = 1.3; }
  function maxTile() { var mx = 0; grid.forEach(function (r) { r.forEach(function (v) { mx = Math.max(mx, typeof v === 'object' ? (v.v || 0) : (v || 0)); }); }); return mx || 2; }
  function hud() {
    $('score').textContent = score; $('maxTile').textContent = maxTile();
    $('moves').textContent = moves; $('coins').textContent = save.coins;
    $('best').textContent = YG.best(ID) || '--';
    var o = ORDERS[order - 1];
    $('orderTag').textContent = (o.boss ? 'BOSS 订单' : '订单 ' + order) + ' · 合成 ' + o.target;
    $('orderDesc').textContent = o.desc;
    var mt = maxTile();
    var prog = Math.min(100, Math.max(0, Math.log2(mt) / Math.log2(o.target) * 100));
    $('progBar').style.width = prog + '%';
    $('nUndo').textContent = items.undo; $('nRecast').textContent = items.recast; $('nBlast').textContent = items.blast;
  }
  function emptyGrid() {
    var g = Array.from({ length: ROWS }, function () { return Array(COLS).fill(0); });
    return g;
  }
  function draw() {
    ctx.fillStyle = '#08170f'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(163,230,53,.06)'; ctx.fillRect(0, TOP - 8, W, 2);
    for (var c = 0; c < COLS; c++) { ctx.strokeStyle = 'rgba(74,222,128,.08)'; ctx.beginPath(); ctx.moveTo(c * CW, TOP); ctx.lineTo(c * CW, H); ctx.stroke(); }
    ctx.font = '600 13px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#8fae9e';
    ctx.fillText('点击某列落下 · 相同数字相邻合并', W / 2, 26);
    ctx.fillStyle = '#a3e635'; ctx.font = '800 20px sans-serif';
    ctx.fillText('下一个：' + next, W / 2, 56);
    // 悬浮预览
    if (save.up.preview > 0 && !over) {
      ctx.fillStyle = 'rgba(244,201,93,.25)'; ctx.font = '600 11px sans-serif';
      ctx.fillText('预判开启', W - 46, 26);
    }
    for (var r = 0; r < ROWS; r++) for (c = 0; c < COLS; c++) {
      var cell = grid[r][c]; if (!cell) continue;
      var x = c * CW + 6, y = TOP + r * CH + 6;
      // 干扰格
      if (typeof cell === 'object') {
        if (cell.t === 'bomb') {
          ctx.fillStyle = '#7f1d1d'; ctx.beginPath(); ctx.roundRect(x, y, CW - 12, CH - 12, 10); ctx.fill();
          ctx.fillStyle = '#fca5a5'; ctx.font = '800 24px sans-serif'; ctx.textBaseline = 'middle'; ctx.fillText('💣', x + (CW - 12) / 2, y + (CH - 12) / 2);
        } else if (cell.t === 'ice') {
          ctx.fillStyle = '#1e3a5f'; ctx.beginPath(); ctx.roundRect(x, y, CW - 12, CH - 12, 10); ctx.fill();
          ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = '#e0f2fe'; ctx.font = '800 20px sans-serif'; ctx.textBaseline = 'middle'; ctx.fillText('❄' + cell.v, x + (CW - 12) / 2, y + (CH - 12) / 2);
        } else if (cell.t === 'lock') {
          ctx.fillStyle = '#3f3f46'; ctx.beginPath(); ctx.roundRect(x, y, CW - 12, CH - 12, 10); ctx.fill();
          ctx.fillStyle = '#d4d4d8'; ctx.font = '800 22px sans-serif'; ctx.textBaseline = 'middle'; ctx.fillText('🔒', x + (CW - 12) / 2, y + (CH - 12) / 2);
        }
        ctx.textBaseline = 'alphabetic';
        continue;
      }
      var v = cell;
      ctx.fillStyle = color(v); ctx.beginPath(); ctx.roundRect(x, y, CW - 12, CH - 12, 10); ctx.fill();
      ctx.fillStyle = v >= 64 ? '#0b2a19' : '#eafff2'; ctx.font = '800 ' + (v >= 1000 ? 18 : 24) + 'px sans-serif';
      ctx.textBaseline = 'middle'; ctx.fillText(v, x + (CW - 12) / 2, y + (CH - 12) / 2); ctx.textBaseline = 'alphabetic';
    }
  }
  function color(v) {
    var map = { 2: '#1e5f3c', 4: '#2f9d5e', 8: '#49bd73', 16: '#6ed691', 32: '#93e8a9', 64: '#a3e635', 128: '#f4c95d', 256: '#fbbf24', 512: '#f97316', 1024: '#ec4899', 2048: '#a855f7' };
    return map[v] || '#f0abfc';
  }

  function renderUp() {
    var map = { craft: ['cCraft', 4], catalyst: ['cCatalyst', 3], bag: ['cBag', 3], preview: ['cPreview', 2] };
    for (var k in map) $(map[k][0]).textContent = save.up[k] + '/' + map[k][1];
    document.querySelectorAll('.up').forEach(function (b) {
      var k = b.getAttribute('data-up'); var max = map[k][1]; var cost = (save.up[k] + 1) * 20;
      var tag = b.querySelector('b');
      if (save.up[k] >= max) { b.disabled = true; tag.textContent = '已满'; }
      else { b.disabled = save.coins < cost; tag.textContent = cost + ' 金'; }
    });
  }
  function renderAch() {
    var el = $('achList'); el.innerHTML = '';
    ACH.forEach(function (a) { var d = document.createElement('div'); d.className = save.ach[a.k] ? 'got' : ''; d.textContent = (save.ach[a.k] ? '★ ' : '☆ ') + a.n + ' - ' + a.d; el.appendChild(d); });
  }
  function renderItems() { $('nUndo').textContent = items.undo; $('nRecast').textContent = items.recast; $('nBlast').textContent = items.blast; }

  function gravity() {
    for (var c = 0; c < COLS; c++) {
      var write = ROWS - 1;
      for (var r = ROWS - 1; r >= 0; r--) if (grid[r][c]) grid[write--][c] = grid[r][c];
      for (r = write; r >= 0; r--) grid[r][c] = 0;
    }
  }
  function snapshot() { return { grid: grid.map(function (r) { return r.slice(); }), score: score, moves: moves, cur: cur, next: next }; }
  function checkHazards(r, c) {
    // 冰冻格：相邻合并会解冻
    var rr = [[1,0],[-1,0],[0,1],[0,-1]];
    rr.forEach(function (d) {
      var nr = r + d[0], nc = c + d[1];
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) return;
      var cell = grid[nr][nc];
      if (cell && typeof cell === 'object' && cell.t === 'ice') {
        cell.v -= 1;
        if (cell.v <= 0) { grid[nr][nc] = 2; YG_tone(680, .16, 'sine', .06); }
      }
    });
  }
  function triggerBomb(r, c) {
    var rad = bombRadius();
    for (var dr = -rad; dr <= rad; dr++) for (var dc = -rad; dc <= rad; dc++) {
      var nr = r + dr, nc = c + dc;
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
      var cell = grid[nr][nc];
      if (cell && typeof cell === 'object' && cell.t === 'lock') continue; // 锁定格免疫
      grid[nr][nc] = 0;
    }
    banner('💣 炸弹清空周围'); YG_tone(90, .3, 'sawtooth', .09);
  }

  function startOrder(o) {
    order = o; score = o === 1 ? 0 : score; moves = 0; over = false; busy = false; usedItem = false; history = [];
    grid = Array.from({ length: ROWS }, function () { return Array(COLS).fill(0); });
    cur = 2; next = Math.random() < .7 ? 2 : 4;
    items = { undo: save.up.bag > 0 ? 1 : 0, recast: save.up.bag > 1 ? 1 : 0, blast: save.up.bag > 2 ? 1 : 0 };
    // 布置干扰格
    var hz = hazard();
    if (hz === 'bomb' || hz === 'ice' || hz === 'lock' || hz === 'all') {
      var count = hz === 'all' ? 5 : 3;
      for (var i = 0; i < count; i++) {
        var rr = 1 + YG.randInt(2), cc = YG.randInt(COLS);
        var t = hz === 'all' ? ['bomb','ice','lock'][YG.randInt(3)] : hz;
        grid[rr][cc] = { t: t, v: 2 };
      }
    }
    state = 'playing'; $('overlay').classList.add('hidden');
    hud(); renderItems(); draw(); last = performance.now();
  }

  function drop(c) {
    if (over || busy || state !== 'playing') return;
    var r = -1;
    for (var i = ROWS - 1; i >= 0; i--) if (!grid[i][c]) { r = i; break; }
    if (r < 0 || (grid[r][c] && typeof grid[r][c] === 'object' && grid[r][c].t === 'lock')) { YG.tone(150, .15, 'sawtooth', .05); return; }
    history.push(snapshot());
    grid[r][c] = cur; cur = next; next = Math.random() < .7 ? 2 : 4;
    moves++; YG.tone(400, .05, 'triangle', .04);
    resolve(r, c, 0);
  }

  function resolve(r, c, chain) {
    busy = true;
    var merged = false;
    var here = grid[r][c];
    if (here && typeof here === 'number' && r > 0) {
      var above = grid[r - 1][c];
      if (above && typeof above === 'number' && above === here) {
        var nv = here * 2;
        grid[r][c] = nv; grid[r - 1][c] = 0;
        var gain = nv * (1 + save.up.craft * .1) * (1 + chain * .5);
        score += Math.round(gain);
        YG_tone(400 + Math.log2(nv) * 45, .14, 'triangle', .07);
        merged = true; checkHazards(r, c); gravity();
        if (nv >= ORDERS[order - 1].target) { draw(); hud(); orderComplete(); return; }
        draw(); hud();
      }
    }
    // 炸弹触发
    if (here && typeof here === 'object' && here.t === 'bomb') {
      triggerBomb(r, c); gravity(); draw(); hud(); busy = false; checkEnd(); return;
    }
    if (merged) { setTimeout(function () { resolve(Math.min(ROWS - 1, r), c, chain + 1); }, 120); return; }
    if (chain > 4) ach('chain5');
    busy = false; draw(); hud(); checkEnd();
  }

  function checkEnd() {
    // 堆到顶
    if (grid[0].some(function (v) { return v !== 0; })) { fail('堆到顶部了'); return; }
    if (moves >= ORDERS[order - 1].moves) { fail('步数用尽'); return; }
  }
  function orderComplete() {
    state = 'clear'; var o = ORDERS[order - 1];
    var reward = 20 + order * 8 + Math.max(0, o.moves - moves);
    save.coins += reward; if (!usedItem) ach('noproxy'); if (order >= 5) ach('order5');
    if (o.boss) { ach('stone'); YG.best(ID, score); store(); renderUp(); win(); return; }
    YG.best(ID, score); store();
    $('ovTitle').textContent = '订单 ' + order + ' 完成！';
    $('ovText').textContent = '合成 ' + o.target + ' 级结晶 · 剩余 ' + (o.moves - moves) + ' 步 · 获得 ' + reward + ' 金币。';
    $('ovAgain').textContent = '接下一单';
    $('overlay').classList.remove('hidden'); YG.good(); hud(); renderUp();
  }
  function fail(reason) {
    state = 'fail'; save.coins += Math.floor(save.coins * 0); YG.best(ID, score); store();
    $('ovTitle').textContent = '订单失败';
    $('ovText').textContent = reason + ' · 得分 ' + score + ' · 最大块 ' + maxTile() + '。用金币升级后再战。';
    $('ovAgain').textContent = '重试本单';
    $('overlay').classList.remove('hidden'); YG.bad(); renderUp();
  }
  function win() {
    $('ovTitle').textContent = '🏆 贤者之石！';
    $('ovText').textContent = '你合成了传说中的贤者之石，成为首席炼金师！得分 ' + score + '。';
    $('ovAgain').textContent = '再次挑战';
    state = 'win'; $('overlay').classList.remove('hidden');
  }

  function useItem(k) {
    if (state !== 'playing' || busy) return;
    if (items[k] <= 0) return;
    if (k === 'undo') {
      if (!history.length) return;
      var s = history.pop(); grid = s.grid; score = s.score; moves = s.moves; cur = s.cur; next = s.next;
      banner('↩️ 撤销');
    } else if (k === 'recast') {
      cur = YG.randInt(4) === 0 ? 8 : (Math.random() < .5 ? 2 : 4); banner('🔄 重铸');
    } else if (k === 'blast') {
      var c = YG.randInt(COLS);
      for (var r = 0; r < ROWS; r++) grid[r][c] = 0;
      gravity(); banner('💣 清空一列');
    }
    items[k]--; usedItem = true; YG_tone(560, .12, 'triangle', .06); renderItems(); draw(); hud();
  }

  cv.addEventListener('pointerdown', function (e) {
    var rect = cv.getBoundingClientRect();
    var x = (e.clientX - rect.left) / rect.width * W;
    drop(Math.max(0, Math.min(COLS - 1, Math.floor(x / CW))));
  });
  document.addEventListener('keydown', function (e) {
    var n = parseInt(e.key, 10);
    if (n >= 1 && n <= COLS) drop(n - 1);
    var k = e.key.toLowerCase();
    if (k === 'z') useItem('undo'); if (k === 'x') useItem('recast'); if (k === 'c') useItem('blast');
  });
  document.querySelectorAll('.item').forEach(function (b) { b.addEventListener('click', function () { useItem(b.getAttribute('data-item')); }); });
  document.querySelectorAll('.up').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-up'); var max = { craft: 4, catalyst: 3, bag: 3, preview: 2 }[k];
      var cost = (save.up[k] + 1) * 20;
      if (save.up[k] >= max || save.coins < cost) return;
      save.coins -= cost; save.up[k]++; store(); YG.good(); renderUp(); hud();
    });
  });
  $('ovAgain').addEventListener('click', function () {
    if (state === 'clear') startOrder(order + 1);
    else if (state === 'fail') startOrder(order);
    else { score = 0; startOrder(1); }
  });
  $('newBtn').addEventListener('click', function () {
    state = 'menu'; $('ovTitle').textContent = '炼金工坊'; $('ovText').textContent = '完成九张合成订单，化解干扰格，合成贤者之石。'; $('ovAgain').textContent = '接受订单';
    $('overlay').classList.remove('hidden'); hud();
  });

  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (bannerT > 0) { bannerT -= dt; if (bannerT <= 0) $('banner').classList.remove('show'); }
  }
  loadSave(); renderUp(); renderAch(); renderItems();
  grid = emptyGrid(); hud(); draw();
  last = performance.now(); raf = requestAnimationFrame(loop);
})();
