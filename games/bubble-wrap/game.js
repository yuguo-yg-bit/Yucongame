/* 玉国游戏 · 泡泡工坊：12 单订单 / 特殊泡泡 / 连击倍率 / 道具与工坊升级 / BOSS 泡泡巨兽 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var SAVE_KEY = 'bubble_wrap_save', BEST_KEY = 'bubble_wrap_best';
  var COLORS = ['#86efac', '#7dd3fc', '#f9a8d4', '#f4c95d'];
  var CNAME = ['绿色', '蓝色', '粉色', '金色'];
  var ORDER_NAMES = ['开张大吉', '街坊订单', '儿童派对', '庆典布置', '婚礼喜泡', '橱窗陈列',
    '剧场道具', '节日狂欢', '大型会展', '城市巡游', '王牌工艺', '泡泡巨兽'];
  var ITEM_COST = { freeze: 30, blast: 55, shield: 35, double: 50 };
  var S = {}, last = 0, raf = 0, bannerTimer = null, popAnims = [];

  function loadSave() { try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch (e) { return {}; } }
  function writeSave() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        unlocked: S.unlocked, coins: S.coins, hpMax: S.hpMax, finger: S.finger,
        stars: S.stars, ach: S.ach
      }));
    } catch (e) {}
  }
  function fresh() {
    var sv = loadSave();
    S = {
      order: 1, score: 0, combo: 0, maxCombo: 0, coins: sv.coins || 0,
      hp: 3, hpMax: sv.hpMax || 3, finger: sv.finger || 1,
      unlocked: sv.unlocked || 1, stars: sv.stars || [], ach: sv.ach || [],
      items: { freeze: 1, blast: 1, shield: 1, double: 1 },
      shieldOn: false, doubleOn: false, freezeUntil: 0,
      batch: 0, batches: 2, bubbles: [], orderColor: 0, orderNeed: 8, orderGot: 0,
      timeLeft: 20, running: false, over: false, pending: 'start', last: 0, wrong: 0, popped: 0
    };
    window.__BW_STATE = S;
    popAnims = [];
    cancelAnimationFrame(raf);
    if (S.pending !== 'start') $('overlay').classList.add('hidden');
    hud(); renderMap();
  }
  function cfg(no) {
    var tier = no <= 3 ? 0 : no <= 6 ? 1 : no <= 9 ? 2 : no <= 11 ? 3 : 4;
    return {
      batches: [2, 3, 3, 4, 4][tier],
      count: [20, 30, 36, 42, 48][tier],
      time: [20, 18, 16, 14, 12][tier],
      need: [8, 12, 15, 18, 22][tier],
      special: tier >= 1,
      boss: no === 12
    };
  }
  function mult() { return Math.min(3, 1 + Math.floor(S.combo / 5) * .5); }
  function hud() {
    $('score').textContent = S.score;
    $('combo').textContent = S.combo + ' ×' + mult().toFixed(1);
    $('hp').textContent = '❤'.repeat(Math.max(0, S.hp)) + '·'.repeat(Math.max(0, S.hpMax - S.hp));
    $('coins').textContent = S.coins;
    $('best').textContent = YG.best(BEST_KEY) || 0;
    $('lvTag').textContent = '第 ' + S.order + ' 单 · ' + ORDER_NAMES[S.order - 1];
    $('lvTag').classList.toggle('boss', S.order === 12);
    $('waveText').innerHTML = '订单 <b>捏破 ' + S.orderNeed + ' 个' + CNAME[S.orderColor] + '泡泡</b> · 批次 ' + S.batch + '/' + S.batches + ' · 已交 <b>' + S.orderGot + '/' + S.orderNeed + '</b>';
    $('waveBar').style.width = Math.min(100, S.orderGot / S.orderNeed * 100) + '%';
    $('timeTag').textContent = Math.max(0, S.timeLeft).toFixed(1) + 's';
    $('nFreeze').textContent = '×' + S.items.freeze + ' · ¥' + ITEM_COST.freeze;
    $('nBlast').textContent = '×' + S.items.blast + ' · ¥' + ITEM_COST.blast;
    $('nShield').textContent = '×' + S.items.shield + (S.shieldOn ? ' 已开' : '') + ' · ¥' + ITEM_COST.shield;
    $('nDouble').textContent = '×' + S.items.double + (S.doubleOn ? ' 生效' : '') + ' · ¥' + ITEM_COST.double;
    $('fingerBonus').textContent = (S.finger - 1) * 3;
    $('fingerCost').textContent = 60 + S.finger * 40;
    $('hpMax').textContent = S.hpMax;
    $('hpCost').textContent = 80 + (S.hpMax - 3) * 60;
  }
  function renderMap() {
    $('map').innerHTML = Array.apply(null, { length: 12 }).map(function (_, i) {
      var n = i + 1;
      var done = S.stars.indexOf(n) >= 0;
      var cls = 'map-cell' + (done ? ' done' : n === S.order ? ' open' : n <= S.unlocked ? ' open' : '') + (n === 12 ? ' boss' : '');
      return '<div class="' + cls + '" data-order="' + n + '" title="第' + n + '单">' + n + '</div>';
    }).join('');
  }
  function floatText(txt, color, x, y) {
    var d = document.createElement('div');
    d.className = 'float'; d.textContent = txt; d.style.color = color || '#a3e635';
    d.style.left = ((x || window.innerWidth / 2) - 18) + 'px';
    d.style.top = ((y || window.innerHeight / 2) - 30) + 'px';
    document.body.appendChild(d);
    setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 820);
  }
  function banner(txt) {
    var b = $('stage').querySelector('.banner');
    b.textContent = txt; b.classList.add('show');
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(function () { b.classList.remove('show'); }, 1200);
  }
  function startOrder(no) {
    var c = cfg(no);
    S.order = no; S.batch = 1; S.batches = c.batches; S.combo = 0; S.wrong = 0; S.popped = 0;
    S.hp = S.hpMax; S.shieldOn = false; S.doubleOn = false; S.freezeUntil = 0;
    S.running = true; S.over = false; S.pending = 'play';
    $('overlay').classList.add('hidden'); hud(); renderMap();
    banner(no === 12 ? '⚔️ 泡泡巨兽 · 终极订单' : '第 ' + no + ' 单 · ' + ORDER_NAMES[no - 1]);
    buildBatch();
    S.last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function start() { S.score = 0; S.items = { freeze: 1, blast: 1, shield: 1, double: 1 }; startOrder(1); }
  function buildBatch() {
    var c = cfg(S.order);
    S.orderColor = YG.randInt(c.boss ? 4 : 3); // BOSS 关也会出金色
    S.orderGot = 0;
    S.bubbles = [];
    var cols = 6, rows = 5;
    for (var r = 0; r < rows; r++) for (var cc = 0; cc < cols; cc++) {
      var kind = 'normal', color = YG.randInt(3), need = 1;
      var rand = Math.random();
      if (c.special) {
        if (rand < .10) kind = 'gold';
        else if (rand < .20) kind = 'bomb';
        else if (rand < .32) kind = 'ice';
      }
      if (kind === 'gold') color = 3;
      if (kind === 'ice') need = 2 + YG.randInt(2);
      if (c.boss && rand > .90) { kind = 'beast'; need = 5; color = S.orderColor; }
      // 保证订单色泡泡足够
      if (kind === 'normal' && cc === 0 && r === 0) color = S.orderColor;
      S.bubbles.push({ x: 40 + cc * 66, y: 110 + r * 74, color: color, kind: kind,
        need: need, hits: 0, alive: true });
    }
    // 补足订单色数量
    var have = S.bubbles.filter(function (b) { return b.color === S.orderColor && b.kind !== 'bomb'; }).length;
    if (have < S.orderNeed) {
      var need = S.orderNeed - have;
      for (var k = 0; k < need && k < S.bubbles.length; k++) {
        var b = S.bubbles[k];
        if (b.color !== S.orderColor && b.kind !== 'bomb') b.color = S.orderColor;
      }
    }
    popAnims = [];
    hud();
  }
  function useItem(key) {
    if (!S.running || S.items[key] <= 0) return;
    S.items[key]--;
    if (key === 'freeze') { S.freezeUntil = performance.now() + 5000; banner('⏱ 冻结 5 秒'); }
    else if (key === 'blast') {
      var cleared = 0;
      S.bubbles.forEach(function (b) {
        if (b.alive && b.kind !== 'bomb' && b.color === S.orderColor) { popBubble(b, true); cleared++; }
      });
      banner('💥 爆破 ' + cleared + ' 个目标');
    } else if (key === 'shield') { S.shieldOn = true; banner('🛡 护盾已展开'); }
    else if (key === 'double') { S.doubleOn = true; banner('💎 双倍分生效'); }
    YG.good(); hud();
  }
  function upgrade(kind) {
    if (kind === 'finger') {
      var c = 60 + S.finger * 40;
      if (S.coins < c || S.finger >= 6) return;
      S.coins -= c; S.finger++;
    } else {
      var h = 80 + (S.hpMax - 3) * 60;
      if (S.coins < h || S.hpMax >= 6) return;
      S.coins -= h; S.hpMax++;
    }
    writeSave(); hud(); floatText('升级成功！', '#a3e635'); YG.good();
  }
  function popBubble(b, silent) {
    b.alive = false; S.popped++;
    popAnims.push({ x: b.x, y: b.y, color: COLORS[b.color], t: .3 });
    if (!silent) {
      var base = b.kind === 'gold' ? 30 : b.kind === 'beast' ? 60 : 8;
      var gain = Math.round((base + (S.finger - 1) * 3) * mult() * (S.doubleOn ? 2 : 1));
      S.score += gain;
      floatText('+' + gain, b.kind === 'gold' ? '#f4c95d' : '#a3e635',
        cv.getBoundingClientRect().left + b.x / W * cv.getBoundingClientRect().width,
        cv.getBoundingClientRect().top + b.y / H * cv.getBoundingClientRect().height);
      YG.tone(340 + b.color * 80, .06, 'sine', .05);
    }
    if (b.kind === 'gold' && !silent) S.coins += 6;
  }
  function popAt(x, y) {
    if (!S.running) return;
    var hit = null;
    for (var i = S.bubbles.length - 1; i >= 0; i--) {
      var b = S.bubbles[i];
      if (!b.alive) continue;
      var dx = x - b.x, dy = y - b.y;
      if (dx * dx + dy * dy <= 22 * 22) { hit = b; break; }
    }
    if (!hit) return;
    if (hit.kind === 'bomb') {
      if (S.shieldOn) { S.shieldOn = false; hit.alive = false; banner('🛡 护盾抵挡炸弹'); floatText('挡下!', '#c084fc'); }
      else { S.hp--; S.combo = 0; S.wrong++; floatText('💣 -1❤', '#f87171'); YG.bad();
        hit.alive = false; if (S.hp <= 0) { hud(); failOrder(); return; } }
      hud(); return;
    }
    hit.hits++;
    if (hit.hits >= hit.need) popBubble(hit, false);
    else { YG.tone(220, .05, 'square', .04); floatText('裂', '#bae6fd'); }
    // 订单计数
    if (hit.color === S.orderColor && hit.hits >= hit.need) {
      S.orderGot++; S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
      if (S.combo % 5 === 0) banner('连击 ×' + mult().toFixed(1));
    } else if (hit.color !== S.orderColor) {
      S.combo = 0;
    }
    hud();
    if (S.orderGot >= S.orderNeed) {
      if (S.batch >= S.batches) passOrder();
      else { S.batch++; buildBatch(); banner('第 ' + S.batch + ' 批'); }
    }
  }
  function update(dt, now) {
    if (!S.running) return;
    if (now >= S.freezeUntil) S.timeLeft -= dt;
    if (S.timeLeft <= 0) failOrder();
  }
  function draw(now) {
    ctx.fillStyle = '#07120d'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(163,230,53,.04)';
    for (var y = 0; y < H; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    // 订单条
    ctx.fillStyle = 'rgba(163,230,53,.12)'; ctx.fillRect(0, 62, W, 6);
    ctx.fillStyle = '#a3e635'; ctx.fillRect(0, 62, W * Math.min(1, S.orderGot / S.orderNeed), 6);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#86efac'; ctx.font = '16px sans-serif';
    ctx.fillText('订单：捏破 ' + S.orderNeed + ' 个 ' + CNAME[S.orderColor] + ' 泡泡', W / 2, 30);
    ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif';
    ctx.fillText('连击 ' + S.combo + ' ×' + mult().toFixed(1) + ' · ' + Math.max(0, S.timeLeft).toFixed(1) + 's', W / 2, 86);
    // 泡泡
    S.bubbles.forEach(function (b) {
      if (!b.alive) {
        ctx.fillStyle = 'rgba(255,255,255,.03)'; ctx.beginPath(); ctx.arc(b.x, b.y, 18, 0, 7); ctx.fill(); return;
      }
      var col = b.kind === 'bomb' ? '#4b5563' : COLORS[b.color];
      var g = ctx.createRadialGradient(b.x - 6, b.y - 7, 2, b.x, b.y, 20);
      g.addColorStop(0, '#eafff2'); g.addColorStop(.45, col); g.addColorStop(1, '#0a1f14');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b.x, b.y, 19, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1; ctx.stroke();
      if (b.kind === 'bomb') { ctx.fillStyle = '#fca5a5'; ctx.font = '18px sans-serif'; ctx.fillText('💣', b.x, b.y); }
      else if (b.kind === 'gold') { ctx.fillStyle = '#fff'; ctx.font = '11px sans-serif'; ctx.fillText('★', b.x, b.y); }
      else if (b.kind === 'ice') { ctx.strokeStyle = '#bae6fd'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(b.x, b.y, 22, 0, 7); ctx.stroke();
        ctx.fillStyle = '#bae6fd'; ctx.font = '10px sans-serif'; ctx.fillText(b.need - b.hits, b.x, b.y); }
      else if (b.kind === 'beast') { ctx.fillStyle = '#fff'; ctx.font = '10px sans-serif'; ctx.fillText('巨兽 ' + (b.need - b.hits), b.x, b.y); }
      else if (b.color === S.orderColor) { ctx.strokeStyle = '#f4c95d'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(b.x, b.y, 23, 0, 7); ctx.stroke(); }
    });
    // 破裂动画
    popAnims.forEach(function (a) {
      ctx.globalAlpha = a.t / .3; ctx.strokeStyle = a.color; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(a.x, a.y, 19 + (1 - a.t / .3) * 14, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
    });
  }
  function starsFor() {
    if (S.wrong === 0 && S.hp === S.hpMax) return 3;
    if (S.wrong <= 1) return 2;
    return 1;
  }
  function checkAch() {
    function add(id, name) { if (S.ach.indexOf(id) < 0) { S.ach.push(id); floatText('🏅 ' + name, '#f4c95d'); } }
    if (S.maxCombo >= 30) add('combo30', '连击大师');
    if (S.wrong === 0 && S.order >= 3) add('clean', '零误碰工匠');
    if (S.order === 12) add('boss', '巨兽终结者');
  }
  function grantItems() {
    var pool = ['freeze', 'blast', 'shield', 'double'];
    var n = S.order === 12 ? 2 : 1;
    for (var i = 0; i < n; i++) S.items[pool[YG.randInt(pool.length)]]++;
  }
  function passOrder() {
    S.running = false;
    var st = starsFor();
    if (S.stars.indexOf(S.order) < 0) S.stars.push(S.order);
    if (S.order + 1 > S.unlocked && S.order < 12) S.unlocked = S.order + 1;
    var reward = (20 + S.order * 5 + st * 15) * (S.order === 12 ? 2 : 1);
    S.coins += reward; grantItems(); checkAch();
    writeSave(); renderMap(); hud();
    var isNew = YG.best(BEST_KEY, S.score);
    $('ovTitle').textContent = S.order === 12 ? '👑 泡泡巨兽已被驯服' : '第 ' + S.order + ' 单交付完成';
    $('ovText').innerHTML = '本单 ' + S.score + ' 分 · ' + '★'.repeat(st) + '☆'.repeat(3 - st) +
      '<br>最高连击 ' + S.maxCombo + ' · 金币 +' + reward + (isNew ? ' 🎉 新纪录！' : '') +
      (S.order < 12 ? '<br>下一单 · ' + ORDER_NAMES[S.order] : '');
    $('ovAgain').textContent = S.order < 12 ? '接下一单' : '再玩一次';
    S.pending = S.order < 12 ? 'next' : 'restart';
    $('overlay').classList.remove('hidden'); YG.good();
  }
  function failOrder() {
    S.running = false;
    S.coins = Math.floor(S.coins * .5);
    writeSave(); hud();
    var isNew = YG.best(BEST_KEY, S.score);
    $('ovTitle').textContent = S.hp <= 0 ? '泡泡爆掉了' : '订单超时';
    $('ovText').innerHTML = '本单 ' + S.score + ' 分 · 交付 ' + S.orderGot + '/' + S.orderNeed +
      (isNew ? ' 🎉 新纪录！' : '') + '<br>金币损失一半，可重试本单';
    $('ovAgain').textContent = '重试本单'; S.pending = 'retry';
    $('overlay').classList.remove('hidden'); YG.bad();
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - S.last) / 1000 || 0); S.last = ts;
    if (S.running) { update(dt, ts); popAnims.forEach(function (a) { a.t -= dt; }); popAnims = popAnims.filter(function (a) { return a.t > 0; }); }
    draw(ts);
  }
  // 事件
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    popAt(x, y);
  });
  $('stage').querySelectorAll('.item-btn').forEach(function (b) {
    b.addEventListener('click', function () { useItem(b.getAttribute('data-item')); });
  });
  $('stage').querySelectorAll('[data-up]').forEach(function (b) {
    b.addEventListener('click', function () { upgrade(b.getAttribute('data-up')); });
  });
  $('map').addEventListener('click', function (e) {
    var c = e.target.closest('[data-order]'); if (!c) return;
    var no = Number(c.getAttribute('data-order'));
    if (no > S.unlocked) return;
    S.score = 0; startOrder(no);
  });
  $('ovAgain').addEventListener('click', function () {
    if (S.pending === 'next') startOrder(Math.min(12, S.order + 1));
    else if (S.pending === 'retry') startOrder(S.order);
    else start();
  });
  $('newBtn').addEventListener('click', start);
  fresh(); raf = requestAnimationFrame(loop);
})();
