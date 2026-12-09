(function () {
'use strict';
var ID='robot-arm';
var $=function(id){return document.getElementById(id);};
var cv=$('cv'), c=cv.getContext('2d'), W=800, H=480;
var score=0, best=0, running=false, raf, last=0, timeLeft=60;
var claw={x:400,y:70,ang:0,state:'idle'}; // idle/down/close/up
var targets=[], grabbed=null, combo=0, msg='', msgT=0;
var KEYS={};

function hud(){ $('score').textContent=score; $('extra').textContent=combo>0?('x'+combo):'0'; $('best').textContent=YG.best(ID)||'--'; }
function spawn(){
  var n=5, arr=[];
  for(var i=0;i<n;i++){
    arr.push({x:90+Math.random()*620, y:300+Math.random()*110, r:16+Math.random()*8,
      type:Math.random()<.22?0:1, hue:[ 'red','#f87171','#fbbf24','#a78bfa','#60a5fa'][Math.floor(Math.random()*5)],
      got:false});
  }
  // 保证至少一个娃娃
  arr[0].type=1;
  targets=arr;
}
function start(){
  score=0; combo=0; timeLeft=60; grabbed=null; claw.x=400; claw.y=70; claw.state='idle'; claw.ang=0;
  msg=''; msgT=0; spawn(); running=true;
  $('overlay').classList.add('hidden'); hud(); draw();
  last=performance.now(); cancelAnimationFrame(raf); raf=requestAnimationFrame(tick);
}
function end(){
  if(!running) return;
  running=false; cancelAnimationFrame(raf);
  var isNew=score>YG.best(ID); YG.best(ID,score);
  $('ovTitle').textContent=isNew?'🎉 新纪录！':'时间到';
  $('ovText').textContent='得分 '+score+'，抓中娃娃越多连击越高。'+(isNew?' 恭喜刷新最佳！':'');
  $('ovAgain').textContent='再玩一次'; $('overlay').classList.remove('hidden'); hud();
}
function drop(){
  if(!running || claw.state!=='idle') return;
  claw.state='down'; YG.click();
}
function update(dt){
  if(msgT>0) msgT-=dt;
  if(claw.state==='idle'){
    var dir=0;
    if(KEYS.left)dir-=1; if(KEYS.right)dir+=1;
    claw.x=Math.max(60,Math.min(740,claw.x+dir*320*dt));
    claw.ang=Math.sin(performance.now()/220)*0.12;
  } else if(claw.state==='down'){
    claw.y+=330*dt;
    if(claw.y>=365){
      claw.y=365; claw.state='close';
      // 判定抓取：爪子在 x 附近且靠近目标
      var hit=null, bestD=1e9;
      for(var i=0;i<targets.length;i++){
        var t=targets[i]; if(t.got)continue;
        var d=Math.abs(t.x-claw.x);
        if(d<34 && d<bestD){bestD=d;hit=t;}
      }
      if(hit && hit.type===1){ grabbed=hit; hit.got=true; }
      else { grabbed={x:claw.x,y:claw.y,type:hit?hit.type:0,hue:'#64748b'}; if(hit){hit.got=true;} }
      setTimeout(function(){ claw.state='up'; }, 260);
    }
  } else if(claw.state==='up'){
    claw.y-=360*dt;
    if(claw.y<=70){
      claw.y=70; claw.state='idle';
      if(grabbed){
        if(grabbed.type===1){ combo++; var gain=10+combo*3; score+=gain; msg='抓到娃娃 +'+gain; YG.good(); }
        else { combo=0; score=Math.max(0,score-4); msg='抓到障碍 −4'; YG.bad(); }
        grabbed=null; hud(); spawn();
      }
    }
  }
}
function draw(){
  c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
  // 玻璃柜背景
  c.fillStyle='#10241a'; c.fillRect(30,250,740,180);
  c.strokeStyle='rgba(74,222,128,.25)'; c.lineWidth=2; c.strokeRect(30,250,740,180);
  c.fillStyle='rgba(163,230,53,.06)'; c.fillRect(30,250,740,180);
  // 顶部轨道
  c.fillStyle='#1b3a28'; c.fillRect(40,52,720,14);
  c.strokeStyle='rgba(74,222,128,.3)'; c.strokeRect(40,52,720,14);
  // 目标
  for(var i=0;i<targets.length;i++){
    var t=targets[i]; if(t.got)continue;
    if(t.type===0){
      c.fillStyle='#7f1d1d'; c.beginPath(); c.arc(t.x,t.y,t.r,0,Math.PI*2); c.fill();
      c.fillStyle='#fca5a5'; c.font='bold 18px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('✖',t.x,t.y);
    } else {
      c.fillStyle=t.hue; c.beginPath(); c.arc(t.x,t.y-t.r*.7,t.r*.7,0,Math.PI*2); c.fill();
      c.fillRect(t.x-t.r*.6,t.y-t.r*.3,t.r*1.2,t.r*1.3);
      c.fillStyle='#0a1710'; c.font='bold 10px sans-serif'; c.textAlign='center'; c.fillText('• •',t.x,t.y);
    }
  }
  // 爪子臂
  c.strokeStyle='#86efac'; c.lineWidth=4;
  c.beginPath(); c.moveTo(claw.x,59); c.lineTo(claw.x,claw.y); c.stroke();
  c.save(); c.translate(claw.x,claw.y); c.rotate(claw.ang);
  c.strokeStyle='#a3e635'; c.lineWidth=4; c.lineCap='round';
  var open=(claw.state==='close')?8:22;
  c.beginPath(); c.moveTo(0,0); c.lineTo(-open,22); c.stroke();
  c.beginPath(); c.moveTo(0,0); c.lineTo(open,22); c.stroke();
  c.fillStyle='#22c55e'; c.beginPath(); c.arc(0,0,6,0,Math.PI*2); c.fill();
  c.restore();
  if(grabbed){
    c.fillStyle=grabbed.type===1?grabbed.hue:'#64748b'; c.beginPath(); c.arc(claw.x,claw.y+18,10,0,Math.PI*2); c.fill();
  }
  // HUD
  c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,0,W,40);
  c.fillStyle='#a3e635'; c.font='bold 14px sans-serif'; c.textAlign='left'; c.textBaseline='middle';
  c.fillText('得分 '+score+'　连击 '+(combo>0?combo:0),12,20);
  c.textAlign='right'; c.fillText('剩余 '+Math.max(0,Math.ceil(timeLeft))+'s',W-12,20);
  if(msgT>0){ c.fillStyle='#f4c95d'; c.font='bold 16px sans-serif'; c.textAlign='center'; c.fillText(msg,W/2,290); }
  c.fillStyle='#8fae9e'; c.font='12px sans-serif'; c.textAlign='center'; c.fillText('← → 或 A / D 移动 · 空格 / 点击 放下爪子',W/2,462);
}
function tick(now){
  if(!running) return;
  var dt=Math.min(.05,(now-last)/1000); last=now;
  timeLeft-=dt; if(timeLeft<=0){ end(); return; }
  update(dt); draw(); raf=requestAnimationFrame(tick);
}
window.addEventListener('keydown',function(e){
  var k=e.key.toLowerCase();
  if(k==='arrowleft'||k==='a'){KEYS.left=true;e.preventDefault();}
  else if(k==='arrowright'||k==='d'){KEYS.right=true;e.preventDefault();}
  else if(k===' '||k==='arrowdown'||k==='s'){drop();e.preventDefault();}
});
window.addEventListener('keyup',function(e){
  var k=e.key.toLowerCase();
  if(k==='arrowleft'||k==='a')KEYS.left=false;
  else if(k==='arrowright'||k==='d')KEYS.right=false;
});
cv.addEventListener('pointerdown',function(e){
  if(!running)return;
  var r=cv.getBoundingClientRect();
  var px=(e.clientX-r.left)*(W/r.width);
  claw.x=Math.max(60,Math.min(740,px)); drop();
});
$('newBtn').addEventListener('click',function(){YG.click();start();});
$('ovAgain').addEventListener('click',function(){YG.click();start();});
hud(); spawn(); draw();
})();
