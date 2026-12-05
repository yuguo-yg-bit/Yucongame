(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var N = 13, board = [], turn = 1, mode = 'ai', over = false, wins = 0, losses = 0;

  try { var s = JSON.parse(localStorage.getItem('yg_gomo') || '{}'); wins = s.w || 0; losses = s.l || 0; } catch (e) {}
  function save() { try { localStorage.setItem('yg_gomo', JSON.stringify({ w: wins, l: losses })); } catch (e) {} }
  function bestLbl() { $('best').textContent = wins + '胜' + losses + '负'; }

  function init() {
    board = Array.from({ length: N }, function () { return Array(N).fill(0); });
    turn = 1; over = false;
    var h = '';
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) h += '<div class="gcell" data-x="' + x + '" data-y="' + y + '"><span></span></div>';
    $('gomoBoard').innerHTML = h;
    $('overlay').classList.add('hidden'); updateTurn(); bestLbl();
  }
  function updateTurn() { $('turn').textContent = turn === 1 ? '● 黑方' : '○ 白方'; $('modeLbl').textContent = mode === 'ai' ? '对战 AI' : '双人对战'; }
  function paint() {
    Array.prototype.forEach.call($('gomoBoard').children, function (el) {
      var v = board[+el.dataset.y][+el.dataset.x];
      el.className = 'gcell' + (v ? ' set ' + (v === 1 ? 'b' : 'w') : '');
      el.querySelector('span').textContent = v === 1 ? '●' : v === 2 ? '○' : '';
    });
  }
  function inb(x, y) { return x >= 0 && y >= 0 && x < N && y < N; }
  function five(x, y, v) {
    var dirs = [[1,0],[0,1],[1,1],[1,-1]], cells = [];
    for (var d = 0; d < dirs.length; d++) {
      var line = [[x,y]], a = dirs[d][0], b = dirs[d][1];
      for (var i = 1; i < 5; i++) { if (!inb(x+a*i, y+b*i) || board[y+b*i][x+a*i] !== v) break; line.push([x+a*i, y+b*i]); }
      for (i = 1; i < 5; i++) { if (!inb(x-a*i, y-b*i) || board[y-b*i][x-a*i] !== v) break; line.push([x-a*i, y-b*i]); }
      if (line.length >= 5) { line.forEach(function (p) { cells.push(p[0] + ',' + p[1]); }); return cells; }
    }
    return null;
  }
  function end(win, cells) {
    over = true;
    if (cells) cells.forEach(function (c) {
      var p = c.split(','); Array.prototype.forEach.call($('gomoBoard').children, function (el) {
        if (+el.dataset.x === +p[0] && +el.dataset.y === +p[1]) el.classList.add('win');
      });
    });
    if (mode === 'ai') { if (win === 1) wins++; else if (win === 2) losses++; save(); bestLbl(); }
    $('ovIcon').textContent = win === 1 ? '🎉' : win === 2 ? '🤖' : '🤝';
    $('ovTitle').textContent = win === 1 ? '黑方获胜！' : win === 2 ? '白方获胜' : '平局';
    $('ovText').textContent = mode === 'ai' ? (win === 1 ? '你赢下了这一局！' : '再来一局，找回场子。') : '五子连珠，漂亮！';
    $('ovAgain').textContent = '再来一局';
    $('overlay').classList.remove('hidden'); YG.good();
  }
  function scoreAt(x, y, v) {
    if (board[y][x] !== 0) return 0;
    var dirs = [[1,0],[0,1],[1,1],[1,-1]], s = 0;
    for (var d = 0; d < dirs.length; d++) {
      var a = dirs[d][0], b = dirs[d][1], cnt = 0, open = 0;
      for (var i = 1; i <= 4; i++) { if (inb(x+a*i,y+b*i) && board[y+b*i][x+a*i] === v) cnt++; else break; }
      for (i = 1; i <= 4; i++) { if (inb(x-a*i,y-b*i) && board[y-b*i][x-a*i] === v) cnt++; else break; }
      if (cnt >= 4) return 100000;
      if (inb(x+a*(cnt+1),y+b*(cnt+1)) && board[y+b*(cnt+1)][x+a*(cnt+1)] === 0) open++;
      if (inb(x-a*(cnt+1),y-b*(cnt+1)) && board[y-b*(cnt+1)][x-a*(cnt+1)] === 0) open++;
      s += Math.pow(10, cnt) + open * cnt;
    }
    return s;
  }
  function aiMove() {
    var best = -1, bx = -1, by = -1;
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      if (board[y][x] !== 0) continue;
      var a = scoreAt(x, y, 2) * 1.05, b = scoreAt(x, y, 1);
      var sc = Math.max(a, b) + (N - (Math.abs(x-6)+Math.abs(y-6)));
      if (sc > best) { best = sc; bx = x; by = y; }
    }
    if (bx < 0) return false;
    board[by][bx] = 2;
    var w = five(bx, by, 2);
    paint(); turn = 1; updateTurn(); YG.click();
    if (w) end(2, w);
    return true;
  }
  function place(x, y) {
    if (over || board[y][x] !== 0) return;
    if (mode === 'ai' && turn !== 1) return;
    board[y][x] = turn;
    var w = five(x, y, turn);
    paint(); YG.tone(turn === 1 ? 520 : 380, .09, 'triangle', .05);
    if (w) { end(turn, w); return; }
    turn = turn === 1 ? 2 : 1; updateTurn();
    if (mode === 'ai' && turn === 2) setTimeout(aiMove, 260);
  }
  $('gomoBoard').addEventListener('click', function (e) {
    var c = e.target.closest('.gcell'); if (c) place(+c.dataset.x, +c.dataset.y);
  });
  document.querySelectorAll('[data-mode]').forEach(function (b) {
    b.addEventListener('click', function () {
      mode = b.dataset.mode;
      document.querySelectorAll('[data-mode]').forEach(function (x) { x.classList.toggle('on', x === b); });
      init();
    });
  });
  $('newBtn').addEventListener('click', init);
  $('ovAgain').addEventListener('click', init);
  init();
})();
