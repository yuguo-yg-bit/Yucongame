(function () {
  'use strict';
  var ID = 'ski-run';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var px = W / 2, obstacles = [], score = 0, over = false, raf = 0, last = 0, speed = 3.2, tick = 0, left = false, right = false;

  function hud() { $('score').textContent = Math.floor(score); $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    px = W / 2; obstacles = []; score = 0; over = false; speed = 3.2; tick = 0;
    left = false; right = false;
    $('overlay').classList.add('hidden'); hud();
    if (raf) cancelAnimationFrame(raf);
    last = performance.now(); raf = requestAnimationFrame(loop);
  }
  function spawn() {
    var r = 12 + Math.random() * 13;
    obstacles.push({ x: r + Math.random() * (W - 2 * r), y: -r - 6, r: r, tree: Math.random() > .4 });
  }
  function update(dt) {
    var d = left ? -260 : (right ? 260 : 0);
    px = Math.max(20, Math.min(W - 20, px + d * dt));
    tick += dt;
    if (tick > Math.max(.45, .95 - score / 4000)) { tick = 0; spawn(); }
    speed = 3.2 + Math.min(4, score / 500);
    score += speed * dt * 2.2;
    obstacles.forEach(function (o) { o.y += speed * 60 * dt; });
    obstacles = obstacles.filter(function (o) { return o.y < H + 30; });
    for (var i = 0; i < obstacles.length; i++) {
      var o = obstacles[i], dx = px - o.x, dy = (H - 52) - o.y;
      if (Math.abs(dx) < o.r + 11 && Math.abs(dy) < o.r + 16) { finish(); return; }
    }
  }
  function draw() {
    ctx.fillStyle = '#e8f3ec'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(120,160,135,.15)';
    for (var i = 0; i < 26; i++) {
      var y = ((i * 60 + score * 2) % (H + 60)) - 30;
      ctx.fillRect(W / 2 - 1, y, 2, 26);
    }
    obstacles.forEach(function (o) {
      if (o.tree) {
        ctx.fillStyle = '#2f7d4f';
        ctx.beginPath(); ctx.moveTo(o.x, o.y - o.r * 1.5); ctx.lineTo(o.x - o.r, o.y + o.r); ctx.lineTo(o.x + o.r, o.y + o.r); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#6b4a2f'; ctx.fillRect(o.x - 3, o.y + o.r - 2, 6, 8);
      } else {
        ctx.fillStyle = '#7c8b83'; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 7); ctx.fill();
      }
    });
    // skier
    ctx.fillStyle = '#dc2626';
    ctx.beginPath(); ctx.moveTo(px, H - 78); ctx.lineTo(px - 15, H - 34); ctx.lineTo(px + 15, H - 34); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1f2937'; ctx.fillRect(px - 16, H - 38, 32, 6);
    ctx.fillStyle = '#f4c95d'; ctx.beginPath(); ctx.arc(px, H - 86, 9, 0, 7); ctx.fill();
    ctx.fillStyle = '#065f46'; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('距离 ' + Math.floor(score) + ' m', 10, 24);
  }
  function loop(now) {
    var dt = Math.min(.04, (now - last) / 1000); last = now;
    if (!over) { update(dt); draw(); hud(); raf = requestAnimationFrame(loop); }
  }
  function finish() {
    over = true; cancelAnimationFrame(raf);
    var s = Math.floor(score), isNew = YG.best(ID, s);
    $('ovTitle').textContent = '撞上障碍！';
    $('ovText').textContent = '滑行 ' + s + ' 米 · 得分 ' + s + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function bind(id, key) {
    var el = $(id);
    el.addEventListener('pointerdown', function (e) { e.preventDefault(); if (key === 'left') left = true; else right = true; });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (t) {
      el.addEventListener(t, function () { if (key === 'left') left = false; else right = false; });
    });
  }
  bind('btnL', 'left'); bind('btnR', 'right');
  cv.addEventListener('pointerdown', function (e) { e.preventDefault(); var r = cv.getBoundingClientRect(); px = (e.clientX - r.left) * W / r.width; });
  cv.addEventListener('pointermove', function (e) {
    if (e.buttons === 1) { var r = cv.getBoundingClientRect(); px = (e.clientX - r.left) * W / r.width; }
  });
  document.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') left = true;
    else if (k === 'arrowright' || k === 'd') right = true;
    else return;
    e.preventDefault();
  });
  document.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') left = false;
    else if (k === 'arrowright' || k === 'd') right = false;
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); start();
})();
