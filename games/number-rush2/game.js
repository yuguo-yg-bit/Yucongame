(function () {
  'use strict';
  var ID = 'number-rush2';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  var nums = [], target = 1, N = 20, timeLeft = 45, lv = 1;

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = target + '/' + N;
  }
  function addScore(n) { score = Math.max(0, score + n); hud(); }
  function finish(title, text) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '时间到');
    $('ovText').textContent = (text || '') + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function reset() {
    nums = [];
    for (var i = 1; i <= N; i++) nums.push({ v: i, x: 40 + Math.random() * (W - 80), y: 50 + Math.random() * (H - 100) });
    target = 1; timeLeft = 45;
  }
  function tap(v) {
    if (!running) return;
    if (v === target) {
      nums.splice(nums.findIndex(function (n) { return n.v === v; }), 1);
      addScore(10 + Math.floor(timeLeft / 10)); YG.note(YG.randInt(8));
      target++;
      if (target > N) { lv++; addScore(100); YG.good(); reset(); hud(); }
    } else { score = Math.max(0, score - 8); comboBreak(); YG.bad(); hud(); }
  }
  function comboBreak() {}
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    nums.forEach(function (n) {
      var isTarget = n.v === target, r = isTarget ? 26 : 22;
      c.fillStyle = isTarget ? 'rgba(163,230,53,.28)' : 'rgba(255,255,255,.06)';
      c.beginPath(); c.arc(n.x, n.y, r, 0, Math.PI * 2); c.fill();
      c.strokeStyle = isTarget ? '#a3e635' : 'rgba(74,222,128,.25)'; c.lineWidth = isTarget ? 3 : 1.5; c.stroke();
      c.fillStyle = isTarget ? '#eafff2' : '#8fae9e'; c.font = (isTarget ? 'bold ' : '') + (isTarget ? 20 : 16) + 'px sans-serif';
      c.fillText(String(n.v), n.x, n.y);
    });
    c.fillStyle = 'rgba(4,20,12,.9)'; c.fillRect(0, 0, W, 28);
    c.fillStyle = '#a3e635'; c.font = 'bold 13px sans-serif'; c.textAlign = 'left'; c.fillText('依次点击 ' + target + ' 到 ' + N + ' · 剩余 ' + Math.ceil(timeLeft) + 's', 12, 14);
  }
  function frame(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now; timeLeft -= dt;
    if (timeLeft <= 0) finish('时间到', '点到了 ' + (target - 1) + '/' + N);
    draw(); raf = requestAnimationFrame(frame);
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; lv = 1; running = true; reset(); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
    for (var i = nums.length - 1; i >= 0; i--) {
      if (Math.hypot(nums[i].x - x, nums[i].y - y) < 28) { tap(nums[i].v); break; }
    }
  });
  reset(); hud(); draw();
})();
