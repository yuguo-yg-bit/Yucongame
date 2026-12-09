(function () {
  'use strict';
  var ID = 'frog-hop2';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var ROWS = 9, RH = 40, ROW0 = 30;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  var fx = 5, fy = 8, lives = 3, laneData = [], level = 1;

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
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '结束');
    $('ovText').textContent = (text || '') + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function colW() { return W / 13; }
  function buildLanes() {
    laneData = [];
    for (var r = 0; r < ROWS; r++) {
      if (r === 0 || r === 8) { laneData.push(null); continue; }
      if (r >= 1 && r <= 3 || r >= 5 && r <= 7) {
        // 车流
        var dir = r % 2 ? 1 : -1;
        var cars = [];
        for (var k = 0; k < 3; k++) cars.push({ x: Math.random() * W, len: 60 + Math.random() * 40 });
        laneData.push({ type: 'road', dir: dir, speed: (50 + level * 8) * (r % 2 ? 1 : -1), cars: cars });
      } else {
        // 河流（r=4）
        var logs = [];
        for (var k = 0; k < 3; k++) logs.push({ x: Math.random() * W, len: 90 + Math.random() * 50 });
        laneData.push({ type: 'river', dir: 1, speed: 45 + level * 6, logs: logs });
      }
    }
  }
  function reset() {
    fx = 6; fy = 8; lives = 3; buildLanes();
  }
  function hop(dr, dc) {
    if (!running) return;
    var nx = fx + dc, ny = fy + dr;
    if (nx < 0 || nx > 12 || ny < 0 || ny > 8) return;
    fx = nx; fy = ny; YG.click();
    if (fy === 0) { addScore(100 + level * 40); YG.good(); fx = 6; fy = 8; level++; buildLanes(); hud(); }
  }
  function onLog() {
    var lane = laneData[fy];
    if (!lane || lane.type !== 'river') return true;
    var px = fx * colW() + colW() / 2;
    return lane.logs.some(function (l) { return px >= l.x - 10 && px <= l.x + l.len + 10; });
  }
  function die() {
    lives--; YG.bad(); fx = 6; fy = 8;
    if (lives <= 0) finish('三条命用尽', '到达第 ' + level + ' 关');
  }
  function update(dt) {
    laneData.forEach(function (lane) {
      if (!lane) return;
      if (lane.type === 'road') {
        lane.cars.forEach(function (car) { car.x += lane.speed * dt; if (lane.speed > 0 && car.x > W) car.x = -car.len - 40; if (lane.speed < 0 && car.x + car.len < 0) car.x = W + 40; });
      } else {
        lane.logs.forEach(function (l) { l.x += lane.speed * dt; if (l.x > W) l.x = -l.len - 40; });
      }
    });
    var lane = laneData[fy];
    if (lane && lane.type === 'road') {
      var px = fx * colW() + colW() / 2;
      var hit = lane.cars.some(function (car) { return px > car.x && px < car.x + car.len; });
      if (hit) die();
    }
    if (lane && lane.type === 'river' && !onLog()) die();
  }
  function draw() {
    c.fillStyle = '#0b1f16'; c.fillRect(0, 0, W, H);
    var CW = colW();
    // 终点
    c.fillStyle = '#123a24'; c.fillRect(0, ROW0, W, RH);
    c.fillStyle = '#a3e635'; c.font = '14px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('🏠 安全区', W / 2, ROW0 + RH / 2);
    laneData.forEach(function (lane, r) {
      var y = ROW0 + r * RH;
      if (!lane) return;
      if (lane.type === 'road') {
        c.fillStyle = '#1a1f24'; c.fillRect(0, y, W, RH);
        c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(0, y + RH / 2 - 1, W, 2);
        lane.cars.forEach(function (car) { c.fillStyle = r % 2 ? '#f87171' : '#60a5fa'; c.fillRect(car.x, y + 6, car.len, RH - 12); c.fillStyle = '#0a1710'; c.fillRect(car.x + 8, y + 10, 10, 8); });
      } else if (lane.type === 'river') {
        c.fillStyle = '#0c3348'; c.fillRect(0, y, W, RH);
        c.strokeStyle = 'rgba(125,211,252,.16)'; c.beginPath(); c.moveTo(0, y + RH / 2); c.lineTo(W, y + RH / 2); c.stroke();
        lane.logs.forEach(function (l) { c.fillStyle = '#8b5a2b'; c.fillRect(l.x, y + 5, l.len, RH - 10); c.strokeStyle = '#5c3a1a'; c.strokeRect(l.x, y + 5, l.len, RH - 10); });
      }
    });
    // 起点
    c.fillStyle = '#123a24'; c.fillRect(0, ROW0 + 8 * RH, W, RH);
    // 青蛙
    var fpx = fx * CW + CW / 2, fpy = ROW0 + fy * RH + RH / 2;
    c.fillStyle = '#4ade80'; c.beginPath(); c.arc(fpx, fpy, 13, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#0a1710'; c.beginPath(); c.arc(fpx - 4, fpy - 3, 2.5, 0, Math.PI * 2); c.arc(fpx + 4, fpy - 3, 2.5, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(4,20,12,.85)'; c.fillRect(0, 0, W, 26);
    c.fillStyle = '#a3e635'; c.font = 'bold 12px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('方向键/点击跳跃 · 躲车流、踩浮木过河 · ♥' + lives, 12, 13);
  }
  function frame(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now; update(dt); draw();
    raf = requestAnimationFrame(frame);
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; level = 1; running = true; reset(); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === 'ArrowUp' || e.key === 'w') hop(-1, 0);
    else if (e.key === 'ArrowDown' || e.key === 's') hop(1, 0);
    else if (e.key === 'ArrowLeft' || e.key === 'a') hop(0, -1);
    else if (e.key === 'ArrowRight' || e.key === 'd') hop(0, 1);
    else return; e.preventDefault();
  });
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
    var fpx = fx * colW() + colW() / 2, fpy = ROW0 + fy * RH + RH / 2;
    if (Math.abs(y - fpy) < Math.abs(x - fpx)) hop(y < fpy ? -1 : 1, 0); else hop(0, x < fpx ? -1 : 1);
  });
  reset(); hud(); draw();
})();
