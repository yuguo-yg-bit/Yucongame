/* 公路驿站 · 加油站大亨：定价弹性 / 库存 / 排队油泵 / 便利店 / 员工疲劳 */
(function () {
  'use strict';
  var ID = 'gas-station-3d';
  var $ = function (id) { return document.getElementById(id); };

  var GOODS = [
    { k: 'coffee', n: '热咖啡', buy: 8, sell: 16, color: '#f59e0b' },
    { k: 'snack', n: '零食包', buy: 5, sell: 11, color: '#f472b6' },
    { k: 'tire', n: '备胎', buy: 45, sell: 95, color: '#94a3b8' }
  ];
  var UPGRADES = [
    { k: 'pump', n: '新增油泵', desc: '油泵 2→3→4 座，可同时服务更多车', max: 2, cost: [180, 320] },
    { k: 'gun', n: '高压油枪', desc: '每级出油速度 +25%', max: 3, cost: [120, 210, 330] },
    { k: 'tank', n: '油罐扩容', desc: '每级储油上限 +120 升', max: 2, cost: [140, 250] },
    { k: 'shelf', n: '便利店货架', desc: '每级商品售价 +10%', max: 2, cost: [110, 200] },
    { k: 'wash', n: '自动洗车机', desc: '每服务一车额外收入 +¥12/级', max: 2, cost: [150, 260] },
    { k: 'night', n: '夜班照明', desc: '每级来车耐心 +15%', max: 2, cost: [100, 180] },
    { k: 'charger', n: '充电桩', desc: '每阶段固定充电收入 +¥50/级', max: 2, cost: [170, 290] }
  ];
  var ACHV = [
    { k: 'margin', n: '定价大师', d: '零售价高于批发价 ¥3 且当日零流失' },
    { k: 'noloss', n: '零流失之日', d: '单日无车辆等不及离店' },
    { k: 'shop150', n: '便利店之王', d: '单日便利店收入 ≥ ¥150' },
    { k: 'rich', n: '日进斗金', d: '单日毛利 ≥ ¥400' },
    { k: 'fame', n: '有口皆碑', d: '口碑达到 90' },
    { k: 'maxtank', n: '满仓油罐', d: '油罐升至满级' },
    { k: 'fourpump', n: '四泵齐开', d: '拥有 4 座油泵' },
    { k: 'day6', n: '国道名站', d: '完成第 6 个经营阶段' },
    { k: 'day12', n: '公路命脉', d: '完成第 12 个经营阶段' },
    { k: 'storm', n: '暴雪守望者', d: '第 12 阶段零流失' }
  ];
  var DAYS = 12;
  var CARS = [
    { n: '小轿车', color: '#60a5fa', min: 18, max: 34 },
    { n: '长途货车', color: '#f59e0b', min: 38, max: 55 },
    { n: '旅游大巴', color: '#f472b6', min: 40, max: 55 },
    { n: '夜班出租', color: '#facc15', min: 20, max: 32 }
  ];

  function load(k, def) { try { var v = localStorage.getItem('yuconfin_gs_' + k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function save(k, v) { try { localStorage.setItem('yuconfin_gs_' + k, JSON.stringify(v)); } catch (e) {} }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function upCost(u, lv) { return u.cost[lv] || 9999; }
  function tankCap() { return 240 + (S.up.tank || 0) * 120; }
  function pumpCount() { return 2 + (S.up.pump || 0); }
  function goodsSell(g) { return Math.round(g.sell * (1 + (S.up.shelf || 0) * 0.1)); }

  var S = {
    phase: 'idle', day: 1, cash: 260, rep: 60, score: 0, combo: 0, bestCombo: 0, streak: 0, speed: 1,
    dayTime: 0, spawnT: 0, spawned: 0, dayOrders: 0, served: 0, left: 0, gross: 0, shopRev: 0,
    wholesale: { gas: 5, diesel: 4.6 }, price: { gas: 7.2, diesel: 6.5 },
    tank: { gas: 90, diesel: 70 }, goods: { coffee: 6, snack: 8, tire: 2 },
    pumps: [], staff: { fatigue: 0, resting: false, restT: 0 },
    queue: [], nextId: 1, up: {}, achv: {}, news: '', event: '', log: [], toastT: 0, uiT: 0
  };
  S.up = load('up', {}); S.achv = load('achv', {});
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

  function say(html) { S.log.unshift(html); if (S.log.length > 30) S.log.pop(); $('log').innerHTML = S.log.map(function (x) { return '<div>' + x + '</div>'; }).join(''); }
  function toast(text) { var t = $('toast'); t.textContent = text; t.classList.add('show'); S.toastT = 1.7; }
  function popCombo() {
    var c = $('comboPop');
    c.textContent = '×' + (1 + Math.min(1.2, S.combo * 0.12)).toFixed(2) + ' 连击 ' + S.combo;
    c.classList.add('show'); setTimeout(function () { c.classList.remove('show'); }, 900);
  }
  function sfx(kind) {
    if (!window.YG || YG.sound === false) return;
    if (kind === 'good') YG.good();
    else if (kind === 'bad') YG.bad();
    else if (kind === 'perfect') { YG.tone(523, .09, 'sine', .07); setTimeout(function () { YG.tone(784, .12, 'sine', .07); }, 60); setTimeout(function () { YG.tone(1046, .16, 'sine', .06); }, 130); }
    else if (kind === 'coin') { YG.tone(880, .07, 'triangle', .06); setTimeout(function () { YG.tone(1174, .1, 'triangle', .05); }, 55); }
    else YG.click();
  }
  function addScore(n) { S.score = Math.max(0, S.score + Math.round(n)); if (window.YG) YG.best(ID, S.score); $('score').textContent = S.score; }
  function grantAchv(k) {
    if (S.achv[k]) return;
    S.achv[k] = true; save('achv', S.achv);
    for (var i = 0; i < ACHV.length; i++) if (ACHV[i].k === k) {
      toast('🏅 成就解锁：' + ACHV[i].n);
      say('<b>🏅 成就「' + ACHV[i].n + '」</b> — ' + ACHV[i].d + ' (+130 分)');
      addScore(130); sfx('perfect');
    }
  }
  function dayOrderCount(day) { return day === 12 ? 24 : Math.min(20, 8 + day); }
  function dayLimit(day) { return day === 12 ? 105 : 74 + day * 2; }
  function trafficFactor() {
    var m = Math.max(0, S.price.gas - S.wholesale.gas);
    return clamp(1.32 - Math.max(0, m - 1.1) * 0.32, 0.3, 1.55);
  }
  function eventFor(day) {
    if (day === 12) return '❄️ 暴雪封路抢购：批发价暴涨、车流爆发，零流失才三星';
    if (day >= 10) return '🥶 寒潮来袭：油品涨价，来车耐心下降';
    if (day >= 7) return '🌀 台风秋雨：出油与进站节奏放缓';
    if (day >= 4) return '☀️ 暑期自驾潮：货车与旅游大巴增多';
    return '';
  }
  function makeNews() {
    var base = 4.6 + S.day * 0.06;
    S.wholesale.gas = Math.round(Math.max(3.5, base * (0.78 + Math.random() * 0.5) + (S.day === 12 ? 1.4 : 0)) * 10) / 10;
    S.wholesale.diesel = Math.round(Math.max(3.2, S.wholesale.gas * (0.86 + Math.random() * 0.14)) * 10) / 10;
    S.price.gas = Math.round((S.wholesale.gas + 1.9) * 10) / 10;
    S.price.diesel = Math.round((S.wholesale.diesel + 1.7) * 10) / 10;
    var up = S.wholesale.gas > base * 1.1;
    S.news = '早报：汽油批发 ¥' + S.wholesale.gas.toFixed(1) + '/升' + (up ? ' ↑ 原油走高' : ' ↓ 供应充足') +
      ' · 柴油 ¥' + S.wholesale.diesel.toFixed(1) + ' · 车流指数 ' + Math.round(trafficFactor() * 100) + '%';
  }
  function syncPumps() {
    while (S.pumps.length < pumpCount()) S.pumps.push({ lv: 1, car: null });
    while (S.pumps.length > pumpCount()) S.pumps.pop();
  }

  function startNew() {
    S.phase = 'shop'; S.day = 1; S.cash = 260; S.rep = 60; S.score = 0;
    S.combo = 0; S.bestCombo = 0; S.streak = 0; S.speed = 1;
    S.queue = []; S.nextId = 1; S.log = [];
    S.up = load('up', {}); S.achv = load('achv', {});
    S.tank = { gas: 90, diesel: 70 }; S.goods = { coffee: 6, snack: 8, tire: 2 };
    S.staff = { fatigue: 0, resting: false, restT: 0 };
    $('speedBtn').textContent = '⏩ 1× 速度';
    $('overlay').classList.add('hidden');
    say('<b>长风驿站重新挂牌。</b> 先看今日油价定零售价、进货，再点「开门营业」。');
    beginDay();
  }
  function beginDay() {
    $('overlay').classList.add('hidden');
    S.phase = 'shop'; makeNews(); S.event = eventFor(S.day);
    S.dayTime = dayLimit(S.day); S.spawnT = 1.0; S.spawned = 0; S.dayOrders = dayOrderCount(S.day);
    S.served = 0; S.left = 0; S.gross = 0; S.shopRev = 0; S.combo = 0;
    S.queue = []; S.staff.resting = false; S.staff.restT = 0; syncPumps();
    for (var i = 0; i < S.pumps.length; i++) S.pumps[i].car = null;
    say('<b>第 ' + S.day + ' 阶段</b>　' + S.news + (S.event ? '<br><span style="color:#fca5a5">' + S.event + '</span>' : ''));
    renderUI();
  }
  function openShop() {
    if (S.phase !== 'shop') return;
    S.phase = 'open'; sfx('good'); toast('⛽ 开门营业！');
    say('国道上车流渐起，盯好油价与排队耐心。');
    renderUI();
  }
  function adjustPrice(fuel, delta) {
    if (S.phase !== 'shop') { toast('只能在晨间调整零售价'); return; }
    var lo = Math.round((S.wholesale[fuel] - 0.5) * 10) / 10;
    var hi = Math.round((S.wholesale[fuel] + 4.5) * 10) / 10;
    S.price[fuel] = Math.round(clamp(S.price[fuel] + delta, lo, hi) * 10) / 10;
    sfx('click'); renderUI();
  }
  function buyFuel(fuel, qty) {
    if (S.phase !== 'shop') { toast('只能在晨间进货'); return; }
    var free = Math.floor(tankCap() - S.tank[fuel]);
    qty = Math.min(qty, free);
    if (qty <= 0) { toast('油罐已满，升级扩容'); return; }
    var cost = Math.round(qty * S.wholesale[fuel]);
    if (S.cash < cost) { sfx('bad'); toast('现金不足，需要 ¥' + cost); return; }
    S.cash -= cost; S.tank[fuel] += qty;
    sfx('coin'); toast('⛽ 购入 ' + qty + ' 升' + (fuel === 'gas' ? '汽油' : '柴油'));
    renderUI();
  }
  function buyGoods(k, qty) {
    if (S.phase !== 'shop') { toast('只能在晨间补货'); return; }
    var g = null; for (var i = 0; i < GOODS.length; i++) if (GOODS[i].k === k) g = GOODS[i];
    if (!g) return;
    var cost = g.buy * qty;
    if (S.cash < cost) { sfx('bad'); toast('现金不足'); return; }
    S.cash -= cost; S.goods[k] = (S.goods[k] || 0) + qty;
    sfx('coin'); renderUI();
  }
  function buyUpgrade(k) {
    var u = null; for (var i = 0; i < UPGRADES.length; i++) if (UPGRADES[i].k === k) u = UPGRADES[i];
    if (!u) return;
    var lv = S.up[k] || 0; if (lv >= u.max) return;
    var c = upCost(u, lv);
    if (S.cash < c) { sfx('bad'); toast('现金不足，需要 ¥' + c); return; }
    S.cash -= c; S.up[k] = lv + 1; save('up', S.up); syncPumps();
    sfx('perfect'); toast('🔧 ' + u.n + ' Lv.' + (lv + 1));
    say('添置 <b>' + u.n + ' Lv.' + (lv + 1) + '</b> −¥' + c);
    if (k === 'tank' && (S.up.tank || 0) >= 2) grantAchv('maxtank');
    if (k === 'pump' && (S.up.pump || 0) >= 2) grantAchv('fourpump');
    renderUI();
  }
  function getCar(id) { for (var i = 0; i < S.queue.length; i++) if (S.queue[i].id === id) return S.queue[i]; return null; }
  function spawnCar() {
    var c = CARS[Math.floor(Math.random() * CARS.length)];
    var fuel = (c.n === '长途货车') ? 'diesel' : (Math.random() < 0.72 ? 'gas' : 'diesel');
    var need = Math.round(c.min + Math.random() * (c.max - c.min));
    var maxPay = Math.round((S.wholesale[fuel] + 2.1 + Math.random() * 1.15 + (S.day >= 10 ? 0.7 : 0)) * 10) / 10;
    var patience = (28 + Math.random() * 14 + (S.up.night || 0) * 5) * (S.day <= 3 ? 1.15 : 1);
    if (S.price[fuel] > maxPay) {
      S.rep = Math.max(0, S.rep - 1);
      say('🚗 一辆' + c.n + '嫌' + (fuel === 'gas' ? '汽油' : '柴油') + ' ¥' + S.price[fuel].toFixed(1) + ' 太贵，开走了（口碑 −1）');
      return;
    }
    S.queue.push({
      id: S.nextId++, type: c.n, color: c.color, fuel: fuel, need: need, done: 0,
      timeMax: patience, timeLeft: patience, maxPay: maxPay, sellT: 0, pump: -1, status: 'wait'
    });
  }
  function assign(id) {
    if (S.phase !== 'open') return;
    var car = getCar(id); if (!car || car.status !== 'wait') return;
    var p = -1;
    for (var i = 0; i < S.pumps.length; i++) if (S.pumps[i].car === null) { p = i; break; }
    if (p < 0) { sfx('bad'); toast('油泵全占满了，等一辆加完'); return; }
    if (S.tank[car.fuel] < car.need) { sfx('bad'); toast((car.fuel === 'gas' ? '汽油' : '柴油') + '库存不足！'); return; }
    car.status = 'pumping'; car.pump = p;
    S.pumps[p].car = car.id;
    sfx('click'); toast('⛽ ' + car.type + ' → ' + (p + 1) + ' 号泵');
    renderUI();
  }
  function sellTo(id) {
    if (S.phase !== 'open') return;
    var car = getCar(id); if (!car || car.status !== 'pumping' || car.sellT > 0) return;
    var avail = GOODS.filter(function (g) { return (S.goods[g.k] || 0) > 0; });
    if (!avail.length) { toast('便利店商品已售罄'); return; }
    var g = avail[Math.floor(Math.random() * avail.length)];
    S.goods[g.k]--;
    var rev = goodsSell(g);
    S.cash += rev; S.shopRev += rev; S.gross += rev; car.sellT = 7;
    addScore(rev * 2);
    sfx('coin'); toast('☕ 推销' + g.n + ' +¥' + rev);
    say('🛒 向' + car.type + '推销 <b>' + g.n + '</b> +¥' + rev);
    if (S.shopRev >= 150) grantAchv('shop150');
    renderUI();
  }
  function restStaff() {
    if (S.staff.resting) { toast('加油员已在轮休'); return; }
    S.staff.resting = true; S.staff.restT = 6; S.staff.fatigue = Math.max(0, S.staff.fatigue - 45);
    sfx('click'); toast('☕ 加油员轮休，疲劳 −45');
    renderUI();
  }
  function finishCar(car) {
    var margin = S.price[car.fuel] - S.wholesale[car.fuel];
    var ratio = clamp(car.timeLeft / car.timeMax, 0, 1);
    var mult = 1 + Math.min(1.2, S.combo * 0.12);
    var profit = Math.round(car.need * Math.max(0.2, margin));
    var tip = Math.round(margin * 3 * ratio * mult);
    var wash = (S.up.wash || 0) * 12;
    var earn = profit + tip + wash;
    S.cash += earn; S.gross += earn; S.served++;
    S.combo++; S.bestCombo = Math.max(S.bestCombo, S.combo);
    S.rep = clamp(S.rep + 1 + (ratio > 0.5 ? 0.5 : 0), 0, 100);
    S.staff.fatigue = Math.min(100, S.staff.fatigue + 10);
    S.pumps[car.pump].car = null;
    addScore(earn * 2 + tip + (ratio > 0.4 ? 30 : 0));
    popCombo(); sfx('coin');
    say('✅ ' + car.type + ' 加满 ' + car.need + ' 升 +¥' + earn + '（毛利 ¥' + profit + (tip ? ' · 小费 ¥' + tip : '') + (wash ? ' · 洗车 ¥' + wash : '') + '）');
    if (S.rep >= 90) grantAchv('fame');
    car.status = 'done';
  }
  function showOverlay(title, html, btn) {
    $('ovTitle').textContent = title; $('ovText').innerHTML = html; $('ovAgain').textContent = btn;
    $('overlay').classList.remove('hidden'); renderUI();
  }
  function checkFail() {
    if (S.cash < 0 || S.rep < 20) {
      S.phase = 'over';
      showOverlay('🛑 长风驿站停业', '第 ' + S.day + ' 阶段经营失败：' + (S.cash < 0 ? '现金断裂' : '口碑跌破 20') +
        '。<br>本局得分 ' + S.score + '，最佳 ' + (YG.best(ID) || 0) + '。升级与成就保留，改日重开。', '重开驿站');
      return true;
    }
    return false;
  }
  function endDay() {
    if (S.phase !== 'open') return;
    S.phase = 'dayend';
    var lostNow = 0;
    for (var i = 0; i < S.queue.length; i++) {
      var car = S.queue[i];
      if (car.status === 'wait') { car.status = 'left'; S.left++; lostNow++; S.rep = Math.max(0, S.rep - 4); }
      else if (car.pump >= 0 && S.pumps[car.pump]) S.pumps[car.pump].car = null;
    }
    var evap = Math.round((S.tank.gas + S.tank.diesel) * 0.02);
    var charge = (S.up.charger || 0) * 50;
    var rent = 45 + S.day * 5, wage = 28;
    S.cash += charge - rent - wage - evap;
    var target = 130 + S.day * 30;
    var star = (S.gross >= target * 1.25 && S.left === 0) ? 3 : (S.gross >= target ? 2 : 1);
    var bonus = star === 3 ? 70 : (star === 2 ? 30 : 0);
    S.cash += bonus;
    if (S.gross >= target * 1.1 && S.left <= 1) S.streak++; else S.streak = 0;
    var streakBonus = (S.streak === 3 ? 50 : (S.streak === 5 ? 110 : (S.streak >= 8 ? 220 : 0)));
    S.cash += streakBonus;
    addScore(star * 80 + streakBonus + charge);
    if (S.left === 0) { grantAchv('noloss'); if (S.price.gas - S.wholesale.gas >= 3) grantAchv('margin'); if (S.day === 12) grantAchv('storm'); }
    if (S.gross >= 400) grantAchv('rich');
    if (S.day >= 6) grantAchv('day6');
    if (S.day >= bestDay) { bestDay = S.day; save('day', bestDay); }
    if (checkFail()) return;
    if (S.day >= DAYS) {
      S.phase = 'win'; grantAchv('day12');
      showOverlay('🏆 长风驿站 · 公路命脉', '你守住了 12 个阶段与暴雪抢购夜！<br>最终得分 <b>' + S.score + '</b> · 现金 ¥' + S.cash +
        ' · 口碑 ' + Math.round(S.rep) + ' · 最高连击 ' + S.bestCombo, '再开一局');
      return;
    }
    showOverlay('📊 第 ' + S.day + ' 阶段结算 ' + new Array(star + 1).join('⭐'),
      '毛利 ¥' + S.gross + '（便利店 ¥' + S.shopRev + '）· 服务 ' + S.served + ' 车 · 流失 ' + S.left +
      '<br>租金 −¥' + rent + ' · 工资 −¥' + wage + ' · 油品挥发 −¥' + evap + ' · 充电 +¥' + charge +
      '<br>星级与连胜奖金 +¥' + (bonus + streakBonus) + ' · 现有现金 ¥' + S.cash,
      '进入第 ' + (S.day + 1) + ' 阶段');
  }
  function nextDay() {
    if (S.phase === 'dayend') { S.day++; beginDay(); }
    else if (S.phase === 'over' || S.phase === 'win' || S.phase === 'idle') startNew();
  }

  function update(dt) {
    if (S.toastT > 0) { S.toastT -= dt; if (S.toastT <= 0) $('toast').classList.remove('show'); }
    if (S.phase !== 'open') return;
    var d = dt * S.speed;
    S.dayTime -= d; S.spawnT -= d;
    if (S.spawnT <= 0 && S.spawned < S.dayOrders) {
      spawnCar(); S.spawned++;
      var gap = Math.max(1.8, 5.2 - S.day * 0.16) / trafficFactor() * (S.day >= 10 ? 0.85 : 1);
      S.spawnT = gap * (0.75 + Math.random() * 0.5);
    }
    var eff = S.staff.resting ? 0.55 : (S.staff.fatigue > 80 ? 0.55 : 1.0);
    for (var i = 0; i < S.queue.length; i++) {
      var car = S.queue[i];
      if (car.sellT > 0) car.sellT -= d;
      if (car.status === 'wait' || car.status === 'pumping') car.timeLeft -= d;
      if (car.status === 'pumping' && S.pumps[car.pump]) {
        var rate = (6 + S.pumps[car.pump].lv * 3) * (1 + (S.up.gun || 0) * 0.25) * eff;
        var add = Math.min(rate * d, car.need - car.done, S.tank[car.fuel]);
        car.done += add; S.tank[car.fuel] -= add;
        if (car.done >= car.need - 0.01) finishCar(car);
      }
      if ((car.status === 'wait' || car.status === 'pumping') && car.timeLeft <= 0) {
        car.status = 'left'; S.left++; S.combo = 0; S.rep = Math.max(0, S.rep - 5);
        if (car.pump >= 0 && S.pumps[car.pump]) S.pumps[car.pump].car = null;
        sfx('bad'); toast('😤 ' + car.type + ' 等不及开走，口碑 −5');
        say('❌ <b>' + car.type + ' 流失</b>，口碑 −5，连击清零');
      }
    }
    if (S.staff.resting) {
      S.staff.restT -= d;
      if (S.staff.restT <= 0) { S.staff.resting = false; S.staff.restT = 0; say('☕ 加油员轮休结束'); }
    }
    S.queue = S.queue.filter(function (x) { return x.status !== 'done' && x.status !== 'left'; });
    if (checkFail()) return;
    if (S.dayTime <= 0 || (S.spawned >= S.dayOrders && S.queue.length === 0)) { endDay(); return; }
    S.uiT += dt;
    if (S.uiT >= 0.22) { S.uiT = 0; renderUI(); }
  }

  function renderUI() {
    $('cash').textContent = '¥' + Math.round(S.cash);
    $('rep').textContent = Math.round(S.rep);
    $('extra').textContent = S.day + '/' + DAYS;
    $('best').textContent = YG.best(ID) || '--';
    $('eventBanner').textContent = S.event;
    var hud = '第 ' + S.day + '/' + DAYS + ' 阶段 · ' +
      (S.phase === 'shop' ? '晨间调价进货' : (S.phase === 'open' ? '营业中 剩余 ' + Math.ceil(S.dayTime) + 's' : '日结')) +
      ' · 现金 ¥' + Math.round(S.cash) + ' · 口碑 ' + Math.round(S.rep) +
      ' · 连击 ' + S.combo + '（×' + (1 + Math.min(1.2, S.combo * 0.12)).toFixed(2) + '）' +
      ' · 服务 ' + S.served + '/' + S.dayOrders + ' · 流失 ' + S.left +
      ' · 汽 ¥' + S.price.gas.toFixed(1) + '/柴 ¥' + S.price.diesel.toFixed(1) + (S.news ? '　｜　' + S.news : '');
    $('hudline').textContent = hud;

    var qh = '';
    $('queueHint').textContent = '排队 ' + S.queue.length + ' · 已服务 ' + S.served + '/' + S.dayOrders;
    if (!S.queue.length) qh = '<div style="color:var(--muted);font-size:12px;padding:10px 0">' + (S.phase === 'shop' ? '定好油价与进货，点「开门营业」' : '等待下一辆车……') + '</div>';
    for (var i = 0; i < S.queue.length; i++) {
      var car = S.queue[i], fuelName = car.fuel === 'gas' ? '汽油' : '柴油';
      var btns = '';
      if (S.phase === 'open') {
        if (car.status === 'wait') btns = '<button class="mini gold" data-act="assign" data-id="' + car.id + '">接入油泵</button>';
        else if (car.status === 'pumping') btns = '<button class="mini" data-act="sell" data-id="' + car.id + '"' + (car.sellT > 0 ? ' disabled' : '') + '>' +
          (car.sellT > 0 ? '推销冷却 ' + Math.ceil(car.sellT) + 's' : '☕ 推销便利店') + '</button>';
      }
      qh += '<div class="rx' + (car.timeLeft < 10 ? ' urgent' : '') + '">' +
        '<div class="top"><span style="color:' + car.color + '">🚗 ' + car.type + '</span><span style="color:var(--gold)">' + fuelName + ' ' + car.need + ' 升</span></div>' +
        '<div class="meta">愿付 ≤¥' + car.maxPay.toFixed(1) + '/升 · 已加 ' + Math.round(car.done) + '/' + car.need +
        ' 升 · ' + (car.status === 'wait' ? '排队等泵' : (car.pump + 1) + ' 号泵加油中') + '</div>' +
        '<div class="bar"><i style="width:' + clamp(car.timeLeft / car.timeMax * 100, 0, 100) + '%;background:' + (car.timeLeft < 10 ? '#f87171' : 'var(--lime)') + '"></i></div>' +
        '<div class="row2"><span style="font-size:11px;color:var(--muted)">耐心 ' + Math.max(0, Math.ceil(car.timeLeft)) + 's</span>' + btns + '</div></div>';
    }
    $('queueList').innerHTML = qh;

    var ph = '';
    for (var p = 0; p < S.pumps.length; p++) {
      var c = S.pumps[p].car !== null ? getCar(S.pumps[p].car) : null;
      ph += '<span class="chip' + (c ? ' busy' : '') + '">⛽ ' + (p + 1) + ' 号泵 · ' + (c ? c.type + ' ' + Math.round(c.done / c.need * 100) + '%' : '空闲') + '</span>';
    }
    $('pumpBar').innerHTML = ph;
    $('staffBar').innerHTML = '<span class="chip">👷 加油员疲劳 ' + Math.round(S.staff.fatigue) + '%' + (S.staff.resting ? ' ☕轮休中' : '') + '</span>' +
      '<button class="mini" data-act="rest" data-k="staff">☕ 安排轮休</button>' +
      '<span class="chip">🛒 咖啡 ' + S.goods.coffee + ' · 零食 ' + S.goods.snack + ' · 备胎 ' + S.goods.tire + '</span>';

    var bh = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">' + S.news + '</div>';
    var fuels = [
      { k: 'gas', n: '汽油', color: '#60a5fa' },
      { k: 'diesel', n: '柴油', color: '#f59e0b' }
    ];
    for (var f = 0; f < fuels.length; f++) {
      var fu = fuels[f];
      bh += '<div class="ingrow"><span><span style="color:' + fu.color + '">●</span> ' + fu.n +
        ' 批发 ¥' + S.wholesale[fu.k].toFixed(1) + ' · 库存 ' + Math.round(S.tank[fu.k]) + '/' + tankCap() + ' 升</span>' +
        '<span style="color:var(--gold);font-weight:700">零售 ¥' + S.price[fu.k].toFixed(1) + '</span></div>' +
        '<div class="row2" style="margin:2px 0 6px"><button class="mini" data-act="price" data-k="' + fu.k + '" data-q="-0.3">−0.3</button>' +
        '<button class="mini" data-act="price" data-k="' + fu.k + '" data-q="0.3">+0.3</button>' +
        '<button class="mini gold" data-act="fuel" data-k="' + fu.k + '" data-q="20">进货 20 升</button>' +
        '<button class="mini gold" data-act="fuel" data-k="' + fu.k + '" data-q="50">进货 50 升</button></div>';
    }
    bh += '<div style="font-size:11px;color:var(--muted);margin:6px 0 3px">便利店补货（售价随货架升级）</div>';
    for (var g = 0; g < GOODS.length; g++) {
      var gd = GOODS[g];
      bh += '<div class="ingrow"><span>' + gd.n + ' 进 ¥' + gd.buy + ' → 售 ¥' + goodsSell(gd) + ' · 库存 ' + (S.goods[gd.k] || 0) + '</span>' +
        '<span class="row2"><button class="mini" data-act="goods" data-k="' + gd.k + '" data-q="2">+2</button>' +
        '<button class="mini" data-act="goods" data-k="' + gd.k + '" data-q="5">+5</button></span></div>';
    }
    bh += '<div class="row" style="margin-top:10px"><button class="gbtn primary" data-act="open">' +
      (S.phase === 'shop' ? '⛽ 开门营业' : (S.phase === 'open' ? '营业中…' : '进入下一阶段')) + '</button></div>';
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

    var ah = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">已解锁 ' +
      Object.keys(S.achv).filter(function (k) { return S.achv[k]; }).length + '/' + ACHV.length +
      ' · 最高阶段 ' + bestDay + ' · 历史最佳 ' + (YG.best(ID) || 0) + '</div><div id="achv">';
    for (var a = 0; a < ACHV.length; a++) ah += '<span class="badge' + (S.achv[ACHV[a].k] ? ' got' : '') + '" title="' + ACHV[a].d + '">' + (S.achv[ACHV[a].k] ? '🏅 ' : '') + ACHV[a].n + '</span>';
    ah += '</div>';
    $('panelAchv').innerHTML = ah;
  }

  function drawScene() {
    if (!glOK || !r) return;
    var now = performance.now() / 1000, night = S.day >= 10;
    r.begin([0, 24, 22], [0, 0, 0], 54, 34, 92);
    r.draw('plane', { pos: [0, -.06, 0], scl: [42, 1, 42], color: night ? '#16222a' : '#243a30' });
    r.draw('box', { pos: [0, .01, -11], scl: [38, .02, 5], color: '#33434a' });
    r.draw('box', { pos: [0, .01, 0], scl: [18, .02, 14], color: '#2e3f44' });
    // 站房 / 便利店
    r.push(); r.translate(-6, 0, -5);
    M3D.models.building(r, { color: '#e06d42', h: 3.0 });
    r.draw('box', { pos: [0, 2.2, -1.18], scl: [1.8, .4, .1], color: '#f4c95d', emis: .6 });
    r.pop();
    // 油价牌
    r.draw('box', { pos: [7, 2.7, -8.5], scl: [3.4, 2.0, .2], color: '#0f2a22' });
    r.draw('box', { pos: [7, 3.1, -8.35], scl: [2.8, .45, .05], color: '#a3e635', emis: .7 });
    r.draw('box', { pos: [7, 2.3, -8.35], scl: [2.8, .45, .05], color: '#facc15', emis: .7 });
    // 油罐
    for (var t = 0; t < 2; t++) {
      r.push(); r.translate(-8 + t * 2.6, 0, 4.5);
      M3D.models.barrel(r, { color: t === 0 ? '#60a5fa' : '#f59e0b', s: 1.4 });
      r.pop();
    }
    // 油泵
    var pumpPos = [[-2, -1.5], [2, -1.5], [-2, 3], [2, 3]];
    for (var p = 0; p < S.pumps.length; p++) {
      r.push(); r.translate(pumpPos[p][0], 0, pumpPos[p][1]);
      r.draw('box', { pos: [0, 1.1, 0], scl: [.9, 2.2, .7], color: S.pumps[p].car !== null ? '#f4c95d' : '#22c55e', emis: .25 });
      r.draw('box', { pos: [0, 1.9, .38], scl: [.55, .45, .05], color: '#0f2a22', emis: .3 });
      r.pop();
    }
    // 正在加油的车辆
    for (var i = 0; i < S.queue.length; i++) {
      var car = S.queue[i];
      var cx, cz;
      if (car.status === 'pumping' && car.pump >= 0) { cx = pumpPos[car.pump][0] + 1.6; cz = pumpPos[car.pump][1]; }
      else {
        var idx = S.queue.slice(0, i).filter(function (x) { return x.status === 'wait'; }).length;
        cx = -7 + idx * 2.6; cz = 8.5;
      }
      r.push(); r.translate(cx, 0, cz); r.rotateY(car.status === 'pumping' ? Math.PI / 2 : 0);
      M3D.models.car(r, { color: car.color });
      r.pop();
    }
    // 加油员
    r.push(); r.translate(S.staff.resting ? -6 : 0, 0, S.staff.resting ? -3 : 1.5);
    M3D.models.character(r, { color: S.staff.resting ? '#9ca3af' : '#facc15' });
    r.pop();
    // 雨雪
    if (S.day >= 7) {
      var snow = S.day >= 10;
      for (var m = 0; m < 42; m++) {
        var px = ((m * 7.31) % 32) - 16, pz = ((m * 13.17) % 32) - 16;
        var py = 9 - ((now * (snow ? 3.2 : 8) + m * 1.7) % 9);
        r.draw('box', { pos: [px, py, pz], scl: snow ? [.12, .12, .12] : [.035, .65, .035], color: snow ? '#e2e8f0' : '#93c5fd', emis: .5, alpha: .6 });
      }
    }
  }

  var last = performance.now();
  function frame(now) {
    var dt = Math.min(.06, (now - last) / 1000); last = now;
    update(dt); drawScene(); requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || t.tagName !== 'BUTTON') return;
    var act = t.getAttribute('data-act');
    if (act === 'price') adjustPrice(t.getAttribute('data-k'), Number(t.getAttribute('data-q')));
    else if (act === 'fuel') buyFuel(t.getAttribute('data-k'), Number(t.getAttribute('data-q')));
    else if (act === 'goods') buyGoods(t.getAttribute('data-k'), Number(t.getAttribute('data-q')));
    else if (act === 'open') { if (S.phase === 'shop') openShop(); else nextDay(); }
    else if (act === 'up') buyUpgrade(t.getAttribute('data-k'));
    else if (act === 'assign') assign(Number(t.getAttribute('data-id')));
    else if (act === 'sell') sellTo(Number(t.getAttribute('data-id')));
    else if (act === 'rest') restStaff();
    else return;
    renderUI();
  });
  document.querySelectorAll('.tab').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      ['buy', 'up', 'achv'].forEach(function (k) {
        $('panel' + k.charAt(0).toUpperCase() + k.slice(1)).classList.toggle('hidden', k !== b.getAttribute('data-tab'));
      });
    });
  });
  $('ovAgain').addEventListener('click', nextDay);
  $('newBtn').addEventListener('click', startNew);
  $('speedBtn').addEventListener('click', function () { S.speed = S.speed === 1 ? 2 : 1; this.textContent = '⏩ ' + S.speed + '× 速度'; sfx('click'); });
  $('soundBtn').addEventListener('click', function () { this.textContent = YG.toggleSound() ? '🔊 音效开' : '🔇 音效关'; });
  window.addEventListener('keydown', function (e) {
    if (S.phase === 'idle' && e.key === 'Enter') { startNew(); return; }
    if (S.phase === 'open' && e.key >= '1' && e.key <= '5') {
      var c = S.queue[Number(e.key) - 1]; if (!c) return;
      if (c.status === 'wait') assign(c.id); else if (c.status === 'pumping') sellTo(c.id);
    }
    if (e.code === 'Space' && S.phase === 'open') {
      e.preventDefault();
      var first = S.queue[0]; if (!first) return;
      if (first.status === 'wait') assign(first.id); else if (first.status === 'pumping') sellTo(first.id);
    }
  });

  $('best').textContent = YG.best(ID) || '--';
  drawScene();
})();
