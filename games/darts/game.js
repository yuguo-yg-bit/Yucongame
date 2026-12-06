(function () {
  'use strict';
  var ID = 'darts';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('dartsCanvas'), ctx = cv.getContext('2d'), W = 480, H = 440;
  var tx = W / 2, ty = H / 2, dir = 1, score = 0, hits = 0, running = false, left = 60, tick = 0, raf = 0, darts = [], keyX = W / 2, keyY = H / 2, useKey = false;

  function hud() { $('score').textContent = score; $('hits').textContent = hits; $('best').textContent = YG.best(ID) || '--'; }
  function start() {
    score = 0; hits = 0; left = 60; darts = []; running = true; dir = 1; useKey = false;
    $('overlay').classList.add('hidden'); hud(); clearInterval(tick);
    tick = setInterval(function () { if (!running) return; left--; if (left <= 0) end(); }, 1000);
  }
  function end() {
    running = false; clearInterval(tick);
    var isNew = YG.best(ID, score);
    $('ovTitle').textContent = '时间到！'; $('ovText').textContent = '命中 ' + hits + ' 镖，得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function throwAt(x, y) {
    if (!running) return;
    var dx = x - tx, dy = y - ty, d = Math.sqrt(dx * dx + dy * dy);
    var pts = d < 18 ? 50 : d < 42 ? 25 : d < 78 ? 12 : d < 118 ? 6 : 0;
    score += pts; if (pts > 0) { hits++; YG.tone(500 + pts * 8, .09, 'sine', .07); } else YG.bad();
    darts.push({ x: x, y: y, life: 1 }); hud();
  }
  function loop() {
    raf = requestAnimationFrame(loop);
    if (running) { tx += dir * 1.6; if (tx > W - 90) dir = -1; if (tx < 90) dir = 1; ty = H / 2 + Math.sin(Date.now() / 900) * 40; }
    var i; for (i = darts.length - 1; i >= 0; i--) { darts[i].life -= .012; if (darts[i].life <= 0) darts.splice(i, 1); }
    draw();
  }
  function ring(r, color) { ctx.strokeStyle = color; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(tx, ty, r, 0, 7); ctx.stroke(); }
  function draw() {
    ctx.fillStyle = '#08160f'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#6b1f1f'; ctx.beginPath(); ctx.arc(tx, ty, 132, 0, 7); ctx.fill();
    ctx.fillStyle = '#0c2016'; ctx.beginPath(); ctx.arc(tx, ty, 118, 0, 7); ctx.fill();
    ring(118, '#1c7a45'); ring(78, '#f4c95d'); ring(42, '#dc2626'); ring(18, '#facc15');
    ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(tx, ty, 7, 0, 7); ctx.fill();
    for (var s = 0; s < 20; s++) {
      var a = s * Math.PI / 10; ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(tx + Math.cos(a) * 18, ty + Math.sin(a) * 18); ctx.lineTo(tx + Math.cos(a) * 118, ty + Math.sin(a) * 118); ctx.stroke();
    }
    darts.forEach(function (d) {
      ctx.globalAlpha = Math.max(0, d.life); ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - 12, d.y + 20); ctx.stroke();
      ctx.fillStyle = '#a3e635'; ctx.beginPath(); ctx.arc(d.x, d.y, 3, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    });
    if (useKey) { ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(keyX, keyY, 10, 0, 7); ctx.stroke(); }
    ctx.fillStyle = '#8fae9e'; ctx.font = '13px sans-serif'; ctx.fillText('剩余 ' + left + ' 秒', 12, 22);
  }
  cv.addEventListener('pointerdown', function (e) { var r = cv.getBoundingClientRect(); throwAt((e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H); });
  document.addEventListener('keydown', function (e) {
    if (!running) return; useKey = true;
    if (e.key === 'ArrowLeft') { keyX = Math.max(10, keyX - 14); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { keyX = Math.min(W - 10, keyX + 14); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { keyY = Math.max(10, keyY - 14); e.preventDefault(); }
    else if (e.key === 'ArrowDown') { keyY = Math.min(H - 10, keyY + 14); e.preventDefault(); }
    else if (e.key === ' ' || e.key === 'Enter') { throwAt(keyX, keyY); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', start);
  $('ovAgain').addEventListener('click', start);
  hud(); loop();
})();
