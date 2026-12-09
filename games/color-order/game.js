(function(){
'use strict';
var ID='color-order';
var $=function(id){return document.getElementById(id);};
var cv=$('cv'),c=cv.getContext('2d'),W=800,H=480;
var COL=['#f87171','#fb923c','#facc15','#4ade80','#60a5fa','#c084fc'];
var N=6,score=0,level=1,seq=[],input=0,phase='show',showIdx=0,showT=0,running=false,flash=-1,raf,last=0;
function hud(){ $('score').textContent=score; $('extra').textContent=extra(); $('best').textContent=YG.best(ID)||'--'; }
function extra(){return '第 '+level+' 关';}
function genSeq(){seq=[];for(var i=0;i<level+2;i++)seq.push(Math.floor(Math.random()*N));}
function start(){score=0;level=1;genSeq();running=true;input=0;phase='show';showIdx=0;showT=0.6;$('overlay').classList.add('hidden');hud();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);}
function end(){if(!running)return;running=false;cancelAnimationFrame(raf);var isNew=score>YG.best(ID);YG.best(ID,score);$('ovTitle').textContent=isNew?'🎉 新纪录！':'游戏结束';$('ovText').textContent='到达第 '+level+' 关，得分 '+score+'。';$('ovAgain').textContent='再玩一次';$('overlay').classList.remove('hidden');hud();}
function tap(i){if(!running||phase!=='input')return;flash=i;
  if(i===seq[input]){input++;score+=10;YG.note(i);if(input>=seq.length){level++;score+=level*20;genSeq();input=0;phase='show';showIdx=0;showT=0.7;}draw();}
  else{score=Math.max(0,score-5);YG.bad();phase='show';showIdx=0;showT=0.7;draw();}
  hud();}
function tick(now){if(!running)return;var dt=(now-last)/1000;last=now;
  if(phase==='show'){showT-=dt;if(showT<=0){flash=-1;showIdx++;if(showIdx>=seq.length){phase='input';input=0;}else{flash=seq[showIdx];showT=0.5;}}else if(showIdx===0&&flash===-1){flash=seq[0];}}
  draw();raf=requestAnimationFrame(tick);
}
function draw(){
  c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
  c.textAlign='center';c.textBaseline='middle';c.fillStyle='#8fae9e';c.font='15px sans-serif';
  c.fillText(phase==='show'?'记住顺序…':'依次点出来！',W/2,50);
  var s=120,gap=20,ox=(W-(3*s+2*gap))/2,oy=120;
  for(var i=0;i<N;i++){var x=ox+(i%3)*(s+gap),y=oy+Math.floor(i/3)*(s+gap);
    c.fillStyle=COL[i];c.globalAlpha=(flash===i)?1:0.28;c.fillRect(x,y,s,s);c.globalAlpha=1;
    c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2;c.strokeRect(x,y,s,s);
    c.fillStyle='rgba(255,255,255,.7)';c.font='bold 16px sans-serif';c.fillText((i+1),x+20,y+20);}
}
function ptr(e){var r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)};}
cv.addEventListener('pointerdown',function(e){if(!running)return;var p=ptr(e);var s=120,gap=20,ox=(W-(3*s+2*gap))/2,oy=120;for(var i=0;i<N;i++){var x=ox+(i%3)*(s+gap),y=oy+Math.floor(i/3)*(s+gap);if(p.x>=x&&p.x<=x+s&&p.y>=y&&p.y<=y+s){YG.click();tap(i);return;}}});
window.addEventListener('keydown',function(e){var n=parseInt(e.key,10);if(n>=1&&n<=6){tap(n-1);e.preventDefault();}});
$('newBtn').addEventListener('click',function(){YG.click();start();});$('ovAgain').addEventListener('click',function(){YG.click();start();});
hud();
})();