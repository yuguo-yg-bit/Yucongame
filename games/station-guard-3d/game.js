/* 玉国驿站 · 安检调度：排队分诊 / 三线查验 / 员工疲劳 / 设备过热 / 12 日经营章节 */
(function () {
  'use strict';
  var ID = 'station-guard-3d';
  var $ = function (id) { return document.getElementById(id); };
  var DAYS = 12;
  var ACH_KEY = 'yuconfin_ach_' + ID;

  var GOODS = [
    { n: '竹茶篓', i: '🧺' }, { n: '绸缎卷', i: '🧵' }, { n: '药包', i: '🌿' },
    { n: '书卷', i: '📜' }, { n: '干果袋', i: '🥜' }, { n: '陶罐', i: '🏺' }
  ];
  var BAD = [
    { n: '暗藏匕首', i: '🗡️', kind: 'metal', pts: 32, cue: '沉重', xray: .96, manual: .88, dog: .35 },
    { n: '火折子', i: '🔥', kind: 'powder', pts: 36, cue: '硫磺味', xray: .78, manual: .85, dog: .98 },
    { n: '夹层银刃', i: '🔪', kind: 'hidden', pts: 46, cue: '夹层异响', xray: .28, manual: .96, dog: .22 },
    { n: '毒烟瓶', i: '🧪', kind: 'poison', pts: 44, cue: '油渍封蜡', xray: .52, manual: .82, dog: .97 },
    { n: '伪造文牒', i: '📄', kind: 'paper', pts: 40, cue: '神色慌张', xray: .18, manual: .90, dog: .30 }
  ];

  var NAMES = ['钱掌柜', '柳书生', '霍镖师', '苏戏子', '田货郎', '郑医女', '吴船主', '孟老太', '邵铁匠', '方道长', '曹绣娘', '雷校尉', '沈茶商', '石匠', '花旦', '顾公子'];

  var UPGRADES = [
    { k: 'xray', n: '透视仪改良', d: '木框→铜镜→水晶照影，X 光检出率与散热提升', max: 3, cost: [130, 240, 380] },
    { k: 'lanes', n: '竹栏扩道', d: '每级候检队列与单日客流上限 +15%', max: 2, cost: [110, 220] },
    { k: 'tea', n: '候检茶棚', d: '每级旅客耐心 +4 秒，离站率下降', max: 3, cost: [90, 170, 270] },
    { k: 'dog', n: '搜犬岗', d: '解锁第 3 条搜犬通道，可雇犬师', max: 1, cost: [220] },
    { k: 'desk', n: '文牒备案台', d: '人工查验伪造文牒与夹层辨识提升', max: 2, cost: [120, 210] },
    { k: 'rest', n: '吏员歇脚房', d: '安检吏轮休更快，体力上限 +15', max: 2, cost: [100, 190] }
  ];
  var RESEARCH = [
    { k: 'layer', n: '夹层辨影', d: 'X 光也能识破夹层银刃（检出率 +32%）', cost: 150 },
    { k: 'scent', n: '火药嗅剂', d: '人工通道对火药/毒瓶检出率 +20%', cost: 175 },
    { k: 'doc', n: '文牒防伪', d: '所有通道对伪造文牒检出率 +30%', cost: 195 },
    { k: 'fast', n: '快速开箱术', d: '查验窗口 +2 秒，人工体力消耗 −25%', cost: 230 }
  ];
  var HIRE = [
    { n: '老周', trait: '眼力 +18%', eye: .18, sta: 0, wage: 36, cost: 90 },
    { n: '阿铁', trait: '体力 +30', eye: .04, sta: 30, wage: 30, cost: 80 },
    { n: '小莲', trait: '手脚快 +20%', eye: .09, sta: 10, wage: 34, cost: 105 }
  ];
  var ACHV = [
    { k: 'open', n: '开站大吉', d: '完成第一个运营日' },
    { k: 'seye', n: '火眼金睛', d: '单日查获 6 件违禁品' },
    { k: 'zero', n: '一尘不染', d: '单日零漏检且零误扣' },
    { k: 'combo6', n: '连查六件', d: '达成 6 连查获' },
    { k: 'seize50', n: '缉私五十', d: '累计查获 50 件违禁品' },
    { k: 'full', n: '三道齐开', d: '解锁搜犬岗并雇佣犬师' },
    { k: 'rich', n: '日进斗金', d: '单日营收 ≥ ¥480' },
    { k: 'fame', n: '有口皆碑', d: '口碑达到 90' },
    { k: 'day8', n: '驿道名关', d: '完成第 8 个运营日' },
    { k: 'boss', n: '皇城无失', d: '第 12 日皇城专列漏检 ≤2 且口碑 ≥60' }
  ];

  var S = null, raf = 0, last = 0, toastTimer = 0, uiTick = 0;
  var particles = [];

  function sfx(k) {
    try {
      if (k === 'good') YG.good();
      else if (k === 'bad') YG.bad();
      else if (k === 'coin') { YG.tone(880, .08, 'sine', .06); setTimeout(function () { YG.tone(1180, .12, 'sine', .05); }, 60); }
      else if (k === 'alarm') { YG.tone(320, .16, 'sawtooth', .07); setTimeout(function () { YG.tone(240, .2, 'sawtooth', .07); }, 140); }
      else YG.click();
    } catch (e) {}
  }
  function toast(msg) {
    var e = $('toast'); e.textContent = msg; e.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { e.classList.remove('show'); }, 1300);
  }
  function comboPop(n) {
    var e = $('comboPop'); e.textContent = n + ' 连查 ×' + (1 + Math.min(1, n * .1)).toFixed(1);
    e.classList.add('show'); clearTimeout(e._t); e._t = setTimeout(function () { e.classList.remove('show'); }, 1200);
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
  function addScore(v) {
    S.score = Math.max(0, S.score + v);
    if (window.YG) YG.best(ID, S.score);
  }
  function upCost(u) { return u.cost[S.up[u.k]] || 0; }

  function newGame() {
    S = {
      phase: 'idle', _seq: 0, day: 1, cash: 260, rep: 60, score: 0, stars: 0,
      up: { xray: 0, lanes: 0, tea: 0, dog: 0, desk: 0, rest: 0 },
      res: {}, clerks: [{ n: '老李', eye: 0, sta: 100, maxSta: 100, wage: 30, dog: false, busy: null, rest: 0 }],
      hired: {}, totalSeized: 0, totalChecked: 0, totalMissed: 0, totalWrong: 0, combo: 0, maxCombo: 0,
      streakClean: 0, queue: [], active: null, selId: -1, laneSel: -1,
      spawned: 0, targetCount: 0, timeLeft: 0, spawnTimer: 0, speed: 1, paused: false,
      dayStat: null, ovMode: 'start', xrayHeat: 0, xrayDown: 0, dogCd: 0
    };
    $('ovTitle').textContent = '玉国驿站 · 安检调度';
    $('ovText').textContent = '点击候检旅客选中，再选人工开箱 / X 光机 / 搜犬岗派线；行李剖视出现后点出违禁品扣押，也可提前放行。盯住设备热量、安检吏体力与旅客耐心，撑过 12 个运营日并守住皇城专列。';
    $('ovStat').innerHTML = '起始资金 ¥260 · 口碑 60 · 12 个运营日 · 10 项成就';
    $('ovAgain').textContent = '开站营业';
    $('overlay').classList.remove('hidden');
    $('speedBtn').textContent = '⏩ 1× 速度';
    $('pauseBtn').textContent = '⏸ 暂停';
    renderUI();
  }

  function daySpec(d) {
    return {
      count: Math.min(28, Math.round(8 + d * 1.65 + (d >= 11 ? 2 : 0))),
      dur: d === 12 ? 92 : 72,
      illegalRate: Math.min(.45, .13 + d * .028),
      patience: Math.max(14, 26 - Math.floor(d / 3) * 1.5) + S.up.tea * 4,
      multi: d >= 9 ? 2 : 1,
      types: BAD.filter(function (b) {
        if (d <= 2) return b.kind === 'metal' || b.kind === 'powder';
        if (d <= 4) return b.kind !== 'poison' && b.kind !== 'paper';
        if (d <= 6) return b.kind !== 'paper';
        return true;
      })
    };
  }

  function makeTraveler(spec) {
    var id = ++S._seq;
    var illegalCount = Math.random() < spec.illegalRate ? (Math.random() < (S.day >= 9 ? .28 : .08) && spec.multi > 1 ? 2 : 1) : 0;
    var items = [], cues = [];
    var pool = spec.types.slice();
    for (var b = 0; b < illegalCount; b++) {
      var t = pool.splice(YG.randInt(pool.length), 1)[0];
      items.push({ n: t.n, i: t.i, bad: t, seized: false });
      cues.push(t.cue);
    }
    var goodCount = 1 + YG.randInt(2 + Math.min(2, Math.floor(S.day / 4)));
    for (var g = 0; g < goodCount; g++) {
      var gd = GOODS[YG.randInt(GOODS.length)];
      items.push({ n: gd.n, i: gd.i, bad: null, seized: false });
    }
    YG.shuffle(items);
    if (!cues.length) cues.push('寻常');
    return {
      id: id, name: NAMES[YG.randInt(NAMES.length)], cue: cues.join('/'),
      patience: spec.patience, maxPatience: spec.patience, items: items,
      status: 'queue', lane: -1, wait: 0, window: 0
    };
  }

  function startDay() {
    S.phase = 'open'; S.paused = false;
    S.dayStat = { rev: 0, checked: 0, seized: 0, missed: 0, wrong: 0, left: 0, perfect: true };
    S.queue = []; S.active = null; S.selId = -1; S.laneSel = -1;
    S.xrayHeat = 0; S.xrayDown = 0; S.dogCd = 0;
    S.clerks.forEach(function (c) { c.sta = c.maxSta; c.rest = 0; c.busy = null; });
    var spec = daySpec(S.day);
    S.targetCount = spec.count + Math.floor(S.up.lanes * 2);
    S.spawned = 0; S.timeLeft = spec.dur + S.up.lanes * 4;
    S.spawnTimer = .2;
    for (var i = 0; i < Math.min(4, S.targetCount); i++) {
      S.queue.push(makeTraveler(spec)); S.spawned++;
    }
    $('overlay').classList.add('hidden');
    log('🏯 第 <b>' + S.day + '</b> 日开站：预计 ' + S.targetCount + ' 位旅客，' +
      (S.day === 12 ? '皇城专列临检！' : '注意分流与设备热量。'));
    renderUI();
  }

  function laneAvail(idx) {
    if (idx === 0) {
      for (var i = 0; i < S.clerks.length; i++) if (!S.clerks[i].busy && S.clerks[i].rest <= 0) return i;
      return -1;
    }
    if (idx === 1) return S.xrayDown <= 0;
    if (idx === 2) return S.up.dog > 0 && S.clerks.some(function (c) { return c.dog; }) && S.dogCd <= 0;
    return false;
  }
  function laneRate(t, idx, clerk) {
    var b = t.bad; if (!b) return 0;
    var r = idx === 0 ? b.manual : (idx === 1 ? b.xray : b.dog);
    if (clerk) r += clerk.eye;
    if (idx === 0) {
      r += S.up.desk * .07;
      if (S.res.scent && (b.kind === 'powder' || b.kind === 'poison')) r += .20;
      if (clerk && clerk.sta < 30) r *= .68;
    }
    if (idx === 1) {
      r += S.up.xray * .06;
      if (S.res.layer && b.kind === 'hidden') r += .32;
      if (S.res.doc && b.kind === 'paper') r += .30;
      if (S.xrayHeat > 80) r *= .75;
    }
    if (idx === 2 && S.res.doc && b.kind === 'paper') r += .30;
    return Math.min(.99, r);
  }

  function dispatch(idx) {
    if (S.phase !== 'open' || S.paused) return;
    var t = null, i = 0;
    for (i = 0; i < S.queue.length; i++) if (S.queue[i].id === S.selId) { t = S.queue[i]; break; }
    if (!t) { toast('先点一位候检旅客'); sfx('click'); return; }
    if (!laneAvail(idx)) { toast(['无空闲安检吏', 'X 光机停机/过热', '搜犬岗未就绪'][idx]); sfx('bad'); return; }
    var ci = idx === 0 ? laneAvail(0) : -1;
    if (ci >= 0) S.clerks[ci].busy = t.id;
    if (idx === 0) S.clerks[ci].sta = Math.max(0, S.clerks[ci].sta - (S.res.fast ? 5 : 7));
    if (idx === 1) S.xrayHeat = Math.min(110, S.xrayHeat + 14 - S.up.xray * 2);
    if (idx === 2) S.dogCd = 2.5;
    S.queue.splice(i, 1);
    t.status = 'toLane'; t.lane = idx; t.wait = 1.1;
    t.window = (idx === 0 ? 7.5 : idx === 1 ? 6.0 : 5.0) + (S.res.fast ? 2 : 0);
    t.clerkIdx = ci;
    t.items.forEach(function (it) {
      if (it.bad) it.masked = it.bad.kind === 'hidden' && idx !== 0 && !S.res.layer;
    });
    S.active = t; S.selId = -1;
    log('🛂 <b>' + t.name + '</b> 派往 ' + ['人工开箱', 'X 光机', '搜犬岗'][idx]);
    sfx('click'); renderUI();
  }

  function finishTraveler(t, auto) {
    if (!t) return;
    var clerk = t.clerkIdx >= 0 ? S.clerks[t.clerkIdx] : null;
    if (clerk && clerk.busy === t.id) clerk.busy = null;
    var seized = 0, badLeft = 0, wrong = 0;
    t.items.forEach(function (it) {
      if (!it.bad) { if (it.seized) wrong++; return; }
      if (it.seized) { seized++; return; }
      if (auto) {
        var r = laneRate(t, t.lane, clerk);
        if (Math.random() < r) { it.seized = true; seized++; } else badLeft++;
      } else badLeft++;
    });
    S.totalChecked++; S.dayStat.checked++;
    if (badLeft > 0) {
      S.totalMissed++; S.dayStat.missed++; S.dayStat.perfect = false;
      S.streakClean = 0; S.combo = 0;
      S.rep = Math.max(0, S.rep - 8 * badLeft);
      S.cash -= 30 * badLeft;
      addScore(-25 * badLeft);
      toast('⚠️ 漏检 ' + badLeft + ' 件违禁品！口碑 −' + (8 * badLeft));
      log('🚨 <b>' + t.name + '</b> 漏检 ' + badLeft + ' 件，罚款 ¥' + (30 * badLeft));
      sfx('alarm'); burst(720, 170, '#f87171', 16);
    } else if (seized > 0) {
      S.totalSeized += seized; S.dayStat.seized += seized;
      S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
      var bonus = Math.round(seized * 28 * (1 + Math.min(1, S.combo * .1)));
      S.cash += 22 + bonus; S.dayStat.rev += 22 + bonus;
      addScore(20 + bonus);
      if (S.combo >= 2) comboPop(S.combo);
      toast('✅ 查获 ' + seized + ' 件  +¥' + (22 + bonus));
      log('🔍 <b>' + t.name + '</b> 查获 ' + seized + ' 件，奖金 ¥' + bonus +
        (auto ? '（自动判定）' : '（亲手扣押）'));
      sfx('good'); burst(720, 170, '#a3e635', 14);
      if (S.combo >= 6) unlock('combo6');
      if (S.dayStat.seized >= 6) unlock('seye');
      if (S.totalSeized >= 50) unlock('seize50');
    } else {
      S.cash += 16; S.dayStat.rev += 16; addScore(10);
      log('✅ <b>' + t.name + '</b> 安心放行  +¥16');
      sfx('click');
    }
    if (wrong > 0) {
      S.totalWrong += wrong; S.dayStat.wrong += wrong; S.dayStat.perfect = false;
      S.combo = 0; S.streakClean = 0;
      S.cash -= 18 * wrong; S.rep = Math.max(0, S.rep - 3 * wrong);
      toast('❌ 误扣合法货物 ' + wrong + ' 件，赔款 ¥' + (18 * wrong));
      log('💸 误扣 <b>' + t.name + '</b> 货物 ' + wrong + ' 件，赔款 ¥' + (18 * wrong));
      sfx('bad');
    }
    if (!badLeft && !wrong) { S.streakClean++; if (S.streakClean >= 2) unlock('zero'); }
    S.active = null; S.selId = -1;
    if (S.rep >= 90) unlock('fame');
    renderUI();
  }

  function statLine() {
    var st = S.dayStat || { checked: 0, seized: 0, missed: 0, wrong: 0, left: 0, rev: 0 };
    return '过检 ' + st.checked + ' · 查获 ' + st.seized + ' · 漏检 ' + st.missed + ' · 误扣 ' + st.wrong +
      ' · 愤而离站 ' + st.left + ' · 当日营收 ¥' + Math.round(st.rev) + '<br>银两 ¥' + Math.round(S.cash) +
      ' · 口碑 ' + Math.round(S.rep) + ' · 得分 ' + S.score + ' · 最高连查 ' + S.maxCombo;
  }
  function endDay() {
    S.phase = 'end';
    var st = S.dayStat;
    var upkeep = 45 + S.clerks.reduce(function (a, c) { return a + c.wage; }, 0);
    S.cash -= upkeep;
    var stars = 1;
    if (st.missed === 0 && st.left <= 2 && st.seized >= 2) stars = 3;
    else if (st.missed <= 1 && st.left <= 4) stars = 2;
    S.stars += stars;
    var bonus = stars === 3 ? 90 : stars === 2 ? 45 : 0;
    S.cash += bonus;
    addScore(stars * 70 + st.seized * 5);
    if (st.rev >= 480) unlock('rich');
    if (S.day >= 8) unlock('day8');
    if (S.day === 12 && st.missed <= 2 && S.rep >= 60) unlock('boss');

    if (S.rep < 20 || S.cash < -100) {
      S.ovMode = 'fail';
      $('ovTitle').textContent = '驿站被查封';
      $('ovText').textContent = '口碑跌破 20 或现金断裂，玉门驿被朝廷查封。可重试本日（保留 50% 升级资金与全部研发）或重开新局。';
      $('ovStat').innerHTML = statLine();
      $('ovAgain').textContent = '重试第 ' + S.day + ' 日';
      $('overlay').classList.remove('hidden'); sfx('bad');
      renderUI(); return;
    }
    if (S.day >= DAYS) {
      if (st.missed <= 2 && S.rep >= 60) {
        S.ovMode = 'win';
        $('ovTitle').textContent = '🏆 玉门第一关';
        $('ovText').textContent = '皇城专列达标过关！你把破驿站经营成驿道第一关，获赐「玉门第一关」金匾。';
        $('ovStat').innerHTML = statLine() + '<br>累计星级 ' + S.stars + ' / 36 · 成就 ' + Object.keys(getAch()).length + ' / ' + ACHV.length;
        $('ovAgain').textContent = '再开一局';
      } else {
        S.ovMode = 'fail';
        $('ovTitle').textContent = '皇城专列未达标';
        $('ovText').textContent = '终局要求漏检 ≤2 且口碑 ≥60。可重试第 12 日，或重开新局。';
        $('ovStat').innerHTML = statLine();
        $('ovAgain').textContent = '重试第 12 日';
      }
      $('overlay').classList.remove('hidden'); sfx('good');
      renderUI(); return;
    }
    S.ovMode = 'dayend';
    $('ovTitle').textContent = '第 ' + S.day + ' 日结算 · ' + '★'.repeat(stars) + '☆'.repeat(3 - stars);
    $('ovText').textContent = '过检 ' + st.checked + ' 人，查获 ' + st.seized + ' 件，漏检 ' + st.missed +
      ' 件，误扣 ' + st.wrong + ' 件。扣驿站与薪酬 ¥' + upkeep + '，星级奖金 +¥' + bonus + '。';
    $('ovStat').innerHTML = statLine();
    $('ovAgain').textContent = '进入第 ' + (S.day + 1) + ' 日';
    $('overlay').classList.remove('hidden'); sfx('good');
    unlock('open'); renderUI();
  }
  function retryDay() {
    S.cash = Math.max(60, Math.round(S.cash * .5));
    S.rep = Math.max(40, S.rep);
    startDay();
  }
  function burst(x, y, color, n) {
    for (var i = 0; i < n; i++) {
      particles.push({ x: x, y: y, vx: (Math.random() - .5) * 180, vy: -40 - Math.random() * 130,
        life: .6 + Math.random() * .4, c: color, r: 2 + Math.random() * 3 });
    }
  }

  function update(dt) {
    if (S.phase !== 'open' || S.paused) return;
    dt *= S.speed;
    S.timeLeft -= dt;
    var spec = daySpec(S.day);
    S.spawnTimer -= dt;
    if (S.spawned < S.targetCount && S.spawnTimer <= 0 && S.queue.length < 5 + S.up.lanes) {
      S.queue.push(makeTraveler(spec)); S.spawned++;
      S.spawnTimer = Math.max(1.3, (S.timeLeft + 2) / Math.max(2, S.targetCount - S.spawned));
    }
    for (var i = S.queue.length - 1; i >= 0; i--) {
      var t = S.queue[i]; t.patience -= dt;
      if (t.patience <= 0) {
        S.queue.splice(i, 1); S.dayStat.left++; S.rep = Math.max(0, S.rep - 4);
        S.combo = 0; toast('😠 ' + t.name + ' 排队太久而离站，口碑 −4'); sfx('bad');
        if (S.selId === t.id) S.selId = -1;
      }
    }
    if (S.xrayDown > 0) S.xrayDown = Math.max(0, S.xrayDown - dt);
    else S.xrayHeat = Math.max(0, S.xrayHeat - 5.5 * dt);
    if (S.xrayHeat >= 100) { S.xrayDown = 6; S.xrayHeat = 100; toast('🔥 X 光机过热停机 6 秒'); sfx('alarm'); }
    if (S.dogCd > 0) S.dogCd = Math.max(0, S.dogCd - dt);
    S.clerks.forEach(function (c) {
      if (c.rest > 0) { c.rest -= dt; c.sta = Math.min(c.maxSta, c.sta + 20 * dt); if (c.rest <= 0) c.rest = 0; }
      else if (!c.busy) c.sta = Math.min(c.maxSta, c.sta + 2.5 * dt);
    });
    if (S.active) {
      var a = S.active;
      if (a.status === 'toLane') {
        a.wait -= dt;
        if (a.wait <= 0) a.status = 'inspect';
      } else {
        a.window -= dt;
        if (a.window <= 0) finishTraveler(a, true);
      }
    }
    for (var p = particles.length - 1; p >= 0; p--) {
      var q = particles[p]; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 280 * dt; q.life -= dt;
      if (q.life <= 0) particles.splice(p, 1);
    }
    if (S.timeLeft <= 0 || (S.spawned >= S.targetCount && S.queue.length === 0 && !S.active)) endDay();
    uiTick += dt;
    if (uiTick > .16) { uiTick = 0; tickUI(); }
  }
  function tickUI() {
    if (S.phase !== 'open') return;
    syncQueue();
    var sig = (S.active ? S.active.id + ':' + S.active.status : '') + '|' +
      (S.xrayDown > 0 ? 'D' : '') + '|' + S.selId;
    if (sig !== tickUI._sig) { tickUI._sig = sig; renderUI(); return; }
    $('hudline').textContent = '第 ' + S.day + ' 日 · ' + (S.day === 12 ? '皇城专列！' : '客流 ' + S.spawned + '/' + S.targetCount) +
      ' · 剩余 ' + Math.ceil(S.timeLeft) + 's · 连查 ' + S.combo;
    $('queueHint').textContent = '待检 ' + S.queue.length + ' 人';
    // 队列耐心条原地更新，不重建节点
    var bag = $('bagBox');
    if (S.active && S.active.status === 'inspect') {
      var s = bag.querySelector('.bagitems');
      if (s) {
        var timer = bag.querySelector('[data-timer]');
        if (timer) timer.textContent = '查验 ' + Math.max(0, S.active.window).toFixed(1) + 's';
        var bar2 = bag.querySelector('.bar i');
        if (bar2) bar2.style.width = Math.max(0, 100 * S.active.window / 8) + '%';
      }
    }
    var lb = $('laneBtns').children;
    if (lb[1]) lb[1].innerHTML = '2. X 光机<small>热 ' + Math.round(S.xrayHeat) + '%' + (S.xrayDown > 0 ? ' 停机' : '') + '</small>';
    if (lb[0]) lb[0].innerHTML = '1. 人工开箱<small>善抓夹层 · 体力' + Math.round(S.clerks[0].sta) + '</small>';
  }

  function draw() {
    var cv = $('cv'), g = cv.getContext('2d'), W = 900, H = 360;
    g.clearRect(0, 0, W, H);
    var sky = g.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#0d1a24'); sky.addColorStop(1, '#172b30');
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    g.fillStyle = '#243b3a'; g.fillRect(0, 0, W, 46);
    g.fillStyle = '#a3e635'; g.fillRect(0, 44, W, 2);
    g.fillStyle = 'rgba(163,230,53,.14)'; g.font = 'bold 17px sans-serif';
    g.fillText('玉 门 驿 站 · 安 检 大 厅', 24, 30);
    g.fillStyle = '#1b2e2c'; g.fillRect(0, 290, W, 70);
    g.fillStyle = 'rgba(244,201,93,.22)'; g.fillRect(0, 288, W, 2);
    var lanes = [
      { x: 330, w: 160, n: '人工开箱', c: '#a3e635' },
      { x: 510, w: 160, n: 'X 光机', c: '#38bdf8' },
      { x: 690, w: 160, n: '搜犬岗', c: '#f4c95d' }
    ];
    lanes.forEach(function (l, idx) {
      var on = laneAvail(idx);
      g.fillStyle = on ? 'rgba(255,255,255,.06)' : 'rgba(248,113,113,.08)';
      g.fillRect(l.x, 120, l.w, 168);
      g.strokeStyle = on ? l.c : '#f87171'; g.lineWidth = 2;
      g.strokeRect(l.x, 120, l.w, 168);
      g.fillStyle = on ? l.c : '#f87171'; g.font = 'bold 13px sans-serif';
      g.textAlign = 'center'; g.fillText(l.n, l.x + l.w / 2, 110);
      g.font = '11px sans-serif'; g.fillStyle = '#8fae9e';
      if (idx === 1) g.fillText('热量 ' + Math.round(S.xrayHeat) + '%' + (S.xrayDown > 0 ? ' 停机' : ''), l.x + l.w / 2, 276);
      if (idx === 2) g.fillText(S.up.dog ? (S.dogCd > 0 ? '冷却中' : '就绪') : '未解锁', l.x + l.w / 2, 276);
      if (idx === 0) g.fillText('空闲 ' + S.clerks.filter(function (c) { return !c.busy && c.rest <= 0; }).length + '/' + S.clerks.length, l.x + l.w / 2, 276);
    });
    g.textAlign = 'left';
    g.fillStyle = '#8fae9e'; g.font = '12px sans-serif';
    g.fillText('候检队列 ' + S.queue.length + '/' + (5 + S.up.lanes), 24, 76);
    S.queue.slice(0, 5).forEach(function (t, i) {
      var x = 28 + i * 56, y = 205;
      var sel = t.id === S.selId;
      g.fillStyle = sel ? 'rgba(163,230,53,.28)' : 'rgba(255,255,255,.07)';
      g.fillRect(x, y - 36, 46, 86);
      g.strokeStyle = sel ? '#a3e635' : 'rgba(74,222,128,.28)'; g.lineWidth = sel ? 2 : 1;
      g.strokeRect(x, y - 36, 46, 86);
      g.fillStyle = '#f4c95d'; g.beginPath(); g.arc(x + 23, y - 12, 9, 0, 6.3); g.fill();
      g.fillStyle = '#e9f7ef'; g.font = '11px sans-serif'; g.textAlign = 'center';
      g.fillText(t.name.slice(0, 2), x + 23, y + 16);
      g.fillStyle = t.patience / t.maxPatience < .35 ? '#f87171' : '#a3e635';
      g.fillRect(x + 4, y + 35, 38 * Math.max(0, t.patience / t.maxPatience), 4);
      g.textAlign = 'left';
    });
    if (S.active) {
      var a = S.active, li = a.lane, l = lanes[li];
      g.fillStyle = '#f4c95d'; g.beginPath(); g.arc(l.x + 35, 175, 11, 0, 6.3); g.fill();
      g.fillStyle = '#e9f7ef'; g.font = '11px sans-serif'; g.textAlign = 'center';
      g.fillText(a.name, l.x + 35, 200);
      g.fillStyle = '#8a6236'; g.fillRect(l.x + 88, 160, 50, 40);
      g.strokeStyle = '#f4c95d'; g.strokeRect(l.x + 88, 160, 50, 40);
      g.fillStyle = a.status === 'inspect' ? '#a3e635' : '#38bdf8';
      g.fillRect(l.x + 20, 240, 120 * Math.max(0, a.status === 'inspect' ? a.window / 8 : 1), 5);
    }
    particles.forEach(function (p) {
      g.globalAlpha = Math.max(0, Math.min(1, p.life));
      g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.3); g.fill();
    });
    g.globalAlpha = 1;
    g.fillStyle = '#8fae9e'; g.font = '12px sans-serif'; g.textAlign = 'center';
    var ds = S.dayStat || { checked: 0, seized: 0, missed: 0, left: 0 };
    g.fillText('今日过检 ' + ds.checked + ' · 查获 ' + ds.seized + ' · 漏检 ' + ds.missed +
      ' · 剩余时间 ' + Math.max(0, Math.ceil(S.timeLeft)) + 's', W / 2, 322);
  }

  function syncQueue() {
    var box = $('queueList'), vis = S.queue.slice(0, 6);
    var ids = vis.map(function (t) { return String(t.id); });
    var nodes = {};
    for (var i = box.children.length - 1; i >= 0; i--) {
      var c = box.children[i], cid = c.getAttribute('data-id');
      if (ids.indexOf(cid) < 0) box.removeChild(c); else nodes[cid] = c;
    }
    vis.forEach(function (t) {
      var el = nodes[String(t.id)];
      if (!el) {
        el = document.createElement('div');
        el.className = 'trav';
        el.setAttribute('data-id', String(t.id));
        el.innerHTML = '<div class="top"><span>🧑 ' + t.name + '</span><span>' + t.items.length + ' 件行李</span></div>' +
          '<div class="meta">征兆：' + t.cue + ' · 耐心 ' + Math.ceil(t.patience) + 's</div>' +
          '<div class="bar"><i></i></div>';
        el.addEventListener('click', function () { S.selId = t.id; sfx('click'); renderUI(); });
        box.appendChild(el);
      }
      el.classList.toggle('sel', t.id === S.selId);
      var r = Math.max(0, t.patience / t.maxPatience);
      el.classList.toggle('urgent', r < .32);
      el.querySelector('.bar').classList.toggle('warn', r < .32);
      el.querySelector('.bar i').style.width = (r * 100) + '%';
      el.querySelector('.meta').textContent = '征兆：' + t.cue + ' · 耐心 ' + Math.ceil(t.patience) + 's';
    });
  }
  function renderUI() {
    $('score').textContent = S.score;
    $('cash').textContent = '¥' + Math.round(S.cash);
    $('rep').textContent = Math.round(S.rep);
    $('extra').textContent = S.day + '/' + DAYS;
    $('best').textContent = YG.best(ID) || '--';
    $('hudline').textContent = S.phase === 'open'
      ? '第 ' + S.day + ' 日 · ' + (S.day === 12 ? '皇城专列！' : '客流 ' + S.spawned + '/' + S.targetCount) +
        ' · 剩余 ' + Math.ceil(S.timeLeft) + 's · 连查 ' + S.combo
      : '玉门驿站 · 点击候检旅客派线';
    $('queueHint').textContent = S.phase === 'open' ? '待检 ' + S.queue.length + ' 人' : '开站后旅客陆续到站';
    $('selHint').textContent = S.selId >= 0 ? '已选旅客，请点通道' : '先选旅客';

    syncQueue();

    var lb = $('laneBtns'); lb.innerHTML = '';
    ['人工开箱', 'X 光机', '搜犬岗'].forEach(function (n, i) {
      var ok = laneAvail(i);
      var el = document.createElement('div');
      el.className = 'lane' + (!ok ? ' down' : '') + (S.selId >= 0 && ok ? ' on' : '');
      el.innerHTML = (i + 1) + '. ' + n + '<small>' +
        (i === 0 ? '善抓夹层 · 体力' + Math.round(S.clerks[0].sta) :
          i === 1 ? '热 ' + Math.round(S.xrayHeat) + '%' + (S.xrayDown > 0 ? ' 停机' : '') :
            (S.up.dog ? (S.dogCd > 0 ? '冷却' : '嗅毒火药') : '需升级解锁')) + '</small>';
      el.addEventListener('click', function () { dispatch(i); });
      lb.appendChild(el);
    });

    var bag = $('bagBox');
    if (S.active && S.active.status === 'inspect') {
      var a = S.active;
      bag.innerHTML = '<div style="display:flex;justify-content:space-between;color:var(--lime);font-weight:700">' +
        '<span>🧳 ' + a.name + ' · 行李剖视</span><span data-timer>查验 ' + Math.max(0, a.window).toFixed(1) + 's</span></div>' +
        '<div class="bar"><i style="width:' + Math.max(0, 100 * a.window / 8) + '%"></i></div>' +
        '<div class="bagitems" id="bagItems"></div>';
      var bi = $('bagItems');
      a.items.forEach(function (it, idx) {
        var b = document.createElement('button');
        b.className = 'bitem' + (it.seized ? ' seized' : '') + (it.masked ? ' hidden-item' : '');
        b.textContent = (it.masked ? '❓ 可疑暗格' : it.i + ' ' + it.n) + (it.seized ? ' ✅' : '');
        b.disabled = !!it.seized;
        b.addEventListener('click', function () { seizeItem(idx); });
        bi.appendChild(b);
      });
    } else if (S.active) {
      bag.innerHTML = '<div style="color:var(--lime)">🚶 ' + S.active.name + ' 正走向 ' +
        ['人工开箱', 'X 光机', '搜犬岗'][S.active.lane] + '…</div>';
    } else {
      bag.innerHTML = '<div style="color:var(--muted)">选中旅客并派线后，行李剖视会显示在此处；点击违禁品扣押，或点「放行」提前结束查验。</div>';
    }
    renderPanels();
    tickUI._sig = (S.active ? S.active.id + ':' + S.active.status : '') + '|' +
      (S.xrayDown > 0 ? 'D' : '') + '|' + S.selId;
  }
  function seizeItem(idx) {
    if (S.phase !== 'open' || !S.active || S.active.status !== 'inspect') return;
    var it = S.active.items[idx]; if (!it || it.seized) return;
    it.seized = true;
    if (it.bad) {
      var pts = Math.round(it.bad.pts * (1 + Math.min(1, S.combo * .1)));
      S.cash += pts; S.dayStat.rev += pts;
      addScore(pts);
      toast('🔍 扣押 ' + it.bad.n + '  +¥' + pts);
      sfx('good'); burst(720, 170, '#f4c95d', 10);
    } else {
      S.cash -= 18; S.rep = Math.max(0, S.rep - 3); S.dayStat.wrong++; S.totalWrong++;
      S.combo = 0; addScore(-10);
      toast('❌ 误扣 ' + it.n + '，赔款 ¥18');
      sfx('bad');
    }
    renderUI();
  }
  function passNow() {
    if (S.phase !== 'open' || !S.active) return;
    finishTraveler(S.active, false);
  }
  function coolNow() {
    if (S.phase !== 'open') return;
    if (S.cash < 20) { toast('银两不足'); return; }
    S.cash -= 20; S.xrayHeat = 0; S.xrayDown = 0;
    toast('🧯 X 光机已检修降温'); sfx('click'); renderUI();
  }
  function restNow() {
    if (S.phase !== 'open') return;
    var c = null; for (var i = 0; i < S.clerks.length; i++) if (!S.clerks[i].busy && S.clerks[i].rest <= 0 && S.clerks[i].sta < 95) { c = S.clerks[i]; break; }
    if (!c) { toast('暂无可轮休的安检吏'); return; }
    c.rest = 8 - S.up.rest * 1.5;
    toast('☕ ' + c.n + ' 轮休回体力'); sfx('click'); renderUI();
  }
  function buyUp(k) {
    var u = null; UPGRADES.forEach(function (x) { if (x.k === k) u = x; });
    if (!u || S.up[k] >= u.max) return;
    var c = upCost(u);
    if (S.cash < c) { toast('银两不足'); sfx('bad'); return; }
    S.cash -= c; S.up[k]++;
    if (k === 'dog') { S.clerks[0].dog = true; unlock('full'); }
    toast('🔧 ' + u.n + ' 升至 Lv' + S.up[k]); log('🔧 升级 <b>' + u.n + '</b> Lv' + S.up[k]); sfx('coin'); renderUI();
  }
  function buyRes(k) {
    var r = null; RESEARCH.forEach(function (x) { if (x.k === k) r = x; });
    if (!r || S.res[k]) return;
    if (S.cash < r.cost) { toast('银两不足'); sfx('bad'); return; }
    S.cash -= r.cost; S.res[k] = 1;
    toast('📜 研发完成：' + r.n); log('📜 研发 <b>' + r.n + '</b>'); sfx('coin'); renderUI();
  }
  function hire(n) {
    if (S.hired[n] || S.clerks.length >= 3) return;
    var h = null; HIRE.forEach(function (x) { if (x.n === n) h = x; });
    if (!h) return;
    if (S.cash < h.cost) { toast('银两不足'); sfx('bad'); return; }
    S.cash -= h.cost; S.hired[n] = 1;
    S.clerks.push({ n: h.n, eye: h.eye, maxSta: 100 + h.sta, sta: 100 + h.sta, wage: h.wage, dog: S.up.dog > 0, busy: null, rest: 0 });
    if (S.up.dog) unlock('full');
    toast('👮 雇佣安检吏 ' + h.n); log('👮 雇佣 <b>' + h.n + '</b>（' + h.trait + '）'); sfx('coin'); renderUI();
  }
  function renderPanels() {
    var up = $('panelUp'); up.innerHTML = '';
    UPGRADES.forEach(function (u) {
      var lv = S.up[u.k], maxed = lv >= u.max, cost = upCost(u);
      var d = document.createElement('div'); d.className = 'item';
      d.innerHTML = '<div><b>' + u.n + '</b> Lv' + lv + '/' + u.max + '<small>' + u.d + '</small></div>';
      var b = document.createElement('button'); b.className = 'mini' + (maxed ? ' gold' : '');
      b.textContent = maxed ? '已满级' : '¥' + cost; b.disabled = maxed || S.cash < cost;
      b.addEventListener('click', function () { buyUp(u.k); });
      d.appendChild(b); up.appendChild(d);
    });
    var rp = $('panelRes'); rp.innerHTML = '';
    RESEARCH.forEach(function (r) {
      var done = !!S.res[r.k];
      var d = document.createElement('div'); d.className = 'item';
      d.innerHTML = '<div><b>' + r.n + '</b><small>' + r.d + '</small></div>';
      var b = document.createElement('button'); b.className = 'mini' + (done ? ' gold' : '');
      b.textContent = done ? '已研发' : '¥' + r.cost; b.disabled = done || S.cash < r.cost;
      b.addEventListener('click', function () { buyRes(r.k); });
      d.appendChild(b); rp.appendChild(d);
    });
    var st = $('panelStaff'); st.innerHTML = '';
    S.clerks.forEach(function (c) {
      var d = document.createElement('div'); d.className = 'item';
      d.innerHTML = '<div><b>👮 ' + c.n + '</b>' + (c.dog ? ' 🐕' : '') +
        '<small>体力 ' + Math.round(c.sta) + '/' + c.maxSta + ' · 日薪 ¥' + c.wage +
        (c.rest > 0 ? ' · 轮休中' : c.busy ? ' · 查验中' : ' · 待命') + '</small></div>';
      st.appendChild(d);
    });
    HIRE.forEach(function (h) {
      var d = document.createElement('div'); d.className = 'item';
      d.innerHTML = '<div><b>➕ ' + h.n + '</b><small>' + h.trait + ' · 日薪 ¥' + h.wage + '</small></div>';
      var b = document.createElement('button'); b.className = 'mini';
      b.textContent = S.hired[h.n] ? '已雇' : '¥' + h.cost; b.disabled = !!S.hired[h.n] || S.clerks.length >= 3 || S.cash < h.cost;
      b.addEventListener('click', function () { hire(h.n); });
      d.appendChild(b); st.appendChild(d);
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
    last = ts;
    update(dt); draw();
    raf = requestAnimationFrame(frame);
  }

  $('cv').addEventListener('click', function (e) {
    if (S.phase !== 'open') return;
    var r = $('cv').getBoundingClientRect(), x = (e.clientX - r.left) * 900 / r.width;
    if (x < 300) {
      var idx = Math.floor((x - 28) / 56);
      if (idx >= 0 && idx < S.queue.length) { S.selId = S.queue[idx].id; sfx('click'); renderUI(); return; }
    }
    if (x >= 330 && x < 490) dispatch(0);
    else if (x >= 510 && x < 670) dispatch(1);
    else if (x >= 690 && x < 850) dispatch(2);
  });
  $('passBtn').addEventListener('click', passNow);
  $('coolBtn').addEventListener('click', coolNow);
  $('restBtn').addEventListener('click', restNow);
  $('newBtn').addEventListener('click', function () { sfx('click'); newGame(); });
  $('speedBtn').addEventListener('click', function () {
    S.speed = S.speed === 1 ? 2 : 1; this.textContent = '⏩ ' + S.speed + '× 速度'; sfx('click');
  });
  $('soundBtn').addEventListener('click', function () {
    var on = YG.toggleSound(); this.textContent = on ? '🔊 音效开' : '🔇 音效关';
  });
  $('pauseBtn').addEventListener('click', function () {
    if (S.phase !== 'open') return;
    S.paused = !S.paused; this.textContent = S.paused ? '▶ 继续' : '⏸ 暂停'; sfx('click');
  });
  $('ovAgain').addEventListener('click', function () {
    sfx('click');
    if (S.ovMode === 'start') startDay();
    else if (S.ovMode === 'dayend') { S.day++; startDay(); }
    else if (S.ovMode === 'fail') retryDay();
    else newGame();
  });
  document.querySelectorAll('.tab').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      ['up', 'res', 'staff', 'achv'].forEach(function (k) {
        $('panel' + k.charAt(0).toUpperCase() + k.slice(1)).classList.toggle('hidden', k !== b.getAttribute('data-tab'));
      });
    });
  });
  window.addEventListener('keydown', function (e) {
    if (S.phase === 'idle' && e.key === 'Enter') { startDay(); return; }
    if (S.phase !== 'open') return;
    if (e.key === '1') dispatch(0);
    else if (e.key === '2') dispatch(1);
    else if (e.key === '3') dispatch(2);
    else if (e.code === 'Space') { e.preventDefault(); passNow(); }
  });

  newGame();
  raf = requestAnimationFrame(frame);
})();
