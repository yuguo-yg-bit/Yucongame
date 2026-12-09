(function () {
  'use strict';
  var ID = 'frost-jump';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 420, H = 540;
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
  
  var pw, ph, vx, vy, px0, py0, camY, plats, dir, level;
  function reset() {
    pw=26; ph=26; vx=0; vy=0; px0=W/2-pw/2; py0=H*0.66; camY=0; dir=0; level=0;
    plats=[]; plats.push({x:W/2-45,y:H*.78,w:90});
    for (var i=0;i<12;i++) addPlat();
  }
  function addPlat() {
    var last=plats[plats.length-1], y=last.y-64-YG.randInt(26);
    var w=54+YG.randInt(58), x=30+YG.randInt(W-60-w);
    plats.push({x:x,y:y,w:w});
  }
  function getExtra() { return level+'m'; }
  function jump() { if (vy>=0) { vy=-9.2; YG.click(); } }
  function onKey(e) {
    var k=e.key.toLowerCase();
    if (k==='a'||k==='arrowleft') { dir=-1; e.preventDefault(); }
    else if (k==='d'||k==='arrowright') { dir=1; e.preventDefault(); }
    else if (k===' '||k==='arrowup'||k==='w') { jump(); e.preventDefault(); }
  }
  function onKeyUp(e){ var k=e.key.toLowerCase(); if ((k==='a'||k==='arrowleft')&&dir<0)dir=0; if((k==='d'||k==='arrowright')&&dir>0)dir=0; }
  function onDown(p) { if (p.y < H*0.72) jump(); else { dir = p.x < W/2 ? -1 : 1; setTimeout(function(){dir=0;},220); } }
  function update(dt) {
    if (dir) vx += dir*34*dt; // slippery acceleration
    vx *= Math.pow(.35,dt); // low friction -> slides
    if (vx>3.6)vx=3.6; if(vx<-3.6)vx=-3.6;
    px0+=vx*60*dt;
    if (px0<0){px0=0;vx*=-.4;} if(px0>W-pw){px0=W-pw;vx*=-.4;}
    vy += 22*dt; py0 += vy*60*dt;
    if (vy>0) {
      for (var i=0;i<plats.length;i++) {
        var pl=plats[i];
        if (py0+ph>=pl.y && py0+ph<=pl.y+12 && px0+pw>pl.x && px0<pl.x+pl.w && vy>0) {
          py0=pl.y-ph; vy=0; break;
        }
      }
    }
    var targetCam = py0 - H*.62;
    if (targetCam < camY) camY += (targetCam-camY)*Math.min(1,dt*8);
    level = Math.max(level, Math.floor(-camY/8));
    if (py0-camY > H+40) finish('跌落冰窟','没能站稳在冰台上');
    while (plats[plats.length-1].y > camY+H+80) { plats.shift(); addPlat(); }
  }
  function draw() {
    c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
    c.fillStyle='rgba(125,211,252,.07)'; c.fillRect(0,0,W,H);
    c.strokeStyle='rgba(125,211,252,.15)'; c.lineWidth=1;
    for(var i=0;i<12;i++){c.beginPath();c.moveTo(0,i*48);c.lineTo(W,i*48);c.stroke();}
    plats.forEach(function(pl){
      var y=pl.y-camY; if(y<-20||y>H+20)return;
      c.fillStyle='#7dd3fc'; c.fillRect(pl.x,y,pl.w,12);
      c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(pl.x,y,pl.w,3);
    });
    var py=py0-camY;
    c.fillStyle='#a3e635'; c.fillRect(px0,py,pw,ph);
    c.fillStyle='#04150d'; c.font='bold 12px sans-serif'; c.textAlign='center'; c.fillText('☃',px0+pw/2,py+18);
    c.fillStyle='#86efac'; c.font='12px sans-serif'; c.textAlign='left'; c.fillText('A/D 移动（会打滑） · 空格跳',10,H-10);
  }

  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
