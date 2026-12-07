/* 玉国游戏 · 医院模拟：病人流 / 分诊 / 医生疲劳 / 科室成长 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };

  var PHASES = [
    { name: '社区诊所', kpi: 4, fameGoal: 45, diseases: ['cold', 'gastro', 'fever'], spawn: 3.0, seats: 5 },
    { name: '综合医院', kpi: 6, fameGoal: 85, diseases: ['cold', 'gastro', 'fever', 'fracture', 'flu'], spawn: 2.4, seats: 7 },
    { name: '区域中心', kpi: 9, fameGoal: 135, diseases: ['cold', 'gastro', 'fever', 'fracture', 'flu', 'heart', 'neuro'], spawn: 1.9, seats: 9 },
    { name: '三甲名院', kpi: 12, fameGoal: 200, diseases: ['cold', 'gastro', 'fever', 'fracture', 'flu', 'heart', 'neuro', 'trauma'], spawn: 1.5, seats: 12 }
  ];
  var DIS = {
    cold:    { name: '普通感冒', ic: '🤧', dept: '门诊', fee: 22, dur: 2, lv: '普通' },
    gastro:  { name: '急性肠胃炎', ic: '🤢', dept: '门诊', fee: 28, dur: 2, lv: '普通' },
    fever:   { name: '高热惊厥', ic: '🌡️', dept: '门诊', fee: 45, dur: 3, lv: '急症' },
    fracture:{ name: '骨折', ic: '🦴', dept: '放射科', fee: 62, dur: 3, lv: '急症' },
    flu:     { name: '流行性感冒', ic: '🦠', dept: '隔离室', fee: 58, dur: 3, lv: '传染' },
    heart:   { name: '心肌梗死', ic: '💓', dept: '急诊', fee: 105, dur: 4, lv: '危重' },
    neuro:   { name: '脑震荡', ic: '🧠', dept: '手术室', fee: 135, dur: 4, lv: '危重' },
    trauma:  { name: '多发伤', ic: '🚑', dept: 'ICU', fee: 185, dur: 5, lv: '危重' }
  };
  var DEPTS = [
    { key: '门诊', ic: '🩺' }, { key: '检验科', ic: '🧪', cost: 300 },
    { key: '隔离室', ic: '🦠', cost: 450 }, { key: '放射科', ic: '🩻', cost: 600 },
    { key: '急诊', ic: '🚑', cost: 800 }, { key: '手术室', ic: '🔪', cost: 1200 },
    { key: 'ICU', ic: '💉', cost: 1800 }
  ];
  var NAMES = ['林医生', '陈医生', '王医生', '赵医生', '周医生', '吴医生', '郑医生', '孙医生'];
  var AVATARS = ['👨‍⚕️', '👩‍⚕️', '🧑‍⚕️', '👨‍⚕️', '👩‍⚕️'];
  var S = {}, timer = null, pid = 0, did = 0, bannerTimer = null;

  function fresh() {
    S = {
      money: 800, fame: 20, phase: 0, day: 1, hour: 0, tick: 0,
      patients: [], doctors: [], depts: { '门诊': true }, equip: 0,
      cured: 0, dayCured: 0, phaseCured: 0, accidents: 0, misses: 0,
      stars: [], selected: null, running: false, over: false,
      pendingNext: false, spawnAcc: 0
    };
    did = 0; pid = 0;
    S.doctors.push(newDoc());
    $('simLog').innerHTML = '';
    log('<b>开业</b>：一间诊室、一位医生，玉国医疗集团的成绩从今天写起。');
    $('overlay').classList.add('hidden');
    clearInterval(timer);
    timer = setInterval(tick, 1000);
    hud(); render();
  }
  function newDoc() {
    var i = did++;
    return { id: i, name: NAMES[i % NAMES.length], av: AVATARS[i % AVATARS.length],
      skill: 2 + (i > 2 ? 1 : 0), fatigue: 0, busy: 0, patient: null, treated: 0 };
  }
  function ph() { return PHASES[S.phase]; }
  function crisis() { return S.day % 3 === 0; }

  function log(html) {
    var el = $('simLog');
    el.insertAdjacentHTML('afterbegin', '<div>' + html + '</div>');
    while (el.children.length > 40) el.removeChild(el.lastChild);
  }
  function floatText(txt, color) {
    var d = document.createElement('div');
    d.className = 'float'; d.textContent = txt;
    d.style.color = color || '#a3e635';
    d.style.left = (window.innerWidth * (0.2 + Math.random() * 0.6)) + 'px';
    d.style.top = (window.innerHeight * (0.35 + Math.random() * 0.25)) + 'px';
    document.body.appendChild(d);
    setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 950);
  }
  function banner(txt) {
    var b = $('banner'); b.textContent = txt; b.classList.add('show');
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(function () { b.classList.remove('show'); }, 1500);
  }
  function toneGood() { YG.good(); }
  function toneBad() { YG.bad(); }

  function hud() {
    $('money').textContent = '¥' + Math.floor(S.money);
    $('fame').textContent = Math.floor(S.fame);
    $('level').textContent = (S.phase + 1) + ' · ' + ph().name;
    $('day').textContent = S.day + (crisis() ? ' ⚠' : '');
    $('best').textContent = YG.best('hospital_best') || 1;
    $('phaseTag').textContent = ph().name + (crisis() ? ' · 危机日' : '');
    $('kpiText').innerHTML = '今日目标：治愈 <b>' + S.dayCured + '/' + ph().kpi + '</b>' +
      '　·　累计治愈 ' + S.cured + '　·　事故 ' + S.accidents;
    $('kpiBar').style.width = Math.min(100, S.dayCured / ph().kpi * 100) + '%';
    $('clock').textContent = String(8 + S.hour).padStart(2, '0') + ':00';
    $('costHire').textContent = '¥' + hireCost() + ' · 提升吞吐';
    $('costTrain').textContent = '¥' + trainCost() + ' · 技能+1';
    $('costEquip').textContent = '¥' + equipCost() + ' · 治愈率+';
  }
  function hireCost() { return 250 + S.doctors.length * 90; }
  function trainCost() { return 240 + S.doctors.length * 40; }
  function equipCost() { return 400 + S.equip * 260; }

  function render() {
    var q = $('queue');
    var waiting = S.patients.filter(function (p) { return p.status === 'waiting'; });
    $('queueCount').textContent = waiting.length + ' / ' + ph().seats;
    if (!waiting.length) q.innerHTML = '<div style="font-size:11px;color:var(--muted);padding:10px;text-align:center">候诊区暂时空着…</div>';
    else q.innerHTML = waiting.map(function (p) {
      var d = DIS[p.dis];
      var cls = 'patient' + (S.selected === p.id ? ' sel' : '') +
        (d.lv === '急症' || d.lv === '危重' ? ' urgent' : d.lv === '传染' ? ' ill' : '');
      var pc = p.patience > 55 ? '#4ade80' : p.patience > 28 ? '#fbbf24' : '#f87171';
      return '<div class="' + cls + '" data-p="' + p.id + '">' +
        '<span class="p-ic">' + d.ic + '</span><div class="p-meta">' +
        '<div class="p-name">' + p.name + '</div>' +
        '<div class="p-dis">' + d.name + ' · 需' + d.dept + '</div>' +
        '<div class="pat-bar"><i style="width:' + Math.max(0, p.patience) + '%;background:' + pc + '"></i></div>' +
        '</div><span class="p-tag' + (d.lv === '传染' ? ' ill' : '') + '">' + d.lv + '</span></div>';
    }).join('');

    $('staff').innerHTML = S.doctors.map(function (d) {
      var busy = d.busy > 0;
      var fc = d.fatigue > 85 ? '#f87171' : d.fatigue > 65 ? '#fbbf24' : 'linear-gradient(90deg,#4ade80,#a3e635)';
      return '<div class="doctor' + (busy ? ' busy' : '') + (d.fatigue > 70 ? ' tired' : '') + '" data-d="' + d.id + '">' +
        '<div class="d-av">' + d.av + '</div><div class="d-meta">' +
        '<div class="d-name">' + d.name + ' <span style="color:var(--lime)">Lv.' + d.skill + '</span></div>' +
        '<div class="d-info">' + (busy ? '接诊中 · 剩余 ' + d.busy + ' 小时' : '空闲 · 治愈 ' + d.treated + ' 人') + '</div>' +
        '<div class="d-bar"><i style="width:' + Math.max(0, 100 - d.fatigue) + '%;background:' + fc + '"></i></div>' +
        '</div><button class="d-rest" data-rest="' + d.id + '">休 ' + Math.floor(d.fatigue) + '</button></div>';
    }).join('');

    $('depts').innerHTML = DEPTS.map(function (x) {
      var open = !!S.depts[x.key];
      return '<div class="dept' + (open ? ' open' : '') + '">' + x.ic + ' ' + x.key + (open ? ' ✓' : '') + '</div>';
    }).join('');
    hud();
  }

  function spawnPatient(force) {
    var list = ph().diseases;
    var key;
    if (force) {
      var crit = list.filter(function (k) { return DIS[k].lv !== '普通'; });
      key = crit.length ? crit[YG.randInt(crit.length)] : list[YG.randInt(list.length)];
    } else {
      var r = Math.random();
      var pool = r < .58 ? list.filter(function (k) { return DIS[k].lv === '普通'; }) :
                 r < .84 ? list.filter(function (k) { return DIS[k].lv === '急症' || DIS[k].lv === '危重'; }) :
                           list.filter(function (k) { return DIS[k].lv === '传染'; });
      if (!pool.length) pool = list;
      key = pool[YG.randInt(pool.length)];
    }
    var waiting = S.patients.filter(function (p) { return p.status === 'waiting'; }).length;
    var names = ['患者', '阿玉', '小国', '陈先生', '李阿姨', '王同学', '张师傅', '刘奶奶', '赵大叔'];
    if (waiting >= ph().seats) {
      S.fame = Math.max(0, S.fame - 2); S.misses++;
      log('<span class="bad">候诊区满员，' + names[YG.randInt(names.length)] + '转身离开（声望 -2）</span>');
      toneBad(); return;
    }
    var d = DIS[key];
    S.patients.push({ id: ++pid, name: names[YG.randInt(names.length)] + (YG.randInt(90) + 10),
      dis: key, patience: 100, status: 'waiting', doctor: null });
    log('🚶 新病人：<b>' + d.name + '</b>（需' + d.dept + '）到院');
    YG.tone(520, .06, 'triangle', .035);
  }

  function assign(docId) {
    var doc = S.doctors.filter(function (d) { return d.id === docId; })[0];
    if (!doc || doc.busy > 0 || S.selected == null) return;
    var p = S.patients.filter(function (x) { return x.id === S.selected && x.status === 'waiting'; })[0];
    if (!p) { S.selected = null; return; }
    var d = DIS[p.dis];
    if (!S.depts[d.dept]) {
      S.fame = Math.max(0, S.fame - 1);
      log('<span class="bad">误诊：没有「' + d.dept + '」，无法接诊 ' + d.name + '（声望 -1）</span>');
      floatText('-1 声望', '#f87171'); toneBad(); S.selected = null; hud(); return;
    }
    var spd = 1 + (doc.skill - 1) * .14 - (doc.fatigue > 70 ? .25 : 0);
    doc.busy = Math.max(1, Math.round(d.dur / spd));
    doc.patient = p.id; p.status = 'treating'; p.doctor = doc.id;
    S.selected = null;
    log('🩺 <b>' + doc.name + '</b> 接诊 ' + d.name + '，预计 ' + doc.busy + ' 小时');
    YG.click(); render();
  }

  function finishTreat(doc) {
    var p = S.patients.filter(function (x) { return x.id === doc.patient; })[0];
    doc.patient = null;
    if (!p) return;
    var idx = S.patients.indexOf(p); if (idx >= 0) S.patients.splice(idx, 1);
    var d = DIS[p.dis];
    var accident = doc.fatigue > 88 && Math.random() < .18;
    var mis = !accident && Math.random() < Math.max(.03, .26 - (doc.skill - 1) * .05 - (S.depts['检验科'] ? .13 : 0) - S.equip * .025);
    if (accident) {
      S.accidents++; S.money -= 45; S.fame = Math.max(0, S.fame - 7);
      log('<span class="bad">💥 <b>医疗事故！</b>' + doc.name + ' 疲劳过度，' + d.name + '病情恶化（¥-45，声望 -7）</span>');
      floatText('事故 -45', '#f87171'); toneBad();
    } else if (mis) {
      S.money += d.fee * .4; S.fame = Math.max(0, S.fame - 2);
      log('<span class="warn">⚠ 误诊 ' + d.name + '，收入减半（声望 -2）</span>');
      floatText('误诊', '#fbbf24'); toneBad();
    } else {
      var income = d.fee * (1 + (doc.skill - 1) * .18) * (1 + S.fame / 320) * (1 + S.equip * .07);
      S.money += income;
      var fameGain = d.lv === '危重' ? 5 : d.lv === '急症' || d.lv === '传染' ? 3 : 2;
      S.fame += fameGain; S.cured++; S.dayCured++;
      doc.treated++;
      log('✅ <b>' + doc.name + '</b> 治愈 ' + d.name + '，收入 <b>¥' + Math.floor(income) + '</b>，声望 +' + fameGain);
      floatText('+¥' + Math.floor(income), '#a3e635'); toneGood();
    }
    doc.fatigue = Math.min(100, doc.fatigue + d.dur * 5 + 8);
    render();
  }

  function restDoc(id) {
    var doc = S.doctors.filter(function (d) { return d.id === id; })[0];
    if (!doc || doc.busy > 0) return;
    doc.fatigue = Math.max(0, doc.fatigue - 38);
    log('☕ <b>' + doc.name + '</b> 去休息室，疲劳降至 ' + Math.floor(doc.fatigue));
    YG.click(); render();
  }

  function endDay() {
    var ok = S.dayCured >= ph().kpi;
    var bonus = ok ? 40 + S.phase * 35 + S.dayCured * 3 : 0;
    if (ok) { S.money += bonus; S.fame += 4; }
    else S.fame = Math.max(0, S.fame - 6);
    S.phaseCured += S.dayCured;
    log(ok ? '<b>📅 第 ' + S.day + ' 天达标</b>，奖金 ¥' + bonus :
             '<span class="warn">📅 第 ' + S.day + ' 天未达标，声望 -6</span>');
    banner(ok ? '第 ' + S.day + ' 天达标  ★' : '第 ' + S.day + ' 天未达标');
    if (S.money < 0 || S.fame <= 0) { fail(S.money < 0 ? '资金链断裂，医院被迫停业。' : '声望崩盘，病人不再上门。'); return; }
    if (S.day % 3 === 0) { endPhase(); return; }
    S.day++; S.dayCured = 0; S.hour = 0; render();
  }

  function score() {
    return Math.max(0, Math.floor(S.phase * 1400 + S.cured * 12 + S.fame * 2 +
      S.stars.reduce(function (a, b) { return a + b * 160; }, 0) - S.accidents * 35));
  }
  function endPhase() {
    S.running = false;
    var oldName = ph().name;
    var stars = 1 + (S.phaseCured >= ph().kpi * 3 - 1 ? 1 : 0) + (S.fame >= ph().fameGoal ? 1 : 0);
    stars = Math.max(1, Math.min(3, stars));
    S.stars.push(stars);
    var total = score();
    if (S.phase >= PHASES.length - 1) { win(stars, total); return; }
    var next = PHASES[S.phase + 1];
    $('ovTitle').textContent = '阶段达成 · ' + '★'.repeat(stars) + '☆'.repeat(3 - stars);
    $('ovText').innerHTML = '你把「' + oldName + '」经营到了新高度。<br>累计治愈 <b>' + S.cured +
      '</b> 人 · 声望 <b>' + Math.floor(S.fame) + '</b> · 事故 ' + S.accidents +
      ' 起<br>下一阶段：<b>' + next.name + '</b>（新病症、新病人潮）';
    $('ovAgain').textContent = '进入下一阶段';
    $('overlay').classList.remove('hidden');
    S.pendingNext = true;
    S.phase++;
    S.day = 1; S.dayCured = 0; S.phaseCured = 0; S.hour = 0;
    S.money += 180 * S.phase;
    S.patients = [];
    hud(); render();
    toneGood();
  }
  function nextPhase() {
    S.pendingNext = false;
    $('overlay').classList.add('hidden');
    S.running = true;
    log('🏆 医院升级为 <b>' + ph().name + '</b>，新的挑战开始了！');
    banner('新阶段 · ' + ph().name);
    render();
  }
  function fail(reason) {
    S.over = true; S.running = false; S.pendingNext = false; clearInterval(timer);
    var sc = score(), isNew = YG.best('hospital_best', sc);
    $('ovTitle').textContent = '医院停业';
    $('ovText').innerHTML = reason + '<br>坚持第 <b>' + S.day + '</b> 天 · ' + ph().name +
      ' · 治愈 <b>' + S.cured + '</b> 人 · 总分 <b>' + sc + '</b>' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '重新开业';
    $('overlay').classList.remove('hidden'); toneBad(); hud();
  }
  function win(stars, total) {
    S.over = true; S.running = false; S.pendingNext = false; clearInterval(timer);
    var isNew = YG.best('hospital_best', total);
    $('ovTitle').textContent = '🏆 三甲名院 · ' + '★'.repeat(stars);
    $('ovText').innerHTML = '你从一间小诊所起家，最终建成玉国医疗集团的旗舰医院！<br>治愈 <b>' + S.cured +
      '</b> 人 · 最终声望 <b>' + Math.floor(S.fame) + '</b> · 事故 ' + S.accidents +
      ' 起 · 总分 <b>' + total + '</b>' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再开一家';
    $('overlay').classList.remove('hidden'); toneGood(); hud();
  }

  function tick() {
    if (!S.running || S.over) return;
    S.tick++; S.hour++;
    var wage = S.doctors.reduce(function (a, d) { return a + d.skill * .8 * (1 + S.phase * .25); }, 0);
    var maint = Object.keys(S.depts).length * 1.8 + S.equip * .7;
    S.money -= wage + maint;

    var hasFlu = S.patients.some(function (p) { return p.status === 'waiting' && p.dis === 'flu'; });
    S.patients.slice().forEach(function (p) {
      if (p.status !== 'waiting') return;
      var d = DIS[p.dis];
      var drop = d.lv === '普通' ? 3 : d.lv === '急症' ? 4.5 : d.lv === '传染' ? 4 : 6;
      if (hasFlu && !S.depts['隔离室'] && p.dis !== 'flu') drop += 2.5;
      p.patience -= drop;
      if (p.patience <= 0) {
        var idx = S.patients.indexOf(p); if (idx >= 0) S.patients.splice(idx, 1);
        S.fame = Math.max(0, S.fame - 3); S.misses++;
        log('<span class="bad">😞 ' + d.name + ' 等不及离院（声望 -3）</span>');
        toneBad();
      }
    });
    if (hasFlu && !S.depts['隔离室'] && S.tick % 3 === 0)
      log('<span class="warn">⚠ 院内出现流感传播风险，建议建隔离室</span>');

    S.doctors.forEach(function (d) {
      if (d.busy > 0) {
        d.busy--;
        if (d.busy === 0) finishTreat(d);
      } else if (d.fatigue > 40) d.fatigue = Math.max(0, d.fatigue - 1.2);
    });

    S.spawnAcc += 1;
    var interval = ph().spawn * (crisis() ? .62 : 1);
    if (S.spawnAcc >= interval) {
      S.spawnAcc = 0;
      spawnPatient(crisis() && Math.random() < .38);
      if (crisis() && Math.random() < .2) spawnPatient(false);
    }

    if (S.money < 0) { fail('资金链断裂，连工资都发不出了。'); return; }
    if (S.fame <= 0) { fail('声望归零，再也没有病人愿意来。'); return; }
    if (S.hour >= 12) endDay();
    render();
  }

  var ACT = {
    hire: function () {
      var c = hireCost();
      if (S.money < c) return no('资金不足 ¥' + c);
      S.money -= c; S.doctors.push(newDoc());
      log('👨‍⚕️ <b>招募医生</b>，现有 ' + S.doctors.length + ' 位'); toneGood();
    },
    train: function () {
      var c = trainCost();
      var doc = S.doctors.slice().sort(function (a, b) { return a.skill - b.skill; })[0];
      if (!doc || doc.skill >= 6) return no('医生技能已满级');
      if (S.money < c) return no('资金不足 ¥' + c);
      S.money -= c; doc.skill++;
      log('📚 <b>' + doc.name + '</b> 完成培训，技能升至 Lv.' + doc.skill); toneGood();
    },
    equip: function () {
      var c = equipCost();
      if (S.money < c) return no('资金不足 ¥' + c);
      S.money -= c; S.equip++;
      log('⚙️ <b>设备升级</b>至 ' + S.equip + ' 级，治愈率与收入提升'); toneGood();
    },
    ad: function () {
      if (S.money < 120) return no('资金不足 ¥120');
      S.money -= 120; S.fame += 8;
      log('📢 宣传推广，声望 +8'); YG.click();
    }
  };
  var ACT_KEY = { '检验科': 'lab', '隔离室': 'iso', '放射科': 'radio', '急诊': 'er', '手术室': 'or', 'ICU': 'icu' };
  DEPTS.forEach(function (x) {
    if (!x.cost) return;
    ACT[ACT_KEY[x.key]] = function () {
      if (S.depts[x.key]) return no('「' + x.key + '」已建成');
      if (S.money < x.cost) return no('资金不足 ¥' + x.cost);
      S.money -= x.cost; S.depts[x.key] = true;
      log('🏗️ <b>' + x.key + '</b> 建成！可接诊对应病症'); toneGood();
      banner(x.key + ' 落成');
    };
  });
  function no(msg) {
    $('simLog').insertAdjacentHTML('afterbegin', '<div style="color:#fca5a5">⚠ ' + msg + '</div>');
    toneBad();
  }

  $('queue').addEventListener('click', function (e) {
    var el = e.target.closest('[data-p]'); if (!el || !S.running) return;
    var id = +el.dataset.p;
    S.selected = S.selected === id ? null : id;
    YG.click(); render();
  });
  $('staff').addEventListener('click', function (e) {
    var rest = e.target.closest('[data-rest]');
    if (rest) { restDoc(+rest.dataset.rest); return; }
    var el = e.target.closest('[data-d]'); if (!el || !S.running) return;
    assign(+el.dataset.d);
  });
  $('shop').addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b || !S.running || S.over) return;
    if (ACT[b.dataset.act]) ACT[b.dataset.act]();
    render();
  });
  $('newBtn').addEventListener('click', function () {
    fresh(); S.running = true; banner('开业！');
  });
  $('ovAgain').addEventListener('click', function () {
    if (S.over) { fresh(); S.running = true; banner('重新开业'); }
    else if (S.pendingNext) nextPhase();
    else { fresh(); S.running = true; banner('开业！'); }
  });

  fresh();
  // 初次进入显示世界观介绍，点击「开业接诊」后开始经营
  $('ovTitle').textContent = '玉国医疗集团';
  $('ovText').innerHTML = '你被任命为院长。从一间社区诊所开始，用有限资金与医生体力接诊病人、扩建科室，把医院做成三甲名院。<br>点病人 → 点医生即可接诊；点「休」让疲劳医生休息。';
  $('ovAgain').textContent = '开业接诊';
  $('overlay').classList.remove('hidden');
})();
