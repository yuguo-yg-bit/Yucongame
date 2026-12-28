/* 苍岩矿脉 · 深层宝石矿场：三向掘进 / 支护通风排水 / 矿车提升 / 行情出货 / 12 层晶王 */
(function () {
  'use strict';
  var ID = 'gem-mine-3d';
  var $ = function (id) { return document.getElementById(id); };
  var DAYS = 12, ACH_KEY = 'yuconfin_ach_' + ID, SAVE_KEY = 'yuconfin_run_' + ID;

  var GEMS = [
    { k: 'jade', n: '翡翠', i: '🟢', c: '#4ade80', base: 26, w: 1 },
    { k: 'agate', n: '玛瑙', i: '🟠', c: '#fb923c', base: 44, w: 1 },
    { k: 'crystal', n: '水晶', i: '🔮', c: '#7dd3fc', base: 72, w: 2 },
    { k: 'diamond', n: '金刚石', i: '💎', c: '#e879f9', base: 124, w: 2 }
  ];
  var SUPPLIES = [
    { k: 'support', n: '支护木', i: '🪵', base: 14 },
    { k: 'oil', n: '矿灯油', i: '🛢️', base: 10 },
    { k: 'charcoal', n: '木炭', i: '🪨', base: 9 },
    { k: 'food', n: '干粮', i: '🍞', base: 18 }
  ];
  var UPGRADE = [
    { k: 'pick', n: '镐具', i: '⛏️', d: '耐久上限 +25%/级，3 级起硬度 −1', max: 4, cost: [95, 180, 290, 430] },
    { k: 'lamp', n: '矿灯', i: '🏮', d: '照明圈扩大，灯油消耗 −15%/级', max: 4, cost: [80, 150, 240, 360] },
    { k: 'support', n: '支护架', i: '🪵', d: '支护效力 +，塌方风险 −12%/级', max: 3, cost: [85, 165, 260] },
    { k: 'cart', n: '绞车矿车', i: '🛒', d: '矿车载重 +3/级，提升更快', max: 4, cost: [90, 175, 275, 400] },
    { k: 'pump', n: '抽水通风', i: '💨', d: '通风/抽水效力 +30%/级', max: 3, cost: [110, 200, 310] },
    { k: 'ref', n: '选矿坊', i: '⚗️', d: '精炼成色 +，售价 +6%/级', max: 3, cost: [125, 230, 350] }
  ];
  var RESEARCH = [
    { k: 'probe', n: '探矿符', i: '🔍', d: '直接显示三条巷道精确矿脉', cost: 120, day: 2 },
    { k: 'blast', n: '可控爆破', i: '🧨', d: '所有巷道岩层硬度 −1', cost: 160, day: 4 },
    { k: 'mask', n: '防尘面罩', i: '😷', d: '瓦斯与塌方风险增长 −35%', cost: 140, day: 5 },
    { k: 'cut', n: '精密切割', i: '✂️', d: '高阶宝石产出率 +40%', cost: 210, day: 8 }
  ];
  var STAFF = [
    { k: 'miner', n: '石匠 · 老岩', i: '👷', d: '掘进体力消耗 −20%', wage: 24, cost: 110 },
    { k: 'engineer', n: '通风匠 · 阿风', i: '🔧', d: '通风/抽水 +50%，灾害增长 −25%', wage: 28, cost: 135 },
    { k: 'geologist', n: '探矿师 · 青姑', i: '🧭', d: '显露矿脉，出矿量 +20%', wage: 34, cost: 165 }
  ];
  var ACHV = [
    { k: 'first', n: '第一镐', d: '完成首次掘进' },
    { k: 'nosup', n: '零支护过关', d: '第 3 层起不使用支护木完成一层' },
    { k: 'water', n: '涌水不慌', d: '涌水 ≥70 时抽至 <20' },
    { k: 'gas', n: '瓦斯零爆', d: '无瓦斯爆炸完成第 7 层起的一层' },
    { k: 'full', n: '满车提升', d: '矿车满载时提升一次' },
    { k: 'diamond', n: '金刚石之夜', d: '卖出一颗金刚石' },
    { k: 'streak', n: '连镐如飞', d: '连续 5 镐无事故' },
    { k: 'rich', n: '日进斗金', d: '单日矿石销售额 ≥400' },
    { k: 'team', n: '三人成队', d: '雇齐三名矿工' },
    { k: 'boss', n: '苍岩矿王', d: '完成第 12 层龙脉晶窟撤离' }
  ];
  var SHAFT_X = [190, 450, 710];
  var GEOL = ['表土', '碎石', '砂岩', '渗水层', '松散页岩', '油页岩', '瓦斯煤层', '含气砂岩', '花岗岩脉', '石英岩', '龙脉前哨', '龙脉晶窟'];
  var RISKS = [
    { k: 'none', n: '稳定', i: '✅', c: '#86efac' },
    { k: 'water', n: '涌水', i: '💧', c: '#7dd3fc' },
    { k: 'loose', n: '松散', i: '🪨', c: '#fbbf24' },
    { k: 'gas', n: '瓦斯', i: '💨', c: '#a3e635' }
  ];

  var S = null, raf = 0, last = 0, tab = 'dig', toastT = 0, uiT = 0;
  var cv, ctx, parts = [], floats = [], quake = 0;

  function sfx(k) {
    try {
      if (k === 'good') YG.good();
      else if (k === 'bad') YG.bad();
      else if (k === 'coin') { YG.tone(880, .08, 'sine', .06); setTimeout(function () { YG.tone(1175, .14, 'sine', .05); }, 65); }
      else if (k === 'bell') { YG.tone(523, .18, 'triangle', .07); setTimeout(function () { YG.tone(784, .28, 'triangle', .06); }, 110); }
      else if (k === 'dig') { YG.tone(120, .07, 'square', .04); setTimeout(function () { YG.tone(90, .09, 'square', .03); }, 50); }
      else YG.click();
    } catch (e) {}
  }
  function toast(t) {
    var el = $('toast'); if (!el) return;
    el.textContent = t; el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('show'); }, 1900);
  }
  function log(t) { S.logs.unshift(t); if (S.logs.length > 26) S.logs.pop(); }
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
  }
  function loadAch() { try { return JSON.parse(localStorage.getItem(ACH_KEY) || '{}'); } catch (e) { return {}; } }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function gem(k) { return GEMS.filter(function (x) { return x.k === k; })[0]; }
  function sup(k) { return SUPPLIES.filter(function (x) { return x.k === k; })[0]; }
  function upg(k) { return UPGRADE.filter(function (x) { return x.k === k; })[0]; }
  function rs(k) { return RESEARCH.filter(function (x) { return x.k === k; })[0]; }
  function stf(k) { return STAFF.filter(function (x) { return x.k === k; })[0]; }
  function cartWeight() { return S.cart.reduce(function (a, k) { return a + gem(k).w; }, 0); }
  function cartCap() { return 6 + S.up.cart * 3; }
  function priceOf(k) { return Math.max(2, Math.round(gem(k).base * S.prices[k] * (1 + S.up.ref * .06))); }
  function supPrice(k) { return Math.max(3, Math.round(sup(k).base * S.supPrices[k])); }
  function wages() { return STAFF.reduce(function (a, x) { return a + (S.staff[x.k] ? x.wage : 0); }, 0); }
  function hardOf(t) { return clamp(t.hard - (S.up.pick >= 3 ? 1 : 0) - (S.research.blast ? 1 : 0), 1, 7); }
  function lightRadius() { return (105 + S.up.lamp * 30) * (S.oil < 20 ? .5 : 1); }
  function riskMul() { return (S.research.mask ? .65 : 1) * (S.staff.engineer ? .75 : 1) * (1 - S.up.support * .10); }
  function goalRev(d) { return 60 + d * 38; }

  function freshState(ach) {
    return {
      layer: 1, phase: 'intro', cash: 320, rep: 20, score: 0, speed: 1,
      dayLeft: 65, stamina: 100, dur: 100, oil: 100, gas: 0, water: 0, risk: 0,
      sel: 1, tunnels: [], cart: [],
      inv: { jade: 0, agate: 0, crystal: 0, diamond: 0 },
      prices: { jade: 1, agate: 1, crystal: 1, diamond: 1 },
      invSup: { support: 4, oil: 3, charcoal: 3, food: 2 },
      supPrices: { support: 1, oil: 1, charcoal: 1, food: 1 },
      up: { pick: 0, lamp: 0, support: 0, cart: 0, pump: 0, ref: 0 },
      research: {}, staff: { miner: 0, engineer: 0, geologist: 0 },
      ach: ach || {}, logs: [], busy: null, dayRev: 0, dayDigs: 0,
      acc: 0, gasBoom: 0, supUsed: 0, digStreak: 0, maxStreak: 0,
      stars: 0, bossQuake: 8, lastStar: 0, accidentTotal: 0
    };
  }
  function saveRun() {
    try {
      var d = { layer: S.layer, cash: S.cash, rep: S.rep, score: S.score, inv: S.inv,
        invSup: S.invSup, up: S.up, research: S.research, staff: S.staff, stars: S.stars,
        accidentTotal: S.accidentTotal };
      localStorage.setItem(SAVE_KEY, JSON.stringify(d));
    } catch (e) {}
  }
  function loadRun() {
    try { return JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch (e) { return null; }
  }
  function makeTunnels(d) {
    var tags = ['none'];
    if (d >= 3) tags.push('water');
    if (d >= 5) tags.push('loose');
    if (d >= 7) tags.push('gas');
    var out = [];
    for (var i = 0; i < 3; i++) {
      var hard = clamp(Math.round(1 + d * .55 + rand(-.6, .8)), 1, 7);
      var roll = Math.random();
      var top = d >= 10 ? 3 : d >= 7 ? 2 : d >= 4 ? 1 : 0;
      var tier = clamp(Math.floor(top * (roll * .7 + .45)), 0, 3);
      if (i === 1 && d <= 2) tier = 0;
      out.push({
        k: ['左巷', '中巷', '右巷'][i], hard: hard, ore: GEMS[tier].k,
        risk: d === 12 ? pick(['loose', 'gas', 'water'])[0] : (d <= 2 ? 'none' : pick(tags)),
        digs: 0, support: 0
      });
    }
    return out;
  }
  function rollPrices() {
    GEMS.forEach(function (g) { S.prices[g.k] = +(rand(.7, 1.5)).toFixed(2); });
    SUPPLIES.forEach(function (m) { S.supPrices[m.k] = +(rand(.85, 1.25)).toFixed(2); });
  }
  function startLayer(d) {
    S.layer = d;
    S.phase = 'play';
    S.dayLeft = 65;
    S.stamina = 100 + S.staff.miner * 10;
    S.dur = 100 + S.up.pick * 25;
    S.oil = 100;
    S.gas = 0; S.water = d >= 4 ? 12 : 0; S.risk = 0;
    S.cart = []; S.sel = 1;
    S.tunnels = makeTunnels(d);
    S.busy = null;
    S.dayRev = 0; S.dayDigs = 0; S.supUsed = 0; S.gasBoom = 0;
    S.bossQuake = 8;
    rollPrices();
    hideOverlay();
    log('⛏ 进入第 ' + d + ' 层 · ' + GEOL[d - 1] + '，三条巷道已勘探。');
    toast('第 ' + d + ' 层 · ' + GEOL[d - 1]);
    renderAll();
  }
  function startGame(reuse) {
    var oldAch = S ? S.ach : loadAch();
    S = freshState(oldAch);
    if (reuse) {
      var r = loadRun();
      if (r && r.layer >= 1 && r.layer <= DAYS) {
        S.layer = Math.max(1, r.layer); S.cash = r.cash; S.rep = r.rep;
        S.score = r.score || 0; S.inv = r.inv || S.inv; S.invSup = r.invSup || S.invSup;
        S.up = r.up || S.up; S.research = r.research || {}; S.staff = r.staff || S.staff;
        S.stars = r.stars || 0; S.accidentTotal = r.accidentTotal || 0;
      }
    }
    addScore(0);
    startLayer(S.layer);
  }
  function hideOverlay() { var o = $('overlay'); if (o) o.classList.add('hidden'); }
  function showOverlay(title, text, btn) {
    var o = $('overlay'); if (!o) return;
    $('ovTitle').textContent = title;
    $('ovText').textContent = text;
    $('ovAgain').textContent = btn;
    o.classList.remove('hidden');
  }
  function overlayAction() {
    if (!S || S.phase === 'intro') { startGame(true); return; }
    if (S.phase === 'settle') { startLayer(Math.min(DAYS, S.layer + 1)); return; }
    if (S.phase === 'lose') { S.cash = Math.max(60, Math.round(S.cash * .9)); startLayer(S.layer); return; }
    startGame(false);
  }
  function busyFor(t, label, fn) {
    if (S.busy) { toast('正在' + S.busy.label + '…'); return; }
    S.busy = { t: t, label: label, fn: fn };
    sfx('click');
    renderAll();
  }
  function burst(x, y, col, n) {
    for (var i = 0; i < (n || 10); i++) {
      parts.push({ x: x, y: y, vx: rand(-90, 90), vy: rand(-140, -20), life: rand(.35, .8), c: col, r: rand(2, 5) });
    }
  }
  function floatTxt(x, y, t, c) { floats.push({ x: x, y: y, t: t, c: c || '#fde68a', life: 1.25 }); }

  function dig() {
    if (S.phase !== 'play') return;
    if (S.busy) { toast('正在' + S.busy.label + '…'); return; }
    var t = S.tunnels[S.sel];
    var h = hardOf(t);
    var stCost = Math.round((7 + h * 1.4 + (S.water >= 60 ? 5 : 0)) * (S.staff.miner ? .8 : 1));
    var dCost = 3 + h * 1.9;
    var oCost = Math.max(1, Math.round(2 * (1 - S.up.lamp * .15)));
    if (S.stamina < stCost) { toast('体力不足，吃干粮或回井口休整'); sfx('bad'); return; }
    if (S.dur < dCost) { toast('镐耐久见底，换一柄新镐'); sfx('bad'); return; }
    if (S.oil < oCost) { toast('灯油将尽，快去采购'); sfx('bad'); return; }
    if (cartWeight() + 1 > cartCap()) { toast('矿车已满，先绞车提升'); sfx('bad'); return; }
    if (S.gas >= 100) { explode(); return; }
    S.stamina -= stCost; S.dur -= dCost; S.oil -= oCost;
    S.dayDigs++; t.digs++;
    var dark = S.oil < 20 && !S.staff.geologist;
    var rich = dark ? 0 : (S.research.cut && t.ore !== 'jade' ? 1.4 : 1) * (S.staff.geologist ? 1.2 : 1);
    var n = Math.random() < .35 * rich ? 2 : 1;
    if (dark) n = 1;
    var got = dark ? 'jade' : t.ore;
    if (!dark && Math.random() < .12 + S.layer * .012 && t.ore !== 'diamond') {
      var gi = GEMS.map(function (g) { return g.k; }).indexOf(t.ore);
      got = GEMS[clamp(gi + 1, 0, 3)].k;
    }
    for (var i = 0; i < n && cartWeight() + gem(got).w <= cartCap(); i++) S.cart.push(got);
    if (t.risk === 'loose') S.risk = clamp(S.risk + (22 + h * 3) * riskMul() * (t.support ? .35 : 1), 0, 120);
    if (t.risk === 'gas') S.gas = clamp(S.gas + (16 + h * 3.2) * riskMul(), 0, 120);
    if (t.risk === 'water') S.water = clamp(S.water + (15 + h * 2.4) * riskMul(), 0, 120);
    if (S.layer === 12) { S.gas = clamp(S.gas + 8, 0, 120); S.risk = clamp(S.risk + 10, 0, 120); }
    S.digStreak++;
    S.maxStreak = Math.max(S.maxStreak, S.digStreak);
    if (S.maxStreak >= 5) ach('streak');
    sfx('dig');
    var x = SHAFT_X[S.sel], y = 125 + Math.min(10, t.digs) * 34;
    burst(x, y, gem(got).c, 9);
    floatTxt(x, y - 18, '+' + gem(got).i + gem(got).n + (dark ? '(暗矿)' : ''), gem(got).c);
    if (S.dayDigs === 1) ach('first');
    if (S.risk >= 100) collapse();
    else if (S.gas >= 100) explode();
    else if (S.water >= 100) { S.water = 80; log('💧 巷道涌水严重，掘进效率骤降！'); }
    renderAll();
  }
  function collapse() {
    S.risk = 35; S.stamina = Math.max(0, S.stamina - 15);
    S.accidentTotal++;
    var lost = Math.floor(S.cart.length / 2);
    S.cart.splice(0, lost);
    S.digStreak = 0;
    sfx('bad'); quake = .8;
    log('⚠️ 塌方！损失 ' + lost + ' 车矿石，体力 −15。');
    toast('⚠️ 塌方！损失 ' + lost + ' 车矿石');
    floatTxt(SHAFT_X[S.sel], 210, '⚠️ 塌方', '#fca5a5');
  }
  function explode() {
    S.gas = 28; S.rep = Math.max(0, S.rep - 8); S.gasBoom++; S.accidentTotal++;
    var lost = Math.floor(S.cart.length * .4);
    S.cart.splice(0, lost);
    S.digStreak = 0;
    sfx('bad'); quake = 1.1;
    log('🔥 瓦斯爆炸！矿车损失 ' + lost + ' 矿，声望 −8。');
    toast('🔥 瓦斯爆炸！快通风');
    floatTxt(SHAFT_X[S.sel], 200, '🔥 瓦斯爆燃', '#fb923c');
  }
  function support() {
    if (S.phase !== 'play' || S.busy) return;
    if (S.invSup.support < 1) { toast('支护木不足，先采购'); sfx('bad'); return; }
    if (S.risk < 8) { toast('当前暂无塌方风险'); return; }
    S.invSup.support--; S.supUsed++;
    S.risk = clamp(S.risk - (52 + S.up.support * 18), 0, 120);
    S.tunnels[S.sel].support++;
    sfx('good');
    floatTxt(SHAFT_X[S.sel], 190, '🪵 支护完成', '#86efac');
    log('🪵 打下支护木，塌方风险降至 ' + Math.round(S.risk) + '%。');
    renderAll();
  }
  function vent() {
    if (S.phase !== 'play' || S.busy) return;
    if (S.oil < 4) { toast('灯油不足，无法开动通风'); sfx('bad'); return; }
    var eff = (40 + S.up.pump * 22) * (S.staff.engineer ? 1.5 : 1);
    busyFor(1.6, '通风检测', function () {
      S.gas = clamp(S.gas - eff, 0, 120);
      S.oil -= 4;
      sfx('good');
      floatTxt(SHAFT_X[S.sel], 185, '💨 瓦斯 ' + Math.round(S.gas) + '%', '#a3e635');
      log('💨 通风换气，瓦斯降至 ' + Math.round(S.gas) + '%。');
      renderAll();
    });
  }
  function pump() {
    if (S.phase !== 'play' || S.busy) return;
    var before = S.water;
    var eff = (44 + S.up.pump * 24) * (S.staff.engineer ? 1.5 : 1);
    busyFor(1.8, '抽水', function () {
      S.water = clamp(S.water - eff, 0, 120);
      sfx('good');
      floatTxt(SHAFT_X[S.sel], 185, '💧 积水 ' + Math.round(S.water) + '%', '#7dd3fc');
      if (before >= 70 && S.water < 20) ach('water');
      log('💧 抽水机排水，积水降至 ' + Math.round(S.water) + '%。');
      renderAll();
    });
  }
  function hoistNow() {
    if (!S.cart.length) return;
    var full = cartWeight() >= cartCap();
    var n = S.cart.length, wt = 0;
    S.cart.forEach(function (k) {
      S.inv[k]++;
      wt += gem(k).w;
      addScore(priceOf(k) * 1.4);
      if (k === 'diamond') ach('diamond');
    });
    S.cart = [];
    S.dayRev += Math.round(n * 24);
    sfx('coin');
    floatTxt(450, 95, '🛒 提升 ' + n + ' 矿', '#fde68a');
    log('🛒 绞车提升 ' + n + ' 枚矿石上地面（载重 ' + wt + '）。');
    if (full) ach('full');
    renderAll();
  }
  function hoist() {
    if (S.phase !== 'play' || S.busy) return;
    if (!S.cart.length) { toast('矿车是空的'); return; }
    busyFor(Math.max(1.4, 4.2 - S.up.cart * .45), '绞车提升', hoistNow);
  }
  function eatFood() {
    if (S.phase !== 'play' || S.busy) return;
    if (S.invSup.food < 1) { toast('干粮不足'); sfx('bad'); return; }
    S.invSup.food--; S.stamina = clamp(S.stamina + 45, 0, 100 + S.staff.miner * 10);
    sfx('good'); toast('🍞 体力恢复至 ' + Math.round(S.stamina)); renderAll();
  }
  function rest() {
    if (S.phase !== 'play' || S.busy) return;
    busyFor(3.2, '井口休整', function () {
      S.stamina = clamp(S.stamina + 38, 0, 100 + S.staff.miner * 10);
      S.gas = clamp(S.gas - 12, 0, 120);
      sfx('good'); toast('😌 井口休整完毕，体力回升'); renderAll();
    });
  }
  function swapPick() {
    if (S.phase !== 'play' || S.busy) return;
    var cost = 45 + S.up.pick * 35;
    if (S.cash < cost) { toast('银两不足，换镐需 ¥' + cost); sfx('bad'); return; }
    S.cash -= cost; S.dur = 100 + S.up.pick * 25;
    sfx('good'); toast('⛏ 换上新镐（−¥' + cost + '）'); log('⛏ 更换镐具，花费 ¥' + cost + '。'); renderAll();
  }
  function sell(k) {
    if (S.phase === 'intro') return;
    if (!S.inv[k]) { toast('暂无' + gem(k).n + '可卖'); return; }
    var n = S.inv[k], v = priceOf(k) * n;
    S.inv[k] = 0; S.cash += v; S.dayRev += v; S.rep = clamp(S.rep + Math.ceil(n / 3), 0, 100);
    addScore(v * 1.2);
    sfx('coin');
    floatTxt(760, 80, '+¥' + v, '#86efac');
    log('💰 售出 ' + n + ' 枚' + gem(k).n + '，得 ¥' + v + '（行情 ×' + S.prices[k] + '）。');
    if (k === 'diamond') ach('diamond');
    if (S.dayRev >= 400) ach('rich');
    renderAll();
  }
  function sellAll() {
    var total = 0;
    GEMS.forEach(function (g) {
      if (S.inv[g.k]) { total += priceOf(g.k) * S.inv[g.k]; S.inv[g.k] = 0; if (g.k === 'diamond') ach('diamond'); }
    });
    if (!total) { toast('地面货仓空空如也'); return; }
    S.cash += total; S.dayRev += total; S.rep = clamp(S.rep + 3, 0, 100);
    addScore(total * 1.2); sfx('coin');
    toast('💰 全部出货，入账 ¥' + total);
    log('💰 一日全部出货，进账 ¥' + total + '。');
    if (S.dayRev >= 400) ach('rich');
    renderAll();
  }
  function refine(k) {
    if (S.inv[k] < 2) { toast('需 2 枚' + gem(k).n + '才能精炼'); sfx('bad'); return; }
    var need = S.up.ref >= 2 ? 0 : 1;
    if (S.invSup.charcoal < need) { toast('木炭不足'); sfx('bad'); return; }
    var gi = GEMS.map(function (g) { return g.k; }).indexOf(k);
    if (gi >= 3) { toast('金刚石已是极品'); return; }
    busyFor(1.5, '选矿精炼', function () {
      S.inv[k] -= 2; S.invSup.charcoal -= need;
      var to = GEMS[gi + 1].k;
      S.inv[to]++;
      addScore(35 + gi * 25);
      sfx('good');
      toast('⚗️ 精炼出 ' + gem(to).i + gem(to).n);
      log('⚗️ 以 2 枚' + gem(k).n + '精炼出 1 枚' + gem(to).n + '。');
      renderAll();
    });
  }
  function buySup(k) {
    var c = supPrice(k);
    if (S.cash < c) { toast('银两不足'); sfx('bad'); return; }
    S.cash -= c; S.invSup[k]++;
    sfx('click'); renderAll();
  }
  function buyUp(k) {
    var u = upg(k), lv = S.up[k];
    if (lv >= u.max) { toast('已达最高等级'); return; }
    var c = u.cost[lv];
    if (S.cash < c) { toast('银两不足，需 ¥' + c); sfx('bad'); return; }
    S.cash -= c; S.up[k]++;
    if (k === 'pick') S.dur = 100 + S.up.pick * 25;
    sfx('bell');
    toast('🔧 ' + u.n + ' 升至 ' + S.up[k] + ' 级');
    log('🔧 升级「' + u.n + '」至 Lv.' + S.up[k] + '，花费 ¥' + c + '。');
    renderAll();
  }
  function buyRes(k) {
    var r = rs(k);
    if (S.research[k]) { toast('已研发'); return; }
    if (S.layer < r.day) { toast('第 ' + r.day + ' 层才可研发'); sfx('bad'); return; }
    if (S.cash < r.cost) { toast('银两不足，需 ¥' + r.cost); sfx('bad'); return; }
    S.cash -= r.cost; S.research[k] = 1;
    sfx('bell'); toast('📜 研发完成：' + r.n);
    log('📜 研发「' + r.n + '」：' + r.d + '。');
    renderAll();
  }
  function hire(k) {
    var s = stf(k);
    if (S.staff[k]) { toast('已雇佣'); return; }
    if (S.cash < s.cost) { toast('银两不足，需 ¥' + s.cost); sfx('bad'); return; }
    S.cash -= s.cost; S.staff[k] = 1;
    if (k === 'miner') S.stamina = clamp(S.stamina + 10, 0, 110);
    sfx('bell'); toast('👷 ' + s.n + ' 加入矿队');
    log('👷 雇佣 ' + s.n + '（日薪 ¥' + s.wage + '）。');
    if (STAFF.every(function (x) { return S.staff[x.k]; })) ach('team');
    renderAll();
  }
  function endDay() {
    if (S.phase !== 'play') return;
    S.busy = null;
    if (S.cart.length) {
      var lost = Math.ceil(S.cart.length * .15);
      S.cart.splice(0, lost);
      hoistNow();
      log('⏱ 收工匆忙提升，遗落 ' + lost + ' 矿。');
    }
    var cost = wages() + 20 + S.layer * 4;
    S.cash -= cost;
    var target = goalRev(S.layer);
    var stars = S.dayRev >= target * 1.35 && S.accidentTotal === 0 ? 3 : (S.dayRev >= target ? 2 : 1);
    S.lastStar = stars; S.stars += stars;
    S.rep = clamp(S.rep + (stars === 3 ? 5 : stars === 2 ? 2 : -2), 0, 100);
    addScore(stars * 60 + S.dayRev * .3);
    S.phase = 'settle';
    saveRun();
    sfx('bell');
    log('📅 第 ' + S.layer + ' 层结算：营收 ¥' + S.dayRev + ' / 目标 ¥' + target + '，开销 ¥' + cost + '，' + stars + '★。');
    if (S.layer >= 3 && S.supUsed === 0) ach('nosup');
    if (S.layer >= 7 && S.gasBoom === 0) ach('gas');
    if (S.cash < -80 || S.accidentTotal >= 3) {
      S.phase = 'lose';
      showOverlay('矿口暂闭', '现金跌破 −¥80 或事故累计 3 次，矿场被迫停工。可保留全部设备重整本层再战。', '重整旗鼓（重做本层）');
    } else {
      showOverlay('📅 第 ' + S.layer + ' 层结算 · ' + '★'.repeat(stars),
        '营收 ¥' + S.dayRev + '（目标 ¥' + target + '），开销 ¥' + cost + '，结余 ¥' + S.cash +
        '。下一层「' + GEOL[S.layer] + '」岩层更硬、灾害更烈，先去升级装备与补给吧。',
        '深入第 ' + (S.layer + 1) + ' 层');
    }
    renderAll();
  }
  function bossCheck() {
    return ['agate', 'crystal', 'diamond'].every(function (k) { return S.inv[k] > 0; }) && S.cart.length === 0;
  }

  function renderHud() {
    if (!S) return;
    $('score').textContent = S.score;
    $('best').textContent = window.YG ? (YG.best(ID) || '--') : S.score;
    $('extra').textContent = Math.max(0, Math.ceil(S.dayLeft)) + 's';
    $('stageTag').textContent = '第 ' + S.layer + '/' + DAYS + ' 层';
    $('speedBtn').textContent = S.speed === 1 ? '⏩ 1× 速度' : '⏩ 2× 速度';
    var t = S.tunnels[S.sel];
    $('hudline').textContent = '第 ' + S.layer + ' 层 · ' + GEOL[S.layer - 1] +
      ' · 剩余 ' + Math.ceil(S.dayLeft) + 's · ¥' + S.cash + ' · 体力 ' + Math.round(S.stamina) +
      ' · 镐 ' + Math.round(S.dur) + ' · 油 ' + Math.round(S.oil) + '%' +
      (S.busy ? ' · ⏳' + S.busy.label : '');
    $('actBtn').textContent = S.busy ? '⏳ ' + S.busy.label + '…' : '⛏ 掘进「' + (t ? t.k : '') + '」';
  }
  function renderPanel() {
    if (!S) return;
    var body = $('panelBody');
    if (!body) return;
    var h = '';
    if (tab === 'dig') {
      h += '<div class="sec-t">三条巷道（点击选中，再点掘进）</div>';
      S.tunnels.forEach(function (t, i) {
        var rk = RISKS.filter(function (x) { return x.k === t.risk; })[0];
        var known = S.research.probe || S.staff.geologist || S.oil >= 20;
        h += '<div class="card ' + (S.sel === i ? 'sel' : '') + '" data-sel="' + i + '" style="cursor:pointer">' +
          '<div class="ct"><b>' + (i + 1) + '. ' + t.k + ' · ' + GEOL[S.layer - 1] + '</b>' +
          '<span>' + (known ? gem(t.ore).i + gem(t.ore).n : '❓暗脉') + ' · 硬度 ' + hardOf(t) + '</span></div>' +
          '<div class="ct"><span class="mu">风险：' + rk.i + ' ' + rk.n + ' · 已掘 ' + t.digs + ' 镐' + (t.support ? ' · 🪵已支护' : '') + '</span>' +
          '<span class="cheap">' + (known ? '估价 ¥' + priceOf(t.ore) : '灯油不足') + '</span></div></div>';
      });
      h += '<div class="sec-t">井下安全 · 体力 · 矿车</div>';
      h += '<div class="bar"><i style="width:' + clamp(S.stamina, 0, 100) + '%;background:#4ade80"></i></div>' +
        '<div class="ct mu"><span>体力 ' + Math.round(S.stamina) + '</span><span>镐耐久 ' + Math.round(S.dur) + '</span><span>灯油 ' + Math.round(S.oil) + '%</span></div>';
      h += '<div class="bar"><i style="width:' + clamp(S.risk, 0, 100) + '%;background:#fbbf24"></i></div>' +
        '<div class="ct mu"><span>塌方 ' + Math.round(S.risk) + '%</span><span>瓦斯 ' + Math.round(S.gas) + '%</span><span>积水 ' + Math.round(S.water) + '%</span></div>' +
        '<div class="ct mu"><b>矿车：' + cartWeight() + ' / ' + cartCap() + ' 载重</b><span>' + S.cart.map(function (k) { return gem(k).i; }).join('') + '</span></div>';
      h += '<div class="rowbtn">' +
        '<button class="mini go" data-act="dig">⛏ 掘进</button>' +
        '<button class="mini" data-act="support">🪵 支护 (' + S.invSup.support + ')</button>' +
        '<button class="mini" data-act="vent">💨 通风</button>' +
        '<button class="mini" data-act="pump">💧 抽水</button>' +
        '<button class="mini" data-act="hoist">🛒 提升矿车</button>' +
        '<button class="mini" data-act="food">🍞 干粮 (' + S.invSup.food + ')</button>' +
        '<button class="mini" data-act="rest">😌 休整</button>' +
        '<button class="mini" data-act="swap">🔨 换镐</button>' +
        '<button class="mini dull" data-act="end">📅 收工结算</button></div>';
    } else if (tab === 'market') {
      h += '<div class="sec-t">地面宝石行情（每日 0.7~1.5× 波动）</div>';
      GEMS.forEach(function (g) {
        h += '<div class="card"><div class="ct"><b>' + g.i + ' ' + g.n + '</b><span class="' +
          (S.prices[g.k] >= 1.15 ? 'cheap' : S.prices[g.k] <= .85 ? 'dear' : 'mu') + '">×' + S.prices[g.k] +
          ' → ¥' + priceOf(g.k) + '</span></div>' +
          '<div class="ct mu"><span>库存 ' + S.inv[g.k] + ' 枚</span><div class="rowbtn">' +
          '<button class="mini go" data-act="sell" data-k="' + g.k + '"' + (S.inv[g.k] ? '' : ' disabled') + '>售出</button>' +
          (g.k !== 'diamond' ? '<button class="mini" data-act="ref" data-k="' + g.k + '"' + (S.inv[g.k] >= 2 ? '' : ' disabled') + '>⚗️ 2 合 1 精炼</button>' : '') +
          '</div></div></div>';
      });
      h += '<div class="rowbtn"><button class="mini go" data-act="sellall">💰 全部出货</button></div>';
      h += '<p class="mu">精炼需 ' + (S.up.ref >= 2 ? '0' : '1') + ' 木炭，把低阶原矿合成更高阶宝石；囤货待高价日再卖，收益可能翻倍。</p>';
    } else if (tab === 'buy') {
      h += '<div class="sec-t">矿口补给（当日价）</div>';
      SUPPLIES.forEach(function (m) {
        h += '<div class="card"><div class="ct"><b>' + m.i + ' ' + m.n + '</b><span>库存 ' + S.invSup[m.k] +
          '</span><button class="mini go" data-act="buysup" data-k="' + m.k + '">买 ¥' + supPrice(m.k) + '</button></div></div>';
      });
    } else if (tab === 'up') {
      h += '<div class="sec-t">设备升级（保留至通关）</div>';
      UPGRADE.forEach(function (u) {
        var lv = S.up[u.k], maxed = lv >= u.max, c = maxed ? 0 : u.cost[lv];
        h += '<div class="card"><div class="ct"><b>' + u.i + ' ' + u.n + ' Lv.' + lv + '/' + u.max + '</b>' +
          '<button class="mini go" data-act="buyup" data-k="' + u.k + '"' + (maxed ? ' disabled' : '') + '>' + (maxed ? '已满级' : '¥' + c) + '</button></div>' +
          '<div class="mu">' + u.d + '</div></div>';
      });
      h += '<div class="sec-t">工艺研发</div>';
      RESEARCH.forEach(function (r) {
        var got = !!S.research[r.k];
        h += '<div class="card"><div class="ct"><b>' + r.i + ' ' + r.n + '</b>' +
          '<button class="mini go" data-act="buyres" data-k="' + r.k + '"' + (got || S.layer < r.day ? ' disabled' : '') + '>' +
          (got ? '已研发' : S.layer < r.day ? '第' + r.day + '层解锁' : '¥' + r.cost) + '</button></div>' +
          '<div class="mu">' + r.d + '</div></div>';
      });
    } else if (tab === 'staff') {
      h += '<div class="sec-t">矿工班组（日薪按日结算）</div>';
      STAFF.forEach(function (s) {
        var got = !!S.staff[s.k];
        h += '<div class="card"><div class="ct"><b>' + s.i + ' ' + s.n + '</b>' +
          '<button class="mini go" data-act="hire" data-k="' + s.k + '"' + (got ? ' disabled' : '') + '>' +
          (got ? '已在队' : '雇佣 ¥' + s.cost) + '</button></div>' +
          '<div class="mu">' + s.d + ' · 日薪 ¥' + s.wage + '</div></div>';
      });
      h += '<p class="mu">当前日薪合计 ¥' + wages() + ' + 维护 ¥' + (20 + S.layer * 4) + '，每日结算自动扣除。</p>';
    } else if (tab === 'ach') {
      h += '<div class="sec-t">成就图鉴 · ' + Object.keys(S.ach).filter(function (k) { return S.ach[k]; }).length + ' / ' + ACHV.length + '</div><div class="achgrid">';
      ACHV.forEach(function (a) {
        h += '<div class="ach ' + (S.ach[a.k] ? 'got' : '') + '"><b>' + (S.ach[a.k] ? '🏅' : '🔒') + '</b><span>' + a.n + '</span><small>' + a.d + '</small></div>';
      });
      h += '</div><p class="mu">累计星级：' + S.stars + '★ · 事故：' + S.accidentTotal + ' 次 · 最长无事故连镐：' + S.maxStreak + '</p>';
    }
    body.innerHTML = h;
    $('log').innerHTML = S.logs.slice(0, 14).map(function (x) { return '<div>' + x + '</div>'; }).join('');
  }
  function renderAll() { renderHud(); renderPanel(); }

  function tick(dt) {
    if (!S || S.phase !== 'play') return;
    S.dayLeft -= dt * S.speed;
    if (S.busy) {
      S.busy.t -= dt * S.speed;
      if (S.busy.t <= 0) { var fn = S.busy.fn; S.busy = null; fn(); }
    }
    if (S.layer === 12) {
      S.bossQuake -= dt * S.speed;
      if (S.bossQuake <= 0) {
        S.bossQuake = 8.5;
        S.risk = clamp(S.risk + 24, 0, 120);
        S.gas = clamp(S.gas + 10, 0, 120);
        quake = .7;
        sfx('bad');
        log('🐉 晶王震塌！塌方风险 +24%，瓦斯 +10%。');
        toast('🐉 晶王震塌！');
        if (S.risk >= 100) collapse();
        else if (S.gas >= 100) explode();
      }
      if (bossCheck()) {
        S.phase = 'win';
        addScore(1200);
        ach('boss');
        saveRun();
        sfx('bell');
        showOverlay('🏆 苍岩矿王 · 龙脉晶窟',
          '三种高阶宝石全部运抵地面并安全撤离！总分 ' + S.score + '，累计 ' + S.stars + ' 星，事故 ' + S.accidentTotal + ' 次。', '再开一局');
        renderAll();
      }
    }
    if (S.dayLeft <= 0) endDay();
    if (uiT <= 0) { renderAll(); uiT = .35; }
  }

  function draw() {
    if (!ctx || !S) return;
    var W = 900, H = 540, t = performance.now() / 1000;
    ctx.save();
    if (quake > 0) { ctx.translate(rand(-5, 5) * quake, rand(-4, 4) * quake); quake = Math.max(0, quake - .03); }
    var sky = ctx.createLinearGradient(0, 0, 0, 110);
    sky.addColorStop(0, '#1b2a38'); sky.addColorStop(1, '#3d3a30');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 105);
    ctx.fillStyle = '#2b2520'; ctx.fillRect(0, 105, W, H - 105);
    for (var i = 0; i < 80; i++) {
      var rx = (i * 137) % W, ry = 115 + (i * 89) % (H - 125);
      ctx.fillStyle = i % 3 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.18)';
      ctx.fillRect(rx, ry, 26 + (i % 5) * 8, 5 + (i % 3) * 4);
    }
    ctx.fillStyle = '#4b3b2c'; ctx.fillRect(70, 56, 120, 49);
    ctx.fillStyle = '#f4c95d'; ctx.font = '12px sans-serif';
    ctx.fillText('🪵 支护 · 🛢️ 灯油', 76, 47);
    ctx.fillStyle = '#4b3b2c'; ctx.fillRect(720, 52, 155, 53);
    ctx.fillStyle = '#86efac'; ctx.fillText('💰 宝石集市', 733, 44);
    ctx.font = '11px sans-serif'; ctx.fillStyle = '#fde68a';
    ctx.fillText('翡翠 ¥' + priceOf('jade') + '  玛瑙 ¥' + priceOf('agate'), 726, 74);
    ctx.fillText('水晶 ¥' + priceOf('crystal') + '  金刚 ¥' + priceOf('diamond'), 726, 92);
    ctx.strokeStyle = '#a3a3a3'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(420, 105); ctx.lineTo(440, 36); ctx.lineTo(480, 36); ctx.lineTo(500, 105); ctx.stroke();
    ctx.fillStyle = S.cart.length ? '#f4c95d' : '#64748b';
    ctx.fillRect(428, 82, 44, 22);
    ctx.fillStyle = '#1e293b'; ctx.font = '10px sans-serif';
    ctx.fillText('矿车 ' + cartWeight() + '/' + cartCap(), 422, 98);
    S.tunnels.forEach(function (tn, i) {
      var cx = SHAFT_X[i], left = cx - 48, wid = 96;
      ctx.fillStyle = 'rgba(0,0,0,.36)'; ctx.fillRect(left, 112, wid, H - 112);
      ctx.strokeStyle = S.sel === i ? '#f4c95d' : 'rgba(255,255,255,.18)';
      ctx.lineWidth = S.sel === i ? 3 : 1.5;
      ctx.strokeRect(left, 112, wid, H - 112);
      var segs = Math.min(11, tn.digs);
      for (var j = 0; j < segs; j++) {
        var yy = 130 + j * 33;
        ctx.fillStyle = '#4a4036';
        ctx.fillRect(left + 5, yy, wid - 10, 29);
        ctx.fillStyle = gem(tn.ore).c;
        for (var q = 0; q < 3; q++) {
          var gx = left + 16 + ((j * 29 + q * 23 + i * 11) % (wid - 34));
          ctx.beginPath(); ctx.arc(gx, yy + 9 + (q * 7) % 16, 3.2, 0, 6.3); ctx.fill();
        }
      }
      if (tn.support) {
        ctx.fillStyle = '#a16207';
        for (var s = 0; s < Math.min(4, tn.support); s++) {
          var sy = 150 + s * 78;
          ctx.fillRect(left + 3, sy, wid - 6, 6);
          ctx.fillRect(left + 10, sy, 6, 38);
          ctx.fillRect(left + wid - 16, sy, 6, 38);
        }
      }
      if (i === S.sel) {
        if (S.water > 25) {
          ctx.fillStyle = 'rgba(56,189,248,' + Math.min(.45, S.water / 240) + ')';
          ctx.fillRect(left + 2, H - Math.min(180, S.water * 1.5), wid - 4, Math.min(180, S.water * 1.5));
        }
        if (S.gas > 30) {
          ctx.fillStyle = 'rgba(163,230,53,' + Math.min(.3, S.gas / 360) + ')';
          ctx.fillRect(left + 2, 112, wid - 4, Math.min(260, S.gas * 2.5));
        }
      }
      var rk = RISKS.filter(function (x) { return x.k === tn.risk; })[0];
      ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillStyle = rk.c;
      ctx.fillText((i + 1) + ' ' + tn.k + ' ' + rk.i + rk.n, cx, 126);
      ctx.textAlign = 'left';
    });
    var mx = SHAFT_X[S.sel], my = 145 + Math.min(10, S.tunnels[S.sel].digs) * 33;
    var gr = ctx.createRadialGradient(mx, my, 8, mx, my, lightRadius());
    gr.addColorStop(0, 'rgba(254,240,138,.34)'); gr.addColorStop(1, 'rgba(254,240,138,0)');
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(mx, my, lightRadius(), 0, 6.3); ctx.fill();
    ctx.font = '22px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('👷', mx - 12, my + 18);
    ctx.fillText('⛏️', mx + 14, my + 12 + Math.sin(t * 8) * 3);
    ctx.textAlign = 'left';
    var bars = [['塌方', S.risk, '#fbbf24'], ['瓦斯', S.gas, '#a3e635'], ['积水', S.water, '#38bdf8']];
    bars.forEach(function (b, i) {
      var bx = 18 + i * 132, by = 492;
      ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(bx, by, 118, 30);
      ctx.fillStyle = b[2]; ctx.fillRect(bx + 2, by + 20, Math.min(114, b[1] * 1.14), 7);
      ctx.fillStyle = '#f8fafc'; ctx.font = '11px sans-serif';
      ctx.fillText(b[0] + ' ' + Math.round(b[1]) + '%', bx + 6, by + 15);
    });
    ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(430, 492, 452, 30);
    ctx.fillStyle = '#fde68a'; ctx.font = '12px sans-serif';
    ctx.fillText('地面仓：' + GEMS.map(function (g) { return g.i + S.inv[g.k]; }).join('  ') +
      '  ·  声望 ' + S.rep + '  ·  日营收 ¥' + S.dayRev, 440, 512);
    if (S.layer === 12 && S.phase === 'play') {
      ctx.fillStyle = 'rgba(244,114,182,.92)'; ctx.font = 'bold 13px sans-serif';
      ctx.fillText('🐉 龙脉晶窟：采齐 玛瑙/水晶/金刚石 各 1 并提升撤离 · 震塌倒计时 ' + Math.ceil(S.bossQuake) + 's', 200, 476);
    }
    parts = parts.filter(function (p) { return p.life > 0; });
    parts.forEach(function (p) {
      p.life -= .03; p.x += p.vx * .02; p.y += p.vy * .02; p.vy += 5;
      ctx.globalAlpha = clamp(p.life, 0, 1);
      ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.3); ctx.fill();
    });
    ctx.globalAlpha = 1;
    floats = floats.filter(function (f) { return f.life > 0; });
    floats.forEach(function (f) {
      f.life -= .018; f.y -= .7;
      ctx.globalAlpha = clamp(f.life, 0, 1);
      ctx.fillStyle = f.c; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(f.t, f.x, f.y);
    });
    ctx.globalAlpha = 1; ctx.textAlign = 'left';
    ctx.restore();
  }
  function loop(ts) {
    var dt = last ? Math.min(.12, (ts - last) / 1000) : 0;
    last = ts;
    uiT -= dt;
    tick(dt);
    draw();
    raf = requestAnimationFrame(loop);
  }

  function bind() {
    $('ovAgain').addEventListener('click', overlayAction);
    $('newBtn').addEventListener('click', function () { startGame(false); });
    $('actBtn').addEventListener('click', dig);
    $('speedBtn').addEventListener('click', function () { S.speed = S.speed === 1 ? 2 : 1; renderAll(); });
    $('panelTabs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-tab]'); if (!b) return;
      tab = b.getAttribute('data-tab');
      Array.prototype.forEach.call($('panelTabs').children, function (x) { x.classList.toggle('active', x === b); });
      renderPanel();
    });
    $('panelBody').addEventListener('click', function (e) {
      var sel = e.target.closest('[data-sel]');
      if (sel) { S.sel = Number(sel.getAttribute('data-sel')); sfx('click'); renderAll(); return; }
      var b = e.target.closest('[data-act]'); if (!b) return;
      var a = b.getAttribute('data-act'), k = b.getAttribute('data-k');
      if (a === 'dig') dig();
      else if (a === 'support') support();
      else if (a === 'vent') vent();
      else if (a === 'pump') pump();
      else if (a === 'hoist') hoist();
      else if (a === 'food') eatFood();
      else if (a === 'rest') rest();
      else if (a === 'swap') swapPick();
      else if (a === 'end') endDay();
      else if (a === 'sell') sell(k);
      else if (a === 'sellall') sellAll();
      else if (a === 'ref') refine(k);
      else if (a === 'buysup') buySup(k);
      else if (a === 'buyup') buyUp(k);
      else if (a === 'buyres') buyRes(k);
      else if (a === 'hire') hire(k);
    });
    cv.addEventListener('click', function (e) {
      if (!S || S.phase !== 'play') return;
      var box = cv.getBoundingClientRect();
      var x = (e.clientX - box.left) * (900 / box.width), y = (e.clientY - box.top) * (540 / box.height);
      if (y < 108) { hoist(); return; }
      var best = 0, bd = 1e9;
      SHAFT_X.forEach(function (sx, i) { var d = Math.abs(x - sx); if (d < bd) { bd = d; best = i; } });
      if (bd > 115) return;
      if (S.sel === best) dig();
      else { S.sel = best; sfx('click'); toast('已选「' + S.tunnels[best].k + '」，再点一次掘进'); renderAll(); }
    });
    document.addEventListener('keydown', function (e) {
      if (!S || S.phase !== 'play') return;
      if (e.code === 'Space') { e.preventDefault(); dig(); }
      else if (e.key === '1' || e.key === '2' || e.key === '3') { S.sel = Number(e.key) - 1; renderAll(); }
      else if (e.key === 's' || e.key === 'S') support();
      else if (e.key === 'v' || e.key === 'V') vent();
      else if (e.key === 'p' || e.key === 'P') pump();
      else if (e.key === 'h' || e.key === 'H') hoist();
    });
  }
  function init() {
    cv = $('cv'); ctx = cv.getContext('2d');
    var oldAch = loadAch();
    S = freshState(oldAch);
    var r = loadRun();
    if (r && r.layer > 1) {
      S.layer = Math.min(DAYS, r.layer); S.cash = r.cash; S.rep = r.rep; S.score = r.score || 0;
      S.inv = r.inv || S.inv; S.invSup = r.invSup || S.invSup; S.up = r.up || S.up;
      S.research = r.research || {}; S.staff = r.staff || S.staff; S.stars = r.stars || 0;
      $('ovText').textContent = '检测到第 ' + S.layer + ' 层的矿场存档（¥' + S.cash + ' / ' + S.stars +
        '★），点「下井开工」继续，或点「重开 12 层」从头挑战。';
    }
    S.tunnels = makeTunnels(S.layer);
    rollPrices();
    addScore(0);
    renderAll();
    bind();
    raf = requestAnimationFrame(loop);
  }
  init();
})();
