(function(){
'use strict';
var ID='path-find';
var $=function(id){return document.getElementById(id);};
var cv=$('cv'),c=cv.getContext('2d'),W=800,H=480;
var COLS=12,ROWS=8,maze=[],px=1,py=1,steps=0,stars=0,level=1,collected=[],running=false,exitX,exitY;
function hud(){ $('score').textContent=score; $('extra').textContent='步数 '+steps; $('best').textContent=YG.best(ID)||'--'; }
var score=0;
function genMaze(){
  maze=[];for(var y=0;y<ROWS;y++){maze[y]=[];for(var x=0;x<COLS;x++)maze[y][x]=0;}
  for(var y=0;y<ROWS;y++)for(var x=0;x<COLS;x++){if((x===0&&y===0)||(x===1&&y===1))continue;if(Math.random()<0.22)maze[y][x]=1;}
  maze[1][1]=0;maze[0][1]=0;maze[1][0]=0;
  exitX=COLS-2;exitY=ROWS-2;maze[exitY][exitX]=0;maze[exitY][exitX-1]=0;maze[exitY-1][exitX]=0;
  px=1;py=1;steps=0;
  collected=[];var n=3;for(var i=0;i<n;i++){var sx,sy,tries=0;do{sx=1+Math.floor(Math.random()*(COLS-2));sy=1+Math.floor(Math.random()*(ROWS-2));tries++;}while((maze[sy][sx]===1||(sx===px&&sy===py)||(sx===exitX&&sy===exitY))&&tries<50);if(maze[sy][sx]===0)collected.push({x:sx,y:sy,got:false});}
  draw();
}
function start(){score=0;level=1;stars=0;genLevel();running=true;$('overlay').classList.add('hidden');hud();}
function genLevel(){genMaze();}
function end(title){if(!running)return;running=false;score+=stars*50+level*40;var isNew=score>YG.best(ID);YG.best(ID,score);$('ovTitle').textContent=isNew?'🎉 新纪录！':title;$('ovText').textContent='收集 '+stars+' 颗星，得分 '+score+'。';$('ovAgain').textContent='再玩一次';$('overlay').classList.remove('hidden');hud();}
function move(dx,dy){if(!running)return;var nx=px+dx,ny=py+dy;if(nx<0||ny<0||nx>=COLS||ny>=ROWS||maze[ny][nx]===1){YG.bad();return;}
  px=nx;py=ny;steps++;YG.click();
  for(var i=0;i<collected.length;i++){var s=collected[i];if(!s.got&&s.x===px&&s.y===py){s.got=true;stars++;score+=20;YG.good();hud();}}
  if(px===exitX&&py===exitY){level++;end('到达出口');}
  draw();}
function draw(){if(!maze.length)return;c.fillStyle='#0a1710';c.fillRect(0,0,W,H);var cell=52,ox=(W-COLS*cell)/2,oy=(H-ROWS*cell)/2+14;
  for(var y=0;y<ROWS;y++)for(var x=0;x<COLS;x++){var xx=ox+x*cell,yy=oy+y*cell;
    if(maze[y][x]===1){c.fillStyle='#1b4831';c.fillRect(xx,yy,cell-2,cell-2);}
    else{c.fillStyle='rgba(34,197,94,.06)';c.fillRect(xx,yy,cell-2,cell-2);c.strokeStyle='rgba(74,222,128,.15)';c.lineWidth=1;c.strokeRect(xx,yy,cell-2,cell-2);}}
  for(var i=0;i<collected.length;i++){var s=collected[i];if(!s.got){c.font='24px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('⭐',ox+s.x*cell+cell/2,oy+s.y*cell+cell/2);}}
  c.font='24px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('🚩',ox+exitX*cell+cell/2,oy+exitY*cell+cell/2);
  c.fillStyle='#a3e635';c.beginPath();c.arc(ox+px*cell+cell/2,oy+py*cell+cell/2,14,0,Math.PI*2);c.fill();
  c.fillStyle='#04150d';c.font='bold 14px sans-serif';c.fillText('你',ox+px*cell+cell/2,oy+py*cell+cell/2);
  c.fillStyle='#8fae9e';c.font='13px sans-serif';c.fillText('收集星星抵达旗帜 · 第 '+level+' 关',W/2,24);
}
window.addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowUp'||k==='w')move(0,-1);else if(k==='ArrowDown'||k==='s')move(0,1);else if(k==='ArrowLeft'||k==='a')move(-1,0);else if(k==='ArrowRight'||k==='d')move(1,0);else return;e.preventDefault();});
cv.addEventListener('pointerdown',function(e){if(!running)return;var r=cv.getBoundingClientRect();var px2=(e.clientX-r.left)*(W/r.width),py2=(e.clientY-r.top)*(H/r.height);var cell=52,ox=(W-COLS*cell)/2,oy=(H-ROWS*cell)/2+14;var gx=Math.floor((px2-ox)/cell),gy=Math.floor((py2-oy)/cell);var dx=gx-px,dy=gy-py;if(Math.abs(dx)+Math.abs(dy)===1)move(dx,dy);});
// 触屏方向键（画在画布下方区域）
cv.addEventListener('pointermove',function(){});
$('newBtn').addEventListener('click',function(){YG.click();start();});$('ovAgain').addEventListener('click',function(){YG.click();start();});
hud();draw();
})();