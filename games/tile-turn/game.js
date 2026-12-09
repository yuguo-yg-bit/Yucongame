(function(){
'use strict';
var ID='tile-turn';
var $=function(id){return document.getElementById(id);};
var cv=$('cv'),c=cv.getContext('2d'),W=800,H=480;
var N=5,grid=[],level=1,score=0,moves=0,running=false;
function hud(){ $('score').textContent=score; $('extra').textContent='第 '+level+' 关'; $('best').textContent=YG.best(ID)||'--'; }
function flip(r,cl){if(r<0||cl<0||r>=N||cl>=N)return;grid[r][cl]=grid[r][cl]?0:1;}
function genLevel(){grid=[];for(var r=0;r<N;r++){grid[r]=[];for(var cl=0;cl<N;cl++)grid[r][cl]=1;}
  var flips=level*2+4;for(var i=0;i<flips;i++)flip(Math.floor(Math.random()*N),Math.floor(Math.random()*N));
  moves=0;draw();}
function start(){score=0;level=1;genLevel();running=true;$('overlay').classList.add('hidden');hud();}
function end(){if(!running)return;running=false;score+=(N*N-moves)*5+level*30;var isNew=score>YG.best(ID);YG.best(ID,score);$('ovTitle').textContent=isNew?'🎉 新纪录！':'全部翻亮';$('ovText').textContent='通关 '+level+' 关，得分 '+score+'。';$('ovAgain').textContent='再玩一次';$('overlay').classList.remove('hidden');hud();}
function tap(r,cl){if(!running)return;flip(r,cl);if(cl>0)flip(r,cl-1);if(cl<N-1)flip(r,cl+1);if(r>0)flip(r-1,cl);if(r<N-1)flip(r+1,cl);moves++;YG.click();
  var done=true;for(var i=0;i<N;i++)for(var j=0;j<N;j++)if(!grid[i][j])done=false;
  if(done){score+=200;YG.good();hud();if(level>=5){end();}else{level++;genLevel();}}else draw();}
function draw(){if(!grid.length)return;c.fillStyle='#0a1710';c.fillRect(0,0,W,H);var s=72,gap=8,ox=(W-(N*s+(N-1)*gap))/2,oy=(H-(N*s+(N-1)*gap))/2+6;
  c.textAlign='center';c.textBaseline='middle';c.fillStyle='#8fae9e';c.font='14px sans-serif';c.fillText('把全部方块翻成绿色　·　步数 '+moves,W/2,32);
  for(var r=0;r<N;r++)for(var cl=0;cl<N;cl++){var x=ox+cl*(s+gap),y=oy+r*(s+gap);var on=grid[r][cl];
    c.fillStyle=on?'#4ade80':'#143424';c.fillRect(x,y,s,s);c.strokeStyle=on?'#a3e635':'rgba(74,222,128,.3)';c.lineWidth=2;c.strokeRect(x,y,s,s);
    c.fillStyle=on?'#04150d':'#3f6b52';c.font='13px sans-serif';c.fillText(on?'亮':'暗',x+s/2,y+s/2);}}
cv.addEventListener('pointerdown',function(e){if(!running)return;var r=cv.getBoundingClientRect();var px=(e.clientX-r.left)*(W/r.width),py=(e.clientY-r.top)*(H/r.height);var s=72,gap=8,ox=(W-(N*s+(N-1)*gap))/2,oy=(H-(N*s+(N-1)*gap))/2+6;var cl=Math.floor((px-ox)/(s+gap)),rw=Math.floor((py-oy)/(s+gap));if(rw>=0&&rw<N&&cl>=0&&cl<N)tap(rw,cl);});
$('newBtn').addEventListener('click',function(){YG.click();start();});$('ovAgain').addEventListener('click',function(){YG.click();start();});
hud();draw();
})();