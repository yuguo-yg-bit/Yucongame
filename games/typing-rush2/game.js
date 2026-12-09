(function () {
  'use strict';
  var ID = 'typing-rush2';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  var LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', items = [], combo = 0, spawnT = 0, spawnEvery = 1.05, timeLeft = 90, speed = 34;

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = Math.max(0, Math.ceil(timeLeft)) + 's';
  }
  function addScore(n) { score = Math.max(0, score + n); hud(); }
  function finish(title, text) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '时间到');
    $('ovText').textContent = (text || '') + '　得分 ' + score + '　最高连击 ' + combo + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function spawn() {
    var x = 40 + Math.random() * (W - 80);
    items.push({ ch: LETTERS[YG.randInt(26)], x: x, y: -20, hit: 0 });
    spawnEvery = Math.max(.42, 1.05 - (90 - timeLeft) * .007);
  }
  function hit(ch) {
    var target = null, low = -1;
    for (var i = 0; i < items.length; i++) {
      if (items[i].ch === ch && items[i].y > low) { low = items[i].y; target = items[i]; }
    }
    if (target) {
      combo++; items.splice(items.indexOf(target), 1);
      addScore(10 + combo * 2); YG.note(YG.randInt(8));
    } else { combo = 0; YG.bad(); }
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; combo = 0; running = true;
    items = []; spawnT = 0; spawnEvery = 1.05; timeLeft = 90; speed = 34; hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  function update(dt) {
    timeLeft -= dt; speed = 34 + (90 - timeLeft) * .55;
    spawnT += dt;
    if (spawnT >= spawnEvery) { spawnT = 0; spawn(); }
    for (var i = items.length - 1; i >= 0; i--) {
      items[i].y += speed * dt;
      if (items[i].y > H + 20) { items.splice(i, 1); combo = 0; }
    }
    if (timeLeft <= 0) finish('时间到', '90 秒盲打结束');
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(74,222,128,.07)'; c.lineWidth = 1;
    for (var y = 0; y < H; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    items.forEach(function (it) {
      c.fillStyle = 'rgba(163,230,53,.14)'; c.beginPath(); c.arc(it.x, it.y, 20, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#a3e635'; c.lineWidth = 2; c.beginPath(); c.arc(it.x, it.y, 20, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#eafff2'; c.font = 'bold 20px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(it.ch, it.x, it.y + 1);
    });
    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, H - 30, W, 30);
    c.fillStyle = '#a3e635'; c.font = 'bold 13px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('连击 ×' + combo + ' · 按 A-Z 消除 · 别让字母掉出屏幕', 12, H - 15);
  }
  function frame(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now; update(dt); draw();
    raf = requestAnimationFrame(frame);
  }
  // 触屏：屏幕底部虚拟键盘（画布下半区映射 26 键，用左右分区简单命中）
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var k = e.key.toUpperCase();
    if (k.length === 1 && k >= 'A' && k <= 'Z') { hit(k); e.preventDefault(); }
  });
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) * W / r.width;
    var ch = LETTERS[Math.min(25, Math.floor(x / W * 26))];
    hit(ch); e.preventDefault();
  });
  hud(); draw();
})();
