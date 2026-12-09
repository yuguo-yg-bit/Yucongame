(function(){
'use strict';
var ID='number-link';
var $=function(id){return document.getElementById(id);};
var cv=$('cv'),c=cv.getContext('2d'),W=800,H=480;
var score=0,next=1,spots=[],running=false,last=0,raf,timeLeft=45,combo=0;
function hud(){ $('score').textContent=score; $('extra').textContent=combo>0?('x'+combo):'0'; $('best').textContent=YG.best(ID)||'--'; }
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function layout(){var pts=[];for(var i=0;i<20;i++)pts.push({x:40+Math.random()*(W-80),y:50+Math.random()*(H-100)});shuffle(pts);spots=pts;}
function start(){score=0;next=1;combo=0;timeLeft=45;layout();running=true;$('overlay').classList.add('hidden');hud();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);draw();}
function end(){if(!running)return;running=false;cancelAnimationFrame(raf);var isNew=score>YG.best(ID);YG.best(ID,score);$('ovTitle').textContent=isNew?'🎉 新纪录！':'时间到';$('ovText').textContent='点到 '+next+' 号，得分 '+score+'。';$('ovAgain').textContent='再玩一次';$('overlay').classList.remove('hidden');hud();}
function tap(i){if(!running)return;if(i===next-1){combo++;score+=10+combo;next++;YG.note(next%8);if(next>20){score+=200;next=1;combo=0;layout();}hud();draw();}else{combo=0;score=Math.max(0,score-5);YG.bad();hud();draw();}}
function tick(now){if(!running)return;var dt=(now-last)/1000;last=now;timeLeft-=dt;if(timeLeft<=0){end();return;}draw();raf=requestAnimationFrame(tick);}
function draw(){c.fillStyle='#0a1710';c.fillRect(0,0,W,H);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#8fae9e';c.font='15px sans-serif';c.fillText('从 1 开始依次点　·　剩余 '+Math.ceil(timeLeft)+'s',W/2,28);
  for(var i=0;i<spots.length;i++){var s=spots[i],n=i+1;var isNext=(n===next),done=(n<next);
    c.fillStyle=done?'rgba(74,222,128,.08)':isNext?'rgba(163,230,53,.3)':'rgba(34,197,94,.12)';c.beginPath();c.arc(s.x,s.y,24,0,Math.PI*2);c.fill();
    c.strokeStyle=done?'rgba(74,222,128,.25)':isNext?'#a3e635':'rgba(74,222,128,.4)';c.lineWidth=2;c.stroke();
    c.fillStyle=done?'#3f6b52':isNext?'#eaffd0':'#e9f7ef';c.font='bold 17px sans-serif';c.fillText(n,s.x,s.y);}
}
cv.addEventListener('pointerdown',function(e){if(!running)return;var r=cv.getBoundingClientRect();var px=(e.clientX-r.left)*(W/r.width),py=(e.clientY-r.top)*(H/r.height);var bi=-1,bd=24;for(var i=0;i<spots.length;i++){var d=Math.hypot(px-spots[i].x,py-spots[i].y);if(d<bd){bd=d;bi=i;}}if(bi>=0){YG.click();tap(bi);}});
$('newBtn').addEventListener('click',function(){YG.click();start();});$('ovAgain').addEventListener('click',function(){YG.click();start();});
hud();draw();
})();