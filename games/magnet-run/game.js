
(function () {
  'use strict';
  var ID = 'magnet-run';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var score = 0, running = false, raf = 0, last = 0, bestAtStart = 0;
  var pole = 0, dist = 0, speed = 165, t = 0, railY = [170, 310], segs = [], dead = false;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = Math.round(dist) + 'm';
  }
  function finish(msg) {
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '挑战结束';
    $('ovText').textContent = msg + '　跑了 ' + Math.round(dist) + 'm，得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function genSegs() {
    segs = [];
    for (var i = 0; i < 40; i++) segs.push({ x: i * 120, lane: YG.randInt(2), len: 80 + Math.random() * 60 });
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; dead = false;
    pole = 0; dist = 0; t = 0; speed = 165; genSegs(); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function flip() {
    if (!running) return;
    pole = pole ? 0 : 1; YG.click();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    t += speed * dt; dist += speed * dt / 10;
    speed += dt * 2;
    var targetY = railY[pole];
    var ballY = 240;
    // 找出当前 x 处的轨道段
    var bx = t;
    var seg = null;
    for (var i = 0; i < segs.length; i++) {
      var s = segs[i];
      if (bx >= s.x && bx <= s.x + s.len + 40) { seg = s; break; }
    }
    if (seg) {
      var sy = railY[seg.lane];
      if (seg.lane === pole) {
        ballY += (sy - ballY) * Math.min(1, dt * 12);
        score = Math.max(score, Math.round(dist * 2));
      } else {
        ballY += (360 - ballY) * Math.min(1, dt * 6);
        if (Math.abs(ballY - sy) > 60) { finish('吸错磁极，坠入深渊'); return; }
      }
    }
    if (Math.random() < dt * .5) YG.tone(200 + pole * 100, .05, 'triangle', .02);
    hud(); draw(ballY);
    raf = requestAnimationFrame(tick);
  }
  function draw(ballY) {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, 600, 480);
    var g = c.createLinearGradient(0, 0, 0, 480);
    g.addColorStop(0, 'rgba(34,197,94,.08)'); g.addColorStop(1, 'rgba(6,18,12,.2)');
    c.fillStyle = g; c.fillRect(0, 0, 600, 480);
    var off = t % 120;
    segs.forEach(function (s) {
      var sx = s.x - t + 300;
      if (sx > 620 || sx + s.len < -20) return;
      var sy = railY[s.lane];
      c.fillStyle = s.lane === 0 ? 'rgba(244,201,93,.7)' : 'rgba(96,165,250,.7)';
      c.fillRect(sx, sy - 4, s.len, 8);
      c.fillStyle = 'rgba(255,255,255,.12)';
      c.fillRect(sx, sy + 4, s.len, 2);
    });
    c.fillStyle = pole === 0 ? '#f4c95d' : '#60a5fa';
    c.beginPath(); c.arc(300, ballY, 15, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#e9f7ef'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#04150d'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(pole === 0 ? 'N' : 'S', 300, ballY);
    c.fillStyle = '#e9f7ef'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'top';
    c.fillText('距离 ' + Math.round(dist) + 'm · 磁极 ' + (pole === 0 ? 'N(黄轨)' : 'S(蓝轨)'), 12, 12);
  }
  $('mgFlip').addEventListener('click', flip);
  window.addEventListener('keydown', function (e) {
    if (e.key === ' ' || e.key === 'ArrowUp') { flip(); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  genSegs(); hud(); draw(240);
})();
