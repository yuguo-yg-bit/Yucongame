(function () {
  'use strict';
  var ID = 'lucky-wheel';
  var $ = function (id) { return document.getElementById(id); };
  var score = 0, running = false, raf = 0, timer = 0, bestAtStart = 0;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
  }
  function extra(v) { $('extra').textContent = v; }
  function finish(msg) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf); clearInterval(timer); clearTimeout(timer);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '游戏结束';
    $('ovText').textContent = msg + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function begin() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; hud();
  }

  var cv = $('cv'), c = cv.getContext('2d');
  var VAL = [10, 20, 30, 50, 100, 20, 30, 0];
  var COL = ['#1e6b3f', '#238a4d', '#175032', '#2b7a4b', '#8a6b1e', '#1e6b3f', '#175032', '#5b2a2a'];
  var ang = 0, spins = 8, spinning = false, from = 0, to = 0, t0 = 0, dur = 0;
  var TAU = Math.PI * 2, STEP = TAU / 8;
  function draw() {
    c.clearRect(0, 0, 640, 480);
    c.save(); c.translate(320, 220);
    for (var i = 0; i < 8; i++) {
      var a0 = i * STEP + ang - Math.PI / 2, a1 = a0 + STEP;
      c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 152, a0, a1); c.closePath();
      c.fillStyle = COL[i]; c.fill();
      c.strokeStyle = 'rgba(163,230,53,.35)'; c.lineWidth = 2; c.stroke();
      c.save(); c.rotate((a0 + a1) / 2); c.textAlign = 'right';
      c.fillStyle = '#eafff2'; c.font = 'bold 21px sans-serif';
      c.fillText(VAL[i], 134, 7); c.restore();
    }
    c.beginPath(); c.arc(0, 0, 26, 0, TAU); c.fillStyle = '#a3e635'; c.fill();
    c.strokeStyle = '#04150d'; c.lineWidth = 3; c.stroke();
    c.restore();
    c.fillStyle = '#f4c95d'; c.beginPath();
    c.moveTo(320, 44); c.lineTo(308, 70); c.lineTo(332, 70); c.closePath(); c.fill();
    c.fillStyle = '#8fae9e'; c.font = '15px sans-serif'; c.textAlign = 'center';
    c.fillText(spinning ? '转动中…再按一次喊停' : (spins > 0 ? '按空格 / 点转盘开始转动' : '本轮结束'), 320, 448);
  }
  function spin() {
    if (!running || spinning || spins <= 0) return;
    spinning = true; spins--; extra(spins); YG.click();
    from = ang; to = ang + TAU * 5 + Math.random() * TAU;
    t0 = performance.now(); dur = 2000 + Math.random() * 700;
  }
  function loop(t) {
    if (!running) return;
    if (spinning) {
      var p = (t - t0) / dur;
      if (p >= 1) {
        p = 1; spinning = false; ang = to;
        var idx = Math.floor((((-ang % TAU) + TAU) % TAU) / STEP) % 8;
        var v = VAL[idx]; score += v; hud(); YG.good();
        if (spins <= 0) setTimeout(function () { finish('八次转盘结束。'); }, 500);
      } else {
        var e = 1 - Math.pow(1 - p, 3);
        ang = from + (to - from) * e;
      }
    }
    draw(); raf = requestAnimationFrame(loop);
  }
  function start() { begin(); ang = 0; spins = 8; spinning = false; extra(8); hud(); loop(performance.now()); }
  window.addEventListener('keydown', function (e) { if (e.code === 'Space') { e.preventDefault(); spin(); } });
  cv.addEventListener('pointerdown', spin);
  $('spinBtn').addEventListener('click', spin);

  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  hud();
})();
