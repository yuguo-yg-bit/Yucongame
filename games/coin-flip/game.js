/* 玉国游戏 · 猜硬币：财运赌坊 —— 12 桌 / 庄家规律读心 / 筹码押注 / 道具 / 赌圣 BOSS */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 680, H = 440;
  var KEY = 'coin_flip';
  var TABLES = [
    { n: '街边小摊', pattern: 'streak', target: 60, bet: 1 },
    { n: '茶楼偏厅', pattern: 'alternate', target: 90, bet: 1 },
    { n: '码头赌档', pattern: 'streak', target: 130, bet: 1 },
    { n: '三合会馆', pattern: 'triple', target: 180, bet: 2 },
    { n: '钱庄后院', pattern: 'alternate', target: 240, bet: 2 },
    { n: '花街骰铺', pattern: 'triple', target: 310, bet: 2 },
    { n: '漕运总会', pattern: 'skew', target: 390, bet: 3 },
    { n: '侯门夜宴', pattern: 'streak', target: 470, bet: 3 },
    { n: '交易所厅', pattern: 'skew', target: 560, bet: 3 },
    { n: '金库密室', pattern: 'chaos', target: 660, bet: 4 },
    { n: '宫中内廷', pattern: 'skew', target: 780, bet: 4 },
    { n: '赌圣·金手', pattern: 'master', target: 920, bet: 5, boss: true }
  ];
  var PATTERN_NAME = { streak: '连正偏斜', alternate: '正反交替', triple: '三正三反', skew: '概率偏斜', chaos: '近乎随机', master: '多重变招' };
  var ITEM_COST = { mirror: 30, shield: 40, scale: 50, memory: 60 };
  var S = {}, P = {}, raf = 0, last = 0, bannerTimer = 0, flipAnim = null;

  function loadP() {
    function j(k, def) { try { return JSON.parse(localStorage.getItem('yuconfin_cf_' + k)) || def; } catch (e) { return def; } }
    P.items = j('items', { mirror: 0, shield: 0, scale: 0, memory: 0 });
    P.unlocked = j('unlocked', 1);
    P.ach = j('ach', {});
  }
  function saveP() {
    try {
      localStorage.setItem('yuconfin_cf_items', JSON.stringify(P.items));
      localStorage.setItem('yuconfin_cf_unlocked', JSON.stringify(P.unlocked));
      localStorage.setItem('yuconfin_cf_ach', JSON.stringify(P.ach));
    } catch (e) {}
  }
  function fresh() {
    S = { table: 0, coins: 20, score: 0, streak: 0, bet: 1, guess: '正',
      history: [], items: { mirror: 0, shield: 0, scale: 0, memory: 0 },
      shieldOn: false, scaleOn: false, mirrorOn: false, hint: null,
      running: false, pending: 'start', phase: 'bet', round: 0, over: false };
    // 每局赠送少量道具，避免开局无解
    S.items = { mirror: 1, shield: 0, scale: 0, memory: 0 };
  }
  function mult() { return Math.min(5, 1 + S.streak); }
  function hud() {
    var t = TABLES[S.table];
    $('score').textContent = S.score;
    $('coins').textContent = S.coins;
    $('extra').textContent = S.streak + ' ×' + mult();
    $('target').textContent = t.target;
    $('best').textContent = YG.best(KEY + '_best') || 0;
    $('lvTag').textContent = '第 ' + (S.table + 1) + ' 桌 · ' + t.n;
    $('lvTag').classList.toggle('boss', !!t.boss);
    $('dealerInfo').textContent = '庄家规律：' + PATTERN_NAME[t.pattern] + ' · 底注 ' + t.bet;
    $('multTag').textContent = '倍率 ×' + mult();
    $('nMirror').textContent = '×' + S.items.mirror;
    $('nShield').textContent = '×' + S.items.shield;
    $('nScale').textContent = '×' + S.items.scale;
    $('nMemory').textContent = '×' + S.items.memory;
    document.querySelectorAll('.chip[data-bet]').forEach(function (el) { el.classList.toggle('sel', parseInt(el.dataset.bet, 10) === S.bet); });
    document.querySelectorAll('.chip.guess').forEach(function (el) { el.classList.toggle('sel', el.dataset.g === S.guess); });
    renderMap();
  }
  function renderMap() {
    $('tableMap').innerHTML = TABLES.map(function (_, i) {
      var cls = i < S.table ? 'done' : i === S.table ? 'cur' : (i + 1 <= P.unlocked ? 'open' : 'lock');
      var bg = cls === 'done' ? 'rgba(163,230,53,.28)' : cls === 'cur' ? 'rgba(244,201,93,.3)' : cls === 'boss' ? 'rgba(248,113,113,.2)' : 'rgba(255,255,255,.04)';
      return '<div title="第' + (i + 1) + '桌" style="aspect-ratio:1;border-radius:7px;display:grid;place-items:center;font-size:11px;font-weight:800;background:' + bg + ';border:1px solid var(--line)">' + (i + 1) + '</div>';
    }).join('');
  }
  function banner(txt, color) {
    var b = $('banner'); b.textContent = txt; b.style.color = color || '#f4c95d'; b.classList.add('show');
    clearTimeout(bannerTimer); bannerTimer = setTimeout(function () { b.classList.remove('show'); }, 1200);
  }

  // 依据庄家规律生成下一把结果（可被玩家用历史推理）
  function nextOutcome() {
    var p = TABLES[S.table].pattern, h = S.history, n = h.length;
    var lastSide = n ? h[n - 1] : '正';
    var r = Math.random(), side;
    if (p === 'streak') side = r < 0.72 ? '正' : '反';
    else if (p === 'alternate') {
      var normal = lastSide === '正' ? '反' : '正';
      side = r < 0.12 ? lastSide : normal; // 12% 概率不按交替，制造假象
    }
    else if (p === 'triple') side = (n % 6 < 3) ? '正' : '反';
    else if (p === 'skew') {
      var bias = S.streak >= 2 ? 0.38 : 0.68;
      side = (r < bias) ? (n % 5 < 3 ? '正' : '反') : (n % 5 < 3 ? '反' : '正');
    } else if (p === 'chaos') side = r < 0.52 ? '正' : '反';
    else { // master：每 5 把切换规律
      var phase = Math.floor(n / 5) % 4;
      if (phase === 0) side = r < 0.7 ? '正' : '反';
      else if (phase === 1) side = lastSide === '正' ? '反' : '正';
      else if (phase === 2) side = n % 6 < 3 ? '正' : '反';
      else side = r < 0.5 ? '正' : '反';
    }
    return side;
  }

  function doBet() {
    if (!S.running || S.phase !== 'bet') return;
    var t = TABLES[S.table];
    var wager = Math.min(S.coins, S.bet * t.bet);
    if (wager <= 0) { YG.bad(); banner('筹码不足，无法下注'); return; }
    S.currentWager = wager;
    var outcome = nextOutcome();
    S.phase = 'flip';
    flipAnim = { t: 0, dur: 1.1, outcome: outcome };
    YG.click();
    hud();
  }

  function settle(outcome) {
    var wager = S.currentWager, won = outcome === S.guess, delta = 0, msg = '';
    S.history.push(outcome);
    S.round++;
    if (won) {
      var payout = wager * mult() * (S.scaleOn ? 2 : 1);
      delta = payout; S.coins += payout; S.score += payout;
      S.streak++;
      msg = '猜中！+' + payout + (S.scaleOn ? ' (天平×2)' : '');
      YG.good(); banner(msg, '#a3e635');
      if (S.streak >= 8 && !P.ach.streak8) { P.ach.streak8 = true; }
    } else {
      if (S.shieldOn) { S.shieldOn = false; msg = '🛡 护身符抵消损失'; banner(msg, '#7dd3fc'); YG.tone(600, .12, 'sine', .06); }
      else { delta = -wager; S.coins -= wager; S.streak = 0; msg = '猜错 -' + wager; banner(msg, '#f87171'); YG.bad(); }
    }
    S.scaleOn = false; S.mirrorOn = false; S.hint = null;
    S.phase = 'bet';
    hud();
    var t = TABLES[S.table];
    if (S.coins >= t.target) { setTimeout(function () { passTable(); }, 700); return; }
    if (S.coins <= 0) { setTimeout(function () { failTable(); }, 700); return; }
  }

  function passTable() {
    S.running = false;
    var stars = 1 + (S.streak >= 5 ? 1 : 0) + (S.coins >= TABLES[S.table].target * 1.4 ? 1 : 0);
    if (S.table + 2 > P.unlocked) { P.unlocked = Math.min(12, S.table + 2); }
    if (S.table === 11) P.ach.boss = true;
    var isNew = YG.best(KEY + '_best', S.score);
    saveP();
    $('ovTitle').textContent = S.table === 11 ? '🏆 赌圣·金手 已击败！' : '第 ' + (S.table + 1) + ' 桌通过 · ' + '★'.repeat(stars);
    $('ovText').innerHTML = '得分 <b>' + S.score + '</b> · 筹码 <b>' + S.coins + '</b> · 最高连胜 <b>' + S.streak + '</b>' +
      (S.table < 11 ? '<br>下一桌：第 ' + (S.table + 2) + ' 桌 · ' + TABLES[S.table + 1].n : '<br>你赢下了整座财运楼！') +
      (isNew ? '<br>🎉 新纪录！' : '');
    $('ovAgain').textContent = S.table >= 11 ? '再来一局' : '进入第 ' + (S.table + 2) + ' 桌';
    S.pending = S.table >= 11 ? 'restart' : 'next';
    $('overlay').classList.remove('hidden'); hud(); YG.good();
  }
  function failTable() {
    S.running = false;
    var keep = Math.floor(S.coins / 2);
    var isNew = YG.best(KEY + '_best', S.score);
    $('ovTitle').textContent = '筹码输光 · 挑战失败';
    $('ovText').innerHTML = '第 ' + (S.table + 1) + ' 桌 · ' + TABLES[S.table].n + '<br>得分 <b>' + S.score + '</b> · 连胜 <b>' + S.streak + '</b>' +
      (isNew ? '<br>🎉 历史最高分！' : '');
    $('ovAgain').textContent = '重试本桌'; S.pending = 'retry';
    $('overlay').classList.remove('hidden'); hud(); YG.bad();
  }

  function useItem(k) {
    if (!S.running) { YG.bad(); banner('开始后才能使用'); return; }
    if (S.items[k] > 0) {
      S.items[k]--;
      if (k === 'mirror') { S.mirrorOn = true; S.hint = nextOutcome(); banner('🔍 窥币镜：下把偏 ' + S.hint, '#7dd3fc'); }
      else if (k === 'shield') { S.shieldOn = true; banner('🛡 护身符已就绪', '#7dd3fc'); }
      else if (k === 'scale') { S.scaleOn = true; banner('⚖ 天平：本把赔率翻倍', '#a3e635'); }
      else if (k === 'memory') { P.ach.memory = true; banner('📜 记忆帖：历史已延长', '#f4c95d'); }
      YG.good(); saveP(); hud();
    } else {
      var cost = ITEM_COST[k];
      if (S.coins < cost) { YG.bad(); banner('筹码不足'); return; }
      S.coins -= cost; S.items[k]++; banner('购入 ' + k + ' 成功'); YG.click(); hud();
    }
  }

  function draw() {
    c.fillStyle = '#0a1a12'; c.fillRect(0, 0, W, H);
    var t = TABLES[S.table];
    c.fillStyle = '#86efac'; c.font = 'bold 15px sans-serif'; c.textAlign = 'center';
    c.fillText('财运楼 · 第 ' + (S.table + 1) + ' 桌 / 12　·　目标筹码 ' + t.target, W / 2, 30);
    // 历史条
    var showN = 8 + (P.ach.memory ? 6 : 0);
    var hist = S.history.slice(-showN);
    c.fillStyle = '#8fae9e'; c.font = '12px sans-serif'; c.fillText('庄家出币历史（最近 ' + showN + ' 把）', W / 2, 56);
    var bx = W / 2 - hist.length * 17, by = 70;
    hist.forEach(function (h, i) {
      c.fillStyle = h === '正' ? '#f4c95d' : '#7dd3fc';
      c.beginPath(); c.arc(bx + i * 34, by, 11, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0a1a12'; c.font = 'bold 12px sans-serif'; c.fillText(h, bx + i * 34, by + 4);
    });
    if (!hist.length) { c.fillStyle = '#4b6b58'; c.fillText('— 尚无记录，先押一把观察 —', W / 2, by + 4); }
    // 硬币
    var face = '？', spin = 1;
    if (flipAnim) {
      var p = flipAnim.t / flipAnim.dur;
      spin = Math.abs(Math.cos(p * Math.PI * 3));
      face = p < 0.72 ? (Math.floor(p * 22) % 2 ? '正' : '反') : '？';
    } else if (S.history.length) face = S.history[S.history.length - 1];
    c.save(); c.translate(W / 2, 224); c.scale(Math.max(.07, spin), 1);
    c.fillStyle = '#f4c95d'; c.beginPath(); c.arc(0, 0, 66, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#b45309'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 66, 0, Math.PI * 2); c.stroke();
    c.fillStyle = '#7c4a03'; c.font = 'bold 44px sans-serif'; c.fillText(face, 0, 15); c.restore();
    if (S.hint && S.phase === 'bet') { c.fillStyle = '#7dd3fc'; c.font = 'bold 14px sans-serif'; c.fillText('🔍 提示：下把偏 ' + S.hint, W / 2, 306); }
    // 押注与选择
    c.fillStyle = '#eafff2'; c.font = 'bold 16px sans-serif';
    c.fillText('本把押注 ' + (S.currentWager || Math.min(S.coins, S.bet * t.bet)) + ' 枚　·　猜 ' + S.guess + '　·　胜算 ×' + mult() + (S.scaleOn ? ' ×2' : ''), W / 2, 340);
    if (S.shieldOn) { c.fillStyle = '#7dd3fc'; c.font = '13px sans-serif'; c.fillText('🛡 护身符生效中', W / 2, 364); }
    c.fillStyle = '#4b6b58'; c.font = '12px sans-serif';
    c.fillText(S.phase === 'flip' ? '硬币翻转中…' : '选押注与正反，点「下注开币」', W / 2, H - 18);
  }

  function frame(now) {
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (flipAnim) {
      flipAnim.t += dt;
      if (flipAnim.t >= flipAnim.dur) { var o = flipAnim.outcome; flipAnim = null; settle(o); }
    }
    draw();
    raf = requestAnimationFrame(frame);
  }

  function start(tableIdx) {
    var keepMedals = null;
    if (typeof tableIdx === 'number' && tableIdx > 0) keepMedals = true;
    var prevCoins = S.coins, prevScore = S.score, prevItems = S.items;
    fresh();
    if (typeof tableIdx === 'number') S.table = tableIdx;
    if (keepMedals) { S.coins = Math.max(prevCoins, TABLES[S.table].bet * 6); S.score = prevScore; S.items = prevItems; }
    S.running = true; S.phase = 'bet';
    $('overlay').classList.add('hidden');
    hud();
    banner('第 ' + (S.table + 1) + ' 桌 · ' + TABLES[S.table].n);
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }

  $('flipBtn').addEventListener('click', function () { doBet(); });
  $('newBtn').addEventListener('click', function () { YG.click(); start(0); });
  $('ovAgain').addEventListener('click', function () {
    YG.click();
    if (S.pending === 'next') start(S.table + 1);
    else if (S.pending === 'retry') start(S.table);
    else start(0);
  });
  document.getElementById('ctrlRow').addEventListener('click', function (e) {
    var chip = e.target.closest('.chip[data-bet]');
    if (chip) { S.bet = parseInt(chip.dataset.bet, 10); YG.click(); hud(); }
  });
  document.querySelector('.stage').addEventListener('click', function (e) {
    var g = e.target.closest('.chip.guess');
    if (g) { S.guess = g.dataset.g; YG.click(); hud(); }
    var it = e.target.closest('.item');
    if (it) useItem(it.dataset.item);
  });
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'a') { S.guess = '正'; hud(); }
    else if (k === 'd') { S.guess = '反'; hud(); }
    else if (k === '1') { S.bet = 1; hud(); }
    else if (k === '2') { S.bet = 2; hud(); }
    else if (k === '3') { S.bet = 3; hud(); }
    else if (e.code === 'Space') { e.preventDefault(); doBet(); }
  });

  loadP(); fresh(); hud(); draw();
  $('ovTitle').textContent = '财运赌坊';
  $('ovText').innerHTML = '观察庄家最近出币，推理下一把的正反。押注越多赢得越多，但猜错也亏得越多。连胜提升倍率，攒筹码买道具，打穿十二桌击败赌圣·金手。';
  $('ovAgain').textContent = '开始赌局';
  $('overlay').classList.remove('hidden');
  raf = requestAnimationFrame(frame);
})();
