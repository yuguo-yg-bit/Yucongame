/* 算术对决 · 算得快打得狠，连击加成 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('game'), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var KEY = 'math-battle';
  var hero = { hp: 100 }, foe = { hp: 100 }, score = 0, combo = 0, question = '', answer = 0, opts = [], correctIdx = 0, level = 1;
  var running = false, timeLeft = 0, raf = 0, last = 0, msg = '';

  function hud() { $('score').textContent = score; $('extra').textContent = combo; $('best').textContent = YG.best(KEY) || '--'; }
  function makeQ() {
    var a, b, op, ans;
    var t = YG.randInt(4);
    if (t === 0) { a = 2 + YG.randInt(18); b = 2 + YG.randInt(18); op = '+'; ans = a + b; }
    else if (t === 1) { a = 6 + YG.randInt(18); b = 1 + YG.randInt(Math.min(a - 1, 12)); op = '−'; ans = a - b; }
    else if (t === 2) { a = 2 + YG.randInt(11); b = 2 + YG.randInt(9); op = '×'; ans = a * b; }
    else { b = 2 + YG.randInt(9); ans = 2 + YG.randInt(15); a = ans * b; op = '÷'; }
    question = a + ' ' + op + ' ' + b + ' = ?'; answer = ans;
    opts = [ans, ans + 1, ans - 1, ans + 2, ans - 2].filter(function (v) { return v >= 0; });
    YG.shuffle(opts); correctIdx = opts.indexOf(ans);
    timeLeft = Math.max(2.2, 5 - level * .18);
  }
  function start() {
    hero.hp = 100; foe.hp = 100; score = 0; combo = 0; level = 1; msg = '选正确答案发动攻击';
    makeQ(); running = true;
    $('overlay').classList.add('hidden'); $('ctrl').classList.add('hidden');
    $('hint').textContent = '点击正确答案攻击对手 · 答错自己受伤'; hud(); last = performance.now(); raf = requestAnimationFrame(loop);
  }
  function end(win) {
    running = false;
    if (win) score += 800;
    var isNew = YG.best(KEY, score);
    $('ovTitle').textContent = win ? '击败对手！' : '你倒下了';
    $('ovText').textContent = '得分 ' + score + ' · 到达第 ' + level + ' 关' + (isNew ? ' 🎉 新纪录！' : '');
    $('ovAgain').textContent = '再战一场'; $('overlay').classList.remove('hidden'); hud();
    win ? YG.good() : YG.bad();
  }
  function solve(i) {
    if (!running) return;
    if (i === correctIdx) {
      var dmg = 12 + Math.min(28, combo * 3);
      foe.hp = Math.max(0, foe.hp - dmg); combo++; score += 20 + combo * 4;
      msg = '⚔️ 造成 ' + dmg + ' 点伤害！'; YG.good();
      if (foe.hp <= 0) { level++; foe.hp = 100 + level * 10; score += 100; YG.good(); }
      hud(); makeQ();
    } else {
      hero.hp = Math.max(0, hero.hp - 16); combo = 0; score = Math.max(0, score - 10);
      msg = '💥 答错了，受到 16 点伤害'; YG.bad(); hud();
      if (hero.hp <= 0) { end(false); return; }
      makeQ();
    }
    draw();
  }
  function loop(ts) {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    timeLeft -= dt;
    if (timeLeft <= 0) {
      hero.hp = Math.max(0, hero.hp - 12); combo = 0; msg = '⏰ 超时，受到 12 点伤害'; YG.bad(); hud();
      if (hero.hp <= 0) { end(false); return; }
      makeQ();
    }
    draw();
  }
  function bar(x, y, w, hp, color) {
    ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(x, y, w, 12);
    ctx.fillStyle = color; ctx.fillRect(x, y, w * Math.max(0, hp) / 100, 12);
    ctx.strokeStyle = 'rgba(74,222,128,.3)'; ctx.strokeRect(x + .5, y + .5, w - 1, 11);
  }
  function draw() {
    ctx.fillStyle = '#07120d'; ctx.fillRect(0, 0, W, H);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#f87171'; ctx.font = '15px sans-serif'; ctx.fillText('👹 对手', W / 2, 34);
    bar(60, 50, W - 120, foe.hp, '#f87171');
    ctx.fillStyle = '#22c55e'; ctx.font = '15px sans-serif'; ctx.fillText('🧑 你', W / 2, 92);
    bar(60, 108, W - 120, hero.hp, '#22c55e');
    ctx.fillStyle = '#eafff2'; ctx.font = 'bold 40px sans-serif'; ctx.fillText(question, W / 2, 182);
    ctx.fillStyle = 'rgba(163,230,53,.12)'; ctx.fillRect(0, 220, W * Math.max(0, timeLeft / 5), 6);
    ctx.fillStyle = '#fde047'; ctx.font = '14px sans-serif'; ctx.fillText(msg, W / 2, 252);
    var bw = 78, gap = 10, total = opts.length * bw + (opts.length - 1) * gap;
    var sx = (W - total) / 2, by = 300;
    opts.forEach(function (v, i) {
      var x = sx + i * (bw + gap);
      ctx.fillStyle = 'rgba(34,197,94,.14)'; ctx.fillRect(x, by, bw, 60);
      ctx.strokeStyle = 'rgba(163,230,53,.45)'; ctx.lineWidth = 1; ctx.strokeRect(x + .5, by + .5, bw - 1, 59);
      ctx.fillStyle = '#eafff2'; ctx.font = 'bold 24px sans-serif'; ctx.fillText(v, x + bw / 2, by + 30);
    });
    ctx.fillStyle = '#8fae9e'; ctx.font = '12px sans-serif'; ctx.fillText('第 ' + level + ' 关 · 连击 ' + combo, W / 2, 400);
  }
  function tap(e) {
    if (!running) return;
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
    var bw = 78, gap = 10, total = opts.length * bw + (opts.length - 1) * gap;
    var sx = (W - total) / 2, by = 300;
    if (y < by || y > by + 60) return;
    for (var i = 0; i < opts.length; i++) if (x >= sx + i * (bw + gap) && x <= sx + i * (bw + gap) + bw) { solve(i); return; }
  }
  document.addEventListener('keydown', function (e) { if (['1', '2', '3', '4', '5'].indexOf(e.key) >= 0) solve(Number(e.key) - 1); });
  cv.addEventListener('pointerdown', tap);
  $('newBtn').addEventListener('click', start); $('ovAgain').addEventListener('click', start);
  hud(); draw();
})();
