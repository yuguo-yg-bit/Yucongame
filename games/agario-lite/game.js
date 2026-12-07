
(function () {
  'use strict';
  var ID = 'agario-lite';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var score = 0, running = false, raf = 0, last = 0, bestAtStart = 0;
  var me, dots = [], foes = [], left = 90, keys = {};
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = Math.round(me ? me.r : 10);
  }
  function finish() {
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '时间到 / 被吞噬';
    $('ovText').textContent = '最终体积 ' + Math.round(me.r) + '，得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function spawnDots() {
    dots = []; for (var i = 0; i < 60; i++) dots.push({ x: 20 + Math.random() * 680, y: 20 + Math.random() * 440, c: ['#a3e635', '#f4c95d', '#7dd3fc', '#f9a8d4'][YG.randInt(4)] });
  }
  function spawnFoes() {
    foes = [];
    var sizes = [14, 18, 22, 26, 30, 12, 16, 20];
    for (var i = 0; i < sizes.length; i++) foes.push({ x: 40 + Math.random() * 640, y: 40 + Math.random() * 400, r: sizes[i], vx: (Math.random() - .5) * 40, vy: (Math.random() - .5) * 40, c: ['#f87171', '#c084fc', '#60a5fa', '#fb923c'][i % 4] });
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; left = 90; keys = {};
    me = { x: 360, y: 240, r: 12, c: '#22c55e' };
    spawnDots(); spawnFoes(); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    left -= dt;
    var vx = 0, vy = 0;
    if (keys.left) vx -= 1; if (keys.right) vx += 1;
    if (keys.up) vy -= 1; if (keys.down) vy += 1;
    var l = Math.hypot(vx, vy) || 1;
    var spd = 165 - me.r * 1.2; if (spd < 70) spd = 70;
    me.x += vx / l * spd * dt; me.y += vy / l * spd * dt;
    me.x = Math.max(me.r, Math.min(720 - me.r, me.x));
    me.y = Math.max(me.r, Math.min(480 - me.r, me.y));
    dots.forEach(function (d) {
      if (Math.hypot(d.x - me.x, d.y - me.y) < me.r + 5) {
        me.r += .8; score += 5; YG.tone(600 + Math.random() * 200, .06, 'sine', .03);
        d.x = 20 + Math.random() * 680; d.y = 20 + Math.random() * 440;
      }
    });
    foes.forEach(function (f) {
      f.x += f.vx * dt; f.y += f.vy * dt;
      if (f.x < f.r || f.x > 720 - f.r) f.vx *= -1;
      if (f.y < f.r || f.y > 480 - f.r) f.vy *= -1;
      var d = Math.hypot(f.x - me.x, f.y - me.y);
      if (d < Math.max(f.r, me.r)) {
        if (me.r > f.r * 1.1) { me.r += f.r * .25; score += 40; f.r = 6; f.x = Math.random() * 720; f.y = Math.random() * 480; YG.good(); }
        else if (f.r > me.r * 1.1) { finish(); return; }
      }
    });
    score = Math.max(score, Math.round(me.r * 10 - 100));
    hud(); draw();
    if (left <= 0) { finish(); return; }
    raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, 720, 480);
    c.strokeStyle = 'rgba(74,222,128,.08)'; c.lineWidth = 1;
    for (var x = 0; x < 720; x += 40) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 480); c.stroke(); }
    for (var y = 0; y < 480; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(720, y); c.stroke(); }
    dots.forEach(function (d) { c.fillStyle = d.c; c.beginPath(); c.arc(d.x, d.y, 4, 0, Math.PI * 2); c.fill(); });
    function blob(o) {
      c.fillStyle = o.c; c.globalAlpha = .85; c.beginPath(); c.arc(o.x, o.y, o.r, 0, Math.PI * 2); c.fill();
      c.globalAlpha = 1; c.strokeStyle = '#e9f7ef'; c.lineWidth = 2; c.stroke();
      c.fillStyle = '#e9f7ef'; c.font = 'bold 12px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(Math.round(o.r), o.x, o.y);
    }
    foes.forEach(blob); blob(me);
    c.fillStyle = '#86efac'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'top';
    c.fillText('剩余 ' + Math.max(0, Math.ceil(left)) + 's', 12, 10);
  }
  function bind(id, key) {
    var el = $(id);
    el.addEventListener('pointerdown', function (e) { keys[key] = true; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { el.addEventListener(ev, function () { keys[key] = false; }); });
  }
  bind('mLeft', 'left'); bind('mRight', 'right'); bind('mFwd', 'up'); bind('mBack', 'down');
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'w' || k === 'arrowup') keys.up = true;
    else if (k === 's' || k === 'arrowdown') keys.down = true;
    else if (k === 'a' || k === 'arrowleft') keys.left = true;
    else if (k === 'd' || k === 'arrowright') keys.right = true;
    else return;
    e.preventDefault();
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'w' || k === 'arrowup') keys.up = false;
    else if (k === 's' || k === 'arrowdown') keys.down = false;
    else if (k === 'a' || k === 'arrowleft') keys.left = false;
    else if (k === 'd' || k === 'arrowright') keys.right = false;
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  me = { x: 360, y: 240, r: 12 }; spawnDots(); spawnFoes(); hud(); draw();
})();
