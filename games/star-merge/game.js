(function () {
  'use strict';
  var ID = 'star-merge';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 480, H = 520;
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
  
  var N=6, cell=70, ox=30, oy=40, grid, level, sel;
  var STARC=['⚪','🔵','🟢','🟡','🟠','🔴','💠','🌟'];
  function reset(){ grid=[]; for(var r=0;r<N;r++){grid[r]=[];for(var q=0;q<N;q++)grid[r][q]=0;} sel=null; spawn(); spawn(); spawn(); }
  function getExtra(){ return level; }
  function spawn(){
    var empties=[]; for(var r=0;r<N;r++)for(var q=0;q<N;q++)if(!grid[r][q])empties.push([r,q]);
    if(!empties.length)return false;
    var p=empties[YG.randInt(empties.length)]; grid[p[0]][p[1]]=1; return true;
  }
  function tap(r,q){
    if(!running)return;
    if(!grid[r][q]){ grid[r][q]=1; YG.click(); }
    else if(!sel){ sel=[r,q]; }
    else {
      var a=sel, lv=grid[a[0]][a[1]];
      if(lv===grid[r][q] && !(a[0]===r&&a[1]===q)){
        grid[a[0]][a[1]]=lv+1; grid[r][q]=0; addScore(lv*lv*15); YG.good();
        level=Math.max(level,lv+1);
      } else YG.bad();
      sel=null;
    }
    if(!spawn()) finish('棋盘塞满','没有空位放新星星了');
    hud();
  }
  function onDown(p){
    var q=Math.floor((p.x-ox)/cell), r=Math.floor((p.y-oy)/cell);
    if(r>=0&&r<N&&q>=0&&q<N)tap(r,q);
  }
  function update(){}
  function draw(){
    c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
    for(var r=0;r<N;r++)for(var q=0;q<N;q++){
      var x=ox+q*cell,y=oy+r*cell;
      c.fillStyle='rgba(74,222,128,.08)'; c.fillRect(x+3,y+3,cell-6,cell-6);
      if(sel&&sel[0]===r&&sel[1]===q){c.strokeStyle='#a3e635';c.lineWidth=3;c.strokeRect(x+3,y+3,cell-6,cell-6);}
      var v=grid[r][q]; if(v>0){
        c.font='34px sans-serif'; c.textAlign='center'; c.textBaseline='middle';
        c.fillText(STARC[Math.min(v-1,STARC.length-1)],x+cell/2,y+cell/2);
      }
    }
    c.textBaseline='alphabetic';
    c.fillStyle='#86efac'; c.font='12px sans-serif'; c.textAlign='left';
    c.fillText('点空格放星 · 点两颗同级星合并 · 越合越大',10,H-12);
  }

  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
