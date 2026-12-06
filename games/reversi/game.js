(function () {
  'use strict';
  var ID = 'reversi';
  var $ = function (id) { return document.getElementById(id); };
  var N = 8, b = [], turn = 1, cur = 27, valid = [], over = false;
  var DIRS = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];

  function inside(r, c) { return r >= 0 && r < N && c >= 0 && c < N; }
  function flips(r, c, p) {
    if (b[r][c] !== 0) return [];
    var out = [];
    DIRS.forEach(function (d) {
      var rr = r + d[0], cc = c + d[1], line = [];
      while (inside(rr, cc) && b[rr][cc] === -p) { line.push([rr, cc]); rr += d[0]; cc += d[1]; }
      if (line.length && inside(rr, cc) && b[rr][cc] === p) out = out.concat(line);
    });
    return out;
  }
  function movesFor(p) {
    var a = [];
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (flips(r, c, p).length) a.push([r, c]);
    return a;
  }
  function count(p) {
    var n = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (b[r][c] === p) n++;
    return n;
  }
  function hud() {
    $('score').textContent = count(1);
    $('ai').textContent = count(-1);
    $('best').textContent = YG.best(ID) || '--';
  }
  function render() {
    var html = '';
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var i = r * N + c, v = b[r][c];
      var ok = valid.some(function (m) { return m[0] === r && m[1] === c; });
      var cls = 'rev-cell' + (ok ? ' valid' : '') + (i === cur ? ' cursor' : '');
      var disc = v === 1 ? '<div class="disc b"></div>' : (v === -1 ? '<div class="disc w"></div>' : '');
      html += '<div class="' + cls + '" data-i="' + i + '">' + disc + '</div>';
    }
    $('revBoard').innerHTML = html;
    Array.prototype.forEach.call($('revBoard').children, function (el) {
      el.addEventListener('click', function () {
        var i = Number(el.getAttribute('data-i'));
        cur = i; tryPlay(Math.floor(i / N), i % N);
      });
    });
  }
  function place(r, c, p) {
    var fl = flips(r, c, p);
    b[r][c] = p;
    fl.forEach(function (q) { b[q[0]][q[1]] = p; });
  }
  function start() {
    b = [];
    for (var r = 0; r < N; r++) { b[r] = new Array(N).fill(0); }
    b[3][3] = -1; b[3][4] = 1; b[4][3] = 1; b[4][4] = -1;
    turn = 1; over = false; cur = 27; valid = [];
    $('overlay').classList.add('hidden');
    next(); hud();
  }
  function next() {
    if (over) return;
    var mine = movesFor(1);
    if (!mine.length) {
      if (!movesFor(-1).length) { finish(); return; }
      turn = -1; aiMove(); return;
    }
    valid = mine; turn = 1;
    if (!mine.some(function (m) { return m[0] === Math.floor(cur / N) && m[1] === cur % N; })) {
      cur = mine[0][0] * N + mine[0][1];
    }
    render();
  }
  function tryPlay(r, c) {
    if (over || turn !== 1) return;
    if (!valid.some(function (m) { return m[0] === r && m[1] === c; })) { YG.bad(); return; }
    place(r, c, 1); YG.click(); next(); hud();
  }
  function aiMove() {
    if (over) return;
    var vm = movesFor(-1);
    if (!vm.length) { turn = 1; next(); return; }
    var corners = [[0,0],[0,7],[7,0],[7,7]], best = vm[0], bestScore = -1e9;
    vm.forEach(function (m) {
      var sc = flips(m[0], m[1], -1).length + Math.random();
      if (corners.some(function (q) { return q[0] === m[0] && q[1] === m[1]; })) sc += 14;
      else if (m[0] === 0 || m[0] === 7 || m[1] === 0 || m[1] === 7) sc -= 2;
      if (sc > bestScore) { bestScore = sc; best = m; }
    });
    place(best[0], best[1], -1);
    YG.tone(300, .08, 'triangle', .04);
    turn = 1; next(); hud();
  }
  function finish() {
    over = true; valid = []; render();
    var me = count(1), ai = count(-1);
    var score = me * 100 + (me > ai ? 200 : 0);
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = me > ai ? '你赢了！' : (me < ai ? '电脑获胜' : '平局');
    $('ovText').textContent = '黑棋 ' + me + ' : 白棋 ' + ai + ' · 得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  document.addEventListener('keydown', function (e) {
    if (over) return;
    var r = Math.floor(cur / N), c = cur % N;
    if (e.key === 'ArrowUp') r = Math.max(0, r - 1);
    else if (e.key === 'ArrowDown') r = Math.min(N - 1, r + 1);
    else if (e.key === 'ArrowLeft') c = Math.max(0, c - 1);
    else if (e.key === 'ArrowRight') c = Math.min(N - 1, c + 1);
    else if (e.key === ' ' || e.key === 'Enter') { if (turn === 1) tryPlay(r, c); e.preventDefault(); return; }
    else return;
    e.preventDefault(); cur = r * N + c; render();
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  start();
})();
