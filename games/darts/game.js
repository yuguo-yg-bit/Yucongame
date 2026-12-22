/* 玉国游戏 · 金镖联赛：12 关 1v1 真实飞镖赛制 / 301·501 减分 / 双倍收尾 / 风速提前量 / 镖具升级 */
(function () {
  'use strict';
  var ID = 'darts', BEST_KEY = 'darts_best', SAVE_KEY = 'darts_save';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('dartsCanvas'), c = cv.getContext('2d'), W = cv.width, H = cv.height;
  var BX = 320, BY = 250, R = 118;
  var SECTORS = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
  var LEVELS = [
    { n: '酒馆常客', i: '🍺', start: 201, wind: [0, 0], mv: [0, 0, 0], acc: .55, r: '街头热身' },
    { n: '柜台老板娘', i: '🫖', start: 201, wind: [0, 0], mv: [0, 0, 0], acc: .60, r: '稳扎稳打' },
    { n: '镇赛新秀', i: '🎒', start: 301, wind: [12, 0], mv: [18, 0, .9], acc: .66, r: '微风湿靶' },
    { n: '集市铁匠', i: '🔨', start: 301, wind: [-14, 4], mv: [22, 0, 1.1], acc: .70, r: '逆风横移' },
    { n: '码头水手', i: '⚓', start: 301, wind: [8, 16], mv: [0, 22, 1.2], acc: .74, r: '海风摆靶' },
    { n: '灯塔看守', i: '🗼', start: 301, wind: [-18, -10], mv: [16, 12, 1.3], acc: .78, r: '交叉风' },
    { n: '巡回老将', i: '🧢', start: 301, wind: [22, 8], mv: [24, 14, 1.5], acc: .82, r: '缩靶旋风' },
    { n: '酒馆擂主', i: '🥋', start: 301, wind: [-24, -12], mv: [26, 0, 1.7], acc: .85, r: '高速横移' },
    { n: '省赛冠军', i: '🏅', start: 301, wind: [26, -14], mv: [20, 20, 1.8], acc: .88, r: '双轴摆动' },
    { n: '联赛亚军', i: '🥈', start: 501, wind: [-28, 16], mv: [28, 16, 2.0], acc: .90, r: '501 长局' },
    { n: '北镇神射手', i: '🏹', start: 501, wind: [30, 18], mv: [30, 22, 2.2], acc: .92, r: '强风高速' },
    { n: '银手·洛克', i: '👑', start: 501, wind: [28, -20], mv: [30, 24, 2.4], acc: .94, r: 'BOSS · 每 2 轮阵风变向' }
  ];
  var ACH = [
    { k: 't60', n: '一镖六十', d: '单镖命中 T20 得 60 分' },
    { k: 'checkout', n: '漂亮收官', d: '用双倍环合法清零获胜' },
    { k: 'nobust', n: '零爆分夺冠', d: '整场不爆分并获胜' },
    { k: 'streak', n: '连中六镖', d: '连续 6 镖命中有效分' },
    { k: 'boss', n: '金镖之王', d: '击败银手·洛克' }
  ];
  var S = {}, fx = [], banner = null, shake = 0, lastT = 0, raf = 0, aimX = BX, aimY = BY, pointerUsed = false;

  function loadSave() {
    try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch (e) { return {}; }
  }
  function writeSave() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        coinBank: S.coinBank, upTip: S.upTip, upWind: S.upWind, upDbl: S.upDbl,
        ach: S.ach, stars: S.stars
      }));
    } catch (e) {}
  }
  function sfx(k) {
    if (k === 'hit') { YG.tone(520, .06, 'triangle', .07); setTimeout(function () { YG.tone(780, .09, 'sine', .05); }, 45); }
    else if (k === 'bull') { YG.note(0); setTimeout(function () { YG.note(4); }, 90); }
    else if (k === 'bust') YG.tone(170, .28, 'sawtooth', .08);
    else if (k === 'win') { YG.note(0); setTimeout(function () { YG.note(2); }, 90); setTimeout(function () { YG.note(4); }, 180); setTimeout(function () { YG.note(7); }, 270); }
    else YG.click();
  }
  function toast(txt, color) { fx.push({ type: 'text', txt: txt, x: W / 2, y: 100, vy: -28, life: 1.5, color: color || '#a3e635' }); }
  function floatAt(x, y, txt, color) { fx.push({ type: 'text', txt: txt, x: x, y: y, vy: -34, life: 1.1, color: color || '#f4c95d' }); }
  function burst(x, y, color, n) {
    for (var i = 0; i < (n || 10); i++) {
      var a = Math.random() * Math.PI * 2, sp = 50 + Math.random() * 100;
      fx.push({ type: 'dot', x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: .55, color: color });
    }
  }
  function unlockAch(k) {
    if (S.ach.indexOf(k) >= 0) return;
    S.ach.push(k);
    var a = ACH.filter(function (x) { return x.k === k; })[0];
    if (a) { toast('🏅 成就：' + a.n, '#f4c95d'); sfx('win'); }
    writeSave(); renderSide();
  }
  function upCost(k) {
    var lv = k === 'tip' ? S.upTip : k === 'wind' ? S.upWind : S.upDbl;
    return Math.round(60 * Math.pow(1.6, lv - 1) / 10) * 10;
  }
  function fresh() {
    var sv = loadSave();
    S = {
      level: 1, score: 0, coins: 0, coinBank: sv.coinBank || 0,
      upTip: sv.upTip || 1, upWind: sv.upWind || 1, upDbl: sv.upDbl || 1,
      ach: sv.ach || [], stars: sv.stars || {},
      items: { steady: 1, eye: 0, courage: 0 },
      round: 1, myRem: 201, rivalRem: 201, myDarts: 0,
      wind: { x: 0, y: 0 }, offset: { x: 0, y: 0 }, t: 0,
      streak: 0, maxStreak: 0, bestDart: 0, busts: 0,
      phase: 'idle', token: 0, finishedDouble: false,
      stuck: [], steadyActive: false, eyeActive: false, courageActive: false, lastWin: false
    };
    renderSide();
  }
  function windFactor() { return Math.max(.25, 1 - .25 * (S.upWind - 1)); }
  function comboMult() { return Math.min(2, 1 + Math.floor(S.streak / 3) * .25); }
  function startLevel(lv) {
    S.token++;
    var cfg = LEVELS[lv - 1];
    S.level = lv; S.round = 1; S.myRem = cfg.start; S.rivalRem = cfg.start;
    S.myDarts = 0; S.streak = 0; S.bestDart = 0; S.busts = 0; S.finishedDouble = false;
    S.wind = { x: cfg.wind[0], y: cfg.wind[1] };
    S.offset = { x: 0, y: 0 }; S.t = 0;
    S.phase = 'player';
    S.stuck = [];
    banner = { t: '第 ' + lv + ' 场 · ' + cfg.n, s: cfg.r + ' · ' + cfg.start + ' 分起', life: 2.0 };
    aimX = BX; aimY = BY; pointerUsed = false;
    $('shopOv').classList.add('hidden');
    renderSide();
  }
  function targetCenter() { return { x: BX + S.offset.x, y: BY + S.offset.y }; }
  function predictLanding(ax, ay) {
    var f = S.items.steady > 0 && S.steadyActive ? 0 : windFactor();
    return { x: ax + S.wind.x * f, y: ay + S.wind.y * f };
  }
  function scoreAt(px, py, cx, cy) {
    var dx = px - cx, dy = py - cy, d = Math.sqrt(dx * dx + dy * dy);
    var dblBonus = (S.upDbl - 1) * 3;
    if (d <= 10) return { pts: 50, ring: 'BULL', double: true, base: 50 };
    if (d <= 22) return { pts: 25, ring: '25', double: false, base: 25 };
    if (d > R + dblBonus) return { pts: 0, ring: 'MISS', double: false, base: 0 };
    var ang = Math.atan2(dy, dx);
    var idx = Math.floor(((ang + Math.PI / 2 + Math.PI * 4) % (Math.PI * 2)) / (Math.PI * 2 / 20)) % 20;
    var base = SECTORS[idx];
    var ring, mult = 1;
    if (d >= 104 - dblBonus) { ring = 'D'; mult = 2; }
    else if (d >= 62 && d <= 74) { ring = 'T'; mult = 3; }
    else { ring = 'S'; }
    return { pts: base * mult, ring: ring + base, double: ring === 'D', base: base };
  }
  function addScore(n) {
    S.score += n;
    if (S.score > YG.best(BEST_KEY)) YG.best(BEST_KEY, S.score);
    renderSide();
  }
  function addCoins(n) { S.coins += n; renderSide(); }
  function applyHit(who, res, px, py) {
    var rem = who === 'me' ? S.myRem : S.rivalRem;
    var before = rem, after = rem - res.pts;
    var bust = false, win = false;
    if (after < 0 || after === 1 || (after === 0 && !res.double)) {
      if (!(who === 'me' && S.courageActive)) {
        bust = true; after = before;
      } else if (after < 0) after = 0;
      if (who === 'me') S.courageActive = false;
    }
    if (who === 'me') {
      S.myRem = after;
      S.stuck.push({ x: px, y: py, who: 'me', pts: bust ? 0 : res.pts, ring: bust ? 'BUST' : res.ring, life: 4 });
      if (bust) { S.busts++; S.streak = 0; shake = 6; sfx('bust'); toast('💥 爆分！回退到 ' + before, '#f87171'); }
      else {
        S.streak++; S.maxStreak = Math.max(S.maxStreak, S.streak);
        S.bestDart = Math.max(S.bestDart, res.pts);
        addScore(Math.round(res.pts * comboMult()));
        if (res.pts >= 60) unlockAch('t60');
        if (S.streak >= 6) unlockAch('streak');
        sfx(res.ring === 'BULL' ? 'bull' : 'hit');
        floatAt(px, py - 14, res.ring + ' · −' + res.pts, res.ring === 'BULL' ? '#facc15' : '#a3e635');
        burst(px, py, res.ring === 'BULL' ? '#facc15' : '#a3e635', res.pts >= 40 ? 16 : 8);
        if (after === 0) { S.finishedDouble = true; unlockAch('checkout'); }
      }
      S.myDarts++;
    } else {
      S.rivalRem = after;
      S.stuck.push({ x: px, y: py, who: 'rival', pts: bust ? 0 : res.pts, ring: bust ? 'BUST' : res.ring, life: 4 });
      if (bust) floatAt(px, py - 14, '对手爆分', '#f87171');
      else floatAt(px, py - 14, '对手 ' + res.ring + ' −' + res.pts, '#fca5a5');
    }
    renderSide();
    if (after === 0) win = true;
    return { bust: bust, win: win };
  }
  function throwPlayer(ax, ay) {
    if (S.phase !== 'player' || !S.running) return;
    var land = predictLanding(ax, ay);
    var jitter = Math.max(1.5, 6 - (S.upTip - 1) * 1.2);
    land.x += (Math.random() - .5) * jitter * 2;
    land.y += (Math.random() - .5) * jitter * 2;
    var cc = targetCenter();
    var res = scoreAt(land.x, land.y, cc.x, cc.y);
    var out = applyHit('me', res, land.x, land.y);
    if (out.win) { finishMatch(true); return; }
    if (S.myDarts >= 3) startRivalTurn();
  }
  function aiThrow() {
    var cfg = LEVELS[S.level - 1], cc = targetCenter();
    var acc = cfg.acc;
    var targetBase = 20;
    if (S.rivalRem <= 40 && S.rivalRem > 0 && S.rivalRem % 2 === 0) targetBase = Math.min(20, S.rivalRem / 2);
    var hit = Math.random() < acc;
    var ang = -Math.PI / 2 + (SECTORS.indexOf(targetBase) + (hit ? (Math.random() - .5) * .12 : (Math.random() - .5) * 2)) * (Math.PI * 2 / 20);
    var rad = hit ? (Math.random() < .28 ? 68 : Math.random() < .35 ? 111 : 40) : R + 12 + Math.random() * 30;
    var px = cc.x + Math.cos(ang) * rad, py = cc.y + Math.sin(ang) * rad;
    var res = scoreAt(px, py, cc.x, cc.y);
    return applyHit('rival', res, px, py);
  }
  function startRivalTurn() {
    S.phase = 'rival'; S.stuck = [];
    var tk = S.token, i = 0;
    banner = { t: LEVELS[S.level - 1].n + ' 投镖', s: '对手正在投掷…', life: .65 };
    function next() {
      if (tk !== S.token || !S.running) return;
      if (i >= 3) { endRound(); return; }
      var out = aiThrow(); i++;
      if (out.win) { finishMatch(false); return; }
      setTimeout(next, 430);
    }
    setTimeout(next, 480);
  }
  function endRound() {
    S.round++;
    if (S.round > 8) {
      if (S.myRem !== S.rivalRem) { finishMatch(S.myRem < S.rivalRem); return; }
      if (S.round > 10) { finishMatch(S.myRem <= S.rivalRem); return; }
    }
    S.myDarts = 0; S.steadyActive = false;
    S.stuck = [];
    if (S.level === 12 && S.round % 2 === 1) {
      S.wind.x *= -1; S.wind.y *= -1;
      toast('💨 阵风变向！', '#facc15'); sfx('hit');
    }
    S.phase = 'player';
    renderSide();
  }
  function finishMatch(win) {
    S.phase = 'over'; S.stuck = [];
    var cfg = LEVELS[S.level - 1];
    var prize = win ? 45 + S.level * 12 : 18 + S.level * 4;
    addCoins(prize);
    if (win) {
      addScore(150 * S.level + Math.max(0, 9 - S.round) * 30);
      if (S.busts === 0) unlockAch('nobust');
      if (S.level >= 12) unlockAch('boss');
      var star = 1 + (S.round <= 6 ? 1 : 0) + (S.busts === 0 ? 1 : 0);
      S.stars[S.level] = Math.max(S.stars[S.level] || 0, star);
      sfx('win');
    } else sfx('bust');
    writeSave();
    banner = null;
    $('shopTitle').textContent = win ? '🏆 胜局结算' : '😔 惜败重赛';
    $('shopMsg').textContent = (win ? '击败 ' : '不敌 ') + cfg.n +
      '　我的剩余 ' + S.myRem + ' / 对手 ' + S.rivalRem +
      '　最高单镖 ' + S.bestDart + '　奖金 +' + prize + ' 金　持有 ' + S.coins + ' 金';
    var offers = [
      { k: 'steady', n: '🌀 稳手（无视风）', p: 30 },
      { k: 'eye', n: '🔍 鹰眼', p: 25 },
      { k: 'courage', n: '🍺 壮胆', p: 30 }
    ];
    var box = $('shopList'); box.innerHTML = '';
    offers.forEach(function (o) {
      var line = document.createElement('div'); line.className = 'dt-shop';
      var sp = document.createElement('span'); sp.textContent = o.n + ' · ' + o.p + ' 金';
      var btn = document.createElement('button'); btn.className = 'gbtn'; btn.textContent = '购买';
      btn.disabled = S.coins < o.p;
      btn.onclick = function () { if (S.coins < o.p) return; S.coins -= o.p; S.items[o.k]++; sfx('hit'); finishMatch(win); };
      line.appendChild(sp); line.appendChild(btn); box.appendChild(line);
    });
    $('shopGo').textContent = win ? (S.level >= 12 ? '查看冠军结局' : '挑战下一场') : '重赛本场';
    $('shopOv').classList.remove('hidden');
    S.lastWin = win;
    renderSide();
  }
  function closeShop() {
    if (S.lastWin) {
      if (S.level >= 12) { endRun(true); return; }
      startLevel(S.level + 1);
    } else startLevel(S.level);
  }
  function endRun(win) {
    $('shopOv').classList.add('hidden');
    S.coinBank += Math.floor(S.coins * .5); writeSave();
    var isNew = YG.best(BEST_KEY, S.score);
    $('ovTitle').textContent = '🏆 金镖联赛冠军！';
    $('ovText').textContent = '你击败了银手·洛克，摘得十二镇镖王桂冠！ 得分 ' + S.score +
      (isNew ? ' 🎉 新纪录！' : '') + '。营地保留 ' + Math.floor(S.coins * .5) + ' 金币用于升级。';
    $('ovAgain').textContent = '再战联赛';
    $('overlay').classList.remove('hidden');
    renderSide();
  }
  function useItem(k) {
    if (S.phase !== 'player' || !S.items[k]) { YG.bad(); return; }
    S.items[k]--;
    if (k === 'steady') { S.steadyActive = true; toast('🌀 稳手生效，本轮无视风速', '#86efac'); }
    else if (k === 'eye') { S.eyeActive = true; toast('🔍 鹰眼：已标出最佳收尾区', '#facc15'); }
    else if (k === 'courage') { S.courageActive = true; toast('🍺 壮胆：本轮爆分不回退', '#facc15'); }
    sfx('hit'); renderSide();
  }
  function buyUp(k) {
    var field = k === 'tip' ? 'upTip' : k === 'wind' ? 'upWind' : 'upDbl';
    var max = k === 'dbl' ? 3 : 4;
    if (S[field] >= max) return;
    var cost = upCost(k);
    if (S.coinBank < cost) { YG.bad(); return; }
    S.coinBank -= cost; S[field]++;
    sfx('win'); toast('⬆️ 镖具升级成功', '#f4c95d'); writeSave(); renderSide();
  }
  function start() {
    var bank = S.coinBank, ach = S.ach, stars = S.stars, upTip = S.upTip, upWind = S.upWind, upDbl = S.upDbl;
    fresh();
    S.coinBank = bank; S.ach = ach; S.stars = stars; S.upTip = upTip; S.upWind = upWind; S.upDbl = upDbl;
    S.running = true; fx = []; shake = 0;
    $('overlay').classList.add('hidden'); $('shopOv').classList.add('hidden');
    startLevel(1);
  }
  function renderSide() {
    var cfg = LEVELS[S.level - 1];
    $('score').textContent = S.score;
    $('extra').textContent = S.level + ' / ' + S.round;
    $('best').textContent = YG.best(BEST_KEY) || '--';
    $('uiRival').textContent = cfg.i + ' ' + cfg.n;
    $('uiRivalRem').textContent = S.rivalRem;
    $('barRival').style.width = (S.rivalRem / cfg.start * 100) + '%';
    $('uiMyRem').textContent = S.myRem;
    $('barMy').style.width = (S.myRem / cfg.start * 100) + '%';
    var w = S.wind, f = windFactor();
    $('uiWind').textContent = (w.x === 0 && w.y === 0) ? '无风' :
      ('(' + Math.round(w.x * f) + ',' + Math.round(w.y * f) + ') ' + (S.steadyActive ? '· 已稳手' : ''));
    $('uiDarts').textContent = S.myDarts + ' / 3';
    $('uiCombo').textContent = '×' + comboMult().toFixed(2) + ' (' + S.streak + ')';
    $('uiCoin').textContent = S.coins + '（营地 ' + S.coinBank + '）';
    $('nSteady').textContent = '×' + S.items.steady; $('nEye').textContent = '×' + S.items.eye;
    $('nCourage').textContent = '×' + S.items.courage;
    $('itSteady').disabled = !S.items.steady; $('itEye').disabled = !S.items.eye;
    $('itCourage').disabled = !S.items.courage;
    var ups = [['tip', 'upTip', 4], ['wind', 'upWind', 4], ['dbl', 'upDbl', 3]];
    ups.forEach(function (u) {
      var b = $(u[1]); b.textContent = 'Lv.' + S[u[1]] + ' · ' + upCost(u[0]);
      b.disabled = S[u[1]] >= u[2] || S.coinBank < upCost(u[0]);
    });
    var h = '';
    for (var i = 1; i <= 12; i++) {
      var cl = 'dt-lv' + (i < S.level ? ' done' : i === S.level ? ' cur' : '') + (i === 12 ? ' boss' : '');
      h += '<div class="' + cl + '">' + (i === 12 ? '👑' : i) + (S.stars[i] ? '★' : '') + '</div>';
    }
    $('lvMap').innerHTML = h;
    $('achBox').innerHTML = ACH.map(function (a) {
      return (S.ach.indexOf(a.k) >= 0 ? '<b>🏅 ' + a.n + '</b>' : '🔒 ' + a.n) + ' · ' + a.d;
    }).join('<br>');
  }
  function ring(r, color, lw) { c.strokeStyle = color; c.lineWidth = lw || 2; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); }
  function drawBoard(cx, cy) {
    c.save(); c.translate(cx, cy);
    c.fillStyle = '#1b0f12'; c.beginPath(); c.arc(0, 0, R + 14, 0, 7); c.fill();
    for (var s = 0; s < 20; s++) {
      var a0 = -Math.PI / 2 + (s - .5) * (Math.PI * 2 / 20), a1 = a0 + Math.PI * 2 / 20;
      var seg = SECTORS[s];
      c.fillStyle = seg % 2 === 0 ? '#0c2016' : '#2a1416';
      c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R, a0, a1); c.closePath(); c.fill();
      c.fillStyle = seg % 2 === 0 ? '#14532d' : '#7f1d1d';
      c.beginPath(); c.arc(0, 0, R, a0, a1); c.arc(0, 0, 104, a1, a0, true); c.closePath(); c.fill();
      c.fillStyle = seg % 2 === 0 ? '#166534' : '#991b1b';
      c.beginPath(); c.arc(0, 0, 74, a0, a1); c.arc(0, 0, 62, a1, a0, true); c.closePath(); c.fill();
      var mid = (a0 + a1) / 2;
      c.fillStyle = '#e9f7ef'; c.font = 'bold 11px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(String(seg), Math.cos(mid) * 90, Math.sin(mid) * 90);
    }
    ring(R, '#f4c95d', 3); ring(104, '#f4c95d', 2); ring(74, '#f4c95d', 2); ring(62, '#f4c95d', 2);
    c.fillStyle = '#166534'; c.beginPath(); c.arc(0, 0, 22, 0, 7); c.fill();
    c.fillStyle = '#dc2626'; c.beginPath(); c.arc(0, 0, 10, 0, 7); c.fill();
    c.restore();
  }
  function draw(now) {
    var dt = Math.min(.05, (now - lastT) / 1000); lastT = now;
    c.save();
    if (shake > 0) { c.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake); shake = Math.max(0, shake - dt * 26); }
    c.fillStyle = '#08160f'; c.fillRect(0, 0, W, H);
    var cfg = LEVELS[S.level - 1];
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#86efac'; c.font = 'bold 15px sans-serif';
    c.fillText('第 ' + S.level + '/12 场 · ' + cfg.n + ' · 第 ' + S.round + ' 轮', W / 2, 24);
    c.fillStyle = '#8fae9e'; c.font = '12px sans-serif';
    c.fillText('我 ' + S.myRem + ' 分　VS　对手 ' + S.rivalRem + ' 分　·　' +
      (S.phase === 'player' ? '你的回合（' + S.myDarts + '/3 镖）' : '对手回合'), W / 2, 44);
    // 风向飘带
    if (S.wind.x || S.wind.y) {
      var fx2 = windFactor(), wx = S.wind.x * fx2, wy = S.wind.y * fx2;
      c.strokeStyle = '#facc15'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(70, 68); c.lineTo(70 + wx * 1.6, 68 + wy * 1.6); c.stroke();
      c.fillStyle = '#facc15'; c.font = '11px sans-serif'; c.textAlign = 'left';
      c.fillText('💨 风偏 (+' + Math.round(wx) + ',' + Math.round(wy) + ')', 92, 68);
    } else { c.fillStyle = '#8fae9e'; c.font = '11px sans-serif'; c.textAlign = 'left'; c.fillText('无风 · 直接瞄准', 70, 68); }
    var cc = targetCenter();
    drawBoard(cc.x, cc.y);
    // 已插飞镖
    S.stuck.forEach(function (d) {
      c.globalAlpha = Math.min(1, d.life / 2);
      c.strokeStyle = d.who === 'me' ? '#e2e8f0' : '#fca5a5'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(d.x, d.y); c.lineTo(d.x - 10, d.y + 22); c.stroke();
      c.fillStyle = d.who === 'me' ? '#a3e635' : '#f87171'; c.beginPath(); c.arc(d.x, d.y, 3.5, 0, 7); c.fill();
      c.globalAlpha = 1;
    });
    // 瞄准与风偏预测
    if (S.phase === 'player' && S.running) {
      var land = predictLanding(aimX, aimY);
      c.strokeStyle = 'rgba(163,230,53,.85)'; c.lineWidth = 1.5;
      c.beginPath(); c.arc(aimX, aimY, 10, 0, 7); c.stroke();
      c.beginPath(); c.moveTo(aimX, aimY); c.lineTo(land.x, land.y); c.stroke();
      c.setLineDash([4, 4]); c.strokeStyle = '#facc15'; c.lineWidth = 2;
      c.beginPath(); c.arc(land.x, land.y, 8, 0, 7); c.stroke(); c.setLineDash([]);
      if (S.eyeActive && S.myRem <= 40 && S.myRem % 2 === 0 && S.myRem >= 2) {
        var need = S.myRem / 2, idx = SECTORS.indexOf(Math.min(20, need));
        if (idx >= 0) {
          var ang = -Math.PI / 2 + idx * (Math.PI * 2 / 20);
          c.fillStyle = 'rgba(250,204,21,.35)'; c.beginPath();
          c.arc(cc.x + Math.cos(ang) * 111, cc.y + Math.sin(ang) * 111, 12, 0, 7); c.fill();
        }
      }
    }
    for (var i = fx.length - 1; i >= 0; i--) {
      var f = fx[i]; f.life -= dt;
      if (f.life <= 0) { fx.splice(i, 1); continue; }
      c.globalAlpha = Math.min(1, f.life);
      if (f.type === 'text') { f.y += f.vy * dt; c.fillStyle = f.color; c.font = 'bold 15px sans-serif'; c.textAlign = 'center'; c.fillText(f.txt, f.x, f.y); }
      else { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 150 * dt; c.fillStyle = f.color; c.beginPath(); c.arc(f.x, f.y, 3, 0, 7); c.fill(); }
      c.globalAlpha = 1;
    }
    if (banner) {
      banner.life -= dt;
      if (banner.life <= 0) banner = null;
      else {
        c.globalAlpha = Math.min(1, banner.life * 1.6);
        c.fillStyle = 'rgba(5,14,10,.86)'; c.fillRect(W / 2 - 190, H / 2 - 36, 380, 72);
        c.strokeStyle = 'rgba(163,230,53,.45)'; c.strokeRect(W / 2 - 190, H / 2 - 36, 380, 72);
        c.fillStyle = '#a3e635'; c.font = 'bold 20px sans-serif'; c.textAlign = 'center'; c.fillText(banner.t, W / 2, H / 2 - 10);
        c.fillStyle = '#e9f7ef'; c.font = '12px sans-serif'; c.fillText(banner.s, W / 2, H / 2 + 16);
        c.globalAlpha = 1;
      }
    }
    c.restore();
    S.t += dt;
    var mv = cfg.mv;
    S.offset.x = Math.sin(S.t * mv[2]) * mv[0];
    S.offset.y = Math.cos(S.t * mv[2] * .8) * mv[1];
    S.stuck.forEach(function (d) { d.life -= dt; });
    S.stuck = S.stuck.filter(function (d) { return d.life > 0; });
    raf = requestAnimationFrame(draw);
  }
  function ptr(e) {
    var r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
  }
  cv.addEventListener('pointermove', function (e) { var p = ptr(e); aimX = p.x; aimY = p.y; pointerUsed = true; });
  cv.addEventListener('pointerdown', function (e) {
    if (!S.running) return;
    var p = ptr(e); aimX = p.x; aimY = p.y;
    throwPlayer(aimX, aimY);
  });
  document.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft') aimX = Math.max(10, aimX - 12);
    else if (k === 'arrowright') aimX = Math.min(W - 10, aimX + 12);
    else if (k === 'arrowup') aimY = Math.max(10, aimY - 12);
    else if (k === 'arrowdown') aimY = Math.min(H - 10, aimY + 12);
    else if (k === ' ' || k === 'enter') { throwPlayer(aimX, aimY); e.preventDefault(); return; }
    else if (k === 'q') useItem('steady');
    else if (k === 'w') useItem('eye');
    else if (k === 'e') useItem('courage');
    else return;
    e.preventDefault();
  });
  $('itSteady').onclick = function () { useItem('steady'); };
  $('itEye').onclick = function () { useItem('eye'); };
  $('itCourage').onclick = function () { useItem('courage'); };
  $('upTip').onclick = function () { buyUp('tip'); };
  $('upWind').onclick = function () { buyUp('wind'); };
  $('upDbl').onclick = function () { buyUp('dbl'); };
  $('shopGo').onclick = closeShop;
  $('newBtn').onclick = function () { YG.click(); start(); };
  $('ovAgain').onclick = function () { YG.click(); start(); };

  fresh();
  S.myRem = 201; S.rivalRem = 201;
  renderSide();
  lastT = performance.now(); raf = requestAnimationFrame(draw);
})();
