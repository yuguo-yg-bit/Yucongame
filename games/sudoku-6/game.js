(function () {
  'use strict';
  var ID = 'sudoku-6';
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


  var g,sol,sel,level,mistakes;
  var BASE=[[1,2,3,4,5,6],[4,5,6,1,2,3],[2,3,4,5,6,1],[5,6,1,2,3,4],[3,4,5,6,1,2],[6,1,2,3,4,5]];
  function reset(){level=0;gen();setExtra('关卡 1');}
  function gen(){
    sol=BASE.map(function(row){return row.slice();});
    g=sol.map(function(row){return row.map(function(v){return {v:v,fixed:true};});});
    var holes=12+level*2,guard=0;
    while(holes>0&&guard<500){var r=YG.randInt(6),c=YG.randInt(6);
      if(g[r][c].fixed){g[r][c].fixed=false;g[r][c].v=0;holes--;}guard++;}
    sel=null;mistakes=0;}
  function check(){
    for(var r=0;r<6;r++)for(var c=0;c<6;c++)if(!g[r][c].v||g[r][c].v!==sol[r][c])return false;
    return true;}
  function update(dt){}
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.fillStyle='#86efac';c.font='bold 15px sans-serif';c.textAlign='center';c.fillText('六宫格数独：每行每列 1-6 不重复',W/2,30);
    c.fillStyle='#f4c95d';c.font='bold 13px sans-serif';c.fillText('关卡 '+(level+1)+' · 失误 '+mistakes+'/3',W/2,54);
    var cell=56,x0=(W-6*cell)/2,y0=78;
    for(var r=0;r<6;r++)for(var col=0;col<6;col++){
      var x=x0+col*cell,y=y0+r*cell,gr=g[r][col];
      c.fillStyle=sel&&sel.r===r&&sel.c===col?'rgba(163,230,53,.35)':(Math.floor(r/2)%2===Math.floor(col/3)%2?'rgba(34,197,94,.2)':'rgba(255,255,255,.04)');
      c.fillRect(x,y,cell,cell);
      c.strokeStyle=(r%2===0||col%3===0)?'rgba(163,230,53,.5)':'rgba(74,222,128,.28)';c.lineWidth=(r%2===0||col%3===0)?2:1;
      c.strokeRect(x,y,cell,cell);
      c.fillStyle=gr.fixed?'#86efac':'#eafff2';c.font='bold 26px sans-serif';
      c.fillText(gr.v||'',x+cell/2,y+cell/2+9);}
    c.fillStyle='#86efac';c.font='bold 13px sans-serif';c.fillText('点空格选中 → 按 1-6 填数',W/2,446);}
  function put(n){
    if(!sel)return;var g0=g[sel.r][sel.c];if(g0.fixed)return;
    if(n===sol[sel.r][sel.c]){g0.v=n;YG.click();
      if(check()){addScore(80+level*20);YG.good();level++;
        if(level>=4)finish('全部通关','4 关全部完成，得分 '+score);else gen();setExtra('关卡 '+(level+1));}}
    else{mistakes++;YG.bad();if(mistakes>=3)finish('失误过多','3 次失误，得分 '+score);}}
  function bind(){
    cv.addEventListener('pointerdown',function(e){var p=pxy(e),cell=56,x0=(W-6*cell)/2,y0=78;
      var r=Math.floor((p.y-y0)/cell),c=Math.floor((p.x-x0)/cell);
      if(r>=0&&r<6&&c>=0&&c<6){sel={r:r,c:c};YG.click();}e.preventDefault();});
    window.addEventListener('keydown',function(e){var n=parseInt(e.key,10);if(n>=1&&n<=6){put(n);e.preventDefault();}});}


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
