
(function () {
  'use strict';
  var ID = 'tap-rush';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var score = 0, running = false, raf = 0, last = 0, bestAtStart = 0;
  var targets = [], combo = 0, left = 30, spawnT = 0;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = combo;
  }
  function finish() {
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '时间到';
    $('ovText').textContent = '30 秒狂点，得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function spawn() {
    targets.push({ x: 40 + Math.random() * 520, y: 40 + Math.random() * 400, r: 26 + Math.random() * 10, life: 1.6, bomb: Math.random() < .2 });
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true;
    combo = 0; left = 30; spawnT = 0; targets = []; hud();
    spawn(); spawn();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function tapTarget(idx) {
    if (!running || idx < 0 || idx >= targets.length) return;
    var t = targets[idx];
    if (t.bomb) { combo = 0; score = Math.max(0, score - 15); YG.bad(); }
    else { combo++; score += 10 + Math.min(15, combo); YG.note(combo % 8); }
    targets.splice(idx, 1); hud();
  }
  function tapAny() {
    if (!running || !targets.length) return;
    tapTarget(targets.length - 1);
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    left -= dt; spawnT -= dt;
    if (spawnT <= 0) { spawnT = .55 + Math.random() * .5; if (targets.length < 6) spawn(); }
    targets.forEach(function (t) { t.life -= dt; });
    var expired = targets.filter(function (t) { return t.life <= 0; });
    if (expired.length) {
      expired.forEach(function () { combo = 0; score = Math.max(0, score - 3); });
      targets = targets.filter(function (t) { return t.life > 0; });
      YG.bad(); hud();
    }
    if (left <= 0) { finish(); return; }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, 600, 480);
    c.strokeStyle = 'rgba(74,222,128,.06)';
    for (var x = 0; x < 600; x += 40) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 480); c.stroke(); }
    for (var y = 0; y < 480; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(600, y); c.stroke(); }
    targets.forEach(function (t, i) {
      var sc = Math.min(1, t.life * 2);
      c.fillStyle = t.bomb ? '#ef4444' : '#a3e635';
      c.globalAlpha = .85;
      c.beginPath(); c.arc(t.x, t.y, t.r * sc, 0, Math.PI * 2); c.fill();
      c.globalAlpha = 1; c.strokeStyle = '#e9f7ef'; c.lineWidth = 2; c.stroke();
      c.fillStyle = '#04150d'; c.font = 'bold 20px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(t.bomb ? '✕' : '+' , t.x, t.y);
    });
    c.fillStyle = '#e9f7ef'; c.font = 'bold 15px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'top';
    c.fillText('剩余 ' + Math.max(0, Math.ceil(left)) + 's', 12, 12);
    c.fillStyle = '#f4c95d'; c.fillText('连击 ' + combo, 12, 34);
  }
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var rect = cv.getBoundingClientRect();
    var x = (e.clientX - rect.left) / rect.width * 600, y = (e.clientY - rect.top) / rect.height * 480;
    var best = -1, bd = 1e9;
    targets.forEach(function (t, i) { var d = Math.hypot(t.x - x, t.y - y); if (d < bd) { bd = d; best = i; } });
    if (bd < 60) tapTarget(best);
  });
  $('trTap').addEventListener('click', tapAny);
  window.addEventListener('keydown', function (e) { if (e.key === ' ') { tapAny(); e.preventDefault(); } });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  spawn(); hud(); draw();
})();
