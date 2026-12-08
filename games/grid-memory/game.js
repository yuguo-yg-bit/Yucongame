(function () {
  'use strict';
  var ID = 'grid-memory';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  var score, running, bestAtStart, level, seq, input, showing, showIdx, showTimer, msg;
  var N = 4, CELL = 92, OX = (W - N * CELL) / 2, OY = 46;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = level;
  }
  function nextLevel() {
    seq = [];
    for (var i = 0; i < level + 2; i++) seq.push(YG.randInt(N * N));
    input = 0; showing = true; showIdx = 0; showTimer = 0; msg = '记住顺序…';
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; level = 1; nextLevel(); hud();
  }
  function finish() {
    if (!running) return;
    running = false;
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '记错啦';
    $('ovText').textContent = '你记到了第 ' + level + ' 关　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); YG.best(ID, score); hud();
  }
  function pick(i) {
    if (!running || showing) return;
    if (seq[input] === i) {
      input++; YG.good();
      if (input >= seq.length) { score += 10 * level; level++; hud(); setTimeout(function () { if (running) nextLevel(); }, 450); }
    } else { YG.bad(); finish(); }
  }
  function tick() {
    if (!running) return;
    if (showing) {
      showTimer += .016;
      if (showTimer > .55) {
        showTimer = 0; showIdx++;
        if (showIdx >= seq.length) { showing = false; msg = '轮到你了！'; }
      }
    }
    draw(); requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    for (var i = 0; i < N * N; i++) {
      var col = i % N, row = Math.floor(i / N), x = OX + col * CELL, y = OY + row * CELL;
      var lit = showing && showIdx < seq.length && seq[showIdx] === i && showTimer < .34;
      c.fillStyle = lit ? 'rgba(163,230,53,.5)' : 'rgba(255,255,255,.05)';
      c.fillRect(x + 4, y + 4, CELL - 8, CELL - 8);
      c.strokeStyle = lit ? '#a3e635' : 'rgba(74,222,128,.3)'; c.lineWidth = lit ? 4 : 2;
      c.strokeRect(x + 4, y + 4, CELL - 8, CELL - 8);
    }
    c.fillStyle = '#a3e635'; c.font = 'bold 16px sans-serif'; c.textAlign = 'center';
    c.fillText(showing ? msg : ('点击 ' + input + '/' + seq.length), W / 2, 28);
    c.fillStyle = '#8fae9e'; c.font = '12px sans-serif'; c.fillText('每关多亮一格，考验你的记忆力', W / 2, H - 12);
  }
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) / r.width * W, my = (e.clientY - r.top) / r.height * H;
    var col = Math.floor((mx - OX) / CELL), row = Math.floor((my - OY) / CELL);
    if (col >= 0 && col < N && row >= 0 && row < N) pick(row * N + col);
    e.preventDefault();
  });
  window.addEventListener('keydown', function (e) {
    if (e.key >= '1' && e.key <= '9') pick(Number(e.key) - 1);
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  score = 0; level = 1; seq = [0, 1, 2]; input = 0; showing = false; msg = ''; hud(); draw(); requestAnimationFrame(tick);
})();