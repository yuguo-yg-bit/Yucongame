(function () {
  'use strict';
  var ID = 'shape-sequence';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  var SHAPES = ['●', '■', '▲', '★', '◆', '♥'];
  var COL = ['#f87171', '#facc15', '#4ade80', '#60a5fa', '#c084fc', '#fb7185'];
  var score, running, bestAtStart, level, seq, input, showing, showIdx, showTimer, msg, msgT;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = level;
  }
  function startShow() {
    showing = true; showIdx = 0; showTimer = 0; input = 0; msg = '看好顺序…'; msgT = 1;
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; level = 1;
    seq = []; input = 0; nextLevel(); hud();
  }
  function nextLevel() {
    seq = [];
    for (var i = 0; i < level + 2; i++) seq.push(YG.randInt(SHAPES.length));
    input = 0; startShow();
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
      if (input >= seq.length) { score += 10 * level; level++; hud(); setTimeout(function () { if (running) nextLevel(); }, 500); }
    } else { YG.bad(); finish(); }
  }
  function tick(now) {
    if (!running) return;
    if (showing) {
      showTimer += .016;
      if (showTimer > .6) {
        showTimer = 0; showIdx++;
        if (showIdx >= seq.length) { showing = false; msg = '轮到你了！按 order 点击'; msgT = 1.2; }
      }
    }
    if (msgT > 0) msgT -= .016;
    draw(); requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    var cols = 3, rows = 2, bw = 150, bh = 120, gx = (W - cols * bw - (cols - 1) * 20) / 2, gy = 110;
    for (var i = 0; i < SHAPES.length; i++) {
      var col = i % cols, row = Math.floor(i / cols);
      var x = gx + col * (bw + 20), y = gy + row * (bh + 20);
      var lit = showing && showIdx < seq.length && seq[showIdx] === i && showTimer < .38;
      c.fillStyle = lit ? 'rgba(163,230,53,.28)' : 'rgba(255,255,255,.04)';
      c.fillRect(x, y, bw, bh);
      c.strokeStyle = lit ? COL[i] : 'rgba(74,222,128,.25)'; c.lineWidth = lit ? 4 : 2; c.strokeRect(x, y, bw, bh);
      c.fillStyle = lit ? COL[i] : '#6b8f79'; c.font = '64px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(SHAPES[i], x + bw / 2, y + bh / 2 + 2);
    }
    c.textBaseline = 'alphabetic';
    c.fillStyle = '#a3e635'; c.font = 'bold 16px sans-serif'; c.textAlign = 'center';
    c.fillText(msg && msgT > 0 ? msg : (showing ? '记忆中…' : ('点击 ' + input + '/' + seq.length)), W / 2, 60);
    c.fillStyle = '#8fae9e'; c.font = '12px sans-serif'; c.fillText('关卡越高，需要记住的图形越多', W / 2, H - 16);
  }
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) / r.width * W, my = (e.clientY - r.top) / r.height * H;
    var cols = 3, bw = 150, bh = 120, gx = (W - cols * bw - (cols - 1) * 20) / 2, gy = 110;
    for (var i = 0; i < SHAPES.length; i++) {
      var col = i % cols, row = Math.floor(i / cols);
      var x = gx + col * (bw + 20), y = gy + row * (bh + 20);
      if (mx >= x && mx <= x + bw && my >= y && my <= y + bh) { pick(i); break; }
    }
    e.preventDefault();
  });
  window.addEventListener('keydown', function (e) {
    if (e.key >= '1' && e.key <= '6') pick(Number(e.key) - 1);
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  score = 0; level = 1; seq = [1, 2, 3]; input = 0; showing = false; msg = ''; msgT = 0; hud(); draw(); requestAnimationFrame(tick);
})();