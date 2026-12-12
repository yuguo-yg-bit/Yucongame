/* 玉国游戏 · 火眼金睛：神探寻异录 —— 12 案 / 四章 / 网格递进 / 差异类型 / 道具 / 线索 / 幻影 BOSS */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = 480, H = 560;
  var KEY = 'odd_one_out';
  var SETS = [
    ['🍎', '🍏'], ['😀', '😃'], ['🐶', '🐕'], ['⭐', '🌟'], ['🌸', '🌺'], ['🚗', '🚙'],
    ['🍋', '🍊'], ['🐱', '🐈'], ['⚽', '🏀'], ['🎈', '🎀'], ['📚', '📖'], ['🍇', '🫐'],
    ['🐝', '🐛'], ['🌞', '🌝'], ['🍉', '🍈'], ['🏠', '🏡'], ['🦊', '🦌'], ['🎁', '🎍']
  ];
  var CHAPTERS = ['第一章 · 市井', '第二章 · 宫廷', '第三章 · 山林', '终章 · 幻境'];
  var CASES = [
    { n: '市井失窃', size: 3, time: 8, kind: 'shape' },
    { n: '米铺猫腻', size: 3, time: 7.5, kind: 'shape' },
    { n: '街头卖艺', size: 3, time: 7, kind: 'shape' },
    { n: '宫灯疑云', size: 4, time: 7, kind: 'rotate' },
    { n: '御膳房秘', size: 4, time: 6.5, kind: 'rotate' },
    { n: '太监名录', size: 4, time: 6, kind: 'shape' },
    { n: '山林足迹', size: 5, time: 6, kind: 'size' },
    { n: '猎户木屋', size: 5, time: 5.5, kind: 'rotate' },
    { n: '溪边倒影', size: 5, time: 5.5, kind: 'size' },
    { n: '幻境入口', size: 5, time: 5.5, kind: 'jitter' },
    { n: '镜中幻影', size: 5, time: 5, kind: 'jitter' },
    { n: '幻影终局', size: 6, time: 7, kind: 'boss', boss: true }
  ];
  var ITEM_COST = { zoom: 30, time: 35, insight: 55 };
  var S = {}, P = {}, raf = 0, last = 0, bannerTimer = 0, zoomTimer = 0, insightTimer = 0;

  function loadP() {
    function j(k, def) { try { return JSON.parse(localStorage.getItem('yuconfin_oo_' + k)) || def; } catch (e) { return def; } }
    P.items = j('items', { zoom: 1, time: 1, insight: 0 });
    P.stars = j('stars', []);
    P.clues = j('clues', 0);
    P.unlocked = j('unlocked', 1);
    P.ach = j('ach', {});
  }
  function saveP() {
    try {
      localStorage.setItem('yuconfin_oo_items', JSON.stringify(P.items));
      localStorage.setItem('yuconfin_oo_stars', JSON.stringify(P.stars));
      localStorage.setItem('yuconfin_oo_clues', JSON.stringify(P.clues));
      localStorage.setItem('yuconfin_oo_unlocked', JSON.stringify(P.unlocked));
      localStorage.setItem('yuconfin_oo_ach', JSON.stringify(P.ach));
    } catch (e) {}
  }
  function fresh() {
    S = { idx: 0, score: 0, combo: 0, coins: 0, grid: [], target: -1, size: 3,
      timeLeft: 8, timeMax: 8, running: false, over: false, phase: 'idle',
      bossFound: 0, bossNeed: 5, pending: 'start', kind: 'shape', base: '', odd: '',
      zoomAt: -9, insightAt: -9, hintCell: -1 };
  }
  function mult() { return Math.min(3, 1 + Math.floor(S.combo / 3) * 0.5); }
  function hud() {
    $('score').textContent = S.score;
    $('extra').textContent = S.combo + ' ×' + mult().toFixed(1);
    $('coins').textContent = S.coins;
    $('clues').textContent = P.clues + '/12';
    $('best').textContent = YG.best(KEY + '_best') || 0;
    var cs = CASES[S.idx];
    $('lvTag').textContent = '第 ' + (S.idx + 1) + ' 案 · ' + cs.n;
    $('lvTag').classList.toggle('boss', !!cs.boss);
    $('caseInfo').innerHTML = cs.size + '×' + cs.size + ' · ' + kindName(cs.kind) + ' · ' + (cs.boss ? '连找 5 次' : '1 处破绽');
    $('timeTag').textContent = Math.max(0, S.timeLeft).toFixed(1) + 's';
    document.querySelectorAll('.chapter').forEach(function (el) { el.classList.toggle('cur', parseInt(el.dataset.ch, 10) === Math.floor(S.idx / 3)); });
    renderClues();
  }
  function kindName(k) { return { shape: '形状破绽', rotate: '朝向破绽', size: '大小破绽', jitter: '动态干扰', boss: '多重伪装' }[k] || '破绽'; }
  function renderClues() {
    $('clueBar').innerHTML = Array.apply(null, { length: 12 }).map(function (_, i) {
      return '<div class="clue' + (i < P.clues ? ' got' : '') + '"></div>';
    }).join('');
  }
  function banner(txt, color) {
    var b = $('banner'); b.textContent = txt; b.style.color = color || '#a3e635'; b.classList.add('show');
    clearTimeout(bannerTimer); bannerTimer = setTimeout(function () { b.classList.remove('show'); }, 1100);
  }

  function buildGrid() {
    var cs = CASES[S.idx], n = cs.size * cs.size;
    var pair = SETS[YG.randInt(SETS.length)];
    S.base = pair[0]; S.odd = pair[1];
    if (Math.random() < .5) { var t = S.base; S.base = S.odd; S.odd = t; }
    S.size = cs.size; S.kind = cs.kind;
    S.target = YG.randInt(n);
    S.grid = [];
    for (var i = 0; i < n; i++) {
      S.grid.push({ emoji: S.base, rot: 0, scale: 1, jitter: false, found: false });
    }
    var o = S.grid[S.target];
    o.emoji = S.odd;
    if (cs.kind === 'rotate') o.rot = (Math.random() < .5 ? 90 : 180) * Math.PI / 180;
    if (cs.kind === 'size') o.scale = Math.random() < .5 ? 0.62 : 1.42;
    if (cs.kind === 'jitter' || cs.kind === 'boss') { o.jitter = true; o.rot = (Math.random() < .5 ? -18 : 18) * Math.PI / 180; o.scale = 1.18; }
    S.timeMax = cs.time; S.timeLeft = cs.time;
  }

  function cellRect(i) {
    var top = 92, gridH = H - top - 70, cs = S.size;
    var cellW = W / cs, cellH = gridH / cs;
    var r = Math.floor(i / cs), c = i % cs;
    return { x: c * cellW, y: top + r * cellH, w: cellW, h: cellH };
  }

  function tapCell(x, y) {
    if (!S.running || S.phase !== 'play') return;
    var cs = S.size, c = Math.floor(x / (W / cs));
    var top = 92, gridH = H - top - 70, cellH = gridH / cs;
    var r = Math.floor((y - top) / cellH);
    if (c < 0 || c >= cs || r < 0 || r >= cs) return;
    var i = r * cs + c;
    if (S.grid[i].found) return;
    if (i === S.target) {
      S.grid[i].found = true; S.combo++;
      var gain = Math.round((10 + S.timeLeft * 6) * mult());
      S.score += gain;
      if (S.kind === 'boss') {
        S.bossFound++;
        banner('识破伪装 ' + S.bossFound + '/' + S.bossNeed + ' +' + gain);
        YG.tone(500 + S.bossFound * 80, .1, 'sine', .06);
        if (S.bossFound >= S.bossNeed) { endCase(true); return; }
        buildGrid();
      } else { endCase(true); return; }
    } else {
      S.combo = 0; S.timeLeft -= 0.9; S.score = Math.max(0, S.score - 8);
      S.grid[i].found = true;
      // 误点后短暂恢复该格，避免卡死
      var self = i; setTimeout(function () { if (S.grid[self]) S.grid[self].found = false; }, 500);
      banner('看错了 −0.9s', '#f87171'); YG.bad();
    }
    hud();
  }

  function endCase(win) {
    S.running = false; S.phase = 'idle';
    var stars = 0;
    if (win) {
      var ratio = S.timeLeft / S.timeMax;
      stars = ratio > 0.55 ? 3 : ratio > 0.28 ? 2 : 1;
      var reward = 15 + S.idx * 3 + stars * 6;
      S.coins += reward;
      var old = P.stars[S.idx] || 0;
      if (stars > old) {
        P.stars[S.idx] = stars;
        if (old === 0) P.clues = Math.min(12, P.clues + 1);
      }
      if (S.idx + 2 > P.unlocked) P.unlocked = Math.min(12, S.idx + 2);
      if (S.combo >= 8) P.ach.eye8 = true;
      if (S.idx === 11) P.ach.boss = true;
      if (P.clues >= 12) P.ach.clues = true;
      saveP();
    }
    var isNew = YG.best(KEY + '_best', S.score);
    $('ovTitle').textContent = win ? ('第 ' + (S.idx + 1) + ' 案告破 · ' + '★'.repeat(stars) + '☆'.repeat(3 - stars)) : '线索中断 · 调查失败';
    $('ovText').innerHTML = (win ? '识破幻影伪装，获得金币 <b>+' + (15 + S.idx * 3 + stars * 6) + '</b>' : '时间耗尽，幻影逃脱了。') +
      '<br>得分 <b>' + S.score + '</b> · 连对 <b>' + S.combo + '</b> · 线索 <b>' + P.clues + '/12</b>' +
      (S.idx < 11 && win ? '<br>下一案：第 ' + (S.idx + 2) + ' 案 · ' + CASES[S.idx + 1].n : '') +
      (isNew ? '<br>🎉 新纪录！' : '');
    $('ovAgain').textContent = win ? (S.idx >= 11 ? '再来一局' : '进入第 ' + (S.idx + 2) + ' 案') : '重试本案';
    S.pending = win ? (S.idx >= 11 ? 'restart' : 'next') : 'retry';
    $('overlay').classList.remove('hidden'); hud(); renderClues();
    win ? YG.good() : YG.bad();
  }

  function draw() {
    ctx.fillStyle = '#07120d'; ctx.fillRect(0, 0, W, H);
    var cs = CASES[S.idx];
    ctx.fillStyle = '#86efac'; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(CHAPTERS[Math.floor(S.idx / 3)] + ' · ' + cs.n, W / 2, 26);
    // 时间条
    ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(0, 48, W, 8);
    ctx.fillStyle = S.timeLeft > 2 ? '#a3e635' : '#f87171';
    ctx.fillRect(0, 48, W * Math.max(0, S.timeLeft / S.timeMax), 8);
    ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif';
    ctx.fillText('连对 ×' + mult().toFixed(1) + (S.kind === 'boss' ? ' · 幻影 ' + S.bossFound + '/' + S.bossNeed : ''), W / 2, 72);
    // 网格
    for (var i = 0; i < S.grid.length; i++) {
      var cell = S.grid[i], rct = cellRect(i);
      ctx.fillStyle = cell.found ? 'rgba(163,230,53,.06)' : 'rgba(255,255,255,.035)';
      ctx.fillRect(rct.x + 4, rct.y + 4, rct.w - 8, rct.h - 8);
      ctx.strokeStyle = 'rgba(74,222,128,.16)'; ctx.lineWidth = 1;
      ctx.strokeRect(rct.x + 4.5, rct.y + 4.5, rct.w - 9, rct.h - 9);
      if (cell.found) continue;
      var cx = rct.x + rct.w / 2, cy = rct.y + rct.h / 2;
      var jx = cell.jitter ? Math.sin(performance.now() / 90 + i) * 3 : 0;
      var jy = cell.jitter ? Math.cos(performance.now() / 110 + i) * 3 : 0;
      ctx.save(); ctx.translate(cx + jx, cy + jy); ctx.rotate(cell.rot); ctx.scale(cell.scale, cell.scale);
      ctx.font = Math.min(rct.w, rct.h) * 0.6 + 'px sans-serif';
      ctx.fillText(cell.emoji, 0, 0);
      ctx.restore();
      // 洞察符高亮
      if (performance.now() - S.insightAt < 4000 && i === S.target) {
        ctx.strokeStyle = '#f4c95d'; ctx.lineWidth = 3;
        ctx.strokeRect(rct.x + 5, rct.y + 5, rct.w - 10, rct.h - 10);
      }
    }
    if (performance.now() - S.zoomAt < 4000 && S.hintCell >= 0) {
      var zr = cellRect(S.hintCell);
      ctx.strokeStyle = 'rgba(244,201,93,.8)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(zr.x + zr.w / 2, zr.y + zr.h / 2, Math.max(zr.w, zr.h) * 0.65, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif';
    ctx.fillText('点击那个不一样的图标', W / 2, H - 22);
  }

  function loop(ts) {
    if (!S.running) return;
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (S.phase === 'play') {
      S.timeLeft -= dt;
      if (S.timeLeft <= 0) { endCase(false); return; }
      hud();
    }
    draw();
    raf = requestAnimationFrame(loop);
  }

  function beginCase(idx) {
    if (typeof idx === 'number') S.idx = idx;
    S.score = S.idx === 0 ? 0 : S.score;
    S.combo = 0; S.bossFound = 0;
    buildGrid();
    S.running = true; S.phase = 'play';
    $('overlay').classList.add('hidden');
    hud();
    banner('第 ' + (S.idx + 1) + ' 案 · ' + CASES[S.idx].n);
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function start() { fresh(); beginCase(0); }

  function useItem(k) {
    if (!S.running || S.phase !== 'play') { YG.bad(); banner('调查中才能使用'); return; }
    if (P.items[k] > 0) {
      P.items[k]--;
      if (k === 'zoom') { S.hintCell = YG.randInt(S.size * S.size); S.zoomAt = performance.now(); banner('🔍 放大镜：可疑区域已圈出', '#f4c95d'); }
      else if (k === 'time') { S.timeLeft += 5; banner('⏱ 加时 +5s'); }
      else if (k === 'insight') { S.insightAt = performance.now(); banner('🌀 洞察符：答案已标记', '#7dd3fc'); }
      saveP(); hud(); YG.good();
    } else {
      var cost = ITEM_COST[k];
      if (S.coins < cost) { YG.bad(); banner('金币不足'); return; }
      S.coins -= cost; P.items[k]++; saveP(); hud(); banner('购入成功'); YG.click();
    }
  }

  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect();
    tapCell((e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H);
    e.preventDefault();
  });
  document.querySelector('.side').addEventListener('click', function (e) {
    var it = e.target.closest('.item');
    if (it) useItem(it.dataset.item);
  });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () {
    YG.click();
    if (S.pending === 'next') beginCase(S.idx + 1);
    else if (S.pending === 'retry') beginCase(S.idx);
    else start();
  });

  // 只读调试接口（供自动化质检读取目标格，不影响玩法）
  window.__OO_DEBUG = function () {
    return { idx: S.idx, target: S.target, size: S.size, running: S.running, phase: S.phase, score: S.score };
  };

  loadP(); fresh(); hud(); renderClues(); draw();
  $('ovTitle').textContent = '神探寻异录';
  $('ovText').innerHTML = '千面幻影在玉国作案。找出每幅证物图中唯一的异类，识破伪装、收集线索。十二桩案件分四章，越往后破绽越细微，还有动态干扰。终局直面幻影。';
  $('ovAgain').textContent = '开始调查';
  $('overlay').classList.remove('hidden');
})();
