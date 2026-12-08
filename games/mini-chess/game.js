(function () {
  'use strict';
  var ID = 'mini-chess';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  var N = 6, CELL = 66, OX = 122, OY = 30;
  var SYM = { K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙', k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
  var VAL = { p: 10, n: 30, b: 32, r: 50, q: 90, k: 0 };
  var board, score, running, bestAtStart, turn, sel, cursor, moveNo, status;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = moveNo;
  }
  function fresh() {
    var row0 = ['r', 'n', 'b', 'q', 'k', 'r'];
    board = [];
    for (var y = 0; y < N; y++) {
      board[y] = [];
      for (var x = 0; x < N; x++) {
        var v = '.';
        if (y === 0) v = row0[x];
        else if (y === 1) v = 'p';
        else if (y === N - 1) v = row0[x].toUpperCase();
        else if (y === N - 2) v = 'P';
        board[y][x] = v;
      }
    }
  }
  function isWhite(p) { return p !== '.' && p === p.toUpperCase(); }
  function inside(x, y) { return x >= 0 && x < N && y >= 0 && y < N; }
  function movesOf(x, y) {
    var p = board[y][x]; if (p === '.') return [];
    var w = isWhite(p), t = p.toLowerCase(), out = [], i, nx, ny;
    function add(dx, dy) {
      nx = x + dx; ny = y + dy;
      if (!inside(nx, ny)) return false;
      var q = board[ny][nx];
      if (q !== '.' && isWhite(q) === w) return false;
      out.push([nx, ny]); return q === '.';
    }
    if (t === 'p') {
      var d = w ? -1 : 1, startY = w ? N - 2 : 1;
      if (inside(x, y + d) && board[y + d][x] === '.') {
        out.push([x, y + d]);
        if (y === startY && board[y + 2 * d][x] === '.') out.push([x, y + 2 * d]);
      }
      [[-1, d], [1, d]].forEach(function (m) {
        nx = x + m[0]; ny = y + m[1];
        if (inside(nx, ny) && board[ny][nx] !== '.' && isWhite(board[ny][nx]) !== w) out.push([nx, ny]);
      });
    } else if (t === 'n') {
      [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]].forEach(function (m) { add(m[0], m[1]); });
    } else if (t === 'k') {
      for (i = -1; i <= 1; i++) for (var j = -1; j <= 1; j++) if (i || j) add(i, j);
    } else {
      var dirs = [];
      if (t === 'b' || t === 'q') dirs = dirs.concat([[1, 1], [1, -1], [-1, 1], [-1, -1]]);
      if (t === 'r' || t === 'q') dirs = dirs.concat([[1, 0], [-1, 0], [0, 1], [0, -1]]);
      dirs.forEach(function (d) {
        var k = 1;
        while (add(d[0] * k, d[1] * k)) k++;
      });
    }
    return out;
  }
  function allMoves(w) {
    var out = [];
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      if (board[y][x] === '.' || isWhite(board[y][x]) !== w) continue;
      movesOf(x, y).forEach(function (m) { out.push({ x: x, y: y, tx: m[0], ty: m[1] }); });
    }
    return out;
  }
  function doMove(mv) {
    var p = board[mv.y][mv.x], cap = board[mv.ty][mv.tx];
    board[mv.ty][mv.tx] = p; board[mv.y][mv.x] = '.';
    if (p.toLowerCase() === 'p' && (mv.ty === 0 || mv.ty === N - 1)) board[mv.ty][mv.tx] = isWhite(p) ? 'Q' : 'q';
    return cap;
  }
  function kingAlive(w) {
    var k = w ? 'K' : 'k';
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) if (board[y][x] === k) return true;
    return false;
  }
  function finish(msg) {
    if (!running) return;
    running = false;
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '对局结束';
    $('ovText').textContent = msg + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再来一局';
    $('overlay').classList.remove('hidden'); YG.best(ID, score); hud();
  }
  function afterPlayerMove(cap) {
    if (cap !== '.') { score += VAL[cap.toLowerCase()] * 3; YG.good(); }
    if (!kingAlive(false)) { score += 200; YG.good(); finish('将死对手！+200'); return; }
    turn = 'b'; status = '电脑思考中…'; hud(); draw();
    setTimeout(aiMove, 380);
  }
  function aiMove() {
    if (!running || turn !== 'b') return;
    var ms = allMoves(false);
    if (!ms.length) { finish('电脑无子可走，你赢了！'); return; }
    var best = null, bestScore = -1e9;
    ms.forEach(function (mv) {
      var cap = board[mv.ty][mv.tx];
      var sc = (cap === '.' ? 0 : VAL[cap.toLowerCase()]) + Math.random() * 5;
      if (sc > bestScore) { bestScore = sc; best = mv; }
    });
    var captured = doMove(best);
    if (captured !== '.') { score = Math.max(0, score - 2); YG.bad(); }
    if (!kingAlive(true)) { finish('你的王被吃掉，惜败。'); return; }
    turn = 'w'; moveNo++; status = '轮到你走'; hud(); draw();
  }
  function tryMove(x, y) {
    if (!running || turn !== 'w') return;
    if (sel) {
      var legal = movesOf(sel[0], sel[1]);
      var ok = legal.some(function (m) { return m[0] === x && m[1] === y; });
      if (ok) {
        var cap = doMove({ x: sel[0], y: sel[1], tx: x, ty: y });
        sel = null; afterPlayerMove(cap); return;
      }
      if (isWhite(board[y][x])) { sel = [x, y]; YG.click(); draw(); return; }
      sel = null; draw(); return;
    }
    if (isWhite(board[y][x])) { sel = [x, y]; YG.click(); draw(); }
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; fresh();
    turn = 'w'; sel = null; cursor = [0, N - 1]; moveNo = 1; status = '轮到你走'; hud(); draw();
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      c.fillStyle = (x + y) % 2 ? '#1c3f2b' : '#2c5a3d';
      c.fillRect(OX + x * CELL, OY + y * CELL, CELL, CELL);
    }
    if (sel) {
      movesOf(sel[0], sel[1]).forEach(function (m) {
        c.fillStyle = 'rgba(244,201,93,.3)'; c.fillRect(OX + m[0] * CELL + 12, OY + m[1] * CELL + 12, CELL - 24, CELL - 24);
      });
      c.strokeStyle = '#a3e635'; c.lineWidth = 3; c.strokeRect(OX + sel[0] * CELL, OY + sel[1] * CELL, CELL, CELL);
    }
    c.strokeStyle = '#facc15'; c.lineWidth = 2; c.strokeRect(OX + cursor[0] * CELL, OY + cursor[1] * CELL, CELL, CELL);
    for (var yy = 0; yy < N; yy++) for (var xx = 0; xx < N; xx++) {
      var p = board[yy][xx]; if (p === '.') continue;
      c.fillStyle = isWhite(p) ? '#f4f4f0' : '#14261c';
      c.font = '46px serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(SYM[p], OX + xx * CELL + CELL / 2, OY + yy * CELL + CELL / 2 + 2);
    }
    c.textBaseline = 'alphabetic';
    c.fillStyle = '#a3e635'; c.font = 'bold 15px sans-serif'; c.textAlign = 'center';
    c.fillText(status, W / 2, 20);
    c.fillStyle = '#8fae9e'; c.font = '12px sans-serif';
    c.fillText('你执白 ♙ · 电脑执黑 · 吃子得分', W / 2, H - 10);
  }
  function clickCell(e) {
    var r = cv.getBoundingClientRect();
    var x = Math.floor(((e.clientX - r.left) / r.width * W - OX) / CELL);
    var y = Math.floor(((e.clientY - r.top) / r.height * H - OY) / CELL);
    if (inside(x, y)) { cursor = [x, y]; tryMove(x, y); }
    e.preventDefault();
  }
  cv.addEventListener('pointerdown', clickCell);
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft') { cursor[0] = Math.max(0, cursor[0] - 1); e.preventDefault(); }
    else if (k === 'arrowright') { cursor[0] = Math.min(N - 1, cursor[0] + 1); e.preventDefault(); }
    else if (k === 'arrowup') { cursor[1] = Math.max(0, cursor[1] - 1); e.preventDefault(); }
    else if (k === 'arrowdown') { cursor[1] = Math.min(N - 1, cursor[1] + 1); e.preventDefault(); }
    else if (k === ' ') { tryMove(cursor[0], cursor[1]); e.preventDefault(); }
    draw();
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  score = 0; fresh(); turn = 'w'; sel = null; cursor = [0, N - 1]; moveNo = 1; status = '轮到你走'; hud(); draw();
})();