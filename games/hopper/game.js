(function () {
  'use strict';
  var ID = 'hopper';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var score = 0, triesLeft = 10, combo = 0, running = false, raf, last;
  var hopperX, targetX, targetW, charge = 0, charging = false, phase = 'idle', hopT = 0, fromX, toX, result = '';

  function hud() { $('score').textContent = score; if (score > 0) YG.best(ID, score); $('extra').textContent = triesLeft; $('best').textContent = YG.best(ID) || '--'; }
  function newTarget() { targetW = 90 - Math.min(50, score / 60); targetX = 120 + Math.random() * (W - 240); }
  function start() {
    score = 0; triesLeft = 10; combo = 0; charge = 0; charging = false; phase = 'idle'; result = '';
    hopperX = 60; newTarget(); running = true; $('overlay').classList.add('hidden'); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function end(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > YG.best(ID); YG.best(ID, score);
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : msg;
    $('ovText').textContent = '得分 ' + score + '。';
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud();
  }
  function beginCharge() { if (!running || phase !== 'idle') return; charging = true; charge = 0; }
  function release() {
    if (!running || !charging || phase !== 'idle') return;
    charging = false; phase = 'hop'; hopT = 0; fromX = hopperX;
    toX = Math.max(0, Math.min(W - 30, hopperX + charge * 650));
    triesLeft--; hud();
  }
  function land() {
    var center = targetX + targetW / 2;
    var d = Math.abs(toX - center);
    if (d <= targetW / 2) {
      var acc = 1 - d / (targetW / 2);
      var gain = Math.round(30 + acc * 70) * (combo + 1);
      score += gain; combo++; YG.good(); result = '完美！+' + gain;
      newTarget();
    } else { combo = 0; score = Math.max(0, score - 10); YG.bad(); result = '落空了'; }
    hopperX = toX; phase = 'idle'; charge = 0; hud();
    if (triesLeft <= 0) setTimeout(function () { end('机会用完了！'); }, 600);
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (charging) { charge = Math.min(1, charge + dt * 1.1); }
    if (phase === 'hop') {
      hopT += dt * 1.8;
      if (hopT >= 1) { hopT = 1; land(); }
      else hopperX = fromX + (toX - fromX) * hopT;
    }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#14301f'; c.fillRect(0, 380, W, 100);
    c.fillStyle = '#1e6b42'; c.fillRect(targetX, 370, targetW, 18);
    c.fillStyle = '#a3e635'; c.fillRect(targetX, 370, targetW, 5);
    c.fillStyle = '#f4c95d'; c.beginPath(); c.moveTo(targetX + targetW / 2, 340); c.lineTo(targetX + targetW / 2 - 8, 356); c.lineTo(targetX + targetW / 2 + 8, 356); c.fill();
    var arc = Math.sin(Math.min(1, hopT) * Math.PI) * 90;
    var hy = 356 - arc;
    c.fillStyle = '#7dd3fc'; c.font = '30px sans-serif'; c.textAlign = 'center'; c.fillText('🦘', hopperX, hy + 6);
    var barX = 60, barY = 60, barW = 220;
    c.fillStyle = '#1c4a30'; c.fillRect(barX, barY, barW, 20);
    c.fillStyle = charge > .85 ? '#f87171' : '#a3e635'; c.fillRect(barX, barY, barW * charge, 20);
    c.strokeStyle = '#86efac'; c.lineWidth = 2; c.strokeRect(barX, barY, barW, 20);
    c.fillStyle = '#86efac'; c.font = '14px sans-serif'; c.textAlign = 'left'; c.fillText('蓄力（松手起跳）：', barX, barY - 8);
    c.fillStyle = '#f4c95d'; c.font = '16px sans-serif'; c.fillText('连击 ×' + combo + ' · 剩余 ' + triesLeft + ' 次', 360, 40);
    if (result) { c.textAlign = 'center'; c.font = 'bold 22px sans-serif'; c.fillStyle = '#f4c95d'; c.fillText(result, W / 2, 130); }
  }
  window.addEventListener('keydown', function (e) {
    if (e.key === ' ') { if (!charging) beginCharge(); e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    if (e.key === ' ') { if (charging) release(); e.preventDefault(); }
  });
  cv.addEventListener('pointerdown', function (e) { e.preventDefault(); beginCharge(); });
  cv.addEventListener('pointerup', function (e) { e.preventDefault(); release(); });
  cv.addEventListener('pointerleave', function () { if (charging) release(); });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud(); draw();
})();
