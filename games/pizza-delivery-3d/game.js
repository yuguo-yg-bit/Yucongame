/* 窑炉与街巷 · 披萨速递：采购 / 火候 / 配送 / 升级 的店铺经营模拟 */
(function () {
  'use strict';
  var ID = 'pizza-delivery-3d';
  var $ = function (id) { return document.getElementById(id); };

  var ING = [
    { k: 'dough', n: '面团', base: 4 },
    { k: 'sauce', n: '番茄酱', base: 3 },
    { k: 'cheese', n: '芝士', base: 5 },
    { k: 'sausage', n: '香肠', base: 5 },
    { k: 'mushroom', n: '蘑菇', base: 4 },
    { k: 'chili', n: '辣椒', base: 3 }
  ];
  var RECIPES = [
    { k: 'margherita', n: '玛格丽特', need: { dough: 1, sauce: 1, cheese: 1 }, price: 36, cost: 0, icon: '🍅' },
    { k: 'sausage', n: '香肠浓香', need: { dough: 1, sauce: 1, cheese: 1, sausage: 1 }, price: 48, cost: 0, icon: '🍖' },
    { k: 'garden', n: '田园时蔬', need: { dough: 1, sauce: 1, cheese: 1, mushroom: 1, chili: 1 }, price: 56, cost: 90, icon: '🥬' },
    { k: 'double', n: '双倍芝士', need: { dough: 1, sauce: 1, cheese: 2 }, price: 54, cost: 130, icon: '🧀' },
    { k: 'spicy', n: '辣火鸡', need: { dough: 1, sauce: 1, cheese: 1, sausage: 1, chili: 1 }, price: 66, cost: 185, icon: '🌶' },
    { k: 'signature', n: '月桂招牌', need: { dough: 1, sauce: 1, cheese: 2, sausage: 1, mushroom: 1, chili: 1 }, price: 88, cost: 250, icon: '👑' }
  ];
  var DISTRICTS = [
    { n: '月桂巷口', x: -9, z: -6, color: '#d97757', km: 1 },
    { n: '钟楼公寓', x: 9, z: -7, color: '#7dd3fc', km: 2 },
    { n: '织布工坊', x: -10, z: 6, color: '#c084fc', km: 3 },
    { n: '青石学堂', x: 10, z: 7, color: '#facc15', km: 4 },
    { n: '老码头', x: 0, z: 13, color: '#38bdf8', km: 5 },
    { n: '济世医院', x: -13, z: 0, color: '#f472b6', km: 6 }
  ];
  var UPGRADES = [
    { k: 'oven', n: '砖窑扩建', desc: '炉位 2→3→4，完美火候区加宽、烤制更快', max: 2, cost: [110, 220] },
    { k: 'scooter', n: '电驴改装', desc: '每级配送速度 +18%', max: 3, cost: [80, 150, 240] },
    { k: 'box', n: '保温箱', desc: '每级送达小费 +8%', max: 3, cost: [70, 130, 210] },
    { k: 'prep', n: '备料台', desc: '每级采购价 −6%，开局多赠基础原料', max: 3, cost: [90, 160, 250] },
    { k: 'sign', n: '霓虹招牌', desc: '每级订单报酬 +10%，口碑恢复更快', max: 3, cost: [100, 180, 280] },
    { k: 'helper', n: '雇佣学徒', desc: '每名学徒每日自动完成 1 单（工资 ¥18/日）', max: 2, cost: [140, 260] },
    { k: 'van', n: '双单配送', desc: '解锁第 2 辆配送车，可同时送 2 单', max: 1, cost: [260] },
    { k: 'fridge', n: '冷链仓', desc: '日结原料损耗减半', max: 1, cost: [170] }
  ];
  var ACHV = [
    { k: 'perfect1', n: '火候初成', d: '首次完美出炉' },
    { k: 'combo10', n: '十连准时', d: '达成 10 连准时送达' },
    { k: 'noloss', n: '颗粒归仓', d: '单日原料零损耗结算' },
    { k: 'allrecipe', n: '月桂全席', d: '研发全部 6 种配方' },
    { k: 'maxoven', n: '四窑齐燃', d: '窑炉升至满级' },
    { k: 'rich', n: '日进斗金', d: '单日营收达到 ¥400' },
    { k: 'fame', n: '有口皆碑', d: '口碑达到 90' },
    { k: 'day6', n: '巷口名店', d: '完成第 6 个营业日' },
    { k: 'day12', n: '全城名店', d: '完成第 12 个营业日' },
    { k: 'storm', n: '暴雨夜骑士', d: '第 12 日暴雨夜零延误' }
  ];
  var DAYS = 12;
  var WEATHER = [
    { n: '晴', spd: 1.0, tint: 'transparent' },
    { n: '小雨', spd: 0.92, tint: 'rgba(56,189,248,.07)' },
    { n: '阵雨', spd: 0.82, tint: 'rgba(56,189,248,.13)' },
    { n: '晨雾', spd: 0.86, tint: 'rgba(203,213,225,.11)' },
    { n: '暴雨', spd: 0.72, tint: 'rgba(30,64,175,.22)' },
    { n: '暴雨夜', spd: 0.68, tint: 'rgba(10,18,60,.42)' }
  ];

  function load(k, def) {
    try { var v = localStorage.getItem('yuconfin_pz_' + k); return v ? JSON.parse(v) : def; } catch (e) { return def; }
  }
  function save(k, v) { try { localStorage.setItem('yuconfin_pz_' + k, JSON.stringify(v)); } catch (e) {} }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function fmtNeed(need) {
    var out = [];
    for (var i = 0; i < ING.length; i++) if (need[ING[i].k]) out.push(ING[i].n + '×' + need[ING[i].k]);
    return out.join(' · ');
  }
  function upCost(u, lv) { return u.cost[lv] || 9999; }

  var S = {
    phase: 'idle', day: 1, cash: 180, rep: 60, score: 0, combo: 0, bestCombo: 0,
    streak: 0, speed: 1, time: 0, dayTime: 0, dayTotal: 0, spawnT: 0, spawned: 0, dayOrders: 0,
    delivered: 0, ontime: 0, revenue: 0, perfects: 0, mistakes: 0, helperUsed: 0, helperT: 0,
    stock: {}, prices: {}, news: '', weather: WEATHER[0],
    orders: [], ovens: [], deliveries: [], nextId: 1, up: {}, recipes: {}, achv: {},
    log: [], toastT: 0, uiT: 0, lastDayStat: null
  };
  S.up = load('up', {});
  S.recipes = load('rec', { margherita: true, sausage: true });
  S.achv = load('achv', {});
  if (!S.recipes.margherita) S.recipes.margherita = true;
  if (!S.recipes.sausage) S.recipes.sausage = true;
  var bestDay = load('day', 1);

  var cv = $('cv'), r = null, glOK = false;
  try { r = new M3D.Renderer(cv); glOK = !!(r && !r.glError); } catch (e) { glOK = false; }
  function resize() {
    var w = cv.clientWidth || 900;
    cv.width = Math.min(1200, Math.round(w * Math.min(2, window.devicePixelRatio || 1)));
    cv.height = Math.round(cv.width * 500 / 900);
  }
  window.addEventListener('resize', resize);
  resize();

  function say(html) {
    S.log.unshift(html);
    if (S.log.length > 30) S.log.pop();
    var el = $('log'); if (el) el.innerHTML = S.log.map(function (x) { return '<div>' + x + '</div>'; }).join('');
  }
  function toast(text) {
    var t = $('toast'); if (!t) return;
    t.textContent = text; t.classList.add('show'); S.toastT = 1.7;
  }
  function popCombo() {
    var c = $('comboPop'); if (!c) return;
    c.textContent = '×' + (1 + Math.min(1.5, S.combo * 0.15)).toFixed(2) + ' 连击 ' + S.combo;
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
    var base = S.prices[k] || ING[0].base;
    return Math.max(1, Math.round(base * (1 - (S.up.prep || 0) * 0.06)));
  }
  function recipeById(k) { for (var i = 0; i < RECIPES.length; i++) if (RECIPES[i].k === k) return RECIPES[i]; return RECIPES[0]; }
  function canMake(rec) {
    var need = rec.need;
    for (var k in need) if ((S.stock[k] || 0) < need[k]) return false;
    return true;
  }
  function consume(rec) {
    for (var k in rec.need) S.stock[k] = (S.stock[k] || 0) - rec.need[k];
  }
  function ovenCount() { return 2 + (S.up.oven || 0); }
  function ovenDur() { return Math.max(2.6, 4.7 - (S.up.oven || 0) * 0.55); }
  function heatZone() {
    var w = 0.22 + (S.up.oven || 0) * 0.06;
    return [0.72 - w / 2, 0.72 + w / 2];
  }
  function freeOven() {
    for (var i = 0; i < ovenCount(); i++) {
      var used = false;
      for (var j = 0; j < S.ovens.length; j++) if (S.ovens[j].slot === i) used = true;
      if (!used) return i;
    }
    return -1;
  }
  function weatherFor(day) {
    if (day === 12) return WEATHER[5];
    if (day >= 10) return WEATHER[4];
    if (day >= 7) return WEATHER[3];
    if (day >= 4) return (day % 2 === 0 ? WEATHER[2] : WEATHER[1]);
    return (day === 3 ? WEATHER[1] : WEATHER[0]);
  }
  function dayOrderCount(day) { return day === 12 ? 18 : Math.min(16, 4 + day); }
  function dayLimit(day) { return day === 12 ? 112 : 68 + day * 3; }
  function makeNews() {
    var up = [], down = [];
    for (var i = 0; i < ING.length; i++) {
      var k = ING[i].k;
      var f = 0.72 + Math.random() * 0.68;
      if (S.day >= 10 && k === 'cheese') f += 0.18;
      S.prices[k] = Math.round(ING[i].base * f);
      if (S.prices[k] > ING[i].base * 1.2) up.push(ING[i].n);
      if (S.prices[k] < ING[i].base * 0.82) down.push(ING[i].n);
    }
    var txt = '早报：';
    if (up.length) txt += up.join('、') + '涨价 ';
    if (down.length) txt += (up.length ? '；' : '') + down.join('、') + '降价';
    if (!up.length && !down.length) txt += '原料行情平稳';
    return txt;
  }

  function startNew() {
    S.phase = 'shop'; S.day = 1; S.cash = 180; S.rep = 60; S.score = 0;
    S.combo = 0; S.bestCombo = 0; S.streak = 0; S.speed = 1;
    S.orders = []; S.ovens = []; S.deliveries = []; S.nextId = 1; S.log = [];
    S.up = load('up', {}); S.recipes = load('rec', { margherita: true, sausage: true }); S.achv = load('achv', {});
    for (var i = 0; i < ING.length; i++) S.stock[ING[i].k] = 3 + (S.up.prep || 0) * 2;
    $('speedBtn').textContent = '⏩ 1× 速度';
    $('overlay').classList.add('hidden');
    say('<b>月桂窑重新开火。</b> 先按今日行情采购原料，再点「开门营业」。');
    beginDay();
  }
  function beginDay() {
    $('overlay').classList.add('hidden');
    S.phase = 'shop'; S.weather = weatherFor(S.day);
    S.news = makeNews();
    S.dayTime = dayLimit(S.day); S.dayTotal = S.dayTime;
    S.spawnT = 1.2; S.spawned = 0; S.dayOrders = dayOrderCount(S.day);
    S.delivered = 0; S.ontime = 0; S.revenue = 0; S.perfects = 0; S.mistakes = 0;
    S.helperUsed = 0; S.helperT = 0;
    S.orders = []; S.ovens = []; S.deliveries = []; S.combo = 0;
    $('weatherTint').style.background = S.weather.tint;
    say('<b>第 ' + S.day + ' 日 · ' + S.weather.n + '</b>　' + S.news + '　今日预计 ' + S.dayOrders + ' 单');
    renderUI();
  }
  function openShop() {
    if (S.phase !== 'shop') return;
    S.phase = 'open';
    sfx('good'); toast('🔔 开门营业！');
    say('卷帘门升起，第一批街坊正在走来……');
    var helpers = S.up.helper || 0;
    if (helpers > 0) say('学徒已到岗：每日自动完成 ' + helpers + ' 单（日结工资 ¥' + helpers * 18 + '）');
    renderUI();
  }
  function buyIng(k, qty) {
    if (S.phase !== 'shop') { toast('只能在晨间采购时段进货'); return; }
    var cost = buyPrice(k) * qty;
    if (S.cash < cost) { sfx('bad'); toast('现金不足'); return; }
    S.cash -= cost; S.stock[k] = (S.stock[k] || 0) + qty;
    sfx('coin'); renderUI();
  }
  function buyUpgrade(k) {
    var u = null; for (var i = 0; i < UPGRADES.length; i++) if (UPGRADES[i].k === k) u = UPGRADES[i];
    if (!u) return;
    var lv = S.up[k] || 0;
    if (lv >= u.max) return;
    var c = upCost(u, lv);
    if (S.cash < c) { sfx('bad'); toast('现金不足，需要 ¥' + c); return; }
    S.cash -= c; S.up[k] = lv + 1; save('up', S.up);
    sfx('perfect'); toast('🔧 ' + u.n + ' Lv.' + (lv + 1));
    say('升级 <b>' + u.n + ' Lv.' + (lv + 1) + '</b> −¥' + c);
    if (k === 'oven' && (S.up.oven || 0) >= 2) grantAchv('maxoven');
    renderUI();
  }
  function research(k) {
    var rec = recipeById(k);
    if (S.recipes[k] || typeof rec.cost !== 'number') return;
    if (S.cash < rec.cost) { sfx('bad'); toast('研发需要 ¥' + rec.cost); return; }
    S.cash -= rec.cost; S.recipes[k] = true; save('rec', S.recipes);
    sfx('perfect'); toast('📖 学会新配方：' + rec.n);
    say('研发成功 <b>' + rec.icon + ' ' + rec.n + '</b> −¥' + rec.cost + '，后续订单可能出现');
    var all = true; for (var i = 0; i < RECIPES.length; i++) if (!S.recipes[RECIPES[i].k]) all = false;
    if (all) grantAchv('allrecipe');
    renderUI();
  }
  function spawnOrder() {
    var pool = [];
    for (var i = 0; i < RECIPES.length; i++) if (S.recipes[RECIPES[i].k]) pool.push(RECIPES[i]);
    var rec = pool[Math.floor(Math.random() * pool.length)];
    var maxD = Math.min(DISTRICTS.length, 2 + Math.floor(S.day / 2) + (S.day === 12 ? 2 : 0));
    var d = Math.floor(Math.random() * maxD);
    var baseTime = Math.max(34, 72 - S.day * 2.6) + d * 3;
    var rush = S.day >= 4 && Math.random() < 0.22;
    var pay = Math.round(rec.price * (1 + (S.up.sign || 0) * 0.1) * (rush ? 1.28 : 1) + d * 3);
    S.orders.push({
      id: S.nextId++, rec: rec, d: d, timeMax: baseTime, timeLeft: baseTime,
      pay: pay, rush: rush, status: 'wait', heat: 0, quality: 1, slot: -1,
      prog: 0, emergy: (S.day === 12 && d >= 4 && rush)
    });
  }
  function getOrder(id) {
    for (var i = 0; i < S.orders.length; i++) if (S.orders[i].id === id) return S.orders[i];
    return null;
  }
  function takeOrder(id) {
    if (S.phase !== 'open') return;
    var o = getOrder(id);
    if (!o || o.status !== 'wait') return;
    var slot = freeOven();
    if (slot < 0) { sfx('bad'); toast('窑炉已满，先出炉或升级砖窑'); return; }
    if (!canMake(o.rec)) { sfx('bad'); toast('原料不足：' + fmtNeed(o.rec.need)); return; }
    consume(o.rec);
    o.status = 'baking'; o.slot = slot; o.heat = 0;
    S.ovens.push({ slot: slot, id: o.id, heat: 0, dur: ovenDur() });
    sfx('click'); renderUI();
  }
  function pullOven(slot) {
    var idx = -1; for (var i = 0; i < S.ovens.length; i++) if (S.ovens[i].slot === slot) idx = i;
    if (idx < 0) return;
    var ov = S.ovens[idx], o = getOrder(ov.id);
    S.ovens.splice(idx, 1);
    if (!o) return;
    var z = heatZone();
    if (ov.heat >= z[0] && ov.heat <= z[1]) {
      o.quality = 1.25; S.perfects++; grantAchv('perfect1');
      sfx('perfect'); toast('✨ 完美火候！品质 ×1.25');
      say('窑炉 ' + (slot + 1) + '：<b>完美出炉</b> ' + o.rec.n);
    } else if (ov.heat > z[1] && ov.heat < 0.97) {
      o.quality = 1.0; sfx('good'); toast('👍 火候良好');
    } else if (ov.heat >= 0.97) {
      o.quality = 0.55; S.mistakes++; S.rep = Math.max(0, S.rep - 3);
      sfx('bad'); toast('🔥 烤焦了！口碑 −3');
      say('窑炉 ' + (slot + 1) + '：<b>烤焦</b> ' + o.rec.n + '，口碑 −3');
    } else {
      o.quality = 0.55; S.mistakes++; S.rep = Math.max(0, S.rep - 2);
      sfx('bad'); toast('🫓 夹生了！口碑 −2');
      say('窑炉 ' + (slot + 1) + '：<b>夹生</b> ' + o.rec.n + '，口碑 −2');
    }
    o.status = 'ready';
    renderUI();
  }
  function dispatch(id) {
    if (S.phase !== 'open') return;
    var maxDel = 1 + (S.up.van || 0);
    if (S.deliveries.length >= maxDel) { sfx('bad'); toast('配送车全部在外，等一趟回来'); return; }
    var o = getOrder(id);
    if (!o || o.status !== 'ready') return;
    o.status = 'delivering'; o.prog = 0;
    var travel = 4.2 + DISTRICTS[o.d].km * 1.45;
    S.deliveries.push({ id: o.id, travel: travel, prog: 0 });
    sfx('click'); toast('🛵 已出发 → ' + DISTRICTS[o.d].n);
    renderUI();
  }
  function sprint() {
    if (S.phase !== 'open' || !S.deliveries.length) return;
    S.deliveries[0].prog += 0.18;
    S.orders.forEach(function (o) { if (o.id === S.deliveries[0].id) o.prog = clamp(S.deliveries[0].prog, 0, 1); });
    sfx('note'); toast('⚡ 冲刺！+18% 路程');
  }
  function finishDelivery(d) {
    var o = getOrder(d.id);
    if (!o) return;
    var ontime = o.timeLeft > 0;
    var ratio = clamp(o.timeLeft / o.timeMax, 0, 1);
    var mult = 1 + Math.min(1.5, S.combo * 0.15);
    var tip = ontime ? Math.round(o.pay * ratio * (0.4 + (S.up.box || 0) * 0.08) * mult) : 0;
    var earn = Math.round(o.pay * o.quality) + tip;
    S.cash += earn; S.revenue += earn; S.delivered++;
    if (ontime) { S.ontime++; S.combo++; S.bestCombo = Math.max(S.bestCombo, S.combo); popCombo(); }
    else { S.combo = 0; S.rep = Math.max(0, S.rep - 4); }
    S.rep = clamp(S.rep + (o.quality >= 1.2 ? 2 : (o.quality >= 1 ? 1 : -2)) + (S.up.sign || 0) * 0.3, 0, 100);
    addScore(earn * 2 + (ontime ? 35 : 0) + (o.quality >= 1.2 ? 30 : 0));
    sfx(ontime ? 'coin' : 'bad');
    say((ontime ? '✅ 准时送达 ' : '⏰ 超时送达 ') + '<b>' + DISTRICTS[o.d].n + '</b> ' + o.rec.n +
      ' +¥' + earn + (tip ? '（含小费 ¥' + tip + '）' : '') + (S.combo >= 2 ? ' · ' + S.combo + ' 连击' : ''));
    if (S.combo >= 10) grantAchv('combo10');
    if (S.rep >= 90) grantAchv('fame');
    o.status = 'done';
  }
  function expireOrder(o) {
    o.status = 'expired'; S.combo = 0; S.rep = Math.max(0, S.rep - 5); S.mistakes++;
    sfx('bad'); toast('⏰ 订单超时！口碑 −5');
    say('❌ <b>订单超时</b>：' + DISTRICTS[o.d].n + ' · ' + o.rec.n + '，口碑 −5');
  }
  function showOverlay(title, html, btn) {
    $('ovTitle').textContent = title;
    $('ovText').innerHTML = html;
    $('ovAgain').textContent = btn;
    $('overlay').classList.remove('hidden');
    renderUI();
  }
  function checkFail() {
    if (S.cash < 0 || S.rep < 20) {
      S.phase = 'over';
      showOverlay('🛑 月桂窑停业', '第 ' + S.day + ' 日经营失败：' +
        (S.cash < 0 ? '现金断裂' : '口碑跌破 20') + '。<br>本局得分 ' + S.score +
        '，最佳 ' + (YG.best(ID) || 0) + '。已解锁的升级与配方会保留，改日重开。', '重开新店');
      return true;
    }
    return false;
  }
  function endDay() {
    if (S.phase !== 'open') return;
    S.phase = 'dayend';
    for (var i = 0; i < S.orders.length; i++) {
      var o = S.orders[i];
      if (o.status !== 'done' && o.status !== 'expired') { o.status = 'expired'; S.rep = Math.max(0, S.rep - 3); }
    }
    var lossRate = (S.up.fridge || 0) ? 0.17 : 0.35;
    var loss = 0;
    for (var j = 0; j < ING.length; j++) loss += Math.round((S.stock[ING[j].k] || 0) * (S.prices[ING[j].k] || ING[j].base) * lossRate);
    var rent = 35 + S.day * 4, wage = (S.up.helper || 0) * 18;
    S.cash -= (rent + wage + loss);
    var target = 90 + S.day * 26;
    var rate = S.dayOrders ? S.ontime / S.dayOrders : 0;
    var star = (S.revenue >= target * 1.25 && rate >= 0.75) ? 3 : (S.revenue >= target ? 2 : 1);
    var bonus = star === 3 ? 60 : (star === 2 ? 25 : 0);
    S.cash += bonus;
    if (S.revenue >= target * 1.1 && rate >= 0.8) S.streak++; else S.streak = 0;
    var streakBonus = (S.streak === 3 ? 40 : (S.streak === 5 ? 90 : (S.streak >= 8 ? 180 : 0)));
    S.cash += streakBonus;
    addScore(star * 80 + streakBonus);
    if (loss === 0) grantAchv('noloss');
    if (S.revenue >= 400) grantAchv('rich');
    if (S.day >= 6) grantAchv('day6');
    if (S.day === 12 && S.ontime === S.dayOrders) grantAchv('storm');
    if (S.day >= bestDay) { bestDay = S.day; save('day', bestDay); }
    S.lastDayStat = { star: star, revenue: S.revenue, ontime: S.ontime, total: S.dayOrders, rent: rent, wage: wage, loss: loss, bonus: bonus + streakBonus };
    if (checkFail()) return;
    if (S.day >= DAYS) {
      S.phase = 'win'; grantAchv('day12');
      showOverlay('🏆 月桂窑 · 全城名店', '你撑过了 12 个营业日与暴雨夜！<br>最终得分 <b>' + S.score + '</b> · 现金 ¥' + S.cash +
        ' · 口碑 ' + Math.round(S.rep) + ' · 最高连击 ' + S.bestCombo, '再开一局');
      return;
    }
    var st = S.lastDayStat;
    showOverlay('📊 第 ' + S.day + ' 日结算 ' + new Array(st.star + 1).join('⭐'),
      '营收 ¥' + st.revenue + ' · 准时 ' + st.ontime + '/' + st.total +
      '<br>租金 −¥' + st.rent + ' · 工资 −¥' + st.wage + ' · 损耗 −¥' + st.loss +
      '<br>星级与连胜奖金 +¥' + st.bonus + ' · 现有现金 ¥' + S.cash +
      '<br><span style="color:#a3e635">第 ' + (S.day + 1) + ' 日行情即将公布</span>', '进入第 ' + (S.day + 1) + ' 日');
  }
  function nextDay() {
    if (S.phase === 'dayend') { S.day++; beginDay(); }
    else if (S.phase === 'over' || S.phase === 'win' || S.phase === 'idle') startNew();
  }

  function helperTick(dt) {
    var helpers = S.up.helper || 0;
    if (helpers <= 0 || S.helperUsed >= helpers) return;
    S.helperT -= dt;
    if (S.helperT > 0) return;
    S.helperT = 4.0;
    for (var a = 0; a < S.orders.length; a++) {
      var ao = S.orders[a];
      if (ao.status === 'wait') {
        ao.status = 'done'; S.helperUsed++;
        var earn = Math.round(ao.pay * 0.65);
        S.cash += earn; S.revenue += earn; S.delivered++;
        addScore(earn);
        say('👦 学徒代送 <b>' + DISTRICTS[ao.d].n + '</b> +¥' + earn);
        break;
      }
    }
  }

  function update(dt) {
    if (S.toastT > 0) { S.toastT -= dt; if (S.toastT <= 0) $('toast').classList.remove('show'); }
    if (S.phase !== 'open') return;
    var d = dt * S.speed;
    S.dayTime -= d;
    S.spawnT -= d;
    if (S.spawnT <= 0 && S.spawned < S.dayOrders) {
      spawnOrder(); S.spawned++;
      var gap = Math.max(2.6, 7.4 - S.day * 0.34);
      S.spawnT = gap * (0.75 + Math.random() * 0.5);
    }
    for (var i = 0; i < S.orders.length; i++) {
      var o = S.orders[i];
      if (o.status === 'wait' || o.status === 'baking' || o.status === 'ready') {
        o.timeLeft -= d;
        if (o.timeLeft <= 0) expireOrder(o);
      }
    }
    for (var j = S.ovens.length - 1; j >= 0; j--) {
      var ov = S.ovens[j];
      ov.heat += d / ov.dur;
      var oo = getOrder(ov.id); if (oo) oo.heat = ov.heat;
      if (ov.heat >= 1.13) {
        S.ovens.splice(j, 1);
        if (oo) { oo.quality = 0.55; oo.status = 'ready'; S.mistakes++; S.rep = Math.max(0, S.rep - 3); sfx('bad'); toast('🔥 窑炉 ' + (ov.slot + 1) + ' 烤焦了！'); }
      }
    }
    for (var p = S.deliveries.length - 1; p >= 0; p--) {
      var del = S.deliveries[p];
      del.prog += d / del.travel * (1 + (S.up.scooter || 0) * 0.18) * S.weather.spd;
      var dord = getOrder(del.id); if (dord) dord.prog = clamp(del.prog, 0, 1);
      if (del.prog >= 1) { finishDelivery(del); S.deliveries.splice(p, 1); }
    }
    helperTick(d);
    S.orders = S.orders.filter(function (x) { return x.status !== 'done' && x.status !== 'expired'; });
    if (checkFail()) return;
    if (S.dayTime <= 0 || (S.spawned >= S.dayOrders && S.orders.length === 0)) { endDay(); return; }
    S.uiT += dt;
    if (S.uiT >= 0.22) { S.uiT = 0; renderUI(); }
  }

  function renderUI() {
    $('cash').textContent = '¥' + Math.round(S.cash);
    $('rep').textContent = Math.round(S.rep);
    $('extra').textContent = S.day + '/' + DAYS;
    $('best').textContent = YG.best(ID) || '--';
    $('ovenHint').textContent = ovenCount() + ' 座 · ' + S.weather.n;
    var hud = '第 ' + S.day + '/' + DAYS + ' 日 · ' + S.weather.n + ' · ' +
      (S.phase === 'shop' ? '晨间采购' : (S.phase === 'open' ? '营业中 剩余 ' + Math.ceil(S.dayTime) + 's' : (S.phase === 'dayend' ? '日结' : '停业'))) +
      ' · 现金 ¥' + Math.round(S.cash) + ' · 口碑 ' + Math.round(S.rep) +
      ' · 连击 ' + S.combo + '（×' + (1 + Math.min(1.5, S.combo * 0.15)).toFixed(2) + '）' +
      ' · 今日 ' + S.delivered + '/' + S.dayOrders + ' 单' + (S.news ? '　｜　' + S.news : '');
    $('hudline').textContent = hud;

    var oh = '';
    var active = S.orders.filter(function (o) { return o.status === 'wait'; }).length;
    $('orderHint').textContent = '待接 ' + active + ' · 已送 ' + S.delivered + '/' + S.dayOrders;
    if (!S.orders.length) oh = '<div style="color:var(--muted);font-size:12px;padding:10px 0">' + (S.phase === 'shop' ? '采购后点「开门营业」开始接单' : '等待下一张订单……') + '</div>';
    for (var i = 0; i < S.orders.length; i++) {
      var o = S.orders[i], d = DISTRICTS[o.d];
      var urgent = (o.status === 'wait' || o.status === 'baking' || o.status === 'ready') && o.timeLeft < 15;
      var label = o.status === 'wait' ? '待接单' : (o.status === 'baking' ? '烘焙中' : (o.status === 'ready' ? '待派送' : '在途 ' + Math.round(o.prog * 100) + '%'));
      var btn = '';
      if (S.phase === 'open') {
        if (o.status === 'wait') btn = '<button class="mini" data-act="take" data-id="' + o.id + '">接单进炉</button>';
        else if (o.status === 'ready') btn = '<button class="mini gold" data-act="send" data-id="' + o.id + '">🛵 派送</button>';
        else if (o.status === 'delivering') btn = '<button class="mini" data-act="sprint">⚡ 冲刺</button>';
      }
      oh += '<div class="order' + (urgent ? ' urgent' : '') + '">' +
        '<div class="top"><span>' + o.rec.icon + ' ' + o.rec.n + (o.rush ? ' <span style="color:var(--gold)">加急</span>' : '') +
        (o.emergy ? ' <span style="color:#f87171">急救</span>' : '') + '</span><span style="color:var(--gold)">¥' + o.pay + '</span></div>' +
        '<div class="meta">📍 ' + d.n + '（' + d.km + ' 街区） · ' + fmtNeed(o.rec.need) + '</div>' +
        '<div class="bar bar-t"><i style="width:' + clamp(o.timeLeft / o.timeMax * 100, 0, 100) + '%;background:' + (urgent ? '#f87171' : 'var(--lime)') + '"></i></div>' +
        '<div class="row2"><span style="color:var(--muted);font-size:11px">剩余 ' + Math.max(0, Math.ceil(o.timeLeft)) + 's · ' + label + '</span>' + btn + '</div></div>';
    }
    $('orderList').innerHTML = oh;

    var ovh = '', z = heatZone();
    for (var s = 0; s < ovenCount(); s++) {
      var found = null;
      for (var t = 0; t < S.ovens.length; t++) if (S.ovens[t].slot === s) found = S.ovens[t];
      if (!found) {
        ovh += '<div class="item"><span>🔥 窑炉 ' + (s + 1) + '</span><b style="color:var(--muted)">空闲</b></div>';
      } else {
        var inZone = found.heat >= z[0] && found.heat <= z[1];
        var ord = getOrder(found.id);
        ovh += '<div class="order">' +
          '<div class="top"><span>🔥 窑炉 ' + (s + 1) + ' · ' + (ord ? ord.rec.n : '出炉中') + '</span><span style="color:' + (inZone ? 'var(--lime)' : 'var(--gold)') + '">' + (inZone ? '完美火候！' : Math.round(found.heat * 100) + '%') + '</span></div>' +
          '<div class="bar heat"><div class="zone" style="left:' + (z[0] * 100) + '%;width:' + ((z[1] - z[0]) * 100) + '%"></div><i style="width:' + Math.min(100, found.heat * 100) + '%"></i></div>' +
          '<div class="row2"><span style="font-size:11px;color:var(--muted)">绿色区间点「出炉」得 ×1.25</span>' +
          '<button class="mini gold" data-act="pull" data-slot="' + s + '">出炉</button></div></div>';
      }
    }
    $('ovenList').innerHTML = ovh;

    var bh = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">' + S.news + ' · 现金 ¥' + Math.round(S.cash) + '</div>';
    for (var q = 0; q < ING.length; q++) {
      var g = ING[q], upFlag = (S.prices[g.k] || g.base) > g.base * 1.15, dnFlag = (S.prices[g.k] || g.base) < g.base * 0.85;
      bh += '<div class="ingrow"><span>' + g.n + ' <b style="color:' + (upFlag ? '#f87171' : dnFlag ? '#a3e635' : 'var(--gold)') + '">¥' + buyPrice(g.k) +
        (upFlag ? '↑' : dnFlag ? '↓' : '') + '</b> · 库存 ' + (S.stock[g.k] || 0) + '</span>' +
        '<span class="row2"><button class="mini" data-act="buy" data-k="' + g.k + '" data-q="1">+1</button>' +
        '<button class="mini" data-act="buy" data-k="' + g.k + '" data-q="5">+5</button></span></div>';
    }
    bh += '<div class="row" style="margin-top:10px"><button class="gbtn primary" data-act="open">' +
      (S.phase === 'shop' ? '🔔 开门营业' : (S.phase === 'open' ? '营业中…' : '进入下一日')) + '</button></div>';
    $('panelBuy').innerHTML = bh;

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
      var rc = RECIPES[rr], owned = !!S.recipes[rc.k];
      rh += '<div class="item"><span><b style="color:var(--soft)">' + rc.icon + ' ' + rc.n + '</b> · 售价 ¥' + rc.price +
        '<br><span style="color:var(--muted);font-size:10px">' + fmtNeed(rc.need) + '</span></span>' +
        (owned ? '<b style="color:var(--lime)">已掌握</b>' : '<button class="mini gold" data-act="rec" data-k="' + rc.k + '">研发 ¥' + rc.cost + '</button>') + '</div>';
    }
    $('panelRecipe').innerHTML = rh;

    var ah = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">已解锁 ' +
      Object.keys(S.achv).filter(function (k) { return S.achv[k]; }).length + '/' + ACHV.length +
      ' · 最高营业日 ' + bestDay + ' · 历史最佳 ' + (YG.best(ID) || 0) + '</div><div id="achv">';
    for (var a = 0; a < ACHV.length; a++) ah += '<span class="badge' + (S.achv[ACHV[a].k] ? ' got' : '') + '" title="' + ACHV[a].d + '">' + (S.achv[ACHV[a].k] ? '🏅 ' : '') + ACHV[a].n + '</span>';
    ah += '</div>';
    $('panelAchv').innerHTML = ah;
  }

  function drawScene() {
    if (!glOK || !r) return;
    var night = S.weather.n === '暴雨夜';
    r.begin([0, 25, 23], [0, 0, 0], 54, 34, 92);
    r.draw('plane', { pos: [0, -.06, 0], scl: [42, 1, 42], color: night ? '#101d1c' : '#1d3a2a' });
    r.draw('box', { pos: [0, .01, 0], scl: [2.4, .02, 36], color: '#35483f' });
    r.draw('box', { pos: [0, .01, 0], scl: [36, .02, 2.4], color: '#35483f' });
    for (var g = -16; g <= 16; g += 4) {
      r.draw('box', { pos: [g, .015, 0], scl: [.06, .02, 2.4], color: '#9fb5a8', alpha: .35 });
      r.draw('box', { pos: [0, .015, g], scl: [2.4, .02, .06], color: '#9fb5a8', alpha: .35 });
    }
    r.push(); r.translate(0, 0, -1.4);
    M3D.models.building(r, { color: (S.up.oven || 0) >= 2 ? '#f0804a' : '#cf6e47', h: 3.1 + (S.up.sign || 0) * .35 });
    r.draw('box', { pos: [0, 2.1, -1.18], scl: [1.5, .35, .12], color: '#f4c95d', emis: .5 });
    r.draw('cyl', { pos: [.85, 4.1, .4], scl: [.28, 1.6, .28], color: '#5b3c2c' });
    r.draw('sphere', { pos: [.85, 5.0, .4], scl: [.6, .5, .6], color: '#f59e0b', emis: .55, alpha: .55 });
    r.pop();
    var now = performance.now() / 1000;
    for (var i = 0; i < DISTRICTS.length; i++) {
      var d = DISTRICTS[i], active = false;
      for (var j = 0; j < S.orders.length; j++) if (S.orders[j].d === i && S.orders[j].status !== 'done') active = true;
      var unlocked = i < Math.min(DISTRICTS.length, 2 + Math.floor(S.day / 2) + (S.day === 12 ? 2 : 0));
      r.push(); r.translate(d.x, 0, d.z);
      M3D.models.building(r, { color: unlocked ? d.color : '#334a40', h: 2.2 + (i % 3) * .6 });
      if (active) {
        r.draw('torus', { pos: [0, .12, 0], scl: [2.1 + Math.sin(now * 5) * .15, 2.1, 2.1], color: '#f4c95d', emis: .6, rx: Math.PI / 2 });
        M3D.models.ring(r, { color: '#f4c95d' });
      }
      r.pop();
    }
    for (var c = 0; c < 3; c++) {
      var t = (now * (1.7 + c * .23) + c * 10) % 34 - 17;
      var cx = c === 1 ? t : (c === 0 ? -1.1 : 1.1);
      var cz = c === 1 ? 1.1 : t;
      r.push(); r.translate(cx, 0, cz); r.rotateY(c === 1 ? Math.PI / 2 : 0);
      M3D.models.car(r, { color: ['#60a5fa', '#f472b6', '#facc15'][c] });
      r.pop();
    }
    var rx = 0, rz = 1.6, ry = 0;
    if (S.deliveries.length) {
      var del = S.deliveries[0], ord = getOrder(del.id);
      if (ord) {
        var tgt = DISTRICTS[ord.d], p = clamp(del.prog, 0, 1);
        rx = tgt.x * p; rz = 1.6 + (tgt.z - 1.6) * p;
        ry = Math.atan2(tgt.x, -(tgt.z - 1.6));
      }
    }
    r.push(); r.translate(rx, Math.abs(Math.sin(now * 7)) * .05, rz); r.rotateY(ry);
    M3D.models.character(r, { color: '#f4c95d', hair: '#7c2d12' });
    r.draw('box', { pos: [0, 1.15, -.45], scl: [.65, .5, .55], color: '#e06d42' });
    if (S.up.van) r.draw('box', { pos: [.8, .6, .4], scl: [.7, .7, .8], color: '#38bdf8' });
    r.pop();
    if (S.weather.n.indexOf('雨') >= 0) {
      var count = S.weather.n === '小雨' ? 22 : 48;
      for (var m = 0; m < count; m++) {
        var px = ((m * 7.31) % 30) - 15, pz = ((m * 13.17) % 30) - 15;
        var py = 9 - ((now * (7 + m % 4) + m * 1.7) % 9);
        r.draw('box', { pos: [px, py, pz], scl: [.035, .65, .035], color: '#93c5fd', emis: .5, alpha: .55 });
      }
    }
  }

  var last = performance.now();
  function frame(now) {
    var dt = Math.min(.06, (now - last) / 1000); last = now;
    update(dt); drawScene();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || t.tagName !== 'BUTTON') return;
    var act = t.getAttribute('data-act');
    if (act === 'buy') buyIng(t.getAttribute('data-k'), Number(t.getAttribute('data-q')));
    else if (act === 'open') { if (S.phase === 'shop') openShop(); else nextDay(); }
    else if (act === 'up') buyUpgrade(t.getAttribute('data-k'));
    else if (act === 'rec') research(t.getAttribute('data-k'));
    else if (act === 'take') takeOrder(Number(t.getAttribute('data-id')));
    else if (act === 'pull') pullOven(Number(t.getAttribute('data-slot')));
    else if (act === 'send') dispatch(Number(t.getAttribute('data-id')));
    else if (act === 'sprint') sprint();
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
  $('ovAgain').addEventListener('click', nextDay);
  $('newBtn').addEventListener('click', startNew);
  $('speedBtn').addEventListener('click', function () {
    S.speed = S.speed === 1 ? 2 : 1;
    this.textContent = '⏩ ' + S.speed + '× 速度';
    sfx('click');
  });
  $('soundBtn').addEventListener('click', function () {
    var on = YG.toggleSound(); this.textContent = on ? '🔊 音效开' : '🔇 音效关';
  });
  window.addEventListener('keydown', function (e) {
    if (S.phase === 'idle' && e.key === 'Enter') { startNew(); return; }
    if (S.phase === 'open' && e.key >= '1' && e.key <= '5') {
      var waits = S.orders.filter(function (o) { return o.status === 'wait'; });
      var o = waits[Number(e.key) - 1]; if (o) takeOrder(o.id);
    }
    if (e.code === 'Space' && S.phase === 'open') {
      e.preventDefault();
      var z = heatZone(), bestSlot = -1, bestDist = 9;
      for (var i = 0; i < S.ovens.length; i++) {
        var dist = Math.abs(S.ovens[i].heat - (z[0] + z[1]) / 2);
        if (dist < bestDist) { bestDist = dist; bestSlot = S.ovens[i].slot; }
      }
      if (bestSlot >= 0) pullOven(bestSlot);
    }
    if ((e.key === 'f' || e.key === 'F') && S.phase === 'open') sprint();
  });

  $('best').textContent = YG.best(ID) || '--';
  drawScene();
})();
