(function () {
'use strict';
var ID='traffic-police';
var $=function(id){return document.getElementById(id);};
var cv=$('cv'), c=cv.getContext('2d'), W=800, H=480;
var score=0, combo=0, lives=3, running=false, raf, last=0, spawnT=1;
var signal='red'; // red/green 当前灯色
var cars=[], msg='', msgT=0;
function hud(){ $('score').textContent=score; $('extra').textContent=combo>0?('x'+combo):lives+'命'; $('best').textContent=YG.best(ID)||'--'; }
function setGreen(){ signal='green'; msg='绿灯 · 放行！'; msgT=1.2; YG.tone(700,.15,'sine',.06); hud(); }
function setRed(){ signal='red'; msg='红灯 · 停车！'; msgT=1.2; YG.tone(300,.15,'sine',.06); hud(); }
function spawn(){
  var fromLeft=Math.random()<.5;
  cars.push({x:fromLeft?-40:840, dir:fromLeft?1:-1, y:250+(fromLeft?0:70), speed:60+Math.random()*30, decided:false});
}
function start(){
  score=0; combo=0; lives=3; signal='red'; cars=[]; spawnT=1; msg=''; msgT=0;
  running=true; $('overlay').classList.add('hidden'); hud(); draw();
  last=performance.now(); cancelAnimationFrame(raf); raf=requestAnimationFrame(tick);
}
function end(){
  if(!running) return;
  running=false; cancelAnimationFrame(raf);
  var isNew=score>YG.best(ID); YG.best(ID,score);
  $('ovTitle').textContent=isNew?'🎉 新纪录！':'游戏结束';
  $('ovText').textContent='得分 '+score+'，正确放行与拦停都能得分。'+(isNew?' 恭喜刷新最佳！':'');
  $('ovAgain').textContent='再玩一次'; $('overlay').classList.remove('hidden'); hud();
}
function update(dt){
  if(msgT>0) msgT-=dt;
  spawnT-=dt; if(spawnT<=0){ spawnT=Math.max(.8,1.7-score/500); spawn(); }
  for(var i=cars.length-1;i>=0;i--){
    var car=cars[i];
    var atStop=Math.abs(car.x-400)<46;
    if(atStop && !car.decided){
      car.decided=true;
      if(car.dir>0 ? signal==='green' : signal==='green'){
        // 绿灯放行：直行通过得分
      }
    }
    // 到达停止线判断
    var cross=car.dir>0 ? (car.x>=400 && car.x<400+car.speed*dt+3) : (car.x<=400 && car.x>400-car.speed*dt-3);
    if(cross && !car.passed){
      car.passed=true;
      if(signal==='green'){ combo++; score+=12+combo*2; YG.good(); }
      else { lives--; combo=0; YG.bad(); if(lives<=0){ end(); return; } }
      hud();
    }
    car.x+=car.speed*car.dir*dt;
    if(car.x>880||car.x<-80) cars.splice(i,1);
  }
}
function draw(){
  c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
  // 马路
  c.fillStyle='#16241c'; c.fillRect(0,150,W,180);
  c.strokeStyle='rgba(200,220,200,.25)'; c.lineWidth=3; c.setLineDash([24,20]);
  c.beginPath(); c.moveTo(0,240); c.lineTo(W,240); c.stroke(); c.setLineDash([]);
  // 停止线
  c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4;
  c.beginPath(); c.moveTo(396,150); c.lineTo(396,330); c.stroke();
  c.beginPath(); c.moveTo(404,150); c.lineTo(404,330); c.stroke();
  // 红绿灯
  var lx=400, ly=70;
  c.fillStyle='#0c1c14'; c.fillRect(lx-22,ly-26,44,86);
  c.strokeStyle='rgba(74,222,128,.4)'; c.lineWidth=2; c.strokeRect(lx-22,ly-26,44,86);
  c.fillStyle=signal==='red'?'#ef4444':'#3a1414'; c.beginPath(); c.arc(lx,ly-6,13,0,Math.PI*2); c.fill();
  c.fillStyle=signal==='green'?'#22c55e':'#14301f'; c.beginPath(); c.arc(lx,ly+30,13,0,Math.PI*2); c.fill();
  // 车
  for(var i=0;i<cars.length;i++){
    var car=cars[i];
    c.fillStyle=car.dir>0?'#3b82f6':'#f59e0b';
    c.fillRect(car.x-26,car.y-11,52,22);
    c.fillStyle='#0a1710'; c.fillRect(car.x-14,car.y-8,12,6); c.fillRect(car.x+4,car.y-8,12,6);
  }
  // 交警
  c.fillStyle='#86efac'; c.beginPath(); c.arc(400,410,16,0,Math.PI*2); c.fill();
  c.fillStyle='#1e5f3c'; c.fillRect(384,428,32,40);
  c.fillStyle='#f4c95d'; c.fillRect(388,412,24,6);
  // HUD
  c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,0,W,38);
  c.fillStyle='#a3e635'; c.font='bold 14px sans-serif'; c.textAlign='left'; c.textBaseline='middle';
  c.fillText('得分 '+score+'　连击 '+(combo>0?combo:0),12,19);
  c.textAlign='right'; c.fillStyle='#fca5a5'; c.fillText('生命 '+'❤'.repeat(Math.max(0,lives)),W-12,19);
  if(msgT>0){ c.fillStyle=signal==='green'?'#a3e635':'#f87171'; c.font='bold 18px sans-serif'; c.textAlign='center'; c.fillText(msg,400,360); }
  c.fillStyle='#8fae9e'; c.font='12px sans-serif'; c.textAlign='center';
  c.fillText('空格 / ↑ 切换红绿灯 · 或点击下方按钮',400,470);
}
function toggle(){ if(!running)return; YG.click(); if(signal==='red')setGreen(); else setRed(); }
function tick(now){
  if(!running) return;
  var dt=Math.min(.05,(now-last)/1000); last=now;
  update(dt); draw(); raf=requestAnimationFrame(tick);
}
window.addEventListener('keydown',function(e){
  if(e.key===' '||e.key==='ArrowUp'||e.key.toLowerCase()==='g'){ toggle(); e.preventDefault(); }
});
cv.addEventListener('pointerdown',function(e){ if(running) toggle(); });
$('newBtn').addEventListener('click',function(){YG.click();start();});
$('ovAgain').addEventListener('click',function(){YG.click();start();});
hud(); draw();
})();
