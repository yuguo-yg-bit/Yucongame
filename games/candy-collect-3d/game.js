/* 糖果工坊 · 甜品订单大亨：行情采购 / 火候熬糖 / 冷却包装 / 订单零售 / 12 日经营 */
(function () {
  'use strict';
  var ID = 'candy-collect-3d';
  var $ = function (id) { return document.getElementById(id); };
  var DAYS = 12;
  var ACH_KEY = 'yuconfin_ach_' + ID;

  var MATS = [
    { k: 'sugar', n: '白糖', i: '🍬', base: 8 },
    { k: 'cocoa', n: '可可', i: '🍫', base: 14 },
    { k: 'fruit', n: '鲜果', i: '🍓', base: 10 },
    { k: 'cream', n: '奶油', i: '🥛', base: 12 }
  ];
  var RECIPES = [
    { k: 'hard', n: '水果硬糖', i: '🍬', ing: { sugar: 2, fruit: 1 }, cook: 3.0, price: 26, life: 45, need: 0 },
    { k: 'toffee', n: '牛奶太妃', i: '🍮', ing: { sugar: 2, cream: 1 }, cook: 3.6, price: 34, life: 40, need: 0 },
    { k: 'cocoa', n: '可可夹心', i: '🍫', ing: { sugar: 1, cocoa: 2, cream: 1 }, cook: 4.2, price: 48, life: 38, need: 1 },
    { k: 'chrys', n: '菊花酥糖', i: '🌼', ing: { sugar: 3, fruit: 2 }, cook: 3.8, price: 42, life: 50, need: 0 },
    { k: 'gift', n: '御制礼盒', i: '🎁', ing: { sugar: 2, cocoa: 1, fruit: 1, cream: 1 }, cook: 5.0, price: 78, life: 60, need: 2 }
  ];
  var WEATHERS = [
    { n: '晴', i: '☀️', flow: 1.05, price: 1.0 },
    { n: '雨', i: '🌧️', flow: .65, price: .82 },
    { n: '节庆', i: '🏮', flow: 1.45, price: 1.18 },
    { n: '暴雨', i: '⛈️', flow: .45, price: 1.28 }
  ];
  var UPGRADES = [
    { k: 'pot', n: '熬糖铜锅', d: '铜锅→夹层锅→真空锅，并锅数 +1、火候甜区扩大', max: 3, cost: [110, 210, 340] },
    { k: 'cool', n: '冷却架', d: '每级冷却时间 −1.1 秒，成型更稳', max: 2, cost: [95, 185] },
    { k: 'shelf', n: '玻璃展柜', d: '每级货架容量 +3 格，保鲜 +8 秒', max: 3, cost: [90, 175, 280] },
    { k: 'sign', n: '金字招牌', d: '每级客流 +18%、口碑加成', max: 3, cost: [100, 190, 300] }
  ];
  var RESEARCH = [
    { k: 'caramel', n: '焦糖拉丝', d: '全部糖品售价 +12%', cost: 130 },
    { k: 'temper', n: '巧克力调温', d: '解锁可可夹心并扩大火候甜区 +0.05', cost: 155 },
    { k: 'pectin', n: '果胶凝冻', d: '货架保鲜时间 +25%', cost: 140 },
    { k: 'giftbox', n: '节庆礼盒', d: '解锁「御制礼盒」配方与高价礼单', cost: 200 }
  ];
  var STAFF = [
    { k: 'app', n: '包装学徒 · 小桃', trait: '冷却完成自动包装', wage: 28, cost: 110 },
    { k: 'fire', n: '熬糖师傅 · 老龚', trait: '火候甜区 +0.07', wage: 38, cost: 150 },
    { k: 'runner', n: '跑堂 · 阿福', trait: '客流 +25%、零售价 +10%', wage: 30, cost: 120 }
  ];
  var ACHV = [
    { k: 'open', n: '开坊大吉', d: '完成第一个运营日' },
    { k: 'perfect1', n: '头锅不糊', d: '首次熬出精品糖果' },
    { k: 'combo3', n: '精品三连', d: '连续交付 3 张精品订单' },
    { k: 'rainbuy', n: '雨日囤货', d: '雨天采购 ≥8 份原料' },
    { k: 'shelf9', n: '满架生辉', d: '货架同时陈列 ≥9 件糖品' },
    { k: 'fame60', n: '街坊称道', d: '口碑达到 60' },
    { k: 'cash500', n: '日进斗金', d: '单日营收 ≥ ¥450' },
    { k: 'staff', n: '师徒同心', d: '雇佣至少 2 名员工' },
    { k: 'day8', n: '名满京华', d: '完成第 8 个运营日' },
    { k: 'boss', n: '御膳金匾', d: '完成御膳房千盒大单' }
  ];
  var CNAMES = ['柳娘子', '钱小二', '苏书生', '郑绣娘', '霍镖师', '田货郎', '方道长', '沈茶商', '孟老太', '曹画师'];

  var S = null, raf = 0, last = 0, toastT = 0, uiTick = 0, tab = 'up';
  var parts = [], floats = [], custs = [];
  var cv, ctx;

  function sfx(k) {
    try {
      if (k === 'good') YG.good();
      else if (k === 'bad') YG.bad();
      else if (k === 'coin') { YG.tone(880, .08, 'sine', .06); setTimeout(function () { YG.tone(1175, .14, 'sine', .05); }, 60); }
      else if (k === 'bell') { YG.tone(523, .2, 'triangle', .07); setTimeout(function () { YG.tone(784, .3, 'triangle', .06); }, 110); }
      else YG.click();
    } catch (e) {}
  }
  function toast(t) {
    var el = $('toast'); el.textContent = t; el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('show'); }, 1900);
  }
  function log(t) {
    S.logs.unshift(t); if (S.logs.length > 28) S.logs.pop();
    $('log').innerHTML = S.logs.map(function (l) { return '<div>' + l + '</div>'; }).join('');
  }
  function addScore(n) {
    S.score += Math.max(0, Math.round(n));
    YG.best(ID, S.score);
    $('score').textContent = S.score;
    $('best').textContent = YG.best(ID) || '--';
  }
  function ach(k) {
    if (S.ach[k]) return;
    S.ach[k] = 1;
    try { localStorage.setItem(ACH_KEY, JSON.stringify(S.ach)); } catch (e) {}
    var a = ACHV.filter(function (x) { return x.k === k; })[0];
    if (a) { toast('🏅 成就解锁：' + a.n); log('🏅 成就 <b>' + a.n + '</b> — ' + a.d); addScore(60); sfx('bell'); }
  }
  function hasStaff(k) { return S.hired[k] && S.hired[k].fatigue < 100; }
  function sweetZone() {
    return .09 + S.up.pot * .045 + (S.res.temper ? .05 : 0) + (hasStaff('fire') ? .07 : 0);
  }
  function potCap() { return 1 + S.up.pot; }
  function shelfCap() { return 6 + S.up.shelf * 3; }
  function shelfLife() { return Math.round((45 + S.up.shelf * 8) * (S.res.pectin ? 1.25 : 1)); }
  function recipeAvail(r) { return r.need === 0 || (r.need === 1 && S.res.temper) || (r.need === 2 && S.res.giftbox); }
  function canMake(r) {
    if (!recipeAvail(r)) return false;
    for (var k in r.ing) if ((S.stock[k] || 0) < r.ing[k]) return false;
    return true;
  }
  function ingText(r) {
    return MATS.filter(function (m) { return r.ing[m.k]; }).map(function (m) { return m.i + r.ing[m.k]; }).join(' ');
  }

  function newGame() {
    S = {
      day: 1, cash: 180, fame: 20, score: 0, weather: WEATHERS[0],
      prices: {}, stock: { sugar: 10, cocoa: 4, fruit: 8, cream: 6 },
      pots: [], cooling: [], ready: [], shelf: [], orders: [],
      up: { pot: 0, cool: 0, shelf: 0, sign: 0 }, res: {}, hired: {},
      ach: {}, stars: 0, speed: 1, running: false, over: false, phase: 'intro',
      dayT: 75, combo: 0, bestCombo: 0, perfect: 0, burnt: 0, revenue: 0,
      orderDone: 0, orderFail: 0, heat: 0, cleaning: 0, rainBuy: 0,
      custTimer: 4, logs: []
    };
    try { S.ach = JSON.parse(localStorage.getItem(ACH_KEY) || '{}') || {}; } catch (e) {}
    parts = []; floats = []; custs = [];
    $('log').innerHTML = '';
    startDay(true);
    introOverlay();
    renderUI();
  }
  function introOverlay() {
    if (S) { S.running = false; S.phase = 'intro'; }
    showOverlay('🍬 糖果工坊 · 甜品订单大亨',
      '每日看行情买原料、控火候起锅、冷却包装、赶订单交付；留意保鲜与炉温，12 日后迎接御膳房千盒大单。' +
      '<br><br>成就 ' + Object.keys(S.ach).length + '/' + ACHV.length + ' · 历史最佳 ' + (YG.best(ID) || 0),
      '开坊营业', function () { S.running = true; S.phase = 'play'; hideOverlay(); renderUI(); });
  }
  function rollPrices() {
    S.prices = {};
    MATS.forEach(function (m) {
      var f = (.72 + Math.random() * .68) * S.weather.price;
      S.prices[m.k] = Math.max(4, Math.round(m.base * f));
    });
  }
  function makeOrders(day) {
    var list = [], n = Math.min(5, 3 + Math.floor((day - 1) / 3));
    var pool = RECIPES.filter(function (r) { return recipeAvail(r) && (day < 3 || r.k !== 'gift'); });
    for (var i = 0; i < n; i++) {
      var r = pool[Math.floor(Math.random() * pool.length)];
      var qty = 1 + Math.floor(Math.random() * (1 + Math.min(3, day / 3)));
      var strict = day >= 5 && Math.random() < Math.min(.55, (day - 4) * .09);
      list.push({
        r: r.k, qty: qty, minQ: strict ? 'perfect' : 'normal',
        t: 38 + Math.random() * 24 + day * 1.5, maxT: 62 + day * 1.5,
        reward: Math.round(r.price * qty * (strict ? 1.65 : 1.35)),
        name: CNAMES[Math.floor(Math.random() * CNAMES.length)],
        done: false, boss: false
      });
    }
    if (day === DAYS) {
      list.push({ r: 'gift', qty: 6, minQ: 'perfect', t: 95, maxT: 95, reward: 680, name: '御膳房 · 千盒大单', done: false, boss: true });
    }
    return list;
  }
  function startDay(fresh) {
    S.weather = WEATHERS[(S.day - 1) % 4 === 0 ? 0 : Math.floor(Math.random() * WEATHERS.length)];
    if (S.day === DAYS) S.weather = WEATHERS[2];
    S.dayT = S.day === DAYS ? 100 : 75;
    S.heat = Math.min(S.heat, 25);
    S.pots = []; S.cooling = []; S.ready = []; custs = [];
    S.orders = makeOrders(S.day);
    S.custTimer = 3.5;
    rollPrices();
    S.running = true; S.phase = 'play';
    hideOverlay();
    log('☀️ 第 <b>' + S.day + '</b> 日开坊，天气 ' + S.weather.i + S.weather.n + '，本日 ' + S.orders.length + ' 张订单。');
    if (fresh) log('💡 先买原料，再点配方开锅，火候指针进金色甜区时起锅。');
    renderUI();
  }
  function startCook(ri) {
    if (!S.running) return;
    var r = RECIPES[ri];
    if (!recipeAvail(r)) { toast('🔒 需要先研发解锁此配方'); sfx('bad'); return; }
    if (S.pots.length >= potCap()) { toast('🍲 锅已满，先起锅或升级铜锅'); sfx('bad'); return; }
    if (S.heat >= 92) { toast('🔥 炉灶过热，请先清炉！'); sfx('bad'); return; }
    if (!canMake(r)) { toast('🧺 原料不足，去糖市补货'); sfx('bad'); return; }
    for (var k in r.ing) S.stock[k] -= r.ing[k];
    var dur = r.cook * (S.heat > 70 ? 1.25 : 1);
    S.pots.push({ r: ri, t: 0, dur: dur, needle: 0, up: 1 });
    S.heat = Math.min(100, S.heat + 16);
    sfx('click');
    addFloat(260 + S.pots.length * 78, 250, '开锅 ' + r.i, '#fbcfe8');
    renderUI();
  }
  function takePot(pi) {
    if (!S.running || !S.pots.length) { toast('🍲 当前没有在熬的糖'); return; }
    var idx = pi == null ? 0 : pi;
    var p = S.pots[idx];
    if (!p) return;
    var z = sweetZone(), d = Math.abs(p.needle - .5);
    var q = d <= z ? 'perfect' : (d <= z * 2.15 ? 'normal' : 'burnt');
    S.pots.splice(idx, 1);
    var r = RECIPES[p.r];
    if (q === 'perfect') {
      S.perfect++; addScore(18); sfx('good');
      addFloat(320, 230, '✨ 精品 ' + r.i, '#f4c95d');
      toast('✨ 火候恰好！精品 ' + r.n);
      ach('perfect1');
    } else if (q === 'normal') {
      addScore(8); sfx('click'); addFloat(320, 230, '起锅 ' + r.i, '#86efac');
    } else {
      S.burnt++; sfx('bad'); addFloat(320, 230, '焦糊…', '#f87171');
      toast('💨 火候过了，这锅焦糊只能折价');
    }
    S.cooling.push({ r: p.r, q: q, t: 0, dur: Math.max(1.6, 5.0 - S.up.cool * 1.1) });
    renderUI();
  }
  function packOne() {
    if (!S.running || !S.ready.length) { toast('🎀 还没有冷却成型的糖坯'); return; }
    if (S.shelf.length >= shelfCap()) { toast('🪟 货架已满，先卖货或交付订单'); sfx('bad'); return; }
    var b = S.ready.shift();
    S.shelf.push({ r: b.r, q: b.q, fresh: shelfLife(), max: shelfLife() });
    addScore(12); sfx('coin');
    addFloat(720, 240, '🎀 上架 +12', '#f9a8d4');
    if (S.shelf.length >= 9) ach('shelf9');
    renderUI();
  }
  function deliver(oi) {
    if (!S.running) return;
    var o = S.orders[oi];
    if (!o || o.done) return;
    var r = RECIPES.filter(function (x) { return x.k === o.r; })[0];
    var rank = { burnt: 0, normal: 1, perfect: 2 };
    var idxs = [];
    for (var i = 0; i < S.shelf.length && idxs.length < o.qty; i++) {
      var it = S.shelf[i];
      if (it.r === o.r && rank[it.q] >= rank[o.minQ]) idxs.push(i);
    }
    if (idxs.length < o.qty) { toast('📦 货架上符合品质要求的 ' + r.n + ' 不够'); sfx('bad'); return; }
    for (var j = idxs.length - 1; j >= 0; j--) S.shelf.splice(idxs[j], 1);
    o.done = true; S.orderDone++;
    var bonus = 1 + Math.min(.4, S.combo * .05) + (S.up.sign * .03);
    var gain = Math.round(o.reward * bonus * (S.res.caramel ? 1.12 : 1));
    S.cash += gain; S.revenue += gain;
    S.fame = Math.min(100, S.fame + (o.boss ? 20 : 3) + (o.minQ === 'perfect' ? 2 : 0));
    if (o.minQ === 'perfect') { S.combo++; S.bestCombo = Math.max(S.bestCombo, S.combo); if (S.combo >= 3) ach('combo3'); }
    else S.combo = 0;
    addScore(gain); sfx('bell');
    addFloat(640, 150, '💰 +¥' + gain, '#f4c95d');
    toast('📜 交付成功 +¥' + gain + (bonus > 1.01 ? '（连击加成）' : ''));
    log('📜 交付 <b>' + r.n + '×' + o.qty + '</b> 给 ' + o.name + '，入账 ¥' + gain + '。');
    if (S.fame >= 60) ach('fame60');
    if (S.revenue >= 450) ach('cash500');
    if (o.boss) ach('boss');
    renderUI();
  }
  function buyMat(mi, n) {
    if (!S.running) return;
    var m = MATS[mi], cost = S.prices[m.k] * n;
    if (S.cash < cost) { toast('💸 银两不够，先交付订单'); sfx('bad'); return; }
    S.cash -= cost; S.stock[m.k] += n;
    if (S.weather.n === '雨') { S.rainBuy += n; if (S.rainBuy >= 8) ach('rainbuy'); }
    sfx('coin'); addFloat(120 + mi * 95, 220, m.i + '+' + n, '#86efac');
    renderUI();
  }
  function upgrade(k) {
    var u = UPGRADES.filter(function (x) { return x.k === k; })[0];
    var lv = S.up[k]; if (lv >= u.max) return;
    var c = u.cost[lv];
    if (S.cash < c) { toast('💸 银两不足（需 ¥' + c + '）'); sfx('bad'); return; }
    S.cash -= c; S.up[k]++; sfx('bell');
    toast('🔧 ' + u.n + ' 升至 Lv' + S.up[k]); log('🔧 升级 <b>' + u.n + '</b> Lv' + S.up[k]);
    renderUI();
  }
  function research(k) {
    var r = RESEARCH.filter(function (x) { return x.k === k; })[0];
    if (S.res[k]) return;
    if (S.cash < r.cost) { toast('💸 银两不足（需 ¥' + r.cost + '）'); sfx('bad'); return; }
    S.cash -= r.cost; S.res[k] = 1; sfx('bell');
    toast('📖 研发完成：' + r.n); log('📖 研发 <b>' + r.n + '</b> — ' + r.d);
    renderUI();
  }
  function hire(k) {
    var h = STAFF.filter(function (x) { return x.k === k; })[0];
    if (S.hired[k]) return;
    if (S.cash < h.cost) { toast('💸 银两不足（需 ¥' + h.cost + '）'); sfx('bad'); return; }
    S.cash -= h.cost; S.hired[k] = { wage: h.wage, fatigue: 0 };
    sfx('bell'); toast('👥 雇佣 ' + h.n); log('👥 雇佣 <b>' + h.n + '</b>（' + h.trait + '）');
    if (Object.keys(S.hired).length >= 2) ach('staff');
    renderUI();
  }
  function rest(k) {
    if (!S.hired[k]) return;
    S.hired[k].fatigue = Math.max(0, S.hired[k].fatigue - 55);
    sfx('click'); toast('☕ 员工轮休回体力'); renderUI();
  }
  function cleanStove() {
    if (!S.running || S.cleaning > 0) return;
    S.cleaning = 2.4; sfx('click'); toast('🧹 正在清炉…');
  }

  function addFloat(x, y, text, col) { floats.push({ x: x, y: y, t: 1.2, text: text, col: col }); }
  function addPart(x, y, col) {
    for (var i = 0; i < 6; i++) parts.push({
      x: x, y: y, vx: (Math.random() - .5) * 70, vy: -25 - Math.random() * 45,
      t: .6 + Math.random() * .4, col: col
    });
  }
  function tick(dt) {
    if (!S || !S.running) return;
    var d = dt * S.speed;
    S.dayT -= d;
    if (S.cleaning > 0) {
      S.cleaning -= d;
      if (S.cleaning <= 0) { S.heat = Math.max(0, S.heat - 70); sfx('good'); toast('🧹 炉灶已清，火候恢复'); }
    }
    for (var i = S.pots.length - 1; i >= 0; i--) {
      var p = S.pots[i];
      p.t += d; p.needle += p.up * d * 1.15;
      if (p.needle >= 1) { p.needle = 1; p.up = -1; }
      if (p.needle <= 0) { p.needle = 0; p.up = 1; }
      if (p.t >= p.dur) {
        S.pots.splice(i, 1); S.burnt++;
        S.cooling.push({ r: p.r, q: 'burnt', t: 0, dur: 4 });
        sfx('bad'); toast('💨 忘起锅，' + RECIPES[p.r].n + '糊了！');
      }
    }
    for (var j = S.cooling.length - 1; j >= 0; j--) {
      var c = S.cooling[j]; c.t += d;
      if (c.t >= c.dur) {
        S.cooling.splice(j, 1);
        if (hasStaff('app') && S.shelf.length < shelfCap()) {
          S.shelf.push({ r: c.r, q: c.q, fresh: shelfLife(), max: shelfLife() });
          S.hired.app.fatigue = Math.min(100, S.hired.app.fatigue + 9);
          addScore(10); addFloat(700, 250, '小桃已包装', '#86efac');
        } else S.ready.push(c);
      }
    }
    for (var k in S.hired) S.hired[k].fatigue = Math.min(100, S.hired[k].fatigue + d * 1.4);
    for (var s = S.shelf.length - 1; s >= 0; s--) {
      S.shelf[s].fresh -= d;
      if (S.shelf[s].fresh <= 0) { S.shelf.splice(s, 1); toast('🗑️ 有糖品风化报损'); sfx('bad'); }
    }
    for (var oi = S.orders.length - 1; oi >= 0; oi--) {
      var o = S.orders[oi];
      if (o.done) { o.t -= d * 2; if (o.t < -1.2) S.orders.splice(oi, 1); continue; }
      o.t -= d;
      if (o.t <= 0) {
        S.orders.splice(oi, 1); S.orderFail++;
        S.fame = Math.max(0, S.fame - (o.boss ? 20 : 4));
        S.combo = 0; sfx('bad');
        toast('⏰ 订单违约：' + o.name + '，口碑下降');
        log('⏰ <b>' + o.name + '</b> 的订单超时违约。');
      }
    }
    S.custTimer -= d;
    if (S.custTimer <= 0 && S.shelf.length) {
      var rate = (2.6 + S.fame * .035) * S.weather.flow * (1 + S.up.sign * .18) * (hasStaff('runner') ? 1.25 : 1);
      S.custTimer = Math.max(1.8, 7 / rate);
      var bi = Math.floor(Math.random() * S.shelf.length), it = S.shelf[bi];
      var price = Math.round(RECIPES[it.r].price * ({ burnt: .35, normal: 1, perfect: 1.45 })[it.q] *
        Math.max(.45, it.fresh / it.max) * (S.res.caramel ? 1.12 : 1) * (hasStaff('runner') ? 1.1 : 1));
      S.shelf.splice(bi, 1);
      S.cash += price; S.revenue += price; addScore(price);
      custs.push({ x: 905, t: 3.2, item: RECIPES[it.r].i });
      addFloat(680, 195, '🛍️ +¥' + price, '#a3e635');
      sfx('coin');
    }
    for (var pi = parts.length - 1; pi >= 0; pi--) {
      var pt = parts[pi]; pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 65 * dt; pt.t -= dt;
      if (pt.t <= 0) parts.splice(pi, 1);
    }
    for (var fi = floats.length - 1; fi >= 0; fi--) {
      floats[fi].y -= 24 * dt; floats[fi].t -= dt;
      if (floats[fi].t <= 0) floats.splice(fi, 1);
    }
    for (var ci = custs.length - 1; ci >= 0; ci--) { custs[ci].x -= 85 * dt; custs[ci].t -= dt; if (custs[ci].t <= 0) custs.splice(ci, 1); }

    if (S.dayT <= 0) endDay();
    uiTick += d;
    if (uiTick >= .22) { uiTick = 0; renderUI(); }
    YG.best(ID, S.score);
  }
  function endDay() {
    S.running = false;
    var wage = 0;
    for (var k in S.hired) wage += S.hired[k].wage;
    var rent = 24 + S.day * 5;
    S.cash -= (wage + rent);
    var doneN = S.orders.filter(function (o) { return o.done; }).length;
    var totalN = S.orders.length;
    var st = 0;
    if (doneN >= Math.ceil(totalN * .6) && S.fame >= 14 + S.day * 5) st = 1;
    if (doneN >= Math.ceil(totalN * .8) && S.fame >= 22 + S.day * 5) st = 2;
    if (doneN === totalN && S.fame >= 30 + S.day * 5) st = 3;
    S.stars += st;
    addScore(st * 40 + doneN * 20);
    if (S.day >= 1) ach('open');
    if (S.day >= 8 && st >= 1) ach('day8');
    var ok = S.cash >= -80 && S.fame >= 10 && st >= 1;
    if (!ok) {
      S.over = true; S.phase = 'fail';
      showOverlay('💥 经营受挫', '第 ' + S.day + ' 日未达经营目标（口碑 ' + S.fame + ' / 银两 ¥' + S.cash + '）。<br>可重做本日（保留设备与研发，扣 10% 周转金）或重开 12 日。',
        '重做第 ' + S.day + ' 日', function () {
          S.cash = Math.max(0, Math.round(S.cash * .9)); S.fame = Math.max(20, S.fame);
          S.dayT = 75; startDay(false);
        }, '重开 12 日', newGame);
      return;
    }
    if (S.day >= DAYS) {
      S.over = true; S.phase = 'win';
      showOverlay('🏆 御膳金匾 · 玉国糖王', '12 日经营圆满收官！共获 ' + S.stars + ' 星，总分 ' + S.score + '，口碑 ' + S.fame + '。<br>从街角铜锅小铺到御膳房御用糖坊，你熬出了玉国最甜的名号。',
        '再开一局', newGame);
      return;
    }
    S.phase = 'dayend';
    showOverlay('🌙 第 ' + S.day + ' 日日结',
      '订单完成 ' + doneN + '/' + totalN + ' · 精品 ' + S.perfect + ' 锅 · 焦糊 ' + S.burnt + ' 锅<br>' +
      '今日营收 ¥' + S.revenue + ' · 工资铺租 −¥' + (wage + rent) + ' · 结余 ¥' + S.cash + '<br>' +
      '获得 ' + '★'.repeat(st) + '☆'.repeat(3 - st) + ' · 口碑 ' + S.fame + ' · 累计 ' + S.stars + ' 星',
      '进入第 ' + (S.day + 1) + ' 日', function () { S.day++; startDay(false); },
      '重开 12 日', newGame);
  }
  function closeShop() {
    if (!S || S.over) return;
    S.running = false;
    addScore(20 * S.day + S.stars * 20);
    S.over = true; S.phase = 'over';
    showOverlay('🏳 提前打烊',
      '第 ' + S.day + ' 日提前打烊，结算总分 ' + S.score + '，累计 ' + S.stars + ' 星，口碑 ' + S.fame + '，结余 ¥' + S.cash +
      '。<br>下一轮记得赶完全部 12 日，争夺御膳金匾。',
      '重开 12 日', newGame);
  }
  function showOverlay(title, html, btn1, fn1, btn2, fn2) {
    var ov = $('overlay'); ov.style.display = 'flex';
    $('ovTitle').textContent = title; $('ovStat').innerHTML = html;
    var row = ov.querySelector('.row'); row.innerHTML = '';
    var b1 = document.createElement('button'); b1.className = 'gbtn primary'; b1.id = 'ovAgain'; b1.textContent = btn1;
    b1.onclick = function () { sfx('bell'); fn1(); }; row.appendChild(b1);
    if (btn2) {
      var b2 = document.createElement('button'); b2.className = 'gbtn'; b2.textContent = btn2;
      b2.onclick = function () { sfx('click'); fn2(); }; row.appendChild(b2);
    }
  }
  function hideOverlay() { $('overlay').style.display = 'none'; }

  function rr(x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
  }
  function renderCanvas() {
    ctx.clearRect(0, 0, 900, 460);
    var g = ctx.createLinearGradient(0, 0, 0, 460);
    g.addColorStop(0, '#241328'); g.addColorStop(1, '#170d1a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 900, 460);
    ctx.strokeStyle = 'rgba(244,114,182,.06)'; ctx.lineWidth = 1;
    for (var x = 0; x < 900; x += 45) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 460); ctx.stroke(); }
    for (var y = 0; y < 460; y += 45) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(900, y); ctx.stroke(); }
    ctx.fillStyle = '#120a16'; rr(36, 56, 170, 86, 10); ctx.fill();
    ctx.fillStyle = S.weather.n === '雨' || S.weather.n === '暴雨' ? '#1b2d3d' : (S.weather.n === '节庆' ? '#3a1d3a' : '#2d3f5c');
    rr(44, 64, 154, 70, 6); ctx.fill();
    ctx.font = '32px sans-serif'; ctx.fillText(S.weather.i, 56, 110);
    ctx.fillStyle = '#f9a8d4'; ctx.font = 'bold 13px sans-serif'; ctx.fillText(S.weather.n + '天气', 108, 104);
    ctx.fillStyle = '#8fae9e'; ctx.font = '11px sans-serif'; ctx.fillText('客流 ×' + S.weather.flow.toFixed(2), 108, 122);

    ctx.fillStyle = 'rgba(255,255,255,.05)'; ctx.strokeStyle = 'rgba(244,114,182,.28)'; ctx.lineWidth = 1.5;
    rr(36, 165, 170, 250, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f9a8d4'; ctx.font = 'bold 13px sans-serif'; ctx.fillText('🧺 糖市原料架', 50, 188);
    MATS.forEach(function (m, i) {
      var yy = 208 + i * 48;
      ctx.fillStyle = 'rgba(0,0,0,.28)'; rr(48, yy, 146, 40, 8); ctx.fill();
      ctx.font = '18px sans-serif'; ctx.fillText(m.i, 55, yy + 27);
      ctx.fillStyle = '#e9f7ef'; ctx.font = '12px sans-serif'; ctx.fillText(m.n + ' ×' + S.stock[m.k], 82, yy + 18);
      ctx.fillStyle = '#f4c95d'; ctx.font = '11px sans-serif'; ctx.fillText('¥' + S.prices[m.k] + '/份', 82, yy + 33);
    });

    ctx.fillStyle = 'rgba(255,255,255,.04)'; ctx.strokeStyle = 'rgba(244,201,93,.28)';
    rr(230, 56, 350, 358, 14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f4c95d'; ctx.font = 'bold 14px sans-serif'; ctx.fillText('🔥 熬糖灶台 · 火候区间', 246, 82);
    ctx.fillStyle = '#8fae9e'; ctx.font = '11px sans-serif';
    ctx.fillText('炉温 ' + Math.round(S.heat) + '%' + (S.cleaning > 0 ? '（清炉中）' : S.heat >= 92 ? '（过热！）' : ''), 246, 100);
    ctx.fillStyle = 'rgba(255,255,255,.1)'; rr(246, 108, 318, 7, 4); ctx.fill();
    ctx.fillStyle = S.heat > 75 ? '#f87171' : '#f4c95d'; rr(246, 108, 318 * S.heat / 100, 7, 4); ctx.fill();

    var cap = potCap();
    for (var pi = 0; pi < cap; pi++) {
      var px = 252 + pi * 164, py = 138, p = S.pots[pi];
      ctx.fillStyle = 'rgba(0,0,0,.3)'; rr(px, py, 150, 148, 10); ctx.fill();
      ctx.strokeStyle = p ? '#f472b6' : 'rgba(255,255,255,.12)'; ctx.stroke();
      var z = sweetZone(), bx = px + 12, by = py + 14, bw = 126;
      ctx.fillStyle = 'rgba(255,255,255,.09)'; rr(bx, by, bw, 12, 6); ctx.fill();
      ctx.fillStyle = 'rgba(244,201,93,.7)'; rr(bx + bw * (.5 - z), by, bw * z * 2, 12, 6); ctx.fill();
      if (p) {
        ctx.fillStyle = '#fff'; ctx.fillRect(bx + bw * p.needle - 2, by - 3, 4, 18);
        ctx.font = '13px sans-serif'; ctx.fillText(RECIPES[p.r].i, px + 14, py + 58);
        ctx.fillStyle = '#f9a8d4'; ctx.font = 'bold 12px sans-serif'; ctx.fillText(RECIPES[p.r].n, px + 42, py + 58);
        ctx.fillStyle = '#f4c95d'; ctx.font = '11px sans-serif'; ctx.fillText('火候 ' + Math.round(p.needle * 100) + '%', px + 14, py + 82);
        ctx.fillStyle = 'rgba(255,255,255,.1)'; rr(px + 14, py + 92, 122, 6, 3); ctx.fill();
        ctx.fillStyle = '#f472b6'; rr(px + 14, py + 92, 122 * Math.min(1, p.t / p.dur), 6, 3); ctx.fill();
        ctx.fillStyle = '#8fae9e'; ctx.font = '10px sans-serif'; ctx.fillText('点「起锅」收糖', px + 14, py + 126);
        if (Math.random() < .22) addPart(px + 76, py + 70, 'rgba(251,207,232,.5)');
      } else {
        ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif'; ctx.fillText('空锅 · 点左侧配方开锅', px + 14, py + 86);
      }
    }
    var coolY = 302;
    ctx.fillStyle = 'rgba(0,0,0,.22)'; rr(252, coolY, 308, 96, 10); ctx.fill();
    ctx.fillStyle = '#86efac'; ctx.font = 'bold 12px sans-serif'; ctx.fillText('❄️ 冷却成型', 262, coolY + 20);
    var allCool = S.cooling.concat(S.ready.map(function (c) { return { r: c.r, q: c.q, t: 1, dur: 1, done: true }; }));
    allCool.slice(0, 7).forEach(function (c, i) {
      var cx = 262 + i * 42;
      ctx.fillStyle = 'rgba(255,255,255,.06)'; rr(cx, coolY + 30, 36, 52, 6); ctx.fill();
      ctx.font = '18px sans-serif'; ctx.fillText(RECIPES[c.r].i, cx + 7, coolY + 60);
      ctx.fillStyle = 'rgba(255,255,255,.1)'; rr(cx + 3, coolY + 74, 30, 4, 2); ctx.fill();
      ctx.fillStyle = c.done ? '#f4c95d' : '#86efac'; rr(cx + 3, coolY + 74, 30 * Math.min(1, c.t / c.dur), 4, 2); ctx.fill();
      if (c.done) { ctx.fillStyle = '#f4c95d'; ctx.font = 'bold 9px sans-serif'; ctx.fillText('可包装', cx + 2, coolY + 26); }
    });

    var capS = shelfCap();
    ctx.fillStyle = 'rgba(255,255,255,.04)'; ctx.strokeStyle = 'rgba(163,230,53,.28)';
    rr(604, 56, 260, 358, 14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#a3e635'; ctx.font = 'bold 14px sans-serif'; ctx.fillText('🪟 展柜货架 ' + S.shelf.length + '/' + capS, 618, 82);
    for (var si = 0; si < capS; si++) {
      var sx = 618 + (si % 3) * 78, sy = 104 + Math.floor(si / 3) * 62;
      ctx.fillStyle = 'rgba(0,0,0,.28)'; rr(sx, sy, 70, 52, 8); ctx.fill();
      var it = S.shelf[si];
      if (it) {
        ctx.font = '20px sans-serif'; ctx.fillText(RECIPES[it.r].i, sx + 8, sy + 30);
        ctx.fillStyle = it.q === 'perfect' ? '#f4c95d' : (it.q === 'burnt' ? '#f87171' : '#86efac');
        ctx.font = 'bold 9px sans-serif'; ctx.fillText(it.q === 'perfect' ? '精品' : (it.q === 'burnt' ? '焦糊' : '普通'), sx + 36, sy + 22);
        var fr = Math.max(0, it.fresh / it.max);
        ctx.fillStyle = 'rgba(255,255,255,.1)'; rr(sx + 6, sy + 40, 58, 5, 3); ctx.fill();
        ctx.fillStyle = fr < .3 ? '#f87171' : '#a3e635'; rr(sx + 6, sy + 40, 58 * fr, 5, 3); ctx.fill();
      } else {
        ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.font = '10px sans-serif'; ctx.fillText('空位', sx + 24, sy + 31);
      }
    }
    custs.forEach(function (c) { ctx.font = '20px sans-serif'; ctx.fillText('🧑‍🍳' + c.item, c.x, 410); });
    parts.forEach(function (p) {
      ctx.globalAlpha = Math.max(0, Math.min(1, p.t)); ctx.fillStyle = p.col;
      ctx.beginPath(); ctx.arc(p.x, p.y, 2.4, 0, 6.3); ctx.fill(); ctx.globalAlpha = 1;
    });
    floats.forEach(function (f) {
      ctx.globalAlpha = Math.max(0, Math.min(1, f.t)); ctx.fillStyle = f.col;
      ctx.font = 'bold 14px sans-serif'; ctx.fillText(f.text, f.x, f.y); ctx.globalAlpha = 1;
    });
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(0, 444, 900, 16);
    ctx.fillStyle = '#f472b6'; ctx.fillRect(0, 444, 900 * Math.max(0, S.dayT / (S.day === DAYS ? 100 : 75)), 16);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 10px sans-serif';
    ctx.fillText('第 ' + S.day + ' 日剩余 ' + Math.ceil(Math.max(0, S.dayT)) + ' 秒', 8, 456);
  }

  function renderUI() {
    if (!S) return;
    $('score').textContent = S.score;
    $('cash').textContent = '¥' + S.cash;
    $('extra').textContent = S.fame;
    $('lv').textContent = S.day + '/' + DAYS;
    $('best').textContent = YG.best(ID) || '--';
    $('hudline').textContent = '第 ' + S.day + '/' + DAYS + ' 日 · ' + S.weather.i + S.weather.n +
      ' · 剩余 ' + Math.ceil(Math.max(0, S.dayT)) + 's · 声望 ' + S.fame +
      ' · 订单 ' + S.orderDone + '/' + (S.orderDone + S.orderFail) +
      (S.day === DAYS ? ' · ⚠️ 御膳房千盒大单' : '');
    $('potHint').textContent = '锅 ' + S.pots.length + '/' + potCap() + ' · 炉温 ' + Math.round(S.heat) + '%' + (S.cleaning > 0 ? ' · 清炉中' : '');
    $('orderHint').textContent = '完成 ' + S.orderDone + ' · 违约 ' + S.orderFail;
    $('weatherHint').textContent = S.weather.i + ' ' + S.weather.n;
    $('achHint').textContent = '成就 ' + Object.keys(S.ach).filter(function (k) { return S.ach[k]; }).length + '/' + ACHV.length;

    $('recipeBar').innerHTML = RECIPES.map(function (r, i) {
      var ok = canMake(r), avail = recipeAvail(r);
      return '<button class="rbtn" data-cook="' + i + '"' + (!ok ? ' disabled' : '') + '>' +
        r.i + ' ' + r.n + '<small>' + (avail ? '¥' + r.price + ' · ' + ingText(r) : '🔒 需研发解锁') + '</small></button>';
    }).join('');
    $('recipeBar').querySelectorAll('[data-cook]').forEach(function (b) {
      b.onclick = function () { startCook(Number(b.getAttribute('data-cook'))); };
    });
    $('takeBtn').disabled = !S.pots.length || !S.running;
    $('packBtn').disabled = !S.ready.length || S.shelf.length >= shelfCap() || !S.running;
    $('packBtn').textContent = '🎀 包装上架' + (S.ready.length ? ' (' + S.ready.length + ')' : '');
    $('cleanBtn').disabled = S.heat < 30 || S.cleaning > 0 || !S.running;

    var rank = { burnt: 0, normal: 1, perfect: 2 };
    $('orderList').innerHTML = S.orders.length ? S.orders.map(function (o, i) {
      var r = RECIPES.filter(function (x) { return x.k === o.r; })[0];
      var readyN = S.shelf.filter(function (it) { return it.r === o.r && rank[it.q] >= rank[o.minQ]; }).length;
      var can = !o.done && readyN >= o.qty;
      return '<div class="ocard' + (o.boss ? ' boss' : '') + '"><div style="flex:1">' +
        '<b>' + (o.boss ? '👑 ' : '') + r.i + ' ' + r.n + ' ×' + o.qty + '</b>' +
        '<small>' + o.name + ' · ' + (o.minQ === 'perfect' ? '需精品' : '普通以上') + ' · ¥' + o.reward +
        (o.done ? ' · ✅已交付' : (o.t < 12 ? ' · ⏰即将超时' : '')) + '</small>' +
        '<div class="obar"><i style="width:' + Math.max(0, Math.min(100, o.t / o.maxT * 100)) + '%"></i></div></div>' +
        '<button class="mini' + (o.boss ? ' gold' : '') + '" data-deliver="' + i + '"' + (can ? '' : ' disabled') + '>' +
        (o.done ? '完成' : '交付') + '</button></div>';
    }).join('') : '<div style="color:var(--muted);font-size:11px">今日订单已全部结算</div>';
    $('orderList').querySelectorAll('[data-deliver]').forEach(function (b) {
      b.onclick = function () { deliver(Number(b.getAttribute('data-deliver'))); };
    });

    $('market').innerHTML = MATS.map(function (m, i) {
      return '<div class="mrow"><div>' + m.i + ' ' + m.n + ' <small>存 ' + S.stock[m.k] + ' · ¥' + S.prices[m.k] + '</small></div>' +
        '<div class="row2"><button class="mini" data-buy="' + i + '" data-n="1">+1</button>' +
        '<button class="mini" data-buy="' + i + '" data-n="5">+5</button></div></div>';
    }).join('');
    $('market').querySelectorAll('[data-buy]').forEach(function (b) {
      b.onclick = function () { buyMat(Number(b.getAttribute('data-buy')), Number(b.getAttribute('data-n'))); };
    });

    var tabs = [['up', '🔧 升级'], ['res', '📖 研发'], ['staff', '👥 员工'], ['ach', '🏅 成就']];
    $('upTabs').innerHTML = tabs.map(function (t) {
      return '<button class="tab' + (tab === t[0] ? ' on' : '') + '" data-tab="' + t[0] + '">' + t[1] + '</button>';
    }).join('');
    $('upTabs').querySelectorAll('[data-tab]').forEach(function (b) {
      b.onclick = function () { tab = b.getAttribute('data-tab'); sfx('click'); renderUI(); };
    });
    var body = '';
    if (tab === 'up') {
      body = UPGRADES.map(function (u) {
        var lv = S.up[u.k], cost = lv < u.max ? u.cost[lv] : 0;
        return '<div class="item"><div><b>' + u.n + ' Lv' + lv + '/' + u.max + '</b><small>' + u.d + '</small></div>' +
          '<button class="mini gold" data-up="' + u.k + '"' + (lv >= u.max || S.cash < cost ? ' disabled' : '') + '>' +
          (lv >= u.max ? '已满级' : '¥' + cost) + '</button></div>';
      }).join('');
    } else if (tab === 'res') {
      body = RESEARCH.map(function (r) {
        return '<div class="item"><div><b>' + r.n + '</b><small>' + r.d + '</small></div>' +
          '<button class="mini gold" data-res="' + r.k + '"' + (S.res[r.k] || S.cash < r.cost ? ' disabled' : '') + '>' +
          (S.res[r.k] ? '已研发' : '¥' + r.cost) + '</button></div>';
      }).join('');
    } else if (tab === 'staff') {
      body = STAFF.map(function (h) {
        var st = S.hired[h.k];
        return '<div class="item"><div><b>' + h.n + '</b><small>' + h.trait + ' · 日薪 ¥' + h.wage +
          (st ? ' · 疲劳 ' + Math.round(st.fatigue) + '%' : '') + '</small></div>' +
          (st ? '<button class="mini" data-rest="' + h.k + '">轮休</button>' :
            '<button class="mini gold" data-hire="' + h.k + '"' + (S.cash < h.cost ? ' disabled' : '') + '>雇 ¥' + h.cost + '</button>') + '</div>';
      }).join('');
    } else {
      body = '<div>' + ACHV.map(function (a) {
        return '<span class="badge' + (S.ach[a.k] ? ' got' : '') + '" title="' + a.d + '">' + (S.ach[a.k] ? '🏅' : '🔒') + ' ' + a.n + '</span>';
      }).join('') + '</div>';
    }
    $('upBody').innerHTML = body;
    $('upBody').querySelectorAll('[data-up]').forEach(function (b) { b.onclick = function () { upgrade(b.getAttribute('data-up')); }; });
    $('upBody').querySelectorAll('[data-res]').forEach(function (b) { b.onclick = function () { research(b.getAttribute('data-res')); }; });
    $('upBody').querySelectorAll('[data-hire]').forEach(function (b) { b.onclick = function () { hire(b.getAttribute('data-hire')); }; });
    $('upBody').querySelectorAll('[data-rest]').forEach(function (b) { b.onclick = function () { rest(b.getAttribute('data-rest')); }; });
  }

  function loop(now) {
    var dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    tick(dt);
    renderCanvas();
    requestAnimationFrame(loop);
  }
  $('ovAgain').onclick = function () { sfx('bell'); newGame(); };
  $('newBtn').onclick = function () { sfx('click'); newGame(); };
  $('endDayBtn').onclick = function () { sfx('click'); closeShop(); };
  $('takeBtn').onclick = function () { takePot(0); };
  $('packBtn').onclick = function () { packOne(); };
  $('cleanBtn').onclick = function () { cleanStove(); };
  $('speedBtn').onclick = function () {
    S.speed = S.speed === 1 ? 2 : 1;
    $('speedBtn').textContent = '⏩ ' + S.speed + '× 速度'; sfx('click');
  };
  $('soundBtn').onclick = function () { var on = YG.toggleSound(); $('soundBtn').textContent = on ? '🔊 音效开' : '🔇 音效关'; };
  cv = $('cv'); ctx = cv.getContext('2d');
  cv.addEventListener('click', function (e) {
    if (!S || !S.running) return;
    var rect = cv.getBoundingClientRect(), x = (e.clientX - rect.left) * 900 / rect.width;
    var y = (e.clientY - rect.top) * 460 / rect.height;
    if (x >= 230 && x <= 580 && y >= 130 && y <= 295 && S.pots.length) {
      var idx = Math.min(S.pots.length - 1, Math.floor((x - 252) / 164));
      takePot(idx);
    } else if (x >= 230 && x <= 580 && y >= 295 && S.ready.length) packOne();
  });
  document.addEventListener('keydown', function (e) {
    if (!S || !S.running) return;
    if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); takePot(0); }
    else if (e.code === 'KeyE') { packOne(); }
    else if (e.code === 'Digit1') { startCook(0); }
    else if (e.code === 'Digit2') { startCook(1); }
    else if (e.code === 'Digit3') { startCook(2); }
  });
  newGame();
  requestAnimationFrame(loop);
})();
