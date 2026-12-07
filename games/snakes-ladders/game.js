/* 蛇梯大冒险 · 掷骰爬梯躲蛇，抢先到 100 格 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var KEY = 'snakes-ladders';
  var N = 10, CELL = 44, OX = (W - N * CELL) / 2, OY = 56;
  var LADDERS = { 3: 22, 8: 30, 15: 26, 24: 46, 42: 66, 56: 78, 70: 90, 84: 96 };
  var SNAKES = { 18: 5, 27: 10, 36: 21, 49: 32, 62: 44, 75: 58, 88: 70, 97: 62 };
  var p = 0, ai = 0, turn = 0, rolling = false, score = 0, running = false, msg = '', dice = 0, steps = 0;

  function hud() { $('score').textContent = score; $('extra').textContent = turn + 1; $('best').textContent = YG.best(KEY) || '--'; }
  function cellPos(n) {
    var i = n - 1, row = Math.floor(i / N), col = i % N;
    if (row % 2 === 1) col = N - 1 - col;
    return { x: OX + col * CELL + CELL / 2, y: OY + (N - 1 - row) * CELL + CELL / 2 };
  }
  function start() {
    p = 0; ai = 0; turn = 0; rolling = false; score = 0; steps = 0; dice = 0;
    msg = '点击掷骰子开始'; running = true;
    $('overlay').classList.add('hidden'); $('ctrl').classList.remove('hidden');
    $('hint').textContent = '空格 / 点击掷骰 · 楼梯上升 · 蛇会让你滑落'; hud(); draw();
  }
  function end(win) {
    running = false;
    if (win) score += 1000 + turn * 20;
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = win ? '你赢了！' : '电脑获胜';
    $('ovText').textContent = (win ? '抢先抵达 100 格！' : '再接再厉，注意蛇的位置。') + ' 得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再来一局'; $('overlay').classList.remove('hidden'); hud();
    win ? YG.good() : YG.bad();
  }
  function apply(n, who) {
    if (LADDERS[n]) { n = LADDERS[n]; if (who === 'p') msg = '🪜 爬楼梯到 ' + n; }
    if (SNAKES[n]) { n = SNAKES[n]; if (who === 'p') msg = '🐍 被蛇咬到 ' + n; }
    return n;
  }
  function roll() {
    if (!running || rolling) return;
    rolling = true; steps = 0; dice = 1 + YG.randInt(6);
    var iv = setInterval(function () {
      dice = 1 + YG.randInt(6); draw(); steps++;
      if (steps > 10) {
        clearInterval(iv);
        if (turn % 2 === 0) {
          p = Math.min(100, apply(p + dice, 'p'));
          if (p >= 100) { rolling = false; end(true); return; }
          msg = '你掷出 ' + dice + '，到 ' + p;
          turn++; YG.click(); hud(); rolling = false; draw();
          setTimeout(aiTurn, 500);
        } else {
          ai = Math.min(100, apply(ai + dice, 'ai'));
          if (ai >= 100) { rolling = false; end(false); return; }
          msg = '电脑掷出 ' + dice + '，到 ' + ai;
          turn++; YG.click(); hud(); rolling = false; draw();
        }
      }
    }, 70);
  }
  function aiTurn() { if (running) roll(); }
  function draw() {
    ctx.fillStyle = '#07120d'; ctx.fillRect(0, 0, W, H);
    for (var i = 0; i < 100; i++) {
      var n = i + 1, pos = cellPos(n);
      var tint = n % 2 ? 'rgba(34,197,94,.07)' : 'rgba(163,230,53,.05)';
      ctx.fillStyle = tint; ctx.fillRect(pos.x - CELL / 2, pos.y - CELL / 2, CELL, CELL);
      ctx.strokeStyle = 'rgba(74,222,128,.13)'; ctx.strokeRect(pos.x - CELL / 2 + .5, pos.y - CELL / 2 + .5, CELL - 1, CELL - 1);
      ctx.fillStyle = '#8fae9e'; ctx.font = '10px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText(n, pos.x - CELL / 2 + 3, pos.y - CELL / 2 + 2);
    }
    Object.keys(LADDERS).forEach(function (k) {
      var a = cellPos(Number(k)), b = cellPos(LADDERS[k]);
      ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    });
    Object.keys(SNAKES).forEach(function (k) {
      var a = cellPos(Number(k)), b = cellPos(SNAKES[k]);
      ctx.strokeStyle = '#f87171'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    });
    var pp = cellPos(Math.max(1, p)), ap = cellPos(Math.max(1, ai));
    ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(pp.x - 8, pp.y, 9, 0, 7); ctx.fill();
    ctx.fillStyle = '#60a5fa'; ctx.beginPath(); ctx.arc(ap.x + 8, ap.y, 9, 0, 7); ctx.fill();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#e9f7ef'; ctx.font = 'bold 18px sans-serif';
    ctx.fillText(dice ? '🎲 ' + dice : '🎲', W / 2, 34);
    ctx.fillStyle = '#a3e635'; ctx.font = '13px sans-serif'; ctx.fillText(msg, W / 2, H - 22);
  }
  document.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { roll(); e.preventDefault(); } });
  cv.addEventListener('pointerdown', roll);
  $('ctrl').addEventListener('click', function (e) { var b = e.target.closest('[data-key]'); if (b) roll(); });
  $('newBtn').addEventListener('click', start); $('ovAgain').addEventListener('click', start);
  hud(); draw();
})();
