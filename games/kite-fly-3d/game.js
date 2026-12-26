/* 纸鸢匠坊 · 风筝节：采料行情 / 四维扎鸢配平 / 御风飞行物理 / 10 场节庆章节 */
(function () {
  'use strict';
  var ID = 'kite-fly-3d';
  var $ = function (id) { return document.getElementById(id); };
  var DAYS = 10, ACH_KEY = 'yuconfin_ach_' + ID;
  var W = 900, H = 410;

  var MATS = [
    { k: 'bamboo', n: '竹篾', i: '🎋', base: 6 },
    { k: 'silk', n: '绢面', i: '🧣', base: 8 },
    { k: 'line', n: '麻线', i: '🧵', base: 5 },
    { k: 'paint', n: '矿彩', i: '🎨', base: 7 }
  ];
  var TUNE = [
    { k: 'bone', n: '竹骨', i: '🎋', mat: 'bamboo', d: '抗风' },
    { k: 'sail', n: '绢面', i: '🧣', mat: 'silk', d: '灵敏' },
    { k: 'tail', n: '尾长', i: '🎀', mat: 'line', d: '稳定' },
    { k: 'reel', n: '线轴', i: '🪢', mat: 'paint', d: '升力' }
  ];
  var UPGRADES = [
    { k: 'store', n: '竹料库', d: '每级原料采购价 −7%，仓储损耗减半', max: 3, cost: [95, 175, 280] },
    { k: 'frame', n: '绷绢架', d: '每级竹骨抗风 +7、扎鸢更省力', max: 3, cost: [90, 170, 270] },
    { k: 'oil', n: '桐油浸线', d: '每级风筝耐久 +1、升力 +3', max: 3, cost: [85, 165, 260] },
    { k: 'meter', n: '风仪', d: 'Lv1 显示阵风预警，Lv2 显示气流带', max: 2, cost: [110, 210] },
    { k: 'apprentice', n: '收学徒', d: '每名学徒每日帮工收入 ¥28（日薪 ¥18）', max: 2, cost: [130, 240] },
    { k: 'hall', n: '雕花展厅', d: '每级订单报酬 +12%、口碑恢复更快', max: 3, cost: [120, 220, 350] }
  ];
  var PATTERNS = [
    { k: 'swallow', n: '沙燕', i: '🕊️', cost: 0, req: null, res: 0, mul: 1, d: '入门纸鸢，轻巧好学' },
    { k: 'butter', n: '玉蝶', i: '🦋', cost: 90, req: 'swallow', res: 8, mul: 1.08, d: '抗风 +8，穿环得分 +8%' },
    { k: 'centi', n: '蜈蚣', i: '🐛', cost: 130, req: 'butter', res: 18, mul: 1.14, d: '长尾稳飞，抗风 +18' },
    { k: 'fish', n: '金鱼', i: '🐟', cost: 170, req: 'centi', res: 22, mul: 1.22, d: '升力好，金环得分 +22%' },
    { k: 'bagua', n: '八卦', i: '☯️', cost: 215, req: 'fish', res: 30, mul: 1.30, d: '抗强风 +30，耐久 +1' },
    { k: 'phoenix', n: '火凤', i: '🦅', cost: 270, req: 'bagua', res: 36, mul: 1.40, d: '穿环得分 +40%' },
    { k: 'dragon', n: '应龙', i: '🐉', cost: 340, req: 'phoenix', res: 45, mul: 1.52, d: '狂风不折，耐久 +2' },
    { k: 'gold', n: '御制金鸢', i: '👑', cost: 460, req: 'dragon', res: 55, mul: 1.70, d: '大典御用，得分 +70%' }
  ];
  var ACHV = [
    { k: 'first', n: '初鸢上天', d: '完成第一场风筝节' },
    { k: 'combo8', n: '十环连穿', d: '达成 8 连穿环' },
    { k: 'wind6', n: '逆风不折', d: '6 级风下完成整场且不断线' },
    { k: 'gold5', n: '金愿满收', d: '单场穿 5 个金环' },
    { k: 'allrec', n: '百鸢齐鸣', d: '研发全部 8 种风筝图谱' },
    { k: 'rich', n: '日进斗金', d: '单场营收 ≥ ¥260' },
    { k: 'fame', n: '有口皆碑', d: '口碑达到 90' },
    { k: 'day6', n: '州府名匠', d: '完成第 6 场风筝节' },
    { k: 'zero', n: '毫发无损', d: '单场零碰撞完成订单' },
    { k: 'boss', n: '御制金鸢', d: '第 10 场暴风大典完美通关' }
  ];

  var S = null, raf = 0, last = 0, toastTimer = 0, uiTick = 0;
  var rings = [], obstacles = [], updrafts = [], particles = [];
  var kite = null, flyTime = 0, spawnTimer = 0, tGlobal = 0;
  var keys = { up: false, down: false, left: false, right: false };

  function sfx(k) {
    try {
      if (k === 'good') YG.good();
      else if (k === 'bad') YG.bad();
      else if (k === 'coin') { YG.tone(880, .08, 'sine', .06); setTimeout(function () { YG.tone(1180, .12, 'sine', .05); }, 60); }
      else if (k === 'ring') YG.tone(520 + Math.min(8, S.combo) * 55, .1, 'sine', .07);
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
  function pat() {
    for (var i = 0; i < PATTERNS.length; i++) if (PATTERNS[i].k === S.pattern) return PATTERNS[i];
    return PATTERNS[0];
  }
  function tuneCost(t) {
    return TUNE.reduce(function (a, x) { return a + S.tune[x.k] * S.price[x.mat]; }, 0);
  }
  function stats() {
    var p = pat();
    return {
      windRes: S.tune.bone * 18 + S.up.frame * 7 + p.res,
      agile: S.tune.sail * 11 - S.tune.tail * 2 + S.up.frame * 4,
      stable: S.tune.tail * 14 + S.tune.bone * 3,
      lift: S.tune.reel * 9 - S.tune.bone * 2 + S.up.oil * 3 + (p.k === 'fish' || p.k === 'gold' ? 8 : 0)
    };
  }

  function newGame() {
    S = {
      phase: 'idle', day: 1, cash: 240, rep: 60, score: 0, stars: 0, combo: 0, maxCombo: 0,
      mat: { bamboo: 10, silk: 7, line: 10, paint: 6 }, price: {},
      tune: { bone: 2, sail: 2, tail: 2, reel: 2 },
      up: { store: 0, frame: 0, oil: 0, meter: 0, apprentice: 0, hall: 0 },
      patterns: { swallow: 1 }, pattern: 'swallow',
      weather: { n: '晴', wind: 2, gust: 0, tint: 'rgba(244,201,93,.04)', evt: '天清气朗，客流平稳' },
      orders: [], selOrder: 0, flyStat: null, ovMode: 'start', paused: false
    };
    rollMorning();
    $('ovTitle').textContent = '纸鸢匠坊 · 风筝节';
    $('ovText').textContent = '每日看行情采竹篾、绢面、麻线与矿彩，调整竹骨/绢面/尾长/线轴四维配平，再亲自牵线御风飞行：穿风环、踩上升气流、避雷云屋脊，完成节庆订单。闯过 10 场风筝节，扎出御制金鸢。';
    $('ovStat').innerHTML = '起始资金 ¥240 · 口碑 60 · 10 场风筝节 · 10 项成就';
    $('ovAgain').textContent = '开坊营业';
    $('overlay').classList.remove('hidden');
    renderUI();
  }

  function rollMorning() {
    var d = S.day;
    var wind = Math.min(7, Math.max(1, Math.round(1 + d * .62 + (Math.random() - .5) * 1.6)));
    var weathers = [
      { n: '晴', tint: 'rgba(244,201,93,.05)', evt: '天清气朗，风势平稳' },
      { n: '微风', tint: 'rgba(163,230,53,.04)', evt: '和风拂面，宜试新鸢' },
      { n: '侧风', tint: 'rgba(96,165,250,.07)', evt: '侧风劲吹，需加竹骨' },
      { n: '阵风', tint: 'rgba(251,146,60,.08)', evt: '阵风频起，短尾易翻' },
      { n: '阴雨将至', tint: 'rgba(148,163,184,.09)', evt: '潮气重，麻线易断' }
    ];
    var w = weathers[d === 10 ? 3 : YG.randInt(d > 6 ? 5 : 3)];
    S.weather = { n: w.n, wind: wind, gust: d >= 4 ? (wind - 2) * 9 : 0, tint: w.tint, evt: w.evt };
    MATS.forEach(function (m) {
      var mul = .7 + Math.random() * .65;
      S.price[m.k] = Math.max(2, Math.round(m.base * mul * (1 - S.up.store * .07)));
    });
    var cnt = d >= 7 ? 2 : 1;
    S.orders = [];
    for (var i = 0; i < cnt; i++) {
      var target = 4 + YG.randInt(3 + Math.floor(d / 2));
      var goldN = d >= 3 ? 1 + YG.randInt(Math.min(3, Math.floor(d / 3) + 1)) : 0;
      var bandN = d >= 5 ? 1 + YG.randInt(2) : 0;
      S.orders.push({
        name: ['灯笼铺', '戏班', '书院', '绸缎庄', '州府', '皇城织造署'][Math.min(5, Math.floor((d - 1) / 2) + i)],
        need: target, gold: goldN, band: bandN, target: target,
        reward: Math.round((55 + target * 9 + goldN * 28 + bandN * 22) * (1 + S.up.hall * .12))
      });
    }
    S.selOrder = 0;
  }

  function buyMat(k) {
    var m = null; MATS.forEach(function (x) { if (x.k === k) m = x; });
    if (!m) return;
    var p = S.price[k];
    if (S.cash < p) { toast('银两不足'); sfx('bad'); return; }
    S.cash -= p; S.mat[k] += 2;
    sfx('click'); renderUI();
  }
  function tuneDelta(k, dir) {
    var t = null; TUNE.forEach(function (x) { if (x.k === k) t = x; });
    if (!t) return;
    var nv = S.tune[k] + dir;
    if (nv < 1 || nv > 5) return;
    if (dir > 0 && S.mat[t.mat] < 1) { toast('缺少 ' + t.n.replace(/骨|面|长|轴/, '') + '，先采料'); sfx('bad'); return; }
    if (dir > 0) S.mat[t.mat]--; else S.mat[t.mat]++;
    S.tune[k] = nv; sfx('click'); renderUI();
  }

  function startFlight() {
    if (S.phase !== 'idle' && S.phase !== 'end') return;
    var cost = tuneCost(S.tune);
    if (S.cash < cost) { toast('扎鸢需 ¥' + cost + '，银两不足'); sfx('bad'); return; }
    S.cash -= cost;
    var st = stats();
    var durability = 2 + S.up.oil + (pat().k === 'dragon' ? 2 : pat().k === 'bagua' ? 1 : 0);
    S.phase = 'fly'; S.paused = false; S.combo = 0;
    S.flyStat = { rings: 0, gold: 0, band: 0, updraft: 0, hits: 0, pts: 0, dur: durability, maxDur: durability, broken: false };
    kite = { x: 250, y: 205, vy: 0, vx: 0, angle: 0, dur: durability };
    rings = []; obstacles = []; updrafts = []; particles = [];
    flyTime = S.day === 10 ? 85 : 46;
    spawnTimer = .15; S._firstRing = true;
    $('overlay').classList.add('hidden');
    log('🪁 扎成「' + pat().n + '」放飞！' + S.weather.n + ' ' + S.weather.wind + ' 级风，抗风 ' + st.windRes);
    renderUI();
  }

  function spawnRing() {
    var d = S.day;
    var goldP = d >= 3 ? .16 : .08;
    var kind = Math.random() < goldP ? 'gold' : (d >= 5 && Math.random() < .22 ? 'band' : 'normal');
    var y = kind === 'band' ? 70 + Math.random() * 80 : (S._firstRing ? 175 + Math.random() * 55 : 70 + Math.random() * 250);
    S._firstRing = false;
    rings.push({
      x: W + 30, y: y, r: kind === 'gold' ? 24 : 28,
      kind: kind, moving: d >= 4 && Math.random() < Math.min(.65, d * .07),
      phase: Math.random() * 6.28, got: false
    });
    if (d >= 3 && Math.random() < .22) {
      obstacles.push({ kind: Math.random() < .5 ? 'cloud' : 'roof', x: W + 120, y: obstacles.length % 2 ? 50 + Math.random() * 140 : 300 + Math.random() * 40, hit: false });
    }
    if (d >= 5 && Math.random() < .14) {
      updrafts.push({ x: W + 160, y: 90 + Math.random() * 160, w: 90, h: 130, used: false });
    }
  }
  function burst(x, y, c, n) {
    for (var i = 0; i < n; i++) particles.push({
      x: x, y: y, vx: (Math.random() - .5) * 180, vy: (Math.random() - .5) * 160,
      life: .5 + Math.random() * .4, c: c, r: 2 + Math.random() * 3
    });
  }

  function updateFlight(dt) {
    flyTime -= dt;
    var st = stats(), w = S.weather;
    spawnTimer -= dt;
    if (spawnTimer <= 0) {
      spawnRing();
      spawnTimer = Math.max(.62, 1.25 - S.day * .05) + Math.random() * .3;
    }
    var gust = w.gust ? Math.sin(tGlobal * 1.7) * w.gust : 0;
    var inDraft = false;
    updrafts.forEach(function (u) {
      if (Math.abs(kite.x - u.x) < u.w / 2 && Math.abs(kite.y - u.y) < u.h / 2) inDraft = true;
    });
    var pull = (keys.up ? -165 : 0) + (keys.down ? 165 : 0);
    var lift = -(st.lift * 2.4) + (w.wind * 4 - st.windRes * .06) * 6 + gust * 2.2 + (inDraft ? -135 : 0);
    var targetVy = pull + lift + 45;
    kite.vy += (targetVy - kite.vy) * Math.min(1, dt * (2.2 + st.stable * .08));
    kite.y += kite.vy * dt;
    kite.x = 250 + (keys.left ? -35 : 0) + (keys.right ? 35 : 0) + Math.sin(tGlobal * 2) * (6 - st.stable * .3);
    kite.y = Math.max(42, Math.min(H - 62, kite.y));
    kite.angle = Math.max(-.55, Math.min(.55, kite.vy / 260));
    if (inDraft && !S.flyStat._draftCd) {
      S.flyStat.updraft++; addScore(12); S.flyStat.pts += 12;
      S.flyStat._draftCd = .8; toast('🌬️ 借上升气流拉升 +12'); sfx('ring');
    }
    if (S.flyStat._draftCd > 0) S.flyStat._draftCd -= dt;
    var scroll = 140 + w.wind * 16 + (keys.right ? 28 : 0);
    rings.forEach(function (r) {
      r.x -= scroll * dt;
      if (r.moving) r.y += Math.sin(tGlobal * 2.2 + r.phase) * 38 * dt;
      if (!r.got && Math.hypot(kite.x - r.x, kite.y - r.y) < r.r + 20) {
        r.got = true; S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
        var mult = 1 + Math.min(1.2, S.combo * .1) * pat().mul;
        var pts = Math.round((r.kind === 'gold' ? 44 : r.kind === 'band' ? 30 : 18) * mult);
        S.flyStat.pts += pts; S.flyStat.rings++;
        if (r.kind === 'gold') S.flyStat.gold++;
        if (r.kind === 'band') S.flyStat.band++;
        addScore(pts); burst(r.x, r.y, r.kind === 'gold' ? '#f4c95d' : '#a3e635', 12);
        comboPop(S.combo + ' 连穿 +' + pts); sfx('ring');
        if (S.combo >= 8) unlock('combo8');
        if (S.flyStat.gold >= 5) unlock('gold5');
      }
    });
    rings = rings.filter(function (r) { return r.x > -50 && !r.got; });
    obstacles.forEach(function (o) {
      o.x -= scroll * dt;
      if (!o.hit && Math.abs(kite.x - o.x) < 34 && Math.abs(kite.y - o.y) < (o.kind === 'cloud' ? 38 : 30)) {
        o.hit = true; kite.dur--; S.flyStat.hits++; S.combo = 0;
        burst(kite.x, kite.y, '#f87171', 16); sfx('bad');
        toast(o.kind === 'cloud' ? '⚡ 撞上雷云，断线风险 +1' : '🏠 擦过屋脊，线磨损 +1');
      }
    });
    obstacles = obstacles.filter(function (o) { return o.x > -60; });
    updrafts.forEach(function (u) { u.x -= scroll * dt; });
    updrafts = updrafts.filter(function (u) { return u.x > -120; });
    for (var p = particles.length - 1; p >= 0; p--) {
      var q = particles[p]; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 120 * dt; q.life -= dt;
      if (q.life <= 0) particles.splice(p, 1);
    }
    uiTick += dt;
    if (uiTick > .2) { uiTick = 0; renderLive(); }
    if (kite.dur <= 0) { S.flyStat.broken = true; endDay(); return; }
    if (flyTime <= 0) endDay();
  }

  function endDay() {
    S.phase = 'end';
    var st = S.flyStat, ord = S.orders[S.selOrder] || S.orders[0];
    var done = !st.broken && st.rings >= ord.need && st.gold >= ord.gold && st.band >= ord.band;
    var ringCash = Math.round(st.pts * .22);
    var reward = done ? ord.reward : 0;
    var wages = S.up.apprentice * 18;
    var assist = S.up.apprentice * 28;
    S.cash += ringCash + reward + assist - 32 - wages;
    if (done) { S.rep = Math.min(100, S.rep + 3 + S.up.hall); addScore(90 + ord.reward * .3); }
    else S.rep = Math.max(0, S.rep - (st.broken ? 10 : 5));
    var stars = done ? (st.hits === 0 && st.rings >= ord.need + 3 ? 3 : st.hits <= 1 ? 2 : 1) : 0;
    S.stars += stars;
    if (reward + ringCash + assist >= 260) unlock('rich');
    if (S.rep >= 90) unlock('fame');
    if (S.day >= 6) unlock('day6');
    if (done && st.hits === 0) unlock('zero');
    if (S.weather.wind >= 6 && done) unlock('wind6');
    if (S.day === 10 && done && st.hits === 0) unlock('boss');
    if (done) unlock('first');
    if (Object.keys(S.patterns).length >= PATTERNS.length) unlock('allrec');

    if (S.rep < 20 || S.cash < -100) {
      S.ovMode = 'fail';
      $('ovTitle').textContent = '匠坊停业';
      $('ovText').textContent = '口碑跌破 20 或资金断裂，纸鸢匠坊关门。可重试本场（保留 50% 资金与全部图谱）或重开新局。';
      $('ovStat').innerHTML = statLine();
      $('ovAgain').textContent = '重试第 ' + S.day + ' 场';
    } else if (S.day >= DAYS) {
      if (done) {
        S.ovMode = 'win';
        $('ovTitle').textContent = '🏆 御赐纸鸢宗师';
        $('ovText').textContent = '皇城暴风大典完美交付！御制金鸢扶摇直上，你获赐「纸鸢宗师」金牌。';
        $('ovStat').innerHTML = statLine() + '<br>累计星级 ' + S.stars + '/30 · 成就 ' + Object.keys(getAch()).length + '/' + ACHV.length;
        $('ovAgain').textContent = '再开一局';
      } else {
        S.ovMode = 'fail';
        $('ovTitle').textContent = '大典未达标';
        $('ovText').textContent = '皇城纸鸢大典需零碰撞完成订单。可重试第 10 场或重开新局。';
        $('ovStat').innerHTML = statLine();
        $('ovAgain').textContent = '重试第 10 场';
      }
    } else {
      S.ovMode = 'dayend';
      $('ovTitle').textContent = '第 ' + S.day + ' 场结算 · ' + (done ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '订单未达成');
      $('ovText').textContent = (done ? '订单交付成功！' : (st.broken ? '风筝断线坠毁，' : '穿环或金环不足，')) +
        '穿环 ' + st.rings + '/' + ord.need + ' · 金环 ' + st.gold + '/' + ord.gold +
        ' · 订单报酬 ¥' + reward + ' · 穿环折现 ¥' + ringCash + ' · 铺租与工资 ¥' + (32 + wages);
      $('ovStat').innerHTML = statLine();
      $('ovAgain').textContent = '进入第 ' + (S.day + 1) + ' 场';
    }
    $('overlay').classList.remove('hidden'); sfx(done ? 'good' : 'bad'); renderUI();
  }
  function statLine() {
    var st = S.flyStat || { rings: 0, gold: 0, band: 0, hits: 0, pts: 0, broken: false };
    return '穿环 ' + st.rings + ' · 金环 ' + st.gold + ' · 高环 ' + st.band +
      ' · 碰撞 ' + st.hits + ' · 最高连穿 ' + S.maxCombo + ' · 本场得分 ' + Math.round(st.pts) +
      '<br>银两 ¥' + Math.round(S.cash) + ' · 口碑 ' + Math.round(S.rep) + ' · 总分 ' + S.score;
  }

  function draw() {
    var g = $('cv').getContext('2d');
    g.clearRect(0, 0, W, H);
    var sky = g.createLinearGradient(0, 0, 0, H);
    if (S.phase === 'fly' && S.day >= 9) { sky.addColorStop(0, '#1b2540'); sky.addColorStop(1, '#3b3452'); }
    else { sky.addColorStop(0, '#12334a'); sky.addColorStop(1, '#2c6b78'); }
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    g.fillStyle = S.weather.tint; g.fillRect(0, 0, W, H);
    // 云与远山
    g.fillStyle = 'rgba(255,255,255,.09)';
    for (var c = 0; c < 6; c++) {
      var cx = ((c * 210 - tGlobal * (8 + S.weather.wind * 2)) % (W + 240) + W + 240) % (W + 240) - 100;
      g.beginPath(); g.arc(cx, 70 + (c % 3) * 32, 30, 0, 6.3); g.arc(cx + 30, 76 + (c % 3) * 32, 24, 0, 6.3); g.fill();
    }
    g.fillStyle = '#1f4b45'; g.beginPath(); g.moveTo(0, H);
    for (var m = 0; m <= 9; m++) g.lineTo(m * 100, 345 + Math.sin(m * 1.7) * 22);
    g.lineTo(W, H); g.fill();
    g.fillStyle = '#14342c'; g.fillRect(0, 375, W, 35);
    // 上升气流
    updrafts.forEach(function (u) {
      var gr = g.createLinearGradient(0, u.y + u.h / 2, 0, u.y - u.h / 2);
      gr.addColorStop(0, 'rgba(163,230,53,0)'); gr.addColorStop(1, 'rgba(163,230,53,.22)');
      g.fillStyle = gr; g.fillRect(u.x - u.w / 2, u.y - u.h / 2, u.w, u.h);
      if (S.up.meter >= 2) {
        g.fillStyle = '#a3e635'; g.font = '11px sans-serif'; g.textAlign = 'center';
        g.fillText('⬆ 上升气流', u.x, u.y - u.h / 2 - 6); g.textAlign = 'left';
      }
    });
    // 风环
    rings.forEach(function (r) {
      var col = r.kind === 'gold' ? '#f4c95d' : r.kind === 'band' ? '#38bdf8' : '#a3e635';
      g.strokeStyle = col; g.lineWidth = 5;
      g.beginPath(); g.ellipse(r.x, r.y, 11, r.r, 0, 0, 6.3); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1;
      g.beginPath(); g.ellipse(r.x, r.y, 8, r.r - 5, 0, 0, 6.3); g.stroke();
      if (r.kind === 'gold') {
        g.fillStyle = '#f4c95d'; g.font = '12px sans-serif'; g.textAlign = 'center';
        g.fillText('★', r.x, r.y + 4); g.textAlign = 'left';
      }
    });
    // 障碍
    obstacles.forEach(function (o) {
      if (o.kind === 'cloud') {
        g.fillStyle = 'rgba(30,35,52,.92)';
        g.beginPath(); g.arc(o.x, o.y, 34, 0, 6.3); g.arc(o.x + 26, o.y + 6, 26, 0, 6.3); g.fill();
        g.strokeStyle = '#f4c95d'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(o.x - 6, o.y + 18); g.lineTo(o.x - 16, o.y + 38); g.lineTo(o.x + 2, o.y + 34); g.lineTo(o.x - 8, o.y + 56); g.stroke();
      } else {
        g.fillStyle = '#5a3b2e'; g.fillRect(o.x - 38, o.y, 76, 40);
        g.fillStyle = '#3c2820'; g.beginPath(); g.moveTo(o.x - 46, o.y); g.lineTo(o.x, o.y - 30); g.lineTo(o.x + 46, o.y); g.fill();
      }
    });
    // 风筝与线
    if (S.phase === 'fly' && kite) {
      g.strokeStyle = 'rgba(233,247,239,.6)'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(24, H - 10); g.quadraticCurveTo(130, H - 60 + kite.y * .25, kite.x, kite.y); g.stroke();
      g.save(); g.translate(kite.x, kite.y); g.rotate(kite.angle);
      var col = pat().k === 'gold' ? '#f4c95d' : pat().k === 'dragon' ? '#ef4444' : '#a3e635';
      g.fillStyle = col; g.beginPath(); g.moveTo(0, -26); g.lineTo(24, 0); g.lineTo(0, 26); g.lineTo(-24, 0); g.closePath(); g.fill();
      g.strokeStyle = '#0d1d18'; g.lineWidth = 1.5; g.stroke();
      g.beginPath(); g.moveTo(-24, 0); g.lineTo(24, 0); g.moveTo(0, -26); g.lineTo(0, 26); g.stroke();
      g.strokeStyle = '#f4c95d'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(0, 26); g.quadraticCurveTo(-14 + Math.sin(tGlobal * 6) * 8, 48, -8 + Math.sin(tGlobal * 5) * 12, 70); g.stroke();
      g.restore();
      g.fillStyle = '#e9f7ef'; g.font = '11px sans-serif';
      g.fillText('耐久 ' + kite.dur + '/' + S.flyStat.maxDur, kite.x - 22, kite.y - 36);
    }
    particles.forEach(function (p) {
      g.globalAlpha = Math.max(0, Math.min(1, p.life));
      g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.3); g.fill();
    });
    g.globalAlpha = 1;
    g.fillStyle = 'rgba(3,14,9,.72)'; g.fillRect(0, H - 26, W, 26);
    g.fillStyle = '#8fae9e'; g.font = '12px sans-serif';
    var fs = S.flyStat || { rings: 0, gold: 0, hits: 0, maxDur: 0 };
    g.fillText('风力 ' + S.weather.wind + ' 级 · 阵风 ±' + S.weather.gust + ' · 抗风 ' + stats().windRes +
      ' · 穿环 ' + fs.rings + ' · 金环 ' + fs.gold + ' · 耐久 ' + fs.maxDur + '/' + fs.maxDur +
      ' · 剩余 ' + (S.phase === 'fly' ? Math.max(0, Math.ceil(flyTime)) : '--') + 's', 18, H - 9);
  }

  function renderLive() {
    var st = S.flyStat, ord = S.orders[S.selOrder] || S.orders[0];
    $('score').textContent = S.score;
    $('best').textContent = YG.best(ID) || '--';
    $('hudline').textContent = S.weather.n + ' ' + S.weather.wind + ' 级 · 穿环 ' + st.rings + '/' + ord.need +
      ' · 金环 ' + st.gold + '/' + ord.gold + ' · 高环 ' + st.band + '/' + ord.band +
      ' · 耐久 ' + kite.dur + ' · 连穿 ' + S.combo + ' · 剩余 ' + Math.ceil(flyTime) + 's';
    $('extra').textContent = S.day + '/' + DAYS;
  }
  function renderUI() {
    $('score').textContent = S.score; $('cash').textContent = '¥' + Math.round(S.cash);
    $('rep').textContent = Math.round(S.rep); $('extra').textContent = S.day + '/' + DAYS;
    $('best').textContent = YG.best(ID) || '--';
    $('priceHint').textContent = S.weather.n + ' ' + S.weather.wind + ' 级风 · ' + S.weather.evt;
    $('tuneHint').textContent = '扎鸢成本 ¥' + tuneCost(S.tune) + ' · ' + pat().i + pat().n;

    var mg = $('matGrid'); mg.innerHTML = '';
    MATS.forEach(function (m) {
      var el = document.createElement('div'); el.className = 'mat';
      el.innerHTML = m.i + ' ' + m.n + '<small>存 ' + S.mat[m.k] + ' · ¥' + S.price[m.k] + '</small>';
      var b = document.createElement('span'); b.className = 'btn'; b.textContent = '买2';
      b.disabled = S.cash < S.price[m.k] || S.phase === 'fly';
      b.addEventListener('click', function () { buyMat(m.k); });
      el.appendChild(b); mg.appendChild(el);
    });
    var tg = $('tuneGrid'); tg.innerHTML = '';
    TUNE.forEach(function (t) {
      var el = document.createElement('div'); el.className = 'tc';
      el.innerHTML = t.i + ' ' + t.n + '<small>' + t.d + '</small><b>' + S.tune[t.k] + '/5</b>';
      var row = document.createElement('div'); row.className = 'row2'; row.style.justifyContent = 'center';
      var m = document.createElement('button'); m.className = 'btn'; m.textContent = '−';
      m.disabled = S.tune[t.k] <= 1 || S.phase === 'fly';
      m.addEventListener('click', function () { tuneDelta(t.k, -1); });
      var p = document.createElement('button'); p.className = 'btn'; p.textContent = '+';
      p.disabled = S.tune[t.k] >= 5 || S.phase === 'fly';
      p.addEventListener('click', function () { tuneDelta(t.k, 1); });
      row.appendChild(m); row.appendChild(p); el.appendChild(row); tg.appendChild(el);
    });
    var st = stats();
    var bars = [
      { n: '抗风 ' + st.windRes + '/' + (S.weather.wind * 18), v: Math.min(100, st.windRes / Math.max(18, S.weather.wind * 18) * 100), c: st.windRes >= S.weather.wind * 18 ? '#a3e635' : '#f87171' },
      { n: '灵敏 ' + st.agile, v: Math.min(100, st.agile * 2.4), c: '#38bdf8' },
      { n: '稳定 ' + st.stable, v: Math.min(100, st.stable * 1.6), c: '#f4c95d' },
      { n: '升力 ' + st.lift, v: Math.min(100, st.lift * 4), c: '#a3e635' }
    ];
    $('stat4').innerHTML = bars.map(function (b) {
      return '<div>' + b.n + '<div class="bar"><i style="width:' + b.v + '%;background:' + b.c + '"></i></div></div>';
    }).join('');
    $('flyBtn').disabled = S.phase === 'fly' || S.cash < tuneCost(S.tune);

    var ol = $('orderList'); ol.innerHTML = '';
    $('orderHint').textContent = S.phase === 'fly' ? '飞行中' : '选一单交付';
    S.orders.forEach(function (o, i) {
      var el = document.createElement('div');
      el.className = 'order' + (i === S.selOrder ? ' sel' : '');
      el.innerHTML = '<b>' + o.name + ' · 订制 ' + pat().i + pat().n + '</b> · 报酬 ¥' + o.reward +
        '<br><small>穿环 ≥' + o.need + (o.gold ? ' · 金环 ≥' + o.gold : '') + (o.band ? ' · 高环 ≥' + o.band : '') + '</small>';
      el.addEventListener('click', function () { S.selOrder = i; sfx('click'); renderUI(); });
      ol.appendChild(el);
    });
    if (S.phase === 'fly') renderLive();

    var up = $('panelUp'); up.innerHTML = '';
    UPGRADES.forEach(function (u) {
      var lv = S.up[u.k], maxed = lv >= u.max, c = u.cost[lv] || 0;
      var d = document.createElement('div'); d.className = 'item';
      d.innerHTML = '<div><b>' + u.n + '</b> Lv' + lv + '/' + u.max + '<small>' + u.d + '</small></div>';
      var b = document.createElement('button'); b.className = 'mini' + (maxed ? ' gold' : '');
      b.textContent = maxed ? '已满级' : '¥' + c; b.disabled = maxed || S.cash < c;
      b.addEventListener('click', function () {
        if (S.cash < c) return; S.cash -= c; S.up[u.k]++;
        toast('🔧 ' + u.n + ' 升至 Lv' + S.up[u.k]); log('🔧 升级 <b>' + u.n + '</b>'); sfx('coin'); renderUI();
      });
      d.appendChild(b); up.appendChild(d);
    });
    var rp = $('panelRec'); rp.innerHTML = '';
    PATTERNS.forEach(function (p) {
      var done = !!S.patterns[p.k], reqOk = !p.req || !!S.patterns[p.req];
      var d = document.createElement('div'); d.className = 'item';
      d.innerHTML = '<div><b>' + p.i + ' ' + p.n + '</b><small>' + p.d + '</small></div>';
      if (done) {
        var sel = document.createElement('button'); sel.className = 'mini' + (S.pattern === p.k ? ' gold' : '');
        sel.textContent = S.pattern === p.k ? '使用中' : '选用';
        sel.disabled = S.pattern === p.k || S.phase === 'fly';
        sel.addEventListener('click', function () { S.pattern = p.k; sfx('click'); renderUI(); });
        d.appendChild(sel);
      } else {
        var b = document.createElement('button'); b.className = 'mini';
        b.textContent = reqOk ? '¥' + p.cost : '需前置'; b.disabled = !reqOk || S.cash < p.cost;
        b.addEventListener('click', function () {
          if (!reqOk || S.cash < p.cost) return;
          S.cash -= p.cost; S.patterns[p.k] = 1; S.pattern = p.k;
          toast('📖 扎制新图谱：' + p.n); log('📖 研发 <b>' + p.n + '</b>'); sfx('coin'); renderUI();
        });
        d.appendChild(b);
      }
      rp.appendChild(d);
    });
    var ac = $('panelAchv'); ac.innerHTML = '<div style="line-height:2">';
    var got = getAch();
    ACHV.forEach(function (a) {
      ac.innerHTML += '<span class="badge' + (got[a.k] ? ' got' : '') + '" title="' + a.d + '">' +
        (got[a.k] ? '🏅 ' : '🔒 ') + a.n + '</span>';
    });
    ac.innerHTML += '</div>';
  }

  function frame(ts) {
    var dt = last ? Math.min(.08, (ts - last) / 1000) : 0;
    last = ts; tGlobal += dt;
    if (S.phase === 'fly' && !S.paused) updateFlight(dt);
    draw();
    raf = requestAnimationFrame(frame);
  }
  $('cv').addEventListener('pointerdown', function (e) {
    if (S.phase !== 'fly') return;
    var r = $('cv').getBoundingClientRect();
    keys.up = (e.clientY - r.top) < r.height / 2;
    keys.down = !keys.up;
  });
  window.addEventListener('pointerup', function () { keys.up = keys.down = false; });
  $('flyBtn').addEventListener('click', function () { sfx('click'); startFlight(); });
  $('newBtn').addEventListener('click', function () { sfx('click'); newGame(); });
  $('soundBtn').addEventListener('click', function () {
    var on = YG.toggleSound(); this.textContent = on ? '🔊 音效开' : '🔇 音效关';
  });
  $('pauseBtn').addEventListener('click', function () {
    if (S.phase !== 'fly') return;
    S.paused = !S.paused; this.textContent = S.paused ? '▶ 继续' : '⏸ 暂停'; sfx('click');
  });
  $('ovAgain').addEventListener('click', function () {
    sfx('click');
    if (S.ovMode === 'start') { S.phase = 'idle'; $('overlay').classList.add('hidden'); renderUI(); }
    else if (S.ovMode === 'dayend') { S.day++; rollMorning(); S.phase = 'idle'; $('overlay').classList.add('hidden'); renderUI(); }
    else if (S.ovMode === 'fail') { S.cash = Math.max(60, Math.round(S.cash * .5)); S.rep = Math.max(40, S.rep); rollMorning(); S.phase = 'idle'; $('overlay').classList.add('hidden'); renderUI(); }
    else newGame();
  });
  document.querySelectorAll('.tab').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      ['up', 'rec', 'achv'].forEach(function (k) {
        $('panel' + k.charAt(0).toUpperCase() + k.slice(1)).classList.toggle('hidden', k !== b.getAttribute('data-tab'));
      });
    });
  });
  window.addEventListener('keydown', function (e) {
    if (S.phase === 'idle' && e.key === 'Enter') { $('ovAgain').click(); return; }
    if (e.code === 'ArrowUp' || e.key === 'w' || e.key === 'W') keys.up = true;
    if (e.code === 'ArrowDown' || e.key === 's' || e.key === 'S') keys.down = true;
    if (e.code === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = true;
    if (e.code === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = true;
  });
  window.addEventListener('keyup', function (e) {
    if (e.code === 'ArrowUp' || e.key === 'w' || e.key === 'W') keys.up = false;
    if (e.code === 'ArrowDown' || e.key === 's' || e.key === 'S') keys.down = false;
    if (e.code === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
    if (e.code === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
  });

  newGame();
  raf = requestAnimationFrame(frame);
})();
