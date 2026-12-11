/* 玉国游戏 · 接水果：果园丰收 · 四季订单
 * 12 关 / 四季 / 订单目标 / 天气物理 / 三道具 / 连击 / 鼹鼠王 BOSS / 永久成长 */
(function () {
  'use strict';
  var ID = 'fruit-catcher';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('fruitCanvas'), ctx = cv.getContext('2d');
  var W = 400, H = 520;
  var KEY = ID + '_meta';

  // ---------- 永久存档 ----------
  var meta = (function () {
    var m = { level: 1, stars: {}, up: { basket: 0, life: 0, magnet: 0, slow: 0, shield: 0 }, ach: {}, total: 0, seasons: {} };
    try { var p = JSON.parse(localStorage.getItem('yuconfin_' + KEY)); if (p) {
      m.level = p.level || 1; m.stars = p.stars || {}; m.up = p.up || m.up;
      m.ach = p.ach || {}; m.total = p.total || 0; m.seasons = p.seasons || {};
    } } catch (e) {}
    return m;
  })();
  function save() { try { localStorage.setItem('yuconfin_' + KEY, JSON.stringify(meta)); } catch (e) {} }

  // ---------- 配置数据 ----------
  var SEASONS = ['春 · 草莓园', '夏 · 西瓜田', '秋 · 苹果林', '冬 · 柿子树'];
  var FRUITS = [
    { n: '草莓', e: '🍓', c: '#f43f5e' }, { n: '樱桃', e: '🍒', c: '#e11d48' },
    { n: '西瓜', e: '🍉', c: '#22c55e' }, { n: '芒果', e: '🥭', c: '#f59e0b' },
    { n: '苹果', e: '🍎', c: '#ef4444' }, { n: '葡萄', e: '🍇', c: '#a855f7' },
    { n: '柿子', e: '🍊', c: '#f97316' }, { n: '雪梨', e: '🍐', c: '#84cc16' }
  ];
  var WMAP = ['晴', '雷雨', '大风', '黄昏'];
  var WEATHER = [
    { k: '晴', ic: '☀️', desc: '晴空万里，果实平稳下落' },
    { k: '雷雨', ic: '⛈️', desc: '雷雨加速下坠，偶有闪电' },
    { k: '大风', ic: '💨', desc: '大风让果实左右飘移' },
    { k: '黄昏', ic: '🌆', desc: '黄昏视野变暗，注意分辨' }
  ];
  var ACH = [
    { k: 'first', n: '初来乍到', d: '完成第一关' }, { k: 'combo20', n: '接果达人', d: '连击达到 20' },
    { k: 'perfect', n: '零失误', d: '满生命完成一关' }, { k: 'boss', n: '驱赶鼹鼠王', d: '击败贪吃鼹鼠王' },
    { k: 'four', n: '四季丰收', d: '集齐四季图鉴' }, { k: 'allstar', n: '果园大师', d: '累计 36 颗星' }
  ];
  var UP = [
    { k: 'basket', n: '加宽篮子', ic: '🧺', max: 5, cost: function (l) { return 120 + l * 90; } },
    { k: 'life', n: '额外生命', ic: '❤️', max: 3, cost: function (l) { return 220 + l * 180; } },
    { k: 'magnet', n: '磁吸', ic: '🧲', max: 3, cost: function (l) { return 180 + l * 140; } },
    { k: 'slow', n: '慢化', ic: '🐢', max: 3, cost: function (l) { return 200 + l * 150; } },
    { k: 'shield', n: '护盾', ic: '🛡️', max: 3, cost: function (l) { return 240 + l * 170; } }
  ];

  var S = null, running = false, raf = 0, last = 0, spawnT = 0, toastT = 0, flashT = 0;
  var keys = { left: false, right: false };

  function ach(k) {
    if (meta.ach[k]) return;
    meta.ach[k] = 1; save();
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    if (a) { toast('🏅 成就解锁：' + a.n); YG.good(); }
  }
  function toast(msg) { $('toast').textContent = msg; $('toast').classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { $('toast').classList.remove('show'); }, 2300); }
  function starSum() { var n = 0; for (var k in meta.stars) n += meta.stars[k]; return n; }
  function seasonOf(lv) { return Math.min(3, Math.floor((lv - 1) / 3)); }

  function cfg() {
    var lv = S.level, q = seasonOf(lv);
    return {
      dur: 38 + Math.min(20, lv * 1.5),
      spawn: Math.max(300, 720 - lv * 32),
      speed: 120 + lv * 9,
      bad: lv <= 3 ? 0.10 : lv <= 6 ? 0.14 : lv <= 9 ? 0.18 : 0.22,
      weather: lv === 12 ? '雷雨' : WMAP[q],
      orders: lv <= 3 ? 1 : lv <= 9 ? 2 : 3,
      need: Math.min(12, 5 + lv)
    };
  }

  function buildOrders() {
    var c = cfg(), s = seasonOf(S.level), pool = [s * 2, s * 2 + 1];
    S.orders = [];
    for (var i = 0; i < c.orders; i++) {
      var f = FRUITS[pool[i % 2]];
      S.orders.push({ name: f.n, e: f.e, need: Math.max(4, Math.round(c.need * (i === 0 ? 1 : .75))), got: 0 });
    }
    if (S.level === 12) S.orders.push({ name: '鼹鼠王', e: '🐹', need: 18, got: 0, boss: true });
  }

  function newRun() {
    var c = cfg();
    S.time = c.dur; S.score = 0; S.combo = 0; S.maxCombo = 0;
    S.life = 3 + meta.up.life; S.maxLife = S.life;
    S.items = { magnet: meta.up.magnet, slow: meta.up.slow, shield: meta.up.shield };
    S.magnetUntil = 0; S.slowUntil = 0; S.shieldOn = 0;
    S.drops = []; S.parts = []; S.floats = []; S.hit = 0; S.served = 0; S.basketX = W / 2;
    S.bossHP = S.level === 12 ? 3 : 0; S.bossPhase = 0;
    S.weather = c.weather; S.weatherT = 0;
    buildOrders(); renderOrders(); hud(); updateItemBadges();
  }

  function startLevel(lv) {
    S = { level: lv };
    newRun(); running = true;
    $('overlay').classList.add('hidden'); $('garage').classList.add('hidden');
    $('items').classList.remove('hidden');
    last = performance.now(); spawnT = 400; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    toast('🍎 第 ' + S.level + ' 关 · ' + SEASONS[seasonOf(lv)] + '　' + WEATHER.filter(function (w) { return w.k === S.weather; })[0].desc);
  }

  function openGarage() {
    running = false; cancelAnimationFrame(raf);
    $('garage').classList.remove('hidden'); $('items').classList.add('hidden');
    var lv = Math.min(12, meta.level);
    $('lvInfo').innerHTML = '第 <b>' + lv + '</b> / 12 关 · ' + SEASONS[seasonOf(lv)] +
      '<br>' + (lv === 12 ? '👑 最终决战：贪吃鼹鼠王' : '目标：在时限内完成全部订单') +
      '<br><small>累计得分 ' + meta.total + ' · 星级 ' + starSum() + '/36</small>';
    $('upList').innerHTML = UP.map(function (u) {
      var l = meta.up[u.k], c = u.cost(l);
      return '<button data-u="' + u.k + '"' + (l >= u.max ? ' disabled' : '') + '>' + u.ic + ' ' + u.n + ' Lv' + l +
        '<small>' + (l >= u.max ? '满级' : '¥' + c) + '</small></button>';
    }).join('');
    $('lvMap').innerHTML = levelMap();
    drawIdle(); hud0();
  }
  function levelMap() { var s = ''; for (var i = 1; i <= 12; i++) s += '<span class="' + (meta.stars[i] ? 'on' : i === meta.level ? 'now' : '') + '">' + (meta.stars[i] || i) + '</span>'; return s; }
  function hud0() { $('score').textContent = meta.total; $('time').textContent = '--'; $('combo').textContent = 'x1'; $('best').textContent = YG.best(ID) || '--'; }
  function hud() {
    $('score').textContent = Math.round(S.score); $('time').textContent = Math.max(0, Math.ceil(S.time));
    $('combo').textContent = 'x' + (1 + Math.min(2, Math.floor(S.combo / 5)));
    $('best').textContent = YG.best(ID) || '--';
  }
  function buy(k) {
    var u = UP.filter(function (x) { return x.k === k; })[0], l = meta.up[k], c = u.cost(l);
    if (l >= u.max) return;
    if (meta.total < c) { toast('金币不足，需要 ¥' + c); YG.bad(); return; }
    meta.total -= c; meta.up[k]++; save(); YG.good(); toast(u.n + ' 升到 Lv' + meta.up[k]); openGarage();
  }

  function showOverlay(title, html, btn, cb, btn2, cb2) {
    $('ovTitle').textContent = title; $('ovText').innerHTML = html;
    $('ovAgain').textContent = btn; $('ovAgain').onclick = cb;
    var b = $('ovBtn2');
    if (btn2) { b.textContent = btn2; b.onclick = cb2; b.classList.remove('hidden'); } else b.classList.add('hidden');
    $('overlay').classList.remove('hidden');
  }

  function judgeWin() {
    for (var i = 0; i < S.orders.length; i++) if (S.orders[i].got < S.orders[i].need) return false;
    return true;
  }
  function end(win, reason) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var stars = 0, reward = 0;
    if (win) {
      stars = 1;
      if (S.hit === 0 && S.life === S.maxLife) stars = 3;
      else if (S.maxCombo >= 10 || S.life >= S.maxLife - 1) stars = 2;
      meta.stars[S.level] = Math.max(meta.stars[S.level] || 0, stars);
      meta.seasons[seasonOf(S.level)] = 1;
      reward = Math.round(40 + S.level * 8 + stars * 20 + S.score * .05);
      meta.total += reward;
      if (S.level >= meta.level && S.level < 12) meta.level = S.level + 1;
      if (S.level === 12) meta.level = 12;
      save();
      if (S.level === 1) ach('first');
      if (S.hit === 0) ach('perfect');
      if (S.level === 12) ach('boss');
      if (starSum() >= 36) ach('allstar');
      var allSeason = true; for (var q = 0; q < 4; q++) if (!meta.seasons[q]) allSeason = false;
      if (allSeason) ach('four');
    } else {
      meta.total += Math.round(S.score * .05 * .5); save();
    }
    var isNew = YG.best(ID, Math.round(meta.total + S.score));
    hud();
    var html = reason + '<br><small>本关得分 ' + Math.round(S.score) + ' · 最高连击 ' + S.maxCombo +
      ' · 订单 ' + S.orders.filter(function (o) { return o.got >= o.need; }).length + '/' + S.orders.length +
      (win ? ' · 金币 +' + reward : '') + '</small>' + (isNew ? '<br>🎉 刷新最佳！' : '');
    if (win) {
      showOverlay(stars === 3 ? '🌟 完美丰收' : '🎉 订单完成', html + '<br>' + '★'.repeat(stars) + '☆'.repeat(3 - stars),
        S.level < 12 ? '下一关' : '再玩一次', function () { if (S.level < 12) startLevel(S.level + 1); else openGarage(); },
        '返回工坊', openGarage);
      YG.good();
    } else {
      showOverlay('💥 挑战失败', html, '重试本关', function () { startLevel(S.level); }, '返回工坊', openGarage);
      YG.bad();
    }
  }

  function spawn() {
    var c = cfg();
    var isBoss = S.level === 12 && S.bossPhase >= 1 && Math.random() < .2;
    var isBad = !isBoss && Math.random() < c.bad;
    var s = seasonOf(S.level), pool = [s * 2, s * 2 + 1];
    var f = FRUITS[pool[YG.randInt(2)]];
    var emo = isBoss ? '🐹' : isBad ? (S.weather === '黄昏' ? '🐛' : S.level > 9 ? '❄️' : '🐛') : f.e;
    var heavy = isBoss ? 1.5 : (f.e === '🍉' ? 1.3 : f.e === '🍇' ? .85 : 1);
    var sp = c.speed * heavy * (S.slowUntil > performance.now() ? .5 : 1) * (S.weather === '雷雨' ? 1.3 : 1);
    S.drops.push({
      x: 30 + Math.random() * (W - 60), y: -30, v: sp,
      emo: emo, bad: isBad, boss: isBoss, fruit: f.n, r: isBoss ? 26 : 18,
      sway: Math.random() * 6.28, drift: S.weather === '大风' ? (Math.random() * 2 - 1) * 55 : 0
    });
  }

  function catchDrop(d) {
    if (d.bad) {
      if (S.shieldOn > 0) { S.shieldOn--; toast('🛡️ 护盾挡下了！'); YG.tone(300, .12, 'square', .05); }
      else { S.life--; S.combo = 0; S.hit++; YG.bad(); flashT = .3; }
      return;
    }
    if (d.boss) {
      S.bossHP--; S.bossPhase = 3 - S.bossHP;
      S.score += 60; S.combo++; YG.good(); floatText('BOSS -1', d.x, d.y, '#fca5a5');
      if (S.bossHP <= 0) S.orders[S.orders.length - 1].got = S.orders[S.orders.length - 1].need;
      renderOrders(); return;
    }
    var matched = false;
    for (var i = 0; i < S.orders.length; i++) {
      var o = S.orders[i];
      if (!o.boss && o.name === d.fruit && o.got < o.need) { o.got++; matched = true; break; }
    }
    S.combo++; if (S.combo > S.maxCombo) S.maxCombo = S.combo;
    if (S.combo >= 20) ach('combo20');
    var mult = 1 + Math.min(2, Math.floor(S.combo / 5));
    var gain = matched ? 14 * mult : 4;
    S.score += gain; S.served++;
    floatText('+' + gain + (matched ? ' ✓' : ''), d.x, d.y, matched ? '#a3e635' : '#94a3b8');
    YG.note(S.combo % 8); renderOrders();
  }

  function renderOrders() {
    if (!S) return;
    $('orders').innerHTML = S.orders.map(function (o) {
      var done = o.got >= o.need;
      return '<div class="ord' + (done ? ' done' : '') + (o.boss ? ' boss' : '') + '"><span>' + o.e + ' ' + o.name + '</span><b>' + Math.min(o.got, o.need) + '/' + o.need + '</b></div>';
    }).join('');
  }
  function floatText(t, x, y, c) { S.floats.push({ t: t, x: x, y: y, c: c, life: .9 }); }
  function burst(x, y, c) { for (var i = 0; i < 8; i++) S.parts.push({ x: x, y: y, vx: (Math.random() * 2 - 1) * 90, vy: (Math.random() * 2 - 1) * 90, c: c, life: .5 }); }

  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (running) {
      S.time -= dt;
      spawnT -= dt * 1000;
      if (spawnT <= 0) { spawn(); spawnT = cfg().spawn + Math.random() * 260; }
      // BOSS 第三阶段的冰雹干扰
      if (S.level === 12 && S.bossPhase === 2 && Math.random() < dt * .35) {
        S.life--; S.combo = 0; YG.bad(); floatText('⚡冰雹', S.basketX, H - 80, '#fca5a5'); flashT = .3;
      }
      var bw = 84 + meta.up.basket * 10;
      var bx = S.basketX;
      if (keys.left) bx -= 300 * dt; if (keys.right) bx += 300 * dt;
      bx = Math.max(bw / 2, Math.min(W - bw / 2, bx)); S.basketX = bx;
      var mag = S.magnetUntil > ts;
      for (var i = S.drops.length - 1; i >= 0; i--) {
        var d = S.drops[i];
        d.y += d.v * dt; d.sway += dt * 3;
        d.x += d.drift * dt + Math.sin(d.sway) * 18 * dt;
        d.x = Math.max(18, Math.min(W - 18, d.x));
        if (mag && !d.bad) d.x += (bx - d.x) * Math.min(1, dt * 4);
        if (d.y > H - 58 && d.y < H - 18 && Math.abs(d.x - bx) < bw / 2 + 6) {
          catchDrop(d); burst(d.x, d.y, d.boss ? '#f43f5e' : '#a3e635');
          S.drops.splice(i, 1); hud(); continue;
        }
        if (d.y > H + 30) { if (!d.bad && !d.boss) S.combo = 0; S.drops.splice(i, 1); hud(); }
      }
      if (S.life <= 0) { end(false, '生命耗尽，果园失守了。'); return; }
      if (S.time <= 0) {
        if (judgeWin()) end(true, '时限内完成全部订单！');
        else end(false, '时间到，订单未完成。');
        return;
      }
    }
    for (var p = S.parts.length - 1; p >= 0; p--) { var pt = S.parts[p]; pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.life -= dt; if (pt.life <= 0) S.parts.splice(p, 1); }
    for (var f = S.floats.length - 1; f >= 0; f--) { S.floats[f].y -= 40 * dt; S.floats[f].life -= dt; if (S.floats[f].life <= 0) S.floats.splice(f, 1); }
    if (flashT > 0) flashT -= dt;
    draw();
  }

  function draw() {
    var s = seasonOf(S ? S.level : 1);
    var bgs = ['#0b2018', '#0e1f2b', '#1c1608', '#0d1420'];
    ctx.fillStyle = bgs[s]; ctx.fillRect(0, 0, W, H);
    if (S && S.weather === '黄昏') { ctx.fillStyle = 'rgba(120,60,20,.2)'; ctx.fillRect(0, 0, W, H); }
    if (flashT > 0) { ctx.fillStyle = 'rgba(239,68,68,' + (flashT * .5) + ')'; ctx.fillRect(0, 0, W, H); }
    ctx.strokeStyle = 'rgba(255,255,255,.05)';
    for (var y = 0; y < H; y += 36) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    if (S && S.level === 12 && S.bossHP > 0) {
      ctx.textAlign = 'center'; ctx.font = '54px sans-serif'; ctx.fillText('🐹', W / 2, 66);
      ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 12px sans-serif';
      ctx.fillText('鼹鼠王  ' + '♥'.repeat(S.bossHP) + '  ·  阶段 ' + (S.bossPhase + 1), W / 2, 98);
    }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (S) {
      for (var i = 0; i < S.drops.length; i++) { var d = S.drops[i]; ctx.font = d.r * 2 + 'px sans-serif'; ctx.fillText(d.emo, d.x, d.y); }
      for (var p = 0; p < S.parts.length; p++) { var pt = S.parts[p]; ctx.globalAlpha = Math.max(0, pt.life / .5); ctx.fillStyle = pt.c; ctx.fillRect(pt.x, pt.y, 4, 4); }
      ctx.globalAlpha = 1;
      for (var f = 0; f < S.floats.length; f++) { var fl = S.floats[f]; ctx.globalAlpha = Math.max(0, fl.life / .9); ctx.fillStyle = fl.c; ctx.font = 'bold 15px sans-serif'; ctx.fillText(fl.t, fl.x, fl.y); }
      ctx.globalAlpha = 1;
      var bw = 84 + meta.up.basket * 10, bx = S.basketX == null ? W / 2 : S.basketX;
      ctx.fillStyle = '#22c55e';
      ctx.beginPath(); ctx.moveTo(bx - bw / 2, H - 52); ctx.lineTo(bx + bw / 2, H - 52);
      ctx.lineTo(bx + bw / 2 - 12, H - 24); ctx.lineTo(bx - bw / 2 + 12, H - 24); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#a3e635'; ctx.fillRect(bx - bw / 2, H - 55, bw, 5);
      if (S.magnetUntil > performance.now()) { ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(bx, H - 40, bw * .7, 0, 7); ctx.stroke(); }
      if (S.shieldOn > 0) { ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(bx, H - 40, bw * .55, 0, 7); ctx.stroke(); }
    }
  }
  function drawIdle() { draw(); }

  function use(k) {
    if (!running || !S) return;
    if (!S.items[k]) { toast('该道具已用完'); YG.bad(); return; }
    S.items[k]--;
    if (k === 'magnet') { S.magnetUntil = performance.now() + 6000; toast('🧲 磁吸 6 秒'); }
    else if (k === 'slow') { S.slowUntil = performance.now() + 6000; toast('🐢 慢化 6 秒'); }
    else if (k === 'shield') { S.shieldOn++; toast('🛡️ 护盾 +1'); }
    YG.good(); updateItemBadges();
  }
  function updateItemBadges() {
    ['magnet', 'slow', 'shield'].forEach(function (k) { var e = $('item-' + k); if (e) e.textContent = (S && S.items[k]) || 0; });
  }

  window.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') keys.left = true;
    if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') keys.right = true;
    if (e.key === '1') use('magnet'); else if (e.key === '2') use('slow'); else if (e.key === '3') use('shield');
  });
  window.addEventListener('keyup', function (e) {
    if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') keys.left = false;
    if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') keys.right = false;
  });
  var dpL = document.querySelector('[data-dir="left"]'), dpR = document.querySelector('[data-dir="right"]');
  if (dpL) { dpL.addEventListener('pointerdown', function () { keys.left = true; }); dpL.addEventListener('pointerup', function () { keys.left = false; }); dpL.addEventListener('pointerleave', function () { keys.left = false; }); }
  if (dpR) { dpR.addEventListener('pointerdown', function () { keys.right = true; }); dpR.addEventListener('pointerup', function () { keys.right = false; }); dpR.addEventListener('pointerleave', function () { keys.right = false; }); }
  cv.addEventListener('pointermove', function (e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    S.basketX = Math.max(50, Math.min(W - 50, (e.clientX - r.left) / r.width * W));
  });
  $('items').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b) use(b.getAttribute('data-k')); });
  $('upList').addEventListener('click', function (e) { var b = e.target.closest('[data-u]'); if (b) buy(b.getAttribute('data-u')); });
  $('startBtn').addEventListener('click', function () { YG.click(); startLevel(Math.min(12, meta.level)); });
  $('newBtn').addEventListener('click', function () {
    YG.click();
    meta.level = 1; meta.stars = {}; meta.total = 0; meta.ach = {}; meta.seasons = {};
    meta.up = { basket: 0, life: 0, magnet: 0, slow: 0, shield: 0 }; save(); openGarage();
    showOverlay('🍎 果园丰收', '四季果园的订单等你完成：看准订单接果实，避开虫蛀果与冰雹，连击拿小费。' +
      '<br>天气影响物理：雷雨加速、大风飘移、黄昏变暗。金币永久升级篮子与道具。' +
      '<br>第 12 关迎战贪吃鼹鼠王三阶段。', '开始旅程', function () { $('overlay').classList.add('hidden'); openGarage(); });
  });

  S = { level: 1, score: 0, time: 0, combo: 0, orders: [], drops: [], parts: [], floats: [] };
  openGarage();
  showOverlay('🍎 果园丰收', '四季果园的订单等你完成：看准订单接果实，避开虫蛀果与冰雹，连击拿小费。' +
    '<br>天气影响物理：雷雨加速、大风飘移、黄昏变暗。金币永久升级篮子与道具。' +
    '<br>第 12 关迎战贪吃鼹鼠王三阶段。', '开始旅程', function () { $('overlay').classList.add('hidden'); openGarage(); });
})();
