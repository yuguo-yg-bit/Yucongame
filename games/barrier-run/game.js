(function(){
'use strict';
var ID='barrier-run';
var $=function(id){return document.getElementById(id);};
var cv=$('cv'),c=cv.getContext('2d'),W=800,H=480;
var score=0,dist=0,running=false,last=0,raf,obs=[],jumpY=0,jumpV=0,speed=260,t=0;
function hud(){ $('score').textContent=score; $('extra').textContent=Math.floor(dist)+'m'; $('best').textContent=YG.best(ID)||'--'; }
function spawn(){var h=30+Math.random()*40;obs.push({x:W+40,w:26+Math.random()*16,h:h});}
function start(){score=0;dist=0;obs=[];jumpY=0;jumpV=0;speed=260;t=0;running=true;$('overlay').classList.add('hidden');hud();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);}
function end(){if(!running)return;running=false;cancelAnimationFrame(raf);score=Math.floor(dist)*10;var isNew=score>YG.best(ID);YG.best(ID,score);$('ovTitle').textContent=isNew?'🎉 新纪录！':'撞上障碍';$('ovText').textContent='跑了 '+Math.floor(dist)+' 米，得分 '+score+'。';$('ovAgain').textContent='再玩一次';$('overlay').classList.remove('hidden');hud();}
function jump(){if(!running||jumpY>0)return;jumpV=-470;YG.tone(520,.08,'square',.05);}
function tick(now){if(!running)return;var dt=Math.min(.04,(now-last)/1000);last=now;t+=dt;
  jumpV+=1500*dt;jumpY+=jumpV*dt;if(jumpY<0)jumpY=0;
  speed=260+dist*0.6;dist+=speed*dt/12;
  if(!obs.length||obs[obs.length-1].x<W-220-Math.random()*160)spawn();
  var px=180,py=H-70-jumpY,pw=34,ph=48;
  for(var i=obs.length-1;i>=0;i--){var o=obs[i];o.x-=speed*dt;
    if(px+pw>o.x&&px<o.x+o.w&&py+ph>H-o.h+8){end();return;}
    if(o.x+o.w<0)obs.splice(i,1);}
  if(score!==Math.floor(dist)*10){score=Math.floor(dist)*10;hud();}
  draw();raf=requestAnimationFrame(tick);
}
function draw(){c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
  c.fillStyle='#123';c.fillRect(0,H-30,W,30);
  c.strokeStyle='rgba(74,222,128,.35)';c.lineWidth=2;for(var i=0;i<20;i++){var x=(i*80-(t*speed)%80);c.beginPath();c.moveTo(x,H-30);c.lineTo(x-20,H-10);c.stroke();}
  for(var i=0;i<obs.length;i++){var o=obs[i];c.fillStyle='#ef4444';c.fillRect(o.x,H-o.h,o.w,o.h);c.fillStyle='#fca5a5';c.fillRect(o.x,H-o.h,o.w,6);}
  var py=H-70-jumpY;c.fillStyle='#a3e635';c.fillRect(160,py,34,32);c.fillStyle='#22c55e';c.fillRect(158,py+32,38,16);
  c.fillStyle='#04150d';c.beginPath();c.arc(177,py+12,3,0,Math.PI*2);c.fill();
  c.fillStyle='#e9f7ef';c.font='13px sans-serif';c.textAlign='center';c.fillText('空格/点击跳跃 · 距离 '+Math.floor(dist)+'m',400,30);
}
cv.addEventListener('pointerdown',function(){YG.click();jump();});
window.addEventListener('keydown',function(e){if(e.key===' '||e.key==='ArrowUp'){jump();e.preventDefault();}});
$('newBtn').addEventListener('click',function(){YG.click();start();});$('ovAgain').addEventListener('click',function(){YG.click();start();});
hud();draw();
})();