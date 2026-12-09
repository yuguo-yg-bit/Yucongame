(function () {
  'use strict';
  var ID = 'lava-jump';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 440, H = 540;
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
  
  var px0,py0,vx,vy,camY,plats,h,dir,lavaY;
  function reset(){
    px0=W/2-14;py0=H*.7;vx=0;vy=0;camY=0;h=0;dir=0;lavaY=H*.85;
    plats=[];plats.push({x:W/2-50,y:H*.8,w:100});
    for(var i=0;i<14;i++){var last=plats[plats.length-1],y=last.y-58-YG.randInt(18),w=52+YG.randInt(52),x=20+YG.randInt(W-40-w);plats.push({x:x,y:y,w:w});}
  }
  function getExtra(){return h+'m';}
  function jump(){if(vy>=0){vy=-9.6;YG.click();}}
  function onKey(e){
    var k=e.key.toLowerCase();
    if(k==='a'||k==='arrowleft')dir=-1;else if(k==='d'||k==='arrowright')dir=1;
    else if(k===' '||k==='arrowup'||k==='w')jump();
  }
  function onKeyUp(e){var k=e.key.toLowerCase();if((k==='a'||k==='arrowleft')&&dir<0)dir=0;if((k==='d'||k==='arrowright')&&dir>0)dir=0;}
  function onDown(p){if(p.y<H*.7)jump();else{dir=p.x<W/2?-1:1;setTimeout(function(){dir=0;},200);}}
  function update(dt){
    vx=dir*4.1;px0+=vx*60*dt;if(px0<0)px0=0;if(px0>W-28)px0=W-28;
    vy+=22*dt;py0+=vy*60*dt;
    if(vy>0)for(var i=0;i<plats.length;i++){var pl=plats[i];if(py0+28>=pl.y&&py0+28<=pl.y+12&&px0+28>pl.x&&px0<pl.x+pl.w){py0=pl.y-28;vy=0;break;}}
    var tc=py0-H*.6;if(tc<camY)camY+=(tc-camY)*Math.min(1,dt*8);
    h=Math.max(h,Math.floor(-camY/8));
    lavaY+=(16+T*.7)*dt;
    if(py0-camY>lavaY-camY||py0>lavaY+200)finish('被熔岩吞没','爬升 '+h+'m');
    while(plats[plats.length-1].y>camY+H+80){plats.shift();var last=plats[plats.length-1],y=last.y-58-YG.randInt(18),w=52+YG.randInt(52),x=20+YG.randInt(W-40-w);plats.push({x:x,y:y,w:w});}
  }
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    var ly=lavaY-camY;
    var g=c.createLinearGradient(0,ly,0,H);g.addColorStop(0,'#f97316');g.addColorStop(1,'#7f1d1d');
    c.fillStyle=g;c.fillRect(0,ly,W,H-ly);
    c.fillStyle='#fbbf24';c.fillRect(0,ly,W,4);
    plats.forEach(function(pl){var y=pl.y-camY;if(y<-20||y>H+20)return;c.fillStyle='#78716c';c.fillRect(pl.x,y,pl.w,12);c.fillStyle='#a8a29e';c.fillRect(pl.x,y,pl.w,3);});
    var py=py0-camY;c.fillStyle='#a3e635';c.fillRect(px0,py,28,28);
    c.fillStyle='#04150d';c.font='bold 14px sans-serif';c.textAlign='center';c.fillText('🧑',px0+14,py+19);
    c.fillStyle='#86efac';c.font='12px sans-serif';c.textAlign='left';c.fillText('A/D 移动 · 空格跳 · 别被熔岩追上',10,H-10);
  }

  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
