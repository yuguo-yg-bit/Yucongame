(function () {
  'use strict';
  var ID = 'hitori';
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

  var grid,level,mistakes,sel;
  function gen(){
    var n=6;grid=[];
    for(var r=0;r<n;r++){grid[r]=[];for(var c=0;c<n;c++)grid[r][c]={v:1+YG.randInt(5),out:false};}
    for(var i=0;i<level;i++){var r=YG.randInt(n),c=YG.randInt(n);grid[r][c].v=1+YG.randInt(5);}
    mistakes=0;sel=null;
  }
  function reset(){level=0;gen();setExtra('关卡 1');}
  function valid(){
    var n=grid.length,r,c,i,j;
    for(r=0;r<n;r++)for(i=0;i<n;i++)for(j=i+1;j<n;j++)
      if(!grid[r][i].out&&!grid[r][j].out&&grid[r][i].v===grid[r][j].v)return false;
    for(c=0;c<n;c++)for(i=0;i<n;i++)for(j=i+1;j<n;j++)
      if(!grid[i][c].out&&!grid[j][c].out&&grid[i][c].v===grid[j][c].v)return false;
    return true;
  }
  function update(dt){}
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.fillStyle='#86efac';c.font='bold 15px sans-serif';c.textAlign='center';c.fillText('涂黑重复数字，让每行每列不重复（点两个重复项）',W/2,30);
    c.fillStyle='#f4c95d';c.font='bold 13px sans-serif';c.fillText('关卡 '+(level+1)+' · 失误 '+mistakes+'/3',W/2,54);
    var n=grid.length,cell=58,x0=(W-n*cell)/2,y0=88;
    for(var r=0;r<n;r++)for(var cc=0;cc<n;cc++){
      var x=x0+cc*cell+4,y=y0+r*cell+4,g=grid[r][cc];
      c.fillStyle=g.out?'rgba(74,222,128,.1)':(sel&&sel.r===r&&sel.c===cc?'rgba(163,230,53,.35)':'rgba(34,197,94,.18)');
      c.fillRect(x,y,cell-8,cell-8);
      c.strokeStyle='rgba(74,222,128,.4)';c.lineWidth=1;c.strokeRect(x,y,cell-8,cell-8);
      c.fillStyle=g.out?'#3f6b52':'#eafff2';c.font='bold 26px sans-serif';
      c.fillText(g.out?'×':g.v,x+cell/2-4,y+cell/2+9);}
  }
  function tap(x,y){var n=grid.length,cell=58,x0=(W-n*cell)/2,y0=88;
    var r=Math.floor((y-y0)/cell),cc=Math.floor((x-x0)/cell);
    if(r<0||r>=n||cc<0||cc>=n)return;
    var g=grid[r][cc];g.out=!g.out;sel=null;YG.click();
    var blacks=0;for(var rr=0;rr<n;rr++)for(var c2=0;c2<n;c2++)if(grid[rr][c2].out)blacks++;
    if(blacks>0&&valid()){addScore(60+level*15);YG.good();level++;
      if(level>=5)finish('全部通关','5 关全部完成，得分 '+score);else gen();setExtra('关卡 '+(level+1));}
  }
  function bind(){cv.addEventListener('pointerdown',function(e){var p=pxy(e);tap(p.x,p.y);e.preventDefault();});
    window.addEventListener('keydown',function(e){var k=e.key.toLowerCase();if(k==='r'){reset();YG.click();}});}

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
