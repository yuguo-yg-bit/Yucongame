/* 机城潜行 · 失控工厂：视野锥 / 噪音警戒 / 终端破解 / 潜行道具 / 10 层章节 */
(function () {
  'use strict';
  var ID = 'robot-chase-3d';
  var $ = function (id) { return document.getElementById(id); };
  var W = 900, H = 460, FLOORS = 10, ACH_KEY = 'yuconfin_ach_' + ID;

  var FLOOR_NAMES = [
    '铸造车间', '包装流水线', '精密库房', '低温冷库', '档案塔',
    '试验长廊', '装配中枢', '动力层', '玄枢外环', '主宰核心厅'
  ];
  var GEAR = [
    { k: 'emp', n: '电磁脉冲', i: '⚡', cost: 12, d: '定身周围守卫 3.5 秒并清零警报' },
    { k: 'disg', n: '伪装芯片', i: '🎭', cost: 16, d: '10 秒内普通守卫视而不见' },
    { k: 'decoy', n: '噪音诱饵', i: '🔔', cost: 9, d: '吸引守卫前往落点搜查 5 秒' },
    { k: 'key', n: '开锁卡', i: '🗝️', cost: 14, d: '直接开启一道权限门' }
  ];
  var UPGRADES = [
    { k: 'boots', n: '消音靴', d: '每级脚步噪音 −18%、移动速度 +7%', max: 3, cost: [35, 65, 110] },
    { k: 'cloak', n: '光学迷彩', d: '每级被发现速率 ×0.72，阴影更安全', max: 3, cost: [40, 75, 125] },
    { k: 'decoder', n: '量子解码器', d: '每级终端破解速度 +28%', max: 3, cost: [30, 60, 105] },
    { k: 'cap', n: '脉冲电容', d: '每级 EMP 半径 +25%、定身 +0.8 秒', max: 3, cost: [35, 70, 115] },
    { k: 'vit', n: '体能护甲', d: '每级被抓后无敌时间 +1.2 秒，减轻捕获惩罚', max: 2, cost: [45, 90] }
  ];
  var RESEARCH = [
    { k: 'silent', n: '静默步态协议', d: '疾跑产生的噪音半径减半', cost: 70 },
    { k: 'ghost', n: '幽灵伪装协议', d: '伪装芯片持续时间 +6 秒，且对巡逻犬生效', cost: 95 }
  ];
  var ACHV = [
    { k: 'first', n: '初次潜入', d: '通过第 1 层' },
    { k: 'ghost', n: '幽灵行者', d: '零警报通过任意一层' },
    { k: 'hack3', n: '终端大师', d: '累计破解 3 台终端' },
    { k: 'emp4', n: '脉冲四连', d: '累计使用电磁脉冲 4 次' },
    { k: 'dog', n: '犬口脱身', d: '被巡逻犬追击时成功脱离' },
    { k: 'nodmg', n: '毫发无伤', d: '满生命通过任意一层' },
    { k: 'star15', n: '潜行专家', d: '累计获得 15 星' },
    { k: 'floor5', n: '深入中枢', d: '抵达第 5 层' },
    { k: 'floor9', n: '玄枢外环', d: '抵达第 9 层' },
    { k: 'boss', n: '斩断玄枢', d: '完成第 10 层，切断主宰核心' }
  ];

  var S = null, raf = 0, last = 0, toastT = 0, uiT = 0, tab = 'gear';
  var cv, ctx;
  var keys = {}, floats = [], rings = [], parts = [];

  function sfx(k) {
    try {
      if (k === 'good') YG.good();
      else if (k === 'bad') YG.bad();
      else if (k === 'alarm') {
        YG.tone(330, .12, 'sawtooth', .07);
        setTimeout(function () { YG.tone(220, .2, 'sawtooth', .07); }, 120);
      } else if (k === 'hack') {
        YG.tone(660, .07, 'square', .05);
        setTimeout(function () { YG.tone(990, .12, 'sine', .05); }, 80);
      } else if (k === 'emp') {
        YG.tone(140, .3, 'sawtooth', .08);
        setTimeout(function () { YG.tone(440, .18, 'triangle', .05); }, 90);
      } else if (k === 'bell') {
        YG.tone(523, .16, 'triangle', .07);
        setTimeout(function () { YG.tone(784, .28, 'triangle', .06); }, 110);
      } else YG.click();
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
  function floatTxt(x, y, t, c) { floats.push({ x: x, y: y, t: t, c: c || '#7dd3fc', life: 1.2 }); }
  function ring(x, y, r, c) { rings.push({ x: x, y: y, r: 8, max: r, c: c || '#38bdf8', life: .55 }); }

  function rng(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function dist(ax, ay, bx, by) { return Math.hypot(ax - bx, ay - by); }
  function rectHit(x, y, r, rc) {
    var nx = Math.max(rc.x, Math.min(x, rc.x + rc.w));
    var ny = Math.max(rc.y, Math.min(y, rc.y + rc.h));
    return (x - nx) * (x - nx) + (y - ny) * (y - ny) < r * r;
  }
  function segRect(x1, y1, x2, y2, rc) {
    var dx = x2 - x1, dy = y2 - y1, t0 = 0, t1 = 1;
    var p = [-dx, dx, -dy, dy], q = [x1 - rc.x, rc.x + rc.w - x1, y1 - rc.y, rc.y + rc.h - y1];
    for (var i = 0; i < 4; i++) {
      if (Math.abs(p[i]) < 1e-6) { if (q[i] < 0) return false; }
      else {
        var t = q[i] / p[i];
        if (p[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; }
        else { if (t < t0) return false; if (t < t1) t1 = t; }
      }
    }
    return true;
  }
  function los(a, b) {
    for (var i = 0; i < S.walls.length; i++) if (segRect(a.x, a.y, b.x, b.y, S.walls[i])) return false;
    for (var j = 0; j < S.doors.length; j++) {
      var d = S.doors[j];
      if (!d.open && segRect(a.x, a.y, b.x, b.y, d)) return false;
    }
    return true;
  }
  function inShadow(x, y) {
    for (var i = 0; i < S.shadows.length; i++) {
      var s = S.shadows[i];
      if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return true;
    }
    return false;
  }
  function noiseRad() {
    var r = S.p.sprint ? 110 : 42;
    r *= Math.pow(.82, S.up.boots);
    if (S.res.silent && S.p.sprint) r *= .5;
    return r;
  }
  function detectRate() {
    return .55 * Math.pow(.72, S.up.cloak) * (inShadow(S.p.x, S.p.y) ? .45 : 1) * (S.p.disg > 0 ? .12 : 1);
  }
  function livesMax() { return 2; }
  function hackSpeed() { return 1 + S.up.decoder * .28; }
  function empRad() { return 145 * (1 + S.up.cap * .25); }
  function empDur() { return 3.5 + S.up.cap * .8; }
  function disgDur() { return 10 + (S.res.ghost ? 6 : 0); }

  function newGame() {
    var savedAch = {};
    try { savedAch = JSON.parse(localStorage.getItem(ACH_KEY) || '{}') || {}; } catch (e) { savedAch = {}; }
    S = {
      floor: 1, score: 0, intel: 40, stars: 0, ach: savedAch,
      gear: { emp: 2, disg: 1, decoy: 2, key: 1 },
      up: { boots: 0, cloak: 0, decoder: 0, cap: 0, vit: 0 },
      res: {}, totalHack: 0, totalEmp: 0, totalGhost: 0,
      bestCombo: 0, logs: [], running: false, paused: false,
      phase: 'intro', endReason: ''
    };
    $('score').textContent = '0';
    $('best').textContent = YG.best(ID) || '--';
    buildFloor(1);
    showOverlay('🕶️ 机城潜行 · 失控工厂',
      '玄枢失控，天工坊封锁。避开守卫视野锥，贴阴影控噪音，破解终端、集齐数据核心并抵达撤离点。<br><br>' +
      '成就 ' + Object.keys(S.ach).length + '/' + ACHV.length + ' · 历史最佳 ' + (YG.best(ID) || 0),
      '潜入第 1 层', function () { S.running = true; S.phase = 'play'; hideOverlay(); log('潜入 <b>第 1 层 · ' + FLOOR_NAMES[0] + '</b>'); });
  }

  function buildFloor(floor) {
    var r = rng(floor * 7919 + 1337);
    var isBoss = floor === FLOORS;
    S.floor = floor;
    S.walls = [
      { x: 0, y: 0, w: W, h: 24 }, { x: 0, y: H - 24, w: W, h: 24 },
      { x: 0, y: 0, w: 24, h: H }, { x: W - 24, y: 0, w: 24, h: H }
    ];
    S.shadows = []; S.doors = []; S.lasers = []; S.cores = []; S.terms = [];
    S.guards = []; S.cams = []; S.dogs = [];
    S.p = { x: 66, y: 386, vx: 0, vy: 0, sprint: false, inv: 0, disg: 0 };
    S.exit = { x: 838, y: 72, r: 22 };
    S.alert = 0; S.alarmT = 0; S.alarmCount = 0; S.lives = livesMax();
    S.time = 0; S.limit = isBoss ? 95 : (72 + floor * 3);
    S.decoys = []; S.hackT = 0; S.hackTarget = null; S.chasedDog = false;
    S.floorHacks = 0; S.floorCores = 0; S.nodesLeft = isBoss ? 3 : 0;
    S.bossLaser = 0; S.bossDir = 1;

    // 内部墙块（保证起点与撤离点周围通畅）
    var wallN = isBoss ? 4 : Math.min(10, 5 + Math.floor(floor / 2));
    for (var i = 0; i < wallN; i++) {
      var ww = 70 + Math.floor(r() * 95), wh = 22 + Math.floor(r() * 18);
      var wx = 90 + Math.floor(r() * (W - 230 - ww));
      var wy = 60 + Math.floor(r() * (H - 160 - wh));
      if (dist(wx + ww / 2, wy + wh / 2, S.p.x, S.p.y) < 110) continue;
      if (dist(wx + ww / 2, wy + wh / 2, S.exit.x, S.exit.y) < 110) continue;
      if (dist(wx + ww / 2, wy + wh / 2, 215, 386) < 105) continue;
      S.walls.push({ x: wx, y: wy, w: ww, h: wh });
    }
    // 阴影格
    var shN = 3 + Math.floor(floor / 3);
    for (var s = 0; s < shN; s++) {
      var sx = 70 + r() * (W - 220), sy = 60 + r() * (H - 160);
      var rc = { x: sx, y: sy, w: 66, h: 46 };
      var bad = false;
      for (var k = 0; k < S.walls.length; k++) {
        if (!(rc.x + rc.w < S.walls[k].x || rc.x > S.walls[k].x + S.walls[k].w ||
              rc.y + rc.h < S.walls[k].y || rc.y > S.walls[k].y + S.walls[k].h)) { bad = true; break; }
      }
      if (!bad) S.shadows.push(rc);
    }
    // 权限门（第 3 层起）
    if (floor >= 3 && !isBoss) {
      var dn = floor >= 7 ? 2 : 1;
      for (var d = 0; d < dn; d++) {
        S.doors.push({ x: 380 + d * 200, y: 140 + d * 110, w: 16, h: 62, open: false, term: d });
      }
    }
    // 激光栅栏（第 5 层起）
    if (floor >= 5 && !isBoss) {
      S.lasers.push({ x: 480, y1: 24, y2: 250, on: 2, period: 4.5 });
      if (floor >= 8) S.lasers.push({ x: 640, y1: 210, y2: 436, on: 2.2, period: 4.2 });
    }
    // 巡逻守卫
    var gn = isBoss ? 4 : Math.min(6, 2 + Math.floor(floor * .45));
    for (var g = 0; g < gn; g++) {
      var cx = 180 + r() * (W - 320), cy = 80 + r() * (H - 160);
      var pts = [];
      for (var p = 0; p < 3; p++) {
        pts.push({ x: Math.max(60, Math.min(W - 60, cx + (r() - .5) * 190)),
                   y: Math.max(60, Math.min(H - 60, cy + (r() - .5) * 130)) });
      }
      S.guards.push({
        x: pts[0].x, y: pts[0].y, pts: pts, pi: 1, ang: 0,
        spd: 52 + floor * 2.6, vis: 118 + floor * 3, half: .46,
        stun: 0, search: 0, target: null
      });
    }
    // 摄像头（第 3 层起）
    if (floor >= 3) {
      var cn = isBoss ? 3 : Math.min(3, 1 + Math.floor((floor - 2) / 3));
      for (var c = 0; c < cn; c++) {
        S.cams.push({ x: 120 + c * 290, y: c % 2 ? 44 : H - 46, ang: c % 2 ? 1.2 : -1.2,
          base: c % 2 ? 1.2 : -1.2, phase: r() * 6, vis: 125 + floor * 2, half: .38, off: 0 });
      }
    }
    // 巡逻犬（第 5 层起）
    if (floor >= 5 && !isBoss) {
      var dn2 = floor >= 7 ? 2 : 1;
      for (var dd = 0; dd < dn2; dd++) {
        var bx = 300 + dd * 260, by = dd ? 340 : 130;
        S.dogs.push({ x: bx, y: by, pts: [{ x: bx - 90, y: by }, { x: bx + 90, y: by }],
          pi: 1, ang: 0, spd: 78 + floor * 2, vis: 80, half: .34, stun: 0, search: 0, target: null });
      }
    }
    // 数据核心 / BOSS 节点
    var coreN = isBoss ? 3 : Math.min(5, 2 + Math.floor(floor / 2));
    for (var q = 0; q < coreN; q++) {
      var px = 130 + r() * (W - 250), py = 70 + r() * (H - 140);
      S.cores.push({ x: px, y: py, got: false, boss: isBoss, label: isBoss ? '节点' : '核心' });
    }
    // 第 1 层教学保底核心：起点右侧
    if (floor === 1 && S.cores.length) { S.cores[0].x = 215; S.cores[0].y = 386; }
    // 数据终端
    var termN = isBoss ? 3 : (floor >= 3 ? 2 : 1);
    for (var t = 0; t < termN; t++) {
      var tx = 130 + r() * (W - 260), ty = 70 + r() * (H - 140);
      S.terms.push({ x: tx, y: ty, done: false, need: 2.4 + t * .35, effect: t % 3 });
    }
    $('lv').textContent = floor + '/' + FLOORS;
    $('missionHint').textContent = '核心 0/' + S.cores.length;
  }

  function moveEntity(e, dx, dy, rad) {
    var nx = e.x + dx, ny = e.y + dy;
    var all = S.walls.concat(S.doors.filter(function (d) { return !d.open; }));
    for (var i = 0; i < all.length; i++) {
      if (rectHit(nx, ny, rad, all[i])) { nx = e.x; break; }
    }
    for (var j = 0; j < all.length; j++) {
      if (rectHit(nx, ny, rad, all[j])) { ny = e.y; break; }
    }
    e.x = Math.max(24 + rad, Math.min(W - 24 - rad, nx));
    e.y = Math.max(24 + rad, Math.min(H - 24 - rad, ny));
  }

  function useGear(k) {
    if (!S || !S.running || S.phase !== 'play') return;
    if ((S.gear[k] || 0) <= 0) { toast('该道具已用完，可在日结补给'); sfx('bad'); return; }
    if (S.intel < GEAR.filter(function (g) { return g.k === k; })[0].cost) { toast('情报点不足'); sfx('bad'); return; }
    S.gear[k]--; S.intel -= GEAR.filter(function (g) { return g.k === k; })[0].cost;
    if (k === 'emp') {
      S.totalEmp++;
      var rad = empRad(), dur = empDur();
      ring(S.p.x, S.p.y, rad, '#38bdf8');
      var n = 0;
      S.guards.concat(S.dogs).forEach(function (g) {
        if (dist(S.p.x, S.p.y, g.x, g.y) < rad) { g.stun = dur; n++; }
      });
      S.alert = 0; S.alarmT = 0;
      toast('⚡ EMP 定身 ' + n + ' 台守卫，警报清零');
      floatTxt(S.p.x, S.p.y - 24, 'EMP!', '#7dd3fc');
      sfx('emp');
    } else if (k === 'disg') {
      S.p.disg = disgDur();
      toast('🎭 光学伪装启动 ' + disgDur() + ' 秒');
      sfx('good');
    } else if (k === 'decoy') {
      var dx = S.p.x + Math.cos(S.p.ang || 0) * 90, dy = S.p.y + Math.sin(S.p.ang || 0) * 90;
      dx = Math.max(40, Math.min(W - 40, dx)); dy = Math.max(40, Math.min(H - 40, dy));
      S.decoys.push({ x: dx, y: dy, life: 5 });
      ring(dx, dy, 110, '#fbbf24');
      S.guards.concat(S.dogs).forEach(function (g) {
        if (dist(g.x, g.y, dx, dy) < 230) { g.target = { x: dx, y: dy }; g.search = 5; }
      });
      toast('🔔 诱饵已投出，吸引附近守卫');
      sfx('click');
    } else if (k === 'key') {
      var door = S.doors.filter(function (d) { return !d.open; }).sort(function (a, b) {
        return dist(S.p.x, S.p.y, a.x, a.y) - dist(S.p.x, S.p.y, b.x, b.y);
      })[0];
      if (door) {
        door.open = true;
        ring(door.x, door.y + door.h / 2, 60, '#facc15');
        toast('🗝️ 权限门已开启');
        floatTxt(door.x, door.y, '解锁', '#facc15');
        sfx('hack');
      } else { S.intel += GEAR[3].cost; S.gear[k]++; toast('本层无锁门，卡片已退还'); sfx('bad'); return; }
    }
    log('使用道具 <b>' + GEAR.filter(function (g) { return g.k === k; })[0].n + '</b>');
    renderUI();
  }

  function interact() {
    if (!S || !S.running || S.phase !== 'play') return;
    var p = S.p;
    // 终端破解
    var tm = S.terms.filter(function (t) { return !t.done && dist(p.x, p.y, t.x, t.y) < 34; })[0];
    if (tm) { S.hackTarget = tm; S.hackT = 0; toast('正在破解终端…保持不动'); sfx('click'); return; }
    // 权限门
    var dr = S.doors.filter(function (d) { return !d.open && dist(p.x, p.y, d.x + d.w / 2, d.y + d.h / 2) < 48; })[0];
    if (dr) {
      var linked = S.terms.filter(function (t) { return t.done && t.effect === dr.term; })[0];
      if (linked || (S.gear.key > 0 && S.intel >= 14)) {
        if (!linked) { S.gear.key--; S.intel -= 14; }
        dr.open = true; ring(dr.x, dr.y + dr.h / 2, 65, '#facc15');
        toast('🗝️ 权限门开启'); floatTxt(dr.x, dr.y, '通行', '#facc15'); sfx('hack');
      } else toast('需破解对应终端，或消耗 1 张开锁卡 + 14 情报点');
      renderUI(); return;
    }
    // 撤离
    if (dist(p.x, p.y, S.exit.x, S.exit.y) < 36) {
      var left = S.cores.filter(function (c) { return !c.got; }).length;
      if (left === 0) finishFloor(true);
      else toast('还有 ' + left + ' 个数据核心未取回');
      return;
    }
    toast('靠近终端、权限门或撤离点再按 E');
  }

  function caught() {
    S.lives--;
    S.p.inv = 2 + S.up.vit * 1.2;
    S.alert = Math.min(80, S.alert * .5);
    S.alarmT = 0;
    S.p.x = 66; S.p.y = 386; S.p.disg = 0;
    ring(66, 386, 55, '#f87171');
    floatTxt(66, 360, '被捕获!', '#f87171');
    toast('💥 被守卫捕获，剩余生命 ' + S.lives);
    addScore(-40); sfx('bad');
    if (S.lives <= 0) finishFloor(false, '生命耗尽，潜入失败');
  }

  function finishFloor(win, reason) {
    if (!S.running) return;
    S.running = false; S.phase = 'end';
    var stars = 0, bonus = 0;
    if (win) {
      var noAlarm = S.alarmCount === 0;
      var fullLife = S.lives === livesMax();
      var timeOK = S.time < S.limit * .72;
      stars = 1 + (noAlarm ? 1 : 0) + (timeOK || fullLife ? 1 : 0);
      bonus = 150 + stars * 60 + (noAlarm ? 120 : 0) + Math.round((S.limit - S.time) * 3);
      addScore(bonus);
      S.stars += stars;
      S.intel += 24 + stars * 8 + (noAlarm ? 10 : 0);
      GEAR.forEach(function (g) { if (S.gear[g.k] < 3) S.gear[g.k]++; });
      if (S.floor === 1) ach('first');
      if (noAlarm) { S.totalGhost++; ach('ghost'); }
      if (fullLife) ach('nodmg');
      if (S.stars >= 15) ach('star15');
      if (S.floor >= 5) ach('floor5');
      if (S.floor >= 9) ach('floor9');
      if (S.floor === FLOORS) { ach('boss'); S.phase = 'win'; }
      log('✅ <b>第 ' + S.floor + ' 层通过</b> · ' + stars + '★ · 奖励 ' + bonus + ' 分');
      sfx('bell');
    } else {
      S.intel = Math.max(0, Math.round(S.intel * .9));
      log('❌ <b>第 ' + S.floor + ' 层失败</b> · ' + (reason || '任务中止'));
      sfx('bad');
    }
    var title = win ? (S.floor === FLOORS ? '🏆 玄枢重归清明' : '✅ 第 ' + S.floor + ' 层潜入成功') : '⚠️ 潜入失败';
    var text = win
      ? '用时 ' + S.time.toFixed(1) + ' 秒 · 警报 ' + S.alarmCount + ' 次 · 剩余生命 ' + S.lives +
        '<br>获得 ' + stars + '★ · 奖励 ' + bonus + ' 分 · 情报点 ' + S.intel +
        (S.floor === FLOORS ? '<br><br>第十层主宰核心已切断，天工坊重归清明！' : '<br>可在下方升级装备、补给道具，再潜入下一层。')
      : (reason || '任务失败') + '<br>用时 ' + S.time.toFixed(1) + ' 秒 · 核心 ' + S.floorCores + '/' + S.cores.length +
        ' · 破解 ' + S.floorHacks + ' · 情报点扣除 10%' +
        '<br>装备与星级全部保留，可立即重试本层。';
    var btn = win ? (S.floor === FLOORS ? '重开新潜入' : '潜入第 ' + (S.floor + 1) + ' 层') : '重试第 ' + S.floor + ' 层';
    showOverlay(title, text, btn, function () {
      if (win && S.floor < FLOORS) buildFloor(S.floor + 1);
      else if (win && S.floor === FLOORS) { newGame(); return; }
      else buildFloor(S.floor);
      S.running = true; S.phase = 'play'; hideOverlay();
      log('潜入 <b>第 ' + S.floor + ' 层 · ' + FLOOR_NAMES[S.floor - 1] + '</b>');
    });
    renderUI();
  }

  function upgrade(k) {
    var u = UPGRADES.filter(function (x) { return x.k === k; })[0];
    var lv = S.up[k], cost = lv < u.max ? u.cost[lv] : 0;
    if (lv >= u.max || S.intel < cost) { sfx('bad'); return; }
    S.intel -= cost; S.up[k]++;
    log('🔧 装备升级 <b>' + u.n + ' Lv' + S.up[k] + '</b>');
    toast('🔧 ' + u.n + ' → Lv' + S.up[k]); sfx('good'); renderUI();
  }
  function research(k) {
    var r = RESEARCH.filter(function (x) { return x.k === k; })[0];
    if (S.res[k] || S.intel < r.cost) { sfx('bad'); return; }
    S.intel -= r.cost; S.res[k] = 1;
    log('📖 研发完成 <b>' + r.n + '</b>'); toast('📖 协议研发：' + r.n); sfx('bell'); renderUI();
  }
  function buyGear(k) {
    var g = GEAR.filter(function (x) { return x.k === k; })[0];
    if (S.gear[k] >= 5 || S.intel < g.cost) { sfx('bad'); return; }
    S.intel -= g.cost; S.gear[k]++;
    toast('🎒 补给 ' + g.n + ' ×1'); sfx('click'); renderUI();
  }

  function tick(dt) {
    if (!S || !S.running || S.paused) return;
    S.time += dt;
    if (S.time >= S.limit) { finishFloor(false, '潜入超时，工厂封锁启动'); return; }
    var p = S.p;
    p.inv = Math.max(0, p.inv - dt);
    p.disg = Math.max(0, p.disg - dt);

    // 玩家移动
    var ax = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    var ay = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
    p.sprint = !!(keys.shift && (ax || ay));
    if (S.hackTarget) {
      S.hackT += dt * hackSpeed();
      S.alert = Math.min(100, S.alert + 5 * dt);
      if (S.hackT >= S.hackTarget.need) {
        var t = S.hackTarget;
        t.done = true; S.floorHacks++; S.totalHack++;
        S.intel += 14; addScore(55);
        floatTxt(t.x, t.y - 18, '+55 破解', '#7dd3fc'); ring(t.x, t.y, 70, '#38bdf8');
        if (t.effect === 0) { S.cams.forEach(function (c) { c.off = 6; }); toast('📡 已关闭全部摄像头 6 秒'); }
        else if (t.effect === 1) { S.doors.forEach(function (d) { d.open = true; }); toast('🗝️ 终端已解锁全部权限门'); }
        else { S.lasers.forEach(function (l) { l.off = 6; }); toast('🛡️ 激光栅栏已停机 6 秒'); }
        if (S.totalHack >= 3) ach('hack3');
        log('💻 破解终端成功 · +14 情报点');
        sfx('hack'); S.hackTarget = null; S.hackT = 0;
      }
    } else if (ax || ay) {
      var len = Math.hypot(ax, ay); ax /= len; ay /= len;
      var spd = (112 + S.up.boots * 8) * (p.sprint ? 1.62 : 1);
      moveEntity(p, ax * spd * dt, ay * spd * dt, 10);
      p.ang = Math.atan2(ay, ax);
      var nr = noiseRad();
      S.guards.concat(S.dogs).forEach(function (g) {
        if (g.stun <= 0 && dist(g.x, g.y, p.x, p.y) < nr) {
          g.target = { x: p.x, y: p.y }; g.search = 2.4;
        }
      });
    }

    // 诱饵
    S.decoys.forEach(function (d) { d.life -= dt; });
    S.decoys = S.decoys.filter(function (d) { return d.life > 0; });

    // 警戒计算
    var seen = 0, detect = detectRate();
    var watchers = S.guards.concat(S.cams.filter(function (c) { return c.off <= 0; }).map(function (c) {
      return { x: c.x, y: c.y, ang: c.ang, vis: c.vis, half: c.half, stun: 0, cam: true };
    })).concat(S.dogs.filter(function () {
      return !(p.disg > 0 && S.res.ghost);
    }));
    for (var i = 0; i < watchers.length; i++) {
      var w = watchers[i];
      if (w.stun > 0) continue;
      var dd = dist(w.x, w.y, p.x, p.y);
      var ang = Math.atan2(p.y - w.y, p.x - w.x);
      var diff = Math.abs(Math.atan2(Math.sin(ang - w.ang), Math.cos(ang - w.ang)));
      var inCone = dd < w.vis && diff < w.half && los(w, p);
      var inSmell = !w.cam && w.vis <= 85 && dd < 48;
      if ((inCone || inSmell) && !(p.disg > 0 && !w.cam && !S.res.ghost)) {
        seen++;
        if (S.alert < 100) S.alert = Math.min(100, S.alert + detect * 100 * dt * (inSmell ? 1.5 : 1));
        if (!w.cam) { w.target = { x: p.x, y: p.y }; w.search = 2.5; }
      }
    }
    if (seen === 0) {
      S.alert = Math.max(0, S.alert - (S.alarmT > 0 ? 0 : 18) * dt);
    }
    if (S.alert >= 100 && S.alarmT <= 0) {
      S.alarmCount++; S.alarmT = 6; S.alert = 100;
      toast('🚨 全域警报！守卫加速搜捕'); sfx('alarm');
      log('🚨 <b>全域警报</b>触发 — 快找掩体或用 EMP 清零');
    }
    if (S.alarmT > 0) {
      S.alarmT -= dt;
      if (S.alarmT <= 0) { S.alert = 45; toast('警戒解除，恢复搜查'); }
    }
    if (S.chasedDog && seen === 0) { ach('dog'); S.chasedDog = false; }

    // 守卫与犬移动
    var actors = S.guards.concat(S.dogs);
    for (var a = 0; a < actors.length; a++) {
      var g = actors[a];
      if (g.stun > 0) { g.stun -= dt; continue; }
      var tx, ty, gspd = g.spd * (S.alarmT > 0 ? 1.55 : 1);
      if (g.search > 0 && g.target) {
        g.search -= dt; tx = g.target.x; ty = g.target.y;
        if (dist(g.x, g.y, tx, ty) < 14) { tx = g.x; ty = g.y; }
      } else {
        tx = g.pts[g.pi].x; ty = g.pts[g.pi].y;
        if (dist(g.x, g.y, tx, ty) < 12) g.pi = (g.pi + 1) % g.pts.length;
      }
      var ddx = tx - g.x, ddy = ty - g.y, dl = Math.hypot(ddx, ddy);
      if (dl > 1) {
        g.ang = Math.atan2(ddy, ddx);
        moveEntity(g, ddx / dl * gspd * dt, ddy / dl * gspd * dt, 10);
      }
      // 抓捕判定
      if (p.inv <= 0 && !(p.disg > 0 && g.vis > 85) &&
          dist(g.x, g.y, p.x, p.y) < 19 && (S.alert > 28 || S.alarmT > 0 || g.search > 0)) {
        caught();
        if (!S.running) return;
      }
      if (g.vis <= 85 && g.search > 0 && dist(g.x, g.y, p.x, p.y) < 130) S.chasedDog = true;
    }
    // 摄像头扫视
    S.cams.forEach(function (c) {
      c.off = Math.max(0, c.off - dt);
      c.phase += dt * .9;
      c.ang = c.base + Math.sin(c.phase) * .85;
    });
    // 激光栅栏
    S.lasers.forEach(function (l) {
      l.off = Math.max(0, (l.off || 0) - dt);
      l.on = l.off > 0 ? 0 : ((S.time + l.x) % l.period < 2.2 ? 1 : 0);
      if (l.on === 1 && p.x > l.x - 8 && p.x < l.x + 8 && p.y > l.y1 && p.y < l.y2 && p.inv <= 0) {
        S.alert = Math.min(100, S.alert + 65 * dt);
        if (S.alert >= 99) caught();
      }
    });
    // BOSS 追踪激光
    if (S.floor === FLOORS) {
      S.bossLaser += dt * 1.15 * S.bossDir;
      if (S.bossLaser > 1 || S.bossLaser < 0) {
        S.bossDir *= -1; S.bossLaser = Math.max(0, Math.min(1, S.bossLaser));
      }
      var ly = 34 + S.bossLaser * (H - 68);
      if (Math.abs(p.y - ly) < 14 && p.inv <= 0) {
        S.alert = Math.min(100, S.alert + 42 * dt);
        if (S.alert >= 100) caught();
      }
      S.nodesLeft = S.cores.filter(function (c) { return !c.got; }).length;
      if (S.nodesLeft === 0) { S.exit.x = 838; S.exit.y = 72; }
    }
    // 核心拾取
    S.cores.forEach(function (c) {
      if (c.got) return;
      if (dist(p.x, p.y, c.x, c.y) < 22) {
        c.got = true; S.floorCores++;
        addScore(c.boss ? 80 : 40); S.intel += c.boss ? 10 : 5;
        floatTxt(c.x, c.y - 14, c.boss ? '节点解除 +80' : '核心 +40', '#38bdf8');
        ring(c.x, c.y, 48, '#38bdf8'); sfx('good');
        if (S.cores.every(function (x) { return x.got; })) {
          toast('✅ 核心集齐！前往右上角撤离点按 E');
          log('✅ 本层数据核心已全部取回，撤离点开放');
        }
      }
    });
    // 粒子与飘字
    floats.forEach(function (f) { f.life -= dt; f.y -= 22 * dt; });
    floats = floats.filter(function (f) { return f.life > 0; });
    rings.forEach(function (r) { r.life -= dt; r.r += (r.max - r.r) * Math.min(1, dt * 7); });
    rings = rings.filter(function (r) { return r.life > 0; });

    uiT += dt;
    if (uiT > .12) { uiT = 0; renderUI(); }
  }

  function cone(x, y, ang, vis, half, color) {
    ctx.save();
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.arc(x, y, vis, ang - half, ang + half);
    ctx.closePath();
    ctx.fillStyle = color; ctx.fill();
    ctx.restore();
  }
  function renderCanvas() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#0a1522'; ctx.fillRect(0, 0, W, H);
    // 工厂地板网格
    ctx.strokeStyle = 'rgba(56,189,248,.06)'; ctx.lineWidth = 1;
    for (var gx = 24; gx < W; gx += 36) { ctx.beginPath(); ctx.moveTo(gx, 24); ctx.lineTo(gx, H - 24); ctx.stroke(); }
    for (var gy = 24; gy < H; gy += 36) { ctx.beginPath(); ctx.moveTo(24, gy); ctx.lineTo(W - 24, gy); ctx.stroke(); }
    // 阴影格
    S.shadows.forEach(function (s) {
      ctx.fillStyle = 'rgba(2,6,14,.62)'; ctx.fillRect(s.x, s.y, s.w, s.h);
      ctx.strokeStyle = 'rgba(56,189,248,.22)'; ctx.setLineDash([4, 4]); ctx.strokeRect(s.x, s.y, s.w, s.h); ctx.setLineDash([]);
    });
    // 视野锥
    var coneC = S.alarmT > 0 ? 'rgba(248,113,113,.16)' : 'rgba(56,189,248,.13)';
    S.guards.forEach(function (g) {
      if (g.stun > 0) return;
      cone(g.x, g.y, g.ang, g.vis, g.half, coneC);
    });
    S.cams.forEach(function (c) { if (c.off <= 0) cone(c.x, c.y, c.ang, c.vis, c.half, 'rgba(251,191,36,.12)'); });
    S.dogs.forEach(function (g) { if (g.stun <= 0) cone(g.x, g.y, g.ang, g.vis, g.half, 'rgba(251,146,60,.14)'); });
    // 墙体
    S.walls.forEach(function (w) {
      ctx.fillStyle = '#1b2c3f'; ctx.fillRect(w.x, w.y, w.w, w.h);
      ctx.strokeStyle = '#33506d'; ctx.lineWidth = 1.5; ctx.strokeRect(w.x, w.y, w.w, w.h);
    });
    // 权限门
    S.doors.forEach(function (d) {
      ctx.fillStyle = d.open ? 'rgba(74,222,128,.2)' : '#f59e0b';
      ctx.fillRect(d.x, d.y, d.w, d.h);
      ctx.strokeStyle = d.open ? '#4ade80' : '#fde68a'; ctx.strokeRect(d.x, d.y, d.w, d.h);
    });
    // 激光栅栏
    S.lasers.forEach(function (l) {
      ctx.strokeStyle = l.on === 1 ? 'rgba(248,113,113,.85)' : 'rgba(248,113,113,.16)';
      ctx.lineWidth = l.on === 1 ? 4 : 1;
      ctx.beginPath(); ctx.moveTo(l.x, l.y1); ctx.lineTo(l.x, l.y2); ctx.stroke();
    });
    // BOSS 追踪激光
    if (S.floor === FLOORS && S.running) {
      var ly = 34 + S.bossLaser * (H - 68);
      ctx.strokeStyle = 'rgba(248,113,113,.9)'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(24, ly); ctx.lineTo(W - 24, ly); ctx.stroke();
      ctx.fillStyle = '#fecaca'; ctx.font = 'bold 11px sans-serif';
      ctx.fillText('主宰追踪激光', 30, ly - 8);
    }
    // 终端
    S.terms.forEach(function (t) {
      ctx.fillStyle = t.done ? '#155e75' : '#0e7490';
      ctx.fillRect(t.x - 12, t.y - 10, 24, 20);
      ctx.strokeStyle = t.done ? '#4ade80' : '#67e8f9'; ctx.lineWidth = 2; ctx.strokeRect(t.x - 12, t.y - 10, 24, 20);
      ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 12px monospace'; ctx.textAlign = 'center';
      ctx.fillText(t.done ? '✓' : '▤', t.x, t.y + 4); ctx.textAlign = 'left';
      if (S.hackTarget === t) {
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(t.x, t.y, 22, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, S.hackT / t.need)); ctx.stroke();
      }
    });
    // 数据核心
    S.cores.forEach(function (c) {
      if (c.got) return;
      var pulse = 1 + Math.sin(performance.now() / 220 + c.x) * .18;
      ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(performance.now() / 900);
      ctx.fillStyle = c.boss ? '#fbbf24' : '#38bdf8';
      ctx.shadowColor = c.boss ? '#fbbf24' : '#38bdf8'; ctx.shadowBlur = 14;
      ctx.fillRect(-7 * pulse, -7 * pulse, 14 * pulse, 14 * pulse);
      ctx.restore();
    });
    // 诱饵
    S.decoys.forEach(function (d) {
      ctx.strokeStyle = 'rgba(251,191,36,.6)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(d.x, d.y, 10 + (5 - d.life) * 12 % 40, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(d.x, d.y, 5, 0, Math.PI * 2); ctx.fill();
    });
    // 守卫 / 犬 / 摄像头
    S.guards.forEach(function (g) {
      ctx.fillStyle = g.stun > 0 ? '#64748b' : (S.alarmT > 0 ? '#f87171' : '#38bdf8');
      ctx.beginPath(); ctx.arc(g.x, g.y, 11, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(g.x, g.y); ctx.lineTo(g.x + Math.cos(g.ang) * 15, g.y + Math.sin(g.ang) * 15); ctx.stroke();
      if (g.search > 0) { ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 15px sans-serif'; ctx.fillText('!', g.x - 4, g.y - 15); }
      if (g.stun > 0) { ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 11px sans-serif'; ctx.fillText('⚡', g.x - 6, g.y - 15); }
    });
    S.dogs.forEach(function (g) {
      ctx.fillStyle = g.stun > 0 ? '#64748b' : '#fb923c';
      ctx.beginPath(); ctx.arc(g.x, g.y, 8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fed7aa'; ctx.beginPath(); ctx.moveTo(g.x, g.y);
      ctx.lineTo(g.x + Math.cos(g.ang) * 12, g.y + Math.sin(g.ang) * 12); ctx.stroke();
    });
    S.cams.forEach(function (c) {
      ctx.fillStyle = c.off > 0 ? '#475569' : '#fbbf24';
      ctx.fillRect(c.x - 7, c.y - 7, 14, 14);
      ctx.strokeStyle = '#fef3c7'; ctx.beginPath(); ctx.moveTo(c.x, c.y);
      ctx.lineTo(c.x + Math.cos(c.ang) * 14, c.y + Math.sin(c.ang) * 14); ctx.stroke();
    });
    // 撤离点
    var ready = S.cores.every(function (c) { return c.got; });
    ctx.strokeStyle = ready ? '#4ade80' : '#475569'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(S.exit.x, S.exit.y, 21, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = ready ? 'rgba(74,222,128,.2)' : 'rgba(100,116,139,.16)';
    ctx.beginPath(); ctx.arc(S.exit.x, S.exit.y, 19, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = ready ? '#bbf7d0' : '#64748b'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('撤离', S.exit.x, S.exit.y + 4); ctx.textAlign = 'left';
    // 玩家
    var p = S.p;
    ctx.save();
    if (p.inv > 0 && Math.floor(p.inv * 10) % 2 === 0) ctx.globalAlpha = .45;
    ctx.fillStyle = p.disg > 0 ? '#a78bfa' : (p.sprint ? '#facc15' : '#e2e8f0');
    ctx.beginPath(); ctx.arc(p.x, p.y, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(p.x + Math.cos(p.ang) * 4, p.y + Math.sin(p.ang) * 4, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    if (p.sprint) { ctx.strokeStyle = 'rgba(250,204,21,.35)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(p.x, p.y, noiseRad(), 0, Math.PI * 2); ctx.stroke(); }
    if (p.disg > 0) { ctx.strokeStyle = 'rgba(167,139,250,.8)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(p.x, p.y, 15, 0, Math.PI * 2); ctx.stroke(); }
    // 波纹与飘字
    rings.forEach(function (r) { ctx.strokeStyle = r.c; ctx.globalAlpha = Math.max(0, r.life * 1.8); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1; });
    floats.forEach(function (f) { ctx.fillStyle = f.c; ctx.globalAlpha = Math.min(1, f.life * 1.5);
      ctx.font = 'bold 13px sans-serif'; ctx.fillText(f.t, f.x - 30, f.y); ctx.globalAlpha = 1; });
    // 顶部警戒条
    ctx.fillStyle = 'rgba(6,16,28,.8)'; ctx.fillRect(0, 0, W, 24);
    var pct = Math.round(S.alert);
    ctx.fillStyle = pct >= 50 ? '#f87171' : '#38bdf8';
    ctx.fillRect(150, 8, 240 * pct / 100, 8);
    ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.strokeRect(150, 8, 240, 8);
    ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 11px sans-serif';
    ctx.fillText('警戒 ' + pct + '%' + (S.alarmT > 0 ? ' · 🚨全域警报' : ''), 400, 17);
    ctx.fillText('剩余 ' + Math.max(0, Math.ceil(S.limit - S.time)) + 's', 30, 17);
    ctx.fillText('生命 ' + '♥'.repeat(Math.max(0, S.lives)) + ' · ' + FLOOR_NAMES[S.floor - 1], 640, 17);
  }

  function showOverlay(title, text, btn, fn) {
    $('ovTitle').textContent = title; $('ovText').innerHTML = text;
    $('ovStat').textContent = '累计星级 ★' + S.stars + '/' + (FLOORS * 3) +
      ' · 成就 ' + Object.keys(S.ach).length + '/' + ACHV.length +
      ' · 历史最佳 ' + (YG.best(ID) || 0);
    var b = $('ovAgain'); b.textContent = btn; b.onclick = fn;
    $('overlay').classList.remove('hidden');
  }
  function hideOverlay() { $('overlay').classList.add('hidden'); }

  function renderUI() {
    $('cash').textContent = S.intel;
    $('extra').textContent = Math.round(S.alert) + '%';
    $('gearHint').textContent = '情报点 ' + S.intel;
    $('achHint').textContent = '成就 ' + Object.keys(S.ach).length + '/' + ACHV.length;
    $('starHint').textContent = '★ ' + S.stars + '/' + (FLOORS * 3);
    $('missionHint').textContent = '核心 ' + S.floorCores + '/' + S.cores.length;
    $('hudline').textContent = '第 ' + S.floor + ' 层 · ' + FLOOR_NAMES[S.floor - 1] +
      ' · 核心 ' + S.floorCores + '/' + S.cores.length +
      ' · 警戒 ' + Math.round(S.alert) + '% · 生命 ' + S.lives +
      ' · ' + Math.max(0, Math.ceil(S.limit - S.time)) + 's' +
      (S.p.disg > 0 ? ' · 🎭伪装 ' + S.p.disg.toFixed(1) + 's' : '') +
      (inShadow(S.p.x, S.p.y) ? ' · 🌑阴影隐蔽' : '');

    $('gearBar').innerHTML = GEAR.map(function (g, i) {
      return '<button class="gbtn2" data-gear="' + g.k + '"' + (S.gear[g.k] <= 0 || S.intel < g.cost || !S.running ? ' disabled' : '') + '>' +
        '[' + (i + 1) + '] ' + g.i + ' ' + g.n + ' ×' + S.gear[g.k] +
        '<small>' + g.d + ' · ' + g.cost + ' 情报</small></button>';
    }).join('');
    $('gearBar').querySelectorAll('[data-gear]').forEach(function (b) {
      b.onclick = function () { useGear(b.getAttribute('data-gear')); };
    });

    $('missionBody').innerHTML =
      '<div class="item"><div><b>数据核心</b><small>集齐后前往右上角撤离点按 E</small></div><b>' + S.floorCores + '/' + S.cores.length + '</b></div>' +
      '<div class="item"><div><b>终端破解</b><small>靠近按 E 按住，期间不能移动</small></div><b>' + S.floorHacks + '</b></div>' +
      '<div class="item"><div><b>警报次数</b><small>零警报通关获「幽灵」加成</small></div><b>' + S.alarmCount + '</b></div>' +
      '<div class="item"><div><b>潜行状态</b><small>' + (S.p.disg > 0 ? '伪装中' : (inShadow(S.p.x, S.p.y) ? '阴影隐蔽 · 发现速度 ×0.45' : '暴露区')) + '</small></div><b>' + (S.hackTarget ? '破解中' : '待命') + '</b></div>';

    var tabs = [['up', '🔧 装备'], ['res', '📖 协议'], ['gear2', '🎒 补给'], ['ach', '🏅 成就']];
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
          '<button class="mini gold" data-up="' + u.k + '"' + (lv >= u.max || S.intel < cost ? ' disabled' : '') + '>' +
          (lv >= u.max ? '满级' : '⚡' + cost) + '</button></div>';
      }).join('');
    } else if (tab === 'res') {
      body = RESEARCH.map(function (r) {
        return '<div class="item"><div><b>' + r.n + '</b><small>' + r.d + '</small></div>' +
          '<button class="mini gold" data-res="' + r.k + '"' + (S.res[r.k] || S.intel < r.cost ? ' disabled' : '') + '>' +
          (S.res[r.k] ? '已研发' : '⚡' + r.cost) + '</button></div>';
      }).join('');
    } else if (tab === 'gear2') {
      body = GEAR.map(function (g) {
        return '<div class="item"><div><b>' + g.i + ' ' + g.n + ' ×' + S.gear[g.k] + '</b><small>' + g.d + '</small></div>' +
          '<button class="mini" data-buy="' + g.k + '"' + (S.gear[g.k] >= 5 || S.intel < g.cost ? ' disabled' : '') + '>补给 ⚡' + g.cost + '</button></div>';
      }).join('');
    } else {
      body = '<div>' + ACHV.map(function (a) {
        return '<span class="badge' + (S.ach[a.k] ? ' got' : '') + '" title="' + a.d + '">' + (S.ach[a.k] ? '🏅' : '🔒') + ' ' + a.n + '</span>';
      }).join('') + '</div>';
    }
    $('upBody').innerHTML = body;
    $('upBody').querySelectorAll('[data-up]').forEach(function (b) { b.onclick = function () { upgrade(b.getAttribute('data-up')); }; });
    $('upBody').querySelectorAll('[data-res]').forEach(function (b) { b.onclick = function () { research(b.getAttribute('data-res')); }; });
    $('upBody').querySelectorAll('[data-buy]').forEach(function (b) { b.onclick = function () { buyGear(b.getAttribute('data-buy')); }; });

    $('floorBody').innerHTML = FLOOR_NAMES.map(function (n, i) {
      var lv = i + 1;
      var st = lv < S.floor ? '✅' : (lv === S.floor ? '▶' : '🔒');
      return '<div class="item"><div><b>' + st + ' 第 ' + lv + ' 层 · ' + n + '</b><small>' +
        (lv === 10 ? 'BOSS：追踪激光 + 三节点限时破解' :
         lv <= 2 ? '视野锥 + 阴影格' : lv <= 4 ? '权限门 + 摄像头' :
         lv <= 6 ? '激光栅栏 + 巡逻犬' : '全域警报加速搜捕') + '</small></div></div>';
    }).join('');
  }

  function loop(now) {
    var dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    tick(dt); renderCanvas();
    requestAnimationFrame(loop);
  }
  document.addEventListener('keydown', function (e) {
    if (e.code === 'ArrowUp' || e.code === 'KeyW') keys.up = true;
    else if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.down = true;
    else if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = true;
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = true;
    else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') keys.shift = true;
    else if (e.code === 'KeyE' && S && S.running) { e.preventDefault(); interact(); }
    else if (e.code === 'Digit1') useGear('emp');
    else if (e.code === 'Digit2') useGear('disg');
    else if (e.code === 'Digit3') useGear('decoy');
    else if (e.code === 'Digit4') useGear('key');
  });
  document.addEventListener('keyup', function (e) {
    if (e.code === 'ArrowUp' || e.code === 'KeyW') keys.up = false;
    else if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.down = false;
    else if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
    else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') keys.shift = false;
  });
  $('newBtn').onclick = function () { sfx('click'); newGame(); };
  $('retreatBtn').onclick = function () { if (S && S.running) finishFloor(false, '主动中止潜入'); };
  $('soundBtn').onclick = function () { var on = YG.toggleSound(); $('soundBtn').textContent = on ? '🔊 音效开' : '🔇 音效关'; };
  $('pauseBtn').onclick = function () {
    if (!S || !S.running) return;
    S.paused = !S.paused;
    $('pauseBtn').textContent = S.paused ? '▶ 继续' : '⏸ 暂停';
    sfx('click');
  };
  cv = $('cv'); ctx = cv.getContext('2d');
  cv.addEventListener('click', function (e) {
    if (!S || !S.running) return;
    var rect = cv.getBoundingClientRect(), x = (e.clientX - rect.left) * W / rect.width, y = (e.clientY - rect.top) * H / rect.height;
    if (dist(x, y, S.exit.x, S.exit.y) < 36 || dist(x, y, S.p.x, S.p.y) < 120) interact();
  });
  newGame();
  requestAnimationFrame(loop);
})();
