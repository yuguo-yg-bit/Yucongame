(function () {
  'use strict';
  var ID = 'kakuro-lite';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  var R = 5, C = 5, CS = 58, OX = 130, OY = 46;
  var cells = [], downSum = [], rightSum = [], level = 1, selected = null;

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '第' + level + '关';
  }
  function addScore(n) { score = Math.max(0, score + n); hud(); }
  function finish(title, text) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '完成');
    $('ovText').textContent = (text || '') + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  // 生成：黑格带提示，白格需填 1-9 使横段/纵段和等于提示
  function makeLevel(lv) {
    cells = [];
    for (var i = 0; i < R; i++) { cells[i] = []; for (var j = 0; j < C; j++) cells[i][j] = { black: false, val: 0, given: false }; }
    // 简单布局：主对角线为黑格，其余白格；每行的 rightSum 为行白格和，每列的 downSum 为列白格和
    var blocks = [];
    for (var d = 0; d < Math.min(R, C); d++) blocks.push([d, d]);
    if (lv >= 2) blocks.push([0, 2], [4, 2]);
    if (lv >= 3) blocks.push([2, 0], [2, 4]);
    blocks.forEach(function (p) { cells[p[0]][p[1]].black = true; });
    // 用随机解填充白格，再算提示
    var sol = [];
    for (var i = 0; i < R; i++) { sol[i] = []; for (var j = 0; j < C; j++) sol[i][j] = cells[i][j].black ? 0 : (1 + YG.randInt(8)); }
    downSum = []; rightSum = [];
    for (var j = 0; j < C; j++) {
      var s = 0, has = false;
      for (var i = 0; i < R; i++) if (!cells[i][j].black) { s += sol[i][j]; has = true; }
      downSum[j] = has ? s : 0;
    }
    for (var i = 0; i < R; i++) {
      var s = 0, has = false;
      for (var j = 0; j < C; j++) if (!cells[i][j].black) { s += sol[i][j]; has = true; }
      rightSum[i] = has ? s : 0;
    }
    // 部分格子作为给定提示
    var givens = Math.max(1, 6 - lv);
    var whites = [];
    for (var i = 0; i < R; i++) for (var j = 0; j < C; j++) if (!cells[i][j].black) whites.push([i, j]);
    YG.shuffle(whites);
    for (var k = 0; k < givens && k < whites.length; k++) {
      var p = whites[k]; cells[p[0]][p[1]].val = sol[p[0]][p[1]]; cells[p[0]][p[1]].given = true;
    }
    cells._sol = sol;
    selected = null;
  }
  function checkWin() {
    for (var i = 0; i < R; i++) {
      var s = 0;
      for (var j = 0; j < C; j++) if (!cells[i][j].black) s += cells[i][j].val;
      if (rightSum[i] && s !== rightSum[i]) return false;
    }
    for (var j = 0; j < C; j++) {
      var s = 0;
      for (var i = 0; i < R; i++) if (!cells[i][j].black) s += cells[i][j].val;
      if (downSum[j] && s !== downSum[j]) return false;
    }
    // 所有白格必须填了
    for (var i = 0; i < R; i++) for (var j = 0; j < C; j++) if (!cells[i][j].black && cells[i][j].val === 0) return false;
    return true;
  }
  function setVal(n) {
    if (!running || !selected) return;
    var p = selected;
    if (cells[p.i][p.j].given) { YG.bad(); return; }
    cells[p.i][p.j].val = n; YG.click();
    if (checkWin()) {
      addScore(100 + level * 50);
      if (level >= 3) { YG.good(); finish('全部通关', '三关数谜全部解开！'); }
      else { level++; makeLevel(level); YG.good(); hud(); }
    }
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#8fae9e'; c.font = '11px sans-serif'; c.textAlign = 'center';
    c.fillText('↓ 竖向和  → 横向和', W / 2, 26);
    for (var i = 0; i < R; i++) for (var j = 0; j < C; j++) {
      var x = OX + j * CS, y = OY + i * CS, cell = cells[i][j];
      if (cell.black) {
        c.fillStyle = '#0e2b1c'; c.fillRect(x + 1, y + 1, CS - 2, CS - 2);
        c.fillStyle = '#5f8a70'; c.font = '10px sans-serif'; c.textAlign = 'right'; c.fillText(downSum[j] ? String(downSum[j]) : '', x + CS - 4, y + 13);
        c.textAlign = 'left'; c.fillText(rightSum[i] ? String(rightSum[i]) : '', x + 4, y + CS - 4);
      } else {
        c.fillStyle = selected && selected.i === i && selected.j === j ? 'rgba(163,230,53,.3)' : 'rgba(255,255,255,.05)';
        c.fillRect(x + 1, y + 1, CS - 2, CS - 2);
        c.strokeStyle = 'rgba(74,222,128,.2)'; c.strokeRect(x + 1, y + 1, CS - 2, CS - 2);
        c.fillStyle = cell.given ? '#86efac' : '#a3e635';
        c.font = 'bold 22px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(cell.val ? String(cell.val) : '', x + CS / 2, y + CS / 2);
      }
    }
    c.fillStyle = '#8fae9e'; c.font = '12px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('点白格选中，再按数字 1-9 或点下方按钮填入', W / 2, 398);
    for (var n = 1; n <= 9; n++) {
      var bx = 168 + (n - 1) * 26;
      c.fillStyle = 'rgba(34,197,94,.16)'; c.fillRect(bx, 402, 22, 18);
      c.fillStyle = '#eafff2'; c.font = 'bold 12px sans-serif'; c.fillText(String(n), bx + 11, 411);
    }
  }
  function frame(now) { if (!running) return; last = now; draw(); raf = requestAnimationFrame(frame); }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; level = 1; running = true; makeLevel(level); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var n = parseInt(e.key, 10);
    if (n >= 1 && n <= 9) { setVal(n); e.preventDefault(); }
  });
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
    if (y >= 402 && y <= 420) {
      var n = Math.floor((x - 168) / 26) + 1;
      if (n >= 1 && n <= 9) setVal(n);
      return;
    }
    var j = Math.floor((x - OX) / CS), i = Math.floor((y - OY) / CS);
    if (i >= 0 && i < R && j >= 0 && j < C && !cells[i][j].black) { selected = { i: i, j: j }; YG.click(); }
  });
  makeLevel(1); hud(); draw();
})();
