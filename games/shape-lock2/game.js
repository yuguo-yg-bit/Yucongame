(function () {
  'use strict';
  var ID = 'shape-lock2';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 420;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0;
  var SHAPES = ['🔺','🔵','🟨','🟩','⭐','❤️','⬜','🟣','🟠'];
  var R = 3, C = 3, CS = 92, OX = 142, OY = 30;
  var seq = [], input = 0, level = 1, showIdx = -1, showT = 0, phase = 'show';

  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '第' + level + '关';
  }
  function addScore(n) { score = Math.max(0, score + n); hud(); }
  function finish(title, text) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '失败');
    $('ovText').textContent = (text || '') + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
  }
  function startLevel() {
    seq = []; input = 0; phase = 'show'; showIdx = -1; showT = .5;
    var len = 2 + level;
    for (var i = 0; i < len; i++) seq.push(YG.randInt(SHAPES.length));
  }
  function reset() { level = 1; score = 0; startLevel(); }
  function tap(idx) {
    if (!running || phase !== 'input') return;
    if (idx === seq[input]) {
      input++; YG.note(idx);
      if (input === seq.length) {
        addScore(40 + level * 30); YG.good(); level++;
        setTimeout(function () { if (running) startLevel(); }, 600);
      }
    } else { YG.bad(); finish('记错了', '第 ' + level + ' 关 · 正确顺序已打乱'); }
  }
  function update(dt) {
    if (phase !== 'show') return;
    showT -= dt;
    if (showT <= 0) {
      showIdx++;
      if (showIdx < 0) { showIdx = 0; }
      if (showIdx >= seq.length) { phase = 'input'; showIdx = -1; return; }
      YG.tone(400 + seq[showIdx] * 60, .18, 'sine', .05);
      showT = Math.max(.3, .68 - level * .03);
    }
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    for (var i = 0; i < R; i++) for (var j = 0; j < C; j++) {
      var idx = i * C + j, x = OX + j * CS, y = OY + i * CS;
      var lit = phase === 'show' && showIdx >= 0 && idx === seq[showIdx];
      c.fillStyle = lit ? 'rgba(163,230,53,.42)' : 'rgba(255,255,255,.05)';
      c.fillRect(x + 3, y + 3, CS - 6, CS - 6);
      c.strokeStyle = lit ? '#a3e635' : 'rgba(74,222,128,.2)'; c.lineWidth = lit ? 3 : 1.5; c.strokeRect(x + 3, y + 3, CS - 6, CS - 6);
      c.font = '40px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(SHAPES[idx], x + CS / 2, y + CS / 2);
    }
    c.fillStyle = phase === 'show' ? '#f4c95d' : '#a3e635'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center';
    c.fillText(phase === 'show' ? '记住亮起顺序…' : '按顺序点出 ' + input + '/' + seq.length, W / 2, H - 12);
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
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
    var j = Math.floor((x - OX) / CS), i = Math.floor((y - OY) / CS);
    if (i >= 0 && i < R && j >= 0 && j < C) tap(i * C + j);
  });
  reset(); hud(); draw();
})();
