(function () {
  'use strict';
  var ID = 'wave-surfer';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 460;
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
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
    if (typeof onFinish === 'function') onFinish();
  }
  function pxy(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; }

  var sx=110, yBase=H-90, vy=0, obstacles=[], dist=0, speed=280, lives=3;
  function reset(){ sx=110; yBase=H-90; vy=0; obstacles=[]; dist=0; speed=280; lives=3; }
  function getExtra(){ return lives; }
  function jump(){ if(!running||yBase<H-92)return; vy=-420; YG.click(); }
  function onDown(p){ jump(); }
  function onKey(e){ if(e.key===' '){jump();e.preventDefault();} }
  function update(dt){
    vy+=1200*dt; yBase+=vy*dt;
    if(yBase>H-90){yBase=H-90;vy=0;}
    speed=280+dist*0.6; dist+=speed*dt*0.05;
    if(Math.floor(dist)>score){addScore(Math.floor(dist)-score);}
    if(Math.random()<dt*(1.2+dist*0.004)){ obstacles.push({x:W+30,w:40+Math.random()*50,h:40+Math.random()*40,type:Math.random()<0.3?1:0}); }
    for(var i=obstacles.length-1;i>=0;i--){var o=obstacles[i];o.x-=speed*dt;
      if(o.x<sx+34&&o.x+o.w>sx-20){
        var boardTop=yBase-24;
        if(boardTop<H-90-o.h){ /* jumped over */ }
        else{ lives--;YG.bad();obstacles.splice(i,1); if(lives<=0){finish('被海浪打翻','冲浪距离 '+Math.floor(dist)+' 米');return;} continue; }
      }
      if(o.x<-80)obstacles.splice(i,1);
    }
  }
  function draw(){
    c.fillStyle='#0a1a26'; c.fillRect(0,0,W,H);
    c.fillStyle='#0e7490'; c.fillRect(0,H-90,W,90);
    c.strokeStyle='rgba(165,243,252,.4)'; c.lineWidth=2;
    for(var w=0;w<W;w+=46){c.beginPath();c.moveTo(w,H-74);c.quadraticCurveTo(w+23,H-86,w+46,H-74);c.stroke();}
    obstacles.forEach(function(o){ c.fillStyle=o.type===1?'#64748b':'#22d3ee'; c.fillRect(o.x,H-90-o.h,o.w,o.h);
      c.fillStyle='#e0f2fe'; c.beginPath(); c.moveTo(o.x,H-90-o.h);c.lineTo(o.x+o.w/2,H-90-o.h-14);c.lineTo(o.x+o.w,H-90-o.h);c.fill(); });
    c.fillStyle='#f4c95d'; c.beginPath(); c.arc(sx,yBase-30,12,0,Math.PI*2); c.fill();
    c.fillStyle='#fbbf24'; c.fillRect(sx-26,yBase-16,52,10);
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,0,W,28);
    c.fillStyle='#a3e635'; c.font='bold 14px sans-serif'; c.textAlign='left'; c.fillText('距离 '+Math.floor(dist)+' 米 · 生命 '+lives+' · 点击/空格跳跃',10,19);
  }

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
  cv.addEventListener('pointerdown', function (e) { if (typeof onDown === 'function') onDown(pxy(e), e); });
  cv.addEventListener('pointermove', function (e) { if (typeof onMove === 'function') onMove(pxy(e), e); });
  window.addEventListener('pointerup', function (e) { if (typeof onUp === 'function') onUp(null, e); e && e.preventDefault && 0; });
  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
