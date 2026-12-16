/* 玉国游戏 · 数字连线：时序解码局
 * 12 密电 / 诱饵与迷雾干扰 / 连击倍率 / 金币装备成长 / 4 道具 / BOSS / 成就 / 排行榜上报 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var SAVE_KEY = 'numlink_save_v1';

  var LVNAME = ['见习报到', '首份电文', '数字入门', '文书密电', '暗流初现', '诱饵陷阱',
    '机要档案', '迷雾电文', '漂移密码', '特工密令', '零号线索', '零号首脑'];
  var ITEM_COST = { time: 40, reveal: 55, guard: 45, double: 55 };
  var UP = {
    clock:  { name: '精密秒表', base: 60, inc: 45, max: 5, desc: '每关 +2 秒' },
    mark:   { name: '诱饵高亮', base: 70, inc: 55, max: 3, desc: '诱饵更醒目、易辨认' },
    clarity:{ name: '迷雾净化', base: 75, inc: 60, max: 3, desc: '迷雾数字部分显形' },
    combo:  { name: '连击护符', base: 60, inc: 50, max: 4, desc: '开局自带连击' }
  };
  var ACH = [
    { id: 'combo20', n: '行云流水', d: '单关连击达到 20' },
    { id: 'combo30', n: '解码宗师', d: '单关连击达到 30' },
    { id: 'noleak', n: '零泄密', d: '零泄密通关任意一关' },
    { id: 'speed', n: '极速解码', d: '剩余 15 秒以上通关' },
    { id: 'boss', n: '首席解码官', d: '破解零号首脑密电' },
    { id: 'allstar', n: '完美解码', d: '12 关全部 3 星' }
  ];

  function loadSave() {
    try { var s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s && s.up) return s; } catch (e) {}
    return { unlocked: 1, stars: {}, coins: 0, up: { clock: 0, mark: 0, clarity: 0, combo: 0 }, ach: {} };
  }
  var P = loadSave();
  function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(P)); } catch (e) {} }

  var S = {}, spots = [], particle = [], raf = 0, last = 0, bannerT = 0, bannerTxt = '';

  function cfg(lv) {
    var tier = lv <= 3 ? 0 : lv <= 6 ? 1 : lv <= 9 ? 2 : lv <= 11 ? 3 : 4;
    return {
      tier: tier,
      count: [12 + lv, 12 + lv, 12 + lv, 12 + lv, 34][tier] + (lv >= 10 ? (lv - 9) * 2 : 0),
      time: [45, 43, 41, 39, 36][tier] + P.up.clock * 2,
      decoy: tier === 0 ? 0 : tier === 1 ? 3 : tier === 2 ? 5 : 7,
      fog: tier <= 1 ? 0 : tier === 2 ? 3 : tier === 3 ? 5 : 8,
      drift: tier >= 2,
      target: Math.floor(100 + lv * 38 + (lv === 12 ? 360 : 0))
    };
  }
  function mult() { return Math.min(3, 1 + Math.floor(S.combo / 5) * 0.5); }

  function fresh() {
    S = { level: 1, score: 0, target: 0, next: 1, total: 0, combo: 0, maxCombo: 0,
      leak: 0, timeLeft: 0, running: false, pending: 'hall',
      items: { time: 0, reveal: 0, guard: 0, double: 0 },
      guardOn: false, doubleOn: false, revealUntil: 0, spawnAcc: 0 };
    spots = []; particle = [];
  }

  function hud() {
    $('score').textContent = S.score;
    $('extra').textContent = '🔒' + S.leak + '/3';
    $('best').textContent = YG.best('numlink_best') || 0;
    $('coins').textContent = P.coins;
    var tagTxt = '第 ' + S.level + ' 关 · ' + LVNAME[S.level - 1];
    if ($('lvTag')) $('lvTag').textContent = tagTxt;
    if ($('lvTagLive')) { $('lvTagLive').textContent = tagTxt; $('lvTagLive').classList.toggle('boss', S.level === 12); }
    $('targetText').textContent = Math.min(S.score, S.target) + ' / ' + S.target;
    $('targetBar').style.width = Math.min(100, S.score / S.target * 100) + '%';
    $('timeText').textContent = Math.max(0, Math.ceil(S.timeLeft)) + 's';
    $('comboText').textContent = S.combo + ' ×' + mult().toFixed(1);
    $('progText').textContent = '解码 ' + (S.next - 1) + '/' + S.total;
    $('itTime').textContent = '×' + S.items.time;
    $('itReveal').textContent = '×' + S.items.reveal;
    $('itGuard').textContent = '×' + S.items.guard;
    $('itDouble').textContent = '×' + S.items.double;
  }

  function renderHall() {
    $('map').innerHTML = Array.apply(null, { length: 12 }).map(function (_, i) {
      var n = i + 1, st = P.stars[n] || 0;
      var cls = 'map-cell' + (st ? ' done' : '') + (n === 12 ? ' boss' : '') + (n > P.unlocked ? ' locked' : '');
      return '<button class="' + cls + '" ' + (n > P.unlocked ? 'disabled' : '') + ' data-lv="' + n + '">' +
        '<b>' + (n === 12 ? '🎯' : n) + '</b><span>' + (n > P.unlocked ? '🔒' : '★'.repeat(st) + '☆'.repeat(3 - st)) + '</span></button>';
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
    if (k === 'time') S.timeLeft += 8;
    if (k === 'guard') S.guardOn = true;
    if (k === 'reveal') S.revealUntil = S.timeLeft + 5;
    hud(); renderHall(); floatText('购得道具', '#facc15');
  }

  function banner(txt) { bannerTxt = txt; bannerT = 1.2; }
  function floatText(txt, color) {
    var d = document.createElement('div');
    d.className = 'float'; d.textContent = txt; d.style.color = color || '#a3e635';
    d.style.left = '50%'; d.style.top = '50%';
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

  function makeSpots(c) {
    spots = [];
    var nums = [];
    for (var i = 1; i <= c.count; i++) nums.push(i);
    // 生成不重叠位置
    var cols = Math.ceil(Math.sqrt(c.count * 1.6)), rows = Math.ceil(c.count / cols);
    var cw = (W - 60) / cols, ch = (H - 90) / rows;
    var cells = [];
    for (var r = 0; r < rows; r++) for (var cl = 0; cl < cols; cl++) cells.push({ x: 30 + cw * (cl + 0.5), y: 60 + ch * (r + 0.5) });
    for (var i = cells.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = cells[i]; cells[i] = cells[j]; cells[j] = t; }
    for (var i = 0; i < c.count; i++) {
      spots.push({ n: nums[i], x: cells[i].x, y: cells[i].y, kind: 'num', fog: false, wob: Math.random() * 6.28 });
    }
    // 诱饵：复制若干数字（错误序号），标红
    for (var d = 0; d < c.decoy && cells.length > c.count; d++) {
      spots.push({ n: -(1 + Math.floor(Math.random() * c.count)), x: cells[c.count + d].x, y: cells[c.count + d].y, kind: 'decoy', fog: false, wob: Math.random() * 6.28 });
    }
    // 迷雾：随机把若干真数字设为模糊
    var idxs = []; for (var i = 0; i < c.count; i++) idxs.push(i);
    for (var i = idxs.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = idxs[i]; idxs[i] = idxs[j]; idxs[j] = t; }
    for (var i = 0; i < Math.min(c.fog, c.count); i++) spots[idxs[i]].fog = true;
  }

  function enterLevel(lv) {
    var c = cfg(lv);
    S.level = lv; S.score = 0; S.target = c.target; S.next = 1; S.total = c.count;
    S.combo = P.up.combo; S.maxCombo = S.combo; S.leak = 0;
    S.timeLeft = c.time; S.pending = 'playing'; S.running = true;
    S.guardOn = false; S.doubleOn = false; S.revealUntil = 0;
    makeSpots(c); particle = [];
    $('overlay').classList.add('hidden'); $('hall').classList.remove('show'); $('deck').classList.add('show');
    banner(lv === 12 ? '🎯 终章 · 零号首脑' : '第 ' + lv + ' 关 · ' + LVNAME[lv - 1]);
    hud(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }

  function tick(now) {
    if (!S.running) return;
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    var c = cfg(S.level);
    S.timeLeft -= dt;
    if (c.drift) {
      for (var i = 0; i < spots.length; i++) {
        var s = spots[i]; s.wob += dt;
        s.x += Math.sin(s.wob * 1.3 + i) * 6 * dt; s.y += Math.cos(s.wob + i) * 6 * dt;
      }
    }
    for (var p = particle.length - 1; p >= 0; p--) {
      var q = particle[p]; q.x += q.vx * dt; q.y += q.vy * dt; q.life -= dt;
      if (q.life <= 0) particle.splice(p, 1);
    }
    if (bannerT > 0) bannerT -= dt;
    if (S.next > S.total) { finish(true); return; }
    if (S.timeLeft <= 0 || S.leak >= 3) { finish(false); return; }
    draw(); hud(); raf = requestAnimationFrame(tick);
  }

  function tap(idx) {
    var s = spots[idx]; if (!s) return;
    if (s.kind === 'decoy') {
      if (S.guardOn) { S.guardOn = false; floatText('护符挡下!', '#60a5fa'); YG.tone(300, .1, 'square', .05); }
      else { S.leak++; S.combo = 0; S.score = Math.max(0, S.score - 12); YG.bad(); floatText('泄密!', '#ef4444'); burst(s.x, s.y, '#ef4444'); }
      hud(); return;
    }
    if (s.n === S.next) {
      S.next++; S.combo++; if (S.combo > S.maxCombo) S.maxCombo = S.combo;
      var gain = 10 * mult() * (S.doubleOn ? 2 : 1);
      S.score += Math.round(gain);
      s.kind = 'done';
      YG.note((s.n - 1) % 8);
      burst(s.x, s.y, '#a3e635');
      if (S.maxCombo >= 20) unlockAch('combo20');
      if (S.maxCombo >= 30) unlockAch('combo30');
    } else {
      S.combo = 0; S.score = Math.max(0, S.score - 5); YG.bad(); floatText('顺序错误', '#fb923c');
    }
    hud();
  }

  function burst(x, y, color) {
    for (var i = 0; i < 7; i++) {
      var a = Math.random() * 6.28, sp = 50 + Math.random() * 100;
      particle.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.35 + Math.random() * 0.25, color: color });
    }
  }

  function finish(win) {
    if (!S.running) return;
    S.running = false; cancelAnimationFrame(raf);
    var stars = 0;
    if (win) {
      stars = 1;
      if (S.leak === 0) stars++;
      if (S.timeLeft > 12 || S.maxCombo >= 15) stars++;
    }
    var coinGain = win ? Math.floor((20 + S.level * 6) + stars * 10 + (S.level === 12 ? 80 : 0)) : Math.floor((S.next - 1) / 2);
    P.coins += coinGain;
    if (win) {
      P.stars[S.level] = Math.max(P.stars[S.level] || 0, stars);
      if (S.level >= P.unlocked && S.level < 12) P.unlocked = S.level + 1;
      if (S.leak === 0) unlockAch('noleak');
      if (S.timeLeft > 15) unlockAch('speed');
      if (S.level === 12) unlockAch('boss');
      var all = true; for (var i = 1; i <= 12; i++) if ((P.stars[i] || 0) < 3) all = false;
      if (all) unlockAch('allstar');
    }
    persist();
    var isNew = S.score > YG.best('numlink_best');
    YG.best('numlink_best', S.score);
    $('ovTitle').textContent = win ? (stars === 3 ? '🌟 完美解码！' : '🎉 电文还原！') : '🔒 解码失败';
    $('ovText').innerHTML = '第 ' + S.level + ' 关 · ' + LVNAME[S.level - 1] + '<br>' +
      '得分 <b>' + S.score + '</b> · 解码 <b>' + (S.next - 1) + '/' + S.total + '</b> · 最高连击 <b>' + S.maxCombo + '</b> · 泄密 <b>' + S.leak + '</b><br>' +
      (win ? ('评级 ' + '★'.repeat(stars) + '☆'.repeat(3 - stars)) : '时间到或泄密过多，再试一次！') +
      '<br>获得金币 <b>+' + coinGain + '</b>' + (isNew ? ' · 🏆 新纪录！' : '');
    $('ovAgain').textContent = win ? (S.level < 12 ? '下一密电' : '再解一次') : '重试本关';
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
    c.globalAlpha = 0.12; c.strokeStyle = '#c084fc';
    for (var gx = 0; gx < W; gx += 40) { c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, H); c.stroke(); }
    c.globalAlpha = 1; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (var i = 0; i < spots.length; i++) {
      var s = spots[i];
      if (s.kind === 'done') continue;
      var isDecoy = s.kind === 'decoy';
      var isNext = !isDecoy && s.n === S.next;
      var revealed = S.revealUntil > S.timeLeft || s.fog === false || P.up.clarity >= 3;
      var partial = P.up.clarity > 0 && s.fog;
      var r = 19;
      c.beginPath(); c.arc(s.x, s.y, r, 0, 6.28);
      c.fillStyle = isDecoy ? (P.up.mark ? 'rgba(239,68,68,.4)' : 'rgba(239,68,68,.22)') :
                    isNext ? 'rgba(192,132,252,.4)' : 'rgba(148,163,184,.14)';
      c.fill();
      c.strokeStyle = isDecoy ? '#ef4444' : isNext ? '#e9d5ff' : 'rgba(148,163,184,.35)';
      c.lineWidth = isNext ? 3 : 2; c.stroke();
      var label;
      if (isDecoy) label = '✕';
      else if (revealed) label = s.n;
      else if (partial) label = s.n;
      else label = '?';
      c.fillStyle = isDecoy ? '#fecaca' : isNext ? '#fff' : (revealed || partial ? '#e2e8f0' : '#64748b');
      c.font = 'bold 17px sans-serif';
      c.fillText(label, s.x, s.y);
    }
    for (var p = 0; p < particle.length; p++) {
      var q = particle[p]; c.globalAlpha = Math.max(0, q.life / 0.6);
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
    function pos(e) { var b = cv.getBoundingClientRect(); return { x: (e.clientX - b.left) * (W / b.width), y: (e.clientY - b.top) * (H / b.height) }; }
    cv.addEventListener('pointerdown', function (e) {
      if (!S.running) return;
      YG.click(); var p = pos(e), best = -1, bd = 1e9;
      for (var i = 0; i < spots.length; i++) {
        if (spots[i].kind === 'done') continue;
        var d = Math.hypot(p.x - spots[i].x, p.y - spots[i].y);
        if (d < 22 && d < bd) { bd = d; best = i; }
      }
      if (best >= 0) tap(best);
      e.preventDefault();
    });
    $('newBtn').addEventListener('click', function () { YG.click(); showHall(); });
    $('ovAgain').addEventListener('click', function () {
      YG.click();
      if (S.pending === 'next' && S.level < 12) enterLevel(S.level + 1); else enterLevel(S.level);
    });
    $('ovSub').addEventListener('click', function () { YG.click(); showHall(); });
    ['time', 'reveal', 'guard', 'double'].forEach(function (k) {
      var b = $('buy_' + k); if (b) b.addEventListener('click', function () { buyItem(k); });
    });
    $('resetSave').addEventListener('click', function () {
      if (!window.confirm('确定清空所有密电、金币与成就进度吗？')) return;
      localStorage.removeItem(SAVE_KEY); P = loadSave(); renderHall(); hud(); YG.bad();
    });
  }

  function showHall() {
    S.pending = 'hall'; S.running = false; cancelAnimationFrame(raf);
    $('overlay').classList.add('hidden'); $('hall').classList.add('show'); $('deck').classList.remove('show');
    renderHall(); hud(); drawIdle();
  }
  function drawIdle() {
    c.fillStyle = '#1a1035'; c.fillRect(0, 0, W, H);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#3f6b52'; c.font = 'bold 30px sans-serif';
    c.fillText('🔐 时序解码局', W / 2, H / 2 - 20);
    c.fillStyle = '#c084fc'; c.font = '16px sans-serif';
    c.fillText('选择一份密电开始解码', W / 2, H / 2 + 24);
  }

  fresh(); bind(); renderHall(); hud(); drawIdle();
  window.__ygState = function () { return S; };
  window.__ygSpots = function () { return spots; };
})();
