(function () {
  'use strict';
  var ID = 'tile-merge';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  var N = 6, CS = 52, OX = 124, OY = 24;
  var grid = [], hand = [], selected = -1, rounds = 0;

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = rounds + '回合';
  }
  function addScore(n) { score = Math.max(0, score + n); hud(); }
  function finish(title, text) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '结束');
    $('ovText').textContent = (text || '') + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function randVal() { var r = Math.random(); return r < .6 ? 2 : r < .9 ? 4 : 8; }
  function newHand() { hand = [randVal(), randVal(), randVal()]; selected = -1; }
  function reset() {
    grid = [];
    for (var i = 0; i < N; i++) { grid[i] = []; for (var j = 0; j < N; j++) grid[i][j] = 0; }
    rounds = 0; newHand();
    // 预置几个
    for (var k = 0; k < 5; k++) grid[YG.randInt(N)][YG.randInt(N)] = randVal();
  }
  function mergeFrom(i, j, val) {
    // 向四方向连锁合并相同值
    var total = val, dirs = [[1,0],[-1,0],[0,1],[0,-1]], merged = true;
    grid[i][j] = val;
    while (merged) {
      merged = false;
      for (var d = 0; d < 4; d++) {
        var ni = i + dirs[d][0], nj = j + dirs[d][1];
        if (ni >= 0 && ni < N && nj >= 0 && nj < N && grid[ni][nj] === grid[i][j]) {
          grid[ni][nj] = 0; grid[i][j] *= 2; total = grid[i][j]; merged = true; YG.note(Math.log2(total));
        }
      }
    }
    addScore(total);
    return total;
  }
  function place(i, j) {
    if (!running || selected < 0 || grid[i][j] !== 0) return;
    var val = hand[selected];
    mergeFrom(i, j, val);
    hand.splice(selected, 1); selected = -1; rounds++;
    if (!hand.length) newHand();
    if (gridFull()) finish('棋盘已满', '无处可放，游戏结束');
  }
  function gridFull() {
    for (var i = 0; i < N; i++) for (var j = 0; j < N; j++) if (grid[i][j] === 0) return false;
    return true;
  }
  function color(v) {
    var map = { 2:'#1e5f3c',4:'#257a4c',8:'#2f9d5e',16:'#49bd73',32:'#6ed691',64:'#93e8a9',128:'#a3e635',256:'#f4c95d',512:'#fbbf24' };
    return map[v] || '#f0a8ff';
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    for (var i = 0; i < N; i++) for (var j = 0; j < N; j++) {
      var x = OX + j * CS, y = OY + i * CS, v = grid[i][j];
      c.fillStyle = v ? color(v) : 'rgba(255,255,255,.045)';
      c.fillRect(x + 2, y + 2, CS - 4, CS - 4);
      if (v) { c.fillStyle = v >= 128 ? '#062014' : '#eafff2'; c.font = 'bold 17px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(v), x + CS / 2, y + CS / 2); }
    }
    // 手牌
    c.fillStyle = '#8fae9e'; c.font = '12px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('手牌（点选后点空格放置）:', OX, OY + N * CS + 20);
    hand.forEach(function (v, idx) {
      var bx = OX + 190 + idx * 60;
      c.fillStyle = selected === idx ? '#a3e635' : color(v);
      c.fillRect(bx, OY + N * CS + 6, 48, 40);
      c.fillStyle = v >= 128 ? '#062014' : '#eafff2'; c.font = 'bold 18px sans-serif'; c.textAlign = 'center';
      c.fillText(String(v), bx + 24, OY + N * CS + 26);
    });
  }
  function frame(now) { if (!running) return; last = now; draw(); raf = requestAnimationFrame(frame); }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; reset(); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
    var hy = OY + N * CS + 6;
    if (y >= hy && y <= hy + 40) {
      var idx = Math.floor((x - OX - 190) / 60);
      if (idx >= 0 && idx < hand.length) { selected = idx; YG.click(); }
      return;
    }
    var j = Math.floor((x - OX) / CS), i = Math.floor((y - OY) / CS);
    if (i >= 0 && i < N && j >= 0 && j < N) place(i, j);
  });
  reset(); hud(); draw();
})();
