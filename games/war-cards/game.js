(function () {
  'use strict';
  var ID = 'war-cards';
  var $ = function (id) { return document.getElementById(id); };
  var BEST_KEY = ID, META_KEY = ID + '_meta';
  var FACE = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  // 牌力：A(0) 最大，K(12) 最小。rank 越小越强。
  var SUIT = ['♠', '♥', '♣', '♦'];

  var TABLES = [
    { n: '木屋赌桌', ai: 40,  type: 'random',  intel: '庄家学徒出牌随意。' },
    { n: '木屋赌桌', ai: 50,  type: 'random',  intel: '新手庄家，看不出门道。' },
    { n: '茶楼赌桌', ai: 60,  type: 'loose',   intel: '老赌客：大牌爱加注。' },
    { n: '茶楼赌桌', ai: 75,  type: 'loose',   intel: '会藏牌，小心他的大牌。' },
    { n: '青楼赌桌', ai: 90,  type: 'tight',   intel: '老手：小牌就弃，只跟大牌。' },
    { n: '青楼赌桌', ai: 100, type: 'tight',   intel: '精于算计，别被诈唬吓住。' },
    { n: '金厅赌桌', ai: 120, type: 'reader',  intel: '堂主：记你出过的牌。' },
    { n: '金厅赌桌', ai: 140, type: 'reader',  intel: '会诈唬，也会读你。' },
    { n: '金厅赌桌', ai: 160, type: 'reader',  intel: '赌场老狐狸，步步为营。' },
    { n: '天字二号', ai: 180, type: 'bluff',   intel: '大赔桌：真假难辨。' },
    { n: '天字一号', ai: 200, type: 'bluff',   intel: '高手如云，一着不慎满盘皆输。' },
    { n: '牌圣之战', ai: 240, type: 'boss',    intel: '牌圣：换牌 + 读心，玉国第一牌手。' }
  ];
  var RANKS = [
    { n: '初入江湖', need: 0 }, { n: '小有筹码', need: 100 },
    { n: '牌场老手', need: 280 }, { n: '通胜堂主', need: 600 }
  ];
  var ACH = [
    { k: 'first', n: '首战告捷', d: '赢下第一局' },
    { k: 'bluff', n: '诈唬之王', d: '用小牌（8 以下）加注取胜' },
    { k: 'streak5', n: '连胜五局', d: '连胜达到 5' },
    { k: 'nodeposit', n: '铁公鸡', d: '整关不弃牌通关' },
    { k: 'rich', n: '腰缠万贯', d: '筹码峰值达到 500' },
    { k: 'clear', n: '牌圣克星', d: '击败牌圣通关' },
    { k: 'grand', n: '通胜堂主', d: '声望达到堂主段位' },
    { k: 'star3', n: '完美牌局', d: '任意关 3 星通关' }
  ];

  function loadMeta() {
    var m = { renown: 0, maxLevel: 1, ach: {} };
    try { var raw = localStorage.getItem('yuconfin_' + META_KEY); if (raw) { var p = JSON.parse(raw); m.renown = p.renown || 0; m.maxLevel = p.maxLevel || 1; m.ach = p.ach || {}; } } catch (e) {}
    return m;
  }
  function saveMeta() { try { localStorage.setItem('yuconfin_' + META_KEY, JSON.stringify(meta)); } catch (e) {} }
  var meta = loadMeta();
  function rankIndex(rn) { var r = 0; for (var i = 0; i < RANKS.length; i++) if (rn >= RANKS[i].need) r = i; return r; }

  var S = null;
  function newDeck() {
    var d = [];
    for (var s = 0; s < 4; s++) for (var r = 0; r < 13; r++) d.push(r);
    YG.shuffle(d);
    // 牌运升级：把小牌（rank 大）替换为大牌，提升整体牌力
    if (S && S.luck) for (var u = 0; u < S.luck; u++) { var idx = d.indexOf(12 - u); if (idx >= 0) d[idx] = u; }
    return d;
  }
  function drawCard() { if (!S.deck.length) S.deck = newDeck(); return S.deck.pop(); }
  function newRun() {
    S = {
      level: 1, phase: 'bet', myChips: 100, aiChips: 50, pot: 4, ante: 2,
      hand: [], sel: -1, combo: 0, maxCombo: 0, deck: newDeck(), history: [],
      usedFold: false, score: 0, peak: 100, stars: 0, totalStars: 0, skillReady: false
    };
    for (var i = 0; i < 5; i++) S.hand.push(drawCard());
    setupLevel();
  }
  function setupLevel() {
    var t = TABLES[S.level - 1];
    S.aiChips = t.ai; S.phase = 'bet'; S.sel = -1; S.usedFold = false; S.combo = 0;
    S.pot = S.ante * 2; S.skillReady = rankIndex(meta.renown) >= 2;
    $('warP').innerHTML = '<span class="back">🂠</span><small>你的牌</small>';
    $('warA').innerHTML = '<span class="back">🂠</span><small>对手</small>';
    $('warP').className = 'war-card'; $('warA').className = 'war-card';
    $('warMsg').textContent = TABLES[S.level - 1].intel + ' 选一张手牌下注。';
    $('hint').textContent = '第 ' + S.level + ' 关 · ' + t.n;
    updateHud();
  }

  function hud() {
    $('level').textContent = S.level + '/12';
    $('chips').textContent = S.myChips;
    $('rank').textContent = RANKS[rankIndex(meta.renown)].n;
    $('best').textContent = YG.best(ID) || '--';
  }
  function updateHud() {
    hud();
    $('pot').textContent = S.pot;
    $('myChips').textContent = S.myChips; $('aiChips').textContent = S.aiChips;
    $('combo').textContent = S.combo; $('handN').textContent = S.hand.length;
    if (S.myChips > S.peak) { S.peak = S.myChips; if (S.peak >= 500) unlock('rich'); }
    // 手牌
    var h = $('hand'); h.innerHTML = '';
    S.hand.forEach(function (r, i) {
      var d = document.createElement('div');
      d.className = 'hcard' + (S.sel === i ? ' sel' : '');
      d.innerHTML = FACE[r] + SUIT[i % 4] + '<small>[' + (i + 1) + ']</small>';
      d.addEventListener('click', function () { if (S.phase !== 'bet') return; S.sel = i; YG.click(); updateHud(); });
      h.appendChild(d);
    });
    $('foldBtn').disabled = S.phase !== 'bet';
    $('callBtn').disabled = S.phase !== 'bet' || S.sel < 0;
    $('raiseBtn').disabled = S.phase !== 'bet' || S.sel < 0 || S.myChips < S.ante * 2;
    $('skillBtn').disabled = !S.skillReady || S.phase !== 'bet' || S.myChips < 20;
    $('skillBtn').textContent = S.skillReady ? '换牌技能（20 筹码）' : '换牌技能（需牌场老手）';
  }

  function unlock(k) {
    if (meta.ach[k]) return;
    meta.ach[k] = 1; saveMeta();
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    if (a) $('hint').textContent = '🏅 成就解锁：' + a.n;
  }
  function addScore(n) { S.score += n; if (S.score > 0) YG.best(ID, S.score); }

  function aiChoose(myRank) {
    var t = TABLES[S.level - 1].type;
    if (t === 'random') return YG.randInt(13);
    if (t === 'loose') return Math.random() < .5 ? YG.randInt(4) : YG.randInt(13); // 偏大牌
    if (t === 'tight') return Math.random() < .6 ? (5 + YG.randInt(8)) : YG.randInt(13); // 偏小牌（rank大）
    if (t === 'reader') {
      // 记你出过的牌：若你常出小牌(rank小)，则出中等牌压制
      var small = S.history.filter(function (x) { return x < 6; }).length;
      return small >= 2 ? 4 + YG.randInt(5) : YG.randInt(13);
    }
    if (t === 'bluff') return Math.random() < .35 ? YG.randInt(4) : YG.randInt(13);
    if (t === 'boss') {
      // 读心：7 成概率出刚好压过你所选牌的牌
      return Math.random() < .7 ? Math.max(0, myRank - 1) : YG.randInt(13);
    }
    return YG.randInt(13);
  }

  function resolve(action) {
    if (S.phase !== 'bet' || S.sel < 0) return;
    var myRank = S.hand[S.sel];
    var aiRank = aiChoose(myRank);
    var cost = S.ante;
    if (action === 'raise') cost = S.ante * 2;
    if (action === 'fold') {
      S.myChips -= S.ante; S.aiChips += S.ante; S.combo = 0; S.usedFold = true;
      $('warP').innerHTML = FACE[myRank] + '<small>弃牌</small>';
      $('warA').innerHTML = '<span class="back">🂠</span><small>对手</small>';
      $('warMsg').textContent = '你弃牌，损失 ' + S.ante + ' 筹码。'; YG.bad();
      postHand(); return;
    }
    S.myChips -= cost; S.aiChips -= cost;
    // 底注已在 pot 中，双方本轮各自再下注 cost，一并计入奖池
    var pot = S.pot + cost * 2;
    var win = myRank < aiRank; // rank 小 = 大牌
    var lose = myRank > aiRank;
    $('warP').innerHTML = FACE[myRank] + SUIT[S.sel % 4] + '<small>你的牌</small>';
    $('warA').innerHTML = FACE[aiRank] + '<small>对手</small>';
    $('warP').classList.remove('flash'); $('warA').classList.remove('flash'); void $('warP').offsetWidth;
    $('warP').classList.add('flash'); $('warA').classList.add('flash');
    var gain = 0;
    if (win) {
      gain = pot; S.myChips += gain; S.combo++;
      if (S.combo > S.maxCombo) S.maxCombo = S.combo;
      var mult = S.combo >= 4 ? 2 : S.combo === 3 ? 1.5 : S.combo === 2 ? 1.2 : 1;
      addScore(Math.round(10 * mult)); meta.renown += 5; saveMeta();
      $('warP').className = 'war-card win'; $('warA').className = 'war-card lose';
      $('warMsg').textContent = '你赢了 ' + gain + ' 筹码！' + (S.combo >= 3 ? ' 连胜 ' + S.combo + '！' : '');
      YG.good(); unlock('first');
      if (myRank >= 8 && action === 'raise') unlock('bluff');
      if (S.combo >= 5) unlock('streak5');
      S.history.push(myRank);
    } else if (lose) {
      S.aiChips += pot; S.combo = 0;
      $('warP').className = 'war-card lose'; $('warA').className = 'war-card win';
      $('warMsg').textContent = '对手赢了 ' + pot + ' 筹码。'; YG.bad();
      S.history.push(myRank);
    } else {
      S.myChips += cost; S.aiChips += cost;
      $('warMsg').textContent = '平局，各自退回下注。'; YG.click();
    }
    // 补牌
    S.hand[S.sel] = drawCard(); S.sel = -1;
    postHand();
  }

  function postHand() {
    updateHud();
    if (S.myChips <= 0) { S.phase = 'over'; setTimeout(gameOver, 600); return; }
    if (S.aiChips <= 0) { S.phase = 'clear'; setTimeout(clearLevel, 600); return; }
    S.phase = 'bet'; S.pot = S.ante * 2;
    $('hint').textContent = '继续下注。点数 A 最大，K 最小。';
  }

  function clearLevel() {
    S.stars = (!S.usedFold && S.myChips >= 100) ? 3 : (!S.usedFold ? 2 : 1);
    S.totalStars += S.stars;
    var bonus = S.stars === 3 ? 40 : S.stars === 2 ? 20 : 8;
    S.myChips += bonus; addScore(100 + S.stars * 25);
    meta.renown += 25; saveMeta();
    if (S.stars === 3) unlock('star3');
    if (!S.usedFold) unlock('nodeposit');
    if (S.level + 1 > meta.maxLevel) { meta.maxLevel = S.level + 1; }
    saveMeta();
    if (S.level === 12) {
      unlock('clear'); addScore(500);
      if (rankIndex(meta.renown) >= 3) unlock('grand');
      showOverlay('👑', '牌圣败北！', '你赢下了通胜堂全部 12 张赌桌，成为新一代牌圣！\n星数 ' + S.totalStars + ' · 筹码峰值 ' + S.peak + ' · 积分 ' + S.score, [
        { label: '再战一轮', primary: true, fn: function () { newRun(); hideOverlay(); } },
        { label: '查看成就', fn: showAch }
      ]);
      return;
    }
    showOverlay('🎰', '第 ' + S.level + ' 关 · 通关！', '击败 ' + TABLES[S.level - 1].n + '　' + '★'.repeat(S.stars) + '☆'.repeat(3 - S.stars) + '\n奖励 ' + bonus + ' 筹码　声望 +25', [
      { label: '进入下一桌 →', primary: true, fn: function () { S.level++; setupLevel(); hideOverlay(); } },
      { label: '购买强化', fn: showShop }
    ]);
  }

  function showShop() {
    var el = $('ovShop'); el.classList.remove('hidden');
    el.innerHTML =
      '<div>升级牌运（80 筹码）：摸到大牌概率提升<button class="gbtn" id="buyLuck" ' + (S.myChips < 80 ? 'disabled' : '') + '>买</button></div>' +
      '<div>声望 50：恢复筹码 +40<button class="gbtn" id="buyChip" ' + (meta.renown < 50 ? 'disabled' : '') + '>换</button></div>' +
      '<div>技能「窥牌」（60 筹码）：看对手本局牌力<button class="gbtn" id="buySkill" ' + (S.myChips < 60 ? 'disabled' : '') + '>买</button></div>';
    showOverlay('🛒', '赌坊后台', '筹码 ' + S.myChips + '　声望 ' + meta.renown, [
      { label: '进入下一桌 →', primary: true, fn: function () { el.classList.add('hidden'); S.level++; setupLevel(); hideOverlay(); } }
    ]);
    $('buyLuck').addEventListener('click', function () { if (S.myChips >= 80) { S.myChips -= 80; S.deck = newDeck(); S.luck = (S.luck || 0) + 1; YG.good(); showShop(); updateHud(); } });
    $('buyChip').addEventListener('click', function () { if (meta.renown >= 50) { meta.renown -= 50; S.myChips += 40; saveMeta(); YG.good(); showShop(); updateHud(); } });
    $('buySkill').addEventListener('click', function () { if (S.myChips >= 60) { S.myChips -= 60; S.peek = true; S.skillReady = true; YG.good(); showShop(); updateHud(); } });
  }

  function showAch() {
    var el = $('ovShop'); el.classList.remove('hidden');
    el.innerHTML = ACH.map(function (a) { return '<div class="' + (meta.ach[a.k] ? 'on' : '') + '" style="color:' + (meta.ach[a.k] ? 'var(--soft)' : 'var(--muted)') + '">' + (meta.ach[a.k] ? '🏅' : '🔒') + ' ' + a.n + ' — ' + a.d + '</div>'; }).join('');
    showOverlay('🏅', '成就墙', '已解锁 ' + ACH.filter(function (a) { return meta.ach[a.k]; }).length + '/' + ACH.length, [
      { label: '返回', primary: true, fn: function () { el.classList.add('hidden'); newRun(); hideOverlay(); } }
    ]);
  }

  function gameOver() {
    showOverlay('💸', '筹码耗尽', '通关 ' + (S.level - 1) + ' 桌　·　星数 ' + S.totalStars + '　·　峰值 ' + S.peak + '\n积分 ' + S.score + (S.score >= YG.best(ID) ? '　🎉 新纪录！' : ''), [
      { label: '再战一轮', primary: true, fn: function () { newRun(); hideOverlay(); } },
      { label: '花 100 声望续关', fn: function () { if (meta.renown >= 100) { meta.renown -= 100; S.myChips = 80; S.phase = 'bet'; setupLevel(); hideOverlay(); saveMeta(); } else $('hint').textContent = '声望不足。'; } },
      { label: '查看成就', fn: showAch }
    ]);
  }

  function showOverlay(icon, title, text, actions) {
    $('ovIcon') && ($('ovIcon').textContent = icon);
    $('ovTitle').textContent = title; $('ovText').textContent = text;
    var box = $('ovActions'); box.innerHTML = '';
    actions.forEach(function (a) {
      var b = document.createElement('button'); b.className = 'gbtn' + (a.primary ? ' primary' : ''); b.textContent = a.label;
      b.addEventListener('click', function () { YG.click(); a.fn(); }); box.appendChild(b);
    });
    $('overlay').classList.remove('hidden');
  }
  function hideOverlay() { $('overlay').classList.add('hidden'); }

  $('foldBtn').addEventListener('click', function () { resolve('fold'); });
  $('callBtn').addEventListener('click', function () { resolve('call'); });
  $('raiseBtn').addEventListener('click', function () { resolve('raise'); });
  $('skillBtn').addEventListener('click', function () {
    if ($('skillBtn').disabled) return;
    if (S.sel < 0) { $('hint').textContent = '先选一张手牌，再换牌。'; return; }
    S.myChips -= 20; S.hand[S.sel] = drawCard(); YG.tone(720, .15, 'triangle', .07);
    $('hint').textContent = '换牌成功！花 20 筹码。'; updateHud();
  });
  $('newBtn').addEventListener('click', function () { YG.click(); newRun(); hideOverlay(); });
  window.addEventListener('keydown', function (e) {
    if (!S || S.phase !== 'bet') return;
    var k = parseInt(e.key, 10);
    if (k >= 1 && k <= S.hand.length) { S.sel = k - 1; YG.click(); updateHud(); }
    else if (e.code === 'Space') { e.preventDefault(); resolve('call'); }
    else if (k === 'f' || e.key.toLowerCase() === 'f') resolve('fold');
  });

  newRun();
  showOverlay('🃏', '牌局争锋 · 通胜堂', '选牌、加注、诈唬，打光对手筹码。12 张赌桌，最终挑战牌圣。\n声望 ' + meta.renown + '　段位 ' + RANKS[rankIndex(meta.renown)].n, [
    { label: '入局', primary: true, fn: function () { hideOverlay(); } },
    { label: '查看成就', fn: showAch }
  ]);
})();
