(function () {
  'use strict';
  var ID = 'pixel-painter';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var COLS = 10, ROWS = 7, CELL = 52, OX = (W - COLS * CELL) / 2, OY = 34;
  var COLORS = ['#22c55e', '#a3e635', '#f4c95d', '#7dd3fc', '#f472b6', '#c4b5fd'];
  var PATTERNS = [
    ['0011111100', '0112222110', '0123333210', '1234444321', '1234545321', '0123333210', '0112222110'],
    ['0001001000', '0011101110', '0111111110', '1111111111', '0111111110', '0011101110', '0001001000'],
    ['0000550000', '0005555000', '0055555500', '0555555550', '0055555500', '0005555000', '0000550000'],
    ['1100000011', '0110000110', '0011001100', '0001111000', '0001111000', '0011001100', '0110000110']
  ];
  var target,grid2, cur = 0, score = 0, running = false, raf, last, timer = 120, done = 0;

  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = done + '/' + (COLS * ROWS); $('best').textContent = YG.best(ID) || '--'; }
  function gen() {
    target = PATTERNS[YG.randInt(PATTERNS.length)];
    grid2 = [];
    for (var y = 0; y < ROWS; y++) { grid2[y] = []; for (var x = 0; x < COLS; x++) grid2[y][x] = -1; }
    done = 0;
  }
  function start() {
    score = 0; cur = 0; timer = 120; gen(); running = true;
    $('overlay').classList.add('hidden'); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function paint(x, y) {
    if (!running || y < 0 || y >= ROWS || x < 0 || x >= COLS) return;
    var want = Number(target[y][x]);
    if (grid2[y][x] === want) return;
    if (grid2[y][x] === -1) done++;
    grid2[y][x] = cur;
    if (cur === want) { score += 12; YG.good(); if (done === COLS * ROWS) { score += 300; gen(); } }
    else { score = Math.max(0, score - 4); YG.bad(); }
    hud();
  }
  function end(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > YG.best(ID); YG.best(ID, score);
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : msg;
    $('ovText').textContent = '得分 ' + score + '。';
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
    c.fillStyle = '#86efac'; c.font = '14px sans-serif'; c.textAlign = 'left';
    c.fillText('照着目标涂色 · 当前颜色：', 12, 22);
    for (var k = 0; k < COLORS.length; k++) {
      var px = 220 + k * 42;
      c.fillStyle = COLORS[k]; c.fillRect(px, 8, 30, 22);
      if (k === cur) { c.strokeStyle = '#fff'; c.lineWidth = 2; c.strokeRect(px - 2, 6, 34, 26); }
    }
    for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) {
      var xx = OX + x * CELL, yy = OY + y * CELL, v = grid2[y][x];
      c.fillStyle = v >= 0 ? COLORS[v] : '#10291a'; c.fillRect(xx + 1, yy + 1, CELL - 2, CELL - 2);
      if (v < 0) {
        c.fillStyle = COLORS[Number(target[y][x])]; c.globalAlpha = .34; c.fillRect(xx + 8, yy + 8, CELL - 16, CELL - 16); c.globalAlpha = 1;
      }
      c.strokeStyle = 'rgba(74,222,128,.18)'; c.lineWidth = 1; c.strokeRect(xx + 1, yy + 1, CELL - 2, CELL - 2);
    }
    c.fillStyle = '#f4c95d'; c.font = '13px sans-serif'; c.textAlign = 'right'; c.fillText('剩余 ' + Math.max(0, Math.ceil(timer)) + 's', W - 12, 22);
  }
  function pick(x) {
    var px = 220;
    for (var k = 0; k < COLORS.length; k++) { if (x >= px + k * 42 && x <= px + k * 42 + 30) { cur = k; YG.click(); return true; } }
    return false;
  }
  window.addEventListener('keydown', function (e) {
    var k = e.key;
    if (k >= '1' && k <= '6') { cur = Number(k) - 1; YG.click(); }
  });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * (W / r.width), my = (e.clientY - r.top) * (H / r.height);
    if (my < 38) { pick(mx); return; }
    var x = Math.floor((mx - OX) / CELL), y = Math.floor((my - OY) / CELL);
    paint(x, y);
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  gen(); hud(); draw();
})();
