(function () {
  'use strict';
  var ID = 'slot-machine';
  var $ = function (id) { return document.getElementById(id); };
  var META_KEY = ID + '_meta';
  var SYM = ['🍒', '🍋', '⭐', '7️⃣', '💎', '🔔'];
  var VAL = [20, 20, 30, 100, 50, 20];
  var RANKS = [{ n: '新手', need: 0, unlock: '' }, { n: '熟客', need: 80, unlock: '锁定' }, { n: '赌圣', need: 240, unlock: '双倍幸运符' }, { n: '转运使', need: 500, unlock: '免费旋转' }];
  var TABLES = [
    { n: '木屋赌桌', target: 80,  pool: [0, 0, 0, 1, 1, 2] },
    { n: '木屋赌桌', target: 110, pool: [0, 0, 1, 1, 2, 5] },
    { n: '木屋赌桌', target: 150, pool: [0, 1, 1, 2, 2, 5] },
    { n: '青楼赌桌', target: 200, pool: [0, 1, 2, 2, 3, 4] },
    { n: '青楼赌桌', target: 250, pool: [0, 1, 2, 3, 3, 4] },
    { n: '青楼赌桌', target: 320, pool: [1, 2, 2, 3, 4, 4] },
    { n: '金厅赌桌', target: 400, pool: [1, 2, 3, 3, 4, 4] },
    { n: '金厅赌桌', target: 480, pool: [2, 2, 3, 4, 4, 4] },
    { n: '金厅赌桌', target: 560, pool: [2, 3, 3, 4, 4, 5] },
    { n: '幸运女神', target: 700, pool: [2, 3, 3, 4, 4, 5], boss: true }
  ];
  var ACH = [
    { k: 'first', n: '初次转运', d: '拉出第一次三同' },
    { k: 'jackpot', n: '一夜暴富', d: '拉出 💎 或 7️⃣ 三同' },
    { k: 'combo3', n: '手气爆棚', d: '连续三次中奖' },
    { k: 'charm', n: '幸运收藏家', d: '攒齐 5 枚幸运符' },
    { k: 'nolock', n: '纯凭手气', d: '不用锁定通关任意赌桌' },
    { k: 'clear', n: '女神眷顾', d: '击败幸运女神' },
    { k: 'grand', n: '转运使', d: '声望达到转运使段位' },
    { k: 'bigbet', n: '孤注一掷', d: '用大注拉出三同' }
  ];

  function loadMeta() { var m = { renown: 0, maxLevel: 1, ach: {} }; try { var r = localStorage.getItem('yuconfin_' + META_KEY); if (r) { var p = JSON.parse(r); m.renown = p.renown || 0; m.maxLevel = p.maxLevel || 1; m.ach = p.ach || {}; } } catch (e) {} return m; }
  function saveMeta() { try { localStorage.setItem('yuconfin_' + META_KEY, JSON.stringify(meta)); } catch (e) {} }
  var meta = loadMeta();
  function rankIndex(rn) { var r = 0; for (var i = 0; i < RANKS.length; i++) if (rn >= RANKS[i].need) r = i; return r; }
  function unlocked(what) {
    var r = rankIndex(meta.renown);
    if (what === 'lock') return r >= 1;
    if (what === 'doubleCharm') return r >= 2;
    if (what === 'freeSpin') return r >= 3;
    return false;
  }

  var S = null;
  function newRun() {
    S = { level: 1, phase: 'spin', chips: 60, score: 0, bet: 1, reels: [0, 1, 2], locked: [-1, -1, -1], sel: -1,
      charms: 0, combo: 0, maxCombo: 0, spins: 0, usedLock: false, freeSpins: 0, peak: 60, clean: true, totalStars: 0 };
    setupLevel();
  }
  function setupLevel() {
    var t = TABLES[S.level - 1];
    S.locked = [-1, -1, -1]; S.sel = -1; S.combo = 0; S.phase = 'spin'; S.usedLock = false;
    S.freeSpins = unlocked('freeSpin') ? 1 : 0;
    if (S.chips < 20) S.chips = 20;
    $('target').innerHTML = '本桌目标：<b>' + t.n + '</b> · 达标 ' + t.target + ' 筹码　·　当前 ' + S.chips;
    $('slotMsg').textContent = '本桌：' + t.n + '。选押注，拉杆！';
    S.reels = [poolPick(), poolPick(), poolPick()];
    paint(); updateHud();
  }
  function poolPick() { var p = TABLES[S.level - 1].pool; return p[YG.randInt(p.length)]; }
  function paint() {
    for (var i = 0; i < 3; i++) {
      var el = $('reel' + i);
      el.textContent = SYM[S.reels[i]];
      el.className = (S.locked[i] >= 0 ? 'locked' : (S.sel === i ? 'sel' : ''));
    }
  }
  function hud() {
    $('level').textContent = S.level + '/10'; $('chips').textContent = S.chips;
    $('rank').textContent = RANKS[rankIndex(meta.renown)].n;
    $('best').textContent = YG.best(ID) || '--';
    if (S.chips > S.peak) S.peak = S.chips;
  }
  function updateHud() {
    hud();
    var ch = $('charm'); ch.innerHTML = '';
    for (var i = 0; i < 5; i++) { var e = document.createElement('i'); e.className = i < S.charms ? 'on' : ''; e.textContent = i < S.charms ? '★' : '☆'; ch.appendChild(e); }
    $('lockBtn').disabled = !unlocked('lock') || S.phase !== 'spin' || S.sel < 0 || S.chips < 2;
    $('lockBtn').textContent = unlocked('lock') ? '🔒 锁定选中滚轮（2 筹码）' : '🔒 锁定（需熟客段位）';
    $('spinBtn').disabled = S.phase !== 'spin';
  }
  function unlock(k) { if (meta.ach[k]) return; meta.ach[k] = 1; saveMeta(); var a = ACH.filter(function (x) { return x.k === k; })[0]; if (a) $('slotMsg').textContent = '🏅 成就：' + a.n; }
  function addScore(n) { S.score += n; if (S.score > 0) YG.best(ID, S.score); }

  function spin() {
    if (S.phase !== 'spin') return;
    var cost = S.bet;
    if (S.freeSpins > 0) { S.freeSpins--; cost = 0; }
    if (S.chips < cost) { $('slotMsg').textContent = '筹码不足，无法拉杆。'; return; }
    S.chips -= cost; S.spins++; S.phase = 'spinning';
    YG.click(); $('machine').classList.remove('win-flash');
    var n = 0, iv = setInterval(function () {
      n++;
      for (var i = 0; i < 3; i++) { if (S.locked[i] < 0 && n < 10 + i * 4) { S.reels[i] = YG.randInt(6); } }
      paint();
      $('reel0').classList.add('spin-anim'); $('reel1').classList.add('spin-anim'); $('reel2').classList.add('spin-anim');
      if (n >= 18) {
        clearInterval(iv);
        for (var i = 0; i < 3; i++) {
          $('reel' + i).classList.remove('spin-anim');
          if (S.locked[i] >= 0) S.reels[i] = S.locked[i];
          else S.reels[i] = poolPick();
        }
        settle();
      }
    }, 70);
  }
  function settle() {
    paint();
    var a = S.reels[0], b = S.reels[1], cc = S.reels[2];
    var three = (a === b && b === cc);
    var pair = !three && (a === b || b === cc || a === cc);
    var gain = 0, charmGain = 0, msg;
    if (three) {
      gain = VAL[a] * S.bet; charmGain = unlocked('doubleCharm') ? 2 : 1;
      msg = '🎉 三同！+' + gain + ' 筹码（幸运符 +' + charmGain + '）';
      $('machine').classList.add('win-flash'); YG.good();
      unlock('first');
      if (a === 3 || a === 4) { unlock('jackpot'); YG.tone(1046, .4, 'triangle', .09); }
      if (S.bet === 3) unlock('bigbet');
    } else if (pair) {
      gain = 8 * S.bet; msg = '两同 +' + gain + ' 筹码'; YG.good();
    } else {
      msg = '没中奖，再接再厉'; YG.bad();
    }
    S.chips += gain; addScore(gain);
    S.charms = Math.min(5, S.charms + charmGain);
    if (S.charms >= 5) unlock('charm');
    if (gain > 0) { S.combo++; if (S.combo > S.maxCombo) S.maxCombo = S.combo; } else S.combo = 0;
    if (S.combo >= 3) { unlock('combo3'); }
    if (S.locked[0] >= 0 || S.locked[1] >= 0 || S.locked[2] >= 0) S.usedLock = true;
    $('slotMsg').textContent = msg + (S.combo >= 3 ? '　🔥 连中 ' + S.combo + '！' : '');
    S.locked = [-1, -1, -1]; S.phase = 'spin';
    updateHud();
    var t = TABLES[S.level - 1];
    if (S.chips >= t.target) { S.phase = 'clear'; setTimeout(clearLevel, 600); return; }
    if (S.chips <= 0) { S.phase = 'over'; setTimeout(gameOver, 600); }
  }

  function clearLevel() {
    var t = TABLES[S.level - 1];
    var stars = (!S.usedLock && S.spins <= 12) ? 3 : (!S.usedLock ? 2 : 1);
    S.totalStars += stars;
    addScore(100 + stars * 25);
    meta.renown += 30; saveMeta();
    if (!S.usedLock) unlock('nolock');
    if (S.level + 1 > meta.maxLevel) { meta.maxLevel = S.level + 1; }
    saveMeta();
    if (t.boss) {
      unlock('clear'); addScore(500);
      if (rankIndex(meta.renown) >= 3) unlock('grand');
      showOverlay('👑', '幸运女神认输！', '你赢下了转运七机全部赌桌，成为玉国第一好运！\n星数 ' + S.totalStars + ' · 筹码峰值 ' + S.peak + ' · 积分 ' + S.score, [
        { label: '再玩一次', primary: true, fn: function () { newRun(); hideOverlay(); } },
        { label: '查看成就', fn: showAch }
      ]);
      return;
    }
    showOverlay('🎰', '赌桌 ' + S.level + ' · 通关！', '达标 ' + t.target + ' 筹码　' + '★'.repeat(stars) + '☆'.repeat(3 - stars) + '\n声望 +30　·　幸运符 ' + S.charms + '/5', [
      { label: '下一赌桌 →', primary: true, fn: function () { S.level++; setupLevel(); hideOverlay(); } },
      { label: '升级机器', fn: showShop }
    ]);
  }
  function showShop() {
    var el = $('ovShop'); el.classList.remove('hidden');
    el.innerHTML = '<div>兑换幸运符（5 枚 → +150 筹码）<button class="gbtn" id="ex" ' + (S.charms < 5 ? 'disabled' : '') + '>兑换</button></div>' +
      '<div>声望 40 → 概率升级（高价值符号更多）<button class="gbtn" id="up" ' + (meta.renown < 40 ? 'disabled' : '') + '>升级</button></div>' +
      '<div>声望 60 → 补 60 筹码<button class="gbtn" id="refill" ' + (meta.renown < 60 ? 'disabled' : '') + '>补充</button></div>';
    showOverlay('🛒', '机器升级间', '筹码 ' + S.chips + ' · 声望 ' + meta.renown + ' · 幸运符 ' + S.charms + '/5', [
      { label: '下一赌桌 →', primary: true, fn: function () { el.classList.add('hidden'); S.level++; setupLevel(); hideOverlay(); } }
    ]);
    $('ex').addEventListener('click', function () { if (S.charms >= 5) { S.charms -= 5; S.chips += 150; YG.good(); showShop(); updateHud(); } });
    $('up').addEventListener('click', function () { if (meta.renown >= 40) { meta.renown -= 40; S.luckUp = (S.luckUp || 0) + 1; saveMeta(); YG.good(); showShop(); } });
    $('refill').addEventListener('click', function () { if (meta.renown >= 60) { meta.renown -= 60; S.chips += 60; saveMeta(); YG.good(); showShop(); updateHud(); } });
  }
  function showAch() {
    var el = $('ovAch'); el.classList.remove('hidden');
    el.innerHTML = ACH.map(function (a) { return '<div class="' + (meta.ach[a.k] ? 'on' : '') + '">' + (meta.ach[a.k] ? '🏅' : '🔒') + ' ' + a.n + ' — ' + a.d + '</div>'; }).join('');
    showOverlay('🏅', '成就墙', '已解锁 ' + ACH.filter(function (a) { return meta.ach[a.k]; }).length + '/' + ACH.length, [
      { label: '返回', primary: true, fn: function () { el.classList.add('hidden'); newRun(); hideOverlay(); } }
    ]);
  }
  function gameOver() {
    showOverlay('💸', '筹码耗尽', '通关 ' + (S.level - 1) + ' 桌　·　峰值 ' + S.peak + ' · 积分 ' + S.score + (S.score >= YG.best(ID) ? '　🎉 新纪录！' : ''), [
      { label: '再玩一次', primary: true, fn: function () { newRun(); hideOverlay(); } },
      { label: '花 5 幸运符续关', fn: function () { if (S.charms >= 5) { S.charms -= 5; S.chips = 60; S.phase = 'spin'; setupLevel(); hideOverlay(); } else $('slotMsg').textContent = '幸运符不足。'; } },
      { label: '查看成就', fn: showAch }
    ]);
  }
  function showOverlay(icon, title, text, actions) {
    $('ovIcon').textContent = icon; $('ovTitle').textContent = title; $('ovText').textContent = text;
    var box = $('ovActions'); box.innerHTML = '';
    actions.forEach(function (a) { var b = document.createElement('button'); b.className = 'gbtn' + (a.primary ? ' primary' : ''); b.textContent = a.label; b.addEventListener('click', function () { YG.click(); a.fn(); }); box.appendChild(b); });
    $('overlay').classList.remove('hidden');
  }
  function hideOverlay() { $('overlay').classList.add('hidden'); }

  $('spinBtn').addEventListener('click', spin);
  $('lockBtn').addEventListener('click', function () {
    if ($('lockBtn').disabled || S.phase !== 'spin') return;
    if (S.sel < 0) { $('slotMsg').textContent = '先点选一个滚轮再锁定。'; return; }
    if (S.chips < 2) return;
    S.chips -= 2; S.locked[S.sel] = S.reels[S.sel]; S.usedLock = true;
    YG.tone(880, .18, 'triangle', .07); $('slotMsg').textContent = '已锁定第 ' + (S.sel + 1) + ' 个滚轮（' + SYM[S.reels[S.sel]] + '）。';
    updateHud();
  });
  Array.prototype.forEach.call(document.querySelectorAll('.bet'), function (b) {
    b.addEventListener('click', function () {
      S.bet = Number(b.getAttribute('data-b'));
      Array.prototype.forEach.call(document.querySelectorAll('.bet'), function (x) { x.classList.remove('sel'); });
      b.classList.add('sel'); YG.click();
    });
  });
  for (var i = 0; i < 3; i++) (function (idx) { $('reel' + idx).addEventListener('click', function () { if (S.phase !== 'spin') return; S.sel = (S.sel === idx ? -1 : idx); YG.click(); paint(); }); })(i);
  $('newBtn').addEventListener('click', function () { YG.click(); newRun(); hideOverlay(); });
  window.addEventListener('keydown', function (e) {
    if (!S || S.phase !== 'spin') return;
    if (e.code === 'Space') { e.preventDefault(); spin(); }
    else { var k = parseInt(e.key, 10); if (k >= 1 && k <= 3) { var b = document.querySelectorAll('.bet')[k - 1]; if (b) b.click(); } }
  });

  newRun();
  showOverlay('🎰', '转运七机 · 幸运赌坊', '押注、锁定滚轮、攒幸运符，打通十张赌桌挑战幸运女神。\n声望 ' + meta.renown + '　段位 ' + RANKS[rankIndex(meta.renown)].n, [
    { label: '入局', primary: true, fn: function () { hideOverlay(); } },
    { label: '查看成就', fn: showAch }
  ]);
})();
