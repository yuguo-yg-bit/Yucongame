(function () {
'use strict';
var ID='conveyor-catch';
var $=function(id){return document.getElementById(id);};
var cv=$('cv'), c=cv.getContext('2d'), W=800, H=480;
var score=0, combo=0, lives=3, running=false, raf, last=0, spawnT=0;
var player={x:400}, items=[], speed=170;
var KEYS={};
function hud(){ $('score').textContent=score; $('extra').textContent=combo>0?('x'+combo):lives+'命'; $('best').textContent=YG.best(ID)||'--'; }
function spawn(){
  var isBomb=Math.random()<.24;
  items.push({x:40+Math.random()*720, y:-20, r:14+Math.random()*6,
    bomb:isBomb, emoji:isBomb?'💣':['🍎','🍊','🍇','🍉','🍓','⭐'][Math.floor(Math.random()*6)]});
}
function start(){
  score=0; combo=0; lives=3; speed=170; spawnT=.5; items=[]; player.x=400;
  running=true; $('overlay').classList.add('hidden'); hud(); draw();
  last=performance.now(); cancelAnimationFrame(raf); raf=requestAnimationFrame(tick);
}
function end(){
  if(!running) return;
  running=false; cancelAnimationFrame(raf);
  var isNew=score>YG.best(ID); YG.best(ID,score);
  $('ovTitle').textContent=isNew?'🎉 新纪录！':'游戏结束';
  $('ovText').textContent='得分 '+score+'，接住水果得分、避开炸弹。'+(isNew?' 恭喜刷新最佳！':'');
  $('ovAgain').textContent='再玩一次'; $('overlay').classList.remove('hidden'); hud();
}
function update(dt){
  var dir=0; if(KEYS.left)dir-=1; if(KEYS.right)dir+=1;
  player.x=Math.max(50,Math.min(750,player.x+dir*360*dt));
  spawnT-=dt; if(spawnT<=0){ spawnT=Math.max(.42, .95-score/900); spawn(); }
  speed=170+score*0.06;
  var basketTop=405;
  for(var i=items.length-1;i>=0;i--){
    var it=items[i]; it.y+=speed*dt;
    if(it.y>=basketTop-10 && it.y<=basketTop+26 && Math.abs(it.x-player.x)<44){
      if(it.bomb){ lives--; combo=0; YG.bad(); if(lives<=0){ items.splice(i,1); end(); return; } }
      else { combo++; score+=10+combo*2; YG.good(); }
      items.splice(i,1); hud(); continue;
    }
    if(it.y>H+30) items.splice(i,1);
  }
}
function draw(){
  c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
  // 传送带
  c.fillStyle='#12291c'; c.fillRect(0,0,W,H);
  c.strokeStyle='rgba(74,222,128,.12)'; c.lineWidth=1;
  var off=(performance.now()/30)%40;
  for(var x=-40+off;x<W;x+=40){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,H); c.stroke(); }
  c.fillStyle='rgba(4,20,12,.7)'; c.fillRect(0,0,W,38);
  c.fillStyle='#a3e635'; c.font='bold 14px sans-serif'; c.textAlign='left'; c.textBaseline='middle';
  c.fillText('得分 '+score+'　连击 '+(combo>0?combo:0),12,19);
  c.textAlign='right'; c.fillStyle=combo>4?'#f4c95d':'#86efac';
  c.fillText('剩余生命 '+'❤'.repeat(Math.max(0,lives)),W-12,19);
  // 物品
  for(var i=0;i<items.length;i++){
    var it=items[i];
    c.font='30px sans-serif'; c.textAlign='center'; c.textBaseline='middle';
    c.fillText(it.emoji,it.x,it.y);
  }
  // 篮子
  c.fillStyle='#1e5f3c'; c.beginPath();
  c.moveTo(player.x-48,405); c.lineTo(player.x+48,405); c.lineTo(player.x+36,452); c.lineTo(player.x-36,452); c.closePath(); c.fill();
  c.strokeStyle='#a3e635'; c.lineWidth=3; c.stroke();
  c.fillStyle='#86efac'; c.font='12px sans-serif'; c.textAlign='center'; c.fillText('← → / A D 移动',W/2,470);
}
function tick(now){
  if(!running) return;
  var dt=Math.min(.05,(now-last)/1000); last=now;
  update(dt); draw(); raf=requestAnimationFrame(tick);
}
window.addEventListener('keydown',function(e){
  var k=e.key.toLowerCase();
  if(k==='arrowleft'||k==='a'){KEYS.left=true;e.preventDefault();}
  else if(k==='arrowright'||k==='d'){KEYS.right=true;e.preventDefault();}
});
window.addEventListener('keyup',function(e){
  var k=e.key.toLowerCase();
  if(k==='arrowleft'||k==='a')KEYS.left=false;
  else if(k==='arrowright'||k==='d')KEYS.right=false;
});
cv.addEventListener('pointermove',function(e){
  if(!running)return;
  var r=cv.getBoundingClientRect();
  player.x=Math.max(50,Math.min(750,(e.clientX-r.left)*(W/r.width)));
});
cv.addEventListener('pointerdown',function(e){
  if(!running)return;
  var r=cv.getBoundingClientRect();
  player.x=Math.max(50,Math.min(750,(e.clientX-r.left)*(W/r.width)));
});
$('newBtn').addEventListener('click',function(){YG.click();start();});
$('ovAgain').addEventListener('click',function(){YG.click();start();});
hud(); draw();
})();
