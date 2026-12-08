(function () {
  'use strict';
  var ID = 'claw-machine';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  var TOYS = ['🧸', '🐻', '🐼', '🦊', '🐰', '🐸'];
  var score, running, raf, last, bestAtStart, clawX, clawY, state, caught, time, toys, keys, grabQueued;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = Math.max(0, Math.ceil(time));
  }
  function makeToys() {
    toys = [];
    for (var i = 0; i < 11; i++) toys.push({ x: 90 + Math.random() * 460, y: 320 + Math.random() * 100, ic: TOYS[YG.randInt(TOYS.length)], got: false });
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; time = 60;
    clawX = W / 2; clawY = 60; state = 'idle'; caught = null; keys = {}; grabQueued = false;
    makeToys(); hud(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function finish(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '时间到';
    $('ovText').textContent = msg + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); YG.best(ID, score); hud();
  }
  function grab() { if (running && state === 'idle') grabQueued = true; }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.04, (now - last) / 1000); last = now;
    time -= dt; if (time <= 0) { finish('60 秒结束。'); return; }
    if (state === 'idle') {
      if (keys.left) clawX -= 200 * dt; if (keys.right) clawX += 200 * dt;
      clawX = Math.max(70, Math.min(W - 70, clawX));
      if (grabQueued) { state = 'down'; YG.click(); }
    }
    grabQueued = false;
    if (state === 'down') {
      clawY += 260 * dt;
      if (clawY >= 370) {
        clawY = 370; state = 'up';
        var best = null, bd = 34;
        toys.forEach(function (t) { if (!t.got) { var d = Math.hypot(t.x - clawX, t.y - clawY); if (d < bd) { bd = d; best = t; } } });
        if (best) { best.got = true; caught = best; YG.good(); } else { YG.bad(); }
      }
    } else if (state === 'up') {
      clawY -= 260 * dt;
      if (clawY <= 60) {
        clawY = 60;
        if (caught) { score += 30; hud(); caught = null; }
        state = 'idle';
      }
    }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#081410'; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(163,230,53,.06)'; c.fillRect(60, 30, W - 120, 400);
    c.strokeStyle = 'rgba(74,222,128,.4)'; c.lineWidth = 3; c.strokeRect(60, 30, W - 120, 400);
    c.fillStyle = '#103524'; c.fillRect(80, 300, W - 160, 120);
    c.fillStyle = '#2a1a0c'; c.fillRect(440, 380, 80, 40);
    c.fillStyle = '#f4c95d'; c.font = 'bold 13px sans-serif'; c.textAlign = 'center'; c.fillText('出口', 480, 405);
    toys.forEach(function (t) { if (!t.got) { c.font = '34px sans-serif'; c.textAlign = 'center'; c.fillText(t.ic, t.x, t.y); } });
    c.strokeStyle = '#8fae9e'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(clawX, 30); c.lineTo(clawX, clawY); c.stroke();
    c.strokeStyle = '#a3e635'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(clawX - 16, clawY); c.lineTo(clawX - 22, clawY + 20); c.moveTo(clawX + 16, clawY); c.lineTo(clawX + 22, clawY + 20); c.stroke();
    if (caught) { c.font = '30px sans-serif'; c.textAlign = 'center'; c.fillText(caught.ic, clawX, clawY + 18); }
    c.fillStyle = '#f4c95d'; c.font = '13px sans-serif'; c.textAlign = 'left'; c.fillText('抓到 ' + (score / 30) + ' 只', 16, 24);
  }
  function bindHold(id, key) {
    var el = $(id);
    el.addEventListener('pointerdown', function (e) { keys[key] = true; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { el.addEventListener(ev, function () { keys[key] = false; }); });
  }
  bindHold('mLeft', 'left'); bindHold('mRight', 'right');
  $('mGrab').addEventListener('click', function () { YG.click(); grab(); });
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { keys.left = true; e.preventDefault(); }
    else if (k === 'arrowright' || k === 'd') { keys.right = true; e.preventDefault(); }
    else if (k === ' ') { grab(); e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keys.left = false;
    else if (k === 'arrowright' || k === 'd') keys.right = false;
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  score = 0; time = 60; clawX = W / 2; clawY = 60; makeToys(); hud(); draw();
})();