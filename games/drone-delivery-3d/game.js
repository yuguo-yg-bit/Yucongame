/* 云翼物流 · 无人机速递：接单调度 / 载重电量 / 风速天气 / 精准投送 / 充电与机队升级 */
(function () {
  'use strict';
  var ID = 'drone-delivery-3d';
  var $ = function (id) { return document.getElementById(id); };
  var ZONES = [
    { n: '月桂公寓', x: 0, z: -12, y: 4.5, color: '#f472b6', unlock: 1 },
    { n: '青松诊所', x: -12, z: -4, y: 3.5, color: '#38bdf8', unlock: 2 },
    { n: '云顶观测站', x: 11, z: -9, y: 8.0, color: '#a78bfa', unlock: 4 },
    { n: '孤岛灯塔', x: 13, z: 10, y: 5.0, color: '#facc15', unlock: 7 },
    { n: '山腰急救点', x: -11, z: 11, y: 4.0, color: '#ef4444', unlock: 10 }
  ];
  var TOWERS = [
    { x: -6, z: -7, h: 7 }, { x: 6, z: -3, h: 9 }, { x: -7, z: 4, h: 8 },
    { x: 7, z: 5, h: 6 }, { x: 3.2, z: -4, h: 10 }, { x: -11, z: -10, h: 7 },
    { x: 11, z: -1, h: 8 }, { x: 4, z: 11, h: 6 }
  ];
  var BUILDINGS = [
    { x: -10, z: -12, w: 3, d: 3, h: 6, c: '#2b6b4a' }, { x: 5, z: -13, w: 3, d: 3, h: 7, c: '#2b5a7a' },
    { x: -4, z: -9, w: 2.6, d: 2.6, h: 5, c: '#4a3a6a' }, { x: 9, z: -11, w: 3, d: 3, h: 6, c: '#3b6f5a' },
    { x: -13, z: -1, w: 3, d: 3, h: 5, c: '#5a4a3a' }, { x: 13, z: -6, w: 3, d: 3, h: 7, c: '#2b5a7a' },
    { x: -3, z: 2, w: 2.4, d: 2.4, h: 6, c: '#4a3a6a' }, { x: 4, z: 3, w: 2.6, d: 2.6, h: 5, c: '#2b6b4a' },
    { x: -9, z: 7, w: 3, d: 3, h: 6, c: '#5a4a3a' }, { x: 9, z: 8, w: 3, d: 3, h: 7, c: '#3b6f5a' },
    { x: 3.6, z: 8, w: 2.4, d: 2.4, h: 4.5, c: '#2b5a7a' }, { x: -14, z: 9, w: 3, d: 3, h: 5, c: '#4a3a6a' }
  ];
  var TYPES = [
    { k: 'normal', n: '📦 普通', pay: 38, tol: 0.25, cold: 0 },
    { k: 'rush', n: '⏱ 加急', pay: 56, tol: 0.25, cold: 0 },
    { k: 'fragile', n: '🍷 易碎', pay: 62, tol: 0.10, cold: 0 },
    { k: 'cold', n: '❄️ 冷链', pay: 70, tol: 0.20, cold: 0.35 },
    { k: 'med', n: '🩸 医疗', pay: 88, tol: 0.20, cold: 0.15 }
  ];
  var UPGRADES = [
    { k: 'battery', n: '大容量电池', desc: '每级电量上限 +35%', max: 3, cost: [110, 200, 320] },
    { k: 'motor', n: '高效电机', desc: '每级飞行速度 +15%', max: 3, cost: [100, 180, 290] },
    { k: 'cargo', n: '货舱扩容', desc: '每级载重 +1.5 kg', max: 3, cost: [90, 170, 270] },
    { k: 'gimbal', n: '三轴云台', desc: '每级容差 +0.5 格、精度加成', max: 2, cost: [130, 240] },
    { k: 'charge', n: '快充站', desc: '每级充满时间 −0.4 秒', max: 3, cost: [90, 160, 260] },
    { k: 'radar', n: '避障雷达', desc: '每级风力漂移 −25%', max: 2, cost: [120, 220] }
  ];
  var ACHV = [
    { k: 'first', n: '首单起飞', d: '完成第一单投送' },
    { k: 'perfect', n: '完美投送', d: '单次投送精度达到完美' },
    { k: 'combo10', n: '十连准时', d: '达成 10 连准时送达' },
    { k: 'nocrash', n: '零坠机班次', d: '一个班次零坠机且完成半数订单' },
    { k: 'fragile', n: '稳如磐石', d: '完美投送一件易碎品' },
    { k: 'fame', n: '山城信赖', d: '口碑达到 90' },
    { k: 'rich', n: '日进斗金', d: '单班次营收 ≥ ¥450' },
    { k: 'day6', n: '空运骨干', d: '完成第 6 班次' },
    { k: 'day12', n: '台风夜英雄', d: '完成第 12 班次' },
    { k: 'allzone', n: '全城通航', d: '解锁全部 5 个空投点' }
  ];
  var DAYS = 12;
  var HOME = { x: 0, z: 13 };

  function load(k, def) { try { var v = localStorage.getItem('yuconfin_dr_' + k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function save(k, v) { try { localStorage.setItem('yuconfin_dr_' + k, JSON.stringify(v)); } catch (e) {} }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function upCost(u, lv) { return u.cost[lv] || 9999; }
  function zoneBy(n) { return ZONES[n]; }
  function maxBattery() { return Math.round(100 * (1 + (S.up.battery || 0) * 0.35) * (S.battHealth / 100)); }
  function maxCargo() { return 3.0 + (S.up.cargo || 0) * 1.5; }
  function dropTol() { return 2.6 + (S.up.gimbal || 0) * 0.5; }
  function chargeTime() { return Math.max(1.2, 2.8 - (S.up.charge || 0) * 0.4); }

  var S = {
    phase: 'idle', day: 1, cash: 240, rep: 60, score: 0, combo: 0, bestCombo: 0, streak: 0,
    dayTime: 0, spawnT: 0, spawned: 0, dayOrders: 0, delivered: 0, ontime: 0, crashes: 0,
    revenue: 0, perfects: 0, battHealth: 100, battUsed: 0,
    dx: 0, dy: 1.4, dz: 13, yaw: 0, battery: 100, charging: false, chargeT: 0,
    wind: 0, windDir: 0, weather: '晴', event: '',
    orders: [], carried: null, nextId: 1, up: {}, achv: {}, log: [], toastT: 0, uiT: 0, hurtT: 0
  };
  S.up = load('up', {}); S.achv = load('achv', {}); S.battHealth = load('health', 100);
  var bestDay = load('day', 1);
  var cv = $('cv'), r = null, glOK = false;
  try { r = new M3D.Renderer(cv); glOK = !!(r && !r.glError); } catch (e) { glOK = false; }
  function resize() {
    var w = cv.clientWidth || 900;
    cv.width = Math.min(1200, Math.round(w * Math.min(2, window.devicePixelRatio || 1)));
    cv.height = Math.round(cv.width * 500 / 900);
  }
  window.addEventListener('resize', resize); resize();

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
      addScore(130); sfx('perfect'); renderPanels();
    }
  }
  function dayOrderCount(day) { return day === 12 ? 14 : Math.min(13, 3 + day); }
  function dayLimit(day) { return day === 12 ? 110 : 82 + day * 2; }
  function eventFor(day) {
    if (day === 12) return '🌀 台风夜急救：6 单医疗物资零延误，零坠机才可三星';
    if (day >= 10) return '🥶 寒潮强风：医疗急救密集';
    if (day >= 7) return '🌧 阵雨侧风：孤岛灯塔通航';
    if (day >= 4) return '🌫 山雾渐起：易碎与冷链订单出现';
    return '';
  }
  function makeWeather() {
    var w = S.day === 12 ? ['台风', 4.2] : (S.day >= 10 ? ['寒潮', 3.2] : (S.day >= 7 ? ['阵雨', 2.6] : (S.day >= 4 ? ['山雾', 1.8] : ['晴', 0.7])));
    S.weather = w[0]; S.wind = w[1] + Math.random() * 0.6;
    S.windDir = Math.random() * Math.PI * 2;
  }
  function unlockedZones() { return Math.min(ZONES.length, 1 + Math.floor(S.day / 2) + (S.day === 12 ? 2 : 0)); }

  function startNew() {
    S.phase = 'shop'; S.day = 1; S.cash = 240; S.rep = 60; S.score = 0;
    S.combo = 0; S.bestCombo = 0; S.streak = 0; S.battHealth = load('health', 100);
    S.up = load('up', {}); S.achv = load('achv', {}); S.orders = []; S.carried = null; S.nextId = 1; S.log = [];
    $('overlay').classList.add('hidden');
    say('<b>云翼起降坪通电。</b> 查看机库升级与电池状态后，点「开始第 1 班次」。');
    beginShift();
  }
  function beginShift() {
    $('overlay').classList.add('hidden');
    S.phase = 'shop'; makeWeather(); S.event = eventFor(S.day);
    S.dayTime = dayLimit(S.day); S.spawnT = 0.8; S.spawned = 0; S.dayOrders = dayOrderCount(S.day);
    S.delivered = 0; S.ontime = 0; S.crashes = 0; S.revenue = 0; S.perfects = 0; S.battUsed = 0;
    S.orders = []; S.carried = null; S.combo = 0;
    S.dx = HOME.x; S.dy = 1.4; S.dz = HOME.z; S.yaw = 0;
    S.battery = maxBattery(); S.charging = false; S.chargeT = 0;
    say('<b>第 ' + S.day + ' 班次 · ' + S.weather + '</b> 风力 ' + S.wind.toFixed(1) +
      ' · 电池健康 ' + Math.round(S.battHealth) + '%' + (S.event ? '<br><span style="color:#fca5a5">' + S.event + '</span>' : ''));
    renderUI(); renderPanels();
  }
  function openShift() {
    if (S.phase !== 'shop') return;
    S.phase = 'open'; sfx('good'); toast('🚁 起飞准备完成！');
    say('调度台开始派单，接单后点「装载起飞」。');
    renderUI();
  }
  function buyUpgrade(k) {
    var u = null; for (var i = 0; i < UPGRADES.length; i++) if (UPGRADES[i].k === k) u = UPGRADES[i];
    if (!u) return;
    var lv = S.up[k] || 0; if (lv >= u.max) return;
    var c = upCost(u, lv);
    if (S.cash < c) { sfx('bad'); toast('现金不足，需要 ¥' + c); return; }
    S.cash -= c; S.up[k] = lv + 1; save('up', S.up);
    sfx('perfect'); toast('🔧 ' + u.n + ' Lv.' + (lv + 1));
    say('机库升级 <b>' + u.n + ' Lv.' + (lv + 1) + '</b> −¥' + c);
    renderUI(); renderPanels();
  }
  function replaceBattery() {
    if (S.battHealth >= 99) { toast('电池状态良好'); return; }
    if (S.cash < 90) { sfx('bad'); toast('更换电池需要 ¥90'); return; }
    S.cash -= 90; S.battHealth = 100; save('health', 100);
    sfx('perfect'); toast('🔋 电池已更换，健康度 100%'); renderUI();
  }
  function spawnOrder() {
    var avail = unlockedZones(), zidx = Math.floor(Math.random() * avail);
    var pool = TYPES.slice(0, Math.min(TYPES.length, 1 + Math.floor(S.day / 2) + (S.day === 12 ? 2 : 0)));
    if (S.day === 12 && S.spawned % 2 === 0) pool = [TYPES[4]];
    var tp = pool[Math.floor(Math.random() * pool.length)];
    var weight = Math.round((0.6 + Math.random() * 1.5) * 10) / 10;
    var dist = Math.hypot(ZONES[zidx].x - HOME.x, ZONES[zidx].z - HOME.z);
    var timeMax = Math.round(26 + dist * 1.25 + (tp.k === 'rush' || tp.k === 'med' ? -7 : 0));
    var pay = Math.round((tp.pay + dist * 2.4 + weight * 8) * (1 + (S.up.radar || 0) * 0.05));
    S.orders.push({
      id: S.nextId++, z: zidx, tp: tp, weight: weight, timeMax: timeMax, timeLeft: timeMax,
      pay: pay, status: 'wait'
    });
  }
  function getOrder(id) { for (var i = 0; i < S.orders.length; i++) if (S.orders[i].id === id) return S.orders[i]; return null; }
  function loadOrder(id) {
    if (S.phase !== 'open') return;
    if (S.carried) { toast('货舱已有一单，先投送'); return; }
    var o = getOrder(id); if (!o || o.status !== 'wait') return;
    if (o.weight > maxCargo()) { sfx('bad'); toast('超重！货舱上限 ' + maxCargo().toFixed(1) + ' kg'); return; }
    if (S.battery < 22) { sfx('bad'); toast('电量不足，先回起降坪充电'); return; }
    o.status = 'carried'; S.carried = o;
    S.dy = Math.max(S.dy, 3.0); S.charging = false;
    sfx('click'); toast('📦 装载 ' + o.tp.n + ' → ' + ZONES[o.z].n);
    renderUI();
  }
  function drop() {
    if (S.phase !== 'open' || !S.carried) { toast('货舱空空，先接一单装载'); return; }
    var o = S.carried, zn = ZONES[o.z];
    var dist = Math.hypot(S.dx - zn.x, S.dz - zn.z);
    var dh = Math.abs(S.dy - zn.y);
    var tol = dropTol();
    if (dh > 4.2) { toast('高度差太大，飞到光柱高度再投送'); return; }
    if (dist > tol + 3.0) { toast('离目标 ' + Math.round(dist) + ' 格太远，无法投送'); return; }
    var acc = clamp(1 - dist / (tol + 3.0), 0, 1);
    var ontime = o.timeLeft > 0;
    var fragileBreak = o.tp.k === 'fragile' && acc < o.tp.tol + (S.up.gimbal || 0) * 0.12;
    if (fragileBreak) {
      o.status = 'failed'; S.carried = null; S.combo = 0; S.rep = Math.max(0, S.rep - 4);
      sfx('bad'); toast('💥 易碎品摔碎了！口碑 −4');
      say('💥 <b>易碎品损毁</b>：' + zn.n + '，口碑 −4');
      renderUI(); return;
    }
    var mult = 1 + Math.min(1.2, S.combo * 0.12);
    var perfect = acc > 0.72;
    var q = perfect ? 1.3 : (acc > 0.4 ? 1.0 : 0.65);
    var tip = ontime ? Math.round(o.pay * (o.timeLeft / o.timeMax) * 0.45 * mult) : 0;
    var earn = Math.round(o.pay * q) + tip;
    S.cash += earn; S.revenue += earn; S.delivered++;
    if (ontime) { S.ontime++; S.combo++; S.bestCombo = Math.max(S.bestCombo, S.combo); popCombo(); }
    else { S.combo = 0; S.rep = Math.max(0, S.rep - 3); }
    S.rep = clamp(S.rep + (perfect ? 2 : 1), 0, 100);
    if (perfect) S.perfects++;
    addScore(earn * 2 + (perfect ? 50 : 0) + (ontime ? 30 : 0));
    sfx(perfect ? 'perfect' : 'coin');
    say((perfect ? '✨ 完美投送 ' : '✅ 投送 ') + '<b>' + zn.n + '</b> ' + o.tp.n + ' +¥' + earn +
      (perfect ? '（精度 ×1.3）' : '') + (tip ? ' · 小费 ¥' + tip : ''));
    if (perfect) grantAchv('perfect');
    if (o.tp.k === 'fragile' && perfect) grantAchv('fragile');
    if (S.delivered === 1) grantAchv('first');
    if (S.combo >= 10) grantAchv('combo10');
    if (S.rep >= 90) grantAchv('fame');
    o.status = 'done'; S.carried = null;
    renderUI();
  }
  function crash(reason) {
    if (S.phase !== 'open') return;
    S.crashes++; S.combo = 0; S.rep = Math.max(0, S.rep - 8); S.cash -= 15;
    S.hurtT = 0.5; $('hurtFlash').classList.add('on');
    if (S.carried) { S.carried.status = 'failed'; S.carried = null; }
    S.dx = HOME.x; S.dz = HOME.z; S.dy = 1.4; S.yaw = 0;
    S.battery = Math.round(maxBattery() * 0.35); S.charging = false;
    sfx('bad'); toast('💥 坠机：' + reason + '，维修 −¥15，口碑 −8');
    say('💥 <b>坠机</b>（' + reason + '）：包裹损毁，维修 −¥15，口碑 −8');
    renderUI();
  }
  function showOverlay(title, html, btn) {
    $('ovTitle').textContent = title; $('ovText').innerHTML = html; $('ovAgain').textContent = btn;
    $('overlay').classList.remove('hidden'); renderPanels();
  }
  function checkFail() {
    if (S.cash < 0 || S.rep < 20 || S.crashes >= 3) {
      S.phase = 'over';
      showOverlay('🛑 云翼停飞', '第 ' + S.day + ' 班次失败：' +
        (S.cash < 0 ? '现金断裂' : S.rep < 20 ? '口碑跌破 20' : '三次坠机') +
        '。<br>本局得分 ' + S.score + '，最佳 ' + (YG.best(ID) || 0) + '。机库升级与成就保留。', '重开物流站');
      return true;
    }
    return false;
  }
  function endShift() {
    if (S.phase !== 'open') return;
    S.phase = 'dayend';
    if (S.carried) { S.carried.status = 'expired'; S.carried = null; }
    var elec = Math.round(S.battUsed * 0.12);
    var rent = 40 + S.day * 4, maint = S.crashes * 15;
    S.cash -= (rent + elec + maint + 12);
    var target = 120 + S.day * 30;
    var star = (S.revenue >= target * 1.25 && S.crashes === 0 && S.ontime >= Math.ceil(S.dayOrders * 0.7)) ? 3 :
      (S.revenue >= target ? 2 : 1);
    if (S.day === 12 && S.ontime < 6) star = Math.min(star, 2);
    var bonus = star === 3 ? 70 : (star === 2 ? 30 : 0);
    S.cash += bonus;
    if (S.revenue >= target * 1.08 && S.crashes === 0) S.streak++; else S.streak = 0;
    var streakBonus = (S.streak === 3 ? 55 : (S.streak === 5 ? 120 : (S.streak >= 8 ? 240 : 0)));
    S.cash += streakBonus;
    addScore(star * 80 + streakBonus);
    if (S.crashes === 0 && S.delivered >= Math.ceil(S.dayOrders / 2)) grantAchv('nocrash');
    if (S.revenue >= 450) grantAchv('rich');
    if (S.day >= 6) grantAchv('day6');
    if (S.day >= 10) grantAchv('allzone');
    if (S.day >= bestDay) { bestDay = S.day; save('day', bestDay); }
    S.battHealth = Math.max(35, S.battHealth - 1.5); save('health', S.battHealth);
    if (checkFail()) return;
    if (S.day >= DAYS) {
      S.phase = 'win'; grantAchv('day12');
      showOverlay('🏆 云翼物流 · 山城命脉', '你守住了 12 个班次与台风夜急救！<br>最终得分 <b>' + S.score + '</b> · 现金 ¥' + S.cash +
        ' · 口碑 ' + Math.round(S.rep) + ' · 完美投送 ' + S.perfects, '再飞一轮');
      return;
    }
    showOverlay('📊 第 ' + S.day + ' 班次结算 ' + new Array(star + 1).join('⭐'),
      '营收 ¥' + S.revenue + ' · 送达 ' + S.delivered + '/' + S.dayOrders + ' · 准时 ' + S.ontime +
      ' · 完美 ' + S.perfects + ' · 坠机 ' + S.crashes +
      '<br>租金 −¥' + rent + ' · 电费 −¥' + elec + ' · 维护 −¥' + maint + ' · 场地 −¥12' +
      '<br>星级与连胜奖金 +¥' + (bonus + streakBonus) + ' · 现有现金 ¥' + S.cash +
      '<br><span style="color:#a3e635">电池健康 ' + Math.round(S.battHealth) + '%</span>',
      '进入第 ' + (S.day + 1) + ' 班次');
  }
  function nextDay() {
    if (S.phase === 'dayend') { S.day++; beginShift(); }
    else if (S.phase === 'over' || S.phase === 'win' || S.phase === 'idle') startNew();
  }

  function update(dt) {
    if (S.toastT > 0) { S.toastT -= dt; if (S.toastT <= 0) $('toast').classList.remove('show'); }
    if (S.hurtT > 0) { S.hurtT -= dt; if (S.hurtT <= 0) $('hurtFlash').classList.remove('on'); }
    if (S.phase !== 'open') return;
    var d = dt, k = S.ctrl;
    S.dayTime -= d; S.spawnT -= d;
    if (S.spawnT <= 0 && S.spawned < S.dayOrders) {
      spawnOrder(); S.spawned++;
      S.spawnT = Math.max(2.2, 5.4 - S.day * 0.18) * (0.75 + Math.random() * 0.5);
    }
    // 订单倒计时
    for (var i = 0; i < S.orders.length; i++) {
      var o = S.orders[i];
      if (o.status === 'wait' || o.status === 'carried') {
        o.timeLeft -= d;
        if (o.timeLeft <= 0 && o.status === 'wait') {
          o.status = 'expired'; S.rep = Math.max(0, S.rep - 3); S.combo = 0;
          sfx('bad'); toast('⏰ 订单超时，口碑 −3');
        }
      }
    }
    // 转向与飞行
    if (k.q || k.arrowleft) S.yaw -= 2.0 * d;
    if (k.r || k.arrowright) S.yaw += 2.0 * d;
    var fwd = ((k.w || k.arrowup) ? 1 : 0) - ((k.s || k.arrowdown) ? 1 : 0) + S.touchZ;
    var str = (k.d ? 1 : 0) - (k.a ? 1 : 0) + S.touchX;
    var vert = ((k[' '] || k.up) ? 1 : 0) - ((k.shift || k.down) ? 1 : 0) + S.touchY;
    var homeDist = Math.hypot(S.dx - HOME.x, S.dz - HOME.z);
    if (homeDist < 2.6 && S.dy < 2.6 && !S.carried) {
      S.charging = true;
      S.battery = Math.min(maxBattery(), S.battery + maxBattery() / chargeTime() * d);
      S.battUsed += 0;
      if (S.battery >= maxBattery() - 0.5) { S.battery = maxBattery(); if (!S.chargeT) { toast('🔋 充电完成'); sfx('good'); } S.chargeT = 1.2; }
      if (S.chargeT > 0) S.chargeT -= d;
    } else S.charging = false;
    var spd = (5.0 + (S.up.motor || 0) * 0.75) * d;
    var fx = Math.sin(S.yaw), fz = -Math.cos(S.yaw), rx = Math.cos(S.yaw), rz = Math.sin(S.yaw);
    var windX = Math.cos(S.windDir) * S.wind * 0.13 * (1 - (S.up.radar || 0) * 0.25) * d;
    var windZ = Math.sin(S.windDir) * S.wind * 0.13 * (1 - (S.up.radar || 0) * 0.25) * d;
    S.dx += (fx * fwd + rx * str) * spd + windX;
    S.dz += (fz * fwd + rz * str) * spd + windZ;
    S.dy = clamp(S.dy + vert * 3.6 * d, 1.1, 15);
    S.dx = clamp(S.dx, -17, 17); S.dz = clamp(S.dz, -17, 17);
    // 耗电
    var headwind = Math.max(0, -(fx * Math.cos(S.windDir) + fz * Math.sin(S.windDir))) * S.wind * 0.25;
    var cold = S.carried ? S.carried.tp.cold : 0;
    var load = S.carried ? S.carried.weight * 0.18 : 0;
    var drain = (0.55 + load + headwind + cold) * d;
    if (!S.charging) { S.battery -= drain; S.battUsed += drain; }
    // 碰撞检测
    for (var b = 0; b < BUILDINGS.length; b++) {
      var bd = BUILDINGS[b];
      if (Math.abs(S.dx - bd.x) < bd.w / 2 + 0.45 && Math.abs(S.dz - bd.z) < bd.d / 2 + 0.45 && S.dy < bd.h + 0.4) {
        crash('撞上楼宇'); break;
      }
    }
    for (var t = 0; t < TOWERS.length && S.phase === 'open'; t++) {
      var tw = TOWERS[t];
      if (Math.hypot(S.dx - tw.x, S.dz - tw.z) < 0.85 && S.dy < tw.h) { crash('撞上禁飞塔'); break; }
    }
    if (S.battery <= 0 && S.phase === 'open') { S.battery = 0; crash('电量耗尽坠落'); }
    S.orders = S.orders.filter(function (x) { return x.status !== 'done' && x.status !== 'failed' && x.status !== 'expired'; });
    if (checkFail()) return;
    if (S.dayTime <= 0 || (S.spawned >= S.dayOrders && S.orders.length === 0 && !S.carried)) { endShift(); return; }
    S.uiT += d;
    if (S.uiT >= 0.16) { S.uiT = 0; renderUI(); }
  }

  function renderUI() {
    $('cash').textContent = '¥' + Math.round(S.cash);
    $('rep').textContent = Math.round(S.rep);
    $('extra').textContent = S.day + '/' + DAYS;
    $('best').textContent = YG.best(ID) || '--';
    $('eventBanner').textContent = S.event;
    var mb = maxBattery();
    $('batteryBar').innerHTML = '🔋 电量 ' + Math.round(S.battery) + '/' + mb + (S.charging ? ' ⚡充电中' : '') +
      '<div class="bar"><i id="battFill" style="width:' + clamp(S.battery / mb * 100, 0, 100) + '%;background:' + (S.battery < 25 ? '#f87171' : 'var(--lime)') + '"></i></div>';
    var target = S.carried ? ZONES[S.carried.z] : null;
    var dist = target ? Math.round(Math.hypot(S.dx - target.x, S.dz - target.z)) : 0;
    var hud = '第 ' + S.day + '/' + DAYS + ' 班次 · ' + S.weather + ' 风力 ' + S.wind.toFixed(1) +
      ' · ' + (S.phase === 'shop' ? '整备中' : (S.phase === 'open' ? '剩余 ' + Math.ceil(S.dayTime) + 's' : '结算')) +
      ' · 现金 ¥' + Math.round(S.cash) + ' · 口碑 ' + Math.round(S.rep) +
      ' · 连击 ' + S.combo + ' · 送达 ' + S.delivered + '/' + S.dayOrders +
      (target ? ' · 目标 ' + target.n + ' ' + dist + ' 格' : ' · 待接单') +
      ' · 电池健康 ' + Math.round(S.battHealth) + '%';
    $('hudline').textContent = hud;
    var oh = '';
    $('orderHint').textContent = '待接 ' + S.orders.filter(function (x) { return x.status === 'wait'; }).length + ' · 已送 ' + S.delivered + '/' + S.dayOrders;
    if (!S.orders.length) oh = '<div style="color:var(--muted);font-size:12px;padding:10px 0">' + (S.phase === 'shop' ? '点「开始第 ' + S.day + ' 班次」派单' : '等待调度台派单……') + '</div>';
    for (var i = 0; i < S.orders.length; i++) {
      var o = S.orders[i], zn = ZONES[o.z];
      var urgent = (o.status === 'wait' || o.status === 'carried') && o.timeLeft < 12;
      oh += '<div class="order' + (urgent ? ' urgent' : '') + '">' +
        '<div class="top"><span>' + o.tp.n + ' → ' + zn.n + '</span><span style="color:var(--gold)">¥' + o.pay + '</span></div>' +
        '<div class="meta">重量 ' + o.weight.toFixed(1) + 'kg' + (o.tp.cold ? ' · ❄️ 冷链耗电' : '') +
        ' · ' + (o.status === 'wait' ? '待装载' : '已装载 · 飞向光柱投送') + '</div>' +
        '<div class="bar"><i style="width:' + clamp(o.timeLeft / o.timeMax * 100, 0, 100) + '%;background:' + (urgent ? '#f87171' : 'var(--lime)') + '"></i></div>' +
        '<div class="row2"><span style="font-size:11px;color:var(--muted)">时限 ' + Math.max(0, Math.ceil(o.timeLeft)) + 's</span>' +
        (S.phase === 'open' && o.status === 'wait' ? '<button class="mini gold" data-act="load" data-id="' + o.id + '">📦 装载起飞</button>' : '') +
        '</div></div>';
    }
    $('orderList').innerHTML = oh;
    $('flightBar').innerHTML = '<span class="chip">📦 载重 ' + (S.carried ? S.carried.weight.toFixed(1) : '0.0') + '/' + maxCargo().toFixed(1) + ' kg</span>' +
      '<span class="chip">🧭 风向 ' + Math.round(S.windDir * 180 / Math.PI) + '° · 漂移 ' + S.wind.toFixed(1) + '</span>' +
      '<span class="chip">🗼 坠机 ' + S.crashes + '/3</span>' +
      '<button class="mini' + (S.phase === 'shop' ? ' gold' : '') + '" data-act="open">' +
      (S.phase === 'shop' ? '🚁 开始第 ' + S.day + ' 班次' : (S.phase === 'open' ? '班次进行中…' : '进入下一班次')) + '</button>';
  }
  function renderPanels() {
    var uh = '';
    for (var u = 0; u < UPGRADES.length; u++) {
      var it = UPGRADES[u], lv = S.up[it.k] || 0, maxed = lv >= it.max;
      uh += '<div class="item"><span><b style="color:var(--soft)">' + it.n + '</b> Lv.' + lv + '/' + it.max +
        '<br><span style="color:var(--muted);font-size:10px">' + it.desc + '</span></span>' +
        '<button class="mini' + (maxed ? '' : ' gold') + '" data-act="up" data-k="' + it.k + '"' + (maxed ? ' disabled' : '') + '>' +
        (maxed ? '满级' : '¥' + upCost(it, lv)) + '</button></div>';
    }
    uh += '<div class="item"><span><b style="color:var(--soft)">🔋 更换电池</b> 当前健康 ' + Math.round(S.battHealth) + '%' +
      '<br><span style="color:var(--muted);font-size:10px">健康度影响实际电量上限</span></span>' +
      '<button class="mini gold" data-act="batt">¥90</button></div>';
    $('panelUp').innerHTML = uh;
    var zh = '';
    for (var z = 0; z < ZONES.length; z++) {
      var zn = ZONES[z], un = z < unlockedZones();
      zh += '<div class="item"><span><span style="color:' + zn.color + '">●</span> <b>' + zn.n + '</b>' +
        '<br><span style="color:var(--muted);font-size:10px">' + (un ? '已通航 · 高度 ' + zn.y + ' · 距起降坪 ' + Math.round(Math.hypot(zn.x, zn.z - 13)) + ' 格' : '第 ' + zn.unlock * 2 + ' 班次解锁') + '</span></span>' +
        '<b style="color:' + (un ? 'var(--lime)' : 'var(--muted)') + '">' + (un ? '通航' : '🔒') + '</b></div>';
    }
    $('panelZones').innerHTML = zh;
    var ah = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">最高班次 ' + bestDay + ' · 历史最佳 ' + (YG.best(ID) || 0) + '</div><div id="achv">';
    for (var a = 0; a < ACHV.length; a++) ah += '<span class="badge' + (S.achv[ACHV[a].k] ? ' got' : '') + '" title="' + ACHV[a].d + '">' + (S.achv[ACHV[a].k] ? '🏅 ' : '') + ACHV[a].n + '</span>';
    ah += '</div>';
    $('panelAchv').innerHTML = ah;
  }

  function drawScene() {
    if (!glOK || !r) return;
    var now = performance.now() / 1000;
    var fx = Math.sin(S.yaw), fz = -Math.cos(S.yaw);
    var eye = [S.dx - fx * 7.5, S.dy + 4.6, S.dz - fz * 7.5];
    var target = [S.dx + fx * 4, S.dy, S.dz + fz * 4];
    r.begin(eye, target, 62, 18, 60);
    r.draw('plane', { pos: [0, -.05, 0], scl: [42, 1, 42], color: '#1d3340' });
    for (var g = -16; g <= 16; g += 4) {
      r.draw('box', { pos: [g, .01, 0], scl: [.05, .02, 34], color: '#3b5a68', alpha: .3 });
      r.draw('box', { pos: [0, .01, g], scl: [34, .02, .05], color: '#3b5a68', alpha: .3 });
    }
    // 起降坪
    r.push(); r.translate(HOME.x, 0, HOME.z);
    r.draw('cyl', { pos: [0, .04, 0], scl: [2.4, .08, 2.4], color: '#166534', emis: .2 });
    r.draw('torus', { pos: [0, .12, 0], scl: [2.3, 2.3, 2.3], color: '#a3e635', emis: .6, rx: Math.PI / 2 });
    r.pop();
    // 楼宇
    for (var b = 0; b < BUILDINGS.length; b++) {
      var bd = BUILDINGS[b];
      r.push(); r.translate(bd.x, 0, bd.z);
      r.draw('box', { pos: [0, bd.h / 2, 0], scl: [bd.w, bd.h, bd.d], color: bd.c });
      r.draw('box', { pos: [0, bd.h + .08, 0], scl: [bd.w + .2, .16, bd.d + .2], color: '#8fb3a8' });
      r.pop();
    }
    // 禁飞塔
    for (var t = 0; t < TOWERS.length && t < 3 + Math.floor(S.day / 2); t++) {
      var tw = TOWERS[t];
      r.draw('cyl', { pos: [tw.x, tw.h / 2, tw.z], scl: [.45, tw.h, .45], color: '#6b7280' });
      r.draw('sphere', { pos: [tw.x, tw.h + .25, tw.z], scl: [.3 + Math.sin(now * 6 + t) * .06, .3, .3], color: '#ef4444', emis: .8 });
    }
    // 空投点光柱
    for (var z = 0; z < ZONES.length; z++) {
      if (z >= unlockedZones()) continue;
      var zn = ZONES[z], active = S.carried && S.carried.z === z;
      r.push(); r.translate(zn.x, 0, zn.z);
      M3D.models.building(r, { color: zn.color, h: Math.max(2, zn.y - 1) });
      r.draw('cyl', { pos: [0, zn.y + 2, 0], scl: [active ? 1.7 : 1.1, 4.5, active ? 1.7 : 1.1], color: zn.color, emis: .6, alpha: active ? .4 : .22 });
      r.draw('torus', { pos: [0, zn.y, 0], scl: [active ? 2.2 + Math.sin(now * 6) * .2 : 1.5, 1.5, 1.5], color: active ? '#f4c95d' : zn.color, emis: .7, rx: Math.PI / 2 });
      r.pop();
    }
    // 无人机
    r.push(); r.translate(S.dx, S.dy, S.dz); r.rotateY(S.yaw);
    r.draw('box', { pos: [0, 0, 0], scl: [.95, .28, .95], color: '#facc15', emis: .15 });
    r.draw('box', { pos: [0, -.3, 0], scl: [.55, .3, .55], color: S.carried ? '#f472b6' : '#38bdf8' });
    var rot = now * 28;
    var rp = [[.75, .75], [-.75, .75], [.75, -.75], [-.75, -.75]];
    for (var i = 0; i < 4; i++) {
      r.draw('cyl', { pos: [rp[i][0], .18, rp[i][1]], scl: [.42, .05, .42], color: '#e2e8f0', alpha: .7, ry: rot });
    }
    r.pop();
    // 雨 / 雾粒子
    if (S.weather === '阵雨' || S.weather === '台风') {
      for (var m = 0; m < 40; m++) {
        var px = ((m * 7.31) % 36) - 18, pz = ((m * 13.17) % 36) - 18;
        var py = 14 - ((now * 11 + m * 1.7) % 14);
        r.draw('box', { pos: [px, py, pz], scl: [.04, .8, .04], color: '#93c5fd', emis: .5, alpha: .55 });
      }
    }
  }

  var last = performance.now();
  function frame(now) {
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    update(dt); drawScene(); requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  var keys = {};
  S.ctrl = keys; S.touchX = 0; S.touchZ = 0; S.touchY = 0;
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'e') { e.preventDefault(); if (S.phase === 'open') drop(); return; }
    if (k === 'enter') { if (S.phase !== 'open') onOverlay(); return; }
    keys[k === 'arrowup' ? 'arrowup' : k === 'arrowdown' ? 'arrowdown' : k === 'arrowleft' ? 'arrowleft' : k === 'arrowright' ? 'arrowright' : k] = true;
    if (['w', 'a', 's', 'd', 'q', 'r', ' ', 'shift', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].indexOf(k) >= 0) e.preventDefault();
  });
  window.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    keys[k === 'arrowup' ? 'arrowup' : k === 'arrowdown' ? 'arrowdown' : k === 'arrowleft' ? 'arrowleft' : k === 'arrowright' ? 'arrowright' : k] = false;
  });
  function hold(id, dx, dz, dy) {
    var el = $(id); if (!el) return;
    el.addEventListener('pointerdown', function (e) { S.touchX = dx; S.touchZ = dz; S.touchY = dy; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { el.addEventListener(ev, function () { if (S.touchX === dx && S.touchZ === dz && S.touchY === dy) { S.touchX = 0; S.touchZ = 0; S.touchY = 0; } }); });
  }
  hold('mFwd', 0, 1, 0); hold('mBack', 0, -1, 0); hold('mLeft', -1, 0, 0); hold('mRight', 1, 0, 0);
  $('mUp').addEventListener('pointerdown', function (e) { S.touchY = 1; e.preventDefault(); });
  $('mDown').addEventListener('pointerdown', function (e) { S.touchY = -1; e.preventDefault(); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
    $('mUp').addEventListener(ev, function () { if (S.touchY === 1) S.touchY = 0; });
    $('mDown').addEventListener(ev, function () { if (S.touchY === -1) S.touchY = 0; });
  });
  $('mDrop').addEventListener('click', drop);
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || t.tagName !== 'BUTTON') return;
    var act = t.getAttribute('data-act');
    if (act === 'load') loadOrder(Number(t.getAttribute('data-id')));
    else if (act === 'up') buyUpgrade(t.getAttribute('data-k'));
    else if (act === 'batt') replaceBattery();
    else if (act === 'open') { if (S.phase === 'shop') openShift(); else nextDay(); }
  });
  document.querySelectorAll('.tab').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      ['up', 'zones', 'achv'].forEach(function (k) {
        $('panel' + k.charAt(0).toUpperCase() + k.slice(1)).classList.toggle('hidden', k !== b.getAttribute('data-tab'));
      });
    });
  });
  function onOverlay() {
    if (S.phase === 'win' && S.day < DAYS) { S.day++; beginShift(); }
    else if (S.phase === 'over' || S.phase === 'dayend' || S.phase === 'idle') nextDay();
  }
  $('ovAgain').addEventListener('click', onOverlay);
  $('newBtn').addEventListener('click', startNew);
  $('endBtn').addEventListener('click', endShift);
  $('soundBtn').addEventListener('click', function () { this.textContent = YG.toggleSound() ? '🔊 音效开' : '🔇 音效关'; });
  $('best').textContent = YG.best(ID) || '--';
  renderPanels(); drawScene();
})();
