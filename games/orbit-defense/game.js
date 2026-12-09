(function () {
  'use strict';
  var ID = 'orbit-defense';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 440;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0, T = 0;
  var keys = {};
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    if (typeof getExtra === 'function') $('extra').textContent = getExtra();
  }
  function addScore(n) { score = Math.max(0, score + n); hud(); }
  function setExtra(v) { $('extra').textContent = v; }
  function finish(title, text) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '游戏结束');
    $('ovText').textContent = (text || '') + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
    if (typeof onFinish === 'function') onFinish();
  }
  function pxy(e) { var r = cxvRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; }
  function cxvRect() { return cv.getBoundingClientRect(); }
  function frame(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now; T += dt;
    if (typeof update === 'function') update(dt);
    if (typeof draw === 'function') draw();
    raf = requestAnimationFrame(frame);
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; T = 0; keys = {};
    if (typeof reset === 'function') reset();
    hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
    if (typeof onStart === 'function') onStart();
  }
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  window.addEventListener('keydown', function (e) { if (typeof onKey === 'function') onKey(e); });
  window.addEventListener('keyup', function (e) { if (typeof onKeyUp === 'function') onKeyUp(e); });
  cv.addEventListener('pointerdown', function (e) { if (typeof onDown === 'function') onDown(pxy(e), e); e.preventDefault(); });
  cv.addEventListener('pointermove', function (e) { if (typeof onMove === 'function') onMove(pxy(e), e, e.buttons); });
  window.addEventListener('pointerup', function (e) { if (typeof onUp === 'function') onUp(e); });
  
  var R0 = 64, turretAng, bullets, rocks, life, spawnT, shootCd;
  function reset() { turretAng = -Math.PI/2; bullets = []; rocks = []; life = 5; spawnT = .4; shootCd = 0; }
  function getExtra() { return life; }
  function spawnRock() {
    var a = YG.randInt(360) * Math.PI/180, sp = 26 + Math.random() * 20;
    rocks.push({ x:280+Math.cos(a)*270, y:220+Math.sin(a)*240, a:a, sp:sp, r:8+YG.randInt(9), rx:0, rv:(Math.random()-.5)*4 });
  }
  function shoot() {
    if (shootCd > 0 || !running) return; shootCd = .17;
    bullets.push({ x:280+Math.cos(turretAng)*R0, y:220+Math.sin(turretAng)*R0, vx:Math.cos(turretAng)*330, vy:Math.sin(turretAng)*330, life:1.5 });
    YG.click();
  }
  function onKey(e) {
    var k = e.key.toLowerCase();
    if (k==='a'||k==='arrowleft') { turretAng-=.11; e.preventDefault(); }
    else if (k==='d'||k==='arrowright') { turretAng+=.11; e.preventDefault(); }
    else if (k===' '||k==='enter') { shoot(); e.preventDefault(); }
  }
  function onDown(p) { turretAng = Math.atan2(p.y-220, p.x-280); shoot(); }
  function update(dt) {
    spawnT -= dt; shootCd -= dt;
    if (spawnT <= 0) { spawnRock(); spawnT = Math.max(.34, 1.15 - T*.013); }
    bullets.forEach(function(b){ b.x+=b.vx*dt; b.y+=b.vy*dt; b.life-=dt; });
    bullets = bullets.filter(function(b){ return b.life>0; });
    rocks = rocks.filter(function(rk){
      rk.x -= Math.cos(rk.a)*rk.sp*dt; rk.y -= Math.sin(rk.a)*rk.sp*dt; rk.rx += rk.rv*dt;
      for (var i=0;i<bullets.length;i++) {
        var b = bullets[i];
        if (Math.hypot(b.x-rk.x,b.y-rk.y) < rk.r+6) { bullets.splice(i,1); addScore(rk.r*4); YG.good(); return false; }
      }
      if (Math.hypot(rk.x-280,rk.y-220) < 36) { life--; YG.bad(); if (life<=0) finish('核心失守','陨石击中了星球核心'); return false; }
      return Math.hypot(rk.x-280,rk.y-220) < 420;
    });
  }
  function draw() {
    c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
    c.fillStyle='rgba(134,239,172,.28)';
    for (var i=0;i<50;i++) c.fillRect((i*137)%W,(i*83)%H,1,1);
    var g=c.createRadialGradient(280,220,8,280,220,40);
    g.addColorStop(0,'#a3e635'); g.addColorStop(1,'#166534');
    c.fillStyle=g; c.beginPath(); c.arc(280,220,34,0,Math.PI*2); c.fill();
    c.strokeStyle='rgba(74,222,128,.25)'; c.lineWidth=2; c.beginPath(); c.arc(280,220,R0,0,Math.PI*2); c.stroke();
    var tx=280+Math.cos(turretAng)*R0, ty=220+Math.sin(turretAng)*R0;
    c.strokeStyle='#4ade80'; c.lineWidth=6; c.beginPath(); c.moveTo(280,220); c.lineTo(tx,ty); c.stroke();
    c.fillStyle='#a3e635'; c.beginPath(); c.arc(tx,ty,9,0,Math.PI*2); c.fill();
    c.fillStyle='#fef08a'; bullets.forEach(function(b){ c.beginPath(); c.arc(b.x,b.y,4,0,Math.PI*2); c.fill(); });
    rocks.forEach(function(rk){
      c.save(); c.translate(rk.x,rk.y); c.rotate(rk.rx); c.fillStyle='#94a3b8'; c.beginPath();
      for (var k=0;k<7;k++){ var a=k/7*Math.PI*2, rr=rk.r*(.78+((k*7)%3)*.11); c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); }
      c.closePath(); c.fill(); c.restore();
    });
    c.fillStyle='#86efac'; c.font='12px sans-serif'; c.textAlign='left';
    c.fillText('A/D 旋转 · 空格/点击发射 · 命中 +分',10,H-10);
  }

  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
