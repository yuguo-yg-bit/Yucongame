/* 深海探秘 · 潜航科考：分层下潜 / 氧气电力耐压减压 / 声呐采集 / 装备研发 / 12 次科考与深渊之眼 */
(function () {
  'use strict';
  var ID = 'underwater-dive-3d';
  var $ = function (id) { return document.getElementById(id); };
  var W = 900, H = 460, WH = 1010, MAXD = 950, DIVES = 12, ACH_KEY = 'yuconfin_ach_' + ID;

  var DIVE_NAMES = [
    '珊瑚浅滩', '浅海礁林', '暮光斜坡', '沉船残骸', '热泉群', '午夜岩壁',
    '深渊生物带', '黑潮断层', '双沉船沟', '高压核心区', '深渊信号源', '深渊之眼'
  ];
  var ZONES = [
    { n: '珊瑚带', d0: 0, d1: 150, c1: '#0f5f70', c2: '#0a4a5c' },
    { n: '暮光带', d0: 150, d1: 400, c1: '#0a3a54', c2: '#062a42' },
    { n: '午夜带', d0: 400, d1: 700, c1: '#061e34', c2: '#031524' },
    { n: '深渊带', d0: 700, d1: 950, c1: '#020d1a', c2: '#010509' }
  ];
  var SPECIMENS = [
    { k: 'coral', n: '珊瑚标本', i: '🪸', d0: 40, d1: 150, val: 30 },
    { k: 'shell', n: '珍珠贝', i: '🐚', d0: 60, d1: 150, val: 44 },
    { k: 'kelp', n: '发光海藻', i: '🌿', d0: 80, d1: 150, val: 36 },
    { k: 'wreck', n: '沉船档案箱', i: '🗃️', d0: 170, d1: 420, val: 78 },
    { k: 'fish', n: '暮光鱼群', i: '🐟', d0: 180, d1: 400, val: 58 },
    { k: 'sulfur', n: '热泉硫矿', i: '🪨', d0: 400, d1: 700, val: 100 },
    { k: 'crystal', n: '深海晶体', i: '💎', d0: 430, d1: 700, val: 128 },
    { k: 'ink', n: '乌贼墨晶', i: '🖋️', d0: 580, d1: 700, val: 136 },
    { k: 'core', n: '深渊核', i: '🔮', d0: 860, d1: 930, val: 200 }
  ];
  var UPGRADES = [
    { k: 'tank', n: '高压氧气瓶', d: '每级氧气上限 +35%', max: 3, cost: [70, 135, 220] },
    { k: 'bat', n: '固态电池', d: '每级电力上限 +25%', max: 3, cost: [65, 125, 205] },
    { k: 'hull', n: '钛合金耐压壳', d: '每级耐压深度 +160m', max: 3, cost: [85, 160, 260] },
    { k: 'cargo', n: '标本货舱', d: '每级货舱 +3 格', max: 3, cost: [60, 115, 190] },
    { k: 'thr', n: '矢量推进器', d: '每级推进速度 +14%、推力 +10%', max: 3, cost: [75, 145, 235] },
    { k: 'arm', n: '机械臂', d: '每级采集速度 +45%、采集范围 +12px', max: 3, cost: [55, 105, 175] }
  ];
  var RESEARCH = [
    { k: 'sonar', n: '声呐成像', d: '声呐范围 +180px、冷却 −1.0s，标记更持久', cost: 110 },
    { k: 'alloy', n: '抗压合金', d: '耐压深度额外 +120m，超压伤害 −35%', cost: 130 },
    { k: 'repel', n: '生物驱避剂', d: '水母与巨乌贼接触伤害 −60%', cost: 120 },
    { k: 'valve', n: '自动减压阀', d: '30~60m 排压速度 +60%，减压累积 −25%', cost: 140 }
  ];
  var ACHV = [
    { k: 'first', n: '初入浅海', d: '完成第 1 次下潜' },
    { k: 'wreck', n: '沉船猎手', d: '单次下潜打捞 2 只沉船档案箱' },
    { k: 'nodecomp', n: '零减压症', d: '减压值全程低于 40 并安全上浮' },
    { k: 'depth400', n: '耐压突破', d: '抵达 400m 以下' },
    { k: 'depth700', n: '午夜行者', d: '抵达 700m 以下' },
    { k: 'full', n: '满载标本', d: '货舱装满并安全上浮' },
    { k: 'rich', n: '经费充裕', d: '持有科研经费 ≥ ₡700' },
    { k: 'dive5', n: '独立科考', d: '抵达第 5 次下潜' },
    { k: 'dive9', n: '深渊常客', d: '抵达第 9 次下潜' },
    { k: 'boss', n: '深渊三核', d: '取回三枚深渊核并安全上浮' }
  ];

  var S = null, raf = 0, last = 0, toastT = 0, uiT = 0, tab = 'up';
  var keys = {}, floats = [], sons = [], snow = [];
  var cv, ctx;

  function sfx(k) {
    try {
      if (k === 'good') YG.good();
      else if (k === 'bad') YG.bad();
      else if (k === 'bell') {
        YG.tone(523, .16, 'triangle', .07);
        setTimeout(function () { YG.tone(784, .28, 'triangle', .06); }, 110);
      } else if (k === 'sonar') {
        YG.tone(880, .16, 'sine', .05);
        setTimeout(function () { YG.tone(1320, .26, 'sine', .035); }, 110);
      } else if (k === 'pick') {
        YG.tone(620, .07, 'triangle', .05);
        setTimeout(function () { YG.tone(930, .12, 'triangle', .045); }, 70);
      } else if (k === 'alarm') { YG.tone(220, .2, 'sawtooth', .06); }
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
  function floatTxt(x, y, t, c) { floats.push({ x: x, y: y, t: t, c: c || '#99f6e4', life: 1.3 }); }
  function rng(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function dist(ax, ay, bx, by) { return Math.hypot(ax - bx, ay - by); }
  function depthOf(y) { return Math.max(0, Math.round((y - 12) * 1)); }
  function zoneAt(d) { return ZONES.filter(function (z) { return d >= z.d0 && d < z.d1; })[0] || ZONES[3]; }
  function maxO2() { return 100 * (1 + S.up.tank * .35); }
  function maxPow() { return 100 * (1 + S.up.bat * .25); }
  function hullLimit() { return 180 + S.up.hull * 160 + (S.res.alloy ? 120 : 0); }
  function cargoCap() { return 6 + S.up.cargo * 3; }
  function cargoN() { return S.cargo.length; }
  function maxSpd() { return 172 * (1 + S.up.thr * .14); }
  function collectRange() { return 30 + S.up.arm * 12; }
  function collectTime() { return Math.max(.28, .7 - S.up.arm * .12); }

  function newGame() {
    var savedAch = {};
    try { savedAch = JSON.parse(localStorage.getItem(ACH_KEY) || '{}') || {}; } catch (e) { savedAch = {}; }
    S = {
      dive: 1, score: 0, cash: 160, stars: 0, ach: savedAch, bestDepth: 0,
      up: { tank: 0, bat: 0, hull: 0, cargo: 0, thr: 0, arm: 0 },
      res: {}, totalWreck: 0, totalSpec: 0, cargo: [], logs: [],
      running: false, phase: 'intro'
    };
    snow = [];
    for (var i = 0; i < 90; i++) {
      snow.push({ x: Math.random() * W, y: Math.random() * WH, s: Math.random() * 2.2 + 1, sp: 4 + Math.random() * 10 });
    }
    $('score').textContent = '0';
    $('best').textContent = YG.best(ID) || '--';
    buildDive(1);
    showOverlay('🌊 深海探秘 · 潜航科考',
      '驾深潜器分层下潜：WASD 推进，E 采集，Space 声呐，L 开关照明。注意氧气、电力、耐压与减压，采够标本后回到水面母船卸货结算。<br><br>' +
      '成就 ' + Object.keys(S.ach).length + '/' + ACHV.length + ' · 历史最佳 ' + (YG.best(ID) || 0),
      '开始第 1 次下潜', function () { S.running = true; S.phase = 'play'; hideOverlay(); log('开始 <b>第 1 次下潜 · ' + DIVE_NAMES[0] + '</b>'); });
  }

  function buildDive(dive) {
    var r = rng(dive * 4409 + 577);
    var isBoss = dive === DIVES;
    S.dive = dive;
    S.maxTarget = isBoss ? 900 : Math.min(920, 80 + dive * 72);
    S.need = isBoss ? 3 : Math.min(6, 2 + Math.floor(dive / 2));
    S.sub = { x: 450, y: 76, vx: 0, vy: 0, o2: 0, pow: 0, hull: 100, decomp: 0, lamp: true,
      inv: 0, sonarCd: 0, collectT: 0, collectTgt: null, hitCd: 0, spent: 0 };
    S.maxO2 = maxO2(); S.maxPow = maxPow();
    S.sub.o2 = S.maxO2; S.sub.pow = S.maxPow;
    S.time = 0; S.limit = isBoss ? 90 : 999;
    S.samples = []; S.jellies = []; S.vents = []; S.flows = []; S.squids = []; S.tentacles = [];
    S.sonarT = 0; S.sonarR = 0; S.dmg = 0; S.wreckN = 0; S.forced = false; S.maxDepth = 0;
    S.returned = false; S.boatX = 450;

    // 标本
    if (isBoss) {
      for (var c = 0; c < 3; c++) {
        S.samples.push({ x: 200 + c * 250, y: 880 + r() * 45, k: 'core', n: '深渊核', i: '🔮', val: 200, got: false, scanned: false, boss: true });
      }
    } else {
      var pool = SPECIMENS.filter(function (sp) { return sp.d1 <= S.maxTarget + 60 && sp.k !== 'core'; });
      if (!pool.length) pool = [SPECIMENS[0]];
      var n = 7 + Math.floor(dive / 2);
      for (var i = 0; i < n; i++) {
        var sp = pool[Math.floor(r() * pool.length)];
        var dpt = sp.d0 + r() * (sp.d1 - sp.d0);
        if (dpt > S.maxTarget + 40) dpt = S.maxTarget + 40;
        S.samples.push({ x: 70 + r() * 760, y: 12 + dpt, k: sp.k, n: sp.n, i: sp.i, val: sp.val, got: false, scanned: false });
      }
      // 保底：确保至少 need 件在目标深度附近
      while (S.samples.filter(function (s) { return s.y - 12 <= S.maxTarget; }).length < S.need) {
        var sp2 = pool[Math.floor(r() * pool.length)];
        S.samples.push({ x: 80 + r() * 740, y: 12 + (40 + r() * Math.max(60, S.maxTarget - 40)), k: sp2.k, n: sp2.n, i: sp2.i, val: sp2.val, got: false, scanned: false });
      }
    }
    // 水母
    if (dive >= 2) {
      var jn = Math.min(7, 2 + Math.floor(dive / 2));
      for (var j = 0; j < jn; j++) {
        var jd = 110 + r() * Math.min(500, S.maxTarget);
        S.jellies.push({ x: 70 + r() * 760, y: 12 + jd, vx: (r() - .5) * 34, vy: -4 - r() * 8, phase: r() * 6 });
      }
    }
    // 热泉
    if (dive >= 4) {
      for (var v = 0; v < Math.min(4, 1 + Math.floor((dive - 3) / 2)); v++) {
        S.vents.push({ x: 140 + r() * 620, y: 12 + (420 + r() * 240), r: 38 });
      }
    }
    // 暗流
    if (dive >= 6) {
      for (var f = 0; f < Math.min(3, dive - 5); f++) {
        S.flows.push({ x: 60 + r() * 560, y: 12 + (500 + r() * 300), w: 220, h: 92, f: (f % 2 ? 1 : -1) * 175 });
      }
    }
    // 巨乌贼
    if (dive >= 6) {
      for (var q = 0; q < Math.min(3, 1 + Math.floor((dive - 6) / 2)); q++) {
        S.squids.push({ x: 120 + r() * 660, y: 12 + (620 + r() * 160), vx: 0, vy: 0, stun: 0 });
      }
    }
    // BOSS 触手
    if (isBoss) {
      for (var t = 0; t < 3; t++) {
        S.tentacles.push({ x: 150 + t * 290, baseY: 12 + MAXD, phase: t * 2.1, len: 150 });
      }
    }
    if (dive === 1) {
      S.samples[0] = { x: 450, y: 132, k: 'coral', n: '珊瑚标本', i: '🪸', val: 30, got: false, scanned: true };
    }
    $('lv').textContent = dive + '/' + DIVES;
  }

  function sonar() {
    if (!S || !S.running) return;
    var sub = S.sub;
    var cd = S.res.sonar ? 1.5 : 2.6;
    if (sub.sonarCd > 0 || sub.pow < 6) { toast('声呐冷却中或电力不足'); sfx('bad'); return; }
    sub.sonarCd = cd; sub.pow -= 6; S.sonarT = 1; S.sonarR = (S.res.sonar ? 880 : 700);
    var n = 0;
    S.samples.forEach(function (sp) {
      if (!sp.got && dist(sub.x, sub.y, sp.x, sp.y) < S.sonarR) { if (!sp.scanned) n++; sp.scanned = true; sp.scanT = S.res.sonar ? 16 : 9; }
    });
    toast('📡 声呐脉冲：标记 ' + n + ' 处标本与危险'); floatTxt(sub.x, sub.y - 22, '声呐', '#5eead4');
    sfx('sonar');
  }
  function tryCollect() {
    if (!S || !S.running) return;
    var sub = S.sub;
    if (sub.collectTgt) return;
    if (cargoN() >= cargoCap()) { toast('货舱已满，回母船卸货'); sfx('bad'); return; }
    var best = null, bd = collectRange();
    S.samples.forEach(function (sp) {
      if (sp.got) return;
      var d = dist(sub.x, sub.y, sp.x, sp.y);
      if (d < bd) { bd = d; best = sp; }
    });
    if (!best) { toast('附近没有可采集标本'); return; }
    sub.collectTgt = best; sub.collectT = 0;
    toast('🦾 正在采集 ' + best.n + '…保持位置');
  }
  function finishCollect() {
    var sub = S.sub, sp = sub.collectTgt;
    sub.collectTgt = null; sub.collectT = 0;
    if (!sp || sp.got) return;
    sp.got = true; S.cargo.push(sp); S.totalSpec++;
    if (sp.k === 'wreck') { S.wreckN++; if (S.wreckN >= 2) ach('wreck'); }
    S.sub.collectTgt = null;
    floatTxt(sp.x, sp.y - 16, sp.n + ' +' + sp.val, '#99f6e4');
    addScore(18 + Math.round(sp.val * .4));
    toast('✅ 采集 ' + sp.i + ' ' + sp.n + '（货舱 ' + cargoN() + '/' + cargoCap() + '）');
    sfx('pick');
    renderUI();
  }
  function toggleLamp() {
    if (!S || !S.running) return;
    S.sub.lamp = !S.sub.lamp;
    $('lampBtn').textContent = S.sub.lamp ? '💡 照明：开' : '🌑 照明：关';
    sfx('click'); renderUI();
  }
  function hurtSub(n, label, pushX, pushY) {
    var sub = S.sub;
    if (sub.inv > 0) return;
    sub.hull -= n; S.dmg += n; sub.inv = .8;
    sub.vx += pushX || 0; sub.vy += pushY || 0;
    if (label) { toast('💥 ' + label); floatTxt(sub.x, sub.y - 20, '-' + Math.round(n) + ' 船体', '#fca5a5'); }
    sfx('alarm');
    if (sub.hull <= 0) { sub.hull = 0; finishDive(false, '船体破裂，紧急救援'); }
  }

  function finishDive(win, reason) {
    if (!S.running) return;
    S.running = false; S.phase = 'end';
    var stars = 0, bonus = 0, value = 0;
    if (win) {
      var gotN = S.cargo.length;
      var goalOK = S.dive === DIVES ? (S.cargo.filter(function (c) { return c.k === 'core'; }).length >= 3) : gotN >= S.need;
      var safe = S.sub.hull >= 60 && S.sub.decomp < 40;
      stars = 1 + (goalOK ? 1 : 0) + (safe ? 1 : 0);
      if (S.forced) stars = gotN > 0 ? 1 : 0;
      S.cargo.forEach(function (c) { value += c.val; });
      var depthBonus = Math.round(Math.max(0, S.maxDepth - 200) * .55);
      var cashGain = value + depthBonus;
      S.cash += cashGain;
      bonus = 100 + stars * 55 + Math.round(value * .8) + Math.round(S.maxDepth * .3);
      addScore(bonus);
      S.stars += stars;
      if (S.dive === 1) ach('first');
      if (S.sub.decomp < 40) ach('nodecomp');
      if (S.maxDepth >= 400) ach('depth400');
      if (S.maxDepth >= 700) ach('depth700');
      if (cargoN() >= cargoCap()) ach('full');
      if (S.cash >= 700) ach('rich');
      if (S.dive >= 5) ach('dive5');
      if (S.dive >= 9) ach('dive9');
      if (S.dive === DIVES) { ach('boss'); S.phase = 'win'; }
      log('✅ <b>第 ' + S.dive + ' 次下潜完成</b> · ' + stars + '★ · 最大深度 ' + S.maxDepth + 'm · 经费 +₡' + cashGain);
      sfx('bell');
    } else {
      var lost = Math.floor(S.cargo.length * .5);
      S.cargo = S.cargo.slice(0, S.cargo.length - lost);
      S.cash = Math.max(0, Math.round(S.cash * .85));
      log('❌ <b>第 ' + S.dive + ' 次下潜中止</b> · ' + (reason || '紧急救援'));
      sfx('bad');
    }
    var title = win ? (S.dive === DIVES ? '🏆 深渊之眼揭晓' : '✅ 第 ' + S.dive + ' 次下潜完成') : '⚠️ 紧急救援上浮';
    var text = win
      ? '最大深度 ' + S.maxDepth + 'm · 标本 ' + S.cargo.length + ' 件 · 标本估值 ₡' + value +
        '<br>获得 ' + stars + '★ · 奖励 ' + bonus + ' 分 · 科研经费 ₡' + S.cash +
        (S.dive === DIVES ? '<br><br>三枚深渊核带回，古老信号终于解码——深渊之眼在你身后缓缓闭合。' : '<br>可在下方升级装备、研发科技，再开始下一次下潜。')
      : (reason || '紧急救援') + '<br>最大深度 ' + S.maxDepth + 'm · 剩余标本 ' + S.cargo.length + ' 件 · 损失 50% 货舱与 15% 经费' +
        '<br>装备与成就全部保留，可重试本次下潜。';
    var btn = win ? (S.dive === DIVES ? '重开科考' : '第 ' + (S.dive + 1) + ' 次下潜') : '重试第 ' + S.dive + ' 次下潜';
    showOverlay(title, text, btn, function () {
      if (win) S.cargo = [];
      if (win && S.dive < DIVES) buildDive(S.dive + 1);
      else if (win && S.dive === DIVES) { newGame(); return; }
      else buildDive(S.dive);
      S.running = true; S.phase = 'play'; hideOverlay();
      log('开始 <b>第 ' + S.dive + ' 次下潜 · ' + DIVE_NAMES[S.dive - 1] + '</b>');
    });
    renderUI();
  }

  function tick(dt) {
    if (!S || !S.running) return;
    var sub = S.sub;
    S.time += dt;
    sub.inv = Math.max(0, sub.inv - dt);
    sub.sonarCd = Math.max(0, sub.sonarCd - dt);
    sub.hitCd = Math.max(0, sub.hitCd - dt);
    S.sonarT = Math.max(0, S.sonarT - dt * 1.1);
    S.samples.forEach(function (sp) { if (sp.scanT) sp.scanT = Math.max(0, sp.scanT - dt); });
    if (S.dive === DIVES && S.time >= S.limit) { finishDive(false, '90 秒科考时限已到，深渊高压迫使返航'); return; }

    var d = depthOf(sub.y);
    S.maxDepth = Math.max(S.maxDepth, Math.min(MAXD, d));
    if (S.maxDepth > S.bestDepth) S.bestDepth = S.maxDepth;

    // 输入与推进
    var ax = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    var ay = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
    var thrust = 330 * (1 + S.up.thr * .1);
    if (sub.pow > 0) {
      if (ax || ay) {
        var len = Math.hypot(ax, ay); ax /= len; ay /= len;
        sub.vx += ax * thrust * dt; sub.vy += ay * thrust * dt;
        sub.pow = Math.max(0, sub.pow - 2.2 * dt);
      }
    } else {
      // 断电后被动浮力缓慢上浮
      sub.vy -= 70 * dt;
      if (Math.random() < dt * .8) toast('⚡ 电力耗尽，只能靠残余浮力缓慢上浮');
    }
    if (sub.lamp && sub.pow > 0) sub.pow = Math.max(0, sub.pow - 1.0 * dt);
    var damp = Math.pow(.42, dt);
    sub.vx *= damp; sub.vy *= damp;
    var spd = Math.hypot(sub.vx, sub.vy), ms = sub.pow > 0 ? maxSpd() : 46;
    if (spd > ms) { sub.vx *= ms / spd; sub.vy *= ms / spd; }
    sub.x += sub.vx * dt; sub.y += sub.vy * dt;
    if (sub.x < 34) { sub.x = 34; sub.vx *= -.4; }
    if (sub.x > W - 34) { sub.x = W - 34; sub.vx *= -.4; }
    if (sub.y < 34) { sub.y = 34; if (sub.vy < 0) sub.vy *= -.3; }
    if (sub.y > 12 + MAXD - 20) { sub.y = 12 + MAXD - 20; sub.vy *= -.3; }

    // 氧气
    var o2Rate = .75 * (1 + (sub.y - 12) / 450) * (100 / S.maxO2);
    S.maxO2 = maxO2();
    sub.o2 -= o2Rate * dt;
    if (sub.o2 <= 0) { sub.o2 = 0; finishDive(false, '氧气耗尽，紧急上浮救援'); return; }
    S.maxPow = maxPow();
    if (sub.pow > S.maxPow) sub.pow = S.maxPow;

    // 耐压
    var limit = hullLimit();
    if (d > limit) {
      var dmg = (2 + (d - limit) / 60) * (S.res.alloy ? .65 : 1) * dt;
      sub.hull -= dmg; S.dmg += dmg;
      if (Math.random() < dt * 1.5) floatTxt(sub.x, sub.y - 18, '超压进水!', '#fca5a5');
      if (sub.hull <= 0) { sub.hull = 0; finishDive(false, '超过耐压极限，船体破裂'); return; }
    }
    // 减压
    if (sub.vy < -85) {
      sub.decomp += (-sub.vy - 85) * .055 * (S.res.valve ? .75 : 1) * dt;
      sub.decomp = Math.min(130, sub.decomp);
    }
    if (d >= 20 && d <= 70 && Math.abs(sub.vy) < 30) {
      sub.decomp = Math.max(0, sub.decomp - 22 * (S.res.valve ? 1.6 : 1) * dt);
    }
    if (sub.decomp >= 100) {
      sub.hull -= 4 * dt; S.dmg += 4 * dt;
      if (Math.random() < dt * 1.2) toast('⚠️ 减压病发作！在 30~60m 停留排压');
      if (sub.hull <= 0) { sub.hull = 0; finishDive(false, '减压病导致船体失压'); return; }
    }

    // 采集进度
    if (sub.collectTgt) {
      var tg = sub.collectTgt;
      if (tg.got || dist(sub.x, sub.y, tg.x, tg.y) > collectRange() + 18) { sub.collectTgt = null; sub.collectT = 0; }
      else {
        sub.collectT += dt;
        sub.vx *= .2; sub.vy *= .2;
        if (sub.collectT >= collectTime()) finishCollect();
      }
    }
    // 水母
    S.jellies.forEach(function (j) {
      j.phase += dt * 2.2;
      j.x += (j.vx + Math.sin(j.phase) * 8) * dt;
      j.y += j.vy * dt;
      if (j.x < 50 || j.x > W - 50) j.vx *= -1;
      if (j.y < 12 + 100) j.vy = Math.abs(j.vy);
      if (j.y > 12 + 620) j.vy = -Math.abs(j.vy);
      if (sub.hitCd <= 0 && dist(sub.x, sub.y, j.x, j.y) < 26) {
        sub.hitCd = 1.2;
        var eDmg = S.res.repel ? 4.8 : 12;
        sub.pow = Math.max(0, sub.pow - eDmg);
        if (!S.res.repel || sub.inv <= 0) hurtSub(S.res.repel ? 1 : 3, '被水母电击，电力骤降');
        var a = Math.atan2(sub.y - j.y, sub.x - j.x);
        sub.vx += Math.cos(a) * 120; sub.vy += Math.sin(a) * 120;
      }
    });
    // 热泉
    S.vents.forEach(function (v) {
      if (dist(sub.x, sub.y, v.x, v.y) < v.r) {
        sub.hull -= 6 * dt; S.dmg += 6 * dt;
        if (Math.random() < dt * 1.4) toast('♨️ 热泉高温灼烧船壳！');
        if (sub.hull <= 0) { sub.hull = 0; finishDive(false, '热泉高温烧穿船壳'); return; }
      }
    });
    // 暗流
    S.flows.forEach(function (f) {
      if (sub.x > f.x && sub.x < f.x + f.w && sub.y > f.y && sub.y < f.y + f.h) {
        sub.vx += f.f * dt;
            if (Math.random() < dt * 1.0) toast('🌀 暗流推离航线');
      }
    });
    // 巨乌贼
    S.squids.forEach(function (sq) {
      if (sq.stun > 0) { sq.stun -= dt; return; }
      var dd = dist(sub.x, sub.y, sq.x, sq.y);
      if (dd < 320) {
        var a = Math.atan2(sub.y - sq.y, sub.x - sq.x);
        sq.vx += Math.cos(a) * 90 * dt; sq.vy += Math.sin(a) * 90 * dt;
        var s = Math.hypot(sq.vx, sq.vy), msq = 92;
        if (s > msq) { sq.vx *= msq / s; sq.vy *= msq / s; }
        sq.x += sq.vx * dt; sq.y += sq.vy * dt;
        if (dd < 34 && sub.hitCd <= 0) {
          sub.hitCd = 1.5; sq.stun = 1.4;
          hurtSub(S.res.repel ? 6 : 14, '被巨乌贼触手撞击', Math.cos(a) * 140, Math.sin(a) * 140);
          if (!S.running) return;
        }
      }
    });
    // BOSS 触手
    S.tentacles.forEach(function (t) {
      t.phase += dt * 1.1;
      var ext = (Math.sin(t.phase) * .5 + .5) * t.len + 40;
      t.tipY = t.baseY - ext;
      if (sub.inv <= 0 && Math.abs(sub.x - t.x) < 20 && sub.y > t.tipY && sub.y < t.baseY) {
        hurtSub(S.res.repel ? 5 : 12, '被深渊触手抽中', 0, -120);
      }
    });
    // 水面母船卸货
    if (sub.y <= 44 && Math.abs(sub.x - S.boatX) < 84) {
      if (S.dive === DIVES && S.cargo.filter(function (c) { return c.k === 'core'; }).length < 3) {
        if (Math.random() < dt * 2) toast('还需采集 3 枚深渊核才能结算');
      } else if (S.cargo.length === 0) {
        if (Math.random() < dt * 2) toast('货舱还是空的，先下潜采集标本');
      } else { finishDive(true); return; }
    }

    floats.forEach(function (f) { f.life -= dt; f.y -= 24 * dt; });
    floats = floats.filter(function (f) { return f.life > 0; });
    uiT += dt;
    if (uiT > .12) { uiT = 0; renderUI(); }
  }

  function renderCanvas() {
    ctx.clearRect(0, 0, W, H);
    var sub = S.sub;
    var camY = Math.max(0, Math.min(WH - H, sub.y - 230));
    // 按视口深度绘制分层海水
    var topD = camY, botD = camY + H;
    for (var zi = 0; zi < ZONES.length; zi++) {
      var z = ZONES[zi];
      var y0 = Math.max(topD, z.d0) - camY, y1 = Math.min(botD, z.d1) - camY;
      if (y1 <= y0) continue;
      var g = ctx.createLinearGradient(0, y0, 0, y1);
      g.addColorStop(0, z.c1); g.addColorStop(1, z.c2);
      ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0);
      // 分界线
      if (z.d0 > 0 && z.d0 > topD && z.d0 < botD) {
        ctx.strokeStyle = 'rgba(153,246,228,.18)'; ctx.beginPath();
        ctx.moveTo(0, z.d0 - camY); ctx.lineTo(W, z.d0 - camY); ctx.stroke();
        ctx.fillStyle = 'rgba(153,246,228,.5)'; ctx.font = '10px sans-serif';
        ctx.fillText(z.n + ' ' + z.d0 + 'm', 8, z.d0 - camY - 4);
      }
    }
    // 水面与光柱
    if (camY < 80) {
      ctx.fillStyle = 'rgba(186,230,253,.12)'; ctx.fillRect(0, 0, W, 26);
      ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('⛵ 沧溟号母船 · 上浮至此卸货结算', S.boatX, 18);
      ctx.fillStyle = '#0e7490'; ctx.fillRect(S.boatX - 46, 14, 92, 12);
      ctx.fillStyle = '#f0fdfa'; ctx.fillRect(S.boatX - 14, 2, 28, 14);
      ctx.textAlign = 'left';
      for (var l = 0; l < 4; l++) {
        var lx = 120 + l * 210, lw = 34;
        var lg = ctx.createLinearGradient(0, 20, 0, 260);
        lg.addColorStop(0, 'rgba(186,230,253,.16)'); lg.addColorStop(1, 'rgba(186,230,253,0)');
        ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(lx, 20); ctx.lineTo(lx + lw, 20);
        ctx.lineTo(lx + lw + 60, 300); ctx.lineTo(lx - 30, 300); ctx.closePath(); ctx.fill();
      }
    }
    // 浮游微粒
    snow.forEach(function (p) {
      var sy = (p.y - camY) % WH; if (sy < 0) sy += WH;
      ctx.fillStyle = 'rgba(186,230,253,.28)';
      ctx.fillRect(p.x, sy, p.s, p.s);
    });
    // 海床
    var floorY = 12 + MAXD - camY;
    if (floorY < H + 40) {
      ctx.fillStyle = '#020610';
      ctx.beginPath(); ctx.moveTo(0, H);
      for (var fx = 0; fx <= W; fx += 45) ctx.lineTo(fx, floorY + Math.sin(fx * .05) * 12);
      ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    }
    // 暗流
    S.flows.forEach(function (f) {
      var sy = f.y - camY;
      if (sy + f.h < 0 || sy > H) return;
      ctx.fillStyle = 'rgba(56,189,248,.09)'; ctx.fillRect(f.x, sy, f.w, f.h);
      ctx.strokeStyle = 'rgba(125,211,252,.4)'; ctx.lineWidth = 1.5;
      for (var k = 0; k < 4; k++) {
        var yy = sy + 16 + k * 20;
        var dirX = f.f > 0 ? 1 : -1;
        ctx.beginPath(); ctx.moveTo(f.x + (dirX > 0 ? 8 : f.w - 8), yy);
        ctx.lineTo(f.x + (dirX > 0 ? f.w - 12 : 12), yy); ctx.stroke();
      }
      ctx.fillStyle = '#7dd3fc'; ctx.font = '10px sans-serif'; ctx.fillText('🌀 暗流', f.x + 8, sy + 12);
    });
    // 热泉
    S.vents.forEach(function (v) {
      var sy = v.y - camY;
      if (sy < -60 || sy > H + 60) return;
      var g = ctx.createRadialGradient(v.x, sy, 4, v.x, sy, v.r);
      g.addColorStop(0, 'rgba(251,146,60,.65)'); g.addColorStop(.6, 'rgba(239,68,68,.25)'); g.addColorStop(1, 'rgba(239,68,68,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(v.x, sy, v.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fdba74'; ctx.beginPath();
      ctx.moveTo(v.x - 14, sy + 26); ctx.lineTo(v.x, sy - 6); ctx.lineTo(v.x + 14, sy + 26); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(254,215,170,.6)';
      for (var b = 0; b < 5; b++) {
        var by = sy - 10 - ((S.time * 60 + b * 23) % 70);
        ctx.beginPath(); ctx.arc(v.x + Math.sin(S.time * 3 + b) * 8, by, 3, 0, Math.PI * 2); ctx.fill();
      }
    });
    // 标本
    S.samples.forEach(function (sp) {
      if (sp.got) return;
      var sy = sp.y - camY;
      if (sy < -30 || sy > H + 30) return;
      var visible = sp.scanned || dist(sub.x, sub.y, sp.x, sp.y) < (sub.lamp ? 220 : 100);
      if (!visible && !sp.scanned) { ctx.globalAlpha = .22; }
      ctx.save(); ctx.translate(sp.x, sy);
      ctx.rotate(Math.sin(performance.now() / 900 + sp.x) * .12);
      ctx.font = sp.boss ? '22px sans-serif' : '18px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(sp.i, 0, 6);
      ctx.restore(); ctx.textAlign = 'left'; ctx.globalAlpha = 1;
      if (visible) {
        ctx.strokeStyle = sp.boss ? 'rgba(250,204,21,.85)' : 'rgba(94,234,212,.8)'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(sp.x, sy, 16, 0, Math.PI * 2); ctx.stroke();
      }
      if (sp.scanned && sp.scanT > 0) {
        ctx.fillStyle = '#99f6e4'; ctx.font = '10px sans-serif';
        ctx.fillText(sp.n + ' · ' + Math.round(sp.y - 12) + 'm', sp.x - 26, sy - 20);
      }
    });
    // 水母
    S.jellies.forEach(function (j) {
      var sy = j.y - camY;
      if (sy < -30 || sy > H + 30) return;
      ctx.fillStyle = 'rgba(216,180,254,.45)';
      ctx.beginPath(); ctx.arc(j.x, sy, 13, Math.PI, 0); ctx.lineTo(j.x + 10, sy + 4); ctx.lineTo(j.x - 10, sy + 4); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(233,213,255,.5)'; ctx.lineWidth = 1.5;
      for (var t = -1; t <= 1; t++) {
        ctx.beginPath(); ctx.moveTo(j.x + t * 6, sy + 4);
        ctx.lineTo(j.x + t * 6 + Math.sin(j.phase + t) * 5, sy + 20); ctx.stroke();
      }
    });
    // 巨乌贼
    S.squids.forEach(function (sq) {
      var sy = sq.y - camY;
      if (sy < -50 || sy > H + 50) return;
      ctx.fillStyle = 'rgba(30,10,50,.85)';
      ctx.beginPath(); ctx.ellipse(sq.x, sy, 15, 22, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(88,28,135,.9)'; ctx.lineWidth = 3;
      for (var t2 = -2; t2 <= 2; t2++) {
        ctx.beginPath(); ctx.moveTo(sq.x + t2 * 6, sy + 12);
        ctx.lineTo(sq.x + t2 * 8 + Math.sin(S.time * 3 + t2) * 6, sy + 40); ctx.stroke();
      }
      ctx.fillStyle = '#e9d5ff'; ctx.beginPath(); ctx.arc(sq.x - 5, sy - 6, 2.5, 0, Math.PI * 2); ctx.arc(sq.x + 5, sy - 6, 2.5, 0, Math.PI * 2); ctx.fill();
    });
    // BOSS 触手
    S.tentacles.forEach(function (t) {
      if (!t.tipY) return;
      var x = t.x, y0 = t.baseY - camY, y1 = t.tipY - camY;
      if (y1 > H + 20 || y0 < -20) return;
      ctx.strokeStyle = '#7e22ce'; ctx.lineWidth = 14; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x, y0);
      ctx.quadraticCurveTo(x + Math.sin(t.phase * 2) * 30, (y0 + y1) / 2, x, y1); ctx.stroke();
      ctx.fillStyle = '#d8b4fe'; ctx.beginPath(); ctx.arc(x, y1, 8, 0, Math.PI * 2); ctx.fill();
      ctx.lineCap = 'butt';
    });
    // 声呐环
    if (S.sonarT > 0) {
      var r = (1 - S.sonarT) * S.sonarR;
      ctx.strokeStyle = 'rgba(94,234,212,' + (S.sonarT * .8) + ')'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(sub.x, sub.y - camY, r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(94,234,212,' + (S.sonarT * .35) + ')'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(sub.x, sub.y - camY, r * .65, 0, Math.PI * 2); ctx.stroke();
    }
    // 深潜器
    var sx = sub.x, sy2 = sub.y - camY;
    // 灯光
    if (sub.lamp) {
      var lg2 = ctx.createRadialGradient(sx, sy2, 10, sx, sy2, 200);
      lg2.addColorStop(0, 'rgba(204,251,241,.22)'); lg2.addColorStop(1, 'rgba(204,251,241,0)');
      ctx.fillStyle = lg2; ctx.beginPath(); ctx.arc(sx, sy2, 200, 0, Math.PI * 2); ctx.fill();
    }
    // 船体
    ctx.save(); ctx.translate(sx, sy2);
    if (sub.inv > 0 && Math.floor(sub.inv * 12) % 2 === 0) ctx.globalAlpha = .5;
    ctx.fillStyle = sub.hull < 35 ? '#fca5a5' : '#e0f2fe';
    ctx.beginPath(); ctx.ellipse(0, 0, 22, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0e7490'; ctx.beginPath(); ctx.arc(8, 0, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#67e8f9'; ctx.beginPath(); ctx.arc(9, -1, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f59e0b'; ctx.fillRect(-24, -4, 8, 8);
    ctx.restore();
    // 船体裂纹
    if (sub.hull < 60) {
      ctx.strokeStyle = 'rgba(248,113,113,.85)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(sx - 8, sy2 - 10); ctx.lineTo(sx - 2, sy2 - 2); ctx.lineTo(sx - 6, sy2 + 6); ctx.stroke();
    }
    // 气泡
    for (var bi = 0; bi < 5; bi++) {
      var bxx = sx + 20 + Math.sin(S.time * 4 + bi) * 5;
      var byy = sy2 - ((S.time * 70 + bi * 30) % 80);
      ctx.fillStyle = 'rgba(186,230,253,.55)';
      ctx.beginPath(); ctx.arc(bxx, byy, 3 - bi * .3, 0, Math.PI * 2); ctx.fill();
    }
    // 采集进度环
    if (sub.collectTgt) {
      var t3 = sub.collectTgt, px = t3.x, py = t3.y - camY;
      ctx.strokeStyle = '#5eead4'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(px, py, 24, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, sub.collectT / collectTime())); ctx.stroke();
    }
    // 飘字
    floats.forEach(function (f) {
      ctx.fillStyle = f.c; ctx.globalAlpha = Math.min(1, f.life * 1.4);
      ctx.font = 'bold 12px sans-serif'; ctx.fillText(f.t, f.x - 24, f.y - camY); ctx.globalAlpha = 1;
    });
    // 右侧深度尺
    var rgx = W - 26, rgy = 34, rgh = 300;
    ctx.fillStyle = 'rgba(2,12,20,.7)'; ctx.fillRect(rgx, rgy, 18, rgh);
    ctx.strokeStyle = 'rgba(153,246,228,.4)'; ctx.strokeRect(rgx, rgy, 18, rgh);
    ZONES.forEach(function (z2) {
      var y0 = rgy + z2.d0 / MAXD * rgh, y1 = rgy + Math.min(MAXD, z2.d1) / MAXD * rgh;
      ctx.fillStyle = z2.c1; ctx.fillRect(rgx + 2, y0, 14, y1 - y0);
    });
    var py2 = rgy + Math.min(MAXD, depthOf(sub.y)) / MAXD * rgh;
    ctx.fillStyle = '#fef08a'; ctx.fillRect(rgx - 4, py2 - 2, 26, 4);
    ctx.fillStyle = '#99f6e4'; ctx.font = '9px sans-serif';
    ctx.fillText('950m', rgx - 26, rgy + rgh + 6);
    // 顶部 HUD
    ctx.fillStyle = 'rgba(2,14,22,.85)'; ctx.fillRect(0, 0, W, 24);
    ctx.fillStyle = '#99f6e4'; ctx.font = 'bold 11px sans-serif';
    ctx.fillText('深度 ' + Math.min(MAXD, depthOf(sub.y)) + 'm · 耐压 ' + hullLimit() + 'm · ' +
      '氧气 ' + Math.round(sub.o2) + '% · 电力 ' + Math.round(sub.pow) + '% · 船体 ' + Math.round(sub.hull) + '% · 减压 ' + Math.round(sub.decomp) + '%', 14, 16);
    if (S.dive === DIVES) { ctx.fillStyle = '#fde68a'; ctx.fillText('深渊之眼 ' + Math.max(0, Math.ceil(S.limit - S.time)) + 's', 760, 16); }
  }

  function showOverlay(title, text, btn, fn) {
    $('ovTitle').textContent = title; $('ovText').innerHTML = text;
    $('ovStat').textContent = '累计星级 ★' + S.stars + '/' + (DIVES * 3) +
      ' · 成就 ' + Object.keys(S.ach).length + '/' + ACHV.length +
      ' · 历史最佳 ' + (YG.best(ID) || 0);
    var b = $('ovAgain'); b.textContent = btn; b.onclick = fn;
    $('overlay').classList.remove('hidden');
  }
  function hideOverlay() { $('overlay').classList.add('hidden'); }

  function renderUI() {
    var sub = S.sub, d = Math.min(MAXD, depthOf(sub.y));
    $('cash').textContent = '₡' + S.cash;
    $('extra').textContent = cargoN() + '/' + cargoCap();
    $('shipHint').textContent = '深度 ' + d + 'm';
    $('achHint').textContent = '成就 ' + Object.keys(S.ach).length + '/' + ACHV.length;
    $('starHint').textContent = '★ ' + S.stars + '/' + (DIVES * 3);
    $('missionHint').textContent = cargoN() + '/' + S.need + ' 标本';
    $('lampBtn').textContent = sub.lamp ? '💡 照明：开' : '🌑 照明：关';
    $('hudline').textContent = '第 ' + S.dive + ' 次下潜 · ' + DIVE_NAMES[S.dive - 1] + ' · 深度 ' + d + 'm' +
      ' · 氧气 ' + Math.round(sub.o2) + '% · 电力 ' + Math.round(sub.pow) + '% · 船体 ' + Math.round(sub.hull) + '%' +
      ' · 减压 ' + Math.round(sub.decomp) + '%';

    $('shipBody').innerHTML =
      '<div class="item"><div><b>氧气 ' + Math.round(sub.o2) + '/' + Math.round(S.maxO2) + '</b><small>每秒消耗随深度加快</small></div><b>' + Math.round(sub.o2 / S.maxO2 * 100) + '%</b></div>' +
      '<div class="bar"><i style="width:' + (sub.o2 / S.maxO2 * 100) + '%;background:#38bdf8"></i></div>' +
      '<div class="item"><div><b>电力 ' + Math.round(sub.pow) + '/' + Math.round(S.maxPow) + '</b><small>推进 2.2/s · 照明 1.0/s · 声呐 6</small></div><b>' + Math.round(sub.pow / S.maxPow * 100) + '%</b></div>' +
      '<div class="bar"><i style="width:' + (sub.pow / S.maxPow * 100) + '%;background:#facc15"></i></div>' +
      '<div class="item"><div><b>船体 ' + Math.round(sub.hull) + '%</b><small>耐压上限 ' + hullLimit() + 'm' + (d > hullLimit() ? ' · ⚠️ 当前超压！' : '') + '</small></div><b>' + Math.round(sub.hull) + '%</b></div>' +
      '<div class="bar"><i style="width:' + Math.max(0, sub.hull) + '%;background:' + (sub.hull < 35 ? '#f87171' : '#4ade80') + '"></i></div>' +
      '<div class="item"><div><b>减压值 ' + Math.round(sub.decomp) + '%</b><small>' + (d >= 20 && d <= 70 ? '在排压区：停住可快速排压' : '上升过快会累积，30~60m 停留排压') + '</small></div><b>' + (sub.decomp >= 100 ? '⚠️ 发病' : (sub.decomp > 50 ? '偏高' : '安全')) + '</b></div>' +
      '<div class="bar"><i style="width:' + Math.min(100, sub.decomp) + '%;background:#f472b6"></i></div>';

    $('missionBody').innerHTML =
      '<div class="item"><div><b>本次目标</b><small>' + (S.dive === DIVES ? '取回 3 枚深渊核并上浮，限时 90 秒' : '采集 ' + S.need + ' 件标本') + '</small></div><b>' + cargoN() + '/' + S.need + '</b></div>' +
      '<div class="item"><div><b>最大深度</b><small>目标深度 ' + S.maxTarget + 'm · 历史最深 ' + S.bestDepth + 'm</small></div><b>' + S.maxDepth + 'm</b></div>' +
      '<div class="item"><div><b>货舱标本</b><small>' + (S.cargo.length ? S.cargo.map(function (c) { return c.i + c.n; }).join(' ') : '空') + '</small></div><b>' + cargoN() + '/' + cargoCap() + '</b></div>' +
      '<div class="item"><div><b>安全上浮</b><small>回到水面母船（深度 ≤58m 且靠近船体）自动卸货结算</small></div><b>⛵ ' + Math.round(S.boatX) + '</b></div>';

    var tabs = [['up', '🔧 装备'], ['res', '📖 研发'], ['ach', '🏅 成就']];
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

    $('floorBody').innerHTML = DIVE_NAMES.map(function (n, i) {
      var lv = i + 1, st = lv < S.dive ? '✅' : (lv === S.dive ? '▶' : '🔒');
      return '<div class="item"><div><b>' + st + ' 第 ' + lv + ' 次 · ' + n + '</b><small>' +
        (lv === 12 ? 'BOSS：900m 深渊之眼 · 3 枚深渊核 + 90 秒' :
         lv <= 2 ? '目标 80~150m · 学会氧气与返航' : lv <= 4 ? '220~350m · 暮光黑暗与电力' :
         lv <= 6 ? '400~520m · 耐压与热泉' : lv <= 8 ? '600~700m · 减压与巨乌贼' : '760~880m · 暗流与复合威胁') + '</small></div></div>';
    }).join('');
  }

  function upgrade(k) {
    var u = UPGRADES.filter(function (x) { return x.k === k; })[0];
    var lv = S.up[k], cost = lv < u.max ? u.cost[lv] : 0;
    if (lv >= u.max || S.cash < cost) { sfx('bad'); return; }
    S.cash -= cost; S.up[k]++;
    if (k === 'tank') { var add = maxO2() - S.maxO2; S.maxO2 = maxO2(); S.sub.o2 += add; }
    if (k === 'bat') { var addP = maxPow() - S.maxPow; S.maxPow = maxPow(); S.sub.pow += addP; }
    log('🔧 装备升级 <b>' + u.n + ' Lv' + S.up[k] + '</b>');
    toast('🔧 ' + u.n + ' → Lv' + S.up[k]); sfx('bell'); renderUI();
  }
  function research(k) {
    var r = RESEARCH.filter(function (x) { return x.k === k; })[0];
    if (S.res[k] || S.cash < r.cost) { sfx('bad'); return; }
    S.cash -= r.cost; S.res[k] = 1;
    if (k === 'valve') S.sub.decomp = Math.min(S.sub.decomp, 60);
    log('📖 研发完成 <b>' + r.n + '</b>'); toast('📖 科技研发：' + r.n); sfx('bell'); renderUI();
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
    else if (e.code === 'KeyE' && S && S.running) { e.preventDefault(); tryCollect(); }
    else if (e.code === 'Space' && S && S.running) { e.preventDefault(); if (!e.repeat) sonar(); }
    else if (e.code === 'KeyL' && S && S.running) toggleLamp();
  });
  document.addEventListener('keyup', function (e) {
    if (e.code === 'ArrowUp' || e.code === 'KeyW') keys.up = false;
    else if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.down = false;
    else if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
  });
  $('newBtn').onclick = function () { sfx('click'); newGame(); };
  $('sonarBtn').onclick = sonar;
  $('lampBtn').onclick = toggleLamp;
  $('retreatBtn').onclick = function () {
    if (S && S.running) { S.forced = true; finishDive(true, '强制上浮'); }
  };
  $('soundBtn').onclick = function () { var on = YG.toggleSound(); $('soundBtn').textContent = on ? '🔊 音效开' : '🔇 音效关'; };
  cv = $('cv'); ctx = cv.getContext('2d');
  cv.addEventListener('click', function () { tryCollect(); });
  newGame();
  requestAnimationFrame(loop);
})();
