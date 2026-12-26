/* 气球嘉年华 · 庆典承包：备货接单 / 风偏飞镖 / 连珠连锁 / 禁爆灯笼 / 8 场节庆 */
(function () {
  'use strict';
  var ID = 'balloon-pop-3d';
  var $ = function (id) { return document.getElementById(id); };
  var DAYS = 8, ACH_KEY = 'yuconfin_ach_' + ID;
  var W = 900, H = 430;
  var COLORS = [
    { k: 'r', n: '朱红', c: '#ef4444' }, { k: 'p', n: '桃粉', c: '#f472b6' },
    { k: 'b', n: '天蓝', c: '#38bdf8' }, { k: 'y', n: '明黄', c: '#f4c95d' },
    { k: 'g', n: '青绿', c: '#4ade80' }
  ];
  var CMAP = {}; COLORS.forEach(function (x) { CMAP[x.k] = x; });
  var DARTS = [
    { k: 'wood', n: '木镖', i: '📍', d: '常规', cost: 1, speed: 780, wind: 1, split: false },
    { k: 'iron', n: '铁镖', i: '📌', d: '抗风 60%', cost: 3, speed: 880, wind: .4, split: false },
    { k: 'chain', n: '连珠镖', i: '✨', d: '必触发连爆', cost: 5, speed: 800, wind: 1, split: true },
    { k: 'slow', n: '慢风镖', i: '🪶', d: '几乎不受风偏', cost: 4, speed: 640, wind: .08, split: false }
  ];
  var DMAP = {}; DARTS.forEach(function (x) { DMAP[x.k] = x; });
  var UPGRADES = [
    { k: 'dart', n: '飞镖精工', d: '每级飞行更快、风偏更小、判定半径 +3', max: 3, cost: [100, 190, 310] },
    { k: 'pump', n: '打气筒', d: '每级氦气上限 +12、补气泵回气更多', max: 3, cost: [90, 175, 280] },
    { k: 'meter', n: '风向仪', d: 'Lv1 显示漂移预测线，Lv2/3 显示阵风预警', max: 3, cost: [95, 180, 290] },
    { k: 'box', n: '备球箱', d: '每级开场球皮 +6、订单报酬 +8%', max: 2, cost: [110, 215] },
    { k: 'net', n: '护棚网', d: '每级灯笼误爆惩罚 −30%，口碑恢复更快', max: 2, cost: [120, 230] }
  ];
  var RESEARCH = [
    { k: 'steady', n: '稳手诀', d: '连击倍率上限由 1.2 提升至 1.8', cost: 145 },
    { k: 'wind', n: '看风术', d: '全飞镖抗风 +35%，金愿球飞行时间 +2 秒', cost: 170 },
    { k: 'chain', n: '连锁绑法', d: '连珠球连锁半径 +45%、额外波及 1 只', cost: 205 }
  ];
  var ACHV = [
    { k: 'first', n: '开摊大吉', d: '完成第一场节庆' },
    { k: 'chain2', n: '一镖双珠', d: '单发连珠引爆 ≥3 只气球' },
    { k: 'combo10', n: '十连不落', d: '达成 10 连爆' },
    { k: 'gold5', n: '金愿满收', d: '单场爆中 5 个金愿球' },
    { k: 'zero', n: '零误爆之夜', d: '单场零灯笼误爆且零脱靶过多' },
    { k: 'rich', n: '日进斗金', d: '单场营收 ≥ ¥260' },
    { k: 'fame', n: '有口皆碑', d: '口碑达到 90' },
    { k: 'allup', n: '彩球名摊', d: '任意 3 条升级线升满' },
    { k: 'day6', n: '庙会红人', d: '完成第 6 场节庆' },
    { k: 'boss', n: '万球升空', d: '第 8 场皇城大典三单全成且误爆 ≤2' }
  ];
  var NAMES = ['花朝', '巷集', '灯船', '夏夜', '丰稔', '庙会', '霜降灯会', '皇城万球大典'];

  var S = null, raf = 0, last = 0, toastTimer = 0, uiTick = 0, tGlobal = 0;
  var balloons = [], dartsFly = [], particles = [], playTime = 0, spawnTimer = 0, gust = 0;
  var aim = { x: 450, y: 210 }, selDart = 'wood', skillCd = { wind: 0, chain: 0, pump: 0 }, steadyTime = 0, chainNext = false;

  function sfx(k) {
    try {
      if (k === 'good') YG.good();
      else if (k === 'bad') YG.bad();
      else if (k === 'coin') { YG.tone(880, .08, 'sine', .06); setTimeout(function () { YG.tone(1180, .12, 'sine', .05); }, 60); }
      else if (k === 'pop') YG.tone(400 + Math.random() * 220, .07, 'triangle', .07);
      else if (k === 'chain') { YG.tone(520, .08, 'sine', .07); setTimeout(function () { YG.tone(780, .1, 'sine', .06); }, 60); }
      else YG.click();
    } catch (e) {}
  }
  function toast(msg) {
    var e = $('toast'); e.textContent = msg; e.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { e.classList.remove('show'); }, 1300);
  }
  function comboPop(txt) {
    var e = $('comboPop'); e.textContent = txt; e.classList.add('show');
    clearTimeout(e._t); e._t = setTimeout(function () { e.classList.remove('show'); }, 1100);
  }
  function log(msg) {
    var e = $('log'); var d = document.createElement('div'); d.innerHTML = msg;
    e.insertBefore(d, e.firstChild); while (e.children.length > 24) e.removeChild(e.lastChild);
  }
  function getAch() { try { return JSON.parse(localStorage.getItem(ACH_KEY) || '{}'); } catch (e) { return {}; } }
  function unlock(k) {
    var a = getAch(); if (a[k]) return;
    var def = null; ACHV.forEach(function (x) { if (x.k === k) def = x; });
    if (!def) return;
    a[k] = 1; try { localStorage.setItem(ACH_KEY, JSON.stringify(a)); } catch (e) {}
    toast('🏅 成就达成：' + def.n); log('🏅 解锁成就 <b>' + def.n + '</b>'); sfx('coin');
  }
  function addScore(v) { S.score = Math.max(0, S.score + v); if (window.YG) YG.best(ID, S.score); }
  function maxHelium() { return 40 + S.up.pump * 12; }

  function newGame() {
    S = {
      phase: 'idle', day: 1, cash: 220, rep: 60, score: 0, stars: 0, combo: 0, maxCombo: 0,
      up: { dart: 0, pump: 0, meter: 0, box: 0, net: 0 }, res: {},
      helium: 40, skins: 12, darts: 18, selDart: 'wood',
      wind: 1, orders: [], selOrder: 0, fs: null, ovMode: 'start', paused: false
    };
    rollMorning();
    $('ovTitle').textContent = '气球嘉年华 · 庆典承包';
    $('ovText').textContent = '每场先补氦气、球皮与飞镖并接下庆典订单，再用飞镖预判风向引爆气球：彩色球交订单，金愿球赏钱高，连珠球连锁炸开一片，务必避开灯笼禁爆球。道具 Q 稳风夹、W 连爆镖、E 补气泵。八场节庆后迎战皇城万球大典。';
    $('ovStat').innerHTML = '起始资金 ¥220 · 口碑 60 · 8 场节庆 · 10 项成就';
    $('ovAgain').textContent = '开摊营业';
    $('overlay').classList.remove('hidden');
    renderUI();
  }
  function rollMorning() {
    var d = S.day;
    S.wind = Math.min(6, Math.max(1, Math.round(d * .75 + (Math.random() - .5) * 1.4)));
    S.helium = Math.min(maxHelium(), S.helium);
    S.skins = Math.max(S.skins, 8 + S.up.box * 6);
    var cnt = d >= 8 ? 3 : d >= 5 ? 2 : 1;
    S.orders = [];
    for (var i = 0; i < cnt; i++) {
      var col = COLORS[YG.randInt(COLORS.length)];
      var need = 4 + YG.randInt(3 + Math.floor(d / 2));
      var gold = d >= 2 ? 1 + Math.floor(d / 3) : 0;
      var chain = d >= 4 ? 1 + YG.randInt(2) : 0;
      S.orders.push({
        name: ['花朝会', '绸缎庄', '灯船坊', '书院', '丰稔庙会', '汽船行', '皇城织造署', '万球大典'][Math.min(7, d - 1)],
        col: col.k, colN: col.n, colI: col.c,
        need: need, gold: gold, chain: chain,
        reward: Math.round((55 + need * 10 + gold * 30 + chain * 24) * (1 + S.up.box * .08))
      });
    }
    S.selOrder = 0;
  }
  function buySupply(k) {
    var price = k === 'helium' ? 8 : k === 'skins' ? 3 : DMAP[selDart].cost;
    var qty = k === 'helium' ? 10 : k === 'skins' ? 6 : 8;
    if (S.cash < price) { toast('银两不足'); sfx('bad'); return; }
    S.cash -= price;
    if (k === 'helium') S.helium = Math.min(maxHelium(), S.helium + qty);
    else if (k === 'skins') S.skins += qty;
    else S.darts += qty;
    sfx('click'); renderUI();
  }
  function startPlay() {
    if (S.phase !== 'idle' && S.phase !== 'end') return;
    if (S.darts <= 0 || S.skins <= 0 || S.helium <= 0) { toast('先补氦气、球皮与飞镖'); sfx('bad'); return; }
    S.phase = 'play'; S.paused = false; S.combo = 0;
    S.fs = { time: S.day === 8 ? 80 : 54, pop: 0, gold: 0, chain: 0, lantern: 0, miss: 0, pts: 0, rev: 0, chainMax: 0, col: {} };
    balloons = []; dartsFly = []; particles = [];
    selDart = 'wood'; skillCd = { wind: 0, chain: 0, pump: 0 }; steadyTime = 0; chainNext = false;
    var n = Math.min(46, 16 + S.day * 3.6 + S.up.box * 3);
    n = Math.min(n, S.skins);
    for (var i = 0; i < n; i++) balloons.push(makeBalloon());
    playTime = S.fs.time; spawnTimer = 3.2;
    $('overlay').classList.add('hidden');
    log('🎈 第 ' + S.day + ' 场「' + NAMES[S.day - 1] + '」开演，风力 ' + S.wind + ' 级，气球 ' + n + ' 只');
    renderUI();
  }
  function makeBalloon() {
    var d = S.day, r = Math.random();
    var kind = 'normal';
    if (d >= 3 && r < .08) kind = 'lantern';
    else if (d >= 4 && r < .19) kind = 'chain';
    else if (d >= 5 && r < .28) kind = 'thick';
    else if (r < .10 + d * .01) kind = 'gold';
    var col = COLORS[YG.randInt(COLORS.length)];
    return {
      kind: kind, col: col.k, colN: col.n, colC: col.c,
      x: 50 + Math.random() * (W - 100), y: 65 + Math.random() * (H - 170),
      r: kind === 'gold' ? 19 : 22 + Math.random() * 5,
      hp: kind === 'thick' ? 2 : 1, phase: Math.random() * 6.28,
      vy: kind === 'gold' ? -14 - Math.random() * 8 : 0, alive: true
    };
  }
  function burst(x, y, c, n) {
    for (var i = 0; i < n; i++) particles.push({
      x: x, y: y, vx: (Math.random() - .5) * 230, vy: (Math.random() - .5) * 210,
      life: .45 + Math.random() * .45, c: c, r: 2 + Math.random() * 3.5
    });
  }
  function fireAt(x, y) {
    if (S.phase !== 'play' || S.paused) return;
    if (S.helium <= 0) { toast('氦气耗尽！按 E 补气泵'); sfx('bad'); return; }
    if (S.darts <= 0) { toast('飞镖用尽，无法发镖'); sfx('bad'); return; }
    var ar = DMAP[selDart];
    var dx = x - 450, dy = y - H + 24, len = Math.hypot(dx, dy) || 1;
    var spd = ar.speed + S.up.dart * 55;
    dartsFly.push({ x: 450, y: H - 24, vx: dx / len * spd, vy: dy / len * spd,
      wind: ar.wind * (S.res.wind ? .35 : 1) * (1 - S.up.dart * .15),
      split: ar.split || chainNext, life: 1.4, trail: [] });
    chainNext = false;
    S.darts--; S.helium = Math.max(0, S.helium - 1);
    sfx('click'); renderLive();
  }
  function popBalloon(b, fromChain) {
    if (!b.alive) return 0;
    b.hp--;
    if (b.hp > 0) { burst(b.x, b.y, '#e2e8f0', 5); return 0; }
    b.alive = false;
    if (b.kind === 'lantern') {
      S.fs.lantern++; S.combo = 0;
      var pen = Math.round((28 + S.day * 4) * (1 - S.up.net * .3));
      S.rep = Math.max(0, S.rep - pen / 4); S.cash -= pen;
      addScore(-25);
      toast('🏮 误爆灯笼球！口碑 −' + Math.round(pen / 4) + '，赔 ¥' + pen);
      log('🔥 误爆灯笼禁爆球，赔款 ¥' + pen); sfx('bad'); burst(b.x, b.y, '#f87171', 20);
      return 0;
    }
    S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo); S.fs.pop++;
    S.fs.col[b.col] = (S.fs.col[b.col] || 0) + 1;
    var mult = 1 + Math.min(S.res.steady ? 1.8 : 1.2, S.combo * .1);
    var base = b.kind === 'gold' ? 48 : b.kind === 'chain' ? 26 : b.kind === 'thick' ? 24 : 14;
    var pts = Math.round(base * mult);
    S.fs.pts += pts; S.fs.rev += Math.round(pts * .35);
    addScore(pts);
    if (b.kind === 'gold') S.fs.gold++;
    if (b.kind === 'chain') S.fs.chain++;
    burst(b.x, b.y, b.kind === 'gold' ? '#f4c95d' : b.colC, 12);
    comboPop(S.combo + ' 连爆 +' + pts); sfx(b.kind === 'chain' ? 'chain' : 'pop');
    if (S.combo >= 10) unlock('combo10');
    if (S.fs.gold >= 5) unlock('gold5');
    var chainCount = 0;
    if (b.kind === 'chain' || (fromChain && Math.random() < .35)) {
      var radius = 88 * (S.res.chain ? 1.45 : 1) + S.up.dart * 4;
      var maxChain = 2 + (S.res.chain ? 1 : 0);
      var near = balloons.filter(function (o) {
        return o.alive && o !== b && o.kind !== 'lantern' && Math.hypot(o.x - b.x, o.y - b.y) < radius;
      }).sort(function (a, c) { return Math.hypot(a.x - b.x, a.y - b.y) - Math.hypot(c.x - b.x, c.y - b.y); });
      for (var i = 0; i < Math.min(maxChain, near.length); i++) {
        var got = popBalloon(near[i], true);
        if (got) chainCount++;
      }
    }
    S.fs.chainMax = Math.max(S.fs.chainMax, chainCount);
    if (chainCount >= 2) unlock('chain2');
    return pts;
  }
  function useSkill(k) {
    if (S.phase !== 'play' || S.paused || skillCd[k] > 0) return;
    if (k === 'wind') { steadyTime = 5; skillCd.wind = 14; toast('🧲 稳风夹：5 秒内气球漂移减半'); }
    else if (k === 'chain') { chainNext = true; skillCd.chain = 16; toast('✨ 连爆镖已上膛'); }
    else if (k === 'pump') {
      S.helium = Math.min(maxHelium(), S.helium + 22 + S.up.pump * 6);
      skillCd.pump = 18; toast('💨 补气泵：氦气回升');
      balloons.forEach(function (b) { b.y = Math.max(55, b.y - 18); });
    }
    sfx('good'); renderLive();
  }

  function update(dt) {
    tGlobal += dt;
    if (S.phase !== 'play' || S.paused) return;
    playTime -= dt;
    S.fs.time = playTime;
    if (steadyTime > 0) steadyTime -= dt;
    Object.keys(skillCd).forEach(function (k) { if (skillCd[k] > 0) skillCd[k] = Math.max(0, skillCd[k] - dt); });
    S.helium = Math.max(0, S.helium - .5 * dt);
    gust = S.wind >= 3 ? Math.sin(tGlobal * 1.6) * S.wind * 7 : 0;
    spawnTimer -= dt;
    if (spawnTimer <= 0 && balloons.filter(function (b) { return b.alive; }).length < 26) {
      balloons.push(makeBalloon()); spawnTimer = Math.max(1.2, 3.2 - S.day * .2);
    }
    var drift = (S.wind * 16 + gust) * (steadyTime > 0 ? .5 : 1);
    balloons.forEach(function (b) {
      if (!b.alive) return;
      b.phase += dt * (1.2 + S.wind * .12);
      b.x += (drift + Math.sin(b.phase) * 14) * dt;
      b.y += (b.vy + Math.cos(b.phase * .8) * 11) * dt;
      if (b.kind === 'gold' && S.res.wind) b.vy *= .985;
      if (b.x > W + 40) b.x = -30;
      if (b.x < -40) b.x = W + 30;
      if (b.y < 45 || b.y > H - 80) b.vy = -b.vy * .3;
      if (S.helium <= 0) b.y += 26 * dt; // 氦气耗尽气球下沉
      b.y = Math.max(38, Math.min(H - 45, b.y));
    });
    for (var i = dartsFly.length - 1; i >= 0; i--) {
      var a = dartsFly[i];
      a.trail.push([a.x, a.y]); if (a.trail.length > 6) a.trail.shift();
      a.vx += a.wind * gust * 1.2 * dt; a.vy += 60 * dt;
      a.x += a.vx * dt; a.y += a.vy * dt; a.life -= dt;
      var hit = false;
      for (var j = 0; j < balloons.length; j++) {
        var b = balloons[j]; if (!b.alive) continue;
        if (Math.hypot(a.x - b.x, a.y - b.y) < b.r + 4 + S.up.dart * 3) {
          popBalloon(b, false); hit = true; break;
        }
      }
      if (!hit && a.y < 45) S.fs.miss++;
      if (hit || a.y < 0 || a.x < -20 || a.x > W + 20 || a.life <= 0) dartsFly.splice(i, 1);
    }
    balloons = balloons.filter(function (b) { return b.alive; });
    for (var p = particles.length - 1; p >= 0; p--) {
      var q = particles[p]; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 220 * dt; q.life -= dt;
      if (q.life <= 0) particles.splice(p, 1);
    }
    uiTick += dt;
    if (uiTick > .2) { uiTick = 0; renderLive(); }
    if (playTime <= 0 || S.darts <= 0) endDay();
  }

  function statLine() {
    var f = S.fs || { pop: 0, gold: 0, chain: 0, lantern: 0, miss: 0, pts: 0, rev: 0, chainMax: 0, col: {} };
    return '爆球 ' + f.pop + ' · 金愿 ' + f.gold + ' · 连珠 ' + f.chain + ' · 误爆灯笼 ' + f.lantern +
      ' · 脱靶 ' + f.miss + ' · 单发最多连锁 ' + f.chainMax + '<br>银两 ¥' + Math.round(S.cash) +
      ' · 口碑 ' + Math.round(S.rep) + ' · 得分 ' + S.score;
  }
  function endDay() {
    S.phase = 'end';
    var f = S.fs, ord = S.orders[S.selOrder] || S.orders[0];
    var done = S.fs.lantern < 3 && S.rep >= 20 &&
      (S.day === 8 ? S.orders.every(function (o) {
        return f.col[o.col] >= o.need && f.gold >= o.gold && f.chain >= o.chain;
      }) : (f.col[ord.col] >= ord.need && f.gold >= ord.gold && f.chain >= ord.chain));
    var reward = 0;
    if (done) {
      if (S.day === 8) reward = S.orders.reduce(function (a, o) { return a + o.reward; }, 0);
      else reward = ord.reward;
      S.cash += reward + f.rev;
      S.rep = Math.min(100, S.rep + 4 + S.up.net * 2);
      addScore(90 + reward * .3);
    } else {
      S.cash += Math.round(f.rev * .5);
      S.rep = Math.max(0, S.rep - 6);
    }
    var stars = done ? (f.lantern === 0 && f.miss <= 3 ? 3 : f.lantern <= 1 ? 2 : 1) : 0;
    S.stars += stars;
    if (reward + f.rev >= 260) unlock('rich');
    if (S.rep >= 90) unlock('fame');
    if (S.day >= 6) unlock('day6');
    if (done && f.lantern === 0) unlock('zero');
    if (Object.keys(S.up).filter(function (k) { return S.up[k] >= UPGRADES.filter(function (u) { return u.k === k; })[0].max; }).length >= 3) unlock('allup');
    if (S.day === 8 && done && f.lantern <= 2) unlock('boss');
    if (done) unlock('first');
    if (S.rep < 20 || S.cash < -100) {
      S.ovMode = 'fail';
      $('ovTitle').textContent = '彩球摊停业';
      $('ovText').textContent = '口碑跌破 20 或资金断裂，气球摊被迫收摊。可重试本场（保留 50% 资金与全部升级）或重开新局。';
      $('ovStat').innerHTML = statLine();
      $('ovAgain').textContent = '重试第 ' + S.day + ' 场';
    } else if (S.day >= DAYS) {
      if (done) {
        S.ovMode = 'win';
        $('ovTitle').textContent = '🏆 万球升空 · 玉国彩球宗师';
        $('ovText').textContent = '皇城万球大典三单全成，漫天彩球扶摇直上！你获赐「彩球宗师」金匾。';
        $('ovStat').innerHTML = statLine() + '<br>累计星级 ' + S.stars + '/24 · 成就 ' + Object.keys(getAch()).length + '/' + ACHV.length;
        $('ovAgain').textContent = '再开一局';
      } else {
        S.ovMode = 'fail';
        $('ovTitle').textContent = '大典订单未达成';
        $('ovText').textContent = '皇城大典需三张订单全数完成且误爆 ≤2。可重试第 8 场或重开新局。';
        $('ovStat').innerHTML = statLine();
        $('ovAgain').textContent = '重试第 8 场';
      }
    } else {
      S.ovMode = 'dayend';
      $('ovTitle').textContent = '第 ' + S.day + ' 场「' + NAMES[S.day - 1] + '」结算 · ' + (done ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '订单未达成');
      $('ovText').textContent = (done ? '庆典订单交付成功！' : '订单未完成，') +
        '订单奖金 ¥' + reward + ' · 爆球折现 ¥' + f.rev + ' · 最高连爆 ' + S.maxCombo;
      $('ovStat').innerHTML = statLine();
      $('ovAgain').textContent = '进入第 ' + (S.day + 1) + ' 场';
    }
    $('overlay').classList.remove('hidden'); sfx(done ? 'good' : 'bad'); renderUI();
  }

  function draw() {
    var g = $('cv').getContext('2d');
    g.clearRect(0, 0, W, H);
    var sky = g.createLinearGradient(0, 0, 0, H);
    if (S.day >= 7 || S.day === 4) { sky.addColorStop(0, '#131a36'); sky.addColorStop(1, '#2b2548'); }
    else { sky.addColorStop(0, '#123046'); sky.addColorStop(1, '#26545a'); }
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    // 彩旗
    g.strokeStyle = 'rgba(244,201,93,.35)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(0, 42); g.quadraticCurveTo(W / 2, 76, W, 42); g.stroke();
    for (var f = 0; f < 12; f++) {
      var fx = f * 78 + 20, fy = 42 + Math.sin((fx / W) * Math.PI) * 17;
      g.fillStyle = COLORS[f % COLORS.length].c;
      g.beginPath(); g.moveTo(fx, fy); g.lineTo(fx + 14, fy); g.lineTo(fx + 7, fy + 16); g.fill();
    }
    // 风向旗
    g.fillStyle = '#6b5a3a'; g.fillRect(28, H - 110, 4, 70);
    var wf = 32 + S.wind * 8 + (S.phase === 'play' ? gust * .4 : 0);
    g.fillStyle = S.wind >= 4 ? '#f87171' : '#38bdf8';
    g.beginPath(); g.moveTo(32, H - 108); g.lineTo(wf, H - 100); g.lineTo(32, H - 90); g.fill();
    g.fillStyle = '#8fae9e'; g.font = '11px sans-serif';
    g.fillText('风 →' + S.wind + ' 级', 16, H - 118);
    // 气球
    balloons.forEach(function (b) {
      var col = b.kind === 'lantern' ? '#f97316' : b.kind === 'gold' ? '#f4c95d' :
        b.kind === 'chain' ? '#c084fc' : b.kind === 'thick' ? '#94a3b8' : b.colC;
      g.strokeStyle = 'rgba(233,247,239,.28)'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(b.x, b.y + b.r);
      g.quadraticCurveTo(b.x + Math.sin(b.phase) * 9, b.y + b.r + 22, b.x + Math.sin(b.phase) * 5, b.y + b.r + 42); g.stroke();
      g.fillStyle = col;
      g.beginPath(); g.ellipse(b.x, b.y, b.r * .86, b.r, 0, 0, 6.3); g.fill();
      g.fillStyle = 'rgba(255,255,255,.25)';
      g.beginPath(); g.ellipse(b.x - b.r * .28, b.y - b.r * .3, b.r * .18, b.r * .3, -.4, 0, 6.3); g.fill();
      g.fillStyle = '#0d1d18'; g.font = 'bold 11px sans-serif'; g.textAlign = 'center';
      var icon = b.kind === 'lantern' ? '🏮禁' : b.kind === 'gold' ? '★' : b.kind === 'chain' ? '✦连' :
        b.kind === 'thick' ? '×' + b.hp : '';
      g.fillText(icon, b.x, b.y + 4);
    });
    g.textAlign = 'left';
    // 飞镖与预测线
    if (S.phase === 'play' && S.up.meter >= 1 && S.helium > 0) {
      var ar = DMAP[selDart];
      var dx = aim.x - 450, dy = aim.y - (H - 24), len = Math.hypot(dx, dy) || 1;
      var spd = ar.speed + S.up.dart * 55;
      var tt = len / spd;
      var px = aim.x + (S.wind * 16 + gust) * ar.wind * tt * .55, py = aim.y + .5 * 60 * tt * tt;
      g.setLineDash([4, 4]); g.strokeStyle = 'rgba(244,201,93,.45)'; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(aim.x, aim.y); g.lineTo(px, py); g.stroke(); g.setLineDash([]);
      g.strokeStyle = '#f4c95d'; g.beginPath(); g.arc(px, py, 6, 0, 6.3); g.stroke();
    }
    dartsFly.forEach(function (a) {
      g.strokeStyle = 'rgba(244,201,93,.7)'; g.lineWidth = 2;
      g.beginPath(); a.trail.forEach(function (p, i) { if (i === 0) g.moveTo(p[0], p[1]); else g.lineTo(p[0], p[1]); });
      g.lineTo(a.x, a.y); g.stroke();
      g.fillStyle = '#e9f7ef'; g.beginPath(); g.arc(a.x, a.y, 3, 0, 6.3); g.fill();
    });
    // 发射台
    g.fillStyle = '#3b2a1e'; g.fillRect(415, H - 22, 70, 22);
    g.fillStyle = '#a3e635'; g.font = 'bold 13px sans-serif'; g.textAlign = 'center';
    g.fillText('🎯 ' + DMAP[selDart].n, 450, H - 32);
    if (S.phase === 'play') {
      g.strokeStyle = steadyTime > 0 ? '#38bdf8' : '#a3e635'; g.lineWidth = 1.5;
      g.beginPath(); g.arc(aim.x, aim.y, 9, 0, 6.3); g.stroke();
    }
    g.textAlign = 'left';
    particles.forEach(function (p) {
      g.globalAlpha = Math.max(0, Math.min(1, p.life));
      g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.3); g.fill();
    });
    g.globalAlpha = 1;
    g.fillStyle = 'rgba(3,14,9,.74)'; g.fillRect(0, H - 24, W, 24);
    var fs = S.fs || { pop: 0, gold: 0, lantern: 0 };
    g.fillStyle = '#8fae9e'; g.font = '12px sans-serif';
    g.fillText('爆球 ' + fs.pop + ' · 金愿 ' + fs.gold + ' · 误爆灯笼 ' + fs.lantern +
      ' · 氦气 ' + Math.round(S.helium) + '/' + maxHelium() + ' · 飞镖 ' + S.darts +
      ' · 剩余 ' + (S.phase === 'play' ? Math.max(0, Math.ceil(playTime)) : '--') + 's', 18, H - 8);
  }

  function renderLive() {
    var f = S.fs; if (!f) return;
    $('score').textContent = S.score; $('best').textContent = YG.best(ID) || '--';
    var ord = S.orders[S.selOrder] || S.orders[0];
    $('hudline').textContent = NAMES[S.day - 1] + ' · 风 →' + S.wind + ' 级 · 连爆 ' + S.combo +
      ' · 目标 ' + ord.colN + ' ' + (f.col[ord.col] || 0) + '/' + ord.need +
      ' · 金愿 ' + f.gold + '/' + ord.gold + ' · 剩余 ' + Math.ceil(playTime) + 's';
    $('heliBar').style.width = Math.max(0, 100 * S.helium / maxHelium()) + '%';
    $('heliBar').parentElement.classList.toggle('warn', S.helium < maxHelium() * .25);
    var sb = $('skillBar').children;
    ['wind', 'chain', 'pump'].forEach(function (k, i) {
      if (sb[i]) {
        sb[i].classList.toggle('cool', skillCd[k] > 0);
        var small = sb[i].querySelector('small');
        if (small) small.textContent = skillCd[k] > 0 ? '冷却 ' + Math.ceil(skillCd[k]) + 's' :
          (k === 'wind' ? 'Q · 5秒减风' : k === 'chain' ? 'W · 强制连爆' : 'E · 回氦气');
      }
    });
  }
  function renderUI() {
    $('score').textContent = S.score; $('cash').textContent = '¥' + Math.round(S.cash);
    $('rep').textContent = Math.round(S.rep); $('extra').textContent = S.day + '/' + DAYS;
    $('best').textContent = YG.best(ID) || '--';
    $('supplyHint').textContent = '氦气 ' + Math.round(S.helium) + '/' + maxHelium() + ' · 球皮 ' + S.skins + ' · 飞镖 ' + S.darts;
    var sg = $('supplyGrid'); sg.innerHTML = '';
    [['helium', '💨 氦气', '¥8 / +10'], ['skins', '🎈 球皮', '¥3 / +6'], ['darts', DMAP[selDart].i + ' ' + DMAP[selDart].n, '¥' + DMAP[selDart].cost + ' / +8']].forEach(function (x) {
      var el = document.createElement('div'); el.className = 'sp';
      el.innerHTML = '<b>' + x[1] + '</b><small>' + x[2] + '</small>';
      var b = document.createElement('span'); b.className = 'btn'; b.textContent = '采购';
      b.disabled = S.phase === 'play' || S.cash < (x[0] === 'helium' ? 8 : x[0] === 'skins' ? 3 : DMAP[selDart].cost);
      b.addEventListener('click', function () { buySupply(x[0]); });
      el.appendChild(b); sg.appendChild(el);
    });
    var ol = $('orderList'); ol.innerHTML = '';
    $('orderHint').textContent = S.day === 8 ? '万球大典须三单全成' : '选一单主攻';
    var f = S.fs || { col: {}, gold: 0, chain: 0 };
    S.orders.forEach(function (o, i) {
      var el = document.createElement('div');
      el.className = 'order' + (i === S.selOrder ? ' sel' : '');
      el.innerHTML = '<b>' + o.name + ' · 报酬 ¥' + o.reward + '</b>' +
        '<br><small style="color:' + o.colI + '">' + o.colN + '球 ≥' + o.need +
        (o.gold ? ' · 金愿 ≥' + o.gold : '') + (o.chain ? ' · 连珠 ≥' + o.chain : '') + '</small>' +
        (S.phase === 'play' ? '<br><small>进度：' + (f.col[o.col] || 0) + '/' + o.need + ' · 金愿 ' + f.gold + ' · 连珠 ' + f.chain + '</small>' : '');
      el.addEventListener('click', function () { S.selOrder = i; sfx('click'); renderUI(); });
      ol.appendChild(el);
    });
    $('playBtn').disabled = S.phase === 'play' || S.darts <= 0 || S.skins <= 0 || S.helium <= 0;
    var sb = $('skillBar'); sb.innerHTML = '';
    [['wind', '🧲 稳风夹', 'Q · 5秒减风'], ['chain', '✨ 连爆镖', 'W · 强制连爆'], ['pump', '💨 补气泵', 'E · 回氦气']].forEach(function (x) {
      var el = document.createElement('div'); el.className = 'skill' + (skillCd[x[0]] > 0 ? ' cool' : '');
      el.innerHTML = x[1] + '<small>' + x[2] + '</small>';
      el.addEventListener('click', function () { useSkill(x[0]); });
      sb.appendChild(el);
    });
    $('heliBar').style.width = Math.max(0, 100 * S.helium / maxHelium()) + '%';

    var up = $('panelUp'); up.innerHTML = '';
    UPGRADES.forEach(function (u) {
      var lv = S.up[u.k], maxed = lv >= u.max, c = u.cost[lv] || 0;
      var d = document.createElement('div'); d.className = 'item';
      d.innerHTML = '<div><b>' + u.n + '</b> Lv' + lv + '/' + u.max + '<small>' + u.d + '</small></div>';
      var b = document.createElement('button'); b.className = 'mini' + (maxed ? ' gold' : '');
      b.textContent = maxed ? '已满级' : '¥' + c; b.disabled = maxed || S.cash < c;
      b.addEventListener('click', function () {
        if (S.cash < c) return; S.cash -= c; S.up[u.k]++;
        if (u.k === 'pump') S.helium = Math.min(maxHelium(), S.helium + 12);
        toast('🔧 ' + u.n + ' 升至 Lv' + S.up[u.k]); log('🔧 升级 <b>' + u.n + '</b>'); sfx('coin'); renderUI();
      });
      d.appendChild(b); up.appendChild(d);
    });
    var dp = $('panelDart'); dp.innerHTML = '';
    DARTS.forEach(function (a) {
      var d = document.createElement('div'); d.className = 'item';
      d.innerHTML = '<div><b>' + a.i + ' ' + a.n + '</b><small>' + a.d + ' · 单价 ¥' + a.cost + '</small></div>';
      var b = document.createElement('button'); b.className = 'mini' + (selDart === a.k ? ' gold' : '');
      b.textContent = selDart === a.k ? '选用中' : '选用';
      b.addEventListener('click', function () { selDart = a.k; sfx('click'); renderUI(); });
      d.appendChild(b); dp.appendChild(d);
    });
    var rp = $('panelRes'); rp.innerHTML = '';
    RESEARCH.forEach(function (r) {
      var done = !!S.res[r.k];
      var d = document.createElement('div'); d.className = 'item';
      d.innerHTML = '<div><b>' + r.n + '</b><small>' + r.d + '</small></div>';
      var b = document.createElement('button'); b.className = 'mini' + (done ? ' gold' : '');
      b.textContent = done ? '已习得' : '¥' + r.cost; b.disabled = done || S.cash < r.cost;
      b.addEventListener('click', function () {
        if (S.cash < r.cost) return; S.cash -= r.cost; S.res[r.k] = 1;
        toast('📖 习得：' + r.n); log('📖 研发 <b>' + r.n + '</b>'); sfx('coin'); renderUI();
      });
      d.appendChild(b); rp.appendChild(d);
    });
    var ac = $('panelAchv'); ac.innerHTML = '<div style="line-height:2">';
    var got = getAch();
    ACHV.forEach(function (a) {
      ac.innerHTML += '<span class="badge' + (got[a.k] ? ' got' : '') + '" title="' + a.d + '">' +
        (got[a.k] ? '🏅 ' : '🔒 ') + a.n + '</span>';
    });
    ac.innerHTML += '</div>';
    if (S.phase === 'play') renderLive();
  }

  function frame(ts) {
    var dt = last ? Math.min(.08, (ts - last) / 1000) : 0;
    last = ts; update(dt); draw();
    raf = requestAnimationFrame(frame);
  }
  $('cv').addEventListener('mousemove', function (e) {
    var r = $('cv').getBoundingClientRect();
    aim.x = (e.clientX - r.left) * W / r.width; aim.y = (e.clientY - r.top) * H / r.height;
  });
  $('cv').addEventListener('mousedown', function (e) {
    var r = $('cv').getBoundingClientRect();
    aim.x = (e.clientX - r.left) * W / r.width; aim.y = (e.clientY - r.top) * H / r.height;
    fireAt(aim.x, aim.y);
  });
  $('cv').addEventListener('touchstart', function (e) {
    e.preventDefault(); var t = e.touches[0], r = $('cv').getBoundingClientRect();
    aim.x = (t.clientX - r.left) * W / r.width; aim.y = (t.clientY - r.top) * H / r.height;
    fireAt(aim.x, aim.y);
  }, { passive: false });
  $('playBtn').addEventListener('click', function () { sfx('click'); startPlay(); });
  $('newBtn').addEventListener('click', function () { sfx('click'); newGame(); });
  $('soundBtn').addEventListener('click', function () {
    var on = YG.toggleSound(); this.textContent = on ? '🔊 音效开' : '🔇 音效关';
  });
  $('pauseBtn').addEventListener('click', function () {
    if (S.phase !== 'play') return;
    S.paused = !S.paused; this.textContent = S.paused ? '▶ 继续' : '⏸ 暂停'; sfx('click');
  });
  $('ovAgain').addEventListener('click', function () {
    sfx('click');
    if (S.ovMode === 'start') { S.phase = 'idle'; $('overlay').classList.add('hidden'); renderUI(); }
    else if (S.ovMode === 'dayend') { S.day++; rollMorning(); S.phase = 'idle'; $('overlay').classList.add('hidden'); renderUI(); }
    else if (S.ovMode === 'fail') { S.cash = Math.max(60, Math.round(S.cash * .5)); S.rep = Math.max(45, S.rep); rollMorning(); S.phase = 'idle'; $('overlay').classList.add('hidden'); renderUI(); }
    else newGame();
  });
  document.querySelectorAll('.tab').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      ['up', 'dart', 'res', 'achv'].forEach(function (k) {
        $('panel' + k.charAt(0).toUpperCase() + k.slice(1)).classList.toggle('hidden', k !== b.getAttribute('data-tab'));
      });
    });
  });
  window.addEventListener('keydown', function (e) {
    if (S.phase === 'idle' && e.key === 'Enter') { $('ovAgain').click(); return; }
    var km = { '1': 'wood', '2': 'iron', '3': 'chain', '4': 'slow' };
    if (km[e.key]) { selDart = km[e.key]; sfx('click'); renderUI(); return; }
    if (S.phase === 'play') {
      if (e.key === 'q' || e.key === 'Q') useSkill('wind');
      else if (e.key === 'w' || e.key === 'W') useSkill('chain');
      else if (e.key === 'e' || e.key === 'E') useSkill('pump');
    }
  });

  newGame();
  raf = requestAnimationFrame(frame);
})();
