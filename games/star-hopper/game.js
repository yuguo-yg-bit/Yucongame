
(function () {
  'use strict';
  var ID = 'star-hopper';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var score = 0, running = false, raf = 0, last = 0, bestAtStart = 0;
  var me, plats = [], stars = [], camY = 0, high = 0, keys = {};
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = Math.round(high) + 'm';
  }
  function finish() {
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '掉落结束';
    $('ovText').textContent = '最高 ' + Math.round(high) + 'm，得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function addPlatforms() {
    // 一次性预生成足够高的平台，避免动态生成造成断层
    for (var y = 510; y > -2200; y -= 80 + Math.random() * 28) {
      var x = 20 + Math.random() * 330;
      plats.push({ x: x, y: y, w: 92 + Math.random() * 46 });
      if (Math.random() < .4) stars.push({ x: x + 35, y: y - 30, got: false });
    }
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true;
    me = { x: 240, y: 560, vy: -12, vx: 0 }; camY = 0; high = 0; keys = {};
    plats = [{ x: 190, y: 600, w: 110 }]; stars = [];
    addPlatforms(); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.035, (now - last) / 1000); last = now;
    me.vx = 0;
    if (keys.left) me.vx = -230; if (keys.right) me.vx = 230;
    me.x += me.vx * dt;
    if (me.x < 12) me.x = 12; if (me.x > 468) me.x = 468;
    me.vy += 760 * dt;
    me.y += me.vy * dt;
    if (me.vy > 0) {
      for (var i = 0; i < plats.length; i++) {
        var p = plats[i];
        if (me.x + 12 > p.x && me.x - 12 < p.x + p.w && me.y + 12 >= p.y && me.y + 12 <= p.y + 18 && me.vy > 0) {
          me.y = p.y - 12; me.vy = -11.5; YG.tone(480, .06, 'sine', .04);
          break;
        }
      }
    }
    stars.forEach(function (s) {
      if (!s.got && Math.hypot(s.x - me.x, s.y - me.y) < 26) { s.got = true; score += 30; YG.good(); }
    });
    var h = Math.max(0, (600 - me.y));
    if (h > high) { high = h; score = Math.max(score, Math.round(high / 4)); }
    var targetCam = Math.max(0, 340 - me.y);
    camY += (targetCam - camY) * Math.min(1, dt * 4);
    if (me.y > 640 + camY) { finish(); return; }
    hud(); draw();
    raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, 480, 640);
    c.strokeStyle = 'rgba(74,222,128,.07)';
    for (var gx = 0; gx < 480; gx += 40) { c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, 640); c.stroke(); }
    c.save(); c.translate(0, camY);
    plats.forEach(function (p) {
      c.fillStyle = '#1e6b3f'; c.fillRect(p.x, p.y, p.w, 14);
      c.fillStyle = '#a3e635'; c.fillRect(p.x, p.y, p.w, 4);
    });
    stars.forEach(function (s) {
      if (s.got) return;
      c.fillStyle = '#f4c95d'; c.font = '22px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('⭐', s.x, s.y + Math.sin(Date.now() / 300) * 3);
    });
    c.fillStyle = '#22c55e'; c.beginPath(); c.arc(me.x, me.y, 12, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#e9f7ef'; c.beginPath(); c.arc(me.x - 4, me.y - 3, 2.5, 0, Math.PI * 2); c.arc(me.x + 4, me.y - 3, 2.5, 0, Math.PI * 2); c.fill();
    c.restore();
    c.fillStyle = '#e9f7ef'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'top';
    c.fillText('高度 ' + Math.round(high) + 'm · 星星 +30', 12, 12);
  }
  function bind(id, key) {
    var el = $(id);
    el.addEventListener('pointerdown', function (e) { keys[key] = true; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { el.addEventListener(ev, function () { keys[key] = false; }); });
  }
  bind('mLeft', 'left'); bind('mRight', 'right');
  $('mJump').addEventListener('click', function () { if (running && me.vy > 0) me.vy = -9; });
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keys.left = true;
    else if (k === 'arrowright' || k === 'd') keys.right = true;
    else if (e.key === ' ' && running && me.vy > 0) me.vy = -9;
    else return;
    e.preventDefault();
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keys.left = false;
    else if (k === 'arrowright' || k === 'd') keys.right = false;
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  me = { x: 240, y: 560, vy: 0 }; plats = [{ x: 190, y: 600, w: 110 }]; stars = []; addPlatforms(); hud(); draw();
})();
