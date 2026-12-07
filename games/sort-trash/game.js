/* 垃圾分类 · 把落下的垃圾投进正确的垃圾桶 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var KEY = 'sort-trash';
  var BINS = [
    { name: '可回收', icon: '♻️', color: '#60a5fa' },
    { name: '厨余', icon: '🍂', color: '#a3e635' },
    { name: '有害', icon: '☣️', color: '#f87171' },
    { name: '其他', icon: '🗑️', color: '#9ca3af' }
  ];
  var ITEMS = [
    ['📰', 0], ['🥤', 0], ['📦', 0], ['🔋', 2], ['💊', 2], ['🌡️', 2],
    ['🍎', 1], ['🥬', 1], ['🍚', 1], ['🧻', 3], ['🚬', 3], ['🧴', 3]
  ];
  var items = [], score = 0, combo = 0, round = 0, dropT = 0, running = false, raf = 0, last = 0;

  function hud() { $('score').textContent = score; $('extra').textContent = combo; $('best').textContent = YG.best(KEY) || '--'; }
  function start() {
    items = []; score = 0; combo = 0; round = 0; dropT = 200; running = true;
    $('overlay').classList.add('hidden'); $('ctrl').classList.remove('hidden');
    $('hint').textContent = '点击对应垃圾桶 · 数字键 1-4 也可以'; hud(); last = performance.now(); raf = requestAnimationFrame(loop);
  }
  function end() {
    running = false;
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = '漏掉太多啦';
    $('ovText').textContent = '得分 ' + score + ' · 分类 ' + round + ' 件' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden'); hud(); YG.bad();
  }
  function spawn() {
    var it = ITEMS[YG.randInt(ITEMS.length)];
    items.push({ e: it[0], bin: it[1], x: 60 + Math.random() * (W - 120), y: -20, v: 48 + round * 1.6 });
    round++;
  }
  function sort(idx, bin) {
    if (!running || idx < 0 || idx >= items.length) return;
    var it = items[idx];
    if (it.bin === bin) { combo++; score += 20 + Math.min(30, combo * 3); YG.good(); }
    else { combo = 0; score = Math.max(0, score - 15); YG.bad(); }
    items.splice(idx, 1); hud(); draw();
  }
  function update(dt) {
    dropT -= dt * 1000;
    if (dropT <= 0) { dropT = Math.max(420, 950 - round * 14); spawn(); }
    for (var i = items.length - 1; i >= 0; i--) {
      items[i].y += items[i].v * dt;
      if (items[i].y > H - 92) { items.splice(i, 1); combo = 0; score = Math.max(0, score - 8); YG.bad(); hud(); }
    }
  }
  function draw() {
    ctx.fillStyle = '#07120d'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(163,230,53,.04)'; for (var y = 0; y < H; y += 30) ctx.fillRect(0, y, W, 1);
    items.forEach(function (it) {
      ctx.font = '34px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(it.e, it.x, it.y);
    });
    ctx.fillStyle = '#0e2a1c'; ctx.fillRect(0, H - 88, W, 88);
    var bw = (W - 20) / 4;
    BINS.forEach(function (b, i) {
      var x = 6 + i * (bw + 3), y = H - 80;
      ctx.fillStyle = 'rgba(255,255,255,.05)'; ctx.fillRect(x, y, bw - 3, 68);
      ctx.strokeStyle = b.color; ctx.lineWidth = 2; ctx.strokeRect(x + 1, y + 1, bw - 5, 66);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = '28px sans-serif'; ctx.fillText(b.icon, x + (bw - 3) / 2, y + 26);
      ctx.fillStyle = b.color; ctx.font = '12px sans-serif'; ctx.fillText(b.name, x + (bw - 3) / 2, y + 54);
    });
    ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif'; ctx.textAlign = 'left'; ctx.fillText('已分类 ' + round + ' 件', 10, 18);
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (running) update(dt); draw();
  }
  function binAt(x) {
    if (x < 6) return -1;
    var bw = (W - 20) / 4, i = Math.floor((x - 6) / (bw + 3));
    return i >= 0 && i < 4 ? i : -1;
  }
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    if (y < H - 88) return;
    var bin = binAt(x); if (bin < 0) return;
    // 选最低的那件垃圾
    var best = -1, by = -1;
    items.forEach(function (it, i) { if (it.y > by) { by = it.y; best = i; } });
    sort(best, bin);
  });
  document.addEventListener('keydown', function (e) {
    if (/^[1-4]$/.test(e.key)) {
      var best = -1, by = -1;
      items.forEach(function (it, i) { if (it.y > by) { by = it.y; best = i; } });
      sort(best, Number(e.key) - 1);
    }
  });
  $('newBtn').addEventListener('click', start); $('ovAgain').addEventListener('click', start);
  hud(); raf = requestAnimationFrame(loop);
})();
