(function () {
  'use strict';
  var ID = 'tunnel-run';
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
  
  var sy, walls, speed, spawnT, dist;
  function reset(){sy=H/2;walls=[];speed=180;spawnT=.4;dist=0;}
  function getExtra(){return Math.floor(dist)+'m';}
  function onKey(e){
    var k=e.key.toLowerCase();
    if(k==='w'||k==='arrowup'){sy-=24;e.preventDefault();}
    else if(k==='s'||k==='arrowdown'){sy+=24;e.preventDefault();}
  }
  function onDown(p){sy=p.y;}
  function onMove(p,p2,btn){if(btn)sy=p.y;}
  function addWall(){var gap=120,gy=40+Math.random()*(H-80-gap);walls.push({x:W+10,gy:gy,gap:gap,hit:false});}
  function update(dt){
    speed+=dt*6;dist+=speed*dt/12;spawnT-=dt;
    if(spawnT<=0){spawnT=Math.max(.5,1.1-dist*.001);addWall();}
    sy=Math.max(16,Math.min(H-16,sy));
    walls.forEach(function(wl){
      wl.x-=speed*dt;
      if(!wl.hit && wl.x<108 && wl.x>60){
        if(sy<wl.gy||sy>wl.gy+wl.gap){wl.hit=true;YG.bad();finish('撞上隧道壁','飞行 '+Math.floor(dist)+'m');}
        else {wl.hit=true;addScore(12);YG.good();}
      }
    });
    walls=walls.filter(function(wl){return wl.x>-30;});
  }
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.fillStyle='rgba(74,222,128,.35)';
    for(var i=0;i<26;i++)c.fillRect(((i*131-dist*4)%W+W)%W,(i*79)%H,2,7);
    walls.forEach(function(wl){
      c.fillStyle='#1e3a2a';c.fillRect(wl.x,0,40,wl.gy);
      c.fillRect(wl.x,wl.gy+wl.gap,40,H-wl.gy-wl.gap);
      c.fillStyle='#4ade80';c.fillRect(wl.x,wl.gy-3,40,3);c.fillRect(wl.x,wl.gy+wl.gap,40,3);
    });
    c.fillStyle='#a3e635';c.beginPath();c.moveTo(78,sy);c.lineTo(56,sy-11);c.lineTo(56,sy+11);c.closePath();c.fill();
    c.fillStyle='#f97316';c.beginPath();c.moveTo(56,sy);c.lineTo(40,sy-6);c.lineTo(40,sy+6);c.closePath();c.fill();
    c.fillStyle='#86efac';c.font='12px sans-serif';c.textAlign='left';c.fillText('W/S 或拖动上下移动 · 穿过缝隙',10,H-10);
  }

  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
