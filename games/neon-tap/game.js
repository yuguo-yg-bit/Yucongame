(function(){
'use strict';
var ID='neon-tap';
var $=function(id){return document.getElementById(id);};
var cv=$('cv'),c=cv.getContext('2d'),W=800,H=480;
var score=0,combo=0,tiles=[],running=false,timeLeft=30,last=0,raf,spawnT=0;
var COLS=['#4ade80','#60a5fa','#f472b6','#facc15','#c084fc','#fb923c'];
function hud(){ $('score').textContent=score; $('extra').textContent=extra(); $('best').textContent=YG.best(ID)||'--'; }
function extra(){return combo>0?('x'+combo):'0';}
function spawn(){
  var n=2+Math.floor(Math.random()*2);tiles=[];
  for(var i=0;i<n;i++){tiles.push({x:60+Math.random()*(W-160),y:70+Math.random()*(H-160),s:70+Math.random()*30,ci:Math.floor(Math.random()*COLS.length),life:1.6+Math.random()*.8});}
  draw();
}
function start(){score=0;combo=0;timeLeft=30;spawnT=0;running=true;$('overlay').classList.add('hidden');spawn();hud();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);}
function end(){if(!running)return;running=false;cancelAnimationFrame(raf);var isNew=score>YG.best(ID);YG.best(ID,score);$('ovTitle').textContent=isNew?'🎉 新纪录！':'时间到';$('ovText').textContent='得分 '+score+'。';$('ovAgain').textContent='再玩一次';$('overlay').classList.remove('hidden');hud();}
function tap(i){if(!running)return;combo++;score+=10+combo*2;YG.good();spawn();hud();}
function miss(){combo=0;YG.bad();hud();}
function tick(now){if(!running)return;var dt=(now-last)/1000;last=now;timeLeft-=dt;if(timeLeft<=0){end();return;}
  var expired=false;
  for(var i=tiles.length-1;i>=0;i--){tiles[i].life-=dt;if(tiles[i].life<=0){tiles.splice(i,1);expired=true;}}
  if(expired)miss();
  if(tiles.length===0)spawn();
  draw();raf=requestAnimationFrame(tick);
}
function draw(){
  c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
  c.textAlign='center';c.textBaseline='middle';c.fillStyle='#8fae9e';c.font='15px sans-serif';c.fillText('点亮的方块　·　剩余 '+Math.ceil(timeLeft)+'s',W/2,34);
  for(var i=0;i<tiles.length;i++){var t=tiles[i];c.fillStyle=COLS[t.ci];c.shadowColor=COLS[t.ci];c.shadowBlur=18;c.fillRect(t.x,t.y,t.s,t.s);c.shadowBlur=0;c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2;c.strokeRect(t.x,t.y,t.s,t.s);}
}
function ptr(e){var r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)};}
cv.addEventListener('pointerdown',function(e){if(!running)return;var p=ptr(e);for(var i=tiles.length-1;i>=0;i--){var t=tiles[i];if(p.x>=t.x&&p.x<=t.x+t.s&&p.y>=t.y&&p.y<=t.y+t.s){YG.click();tap(i);return;}}});
window.addEventListener('keydown',function(e){if(!running||!tiles.length)return;if(e.key===' '){YG.click();tap(tiles.length-1);e.preventDefault();}});
$('newBtn').addEventListener('click',function(){YG.click();start();});$('ovAgain').addEventListener('click',function(){YG.click();start();});
hud();
})();