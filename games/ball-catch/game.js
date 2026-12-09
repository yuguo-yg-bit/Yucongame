(function(){
'use strict';
var ID='ball-catch';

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

var player={x:400,w:110},balls=[],lives=3,speed=1,spawnT=0,leftTouch=false,rightTouch=false,targetX=null;
function extra(){return '❤'+lives;}
function spawn(){balls.push({x:40+Math.random()*(W-80),y:-20,vy:150*speed,vx:(Math.random()-.5)*60,r:16,good:Math.random()>0.18});}
function start(){score=0;lives=3;speed=1;balls=[];spawnT=0;player.x=400;targetX=null;running=true;$('overlay').classList.add('hidden');$('extra').textContent=extra();hud();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);}
function tick(now){if(!running)return;var dt=Math.min(.05,(now-last)/1000);last=now;
  if(targetX!=null){player.x+=(targetX-player.x)*Math.min(1,dt*10);}else{if(left)player.x-=420*dt;if(right)player.x+=420*dt;}
  player.x=Math.max(player.w/2,Math.min(W-player.w/2,player.x));
  spawnT-=dt;if(spawnT<=0){spawnT=Math.max(.45,1.1-score/800);spawn();speed=1+score/1200;}
  for(var i=balls.length-1;i>=0;i--){var b=balls[i];b.y+=b.vy*dt;b.x+=b.vx*dt;
    if(b.y+b.r>=H-46&&b.y-b.r<=H-20&&Math.abs(b.x-player.x)<player.w/2+b.r){
      if(b.good){score+=10;YG.good();}else{lives--;score=Math.max(0,score-15);YG.bad();}
      balls.splice(i,1);hud();$('extra').textContent=extra();if(lives<=0){end('游戏结束','接球结束');return;}}
    else if(b.y>H+20){balls.splice(i,1);}}
  draw();raf=requestAnimationFrame(tick);
}
function draw(){c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
  for(var i=0;i<balls.length;i++){var b=balls[i];c.fillStyle=b.good?'#4ade80':'#ef4444';c.beginPath();c.arc(b.x,b.y,b.r,0,Math.PI*2);c.fill();c.strokeStyle='rgba(255,255,255,.4)';c.stroke();}
  c.fillStyle='#a3e635';c.fillRect(player.x-player.w/2,H-40,player.w,16);c.fillStyle='#e9f7ef';c.font='13px sans-serif';c.textAlign='center';c.fillText('挡板上移接球',400,30);
}
bindMove();$('newBtn').addEventListener('click',function(){YG.click();start();});$('ovAgain').addEventListener('click',function(){YG.click();start();});
hud();draw();
})();