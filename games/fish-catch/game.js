(function () {
  'use strict';
  var ID = 'fish-catch';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;

  /* ============ 静态数据 ============ */
  var FISH = [
    { k: 'sardine', n: '沙丁鱼', e: '🐟', p: 12, slot: 1, col: '#9ec5c9' },
    { k: 'mackerel', n: '鲭鱼', e: '🐠', p: 20, slot: 1, col: '#5fa8b5' },
    { k: 'tuna', n: '金枪鱼', e: '🐟', p: 45, slot: 1, col: '#3f7f95' },
    { k: 'grouper', n: '石斑鱼', e: '🐡', p: 60, slot: 1, col: '#c98b5e' },
    { k: 'lantern', n: '灯笼鱼', e: '🏮', p: 90, slot: 2, col: '#ffd166' },
    { k: 'crab', n: '帝王蟹', e: '🦀', p: 150, slot: 2, col: '#ef6a5b' }
  ];
  var AREAS = [
    { k: 'coast', n: '近海渔场', w: [50, 30, 15, 5, 0, 0], hazard: 0.10, time: 34, color: '#0e3a52' },
    { k: 'reef', n: '珊瑚礁', w: [25, 30, 25, 15, 5, 0], hazard: 0.16, time: 40, color: '#0c4a4a' },
    { k: 'deep', n: '深海裂谷', w: [10, 18, 27, 22, 18, 5], hazard: 0.22, time: 46, color: '#0a2f4a' },
    { k: 'storm', n: '风暴海·渔王领域', w: [5, 10, 20, 25, 25, 15], hazard: 0.30, time: 52, color: '#1a2440' }
  ];
  var WEATHER = [
    { k: 'sun', n: '晴朗', e: '☀️', hazard: 0, rare: 0 },
    { k: 'cloud', n: '多云', e: '⛅', hazard: 0, rare: 0 },
    { k: 'fog', n: '海雾', e: '🌫️', hazard: 0, rare: 0.05, fog: true },
    { k: 'wave', n: '大浪', e: '🌊', hazard: 0.10, rare: 0.05 },
    { k: 'storm', n: '暴雨', e: '⛈️', hazard: 0.18, rare: 0.15 }
  ];
  var UP = [
    { k: 'boat', n: '船体', e: '🚢', base: 180, desc: '体力上限 +6' },
    { k: 'net', n: '渔网', e: '🕸️', base: 140, desc: '网宽 +22' },
    { k: 'cool', n: '冷库', e: '🧊', base: 160, desc: '容量 +8' },
    { k: 'radar', n: '雷达', e: '📡', base: 220, desc: '解锁深海/显示稀有' },
    { k: 'dog', n: '寻鱼犬', e: '🐕', base: 260, desc: '稀有鱼概率 +' }
  ];
  var ACH = [
    { k: 'first', n: '第一网', d: '捕获第一条鱼' },
    { k: 'profit', n: '日进斗金', d: '单日利润 ≥ ¥300' },
    { k: 'order3', n: '酒馆常客', d: '完成 3 次订单' },
    { k: 'rare', n: '深海奇遇', d: '捕获灯笼鱼' },
    { k: 'crab', n: '蟹王到手', d: '捕获帝王蟹' },
    { k: 'fullcool', n: '满载而归', d: '一局装满冷库' },
    { k: 'stormwin', n: '渔王', d: '通关风暴海' },
    { k: 'rich', n: '船队大亨', d: '净资产 ≥ ¥3000' }
  ];

  /* ============ 状态 ============ */
  var S = null;
  function fresh() {
    var seed = (Date.now() ^ 0x9e3779b9) >>> 0;
    return {
      seed: seed, day: 1, cash: 200,
      up: { boat: 1, net: 1, cool: 1, radar: 0, dog: 0 },
      hold: [], fishFound: {}, ach: {}, ordersDone: 0,
      prices: {}, weather: WEATHER[0], order: null, area: 0,
      screen: 'port', log: '欢迎来到深蓝渔港，出海吧！'
    };
  }
  function rnd(s) { s.seed = (s.seed * 1664525 + 1013904223) >>> 0; return s.seed / 4294967296; }
  function initPrices(s) { FISH.forEach(function (f) { s.prices[f.k] = f.p * (0.85 + rnd(s) * 0.3); }); }
  function newDayPrices(s) {
    FISH.forEach(function (f) {
      var old = s.prices[f.k], base = f.p;
      var next = old * 0.7 + base * 0.3 + (rnd(s) - 0.5) * base * 0.35;
      s.prices[f.k] = Math.max(base * 0.55, Math.min(base * 1.5, next));
    });
  }
  function rollWeather(s) {
    var pool = s.day <= 5 ? [0, 0, 1] : s.day <= 12 ? [0, 1, 1, 2, 3] : [0, 1, 2, 3, 4];
    s.weather = WEATHER[pool[Math.floor(rnd(s) * pool.length)]];
  }
  function rollOrder(s) {
    var tiers = s.day <= 6 ? [0, 1] : s.day <= 14 ? [1, 2] : [2, 3, 4];
    var f = FISH[tiers[Math.floor(rnd(s) * tiers.length)]], cnt = 2 + Math.floor(rnd(s) * 2);
    s.order = { k: f.k, name: f.n, cnt: cnt, reward: Math.round(f.p * cnt * (1.5 + rnd(s) * 0.5)) };
  }
  function coolCap() { return 16 + S.up.cool * 8 + (S.up.cool >= 2 ? 8 : 0); }
  function holdSlots() { var n = 0; S.hold.forEach(function (h) { n += FISH[fishIdx(h.k)].slot; }); return n; }
  function fishIdx(k) { for (var i = 0; i < FISH.length; i++) if (FISH[i].k === k) return i; return 0; }
  function upgradeCost(u) { return Math.round(UP.filter(function (x) { return x.k === u; })[0].base * Math.pow(1.6, S.up[u])); }
  function areaUnlocked(i) {
    return i === 0 || (i === 1 && S.up.cool >= 2) || (i === 2 && S.up.radar >= 2) || (i === 3 && S.up.radar >= 3 && S.day >= 20);
  }
  function unlockAch(k) {
    if (S.ach[k]) return;
    S.ach[k] = 1;
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    toast('🏆 成就解锁：' + (a ? a.n : k)); YG.good();
  }
  function toast(t) { S.log = t; var el = $('portlog'); if (el) el.textContent = t; }

  /* ============ 港口 ============ */
  function netWorth() {
    var v = S.cash;
    S.hold.forEach(function (h) { v += S.prices[h.k] * (h.fresh / 100) * 0.8; });
    UP.forEach(function (u) { for (var i = 1; i < S.up[u.k]; i++) v += Math.round(u.base * Math.pow(1.6, i - 1)) * 0.5; });
    return Math.round(v);
  }
  function reportScore() { YG.best(ID, Math.max(0, netWorth())); }
  function updateHUD() {
    var el;
    if ((el = $('score'))) el.textContent = netWorth();
    if ((el = $('extra'))) el.textContent = '第 ' + S.day + '/30 天';
    if ((el = $('best'))) el.textContent = YG.best(ID) || '--';
    if ((el = $('daylabel'))) el.textContent = '第 ' + S.day + ' 天 · ' + S.weather.e + ' ' + S.weather.n;
  }
  function renderPort() {
    updateHUD();
    var market = $('market');
    if (market) market.innerHTML = FISH.map(function (f) {
      var pr = S.prices[f.k], up = pr >= f.p;
      return '<div class="mkt-row"><span>' + f.e + ' ' + f.n + '</span><b class="' + (up ? 'up' : 'down') + '">¥' + pr.toFixed(0) + ' <span class="arw">' + (up ? '▲' : '▼') + '</span></b></div>';
    }).join('');
    var ord = $('orderbox');
    if (ord) {
      if (S.order) {
        var have = S.hold.filter(function (h) { return h.k === S.order.k; }).length;
        ord.innerHTML = '<div class="ordt">🍺 酒馆订单</div><div>交付 <b>' + FISH[fishIdx(S.order.k)].e + ' ' + S.order.name + ' ×' + S.order.cnt + '</b></div>' +
          '<div class="ordr">酬金 ¥' + S.order.reward + '　<span class="' + (have >= S.order.cnt ? 'ok' : '') + '">持有 ' + have + '/' + S.order.cnt + '</span></div>' +
          '<button class="act" id="deliverBtn" ' + (have >= S.order.cnt ? '' : 'disabled') + '>交付订单</button>';
        $('deliverBtn').onclick = deliverOrder;
      } else ord.innerHTML = '<div class="ordt">🍺 酒馆订单</div><div class="ordr">今日订单已完成</div>';
    }
    var shop = $('shop');
    if (shop) {
      shop.innerHTML = UP.map(function (u) {
        var lv = S.up[u.k], cost = upgradeCost(u.k), max = (u.k === 'radar' || u.k === 'dog') ? 3 : 5;
        var btn = lv >= max ? '<span class="max">满级</span>' : '<button class="act" data-up="' + u.k + '" ' + (S.cash < cost ? 'disabled' : '') + '>¥' + cost + '</button>';
        return '<div class="shop-row"><div class="shl">' + u.e + ' ' + u.n + ' <span class="lv">Lv.' + lv + '</span></div><div class="shd">' + u.desc + '</div>' + btn + '</div>';
      }).join('');
      Array.prototype.forEach.call(shop.querySelectorAll('[data-up]'), function (b) { b.onclick = function () { buyUpgrade(b.getAttribute('data-up')); }; });
    }
    var hold = $('hold');
    if (hold) hold.innerHTML = S.hold.length ? S.hold.map(function (h) {
      return '<span class="fish-chip">' + FISH[fishIdx(h.k)].e + '<small>' + h.fresh + '%</small></span>';
    }).join('') + '<div class="holdmeta">容量 ' + holdSlots() + '/' + coolCap() + '</div>' : '<span class="empty">冷库空空，出海捕鱼吧</span>';
    var achBox = $('achbox');
    if (achBox) achBox.innerHTML = ACH.map(function (a) {
      return '<span class="ach ' + (S.ach[a.k] ? 'on' : '') + '" title="' + a.d + '">' + (S.ach[a.k] ? '★' : '☆') + '</span>';
    }).join('');
    var areas = $('areas');
    if (areas) {
      areas.innerHTML = AREAS.map(function (a, i) {
        return '<button class="area ' + (S.area === i ? 'sel' : '') + (areaUnlocked(i) ? '' : ' lock') + '" data-area="' + i + '" ' + (areaUnlocked(i) ? '' : 'disabled') + '>' + a.n + (areaUnlocked(i) ? '' : ' 🔒') + '</button>';
      }).join('');
      Array.prototype.forEach.call(areas.querySelectorAll('[data-area]'), function (b) { b.onclick = function () { S.area = +b.getAttribute('data-area'); renderPort(); YG.click(); }; });
    }
  }
  function buyUpgrade(k) {
    var cost = upgradeCost(k);
    if (S.cash < cost) return;
    S.cash -= cost; S.up[k]++;
    if (k === 'boat') S.stamina = 20 + S.up.boat * 6;
    YG.good(); toast('⬆️ ' + UP.filter(function (u) { return u.k === k; })[0].n + ' → Lv.' + S.up[k]);
    renderPort();
  }
  function deliverOrder() {
    if (!S.order) return;
    var have = S.hold.filter(function (h) { return h.k === S.order.k; }).length;
    if (have < S.order.cnt) return;
    var removed = 0;
    S.hold = S.hold.filter(function (h) { if (h.k === S.order.k && removed < S.order.cnt) { removed++; return false; } return true; });
    S.cash += S.order.reward; S.ordersDone++;
    YG.good(); toast('🍺 订单交付！+¥' + S.order.reward);
    if (S.ordersDone >= 3) unlockAch('order3');
    S.order = null; reportScore(); renderPort();
  }
  function sellAll() {
    if (!S.hold.length) { toast('冷库是空的'); return; }
    var total = 0;
    S.hold.forEach(function (h) { total += S.prices[h.k] * (h.fresh / 100); });
    var gain = Math.round(total);
    S.cash += gain;
    if (gain >= 300) unlockAch('profit');
    S.hold = []; YG.good(); toast('💰 卖鱼收入 +¥' + gain);
    reportScore(); renderPort();
  }
  function nextDay() {
    S.day++;
    if (S.day > 30) { endGame(); return; }
    newDayPrices(S); rollWeather(S); rollOrder(S);
    S.hold.forEach(function (h) { h.fresh = Math.max(20, h.fresh - 20); });
    toast('🌅 第 ' + S.day + ' 天：' + S.weather.e + ' ' + S.weather.n + '，行情已刷新');
    renderPort();
  }

  /* ============ 出海 ============ */
  var sea = null;
  function startSea() {
    var area = AREAS[S.area];
    sea = {
      t: 0, dur: area.time, netX: W / 2, fishes: [], spawnT: 0, caught: 0,
      stamina: 20 + S.up.boat * 6, hull: 100, netW: 120 + (S.up.net - 1) * 22,
      scroll: 0, running: true, hazardP: area.hazard + S.weather.hazard,
      rareP: S.weather.rare || 0, area: area
    };
    S.screen = 'sea';
    $('portView').classList.add('hidden');
    $('seaView').classList.remove('hidden');
    $('overlay').classList.add('hidden');
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function pickFishType() {
    var w = sea.area.w.slice(), i, total = 0;
    w[4] += S.up.dog * 4 + sea.rareP * 100;
    w[5] += S.up.dog * 2 + sea.rareP * 60;
    for (i = 0; i < w.length; i++) total += w[i];
    var r = Math.random() * total, acc = 0;
    for (i = 0; i < w.length; i++) { acc += w[i]; if (r <= acc) return i; }
    return 0;
  }
  function spawnFish() {
    var idx = pickFishType(), f = FISH[idx], fromLeft = Math.random() < 0.5;
    sea.fishes.push({ fi: idx, x: fromLeft ? -30 : W + 30, y: 180 + Math.random() * (H - 260),
      vx: (fromLeft ? 1 : -1) * (55 + Math.random() * 65 + S.day * 1.2),
      hazard: Math.random() < sea.hazardP, wob: Math.random() * 6, e: f.e });
  }
  function endSea() {
    if (!sea.running) return;
    sea.running = false; cancelAnimationFrame(raf);
    $('seaView').classList.add('hidden'); $('portView').classList.remove('hidden');
    S.screen = 'port'; reportScore();
    if (sea.area.k === 'storm' && sea.hull > 0) unlockAch('stormwin');
    var msg = '出海结束：捕获 ' + sea.caught + ' 条，冷库 ' + holdSlots() + '/' + coolCap() + '。';
    toast(msg);
    showOverlay('⚓ 返回港口', msg + ' 现在可以卖鱼、交订单或升级船队。', '继续经营', 'continue');
  }
  var overlayMode = 'restart';
  function showOverlay(title, text, btn, mode) {
    $('ovTitle').textContent = title; $('ovText').textContent = text;
    $('ovAgain').textContent = btn; overlayMode = mode || 'restart';
    $('overlay').classList.remove('hidden');
  }
  function floatText(x, y, t, col) { floats.push({ x: x, y: y, t: t, col: col || '#fff', life: 1 }); }
  function catchFish(f) {
    var fish = FISH[f.fi], need = fish.slot;
    if (holdSlots() + need > coolCap()) { toast('🧊 冷库已满，赶紧回港卖鱼！'); YG.bad(); return; }
    S.hold.push({ k: fish.k, fresh: 100 }); sea.caught++;
    S.fishFound[fish.k] = 1;
    if (!S.ach.first) unlockAch('first');
    if (fish.k === 'lantern') unlockAch('rare');
    if (fish.k === 'crab') unlockAch('crab');
    if (holdSlots() >= coolCap()) unlockAch('fullcool');
    floatText(f.x, f.y, '+' + fish.e, fish.col); YG.good();
  }
  var floats = [];
  function tick(now) {
    if (!sea || !sea.running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    sea.t += dt; sea.scroll += dt;
    if (sea.t >= sea.dur) { endSea(); return; }
    if (keyL) sea.netX -= 420 * dt;
    if (keyR) sea.netX += 420 * dt;
    if (touchTarget != null) sea.netX += (touchTarget - sea.netX) * Math.min(1, dt * 10);
    sea.netX = Math.max(sea.netW / 2, Math.min(W - sea.netW / 2, sea.netX));
    sea.spawnT -= dt;
    if (sea.spawnT <= 0) { sea.spawnT = Math.max(.4, 1.05 - S.day * .015 - Math.random() * .4); spawnFish(); }
    for (var i = sea.fishes.length - 1; i >= 0; i--) {
      var f = sea.fishes[i]; f.x += f.vx * dt; f.wob += dt * 4;
      var yy = f.y + Math.sin(f.wob) * 6;
      if (Math.abs(f.x - sea.netX) < sea.netW / 2 && Math.abs(yy - (H - 70)) < 130) {
        if (f.hazard) {
          sea.stamina -= 3; sea.hull = Math.max(0, sea.hull - 8);
          floatText(f.x, yy, '−体力', '#ef6a5b'); YG.bad();
          if (sea.stamina <= 0 || sea.hull <= 0) { endSea(); return; }
        } else catchFish(f);
        sea.fishes.splice(i, 1); continue;
      }
      if (f.x < -60 || f.x > W + 60) sea.fishes.splice(i, 1);
    }
    for (i = floats.length - 1; i >= 0; i--) { floats[i].life -= dt * 1.2; floats[i].y -= dt * 30; if (floats[i].life <= 0) floats.splice(i, 1); }
    drawSea(); updateSeaHUD();
    raf = requestAnimationFrame(tick);
  }
  function updateSeaHUD() {
    var e = $('seatime'); if (e) e.textContent = Math.max(0, Math.ceil(sea.dur - sea.t)) + 's';
    e = $('seastam'); if (e) e.textContent = '体力 ' + Math.max(0, Math.round(sea.stamina)) + ' · 船体 ' + Math.round(sea.hull) + '%';
    e = $('seacat'); if (e) e.textContent = '捕获 ' + sea.caught + ' · 冷库 ' + holdSlots() + '/' + coolCap();
  }
  function drawSea() {
    var a = sea.area, g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, a.color); g.addColorStop(1, '#03121e');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(120,200,220,.12)'; c.lineWidth = 2;
    for (var l = 0; l < 5; l++) {
      c.beginPath();
      for (var x = 0; x <= W; x += 20) {
        var y = 70 + l * 90 + Math.sin(x * .02 + sea.scroll * (1 + l * .2)) * 12;
        if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
    }
    if (S.weather.k === 'fog') { c.fillStyle = 'rgba(220,235,240,.10)'; c.fillRect(0, 0, W, H); }
    if (S.weather.k === 'storm' || S.weather.k === 'wave') {
      c.strokeStyle = 'rgba(200,225,255,.25)';
      for (var i = 0; i < 30; i++) { var rx = (i * 137 + sea.scroll * 260) % W, ry = (i * 83 + sea.scroll * 400) % H; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 4, ry + 14); c.stroke(); }
    }
    for (i = 0; i < sea.fishes.length; i++) {
      var f = sea.fishes[i], fy = f.y + Math.sin(f.wob) * 6;
      c.font = '24px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      if (f.hazard) { c.fillStyle = '#e8544d'; c.fillText('🪼', f.x, fy); }
      else c.fillText(f.e, f.x, fy);
    }
    var nx = sea.netX, ny = H - 70, nw = sea.netW;
    c.strokeStyle = '#a3e635'; c.lineWidth = 3; c.strokeRect(nx - nw / 2, ny - 40, nw, 66);
    c.strokeStyle = 'rgba(163,230,53,.35)'; c.lineWidth = 1;
    for (var gx = -nw / 2; gx <= nw / 2; gx += 18) { c.beginPath(); c.moveTo(nx + gx, ny - 40); c.lineTo(nx + gx, ny + 26); c.stroke(); }
    for (i = 0; i < floats.length; i++) {
      var fl = floats[i]; c.globalAlpha = Math.max(0, fl.life); c.fillStyle = fl.col;
      c.font = 'bold 18px sans-serif'; c.fillText(fl.t, fl.x, fl.y); c.globalAlpha = 1;
    }
    c.textAlign = 'center'; c.fillStyle = 'rgba(233,247,239,.9)'; c.font = '14px sans-serif';
    c.fillText(sea.area.n + ' · ' + S.weather.e + S.weather.n + '　鼠标/键盘移动渔网，躲开水母', W / 2, 26);
  }

  /* ============ 输入 ============ */
  var keyL = false, keyR = false, touchTarget = null, last = 0, raf = 0;
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') { keyL = true; e.preventDefault(); }
    else if (k === 'arrowright' || k === 'd') { keyR = true; e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') keyL = false;
    else if (k === 'arrowright' || k === 'd') keyR = false;
  });
  function setTouch(e) { var r = cv.getBoundingClientRect(); touchTarget = (e.clientX - r.left) * (W / r.width); }
  cv.addEventListener('pointerdown', function (e) { if (S.screen === 'sea') { setTouch(e); e.preventDefault(); } });
  cv.addEventListener('pointermove', function (e) { if (S.screen === 'sea' && e.buttons) setTouch(e); });
  window.addEventListener('pointerup', function () { touchTarget = null; });

  /* ============ 生命周期 ============ */
  function startGame() {
    S = fresh(); initPrices(S); rollWeather(S); rollOrder(S);
    $('overlay').classList.add('hidden');
    $('portView').classList.remove('hidden'); $('seaView').classList.add('hidden');
    renderPort();
  }
  function endGame() {
    reportScore();
    var worth = netWorth();
    var title = worth >= 3000 ? '👑 渔王传奇' : worth >= 1500 ? '⚓ 远洋船长' : '🎣 渔夫';
    var stars = worth >= 3000 ? 3 : worth >= 1500 ? 2 : 1;
    if (worth >= 3000) unlockAch('rich');
    showOverlay(title, '30 天经营结束！净资产 ¥' + worth + '（' + '★'.repeat(stars) + '）　订单 ' + S.ordersDone +
      ' 次 · 图鉴 ' + Object.keys(S.fishFound).length + '/6 · 成就 ' + Object.keys(S.ach).length + '/' + ACH.length + '。', '再来一局');
    $('portView').classList.add('hidden'); $('seaView').classList.add('hidden');
    S.screen = 'end';
  }
  $('newBtn').onclick = function () { YG.click(); startGame(); };
  $('ovAgain').onclick = function () {
    YG.click();
    if (overlayMode === 'continue') { $('overlay').classList.add('hidden'); renderPort(); }
    else startGame();
  };
  $('sailBtn').onclick = function () { YG.click(); if (S.screen !== 'end') startSea(); };
  $('backBtn').onclick = function () { YG.click(); endSea(); };
  $('sellBtn').onclick = function () { YG.click(); sellAll(); };
  $('nextBtn').onclick = function () { YG.click(); nextDay(); };

  S = fresh();
  initPrices(S); rollWeather(S); rollOrder(S);
  renderPort();
})();
