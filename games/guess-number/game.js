(function () {
  'use strict';
  var ID = 'guess-number';
  var $ = function (id) { return document.getElementById(id); };

  /* ===== 案件配置：12 案 / 4 章 ===== */
  var CASES = [
    { ch: 1, name: '丢失的货单', len: 3, max: 10, rep: false, silent: 0, tg: '「三号码已改，速查仓单。」——截获于码头无线电。', story: '码头仓库的货单密码被篡改。三个数字，简单的开始。' },
    { ch: 1, name: '夜班列车', len: 3, max: 9, rep: false, silent: 0, tg: '「末班列车载着账本，站点代号三位数。」', story: '账本在夜车上。列车长只记得一个三位数代号。' },
    { ch: 1, name: '空号电报', len: 3, max: 8, rep: false, silent: 0, tg: '「反复拨打的空号，藏着接头暗号。」', story: '空号背后是地下钱庄的接头暗号。三名联络员已就位。' },
    { ch: 2, name: '双重保险', len: 4, max: 10, rep: false, silent: 0, tg: '「保险柜四位数，每张脸都是唯一。」', story: '进入第二章：数字不再重复，四位数让可能性爆炸。' },
    { ch: 2, name: '银行金库', len: 4, max: 9, rep: false, silent: 0, tg: '「金库守卫换班，密码写在考勤表背面。」', story: '金库守卫的考勤表里，藏着四位数轮换密码。' },
    { ch: 2, name: '伪钞工坊', len: 4, max: 9, rep: true, silent: 0, tg: '「同一数字出现两次，是伪钞的印花。」', story: '伪钞工坊用重复数字做暗记——密码里可能有重复位。' },
    { ch: 3, name: '静默频段', len: 4, max: 8, rep: false, silent: 3, tg: '「敌人启用静默协议，每隔几次才吐露线索。」', story: '反侦察开始：每 3 次破译，只有一次会返回完整线索。' },
    { ch: 3, name: '双面间谍', len: 4, max: 8, rep: false, silent: 3, tg: '「他有两个身份，数字也能分饰两角。」', story: '双面间谍的账户密码，重复的数字是他摇摆的证明。' },
    { ch: 3, name: '断线信号', len: 4, max: 7, rep: true, silent: 3, tg: '「信号时断时续，机会所剩无几。」', story: '只有 7 次机会，重复的密码，断续的线索。深呼吸。' },
    { ch: 4, name: '深海保险箱', len: 5, max: 8, rep: false, silent: 0, tg: '「沉船里的保险箱，五位数开启。」', story: '终章：五位数密码，可能性以万计。' },
    { ch: 4, name: '卫星密钥', len: 5, max: 8, rep: true, silent: 0, tg: '「卫星链路已加密，密钥五位。」', story: '卫星密钥允许重复——更大的空间，更少的容错。' },
    { ch: 4, name: '幽灵协议', len: 5, max: 7, rep: true, silent: 4, boss: true, tg: '「幽灵协议已激活。这是最后一次机会。」', story: 'BOSS · 幽灵协议：五位重复密码、7 次机会、每 4 次才吐露一次线索。破译它，你就出师了。' }
  ];
  var CH_NAMES = { 1: '见习电报员', 2: '密码学专家', 3: '反侦察高手', 4: '王牌破译员' };
  var RANKS = ['见习', '学员', '专员', '主任', '督察', '专家', '高级专家', '王牌'];
  var STORY = [
    '【第一章 · 见习电报员】你领到第一台破译机。捡起最基础的线索，开始你的情报生涯。',
    '【第二章 · 密码学专家】敌人升级了密码：数字不再重复。你需要更严谨的推理链。',
    '【第三章 · 反侦察高手】静默协议启用。在信息稀缺时，每一次猜测都要更有价值。',
    '【第四章 · 王牌破译员】直面幽灵协议。这是对你全部技巧的终极考验。'
  ];
  var ACHS = [
    { k: 'first', i: '🎯', n: '首次破译' }, { k: 'star5', i: '⭐', n: '5 个三星' },
    { k: 'nohint', i: '🧠', n: '无提示破译' }, { k: 'streak5', i: '🔥', n: '连胜 5' },
    { k: 'boss', i: '👻', n: '破译幽灵协议' }, { k: 'daily3', i: '📅', n: '每日密电 3 次' },
    { k: 'flawless', i: '💎', n: '一次猜中' }, { k: 'allclear', i: '🏆', n: '通关 12 案' }
  ];

  /* ===== 运行状态 ===== */
  var S = {
    caseIdx: 0, target: [], tries: 0, chance: 0, clues: [],
    solvedStars: 0, coins: 0, exp: 0, lv: 1, energy: 3, streak: 0, bestStreak: 0,
    score: 0, hintsUsed: 0,hintEx: 0, hintPos: 0, freeze: false,
    achievements: {}, started: false, over: false, silentCount: 0, daily: false, dailySeed: 0
  };
  var keys = { exp: 'gn_exp', lv: 'gn_lv', coins: 'gn_coins', ach: 'gn_ach', daily: 'gn_daily', stars: 'gn_stars' };
  function load(k, d) { try { var v = localStorage.getItem('yuconfin_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem('yuconfin_' + k, JSON.stringify(v)); } catch (e) {} }

  function rank() { return RANKS[Math.min(RANKS.length - 1, S.lv - 1)]; }
  function expNeed() { return 60 * S.lv; }
  function starsFor(c, tries) {
    var left = c.max - tries, ratio = left / c.max;
    if (S.hintsUsed > 0) return ratio > .4 ? 2 : 1;
    return ratio >= .3 ? 3 : ratio >= .15 ? 2 : 1;
  }
  function caseCfg() { return CASES[S.caseIdx]; }

  /* ===== 每日密电：按日期种子 ===== */
  function dailyCode() {
    var d = new Date(), seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    var rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    var out = [], len = 4;
    while (out.length < len) { var n = Math.floor(rnd() * 10); if (out.indexOf(n) < 0) out.push(n); }
    return out;
  }

  function genTarget(cfg) {
    if (S.daily) return dailyCode();
    var out = [];
    while (out.length < cfg.len) {
      var n = YG.randInt(10);
      if (!cfg.rep && out.indexOf(n) >= 0) continue;
      out.push(n);
    }
    return out;
  }
  function calcAB(guess, target) {
    var a = 0, b = 0, tg = target.slice(), gs = guess.slice();
    for (var i = 0; i < tg.length; i++) if (gs[i] === tg[i]) { a++; tg[i] = gs[i] = -1; }
    for (i = 0; i < gs.length; i++) if (gs[i] >= 0) { var j = tg.indexOf(gs[i]); if (j >= 0) { b++; tg[j] = -1; } }
    return { a: a, b: b };
  }

  /* ===== UI ===== */
  function hud() {
    $('caseNum').textContent = (S.daily ? '每日' : (S.caseIdx + 1) + '/12');
    $('chances').textContent = Math.max(0, S.chance);
    $('streak').textContent = S.streak;
    $('rank').textContent = rank();
    $('best').textContent = YG.best(ID) || '0';
    $('caseTag').textContent = S.daily ? '📅 每日密电' : ('第 ' + (S.caseIdx + 1) + ' 案 · ' + caseCfg().name);
    $('caseTag').className = 'case-tag' + (caseCfg().boss && !S.daily ? ' boss' : '');
    $('caseProg').textContent = '案件进度 ' + S.caseIdx + '/12';
    $('progBar').style.width = Math.round(S.caseIdx / 12 * 100) + '%';
    $('lv').textContent = 'Lv.' + S.lv;
    $('exp').textContent = S.exp + '/' + expNeed();
    $('coins').textContent = S.coins;
    $('energy').textContent = S.energy;
    $('score').textContent = S.score;
    $('hintEx').disabled = S.lv < 2 || S.coins < 30 || S.over || !S.started;
    $('hintPos').disabled = S.lv < 4 || S.coins < 60 || S.over || !S.started;
    $('reviveBtn').disabled = S.coins < 80 || S.energy >= 3 || S.over || !S.started;
    renderAch(); renderMap();
  }
  function renderAch() {
    var h = '';
    ACHS.forEach(function (a) { h += '<div class="ach' + (S.achievements[a.k] ? ' got' : '') + '" title="' + a.n + '">' + a.i + '</div>'; });
    $('achGrid').innerHTML = h;
  }
  function renderMap() {
    var h = '';
    for (var i = 0; i < 12; i++) {
      var c = CASES[i], cls = 'map-cell';
      if (i < S.caseIdx) cls += ' done';
      else if (i === S.caseIdx) cls += ' open cur';
      if (c.boss) cls += ' boss';
      h += '<div class="' + cls + '" title="第' + (i + 1) + '案 ' + c.name + '">' + (c.boss ? '👻' : (i + 1)) + '</div>';
    }
    $('map').innerHTML = h;
  }
  function renderSpec() {
    var c = caseCfg(), h = '';
    h += '<div class="spec">密码位数 <b>' + (S.daily ? 4 : c.len) + '</b></div>';
    h += '<div class="spec">机会 <b>' + (S.daily ? 8 : c.max) + '</b></div>';
    h += '<div class="spec' + ((S.daily ? false : c.rep) ? ' rule' : '') + '">重复数字 <b>' + ((S.daily ? false : c.rep) ? '允许' : '不重复') + '</b></div>';
    if (!S.daily && c.silent) h += '<div class="spec rule">⚠ 静默 <b>每 ' + c.silent + ' 次</b></div>';
    $('specRow').innerHTML = h;
    var tg = S.daily ? '「今日密电：全球破译员面对同一串四位数密码。每日仅限一次。」' : c.tg;
    typeText(tg);
  }
  var typeTimer = 0;
  function typeText(txt) {
    clearInterval(typeTimer); var i = 0;
    $('tgText').textContent = '';
    typeTimer = setInterval(function () {
      i++; $('tgText').textContent = txt.slice(0, i);
      if (i >= txt.length) clearInterval(typeTimer);
    }, 18);
  }
  function renderClues() {
    var h = '';
    S.clues.forEach(function (c, i) {
      h += '<div class="clue' + (c.silent ? ' silent' : '') + '"><span style="color:var(--muted)">' + (i + 1) + '.</span><span class="num">' + c.g + '</span><span class="ab">' +
        (c.silent ? '信号静默' : '<span class="a">' + c.a + 'A</span> <span class="b">' + c.b + 'B</span>') + '</span></div>';
    });
    $('clueList').innerHTML = h;
    $('clueList').scrollTop = $('clueList').scrollHeight;
  }
  function toast(msg) {
    var t = $('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('show'); }, 1400);
  }
  function unlock(k, msg) {
    if (S.achievements[k]) return;
    S.achievements[k] = true; save(keys.ach, S.achievements);
    toast('🏅 成就解锁：' + msg); YG.good();
  }

  /* ===== 案件流程 ===== */
  function setupCase() {
    var c = caseCfg();
    S.target = genTarget(c); S.tries = 0; S.chance = S.daily ? 8 : c.max;
    S.clues = []; S.hintsUsed = 0; S.silentCount = 0; S.over = false;
    $('gin').value = ''; $('gin').disabled = false; $('guessBtn').disabled = false;
    $('gin').maxLength = S.daily ? 4 : c.len;
    $('story').classList.remove('show');
    $('overlay').classList.add('hidden');
    renderSpec(); renderClues(); hud();
    setTimeout(function () { $('gin').focus(); }, 80);
  }
  function startCase(chapterChanged) {
    if (chapterChanged && !S.daily) {
      var st = $('story'); st.textContent = STORY[caseCfg().ch - 1]; st.classList.add('show');
    }
    setupCase();
  }
  function guess() {
    if (S.over || !S.started) return;
    var c = caseCfg(), len = S.daily ? 4 : c.len, max = S.daily ? 8 : c.max;
    var raw = ($('gin').value || '').replace(/\D/g, '');
    if (raw.length !== len) { toast('请输入 ' + len + ' 位数字'); YG.bad(); return; }
    if (!c.rep && !S.daily && new Set(raw.split('')).size !== len) { toast('本案件数字不可重复'); YG.bad(); return; }
    var g = raw.split('').map(Number);
    S.tries++; S.chance--;
    var ab = calcAB(g, S.target);
    var silent = (S.daily ? 0 : c.silent) > 0 && (S.tries % (S.daily ? 99 : c.silent) !== 0);
    S.clues.push({ g: raw, a: ab.a, b: ab.b, silent: silent });
    $('gin').value = '';
    renderClues();
    if (silent) { YG.tone(220, .1, 'square', .04); toast('📡 信号静默，本轮无线索'); }
    else if (ab.a === len) { YG.good(); solveCase(); return; }
    else { YG.tone(440 + ab.a * 60 + ab.b * 30, .1, 'triangle', .06); toast(ab.a + 'A ' + ab.b + 'B'); }
    hud();
    if (S.chance <= 0) failCase();
  }
  function solveCase() {
    S.over = true; $('gin').disabled = true; $('guessBtn').disabled = true;
    var c = caseCfg();
    var stars = S.daily ? 2 : starsFor(c, S.tries);
    var gain = Math.round(50 * (S.daily ? 1 : c.ch) * (1 + S.streak * .1));
    if (stars === 3) gain += 50;
    S.coins += gain;
    var exp = 20 + S.chance * 5; S.exp += exp;
    S.streak++; if (S.streak > S.bestStreak) S.bestStreak = S.streak;
    S.score += 100 + stars * 20 + S.streak * 10;
    if (S.tries === 1) unlock('flawless', '一次猜中');
    if (S.hintsUsed === 0) unlock('nohint', '无提示破译');
    if (S.streak >= 5) unlock('streak5', '连胜 5');
    if (S.daily) {
      var dl = load(keys.daily, []); var day = new Date().toDateString();
      if (dl.indexOf(day) < 0) dl.push(day);
      save(keys.daily, dl); if (dl.length >= 3) unlock('daily3', '每日密电 3 次');
    } else {
      var st = load(keys.stars, 0) + stars; save(keys.stars, st);
      if (st >= 5) unlock('star5', '5 个三星');
      if (c.boss) unlock('boss', '破译幽灵协议');
    }
    while (S.exp >= expNeed()) { S.exp -= expNeed(); S.lv++; toast('⬆ 升级！Lv.' + S.lv + ' ' + rank()); YG.good(); }
    save(keys.exp, S.exp); save(keys.lv, S.lv); save(keys.coins, S.coins);
    var isNew = YG.best(ID, S.score);
    $('ovIcon').textContent = '🎉'; $('ovTitle').textContent = S.daily ? '每日密电已破译' : (c.boss ? '幽灵协议已攻破！' : '案件破译成功');
    $('ovText').innerHTML = '密码 <b>' + S.target.join('') + '</b> · 用了 ' + S.tries + ' 次 · <b style="color:var(--gold)">' + '★'.repeat(stars) + '☆'.repeat(3 - stars) + '</b><br>' +
      '+' + gain + ' 金币 · +' + exp + ' EXP · 连胜 ' + S.streak + (isNew ? '<br>🎉 刷新最佳分数！' : '');
    $('ovAgain').textContent = S.daily ? '返回大厅' : (S.caseIdx >= 11 ? '完成出勤' : '进入下一案');
    $('overlay').classList.remove('hidden'); hud();
  }
  function failCase() {
    S.over = true; S.streak = 0; S.energy--;
    $('gin').disabled = true; $('guessBtn').disabled = true;
    save(keys.coins, S.coins);
    if (S.energy <= 0) { endGame('精力耗尽'); return; }
    var isNew = YG.best(ID, S.score);
    $('ovIcon').textContent = '💀'; $('ovTitle').textContent = '破译失败';
    $('ovText').innerHTML = '真实密码是 <b>' + S.target.join('') + '</b>。连胜归零，精力 -1。<br>' +
      '剩余精力 ' + S.energy + ' · 累计积分 ' + S.score + (isNew ? '<br>🎉 刷新最佳分数！' : '');
    $('ovAgain').textContent = S.daily ? '返回大厅' : '重试本案';
    $('overlay').classList.remove('hidden'); hud(); YG.bad();
  }
  function endGame(reason) {
    S.over = true; S.started = false;
    var isNew = YG.best(ID, S.score);
    $('ovIcon').textContent = '📁'; $('ovTitle').textContent = '出勤结束 · ' + reason;
    $('ovText').innerHTML = '破译案件 ' + S.caseIdx + '/12 · 累计星数 ' + S.solvedStars + ' · 最高连胜 ' + S.bestStreak +
      '<br>最终积分 <b>' + S.score + '</b>' + (isNew ? '<br>🎉 新纪录！' : '');
    $('ovAgain').textContent = '重新出勤'; $('overlay').classList.remove('hidden'); hud();
  }
  function nextCase() {
    if (S.daily) { window.location.href = '../../index.html'; return; }
    if (S.energy <= 0) { reset(); return; }
    var prevCh = caseCfg().ch;
    S.caseIdx++;
    if (S.caseIdx >= 12) { unlock('allclear', '通关 12 案'); endGame('全部案件完结'); return; }
    if (caseCfg().ch !== prevCh) startCase(true); else setupCase();
  }

  /* ===== 工具 ===== */
  function useHintEx() {
    if (S.lv < 2 || S.coins < 30 || S.over || !S.started) return;
    var remain = [];
    for (var d = 0; d <= 9; d++) if (S.target.indexOf(d) < 0) remain.push(d);
    if (!remain.length) { toast('所有数字都已在密码中'); return; }
    S.coins -= 30; S.hintsUsed++;
    toast('🔍 排除：' + remain.slice(0, 3).join('、') + ' 不在密码中');
    save(keys.coins, S.coins); YG.click(); hud();
  }
  function useHintPos() {
    if (S.lv < 4 || S.coins < 60 || S.over || !S.started) return;
    var i = YG.randInt(S.target.length);
    S.coins -= 60; S.hintsUsed++;
    toast('📍 第 ' + (i + 1) + ' 位是 ' + S.target[i]);
    save(keys.coins, S.coins); YG.good(); hud();
  }
  function revive() {
    if (S.coins < 80 || S.energy >= 3 || S.over) return;
    S.coins -= 80; S.energy++; save(keys.coins, S.coins);
    toast('💚 精力 +1'); YG.good(); hud();
  }

  /* ===== 初始化 ===== */
  function reset() {
    S.caseIdx = 0; S.streak = 0; S.bestStreak = 0; S.score = 0; S.energy = 3;
    S.daily = false; S.over = false; S.started = true;
    S.coins = load(keys.coins, 0); S.exp = load(keys.exp, 0); S.lv = load(keys.lv, 1);
    S.achievements = load(keys.ach, {});
    $('startOverlay').classList.add('hidden'); $('overlay').classList.add('hidden');
    $('story').classList.remove('show');
    startCase(true);
  }
  $('startBtn').addEventListener('click', reset);
  $('guessBtn').addEventListener('click', guess);
  $('newBtn').addEventListener('click', reset);
  $('ovAgain').addEventListener('click', function () { nextCase(); });
  $('gin').addEventListener('keydown', function (e) { if (e.key === 'Enter') guess(); });
  $('hintEx').addEventListener('click', useHintEx);
  $('hintPos').addEventListener('click', useHintPos);
  $('reviveBtn').addEventListener('click', revive);
  $('dailyBtn').addEventListener('click', function () {
    S.daily = true; S.over = false; S.started = true; S.clues = []; S.hintsUsed = 0;
    S.coins = load(keys.coins, 0); S.exp = load(keys.exp, 0); S.lv = load(keys.lv, 1);
    S.achievements = load(keys.ach, {});
    $('startOverlay').classList.add('hidden');
    setupCase(); toast('📅 今日密电已载入');
  });

  /* 初始画面 */
  S.coins = load(keys.coins, 0); S.exp = load(keys.exp, 0); S.lv = load(keys.lv, 1);
  S.achievements = load(keys.ach, {});
  $('tgText').textContent = '「等待接受任务……」';
  renderSpec(); renderClues(); hud();
})();
