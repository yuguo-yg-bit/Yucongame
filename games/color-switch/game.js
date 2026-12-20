/* 玉国游戏 · 光谱隧道：12 关闯关 / 连击倍率 / 道具与信使成长 / BOSS 棱镜之王 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var SAVE_KEY = 'color_switch_save', BEST_KEY = 'color_switch_best';
  var COLORS = ['#22c55e', '#f87171', '#60a5fa', '#f4c95d', '#c084fc'];
  var CNAME = ['绿', '红', '蓝', '黄', '紫'];
  var LEVEL_NAMES = ['初入棱镜', '色阶回廊', '折射长廊', '分光岔口', '光谱迷阵', '棱晶深处',
    '五色试炼', '疾光隧道', '幻色屏障', '棱镜边境', '王座前厅', '棱镜之王'];
  var ITEM_COST = { slow: 30, rainbow: 45, shield: 35, double: 50 };
  var S = {}, last = 0, raf = 0, bannerTimer = null, floaters = [];

  function loadSave() {
    try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch (e) { return {}; }
  }
  function writeSave() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        unlocked: S.unlocked, coins: S.coins, hpMax: S.hpMax, ringLv: S.ringLv,
        stars: S.stars, ach: S.ach
      }));
    } catch (e) {}
  }
  function fresh() {
    var sv = loadSave();
    S = {
      level: 1, score: 0, combo: 0, maxCombo: 0, hits: 0, misses: 0,
      hp: 3, hpMax: sv.hpMax || 3, coins: sv.coins || 0, ringLv: sv.ringLv || 1,
      unlocked: sv.unlocked || 1, stars: sv.stars || [], ach: sv.ach || [],
      items: { slow: 1, rainbow: 1, shield: 1, double: 1 },
      slowUntil: 0, rainbowOn: false, shieldOn: false, doubleOn: false,
      rings: [], ballY: 90, ballColor: 0, colorCount: 4, passedCount: 0,
      speed: 140, running: false, over: false, pending: 'start', last: 0, bossFlash: 0
    };
    window.__CS_STATE = S;
    cancelAnimationFrame(raf);
    if (S.pending !== 'start') $('overlay').classList.add('hidden');
    $('comboPop').classList.remove('show');
    $('stage').querySelector('.banner').classList.remove('show');
    hud(); renderMap();
  }
  function cfg(lv) {
    var tier = lv <= 3 ? 0 : lv <= 6 ? 1 : lv <= 9 ? 2 : lv <= 11 ? 3 : 4;
    return {
      count: [6, 7, 8, 9, 10][tier],
      speed: [140, 175, 210, 240, 260][tier],
      colors: lv >= 7 ? 5 : 4,
      gap: [110, 100, 90, 82, 78][tier],
      boss: lv === 12
    };
  }
  function mult() { return Math.min(3, 1 + Math.floor(S.combo / 5) * .5); }
  function hud() {
    $('score').textContent = S.score;
    $('combo').textContent = S.combo + ' ×' + mult().toFixed(1);
    $('hp').textContent = '❤'.repeat(Math.max(0, S.hp)) + '·'.repeat(Math.max(0, S.hpMax - S.hp));
    $('coins').textContent = S.coins;
    $('best').textContent = YG.best(BEST_KEY) || 0;
    $('lvTag').textContent = '第 ' + S.level + ' 关 · ' + LEVEL_NAMES[S.level - 1];
    $('lvTag').classList.toggle('boss', S.level === 12);
    $('spdTag').textContent = Math.round(S.speed) + ' px/s';
    var next = S.rings[S.passedCount];
    $('waveText').innerHTML = '屏障 <b>' + S.passedCount + '/' + S.rings.length + '</b> · 目标色 <b>' +
      (next ? CNAME[next.color] : '--') + '</b>';
    $('waveBar').style.width = (S.rings.length ? S.passedCount / S.rings.length * 100 : 0) + '%';
    $('nSlow').textContent = '×' + S.items.slow + ' · ¥' + ITEM_COST.slow;
    $('nRainbow').textContent = '×' + S.items.rainbow + ' · ¥' + ITEM_COST.rainbow;
    $('nShield').textContent = '×' + S.items.shield + (S.shieldOn ? ' 已开' : '') + ' · ¥' + ITEM_COST.shield;
    $('nDouble').textContent = '×' + S.items.double + (S.doubleOn ? ' 生效' : '') + ' · ¥' + ITEM_COST.double;
    $('hpMax').textContent = S.hpMax;
    $('hpCost').textContent = 80 + (S.hpMax - 3) * 60;
    $('ringBonus').textContent = (S.ringLv - 1) * 2;
    $('ringCost').textContent = 60 + S.ringLv * 40;
  }
  function renderMap() {
    $('map').innerHTML = Array.apply(null, { length: 12 }).map(function (_, i) {
      var n = i + 1;
      var done = S.stars.indexOf(n) >= 0;
      var cls = 'map-cell' + (done ? ' done' : n === S.level ? ' open' : n <= S.unlocked ? ' open' : '') + (n === 12 ? ' boss' : '');
      return '<div class="' + cls + '" data-lv="' + n + '" title="第' + n + '关">' + n + '</div>';
    }).join('');
  }
  function floatText(txt, color) {
    var d = document.createElement('div');
    d.className = 'float'; d.textContent = txt; d.style.color = color || '#a3e635';
    d.style.left = (window.innerWidth / 2 - 20) + 'px';
    d.style.top = (window.innerHeight / 2 - 40) + 'px';
    document.body.appendChild(d);
    setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 820);
  }
  function banner(txt) {
    var b = $('stage').querySelector('.banner');
    b.textContent = txt; b.classList.add('show');
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(function () { b.classList.remove('show'); }, 1200);
  }
  function comboPop() {
    var c = $('comboPop');
    c.textContent = S.combo >= 5 ? '连击 ×' + mult().toFixed(1) : '';
    c.classList.remove('show'); void c.offsetWidth; c.classList.add('show');
  }
  function startLevel(lv) {
    var c = cfg(lv);
    S.level = lv; S.speed = c.speed; S.colorCount = c.colors;
    S.ballY = 90; S.ballColor = 0; S.combo = 0; S.passedCount = 0;
    S.hp = S.hpMax; S.rainbowOn = false; S.doubleOn = false; S.shieldOn = false;
    S.slowUntil = 0; S.running = true; S.over = false; S.pending = 'play';
    S.rings = [];
    for (var i = 0; i < c.count; i++) {
      S.rings.push({ y: 250 + i * c.gap, color: YG.randInt(c.colors), passed: false, changed: false });
    }
    S.last = performance.now();
    $('overlay').classList.add('hidden');
    hud(); renderMap();
    banner(lv === 12 ? '⚔️ 棱镜之王 · 终局' : '第 ' + lv + ' 关 · ' + LEVEL_NAMES[lv - 1]);
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function start() {
    S.score = 0; S.items = { slow: 1, rainbow: 1, shield: 1, double: 1 };
    startLevel(1);
  }
  function switchColor() {
    if (!S.running) return;
    S.ballColor = (S.ballColor + 1) % S.colorCount;
    YG.click();
  }
  function useItem(key) {
    if (!S.running || S.items[key] <= 0) return;
    S.items[key]--;
    if (key === 'slow') { S.slowUntil = performance.now() + 5000; banner('⏱ 减速 5 秒'); }
    else if (key === 'rainbow') { S.rainbowOn = true; banner('🌈 万能色已装填'); }
    else if (key === 'shield') { S.shieldOn = true; banner('🛡 护盾已展开'); }
    else if (key === 'double') { S.doubleOn = true; banner('💎 双倍分生效'); }
    YG.good(); hud();
  }
  function upgrade(kind) {
    if (kind === 'hp') {
      var c = 80 + (S.hpMax - 3) * 60;
      if (S.coins < c || S.hpMax >= 6) return;
      S.coins -= c; S.hpMax++;
    } else {
      var r = 60 + S.ringLv * 40;
      if (S.coins < r || S.ringLv >= 6) return;
      S.coins -= r; S.ringLv++;
    }
    YG.good(); writeSave(); hud(); floatText('强化成功！', '#a3e635');
  }
  function starsFor() {
    if (S.misses === 0) return 3;
    if (S.misses === 1) return 2;
    return 1;
  }
  function grantItems() {
    var pool = ['slow', 'rainbow', 'shield', 'double'];
    var n = S.level === 12 ? 2 : 1;
    for (var i = 0; i < n; i++) S.items[pool[YG.randInt(pool.length)]]++;
  }
  function checkAch() {
    function add(id, name) { if (S.ach.indexOf(id) < 0) { S.ach.push(id); floatText('🏅 ' + name, '#f4c95d'); } }
    if (S.maxCombo >= 20) add('combo20', '连击大师');
    if (S.misses === 0 && S.level >= 3) add('perfect', '完美信使');
    if (S.level === 12) add('boss', '棱镜克星');
  }
  function passLevel() {
    S.running = false;
    var st = starsFor();
    if (S.stars.indexOf(S.level) < 0) S.stars.push(S.level);
    if (S.level + 1 > S.unlocked && S.level < 12) S.unlocked = S.level + 1;
    var reward = Math.round((S.level * 20 + st * 10) * (S.level === 12 ? 2 : 1));
    S.coins += reward; grantItems(); checkAch();
    var isNew = YG.best(BEST_KEY, S.score);
    writeSave(); renderMap(); hud();
    $('ovTitle').textContent = S.level === 12 ? '👑 棱镜之王已陨落' : '屏障穿越成功';
    $('ovText').innerHTML = '本关 ' + S.score + ' 分 · ' + '★'.repeat(st) + '☆'.repeat(3 - st) +
      '<br>最高连击 ' + S.maxCombo + ' · 金币 +' + reward + (isNew ? ' 🎉 新纪录！' : '') +
      (S.level < 12 ? '<br>下一关 · ' + LEVEL_NAMES[S.level] : '');
    $('ovAgain').textContent = S.level < 12 ? '进入下一关' : '再玩一次';
    S.pending = S.level < 12 ? 'next' : 'restart';
    $('overlay').classList.remove('hidden'); YG.good();
  }
  function failLevel() {
    S.running = false;
    S.coins = Math.floor(S.coins * .5);
    var isNew = YG.best(BEST_KEY, S.score);
    writeSave(); hud();
    $('ovTitle').textContent = '能量球碎裂';
    $('ovText').innerHTML = '本关 ' + S.score + ' 分 · 穿过 ' + S.passedCount + ' 道屏障' +
      '<br>最高连击 ' + S.maxCombo + (isNew ? ' 🎉 新纪录！' : '') + '<br>金币损失一半，可重试本关';
    $('ovAgain').textContent = '重试本关'; S.pending = 'retry';
    $('overlay').classList.remove('hidden'); YG.bad();
  }
  function judge(ring) {
    ring.passed = true; S.passedCount++;
    var ok = S.rainbowOn || S.ballColor === ring.color;
    if (!ok && S.shieldOn) { S.shieldOn = false; ok = true; banner('🛡 护盾抵挡'); }
    if (ok) {
      S.hits++; S.combo++;
      S.maxCombo = Math.max(S.maxCombo, S.combo);
      var gain = (25 + (S.ringLv - 1) * 2 + S.level * 3) * mult() * (S.doubleOn ? 2 : 1);
      S.score += Math.round(gain);
      if (S.rainbowOn) S.rainbowOn = false;
      floatText('+' + Math.round(gain), '#a3e635');
      YG.tone(460 + ring.color * 70, .08, 'sine', .05);
      if (S.combo % 5 === 0) comboPop();
    } else {
      S.misses++; S.combo = 0; S.hp--;
      floatText('撞碎! -1❤', '#f87171'); YG.bad();
      if (S.hp <= 0) { hud(); failLevel(); return; }
    }
    hud();
    if (S.passedCount >= S.rings.length) passLevel();
  }
  function update(dt, now) {
    if (!S.running) return;
    var spd = now < S.slowUntil ? S.speed * .5 : S.speed;
    S.ballY += spd * dt;
    // BOSS 关：屏障接近时变色一次
    if (S.level === 12) {
      S.rings.forEach(function (r) {
        if (!r.passed && !r.changed && S.ballY >= r.y - 70) {
          r.color = YG.randInt(S.colorCount); r.changed = true;
        }
      });
    }
    for (var i = 0; i < S.rings.length; i++) {
      var r = S.rings[i];
      if (!r.passed && S.ballY >= r.y) { judge(r); if (!S.running) return; break; }
    }
  }
  function draw(now) {
    ctx.fillStyle = '#07120d'; ctx.fillRect(0, 0, W, H);
    // 隧道网格
    ctx.strokeStyle = 'rgba(163,230,53,.05)'; ctx.lineWidth = 1;
    var off = (S.ballY * .4) % 32;
    for (var y = -32 + off; y < H; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.fillStyle = 'rgba(163,230,53,.08)'; ctx.fillRect(0, 0, W, 4);
    // 屏障
    var scrollOff = S.ballY - 90;
    S.rings.forEach(function (r) {
      var sy = r.y - scrollOff;
      if (sy < -20 || sy > H + 20) return;
      var col = COLORS[r.color];
      var barH = 14, rw = 150, gap = 76, x = (W - rw) / 2;
      ctx.globalAlpha = r.passed ? .22 : 1;
      ctx.fillStyle = col;
      ctx.fillRect(x, sy, (rw - gap) / 2, barH);
      ctx.fillRect(x + (rw + gap) / 2, sy, (rw - gap) / 2, barH);
      ctx.globalAlpha = r.passed ? .12 : .3;
      ctx.fillRect(x + (rw - gap) / 2, sy, gap, 3);
      ctx.globalAlpha = 1;
      if (!r.passed) {
        ctx.strokeStyle = col; ctx.globalAlpha = .5; ctx.lineWidth = 2;
        ctx.strokeRect(x + (rw - gap) / 2 - 2, sy - 2, gap + 4, barH + 4); ctx.globalAlpha = 1;
      }
    });
    // 能量球（固定在 y=90）
    var by = 90, bx = W / 2;
    if (S.rainbowOn) {
      var g = ctx.createRadialGradient(bx, by, 2, bx, by, 16);
      g.addColorStop(0, '#fff'); g.addColorStop(.5, '#f4c95d'); g.addColorStop(1, '#c084fc');
      ctx.fillStyle = g;
    } else ctx.fillStyle = COLORS[S.ballColor];
    ctx.beginPath(); ctx.arc(bx, by, 13, 0, 7); ctx.fill();
    ctx.strokeStyle = '#eafff2'; ctx.lineWidth = 2; ctx.stroke();
    if (S.shieldOn) { ctx.strokeStyle = 'rgba(167,139,250,.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(bx, by, 19, 0, 7); ctx.stroke(); }
    // 顶部状态条
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#86efac'; ctx.font = '14px sans-serif';
    ctx.fillText(nextColorLabel(), W / 2, 34);
    ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif';
    ctx.fillText('连击 ' + S.combo + ' · ×' + mult().toFixed(1), W / 2, 56);
    if (now < S.slowUntil) { ctx.fillStyle = '#7dd3fc'; ctx.fillText('⏱ 减速中', W / 2, 74); }
  }
  function nextColorLabel() {
    var n = S.rings[S.passedCount];
    return n ? '下一道屏障：' + CNAME[n.color] + ' ' + (S.rainbowOn ? '（万能色）' : '') : '全部穿越！';
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - S.last) / 1000 || 0); S.last = ts;
    if (S.running) update(dt, ts);
    draw(ts);
  }
  // 事件
  cv.addEventListener('pointerdown', function (e) { e.preventDefault(); switchColor(); });
  document.addEventListener('keydown', function (e) {
    if (e.code === 'Space' || e.key === 'ArrowUp') { switchColor(); e.preventDefault(); }
  });
  $('stage').querySelectorAll('.item-btn').forEach(function (b) {
    b.addEventListener('click', function () { useItem(b.getAttribute('data-item')); });
  });
  $('stage').querySelectorAll('[data-up]').forEach(function (b) {
    b.addEventListener('click', function () { upgrade(b.getAttribute('data-up')); });
  });
  $('map').addEventListener('click', function (e) {
    var c = e.target.closest('[data-lv]'); if (!c) return;
    var lv = Number(c.getAttribute('data-lv'));
    if (lv > S.unlocked) return;
    S.score = 0; startLevel(lv);
  });
  $('ovAgain').addEventListener('click', function () {
    if (S.pending === 'next') startLevel(Math.min(12, S.level + 1));
    else if (S.pending === 'retry') startLevel(S.level);
    else start();
  });
  $('newBtn').addEventListener('click', start);
  fresh(); raf = requestAnimationFrame(loop);
})();
