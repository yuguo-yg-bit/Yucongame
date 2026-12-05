(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('jumpCanvas'), ctx = cv.getContext('2d');
  var W = 400, H = 520, player = { x: 100, y: 400, vy: 0 }, platforms = [], score = 0, combo = 0, charging = false, charge = 0, state = 'ready', raf = 0, last = 0, camY = 0;

  function hud() { $('score').textContent = score; $('combo').textContent = combo; $('best').textContent = YG.best('jump_best') || '--'; }
  function addPlatform() {
    var lastP = platforms[platforms.length - 1];
    var gap = 90 + Math.random() * 70, w = 60 + Math.random() * 50;
    var x = lastP ? Math.max(10, Math.min(W - w - 10, lastP.x + (Math.random() - .35) * 150)) : 70;
    platforms.push({ x: x, y: lastP ? lastP.y - gap : 430, w: w });
  }
  function reset() {
    platforms = []; addPlatform();
    player.x = platforms[0].x + platforms[0].w / 2; player.y = platforms[0].y - 16; player.vy = 0;
    score = 0; combo = 0; charge = 0; charging = false; camY = 0; state = 'playing';
    $('overlay').classList.add('hidden'); hud(); last = performance.now();
  }
  function jump() {
    if (state !== 'playing' || !charging) return;
    charging = false; player.vy = -(5 + charge * 9); YG.tone(300 + charge * 400, .15, 'triangle', .07); charge = 0;
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.033, (ts - last) / 1000 || 0); last = ts;
    if (state === 'playing') {
      if (charging) charge = Math.min(1, charge + dt * 1.3);
      player.vy += 22 * dt; player.y += player.vy * dt;
      var target = Math.max(0, player.y - H * .55); camY += (target - camY) * Math.min(1, dt * 4);
      if (player.vy > 0) {
        for (var i = 0; i < platforms.length; i++) {
          var p = platforms[i];
          if (player.x >= p.x - 4 && player.x <= p.x + p.w + 4 && player.y >= p.y - 18 && player.y <= p.y + 2 && player.y - player.vy * dt < p.y) {
            var center = p.x + p.w / 2, dist = Math.abs(player.x - center);
            if (dist < 12) { combo++; score += 2 + combo; } else { combo = 0; score += 1; }
            player.y = p.y - 16; player.vy = 0;
            while (platforms.length < 12) addPlatform();
            if (platforms.length > 14) platforms.shift();
            hud(); YG.click(); break;
          }
        }
      }
      if (player.y - camY > H + 40) over();
    }
    draw();
  }
  function over() {
    state = 'over'; var isNew = YG.best('jump_best', score);
    $('ovTitle').textContent = '掉下去了'; $('ovText').textContent = '得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); YG.bad();
  }
  function draw() {
    ctx.fillStyle = '#08170f'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(0, -camY);
    ctx.fillStyle = 'rgba(163,230,53,.05)';
    for (var y = 0; y < 1200; y += 60) ctx.fillRect(0, y, W, 1);
    for (var i = 0; i < platforms.length; i++) {
      var p = platforms[i];
      ctx.fillStyle = i === 0 ? '#22c55e' : '#1a5d37';
      ctx.beginPath(); ctx.roundRect(p.x, p.y, p.w, 14, 6); ctx.fill();
      ctx.fillStyle = '#a3e635'; ctx.fillRect(p.x + p.w / 2 - 2, p.y - 2, 4, 4);
    }
    ctx.fillStyle = '#7dd3fc'; ctx.beginPath(); ctx.arc(player.x, player.y, 13, 0, 7); ctx.fill();
    ctx.fillStyle = '#04150d'; ctx.beginPath(); ctx.arc(player.x - 4, player.y - 3, 2, 0, 7); ctx.arc(player.x + 4, player.y - 3, 2, 0, 7); ctx.fill();
    if (charging) {
      ctx.strokeStyle = '#f4c95d'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(player.x, player.y, 22, -Math.PI / 2, -Math.PI / 2 + charge * Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
    ctx.fillStyle = 'rgba(233,247,239,.6)'; ctx.font = '600 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('按住蓄力 · 松开起跳', W / 2, 24);
  }
  function down() { if (state !== 'playing') return; charging = true; charge = 0; }
  cv.addEventListener('pointerdown', down);
  cv.addEventListener('pointerup', jump);
  document.addEventListener('keydown', function (e) { if (e.code === 'Space') { e.preventDefault(); down(); } });
  document.addEventListener('keyup', function (e) { if (e.code === 'Space') { e.preventDefault(); jump(); } });
  $('newBtn').addEventListener('click', reset);
  $('ovAgain').addEventListener('click', reset);
  hud(); raf = requestAnimationFrame(loop);
})();
