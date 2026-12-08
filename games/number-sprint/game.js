(function () {
  'use strict';
  var ID = 'number-sprint';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  var score, running, raf, last, bestAtStart, tiles, next, time, startT, cols, rows;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = Math.min(next, tiles.length) + '/' + tiles.length;
  }
  function layout() {
    cols = 4; rows = 3;
    var bw = 130, bh = 100, gx = (W - cols * bw - (cols - 1) * 14) / 2, gy = 70;
    tiles = [];
    for (var i = 1; i <= 12; i++) {
      tiles.push({ n: i, col: (i - 1) % cols, row: Math.floor((i - 1) / cols), bw: bw, bh: bh, gx: gx, gy: gy });
    }
    YG.shuffle(tiles);
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; next = 1; time = 40; startT = performance.now();
    layout(); hud(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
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
    var dt = (now - last) / 1000; last = now; time -= dt;
    if (time <= 0) { finish('40 秒结束，点到 ' + (next - 1) + ' 个。'); return; }
    draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#08150f'; c.fillRect(0, 0, W, H);
    tiles.forEach(function (t) {
      var x = t.gx + t.col * (t.bw + 14), y = t.gy + t.row * (t.bh + 14);
      var done = t.n < next;
      c.fillStyle = done ? 'rgba(34,197,94,.12)' : 'rgba(255,255,255,.04)';
      c.fillRect(x, y, t.bw, t.bh);
      c.strokeStyle = done ? 'rgba(74,222,128,.25)' : (t.n === next ? '#a3e635' : 'rgba(74,222,128,.3)');
      c.lineWidth = t.n === next ? 3 : 2; c.strokeRect(x, y, t.bw, t.bh);
      c.fillStyle = done ? '#3b6b4f' : (t.n === next ? '#a3e635' : '#e9f7ef');
      c.font = 'bold 44px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(done ? '✓' : t.n, x + t.bw / 2, y + t.bh / 2 + 2);
    });
    c.textBaseline = 'alphabetic';
    c.fillStyle = '#f4c95d'; c.font = '13px sans-serif'; c.textAlign = 'left';
    c.fillText('剩余 ' + Math.max(0, Math.ceil(time)) + 's · 下一个：' + next, 16, 24);
  }
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) / r.width * W, my = (e.clientY - r.top) / r.height * H;
    for (var i = 0; i < tiles.length; i++) {
      var t = tiles[i], x = t.gx + t.col * (t.bw + 14), y = t.gy + t.row * (t.bh + 14);
      if (mx >= x && mx <= x + t.bw && my >= y && my <= y + t.bh) {
        if (t.n === next) {
          next++; score += 10 + Math.floor(time / 4); YG.good(); hud();
          if (next > tiles.length) { score += 100; hud(); finish('全部排完，速度奖励 +100！'); }
        } else { score = Math.max(0, score - 5); YG.bad(); hud(); }
        break;
      }
    }
    e.preventDefault();
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  score = 0; next = 1; time = 40; layout(); hud(); draw();
})();