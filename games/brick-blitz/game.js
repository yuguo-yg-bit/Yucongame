(function () {
  'use strict';
  var ID = 'brick-blitz';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  var COLS = 10, ROWS = 5, BW = 56, BH = 20, GAP = 4, pw = 90;
  var COL = ['#f87171', '#fb923c', '#facc15', '#a3e635', '#38bdf8'];
  var bricks = [], px, bx, by, bvx, bvy, score, lives, running, raf, bestAtStart, keys = {};
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = lives;
  }
  function initBricks() {
    bricks = [];
    for (var r = 0; r < ROWS; r++) for (var i = 0; i < COLS; i++) {
      bricks.push({ x: 12 + i * (BW + GAP), y: 54 + r * (BH + GAP), alive: true, c: COL[r] });
    }
  }
  function resetBall() { bx = W / 2; by = H - 52; bvx = (Math.random() < .5 ? -1 : 1) * 3.4; bvy = -3.6; }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; lives = 3; running = true; keys = {};
    px = W / 2; initBricks(); resetBall(); hud();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function finish(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '游戏结束';
    $('ovText').textContent = msg + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); YG.best(ID, score); hud();
  }
  function tick() {
    if (!running) return;
    if (keys.left) px -= 6.2; if (keys.right) px += 6.2;
    px = Math.max(pw / 2, Math.min(W - pw / 2, px));
    bx += bvx; by += bvy;
    if (bx < 7 || bx > W - 7) bvx *= -1;
    if (by < 7) bvy *= -1;
    if (bvy > 0 && by >= H - 54 && by <= H - 38 && bx > px - pw / 2 && bx < px + pw / 2) {
      by = H - 54; bvy = -Math.abs(bvy); bvx = ((bx - px) / (pw / 2)) * 4.6; YG.click();
    }
    for (var i = 0; i < bricks.length; i++) {
      var b = bricks[i];
      if (b.alive && bx > b.x - 4 && bx < b.x + BW + 4 && by > b.y - 4 && by < b.y + BH + 4) {
        b.alive = false; bvy *= -1; score += 10; YG.good(); hud(); break;
      }
    }
    if (by > H + 12) {
      lives--; YG.bad(); hud();
      if (lives <= 0) { finish('小球全部掉光了。'); return; }
      resetBall();
    }
    var left = 0;
    for (var j = 0; j < bricks.length; j++) if (bricks[j].alive) left++;
    if (left === 0) { score += 200; hud(); finish('全部砖块清空，通关奖励 +200！'); return; }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(74,222,128,.12)';
    for (var i = 0; i < 8; i++) { c.beginPath(); c.moveTo(i * 80, 0); c.lineTo(i * 80, H); c.stroke(); }
    bricks.forEach(function (b) {
      if (!b.alive) return;
      c.fillStyle = b.c; c.fillRect(b.x, b.y, BW, BH);
      c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(b.x, b.y + BH - 4, BW, 4);
    });
    c.fillStyle = '#a3e635'; c.fillRect(px - pw / 2, H - 40, pw, 12);
    c.fillStyle = '#eafff2'; c.beginPath(); c.arc(bx, by, 7, 0, Math.PI * 2); c.fill();
  }
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { keys.left = true; e.preventDefault(); }
    else if (k === 'arrowright' || k === 'd') { keys.right = true; e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keys.left = false;
    else if (k === 'arrowright' || k === 'd') keys.right = false;
  });
  cv.addEventListener('pointermove', function (e) {
    var r = cv.getBoundingClientRect(); px = (e.clientX - r.left) / r.width * W;
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  px = W / 2; initBricks(); resetBall(); score = 0; lives = 3; hud(); draw();
})();