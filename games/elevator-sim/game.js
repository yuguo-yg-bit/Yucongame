/* 玉国游戏 · 电梯调度师：摩天调度局 —— 12 天经营 / 车费-支出-口碑循环 / 乘客类型 / 疲劳维保 / 升级雇员 / 考核日 BOSS */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var KEY = 'elevator_sim';
  var DAYS = [
    { n: '试营业', floors: 6, elevators: 1, goal: 8, goalMoney: 60, spawn: 2.6 },
    { n: '初露锋芒', floors: 6, elevators: 1, goal: 10, goalMoney: 80, spawn: 2.4 },
    { n: '街坊口碑', floors: 6, elevators: 1, goal: 12, goalMoney: 100, spawn: 2.2 },
    { n: '写字楼入驻', floors: 8, elevators: 2, goal: 14, goalMoney: 130, spawn: 2.0 },
    { n: '急件高峰', floors: 8, elevators: 2, goal: 16, goalMoney: 160, spawn: 1.8 },
    { n: '老人关怀日', floors: 8, elevators: 2, goal: 16, goalMoney: 180, spawn: 1.7 },
    { n: 'VIP 到访', floors: 10, elevators: 2, goal: 18, goalMoney: 220, spawn: 1.6 },
    { n: '早晚高峰', floors: 10, elevators: 2, goal: 20, goalMoney: 260, spawn: 1.4 },
    { n: '商厦沸腾', floors: 10, elevators: 2, goal: 22, goalMoney: 300, spawn: 1.3 },
    { n: '口碑危机', floors: 12, elevators: 3, goal: 24, goalMoney: 340, spawn: 1.2 },
    { n: '全城聚焦', floors: 12, elevators: 3, goal: 26, goalMoney: 390, spawn: 1.1 },
    { n: '摩天考核日', floors: 12, elevators: 3, goal: 32, goalMoney: 480, spawn: 0.95, boss: true }
  ];
  var TYPES = {
    normal: { label: '普通', pat: 16, fare: 1, cls: '' },
    urgent: { label: '急件', pat: 9, fare: 2, cls: 'urgent' },
    elder: { label: '老人', pat: 22, fare: 1, cls: 'elder' },
    vip: { label: 'VIP', pat: 8, fare: 3, cls: 'vip' }
  };
  var COST = { speed: 80, cap: 90, maint: 120, staff: 150 };
  var S = {}, P = {}, tickTimer = 0, bannerTimer = 0, pid = 0, eid = 0;

  function loadP() {
    function j(k, def) { try { return JSON.parse(localStorage.getItem('yuconfin_es_' + k)) || def; } catch (e) { return def; } }
    P.up = j('up', { speed: 1, cap: 1, maint: 0, staff: 0 });
    P.unlocked = j('unlocked', 1);
    P.ach = j('ach', {});
  }
  function saveP() {
    try {
      localStorage.setItem('yuconfin_es_up', JSON.stringify(P.up));
      localStorage.setItem('yuconfin_es_unlocked', JSON.stringify(P.unlocked));
      localStorage.setItem('yuconfin_es_ach', JSON.stringify(P.ach));
    } catch (e) {}
  }
  function fresh() {
    S = { day: 0, money: 60, score: 0, rep: 70, delivered: 0, combo: 0, maxCombo: 0,
      faults: 0, phase: '清晨', timeLeft: 45, running: false, pending: 'start',
      dayDelivered: 0, dayIncome: 0, dayExpense: 0, wage: 0,
      elevators: [], passengers: [], sel: 0, staffWork: 0, over: false };
  }
  function cfg() { return DAYS[S.day]; }
  function capOf() { return 2 + (P.up.cap - 1); }
  function speedOf() { return Math.max(1, 5 - (P.up.speed - 1)); }
  function comboMult() { return 1 + Math.min(1, S.combo * 0.1); }

  function makeElevator() {
    return { id: ++eid, floor: 1, target: 1, moving: false, door: false, load: [],
      fatigue: 0, fault: false };
  }
  function initDay() {
    var c = cfg();
    S.dayDelivered = 0; S.dayIncome = 0; S.dayExpense = 0; S.timeLeft = 45;
    S.combo = 0; S.passengers = []; S.phase = '清晨'; S.faults = 0;
    S.wage = P.up.staff * 15;
    S.elevators = [];
    for (var i = 0; i < c.elevators; i++) S.elevators.push(makeElevator());
    S.sel = 0;
    $('overlay').classList.add('hidden');
    banner('第 ' + (S.day + 1) + ' 天 · ' + c.n);
    hud(); renderShaft(); renderFloorCtrl();
    clearInterval(tickTimer);
    tickTimer = setInterval(tick, 1000);
    S.running = true;
  }
  function start() { fresh(); initDay(); }

  function spawnPassenger() {
    var c = cfg();
    if (S.passengers.length >= 8 + c.elevators) return;
    var f = 1 + YG.randInt(c.floors), to = 1 + YG.randInt(c.floors);
    if (to === f) to = to % c.floors + 1;
    var roll = Math.random();
    var type = 'normal';
    if (S.day >= 3 && roll < 0.18) type = 'urgent';
    else if (S.day >= 4 && roll < 0.32) type = 'elder';
    else if (S.day >= 6 && roll < 0.42) type = 'vip';
    var info = TYPES[type];
    S.passengers.push({ id: ++pid, floor: f, to: to, type: type,
      pat: info.pat, patMax: info.pat, in: false, inElevator: null, targetFloor: to });
  }

  function tick() {
    if (!S.running) return;
    // 时段变化（影响客流）
    var elapsed = 45 - S.timeLeft;
    S.phase = elapsed < 15 ? '清晨' : elapsed < 30 ? (cfg().boss ? '正午高峰' : '日间') : '傍晚高峰';
    // 生成乘客
    var rate = cfg().spawn * (S.phase === '傍晚高峰' || S.phase === '正午高峰' ? 0.72 : 1);
    rate *= (S.rep < 40 ? 1.5 : S.rep > 85 ? 0.82 : 1);
    if (Math.random() < 1 / Math.max(0.5, rate)) spawnPassenger();
    // 电梯运行推进
    S.elevators.forEach(function (e) {
      if (e.fault || !e.moving) return;
      if (e.floor < e.target) e.floor++;
      else if (e.floor > e.target) e.floor--;
      else { e.moving = false; e.door = true; onArrive(e); }
      e.fatigue += P.up.maint ? 0.6 : 1;
      S.dayExpense += 2;
      if (e.fatigue >= 100 && !e.fault) {
        e.fault = true; S.faults++;
        msg(e.id + ' 号电梯过度疲劳，故障停运！'); YG.bad();
        // 车内乘客退回原层等待
        e.load.forEach(function (p) { p.in = false; p.inElevator = null; p.floor = e.floor; p.targetFloor = p.to; });
        e.load = [];
      }
    });
    // 乘客耐心
    var left = 0;
    S.passengers.forEach(function (p) {
      if (p.in && p.inElevator && p.inElevator.fault) return;
      p.pat -= 1;
      if (p.pat <= 0 && !p.in) { left++; }
    });
    if (left > 0) {
      S.passengers = S.passengers.filter(function (p) {
        if (p.pat <= 0 && !p.in) { S.rep = Math.max(0, S.rep - 3 * left); return false; }
        return true;
      });
      S.combo = 0; msg('有 ' + left + ' 位乘客等不及投诉了，口碑下滑'); YG.bad();
    }
    // 调度员自动接送
    if (P.up.staff > 0 && Math.random() < P.up.staff * 0.35) autoDispatch();
    // 时间
    S.timeLeft--;
    if (S.timeLeft <= 0) { endDay(); return; }
    if (S.rep <= 0) { endDay(); return; }
    hud(); renderShaft();
  }

  function onArrive(e) {
    // 送达：目标楼层下客
    var dropped = e.load.filter(function (p) { return p.targetFloor === e.floor; });
    dropped.forEach(function (p) {
      var info = TYPES[p.type], dist = Math.abs(p.to - p.floor);
      var fare = Math.max(5, dist * 5) * info.fare * comboMult() * (S.rep > 85 ? 1.15 : 1);
      fare = Math.round(fare);
      S.money += fare; S.score += fare; S.dayIncome += fare;
      S.delivered++; S.dayDelivered++; S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
      S.rep = Math.min(100, S.rep + 1);
    });
    e.load = e.load.filter(function (p) { return p.targetFloor !== e.floor; });
    if (dropped.length) { msg(e.id + ' 号送达 ' + dropped.length + ' 人，车费 +' + dropped.reduce(function (a, p) { return a; }, 0)); YG.good(); floatText('+' + dropped.length + ' 送达'); }
    // 本层候客上梯
    var waiting = S.passengers.filter(function (p) { return !p.in && p.floor === e.floor; });
    var space = capOf() - e.load.length;
    waiting.slice(0, Math.max(0, space)).forEach(function (p) {
      p.in = true; p.inElevator = e; p.targetFloor = p.to; e.load.push(p);
    });
    if (!dropped.length && waiting.length) msg(e.id + ' 号接上 ' + Math.min(space, waiting.length) + ' 人');
    hud(); renderShaft();
  }

  function selectElevator(i) {
    if (!S.running) return;
    S.sel = Math.max(0, Math.min(S.elevators.length - 1, i)); YG.click();
    hud(); renderShaft(); renderFloorCtrl();
    msg('已选中 ' + (S.sel + 1) + ' 号电梯，点楼层派遣');
  }
  function goTo(f) {
    if (!S.running) return;
    var e = S.elevators[S.sel];
    if (!e || e.fault) { YG.bad(); msg('该电梯故障或不存在'); return; }
    if (e.moving) { msg('电梯运行中，请稍候'); return; }
    if (f === e.floor) { toggleDoor(); return; }
    e.target = f; e.moving = true; e.door = false;
    msg((S.sel + 1) + ' 号电梯前往 ' + f + 'F'); YG.click();
    renderShaft();
  }
  function toggleDoor() {
    if (!S.running) return;
    var e = S.elevators[S.sel];
    if (!e || e.fault || e.moving) { YG.bad(); return; }
    if (!e.door) { e.door = true; onArrive(e); msg((S.sel + 1) + ' 号电梯开门'); }
    else { e.door = false; msg('门已关闭'); }
    YG.click(); renderShaft(); hud();
  }
  function maintain() {
    if (!S.running) return;
    var e = S.elevators[S.sel];
    if (!e) return;
    if (S.money < 40) { YG.bad(); msg('资金不足'); return; }
    S.money -= 40; e.fatigue = 0; e.fault = false;
    msg((S.sel + 1) + ' 号电梯完成维保'); YG.good(); hud(); renderShaft();
  }
  function autoDispatch() {
    var e = S.elevators.find(function (x) { return !x.fault && !x.moving; });
    if (!e) return;
    var waiting = S.passengers.filter(function (p) { return !p.in; });
    var inCar = S.elevators.reduce(function (a, x) { return a.concat(x.load); }, []);
    var target = null;
    if (waiting.length) target = waiting.reduce(function (a, b) { return a.pat < b.pat ? a : b; });
    else if (inCar.length) target = inCar[0];
    if (!target) return;
    var dest = target.in ? target.targetFloor : target.floor;
    if (dest === e.floor) { e.door = true; onArrive(e); }
    else { e.target = dest; e.moving = true; e.door = false; }
  }

  function endDay() {
    S.running = false; clearInterval(tickTimer);
    var c = cfg();
    S.money -= S.wage; S.dayExpense += S.wage;
    var pass = S.rep > 0 && S.dayDelivered >= c.goal && S.dayIncome >= c.goalMoney;
    var stars = pass ? (1 + (S.rep >= 85 ? 1 : 0) + (S.faults === 0 ? 1 : 0)) : 0;
    var isNew = YG.best(KEY + '_best', S.score);
    if (pass) {
      if (S.day + 2 > P.unlocked) P.unlocked = Math.min(12, S.day + 2);
      if (c.boss) P.ach.boss = true;
      if (S.maxCombo >= 10) P.ach.combo10 = true;
      if (S.faults === 0) P.ach.nofault = true;
    }
    saveP();
    $('ovTitle').textContent = pass ? ('第 ' + (S.day + 1) + ' 天达标 · ' + '★'.repeat(stars) + '☆'.repeat(3 - stars)) : '经营未达标';
    $('ovText').innerHTML = '送达 <b>' + S.dayDelivered + '/' + c.goal + '</b> · 车费 <b>' + S.dayIncome + '/' + c.goalMoney +
      '</b> · 口碑 <b>' + S.rep + '</b> · 电费 <b>' + S.dayExpense + '</b> · 薪水 <b>' + S.wage + '</b>' +
      '<br>资金 <b>' + S.money + '</b> · 总分 <b>' + S.score + '</b>' +
      (!pass ? '<br>（口碑归零或未完成当日目标）' : '') + (isNew ? '<br>🎉 新纪录！' : '');
    $('ovAgain').textContent = pass ? (S.day >= 11 ? '再来一局' : '进入第 ' + (S.day + 2) + ' 天') : '重试本日';
    S.pending = pass ? (S.day >= 11 ? 'restart' : 'next') : 'retry';
    $('overlay').classList.remove('hidden'); hud(); YG.good && pass ? YG.good() : YG.bad();
  }

  function hud() {
    $('score').textContent = S.score;
    $('money').textContent = S.money;
    $('rep').textContent = S.rep;
    $('delivered').textContent = S.delivered;
    $('best').textContent = YG.best(KEY + '_best') || 0;
    var c = cfg();
    $('lvTag').textContent = '第 ' + (S.day + 1) + ' 天 · ' + c.n;
    $('lvTag').classList.toggle('boss', !!c.boss);
    $('dayInfo').innerHTML = '目标 送达 <b>' + c.goal + '</b> / 车费 <b>' + c.goalMoney + '</b> · ' + c.floors + ' 层 · ' + c.elevators + ' 梯';
    $('timeTag').textContent = Math.max(0, S.timeLeft) + 's';
    $('dayDelivered').textContent = S.dayDelivered;
    $('dayGoal').textContent = c.goal;
    $('goalBar').style.width = Math.min(100, S.dayDelivered / c.goal * 100) + '%';
    $('repNum').textContent = S.rep;
    $('repBar').style.width = S.rep + '%';
    $('phaseTag').textContent = S.phase;
    $('income').textContent = S.dayIncome;
    $('expense').textContent = S.dayExpense - S.wage;
    $('wage').textContent = S.wage;
    $('comboTag').textContent = '×' + comboMult().toFixed(1) + ' (连' + S.combo + ')';
    $('lvSpeed').textContent = 'Lv' + P.up.speed;
    $('lvCap').textContent = 'Lv' + P.up.cap;
    $('lvMaint').textContent = 'Lv' + P.up.maint;
    $('lvStaff').textContent = 'Lv' + P.up.staff;
    $('costSpeed').textContent = COST.speed * P.up.speed;
    $('costCap').textContent = COST.cap * P.up.cap;
    $('costMaint').textContent = COST.maint * (P.up.maint + 1);
    $('costStaff').textContent = COST.staff * (P.up.staff + 1);
  }

  function renderShaft() {
    var c = cfg(), html = '';
    for (var f = c.floors; f >= 1; f--) {
      var cars = '';
      S.elevators.forEach(function (e, i) {
        if (e.floor !== f) return;
        cars += '<div class="es-car' + (i === S.sel ? ' sel' : '') + (e.fault ? ' fault' : '') + '" data-e="' + i + '" title="' + (i + 1) + '号电梯">' + (i + 1) + '</div>';
      });
      var pax = '';
      S.passengers.forEach(function (p) {
        if (p.in || p.floor !== f) return;
        var info = TYPES[p.type];
        pax += '<span class="es-pax ' + info.cls + '">' + info.label + '→' + p.to + 'F <span class="pat"><i style="width:' + Math.max(0, p.pat / p.patMax * 100) + '%"></i></span></span>';
      });
      var hasCar = S.elevators.some(function (e) { return e.floor === f; });
      html += '<div class="es-floor' + (hasCar ? ' cur' : '') + '"><span class="es-num">' + f + 'F</span><div class="es-cars">' + cars + '</div><div class="es-wait">' + pax + '</div></div>';
    }
    $('shaft').innerHTML = html;
  }
  function renderFloorCtrl() {
    var c = cfg(), target = S.elevators[S.sel] ? S.elevators[S.sel].target : -1, html = '';
    for (var f = 1; f <= c.floors; f++) html += '<button class="' + (f === target ? 'tgt' : '') + '" data-f="' + f + '">' + f + '</button>';
    $('floorCtrl').innerHTML = html;
  }
  function msg(t) { $('msg').textContent = t; }
  function floatText(t) {
    var d = document.createElement('div');
    d.className = 'float'; d.textContent = t; d.style.color = '#f4c95d';
    d.style.left = (window.innerWidth / 2 - 14) + 'px'; d.style.top = '38%';
    document.body.appendChild(d);
    setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 820);
  }
  function banner(txt) {
    var b = $('banner'); b.textContent = txt; b.classList.add('show');
    clearTimeout(bannerTimer); bannerTimer = setTimeout(function () { b.classList.remove('show'); }, 1300);
  }

  function upgrade(k) {
    var cost = COST[k] * (k === 'speed' || k === 'cap' ? P.up[k] : P.up[k] + 1);
    if (S.money < cost) { YG.bad(); msg('资金不足'); return; }
    S.money -= cost; P.up[k]++;
    saveP(); hud(); YG.good(); banner('升级成功：' + k + ' Lv' + P.up[k]);
  }

  $('floorCtrl').addEventListener('click', function (e) {
    var b = e.target.closest('[data-f]');
    if (b) goTo(parseInt(b.dataset.f, 10));
  });
  $('shaft').addEventListener('click', function (e) {
    var c = e.target.closest('[data-e]');
    if (c) selectElevator(parseInt(c.dataset.e, 10));
  });
  $('doorBtn').addEventListener('click', toggleDoor);
  $('maintBtn').addEventListener('click', maintain);
  document.querySelector('.side').addEventListener('click', function (e) {
    var b = e.target.closest('[data-up]');
    if (b) upgrade(b.dataset.up);
  });
  window.addEventListener('keydown', function (e) {
    if (!S.running) return;
    var k = e.key.toLowerCase();
    if (k >= '1' && k <= '9') { goTo(parseInt(k, 10)); e.preventDefault(); }
    else if (e.code === 'Space') { toggleDoor(); e.preventDefault(); }
    else if (k === 'q') selectElevator(S.sel - 1);
    else if (k === 'e') selectElevator(S.sel + 1);
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () {
    YG.click();
    if (S.pending === 'next') { S.day = Math.min(11, S.day + 1); initDay(); }
    else if (S.pending === 'retry') initDay();
    else start();
  });

  window.__ES_DEBUG = function () {
    return { day: S.day, running: S.running, money: S.money, rep: S.rep,
      delivered: S.dayDelivered, timeLeft: S.timeLeft,
      elevators: S.elevators.map(function (e) { return { floor: e.floor, target: e.target, moving: e.moving, door: e.door, fault: e.fault, load: e.load.length }; }),
      waiting: S.passengers.filter(function (p) { return !p.in; }).map(function (p) { return { floor: p.floor, to: p.to, pat: p.pat }; }),
      score: S.score, sel: S.sel };
  };

  loadP(); fresh(); hud(); renderShaft(); renderFloorCtrl();
  $('ovTitle').textContent = '摩天调度局';
  $('ovText').innerHTML = '选中电梯→点楼层派遣→到站开门上下客。送达赚车费，等太久乘客投诉掉口碑。电费、维保、薪水都要花钱。用收入升级电梯、雇调度员，12 天经营成标杆，最后迎接摩天考核日。';
  $('ovAgain').textContent = '开始营业';
  $('overlay').classList.remove('hidden');
})();
