/* 弹跳乐园大亨 3D · 蹦床王国 —— 12 个营业日的 3D 蹦床乐园经营模拟 */
(function () {
  'use strict';
  var ID = 'trampoline-park-3d';
  var $ = function (id) { return document.getElementById(id); };

  var FAC = [
    { k: 'tramp', n: '蹦床矩阵', icon: '🤸', unlock: 1, attr: 18, cap: 6, cycle: 11, cost: 0, up: [130, 280], x: -7, z: 0, color: '#f472b6', note: '基础弹跳区，客流主力，翻台快' },
    { k: 'snack', n: '小食亭', icon: '🍿', unlock: 1, attr: 14, cap: 4, cycle: 6, cost: 90, up: [110, 230], x: 7, z: 0, color: '#fbbf24', note: '卖小食冷饮，按小食价结算，热浪日翻倍' },
    { k: 'foam', n: '海绵池', icon: '🧽', unlock: 4, attr: 24, cap: 5, cycle: 9, cost: 150, up: [150, 310], x: -10, z: -8, color: '#38bdf8', note: '高吸引力新项目，翻台较快' },
    { k: 'wall', n: '攀岩墙', icon: '🧗', unlock: 4, attr: 26, cap: 4, cycle: 13, cost: 180, up: [170, 350], x: 10, z: -8, color: '#a3e635', note: '翻台慢但吸引高，适合搭配教练' },
    { k: 'zipline', n: '空中飞索', icon: '🪂', unlock: 7, attr: 32, cap: 3, cycle: 10, cost: 240, up: [220, 430], x: -3, z: -11, color: '#c084fc', note: '明星项目，容量小、排队压力大' },
    { k: 'party', n: '派对屋', icon: '🎉', unlock: 7, attr: 36, cap: 8, cycle: 18, cost: 320, up: [280, 560], x: 4, z: -11, color: '#fb7185', note: '每人另收派对费（¥12 + Lv×5）' }
  ];
  var STAFF = [
    { k: 'guard', n: '安全员', icon: '🦺', wage: 32, desc: '降低设施磨损与故障，故障后自动抢修（较慢）' },
    { k: 'cleaner', n: '清洁工', icon: '🧹', wage: 28, desc: '持续清扫垃圾，保持环境整洁与口碑' },
    { k: 'coach', n: '教练', icon: '📣', wage: 36, desc: '提升设施吸引力与翻台速度' }
  ];
  var RND = [
    { k: 'night', n: '夜场灯光', icon: '🌙', rp: 2, desc: '营业时间 +12 秒，夜场更出片' },
    { k: 'online', n: '线上预约', icon: '📱', rp: 2, desc: '客流 +10%，前台售票提速 15%，排队耐心 +4s' },
    { k: 'member', n: '会员卡', icon: '💳', rp: 3, desc: '每位离园客人 +¥2 会费，满意度提升' },
    { k: 'airbag', n: '安全气囊', icon: '🛡️', rp: 2, desc: '设施磨损 −30%，故障概率 −40%' },
    { k: 'parade', n: '主题巡游', icon: '🎭', rp: 4, desc: '全园吸引力 +15%，周末/活动日客流再 +10%' },
    { k: 'chain', n: '连锁宣传', icon: '📢', rp: 5, desc: '全园吸引力 +20%' }
  ];
  var ACHV = [
    { k: 'first', n: '第一桶金', d: '单日营收突破 ¥600' },
    { k: 'faultfree', n: '零故障之日', d: '单日零设施故障且接待 15 人以上' },
    { k: 'full3', n: '满分乐园', d: '单日拿到 3 星评价' },
    { k: 'crowd', n: '人山人海', d: '单日接待 60 位客人' },
    { k: 'rich', n: '日进斗金', d: '单日营收突破 ¥1800' },
    { k: 'rep90', n: '有口皆碑', d: '口碑达到 90' },
    { k: 'builder', n: '设施大亨', d: '把任意设施升到满级 Lv.3' },
    { k: 'scholar', n: '研发达人', d: '完成 3 项研发' },
    { k: 'day6', n: '城郊名园', d: '撑过第 6 个营业日' },
    { k: 'legend', n: '家庭日传奇', d: '完成第 12 天城市家庭日' }
  ];
  var DAYS = 12;
  var DAYCFG = [
    { flow: 0.52, w: '晴', wf: 1.05, tint: 'transparent', note: '开业吉日，街坊来看热闹' },
    { flow: 0.56, w: '阴', wf: 0.95, tint: 'rgba(148,163,184,.10)', note: '阴天，客流平稳' },
    { flow: 0.62, w: '晴', wf: 1.05, tint: 'transparent', note: '回暖，家庭客渐多' },
    { flow: 0.66, w: '小雨', wf: 0.88, tint: 'rgba(56,189,248,.12)', rain: 1, note: '小雨：设备易受潮，磨损与故障率上升' },
    { flow: 0.72, w: '周末', wf: 1.20, tint: 'rgba(250,204,21,.05)', note: '周末亲子潮：全天客流 +20%' },
    { flow: 0.78, w: '周末', wf: 1.20, tint: 'rgba(250,204,21,.05)', note: '周末第二天：排队大考验' },
    { flow: 0.80, w: '热浪', wf: 0.92, tint: 'rgba(251,146,60,.10)', snackBoost: 1.5, note: '热浪来袭：小食冷饮畅销 ×1.5' },
    { flow: 0.86, w: '阵雨', wf: 0.82, tint: 'rgba(56,189,248,.16)', rain: 1, note: '阵雨突袭：设备易受潮' },
    { flow: 0.92, w: '周末', wf: 1.20, tint: 'rgba(250,204,21,.05)', note: '周末大客流，注意前台与设施磨损' },
    { flow: 0.96, w: '暴雨', wf: 0.72, tint: 'rgba(30,64,175,.22)', rain: 1, note: '暴雨：客流骤减，设施磨损加倍' },
    { flow: 1.08, w: '城市联赛', wf: 1.18, tint: 'rgba(244,114,182,.08)', rain: 1, note: '城郊联赛日：球迷家庭涌入' },
    { flow: 1.35, w: '城市家庭日', wf: 1.0, tint: 'rgba(250,204,21,.06)', snackBoost: 1.3, boss: 1, note: 'BOSS 城市家庭日：全城家庭出动，双倍人潮！' }
  ];
  var TARGET = [0, 460, 520, 600, 680, 760, 850, 950, 1060, 1200, 1340, 1520, 2300];
  var DESK_X = 0, DESK_Z = 6.2, DESK_QMAX = 12, TICKET_SERVICE = 1.3;

  var S = {
    phase: 'idle', day: 1, cash: 520, rep: 60, score: 0, rp: 0,
    ticket: 28, snackPrice: 18, speed: 1,
    dayLen: 88, dayTime: 0, spawnAcc: 0, spawned: 0, expected: 0, served: 0,
    revenue: 0, ticketRev: 0, snackRev: 0, partyRev: 0, faults: 0,
    satSum: 0, satCount: 0, turnedAway: 0, streak: 0,
    guests: [], nextG: 1, deskQ: [], deskT: 0, deskBoost: 0,
    facs: {}, staff: {}, rnd: {}, achv: {},
    mgr: { x: 0, z: 9.2, dir: Math.PI, walk: 0, step: 0 },
    log: [], toastT: 0, uiT: 0, lastStat: null, snap: null, dirt: 0, weather: DAYCFG[0]
  };
  for (var fi0 = 0; fi0 < FAC.length; fi0++) S.facs[FAC[fi0].k] = { lv: FAC[fi0].k === 'tramp' ? 1 : 0, wear: 100, broken: false, repair: 0, tick: 0, q: [], playing: [] };
  for (var si0 = 0; si0 < STAFF.length; si0++) S.staff[STAFF[si0].k] = { n: 0, st: 100, cap: 100, tr: 0, rest: 0 };

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function facDef(k) { for (var i = 0; i < FAC.length; i++) if (FAC[i].k === k) return FAC[i]; return FAC[0]; }
  function staffDef(k) { for (var i = 0; i < STAFF.length; i++) if (STAFF[i].k === k) return STAFF[i]; return STAFF[0]; }
  function rndDef(k) { for (var i = 0; i < RND.length; i++) if (RND[i].k === k) return RND[i]; return RND[0]; }
  function achvDef(k) { for (var i = 0; i < ACHV.length; i++) if (ACHV[i].k === k) return ACHV[i]; return null; }
  function isUnlocked(f) { return S.day >= f.unlock; }
  function builtCount() { var n = 0; for (var i = 0; i < FAC.length; i++) if (S.facs[FAC[i].k].lv > 0) n++; return n; }
  function staffEff(k) {
    var st = S.staff[k];
    var working = st.n - st.rest;
    if (working <= 0) return 0;
    var e = (0.45 + 0.55 * (st.st / st.cap)) * (1 + st.tr * 0.08);
    return Math.max(0, working * Math.min(1.25, e));
  }
  function attrOf(k) {
    var f = facDef(k), fs = S.facs[k];
    if (fs.lv <= 0) return 0;
    return f.attr * (1 + 0.35 * (fs.lv - 1));
  }
  function totalAttr() {
    var t = 0;
    for (var i = 0; i < FAC.length; i++) if (S.facs[FAC[i].k].lv > 0) t += attrOf(FAC[i].k);
    t *= 1 + Math.min(0.45, staffEff('coach') * 0.15);
    if (S.rnd.parade) t *= 1.15;
    if (S.rnd.chain) t *= 1.20;
    return t;
  }
  function capOf(k) { var fs = S.facs[k]; return facDef(k).cap + Math.max(0, fs.lv - 1) * 2; }
  function cycleOf(k) {
    var f = facDef(k), fs = S.facs[k];
    return f.cycle * (1 - 0.10 * Math.max(0, fs.lv - 1)) / (1 + Math.min(0.45, staffEff('coach') * 0.12));
  }
  function qLimit(k) { return 5 + (S.facs[k].lv || 0) * 2 + (S.rnd.online ? 2 : 0); }
  function flowRate() {
    var d = S.weather;
    var elastic = Math.max(0.16, 1.55 - S.ticket / 34);
    var attrTerm = Math.min(1.8, 0.55 + totalAttr() / 130);
    var repTerm = 0.7 + S.rep / 160;
    var f = d.flow * d.wf * elastic * attrTerm * repTerm * 0.62;
    if (S.rnd.online) f *= 1.10;
    if (S.rnd.parade && d.wf >= 1.15) f *= 1.10;
    return Math.max(0.02, Math.min(1.05, f));
  }
  function patBase() { return Math.max(12, 24 - S.day * 0.9) + (S.rnd.online ? 4 : 0); }
  function weatherNow() { return DAYCFG[clamp(S.day, 1, DAYS) - 1]; }

  function say(html) {
    S.log.unshift(html);
    if (S.log.length > 28) S.log.pop();
    var el = $('log'); if (el) el.innerHTML = S.log.map(function (x) { return '<div>' + x + '</div>'; }).join('');
  }
  function toast(text) {
    var t = $('toast'); if (!t) return;
    t.textContent = text; t.classList.add('show'); S.toastT = 1.8;
  }
  function popText(txt) {
    var p = $('pop'); if (!p) return;
    p.textContent = txt; p.classList.add('show');
    clearTimeout(popText._t);
    popText._t = setTimeout(function () { p.classList.remove('show'); }, 650);
  }
  function sfx(kind) {
    if (!window.YG || YG.sound === false) return;
    if (kind === 'good') YG.good();
    else if (kind === 'bad') YG.bad();
    else if (kind === 'perfect') { YG.tone(523, .09, 'sine', .07); setTimeout(function () { YG.tone(784, .12, 'sine', .07); }, 60); setTimeout(function () { YG.tone(1046, .18, 'sine', .06); }, 130); }
    else if (kind === 'coin') { YG.tone(880, .07, 'triangle', .06); setTimeout(function () { YG.tone(1174, .1, 'triangle', .05); }, 55); }
    else if (kind === 'boing') { YG.tone(320, .08, 'sine', .05); setTimeout(function () { YG.tone(540, .1, 'sine', .04); }, 50); }
    else YG.click();
  }
  function addScore(n) {
    S.score = Math.max(0, S.score + Math.round(n));
    if (window.YG) YG.best(ID, S.score);
    var el = $('score'); if (el) el.textContent = S.score;
  }
  function grantAchv(k) {
    if (S.achv[k]) return;
    var a = achvDef(k); if (!a) return;
    S.achv[k] = true;
    toast('🏅 成就解锁：' + a.n);
    say('<b>🏅 成就「' + a.n + '」</b> — ' + a.d + '（+' + 100 + ' 分）');
    addScore(100); sfx('perfect');
  }
  /* ==================== 日流程与晨间决策 ==================== */
  function refreshSnap() {
    var wear = {}, sts = {};
    for (var i = 0; i < FAC.length; i++) wear[FAC[i].k] = S.facs[FAC[i].k].wear;
    for (var j = 0; j < STAFF.length; j++) sts[STAFF[j].k] = S.staff[STAFF[j].k].st;
    S.snap = { cash: S.cash, rep: S.rep, wear: wear, st: sts, ticket: S.ticket, snackPrice: S.snackPrice };
  }
  function startNew() {
    S.day = 1; S.cash = 520; S.rep = 60; S.score = 0; S.rp = 0;
    S.ticket = 28; S.snackPrice = 18; S.speed = 1;
    S.streak = 0; S.achv = {}; S.rnd = {}; S.log = []; S.dirt = 0;
    S.guests = []; S.deskQ = []; S.nextG = 1; S.deskT = 0; S.deskBoost = 0;
    for (var i = 0; i < FAC.length; i++) S.facs[FAC[i].k] = { lv: FAC[i].k === 'tramp' ? 1 : 0, wear: 100, broken: false, repair: 0, tick: 0, q: [], playing: [] };
    for (var j = 0; j < STAFF.length; j++) S.staff[STAFF[j].k] = { n: 0, st: 100, cap: 100, tr: 0, rest: 0 };
    S.mgr = { x: 0, z: 9.2, dir: Math.PI, walk: 0, step: 0 };
    if ($('speedBtn')) $('speedBtn').textContent = '⏩ 1× 速度';
    if ($('overlay')) $('overlay').classList.add('hidden');
    $('score').textContent = '0';
    beginDay(1);
    say('<b>旧蹦床乐园重新开张！</b> 先在晨间定好票价、招 1 名安全员，再点「开门营业」。');
  }
  function beginDay(day) {
    S.day = clamp(day, 1, DAYS);
    S.phase = 'shop';
    S.weather = DAYCFG[S.day - 1];
    S.dayLen = 88 + (S.rnd.night ? 12 : 0);
    S.dayTime = S.dayLen;
    S.spawnAcc = 0; S.spawned = 0; S.expected = 0; S.served = 0;
    S.revenue = 0; S.ticketRev = 0; S.snackRev = 0; S.partyRev = 0; S.faults = 0;
    S.satSum = 0; S.satCount = 0; S.turnedAway = 0; S.deskT = 0; S.deskBoost = 0;
    S.guests = []; S.deskQ = []; S.dirt = Math.max(0, S.dirt * 0.3);
    for (var i = 0; i < FAC.length; i++) {
      var fs = S.facs[FAC[i].k];
      fs.q = []; fs.playing = []; fs.repair = 0; fs.broken = false; fs.tick = 0;
      if (fs.lv > 0) fs.wear = Math.min(100, fs.wear + 10);
    }
    for (var j = 0; j < STAFF.length; j++) {
      var st = S.staff[STAFF[j].k];
      st.rest = 0;
      st.st = Math.min(st.cap, st.st + 18);
    }
    refreshSnap();
    $('weatherTint').style.background = S.weather.tint;
    $('overlay').classList.add('hidden');
    say('<b>第 ' + S.day + ' 日 · ' + S.weather.w + '</b>　' + S.weather.note + '　今日目标营收 ¥' + TARGET[S.day]);
    renderUI();
  }
  function openShop() {
    if (S.phase !== 'shop') { if (S.phase === 'idle') startNew(); return; }
    S.phase = 'open';
    S.dayTime = S.dayLen;
    S.spawnAcc = 0; S.deskT = 0;
    S.expected = Math.max(1, Math.round(flowRate() * (S.dayLen - 14)));
    sfx('good'); toast('🔔 开门营业！预计今日客流约 ' + S.expected + ' 人');
    say('大门打开，今日预计到客 <b>约 ' + S.expected + ' 人</b>（票价 ¥' + S.ticket + ' / 小食 ¥' + S.snackPrice + '）');
    renderUI();
  }
  function adjustPrice(k, delta) {
    if (S.phase !== 'shop') { toast('只能在晨间调整价格'); return; }
    if (k === 'ticket') S.ticket = clamp(S.ticket + delta, 12, 56);
    else S.snackPrice = clamp(S.snackPrice + delta, 8, 30);
    sfx('click'); refreshSnap(); renderUI();
  }
  function buyFac(k) {
    var f = facDef(k), fs = S.facs[k];
    if (S.phase !== 'shop') { toast('只能在晨间建设 / 升级设施'); return; }
    if (!isUnlocked(f)) { toast('第 ' + f.unlock + ' 天才会解锁 ' + f.n); return; }
    if (fs.lv >= 3) { toast(f.n + ' 已是满级'); return; }
    var cost = fs.lv === 0 ? f.cost : f.up[fs.lv - 1];
    if (S.cash < cost) { sfx('bad'); toast('现金不足，需要 ¥' + cost); return; }
    S.cash -= cost; fs.lv++;
    if (fs.lv === 1) { fs.wear = 100; fs.broken = false; fs.repair = 0; }
    sfx('perfect'); toast((fs.lv === 1 ? '🏗️ 建成 ' : '⬆️ 升级 ') + f.n + ' Lv.' + fs.lv);
    say((fs.lv === 1 ? '<b>建成</b> ' : '<b>升级</b> ') + f.icon + ' ' + f.n + ' → Lv.' + fs.lv + ' −¥' + cost);
    if (fs.lv >= 3) grantAchv('builder');
    refreshSnap(); renderUI();
  }
  function hireStaff(k, d) {
    if (S.phase !== 'shop') { toast('只能在晨间调整人手'); return; }
    var st = S.staff[k], def = staffDef(k);
    var nn = clamp(st.n + d, 0, 4);
    if (nn === st.n) return;
    if (d < 0) st.rest = Math.min(st.rest, nn);
    st.n = nn;
    sfx('click');
    toast((d > 0 ? '🙋 已雇佣 ' : '👋 已解雇 ') + def.n + '（共 ' + nn + ' 人，日薪 ¥' + nn * def.wage + '）');
    refreshSnap(); renderUI();
  }
  function restStaff(k) {
    if (S.phase !== 'shop') { toast('只能在晨间安排轮休'); return; }
    var st = S.staff[k], def = staffDef(k);
    if (st.n <= 0) { toast('还没有' + def.n + '可轮休'); return; }
    if (st.rest < st.n) {
      st.rest++; st.st = Math.min(st.cap, st.st + 45);
      toast('😴 ' + def.n + ' 轮休 1 人：体力 +45，今日在岗 ' + (st.n - st.rest) + ' 人');
    } else {
      st.st = Math.max(0, st.st - 45 * st.rest); st.rest = 0;
      toast('💼 ' + def.n + ' 全员复岗');
    }
    sfx('click'); refreshSnap(); renderUI();
  }
  function trainStaff(k) {
    if (S.phase !== 'shop') { toast('只能在晨间安排培训'); return; }
    var st = S.staff[k], def = staffDef(k);
    if (st.n <= 0) { toast('先雇佣至少 1 名' + def.n); return; }
    if (st.tr >= 3) { toast(def.n + ' 已是金牌员工，无法再培训'); return; }
    if (S.cash < 60) { sfx('bad'); toast('培训需要 ¥60'); return; }
    S.cash -= 60; st.tr++; st.cap += 15; st.st = st.cap;
    sfx('good'); toast('🎓 ' + def.n + ' 培训至 ' + st.tr + ' 级：体力上限 +15，效率 +8%');
    say('培训 <b>' + def.n + '</b> 至 ' + st.tr + ' 级（−¥60）');
    refreshSnap(); renderUI();
  }
  function buyRnd(k) {
    var r = rndDef(k);
    if (S.rnd[k]) return;
    if (S.phase !== 'shop') { toast('研发项目需在晨间拍板'); return; }
    if (S.rp < r.rp) { sfx('bad'); toast('研发点不足，需要 ' + r.rp + ' 点（日结按星级获得）'); return; }
    S.rp -= r.rp; S.rnd[k] = true;
    if (k === 'night') { S.dayLen += 12; S.dayTime = S.dayLen; }
    sfx('perfect'); toast('💡 研发完成：' + r.n);
    say('研发 <b>' + r.icon + ' ' + r.n + '</b> 完成 −' + r.rp + ' 研发点');
    if (Object.keys(S.rnd).length >= 3) grantAchv('scholar');
    refreshSnap(); renderUI();
  }
  function remoteFix(k) {
    var fs = S.facs[k], f = facDef(k);
    if (fs.lv <= 0) return;
    if (S.phase !== 'open' && S.phase !== 'shop') return;
    if (fs.wear >= 100 && !fs.broken) { toast(f.n + ' 状态良好，无需维修'); return; }
    if (S.cash < 25) { sfx('bad'); toast('现金不足，请人代修需要 ¥25'); return; }
    S.cash -= 25; fs.broken = false; fs.repair = 0; fs.wear = Math.min(100, fs.wear + 30);
    sfx('coin'); toast('🔧 已请人代修 ' + f.n + '：状态 +30（−¥25）');
    say('请人代修 <b>' + f.n + '</b> 状态 +30（−¥25）');
    if (S.phase === 'shop') refreshSnap();
    renderUI();
  }
  function interact() {
    if (S.phase === 'shop') { toast('先点「开门营业」再进园巡检'); return; }
    if (S.phase !== 'open') return;
    var m = S.mgr;
    var best = null, bd = 3.7;
    for (var i = 0; i < FAC.length; i++) {
      var f = FAC[i], fs = S.facs[f.k];
      if (fs.lv <= 0) continue;
      var d = Math.hypot(m.x - f.x, m.z - f.z);
      if (d < bd) { bd = d; best = f; }
    }
    if (best) {
      var b = S.facs[best.k];
      if (b.broken) {
        b.repair += 0.5; b.wear = Math.min(100, b.wear + 18);
        if (b.repair >= 0.999) {
          b.broken = false; b.repair = 0; b.wear = Math.min(100, Math.max(b.wear, 55));
          sfx('perfect'); toast('🛠️ ' + best.n + ' 抢修完成，恢复营业！');
          say('亲手抢修 <b>' + best.n + '</b>，恢复营业');
        } else {
          sfx('good'); toast('🔧 抢修中… 再按一次 E 完成 ' + best.n);
        }
      } else if (b.wear < 100) {
        b.wear = Math.min(100, b.wear + 35);
        sfx('good'); toast('🛠️ 维护 ' + best.n + '：设备状态 ' + Math.round(b.wear) + '%');
        say('亲手维护 <b>' + best.n + '</b> → 状态 ' + Math.round(b.wear) + '%');
      } else {
        toast(best.n + ' 状态良好，无需维护');
      }
      renderUI(); return;
    }
    if (Math.hypot(m.x - DESK_X, m.z - DESK_Z) < 3.8) {
      if (S.deskQ.length) {
        S.deskBoost = 4.5; S.deskT = Math.min(0.95, S.deskT + 0.55);
        sfx('click'); popText('🎟️ +售票');
        toast('🎟️ 帮忙售票！前台提速中');
        say('经理在前台帮忙售票（4.5 秒提速）');
      } else toast('前台暂时没人排队');
      renderUI(); return;
    }
    toast('靠近设施或前台再按 E');
  }
  /* ==================== 客人、排队、设施运转 ==================== */
  function deskSlot(i) { return [0, DESK_Z + 1.7 + i * 0.62]; }
  function facQSlot(f, i) { return [f.x + (i % 2 ? 0.36 : -0.36), f.z + 2.85 + Math.floor(i / 2) * 0.62]; }
  function ringPos(fx, fz, i, rad) { var a = i / 8 * Math.PI * 2 + 0.6; return [fx + Math.cos(a) * rad, fz + Math.sin(a) * rad]; }

  function spawnGuest() {
    if (S.deskQ.length >= DESK_QMAX) {
      S.turnedAway++; S.rep = clamp(S.rep - 0.5, 0, 100);
      return;
    }
    var cols = ['#f472b6', '#60a5fa', '#facc15', '#a3e635', '#fb923c', '#c084fc', '#22d3ee'];
    S.guests.push({
      id: S.nextG++, x: (Math.random() * 3.2 - 1.6), z: 13.8, state: 'toDesk',
      color: cols[Math.floor(Math.random() * cols.length)], seed: Math.random() * 9,
      pat: patBase(), wait: 0, paid: false, played: 0, fac: null, tx: 0, tz: 14.9, forcedSat: 0
    });
    S.spawned++;
  }
  function moveGuest(g, tx, tz, sp, d) {
    var dx = tx - g.x, dz = tz - g.z, dist = Math.hypot(dx, dz);
    if (dist < 0.1) { g.x = tx; g.z = tz; return true; }
    var step = sp * d;
    if (step >= dist) { g.x = tx; g.z = tz; return true; }
    g.x += dx / dist * step; g.z += dz / dist * step;
    return false;
  }
  function chooseFac() {
    var opts = [], tot = 0;
    for (var i = 0; i < FAC.length; i++) {
      var f = FAC[i], fs = S.facs[f.k];
      if (fs.lv <= 0 || fs.broken) continue;
      if (fs.q.length >= qLimit(f.k)) continue;
      var w = attrOf(f.k) + 2;
      opts.push({ f: f, w: w }); tot += w;
    }
    if (!opts.length) return null;
    var r = Math.random() * tot;
    for (var j = 0; j < opts.length; j++) { r -= opts[j].w; if (r <= 0) return opts[j].f; }
    return opts[opts.length - 1].f;
  }
  function serveDesk(g) {
    g.paid = true;
    S.cash += S.ticket; S.revenue += S.ticket; S.ticketRev += S.ticket; S.served++;
    S.dirt = Math.min(100, S.dirt + 0.55);
    addScore(2);
    popText('+¥' + S.ticket + ' 门票');
    sfx('coin');
    var f = chooseFac();
    if (!f) {
      g.forcedSat = -0.5;
      leaveGuest(g);
      return;
    }
    g.fac = f.k; g.state = 'toFac';
    g.pat = patBase();
  }
  function updateDesk(d) {
    if (!S.deskQ.length) { S.deskT = 0; return; }
    var rate = (1 / TICKET_SERVICE) * (S.deskBoost > 0 ? 1.9 : 1) * (S.rnd.online ? 1.15 : 1);
    S.deskT += rate * d;
    if (S.deskT >= 1) {
      S.deskT -= 1;
      var g = S.deskQ.shift();
      if (g) serveDesk(g);
    }
  }
  function breakDown(f) {
    var fs = S.facs[f.k];
    if (fs.broken) return;
    fs.broken = true; fs.repair = 0; fs.tick = 0;
    fs.wear = Math.max(4, fs.wear);
    S.faults++;
    S.rep = clamp(S.rep - 0.8, 0, 100);
    sfx('bad'); toast('⚠️ 设备故障：' + f.n + '！快走过去按 E 抢修，或花 ¥25 请人代修');
    say('⚠️ <b>' + f.n + '</b> 设备故障停业！排队客人开始流失');
  }
  function admitFac(f, fs) {
    var cap = capOf(f.k);
    while (!fs.broken && fs.playing.length < cap && fs.q.length > 0) {
      var g = fs.q.shift();
      if (!g) break;
      g.state = 'play'; g.fac = f.k;
      fs.playing.push({ g: g, t: 0, dur: cycleOf(f.k) * (0.9 + Math.random() * 0.2) });
    }
  }
  function finishPlay(f, fs, g, idx) {
    var rp = ringPos(f.x, f.z, idx, 1.72);
    g.x = rp[0]; g.z = rp[1];
    g.played++;
    var wf = 0.35 * (1 + S.day * 0.03);
    if (S.weather.rain) wf *= 1.25;
    wf *= (1 - Math.min(0.5, staffEff('guard') * 0.12));
    if (S.rnd.airbag) wf *= 0.7;
    fs.wear = Math.max(0, fs.wear - wf);
    if (f.k === 'snack') {
      var sp = Math.round(S.snackPrice * (S.weather.snackBoost || 1));
      S.cash += sp; S.revenue += sp; S.snackRev += sp;
      addScore(3);
    } else if (f.k === 'party') {
      var pp = 12 + fs.lv * 5;
      S.cash += pp; S.revenue += pp; S.partyRev += pp;
      addScore(3);
    } else addScore(1);
    g.state = 'leave';
    g.tx = clamp(g.x + (Math.random() * 2 - 1) * 2.4, -3.2, 3.2);
    g.tz = 14.9;
  }
  function updateFac(f, d) {
    var fs = S.facs[f.k];
    if (fs.lv <= 0) return;
    if (fs.broken) {
      var gEff = staffEff('guard');
      if (gEff > 0) {
        fs.repair += 0.085 * gEff * d;
        if (fs.repair >= 1) {
          fs.broken = false; fs.repair = 0; fs.wear = 62;
          sfx('good'); toast('🦺 安全员修好了 ' + f.n); say('安全员抢修完成 <b>' + f.n + '</b>，恢复营业');
        }
      }
      fs.tick = (fs.tick || 0) + d;
      if (fs.tick >= 2.6) { fs.tick = 0; S.rep = clamp(S.rep - 0.9, 0, 100); }
    } else {
      // 运营中的基础磨损
      var base = 0.10 * (1 + S.day * 0.04) * (S.weather.rain ? 1.2 : 1);
      base *= (1 - Math.min(0.5, staffEff('guard') * 0.12));
      if (S.rnd.airbag) base *= 0.7;
      fs.wear = Math.max(0, fs.wear - base * d);
      if (fs.wear < 38) {
        var guardE = staffEff('guard');
        var p = (38 - fs.wear) / 38 * 0.022 * (1 + S.day * 0.04);
        if (S.weather.rain) p *= 1.25;
        if (S.rnd.airbag) p *= 0.6;
        p *= (1 - Math.min(0.5, guardE * 0.12));
        if (Math.random() < p * d) breakDown(f);
      }
    }
    for (var j = fs.playing.length - 1; j >= 0; j--) {
      var pl = fs.playing[j];
      pl.t += d;
      if (pl.t >= pl.dur) {
        fs.playing.splice(j, 1);
        finishPlay(f, fs, pl.g, j);
      }
    }
    if (!fs.broken) admitFac(f, fs);
  }
  function leaveGuest(g) {
    g.state = 'leave';
    g.tx = clamp(g.x + (Math.random() * 2 - 1) * 2, -3.2, 3.2);
    g.tz = 14.9;
  }
  function angryLeave(g, pen, msg) {
    g.forcedSat = -pen;
    S.turnedAway++;
    sfx('bad'); toast('😠 ' + msg + '（口碑 −）');
    leaveGuest(g);
  }
  function finalizeGuest(g) {
    var sat = g.forcedSat || 0;
    if (g.played > 0) sat += 1.2;
    else if (g.paid) sat += 0.2;
    if (g.wait > 28) sat -= 0.9;
    else if (g.wait < 12 && g.played > 0) sat += 0.35;
    if (S.ticket > 34) sat -= 0.7; else if (S.ticket <= 20) sat += 0.4;
    if (S.snackPrice > 24) sat -= 0.4; else if (S.snackPrice <= 14) sat += 0.25;
    if (S.dirt > 60) sat -= 0.9;
    if (S.staff.guard.n - S.staff.guard.rest > 0 && staffEff('guard') < 0.55) sat -= 0.4;
    if (S.rnd.member) { sat += 0.5; S.cash += 2; S.revenue += 2; addScore(1); }
    S.satSum += sat; S.satCount++;
    S.rep = clamp(S.rep + sat * 0.55, 0, 100);
    if (S.rep >= 90) grantAchv('rep90');
  }
  function updateGuests(d) {
    // 前台队列
    for (var di = S.deskQ.length - 1; di >= 0; di--) {
      var dg = S.deskQ[di];
      dg.pat -= d; dg.wait += d;
      if (dg.pat <= 0) {
        S.deskQ.splice(di, 1);
        if (di === 0) S.deskT = 0;
        angryLeave(dg, 1.2, '前台排队太久，客人走了');
        continue;
      }
      var ds = deskSlot(di);
      moveGuest(dg, ds[0], ds[1], 4.4, d);
    }
    // 设施队列耐心
    for (var fi = 0; fi < FAC.length; fi++) {
      var f = FAC[fi], fs = S.facs[f.k];
      if (fs.lv <= 0) continue;
      for (var qi = fs.q.length - 1; qi >= 0; qi--) {
        var qg = fs.q[qi];
        qg.pat -= d * (fs.broken ? 2.2 : 1);
        qg.wait += d;
        if (qg.pat <= 0) {
          fs.q.splice(qi, 1);
          angryLeave(qg, 1.3, f.n + ' 排队太久，客人走了');
          continue;
        }
        var qs = facQSlot(f, qi);
        moveGuest(qg, qs[0], qs[1], 4.8, d);
      }
    }
    // 行走中的客人
    for (var gi = S.guests.length - 1; gi >= 0; gi--) {
      var g = S.guests[gi];
      if (g.state === 'toDesk') {
        var tail = deskSlot(S.deskQ.length);
        var arr = moveGuest(g, tail[0], tail[1], 3.7, d);
        if (arr) {
          if (S.deskQ.length < DESK_QMAX) {
            g.state = 'deskQ'; g.pat = patBase(); g.wait = 0;
            S.deskQ.push(g);
          } else {
            g.forcedSat = -0.9; leaveGuest(g);
          }
        }
      } else if (g.state === 'toFac') {
        var tf = facDef(g.fac), tfs = S.facs[g.fac];
        if (!tf || tfs.lv <= 0) { g.forcedSat = -0.4; leaveGuest(g); continue; }
        var tslot = facQSlot(tf, tfs.q.length);
        var arr2 = moveGuest(g, tslot[0], tslot[1], 3.7, d);
        if (arr2) {
          if (!tfs.broken && tfs.q.length < qLimit(tf.k)) {
            g.state = 'facQ'; g.pat = patBase();
            tfs.q.push(g);
          } else {
            g.forcedSat = tfs.broken ? -1.0 : -0.8;
            leaveGuest(g);
          }
        }
      } else if (g.state === 'leave') {
        if (moveGuest(g, g.tx, g.tz, 4.1, d)) {
          finalizeGuest(g);
          S.guests.splice(gi, 1);
        }
      }
    }
  }
  function updateMgr(dt) {
    var dx = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0);
    var dz = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0);
    if (dx || dz) {
      var len = Math.hypot(dx, dz);
      var sp = 7.4 * dt;
      S.mgr.x = clamp(S.mgr.x + dx / len * sp, -13.2, 13.2);
      S.mgr.z = clamp(S.mgr.z + dz / len * sp, -13.2, 12.6);
      S.mgr.dir = Math.atan2(-dx, -dz);
      S.mgr.walk += dt * 9;
    } else S.mgr.walk = 0;
  }
  function nearestInteract() {
    if (S.phase !== 'open') return null;
    var m = S.mgr, best = null, bd = 3.7;
    for (var i = 0; i < FAC.length; i++) {
      var f = FAC[i]; if (S.facs[f.k].lv <= 0) continue;
      var d = Math.hypot(m.x - f.x, m.z - f.z);
      if (d < bd) { bd = d; best = { type: 'fac', x: f.x, z: f.z, fac: f }; }
    }
    if (best) return best;
    if (Math.hypot(m.x - DESK_X, m.z - DESK_Z) < 3.8) return { type: 'desk', x: DESK_X, z: DESK_Z, fac: null };
    return null;
  }
  function updatePrompt() {
    var el = $('prompt'); if (!el) return;
    var n = nearestInteract(), txt = '';
    if (n) {
      if (n.type === 'desk') txt = '按 E 帮忙售票，加快前台验票';
      else {
        var fs = S.facs[n.fac.k];
        txt = fs.broken ? ('按 E 抢修 ' + n.fac.n + '（故障中）') : ('按 E 维护 ' + n.fac.n + ' · 状态 ' + Math.round(fs.wear) + '%');
      }
    }
    if (txt) { if (el.textContent !== txt) el.textContent = txt; el.classList.add('show'); }
    else el.classList.remove('show');
  }

  function update(dt) {
    if (S.toastT > 0) { S.toastT -= dt; if (S.toastT <= 0) $('toast').classList.remove('show'); }
    if (S.phase === 'open') {
      var d = dt * S.speed;
      S.dayTime -= d;
      if (S.deskBoost > 0) S.deskBoost = Math.max(0, S.deskBoost - dt);
      if (S.dayTime > 14) {
        S.spawnAcc += flowRate() * d;
        while (S.spawnAcc >= 1) { S.spawnAcc -= 1; spawnGuest(); }
      }
      var cEff = staffEff('cleaner');
      if (cEff > 0) S.dirt = Math.max(0, S.dirt - cEff * 1.9 * d);
      for (var i = 0; i < FAC.length; i++) updateFac(FAC[i], d);
      updateDesk(d);
      updateGuests(d);
      if (checkFail()) return;
      if (S.dayTime <= 0 && (S.guests.length === 0 || S.dayTime <= -16)) { endDay(); return; }
    }
    updateMgr(Math.min(dt, 0.05));
    updatePrompt();
    S.uiT += dt;
    if (S.uiT >= 0.25) { S.uiT = 0; renderUI(); }
  }
  function checkFail() {
    if (S.phase !== 'open' && S.phase !== 'dayend') return false;
    if (S.cash < 0 || S.rep < 20) {
      S.phase = 'over';
      for (var i = 0; i < FAC.length; i++) { var fs = S.facs[FAC[i].k]; fs.q = []; fs.playing = []; fs.repair = 0; }
      S.guests = []; S.deskQ = []; S.deskT = 0; S.deskBoost = 0;
      sfx('bad');
      showOverlay('🛑 乐园停业', '第 ' + S.day + ' 日经营中断：' + (S.cash < 0 ? '现金断裂（¥' + Math.round(S.cash) + '）' : '口碑跌破 20（' + Math.round(S.rep) + '）') +
        '<br>今日营收 ¥' + Math.round(S.revenue) + ' · 接待 ' + S.served + ' 人 · 故障 ' + S.faults + ' 次' +
        '<br>可「重试本日」保留设施与研发（现金按 60% 结算），或「重开新园」从头再来。', '重试本日（现金 ×60%）');
      return true;
    }
    return false;
  }
  function endDay() {
    if (S.phase !== 'open') return;
    S.phase = 'dayend';
    S.guests = []; S.deskQ = []; S.deskT = 0; S.deskBoost = 0;
    for (var i = 0; i < FAC.length; i++) { var fs = S.facs[FAC[i].k]; fs.q = []; fs.playing = []; fs.repair = 0; fs.tick = 0; }
    var loadFactor = clamp(S.served / Math.max(1, S.expected * 0.75), 0.55, 1.5);
    for (var j = 0; j < STAFF.length; j++) {
      var st = S.staff[STAFF[j].k];
      var working = Math.max(0, st.n - st.rest);
      if (working > 0) st.st = Math.max(0, st.st - 34 * loadFactor * (working / st.n));
      st.rest = 0;
    }
    var wages = 0;
    for (j = 0; j < STAFF.length; j++) wages += S.staff[STAFF[j].k].n * STAFF[j].wage;
    var rent = 30 + S.day * 3;
    var built = builtCount();
    var power = built * 9;
    S.cash -= (wages + rent + power);
    var target = TARGET[S.day];
    var avgSat = S.satCount ? S.satSum / S.satCount : 0;
    var guestR = S.expected > 0 ? S.served / S.expected : 0;
    var revR = S.revenue / target;
    var star = 1;
    if (revR >= 1.0 && guestR >= 0.6 && avgSat > -0.5) star = 2;
    if (revR >= 1.3 && guestR >= 0.8 && avgSat >= 0.2) star = 3;
    var bonus = star === 3 ? 90 : (star === 2 ? 40 : 0);
    S.cash += bonus;
    if (star >= 2) S.streak++; else S.streak = 0;
    var sb = S.streak === 3 ? 60 : (S.streak === 5 ? 140 : (S.streak >= 8 ? 260 : 0));
    S.cash += sb;
    var rpGain = star + (star === 3 ? 1 : 0);
    S.rp += rpGain;
    addScore(star * 100 + sb);
    if (S.revenue >= 600) grantAchv('first');
    if (S.faults === 0 && S.served >= 15) grantAchv('faultfree');
    if (star === 3) grantAchv('full3');
    if (S.served >= 60) grantAchv('crowd');
    if (S.revenue >= 1800) grantAchv('rich');
    if (S.rep >= 90) grantAchv('rep90');
    if (S.day >= 6) grantAchv('day6');
    S.lastStat = {
      star: star, revenue: S.revenue, ticketRev: S.ticketRev, snackRev: S.snackRev, partyRev: S.partyRev,
      served: S.served, expected: S.expected, avgSat: avgSat, target: target, wages: wages, rent: rent,
      power: power, bonus: bonus + sb, faults: S.faults, streak: S.streak, cash: S.cash, rep: S.rep, rpGain: rpGain
    };
    if (checkFail()) return;
    if (S.day >= DAYS) {
      S.phase = 'win'; grantAchv('legend');
      sfx('perfect');
      showOverlay('🏆 蹦床王国 · 家庭日传奇',
        '你撑过了 12 个营业日与城市家庭日！<br>最终得分 <b>' + S.score + '</b> · 现金 ¥' + Math.round(S.cash) +
        ' · 口碑 ' + Math.round(S.rep) + ' · 设施 ' + built + '/6 · 研发 ' + Object.keys(S.rnd).length + '/6' +
        '<br>星级 ' + Object.keys(S.achv).length + '/' + ACHV.length + ' 项成就已解锁，继续挑战更高单日营收吧。',
        '再开一园');
      return;
    }
    var stars = new Array(star + 1).join('⭐');
    showOverlay('📊 第 ' + S.day + ' 日结算 ' + stars,
      '营收 ¥' + Math.round(S.revenue) + '（门票 ¥' + S.ticketRev + ' · 小食 ¥' + S.snackRev + ' · 派对 ¥' + S.partyRev + '）<br>' +
      '接待 ' + S.served + '/' + S.expected + ' 人 · 平均满意度 ' + (avgSat >= 0 ? '+' : '') + avgSat.toFixed(2) +
      ' · 故障 ' + S.faults + ' 次 · 口碑 ' + Math.round(S.rep) + '<br>' +
      '工资 −¥' + wages + ' · 场地 −¥' + rent + ' · 水电 −¥' + power + ' · 星级/连胜奖 +¥' + (bonus + sb) +
      '<br>研发点 +' + rpGain + ' · 现有现金 ¥' + Math.round(S.cash) + ' · 连胜 ' + S.streak +
      '<br><span style="color:#a3e635">明早 ' + DAYCFG[S.day].w + '：' + DAYCFG[S.day].note + '</span>',
      '进入第 ' + (S.day + 1) + ' 日');
  }
  function retryDay() {
    var sp = S.snap || { cash: 520, rep: 60, wear: {}, st: {}, ticket: 28, snackPrice: 18 };
    S.cash = Math.max(60, Math.round(sp.cash * 0.6));
    S.rep = sp.rep;
    S.ticket = sp.ticket; S.snackPrice = sp.snackPrice;
    for (var i = 0; i < FAC.length; i++) {
      var k = FAC[i].k, fs = S.facs[k];
      if (fs.lv > 0) fs.wear = sp.wear[k] != null ? sp.wear[k] : 60;
      fs.broken = false; fs.repair = 0; fs.q = []; fs.playing = []; fs.tick = 0;
    }
    for (var j = 0; j < STAFF.length; j++) {
      var kk = STAFF[j].k;
      S.staff[kk].st = sp.st[kk] != null ? sp.st[kk] : 80;
      S.staff[kk].rest = 0;
    }
    S.guests = []; S.deskQ = []; S.deskT = 0; S.deskBoost = 0; S.dirt = Math.max(0, S.dirt * 0.3);
    S.log = [];
    say('🔁 <b>重试第 ' + S.day + ' 日</b>：设施与研发保留，现金按 60% 结算为 ¥' + S.cash);
    beginDay(S.day);
  }
  function nextDay() {
    if (S.phase === 'dayend') { beginDay(S.day + 1); }
    else if (S.phase === 'over') { retryDay(); }
    else startNew();
  }
  function overlayAction() {
    if (S.phase === 'over') retryDay();
    else if (S.phase === 'dayend') beginDay(S.day + 1);
    else startNew();
  }
  function showOverlay(title, html, btn) {
    $('ovTitle').textContent = title;
    $('ovText').innerHTML = html;
    $('ovAgain').textContent = btn;
    $('overlay').classList.remove('hidden');
    renderUI();
  }
  /* ==================== 界面渲染 ==================== */
  function renderUI() {
    if (!$('cash')) return;
    $('cash').textContent = '¥' + Math.round(S.cash);
    $('rep').textContent = Math.round(S.rep);
    $('extra').textContent = Math.min(S.day, DAYS) + '/' + DAYS;
    $('rp').textContent = S.rp;
    $('best').textContent = (window.YG && YG.best(ID)) || '--';
    var phaseName = S.phase === 'shop' ? '晨间筹备' : S.phase === 'open' ? ('营业中 剩余 ' + Math.max(0, Math.ceil(S.dayTime)) + 's') :
      S.phase === 'dayend' ? '日结' : S.phase === 'over' ? '停业' : S.phase === 'win' ? '通关' : '准备开园';
    var target = TARGET[S.day] || 0;
    var hud = '第 ' + S.day + '/' + DAYS + ' 日 · ' + S.weather.w + ' · ' + phaseName +
      ' · 现金 ¥' + Math.round(S.cash) + ' · 口碑 ' + Math.round(S.rep) + ' · 票价 ¥' + S.ticket + ' / 小食 ¥' + S.snackPrice;
    if (S.phase === 'open') hud += ' · 接待 ' + S.served + '/' + (S.expected || '?') + ' · 营收 ¥' + Math.round(S.revenue) + ' / 目标 ¥' + target;
    else hud += ' · 今日目标营收 ¥' + target;
    $('hudline').textContent = hud;

    // 晨间定价
    var est = S.phase === 'shop' ? Math.round(flowRate() * (S.dayLen - 14)) : 0;
    $('priceHint').textContent = S.phase === 'shop' ? ('预计客流 约 ' + est + ' 人 · 目标 ¥' + target) : ('今日目标 ¥' + target);
    var ph = '';
    if (S.phase === 'shop') {
      ph += '<div class="ingrow"><span>🎟️ 门票价 <b style="color:var(--gold)">¥' + S.ticket + '</b> <small style="color:var(--muted)">¥12~56</small></span>' +
        '<span class="row2"><button class="mini" data-act="price" data-k="ticket" data-d="-2">−2</button>' +
        '<button class="mini" data-act="price" data-k="ticket" data-d="2">+2</button></span></div>';
      ph += '<div class="ingrow"><span>🍿 小食价 <b style="color:var(--gold)">¥' + S.snackPrice + '</b> <small style="color:var(--muted)">¥8~30</small></span>' +
        '<span class="row2"><button class="mini" data-act="price" data-k="snackPrice" data-d="-1">−1</button>' +
        '<button class="mini" data-act="price" data-k="snackPrice" data-d="1">+1</button></span></div>';
      ph += '<div class="row" style="margin-top:8px"><button class="gbtn primary" data-act="open">🔔 开门营业（预计 ' + est + ' 人）</button></div>' +
        '<div style="font-size:11px;color:var(--muted);line-height:1.7;margin-top:6px">抬价 → 客流变少、满意度下降；降价 → 人多但单客收入低。排队过长、设备故障都会掉口碑。</div>';
    } else {
      ph += '<div style="font-size:11px;color:var(--muted);line-height:1.7">门票 <b style="color:var(--gold)">¥' + S.ticket + '</b> · 小食 <b style="color:var(--gold)">¥' + S.snackPrice +
        '</b>（明早可调）<br>' + (S.phase === 'open' ? '📣 走到设施旁按 <kbd>E</kbd> 维护抢修，走到前台按 <kbd>E</kbd> 帮忙售票。' : '') + '</div>';
    }
    $('pricePanel').innerHTML = ph;

    // 设施与巡检
    var fh = '';
    for (var i = 0; i < FAC.length; i++) {
      var f = FAC[i], fs = S.facs[f.k];
      if (fs.lv <= 0) {
        fh += '<div class="facrow"><div class="top"><span style="color:var(--muted)">' + f.icon + ' ' + f.n +
          (isUnlocked(f) ? ' · 未建成' : ' · 第 ' + f.unlock + ' 天解锁') + '</span><span style="color:var(--muted)">' +
          (isUnlocked(f) ? '建造 ¥' + f.cost : '🔒') + '</span></div></div>';
        continue;
      }
      var stat, statCol = '#a3e635';
      if (fs.broken) { stat = '⚠ 故障 ' + Math.round(fs.repair * 100) + '%'; statCol = '#f87171'; }
      else if (fs.q.length || fs.playing.length) { stat = '玩 ' + fs.playing.length + '/' + capOf(f.k) + ' · 排 ' + fs.q.length; statCol = '#fde047'; }
      else stat = '空闲';
      var wcol = fs.wear < 38 ? '#f87171' : (fs.wear < 65 ? '#fbbf24' : 'var(--lime)');
      fh += '<div class="facrow"><div class="top"><span>' + f.icon + ' ' + f.n + ' <span style="color:var(--muted)">Lv.' + fs.lv + '</span></span>' +
        '<span style="color:' + statCol + '">' + stat + '</span></div>' +
        '<div class="bar" style="margin:4px 0"><i style="width:' + clamp(fs.wear, 0, 100) + '%;background:' + wcol + '"></i></div>' +
        '<div class="row2" style="justify-content:space-between"><span style="font-size:10px;color:var(--muted)">设备状态 ' + Math.round(fs.wear) +
        '% · 吸引 ' + Math.round(attrOf(f.k)) + ' · 容量 ' + capOf(f.k) + ' · 翻台 ' + cycleOf(f.k).toFixed(1) + 's</span>' +
        ((fs.wear < 100 || fs.broken) && (S.phase === 'open' || S.phase === 'shop') ?
          '<button class="mini gold" data-act="fix" data-k="' + f.k + '">请人代修 ¥25</button>' : '') + '</div></div>';
    }
    $('facList').innerHTML = fh;

    // 建设面板
    var uh = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">晨间可建设 / 升级；设施共 6 类，每类 3 级。' +
      (S.phase === 'open' ? '<b style="color:#fbbf24">营业中不能施工</b>' : '') + '</div>';
    for (i = 0; i < FAC.length; i++) {
      var ff = FAC[i], ffs = S.facs[ff.k], btn;
      if (!isUnlocked(ff)) btn = '<b style="color:var(--muted)">🔒 第 ' + ff.unlock + ' 天解锁</b>';
      else if (ffs.lv >= 3) btn = '<b style="color:var(--gold)">已满级 Lv.3</b>';
      else {
        var cost2 = ffs.lv === 0 ? ff.cost : ff.up[ffs.lv - 1];
        btn = '<button class="mini gold" data-act="fac" data-k="' + ff.k + '">' + (ffs.lv === 0 ? '🏗️ 建造 ¥' + cost2 : '⬆️ Lv.' + (ffs.lv + 1) + ' ¥' + cost2) + '</button>';
      }
      var eff = ffs.lv > 0 ? ('当前 Lv.' + ffs.lv + ' · 吸引 ' + Math.round(attrOf(ff.k)) + ' · 容量 ' + capOf(ff.k) + ' · 翻台 ' + cycleOf(ff.k).toFixed(1) + 's') : ('基础：吸引 ' + ff.attr + ' · 容量 ' + ff.cap + ' · 翻台 ' + ff.cycle + 's');
      uh += '<div class="item"><span><b style="color:var(--soft)">' + ff.icon + ' ' + ff.n + '</b><br>' +
        '<span style="color:var(--muted);font-size:10px">' + eff + '<br>' + ff.note + '</span></span>' + btn + '</div>';
    }
    $('panelUp').innerHTML = uh;

    // 员工面板
    var sh = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">体力随营业消耗，效率 = 0.45 + 0.55 × 体力%；晨间可轮休（+45 体力，当日少 1 人）或培训（¥60，上限 +15）。</div>';
    for (i = 0; i < STAFF.length; i++) {
      var sd = STAFF[i], sst = S.staff[sd.k];
      var workingN = Math.max(0, sst.n - sst.rest);
      var perEff = workingN > 0 ? Math.round(clamp((0.45 + 0.55 * sst.st / sst.cap) * (1 + sst.tr * 0.08), 0, 1.25) * 100) : 0;
      var scol = perEff >= 75 ? 'var(--lime)' : (perEff >= 45 ? '#fde047' : '#f87171');
      sh += '<div class="order" style="margin-bottom:8px">' +
        '<div class="top"><span>' + sd.icon + ' ' + sd.n + ' ×' + sst.n + ' <span style="color:var(--muted);font-weight:400">日薪 ¥' + sd.wage + '/人</span></span>' +
        '<span style="color:' + scol + '">' + (workingN > 0 ? ('在岗效率 ' + perEff + '%') : '无人值守') + '</span></div>' +
        '<div style="font-size:10px;color:var(--muted);margin:3px 0 4px">' + sd.desc + ' · 培训 ' + sst.tr + '/3</div>' +
        '<div class="bar"><i style="width:' + Math.round(sst.st / sst.cap * 100) + '%;background:' + (sst.st / sst.cap < 0.4 ? '#f87171' : '#a3e635') + '"></i></div>' +
        '<div class="row2" style="justify-content:space-between;margin-top:5px">' +
        '<span class="row2"><button class="mini" data-act="staff" data-k="' + sd.k + '" data-d="-1">−</button>' +
        '<span style="font-size:11px">' + sst.n + ' 人' + (sst.rest ? '（轮休 ' + sst.rest + '）' : '') + ' · 体力 ' + Math.round(sst.st) + '/' + sst.cap + '</span>' +
        '<button class="mini" data-act="staff" data-k="' + sd.k + '" data-d="1">+</button></span>' +
        '<span class="row2"><button class="mini" data-act="rest" data-k="' + sd.k + '">轮休+45</button>' +
        '<button class="mini gold" data-act="train" data-k="' + sd.k + '">培训 ¥60</button></span>' +
        '</div></div>';
    }
    $('panelStaff').innerHTML = sh;

    // 研发面板
    var rh = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">研发点 <b style="color:var(--gold)">' + S.rp + '</b>（每日结算按星级获得，3 星 +4）' +
      (S.phase === 'open' ? ' · <b style="color:#fbbf24">营业中不能研发</b>' : '') + '</div>';
    for (i = 0; i < RND.length; i++) {
      var rr = RND[i], own = !!S.rnd[rr.k];
      rh += '<div class="item"><span><b style="color:var(--soft)">' + rr.icon + ' ' + rr.n + '</b><br>' +
        '<span style="color:var(--muted);font-size:10px">' + rr.desc + '</span></span>' +
        (own ? '<b style="color:var(--lime)">已研发</b>' : '<button class="mini gold" data-act="rnd" data-k="' + rr.k + '">💡 ' + rr.rp + ' 点</button>') + '</div>';
    }
    $('panelRnd').innerHTML = rh;

    // 成就面板
    var got = Object.keys(S.achv).length;
    var ah = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">已解锁 ' + got + '/' + ACHV.length +
      ' · 历史最佳 ' + ((window.YG && YG.best(ID)) || 0) + ' · 当前连胜 ' + S.streak + '</div><div id="achv">';
    for (i = 0; i < ACHV.length; i++) ah += '<span class="badge' + (S.achv[ACHV[i].k] ? ' got' : '') + '" title="' + ACHV[i].d + '">' + (S.achv[ACHV[i].k] ? '🏅 ' : '') + ACHV[i].n + '</span>';
    ah += '</div>';
    $('panelAchv').innerHTML = ah;

    var ob = $('openBtn');
    if (ob) {
      ob.textContent = S.phase === 'shop' ? '🔔 开门营业' : S.phase === 'open' ? '营业中…' : S.phase === 'dayend' ? '进入下一日' : '开始经营';
      ob.disabled = S.phase === 'open';
    }
  }
  /* ==================== 3D 场景绘制 ==================== */
  var M = M3D.models;
  var canvas = $('cv'), r = null, glOK = false;
  try { r = new M3D.Renderer(canvas); glOK = !!(r && !r.glError); } catch (e) { glOK = false; }
  function resize() {
    var w = canvas.clientWidth || 900;
    canvas.width = Math.min(1200, Math.round(w * Math.min(2, window.devicePixelRatio || 1)));
    canvas.height = Math.round(canvas.width * 500 / 900);
  }
  window.addEventListener('resize', resize);
  resize();

  var MATS = [[-1.2, -1.2], [1.2, -1.2], [-1.2, 0.1], [1.2, 0.1], [0, -1.2], [0, 0.1], [-1.2, 1.3], [1.2, 1.3], [0, 1.3]];
  var MATCOL = ['#f472b6', '#fbbf24', '#38bdf8', '#a3e635', '#fb923c', '#c084fc'];

  function drawFacility(f, now) {
    var fs = S.facs[f.k], lv = fs.lv;
    r.push(); r.translate(f.x, 0, f.z);
    if (lv <= 0) {
      if (isUnlocked(f)) {
        r.draw('box', { pos: [0, .1, 0], scl: [4.6, .14, 4.4], color: '#2b4a3d' });
        r.push(); r.translate(-1.6, 0, 1.8); M.sign(r, { color: '#4b6b5c' }); r.pop();
      } else {
        r.draw('box', { pos: [0, .1, 0], scl: [4.6, .14, 4.4], color: '#243c33' });
        r.draw('cyl', { pos: [0, .75, 0], scl: [.18, 1.4, .18], color: '#3d5a4d' });
        r.draw('box', { pos: [0, 1.5, 0], scl: [1.3, .62, .12], color: '#33493f' });
      }
      r.pop(); return;
    }
    var c = f.color, broken = fs.broken;
    r.draw('box', { pos: [0, .12, 0], scl: [5.0, .16, 4.6], color: broken ? '#3d3636' : '#35594a' });
    r.draw('box', { pos: [0, .21, 0], scl: [4.4, .08, 4.0], color: broken ? '#4a3c3c' : '#3e6856' });

    if (f.k === 'tramp') {
      var nMat = lv === 1 ? 4 : (lv === 2 ? 6 : 9);
      for (var i = 0; i < nMat; i++) {
        var mx = MATS[i][0], mz = MATS[i][1];
        r.draw('box', { pos: [mx, .36, mz], scl: [1.04, .3, 1.04], color: '#1f2937' });
        r.draw('cyl', { pos: [mx, .53, mz], scl: [.86, .08, .86], color: MATCOL[i % MATCOL.length], emis: .16 });
        r.draw('sphere', { pos: [mx, .62, mz], scl: [.42, .06, .42], color: '#0b1220' });
      }
      for (var s = 0; s < 4; s++) {
        var sx = (s % 2 ? 1 : -1) * 1.95, sz = (s < 2 ? -1 : 1) * 1.8;
        r.draw('cyl', { pos: [sx, .52, sz], scl: [.26, .8, .26], color: '#f59e0b' });
      }
      if (lv >= 2) {
        r.draw('cyl', { pos: [-1.9, 1.5, -1.85], scl: [.13, 2.6, .13], color: '#94a3b8' });
        r.draw('cyl', { pos: [1.9, 1.5, -1.85], scl: [.13, 2.6, .13], color: '#94a3b8' });
        r.draw('box', { pos: [0, 2.72, -1.85], scl: [4.1, .16, .16], color: '#64748b' });
        r.draw('box', { pos: [0, 2.3, -1.85], scl: [2.4, .42, .08], color: '#0f2a1e', emis: .2 });
        r.draw('box', { pos: [0, 2.3, -1.79], scl: [1.7, .14, .04], color: '#fde047', emis: .45 });
      }
      if (lv >= 3) {
        r.draw('box', { pos: [0, 3.02, -1.6], scl: [4.4, .12, 2.2], color: '#f472b6', emis: .22 });
        for (var b = 0; b < 4; b++) r.draw('sphere', { pos: [-1.5 + b * 1.0, 2.76, 1.55], scl: [.22, .22, .22], color: '#fde047', emis: .55 + .25 * Math.sin(now * 4 + b) });
      }
    } else if (f.k === 'snack') {
      r.draw('box', { pos: [0, 1.05, -1.15], scl: [3.3, 2.0, 1.5], color: '#8a4b1f' });
      r.draw('box', { pos: [0, 2.14, -1.15], scl: [3.7, .2, 1.84], color: '#fbbf24' });
      r.draw('box', { pos: [0, 1.55, -1.87], scl: [1.7, .72, .08], color: '#111827' });
      r.draw('box', { pos: [0, 1.6, -1.82], scl: [1.25, .2, .04], color: '#fde047', emis: .45 });
      for (var aa = -1.6; aa <= 1.61; aa += .64) {
        r.draw('box', { pos: [aa, 2.46, .35], scl: [.6, .1, 2.0], color: (Math.round((aa + 1.6) / .64) % 2 ? '#fef3c7' : '#ef4444') });
      }
      r.push(); r.translate(0, 0, .85); M.counter(r, { color: '#b45309' }); r.pop();
      r.draw('box', { pos: [-1.25, .62, .85], scl: [.62, .78, .58], color: '#f97316' });
      r.draw('sphere', { pos: [-1.25, 1.08, .85], scl: [.46, .3, .46], color: '#fef3c7', emis: .2 });
      r.draw('box', { pos: [1.3, .7, .85], scl: [.55, 1.0, .6], color: '#38bdf8' });
      if (lv >= 2) {
        for (var t = 0; t < 2; t++) {
          var tx = t ? 1.55 : -1.65, tz = 1.65;
          r.draw('cyl', { pos: [tx, .62, tz], scl: [.95, .07, .95], color: '#fef3c7' });
          r.draw('cyl', { pos: [tx, .32, tz], scl: [.14, .6, .14], color: '#78350f' });
          r.draw('cyl', { pos: [tx - .42, .38, tz], scl: [.4, .3, .4], color: '#ef4444' });
          r.draw('cyl', { pos: [tx + .42, .38, tz], scl: [.4, .3, .4], color: '#ef4444' });
        }
      }
      if (lv >= 3) {
        r.draw('cyl', { pos: [1.2, 2.75, -1.15], scl: [.5, .9, .5], color: '#fef3c7' });
        r.draw('cone', { pos: [1.2, 3.35, -1.15], scl: [.44, .5, .44], color: '#f472b6', emis: .22 });
        r.draw('sphere', { pos: [1.2, 3.72, -1.15], scl: [.3, .3, .3], color: '#ef4444', emis: .3 });
      }
    } else if (f.k === 'foam') {
      r.draw('box', { pos: [0, .34, 0], scl: [4.0, .5, 3.6], color: '#1d4ed8' });
      r.draw('box', { pos: [0, .5, 0], scl: [3.3, .3, 2.9], color: '#0f2a5c' });
      var fn = 16 + lv * 5;
      var fcols = ['#f472b6', '#fbbf24', '#a3e635', '#38bdf8', '#fb923c', '#c084fc'];
      for (var q = 0; q < fn; q++) {
        var fx = ((q * 37 + lv * 11) % 100) / 100 * 3.0 - 1.5;
        var fz = ((q * 53 + lv * 17) % 100) / 100 * 2.6 - 1.3;
        r.draw('box', { pos: [fx, .62 + ((q * 13) % 3) * .1, fz], scl: [.42, .32, .42], color: fcols[q % fcols.length], ry: q * .7 });
      }
      if (lv >= 2) { r.push(); r.translate(-1.7, 0, -1.25); r.rotateY(.5); M.slide(r, {}); r.pop(); r.draw('box', { pos: [0, .35, 1.35], scl: [3.8, .12, .5], color: '#60a5fa', emis: .12 }); }
      if (lv >= 3) {
        r.draw('cyl', { pos: [-1.8, .95, 1.7], scl: [.14, 1.5, .14], color: '#fde047' });
        r.draw('cyl', { pos: [1.8, .95, 1.7], scl: [.14, 1.5, .14], color: '#fde047' });
        for (var fb = 0; fb < 5; fb++) r.draw('sphere', { pos: [-1.6 + fb * .8, 1.95 + (fb % 2) * .3, 1.7], scl: [.5, .5, .5], color: fcols[(fb + 1) % fcols.length], emis: .18 + .12 * Math.sin(now * 3 + fb) });
      }
    } else if (f.k === 'wall') {
      r.draw('box', { pos: [0, 1.7, -1.35], scl: [4.2, 3.2, .4], color: '#475569' });
      r.draw('box', { pos: [0, 3.36, -1.35], scl: [4.4, .18, .56], color: '#f97316' });
      var hcols = ['#f472b6', '#fbbf24', '#a3e635', '#38bdf8', '#fb923c', '#c084fc'];
      var holds = 10 + lv * 5;
      for (var h = 0; h < holds; h++) {
        var hx = ((h * 29 + 7) % 100) / 100 * 3.6 - 1.8;
        var hy = .55 + ((h * 43 + lv * 9) % 100) / 100 * 2.45;
        r.draw('sphere', { pos: [hx, hy, -1.12], scl: [.28, .24, .14], color: hcols[h % hcols.length], emis: .1 });
      }
      r.draw('box', { pos: [0, .33, .85], scl: [3.8, .24, 1.7], color: '#6d28d9' });
      r.draw('box', { pos: [0, .33, 1.95], scl: [3.8, .18, .5], color: '#7c3aed' });
      if (lv >= 2) {
        r.draw('box', { pos: [-2.08, 1.55, -1.25], scl: [.42, 3.0, .9], color: '#64748b' });
        r.draw('box', { pos: [2.08, 1.55, -1.25], scl: [.42, 3.0, .9], color: '#64748b' });
      }
      if (lv >= 3) {
        r.draw('box', { pos: [0, 3.78, -1.15], scl: [2.9, .46, .14], color: '#fde047', emis: .4 });
        r.push(); r.translate(-2.3, 2.7, -1.2); M.flag(r, { color: '#38bdf8' }); r.pop();
        r.push(); r.translate(2.3, 2.7, -1.2); M.flag(r, { color: '#f472b6' }); r.pop();
      }
    } else if (f.k === 'zipline') {
      var hh = 2.6 + lv * .45;
      r.draw('cyl', { pos: [-2.3, hh / 2 + .1, 0], scl: [.34, hh, .34], color: '#94a3b8' });
      r.draw('cyl', { pos: [2.3, hh / 2 + .1, 0], scl: [.34, hh, .34], color: '#94a3b8' });
      r.draw('box', { pos: [-2.3, hh + .2, 0], scl: [.95, .22, .95], color: '#c084fc' });
      r.draw('box', { pos: [2.3, hh + .2, 0], scl: [.95, .22, .95], color: '#c084fc' });
      r.draw('box', { pos: [0, hh + .16, 0], scl: [4.6, .07, .07], color: '#e2e8f0' });
      var ct = Math.sin(now * .9) * .5 + .5, cxp = -2.0 + ct * 4.0;
      r.draw('box', { pos: [cxp, hh - .05, 0], scl: [.38, .3, .26], color: '#f472b6', emis: .2 });
      r.draw('cyl', { pos: [cxp, hh - .75, 0], scl: [.05, 1.2, .05], color: '#fde047' });
      r.draw('sphere', { pos: [cxp, hh - 1.5, 0], scl: [.42, .42, .42], color: '#fb923c', emis: .12 });
      r.draw('box', { pos: [0, .32, .95], scl: [4.2, .28, 1.6], color: '#1e3a8a' });
      if (lv >= 2) {
        r.draw('box', { pos: [-2.3, .75, .85], scl: [.9, 1.3, .9], color: '#64748b' });
        r.draw('box', { pos: [-2.3, 1.45, .85], scl: [.98, .1, .98], color: '#f59e0b' });
      }
      if (lv >= 3) {
        r.push(); r.translate(-2.3, hh + .75, 0); M.flag(r, { color: '#fde047' }); r.pop();
        r.push(); r.translate(2.3, hh + .75, 0); M.flag(r, { color: '#f472b6' }); r.pop();
        r.draw('cyl', { pos: [0, .095, 0], scl: [4.4, .02, 4.2], color: '#c084fc', emis: .35, alpha: .25 });
      }
    } else if (f.k === 'party') {
      var bh = 2.4 + lv * .35;
      r.push(); r.translate(0, 0, -.35); M.building(r, { color: lv >= 2 ? '#be3a6b' : '#9d2f5c', h: bh }); r.pop();
      r.draw('sphere', { pos: [0, bh + .6, -.35], scl: [.62, .62, .62], color: lv >= 2 ? '#fde047' : '#e5e7eb', emis: .35 + .25 * Math.sin(now * 3) });
      r.draw('box', { pos: [0, .23, 1.15], scl: [1.8, .06, 1.9], color: '#ef4444' });
      var bcols = ['#f472b6', '#fbbf24', '#38bdf8', '#a3e635', '#c084fc', '#fb923c'];
      for (var bb = 0; bb < 4 + lv; bb++) {
        var bx = -1.75 + bb * (3.5 / (3 + lv));
        r.draw('sphere', { pos: [bx, 2.05 + ((bb * 7) % 5) * .14 + Math.sin(now * 2 + bb) * .06, 1.75], scl: [.32, .4, .32], color: bcols[bb % bcols.length], emis: .18 });
        r.draw('cyl', { pos: [bx, 1.55, 1.75], scl: [.02, .8, .02], color: '#e5e7eb', alpha: .6 });
      }
      if (lv >= 3) {
        r.draw('cyl', { pos: [-1.55, 1.25, 2.05], scl: [.16, 2.1, .16], color: '#fde047' });
        r.draw('cyl', { pos: [1.55, 1.25, 2.05], scl: [.16, 2.1, .16], color: '#fde047' });
        r.draw('box', { pos: [0, 2.34, 2.05], scl: [3.3, .22, .22], color: '#fde047', emis: .4 });
      }
    }

    // 招牌与等级灯
    r.push(); r.translate(-2.05, 0, 2.12); M.sign(r, { color: broken ? '#6b7280' : c }); r.pop();
    for (var pp = 0; pp < lv; pp++) r.draw('sphere', { pos: [-2.05 + (pp - (lv - 1) / 2) * .42, 2.42, 2.12], scl: [.2, .2, .2], color: '#fde047', emis: .6 });

    if (broken) {
      var pulse = .5 + .5 * Math.sin(now * 9);
      r.draw('cyl', { pos: [0, .1, 0], scl: [4.9, .02, 4.9], color: '#ef4444', emis: .5, alpha: .18 + pulse * .24 });
      r.draw('cone', { pos: [0, 3.3, 0], scl: [.72, 1.1, .72], color: '#ef4444', emis: .4 + pulse * .5 });
      r.draw('sphere', { pos: [0, 4.05, 0], scl: [.3, .3, .3], color: '#fecaca', emis: .9 });
      r.draw('cyl', { pos: [0, .5, 0], scl: [1.1, .75, 1.1], color: '#f97316', emis: .2, alpha: .4 });
    } else {
      r.draw('cyl', { pos: [0, .085, 0], scl: [5.1, .02, 5.1], color: c, emis: .3, alpha: .2 });
    }
    r.pop();
  }

  function drawStaff(now) {
    var defs = [
      { k: 'guard', c: '#f97316', pos: function () { return [Math.cos(now * .35) * 7.2, Math.sin(now * .35) * 6.2 - .5]; } },
      { k: 'cleaner', c: '#22d3ee', pos: function () { return [Math.sin(now * .55) * 5.2, 10.2 + Math.cos(now * .8) * 1.6]; } },
      { k: 'coach', c: '#e11d48', pos: function () { return [-5.3 + Math.sin(now * .7) * 1.2, 2.2]; } }
    ];
    for (var i = 0; i < defs.length; i++) {
      var d = defs[i], st = S.staff[d.k];
      var shown = Math.min(2, Math.max(0, st.n - st.rest));
      for (var n = 0; n < shown; n++) {
        var p = d.pos();
        var px = p[0] + n * .8, pz = p[1] + (n ? .5 : 0);
        r.push(); r.translate(px, .04, pz);
        r.draw('cyl', { pos: [0, .02, 0], scl: [.48, .02, .48], color: '#04120c', alpha: .35 });
        r.draw('box', { pos: [0, .48, 0], scl: [.34, .62, .28], color: d.c });
        r.draw('sphere', { pos: [0, .95, 0], scl: [.32, .32, .32], color: '#ffd9a8' });
        r.draw('cyl', { pos: [0, 1.1, 0], scl: [.4, .06, .4], color: '#334155' });
        r.pop();
      }
    }
  }

  function drawScene() {
    if (!glOK || !r) return;
    var now = performance.now() / 1000;
    var nightOn = !!(S.rnd.night && S.phase === 'open' && S.dayTime < 24);
    var cx = S.mgr.x * 0.2, cz = S.mgr.z * 0.2;
    r.begin([cx, 23.5, 22 + cz], [cx * 0.5, 0.6, -1 + cz * 0.5], 50, 34, 96);
    r.draw('plane', { pos: [0, -.08, 0], scl: [54, 1, 54], color: nightOn ? '#121d1a' : '#1a2f26' });
    r.draw('box', { pos: [0, 0, 0], scl: [30, .14, 30], color: nightOn ? '#22382f' : '#2f5241' });
    for (var g = -12; g <= 12; g += 4) {
      r.draw('box', { pos: [g, .072, 0], scl: [.05, .012, 29], color: '#3d6853', alpha: .55 });
      r.draw('box', { pos: [0, .072, g], scl: [29, .012, .05], color: '#3d6853', alpha: .55 });
    }
    var pathCol = nightOn ? '#31493f' : '#456a57';
    r.draw('box', { pos: [0, .08, 10.2], scl: [3.4, .03, 8.6], color: pathCol });
    r.draw('box', { pos: [0, .08, 3.4], scl: [21, .03, 1.9], color: pathCol });
    for (var pi = 0; pi < FAC.length; pi++) {
      var pf = FAC[pi]; if (S.facs[pf.k].lv <= 0) continue;
      var pdx = pf.x, pdz = (pf.z + 2.7) - 3.8, plen = Math.hypot(pdx, pdz);
      if (plen > 1.5) {
        r.push(); r.translate(pdx / 2, .082, 3.8 + pdz / 2); r.rotateY(Math.atan2(pdx, pdz));
        r.draw('box', { pos: [0, 0, 0], scl: [1.6, .03, plen], color: pathCol });
        r.pop();
      }
    }
    r.draw('box', { pos: [-14.7, .58, 0], scl: [.28, 1.0, 29.4], color: '#3a5f4d' });
    r.draw('box', { pos: [14.7, .58, 0], scl: [.28, 1.0, 29.4], color: '#3a5f4d' });
    r.draw('box', { pos: [0, .58, -14.7], scl: [29.4, 1.0, .28], color: '#3a5f4d' });
    r.draw('box', { pos: [-8.6, .58, 14.7], scl: [12.2, 1.0, .28], color: '#3a5f4d' });
    r.draw('box', { pos: [8.6, .58, 14.7], scl: [12.2, 1.0, .28], color: '#3a5f4d' });
    var trim = nightOn ? '#fde047' : '#a3e635';
    r.draw('box', { pos: [-14.7, 1.12, 0], scl: [.36, .1, 29.4], color: trim, emis: .22 });
    r.draw('box', { pos: [14.7, 1.12, 0], scl: [.36, .1, 29.4], color: trim, emis: .22 });
    r.draw('box', { pos: [0, 1.12, -14.7], scl: [29.4, .1, .36], color: trim, emis: .22 });
    r.draw('box', { pos: [-2.6, 1.65, 14.7], scl: [.42, 3.3, .42], color: '#f472b6' });
    r.draw('box', { pos: [2.6, 1.65, 14.7], scl: [.42, 3.3, .42], color: '#f472b6' });
    r.draw('box', { pos: [0, 3.42, 14.7], scl: [6.0, .55, .5], color: '#fbbf24', emis: .32 });
    r.draw('sphere', { pos: [0, 3.95, 14.7], scl: [.8, .8, .8], color: '#f472b6', emis: .4 });
    r.push(); r.translate(-2.0, 2.55, 14.5); M.flag(r, { color: '#60a5fa' }); r.pop();
    r.push(); r.translate(2.0, 2.55, 14.5); M.flag(r, { color: '#fde047' }); r.pop();
    var trees = [[-12.6, -11.6], [12.6, -11.6], [-13.2, 11.2], [13.2, 11.2], [-5.0, 12.2], [5.0, 12.2]];
    for (var ti = 0; ti < trees.length; ti++) { r.push(); r.translate(trees[ti][0], .05, trees[ti][1]); M.tree(r, {}); r.pop(); }
    var lamps = [[-5.2, 4.6], [5.2, 4.6], [-4.6, -5.2], [4.6, -5.2], [-1.9, 12.0], [1.9, 12.0]];
    for (var li = 0; li < lamps.length; li++) {
      r.push(); r.translate(lamps[li][0], 0, lamps[li][1]); M.lamp(r, { color: nightOn ? '#ffe9a8' : '#cfd8d2' }); r.pop();
    }
    if (nightOn) {
      for (li = 0; li < lamps.length; li++) r.draw('sphere', { pos: [lamps[li][0], 2.5, lamps[li][1]], scl: [2.8, 2.4, 2.8], color: '#fde68a', emis: .4, alpha: .13 });
    }

    // 前台
    r.push(); r.translate(0, 0, DESK_Z);
    r.draw('box', { pos: [0, .2, -.3], scl: [6.6, .26, 3.4], color: '#37604c' });
    r.draw('box', { pos: [0, 1.15, -1.3], scl: [5.8, 2.2, .28], color: '#7c4a2d' });
    r.draw('box', { pos: [0, 2.4, -1.3], scl: [6.3, .34, .48], color: '#fbbf24', emis: .3 });
    r.draw('box', { pos: [0, 1.85, -1.12], scl: [2.0, .9, .1], color: '#0f2a1e', emis: .15 });
    r.draw('box', { pos: [0, 1.9, -1.05], scl: [1.5, .26, .04], color: '#fde047', emis: .5 });
    for (var aa = 0; aa < 6; aa++) {
      r.draw('box', { pos: [-2.4 + aa * .96, 2.86, .2], scl: [.9, .12, 2.7], color: aa % 2 ? '#fef3c7' : '#f472b6' });
    }
    r.push(); r.translate(-1.5, 0, .55); M.counter(r, { color: '#2f6a4a' }); r.pop();
    r.push(); r.translate(1.5, 0, .55); M.counter(r, { color: '#2f6a4a' }); r.pop();
    r.push(); r.translate(-2.75, 0, .95); M.sign(r, { color: '#f472b6' }); r.pop();
    r.pop();

    for (var f2 = 0; f2 < FAC.length; f2++) drawFacility(FAC[f2], now);
    drawStaff(now);

    // 客人
    var gs = S.guests;
    for (var gi = 0; gi < gs.length; gi++) {
      var g2 = gs[gi], gx = g2.x, gz = g2.z, bounce = 0;
      if (g2.state === 'play') {
        var pf2 = facDef(g2.fac), pfs = S.facs[g2.fac], idx = -1;
        for (var k2 = 0; k2 < pfs.playing.length; k2++) if (pfs.playing[k2].g === g2) { idx = k2; break; }
        if (idx >= 0) { var rp2 = ringPos(pf2.x, pf2.z, idx, 1.72); gx = rp2[0]; gz = rp2[1]; }
        bounce = Math.abs(Math.sin(now * 6.5 + g2.seed * 5)) * (g2.fac === 'tramp' ? 1.15 : 0.55);
      } else {
        bounce = Math.abs(Math.sin(now * 8 + g2.seed * 5)) * 0.1;
      }
      r.push(); r.translate(gx, 0, gz);
      if (g2.state !== 'play') r.draw('cyl', { pos: [0, .03, 0], scl: [.5, .02, .5], color: '#04120c', alpha: .32 });
      r.push(); r.translate(0, bounce, 0);
      r.draw('box', { pos: [0, .46, 0], scl: [.36, .6, .28], color: g2.color });
      r.draw('sphere', { pos: [0, .93, 0], scl: [.34, .34, .34], color: '#ffd9a8' });
      r.pop(); r.pop();
    }

    // 垃圾
    var litter = Math.min(9, Math.floor(S.dirt / 11));
    for (var l = 0; l < litter; l++) {
      var lx = ((l * 53) % 100) / 100 * 24 - 12, lz = ((l * 71 + 13) % 100) / 100 * 22 - 7;
      r.draw('box', { pos: [lx, .14, lz], scl: [.26, .08, .18], color: ['#f472b6', '#fbbf24', '#e5e7eb'][l % 3], ry: l * .8 });
    }
    // 门前偶尔的等客
    if (S.phase === 'open' && S.guests.length === 0 && S.dayTime > 20) {
      r.draw('sphere', { pos: [0, 4.3, 14.7], scl: [.5 + Math.sin(now * 5) * .08, .5, .5], color: '#fde047', emis: .5 });
    }

    // 经理
    var m = S.mgr;
    var bob = m.walk > 0 ? Math.abs(Math.sin(m.walk * 1.2)) * .1 : 0;
    r.push(); r.translate(m.x, .05 + bob, m.z); r.rotateY(m.dir);
    M.character(r, { color: '#fbbf24', hair: '#1f2937' });
    r.pop();
    var near = nearestInteract();
    if (near) {
      var pu = .5 + .5 * Math.sin(now * 6);
      r.draw('cyl', { pos: [near.x, .095, near.z], scl: [5.4 + pu * .5, .02, 5.4 + pu * .5], color: '#fde047', emis: .5, alpha: .16 + pu * .14 });
      r.draw('cone', { pos: [near.x, 3.9 + pu * .22, near.z], scl: [.5, .8, .5], rx: Math.PI, color: '#fde047', emis: .65 });
    }

    // 雨
    if (S.phase === 'open' && S.weather && S.weather.rain) {
      var cnt = S.weather.w === '暴雨' ? 40 : 24;
      for (var rn = 0; rn < cnt; rn++) {
        var rx = ((rn * 7.31) % 28) - 14, rz = ((rn * 13.17) % 28) - 14;
        var ry = 9 - ((now * (7 + rn % 4) + rn * 1.7) % 9);
        r.draw('box', { pos: [rx, ry, rz], scl: [.035, .7, .035], color: '#93c5fd', emis: .5, alpha: .5 });
      }
    }
  }
  /* ==================== 输入与主循环 ==================== */
  var keys = {};
  var last = performance.now();
  function frame(now) {
    var dt = Math.min(.06, (now - last) / 1000); last = now;
    update(dt); drawScene();
    requestAnimationFrame(frame);
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t) return;
    if (t.id === 'ovAgain') { overlayAction(); return; }
    if (t.id === 'newBtn') { startNew(); return; }
    if (t.id === 'speedBtn') {
      S.speed = S.speed === 1 ? 2 : 1;
      t.textContent = '⏩ ' + S.speed + '× 速度';
      sfx('click');
      return;
    }
    if (t.id === 'soundBtn') {
      var on = YG.toggleSound(); t.textContent = on ? '🔊 音效开' : '🔇 音效关';
      return;
    }
    if (t.id === 'openBtn') {
      if (S.phase === 'shop') openShop();
      else if (S.phase === 'idle' || S.phase === 'dayend' || S.phase === 'over' || S.phase === 'win') overlayAction();
      return;
    }
    var btn = t.closest ? t.closest('button[data-act]') : null;
    if (!btn) return;
    var act = btn.getAttribute('data-act');
    if (act === 'price') adjustPrice(btn.getAttribute('data-k'), Number(btn.getAttribute('data-d')));
    else if (act === 'open') { if (S.phase === 'shop') openShop(); }
    else if (act === 'fac') buyFac(btn.getAttribute('data-k'));
    else if (act === 'staff') hireStaff(btn.getAttribute('data-k'), Number(btn.getAttribute('data-d')));
    else if (act === 'rest') restStaff(btn.getAttribute('data-k'));
    else if (act === 'train') trainStaff(btn.getAttribute('data-k'));
    else if (act === 'rnd') buyRnd(btn.getAttribute('data-k'));
    else if (act === 'fix') remoteFix(btn.getAttribute('data-k'));
  });

  Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (b) {
    b.addEventListener('click', function () {
      Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      ['up', 'staff', 'rnd', 'achv'].forEach(function (k) {
        $('panel' + k.charAt(0).toUpperCase() + k.slice(1)).classList.toggle('hidden', k !== b.getAttribute('data-tab'));
      });
    });
  });

  window.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].indexOf(k) >= 0) e.preventDefault();
    if (k === 'e' || k === ' ') { if (!e.repeat) interact(); return; }
    if (k === 'enter') {
      if (!$('overlay').classList.contains('hidden')) { overlayAction(); return; }
      if (S.phase === 'shop') openShop();
      return;
    }
    keys[k] = true;
  });
  window.addEventListener('keyup', function (e) {
    keys[(e.key || '').toLowerCase()] = false;
  });
  window.addEventListener('blur', function () { keys = {}; });

  Array.prototype.forEach.call(document.querySelectorAll('.dpad[data-dir]'), function (b) {
    var dir = b.getAttribute('data-dir');
    var down = function (ev) { if (ev.cancelable) ev.preventDefault(); keys[dir] = true; };
    var up = function (ev) { if (ev.cancelable) ev.preventDefault(); keys[dir] = false; };
    b.addEventListener('pointerdown', down);
    b.addEventListener('pointerup', up);
    b.addEventListener('pointerleave', up);
    b.addEventListener('pointercancel', up);
  });
  $('mAct').addEventListener('click', function () { interact(); });

  if (window.YG) $('best').textContent = YG.best(ID) || '--';
  renderUI();
  requestAnimationFrame(frame);
})();
