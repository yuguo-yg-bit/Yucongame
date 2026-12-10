/* 玉国游戏 · 极速反应：武道试炼 — 12 层试炼塔 / 四种反应模式 / 内力与守关人 */
(function () {
  'use strict';
  var ID = 'reaction-test';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), c = cv.getContext('2d'), W = 480, H = 600;
  var KEY = ID + '_meta';

  var CH = ['山门', '演武场', '悬空寺', '天道台'];
  var MODES = {
    light: { n: '绿灯', tip: '画面变绿瞬间点击 / 空格' },
    dir: { n: '方位', tip: '看箭头按对应方向键' },
    ring: { n: '定式', tip: '光环缩到金圈时点击' },
    split: { n: '分化', tip: '只点金色信号，别碰灰色诱饵' }
  };
  var ACH = [
    { k: 'first', n: '入门弟子', d: '通过第一层试炼' }, { k: 'perfect10', n: '十全十美', d: '连续 10 次完美' },
    { k: 'clean', n: '心如止水', d: '满内力通过一层' }, { k: 'boss', n: '破关者', d: '击败一位守关人' },
    { k: 'fast', n: '电光石火', d: '单关平均反应 < 220ms' }, { k: 'all', n: '武道宗师', d: '登顶全部 12 层' }
  ];
  var UP = [
    { k: 'focus', n: '专注', ic: '🎯', max: 3, cost: function (l) { return 120 + l * 80; } },
    { k: 'body', n: '身法', ic: '🌀', max: 3, cost: function (l) { return 150 + l * 100; } },
    { k: 'insight', n: '顿悟', ic: '💡', max: 2, cost: function (l) { return 200 + l * 130; } },
    { k: 'calm', n: '静心', ic: '🧘', max: 4, cost: function (l) { return 140 + l * 90; } }
  ];

  function loadMeta() {
    var m = { level: 1, stars: {}, exp: 0, up: { focus: 0, body: 0, insight: 0, calm: 0 }, ach: {}, total: 0 };
    try { var r = localStorage.getItem('yuconfin_' + KEY); if (r) { var p = JSON.parse(r); m.level = p.level || 1; m.stars = p.stars || {}; m.exp = p.exp || 0; m.up = p.up || m.up; m.ach = p.ach || {}; m.total = p.total || 0; } } catch (e) {}
    return m;
  }
  var meta = loadMeta();
  function save() { try { localStorage.setItem('yuconfin_' + KEY, JSON.stringify(meta)); } catch (e) {} }

  var S = null, state = 'idle', timer = 0, raf = 0, last = 0, toastT = 0;
  var flash = 0, shake = 0;

  function toast(msg) { var t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 1900); }
  function ach(k) {
    if (meta.ach[k]) return;
    meta.ach[k] = 1; save();
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    if (a) { toast('🏅 成就解锁：' + a.n); YG.good(); }
  }
  function cfg() {
    var lv = S.level;
    return {
      modes: lv <= 3 ? ['light'] : lv <= 6 ? ['light', 'dir'] : lv <= 9 ? ['light', 'dir', 'ring'] : ['light', 'dir', 'ring', 'split'],
      wait: Math.max(450, 900 - lv * 34) + meta.up.focus * 50,
      rounds: 6,
      boss: lv % 4 === 0,
      bossHP: lv <= 4 ? 100 : lv <= 8 ? 130 : 160
    };
  }
  function hud() {
    $('score').textContent = meta.total + (S ? Math.round(S.score) : 0);
    $('extra').textContent = S ? (S.round + '/' + cfg().rounds) : '0';
    $('res').textContent = S ? ('内力' + Math.round(S.qi) + ' · 连' + S.combo + (S.free > 0 ? ' · 顿悟' + S.free : '')) : '--';
    $('best').textContent = YG.best(ID) || '--';
  }
  function renderBench() {
    var map = '';
    for (var i = 1; i <= 12; i++) {
      var cls = meta.stars[i] ? 'on' : (i === meta.level ? 'now' : '');
      map += '<span class="' + cls + '" title="第' + i + '层">' + (meta.stars[i] || i) + '</span>';
    }
    $('lvMap').innerHTML = map;
    $('lvInfo').innerHTML = '<b>' + (meta.level > 12 ? '试炼塔已登顶' : '第 ' + meta.level + '/12 层 · ' + CH[Math.min(3, Math.floor((meta.level - 1) / 3))]) + '</b><br>' +
      '阅历 ' + meta.exp + ' · 成就 ' + Object.keys(meta.ach).length + '/' + ACH.length;
    var ups = '';
    UP.forEach(function (u) {
      var lv = meta.up[u.k], cost = u.cost(lv);
      ups += '<button data-up="' + u.k + '"' + (lv >= u.max || meta.exp < cost ? ' disabled' : '') + '>' + u.ic + ' ' + u.n + ' L' + lv + '<small>' + (lv >= u.max ? '满级' : '📜' + cost) + '</small></button>';
    });
    $('upList').innerHTML = ups;
    var aw = '';
    ACH.forEach(function (a) { aw += '<span class="' + (meta.ach[a.k] ? 'got' : '') + '" title="' + a.d + '">' + (meta.ach[a.k] ? '🏅' : '🔒') + a.n + '</span>'; });
    $('achList').innerHTML = aw;
  }
  function pickMode() {
    var ms = cfg().modes;
    S.mode = ms[Math.floor(Math.random() * ms.length)];
    if (S.dirTarget === undefined) S.dirTarget = '→';
    S.arrow = ['←', '↑', '↓', '→'][Math.floor(Math.random() * 4)];
    S.goodSide = Math.random() < .5 ? 0 : 1;
    if (S.mode === 'ring') S.ringT0 = 0;
  }
  function startLevel() {
    var qi = 100 + meta.up.calm * 15;
    S = { level: Math.min(12, meta.level), round: 0, qi: qi, maxQi: qi, combo: 0, perfect: 0,
      score: 0, results: [], free: meta.up.insight, bossHP: 0, bossMax: 0, mode: 'light', arrow: '→', goodSide: 0,
      signal: 0, dirTarget: '', msg: '准备…', mistake: 0 };
    var cf = cfg();
    if (cf.boss) { S.bossHP = cf.bossHP; S.bossMax = cf.bossHP; }
    state = 'go'; startRound();
    $('overlay').classList.add('hidden'); $('bench').classList.add('hidden');
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); hud();
  }
  function startRound() {
    if (S.round >= cfg().rounds) { finish(); return; }
    clearTimeout(timer);
    pickMode();
    state = 'wait'; S.signal = 0; S.msg = MODES[S.mode].tip;
    $('hint').textContent = '第 ' + (S.round + 1) + ' 回合 · ' + MODES[S.mode].n + '：' + MODES[S.mode].tip;
    hud();
    timer = setTimeout(function () {
      if (state !== 'wait') return;
      state = 'go'; S.signal = performance.now();
      S.ringT0 = S.signal; S.msg = S.mode === 'light' ? '点击！' : S.mode === 'dir' ? S.arrow : S.mode === 'ring' ? '收势！' : '点金色！';
      YG.tone(880, .11, 'sine', .06); hud();
      timer = setTimeout(function () {
        if (state === 'go') { apply(null, 'miss'); }
      }, 2200 + meta.up.body * 60);
    }, cfg().wait + Math.random() * 900);
  }
  function act(input) {
    if (!runningState()) return;
    if (state === 'wait') {
      clearTimeout(timer);
      if (S.free > 0) { S.free--; toast('💡 顿悟抵消了抢跑'); state = 'result'; startNext(); return; }
      S.mistake++; S.qi -= 15; S.combo = 0; shake = 1; YG.bad();
      apply(-1, 'false'); return;
    }
    if (state !== 'go') return;
    var ms, ok = true;
    if (S.mode === 'dir') {
      if (input !== S.arrow) { ok = false; }
      ms = Math.round(performance.now() - S.signal);
    } else if (S.mode === 'ring') {
      var r = ringRadius(performance.now() - S.signal);
      ms = 140 + Math.abs(r - 74) * 7;
    } else if (S.mode === 'split') {
      if (input !== S.goodSide) { ok = false; }
      ms = Math.round(performance.now() - S.signal);
    } else {
      ms = Math.round(performance.now() - S.signal);
    }
    if (!ok) { S.mistake++; S.qi -= 12; S.combo = 0; YG.bad(); apply(ms, 'wrong'); return; }
    var window = meta.up.body * 25;
    var grade = ms <= 250 + window ? 0 : ms <= 400 + window ? 1 : ms <= 600 + window ? 2 : 3;
    if (grade === 0) { S.qi = Math.min(S.maxQi, S.qi + 8); S.perfect++; if (S.combo >= 10) ach('perfect10'); }
    if (grade === 3) S.qi -= 5;
    apply(ms, ['perfect', 'great', 'good', 'slow'][grade], grade);
  }
  function finish() {
    if (state === 'done') return;
    clearTimeout(timer); cancelAnimationFrame(raf); state = 'done';
    var avg = S.results.length ? S.results.reduce(function (a, b) { return a + b; }, 0) / S.results.length : 999;
    var win = S.qi > 0 && (!S.bossMax || S.bossHP <= 0) && S.mistake <= 3;
    var stars = 0;
    if (win) {
      stars = avg <= 320 && S.mistake === 0 ? 3 : avg <= 450 ? 2 : 1;
      var gain = 45 + S.level * 7 + stars * 18;
      meta.exp += gain;
      var pts = Math.round(S.score + stars * 130 + S.perfect * 20);
      meta.total += pts;
      meta.stars[S.level] = Math.max(meta.stars[S.level] || 0, stars);
      YG.best(ID, meta.total);
      if (S.level === 1) ach('first');
      if (S.qi >= S.maxQi) ach('clean');
      if (cfg().boss) ach('boss');
      if (S.round > 0 && avg < 220) ach('fast');
      if (S.level >= 12) ach('all');
      meta.level = Math.min(13, S.level + 1);
      save(); YG.good();
      $('ovTitle').textContent = S.level === 12 ? '🏆 天道守关人败北！' : '🥋 突破第 ' + S.level + ' 层';
      $('ovText').textContent = '★'.repeat(stars) + '　平均 ' + Math.round(avg) + 'ms　完美 ' + S.perfect + '　+' + gain + ' 阅历';
    } else {
      meta.exp = Math.floor(meta.exp * .5); save(); YG.bad();
      $('ovTitle').textContent = S.qi <= 0 ? '💔 内力耗尽' : S.bossHP > 0 ? '🗡️ 守关人未被击破' : '⚠️ 失误过多';
      $('ovText').textContent = '通过 ' + S.round + '/' + cfg().rounds + ' 回合。阅历保留一半，心法不变。';
    }
    $('ovAgain').textContent = win ? (S.level >= 12 ? '再登一次' : '挑战下一层') : '重试本层';
    $('ovBtn2').textContent = '返回山门'; $('ovBtn2').classList.remove('hidden');
    $('overlay').classList.remove('hidden'); hud(); renderBench();
  }
  function runningState() { return state === 'go' || state === 'wait'; }
  function apply(ms, kind) {
    clearTimeout(timer);
    if (kind === 'false' || kind === 'wrong' || kind === 'miss') {
      if (kind === 'miss') { S.mistake++; S.qi -= 5; }
      if (S.qi <= 0) { finish(); return; }
      S.msg = kind === 'false' ? '抢跑' : kind === 'wrong' ? '看错了' : '错过了';
      if (ms != null && ms >= 0) S.results.push(ms);
      S.round++;
      state = 'result'; YG.bad(); hud();
      startNext(); return;
    }
    var window = meta.up.body * 25;
    var q = ms <= 250 + window ? 0 : ms <= 400 + window ? 1 : ms <= 600 + window ? 2 : 3;
    var points = [100, 70, 40, 10][q];
    var mult = (1 + S.combo * .05) * (1 + S.level * .1);
    S.score += Math.round(points * mult);
    S.combo++; S.results.push(ms); S.round++;
    if (S.bossMax > 0) { S.bossHP -= [25, 16, 8, 0][q]; if (S.bossHP <= 0) { S.bossHP = 0; YG.good(); toast('⚔️ 守关人倒下！'); } }
    if (S.qi <= 0) { finish(); return; }
    S.msg = ms + 'ms · ' + ['完美', '优秀', '良好', '迟钝'][q];
    flash = q === 0 ? .8 : .35;
    YG.tone(q === 0 ? 1046 : 784, .1, 'sine', .06);
    $('hint').textContent = S.msg;
    state = 'result'; hud();
    if (S.combo >= 10) ach('perfect10');
    startNext();
  }
  function startNext() {
    clearTimeout(timer);
    timer = setTimeout(function () { if (S.round >= cfg().rounds) finish(); else startRound(); }, 850);
  }
  function ringRadius(elapsed) { return Math.max(24, 190 - elapsed * .16); }
  function loop(now) {
    if (!S || state === 'idle' || state === 'done') return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    flash = Math.max(0, flash - dt * 1.6); shake = Math.max(0, shake - dt * 2);
    draw(); raf = requestAnimationFrame(loop);
  }
  function draw() {
    c.fillStyle = '#07100b'; c.fillRect(0, 0, W, H);
    c.save(); if (shake > 0) c.translate((Math.random() - .5) * 10 * shake, (Math.random() - .5) * 10 * shake);
    var grd = c.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, 'rgba(30,60,40,.25)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = grd; c.fillRect(0, 0, W, H);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#e8f5e9'; c.font = 'bold 17px sans-serif';
    c.fillText('⛩️ ' + CH[Math.min(3, Math.floor((S.level - 1) / 3))] + ' · 第 ' + S.level + ' 层', W / 2, 34);
    c.fillStyle = '#8fae9e'; c.font = '12px sans-serif';
    c.fillText('回合 ' + S.round + '/' + cfg().rounds + '　模式：' + MODES[S.mode].n + '　内力 ' + Math.round(S.qi) + '/' + S.maxQi, W / 2, 56);
    c.fillStyle = '#22c55e'; c.fillRect(60, 70, 360, 7);
    c.fillStyle = '#ef4444'; c.fillRect(60, 70, 360 * Math.max(0, S.qi) / S.maxQi, 7);
    if (S.bossMax > 0) {
      c.fillStyle = '#fca5a5'; c.font = '13px sans-serif'; c.fillText('🗡️ 守关人', W / 2, 94);
      c.fillStyle = '#3f1010'; c.fillRect(90, 104, 300, 9);
      c.fillStyle = '#ef4444'; c.fillRect(90, 104, 300 * Math.max(0, S.bossHP) / S.bossMax, 9);
      c.font = '66px sans-serif'; c.fillStyle = 'rgba(220,38,38,.28)'; c.fillText('👹', W / 2, 400);
    }
    var boxY = 150, boxH = 270;
    var waiting = state === 'wait', go = state === 'go', res = state === 'result';
    var bg = go ? '#15803d' : waiting ? '#5b1414' : res ? '#14532d' : '#0c1c15';
    c.fillStyle = bg; c.fillRect(30, boxY, W - 60, boxH);
    c.strokeStyle = 'rgba(163,230,53,.45)'; c.lineWidth = 2; c.strokeRect(30, boxY, W - 60, boxH);
    if (S.mode === 'light') {
      c.fillStyle = '#eafff2'; c.font = 'bold 54px sans-serif';
      c.fillText(go ? '点击！' : waiting ? '等待…' : res ? S.msg : '准备', W / 2, boxY + boxH / 2);
      c.fillStyle = '#a3e635'; c.font = '14px sans-serif'; c.fillText(go ? '现在！' : '红灯时千万别动', W / 2, boxY + boxH / 2 + 58);
    } else if (S.mode === 'dir') {
      c.fillStyle = go ? '#fde047' : '#94a3b8'; c.font = 'bold 108px sans-serif';
      c.fillText(go ? S.arrow : waiting ? '？' : res ? S.msg : '？', W / 2, boxY + boxH / 2);
      c.fillStyle = '#a3e635'; c.font = '14px sans-serif'; c.fillText('按对应方向键 / 点下方方向区', W / 2, boxY + boxH / 2 + 70);
    } else if (S.mode === 'ring') {
      c.strokeStyle = '#facc15'; c.lineWidth = 3; c.beginPath(); c.arc(W / 2, boxY + boxH / 2, 74, 0, Math.PI * 2); c.stroke();
      if (go) {
        var r = ringRadius(performance.now() - S.signal);
        c.strokeStyle = '#a3e635'; c.lineWidth = 6; c.beginPath(); c.arc(W / 2, boxY + boxH / 2, r, 0, Math.PI * 2); c.stroke();
      }
      c.fillStyle = '#eafff2'; c.font = 'bold 22px sans-serif'; c.fillText(res ? S.msg : '光环收至金圈时点击', W / 2, boxY + boxH / 2);
    } else if (S.mode === 'split') {
      for (var s = 0; s < 2; s++) {
        var sx = s === 0 ? 145 : 335;
        c.fillStyle = go ? (s === S.goodSide ? '#facc15' : '#475569') : '#263b30';
        c.beginPath(); c.arc(sx, boxY + boxH / 2, 60, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#0b1a10'; c.font = '28px sans-serif';
        c.fillText(go ? (s === S.goodSide ? '★' : '✕') : '?', sx, boxY + boxH / 2);
      }
      c.fillStyle = '#eafff2'; c.font = '15px sans-serif'; c.fillText(res ? S.msg : '只点金色信号', W / 2, boxY + boxH / 2 + 88);
    }
    if (flash > 0) { c.fillStyle = 'rgba(255,255,255,' + flash * .18 + ')'; c.fillRect(30, boxY, W - 60, boxH); }
    c.fillStyle = '#8fae9e'; c.font = '12px sans-serif';
    c.fillText(S.results.length ? '近期：' + S.results.slice(-6).join(' · ') + ' ms' : '六种反应，一场心法', W / 2, 452);
    for (var i = 0; i < cfg().rounds; i++) {
      c.fillStyle = i < S.round ? '#a3e635' : 'rgba(255,255,255,.16)';
      c.beginPath(); c.arc(W / 2 - (cfg().rounds - 1) * 15 + i * 30, 480, 6, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }
  function ptr(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) }; }
  cv.addEventListener('pointerdown', function (e) {
    YG.click();
    if (!runningState()) return;
    var p = ptr(e), input = null;
    if (S.mode === 'dir') {
      input = p.x < W / 3 ? '←' : p.x > W * 2 / 3 ? '→' : p.y < 300 ? '↑' : '↓';
    } else if (S.mode === 'split') {
      input = p.x < W / 2 ? 0 : 1;
    }
    act(input);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === ' ' || e.key === 'Enter') { if (runningState()) act(null); e.preventDefault(); }
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].indexOf(e.key) >= 0) {
      if (runningState()) act({ ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓' }[e.key]);
      e.preventDefault();
    }
    if (e.key === '1' && runningState() && S.free > 0) { S.free--; toast('💡 顿悟抵消一次失误'); S.qi = Math.min(S.maxQi, S.qi + 10); hud(); }
  });
  $('dirPad').addEventListener('pointerdown', function (e) {
    var b = e.target.closest('button[data-d]'); if (!b || !runningState()) return;
    YG.click(); act(b.getAttribute('data-d'));
  });
  $('startBtn').addEventListener('click', function () { YG.click(); startLevel(); });
  $('newBtn').addEventListener('click', function () { YG.click(); state = 'idle'; clearTimeout(timer); cancelAnimationFrame(raf); $('overlay').classList.add('hidden'); $('bench').classList.remove('hidden'); renderBench(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); startLevel(); });
  $('ovBtn2').addEventListener('click', function () { YG.click(); state = 'idle'; clearTimeout(timer); cancelAnimationFrame(raf); $('overlay').classList.add('hidden'); $('bench').classList.remove('hidden'); renderBench(); });
  $('upList').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-up]'); if (!b) return;
    var k = b.getAttribute('data-up'), u = UP.filter(function (x) { return x.k === k; })[0], lv = meta.up[k];
    if (lv >= u.max || meta.exp < u.cost(lv)) return;
    meta.exp -= u.cost(lv); meta.up[k]++; save(); YG.good(); toast('⬆️ ' + u.n + ' 升到 L' + meta.up[k]); hud(); renderBench();
  });
  renderBench(); hud();
})();
