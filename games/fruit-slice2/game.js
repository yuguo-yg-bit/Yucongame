(function () {
  'use strict';
  var ID = 'fruit-slice2';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  var FRUITS = [{ n:'🍉',c:'#4ade80'},{n:'🍊',c:'#fb923c'},{n:'🍎',c:'#f87171'},{n:'🍇',c:'#c084fc'},{n:'🍍',c:'#facc15'}];
  var items = [], spawnT = 0, lives = 3, timeLeft = 60, combo = 0, comboT = 0;
  var slicing = false, sx = 0, sy = 0;

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '♥' + lives + ' ' + Math.ceil(timeLeft) + 's';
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
  function spawn() {
    var bomb = Math.random() < .18;
    var f = FRUITS[YG.randInt(FRUITS.length)];
    items.push({
      x: 60 + Math.random() * (W - 120), y: H + 30,
      vx: (Math.random() - .5) * 120, vy: -(360 + Math.random() * 160),
      bomb: bomb, ic: bomb ? '💣' : f.n, cut: false, rot: 0
    });
  }
  function slice(it) {
    if (it.cut) return;
    it.cut = true;
    if (it.bomb) { lives--; combo = 0; YG.bad(); if (lives <= 0) finish('切到炸弹', '三条命用尽'); }
    else {
      combo++; comboT = .6;
      addScore(10 + combo * 3); YG.note(YG.randInt(8));
    }
  }
  function update(dt) {
    timeLeft -= dt;
    spawnT += dt;
    if (spawnT > .5) { spawnT = 0; spawn(); }
    if (comboT > 0) { comboT -= dt; if (comboT <= 0) combo = 0; }
    for (var i = items.length - 1; i >= 0; i--) {
      var it = items[i];
      it.vy += 520 * dt; it.x += it.vx * dt; it.y += it.vy * dt; it.rot += dt * 4;
      if (slicing && !it.cut && it.y > 40 && it.y < H - 20) {
        // 点划随机切：靠近划动起点附近
        if (Math.abs(it.x - sx) < 200 && Math.abs(it.y - sy) < 200) slice(it);
      }
      if (it.y > H + 40) {
        if (!it.cut && !it.bomb) { lives--; combo = 0; if (lives <= 0) finish('漏掉水果', '三条命用尽'); }
        items.splice(i, 1);
      }
    }
    if (timeLeft <= 0 && running) finish('时间到', '60 秒连切结束');
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(74,222,128,.06)';
    for (var y = 0; y < H; y += 36) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    items.forEach(function (it) {
      c.save(); c.translate(it.x, it.y); c.rotate(it.rot);
      c.font = '34px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      if (it.cut && !it.bomb) { c.globalAlpha = .5; c.fillText('🍉', -8, 0); c.fillText('🍉', 8, 4); }
      else c.fillText(it.ic, 0, 0);
      c.restore();
    });
    if (slicing) {
      c.strokeStyle = 'rgba(163,230,53,.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + 80, sy + 40); c.stroke();
    }
    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, W, 28);
    c.fillStyle = '#a3e635'; c.font = 'bold 12px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('按住滑动切水果 · 连击 ×' + combo + ' · 命 ' + lives + ' · ' + Math.ceil(timeLeft) + 's', 12, 14);
  }
  function frame(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now; update(dt); draw();
    raf = requestAnimationFrame(frame);
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; lives = 3; combo = 0; timeLeft = 60; running = true;
    items = []; spawnT = 0; hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  function pos(e) { var r = cv.getBoundingClientRect(); sx = (e.clientX - r.left) * W / r.width; sy = (e.clientY - r.top) * H / r.height; }
  cv.addEventListener('pointerdown', function (e) { slicing = true; pos(e); e.preventDefault(); });
  cv.addEventListener('pointermove', function (e) { if (!slicing) return; pos(e); e.preventDefault(); });
  window.addEventListener('pointerup', function () { slicing = false; });
  reset(); hud(); draw();
  function reset() { items = []; }
})();
