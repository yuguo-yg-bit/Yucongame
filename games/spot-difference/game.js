(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('spotCanvas'), ctx = cv.getContext('2d');
  var W = 480, H = 300, COLS = 6, ROWS = 6, cw = 240 / COLS, ch = H / ROWS;
  var left = [], right = [], diffs = [], found = [], startAt = 0, tick = 0, running = false;
  var COLORS = ['#22c55e', '#3b82f6', '#eab308', '#ef4444', '#a855f7', '#06b6d4'];
  var SHAPES = ['circle', 'square', 'triangle', 'star'];

  function cell() { return { c: YG.randInt(COLORS.length), s: YG.randInt(SHAPES.length) }; }
  function newGame() {
    left = []; right = []; diffs = []; found = [];
    for (var i = 0; i < COLS * ROWS; i++) left.push(cell());
    right = left.map(function (c) { return { c: c.c, s: c.s }; });
    var pool = YG.shuffle(Array.from({ length: COLS * ROWS }, function (_, i) { return i; })).slice(0, 5);
    pool.forEach(function (i) { right[i] = { c: (right[i].c + 1 + YG.randInt(COLORS.length - 1)) % COLORS.length, s: right[i].s }; diffs.push(i); });
    startAt = Date.now(); running = true;
    $('overlay').classList.add('hidden'); $('found').textContent = '0/5';
    $('best').textContent = YG.best('spot_best') ? YG.fmtTime(10000 - YG.best('spot_best')) : '--';
    clearInterval(tick); tick = setInterval(function () {
      if (running) $('time').textContent = YG.fmtTime(Math.floor((Date.now() - startAt) / 1000));
    }, 500);
    draw();
  }
  function shape(x, y, type, color) {
    ctx.fillStyle = color; ctx.beginPath();
    if (type === 0) ctx.arc(x, y, 15, 0, 7);
    else if (type === 1) ctx.rect(x - 14, y - 14, 28, 28);
    else if (type === 2) { ctx.moveTo(x, y - 17); ctx.lineTo(x + 16, y + 14); ctx.lineTo(x - 16, y + 14); ctx.closePath(); }
    else {
      for (var i = 0; i < 10; i++) {
        var r = i % 2 ? 7 : 16, a = -Math.PI / 2 + i * Math.PI / 5;
        var px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.closePath();
    }
    ctx.fill();
  }
  function draw() {
    ctx.fillStyle = '#0b1c14'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(74,222,128,.08)'; ctx.fillRect(239, 0, 2, H);
    ctx.font = '600 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#8fae9e';
    ctx.fillText('原图', 120, 18); ctx.fillText('找出 5 处不同', 360, 18);
    for (var i = 0; i < COLS * ROWS; i++) {
      var x = i % COLS, y = Math.floor(i / COLS);
      shape(x * cw + cw / 2, 30 + y * ch + ch / 2, left[i].s, COLORS[left[i].c]);
      shape(240 + x * cw + cw / 2, 30 + y * ch + ch / 2, right[i].s, COLORS[right[i].c]);
    }
    found.forEach(function (i) {
      var x = 240 + (i % COLS) * cw + cw / 2, y = 30 + Math.floor(i / COLS) * ch + ch / 2;
      ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x, y, 22, 0, 7); ctx.stroke();
    });
  }
  function win() {
    running = false; clearInterval(tick);
    var sec = Math.round((Date.now() - startAt) / 1000);
    var isNew = YG.best('spot_best', 10000 - sec);
    $('ovIcon').textContent = '🎉'; $('ovTitle').textContent = '全部找到！';
    $('ovText').textContent = '用时 ' + sec + ' 秒' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再来一局'; $('overlay').classList.remove('hidden'); YG.good();
  }
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    if (x < 240) { YG.tone(180, .08, 'square', .03); return; }
    var cx = Math.floor((x - 240) / cw), cy = Math.floor((y - 30) / ch);
    if (cx < 0 || cy < 0 || cx >= COLS || cy >= ROWS) return;
    var i = cy * COLS + cx;
    if (diffs.indexOf(i) !== -1 && found.indexOf(i) === -1) {
      found.push(i); $('found').textContent = found.length + '/5'; YG.good(); draw();
      if (found.length === 5) win();
    } else { YG.bad(); }
  });
  $('newBtn').addEventListener('click', newGame);
  $('ovAgain').addEventListener('click', newGame);
  newGame();
})();
