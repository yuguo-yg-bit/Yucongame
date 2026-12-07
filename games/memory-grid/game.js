/* 记忆方格 · 记住亮起顺序并依次点出 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var KEY = 'memory-grid';
  var N = 3, CELL = 100, GAP = 10, OX = (W - (N * CELL + (N - 1) * GAP)) / 2, OY = 130;
  var seq = [], input = 0, phase = 'idle', score = 0, level = 1, flashIdx = -1, showTimer = 0;

  function hud() { $('score').textContent = score; $('extra').textContent = level; $('best').textContent = YG.best(KEY) || '--'; }
  function start() {
    score = 0; level = 1; seq = []; input = 0; phase = 'idle';
    $('overlay').classList.add('hidden'); $('ctrl').classList.add('hidden');
    $('hint').textContent = '记住亮起的格子顺序，再依次点击'; hud(); nextLevel();
  }
  function nextLevel() {
    seq.push(YG.randInt(N * N)); input = 0; phase = 'show'; flashIdx = -1; showTimer = 0;
    $('hint').textContent = '记住亮起的顺序…'; draw();
    var i = 0;
    var iv = setInterval(function () {
      if (phase !== 'show') { clearInterval(iv); return; }
      flashIdx = seq[i]; YG.note(seq[i]); draw();
      i++;
      if (i >= seq.length) {
        clearInterval(iv);
        setTimeout(function () { if (phase === 'show') { flashIdx = -1; phase = 'input'; $('hint').textContent = '按顺序点击格子'; draw(); } }, 420);
      }
    }, 480);
  }
  function end() {
    phase = 'done';
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = '记错了';
    $('ovText').textContent = '得分 ' + score + ' · 到达第 ' + level + ' 关' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud(); YG.bad();
  }
  function tap(e) {
    if (phase !== 'input') return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    var c = Math.floor((x - OX) / (CELL + GAP)), rr = Math.floor((y - OY) / (CELL + GAP));
    if (c < 0 || c >= N || rr < 0 || rr >= N) return;
    var i = rr * N + c;
    if (i === seq[input]) {
      input++; score += 10 + level * 2; YG.good(); hud();
      if (input >= seq.length) { level++; score += 50; setTimeout(nextLevel, 320); }
      draw();
    } else { end(); }
  }
  function draw() {
    ctx.fillStyle = '#07120d'; ctx.fillRect(0, 0, W, H);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#86efac'; ctx.font = '17px sans-serif'; ctx.fillText('第 ' + level + ' 关 · ' + seq.length + ' 个方格', W / 2, 62);
    ctx.fillStyle = '#8fae9e'; ctx.font = '13px sans-serif';
    ctx.fillText(phase === 'show' ? '看好顺序…' : phase === 'input' ? '点击 ' + (input + 1) + ' / ' + seq.length : '准备开始', W / 2, 92);
    for (var rr = 0; rr < N; rr++) for (var c = 0; c < N; c++) {
      var i = rr * N + c, x = OX + c * (CELL + GAP), y = OY + rr * (CELL + GAP);
      var lit = flashIdx === i;
      ctx.fillStyle = lit ? '#a3e635' : 'rgba(34,197,94,.12)';
      ctx.fillRect(x, y, CELL, CELL);
      ctx.strokeStyle = lit ? '#eafff2' : 'rgba(74,222,128,.3)'; ctx.lineWidth = lit ? 3 : 1;
      ctx.strokeRect(x + .5, y + .5, CELL - 1, CELL - 1);
      ctx.fillStyle = lit ? '#062014' : 'rgba(163,230,53,.25)'; ctx.font = '28px sans-serif';
      ctx.fillText(['🌿', '🍃', '🌱', '🍀', '🌵', '🌻', '🌾', '🌸', '🌺'][i], x + CELL / 2, y + CELL / 2);
    }
  }
  cv.addEventListener('pointerdown', tap);
  $('newBtn').addEventListener('click', start); $('ovAgain').addEventListener('click', start);
  hud(); draw();
})();
