/* 极速数数 · 快速数出指定图标数量 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var KEY = 'count-rush';
  var EMOJIS = ['🍎', '🍌', '🍇', '🍓', '🌸', '⭐', '🐶', '🐱', '🚗', '⚽'];
  var score = 0, combo = 0, round = 0, target = '', targetCount = 0, icons = [], timeLeft = 0;
  var running = false, raf = 0, last = 0, options = [], correctIdx = 0;

  function hud() { $('score').textContent = score; $('extra').textContent = combo; $('best').textContent = YG.best(KEY) || '--'; }
  function start() {
    score = 0; combo = 0; round = 0; running = true;
    $('overlay').classList.add('hidden'); $('ctrl').classList.add('hidden');
    $('hint').textContent = '数出指定图标有几个 · 点击正确答案'; hud(); next(); last = performance.now();
    raf = requestAnimationFrame(loop);
  }
  function next() {
    round++;
    target = EMOJIS[YG.randInt(EMOJIS.length)];
    var other = EMOJIS[YG.randInt(EMOJIS.length)];
    while (other === target) other = EMOJIS[YG.randInt(EMOJIS.length)];
    icons = [];
    var n = 12 + YG.randInt(12), m = 6 + YG.randInt(8);
    for (var i = 0; i < n; i++) icons.push({ e: target, x: 20 + Math.random() * (W - 40), y: 90 + Math.random() * 250 });
    for (var j = 0; j < m; j++) icons.push({ e: other, x: 20 + Math.random() * (W - 40), y: 90 + Math.random() * 250 });
    YG.shuffle(icons);
    targetCount = n;
    options = [n - 2, n - 1, n, n + 1, n + 2].filter(function (v) { return v >= 0; });
    YG.shuffle(options);
    correctIdx = options.indexOf(n);
    timeLeft = Math.max(4, 8 - round * .2);
    draw();
  }
  function end() {
    running = false;
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = '时间到';
    $('ovText').textContent = '得分 ' + score + ' · 完成 ' + round + ' 轮' + (isNew ? ' 🎉 新纪录！' : '');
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
    ctx.fillStyle = 'rgba(163,230,53,.12)'; ctx.fillRect(0, 76, W, 7);
    ctx.fillStyle = '#a3e635'; ctx.fillRect(0, 76, W * Math.max(0, timeLeft / 8), 7);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#86efac'; ctx.font = '17px sans-serif';
    ctx.fillText('数一数有几个 ' + target + ' ？', W / 2, 40);
    icons.forEach(function (o) { ctx.font = '26px sans-serif'; ctx.fillText(o.e, o.x, o.y); });
    var bw = 66, gap = 8, total = options.length * bw + (options.length - 1) * gap;
    var sx = (W - total) / 2, by = 440;
    options.forEach(function (v, i) {
      var x = sx + i * (bw + gap);
      ctx.fillStyle = 'rgba(34,197,94,.12)'; ctx.fillRect(x, by, bw, 52);
      ctx.strokeStyle = 'rgba(163,230,53,.45)'; ctx.strokeRect(x + .5, by + .5, bw - 1, 51);
      ctx.fillStyle = '#eafff2'; ctx.font = 'bold 22px sans-serif'; ctx.fillText(v, x + bw / 2, by + 26);
    });
    ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif'; ctx.fillText('第 ' + round + ' 轮 · ' + timeLeft.toFixed(1) + 's', W / 2, 522);
  }
  function tap(e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    var bw = 66, gap = 8, total = options.length * bw + (options.length - 1) * gap;
    var sx = (W - total) / 2, by = 440;
    if (y < by || y > by + 52) return;
    for (var i = 0; i < options.length; i++) {
      if (x >= sx + i * (bw + gap) && x <= sx + i * (bw + gap) + bw) {
        if (i === correctIdx) { combo++; score += 30 + Math.min(50, combo * 4); YG.good(); next(); }
        else { combo = 0; score = Math.max(0, score - 15); timeLeft -= .8; YG.bad(); hud(); }
        return;
      }
    }
  }
  cv.addEventListener('pointerdown', tap);
  $('newBtn').addEventListener('click', start); $('ovAgain').addEventListener('click', start);
  hud(); draw();
})();
