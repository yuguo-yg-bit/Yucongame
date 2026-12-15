/* 玉国游戏 · 接球达人：马戏团杂耍夜
 * 12 场演出 / 连击倍率 / 金币成长 / 4 种道具 / BOSS / 成就 / 排行榜上报 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var SAVE_KEY = 'ballcatch_save_v1';

  var LVNAME = ['后台试演', '小试身手', '初登台', '小剧场', '彩排夜', '爆笑专场',
    '城市剧院', '巡回演出', '万人空巷', '星光之夜', '巅峰对决', '杂耍之王'];
  var TYPE = {
    color: { ic: '⚽', pt: 10, good: true },
    gold:  { ic: '🏆', pt: 30, good: true },
    fire:  { ic: '🔥', pt: 15, good: true },
    star:  { ic: '🌟', pt: 12, good: true, heal: 1 },
    bad:   { ic: '💣', pt: 0,  good: false },
    knife: { ic: '🔪', pt: 0,  good: false }
  };
  var ITEM_COST = { slow: 40, shield: 35, double: 55, magnet: 50 };
  var UP = {
    paddle: { name: '杂耍盘加宽', base: 50, inc: 40, max: 5, desc: '每级 +8% 宽度' },
    life:   { name: '生命上限',   base: 80, inc: 60, max: 4, desc: '每级 +1 生命' },
    magnet: { name: '磁力吸附',   base: 70, inc: 55, max: 4, desc: '自动吸入附近好球' },
    combo:  { name: '连击护符',   base: 60, inc: 50, max: 4, desc: '开局自带连击' }
  };
  var ACH = [
    { id: 'combo15', n: '手速惊人', d: '单关连击达到 15' },
    { id: 'combo25', n: '杂耍宗师', d: '单关连击达到 25' },
    { id: 'perfect', n: '零失误', d: '满生命通关任意一关' },
    { id: 'catch50', n: '接球机器', d: '单关接住 50 个好球' },
    { id: 'boss', n: '杂耍之王', d: '击败终章 BOSS' },
    { id: 'allstar', n: '完美巡演', d: '12 关全部 3 星' }
  ];

  function loadSave() {
    try {
      var s = JSON.parse(localStorage.getItem(SAVE_KEY));
      if (s && s.up) return s;
    } catch (e) {}
    return { unlocked: 1, stars: {}, coins: 0, up: { paddle: 0, life: 0, magnet: 0, combo: 0 }, ach: {} };
  }
  var P = loadSave();
  function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(P)); } catch (e) {} }

  var S = {}, items = [], particle = [], paddle = { x: 400 }, raf = 0, last = 0;
  var left = false, right = false, targetX = null, bannerT = 0, bannerTxt = '';

  function cfg(lv) {
    var tier = lv <= 3 ? 0 : lv <= 6 ? 1 : lv <= 9 ? 2 : lv <= 11 ? 3 : 4;
    return {
      tier: tier,
      duration: [26, 28, 30, 32, 34][tier],
      speed: [165, 210, 260, 315, 375][tier],
      interval: [1000, 850, 700, 580, 450][tier],
      types: tier === 0 ? ['color', 'color', 'color', 'bad'] :
             tier === 1 ? ['color', 'color', 'gold', 'fire', 'bad'] :
             ['color', 'gold', 'fire', 'star', 'bad', 'knife'],
      target: Math.floor(130 + lv * 42 + (lv === 12 ? 420 : 0))
    };
  }
  function paddleW() { return Math.round(112 * (1 + P.up.paddle * 0.08)); }
  function hpMax() { return 3 + P.up.life; }
  function mult() { return Math.min(3, 1 + Math.floor(S.combo / 6) * 0.5); }
  function magnetR() { return P.up.magnet * 26 + (S.items.magnet ? 150 : 0); }

  function fresh() {
    S = {
      level: 1, score: 0, target: 0, lives: 3, combo: 0, maxCombo: 0,
      caught: 0, missed: 0, timeLeft: 0, running: false, pending: 'hall',
      items: { slow: 0, shield: 0, double: 0, magnet: 0 },
      shieldOn: false, doubleOn: false, slowOn: false, spawnAcc: 0
    };
    items = []; particle = []; targetX = null;
  }

  function hud() {
    $('score').textContent = S.score;
    $('extra').textContent = '❤'.repeat(Math.max(0, S.lives));
    $('best').textContent = YG.best('ballcatch_best') || 0;
    $('coins').textContent = P.coins;
    var tagTxt = '第 ' + S.level + ' 关 · ' + LVNAME[S.level - 1];
    if ($('lvTag')) $('lvTag').textContent = tagTxt;
    if ($('lvTagLive')) { $('lvTagLive').textContent = tagTxt; $('lvTagLive').classList.toggle('boss', S.level === 12); }
    $('targetText').textContent = Math.min(S.score, S.target) + ' / ' + S.target;
    $('targetBar').style.width = Math.min(100, S.score / S.target * 100) + '%';
    $('timeText').textContent = Math.max(0, Math.ceil(S.timeLeft)) + 's';
    $('comboText').textContent = S.combo + ' ×' + mult().toFixed(1);
    $('itSlow').textContent = '×' + S.items.slow;
    $('itShield').textContent = '×' + S.items.shield;
    $('itDouble').textContent = '×' + S.items.double;
    $('itMagnet').textContent = '×' + S.items.magnet;
  }

  function renderHall() {
    $('map').innerHTML = Array.apply(null, { length: 12 }).map(function (_, i) {
      var n = i + 1, st = P.stars[n] || 0;
      var cls = 'map-cell' + (st ? ' done' : '') + (n === 12 ? ' boss' : '') + (n > P.unlocked ? ' locked' : '');
      var stars = '★'.repeat(st) + '☆'.repeat(3 - st);
      return '<button class="' + cls + '" ' + (n > P.unlocked ? 'disabled' : '') + ' data-lv="' + n + '">' +
        '<b>' + (n === 12 ? '👑' : n) + '</b><span>' + (n > P.unlocked ? '🔒' : stars) + '</span></button>';
    }).join('');
    Array.prototype.forEach.call($('map').querySelectorAll('.map-cell:not([disabled])'), function (b) {
      b.addEventListener('click', function () { YG.click(); enterLevel(parseInt(b.dataset.lv, 10)); });
    });
    $('shop').innerHTML = Object.keys(UP).map(function (k) {
      var u = UP[k], lv = P.up[k], cost = u.base + lv * u.inc, maxed = lv >= u.max;
      return '<div class="shop-row"><div class="shop-info"><b>' + u.name + ' Lv.' + lv + '</b><small>' + u.desc + '</small></div>' +
        '<button class="shop-buy" data-up="' + k + '" ' + (maxed || P.coins < cost ? 'disabled' : '') + '>' +
        (maxed ? '已满级' : '¥' + cost) + '</button></div>';
    }).join('');
    Array.prototype.forEach.call($('shop').querySelectorAll('.shop-buy:not([disabled])'), function (b) {
      b.addEventListener('click', function () {
        var k = b.dataset.up, u = UP[k], cost = u.base + P.up[k] * u.inc;
        if (P.coins < cost || P.up[k] >= u.max) return;
        P.coins -= cost; P.up[k]++; persist(); YG.good(); renderHall(); hud();
      });
    });
    $('achList').innerHTML = ACH.map(function (a) {
      var got = !!P.ach[a.id];
      return '<div class="ach ' + (got ? 'got' : '') + '">' + (got ? '🏅' : '🔒') + ' <b>' + a.n + '</b><small>' + a.d + '</small></div>';
    }).join('');
  }

  function buyItem(k) {
    if (!S.running || P.coins < ITEM_COST[k]) return;
    P.coins -= ITEM_COST[k]; S.items[k]++; persist(); YG.good();
    if (k === 'shield') S.shieldOn = true;
    if (k === 'double') S.doubleOn = true;
    if (k === 'slow') S.slowOn = true;
    hud(); renderHall(); floatText('购得道具', '#facc15');
  }

  function banner(txt) { bannerTxt = txt; bannerT = 1.2; }
  function floatText(txt, color) {
    var d = document.createElement('div');
    d.className = 'float'; d.textContent = txt; d.style.color = color || '#a3e635';
    d.style.left = '50%'; d.style.top = '62%';
    $('fx').appendChild(d);
    setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 780);
  }
  function unlockAch(id) {
    if (P.ach[id]) return;
    P.ach[id] = true; persist();
    var a = ACH.filter(function (x) { return x.id === id; })[0];
    if (a) banner('🏅 成就达成：' + a.n);
    YG.note(7);
  }

  function enterLevel(lv) {
    var c = cfg(lv);
    S.level = lv; S.score = 0; S.target = c.target; S.lives = hpMax();
    S.combo = P.up.combo; S.maxCombo = S.combo; S.caught = 0; S.missed = 0;
    S.timeLeft = c.duration; S.pending = 'playing'; S.running = true;
    S.shieldOn = false; S.doubleOn = false; S.slowOn = false; S.spawnAcc = 0;
    items = []; particle = []; targetX = null; paddle.x = 400;
    $('overlay').classList.add('hidden'); $('hall').classList.remove('show');
    $('deck').classList.add('show');
    banner(lv === 12 ? '👑 终章 · 杂耍之王' : '第 ' + lv + ' 关 · ' + LVNAME[lv - 1]);
    hud(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }

  function spawn(c) {
    var pool = c.types, t = pool[Math.floor(Math.random() * pool.length)];
    var r = 15 + Math.floor(Math.random() * 6);
    items.push({
      x: 40 + Math.random() * (W - 80), y: -24, r: r, type: t,
      vy: c.speed * (0.85 + Math.random() * 0.35) * (S.slowOn ? 0.55 : 1),
      vx: (Math.random() - 0.5) * 50, spin: Math.random() * 6
    });
    if (c.tier >= 3 && Math.random() < 0.18) {
      items.push({ x: 40 + Math.random() * (W - 80), y: -60, r: r, type: 'color',
        vy: c.speed * 0.95 * (S.slowOn ? 0.55 : 1), vx: (Math.random() - 0.5) * 40, spin: 0 });
    }
  }

  function tick(now) {
    if (!S.running) return;
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    var c = cfg(S.level);
    S.timeLeft -= dt;

    if (targetX != null) paddle.x += (targetX - paddle.x) * Math.min(1, dt * 12);
    else { if (left) paddle.x -= 460 * dt; if (right) paddle.x += 460 * dt; }
    var pw = paddleW();
    paddle.x = Math.max(pw / 2, Math.min(W - pw / 2, paddle.x));

    S.spawnAcc += dt;
    var interval = c.interval / 1000 * (S.slowOn ? 1.15 : 1);
    if (S.spawnAcc >= interval) { S.spawnAcc = 0; spawn(c); }

    for (var i = items.length - 1; i >= 0; i--) {
      var it = items[i];
      it.y += it.vy * dt; it.x += it.vx * dt; it.spin += dt;
      if (it.x < it.r) { it.x = it.r; it.vx *= -1; }
      if (it.x > W - it.r) { it.x = W - it.r; it.vx *= -1; }
      var mr = magnetR();
      if (mr && TYPE[it.type].good && it.y > H - 220 && Math.abs(it.x - paddle.x) < mr) {
        it.x += (paddle.x - it.x) * Math.min(1, dt * 4);
      }
      var py = H - 44;
      if (it.y + it.r >= py && it.y - it.r <= py + 20 && Math.abs(it.x - paddle.x) < pw / 2 + it.r) {
        catchItem(it, i); continue;
      }
      if (it.y > H + 30) {
        if (TYPE[it.type].good) { S.combo = 0; if (it.type === 'gold') S.lives--; }
        items.splice(i, 1); hud();
        if (S.lives <= 0) { finish(false); return; }
      }
    }
    for (var p = particle.length - 1; p >= 0; p--) {
      var q = particle[p]; q.x += q.vx * dt; q.y += q.vy * dt; q.life -= dt;
      if (q.life <= 0) particle.splice(p, 1);
    }
    if (bannerT > 0) bannerT -= dt;
    if (S.score >= S.target) { finish(true); return; }
    if (S.timeLeft <= 0) { finish(S.score >= S.target); return; }
    draw(); hud(); raf = requestAnimationFrame(tick);
  }

  function catchItem(it, idx) {
    var def = TYPE[it.type];
    items.splice(idx, 1);
    if (def.good) {
      S.caught++; S.combo++; if (S.combo > S.maxCombo) S.maxCombo = S.combo;
      var gain = def.pt * mult() * (S.doubleOn ? 2 : 1);
      S.score += Math.round(gain);
      if (it.type === 'fire') S.combo += 1;
      if (it.type === 'star') S.lives = Math.min(hpMax(), S.lives + (def.heal || 1));
      YG.note(it.type === 'gold' ? 6 : (S.combo % 8));
      burst(it.x, it.y, it.type === 'gold' ? '#facc15' : '#a3e635');
      if (it.type === 'gold') floatText('+' + Math.round(gain) + ' 金球!', '#facc15');
    } else {
      if (S.shieldOn) { S.shieldOn = false; floatText('护盾挡下!', '#60a5fa'); YG.tone(300, .1, 'square', .05); }
      else { S.lives--; S.combo = 0; S.score = Math.max(0, S.score - 15); YG.bad();
        floatText('生命 -1', '#ef4444'); burst(it.x, it.y, '#ef4444'); }
    }
    if (S.maxCombo >= 15) unlockAch('combo15');
    if (S.maxCombo >= 25) unlockAch('combo25');
    if (S.caught >= 50) unlockAch('catch50');
    hud();
  }

  function burst(x, y, color) {
    for (var i = 0; i < 8; i++) {
      var a = Math.random() * 6.28, sp = 60 + Math.random() * 120;
      particle.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.4 + Math.random() * 0.3, color: color });
    }
  }

  function finish(win) {
    if (!S.running) return;
    S.running = false; cancelAnimationFrame(raf);
    var stars = 0;
    if (win) {
      stars = 1;
      if (S.lives >= hpMax()) stars++;
      if (S.maxCombo >= 12 || S.timeLeft > cfg(S.level).duration * 0.35) stars++;
    }
    var coinGain = win ? Math.floor((20 + S.level * 6) + stars * 10 + (S.level === 12 ? 80 : 0)) : Math.floor(S.caught / 4);
    P.coins += coinGain;
    if (win) {
      P.stars[S.level] = Math.max(P.stars[S.level] || 0, stars);
      if (S.level >= P.unlocked && S.level < 12) P.unlocked = S.level + 1;
      if (S.lives >= hpMax()) unlockAch('perfect');
      if (S.level === 12) unlockAch('boss');
      var all = true; for (var i = 1; i <= 12; i++) if ((P.stars[i] || 0) < 3) all = false;
      if (all) unlockAch('allstar');
    }
    persist();
    var isNew = S.score > YG.best('ballcatch_best');
    YG.best('ballcatch_best', S.score);
    $('ovTitle').textContent = win ? (stars === 3 ? '🌟 完美演出！' : '🎉 演出成功！') : '😵 演出失败';
    $('ovText').innerHTML = '第 ' + S.level + ' 关 · ' + LVNAME[S.level - 1] + '<br>' +
      '得分 <b>' + S.score + '</b> · 接住 <b>' + S.caught + '</b> 球 · 最高连击 <b>' + S.maxCombo + '</b><br>' +
      (win ? ('评分 ' + '★'.repeat(stars) + '☆'.repeat(3 - stars)) : '目标 ' + S.target + '，再接再厉！') +
      '<br>获得金币 <b>+' + coinGain + '</b>' + (isNew ? ' · 🏆 新纪录！' : '');
    $('ovAgain').textContent = win ? (S.level < 12 ? '下一关' : '再演一次') : '重试本关';
    $('ovSub').classList.remove('hidden');
    $('overlay').classList.remove('hidden');
    S.pending = win ? 'next' : 'retry';
    hud(); renderHall();
    if (win) YG.good(); else YG.bad();
  }

  function draw() {
    var g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#1a1035'); g.addColorStop(1, '#0a1710');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.globalAlpha = 0.12; c.fillStyle = '#a3e635';
    for (var s = 0; s < 6; s++) c.fillRect(0, 90 + s * 62, W, 1);
    c.globalAlpha = 1;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      c.save(); c.translate(it.x, it.y); c.rotate(Math.sin(it.spin) * 0.25);
      if (it.type === 'gold' || it.type === 'star') { c.shadowColor = '#facc15'; c.shadowBlur = 16; }
      c.font = (it.r * 2.1) + 'px serif'; c.fillText(TYPE[it.type].ic, 0, 0);
      c.restore();
    }
    for (var p = 0; p < particle.length; p++) {
      var q = particle[p]; c.globalAlpha = Math.max(0, q.life / 0.7);
      c.fillStyle = q.color; c.beginPath(); c.arc(q.x, q.y, 3, 0, 6.28); c.fill();
    }
    c.globalAlpha = 1;
    var pw = paddleW(), py = H - 40;
    c.fillStyle = '#a3e635'; c.shadowColor = '#a3e635'; c.shadowBlur = 14;
    c.beginPath(); c.roundRect(paddle.x - pw / 2, py, pw, 16, 8); c.fill(); c.shadowBlur = 0;
    c.fillStyle = '#eaffd0'; c.font = '13px sans-serif'; c.fillText('🎪', paddle.x, py + 8);
    if (bannerT > 0) {
      c.globalAlpha = Math.min(1, bannerT);
      c.fillStyle = 'rgba(3,14,9,.7)'; c.fillRect(0, H / 2 - 28, W, 56);
      c.fillStyle = '#eaffd0'; c.font = 'bold 24px sans-serif'; c.fillText(bannerTxt, W / 2, H / 2);
      c.globalAlpha = 1;
    }
  }

  function bind() {
    window.addEventListener('keydown', function (e) {
      var k = e.key.toLowerCase();
      if (k === 'arrowleft' || k === 'a') { left = true; targetX = null; e.preventDefault(); }
      else if (k === 'arrowright' || k === 'd') { right = true; targetX = null; e.preventDefault(); }
    });
    window.addEventListener('keyup', function (e) {
      var k = e.key.toLowerCase();
      if (k === 'arrowleft' || k === 'a') left = false;
      else if (k === 'arrowright' || k === 'd') right = false;
    });
    function px(e) { var r = cv.getBoundingClientRect(); return (e.clientX - r.left) * (W / r.width); }
    cv.addEventListener('pointerdown', function (e) { if (S.running) targetX = px(e); e.preventDefault(); });
    cv.addEventListener('pointermove', function (e) { if (S.running && e.buttons) targetX = px(e); });
    $('newBtn').addEventListener('click', function () { YG.click(); showHall(); });
    $('ovAgain').addEventListener('click', function () {
      YG.click();
      if (S.pending === 'next' && S.level < 12) enterLevel(S.level + 1);
      else enterLevel(S.level);
    });
    $('ovSub').addEventListener('click', function () { YG.click(); showHall(); });
    ['slow', 'shield', 'double', 'magnet'].forEach(function (k) {
      var b = $('buy_' + k); if (b) b.addEventListener('click', function () { buyItem(k); });
    });
    $('resetSave').addEventListener('click', function () {
      if (!window.confirm('确定清空所有关卡、金币与成就进度吗？')) return;
      localStorage.removeItem(SAVE_KEY); P = loadSave(); renderHall(); hud(); YG.bad();
    });
  }

  function showHall() {
    S.pending = 'hall'; S.running = false; cancelAnimationFrame(raf);
    $('overlay').classList.add('hidden'); $('hall').classList.add('show');
    $('deck').classList.remove('show'); renderHall(); hud(); drawIdle();
  }
  function drawIdle() {
    c.fillStyle = '#0a1710'; c.fillRect(0, 0, W, H);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#3f6b52'; c.font = 'bold 30px sans-serif';
    c.fillText('🎪 马戏团杂耍夜', W / 2, H / 2 - 20);
    c.fillStyle = '#8fae9e'; c.font = '16px sans-serif';
    c.fillText('选择一场演出开始', W / 2, H / 2 + 24);
  }

  fresh(); bind(); renderHall(); hud(); drawIdle();
  window.__ygState = function () { return S; };
  window.__ygItems = function () { return items; };
})();
