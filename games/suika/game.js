(function () {
  'use strict';
  var ID = 'suika';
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

  var balls,nextR,dropX,dropLock,overT;
  var RAD=[16,21,27,34,42,52,64],COL=['#86efac','#4ade80','#22c55e','#a3e635','#facc15','#fb923c','#f87171'];
  function reset(){balls=[];nextR=YG.randInt(4);dropX=W/2;dropLock=false;overT=0;setExtra('下一个 '+(nextR+1)+'级');}
  function drop(){if(!running||dropLock)return;balls.push({x:dropX,y:34,r:RAD[nextR],lv:nextR,vx:0,vy:0});dropLock=true;
    nextR=YG.randInt(4);setExtra('下一个 '+(nextR+1)+'级');YG.click();}
  function update(dt){
    if(!running)return;
    for(var i=0;i<balls.length;i++){var b=balls[i];b.vy+=620*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
      if(b.x<b.r){b.x=b.r;b.vx*=-.4;}if(b.x>W-b.r){b.x=W-b.r;b.vx*=-.4;}
      if(b.y>H-b.r){b.y=H-b.r;b.vy*=-.28;b.vx*=.86;if(Math.abs(b.vy)<20)b.vy=0;}}
    for(var i=0;i<balls.length;i++)for(var j=i+1;j<balls.length;j++){
      var a=balls[i],b=balls[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),mind=a.r+b.r;
      if(d<mind&&d>.01){var nx=dx/d,ny=dy/d,over=(mind-d)/2;
        a.x-=nx*over;a.y-=ny*over;b.x+=nx*over;b.y+=ny*over;
        var rel=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;
        if(rel<0){a.vx+=rel*nx*.5;a.vy+=rel*ny*.5;b.vx-=rel*nx*.5;b.vy-=rel*ny*.5;}
        if(a.lv===b.lv&&a.lv<RAD.length-1&&!a.merged&&!b.merged){
          a.lv++;a.r=RAD[a.lv];a.x=(a.x+b.x)/2;a.y=(a.y+b.y)/2;a.vy=-90;
          balls.splice(j,1);a.merged=true;addScore(a.lv*12);YG.good();j=i;
        }
      }
    }
    balls.forEach(function(b){b.merged=false;});
    var top=balls.filter(function(b){return b.y<62&&Math.abs(b.vy)<30;});
    if(top.length>1){overT+=dt;if(overT>1.4)finish('堆到顶了','合成到 '+Math.max.apply(null,balls.map(function(b){return b.lv+1;}))+' 级，得分 '+score);}
    else overT=0;
    dropLock=balls.some(function(b){return b.y<52&&Math.abs(b.vy)<60;});
  }
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.fillStyle='rgba(74,222,128,.06)';for(var g=0;g<W;g+=40)c.fillRect(g,0,1,H);
    c.strokeStyle='#a3e635';c.lineWidth=2;c.beginPath();c.moveTo(0,62);c.lineTo(W,62);c.stroke();
    balls.forEach(function(b){c.fillStyle=COL[b.lv];c.beginPath();c.arc(b.x,b.y,b.r,0,Math.PI*2);c.fill();
      c.fillStyle='rgba(255,255,255,.3)';c.beginPath();c.arc(b.x-b.r*.3,b.y-b.r*.3,b.r*.22,0,Math.PI*2);c.fill();
      c.fillStyle='#0a1c13';c.font='bold '+Math.max(11,b.r*.7)+'px sans-serif';c.textAlign='center';c.fillText(b.lv+1,b.x,b.y+b.r*.25);});
    c.fillStyle='#f4c95d';c.beginPath();c.arc(dropX,28,RAD[nextR],0,Math.PI*2);c.fill();
    c.strokeStyle='#a3e635';c.lineWidth=2;c.setLineDash([5,5]);c.beginPath();c.moveTo(dropX,0);c.lineTo(dropX,H);c.stroke();c.setLineDash([]);
    c.fillStyle='#86efac';c.font='bold 13px sans-serif';c.fillText('移动瞄准，点击落下 · 同级合成升级',W/2,474);
  }
  function bind(){
    cv.addEventListener('pointermove',function(e){dropX=Math.max(40,Math.min(W-40,pxy(e).x));});
    cv.addEventListener('pointerdown',function(e){dropX=Math.max(40,Math.min(W-40,pxy(e).x));drop();e.preventDefault();});
    window.addEventListener('keydown',function(e){var k=e.key.toLowerCase();
      if(k==='arrowleft'){dropX=Math.max(40,dropX-24);e.preventDefault();}
      else if(k==='arrowright'){dropX=Math.min(W-40,dropX+24);e.preventDefault();}
      else if(k===' '||k==='enter'){drop();e.preventDefault();}});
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
