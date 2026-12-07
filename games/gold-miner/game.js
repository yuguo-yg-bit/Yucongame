
(function () {
  'use strict';
  var ID = 'gold-miner';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d');
  var score = 0, cash = 0, running = false, raf = 0, last = 0, bestAtStart = 0;
  var ang = Math.PI / 2, dir = 1, len = 20, state = 0, left = 60, target = null;
  var items = [];
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    $('extra').textContent = '¥' + cash + '/650';
  }
  function finish(win) {
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = win ? '🎉 达成目标！' : (isNew ? '🎉 新纪录！' : '时间到');
    $('ovText').textContent = '挖到 ¥' + cash + '，得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden'); hud();
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; cash = 0; running = true;
    ang = Math.PI / 2; dir = 1; len = 20; state = 0; left = 60;
    items = [
      { x: 110, y: 300, r: 20, v: 100, t: 'g' }, { x: 210, y: 380, r: 15, v: 60, t: 'g' },
      { x: 320, y: 280, r: 24, v: 150, t: 'g' }, { x: 430, y: 400, r: 18, v: 80, t: 'g' },
      { x: 540, y: 320, r: 22, v: 120, t: 'g' }, { x: 600, y: 410, r: 14, v: 50, t: 'g' },
      { x: 160, y: 210, r: 20, v: 10, t: 's' }, { x: 380, y: 190, r: 24, v: 15, t: 's' },
      { x: 500, y: 240, r: 18, v: 12, t: 's' }, { x: 270, y: 250, r: 16, v: 8, t: 's' }
    ];
    hud(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function shoot() {
    if (!running || state !== 0) return;
    state = 1; YG.click();
  }
  function tick(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    left -= dt;
    if (state === 0) {
      ang += dir * 1.15 * dt;
      if (ang > Math.PI * .88) { ang = Math.PI * .88; dir = -1; }
      if (ang < Math.PI * .12) { ang = Math.PI * .12; dir = 1; }
      len = 20;
    } else if (state === 1) {
      len += 350 * dt;
      var hx = 330 + Math.cos(ang) * len, hy = 26 + Math.sin(ang) * len;
      items.forEach(function (it) {
        if (target) return;
        if (Math.hypot(it.x - hx, it.y - hy) < it.r + 12) target = it;
      });
      if (len > 460 || hx < 0 || hx > 660 || hy > 460) state = 2;
    } else if (state === 2) {
      var speed = target ? (target.t === 's' ? 110 : 250) : 460;
      len -= speed * dt;
      if (len <= 20) {
        if (target) {
          cash += target.v; score += target.v;
          $('gmMsg') && ($('gmMsg').textContent = '抓到 ' + (target.t === 'g' ? '金块' : '石头') + ' +¥' + target.v);
          YG.good();
          items = items.filter(function (i) { return i !== target; });
        }
        target = null; state = 0; hud();
        if (cash >= 650) { finish(true); return; }
      }
    }
    if (left <= 0) { finish(false); return; }
    draw();
    raf = requestAnimationFrame(tick);
  }
  function draw() {
    c.fillStyle = '#0b1c13'; c.fillRect(0, 0, 660, 460);
    var g = c.createLinearGradient(0, 0, 0, 200);
    g.addColorStop(0, '#123a24'); g.addColorStop(1, '#06120c');
    c.fillStyle = g; c.fillRect(0, 0, 660, 200);
    c.fillStyle = '#1a3323'; c.fillRect(0, 200, 660, 260);
    c.strokeStyle = 'rgba(163,230,53,.1)';
    for (var i = 0; i < 660; i += 40) { c.beginPath(); c.moveTo(i, 200); c.lineTo(i, 460); c.stroke(); }
    items.forEach(function (it) {
      c.fillStyle = 'rgba(0,0,0,.3)';
      c.beginPath(); c.ellipse(it.x, it.y + it.r * .8, it.r, it.r * .3, 0, 0, Math.PI * 2); c.fill();
      if (it.t === 'g') {
        c.fillStyle = '#f4c95d'; c.beginPath(); c.arc(it.x, it.y, it.r, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#fff0a8'; c.font = 'bold 13px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('¥' + it.v, it.x, it.y);
      } else {
        c.fillStyle = '#64748b'; c.beginPath(); c.arc(it.x, it.y, it.r, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#94a3b8'; c.beginPath(); c.arc(it.x - it.r * .3, it.y - it.r * .3, it.r * .25, 0, Math.PI * 2); c.fill();
      }
    });
    var hx = 330 + Math.cos(ang) * len, hy = 26 + Math.sin(ang) * len;
    c.strokeStyle = '#a3e635'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(330, 26); c.lineTo(hx, hy); c.stroke();
    c.strokeStyle = '#e9f7ef'; c.lineWidth = 4;
    c.beginPath(); c.arc(hx, hy, 9, ang - .7, ang + .7); c.stroke();
    c.fillStyle = '#a3e635'; c.beginPath(); c.arc(330, 26, 9, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#e9f7ef'; c.font = 'bold 15px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'top';
    c.fillText('剩余 ' + Math.max(0, Math.ceil(left)) + 's', 12, 12);
    c.textAlign = 'right'; c.fillStyle = '#f4c95d'; c.fillText('目标 ¥650', 648, 12);
  }
  $('gmGo').addEventListener('click', function () { shoot(); });
  window.addEventListener('keydown', function (e) { if (e.key === ' ') { shoot(); e.preventDefault(); } });
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  cash = 0; hud(); draw();
})();
