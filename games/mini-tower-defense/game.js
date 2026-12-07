/* 迷你塔防 · 布置炮塔阻挡沿路推进的敌人 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var KEY = 'mini-tower-defense';
  var COLS = 10, ROWS = 12, CELL = 46, OX = (W - COLS * CELL) / 2, OY = 36;
  var PATH = [];
  (function () {
    for (var c = 0; c < COLS; c++) PATH.push({ c: c, r: 1 });
    for (var r = 2; r <= 8; r++) PATH.push({ c: COLS - 1, r: r });
    for (var c2 = COLS - 2; c2 >= 1; c2--) PATH.push({ c: c2, r: 8 });
    for (var r2 = 9; r2 <= ROWS - 2; r2++) PATH.push({ c: 1, r: r2 });
  })();
  var pathSet = {}; PATH.forEach(function (p, i) { pathSet[p.r + ',' + p.c] = i; });
  var towers = [], enemies = [], bullets = [], wave = 1, coins = 260, lives = 10, score = 0;
  var running = false, raf = 0, last = 0, spawnQueue = 0, spawnT = 0, sel = 0, msg = '';

  var TOWERS = [
    { name: '箭塔', icon: '🏹', cost: 80, range: 100, rate: 700, dmg: 12, color: '#a3e635' },
    { name: '炮塔', icon: '💣', cost: 140, range: 120, rate: 1100, dmg: 28, color: '#f4c95d' },
    { name: '冰塔', icon: '❄️', cost: 120, range: 95, rate: 600, dmg: 7, slow: true, color: '#7dd3fc' }
  ];

  function hud() { $('score').textContent = score; $('extra').textContent = wave; $('best').textContent = YG.best(KEY) || '--'; }
  function start() {
    towers = []; enemies = []; bullets = []; wave = 1; coins = 260; lives = 10; score = 0; sel = 0;
    spawnQueue = 0; spawnT = 0; running = true; msg = '点击空地放置炮塔';
    $('overlay').classList.add('hidden'); $('ctrl').classList.remove('hidden');
    $('hint').textContent = '选炮塔 → 点空地放置 · 敌人沿绿色路径前进'; hud(); scheduleWave();
  }
  function scheduleWave() { spawnQueue = 6 + wave * 3; spawnT = 400; msg = '第 ' + wave + ' 波来袭！'; }
  function end(win) {
    running = false;
    if (win) score += 1200;
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = win ? '守住了！' : '防线崩溃';
    $('ovText').textContent = '得分 ' + score + ' · 通过 ' + (wave - 1) + ' 波' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
    win ? YG.good() : YG.bad();
  }
  function place(r, c) {
    if (!running) return;
    if (pathSet[r + ',' + c] !== undefined) { msg = '这里是小路，不能建塔'; YG.bad(); return; }
    if (towers.some(function (t) { return t.r === r && t.c === c; })) { msg = '这里已有炮塔'; return; }
    var T = TOWERS[sel];
    if (coins < T.cost) { msg = '资金不足，需要 ¥' + T.cost; YG.bad(); return; }
    coins -= T.cost; towers.push({ r: r, c: c, t: sel, cd: 0, angle: 0 });
    msg = '建好 ' + T.name; YG.good(); hud();
  }
  function update(dt) {
    if (spawnQueue > 0) {
      spawnT -= dt * 1000;
      if (spawnT <= 0) {
        spawnT = Math.max(260, 620 - wave * 22);
        enemies.push({ i: 0, hp: 40 + wave * 12, max: 40 + wave * 12, speed: 38 + wave * 3, slow: 0 });
        spawnQueue--;
      }
    } else if (!enemies.length) {
      wave++; score += 200 + wave * 30; coins += 100; YG.good(); hud();
      if (wave > 6) { end(true); return; }
      scheduleWave();
    }
    for (var i = enemies.length - 1; i >= 0; i--) {
      var e = enemies[i];
      var sp = e.speed * (e.slow > 0 ? .5 : 1);
      if (e.slow > 0) e.slow -= dt;
      e.i += sp * dt / CELL;
      if (e.i >= PATH.length - 1) {
        enemies.splice(i, 1); lives--; score = Math.max(0, score - 50); YG.bad(); hud();
        if (lives <= 0) { end(false); return; }
        continue;
      }
    }
    towers.forEach(function (t) {
      var T = TOWERS[t.t]; t.cd -= dt * 1000;
      var tx = OX + t.c * CELL + CELL / 2, ty = OY + t.r * CELL + CELL / 2;
      var best = null, bd = T.range;
      enemies.forEach(function (e) {
        var seg = PATH[Math.floor(e.i)], frac = e.i - Math.floor(e.i);
        var nxt = PATH[Math.min(PATH.length - 1, Math.floor(e.i) + 1)];
        var ex = OX + (seg.c + (nxt.c - seg.c) * frac) * CELL + CELL / 2;
        var ey = OY + (seg.r + (nxt.r - seg.r) * frac) * CELL + CELL / 2;
        var d = Math.hypot(ex - tx, ey - ty);
        if (d < bd) { bd = d; best = { e: e, x: ex, y: ey }; }
      });
      if (best && t.cd <= 0) {
        t.cd = T.rate; t.angle = Math.atan2(best.y - ty, best.x - tx);
        bullets.push({ x: tx, y: ty, target: best.e, dmg: T.dmg, slow: !!T.slow, color: T.color });
      }
    });
    for (var b = bullets.length - 1; b >= 0; b--) {
      var bu = bullets[b], idx = enemies.indexOf(bu.target);
      if (idx < 0) { bullets.splice(b, 1); continue; }
      var e2 = bu.target, seg = PATH[Math.floor(e2.i)], frac = e2.i - Math.floor(e2.i);
      var nxt = PATH[Math.min(PATH.length - 1, Math.floor(e2.i) + 1)];
      var ex = OX + (seg.c + (nxt.c - seg.c) * frac) * CELL + CELL / 2;
      var ey = OY + (seg.r + (nxt.r - seg.r) * frac) * CELL + CELL / 2;
      var d = Math.hypot(ex - bu.x, ey - bu.y);
      if (d < 10) {
        e2.hp -= bu.dmg; if (bu.slow) e2.slow = 2;
        bullets.splice(b, 1);
        if (e2.hp <= 0) { enemies.splice(enemies.indexOf(e2), 1); score += 12; coins += 5; hud(); }
      } else { bu.x += (ex - bu.x) / d * 320 * dt; bu.y += (ey - bu.y) / d * 320 * dt; }
    }
  }
  function draw() {
    ctx.fillStyle = '#07120d'; ctx.fillRect(0, 0, W, H);
    for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) {
      var x = OX + c * CELL, y = OY + r * CELL;
      var onPath = pathSet[r + ',' + c] !== undefined;
      ctx.fillStyle = onPath ? '#1c5a38' : 'rgba(34,197,94,.045)';
      ctx.fillRect(x + 1, y + 1, CELL - 2, CELL - 2);
      ctx.strokeStyle = 'rgba(74,222,128,.12)'; ctx.strokeRect(x + 1.5, y + 1.5, CELL - 3, CELL - 3);
    }
    towers.forEach(function (t) {
      var tx = OX + t.c * CELL + CELL / 2, ty = OY + t.r * CELL + CELL / 2;
      ctx.fillStyle = 'rgba(163,230,53,.12)'; ctx.beginPath(); ctx.arc(tx, ty, CELL / 2 - 3, 0, 7); ctx.fill();
      ctx.font = '24px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(TOWERS[t.t].icon, tx, ty);
    });
    enemies.forEach(function (e) {
      var seg = PATH[Math.floor(e.i)], frac = e.i - Math.floor(e.i), nxt = PATH[Math.min(PATH.length - 1, Math.floor(e.i) + 1)];
      var ex = OX + (seg.c + (nxt.c - seg.c) * frac) * CELL + CELL / 2;
      var ey = OY + (seg.r + (nxt.r - seg.r) * frac) * CELL + CELL / 2;
      ctx.fillStyle = e.slow > 0 ? '#7dd3fc' : '#f87171'; ctx.beginPath(); ctx.arc(ex, ey, 11, 0, 7); ctx.fill();
      ctx.fillStyle = '#04150d'; ctx.fillRect(ex - 11, ey - 14, 22, 3);
      ctx.fillStyle = '#a3e635'; ctx.fillRect(ex - 11, ey - 14, 22 * Math.max(0, e.hp / e.max), 3);
    });
    bullets.forEach(function (b) { ctx.fillStyle = b.color; ctx.beginPath(); ctx.arc(b.x, b.y, 3, 0, 7); ctx.fill(); });
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (var k = 0; k < TOWERS.length; k++) {
      var bx = W / 2 - 150 + k * 104, by = H - 34;
      var T = TOWERS[k];
      ctx.fillStyle = k === sel ? 'rgba(163,230,53,.24)' : 'rgba(255,255,255,.05)';
      ctx.fillRect(bx, by, 96, 28);
      ctx.strokeStyle = k === sel ? '#a3e635' : 'rgba(74,222,128,.25)'; ctx.strokeRect(bx + .5, by + .5, 95, 27);
      ctx.fillStyle = '#e9f7ef'; ctx.font = '12px sans-serif';
      ctx.fillText(T.icon + ' ' + T.name + ' ¥' + T.cost, bx + 48, by + 14);
    }
    ctx.fillStyle = '#fde047'; ctx.font = '13px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('¥' + coins + '  ♥' + lives + '  ' + msg, 10, 18);
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (running) update(dt); draw();
  }
  function tap(e) {
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    if (y >= H - 34) {
      for (var k = 0; k < TOWERS.length; k++) {
        var bx = W / 2 - 150 + k * 104;
        if (x >= bx && x <= bx + 96) { sel = k; YG.click(); return; }
      }
      return;
    }
    var c = Math.floor((x - OX) / CELL), rr = Math.floor((y - OY) / CELL);
    if (c >= 0 && c < COLS && rr >= 0 && rr < ROWS) place(rr, c);
  }
  cv.addEventListener('pointerdown', tap);
  document.addEventListener('keydown', function (e) {
    if (['1', '2', '3'].indexOf(e.key) >= 0) { sel = Number(e.key) - 1; YG.click(); }
    if (e.key === 'r' || e.key === 'R') start();
  });
  $('newBtn').addEventListener('click', start); $('ovAgain').addEventListener('click', start);
  hud(); draw(); last = performance.now(); raf = requestAnimationFrame(loop);
})();
