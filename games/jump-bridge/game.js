(function () {
  'use strict';
  var ID = 'jump-bridge';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  var frogX = 140, planks = [], speed = 150, scroll = 0, level = 1, dead = false;
  var WATER_Y = 150;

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
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '落水');
    $('ovText').textContent = (text || '') + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function makeRow(startX) {
    // 一行木板，随机留 1-2 个缺口
    var gapCount = level >= 3 ? 2 : 1, gap = YG.randInt(5);
    var row = [];
    for (var k = 0; k < 5; k++) if (k !== gap) row.push(k);
    // 第二缺口
    if (gapCount === 2) { var g2 = (gap + 2 + YG.randInt(3)) % 5; row = row.filter(function (k) { return k !== g2; }); }
    return { x: startX, slots: row, sunk: false, t: 0 };
  }
  function reset() {
    planks = []; frogX = 140; scroll = 0; dead = false; level = 1; speed = 150;
    for (var i = 0; i < 6; i++) planks.push(makeRow(180 + i * 96));
  }
  function jump() {
    if (!running || dead) return;
    // 判定青蛙当前所在列是否与最近木板对齐
    var near = null, best = 1e9;
    for (var i = 0; i < planks.length; i++) {
      var d = Math.abs(planks[i].x - frogX);
      if (d < best) { best = d; near = planks[i]; }
    }
    if (!near || best > 26) { YG.bad(); finish('踩空了', '没对准木板'); return; }
    var col = Math.round((frogX - near.x) / 20);
    var slotMatch = near.slots.some(function (k) { return Math.abs(k - col) <= 1; });
    if (near.sunk || !slotMatch) { YG.bad(); finish('踩空了', '这块木板已沉或不存在'); return; }
    near.sunk = true; YG.good(); addScore(20);
  }
  function update(dt) {
    scroll += speed * dt;
    var shift = speed * dt;
    planks.forEach(function (p) { p.x -= shift; if (p.sunk) p.t += dt; });
    // 补充新行
    var maxX = Math.max.apply(null, planks.map(function (p) { return p.x; }));
    if (maxX < W + 100) planks.push(makeRow(maxX + 96));
    planks = planks.filter(function (p) { return p.x > -80; });
    // 青蛙随屏幕前进（保持相对位置），检查是否踩在已沉木板 -> 落水
    frogX = 140 + Math.sin(scroll / 120) * 8;
    if (dead) return;
  }
  function draw() {
    c.fillStyle = '#0b2b3a'; c.fillRect(0, 0, W, H);
    // 水波
    c.strokeStyle = 'rgba(125,211,252,.12)'; c.lineWidth = 2;
    for (var y = WATER_Y; y < H; y += 26) { c.beginPath();
      for (var x = 0; x <= W; x += 12) { var yy = y + Math.sin((x + scroll) / 40 + y) * 4; if (x === 0) c.moveTo(x, yy); else c.lineTo(x, yy); }
      c.stroke(); }
    // 木板
    planks.forEach(function (p) {
      p.slots.forEach(function (k) {
        var bx = p.x + k * 20 - 40, sink = p.sunk ? Math.min(30, p.t * 60) : 0;
        c.fillStyle = p.sunk ? '#3a2a18' : '#8b5a2b'; c.fillRect(bx, WATER_Y - 8 + sink, 18, 16);
        c.strokeStyle = '#5c3a1a'; c.strokeRect(bx, WATER_Y - 8 + sink, 18, 16);
      });
    });
    // 青蛙
    c.fillStyle = '#4ade80'; c.beginPath(); c.arc(frogX, WATER_Y - 18, 14, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#0a1710'; c.beginPath(); c.arc(frogX - 5, WATER_Y - 20, 3, 0, Math.PI * 2); c.arc(frogX + 5, WATER_Y - 20, 3, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, W, 34);
    c.fillStyle = '#a3e635'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('空格 / 点击 跳跃到前方木板 · 踩过的木板会沉', 12, 17);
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
  window.addEventListener('keydown', function (e) { if (e.code === 'Space') { jump(); e.preventDefault(); } });
  cv.addEventListener('pointerdown', function (e) { jump(); e.preventDefault(); });
  reset(); hud(); draw();
})();
