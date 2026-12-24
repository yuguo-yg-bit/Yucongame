/* 力士锦标赛 · 拔河王朝：力士养成 / 号子节拍 / 战术技能 / 装备营地 / 12 周联赛 */
(function () {
  'use strict';
  var ID = 'tug-of-war';
  var $ = function (id) { return document.getElementById(id); };
  var WEEKS = 12;

  var OPP = [
    { n: '村口壮丁队', str: 22, rhy: 0.4, bursts: 0, prize: 90 },
    { n: '渡口脚行', str: 27, rhy: 0.45, bursts: 1, prize: 120 },
    { n: '盐帮力士', str: 33, rhy: 0.55, bursts: 1, prize: 150 },
    { n: '脚行联队', str: 38, rhy: 0.6, bursts: 1, prize: 190 },
    { n: '威远镖局', str: 44, rhy: 0.68, bursts: 1, prize: 230 },
    { n: '黄河船帮', str: 49, rhy: 0.72, bursts: 2, prize: 280 },
    { n: '水师营', str: 55, rhy: 0.78, bursts: 2, prize: 330 },
    { n: '铁匠联队', str: 60, rhy: 0.8, bursts: 2, prize: 390 },
    { n: '边军力士队', str: 66, rhy: 0.85, bursts: 2, prize: 460 },
    { n: '漕运总督队', str: 72, rhy: 0.88, bursts: 2, prize: 540 },
    { n: '皇城禁军', str: 79, rhy: 0.92, bursts: 3, prize: 650 },
    { n: '金绳队', str: 88, rhy: 0.96, bursts: 3, prize: 900 }
  ];
  var SURNAME = ['赵', '钱', '孙', '李', '周', '吴', '郑', '王', '冯', '陈', '褚', '卫', '蒋', '沈', '韩', '杨'];
  var GIVEN = ['铁牛', '大石', '黑塔', '水生', '老栓', '虎子', '满仓', '石头', '二楞', '大壮', '阿福', '铁柱', '山根', '牛娃'];
  var ROLES = [
    { k: 'lead', n: '先锋', mul: { str: 1.1, end: 1.0 }, desc: '开局第一拉更猛' },
    { k: 'mid', n: '中坚', mul: { str: 1.0, end: 1.15 }, desc: '耐力消耗更省' },
    { k: 'anchor', n: '锚尾', mul: { str: 1.22, end: 1.1 }, desc: '稳住阵脚、抗下滑' }
  ];
  var ROPES = [
    { n: '麻绳', str: 1.0, gas: 1.0, cost: 0 },
    { n: '麻筋绳', str: 1.08, gas: 0.95, cost: 90 },
    { n: '牛筋绳', str: 1.17, gas: 0.9, cost: 200 },
    { n: '龙筋绳', str: 1.28, gas: 0.84, cost: 360 }
  ];
  var GEAR = [
    { k: 'spike', n: '钉鞋', icon: '👟', desc: '全队节奏 +4（完美区更宽）', cost: 110 },
    { k: 'wrist', n: '护腕', icon: '🧤', desc: '全队力量 +5', cost: 130 },
    { k: 'drum', n: '号子鼓', icon: '🥁', desc: '号子师傅配合更稳，完美区 +0.02', cost: 150 },
    { k: 'kit', n: '理疗箱', icon: '🧰', desc: '局间恢复体力 +6，全队耐力 +4', cost: 140 }
  ];
  var FAC = [
    { k: 'sandbag', n: '沙袋场', desc: '训练力量时每点训练点 +3 力量（基础 +1）', max: 3, cost: [70, 140, 250] },
    { k: 'track', n: '河滩跑道', desc: '每级全队体力上限 +8', max: 3, cost: [80, 160, 280] },
    { k: 'master', n: '号子师傅', desc: '每级完美区宽度 +0.015', max: 2, cost: [110, 230] },
    { k: 'physio', n: '随队理疗师', desc: '每级局间体力恢复 +4', max: 2, cost: [120, 240] },
    { k: 'kitchen', n: '队里伙房', desc: '每级每周士气 +4，训练点获取 +1', max: 2, cost: [100, 210] },
    { k: 'sponsor', n: '赞助招牌', desc: '每级胜场奖金 +15%', max: 3, cost: [90, 190, 340] }
  ];
  var ACHV = [
    { k: 'firstwin', n: '初战告捷', d: '赢下第一场比赛' },
    { k: 'perfect10', n: '十拉完美', d: '单场打出 10 次完美拉力' },
    { k: 'sweep', n: '零封对手', d: '2:0 且未换人拿下比赛' },
    { k: 'comer', n: '绝地翻盘', d: '先丢一局后连扳两局' },
    { k: 'week6', n: '渡口名队', d: '打完第 6 周' },
    { k: 'maxrope', n: '龙筋在手', d: '换上龙筋绳' },
    { k: 'rich', n: '赏金满仓', d: '单场奖金 ≥ ¥420' },
    { k: 'fame', n: '万人喝彩', d: '士气达到 90' },
    { k: 'maxstat', n: '力士之王', d: '任一力士力量达到 60' },
    { k: 'boss', n: '金绳杯冠军', d: '赢下第 12 周金绳队' }
  ];

  function load(k, def) { try { var v = localStorage.getItem('yuconfin_tug_' + k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function save(k, v) { try { localStorage.setItem('yuconfin_tug_' + k, JSON.stringify(v)); } catch (e) {} }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function upCost(u, lv) { return u.cost[lv] || 9999; }

  function makeAthlete(power) {
    var p = power == null ? 1 : power;
    return {
      id: Math.random().toString(36).slice(2, 8),
      name: pick(SURNAME) + pick(GIVEN),
      str: Math.round((14 + ri(0, 6)) * p), end: Math.round((45 + ri(0, 22)) * p), rhy: Math.round((35 + ri(0, 25)) * p),
      stamina: 100, wage: 10 + Math.round(p * 4), role: 'mid'
    };
  }

  var S = {
    phase: 'pre', week: 1, cash: 120, morale: 60, score: 0, rush: 0, gas: 100,
    team: [], lineup: [], bench: [], cands: [], tp: 0,
    rope: 0, gear: {}, fac: {}, achv: {}, bet: false,
    round: 1, wins: 0, losses: 0, swapsLeft: 1, matchLog: [],
    pos: 0, cursor: 0, cursorDir: 1, roundT: 0, running: false,
    combo: 0, bestCombo: 0, perfects: 0, pulls: 0, lastPull: -9,
    cd: { drum: 0, hold: 0 }, buff: { drum: 0, hold: 0 },
    oppBursts: [], oppBurstT: 0, oppBurstLeft: 0, roundOver: 0,
    toastT: 0, uiT: 0, log: [], splash: [], crowdT: 0, roundStart: 0
  };
  S.gear = load('gear', {});
  S.fac = load('fac', {});
  S.achv = load('achv', {});
  var bestWeek = load('week', 1);
  var opp = OPP[0];

  var cv = $('cv'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var raf = 0, last = performance.now();

  function say(html) {
    S.log.unshift(html); if (S.log.length > 30) S.log.pop();
    $('log').innerHTML = S.log.map(function (x) { return '<div>' + x + '</div>'; }).join('');
  }
  function toast(t) { var el = $('toast'); if (!el) return; el.textContent = t; el.classList.add('show'); S.toastT = 1.7; }
  function popCombo() {
    var c = $('comboPop'); if (!c) return;
    c.textContent = '完美 ×' + S.combo + ' 连击';
    c.classList.add('show'); setTimeout(function () { c.classList.remove('show'); }, 800);
  }
  function sfx(kind) {
    if (!window.YG || YG.sound === false) return;
    if (kind === 'drum') { YG.tone(120, .09, 'sine', .1); setTimeout(function () { YG.tone(90, .12, 'triangle', .07); }, 40); }
    else if (kind === 'perfect') { YG.tone(660, .07, 'square', .05); setTimeout(function () { YG.tone(880, .11, 'square', .05); }, 50); }
    else if (kind === 'cheer') { YG.tone(523, .12, 'sine', .06); setTimeout(function () { YG.tone(659, .12, 'sine', .06); }, 100); setTimeout(function () { YG.tone(784, .2, 'sine', .06); }, 200); }
    else if (kind === 'bad') YG.bad();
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
      addScore(120); sfx('cheer');
    }
  }

  function teamRopeTier() { return S.rope || 0; }
  function teamPower() {
    var p = 0;
    for (var i = 0; i < S.lineup.length; i++) {
      var a = S.lineup[i]; if (!a) continue;
      var role = ROLES[i];
      var tired = a.stamina < 25 ? 0.6 : 1;
      p += a.str * role.mul.str * tired * (1 + (S.gear.wrist ? 5 / a.str : 0));
    }
    return p * ROPES[teamRopeTier()].str;
  }
  function teamRhythm() {
    var s = 0, n = 0;
    for (var i = 0; i < S.lineup.length; i++) if (S.lineup[i]) { s += S.lineup[i].rhy; n++; }
    return s / Math.max(1, n) + (S.gear.spike ? 4 : 0);
  }
  function maxGas() { return 100 + (S.fac.track || 0) * 8; }
  function zoneWidth() {
    return clamp(0.15 + teamRhythm() * 0.004 + (S.fac.master || 0) * 0.015 + (S.gear.drum ? 0.02 : 0), 0.12, 0.44);
  }
  function wageBill() { var w = 0; for (var i = 0; i < S.team.length; i++) w += S.team[i].wage; return w; }
  function restGain() { return 18 + (S.fac.physio || 0) * 4 + (S.gear.kit ? 6 : 0); }
  function prizeMul() { return 1 + (S.fac.sponsor || 0) * .15; }

  function newTeam() {
    S.team = [makeAthlete(1), makeAthlete(1), makeAthlete(1), makeAthlete(1)];
    S.lineup = [S.team[0], S.team[1], S.team[2]];
    S.bench = [S.team[3]];
    S.team[0].role = 'lead'; S.team[1].role = 'mid'; S.team[2].role = 'anchor'; S.team[3].role = 'mid';
    S.cands = [makeAthlete(1.15), makeAthlete(1.2), makeAthlete(1.25)];
    S.rope = 0; S.gear = {}; S.fac = {}; S.tp = 3; S.cash = 120; S.morale = 60;
    S.week = 1; S.score = 0; S.rush = 0; S.bet = false; S.log = [];
    S.fac = {}; beginWeek();
  }
  function levelCands() {
    var p = 1 + S.week * 0.06;
    S.cands = [makeAthlete(p), makeAthlete(p * 1.05), makeAthlete(p * 1.1)];
  }
  function setOpp() {
    opp = OPP[Math.min(OPP.length - 1, S.week - 1)];
  }
  function beginWeek() {
    setOpp();
    S.phase = 'pre'; S.bet = false;
    levelCands();
    for (var i = 0; i < S.team.length; i++) S.team[i].stamina = Math.min(100, S.team[i].stamina + 45);
    S.morale = clamp(S.morale + (S.fac.kitchen || 0) * 4, 0, 100);
    S.gas = maxGas();
    $('overlay').classList.add('hidden');
    say('<b>第 ' + S.week + ' 周</b> 对手：' + opp.n + '（力量 ' + opp.str + ' · 节奏 ' + Math.round(opp.rhy * 100) + '）');
    renderUI();
  }

  function startMatch() {
    if (S.phase !== 'pre') return;
    var fee = 30;
    if (S.cash < fee) { toast('铜钱不足，交不起报名费 ¥30'); sfx('bad'); return; }
    S.cash -= fee;
    S.phase = 'match'; S.round = 1; S.wins = 0; S.losses = 0; S.perfects = 0; S.pulls = 0; S.bestCombo = 0;
    S.matchLog = []; S.swapsUsed = 0;
    for (var i = 0; i < S.team.length; i++) S.team[i].stamina = Math.min(100, S.team[i].stamina + 25);
    S.gas = maxGas();
    startRound();
  }
  function startRound() {
    S.pos = 0; S.combo = 0; S.roundOver = 0; S.swapsLeft = 1;
    S.cursor = 0; S.cursorDir = 1; S.roundT = 0;
    S.cd.drum = 0; S.cd.hold = 0; S.buff.drum = 0; S.buff.hold = 0;
    S.oppBurstT = ri(5, 8) * 0.8; S.oppBurstLeft = 0;
    S.oppBursts = [];
    for (var b = 0; b < opp.bursts; b++) S.oppBursts.push(6 + b * 4.5 + ri(0, 2));
    S.running = true; S.roundStart = performance.now();
    YG.click(); say('第 ' + S.round + ' 局开始 · 对手：' + opp.n);
    renderUI();
  }

  function doPull() {
    if (S.phase !== 'match' || !S.running) return;
    var now = performance.now() / 1000;
    var z = zoneWidth(), off = Math.abs(S.cursor - 0.5);
    var perfect = off <= z / 2;
    var spam = now - S.lastPull < 0.24;
    S.lastPull = now;
    if (S.gas < 6) { toast('全队喘不上气了，先沉腰稳守'); sfx('bad'); return; }
    S.pulls++;
    var power = teamPower();
    var drumMul = S.buff.drum > 0 ? 1.5 : 1;
    var base = perfect ? 0.92 : (spam ? 0.22 : 0.46);
    var mul = base * drumMul;
    if (perfect) {
      S.perfects++;
      S.combo++;
      if (S.combo > S.bestCombo) S.bestCombo = S.combo;
      mul *= 1 + Math.min(0.5, S.combo * 0.04);
      if (S.combo % 5 === 0) popCombo();
      sfx('perfect');
      S.splash.push({ x: 380 + Math.random() * 90, y: 210, vx: (Math.random() - .5) * 80, vy: -60 - Math.random() * 60, life: .6 });
    } else {
      S.combo = 0; sfx('drum');
    }
    S.pos = clamp(S.pos + power * mul * 0.38, -100, 100);
    var cost = (7 + (perfect ? 2 : 1) + (spam ? 3 : 0) + (S.buff.drum > 0 ? 1.5 : 0)) * ROPES[teamRopeTier()].gas;
    var per = cost / Math.max(1, S.lineup.length);
    for (var i = 0; i < S.lineup.length; i++) if (S.lineup[i]) S.lineup[i].stamina = clamp(S.lineup[i].stamina - per * (1.15 - ROLES[i].mul.end * 0.15), 0, 100);
    if (perfect && S.perfects === 10 && S.week >= 1) grantAchv('perfect10');
    checkRoundEnd();
  }
  function useDrum() {
    if (S.phase !== 'match' || !S.running || S.cd.drum > 0) return;
    if (S.gas < 12) { toast('体力不足，鼓号齐鸣需要 12 体力'); return; }
    S.buff.drum = 4; S.cd.drum = 13; S.gas = Math.max(0, S.gas - 8);
    toast('🥁 鼓号齐鸣！4 秒内拉力 ×1.5'); say('🥁 鼓号齐鸣，全队发力'); sfx('drum'); renderUI();
  }
  function useHold() {
    if (S.phase !== 'match' || !S.running || S.cd.hold > 0) return;
    S.buff.hold = 5; S.cd.hold = 15;
    toast('🧎 沉腰稳守！对手压力减半并回气'); say('🧎 沉腰稳守，稳住阵脚'); sfx('drum'); renderUI();
  }
  function useSwap() {
    if (S.phase !== 'match' || !S.running || S.swapsLeft < 1) return;
    if (!S.bench.length) { toast('替补席已空'); return; }
    var lowI = -1, lowS = 101;
    for (var i = 0; i < S.lineup.length; i++) if (S.lineup[i] && S.lineup[i].stamina < lowS) { lowS = S.lineup[i].stamina; lowI = i; }
    if (lowI < 0 || lowS > 70) { toast('场上力士还能撑，先别换'); return; }
    var out = S.lineup[lowI], inn = S.bench.shift();
    inn.role = out.role; out.role = 'bench';
    S.lineup[lowI] = inn; S.bench.push(out);
    S.swapsLeft = 0; S.swapsUsed = (S.swapsUsed || 0) + 1;
    toast('🔄 换人！' + inn.name + ' 顶上'); say('🔄 ' + out.name + ' 下场休息，' + inn.name + ' 上场'); sfx('cheer'); renderUI();
  }
  function checkRoundEnd() {
    if (S.roundOver) return;
    if (S.pos >= 100) roundDone(true);
    else if (S.pos <= -100) roundDone(false);
  }
  function roundDone(win) {
    S.roundOver = 1; S.running = false;
    if (win) S.wins++; else S.losses++;
    S.pos = win ? 100 : -100;
    say((win ? '🏆 <b>第 ' + S.round + ' 局拿下</b>' : '💧 第 ' + S.round + ' 局失手') + '（' + S.wins + ':' + S.losses + '）');
    for (var i = 0; i < S.lineup.length; i++) if (S.lineup[i]) S.lineup[i].stamina = clamp(S.lineup[i].stamina + restGain(), 0, 100);
    // 休息时士气/体力
    if (win) sfx('cheer'); else sfx('bad');
    renderUI();
    setTimeout(function () {
      if (S.phase !== 'match') return;
      if (S.wins >= 2 || S.losses >= 2) endMatch(S.wins > S.losses);
      else { S.round++; startRound(); }
    }, 1300);
  }
  function endMatch(win) {
    var prize = Math.round(opp.prize * prizeMul() * (win ? (S.bet ? 2 : 1) : (S.bet ? 0.35 : 0)));
    var ticket = Math.round(S.morale * 0.4 * (win ? 1 : 0.4));
    var tp = (win ? 3 : 1) + (S.fac.kitchen || 0);
    S.cash += prize + ticket; S.tp += tp;
    S.morale = clamp(S.morale + (win ? 8 : -10), 0, 100);
    var stars = win ? ((S.wins === 2 && S.losses === 0 && (S.perfects >= 8 || S.swapsUsed === 0)) ? 3 : 2) : 1;
    if (win) S.rush++; else S.rush = 0;
    var streak = S.rush === 3 ? 60 : S.rush === 5 ? 150 : S.rush === 8 ? 320 : 0;
    if (streak) { S.cash += streak; addScore(streak); }
    addScore(prize + (win ? 40 : 8));
    S.phase = 'post';
    var perfRate = S.pulls ? Math.round(S.perfects / S.pulls * 100) : 0;
    $('ovTitle').textContent = win ? (stars === 3 ? '⭐⭐⭐ 完胜！' : '⭐⭐ 赢下比赛') : '⭐ 惜败';
    $('ovText').textContent = (win ? '你带队击败了「' + opp.n + '」' : '「' + opp.n + '」更胜一筹') +
      '，比分 ' + S.wins + ':' + S.losses + '。奖金 ¥' + prize + (S.bet ? '（押注' + (win ? '翻倍' : '折半') + '）' : '') +
      '，门票 ¥' + ticket + '，训练点 +' + tp + '，士气 ' + Math.round(S.morale) +
      '。完美拉力 ' + S.perfects + '/' + S.pulls + '（' + perfRate + '%），最高连击 ' + S.bestCombo + '。' +
      (win && S.losses === 1 ? ' 先丢一局仍连扳两局，绝地翻盘！' : '');
    $('ovStat').textContent = '总分 ' + S.score + ' · 现金 ¥' + Math.round(S.cash) + ' · 训练点 ' + S.tp +
      ' · 最高周次 ' + (bestWeek - 1) + ' · 历史最佳 ' + (YG.best(ID) || 0);
    $('ovAgain').textContent = S.week >= WEEKS ? '查看赛季终局' : '进入第 ' + (S.week + 1) + ' 周备战';
    $('overlay').classList.remove('hidden');
    if (win) grantAchv('firstwin');
    if (win && S.wins === 2 && S.losses === 0 && S.swapsUsed === 0) grantAchv('sweep');
    if (win && S.losses === 1) grantAchv('comer');
    if (prize >= 420) grantAchv('rich');
    if (S.morale >= 90) grantAchv('fame');
    if (S.week >= 6) grantAchv('week6');
    if (win && S.week >= WEEKS) grantAchv('boss');
    if (S.week >= bestWeek) { bestWeek = S.week + 1; save('week', bestWeek); }
    // 力士疲劳与士气
    if (!win) for (var i = 0; i < S.team.length; i++) S.team[i].stamina = Math.max(20, S.team[i].stamina - 15);
    if (S.cash < 0 || S.morale < 15) setTimeout(disband, 300);
    renderUI();
  }
  function disband() {
    S.phase = 'out';
    $('ovTitle').textContent = '队伍解散';
    $('ovText').textContent = (S.cash < 0 ? '连报名费和工钱都付不出' : '连败让士气跌到谷底，力士们各自散去') +
      '。赛季止步第 ' + S.week + ' 周，累计总分 ' + S.score + '，最高连击 ' + S.bestCombo + '。';
    $('ovStat').textContent = '最高周次 ' + (bestWeek - 1) + ' · 历史最佳 ' + (YG.best(ID) || 0);
    $('ovAgain').textContent = '重开新队';
    $('overlay').classList.remove('hidden'); renderUI();
  }
  function nextWeek() {
    if (S.phase === 'post') {
      if (S.week >= WEEKS) {
        S.phase = 'win';
        $('ovTitle').textContent = '👑 黄河绳王';
        $('ovText').textContent = '金绳杯落进你的怀里，渡口的孩子都念着你队员的名字。赛季总分 ' + S.score +
          '，训练点 ' + S.tp + '，现金 ¥' + Math.round(S.cash) + '。';
        $('ovStat').textContent = '成就 ' + Object.keys(S.achv).filter(function (k) { return S.achv[k]; }).length + '/' + ACHV.length + ' · 历史最佳 ' + (YG.best(ID) || 0);
        $('ovAgain').textContent = '重开新队'; sfx('cheer'); return;
      }
      S.week++;
      var wages = wageBill();
      if (wages > 0) { S.cash -= wages; say('💼 支付全队周薪 ¥' + wages); }
      beginWeek(); return;
    }
    if (S.phase === 'win' || S.phase === 'out') { newTeam(); return; }
    beginWeek();
  }

  function train(idx, stat) {
    if (S.phase !== 'pre') return;
    if (S.tp < 1) { toast('训练点不足，赢比赛可获得'); return; }
    var a = S.team[idx]; if (!a) return;
    var gain = 1;
    if (stat === 'str' && (S.fac.sandbag || 0) > 0) gain = 1 + (S.fac.sandbag || 0) * 2;
    if (a[stat] >= 60) { toast('该属性已到上限 60'); return; }
    S.tp--; a[stat] = Math.min(60, a[stat] + gain);
    if (a.str >= 60) grantAchv('maxstat');
    toast('💪 ' + a.name + ' ' + (stat === 'str' ? '力量' : stat === 'end' ? '耐力' : '节奏') + ' +' + gain);
    sfx('perfect'); renderUI();
  }
  function buyRope() {
    if (S.phase !== 'pre') return;
    var tier = teamRopeTier(); if (tier >= ROPES.length - 1) return;
    var cost = ROPES[tier + 1].cost;
    if (S.cash < cost) { toast('铜钱不足，还差 ¥' + Math.ceil(cost - S.cash)); sfx('bad'); return; }
    S.cash -= cost; S.rope = tier + 1;
    say('🪢 换上 <b>' + ROPES[S.rope].n + '</b> −¥' + cost); toast('🪢 ' + ROPES[S.rope].n); sfx('cheer');
    if (S.rope >= 3) grantAchv('maxrope');
    renderUI();
  }
  function buyGear(k) {
    if (S.phase !== 'pre' || S.gear[k]) return;
    for (var i = 0; i < GEAR.length; i++) if (GEAR[i].k === k) {
      if (S.cash < GEAR[i].cost) { toast('铜钱不足'); return; }
      S.cash -= GEAR[i].cost; S.gear[k] = true; save('gear', S.gear);
      say('🛒 购置 <b>' + GEAR[i].n + '</b> −¥' + GEAR[i].cost); toast('🛒 ' + GEAR[i].n); sfx('perfect'); renderUI(); return;
    }
  }
  function buyFac(k) {
    if (S.phase !== 'pre') return;
    for (var i = 0; i < FAC.length; i++) if (FAC[i].k === k) {
      var lv = S.fac[k] || 0; if (lv >= FAC[i].max) return;
      var cost = upCost(FAC[i], lv);
      if (S.cash < cost) { toast('铜钱不足'); sfx('bad'); return; }
      S.cash -= cost; S.fac[k] = lv + 1; save('fac', S.fac);
      say('🏕 营地升级 <b>' + FAC[i].n + '</b> Lv.' + (lv + 1) + ' −¥' + cost);
      toast('🏕 ' + FAC[i].n + ' Lv.' + (lv + 1)); sfx('perfect'); renderUI(); return;
    }
  }
  function sign(idx) {
    if (S.phase !== 'pre') return;
    var c = S.cands[idx]; if (!c) return;
    var fee = 25 + c.wage;
    if (S.team.length >= 6) { toast('队伍最多 6 人'); return; }
    if (S.cash < fee) { toast('铜钱不足，签约费 ¥' + fee); return; }
    S.cash -= fee; S.cands.splice(idx, 1);
    c.stamina = 100; c.role = 'bench';
    S.team.push(c); S.bench.push(c);
    say('🤝 签下力士 <b>' + c.name + '</b> 力量 ' + c.str + ' · 周薪 ¥' + c.wage);
    toast('🤝 新力士 ' + c.name + ' 入队'); sfx('cheer'); renderUI();
  }
  function setLineup(idx, roleIdx) {
    if (S.phase !== 'pre') return;
    var a = S.team[idx]; if (!a) return;
    var cur = S.lineup.indexOf(a);
    if (cur >= 0) { if (cur === roleIdx) return; var other = S.lineup[roleIdx]; S.lineup[roleIdx] = a; S.lineup[cur] = other; }
    else {
      var out = S.lineup[roleIdx];
      S.lineup[roleIdx] = a;
      S.bench.splice(S.bench.indexOf(a), 1);
      if (out) S.bench.push(out);
    }
    for (var i = 0; i < S.lineup.length; i++) if (S.lineup[i]) S.lineup[i].role = ROLES[i].k;
    sfx('click'); renderUI();
  }
  function toggleBet() { if (S.phase === 'pre') { S.bet = !S.bet; sfx('click'); renderUI(); } }

  function renderUI() {
    $('cash').textContent = '¥' + Math.round(S.cash);
    $('rep').textContent = Math.round(S.morale);
    $('extra').textContent = S.week + '/' + WEEKS;
    $('best').textContent = YG.best(ID) || '--';
    var ph = S.phase === 'pre' ? '赛前备战' : S.phase === 'match' ? '第 ' + S.round + ' 局 · ' + S.wins + ':' + S.losses :
      S.phase === 'post' ? '赛后结算' : S.phase === 'out' ? '解散' : '通关';
    $('hudline').textContent = '第 ' + S.week + '/' + WEEKS + ' 周 · 对手 ' + opp.n + '（力' + opp.str + ' 节' + Math.round(opp.rhy * 100) + '）' +
      ' · ' + ph + ' · ¥' + Math.round(S.cash) + ' · 士气 ' + Math.round(S.morale) + ' · 训练点 ' + S.tp +
      (S.bet ? ' · 🎲 已押注' : '') + ' · 总分 ' + S.score;

    var lh = '';
    for (var i = 0; i < 3; i++) {
      var a = S.lineup[i], r = ROLES[i];
      lh += '<div class="fighter"><div class="top"><span>' + r.n + ' · ' + (a ? a.name : '空缺') + '</span>' +
        '<span style="color:var(--gold)">力 ' + (a ? a.str : 0) + ' · 耐 ' + (a ? a.end : 0) + ' · 节 ' + (a ? a.rhy : 0) + '</span></div>' +
        (a ? '<div class="bar"><i style="width:' + Math.round(a.stamina) + '%;background:' + (a.stamina < 25 ? '#f87171' : 'var(--lime)') + '"></i></div>' +
          '<div class="meta">体力 ' + Math.round(a.stamina) + '%' + (a.stamina < 25 ? ' · ⚠ 体力不足，拉力衰减' : '') + '</div>' : '') + '</div>';
    }
    if (S.phase === 'match') {
      lh += '<div class="bar" style="height:9px"><i style="width:' + clamp(S.pos + 50, 0, 100) + '%;background:linear-gradient(90deg,#7dd3fc,#a3e635,#f4c95d)"></i></div>' +
        '<div class="meta" style="font-size:11px;color:var(--muted);text-align:center">绳标 ' + Math.round(S.pos) + '（+100 胜 / −100 负）· 体力 ' + Math.round(S.gas) + '/' + maxGas() + ' · 连击 ' + S.combo + '</div>';
    }
    $('lineup').innerHTML = lh;
    $('lineHint').textContent = S.phase === 'pre' ? '点下方力士再点位置可换阵（3 人上场）' : '第 ' + S.round + ' 局 · ' + S.wins + ':' + S.losses;

    // 战术按钮状态
    var playing = S.phase === 'match' && S.running;
    $('actRope').disabled = !playing; $('actDrum').disabled = !playing || S.cd.drum > 0; $('actHold').disabled = !playing || S.cd.hold > 0;
    $('actSwap').disabled = !playing || S.swapsLeft < 1 || !S.bench.length;
    $('actDrum').textContent = S.cd.drum > 0 ? '🥁 ' + Math.ceil(S.cd.drum) + 's' : '🥁 鼓号齐鸣';
    $('actHold').textContent = S.cd.hold > 0 ? '🧎 ' + Math.ceil(S.cd.hold) + 's' : '🧎 沉腰稳守';
    $('actRope').className = S.buff.drum > 0 ? 'hot' : '';
    $('tacticHint').textContent = playing ? (S.buff.hold > 0 ? '沉腰稳守中 ' + S.buff.hold.toFixed(1) + 's' : (S.buff.drum > 0 ? '鼓号齐鸣中 ' + S.buff.drum.toFixed(1) + 's' : 'Q 鼓号 · W 沉腰 · E 换人')) : '开赛后可用战术';

    // 阵容/力士面板
    var th = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">训练点 ' + S.tp + ' · 换阵：点「上场」按钮把力士放入对应位置 · 周薪合计 ¥' + wageBill() + '</div>';
    for (var t = 0; t < S.team.length; t++) {
      var at = S.team[t], pos = S.lineup.indexOf(at);
      th += '<div class="fighter' + (pos >= 0 ? ' sel' : '') + '"><div class="top"><span>' + at.name + ' <small style="color:var(--muted)">' + (pos >= 0 ? ROLES[pos].n : '替补') + ' · 周薪¥' + at.wage + '</small></span>' +
        '<span style="color:var(--gold)">力' + at.str + ' 耐' + at.end + ' 节' + at.rhy + '</span></div>' +
        '<div class="meta">' + (S.phase === 'pre'
          ? '<button class="mini" data-act="train" data-i="' + t + '" data-s="str">力+</button> ' +
            '<button class="mini" data-act="train" data-i="' + t + '" data-s="end">耐+</button> ' +
            '<button class="mini" data-act="train" data-i="' + t + '" data-s="rhy">节+</button> ' +
            ' <span style="color:var(--muted)">上场：</span>' +
            '<button class="mini gold" data-act="line" data-i="' + t + '" data-pos="0">先锋</button>' +
            '<button class="mini gold" data-act="line" data-i="' + t + '" data-pos="1">中坚</button>' +
            '<button class="mini gold" data-act="line" data-i="' + t + '" data-pos="2">锚尾</button>'
          : '体力 ' + Math.round(at.stamina) + '%') + '</div></div>';
    }
    th += '<h3 style="margin-top:10px">📣 本周可签力士 <small>签约费 = 25 + 周薪</small></h3>';
    for (var c = 0; c < S.cands.length; c++) {
      var cd = S.cands[c];
      th += '<div class="fighter"><div class="top"><span>' + cd.name + '</span><span style="color:var(--gold)">力' + cd.str + ' 耐' + cd.end + ' 节' + cd.rhy + '</span></div>' +
        '<div class="meta">周薪 ¥' + cd.wage + ' · 签约费 ¥' + (25 + cd.wage) +
        ' <button class="mini gold" data-act="sign" data-i="' + c + '">签约</button></div></div>';
    }
    th += '<div class="row2" style="margin-top:10px">' +
      '<button class="gbtn primary" data-act="start">🔔 开赛（报名费 ¥30）</button>' +
      '<button class="gbtn' + (S.bet ? ' on' : '') + '" data-act="bet">🎲 押注' + (S.bet ? '：赢翻倍/输折半' : '：赢翻倍/输折半') + '</button></div>';
    $('panelTeam').innerHTML = th;

    var gh = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">绳索 ' + ROPES[teamRopeTier()].n + '（拉力 ×' + ROPES[teamRopeTier()].str.toFixed(2) + ' · 耗气 ×' + ROPES[teamRopeTier()].gas.toFixed(2) + '）</div>';
    gh += '<div class="item"><span><b style="color:var(--soft)">🪢 下一级绳索</b><br><span style="color:var(--muted);font-size:10px">' +
      (teamRopeTier() >= ROPES.length - 1 ? '已是龙筋绳' : ROPES[teamRopeTier() + 1].n + '：拉力 ×' + ROPES[teamRopeTier() + 1].str.toFixed(2) + '，耗气 ×' + ROPES[teamRopeTier() + 1].gas.toFixed(2)) +
      '</span></span>' + (teamRopeTier() >= ROPES.length - 1 ? '<b style="color:var(--lime)">满级</b>' :
        '<button class="mini gold" data-act="rope">¥' + ROPES[teamRopeTier() + 1].cost + '</button>') + '</div>';
    for (var g = 0; g < GEAR.length; g++) {
      var it = GEAR[g], has = !!S.gear[it.k];
      gh += '<div class="item"><span><b style="color:var(--soft)">' + it.icon + ' ' + it.n + '</b><br><span style="color:var(--muted);font-size:10px">' + it.desc + '</span></span>' +
        (has ? '<b style="color:var(--lime)">已购</b>' : '<button class="mini gold" data-act="gear" data-k="' + it.k + '">¥' + it.cost + '</button>') + '</div>';
    }
    $('panelGear').innerHTML = gh;

    var fh = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">营地设施提供长期加成 · 升级费用一次性</div>';
    for (var f = 0; f < FAC.length; f++) {
      var ff = FAC[f], lv = S.fac[ff.k] || 0, mx = lv >= ff.max;
      fh += '<div class="item"><span><b style="color:var(--soft)">' + ff.n + '</b> Lv.' + lv + '/' + ff.max +
        '<br><span style="color:var(--muted);font-size:10px">' + ff.desc + '</span></span>' +
        '<button class="mini' + (mx ? '' : ' gold') + '" data-act="fac" data-k="' + ff.k + '"' + (mx ? ' disabled' : '') + '>' +
        (mx ? '已满级' : '¥' + upCost(ff, lv)) + '</button></div>';
    }
    $('panelFac').innerHTML = fh;

    var ah = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">已解锁 ' +
      Object.keys(S.achv).filter(function (k) { return S.achv[k]; }).length + '/' + ACHV.length +
      ' · 最高周次 ' + (bestWeek - 1) + ' · 历史最佳 ' + (YG.best(ID) || 0) + '</div>';
    for (var a2 = 0; a2 < ACHV.length; a2++) ah += '<span class="badge' + (S.achv[ACHV[a2].k] ? ' got' : '') + '" title="' + ACHV[a2].d + '">' + (S.achv[ACHV[a2].k] ? '🏅 ' : '') + ACHV[a2].n + '</span>';
    $('panelAchv').innerHTML = ah;
  }

  function update(dt) {
    if (S.toastT > 0) { S.toastT -= dt; if (S.toastT <= 0) $('toast').classList.remove('show'); }
    for (var s = S.splash.length - 1; s >= 0; s--) {
      var sp = S.splash[s]; sp.x += sp.vx * dt; sp.y += sp.vy * dt; sp.vy += 200 * dt; sp.life -= dt;
      if (sp.life <= 0) S.splash.splice(s, 1);
    }
    if (S.phase !== 'match' || !S.running) return;
    S.roundT += dt;
    // 节拍光标
    S.cursor += S.cursorDir * dt / (0.95 + Math.min(.5, S.week * .04));
    if (S.cursor > 1) { S.cursor = 1; S.cursorDir = -1; }
    if (S.cursor < 0) { S.cursor = 0; S.cursorDir = 1; }
    // 冷却与增益
    for (var k in S.cd) if (S.cd[k] > 0) S.cd[k] = Math.max(0, S.cd[k] - dt);
    if (S.buff.drum > 0) S.buff.drum = Math.max(0, S.buff.drum - dt);
    if (S.buff.hold > 0) S.buff.hold = Math.max(0, S.buff.hold - dt);
    // 体力恢复（沉腰）
    if (S.buff.hold > 0) S.gas = Math.min(maxGas(), S.gas + 6 * dt);
    // 对方压力
    var pressure = opp.str * 0.34 * (S.week >= 11 ? 1.25 : 1);
    if (S.buff.hold > 0) pressure *= 0.45;
    // 对手猛拽
    if (S.oppBursts.length && S.roundT >= S.oppBursts[0]) {
      S.oppBursts.shift(); S.oppBurstLeft = 1.4;
      toast('⚠ 对手猛拽！快用「沉腰稳守」');
      sfx('drum');
    }
    if (S.oppBurstLeft > 0) { S.oppBurstLeft -= dt; pressure *= 2.2; }
    // 我方基线拉力
    var base = teamPower() * 0.16 * (S.buff.drum > 0 ? 1.35 : 1);
    // 体力低时整体衰减
    var gasMul = S.gas < 15 ? 0.55 : (S.gas < 35 ? 0.8 : 1);
    S.pos = clamp(S.pos + (base * gasMul - pressure) * dt, -100, 100);
    // 持续耗气（对手压力大时）
    S.gas = Math.max(0, S.gas - (1.6 + (S.buff.drum > 0 ? 2.4 : 0)) * dt);
    // 队员体力随 gas 同步缓慢恢复/衰减
    for (var i = 0; i < S.lineup.length; i++) if (S.lineup[i]) S.lineup[i].stamina = clamp(S.lineup[i].stamina + ((S.buff.hold > 0 ? 2.2 : -0.5) * dt), 0, 100);
    checkRoundEnd();
    S.uiT += dt;
    if (S.uiT > 0.12) { S.uiT = 0; renderUI(); }
  }

  function draw() {
    ctx.fillStyle = '#0b1512'; ctx.fillRect(0, 0, W, H);
    // 天空/河滩
    ctx.fillStyle = S.week >= 11 ? '#201426' : '#14261f'; ctx.fillRect(0, 0, W, 190);
    ctx.fillStyle = 'rgba(244,201,93,.07)'; ctx.beginPath(); ctx.arc(740, 70, 54, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2b2318'; ctx.fillRect(0, 300, W, 120);
    ctx.fillStyle = '#1f3a2e'; ctx.fillRect(0, 288, W, 16);
    // 观众旗帜
    var now = performance.now() / 1000;
    for (var i = 0; i < 16; i++) {
      var fx = 30 + i * 55, sw = Math.sin(now * 2 + i) * 5;
      ctx.fillStyle = ['#f4c95d', '#f87171', '#7dd3fc', '#a3e635'][i % 4];
      ctx.globalAlpha = .55; ctx.fillRect(fx + sw, 40 + (i % 3) * 12, 16, 30); ctx.globalAlpha = 1;
    }
    ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('黄河渡口 · 第 ' + S.week + ' 周 · ' + opp.n, 24, 28);
    // 中线
    var midX = W / 2;
    ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(midX - 2, 150, 4, 170);
    // 绳标位置 (pos -100..100) → x 260..640
    var markX = 450 + clamp(S.pos, -100, 100) * 1.9;
    // 绳子
    ctx.strokeStyle = '#c98b32'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(240, 246); ctx.quadraticCurveTo(midX, 238 + Math.sin(now * 4) * 2, 660, 246); ctx.stroke();
    // 红布标记
    ctx.fillStyle = '#f4c95d'; ctx.fillRect(markX - 6, 222, 12, 44);
    ctx.fillStyle = '#f87171'; ctx.beginPath(); ctx.moveTo(markX, 222); ctx.lineTo(markX - 18, 210); ctx.lineTo(markX, 198); ctx.fill();
    // 我方力士（左侧，沿绳子倾角后仰）
    var lean = clamp(-S.pos * 0.03, -7, 7);
    for (var a = 0; a < 3; a++) drawFighter(196 - a * 46, 250, lean, '#a3e635', a);
    // 对手力士（右侧）
    for (var o = 0; o < 3; o++) drawFighter(704 + o * 46, 250, -lean, '#f87171', o + 3);
    // 节拍条（只在比赛中）
    if (S.phase === 'match') {
      var bx = 110, by = 356, bw = 680, bh = 26, zw = zoneWidth();
      ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = 'rgba(163,230,53,.28)'; ctx.fillRect(bx + bw * 0.5 - bw * zw / 2, by, bw * zw, bh);
      ctx.strokeStyle = 'rgba(163,230,53,.7)'; ctx.strokeRect(bx + bw * 0.5 - bw * zw / 2, by, bw * zw, bh);
      var cx = bx + bw * S.cursor;
      ctx.fillStyle = S.buff.hold > 0 ? '#7dd3fc' : '#f4c95d'; ctx.fillRect(cx - 3, by - 6, 6, bh + 12);
      ctx.fillStyle = '#e9f7ef'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('号子节拍 · 绿色区按下出完美拉力 · 连击 ' + S.combo, W / 2, by - 10);
      // 体力条
      ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(bx, by + 38, 240, 10);
      ctx.fillStyle = S.gas < 30 ? '#f87171' : '#7dd3fc'; ctx.fillRect(bx, by + 38, 240 * clamp(S.gas / maxGas(), 0, 1), 10);
      ctx.fillStyle = '#8fae9e'; ctx.font = '11px sans-serif'; ctx.textAlign = 'left'; ctx.fillText('全队体力', bx, by + 62);
      ctx.textAlign = 'right'; ctx.fillText('绳标 ' + Math.round(S.pos), bx + bw, by + 62);
    }
    // 粒子
    for (var s = 0; s < S.splash.length; s++) {
      var sp = S.splash[s]; ctx.globalAlpha = clamp(sp.life, 0, 1);
      ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(sp.x, sp.y, 4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function drawFighter(x, y, lean, color, idx) {
    var ang = lean * Math.PI / 180 + Math.sin(performance.now() / 300 + idx) * 0.02;
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    ctx.fillStyle = '#3b2a1c'; ctx.fillRect(-16, 40, 12, 26); ctx.fillRect(4, 40, 12, 26);
    ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(0, 12, 22, 34, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f1c27d'; ctx.beginPath(); ctx.arc(0, -28, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2f1f12'; ctx.fillRect(-18, -44, 36, 10);
    ctx.strokeStyle = '#f1c27d'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-16, 4); ctx.lineTo(-40, 16); ctx.stroke();
    ctx.restore();
  }

  function frame(now) {
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    update(dt); draw(); raf = requestAnimationFrame(frame);
  }

  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || t.tagName !== 'BUTTON') return;
    var act = t.getAttribute('data-act');
    if (act === 'train') train(Number(t.getAttribute('data-i')), t.getAttribute('data-s'));
    else if (act === 'line') setLineup(Number(t.getAttribute('data-i')), Number(t.getAttribute('data-pos')));
    else if (act === 'sign') sign(Number(t.getAttribute('data-i')));
    else if (act === 'rope') buyRope();
    else if (act === 'gear') buyGear(t.getAttribute('data-k'));
    else if (act === 'fac') buyFac(t.getAttribute('data-k'));
    else if (act === 'bet') toggleBet();
    else if (act === 'start') startMatch();
    else return;
    renderUI();
  });
  document.querySelectorAll('.tab').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      ['team', 'gear', 'fac', 'achv'].forEach(function (k) {
        $('panel' + k.charAt(0).toUpperCase() + k.slice(1)).classList.toggle('hidden', k !== b.getAttribute('data-tab'));
      });
    });
  });
  $('actRope').addEventListener('click', doPull);
  $('actDrum').addEventListener('click', useDrum);
  $('actHold').addEventListener('click', useHold);
  $('actSwap').addEventListener('click', useSwap);
  $('startBtn').addEventListener('click', startMatch);
  $('ovAgain').addEventListener('click', function () { YG.click(); nextWeek(); });
  $('newBtn').addEventListener('click', function () { YG.click(); newTeam(); });
  $('soundBtn').addEventListener('click', function () {
    var on = YG.toggleSound(); this.textContent = on ? '🔊 音效开' : '🔇 音效关';
  });
  window.addEventListener('keydown', function (e) {
    if (S.phase === 'match') {
      if (e.code === 'Space') { e.preventDefault(); doPull(); }
      else if (e.key === 'q' || e.key === 'Q') useDrum();
      else if (e.key === 'w' || e.key === 'W') useHold();
      else if (e.key === 'e' || e.key === 'E') useSwap();
    } else if (S.phase === 'pre' && e.key === 'Enter') startMatch();
  });

  setOpp();
  for (var p = 0; p < 4; p++) S.team.push(makeAthlete(1));
  S.lineup = [S.team[0], S.team[1], S.team[2]]; S.bench = [S.team[3]];
  S.team[0].role = 'lead'; S.team[1].role = 'mid'; S.team[2].role = 'anchor';
  levelCands();
  S.gas = maxGas();
  renderUI(); draw();
  raf = requestAnimationFrame(frame);
})();
