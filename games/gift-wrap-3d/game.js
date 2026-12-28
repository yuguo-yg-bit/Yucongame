/* 锦盒坊 · 节庆礼单大亨：行情采购 / 三道工序 / 礼单交付 / 散客零售 / 12 日经营 */
(function () {
  'use strict';
  var ID = 'gift-wrap-3d';
  var $ = function (id) { return document.getElementById(id); };
  var DAYS = 12;
  var ACH_KEY = 'yuconfin_ach_' + ID;
  var SAVE_KEY = 'yuconfin_run_' + ID;

  var MATS = [
    { k: 'paper', n: '彩纸', i: '📄', base: 7 },
    { k: 'ribbon', n: '丝带', i: '🎀', base: 9 },
    { k: 'flower', n: '干花', i: '🌸', base: 12 },
    { k: 'box', n: '漆盒', i: '🗃️', base: 16 }
  ];
  var RECIPES = [
    { k: 'floral', n: '花笺礼盒', i: '🎁', ing: { paper: 2, ribbon: 1 }, price: 32, day: 1 },
    { k: 'silk', n: '锦缎喜盒', i: '🧧', ing: { paper: 2, ribbon: 1, flower: 2 }, price: 52, day: 3 },
    { k: 'lacquer', n: '螺钿漆匣', i: '🪆', ing: { box: 2, ribbon: 2, flower: 1 }, price: 82, day: 5, need: 'lacquer' },
    { k: 'imperial', n: '御制礼匣', i: '👑', ing: { box: 2, paper: 2, ribbon: 2, flower: 2 }, price: 132, day: 8, need: 'imperial' }
  ];
  var WEATHERS = [
    { n: '晴', i: '☀️', flow: 1.05, price: 1.0, hint: '街坊出游，散客略多' },
    { n: '雨', i: '🌧️', flow: .65, price: .82, hint: '干花跌价，客少宜囤料' },
    { n: '庙会', i: '🏮', flow: 1.5, price: 1.18, hint: '客流旺盛，礼盒紧俏' },
    { n: '雪', i: '❄️', flow: .8, price: 1.26, hint: '彩纸涨价，急单增多' }
  ];
  var UPGRADES = [
    { k: 'table', n: '裁纸台', i: '✂️', d: '裁纸金区扩大，工序更快', max: 3, cost: [95, 180, 290] },
    { k: 'foil', n: '烫金机', i: '✨', d: '折盒 / 系带金区扩大', max: 3, cost: [110, 200, 320] },
    { k: 'show', n: '玻璃展柜', i: '🪟', d: '货架 +3 格，保鲜 +10 秒', max: 3, cost: [90, 170, 270] },
    { k: 'sign', n: '金字招牌', i: '🏷️', d: '客流 +20%、订单赏银 +10%', max: 3, cost: [105, 195, 310] }
  ];
  var RESEARCH = [
    { k: 'goldleaf', n: '金箔压印', i: '🥇', d: '全部礼盒售价 +15%', cost: 130, day: 2 },
    { k: 'dried', n: '永生干花', i: '🌾', d: '干花采购价 −20%，保鲜 +10 秒', cost: 150, day: 3 },
    { k: 'lacquer', n: '螺钿漆艺', i: '🦪', d: '解锁「螺钿漆匣」配方', cost: 195, day: 5 },
    { k: 'imperial', n: '御制礼匣', i: '👑', d: '解锁「御制礼匣」与宫廷大单', cost: 260, day: 8 }
  ];
  var STAFF = [
    { k: 'app', n: '包装学徒 · 小桃', i: '👧', d: '自动整理货架，疲劳需轮休', wage: 26, cost: 110 },
    { k: 'master', n: '裁纸师傅 · 陆伯', i: '👴', d: '三道工序金区 +0.05', wage: 36, cost: 150 },
    { k: 'runner', n: '跑堂 · 阿福', i: '🏃', d: '散客客流 +30%、售价 +10%', wage: 28, cost: 120 }
  ];
  var ACHV = [
    { k: 'open', n: '开坊大吉', d: '完成第 1 个运营日' },
    { k: 'gold1', n: '三环全金', d: '首次做出精品礼盒' },
    { k: 'combo3', n: '精品三连', d: '连续交付 3 张精品礼单' },
    { k: 'rain', n: '雨日囤货', d: '雨天采购 ≥8 份原料' },
    { k: 'shelf9', n: '满架生辉', d: '货架同时陈列 ≥9 件' },
    { k: 'staff', n: '师徒同心', d: '雇佣 ≥2 名员工' },
    { k: 'rep60', n: '京华驰名', d: '口碑达到 60' },
    { k: 'cash500', n: '日进斗金', d: '单日营收 ≥ ¥500' },
    { k: 'day8', n: '岁末名坊', d: '完成第 8 个运营日' },
    { k: 'boss', n: '宫廷金匾', d: '完成第 12 日宫廷千盒大单' }
  ];
  var CNAMES = ['柳娘子', '钱小二', '苏书生', '郑绣娘', '霍镖师', '田货郎', '方道长', '沈茶商', '孟老太', '曹画师', '魏校尉', '卢才人'];

  var S = null, raf = 0, last = 0, tab = 'order', toastT = 0, uiT = 0;
  var cv, ctx, parts = [], floats = [], custs = [];

  function sfx(k) {
    try {
      if (k === 'good') YG.good();
      else if (k === 'bad') YG.bad();
      else if (k === 'coin') { YG.tone(880, .08, 'sine', .06); setTimeout(function () { YG.tone(1175, .14, 'sine', .05); }, 65); }
      else if (k === 'bell') { YG.tone(523, .18, 'triangle', .07); setTimeout(function () { YG.tone(784, .3, 'triangle', .06); }, 110); }
      else YG.click();
    } catch (e) {}
  }
  function toast(t) {
    var el = $('toast'); if (!el) return;
    el.textContent = t; el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('show'); }, 1900);
  }
  function log(t) {
    S.logs.unshift(t); if (S.logs.length > 26) S.logs.pop();
    var el = $('log'); if (el) el.innerHTML = S.logs.map(function (l) { return '<div>' + l + '</div>'; }).join('');
  }
  function addScore(n) {
    S.score = Math.max(0, S.score + Math.round(n));
    if (window.YG) YG.best(ID, S.score);
    $('score').textContent = S.score;
    $('best').textContent = window.YG ? (YG.best(ID) || '--') : S.score;
  }
  function ach(k) {
    if (S.ach[k]) return;
    S.ach[k] = 1;
    try { localStorage.setItem(ACH_KEY, JSON.stringify(S.ach)); } catch (e) {}
    var a = ACHV.filter(function (x) { return x.k === k; })[0];
    if (a) { toast('🏅 成就解锁：' + a.n); log('🏅 成就「' + a.n + '」达成'); sfx('bell'); }
    renderAch();
  }
  function loadAch() {
    try { return JSON.parse(localStorage.getItem(ACH_KEY) || '{}'); } catch (e) { return {}; }
  }
  function recipe(k) { return RECIPES.filter(function (r) { return r.k === k; })[0]; }
  function mat(k) { return MATS.filter(function (m) { return m.k === k; })[0]; }
  function shelfCap() { return 7 + S.up.show * 3; }
  function shelfLife() { return 45 + S.up.show * 10 + (S.research.dried ? 10 : 0); }
  function goldZone(stage) {
    var base = stage === 0 ? .15 : (stage === 1 ? .13 : .12);
    return base + S.up.table * .035 + S.up.foil * .025 + (S.staff.master ? .05 : 0);
  }
  function priceOf(k) {
    var m = mat(k), v = m.base * S.prices[k];
    if (k === 'flower' && S.research.dried) v *= .8;
    return Math.max(2, Math.round(v));
  }
  function sellPrice(r, q) {
    var v = r.price * (q === 'gold' ? 1.45 : (q === 'bad' ? .45 : 1));
    if (S.research.goldleaf) v *= 1.15;
    if (S.staff.runner) v *= 1.1;
    return Math.round(v * (1 + S.up.sign * .06));
  }
  function weather() { return WEATHERS[S.day <= 2 ? 0 : (S.day + Math.floor(Math.random() * 2)) % 4]; }
  function repTarget(d) { return d <= 2 ? [20, 28][d - 1] : Math.min(100, 28 + (d - 2) * 9); }
  function dailyRent() { return 65 + S.day * 12; }
  function wages() { return (S.staff.app ? 26 : 0) + (S.staff.master ? 36 : 0) + (S.staff.runner ? 28 : 0); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  function makeOrder(force) {
    var avail = RECIPES.filter(function (r) { return r.day <= S.day && (!r.need || S.research[r.need]); });
    var r = force || pick(avail);
    var rush = Math.random() < (.16 + S.day * .035);
    var qty = S.day <= 2 ? 1 : (Math.random() < .35 + S.day * .03 ? 2 : 1);
    var needQ = S.day >= 9 && Math.random() < .45 ? 'gold' : 'normal';
    var pat = (rush ? 27 : 42) + qty * 8 + (r.k === 'imperial' ? 10 : 0);
    return {
      id: Math.random().toString(36).slice(2, 7), name: pick(CNAMES), r: r.k, qty: qty, done: 0,
      q: needQ, pat: pat, maxPat: pat, rush: rush,
      pay: Math.round(sellPrice(r, 'normal') * qty * (rush ? 1.45 : 1.15) * (needQ === 'gold' ? 1.25 : 1))
    };
  }
  function refreshOrders() {
    var n = Math.min(5, 3 + Math.floor(S.day / 4));
    while (S.orders.length < n) S.orders.push(makeOrder());
  }
  function startDay(keep) {
    var w = weather();
    S.dayWeather = w; S.prices = {};
    MATS.forEach(function (m) { S.prices[m.k] = w.price * rand(.72, 1.38); });
    S.dayLeft = 72; S.dayRev = 0; S.dayOrders = 0; S.dayFail = 0; S.dayGold = 0;
    S.orders = []; S.active = null; S.work = null; S.shelf = []; custs = [];
    S.buyToday = 0; S.custTimer = 5;
    if (S.day === 12) {
      S.orders.push({ id: 'boss', name: '内廷采办', r: 'imperial', qty: 3, done: 0, q: 'gold',
        pat: 75, maxPat: 75, rush: true, boss: true, pay: 620 });
      S.orders.push(makeOrder()); S.orders.push(makeOrder());
      S.active = S.orders[0];
    } else refreshOrders();
    if (!keep) log('── 第 ' + S.day + ' 日 · ' + w.i + w.n + '（' + w.hint + '）──');
    S.phase = 'work';
    closeOverlay(); renderAll();
  }
  function freshState(ach) {
    return {
      day: 1, cash: 340, rep: 22, score: 0,
      inv: { paper: 8, ribbon: 6, flower: 4, box: 2 },
      prices: { paper: 1, ribbon: 1, flower: 1, box: 1 },
      up: { table: 0, foil: 0, show: 0, sign: 0 },
      research: {}, staff: { app: 0, master: 0, runner: 0 }, fatigue: { app: 0, master: 0, runner: 0 },
      ach: ach || {}, logs: [], combo: 0, maxCombo: 0, totalGold: 0, totalOrders: 0,
      stars: 0, phase: 'market', speed: 1, dayLeft: 72, dayWeather: WEATHERS[0],
      orders: [], active: null, work: null, shelf: [], floats: [], parts: []
    };
  }
  function newRun() { S = freshState(loadAch()); saveRun(); startDay(false); }
  function saveRun() {
    try {
      var d = { day: S.day, cash: S.cash, rep: S.rep, inv: S.inv, up: S.up, research: S.research,
        staff: S.staff, fatigue: S.fatigue, stars: S.stars, combo: S.combo, maxCombo: S.maxCombo,
        totalGold: S.totalGold, totalOrders: S.totalOrders };
      localStorage.setItem(SAVE_KEY, JSON.stringify(d));
    } catch (e) {}
  }
  function resumeOrNew() {
    S = freshState(loadAch());
    try {
      var d = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
      if (d && d.day >= 1 && d.day <= DAYS) {
        S.day = d.day; S.cash = d.cash; S.rep = d.rep; S.inv = d.inv || S.inv;
        S.up = d.up || S.up; S.research = d.research || {}; S.staff = d.staff || S.staff;
        S.fatigue = d.fatigue || S.fatigue; S.stars = d.stars || 0;
        S.combo = d.combo || 0; S.maxCombo = d.maxCombo || 0;
        S.totalGold = d.totalGold || 0; S.totalOrders = d.totalOrders || 0;
      }
    } catch (e) {}
    $('score').textContent = '0';
    $('best').textContent = window.YG ? (YG.best(ID) || '--') : '--';
    S.phase = 'intro';
    showOverlay('锦盒坊 · 第 ' + S.day + ' 日',
      '看行情采购原料 → 接礼单 → 三道工序制作（裁纸 / 折盒 / 系带）→ 交付或零售 → 日结升级。12 日后迎接宫廷千盒大单！',
      S.day > 1 ? '继续第 ' + S.day + ' 日' : '开门营业');
  }
  function showOverlay(title, text, btn) {
    $('ovTitle').textContent = title; $('ovText').textContent = text;
    $('ovAgain').textContent = btn || '继续';
    $('overlay').classList.remove('hidden');
  }
  function closeOverlay() { $('overlay').classList.add('hidden'); }
  function endRun(win, text) {
    S.phase = win ? 'win' : 'over';
    if (window.YG) YG.best(ID, S.score);
    $('best').textContent = window.YG ? (YG.best(ID) || '--') : S.score;
    showOverlay(win ? '👑 玉国礼王' : '本局结束', text, win ? '再开一局' : '重开本日');
  }
  function overlayAction() {
    if (!S || S.phase === 'intro') {
      if (S && S.day > 1) startDay(false); else newRun();
      return;
    }
    if (S.phase === 'dayend') { startDay(false); return; }
    if (S.phase === 'over') {
      S.score = Math.max(0, S.score - 30);
      if (S.cash < 120) S.cash = 120;
      if (S.rep < 18) S.rep = 18;
      saveRun(); startDay(false); return;
    }
    newRun();
  }
  function floatTxt(x, y, t, c) { floats.push({ x: x, y: y, t: t, c: c || '#f4c95d', life: 1.3 }); }
  function burst(x, y, col, n) {
    for (var i = 0; i < (n || 10); i++) {
      var a = Math.random() * 6.28, sp = rand(30, 130);
      parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 30, c: col, life: rand(.4, .9), s: rand(2, 5) });
    }
  }
  function have(ing) { for (var k in ing) if ((S.inv[k] || 0) < ing[k]) return false; return true; }
  function spend(ing) { for (var k in ing) S.inv[k] -= ing[k]; }

  /* ==================== 三道工序 ==================== */
  function beginCraft(rk) {
    var r = recipe(rk);
    if (!r) { toast('未知配方'); return; }
    if (S.day < r.day || (r.need && !S.research[r.need])) { toast('🔒 尚未解锁该配方'); sfx('bad'); return; }
    if (S.shelf.length >= shelfCap()) { toast('货架已满，先交付订单或清货'); sfx('bad'); return; }
    if (!have(r.ing)) { toast('原料不足，先去采购'); sfx('bad'); return; }
    spend(r.ing);
    S.work = { r: r, stage: 0, pos: .1, dir: 1, speed: 1.05 + S.up.table * .05 + S.day * .035, t: 0, hits: 0, need: 4, grade: [], beat: 0 };
    sfx('click'); renderAll();
  }
  function hitCraft() {
    var w = S.work; if (!w || S.phase !== 'work') return;
    var z = goldZone(w.stage), d = Math.abs(w.pos - .5);
    var g = d <= z ? 'gold' : (d <= z * 2.1 ? 'ok' : 'bad');
    if (w.stage === 1) {
      w.hits++; w.grade.push(g);
      if (w.hits >= w.need) finishCraft();
      else { w.beat = 0; w.dir = Math.random() < .5 ? 1 : -1; w.pos = w.dir > 0 ? .1 : .9; sfx('click'); }
      renderAll(); return;
    }
    w.grade.push(g);
    w.stage++; w.t = 0; w.pos = .1; w.dir = 1; w.speed = 1.05 + S.up.table * .05 + S.day * .035;
    sfx(g === 'gold' ? 'good' : (g === 'bad' ? 'bad' : 'click'));
    if (w.stage >= 3) finishCraft();
    renderAll();
  }
  function finishCraft() {
    var w = S.work, gold = 0, bad = 0;
    w.grade.forEach(function (g) { if (g === 'gold') gold++; if (g === 'bad') bad++; });
    var q = (gold >= 2 && bad === 0) ? 'gold' : (bad >= 2 ? 'bad' : 'normal');
    S.shelf.push({ r: w.r.k, q: q, fresh: shelfLife(), life: shelfLife() });
    S.dayGold += q === 'gold' ? 1 : 0; S.totalGold += q === 'gold' ? 1 : 0;
    addScore(q === 'gold' ? 26 : (q === 'bad' ? 4 : 12));
    floatTxt(450, 210, (q === 'gold' ? '✨精品 ' : (q === 'bad' ? '瑕疵 ' : '普通 ')) + w.r.n, q === 'gold' ? '#f4c95d' : (q === 'bad' ? '#f87171' : '#cbd5e1'));
    burst(450, 210, q === 'gold' ? '#f4c95d' : (q === 'bad' ? '#f87171' : '#a3e635'), 16);
    if (q === 'gold') { ach('gold1'); sfx('bell'); } else sfx(q === 'bad' ? 'bad' : 'good');
    log('制作「' + w.r.n + '」→ ' + (q === 'gold' ? '精品 ✨' : (q === 'bad' ? '瑕疵' : '普通')));
    S.work = null;
    if (S.shelf.length >= 9) ach('shelf9');
    saveRun();
  }
  function craftTick(dt) {
    var w = S.work; if (!w) return;
    w.t += dt;
    if (w.stage === 1) {
      var period = Math.max(.38, .82 - S.up.foil * .07 - S.day * .015);
      w.beat += dt / period;
      w.pos = (Math.sin(w.beat * Math.PI * 2 - Math.PI / 2) + 1) / 2;
      if (w.t > period * w.need * 2.2 + 2) { while (w.hits < w.need) { w.grade.push('bad'); w.hits++; } finishCraft(); }
    } else {
      w.pos += w.dir * w.speed * dt;
      if (w.pos > .94) { w.pos = .94; w.dir = -1; }
      if (w.pos < .06) { w.pos = .06; w.dir = 1; }
      if (w.t > 4.2) { w.grade.push('bad'); w.stage++; w.t = 0; w.pos = .1; w.dir = 1;
        if (w.stage >= 3) finishCraft(); }
    }
  }

  /* ==================== 采购 / 订单 / 交付 ==================== */
  function buy(k, n) {
    var p = priceOf(k), cost = p * n;
    if (S.cash < cost) { toast('现金不足'); sfx('bad'); return; }
    S.cash -= cost; S.inv[k] = (S.inv[k] || 0) + n; S.buyToday += n;
    sfx('coin'); floatTxt(110 + MATS.findIndex(function (m) { return m.k === k; }) * 85, 130, '−¥' + cost, '#f87171');
    if (S.dayWeather.n === '雨' && S.buyToday >= 8) ach('rain');
    renderAll();
  }
  function selectOrder(id) {
    S.active = S.orders.filter(function (o) { return o.id === id; })[0] || null;
    sfx('click'); renderAll();
  }
  function deliver(id) {
    var o = S.orders.filter(function (x) { return x.id === id; })[0];
    if (!o) return;
    var need = o.qty - o.done;
    var match = S.shelf.filter(function (it) {
      return it.r === o.r && (o.q === 'normal' || it.q === 'gold');
    });
    if (match.length < need) { toast('货架缺少 ' + need + ' 件' + (o.q === 'gold' ? '精品' : '') + recipe(o.r).n); sfx('bad'); return; }
    match.sort(function (a, b) { return a.fresh - b.fresh; });
    for (var i = 0; i < need; i++) {
      var idx = S.shelf.indexOf(match[i]);
      if (idx >= 0) S.shelf.splice(idx, 1);
    }
    o.done += need;
    var use = match.slice(0, need);
    var allGold = use.every(function (it) { return it.q === 'gold'; });
    var pay = Math.round(o.pay * (1 + S.up.sign * .10) * (allGold ? 1.15 : 1));
    S.cash += pay; S.dayRev += pay; S.dayOrders++; S.totalOrders++;
    S.rep = Math.min(100, S.rep + (allGold ? 3 : 2) + (o.boss ? 8 : 0));
    if (allGold) { S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo); if (S.combo >= 3) ach('combo3'); }
    else S.combo = 0;
    var bonus = S.combo >= 3 ? Math.round(pay * .2) : 0;
    S.cash += bonus; S.dayRev += bonus;
    addScore(pay * .35 + bonus * .5 + (allGold ? 20 : 8));
    floatTxt(670, 200, '交付 +¥' + pay + (bonus ? ' 连击+' + bonus : ''), '#a3e635');
    burst(670, 200, '#a3e635', 20); sfx('coin');
    log('交付「' + recipe(o.r).n + '」×' + need + ' → +¥' + pay + (allGold ? '（全精品）' : ''));
    if (S.rep >= 60) ach('rep60');
    if (S.dayRev >= 500) ach('cash500');
    if (S.day === 12 && o.boss && o.done >= o.qty) { ach('boss'); addScore(600); sfx('bell'); winGame(); return; }
    S.orders = S.orders.filter(function (x) { return x.done < x.qty; });
    if (S.active && S.orders.indexOf(S.active) < 0) S.active = S.orders[0] || null;
    refreshOrders(); saveRun(); renderAll();
  }
  function rejectOrder(id) {
    S.orders = S.orders.filter(function (x) { return x.id !== id || x.boss; });
    if (S.active && S.active.id === id) S.active = S.orders[0] || null;
    S.rep = Math.max(0, S.rep - 1);
    sfx('bad'); log('婉拒一张礼单，口碑 −1');
    refreshOrders(); renderAll();
  }
  function clearShelf() {
    if (!S.shelf.length) return;
    var got = 0;
    S.shelf.forEach(function (it) { got += Math.round(sellPrice(recipe(it.r), it.q) * .35); });
    S.shelf = []; S.cash += got; S.dayRev += got;
    addScore(got * .2); sfx('coin'); log('折价清货，回收 ¥' + got); renderAll();
  }
  function doUpgrade(k) {
    var u = UPGRADES.filter(function (x) { return x.k === k; })[0];
    if (!u || S.up[k] >= u.max) return;
    var c = u.cost[S.up[k]];
    if (S.cash < c) { toast('现金不足'); sfx('bad'); return; }
    S.cash -= c; S.up[k]++; addScore(22); sfx('bell');
    log('升级「' + u.n + '」至 Lv.' + S.up[k]); toast('🔧 ' + u.n + ' → Lv.' + S.up[k]);
    saveRun(); renderAll();
  }
  function doResearch(k) {
    var r = RESEARCH.filter(function (x) { return x.k === k; })[0];
    if (!r || S.research[k] || S.day < r.day) return;
    if (S.cash < r.cost) { toast('现金不足'); sfx('bad'); return; }
    S.cash -= r.cost; S.research[k] = 1; addScore(34); sfx('bell');
    log('研发「' + r.n + '」完成'); toast('🔬 研发完成：' + r.n);
    saveRun(); renderAll();
  }
  function hire(k) {
    var st = STAFF.filter(function (x) { return x.k === k; })[0];
    if (!st || S.staff[k]) return;
    if (S.cash < st.cost) { toast('现金不足'); sfx('bad'); return; }
    S.cash -= st.cost; S.staff[k] = 1; addScore(30); sfx('bell');
    log('雇佣「' + st.n + '」'); if (S.staff.app + S.staff.master + S.staff.runner >= 2) ach('staff');
    saveRun(); renderAll();
  }
  function restStaff(k) {
    if (!S.staff[k] || S.fatigue[k] < 15) { toast('无需轮休'); return; }
    if (S.cash < 12) { toast('现金不足'); return; }
    S.fatigue[k] = 0; S.cash -= 12; sfx('click'); toast('员工已轮休，状态恢复'); renderAll();
  }

  function tick(dt) {
    if (S.phase !== 'work') return;
    S.dayLeft -= dt;
    craftTick(dt);
    for (var i = S.orders.length - 1; i >= 0; i--) {
      var o = S.orders[i];
      o.pat -= dt * (o.boss ? .8 : 1);
      if (o.pat <= 0) {
        S.orders.splice(i, 1);
        if (S.active === o) S.active = S.orders[0] || null;
        S.dayFail++; S.combo = 0;
        S.rep = Math.max(0, S.rep - (o.boss ? 12 : 5));
        S.cash = Math.max(0, S.cash - 20);
        addScore(-18); sfx('bad'); log('礼单超时违约「' + o.name + '」，口碑 −5');
        floatTxt(660, 140, '违约！口碑 −5', '#f87171');
        refreshOrders();
        if (S.rep < 10) { endRun(false, '口碑跌破 10，锦盒坊被迫歇业。得分 ' + S.score + '，最佳 ' + (YG.best(ID) || S.score) + '。'); return; }
      }
    }
    for (var j = S.shelf.length - 1; j >= 0; j--) {
      S.shelf[j].fresh -= dt;
      if (S.shelf[j].fresh <= 0) {
        S.shelf.splice(j, 1); S.rep = Math.max(0, S.rep - 1);
        log('货架礼盒过时报损，口碑 −1');
      }
    }
    S.fatigue.app = Math.min(100, S.fatigue.app + dt * (S.staff.app ? .9 : 0));
    S.fatigue.master = Math.min(100, S.fatigue.master + dt * (S.staff.master ? .6 : 0));
    S.fatigue.runner = Math.min(100, S.fatigue.runner + dt * (S.staff.runner ? .5 : 0));
    S.custTimer -= dt;
    if (S.custTimer <= 0) {
      var flow = S.dayWeather.flow * (1 + S.up.sign * .2) * (S.staff.runner ? 1.3 : 1);
      S.custTimer = rand(5.5, 9) / Math.max(.5, flow);
      if (S.shelf.length) {
        var it = S.shelf.shift();
        var got = sellPrice(recipe(it.r), it.q);
        S.cash += got; S.dayRev += got; S.rep = Math.min(100, S.rep + (it.q === 'gold' ? 1 : 0));
        addScore(got * .25); sfx('coin');
        custs.push({ x: 780, y: 420, t: 2.2, who: pick(CNAMES) });
        floatTxt(780, 360, '散客购入 +¥' + got, '#7dd3fc');
        if (S.dayRev >= 500) ach('cash500');
      } else custs.push({ x: 780, y: 420, t: 1.6, who: pick(CNAMES), sad: true });
    }
    if (S.dayLeft <= 0) daySettle();
  }
  function winGame() {
    var bonus = Math.round(S.cash * .05 + S.rep * 3);
    addScore(bonus); saveRun();
    endRun(true, '宫廷千盒大单完成！总得分 ' + S.score + '，现金 ¥' + S.cash + '，口碑 ' + S.rep + '，成就 ' + Object.keys(S.ach).length + '/' + ACHV.length + '。');
  }
  function daySettle() {
    var wage = wages(), rent = dailyRent();
    S.cash -= wage + rent;
    var target = repTarget(S.day);
    var stars = S.rep >= target + 14 ? 3 : (S.rep >= target ? 2 : 1);
    S.stars += stars;
    log('第 ' + S.day + ' 日结算：营收 ¥' + S.dayRev + ' −租金 ¥' + rent + ' −工资 ¥' + wage + '，' + stars + '★');
    if (S.cash < -80 || S.rep < 10) {
      endRun(false, '资金链断裂 / 口碑崩盘，锦盒坊停业。第 ' + S.day + ' 日，得分 ' + S.score + '。');
      return;
    }
    if (stars === 1) {
      S.phase = 'dayend'; S.cash = Math.round(S.cash * .9); saveRun();
      showOverlay('第 ' + S.day + ' 日未达目标', '口碑 ' + S.rep + '/' + target + '，仅得 1★。保留设备与研发，扣 10% 周转金后可重做本日。', '重做第 ' + S.day + ' 日');
      sfx('bad'); return;
    }
    if (S.day >= DAYS) { winGame(); return; }
    S.day++; addScore(25 + stars * 15); saveRun();
    ach('open'); if (S.day >= 9) ach('day8');
    S.phase = 'dayend';
    showOverlay('第 ' + (S.day - 1) + ' 日结 · ' + stars + '★',
      '营收 ¥' + S.dayRev + ' · 交付 ' + S.dayOrders + ' 单 · 精品 ' + S.dayGold +
      ' · 口碑 ' + S.rep + '。当前现金 ¥' + S.cash + '，下一日目标口碑 ' + repTarget(S.day) + '。',
      '进入第 ' + S.day + ' 日');
    sfx('bell');
  }

  /* ==================== 界面渲染 ==================== */
  function renderAch() {
    var el = $('achGrid'); if (!el) return;
    el.innerHTML = ACHV.map(function (a) {
      var got = !!S.ach[a.k];
      return '<div class="ach' + (got ? ' got' : '') + '" title="' + a.d + '"><b>' + (got ? '🏅' : '🔒') + '</b><span>' + a.n + '</span><small>' + a.d + '</small></div>';
    }).join('');
  }
  function renderPanel() {
    var box = $('panelBody'); if (!box) return;
    var h = '';
    if (tab === 'order') {
      h = '<div class="sec-t">今日礼单 · 点击选中 / 交付</div>';
      if (!S.orders.length) h += '<p class="mu">暂无礼单</p>';
      S.orders.forEach(function (o) {
        var r = recipe(o.r), can = S.shelf.filter(function (it) { return it.r === o.r && (o.q === 'normal' || it.q === 'gold'); }).length;
        var sel = S.active && S.active.id === o.id;
        h += '<div class="card' + (sel ? ' sel' : '') + (o.boss ? ' boss' : '') + '">' +
          '<div class="ct"><b>' + (o.boss ? '👑 ' : (o.rush ? '⚡ ' : '')) + r.i + ' ' + r.n + ' ×' + o.qty + '</b><span class="mu">' + o.name + '</span></div>' +
          '<div class="mu">要求：' + (o.q === 'gold' ? '✨ 精品' : '普通以上') + ' · 赏 ¥' + o.pay + ' · 已备 ' + can + '/' + (o.qty - o.done) + '</div>' +
          '<div class="bar"><i style="width:' + Math.max(0, o.pat / o.maxPat * 100) + '%;background:' + (o.pat / o.maxPat < .3 ? '#f87171' : '#a3e635') + '"></i></div>' +
          '<div class="rowbtn"><button class="mini" data-act="sel" data-k="' + o.id + '">' + (sel ? '已选中' : '优先接单') + '</button>' +
          '<button class="mini go" data-act="del" data-k="' + o.id + '" ' + (can < o.qty - o.done ? 'disabled' : '') + '>交付 +¥' + o.pay + '</button>' +
          (o.boss ? '' : '<button class="mini dull" data-act="rej" data-k="' + o.id + '">婉拒</button>') + '</div></div>';
      });
      h += '<div class="sec-t">制作台 · 选配方开工</div><div class="grid2">';
      RECIPES.forEach(function (r) {
        var locked = S.day < r.day || (r.need && !S.research[r.need]);
        var ing = Object.keys(r.ing).map(function (k) { return mat(k).i + r.ing[k]; }).join(' ');
        h += '<button class="recipe" data-act="craft" data-k="' + r.k + '" ' + (locked ? 'disabled' : '') + '>' +
          '<b>' + r.i + ' ' + r.n + '</b><small>' + (locked ? '🔒 第' + r.day + '日 / 需研发' : ing + ' → ¥' + r.price) + '</small></button>';
      });
      h += '</div><div class="rowbtn"><button class="mini dull" data-act="clear">折价清货架（回收 35%）</button></div>';
    } else if (tab === 'buy') {
      h = '<div class="sec-t">今日集市 · ' + S.dayWeather.i + S.dayWeather.n + ' 行情</div>';
      MATS.forEach(function (m) {
        var p = priceOf(m.k), cheap = p < m.base * .9, dear = p > m.base * 1.15;
        h += '<div class="card"><div class="ct"><b>' + m.i + ' ' + m.n + '</b><span class="' + (cheap ? 'cheap' : (dear ? 'dear' : 'mu')) + '">¥' + p + (cheap ? ' ↓低价' : (dear ? ' ↑高价' : '')) + '</span></div>' +
          '<div class="mu">库存 ' + (S.inv[m.k] || 0) + '</div>' +
          '<div class="rowbtn"><button class="mini" data-act="buy" data-k="' + m.k + '" data-n="1">买1 (¥' + p + ')</button>' +
          '<button class="mini" data-act="buy" data-k="' + m.k + '" data-n="5">买5 (¥' + p * 5 + ')</button></div></div>';
      });
    } else if (tab === 'up') {
      h = '<div class="sec-t">设备升级</div>';
      UPGRADES.forEach(function (u) {
        var lv = S.up[u.k], maxed = lv >= u.max, c = maxed ? 0 : u.cost[lv];
        h += '<div class="card"><div class="ct"><b>' + u.i + ' ' + u.n + ' Lv.' + lv + '/' + u.max + '</b>' +
          '<button class="mini go" data-act="up" data-k="' + u.k + '" ' + (maxed || S.cash < c ? 'disabled' : '') + '>' + (maxed ? '已满级' : '¥' + c) + '</button></div><div class="mu">' + u.d + '</div></div>';
      });
      h += '<div class="sec-t">工艺研发</div>';
      RESEARCH.forEach(function (r) {
        var done = !!S.research[r.k], locked = S.day < r.day;
        h += '<div class="card"><div class="ct"><b>' + r.i + ' ' + r.n + '</b>' +
          '<button class="mini go" data-act="res" data-k="' + r.k + '" ' + (done || locked || S.cash < r.cost ? 'disabled' : '') + '>' + (done ? '✓已研发' : '¥' + r.cost) + '</button></div>' +
          '<div class="mu">' + r.d + (locked ? '（第 ' + r.day + ' 日开放）' : '') + '</div></div>';
      });
    } else if (tab === 'staff') {
      h = '<div class="sec-t">雇工与疲劳管理</div>';
      STAFF.forEach(function (st) {
        var hired = !!S.staff[st.k], fat = Math.round(S.fatigue[st.k] || 0);
        h += '<div class="card"><div class="ct"><b>' + st.i + ' ' + st.n + '</b>' +
          (hired ? '<button class="mini dull" data-act="rest" data-k="' + st.k + '">轮休 ¥12</button>' :
            '<button class="mini go" data-act="hire" data-k="' + st.k + '" ' + (S.cash < st.cost ? 'disabled' : '') + '>雇佣 ¥' + st.cost + '</button>') + '</div>' +
          '<div class="mu">' + st.d + ' · 日薪 ¥' + st.wage + (hired ? ' · 疲劳 ' + fat + '%' + (fat > 70 ? '（效率低）' : '') : '') + '</div>' +
          (hired ? '<div class="bar"><i style="width:' + fat + '%;background:' + (fat > 70 ? '#f87171' : '#f4c95d') + '"></i></div>' : '') + '</div>';
      });
    } else if (tab === 'ach') {
      h = '<div class="sec-t">成就图鉴 · ' + Object.keys(S.ach).length + '/' + ACHV.length + '</div><div id="achGrid" class="achgrid"></div>' +
        '<div class="sec-t">经营日志</div><div id="log" class="log"></div>';
    }
    box.innerHTML = h;
    if (tab === 'ach') renderAch();
    var logEl = $('log'); if (logEl) logEl.innerHTML = S.logs.map(function (l) { return '<div>' + l + '</div>'; }).join('');
  }
  function renderHUD() {
    $('extra').textContent = Math.max(0, Math.ceil(S.dayLeft)) + 's';
    var line = '第 ' + S.day + '/' + DAYS + ' 日 · ' + S.dayWeather.i + S.dayWeather.n + ' · 剩余 ' + Math.max(0, Math.ceil(S.dayLeft)) +
      's · 现金 ¥' + S.cash + ' · 口碑 ' + S.rep + '/' + repTarget(S.day) + ' · 营收 ¥' + S.dayRev;
    if (S.work) line += '　｜　工序 ' + (S.work.stage + 1) + '/3：' + ['裁纸', '折盒', '系带'][S.work.stage] + '，点击画面或按空格判定！';
    $('hudline').textContent = line;
    $('score').textContent = S.score;
    $('best').textContent = window.YG ? (YG.best(ID) || '--') : '--';
    var st = $('stageTag'); if (st) st.textContent = '第 ' + S.day + ' 日 · ' + S.dayWeather.i + S.dayWeather.n + (S.work ? ' · 制作中' : '');
  }
  function rr(x, y, w, h, r, fill, stroke) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); }
  }
  function draw() {
    var W = 900, H = 540;
    ctx.clearRect(0, 0, W, H);
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#2a1a24'); bg.addColorStop(1, '#160f16');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(244,201,93,.06)'; ctx.lineWidth = 1;
    for (var x = 0; x < W; x += 45) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (var y = 0; y < H; y += 45) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    [180, 450, 720].forEach(function (lx) {
      var g = ctx.createRadialGradient(lx, 70, 5, lx, 70, 140);
      g.addColorStop(0, 'rgba(244,201,93,.22)'); g.addColorStop(1, 'rgba(244,201,93,0)');
      ctx.fillStyle = g; ctx.fillRect(lx - 140, 0, 280, 220);
      ctx.fillStyle = '#f4c95d'; ctx.beginPath(); ctx.arc(lx, 26, 5, 0, 6.28); ctx.fill();
    });
    MATS.forEach(function (m, i) {
      var cx = 45 + i * 88;
      rr(cx, 58, 76, 72, 8, '#3d2830', '#7a4f5c');
      ctx.font = '24px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(m.i, cx + 38, 92);
      ctx.font = '12px sans-serif'; ctx.fillStyle = '#e2c9b0'; ctx.fillText(m.n + ' ' + (S.inv[m.k] || 0), cx + 38, 116);
    });
    rr(620, 58, 240, 175, 10, '#33212a', '#7a4f5c');
    ctx.font = 'bold 13px sans-serif'; ctx.fillStyle = '#f4c95d'; ctx.textAlign = 'left';
    ctx.fillText('陈列货架 ' + S.shelf.length + '/' + shelfCap(), 634, 80);
    for (var s = 0; s < shelfCap(); s++) {
      var sx = 632 + (s % 6) * 37, sy = 94 + Math.floor(s / 6) * 60;
      rr(sx, sy, 32, 48, 5, 'rgba(255,255,255,.04)', 'rgba(244,201,93,.2)');
      var it = S.shelf[s];
      if (it) {
        ctx.font = '20px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(recipe(it.r).i, sx + 16, sy + 29);
        ctx.fillStyle = it.q === 'gold' ? '#f4c95d' : (it.q === 'bad' ? '#f87171' : '#cbd5e1');
        ctx.fillRect(sx + 3, sy + 39, 26 * Math.max(0, it.fresh / it.life), 4);
      }
    }
    rr(130, 165, 440, 275, 14, '#4a3038', '#a8715a');
    ctx.font = 'bold 15px sans-serif'; ctx.fillStyle = '#f4c95d'; ctx.textAlign = 'center';
    ctx.fillText('锦盒坊 · 手工木案', 350, 190);
    if (S.work) {
      var w = S.work, z = goldZone(w.stage), names = ['① 裁纸 · 停在金区', '② 折盒 · 连击 ' + w.hits + '/' + w.need, '③ 系带 · 停在金区'];
      ctx.font = 'bold 18px sans-serif'; ctx.fillStyle = '#fff'; ctx.fillText(names[w.stage], 350, 225);
      var bx = 185, by = 270, bw = 330;
      rr(bx, by, bw, 30, 8, '#211620', '#7a4f5c');
      ctx.fillStyle = 'rgba(163,230,53,.28)'; ctx.fillRect(bx + bw * (.5 - z), by, bw * z * 2, 30);
      ctx.fillStyle = '#f4c95d'; ctx.fillRect(bx + bw * .5 - 1, by - 5, 2, 40);
      ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(bx + bw * w.pos, by + 15, 9, 0, 6.28); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
      ctx.font = '13px sans-serif'; ctx.fillStyle = '#cbd5e1';
      ctx.fillText('点击画面 / 按空格判定（命中金区 = 精品）', 350, 330);
      w.grade.forEach(function (g, i) {
        ctx.fillStyle = g === 'gold' ? '#f4c95d' : (g === 'bad' ? '#f87171' : '#94a3b8');
        ctx.beginPath(); ctx.arc(300 + i * 28, 370, 10, 0, 6.28); ctx.fill();
      });
      ctx.font = '32px sans-serif'; ctx.fillText(w.r.i, 350, 420);
    } else {
      ctx.font = '40px sans-serif'; ctx.fillText('🎀', 350, 290);
      ctx.font = '14px sans-serif'; ctx.fillStyle = '#cbd5e1';
      ctx.fillText('在右侧「礼单」选择配方开工', 350, 340);
      ctx.fillText('三道工序全金 → 精品 ×1.45 售价', 350, 365);
    }
    rr(40, 260, 80, 180, 8, '#2f1e26', '#7a4f5c');
    ctx.font = '12px sans-serif'; ctx.fillStyle = '#f4c95d'; ctx.textAlign = 'center';
    ctx.fillText('待办礼单', 80, 282);
    S.orders.slice(0, 5).forEach(function (o, i) {
      ctx.font = '16px sans-serif'; ctx.fillText(recipe(o.r).i + (o.rush ? '⚡' : ''), 80, 310 + i * 26);
      ctx.fillStyle = o.pat / o.maxPat < .3 ? '#f87171' : '#a3e635';
      ctx.fillRect(50, 320 + i * 26, 60 * Math.max(0, o.pat / o.maxPat), 3);
    });
    custs.forEach(function (c) {
      ctx.globalAlpha = Math.min(1, c.t / .6);
      ctx.font = '30px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(c.sad ? '😤' : '😊', c.x, c.y);
      ctx.font = '11px sans-serif'; ctx.fillStyle = '#e2c9b0'; ctx.fillText(c.who, c.x, c.y + 18);
      ctx.globalAlpha = 1;
    });
    floats.forEach(function (f) {
      ctx.globalAlpha = Math.max(0, Math.min(1, f.life));
      ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = f.c; ctx.fillText(f.t, f.x, f.y); ctx.globalAlpha = 1;
    });
    parts.forEach(function (p) {
      ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, p.s, p.s); ctx.globalAlpha = 1;
    });
  }
  function frame(now) {
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (S && S.phase === 'work') {
      for (var i = 0; i < (S.speed || 1); i++) tick(Math.min(.05, dt));
      uiT += dt;
      if (uiT > .18) { uiT = 0; renderHUD(); renderPanel(); }
      custs.forEach(function (c) { c.t -= dt; c.y -= 8 * dt; });
      custs = custs.filter(function (c) { return c.t > 0; });
      floats.forEach(function (f) { f.y -= 26 * dt; f.life -= dt * .8; });
      floats = floats.filter(function (f) { return f.life > 0; });
      parts.forEach(function (p) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 140 * dt; p.life -= dt; });
      parts = parts.filter(function (p) { return p.life > 0; });
    }
    if (S) draw();
    raf = requestAnimationFrame(frame);
  }
  function renderAll() { renderHUD(); renderPanel(); }

  function bind() {
    cv = $('cv'); ctx = cv.getContext('2d');
    $('ovAgain').onclick = function () { overlayAction(); };
    $('newBtn').onclick = function () { newRun(); };
    $('panelTabs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-tab]'); if (!b) return;
      tab = b.dataset.tab;
      Array.prototype.forEach.call(this.querySelectorAll('[data-tab]'), function (x) { x.classList.toggle('active', x === b); });
      renderPanel(); sfx('click');
    });
    $('panelBody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b || S.phase !== 'work') return;
      var a = b.dataset.act, k = b.dataset.k;
      if (a === 'buy') buy(k, Number(b.dataset.n));
      else if (a === 'craft') beginCraft(k);
      else if (a === 'sel') selectOrder(k);
      else if (a === 'del') deliver(k);
      else if (a === 'rej') rejectOrder(k);
      else if (a === 'clear') clearShelf();
      else if (a === 'up') doUpgrade(k);
      else if (a === 'res') doResearch(k);
      else if (a === 'hire') hire(k);
      else if (a === 'rest') restStaff(k);
    });
    $('speedBtn').onclick = function () { S.speed = S.speed === 1 ? 2 : 1; this.textContent = '⏩ ' + S.speed + '× 速度'; sfx('click'); };
    $('endBtn').onclick = function () { if (S.phase === 'work') daySettle(); };
    $('actBtn').onclick = function () { hitCraft(); };
    cv.addEventListener('click', function () { hitCraft(); });
    window.addEventListener('keydown', function (e) {
      if ((e.code === 'Space' || e.code === 'Enter') && S && S.phase === 'work' && S.work) { e.preventDefault(); hitCraft(); }
    });
    window.addEventListener('resize', function () {
      var w = cv.clientWidth || 900;
      cv.width = Math.round(w * 540 / 900); cv.height = Math.round(cv.width * 540 / 900);
    });
    resumeOrNew();
    last = performance.now(); raf = requestAnimationFrame(frame);
  }
  bind();
})();
