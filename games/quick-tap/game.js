/* 玉国游戏 · 极速拍打：千锤百炼 — 12 张锻造订单 / 节奏落锤 / 热度管理 / 神匠试炼 */
(function () {
  'use strict';
  var ID = 'quick-tap';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var KEY = ID + '_meta';

  var CHAPTER = ['见习铁匠', '王府匠师', '皇城锻造', '神匠试炼'];
  var RELIC = ['铁匕首', '青铜短剑', '猎人长弓', '王府佩刀', '龙鳞轻甲', '寒铁战枪', '凤凰羽剑', '玄铁重锤', '星纹法杖', '雷霆战斧', '天命之刃', '混沌神兵'];
  var ACH = [
    { k: 'first', n: '第一把铁', d: '完成首张订单' }, { k: 'perfect10', n: '十全十美', d: '单关连续 10 次完美' },
    { k: 'cool', n: '控火大师', d: '全程不过热完成一关' }, { k: 'boss', n: '破盾者', d: '击败一位守炉首领' },
    { k: 'legend', n: '传世神兵', d: '订单品质达到 95' }, { k: 'all', n: '千锤百炼', d: '完成全部 12 张订单' }
  ];
  var UP = [
    { k: 'hammer', n: '精钢锤', ic: '🔨', max: 5, cost: function (l) { return 120 + l * 80; } },
    { k: 'bellows', n: '风箱', ic: '🌀', max: 5, cost: function (l) { return 140 + l * 90; } },
    { k: 'mold', n: '古法模具', ic: '🧰', max: 4, cost: function (l) { return 160 + l * 100; } },
    { k: 'shop', n: '扩建工坊', ic: '🏭', max: 4, cost: function (l) { return 180 + l * 110; } }
  ];

  function loadMeta() {
    var m = { level: 1, stars: {}, coins: 0, up: { hammer: 0, bellows: 0, mold: 0, shop: 0 }, ach: {}, total: 0, relics: {} };
    try {
      var r = localStorage.getItem('yuconfin_' + KEY);
      if (r) { var p = JSON.parse(r); m.level = p.level || 1; m.stars = p.stars || {}; m.coins = p.coins || 0; m.up = p.up || m.up; m.ach = p.ach || {}; m.total = p.total || 0; m.relics = p.relics || {}; }
    } catch (e) {}
    return m;
  }
  var meta = loadMeta();
  function save() { try { localStorage.setItem('yuconfin_' + KEY, JSON.stringify(meta)); } catch (e) {} }

  var S = null, running = false, raf = 0, last = 0, marker = 0, dir = 1, heat = 0, stun = 0;
  var heavy = false, fx = [], shake = 0, toastT = 0, flash = 0;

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
      need: 6 + lv, dur: 34 + lv + meta.up.shop * 3, speed: 320 + lv * 24,
      sweet: 34 + meta.up.hammer * 4, cool: 12 + meta.up.bellows * 4,
      gate: Math.max(55, 62 + lv * 1.5) - meta.up.mold * 3,
      boss: lv % 4 === 0
    };
  }
  function hud() {
    $('score').textContent = meta.total;
    $('extra').textContent = '第' + (meta.level > 12 ? 12 : meta.level) + '关 · ' + (meta.level > 12 ? '已通关' : CHAPTER[Math.floor((meta.level - 1) / 4)]);
    $('res').textContent = '💰' + meta.coins + '　🌡️' + Math.round(heat) + '%';
    $('best').textContent = YG.best(ID) || '--';
  }
  function renderBench() {
    var map = '';
    for (var i = 1; i <= 12; i++) {
      var cls = meta.stars[i] ? ' on' : (i === meta.level ? ' now' : '');
      map += '<span class="' + cls.trim() + '" title="第' + i + '关">' + (meta.stars[i] || i) + '</span>';
    }
    $('lvMap').innerHTML = map;
    $('lvInfo').innerHTML = '<b>' + (meta.level > 12 ? '全部订单完成 · 神匠' : '订单 ' + meta.level + '/12 · ' + RELIC[meta.level - 1]) + '</b><br>' +
      '已解锁图纸 ' + Object.keys(meta.relics).length + '/12　成就 ' + Object.keys(meta.ach).length + '/' + ACH.length + '　星数 ' +
      Object.keys(meta.stars).reduce(function (a, k) { return a + meta.stars[k]; }, 0) + '/36';
    var ups = '';
    UP.forEach(function (u) {
      var lv = meta.up[u.k], cost = u.cost(lv);
      ups += '<button data-up="' + u.k + '"' + (lv >= u.max || meta.coins < cost ? ' disabled' : '') + '>' +
        u.ic + ' ' + u.n + ' L' + lv + '<small>' + (lv >= u.max ? '已满级' : '💰' + cost) + '</small></button>';
    });
    $('upList').innerHTML = ups;
    var gal = '';
    for (var j = 1; j <= 12; j++) gal += '<span class="' + (meta.relics[j] ? 'got' : '') + '" title="' + RELIC[j - 1] + '">' + (meta.relics[j] ? '⚒️' : '❔') + '</span>';
    $('gallery').innerHTML = gal;
    var aw = '';
    ACH.forEach(function (a) { aw += '<span class="' + (meta.ach[a.k] ? 'got' : '') + '" title="' + a.d + '">' + (meta.ach[a.k] ? '🏅' : '🔒') + a.n + '</span>'; });
    $('achList').innerHTML = aw;
  }
  function startLevel() {
    S = { level: Math.min(12, meta.level), need: 0, hits: 0, qSum: 0, combo: 0, perfect: 0, overheat: 0, seg: 0, segHit: 0, time: 0 };
    var cf = cfg();
    S.need = cf.need; S.time = cf.dur; S.seg = cf.boss ? 3 : 0;
    marker = 40; dir = 1; heat = 0; stun = 0; heavy = false; fx = []; shake = 0; flash = 0;
    running = true; $('overlay').classList.add('hidden'); $('bench').classList.add('hidden');
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); hud(); draw();
  }
  function strike() {
    if (!running || stun > 0) return;
    var cf = cfg(), sweet = cf.sweet * (heavy ? .7 : 1);
    var dist = Math.abs(marker - 400);
    var q = dist <= sweet * .3 ? 100 : dist <= sweet * .65 ? 75 : dist <= sweet ? 45 : 0;
    q += meta.up.mold * 2;
    S.hits++; S.qSum += q;
    if (q >= 75) { S.combo++; if (q >= 100) S.perfect++; YG.tone(heavy ? 190 : 300 + S.combo * 14, .09, 'square', .05); }
    else { S.combo = 0; if (q === 0) YG.bad(); else YG.click(); }
    if (S.combo >= 10) ach('perfect10');
    heat += heavy ? 18 : 8;
    if (heat >= 100) { heat = 50; stun = 2.5; S.overheat++; S.combo = 0; shake = 1; YG.bad(); toast('🔥 过热！停锤降温'); }
    if (S.seg > 0 && q >= 75) {
      S.segHit++;
      if (S.segHit >= Math.ceil(S.need / 3)) { S.seg--; S.segHit = 0; YG.good(); toast('🛡️ 护盾破碎，剩余 ' + S.seg + ' 段'); shake = .6; }
    }
    fx.push({ x: 400 + (Math.random() - .5) * 90, y: 235, t: 1, q: q, label: q === 100 ? 'PERFECT' : q >= 75 ? 'GREAT' : q > 0 ? 'GOOD' : 'MISS' });
    flash = .5;
    if (S.hits >= S.need) finish(); else { hud(); draw(); }
  }
  function draw() {
    if (!S) return;
    c.save();
    if (shake > 0) c.translate((Math.random() - .5) * 12 * shake, (Math.random() - .5) * 12 * shake);
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1008'); g.addColorStop(1, '#090604');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#e8c98a'; c.font = 'bold 21px sans-serif';
    c.fillText((S && S.seg > 0 ? '🛡️ 守炉首领 · ' + S.seg + ' 段护盾　' : '') + (S ? RELIC[S.level - 1] : '云铁工坊'), W / 2, 38);
    c.fillStyle = '#a08a63'; c.font = '14px sans-serif';
    c.fillText('目标 ' + (S ? S.need : 0) + ' 锤　已打 ' + (S ? S.hits : 0) + '　品质 ' + (S && S.hits ? Math.round(S.qSum / S.hits) : 0) + '　剩余 ' + (S ? Math.ceil(S.time) : 0) + 's', W / 2, 62);
    var bx = 60, by = 128, bw = W - 120, bh = 26;
    c.fillStyle = '#2b1d12'; c.fillRect(bx, by, bw, bh);
    var sweet = S ? cfg().sweet * (heavy ? .7 : 1) : 34;
    c.fillStyle = 'rgba(163,230,53,.18)'; c.fillRect(400 - sweet, by, sweet * 2, bh);
    c.fillStyle = '#a3e635'; c.fillRect(400 - sweet * .3, by, sweet * .6, bh);
    c.fillStyle = '#fef08a'; c.fillRect(marker - 3, by - 8, 6, bh + 16);
    c.strokeStyle = '#d9b778'; c.lineWidth = 1; c.strokeRect(bx, by, bw, bh);
    var iron = Math.max(0, 1 - heat / 100);
    c.fillStyle = 'rgb(255,' + Math.round(80 + iron * 130) + ',' + Math.round(30 + iron * 50) + ')';
    c.shadowColor = '#ff7b2e'; c.shadowBlur = 20 + heat * .25;
    c.fillRect(220, 205, 360, 26); c.shadowBlur = 0;
    c.fillStyle = '#3b2617'; c.fillRect(285, 231, 230, 14); c.fillRect(365, 245, 70, 92);
    c.save(); c.translate(252, 158 + (flash > 0 ? 16 : 0)); c.rotate(-.5); c.fillStyle = '#b8bec6'; c.fillRect(0, 0, 18, 82); c.fillStyle = '#6b3f1d'; c.fillRect(-4, 78, 26, 58); c.restore();
    c.fillStyle = stun > 0 ? '#ef4444' : '#fb923c'; c.font = 'bold 15px sans-serif';
    c.fillText(stun > 0 ? '🔥 过热冷却 ' + stun.toFixed(1) + 's' : '炉温 ' + Math.round(heat) + '%', W / 2, 366);
    fx.forEach(function (f) { c.globalAlpha = f.t; c.fillStyle = f.q === 100 ? '#fef08a' : f.q >= 75 ? '#a3e635' : f.q > 0 ? '#cbd5e1' : '#ef4444'; c.font = 'bold ' + (15 + f.q / 14) + 'px sans-serif'; c.fillText(f.label + (f.q ? ' +' + f.q : ''), f.x, f.y); c.globalAlpha = 1; });
    c.fillStyle = '#d9b778'; c.font = '13px sans-serif';
    c.fillText('空格/点击落锤 · 1 轻锤 / 2 重锤 · 连击 x' + (1 + S.combo * .02).toFixed(2) + ' · 点上方光条切换锤法', W / 2, H - 24);
    c.restore();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    var cf = cfg();
    S.time -= dt; if (S.time <= 0) { finish(); return; }
    if (stun > 0) stun = Math.max(0, stun - dt);
    else { marker += dir * cf.speed * dt; if (marker > 760) { marker = 760; dir = -1; } if (marker < 40) { marker = 40; dir = 1; } }
    heat = Math.max(0, heat - cf.cool * dt);
    shake = Math.max(0, shake - dt * 2); flash = Math.max(0, flash - dt * 2);
    fx.forEach(function (f) { f.t -= dt * 1.4; f.y -= 42 * dt; });
    fx = fx.filter(function (f) { return f.t > 0; });
    draw(); raf = requestAnimationFrame(tick);
  }
  function finish() {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var cf = cfg(), avg = S.qSum / Math.max(1, S.hits);
    var pass = avg >= cf.gate && S.seg === 0;
    var stars = avg >= 90 && S.overheat === 0 ? 3 : avg >= 75 ? 2 : 1;
    if (!pass) stars = 0;
    if (pass) {
      var gain = Math.round((60 + S.level * 8) * (avg / 100) * (1 + stars * .25));
      meta.coins += gain;
      var pts = Math.round(avg * 10 + S.perfect * 15 + stars * 120);
      meta.total += pts;
      meta.stars[S.level] = Math.max(meta.stars[S.level] || 0, stars);
      meta.relics[S.level] = 1;
      YG.best(ID, meta.total);
      if (avg >= 95) ach('legend');
      if (S.overheat === 0) ach('cool');
      if (cf.boss) ach('boss');
      if (S.level === 1) ach('first');
      if (S.level === 12) ach('all');
      meta.level = Math.min(13, S.level + 1);
      save(); YG.good();
      $('ovTitle').textContent = S.level === 12 ? '🏆 混沌神兵出炉！' : '✅ ' + RELIC[S.level - 1] + ' 交付';
      $('ovText').textContent = '品质 ' + Math.round(avg) + '　' + '★'.repeat(stars) + '　+' + gain + ' 金　+' + pts + ' 分';
    } else {
      meta.coins = Math.floor(meta.coins * .5); save(); YG.bad();
      $('ovTitle').textContent = S.seg > 0 ? '🛡️ 护盾未破' : (S.hits < S.need ? '⏰ 订单超时' : '📉 品质不达标');
      $('ovText').textContent = '品质 ' + Math.round(avg) + ' / 门槛 ' + Math.round(cf.gate) + '。金币保留一半，装备不变。';
    }
    $('ovAgain').textContent = pass ? (S.level >= 12 ? '再战一轮' : '接下一单') : '重打本关';
    $('ovBtn2').textContent = '返回工坊'; $('ovBtn2').classList.remove('hidden');
    $('overlay').classList.remove('hidden'); hud(); renderBench();
  }
  function ptr(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) }; }
  cv.addEventListener('pointerdown', function (e) {
    YG.click(); if (!running) return;
    var p = ptr(e);
    if (p.y > 125 && p.y < 158) { heavy = !heavy; hud(); } else strike();
  });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === ' ') { strike(); e.preventDefault(); }
    if (e.key === '1') { heavy = false; hud(); }
    if (e.key === '2') { heavy = true; hud(); }
  });
  $('startBtn').addEventListener('click', function () { YG.click(); startLevel(); });
  $('newBtn').addEventListener('click', function () { YG.click(); $('overlay').classList.add('hidden'); $('bench').classList.remove('hidden'); renderBench(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); startLevel(); });
  $('ovBtn2').addEventListener('click', function () { YG.click(); $('overlay').classList.add('hidden'); $('bench').classList.remove('hidden'); renderBench(); });
  $('upList').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-up]'); if (!b) return;
    var k = b.getAttribute('data-up'), u = UP.filter(function (x) { return x.k === k; })[0], lv = meta.up[k];
    if (lv >= u.max || meta.coins < u.cost(lv)) return;
    meta.coins -= u.cost(lv); meta.up[k]++; save(); YG.good(); toast('⬆️ ' + u.n + ' 升到 L' + meta.up[k]); hud(); renderBench();
  });
  renderBench(); hud(); draw();
})();
