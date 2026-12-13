(function () {
  'use strict';
  var ID = 'pong';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), ctx = cv.getContext('2d');
  var W = 600, H = 400, PW = 12;

  // ===== 12 位对手（关卡数据）=====
  var OPP = [
    { name: '街球新手', desc: '只会平推，失误很多', spd: 150, err: 46, len: 70, bs: 220, spin: 0, tp: 8 },
    { name: '球房学生', desc: '略有角度，动作偏慢', spd: 175, err: 38, len: 68, bs: 240, spin: .2, tp: 9 },
    { name: '快递小哥', desc: '手快，但落点粗糙', spd: 205, err: 32, len: 66, bs: 255, spin: .3, tp: 10 },
    { name: '快攻手', desc: '专打刁钻角度', spd: 235, err: 24, len: 64, bs: 285, spin: .6, tp: 12 },
    { name: '左手将', desc: '球路反常，旋转诡异', spd: 250, err: 20, len: 64, bs: 290, spin: .9, tp: 13 },
    { name: '老球痞', desc: '黏人防守，难以打穿', spd: 245, err: 18, len: 86, bs: 270, spin: .5, tp: 14 },
    { name: '防守魔师', desc: '几乎不漏球，耐力惊人', spd: 270, err: 14, len: 96, bs: 280, spin: .6, tp: 16 },
    { name: '旋转大师', desc: '上下旋交替，球路弯曲', spd: 285, err: 12, len: 64, bs: 300, spin: 1.3, tp: 18 },
    { name: '省队高手', desc: '攻守兼备，反应极快', spd: 320, err: 9, len: 62, bs: 330, spin: 1.0, tp: 20 },
    { name: '国家队手', desc: '极限反应，几乎没有弱点', spd: 350, err: 6, len: 60, bs: 355, spin: 1.1, tp: 24 },
    { name: '无影·影分身', desc: '球王前哨：分身快攻', spd: 380, err: 5, len: 64, bs: 380, spin: 1.2, tp: 28 },
    { name: '球王·无影', desc: '终极 BOSS：三阶段，近乎无失误', spd: 410, err: 3, len: 66, bs: 400, spin: 1.4, tp: 50, boss: true }
  ];

  // ===== 存档（独立于排行榜）=====
  var SKEY = 'yuconfin_pong_save';
  var save = { unlocked: 1, tp: 0, up: { paddle: 0, legs: 0, smash: 0, eye: 0 }, ach: {} };
  function loadSave() {
    try {
      var raw = localStorage.getItem(SKEY);
      if (raw) { var s = JSON.parse(raw); save.unlocked = s.unlocked || 1; save.tp = s.tp || 0;
        if (s.up) for (var k in save.up) save.up[k] = s.up[k] || 0;
        if (s.ach) save.ach = s.ach; }
    } catch (e) {}
  }
  function store() { try { localStorage.setItem(SKEY, JSON.stringify(save)); } catch (e) {} }

  var ACHDefs = [
    { k: 'first', n: '初出茅庐', d: '赢下第一场' },
    { k: 'smash10', n: '十连扣杀', d: '单场扣杀 10 次' },
    { k: 'shutout', n: '零封对手', d: '7:0 赢下一场' },
    { k: 'perfect', n: '满体力通关', d: '体力始终高于 50 赢关' },
    { k: 'champion', n: '联赛冠军', d: '击败球王·无影' }
  ];
  function unlockAch(k) {
    if (save.ach[k]) return;
    save.ach[k] = 1; store();
    var def = ACHDefs.filter(function (a) { return a.k === k; })[0];
    if (def) { banner('🎖 成就：' + def.n); YG.tone(880, .16, 'sine', .07); setTimeout(function () { YG.tone(1174, .2, 'sine', .07); }, 140); renderAch(); }
  }

  // ===== 运行时状态 =====
  var level = 1, my = 0, cpu = 0, score = 0, stamina = 100;
  var py = H / 2, cy = H / 2, pLen = 70, cLen = 70;
  var ball = { x: W / 2, y: H / 2, vx: 0, vy: 0, spin: 0 };
  var charging = false, charge = 0, pending = 0, pendingT = 0;
  var state = 'menu'; // menu / playing / point / levelclear / fail / champion
  var rally = 0, smashCount = 0, minSta = 100, keys = {};
  var raf = 0, last = 0, pointT = 0, bannerT = 0;

  function opp() { return OPP[level - 1]; }
  function paddleLen() { return 70 + save.up.paddle * 8; }
  function moveSpeed() { return 430 + save.up.legs * 55; }
  function staRegen() { return 6 + save.up.legs * 1.5; }
  function smashMul() { return 1.35 + save.up.smash * .12; }

  function banner(txt) {
    var el = $('banner'); el.textContent = txt; el.classList.add('show'); bannerT = 1.5;
  }

  function hud() {
    $('myScore').textContent = my; $('cpuScore').textContent = cpu;
    $('score').textContent = score; $('tp').textContent = save.tp;
    $('best').textContent = YG.best(ID) || '--';
    var tag = $('lvTag'); tag.textContent = '第 ' + level + ' 关 · ' + opp().name;
    tag.classList.toggle('boss', !!opp().boss);
    $('oppDesc').textContent = '对手打法：' + opp().desc;
    var sb = $('staBar'); sb.style.width = stamina + '%'; sb.classList.toggle('low', stamina < 25);
    $('chgBar').style.width = Math.round(charge * 100) + '%';
  }

  function renderUp() {
    var cost = function (v) { return (v + 1) * 10; };
    var map = { paddle: ['cPaddle', 4], legs: ['cLegs', 4], smash: ['cSmash', 4], eye: ['cEye', 2] };
    for (var k in map) {
      var el = $(map[k][0]); var lv = save.up[k];
      el.textContent = lv + '/' + map[k][1];
    }
    var btns = document.querySelectorAll('.up');
    btns.forEach(function (b) {
      var k = b.getAttribute('data-up'); var max = map[k][1];
      var c = cost(save.up[k]);
      var tag = b.querySelector('b');
      if (save.up[k] >= max) { b.disabled = true; tag.textContent = '已满'; }
      else { b.disabled = save.tp < c; tag.textContent = c + ' 点'; }
    });
  }

  function renderMap() {
    var m = $('lvMap'); m.innerHTML = '';
    for (var i = 1; i <= 12; i++) {
      var c = document.createElement('div');
      c.className = 'lvcell' + (i < level ? ' done' : '') + (i === level ? ' cur' : '') + (i === 12 ? ' boss' : '') + (i > save.unlocked ? ' lock' : '');
      c.textContent = i === 12 ? '王' : i;
      if (i <= save.unlocked) {
        (function (n) { c.addEventListener('click', function () { if (state === 'menu' || state === 'fail' || state === 'levelclear') { level = n; setupPoint(); } }); })(i);
      }
      m.appendChild(c);
    }
  }

  function renderAch() {
    var el = $('achList'); el.innerHTML = '';
    ACHDefs.forEach(function (a) {
      var d = document.createElement('div');
      d.className = save.ach[a.k] ? 'got' : '';
      d.textContent = (save.ach[a.k] ? '★ ' : '☆ ') + a.n + ' - ' + a.d;
      el.appendChild(d);
    });
  }

  function serve(dir) {
    ball.x = W / 2; ball.y = H / 2;
    var bs = opp().bs;
    ball.vx = dir * bs; ball.vy = (Math.random() - .5) * bs * .8;
    ball.spin = 0; rally = 0;
    pLen = paddleLen(); cLen = opp().len;
  }

  function startLevel() {
    my = 0; cpu = 0; stamina = 100; py = H / 2; cy = H / 2;
    smashCount = 0; minSta = 100; charge = 0; charging = false; pending = 0;
    state = 'playing';
    $('overlay').classList.add('hidden');
    serve(Math.random() < .5 ? -1 : 1);
    hud(); last = performance.now();
  }

  function setupPoint() {
    state = 'menu';
    $('ovTitle').textContent = '第 ' + level + ' 关 · ' + opp().name;
    $('ovText').textContent = opp().desc + '。先得 7 分且领先 2 分获胜。按住空格蓄力扣杀，注意体力。';
    $('ovAgain').textContent = '开始挑战';
    $('overlay').classList.remove('hidden');
    hud(); renderMap();
  }

  function levelClear(star) {
    state = 'levelclear';
    var reward = opp().tp + star * 4;
    save.tp += reward;
    if (level >= save.unlocked && save.unlocked < 12) save.unlocked = level + 1;
    store();
    unlockAch('first');
    if (smashCount >= 10) unlockAch('smash10');
    if (cpu === 0) unlockAch('shutout');
    if (minSta > 50) unlockAch('perfect');
    var champ = opp().boss;
    if (champ) unlockAch('champion');
    $('ovTitle').textContent = champ ? '🏆 联赛冠军！' : '第 ' + level + ' 关通过！';
    $('ovText').textContent = '比分 ' + my + ':' + cpu + ' · ' + '★'.repeat(star) + '☆'.repeat(3 - star) +
      ' · 获得 ' + reward + ' 训练点' + (champ ? '。你击败了球王·无影，捧起荣耀奖杯！' : '。');
    $('ovAgain').textContent = champ ? '再次挑战' : (level < 12 ? '进入下一关' : '再来一局');
    $('overlay').classList.remove('hidden');
    YG.good(); hud(); renderUp(); renderMap();
  }

  function fail() {
    state = 'fail';
    $('ovTitle').textContent = '惜败';
    $('ovText').textContent = '比分 ' + my + ':' + cpu + '。对手太强了——用训练点升级装备，或读准球路再战。';
    $('ovAgain').textContent = '重试本关';
    $('overlay').classList.remove('hidden');
    YG.bad();
  }

  function point(scored) {
    if (scored) { my++; score += 10 + Math.floor(rally / 3); if (my >= 7 && my - cpu >= 2) { YG.best(ID, score); levelClear(calcStar()); return; } }
    else { cpu++; if (cpu >= 7 && cpu - my >= 2) { fail(); return; } }
    hud();
    state = 'point'; pointT = .7;
    banner(scored ? (rally > 6 ? '🔥 精彩回合 +' : '得分！') : '失分');
    if (scored) YG.tone(660, .12, 'sine', .07); else YG.tone(200, .18, 'sawtooth', .06);
  }
  function calcStar() {
    if (cpu === 0) return 3;
    if (cpu <= 3) return 2;
    return 1;
  }

  function aiParams() {
    var p = opp(); var spd = p.spd, err = p.err;
    if (p.boss) {
      // 三阶段：随玩家得分增强
      if (my >= 5) { spd *= 1.18; err *= .5; }
      else if (my >= 3) { spd *= 1.08; err *= .7; }
    }
    return { spd: spd, err: err };
  }

  function paddleHit(isPlayer) {
    var p = opp();
    var power = 0;
    if (isPlayer) {
      // 击球点决定旋转
      var rel = (ball.y - py) / pLen - .5; // -0.5..0.5
      ball.spin = rel * 260;
      power = charging ? charge : (pendingT > 0 ? pending : 0);
      if (power > .15 && stamina >= 25) {
        var mul = smashMul() + power * .5;
        ball.vx = Math.abs(ball.vx) * mul;
        smashCount++;
        stamina -= 18;
        banner('💥 扣杀！');
        YG.tone(150, .18, 'sawtooth', .09);
      } else {
        ball.vx = Math.abs(ball.vx) * 1.03;
        stamina -= 3;
        YG.tone(500, .07, 'triangle', .05);
      }
      charging = false; charge = 0; pending = 0; pendingT = 0;
      ball.vy += ball.spin * .35;
    } else {
      var rel2 = (ball.y - cy) / cLen - .5;
      ball.vy += rel2 * p.spin * 90;
      ball.vx = -Math.abs(ball.vx) * 1.02;
      YG.tone(440, .06, 'triangle', .04);
    }
    rally++;
    minSta = Math.min(minSta, stamina);
  }

  function update(dt) {
    if (state === 'point') { pointT -= dt; if (pointT <= 0) { state = 'playing'; serve(ball.vx < 0 ? 1 : -1); } return; }
    if (state !== 'playing') return;

    // 玩家移动
    if (keys.w) py -= moveSpeed() * dt;
    if (keys.s) py += moveSpeed() * dt;
    var slowed = stamina < 25 ? .72 : 1;
    py = Math.max(0, Math.min(H - pLen, py));

    // 蓄力
    if (charging) charge = Math.min(1, charge + dt * 1.25);

    // AI 预测落点（含旋转），带误差
    var ap = aiParams();
    var predict = ball.y;
    if (ball.vx > 0) {
      var t = (W - PW - 18 - ball.x) / Math.max(1, ball.vx);
      predict = ball.y + ball.vy * t + ball.spin * t * t * .12;
    }
    var target = predict - cLen / 2 + (Math.random() - .5) * ap.err;
    var step = ap.spd * slowed * dt;
    if (target > cy) cy = Math.min(target, cy + step);
    else cy = Math.max(target, cy - step);
    cy = Math.max(0, Math.min(H - cLen, cy));

    // 体力恢复
    if (!charging) stamina = Math.min(100, stamina + staRegen() * dt);
    if (pendingT > 0) pendingT -= dt;

    // 球运动（旋转造成弧线）
    ball.vy += ball.spin * dt * 1.4;
    ball.vx *= (1 + dt * .015);
    ball.x += ball.vx * dt; ball.y += ball.vy * dt;
    if (ball.y < 6) { ball.y = 6; ball.vy = Math.abs(ball.vy); ball.spin *= -.5; YG.tone(300, .04, 'square', .03); }
    if (ball.y > H - 6) { ball.y = H - 6; ball.vy = -Math.abs(ball.vy); ball.spin *= -.5; YG.tone(300, .04, 'square', .03); }

    // 玩家球板碰撞
    if (ball.vx < 0 && ball.x < 24 && ball.x > 6 && ball.y > py - 6 && ball.y < py + pLen + 6) {
      ball.x = 24; paddleHit(true);
    }
    // CPU 球板碰撞
    if (ball.vx > 0 && ball.x > W - 24 && ball.x < W - 6 && ball.y > cy - 6 && ball.y < cy + cLen + 6) {
      ball.x = W - 24; paddleHit(false);
    }
    // 出界得分
    if (ball.x < -12) point(false);
    else if (ball.x > W + 12) point(true);
    hud();
  }

  function draw() {
    ctx.fillStyle = '#08170f'; ctx.fillRect(0, 0, W, H);
    // 背景网格
    ctx.strokeStyle = 'rgba(74,222,128,.05)'; ctx.lineWidth = 1;
    for (var g = 0; g < W; g += 40) { ctx.beginPath(); ctx.moveTo(g, 0); ctx.lineTo(g, H); ctx.stroke(); }
    // 中线
    ctx.strokeStyle = 'rgba(74,222,128,.22)'; ctx.setLineDash([8, 10]);
    ctx.beginPath(); ctx.moveTo(W / 2, 0); ctx.lineTo(W / 2, H); ctx.stroke(); ctx.setLineDash([]);
    // 鹰眼落点提示
    if (save.up.eye > 0 && ball.vx < 0 && state === 'playing') {
      var tt = (ball.x - 24) / Math.max(1, -ball.vx);
      var ly = ball.y + ball.vy * tt + ball.spin * tt * tt * .12;
      ctx.fillStyle = 'rgba(244,201,93,' + (.3 + save.up.eye * .12) + ')';
      ctx.beginPath(); ctx.arc(24, Math.max(8, Math.min(H - 8, ly)), 5 + save.up.eye, 0, 7); ctx.fill();
    }
    // 球板
    ctx.fillStyle = '#a3e635'; ctx.fillRect(12, py, PW, pLen);
    ctx.fillStyle = '#7dd3fc'; ctx.fillRect(W - 12 - PW, cy, PW, cLen);
    // 蓄力指示
    if (charging && charge > .02) {
      ctx.strokeStyle = charge > .8 ? '#fb923c' : '#f4c95d'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(18, py + pLen / 2, 18 + charge * 8, -Math.PI / 2, -Math.PI / 2 + charge * Math.PI * 2); ctx.stroke();
    }
    // 球拖尾
    ctx.fillStyle = 'rgba(244,201,93,.25)';
    ctx.beginPath(); ctx.arc(ball.x - ball.vx * .02, ball.y - ball.vy * .02, 9, 0, 7); ctx.fill();
    ctx.fillStyle = '#f4c95d'; ctx.beginPath(); ctx.arc(ball.x, ball.y, 7, 0, 7); ctx.fill();
    // 比分
    ctx.fillStyle = 'rgba(233,247,239,.10)'; ctx.font = '800 64px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(my + '   ' + cpu, W / 2, 84);
    // BOSS 阶段提示
    if (opp().boss && state === 'playing') {
      var ph = my >= 5 ? '第三阶段·影分身' : my >= 3 ? '第二阶段·旋转' : '第一阶段·平推';
      ctx.fillStyle = 'rgba(248,113,113,.7)'; ctx.font = '700 13px sans-serif';
      ctx.fillText('球王状态：' + ph, W / 2, H - 14);
    }
  }

  function loop(ts) {
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.033, (ts - last) / 1000 || 0); last = ts;
    if (bannerT > 0) { bannerT -= dt; if (bannerT <= 0) $('banner').classList.remove('show'); }
    update(dt); draw();
  }

  // ===== 输入 =====
  function down() { if (state !== 'playing') return; charging = true; charge = 0; }
  function up() {
    if (!charging) return;
    charging = false;
    if (charge > .15) { pending = charge; pendingT = .65; }
    charge = 0;
  }
  cv.addEventListener('pointerdown', function (e) { e.preventDefault(); down(); movePaddle(e); });
  cv.addEventListener('pointermove', function (e) { if (e.buttons) movePaddle(e); });
  cv.addEventListener('pointerup', function (e) { e.preventDefault(); up(); });
  cv.addEventListener('pointercancel', up);
  function movePaddle(e) {
    var r = cv.getBoundingClientRect();
    py = (e.clientY - r.top) / r.height * H - pLen / 2;
  }
  document.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'w' || k === 'arrowup') { keys.w = true; e.preventDefault(); }
    if (k === 's' || k === 'arrowdown') { keys.s = true; e.preventDefault(); }
    if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) down(); }
  });
  document.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'w' || k === 'arrowup') keys.w = false;
    if (k === 's' || k === 'arrowdown') keys.s = false;
    if (e.code === 'Space') { e.preventDefault(); up(); }
  });

  document.querySelectorAll('.up').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-up'); var max = { paddle: 4, legs: 4, smash: 4, eye: 2 }[k];
      var cost = (save.up[k] + 1) * 10;
      if (save.up[k] >= max || save.tp < cost) return;
      save.tp -= cost; save.up[k]++; store();
      YG.good(); renderUp(); hud();
    });
  });

  $('ovAgain').addEventListener('click', function () {
    if (state === 'levelclear') {
      if (level < 12) level++;
      startLevel();
    } else if (state === 'champion') { level = 1; startLevel(); }
    else startLevel();
  });
  $('newBtn').addEventListener('click', function () { score = 0; setupPoint(); });

  loadSave(); renderUp(); renderMap(); renderAch(); hud();
  setupPoint();
  last = performance.now(); raf = requestAnimationFrame(loop);
})();
