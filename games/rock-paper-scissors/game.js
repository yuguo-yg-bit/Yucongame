(function () {
  'use strict';
  var ID = 'rock-paper-scissors';
  var $ = function (id) { return document.getElementById(id); };
  var BEST_KEY = ID, META_KEY = ID + '_meta';

  /* ---------- 配置：对手 / 段位 / 成就 ---------- */
  var GES = ['✊', '✌️', '🖐️'], GN = ['石头', '剪刀', '布'];
  var OPP = [
    { n: '木人桩',   a: '🧍', hp: 2, type: 'random',   intel: '毫无章法，纯凭运气。先热热身。' },
    { n: '入门弟子', a: '🥋', hp: 3, type: 'random',   intel: '新手出拳随意，看不出门道。' },
    { n: '石头派·阿砾', a: '🪨', hp: 3, type: 'bias', bias: 0, intel: '惯用石头（约六成），布可克制他。' },
    { n: '剪刀派·阿锋', a: '⚔️', hp: 4, type: 'bias', bias: 1, intel: '偏爱剪刀（约六成），石头是他的克星。' },
    { n: '布派·阿锦',   a: '🧵', hp: 4, type: 'bias', bias: 2, intel: '惯出布（约六成），剪刀能剪断他的路。' },
    { n: '记仇长老',   a: '🧓', hp: 5, type: 'revenge', intel: '专克你上一手——别总出同一招。' },
    { n: '反诈执事',   a: '🎭', hp: 5, type: 'revenge', intel: '盯着你的上一手，还会偶尔诈唬。' },
    { n: '铁面护法',   a: '🛡️', hp: 5, type: 'pattern', intel: '出手有循环规律，细心数就能看破。' },
    { n: '副掌门·风云', a: '🌪️', hp: 6, type: 'counter', intel: '倾向与记仇交替，善用假动作。' },
    { n: '拳圣·无双',  a: '👑', hp: 6, type: 'boss', intel: '双重破绽，每三局变招。玉国拳坛的传说。' }
  ];
  var RANKS = [
    { n: '入门', need: 0,   unlock: '' },
    { n: '登堂', need: 60,  unlock: '佯攻' },
    { n: '入室', need: 160, unlock: '以静制动' },
    { n: '宗师', need: 320, unlock: '破绽洞察' }
  ];
  var ACH = [
    { k: 'first', n: '初战告捷', d: '赢下第一局' },
    { k: 'star3', n: '完美之拳', d: '任意关 3 星通关' },
    { k: 'noskill', n: '返璞归真', d: '不耗内力通关任意关' },
    { k: 'combo5', n: '连胜五场', d: '连胜达到 5' },
    { k: 'insight', n: '洞若观火', d: '用洞察招式赢一局' },
    { k: 'clear', n: '擂台之主', d: '击败拳圣通关' },
    { k: 'grand', n: '一代宗师', d: '声望达到宗师段位' },
    { k: 'fullhp', n: '毫发无伤', d: '满血击败拳圣' }
  ];

  /* ---------- 存档（元进度持久化） ---------- */
  function loadMeta() {
    var m = { renown: 0, maxLevel: 1, ach: {} };
    try {
      var raw = localStorage.getItem('yuconfin_' + META_KEY);
      if (raw) { var p = JSON.parse(raw); m.renown = p.renown || 0; m.maxLevel = p.maxLevel || 1; m.ach = p.ach || {}; }
    } catch (e) {}
    return m;
  }
  function saveMeta() { try { localStorage.setItem('yuconfin_' + META_KEY, JSON.stringify(meta)); } catch (e) {} }
  var meta = loadMeta();

  function rankIndex(rn) { var r = 0; for (var i = 0; i < RANKS.length; i++) if (rn >= RANKS[i].need) r = i; return r; }
  function skillUnlocked(s) {
    var r = rankIndex(meta.renown);
    if (s === 'feint') return r >= 1;
    if (s === 'still') return r >= 2;
    if (s === 'insight') return r >= 3;
    return false;
  }

  /* ---------- 运行时状态 ---------- */
  var S = null;
  function newRun() {
    S = {
      level: 1, phase: 'fight', myHP: 3, shield: 0, gold: 0, score: 0,
      combo: 0, maxCombo: 0, power: 3, oppHP: 2, oppMax: 2, hist: [],
      round: 0, oppMove: 0, reveal: -1, skill: null, startHP: 3,
      usedSkillThisLevel: false, stars: 0, totalStars: 0, won: 0
    };
    setupLevel();
  }
  function setupLevel() {
    var o = OPP[S.level - 1];
    S.oppHP = o.hp; S.oppMax = o.hp; S.hist = []; S.round = 0;
    S.startHP = S.myHP; S.usedSkillThisLevel = false; S.reveal = -1; S.skill = null;
    S.power = Math.min(6, S.power + 1);
    $('oppAvatar').textContent = o.a;
    $('oppName').textContent = '第 ' + S.level + ' 关 · ' + o.n;
    $('oppIntel').textContent = '情报：' + o.intel;
    $('history').innerHTML = '对手历史出拳：—';
    $('result').textContent = '准备出招'; $('result').style.color = 'var(--text)';
    $('oppMove').textContent = '❓';
    $('hint').textContent = o.type === 'boss' ? 'BOSS 战：每三局变招，谨慎出拳！' : '选择手势出招。招式消耗内力，每回合回复 1 点。';
    rollOpp(); updateHud();
  }
  function rollOpp() {
    var o = OPP[S.level - 1], r = S.round, m;
    if (o.type === 'random') m = YG.randInt(3);
    else if (o.type === 'bias') m = (Math.random() < .6) ? o.bias : YG.randInt(3);
    else if (o.type === 'revenge') m = S.hist.length && Math.random() < .75 ? (S.hist[S.hist.length - 1] + 2) % 3 : YG.randInt(3);
    else if (o.type === 'pattern') m = [0, 1, 2, 2, 0, 1][r % 6];
    else if (o.type === 'counter') m = (r % 2 === 0)
        ? (S.hist.length && Math.random() < .7 ? (S.hist[S.hist.length - 1] + 2) % 3 : (o.bias != null ? o.bias : YG.randInt(3)))
        : YG.randInt(3);
    else if (o.type === 'boss') {
      var phaseBias = [0, 2, 1][Math.floor(r / 3) % 3];
      m = (Math.random() < .65) ? phaseBias : YG.randInt(3);
    } else m = YG.randInt(3);
    S.oppMove = m;
    S.reveal = (S.skill === 'insight' && skillUnlocked('insight') && S.power >= 3 && S.hist.length >= 0) ? m : -1;
  }

  /* ---------- HUD ---------- */
  function hud() {
    $('level').textContent = S.level + '/10';
    $('gold').textContent = S.gold;
    $('rank').textContent = RANKS[rankIndex(meta.renown)].n;
    $('best').textContent = YG.best(ID) || '--';
  }
  function updateHud() {
    hud();
    $('oppBar').style.width = (100 * S.oppHP / S.oppMax) + '%';
    $('oppHP').textContent = S.oppHP + '/' + S.oppMax;
    $('myHP').textContent = '♥'.repeat(S.myHP) + '♡'.repeat(Math.max(0, 3 - S.myHP));
    $('shield').textContent = S.shield;
    $('powerTxt').textContent = S.power + '/6';
    $('powerBar').style.width = (100 * S.power / 6) + '%';
    $('combo').textContent = '连胜 ' + S.combo;
    if (S.hist.length) $('history').innerHTML = '对手历史出拳：' + S.hist.slice(-8).map(function (x) { return GES[x]; }).join(' ') + (S.reveal >= 0 ? '　<b>洞察→' + GES[S.oppMove] + '</b>' : '');
    // 招式可用性
    var sb = document.querySelectorAll('.s-btn');
    for (var i = 0; i < sb.length; i++) {
      var s = sb[i].getAttribute('data-s'), cost = s === 'insight' ? 3 : 2;
      var ok = skillUnlocked(s) && S.power >= cost && S.phase === 'fight';
      sb[i].disabled = !ok;
      sb[i].title = skillUnlocked(s) ? '' : ('需声望达到 ' + RANKS[s === 'feint' ? 1 : s === 'still' ? 2 : 3].need);
      sb[i].classList.toggle('armed', S.skill === s);
    }
    renderAch();
  }
  function flash(el) { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
  function addScore(n) { S.score += n; if (S.score > 0) YG.best(ID, S.score); }

  /* ---------- 成就 ---------- */
  function unlock(k) {
    if (meta.ach[k]) return;
    meta.ach[k] = 1; saveMeta();
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    if (a) $('hint').textContent = '🏅 成就解锁：' + a.n;
  }
  function renderAch() {
    $('achWrap').innerHTML = ACH.map(function (a) {
      return '<span class="ach ' + (meta.ach[a.k] ? 'on' : '') + '" title="' + a.d + '">' + (meta.ach[a.k] ? '🏅' : '🔒') + ' ' + a.n + '</span>';
    }).join('');
  }

  /* ---------- 核心对决 ---------- */
  function play(myMove) {
    if (!S || S.phase !== 'fight') return;
    var skill = S.skill, cost = skill === 'insight' ? 3 : (skill ? 2 : 0);
    if (skill && !skillUnlocked(skill)) skill = null;
    if (skill && S.power < cost) skill = null;
    if (skill) { S.power -= cost; S.usedSkillThisLevel = true; }
    var eff = myMove, opp = S.oppMove, res;
    if (skill === 'feint') {
      // 佯攻：视为克制对手上一手（若无可参考则克制其本手倾向）
      eff = S.hist.length ? (S.hist[S.hist.length - 1] + 2) % 3 : (opp + 2) % 3;
    }
    if (eff === opp) res = (skill === 'still') ? 'win' : 'draw';
    else res = ((eff + 1) % 3 === opp) ? 'win' : 'lose';

    S.hist.push(opp); S.round++;
    $('myMove').textContent = GES[eff]; $('oppMove').textContent = GES[opp];
    $('myMove').classList.remove('flash'); $('oppMove').classList.remove('flash');
    void $('myMove').offsetWidth; $('myMove').classList.add('flash'); $('oppMove').classList.add('flash');

    if (res === 'win') {
      S.oppHP--; S.combo++; S.won++;
      if (S.combo > S.maxCombo) S.maxCombo = S.combo;
      var mult = S.combo >= 4 ? 2 : S.combo === 3 ? 1.5 : S.combo === 2 ? 1.2 : 1;
      var g = Math.round(8 * mult); S.gold += g; addScore(12 + S.combo * 2);
      meta.renown += 6; saveMeta();
      $('result').textContent = skill === 'still' ? '以静制动 · 胜！' : (S.combo >= 3 ? '连胜 ' + S.combo + ' · 胜！' : '胜！+' + g + '金');
      $('result').style.color = 'var(--lime)';
      YG.good(); unlock('first');
      if (skill === 'insight') unlock('insight');
      if (S.combo >= 5) unlock('combo5');
      if (skill === 'feint') $('hint').textContent = '佯攻奏效！化作' + GN[eff] + '克制了对手。';
    } else if (res === 'lose') {
      S.combo = 0;
      if (S.shield > 0) { S.shield--; $('result').textContent = '护身符挡下一击！'; $('result').style.color = 'var(--gold)'; YG.click(); }
      else { S.myHP--; $('result').textContent = '败！气血 -1'; $('result').style.color = '#ff7b7b'; YG.bad(); }
    } else {
      $('result').textContent = '平局'; $('result').style.color = 'var(--muted)'; YG.click();
    }
    S.skill = null; S.power = Math.min(6, S.power + 1);
    updateHud();
    if (S.oppHP <= 0) { S.phase = 'clear'; setTimeout(clearLevel, 700); return; }
    if (S.myHP <= 0) { S.phase = 'over'; setTimeout(gameOver, 700); return; }
    setTimeout(function () { if (S.phase === 'fight') { rollOpp(); S.reveal = -1; updateHud(); } }, 650);
  }

  /* ---------- 关卡结算 ---------- */
  function clearLevel() {
    var full = S.myHP >= S.startHP;
    S.stars = (!S.usedSkillThisLevel && full) ? 3 : ((full || !S.usedSkillThisLevel) ? 2 : 1);
    S.totalStars += S.stars;
    var bonus = S.stars === 3 ? 30 : S.stars === 2 ? 15 : 5;
    S.gold += bonus; addScore(100 + S.stars * 25);
    meta.renown += 20;
    if (S.stars === 3) unlock('star3');
    if (!S.usedSkillThisLevel) unlock('noskill');
    if (S.level + 1 > meta.maxLevel) { meta.maxLevel = S.level + 1; saveMeta(); }
    saveMeta();
    if (S.level === 10) {
      unlock('clear');
      if (S.myHP >= 3) unlock('fullhp');
      addScore(500);
      if (rankIndex(meta.renown) >= 3) unlock('grand');
      showOverlay('🏆', '拳圣败北！', '你打通了全部十关擂台，成为新一代拳坛传说！\n星数 ' + S.totalStars + ' · 最高连胜 ' + S.maxCombo + ' · 积分 ' + S.score, [
        { label: '再战一轮', primary: true, fn: function () { newRun(); hideOverlay(); updateHud(); } },
        { label: '查看成就', fn: showAch }
      ]);
      return;
    }
    showOverlay('⭐', '第 ' + S.level + ' 关 · 通关！',
      '击败 ' + OPP[S.level - 1].n + '　' + '★'.repeat(S.stars) + '☆'.repeat(3 - S.stars) + '\n获得 ' + bonus + ' 金币　·　声望 +20', [
        { label: '进入下一关 →', primary: true, fn: function () { S.level++; setupLevel(); hideOverlay(); } },
        { label: '整备（商店）', fn: showShop }
      ]);
  }

  /* ---------- 商店 ---------- */
  function showShop() {
    var el = $('ovAch'); el.classList.remove('hidden');
    el.innerHTML = '<div>内力丹（25 金）：恢复 3 点内力　<button class="gbtn" id="buyP" ' + (S.gold < 25 ? 'disabled' : '') + '>购买</button></div>' +
      '<div>护身符（40 金）：抵挡一次扣血　<button class="gbtn" id="buyS" ' + (S.gold < 40 ? 'disabled' : '') + '>购买</button></div>';
    showOverlay('🛒', '关间整备', '当前金币：' + S.gold + '　·　气血 ' + S.myHP + '/3　·　内力 ' + S.power + '/6', [
      { label: '进入下一关 →', primary: true, fn: function () { el.classList.add('hidden'); S.level++; setupLevel(); hideOverlay(); } }
    ]);
    $('buyP').addEventListener('click', function () { if (S.gold >= 25) { S.gold -= 25; S.power = Math.min(6, S.power + 3); YG.good(); showShop(); updateHud(); } });
    $('buyS').addEventListener('click', function () { if (S.gold >= 40) { S.gold -= 40; S.shield++; YG.good(); showShop(); updateHud(); } });
  }

  function showAch() {
    var el = $('ovAch'); el.classList.remove('hidden');
    el.innerHTML = ACH.map(function (a) { return '<div class="' + (meta.ach[a.k] ? 'on' : '') + '">' + (meta.ach[a.k] ? '🏅' : '🔒') + ' ' + a.n + ' — ' + a.d + '</div>'; }).join('');
    showOverlay('🏅', '成就墙', '已解锁 ' + ACH.filter(function (a) { return meta.ach[a.k]; }).length + '/' + ACH.length + ' 项', [
      { label: '返回', primary: true, fn: function () { el.classList.add('hidden'); newRun(); hideOverlay(); updateHud(); } }
    ]);
  }

  function gameOver() {
    showOverlay('💥', '气血耗尽', '通关 ' + (S.level - 1) + ' 关　·　星数 ' + S.totalStars + '　·　最高连胜 ' + S.maxCombo + '\n积分 ' + S.score + (S.score >= YG.best(ID) ? '　🎉 新纪录！' : ''), [
      { label: '再战一轮', primary: true, fn: function () { newRun(); hideOverlay(); updateHud(); } },
      { label: '花 60 金续关', fn: function () { if (S.gold >= 60) { S.gold -= 60; S.myHP = 2; S.phase = 'fight'; setupLevel(); hideOverlay(); updateHud(); } else { $('hint').textContent = '金币不足，无法续关。'; } } },
      { label: '查看成就', fn: showAch }
    ]);
  }

  function showOverlay(icon, title, text, actions) {
    $('ovIcon').textContent = icon; $('ovTitle').textContent = title; $('ovText').textContent = text;
    var box = $('ovActions'); box.innerHTML = '';
    actions.forEach(function (a) {
      var b = document.createElement('button');
      b.className = 'gbtn' + (a.primary ? ' primary' : ''); b.textContent = a.label;
      b.addEventListener('click', function () { YG.click(); a.fn(); });
      box.appendChild(b);
    });
    $('overlay').classList.remove('hidden');
  }
  function hideOverlay() { $('overlay').classList.add('hidden'); }

  /* ---------- 输入 ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.g-btn'), function (b) {
    b.addEventListener('click', function () { play(Number(b.getAttribute('data-m'))); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('.s-btn'), function (b) {
    b.addEventListener('click', function () {
      if (b.disabled) return;
      var s = b.getAttribute('data-s');
      S.skill = (S.skill === s) ? null : s;
      if (S.skill === 'insight') { S.reveal = S.oppMove; $('hint').textContent = '洞察：对手本手准备出 ' + GN[S.oppMove] + '！选择克制它的手势。'; YG.tone(880, .18, 'triangle', .07); }
      else $('hint').textContent = S.skill ? ('已选择招式：' + b.textContent.split(' ')[0] + '，现在选手势出招。') : '已取消招式。';
      updateHud();
    });
  });
  window.addEventListener('keydown', function (e) {
    if (!S || S.phase !== 'fight') return;
    var k = e.key.toLowerCase();
    if (k === '1' || k === '2' || k === '3') play(Number(k) - 1);
    else if (k === 'q') toggleSkill('feint');
    else if (k === 'w') toggleSkill('still');
    else if (k === 'e') toggleSkill('insight');
  });
  function toggleSkill(s) {
    var b = document.querySelector('.s-btn[data-s="' + s + '"]');
    if (b && !b.disabled) b.click();
  }
  $('newBtn') && $('newBtn').addEventListener('click', function () { YG.click(); newRun(); hideOverlay(); updateHud(); });

  /* ---------- 启动 ---------- */
  newRun();
  showOverlay('🥋', '武道猜拳 · 宗门擂台', '你是初上擂台的挑战者。读对手惯用手法，用招式博弈，打下十关擂台挑战拳圣。\n声望 ' + meta.renown + '　段位 ' + RANKS[rankIndex(meta.renown)].n, [
    { label: '开始闯擂', primary: true, fn: function () { hideOverlay(); updateHud(); } },
    { label: '查看成就', fn: showAch }
  ]);
  updateHud();
})();
