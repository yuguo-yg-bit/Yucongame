(function(){
'use strict';
var ID='fish-catch';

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

var net={x:400,w:120},fishes=[],combo=0,spawnT=0,leftTouch=false,rightTouch=false,targetX=null,lives=3;
function extra(){return combo>0?('x'+combo+' ❤'+lives):('❤'+lives);}
function spawn(){var jelly=Math.random()<0.2;fishes.push({x:-40,y:415+Math.random()*20,v:70+Math.random()*90+score*0.03,jelly:jelly,gold:!jelly&&Math.random()<0.2,dir:1});}
function start(){score=0;combo=0;lives=3;fishes=[];spawnT=0;net.x=400;targetX=null;running=true;$('overlay').classList.add('hidden');$('extra').textContent=extra();hud();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);}
function tick(now){if(!running)return;var dt=Math.min(.05,(now-last)/1000);last=now;
  if(targetX!=null){net.x+=(targetX-net.x)*Math.min(1,dt*9);}else{if(left)net.x-=400*dt;if(right)net.x+=400*dt;}
  net.x=Math.max(net.w/2,Math.min(W-net.w/2,net.x));
  spawnT-=dt;if(spawnT<=0){spawnT=Math.max(.35,.9-score/1000);spawn();}
  for(var i=fishes.length-1;i>=0;i--){var f=fishes[i];f.x+=f.v*dt;
    if(f.x>=net.x-net.w/2&&f.x<=net.x+net.w/2&&f.y>=H-90&&f.y<=H-20){
      if(f.jelly){lives--;combo=0;score=Math.max(0,score-15);YG.bad();}
      else{combo++;score+=(f.gold?30:10)+combo*2;YG.good();}
      fishes.splice(i,1);hud();$('extra').textContent=extra();if(lives<=0){end('游戏结束','捕鱼结束');return;}}
    else if(f.x>W+40)fishes.splice(i,1);}
  draw();raf=requestAnimationFrame(tick);
}
function draw(){c.fillStyle='#08202b';c.fillRect(0,0,W,H);c.fillStyle='rgba(56,189,248,.06)';
  for(var i=0;i<40;i++){c.fillRect(0,i*12,W,2);}
  for(var i=0;i<fishes.length;i++){var f=fishes[i];c.font='26px sans-serif';c.textAlign='center';c.textBaseline='middle';
    c.fillText(f.jelly?'🪼':f.gold?'🐠':'🐟',f.x,f.y);}
  c.fillStyle='rgba(163,230,53,.25)';c.fillRect(net.x-net.w/2,H-80,net.w,60);
  c.strokeStyle='#a3e635';c.lineWidth=3;c.strokeRect(net.x-net.w/2,H-80,net.w,60);
  c.fillStyle='#e9f7ef';c.font='13px sans-serif';c.textAlign='center';c.fillText('捞鱼躲水母 · 金色鱼翻倍',400,30);
}
bindMove();$('newBtn').addEventListener('click',function(){YG.click();start();});$('ovAgain').addEventListener('click',function(){YG.click();start();});
hud();draw();
})();