/* 玉国游戏 · 数字速排：数字特工 · 破译档案
 * 12 关 / 4 章 / 诱饵·位移·迷雾干扰 / 连击 / 三道具 / 零号首脑 BOSS / 永久成长 */
(function () {
  'use strict';
  var ID = 'number-sort';
  var $ = function (id) { return document.getElementById(id); };
  var KEY = ID + '_meta';

  // ---------- 永久存档 ----------
  var meta = (function () {
    var m = { level: 1, stars: {}, up: { freeze: 0, xray: 0, erase: 0, combo: 0 }, ach: {}, total: 0, files: {} };
    try { var p = JSON.parse(localStorage.getItem('yuconfin_' + KEY)); if (p) {
      m.level = p.level || 1; m.stars = p.stars || {}; m.up = p.up || m.up;
      m.ach = p.ach || {}; m.total = p.total || 0; m.files = p.files || {};
    } } catch (e) {}
    return m;
  })();
  function save() { try { localStorage.setItem('yuconfin_' + KEY, JSON.stringify(meta)); } catch (e) {} }

  var CH = ['新兵训练', '和密码', '深潜行动', '终局决战'];
  var ACH = [
    { k: 'first', n: '见习特工', d: '破译第一份档案' }, { k: 'combo15', n: '行云流水', d: '连击达到 15' },
    { k: 'perfect', n: '零失误', d: '零错误完成一关' }, { k: 'boss', n: '王牌特工', d: '击败零号首脑' },
    { k: 'files', n: '档案全解', d: '集齐四章档案' }, { k: 'allstar', n: '情报局长', d: '累计 36 颗星' }
  ];
  var UP = [
    { k: 'freeze', n: '冻结时长+', ic: '⏳', max: 3, cost: function (l) { return 200 + l * 160; } },
    { k: 'xray', n: '透视范围+', ic: '🔍', max: 3, cost: function (l) { return 220 + l * 170; } },
    { k: 'erase', n: '纠错+1', ic: '✏️', max: 2, cost: function (l) { return 280 + l * 220; } },
    { k: 'combo', n: '连击上限+', ic: '⚡', max: 2, cost: function (l) { return 320 + l * 260; } }
  ];

  var S = null, running = false, raf = 0, last = 0, shuffleT = 0, toastT = 0, tickT = 0;

  function ach(k) {
    if (meta.ach[k]) return;
    meta.ach[k] = 1; save();
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    if (a) { toast('🏅 成就解锁：' + a.n); YG.good(); }
  }
  function toast(msg) { $('toast').textContent = msg; $('toast').classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { $('toast').classList.remove('show'); }, 2200); }
  function starSum() { var n = 0; for (var k in meta.stars) n += meta.stars[k]; return n; }
  function chapterOf(lv) { return Math.min(3, Math.floor((lv - 1) / 3)); }

  function cfg() {
    var lv = S.level, c = chapterOf(lv);
    var grid = lv <= 3 ? 4 : lv <= 6 ? 4 : lv <= 9 ? 5 : lv <= 11 ? 5 : 6;
    var count = lv === 12 ? 16 : Math.min(20, 8 + lv);
    return {
      grid: grid, count: count, time: lv === 12 ? 60 : Math.max(28, 46 - lv),
      decoy: lv >= 4 && lv <= 6 ? .18 : lv >= 7 ? .22 : 0,
      shuffle: lv >= 7 ? Math.max(3.5, 7 - lv * .2) : 0,
      fog: lv >= 7 && lv <= 9 ? 3 : lv >= 10 ? 5 : 0,
      boss: lv === 12
    };
  }
  function mult() { return 1 + Math.min(2 + meta.up.combo, Math.floor(S.combo / 5)); }

  function buildGrid() {
    var c = cfg(), n = c.count, cells = [];
    for (var i = 1; i <= n; i++) cells.push({ v: i, revealed: true, decoy: false });
    // 迷雾：随机隐藏若干格
    if (c.fog) {
      var idx = YG.shuffle(cells.map(function (_, i) { return i; }));
      for (var f = 0; f < Math.min(c.fog, n - 3); f++) cells[idx[f]].revealed = false;
    }
    // 诱饵：把若干已揭示格的显示值伪装成相似数字
    if (c.decoy) {
      for (var d = 0; d < n; d++) {
        if (cells[d].revealed && Math.random() < c.decoy) {
          cells[d].decoy = true;
          cells[d].show = cells[d].v % 2 === 0 ? cells[d].v - 1 : cells[d].v + 1;
        }
      }
    }
    S.cells = YG.shuffle(cells);
    S.cur = 1; S.shuffleT = c.shuffle; renderGrid();
  }

  function renderGrid() {
    var c = cfg(), g = $('nsGrid');
    g.style.gridTemplateColumns = 'repeat(' + c.grid + ',1fr)';
    g.innerHTML = '';
    S.cells.forEach(function (cell, i) {
      var d = document.createElement('div');
      var done = cell.v < S.cur;
      d.className = 'ns-cell' + (done ? ' done' : '') + (cell.decoy ? ' decoy' : '') + (!cell.revealed ? ' fog' : '');
      d.textContent = done ? cell.v : (!cell.revealed ? '?' : (cell.show || cell.v));
      d.setAttribute('data-i', i);
      g.appendChild(d);
    });
    $('progress').textContent = (S.cur - 1) + '/' + S.cells.length;
    $('time').textContent = Math.max(0, Math.ceil(S.time));
    $('combo').textContent = 'x' + mult();
  }

  function startLevel(lv) {
    S = { level: lv, score: 0, combo: 0, maxCombo: 0, err: 0, time: 0, items: {}, frozenUntil: 0 };
    var c = cfg();
    S.time = c.time;
    S.items = { xray: 1 + meta.up.xray, freeze: 1, erase: 1 + meta.up.erase };
    running = true;
    $('overlay').classList.add('hidden'); $('garage').classList.add('hidden');
    $('hud').classList.remove('hidden'); $('itembar').classList.remove('hidden');
    buildGrid(); updateItems(); updateHud();
    last = performance.now(); shuffleT = c.shuffle;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    toast('🔢 第 ' + lv + ' 关 · ' + CH[chapterOf(lv)] + '　破译 ' + S.cells.length + ' 个节点');
  }

  function tap(i) {
    if (!running) return;
    var cell = S.cells[i];
    // 迷雾格第一次点击只揭开
    if (!cell.revealed) {
      cell.revealed = true; cell.decoy = false;
      renderGrid(); YG.click(); return;
    }
    if (cell.v === S.cur) {
      S.cur++; S.combo++; if (S.combo > S.maxCombo) S.maxCombo = S.combo;
      if (S.combo >= 15) ach('combo15');
      var gain = 10 * mult();
      S.score += gain;
      YG.note(S.combo % 8);
      if (S.cur > S.cells.length) { $('progress').textContent = S.cells.length + '/' + S.cells.length; winLevel(); return; }
      renderGrid(); updateHud();
    } else {
      if (S.items.erase > 0) {
        S.items.erase--; updateItems();
        toast('✏️ 纠错：这次点错被撤销'); YG.tone(300, .12, 'square', .05);
      } else {
        S.score = Math.max(0, S.score - 12); S.combo = 0; S.err++; YG.bad();
        toast('破译错误！应点 ' + S.cur); renderGrid(); updateHud();
      }
    }
  }

  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (!running) return;
    var frozen = S.frozenUntil > ts;
    if (!frozen) {
      S.time -= dt;
      var c = cfg();
      if (c.shuffle) {
        shuffleT -= dt;
        if (shuffleT <= 0) {
          S.cells = YG.shuffle(S.cells);
          shuffleT = c.shuffle; renderGrid(); toast('🌀 矩阵重组！'); YG.tone(220, .1, 'sawtooth', .04);
        }
      }
    }
    $('time').textContent = Math.max(0, Math.ceil(S.time));
    if (S.time <= 0) { loseLevel('时间耗尽，破译中断。'); return; }
  }

  function winLevel() {
    running = false; cancelAnimationFrame(raf);
    var stars = 1;
    if (S.err === 0 && S.time > cfg().time * .4) stars = 3;
    else if (S.err <= 1) stars = 2;
    meta.stars[S.level] = Math.max(meta.stars[S.level] || 0, stars);
    if (S.level >= meta.level && S.level < 12) meta.level = S.level + 1;
    if (S.level === 12) meta.level = 12;
    meta.files[chapterOf(S.level)] = 1;
    var reward = 40 + S.level * 10 + stars * 20;
    meta.total += reward; save();
    if (S.level === 1) ach('first');
    if (S.err === 0) ach('perfect');
    if (S.level === 12) ach('boss');
    if (starSum() >= 36) ach('allstar');
    var allF = true; for (var q = 0; q < 4; q++) if (!meta.files[q]) allF = false;
    if (allF) ach('files');
    var score = starSum() * 100 + Math.min(12, meta.level) * 10 + Math.round(S.score * .1);
    var isNew = YG.best(ID, score);
    showOverlay(stars === 3 ? '🌟 完美破译' : '🎉 档案解除',
      '第 ' + S.level + ' 关破译成功　' + '★'.repeat(stars) + '☆'.repeat(3 - stars) +
      '<br><small>用时 ' + Math.round(cfg().time - S.time) + 's · 最高连击 ' + S.maxCombo + ' · 金币 +' + reward + (isNew ? '<br>🎉 刷新最佳！' : '') + '</small>',
      S.level < 12 ? '下一关' : '再玩一次',
      function () { if (S.level < 12) startLevel(S.level + 1); else openGarage(); },
      '返回档案库', openGarage);
    YG.good();
  }
  function loseLevel(reason) {
    running = false; cancelAnimationFrame(raf);
    meta.total += Math.round(S.score * .05 * .5); save();
    YG.bad();
    showOverlay('💥 破译失败', reason + '<br><small>破译进度 ' + (S.cur - 1) + '/' + S.cells.length + ' · 已保留部分金币</small>',
      '重试本关', function () { startLevel(S.level); }, '返回档案库', openGarage);
  }

  function updateHud() { $('score').textContent = Math.round(S.score); $('combo').textContent = 'x' + mult(); $('best').textContent = YG.best(ID) || '--'; }
  function updateItems() {
    $('itembar').innerHTML = [
      { k: 'xray', ic: '🔍', n: '透视' }, { k: 'freeze', ic: '⏳', n: '冻结' }, { k: 'erase', ic: '✏️', n: '纠错' }
    ].map(function (it) {
      return '<button data-k="' + it.k + '"' + (!S.items[it.k] ? ' disabled' : '') + '>' + it.ic + ' ' + it.n + ' ×' + S.items[it.k] + '</button>';
    }).join('');
  }
  function use(k) {
    if (!running || !S.items[k]) return;
    if (k === 'xray') {
      S.items[k]--; var revealed = 0;
      for (var i = 0; i < S.cells.length && revealed < 2 + meta.up.xray; i++) {
        if (!S.cells[i].revealed) { S.cells[i].revealed = true; S.cells[i].decoy = false; revealed++; }
      }
      renderGrid(); toast('🔍 透视驱散迷雾');
    } else if (k === 'freeze') {
      S.items[k]--; S.frozenUntil = performance.now() + (5000 + meta.up.freeze * 1500);
      toast('⏳ 冻结 ' + (5 + meta.up.freeze * 1.5) + ' 秒');
    } else if (k === 'erase') { toast('✏️ 纠错已自动待命'); return; }
    updateItems(); YG.click();
  }

  function showOverlay(title, html, btn, cb, btn2, cb2) {
    $('ovTitle').textContent = title; $('ovText').innerHTML = html;
    $('ovAgain').textContent = btn; $('ovAgain').onclick = cb;
    var b = $('ovBtn2');
    if (btn2) { b.textContent = btn2; b.onclick = cb2; b.classList.remove('hidden'); } else b.classList.add('hidden');
    $('overlay').classList.remove('hidden');
  }

  function openGarage() {
    running = false; cancelAnimationFrame(raf);
    $('garage').classList.remove('hidden'); $('hud').classList.add('hidden'); $('itembar').classList.add('hidden');
    var lv = Math.min(12, meta.level);
    $('lvInfo').innerHTML = '第 <b>' + lv + '</b> / 12 关 · ' + (lv === 12 ? '👁 终局：零号首脑' : CH[chapterOf(lv)]) +
      '<br><small>累计星数 ' + starSum() + '/36 · 金币 ¥' + meta.total + '</small>' +
      '<br><small>档案：' + [0, 1, 2, 3].map(function (q) { return meta.files[q] ? '🗂️' : '📁'; }).join(' ') + '</small>';
    $('upList').innerHTML = UP.map(function (u) {
      var l = meta.up[u.k], c = u.cost(l);
      return '<button data-u="' + u.k + '"' + (l >= u.max ? ' disabled' : '') + '>' + u.ic + ' ' + u.n + ' Lv' + l +
        '<small>' + (l >= u.max ? '满级' : '¥' + c) + '</small></button>';
    }).join('');
    $('lvMap').innerHTML = levelMap();
  }
  function levelMap() { var s = ''; for (var i = 1; i <= 12; i++) s += '<span class="' + (meta.stars[i] ? 'on' : i === meta.level ? 'now' : '') + '">' + (meta.stars[i] || i) + '</span>'; return s; }
  function buy(k) {
    var u = UP.filter(function (x) { return x.k === k; })[0], l = meta.up[k], c = u.cost(l);
    if (l >= u.max) return;
    if (meta.total < c) { toast('金币不足，需要 ¥' + c); YG.bad(); return; }
    meta.total -= c; meta.up[k]++; save(); YG.good(); toast(u.n + ' 升到 Lv' + meta.up[k]); openGarage();
  }

  $('nsGrid').addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) tap(Number(b.getAttribute('data-i'))); });
  $('itembar').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b) use(b.getAttribute('data-k')); });
  $('upList').addEventListener('click', function (e) { var b = e.target.closest('[data-u]'); if (b) buy(b.getAttribute('data-u')); });
  $('startBtn').addEventListener('click', function () { YG.click(); startLevel(Math.min(12, meta.level)); });
  $('newBtn').addEventListener('click', function () {
    YG.click();
    meta.level = 1; meta.stars = {}; meta.total = 0; meta.ach = {}; meta.files = {};
    meta.up = { freeze: 0, xray: 0, erase: 0, combo: 0 }; save(); openGarage();
    showOverlay('🔢 数字特工', '按从小到大破译数字节点。敌人会放诱饵数字、重组矩阵、用迷雾遮挡——看准再点。' +
      '<br>连击涨倍率，透视/冻结/纠错帮你破局，金币永久升级装备。' +
      '<br>终章对决零号首脑的实时重组。', '开始旅程', function () { $('overlay').classList.add('hidden'); openGarage(); });
  });
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === '1') use('xray'); else if (e.key === '2') use('freeze'); else if (e.key === '3') use('erase');
  });

  $('best').textContent = YG.best(ID) || '--';
  S = { level: 1, cells: [], cur: 1, combo: 0, score: 0, time: 0, items: {} };
  openGarage();
  showOverlay('🔢 数字特工', '按从小到大破译数字节点。敌人会放诱饵数字、重组矩阵、用迷雾遮挡——看准再点。' +
    '<br>连击涨倍率，透视/冻结/纠错帮你破局，金币永久升级装备。' +
    '<br>终章对决零号首脑的实时重组。', '开始旅程', function () { $('overlay').classList.add('hidden'); openGarage(); });
})();
