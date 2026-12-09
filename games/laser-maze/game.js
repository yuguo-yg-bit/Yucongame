(function () {
  'use strict';
  var ID = 'laser-maze';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  var R = 6, C = 8, CS = 58, OX = 68, OY = 46;
  var px = 0, py = 0, level = 1, lasers = [], goal = { r: 5, c: 7 }, t = 0;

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
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '失败');
    $('ovText').textContent = (text || '') + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function buildLasers() {
    lasers = [];
    var count = 2 + level;
    for (var i = 0; i < count; i++) {
      var vertical = Math.random() < .5;
      lasers.push({
        vertical: vertical,
        line: vertical ? YG.randInt(C) : YG.randInt(R),
        pos: Math.random() * (vertical ? R : C),
        dir: Math.random() < .5 ? 1 : -1,
        speed: .8 + level * .18 + Math.random() * .5
      });
    }
  }
  function reset() {
    px = 0; py = 0; t = 0; goal = { r: R - 1, c: C - 1 }; buildLasers();
  }
  function move(dr, dc) {
    if (!running) return;
    var nr = Math.max(0, Math.min(R - 1, py + dr)), nc = Math.max(0, Math.min(C - 1, px + dc));
    py = nr; px = nc; YG.click();
    if (py === goal.r && px === goal.c) {
      addScore(80 + level * 40); YG.good();
      if (level >= 5) finish('全部通关', '五关激光迷宫全清！');
      else { level++; reset(); hud(); }
    }
  }
  function hitLaser() {
    for (var i = 0; i < lasers.length; i++) {
      var L = lasers[i];
      if (L.vertical && px === L.line && Math.abs(py - L.pos) < .48) return true;
      if (!L.vertical && py === L.line && Math.abs(px - L.pos) < .48) return true;
    }
    return false;
  }
  function update(dt) {
    t += dt;
    lasers.forEach(function (L) {
      var max = L.vertical ? R : C;
      L.pos += L.dir * L.speed * dt;
      if (L.pos < 0) { L.pos = 0; L.dir = 1; }
      if (L.pos > max - 1) { L.pos = max - 1; L.dir = -1; }
    });
    if (hitLaser()) { YG.bad(); finish('被激光击中', '第 ' + level + ' 关失败'); }
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(74,222,128,.1)'; c.lineWidth = 1;
    for (var i = 0; i <= R; i++) { c.beginPath(); c.moveTo(OX, OY + i * CS); c.lineTo(OX + C * CS, OY + i * CS); c.stroke(); }
    for (var j = 0; j <= C; j++) { c.beginPath(); c.moveTo(OX + j * CS, OY); c.lineTo(OX + j * CS, OY + R * CS); c.stroke(); }
    // 终点
    c.fillStyle = 'rgba(163,230,53,.3)'; c.fillRect(OX + goal.c * CS + 3, OY + goal.r * CS + 3, CS - 6, CS - 6);
    c.fillStyle = '#a3e635'; c.font = '22px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('🏁', OX + goal.c * CS + CS / 2, OY + goal.r * CS + CS / 2);
    // 激光
    lasers.forEach(function (L) {
      c.fillStyle = '#f87171'; c.shadowColor = '#f87171'; c.shadowBlur = 8;
      if (L.vertical) c.fillRect(OX + L.line * CS + CS / 2 - 3, OY, 6, R * CS);
      else c.fillRect(OX, OY + L.line * CS + CS / 2 - 3, C * CS, 6);
      c.shadowBlur = 0;
    });
    // 玩家
    c.fillStyle = '#22d3ee'; c.beginPath(); c.arc(OX + px * CS + CS / 2, OY + py * CS + CS / 2, 12, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#eafff2'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#8fae9e'; c.font = '12px sans-serif'; c.textAlign = 'left'; c.fillText('方向键/WASD 或滑动移动，避开激光到终点 🏁', OX, 30);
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
  var swipe = null;
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var k = e.key;
    if (k === 'ArrowUp' || k === 'w') move(-1, 0);
    else if (k === 'ArrowDown' || k === 's') move(1, 0);
    else if (k === 'ArrowLeft' || k === 'a') move(0, -1);
    else if (k === 'ArrowRight' || k === 'd') move(0, 1);
    else return;
    e.preventDefault();
  });
  cv.addEventListener('pointerdown', function (e) { var r = cv.getBoundingClientRect(); swipe = { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; });
  cv.addEventListener('pointerup', function (e) {
    if (!swipe || !running) return;
    var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
    var dx = x - swipe.x, dy = y - swipe.y;
    if (Math.abs(dx) > Math.abs(dy)) move(0, dx > 0 ? 1 : -1); else move(dy > 0 ? 1 : -1, 0);
    swipe = null;
  });
  reset(); hud(); draw();
})();
