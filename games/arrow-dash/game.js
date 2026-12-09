(function () {
  'use strict';
  var ID = 'arrow-dash';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 480, H = 480;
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
  
  var N,gx,gy,grid,stars,level,steps;
  function reset(){level=1;build();}
  function build(){
    N=4;gx=0;gy=N-1;steps=0;stars=0;
    grid=[];for(var r=0;r<N;r++){grid[r]=[];for(var q=0;q<N;q++)grid[r][q]=YG.randInt(4);}
    grid[N-1][0]=1;
    for(var k=0;k<3;k++){var r=YG.randInt(N),q=YG.randInt(N);if(!(r===N-1&&q===0))grid[r][q]=(grid[r][q]||0)*10+1;}
  }
  function getExtra(){return level;}
  function move(nx,ny){
    if(nx<0||nx>=N||ny<0||ny>=N)return;
    if(Math.abs(nx-gx)+Math.abs(ny-gy)!==1)return;
    grid[gy][gx]=0;gx=nx;gy=ny;steps++;
    if(grid[gy][gx]>=10){stars++;grid[gy][gx]=0;addScore(40);YG.good();}
    else addScore(6);
    if(gx===N-1&&gy===0){addScore(100+level*20);YG.good();level++;build();}
  }
  function onKey(e){
    var k=e.key.toLowerCase();
    if(k==='a'||k==='arrowleft'){grid[gy][gx]=3;move(gx-1,gy);e.preventDefault();}
    else if(k==='d'||k==='arrowright'){grid[gy][gx]=1;move(gx+1,gy);e.preventDefault();}
    else if(k==='w'||k==='arrowup'){grid[gy][gx]=0;move(gx,gy-1);e.preventDefault();}
    else if(k==='s'||k==='arrowdown'){grid[gy][gx]=2;move(gx,gy+1);e.preventDefault();}
  }
  function onDown(p){
    var ox=40,oy=40,sz=400/N;
    var q=Math.floor((p.x-ox)/sz),r=Math.floor((p.y-oy)/sz);
    if(r>=0&&r<N&&q>=0&&q<N){var dir=0;if(q>gx)dir=1;else if(q<gx)dir=3;else if(r>gy)dir=2;else if(r<gy)dir=0;grid[gy][gx]=dir;move(q,r);}
  }
  function update(){}
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    var ox=40,oy=40,sz=400/N,AR=['↑','→','↓','←'];
    for(var r=0;r<N;r++)for(var q=0;q<N;q++){
      var x=ox+q*sz,y=oy+r*sz;
      c.fillStyle='rgba(74,222,128,.08)';c.fillRect(x+2,y+2,sz-4,sz-4);
      var v=grid[r][q];
      if(v>=10){c.font='18px sans-serif';c.textAlign='center';c.fillText('⭐',x+sz/2,y+sz/2+6);}
      else if(v>0){c.fillStyle='#86efac';c.font='bold 22px sans-serif';c.textAlign='center';c.fillText(AR[v],x+sz/2,y+sz/2+8);}
    }
    c.fillStyle='#a3e635';c.font='24px sans-serif';c.textAlign='center';c.fillText('🧑',ox+gx*sz+sz/2,oy+gy*sz+sz/2+8);
    c.fillStyle='#f4c95d';c.font='22px sans-serif';c.fillText('🏁',ox+(N-1)*sz+sz/2,oy+sz/2+8);
    c.fillStyle='#86efac';c.font='12px sans-serif';c.fillText('第 '+level+' 关 · 收集星星抵达旗帜 · 方向键/点击',W/2,H-10);
  }

  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
