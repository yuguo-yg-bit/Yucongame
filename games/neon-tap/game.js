/* 玉国游戏 · 霓虹连击：霓虹脉冲 · 节拍守卫战
 * 12关脉冲防线 / 音符类型 / PERFECT判定 / 连击倍率 / 能量道具 / 星级 / 发射器升级 / 噪点之王BOSS */
(function () {
  'use strict';
  var ID = 'neon-tap';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = cv.width, H = cv.height;

  function jload(k, d) { try { return JSON.parse(localStorage.getItem('yuconfin_nt_' + k)) || d; } catch (e) { return d; } }
  function jsave(k, v) { try { localStorage.setItem('yuconfin_nt_' + k, JSON.stringify(v)); } catch (e) {} }
  var P = {
    coins: jload('coins', 0),
    gear: jload('gear', { window: 0, life: 0, energy: 0 }),
    stars: jload('stars', {}),
    ach: jload('ach', {}),
    maxPerfect: jload('maxPerfect', 0),
    cleared: jload('cleared', 0)
  };
  function saveP() { jsave('coins', P.coins); jsave('gear', P.gear); jsave('stars', P.stars); jsave('ach', P.ach); jsave('maxPerfect', P.maxPerfect); jsave('cleared', P.cleared); }

  var ACH = [
    { k: 'combo50', n: '节奏大师 · 50 连击' },
    { k: 'allperfect', n: '完美节拍 · 单关全 PERFECT' },
    { k: 'flawless', n: '零失误通关' },
    { k: 'perfect200', n: '累计 200 PERFECT' },
    { k: 'boss', n: '击败噪点之王' },
    { k: 'fullstars', n: '全关三星' }
  ];
  function ach(k) {
    if (P.ach[k]) return;
    var a = null; for (var i = 0; i < ACH.length; i++) if (ACH[i].k === k) a = ACH[i];
    if (!a) return;
    P.ach[k] = 1; saveP(); banner('🏅 ' + a.n); YG.note(7);
  }

  var GEARS = [
    { key: 'window', n: '判定校准', desc: '判定窗口加宽', costs: [0, 120, 320, 640], icons: ['标准', '校准镜', '精密', '量子'] },
    { key: 'life', n: '护盾核心', desc: '生命上限 +1', costs: [0, 150, 400, 800], icons: ['3 心', '4 心', '5 心', '6 心'] },
    { key: 'energy', n: '能量增幅', desc: '击打能量 +30%', costs: [0, 100, 300, 600], icons: ['标准', '增幅', '高能', '超载'] }
  ];
  var LEVELS = [
    { name: '霓虹初醒', bpm: 90, dur: 30, goal: 300, types: ['normal'], every: 2, decoy: 0 },
    { name: '节拍街区', bpm: 100, dur: 30, goal: 550, types: ['normal'], every: 2, decoy: 0 },
    { name: '流光巷道', bpm: 110, dur: 30, goal: 800, types: ['normal', 'charge'], every: 2, decoy: 0 },
    { name: '噪点初现', bpm: 120, dur: 30, goal: 1050, types: ['normal', 'charge'], every: 2, decoy: 0.12 },
    { name: '电磁回廊', bpm: 130, dur: 30, goal: 1350, types: ['normal', 'charge'], every: 1, decoy: 0.15 },
    { name: '脉冲广场', bpm: 140, dur: 28, goal: 1600, types: ['normal', 'charge', 'rush'], every: 1, decoy: 0.18 },
    { name: '变速地带', bpm: 150, dur: 28, goal: 1900, types: ['normal', 'charge', 'rush'], every: 1, decoy: 0.2, vary: 1 },
    { name: '镜像霓虹', bpm: 160, dur: 28, goal: 2200, types: ['normal', 'charge', 'rush'], every: 1, decoy: 0.22, vary: 1 },
    { name: '过载核心', bpm: 170, dur: 26, goal: 2500, types: ['normal', 'charge', 'rush'], every: 1, decoy: 0.25, vary: 1 },
    { name: '噪点围城', bpm: 180, dur: 26, goal: 2900, types: ['normal', 'charge', 'rush'], every: 1, decoy: 0.3, vary: 1 },
    { name: '电离风暴', bpm: 190, dur: 26, goal: 3300, types: ['normal', 'charge', 'rush'], every: 1, decoy: 0.32, vary: 1 },
    { name: '噪点之王', bpm: 200, dur: 0, goal: 0, types: ['normal', 'charge', 'rush'], every: 1, decoy: 0.28, boss: true, beats: 72 }
  ];
  var TYPE = {
    normal: { n: '普通', val: 20, color: '#4ade80' },
    charge: { n: '蓄能', val: 45, color: '#60a5fa' },
    rush: { n: '连打', val: 60, color: '#f472b6' },
    decoy: { n: '诱饵', val: 0, color: '#f87171' }
  };
  var COLS = 5, ROWS = 3, CELLW = 132, CELLH = 118, OX = (W - COLS * CELLW) / 2, OY = 96;

  var S = {
    level: 0, score: 0, levelScore: 0, lives: 3, combo: 0, maxCombo: 0,
    energy: 0, perfect: 0, good: 0, miss: 0, notes: [], floats: [],
    running: false, last: 0, raf: 0, t: 0, beatClock: 0, beatIdx: 0,
    timeLeft: 0, freeze: 0, overload: 0, bossHP: 100, bossPhase: 0, bossBeats: 0,
    pulse: 0, noMiss: true, goodThisLevel: 0, ovAction: null
  };
  var bannerTimer = 0;

  function maxLife() { return 3 + P.gear.life; }
  function energyMul() { return 1 + P.gear.energy * 0.3; }
  function win() { return { p: 0.10 + P.gear.window * 0.025, g: 0.22 + P.gear.window * 0.03 }; }
  function bpm() { var b = LEVELS[S.level].bpm; if (LEVELS[S.level].boss) b += S.bossPhase * 8; return b; }
  function beatDur() { return 60 / bpm(); }

  function banner(txt) { var el = $('banner'); el.textContent = txt; el.classList.add('show'); clearTimeout(bannerTimer); bannerTimer = setTimeout(function () { el.classList.remove('show'); }, 1300); }
  function floatText(x, y, txt, color) { S.floats.push({ x: x, y: y, txt: txt, color: color, life: 0.9 }); }

  function renderShop() {
    var el = $('shopList'), html = '';
    for (var i = 0; i < GEARS.length; i++) {
      var g = GEARS[i], lv = P.gear[g.key], cost = g.costs[lv + 1], max = lv >= g.costs.length - 1;
      html += '<button class="shop" data-gear="' + g.key + '" ' + (max || P.coins < cost ? 'disabled' : '') + '>' +
        '<span>' + g.icons[lv] + ' · ' + g.n + '<br><small class="muted">' + g.desc + '</small></span>' +
        '<b>' + (max ? '已满级' : '🪙' + cost) + '</b></button>';
    }
    el.innerHTML = html;
  }
  function renderLevels() {
    var el = $('levelList'), html = '';
    for (var i = 0; i < LEVELS.length; i++) {
      var unlocked = i <= P.cleared, st = P.stars[i] || 0;
      html += '<button class="lv" data-lv="' + i + '" ' + (unlocked ? '' : 'disabled') + '>' +
        '<span>' + (i + 1) + '. ' + LEVELS[i].name + (LEVELS[i].boss ? ' 👑' : '') + '</span>' +
        '<b>' + (unlocked ? (st ? '★'.repeat(st) : '—') : '🔒') + '</b></button>';
    }
    el.innerHTML = html;
  }
  function renderAch() {
    var el = $('achList'), html = '';
    for (var i = 0; i < ACH.length; i++) html += '<div class="ach ' + (P.ach[ACH[i].k] ? 'got' : '') + '">' + (P.ach[ACH[i].k] ? '✅' : '⬜') + ' ' + ACH[i].n + '</div>';
    el.innerHTML = html;
  }
  function renderItems() {
    var set = [['freeze', '⏸ 时停', 25], ['cleanse', '🧹 净化', 35], ['overload', '⚡ 超载', 50]];
    for (var i = 0; i < set.length; i++) {
      var b = $('item-' + set[i][0]);
      if (b) { b.disabled = S.energy < set[i][2] || !S.running; b.querySelector('small').textContent = set[i][2] + ' 能量'; }
    }
  }
  function hud() {
    $('score').textContent = S.score;
    $('combo').textContent = 'x' + comboMul();
    $('lives').textContent = '❤'.repeat(Math.max(0, S.lives));
    $('energy').textContent = Math.floor(S.energy);
    $('best').textContent = YG.best(ID + '_best') || 0;
    $('coins').textContent = P.coins;
    var L = LEVELS[S.level];
    $('lvTag').textContent = '第 ' + (S.level + 1) + ' 关 · ' + L.name + (L.boss ? ' · BOSS' : '');
    $('lvTag').classList.toggle('boss', !!L.boss);
    renderShop(); renderItems();
  }
  function comboMul() { return Math.min(8, 1 + Math.floor(S.combo / 4)); }

  function spawnNote() {
    var L = LEVELS[S.level];
    var type;
    if (Math.random() < L.decoy) type = 'decoy';
    else type = L.types[Math.floor(Math.random() * L.types.length)];
    var occupied = {}, k;
    for (var i = 0; i < S.notes.length; i++) { k = S.notes[i].cell; occupied[k] = 1; }
    var cell = Math.floor(Math.random() * COLS * ROWS), tries = 0;
    while (occupied[cell] && tries < 10) { cell = Math.floor(Math.random() * COLS * ROWS); tries++; }
    var lead = beatDur() * 1.6;
    S.notes.push({
      cell: cell, x: OX + (cell % COLS) * CELLW + CELLW / 2, y: OY + Math.floor(cell / COLS) * CELLH + CELLH / 2,
      type: type, born: S.t, hitAt: S.t + lead, lead: lead, state: 'active', rushLeft: type === 'rush' ? 3 : 0, chargeDone: 0
    });
  }

  function onBeat() {
    S.beatIdx++; S.pulse = 1;
    YG.tone(120 + (S.beatIdx % 4) * 20, 0.05, 'square', 0.025);
    var L = LEVELS[S.level];
    if (L.boss) {
      S.bossBeats++;
      var ph = S.bossHP > 66 ? 0 : (S.bossHP > 33 ? 1 : 2);
      if (ph !== S.bossPhase) { S.bossPhase = ph; banner(ph === 1 ? '⚠ 噪点之王 · 狂暴' : '🔥 噪点之王 · 终焉'); YG.bad(); }
    }
    if (S.beatIdx % L.every === 0 && S.notes.length < 6) spawnNote();
  }

  function onHit(n, quality) {
    var info = TYPE[n.type], base = info.val;
    var gain = Math.round(base * comboMul() * (S.overload > 0 ? 2 : 1));
    S.score += gain; S.levelScore += gain; S.combo++;
    if (S.combo > S.maxCombo) S.maxCombo = S.combo;
    if (quality === 'perfect') { S.perfect++; S.energy += 9 * energyMul(); floatText(n.x, n.y - 20, 'PERFECT +' + gain, '#fde047'); YG.note(S.combo % 8); }
    else { S.good++; S.goodThisLevel++; S.energy += 5 * energyMul(); floatText(n.x, n.y - 20, 'GOOD +' + gain, '#a3e635'); YG.click(); }
    if (S.energy > 100) S.energy = 100;
    removeNote(n);
    if (S.combo >= 50) ach('combo50');
    if (S.perfect >= 200) ach('perfect200');
    hud();
  }
  function onMiss(n, reason) {
    S.combo = 0; S.miss++; S.lives--; S.noMiss = false;
    if (n) { floatText(n.x, n.y - 20, reason === 'decoy' ? '诱饵 -1❤' : 'MISS', '#f87171'); removeNote(n); }
    YG.bad();
    if (S.lives <= 0) endLevel(false); else hud();
  }
  function removeNote(n) { var i = S.notes.indexOf(n); if (i >= 0) S.notes.splice(i, 1); }

  function tapNote(n) {
    if (!S.running || !n || n.state !== 'active') return;
    if (n.type === 'decoy') { onMiss(n, 'decoy'); return; }
    var d = S.t - n.hitAt, w = win();
    if (n.type === 'rush') {
      if (Math.abs(d) > w.g * 1.4) return;
      n.rushLeft--;
      YG.click(); floatText(n.x, n.y - 10, n.rushLeft > 0 ? ('连打 ' + n.rushLeft) : '', '#f472b6');
      if (n.rushLeft <= 0) onHit(n, Math.abs(d) <= w.p ? 'perfect' : 'good');
      return;
    }
    if (d > w.g) { onMiss(n, 'late'); return; }
    if (Math.abs(d) <= w.g) {
      if (n.type === 'charge') { n.state = 'charging'; n.chargeDone = S.t + 0.35; n.chargeDelta = d; YG.tone(330, 0.3, 'sawtooth', 0.04); }
      else onHit(n, Math.abs(d) <= w.p ? 'perfect' : 'good');
    }
  }
  function useItem(k) {
    if (!S.running) return;
    var cost = { freeze: 25, cleanse: 35, overload: 50 }[k];
    if (S.energy < cost) return;
    S.energy -= cost; YG.click();
    if (k === 'freeze') { S.freeze = 3; banner('⏸ 时停 3 秒'); }
    else if (k === 'cleanse') { var n; for (var i = S.notes.length - 1; i >= 0; i--) { n = S.notes[i]; if (n.type === 'decoy') removeNote(n); } banner('🧹 诱饵已净化'); }
    else if (k === 'overload') { S.overload = 10; banner('⚡ 得分翻倍 10 秒'); }
    hud();
  }

  function startLevel(lv) {
    S.level = lv; S.score = S.score || 0;
    if (lv === 0) S.score = 0;
    S.levelScore = 0; S.lives = maxLife(); S.combo = 0; S.energy = 0;
    S.perfect = 0; S.good = 0; S.miss = 0; S.notes = []; S.floats = [];
    S.running = true; S.t = 0; S.beatClock = 0; S.beatIdx = 0; S.freeze = 0; S.overload = 0;
    S.bossHP = 100; S.bossPhase = 0; S.bossBeats = 0; S.noMiss = true; S.goodThisLevel = 0;
    var L = LEVELS[lv]; S.timeLeft = L.dur;
    $('overlay').classList.add('hidden');
    banner(L.boss ? '👑 噪点之王 · 对决开始' : ('第 ' + (lv + 1) + ' 关 · ' + L.name));
    hud(); cancelAnimationFrame(S.raf); S.last = performance.now(); S.raf = requestAnimationFrame(tick);
  }
  function restart() { S.score = 0; startLevel(S.level); }
  function endLevel(pass) {
    if (!S.running) return;
    S.running = false; cancelAnimationFrame(S.raf);
    var L = LEVELS[S.level], isNew = YG.best(ID + '_best', S.score);
    var stars = 0;
    if (pass) {
      if (L.boss) stars = 3;
      else { var r = S.levelScore / L.goal; stars = r >= 1.5 ? 3 : (r >= 1 ? 2 : 1); }
      var prev = P.stars[S.level] || 0; if (stars > prev) P.stars[S.level] = stars;
      P.coins += 30 * stars + S.level * 10;
      if (S.level + 1 > P.cleared && S.level < LEVELS.length - 1) P.cleared = S.level + 1;
      if (S.noMiss && S.goodThisLevel === 0) ach('allperfect');
      if (S.noMiss) ach('flawless');
      if (L.boss) ach('boss');
      var full = true; for (var i = 0; i < LEVELS.length; i++) if ((P.stars[i] || 0) < 3) { full = false; break; }
      if (full) ach('fullstars');
      saveP();
    }
    $('ovTitle').textContent = pass ? (L.boss ? '🎉 城市重燃！' : '✅ 防线守住') : '❌ 防线失守';
    $('ovText').innerHTML = (pass ? ('星级 <b>' + '★'.repeat(stars) + '☆'.repeat(3 - stars) + '</b> · ') : '') +
      '本关 ' + S.levelScore + ' 分 · 总分 <b>' + S.score + '</b> · 最高连击 x' + S.maxCombo +
      (isNew ? ' · 🎉新纪录' : '') + '<br><small class="muted">PERFECT ' + S.perfect + ' · GOOD ' + S.good + ' · 失误 ' + S.miss + ' · 🪙' + P.coins + '</small>';
    if (pass && S.level < LEVELS.length - 1) {
      S.ovAction = function () { startLevel(S.level + 1); };
      $('ovAgain').textContent = '下一关 →';
    } else if (pass && L.boss) {
      S.ovAction = function () { P.stars = {}; P.cleared = 0; saveP(); S.score = 0; startLevel(0); };
      $('ovAgain').textContent = '再玩一轮';
    } else {
      S.ovAction = function () { startLevel(S.level); };
      $('ovAgain').textContent = '重试本关';
    }
    $('overlay').classList.remove('hidden');
    if (pass) { YG.good(); setTimeout(function () { YG.note(4); }, 120); setTimeout(function () { YG.note(7); }, 260); }
    renderLevels(); renderShop(); hud();
  }

  function tick(now) {
    if (!S.running) return;
    var dt = Math.min(0.05, (now - S.last) / 1000); S.last = now; S.t += dt;
    if (S.pulse > 0) S.pulse = Math.max(0, S.pulse - dt * 3);
    if (S.freeze > 0) S.freeze = Math.max(0, S.freeze - dt);
    if (S.overload > 0) S.overload = Math.max(0, S.overload - dt);

    S.beatClock += dt; var bd = beatDur();
    while (S.beatClock >= bd) { S.beatClock -= bd; onBeat(); }

    var w = win();
    for (var i = S.notes.length - 1; i >= 0; i--) {
      var n = S.notes[i];
      if (S.freeze > 0) n.hitAt += dt;
      if (n.state === 'charging') {
        if (S.t >= n.chargeDone) onHit(n, Math.abs(n.chargeDelta) <= w.p ? 'perfect' : 'good');
        continue;
      }
      if (S.t > n.hitAt + w.g) onMiss(n, 'late');
    }
    for (var j = S.floats.length - 1; j >= 0; j--) { S.floats[j].life -= dt; if (S.floats[j].life <= 0) S.floats.splice(j, 1); }

    var L = LEVELS[S.level];
    if (L.boss) {
      if (S.bossHP <= 0) { endLevel(true); return; }
      if (S.bossBeats >= L.beats) { endLevel(S.bossHP <= 0); return; }
    } else {
      S.timeLeft -= dt; if (S.timeLeft <= 0) { endLevel(S.levelScore >= L.goal); return; }
    }
    draw(); S.raf = requestAnimationFrame(tick);
  }

  function draw() {
    c.fillStyle = '#071310'; c.fillRect(0, 0, W, H);
    // 网格
    c.strokeStyle = 'rgba(74,222,128,.06)'; c.lineWidth = 1;
    for (var gx = 0; gx <= COLS; gx++) { c.beginPath(); c.moveTo(OX + gx * CELLW, OY); c.lineTo(OX + gx * CELLW, OY + ROWS * CELLH); c.stroke(); }
    for (var gy = 0; gy <= ROWS; gy++) { c.beginPath(); c.moveTo(OX, OY + gy * CELLH); c.lineTo(OX + COLS * CELLW, OY + gy * CELLH); c.stroke(); }
    // 顶部信息
    var L = LEVELS[S.level];
    c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = '#8fae9e'; c.font = '14px sans-serif';
    c.fillText(L.boss ? '👑 BOSS · 噪点之王' : ('目标 ' + S.levelScore + ' / ' + L.goal), 20, 26);
    c.textAlign = 'right';
    c.fillText(L.boss ? ('阶段 ' + (S.bossPhase + 1) + '/3 · ' + (L.beats - S.bossBeats) + ' 拍') : ('⏱ ' + Math.ceil(S.timeLeft) + 's'), W - 20, 26);
    if (S.freeze > 0) { c.fillStyle = '#7dd3fc'; c.fillText('⏸ ' + S.freeze.toFixed(1) + 's', W - 20, 50); }
    if (S.overload > 0) { c.fillStyle = '#fde047'; c.fillText('⚡x2 ' + S.overload.toFixed(1) + 's', W - 20, 72); }
    // BOSS 血条
    if (L.boss) {
      c.fillStyle = 'rgba(255,255,255,.1)'; c.fillRect(180, 40, W - 360, 14);
      c.fillStyle = '#f87171'; c.fillRect(180, 40, (W - 360) * Math.max(0, S.bossHP) / 100, 14);
      c.strokeStyle = '#fca5a5'; c.strokeRect(180, 40, W - 360, 14);
      c.fillStyle = '#fecaca'; c.font = 'bold 12px sans-serif'; c.textAlign = 'center'; c.fillText('噪点之王 HP ' + Math.max(0, Math.ceil(S.bossHP)), W / 2, 47);
    }
    // 节拍脉冲条
    var barW = W - 360, beatPhase = (S.beatClock % beatDur()) / beatDur();
    c.fillStyle = 'rgba(255,255,255,.06)'; c.fillRect(180, 66, barW, 5);
    c.fillStyle = 'rgba(163,230,53,' + (0.3 + 0.6 * S.pulse) + ')'; c.fillRect(180, 66, barW * (1 - beatPhase), 5);

    // 方块
    for (var i = 0; i < S.notes.length; i++) {
      var n = S.notes[i], info = TYPE[n.type], size = 64;
      var prog = Math.max(0, Math.min(1, (S.t - n.born) / n.lead));
      var ring = size * (1.7 - 0.7 * prog);
      c.save(); c.translate(n.x, n.y);
      // 判定收缩环
      c.strokeStyle = (Math.abs(S.t - n.hitAt) <= win().p && n.type !== 'decoy') ? '#fde047' : (info.color + 'aa');
      c.lineWidth = 3; c.beginPath(); c.arc(0, 0, ring, 0, Math.PI * 2); c.stroke();
      // 方块本体
      c.shadowColor = info.color; c.shadowBlur = 16; c.fillStyle = info.color;
      roundRect(c, -size / 2, -size / 2, size, size, 12); c.fill(); c.shadowBlur = 0;
      c.fillStyle = '#04150d'; c.font = 'bold 15px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      if (n.type === 'decoy') { c.font = 'bold 30px sans-serif'; c.fillText('✕', 0, 0); }
      else if (n.type === 'charge') {
        var cp = n.state === 'charging' ? Math.min(1, (S.t - (n.chargeDone - 0.35)) / 0.35) : 0;
        c.fillStyle = '#04150d'; c.beginPath(); c.arc(0, 0, 22, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * cp); c.lineWidth = 7; c.strokeStyle = '#04150d'; c.stroke();
        c.font = 'bold 13px sans-serif'; c.fillText('蓄', 0, 0);
      } else if (n.type === 'rush') { c.fillText('x' + n.rushLeft, 0, 0); }
      else { c.fillText('◆', 0, 0); }
      c.restore();
    }
    // 飘字
    for (var f = 0; f < S.floats.length; f++) {
      var fl = S.floats[f]; c.globalAlpha = Math.min(1, fl.life); c.fillStyle = fl.color;
      c.font = 'bold 18px sans-serif'; c.textAlign = 'center'; c.fillText(fl.txt, fl.x, fl.y - (0.9 - fl.life) * 40); c.globalAlpha = 1;
    }
    // 连击火焰
    if (S.combo >= 4) { c.fillStyle = '#fb923c'; c.font = 'bold 22px sans-serif'; c.textAlign = 'center'; c.fillText('🔥 x' + comboMul() + ' 连击', W / 2, H - 18); }
  }
  function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath(); }

  function ptr(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) }; }
  function tapAt(p) {
    var best = null, bd = 1e9;
    for (var i = 0; i < S.notes.length; i++) {
      var n = S.notes[i]; if (n.type === 'decoy' || n.state !== 'active') continue;
      var d = Math.hypot(p.x - n.x, p.y - n.y);
      if (d < 42 && d < bd) { bd = d; best = n; }
    }
    if (best) { YG.click(); tapNote(best); }
    else { var decoy = null; for (var j = 0; j < S.notes.length; j++) if (S.notes[j].type === 'decoy' && Math.hypot(p.x - S.notes[j].x, p.y - S.notes[j].y) < 42) { decoy = S.notes[j]; break; } if (decoy) onMiss(decoy, 'decoy'); }
  }
  cv.addEventListener('pointerdown', function (e) { if (!S.running) return; tapAt(ptr(e)); e.preventDefault(); });
  window.addEventListener('keydown', function (e) {
    if (!S.running) return;
    var k = e.key;
    if (k === ' ' || k === 'Enter') {
      var best = null, bd = 1e9;
      for (var i = 0; i < S.notes.length; i++) { var n = S.notes[i]; if (n.type === 'decoy' || n.state !== 'active') continue; var d = Math.abs(S.t - n.hitAt); if (d < bd) { bd = d; best = n; } }
      if (best && bd <= win().g * 1.4) { YG.click(); tapNote(best); }
      e.preventDefault();
    } else if (k === '1') useItem('freeze'); else if (k === '2') useItem('cleanse'); else if (k === '3') useItem('overload');
  });
  $('shopList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-gear]'); if (!b) return;
    var g = null, key = b.getAttribute('data-gear'); for (var i = 0; i < GEARS.length; i++) if (GEARS[i].key === key) g = GEARS[i];
    if (!g) return; var lv = P.gear[key], cost = g.costs[lv + 1];
    if (lv >= g.costs.length - 1 || P.coins < cost) return;
    P.coins -= cost; P.gear[key] = lv + 1; saveP(); YG.note(5); banner('⬆ ' + g.icons[P.gear[key]]); hud();
  });
  $('itemList').addEventListener('click', function (e) { var b = e.target.closest('[data-item]'); if (b) useItem(b.getAttribute('data-item')); });
  $('levelList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-lv]'); if (!b || b.disabled) return;
    YG.click(); S.score = 0; startLevel(Number(b.getAttribute('data-lv')));
  });
  $('newBtn').addEventListener('click', function () { YG.click(); restart(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); if (S.ovAction) S.ovAction(); });

  S.ovAction = function () { S.score = 0; startLevel(0); };
  renderLevels(); renderAch(); hud(); draw();
})();
