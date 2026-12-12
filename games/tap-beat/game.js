/* 玉国游戏 · 节拍大师：鼓魂试炼 —— 12 曲谱面 / 四档判定 / 连击倍率 / 体力 / S~D 评级 / 天赋解锁 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 560;
  var LANES = 4, judgeY = 476, topY = 8;
  var KEY = 'tap_beat';
  var SONGS = [
    { n: '初鼓入门', bpm: 80, notes: 16, pattern: 'basic', d: '四四拍入门' },
    { n: '晨钟微响', bpm: 90, notes: 18, pattern: 'basic', d: '稳定节拍' },
    { n: '踏歌而行', bpm: 100, notes: 20, pattern: 'basic', d: '轻快节奏' },
    { n: '切分初探', bpm: 110, notes: 24, pattern: 'sync', d: '切分音' },
    { n: '宫阙回响', bpm: 120, notes: 26, pattern: 'sync', d: '宫廷乐章' },
    { n: '休止玄机', bpm: 130, notes: 28, pattern: 'rest', d: '休止符陷阱' },
    { n: '双掌连击', bpm: 140, notes: 32, pattern: 'dual', d: '双手交替' },
    { n: '山林急鼓', bpm: 150, notes: 34, pattern: 'dual', d: '密集连打' },
    { n: '风驰电掣', bpm: 160, notes: 38, pattern: 'speed', d: '高速节拍' },
    { n: '幻境变速', bpm: 170, notes: 42, pattern: 'speed', d: '变速机关' },
    { n: '鼓魂共鸣', bpm: 175, notes: 44, pattern: 'speed', d: '极限前夜' },
    { n: '鼓魔乱舞', bpm: 180, notes: 48, pattern: 'boss', boss: true, d: '假拍 + 变速' }
  ];
  var S = {}, P = {}, raf = 0, last = 0, bannerTimer = 0;

  function loadP() {
    function j(k, def) { try { return JSON.parse(localStorage.getItem('yuconfin_tb_' + k)) || def; } catch (e) { return def; } }
    P.talents = j('talents', { judge: 0, hp: 0, inspire: 0, echo: 0 });
    P.stars = j('stars', []);
    P.tp = j('tp', 0);
    P.ach = j('ach', {});
  }
  function saveP() {
    try {
      localStorage.setItem('yuconfin_tb_talents', JSON.stringify(P.talents));
      localStorage.setItem('yuconfin_tb_stars', JSON.stringify(P.stars));
      localStorage.setItem('yuconfin_tb_tp', JSON.stringify(P.tp));
      localStorage.setItem('yuconfin_tb_ach', JSON.stringify(P.ach));
    } catch (e) {}
  }
  function unlocked(i) { return i === 0 || (P.stars[i - 1] || 0) >= 1; }
  function maxLife() { return 100 + (P.talents.hp || 0) * 20; }
  function judgeWindow() { return 0.12 + (P.talents.judge || 0) * 0.015; }
  function mult() { return 1 + Math.min(1, S.combo / 20); }

  function genChart(song) {
    var notes = [], t = 2.0, beat = 60 / song.bpm, lane = 0, i;
    for (i = 0; i < song.notes; i++) {
      var gap = beat;
      if (song.pattern === 'sync') gap = beat * (i % 2 ? 0.5 : 1);
      else if (song.pattern === 'rest') gap = beat * (i % 5 === 4 ? 1.6 : 0.9);
      else if (song.pattern === 'speed') gap = beat * (0.62 + 0.5 * Math.sin(i * 0.7));
      else if (song.pattern === 'boss') {
        gap = beat * (0.5 + 0.4 * Math.abs(Math.sin(i * 1.3)));
        if (i % 4 === 3) gap *= 1.25;
      }
      if (song.pattern === 'dual') lane = (i % 2 === 0) ? (i % 4 === 0 ? 0 : 2) : (i % 4 === 1 ? 1 : 3);
      else lane = (i * 3 + (i % 3)) % LANES;
      notes.push({ t: t, lane: lane, judged: false, weight: 0, jitter: (song.pattern === 'boss' && i % 3 === 0) ? 1 : 0 });
      t += Math.max(0.26, gap);
    }
    return { notes: notes, duration: t + 0.8 };
  }

  function fresh() {
    S = { idx: 0, chart: null, elapsed: 0, running: false, over: false,
      combo: 0, maxCombo: 0, score: 0, life: maxLife(), accSum: 0, judged: 0,
      flash: '', flashColor: '#a3e635', flashAt: -10, pending: 'start', reviveUsed: false };
  }
  function hud() {
    $('score').textContent = S.score;
    $('combo').textContent = S.combo + ' ×' + mult().toFixed(2);
    $('life').textContent = Math.max(0, Math.round(S.life)) + '/' + maxLife();
    $('tp').textContent = P.tp;
    $('best').textContent = YG.best(KEY + '_best') || 0;
    var song = SONGS[S.idx];
    $('lvTag').textContent = '第 ' + (S.idx + 1) + ' 曲 · ' + song.n;
    $('lvTag').classList.toggle('boss', !!song.boss);
    $('songInfo').innerHTML = 'BPM <b>' + song.bpm + '</b> · ' + song.notes + ' 音符 · ' + song.d;
    $('rankTag').textContent = S.judged ? '准确度 ' + Math.round(acc() * 100) + '%' : '评级 --';
    $('lvJudge').textContent = 'Lv' + (P.talents.judge || 0);
    $('lvHp').textContent = 'Lv' + (P.talents.hp || 0);
    $('lvInspire').textContent = 'Lv' + (P.talents.inspire || 0);
    $('lvEcho').textContent = 'Lv' + (P.talents.echo || 0);
  }
  function acc() { return S.judged ? S.accSum / S.judged : 1; }
  function renderSongs() {
    $('songList').innerHTML = SONGS.map(function (s, i) {
      var st = P.stars[i] || 0, lock = !unlocked(i);
      var cls = 'song' + (lock ? ' lock' : '') + (i === S.idx ? ' cur' : '') + (s.boss ? ' boss' : '');
      return '<div class="' + cls + '" data-i="' + i + '"><span>' + (i + 1) + '. ' + s.n + '</span><span class="st">' +
        (lock ? '🔒' : (st ? '★'.repeat(st) : '☆☆☆')) + '</span></div>';
    }).join('');
  }
  function banner(txt) {
    var b = $('banner'); b.textContent = txt; b.classList.add('show');
    clearTimeout(bannerTimer); bannerTimer = setTimeout(function () { b.classList.remove('show'); }, 1100);
  }
  function gradeOf(a) { return a >= 0.95 ? 'S' : a >= 0.88 ? 'A' : a >= 0.78 ? 'B' : a >= 0.65 ? 'C' : 'D'; }
  function starsOf(a) { return a >= 0.95 ? 3 : a >= 0.85 ? 2 : a >= 0.65 ? 1 : 0; }

  function start(songIdx) {
    if (typeof songIdx === 'number') S.idx = songIdx;
    fresh();
    if (typeof songIdx === 'number') S.idx = songIdx;
    S.chart = genChart(SONGS[S.idx]);
    S.life = maxLife(); S.running = true;
    $('overlay').classList.add('hidden');
    hud(); renderSongs();
    banner('第 ' + (S.idx + 1) + ' 曲 · ' + SONGS[S.idx].n);
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }

  function judgeAt(lane) {
    if (!S.running) return;
    var best = null, bestD = 999, win = judgeWindow();
    S.chart.notes.forEach(function (n) {
      if (n.judged || (lane >= 0 && n.lane !== lane)) return;
      var d = Math.abs(n.t - S.elapsed);
      if (d < bestD) { bestD = d; best = n; }
    });
    if (!best || bestD > win) { YG.tone(150, .04, 'square', .02); return; }
    var d = bestD;
    var g = d <= 0.04 ? 2 : d <= 0.08 ? 1 : 0;
    var names = ['GOOD', 'GREAT', 'PERFECT'];
    var colors = ['#86efac', '#7dd3fc', '#f4c95d'];
    var weights = [0.4, 0.7, 1];
    best.judged = true; best.weight = weights[g];
    S.accSum += weights[g]; S.judged++;
    S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
    var pts = Math.round(1000 * weights[g] * mult() * (1 + (P.talents.inspire || 0) * 0.05));
    S.score += pts;
    if (g === 2) { S.life = Math.min(maxLife(), S.life + 2); YG.note(S.combo % 8); }
    else if (g === 1) YG.tone(520, .08, 'sine', .05);
    else YG.click();
    S.flash = names[g] + ' +' + pts; S.flashColor = colors[g]; S.flashAt = S.elapsed;
    hud();
  }

  function missNote(n) {
    n.judged = true; n.weight = 0; S.judged++;
    S.life -= 8;
    if (P.talents.echo) S.combo = Math.floor(S.combo * (P.talents.echo * 0.12));
    else S.combo = 0;
    S.flash = 'MISS'; S.flashColor = '#ff7b7b'; S.flashAt = S.elapsed;
    YG.bad();
    if (S.life <= 0) endLevel(false, '体力耗尽，鼓魂沉寂了。');
  }

  function update(dt) {
    if (!S.running) return;
    S.elapsed += dt;
    var win = judgeWindow();
    S.chart.notes.forEach(function (n) { if (!n.judged && S.elapsed - n.t > win) missNote(n); });
    if (S.running && S.judged >= S.chart.notes.length) endLevel(true);
    else if (S.running && S.elapsed > S.chart.duration) endLevel(true);
  }

  function draw() {
    c.fillStyle = '#07120d'; c.fillRect(0, 0, W, H);
    var lw = W / LANES, i;
    for (i = 0; i < LANES; i++) {
      c.fillStyle = i % 2 ? 'rgba(255,255,255,.018)' : 'rgba(163,230,53,.022)';
      c.fillRect(i * lw, 0, lw, H);
      c.strokeStyle = 'rgba(163,230,53,.12)'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(i * lw, 0); c.lineTo(i * lw, H); c.stroke();
    }
    // 判定线
    c.fillStyle = 'rgba(244,201,93,.16)'; c.fillRect(0, judgeY - 14, W, 28);
    c.strokeStyle = '#f4c95d'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, judgeY); c.lineTo(W, judgeY); c.stroke();
    // 轨道键位
    c.fillStyle = '#8fae9e'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center';
    ['A/1', 'S/2', 'D/3', 'F/4'].forEach(function (k, i) { c.fillText(k, i * lw + lw / 2, H - 14); });
    // 音符
    var approach = 1.7;
    S.chart.notes.forEach(function (n) {
      if (n.judged) return;
      var y = judgeY - (n.t - S.elapsed) / approach * (judgeY - topY);
      if (y < topY - 40 || y > judgeY + 40) return;
      var x = n.lane * lw + lw / 2 + (n.jitter ? Math.sin(S.elapsed * 16) * 10 : 0);
      var col = n.jitter ? '#f472b6' : (n.lane % 2 ? '#7dd3fc' : '#a3e635');
      c.fillStyle = col;
      c.beginPath(); c.roundRect ? c.roundRect(x - 30, y - 10, 60, 20, 8) : c.rect(x - 30, y - 10, 60, 20); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1; c.stroke();
    });
    // 判定飘字
    if (S.elapsed - S.flashAt < 0.5) {
      c.fillStyle = S.flashColor; c.font = 'bold 30px sans-serif'; c.textAlign = 'center';
      c.globalAlpha = Math.max(0, 1 - (S.elapsed - S.flashAt) / 0.5);
      c.fillText(S.flash, W / 2, judgeY - 60); c.globalAlpha = 1;
    }
    // 连击 / 体力 / 进度
    c.fillStyle = '#eafff2'; c.font = 'bold 44px sans-serif'; c.textAlign = 'center';
    c.fillText(S.combo > 0 ? S.combo : '', W / 2, 70);
    c.fillStyle = '#8fae9e'; c.font = '12px sans-serif'; c.fillText('COMBO', W / 2, 92);
    var bw = 200, bx = (W - bw) / 2;
    c.fillStyle = 'rgba(255,255,255,.1)'; c.fillRect(bx, 104, bw, 8);
    c.fillStyle = S.life > 30 ? '#a3e635' : '#f87171'; c.fillRect(bx, 104, bw * Math.max(0, S.life / maxLife()), 8);
    var prog = S.chart ? S.judged / S.chart.notes.length : 0;
    c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(bx, H - 40, bw, 5);
    c.fillStyle = '#86efac'; c.fillRect(bx, H - 40, bw * Math.min(1, prog), 5);
  }

  function frame(now) {
    if (!S.running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    update(dt); draw();
    if (S.running) raf = requestAnimationFrame(frame);
  }

  function endLevel(win, why) {
    if (!S.running) return;
    S.running = false; cancelAnimationFrame(raf);
    var a = acc(), rank = gradeOf(a), stars = win ? starsOf(a) : 0;
    var isNew = YG.best(KEY + '_best', S.score);
    var gained = 0;
    if (win && stars > 0) {
      var old = P.stars[S.idx] || 0;
      if (stars > old) { gained = stars - old; P.stars[S.idx] = stars; P.tp += gained; }
    }
    if (S.maxCombo >= 20) P.ach.combo20 = true;
    if (win && stars === 3) P.ach.perfect3 = true;
    if (win && S.idx === 11) P.ach.boss = true;
    saveP();
    $('ovTitle').textContent = win ? ('第 ' + (S.idx + 1) + ' 曲 ' + rank + ' 评级 · ' + '★'.repeat(stars) + '☆'.repeat(3 - stars)) : '试炼失败';
    $('ovText').innerHTML = (why || '') + '<br>得分 <b>' + S.score + '</b> · 准确度 <b>' + Math.round(a * 100) +
      '%</b> · 最大连击 <b>' + S.maxCombo + '</b>' + (gained ? '<br>获得 <b>' + gained + '</b> 天赋点！' : '') +
      (isNew ? '<br>🎉 新纪录！' : '');
    $('ovAgain').textContent = win ? (S.idx >= 11 ? '再来一局' : (stars > 0 ? '进入第 ' + (S.idx + 2) + ' 曲' : '重试本曲')) : '重试本曲';
    S.pending = win && stars > 0 ? (S.idx >= 11 ? 'restart' : 'next') : 'retry';
    $('overlay').classList.remove('hidden');
    hud(); renderSongs();
    win && stars > 0 ? YG.good() : YG.bad();
  }

  $('newBtn').addEventListener('click', function () { YG.click(); start(S.idx); });
  $('ovAgain').addEventListener('click', function () {
    YG.click();
    if (S.pending === 'next') start(Math.min(11, S.idx + 1));
    else if (S.pending === 'retry') start(S.idx);
    else start(0);
  });
  document.querySelector('.side').addEventListener('click', function (e) {
    var song = e.target.closest('.song');
    if (song) {
      var i = parseInt(song.dataset.i, 10);
      if (!unlocked(i)) { YG.bad(); banner('该曲目尚未解锁'); return; }
      S.idx = i; S.chart = genChart(SONGS[i]); S.elapsed = 0; S.combo = 0; S.score = 0; S.judged = 0; S.accSum = 0; S.life = maxLife();
      hud(); renderSongs(); banner('已选择 · ' + SONGS[i].n); YG.click();
      return;
    }
    var t = e.target.closest('.talent');
    if (t) {
      var k = t.dataset.t, lv = P.talents[k] || 0, cost = lv + 1;
      if (lv >= 3) { YG.bad(); banner('已满级'); return; }
      if (P.tp < cost) { YG.bad(); banner('天赋点不足'); return; }
      P.tp -= cost; P.talents[k] = lv + 1; saveP(); hud(); renderSongs(); YG.good(); banner('天赋升级成功');
    }
  });
  window.addEventListener('keydown', function (e) {
    if (!S.running) return;
    var k = e.key.toLowerCase();
    if (e.code === 'Space') { e.preventDefault(); judgeAt(-1); }
    else if (k === 'a' || k === '1') judgeAt(0);
    else if (k === 's' || k === '2') judgeAt(1);
    else if (k === 'd' || k === '3') judgeAt(2);
    else if (k === 'f' || k === '4') judgeAt(3);
  });
  cv.addEventListener('pointerdown', function (e) {
    if (!S.running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W;
    judgeAt(Math.max(0, Math.min(3, Math.floor(x / (W / LANES)))));
    e.preventDefault();
  });

  loadP(); fresh(); S.chart = genChart(SONGS[0]); hud(); renderSongs(); draw();
  $('ovTitle').textContent = '鼓魂试炼';
  $('ovText').innerHTML = '音符落到判定线时按 <b>空格</b> 或点击对应轨道。PERFECT/GREAT/GOOD 判定决定准确度与评级，MISS 会断连并扣体力。十二段曲目逐级解锁，最终对决鼓魔。';
  $('ovAgain').textContent = '开始试炼';
  $('overlay').classList.remove('hidden');
})();
