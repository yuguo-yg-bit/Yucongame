(function () {
  'use strict';
  var ID = 'checkers';
  var $ = function (id) { return document.getElementById(id); };
  var board = $('ckBoard'), N = 8;
  var grid = [], sel = -1, score = 0, running = false, turn = 'you', hint = [];

  function at(r, c) { return r < 0 || r >= N || c < 0 || c >= N ? null : grid[r][c]; }
  function idx(r, c) { return r * N + c; }
  function hud() { $('score').textContent = score; $('side').textContent = turn === 'you' ? '你的回合' : '电脑'; $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    grid = []; score = 0; sel = -1; turn = 'you'; hint = []; running = true;
    for (var r = 0; r < N; r++) { grid[r] = []; for (var c = 0; c < N; c++) { grid[r][c] = null; if ((r + c) % 2 === 1) { if (r < 3) grid[r][c] = { s: 'ai', k: false }; else if (r > 4) grid[r][c] = { s: 'you', k: false }; } } }
    $('overlay').classList.add('hidden'); hud(); render();
  }
  function render() {
    board.innerHTML = '';
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var cell = document.createElement('div');
      cell.className = 'ck-cell ' + ((r + c) % 2 === 0 ? 'light' : 'dark');
      if (sel === idx(r, c)) cell.classList.add('sel');
      if (hint.indexOf(idx(r, c)) >= 0) cell.classList.add('hint');
      var p = grid[r][c];
      if (p) { var d = document.createElement('div'); d.className = 'disc ' + (p.s === 'you' ? 'you' : 'ai') + (p.k ? ' king' : ''); cell.appendChild(d); }
      (function (rr, cc) { cell.addEventListener('click', function () { tap(rr, cc); }); })(r, c);
      board.appendChild(cell);
    }
  }
  function movesFor(side) {
    var forced = [], all = [], r, c;
    for (r = 0; r < N; r++) for (c = 0; c < N; c++) {
      var p = at(r, c); if (!p || p.s !== side) continue;
      var dirs = p.k ? [[-1,-1],[-1,1],[1,-1],[1,1]] : (side === 'you' ? [[-1,-1],[-1,1]] : [[1,-1],[1,1]]);
      dirs.forEach(function (d) {
        var mr = r + d[0], mc = c + d[1], lr = r + 2 * d[0], lc = c + 2 * d[1];
        var mid = at(mr, mc), land = at(lr, lc);
        if (mid && mid.s !== side && land === null) forced.push({ r: r, c: c, tr: lr, tc: lc, cap: idx(mr, mc) });
        else if (!mid && land === null) all.push({ r: r, c: c, tr: lr, tc: lc, cap: -1 });
      });
    }
    return forced.length ? forced : all;
  }
  function apply(m, side) {
    var p = grid[m.r][m.c]; grid[m.r][m.c] = null; grid[m.tr][m.tc] = p;
    if (m.cap >= 0) { var cr = Math.floor(m.cap / N), cc = m.cap % N; grid[cr][cc] = null; if (side === 'you') score += 50; }
    if ((side === 'you' && m.tr === 0) || (side === 'ai' && m.tr === N - 1)) p.k = true;
  }
  function count(side) { var n = 0; for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (grid[r][c] && grid[r][c].s === side) n++; return n; }
  function finish(win) {
    running = false; if (win) score += 300;
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = win ? '你赢了！' : '你输了';
    $('ovText').textContent = '得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud(); win ? YG.good() : YG.bad();
  }
  function tap(r, c) {
    if (!running || turn !== 'you') return;
    var i = idx(r, c), p = at(r, c);
    if (sel < 0) { if (p && p.s === 'you') { sel = i; hint = movesFor('you').filter(function (m) { return m.r === r && m.c === c; }).map(function (m) { return idx(m.tr, m.tc); }); YG.click(); render(); } return; }
    var sr = Math.floor(sel / N), sc = sel % N;
    var mv = movesFor('you').filter(function (m) { return m.r === sr && m.c === sc && m.tr === r && m.tc === c; })[0];
    if (mv) {
      apply(mv, 'you'); sel = -1; hint = []; YG.tone(480, .08, 'triangle', .05); hud(); render();
      if (count('ai') === 0) { finish(true); return; }
      turn = 'ai'; hud(); setTimeout(aiMove, 500);
    } else if (p && p.s === 'you') { sel = i; hint = movesFor('you').filter(function (m) { return m.r === r && m.c === c; }).map(function (m) { return idx(m.tr, m.tc); }); render(); }
    else { sel = -1; hint = []; render(); }
  }
  function aiMove() {
    if (!running) return;
    var ms = movesFor('ai');
    if (!ms.length) { finish(true); return; }
    var caps = ms.filter(function (m) { return m.cap >= 0; });
    var m = (caps.length ? caps : ms)[YG.randInt(caps.length ? caps.length : ms.length)];
    apply(m, 'ai'); YG.click(); hud(); render();
    if (count('you') === 0) { finish(false); return; }
    turn = 'you'; hud();
  }
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); start();
})();
