/* 玉国游戏 · 图形配对：考古迷踪 — 12 处遗址 / 赝品与碎片 / 图鉴收集 / 法老墓洗牌 */
(function () {
  'use strict';
  var ID = 'shape-pair';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var KEY = ID + '_meta';

  var CH = ['城郊遗址', '沙漠古城', '海底遗迹', '法老陵墓'];
  var RELICS = ['陶罐残片', '青铜面具', '玉璧', '金缕靴', '水晶盏', '羽冠', '沉船罗盘', '珊瑚王冠', '深海钟', '星盘', '黄金圣甲虫', '法老金面具'];
  var SYM = ['🏺', '🎭', '💠', '👢', '🔮', '🪶', '🧭', '👑', '🔔', '🌟', '🪲', '🎩'];
  var ACH = [
    { k: 'first', n: '初出茅庐', d: '完成首次挖掘' }, { k: 'combo10', n: '一眼十连', d: '连击达到 10' },
    { k: 'clean', n: '明察秋毫', d: '零失误完成一关' }, { k: 'codex8', n: '博古通今', d: '收录 8 件文物' },
    { k: 'boss', n: '破除诅咒', d: '通过法老墓' }, { k: 'all', n: '皇家修复师', d: '完成全部 12 处遗址' }
  ];
  var UP = [
    { k: 'brush', n: '毛刷', ic: '🖌️', max: 3, cost: function (l) { return 120 + l * 90; } },
    { k: 'glue', n: '修复胶', ic: '🧴', max: 3, cost: function (l) { return 160 + l * 110; } },
    { k: 'lens', n: '放大镜', ic: '🔍', max: 3, cost: function (l) { return 180 + l * 120; } },
    { k: 'bag', n: '行军背包', ic: '🎒', max: 4, cost: function (l) { return 140 + l * 100; } }
  ];

  function loadMeta() {
    var m = { level: 1, stars: {}, rp: 0, up: { brush: 0, glue: 0, lens: 0, bag: 0 }, ach: {}, total: 0, codex: {} };
    try { var r = localStorage.getItem('yuconfin_' + KEY); if (r) { var p = JSON.parse(r); m.level = p.level || 1; m.stars = p.stars || {}; m.rp = p.rp || 0; m.up = p.up || m.up; m.ach = p.ach || {}; m.total = p.total || 0; m.codex = p.codex || {}; } } catch (e) {}
    return m;
  }
  var meta = loadMeta();
  function save() { try { localStorage.setItem('yuconfin_' + KEY, JSON.stringify(meta)); } catch (e) {} }

  var S = null, running = false, toastT = 0, flipT = 0, shuffleT = 0, hintT = 0, raf = 0, last = 0;

  function toast(msg) { var t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 2100); }
  function ach(k) {
    if (meta.ach[k]) return;
    meta.ach[k] = 1; save();
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    if (a) { toast('🏅 成就解锁：' + a.n); YG.good(); }
  }
  function cfg() {
    var lv = S.level;
    return {
      pairs: Math.min(15, 3 + lv),
      time: Math.max(38, 62 - lv * 1.5) + meta.up.bag * 8,
      fakes: lv < 3 ? 0 : lv < 8 ? 1 : 2,
      shards: lv >= 5 ? 1 : 0,
      shuffle: lv === 12 ? 10 : 0,
      cols: (3 + lv) <= 6 ? 4 : (3 + lv) <= 10 ? 5 : 6
    };
  }
  function hud() {
    $('score').textContent = meta.total;
    $('extra').textContent = S ? (S.matched + '/' + S.pairs) : '--';
    $('res').textContent = S ? (Math.ceil(S.time) + 's · 连击x' + (1 + S.combo * .1).toFixed(1) + ' · 🔍' + S.peek) : '--';
    $('best').textContent = YG.best(ID) || '--';
  }
  function renderBench() {
    var map = '';
    for (var i = 1; i <= 12; i++) {
      var cls = meta.stars[i] ? 'on' : (i === meta.level ? 'now' : '');
      map += '<span class="' + cls + '" title="第' + i + '关">' + (meta.stars[i] || i) + '</span>';
    }
    $('lvMap').innerHTML = map;
    $('lvInfo').innerHTML = '<b>' + (meta.level > 12 ? '全部遗址发掘完毕' : '遗址 ' + meta.level + '/12 · ' + CH[Math.min(3, Math.floor((meta.level - 1) / 3))]) + '</b><br>' +
      '图鉴 ' + Object.keys(meta.codex).length + '/12 · 研究点 ' + meta.rp + ' · 成就 ' + Object.keys(meta.ach).length + '/' + ACH.length;
    var ups = '';
    UP.forEach(function (u) {
      var lv = meta.up[u.k], cost = u.cost(lv);
      ups += '<button data-up="' + u.k + '"' + (lv >= u.max || meta.rp < cost ? ' disabled' : '') + '>' + u.ic + ' ' + u.n + ' L' + lv + '<small>' + (lv >= u.max ? '满级' : '🔬' + cost) + '</small></button>';
    });
    $('upList').innerHTML = ups;
    var gal = '';
    for (var j = 1; j <= 12; j++) gal += '<span class="' + (meta.codex[j] ? 'got' : '') + '" title="' + RELICS[j - 1] + '">' + (meta.codex[j] ? SYM[j - 1] : '❔') + '</span>';
    $('gallery').innerHTML = gal;
    var aw = '';
    ACH.forEach(function (a) { aw += '<span class="' + (meta.ach[a.k] ? 'got' : '') + '" title="' + a.d + '">' + (meta.ach[a.k] ? '🏅' : '🔒') + a.n + '</span>'; });
    $('achList').innerHTML = aw;
  }
  function layout() {
    var cf = cfg();
    var deck = [];
    var chosen = [];
    for (var i = 0; i < SYM.length; i++) chosen.push(i);
    for (var s = chosen.length - 1; s > 0; s--) { var k = Math.floor(Math.random() * (s + 1)); var tmp = chosen[s]; chosen[s] = chosen[k]; chosen[k] = tmp; }
    for (var p = 0; p < cf.pairs; p++) { deck.push({ sym: SYM[chosen[p]], kind: 'relic', rid: chosen[p] + 1 }); deck.push({ sym: SYM[chosen[p]], kind: 'relic', rid: chosen[p] + 1 }); }
    for (var f = 0; f < cf.fakes; f++) { deck.push({ sym: '⚠️', kind: 'fake' }); deck.push({ sym: '⚠️', kind: 'fake' }); }
    if (cf.shards) { for (var q = 0; q < 3; q++) deck.push({ sym: '🧩', kind: 'shard', sid: q }); }
    deck.push({ sym: '⏳', kind: 'hour' });
    if (S.level >= 2) deck.push({ sym: '🔮', kind: 'charm' });
    if (meta.up.glue > 0) {
      var removed = 0;
      deck = deck.filter(function (d) { if (d.kind === 'fake' && removed < meta.up.glue) { removed++; return false; } return true; });
    }
    for (var m = deck.length - 1; m > 0; m--) { var j = Math.floor(Math.random() * (m + 1)); var t = deck[m]; deck[m] = deck[j]; deck[j] = t; }
    S.cards = deck.map(function (d) { d.open = false; d.done = false; return d; });
    S.cols = cf.cols;
    S.rows = Math.ceil(S.cards.length / cf.cols);
  }
  function cardRect(i) {
    var gap = 8;
    var cw = Math.min(112, (680 - (S.cols - 1) * gap) / S.cols);
    var ch = Math.min(66, (350 - (S.rows - 1) * gap) / S.rows);
    var totalW = S.cols * cw + (S.cols - 1) * gap, totalH = S.rows * ch + (S.rows - 1) * gap;
    var ox = (W - totalW) / 2, oy = 92 + (360 - totalH) / 2;

    return { x: ox + (i % S.cols) * (cw + gap), y: oy + Math.floor(i / S.cols) * (ch + gap), w: cw, h: ch };
  }
  function startLevel() {
    S = { level: Math.min(12, meta.level), time: 0, pairs: 0, matched: 0, combo: 0, maxCombo: 0, mistakes: 0, score: 0, peek: meta.up.brush > 0 ? 1 : 0, shards: 0, shardNeed: 0, first: -1, lock: false, peekUntil: 0, cards: [], cols: 4, rows: 2 };
    var cf = cfg(); S.time = cf.time; S.pairs = cf.pairs; S.shardNeed = cf.shards ? 1 : 0;
    layout();
    if (cf.shuffle) S.shuffleLeft = cf.shuffle;
    running = true; $('overlay').classList.add('hidden'); $('bench').classList.add('hidden');
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); hud();
  }
  function flip(i) {
    if (!running || S.lock || S.cards[i].open || S.cards[i].done) return;
    var cd = S.cards[i];
    cd.open = true; YG.click();
    if (cd.kind === 'shard') {
      cd.done = true; S.shards++;
      S.score += 120; toast('🧩 碎片 ' + S.shards + '/3'); YG.good(); hud();
      if (S.shards >= 3) { meta.codex[7 + Math.min(5, S.level)] = 1; save(); toast('🗿 完整神器复原！'); S.score += 200; }
      checkDone(); return;
    }
    if (cd.kind === 'hour') { cd.done = true; S.time += 8; toast('⏳ 时间 +8 秒'); YG.good(); hud(); checkDone(); return; }
    if (cd.kind === 'charm') { cd.done = true; S.peek++; toast('🔮 获得一次透视'); YG.good(); hud(); checkDone(); return; }
    if (S.first < 0) { S.first = i; draw(); return; }
    var a = S.first, b = i; S.first = -1; S.lock = true;
    if (S.cards[a].sym === S.cards[b].sym) {
      if (S.cards[a].kind === 'fake') {
        S.score = Math.max(0, S.score - 50); S.time -= 4; S.mistakes++; S.combo = 0; YG.bad(); toast('⚠️ 赝品！-50 分 -4 秒');
      } else {
        S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
        if (S.combo >= 10) ach('combo10');
        S.score += Math.round(100 * (1 + S.combo * .1)); S.matched++;
        YG.good();
      }
      flipT = setTimeout(function () { S.cards[a].done = true; S.cards[b].done = true; S.lock = false; hud(); checkDone(); }, 260);
    } else {
      S.combo = 0; S.mistakes++; S.score = Math.max(0, S.score - 5); YG.bad();
      flipT = setTimeout(function () { S.cards[a].open = false; S.cards[b].open = false; S.lock = false; hud(); }, 620);
    }
    hud(); draw();
  }
  function checkDone() {
    if (!running) return;
    if (S.matched >= S.pairs && S.shards >= S.shardNeed) finish(true);
    else draw();
  }
  function finish(pass) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf); clearTimeout(flipT);
    var stars = 0;
    if (pass) {
      var ratio = S.time / cfg().time;
      stars = ratio >= .4 && S.mistakes <= 3 ? 3 : ratio >= .2 ? 2 : 1;
      var gain = 40 + S.level * 6 + stars * 20 + S.score / 20;
      meta.rp += Math.round(gain);
      meta.total += Math.round(S.score + stars * 100 + S.maxCombo * 15);
      meta.stars[S.level] = Math.max(meta.stars[S.level] || 0, stars);
      meta.codex[S.level] = 1;
      YG.best(ID, meta.total);
      if (S.level === 1) ach('first');
      if (S.mistakes === 0) ach('clean');
      if (S.level === 12) ach('boss');
      if (Object.keys(meta.codex).length >= 8) ach('codex8');
      if (S.level >= 12) ach('all');
      meta.level = Math.min(13, S.level + 1);
      save(); YG.good();
      $('ovTitle').textContent = S.level === 12 ? '🏆 法老金面具出土！' : '✅ ' + (RELICS[S.level - 1] || '文物') + ' 收录';
      $('ovText').textContent = '★'.repeat(stars) + '　得分 ' + Math.round(S.score) + '　失误 ' + S.mistakes + '　+' + Math.round(gain) + ' 研究点';
    } else {
      meta.rp = Math.floor(meta.rp * .5); save(); YG.bad();
      $('ovTitle').textContent = '⌛ 沙暴掩埋了遗址';
      $('ovText').textContent = '已找到 ' + S.matched + '/' + S.pairs + ' 件文物。研究点保留一半，工具与图鉴不变。';
    }
    $('ovAgain').textContent = pass ? (S.level >= 12 ? '再挖一轮' : '前往下一遗址') : '重挖本关';
    $('ovBtn2').textContent = '返回营地'; $('ovBtn2').classList.remove('hidden');
    $('overlay').classList.remove('hidden'); hud(); renderBench();
  }
  function usePeek() {
    if (!running || S.peek <= 0) return;
    S.peek--; YG.good();
    if (meta.up.lens > 0) {
      for (var i = 0; i < S.cards.length; i++) {
        if (S.cards[i].done || S.cards[i].open || S.cards[i].kind === 'fake') continue;
        for (var j = i + 1; j < S.cards.length; j++) {
          if (S.cards[j].done || S.cards[j].open) continue;
          if (S.cards[j].sym === S.cards[i].sym) { S.hintPair = [i, j]; S.hintUntil = performance.now() + 4200; break; }
        }
        if (S.hintPair) break;
      }
      toast('🔍 放大镜锁定一对真品');
    } else { S.peekUntil = performance.now() + 900; toast('🖌️ 全场卡片显现'); }
    hud();
  }
  function doShuffle() {
    var idx = [], vals = [];
    for (var i = 0; i < S.cards.length; i++) if (!S.cards[i].done && !S.cards[i].open) { idx.push(i); vals.push(S.cards[i]); }
    for (var k = vals.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = vals[k]; vals[k] = vals[j]; vals[j] = t; }
    idx.forEach(function (i, n) { S.cards[i] = vals[n]; });
    S.first = -1; toast('🌀 法老的诅咒：牌阵重排！'); YG.bad();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    S.time -= dt;
    if (S.time <= 0) { finish(false); return; }
    if (S.shuffleLeft > 0) { S.shuffleLeft -= dt; if (S.shuffleLeft <= 0) { doShuffle(); S.shuffleLeft = cfg().shuffle; } }
    hud(); draw(); raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0a0f14'; c.fillRect(0, 0, W, H);
    var gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(30,58,80,.5)'); gr.addColorStop(1, 'rgba(6,10,14,0)');
    c.fillStyle = gr; c.fillRect(0, 0, W, H);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#e5d3a0'; c.font = 'bold 19px sans-serif';
    c.fillText('🏛️ ' + (S ? CH[Math.min(3, Math.floor((S.level - 1) / 3))] : '考古营地') + ' · ' + (S && S.shuffleLeft > 0 ? '诅咒洗牌 ' + Math.ceil(S.shuffleLeft) + 's' : ''), W / 2, 34);
    c.fillStyle = '#8fa6b8'; c.font = '13px sans-serif';
    c.fillText('文物 ' + (S ? S.matched + '/' + S.pairs : 0) + '　碎片 ' + (S ? S.shards + '/3' : '0/3') + '　失误 ' + (S ? S.mistakes : 0) + '　剩余 ' + (S ? Math.ceil(S.time) : 0) + 's', W / 2, 62);
    if (!S || !S.cards.length) return;
    var now = performance.now();
    for (var i = 0; i < S.cards.length; i++) {
      var r = cardRect(i), cd = S.cards[i];
      var revealed = cd.open || cd.done || (S.peekUntil > now) || (S.hintPair && S.hintUntil > now && (S.hintPair[0] === i || S.hintPair[1] === i));
      c.fillStyle = cd.done ? 'rgba(163,230,53,.12)' : revealed ? 'rgba(56,189,248,.14)' : '#132332';
      c.fillRect(r.x, r.y, r.w, r.h);
      c.strokeStyle = cd.done ? '#a3e635' : revealed ? '#38bdf8' : 'rgba(148,163,184,.45)';
      c.lineWidth = 2; c.strokeRect(r.x, r.y, r.w, r.h);
      c.fillStyle = revealed ? (cd.kind === 'fake' ? '#f87171' : '#f8fafc') : '#4d6b80';
      c.font = revealed ? '30px sans-serif' : 'bold 24px sans-serif';
      c.fillText(revealed ? cd.sym : '?', r.x + r.w / 2, r.y + r.h / 2);
    }
    c.fillStyle = '#e5d3a0'; c.font = '12px sans-serif';
    c.fillText('点击翻牌 · 数字键 1 透视（剩 ' + (S ? S.peek : 0) + ' 次）· ⚠️是赝品 · 🧩三块拼一件神器 · ⏳ +8s · 🔮 +透视', W / 2, H - 14);
  }
  function ptr(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) }; }
  cv.addEventListener('pointerdown', function (e) {
    YG.click(); if (!running) return;
    var p = ptr(e);
    for (var i = 0; i < S.cards.length; i++) { var r = cardRect(i); if (p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h) { flip(i); return; } }
  });
  window.addEventListener('keydown', function (e) { if (e.key === '1') { usePeek(); e.preventDefault(); } });
  $('startBtn').addEventListener('click', function () { YG.click(); startLevel(); });
  $('peekBtn').addEventListener('click', function () { YG.click(); usePeek(); });
  $('newBtn').addEventListener('click', function () { YG.click(); $('overlay').classList.add('hidden'); $('bench').classList.remove('hidden'); renderBench(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); startLevel(); });
  $('ovBtn2').addEventListener('click', function () { YG.click(); $('overlay').classList.add('hidden'); $('bench').classList.remove('hidden'); renderBench(); });
  $('upList').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-up]'); if (!b) return;
    var k = b.getAttribute('data-up'), u = UP.filter(function (x) { return x.k === k; })[0], lv = meta.up[k];
    if (lv >= u.max || meta.rp < u.cost(lv)) return;
    meta.rp -= u.cost(lv); meta.up[k]++; save(); YG.good(); toast('⬆️ ' + u.n + ' 升到 L' + meta.up[k]); hud(); renderBench();
  });
  renderBench(); hud();
})();
