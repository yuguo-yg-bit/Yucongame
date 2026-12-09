(function(){
'use strict';
var ID='emoji-hunt';
var $=function(id){return document.getElementById(id);};
var cv=$('cv'),c=cv.getContext('2d'),W=800,H=480;
var EMO=['🍎','🍌','🍇','🍓','🍊','🥝','🍑','🥑','🌽','🥕','🍄','🌶️'];
var COLS=8,ROWS=5,score=0,combo=0,target=0,cells=[],running=false,timeLeft=45,last=0,raf,flashIdx=-1;
function hud(){ $('score').textContent=score; $('extra').textContent=extra(); $('best').textContent=YG.best(ID)||'--'; }
function extra(){return combo>0?('x'+combo):'0';}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function layout(){
  target=Math.floor(Math.random()*EMO.length);
  var pool=[];for(var i=0;i<COLS*ROWS;i++)pool.push(EMO[Math.floor(Math.random()*EMO.length)]);
  var spots=shuffle([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39]);
  var idx=spots[0];pool[idx]=EMO[target];cells=pool;flashIdx=-1;draw();
}
function start(){score=0;combo=0;timeLeft=45;running=true;$('overlay').classList.add('hidden');layout();hud();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);}
function end(){if(!running)return;running=false;cancelAnimationFrame(raf);var isNew=score>YG.best(ID);YG.best(ID,score);$('ovTitle').textContent=isNew?'🎉 新纪录！':'时间到';$('ovText').textContent='得分 '+score+'。';$('ovAgain').textContent='再玩一次';$('overlay').classList.remove('hidden');hud();}
function tap(i){if(!running)return;flashIdx=i;if(cells[i]===EMO[target]){combo++;score+=10+combo*2;YG.good();layout();}else{combo=0;score=Math.max(0,score-4);YG.bad();draw();}hud();}
function tick(now){if(!running)return;var dt=(now-last)/1000;last=now;timeLeft-=dt;if(timeLeft<=0){end();return;}raf=requestAnimationFrame(tick);}
function draw(){
  c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
  c.textAlign='center';c.textBaseline='middle';
  c.fillStyle='#8fae9e';c.font='15px sans-serif';c.fillText('找出目标　·　剩余 '+Math.ceil(timeLeft)+'s',W/2,44);
  c.fillStyle='#a3e635';c.font='bold 44px sans-serif';c.fillText(EMO[target],W/2,86);
  var cw=88,ch=68,ox=(W-COLS*cw)/2,oy=130;
  for(var i=0;i<cells.length;i++){var x=ox+(i%COLS)*cw,y=oy+Math.floor(i/COLS)*ch;
    c.fillStyle=(i===flashIdx)?'rgba(248,113,113,.3)':'rgba(34,197,94,.08)';c.fillRect(x+3,y+3,cw-6,ch-6);
    c.strokeStyle='rgba(74,222,128,.2)';c.lineWidth=1;c.strokeRect(x+3,y+3,cw-6,ch-6);
    c.fillStyle='#e9f7ef';c.font='30px sans-serif';c.fillText(cells[i],x+cw/2,y+ch/2);
  }
}
function ptr(e){var r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)};}
cv.addEventListener('pointerdown',function(e){if(!running)return;var p=ptr(e);var cw=88,ch=68,ox=(W-COLS*cw)/2,oy=130;var cx=Math.floor((p.x-ox)/cw),cy=Math.floor((p.y-oy)/ch);if(cx>=0&&cx<COLS&&cy>=0&&cy<ROWS){YG.click();tap(cy*COLS+cx);}});
$('newBtn').addEventListener('click',function(){YG.click();start();});$('ovAgain').addEventListener('click',function(){YG.click();start();});
hud();
})();