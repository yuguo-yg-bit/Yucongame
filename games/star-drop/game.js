(function(){
'use strict';
var ID='star-drop';

var $=function(id){return document.getElementById(id);};
var cv=$('cv'),c=cv.getContext('2d'),W=800,H=480;
var score=0,running=false,last=0,raf,left=false,right=false;
function hud(){ $('score').textContent=score; $('best').textContent=YG.best(ID)||'--'; }
function end(title,text){
  if(!running)return;running=false;cancelAnimationFrame(raf);
  var isNew=score>YG.best(ID);YG.best(ID,score);
  $('ovTitle').textContent=isNew?'🎉 新纪录！':title;
  $('ovText').textContent=text+'　得分 '+score+(isNew?'　刷新最佳！':'');
  $('ovAgain').textContent='再玩一次';$('overlay').classList.remove('hidden');hud();
}
function bindMove(){
  window.addEventListener('keydown',function(e){var k=e.key.toLowerCase();
    if(k==='arrowleft'||k==='a'){left=true;e.preventDefault();}
    else if(k==='arrowright'||k==='d'){right=true;e.preventDefault();}});
  window.addEventListener('keyup',function(e){var k=e.key.toLowerCase();
    if(k==='arrowleft'||k==='a')left=false;else if(k==='arrowright'||k==='d')right=false;});
  cv.addEventListener('pointerdown',function(e){var r=cv.getBoundingClientRect();var px=(e.clientX-r.left)*(W/r.width);targetX=px;e.preventDefault();});
  cv.addEventListener('pointermove',function(e){if(e.buttons){var r=cv.getBoundingClientRect();var px=(e.clientX-r.left)*(W/r.width);targetX=px;}});
  window.addEventListener('pointerup',function(){leftTouch=false;rightTouch=false;});
}

var basket={x:400,w:110},items=[],combo=0,lives=3,spawnT=0,leftTouch=false,rightTouch=false,targetX=null;
function extra(){return combo>0?('x'+combo+' ❤'+lives):('❤'+lives);}
function spawn(){var good=Math.random()>0.22;items.push({x:40+Math.random()*(W-80),y:-30,vy:170+score*0.05,vx:(Math.random()-.5)*50,good:good,type:good?(Math.random()<0.15?'coin':'star'):'bomb',rot:0});}
function start(){score=0;combo=0;lives=3;items=[];spawnT=0;basket.x=400;targetX=null;running=true;$('overlay').classList.add('hidden');$('extra').textContent=extra();hud();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);}
function tick(now){if(!running)return;var dt=Math.min(.05,(now-last)/1000);last=now;
  if(targetX!=null){basket.x+=(targetX-basket.x)*Math.min(1,dt*10);}else{if(left)basket.x-=440*dt;if(right)basket.x+=440*dt;}
  basket.x=Math.max(basket.w/2,Math.min(W-basket.w/2,basket.x));
  spawnT-=dt;if(spawnT<=0){spawnT=Math.max(.4,1.0-score/900);spawn();}
  for(var i=items.length-1;i>=0;i--){var it=items[i];it.y+=it.vy*dt;it.x+=it.vx*dt;it.rot+=dt*3;
    if(it.y>=H-48&&it.y<=H-16&&Math.abs(it.x-basket.x)<basket.w/2+18){
      if(it.type==='bomb'){lives--;combo=0;score=Math.max(0,score-15);YG.bad();}
      else{combo++;var val=it.type==='coin'?30:10;score+=val+combo*2;YG.good();}
      items.splice(i,1);hud();$('extra').textContent=extra();if(lives<=0){end('游戏结束','接星星结束');return;}}
    else if(it.y>H+20)items.splice(i,1);}
  draw();raf=requestAnimationFrame(tick);
}
function draw(){c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
  for(var i=0;i<items.length;i++){var it=items[i];c.font='28px sans-serif';c.textAlign='center';c.textBaseline='middle';
    c.fillText(it.type==='star'?'⭐':it.type==='coin'?'🪙':'💣',it.x,it.y);}
  c.fillStyle='#a3e635';c.fillRect(basket.x-basket.w/2,H-40,basket.w,16);c.fillStyle='#e9f7ef';c.font='13px sans-serif';c.textAlign='center';c.fillText('接星星躲炸弹',400,30);
}
bindMove();$('newBtn').addEventListener('click',function(){YG.click();start();});$('ovAgain').addEventListener('click',function(){YG.click();start();});
hud();draw();
})();