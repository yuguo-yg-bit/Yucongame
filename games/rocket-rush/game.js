(function () {
  'use strict';
  var ID = 'rocket-rush';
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
  
  var rx, walls, speed, spawnT, dist;
  function reset(){ rx=W/2; walls=[]; speed=170; spawnT=.5; dist=0; }
  function getExtra(){ return Math.floor(dist)+'m'; }
  function onKey(e){
    var k=e.key.toLowerCase();
    if(k==='a'||k==='arrowleft'){rx-=26;e.preventDefault();}
    else if(k==='d'||k==='arrowright'){rx+=26;e.preventDefault();}
  }
  function onDown(p){ rx=p.x; }
  function onMove(p,p2,buttons){ if(buttons)rx=p.x; }
  function update(dt){
    speed+=dt*7; dist+=speed*dt/10; spawnT-=dt;
    if(spawnT<=0){ spawnT=Math.max(.42,.95-dist*.0009); addWall(); }
    rx=Math.max(16,Math.min(W-16,rx));
    for(var i=0;i<walls.length;i++){
      var wl=walls[i]; wl.y+=speed*dt;
      if(!wl.hit && wl.y>44 && wl.y<44+18){
        if(rx<wl.gx || rx>wl.gx+wl.gw){ wl.hit=true; YG.bad(); finish('撞上岩壁','飞行距离 '+Math.floor(dist)+'m'); }
        else { wl.hit=true; addScore(12); YG.good(); }
      }
    }
    walls=walls.filter(function(wl){return wl.y<H+40;});
  }
  function addWall(){
    var gw=110, gx=20+YG.randInt(W-gw-40);
    walls.push({y:-30,gx:gx,gw:gw,hit:false});
  }
  function draw(){
    c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
    c.fillStyle='rgba(74,222,128,.3)';
    for(var i=0;i<30;i++){var sy=((i*91+dist*3)%H);c.fillRect((i*137)%W,sy,2,8);}
    walls.forEach(function(wl){
      c.fillStyle='#3f3f46';
      c.fillRect(0,wl.y,wl.gx,18);
      c.fillRect(wl.gx+wl.gw,wl.y,W-wl.gx-wl.gw,18);
      c.fillStyle='#52525b'; c.fillRect(0,wl.y,wl.gx,4); c.fillRect(wl.gx+wl.gw,wl.y,W-wl.gx-wl.gw,4);
    });
    c.fillStyle='#a3e635'; c.beginPath(); c.moveTo(rx,80); c.lineTo(rx-10,104); c.lineTo(rx+10,104); c.closePath(); c.fill();
    c.fillStyle='#f97316'; c.beginPath(); c.moveTo(rx,104); c.lineTo(rx-6,104+10+Math.random()*8); c.lineTo(rx+6,104); c.closePath(); c.fill();
    c.fillStyle='#86efac'; c.font='12px sans-serif'; c.textAlign='left'; c.fillText('A/D 或拖动左右微调 · 穿过窄缝',10,H-10);
  }

  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
