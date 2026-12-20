/* 玉国游戏 · 数字侦探局：12 案 / 4 章剧情 / 连击倍率 / 侦探道具 / 移动干扰 / BOSS 千面大盗 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var SAVE_KEY = 'count_rush_save', BEST_KEY = 'count_rush_best';
  var EMOJIS = ['🍎', '🍌', '🍇', '🍓', '🌸', '⭐', '🐶', '🐱', '🚗', '⚽', '🔋', '💊'];
  var CASE_NAMES = ['初来乍到', '街角失窃', '画廊疑云', '码头线索', '雨夜追踪', '证词矛盾',
    '移动 target', '伪装大师', '层层迷雾', '最终拼图', '千面伏笔', '千面大盗'];
  var CHAPTERS = ['第一章 · 见习', '第二章 · 取证', '第三章 · 迷雾', '第四章 · 对决'];
  var ITEM_COST = { lens: 40, freeze: 35, exclude: 45, double: 55 };
  var S = {}, last = 0, raf = 0, bannerTimer = null;

  function loadSave() { try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch (e) { return {}; } }
  function writeSave() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        unlocked: S.unlocked, coins: S.coins, rep0: S.rep0, detLv: S.detLv,
        stars: S.stars, ach: S.ach
      }));
    } catch (e) {}
  }
  function fresh() {
    var sv = loadSave();
    S = {
      caseNo: 1, score: 0, combo: 0, maxCombo: 0, coins: sv.coins || 0, rep: 10, rep0: sv.rep0 || 10,
      unlocked: sv.unlocked || 1, detLv: sv.detLv || 1, stars: sv.stars || [], ach: sv.ach || [],
      items: { lens: 1, freeze: 1, exclude: 1, double: 1 },
      round: 0, rounds: 4, target: '', targetCount: 0, icons: [], options: [], correctIdx: 0,
      timeLeft: 9, baseTime: 9, lensUntil: 0, freezeUntil: 0, doubleOn: false, excluded: [],
      running: false, over: false, pending: 'start', last: 0, correct: 0, bossSwitch: 0
    };
    window.__CR_STATE = S;
    cancelAnimationFrame(raf);
    if (S.pending !== 'start') $('overlay').classList.add('hidden');
    hud(); renderMap();
  }
  function cfg(no) {
    var tier = no <= 3 ? 0 : no <= 6 ? 1 : no <= 9 ? 2 : no <= 11 ? 3 : 4;
    return {
      rounds: [4, 5, 5, 6, 6][tier],
      count: [22, 30, 40, 50, 60][tier],
      time: [9, 8, 7, 6, 5][tier],
      moving: tier >= 2,
      multiDistract: tier >= 1,
      boss: no === 12
    };
  }
  function mult() { return Math.min(3, 1 + Math.floor(S.combo / 5) * .5); }
  function baseTime() { return 9 + (S.detLv - 1) * .6; }
  function hud() {
    $('score').textContent = S.score;
    $('combo').textContent = S.combo + ' ×' + mult().toFixed(1);
    $('rep').textContent = Math.max(0, S.rep) + '/10';
    $('coins').textContent = S.coins;
    $('best').textContent = YG.best(BEST_KEY) || 0;
    $('lvTag').textContent = '第 ' + S.caseNo + ' 案 · ' + CASE_NAMES[S.caseNo - 1];
    $('lvTag').classList.toggle('boss', S.caseNo === 12);
    $('waveText').innerHTML = '线索 <b>' + S.round + '/' + S.rounds + '</b> · 数出 <b>' + S.target + '</b> 有几个';
    $('waveBar').style.width = (S.round / S.rounds * 100) + '%';
    $('timeTag').textContent = Math.max(0, S.timeLeft).toFixed(1) + 's';
    $('nLens').textContent = '×' + S.items.lens + ' · ¥' + ITEM_COST.lens;
    $('nFreeze').textContent = '×' + S.items.freeze + ' · ¥' + ITEM_COST.freeze;
    $('nExclude').textContent = '×' + S.items.exclude + ' · ¥' + ITEM_COST.exclude;
    $('nDouble').textContent = '×' + S.items.double + (S.doubleOn ? ' 生效' : '') + ' · ¥' + ITEM_COST.double;
    $('detLv').textContent = S.detLv; $('baseTime').textContent = baseTime().toFixed(1);
    $('detCost').textContent = 120 + S.detLv * 60;
  }
  function renderMap() {
    $('map').innerHTML = Array.apply(null, { length: 12 }).map(function (_, i) {
      var n = i + 1;
      var done = S.stars.indexOf(n) >= 0;
      var cls = 'map-cell' + (done ? ' done' : n === S.caseNo ? ' open' : n <= S.unlocked ? ' open' : '') + (n === 12 ? ' boss' : '');
      return '<div class="' + cls + '" data-case="' + n + '" title="第' + n + '案">' + n + '</div>';
    }).join('');
  }
  function floatText(txt, color) {
    var d = document.createElement('div');
    d.className = 'float'; d.textContent = txt; d.style.color = color || '#a3e635';
    d.style.left = (window.innerWidth / 2 - 20) + 'px'; d.style.top = (window.innerHeight / 2 - 40) + 'px';
    document.body.appendChild(d);
    setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 820);
  }
  function banner(txt) {
    var b = $('stage').querySelector('.banner');
    b.textContent = txt; b.classList.add('show');
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(function () { b.classList.remove('show'); }, 1200);
  }
  function startCase(no) {
    var c = cfg(no);
    S.caseNo = no; S.round = 0; S.rounds = c.rounds; S.baseTime = c.time;
    S.combo = 0; S.rep = S.rep0; S.correct = 0; S.doubleOn = false;
    S.excluded = []; S.lensUntil = 0; S.freezeUntil = 0; S.bossSwitch = 0;
    S.running = true; S.over = false; S.pending = 'play';
    $('overlay').classList.add('hidden'); hud(); renderMap();
    banner(no === 12 ? '⚔️ 终章 · 千面大盗' : CHAPTERS[Math.floor((no - 1) / 3)]);
    nextRound();
    S.last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function start() { S.score = 0; S.items = { lens: 1, freeze: 1, exclude: 1, double: 1 }; startCase(1); }
  function nextRound() {
    S.round++;
    var c = cfg(S.caseNo);
    var ti = YG.randInt(EMOJIS.length);
    S.target = EMOJIS[ti];
    // 干扰色
    var distractPool = EMOJIS.filter(function (e) { return e !== S.target; });
    var dCount = c.multiDistract ? 2 : 1;
    var distracts = [];
    for (var d = 0; d < dCount; d++) distracts.push(distractPool[YG.randInt(distractPool.length)]);
    S.targetCount = c.count + YG.randInt(9);
    S.icons = [];
    for (var i = 0; i < S.targetCount; i++)
      S.icons.push({ e: S.target, x: 18 + Math.random() * (W - 36), y: 70 + Math.random() * 330,
        vx: c.moving ? (Math.random() - .5) * 26 : 0, vy: c.moving ? (Math.random() - .5) * 20 : 0 });
    var otherCount = 8 + YG.randInt(12);
    for (var j = 0; j < otherCount; j++)
      S.icons.push({ e: distracts[YG.randInt(distracts.length)], x: 18 + Math.random() * (W - 36),
        y: 70 + Math.random() * 330, vx: c.moving ? (Math.random() - .5) * 26 : 0, vy: c.moving ? (Math.random() - .5) * 20 : 0 });
    YG.shuffle(S.icons);
    var n = S.targetCount;
    S.options = [n - 2, n - 1, n, n + 1, n + 2].filter(function (v) { return v >= 0; });
    YG.shuffle(S.options); S.correctIdx = S.options.indexOf(n);
    S.excluded = []; S.timeLeft = Math.max(4, S.baseTime - (S.round - 1) * .2);
    hud();
  }
  function useItem(key) {
    if (!S.running || S.items[key] <= 0) return;
    S.items[key]--;
    if (key === 'lens') { S.lensUntil = performance.now() + 4000; banner('🔍 放大镜 4 秒'); }
    else if (key === 'freeze') { S.freezeUntil = performance.now() + 4000; banner('⏱ 冻结 4 秒'); }
    else if (key === 'exclude') {
      var wrong = S.options.map(function (_, i) { return i; }).filter(function (i) { return i !== S.correctIdx; });
      YG.shuffle(wrong); S.excluded = wrong.slice(0, 2); banner('❌ 排除两个错误项');
    } else if (key === 'double') { S.doubleOn = true; banner('💎 双倍分生效'); }
    YG.good(); hud();
  }
  function upgradeDet() {
    var cost = 120 + S.detLv * 60;
    if (S.coins < cost || S.detLv >= 6) return;
    S.coins -= cost; S.detLv++; writeSave(); hud(); floatText('等级 +', '#a3e635'); YG.good();
  }
  function answer(idx) {
    if (!S.running || S.excluded.indexOf(idx) >= 0) return;
    if (idx === S.correctIdx) {
      S.combo++; S.correct++; S.maxCombo = Math.max(S.maxCombo, S.combo);
      var gain = (12 + S.timeLeft * 2) * mult() * (S.doubleOn ? 2 : 1);
      gain = Math.round(gain); S.score += gain;
      floatText('+' + gain, '#a3e635'); YG.good();
      if (S.combo % 5 === 0) banner('连击 ×' + mult().toFixed(1));
      if (S.round >= S.rounds) passCase();
      else { S.doubleOn = false; nextRound(); }
    } else {
      S.combo = 0; S.rep--; S.timeLeft -= 1.2;
      floatText('答错 -声望', '#f87171'); YG.bad(); hud();
      if (S.rep <= 0) failCase();
    }
  }
  function update(dt, now) {
    if (!S.running) return;
    if (now >= S.freezeUntil) S.timeLeft -= dt;
    var c = cfg(S.caseNo);
    if (c.moving && now >= S.freezeUntil) {
      S.icons.forEach(function (o) {
        o.x += o.vx * dt; o.y += o.vy * dt;
        if (o.x < 12 || o.x > W - 12) o.vx *= -1;
        if (o.y < 66 || o.y > 404) o.vy *= -1;
      });
    }
    // BOSS 关：中途切换目标一次
    if (c.boss && S.round <= S.rounds && S.timeLeft < S.baseTime * .5 && S.bossSwitch < S.round) {
      S.bossSwitch = S.round;
      var ti = YG.randInt(EMOJIS.length); S.target = EMOJIS[ti];
      var n = S.targetCount; S.options = [n - 2, n - 1, n, n + 1, n + 2].filter(function (v) { return v >= 0; });
      YG.shuffle(S.options); S.correctIdx = S.options.indexOf(n);
      S.icons.forEach(function (o) { o.e = (Math.random() < .55) ? S.target : EMOJIS[YG.randInt(EMOJIS.length)]; });
      banner('⚠️ 目标切换：数 ' + S.target);
    }
    if (S.timeLeft <= 0) failCase();
  }
  function draw(now) {
    ctx.fillStyle = '#07120d'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(163,230,53,.04)';
    for (var y = 0; y < H; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    // 时间条
    ctx.fillStyle = 'rgba(163,230,53,.12)'; ctx.fillRect(0, 52, W, 6);
    ctx.fillStyle = now < S.freezeUntil ? '#7dd3fc' : '#a3e635';
    ctx.fillRect(0, 52, W * Math.max(0, S.timeLeft / Math.max(1, S.baseTime)), 6);
    // 目标证物
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#86efac'; ctx.font = '16px sans-serif';
    ctx.fillText('数一数有几个 ' + S.target + ' ?', W / 2, 26);
    // 证物
    var lens = now < S.lensUntil;
    S.icons.forEach(function (o) {
      ctx.font = '24px sans-serif';
      if (lens && o.e === S.target) {
        ctx.fillStyle = 'rgba(244,201,93,.28)'; ctx.beginPath(); ctx.arc(o.x, o.y, 18, 0, 7); ctx.fill();
      }
      ctx.fillText(o.e, o.x, o.y);
    });
    // 选项
    var bw = 66, gap = 8, total = S.options.length * bw + (S.options.length - 1) * gap;
    var sx = (W - total) / 2, by = 450;
    S.options.forEach(function (v, i) {
      var x = sx + i * (bw + gap);
      var ex = S.excluded.indexOf(i) >= 0;
      ctx.fillStyle = ex ? 'rgba(0,0,0,.3)' : 'rgba(34,197,94,.12)'; ctx.fillRect(x, by, bw, 52);
      ctx.strokeStyle = ex ? 'rgba(255,255,255,.06)' : 'rgba(163,230,53,.45)'; ctx.strokeRect(x + .5, by + .5, bw - 1, 51);
      ctx.fillStyle = ex ? '#4b5563' : '#eafff2'; ctx.font = 'bold 22px sans-serif';
      ctx.fillText(ex ? '✕' : v, x + bw / 2, by + 26);
    });
    ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif';
    ctx.fillText('第 ' + S.round + '/' + S.rounds + ' 线索 · ' + Math.max(0, S.timeLeft).toFixed(1) + 's', W / 2, 530);
  }
  function starsFor() {
    if (S.rep >= 10 && S.correct >= S.rounds) return 3;
    if (S.rep >= 6) return 2;
    return 1;
  }
  function checkAch() {
    function add(id, name) { if (S.ach.indexOf(id) < 0) { S.ach.push(id); floatText('🏅 ' + name, '#f4c95d'); } }
    if (S.maxCombo >= 20) add('combo20', '连击神探');
    if (S.rep >= 10 && S.caseNo >= 3) add('perfect', '零误判');
    if (S.caseNo === 12) add('boss', '千面克星');
  }
  function grantItems() {
    var pool = ['lens', 'freeze', 'exclude', 'double'];
    var n = S.caseNo === 12 ? 2 : 1;
    for (var i = 0; i < n; i++) S.items[pool[YG.randInt(pool.length)]]++;
  }
  function passCase() {
    S.running = false;
    var st = starsFor();
    if (S.stars.indexOf(S.caseNo) < 0) S.stars.push(S.caseNo);
    S.rep0 = Math.min(10, Math.max(6, S.rep + 2));
    if (S.caseNo + 1 > S.unlocked && S.caseNo < 12) S.unlocked = S.caseNo + 1;
    var reward = S.caseNo * 12 + st * 20; S.coins += reward; grantItems(); checkAch();
    writeSave(); renderMap(); hud();
    var isNew = YG.best(BEST_KEY, S.score);
    $('ovTitle').textContent = S.caseNo === 12 ? '🕵️ 千面大盗落网' : '第 ' + S.caseNo + ' 案告破';
    $('ovText').innerHTML = '本案 ' + S.correct + '/' + S.rounds + ' 线索 · ' + '★'.repeat(st) + '☆'.repeat(3 - st) +
      '<br>声望 ' + S.rep + ' · 金币 +' + reward + (isNew ? ' 🎉 新纪录！' : '') +
      (S.caseNo < 12 ? '<br>下一案 · ' + CASE_NAMES[S.caseNo] : '');
    $('ovAgain').textContent = S.caseNo < 12 ? '接下一案' : '再玩一次';
    S.pending = S.caseNo < 12 ? 'next' : 'restart';
    $('overlay').classList.remove('hidden'); YG.good();
  }
  function failCase() {
    S.running = false;
    S.rep0 = 10; S.coins = Math.floor(S.coins * .5);
    writeSave(); hud();
    var isNew = YG.best(BEST_KEY, S.score);
    $('ovTitle').textContent = '线索中断';
    $('ovText').innerHTML = '本案得分 ' + S.score + ' · 侦破 ' + (S.round - 1) + ' 条线索' +
      (isNew ? ' 🎉 新纪录！' : '') + '<br>金币损失一半，可重试本案';
    $('ovAgain').textContent = '重试本案'; S.pending = 'retry';
    $('overlay').classList.remove('hidden'); YG.bad();
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - S.last) / 1000 || 0); S.last = ts;
    if (S.running) update(dt, ts);
    draw(ts);
  }
  // 事件
  cv.addEventListener('pointerdown', function (e) {
    if (!S.running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    var bw = 66, gap = 8, total = S.options.length * bw + (S.options.length - 1) * gap;
    var sx = (W - total) / 2, by = 450;
    if (y < by || y > by + 52) return;
    for (var i = 0; i < S.options.length; i++)
      if (x >= sx + i * (bw + gap) && x <= sx + i * (bw + gap) + bw) { answer(i); return; }
  });
  document.addEventListener('keydown', function (e) {
    if (!S.running || !/^[1-5]$/.test(e.key)) return;
    var i = Number(e.key) - 1; if (i < S.options.length) answer(i);
  });
  $('stage').querySelectorAll('.item-btn').forEach(function (b) {
    b.addEventListener('click', function () { useItem(b.getAttribute('data-item')); });
  });
  $('stage').querySelector('[data-up]').addEventListener('click', upgradeDet);
  $('map').addEventListener('click', function (e) {
    var c = e.target.closest('[data-case]'); if (!c) return;
    var no = Number(c.getAttribute('data-case'));
    if (no > S.unlocked) return;
    S.score = 0; startCase(no);
  });
  $('ovAgain').addEventListener('click', function () {
    if (S.pending === 'next') startCase(Math.min(12, S.caseNo + 1));
    else if (S.pending === 'retry') startCase(S.caseNo);
    else start();
  });
  $('newBtn').addEventListener('click', start);
  fresh(); raf = requestAnimationFrame(loop);
})();
