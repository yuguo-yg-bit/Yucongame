/* 虹染坊 · 调色订单：真实颜料混色 / 采购行情 / 订单排期 / 配方研发 / 12 日经营章节 */
(function () {
  'use strict';
  var ID = 'color-tap';
  var $ = function (id) { return document.getElementById(id); };

  var PIG = [
    { k: 'r', n: '朱砂', rgb: [228, 62, 58], base: 7 },
    { k: 'y', n: '藤黄', rgb: [244, 194, 46], base: 5 },
    { k: 'b', n: '靛青', rgb: [46, 108, 214], base: 7 },
    { k: 'w', n: '蛤粉', rgb: [242, 238, 226], base: 4 },
    { k: 'k', n: '松烟', rgb: [40, 44, 54], base: 5 }
  ];
  var PMAP = {};
  PIG.forEach(function (p) { PMAP[p.k] = p; });

  var RECIPES = [
    { k: 'zhuhong', n: '朱红', need: { r: 2, y: 1 }, price: 34, cost: 0, day: 1, icon: '🔴' },
    { k: 'daiqing', n: '黛青', need: { b: 2, k: 1 }, price: 36, cost: 0, day: 1, icon: '🔵' },
    { k: 'yuebai', n: '月白', need: { w: 3, b: 1 }, price: 32, cost: 0, day: 1, icon: '⚪' },
    { k: 'cui', n: '翠绿', need: { b: 1, y: 2 }, price: 40, cost: 55, day: 2, icon: '🟢' },
    { k: 'mutan', n: '牡丹粉', need: { r: 1, w: 2 }, price: 42, cost: 75, day: 3, icon: '🌸' },
    { k: 'zitang', n: '紫棠', need: { r: 1, b: 2, w: 1 }, price: 56, cost: 110, day: 4, icon: '🟣' },
    { k: 'qiuxiang', n: '秋香', need: { y: 2, b: 1, k: 1 }, price: 58, cost: 130, day: 5, icon: '🍂' },
    { k: 'yanzi', n: '胭脂', need: { r: 3, k: 1, w: 1 }, price: 68, cost: 175, day: 6, icon: '💄' },
    { k: 'shuangtian', n: '霜天青', need: { b: 2, w: 2, k: 1 }, price: 72, cost: 210, day: 7, icon: '❄️' },
    { k: 'gui', n: '月桂金', need: { y: 3, r: 1, w: 1 }, price: 82, cost: 265, day: 8, icon: '✨' },
    { k: 'mushan', n: '暮山紫', need: { r: 2, b: 2, k: 1 }, price: 92, cost: 320, day: 10, icon: '🌆' },
    { k: 'yuzhi', n: '御制绛', need: { r: 3, b: 1, k: 1, w: 1 }, price: 118, cost: 420, day: 11, icon: '👑' }
  ];
  var RMAP = {};
  RECIPES.forEach(function (x) { RMAP[x.k] = x; });

  var UPGRADES = [
    { k: 'vat', n: '染缸改良', desc: '陶缸→瓷缸→铜缸，色准容差加宽、搅拌更快', max: 3, cost: [100, 210, 360] },
    { k: 'mill', n: '石磨自碾', desc: '每级颜料采购价 −7%，日结损耗减少', max: 3, cost: [90, 170, 280] },
    { k: 'rack', n: '晾布木架', desc: '每级同时挂单上限 +1，订单报酬 +6%', max: 2, cost: [130, 250] },
    { k: 'sign', n: '金字招牌', desc: '每级订单报酬 +10%，口碑恢复更快', max: 3, cost: [110, 200, 320] },
    { k: 'meter', n: '调色仪', desc: 'Lv1 显示色差数值，Lv2 直接显示配方比例', max: 2, cost: [140, 290] },
    { k: 'apprentice', n: '收学徒', desc: '每名学徒每日自动完成 1 单（工资 ¥22/日）', max: 2, cost: [160, 300] },
    { k: 'store', n: '防潮颜料仓', desc: '颜料损耗减半，阴雨天气不再受潮折价', max: 1, cost: [190] }
  ];
  var ACHV = [
    { k: 'first', n: '开缸大吉', d: '交付第一单' },
    { k: 'perfect1', n: '一色入魂', d: '首次完美色准交货' },
    { k: 'combo8', n: '八连精准', d: '达成 8 连精准' },
    { k: 'noloss', n: '颗粒归仓', d: '单日颜料零损耗结算' },
    { k: 'allrec', n: '虹彩全谱', d: '研发全部 12 种古法色方' },
    { k: 'maxvat', n: '铜缸生辉', d: '染缸升至满级' },
    { k: 'rich', n: '日进斗金', d: '单日营收达到 ¥420' },
    { k: 'fame', n: '有口皆碑', d: '口碑达到 90' },
    { k: 'day6', n: '西市名坊', d: '完成第 6 个营业日' },
    { k: 'boss', n: '御用染师', d: '第 12 日大典连续 3 单完美' }
  ];
  var DAYS = 12;
  var WEATHER = [
    { n: '晴', tint: 'rgba(244,201,93,.04)', evt: '天清气朗，客流平稳' },
    { n: '小雨', tint: 'rgba(96,165,250,.09)', evt: '细雨绵绵，颜料易受潮' },
    { n: '阴', tint: 'rgba(148,163,184,.09)', evt: '天色阴沉，朱砂进货价上扬' },
    { n: '集市', tint: 'rgba(251,146,60,.09)', evt: '虹染集市，订单报酬 +20%' },
    { n: '大雨', tint: 'rgba(30,64,175,.2)', evt: '大雨倾盆，颜料受潮损耗加倍' },
    { n: '大典', tint: 'rgba(244,201,93,.16)', evt: '皇家织造大典，须连续 3 单完美' }
  ];

  function load(k, def) { try { var v = localStorage.getItem('yuconfin_ct_' + k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function save(k, v) { try { localStorage.setItem('yuconfin_ct_' + k, JSON.stringify(v)); } catch (e) {} }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function cssHex(c) {
    return '#' + c.map(function (x) { return clamp(Math.round(x), 0, 255).toString(16).padStart(2, '0'); }).join('');
  }
  function mixRGB(need) {
    var s = [0, 0, 0], n = 0;
    for (var k in need) {
      var q = need[k]; if (!q || !PMAP[k]) continue;
      var c = PMAP[k].rgb; s[0] += c[0] * q; s[1] += c[1] * q; s[2] += c[2] * q; n += q;
    }
    return n ? [s[0] / n, s[1] / n, s[2] / n] : [120, 120, 120];
  }
  function deltaE(a, b) {
    var dr = a[0] - b[0], dg = a[1] - b[1], db = a[2] - b[2];
    return Math.sqrt(dr * dr * 0.30 + dg * dg * 0.59 + db * db * 0.11);
  }
  function fmtNeed(need) {
    return Object.keys(need).map(function (k) { return PMAP[k].n + '×' + need[k]; }).join('·');
  }
  function upCost(u, lv) { return u.cost[lv] || 9999; }
  function unlockedRecipes() { return RECIPES.filter(function (x) { return !!S.recipes[x.k]; }); }

  var S = {
    phase: 'idle', day: 1, cash: 220, rep: 60, score: 0, combo: 0, bestCombo: 0,
    streak: 0, speed: 1, dayTime: 0, dayTotal: 0, spawnT: 0, spawned: 0, dayOrders: 0,
    delivered: 0, revenue: 0, perfects: 0, mistakes: 0, helperUsed: 0, helperT: 0,
    stock: {}, prices: {}, weather: WEATHER[0], news: '',
    orders: [], selOrder: 0, vat: {}, stir: 0, splash: [], cloth: [],
    nextId: 1, up: {}, recipes: {}, achv: {}, log: [], toastT: 0, uiT: 0,
    dailyPerfect: 0, lastDayStat: null
  };
  S.up = load('up', {});
  S.recipes = load('rec', { zhuhong: true, daiqing: true, yuebai: true });
  S.achv = load('achv', {});
  ['zhuhong', 'daiqing', 'yuebai'].forEach(function (k) { S.recipes[k] = true; });
  var bestDay = load('day', 1);

  var cv = $('cv'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var raf = 0, last = performance.now();

  function say(html) {
    S.log.unshift(html); if (S.log.length > 30) S.log.pop();
    var el = $('log'); if (el) el.innerHTML = S.log.map(function (x) { return '<div>' + x + '</div>'; }).join('');
  }
  function toast(text) {
    var t = $('toast'); if (!t) return;
    t.textContent = text; t.classList.add('show'); S.toastT = 1.7;
  }
  function popCombo() {
    var c = $('comboPop'); if (!c) return;
    c.textContent = '×' + (1 + Math.min(1.2, S.combo * 0.12)).toFixed(2) + ' 连击 ' + S.combo;
    c.classList.add('show');
    setTimeout(function () { c.classList.remove('show'); }, 900);
  }
  function sfx(kind) {
    if (!window.YG || YG.sound === false) return;
    if (kind === 'good') YG.good();
    else if (kind === 'bad') YG.bad();
    else if (kind === 'perfect') { YG.tone(523, .09, 'sine', .07); setTimeout(function () { YG.tone(784, .12, 'sine', .07); }, 60); setTimeout(function () { YG.tone(1046, .18, 'sine', .06); }, 130); }
    else if (kind === 'coin') { YG.tone(880, .07, 'triangle', .06); setTimeout(function () { YG.tone(1174, .1, 'triangle', .05); }, 55); }
    else YG.click();
  }
  function addScore(n) {
    S.score = Math.max(0, S.score + Math.round(n));
    if (window.YG) YG.best(ID, S.score);
    $('score').textContent = S.score;
  }
  function grantAchv(k) {
    if (S.achv[k]) return;
    S.achv[k] = true; save('achv', S.achv);
    for (var i = 0; i < ACHV.length; i++) if (ACHV[i].k === k) {
      toast('🏅 成就解锁：' + ACHV[i].n);
      say('<b>🏅 成就「' + ACHV[i].n + '」</b> — ' + ACHV[i].d + ' (+120 分)');
      addScore(120); sfx('perfect');
    }
  }

  function buyPrice(k) {
    var base = S.prices[k] || PMAP[k].base;
    return Math.max(1, Math.round(base * (1 - (S.up.mill || 0) * 0.07)));
  }
  function tolPerfect() { return 9 + (S.up.vat || 0) * 1.8; }
  function tolGood() { return 20 + (S.up.vat || 0) * 2.6; }
  function tolFair() { return 35 + (S.up.vat || 0) * 3.0; }
  function stirDur() { return Math.max(.18, .38 - (S.up.vat || 0) * .06); }
  function parallelCap() { return 3 + (S.up.rack || 0); }
  function payMul() { return 1 + (S.up.sign || 0) * .10 + (S.up.rack || 0) * .06; }

  function rollMorning() {
    var w = WEATHER[0];
    if (S.day >= 12) w = WEATHER[5];
    else {
      var pool = S.day <= 2 ? [0, 0, 1] : S.day <= 5 ? [0, 1, 2, 3] : [0, 1, 2, 3, 4];
      w = WEATHER[pool[Math.floor(Math.random() * pool.length)]];
    }
    S.weather = w;
    S.prices = {};
    PIG.forEach(function (p) {
      var mul = 0.72 + Math.random() * 0.62;
      if (w.n === '阴' && p.k === 'r') mul += 0.25;
      if (w.n === '大雨' && p.k === 'b') mul += 0.2;
      if (w.n === '集市' && p.k === 'y') mul -= 0.15;
      S.prices[p.k] = Math.max(2, Math.round(p.base * mul));
    });
    var up = PIG.slice().sort(function (a, b) { return S.prices[b.k] - S.prices[a.k]; })[0];
    var dn = PIG.slice().sort(function (a, b) { return S.prices[a.k] - S.prices[b.k]; })[0];
    S.news = w.evt + ' · ' + up.n + '涨至 ¥' + S.prices[up.k] + '，' + dn.n + '跌至 ¥' + S.prices[dn.k];
    S.dayTime = 82 + Math.min(16, S.day * 1.2);
    S.dayTotal = S.dayTime;
    S.dayOrders = Math.min(18, 5 + S.day);
    S.spawned = 0; S.delivered = 0; S.revenue = 0; S.perfects = 0; S.mistakes = 0;
    S.helperUsed = 0; S.dailyPerfect = 0; S.spawnT = 0.6; S.orders = []; S.selOrder = 0;
    S.vat = {}; S.stir = 0; S.cloth = [];
    PIG.forEach(function (p) { S.stock[p.k] = (S.stock[p.k] || 0) + (S.day === 1 ? 3 : 1); });
  }

  function startNew() {
    S.up = {}; S.recipes = { zhuhong: true, daiqing: true, yuebai: true };
    S.day = 1; S.cash = 220; S.rep = 60; S.score = 0; S.combo = 0; S.bestCombo = 0; S.streak = 0;
    S.stock = {}; S.log = [];
    beginDay(true);
  }
  function beginDay() {
    rollMorning();
    S.phase = 'shop';
    $('overlay').classList.add('hidden');
    say('<b>第 ' + S.day + ' 日清晨</b> · ' + S.news);
    renderUI();
  }
  function openShop() {
    if (S.phase !== 'shop') return;
    S.phase = 'open'; sfx('good');
    toast('🔔 染坊开门，客商上门了');
    renderUI();
  }
  function spawnOrder() {
    var pool = unlockedRecipes().filter(function (x) { return x.day <= S.day + 1; });
    if (!pool.length) pool = unlockedRecipes();
    var rec = pool[Math.floor(Math.random() * pool.length)];
    var rush = S.day >= 4 && Math.random() < Math.min(0.42, (S.day - 3) * 0.07);
    var patience = Math.max(19, 38 - S.day * 1.1) * (rush ? 0.72 : 1);
    var pay = Math.round(rec.price * payMul() * (rush ? 1.4 : 1) * (S.weather.n === '集市' ? 1.2 : 1));
    S.orders.push({ id: S.nextId++, rec: rec, pay: pay, patience: patience, timeMax: patience, rush: rush });
    if (!S.selOrder || !getOrder(S.selOrder)) S.selOrder = S.orders[0].id;
  }
  function getOrder(id) { for (var i = 0; i < S.orders.length; i++) if (S.orders[i].id === id) return S.orders[i]; return null; }
  function selectOrder(id) {
    if (S.phase !== 'open') return;
    S.selOrder = id; S.vat = {}; S.stir = 0;
    sfx('click'); renderUI();
  }
  function addPig(k) {
    if (S.phase !== 'open' || S.stir > 0) return;
    var o = getOrder(S.selOrder);
    if (!o) { toast('先点一张订单「上缸调色」'); return; }
    if ((S.stock[k] || 0) < 1) { toast(PMAP[k].n + '库存不足，明早多采些'); sfx('bad'); return; }
    S.stock[k]--; S.vat[k] = (S.vat[k] || 0) + 1; S.stir = stirDur();
    var d = deltaE(vatColor(), mixRGB(o.rec.need));
    S.splash.push({ x: 370 + (Math.random() - .5) * 80, y: 150, vx: (Math.random() - .5) * 160, vy: -100 - Math.random() * 90, life: .7, c: PMAP[k].rgb });
    sfx('click');
    if (d <= tolPerfect()) toast('✨ 色准已入完美区，可出缸！');
    renderUI();
  }
  function vatColor() { return mixRGB(S.vat); }
  function dumpVat() {
    if (S.phase !== 'open' || !Object.keys(S.vat).length) return;
    S.vat = {}; S.stir = 0; S.dayTime = Math.max(0, S.dayTime - 1.2);
    toast('↺ 倒掉重调，耗时 1.2 秒'); sfx('bad'); renderUI();
  }
  function pullVat() {
    if (S.phase !== 'open') return;
    var o = getOrder(S.selOrder);
    if (!o) { toast('先选一张订单'); return; }
    if (!Object.keys(S.vat).length) { toast('染缸还是空的，先投料'); return; }
    var target = mixRGB(o.rec.need), d = deltaE(vatColor(), target);
    var q = 0, label = '', mult = 0;
    if (d <= tolPerfect()) { q = 2; label = '完美色准'; mult = 1.35; S.perfects++; S.dailyPerfect++; }
    else if (d <= tolGood()) { q = 1; label = '良好色准'; mult = 1.0; }
    else if (d <= tolFair()) { q = 0.5; label = '略有偏差'; mult = 0.62; }
    else { q = 0; label = '错色拒收'; mult = 0; }
    S.vat = {}; S.stir = 0;
    for (var i = S.orders.length - 1; i >= 0; i--) if (S.orders[i].id === o.id) S.orders.splice(i, 1);
    if (q > 0) {
      var patienceMul = 0.8 + 0.4 * clamp(o.patience / o.timeMax, 0, 1);
      var earn = Math.round(o.pay * mult * patienceMul * (1 + Math.min(1.2, S.combo * .12)));
      S.cash += earn; S.revenue += earn; S.delivered++;
      S.combo++; if (S.combo > S.bestCombo) S.bestCombo = S.combo;
      S.rep = clamp(S.rep + (q === 2 ? 3 : 1) + (S.up.sign || 0) * .5, 0, 100);
      addScore(earn + (q === 2 ? 25 : 8));
      S.cloth.push({ c: target, t: 1 }); if (S.cloth.length > 8) S.cloth.shift();
      say('🫙 <b>' + label + '</b> 交付「' + o.rec.n + '」(ΔE ' + d.toFixed(1) + ') +¥' + earn);
      toast(label + ' +¥' + earn + (q === 2 ? ' ✨' : ''));
      sfx(q === 2 ? 'perfect' : 'good');
      if (q === 2) popCombo();
      grantAchv('first');
      if (q === 2) grantAchv('perfect1');
      if (S.combo >= 8) grantAchv('combo8');
    } else {
      S.combo = 0; S.mistakes++;
      S.rep = clamp(S.rep - 5, 0, 100);
      S.cash -= Math.round(o.pay * 0.25);
      say('❌ <b>错色拒收</b>「' + o.rec.n + '」(ΔE ' + d.toFixed(1) + ')，赔付 ¥' + Math.round(o.pay * 0.25));
      toast('错色拒收！口碑 −5'); sfx('bad');
    }
    var next = S.orders[0]; S.selOrder = next ? next.id : 0;
    renderUI();
  }
  function expireOrder(o) {
    for (var i = S.orders.length - 1; i >= 0; i--) if (S.orders[i].id === o.id) S.orders.splice(i, 1);
    S.combo = 0; S.rep = clamp(S.rep - 4, 0, 100); S.mistakes++;
    say('⏰ 客商等不及离开了：「' + o.rec.n + '」流失，口碑 −4');
    toast('订单超时 · 口碑 −4'); sfx('bad');
    if (S.selOrder === o.id) S.selOrder = S.orders.length ? S.orders[0].id : 0;
  }
  function helperTick(d) {
    if (!(S.up.apprentice || 0)) return;
    S.helperT -= d; if (S.helperT > 0) return;
    S.helperT = 5.2;
    for (var a = 0; a < S.orders.length; a++) {
      var o = S.orders[a];
      if (o.rec.need && Object.keys(o.rec.need).length <= 3) {
        var ok = true;
        for (var k in o.rec.need) if ((S.stock[k] || 0) < o.rec.need[k]) ok = false;
        if (!ok) return;
        for (var k2 in o.rec.need) S.stock[k2] -= o.rec.need[k2];
        var earn = Math.round(o.pay * 0.65);
        S.cash += earn; S.revenue += earn; S.delivered++; S.helperUsed++;
        S.cloth.push({ c: mixRGB(o.rec.need), t: 1 });
        S.orders.splice(a, 1);
        say('👦 学徒代染「' + o.rec.n + '」+¥' + earn);
        toast('学徒完成一单 +¥' + earn); sfx('coin');
        if (S.selOrder === o.id) S.selOrder = S.orders.length ? S.orders[0].id : 0;
        break;
      }
    }
  }
  function checkFail() {
    if (S.cash < 0 || S.rep < 20) {
      S.phase = 'fail';
      $('ovTitle').textContent = '染坊停业';
      $('ovText').textContent = (S.cash < 0 ? '银两耗尽' : '口碑跌破 20') + '。第 ' + S.day + ' 日营收 ¥' + S.revenue +
        '，交付 ' + S.delivered + ' 单，完美 ' + S.perfects + ' 单，最佳连击 ' + S.bestCombo + '。可重试本营业日，保留已研发的色方与升级。';
      $('ovStat').textContent = '当前总分 ' + S.score + ' · 历史最佳 ' + (YG.best(ID) || 0);
      $('ovAgain').textContent = '重试第 ' + S.day + ' 日';
      $('overlay').classList.remove('hidden');
      sfx('bad');
      return true;
    }
    return false;
  }
  function endDay() {
    S.phase = 'dayend';
    var rent = 30 + (S.up.apprentice || 0) * 22;
    var used = 0;
    PIG.forEach(function (p) { used += (S.stock[p.k] || 0); });
    var spoilRate = (S.up.mill || 0) * 0.03 + (S.weather.n === '大雨' ? 0.18 : S.weather.n === '小雨' ? 0.08 : 0.03);
    if (S.up.store) spoilRate *= 0.4;
    var spoil = Math.round(used * spoilRate * 2.5);
    S.cash -= rent + spoil;
    var stars = S.revenue >= (S.day * 26 + 70) ? (S.revenue >= (S.day * 38 + 150) ? 3 : 2) : 1;
    if (stars >= 2) S.streak++; else S.streak = 0;
    var bonus = S.streak === 3 ? 45 : S.streak === 5 ? 100 : S.streak === 8 ? 200 : 0;
    if (bonus) { S.cash += bonus; addScore(bonus); }
    var pct = S.delivered ? Math.round(S.perfects / S.delivered * 100) : 0;
    $('ovTitle').textContent = stars === 3 ? '⭐⭐⭐ 满堂喝彩' : stars === 2 ? '⭐⭐ 生意兴隆' : '⭐ 勉强维持';
    $('ovText').textContent = '第 ' + S.day + ' 日结算：营收 ¥' + S.revenue + ' − 铺租 ¥' + rent + ' − 颜料损耗 ¥' + spoil +
      (bonus ? ' + 连胜奖金 ¥' + bonus : '') + '，现存 ¥' + Math.round(S.cash) + '。交付 ' + S.delivered + ' 单，完美率 ' + pct + '%。';
    $('ovStat').textContent = '口碑 ' + Math.round(S.rep) + ' · 最佳连击 ' + S.bestCombo + ' · 累计得分 ' + S.score +
      ' · 明日预告：' + (S.day >= 12 ? '皇家织造大典' : '行情将随天气波动');
    $('ovAgain').textContent = S.day >= DAYS ? '查看终局' : '进入第 ' + (S.day + 1) + ' 日';
    $('overlay').classList.remove('hidden');
    S.lastDayStat = { stars: stars, revenue: S.revenue, spoil: spoil };
    if (!spoil) grantAchv('noloss');
    if (S.revenue >= 420) grantAchv('rich');
    if (S.rep >= 90) grantAchv('fame');
    if (S.day >= 6) grantAchv('day6');
    if (S.day >= 12 && S.dailyPerfect >= 3) grantAchv('boss');
    if (S.day >= bestDay) { bestDay = S.day + 1; save('day', bestDay); }
    renderUI(); sfx(stars === 3 ? 'perfect' : 'good');
  }
  function nextDay() {
    if (S.phase === 'fail') {
      S.cash = Math.max(80, Math.round(S.cash * 0.5 + 120));
      S.rep = Math.max(45, S.rep);
      beginDay(); return;
    }
    if (S.phase === 'dayend') {
      if (S.day >= DAYS) {
        S.phase = 'win';
        $('ovTitle').textContent = '👑 御用染师';
        $('ovText').textContent = '十二个营业日过去，虹染坊的布匹挂满了皇城街巷。总分 ' + S.score +
          '，最高连击 ' + S.bestCombo + '，完美交付 ' + S.perfects + ' 单，现存银两 ¥' + Math.round(S.cash) + '。';
        $('ovStat').textContent = '成就 ' + Object.keys(S.achv).filter(function (k) { return S.achv[k]; }).length + '/' + ACHV.length + ' · 历史最佳 ' + (YG.best(ID) || 0);
        $('ovAgain').textContent = '重开新坊';
        sfx('perfect'); return;
      }
      S.day++;
      beginDay(); return;
    }
    if (S.phase === 'win') { startNew(); return; }
    beginDay();
  }

  function buyIng(k, q) {
    if (S.phase !== 'shop' && S.phase !== 'open') return;
    var cost = buyPrice(k) * q;
    if (S.cash < cost) { toast('银两不足'); sfx('bad'); return; }
    S.cash -= cost; S.stock[k] = (S.stock[k] || 0) + q;
    sfx('coin'); renderUI();
  }
  function buyUpgrade(k) {
    for (var i = 0; i < UPGRADES.length; i++) {
      var u = UPGRADES[i]; if (u.k !== k) continue;
      var lv = S.up[k] || 0; if (lv >= u.max) return;
      var cost = upCost(u, lv);
      if (S.cash < cost) { toast('银两不足，还差 ¥' + (cost - Math.round(S.cash))); sfx('bad'); return; }
      S.cash -= cost; S.up[k] = lv + 1;
      say('🔧 升级 <b>' + u.n + '</b> 至 Lv.' + (lv + 1) + ' −¥' + cost);
      toast('🔧 ' + u.n + ' Lv.' + (lv + 1)); sfx('perfect');
      if (k === 'vat' && S.up.vat >= 3) grantAchv('maxvat');
      renderUI(); return;
    }
  }
  function research(k) {
    for (var i = 0; i < RECIPES.length; i++) {
      var rc = RECIPES[i]; if (rc.k !== k || S.recipes[k]) continue;
      if (S.day < rc.day) { toast('第 ' + rc.day + ' 日方可研习此色方'); return; }
      if (S.cash < rc.cost) { toast('银两不足，还差 ¥' + (rc.cost - Math.round(S.cash))); sfx('bad'); return; }
      S.cash -= rc.cost; S.recipes[k] = true; save('rec', S.recipes);
      say('📖 研得古法色方 <b>「' + rc.n + '」</b> −¥' + rc.cost);
      toast('📖 新配方：' + rc.n); sfx('perfect');
      if (unlockedRecipes().length >= RECIPES.length) grantAchv('allrec');
      renderUI(); return;
    }
  }

  function renderUI() {
    $('cash').textContent = '¥' + Math.round(S.cash);
    $('rep').textContent = Math.round(S.rep);
    $('extra').textContent = S.day + '/' + DAYS;
    $('best').textContent = YG.best(ID) || '--';
    var phaseName = S.phase === 'shop' ? '晨间采购' : S.phase === 'open' ? '营业中 剩余 ' + Math.ceil(S.dayTime) + 's' :
      S.phase === 'dayend' ? '日结' : S.phase === 'fail' ? '停业' : '通关';
    $('hudline').textContent = '第 ' + S.day + '/' + DAYS + ' 日 · ' + S.weather.n + ' · ' + phaseName +
      ' · 银两 ¥' + Math.round(S.cash) + ' · 口碑 ' + Math.round(S.rep) +
      ' · 连击 ' + S.combo + '（×' + (1 + Math.min(1.2, S.combo * .12)).toFixed(2) + '）' +
      ' · 今日 ' + S.delivered + '/' + S.dayOrders + ' 单｜' + S.news;

    var oh = '';
    $('orderHint').textContent = '挂单 ' + S.orders.length + '/' + parallelCap() + ' · 已交 ' + S.delivered + '/' + S.dayOrders;
    if (!S.orders.length) oh = '<div style="color:var(--muted);font-size:12px;padding:10px 0">' +
      (S.phase === 'shop' ? '采购颜料后点「开门营业」开始接单' : (S.phase === 'open' ? '等待下一位客商……' : '暂无订单')) + '</div>';
    for (var i = 0; i < S.orders.length; i++) {
      var o = S.orders[i], tc = mixRGB(o.rec.need);
      var urgent = o.patience < 12;
      var hint = (S.up.meter || 0) >= 2 ? fmtNeed(o.rec.need) : (S.up.meter || 0) >= 1 ? '共 ' + Object.keys(o.rec.need).length + ' 色相配' : '查《古法色方》或凭眼力调';
      oh += '<div class="order' + (o.id === S.selOrder ? ' sel' : '') + (urgent ? ' urgent' : '') + '">' +
        '<div class="top"><span><i class="swatch" style="background:' + cssHex(tc) + '"></i>' + o.rec.icon + ' ' + o.rec.n +
        (o.rush ? ' <span style="color:var(--gold)">加急</span>' : '') + '</span><span style="color:var(--gold)">¥' + o.pay + '</span></div>' +
        '<div class="meta">配方线索：' + hint + '</div>' +
        '<div class="bar"><i style="width:' + clamp(o.patience / o.timeMax * 100, 0, 100) + '%;background:' + (urgent ? '#f87171' : 'var(--lime)') + '"></i></div>' +
        '<div class="row2"><span style="color:var(--muted);font-size:11px">耐心 ' + Math.max(0, Math.ceil(o.patience)) + 's</span>' +
        (S.phase === 'open' && o.id !== S.selOrder ? '<button class="mini" data-act="sel" data-id="' + o.id + '">上缸调色</button>' : '<b style="color:var(--lime);font-size:11px">调色中</b>') +
        '</div></div>';
    }
    $('orderList').innerHTML = oh;

    var sel = getOrder(S.selOrder);
    $('vatHint').textContent = sel ? '目标：' + sel.rec.n : '未接单';
    var vc = vatColor(), vb = '';
    if (sel) {
      var d = deltaE(vc, mixRGB(sel.rec.need));
      var grade = d <= tolPerfect() ? '<b style="color:var(--lime)">完美区 ✨</b>' : d <= tolGood() ? '<b style="color:var(--gold)">良好区</b>' : d <= tolFair() ? '<b style="color:#fb923c">略有偏差</b>' : '<b style="color:#f87171">色差过大</b>';
      vb = '<span style="display:inline-flex;align-items:center;gap:5px">目标 <i class="swatch" style="background:' + cssHex(mixRGB(sel.rec.need)) + '"></i> · 当前 <i class="swatch" style="background:' + cssHex(vc) + '"></i> · ' +
        ((S.up.meter || 0) >= 1 ? 'ΔE <b>' + d.toFixed(1) + '</b>' : '色差 ' + (d <= tolPerfect() ? '极近' : d <= tolGood() ? '接近' : '偏远')) + ' · ' + grade + '</span>' +
        '<br>已投：' + (Object.keys(S.vat).length ? fmtNeed(S.vat) : '（空缸）') +
        (sel.rec.need && (S.up.meter || 0) >= 2 ? '<br><span style="color:var(--soft)">调色仪配方：' + fmtNeed(sel.rec.need) + '</span>' : '');
    } else vb = '点订单「上缸调色」，再点击下方 5 种颜料投料。';
    $('vatBox').innerHTML = vb;
    $('pullBtn').disabled = S.phase !== 'open' || !sel || !Object.keys(S.vat).length;
    $('dumpBtn').disabled = S.phase !== 'open' || !Object.keys(S.vat).length;

    var ph = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">' + S.news + ' · 银两 ¥' + Math.round(S.cash) + '</div>';
    for (var q = 0; q < PIG.length; q++) {
      var p = PIG[q], up = S.prices[p.k] > p.base * 1.16, dn = S.prices[p.k] < p.base * 0.84;
      ph += '<div class="item"><span><i class="swatch" style="background:' + cssHex(p.rgb) + '"></i>' + p.n +
        ' <b style="color:' + (up ? '#f87171' : dn ? '#a3e635' : 'var(--gold)') + '">¥' + buyPrice(p.k) + (up ? '↑' : dn ? '↓' : '') +
        '</b> · 库存 ' + (S.stock[p.k] || 0) + '</span><span class="row2">' +
        '<button class="mini" data-act="buy" data-k="' + p.k + '" data-q="1">+1</button>' +
        '<button class="mini" data-act="buy" data-k="' + p.k + '" data-q="5">+5</button></span></div>';
    }
    ph += '<div class="row" style="margin-top:10px"><button class="gbtn primary" data-act="open">' +
      (S.phase === 'shop' ? '🔔 开门营业' : S.phase === 'open' ? '营业中…' : '进入下一日') + '</button></div>';
    $('panelBuy').innerHTML = ph;

    var uh = '';
    for (var u = 0; u < UPGRADES.length; u++) {
      var it = UPGRADES[u], lv = S.up[it.k] || 0, maxed = lv >= it.max;
      uh += '<div class="item"><span><b style="color:var(--soft)">' + it.n + '</b> Lv.' + lv + '/' + it.max +
        '<br><span style="color:var(--muted);font-size:10px">' + it.desc + '</span></span>' +
        '<button class="mini' + (maxed ? '' : ' gold') + '" data-act="up" data-k="' + it.k + '"' + (maxed ? ' disabled' : '') + '>' +
        (maxed ? '已满级' : '¥' + upCost(it, lv)) + '</button></div>';
    }
    $('panelUp').innerHTML = uh;

    var rh = '';
    for (var rr = 0; rr < RECIPES.length; rr++) {
      var rc = RECIPES[rr], has = !!S.recipes[rc.k];
      rh += '<div class="item"><span><b style="color:var(--soft)"><i class="swatch" style="background:' + cssHex(mixRGB(rc.need)) + '"></i>' + rc.n + '</b> · 售价 ¥' + rc.price +
        '<br><span style="color:var(--muted);font-size:10px">' + fmtNeed(rc.need) + (has ? '' : ' · 第 ' + rc.day + ' 日解锁研习') + '</span></span>' +
        (has ? '<b style="color:var(--lime)">已掌握</b>' : '<button class="mini gold" data-act="rec" data-k="' + rc.k + '">研习 ¥' + rc.cost + '</button>') + '</div>';
    }
    $('panelRecipe').innerHTML = rh;

    var ah = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">已解锁 ' +
      Object.keys(S.achv).filter(function (k) { return S.achv[k]; }).length + '/' + ACHV.length +
      ' · 最高营业日 ' + (bestDay - 1) + ' · 历史最佳 ' + (YG.best(ID) || 0) + '</div>';
    for (var a = 0; a < ACHV.length; a++) ah += '<span class="badge' + (S.achv[ACHV[a].k] ? ' got' : '') + '" title="' + ACHV[a].d + '">' + (S.achv[ACHV[a].k] ? '🏅 ' : '') + ACHV[a].n + '</span>';
    $('panelAchv').innerHTML = ah;

    var pb = '';
    for (var pi = 0; pi < PIG.length; pi++) {
      var pg = PIG[pi];
      pb += '<button class="pig" data-act="pig" data-k="' + pg.k + '" style="background:' + cssHex(pg.rgb) + '"' +
        ((S.stock[pg.k] || 0) < 1 ? ' disabled' : '') + '>' + pg.n + '<small>存' + (S.stock[pg.k] || 0) + ' · ' + (pi + 1) + '</small></button>';
    }
    $('pigBtns').innerHTML = pb;
  }

  function update(dt) {
    if (S.toastT > 0) { S.toastT -= dt; if (S.toastT <= 0) $('toast').classList.remove('show'); }
    if (S.stir > 0) S.stir = Math.max(0, S.stir - dt);
    for (var s = S.splash.length - 1; s >= 0; s--) {
      var sp = S.splash[s]; sp.x += sp.vx * dt; sp.y += sp.vy * dt; sp.vy += 420 * dt; sp.life -= dt;
      if (sp.life <= 0) S.splash.splice(s, 1);
    }
    for (var cl = 0; cl < S.cloth.length; cl++) S.cloth[cl].t = Math.max(0, S.cloth[cl].t - dt * 0.02);
    if (S.phase !== 'open') return;
    var d = dt * S.speed;
    S.dayTime -= d;
    S.spawnT -= d;
    if (S.spawnT <= 0 && S.spawned < S.dayOrders && S.orders.length < parallelCap()) {
      spawnOrder(); S.spawned++;
      S.spawnT = Math.max(2.2, 6.6 - S.day * 0.28) * (0.75 + Math.random() * 0.5);
    }
    for (var i = S.orders.length - 1; i >= 0; i--) {
      S.orders[i].patience -= d;
      if (S.orders[i].patience <= 0) expireOrder(S.orders[i]);
    }
    helperTick(d);
    if (checkFail()) return;
    if (S.dayTime <= 0 || (S.spawned >= S.dayOrders && S.orders.length === 0)) { endDay(); return; }
    S.uiT += dt;
    if (S.uiT >= 0.22) { S.uiT = 0; renderUI(); }
  }

  function draw() {
    ctx.fillStyle = '#0a1610'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#16281d'; ctx.fillRect(0, 0, W, H * 0.52);
    ctx.fillStyle = 'rgba(244,201,93,.08)'; ctx.fillRect(46, 46, 150, 120);
    ctx.strokeStyle = 'rgba(244,201,93,.25)'; ctx.lineWidth = 2; ctx.strokeRect(46, 46, 150, 120);
    ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('虹染巷 · ' + S.weather.n, 56, 66);
    var rackY = 96;
    ctx.fillStyle = '#6b4a30'; ctx.fillRect(560, rackY - 12, 300, 8);
    for (var c = 0; c < S.cloth.length; c++) {
      var cx = 572 + c * 34;
      ctx.fillStyle = cssHex(S.cloth[c].c);
      ctx.fillRect(cx, rackY - 4, 26, 78 + (c % 2) * 12);
      ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.strokeRect(cx, rackY - 4, 26, 78 + (c % 2) * 12);
    }
    for (var p = 0; p < PIG.length; p++) {
      var px = 70 + p * 52, py = 265;
      ctx.fillStyle = '#3a2b1f'; ctx.fillRect(px, py, 38, 44);
      ctx.fillStyle = cssHex(PIG[p].rgb); ctx.fillRect(px + 4, py + 6, 30, 14);
      ctx.fillStyle = '#8fae9e'; ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(PIG[p].n + ' ' + (S.stock[PIG[p].k] || 0), px + 19, py + 62);
    }
    var now = performance.now() / 1000;
    var cx0 = 370, cy0 = 210, R = 92;
    ctx.fillStyle = '#2a1e16';
    ctx.beginPath(); ctx.ellipse(cx0, cy0 + 30, R + 12, R * 0.62 + 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a5a3c'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.ellipse(cx0, cy0, R, R * 0.58, 0, 0, Math.PI * 2); ctx.stroke();
    var vc = vatColor(), sel = getOrder(S.selOrder);
    var inZone = sel && deltaE(vc, mixRGB(sel.rec.need)) <= tolPerfect();
    ctx.fillStyle = cssHex(vc);
    ctx.beginPath(); ctx.ellipse(cx0, cy0, R - 4, R * 0.58 - 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 2;
    for (var w = 0; w < 3; w++) {
      var rr = (R - 16) * (0.35 + w * 0.25) + Math.sin(now * 2 + w) * 3;
      ctx.beginPath(); ctx.ellipse(cx0 + Math.sin(now + w) * 4, cy0 + Math.cos(now * 1.3 + w) * 2, rr, rr * 0.55, 0, 0, Math.PI * 2); ctx.stroke();
    }
    if (inZone) {
      ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(cx0, cy0, R + 14 + Math.sin(now * 8) * 3, (R + 14) * 0.58, 0, 0, Math.PI * 2); ctx.stroke();
    }
    if (sel) {
      var tc = mixRGB(sel.rec.need), tx = 620, ty = 265, tr = 52;
      ctx.fillStyle = '#2a1e16'; ctx.beginPath(); ctx.arc(tx, ty, tr + 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = cssHex(tc); ctx.beginPath(); ctx.arc(tx, ty, tr, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e9f7ef'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('目标 · ' + sel.rec.n, tx, ty + tr + 26);
      var d = deltaE(vc, tc), maxD = tolFair() * 1.6;
      ctx.strokeStyle = 'rgba(255,255,255,.15)'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(tx, ty, tr + 16, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = d <= tolPerfect() ? '#a3e635' : d <= tolGood() ? '#f4c95d' : '#f87171';
      ctx.beginPath(); ctx.arc(tx, ty, tr + 16, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(1 - d / maxD, 0, 1)); ctx.stroke();
    }
    for (var s = 0; s < S.splash.length; s++) {
      var sp = S.splash[s]; ctx.globalAlpha = clamp(sp.life, 0, 1);
      ctx.fillStyle = cssHex(sp.c); ctx.beginPath(); ctx.arc(sp.x, sp.y, 5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(S.phase === 'open' ? '投料调色 · 色差进入绿色光环时出缸' : '晨间备料 / 日结核账', W / 2, H - 16);
    if (S.weather.tint !== 'transparent') { ctx.fillStyle = S.weather.tint; ctx.fillRect(0, 0, W, H); }
  }

  function frame(now) {
    var dt = Math.min(.06, (now - last) / 1000); last = now;
    update(dt); draw();
    raf = requestAnimationFrame(frame);
  }

  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || t.tagName !== 'BUTTON') return;
    var act = t.getAttribute('data-act');
    if (act === 'buy') buyIng(t.getAttribute('data-k'), Number(t.getAttribute('data-q')));
    else if (act === 'open') { if (S.phase === 'shop') openShop(); else nextDay(); }
    else if (act === 'up') buyUpgrade(t.getAttribute('data-k'));
    else if (act === 'rec') research(t.getAttribute('data-k'));
    else if (act === 'sel') selectOrder(Number(t.getAttribute('data-id')));
    else if (act === 'pig') addPig(t.getAttribute('data-k'));
    else return;
    renderUI();
  });
  document.querySelectorAll('.tab').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      ['buy', 'up', 'recipe', 'achv'].forEach(function (k) {
        $('panel' + k.charAt(0).toUpperCase() + k.slice(1)).classList.toggle('hidden', k !== b.getAttribute('data-tab'));
      });
    });
  });
  $('pullBtn').addEventListener('click', pullVat);
  $('dumpBtn').addEventListener('click', dumpVat);
  $('ovAgain').addEventListener('click', function () { YG.click(); nextDay(); });
  $('newBtn').addEventListener('click', function () { YG.click(); startNew(); });
  $('speedBtn').addEventListener('click', function () {
    S.speed = S.speed === 1 ? 2 : 1; this.textContent = '⏩ ' + S.speed + '× 速度'; sfx('click');
  });
  $('soundBtn').addEventListener('click', function () {
    var on = YG.toggleSound(); this.textContent = on ? '🔊 音效开' : '🔇 音效关';
  });
  window.addEventListener('keydown', function (e) {
    if (S.phase === 'idle' && e.key === 'Enter') { startNew(); return; }
    if (S.phase === 'open') {
      var kmap = { '1': 'r', '2': 'y', '3': 'b', '4': 'w', '5': 'k' };
      if (kmap[e.key]) { addPig(kmap[e.key]); return; }
      if (e.code === 'Space') { e.preventDefault(); pullVat(); return; }
      if (e.key === 'Backspace') { e.preventDefault(); dumpVat(); }
    }
  });

  rollMorning();
  renderUI();
  draw();
  raf = requestAnimationFrame(frame);
})();
