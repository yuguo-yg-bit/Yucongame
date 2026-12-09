(function(){
'use strict';
var ID='bubble-tap';
var $=function(id){return document.getElementById(id);};
var cv=$('cv'),c=cv.getContext('2d'),W=800,H=480;
var score=0,combo=0,lives=3,bubbles=[],running=false,last=0,raf,spawnT=0,popped=0;
function hud(){ $('score').textContent=score; $('extra').textContent=extra(); $('best').textContent=YG.best(ID)||'--'; }
function extra(){return '❤'+lives;}
function spawn(){var bomb=Math.random()<0.2;bubbles.push({x:60+Math.random()*(W-120),y:H+40,r:24+Math.random()*18,v:35+Math.random()*45,bomb:bomb,ci:Math.floor(Math.random()*5)});}
function start(){score=0;combo=0;lives=3;popped=0;bubbles=[];spawnT=0;running=true;$('overlay').classList.add('hidden');hud();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);}
function end(){if(!running)return;running=false;cancelAnimationFrame(raf);var isNew=score>YG.best(ID);YG.best(ID,score);$('ovTitle').textContent=isNew?'🎉 新纪录！':'游戏结束';$('ovText').textContent='得分 '+score+'，戳破 '+popped+' 个气泡。';$('ovAgain').textContent='再玩一次';$('overlay').classList.remove('hidden');hud();}
function tap(i){if(!running)return;var b=bubbles[i];bubbles.splice(i,1);
  if(b.bomb){lives--;combo=0;YG.bad();if(lives<=0){end();return;}}
  else{popped++;combo++;score+=10+combo;YG.good();}
  hud();draw();
}
function tick(now){if(!running)return;var dt=(now-last)/1000;last=now;spawnT-=dt;if(spawnT<=0){spawnT=0.55-Math.min(.3,score/1500);spawn();}
  for(var i=bubbles.length-1;i>=0;i--){bubbles[i].y-=bubbles[i].v*dt;if(bubbles[i].y<-40){bubbles.splice(i,1);combo=0;hud();}}
  draw();raf=requestAnimationFrame(tick);
}
function draw(){
  c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
  c.textAlign='center';c.textBaseline='middle';c.fillStyle='#8fae9e';c.font='15px sans-serif';c.fillText('戳气泡躲炸弹　·　连击 x'+combo,W/2,40);
  var COL=['#f87171','#60a5fa','#4ade80','#facc15','#c084fc'];
  for(var i=0;i<bubbles.length;i++){var b=bubbles[i];c.fillStyle=b.bomb?'#1f2937':COL[b.ci];c.beginPath();c.arc(b.x,b.y,b.r,0,Math.PI*2);c.fill();c.strokeStyle=b.bomb?'#ef4444':'rgba(255,255,255,.45)';c.lineWidth=2;c.stroke();
    if(b.bomb){c.fillStyle='#ef4444';c.font='bold 18px sans-serif';c.fillText('✕',b.x,b.y);}}
}
function ptr(e){var r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)};}
cv.addEventListener('pointerdown',function(e){if(!running)return;var p=ptr(e);for(var i=bubbles.length-1;i>=0;i--){var b=bubbles[i];if(Math.hypot(p.x-b.x,p.y-b.y)<=b.r){YG.click();tap(i);return;}}});
$('newBtn').addEventListener('click',function(){YG.click();start();});$('ovAgain').addEventListener('click',function(){YG.click();start();});
hud();
})();