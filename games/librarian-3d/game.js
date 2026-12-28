/* 玉国藏书阁 · 典籍流转与修复：读者分流 / 四库编目 / 朱印借阅 / 古籍修复 / 12 日经营 */
(function () {
  'use strict';
  var ID = 'librarian-3d';
  var $ = function (id) { return document.getElementById(id); };
  var DAYS = 12, ACH_KEY = 'yuconfin_ach_' + ID, SAVE_KEY = 'yuconfin_run_' + ID;

  var LIBS = [
    { k: 'jing', n: '经库', i: '📜', c: '#f4c95d' },
    { k: 'shi', n: '史库', i: '📔', c: '#7dd3fc' },
    { k: 'zi', n: '子库', i: '📗', c: '#a3e635' },
    { k: 'ji', n: '集库', i: '📕', c: '#f472b6' }
  ];
  var TITLES = ['周易正义', '尚书注疏', '春秋左传', '史记集解', '汉书地理志', '资治通鉴', '道德经注', '庄子内篇', '墨子兼爱', '韩非子说林', '楚辞章句', '文选赋卷', '杜工部集', '东坡乐府', '山海经图', '水经注疏', '齐民要术', '天工开物'];
  var MATS = [
    { k: 'paper', n: '楮皮纸', i: '📄', base: 8 },
    { k: 'glue', n: '浆糊', i: '🫙', base: 6 },
    { k: 'camphor', n: '樟脑', i: '🌿', base: 10 },
    { k: 'case', n: '函套', i: '📦', base: 14 }
  ];
  var DAMAGES = [
    { k: 'worm', n: '虫蛀', i: '🐛', tool: 'paper', tip: '用楮皮纸补洞' },
    { k: 'water', n: '水渍', i: '💧', tool: 'glue', tip: '用浆糊托裱' },
    { k: 'mold', n: '霉斑', i: '🍄', tool: 'camphor', tip: '用樟脑驱霉' },
    { k: 'loose', n: '散页', i: '📑', tool: 'case', tip: '用函套装帧' }
  ];
  var READERS = [
    { k: 'student', n: '赶考学子', i: '🎓', pat: 36, pay: 16, rep: 2 },
    { k: 'scholar', n: '修史太史', i: '📖', pat: 30, pay: 24, rep: 3 },
    { k: 'collector', n: '孤本藏家', i: '🧐', pat: 26, pay: 38, rep: 4 },
    { k: 'child', n: '听书孩童', i: '🧒', pat: 42, pay: 10, rep: 2 }
  ];
  var EVENTS = [
    { n: '晴', i: '☀️', flow: 1.0, price: 1.0, dmg: 1, hint: '阅览常日' },
    { n: '梅雨', i: '🌧️', flow: .85, price: .85, dmg: 2.2, hint: '霉斑暴增，樟脑宜囤' },
    { n: '科举', i: '🏮', flow: 1.65, price: 1.15, dmg: 1, hint: '学子潮，借还吞吐吃紧' },
    { n: '书蠹', i: '🐛', flow: .95, price: 1.2, dmg: 2.4, hint: '虫蛀暴增，修复优先' }
  ];
  var UPGRADES = [
    { k: 'shelf', n: '扩架', i: '🗄️', d: '每库容量 +3', max: 3, cost: [90, 175, 275] },
    { k: 'repair', n: '修复台', i: '🖌️', d: '修复步骤 −1，善本率提升', max: 3, cost: [105, 195, 300] },
    { k: 'tea', n: '茶座候读区', i: '🍵', d: '读者耐心 +25%', max: 2, cost: [95, 185] },
    { k: 'index', n: '索引牌', i: '🗂️', d: '找书更快，朱印金区扩大', max: 3, cost: [85, 165, 260] },
    { k: 'lamp', n: '铜灯照明', i: '🕯️', d: '声望增益 +10% / 级', max: 2, cost: [100, 190] }
  ];
  var RESEARCH = [
    { k: 'binding', n: '善本装帧', i: '📘', d: '善本售价 +25%', cost: 130, day: 2 },
    { k: 'catalog', n: '活字目录', i: '🔤', d: '编目正确额外 +6 分', cost: 145, day: 3 },
    { k: 'camphor', n: '防潮樟柜', i: '🌿', d: '每日霉斑/虫蛀事件减半', cost: 180, day: 5 },
    { k: 'copy', n: '孤本摹本', i: '🖋️', d: '解锁「内阁修典」善本委托', cost: 240, day: 8 }
  ];
  var STAFF = [
    { k: 'copy', n: '誊抄员 · 沈墨', i: '✍️', d: '自动编目归架，疲劳需轮休', wage: 26, cost: 115 },
    { k: 'guide', n: '引座童 · 阿竹', i: '🧒', d: '读者耐心 +30%', wage: 22, cost: 95 },
    { k: 'mender', n: '裱画师 · 顾三', i: '🖌️', d: '修复金区扩大，消耗 −1', wage: 34, cost: 150 }
  ];
  var ACHV = [
    { k: 'open', n: '开阁大吉', d: '完成第 1 个运营日' },
    { k: 'stamp', n: '首印不歪', d: '首次盖章命中朱印金区' },
    { k: 'sort5', n: '四库无误', d: '连续 5 次编目归库正确' },
    { k: 'mend', n: '妙手补卷', d: '修复 5 部受损古籍' },
    { k: 'good3', n: '善本三连', d: '连续修复 3 部善本' },
    { k: 'rain', n: '梅雨护卷', d: '梅雨日采购 ≥8 份耗材' },
    { k: 'staff', n: '阁中有人', d: '雇佣 ≥2 名员工' },
    { k: 'rep60', n: '天下藏书', d: '声望达到 60' },
    { k: 'day8', n: '百年名阁', d: '完成第 8 个运营日' },
    { k: 'boss', n: '内阁金匾', d: '完成第 12 日内阁修典大考' }
  ];
  var CNAMES = ['李秀才', '王太史', '赵藏家', '孙小童', '周举人', '吴博士', '郑书吏', '冯道长', '陈学士', '褚抄手'];

  var S = null, raf = 0, last = 0, tab = 'desk', toastT = 0, uiT = 0;
  var cv, ctx, parts = [], floats = [], readers = [];

  function sfx(k) {
    try {
      if (k === 'good') YG.good();
      else if (k === 'bad') YG.bad();
      else if (k === 'coin') { YG.tone(880, .08, 'sine', .06); setTimeout(function () { YG.tone(1175, .14, 'sine', .05); }, 65); }
      else if (k === 'bell') { YG.tone(523, .18, 'triangle', .07); setTimeout(function () { YG.tone(784, .28, 'triangle', .06); }, 110); }
      else YG.click();
    } catch (e) {}
  }
  function toast(t) {
    var el = $('toast'); if (!el) return;
    el.textContent = t; el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('show'); }, 1900);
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
  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function lib(k) { return LIBS.filter(function (x) { return x.k === k; })[0]; }
  function mat(k) { return MATS.filter(function (x) { return x.k === k; })[0]; }
  function dmg(k) { return DAMAGES.filter(function (x) { return x.k === k; })[0]; }
  function shelfCap() { return 4 + S.up.shelf * 3; }
  function stampZone() { return .13 + S.up.index * .035 + (S.staff.mender ? .03 : 0); }
  function priceOf(k) { return Math.max(2, Math.round(mat(k).base * S.prices[k])); }
  function repTarget(d) { return d <= 2 ? [20, 28][d - 1] : Math.min(100, 28 + (d - 2) * 9); }
  function dailyRent() { return 55 + S.day * 10; }
  function wages() { return (S.staff.copy ? 26 : 0) + (S.staff.guide ? 22 : 0) + (S.staff.mender ? 34 : 0); }

  function freshState(ach) {
    return {
      day: 1, cash: 300, rep: 20, score: 0, speed: 1, phase: 'market',
      inv: { paper: 5, glue: 4, camphor: 3, case: 2 },
      prices: { paper: 1, glue: 1, camphor: 1, case: 1 },
      up: { shelf: 0, repair: 0, tea: 0, index: 0, lamp: 0 },
      research: {}, staff: { copy: 0, guide: 0, mender: 0 },
      fatigue: { copy: 0, guide: 0, mender: 0 },
      shelves: { jing: [], shi: [], zi: [], ji: [] },
      pending: [], readers: [], task: null, ach: ach || {}, logs: [],
      sortStreak: 0, goodStreak: 0, fixed: 0, dayRev: 0, dayServed: 0, dayFail: 0,
      dayLeft: 72, dayEvent: EVENTS[0], buyToday: 0, spawnT: 2.5, pendingT: 6, achHint: ''
    };
  }
  function saveRun() {
    try {
      var d = { day: S.day, cash: S.cash, rep: S.rep, inv: S.inv, up: S.up, research: S.research,
        staff: S.staff, fatigue: S.fatigue, shelves: S.shelves, pending: S.pending,
        sortStreak: S.sortStreak, goodStreak: S.goodStreak, fixed: S.fixed };
      localStorage.setItem(SAVE_KEY, JSON.stringify(d));
    } catch (e) {}
  }
  function newBook(quality, dmgk, title) {
    return { id: Math.random().toString(36).slice(2, 7), t: title || pick(TITLES),
      lib: pick(LIBS).k, q: quality || 'normal', dmg: dmgk || null,
      need: dmgk ? Math.max(2, 4 - S.up.repair) : 0, done: 0 };
  }
  function makeReader(force) {
    var type = force || pick(READERS);
    var need = force ? 'repair' : pick(['borrow', 'return', 'consult', 'repair']);
    var pat = type.pat * (1 + S.up.tea * .25) * (S.staff.guide ? 1.3 : 1);
    return { id: Math.random().toString(36).slice(2, 7), type: type.k, name: pick(CNAMES),
      need: need, pat: pat, maxPat: pat, pay: type.pay, rep: type.rep };
  }
  function spawnPending() {
    if (S.pending.length >= 6) return;
    var ev = S.dayEvent;
    var moldRate = ev.dmg * (S.research.camphor ? .5 : 1);
    var dmgk = Math.random() < Math.min(.65, .14 * moldRate) ? (ev.n === '梅雨' ? 'mold' : (ev.n === '书蠹' ? 'worm' : pick(DAMAGES).k)) : null;
    S.pending.push(newBook('normal', dmgk));
  }
  function startDay(keep) {
    var ev = EVENTS[S.day <= 2 ? 0 : (S.day + Math.floor(Math.random() * 2)) % 4];
    S.dayEvent = ev; S.prices = {};
    MATS.forEach(function (m) { S.prices[m.k] = ev.price * rand(.72, 1.38); });
    S.dayLeft = 72; S.dayRev = 0; S.dayServed = 0; S.dayFail = 0; S.buyToday = 0;
    S.readers = []; S.task = null; S.spawnT = 2; S.pendingT = 5;
    if (!keep) {
      S.pending = [newBook(), newBook(), newBook()];
      Object.keys(S.shelves).forEach(function (k) { S.shelves[k] = []; });
      LIBS.forEach(function (l) { S.shelves[l.k].push(newBook('normal')); });
      log('── 第 ' + S.day + ' 日 · ' + ev.i + ev.n + '（' + ev.hint + '）──');
    }
    if (S.day === 12) {
      // 内阁修典大考：三部钦定善本
      for (var i = 0; i < 3; i++) {
        var b = newBook('good', pick(DAMAGES).k, ['钦定四库总目', '玉国舆图志', '历代礼乐考'][i]);
        b.lib = LIBS[i].k; b.need = 3; b.done = 0; b.boss = true;
        S.pending.push(b);
      }
      S.readers.push(makeReader({ k: 'scholar', n: '内阁大学士', pat: 90, pay: 50, rep: 5 }));
    }
    S.phase = 'work'; closeOverlay(); renderAll();
  }
  function showOverlay(title, text, btn) {
    $('ovTitle').textContent = title; $('ovText').textContent = text;
    $('ovAgain').textContent = btn || '继续'; $('overlay').classList.remove('hidden');
  }
  function closeOverlay() { $('overlay').classList.add('hidden'); }
  function endRun(win, text) {
    S.phase = win ? 'win' : 'over';
    if (window.YG) YG.best(ID, S.score);
    $('best').textContent = window.YG ? (YG.best(ID) || '--') : S.score;
    showOverlay(win ? '🏛 天下珍藏' : '本局结束', text, win ? '再开一局' : '重开本日');
  }
  function overlayAction() {
    if (!S || S.phase === 'intro') {
      if (S && S.day > 1) startDay(false); else newRun();
      return;
    }
    if (S.phase === 'dayend') { startDay(false); return; }
    if (S.phase === 'over') {
      S.score = Math.max(0, S.score - 30);
      if (S.cash < 100) S.cash = 100;
      if (S.rep < 18) S.rep = 18;
      saveRun(); startDay(false); return;
    }
    newRun();
  }
  function floatTxt(x, y, t, c) { floats.push({ x: x, y: y, t: t, c: c || '#f4c95d', life: 1.3 }); }
  function burst(x, y, col, n) {
    for (var i = 0; i < (n || 10); i++) {
      var a = Math.random() * 6.28, sp = rand(25, 120);
      parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 25, c: col, life: rand(.4, .9), s: rand(2, 5) });
    }
  }
  function newRun() { S = freshState(loadAch()); saveRun(); startDay(false); }
  function resumeOrNew() {
    S = freshState(loadAch());
    try {
      var d = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
      if (d && d.day >= 1 && d.day <= DAYS) {
        S.day = d.day; S.cash = d.cash; S.rep = d.rep; S.inv = d.inv || S.inv;
        S.up = d.up || S.up; S.research = d.research || {}; S.staff = d.staff || S.staff;
        S.fatigue = d.fatigue || S.fatigue; S.shelves = d.shelves || S.shelves;
        S.pending = d.pending || S.pending; S.sortStreak = d.sortStreak || 0;
        S.goodStreak = d.goodStreak || 0; S.fixed = d.fixed || 0;
      }
    } catch (e) {}
    $('score').textContent = '0';
    $('best').textContent = window.YG ? (YG.best(ID) || '--') : '--';
    S.phase = 'intro';
    showOverlay('玉国藏书阁 · 第 ' + S.day + ' 日',
      '读者排队分流 → 四库编目上架 → 朱印借阅 → 古籍修复 → 日结升级。12 日后迎接「内阁修典大考」！',
      S.day > 1 ? '继续第 ' + S.day + ' 日' : '开阁迎客');
  }

  /* ==================== 读者服务 / 编目 / 修复 ==================== */
  function serveReader(id) {
    var r = S.readers.filter(function (x) { return x.id === id; })[0];
    if (!r) return;
    S.readers = S.readers.filter(function (x) { return x.id !== id; });
    S.dayServed++;
    if (r.need === 'return') {
      var b = newBook('normal', Math.random() < .25 ? pick(DAMAGES).k : null);
      S.pending.push(b);
      S.cash += 6; S.dayRev += 6; S.rep = Math.min(100, S.rep + 1);
      addScore(10); toast('📥 归还登记完成，待编目 1 册'); sfx('click');
    } else if (r.need === 'consult') {
      var pay = Math.round(r.pay * (1 + S.up.lamp * .1));
      S.cash += pay; S.dayRev += pay; S.rep = Math.min(100, S.rep + r.rep);
      addScore(14 + r.rep * 2); toast('🍵 安排阅览座位 +¥' + pay);
      floatTxt(470, 220, '阅览 +¥' + pay, '#7dd3fc'); burst(470, 220, '#7dd3fc', 10); sfx('coin');
    } else if (r.need === 'borrow') {
      var find = null;
      for (var lk in S.shelves) {
        var f = S.shelves[lk].filter(function (x) { return !x.dmg && x.q !== 'bad'; })[0];
        if (f) { find = { lk: lk, b: f }; break; }
      }
      if (!find) {
        S.rep = Math.max(0, S.rep - 2); S.dayFail++; addScore(-8);
        toast('架上无完好典藏，读者失望离去'); sfx('bad');
      } else {
        S.shelves[find.lk] = S.shelves[find.lk].filter(function (x) { return x !== find.b; });
        S.task = { kind: 'stamp', reader: r, book: find.b, pos: .1, dir: 1, speed: 1.25 + S.day * .04, t: 0 };
        sfx('click'); toast('🖋 盖章时机：游标落进朱印金区');
      }
    } else if (r.need === 'repair') {
      var need = S.pending.filter(function (x) { return x.dmg; })[0];
      if (!need) { S.cash += Math.round(r.pay * .5); S.dayRev += Math.round(r.pay * .5); addScore(10); toast('暂无损卷，改为查阅咨询'); sfx('click'); }
      else {
        S.pending = S.pending.filter(function (x) { return x !== need; });
        S.task = { kind: 'repair', reader: r, book: need, pos: .1, dir: 1, speed: 1.05 + S.day * .04, t: 0, tool: '' };
        sfx('click'); toast('🖌 先选对修复工具，再点画面完成修复');
      }
    }
    if (S.rep >= 60) ach('rep60');
    saveRun(); renderAll();
  }
  function finishTask(gold) {
    var t = S.task; if (!t) return;
    if (t.kind === 'stamp') {
      var pay = Math.round(t.reader.pay * (t.book.q === 'good' ? 1.5 : 1) * (gold ? 1.2 : 1));
      S.cash += pay; S.dayRev += pay;
      S.rep = Math.min(100, S.rep + (gold ? 3 : 1) * (1 + S.up.lamp * .1));
      if (gold) { ach('stamp'); addScore(28); floatTxt(470, 220, '朱印精准 +¥' + pay, '#f4c95d'); burst(470, 220, '#f4c95d', 14); sfx('bell'); }
      else {
        if (Math.random() < .25) { t.book.dmg = 'water'; t.book.need = 2; t.book.done = 0; S.pending.push(t.book); toast('印泥蹭花书页，转入修复堆'); }
        addScore(12); floatTxt(470, 220, '借出 +¥' + pay, '#a3e635'); sfx('coin');
      }
      log('借出《' + t.book.t + '》→ +¥' + pay + (gold ? '（朱印精准）' : ''));
    } else if (t.kind === 'repair') {
      if (!t.tool) { toast('请先在右侧选择修复工具'); return; }
      var d = dmg(t.book.dmg);
      if (t.tool !== d.tool) {
        S.rep = Math.max(0, S.rep - 2); S.dayFail++; addScore(-6);
        toast('工具用错！' + d.n + '应' + d.tip + '，口碑 −2'); sfx('bad');
        S.pending.push(t.book); S.task = null; renderAll(); return;
      }
      S.fixed++;
      var costNeed = S.staff.mender ? 1 : 1;
      (S.inv[t.tool] > costNeed ? S.inv[t.tool] -= costNeed : S.inv[t.tool] = 0);
      t.book.dmg = null; t.book.q = gold ? 'good' : 'normal';
      if (S.research.binding && t.book.q === 'good') { /* 善本售价加成在结算兑现 */ }
      var pay = Math.round(t.reader.pay * (gold ? 1.7 : 1.25) * (t.book.boss ? 2.2 : 1));
      S.cash += pay; S.dayRev += pay;
      S.rep = Math.min(100, S.rep + (gold ? 4 : 2) * (1 + S.up.lamp * .1));
      if (gold) { S.goodStreak++; if (S.goodStreak >= 3) ach('good3'); }
      else S.goodStreak = 0;
      if (S.fixed >= 5) ach('mend');
      addScore((gold ? 36 : 20) + (t.book.boss ? 30 : 0));
      floatTxt(470, 220, (gold ? '✨善本 ' : '修复 ') + '《' + t.book.t + '》+¥' + pay, gold ? '#f4c95d' : '#a3e635');
      burst(470, 220, gold ? '#f4c95d' : '#a3e635', 18); sfx(gold ? 'bell' : 'good');
      log('修复《' + t.book.t + '》→ ' + (gold ? '善本 ✨' : '完好') + '，+¥' + pay);
      if (t.book.boss) {
        var left = S.pending.filter(function (x) { return x.boss; }).length;
        if (left === 0) { ach('boss'); addScore(700); winGame(); return; }
      }
    }
    S.task = null; saveRun(); renderAll();
  }
  function hitTask() {
    var t = S.task; if (!t || S.phase !== 'work') return;
    if (t.kind === 'repair' && !t.tool) { toast('先选修复工具'); return; }
    var z = t.kind === 'stamp' ? stampZone() : (.15 + S.up.repair * .03 + (S.staff.mender ? .05 : 0));
    finishTask(Math.abs(t.pos - .5) <= z);
  }
  function taskTick(dt) {
    var t = S.task; if (!t || (t.kind === 'repair' && !t.tool)) return;
    t.t += dt;
    t.pos += t.dir * t.speed * dt;
    if (t.pos > .94) { t.pos = .94; t.dir = -1; }
    if (t.pos < .06) { t.pos = .06; t.dir = 1; }
    if (t.t > 5.2) finishTask(false);
  }
  function shelveBook(idx, k) {
    var b = S.pending[idx]; if (!b) return;
    if (b.dmg) { toast('《' + b.t + '》有' + dmg(b.dmg).n + '，须先接修复委托，不可直接上架'); sfx('bad'); return; }
    if (S.shelves[k].length >= shelfCap()) { toast(lib(k).n + '已满，先扩架'); sfx('bad'); return; }
    if (b.lib === k) {
      S.pending.splice(idx, 1); S.shelves[k].push(b);
      S.sortStreak++; addScore(10 + (S.research.catalog ? 6 : 0));
      if (S.sortStreak >= 5) ach('sort5');
      toast('📚 《' + b.t + '》归位 ' + lib(k).n + ' ✓'); sfx('good');
      if (b.boss) {
        var left = S.pending.filter(function (x) { return x.boss; }).length;
        if (left === 0) { ach('boss'); addScore(700); winGame(); return; }
      }
    } else {
      S.sortStreak = 0; S.rep = Math.max(0, S.rep - 1); addScore(-3);
      toast('归错库了！《' + b.t + '》应入 ' + lib(b.lib).n + '，检索耗时增加'); sfx('bad');
    }
    saveRun(); renderAll();
  }
  function autoShelve() {
    if (!S.staff.copy) return;
    for (var i = 0; i < S.pending.length; i++) {
      var b = S.pending[i];
      if (!b.dmg && !b.boss && S.shelves[b.lib].length < shelfCap()) {
        S.pending.splice(i, 1); S.shelves[b.lib].push(b);
        addScore(6); log('誊抄员自动归架《' + b.t + '》'); break;
      }
    }
  }
  function buy(k, n) {
    var p = priceOf(k), c = p * n;
    if (S.cash < c) { toast('现金不足'); sfx('bad'); return; }
    S.cash -= c; S.inv[k] = (S.inv[k] || 0) + n; S.buyToday += n;
    sfx('coin'); floatTxt(100 + MATS.findIndex(function (m) { return m.k === k; }) * 80, 130, '−¥' + c, '#f87171');
    if (S.dayEvent.n === '梅雨' && S.buyToday >= 8) ach('rain');
    renderAll();
  }
  function doUpgrade(k) {
    var u = UPGRADES.filter(function (x) { return x.k === k; })[0];
    if (!u || S.up[k] >= u.max) return;
    var c = u.cost[S.up[k]];
    if (S.cash < c) { toast('现金不足'); sfx('bad'); return; }
    S.cash -= c; S.up[k]++; addScore(20); sfx('bell'); log('升级「' + u.n + '」→ Lv.' + S.up[k]); toast('🔧 ' + u.n + ' Lv.' + S.up[k]);
    saveRun(); renderAll();
  }
  function doResearch(k) {
    var r = RESEARCH.filter(function (x) { return x.k === k; })[0];
    if (!r || S.research[k] || S.day < r.day || S.cash < r.cost) { toast('条件不足'); sfx('bad'); return; }
    S.cash -= r.cost; S.research[k] = 1; addScore(32); sfx('bell'); log('研发「' + r.n + '」完成'); toast('🔬 研发完成：' + r.n);
    saveRun(); renderAll();
  }
  function hire(k) {
    var st = STAFF.filter(function (x) { return x.k === k; })[0];
    if (!st || S.staff[k] || S.cash < st.cost) { toast('现金不足或已雇佣'); sfx('bad'); return; }
    S.cash -= st.cost; S.staff[k] = 1; addScore(28); sfx('bell'); log('雇佣「' + st.n + '」');
    if (S.staff.copy + S.staff.guide + S.staff.mender >= 2) ach('staff');
    saveRun(); renderAll();
  }
  function restStaff(k) {
    if (!S.staff[k] || S.fatigue[k] < 15 || S.cash < 12) { toast('无需轮休或现金不足'); return; }
    S.fatigue[k] = 0; S.cash -= 12; sfx('click'); toast('员工轮休完毕'); renderAll();
  }

  function tick(dt) {
    if (S.phase !== 'work') return;
    S.dayLeft -= dt;
    taskTick(dt);
    for (var i = S.readers.length - 1; i >= 0; i--) {
      var r = S.readers[i];
      r.pat -= dt;
      if (r.pat <= 0) {
        S.readers.splice(i, 1); S.dayFail++; S.goodStreak = 0;
        S.rep = Math.max(0, S.rep - (r.need === 'repair' ? 6 : 4));
        addScore(-15); sfx('bad'); log('读者「' + r.name + '」久候离馆，声望 −4');
        floatTxt(650, 150, '读者离馆！', '#f87171');
        if (S.rep < 10) { endRun(false, '声望跌破 10，藏书阁闭馆。得分 ' + S.score + '。'); return; }
      }
    }
    S.spawnT -= dt;
    if (S.spawnT <= 0) {
      var flow = S.dayEvent.flow * (1 + S.up.lamp * .06);
      S.spawnT = rand(6, 9) / Math.max(.5, flow);
      if (S.readers.length < 6) S.readers.push(makeReader());
    }
    S.pendingT -= dt;
    if (S.pendingT <= 0) { S.pendingT = rand(6, 10) / S.dayEvent.dmg; spawnPending(); }
    S.fatigue.copy = Math.min(100, S.fatigue.copy + dt * (S.staff.copy ? .8 : 0));
    S.fatigue.guide = Math.min(100, S.fatigue.guide + dt * (S.staff.guide ? .5 : 0));
    S.fatigue.mender = Math.min(100, S.fatigue.mender + dt * (S.staff.mender ? .6 : 0));
    autoShelve();
    if (S.dayLeft <= 0) daySettle();
  }
  function winGame() {
    addScore(Math.round(S.cash * .05 + S.rep * 3)); saveRun();
    endRun(true, '内阁修典大考通过！总得分 ' + S.score + '，现金 ¥' + S.cash + '，声望 ' + S.rep + '，成就 ' + Object.keys(S.ach).length + '/' + ACHV.length + '。');
  }
  function daySettle() {
    var wage = wages(), rent = dailyRent();
    S.cash -= wage + rent;
    var target = repTarget(S.day);
    var stars = S.rep >= target + 14 ? 3 : (S.rep >= target ? 2 : 1);
    log('第 ' + S.day + ' 日结算：营收 ¥' + S.dayRev + ' −租金 ¥' + rent + ' −工资 ¥' + wage + '，' + stars + '★');
    if (S.cash < -60 || S.rep < 10) { endRun(false, '经费耗尽 / 声望崩盘，藏书阁停办。第 ' + S.day + ' 日，得分 ' + S.score + '。'); return; }
    if (stars === 1) {
      S.phase = 'dayend'; S.cash = Math.round(S.cash * .9); saveRun();
      showOverlay('第 ' + S.day + ' 日未达目标', '声望 ' + S.rep + '/' + target + '，仅得 1★。保留升级与藏书，扣 10% 周转金后重做本日。', '重做第 ' + S.day + ' 日');
      sfx('bad'); return;
    }
    if (S.day >= DAYS) { winGame(); return; }
    S.day++; addScore(25 + stars * 15); saveRun(); ach('open'); if (S.day >= 9) ach('day8');
    S.phase = 'dayend';
    showOverlay('第 ' + (S.day - 1) + ' 日结 · ' + stars + '★',
      '营收 ¥' + S.dayRev + ' · 服务 ' + S.dayServed + ' 位读者 · 修复 ' + S.fixed +
      ' 册 · 声望 ' + S.rep + '。当前现金 ¥' + S.cash + '，下一日目标声望 ' + repTarget(S.day) + '。',
      '进入第 ' + S.day + ' 日');
    sfx('bell');
  }

  /* ==================== 渲染 ==================== */
  function renderAch() {
    var el = $('achGrid'); if (!el) return;
    el.innerHTML = ACHV.map(function (a) {
      var got = !!S.ach[a.k];
      return '<div class="ach' + (got ? ' got' : '') + '" title="' + a.d + '"><b>' + (got ? '🏅' : '🔒') + '</b><span>' + a.n + '</span><small>' + a.d + '</small></div>';
    }).join('');
  }
  function renderPanel() {
    var box = $('panelBody'); if (!box) return;
    var h = '';
    if (tab === 'desk') {
      if (S.task) {
        var t = S.task;
        h += '<div class="sec-t">' + (t.kind === 'stamp' ? '🖋 朱印借阅 · 精准盖章' : '🖌 古籍修复 · 选工具 + 定时机') + '</div>';
        h += '<div class="card sel"><div class="ct"><b>《' + t.book.t + '》</b><span class="mu">' + (S.dayEvent.i) + '</span></div>' +
          '<div class="mu">' + (t.kind === 'stamp' ? '游标扫过朱印金区时点「判定」；失手会蹭花书页' : '损伤：' + dmg(t.book.dmg).i + dmg(t.book.dmg).n + '，' + dmg(t.book.dmg).tip) + '</div>';
        if (t.kind === 'repair') {
          h += '<div class="rowbtn">' + MATS.map(function (m) {
            return '<button class="mini' + (t.tool === m.k ? ' go' : '') + '" data-act="tool" data-k="' + m.k + '">' + m.i + m.n + '</button>';
          }).join('') + '</div>';
        }
        h += '<div class="rowbtn"><button class="mini go" data-act="hit">✅ 判定（空格 / 点画面）</button></div></div>';
      }
      h += '<div class="sec-t">入馆读者 · 点击服务（优先耐心将尽者）</div>';
      if (!S.readers.length) h += '<p class="mu">暂无读者</p>';
      S.readers.forEach(function (r) {
        var ty = READERS.filter(function (x) { return x.k === r.type; })[0];
        var need = { borrow: '📖 借书', return: '📥 还书', consult: '🍵 查阅', repair: '🖌 修复委托' }[r.need];
        h += '<div class="card"><div class="ct"><b>' + ty.i + ' ' + r.name + ' · ' + need + '</b><span class="mu">赏 ¥' + r.pay + '</span></div>' +
          '<div class="bar"><i style="width:' + Math.max(0, r.pat / r.maxPat * 100) + '%;background:' + (r.pat / r.maxPat < .3 ? '#f87171' : '#a3e635') + '"></i></div>' +
          '<div class="rowbtn"><button class="mini go" data-act="serve" data-k="' + r.id + '">接待办理</button></div></div>';
      });
      h += '<div class="sec-t">待编目 / 待修复典籍 · 点选归库</div>';
      if (!S.pending.length) h += '<p class="mu">暂无待处理典籍</p>';
      S.pending.forEach(function (b, idx) {
        h += '<div class="card' + (b.boss ? ' boss' : '') + '"><div class="ct"><b>' + (b.boss ? '👑 ' : '') + '《' + b.t + '》</b>' +
          '<span class="mu">应归 ' + lib(b.lib).i + lib(b.lib).n + (b.dmg ? ' · ' + dmg(b.dmg).i + dmg(b.dmg).n : ' · 待编目') + '</span></div>' +
          '<div class="rowbtn">' + LIBS.map(function (l) {
            return '<button class="mini" data-act="shelve" data-k="' + l.k + '" data-i="' + idx + '">' + l.i + l.n + '</button>';
          }).join('') + '</div></div>';
      });
    } else if (tab === 'buy') {
      h = '<div class="sec-t">今日文具 · ' + S.dayEvent.i + S.dayEvent.n + ' 行情</div>';
      MATS.forEach(function (m) {
        var p = priceOf(m.k), cheap = p < m.base * .9, dear = p > m.base * 1.15;
        h += '<div class="card"><div class="ct"><b>' + m.i + ' ' + m.n + '</b><span class="' + (cheap ? 'cheap' : (dear ? 'dear' : 'mu')) + '">¥' + p + (cheap ? ' ↓低价' : (dear ? ' ↑高价' : '')) + '</span></div>' +
          '<div class="mu">库存 ' + S.inv[m.k] + '</div><div class="rowbtn">' +
          '<button class="mini" data-act="buy" data-k="' + m.k + '" data-n="1">买1 (¥' + p + ')</button>' +
          '<button class="mini" data-act="buy" data-k="' + m.k + '" data-n="5">买5 (¥' + p * 5 + ')</button></div></div>';
      });
    } else if (tab === 'up') {
      h = '<div class="sec-t">馆舍升级</div>';
      UPGRADES.forEach(function (u) {
        var lv = S.up[u.k], maxed = lv >= u.max, c = maxed ? 0 : u.cost[lv];
        h += '<div class="card"><div class="ct"><b>' + u.i + ' ' + u.n + ' Lv.' + lv + '/' + u.max + '</b>' +
          '<button class="mini go" data-act="up" data-k="' + u.k + '" ' + (maxed || S.cash < c ? 'disabled' : '') + '>' + (maxed ? '满级' : '¥' + c) + '</button></div><div class="mu">' + u.d + '</div></div>';
      });
      h += '<div class="sec-t">典籍研发</div>';
      RESEARCH.forEach(function (r) {
        var done = !!S.research[r.k], locked = S.day < r.day;
        h += '<div class="card"><div class="ct"><b>' + r.i + ' ' + r.n + '</b>' +
          '<button class="mini go" data-act="res" data-k="' + r.k + '" ' + (done || locked || S.cash < r.cost ? 'disabled' : '') + '>' + (done ? '✓已研发' : '¥' + r.cost) + '</button></div><div class="mu">' + r.d + (locked ? '（第 ' + r.day + ' 日开放）' : '') + '</div></div>';
      });
    } else if (tab === 'staff') {
      h = '<div class="sec-t">雇员与轮休</div>';
      STAFF.forEach(function (st) {
        var hired = !!S.staff[st.k], fat = Math.round(S.fatigue[st.k] || 0);
        h += '<div class="card"><div class="ct"><b>' + st.i + ' ' + st.n + '</b>' +
          (hired ? '<button class="mini dull" data-act="rest" data-k="' + st.k + '">轮休 ¥12</button>' :
            '<button class="mini go" data-act="hire" data-k="' + st.k + '" ' + (S.cash < st.cost ? 'disabled' : '') + '>雇佣 ¥' + st.cost + '</button>') + '</div>' +
          '<div class="mu">' + st.d + ' · 日薪 ¥' + st.wage + (hired ? ' · 疲劳 ' + fat + '%' : '') + '</div>' +
          (hired ? '<div class="bar"><i style="width:' + fat + '%;background:' + (fat > 70 ? '#f87171' : '#f4c95d') + '"></i></div>' : '') + '</div>';
      });
    } else if (tab === 'ach') {
      h = '<div class="sec-t">成就图鉴 · ' + Object.keys(S.ach).length + '/' + ACHV.length + '</div><div id="achGrid" class="achgrid"></div>' +
        '<div class="sec-t">阁务日志</div><div id="log" class="log"></div>';
    }
    box.innerHTML = h;
    if (tab === 'ach') renderAch();
    var logEl = $('log'); if (logEl) logEl.innerHTML = S.logs.map(function (l) { return '<div>' + l + '</div>'; }).join('');
  }
  function renderHUD() {
    $('extra').textContent = Math.max(0, Math.ceil(S.dayLeft)) + 's';
    $('hudline').textContent = '第 ' + S.day + '/' + DAYS + ' 日 · ' + S.dayEvent.i + S.dayEvent.n + ' · 剩余 ' + Math.max(0, Math.ceil(S.dayLeft)) +
      's · 现金 ¥' + S.cash + ' · 声望 ' + S.rep + '/' + repTarget(S.day) + ' · 营收 ¥' + S.dayRev +
      (S.task ? '　｜　请点画面完成' + (S.task.kind === 'stamp' ? '朱印盖章' : '古籍修复') + '！' : '');
    $('score').textContent = S.score;
    $('best').textContent = window.YG ? (YG.best(ID) || '--') : '--';
    var st = $('stageTag'); if (st) st.textContent = '第 ' + S.day + ' 日 · ' + S.dayEvent.i + S.dayEvent.n;
  }
  function rr(x, y, w, h, r, fill, stroke) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); }
  }
  function draw() {
    var W = 900, H = 540;
    ctx.clearRect(0, 0, W, H);
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#262018'); bg.addColorStop(1, '#14100c');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(244,201,93,.06)';
    for (var x = 0; x < W; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (var y = 0; y < H; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    // four libraries
    LIBS.forEach(function (l, i) {
      var sx = 30 + i * 215, sy = 60;
      rr(sx, sy, 200, 165, 10, '#332a20', l.c);
      ctx.font = 'bold 14px sans-serif'; ctx.fillStyle = l.c; ctx.textAlign = 'left';
      ctx.fillText(l.i + ' ' + l.n + '  ' + S.shelves[l.k].length + '/' + shelfCap(), sx + 12, sy + 24);
      for (var s = 0; s < shelfCap(); s++) {
        var bx = sx + 12 + (s % 5) * 36, by = sy + 38 + Math.floor(s / 5) * 52;
        rr(bx, by, 30, 42, 4, 'rgba(255,255,255,.05)', 'rgba(244,201,93,.18)');
        var b = S.shelves[l.k][s];
        if (b) {
          ctx.font = '17px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(b.q === 'good' ? '📘' : '📕', bx + 15, by + 28);
          if (b.q === 'good') { ctx.fillStyle = '#f4c95d'; ctx.fillRect(bx + 4, by + 34, 22, 3); }
        }
      }
    });
    // reading hall / counter
    rr(30, 250, 500, 250, 12, '#2f261d', '#8a6236');
    ctx.font = 'bold 15px sans-serif'; ctx.fillStyle = '#f4c95d'; ctx.textAlign = 'center';
    ctx.fillText('玉国藏书阁 · 借阅柜台', 280, 278);
    if (S.task) {
      var t = S.task, z = t.kind === 'stamp' ? stampZone() : (.15 + S.up.repair * .03 + (S.staff.mender ? .05 : 0));
      ctx.font = 'bold 17px sans-serif'; ctx.fillStyle = '#fff';
      ctx.fillText((t.kind === 'stamp' ? '🖋 朱印盖章' : '🖌 古籍修复') + ' · 《' + t.book.t + '》', 280, 318);
      var gx = 80, gy = 355, gw = 400;
      rr(gx, gy, gw, 30, 8, '#1c1712', '#8a6236');
      ctx.fillStyle = t.kind === 'stamp' ? 'rgba(244,63,94,.35)' : 'rgba(163,230,53,.3)';
      ctx.fillRect(gx + gw * (.5 - z), gy, gw * z * 2, 30);
      ctx.fillStyle = '#f4c95d'; ctx.fillRect(gx + gw * .5 - 1, gy - 5, 2, 40);
      ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(gx + gw * t.pos, gy + 15, 9, 0, 6.28); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
      ctx.font = '13px sans-serif'; ctx.fillStyle = '#cbd5e1';
      ctx.fillText('点击画面 / 按空格判定（落金区得善本 / 精准朱印）', 280, 420);
      if (t.kind === 'repair') {
        ctx.font = '14px sans-serif'; ctx.fillStyle = t.tool ? '#a3e635' : '#f87171';
        ctx.fillText(t.tool ? '已选工具：' + mat(t.tool).i + mat(t.tool).n : '⚠ 尚未选择修复工具，请在右侧选择', 280, 455);
      }
    } else {
      ctx.font = '42px sans-serif'; ctx.fillText('📚', 280, 355);
      ctx.font = '13px sans-serif'; ctx.fillStyle = '#cbd5e1';
      ctx.fillText('点击右侧读者办理借还 / 查阅 / 修复委托', 280, 405);
      ctx.fillText('待编目典籍请按「经 / 史 / 子 / 集」归库', 280, 430);
    }
    // reader queue
    rr(550, 250, 320, 250, 12, '#2b2219', '#8a6236');
    ctx.font = 'bold 14px sans-serif'; ctx.fillStyle = '#f4c95d'; ctx.textAlign = 'left';
    ctx.fillText('候读队列 ' + S.readers.length + '/6', 565, 276);
    S.readers.slice(0, 5).forEach(function (r, i) {
      var ty = READERS.filter(function (x) { return x.k === r.type; })[0];
      var ry = 290 + i * 40;
      ctx.font = '20px sans-serif'; ctx.fillText(ty.i, 568, ry + 22);
      ctx.font = '12px sans-serif'; ctx.fillStyle = '#e2c9b0'; ctx.fillText(r.name, 598, ry + 14);
      ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(598, ry + 20, 240, 5);
      ctx.fillStyle = r.pat / r.maxPat < .3 ? '#f87171' : '#a3e635';
      ctx.fillRect(598, ry + 20, 240 * Math.max(0, r.pat / r.maxPat), 5);
    });
    // pending stack
    ctx.font = '12px sans-serif'; ctx.fillStyle = '#f4c95d'; ctx.fillText('待处理典籍 ' + S.pending.length, 565, 240);
    floats.forEach(function (f) {
      ctx.globalAlpha = Math.max(0, Math.min(1, f.life));
      ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = f.c; ctx.fillText(f.t, f.x, f.y); ctx.globalAlpha = 1;
    });
    parts.forEach(function (p) {
      ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, p.s, p.s); ctx.globalAlpha = 1;
    });
  }
  function frame(now) {
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (S && S.phase === 'work') {
      for (var i = 0; i < (S.speed || 1); i++) tick(Math.min(.05, dt));
      uiT += dt;
      if (uiT > .2) { uiT = 0; renderHUD(); renderPanel(); }
      floats.forEach(function (f) { f.y -= 26 * dt; f.life -= dt * .8; });
      floats = floats.filter(function (f) { return f.life > 0; });
      parts.forEach(function (p) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 140 * dt; p.life -= dt; });
      parts = parts.filter(function (p) { return p.life > 0; });
    }
    if (S) draw();
    raf = requestAnimationFrame(frame);
  }
  function renderAll() { renderHUD(); renderPanel(); }
  function bind() {
    cv = $('cv'); ctx = cv.getContext('2d');
    $('ovAgain').onclick = function () { overlayAction(); };
    $('newBtn').onclick = function () { newRun(); };
    $('panelTabs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-tab]'); if (!b) return;
      tab = b.dataset.tab;
      Array.prototype.forEach.call(this.querySelectorAll('[data-tab]'), function (x) { x.classList.toggle('active', x === b); });
      renderPanel(); sfx('click');
    });
    $('panelBody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b || S.phase !== 'work') return;
      var a = b.dataset.act, k = b.dataset.k;
      if (a === 'serve') serveReader(k);
      else if (a === 'shelve') shelveBook(Number(b.dataset.i), k);
      else if (a === 'tool') { if (S.task && S.task.kind === 'repair') { S.task.tool = k; sfx('click'); renderAll(); } }
      else if (a === 'hit') hitTask();
      else if (a === 'buy') buy(k, Number(b.dataset.n));
      else if (a === 'up') doUpgrade(k);
      else if (a === 'res') doResearch(k);
      else if (a === 'hire') hire(k);
      else if (a === 'rest') restStaff(k);
    });
    $('speedBtn').onclick = function () { S.speed = S.speed === 1 ? 2 : 1; this.textContent = '⏩ ' + S.speed + '× 速度'; sfx('click'); };
    $('endBtn').onclick = function () { if (S.phase === 'work') daySettle(); };
    $('actBtn').onclick = function () { hitTask(); };
    cv.addEventListener('click', function () { hitTask(); });
    window.addEventListener('keydown', function (e) {
      if ((e.code === 'Space' || e.code === 'Enter') && S && S.phase === 'work' && S.task) { e.preventDefault(); hitTask(); }
    });
    window.addEventListener('resize', function () {
      var w = cv.clientWidth || 900;
      cv.width = Math.round(w * 540 / 900); cv.height = Math.round(cv.width * 540 / 900);
    });
    resumeOrNew(); last = performance.now(); raf = requestAnimationFrame(frame);
  }
  bind();
})();
