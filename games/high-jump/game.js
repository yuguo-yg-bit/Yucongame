(function () {
  'use strict';
  var ID = 'high-jump';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  var score, running, raf, last, bestAtStart, level, fails, power, powerDir, phase, animT, result;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = (1 + level * .1).toFixed(1) + 'm';
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; level = 0; fails = 0;
    power = 0; powerDir = 1; phase = 'ready'; animT = 0; result = ''; hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function finish(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '比赛结束';
    $('ovText').textContent = msg + '　得分 ' + score + '　跳过 ' + level + ' 个高度' + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); YG.best(ID, score); hud();
  }
  function jump() {
    if (!running || phase !== 'ready') return;
    phase = 'jump'; animT = 0; result = '';
    if (power >= 62 && power <= 88) { result = 'good'; score += 20 + level * 8; level++; YG.good(); }
    else { result = 'miss'; fails++; YG.bad(); }
    hud();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (phase === 'ready') { power += powerDir * 62 * dt; if (power > 100) { power = 100; powerDir = -1; } if (power < 0) { power = 0; powerDir = 1; } }
    else {
      animT += dt;
      if (animT > 1.5) {
        if (fails >= 3) { finish('三次失误，比赛结束。'); return; }
        phase = 'ready'; power = 0; powerDir = 1;
      }
    }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#163421'; c.fillRect(0, 400, W, 80);
    c.fillStyle = 'rgba(163,230,53,.08)'; c.fillRect(0, 60, W, 340);
    var barY = 300 - level * 15; if (barY < 120) barY = 120;
    c.strokeStyle = '#f4c95d'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(120, barY); c.lineTo(520, barY); c.stroke();
    c.fillStyle = '#86efac'; c.fillRect(112, barY - 10, 10, 20); c.fillRect(518, barY - 10, 10, 20);
    var py = 380, px = 320, tilt = 0;
    if (phase === 'jump') {
      var t = Math.min(1, animT / 1.2);
      py = 380 - Math.sin(t * Math.PI) * (result === 'good' ? 170 - barY + 100 : 130);
      tilt = Math.sin(t * Math.PI * 2) * .3;
    }
    c.save(); c.translate(px, py); c.rotate(tilt);
    c.fillStyle = '#a3e635'; c.fillRect(-6, -46, 12, 30);
    c.fillStyle = '#e9f7ef'; c.beginPath(); c.arc(0, -56, 10, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#a3e635'; c.lineWidth = 5; c.beginPath(); c.moveTo(-4, -18); c.lineTo(-14, 4); c.moveTo(4, -18); c.lineTo(16, 2); c.stroke();
    c.restore();
    c.fillStyle = '#8fae9e'; c.font = '13px sans-serif'; c.textAlign = 'left'; c.fillText('力量（62~88 最佳）', 30, 40);
    c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(30, 50, 580, 20);
    var good = power >= 62 && power <= 88;
    c.fillStyle = good ? '#a3e635' : '#38bdf8'; c.fillRect(30, 50, 580 * power / 100, 20);
    c.fillStyle = 'rgba(163,230,53,.35)'; c.fillRect(30 + 580 * .62, 47, 580 * .26, 26);
    c.fillStyle = '#f4c95d'; c.font = 'bold 15px sans-serif'; c.textAlign = 'center';
    if (phase === 'jump') c.fillText(result === 'good' ? '漂亮！过杆！' : '哎呀，碰杆了', W / 2, 100);
    c.fillStyle = '#fca5a5'; c.textAlign = 'right'; c.fillText('失误 ' + fails + '/3', W - 24, 24);
  }
  window.addEventListener('keydown', function (e) { if (e.code === 'Space') { jump(); e.preventDefault(); } });
  cv.addEventListener('pointerdown', function (e) { jump(); e.preventDefault(); });
  $('jumpBtn').addEventListener('click', function () { YG.click(); jump(); });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  score = 0; level = 0; fails = 0; power = 0; hud(); draw();
})();