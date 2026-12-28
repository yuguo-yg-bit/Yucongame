/* 金库密行 · 十二关潜行劫案：扇形视野 / 警戒噪音 / 撬锁负重 / 暗门撤离 / 镇库金龙 */
(function () {
  'use strict';
  var ID = 'coin-rush-3d';
  var $ = function (id) { return document.getElementById(id); };
  var STAGES = 11, ACH_KEY = 'yuconfin_ach_' + ID, SAVE_KEY = 'yuconfin_run_' + ID;
  var W = 900, H = 540, PX = 36, PY = 44, PW = 828, PH = 472;
  var EXIT = { x: 72, y: 480 }, SPAWN = { x: 100, y: 480 };

  var LOOT = [
    { k: 'coin', n: '铜钱', i: '🪙', val: 45, wt: 1, c: '#facc15' },
    { k: 'silver', n: '银锭', i: '🥈', val: 90, wt: 2, c: '#e2e8f0' },
    { k: 'gold', n: '金叶', i: '🍃', val: 160, wt: 3, c: '#fbbf24' },
    { k: 'seal', n: '御库玉玺', i: '👑', val: 420, wt: 5, c: '#f472b6' }
  ];
  var ITEMS = [
    { k: 'smoke', n: '迷烟弹', i: '💨', d: '定身周围守卫 3 秒并降警戒', cost: 2 },
    { k: 'decoy', n: '诱饵铜钱', i: '🪙', d: '投掷远处制造响动引开守卫', cost: 2 },
    { k: 'cloak', n: '夜行斗篷', i: '🧥', d: '5 秒内视野完全不可见', cost: 3 },
    { k: 'key', n: '万能钥', i: '🗝️', d: '立刻撬开最近金匣，无声', cost: 3 }
  ];
  var UPS = [
    { k: 'boots', n: '软靴', i: '🥾', d: '脚步噪音 −25%/级', max: 2, cost: [2, 3] },
    { k: 'suit', n: '夜行衣', i: '🧥', d: '守卫视野距离 −12%/级', max: 2, cost: [2, 4] },
    { k: 'lock', n: '撬锁器', i: '🗝️', d: '撬锁速度 +30%/级', max: 2, cost: [2, 3] },
    { k: 'bag', n: '轻囊', i: '🎒', d: '负重载重 +4/级', max: 2, cost: [3, 4] }
  ];
  var ACHV = [
    { k: 'first', n: '首次得手', d: '完成第一次金库撤离' },
    { k: 'zero', n: '幽影无痕', d: '零警报通关任意一关' },
    { k: 'heavy', n: '负重而行', d: '满载状态下成功撤离' },
    { k: 'fast', n: '撬锁神速', d: '1.2 秒内撬开一只金匣' },
    { k: 'dog', n: '犬不吠', d: '第 5 关起零警报通关' },
    { k: 'smoke', n: '一弹定三卫', d: '一枚迷烟弹定身 ≥3 名守卫' },
    { k: 'items', n: '黑市常客', d: '累计使用 4 件道具' },
    { k: 'loot', n: '满载而归', d: '累计卷走银两 ≥1000' },
    { k: 'stage5', n: '深入钱庄', d: '通过第 5 重金库' },
    { k: 'boss', n: '镇库无痕', d: '取回御库玉玺并撤离' }
  ];

  var S = null, keys = {}, raf = 0, last = 0, t0 = 0, tab = 'gear', toastT = 0, uiT = 0;
  var cv, ctx, parts = [], floats = [], noises = [];

  function sfx(k) {
    try {
      if (k === 'good') YG.good();
      else if (k === 'bad') YG.bad();
      else if (k === 'coin') { YG.tone(880, .08, 'sine', .06); setTimeout(function () { YG.tone(1175, .14, 'sine', .05); }, 65); }
      else if (k === 'bell') { YG.tone(523, .18, 'triangle', .07); setTimeout(function () { YG.tone(784, .28, 'triangle', .06); }, 110); }
      else YG.click();
    } catch (e) {}
  }
  function toast(t) {
    var el = $('toast'); if (!el) return;
    el.textContent = t; el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('show'); }, 1800);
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
  function saveRun() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({ stage: S.stage, score: S.score, stars: S.stars,
        starBank: S.starBank, starsGot: S.starsGot, bank: S.bank, items: S.items, up: S.up, itemUsed: S.itemUsed }));
    } catch (e) {}
  }
  function loadRun() { try { return JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch (e) { return null; } }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function loot(k) { return LOOT.filter(function (x) { return x.k === k; })[0]; }
  function capWeight() { return 6 + S.up.bag * 4; }
  function requiredCount() { return S.chests.filter(function (c) { return c.need; }).length; }
  function openedRequired() { return S.chests.filter(function (c) { return c.need && c.open; }).length; }

  function fresh(ach, keep) {
    var s = {
      stage: 1, phase: 'intro', score: 0, stars: 0, starBank: 0, starsGot: [], bank: 0,
      items: { smoke: 1, decoy: 1, cloak: 1, key: 1 },
      up: { boots: 0, suit: 0, lock: 0, bag: 0 },
      ach: ach || {}, logs: [], itemUsed: 0,
      P: null, guards: [], chests: [], obs: [], shadows: [], lights: [], plates: [], lasers: [],
      alert: 0, alarmT: 0, timeLeft: 75, pick: null, dest: null, bossSweep: 0
    };
    if (keep) {
      s.stage = clamp(keep.stage || 1, 1, STAGES);
      s.score = keep.score || 0; s.stars = keep.stars || 0; s.starBank = keep.starBank || 0;
      s.starsGot = keep.starsGot || []; s.bank = keep.bank || 0;
      s.items = keep.items || s.items; s.up = keep.up || s.up; s.itemUsed = keep.itemUsed || 0;
    }
    return s;
  }
  function seeded(n) {
    var seed = n * 7919 + 104729;
    return function () { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  }
  function inRect(x, y, r, pad) {
    var p = pad || 0;
    return x >= r.x - p && x <= r.x + r.w + p && y >= r.y - p && y <= r.y + r.h + p;
  }
  function canStand(x, y) {
    if (x < PX + 12 || x > PX + PW - 12 || y < PY + 12 || y > PY + PH - 12) return false;
    for (var i = 0; i < S.obs.length; i++) if (inRect(x, y, S.obs[i], 10)) return false;
    return true;
  }
  function lineBlocked(x1, y1, x2, y2) {
    var d = Math.hypot(x2 - x1, y2 - y1), n = Math.max(2, Math.ceil(d / 14));
    for (var i = 1; i < n; i++) {
      var x = x1 + (x2 - x1) * i / n, y = y1 + (y2 - y1) * i / n;
      for (var j = 0; j < S.obs.length; j++) if (inRect(x, y, S.obs[j], 0)) return true;
    }
    return false;
  }
  function inShadow(x, y) {
    for (var i = 0; i < S.shadows.length; i++) if (inRect(x, y, S.shadows[i], 0)) return true;
    return false;
  }

  function makeStage(n) {
    var rnd = seeded(n);
    var R = function (a, b) { return a + rnd() * (b - a); };
    S.stage = n; S.phase = 'play';
    S.obs = []; S.shadows = []; S.guards = []; S.chests = []; S.lights = []; S.plates = []; S.lasers = [];
    S.alert = 0; S.alarmT = 0; S.pick = null; S.dest = null; S.bossSweep = 0;
    S.timeLeft = n === STAGES ? 105 : 74 + n * 2;
    S.P = { x: SPAWN.x, y: SPAWN.y, crouch: true, sprint: false, hidden: false, cloak: 0,
      caught: 0, alarms: 0, carried: { val: 0, wt: 0, n: 0 }, noiseT: 0, pickT: 0, pickStart: 0 };

    // cabinets / pillars
    var count = Math.min(9, 4 + Math.floor(n / 2));
    for (var i = 0; i < count; i++) {
      for (var tries = 0; tries < 40; tries++) {
        var w = R(54, 112), h = R(34, 62), x = R(150, 790 - w), y = R(80, 455 - h);
        var rect = { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) };
        if (Math.hypot(rect.x - SPAWN.x, rect.y - SPAWN.y) < 95) continue;
        var overlap = S.obs.some(function (o) { return inRect(rect.x - 20, rect.y - 20, o, 25) ||
          inRect(o.x - 20, o.y - 20, rect, 25); });
        if (!overlap) { S.obs.push(rect); break; }
      }
    }
    // shadow bands
    S.shadows = [
      { x: 52, y: 180, w: 120, h: 240 },
      { x: 730, y: 70, w: 118, h: 150 },
      { x: 360, y: 445, w: 190, h: 60 }
    ];
    if (n >= 4) S.shadows.push({ x: 420, y: 60, w: 150, h: 70 });
    // chests
    var nCh = n === STAGES ? 7 : Math.min(6, 2 + Math.floor(n / 2));
    var req = n === STAGES ? 7 : Math.min(nCh, 2 + Math.floor(n / 3));
    for (var c = 0; c < nCh; c++) {
      for (var t = 0; t < 60; t++) {
        var cx = R(180, 810), cy = R(90, 450);
        if (!canStand(cx, cy)) continue;
        if (Math.hypot(cx - SPAWN.x, cy - SPAWN.y) < 120) continue;
        if (S.chests.some(function (o) { return Math.hypot(o.x - cx, o.y - cy) < 92; })) continue;
        var kind = c === nCh - 1 && (n === STAGES || n >= 8) ? 'seal' :
          c >= nCh - 2 && n >= 5 ? 'gold' : c >= 1 && n >= 3 ? 'silver' : 'coin';
        S.chests.push({ x: Math.round(cx), y: Math.round(cy), kind: kind,
          lockTime: +(1.2 + (kind === 'seal' ? 1.0 : kind === 'gold' ? .7 : .35) + n * .06).toFixed(2),
          need: c < req, open: false, prog: 0, moving: false });
        break;
      }
    }
    // guards
    var nG = n === STAGES ? 5 : Math.min(4, 1 + Math.floor(n / 2));
    for (var g = 0; g < nG; g++) {
      var pts = [];
      for (var p = 0; p < 3; p++) {
        for (var gt = 0; gt < 50; gt++) {
          var gx = R(170, 810), gy = R(90, 440);
          if (canStand(gx, gy)) { pts.push({ x: Math.round(gx), y: Math.round(gy) }); break; }
        }
      }
      if (pts.length < 2) pts = [{ x: 300, y: 150 }, { x: 700, y: 360 }];
      S.guards.push({ x: pts[0].x, y: pts[0].y, path: pts, idx: 1, dir: 0, pause: 0,
        speed: (48 + n * 3) * (n === STAGES ? 1.25 : 1),
        range: (140 + n * 5) * (n === STAGES ? 1.18 : 1), half: .46,
        dog: n >= 5 && g === 0, elite: n === STAGES, stun: 0, investigate: null, alert: 0 });
    }
    // extra mechanics
    if (n >= 3) {
      S.lights.push({ x: 450, y: 58, dir: Math.PI / 2, sweep: 1.05, phase: 0, range: 250, half: .24 });
      if (n >= 9) S.lights.push({ x: 450, y: 490, dir: -Math.PI / 2, sweep: .9, phase: 2, range: 250, half: .22 });
    }
    if (n >= 4) {
      S.plates = [{ x: 250, y: 300, w: 62, h: 34 }, { x: 590, y: 180, w: 62, h: 34 }];
    }
    if (n >= 7) {
      S.lasers = [{ x1: 340, y1: 160, x2: 340, y2: 360, on: 1 }];
      if (n >= 9) S.lasers.push({ x1: 560, y1: 120, x2: 560, y2: 420, on: 1 });
    }
    hideOverlay();
    log('🌑 潜入第 ' + n + ' 重金库：必需赃物 ' + req + ' 件，守卫 ' + nG + ' 名，限时 ' + Math.round(S.timeLeft) + 's。');
    toast('第 ' + n + ' 关 · ' + (n === STAGES ? '御库·镇库金龙' : '天下钱庄'));
    renderAll();
  }
  function startGame(resume) {
    var oldAch = S ? S.ach : loadAch();
    S = fresh(oldAch, resume ? loadRun() : null);
    addScore(0); makeStage(S.stage);
  }
  function hideOverlay() { var o = $('overlay'); if (o) o.classList.add('hidden'); }
  function showOverlay(title, text, btn) {
    var o = $('overlay'); if (!o) return;
    $('ovTitle').textContent = title; $('ovText').textContent = text; $('ovAgain').textContent = btn;
    o.classList.remove('hidden');
  }
  function overlayAction() {
    if (!S || S.phase === 'intro') { startGame(true); return; }
    if (S.phase === 'fail') { makeStage(S.stage); return; }
    if (S.phase === 'win') { makeStage(Math.min(STAGES, S.stage + 1)); return; }
    startGame(false);
  }
  function burst(x, y, col, n) {
    for (var i = 0; i < (n || 8); i++) {
      parts.push({ x: x, y: y, vx: rand(-90, 90), vy: rand(-90, 90), life: rand(.3, .7), c: col, r: rand(2, 4) });
    }
  }
  function floatTxt(x, y, t, c) { floats.push({ x: x, y: y, t: t, c: c || '#fde68a', life: 1.2 }); }
  function emitNoise(x, y, r) {
    noises.push({ x: x, y: y, r: r, life: .8 });
    S.guards.forEach(function (g) {
      if (g.stun > 0) return;
      var hr = r * (g.dog ? 1.45 : 1) * (1 - S.up.boots * .1);
      if (Math.hypot(g.x - x, g.y - y) <= hr) {
        g.investigate = { x: x, y: y, t: 2.8 };
      }
    });
  }
  function alarm() {
    var P = S.P;
    P.alarms++; S.alert = 0; S.alarmT = 8;
    var lost = Math.round(P.carried.val * .3);
    P.carried.val -= lost; P.carried.wt = Math.max(0, P.carried.wt - Math.ceil(lost / 90));
    sfx('bad');
    toast('🚨 全库警报！赃物损失 ¥' + lost + '，守卫加速');
    log('🚨 警报触发（第 ' + P.alarms + ' 次），损失 ¥' + lost + '。');
    floatTxt(P.x, P.y - 20, '🚨 警报！', '#f87171');
    if (P.alarms >= 3) fail('警报累计 3 次，金库全面封锁');
  }
  function caught() {
    var P = S.P;
    P.caught++; S.alert = 0;
    var lost = Math.round(P.carried.val * .2);
    P.carried.val -= lost;
    P.x = SPAWN.x; P.y = SPAWN.y; P.dest = null; P.hidden = false;
    sfx('bad');
    toast('🖐 被守卫擒获并押回暗门（第 ' + P.caught + ' 次）');
    log('🖐 被擒 1 次，损失 ¥' + lost + '，已退回入口。');
    if (P.caught >= 3) fail('被守卫擒获 3 次，行动暴露');
  }
  function fail(reason) {
    if (S.phase !== 'play') return;
    S.phase = 'fail'; sfx('bad');
    showOverlay('🌑 行动败露', reason + '。装备、星章与已入账银两保留，可无损重试本关。', '重试第 ' + S.stage + ' 关');
    renderAll();
  }
  function passStage() {
    var P = S.P, n = S.stage;
    var zero = P.alarms === 0;
    var stars = zero && P.caught === 0 && S.timeLeft > S.timeLeft * .3 ? 3 :
      (P.alarms <= 1 ? 2 : 1);
    if (P.caught === 0 && S.timeLeft > 25) stars = Math.max(stars, 2);
    var gained = P.carried.val;
    S.bank += gained;
    S.stars += stars; S.starBank += stars;
    S.starsGot[n - 1] = Math.max(S.starsGot[n - 1] || 0, stars);
    var bonus = zero ? 150 + n * 20 : 0;
    addScore(gained * 2 + stars * 90 + bonus);
    S.phase = 'win';
    saveRun();
    sfx('bell');
    ach('first');
    if (zero) ach('zero');
    if (P.carried.wt >= capWeight() * .9) ach('heavy');
    if (n >= 5 && zero) ach('dog');
    if (S.bank >= 1000) ach('loot');
    if (n >= 5) ach('stage5');
    if (n === STAGES) { ach('boss'); S.phase = 'complete'; }
    if (S.phase === 'complete') {
      showOverlay('🏆 夜行无痕 · 镇库金龙',
        '御库玉玺已经带出天下钱庄！总分 ' + S.score + '，累计卷走 ¥' + S.bank + '，共 ' + S.stars + ' 星。', '再开一局');
    } else {
      showOverlay('🗝️ 第 ' + n + ' 关得手 · ' + '★'.repeat(stars),
        '带回赃物 ¥' + gained + (zero ? '，零警报「幽影奖金」+' + bonus : '') +
        '，累计 ¥' + S.bank + '。星章可在黑市换软靴、夜行衣与道具。',
        '潜入第 ' + (n + 1) + ' 重金库');
    }
    renderAll();
  }
  function useItem(k) {
    if (S.phase !== 'play') return;
    if (!S.items[k]) { toast('道具用尽，可在黑市补货'); sfx('bad'); return; }
    var P = S.P;
    if (k === 'smoke') {
      var hit = 0;
      S.guards.forEach(function (g) { if (g.stun <= 0 && Math.hypot(g.x - P.x, g.y - P.y) <= 175) { g.stun = 3; hit++; } });
      S.alert = Math.max(0, S.alert - 45);
      burst(P.x, P.y, '#94a3b8', 14);
      toast('💨 迷烟弥漫，定身 ' + hit + ' 名守卫');
      if (hit >= 3) ach('smoke');
    } else if (k === 'decoy') {
      var tx = clamp(P.x + (P.x < 450 ? 220 : -220), 120, 780), ty = clamp(P.y - 120, 100, 430);
      emitNoise(tx, ty, 230);
      floatTxt(tx, ty, '🪙 叮当！', '#facc15');
      toast('🪙 诱饵铜钱滚向远处，引开守卫');
    } else if (k === 'cloak') {
      P.cloak = 5;
      toast('🧥 夜行斗篷生效 5 秒，视野不可见');
    } else if (k === 'key') {
      var ch = nearestChest();
      if (!ch) { toast('附近没有可撬金匣'); return; }
      ch.open = true; takeLoot(ch);
      toast('🗝️ 万能钥无声开启「' + loot(ch.kind).n + '」');
    }
    S.items[k]--; S.itemUsed++;
    if (S.itemUsed >= 4) ach('items');
    sfx('good'); renderAll();
  }
  function nearestChest() {
    var P = S.P, best = null, bd = 52;
    S.chests.forEach(function (c) {
      if (c.open) return;
      var d = Math.hypot(c.x - P.x, c.y - P.y);
      if (d < bd) { bd = d; best = c; }
    });
    return best;
  }
  function takeLoot(c) {
    var P = S.P, l = loot(c.kind);
    P.carried.val += l.val; P.carried.wt += l.wt; P.carried.n++;
    addScore(30 + Math.round(l.val * .2));
    sfx('coin');
    burst(c.x, c.y, l.c, 10);
    floatTxt(c.x, c.y - 14, '+' + l.i + l.n + ' ¥' + l.val, l.c);
    log('🗝️ 撬开金匣，取得 ' + l.i + l.n + '（¥' + l.val + ' / 重 ' + l.wt + '）。');
    if (S.pick && S.pick.c === c) S.pick = null;
  }
  function dropLoot() {
    var P = S.P;
    if (P.carried.n <= 0) { toast('身上没有赃物'); return; }
    P.carried = { val: 0, wt: 0, n: 0 };
    emitNoise(P.x, P.y, 190);
    toast('🎒 弃赃减重！落地声引来守卫');
    log('🎒 弃下全部赃物以减轻负重。');
    sfx('bad'); renderAll();
  }
  function buyItem(k) {
    var it = ITEMS.filter(function (x) { return x.k === k; })[0];
    if (S.starBank < it.cost) { toast('星章不足，需 ' + it.cost + '★'); sfx('bad'); return; }
    S.starBank -= it.cost; S.items[k]++;
    sfx('coin'); toast('🎒 黑市补货：' + it.n); renderAll();
  }
  function buyUp(k) {
    var u = UPS.filter(function (x) { return x.k === k; })[0], lv = S.up[k];
    if (lv >= u.max) { toast('已满级'); return; }
    var c = u.cost[lv];
    if (S.starBank < c) { toast('星章不足，需 ' + c + '★'); sfx('bad'); return; }
    S.starBank -= c; S.up[k]++;
    sfx('bell'); toast('🌑 装备升级：' + u.n + ' Lv.' + S.up[k]); renderAll();
  }

  function guardSees(g) {
    var P = S.P;
    if (P.hidden || P.cloak > 0 || g.stun > 0) return false;
    var dx = P.x - g.x, dy = P.y - g.y, d = Math.hypot(dx, dy);
    var range = g.range * (1 - S.up.suit * .12);
    if (d > range) return false;
    var a = Math.atan2(dy, dx), diff = Math.abs(Math.atan2(Math.sin(a - g.dir), Math.cos(a - g.dir)));
    if (diff > g.half) return false;
    if (lineBlocked(g.x, g.y, P.x, P.y)) return false;
    if (inShadow(P.x, P.y) && d > 55) return false;
    if (P.crouch && d > range * .65) return false;
    return true;
  }
  function lightSees(l) {
    var P = S.P;
    if (P.hidden || P.cloak > 0) return false;
    var dx = P.x - l.x, dy = P.y - l.y, d = Math.hypot(dx, dy);
    if (d > l.range) return false;
    var a = Math.atan2(dy, dx), diff = Math.abs(Math.atan2(Math.sin(a - l.dir), Math.cos(a - l.dir)));
    return diff <= l.half && !lineBlocked(l.x, l.y, P.x, P.y);
  }

  function tick(dt) {
    if (!S || S.phase !== 'play') return;
    var P = S.P;
    S.timeLeft -= dt;
    if (S.timeLeft <= 0) { S.timeLeft = 0; fail('时限已到，钱庄换班锁库'); return; }
    if (P.cloak > 0) P.cloak = Math.max(0, P.cloak - dt);
    if (S.alarmT > 0) S.alarmT = Math.max(0, S.alarmT - dt);

    // player movement
    var mx = 0, my = 0;
    if (keys.w || keys.up) my -= 1;
    if (keys.s || keys.down) my += 1;
    if (keys.a || keys.left) mx -= 1;
    if (keys.d || keys.right) mx += 1;
    if (mx || my) S.dest = null;
    else if (S.dest) {
      var ddx = S.dest.x - P.x, ddy = S.dest.y - P.y, dd = Math.hypot(ddx, ddy);
      if (dd < 7) S.dest = null;
      else { mx = ddx / dd; my = ddy / dd; }
    }
    P.hidden = !!keys.h && !mx && !my;
    if (!P.hidden && (mx || my)) {
      var len = Math.hypot(mx, my); mx /= len; my /= len;
      var load = P.carried.wt / capWeight();
      var spd = (keys.shift ? 138 : P.crouch ? 62 : 92) * (load >= 1 ? .52 : 1 - load * .28);
      var nx = P.x + mx * spd * dt, ny = P.y + my * spd * dt;
      if (canStand(nx, P.y)) P.x = nx;
      if (canStand(P.x, ny)) P.y = ny;
      P.sprint = !!keys.shift;
      P.noiseT -= dt;
      if (P.sprint && P.noiseT <= 0) {
        P.noiseT = .45;
        emitNoise(P.x, P.y, 110 * (1 - S.up.boots * .25));
      }
      // pressure plates
      S.plates.forEach(function (pl) {
        if (inRect(P.x, P.y, pl, 0) && P.noiseT <= 0) {
          P.noiseT = .9; emitNoise(P.x, P.y, 155);
          toast('⚠️ 踩中压力地板！');
        }
      });
    } else P.sprint = false;

    // lockpick
    var ch = nearestChest();
    if ((keys.e || keys.space) && ch && !P.hidden) {
      if (!S.pick || S.pick.c !== ch) { S.pick = { c: ch, t: 0, start: t0 }; }
      S.pick.t += dt * (1 + S.up.lock * .3);
      if (S.pick.t >= ch.lockTime) {
        ch.open = true;
        if (t0 - S.pick.start <= 1.2) ach('fast');
        takeLoot(ch);
        emitNoise(ch.x, ch.y, 62 * (1 - S.up.boots * .2));
      } else {
        P.noiseT -= dt;
        if (P.noiseT <= 0) { P.noiseT = 1.2; emitNoise(ch.x, ch.y, 48); }
      }
    } else if (!ch || !(keys.e || keys.space)) S.pick = null;

    // guards
    var seen = false, guardRate = 0;
    S.guards.forEach(function (g) {
      if (g.stun > 0) { g.stun -= dt; return; }
      var spd = g.speed * (S.alarmT > 0 ? 1.4 : 1);
      var tx, ty;
      if (g.investigate) {
        tx = g.investigate.x; ty = g.investigate.y;
        g.investigate.t -= dt;
        if (g.investigate.t <= 0 || Math.hypot(tx - g.x, ty - g.y) < 12) g.investigate = null;
      } else {
        var wp = g.path[g.idx];
        tx = wp.x; ty = wp.y;
        if (Math.hypot(tx - g.x, ty - g.y) < 10) {
          g.pause -= dt;
          if (g.pause <= 0) { g.idx = (g.idx + 1) % g.path.length; g.pause = .65; }
        }
      }
      if (tx !== undefined && ty !== undefined) {
        var dx = tx - g.x, dy = ty - g.y, d = Math.hypot(dx, dy);
        if (d > 4) {
          g.dir = Math.atan2(dy, dx);
          var step = Math.min(d, spd * dt);
          var nx = g.x + Math.cos(g.dir) * step, ny = g.y + Math.sin(g.dir) * step;
          if (canStand(nx, g.y)) g.x = nx;
          if (canStand(g.x, ny)) g.y = ny;
        }
      }
      if (guardSees(g)) {
        seen = true;
        guardRate = Math.max(guardRate, (g.dog ? 40 : 28) * (P.crouch ? .55 : 1) * (P.sprint ? 1.35 : 1) * (inShadow(P.x, P.y) ? .35 : 1));
        g.alert = Math.min(100, g.alert + 55 * dt);
        if (Math.hypot(g.x - P.x, g.y - P.y) < 24) { caught(); return; }
      } else g.alert = Math.max(0, g.alert - 30 * dt);
    });
    if (S.phase !== 'play') return;
    S.lights.forEach(function (l) {
      l.phase += dt * l.sweep;
      l.dir = Math.PI / 2 + Math.sin(l.phase) * .85;
      if (lightSees(l)) { seen = true; guardRate = Math.max(guardRate, 22); }
    });
    if (S.stage === STAGES) {
      S.bossSweep += dt * .9;
      var bx = 450, by = 270, ang = S.bossSweep;
      if (!P.hidden && P.cloak <= 0 && Math.hypot(P.x - bx, P.y - by) < 340) {
        var a = Math.atan2(P.y - by, P.x - bx), diff = Math.abs(Math.atan2(Math.sin(a - ang), Math.cos(a - ang)));
        if (diff < .12) { seen = true; guardRate = Math.max(guardRate, 45); }
      }
    }
    S.lasers.forEach(function (L) {
      if (P.hidden || P.cloak > 0) return;
      var d = distToSeg(P.x, P.y, L.x1, L.y1, L.x2, L.y2);
      if (d < 13) { seen = true; guardRate = Math.max(guardRate, 55); }
    });
    if (seen) {
      S.alert = Math.min(100, S.alert + guardRate * dt);
      if (S.alert >= 100) alarm();
    } else S.alert = Math.max(0, S.alert - 14 * dt);

    // exit
    if (Math.hypot(P.x - EXIT.x, P.y - EXIT.y) < 34) {
      if (openedRequired() >= requiredCount()) passStage();
      else if (uiT <= 0) toast('还差 ' + (requiredCount() - openedRequired()) + ' 件必需赃物才能撤离');
    }
    if (uiT <= 0) { renderAll(); uiT = .35; }
  }
  function distToSeg(px, py, x1, y1, x2, y2) {
    var vx = x2 - x1, vy = y2 - y1, l2 = vx * vx + vy * vy;
    var t = clamp(((px - x1) * vx + (py - y1) * vy) / l2, 0, 1);
    return Math.hypot(px - (x1 + t * vx), py - (y1 + t * vy));
  }

  function draw() {
    if (!ctx || !S) return;
    var P = S.P;
    // floor
    ctx.fillStyle = '#151a24'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#202736'; ctx.fillRect(PX, PY, PW, PH);
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 4; ctx.strokeRect(PX, PY, PW, PH);
    // tile grid
    ctx.strokeStyle = 'rgba(255,255,255,.035)'; ctx.lineWidth = 1;
    for (var gx = PX; gx <= PX + PW; gx += 48) { ctx.beginPath(); ctx.moveTo(gx, PY); ctx.lineTo(gx, PY + PH); ctx.stroke(); }
    for (var gy = PY; gy <= PY + PH; gy += 48) { ctx.beginPath(); ctx.moveTo(PX, gy); ctx.lineTo(PX + PW, gy); ctx.stroke(); }
    // shadows
    S.shadows.forEach(function (s) {
      ctx.fillStyle = 'rgba(6,10,22,.72)'; ctx.fillRect(s.x, s.y, s.w, s.h);
      ctx.strokeStyle = 'rgba(125,211,252,.16)'; ctx.lineWidth = 1; ctx.strokeRect(s.x, s.y, s.w, s.h);
    });
    // pressure plates
    S.plates.forEach(function (pl) {
      ctx.fillStyle = 'rgba(251,191,36,.16)'; ctx.fillRect(pl.x, pl.y, pl.w, pl.h);
      ctx.strokeStyle = 'rgba(251,191,36,.5)'; ctx.strokeRect(pl.x, pl.y, pl.w, pl.h);
      ctx.fillStyle = '#fbbf24'; ctx.font = '10px sans-serif'; ctx.fillText('压力板', pl.x + 8, pl.y + 20);
    });
    // cabinets
    S.obs.forEach(function (o) {
      ctx.fillStyle = '#3f4a5c'; ctx.fillRect(o.x, o.y, o.w, o.h);
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2; ctx.strokeRect(o.x, o.y, o.w, o.h);
      ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(o.x + 5, o.y + 5, o.w - 10, 7);
    });
    // exit door
    var ready = openedRequired() >= requiredCount();
    ctx.fillStyle = ready ? 'rgba(74,222,128,.28)' : 'rgba(100,116,139,.2)';
    ctx.fillRect(EXIT.x - 22, EXIT.y - 20, 44, 40);
    ctx.strokeStyle = ready ? '#4ade80' : '#64748b'; ctx.lineWidth = 3;
    ctx.strokeRect(EXIT.x - 22, EXIT.y - 20, 44, 40);
    ctx.fillStyle = ready ? '#86efac' : '#94a3b8'; ctx.font = 'bold 11px sans-serif';
    ctx.fillText(ready ? '🚪撤离' : '🔒暗门', EXIT.x - 22, EXIT.y - 26);
    // vision cones
    function cone(x, y, dir, range, half, col) {
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y);
      ctx.arc(x, y, range, dir - half, dir + half); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = col.replace(/[\d.]+\)$/, '.42)'); ctx.lineWidth = 1; ctx.stroke();
    }
    S.guards.forEach(function (g) {
      cone(g.x, g.y, g.dir, g.range * (1 - S.up.suit * .12), g.half,
        g.stun > 0 ? 'rgba(148,163,184,.08)' : g.alert > 40 ? 'rgba(248,113,113,.24)' : 'rgba(250,204,21,.17)');
    });
    S.lights.forEach(function (l) { cone(l.x, l.y, l.dir, l.range, l.half, 'rgba(253,230,138,.16)'); });
    // boss sweep
    if (S.stage === STAGES) {
      ctx.strokeStyle = 'rgba(244,114,182,.65)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(450, 270);
      ctx.lineTo(450 + Math.cos(S.bossSweep) * 340, 270 + Math.sin(S.bossSweep) * 340); ctx.stroke();
      ctx.fillStyle = '#f472b6'; ctx.font = 'bold 13px sans-serif'; ctx.fillText('🐉 镇库金龙扫射', 392, 262);
    }
    // lasers
    S.lasers.forEach(function (L) {
      ctx.strokeStyle = '#f87171'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(L.x1, L.y1); ctx.lineTo(L.x2, L.y2); ctx.stroke();
      ctx.fillStyle = '#fecaca'; ctx.beginPath(); ctx.arc(L.x1, L.y1, 4, 0, 6.3); ctx.arc(L.x2, L.y2, 4, 0, 6.3); ctx.fill();
    });
    // noise ripples
    noises = noises.filter(function (n) { return n.life > 0; });
    noises.forEach(function (n) {
      n.life -= .04;
      ctx.globalAlpha = clamp(n.life, 0, 1) * .5;
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(n.x, n.y, n.r * (1 - n.life * .55), 0, 6.3); ctx.stroke();
    });
    ctx.globalAlpha = 1;
    // chests
    S.chests.forEach(function (c) {
      var l = loot(c.kind);
      ctx.fillStyle = c.open ? '#334155' : '#6b4f2a';
      ctx.fillRect(c.x - 15, c.y - 12, 30, 24);
      ctx.strokeStyle = c.need ? '#f4c95d' : '#94a3b8'; ctx.lineWidth = c.need ? 2.5 : 1.5;
      ctx.strokeRect(c.x - 15, c.y - 12, 30, 24);
      ctx.fillStyle = c.open ? '#64748b' : l.c; ctx.font = '15px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(c.open ? '✓' : l.i, c.x, c.y + 5); ctx.textAlign = 'left';
      if (S.pick && S.pick.c === c) {
        ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(c.x, c.y, 22, -Math.PI / 2, -Math.PI / 2 + 6.3 * clamp(S.pick.t / c.lockTime, 0, 1)); ctx.stroke();
      }
      if (c.need && !c.open) { ctx.fillStyle = '#f4c95d'; ctx.font = '10px sans-serif'; ctx.fillText('必需', c.x - 12, c.y - 18); }
    });
    // guards
    S.guards.forEach(function (g) {
      ctx.fillStyle = g.stun > 0 ? '#94a3b8' : g.elite ? '#f472b6' : '#f87171';
      ctx.beginPath(); ctx.arc(g.x, g.y, 13, 0, 6.3); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
      ctx.font = '14px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(g.dog ? '🐕' : g.elite ? '🐉' : '👮', g.x, g.y + 5); ctx.textAlign = 'left';
      if (g.alert > 25) { ctx.fillStyle = '#facc15'; ctx.font = 'bold 16px sans-serif'; ctx.fillText('!', g.x + 12, g.y - 12); }
      if (g.stun > 0) { ctx.fillStyle = '#cbd5e1'; ctx.font = '12px sans-serif'; ctx.fillText('💤', g.x + 10, g.y - 10); }
    });
    // searchlights
    S.lights.forEach(function (l) {
      ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(l.x, l.y, 8, 0, 6.3); ctx.fill();
      ctx.font = '14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🔦', l.x, l.y + 5); ctx.textAlign = 'left';
    });
    // player
    ctx.fillStyle = P.cloak > 0 ? 'rgba(148,163,184,.35)' : P.hidden ? 'rgba(125,211,252,.55)' : '#38bdf8';
    ctx.beginPath(); ctx.arc(P.x, P.y, 11, 0, 6.3); ctx.fill();
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2; ctx.stroke();
    ctx.font = '14px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(P.hidden ? '🕶️' : P.cloak > 0 ? '🧥' : '🥷', P.x, P.y + 5); ctx.textAlign = 'left';
    // HUD bars
    ctx.fillStyle = 'rgba(0,0,0,.62)'; ctx.fillRect(18, 488, 320, 38);
    ctx.fillStyle = S.alert > 60 ? '#f87171' : '#facc15';
    ctx.fillRect(22, 514, Math.min(310, S.alert * 3.1), 6);
    ctx.fillStyle = '#f8fafc'; ctx.font = '11px sans-serif';
    ctx.fillText('警戒 ' + Math.round(S.alert) + '% · 警报 ' + P.alarms + '/3 · 被擒 ' + P.caught + '/3', 24, 504);
    ctx.fillStyle = 'rgba(0,0,0,.62)'; ctx.fillRect(560, 488, 322, 38);
    ctx.fillStyle = '#fde68a'; ctx.font = '11px sans-serif';
    ctx.fillText('赃物 ¥' + P.carried.val + ' · 负重 ' + P.carried.wt + '/' + capWeight() +
      ' · 必需 ' + openedRequired() + '/' + requiredCount(), 570, 504);
    ctx.fillStyle = '#4ade80'; ctx.fillRect(564, 514, Math.min(310, P.carried.wt / capWeight() * 310), 6);
    parts = parts.filter(function (p) { return p.life > 0; });
    parts.forEach(function (p) {
      p.life -= .03; p.x += p.vx * .02; p.y += p.vy * .02;
      ctx.globalAlpha = clamp(p.life, 0, 1); ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.3); ctx.fill();
    });
    ctx.globalAlpha = 1;
    floats = floats.filter(function (f) { return f.life > 0; });
    floats.forEach(function (f) {
      f.life -= .02; f.y -= .6;
      ctx.globalAlpha = clamp(f.life, 0, 1); ctx.fillStyle = f.c;
      ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(f.t, f.x, f.y);
    });
    ctx.globalAlpha = 1; ctx.textAlign = 'left';
  }
  function loop(ts) {
    var dt = last ? Math.min(.08, (ts - last) / 1000) : 0;
    last = ts; t0 += dt; uiT -= dt;
    tick(dt); draw();
    raf = requestAnimationFrame(loop);
  }

  function renderHud() {
    if (!S) return;
    var P = S.P;
    $('score').textContent = S.score;
    $('best').textContent = window.YG ? (YG.best(ID) || '--') : S.score;
    $('extra').textContent = Math.max(0, Math.ceil(S.timeLeft)) + 's · ' + openedRequired() + '/' + requiredCount() + '件';
    $('stageTag').textContent = '第 ' + S.stage + '/' + STAGES + ' 关';
    $('hudline').textContent = '第 ' + S.stage + ' 关 · 剩余 ' + Math.ceil(S.timeLeft) + 's · 警戒 ' + Math.round(S.alert) +
      '% · 赃物 ¥' + P.carried.val + ' · 负重 ' + P.carried.wt + '/' + capWeight() +
      ' · 必需 ' + openedRequired() + '/' + requiredCount() + (P.cloak > 0 ? ' · 🧥隐身' : '') + (P.hidden ? ' · 🕶️屏息' : '');
    $('modeBtn').textContent = P.sprint ? '🏃 疾行中' : (P.crouch ? '👣 潜行中' : '🚶 常速');
    $('hideBtn').textContent = P.hidden ? '🕶️ 屏息中' : '🕶️ 贴柜屏息';
  }
  function renderPanel() {
    if (!S) return;
    var body = $('panelBody'); if (!body) return;
    var P = S.P, h = '';
    if (tab === 'gear') {
      h += '<div class="sec-t">当前金库 · 第 ' + S.stage + ' 关' + (S.stage === STAGES ? '「镇库金龙」' : '') + '</div>';
      h += '<div class="card"><div class="ct"><b>必需赃物 ' + openedRequired() + '/' + requiredCount() + '</b>' +
        '<span class="cheap">携带 ¥' + P.carried.val + ' · 负重 ' + P.carried.wt + '/' + capWeight() + '</span></div>' +
        '<div class="mu">警戒 ' + Math.round(S.alert) + '% · 警报 ' + P.alarms + '/3 · 被擒 ' + P.caught + '/3 · 累计入账 ¥' + S.bank + '</div></div>';
      h += '<div class="sec-t">夜行道具（按 1~4 使用）</div>';
      ITEMS.forEach(function (it, i) {
        h += '<div class="card"><div class="ct"><b>' + (i + 1) + '. ' + it.i + ' ' + it.n + ' ×' + S.items[it.k] + '</b>' +
          '<button class="mini go" data-act="use" data-k="' + it.k + '"' + (S.items[it.k] ? '' : ' disabled') + '>使用</button></div>' +
          '<div class="mu">' + it.d + ' · 黑市 ' + it.cost + '★</div></div>';
      });
      h += '<div class="rowbtn"><button class="mini dull" data-act="drop">🎒 弃赃减重（Q）</button></div>';
    } else if (tab === 'shop') {
      h += '<div class="sec-t">黑市装备 · 可用星章 ' + S.starBank + '★（累计 ' + S.stars + '★）</div>';
      UPS.forEach(function (u) {
        var lv = S.up[u.k], max = lv >= u.max, c = max ? 0 : u.cost[lv];
        h += '<div class="card"><div class="ct"><b>' + u.i + ' ' + u.n + ' Lv.' + lv + '/' + u.max + '</b>' +
          '<button class="mini go" data-act="buyup" data-k="' + u.k + '"' + (max ? ' disabled' : '') + '>' +
          (max ? '已满级' : c + '★') + '</button></div><div class="mu">' + u.d + '</div></div>';
      });
      h += '<div class="sec-t">道具补货</div>';
      ITEMS.forEach(function (it) {
        h += '<div class="card"><div class="ct"><b>' + it.i + ' ' + it.n + '</b>' +
          '<button class="mini" data-act="buyitem" data-k="' + it.k + '">' + it.cost + '★ 补货</button></div>' +
          '<div class="mu">' + it.d + ' · 当前 ' + S.items[it.k] + ' 枚</div></div>';
      });
    } else if (tab === 'ach') {
      h += '<div class="sec-t">成就图鉴 · ' + Object.keys(S.ach).filter(function (k) { return S.ach[k]; }).length + ' / ' + ACHV.length + '</div><div class="achgrid">';
      ACHV.forEach(function (a) {
        h += '<div class="ach ' + (S.ach[a.k] ? 'got' : '') + '"><b>' + (S.ach[a.k] ? '🏅' : '🔒') + '</b><span>' + a.n + '</span><small>' + a.d + '</small></div>';
      });
      h += '</div><p class="mu">累计卷走 ¥' + S.bank + ' · 使用道具 ' + S.itemUsed + ' 次</p>';
    }
    body.innerHTML = h;
    $('log').innerHTML = S.logs.slice(0, 14).map(function (x) { return '<div>' + x + '</div>'; }).join('');
  }
  function renderAll() { renderHud(); renderPanel(); }
  function bind() {
    $('ovAgain').addEventListener('click', overlayAction);
    $('newBtn').addEventListener('click', function () { startGame(false); });
    $('actBtn').addEventListener('mousedown', function () { keys.e = true; });
    $('actBtn').addEventListener('mouseup', function () { keys.e = false; });
    $('actBtn').addEventListener('mouseleave', function () { keys.e = false; });
    $('actBtn').addEventListener('touchstart', function (e) { e.preventDefault(); keys.e = true; }, { passive: false });
    $('actBtn').addEventListener('touchend', function () { keys.e = false; });
    $('modeBtn').addEventListener('click', function () {
      if (!S || S.phase !== 'play') return;
      S.P.sprint = !S.P.sprint; keys.shift = S.P.sprint; S.P.crouch = !S.P.sprint; renderAll();
    });
    $('hideBtn').addEventListener('click', function () {
      if (!S || S.phase !== 'play') return;
      keys.h = !keys.h; renderAll();
    });
    $('panelTabs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-tab]'); if (!b) return;
      tab = b.getAttribute('data-tab');
      Array.prototype.forEach.call($('panelTabs').children, function (x) { x.classList.toggle('active', x === b); });
      renderPanel();
    });
    $('panelBody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b) return;
      var a = b.getAttribute('data-act'), k = b.getAttribute('data-k');
      if (a === 'use') useItem(k);
      else if (a === 'buyitem') buyItem(k);
      else if (a === 'buyup') buyUp(k);
      else if (a === 'drop') dropLoot();
    });
    cv.addEventListener('click', function (e) {
      if (!S || S.phase !== 'play') return;
      var box = cv.getBoundingClientRect();
      var x = (e.clientX - box.left) * (W / box.width), y = (e.clientY - box.top) * (H / box.height);
      S.dest = { x: clamp(x, PX + 14, PX + PW - 14), y: clamp(y, PY + 14, PY + PH - 14) };
      keys.h = false;
    });
    document.addEventListener('keydown', function (e) {
      if (!S) return;
      if (e.repeat && (e.key === 'c' || e.key === 'C' || e.key === 'h' || e.key === 'H' || (e.key >= '1' && e.key <= '4'))) return;
      if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') keys.up = true;
      else if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') keys.down = true;
      else if (e.key === 'a' || e.key === 'A' || e.key === 'ArrowLeft') keys.left = true;
      else if (e.key === 'd' || e.key === 'D' || e.key === 'ArrowRight') keys.right = true;
      else if (e.key === 'Shift') keys.shift = true;
      else if (e.key === 'c' || e.key === 'C') S.P.crouch = !S.P.crouch;
      else if (e.key === 'h' || e.key === 'H') keys.h = !keys.h;
      else if (e.key === 'e' || e.key === 'E' || e.code === 'Space') { e.preventDefault(); keys.e = true; }
      else if (e.key === 'q' || e.key === 'Q') dropLoot();
      else if (e.key >= '1' && e.key <= '4') useItem(ITEMS[+e.key - 1].k);
    });
    document.addEventListener('keyup', function (e) {
      if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') keys.up = false;
      else if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') keys.down = false;
      else if (e.key === 'a' || e.key === 'A' || e.key === 'ArrowLeft') keys.left = false;
      else if (e.key === 'd' || e.key === 'D' || e.key === 'ArrowRight') keys.right = false;
      else if (e.key === 'Shift') keys.shift = false;
      else if (e.key === 'e' || e.key === 'E' || e.code === 'Space') keys.e = false;
    });
  }
  function init() {
    cv = $('cv'); ctx = cv.getContext('2d');
    var r = loadRun();
    if (r && r.stage > 1) {
      $('ovText').textContent = '检测到第 ' + r.stage + ' 关的潜入存档（' + r.score + ' 分 / ' + (r.stars || 0) +
        '★ / ¥' + (r.bank || 0) + '），点「潜入第一重金库」继续，或点「重开十一关」从头挑战。';
      $('ovAgain').textContent = '继续第 ' + r.stage + ' 关';
    }
    S = fresh(loadAch(), null);
    S.P = { x: SPAWN.x, y: SPAWN.y, crouch: true, sprint: false, hidden: false, cloak: 0,
      caught: 0, alarms: 0, carried: { val: 0, wt: 0, n: 0 }, noiseT: 0, pickT: 0, pickStart: 0 };
    addScore(0); renderAll(); bind();
    raf = requestAnimationFrame(loop);
  }
  init();
})();
