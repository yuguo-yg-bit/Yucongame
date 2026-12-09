/* 玉国游戏 · 色彩风暴：光谱工坊
 * 12 关委托 / 配方序列 / 动态色阵 / 特殊格 / 道具与调色台升级 / 彩虹 BOSS */
(function () {
  'use strict';
  var ID = 'color-rush';
  var $ = function (id) { return document.getElementById(id); };
  var KEY = ID + '_meta';
  var meta = (function () {
    var m = { level: 1, stars: {}, coins: 0, bench: 0, items: { hint: 1, shuffle: 1, time: 1 }, ach: {}, total: 0 };
    try { var r = localStorage.getItem('yuconfin_' + KEY); if (r) { var p = JSON.parse(r); m.level = p.level || 1; m.stars = p.stars || {}; m.coins = p.coins || 0; m.bench = p.bench || 0; m.items = p.items || m.items; m.ach = p.ach || {}; m.total = p.total || 0; } } catch (e) {}
    return m;
  })();
  function save() { try { localStorage.setItem('yuconfin_' + KEY, JSON.stringify(meta)); } catch (e) {} }
  var COLORS = [
    { k: 'r', n: '红', c: '#ef4444' }, { k: 'g', n: '绿', c: '#22c55e' },
    { k: 'b', n: '蓝', c: '#3b82f6' }, { k: 'y', n: '黄', c: '#eab308' },
    { k: 'p', n: '紫', c: '#a855f7' }, { k: 'o', n: '橙', c: '#fb923c' }, { k: 'c', n: '青', c: '#22d3ee' }
  ];
  var ACH = [
    { k: 'first', n: '学徒出师', d: '完成第一张委托' }, { k: 'perfect', n: '零失误', d: '零失误完成一关' },
    { k: 'combo20', n: '行云流水', d: '连击达到 20' }, { k: 'purple', n: '紫罗兰', d: '解锁紫色颜料' },
    { k: 'rainbow', n: '彩虹之手', d: '完成彩虹 BOSS' }, { k: 'all', n: '御用调色师', d: '完成全部 12 关' }
  ];
  var S = null, running = false, refreshTimer = 0, tickTimer = 0, toastT = 0, hintUntil = 0, freezeUntil = 0;

  function ach(k) {
    if (meta.ach[k]) return;
    meta.ach[k] = 1; save();
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    if (a) { toast('🏅 ' + a.n); YG.good(); }
  }
  function toast(msg) { $('toast').textContent = msg; $('toast').classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { $('toast').classList.remove('show'); }, 2200); }
  function palette() { var n = S.level <= 3 ? 4 : S.level <= 6 ? 5 : S.level <= 9 ? 6 : 7; return COLORS.slice(0, n); }
  function comboMul() { return Math.min(2, 1 + Math.floor(S.combo / 10) * .1); }
  function hud() {
    $('score').textContent = Math.round(S.score);
    $('time').textContent = Math.max(0, Math.ceil(S.time));
    $('extra').textContent = '❤' + Math.round(S.rep) + ' 💰' + S.coins;
    $('best').textContent = YG.best(ID) || '--';
  }
  function cfg() {
    return {
      dur: Math.min(75, 40 + S.level * 1.8 + meta.bench * 5),
      refresh: Math.max(700, 1600 - S.level * 75),
      orders: S.level <= 3 ? 2 : S.level <= 7 ? 3 : 4,
      length: Math.min(7, 3 + Math.floor(S.level / 2)),
      stain: S.level >= 4 ? Math.min(.16, .06 + S.level * .008) : 0,
      rainbow: S.level >= 7 ? .12 : 0,
      frozen: S.level >= 10 ? .07 : 0
    };
  }
  function makeOrders() {
    var c = cfg(), p = palette(), arr = [];
    for (var i = 0; i < c.orders; i++) {
      var len = c.length - (i > 0 ? 1 : 0);
      if (S.level === 12) len = 10;
      var seq = [];
      for (var j = 0; j < len; j++) seq.push(p[YG.randInt(p.length)].k);
      arr.push({ seq: seq, step: 0, reward: 30 + len * 10 + i * 8 });
    }
    S.orders = arr; S.active = 0;
  }
  function newRun() {
    var c = cfg();
    S.time = c.dur; S.rep = 100; S.combo = 0; S.maxCombo = 0; S.score = 0; S.coins = 0; S.mistakes = 0;
    S.items = { hint: meta.items.hint, shuffle: meta.items.shuffle, time: meta.items.time };
    hintUntil = 0; freezeUntil = 0;
    makeOrders(); paintGrid(); renderOrders(); renderItems(); hud();
  }
  function startLevel(lv) {
    S = { level: lv };
    newRun(); running = true;
    $('overlay').classList.add('hidden'); $('garage').classList.add('hidden'); $('play').classList.remove('hidden');
    clearInterval(refreshTimer); clearInterval(tickTimer);
    refreshTimer = setInterval(function () {
      if (!running || performance.now() < freezeUntil) return;
      paintGrid();
    }, cfg().refresh);
    tickTimer = setInterval(function () {
      if (!running) return;
      S.time -= .1;
      if (S.time <= 0) { end(false, '时限耗尽，委托没能按时交付。'); return; }
      hud();
    }, 100);
    toast('🎨 第 ' + lv + ' 关 · ' + (lv === 12 ? '王室彩虹典礼' : '委托开始'));
  }
  function openGarage() {
    running = false; clearInterval(refreshTimer); clearInterval(tickTimer);
    $('garage').classList.remove('hidden'); $('play').classList.add('hidden');
    var lv = Math.min(12, meta.level);
    $('lvInfo').innerHTML = '第 <b>' + lv + '</b> / 12 关 · ' + (lv === 12 ? '👑 王室彩虹典礼' : '御用染坊委托') +
      '<br><small>金币 ' + meta.coins + ' · 累计 ' + meta.total + ' · 星级 ' + starSum() + '/36</small>';
    $('lvMap').innerHTML = STAR();
    $('benchBox').innerHTML = '<button id="benchBtn">🔧 调色台 Lv' + meta.bench + '/3' +
      '<small>' + (meta.bench >= 3 ? '已满级' : '¥' + (500 + meta.bench * 700)) + '</small></button>' +
      '<button id="buyHint">💡 提示 ×1 ¥120</button><button id="buyShuffle">🔀 洗牌 ×1 ¥180</button><button id="buyTime">⏱ 加时 ×1 ¥220</button>';
    $('startBtn').textContent = '🎨 开始第 ' + lv + ' 关';
    hud0();
  }
  function hud0() { $('score').textContent = meta.total; $('time').textContent = '--'; $('extra').textContent = '💰' + meta.coins; $('best').textContent = YG.best(ID) || '--'; }
  function STAR() { var s = ''; for (var i = 1; i <= 12; i++) s += '<span class="' + (meta.stars[i] ? 'on' : i === meta.level ? 'now' : '') + '">' + (meta.stars[i] || i) + '</span>'; return s; }
  function starSum() { var n = 0; for (var k in meta.stars) n += meta.stars[k]; return n; }
  function buy(k) {
    var cost = { bench: 500 + meta.bench * 700, hint: 120, shuffle: 180, time: 220 }[k];
    if (k === 'bench' && meta.bench >= 3) return;
    if (meta.coins < cost) { toast('金币不足，需要 ' + cost); YG.bad(); return; }
    meta.coins -= cost;
    if (k === 'bench') meta.bench++; else meta.items[k]++;
    save(); YG.good(); toast('🛒 购买成功'); openGarage();
  }
  function showOverlay(title, text, btn, cb, btn2, cb2) {
    $('ovTitle').textContent = title; $('ovText').innerHTML = text;
    $('ovAgain').textContent = btn; $('ovAgain').onclick = cb;
    var b = $('ovBtn2');
    if (btn2) { b.textContent = btn2; b.onclick = cb2; b.classList.remove('hidden'); } else b.classList.add('hidden');
    $('overlay').classList.remove('hidden');
  }
  function end(win, reason) {
    if (!running) return;
    running = false; clearInterval(refreshTimer); clearInterval(tickTimer);
    var stars = win ? (S.mistakes === 0 && S.time > cfg().dur * .4 ? 3 : S.time > cfg().dur * .2 ? 2 : 1) : 0;
    if (win) {
      S.score += Math.round(S.time * 6 + S.rep * 2);
      if (!meta.stars[S.level] || meta.stars[S.level] < stars) meta.stars[S.level] = stars;
      if (S.level >= meta.level && meta.level < 12) meta.level = Math.min(12, S.level + 1);
      ach('first'); if (S.mistakes === 0) ach('perfect');
      if (S.level === 12) { ach('rainbow'); ach('all'); }
      if (starSum() >= 24) ach('purple');
      meta.coins += S.coins;
    } else meta.coins += Math.round(S.coins * .5);
    meta.total += Math.max(0, Math.round(S.score)); save();
    var sc = meta.total; YG.best(ID, sc);
    var next = win && S.level < 12;
    showOverlay(win ? (stars === 3 ? '🌟 完美交付' : '✅ 委托完成') : '💥 委托失败',
      (reason || '') + '<br>第 ' + S.level + ' 关 · 得分 ' + Math.round(S.score) + ' · 金币 +' + S.coins +
      ' · 最高连击 ' + S.maxCombo + (win ? '<br>获得 ' + stars + ' ★' : ''),
      next ? '前往下一关' : win && S.level === 12 ? '完成旅程' : '重试本关',
      next ? function () { $('overlay').classList.add('hidden'); startLevel(S.level + 1); } :
        win && S.level === 12 ? function () { $('overlay').classList.add('hidden'); openGarage(); } :
          function () { $('overlay').classList.add('hidden'); startLevel(S.level); },
      '回到委托列表', function () { $('overlay').classList.add('hidden'); openGarage(); });
    YG[win ? 'good' : 'bad'](); hud();
  }
  function cellKind() {
    var c = cfg(), p = palette(), r = Math.random();
    if (r < c.stain) return { k: 'stain', c: '#3f3f46', n: '污' };
    if (r < c.stain + c.rainbow) return { k: 'rainbow', c: 'linear-gradient(135deg,#ef4444,#eab308,#22c55e,#3b82f6,#a855f7)', n: '✦' };
    if (r < c.stain + c.rainbow + c.frozen) return { k: 'frozen', c: '#67e8f9', n: '❄' };
    var col = p[YG.randInt(p.length)];
    return { k: col.k, c: col.c, n: '' };
  }
  function paintGrid() {
    if (!S || !S.orders) return;
    var g = $('colorGrid'), html = '';
    for (var i = 0; i < 16; i++) {
      var o = cellKind();
      html += '<div class="color-cell" data-i="' + i + '" data-k="' + o.k + '" style="background:' + o.c + '">' +
        '<span>' + o.n + '</span><small>' + (i < 9 ? i + 1 : '') + '</small></div>';
    }
    g.innerHTML = html;
  }
  function target() { var o = S.orders[S.active]; return o ? o.seq[o.step] : null; }
  function renderOrders() {
    $('orders').innerHTML = S.orders.map(function (o, i) {
      var done = o.step >= o.seq.length;
      return '<button class="ord' + (i === S.active ? ' on' : '') + (done ? ' done' : '') + '" data-i="' + i + '">' +
        '<b>委托 ' + (i + 1) + '</b><small>' + (done ? '已完成' : o.seq.map(function (k, j) {
          var col = COLORS.filter(function (x) { return x.k === k; })[0];
          return '<i style="background:' + (j < o.step ? '#a3e635' : col.c) + '"></i>';
        }).join('')) + '</small><span>¥' + o.reward + '</span></button>';
    }).join('');
    var t = target();
    if (t) {
      var col = COLORS.filter(function (x) { return x.k === t; })[0];
      $('targetName').textContent = col.n + '色';
      $('targetName').style.color = col.c;
    }
    $('combo').textContent = '连击 ×' + comboMul().toFixed(1) + '　·　失误 ' + S.mistakes;
  }
  function renderItems() {
    $('items').innerHTML = [['hint', '💡提示', 1], ['shuffle', '🔀洗牌', 2], ['time', '⏱加时', 3]].map(function (x) {
      return '<button data-k="' + x[0] + '"' + (!S.items[x[0]] ? ' disabled' : '') + '>' + x[1] + ' ×' + S.items[x[0]] + ' (' + x[2] + ')</button>';
    }).join('');
  }
  function use(k) {
    if (!running || !S.items[k]) return;
    S.items[k]--; YG.good();
    if (k === 'hint') { hintUntil = performance.now() + 2500; toast('💡 目标色高亮 2.5 秒'); paintHint(); }
    if (k === 'shuffle') { paintGrid(); toast('🔀 色阵已重排'); }
    if (k === 'time') { S.time += 8; toast('⏱ 时间 +8 秒'); }
    renderItems(); hud();
  }
  function paintHint() {
    var t = target();
    Array.prototype.forEach.call($('colorGrid').children, function (el) {
      el.classList.toggle('hint', performance.now() < hintUntil && el.getAttribute('data-k') === t);
    });
  }
  function hit(i) {
    if (!running) return;
    var el = $('colorGrid').children[i]; if (!el) return;
    var k = el.getAttribute('data-k'), o = S.orders[S.active], t = target();
    if (!o || !t) return;
    if (k === 'stain') {
      S.rep = Math.max(0, S.rep - 12); S.mistakes++; S.combo = 0; S.time = Math.max(0, S.time - 4);
      YG.bad(); toast('🖤 污渍格！口碑 -12，时间 -4 秒');
    } else if (k === 'frozen') {
      freezeUntil = performance.now() + 3000; toast('❄️ 色阵冻结 3 秒'); YG.click();
    } else if (k === t || k === 'rainbow') {
      o.step++; S.combo++; S.score += Math.round(12 * comboMul());
      if (S.combo > S.maxCombo) S.maxCombo = S.combo;
      if (S.combo >= 20) ach('combo20');
      YG.note(Math.min(7, o.step % 8));
      if (o.step >= o.seq.length) {
        S.coins += o.reward; S.score += 50; YG.good(); toast('📜 委托完成 +¥' + o.reward);
        var done = S.orders.filter(function (x) { return x.step >= x.seq.length; }).length;
        if (done === S.orders.length) { renderOrders(); end(true); return; }
        while (S.orders[S.active] && S.orders[S.active].step >= S.orders[S.active].seq.length) S.active = (S.active + 1) % S.orders.length;
      }
      paintGrid();
    } else {
      S.rep = Math.max(0, S.rep - 8); S.mistakes++; S.combo = 0; S.time = Math.max(0, S.time - 3);
      YG.bad(); toast('❌ 颜色不对！口碑 -8，时间 -3 秒');
      paintGrid();
    }
    if (S.rep <= 0) { end(false, '口碑归零，染坊被收回了。'); return; }
    renderOrders(); renderItems(); hud();
  }
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    var n = parseInt(e.key, 10);
    if (n >= 1 && n <= 16) hit(n - 1);
    else if (e.key === 'q') use('hint'); else if (e.key === 'w') use('shuffle'); else if (e.key === 'e') use('time');
  });
  $('colorGrid').addEventListener('click', function (e) {
    var c = e.target.closest('.color-cell'); if (c) hit(Number(c.getAttribute('data-i')));
  });
  $('orders').addEventListener('click', function (e) {
    var b = e.target.closest('.ord'); if (!b) return;
    var i = Number(b.getAttribute('data-i'));
    if (S.orders[i] && S.orders[i].step < S.orders[i].seq.length) { S.active = i; renderOrders(); YG.click(); }
  });
  $('items').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b) use(b.getAttribute('data-k')); });
  $('benchBox').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.id === 'benchBtn') buy('bench');
    else buy(b.id === 'buyHint' ? 'hint' : b.id === 'buyShuffle' ? 'shuffle' : 'time');
  });
  $('startBtn').addEventListener('click', function () { YG.click(); startLevel(Math.min(12, meta.level)); });
  $('newBtn').addEventListener('click', function () {
    YG.click(); meta.level = 1; meta.stars = {}; meta.coins = 0; meta.total = 0; meta.bench = 0;
    meta.items = { hint: 1, shuffle: 1, time: 1 }; meta.ach = {}; save();
    openGarage(); showOverlay('🎨 光谱工坊', '按委托书配方顺序点击对应颜色。点错扣口碑与时间，连击加分。' +
      '<br>第 4 关起有紫色、污渍格与彩虹万能格；第 12 关为 10 步彩虹大典。' +
      '<br>金币可升级调色台、补充提示/洗牌/加时道具。', '开始调色', function () { $('overlay').classList.add('hidden'); openGarage(); });
  });
  S = { level: 1, orders: [], score: 0, time: 40, rep: 100, combo: 0, mistakes: 0, coins: 0, items: {} };
  openGarage();
  showOverlay('🎨 光谱工坊', '按委托书配方顺序点击对应颜色。点错扣口碑与时间，连击加分。' +
    '<br>第 4 关起有紫色、污渍格与彩虹万能格；第 12 关为 10 步彩虹大典。' +
    '<br>金币可升级调色台、补充提示/洗牌/加时道具。', '开始调色', function () { $('overlay').classList.add('hidden'); openGarage(); });
})();
