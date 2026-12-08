(function () {
  'use strict';
  var ID = 'plinko';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 680, H = 480;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0, T = 0;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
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
  function pxy(e) {
    var r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
  }
  // ===== 游戏逻辑 =====

  var pins=[],ball,slots,drops,aimX;
  function setup(){
    pins=[];
    for(var row=0;row<9;row++){var y=64+row*40,n=row+4,gap=W/(n+1);for(var i=1;i<=n;i++)pins.push({x:gap*i,y:y,r:5});}
    slots=[];var vals=[100,50,20,10,5,10,20,50,100],sw=W/vals.length;
    for(var j=0;j<vals.length;j++)slots.push({v:vals[j],x:j*sw,w:sw});
  }
  function reset(){setup();drops=0;aimX=W/2;ball=null;setExtra('剩余 10');}
  function drop(){if(!running||drops>=12||ball)return;ball={x:aimX,y:20,vx:0,vy:0};drops++;setExtra('剩余 '+Math.max(0,12-drops));YG.click();}
  function update(dt){
    if(!ball)return;
    ball.vy+=400*dt;ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
    for(var i=0;i<pins.length;i++){var p=pins[i],dx=ball.x-p.x,dy=ball.y-p.y,d=Math.hypot(dx,dy);
      if(d<p.r+7&&d>.01){var nx=dx/d,ny=dy/d,dot=ball.vx*nx+ball.vy*ny;
        ball.x=p.x+nx*(p.r+7);ball.y=p.y+ny*(p.r+7);
        ball.vx=(ball.vx-2*dot*nx)*.86+nx*34;ball.vy=(ball.vy-2*dot*ny)*.86;YG.click();}}
    if(ball.x<9){ball.x=9;ball.vx=Math.abs(ball.vx)*.7;}
    if(ball.x>W-9){ball.x=W-9;ball.vx=-Math.abs(ball.vx)*.7;}
    if(ball.y>H-38){var idx=Math.max(0,Math.min(slots.length-1,Math.floor(ball.x/(W/slots.length))));
      addScore(slots[idx].v);YG.good();ball=null;
      if(drops>=12)finish('弹珠结束','12 颗弹珠全部落袋，总分 '+score);}
  }
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.fillStyle='rgba(74,222,128,.07)';for(var g=0;g<W;g+=40)c.fillRect(g,0,1,H);
    slots.forEach(function(s,i){c.fillStyle=['#7f1d1d','#b45309','#166534','#1e3a5f','#3f3f46'][Math.min(4,Math.abs(2-i))];
      c.fillRect(s.x+2,H-38,s.w-4,36);
      c.fillStyle='#eafff2';c.font='bold 15px sans-serif';c.textAlign='center';c.fillText(s.v,s.x+s.w/2,H-15);});
    pins.forEach(function(p){c.fillStyle='#4ade80';c.beginPath();c.arc(p.x,p.y,p.r,0,Math.PI*2);c.fill();});
    if(!ball){c.fillStyle='#f4c95d';c.fillRect(aimX-2,0,4,16);
      c.beginPath();c.moveTo(aimX-8,10);c.lineTo(aimX+8,10);c.lineTo(aimX,20);c.fill();}
    else{c.fillStyle='#fff';c.beginPath();c.arc(ball.x,ball.y,8,0,Math.PI*2);c.fill();
      c.fillStyle='#a3e635';c.beginPath();c.arc(ball.x-2,ball.y-2,3,0,Math.PI*2);c.fill();}
  }
  function bind(){
    cv.addEventListener('pointerdown',function(e){var p=pxy(e);aimX=p.x;drop();e.preventDefault();});
    window.addEventListener('keydown',function(e){
      if(!running)return;
      if(e.key==='ArrowLeft'){aimX=Math.max(20,aimX-28);e.preventDefault();}
      else if(e.key==='ArrowRight'){aimX=Math.min(W-20,aimX+28);e.preventDefault();}
      else if(e.key===' '||e.key==='Enter'){drop();e.preventDefault();}
    });
  }

  // ===== /游戏逻辑 =====
  function frame(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now; T += dt;
    update(dt); draw();
    raf = requestAnimationFrame(frame);
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; T = 0;
    reset(); hud();
    last = performance.now(); cancelAnimationFrame(raf);
    raf = requestAnimationFrame(frame);
    if (typeof onStart === 'function') onStart();
  }
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  if (typeof bind === 'function') bind();
  reset(); hud(); draw();
})();
