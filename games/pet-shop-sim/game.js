(function () {
  'use strict';
  var ID = 'pet-shop-sim';
  var $ = function (id) { return document.getElementById(id); };
  var MAXDAY = 30, SLOTS = 12, COLS = 4, ROWS = 3;

  var PETS = [
    { n: '仓鼠', icon: '🐹', cost: 40,  val: 130 },
    { n: '兔子', icon: '🐰', cost: 70,  val: 220 },
    { n: '小猫', icon: '🐱', cost: 110, val: 350 },
    { n: '小狗', icon: '🐶', cost: 150, val: 480 },
    { n: '鹦鹉', icon: '🦜', cost: 210, val: 660 },
    { n: '龙猫', icon: '🐭', cost: 280, val: 900 }
  ];
  var PRICES = [
    { n: '亲民', f: .82,  pull: 1.35 },
    { n: '标准', f: 1,    pull: 1 },
    { n: '精品', f: 1.35, pull: .72 }
  ];

  var grid = [];      // null 或 { t, h, c, m, days }
  var sel = 0, cursor = 0, price = 1;
  var staff = 0, careLv = 0, vetLv = 0, adLv = 0;
  var coins = 1000, day = 1, rep = 50, sold = 0, boarded = 0;
  var energy = 4, started = false, over = false;

  function energyMax() { return 4 + staff * 2; }
  function decayFactor() { return Math.max(.5, 1 - vetLv * .12); }
  function upkeep() { return 70 + staff * 85 + careLv * 55 + vetLv * 50 + adLv * 60; }
  function stateOf(p) { return (p.h + p.c + p.m) / 3; }
  function appeal() {
    var a = 4 + adLv * 4, n = 0;
    for (var i = 0; i < SLOTS; i++) if (grid[i]) { a += stateOf(grid[i]) * .18; n++; }
    return a + n * .5;
  }
  function petCount() { var n = 0; for (var i = 0; i < SLOTS; i++) if (grid[i]) n++; return n; }
  function hud() {
    $('coins').textContent = '¥' + Math.round(coins);
    $('day').textContent = day + '/' + MAXDAY;
    $('sold').textContent = sold;
    $('rep').textContent = Math.round(rep);
    $('best').textContent = YG.best(ID) || '0';
  }
  function renderPrice() {
    $('priceBar').innerHTML = '';
    for (var i = 0; i < PRICES.length; i++) {
      (function (idx) {
        var p = PRICES[idx], el = document.createElement('div');
        el.className = 'price-btn' + (idx === price ? ' sel' : '');
        el.textContent = p.n + ' ×' + p.f.toFixed(2);
        var s = document.createElement('small'); s.textContent = '客流 ×' + p.pull.toFixed(2); el.appendChild(s);
        el.addEventListener('click', function () { price = idx; YG.click(); renderPrice(); renderStatus(); });
        $('priceBar').appendChild(el);
      })(i);
    }
  }
  function renderPets() {
    $('petBar').innerHTML = '';
    for (var i = 0; i < PETS.length; i++) {
      (function (idx) {
        var p = PETS[idx], el = document.createElement('div');
        el.className = 'pet-btn' + (idx === sel ? ' sel' : '') + (coins < p.cost ? ' locked' : '');
        el.textContent = (idx + 1) + ' ' + p.icon + ' ' + p.n;
        var s = document.createElement('small'); s.textContent = '进¥' + p.cost + ' · 售¥' + p.val; el.appendChild(s);
        el.addEventListener('click', function () { sel = idx; YG.click(); renderPets(); renderStatus(); });
        $('petBar').appendChild(el);
      })(i);
    }
  }
  function bar(cls, val) { return '<div class="bar ' + cls + '"><i style="width:' + Math.max(0, Math.min(100, val)) + '%"></i></div>'; }
  function renderGrid() {
    $('simGrid').innerHTML = '';
    for (var i = 0; i < SLOTS; i++) {
      var d = document.createElement('div');
      d.setAttribute('data-i', i);
      if (!grid[i]) {
        d.className = 'slot empty' + (i === cursor ? ' cursor' : '');
        d.textContent = '+';
      } else {
        var p = grid[i];
        d.className = 'slot' + (i === cursor ? ' cursor' : '') + (i === cursor ? ' picked' : '');
        d.innerHTML = PETS[p.t].icon + '<div class="bars">' + bar('h', p.h) + bar('c', p.c) + bar('m', p.m) + '</div>';
      }
      $('simGrid').appendChild(d);
    }
  }
  function renderCare() {
    $('careBar').innerHTML = '';
    var acts = [
      { k: 'h', icon: '🍚', n: '喂食', key: 'F' },
      { k: 'c', icon: '🛁', n: '清洁', key: 'C' },
      { k: 'm', icon: '🎾', n: '陪玩', key: 'P' }
    ];
    for (var i = 0; i < acts.length; i++) {
      (function (a) {
        var el = document.createElement('div');
        el.className = 'care-btn' + (energy <= 0 ? ' locked' : '');
        el.textContent = a.icon + ' ' + a.n;
        var s = document.createElement('small'); s.textContent = a.key + ' · +' + (22 + careLv * 6) + '/' + 1; el.appendChild(s);
        el.addEventListener('click', function () { care(a.k); });
        $('careBar').appendChild(el);
      })(acts[i]);
    }
  }
  function upCost(kind) {
    if (kind === 'staff') return 450 * (staff + 1);
    if (kind === 'care')  return 380 * (careLv + 1);
    if (kind === 'vet')   return 420 * (vetLv + 1);
    return 340 * (adLv + 1);
  }
  function renderUpgrades() {
    $('upBar').innerHTML = '';
    var list = [
      { k: 'staff', icon: '👥', n: '店员',  lv: staff + '/5',  max: staff >= 5,  cost: upCost('staff'), key: 'H' },
      { k: 'care',  icon: '🧴', n: '洗护台', lv: careLv + '/4', max: careLv >= 4,  cost: upCost('care'),  key: 'W' },
      { k: 'vet',   icon: '💊', n: '健康护理', lv: vetLv + '/4', max: vetLv >= 4, cost: upCost('vet'), key: 'V' },
      { k: 'ad',    icon: '📣', n: '广告',   lv: adLv + '/5',  max: adLv >= 5,  cost: upCost('ad'),   key: 'G' }
    ];
    for (var i = 0; i < list.length; i++) {
      (function (u) {
        var el = document.createElement('div');
        var locked = u.max || coins < u.cost;
        el.className = 'up-btn' + (locked ? ' locked' : '');
        el.textContent = u.icon + ' ' + u.n + ' ' + u.lv;
        var s = document.createElement('small'); s.textContent = u.max ? '已满级' : ('¥' + u.cost + ' · ' + u.key); el.appendChild(s);
        el.addEventListener('click', function () { upgrade(u.k); });
        $('upBar').appendChild(el);
      })(list[i]);
    }
  }
  function renderStatus() {
    var pick = grid[cursor];
    $('status').innerHTML = '在店 <b>' + petCount() + '/' + SLOTS + '</b> · 行动力 <b>' + energy + '/' + energyMax() + '</b> · 吸引力 <b>' + appeal().toFixed(0) + '</b> · 定价 <b>' + PRICES[price].n + ' ×' + PRICES[price].f.toFixed(2) + '</b> · 衰减 ×' + decayFactor().toFixed(2) + ' · 日运营 <b>¥' + upkeep() + '</b> · 售出 <b>' + sold + '</b> · 寄养 <b>' + boarded + '</b> 次' + (pick ? ' · 当前选中 <b>' + PETS[pick.t].n + '</b>（品相 ' + stateOf(pick).toFixed(0) + '）' : '');
  }
  function refresh() { hud(); renderPrice(); renderPets(); renderGrid(); renderCare(); renderUpgrades(); renderStatus(); }
  function log(html) { var el = $('simLog'); el.innerHTML = '<div>' + html + '</div>' + el.innerHTML; }

  function reset() {
    grid = []; for (var i = 0; i < SLOTS; i++) grid.push(null);
    sel = 0; cursor = 0; price = 1;
    staff = 0; careLv = 0; vetLv = 0; adLv = 0;
    coins = 1000; day = 1; rep = 50; sold = 0; boarded = 0;
    energy = energyMax(); over = false; started = false;
    $('simLog').innerHTML = '';
    $('startOverlay').classList.remove('hidden'); $('overlay').classList.add('hidden');
    refresh();
  }
  function begin() { started = true; over = false; $('startOverlay').classList.add('hidden'); log('宠物店开张！先进货一只宠物，点选后照料它。'); YG.good(); refresh(); }
  function slotClick(i) {
    if (!started || over) return;
    cursor = i;
    if (!grid[i]) {
      var p = PETS[sel];
      if (coins < p.cost) { log('<span class="warn">资金不足，进不起' + p.n + '。</span>'); YG.bad(); refresh(); return; }
      coins -= p.cost;
      grid[i] = { t: sel, h: 45 + YG.randInt(20), c: 45 + YG.randInt(20), m: 45 + YG.randInt(20), days: 0 };
      log('进货 <b>' + p.n + '</b>，花费 ¥' + p.cost + '，已放入笼位。');
      YG.tone(560, .08, 'sine', .05);
    } else {
      YG.click();
    }
    refresh();
  }
  function care(kind) {
    if (!started || over) return;
    var p = grid[cursor];
    if (!p) { log('请先点选一只有宠物的笼位。'); YG.click(); return; }
    if (energy <= 0) { log('<span class="warn">行动力用尽，结算下一天会恢复。</span>'); YG.bad(); return; }
    energy--;
    var gain = 22 + careLv * 6;
    if (kind === 'h') p.h = Math.min(100, p.h + gain);
    else if (kind === 'c') p.c = Math.min(100, p.c + gain);
    else p.m = Math.min(100, p.m + gain);
    var label = kind === 'h' ? '喂食' : (kind === 'c' ? '清洁' : '陪玩');
    log(label + ' <b>' + PETS[p.t].n + '</b>，' + label + ' +' + gain + '（剩余行动力 ' + energy + '）。');
    YG.good(); refresh();
  }
  function upgrade(kind) {
    if (!started || over) return;
    if (kind === 'staff') {
      if (staff >= 5) return;
      var c = upCost('staff'); if (coins < c) { log('<span class="warn">资金不足，聘不起店员。</span>'); YG.bad(); return; }
      coins -= c; staff++; energy = energyMax(); log('聘请店员，现有 <b>' + staff + '</b> 人，每日行动力提升到 ' + energyMax() + '。');
    } else if (kind === 'care') {
      if (careLv >= 4) return;
      var c2 = upCost('care'); if (coins < c2) { log('<span class="warn">资金不足，升级不了洗护台。</span>'); YG.bad(); return; }
      coins -= c2; careLv++; log('洗护台升到 <b>Lv' + careLv + '</b>，每次照料 +' + (22 + careLv * 6) + '。');
    } else if (kind === 'vet') {
      if (vetLv >= 4) return;
      var c3 = upCost('vet'); if (coins < c3) { log('<span class="warn">资金不足，升级不了健康护理。</span>'); YG.bad(); return; }
      coins -= c3; vetLv++; log('健康护理升到 <b>Lv' + vetLv + '</b>，属性衰减降到 ×' + decayFactor().toFixed(2) + '。');
    } else {
      if (adLv >= 5) return;
      var c4 = upCost('ad'); if (coins < c4) { log('<span class="warn">资金不足，做不起广告。</span>'); YG.bad(); return; }
      coins -= c4; adLv++; log('投放广告到 <b>Lv' + adLv + '</b>，吸引力与客流提升。');
    }
    YG.good(); refresh();
  }
  function rate(d) { if (!started || over) return; price = Math.max(0, Math.min(PRICES.length - 1, price + d)); YG.click(); renderPrice(); renderStatus(); }

  function settle() {
    if (!started || over) return;
    var p = PRICES[price], gained = 0, soldToday = 0, boardToday = 0, note = [];

    // 顾客上门
    var customers = Math.max(0, Math.round((5 + rep * .16 + appeal() * .5) * p.pull * (.85 + Math.random() * .3)));
    for (var c = 0; c < customers; c++) {
      var best = -1, bestState = -1;
      for (var i = 0; i < SLOTS; i++) if (grid[i] && stateOf(grid[i]) > bestState) { bestState = stateOf(grid[i]); best = i; }
      if (best < 0) { rep -= 1; continue; }
      var pet = grid[best];
      var buyChance = Math.max(.1, Math.min(.95, (bestState - 30) / 70));
      if (Math.random() < buyChance) {
        var earn = Math.round(PETS[pet.t].val * (.5 + bestState / 200) * p.f * (.9 + Math.random() * .2));
        gained += earn; grid[best] = null; soldToday++; sold++; rep += 1;
      } else {
        var fee = Math.round(14 + bestState * .45);
        gained += fee; boardToday++; boarded++; pet.m = Math.max(0, pet.m - 4); rep += .3;
      }
    }
    if (soldToday) note.push('售出 <b>' + soldToday + '</b> 只');
    if (boardToday) note.push('寄养 <b>' + boardToday + '</b> 次');

    // 属性衰减
    var d = decayFactor();
    for (var j = 0; j < SLOTS; j++) if (grid[j]) {
      var q = grid[j];
      q.h = Math.max(0, q.h - Math.round(16 * d));
      q.c = Math.max(0, q.c - Math.round(13 * d));
      q.m = Math.max(0, q.m - Math.round(11 * d));
      q.days++;
    }
    rep = Math.max(0, Math.min(100, rep));
    var cost = upkeep();
    coins += gained - cost;
    energy = energyMax();
    log('第' + day + '天（' + p.n + '）：客流 ' + customers + ' · 收入 ¥' + gained + ' · 运营 ¥' + cost + ' · 口碑 ' + Math.round(rep) + (note.length ? ' · ' + note.join('、') : ''));
    if (soldToday >= 3) YG.good(); else if (soldToday === 0 && boardToday === 0) YG.bad(); else YG.click();

    day++;
    refresh();
    if (day > MAXDAY) endGame();
  }
  function endGame() {
    over = true;
    var score = Math.max(100, Math.round(coins + rep * 8 + sold * 12 + boarded * 2 + (staff + careLv + vetLv + adLv) * 35));
    var isNew = YG.best(ID, score);
    hud();
    $('ovTitle').textContent = '30 天宠物店结算';
    $('ovText').textContent = '最终资金 ¥' + Math.round(coins) + ' · 售出 ' + sold + ' 只 · 寄养 ' + boarded + ' 次 · 口碑 ' + Math.round(rep) + ' · 升级投入 ' + (staff + careLv + vetLv + adLv) + ' 级 · 总分 ' + score + (isNew ? ' 🎉 新纪录！' : '');
    $('overlay').classList.remove('hidden');
  }

  $('startBtn').addEventListener('click', begin);
  $('nextBtn').addEventListener('click', settle);
  $('newBtn').addEventListener('click', reset);
  $('ovAgain').addEventListener('click', reset);
  $('simGrid').addEventListener('click', function (e) { var cell = e.target.closest('.slot'); if (cell) slotClick(Number(cell.getAttribute('data-i'))); });
  window.addEventListener('keydown', function (e) {
    var k = parseInt(e.key, 10);
    if (k >= 1 && k <= 6) { sel = k - 1; renderPets(); renderStatus(); YG.click(); return; }
    var r = Math.floor(cursor / COLS), c = cursor % COLS;
    if (e.key === 'ArrowUp') r = Math.max(0, r - 1);
    else if (e.key === 'ArrowDown') r = Math.min(ROWS - 1, r + 1);
    else if (e.key === 'ArrowLeft') c = Math.max(0, c - 1);
    else if (e.key === 'ArrowRight') c = Math.min(COLS - 1, c + 1);
    else if (e.key === ' ' || e.key === 'Enter') { slotClick(cursor); e.preventDefault(); return; }
    else if (e.key === 'f' || e.key === 'F') { care('h'); return; }
    else if (e.key === 'c' || e.key === 'C') { care('c'); return; }
    else if (e.key === 'p' || e.key === 'P') { care('m'); return; }
    else if (e.key === 'h' || e.key === 'H') { upgrade('staff'); return; }
    else if (e.key === 'w' || e.key === 'W') { upgrade('care'); return; }
    else if (e.key === 'v' || e.key === 'V') { upgrade('vet'); return; }
    else if (e.key === 'g' || e.key === 'G') { upgrade('ad'); return; }
    else if (e.key === 'q' || e.key === 'Q') { rate(-1); return; }
    else if (e.key === 'e' || e.key === 'E') { rate(1); return; }
    else if (e.key === 'n' || e.key === 'N') { settle(); return; }
    else if (e.key === 'r' || e.key === 'R') { reset(); return; }
    else return;
    cursor = r * COLS + c; e.preventDefault(); renderGrid(); renderStatus();
  });
  reset();
})();
