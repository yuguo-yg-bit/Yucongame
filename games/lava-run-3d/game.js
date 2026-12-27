/* 熔岩浮岛 · 逃生工坊：上涨熔岩 / 塌陷与喷火浮台 / 上下层路线 / 机关解谜 / 巨兽 BOSS */
(function () {
  'use strict';
  var ID = 'lava-run-3d';
  var $ = function (id) { return document.getElementById(id); };
  var W = 900, H = 460, STAGES = 10, ACH_KEY = 'yuconfin_ach_' + ID;

  var STAGE_NAMES = [
    '黑岩浅滩', '裂纹古道', '喷气峡谷', '石桥断口', '移动浮岛',
    '风蚀长廊', '熔瀑断层', '双岔绝壁', '岩浆之喉', '巨兽追击 · 封印三塔'
  ];
  var GEAR = [
    { k: 'ice', n: '冰晶箱', i: '🧊', cost: 18, d: '免疫一次烫伤，熔岩 5 秒减速' },
    { k: 'sand', n: '时砂瓶', i: '⏳', cost: 22, d: '6 秒内世界时间缓流 50%' },
    { k: 'mag', n: '磁石', i: '🧲', cost: 15, d: '10 秒内自动吸附附近火晶' }
  ];
  var UPGRADES = [
    { k: 'jump', n: '弹跳靴', d: '每级跳跃初速 +9%，跨断层更从容', max: 3, cost: [18, 34, 55] },
    { k: 'double', n: '二段跃', d: '解锁空中二次跳跃', max: 1, cost: [45] },
    { k: 'boots', n: '冰纹护足', d: '每级烫伤免疫 +1 次，踩熔岩减速更久', max: 2, cost: [26, 48] },
    { k: 'shield', n: '熔岩护盾', d: '每段开始获得护盾层数，抵挡一次落岩', max: 2, cost: [32, 62] },
    { k: 'magnet', n: '火晶磁吸', d: '每级常驻吸附半径 +55px', max: 3, cost: [20, 38, 60] },
    { k: 'slow', n: '时砂调控', d: '每级时砂缓流 +1.5 秒，熔岩基础速度 −8%', max: 2, cost: [30, 55] }
  ];
  var ACHV = [
    { k: 'first', n: '第一跃', d: '完成第 1 段逃生' },
    { k: 'risk', n: '险中求晶', d: '在下层捷径一次拾取 ≥5 颗火晶' },
    { k: 'noburn', n: '零烫伤', d: '无伤完成任意一段' },
    { k: 'mech', n: '机关大师', d: '累计启动 5 座机关' },
    { k: 'combo8', n: '炽热连击', d: '火晶连拾达到 8 颗' },
    { k: 'cryst60', n: '满载火晶', d: '持有火晶 ≥60' },
    { k: 'stage5', n: '穿越断层', d: '抵达第 5 段' },
    { k: 'stage9', n: '岩浆之喉', d: '抵达第 9 段' },
    { k: 'star15', n: '赤炎行者', d: '累计获得 15 星' },
    { k: 'boss', n: '封印三塔', d: '启动三座封印塔并甩开熔岩巨兽' }
  ];

  var S = null, raf = 0, last = 0, toastT = 0, uiT = 0, tab = 'up';
  var keys = {}, floats = [], parts = [], shake = 0;
  var cv, ctx;

  function sfx(k) {
    try {
      if (k === 'good') YG.good();
      else if (k === 'bad') YG.bad();
      else if (k === 'jump') YG.tone(420, .09, 'triangle', .05);
      else if (k === 'land') YG.tone(150, .06, 'sine', .04);
      else if (k === 'bell') {
        YG.tone(523, .16, 'triangle', .07);
        setTimeout(function () { YG.tone(784, .28, 'triangle', .06); }, 110);
      } else if (k === 'boom') {
        YG.tone(110, .28, 'sawtooth', .08);
        setTimeout(function () { YG.tone(75, .3, 'sawtooth', .06); }, 90);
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
  function floatTxt(x, y, t, c) { floats.push({ x: x, y: y, t: t, c: c || '#fdba74', life: 1.2 }); }
  function rng(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function dist(ax, ay, bx, by) { return Math.hypot(ax - bx, ay - by); }
  function jumpV() { return -445 * (1 + S.up.jump * .09); }
  function lavaSpeed() { return (6 + S.stage * 1.6) * Math.pow(.92, S.up.slow); }
  function magRadius() { return 25 + S.up.magnet * 55; }

  function newGame() {
    var savedAch = {};
    try { savedAch = JSON.parse(localStorage.getItem(ACH_KEY) || '{}') || {}; } catch (e) { savedAch = {}; }
    S = {
      stage: 1, score: 0, crystals: 0, stars: 0, ach: savedAch,
      gear: { ice: 1, sand: 1, mag: 1 },
      up: { jump: 0, double: 0, boots: 0, shield: 0, magnet: 0, slow: 0 },
      mechN: 0, logs: [], running: false, phase: 'intro', endReason: ''
    };
    $('score').textContent = '0';
    $('best').textContent = YG.best(ID) || '--';
    buildStage(1);
    showOverlay('🌋 熔岩浮岛 · 逃生工坊',
      '岩浆正在上涨，向右突围！上层高台安全、下层捷径火晶多但会塌陷喷火。扳动机关、收集火晶强化装备，第 10 段边跑边启动三座封印塔甩开巨兽。<br><br>' +
      '成就 ' + Object.keys(S.ach).length + '/' + ACHV.length + ' · 历史最佳 ' + (YG.best(ID) || 0),
      '开始逃生', function () { S.running = true; S.phase = 'play'; hideOverlay(); log('踏入 <b>第 1 段 · ' + STAGE_NAMES[0] + '</b>'); });
  }

  function buildStage(stage) {
    var r = rng(stage * 6151 + 911);
    var isBoss = stage === STAGES;
    S.stage = stage;
    S.len = isBoss ? 3300 : (2050 + stage * 150);
    S.plats = []; S.gems = []; S.vents = []; S.switches = []; S.winds = []; S.towers = [];
    S.rise = isBoss ? 55 : 35;
    S.time = 0; S.limit = isBoss ? 90 : 75;
    S.lives = 2; S.shield = S.up.shield; S.bootsLeft = S.up.boots;
    S.iceBuff = 0; S.slowT = 0; S.magT = 0; S.lowerT = 0; S.bridgePlat = null;
    S.combo = 0; S.bestCombo = 0; S.hotT = 0; S.stageGems = 0; S.stageGemN = 0;
    S.burns = 0; S.usedMech = 0; S.checkX = 70;
    S.p = { x: 70, y: 320, vx: 0, vy: 0, onGround: false, jumps: 0, inv: 0, trail: [] };
    S.camX = 0; S.beastX = -260; S.towersDone = 0; S.portalOpen = !isBoss;

    // 起点平台与主路径
    S.plats.push({ x: 0, y: 370, w: 260, h: 22, kind: 'solid' });
    var x = 260, baseY = 370, idx = 0;
    while (x < S.len - 280) {
      var gap = 78 + Math.floor(r() * Math.min(68, 22 + stage * 5));
      var pw = 130 + Math.floor(r() * 85);
      var ny = 320 + Math.floor(r() * 76);
      var kind = 'solid';
      if (stage >= 2 && idx % 3 === 1) kind = 'crack';
      if (stage >= 5 && idx % 4 === 2) kind = 'move';
      S.plats.push({
        x: x + gap, y: ny, w: pw, h: 20, kind: kind,
        crackT: -1, collapsed: false, baseX: x + gap, baseY: ny,
        moveAmp: 45 + r() * 35, movePhase: r() * 6, moveSpd: .9 + r() * .5
      });
      // 上层高台（安全绕远、稀有火晶）
      if (idx % 2 === 0 && stage >= 1) {
        var uy = Math.max(150, ny - 115 - r() * 35);
        S.plats.push({ x: x + gap + 10, y: uy, w: Math.min(170, pw), h: 16, kind: 'solid', upper: true,
          baseX: x + gap + 10, baseY: uy, crackT: -1, collapsed: false, movePhase: 0, moveSpd: 0, moveAmp: 0 });
        S.gems.push({ x: x + gap + 10 + pw * .35, y: uy - 24, val: 25, rare: true, got: false });
        S.gems.push({ x: x + gap + 10 + pw * .7, y: uy - 24, val: 25, rare: true, got: false });
      }
      // 下层捷径（近熔岩、普通火晶多）
      if (stage >= 3 && idx % 2 === 1 && ny < 385) {
        var ly = Math.min(415, ny + 45);
        S.plats.push({ x: x + gap + 15, y: ly, w: pw - 20, h: 14, kind: 'crack', lower: true,
          baseX: x + gap + 15, baseY: ly, crackT: -1, collapsed: false, movePhase: 0, moveSpd: 0, moveAmp: 0 });
        S.gems.push({ x: x + gap + 35, y: ly - 20, val: 10, rare: false, lower: true, got: false });
        S.gems.push({ x: x + gap + 75, y: ly - 20, val: 10, rare: false, lower: true, got: false });
      }
      // 主路火晶
      S.gems.push({ x: x + gap + pw * .5, y: ny - 26, val: 10, rare: false, lower: (kind === 'crack'), got: false });
      // 喷气孔
      if (stage >= 3 && idx % 3 === 0) {
        S.vents.push({ x: x + gap + pw * .7, y: ny, period: 3.1 + r() * 1.1, phase: r() * 4 });
      }
      // 逆风带
      if (stage >= 5 && idx % 3 === 1) {
        S.winds.push({ x: x + gap - 20, y: 120, w: pw + 60, h: 230, force: -140 });
      }
      // 机关
      if (idx % 3 === 2) {
        var kinds = ['lower', 'bridge', 'ice', 'sand', 'mag'];
        S.switches.push({ x: x + gap + pw * .5, y: ny - 22, kind: kinds[Math.floor(r() * kinds.length)], used: false });
      }
      x = x + gap + pw; baseY = ny; idx++;
    }
    S.plats.push({ x: S.len - 230, y: 360, w: 230, h: 22, kind: 'solid', baseX: S.len - 230, baseY: 360,
      crackT: -1, collapsed: false, movePhase: 0, moveSpd: 0, moveAmp: 0 });
    S.gems.push({ x: 208, y: 344, val: 10, rare: false, got: false });
    S.exit = { x: S.len - 70, y: 320 };
    // BOSS 封印塔
    if (isBoss) {
      S.towers = [900, 1780, 2620].map(function (tx) { return { x: tx, y: 340, done: false }; });
    }
    S.stageGemN = S.gems.length;
    $('lv').textContent = stage + '/' + STAGES;
    $('missionHint').textContent = '0/' + S.stageGemN + ' 火晶';
  }

  function activateSwitch(sw) {
    sw.used = true; S.usedMech++;
    if (S.usedMech >= 5) ach('mech');
    var msg = '';
    if (sw.kind === 'lower') {
      S.rise = Math.max(18, S.rise - 95); S.lowerT = 4;
      msg = '⬇️ 降岩闸开启：熔岩回落并暂停 4 秒';
    } else if (sw.kind === 'bridge') {
      var bx = sw.x + 40;
      S.bridgePlat = { x: bx, y: sw.y + 10, w: 185, h: 14, kind: 'bridge', baseX: bx, baseY: sw.y + 10,
        crackT: -1, collapsed: false, movePhase: 0, moveSpd: 0, moveAmp: 0, life: 7 };
      msg = '🌉 石桥升起：临时桥面维持 7 秒';
    } else if (sw.kind === 'ice') {
      S.iceBuff = 6;
      msg = '🧊 冰晶补给：免疫一次烫伤，熔岩减速';
    } else if (sw.kind === 'sand') {
      S.slowT = 6 + S.up.slow * 1.5;
      msg = '⏳ 时砂缓流：世界减速 6 秒';
    } else {
      S.magT = 10;
      msg = '🧲 磁石启动：10 秒内吸附火晶';
    }
    toast(msg); floatTxt(sw.x, sw.y - 20, '机关!', '#facc15'); log('⚙️ ' + msg);
    addScore(20); sfx('good');
  }
  function useGear(k) {
    if (!S || !S.running || S.phase !== 'play') return;
    if ((S.gear[k] || 0) <= 0) { toast('该道具已用完'); sfx('bad'); return; }
    S.gear[k]--;
    if (k === 'ice') { S.iceBuff = 6; toast('🧊 冰晶箱：免疫一次烫伤'); }
    else if (k === 'sand') { S.slowT = 6 + S.up.slow * 1.5; toast('⏳ 时砂瓶：世界时间缓流'); }
    else { S.magT = 10; toast('🧲 磁石：吸附附近火晶'); }
    sfx('good'); renderUI();
  }
  function buyGear(k) {
    var g = GEAR.filter(function (x) { return x.k === k; })[0];
    if (S.gear[k] >= 5 || S.crystals < g.cost) { sfx('bad'); return; }
    S.crystals -= g.cost; S.gear[k]++;
    toast('🎒 补给 ' + g.n + ' ×1'); sfx('click'); renderUI();
  }
  function upgrade(k) {
    var u = UPGRADES.filter(function (x) { return x.k === k; })[0];
    var lv = S.up[k], cost = lv < u.max ? u.cost[lv] : 0;
    if (lv >= u.max || S.crystals < cost) { sfx('bad'); return; }
    S.crystals -= cost; S.up[k]++;
    log('🔧 强化 <b>' + u.n + ' Lv' + S.up[k] + '</b>');
    toast('🔧 ' + u.n + ' → Lv' + S.up[k]); sfx('bell'); renderUI();
  }

  function hurt(byLava) {
    var p = S.p;
    if (p.inv > 0) return;
    if (byLava && S.shield > 0) {
      S.shield--;
      p.inv = 1.6; p.vy = -420; p.y = Math.min(p.y, H - S.rise - 40);
      S.rise = Math.max(18, S.rise - 55);
      shake = .25; toast('🛡️ 熔岩护盾抵挡一次落岩'); floatTxt(p.x, p.y - 26, '格挡!', '#7dd3fc');
      sfx('good'); return;
    }
    if (!byLava && S.iceBuff > 0) {
      S.iceBuff = 0; p.inv = 1.1;
      toast('🧊 冰晶箱吸收了这次烫伤'); floatTxt(p.x, p.y - 26, '冰封!', '#7dd3fc');
      sfx('good'); return;
    }
    if (!byLava && S.bootsLeft > 0) {
      S.bootsLeft--; p.inv = 1.2;
      toast('🥾 冰纹护足抵挡烫伤（本段剩余 ' + S.bootsLeft + ' 次）'); sfx('good'); return;
    }
    S.lives--; S.burns++; S.combo = 0; S.hotT = 0;
    shake = .4; sfx('boom');
    var lost = Math.round(S.crystals * .3);
    S.crystals = Math.max(0, S.crystals - lost);
    if (byLava) {
      p.x = S.checkX; p.y = 280; p.vx = 0; p.vy = 0; p.inv = 2;
      S.rise = Math.max(18, S.rise - 65);
      toast('🔥 落入熔岩！生命 ' + S.lives + '，损失 ' + lost + ' 火晶');
      log('🔥 落入熔岩，损失 <b>' + lost + '</b> 火晶');
    } else {
      p.inv = 1.8; p.vy = -260;
      toast('💥 被喷火灼伤！生命 ' + S.lives + '，损失 ' + lost + ' 火晶');
    }
    if (S.lives <= 0) finishStage(false, byLava ? '被熔岩吞没' : '烫伤过重');
  }

  function finishStage(win, reason) {
    if (!S.running) return;
    S.running = false; S.phase = 'end';
    var stars = 0, bonus = 0;
    if (win) {
      var noBurn = S.burns === 0;
      var goodCollect = S.stageGemN > 0 && S.stageGems >= S.stageGemN * .6;
      stars = 1 + (noBurn ? 1 : 0) + (goodCollect ? 1 : 0);
      bonus = 150 + stars * 60 + (noBurn ? 90 : 0) + Math.round(Math.max(0, S.limit - S.time) * 3);
      addScore(bonus);
      S.stars += stars;
      S.gear.ice = Math.min(5, S.gear.ice + 1);
      S.gear.sand = Math.min(5, S.gear.sand + 1);
      if (S.stage === 1) ach('first');
      if (noBurn) ach('noburn');
      if (S.stars >= 15) ach('star15');
      if (S.stage >= 5) ach('stage5');
      if (S.stage >= 9) ach('stage9');
      if (S.stage === STAGES) { ach('boss'); S.phase = 'win'; }
      log('✅ <b>第 ' + S.stage + ' 段脱险</b> · ' + stars + '★ · 奖励 ' + bonus + ' 分');
      sfx('bell');
    } else {
      S.crystals = Math.max(0, Math.round(S.crystals * .9));
      log('❌ <b>第 ' + S.stage + ' 段失败</b> · ' + (reason || '撤离中止'));
      sfx('bad');
    }
    var title = win ? (S.stage === STAGES ? '🏆 赤炎谷生还者' : '✅ 第 ' + S.stage + ' 段脱险') : '⚠️ 逃生失败';
    var text = win
      ? '用时 ' + S.time.toFixed(1) + ' 秒 · 火晶 ' + S.stageGems + '/' + S.stageGemN +
        ' · 烫伤 ' + S.burns + ' 次<br>获得 ' + stars + '★ · 奖励 ' + bonus + ' 分 · 持有火晶 ' + S.crystals +
        (S.stage === STAGES ? '<br><br>三座封印塔启动，熔岩巨兽被封回地心！' : '<br>用火晶强化装备、补给道具，再闯下一段。')
      : (reason || '撤离中止') + '<br>推进 ' + Math.round(S.checkX) + '/' + S.len + ' · 火晶 ' + S.stageGems + '/' + S.stageGemN +
        ' · 最高连击 ' + S.bestCombo + '<br>装备与星级保留，可立即重试本段。';
    var btn = win ? (S.stage === STAGES ? '重开逃生' : '进入第 ' + (S.stage + 1) + ' 段') : '重试第 ' + S.stage + ' 段';
    showOverlay(title, text, btn, function () {
      if (win && S.stage < STAGES) buildStage(S.stage + 1);
      else if (win && S.stage === STAGES) { newGame(); return; }
      else buildStage(S.stage);
      S.running = true; S.phase = 'play'; hideOverlay();
      log('踏入 <b>第 ' + S.stage + ' 段 · ' + STAGE_NAMES[S.stage - 1] + '</b>');
    });
    renderUI();
  }

  function tick(dt) {
    if (!S || !S.running) return;
    var slowF = S.slowT > 0 ? .5 : 1;
    var wdt = dt * slowF;
    S.time += wdt;
    S.iceBuff = Math.max(0, S.iceBuff - wdt);
    S.slowT = Math.max(0, S.slowT - dt);
    S.magT = Math.max(0, S.magT - wdt);
    S.lowerT = Math.max(0, S.lowerT - wdt);
    S.hotT = Math.max(0, S.hotT - wdt);
    shake = Math.max(0, shake - dt);

    // 熔岩上涨
    if (S.lowerT <= 0) {
      var ls = lavaSpeed() * (S.iceBuff > 0 ? .5 : 1);
      S.rise = Math.min(H - 60, S.rise + ls * wdt);
    }
    if (S.stage === STAGES && S.time >= S.limit) { finishStage(false, '巨兽追上，90 秒逃生时限已到'); return; }

    // 平台动态更新
    for (var i = 0; i < S.plats.length; i++) {
      var pl = S.plats[i];
      if (pl.kind === 'move') {
        pl.x = pl.baseX + Math.sin(S.time * pl.moveSpd + pl.movePhase) * pl.moveAmp;
      }
      if (pl.kind === 'crack' && pl.crackT >= 0 && !pl.collapsed) {
        pl.crackT -= wdt;
        if (pl.crackT <= 0) { pl.collapsed = true; shake = Math.max(shake, .12); sfx('boom'); }
      }
    }
    if (S.bridgePlat) {
      S.bridgePlat.life -= wdt;
      if (S.bridgePlat.life <= 0) S.bridgePlat = null;
    }

    var p = S.p;
    p.inv = Math.max(0, p.inv - dt);
    var ax = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    var maxV = 245;
    p.vx += ax * 1350 * dt;
    if (!ax) p.vx *= Math.pow(.001, dt);
    p.vx = Math.max(-maxV, Math.min(maxV, p.vx));
    // 逆风带
    for (var wi = 0; wi < S.winds.length; wi++) {
      var wd = S.winds[wi];
      if (p.x > wd.x && p.x < wd.x + wd.w && p.y > wd.y && p.y < wd.y + wd.h && !p.onGround) {
        p.vx += wd.force * dt;
      }
    }
    var prevY = p.y, prevBottom = p.y + 20;
    p.vy += 980 * dt;
    p.x = Math.max(18, Math.min(S.len - 18, p.x + p.vx * wdt));
    p.y += p.vy * dt;
    p.onGround = false;

    var allPlats = S.plats.concat(S.bridgePlat ? [S.bridgePlat] : []);
    if (p.vy >= 0) {
      for (var j = 0; j < allPlats.length; j++) {
        var q = allPlats[j];
        if (q.collapsed) continue;
        if (p.x + 12 > q.x && p.x - 12 < q.x + q.w && prevBottom <= q.y + 8 && p.y + 20 >= q.y) {
          p.y = q.y - 20; p.vy = 0; p.onGround = true; p.jumps = 0;
          if (q.kind === 'move') p.x += Math.cos(S.time * q.moveSpd + q.movePhase) * q.moveAmp * q.moveSpd * dt;
          if (q.kind === 'crack' && q.crackT < 0 && !q.lower) q.crackT = .9;
          if (q.kind === 'crack' && q.crackT < 0 && q.lower) q.crackT = .55;
          if (!q.upper && !q.lower) S.checkX = Math.max(S.checkX, q.x + 10);
          if (!q.upper) S.lastLower = true; else S.lastLower = false;
          break;
        }
      }
    }
    if (p.y > H + 40) { hurt(true); if (!S.running) return; }
    // 熔岩触碰
    if (p.y + 18 >= H - S.rise) { hurt(true); if (!S.running) return; }

    // 喷气孔
    for (var vi = 0; vi < S.vents.length; vi++) {
      var v = S.vents[vi];
      var ph = (S.time + v.phase) % v.period;
      v.warn = ph < .75; v.fire = ph >= .75 && ph < 1.9;
      if (v.fire && Math.abs(p.x - v.x) < 19 && p.y + 20 > v.y - 130 && p.y < v.y + 4) {
        hurt(false); if (!S.running) return;
      }
    }
    // 机关触碰与交互
    for (var si = 0; si < S.switches.length; si++) {
      var sw = S.switches[si];
      if (!sw.used && Math.abs(p.x - sw.x) < 22 && Math.abs(p.y - sw.y) < 34) activateSwitch(sw);
    }
    // BOSS 塔与巨兽
    if (S.stage === STAGES) {
      for (var ti = 0; ti < S.towers.length; ti++) {
        var tw = S.towers[ti];
        if (!tw.done && Math.abs(p.x - tw.x) < 34 && (keys.e || Math.abs(p.y - tw.y) < 40)) {
          tw.done = true; S.towersDone++;
          addScore(90); S.crystals += 6;
          toast('🔒 封印塔 ' + S.towersDone + '/3 已启动！'); floatTxt(tw.x, tw.y - 45, '封印 +90', '#facc15');
          sfx('bell');
          if (S.towersDone === 3) { S.portalOpen = true; log('🔓 三塔全启，传送门已开放，快向右逃！'); }
        }
      }
      S.beastX = Math.max(S.beastX, p.x - 420);
      S.beastX += (2.8 + (S.towersDone === 3 ? 1.2 : 0)) * wdt;
      if (S.beastX >= p.x - 12) { finishStage(false, '被熔岩巨兽追上'); return; }
    }
    // 火晶拾取
    var pullR = magRadius() + (S.magT > 0 ? 145 : 0);
    for (var gi = 0; gi < S.gems.length; gi++) {
      var g = S.gems[gi];
      if (g.got) continue;
      var d = dist(p.x, p.y, g.x, g.y);
      if (d < pullR && (S.up.magnet > 0 || S.magT > 0)) {
        g.x += (p.x - g.x) * Math.min(1, dt * 7);
        g.y += (p.y - g.y) * Math.min(1, dt * 7);
      }
      if (d < 22) {
        g.got = true; S.stageGems++;
        S.combo++; S.bestCombo = Math.max(S.bestCombo, S.combo);
        if (S.combo >= 5) S.hotT = 8;
        var pts = g.val * (S.hotT > 0 ? 1.5 : 1);
        addScore(pts);
        S.crystals += g.rare ? 3 : 1;
        floatTxt(g.x, g.y - 12, '+' + Math.round(pts), g.rare ? '#fde68a' : '#fdba74');
        if (g.lower && S.combo >= 5) ach('risk');
        if (S.combo >= 8) ach('combo8');
        if (S.crystals >= 60) ach('cryst60');
        if (S.combo % 4 === 0) sfx('good');
      }
    }
    // 抵达终点
    if (p.x >= S.exit.x && S.portalOpen) { finishStage(true); return; }
    // 拖尾与飘字
    p.trail.push({ x: p.x, y: p.y + 10, life: .3 });
    if (p.trail.length > 14) p.trail.shift();
    p.trail.forEach(function (t) { t.life -= dt; });
    p.trail = p.trail.filter(function (t) { return t.life > 0; });
    floats.forEach(function (f) { f.life -= dt; f.y -= 26 * dt; });
    floats = floats.filter(function (f) { return f.life > 0; });

    S.camX = Math.max(0, Math.min(S.len - W, p.x - 270));
    uiT += dt;
    if (uiT > .12) { uiT = 0; renderUI(); }
  }

  function renderCanvas() {
    ctx.save();
    if (shake > 0) ctx.translate((Math.random() - .5) * 8, (Math.random() - .5) * 8);
    ctx.clearRect(-10, -10, W + 20, H + 20);
    // 火山天空
    var sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#1b0a0e'); sky.addColorStop(.55, '#3b120e'); sky.addColorStop(1, '#7c1d0c');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    // 远景山影（视差）
    ctx.fillStyle = 'rgba(20,6,8,.65)';
    for (var m = 0; m < 8; m++) {
      var mx = ((m * 240 - S.camX * .25) % (W + 480) + W + 480) % (W + 480) - 240;
      ctx.beginPath(); ctx.moveTo(mx, 300); ctx.lineTo(mx + 110, 130 + (m % 3) * 35);
      ctx.lineTo(mx + 240, 300); ctx.closePath(); ctx.fill();
    }
    // 逆风带
    S.winds.forEach(function (wd) {
      var sx = wd.x - S.camX;
      if (sx + wd.w < 0 || sx > W) return;
      ctx.fillStyle = 'rgba(251,146,60,.07)'; ctx.fillRect(sx, wd.y, wd.w, wd.h);
      ctx.strokeStyle = 'rgba(251,146,60,.35)'; ctx.lineWidth = 1;
      for (var k = 0; k < 4; k++) {
        var yy = wd.y + 30 + k * 52;
        ctx.beginPath(); ctx.moveTo(sx + wd.w, yy);
        ctx.lineTo(sx + 20, yy); ctx.stroke();
      }
    });
    // 平台
    var allPlats = S.plats.concat(S.bridgePlat ? [S.bridgePlat] : []);
    for (var i = 0; i < allPlats.length; i++) {
      var pl = allPlats[i];
      var sx = pl.x - S.camX;
      if (sx + pl.w < -20 || sx > W + 20 || pl.collapsed) continue;
      var jit = (pl.kind === 'crack' && pl.crackT >= 0) ? (Math.random() - .5) * 4 : 0;
      ctx.fillStyle = pl.kind === 'bridge' ? '#b45309' : (pl.upper ? '#44403c' : '#292524');
      ctx.fillRect(sx + jit, pl.y, pl.w, pl.h);
      ctx.strokeStyle = pl.kind === 'crack' ? (pl.crackT >= 0 ? '#f87171' : '#fb923c') : '#57534e';
      ctx.lineWidth = 2; ctx.strokeRect(sx + jit, pl.y, pl.w, pl.h);
      if (pl.kind === 'crack') {
        ctx.strokeStyle = pl.crackT >= 0 ? '#fca5a5' : '#78350f'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(sx + pl.w * .3, pl.y); ctx.lineTo(sx + pl.w * .45, pl.y + pl.h);
        ctx.moveTo(sx + pl.w * .65, pl.y); ctx.lineTo(sx + pl.w * .55, pl.y + pl.h); ctx.stroke();
      }
      if (pl.upper) { ctx.fillStyle = '#fcd34d'; ctx.font = '10px sans-serif'; ctx.fillText('安全高台', sx + 8, pl.y - 5); }
      if (pl.lower) { ctx.fillStyle = '#fb923c'; ctx.font = '10px sans-serif'; ctx.fillText('捷径', sx + 8, pl.y - 5); }
    }
    // 喷气孔
    S.vents.forEach(function (v) {
      var sx = v.x - S.camX;
      if (sx < -30 || sx > W + 30) return;
      ctx.fillStyle = '#451a03'; ctx.fillRect(sx - 12, v.y - 8, 24, 8);
      if (v.warn) {
        ctx.fillStyle = 'rgba(248,113,113,.55)';
        ctx.fillRect(sx - 14, v.y - 115, 28, 110);
        ctx.fillStyle = '#fecaca'; ctx.font = 'bold 11px sans-serif'; ctx.fillText('!', sx - 3, v.y - 16);
      } else if (v.fire) {
        var fg = ctx.createLinearGradient(0, v.y, 0, v.y - 130);
        fg.addColorStop(0, '#fef08a'); fg.addColorStop(.5, '#f97316'); fg.addColorStop(1, 'rgba(239,68,68,0)');
        ctx.fillStyle = fg; ctx.fillRect(sx - 15, v.y - 130, 30, 130);
      }
    });
    // 机关
    S.switches.forEach(function (sw) {
      var sx = sw.x - S.camX;
      if (sx < -30 || sx > W + 30) return;
      ctx.fillStyle = sw.used ? '#4ade80' : '#facc15';
      ctx.fillRect(sx - 8, sw.y - 8, 16, 22);
      ctx.strokeStyle = '#fef3c7'; ctx.strokeRect(sx - 8, sw.y - 8, 16, 22);
      ctx.fillStyle = '#fef3c7'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
      var ic = { lower: '⬇', bridge: '🌉', ice: '❄', sand: '⏳', mag: '🧲' }[sw.kind];
      ctx.fillText(sw.used ? '✓' : ic, sx, sw.y + 6); ctx.textAlign = 'left';
    });
    // BOSS 封印塔
    S.towers.forEach(function (tw, k) {
      var sx = tw.x - S.camX;
      if (sx < -40 || sx > W + 40) return;
      ctx.fillStyle = tw.done ? '#16a34a' : '#b91c1c';
      ctx.fillRect(sx - 16, tw.y - 95, 32, 95);
      ctx.strokeStyle = tw.done ? '#86efac' : '#fca5a5'; ctx.lineWidth = 2; ctx.strokeRect(sx - 16, tw.y - 95, 32, 95);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(tw.done ? '✓' : (k + 1), sx, tw.y - 42); ctx.textAlign = 'left';
    });
    // 火晶
    S.gems.forEach(function (g) {
      if (g.got) return;
      var sx = g.x - S.camX;
      if (sx < -20 || sx > W + 20) return;
      ctx.save(); ctx.translate(sx, g.y); ctx.rotate(performance.now() / 700 + g.x);
      ctx.fillStyle = g.rare ? '#fde047' : '#fb923c';
      ctx.shadowColor = g.rare ? '#fde047' : '#fb923c'; ctx.shadowBlur = 10;
      var sz = g.rare ? 9 : 6;
      ctx.fillRect(-sz, -sz, sz * 2, sz * 2);
      ctx.restore();
    });
    // 传送石
    var ex = S.exit.x - S.camX;
    if (ex > -60 && ex < W + 60) {
      ctx.strokeStyle = S.portalOpen ? '#4ade80' : '#78716c'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(ex, S.exit.y, 30, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = S.portalOpen ? 'rgba(74,222,128,.22)' : 'rgba(120,113,108,.15)';
      ctx.beginPath(); ctx.arc(ex, S.exit.y, 28, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = S.portalOpen ? '#bbf7d0' : '#a8a29e'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(S.portalOpen ? '传送石' : '未开放', ex, S.exit.y + 4); ctx.textAlign = 'left';
    }
    // 熔岩巨兽
    if (S.stage === STAGES) {
      var bx = S.beastX - S.camX;
      if (bx > -150 && bx < W + 50) {
        ctx.fillStyle = '#450a0a';
        ctx.beginPath(); ctx.moveTo(bx - 90, H); ctx.lineTo(bx - 40, 190);
        ctx.lineTo(bx + 40, 160); ctx.lineTo(bx + 100, H); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#f87171';
        ctx.beginPath(); ctx.arc(bx + 10, 235, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fef08a'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('熔岩巨兽', bx, 145); ctx.textAlign = 'left';
      }
    }
    // 熔岩
    var ly = H - S.rise;
    var lg = ctx.createLinearGradient(0, ly, 0, H);
    lg.addColorStop(0, '#fde047'); lg.addColorStop(.18, '#f97316'); lg.addColorStop(1, '#991b1b');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, ly);
    for (var xx = 0; xx <= W; xx += 30) {
      ctx.lineTo(xx, ly + Math.sin((xx + S.camX + performance.now() / 120) / 34) * 6);
    }
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(254,240,138,.7)';
    for (var b = 0; b < 9; b++) {
      var bx2 = ((b * 137 - S.camX * .8 + performance.now() / 90) % (W + 60) + W + 60) % (W + 60) - 30;
      var by2 = ly + 18 + ((b * 29 + performance.now() / 60) % Math.max(20, S.rise - 20));
      ctx.beginPath(); ctx.arc(bx2, by2, 2 + b % 3, 0, Math.PI * 2); ctx.fill();
    }
    // 玩家拖尾
    S.p.trail.forEach(function (t) {
      ctx.fillStyle = 'rgba(254,215,170,' + Math.max(0, t.life * 1.2) + ')';
      ctx.beginPath(); ctx.arc(t.x - S.camX, t.y, 5, 0, Math.PI * 2); ctx.fill();
    });
    // 玩家
    var p = S.p, px = p.x - S.camX;
    ctx.save();
    if (p.inv > 0 && Math.floor(p.inv * 10) % 2 === 0) ctx.globalAlpha = .45;
    ctx.fillStyle = S.hotT > 0 ? '#fde047' : '#fef3c7';
    ctx.fillRect(px - 10, p.y - 2, 20, 22);
    ctx.fillStyle = '#1c1917'; ctx.fillRect(px - 4, p.y + 3, 8, 5);
    ctx.fillStyle = '#fb923c'; ctx.fillRect(px - 12, p.y - 6, 24, 5);
    ctx.restore();
    if (S.shield > 0) {
      ctx.strokeStyle = 'rgba(125,211,252,.75)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(px, p.y + 10, 20, 0, Math.PI * 2); ctx.stroke();
    }
    if (S.iceBuff > 0) {
      ctx.strokeStyle = 'rgba(186,230,253,.8)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(px, p.y + 10, 24, 0, Math.PI * 2); ctx.stroke();
    }
    // 飘字
    floats.forEach(function (f) {
      ctx.fillStyle = f.c; ctx.globalAlpha = Math.min(1, f.life * 1.4);
      ctx.font = 'bold 13px sans-serif'; ctx.fillText(f.t, f.x - S.camX - 18, f.y); ctx.globalAlpha = 1;
    });
    ctx.restore();
    // HUD 仪表
    ctx.fillStyle = 'rgba(20,6,4,.82)'; ctx.fillRect(0, 0, W, 24);
    ctx.fillStyle = '#fed7aa'; ctx.font = 'bold 11px sans-serif';
    ctx.fillText('推进 ' + Math.round(p.x) + '/' + S.len + ' · 生命 ' + '♥'.repeat(Math.max(0, S.lives)) +
      (S.shield > 0 ? ' 🛡' + S.shield : ''), 18, 16);
    ctx.fillText('熔岩距底 ' + Math.round(S.rise) + 'px · ' + Math.max(0, Math.ceil(S.limit - S.time)) + 's', 330, 16);
    if (S.combo >= 2) { ctx.fillStyle = '#fde047'; ctx.fillText('🔥 连拾 ' + S.combo + (S.hotT > 0 ? ' ×1.5' : ''), 610, 16); }
    if (S.stage === STAGES) { ctx.fillStyle = '#fca5a5'; ctx.fillText('封印塔 ' + S.towersDone + '/3', 780, 16); }
  }

  function showOverlay(title, text, btn, fn) {
    $('ovTitle').textContent = title; $('ovText').innerHTML = text;
    $('ovStat').textContent = '累计星级 ★' + S.stars + '/' + (STAGES * 3) +
      ' · 成就 ' + Object.keys(S.ach).length + '/' + ACHV.length +
      ' · 历史最佳 ' + (YG.best(ID) || 0);
    var b = $('ovAgain'); b.textContent = btn; b.onclick = fn;
    $('overlay').classList.remove('hidden');
  }
  function hideOverlay() { $('overlay').classList.add('hidden'); }

  function renderUI() {
    $('cash').textContent = S.crystals;
    $('extra').textContent = S.combo + (S.hotT > 0 ? ' ×1.5' : '');
    $('gearHint').textContent = '火晶 ' + S.crystals;
    $('achHint').textContent = '成就 ' + Object.keys(S.ach).length + '/' + ACHV.length;
    $('starHint').textContent = '★ ' + S.stars + '/' + (STAGES * 3);
    $('missionHint').textContent = S.stageGems + '/' + S.stageGemN + ' 火晶';
    $('hudline').textContent = '第 ' + S.stage + ' 段 · ' + STAGE_NAMES[S.stage - 1] +
      ' · 生命 ' + S.lives + ' · 火晶 ' + S.stageGems + '/' + S.stageGemN +
      ' · 熔岩 ' + Math.round(S.rise) + 'px' +
      (S.stage === STAGES ? ' · 封印塔 ' + S.towersDone + '/3' : '');

    $('gearBar').innerHTML = GEAR.map(function (g, i) {
      return '<button class="gbtn2" data-gear="' + g.k + '"' + (S.gear[g.k] <= 0 || !S.running ? ' disabled' : '') + '>' +
        '[' + (i + 1) + '] ' + g.i + ' ' + g.n + ' ×' + S.gear[g.k] +
        '<small>' + g.d + '</small></button>';
    }).join('');
    $('gearBar').querySelectorAll('[data-gear]').forEach(function (b) {
      b.onclick = function () { useGear(b.getAttribute('data-gear')); };
    });
    $('missionBody').innerHTML =
      '<div class="item"><div><b>本段火晶</b><small>连拾 5 颗触发炽热连击 ×1.5</small></div><b>' + S.stageGems + '/' + S.stageGemN + '</b></div>' +
      '<div class="item"><div><b>剩余生命 / 护盾</b><small>落入熔岩损失本段 30% 火晶</small></div><b>' + S.lives + ' / 🛡' + S.shield + '</b></div>' +
      '<div class="item"><div><b>机关启动</b><small>降岩闸 / 石桥闸 / 冰晶 / 时砂 / 磁石</small></div><b>' + S.usedMech + '</b></div>' +
      '<div class="item"><div><b>熔岩上涨</b><small>' + lavaSpeed().toFixed(1) + ' px/s' + (S.lowerT > 0 ? ' · 回落中' : '') + '</small></div><b>' + Math.round(S.rise) + 'px</b></div>';

    var tabs = [['up', '🔥 强化'], ['shop', '🎒 补给'], ['ach', '🏅 成就']];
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
          '<button class="mini gold" data-up="' + u.k + '"' + (lv >= u.max || S.crystals < cost ? ' disabled' : '') + '>' +
          (lv >= u.max ? '满级' : '💎' + cost) + '</button></div>';
      }).join('');
    } else if (tab === 'shop') {
      body = GEAR.map(function (g) {
        return '<div class="item"><div><b>' + g.i + ' ' + g.n + ' ×' + S.gear[g.k] + '</b><small>' + g.d + '</small></div>' +
          '<button class="mini" data-buy="' + g.k + '"' + (S.gear[g.k] >= 5 || S.crystals < g.cost ? ' disabled' : '') + '>补给 💎' + g.cost + '</button></div>';
      }).join('');
    } else {
      body = '<div>' + ACHV.map(function (a) {
        return '<span class="badge' + (S.ach[a.k] ? ' got' : '') + '" title="' + a.d + '">' + (S.ach[a.k] ? '🏅' : '🔒') + ' ' + a.n + '</span>';
      }).join('') + '</div>';
    }
    $('upBody').innerHTML = body;
    $('upBody').querySelectorAll('[data-up]').forEach(function (b) { b.onclick = function () { upgrade(b.getAttribute('data-up')); }; });
    $('upBody').querySelectorAll('[data-buy]').forEach(function (b) { b.onclick = function () { buyGear(b.getAttribute('data-buy')); }; });

    $('floorBody').innerHTML = STAGE_NAMES.map(function (n, i) {
      var lv = i + 1, st = lv < S.stage ? '✅' : (lv === S.stage ? '▶' : '🔒');
      return '<div class="item"><div><b>' + st + ' 第 ' + lv + ' 段 · ' + n + '</b><small>' +
        (lv === 10 ? 'BOSS：巨兽追击 + 三座封印塔' :
         lv <= 2 ? '裂纹台 + 高台路线' : lv <= 4 ? '喷火柱 + 石桥闸' :
         lv <= 6 ? '移动浮岛 + 逆风带' : '上下分岔 + 降岩闸稀缺') + '</small></div></div>';
    }).join('');
  }

  function loop(now) {
    var dt = Math.min(.04, (now - last) / 1000 || 0); last = now;
    tick(dt); renderCanvas();
    requestAnimationFrame(loop);
  }
  document.addEventListener('keydown', function (e) {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') { keys.left = true; if (S && S.running) e.preventDefault(); }
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') { keys.right = true; if (S && S.running) e.preventDefault(); }
    else if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') {
      if (S && S.running && !e.repeat) {
        e.preventDefault();
        if (S.p.onGround || (S.up.double > 0 && S.p.jumps < 2)) {
          S.p.vy = jumpV(); S.p.onGround = false; S.p.jumps++; sfx('jump');
        }
      }
    } else if (e.code === 'KeyE') keys.e = true;
    else if (e.code === 'Digit1') useGear('ice');
    else if (e.code === 'Digit2') useGear('sand');
    else if (e.code === 'Digit3') useGear('mag');
  });
  document.addEventListener('keyup', function (e) {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
    else if (e.code === 'KeyE') keys.e = false;
  });
  $('newBtn').onclick = function () { sfx('click'); newGame(); };
  $('retreatBtn').onclick = function () { sfx('bad'); finishStage(false, '主动撤退结算'); };
  $('soundBtn').onclick = function () { var on = YG.toggleSound(); $('soundBtn').textContent = on ? '🔊 音效开' : '🔇 音效关'; };
  cv = $('cv'); ctx = cv.getContext('2d');
  cv.addEventListener('click', function () {
    if (!S || !S.running) return;
    if (S.p.onGround || (S.up.double > 0 && S.p.jumps < 2)) {
      S.p.vy = jumpV(); S.p.onGround = false; S.p.jumps++; sfx('jump');
    }
  });
  newGame();
  requestAnimationFrame(loop);
})();
