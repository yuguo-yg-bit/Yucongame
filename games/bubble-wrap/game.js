/* 捏泡泡乐 · 限时捏破全部泡泡 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var KEY = 'bubble-wrap';
  var COLS = 7, ROWS = 7, TOP = 90, CELLW = W / COLS, CELLH = 58;
  var popped = [], total = 0, score = 0, level = 1, timeLeft = 0, combo = 0;
  var running = false, raf = 0, last = 0, popAnim = [];

  function hud() { $('score').textContent = score; $('extra').textContent = total - popped.filter(Boolean).length; $('best').textContent = YG.best(KEY) || '--'; }
  function start() {
    score = 0; level = 1; combo = 0; build(); running = true;
    $('overlay').classList.add('hidden'); $('ctrl').classList.add('hidden');
    $('hint').textContent = '点破所有泡泡 · 连捏有加分'; hud(); last = performance.now(); raf = requestAnimationFrame(loop);
  }
  function build() {
    popped = new Array(COLS * ROWS).fill(false); popAnim = []; total = COLS * ROWS;
    timeLeft = Math.max(8, 20 - level * 1.2);
  }
  function end(win) {
    running = false;
    if (win) score += Math.round(timeLeft * 10);
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = win ? '全部捏破！' : '时间到';
    $('ovText').textContent = '得分 ' + score + ' · 通过 ' + (level - 1) + ' 关' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
    win ? YG.good() : YG.bad();
  }
  function loop(ts) {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    timeLeft -= dt;
    if (timeLeft <= 0) { end(false); return; }
    popAnim.forEach(function (a) { a.t -= dt; });
    popAnim = popAnim.filter(function (a) { return a.t > 0; });
    draw();
  }
  function draw() {
    ctx.fillStyle = '#07120d'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(163,230,53,.12)'; ctx.fillRect(0, 74, W, 7);
    ctx.fillStyle = '#a3e635'; ctx.fillRect(0, 74, W * Math.max(0, timeLeft / 20), 7);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#86efac'; ctx.font = '15px sans-serif'; ctx.fillText('第 ' + level + ' 关 · 剩余 ' + popped.filter(function (p) { return !p; }).length + ' 个', W / 2, 38);
    var colors = ['#86efac', '#a3e635', '#4ade80', '#f4c95d', '#7dd3fc', '#f9a8d4'];
    for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) {
      var i = r * COLS + c, x = c * CELLW + CELLW / 2, y = TOP + r * CELLH + CELLH / 2;
      var anim = popAnim.find(function (a) { return a.i === i; });
      if (popped[i] && !anim) {
        ctx.fillStyle = 'rgba(255,255,255,.04)'; ctx.beginPath(); ctx.arc(x, y, 16, 0, 7); ctx.fill();
        continue;
      }
      var radius = anim ? 8 + (1 - anim.t / .25) * 18 : 19;
      var grad = ctx.createRadialGradient(x - 6, y - 7, 2, x, y, radius);
      grad.addColorStop(0, '#eafff2'); grad.addColorStop(.4, colors[i % colors.length]); grad.addColorStop(1, '#14532d');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(x, y, radius, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(163,230,53,.5)'; ctx.lineWidth = 1; ctx.stroke();
      if (anim) { ctx.globalAlpha = anim.t / .25; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, radius + 4, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; }
    }
    ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif'; ctx.fillText(timeLeft.toFixed(1) + 's', W / 2, H - 12);
  }
  function tap(e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    var c = Math.floor(x / CELLW), rr = Math.floor((y - TOP) / CELLH);
    if (c < 0 || c >= COLS || rr < 0 || rr >= ROWS) return;
    var i = rr * COLS + c;
    if (popped[i]) return;
    popped[i] = true; combo++; score += 8 + Math.min(10, combo); popAnim.push({ i: i, t: .25 });
    YG.tone(300 + (i % 8) * 40, .06, 'sine', .05); hud();
    if (popped.every(Boolean)) { level++; score += 120; YG.good(); build(); hud(); }
  }
  cv.addEventListener('pointerdown', tap);
  $('newBtn').addEventListener('click', start); $('ovAgain').addEventListener('click', start);
  hud(); draw();
})();
