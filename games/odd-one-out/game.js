/* 火眼金睛 · 找出不同的图标，限时挑战 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var KEY = 'odd-one-out';
  var SETS = [
    ['🍎', '🍏'], ['😀', '😃'], ['🐶', '🐕'], ['⭐', '🌟'], ['🌸', '🌺'], ['🚗', '🚙'],
    ['🍋', '🍊'], ['🐱', '🐈'], ['⚽', '🏀'], ['🎈', '🎀'], ['📚', '📖'], ['🍇', '🫐']
  ];
  var rows = 4, cols = 4, cellW = W / cols, cellH = 74, top = 120;
  var score = 0, combo = 0, target = -1, base = '', odd = '', timeLeft = 0, running = false, raf = 0, last = 0, round = 0;

  function hud() { $('score').textContent = score; $('extra').textContent = combo; $('best').textContent = YG.best(KEY) || '--'; }
  function start() {
    score = 0; combo = 0; round = 0; running = true;
    $('overlay').classList.add('hidden'); $('ctrl').classList.add('hidden');
    $('hint').textContent = '点击那个和其他图标不一样的 · 连对有加成'; hud(); next(); last = performance.now();
    raf = requestAnimationFrame(loop);
  }
  function next() {
    var s = SETS[YG.randInt(SETS.length)];
    base = s[0]; odd = s[1];
    if (Math.random() < .5) { var t = base; base = odd; odd = t; }
    target = YG.randInt(rows * cols); round++; timeLeft = Math.max(2.6, 5.2 - round * .1);
    draw();
  }
  function end() {
    running = false;
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = '时间到';
    $('ovText').textContent = '得分 ' + score + ' · 答对 ' + round + ' 轮' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud(); YG.bad();
  }
  function loop(ts) {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    timeLeft -= dt;
    if (timeLeft <= 0) { end(); return; }
    draw();
  }
  function draw() {
    ctx.fillStyle = '#07120d'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(163,230,53,.12)'; ctx.fillRect(0, 96, W, 8);
    ctx.fillStyle = '#a3e635'; ctx.fillRect(0, 96, W * Math.max(0, timeLeft / 5.2), 8);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#86efac'; ctx.font = '15px sans-serif';
    ctx.fillText('找出不一样的图标', W / 2, 56);
    ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif';
    ctx.fillText('第 ' + round + ' 轮 · 剩余 ' + timeLeft.toFixed(1) + 's', W / 2, 78);
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      var i = r * cols + c, x = c * cellW, y = top + r * cellH;
      ctx.fillStyle = 'rgba(255,255,255,.035)'; ctx.fillRect(x + 4, y + 4, cellW - 8, cellH - 8);
      ctx.strokeStyle = 'rgba(74,222,128,.16)'; ctx.strokeRect(x + 4.5, y + 4.5, cellW - 9, cellH - 9);
      ctx.font = '34px sans-serif'; ctx.fillStyle = '#e9f7ef';
      ctx.fillText(i === target ? odd : base, x + cellW / 2, y + cellH / 2);
    }
  }
  function tap(e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    var c = Math.floor(x / cellW), rr = Math.floor((y - top) / cellH);
    if (c < 0 || c >= cols || rr < 0 || rr >= rows) return;
    var i = rr * cols + c;
    if (i === target) {
      combo++; score += 20 + Math.min(60, combo * 5); timeLeft = Math.min(5.2, timeLeft + .5);
      YG.good(); hud(); next();
    } else {
      combo = 0; score = Math.max(0, score - 10); timeLeft -= .8; YG.bad(); hud();
    }
  }
  cv.addEventListener('pointerdown', tap);
  $('newBtn').addEventListener('click', start); $('ovAgain').addEventListener('click', start);
  hud(); draw();
})();
