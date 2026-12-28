/* 浮泡秘境 · 元素泡泡解谜：六边形三消 / 悬链掉落 / 反弹瞄准 / 十关目标 / 雾魔三阶段 */
(function () {
  'use strict';
  var ID = 'bubble-blast-3d';
  var $ = function (id) { return document.getElementById(id); };
  var STAGES = 10, ACH_KEY = 'yuconfin_ach_' + ID, SAVE_KEY = 'yuconfin_run_' + ID;
  var W = 900, H = 540, R = 22, DX = 48, DY = 41.6, OX = 210, OY = 66, ROWS = 11, WARN_Y = 442;
  var SHOOT_X = 450, SHOOT_Y = 492;

  var COLORS = [
    { n: '赤', c: '#f87171', hi: '#fecaca' },
    { n: '青', c: '#38bdf8', hi: '#bae6fd' },
    { n: '绿', c: '#4ade80', hi: '#bbf7d0' },
    { n: '金', c: '#facc15', hi: '#fef08a' },
    { n: '紫', c: '#c084fc', hi: '#e9d5ff' }
  ];
  var CFG = [
    { n: '初入浮泡岛', rows: 4, colors: 3, goal: 'clear', goalN: 0, ammo: 30, time: 0, hint: '三枚同色相连即爆裂，清空全部泡泡' },
    { n: '灵兽之笼', rows: 5, colors: 4, goal: 'rescue', goalN: 2, ammo: 30, time: 0, hint: '击破或震落 2 只 🐾 灵兽牢笼泡' },
    { n: '封印石阵', rows: 5, colors: 4, goal: 'stone', goalN: 2, ammo: 32, time: 0, stone: .12, hint: '🪨 石障泡不可同色消除，撞落它或炸碎它' },
    { n: '锁链回廊', rows: 6, colors: 4, goal: 'clear', goalN: 0, ammo: 34, time: 0, chain: .16, hint: '⛓️ 锁链泡需先消除相邻泡泡解锁' },
    { n: '浮亭下压', rows: 5, colors: 4, goal: 'rescue', goalN: 3, ammo: 34, time: 0, ceiling: 1, hint: '天花板周期下压，抢在警戒线前救出灵兽' },
    { n: '穿风谷', rows: 6, colors: 5, goal: 'score', goalN: 900, ammo: 36, time: 0, wind: 1, hint: '侧风会吹偏弹道，本关需积攒 900 分' },
    { n: '毒雾迷障', rows: 6, colors: 5, goal: 'clear', goalN: 0, ammo: 36, time: 55, fog: 1, hint: '🌫️ 毒雾倒计时，清空全部泡泡方能破阵' },
    { n: '古碑残阵', rows: 6, colors: 5, goal: 'stone', goalN: 3, ammo: 38, time: 0, stone: .16, chain: .1, hint: '击落 3 块 🪨 封印石，善用悬链掉落' },
    { n: '雾魔前哨', rows: 7, colors: 5, goal: 'combo', goalN: 3, ammo: 40, time: 0, chain: .12, hint: '清空全部泡泡，且本关达成 3 连击' },
    { n: '雾魔之巢', rows: 5, colors: 5, goal: 'boss', goalN: 18, ammo: 46, time: 0, chain: .14, boss: 1, hint: '👹 雾魔三阶段：击中主色泡泡削血，防压顶与召锁链' }
  ];
  var ITEMS = [
    { k: 'rainbow', n: '彩虹泡', i: '🌈', d: '下一发可配任意同色', cost: 2 },
    { k: 'bomb', n: '爆裂泡', i: '💣', d: '落点 3×3 范围炸毁（含石障）', cost: 3 },
    { k: 'swap', n: '换色符', i: '🎨', d: '立刻更换当前灵泡颜色', cost: 1 },
    { k: 'shuffle', n: '洗牌诀', i: '🌀', d: '重排全场泡泡颜色', cost: 2 }
  ];
  var UPS = [
    { k: 'aim', n: '瞄准灵线', i: '📐', d: '预测反弹轨迹更长', max: 3, cost: [2, 3, 4] },
    { k: 'power', n: '爆裂威力', i: '💥', d: '爆裂泡范围扩大，灵爆阈值降低', max: 2, cost: [3, 4] },
    { k: 'slot', n: '道具囊', i: '🎒', d: '开局额外获赠 1 枚随机道具', max: 1, cost: [3] },
    { k: 'guard', n: '连击护符', i: '🛡️', d: '空枪不断连击', max: 1, cost: [3] }
  ];
  var ACHV = [
    { k: 'first', n: '初入浮泡岛', d: '完成首次三消' },
    { k: 'six', n: '一击六消', d: '单发消除 ≥6 枚' },
    { k: 'drop', n: '悬链大师', d: '单发坠落 ≥8 枚泡泡' },
    { k: 'bounce', n: '反弹神射', d: '借墙反弹后完成消除' },
    { k: 'combo5', n: '连击五重', d: '连续 5 发命中消除' },
    { k: 'rescue', n: '灵兽挚友', d: '累计解救 6 只灵兽' },
    { k: 'stone', n: '破石能手', d: '累计击碎 3 块封印石' },
    { k: 'half', n: '幻境过半', d: '通过第 5 关' },
    { k: 'items', n: '工坊常客', d: '累计使用 5 次道具' },
    { k: 'boss', n: '雾魔克星', d: '击败雾魔，重光浮泡岛' }
  ];

  var S = null, raf = 0, last = 0, tab = 'items', toastT = 0, uiT = 0, t0 = 0;
  var cv, ctx, parts = [], floats = [], falling = [], ripples = [];

  function sfx(k) {
    try {
      if (k === 'good') YG.good();
      else if (k === 'bad') YG.bad();
      else if (k === 'coin') { YG.tone(880, .08, 'sine', .06); setTimeout(function () { YG.tone(1175, .14, 'sine', .05); }, 65); }
      else if (k === 'bell') { YG.tone(523, .18, 'triangle', .07); setTimeout(function () { YG.tone(784, .28, 'triangle', .06); }, 110); }
      else if (k === 'pop') { YG.tone(420 + Math.random() * 240, .07, 'sine', .05); }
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
        starBank: S.starBank, starsGot: S.starsGot, items: S.items, up: S.up,
        totalRescued: S.totalRescued, totalStones: S.totalStones, itemUsed: S.itemUsed }));
    } catch (e) {}
  }
  function loadRun() { try { return JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch (e) { return null; } }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function key(r, c) { return r + ',' + c; }
  function rowCols(r) { return r % 2 === 0 ? 11 : 10; }
  function cellXY(r, c) { return { x: OX + (r % 2 ? 24 : 0) + c * DX, y: OY + r * DY + S.ceilingOff }; }
  function neighbors(r, c) {
    var odd = r % 2 === 1;
    var d = odd ? [[0, -1], [0, 1], [-1, 0], [-1, 1], [1, 0], [1, 1]] :
                  [[0, -1], [0, 1], [-1, -1], [-1, 0], [1, -1], [1, 0]];
    var out = [];
    d.forEach(function (p) {
      var nr = r + p[0], nc = c + p[1];
      if (nr >= 0 && nr < ROWS && nc >= 0 && nc < rowCols(nr)) out.push([nr, nc]);
    });
    return out;
  }
  function fresh(ach, keep) {
    var s = {
      stage: 1, phase: 'intro', score: 0, stars: 0, starBank: 0, starsGot: [],
      items: { rainbow: 1, bomb: 1, swap: 1, shuffle: 1 },
      up: { aim: 0, power: 0, slot: 0, guard: 0 },
      ach: ach || {}, logs: [], totalRescued: 0, totalStones: 0, itemUsed: 0,
      grid: {}, ammo: 30, cur: 0, next: 1, angle: 0, armed: null, proj: null,
      combo: 0, maxCombo: 0, rescued: 0, stonesBroken: 0, stageScore: 0,
      timeLeft: 0, ceilingOff: 0, wind: 0, bossHp: 0, bossPhase: 0, bossColor: 0, bossTimer: 7, fogT: 0
    };
    if (keep) {
      s.stage = clamp(keep.stage || 1, 1, STAGES);
      s.score = keep.score || 0; s.stars = keep.stars || 0;
      s.starBank = keep.starBank || 0; s.starsGot = keep.starsGot || [];
      s.items = keep.items || s.items; s.up = keep.up || s.up;
      s.totalRescued = keep.totalRescued || 0; s.totalStones = keep.totalStones || 0;
      s.itemUsed = keep.itemUsed || 0;
    }
    if (s.up.slot) s.items[pick(['rainbow', 'bomb', 'swap', 'shuffle'])]++;
    return s;
  }
  function colorsOf(stage) { return CFG[stage - 1].colors; }
  function activeColors() {
    var set = {}, arr = [];
    Object.keys(S.grid).forEach(function (k) {
      var b = S.grid[k]; if (!b.stone && set[b.col] === undefined) { set[b.col] = 1; arr.push(b.col); }
    });
    if (!arr.length) for (var i = 0; i < colorsOf(S.stage); i++) arr.push(i);
    return arr;
  }
  function pickColor() { return pick(activeColors()); }
  function buildStage(n) {
    var c = CFG[n - 1];
    S.stage = n; S.phase = 'play'; S.grid = {}; S.ceilingOff = 0; S.wind = 0;
    S.ammo = c.ammo; S.rescued = 0; S.stonesBroken = 0; S.stageScore = 0;
    S.combo = 0; S.maxCombo = 0; S.proj = null; S.armed = null; S.angle = 0;
    S.timeLeft = c.time || 0; S.fogT = 0; S.bossTimer = 7;
    S.bossHp = c.boss ? 18 : 0; S.bossPhase = 0; S.bossColor = 0;
    var beastCells = [], stoneCells = [];
    for (var r = 0; r < c.rows; r++) {
      var cols = rowCols(r);
      for (var col = 0; col < cols; col++) {
        var fill = r < 2 ? .94 : r < 4 ? .84 : .68;
        if (Math.random() > fill && !(r === 0 && col % 3 === 0)) continue;
        var b = { col: Math.floor(Math.random() * c.colors) };
        if (c.stone && Math.random() < c.stone && r >= 1 && r < c.rows - 1) b.stone = 1;
        else if (c.chain && Math.random() < c.chain) b.chain = 1;
        if (!b.stone) {
          if (c.goal === 'rescue') beastCells.push([r, col]);
          else if (c.goal === 'stone') stoneCells.push([r, col]);
        }
        S.grid[key(r, col)] = b;
      }
    }
    // ensure top row anchored
    for (var tc = 0; tc < rowCols(0); tc++) if (!S.grid[key(0, tc)]) S.grid[key(0, tc)] = { col: Math.floor(Math.random() * c.colors) };
    if (c.goal === 'rescue') {
      for (var i = 0; i < c.goalN && beastCells.length; i++) {
        var bc = beastCells.splice(Math.floor(Math.random() * beastCells.length), 1)[0];
        S.grid[key(bc[0], bc[1])].beast = 1;
      }
    }
    if (c.goal === 'stone') {
      var want = c.goalN - Object.keys(S.grid).filter(function (k) { return S.grid[k].stone; }).length;
      for (var j = 0; j < want && stoneCells.length; j++) {
        var sc = stoneCells.splice(Math.floor(Math.random() * stoneCells.length), 1)[0];
        S.grid[key(sc[0], sc[1])].stone = 1;
      }
    }
    S.cur = pickColor(); S.next = pickColor();
    hideOverlay();
    log('🫧 第 ' + n + ' 关「' + c.n + '」：' + c.hint);
    toast('第 ' + n + ' 关 · ' + c.n);
    renderAll();
  }
  function startGame(resume) {
    var oldAch = S ? S.ach : loadAch();
    S = fresh(oldAch, resume ? loadRun() : null);
    addScore(0);
    buildStage(S.stage);
  }
  function hideOverlay() { var o = $('overlay'); if (o) o.classList.add('hidden'); }
  function showOverlay(title, text, btn) {
    var o = $('overlay'); if (!o) return;
    $('ovTitle').textContent = title; $('ovText').textContent = text; $('ovAgain').textContent = btn;
    o.classList.remove('hidden');
  }
  function overlayAction() {
    if (!S || S.phase === 'intro') { startGame(true); return; }
    if (S.phase === 'pass' && S.stage < STAGES) { buildStage(S.stage + 1); return; }
    if (S.phase === 'fail') { buildStage(S.stage); return; }
    startGame(false);
  }
  function burst(x, y, col, n) {
    for (var i = 0; i < (n || 8); i++) {
      parts.push({ x: x, y: y, vx: rand(-130, 130), vy: rand(-150, 60), life: rand(.3, .7), c: col, r: rand(2, 5) });
    }
  }
  function floatTxt(x, y, t, c) { floats.push({ x: x, y: y, t: t, c: c || '#fde68a', life: 1.2 }); }

  function fire() {
    if (S.phase !== 'play' || S.proj || S.ammo <= 0) return;
    S.ammo--;
    S.proj = { x: SHOOT_X, y: SHOOT_Y, dx: Math.sin(S.angle), dy: -Math.cos(S.angle),
      col: S.cur, item: S.armed, bounce: 0 };
    S.armed = null;
    S.cur = S.next; S.next = pickColor();
    sfx('click');
    renderAll();
  }
  function snapAt(x, y) {
    var p = S.proj; if (!p) return;
    var r0 = clamp(Math.round((y - OY - S.ceilingOff) / DY), 0, ROWS - 1);
    var best = null, bd = 1e9;
    for (var dr = -2; dr <= 2; dr++) {
      for (var dc = -2; dc <= 2; dc++) {
        var r = r0 + dr; if (r < 0 || r >= ROWS) continue;
        var c = Math.round((x - OX - (r % 2 ? 24 : 0)) / DX) + dc;
        if (c < 0 || c >= rowCols(r)) continue;
        if (S.grid[key(r, c)]) continue;
        var pt = cellXY(r, c), d = Math.hypot(pt.x - x, pt.y - y);
        if (d < bd) { bd = d; best = [r, c]; }
      }
    }
    if (!best) { fail('泡泡已越过警戒线'); return; }
    var br = best[0], bc = best[1];
    if (cellXY(br, bc).y + R >= WARN_Y) { fail('泡泡已越过警戒线'); return; }
    S.grid[key(br, bc)] = { col: p.col === 'rainbow' ? pickColor() : p.col };
    S.proj = null;
    var removed = 0, dropped = 0;
    if (p.item === 'bomb') {
      var rad = 1 + S.up.power;
      for (var rr = br - rad; rr <= br + rad; rr++) {
        for (var cc = bc - rad; cc <= bc + rad; cc++) {
          if (rr >= 0 && rr < ROWS && cc >= 0 && cc < rowCols(rr) && S.grid[key(rr, cc)]) {
            var obj = S.grid[key(rr, cc)];
            delete S.grid[key(rr, cc)];
            removed++;
            if (obj.beast) S.rescued++;
            if (obj.stone) S.stonesBroken++;
            burst(cellXY(rr, cc).x, cellXY(rr, cc).y, '#fb923c', 5);
          }
        }
      }
      ripples.push({ x: cellXY(br, bc).x, y: cellXY(br, bc).y, r: 10, c: '#fb923c', life: 1 });
      dropped = dropFloating();
      sfx('good');
    } else {
      var res = resolveMatch(br, bc, S.grid[key(br, bc)].col);
      removed = res.removed; dropped = res.dropped;
    }
    if (removed > 0) {
      S.combo++;
      S.maxCombo = Math.max(S.maxCombo, S.combo);
      var mult = [1, 1.5, 2, 3][Math.min(S.combo - 1, 3)];
      var gain = Math.round((removed * 30 + dropped * 60) * mult);
      S.stageScore += gain;
      addScore(gain);
      floatTxt(cellXY(br, bc).x, cellXY(br, bc).y - 20, '+' + gain + (mult > 1 ? ' ×' + mult : ''), '#fde68a');
      if (p.bounce > 0) ach('bounce');
      if (S.combo >= 5) ach('combo5');
      if (S.maxCombo >= 3) toast('🔥 ' + S.combo + ' 连击 ×' + mult);
      sfx('pop');
    } else {
      if (!S.up.guard) S.combo = 0;
      sfx('click');
    }
    if (S.totalRescued >= 6) ach('rescue');
    if (S.totalStones >= 3) ach('stone');
    checkBoss(removed, dropped);
    renderAll();
  }
  function resolveMatch(r, c, col) {
    var q = [[r, c]], seen = {}, group = [];
    seen[key(r, c)] = 1;
    while (q.length) {
      var cur = q.shift(), b = S.grid[key(cur[0], cur[1])];
      group.push(cur);
      neighbors(cur[0], cur[1]).forEach(function (nb) {
        var k = key(nb[0], nb[1]);
        if (!seen[k] && S.grid[k] && !S.grid[k].stone && !S.grid[k].chain && S.grid[k].col === col) {
          seen[k] = 1; q.push(nb);
        }
      });
    }
    if (group.length < 3) return { removed: 0, dropped: 0 };
    group.forEach(function (rc) {
      var b = S.grid[key(rc[0], rc[1])];
      if (b) {
        if (b.beast) { S.rescued++; S.totalRescued++; floatTxt(cellXY(rc[0], rc[1]).x, cellXY(rc[0], rc[1]).y, '🐾 获救', '#f472b6'); }
        delete S.grid[key(rc[0], rc[1])];
        burst(cellXY(rc[0], rc[1]).x, cellXY(rc[0], rc[1]).y, COLORS[col].c, 5);
      }
    });
    // unlock adjacent chains
    group.forEach(function (rc) {
      neighbors(rc[0], rc[1]).forEach(function (nb) {
        var k = key(nb[0], nb[1]);
        if (S.grid[k] && S.grid[k].chain) { S.grid[k].chain = 0; floatTxt(cellXY(nb[0], nb[1]).x, cellXY(nb[0], nb[1]).y, '⛓️ 解锁', '#e2e8f0'); }
      });
    });
    var extra = 0;
    if (group.length >= (S.up.power ? 5 : 6)) {
      Object.keys(S.grid).forEach(function (k) {
        var rc = k.split(','), b = S.grid[k];
        if (!b.stone && b.col === col) {
          delete S.grid[k]; extra++;
          if (b.beast) { S.rescued++; S.totalRescued++; }
          burst(cellXY(+rc[0], +rc[1]).x, cellXY(+rc[0], +rc[1]).y, COLORS[col].hi, 4);
        }
      });
      ripples.push({ x: SHOOT_X, y: SHOOT_Y, r: 20, c: COLORS[col].c, life: 1.2 });
      toast('✨ 灵爆！同色全屏涟漪');
      addScore(extra * 40);
    }
    if (group.length >= 6) ach('six');
    ach('first');
    var dropped = dropFloating();
    return { removed: group.length + extra, dropped: dropped };
  }
  function dropFloating() {
    var seen = {}, q = [];
    for (var c = 0; c < rowCols(0); c++) if (S.grid[key(0, c)]) { seen[key(0, c)] = 1; q.push([0, c]); }
    while (q.length) {
      var cur = q.shift();
      neighbors(cur[0], cur[1]).forEach(function (nb) {
        var k = key(nb[0], nb[1]);
        if (S.grid[k] && !seen[k]) { seen[k] = 1; q.push(nb); }
      });
    }
    var n = 0;
    Object.keys(S.grid).forEach(function (k) {
      if (!seen[k]) {
        var rc = k.split(','), r = +rc[0], c = +rc[1], b = S.grid[k], pt = cellXY(r, c);
        delete S.grid[k]; n++;
        falling.push({ x: pt.x, y: pt.y, vy: rand(40, 90), col: b.stone ? '#94a3b8' : COLORS[b.col].c, beast: b.beast, stone: b.stone });
        if (b.beast) { S.rescued++; S.totalRescued++; }
        if (b.stone) S.stonesBroken++;
      }
    });
    if (n >= 8) { ach('drop'); toast('⬇️ 悬链崩断！' + n + ' 枚坠落 ×2'); }
    return n;
  }
  function checkBoss(removed, dropped) {
    if (S.stage !== 10 || S.phase !== 'play') return;
    var dmg = removed + Math.floor(dropped / 2);
    S.bossHp = Math.max(0, S.bossHp - dmg);
    var ph = S.bossHp <= 6 ? 2 : S.bossHp <= 12 ? 1 : 0;
    if (ph > S.bossPhase) {
      S.bossPhase = ph;
      S.bossColor = (S.bossColor + 1) % colorsOf(10);
      S.ceilingOff = Math.min(85, S.ceilingOff + 12);
      for (var i = 0; i < 4; i++) {
        var r = Math.floor(Math.random() * 2), c = Math.floor(Math.random() * rowCols(r));
        if (!S.grid[key(r, c)]) S.grid[key(r, c)] = { col: S.bossColor, chain: 1 };
      }
      sfx('bad');
      toast('👹 雾魔进入第 ' + (ph + 1) + ' 阶段！主色变为「' + COLORS[S.bossColor].n + '」');
      log('👹 雾魔第 ' + (ph + 1) + ' 阶段：天花板下压并召唤锁链泡。');
    }
    if (S.bossHp <= 0) passStage();
  }
  function checkGoal() {
    if (S.phase !== 'play') return;
    var c = CFG[S.stage - 1], ok = false;
    if (c.goal === 'clear') ok = Object.keys(S.grid).length === 0;
    else if (c.goal === 'rescue') ok = S.rescued >= c.goalN;
    else if (c.goal === 'stone') ok = S.stonesBroken >= c.goalN;
    else if (c.goal === 'score') ok = S.stageScore >= c.goalN;
    else if (c.goal === 'combo') ok = Object.keys(S.grid).length === 0 && S.maxCombo >= c.goalN;
    if (ok) passStage();
  }
  function passStage() {
    var c = CFG[S.stage - 1];
    var ratio = S.ammo / c.ammo;
    var stars = ratio >= .35 || S.stage === 10 ? 3 : (ratio >= .15 ? 2 : 1);
    S.stars += stars; S.starBank += stars;
    S.starsGot[S.stage - 1] = Math.max(S.starsGot[S.stage - 1] || 0, stars);
    var bonus = S.ammo * 25 + stars * 120;
    addScore(bonus);
    S.phase = 'pass';
    saveRun();
    sfx('bell');
    if (S.stage >= 5) ach('half');
    if (S.stage === 10) {
      S.phase = 'win'; ach('boss');
      showOverlay('🏆 浮泡岛重光',
        '雾魔三阶段尽数击破，灵兽归位！总分 ' + S.score + '，累计 ' + S.stars + ' 星，最大连击 ' + S.maxCombo + '。', '再开一局');
    } else {
      showOverlay('✨ 第 ' + S.stage + ' 关通过 · ' + '★'.repeat(stars),
        '「' + c.n + '」破阵成功！剩余弹药 ' + S.ammo + '，奖励 +' + bonus + ' 分与 ' + stars + ' 星。可用星星在工坊升级吹泡术。',
        '进入第 ' + (S.stage + 1) + ' 关 · ' + CFG[S.stage].n);
    }
    renderAll();
  }
  function fail(reason) {
    if (S.phase !== 'play') return;
    S.phase = 'fail'; S.proj = null;
    sfx('bad');
    showOverlay('🫧 阵法失守', reason + '。本关可无损重试，已获得的星星、道具与吹泡术升级全部保留。', '重试第 ' + S.stage + ' 关');
    renderAll();
  }
  function useItem(k) {
    if (S.phase !== 'play') return;
    if (!S.items[k]) { toast('该道具已用尽，可用星星在工坊补货'); sfx('bad'); return; }
    if (k === 'rainbow' || k === 'bomb') {
      if (S.armed === k) { S.armed = null; return; }
      S.armed = k;
      toast(k === 'rainbow' ? '🌈 下一发彩虹泡，任意同色皆消' : '💣 下一发爆裂泡，落点 3×3 炸毁');
    } else if (k === 'swap') {
      var cs = activeColors(), alt = cs.filter(function (x) { return x !== S.cur; });
      S.cur = alt.length ? pick(alt) : pick(cs);
      toast('🎨 当前灵泡已换色');
    } else if (k === 'shuffle') {
      Object.keys(S.grid).forEach(function (kk) { if (!S.grid[kk].stone) S.grid[kk].col = pickColor(); });
      toast('🌀 全场泡泡已重排');
    }
    S.items[k]--; S.itemUsed++;
    if (S.itemUsed >= 5) ach('items');
    sfx('good'); renderAll();
  }
  function buyItem(k) {
    var it = ITEMS.filter(function (x) { return x.k === k; })[0];
    if (S.starBank < it.cost) { toast('星星不足，需 ' + it.cost + '★'); sfx('bad'); return; }
    S.starBank -= it.cost; S.items[k]++;
    sfx('coin'); toast('🎒 补货：' + it.n); renderAll();
  }
  function buyUp(k) {
    var u = UPS.filter(function (x) { return x.k === k; })[0], lv = S.up[k];
    if (lv >= u.max) { toast('已满级'); return; }
    var c = u.cost[lv];
    if (S.starBank < c) { toast('星星不足，需 ' + c + '★'); sfx('bad'); return; }
    S.starBank -= c; S.up[k]++;
    if (k === 'slot') S.items[pick(['rainbow', 'bomb', 'swap', 'shuffle'])]++;
    sfx('bell'); toast('⚒️ 升级：' + u.n + ' Lv.' + S.up[k]); renderAll();
  }

  function renderHud() {
    if (!S) return;
    var c = CFG[S.stage - 1];
    $('score').textContent = S.score;
    $('best').textContent = window.YG ? (YG.best(ID) || '--') : S.score;
    $('extra').textContent = S.ammo + ' / ' + (c.goal === 'clear' || c.goal === 'combo' ? Object.keys(S.grid).length :
      c.goal === 'rescue' ? '救' + S.rescued + '/' + c.goalN :
      c.goal === 'stone' ? '石' + S.stonesBroken + '/' + c.goalN :
      c.goal === 'score' ? S.stageScore + '/' + c.goalN : 'HP' + S.bossHp);
    $('stageTag').textContent = '第 ' + S.stage + '/' + STAGES + ' 关';
    $('hudline').textContent = '第 ' + S.stage + ' 关 · ' + c.n + ' · 弹药 ' + S.ammo + ' · 连击 ' + S.combo +
      (S.timeLeft > 0 ? ' · 毒雾 ' + Math.ceil(S.timeLeft) + 's' : '') +
      (S.stage === 10 ? ' · 👹雾魔 HP ' + S.bossHp + '/18' : '') +
      (S.armed ? ' · 装填 ' + (S.armed === 'rainbow' ? '🌈彩虹' : '💣爆裂') : '');
  }
  function renderPanel() {
    if (!S) return;
    var body = $('panelBody'); if (!body) return;
    var h = '';
    if (tab === 'items') {
      var c = CFG[S.stage - 1];
      h += '<div class="sec-t">当前幻境 · 第 ' + S.stage + ' 关「' + c.n + '」</div>';
      h += '<div class="card"><div class="ct"><b>目标</b><span class="cheap">' + c.hint + '</span></div>' +
        '<div class="mu">颜色 ' + c.colors + ' 种 · 弹药 ' + S.ammo + ' 发 · 导弹进度 ' + (S.maxCombo) + ' 连击 · 本关得分 ' + S.stageScore + '</div></div>';
      if (S.stage === 10) h += '<div class="card boss"><div class="ct"><b>👹 雾魔 HP ' + S.bossHp + '/18</b><span>第 ' + (S.bossPhase + 1) + ' 阶段 · 主色 ' + COLORS[S.bossColor].n + '</span></div></div>';
      h += '<div class="sec-t">道具囊（按 1~4 快捷使用）</div>';
      ITEMS.forEach(function (it, i) {
        h += '<div class="card"><div class="ct"><b>' + (i + 1) + '. ' + it.i + ' ' + it.n + ' ×' + S.items[it.k] + '</b>' +
          '<button class="mini go" data-act="use" data-k="' + it.k + '"' + (S.items[it.k] ? '' : ' disabled') + '>使用</button></div>' +
          '<div class="mu">' + it.d + ' · 工坊补货 ' + it.cost + '★</div></div>';
      });
    } else if (tab === 'shop') {
      h += '<div class="sec-t">吹泡术工坊 · 可用星章 ' + S.starBank + '★（累计 ' + S.stars + '★）</div>';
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
      h += '</div><p class="mu">累计解救灵兽 ' + S.totalRescued + ' 只 · 击碎封印石 ' + S.totalStones + ' 块 · 使用道具 ' + S.itemUsed + ' 次</p>';
    }
    body.innerHTML = h;
    $('log').innerHTML = S.logs.slice(0, 14).map(function (x) { return '<div>' + x + '</div>'; }).join('');
  }
  function renderAll() { renderHud(); renderPanel(); }

  function tick(dt) {
    if (!S || S.phase !== 'play') return;
    var c = CFG[S.stage - 1], tt = t0;
    if (c.ceiling) S.ceilingOff = 10 + 12 * (1 + Math.sin(tt * 1.1));
    if (c.wind) S.wind = Math.sin(tt * .85) * 55;
    if (c.fog && S.timeLeft > 0) {
      S.timeLeft -= dt; S.fogT += dt;
      if (S.timeLeft <= 0) { S.timeLeft = 0; fail('毒雾弥满，时间耗尽'); return; }
    }
    if (c.boss) {
      S.bossTimer -= dt;
      if (S.bossTimer <= 0) {
        S.bossTimer = 7.5;
        S.ceilingOff = Math.min(92, S.ceilingOff + 10);
        for (var i = 0; i < 3; i++) {
          var r = Math.floor(Math.random() * 2), cc = Math.floor(Math.random() * rowCols(r));
          if (!S.grid[key(r, cc)]) S.grid[key(r, cc)] = { col: S.bossColor, chain: 1 };
        }
        toast('👹 雾魔压顶并召来锁链泡！');
        sfx('bad');
      }
    }
    if (S.proj) {
      var p = S.proj, steps = Math.max(1, Math.ceil(560 * dt / 7)), step = 560 * dt / steps;
      for (var s = 0; s < steps; s++) {
        p.x += p.dx * step + S.wind * dt / steps * .35;
        p.y += p.dy * step;
        if (p.x < R + 2) { p.x = R + 2; p.dx = -p.dx; p.bounce++; }
        if (p.x > W - R - 2) { p.x = W - R - 2; p.dx = -p.dx; p.bounce++; }
        if (p.y <= OY + S.ceilingOff + R) { snapAt(p.x, p.y); break; }
        var hit = false;
        Object.keys(S.grid).forEach(function (k) {
          if (hit) return;
          var rc = k.split(','), pt = cellXY(+rc[0], +rc[1]);
          if (Math.hypot(pt.x - p.x, pt.y - p.y) < 2 * R - 3) hit = true;
        });
        if (hit) { snapAt(p.x, p.y); break; }
      }
    }
    // danger line
    var danger = Object.keys(S.grid).some(function (k) {
      var rc = k.split(','); return cellXY(+rc[0], +rc[1]).y + R >= WARN_Y;
    });
    if (danger) { fail('泡泡越过警戒线'); return; }
    checkGoal();
    if (S.phase === 'play' && S.ammo <= 0 && !S.proj) {
      var need = Object.keys(S.grid).length > 0;
      if (need) fail('弹药耗尽，目标尚未达成');
    }
    if (uiT <= 0) { renderAll(); uiT = .4; }
  }

  function draw() {
    if (!ctx || !S) return;
    var W = 900, H = 540, tt = t0;
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#141b3a'); bg.addColorStop(1, '#241738');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    // stars / mist
    for (var i = 0; i < 38; i++) {
      var sx = (i * 197) % W, sy = (i * 113) % (H - 80);
      ctx.fillStyle = 'rgba(255,255,255,' + (.12 + (i % 3) * .09) + ')';
      ctx.beginPath(); ctx.arc(sx, sy, i % 4 === 0 ? 2 : 1, 0, 6.3); ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,255,255,.05)';
    ctx.fillRect(0, 0, W, OY + S.ceilingOff);
    ctx.strokeStyle = '#f4c95d'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, OY + S.ceilingOff); ctx.lineTo(W, OY + S.ceilingOff); ctx.stroke();
    // danger line
    ctx.setLineDash([10, 8]); ctx.strokeStyle = 'rgba(248,113,113,.7)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, WARN_Y); ctx.lineTo(W, WARN_Y); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(248,113,113,.85)'; ctx.font = '11px sans-serif';
    ctx.fillText('警戒线 · 越过即败', 14, WARN_Y - 6);
    // poison fog
    if (CFG[S.stage - 1].fog) {
      ctx.fillStyle = 'rgba(132,204,22,' + (.08 + .05 * Math.sin(tt * 3)) + ')';
      ctx.fillRect(0, 120, W, H - 120);
      ctx.fillStyle = '#bef264'; ctx.font = 'bold 13px sans-serif';
      ctx.fillText('🌫️ 毒雾倒计时 ' + Math.ceil(S.timeLeft) + 's', 730, 132);
    }
    // wind
    if (CFG[S.stage - 1].wind) {
      ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 12px sans-serif';
      ctx.fillText('🌬️ 风偏 ' + (S.wind >= 0 ? '→' : '←') + ' ' + Math.abs(Math.round(S.wind)), 740, 132);
      for (var w = 0; w < 6; w++) {
        var wx = (w * 160 + tt * 90) % W, wy = 300 + (w % 3) * 45;
        ctx.strokeStyle = 'rgba(125,211,252,.25)'; ctx.beginPath();
        ctx.moveTo(wx, wy); ctx.lineTo(wx + 40 * (S.wind >= 0 ? 1 : -1), wy); ctx.stroke();
      }
    }
    // bubbles
    Object.keys(S.grid).forEach(function (k) {
      var rc = k.split(','), r = +rc[0], c = +rc[1], b = S.grid[k], pt = cellXY(r, c);
      var col = b.stone ? '#64748b' : COLORS[b.col].c;
      var hi = b.stone ? '#cbd5e1' : COLORS[b.col].hi;
      var gr = ctx.createRadialGradient(pt.x - 6, pt.y - 7, 2, pt.x, pt.y, R);
      gr.addColorStop(0, hi); gr.addColorStop(.45, col); gr.addColorStop(1, 'rgba(0,0,0,.45)');
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(pt.x, pt.y, R, 0, 6.3); ctx.fill();
      ctx.strokeStyle = b.chain ? '#f8fafc' : 'rgba(255,255,255,.18)'; ctx.lineWidth = b.chain ? 3 : 1;
      ctx.stroke();
      if (b.stone) { ctx.fillStyle = '#e2e8f0'; ctx.font = '15px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🪨', pt.x, pt.y + 5); ctx.textAlign = 'left'; }
      else if (b.beast) { ctx.font = '15px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🐾', pt.x, pt.y + 5); ctx.textAlign = 'left'; }
      if (b.chain) { ctx.font = '12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('⛓️', pt.x, pt.y - 5); ctx.textAlign = 'left'; }
      if (S.stage === 10 && !b.stone && b.col === S.bossColor) {
        ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, R + 3, 0, 6.3); ctx.stroke();
      }
    });
    // aim guide
    if (S.phase === 'play' && !S.proj) {
      var len = 190 + S.up.aim * 95;
      var ax = SHOOT_X, ay = SHOOT_Y, adx = Math.sin(S.angle), ady = -Math.cos(S.angle), bc = 0;
      ctx.setLineDash([6, 8]); ctx.strokeStyle = S.armed === 'rainbow' ? '#f472b6' : 'rgba(253,230,138,.65)';
      ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ax, ay);
      for (var d = 0; d < len; d += 9) {
        ax += adx * 9; ay += ady * 9;
        if (ax < R + 2 || ax > W - R - 2) { adx = -adx; ax = clamp(ax, R + 2, W - R - 2); bc++; }
        if (bc > 2) break;
        ctx.lineTo(ax, ay);
      }
      ctx.stroke(); ctx.setLineDash([]);
    }
    // projectile
    if (S.proj) {
      var p = S.proj;
      ctx.fillStyle = p.item === 'bomb' ? '#fb923c' : p.col === 'rainbow' ? '#f472b6' : COLORS[p.col].c;
      ctx.beginPath(); ctx.arc(p.x, p.y, R - 2, 0, 6.3); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    }
    // shooter
    ctx.save(); ctx.translate(SHOOT_X, SHOOT_Y); ctx.rotate(S.angle);
    ctx.fillStyle = '#475569'; ctx.fillRect(-14, -22, 28, 44);
    ctx.fillStyle = '#f4c95d'; ctx.fillRect(-9, -32, 18, 14);
    ctx.restore();
    var curCol = S.armed === 'rainbow' ? '#f472b6' : S.armed === 'bomb' ? '#fb923c' : COLORS[S.cur].c;
    ctx.fillStyle = curCol; ctx.beginPath(); ctx.arc(SHOOT_X, SHOOT_Y - 8, R - 2, 0, 6.3); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#cbd5e1'; ctx.font = '12px sans-serif'; ctx.fillText('下一发：' + COLORS[S.next].n, SHOOT_X + 34, SHOOT_Y + 4);
    // falling bubbles
    falling = falling.filter(function (f) { return f.y < H + 40; });
    falling.forEach(function (f) {
      f.y += f.vy * .05; f.vy += 2.5;
      ctx.fillStyle = f.col; ctx.beginPath(); ctx.arc(f.x, f.y, R - 2, 0, 6.3); ctx.fill();
      if (f.beast) { ctx.font = '15px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🐾', f.x, f.y + 5); ctx.textAlign = 'left'; }
    });
    // ripples
    ripples = ripples.filter(function (rp) { return rp.life > 0; });
    ripples.forEach(function (rp) {
      rp.life -= .035; rp.r += 18;
      ctx.globalAlpha = clamp(rp.life, 0, 1); ctx.strokeStyle = rp.c; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, 6.3); ctx.stroke();
    });
    ctx.globalAlpha = 1;
    parts = parts.filter(function (p) { return p.life > 0; });
    parts.forEach(function (p) {
      p.life -= .03; p.x += p.vx * .02; p.y += p.vy * .02; p.vy += 4;
      ctx.globalAlpha = clamp(p.life, 0, 1); ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.3); ctx.fill();
    });
    ctx.globalAlpha = 1;
    floats = floats.filter(function (f) { return f.life > 0; });
    floats.forEach(function (f) {
      f.life -= .02; f.y -= .7;
      ctx.globalAlpha = clamp(f.life, 0, 1); ctx.fillStyle = f.c;
      ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(f.t, f.x, f.y);
    });
    ctx.globalAlpha = 1; ctx.textAlign = 'left';
    // boss bar
    if (S.stage === 10) {
      ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(260, 18, 380, 30);
      ctx.fillStyle = '#f472b6'; ctx.fillRect(264, 34, 372 * (S.bossHp / 18), 10);
      ctx.fillStyle = '#fde68a'; ctx.font = 'bold 12px sans-serif';
      ctx.fillText('👹 雾魔 · 第 ' + (S.bossPhase + 1) + ' 阶段 · 主色 ' + COLORS[S.bossColor].n + ' · HP ' + S.bossHp + '/18', 275, 30);
    }
  }
  function loop(ts) {
    var dt = last ? Math.min(.08, (ts - last) / 1000) : 0;
    last = ts; t0 += dt; uiT -= dt;
    tick(dt); draw();
    raf = requestAnimationFrame(loop);
  }
  function bind() {
    $('ovAgain').addEventListener('click', overlayAction);
    $('newBtn').addEventListener('click', function () { startGame(false); });
    $('actBtn').addEventListener('click', fire);
    $('aimLeft').addEventListener('click', function () { S.angle = clamp(S.angle - .12, -1.25, 1.25); renderAll(); });
    $('aimRight').addEventListener('click', function () { S.angle = clamp(S.angle + .12, -1.25, 1.25); renderAll(); });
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
    });
    cv.addEventListener('mousemove', function (e) {
      if (!S || S.phase !== 'play') return;
      var box = cv.getBoundingClientRect();
      var mx = (e.clientX - box.left) * (W / box.width), my = (e.clientY - box.top) * (H / box.height);
      S.angle = clamp(Math.atan2(mx - SHOOT_X, SHOOT_Y - my), -1.25, 1.25);
    });
    cv.addEventListener('click', function (e) {
      if (!S || S.phase !== 'play') return;
      var box = cv.getBoundingClientRect();
      var mx = (e.clientX - box.left) * (W / box.width), my = (e.clientY - box.top) * (H / box.height);
      S.angle = clamp(Math.atan2(mx - SHOOT_X, SHOOT_Y - my), -1.25, 1.25);
      fire();
    });
    document.addEventListener('keydown', function (e) {
      if (!S || S.phase !== 'play') return;
      if (e.code === 'Space') { e.preventDefault(); fire(); }
      else if (e.key === 'ArrowLeft') { S.angle = clamp(S.angle - .07, -1.25, 1.25); }
      else if (e.key === 'ArrowRight') { S.angle = clamp(S.angle + .07, -1.25, 1.25); }
      else if (e.key >= '1' && e.key <= '4') useItem(ITEMS[+e.key - 1].k);
    });
  }
  function init() {
    cv = $('cv'); ctx = cv.getContext('2d');
    var r = loadRun();
    if (r && r.stage > 1) {
      $('ovText').textContent = '检测到第 ' + r.stage + ' 关的存档（' + r.score + ' 分 / ' + (r.stars || 0) +
        '★），点「进入第一重幻境」继续，或点「重开十重幻境」从头挑战。';
      $('ovAgain').textContent = '继续第 ' + r.stage + ' 关';
    }
    S = fresh(loadAch(), null);
    addScore(0); renderAll(); bind();
    raf = requestAnimationFrame(loop);
  }
  init();
})();
