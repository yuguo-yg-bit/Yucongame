/* 校园经营大师 · 设施建造 / 教师招聘 / 学期结算经营模拟 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var ID = 'school-sim';
  var FAC = [
    { name: '教室', icon: '🏫', cost: 180, upkeep: 10, lv: 1, tag: '教室', cap: 30 },
    { name: '实验室', icon: '🔬', cost: 260, upkeep: 18, lv: 1, tag: '实验', sci: 10 },
    { name: '图书馆', icon: '📚', cost: 200, upkeep: 12, lv: 1, tag: '图书', edu: 8 },
    { name: '操场', icon: '🏃', cost: 150, upkeep: 8, lv: 1, tag: '操场', rep: 1 },
    { name: '宿舍', icon: '🛏️', cost: 220, upkeep: 14, lv: 2, tag: '宿舍', cap: 20 },
    { name: '食堂', icon: '🍚', cost: 180, upkeep: 12, lv: 3, tag: '食堂', rep: 2 }
  ];
  var TEACHERS = [
    { name: '语文', icon: '📖', wage: 40, bonus: 5 },
    { name: '数学', icon: '📐', wage: 45, bonus: 6 },
    { name: '英语', icon: '🔤', wage: 45, bonus: 6 },
    { name: '科学', icon: '🧪', wage: 50, bonus: 7 }
  ];
  var SLOTS = 15, MAX_TERM = 12, TUITION = 30;
  var S = {};

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function effFee() { return Math.round(TUITION * S.feeMult); }
  function counts() {
    var c = [0, 0, 0, 0, 0, 0];
    S.cells.forEach(function (b) { if (b >= 0) c[b]++; });
    return c;
  }
  function capacity(c) { return c[0] * FAC[0].cap + c[4] * FAC[4].cap; }

  function reset(started) {
    S = {
      coins: 800, term: 1, rep: 40, students: 0, level: 1, graduates: 0,
      sel: 0, cursor: 0, demo: false, cells: [], hired: [false, false, false, false],
      feeMult: 1, over: false, started: !!started, revenue: 0
    };
    for (var i = 0; i < SLOTS; i++) S.cells.push(-1);
    $('overlay').classList.add('hidden');
    if (started) $('startOverlay').classList.add('hidden');
    else $('startOverlay').classList.remove('hidden');
    $('simLog').innerHTML = '';
    log('🏫 <b>学校立项</b>：先建教室，再聘老师，准备好后点「学期结算」招生。');
    render();
  }

  function log(html) {
    var el = $('simLog');
    el.insertAdjacentHTML('afterbegin', '<div>' + html + '</div>');
    while (el.children.length > 24) el.removeChild(el.lastChild);
  }
  function warn(msg) { log('<span class="warn">⚠ ' + msg + '</span>'); YG.bad(); }
  function score() {
    return Math.max(0, Math.round(S.coins + S.rep * 12 + S.graduates * 20 + (S.level - 1) * 300 + S.students * 4));
  }

  function finish(title, text, good) {
    if (S.over) return;
    S.over = true;
    var sc = score();
    var isNew = YG.best(ID, sc);
    $('ovTitle').textContent = title;
    $('ovText').textContent = text + ' 最终得分 ' + sc + '（毕业 ' + S.graduates + ' 人，声望 ' + S.rep + '）' + (isNew ? ' 🎉 新纪录！' : '');
    $('overlay').classList.remove('hidden');
    good ? YG.good() : YG.bad();
    render();
  }

  function render() {
    $('coins').textContent = '¥' + S.coins;
    $('term').textContent = S.term + '/' + MAX_TERM;
    $('students').textContent = S.students;
    $('rep').textContent = S.rep;
    $('best').textContent = YG.best(ID) || 0;

    $('facBar').innerHTML = FAC.map(function (f, i) {
      var locked = f.lv > S.level;
      return '<button class="fac-btn' + (i === S.sel ? ' sel' : '') + (locked ? ' locked' : '') + '" data-f="' + i + '">' +
        f.icon + ' ' + f.name + '<small>' + (locked ? S.level + ' 级解锁' : '¥' + f.cost + ' · 维护 ¥' + f.upkeep) + '</small></button>';
    }).join('');

    $('schoolGrid').innerHTML = S.cells.map(function (b, i) {
      var cls = 'slot' + (i === S.cursor ? ' cursor' : '') + (b < 0 ? ' empty' : '');
      return '<div class="' + cls + '" data-i="' + i + '">' +
        (b < 0 ? '＋' : FAC[b].icon + '<span class="tag">' + FAC[b].tag + '</span>') + '</div>';
    }).join('');

    $('teachers').innerHTML = TEACHERS.map(function (t, i) {
      var h = S.hired[i];
      return '<div class="tcard"><div class="ti">' + t.icon + '</div>' +
        '<div class="tn">' + t.name + '老师</div>' +
        '<div class="tw">薪水 ¥' + t.wage + '/学期</div>' +
        '<button data-t="' + i + '" class="' + (h ? 'hired' : '') + '">' +
        (h ? '✓ 已聘 (' + ['Q', 'W', 'E', 'T'][i] + ')' : '聘请 (' + ['Q', 'W', 'E', 'T'][i] + ')') + '</button></div>';
    }).join('');

    $('feeVal').textContent = Math.round(S.feeMult * 100) + '%';
    var c = counts(), cap = capacity(c);
    var upkeep = c.reduce(function (a, n, i) { return a + n * FAC[i].upkeep; }, 0);
    var wages = TEACHERS.reduce(function (a, t, i) { return a + (S.hired[i] ? t.wage : 0); }, 0);
    $('status').innerHTML = '教室 <b>' + c[0] + '</b>（容量 ' + cap + '）· 实验室 <b>' + c[1] + '</b> · 图书馆 <b>' + c[2] + '</b>' +
      ' · 在读 <b>' + S.students + '/' + cap + '</b> · 学费 <b>¥' + effFee() + '/生</b>' +
      ' · 学期支出 <b>¥' + (upkeep + wages) + '</b>（维护 ¥' + upkeep + ' + 薪水 ¥' + wages + '）';
    $('demoBtn').classList.toggle('on', S.demo);
    $('demoBtn').textContent = S.demo ? '✓ 拆除模式 (X)' : '拆除模式 (X)';
  }

  function select(f) {
    if (!S.started || S.over) return;
    if (FAC[f].lv > S.level) return warn('该设施需要学校 ' + FAC[f].lv + ' 级');
    S.sel = f; S.demo = false; YG.click(); render();
  }

  function act(i) {
    if (!S.started || S.over) return;
    S.cursor = i;
    var cur = S.cells[i];
    if (S.demo) {
      if (cur < 0) return warn('这里是空地，没有可拆除的设施');
      var refund = Math.floor(FAC[cur].cost / 2);
      S.coins += refund; S.cells[i] = -1;
      log('🧨 拆除 <b>' + FAC[cur].name + '</b>，返还 ¥' + refund);
      YG.click(); render(); return;
    }
    if (cur >= 0) { log('ℹ️ 这里已是 <b>' + FAC[cur].name + '</b>，按 X 进入拆除模式可清空。'); YG.click(); render(); return; }
    var f = S.sel;
    if (FAC[f].lv > S.level) return warn('该设施需要学校 ' + FAC[f].lv + ' 级');
    if (S.coins < FAC[f].cost) return warn('资金不足，建造需要 ¥' + FAC[f].cost);
    S.coins -= FAC[f].cost; S.cells[i] = f;
    log('🏗️ 建成 <b>' + FAC[f].name + '</b>，花费 ¥' + FAC[f].cost);
    YG.good(); render();
  }

  function hireToggle(i) {
    if (!S.started || S.over) return;
    if (i < 0 || i >= TEACHERS.length) return;
    S.hired[i] = !S.hired[i];
    log((S.hired[i] ? '✅ 聘请 <b>' : '↩️ 解聘 <b>') + TEACHERS[i].name + '老师</b>' + (S.hired[i] ? '，薪水 ¥' + TEACHERS[i].wage + '/学期。' : '。'));
    YG.click(); render();
  }

  function adjustFee(d) {
    if (!S.started || S.over) return;
    var nv = Math.round((S.feeMult + d * 0.1) * 10) / 10;
    nv = clamp(nv, 0.6, 1.6);
    if (nv === S.feeMult) return warn(d > 0 ? '已达学费上限' : '已达学费下限');
    S.feeMult = nv; YG.click(); render();
  }

  function nextTerm() {
    if (!S.started || S.over) return;
    var c = counts(), cap = capacity(c);
    var teachers = TEACHERS.filter(function (_, i) { return S.hired[i]; });
    if (c[0] === 0) return warn('请先建造至少一间教室才能招生');

    var grade = 55 + c[2] * FAC[2].edu + c[1] * FAC[1].sci + teachers.reduce(function (a, t) { return a + t.bonus; }, 0)
      + c[3] + c[5] * 2 + (Math.random() - 0.5) * 12;
    grade = clamp(grade, 0, 100);

    var room = Math.max(0, cap - S.students);
    var fresh = Math.round(clamp((S.rep - 20) / 6 + room * 0.35 * (1.7 - S.feeMult) + (Math.random() - 0.5) * 4, 0, room));
    S.students = Math.min(cap, S.students + fresh);

    var grad = Math.round(S.students * clamp(0.18 + (grade - 55) / 200, 0.05, 0.4));
    grad = Math.min(grad, S.students);
    S.students -= grad;
    S.graduates += grad;

    var tuition = S.students * effFee();
    var grant = Math.round(S.rep * 2.5);
    var upkeep = c.reduce(function (a, n, i) { return a + n * FAC[i].upkeep; }, 0);
    var wages = teachers.reduce(function (a, t) { return a + t.wage; }, 0);
    var income = tuition + grant;
    var costs = upkeep + wages;
    S.coins += income - costs;
    S.revenue += income;

    var repDelta = Math.round((grade - 60) / 8 + (fresh > 0 ? 1 : 0));
    S.rep = clamp(S.rep + repDelta, 0, 100);

    log('📅 <b>第 ' + S.term + ' 学期</b>：成绩 <b>' + Math.round(grade) + '</b>，招生 <b>' + fresh + '</b> 人，毕业 <b>' + grad + '</b> 人；学费 ¥' + tuition + ' + 拨款 ¥' + grant + ' − 支出 ¥' + costs + '，声望 ' + (repDelta >= 0 ? '+' : '') + repDelta);

    var ev = YG.randInt(10);
    if (ev === 0) { S.coins += 200; log('🏛️ 教育局专项拨款到账 <b>¥200</b>'); }
    else if (ev === 1) { S.rep = clamp(S.rep + 4, 0, 100); log('🎓 学生在竞赛中获奖，声望 <b>+4</b>'); }
    else if (ev === 2) { S.rep = clamp(S.rep - 3, 0, 100); log('📢 家长投诉增多，声望 <b>-3</b>'); }
    else if (ev === 3) { S.coins += 150; log('💌 优秀校友捐赠 <b>¥150</b>'); }
    else if (ev === 4) { S.students = Math.max(0, S.students - 3); log('🤒 流感请假，<b>3</b> 名学生转学'); }

    if (S.rep >= 60 && S.graduates >= 20 && S.level < 2) { S.level = 2; log('🌟 晋升 <b>2 级</b>，宿舍已解锁！'); YG.good(); }
    else if (S.rep >= 80 && S.graduates >= 80 && S.level < 3) { S.level = 3; log('🌟 晋升 <b>3 级</b>，食堂已解锁！'); YG.good(); }

    if (S.coins < 0) { finish('资金链断裂', '学校无力支付薪水与维护费，被迫停办。', false); return; }
    S.term++;
    if (S.term > MAX_TERM) {
      var win = S.rep >= 55 && S.graduates >= 120;
      finish(win ? '百年名校！' : '办学结束',
        win ? '桃李满天下，你的学校成了远近闻名的名校！' : '十二年过去，多建教室、聘名师、控制学费会办得更好。', win);
      return;
    }
    render();
  }

  $('facBar').addEventListener('click', function (e) {
    var b = e.target.closest('[data-f]'); if (b) select(Number(b.getAttribute('data-f')));
  });
  $('schoolGrid').addEventListener('click', function (e) {
    var c = e.target.closest('[data-i]'); if (c) act(Number(c.getAttribute('data-i')));
  });
  $('teachers').addEventListener('click', function (e) {
    var b = e.target.closest('[data-t]'); if (b) hireToggle(Number(b.getAttribute('data-t')));
  });
  $('feeDown').addEventListener('click', function () { adjustFee(-1); });
  $('feeUp').addEventListener('click', function () { adjustFee(1); });
  $('demoBtn').addEventListener('click', function () {
    if (!S.started || S.over) return;
    S.demo = !S.demo; YG.click(); render();
  });
  $('nextBtn').addEventListener('click', nextTerm);
  $('startBtn').addEventListener('click', function () { reset(true); YG.click(); });
  $('newBtn').addEventListener('click', function () { reset(true); YG.click(); });
  $('ovAgain').addEventListener('click', function () { reset(true); YG.click(); });

  document.addEventListener('keydown', function (e) {
    var k = e.key;
    if (k === 'r' || k === 'R') { reset(true); return; }
    if (!S.started || S.over) return;
    if (k >= '1' && k <= '6') { select(Number(k) - 1); e.preventDefault(); return; }
    if (k === 'ArrowLeft') { S.cursor = Math.max(0, S.cursor - 1); render(); e.preventDefault(); }
    else if (k === 'ArrowRight') { S.cursor = Math.min(SLOTS - 1, S.cursor + 1); render(); e.preventDefault(); }
    else if (k === 'ArrowUp') { S.cursor = Math.max(0, S.cursor - 5); render(); e.preventDefault(); }
    else if (k === 'ArrowDown') { S.cursor = Math.min(SLOTS - 1, S.cursor + 5); render(); e.preventDefault(); }
    else if (k === ' ' || k === 'Enter') { act(S.cursor); e.preventDefault(); }
    else if (k === 'q' || k === 'Q') hireToggle(0);
    else if (k === 'w' || k === 'W') hireToggle(1);
    else if (k === 'e' || k === 'E') hireToggle(2);
    else if (k === 't' || k === 'T') hireToggle(3);
    else if (k === '[') { adjustFee(-1); e.preventDefault(); }
    else if (k === ']') { adjustFee(1); e.preventDefault(); }
    else if (k === 'x' || k === 'X') { S.demo = !S.demo; YG.click(); render(); }
    else if (k === 'n' || k === 'N') nextTerm();
  });

  reset(false);
})();
