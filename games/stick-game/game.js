/* 21 根火柴 · 取 1~3 根，取走最后一根者输 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var KEY = 'stick-game';
  var left = 21, score = 0, running = false, msg = '', playerTurn = true, taken = 0;

  function hud() { $('score').textContent = score; $('extra').textContent = left; $('best').textContent = YG.best(KEY) || '--'; }
  function start() {
    left = 21; score = 0; msg = '你的回合：取 1~3 根'; playerTurn = true; taken = 0; running = true;
    $('overlay').classList.add('hidden'); $('ctrl').classList.add('hidden');
    $('hint').textContent = '按 1/2/3 或点击按钮取火柴 · 取走最后一根者输'; hud(); draw();
  }
  function end(win) {
    running = false;
    if (win) score += 500;
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = win ? '你赢了！' : '你输了';
    $('ovText').textContent = win ? '电脑取走了最后一根火柴！' : '你取走了最后一根火柴，再想想策略。' + ' 得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再来一局'; $('overlay').classList.remove('hidden'); hud();
    win ? YG.good() : YG.bad();
  }
  function take(n) {
    if (!running || !playerTurn || n < 1 || n > 3 || n > left) return;
    left -= n; taken = n; msg = '你取走 ' + n + ' 根'; YG.click();
    if (left === 0) { end(false); draw(); return; }
    score += 10;
    playerTurn = false; hud(); draw();
    setTimeout(function () {
      if (!running) return;
      // 必胜策略：让剩余数量保持 4k+1
      var r = left % 4;
      var ai = r === 0 ? 3 : r;
      if (ai < 1) ai = 1;
      if (ai > left) ai = left;
      left -= ai; taken = ai; msg = '电脑取走 ' + ai + ' 根';
      YG.click(); hud();
      if (left === 0) { end(true); draw(); return; }
      playerTurn = true; msg += ' · 轮到你了'; draw();
    }, 620);
  }
  function draw() {
    ctx.fillStyle = '#07120d'; ctx.fillRect(0, 0, W, H);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#86efac'; ctx.font = '17px sans-serif'; ctx.fillText('剩余火柴', W / 2, 42);
    var perRow = 7, sw = 40, sh = 14;
    var startX = (W - (perRow * sw)) / 2 + sw / 2, startY = 96;
    for (var i = 0; i < left; i++) {
      var col = i % perRow, row = Math.floor(i / perRow);
      var x = startX + col * sw, y = startY + row * 34;
      ctx.save(); ctx.translate(x, y); ctx.rotate((i % 3 - 1) * .05);
      ctx.fillStyle = i >= left - taken && taken > 0 ? '#a3e635' : '#c9a227';
      ctx.fillRect(-2, -sh / 2, 4, sh);
      ctx.fillStyle = '#e8c95b'; ctx.beginPath(); ctx.arc(0, -sh / 2, 3, 0, 7); ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = left <= 4 ? '#f87171' : '#a3e635'; ctx.font = 'bold 40px sans-serif';
    ctx.fillText(left, W / 2, 300);
    ctx.fillStyle = '#8fae9e'; ctx.font = '13px sans-serif'; ctx.fillText(msg, W / 2, 340);
    // 三个操作按钮
    for (var k = 1; k <= 3; k++) {
      var bx = W / 2 - 110 + (k - 1) * 80, by = 390;
      ctx.fillStyle = 'rgba(34,197,94,.14)'; ctx.fillRect(bx, by, 68, 48);
      ctx.strokeStyle = 'rgba(163,230,53,.5)'; ctx.strokeRect(bx + .5, by + .5, 67, 47);
      ctx.fillStyle = '#eafff2'; ctx.font = 'bold 22px sans-serif'; ctx.fillText('取 ' + k, bx + 34, by + 24);
    }
  }
  document.addEventListener('keydown', function (e) { if (['1', '2', '3'].indexOf(e.key) >= 0) take(Number(e.key)); });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    if (y >= 390 && y <= 438) for (var k = 1; k <= 3; k++) {
      var bx = W / 2 - 110 + (k - 1) * 80;
      if (x >= bx && x <= bx + 68) { take(k); return; }
    }
  });
  $('newBtn').addEventListener('click', start); $('ovAgain').addEventListener('click', start);
  hud(); draw();
})();
