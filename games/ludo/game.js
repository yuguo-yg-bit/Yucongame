(function () {
  'use strict';
  var ID = 'ludo';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('ldCanvas'), ctx = cv.getContext('2d');
  var FACES = ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
  var ENTRY = { p: 0, a: 14 };
  var BASE = {
    p: [[150, 150], [188, 150], [150, 188], [188, 188]],
    a: [[212, 150], [250, 150], [212, 188], [250, 188]]
  };
  var pieces = { p: [], a: [] }, home = { p: 0, a: 0 };
  var turn = 'p', phase = 'roll', dice = 0, score = 0, running = false, busy = false;

  function ringPos(i) {
    var side = Math.floor(i / 8), j = i % 8, st = 310 / 8, x, y;
    if (side === 0) { x = 45 + j * st; y = 45; }
    else if (side === 1) { x = 45 + 7 * st; y = 45 + j * st; }
    else if (side === 2) { x = 45 + (7 - j) * st; y = 45 + 7 * st; }
    else { x = 45; y = 45 + (7 - j) * st; }
    return { x: x + 16, y: y + 16 };
  }

  function piecePos(who, idx) {
    var p = pieces[who][idx];
    if (p.step < 0) return { x: BASE[who][idx][0], y: BASE[who][idx][1] };
    if (p.step >= 28) return { x: who === 'p' ? 130 : 270, y: 260 };
    return ringPos((ENTRY[who] + p.step) % 28);
  }

  function hud() {
    $('score').textContent = score;
    $('extra').textContent = home.p;
    $('best').textContent = YG.best(ID) || '--';
  }

  function msg(t) { $('ldMsg').textContent = t; }

  function showOverlay(title, text, btn, cb) {
    $('ovTitle').textContent = title;
    $('ovText').textContent = text;
    $('ovAgain').textContent = btn;
    $('ovAgain').onclick = cb;
    $('overlay').classList.remove('hidden');
  }

  function draw() {
    ctx.fillStyle = '#0a1710'; ctx.fillRect(0, 0, 400, 400);
    for (var i = 0; i < 28; i++) {
      var pos = ringPos(i);
      ctx.fillStyle = i === ENTRY.p ? '#1f7a49' : i === ENTRY.a ? '#1e5f8a' : '#153a28';
      ctx.beginPath(); ctx.roundRect(pos.x - 16, pos.y - 16, 32, 32, 6); ctx.fill();
      ctx.strokeStyle = 'rgba(163,230,53,.18)'; ctx.lineWidth = 1; ctx.stroke();
    }
    ctx.fillStyle = '#0d271b';
    ctx.beginPath(); ctx.roundRect(122, 122, 156, 156, 18); ctx.fill();
    ctx.strokeStyle = 'rgba(74,222,128,.28)'; ctx.stroke();
    ctx.fillStyle = '#8fae9e'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('你', 169, 234);
    ctx.fillText('电脑', 231, 234);

    for (var who in pieces) {
      for (var idx = 0; idx < 4; idx++) {
        var pp = piecePos(who, idx);
        ctx.fillStyle = who === 'p' ? '#a3e635' : '#60a5fa';
        ctx.beginPath(); ctx.arc(pp.x, pp.y, 12, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,.4)'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#08210f'; ctx.font = 'bold 11px sans-serif';
        ctx.fillText(String(idx + 1), pp.x, pp.y + 4);
      }
    }
    ctx.fillStyle = turn === 'p' ? '#a3e635' : '#60a5fa';
    ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(turn === 'p' ? '● 你的回合' : '● 电脑回合', 12, 22);
  }

  function start() {
    pieces = { p: [], a: [] }; home = { p: 0, a: 0 };
    for (var w in pieces) for (var i = 0; i < 4; i++) pieces[w].push({ step: -1 });
    turn = 'p'; phase = 'roll'; dice = 0; score = 0; running = true; busy = false;
    $('ldDice').textContent = '⚄';
    hud(); msg('你的回合，掷骰子出发');
    draw();
    $('overlay').classList.add('hidden');
  }

  function end(win) {
    running = false;
    if (win) score += 200;
    var isNew = YG.best(ID, score);
    hud();
    if (win) YG.good(); else YG.bad();
    showOverlay(win ? '🎲 你赢了！' : '🎲 电脑获胜', '本次得分 ' + score + (isNew ? ' 🎉 新纪录！' : ''), '再来一局', start);
  }

  function movable(who, d) {
    var out = [];
    for (var i = 0; i < 4; i++) {
      var p = pieces[who][i];
      if (p.step < 0) { if (d === 6) out.push(i); }
      else if (p.step + d <= 28) out.push(i);
    }
    return out;
  }

  function roll() {
    if (!running || busy || phase !== 'roll') return;
    dice = 1 + YG.randInt(6);
    $('ldDice').textContent = FACES[dice];
    YG.click();
    var opts = movable(turn, dice);
    if (!opts.length) {
      msg((turn === 'p' ? '你' : '电脑') + '掷出 ' + dice + '，没有可走的飞机');
      next();
      return;
    }
    if (turn === 'p') {
      phase = 'move';
      msg('掷出 ' + dice + '，点击飞机或按 1~4 选择');
      draw();
    } else {
      phase = 'move'; busy = true;
      msg('电脑掷出 ' + dice);
      draw();
      setTimeout(function () { busy = false; aiPick(opts); }, 650);
    }
  }

  function aiPick(opts) {
    if (!running || phase !== 'move' || turn !== 'a') return;
    var best = opts[0];
    for (var i = 1; i < opts.length; i++) {
      var a = pieces.a[opts[i]], b = pieces.a[best];
      if (a.step > b.step) best = opts[i];
    }
    move('a', best);
  }

  function move(who, idx) {
    if (!running || phase !== 'move' || turn !== who) return;
    var p = pieces[who][idx];
    if (p.step < 0) {
      if (dice !== 6) return;
      p.step = 0;
      msg((who === 'p' ? '你的' : '电脑的') + '飞机起飞了！');
    } else {
      if (p.step + dice > 28) return;
      p.step += dice;
      if (p.step === 28) {
        home[who]++;
        if (who === 'p') score += 120;
        msg((who === 'p' ? '你的' : '电脑的') + '一架飞机回航！');
      } else {
        var at = (ENTRY[who] + p.step) % 28;
        var other = who === 'p' ? 'a' : 'p', caught = false;
        for (var i = 0; i < 4; i++) {
          var q = pieces[other][i];
          if (q.step >= 0 && q.step < 28 && (ENTRY[other] + q.step) % 28 === at) {
            q.step = -1; caught = true;
            if (who === 'p') score += 50;
          }
        }
        msg(caught ? '踩中对手！送它回机场 +50' : ((who === 'p' ? '你的' : '电脑的') + '飞机前进 ' + dice + ' 格'));
      }
    }
    hud(); draw();
    if (home.p >= 4) { end(true); return; }
    if (home.a >= 4) { end(false); return; }
    next();
  }

  function next() {
    turn = turn === 'p' ? 'a' : 'p';
    phase = 'roll';
    msg(turn === 'p' ? '你的回合，掷骰子' : '电脑回合');
    draw();
    if (turn === 'a' && running) {
      busy = true;
      setTimeout(function () { busy = false; roll(); }, 600);
    }
  }

  cv.addEventListener('click', function (e) {
    if (!running || phase !== 'move' || turn !== 'p') return;
    var rect = cv.getBoundingClientRect();
    var x = (e.clientX - rect.left) * (400 / rect.width);
    var y = (e.clientY - rect.top) * (400 / rect.height);
    var best = -1, bd = 1e9;
    for (var i = 0; i < 4; i++) {
      var pp = piecePos('p', i), d = Math.hypot(pp.x - x, pp.y - y);
      if (d < bd) { bd = d; best = i; }
    }
    if (best >= 0 && bd < 26) move('p', best);
  });
  $('rollBtn').addEventListener('click', roll);
  window.addEventListener('keydown', function (e) {
    if (!running) return;
    if (e.key === ' ' || e.key === 'Enter') { roll(); e.preventDefault(); }
    else if (phase === 'move' && turn === 'p' && e.key >= '1' && e.key <= '4') move('p', Number(e.key) - 1);
  });
  $('newBtn').addEventListener('click', start);

  pieces = { p: [], a: [] };
  for (var w in pieces) for (var i = 0; i < 4; i++) pieces[w].push({ step: -1 });
  hud(); draw();
  showOverlay('🎲 飞行棋', '掷骰子后点飞机移动。掷出 6 可起飞，踩中对手送它回机场，先把 4 架飞机送回终点者获胜。', '开始', start);
})();
