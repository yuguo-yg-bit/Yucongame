(function () {
  'use strict';
  var ID = 'link-game';
  var $ = function (id) { return document.getElementById(id); };
  var gridEl = $('linkGrid');
  var ICONS = ['🍎', '🍌', '🍇', '🍉', '🍓', '🍒', '🥝', '🍑', '🥑', '🌽', '🥕', '🍄', '🌶️', '🥔', '🍍', '🥥', '🍐', '🫐'];
  var N = 6, SIZE = N * N;
  var board = [], sel = -1, cursor = 0, score = 0, combo = 0, left = 120, running = false, timer = 0, lastHit = 0;

  function hud() {
    $('score').textContent = score;
    $('left').textContent = board.filter(function (v) { return v >= 0; }).length;
    $('time').textContent = left;
    $('best').textContent = YG.best(ID) || '--';
  }
  function render() {
    gridEl.innerHTML = '';
    for (var i = 0; i < SIZE; i++) {
      var d = document.createElement('div');
      d.className = 'link-cell' + (board[i] < 0 ? ' gone' : '') + (i === sel ? ' sel' : '') + (i === cursor && running ? ' sel' : '');
      d.textContent = board[i] >= 0 ? ICONS[board[i]] : '';
      d.setAttribute('data-i', i);
      gridEl.appendChild(d);
    }
  }
  function start() {
    var pool = [], i;
    for (i = 0; i < ICONS.length; i++) pool.push(i, i);
    YG.shuffle(pool);
    board = pool.slice(0, SIZE);
    sel = -1; cursor = 0; score = 0; combo = 0; left = 120; running = true;
    $('overlay').classList.add('hidden'); render(); hud();
    clearInterval(timer);
    timer = setInterval(function () { left--; hud(); if (left <= 0) end(false); }, 1000);
  }
  function end(win) {
    running = false; clearInterval(timer);
    if (win) score += left * 2;
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = win ? '清台成功！' : '时间到！';
    $('ovText').textContent = '得分 ' + score + (win ? ' · 时间奖励 ' + left * 2 : '') + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function canLink(a, b) {
    var R = N + 2, C = N + 2;
    var g = [];
    for (var r = 0; r < R; r++) {
      g[r] = [];
      for (var c = 0; c < C; c++) {
        g[r][c] = (r === 0 || r === R - 1 || c === 0 || c === C - 1) ? 0 : (board[(r - 1) * N + (c - 1)] < 0 ? 0 : 1);
      }
    }
    var ar = Math.floor(a / N) + 1, ac = a % N + 1, br = Math.floor(b / N) + 1, bc = b % N + 1;
    var dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    var seen = {}, q = [{ r: ar, c: ac, d: -1, t: 0 }], head = 0;
    while (head < q.length) {
      var s = q[head++], key = s.r + ',' + s.c + ',' + s.d + ',' + s.t;
      if (seen[key]) continue; seen[key] = 1;
      if (s.r === br && s.c === bc) return true;
      for (var d = 0; d < 4; d++) {
        var nr = s.r + dirs[d][0], nc = s.c + dirs[d][1];
        if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;
        if (g[nr][nc] !== 0 && !(nr === br && nc === bc)) continue;
        var nt = s.t + (s.d === -1 || s.d === d ? 0 : 1);
        if (nt > 2) continue;
        q.push({ r: nr, c: nc, d: d, t: nt });
      }
    }
    return false;
  }
  function pick(i) {
    if (!running || board[i] < 0) return;
    cursor = i;
    if (sel < 0) { sel = i; YG.click(); render(); return; }
    if (sel === i) { sel = -1; render(); return; }
    if (board[sel] === board[i] && canLink(sel, i)) {
      var now = Date.now();
      combo = now - lastHit < 3000 ? combo + 1 : 1;
      lastHit = now;
      score += 20 + combo * 5;
      board[sel] = -1; board[i] = -1; sel = -1;
      YG.good(); render(); hud();
      var empty = board.every(function (v) { return v < 0; });
      if (empty) end(true);
    } else { sel = i; YG.bad(); render(); }
  }
  gridEl.addEventListener('click', function (e) {
    var cell = e.target.closest('.link-cell');
    if (cell) pick(Number(cell.getAttribute('data-i')));
  });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var r = Math.floor(cursor / N), c = cursor % N;
    if (e.key === 'ArrowUp') { r = Math.max(0, r - 1); e.preventDefault(); }
    else if (e.key === 'ArrowDown') { r = Math.min(N - 1, r + 1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { c = Math.max(0, c - 1); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { c = Math.min(N - 1, c + 1); e.preventDefault(); }
    else if (e.key === ' ') { pick(cursor); e.preventDefault(); return; }
    cursor = r * N + c; render();
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  var pool0 = [];
  for (var k = 0; k < ICONS.length; k++) pool0.push(k, k);
  YG.shuffle(pool0); board = pool0.slice(0, SIZE); render(); hud();
})();
