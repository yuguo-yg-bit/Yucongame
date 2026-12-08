(function () {
  'use strict';
  var ID = 'block-blast';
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

  var board,cur,next,scoreB,lines,combo;
  var COLS=8,ROWS=8,CELL=48;
  var SHAPES=[[[1]],[[1,1]],[[1],[1]],[[1,1,1]],[[1],[1],[1]],[[1,1],[1,1]],[[1,1,1,1]],[[1],[1],[1],[1]],[[1,1,1],[0,1,0]]];
  function genPiece(){var s=SHAPES[YG.randInt(SHAPES.length)];return s.map(function(row){return row.slice();});}
  function reset(){board=[];for(var r=0;r<ROWS;r++){board[r]=[];for(var c=0;c<COLS;c++)board[r][c]=0;}
    cur=genPiece();next=genPiece();scoreB=0;lines=0;combo=0;setExtra('消行 0');}
  function clearLines(){
    var full=[];
    for(var r=0;r<ROWS;r++){if(board[r].every(function(v){return v;}))full.push(r);}
    for(var c=0;c<COLS;c++){var all=true;for(var r=0;r<ROWS;r++)if(!board[r][c]){all=false;break;}if(all){for(var r=0;r<ROWS;r++)board[r][c]=0;full.push('c'+c);}}
    if(full.length){combo++;var gain=full.length*40*combo;addScore(gain);lines+=full.length;YG.good();
      setExtra('消行 '+lines);cur=next;next=genPiece();return true;}
    combo=0;return false;
  }
  function place(rowStart,colStart){
    var can=true;
    for(var r=0;r<cur.length;r++)for(var c=0;c<cur[r].length;c++)if(cur[r][c]){
      var rr=rowStart+r,cc=colStart+c;
      if(rr<0||rr>=ROWS||cc<0||cc>=COLS||board[rr][cc]){can=false;break;}}
    if(!can){YG.bad();return;}
    for(var r=0;r<cur.length;r++)for(var c=0;c<cur[r].length;c++)if(cur[r][c])board[rowStart+r][colStart+c]=1;
    addScore(cur.reduce(function(a,row){return a+row.reduce(function(x,v){return x+v;},0);},0)*4);
    YG.click();clearLines();cur=next;next=genPiece();
    var any=false;for(var r=0;r<ROWS;r++)for(var c=0;c<COLS;c++)if(board[r][c])any=true;
    if(!any)addScore(20);
  }
  function update(dt){}
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.fillStyle='#86efac';c.font='bold 14px sans-serif';c.textAlign='center';
    c.fillText('把方块放进 8×8 棋盘，填满整行/整列即可消除',W/2,30);
    var x0=(W-COLS*CELL)/2,y0=52;
    for(var r=0;r<ROWS;r++)for(var cc=0;cc<COLS;cc++){
      c.fillStyle=board[r][cc]?'#4ade80':'rgba(34,197,94,.12)';
      c.fillRect(x0+cc*CELL+2,y0+r*CELL+2,CELL-4,CELL-4);
      c.strokeStyle='rgba(74,222,128,.2)';c.lineWidth=1;c.strokeRect(x0+cc*CELL+2,y0+r*CELL+2,CELL-4,CELL-4);}
    c.fillStyle='#86efac';c.font='bold 13px sans-serif';c.fillText('下一个：',x0,y0+ROWS*CELL+30);
    next.forEach(function(row,r){row.forEach(function(v,cc){if(v){c.fillStyle='#a3e635';c.fillRect(x0+130+cc*22,y0+ROWS*CELL+14+r*22,20,20);}});});
    c.fillStyle='#f4c95d';c.fillText('点击格子放置 · 消行 '+lines,x0+270,y0+ROWS*CELL+30);
  }
  function bind(){
    cv.addEventListener('pointerdown',function(e){var p=pxy(e),x0=(W-COLS*CELL)/2,y0=52;
      var r=Math.floor((p.y-y0)/CELL),cc=Math.floor((p.x-x0)/CELL);
      if(r>=0&&r<ROWS&&cc>=0&&cc<COLS)place(r,cc);e.preventDefault();});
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
