(function () {
'use strict';
var ID='tents';
var $=function(id){return document.getElementById(id);};
var cv=$('cv'), c=cv.getContext('2d'), W=800, H=480;
var score=0, level=1, running=false, raf, last=0, timeLeft=0;
var N=5, CELL=62, OX=0, OY=0;
var trees=[], tents=[], rowT=[], colT=[], rowTr=[], colTr=[]; // 玩家放置的帐篷
var msg='', msgT=0, solved=false;
function hud(){ $('score').textContent=score; $('extra').textContent='第'+level+'关'; $('best').textContent=YG.best(ID)||'--'; }
function key(r,col){return r+','+col;}
function genLevel(n){
  N=n; CELL=Math.floor(Math.min(360/n,300/n)); OX=(W-n*CELL)/2; OY=(H-n*CELL)/2+12;
  // 用排列生成帐篷：每列一个帐篷，相邻行帐篷列不相邻
  var perm=[], used={};
  for(var r=0;r<n;r++){
    var opts=[];
    for(var col=0;col<n;col++){
      if(used[col])continue;
      if(r>0&&Math.abs(col-perm[r-1])<=1)continue;
      opts.push(col);
    }
    if(!opts.length){ // 退化：放宽
      for(var col=0;col<n;col++) if(!used[col]){opts.push(col);break;}
    }
    var pick=opts[Math.floor(Math.random()*opts.length)];
    perm[r]=pick; used[pick]=1;
  }
  tents=[]; trees=[]; var treeSet={};
  for(var r=0;r<n;r++){
    var col=perm[r];
    tents.push(key(r,col));
    // 树放在旁边（优先左右，其次上下），找一个空且非帐篷的位置
    var cands=[[r,col-1],[r,col+1],[r-1,col],[r+1,col]];
    for(var i=0;i<cands.length;i++){
      var rr=cands[i][0],cc=cands[i][1];
      if(rr<0||rr>=n||cc<0||cc>=n)continue;
      var k=key(rr,cc);
      if(treeSet[k]||tents.indexOf(k)>=0)continue;
      treeSet[k]=1; trees.push(k); break;
    }
  }
  rowT=new Array(n).fill(0); colT=new Array(n).fill(0);
  rowTr=new Array(n).fill(0); colTr=new Array(n).fill(0);
  tents.forEach(function(k){var p=k.split(',');rowT[+p[0]]++;colT[+p[1]]++;});
  trees.forEach(function(k){var p=k.split(',');rowTr[+p[0]]++;colTr[+p[1]]++;});
  player={}; solved=false; timeLeft=Math.max(50,95-n*7); msg=''; msgT=0;
}
var player={};
function start(){
  score=0; level=1; player={}; running=true;
  genLevel(N); $('overlay').classList.add('hidden'); hud(); draw();
  last=performance.now(); cancelAnimationFrame(raf); raf=requestAnimationFrame(tick);
}
function nextLevel(){
  score+=120*level+Math.max(0,Math.floor(timeLeft))*2; level++;
  var n=5+Math.floor((level-1)/3); if(n>7)n=7;
  genLevel(n); hud();
  $('ovTitle').textContent='过关！'; $('ovText').textContent='全部配对正确，得分 '+score+'，进入第 '+level+' 关。';
  $('ovAgain').textContent='继续'; $('overlay').classList.remove('hidden'); running=false; cancelAnimationFrame(raf);
}
function end(){
  if(!running)return;
  running=false; cancelAnimationFrame(raf);
  var isNew=score>YG.best(ID); YG.best(ID,score);
  $('ovTitle').textContent=isNew?'🎉 新纪录！':'时间到';
  $('ovText').textContent='得分 '+score+'，完成 '+level+' 关。'+(isNew?' 刷新最佳！':'');
  $('ovAgain').textContent='再玩一次'; $('overlay').classList.remove('hidden'); hud();
}
function checkWin(){
  // 收集玩家帐篷
  var ps=Object.keys(player);
  if(ps.length!==trees.length) return false;
  // 行列计数
  var pr=new Array(N).fill(0),pc=new Array(N).fill(0);
  ps.forEach(function(k){var p=k.split(',');pr[+p[0]]++;pc[+p[1]]++;});
  for(var i=0;i<N;i++){ if(pr[i]!==rowT[i]||pc[i]!==colT[i]) return false; }
  // 帐篷不相邻（含斜）
  var pset={}; ps.forEach(function(k){pset[k]=1;});
  for(var i=0;i<ps.length;i++){
    var p=ps[i].split(','),r=+p[0],col=+p[1];
    for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++){
      if(dr===0&&dc===0)continue;
      if(pset[key(r+dr,col+dc)]) return false;
    }
  }
  // 每个帐篷正交相邻恰好一棵未被占用的树（做二分匹配）
  var tset={}; trees.forEach(function(k){tset[k]=0;}); // 0 未占用
  function match(idx,seen){
    if(idx>=ps.length) return true;
    var p=ps[idx].split(','),r=+p[0],col=+p[1];
    var adj=[[r-1,col],[r+1,col],[r,col-1],[r,col+1]];
    for(var i=0;i<adj.length;i++){
      var k=key(adj[i][0],adj[i][1]);
      if(tset[k]===undefined||seen[k])continue;
      seen[k]=1;
      if(match(idx+1,seen)){ tset[k]=1; return true; }
    }
    return false;
  }
  return match(0,{});
}
function drawCell(r,col){
  var x=OX+col*CELL, y=OY+r*CELL, k=key(r,col);
  c.fillStyle='rgba(34,197,94,.06)'; c.fillRect(x,y,CELL,CELL);
  c.strokeStyle='rgba(74,222,128,.15)'; c.lineWidth=1; c.strokeRect(x,y,CELL,CELL);
  if(trees.indexOf(k)>=0){
    c.font=Math.floor(CELL*.5)+'px sans-serif'; c.textAlign='center'; c.textBaseline='middle';
    c.fillText('🌲',x+CELL/2,y+CELL/2);
  }
  if(player[k]){
    c.font=Math.floor(CELL*.5)+'px sans-serif'; c.textAlign='center'; c.textBaseline='middle';
    c.fillText('⛺',x+CELL/2,y+CELL/2);
  }
}
function draw(){
  c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
  for(var r=0;r<N;r++)for(var col=0;col<N;col++) drawCell(r,col);
  // 行列提示
  c.font='bold 12px sans-serif'; c.textAlign='center'; c.textBaseline='middle';
  for(var col=0;col<N;col++){
    c.fillStyle='#86efac'; c.fillText('🌲'+colTr[col], OX+col*CELL+CELL/2, OY-30);
    c.fillStyle='#f4c95d'; c.fillText('⛺'+colT[col], OX+col*CELL+CELL/2, OY-12);
  }
  for(var r=0;r<N;r++){
    c.fillStyle='#86efac'; c.textAlign='right'; c.fillText('🌲'+rowTr[r], OX-44, OY+r*CELL+CELL/2);
    c.fillStyle='#f4c95d'; c.fillText('⛺'+rowT[r], OX-8, OY+r*CELL+CELL/2);
  }
  c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,0,W,32);
  c.fillStyle='#a3e635'; c.font='bold 14px sans-serif'; c.textAlign='left'; c.textBaseline='middle';
  c.fillText('得分 '+score+'　第'+level+'关',12,16);
  c.textAlign='right'; c.fillText('剩余 '+Math.max(0,Math.ceil(timeLeft))+'s',W-12,16);
  if(msgT>0){ c.fillStyle='#f4c95d'; c.font='bold 14px sans-serif'; c.textAlign='center'; c.fillText(msg,W/2,460); }
  c.fillStyle='#8fae9e'; c.font='11px sans-serif'; c.textAlign='center'; c.fillText('点击空格放/收帐篷 · 每棵树配一顶帐篷，行列数量匹配，帐篷不相邻',W/2,475);
}
function tick(now){
  if(!running)return;
  var dt=Math.min(.05,(now-last)/1000); last=now;
  timeLeft-=dt; if(msgT>0)msgT-=dt;
  if(timeLeft<=0){ end(); return; }
  if(checkWin()){ YG.good(); nextLevel(); return; }
  draw(); raf=requestAnimationFrame(tick);
}
cv.addEventListener('pointerdown',function(e){
  if(!running)return;
  var r=cv.getBoundingClientRect();
  var px=(e.clientX-r.left)*(W/r.width)-OX, py=(e.clientY-r.top)*(H/r.height)-OY;
  var col=Math.floor(px/CELL), row=Math.floor(py/CELL);
  if(row<0||row>=N||col<0||col>=N)return;
  var k=key(row,col);
  if(trees.indexOf(k)>=0){ msg='这里已经有树了'; msgT=1; YG.bad(); return; }
  if(player[k]){ delete player[k]; YG.click(); }
  else { player[k]=1; YG.click(); }
  hud();
});
$('newBtn').addEventListener('click',function(){YG.click();start();});
$('ovAgain').addEventListener('click',function(){
  YG.click();
  if(running){ start(); return; }
  if($('ovTitle').textContent==='过关！'){ $('overlay').classList.add('hidden'); running=true; last=performance.now(); cancelAnimationFrame(raf); raf=requestAnimationFrame(tick); }
  else start();
});
hud(); genLevel(5); draw();
})();
