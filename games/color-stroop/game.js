(function () {
  'use strict';
  var ID = 'color-stroop';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  var NAMES = ['红', '黄', '绿', '蓝'];
  var COL = ['#f87171', '#facc15', '#4ade80', '#60a5fa'];
  var score, time, running, raf, last, bestAtStart, wordIdx, inkIdx, combo, flash, flashT;
  var BY = 330, BW = 130, BH = 60, GAP = 16, BX0 = (W - (BW * 4 + GAP * 3)) / 2;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = Math.max(0, Math.ceil(time));
  }
  function next() {
    wordIdx = YG.randInt(4);
    do { inkIdx = YG.randInt(4); } while (inkIdx === wordIdx && Math.random() < .82);
  }
  function answer(i) {
    if (!running) return;
    if (i === inkIdx) { combo++; score += 10 + Math.min(10, combo * 2); flash = true; YG.good(); }
    else { combo = 0; score = Math.max(0, score - 5); flash = false; YG.bad(); }
    flashT = .18; next(); hud();
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; time = 30; combo = 0; running = true; flashT = 0; next(); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function finish(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '时间到';
    $('ovText').textContent = msg + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); YG.best(ID, score); hud();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    time -= dt; if (time <= 0) { finish('30 秒结束。'); return; }
    if (flashT > 0) flashT -= dt;
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#86efac'; c.font = 'bold 15px sans-serif'; c.textAlign = 'center';
    c.fillText('点出【文字本身的颜色】，不要读词义！', W / 2, 70);
    if (flashT > 0) { c.fillStyle = flash ? 'rgba(163,230,53,.12)' : 'rgba(248,113,113,.12)'; c.fillRect(0, 80, W, 220); }
    c.fillStyle = COL[inkIdx]; c.font = 'bold 96px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(NAMES[wordIdx], W / 2, 200); c.textBaseline = 'alphabetic';
    for (var i = 0; i < 4; i++) {
      var bx = BX0 + i * (BW + GAP);
      c.fillStyle = COL[i]; c.fillRect(bx, BY, BW, BH);
      c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2; c.strokeRect(bx, BY, BW, BH);
      c.fillStyle = '#04150d'; c.font = 'bold 18px sans-serif'; c.textAlign = 'center'; c.fillText(NAMES[i] + '色', bx + BW / 2, BY + 37);
    }
    c.fillStyle = '#f4c95d'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center'; c.fillText('连击 ×' + Math.max(1, combo), W / 2, 430);
  }
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    if (y >= BY && y <= BY + BH) for (var i = 0; i < 4; i++) if (x >= BX0 + i * (BW + GAP) && x <= BX0 + i * (BW + GAP) + BW) { answer(i); break; }
    e.preventDefault();
  });
  window.addEventListener('keydown', function (e) {
    if (e.key >= '1' && e.key <= '4') { answer(Number(e.key) - 1); e.preventDefault(); }
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  score = 0; time = 30; combo = 0; next(); hud(); draw();
})();