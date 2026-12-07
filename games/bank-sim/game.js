(function () {
  'use strict';
  var ID = 'bank-sim';
  var $ = function (id) { return document.getElementById(id); };

  var MAXDAY = 30;
  var PHASES = [
    { n: '街角储蓄所', need: function (s) { return s.cash >= 8000 && s.rep >= 60; }, desc: '现金 ¥8000 + 声誉 60' },
    { n: '城市分行', need: function (s) { return s.cash >= 20000 && s.research.length >= 3; }, desc: '现金 ¥20000 + 3 项科技' },
    { n: '商业银行', need: function (s) { return s.cash >= 50000 && s.rep >= 80; }, desc: '现金 ¥50000 + 声誉 80' },
    { n: '金融集团', need: function (s) { return false; }, desc: '已达成最终形态' }
  ];
  var RESEARCH = [
    { id: 'atm', n: 'ATM 自助机', cost: 400, rp: 2, desc: '存款客户耐心 +30%' },
    { id: 'vip', n: 'VIP 贵宾通道', cost: 700, rp: 3, desc: '富豪客户耐心 +50%' },
    { id: 'risk', n: '风控模型', cost: 800, rp: 4, desc: '坏账率 −40%' },
    { id: 'ad', n: '广告投放', cost: 600, rp: 2, desc: '每日客流 +25%' },
    { id: 'wealth', n: '理财产品', cost: 1200, rp: 5, desc: '每日额外收入' },
    { id: 'auto', n: '自动点钞机', cost: 900, rp: 3, desc: '柜员效率 +40%' },
    { id: 'insure', n: '存款保险', cost: 1000, rp: 4, desc: '坏账先行赔付' },
    { id: 'invest', n: '投资部', cost: 2000, rp: 6, desc: '每日投资收益' }
  ];
  var ACHS = [
    { k: 'profit', i: '💰', n: '单日利润 ¥1000' }, { k: 'zero', i: '🛡️', n: '零坏账一周' },
    { k: 'aaa', i: '⭐', n: '信用评级 AAA' }, { k: 'fulltech', i: '🔬', n: '全科技树' },
    { k: 'group', i: '🏢', n: '金融集团' }, { k: 'rich', i: '👑', n: '富豪客户 10 位' },
    { k: 'survive', i: '📅', n: '撑过 30 天' }, { k: 'noleak', i: '💎', n: '零客户流失一天' }
  ];
  var EVENTS = [
    { t: '政策利好', good: true, f: function (s) { s.rep += 6; s.cash += 300; return '企业入驻，新客户涌入，声誉 +6，现金 +¥300。'; } },
    { t: '经济低迷', good: false, f: function (s) { s.cash -= Math.round(s.loans * .03); return '经济下行，贷款收益下降。'; } },
    { t: '银行挤兑', good: false, f: function (s) { var loss = Math.round(s.deposits * (.12 - Math.min(.08, s.staff.guard * .02))); s.cash -= loss; s.deposits -= loss; s.rep -= 8; return '<span class="warn">挤兑！流失存款 ¥' + loss + '，声誉 −8。</span>'; } },
    { t: '媒体好评', good: true, f: function (s) { s.rep += 10; return '服务获媒体点赞，声誉 +10。'; } },
    { t: '通胀抬头', good: false, f: function (s) { s.depRate = Math.min(9, s.depRate + 1); return '通胀预期升温，客户要求更高存息（存息 +1%）。'; } },
    { t: '监管审计', good: false, f: function (s) { var fine = 200 + s.research.length * 50; s.cash -= fine; return '监管突击审计，合规成本 ¥' + fine + '。'; } }
  ];

  var S = {
    cash: 3000, deposits: 0, loans: 0, reserve: 0, rep: 50, clients: 20,
    depRate: 2, loanRate: 8, day: 1, rp: 0, research: [], achievements: {},
    staff: { teller: 1, officer: 0, guard: 0 }, queue: [], loanReq: null,
    started: false, over: false, dayProfit: 0, dayLeak: 0, dayBad: 0,
    zeroDays: 0, richServed: 0, phase: 0, totalScore: 0
  };
  var K = { ach: 'bs_ach' };

  function load(k, d) { try { var v = localStorage.getItem('yuconfin_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem('yuconfin_' + k, JSON.stringify(v)); } catch (e) {} }
  function equity() { return S.cash + S.loans - S.deposits; }
  function credit() {
    var e = equity();
    if (e >= 100000) return 'AAA'; if (e >= 60000) return 'AA'; if (e >= 40000) return 'A';
    if (e >= 25000) return 'BBB'; if (e >= 15000) return 'BB'; if (e >= 8000) return 'B'; return 'CCC';
  }
  function has(r) { return S.research.indexOf(r) >= 0; }
  function toast(msg) { var t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('show'); }, 1400); }
  function alarm(msg) { var a = $('alarm'); a.textContent = '⚠ ' + msg; a.classList.add('show'); clearTimeout(a._t); a._t = setTimeout(function () { a.classList.remove('show'); }, 3200); }
  function log(html) { $('simLog').innerHTML = '<div>' + html + '</div>' + $('simLog').innerHTML; }
  function unlock(k, msg) { if (S.achievements[k]) return; S.achievements[k] = true; save(K.ach, S.achievements); toast('🏅 成就：' + msg); YG.good(); }

  /* ===== 客户生成 ===== */
  function makeClient() {
    var r = Math.random(), tier, amt, patience;
    if (r < .45) { tier = '工薪族'; amt = 400 + YG.randInt(1600); patience = 13; }
    else if (r < .75) { tier = '个体户'; amt = 1500 + YG.randInt(4500); patience = 11; }
    else if (r < .93) { tier = '企业主'; amt = 5000 + YG.randInt(15000); patience = 9; }
    else { tier = '富豪'; amt = 20000 + YG.randInt(30000); patience = 15; }
    var types = ['deposit', 'deposit', 'withdraw', 'account', 'loan'];
    if (tier === '企业主' || tier === '富豪') types = ['deposit', 'loan', 'loan', 'account'];
    var type = types[YG.randInt(types.length)];
    var patienceMul = 1 + (has('atm') && type === 'deposit' ? .3 : 0) + (has('vip') && tier === '富豪' ? .5 : 0) + Math.min(.3, S.staff.teller * .06);
    return {
      id: Math.random(), tier: tier, type: type, amt: amt,
      max: patience * patienceMul, left: patience * patienceMul,
      credit: 40 + YG.randInt(60), icon: tier === '富豪' ? '🤴' : tier === '企业主' ? '🧑‍💼' : tier === '个体户' ? '🧑‍🔧' : '👷'
    };
  }
  var TYPE_ICON = { deposit: '💰', withdraw: '🏧', account: '📋', loan: '📝' };
  var TYPE_NAME = { deposit: '存款', withdraw: '取款', account: '开户', loan: '贷款' };
  function spawnClients(n) {
    var cap = 6 + Math.min(4, S.staff.teller);
    for (var i = 0; i < n && S.queue.length < cap; i++) S.queue.push(makeClient());
    renderQueue();
  }
  function renderQueue() {
    var h = '';
    if (!S.queue.length) h = '<div class="empty-q">营业厅暂时无人，点击「结算今日」进入下一天。</div>';
    S.queue.forEach(function (c) {
      var pct = Math.max(0, c.left / c.max * 100);
      h += '<div class="cust' + (c.type === 'loan' ? ' loan' : '') + (c.left < c.max * .25 ? ' angry' : '') + '" data-id="' + c.id + '" title="' + c.tier + ' · ' + TYPE_NAME[c.type] + '">' +
        '<div class="ico">' + c.icon + '</div><div class="nm">' + TYPE_ICON[c.type] + ' ' + TYPE_NAME[c.type] + '</div>' +
        '<div class="amt">¥' + c.amt + '</div><div class="pat"><i style="width:' + pct + '%"></i></div></div>';
    });
    $('queue').innerHTML = h;
    $('queueCount').textContent = '排队 ' + S.queue.length + ' 人';
  }
  function serve(id) {
    if (!S.started || S.over) return;
    var idx = -1;
    S.queue.forEach(function (c, i) { if (c.id === id) idx = i; });
    if (idx < 0) return;
    var c = S.queue[idx];
    if (c.type === 'loan') { openLoan(idx); return; }
    S.queue.splice(idx, 1);
    if (c.type === 'deposit') {
      S.cash += c.amt; S.deposits += c.amt; S.clients++;
      log('💰 ' + c.tier + '存入 <b>¥' + c.amt + '</b>'); toast('+¥' + c.amt + ' 存款'); YG.good();
    } else if (c.type === 'withdraw') {
      if (S.cash < c.amt) { S.queue.unshift(c); S.rep -= 2; log('<span class="warn">现金不足，无法办理取款。</span>'); YG.bad(); renderQueue(); return; }
      S.cash -= c.amt; S.deposits = Math.max(0, S.deposits - c.amt);
      log('🏧 ' + c.tier + '取走 <b>¥' + c.amt + '</b>'); toast('−¥' + c.amt + ' 取款'); YG.click();
    } else if (c.type === 'account') {
      S.clients++; S.rep += 1;
      if (c.tier === '富豪') S.richServed++;
      log('📋 ' + c.tier + '开户，客户数 +1'); toast('📋 新客户 +1'); YG.click();
    }
    hud(); renderQueue();
  }
  function openLoan(idx) {
    var c = S.queue[idx];
    S.loanReq = { idx: idx, c: c };
    var risk = Math.round((100 - c.credit) * .35 + (S.loanRate - 8) * 2 - S.staff.officer * 6 - (has('risk') ? 18 : 0));
    risk = Math.max(2, Math.min(70, risk));
    S.loanReq.risk = risk;
    $('loanInfo').innerHTML = c.icon + ' <b>' + c.tier + '</b> 申请贷款 <b>¥' + c.amt + '</b><br>信用分 <b>' + c.credit + '</b> · 预估坏账风险 <b style="color:' + (risk > 30 ? '#fca5a5' : 'var(--lime)') + '">' + risk + '%</b>' +
      '<br>若批准：现金 −¥' + c.amt + '，每日利息 +¥' + Math.round(c.amt * S.loanRate / 365) + (S.cash < c.amt ? '<br><span class="warn">⚠ 库存现金不足，批准将失败</span>' : '');
    $('loanOverlay').classList.remove('hidden');
  }
  function decideLoan(approve) {
    if (!S.loanReq) return;
    var req = S.loanReq; S.loanReq = null;
    $('loanOverlay').classList.add('hidden');
    var c = req.c;
    // 从队列中移除（按 id 而非 idx，防止期间变化）
    S.queue = S.queue.filter(function (x) { return x.id !== c.id; });
    if (approve) {
      if (S.cash < c.amt) { S.queue.unshift(c); S.rep -= 2; toast('现金不足，贷款未批准'); YG.bad(); renderQueue(); return; }
      S.cash -= c.amt; S.loans += c.amt; S.dayBad += req.risk;
      log('✅ 批准 ' + c.tier + '贷款 <b>¥' + c.amt + '</b>（风险 ' + req.risk + '%）'); toast('✅ 已放款'); YG.good();
    } else {
      S.rep = Math.max(0, S.rep - 1);
      log('❌ 拒绝 ' + c.tier + '贷款申请（声誉 −1）'); toast('❌ 已拒绝'); YG.click();
    }
    hud(); renderQueue();
  }

  /* ===== 员工 / 研究 ===== */
  function hire(kind) {
    if (!S.started || S.over) return;
    var cost = { teller: 200, officer: 300, guard: 250 }[kind];
    if (S.cash < cost) { toast('现金不足'); YG.bad(); return; }
    S.cash -= cost; S.staff[kind]++;
    toast('👔 已雇佣' + { teller: '柜员', officer: '信贷员', guard: '安保' }[kind]); YG.good(); hud();
  }
  function research(id) {
    if (!S.started || S.over || has(id)) return;
    var r = RESEARCH.filter(function (x) { return x.id === id; })[0];
    if (S.cash < r.cost || S.rp < r.rp) { toast('需 ¥' + r.cost + ' 与 ' + r.rp + ' 研究点'); YG.bad(); return; }
    S.cash -= r.cost; S.rp -= r.rp; S.research.push(id);
    toast('🔬 研发完成：' + r.n); YG.good(); log('🔬 解锁 <b>' + r.n + '</b>');
    if (S.research.length >= 8) unlock('fulltech', '全科技树');
    hud(); renderResearch();
  }
  function renderResearch() {
    var h = '';
    RESEARCH.forEach(function (r) {
      var done = has(r.id), ok = S.cash >= r.cost && S.rp >= r.rp;
      h += '<div class="res' + (done ? ' done' : ok ? '' : ' locked') + '" data-res="' + r.id + '" title="' + r.desc + '"><span>' + (done ? '✅' : '🔬') + ' ' + r.n + '</span><span>' + (done ? '完成' : '<b>¥' + r.cost + '/' + r.rp + 'RP</b>') + '</span></div>';
    });
    $('research').innerHTML = h;
  }

  /* ===== 每日结算 ===== */
  function settle() {
    if (!S.started || S.over) return;
    var income = 0, expense = 0, detail = [];
    var interestIn = S.loans * S.loanRate / 365 * (1 + S.staff.officer * .02);
    var interestOut = S.deposits * S.depRate / 365;
    var wage = S.staff.teller * 40 + S.staff.officer * 60 + S.staff.guard * 50;
    var op = 30 + S.staff.teller * 8;
    var wealth = has('wealth') ? 120 + S.clients * .5 : 0;
    var invest = has('invest') ? S.cash * .003 : 0;
    var badRate = Math.max(.004, .025 - S.staff.officer * .005 - (has('risk') ? .012 : 0) + (S.loanRate - 8) * .003);
    var bad = S.loans * badRate * (.6 + Math.random() * .8);
    if (bad > 0 && has('insure') && S.reserve >= bad) { S.reserve -= bad; bad = 0; }
    var reserveAdd = Math.max(0, (interestIn - interestOut - bad) * .05);
    income = interestIn + wealth + invest;
    expense = interestOut + wage + op + bad;
    var net = income - expense;
    S.cash += net - reserveAdd; S.reserve += reserveAdd;
    S.loans = Math.max(0, S.loans - bad * .5);
    S.dayProfit = net;
    // 研究点：每日利润每 ¥200 得 1 点
    var rpGain = Math.max(0, Math.floor(net / 200)); S.rp += rpGain;
    // 排队客户流失
    var leaked = 0;
    S.queue.forEach(function (c) { if (c.left < c.max * .25) { S.rep = Math.max(0, S.rep - 2); leaked++; } });
    if (leaked === 0 && S.queue.length > 0) unlock('noleak', '零客户流失一天');
    S.dayLeak = leaked;
    if (net >= 1000) unlock('profit', '单日利润 ¥1000');
    if (S.dayBad === 0 && S.loans === 0) S.zeroDays++; else S.zeroDays = 0;
    if (S.zeroDays >= 7) unlock('zero', '零坏账一周');
    // 随机事件
    var ev = '';
    if (Math.random() < .35 || S.rep < 30) {
      var e = EVENTS[YG.randInt(EVENTS.length)];
      ev = e.f(S);
      log('📰 <b>' + e.t + '</b>：' + ev);
      alarm(e.t + '！');
    }
    // 阶段升级
    checkPhase();
    // 评级与成就
    if (credit() === 'AAA') unlock('aaa', '信用评级 AAA');
    if (S.richServed >= 10) unlock('rich', '富豪客户 10 位');
    var netStr = (net >= 0 ? '+' : '−') + '¥' + Math.round(Math.abs(net));
    $('ovLedger').innerHTML =
      '<div class="r"><span>贷款利息收入</span><b>+¥' + Math.round(interestIn) + '</b></div>' +
      '<div class="r"><span>理财 / 投资收益</span><b>+¥' + Math.round(wealth + invest) + '</b></div>' +
      '<div class="r"><span>存款利息支出</span><b>−¥' + Math.round(interestOut) + '</b></div>' +
      '<div class="r"><span>员工工资</span><b>−¥' + wage + '</b></div>' +
      '<div class="r"><span>运营成本</span><b>−¥' + op + '</b></div>' +
      '<div class="r"><span>坏账损失</span><b class="' + (bad > 0 ? 'warn' : '') + '">−¥' + Math.round(bad) + '</b></div>' +
      '<div class="r"><span>风险准备金计提</span><b>−¥' + Math.round(reserveAdd) + '</b></div>' +
      '<div class="r net"><span>当日净利润</span><b>' + netStr + '</b></div>' +
      '<div class="r"><span>研究点 +' + rpGain + '</span><b>流失客户 ' + leaked + '</b></div>';
    $('ovTitle').textContent = '第 ' + S.day + ' 天 · 今日对账';
    $('ovText').textContent = ev ? '📰 ' + ev.replace(/<[^>]+>/g, '') : '平稳的一天。';
    $('ovAgain').textContent = S.day >= MAXDAY ? '查看最终结算' : '进入第 ' + (S.day + 1) + ' 天';
    $('overlay').classList.remove('hidden');
    YG.tone(net >= 0 ? 660 : 180, .15, net >= 0 ? 'sine' : 'sawtooth', .06);
    hud();
  }
  function nextDay() {
    $('overlay').classList.add('hidden');
    if (S.cash < 0) { endGame('银行破产'); return; }
    if (S.day >= MAXDAY) { endGame('30 天营业结束'); return; }
    S.day++; S.dayProfit = 0; S.dayBad = 0; S.dayLeak = 0;
    S.rep = Math.min(100, S.rep + (S.dayProfit >= 0 ? 1 : 0));
    var n = 5 + YG.randInt(5) + (has('ad') ? 3 : 0) + Math.floor(S.clients / 40);
    S.queue = []; spawnClients(n);
    log('📅 第 <b>' + S.day + '</b> 天开始，' + n + ' 位客户排队。');
    hud();
  }
  function checkPhase() {
    while (S.phase < 3 && PHASES[S.phase].need(S)) {
      S.phase++;
      toast('🏢 升级为 ' + PHASES[S.phase].n + '！');
      alarm('阶段升级：' + PHASES[S.phase].n);
      if (S.phase === 3) unlock('group', '金融集团');
      YG.good();
    }
  }
  function endGame(reason) {
    S.over = true; S.started = false;
    if (S.day >= MAXDAY) unlock('survive', '撑过 30 天');
    var score = Math.max(100, Math.round(equity() + S.rep * 20 + S.research.length * 500 + S.phase * 2000));
    S.totalScore = score;
    var isNew = YG.best(ID, score);
    $('ovIcon').textContent = S.cash < 0 ? '💥' : '🏆';
    $('ovTitle').textContent = reason;
    $('ovLedger').innerHTML = '<div class="r"><span>库存现金</span><b>¥' + Math.round(S.cash) + '</b></div>' +
      '<div class="r"><span>净资产</span><b>¥' + Math.round(equity()) + '</b></div>' +
      '<div class="r"><span>声誉 / 评级</span><b>' + Math.round(S.rep) + ' / ' + credit() + '</b></div>' +
      '<div class="r"><span>阶段 / 科技</span><b>' + PHASES[S.phase].n + ' / ' + S.research.length + ' 项</b></div>' +
      '<div class="r net"><span>最终总分</span><b>' + score + '</b></div>';
    $('ovText').textContent = (isNew ? '🎉 刷新最高分！' : '未破纪录，再来一局试试不同策略。');
    $('ovAgain').textContent = '再开一家';
    $('overlay').classList.remove('hidden'); hud();
  }

  /* ===== HUD / 主循环 ===== */
  function hud() {
    $('cash').textContent = '¥' + Math.round(S.cash);
    $('equity').textContent = '¥' + Math.round(equity());
    $('equity2').textContent = '¥' + Math.round(equity());
    $('rep').textContent = Math.round(S.rep);
    $('day').textContent = S.day + '/' + MAXDAY;
    $('best').textContent = YG.best(ID) || '0';
    $('deposits').textContent = '¥' + Math.round(S.deposits);
    $('loans').textContent = '¥' + Math.round(S.loans);
    $('reserve').textContent = '¥' + Math.round(S.reserve);
    $('clients').textContent = S.clients;
    $('credit').textContent = credit();
    $('rp').textContent = S.rp;
    $('depRate').textContent = S.depRate + '%';
    $('loanRate').textContent = S.loanRate + '%';
    $('nTeller').textContent = S.staff.teller + ' 人 · ¥' + (S.staff.teller * 40) + '/天';
    $('nOfficer').textContent = S.staff.officer + ' 人 · ¥' + (S.staff.officer * 60) + '/天';
    $('nGuard').textContent = S.staff.guard + ' 人 · ¥' + (S.staff.guard * 50) + '/天';
    $('phaseTag').textContent = '阶段 ' + (S.phase + 1) + ' · ' + PHASES[S.phase].n;
    $('phaseTag').className = 'phase-tag' + (S.phase === 3 ? ' up' : '');
    $('phaseProg').textContent = S.phase < 3 ? ('距离升级：' + PHASES[S.phase].desc) : '已达成最终形态 · 金融集团';
    $('phaseBar').style.width = Math.min(100, S.phase / 3 * 100 + (S.phase < 3 ? Math.min(1, S.cash / (S.phase === 0 ? 8000 : S.phase === 1 ? 20000 : 50000)) * 25 : 0)) + '%';
    $('dayProfit').textContent = '今日待结算';
    var h = ''; ACHS.forEach(function (a) { h += '<div class="ach' + (S.achievements[a.k] ? ' got' : '') + '" title="' + a.n + '">' + a.i + '</div>'; });
    $('achGrid').innerHTML = h;
    renderResearch();
  }
  var tick = 0, frame = 0;
  function loop() {
    tick = requestAnimationFrame(loop);
    if (!S.started || S.over) return;
    frame++;
    var changed = false;
    S.queue.forEach(function (c) { c.left -= 1 / 60; if (c.left <= 0) changed = true; });
    if (changed) {
      var lost = S.queue.filter(function (c) { return c.left <= 0; });
      S.queue = S.queue.filter(function (c) { return c.left > 0; });
      lost.forEach(function (c) { S.rep = Math.max(0, S.rep - 3); log('<span class="warn">😠 ' + c.tier + '失去耐心离开，声誉 −3。</span>'); });
      if (lost.length) { YG.bad(); hud(); }
      renderQueue();
    } else {
      // 仅更新耐心条，不重建 DOM（避免点击丢失）
      var els = $('queue').querySelectorAll('.cust');
      els.forEach(function (el, i) {
        var c = S.queue[i]; if (!c) return;
        var bar = el.querySelector('.pat i');
        if (bar) bar.style.width = Math.max(0, c.left / c.max * 100) + '%';
        el.classList.toggle('angry', c.left < c.max * .25);
      });
    }
    if (S.queue.length === 0 && frame % 120 === 0 && S.day < MAXDAY) spawnClients(1);
  }

  /* ===== 交互 ===== */
  function reset() {
    S.cash = 3000; S.deposits = 0; S.loans = 0; S.reserve = 0; S.rep = 50; S.clients = 20;
    S.depRate = 2; S.loanRate = 8; S.day = 1; S.rp = 0; S.research = [];
    S.staff = { teller: 1, officer: 0, guard: 0 }; S.queue = []; S.loanReq = null;
    S.started = true; S.over = false; S.dayProfit = 0; S.dayBad = 0; S.dayLeak = 0;
    S.zeroDays = 0; S.richServed = 0; S.phase = 0; S.totalScore = 0;
    S.achievements = load(K.ach, {});
    $('simLog').innerHTML = '';
    $('startOverlay').classList.add('hidden'); $('overlay').classList.add('hidden');
    $('loanOverlay').classList.add('hidden');
    spawnClients(6); log('🏦 银行开张！点击客户办理业务，然后结算今日。');
    hud();
  }
  $('startBtn').addEventListener('click', reset);
  $('newBtn').addEventListener('click', reset);
  $('nextBtn').addEventListener('click', settle);
  $('ovAgain').addEventListener('click', function () {
    if (S.cash < 0 || S.day >= MAXDAY) reset(); else nextDay();
  });
  $('queue').addEventListener('click', function (e) {
    var c = e.target.closest('.cust'); if (c) serve(Number(c.dataset.id));
  });
  $('loanApprove').addEventListener('click', function () { decideLoan(true); });
  $('loanReject').addEventListener('click', function () { decideLoan(false); });
  $('depUp').addEventListener('click', function () { if (S.started && !S.over) { S.depRate = Math.min(9, S.depRate + 1); YG.click(); hud(); } });
  $('depDown').addEventListener('click', function () { if (S.started && !S.over) { S.depRate = Math.max(1, S.depRate - 1); YG.click(); hud(); } });
  $('loanUp').addEventListener('click', function () { if (S.started && !S.over) { S.loanRate = Math.min(18, S.loanRate + 1); YG.click(); hud(); } });
  $('loanDown').addEventListener('click', function () { if (S.started && !S.over) { S.loanRate = Math.max(4, S.loanRate - 1); YG.click(); hud(); } });
  document.querySelectorAll('[data-staff]').forEach(function (b) { b.addEventListener('click', function () { hire(b.dataset.staff); }); });
  $('research').addEventListener('click', function (e) { var r = e.target.closest('[data-res]'); if (r) research(r.dataset.res); });
  window.addEventListener('keydown', function (e) { if (e.key === 'n' || e.key === 'N') settle(); });

  S.achievements = load(K.ach, {});
  hud(); loop();
})();
