(function(){
'use strict';
var ID='meteor-fall';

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

var ship={x:400,y:H-70,w:44},meteors=[],lives=3,spawnT=0,leftTouch=false,rightTouch=false,targetX=null,t=0;
function extra(){return '❤'+lives;}
function spawn(){meteors.push({x:30+Math.random()*(W-60),y:-30,v:190+score*0.08,r:12+Math.random()*16,spin:Math.random()*6});}
function start(){score=0;lives=3;meteors=[];spawnT=0;ship.x=400;targetX=null;running=true;$('overlay').classList.add('hidden');$('extra').textContent=extra();hud();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);}
function tick(now){if(!running)return;var dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
  if(targetX!=null){ship.x+=(targetX-ship.x)*Math.min(1,dt*12);}else{if(left)ship.x-=460*dt;if(right)ship.x+=460*dt;}
  ship.x=Math.max(ship.w/2,Math.min(W-ship.w/2,ship.x));
  spawnT-=dt;if(spawnT<=0){spawnT=Math.max(.3,.85-score/1000);spawn();}
  for(var i=meteors.length-1;i>=0;i--){var m=meteors[i];m.y+=m.v*dt;m.spin+=dt*2;
    if(Math.abs(m.x-ship.x)<m.r+ship.w/2&&Math.abs(m.y-ship.y)<m.r+22){lives--;score=Math.max(0,score-20);YG.bad();meteors.splice(i,1);hud();$('extra').textContent=extra();if(lives<=0){end('飞船坠毁','躲闪结束');return;}continue;}
    if(m.y>H+30){meteors.splice(i,1);score+=5;hud();}}
  draw();raf=requestAnimationFrame(tick);
}
function draw(){c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
  for(var i=0;i<60;i++){var sx=(i*137%W),sy=(i*83+t*120)%H;c.fillStyle='rgba(255,255,255,.35)';c.fillRect(sx,sy,2,2);}
  for(var i=0;i<meteors.length;i++){var m=meteors[i];c.fillStyle='#f97316';c.beginPath();c.arc(m.x,m.y,m.r,0,Math.PI*2);c.fill();c.fillStyle='#fdba74';c.beginPath();c.arc(m.x-m.r*.3,m.y-m.r*.3,m.r*.4,0,Math.PI*2);c.fill();}
  c.fillStyle='#60a5fa';c.beginPath();c.moveTo(ship.x,ship.y-22);c.lineTo(ship.x-ship.w/2,ship.y+20);c.lineTo(ship.x+ship.w/2,ship.y+20);c.closePath();c.fill();
  c.fillStyle='#a3e635';c.fillRect(ship.x-8,ship.y+14,16,14);c.fillStyle='#e9f7ef';c.font='13px sans-serif';c.textAlign='center';c.fillText('左右闪避陨石',400,30);
}
bindMove();$('newBtn').addEventListener('click',function(){YG.click();start();});$('ovAgain').addEventListener('click',function(){YG.click();start();});
hud();draw();
})();