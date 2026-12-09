(function(){
'use strict';
var ID='color-snap';
var $=function(id){return document.getElementById(id);};
var cv=$('cv'),c=cv.getContext('2d'),W=800,H=480;
var COL=[['红','#f87171'],['橙','#fb923c'],['黄','#facc15'],['绿','#4ade80'],['蓝','#60a5fa'],['紫','#c084fc']];
var score=0,combo=0,target=0,blocks=[],running=false,timeLeft=45,last=0,raf,flash=-1;
function hud(){ $('score').textContent=score; $('extra').textContent=extra(); $('best').textContent=YG.best(ID)||'--'; }
function extra(){return combo>0?('x'+combo):'0';}
function layout(){
  blocks=[]; var order=[0,1,2,3,4,5];
  for(var i=order.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=order[i];order[i]=order[j];order[j]=t;}
  for(var k=0;k<6;k++){blocks.push({ci:order[k],x:50+(k%3)*240,y:250+Math.floor(k/3)*105,w:210,h:88});}
}
function pick(){target=Math.floor(Math.random()*6);flash=-1;draw();}
function start(){score=0;combo=0;timeLeft=45;running=true;$('overlay').classList.add('hidden');layout();pick();hud();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);}
function end(){if(!running)return;running=false;cancelAnimationFrame(raf);var isNew=score>YG.best(ID);YG.best(ID,score);$('ovTitle').textContent=isNew?'🎉 新纪录！':'时间到';$('ovText').textContent='得分 '+score+'，最高连击 '+(combo>0?'x'+combo:'0')+'。';$('ovAgain').textContent='再玩一次';$('overlay').classList.remove('hidden');hud();}
function tap(i){if(!running)return;flash=i;if(blocks[i].ci===target){combo++;score+=10+combo*2;YG.good();pick();}else{combo=0;score=Math.max(0,score-5);YG.bad();draw();}hud();}
function tick(now){if(!running)return;var dt=(now-last)/1000;last=now;timeLeft-=dt;if(timeLeft<=0){end();return;}draw();raf=requestAnimationFrame(tick);}
function draw(){
  c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
  c.textAlign='center';c.textBaseline='middle';
  c.fillStyle='#8fae9e';c.font='15px sans-serif';c.fillText('点击「'+COL[target][0]+'」色块　·　剩余 '+Math.ceil(timeLeft)+'s',W/2,80);
  c.fillStyle=COL[target][1];c.font='bold 72px sans-serif';c.fillText(COL[target][0],W/2,150);
  for(var i=0;i<blocks.length;i++){var b=blocks[i];c.fillStyle=COL[b.ci][1];c.globalAlpha=(i===flash?0.5:0.85);c.fillRect(b.x,b.y,b.w,b.h);c.globalAlpha=1;c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2;c.strokeRect(b.x,b.y,b.w,b.h);c.fillStyle='#04150d';c.font='bold 15px sans-serif';c.fillText((i+1),b.x+18,b.y+18);}
}
function ptr(e){var r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)};}
cv.addEventListener('pointerdown',function(e){if(!running)return;var p=ptr(e);for(var i=0;i<blocks.length;i++){var b=blocks[i];if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h){YG.click();tap(i);return;}}});
window.addEventListener('keydown',function(e){if(!running)return;var n=parseInt(e.key,10);if(n>=1&&n<=6){tap(n-1);e.preventDefault();}});
$('newBtn').addEventListener('click',function(){YG.click();start();});$('ovAgain').addEventListener('click',function(){YG.click();start();});
hud();
})();