(function () {
  'use strict';
  var ID = 'doodle-jump';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('djCanvas'), ctx = cv.getContext('2d');
  var W = cv.width, H = cv.height;
  var player, platforms = [], cam = 0, topY = 0, dir = 0, height = 0, score = 0;
  var running = false, raf = 0, leftDown = false, rightDown = false;

  function reset() {
    player = { x: W / 2, y: 430, vx: 0, vy: -1.5 };
    platforms = []; cam = 0; topY = 470; dir = 0; height = 0; score = 0;
    platforms.push({ x: 135, y: 470, w: 90, gold: true });
    while (topY > cam - 120) {
      topY -= 52 + YG.randInt(28);
      platforms.push({ x: YG.randInt(W - 80), y: topY, w: 52 + YG.randInt(38), gold: false });
    }
    hud();
  }

  function hud() {
    $('score').textContent = score;
    $('extra').textContent = height + 'm';
    $('best').textContent = YG.best(ID) || '--';
  }

  function showOverlay(title, text, btn, cb) {
    $('ovTitle').textContent = title;
    $('ovText').textContent = text;
    $('ovAgain').textContent = btn;
    $('ovAgain').onclick = cb;
    $('overlay').classList.remove('hidden');
  }

  function start() {
    reset();
    running = true;
    $('overlay').classList.add('hidden');
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }

  function gameOver() {
    if (!running) return;
    running = false;
    cancelAnimationFrame(raf);
    var isNew = YG.best(ID, score);
    YG.bad();
    showOverlay('🦘 掉落了！', '本次得分 ' + score + '（高度 ' + height + 'm）' + (isNew ? ' 🎉 新纪录！' : ''), '再跳一次', start);
  }

  function update() {
    dir = (rightDown ? 1 : 0) - (leftDown ? 1 : 0);
    player.vy += 0.38;
    var prevBottom = player.y + 13;
    player.y += player.vy;
    player.vx += (dir * 4.4 - player.vx) * 0.22;
    player.x += player.vx;
    if (player.x < 0) player.x += W;
    if (player.x > W) player.x -= W;

    if (player.vy > 0) {
      for (var i = 0; i < platforms.length; i++) {
        var p = platforms[i];
        if (prevBottom <= p.y + 3 && player.y + 13 >= p.y && player.y + 13 <= p.y + 17 &&
            player.x + 11 > p.x && player.x - 11 < p.x + p.w) {
          player.vy = -9.2;
          player.y = p.y - 13;
          YG.tone(p.gold ? 880 : 620, .07, 'sine', .035);
          break;
        }
      }
    }

    if (player.y - cam < 190) cam = player.y - 190;
    var h = Math.max(0, Math.floor((430 - player.y) / 8));
    if (h > height) { height = h; score = h * 10; hud(); }

    while (topY > cam - 120) {
      topY -= 52 + YG.randInt(28);
      platforms.push({ x: YG.randInt(W - 80), y: topY, w: 52 + YG.randInt(38), gold: YG.randInt(9) === 0 });
    }
    platforms = platforms.filter(function (p) { return p.y < cam + H + 80; });
    if (player.y > cam + H + 40) gameOver();
  }

  function draw() {
    ctx.fillStyle = '#0a1710';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(120,220,160,.07)';
    ctx.lineWidth = 1;
    for (var gx = 0; gx < W; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
    for (var gy = 0; gy < H; gy += 40) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }

    for (var i = 0; i < platforms.length; i++) {
      var p = platforms[i], py = p.y - cam;
      if (py < -20 || py > H + 20) continue;
      ctx.fillStyle = p.gold ? '#f4c95d' : '#3fbf6b';
      ctx.beginPath();
      ctx.roundRect(p.x, py, p.w, 12, 6);
      ctx.fill();
      ctx.fillStyle = p.gold ? 'rgba(255,240,170,.8)' : 'rgba(163,230,53,.75)';
      ctx.fillRect(p.x + 5, py + 2, p.w - 10, 3);
    }

    var py2 = player.y - cam;
    ctx.fillStyle = '#a3e635';
    ctx.beginPath(); ctx.roundRect(player.x - 12, py2 - 13, 24, 26, 8); ctx.fill();
    ctx.fillStyle = '#0b2a1b';
    ctx.fillRect(player.x - 6, py2 - 5, 4, 5);
    ctx.fillRect(player.x + 3, py2 - 5, 4, 5);
    ctx.fillRect(player.x - 4, py2 + 4, 8, 2);
  }

  function loop() {
    if (!running) return;
    update();
    if (running) draw();
    if (running) raf = requestAnimationFrame(loop);
  }

  window.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { leftDown = true; e.preventDefault(); }
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { rightDown = true; e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') leftDown = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') rightDown = false;
  });
  cv.addEventListener('pointerdown', function (e) {
    if (!running) return;
    e.preventDefault();
    var rect = cv.getBoundingClientRect();
    if (e.clientX - rect.left < rect.width / 2) leftDown = true; else rightDown = true;
    try { cv.setPointerCapture(e.pointerId); } catch (err) {}
  });
  function release() { leftDown = false; rightDown = false; }
  cv.addEventListener('pointerup', release);
  cv.addEventListener('pointercancel', release);
  $('newBtn').addEventListener('click', start);

  reset(); draw();
  showOverlay('🦘 弹跳大师', '角色自动弹跳，左右键或按住屏幕左/右半边控制移动。踩上平台继续向上，掉出屏幕就结束。', '开始', start);
})();
