/* 算盘行会 · 账房远征：真实账务算式 / 商队委托 / 行会升级 / 账房道具 / 12 章账期 */
(function () {
  'use strict';
  var ID = 'math-rush';
  var $ = function (id) { return document.getElementById(id); };
  var DAYS = 12;

  var BIZ = [
    { k: 'add', n: '收支加减', icon: '➕', from: 1, pay: 18, desc: '进货、出货、结余的加减核算' },
    { k: 'mul', n: '批量乘除', icon: '✖️', from: 2, pay: 24, desc: '按件计价与均摊运费' },
    { k: 'discount', n: '折扣让利', icon: '🏷️', from: 4, pay: 32, desc: '几折几厘后的实付金额' },
    { k: 'change', n: '找零核银', icon: '🪙', from: 5, pay: 30, desc: '货款与现银之间的找零' },
    { k: 'exchange', n: '汇兑折算', icon: '⚖️', from: 7, pay: 42, desc: '银两与铜钱、异埠汇率换算' },
    { k: 'interest', n: '月息计算', icon: '📈', from: 8, pay: 48, desc: '本金加单利的一期本息' },
    { k: 'compound', n: '复利滚存', icon: '🧮', from: 10, pay: 66, desc: '利滚利两期的本息合计' },
    { k: 'audit', n: '皇城审计', icon: '👑', from: 11, pay: 88, desc: '多笔进出与税赋的综合结余' }
  ];
  var BM = {};
  BIZ.forEach(function (b) { BM[b.k] = b; });

  var UPGRADES = [
    { k: 'abacus', n: '紫檀算盘', desc: '每级账目佣金 +10%，拨珠更快', max: 3, cost: [80, 160, 280] },
    { k: 'ledger', n: '雕版账册', desc: '每级选项数 −1（最低 3 项），降低干扰', max: 2, cost: [120, 240] },
    { k: 'seal', n: '火漆朱印', desc: '错账赔付每级 −18%', max: 3, cost: [90, 180, 300] },
    { k: 'lamp', n: '灯油添足', desc: '每级账期时长 +8 秒', max: 2, cost: [100, 210] },
    { k: 'apprentice', n: '收账学徒', desc: '每名学徒每 7 秒自动结清一笔简单账（工资 ¥18/章）', max: 2, cost: [150, 290] },
    { k: 'horse', n: '驮马信使', desc: '每级挂账上限 +1，来单更快', max: 2, cost: [130, 260] },
    { k: 'hall', n: '账房扩建', desc: '每级口碑恢复 +2，达标奖金 +25%', max: 2, cost: [170, 330] }
  ];
  var TOOLS = [
    { k: 'rod', n: '算筹', icon: '🎋', desc: '划掉当前账目 2 个错误选项', cost: 25 },
    { k: 'light', n: '明灯', icon: '🏮', desc: '本章账期 +15 秒', cost: 40 },
    { k: 'stamp', n: '护账朱印', icon: '🔖', desc: '当前账目答错时免除赔付与扣口碑', cost: 35 },
    { k: 'proxy', n: '免算符', icon: '📜', desc: '直接结清当前账目（按良好计）', cost: 55 }
  ];
  var ACHV = [
    { k: 'first', n: '初执算盘', d: '结清第一笔账目' },
    { k: 'perfect1', n: '一算不差', d: '首次全速零错结清' },
    { k: 'combo10', n: '十连无误', d: '达成 10 连正确' },
    { k: 'noloss', n: '分文不赔', d: '整章零错账结算' },
    { k: 'allbiz', n: '行会全通', d: '解锁全部 8 类业务' },
    { k: 'maxabacus', n: '铁算盘', d: '紫檀算盘升至满级' },
    { k: 'rich', n: '日进斗金', d: '单章营收达到 ¥500' },
    { k: 'fame', n: '一诺千金', d: '口碑达到 90' },
    { k: 'ch6', n: '行会中坚', d: '完成第 6 个账期' },
    { k: 'boss', n: '皇城审计官', d: '第 12 章连续 5 笔零错账' }
  ];

  function load(k, def) { try { var v = localStorage.getItem('yuconfin_mr_' + k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function save(k, v) { try { localStorage.setItem('yuconfin_mr_' + k, JSON.stringify(v)); } catch (e) {} }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function upCost(u, lv) { return u.cost[lv] || 9999; }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }

  var S = {
    phase: 'idle', day: 1, cash: 60, rep: 60, score: 0, combo: 0, bestCombo: 0, streak: 0,
    speed: 1, dayTime: 0, spawnT: 0, spawned: 0, dayJobs: 0, done: 0, correct: 0, wrong: 0,
    revenue: 0, paid: 0, jobs: [], selJob: 0, opts: [], outOpts: [], guard: false, proxy: false,
    helperT: 0, helperUsed: 0, nextId: 1, up: {}, tools: {}, achv: {}, log: [], toastT: 0, uiT: 0,
    perfectStreak: 0, maxPerfectStreak: 0, coins: [], abacus: 0
  };
  S.up = load('up', {});
  S.tools = load('tool', { rod: 1, light: 0, stamp: 0, proxy: 0 });
  S.achv = load('achv', {});
  var bestDay = load('day', 1);

  var cv = $('cv'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var raf = 0, last = performance.now();

  function say(html) {
    S.log.unshift(html); if (S.log.length > 30) S.log.pop();
    var el = $('log'); if (el) el.innerHTML = S.log.map(function (x) { return '<div>' + x + '</div>'; }).join('');
  }
  function toast(text) {
    var t = $('toast'); if (!t) return;
    t.textContent = text; t.classList.add('show'); S.toastT = 1.7;
  }
  function popCombo() {
    var c = $('comboPop'); if (!c) return;
    c.textContent = '×' + (1 + Math.min(1.5, S.combo * .15)).toFixed(2) + ' 连击 ' + S.combo;
    c.classList.add('show');
    setTimeout(function () { c.classList.remove('show'); }, 900);
  }
  function sfx(kind) {
    if (!window.YG || YG.sound === false) return;
    if (kind === 'bead') YG.tone(320 + Math.random() * 90, .05, 'triangle', .045);
    else if (kind === 'good') YG.good();
    else if (kind === 'bad') YG.bad();
    else if (kind === 'perfect') { YG.tone(523, .09, 'sine', .07); setTimeout(function () { YG.tone(784, .12, 'sine', .07); }, 60); setTimeout(function () { YG.tone(1046, .18, 'sine', .06); }, 130); }
    else YG.click();
  }
  function addScore(n) {
    S.score = Math.max(0, S.score + Math.round(n));
    if (window.YG) YG.best(ID, S.score);
    $('score').textContent = S.score;
  }
  function grantAchv(k) {
    if (S.achv[k]) return;
    S.achv[k] = true; save('achv', S.achv);
    for (var i = 0; i < ACHV.length; i++) if (ACHV[i].k === k) {
      toast('🏅 成就解锁：' + ACHV[i].n);
      say('<b>🏅 成就「' + ACHV[i].n + '」</b> — ' + ACHV[i].d + ' (+120 分)');
      addScore(120); sfx('perfect');
    }
  }

  function bizList() { return BIZ.filter(function (b) { return b.from <= S.day; }); }
  function cap() { return 3 + (S.up.horse || 0); }
  function optCount() { return Math.max(3, 4 - (S.up.ledger || 0)); }
  function payMul() { return 1 + (S.up.abacus || 0) * .10; }
  function quota() { return Math.round(80 + S.day * 38 + (S.day >= 10 ? 80 : 0)); }
  function makeOpts(ans, n) {
    var list = [ans], step = Math.max(1, Math.round(Math.abs(ans) * .12));
    var tries = 0;
    while (list.length < n && tries < 80) {
      tries++;
      var d = (ri(1, 5) * step) * (Math.random() < .5 ? 1 : -1);
      var v = ans + d;
      if (v < 0 || list.indexOf(v) >= 0) continue;
      list.push(v);
    }
    while (list.length < n) list.push(ans + list.length * 7 + 3);
    for (var i = list.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = list[i]; list[i] = list[j]; list[j] = t; }
    return list;
  }
  function makeQuestion(bizKey) {
    var a, b, c, ans, text;
    if (bizKey === 'add') {
      a = ri(12, 90 + S.day * 8); b = ri(8, 60 + S.day * 6);
      if (Math.random() < .5) {
        if (a < b) { var t = a; a = b; b = t; }
        ans = a - b; text = '收货款 ¥' + a + '，付运费 ¥' + b + '，净收入？';
      } else { ans = a + b; text = '两笔入账 ¥' + a + ' 与 ¥' + b + '，合计？'; }
    } else if (bizKey === 'mul') {
      a = ri(3, 12); b = ri(4, 18 + S.day);
      if (Math.random() < .6) { ans = a * b; text = '绸缎每匹 ¥' + b + '，订 ' + a + ' 匹，货款共？'; }
      else { ans = a * b; text = '¥' + (a * b) + ' 平均分给 ' + a + ' 位伙计，每人？'; }
    } else if (bizKey === 'discount') {
      b = [5, 6, 7, 8, 9][ri(0, 4)]; a = ri(4, 24) * 10;
      ans = Math.round(a * b / 10); text = '原价 ¥' + a + '，打「' + b + ' 折」后实付？';
    } else if (bizKey === 'change') {
      b = ri(3, 9) * 10; a = ri(10, b - 3);
      ans = b - a; text = '货款 ¥' + a + '，客人付 ¥' + b + '，应找零？';
    } else if (bizKey === 'exchange') {
      b = [4, 5, 8, 10][ri(0, 3)]; a = ri(3, 16) * b;
      ans = a / b; text = '每两银折 ¥' + b + ' 铜，¥' + a + ' 铜合几两银？';
    } else if (bizKey === 'interest') {
      a = ri(4, 20) * 20; b = [5, 10, 15][ri(0, 2)];
      ans = Math.round(a * (1 + b / 100)); text = '本金 ¥' + a + '，月息 ' + b + '%，一月后本息共？';
    } else if (bizKey === 'compound') {
      a = ri(2, 10) * 100; b = 10;
      ans = Math.round(a * 1.1 * 1.1); text = '本金 ¥' + a + '，月利 10% 利滚利，两月后本息？';
    } else {
      a = ri(40, 180); b = ri(10, 60); c = ri(10, 50);
      ans = a - b + c; text = '账上原有 ¥' + a + '，支 ¥' + b + '，又收 ¥' + c + '，结余？';
    }
    var n = optCount() + (bizKey === 'discount' || bizKey === 'interest' ? 1 : 0);
    return { text: text, ans: ans, opts: makeOpts(ans, Math.min(6, n)) };
  }

  function rollChapter() {
    var cost = 15 + (S.up.apprentice || 0) * 18;
    S.dayTime = 76 + Math.min(16, S.day) + (S.up.lamp || 0) * 8;
    S.dayJobs = Math.min(22, 7 + S.day);
    S.spawned = 0; S.done = 0; S.correct = 0; S.wrong = 0; S.revenue = 0; S.paid = 0;
    S.helperUsed = 0; S.helperT = 3; S.jobs = []; S.selJob = 0; S.spawnT = 0.5;
    S.guard = false; S.proxy = false; S.outOpts = []; S.perfectStreak = 0;
    S.news = '第 ' + S.day + ' 章 · 账房开销 ¥' + cost + ' · 目标营收 ¥' + quota() +
      (S.day === 12 ? ' · 皇城审计须连续 5 笔零错账' : '');
  }
  function startNew() {
    S.up = {}; S.tools = { rod: 1, light: 0, stamp: 0, proxy: 0 };
    S.day = 1; S.cash = 60; S.rep = 60; S.score = 0; S.combo = 0; S.bestCombo = 0; S.streak = 0;
    S.log = [];
    beginChapter();
  }
  function beginChapter() { rollChapter(); S.phase = 'shop'; $('overlay').classList.add('hidden'); say('<b>' + S.news + '</b>'); renderUI(); }
  function openChapter() {
    if (S.phase !== 'shop') return;
    S.phase = 'open'; sfx('good'); toast('🖋 开账！商队账目陆续送达'); renderUI();
  }
  function spawnJob() {
    var list = bizList();
    // 高章节偏向新解锁业务
    var pick = list[Math.floor(Math.random() * list.length)];
    if (S.day >= 5 && Math.random() < .5) pick = list[list.length - 1];
    var risk = S.day >= 4 && Math.random() < Math.min(.5, (S.day - 3) * .07);
    var q = makeQuestion(pick.k);
    var patience = Math.max(14, 34 - S.day * .9) * (risk ? .72 : 1);
    var pay = Math.round(pick.pay * payMul() * (risk ? 1.45 : 1));
    S.jobs.push({ id: S.nextId++, biz: pick.k, q: q, pay: pay, risk: risk, patience: patience, timeMax: patience });
    if (!S.selJob || !getJob(S.selJob)) S.selJob = S.jobs[0].id;
  }
  function getJob(id) { for (var i = 0; i < S.jobs.length; i++) if (S.jobs[i].id === id) return S.jobs[i]; return null; }
  function selectJob(id) { if (S.phase !== 'open') return; S.selJob = id; S.outOpts = []; S.guard = false; S.proxy = false; sfx('bead'); renderUI(); }
  function finishJob(j, ok, forced) {
    var idx = S.jobs.indexOf(j); if (idx < 0) return;
    S.jobs.splice(idx, 1);
    S.done++;
    if (ok) {
      var speedMul = 0.8 + 0.4 * clamp(j.patience / j.timeMax, 0, 1);
      var perfect = j.patience / j.timeMax > .6 && !forced;
      var earn = Math.round(j.pay * speedMul * (1 + Math.min(1.5, S.combo * .15)) * (perfect ? 1.1 : 1));
      S.cash += earn; S.revenue += earn; S.correct++;
      S.combo++; if (S.combo > S.bestCombo) S.bestCombo = S.combo;
      S.perfectStreak++; if (S.perfectStreak > S.maxPerfectStreak) S.maxPerfectStreak = S.perfectStreak;
      S.rep = clamp(S.rep + (perfect ? 2 : 1) + (S.up.hall || 0) * .5, 0, 100);
      addScore(earn + (perfect ? 20 : 8));
      S.coins.push({ x: 450 + (Math.random() - .5) * 120, y: 110, vx: (Math.random() - .5) * 60, vy: -30, life: 1.1 });
      say('🖋 <b>结清</b>「' + BM[j.biz].n + '」' + (perfect ? '神速 ' : '') + '+¥' + earn);
      toast((perfect ? '✨ 神速结清 ' : '✓ 结清 ') + '「' + BM[j.biz].n + '」+¥' + earn);
      sfx(perfect ? 'perfect' : 'good');
      if (perfect) popCombo();
      grantAchv('first'); if (perfect) grantAchv('perfect1');
      if (S.combo >= 10) grantAchv('combo10');
      if (S.day === 12 && S.perfectStreak >= 5) grantAchv('boss');
    } else {
      var penalty = Math.round(j.pay * (1 - (S.up.seal || 0) * .18) * (j.risk ? 1.15 : .8));
      if (S.guard) { penalty = 0; S.guard = false; say('🔖 <b>护账朱印</b> 抵销了「' + BM[j.biz].n + '」的赔付'); }
      else { S.cash -= penalty; S.paid += penalty; S.rep = clamp(S.rep - (j.risk ? 6 : 4), 0, 100); }
      S.combo = 0; S.wrong++; S.perfectStreak = 0;
      say('❌ <b>错账</b>「' + BM[j.biz].n + '」正确答案 ' + j.q.ans + (penalty ? '，赔付 ¥' + penalty : '（朱印免赔）'));
      toast(penalty ? '算错！赔付 ¥' + penalty : '朱印免赔！'); sfx('bad');
    }
    S.selJob = S.jobs.length ? S.jobs[0].id : 0;
    S.outOpts = []; S.guard = false; S.proxy = false;
    renderUI();
  }
  function pickOpt(i) {
    if (S.phase !== 'open') return;
    var j = getJob(S.selJob); if (!j) return;
    if (S.outOpts.indexOf(i) >= 0) return;
    var v = j.q.opts[i];
    S.abacus = (S.abacus + 1) % 14;
    sfx('bead');
    finishJob(j, v === j.q.ans, false);
  }
  function expireJob(j) {
    var idx = S.jobs.indexOf(j); if (idx < 0) return;
    S.jobs.splice(idx, 1); S.done++; S.wrong++; S.combo = 0; S.perfectStreak = 0;
    S.rep = clamp(S.rep - 4, 0, 100);
    say('⏰ 账目超时「' + BM[j.biz].n + '」流失，口碑 −4');
    toast('账目超时 · 口碑 −4'); sfx('bad');
    if (S.selJob === j.id) S.selJob = S.jobs.length ? S.jobs[0].id : 0;
  }
  function helperTick(d) {
    if (!(S.up.apprentice || 0)) return;
    S.helperT -= d; if (S.helperT > 0) return;
    S.helperT = 7.0;
    for (var i = 0; i < S.jobs.length; i++) {
      var j = S.jobs[i];
      if (BM[j.biz].from <= 4) {
        var earn = Math.round(j.pay * .6);
        S.cash += earn; S.revenue += earn; S.done++; S.correct++; S.helperUsed++;
        S.jobs.splice(i, 1);
        say('👦 学徒代核「' + BM[j.biz].n + '」+¥' + earn);
        toast('学徒结清一笔 +¥' + earn); sfx('coin');
        if (S.selJob === j.id) S.selJob = S.jobs.length ? S.jobs[0].id : 0;
        break;
      }
    }
  }
  function checkFail() {
    if (S.cash < 0 || S.rep < 20) {
      S.phase = 'fail';
      $('ovTitle').textContent = '账房停业';
      $('ovText').textContent = (S.cash < 0 ? '赔付掏空了钱箱' : '口碑跌破 20') + '。第 ' + S.day +
        ' 章营收 ¥' + S.revenue + '，赔付 ¥' + S.paid + '，结清 ' + S.correct + ' 笔，最佳连击 ' + S.bestCombo +
        '。可重试本章，保留行会升级与业务解锁。';
      $('ovStat').textContent = '当前总分 ' + S.score + ' · 历史最佳 ' + (YG.best(ID) || 0);
      $('ovAgain').textContent = '重试第 ' + S.day + ' 章';
      $('overlay').classList.remove('hidden'); sfx('bad'); return true;
    }
    return false;
  }
  function endChapter() {
    S.phase = 'dayend';
    var cost = 15 + (S.up.apprentice || 0) * 18;
    S.cash -= cost;
    var acc = S.done ? S.correct / S.done : 0;
    var stars = (S.revenue >= quota() && acc >= .6) ? (S.revenue >= quota() * 1.35 && acc >= .85 ? 3 : 2) : 1;
    var starGain = stars * 2;
    if (stars >= 2) S.streak++; else S.streak = 0;
    var bonus = Math.round((S.streak === 3 ? 45 : S.streak === 5 ? 100 : S.streak === 8 ? 200 : 0) * (1 + (S.up.hall || 0) * .25));
    if (bonus) { S.cash += bonus; addScore(bonus); }
    $('ovTitle').textContent = stars === 3 ? '⭐⭐⭐ 铁算盘' : stars === 2 ? '⭐⭐ 账目清楚' : '⭐ 尚有疏漏';
    $('ovText').textContent = '第 ' + S.day + ' 章结算：营收 ¥' + S.revenue + ' − 赔付 ¥' + S.paid + ' − 账房开销 ¥' + cost +
      (bonus ? ' + 连胜奖金 ¥' + bonus : '') + '，现存 ¥' + Math.round(S.cash) +
      '。结清 ' + S.correct + '/' + S.done + ' 笔，正确率 ' + Math.round(acc * 100) + '%，得 ★×' + starGain + '（可兑道具）。';
    $('ovStat').textContent = '口碑 ' + Math.round(S.rep) + ' · 最佳连击 ' + S.bestCombo + ' · 累计得分 ' + S.score +
      ' · 下章：' + (S.day >= 12 ? '行会总账终审' : BIZ.filter(function (b) { return b.from === S.day + 1; }).map(function (b) { return b.n; }).join('、') || '更高额度委托');
    $('ovAgain').textContent = S.day >= DAYS ? '查看终局' : '进入第 ' + (S.day + 1) + ' 章';
    $('overlay').classList.remove('hidden');
    S.tools.stars = (S.tools.stars || 0) + starGain; save('tool', S.tools);
    if (stars === 3) grantAchv('noloss');
    if (S.revenue >= 500) grantAchv('rich');
    if (S.rep >= 90) grantAchv('fame');
    if (S.day >= 6) grantAchv('ch6');
    if (bizList().length >= BIZ.length) grantAchv('allbiz');
    if (S.day >= bestDay) { bestDay = S.day + 1; save('day', bestDay); }
    renderUI(); sfx(stars === 3 ? 'perfect' : 'good');
  }
  function nextChapter() {
    if (S.phase === 'fail') {
      S.cash = Math.max(60, Math.round(S.cash * 0.5 + 90)); S.rep = Math.max(45, S.rep);
      beginChapter(); return;
    }
    if (S.phase === 'dayend') {
      if (S.day >= DAYS) {
        S.phase = 'win';
        $('ovTitle').textContent = '👑 行会大账房';
        $('ovText').textContent = '皇城审计一笔不差，你成了玉国行会最年轻的大账房。总分 ' + S.score +
          '，最高连击 ' + S.bestCombo + '，累计结清 ' + S.correct + ' 笔，现存 ¥' + Math.round(S.cash) + '。';
        $('ovStat').textContent = '成就 ' + Object.keys(S.achv).filter(function (k) { return S.achv[k]; }).length + '/' + ACHV.length + ' · 历史最佳 ' + (YG.best(ID) || 0);
        $('ovAgain').textContent = '重开新局'; sfx('perfect'); return;
      }
      S.day++; beginChapter(); return;
    }
    if (S.phase === 'win') { startNew(); return; }
    beginChapter();
  }

  function buyUpgrade(k) {
    for (var i = 0; i < UPGRADES.length; i++) {
      var u = UPGRADES[i]; if (u.k !== k) continue;
      var lv = S.up[k] || 0; if (lv >= u.max) return;
      var cost = upCost(u, lv);
      if (S.cash < cost) { toast('铜钱不足，还差 ¥' + (cost - Math.round(S.cash))); sfx('bad'); return; }
      S.cash -= cost; S.up[k] = lv + 1;
      say('🔧 升级 <b>' + u.n + '</b> 至 Lv.' + (lv + 1) + ' −¥' + cost);
      toast('🔧 ' + u.n + ' Lv.' + (lv + 1)); sfx('perfect');
      if (k === 'abacus' && S.up.abacus >= 3) grantAchv('maxabacus');
      renderUI(); return;
    }
  }
  function buyTool(k) {
    for (var i = 0; i < TOOLS.length; i++) {
      var t = TOOLS[i]; if (t.k !== k) continue;
      var stars = S.tools.stars || 0;
      if (stars < 2) { toast('需 2 颗星兑换（每章结算获得）'); sfx('bad'); return; }
      S.tools.stars = stars - 2; S.tools[k] = (S.tools[k] || 0) + 1;
      save('tool', S.tools);
      say('🎒 兑换道具 <b>' + t.n + '</b> −2★');
      toast('🎒 获得 ' + t.n); sfx('coin'); renderUI(); return;
    }
  }
  function useTool(k) {
    if (S.phase !== 'open' || (S.tools[k] || 0) < 1) { toast('道具不足'); return; }
    var j = getJob(S.selJob);
    if (k === 'light') {
      S.tools.light--; S.dayTime += 15; save('tool', S.tools);
      toast('🏮 明灯：账期 +15 秒'); say('🏮 点起明灯，账期 +15 秒'); sfx('good'); renderUI(); return;
    }
    if (!j) { toast('先接一笔账目'); return; }
    if (k === 'rod') {
      if (S.outOpts.length) { toast('本笔已用过算筹'); return; }
      var wrong = [];
      for (var i = 0; i < j.q.opts.length; i++) if (j.q.opts[i] !== j.q.ans) wrong.push(i);
      for (var w = 0; w < 2 && wrong.length; w++) S.outOpts.push(wrong.splice(Math.floor(Math.random() * wrong.length), 1)[0]);
      S.tools.rod--; save('tool', S.tools);
      toast('🎋 算筹划去 2 个错项'); sfx('bead'); renderUI(); return;
    }
    if (k === 'stamp') {
      if (S.guard) { toast('本笔已盖护账朱印'); return; }
      S.guard = true; S.tools.stamp--; save('tool', S.tools);
      toast('🔖 护账朱印：本笔答错免赔'); sfx('click'); renderUI(); return;
    }
    if (k === 'proxy') {
      S.tools.proxy--; save('tool', S.tools);
      toast('📜 免算符：直接结清'); finishJob(j, true, true); return;
    }
  }

  function renderUI() {
    $('cash').textContent = '¥' + Math.round(S.cash);
    $('rep').textContent = Math.round(S.rep);
    $('extra').textContent = S.day + '/' + DAYS;
    $('best').textContent = YG.best(ID) || '--';
    $('time').textContent = Math.max(0, Math.ceil(S.dayTime));
    var ph = S.phase === 'shop' ? '备账' : S.phase === 'open' ? '开账中 剩余 ' + Math.ceil(S.dayTime) + 's' :
      S.phase === 'dayend' ? '章结' : S.phase === 'fail' ? '停业' : '通关';
    $('hudline').textContent = '第 ' + S.day + '/' + DAYS + ' 章 · ' + ph +
      ' · 铜钱 ¥' + Math.round(S.cash) + ' · 口碑 ' + Math.round(S.rep) +
      ' · 连击 ' + S.combo + '（×' + (1 + Math.min(1.5, S.combo * .15)).toFixed(2) + '）' +
      ' · 营收 ¥' + S.revenue + '/¥' + quota() + ' · 结清 ' + S.correct + '/' + S.dayJobs + '｜' + S.news;

    var oh = '';
    $('orderHint').textContent = '挂账 ' + S.jobs.length + '/' + cap() + ' · 已结 ' + S.done + '/' + S.dayJobs;
    if (!S.jobs.length) oh = '<div style="color:var(--muted);font-size:12px;padding:10px 0">' +
      (S.phase === 'shop' ? '备好升级后点「开账营业」' : (S.phase === 'open' ? '等待下一笔商队委托……' : '暂无账目')) + '</div>';
    for (var i = 0; i < S.jobs.length; i++) {
      var j = S.jobs[i], b = BM[j.biz], urgent = j.patience < 10;
      oh += '<div class="order' + (j.id === S.selJob ? ' sel' : '') + (urgent || j.risk ? ' urgent' : '') + '">' +
        '<div class="top"><span>' + b.icon + ' ' + b.n + (j.risk ? ' <span style="color:#f87171">风险</span>' : '') +
        '</span><span style="color:var(--gold)">¥' + j.pay + '</span></div>' +
        '<div class="meta">' + j.q.text + '</div>' +
        '<div class="bar"><i style="width:' + clamp(j.patience / j.timeMax * 100, 0, 100) + '%;background:' + (urgent ? '#f87171' : 'var(--lime)') + '"></i></div>' +
        '<div class="row2"><span style="color:var(--muted);font-size:11px">时限 ' + Math.max(0, Math.ceil(j.patience)) + 's</span>' +
        (S.phase === 'open' && j.id !== S.selJob ? '<button class="mini" data-act="sel" data-id="' + j.id + '">接账</button>' : '<b style="color:var(--lime);font-size:11px">核账中</b>') +
        '</div></div>';
    }
    $('orderList').innerHTML = oh;

    var sel = getJob(S.selJob), qh = '';
    $('qHint').textContent = sel ? BM[sel.biz].n + ' · 佣金 ¥' + sel.pay : '选一笔账目';
    if (sel) {
      qh = '<div class="qbox"><div class="qtitle">' + BM[sel.biz].icon + ' ' + BM[sel.biz].n +
        (S.guard ? ' · 🔖 免赔已盖' : '') + (sel.risk ? ' · 高风险高佣金' : '') + '</div>' +
        '<div class="qtext">' + sel.q.text + ' = ?</div><div class="opts">';
      for (var o = 0; o < sel.q.opts.length; o++) {
        qh += '<button data-act="opt" data-i="' + o + '"' + (S.outOpts.indexOf(o) >= 0 ? ' class="out" disabled' : '') + '>' +
          (o + 1) + '. ' + sel.q.opts[o] + '</button>';
      }
      qh += '</div></div>';
    } else qh = '<div style="font-size:12px;color:var(--muted);line-height:1.8">点上方「接账」后从选项中核出正确账目。答对越快佣金越高，连续答对叠连击。</div>';
    $('qBox').innerHTML = qh;

    var tb = '';
    for (var t = 0; t < TOOLS.length; t++) {
      var tl = TOOLS[t];
      tb += '<button class="mini gold" data-act="tool" data-k="' + tl.k + '" title="' + tl.desc + '"' +
        ((S.tools[tl.k] || 0) < 1 || S.phase !== 'open' ? ' disabled' : '') + '>' + tl.icon + ' ' + tl.n + ' ×' + (S.tools[tl.k] || 0) + '</button>';
    }
    $('toolBtns').innerHTML = tb;

    var uh = '';
    for (var u = 0; u < UPGRADES.length; u++) {
      var it = UPGRADES[u], lv = S.up[it.k] || 0, maxed = lv >= it.max;
      uh += '<div class="item"><span><b style="color:var(--soft)">' + it.n + '</b> Lv.' + lv + '/' + it.max +
        '<br><span style="color:var(--muted);font-size:10px">' + it.desc + '</span></span>' +
        '<button class="mini' + (maxed ? '' : ' gold') + '" data-act="up" data-k="' + it.k + '"' + (maxed ? ' disabled' : '') + '>' +
        (maxed ? '已满级' : '¥' + upCost(it, lv)) + '</button></div>';
    }
    uh += '<div class="row" style="margin-top:10px"><button class="gbtn primary" data-act="open">' +
      (S.phase === 'shop' ? '🖋 开账营业' : S.phase === 'open' ? '开账中…' : '进入下一章') + '</button></div>';
    $('panelUp').innerHTML = uh;

    var th = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">可用星数 ★' + (S.tools.stars || 0) + ' · 每 2 星兑 1 件道具</div>';
    for (var tt = 0; tt < TOOLS.length; tt++) {
      var tl2 = TOOLS[tt];
      th += '<div class="item"><span><b style="color:var(--soft)">' + tl2.icon + ' ' + tl2.n + '</b> ×' + (S.tools[tl2.k] || 0) +
        '<br><span style="color:var(--muted);font-size:10px">' + tl2.desc + '</span></span>' +
        '<button class="mini gold" data-act="buytool" data-k="' + tl2.k + '">兑 2★</button></div>';
    }
    $('panelTool').innerHTML = th;

    var bh = '';
    for (var bi = 0; bi < BIZ.length; bi++) {
      var bz = BIZ[bi], on = bz.from <= S.day;
      bh += '<div class="item"><span><b style="color:' + (on ? 'var(--soft)' : 'var(--muted)') + '">' + bz.icon + ' ' + bz.n + '</b>' +
        (on ? '' : ' <span style="color:var(--gold)">第 ' + bz.from + ' 章解锁</span>') +
        '<br><span style="color:var(--muted);font-size:10px">' + bz.desc + ' · 基础佣金 ¥' + bz.pay + '</span></span>' +
        (on ? '<b style="color:var(--lime)">已开通</b>' : '<span style="color:var(--muted)">🔒</span>') + '</div>';
    }
    $('panelBiz').innerHTML = bh;

    var ah = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">已解锁 ' +
      Object.keys(S.achv).filter(function (k) { return S.achv[k]; }).length + '/' + ACHV.length +
      ' · 最高账期 ' + (bestDay - 1) + ' · 历史最佳 ' + (YG.best(ID) || 0) + '</div>';
    for (var a = 0; a < ACHV.length; a++) ah += '<span class="badge' + (S.achv[ACHV[a].k] ? ' got' : '') + '" title="' + ACHV[a].d + '">' + (S.achv[ACHV[a].k] ? '🏅 ' : '') + ACHV[a].n + '</span>';
    $('panelAchv').innerHTML = ah;
  }

  function update(dt) {
    if (S.toastT > 0) { S.toastT -= dt; if (S.toastT <= 0) $('toast').classList.remove('show'); }
    S.abacus += dt * (S.phase === 'open' ? 1.4 : .2);
    for (var c = S.coins.length - 1; c >= 0; c--) {
      var co = S.coins[c]; co.x += co.vx * dt; co.y += co.vy * dt; co.vy += 160 * dt; co.life -= dt;
      if (co.life <= 0) S.coins.splice(c, 1);
    }
    if (S.phase !== 'open') return;
    var d = dt * S.speed;
    S.dayTime -= d; S.spawnT -= d;
    if (S.spawnT <= 0 && S.spawned < S.dayJobs && S.jobs.length < cap()) {
      spawnJob(); S.spawned++;
      S.spawnT = Math.max(1.8, 5.2 - S.day * .18) * (0.75 + Math.random() * .5) / (1 + (S.up.horse || 0) * .15);
    }
    for (var i = S.jobs.length - 1; i >= 0; i--) {
      S.jobs[i].patience -= d;
      if (S.jobs[i].patience <= 0) expireJob(S.jobs[i]);
    }
    helperTick(d);
    if (checkFail()) return;
    if (S.dayTime <= 0 || (S.spawned >= S.dayJobs && S.jobs.length === 0)) { endChapter(); return; }
    S.uiT += dt;
    if (S.uiT >= 0.22) { S.uiT = 0; renderUI(); }
  }

  function draw() {
    ctx.fillStyle = '#0b1610'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#1b2a1f'; ctx.fillRect(0, 0, W, H * .55);
    // 窗与灯笼
    ctx.fillStyle = 'rgba(244,201,93,.08)'; ctx.fillRect(40, 40, 130, 100);
    ctx.strokeStyle = 'rgba(244,201,93,.25)'; ctx.strokeRect(40, 40, 130, 100);
    ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('玉国算盘行会 · 第 ' + S.day + ' 章', 50, 60);
    // 紫檀算盘
    var bx = 210, by = 250, bw = 480, bh = 118;
    ctx.fillStyle = '#3b241a'; ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = '#8a5a3c'; ctx.lineWidth = 5; ctx.strokeRect(bx, by, bw, bh);
    ctx.fillStyle = '#25150f'; ctx.fillRect(bx + 10, by + 36, bw - 20, 8);
    var cols = 13;
    for (var i = 0; i < cols; i++) {
      var x = bx + 26 + i * 35;
      ctx.strokeStyle = '#c8a36a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x, by + 8); ctx.lineTo(x, by + bh - 8); ctx.stroke();
      var top = (i + Math.floor(S.abacus)) % 3 === 0;
      ctx.fillStyle = '#d9a441';
      ctx.beginPath(); ctx.ellipse(x, top ? by + 24 : by + 14, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
      for (var b = 0; b < 4; b++) {
        var byy = by + 56 + b * 14 + ((i + Math.floor(S.abacus) + b) % 4 === 0 ? -3 : 0);
        ctx.fillStyle = '#c98b32';
        ctx.beginPath(); ctx.ellipse(x, byy, 9, 5.5, 0, 0, Math.PI * 2); ctx.fill();
      }
    }
    // 账册
    ctx.fillStyle = '#e8dcc0'; ctx.fillRect(720, 130, 140, 175);
    ctx.strokeStyle = '#8a5a3c'; ctx.lineWidth = 3; ctx.strokeRect(720, 130, 140, 175);
    ctx.fillStyle = '#5b4632'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('账 簿', 790, 158);
    ctx.textAlign = 'left'; ctx.font = '11px sans-serif';
    ctx.fillText('营收 ¥' + S.revenue, 734, 190);
    ctx.fillText('目标 ¥' + quota(), 734, 212);
    ctx.fillText('结清 ' + S.correct + ' 笔', 734, 234);
    ctx.fillText('错账 ' + S.wrong + ' 笔', 734, 256);
    // 铜钱粒子
    for (var c = 0; c < S.coins.length; c++) {
      var co = S.coins[c]; ctx.globalAlpha = clamp(co.life, 0, 1);
      ctx.fillStyle = '#f4c95d'; ctx.beginPath(); ctx.arc(co.x, co.y, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#3b241a'; ctx.fillRect(co.x - 2, co.y - 2, 4, 4);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(S.phase === 'open' ? '拨珠核账 · 越快越准，佣金越高' : '备账 / 章结核算', W / 2, H - 16);
  }
  function frame(now) {
    var dt = Math.min(.06, (now - last) / 1000); last = now;
    update(dt); draw(); raf = requestAnimationFrame(frame);
  }

  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || t.tagName !== 'BUTTON') return;
    var act = t.getAttribute('data-act');
    if (act === 'opt') pickOpt(Number(t.getAttribute('data-i')));
    else if (act === 'sel') selectJob(Number(t.getAttribute('data-id')));
    else if (act === 'open') { if (S.phase === 'shop') openChapter(); else nextChapter(); }
    else if (act === 'up') buyUpgrade(t.getAttribute('data-k'));
    else if (act === 'tool') useTool(t.getAttribute('data-k'));
    else if (act === 'buytool') buyTool(t.getAttribute('data-k'));
    else return;
    renderUI();
  });
  document.querySelectorAll('.tab').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      ['up', 'tool', 'biz', 'achv'].forEach(function (k) {
        $('panel' + k.charAt(0).toUpperCase() + k.slice(1)).classList.toggle('hidden', k !== b.getAttribute('data-tab'));
      });
    });
  });
  $('ovAgain').addEventListener('click', function () { YG.click(); nextChapter(); });
  $('newBtn').addEventListener('click', function () { YG.click(); startNew(); });
  $('speedBtn').addEventListener('click', function () {
    S.speed = S.speed === 1 ? 2 : 1; this.textContent = '⏩ ' + S.speed + '× 速度'; sfx('click');
  });
  $('soundBtn').addEventListener('click', function () {
    var on = YG.toggleSound(); this.textContent = on ? '🔊 音效开' : '🔇 音效关';
  });
  window.addEventListener('keydown', function (e) {
    if (S.phase === 'idle' && e.key === 'Enter') { startNew(); return; }
    if (S.phase === 'open') {
      if (e.key >= '1' && e.key <= '6') { pickOpt(Number(e.key) - 1); return; }
      var tm = { q: 'rod', w: 'light', e: 'stamp', r: 'proxy' };
      if (tm[e.key.toLowerCase()]) { useTool(tm[e.key.toLowerCase()]); return; }
    }
  });

  rollChapter();
  renderUI();
  draw();
  raf = requestAnimationFrame(frame);
})();
