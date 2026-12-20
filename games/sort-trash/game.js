/* 玉国游戏 · 城市环卫大亨：12 经营日 / 真实资源循环 / 处理线升级 / 分拣员 / 天候 / BOSS 垃圾潮 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var SAVE_KEY = 'sort_trash_save', BEST_KEY = 'sort_trash_best';
  var BINS = [
    { name: '可回收', icon: '♻️', color: '#60a5fa', pay: 18, cycle: 2.4 },
    { name: '厨余', icon: '🍂', color: '#a3e635', pay: 10, cycle: 3.2 },
    { name: '有害', icon: '☣️', color: '#f87171', pay: 25, cycle: 4.2 },
    { name: '其他', icon: '🗑️', color: '#9ca3af', pay: 6, cycle: 1.4 }
  ];
  var ITEMS = [
    ['📰', 0], ['🥤', 0], ['📦', 0], ['🔋', 2], ['💊', 2], ['🌡️', 2],
    ['🍎', 1], ['🥬', 1], ['🍚', 1], ['🧻', 3], ['🚬', 3], ['🧴', 3]
  ];
  var DAY_NAMES = ['开站', '街角试点', '社区铺开', '雨季来临', '分类宣传', '节假日高峰',
    '设备升级', '检查风波', '满负荷运转', '城市合约', '声名远扬', '垃圾潮决战'];
  var WEATHERS = [
    { ic: '☀️', name: '晴天', mix: [1, 1, 1, 1] },
    { ic: '🌧️', name: '雨天', mix: [1, 1, 1, 2.2] },
    { ic: '🎉', name: '节假日', mix: [1, 2.2, .8, 1] },
    { ic: '📋', name: '检查日', mix: [1, 1, 1.6, 1] },
    { ic: '🌪️', name: '垃圾潮', mix: [1.4, 1.4, 1.4, 1.6] }
  ];
  var S = {}, last = 0, raf = 0, bannerTimer = null, floaters = [];

  function loadSave() { try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch (e) { return {}; } }
  function writeSave() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        unlocked: S.unlocked, coins: S.coins, rep0: S.rep0, lines: S.lines,
        workers: S.workers, stars: S.stars, ach: S.ach
      }));
    } catch (e) {}
  }
  function fresh() {
    var sv = loadSave();
    S = {
      day: 1, score: 0, combo: 0, maxCombo: 0, coins: sv.coins || 0, rep: 10, rep0: sv.rep0 || 10,
      unlocked: sv.unlocked || 1, lines: sv.lines || [1, 1, 1, 1], workers: sv.workers || 0,
      stars: sv.stars || [], ach: sv.ach || [],
      queues: [[], [], [], []], fatigue: 0, sorted: 0, target: 40, dayTime: 60,
      items: [], dropT: 0.9, weather: WEATHERS[0], running: false, over: false,
      pending: 'start', last: 0, bigItems: 0
    };
    window.__ST_STATE = S;
    cancelAnimationFrame(raf);
    if (S.pending !== 'start') $('overlay').classList.add('hidden');
    hud(); renderMap();
  }
  function cfg(day) {
    var tier = day <= 3 ? 0 : day <= 6 ? 1 : day <= 9 ? 2 : day <= 11 ? 3 : 4;
    return {
      dropT: [.95, .78, .62, .52, .46][tier],
      target: [40, 70, 100, 130, 180][tier] + (day - 1) * 2,
      dayTime: 60,
      weather: day === 12 ? WEATHERS[4] : WEATHERS[(day - 1) % 4],
      boss: day === 12
    };
  }
  function lineCap(i) { return 2 + (S.lines[i] - 1); }
  function lineCycle(i) { return Math.max(.7, BINS[i].cycle - (S.lines[i] - 1) * .45); }
  function mult() { return Math.min(3, 1 + Math.floor(S.combo / 5) * .5); }
  function hud() {
    $('score').textContent = S.score;
    $('extra').textContent = S.combo + ' ×' + mult().toFixed(1);
    $('rep').textContent = Math.max(0, S.rep) + '/10';
    $('coins').textContent = S.coins;
    $('best').textContent = YG.best(BEST_KEY) || 0;
    $('lvTag').textContent = '第 ' + S.day + ' 日 · ' + DAY_NAMES[S.day - 1];
    $('lvTag').classList.toggle('boss', S.day === 12);
    $('weatherTag').textContent = S.weather.ic + ' ' + S.weather.name;
    $('waveText').innerHTML = '已处理 <b>' + S.sorted + '/' + S.target + '</b> 件 · 声望 <b>' + Math.max(0, S.rep) + '</b>';
    $('waveBar').style.width = Math.min(100, S.sorted / S.target * 100) + '%';
    $('timeTag').textContent = Math.max(0, Math.ceil(S.dayTime)) + 's';
    for (var i = 0; i < 4; i++) {
      $('slots' + i).textContent = S.queues[i].length + '/' + lineCap(i);
      $('cost' + i).textContent = 60 + S.lines[i] * 50;
    }
    $('workers').textContent = S.workers;
    $('fatigue').textContent = Math.round(S.fatigue);
    $('wage').textContent = 30;
    $('hireCost').textContent = 100 + S.workers * 60;
  }
  function renderMap() {
    $('map').innerHTML = Array.apply(null, { length: 12 }).map(function (_, i) {
      var n = i + 1;
      var done = S.stars.indexOf(n) >= 0;
      var cls = 'map-cell' + (done ? ' done' : n === S.day ? ' open' : n <= S.unlocked ? ' open' : '') + (n === 12 ? ' boss' : '');
      return '<div class="' + cls + '" data-day="' + n + '" title="第' + n + '日">' + n + '</div>';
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
  function weightedBin() {
    var m = S.weather.mix, total = m[0] + m[1] + m[2] + m[3], r = Math.random() * total, acc = 0;
    for (var i = 0; i < 4; i++) { acc += m[i]; if (r <= acc) return i; }
    return 3;
  }
  function startDay(day) {
    var c = cfg(day);
    S.day = day; S.weather = c.weather; S.target = c.target; S.dayTime = c.dayTime;
    S.dropT = c.dropT; S.combo = 0; S.sorted = 0; S.rep = S.rep0;
    S.queues = [[], [], [], []]; S.fatigue = 0; S.items = []; S.bigItems = 0;
    S.running = true; S.over = false; S.pending = 'play'; S.last = performance.now();
    $('overlay').classList.add('hidden');
    hud(); renderMap();
    banner('第 ' + day + ' 日 · ' + c.weather.ic + c.weather.name);
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function start() { S.score = 0; startDay(1); }
  function pickItem(bin) {
    var pool = ITEMS.filter(function (it) { return it[1] === bin; });
    return pool[YG.randInt(pool.length)];
  }
  function spawn(worker) {
    var bin = weightedBin();
    var it = pickItem(bin);
    var big = cfg(S.day).boss && Math.random() < .18 && bin === 3;
    S.items.push({ e: big ? '🗑️' : it[0], bin: bin, x: 40 + Math.random() * (W - 80), y: -24,
      v: 52 + S.day * 1.8, need: big ? 2 : 1, hits: 0, big: big, byWorker: !!worker });
  }
  function enqueue(bin) {
    if (S.queues[bin].length >= lineCap(bin)) return false;
    S.queues[bin].push({ t: lineCycle(bin), paid: false });
    return true;
  }
  function sortAt(idx, bin, worker) {
    if (!S.running || idx < 0 || idx >= S.items.length) return false;
    var it = S.items[idx];
    it.hits++;
    if (it.hits < it.need) { YG.tone(300, .05, 'square', .04); return true; }
    if (it.bin !== bin) {
      var penalty = (bin === 2 && cfg(S.day).weather === WEATHERS[3]) ? 45 : 15;
      S.coins = Math.max(0, S.coins - penalty); S.combo = 0; S.rep--;
      floatText('投错 -' + penalty, '#f87171'); YG.bad();
      S.items.splice(idx, 1); hud();
      if (S.rep <= 0) { failDay(); return true; }
      return true;
    }
    if (!enqueue(bin)) { floatText('槽位已满!', '#f4c95d'); YG.tone(160, .1, 'square', .04); return false; }
    S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
    S.sorted++;
    floatText('+' + BINS[bin].pay + (worker ? ' (助手)' : ''), BINS[bin].color);
    YG.tone(380 + bin * 90, .06, 'sine', .05);
    S.items.splice(idx, 1); hud();
    if (S.sorted >= S.target) passDay();
    return true;
  }
  function processQueues(dt) {
    for (var b = 0; b < 4; b++) {
      for (var j = 0; j < S.queues[b].length; j++) {
        var q = S.queues[b];
        q[j].t -= dt;
        if (q[j].t <= 0) {
          var pay = Math.round(BINS[b].pay * mult() * (q[j].paid ? .5 : 1));
          S.coins += pay; S.score += pay;
          q.splice(j, 1); j--;
          floatText('产出 +' + pay, '#a3e635');
        }
      }
    }
  }
  function workerAct(dt) {
    if (S.workers <= 0 || S.fatigue >= 100) return;
    S.fatigue = Math.min(100, S.fatigue + dt * 1.6);
    if (S.items.length === 0) return;
    // 每隔约1.6秒帮投一次最低的垃圾
    S._workT = (S._workT || 0) + dt;
    var interval = 1.8 / S.workers;
    if (S._workT >= interval) {
      S._workT = 0;
      var best = -1, by = -1;
      S.items.forEach(function (it, i) { if (it.y > by) { by = it.y; best = i; } });
      if (best >= 0) sortAt(best, S.items[best].bin, true);
    }
  }
  function update(dt) {
    if (!S.running) return;
    S.dayTime -= dt;
    if (S.dayTime <= 0) { if (S.sorted >= S.target) passDay(); else failDay(); return; }
    S.dropT -= dt;
    if (S.dropT <= 0) { S.dropT = cfg(S.day).dropT; spawn(false); }
    for (var i = S.items.length - 1; i >= 0; i--) {
      S.items[i].y += S.items[i].v * dt;
      if (S.items[i].y > H - 92) {
        S.items.splice(i, 1); S.combo = 0; S.rep--;
        floatText('漏投 -1声望', '#f87171'); hud();
        if (S.rep <= 0) { failDay(); return; }
      }
    }
    processQueues(dt);
    workerAct(dt);
  }
  function draw() {
    ctx.fillStyle = '#07120d'; ctx.fillRect(0, 0, W, H);
    // 天候背景
    if (S.weather.ic === '🌧️') {
      ctx.strokeStyle = 'rgba(125,211,252,.12)'; ctx.lineWidth = 1;
      for (var rx = 0; rx < W; rx += 34) { ctx.beginPath(); ctx.moveTo(rx, 0); ctx.lineTo(rx - 18, H); ctx.stroke(); }
    }
    ctx.strokeStyle = 'rgba(163,230,53,.04)';
    for (var y = 0; y < H; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    // 垃圾
    S.items.forEach(function (it) {
      ctx.font = (it.big ? '46px' : '32px') + ' sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(it.e, it.x, it.y);
      if (it.need > 1) { ctx.fillStyle = '#f4c95d'; ctx.font = '10px sans-serif'; ctx.fillText(it.hits + '/' + it.need, it.x, it.y + 22); ctx.fillStyle = '#fff'; }
    });
    // 处理线槽
    var baseY = H - 92;
    ctx.fillStyle = '#0e2a1c'; ctx.fillRect(0, baseY, W, 92);
    var bw = (W - 20) / 4;
    BINS.forEach(function (b, i) {
      var x = 6 + i * (bw + 3), y = baseY + 6;
      ctx.fillStyle = 'rgba(255,255,255,.05)'; ctx.fillRect(x, y, bw - 3, 66);
      ctx.strokeStyle = b.color; ctx.lineWidth = 2; ctx.strokeRect(x + 1, y + 1, bw - 5, 64);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = '24px sans-serif'; ctx.fillText(b.icon, x + (bw - 3) / 2, y + 20);
      ctx.fillStyle = b.color; ctx.font = '11px sans-serif'; ctx.fillText(b.name, x + (bw - 3) / 2, y + 38);
      // 槽位进度条
      var q = S.queues[i];
      ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(x + 4, y + 48, bw - 11, 10);
      q.forEach(function (item, k) {
        var prog = 1 - item.t / lineCycle(i);
        ctx.fillStyle = b.color; ctx.globalAlpha = .4 + prog * .6;
        ctx.fillRect(x + 4 + k * ((bw - 11) / lineCap(i)), y + 48, ((bw - 11) / lineCap(i)) * prog, 10);
        ctx.globalAlpha = 1;
      });
    });
    ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('已处理 ' + S.sorted + '/' + S.target + ' · ' + Math.max(0, Math.ceil(S.dayTime)) + 's', 10, 16);
  }
  function starsFor() {
    if (S.rep >= 10 && S.sorted >= S.target) return 3;
    if (S.rep >= 6) return 2;
    return 1;
  }
  function checkAch() {
    function add(id, name) { if (S.ach.indexOf(id) < 0) { S.ach.push(id); floatText('🏅 ' + name, '#f4c95d'); } }
    if (S.maxCombo >= 20) add('combo20', '分拣快手');
    if (S.day >= 3) add('survive', '环卫熟手');
    if (S.day === 12) add('boss', '城市清道夫');
  }
  function passDay() {
    S.running = false;
    var st = starsFor();
    if (S.stars.indexOf(S.day) < 0) S.stars.push(S.day);
    S.rep0 = Math.min(10, Math.max(6, S.rep + 2));
    if (S.day + 1 > S.unlocked && S.day < 12) S.unlocked = S.day + 1;
    var wage = S.workers * 30;
    S.coins = Math.max(0, S.coins - wage);
    var bonus = S.day * 15 + st * 20;
    S.coins += bonus; S.score += bonus;
    checkAch(); writeSave(); renderMap(); hud();
    var isNew = YG.best(BEST_KEY, S.score);
    $('ovTitle').textContent = S.day === 12 ? '🏙️ 城市环保标杆' : '第 ' + S.day + ' 日达标';
    $('ovText').innerHTML = '处理 ' + S.sorted + ' 件 · ' + '★'.repeat(st) + '☆'.repeat(3 - st) +
      '<br>声望 ' + S.rep + ' · 工资 -' + wage + ' · 达标奖金 +' + bonus + (isNew ? ' 🎉 新纪录！' : '') +
      (S.day < 12 ? '<br>下一日 · ' + DAY_NAMES[S.day] : '');
    $('ovAgain').textContent = S.day < 12 ? '进入下一日' : '再玩一次';
    S.pending = S.day < 12 ? 'next' : 'restart';
    $('overlay').classList.remove('hidden'); YG.good();
  }
  function failDay() {
    S.running = false;
    S.rep0 = 10; S.coins = Math.floor(S.coins * .5);
    writeSave(); hud();
    var isNew = YG.best(BEST_KEY, S.score);
    $('ovTitle').textContent = '站点停业整顿';
    $('ovText').innerHTML = '处理 ' + S.sorted + '/' + S.target + ' 件 · 声望归零' +
      (isNew ? ' 🎉 新纪录！' : '') + '<br>金币损失一半，可重试本日';
    $('ovAgain').textContent = '重试本日'; S.pending = 'retry';
    $('overlay').classList.remove('hidden'); YG.bad();
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - S.last) / 1000 || 0); S.last = ts;
    if (S.running) update(dt);
    draw();
  }
  // 事件
  cv.addEventListener('pointerdown', function (e) {
    if (!S.running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    if (y < H - 92) return;
    var bw = (W - 20) / 4, bin = Math.floor((x - 6) / (bw + 3));
    if (bin < 0 || bin > 3) return;
    var best = -1, by = -1;
    S.items.forEach(function (it, i) { if (it.y > by) { by = it.y; best = i; } });
    if (best >= 0) sortAt(best, bin, false);
  });
  document.addEventListener('keydown', function (e) {
    if (!S.running || !/^[1-4]$/.test(e.key)) return;
    var bin = Number(e.key) - 1, best = -1, by = -1;
    S.items.forEach(function (it, i) { if (it.y > by) { by = it.y; best = i; } });
    if (best >= 0) sortAt(best, bin, false);
  });
  $('stage').querySelectorAll('[data-up]').forEach(function (b) {
    b.addEventListener('click', function () {
      var i = Number(b.getAttribute('data-up')), cost = 60 + S.lines[i] * 50;
      if (S.coins < cost || S.lines[i] >= 5) return;
      S.coins -= cost; S.lines[i]++; writeSave(); hud(); floatText('产能 +', '#a3e635'); YG.good();
    });
  });
  $('stage').querySelectorAll('[data-worker]').forEach(function (b) {
    b.addEventListener('click', function () {
      var act = b.getAttribute('data-worker');
      if (act === 'hire') {
        var cost = 100 + S.workers * 60;
        if (S.coins < cost || S.workers >= 3) return;
        S.coins -= cost; S.workers++;
      } else { S.fatigue = Math.max(0, S.fatigue - 40); }
      writeSave(); hud(); YG.good();
    });
  });
  $('map').addEventListener('click', function (e) {
    var c = e.target.closest('[data-day]'); if (!c) return;
    var day = Number(c.getAttribute('data-day'));
    if (day > S.unlocked) return;
    S.score = 0; startDay(day);
  });
  $('ovAgain').addEventListener('click', function () {
    if (S.pending === 'next') startDay(Math.min(12, S.day + 1));
    else if (S.pending === 'retry') startDay(S.day);
    else start();
  });
  $('newBtn').addEventListener('click', start);
  fresh(); raf = requestAnimationFrame(loop);
})();
