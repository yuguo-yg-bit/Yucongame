/* 玉国游戏 · 边境要塞：长城守卫战
 * 12 关 / 建塔升级树 / 粮草营经济 / 护甲克制 / 英雄走位与技能 / 全局科技 / BOSS */
(function () {
  'use strict';
  var ID = 'mini-td';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;

  function jload(k, d) { try { return JSON.parse(localStorage.getItem('yuconfin_mtd_' + k)) || d; } catch (e) { return d; } }
  function jsave(k, v) { try { localStorage.setItem('yuconfin_mtd_' + k, JSON.stringify(v)); } catch (e) {} }
  var P = {
    stars: jload('stars', {}),   // level -> stars
    tech: jload('tech', { dmg: 0, gold: 0, interest: 0, skill: 0 }),
    ach: jload('ach', {})
  };
  function saveP() { jsave('stars', P.stars); jsave('tech', P.tech); jsave('ach', P.ach); }
  function totalStars() { var n = 0; for (var k in P.stars) n += P.stars[k]; return n; }
  function ach(k, name) { if (!P.ach[k]) { P.ach[k] = 1; saveP(); banner('🏅 ' + name); YG.note(7); } }

  /* ---------- 地图 ---------- */
  var COLS = 11, ROWS = 11, CELL = 44, OX = (W - COLS * CELL) / 2, OY = 44;
  var PATH = [];
  (function () {
    var c, r;
    for (c = 0; c < COLS; c++) PATH.push({ c: c, r: 0 });
    for (r = 1; r <= 2; r++) PATH.push({ c: COLS - 1, r: r });
    for (c = COLS - 2; c >= 0; c--) PATH.push({ c: c, r: 2 });
    for (r = 3; r <= 4; r++) PATH.push({ c: 0, r: r });
    for (c = 1; c < COLS; c++) PATH.push({ c: c, r: 4 });
    for (r = 5; r <= 6; r++) PATH.push({ c: COLS - 1, r: r });
    for (c = COLS - 2; c >= 0; c--) PATH.push({ c: c, r: 6 });
    for (r = 7; r <= 8; r++) PATH.push({ c: 0, r: r });
    for (c = 1; c < COLS; c++) PATH.push({ c: c, r: 8 });
    for (r = 9; r <= 10; r++) PATH.push({ c: COLS - 1, r: r });
    for (c = COLS - 2; c >= 0; c--) PATH.push({ c: c, r: 10 });
  })();
  var pathSet = {}; PATH.forEach(function (p, i) { pathSet[p.r + ',' + p.c] = i; });
  function posAt(i) {
    var max = PATH.length - 1, idx = Math.max(0, Math.min(max, Math.floor(i))), frac = i - Math.floor(i);
    var a = PATH[idx], b = PATH[Math.min(max, idx + 1)];
    return { x: OX + (a.c + (b.c - a.c) * frac) * CELL + CELL / 2, y: OY + (a.r + (b.r - a.r) * frac) * CELL + CELL / 2 };
  }

  /* ---------- 塔与敌人数据 ---------- */
  // dtype: pierce穿刺 magic魔法 siege攻城 normal普通 ; air: 能否打空
  var TOWERS = [
    { key: 'arrow', n: '箭塔', icon: '🏹', cost: 60, dtype: 'pierce', dmg: 13, range: 96, rate: 620, air: true, color: '#a3e635', unlock: 0, desc: '穿刺·克轻甲·可对空' },
    { key: 'cannon', n: '炮塔', icon: '💣', cost: 110, dtype: 'siege', dmg: 30, range: 104, rate: 1050, air: false, splash: 34, color: '#f4c95d', unlock: 0, desc: '攻城·溅射·克BOSS' },
    { key: 'ice', n: '冰塔', icon: '❄️', cost: 90, dtype: 'normal', dmg: 8, range: 92, rate: 560, air: true, slow: 2.2, color: '#7dd3fc', unlock: 3, desc: '减速·控制·可对空' },
    { key: 'thunder', n: '雷塔', icon: '⚡', cost: 150, dtype: 'magic', dmg: 20, range: 92, rate: 820, air: true, chain: 3, color: '#c4b5fd', unlock: 5, desc: '魔法·连锁·可对空' },
    { key: 'magic', n: '咒塔', icon: '🔮', cost: 170, dtype: 'magic', dmg: 34, range: 118, rate: 1000, air: true, color: '#f0abfc', unlock: 7, desc: '魔法·破重甲·远程' },
    { key: 'farm', n: '粮草营', icon: '🌾', cost: 100, dtype: 'none', dmg: 0, range: 0, rate: 0, color: '#fbbf24', unlock: 1, desc: '每波结算利息·经济' }
  ];
  var ENEMIES = {
    light: { n: '轻甲兵', hp: 42, speed: 40, armor: 'light', reward: 6, color: '#86efac', r: 10 },
    heavy: { n: '重甲兵', hp: 130, speed: 27, armor: 'heavy', reward: 11, color: '#94a3b8', r: 13 },
    magic: { n: '魔抗萨满', hp: 92, speed: 34, armor: 'magic', reward: 10, color: '#a78bfa', r: 11 },
    flyer: { n: '飞行兽', hp: 62, speed: 58, armor: 'light', reward: 9, color: '#fca5a5', r: 10, flying: true },
    healer: { n: '巫医', hp: 78, speed: 30, armor: 'magic', reward: 12, color: '#f9a8d4', r: 11, healer: true },
    boss: { n: '裂隙魔将', hp: 1600, speed: 20, armor: 'boss', reward: 200, color: '#ef4444', r: 22, boss: true }
  };
  var LEVELS = [
    { n: '黑风关', waves: 4, gold: 260, types: ['light'] },
    { n: '雁门隘', waves: 5, gold: 260, types: ['light', 'flyer'] },
    { n: '雁回峰', waves: 5, gold: 280, types: ['light', 'heavy'] },
    { n: '霜叶谷', waves: 6, gold: 280, types: ['light', 'heavy', 'flyer'] },
    { n: '断桥堡', waves: 6, gold: 300, types: ['heavy', 'flyer'] },
    { n: '落雁坡', waves: 7, gold: 300, types: ['light', 'heavy', 'magic'] },
    { n: '幽泉关', waves: 7, gold: 320, types: ['flyer', 'magic', 'healer'] },
    { n: '铁壁城', waves: 8, gold: 340, types: ['heavy', 'magic', 'healer'] },
    { n: '万仞墙', waves: 8, gold: 340, types: ['light', 'heavy', 'flyer', 'magic'] },
    { n: '苍狼口', waves: 9, gold: 360, types: ['heavy', 'flyer', 'healer', 'magic'] },
    { n: '裂隙前哨', waves: 9, gold: 380, types: ['heavy', 'magic', 'healer', 'flyer'] },
    { n: '裂隙核心', waves: 10, gold: 420, types: ['light', 'heavy', 'magic', 'flyer', 'healer'], boss: true }
  ];

  function dmgMul(dtype, armor) {
    if (dtype === 'pierce' && armor === 'light') return 1.5;
    if (dtype === 'pierce' && armor === 'heavy') return 0.6;
    if (dtype === 'magic' && armor === 'heavy') return 1.8;
    if (dtype === 'magic' && armor === 'magic') return 0.45;
    if (dtype === 'siege' && (armor === 'boss' || armor === 'heavy')) return 1.35;
    return 1;
  }
  function techDmg() { return 1 + P.tech.dmg * 0.1; }
  function techGold() { return P.tech.gold * 45; }
  function techInterest() { return 0.05 + P.tech.interest * 0.04; }
  function skillCd() { return 18 - P.tech.skill * 3; }

  /* ---------- 运行时 ---------- */
  var S = {
    level: 0, wave: 0, gold: 0, lives: 20, score: 0,
    towers: [], enemies: [], bullets: [], effects: [],
    selected: -1, selType: 0, spawning: 0, spawnT: 0, spawnList: [],
    between: 0, running: false, waveActive: false, leaked: 0, kills: 0,
    hero: { x: OX + CELL * 5.5, y: OY + CELL * 5.5, cd: 0 }, heroDrag: false,
    banner: '', msg: '', msgT: 0
  };
  var raf = 0, last = 0;
  var ovNext = restart;

  function banner(t) { var b = $('banner'); b.textContent = t; b.classList.add('show'); clearTimeout(b._t); b._t = setTimeout(function () { b.classList.remove('show'); }, 1600); }
  function toast(t) { S.msg = t; S.msgT = 1500; }

  function startLevel(lv) {
    S.level = lv;
    var L = LEVELS[lv];
    S.wave = 0; S.lives = 20; S.gold = L.gold + techGold();
    S.towers = []; S.enemies = []; S.bullets = []; S.effects = [];
    S.selected = -1; S.leaked = 0; S.kills = 0; S.between = 2.2; S.waveActive = false;
    S.hero.x = OX + CELL * 5.5; S.hero.y = OY + CELL * 5.5; S.hero.cd = 0;
    var locked = TOWERS.findIndex(function (t) { return t.unlock > lv; });
    S.selType = locked === -1 ? 0 : Math.max(0, locked - 1);
    S.running = true;
    $('overlay').classList.add('hidden');
    banner('第 ' + (lv + 1) + ' 关 · ' + L.n);
    hud(); renderSide();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function restart() { S.score = 0; startLevel(0); }

  function makeWave() {
    var L = LEVELS[S.level], w = S.wave, list = [];
    var count = 6 + w * 2 + S.level;
    for (var i = 0; i < count; i++) {
      var t = L.types[YG.randInt(L.types.length)];
      // 后面波次提高重甲/精英比例
      if (w > L.waves * 0.6 && L.types.length > 1 && Math.random() < 0.35) t = L.types[L.types.length - 1];
      list.push(t);
    }
    if (L.boss && S.wave === L.waves) list.push('boss');
    S.spawnList = list; S.spawning = list.length; S.spawnT = 500; S.waveActive = true;
    banner(L.boss && S.wave === L.waves ? '⚠ BOSS 波 · 裂隙魔将' : '第 ' + (S.wave + 1) + ' 波来袭');
    YG.tone(330, .12, 'square', .05);
  }
  function spawnEnemy(type) {
    var E = ENEMIES[type], mult = (1 + S.level * 0.17) * (1 + S.wave * 0.13);
    var hp = Math.round(E.hp * mult);
    S.enemies.push({
      type: type, hp: hp, max: hp, speed: E.speed * (1 + S.level * 0.015), armor: E.armor,
      reward: E.reward, color: E.color, r: E.r, flying: !!E.flying, healer: !!E.healer, boss: !!E.boss,
      i: 0, slow: 0, stun: 0, phase: 0
    });
  }

  function placeTower(r, c) {
    if (pathSet[r + ',' + c] !== undefined) { toast('这是敌人通道'); YG.bad(); return; }
    if (S.towers.some(function (t) { return t.r === r && t.c === c; })) { toast('这里已有建筑'); return; }
    var T = TOWERS[S.selType];
    if (T.unlock > S.level) { toast('该建筑尚未解锁'); YG.bad(); return; }
    if (S.gold < T.cost) { toast('军饷不足 ¥' + T.cost); YG.bad(); return; }
    S.gold -= T.cost;
    S.towers.push({ r: r, c: c, type: S.selType, lv: 1, cd: 0, angle: 0 });
    toast('建好 ' + T.n); YG.good(); hud();
  }
  function upgradeTower(t) {
    if (t.lv >= 3) { toast('已满级'); return; }
    var cost = Math.round(TOWERS[t.type].cost * (0.7 + t.lv * 0.6));
    if (S.gold < cost) { toast('升级需要 ¥' + cost); YG.bad(); return; }
    S.gold -= cost; t.lv++; toast(TOWERS[t.type].n + ' 升至 Lv' + t.lv); YG.good(); hud(); renderSide();
  }
  function sellTower(t) {
    var refund = Math.round(TOWERS[t.type].cost * (0.5 + (t.lv - 1) * 0.35));
    S.gold += refund; S.towers.splice(S.towers.indexOf(t), 1); S.selected = -1;
    toast('拆除返还 ¥' + refund); YG.click(); hud(); renderSide();
  }
  function towerStats(t) {
    var T = TOWERS[t.type], k = 1 + (t.lv - 1) * 0.6;
    return { dmg: T.dmg * k * techDmg(), range: T.range * (1 + (t.lv - 1) * 0.12), rate: T.rate / (1 + (t.lv - 1) * 0.15), T: T };
  }

  function endWave() {
    S.waveActive = false;
    // 粮草营利息
    var farms = S.towers.filter(function (t) { return TOWERS[t.type].key === 'farm'; });
    var interest = 0;
    farms.forEach(function (f) { interest += Math.round(TOWERS[f.type].cost * (0.06 + (f.lv - 1) * 0.03)); });
    if (interest > 0) { S.gold += interest; S.score += interest; toast('粮草营结算 +¥' + interest); YG.good(); }
    if (S.wave >= LEVELS[S.level].waves) { winLevel(); return; }
    S.between = 2.6; banner('本波清空 · 整备中');
    hud();
  }
  function winLevel() {
    var st = S.leaked === 0 ? 3 : S.leaked <= 3 ? 2 : 1;
    var prev = P.stars[S.level] || 0;
    if (st > prev) { P.stars[S.level] = st; saveP(); }
    var reward = 120 + S.level * 40 + st * 60;
    S.gold += reward; S.score += reward + S.lives * 15;
    if (S.leaked === 0) ach('perfect', '零漏怪守关');
    if (S.level === 11) { ach('boss', '斩裂隙魔将'); finish(true); return; }
    S.running = false;
    $('ovTitle').textContent = '🏆 第 ' + (S.level + 1) + ' 关守住！';
    $('ovText').innerHTML = '评级 <b>' + '⭐'.repeat(st) + '</b> · 漏怪 ' + S.leaked + ' · 剩余城门 ' + S.lives +
      '<br>奖励 ¥' + reward + '。攒星星升级永久科技，下一关更轻松。';
    $('ovAgain').textContent = '进入第 ' + (S.level + 2) + ' 关';
    ovNext = function () { startLevel(S.level + 1); };
    $('overlay').classList.remove('hidden'); hud(); renderSide(); YG.good();
  }
  function finish(win) {
    S.running = false;
    var isNew = YG.best(ID + '_best', S.score);
    $('ovTitle').textContent = win ? '🐉 裂隙魔将伏诛 · 北境长宁' : '城门失守';
    $('ovText').innerHTML = '总分 <b>' + S.score + '</b> · 击杀 ' + S.kills + ' · 收集星星 ' + totalStars() +
      (isNew ? ' 🎉 新纪录！' : '') + '<br>最高分将在榜单展示。';
    $('ovAgain').textContent = '再战战役'; ovNext = restart;
    $('overlay').classList.remove('hidden'); hud(); YG.good();
  }
  function loseLife(n) {
    S.lives -= n; S.leaked++;
    YG.bad();
    if (S.lives <= 0) { S.lives = 0; finish(false); return true; }
    return false;
  }

  function heroSkill() {
    if (!S.running || S.hero.cd > 0) { toast('技能冷却中'); return; }
    S.hero.cd = skillCd();
    var dmg = 90 + S.level * 18;
    S.enemies.forEach(function (e) { e.hp -= dmg * dmgMul('siege', e.armor); e.stun = 1.4; });
    S.effects.push({ kind: 'meteor', t: 1 });
    banner('💥 守将技能 · 天火焚敌'); YG.tone(140, .4, 'sawtooth', .09); hud();
  }

  function update(dt) {
    if (S.msgT > 0) S.msgT -= dt * 1000;
    if (S.hero.cd > 0) S.hero.cd -= dt;
    // 波次调度
    if (!S.waveActive) {
      S.between -= dt;
      if (S.between <= 0 && S.wave < LEVELS[S.level].waves) { S.wave++; makeWave(); }
      return;
    }
    if (S.spawning > 0) {
      S.spawnT -= dt * 1000;
      if (S.spawnT <= 0) {
        spawnEnemy(S.spawnList[S.spawnList.length - S.spawning]);
        S.spawning--; S.spawnT = Math.max(230, 560 - S.wave * 22);
      }
    }
    // 敌人
    for (var i = S.enemies.length - 1; i >= 0; i--) {
      var e = S.enemies[i];
      if (e.hp <= 0) {
        S.gold += e.reward; S.score += e.reward + (e.boss ? 500 : 5); S.kills++;
        S.effects.push({ kind: 'coin', x: posAt(e.i).x, y: posAt(e.i).y, t: 1, txt: '+' + e.reward });
        S.enemies.splice(i, 1); hud(); continue;
      }
      if (e.stun > 0) { e.stun -= dt; continue; }
      var sp = e.speed * (e.slow > 0 ? 0.55 : 1);
      if (e.slow > 0) e.slow -= dt;
      e.i += sp * dt / CELL;
      if (e.boss) {
        var ratio = e.hp / e.max;
        e.phase = ratio > 0.66 ? 0 : ratio > 0.33 ? 1 : 2;
        if (e.phase >= 1 && Math.random() < dt * 0.8) { // 召唤
          var mi = posAt(e.i); S.effects.push({ kind: 'ring', x: mi.x, y: mi.y, t: 1 });
          if (S.enemies.length < 40) spawnEnemy('light');
        }
      }
      if (e.i >= PATH.length - 1) {
        S.enemies.splice(i, 1);
        if (loseLife(e.boss ? 5 : 1)) return;
      }
    }
    // 治疗者
    S.enemies.forEach(function (h) {
      if (!h.healer) return;
      var p = posAt(h.i);
      S.enemies.forEach(function (o) {
        if (o === h || o.hp <= 0) return;
        var q = posAt(o.i);
        if (Math.hypot(p.x - q.x, p.y - q.y) < 70) o.hp = Math.min(o.max, o.hp + 9 * dt);
      });
    });
    // 塔开火
    S.towers.forEach(function (t) {
      var T = TOWERS[t.type]; if (T.key === 'farm') return;
      var st = towerStats(t); t.cd -= dt * 1000;
      var tx = OX + t.c * CELL + CELL / 2, ty = OY + t.r * CELL + CELL / 2;
      var targets = [];
      S.enemies.forEach(function (e) {
        if (e.flying && !T.air) return;
        var p = posAt(e.i);
        if (Math.hypot(p.x - tx, p.y - ty) < st.range) targets.push({ e: e, x: p.x, y: p.y });
      });
      targets.sort(function (a, b) { return b.e.i - a.e.i; }); // 打最前面的
      if (targets.length && t.cd <= 0) {
        var tg = targets[0]; t.cd = st.rate; t.angle = Math.atan2(tg.y - ty, tg.x - tx);
        S.bullets.push({ x: tx, y: ty, target: tg.e, dmg: st.dmg, dtype: T.dtype, splash: T.splash || 0, slow: T.slow || 0, chain: T.chain || 0, color: T.color });
        ctx.globalAlpha = 1;
      }
    });
    // 子弹
    for (var b = S.bullets.length - 1; b >= 0; b--) {
      var bu = S.bullets[b], idx = S.enemies.indexOf(bu.target);
      if (idx < 0) { S.bullets.splice(b, 1); continue; }
      var p = posAt(bu.target.i), d = Math.hypot(p.x - bu.x, p.y - bu.y);
      if (d < 9) {
        var hitList = [bu.target];
        if (bu.splash) S.enemies.forEach(function (e) { var q = posAt(e.i); if (e !== bu.target && Math.hypot(q.x - p.x, q.y - p.y) < bu.splash) hitList.push(e); });
        if (bu.chain) {
          var chainN = bu.chain, from = p;
          for (var ci = 0; ci < chainN; ci++) {
            var near = null, nd = 70;
            S.enemies.forEach(function (e) { if (hitList.indexOf(e) >= 0) return; var q = posAt(e.i); var dd = Math.hypot(q.x - from.x, q.y - from.y); if (dd < nd) { nd = dd; near = e; } });
            if (near) { hitList.push(near); from = posAt(near.i); }
          }
        }
        hitList.forEach(function (e, hi2) {
          e.hp -= bu.dmg * dmgMul(bu.dtype, e.armor) * (hi2 > 0 ? 0.7 : 1);
          if (bu.slow) e.slow = bu.slow;
        });
        S.effects.push({ kind: 'hit', x: p.x, y: p.y, t: .5, color: bu.color });
        S.bullets.splice(b, 1);
      } else { bu.x += (p.x - bu.x) / d * 380 * dt; bu.y += (p.y - bu.y) / d * 380 * dt; }
    }
    // 守将自动攻击
    var hcd = S.hero._cd || 0; hcd -= dt;
    if (hcd <= 0) {
      var target = null, bd = 108;
      S.enemies.forEach(function (e) { var p = posAt(e.i); var dd = Math.hypot(p.x - S.hero.x, p.y - S.hero.y); if (dd < bd) { bd = dd; target = e; } });
      if (target) { target.hp -= (16 + S.level * 2) * dmgMul('normal', target.armor); hcd = 0.7; S.effects.push({ kind: 'hit', x: S.hero.x, y: S.hero.y - 12, t: .4, color: '#fde047' }); }
    }
    S.hero._cd = hcd;
    // 特效
    for (var ei = S.effects.length - 1; ei >= 0; ei--) { S.effects[ei].t -= dt * 2; if (S.effects[ei].t <= 0) S.effects.splice(ei, 1); }
    // 波次结束判定
    if (S.spawning === 0 && S.enemies.length === 0) endWave();
  }

  function draw() {
    ctx.fillStyle = '#07120d'; ctx.fillRect(0, 0, W, H);
    // 网格
    for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) {
      var x = OX + c * CELL, y = OY + r * CELL;
      var onPath = pathSet[r + ',' + c] !== undefined;
      ctx.fillStyle = onPath ? '#1c5a38' : 'rgba(34,197,94,.05)';
      ctx.fillRect(x + 1, y + 1, CELL - 2, CELL - 2);
      ctx.strokeStyle = 'rgba(74,222,128,.1)'; ctx.strokeRect(x + 1.5, y + 1.5, CELL - 3, CELL - 3);
    }
    // 城门终点
    var end = posAt(PATH.length - 1);
    ctx.fillStyle = '#f87171'; ctx.fillRect(end.x - 14, end.y - 14, 28, 28);
    ctx.fillStyle = '#450a0a'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('城', end.x, end.y);
    // 塔
    S.towers.forEach(function (t) {
      var T = TOWERS[t.type], tx = OX + t.c * CELL + CELL / 2, ty = OY + t.r * CELL + CELL / 2;
      if (T.key === 'farm') {
        ctx.fillStyle = '#78350f'; ctx.fillRect(tx - 16, ty - 14, 32, 28);
        ctx.fillStyle = '#fbbf24'; ctx.font = '19px sans-serif'; ctx.fillText('🌾', tx, ty);
      } else {
        ctx.fillStyle = 'rgba(163,230,53,.1)'; ctx.beginPath(); ctx.arc(tx, ty, CELL / 2 - 4, 0, 7); ctx.fill();
        ctx.fillStyle = T.color; ctx.font = '22px sans-serif'; ctx.fillText(T.icon, tx, ty);
        // 等级点
        for (var q = 0; q < t.lv; q++) { ctx.fillStyle = '#fde047'; ctx.fillRect(tx - 9 + q * 7, ty + 13, 5, 3); }
      }
      if (S.selected === t) { ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2; ctx.strokeRect(tx - CELL / 2 + 2, ty - CELL / 2 + 2, CELL - 4, CELL - 4); }
    });
    // 敌人
    S.enemies.forEach(function (e) {
      var p = posAt(e.i);
      ctx.fillStyle = e.color; ctx.beginPath(); ctx.arc(p.x, p.y, e.r, 0, 7); ctx.fill();
      if (e.flying) { ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(p.x, p.y, e.r + 4, 4, 0, 0, 7); ctx.stroke(); }
      if (e.stun > 0) { ctx.fillStyle = '#fde047'; ctx.font = '10px sans-serif'; ctx.fillText('✦', p.x, p.y - e.r - 4); }
      ctx.fillStyle = '#04150d'; ctx.fillRect(p.x - e.r, p.y - e.r - 6, e.r * 2, 3);
      ctx.fillStyle = e.boss ? '#ef4444' : '#a3e635'; ctx.fillRect(p.x - e.r, p.y - e.r - 6, e.r * 2 * Math.max(0, e.hp / e.max), 3);
      if (e.boss) { ctx.fillStyle = '#fecaca'; ctx.font = 'bold 10px sans-serif'; ctx.fillText('魔将 ' + ['Ⅰ','Ⅱ','Ⅲ'][e.phase], p.x, p.y - e.r - 12); }
    });
    // 子弹
    S.bullets.forEach(function (b) { ctx.fillStyle = b.color; ctx.beginPath(); ctx.arc(b.x, b.y, 3, 0, 7); ctx.fill(); });
    // 特效
    S.effects.forEach(function (fx) {
      ctx.globalAlpha = Math.max(0, fx.t);
      if (fx.kind === 'coin') { ctx.fillStyle = '#facc15'; ctx.font = 'bold 12px sans-serif'; ctx.fillText(fx.txt, fx.x, fx.y - 12); }
      else if (fx.kind === 'hit') { ctx.fillStyle = fx.color || '#fff'; ctx.beginPath(); ctx.arc(fx.x, fx.y, 5, 0, 7); ctx.fill(); }
      else if (fx.kind === 'ring') { ctx.strokeStyle = '#f0abfc'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(fx.x, fx.y, 20 * (1.2 - fx.t), 0, 7); ctx.stroke(); }
      ctx.globalAlpha = 1;
    });
    if (S.effects.some(function (f) { return f.kind === 'meteor'; })) { ctx.fillStyle = 'rgba(253,224,71,.18)'; ctx.fillRect(0, 0, W, H); }
    // 守将
    ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(S.hero.x, S.hero.y, 13, 0, 7); ctx.fill();
    ctx.fillStyle = '#713f12'; ctx.font = '14px sans-serif'; ctx.fillText('⚔', S.hero.x, S.hero.y);
    // 顶部 HUD
    ctx.fillStyle = 'rgba(2,6,23,.88)'; ctx.fillRect(0, 0, W, 26);
    ctx.fillStyle = '#a3e635'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('第' + (S.level + 1) + '关 ' + LEVELS[S.level].n, 8, 13);
    ctx.fillStyle = '#facc15'; ctx.fillText('¥' + S.gold, 150, 13);
    ctx.fillStyle = S.lives > 5 ? '#86efac' : '#f87171'; ctx.fillText('城门 ' + S.lives, 226, 13);
    ctx.fillStyle = '#cbd5e1'; ctx.fillText('波 ' + S.wave + '/' + LEVELS[S.level].waves, 310, 13);
    ctx.textAlign = 'right'; ctx.fillStyle = S.hero.cd > 0 ? '#64748b' : '#f0abfc'; ctx.fillText(S.hero.cd > 0 ? '技能 ' + Math.ceil(S.hero.cd) + 's' : '技能就绪 Q', W - 8, 13);
    ctx.textBaseline = 'alphabetic';
    if (S.msgT > 0) { ctx.fillStyle = 'rgba(2,6,23,.85)'; ctx.fillRect(W / 2 - 140, H - 34, 280, 26); ctx.fillStyle = '#fde047'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(S.msg, W / 2, H - 17); }
  }

  function loop(ts) {
    if (!S.running) return;
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    update(dt); draw();
  }

  function hud() {
    $('score').textContent = S.score; $('extra').textContent = S.gold; $('life').textContent = S.lives;
    $('stars').textContent = totalStars(); $('best').textContent = YG.best(ID + '_best') || 0;
    $('lvTag').textContent = '第 ' + (S.level + 1) + ' 关 · ' + LEVELS[S.level].n;
    $('lvTag').classList.toggle('boss', !!LEVELS[S.level].boss);
    $('waveTag').textContent = '波次 ' + S.wave + '/' + LEVELS[S.level].waves;
    $('skillBtn').disabled = S.hero.cd > 0;
    $('skillBtn').textContent = S.hero.cd > 0 ? '⏳ ' + Math.ceil(S.hero.cd) + 's' : '💥 英雄技能';
  }
  function renderSide() {
    $('towerList').innerHTML = TOWERS.map(function (T, i) {
      var lock = T.unlock > S.level;
      return '<button class="tower-btn ' + (i === S.selType ? 'cur' : '') + (lock ? ' lock' : '') + '" data-tower="' + i + '" ' + (lock ? 'disabled' : '') + '><span>' + T.icon + ' ' + T.n + '</span><b>' + (lock ? 'Lv' + (T.unlock + 1) + '解锁' : '¥' + T.cost) + '</b></button>';
    }).join('');
    if (S.selected >= 0 && S.towers[S.selected]) {
      var t = S.towers[S.selected], st = towerStats(t), T = TOWERS[t.type];
      var upCost = Math.round(T.cost * (0.7 + t.lv * 0.6));
      $('selPanel').innerHTML = '<b>' + T.icon + ' ' + T.n + ' Lv' + t.lv + '</b><br>' + T.desc +
        (T.key === 'farm' ? '<br>每波结算利息' : '<br>伤害 ' + Math.round(st.dmg) + ' · 射程 ' + Math.round(st.range)) +
        '<br><button id="upBtn" ' + (t.lv >= 3 || S.gold < upCost ? 'disabled' : '') + '>升级 ' + (t.lv >= 3 ? '满级' : '¥' + upCost) + '</button>' +
        '<button id="sellBtn">拆除 +¥' + Math.round(T.cost * (0.5 + (t.lv - 1) * 0.35)) + '</button>';
      $('upBtn').onclick = function () { upgradeTower(t); };
      $('sellBtn').onclick = function () { sellTower(t); };
    } else $('selPanel').innerHTML = '点击已建的塔查看升级 / 出售';
    $('heroPanel').innerHTML = '🗡 守将 · 自动攻击附近敌人<br>拖动地图上金色圆点走位补防；<b style="color:var(--lime)">Q / 按钮</b> 释放天火焚敌（全屏伤害+眩晕）。';
    $('lvDmg').textContent = 'Lv' + P.tech.dmg; $('lvGold').textContent = 'Lv' + P.tech.gold;
    $('lvInt').textContent = 'Lv' + P.tech.interest; $('lvSkill').textContent = 'Lv' + P.tech.skill;
  }

  /* ---------- 事件 ---------- */
  cv.addEventListener('pointerdown', function (e) {
    if (!S.running) return;
    var rc = cv.getBoundingClientRect();
    var x = (e.clientX - rc.left) / rc.width * W, y = (e.clientY - rc.top) / rc.height * H;
    if (Math.hypot(x - S.hero.x, y - S.hero.y) < 20) { S.heroDrag = true; return; }
    var c = Math.floor((x - OX) / CELL), r = Math.floor((y - OY) / CELL);
    if (c < 0 || c >= COLS || r < 0 || r >= ROWS) return;
    var existing = S.towers.findIndex(function (t) { return t.r === r && t.c === c; });
    if (existing >= 0) { S.selected = existing; YG.click(); renderSide(); return; }
    S.selected = -1; placeTower(r, c); renderSide();
  });
  cv.addEventListener('pointermove', function (e) {
    if (!S.heroDrag) return;
    var rc = cv.getBoundingClientRect();
    var x = (e.clientX - rc.left) / rc.width * W, y = (e.clientY - rc.top) / rc.height * H;
    S.hero.x = Math.max(10, Math.min(W - 10, x)); S.hero.y = Math.max(28, Math.min(H - 10, y));
  });
  document.addEventListener('pointerup', function () { S.heroDrag = false; });
  document.addEventListener('keydown', function (e) {
    if (['1','2','3','4','5','6'].indexOf(e.key) >= 0) {
      var i = Number(e.key) - 1;
      if (i < TOWERS.length && TOWERS[i].unlock <= S.level) { S.selType = i; YG.click(); renderSide(); }
    }
    if (e.key === ' ') { if (S.running && !S.waveActive && S.wave < LEVELS[S.level].waves) { S.between = 0; } e.preventDefault(); }
    if (e.key === 'q' || e.key === 'Q') heroSkill();
  });
  $('towerList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-tower]'); if (!b || b.disabled) return;
    S.selType = Number(b.getAttribute('data-tower')); YG.click(); renderSide();
  });
  $('startWaveBtn').addEventListener('click', function () { if (S.running && !S.waveActive) S.between = 0; });
  $('skillBtn').addEventListener('click', heroSkill);
  $('newBtn').addEventListener('click', function () { YG.click(); ovNext = restart; restart(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); ovNext(); });

  /* ---------- 科技 ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.tech'), function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-t');
      if (P.tech[k] >= 3) { toast('已满级'); return; }
      var cost = 3 + P.tech[k] * 3;
      if (totalStars() < cost) { toast('星星不足（需 ' + cost + '）'); YG.bad(); return; }
      // 用累计星数消费：记录已花费
      var spent = jload('spent', 0);
      var earned = totalStars();
      if (earned - spent < cost) { toast('可用星星不足'); YG.bad(); return; }
      jsave('spent', spent + cost); P.tech[k]++; saveP();
      toast('科技提升！'); YG.good(); renderSide();
    });
  });

  hud(); renderSide(); draw();
})();
