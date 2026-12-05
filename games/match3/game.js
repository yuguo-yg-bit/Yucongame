(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var N = 8, TYPES = ['#ef4444','#f97316','#eab308','#22c55e','#06b6d4','#3b82f6','#a855f7','#ec4899'];
  var board = [], sel = null, score = 0, moves = 30, busy = false;

  function hud() { $('score').textContent = score; $('moves').textContent = moves; $('best').textContent = YG.best('match3_best') || '--'; }
  function draw() {
    var h = '';
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++)
      h += '<div class="gem t' + board[y][x] + (sel && sel.x === x && sel.y === y ? ' sel' : '') + '" data-x="' + x + '" data-y="' + y + '"></div>';
    $('matchBoard').innerHTML = h;
  }
  function fill() {
    board = Array.from({ length: N }, function () { return Array(N).fill(0).map(function () { return YG.randInt(TYPES.length); }); });
    while (findMatches().length) { findMatches().forEach(function (p) { board[p.y][p.x] = YG.randInt(TYPES.length); }); }
  }
  function findMatches() {
    var out = {};
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var t = board[y][x];
      var h = 1; while (x + h < N && board[y][x + h] === t) h++;
      if (h >= 3) for (var i = 0; i < h; i++) out[(x + i) + ',' + y] = { x: x + i, y: y };
      var v = 1; while (y + v < N && board[y + v][x] === t) v++;
      if (v >= 3) for (i = 0; i < v; i++) out[x + ',' + (y + i)] = { x: x, y: y + i };
    }
    return Object.keys(out).map(function (k) { return out[k]; });
  }
  function swap(a, b) { var t = board[a.y][a.x]; board[a.y][a.x] = board[b.y][b.x]; board[b.y][b.x] = t; }
  function cascade(cb) {
    var m = findMatches();
    if (!m.length) { busy = false; draw(); if (moves <= 0) gameOver(); return; }
    score += m.length * 10; YG.tone(520 + m.length * 30, .12, 'sine', .06);
    m.forEach(function (p) { board[p.y][p.x] = -1; });
    draw();
    setTimeout(function () {
      for (var x = 0; x < N; x++) {
        var write = N - 1;
        for (var y = N - 1; y >= 0; y--) if (board[y][x] >= 0) board[write--][x] = board[y][x];
        for (y = write; y >= 0; y--) board[y][x] = YG.randInt(TYPES.length);
      }
      hud(); draw(); setTimeout(function () { cascade(cb); }, 120);
    }, 150);
  }
  function gameOver() {
    var isNew = YG.best('match3_best', score);
    $('ovTitle').textContent = '步数用尽'; $('ovText').textContent = '得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function click(x, y) {
    if (busy || moves <= 0) return;
    if (!sel) { sel = { x: x, y: y }; draw(); return; }
    var dx = Math.abs(sel.x - x), dy = Math.abs(sel.y - y);
    if (dx + dy !== 1) { sel = { x: x, y: y }; draw(); return; }
    var a = sel, b = { x: x, y: y }; sel = null;
    swap(a, b);
    if (!findMatches().length) { swap(a, b); YG.bad(); draw(); return; }
    moves--; busy = true; hud(); cascade();
  }
  $('matchBoard').addEventListener('click', function (e) {
    var g = e.target.closest('.gem'); if (g) click(+g.dataset.x, +g.dataset.y);
  });
  $('newBtn').addEventListener('click', function () { score = 0; moves = 30; sel = null; busy = false; $('overlay').classList.add('hidden'); fill(); hud(); draw(); });
  $('ovAgain').addEventListener('click', function () { score = 0; moves = 30; sel = null; busy = false; $('overlay').classList.add('hidden'); fill(); hud(); draw(); });
  fill(); hud(); draw();
})();
