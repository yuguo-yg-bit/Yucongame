(function () {
  'use strict';
  var ID = 'reaction-race';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  var phase = 'wait', waitT = 0, goT = 0, round = 1, results = [], rivalTime = 0, falseStart = false;

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '第' + round + '/5轮';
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
  function newRound() {
    phase = 'wait'; waitT = 1.2 + Math.random() * 2.5; goT = 0; falseStart = false;
    rivalTime = .22 + Math.random() * .18;
  }
  function reset() { round = 1; results = []; score = 0; newRound(); }
  function go() {
    if (!running) return;
    if (phase === 'wait') {
      falseStart = true; YG.bad();
      if (round <= 5) { results.push('抢跑'); round++; if (round > 5) finish('五轮结束', '抢跑罚时'); else newRound(); }
      return;
    }
    if (phase === 'go') {
      var t = goT; phase = 'done'; YG.good();
      var win = t < rivalTime;
      var pts = win ? Math.round((rivalTime - t) * 600 + 60) : 10;
      addScore(pts);
      results.push((win ? '胜 ' : '负 ') + (t * 1000).toFixed(0) + 'ms');
      if (round >= 5) finish('五轮结束', '结果: ' + results.join(' / '));
      else { round++; setTimeout(function () { if (running) newRound(); }, 900); }
    }
  }
  function update(dt) {
    if (phase === 'wait') { waitT -= dt; if (waitT <= 0) { phase = 'go'; goT = 0; YG.tone(880, .1, 'sine', .06); } }
    else if (phase === 'go') { goT += dt; if (goT > 1.2) { phase = 'done'; results.push('太慢'); if (round >= 5) finish('五轮结束', '结果: ' + results.join(' / ')); else { round++; newRound(); } } }
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    // 跑道
    c.fillStyle = '#0e2b1c'; c.fillRect(40, 120, W - 80, 180);
    for (var k = 1; k < 8; k++) { c.fillStyle = 'rgba(163,230,53,.1)'; c.fillRect(40 + k * (W - 80) / 8, 120, 2, 180); }
    c.fillStyle = '#eafff2'; c.font = 'bold 16px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('你', 44, 96); c.fillText('对手', 44, 326);
    // 进度条
    var myP = phase === 'go' ? Math.min(1, goT / (rivalTime + .3)) : phase === 'done' ? 1 : 0;
    var rivalP = phase === 'go' ? Math.min(1, goT / rivalTime) : phase === 'done' ? 1 : 0;
    c.fillStyle = '#a3e635'; c.fillRect(110, 148, (W - 180) * myP, 18);
    c.fillStyle = '#f87171'; c.fillRect(110, 300, (W - 180) * rivalP, 18);
    // 灯
    var lights = ['#f87171','#f87171','#fbbf24'];
    if (phase === 'go') lights = ['#4ade80','#4ade80','#4ade80'];
    lights.forEach(function (col, i) { c.fillStyle = col; c.beginPath(); c.arc(W / 2 - 60 + i * 60, 60, 18, 0, Math.PI * 2); c.fill(); });
    var msg = phase === 'wait' ? '等待绿灯…抢跑罚时' : phase === 'go' ? 'GO! 快按！' : phase === 'done' ? (falseStart ? '抢跑了！' : '本轮结束') : '';
    c.fillStyle = phase === 'go' ? '#a3e635' : '#86efac'; c.font = 'bold 24px sans-serif'; c.textAlign = 'center'; c.fillText(msg, W / 2, 345);
    c.fillStyle = '#8fae9e'; c.font = '12px sans-serif'; c.fillText('空格 / 点击 起跑 · ' + results.join(' | '), W / 2, 380);
  }
  function frame(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now; update(dt); draw();
    raf = requestAnimationFrame(frame);
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); running = true; reset(); hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  window.addEventListener('keydown', function (e) { if (e.code === 'Space') { go(); e.preventDefault(); } });
  cv.addEventListener('pointerdown', function (e) { go(); e.preventDefault(); });
  reset(); hud(); draw();
})();
