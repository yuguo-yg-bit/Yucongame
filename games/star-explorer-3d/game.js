/* 星海打捞商 · 深空航线：惯性飞行 / 扫描打捞 / 跑商行情 / 委托 / 船体燃料危机 / 12 段章节 */
(function () {
  'use strict';
  var ID = 'star-explorer-3d';
  var $ = function (id) { return document.getElementById(id); };
  var W = 900, H = 460, MW = 1900, MH = 960, SECTORS = 12, ACH_KEY = 'yuconfin_ach_' + ID;

  var SECTOR_NAMES = [
    '近地轨道', '月背残骸场', '小行星带', '货运中继', '辐射云', '废弃船坞',
    '海盗哨站', '暗礁航道', '引力井边缘', '星云迷宫', '星环外缘', '星环守护者领域'
  ];
  var GOODS = [
    { k: 'dust', n: '星尘', i: '✨', base: 12 },
    { k: 'titan', n: '钛锭', i: '🔩', base: 26 },
    { k: 'chip', n: '量子芯', i: '💠', base: 48 },
    { k: 'relic', n: '古物', i: '🏺', base: 80 }
  ];
  var UPGRADES = [
    { k: 'engine', n: '离子引擎', d: '每级推力 +12%、油耗 −15%', max: 3, cost: [90, 170, 280] },
    { k: 'cargo', n: '货舱扩容', d: '每级货舱 +3 格', max: 3, cost: [80, 155, 250] },
    { k: 'scanner', n: '广域扫描仪', d: '每级扫描半径 +100px、冷却 −0.4s', max: 3, cost: [75, 145, 235] },
    { k: 'shield', n: '偏导护盾', d: '每级护盾上限 +25 并缓慢回充', max: 3, cost: [95, 180, 290] },
    { k: 'gun', n: '脉冲炮', d: '每级炮击伤害 +15、射程 +30px', max: 3, cost: [85, 160, 260] },
    { k: 'repair', n: '维修机器人', d: '每级每秒自动修复 1.2 船体', max: 3, cost: [90, 175, 275] }
  ];
  var RESEARCH = [
    { k: 'spectrum', n: '深空谱析', d: '打捞货品与委托估值 +20%', cost: 120 },
    { k: 'fusion', n: '聚变节流', d: '全部推进油耗 −20%', cost: 140 },
    { k: 'phase', n: '相位护盾', d: '辐射带伤害 −60%', cost: 150 },
    { k: 'turret', n: '自动炮塔', d: '每 2.5 秒自动攻击最近海盗', cost: 210 }
  ];
  var ACHV = [
    { k: 'first', n: '第一桶星尘', d: '完成第 1 段航线' },
    { k: 'trade', n: '价差猎手', d: '单段贸易利润 ≥ ₡150' },
    { k: 'full', n: '满载而归', d: '货舱装满时抵达跃迁门' },
    { k: 'pirate', n: '海盗克星', d: '累计击退 4 架海盗无人机' },
    { k: 'quest', n: '信义商誉', d: '累计完成 3 份空间站委托' },
    { k: 'nodmg', n: '完美航行', d: '零损伤通过任意一段' },
    { k: 'sector6', n: '外环航家', d: '抵达第 6 段' },
    { k: 'sector11', n: '星环外缘', d: '抵达第 11 段' },
    { k: 'rich', n: '星贸巨贾', d: '持有星币 ≥ ₡800' },
    { k: 'boss', n: '星环三钥', d: '取回三枚星环密钥并抵达跃迁门' }
  ];

  var S = null, raf = 0, last = 0, toastT = 0, uiT = 0, tab = 'up';
  var keys = {}, floats = [], bolts = [], starfield = [];
  var cv, ctx;

  function sfx(k) {
    try {
      if (k === 'good') YG.good();
      else if (k === 'bad') YG.bad();
      else if (k === 'bell') {
        YG.tone(523, .16, 'triangle', .07);
        setTimeout(function () { YG.tone(784, .28, 'triangle', .06); }, 110);
      } else if (k === 'scan') {
        YG.tone(720, .12, 'sine', .05);
        setTimeout(function () { YG.tone(1080, .2, 'sine', .04); }, 90);
      } else if (k === 'fire') YG.tone(240, .1, 'sawtooth', .06);
      else if (k === 'boom') YG.tone(105, .28, 'sawtooth', .08);
      else YG.click();
    } catch (e) {}
  }
  function toast(t) {
    var el = $('toast'); el.textContent = t; el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('show'); }, 1900);
  }
  function log(t) {
    S.logs.unshift(t); if (S.logs.length > 24) S.logs.pop();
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
    if (a) { toast('🏅 成就：' + a.n); log('🏅 成就 <b>' + a.n + '</b> — ' + a.d); addScore(60); sfx('bell'); }
  }
  function floatTxt(x, y, t, c) { floats.push({ x: x, y: y, t: t, c: c || '#c7d2fe', life: 1.2 }); }
  function rng(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function dist(ax, ay, bx, by) { return Math.hypot(ax - bx, ay - by); }
  function cargoCap() { return 6 + S.up.cargo * 3; }
  function cargoUsed() { return S.cargo.reduce(function (a, b) { return a + b.qty; }, 0); }
  function goodsOf(k) { return GOODS.filter(function (g) { return g.k === k; })[0]; }
  function sectorScale() { return 1 + (S.sector - 1) * .06; }
  function rollPrices(st) {
    var r = rng(Math.floor(S.time * 7) + st.x + st.y + S.sector * 31);
    GOODS.forEach(function (g) {
      st.factor[g.k] = (.6 + r() * 1.0) * sectorScale();
    });
    st.fuelPrice = .7 + r() * .7;
  }
  function buyPrice(st, k) { return Math.ceil(goodsOf(k).base * st.factor[k] * 1.05); }
  function sellPrice(st, k) { return Math.max(1, Math.floor(goodsOf(k).base * st.factor[k] * .95)); }

  function newGame() {
    var savedAch = {};
    try { savedAch = JSON.parse(localStorage.getItem(ACH_KEY) || '{}') || {}; } catch (e) { savedAch = {}; }
    S = {
      sector: 1, score: 0, cash: 180, stars: 0, ach: savedAch, rep: 0,
      up: { engine: 0, cargo: 0, scanner: 0, shield: 0, gun: 0, repair: 0 },
      res: {}, cargo: [], keys: 0,
      totalTrade: 0, totalPirates: 0, totalQuests: 0, logs: [],
      running: false, phase: 'intro', endReason: ''
    };
    starfield = [];
    for (var i = 0; i < 140; i++) {
      starfield.push({ x: Math.random() * MW, y: Math.random() * MH, s: Math.random() * 2 + .5, d: .2 + Math.random() * .7 });
    }
    $('score').textContent = '0';
    $('best').textContent = YG.best(ID) || '--';
    buildSector(1);
    showOverlay('🚀 星海打捞商 · 深空航线',
      '「拾星号」已交付。WASD 惯性推进，Space 扫描残骸，E 打捞装舱或进站交易，F 发射脉冲炮。<br><br>' +
      '成就 ' + Object.keys(S.ach).length + '/' + ACHV.length + ' · 历史最佳 ' + (YG.best(ID) || 0),
      '启航第 1 段', function () { S.running = true; S.phase = 'play'; hideOverlay(); log('启航 <b>第 1 段 · ' + SECTOR_NAMES[0] + '</b>'); });
  }

  function buildSector(sector) {
    var r = rng(sector * 3571 + 223);
    var isBoss = sector === SECTORS;
    S.sector = sector;
    S.ship = { x: 150, y: 480, vx: 0, vy: 0, ang: 0, fuel: 100, hull: 100,
      shield: S.up.shield * 25, inv: 0, scanCd: 0, fireCd: 0, turretCd: 0, drift: 0 };
    S.stations = []; S.boxes = []; S.meteors = []; S.rads = []; S.wells = []; S.pirates = [];
    S.scanRing = 0; S.station = null; S.time = 0; S.limit = isBoss ? 90 : 82;
    S.earn = 0; S.spend = 0; S.bonus = 0; S.salvaged = 0; S.dmgTaken = 0; S.combo = 0;
    S.portal = { x: 1760, y: 480, r: 42 };
    S.keys = isBoss ? 0 : S.keys;
    S.guardY = 140; S.guardDir = 1;

    // 起点站 + 中继站 + 外环站
    var stN = sector <= 2 ? 2 : 3;
    for (var i = 0; i < stN; i++) {
      var sx = i === 0 ? 150 : (i === 1 ? 860 + r() * 140 : 1400 + r() * 100);
      var sy = i === 0 ? 480 : (220 + r() * 520);
      var st = { x: sx, y: sy, r: 52, name: ['星贸港', '中继站', '外环补给站'][i], factor: {}, fuelPrice: 1 };
      rollPrices(st);
      var gk = GOODS[Math.floor(r() * Math.min(4, 2 + Math.floor(sector / 3)))].k;
      var qty = 2 + Math.floor(r() * 3);
      st.commission = { k: gk, qty: qty, bonus: Math.round(55 + qty * goodsOf(gk).base * 1.3 + sector * 10) };
      S.stations.push(st);
    }
    // 货箱
    var boxN = isBoss ? 3 : (9 + Math.floor(sector / 2));
    for (var b = 0; b < boxN; b++) {
      var bx, by, tries = 0;
      do {
        bx = 240 + r() * (MW - 420); by = 90 + r() * (MH - 180); tries++;
      } while (tries < 10 && S.stations.some(function (st) { return dist(bx, by, st.x, st.y) < 110; }));
      var avail = Math.min(4, 2 + Math.floor(sector / 3));
      var g = GOODS[Math.floor(r() * avail)];
      S.boxes.push({ x: bx, y: by, k: g.k, qty: 1 + Math.floor(r() * 2),
        val: isBoss ? 0 : Math.round(g.base * (S.res.spectrum ? 1.2 : 1) * (1 + r() * .4)),
        scanned: false, got: false, key: isBoss, rare: r() > .78 });
    }
    if (sector === 1) {
      S.boxes.push({ x: 340, y: 480, k: 'dust', qty: 1, val: 15, scanned: true, got: false, key: false, rare: false });
    }
    // 陨石
    var metN = Math.min(15, 5 + sector);
    for (var m = 0; m < metN; m++) {
      S.meteors.push({ x: 260 + r() * (MW - 480), y: 80 + r() * (MH - 160),
        vx: (r() - .5) * 26, vy: (r() - .5) * 26, r: 12 + r() * 14 });
    }
    // 辐射带
    if (sector >= 5) {
      for (var q = 0; q < Math.min(3, 1 + Math.floor((sector - 4) / 3)); q++) {
        S.rads.push({ x: 500 + r() * 950, y: 150 + r() * 660, r: 95 + r() * 45 });
      }
    }
    // 引力井
    if (sector >= 9) {
      for (var w = 0; w < Math.min(2, sector - 8); w++) {
        S.wells.push({ x: 650 + r() * 860, y: 180 + r() * 600, r: 120, force: 115 });
      }
    }
    // 海盗无人机
    if (sector >= 7 || isBoss) {
      var pn = isBoss ? 3 : Math.min(3, 1 + Math.floor((sector - 6) / 2));
      for (var p = 0; p < pn; p++) {
        S.pirates.push({ x: 700 + r() * 900, y: 140 + r() * 680, vx: 0, vy: 0, hp: 40, cd: 0, stun: 0 });
      }
    }
    $('lv').textContent = sector + '/' + SECTORS;
  }

  function scan() {
    if (!S || !S.running || S.phase !== 'play') return;
    var sh = S.ship;
    if (sh.scanCd > 0 || sh.fuel < 2) { toast('扫描冷却中或燃料不足'); sfx('bad'); return; }
    sh.scanCd = Math.max(1.2, 3.0 - S.up.scanner * .4);
    sh.fuel -= 2; S.scanRing = 1;
    var rad = 440 + S.up.scanner * 100, n = 0;
    S.boxes.forEach(function (b) {
      if (!b.got && !b.scanned && dist(sh.x, sh.y, b.x, b.y) < rad) { b.scanned = true; n++; }
    });
    toast('📡 扫描完成：标记 ' + n + ' 处新目标'); floatTxt(sh.x, sh.y - 26, '扫描 +' + n, '#a5b4fc');
    sfx('scan');
  }
  function fire() {
    if (!S || !S.running || S.phase !== 'play') return;
    var sh = S.ship;
    if (sh.fireCd > 0 || sh.fuel < 1.5) { toast('脉冲炮冷却中或燃料不足'); sfx('bad'); return; }
    sh.fireCd = 1.2; sh.fuel -= 1.5;
    var dmg = 35 + S.up.gun * 15, range = 240 + S.up.gun * 30;
    var target = null, best = range;
    S.pirates.forEach(function (p) {
      var d = dist(sh.x, sh.y, p.x, p.y);
      if (d < best) { best = d; target = p; }
    });
    bolts.push({ x: sh.x, y: sh.y, tx: target ? target.x : sh.x + Math.cos(sh.ang) * range,
      ty: target ? target.y : sh.y + Math.sin(sh.ang) * range, life: .25 });
    if (target) {
      target.hp -= dmg; target.stun = 1.2;
      var ang = Math.atan2(target.y - sh.y, target.x - sh.x);
      target.vx += Math.cos(ang) * 180; target.vy += Math.sin(ang) * 180;
      floatTxt(target.x, target.y - 20, '-' + dmg, '#fca5a5');
      if (target.hp <= 0) {
        target.dead = true; S.totalPirates++;
        S.cash += 15; S.bonus += 15; addScore(35);
        toast('💥 击退海盗无人机 · +₡15'); sfx('boom');
        if (S.totalPirates >= 4) ach('pirate');
      } else sfx('fire');
    } else { sfx('fire'); }
  }
  function interact() {
    if (!S || !S.running || S.phase !== 'play') return;
    var sh = S.ship;
    // 进/出站
    var st = S.stations.filter(function (x) { return dist(sh.x, sh.y, x.x, x.y) < 78; })[0];
    if (st) {
      S.station = S.station === st ? null : st;
      if (S.station) { rollPrices(S.station); toast('🏪 进入 ' + st.name + ' · 行情已刷新'); sfx('good'); }
      else toast('已离站');
      renderUI(); return;
    }
    // 跃迁门
    if (dist(sh.x, sh.y, S.portal.x, S.portal.y) < 70) {
      if (S.sector === SECTORS && S.keys < 3) { toast('还需打捞 ' + (3 - S.keys) + ' 枚星环密钥'); sfx('bad'); return; }
      finishSector(true); return;
    }
    // 打捞
    var bx = null, bd = 56;
    S.boxes.forEach(function (b) {
      if (!b.got && dist(sh.x, sh.y, b.x, b.y) < bd) { bd = dist(sh.x, sh.y, b.x, b.y); bx = b; }
    });
    if (bx) {
      if (bx.key) {
        bx.got = true; S.keys++; S.bonus += 120; addScore(140);
        toast('🔑 星环密钥 ' + S.keys + '/3 到手！'); floatTxt(bx.x, bx.y - 20, '密钥 +140', '#facc15');
        sfx('bell'); log('🔑 打捞 <b>星环密钥 ' + S.keys + '/3</b>');
        if (S.keys === 3) { toast('三枚密钥齐备！全速冲向跃迁门'); log('🔓 三枚密钥齐备，跃迁门开放'); }
      } else {
        var used = cargoUsed();
        if (used + bx.qty > cargoCap()) { toast('货舱已满，先到空间站出货'); sfx('bad'); return; }
        bx.got = true; S.salvaged++; S.combo++;
        addCargo(bx.k, bx.qty);
        var sc = Math.round(bx.val * (S.combo >= 4 ? 1.3 : 1));
        S.bonus += sc; addScore(sc);
        toast('🛠️ 打捞 ' + goodsOf(bx.k).n + ' ×' + bx.qty + ' · +' + sc + ' 分');
        floatTxt(bx.x, bx.y - 20, '+' + goodsOf(bx.k).n, '#a5b4fc');
        sfx('good');
      }
      renderUI(); return;
    }
    toast('靠近货箱、空间站或跃迁门再按 E');
  }
  function addCargo(k, qty) {
    var row = S.cargo.filter(function (c) { return c.k === k; })[0];
    if (row) row.qty += qty; else S.cargo.push({ k: k, qty: qty });
  }
  function removeCargo(k, qty) {
    var row = S.cargo.filter(function (c) { return c.k === k; })[0];
    if (!row || row.qty < qty) return false;
    row.qty -= qty;
    if (row.qty <= 0) S.cargo = S.cargo.filter(function (c) { return c.k !== k; });
    return true;
  }
  function trade(k, dir) {
    var st = S.station;
    if (!st) { toast('请先靠近空间站按 E 进站'); sfx('bad'); return; }
    if (dir === 'buy') {
      var p = buyPrice(st, k);
      if (cargoUsed() + 1 > cargoCap()) { toast('货舱已满'); sfx('bad'); return; }
      if (S.cash < p) { toast('星币不足'); sfx('bad'); return; }
      S.cash -= p; S.spend += p; addCargo(k, 1);
      toast('买入 ' + goodsOf(k).n + ' · −₡' + p);
    } else {
      var sp = sellPrice(st, k);
      if (!removeCargo(k, 1)) { toast('货舱无此货物'); sfx('bad'); return; }
      S.cash += sp; S.earn += sp;
      var profit = sp - Math.round(goodsOf(k).base * sectorScale());
      addScore(12 + Math.max(0, profit));
      toast('卖出 ' + goodsOf(k).n + ' · +₡' + sp);
      if (S.earn - S.spend >= 150) ach('trade');
    }
    if (S.cash >= 800) ach('rich');
    sfx('click'); renderUI();
  }
  function refuel() {
    var st = S.station;
    if (!st || S.ship.fuel >= 99.5) { toast('无需补给或尚未进站'); sfx('bad'); return; }
    var cost = Math.ceil(8 * st.fuelPrice);
    if (S.cash < cost) { toast('星币不足'); sfx('bad'); return; }
    S.cash -= cost; S.spend += cost; S.ship.fuel = Math.min(100, S.ship.fuel + 20);
    toast('⛽ 补充燃料 20% · −₡' + cost); sfx('good'); renderUI();
  }
  function repair() {
    var st = S.station;
    if (!st || S.ship.hull >= 99.5) { toast('船体完好或尚未进站'); sfx('bad'); return; }
    var cost = 10;
    if (S.cash < cost) { toast('星币不足'); sfx('bad'); return; }
    S.cash -= cost; S.spend += cost; S.ship.hull = Math.min(100, S.ship.hull + 18);
    toast('🔧 修复船体 18% · −₡10'); sfx('good'); renderUI();
  }
  function deliver() {
    var st = S.station;
    if (!st || !st.commission) { toast('本站暂无可交付委托'); sfx('bad'); return; }
    var c = st.commission;
    var row = S.cargo.filter(function (x) { return x.k === c.k; })[0];
    if (!row || row.qty < c.qty) { toast('委托需要 ' + goodsOf(c.k).n + ' ×' + c.qty); sfx('bad'); return; }
    removeCargo(c.k, c.qty);
    S.cash += c.bonus; S.bonus += c.bonus; S.rep += 5; S.totalQuests++;
    addScore(Math.round(c.bonus * .7));
    toast('📜 委托交付！+₡' + c.bonus + ' · 声望 +5'); log('📜 完成 <b>' + st.name + '委托</b> +₡' + c.bonus);
    st.commission = null;
    if (S.totalQuests >= 3) ach('quest');
    if (S.cash >= 800) ach('rich');
    sfx('bell'); renderUI();
  }
  function upgrade(k) {
    var u = UPGRADES.filter(function (x) { return x.k === k; })[0];
    var lv = S.up[k], cost = lv < u.max ? u.cost[lv] : 0;
    if (lv >= u.max || S.cash < cost) { sfx('bad'); return; }
    S.cash -= cost; S.up[k]++;
    if (k === 'shield') S.ship.shield += 25;
    log('🔧 改装 <b>' + u.n + ' Lv' + S.up[k] + '</b>');
    toast('🔧 ' + u.n + ' → Lv' + S.up[k]); sfx('bell'); renderUI();
  }
  function research(k) {
    var r = RESEARCH.filter(function (x) { return x.k === k; })[0];
    if (S.res[k] || S.cash < r.cost) { sfx('bad'); return; }
    S.cash -= r.cost; S.res[k] = 1;
    log('📖 研发 <b>' + r.n + '</b>'); toast('📖 科技研发：' + r.n); sfx('bell'); renderUI();
  }
  function damageShip(n) {
    var sh = S.ship;
    if (sh.inv > 0) return;
    var absorbed = Math.min(sh.shield, n);
    sh.shield -= absorbed; n -= absorbed;
    if (n > 0) { sh.hull -= n; S.dmgTaken += n; }
    sh.inv = .35;
    if (sh.hull <= 0) { sh.hull = 0; finishSector(false, '船体损毁，呼叫救援拖回'); }
  }

  function finishSector(win, reason) {
    if (!S.running) return;
    S.running = false; S.phase = 'end';
    var profit = S.earn + S.bonus - S.spend, stars = 0, bonus = 0;
    if (win) {
      var noDmg = S.dmgTaken === 0;
      stars = 1 + (profit >= 80 ? 1 : 0) + (noDmg || S.totalQuests > 0 ? 1 : 0);
      bonus = 120 + stars * 55 + Math.max(0, Math.round(profit * .6));
      addScore(bonus);
      S.stars += stars;
      if (S.sector === 1) ach('first');
      if (profit >= 150) ach('trade');
      if (cargoUsed() >= cargoCap()) ach('full');
      if (noDmg) ach('nodmg');
      if (S.sector >= 6) ach('sector6');
      if (S.sector >= 11) ach('sector11');
      if (S.sector === SECTORS) { ach('boss'); S.phase = 'win'; }
      log('✅ <b>第 ' + S.sector + ' 段跃迁成功</b> · ' + stars + '★ · 利润 ₡' + profit);
      sfx('bell');
    } else {
      var lostC = Math.floor(cargoUsed() * .4);
      for (var i = 0; i < lostC; i++) {
        var c = S.cargo.filter(function (x) { return x.qty > 0; })[0];
        if (c) removeCargo(c.k, 1);
      }
      S.cash = Math.max(0, Math.round(S.cash * .85));
      log('❌ <b>第 ' + S.sector + ' 段遇险</b> · ' + (reason || '航段失败'));
      sfx('bad');
    }
    var title = win ? (S.sector === SECTORS ? '🏆 星环之主' : '✅ 第 ' + S.sector + ' 段跃迁成功') : '⚠️ 航段遇险';
    var text = win
      ? '用时 ' + S.time.toFixed(1) + ' 秒 · 贸易利润 ₡' + profit + ' · 打捞 ' + S.salvaged + ' 件' +
        '<br>获得 ' + stars + '★ · 奖励 ' + bonus + ' 分 · 星币 ₡' + S.cash +
        (S.sector === SECTORS ? '<br><br>三枚星环密钥已带回，星贸局为你立碑纪念！' : '<br>可在下方改装飞船、研发科技，再跃迁下一段。')
      : (reason || '航段失败') + '<br>本段利润 ₡' + profit + ' · 打捞 ' + S.salvaged + ' 件 · 损失 40% 货舱与 15% 星币' +
        '<br>改装与成就全部保留，可重试本段。';
    var btn = win ? (S.sector === SECTORS ? '重开新航线' : '跃迁第 ' + (S.sector + 1) + ' 段') : '重试第 ' + S.sector + ' 段';
    showOverlay(title, text, btn, function () {
      if (win && S.sector < SECTORS) buildSector(S.sector + 1);
      else if (win && S.sector === SECTORS) { newGame(); return; }
      else buildSector(S.sector);
      S.running = true; S.phase = 'play'; hideOverlay();
      log('启航 <b>第 ' + S.sector + ' 段 · ' + SECTOR_NAMES[S.sector - 1] + '</b>');
    });
    renderUI();
  }

  function tick(dt) {
    if (!S || !S.running) return;
    var sh = S.ship;
    S.time += dt;
    sh.inv = Math.max(0, sh.inv - dt);
    sh.scanCd = Math.max(0, sh.scanCd - dt);
    sh.fireCd = Math.max(0, sh.fireCd - dt);
    sh.turretCd = Math.max(0, sh.turretCd - dt);
    S.scanRing = Math.max(0, S.scanRing - dt * 1.3);
    S.stations.forEach(function (st) {
      st.priceT = (st.priceT || 0) + dt;
      if (st.priceT >= 15) { st.priceT = 0; rollPrices(st); }
    });

    // 推进（含惯性与燃料）
    var ax = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    var ay = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
    var burn = (1 - S.up.engine * .15) * (S.res.fusion ? .8 : 1);
    var thrust = 285 * (1 + S.up.engine * .12);
    if ((ax || ay) && sh.fuel > 0) {
      var len = Math.hypot(ax, ay); ax /= len; ay /= len;
      sh.vx += ax * thrust * dt; sh.vy += ay * thrust * dt;
      sh.ang = Math.atan2(ay, ax);
      sh.fuel = Math.max(0, sh.fuel - 3.5 * burn * dt);
    } else sh.fuel = Math.max(0, sh.fuel - .12 * dt);
    var damp = Math.pow(.32, dt);
    sh.vx *= damp; sh.vy *= damp;
    var spd = Math.hypot(sh.vx, sh.vy), maxS = 260 + S.up.engine * 25;
    if (spd > maxS) { sh.vx *= maxS / spd; sh.vy *= maxS / spd; }
    sh.x += sh.vx * dt; sh.y += sh.vy * dt;
    if (sh.x < 30 || sh.x > MW - 30) { sh.vx *= -.5; sh.x = Math.max(30, Math.min(MW - 30, sh.x)); }
    if (sh.y < 30 || sh.y > MH - 30) { sh.vy *= -.5; sh.y = Math.max(30, Math.min(MH - 30, sh.y)); }
    // 自动维修与护盾回充
    if (S.up.repair > 0) sh.hull = Math.min(100, sh.hull + S.up.repair * 1.2 * dt);
    if (S.up.shield > 0) sh.shield = Math.min(S.up.shield * 25, sh.shield + 1.5 * dt);
    // 燃料耗尽漂失
    sh.drift = (sh.fuel <= 0 && spd < 26) ? sh.drift + dt : 0;
    if (sh.drift >= 6) { finishSector(false, '燃料耗尽，在深空漂失'); return; }
    if (S.sector === SECTORS && S.time >= S.limit) { finishSector(false, '星环守护者封锁，90 秒超时'); return; }
    // 星环守护者扫射激光
    if (S.sector === SECTORS) {
      S.guardY += 190 * S.guardDir * dt;
      if (S.guardY > MH - 90 || S.guardY < 90) S.guardDir *= -1;
      if (Math.abs(sh.y - S.guardY) < 14 && sh.inv <= 0) {
        damageShip(9);
        if (S.running) toast('⚠️ 星环守护者激光扫射，规避！');
      }
    }

    // 离站判定
    if (S.station && dist(sh.x, sh.y, S.station.x, S.station.y) > 95) { S.station = null; renderUI(); }
    // 陨石
    S.meteors.forEach(function (m) {
      m.x += m.vx * dt; m.y += m.vy * dt;
      if (m.x < 40 || m.x > MW - 40) m.vx *= -1;
      if (m.y < 40 || m.y > MH - 40) m.vy *= -1;
      var d = dist(sh.x, sh.y, m.x, m.y);
      if (d < m.r + 12) {
        var ang = Math.atan2(sh.y - m.y, sh.x - m.x);
        sh.vx += Math.cos(ang) * 130; sh.vy += Math.sin(ang) * 130;
        damageShip(12 + Math.round(m.r * .4));
        if (!S.running) return;
        toast('☄️ 撞击陨石！船体受损');
      }
    });
    // 辐射带
    S.rads.forEach(function (rd) {
      if (dist(sh.x, sh.y, rd.x, rd.y) < rd.r) {
        damageShip((S.res.phase ? 1.2 : 3) * dt);
        sh.inv = 0;
      }
    });
    // 引力井
    S.wells.forEach(function (wl) {
      var d = dist(sh.x, sh.y, wl.x, wl.y);
      if (d < wl.r && d > 10) {
        var f = wl.force * (1 - d / wl.r) * dt;
        sh.vx += (wl.x - sh.x) / d * f;
        sh.vy += (wl.y - sh.y) / d * f;
      }
    });
    // 自动炮塔
    if (S.res.turret && sh.turretCd <= 0) {
      var near = S.pirates.filter(function (p) { return !p.dead && dist(sh.x, sh.y, p.x, p.y) < 260; })[0];
      if (near) {
        sh.turretCd = 2.5; near.hp -= 25; near.stun = 1;
        if (near.hp <= 0) { near.dead = true; S.totalPirates++; S.cash += 15; addScore(35); if (S.totalPirates >= 4) ach('pirate'); }
      }
    }
    // 海盗无人机
    S.pirates.forEach(function (p) {
      if (p.dead) return;
      if (p.stun > 0) { p.stun -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .95; p.vy *= .95; return; }
      var d = dist(sh.x, sh.y, p.x, p.y);
      if (d < 430) {
        var ang = Math.atan2(sh.y - p.y, sh.x - p.x);
        p.vx += Math.cos(ang) * 140 * dt; p.vy += Math.sin(ang) * 140 * dt;
        var s = Math.hypot(p.vx, p.vy), ms = 145;
        if (s > ms) { p.vx *= ms / s; p.vy *= ms / s; }
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.cd -= dt;
        if (d < 28 && p.cd <= 0) {
          p.cd = 2.2;
          var lost = 0;
          var row = S.cargo.filter(function (c) { return c.qty > 0; })[0];
          if (row) { removeCargo(row.k, 1); lost = 1; }
          damageShip(10 + Math.floor(Math.random() * 6));
          toast('🚨 海盗抢货' + (lost ? ' −1 件' : '') + '，船体受损！');
          sfx('bad');
          if (!S.running) return;
        }
      }
    });
    S.pirates = S.pirates.filter(function (p) { return !p.dead; });
    // 跃迁门自动触发
    if (dist(sh.x, sh.y, S.portal.x, S.portal.y) < 34 && !(S.sector === SECTORS && S.keys < 3)) {
      finishSector(true); return;
    }
    // 飘字与光束
    floats.forEach(function (f) { f.life -= dt; f.y -= 20 * dt; });
    floats = floats.filter(function (f) { return f.life > 0; });
    bolts.forEach(function (b) { b.life -= dt; });
    bolts = bolts.filter(function (b) { return b.life > 0; });

    uiT += dt;
    if (uiT > .15) { uiT = 0; renderUI(); }
  }

  function renderCanvas() {
    ctx.clearRect(0, 0, W, H);
    var camX = Math.max(0, Math.min(MW - W, S.ship.x - W / 2));
    var camY = Math.max(0, Math.min(MH - H, S.ship.y - H / 2));
    ctx.fillStyle = '#050716'; ctx.fillRect(0, 0, W, H);
    // 星野视差
    starfield.forEach(function (st) {
      var sx = (st.x - camX * st.d) % W, sy = (st.y - camY * st.d) % H;
      if (sx < 0) sx += W; if (sy < 0) sy += H;
      ctx.fillStyle = 'rgba(224,231,255,' + (.3 + st.d * .6) + ')';
      ctx.fillRect(sx, sy, st.s, st.s);
    });
    // 辐射带
    S.rads.forEach(function (rd) {
      var sx = rd.x - camX, sy = rd.y - camY;
      if (sx + rd.r < 0 || sx - rd.r > W || sy + rd.r < 0 || sy - rd.r > H) return;
      ctx.fillStyle = 'rgba(168,85,247,.1)'; ctx.beginPath(); ctx.arc(sx, sy, rd.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(192,132,252,.4)'; ctx.setLineDash([6, 6]); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#d8b4fe'; ctx.font = '11px sans-serif'; ctx.fillText('☢ 辐射带', sx - 26, sy - rd.r - 6);
    });
    // 引力井
    S.wells.forEach(function (wl) {
      var sx = wl.x - camX, sy = wl.y - camY;
      if (sx + wl.r < 0 || sx - wl.r > W || sy + wl.r < 0 || sy - wl.r > H) return;
      var g = ctx.createRadialGradient(sx, sy, 8, sx, sy, wl.r);
      g.addColorStop(0, 'rgba(30,27,75,.9)'); g.addColorStop(.7, 'rgba(99,102,241,.22)'); g.addColorStop(1, 'rgba(99,102,241,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, wl.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(129,140,248,.5)'; ctx.beginPath(); ctx.arc(sx, sy, wl.r * .55, 0, Math.PI * 2); ctx.stroke();
    });
    // 星环守护者扫射激光
    if (S.sector === SECTORS) {
      var ly = S.guardY - camY;
      if (ly > -20 && ly < H + 20) {
        ctx.fillStyle = 'rgba(248,113,113,.18)'; ctx.fillRect(0, ly - 12, W, 24);
        ctx.strokeStyle = 'rgba(248,113,113,.9)'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(0, ly); ctx.lineTo(W, ly); ctx.stroke();
        ctx.fillStyle = '#fecaca'; ctx.font = 'bold 11px sans-serif';
        ctx.fillText('星环守护者激光', 12, ly - 16);
      }
    }
    // 扫描扩散环
    if (S.scanRing > 0) {
      var rad = (1 - S.scanRing) * (440 + S.up.scanner * 100);
      ctx.strokeStyle = 'rgba(129,140,248,' + (S.scanRing * .8) + ')'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(S.ship.x - camX, S.ship.y - camY, rad, 0, Math.PI * 2); ctx.stroke();
    }
    // 空间站
    S.stations.forEach(function (st) {
      var sx = st.x - camX, sy = st.y - camY;
      if (sx + 70 < 0 || sx - 70 > W || sy + 70 < 0 || sy - 70 > H) return;
      ctx.strokeStyle = S.station === st ? '#4ade80' : '#818cf8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(sx, sy, 44, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = 'rgba(129,140,248,.15)'; ctx.beginPath(); ctx.arc(sx, sy, 42, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#c7d2fe'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('🏪 ' + st.name, sx, sy + 4); ctx.textAlign = 'left';
    });
    // 跃迁门
    var px = S.portal.x - camX, py = S.portal.y - camY;
    if (px > -70 && px < W + 70 && py > -70 && py < H + 70) {
      var open = !(S.sector === SECTORS && S.keys < 3);
      ctx.strokeStyle = open ? '#facc15' : '#64748b'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(px, py, 38, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = open ? '#fef08a' : '#475569'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(px, py, 28 + Math.sin(performance.now() / 260) * 3, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = open ? '#fde68a' : '#94a3b8'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(open ? '跃迁门' : '密钥不足', px, py + 4); ctx.textAlign = 'left';
    }
    // 货箱
    S.boxes.forEach(function (b) {
      if (b.got) return;
      var sx = b.x - camX, sy = b.y - camY;
      if (sx < -20 || sx > W + 20 || sy < -20 || sy > H + 20) return;
      ctx.globalAlpha = b.scanned ? 1 : .3;
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(performance.now() / 1100);
      ctx.fillStyle = b.key ? '#facc15' : (b.rare ? '#f0abfc' : '#67e8f9');
      ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = b.scanned ? 14 : 4;
      var sz = b.key ? 11 : 7;
      ctx.fillRect(-sz, -sz, sz * 2, sz * 2);
      ctx.restore(); ctx.globalAlpha = 1;
      if (b.scanned) {
        ctx.fillStyle = b.key ? '#fde68a' : '#a5f3fc'; ctx.font = '10px sans-serif';
        ctx.fillText(b.key ? '🔑 密钥' : (goodsOf(b.k).n + ' ×' + b.qty), sx - 18, sy - 14);
      }
    });
    // 陨石
    S.meteors.forEach(function (m) {
      var sx = m.x - camX, sy = m.y - camY;
      if (sx < -30 || sx > W + 30 || sy < -30 || sy > H + 30) return;
      ctx.fillStyle = '#57534e'; ctx.beginPath(); ctx.arc(sx, sy, m.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#a8a29e'; ctx.lineWidth = 1.5; ctx.stroke();
    });
    // 海盗
    S.pirates.forEach(function (p) {
      var sx = p.x - camX, sy = p.y - camY;
      if (sx < -30 || sx > W + 30 || sy < -30 || sy > H + 30) return;
      ctx.fillStyle = '#f87171'; ctx.beginPath();
      ctx.moveTo(sx, sy - 11); ctx.lineTo(sx + 10, sy + 9); ctx.lineTo(sx - 10, sy + 9); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(248,113,113,.6)'; ctx.beginPath(); ctx.moveTo(sx, sy);
      ctx.lineTo(S.ship.x - camX, S.ship.y - camY); ctx.stroke();
      ctx.fillStyle = '#fecaca'; ctx.font = '10px sans-serif'; ctx.fillText('海盗 ' + Math.max(0, p.hp), sx - 18, sy - 15);
    });
    // 脉冲炮光束
    bolts.forEach(function (b) {
      ctx.strokeStyle = 'rgba(165,180,252,' + Math.min(1, b.life * 4) + ')'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(b.x - camX, b.y - camY); ctx.lineTo(b.tx - camX, b.ty - camY); ctx.stroke();
    });
    // 飞船（尾焰 + 机体）
    var shx = S.ship.x - camX, shy = S.ship.y - camY;
    ctx.save(); ctx.translate(shx, shy); ctx.rotate(S.ship.ang);
    ctx.fillStyle = 'rgba(251,146,60,.8)';
    ctx.beginPath(); ctx.moveTo(-12, -5); ctx.lineTo(-26 - Math.random() * 10, 0); ctx.lineTo(-12, 5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e0e7ff'; ctx.beginPath();
    ctx.moveTo(16, 0); ctx.lineTo(-12, -10); ctx.lineTo(-7, 0); ctx.lineTo(-12, 10); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#818cf8'; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
    if (S.ship.shield > 1) {
      ctx.strokeStyle = 'rgba(129,140,248,.65)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(shx, shy, 21, 0, Math.PI * 2); ctx.stroke();
    }
    // 飘字
    floats.forEach(function (f) {
      ctx.fillStyle = f.c; ctx.globalAlpha = Math.min(1, f.life * 1.4);
      ctx.font = 'bold 12px sans-serif'; ctx.fillText(f.t, f.x - camX - 20, f.y - camY); ctx.globalAlpha = 1;
    });
    // 小地图（右上）
    var mx = W - 156, my = 34, mw = 140, mh = 72;
    ctx.fillStyle = 'rgba(6,8,26,.85)'; ctx.fillRect(mx, my, mw, mh);
    ctx.strokeStyle = 'rgba(129,140,248,.5)'; ctx.strokeRect(mx, my, mw, mh);
    function mp(x, y, c, s) {
      ctx.fillStyle = c; ctx.fillRect(mx + x / MW * mw - s / 2, my + y / MH * mh - s / 2, s, s);
    }
    S.stations.forEach(function (st) { mp(st.x, st.y, '#4ade80', 4); });
    S.boxes.forEach(function (b) { if (!b.got && b.scanned) mp(b.x, b.y, b.key ? '#facc15' : '#67e8f9', 3); });
    S.pirates.forEach(function (p) { mp(p.x, p.y, '#f87171', 3); });
    mp(S.portal.x, S.portal.y, '#facc15', 5);
    mp(S.ship.x, S.ship.y, '#ffffff', 4);
    // 顶部仪表
    ctx.fillStyle = 'rgba(6,8,26,.82)'; ctx.fillRect(0, 0, W, 24);
    ctx.fillStyle = '#c7d2fe'; ctx.font = 'bold 11px sans-serif';
    ctx.fillText('燃料 ' + Math.round(S.ship.fuel) + '% · 船体 ' + Math.round(S.ship.hull) + '% · 护盾 ' + Math.round(S.ship.shield) +
      ' · 货舱 ' + cargoUsed() + '/' + cargoCap(), 16, 16);
    ctx.fillText('本段利润 ₡' + (S.earn + S.bonus - S.spend) + ' · ' + Math.max(0, Math.ceil(S.limit - S.time)) + 's', 480, 16);
    if (S.sector === SECTORS) { ctx.fillStyle = '#fde68a'; ctx.fillText('🔑 ' + S.keys + '/3', 830, 16); }
  }

  function showOverlay(title, text, btn, fn) {
    $('ovTitle').textContent = title; $('ovText').innerHTML = text;
    $('ovStat').textContent = '累计星级 ★' + S.stars + '/' + (SECTORS * 3) +
      ' · 成就 ' + Object.keys(S.ach).length + '/' + ACHV.length +
      ' · 历史最佳 ' + (YG.best(ID) || 0);
    var b = $('ovAgain'); b.textContent = btn; b.onclick = fn;
    $('overlay').classList.remove('hidden');
  }
  function hideOverlay() { $('overlay').classList.add('hidden'); }

  function renderUI() {
    var sh = S.ship;
    $('cash').textContent = '₡' + S.cash;
    $('extra').textContent = cargoUsed() + '/' + cargoCap();
    $('shipHint').textContent = '燃料 ' + Math.round(sh.fuel) + '%';
    $('achHint').textContent = '成就 ' + Object.keys(S.ach).length + '/' + ACHV.length;
    $('starHint').textContent = '★ ' + S.stars + '/' + (SECTORS * 3);
    $('hudline').textContent = '第 ' + S.sector + ' 段 · ' + SECTOR_NAMES[S.sector - 1] +
      ' · 燃料 ' + Math.round(sh.fuel) + '% · 船体 ' + Math.round(sh.hull) + '%' +
      ' · 货舱 ' + cargoUsed() + '/' + cargoCap() +
      (S.sector === SECTORS ? ' · 🔑' + S.keys + '/3' : '');

    $('shipBody').innerHTML =
      '<div class="item"><div><b>燃料</b><small>推进 3.5/s，扫描与开炮额外消耗</small></div><b>' + Math.round(sh.fuel) + '%</b></div>' +
      '<div class="bar"><i style="width:' + sh.fuel + '%;background:#fb923c"></i></div>' +
      '<div class="item"><div><b>船体 / 护盾</b><small>撞击、辐射与海盗会损耗船体</small></div><b>' + Math.round(sh.hull) + ' / ' + Math.round(sh.shield) + '</b></div>' +
      '<div class="bar"><i style="width:' + sh.hull + '%;background:#4ade80"></i></div>' +
      '<div class="item"><div><b>货舱货物</b><small>' + (S.cargo.length ? S.cargo.map(function (c) { return goodsOf(c.k).i + goodsOf(c.k).n + '×' + c.qty; }).join(' ') : '空舱，去扫描打捞吧') + '</small></div><b>' + cargoUsed() + '/' + cargoCap() + '</b></div>' +
      '<div class="item"><div><b>扫描 / 脉冲炮</b><small>冷却 ' + sh.scanCd.toFixed(1) + 's / ' + sh.fireCd.toFixed(1) + 's</small></div><b>' +
      (sh.scanCd <= 0 ? '📡就绪' : '冷却') + ' · ' + (sh.fireCd <= 0 ? '💥就绪' : '冷却') + '</b></div>';

    var st = S.station;
    if (st) {
      $('stationHint').textContent = st.name + ' · 行情每 15s 刷新';
      var goodsHtml = GOODS.map(function (g) {
        var own = S.cargo.filter(function (c) { return c.k === g.k; })[0];
        return '<div class="item"><div><b>' + g.i + ' ' + g.n + '</b><small>存 ' + (own ? own.qty : 0) +
          ' · 买 ₡' + buyPrice(st, g.k) + ' / 卖 ₡' + sellPrice(st, g.k) + '</small></div>' +
          '<div class="row2"><button class="mini" data-buy="' + g.k + '">买</button>' +
          '<button class="mini gold" data-sell="' + g.k + '">卖</button></div></div>';
      }).join('');
      var com = st.commission;
      var comHtml = com
        ? '<div class="item"><div><b>📜 委托：' + goodsOf(com.k).n + ' ×' + com.qty + '</b><small>交付奖金 ₡' + com.bonus + ' · 声望 +5</small></div>' +
          '<button class="mini gold" id="deliverBtn">交付</button></div>'
        : '<div class="item"><div><b>📜 委托</b><small>本站委托已交付，跃迁至下一站可领新委托</small></div></div>';
      $('stationBody').innerHTML = goodsHtml + comHtml +
        '<div class="row2" style="margin-top:8px"><button class="mini" id="fuelBtn">⛽ 补油 20% · ₡' + Math.ceil(8 * st.fuelPrice) + '</button>' +
        '<button class="mini" id="repairBtn">🔧 修船 18% · ₡10</button></div>';
      $('stationBody').querySelectorAll('[data-buy]').forEach(function (b) { b.onclick = function () { trade(b.getAttribute('data-buy'), 'buy'); }; });
      $('stationBody').querySelectorAll('[data-sell]').forEach(function (b) { b.onclick = function () { trade(b.getAttribute('data-sell'), 'sell'); }; });
      var db = $('deliverBtn'); if (db) db.onclick = deliver;
      $('fuelBtn').onclick = refuel; $('repairBtn').onclick = repair;
    } else {
      $('stationHint').textContent = '靠近空间站按 E 进站';
      $('stationBody').innerHTML = '<div style="font-size:11px;color:var(--muted);line-height:1.8">' +
        '飞近蓝色光环空间站按 <kbd>E</kbd> 进站，可低买高卖四类货物、补燃料、修船体、交付委托。<br>' +
        '各站价格独立波动（0.6~1.6×），每 15 秒刷新，货价随航段整体升值。<br>' +
        '当前声望 ' + S.rep + ' · 累计委托 ' + S.totalQuests + ' · 击退海盗 ' + S.totalPirates + '</div>';
    }

    var tabs = [['up', '🔧 改装'], ['res', '📖 研发'], ['ach', '🏅 成就']];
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
          (lv >= u.max ? '满级' : '₡' + cost) + '</button></div>';
      }).join('');
    } else if (tab === 'res') {
      body = RESEARCH.map(function (r) {
        return '<div class="item"><div><b>' + r.n + '</b><small>' + r.d + '</small></div>' +
          '<button class="mini gold" data-res="' + r.k + '"' + (S.res[r.k] || S.cash < r.cost ? ' disabled' : '') + '>' +
          (S.res[r.k] ? '已研发' : '₡' + r.cost) + '</button></div>';
      }).join('');
    } else {
      body = '<div>' + ACHV.map(function (a) {
        return '<span class="badge' + (S.ach[a.k] ? ' got' : '') + '" title="' + a.d + '">' + (S.ach[a.k] ? '🏅' : '🔒') + ' ' + a.n + '</span>';
      }).join('') + '</div>';
    }
    $('upBody').innerHTML = body;
    $('upBody').querySelectorAll('[data-up]').forEach(function (b) { b.onclick = function () { upgrade(b.getAttribute('data-up')); }; });
    $('upBody').querySelectorAll('[data-res]').forEach(function (b) { b.onclick = function () { research(b.getAttribute('data-res')); }; });

    $('floorBody').innerHTML = SECTOR_NAMES.map(function (n, i) {
      var lv = i + 1, st2 = lv < S.sector ? '✅' : (lv === S.sector ? '▶' : '🔒');
      return '<div class="item"><div><b>' + st2 + ' 第 ' + lv + ' 段 · ' + n + '</b><small>' +
        (lv === 12 ? 'BOSS：激光封锁 + 打捞 3 枚星环密钥' :
         lv <= 2 ? '稀疏陨石 · 学会扫描与卖货' : lv <= 4 ? '密集陨石 · 跑商价差' :
         lv <= 6 ? '辐射带 · 行情剧烈波动' : lv <= 8 ? '海盗无人机追抢' : '引力井 + 复合威胁') + '</small></div></div>';
    }).join('');
  }

  function loop(now) {
    var dt = Math.min(.04, (now - last) / 1000 || 0); last = now;
    tick(dt); renderCanvas();
    requestAnimationFrame(loop);
  }
  document.addEventListener('keydown', function (e) {
    if (e.code === 'ArrowUp' || e.code === 'KeyW') { keys.up = true; if (S && S.running) e.preventDefault(); }
    else if (e.code === 'ArrowDown' || e.code === 'KeyS') { keys.down = true; if (S && S.running) e.preventDefault(); }
    else if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = true;
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = true;
    else if (e.code === 'Space' && S && S.running) { e.preventDefault(); if (!e.repeat) scan(); }
    else if (e.code === 'KeyE' && S && S.running) { e.preventDefault(); interact(); }
    else if (e.code === 'KeyF' && S && S.running) { e.preventDefault(); fire(); }
  });
  document.addEventListener('keyup', function (e) {
    if (e.code === 'ArrowUp' || e.code === 'KeyW') keys.up = false;
    else if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.down = false;
    else if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
  });
  $('newBtn').onclick = function () { sfx('click'); newGame(); };
  $('scanBtn').onclick = scan;
  $('fireBtn').onclick = fire;
  $('retreatBtn').onclick = function () { sfx('bad'); finishSector(false, '主动返航结算'); };
  $('soundBtn').onclick = function () { var on = YG.toggleSound(); $('soundBtn').textContent = on ? '🔊 音效开' : '🔇 音效关'; };
  cv = $('cv'); ctx = cv.getContext('2d');
  cv.addEventListener('click', function () { interact(); });
  newGame();
  requestAnimationFrame(loop);
})();
