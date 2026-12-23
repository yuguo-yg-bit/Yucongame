/* 济世药房 · 处方与分诊：分诊 / 禁忌核验 / 批次效期 / 员工疲劳 的药房经营模拟 */
(function () {
  'use strict';
  var ID = 'pharmacy-helper-3d';
  var $ = function (id) { return document.getElementById(id); };

  var MEDS = [
    { k: 'fever', n: '退烧片', base: 6, price: 16, life: 5, color: '#f87171' },
    { k: 'anti', n: '抗生素', base: 11, price: 28, life: 4, color: '#60a5fa' },
    { k: 'cough', n: '止咳糖浆', base: 8, price: 20, life: 6, color: '#f59e0b' },
    { k: 'allergy', n: '抗过敏', base: 7, price: 18, life: 6, color: '#a78bfa' },
    { k: 'wound', n: '外伤敷料', base: 4, price: 12, life: 8, color: '#34d399' },
    { k: 'vit', n: '维生素', base: 5, price: 14, life: 9, color: '#facc15' }
  ];
  var UPGRADES = [
    { k: 'display', n: '叫号屏', desc: '每级顾客耐心 +15%', max: 3, cost: [90, 170, 260] },
    { k: 'sorter', n: '智能分拣', desc: '每级诊费 +8%', max: 3, cost: [110, 190, 290] },
    { k: 'cold', n: '冷链药柜', desc: '每级新采购批次效期 +2 天', max: 2, cost: [140, 250] },
    { k: 'shelf', n: '货架扩容', desc: '每级采购价 −8%', max: 2, cost: [100, 190] },
    { k: 'autocheck', n: '自动核验', desc: '可疑处方直接标红提醒', max: 1, cost: [210] },
    { k: 'hire', n: '雇佣药师', desc: '每名自动处理 OTC 单，会累积疲劳', max: 2, cost: [160, 280] }
  ];
  var ACHV = [
    { k: 'catch1', n: '火眼金睛', d: '首次退回可疑处方' },
    { k: 'combo20', n: '二十连零差错', d: '达成 20 连零差错交付' },
    { k: 'noloss', n: '零报废之日', d: '单日无药品过期报废' },
    { k: 'allstock', n: '全药齐备', d: '6 种药品同时有库存' },
    { k: 'urgent10', n: '急救先锋', d: '累计准时处理 10 张急症' },
    { k: 'fame', n: '有口皆碑', d: '口碑达到 95' },
    { k: 'rich', n: '日进斗金', d: '单日营收达到 ¥500' },
    { k: 'day6', n: '街坊信赖', d: '完成第 6 个营业日' },
    { k: 'day12', n: '全城连锁', d: '完成第 12 个营业日' },
    { k: 'flu', n: '流感守望者', d: '第 12 日零转院完成' }
  ];
  var DAYS = 12;
  var PATIENTS = ['阿婆', '中学生', '出租车司机', '纺织工', '教书先生', '码头搬运工', '幼儿园小朋友', '远行旅人', '报童', '面包师', '老木匠', '护士'];

  function load(k, def) { try { var v = localStorage.getItem('yuconfin_ph_' + k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function save(k, v) { try { localStorage.setItem('yuconfin_ph_' + k, JSON.stringify(v)); } catch (e) {} }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function medBy(k) { for (var i = 0; i < MEDS.length; i++) if (MEDS[i].k === k) return MEDS[i]; return MEDS[0]; }
  function upCost(u, lv) { return u.cost[lv] || 9999; }
  function medQty(k) { var q = 0; for (var i = 0; i < S.stock[k].length; i++) q += S.stock[k][i].qty; return q; }
  function soonestExpire(k) {
    var best = 999;
    for (var i = 0; i < S.stock[k].length; i++) if (S.stock[k][i].qty > 0 && S.stock[k][i].expire < best) best = S.stock[k][i].expire;
    return best;
  }
  function takeStock(k) {
    var idx = -1, best = 999;
    for (var i = 0; i < S.stock[k].length; i++) {
      if (S.stock[k][i].qty > 0 && S.stock[k][i].expire < best) { best = S.stock[k][i].expire; idx = i; }
    }
    if (idx < 0) return false;
    S.stock[k][idx].qty--;
    if (S.stock[k][idx].qty <= 0) S.stock[k].splice(idx, 1);
    return true;
  }

  var S = {
    phase: 'idle', day: 1, cash: 200, rep: 60, score: 0, combo: 0, bestCombo: 0, streak: 0, speed: 1,
    dayTime: 0, spawnT: 0, spawned: 0, dayOrders: 0, errs: 0, served: 0, urgentOk: 0, revenue: 0, loss: 0,
    caught: 0, stock: {}, prices: {}, news: '', event: '',
    queue: [], staff: [], nextId: 1, up: {}, achv: {}, log: [], toastT: 0, uiT: 0
  };
  S.up = load('up', {});
  S.achv = load('achv', {});
  var bestDay = load('day', 1);
  var cv = $('cv'), r = null, glOK = false;
  try { r = new M3D.Renderer(cv); glOK = !!(r && !r.glError); } catch (e) { glOK = false; }
  function resize() {
    var w = cv.clientWidth || 900;
    cv.width = Math.min(1200, Math.round(w * Math.min(2, window.devicePixelRatio || 1)));
    cv.height = Math.round(cv.width * 500 / 900);
  }
  window.addEventListener('resize', resize);
  resize();

  function say(html) {
    S.log.unshift(html); if (S.log.length > 30) S.log.pop();
    $('log').innerHTML = S.log.map(function (x) { return '<div>' + x + '</div>'; }).join('');
  }
  function toast(text) { var t = $('toast'); t.textContent = text; t.classList.add('show'); S.toastT = 1.7; }
  function popCombo() {
    var c = $('comboPop');
    c.textContent = '×' + (1 + Math.min(1.2, S.combo * 0.12)).toFixed(2) + ' 零差错 ' + S.combo;
    c.classList.add('show'); setTimeout(function () { c.classList.remove('show'); }, 900);
  }
  function sfx(kind) {
    if (!window.YG || YG.sound === false) return;
    if (kind === 'good') YG.good();
    else if (kind === 'bad') YG.bad();
    else if (kind === 'perfect') { YG.tone(523, .09, 'sine', .07); setTimeout(function () { YG.tone(784, .12, 'sine', .07); }, 60); setTimeout(function () { YG.tone(1046, .16, 'sine', .06); }, 130); }
    else if (kind === 'coin') { YG.tone(880, .07, 'triangle', .06); setTimeout(function () { YG.tone(1174, .1, 'triangle', .05); }, 55); }
    else YG.click();
  }
  function addScore(n) { S.score = Math.max(0, S.score + Math.round(n)); if (window.YG) YG.best(ID, S.score); $('score').textContent = S.score; }
  function grantAchv(k) {
    if (S.achv[k]) return;
    S.achv[k] = true; save('achv', S.achv);
    for (var i = 0; i < ACHV.length; i++) if (ACHV[i].k === k) {
      toast('🏅 成就解锁：' + ACHV[i].n);
      say('<b>🏅 成就「' + ACHV[i].n + '」</b> — ' + ACHV[i].d + ' (+130 分)');
      addScore(130); sfx('perfect');
    }
  }
  function buyPrice(k) { return Math.max(1, Math.round((S.prices[k] || MEDS[0].base) * (1 - (S.up.shelf || 0) * 0.08))); }
  function dayOrderCount(day) { return day === 12 ? 20 : Math.min(17, 5 + day); }
  function dayLimit(day) { return day === 12 ? 102 : 74 + day * 2; }
  function eventFor(day) {
    if (day === 12) return '🦠 流感大爆发：急症占 40%，零转院才可三星';
    if (day === 9) return '📋 医保抽查：差错罚款翻倍';
    if (day === 7) return '🕵 假药风波：可疑处方比例上升';
    if (day === 4) return '🍂 换季感冒：急症开始增多';
    return '';
  }
  function makeNews() {
    var up = [], down = [];
    for (var i = 0; i < MEDS.length; i++) {
      var k = MEDS[i].k, f = 0.72 + Math.random() * 0.58;
      if (S.day >= 10 && k === 'anti') f += 0.2;
      S.prices[k] = Math.round(MEDS[i].base * f);
      if (S.prices[k] > MEDS[i].base * 1.2) up.push(MEDS[i].n);
      if (S.prices[k] < MEDS[i].base * 0.83) down.push(MEDS[i].n);
    }
    var txt = '早报：';
    if (up.length) txt += up.join('、') + '涨价 ';
    if (down.length) txt += (up.length ? '；' : '') + down.join('、') + '降价';
    if (!up.length && !down.length) txt += '药材行情平稳';
    return txt;
  }
  function syncStaff() {
    var want = S.up.hire || 0;
    while (S.staff.length < want) S.staff.push({ fatigue: 0, resting: false, restT: 0, served: 0 });
    while (S.staff.length > want) S.staff.pop();
  }

  function startNew() {
    S.phase = 'shop'; S.day = 1; S.cash = 200; S.rep = 60; S.score = 0;
    S.combo = 0; S.bestCombo = 0; S.streak = 0; S.speed = 1;
    S.queue = []; S.nextId = 1; S.log = [];
    S.up = load('up', {}); S.achv = load('achv', {});
    for (var i = 0; i < MEDS.length; i++) S.stock[MEDS[i].k] = [{ qty: 2, expire: 6 }];
    $('speedBtn').textContent = '⏩ 1× 速度';
    $('overlay').classList.add('hidden');
    say('<b>济世堂开门筹备。</b> 先按今日行情采购药品批次，注意效期，再点「开门接诊」。');
    beginDay();
  }
  function beginDay() {
    $('overlay').classList.add('hidden');
    S.phase = 'shop'; S.news = makeNews(); S.event = eventFor(S.day);
    S.dayTime = dayLimit(S.day); S.spawnT = 1.0; S.spawned = 0; S.dayOrders = dayOrderCount(S.day);
    S.errs = 0; S.served = 0; S.urgentOk = 0; S.revenue = 0; S.loss = 0; S.caught = 0;
    S.queue = []; S.combo = 0; syncStaff();
    for (var i = 0; i < S.staff.length; i++) { S.staff[i].resting = false; S.staff[i].restT = 0; }
    say('<b>第 ' + S.day + ' 日</b>　' + S.news + (S.event ? '<br><span style="color:#fca5a5">' + S.event + '</span>' : ''));
    renderUI();
  }
  function openShop() {
    if (S.phase !== 'shop') return;
    S.phase = 'open'; sfx('good'); toast('🩺 开门接诊！');
    say('候诊椅上坐满了街坊，先分诊急症，再核验处方。');
    renderUI();
  }
  function buyMed(k, qty) {
    if (S.phase !== 'shop') { toast('只能在晨间采购时段进货'); return; }
    var cost = buyPrice(k) * qty;
    if (S.cash < cost) { sfx('bad'); toast('现金不足'); return; }
    S.cash -= cost;
    var exp = S.day + medBy(k).life + (S.up.cold || 0) * 2;
    var found = false;
    for (var i = 0; i < S.stock[k].length; i++) if (S.stock[k][i].expire === exp) { S.stock[k][i].qty += qty; found = true; }
    if (!found) S.stock[k].push({ qty: qty, expire: exp });
    sfx('coin'); renderUI();
  }
  function buyUpgrade(k) {
    var u = null; for (var i = 0; i < UPGRADES.length; i++) if (UPGRADES[i].k === k) u = UPGRADES[i];
    if (!u) return;
    var lv = S.up[k] || 0; if (lv >= u.max) return;
    var c = upCost(u, lv);
    if (S.cash < c) { sfx('bad'); toast('现金不足，需要 ¥' + c); return; }
    S.cash -= c; S.up[k] = lv + 1; save('up', S.up); syncStaff();
    sfx('perfect'); toast('🔧 ' + u.n + ' Lv.' + (lv + 1));
    say('添置 <b>' + u.n + ' Lv.' + (lv + 1) + '</b> −¥' + c);
    renderUI();
  }
  function spawnPatient() {
    var urgentRate = S.day === 12 ? 0.40 : (S.day >= 4 ? 0.12 + (S.day - 4) * 0.02 : 0);
    var r = Math.random();
    var type = r < urgentRate ? 'urgent' : (r < 0.42 + urgentRate * 0.4 ? 'rx' : 'otc');
    var med = MEDS[Math.floor(Math.random() * MEDS.length)];
    var suspRate = S.day === 12 ? 0.24 : (S.day >= 7 ? 0.22 : (S.day >= 4 ? 0.16 : 0.10));
    var suspicious = type !== 'otc' && Math.random() < suspRate;
    var reasons = ['剂量超标 3 倍', '与在服药物配伍禁忌', '缺少医师签章', '超单次极量'];
    var reason = suspicious ? reasons[Math.floor(Math.random() * reasons.length)] : '';
    var patience = (type === 'urgent' ? 28 : (type === 'rx' ? 42 : 48)) * (1 + (S.up.display || 0) * 0.15) - S.day * 0.5;
    patience = Math.max(18, patience);
    var fee = Math.round(med.price * (type === 'urgent' ? 1.5 : (type === 'rx' ? 1.25 : 0.85)) * (1 + (S.up.sorter || 0) * 0.08));
    var name = PATIENTS[Math.floor(Math.random() * PATIENTS.length)];
    S.queue.push({
      id: S.nextId++, name: name, type: type, med: med.k, dose: (1 + Math.floor(Math.random() * 3)) + ' 片 / 次',
      suspicious: suspicious, reason: reason, status: 'wait', timeMax: patience, timeLeft: patience,
      fee: fee, autoT: 0
    });
  }
  function getRx(id) { for (var i = 0; i < S.queue.length; i++) if (S.queue[i].id === id) return S.queue[i]; return null; }
  function penalty(amt, rep) {
    var mult = S.day === 9 ? 2 : 1;
    S.cash -= amt * mult; S.rep = Math.max(0, S.rep - rep * mult);
    S.combo = 0; S.errs++; sfx('bad');
    toast('⚠ 差错！−¥' + amt * mult + ' · 口碑 −' + rep * mult);
    say('⚠ <b>处方差错</b>：罚金 ¥' + amt * mult + '，口碑 −' + rep * mult);
  }
  function verify(id, ok) {
    if (S.phase !== 'open') return;
    var o = getRx(id); if (!o || o.status !== 'wait') return;
    if (o.suspicious && !ok) {
      o.status = 'rejected'; S.caught++; S.rep = Math.min(100, S.rep + 2);
      addScore(70); sfx('perfect'); toast('🛡 成功拦截可疑处方！口碑 +2');
      say('🛡 <b>退回医师</b>：' + o.name + ' 的处方（' + o.reason + '），口碑 +2');
      if (S.caught >= 1) grantAchv('catch1');
    } else if (o.suspicious && ok) {
      penalty(40, 8);
      o.status = 'checked';
    } else if (!o.suspicious && !ok) {
      o.status = 'rejected'; S.rep = Math.max(0, S.rep - 1);
      sfx('bad'); toast('这张处方其实合规，误退口碑 −1');
      say('误退了 ' + o.name + ' 的合规处方，口碑 −1');
    } else {
      o.status = 'checked'; sfx('click'); toast('✅ 处方核验通过，请配药');
    }
    renderUI();
  }
  function fillRx(id) {
    if (S.phase !== 'open') return;
    var o = getRx(id); if (!o || o.status !== 'checked') return;
    if (!takeStock(o.med)) {
      var cost = Math.round(medBy(o.med).base * 2.4);
      if (S.cash < cost) { sfx('bad'); toast('库存与现金都不足，无法调货'); return; }
      S.cash -= cost;
      S.stock[o.med].push({ qty: 1, expire: S.day + medBy(o.med).life + (S.up.cold || 0) * 2 });
      takeStock(o.med);
      say('📦 紧急调货 ' + medBy(o.med).n + ' −¥' + cost);
    }
    o.status = 'filled'; sfx('click'); toast('💊 已按先到期先用配药，请复核');
    renderUI();
  }
  function deliverRx(id) {
    if (S.phase !== 'open') return;
    var o = getRx(id); if (!o || o.status !== 'filled') return;
    var ratio = clamp(o.timeLeft / o.timeMax, 0, 1);
    var mult = 1 + Math.min(1.2, S.combo * 0.12);
    var tip = Math.round(o.fee * ratio * 0.5 * mult);
    var earn = o.fee + tip;
    S.cash += earn; S.revenue += earn; S.served++;
    S.combo++; S.bestCombo = Math.max(S.bestCombo, S.combo);
    if (o.type === 'urgent' && ratio > 0) S.urgentOk++;
    S.rep = clamp(S.rep + (o.type === 'urgent' ? 2 : 1) + (S.up.sorter || 0) * 0.2, 0, 100);
    addScore(earn * 2 + 30 + (o.type === 'urgent' ? 40 : 0));
    popCombo(); sfx('coin');
    say((o.type === 'urgent' ? '🚑 急症及时处理 ' : '✅ 交付 ') + '<b>' + o.name + '</b> ' + medBy(o.med).n +
      ' +¥' + earn + (tip ? '（含小费 ¥' + tip + '）' : '') + (S.combo >= 2 ? ' · ' + S.combo + ' 连击' : ''));
    if (S.combo >= 20) grantAchv('combo20');
    if (S.urgentOk >= 10) grantAchv('urgent10');
    if (S.rep >= 95) grantAchv('fame');
    o.status = 'done';
    renderUI();
  }
  function restStaff() {
    var target = null;
    for (var i = 0; i < S.staff.length; i++) if (!target || S.staff[i].fatigue > target.fatigue) target = S.staff[i];
    if (!target) { toast('还没有雇佣药师'); return; }
    target.resting = true; target.restT = 8; target.fatigue = Math.max(0, target.fatigue - 45);
    sfx('click'); toast('☕ 安排药师轮休，疲劳 −45');
    renderUI();
  }
  function showOverlay(title, html, btn) {
    $('ovTitle').textContent = title; $('ovText').innerHTML = html; $('ovAgain').textContent = btn;
    $('overlay').classList.remove('hidden'); renderUI();
  }
  function checkFail() {
    if (S.cash < 0 || S.rep < 20) {
      S.phase = 'over';
      showOverlay('🛑 济世堂停业', '第 ' + S.day + ' 日经营失败：' + (S.cash < 0 ? '现金断裂' : '口碑跌破 20') +
        '。<br>本局得分 ' + S.score + '，最佳 ' + (YG.best(ID) || 0) + '。设备与成就保留，改日重开。', '重开新店');
      return true;
    }
    return false;
  }
  function endDay() {
    if (S.phase !== 'open') return;
    S.phase = 'dayend';
    for (var i = 0; i < S.queue.length; i++) if (S.queue[i].status !== 'done' && S.queue[i].status !== 'rejected') S.queue[i].status = 'left';
    var loss = 0;
    for (var k in S.stock) {
      var arr = S.stock[k];
      for (var j = arr.length - 1; j >= 0; j--) if (arr[j].expire <= S.day) {
        loss += arr[j].qty * buyPrice(k); arr.splice(j, 1);
      }
    }
    S.loss = loss;
    var rent = 40 + S.day * 4, wage = S.staff.length * 24;
    S.cash -= (rent + wage + loss);
    var target = 100 + S.day * 28;
    var star = (S.revenue >= target * 1.25 && S.errs === 0) ? 3 : (S.revenue >= target ? 2 : 1);
    if (S.day === 12 && S.urgentOk < Math.floor(dayOrderCount(12) * 0.35)) star = Math.min(star, 2);
    var bonus = star === 3 ? 70 : (star === 2 ? 30 : 0);
    S.cash += bonus;
    if (S.revenue >= target * 1.1 && S.errs <= 1) S.streak++; else S.streak = 0;
    var streakBonus = (S.streak === 3 ? 45 : (S.streak === 5 ? 100 : (S.streak >= 8 ? 200 : 0)));
    S.cash += streakBonus;
    addScore(star * 80 + streakBonus);
    if (loss === 0) grantAchv('noloss');
    if (S.revenue >= 500) grantAchv('rich');
    if (S.day >= 6) grantAchv('day6');
    if (S.day === 12 && S.urgentOk >= 8) grantAchv('flu');
    if (S.day >= bestDay) { bestDay = S.day; save('day', bestDay); }
    if (checkFail()) return;
    if (S.day >= DAYS) {
      S.phase = 'win'; grantAchv('day12');
      showOverlay('🏆 济世堂 · 全城连锁', '你守住了 12 个营业日与流感大爆发！<br>最终得分 <b>' + S.score + '</b> · 现金 ¥' + S.cash +
        ' · 口碑 ' + Math.round(S.rep) + ' · 零差错连击 ' + S.bestCombo, '再开一局');
      return;
    }
    showOverlay('📊 第 ' + S.day + ' 日结算 ' + new Array(star + 1).join('⭐'),
      '营收 ¥' + S.revenue + ' · 接诊 ' + S.served + ' · 拦截可疑 ' + S.caught + ' · 差错 ' + S.errs +
      '<br>租金 −¥' + rent + ' · 工资 −¥' + wage + ' · 过期报废 −¥' + loss +
      '<br>星级与连胜奖金 +¥' + (bonus + streakBonus) + ' · 现有现金 ¥' + S.cash,
      '进入第 ' + (S.day + 1) + ' 日');
  }
  function nextDay() {
    if (S.phase === 'dayend') { S.day++; beginDay(); }
    else if (S.phase === 'over' || S.phase === 'win' || S.phase === 'idle') startNew();
  }

  function staffTick(dt) {
    for (var i = 0; i < S.staff.length; i++) {
      var st = S.staff[i];
      if (st.resting) {
        st.restT -= dt;
        if (st.restT <= 0) { st.resting = false; st.restT = 0; say('☕ 药师休息结束，回到岗位'); }
        continue;
      }
      st.autoT -= dt;
      if (st.autoT > 0) continue;
      var otc = null;
      for (var j = 0; j < S.queue.length; j++) if (S.queue[j].status === 'wait' && S.queue[j].type === 'otc' && !S.queue[j].suspicious) { otc = S.queue[j]; break; }
      if (otc) {
        st.autoT = st.fatigue > 80 ? 12 : 6;
        st.fatigue = Math.min(100, st.fatigue + 14); st.served++;
        var earn = Math.round(otc.fee * 0.65);
        S.cash += earn; S.revenue += earn; S.served++; addScore(earn);
        otc.status = 'done'; sfx('click');
        say('👩‍⚕ 药师自动接诊 <b>' + otc.name + '</b> +¥' + earn + '（疲劳 ' + Math.round(st.fatigue) + '%）');
      } else st.autoT = 1.0;
    }
  }

  function update(dt) {
    if (S.toastT > 0) { S.toastT -= dt; if (S.toastT <= 0) $('toast').classList.remove('show'); }
    if (S.phase !== 'open') return;
    var d = dt * S.speed;
    S.dayTime -= d; S.spawnT -= d;
    if (S.spawnT <= 0 && S.spawned < S.dayOrders) {
      spawnPatient(); S.spawned++;
      S.spawnT = Math.max(2.4, 6.8 - S.day * 0.3) * (0.75 + Math.random() * 0.5);
    }
    for (var i = 0; i < S.queue.length; i++) {
      var o = S.queue[i];
      if (o.status === 'wait' || o.status === 'checked' || o.status === 'filled') {
        o.timeLeft -= d;
        if (o.timeLeft <= 0) {
          o.status = 'left'; S.combo = 0; S.rep = Math.max(0, S.rep - 6); S.errs++;
          sfx('bad'); toast('😣 ' + o.name + ' 等不及离店，口碑 −6');
          say('❌ <b>' + o.name + ' 耐心耗尽离店</b>，口碑 −6');
        }
      }
    }
    staffTick(d);
    S.queue = S.queue.filter(function (x) { return x.status !== 'done' && x.status !== 'rejected' && x.status !== 'left'; });
    var allStock = true;
    for (var m = 0; m < MEDS.length; m++) if (medQty(MEDS[m].k) <= 0) allStock = false;
    if (allStock) grantAchv('allstock');
    if (checkFail()) return;
    if (S.dayTime <= 0 || (S.spawned >= S.dayOrders && S.queue.length === 0)) { endDay(); return; }
    S.uiT += dt;
    if (S.uiT >= 0.22) { S.uiT = 0; renderUI(); }
  }

  function renderUI() {
    $('cash').textContent = '¥' + Math.round(S.cash);
    $('rep').textContent = Math.round(S.rep);
    $('extra').textContent = S.day + '/' + DAYS;
    $('best').textContent = YG.best(ID) || '--';
    $('eventBanner').textContent = S.event;
    var hud = '第 ' + S.day + '/' + DAYS + ' 日 · ' +
      (S.phase === 'shop' ? '晨间采购' : (S.phase === 'open' ? '接诊中 剩余 ' + Math.ceil(S.dayTime) + 's' : '日结')) +
      ' · 现金 ¥' + Math.round(S.cash) + ' · 口碑 ' + Math.round(S.rep) +
      ' · 零差错连击 ' + S.combo + '（×' + (1 + Math.min(1.2, S.combo * 0.12)).toFixed(2) + '）' +
      ' · 候诊 ' + S.queue.length + ' 人 · 已接诊 ' + S.served + '/' + S.dayOrders + (S.news ? '　｜　' + S.news : '');
    $('hudline').textContent = hud;

    var qh = '', waiting = S.queue.length;
    $('queueHint').textContent = '候诊 ' + waiting + ' · 已接诊 ' + S.served + '/' + S.dayOrders;
    if (!S.queue.length) qh = '<div style="color:var(--muted);font-size:12px;padding:10px 0">' + (S.phase === 'shop' ? '采购药品后点「开门接诊」' : '候诊区暂空……') + '</div>';
    for (var i = 0; i < S.queue.length; i++) {
      var o = S.queue[i], m = medBy(o.med);
      var typeLabel = o.type === 'urgent' ? '🔴 急症' : (o.type === 'rx' ? '🔵 处方' : '🟢 咨询/OTC');
      var showSuspect = o.suspicious && (S.up.autocheck || 0) > 0 && o.status === 'wait';
      var cls = (o.type === 'urgent' ? ' urgent' : '') + (showSuspect ? ' suspect' : '');
      var btns = '';
      if (S.phase === 'open') {
        if (o.status === 'wait') btns = '<button class="mini red" data-act="verify" data-id="' + o.id + '" data-ok="0">退回医师</button>' +
          '<button class="mini gold" data-act="verify" data-id="' + o.id + '" data-ok="1">确认合法</button>';
        else if (o.status === 'checked') btns = '<button class="mini gold" data-act="fill" data-id="' + o.id + '">💊 配药</button>';
        else if (o.status === 'filled') btns = '<button class="mini" data-act="deliver" data-id="' + o.id + '">✅ 复核交付</button>';
      }
      var statusText = o.status === 'wait' ? '待核验' : (o.status === 'checked' ? '已核验·待配药' : '已配药·待复核');
      qh += '<div class="rx' + cls + '">' +
        '<div class="top"><span>' + typeLabel + ' · ' + o.name + (showSuspect ? ' <span style="color:#facc15">⚠ 可疑处方</span>' : '') + '</span><span style="color:var(--gold)">¥' + o.fee + '</span></div>' +
        '<div class="meta">开具：<b style="color:var(--soft)">' + m.n + '</b> · ' + o.dose + ' · 效期至第 ' + (soonestExpire(o.med) === 999 ? '无货' : soonestExpire(o.med)) + ' 日 · ' + statusText + '</div>' +
        '<div class="bar"><i style="width:' + clamp(o.timeLeft / o.timeMax * 100, 0, 100) + '%;background:' + (o.timeLeft < 10 ? '#f87171' : 'var(--lime)') + '"></i></div>' +
        '<div class="row2"><span style="font-size:11px;color:var(--muted)">耐心 ' + Math.max(0, Math.ceil(o.timeLeft)) + 's' + (showSuspect ? ' · ' + o.reason : '') + '</span>' + btns + '</div></div>';
    }
    $('queueList').innerHTML = qh;

    var sh = '';
    if (S.staff.length) {
      for (var s = 0; s < S.staff.length; s++) {
        var st = S.staff[s];
        sh += '<span class="staffChip">👩‍⚕ 药师 ' + (s + 1) + ' · 疲劳 ' + Math.round(st.fatigue) + '%' + (st.resting ? ' ☕轮休中' : '') + '</span>';
      }
      sh += '<button class="mini" data-act="rest">☕ 安排轮休</button>';
    } else sh = '未雇佣药师 · 全部处方需亲自处理';
    $('staffBar').innerHTML = sh;

    var bh = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">' + S.news + ' · 现金 ¥' + Math.round(S.cash) + ' · 批次按先到期先用</div>';
    for (var q = 0; q < MEDS.length; q++) {
      var g = MEDS[q], upFlag = (S.prices[g.k] || g.base) > g.base * 1.18, dnFlag = (S.prices[g.k] || g.base) < g.base * 0.84;
      bh += '<div class="ingrow"><span><span style="color:' + g.color + '">●</span> ' + g.n + ' <b style="color:' + (upFlag ? '#f87171' : dnFlag ? '#a3e635' : 'var(--gold)') + '">¥' + buyPrice(g.k) +
        (upFlag ? '↑' : dnFlag ? '↓' : '') + '</b> · 库存 ' + medQty(g.k) + '（效期 D' + (soonestExpire(g.k) === 999 ? '--' : soonestExpire(g.k)) + '）</span>' +
        '<span class="row2"><button class="mini" data-act="buy" data-k="' + g.k + '" data-q="1">+1</button>' +
        '<button class="mini" data-act="buy" data-k="' + g.k + '" data-q="5">+5</button></span></div>';
    }
    bh += '<div class="row" style="margin-top:10px"><button class="gbtn primary" data-act="open">' +
      (S.phase === 'shop' ? '🩺 开门接诊' : (S.phase === 'open' ? '接诊中…' : '进入下一日')) + '</button></div>';
    $('panelBuy').innerHTML = bh;

    var uh = '';
    for (var u = 0; u < UPGRADES.length; u++) {
      var it = UPGRADES[u], lv = S.up[it.k] || 0, maxed = lv >= it.max;
      uh += '<div class="item"><span><b style="color:var(--soft)">' + it.n + '</b> Lv.' + lv + '/' + it.max +
        '<br><span style="color:var(--muted);font-size:10px">' + it.desc + '</span></span>' +
        '<button class="mini' + (maxed ? '' : ' gold') + '" data-act="up" data-k="' + it.k + '"' + (maxed ? ' disabled' : '') + '>' +
        (maxed ? '已满级' : '¥' + upCost(it, lv)) + '</button></div>';
    }
    $('panelUp').innerHTML = uh;

    var ah = '<div style="font-size:11px;color:var(--muted);margin-bottom:6px">已解锁 ' +
      Object.keys(S.achv).filter(function (k) { return S.achv[k]; }).length + '/' + ACHV.length +
      ' · 最高营业日 ' + bestDay + ' · 历史最佳 ' + (YG.best(ID) || 0) + '</div><div id="achv">';
    for (var a = 0; a < ACHV.length; a++) ah += '<span class="badge' + (S.achv[ACHV[a].k] ? ' got' : '') + '" title="' + ACHV[a].d + '">' + (S.achv[ACHV[a].k] ? '🏅 ' : '') + ACHV[a].n + '</span>';
    ah += '</div>';
    $('panelAchv').innerHTML = ah;
  }

  function drawScene() {
    if (!glOK || !r) return;
    var now = performance.now() / 1000;
    r.begin([0, 23, 21], [0, 0, 0], 54, 34, 92);
    r.draw('plane', { pos: [0, -.06, 0], scl: [38, 1, 38], color: '#1e3830' });
    r.draw('box', { pos: [0, .01, 4], scl: [26, .02, 4.5], color: '#334a40' });
    // 6 组药架
    for (var i = 0; i < MEDS.length; i++) {
      var gx = -10 + i * 4, gz = -6;
      r.push(); r.translate(gx, 0, gz);
      M3D.models.shelf(r, { color: '#6d533a' });
      if (medQty(MEDS[i].k) > 0) {
        r.draw('box', { pos: [0, 1.2, .55], scl: [1.5, .18, .25], color: MEDS[i].color, emis: .4 });
        r.draw('box', { pos: [0, 2.1, .55], scl: [1.5, .18, .25], color: MEDS[i].color, emis: .3 });
      } else {
        r.draw('box', { pos: [0, 1.2, .55], scl: [1.5, .18, .25], color: '#444', alpha: .5 });
      }
      r.pop();
    }
    // 配药柜台与叫号屏
    r.push(); r.translate(0, 0, -1);
    M3D.models.counter(r, { color: '#2f7a58', s: 1.6 });
    r.pop();
    r.draw('box', { pos: [0, 3.4, -2.2], scl: [3.2, 1.1, .18], color: '#0f2b22' });
    r.draw('box', { pos: [0, 3.4, -2.08], scl: [2.8, .75, .04], color: '#a3e635', emis: .45 });
    // 候诊队列
    for (var q = 0; q < S.queue.length && q < 8; q++) {
      var o = S.queue[q];
      var px = -7 + q * 2.1, pz = 5.5 + (q % 2) * .6;
      r.push(); r.translate(px, 0, pz);
      M3D.models.character(r, { color: o.type === 'urgent' ? '#f87171' : (o.type === 'rx' ? '#60a5fa' : '#a3e635') });
      if (o.type === 'urgent') {
        r.draw('sphere', { pos: [0, 2.2, 0], scl: [.32 + Math.sin(now * 9) * .08, .32, .32], color: '#ef4444', emis: .8 });
      }
      r.pop();
    }
    // 药师
    for (var s = 0; s < S.staff.length; s++) {
      var st = S.staff[s];
      r.push(); r.translate(s === 0 ? -2 : 2, 0, -2.5);
      M3D.models.character(r, { color: st.resting ? '#9ca3af' : '#e0f2fe', hair: '#1e3a5f' });
      r.pop();
    }
    // 玩家药师
    r.push(); r.translate(0, 0, 1.6);
    M3D.models.character(r, { color: '#a3e635', hair: '#2b1b12' });
    r.pop();
    // 配药机器人沿货架巡逻
    var rx = Math.sin(now * .6) * 10, rz = -3.6 + Math.cos(now * .6) * 1.5;
    r.push(); r.translate(rx, 0, rz); r.rotateY(now * .8);
    M3D.models.robot(r, { color: '#b8c8cc' });
    r.pop();
  }

  var last = performance.now();
  function frame(now) {
    var dt = Math.min(.06, (now - last) / 1000); last = now;
    update(dt); drawScene(); requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || t.tagName !== 'BUTTON') return;
    var act = t.getAttribute('data-act');
    if (act === 'buy') buyMed(t.getAttribute('data-k'), Number(t.getAttribute('data-q')));
    else if (act === 'open') { if (S.phase === 'shop') openShop(); else nextDay(); }
    else if (act === 'up') buyUpgrade(t.getAttribute('data-k'));
    else if (act === 'verify') verify(Number(t.getAttribute('data-id')), t.getAttribute('data-ok') === '1');
    else if (act === 'fill') fillRx(Number(t.getAttribute('data-id')));
    else if (act === 'deliver') deliverRx(Number(t.getAttribute('data-id')));
    else if (act === 'rest') restStaff();
    else return;
    renderUI();
  });
  document.querySelectorAll('.tab').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      ['buy', 'up', 'achv'].forEach(function (k) {
        $('panel' + k.charAt(0).toUpperCase() + k.slice(1)).classList.toggle('hidden', k !== b.getAttribute('data-tab'));
      });
    });
  });
  $('ovAgain').addEventListener('click', nextDay);
  $('newBtn').addEventListener('click', startNew);
  $('speedBtn').addEventListener('click', function () { S.speed = S.speed === 1 ? 2 : 1; this.textContent = '⏩ ' + S.speed + '× 速度'; sfx('click'); });
  $('soundBtn').addEventListener('click', function () { this.textContent = YG.toggleSound() ? '🔊 音效开' : '🔇 音效关'; });
  window.addEventListener('keydown', function (e) {
    if (S.phase === 'idle' && e.key === 'Enter') { startNew(); return; }
    if (S.phase === 'open' && e.key >= '1' && e.key <= '5') {
      var o = S.queue[Number(e.key) - 1]; if (!o) return;
      if (o.status === 'wait') verify(o.id, true);
      else if (o.status === 'checked') fillRx(o.id);
      else if (o.status === 'filled') deliverRx(o.id);
    }
    if (e.code === 'Space' && S.phase === 'open') {
      e.preventDefault();
      var first = S.queue[0]; if (!first) return;
      if (first.status === 'wait') verify(first.id, true);
      else if (first.status === 'checked') fillRx(first.id);
      else if (first.status === 'filled') deliverRx(first.id);
    }
  });

  $('best').textContent = YG.best(ID) || '--';
  drawScene();
})();
