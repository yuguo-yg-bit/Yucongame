(function () {
  'use strict';
  var ID = 'flood-fill';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 520, H = 520;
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

  var N = 12, PAD = 8, CS = (W - 2 * PAD) / N;
  var COLORS = ['#f87171','#60a5fa','#4ade80','#fbbf24','#c084fc','#22d3ee'];
  var grid = [], region = [], inReg = {}, steps = 24, cur = 0;
  function reset() {
    grid = [];
    for (var i=0;i<N;i++){ grid[i]=[]; for(var j=0;j<N;j++) grid[i][j]=YG.randInt(6); }
    cur = grid[0][0];
    region = [[0,0]]; inReg = {}; inReg['0,0']=1; steps = 24;
    var uniform = true;
    for (var i=0;i<N;i++) for (var j=0;j<N;j++) if (grid[i][j]!==grid[0][0]) uniform=false;
    if (uniform) grid[1][1]=(grid[0][0]+1)%6;
  }
  function pick(col) {
    if (!running || col===cur || steps<=0) return;
    steps--; cur = col;
    region.forEach(function(p){ grid[p[0]][p[1]]=col; });
    var changed = true;
    while (changed) { changed=false;
      for (var k=0;k<region.length;k++){
        var x=region[k][0], y=region[k][1], dirs=[[1,0],[-1,0],[0,1],[0,-1]];
        for (var d=0;d<4;d++){ var nx=x+dirs[d][0], ny=y+dirs[d][1];
          if (nx>=0&&ny>=0&&nx<N&&ny<N&&!inReg[nx+','+ny]&&grid[nx][ny]===col){ inReg[nx+','+ny]=1; region.push([nx,ny]); changed=true; }
        }
      }
    }
    addScore(region.length*2);
    if (region.length===N*N) { YG.good(); finish('完美通关','整盘统一！剩余 '+steps+' 步'); }
    else if (steps<=0) { YG.bad(); finish('步数用尽','领地 '+region.length+'/'+N*N+' 格'); }
    else YG.tone(500,.07,'sine',.05);
  }
  function getExtra(){ return steps; }
  function onDown(p){
    if (!running) return;
    var j=Math.floor((p.x-PAD)/CS), i=Math.floor((p.y-PAD)/CS);
    if (i>=0&&i<N&&j>=0&&j<N) pick(grid[i][j]);
  }
  function onKey(e){
    if (!running) return;
    var n=parseInt(e.key,10);
    if (n>=1&&n<=6){ pick(n-1); e.preventDefault(); }
  }
  function draw(){
    c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
    for (var i=0;i<N;i++) for (var j=0;j<N;j++){
      var x=PAD+j*CS, y=PAD+i*CS;
      c.fillStyle=COLORS[grid[i][j]]; c.fillRect(x+1,y+1,CS-2,CS-2);
      if (inReg[i+','+j]){ c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=2; c.strokeRect(x+2,y+2,CS-4,CS-4); }
    }
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,H-26,W,26);
    c.fillStyle='#a3e635'; c.font='bold 13px sans-serif'; c.textAlign='left';
    c.fillText('领地 '+region.length+'/'+N*N+' 格 · 剩余 '+steps+' 步 · 点棋盘选色或按 1-6',10,H-8);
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
