(function () {
  'use strict';
  var ID = 'slide-puzzle';
  var $ = function (id) { return document.getElementById(id); };
  var gridEl = $('slideGrid');
  var board = [], moves = 0, startT = 0, timer = 0, running = false;

  function neighbor(idx, dir) {
    var r = Math.floor(idx / 3), c = idx % 3;
    if (dir === 0) r--; else if (dir === 1) r++; else if (dir === 2) c--; else c++;
    if (r < 0 || r > 2 || c < 0 || c > 2) return -1;
    return r * 3 + c;
  }
  function solved() {
    for (var i = 0; i < 8; i++) if (board[i] !== i + 1) return false;
    return board[8] === 0;
  }
  function shuffle() {
    board = [1, 2, 3, 4, 5, 6, 7, 8, 0];
    var blank = 8, k, d, nr, nb, pick, tmp;
    for (k = 0; k < 200; k++) {
      nb = [];
      for (d = 0; d < 4; d++) { nr = neighbor(blank, d); if (nr >= 0) nb.push(nr); }
      pick = nb[YG.randInt(nb.length)];
      tmp = board[blank]; board[blank] = board[pick]; board[pick] = tmp; blank = pick;
    }
    if (solved()) shuffle();
  }
  function render() {
    gridEl.innerHTML = '';
    for (var i = 0; i < 9; i++) {
      var d = document.createElement('div');
      d.className = 'slide-cell' + (board[i] === 0 ? ' blank' : (board[i] === i + 1 ? ' ok' : ''));
      d.textContent = board[i] === 0 ? '' : board[i];
      d.setAttribute('data-i', i);
      gridEl.appendChild(d);
    }
  }
  function hud() {
    $('moves').textContent = moves;
    $('time').textContent = (running ? Math.floor((Date.now() - startT) / 1000) : 0) + 's';
    $('best').textContent = YG.best(ID) || '--';
  }
  function canMove(i) {
    var b = board.indexOf(0);
    var br = Math.floor(b / 3), bc = b % 3, ir = Math.floor(i / 3), ic = i % 3;
    return Math.abs(br - ir) + Math.abs(bc - ic) === 1;
  }
  function move(i) {
    if (!running || !canMove(i)) return;
    var b = board.indexOf(0);
    board[b] = board[i]; board[i] = 0; moves++;
    YG.click(); render(); hud();
    if (solved()) end();
  }
  function end() {
    running = false; clearInterval(timer);
    var sec = Math.floor((Date.now() - startT) / 1000);
    var score = Math.max(10, 6000 - moves * 30 - sec * 20);
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '归位成功！';
    $('ovText').textContent = '步数 ' + moves + ' · 用时 ' + sec + 's · 得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function start() {
    shuffle(); moves = 0; running = true; startT = Date.now();
    $('overlay').classList.add('hidden'); render(); hud();
    clearInterval(timer); timer = setInterval(hud, 250);
  }
  gridEl.addEventListener('click', function (e) {
    var cell = e.target.closest('.slide-cell');
    if (cell) move(Number(cell.getAttribute('data-i')));
  });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var dir = -1;
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') dir = 0;
    else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') dir = 1;
    else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') dir = 2;
    else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') dir = 3;
    if (dir >= 0) {
      var b = board.indexOf(0), n = neighbor(b, dir);
      if (n >= 0) move(n);
      e.preventDefault();
    }
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  shuffle(); render(); hud();
})();
