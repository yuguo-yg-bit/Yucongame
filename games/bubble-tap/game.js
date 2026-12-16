/* 玉国游戏 · 气泡连拍：深海打捞局
 * 12 海域 / 委托目标 / 连击倍率 / 金币装备成长 / 4 道具 / BOSS / 成就 / 排行榜上报 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var SAVE_KEY = 'bubbltap_save_v1';

  var LVNAME = ['浅滩初试', '潮间带', '珊瑚礁', '海草床', '沉船边缘', '蓝洞入口',
    '沉船带', '暗流区', '海沟上层', '深渊边缘', '海妖领地', '巨泡海妖'];
  var TYPE = {
    normal: { ic: '🫧', pt: 10, good: true, col: '#7dd3fc' },
    gold:   { ic: '💎', pt: 30, good: true, col: '#facc15' },
    target: { ic: '🦪', pt: 15, good: true, col: '#fb7185' },
    chain:  { ic: '🔵', pt: 12, good: true, col: '#60a5fa' },
    bomb:   { ic: '💣', pt: 0,  good: false, col: '#1f2937' }
  };
  var ITEM_COST = { freeze: 40, clear: 55, shield: 35, double: 55 };
  var UP = {
    oxygen:    { name: '氧气瓶',   base: 70, inc: 55, max: 4, desc: '每级 +1 生命上限' },
    hook:      { name: '打捞钩',   base: 60, inc: 45, max: 5, desc: '每级 +3px 点击范围' },
    combo:     { name: '连击护符', base: 60, inc: 50, max: 4, desc: '开局自带连击' },
    regulator: { name: '减压阀',   base: 65, inc: 50, max: 4, desc: '气泡上浮减速' }
  };
  var ACH = [
    { id: 'combo15', n: '连戳高手', d: '单海域连击达到 15' },
    { id: 'combo25', n: '打捞宗师', d: '单海域连击达到 25' },
    { id: 'notouch', n: '零误戳', d: '满生命通关任意一海域' },
    { id: 'pop50', n: '气泡粉碎机', d: '单海域戳破 50 个气泡' },
    { id: 'boss', n: '深海王者', d: '击败巨泡海妖' },
    { id: 'allstar', n: '完美打捞', d: '12 海域全部 3 星' }
  ];

  function loadSave() {
    try { var s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s && s.up) return s; } catch (e) {}
    return { unlocked: 1, stars: {}, coins: 0, up: { oxygen: 0, hook: 0, combo: 0, regulator: 0 }, ach: {} };
  }
  var P = loadSave();
  function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(P)); } catch (e) {} }

  var S = {}, bubbles = [], particle = [], raf = 0, last = 0, bannerT = 0, bannerTxt = '';

  function cfg(lv) {
    var tier = lv <= 3 ? 0 : lv <= 6 ? 1 : lv <= 9 ? 2 : lv <= 11 ? 3 : 4;
    return {
      tier: tier,
      duration: [24, 26, 28, 30, 32][tier],
      rise: [42, 66, 92, 118, 142][tier] * (1 - P.up.regulator * 0.08),
      interval: [720, 600, 500, 420, 350][tier],
      types: tier === 0 ? ['normal', 'normal', 'normal', 'bomb'] :
             tier === 1 ? ['normal', 'normal', 'gold', 'target', 'bomb'] :
             ['normal', 'gold', 'target', 'chain', 'bomb', 'bomb'],
      need: 5 + Math.floor(lv * 1.3) + (lv === 12 ? 10 : 0),
      target: Math.floor(120 + lv * 40 + (lv === 12 ? 400 : 0))
    };
  }
  function hpMax() { return 3 + P.up.oxygen; }
  function clickR() { return 26 + P.up.hook * 3; }
  function mult() { return Math.min(3, 1 + Math.floor(S.combo / 6) * 0.5); }

  function fresh() {
    S = {
      level: 1, score: 0, target: 0, lives: 3, combo: 0, maxCombo: 0,
      popped: 0, need: 0, done: 0, timeLeft: 0, running: false, pending: 'hall',
      items: { freeze: 0, clear: 0, shield: 0, double: 0 },
      shieldOn: false, doubleOn: false, freezeOn: false, spawnAcc: 0
    };
    bubbles = []; particle = [];
  }

  function hud() {
    $('score').textContent = S.score;
    $('extra').textContent = '❤'.repeat(Math.max(0, S.lives));
    $('best').textContent = YG.best('bubbltap_best') || 0;
    $('coins').textContent = P.coins;
    var tagTxt = '第 ' + S.level + ' 关 · ' + LVNAME[S.level - 1];
    if ($('lvTag')) $('lvTag').textContent = tagTxt;
    if ($('lvTagLive')) { $('lvTagLive').textContent = tagTxt; $('lvTagLive').classList.toggle('boss', S.level === 12); }
    $('targetText').textContent = Math.min(S.score, S.target) + ' / ' + S.target;
    $('targetBar').style.width = Math.min(100, S.score / S.target * 100) + '%';
    $('timeText').textContent = Math.max(0, Math.ceil(S.timeLeft)) + 's';
    $('comboText').textContent = S.combo + ' ×' + mult().toFixed(1);
    $('orderText').textContent = '🦪 委托 ' + S.done + '/' + S.need;
    $('itFreeze').textContent = '×' + S.items.freeze;
    $('itClear').textContent = '×' + S.items.clear;
    $('itShield').textContent = '×' + S.items.shield;
    $('itDouble').textContent = '×' + S.items.double;
  }

  function renderHall() {
    $('map').innerHTML = Array.apply(null, { length: 12 }).map(function (_, i) {
      var n = i + 1, st = P.stars[n] || 0;
      var cls = 'map-cell' + (st ? ' done' : '') + (n === 12 ? ' boss' : '') + (n > P.unlocked ? ' locked' : '');
      return '<button class="' + cls + '" ' + (n > P.unlocked ? 'disabled' : '') + ' data-lv="' + n + '">' +
        '<b>' + (n === 12 ? '🐙' : n) + '</b><span>' + (n > P.unlocked ? '🔒' : '★'.repeat(st) + '☆'.repeat(3 - st)) + '</span></button>';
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
    if (k === 'freeze') S.freezeOn = true;
    if (k === 'clear') { bubbles = bubbles.filter(function (b) { return TYPE[b.type].good; }); }
    hud(); renderHall(); floatText('购得道具', '#facc15');
  }

  function banner(txt) { bannerTxt = txt; bannerT = 1.2; }
  function floatText(txt, color) {
    var d = document.createElement('div');
    d.className = 'float'; d.textContent = txt; d.style.color = color || '#a3e635';
    d.style.left = '50%'; d.style.top = '55%';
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
    S.combo = P.up.combo; S.maxCombo = S.combo; S.popped = 0; S.done = 0; S.need = c.need;
    S.timeLeft = c.duration; S.pending = 'playing'; S.running = true;
    S.shieldOn = false; S.doubleOn = false; S.freezeOn = false; S.spawnAcc = 0;
    bubbles = []; particle = [];
    $('overlay').classList.add('hidden'); $('hall').classList.remove('show'); $('deck').classList.add('show');
    banner(lv === 12 ? '🐙 终章 · 巨泡海妖' : '第 ' + lv + ' 关 · ' + LVNAME[lv - 1]);
    hud(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }

  function spawn(c) {
    var t = c.types[Math.floor(Math.random() * c.types.length)];
    var r = 22 + Math.random() * 16;
    bubbles.push({ x: 50 + Math.random() * (W - 100), y: H + r, r: r, type: t,
      vy: c.rise * (0.85 + Math.random() * 0.4), wob: Math.random() * 6.28 });
    if (c.tier >= 2 && Math.random() < 0.16) {
      var t2 = c.types[Math.floor(Math.random() * c.types.length)];
      bubbles.push({ x: 50 + Math.random() * (W - 100), y: H + r + 30, r: r, type: t2,
        vy: c.rise * 0.95, wob: 0 });
    }
  }

  function tick(now) {
    if (!S.running) return;
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    var c = cfg(S.level);
    S.timeLeft -= dt;
    S.spawnAcc += dt;
    var interval = c.interval / 1000 * (S.freezeOn ? 1.4 : 1);
    if (S.spawnAcc >= interval) { S.spawnAcc = 0; spawn(c); }
    for (var i = bubbles.length - 1; i >= 0; i--) {
      var b = bubbles[i];
      b.y -= b.vy * dt * (S.freezeOn ? 0.25 : 1);
      b.wob += dt * 2;
      if (b.y < -b.r - 10) {
        if (b.type === 'target') { S.lives--; S.combo = 0; }
        bubbles.splice(i, 1); hud();
        if (S.lives <= 0) { finish(false); return; }
      }
    }
    for (var p = particle.length - 1; p >= 0; p--) {
      var q = particle[p]; q.x += q.vx * dt; q.y += q.vy * dt; q.life -= dt;
      if (q.life <= 0) particle.splice(p, 1);
    }
    if (bannerT > 0) bannerT -= dt;
    if (S.done >= S.need) { finish(true); return; }
    if (S.timeLeft <= 0) { finish(false); return; }
    draw(); hud(); raf = requestAnimationFrame(tick);
  }

  function pop(idx) {
    var b = bubbles[idx]; if (!b) return;
    bubbles.splice(idx, 1);
    var def = TYPE[b.type];
    if (def.good) {
      S.popped++; S.combo++; if (S.combo > S.maxCombo) S.maxCombo = S.combo;
      var gain = def.pt * mult() * (S.doubleOn ? 2 : 1);
      S.score += Math.round(gain);
      if (b.type === 'target') { S.done++; YG.note(5); floatText('委托 +1', '#fb7185'); }
      if (b.type === 'gold') YG.note(7); else if (b.type !== 'target') YG.note(S.combo % 8);
      burst(b.x, b.y, def.col);
      if (b.type === 'chain') { S.combo += 1; floatText('连锁!', '#60a5fa'); }
    } else {
      if (S.shieldOn) { S.shieldOn = false; floatText('护盾挡下!', '#60a5fa'); YG.tone(300, .1, 'square', .05); }
      else { S.lives--; S.combo = 0; S.score = Math.max(0, S.score - 15); YG.bad();
        floatText('水雷! 生命-1', '#ef4444'); burst(b.x, b.y, '#ef4444'); }
    }
    if (S.maxCombo >= 15) unlockAch('combo15');
    if (S.maxCombo >= 25) unlockAch('combo25');
    if (S.popped >= 50) unlockAch('pop50');
    hud();
  }

  function burst(x, y, color) {
    for (var i = 0; i < 9; i++) {
      var a = Math.random() * 6.28, sp = 60 + Math.random() * 130;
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
      if (S.maxCombo >= 12 || S.timeLeft > cfg(S.level).duration * 0.3) stars++;
    }
    var coinGain = win ? Math.floor((20 + S.level * 6) + stars * 10 + (S.level === 12 ? 80 : 0)) : Math.floor(S.popped / 4);
    P.coins += coinGain;
    if (win) {
      P.stars[S.level] = Math.max(P.stars[S.level] || 0, stars);
      if (S.level >= P.unlocked && S.level < 12) P.unlocked = S.level + 1;
      if (S.lives >= hpMax()) unlockAch('notouch');
      if (S.level === 12) unlockAch('boss');
      var all = true; for (var i = 1; i <= 12; i++) if ((P.stars[i] || 0) < 3) all = false;
      if (all) unlockAch('allstar');
    }
    persist();
    var isNew = S.score > YG.best('bubbltap_best');
    YG.best('bubbltap_best', S.score);
    $('ovTitle').textContent = win ? (stars === 3 ? '🌟 完美打捞！' : '🎉 委托完成！') : '💧 打捞失败';
    $('ovText').innerHTML = '第 ' + S.level + ' 关 · ' + LVNAME[S.level - 1] + '<br>' +
      '得分 <b>' + S.score + '</b> · 戳破 <b>' + S.popped + '</b> 泡 · 委托 <b>' + S.done + '/' + S.need + '</b> · 连击 <b>' + S.maxCombo + '</b><br>' +
      (win ? ('评级 ' + '★'.repeat(stars) + '☆'.repeat(3 - stars)) : '委托未完成，再潜一次！') +
      '<br>获得金币 <b>+' + coinGain + '</b>' + (isNew ? ' · 🏆 新纪录！' : '');
    $('ovAgain').textContent = win ? (S.level < 12 ? '下一海域' : '再潜一次') : '重试本海域';
    $('ovSub').classList.remove('hidden');
    $('overlay').classList.remove('hidden');
    S.pending = win ? 'next' : 'retry';
    hud(); renderHall();
    if (win) YG.good(); else YG.bad();
  }

  function draw() {
    var g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#06283d'); g.addColorStop(1, '#0a1710');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.globalAlpha = 0.15; c.fillStyle = '#7dd3fc';
    for (var s = 0; s < 10; s++) {
      var bx = (s * 83) % W, by = (s * 57) % H;
      c.beginPath(); c.arc(bx, by, 3, 0, 6.28); c.fill();
    }
    c.globalAlpha = 1; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (var i = 0; i < bubbles.length; i++) {
      var b = bubbles[i], def = TYPE[b.type];
      var sway = Math.sin(b.wob) * 3;
      c.save(); c.translate(b.x + sway, b.y);
      if (def.good) { c.shadowColor = def.col; c.shadowBlur = 12; }
      c.fillStyle = def.good ? 'rgba(255,255,255,.12)' : '#111827';
      c.beginPath(); c.arc(0, 0, b.r, 0, 6.28); c.fill();
      c.strokeStyle = def.col; c.lineWidth = 2; c.stroke();
      c.font = (b.r * 1.15) + 'px serif'; c.fillText(def.ic, 0, 1);
      c.restore();
    }
    for (var p = 0; p < particle.length; p++) {
      var q = particle[p]; c.globalAlpha = Math.max(0, q.life / 0.7);
      c.fillStyle = q.color; c.beginPath(); c.arc(q.x, q.y, 3, 0, 6.28); c.fill();
    }
    c.globalAlpha = 1;
    if (bannerT > 0) {
      c.globalAlpha = Math.min(1, bannerT);
      c.fillStyle = 'rgba(3,14,9,.7)'; c.fillRect(0, H / 2 - 28, W, 56);
      c.fillStyle = '#eaffd0'; c.font = 'bold 24px sans-serif'; c.fillText(bannerTxt, W / 2, H / 2);
      c.globalAlpha = 1;
    }
  }

  function bind() {
    var r = clickR();
    function pos(e) { var b = cv.getBoundingClientRect(); return { x: (e.clientX - b.left) * (W / b.width), y: (e.clientY - b.top) * (H / b.height) }; }
    cv.addEventListener('pointerdown', function (e) {
      if (!S.running) return;
      YG.click(); var p = pos(e), best = -1, bd = 1e9;
      for (var i = 0; i < bubbles.length; i++) {
        var d = Math.hypot(p.x - bubbles[i].x, p.y - bubbles[i].y);
        if (d < bubbles[i].r + r && d < bd) { bd = d; best = i; }
      }
      if (best >= 0) pop(best);
      e.preventDefault();
    });
    $('newBtn').addEventListener('click', function () { YG.click(); showHall(); });
    $('ovAgain').addEventListener('click', function () {
      YG.click();
      if (S.pending === 'next' && S.level < 12) enterLevel(S.level + 1); else enterLevel(S.level);
    });
    $('ovSub').addEventListener('click', function () { YG.click(); showHall(); });
    ['freeze', 'clear', 'shield', 'double'].forEach(function (k) {
      var b = $('buy_' + k); if (b) b.addEventListener('click', function () { buyItem(k); });
    });
    $('resetSave').addEventListener('click', function () {
      if (!window.confirm('确定清空所有海域、金币与成就进度吗？')) return;
      localStorage.removeItem(SAVE_KEY); P = loadSave(); renderHall(); hud(); YG.bad();
    });
  }

  function showHall() {
    S.pending = 'hall'; S.running = false; cancelAnimationFrame(raf);
    $('overlay').classList.add('hidden'); $('hall').classList.add('show'); $('deck').classList.remove('show');
    renderHall(); hud(); drawIdle();
  }
  function drawIdle() {
    c.fillStyle = '#06283d'; c.fillRect(0, 0, W, H);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#3f6b52'; c.font = 'bold 30px sans-serif';
    c.fillText('🫧 深海打捞局', W / 2, H / 2 - 20);
    c.fillStyle = '#7dd3fc'; c.font = '16px sans-serif';
    c.fillText('选择一片海域开始打捞', W / 2, H / 2 + 24);
  }

  fresh(); bind(); renderHall(); hud(); drawIdle();
  window.__ygState = function () { return S; };
  window.__ygItems = function () { return bubbles; };
})();
