(function () {
  'use strict';
  var ID = 'grid-flip';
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
  
  var N,grid,level,moves;
  function reset(){level=1;N=4;build();}
  function build(){
    grid=[];for(var r=0;r<N;r++){grid[r]=[];for(var q=0;q<N;q++)grid[r][q]=0;}
    for(var k=0;k<level+4;k++){var r=YG.randInt(N),q=YG.randInt(N);flip(r,q,true);}
    moves=0;
    if(done()){grid[0][0]=1-grid[0][0];}
  }
  function flip(r,q,silent){
    [[0,0],[-1,0],[1,0],[0,-1],[0,1]].forEach(function(d){
      var rr=r+d[0],qq=q+d[1];if(rr>=0&&rr<N&&qq>=0&&qq<N)grid[rr][qq]=1-grid[rr][qq];
    });
  }
  function done(){return grid.every(function(row){return row.every(function(v){return v===grid[0][0];});});}
  function getExtra(){return level;}
  function onDown(p){
    var cell=Math.min(480/N,480/N),sz=440/N,ox=20,oy=30;
    var q=Math.floor((p.x-ox)/sz),r=Math.floor((p.y-oy)/sz);
    if(r>=0&&r<N&&q>=0&&q<N){flip(r,q);moves++;YG.click();
      if(done()){addScore(100+level*30);YG.good();level++;N=level>4?5:4;build();}
    }
  }
  function update(){}
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    var ox=20,oy=30,sz=440/N;
    for(var r=0;r<N;r++)for(var q=0;q<N;q++){
      var x=ox+q*sz,y=oy+r*sz;
      c.fillStyle=grid[r][q]?'#a3e635':'#143424';c.fillRect(x+2,y+2,sz-4,sz-4);
      c.strokeStyle='rgba(74,222,128,.25)';c.lineWidth=1;c.strokeRect(x+2,y+2,sz-4,sz-4);
    }
    c.fillStyle='#86efac';c.font='13px sans-serif';c.textAlign='center';
    c.fillText('第 '+level+' 关 · 步数 '+moves+' · 全部翻成同色过关',W/2,H-10);
  }

  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
