(function () {
'use strict';
var ID='slitherlink';
var $=function(id){return document.getElementById(id);};
var cv=$('cv'), c=cv.getContext('2d'), W=800, H=480;
var score=0, level=1, running=false, raf, last=0, timeLeft=0;
var N=4, OX=0, OY=0, CELL=60;
var nums=[], solH=[], solV=[], pH=[], pV=[]; // 提示数字 / 答案边 / 玩家边
var msg='', msgT=0, hintsUsed=0;
function hud(){ $('score').textContent=score; $('extra').textContent='第'+level+'关'; $('best').textContent=YG.best(ID)||'--'; }

function makeEmpty(n){ var a=[]; for(var i=0;i<=n;i++){ a.push(new Array(n+1).fill(0)); } return a; }
function genLevel(n){
  N=n;
  // 随机矩形回路
  var x1=1+Math.floor(Math.random()*(n-2)), x2=x1+1+Math.floor(Math.random()*(n-x1-1));
  var y1=1+Math.floor(Math.random()*(n-2)), y2=y1+1+Math.floor(Math.random()*(n-y1-1));
  solH=makeEmpty(n+1); solV=makeEmpty(n+1);
  for(var cc=x1;cc<x2;cc++){ solH[y1][cc]=1; solH[y2][cc]=1; }
  for(var rr=y1;rr<y2;rr++){ solV[rr][x1]=1; solV[rr][x2]=1; }
  nums=[];
  for(var r=0;r<n;r++){ nums.push([]); for(var col=0;col<n;col++){
    nums[r][col]=solH[r][col]+solH[r+1][col]+solV[r][col]+solV[r][col+1];
  }}
  pH=makeEmpty(n+1); pV=makeEmpty(n+1); hintsUsed=0;
  CELL=Math.floor(Math.min(380/n, 300/n));
  OX=(W-(n)*CELL)/2; OY=(H-n*CELL)/2+10;
  timeLeft=Math.max(45, 90-n*8); msg=''; msgT=0;
}
function start(){
  score=0; level=1; running=true; hintsUsed=0;
  genLevel(4);
  $('overlay').classList.add('hidden'); hud(); draw();
  last=performance.now(); cancelAnimationFrame(raf); raf=requestAnimationFrame(tick);
}
function nextLevel(){
  score+=100*level + Math.max(0,Math.floor(timeLeft))*2;
  level++;
  var n=4+Math.floor((level-1)/3); if(n>6)n=6;
  genLevel(n); hud();
  $('ovTitle').textContent='过关！'; $('ovText').textContent='正确还原回路，得分 '+score+'，进入第 '+level+' 关。';
  $('ovAgain').textContent='继续'; $('overlay').classList.remove('hidden');
  running=false; cancelAnimationFrame(raf);
}
function end(){
  if(!running)return;
  running=false; cancelAnimationFrame(raf);
  var isNew=score>YG.best(ID); YG.best(ID,score);
  $('ovTitle').textContent=isNew?'🎉 新纪录！':'时间到';
  $('ovText').textContent='得分 '+score+'，通过 '+level+' 关。'+(isNew?' 刷新最佳！':'');
  $('ovAgain').textContent='再玩一次'; $('overlay').classList.remove('hidden'); hud();
}
function pointDeg(r,col){
  var d=0;
  if(col>0&&pV[r][col])d++; if(col<N&&pV[r][col+1])d++;
  if(r>0&&pH[r][col])d++; if(r<N&&pH[r+1][col])d++;
  return d;
}
function checkWin(){
  // 数字约束
  for(var r=0;r<N;r++)for(var col=0;col<N;col++){
    var got=pH[r][col]+pH[r+1][col]+pV[r][col]+pV[r][col+1];
    if(got!==nums[r][col]) return false;
  }
  // 度数 & 连通
  var any=false, startPt=null, comp={};
  function key(r,c){return r+','+c;}
  var stack=[], visited={};
  for(var r=0;r<=N;r++)for(var col=0;col<=N;col++){
    var d=pointDeg(r,col);
    if(d!==0&&d!==2) return false;
    if(d===2 && !startPt) startPt=[r,col];
    if(d) any=true;
  }
  if(!any||!startPt) return false;
  stack=[startPt]; visited[key(startPt[0],startPt[1])]=1; var cnt=0;
  while(stack.length){
    var p=stack.pop(); cnt++;
    var r=p[0],col=p[1];
    var nb=[];
    if(col>0&&pV[r][col])nb.push([r,col-1]);
    if(col<N&&pV[r][col+1])nb.push([r,col+1]);
    if(r>0&&pH[r][col])nb.push([r-1,col]);
    if(r<N&&pH[r+1][col])nb.push([r+1,col]);
    nb.forEach(function(q){
      var k=key(q[0],q[1]);
      if(!visited[k]){ visited[k]=1; stack.push(q); }
    });
  }
  var total=0;
  for(var r=0;r<=N;r++)for(var col=0;col<=N;col++) if(pointDeg(r,col)) total++;
  return cnt===total;
}
function hint(){
  if(hintsUsed>=3||!running){ msg='提示次数已用完'; msgT=1.5; return; }
  // 揭示一条答案边
  for(var r=0;r<=N;r++)for(var col=0;col<=N;col++){
    if(solH[r][col]&&!pH[r][col]){ pH[r][col]=1; hintsUsed++; score=Math.max(0,score-15); hud(); msg='提示 −15'; msgT=1.5; return; }
    if(solV[r][col]&&!pV[r][col]){ pV[r][col]=1; hintsUsed++; score=Math.max(0,score-15); hud(); msg='提示 −15'; msgT=1.5; return; }
  }
}
function draw(){
  c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
  // 棋盘格
  for(var r=0;r<N;r++)for(var col=0;col<N;col++){
    c.fillStyle='rgba(34,197,94,.05)'; c.fillRect(OX+col*CELL,OY+r*CELL,CELL,CELL);
  }
  // 数字
  c.font='bold '+Math.floor(CELL*.42)+'px sans-serif'; c.textAlign='center'; c.textBaseline='middle';
  for(var r=0;r<N;r++)for(var col=0;col<N;col++){
    if(nums[r][col]>0){
      c.fillStyle=['','#7dd3fc','#86efac','#f4c95d','#f87171'][nums[r][col]];
      c.fillText(nums[r][col], OX+col*CELL+CELL/2, OY+r*CELL+CELL/2);
    }
  }
  // 玩家线
  c.strokeStyle='#a3e635'; c.lineWidth=4; c.lineCap='round';
  for(var r=0;r<=N;r++)for(var col=0;col<=N;col++){
    if(pH[r][col]){ c.beginPath(); c.moveTo(OX+col*CELL,OY+r*CELL); c.lineTo(OX+(col+1)*CELL,OY+r*CELL); c.stroke(); }
    if(pV[r][col]){ c.beginPath(); c.moveTo(OX+col*CELL,OY+r*CELL); c.lineTo(OX+col*CELL,OY+(r+1)*CELL); c.stroke(); }
  }
  // 点
  c.fillStyle='rgba(134,239,172,.5)';
  for(var r=0;r<=N;r++)for(var col=0;col<=N;col++){
    c.beginPath(); c.arc(OX+col*CELL,OY+r*CELL,3,0,Math.PI*2); c.fill();
  }
  c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,0,W,36);
  c.fillStyle='#a3e635'; c.font='bold 14px sans-serif'; c.textAlign='left'; c.textBaseline='middle';
  c.fillText('得分 '+score+'　关卡 '+level,12,18);
  c.textAlign='right'; c.fillText('剩余 '+Math.max(0,Math.ceil(timeLeft))+'s',W-12,18);
  if(msgT>0){ c.fillStyle='#f4c95d'; c.font='bold 15px sans-serif'; c.textAlign='center'; c.fillText(msg,W/2,450); }
  c.fillStyle='#8fae9e'; c.font='12px sans-serif'; c.textAlign='center'; c.fillText('点击格子边画线，围成闭合回路 · H 提示（−15分）',W/2,468);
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
  var col=Math.round(px/CELL), row=Math.round(py/CELL);
  var dCol=Math.abs(px-col*CELL), dRow=Math.abs(py-row*CELL);
  var TH=10;
  if(dRow<TH && col>=0 && col<N && row>=0 && row<=N){ pH[row][col]^=1; YG.click(); }
  else if(dCol<TH && row>=0 && row<N && col>=0 && col<=N){ pV[row][col]^=1; YG.click(); }
});
window.addEventListener('keydown',function(e){ if(e.key.toLowerCase()==='h') hint(); });
$('newBtn').addEventListener('click',function(){YG.click();start();});
$('ovAgain').addEventListener('click',function(){
  YG.click();
  if(running){ start(); return; }
  if($('ovTitle').textContent==='过关！'){ $('overlay').classList.add('hidden'); running=true; last=performance.now(); cancelAnimationFrame(raf); raf=requestAnimationFrame(tick); }
  else start();
});
hud(); genLevel(4); draw();
})();
