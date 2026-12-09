(function () {
  'use strict';
  var ID = 'whack-shape';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  var SHAPES = ['🔺','🔵','🟨','🟩','⭐'];
  var NAMES = ['三角','圆形','方块','绿块','星星'];
  var R = 2, C = 3, CS = 110, OX = 115, OY = 90;
  var holes = [], target = 0, timeLeft = 45, combo = 0, spawnT = 0, popT = 0;

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = Math.ceil(timeLeft) + 's';
  }
  function addScore(n) { score = Math.max(0, score + n); hud(); }
  function finish(title, text) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '时间到');
    $('ovText').textContent = (text || '') + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function reset() {
    holes = [];
    for (var i = 0; i < R; i++) for (var j = 0; j < C; j++) holes.push({ i: i, j: j, shape: -1, t: 0 });
    target = YG.randInt(SHAPES.length); timeLeft = 45; combo = 0; spawnT = 0; popT = 0;
  }
  function pop() {
    // 随机一个洞冒出目标或干扰图形
    var h = holes[YG.randInt(holes.length)];
    h.shape = Math.random() < .6 ? target : YG.randInt(SHAPES.length);
    h.t = Math.max(.7, 1.3 - timeLeft * .008);
  }
  function whack(idx) {
    var h = holes[idx];
    if (!running || h.shape < 0) return;
    if (h.shape === target) { combo++; addScore(10 + combo * 2); YG.note(h.shape); h.shape = -1; }
    else { combo = 0; score = Math.max(0, score - 6); YG.bad(); h.shape = -1; hud(); }
  }
  function update(dt) {
    timeLeft -= dt; spawnT += dt;
    if (spawnT > .55) { spawnT = 0; pop(); }
    if (popT > 0) popT -= dt;
    holes.forEach(function (h) { if (h.shape >= 0) { h.t -= dt; if (h.t <= 0) { h.shape = -1; combo = 0; } } });
    if (timeLeft <= 0) finish('时间到', '45 秒敲图形结束');
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    holes.forEach(function (h, idx) {
      var x = OX + h.j * CS, y = OY + h.i * CS;
      c.fillStyle = '#0e2b1c'; c.beginPath(); c.ellipse(x + CS / 2, y + CS / 2 + 12, CS * .4, 16, 0, 0, Math.PI * 2); c.fill();
      if (h.shape >= 0) {
        c.fillStyle = h.shape === target ? 'rgba(163,230,53,.22)' : 'rgba(255,255,255,.08)';
        c.beginPath(); c.ellipse(x + CS / 2, y + CS / 2 - 6, CS * .36, CS * .36, 0, 0, Math.PI * 2); c.fill();
        c.font = '44px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(SHAPES[h.shape], x + CS / 2, y + CS / 2 - 6);
      }
    });
    c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(0, 0, W, 60);
    c.fillStyle = '#f4c95d'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('敲这个 → ' + SHAPES[target] + ' ' + NAMES[target], 14, 18);
    c.fillStyle = '#a3e635'; c.font = 'bold 12px sans-serif'; c.fillText('连击 ×' + combo + ' · 剩余 ' + Math.ceil(timeLeft) + 's', 14, 42);
  }
  function frame(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now; update(dt); draw();
    raf = requestAnimationFrame(frame);
  }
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
    var j = Math.floor((x - OX) / CS), i = Math.floor((y - OY) / CS);
    if (i >= 0 && i < R && j >= 0 && j < C) whack(i * C + j);
  });
  reset(); hud(); draw();
})();
