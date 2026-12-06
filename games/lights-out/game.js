(function () {
  'use strict';
  var ID = 'lights-out';
  var $ = function (id) { return document.getElementById(id); };
  var board = $('loBoard'), N = 5;
  var grid = [], sel = 0, moves = 0, score = 0, running = false, level = 1;

  function hud() { $('score').textContent = score; $('moves').textContent = moves; $('best').textContent = YG.best(ID) || '--'; }
  function idx(r, c) { return r * N + c; }
  function flip(i) {
    var r = Math.floor(i / N), c = i % N;
    [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d) {
      var nr = r + d[0], nc = c + d[1];
      if (nr >= 0 && nr < N && nc >= 0 && nc < N) grid[idx(nr, nc)] = !grid[idx(nr, nc)];
    });
  }
  function start() {
    level = 1; score = 0; setup(); running = true; $('overlay').classList.add('hidden'); hud();
  }
  function setup() {
    grid = new Array(N * N).fill(false);
    for (var s = 0; s < 6 + level; s++) flip(YG.randInt(N * N));
    if (grid.every(function (v) { return !v; })) flip(YG.randInt(N * N));
    moves = 0; sel = Math.floor(N * N / 2); render(); hud();
  }
  function render() {
    board.innerHTML = '';
    grid.forEach(function (on, i) {
      var el = document.createElement('div');
      el.className = 'lo-cell ' + (on ? 'on' : 'off') + (i === sel ? ' sel' : '');
      if (i === sel) el.style.boxShadow = 'inset 0 0 0 3px var(--lime)';
      (function (k) { el.addEventListener('click', function () { tap(k); }); })(i);
      board.appendChild(el);
    });
  }
  function tap(i) {
    if (!running) return;
    sel = i; flip(i); moves++; YG.click();
    score = Math.max(10, score + 20 - Math.max(0, moves - 12));
    hud(); render();
    if (grid.every(function (v) { return !v; })) {
      score += 100; YG.good(); hud();
      level++; if (level > 5) { finish(); return; }
      setTimeout(setup, 350); running = false; setTimeout(function () { running = true; }, 380);
    }
  }
  function finish() {
    running = false; var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '全部通关！'; $('ovText').textContent = '得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  document.addEventListener('keydown', function (e) {
    if (!running) return;
    var r = Math.floor(sel / N), c = sel % N;
    if (e.key === 'ArrowUp') { r = Math.max(0, r - 1); e.preventDefault(); }
    else if (e.key === 'ArrowDown') { r = Math.min(N - 1, r + 1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { c = Math.max(0, c - 1); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { c = Math.min(N - 1, c + 1); e.preventDefault(); }
    else if (e.key === ' ' || e.key === 'Enter') { tap(sel); e.preventDefault(); return; }
    sel = idx(r, c); render();
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); start();
})();
