(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var LEVELS = [
    ['#######', '#.    #', '# $   #', '#  @  #', '#     #', '#     #', '#######'],
    ['########', '#     #', '# .$  #', '#  @  #', '#  $  #', '#  .  #', '########'],
    ['#########', '#       #', '# .$.$ .#', '#  @    #', '#  $$$  #', '#       #', '#########'],
    ['##########', '#  .     #', '#  $ $   #', '#   @    #', '#  $  .  #', '#        #', '##########'],
    ['###########', '#   .     #', '#  $$$    #', '#   @ .   #', '#  $   $  #', '#     .   #', '###########']
  ];
  var lv = 0, grid = [], px = 0, py = 0, moves = 0, history = [], won = false;

  function parse(rows) {
    grid = rows.map(function (r) { return r.split(''); });
    for (var y = 0; y < grid.length; y++) for (var x = 0; x < grid[y].length; x++) {
      if (grid[y][x] === '@' || grid[y][x] === '+') { px = x; py = y; }
      if (grid[y][x] === '+') grid[y][x] = '.';
      if (grid[y][x] === '*') grid[y][x] = '.';
    }
  }
  function boxes() {
    var b = []; grid.forEach(function (r, y) { r.forEach(function (c, x) { if (c === '$') b.push([x, y]); }); }); return b;
  }
  function isGoal(x, y) { return grid[y] && grid[y][x] === '.'; }
  function draw() {
    var html = '';
    for (var y = 0; y < grid.length; y++) {
      for (var x = 0; x < grid[y].length; x++) {
        var ch = grid[y][x], cls = 'scell-s', txt = '';
        if (ch === '#') cls += ' wall';
        else if (ch === '.') cls += ' goal';
        if (x === px && y === py) { cls += ' player'; txt = '🙂'; }
        else if (ch === '$') { cls += ' box' + (isGoal(x, y) ? ' on' : ''); txt = '📦'; }
        else if (ch === '.') txt = '◎';
        html += '<div class="' + cls + '">' + txt + '</div>';
      }
    }
    $('sokoBoard').innerHTML = html;
    $('sokoBoard').style.gridTemplateColumns = 'repeat(' + grid[0].length + ', auto)';
    $('level').textContent = lv + 1; $('moves').textContent = moves;
    var b = YG.best('soko_best_lv' + lv);
    $('best').textContent = b ? (1000 - b) + ' 步' : '--';
  }
  function check() {
    var bs = boxes();
    if (!bs.length || !bs.every(function (b) { return isGoal(b[0], b[1]); })) return;
    won = true;
    YG.best('soko_best_lv' + lv, 1000 - moves);
    $('ovTitle').textContent = '过关！';
    $('ovText').textContent = '第 ' + (lv + 1) + ' 关，用了 ' + moves + ' 步。';
    $('ovAgain').textContent = lv < LEVELS.length - 1 ? '下一关' : '重玩第一关';
    $('overlay').classList.remove('hidden'); YG.good(); draw();
  }
  function move(dx, dy) {
    if (won) return;
    var nx = px + dx, ny = py + dy;
    if (grid[ny] == null || grid[ny][nx] === '#') { YG.tone(150, .06, 'square', .03); return; }
    var snapshot = { grid: grid.map(function (r) { return r.slice(); }), px: px, py: py, moves: moves };
    if (grid[ny][nx] === '$') {
      var bx = nx + dx, by = ny + dy;
      if (grid[by] == null || grid[by][bx] === '#' || grid[by][bx] === '$') { YG.tone(150, .06, 'square', .03); return; }
      grid[by][bx] = '$'; grid[ny][nx] = '.';
      YG.tone(isGoal(bx, by) ? 720 : 300, .08, 'triangle', .04);
    } else YG.click();
    px = nx; py = ny; moves++;
    history.push(snapshot); draw(); check();
  }
  function load(i) { lv = (i + LEVELS.length) % LEVELS.length; parse(LEVELS[lv]); moves = 0; history = []; won = false; $('overlay').classList.add('hidden'); draw(); }
  $('undoBtn').addEventListener('click', function () {
    var s = history.pop(); if (!s) return;
    grid = s.grid; px = s.px; py = s.py; moves = s.moves; won = false; draw();
  });
  $('resetBtn').addEventListener('click', function () { load(lv); });
  $('nextBtn').addEventListener('click', function () { load(lv + 1); });
  $('ovAgain').addEventListener('click', function () { load(lv < LEVELS.length - 1 ? lv + 1 : 0); });
  $('newBtn');
  document.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    var d = { arrowup: [0,-1], w: [0,-1], arrowdown: [0,1], s: [0,1], arrowleft: [-1,0], a: [-1,0], arrowright: [1,0], d: [1,0] }[k];
    if (d) { e.preventDefault(); move(d[0], d[1]); }
  });
  document.querySelectorAll('.dpad').forEach(function (b) {
    b.addEventListener('click', function () {
      var d = { up: [0,-1], down: [0,1], left: [-1,0], right: [1,0] }[b.dataset.dir];
      move(d[0], d[1]);
    });
  });
  load(0);
})();
