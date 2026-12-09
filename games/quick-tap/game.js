(function(){
'use strict';
var ID='quick-tap';
var $=function(id){return document.getElementById(id);};
var cv=$('cv'),c=cv.getContext('2d'),W=800,H=480;
var score=0,taps=0,recent=[],running=false,timeLeft=30,last=0,raf,pulse=0;
function hud(){ $('score').textContent=score; $('extra').textContent=extra(); $('best').textContent=YG.best(ID)||'--'; }
function extra(){var n=0,now=performance.now();for(var i=0;i<recent.length;i++)if(now-recent[i]<1000)n++;return n+' /s';}
function start(){score=0;taps=0;recent=[];timeLeft=30;running=true;$('overlay').classList.add('hidden');hud();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);}
function end(){if(!running)return;running=false;cancelAnimationFrame(raf);var isNew=score>YG.best(ID);YG.best(ID,score);$('ovTitle').textContent=isNew?'🎉 新纪录！':'时间到';$('ovText').textContent='共点击 '+taps+' 次，得分 '+score+'。';$('ovAgain').textContent='再玩一次';$('overlay').classList.remove('hidden');hud();}
function tap(){if(!running)return;taps++;score+=10;recent.push(performance.now());pulse=1;YG.tone(440+taps%8*40,.05,'sine',.03);hud();}
function tick(now){if(!running)return;var dt=(now-last)/1000;last=now;timeLeft-=dt;if(timeLeft<=0){end();return;}pulse=Math.max(0,pulse-dt*3);draw();raf=requestAnimationFrame(tick);}
function draw(){
  c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
  c.textAlign='center';c.textBaseline='middle';c.fillStyle='#8fae9e';c.font='16px sans-serif';c.fillText('狂点能量核　·　剩余 '+Math.ceil(timeLeft)+'s',W/2,60);
  var cx=W/2,cy=250,r=90+pulse*16;
  c.fillStyle='rgba(34,197,94,.15)';c.beginPath();c.arc(cx,cy,r+30,0,Math.PI*2);c.fill();
  c.fillStyle='#a3e635';c.shadowColor='#a3e635';c.shadowBlur=30;c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);c.fill();c.shadowBlur=0;
  c.fillStyle='#04150d';c.font='bold 22px sans-serif';c.fillText('点击',cx,cy);
  c.fillStyle='#e9f7ef';c.font='bold 20px sans-serif';c.fillText('点击数 '+taps,cx,400);
}
cv.addEventListener('pointerdown',function(){YG.click();tap();});
window.addEventListener('keydown',function(e){if(e.key===' '){tap();e.preventDefault();}});
$('newBtn').addEventListener('click',function(){YG.click();start();});$('ovAgain').addEventListener('click',function(){YG.click();start();});
hud();
})();