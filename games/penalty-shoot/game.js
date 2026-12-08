(function () {
  'use strict';
  var ID = 'penalty-shoot';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
  var score, running, bestAtStart, round, phase, dir, ballT, ballDir, result, myGoals, aiGoals, saves;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = Math.min(5, round) + '/5';
  }
  function markSel() {
    ['mL', 'mC', 'mR'].forEach(function (id, i) { $(id).classList.toggle('sel', dir === i); });
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; round = 1;
    myGoals = 0; aiGoals = 0; saves = 0; phase = 'myChoose'; dir = 1; ballT = 0; result = '';
    markSel(); hud(); draw();
  }
  function finish(msg) {
    if (!running) return;
    running = false;
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : '比赛结束';
    $('ovText').textContent = msg + '　得分 ' + score + '　你 ' + myGoals + ':' + aiGoals + ' 对手' + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); YG.best(ID, score); hud();
  }
  function confirm() {
    if (!running) return;
    if (phase === 'myChoose') {
      phase = 'myShoot'; ballT = 0; ballDir = dir; result = ''; YG.click();
    } else if (phase === 'aiChoose') {
      phase = 'aiShoot'; ballT = 0; ballDir = YG.randInt(3); result = ''; YG.click();
    } else if (phase === 'result') { nextRound(); }
  }
  function resolveShoot(who) {
    if (who === 'me') {
      var gk = YG.randInt(3);
      if (gk === ballDir) { result = '被扑出！'; YG.bad(); }
      else { myGoals++; score += 15; result = '球进了！'; YG.good(); }
    } else {
      if (dir === ballDir) { saves++; score += 20; result = '扑出来了！'; YG.good(); }
      else { aiGoals++; result = '没扑到，对手进球'; YG.bad(); }
    }
    hud();
  }
  function nextRound() {
    if (round >= 5) {
      var msg = myGoals > aiGoals ? '你赢得了点球大战！' : myGoals === aiGoals ? '双方战平！' : '惜败，再来一局？';
      finish(msg); return;
    }
    round++; phase = 'myChoose'; dir = 1; result = ''; markSel(); hud(); draw();
  }
  function choose(d) { if (phase === 'myChoose' || phase === 'aiChoose') { dir = d; markSel(); draw(); } }
  function tick() {
    if (!running) return;
    if (phase === 'myShoot' || phase === 'aiShoot') {
      ballT += .022;
      if (ballT >= 1) {
        var who = phase === 'myShoot' ? 'me' : 'ai';
        resolveShoot(who);
        phase = 'result';
      }
    }
    draw(); requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#07150d'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#0e2b1a'; c.fillRect(0, 60, W, 300);
    c.strokeStyle = 'rgba(163,230,53,.15)'; c.lineWidth = 2; c.strokeRect(120, 90, 400, 240);
    c.beginPath(); c.moveTo(320, 90); c.lineTo(320, 330); c.stroke();
    c.beginPath(); c.arc(320, 210, 46, 0, Math.PI * 2); c.stroke();
    var gx = [190, 320, 450];
    if ((phase === 'aiShoot' || phase === 'result') && phase !== 'myShoot') {
      c.fillStyle = 'rgba(248,113,113,.5)'; c.fillRect(gx[ballDir] - 40, 110, 80, 200);
    }
    if (phase === 'myChoose') {
      c.fillStyle = 'rgba(163,230,53,' + (.25 + .2 * Math.sin(Date.now() / 250)) + ')';
      c.fillRect(gx[dir] - 40, 110, 80, 200);
    }
    if (phase === 'aiChoose') {
      c.fillStyle = 'rgba(248,113,113,.35)'; c.fillRect(gx[dir] - 40, 110, 80, 200);
    }
    var keeperX = 320;
    if (phase === 'aiShoot' && ballT > .8) keeperX = gx[dir];
    c.fillStyle = '#7dd3fc'; c.fillRect(keeperX - 18, 190, 36, 60);
    c.fillStyle = '#e9f7ef'; c.beginPath(); c.arc(keeperX, 182, 13, 0, Math.PI * 2); c.fill();
    if (phase === 'myShoot' || phase === 'aiShoot') {
      var t = Math.min(1, ballT), bx = 320 + (gx[ballDir] - 320) * t, by = 400 - 180 * t;
      c.fillStyle = '#fff'; c.beginPath(); c.arc(bx, by, 10, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#111'; c.lineWidth = 1; c.stroke();
    }
    c.fillStyle = '#a3e635'; c.font = 'bold 17px sans-serif'; c.textAlign = 'center';
    var phaseText = phase === 'myChoose' ? '你主罚：选方向后确认' : phase === 'myShoot' ? '射门！' :
      phase === 'aiChoose' ? '对手主罚：选方向扑救' : phase === 'aiShoot' ? '对手射门！' : result;
    c.fillText(phaseText, W / 2, 42);
    c.fillStyle = '#f4c95d'; c.font = '14px sans-serif';
    c.fillText('你 ' + myGoals + '  ·  对手 ' + aiGoals + '  ·  扑救 ' + saves, W / 2, 370);
  }
  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === '1') { choose(0); e.preventDefault(); }
    else if (k === 'arrowdown' || k === '2') { choose(1); e.preventDefault(); }
    else if (k === 'arrowright' || k === '3') { choose(2); e.preventDefault(); }
    else if (k === ' ') { confirm(); e.preventDefault(); }
  });
  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W;
    if (phase === 'result') { nextRound(); return; }
    if (x < 213) choose(0); else if (x > 427) choose(2); else choose(1);
    e.preventDefault();
  });
  $('mL').addEventListener('click', function () { choose(0); });
  $('mC').addEventListener('click', function () { choose(1); });
  $('mR').addEventListener('click', function () { choose(2); });
  $('mGo').addEventListener('click', function () { YG.click(); confirm(); });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  score = 0; round = 1; myGoals = 0; aiGoals = 0; saves = 0; phase = 'myChoose'; dir = 1; hud(); draw(); requestAnimationFrame(tick);
})();