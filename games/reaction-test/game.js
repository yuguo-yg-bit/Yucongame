/* 极速反应 · 五轮测速，取平均反应时间计分 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var KEY = 'reaction-test';
  var ROUNDS = 5;
  var state = 'idle', round = 0, results = [], goAt = 0, scheduled = 0, score = 0, falseStart = 0, lastMs = 0;

  function hud() { $('score').textContent = score; $('extra').textContent = state === 'idle' ? '0' : Math.min(ROUNDS, round + 1); $('best').textContent = YG.best(KEY) || '--'; }
  function start() {
    round = 0; results = []; score = 0; falseStart = 0; lastMs = 0;
    $('overlay').classList.add('hidden'); $('ctrl').classList.add('hidden');
    $('hint').textContent = '看到绿色立刻点击画面或按空格，抢跑会被罚时'; hud(); nextRound();
  }
  function end() {
    state = 'done';
    var avg = results.reduce(function (a, b) { return a + b; }, 0) / Math.max(1, results.length);
    score = Math.max(0, Math.round(10000 - avg * 10 - falseStart * 300));
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = '测试完成';
    $('ovText').textContent = '平均反应 ' + Math.round(avg) + 'ms · 得分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再测一次'; $('overlay').classList.remove('hidden'); hud(); YG.good();
  }
  function nextRound() {
    if (round >= ROUNDS) { end(); return; }
    clearTimeout(scheduled);
    state = 'wait'; lastMs = 0; hud(); draw();
    scheduled = setTimeout(function () {
      state = 'go'; goAt = performance.now(); draw(); YG.tone(880, .12, 'sine', .07);
    }, 1200 + Math.random() * 2600 + falseStart * 400);
  }
  function tap() {
    if (state === 'idle' || state === 'done') return;
    if (state === 'wait') {
      clearTimeout(scheduled); falseStart++; lastMs = -1; YG.bad();
      $('hint').textContent = '抢跑！本次作废，重新来过'; hud(); draw();
      scheduled = setTimeout(nextRound, 900); state = 'penalty'; return;
    }
    if (state === 'go') {
      var ms = Math.round(performance.now() - goAt);
      results.push(ms); lastMs = ms; round++; YG.good();
      $('hint').textContent = '本轮 ' + ms + 'ms' + (ms < 200 ? ' ⚡ 神反应！' : ms < 320 ? ' 👍 不错' : ' 继续加油');
      hud(); draw();
      clearTimeout(scheduled); scheduled = setTimeout(nextRound, 850);
      state = 'result';
    }
  }
  function draw() {
    ctx.fillStyle = '#050d09'; ctx.fillRect(0, 0, W, H);
    var bg = state === 'go' ? '#15803d' : state === 'wait' ? '#7f1d1d' : state === 'result' ? '#14532d' : '#0c1c15';
    ctx.fillStyle = bg; ctx.fillRect(20, 90, W - 40, 300);
    ctx.strokeStyle = 'rgba(163,230,53,.4)'; ctx.lineWidth = 2; ctx.strokeRect(20, 90, W - 40, 300);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    var txt = state === 'go' ? '点击！' : state === 'wait' ? '等待绿灯…' : state === 'penalty' ? '抢跑罚时' : state === 'result' ? lastMs + ' ms' : '准备开始';
    ctx.fillStyle = '#eafff2'; ctx.font = 'bold 56px sans-serif'; ctx.fillText(txt, W / 2, 220);
    ctx.fillStyle = '#a3e635'; ctx.font = '18px sans-serif';
    ctx.fillText('第 ' + Math.min(ROUNDS, round + 1) + ' / ' + ROUNDS + ' 轮', W / 2, 280);
    ctx.fillStyle = '#8fae9e'; ctx.font = '14px sans-serif';
    ctx.fillText(results.length ? '最近：' + results.join(' · ') + ' ms' : '五轮平均决定最终得分', W / 2, 430);
    // 进度点
    for (var i = 0; i < ROUNDS; i++) {
      ctx.fillStyle = i < results.length ? '#a3e635' : 'rgba(255,255,255,.16)';
      ctx.beginPath(); ctx.arc(W / 2 - (ROUNDS - 1) * 14 + i * 28, 470, 6, 0, 7); ctx.fill();
    }
  }
  document.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { tap(); e.preventDefault(); } });
  cv.addEventListener('pointerdown', tap);
  $('newBtn').addEventListener('click', start); $('ovAgain').addEventListener('click', start);
  hud(); draw();
})();
