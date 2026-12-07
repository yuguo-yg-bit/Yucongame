(function () {
  'use strict';
  var ID = 'traffic-control';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var score = 0, passed = 0, running = false, timer = 0, raf = 0, bestAtStart = 0;
  var cars = [], green = 0, spawnT = 0, lives = 3, flash = 0;

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = passed + ' 辆';
  }
  function finish(msg) {
    running = false; clearInterval(timer); cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '指挥结束';
    $('ovText').textContent = msg + '　通过 ' + passed + ' 辆，得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function spawnCar() {
    var dir = YG.randInt(4);
    cars.push({ dir: dir, pos: 0, passed: false, dead: false });
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; passed = 0; running = true;
    cars = []; green = 0; spawnT = 2; lives = 3; flash = 0; hud();
    clearInterval(timer);
    timer = setInterval(function () {
      if (!running) return;
      spawnT--;
      if (spawnT <= 0) { spawnT = 2 + YG.randInt(2); if (cars.length < 8) spawnCar(); }
      step(); draw();
    }, 100);
    draw();
  }
  function sw() {
    if (!running) return;
    green = green ? 0 : 1; flash = 4; YG.click(); draw();
  }
  function step() {
    var waiting = 0, inCross = [];
    cars.forEach(function (car) {
      var axis = car.dir % 2;
      if (car.pos < 100) {
        if (axis === green) car.pos += 5;
        else { waiting++; if (car.pos < 42) car.pos += 1; }
      }
      if (car.pos >= 100 && !car.passed) {
        car.passed = true; passed++; score += 15; YG.tone(700, .08, 'sine', .04); hud();
      }
      if (car.pos >= 130) car.dead = true;
      if (car.pos >= 40 && car.pos <= 60) inCross.push(car);
    });
    // 不同方向的车同时进入路口中心 → 撞车
    var axes = {};
    inCross.forEach(function (ca) { axes[ca.dir % 2] = true; });
    if (Object.keys(axes).length > 1) {
      lives--; YG.bad();
      cars.forEach(function (ca) { if (ca.pos >= 40 && ca.pos <= 60) ca.dead = true; });
      if (lives <= 0) { finish('连环撞车，指挥失败'); return; }
    }
    if (waiting >= 8) { finish('路口彻底堵死，指挥失败'); return; }
    cars = cars.filter(function (ca) { return !ca.dead; });
    if (flash > 0) flash--;
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, 600, 600);
    c.fillStyle = '#16281c'; c.fillRect(240, 0, 120, 600); c.fillRect(0, 240, 600, 120);
    c.fillStyle = '#0c1c13'; c.fillRect(250, 250, 100, 100);
    c.strokeStyle = 'rgba(163,230,53,.5)'; c.setLineDash([10, 10]); c.lineWidth = 2;
    c.beginPath(); c.moveTo(300, 0); c.lineTo(300, 240); c.moveTo(300, 360); c.lineTo(300, 600);
    c.moveTo(0, 300); c.lineTo(240, 300); c.moveTo(360, 300); c.lineTo(600, 300); c.stroke(); c.setLineDash([]);
    cars.forEach(function (car) {
      var x, y, p = car.pos;
      if (car.dir === 0) { x = 285; y = 300 - p; }
      else if (car.dir === 1) { x = 315; y = p; }
      else if (car.dir === 2) { x = 300 - p; y = 315; }
      else { x = p; y = 285; }
      c.fillStyle = ['#f87171', '#60a5fa', '#f4c95d', '#c084fc'][car.dir];
      c.fillRect(x - 9, y - 13, 18, 26);
      c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(x - 7, y - 11, 14, 7);
    });
    // 信号灯
    c.fillStyle = green === 0 ? '#22c55e' : '#5b1d1d';
    c.beginPath(); c.arc(268, 268, 11, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(332, 332, 11, 0, Math.PI * 2); c.fill();
    c.fillStyle = green === 1 ? '#22c55e' : '#5b1d1d';
    c.beginPath(); c.arc(332, 268, 9, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(268, 332, 9, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#e9f7ef'; c.font = 'bold 14px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'top';
    c.fillText('放行 ' + (green === 0 ? '南北' : '东西') + ' · 生命 ' + lives, 12, 12);
  }
  $('tcSwitch').addEventListener('click', sw);
  window.addEventListener('keydown', function (e) { if (e.key === ' ') { sw(); e.preventDefault(); } });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud(); draw();
})();
