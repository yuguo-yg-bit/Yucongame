(function(){
'use strict';
var ID='cloud-jump';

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

var player={x:400,y:240,vy:0},clouds=[],height=0,maxH=0,camY=0,leftTouch=false,rightTouch=false;
function extra(){return maxH+'m';}
function newCloud(y){return {x:40+Math.random()*(W-120),y:y,w:90};}
function start(){score=0;height=0;maxH=0;camY=0;player.x=400;player.y=300;player.vy=-11;clouds=[];
  clouds.push({x:340,y:340,w:120});for(var i=0;i<8;i++)clouds.push(newCloud(300-i*70));
  running=true;$('overlay').classList.add('hidden');hud();$('extra').textContent=extra();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);}
function end(){if(!running)return;running=false;cancelAnimationFrame(raf);score=maxH*10;var isNew=score>YG.best(ID);YG.best(ID,score);$('ovTitle').textContent=isNew?'🎉 新纪录！':'掉落了';$('ovText').textContent='最高跳到 '+maxH+' 米，得分 '+score+'。';$('ovAgain').textContent='再玩一次';$('overlay').classList.remove('hidden');hud();}
function tick(now){if(!running)return;var dt=Math.min(.04,(now-last)/1000);last=now;
  if(left||leftTouch)player.x-=5;if(right||rightTouch)player.x+=5;player.x=Math.max(20,Math.min(W-20,player.x));
  player.vy+=0.55;player.y+=player.vy;
  if(player.vy>0){for(var i=0;i<clouds.length;i++){var cl=clouds[i];if(player.y>=cl.y&&player.y<=cl.y+14&&Math.abs(player.x-cl.x)<cl.w/2+8){player.vy=-11;YG.note(i%6);break;}}}
  var h=Math.max(0,Math.floor((340-player.y)/10));if(h>maxH){maxH=h;score=h*10;hud();$('extra').textContent=extra();}
  if(player.y>H+40){end();return;}
  if(player.y<240)camY=240-player.y;
  if(clouds[clouds.length-1].y>camY+H+100){clouds.shift();var top=clouds[clouds.length-1].y;clouds.push(newCloud(top-70));}
  draw();raf=requestAnimationFrame(tick);
}
function draw(){c.fillStyle='#0a1710';c.fillRect(0,0,W,H);c.save();c.translate(0,camY);
  for(var i=0;i<clouds.length;i++){var cl=clouds[i];c.fillStyle='rgba(163,230,53,.35)';c.beginPath();c.ellipse(cl.x,cl.y,cl.w/2,12,0,0,Math.PI*2);c.fill();c.strokeStyle='#4ade80';c.lineWidth=1;c.stroke();}
  c.fillStyle='#facc15';c.beginPath();c.arc(player.x,player.y,16,0,Math.PI*2);c.fill();c.fillStyle='#04150d';c.font='bold 13px sans-serif';c.textAlign='center';c.fillText('• •',player.x,player.y+4);
  c.restore();c.fillStyle='#e9f7ef';c.font='13px sans-serif';c.textAlign='center';c.fillText('左右移动踩云朵向上跳',400,30);
}
cv.addEventListener('pointerdown',function(e){var r=cv.getBoundingClientRect();var px=(e.clientX-r.left)*(W/r.width);if(px<400)leftTouch=true;else rightTouch=true;e.preventDefault();});
window.addEventListener('pointerup',function(){leftTouch=false;rightTouch=false;});
window.addEventListener('keydown',function(e){var k=e.key.toLowerCase();if(k==='arrowleft'||k==='a'){left=true;e.preventDefault();}else if(k==='arrowright'||k==='d'){right=true;e.preventDefault();}});
window.addEventListener('keyup',function(e){var k=e.key.toLowerCase();if(k==='arrowleft'||k==='a')left=false;else if(k==='arrowright'||k==='d')right=false;});
$('newBtn').addEventListener('click',function(){YG.click();start();});$('ovAgain').addEventListener('click',function(){YG.click();start();});
hud();draw();
})();