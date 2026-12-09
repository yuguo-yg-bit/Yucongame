(function () {
  'use strict';
  var ID = 'arrow-escape';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var N = 6, CELL = 64, OX = (W - N * CELL) / 2, OY = (H - N * CELL) / 2 + 6;
  var AR = ['↑', '→', '↓', '←'], DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
  var grid = [], stars = [], px = 0, py = 0, score = 0, level = 1, timer = 90, running = false, raf, last;

  function gen() {
    grid = [];
    for (var y = 0; y < N; y++) { grid[y] = []; for (var x = 0; x < N; x++) grid[y][x] = YG.randInt(4); }
    var cnt = Math.min(3 + level, 8), cells = [];
    for (var y2 = 0; y2 < N; y2++) for (var x2 = 0; x2 < N; x2++) if (!(x2 === 0 && y2 === 0) && !(x2 === N - 1 && y2 === N - 1)) cells.push([x2, y2]);
    YG.shuffle(cells);
    stars = cells.slice(0, cnt).map(function (p) { return { x: p[0], y: p[1] }; });
    px = 0; py = 0;
  }
  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = stars.length; $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    score = 0; level = 1; timer = 90; gen(); running = true;
    $('overlay').classList.add('hidden'); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function tryMove(nx, ny) {
    if (!running) return;
    if (nx < 0 || ny < 0 || nx >= N || ny >= N) { YG.bad(); return; }
    var dx = nx - px, dy = ny - py;
    var need = dx === 1 ? 1 : dx === -1 ? 3 : dy === 1 ? 2 : 0;
    if (grid[py][px] !== need) { YG.bad(); return; }
    px = nx; py = ny;
    for (var i = 0; i < stars.length; i++) if (stars[i].x === px && stars[i].y === py) {
      stars.splice(i, 1); score += 100; YG.good(); break;
    }
    if (stars.length === 0 && px === N - 1 && py === N - 1) {
      score += 500; level++; timer = 90; gen(); YG.good();
    }
    hud();
  }
  function rotate() { if (!running) return; grid[py][px] = (grid[py][px] + 1) % 4; YG.click(); }
  function end(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > YG.best(ID); YG.best(ID, score);
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : msg;
    $('ovText').textContent = '通过 ' + (level - 1) + ' 关，得分 ' + score + '。';
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    timer -= dt; if (timer <= 0) { end('时间到了！'); return; }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var xx = OX + x * CELL, yy = OY + y * CELL;
      c.fillStyle = (x + y) % 2 ? '#12301f' : '#0f2719'; c.fillRect(xx + 1, yy + 1, CELL - 2, CELL - 2);
      if (x === N - 1 && y === N - 1) { c.fillStyle = '#2a2a14'; c.fillRect(xx + 1, yy + 1, CELL - 2, CELL - 2); }
      c.fillStyle = 'rgba(134,239,172,.55)'; c.font = '30px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(AR[grid[y][x]], xx + CELL / 2, yy + CELL / 2);
      for (var i = 0; i < stars.length; i++) if (stars[i].x === x && stars[i].y === y) { c.font = '26px sans-serif'; c.fillText('⭐', xx + CELL / 2, yy + CELL / 2); }
      if (x === N - 1 && y === N - 1) { c.font = '24px sans-serif'; c.fillText('🏁', xx + CELL / 2, yy + CELL / 2); }
      if (x === px && y === py) { c.strokeStyle = '#a3e635'; c.lineWidth = 3; c.strokeRect(xx + 2, yy + 2, CELL - 4, CELL - 4); }
    }
    c.fillStyle = '#86efac'; c.font = '14px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    c.fillText('第 ' + level + ' 关 · 只能沿箭头走 · 点自己所在格 / 空格旋转箭头', 12, 26);
    c.fillStyle = '#f4c95d'; c.fillText('剩余 ' + Math.max(0, Math.ceil(timer)) + 's', 12, 46);
  }
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowup' || k === 'w') { tryMove(px, py - 1); e.preventDefault(); }
    else if (k === 'arrowdown' || k === 's') { tryMove(px, py + 1); e.preventDefault(); }
    else if (k === 'arrowleft' || k === 'a') { tryMove(px - 1, py); e.preventDefault(); }
    else if (k === 'arrowright' || k === 'd') { tryMove(px + 1, py); e.preventDefault(); }
    else if (k === ' ' || k === 'r') { rotate(); e.preventDefault(); }
  });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * (W / r.width), my = (e.clientY - r.top) * (H / r.height);
    var cx = Math.floor((mx - OX) / CELL), cy = Math.floor((my - OY) / CELL);
    if (cx < 0 || cy < 0 || cx >= N || cy >= N) return;
    if (cx === px && cy === py) rotate(); else tryMove(cx, cy);
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  gen(); hud(); draw();
})();
