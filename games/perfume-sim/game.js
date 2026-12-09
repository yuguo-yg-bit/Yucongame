(function () {
'use strict';
var ID='perfume-sim';
var $=function(id){return document.getElementById(id);};
var cv=$('cv'),c=cv.getContext('2d');
var W=800,H=480,FOV=Math.PI/2.3,RAYS=150;
var score,running,raf,last,bestAtStart,day,cash,rep,dayLeft,spawnT,servedToday,msg,msgT;
var px,py,ang,keys={},leftTouch=false,rightTouch=false,fwdTouch=false,backTouch=false;
var orders,active,pstate,sel,workLeft;
var GOODS=['玫瑰','茉莉','檀香','柑橘','薰衣草','海洋'];
var PRICES=[80,100,140,180,240];
var ST={ORDER:2,CHECK:3,SMELL:4,MIX:5,BOTTLE:6,CASH:7};
var STATIONS=[
  {type:2,wx:5,wy:0,x:5.5,y:.95,label:'接待顾客',rgb:[244,201,93]},
  {type:3,wx:0,wy:3,x:.95,y:3.5,label:'登记喜好',rgb:[125,211,252]},
  {type:4,wx:11,wy:3,x:10.95,y:3.5,label:'闻香选香',rgb:[192,132,252]},
  {type:5,wx:0,wy:8,x:.95,y:8.5,label:'调配香精',rgb:[163,230,53]},
  {type:6,wx:11,wy:8,x:10.95,y:8.5,label:'装瓶贴标',rgb:[56,189,248]},
  {type:7,wx:6,wy:11,x:6.5,y:10.95,label:'收银交付',rgb:[244,201,93]}
];
function hud(){ $('score').textContent=score; if(score>0)YG.best(ID,score); $('best').textContent=YG.best(ID)||'--'; $('extra').textContent='¥'+cash; }
function showMsg(t){ msg=t; msgT=2.4; }
function wallAt(x,y){
  if(x<0||y<0||x>=12||y>=12)return 1;
  if(x===0||y===0||x===11||y===11){
    for(var k=0;k<STATIONS.length;k++){var s=STATIONS[k];if(s.wx===x&&s.wy===y)return s.type;}
    return 1;
  }
  return 0;
}
function blocked(x,y){return wallAt(Math.floor(x-.22),Math.floor(y))||wallAt(Math.floor(x+.22),Math.floor(y))||wallAt(Math.floor(x),Math.floor(y-.22))||wallAt(Math.floor(x),Math.floor(y+.22));}
function spawnOrder(){orders.push({good:YG.randInt(GOODS.length),budget:PRICES[YG.randInt(PRICES.length)],patience:62,color:['#fca5a5','#93c5fd','#fcd34d','#c4b5fd'][YG.randInt(4)]});}
function near(){var bN=1.9,obj=null,d;for(var i=0;i<STATIONS.length;i++){var s=STATIONS[i];d=Math.hypot(px-s.x,py-s.y);if(d<bN){bN=d;obj=s;}}return obj;}
function accept(){if(!orders.length){showMsg('暂时没有顾客上门');YG.bad();return;}
  active=orders.shift();pstate='need-check';sel=0;workLeft=0;score+=5;
  showMsg('接待顾客：想要「'+GOODS[active.good]+'」香调，预算约 ¥'+active.budget);YG.good();hud();}
function act(){
  if(!running)return;var n=near();
  if(!n){showMsg('这里没有可操作的工位');YG.bad();return;}
  if(n.type===ST.ORDER){accept();return;}
  if(n.type===ST.CHECK){
    if(!active||pstate!=='need-check'){showMsg('先到接待台接客');YG.bad();return;}
    active.lvl=YG.randInt(PRICES.length);score+=4;sel=0;pstate='need-smell';
    showMsg('登记喜好：喜欢「'+GOODS[active.good]+'」，去闻香区挑选');YG.good();hud();return;
  }
  if(n.type===ST.SMELL){
    if(!active||pstate!=='need-smell'){showMsg('先登记顾客喜好');YG.bad();return;}
    sel=(sel+1)%GOODS.length;
    if(sel===active.good){pstate='need-mix';score+=8;showMsg('选好「'+GOODS[sel]+'」香基，去调配');YG.good();}
    else{showMsg('闻香「'+GOODS[sel]+'」（顾客要「'+GOODS[active.good]+'」）');YG.click();}
    hud();return;
  }
  if(n.type===ST.MIX){
    if(!active||pstate!=='need-mix'){showMsg('先选好香基');YG.bad();return;}
    workLeft=1.8;pstate='mixing';showMsg('调配香精中，等 2 秒');YG.good();return;
  }
  if(n.type===ST.BOTTLE){
    if(!active||pstate!=='need-bottle'){showMsg('先把香精调好');YG.bad();return;}
    pstate='need-cash';score+=8;showMsg('装瓶贴标完成，去收银交付');YG.good();hud();return;
  }
  if(n.type===ST.CASH){
    if(!active||pstate!=='need-cash'){showMsg('还没装瓶的香水可交付');YG.bad();return;}
    var fee=active.budget;cash+=fee;score+=45+(active.patience>25?15:0);rep=Math.min(100,rep+1);servedToday++;
    showMsg('交付「'+GOODS[active.good]+'」香水 +¥'+fee);YG.good();active=null;pstate='none';hud();return;
  }
}
function move(dt){
  var f=0,t=0;
  if(keys.fwd||fwdTouch)f+=1;if(keys.back||backTouch)f-=1;
  if(keys.right||rightTouch)t+=1;if(keys.left||leftTouch)t-=1;
  ang+=t*2.1*dt;
  var nx=px+Math.cos(ang)*f*3*dt,ny=py+Math.sin(ang)*f*3*dt;
  if(!blocked(nx,py))px=nx;if(!blocked(px,ny))py=ny;
}
function update(dt){
  orders.forEach(function(o){o.patience-=dt;});
  orders=orders.filter(function(o){if(o.patience<=0){rep=Math.max(0,rep-2);showMsg('顾客等不及走了，口碑 −2');YG.bad();return false;}return true;});
  if(pstate==='mixing'){workLeft-=dt;if(workLeft<=0){pstate='need-bottle';showMsg('香精调好了，去装瓶贴标');YG.good();}}
  if(active)active.patience-=dt*.4;
  if(active&&active.patience<=0){active=null;pstate='none';rep=Math.max(0,rep-2);showMsg('手上的顾客走了，口碑 −2');YG.bad();}
}
function endDay(){
  if(!running)return;
  score+=Math.round(rep*.4+cash*.01+servedToday*8);hud();
  if(day>=30){finish();return;}
  day++;cash=Math.max(0,cash-(120+day*6));dayLeft=55;servedToday=0;orders=[];active=null;pstate='none';
  showMsg('第 '+day+' 天：房租已付，继续营业');hud();
}
function finish(){
  if(!running)return;running=false;cancelAnimationFrame(raf);
  var isNew=score>bestAtStart;
  $('ovTitle').textContent=isNew?'🎉 新纪录！':'经营结束';
  $('ovText').textContent='30 天经营结束！最终得分 '+score+'，资金 ¥'+cash+'，口碑 '+rep+'。'+(isNew?' 刷新最佳！':'');
  $('ovAgain').textContent='再玩一次';$('overlay').classList.remove('hidden');YG.best(ID,score);hud();
}
function start(){
  $('overlay').classList.add('hidden');bestAtStart=YG.best(ID);score=0;running=true;
  day=1;cash=2000;rep=55;dayLeft=55;spawnT=1.5;servedToday=0;
  orders=[];active=null;pstate='none';sel=0;workLeft=0;
  px=6.5;py=6.5;ang=-Math.PI/2;keys={};leftTouch=rightTouch=fwdTouch=backTouch=false;msg='';msgT=0;hud();
  spawnOrder();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);
}
function tick(now){
  if(!running)return;var dt=Math.min(.05,(now-last)/1000);last=now;
  move(dt);update(dt);
  dayLeft-=dt;spawnT-=dt;if(msgT>0)msgT-=dt;
  if(spawnT<=0){spawnT=5+Math.random()*4;if(orders.length<4)spawnOrder();}
  if(dayLeft<=0)endDay();
  draw();raf=requestAnimationFrame(tick);
}
function cast(a){var dx=Math.cos(a),dy=Math.sin(a),d=0;for(var s=0;s<210;s++){d+=.04;var t=wallAt(Math.floor(px+dx*d),Math.floor(py+dy*d));if(t)return{d:d,type:t};}return{d:8.4,type:0};}
function stationColor(t){var s=null;for(var i=0;i<STATIONS.length;i++)if(STATIONS[i].type===t)s=STATIONS[i];return s?s.rgb:[34,197,94];}
function drawCustomers(){orders.forEach(function(o,i){var sx=300+(i%2)*200+Math.sin(performance.now()/700+i)*8,gy=330+Math.floor(i/2)*26,size=118;
  c.fillStyle='rgba(0,0,0,.32)';c.beginPath();c.ellipse(sx,gy+2,size*.3,size*.07,0,0,Math.PI*2);c.fill();
  c.fillStyle=o.color;c.fillRect(sx-size*.16,gy-size*.62,size*.32,size*.62);
  c.fillStyle='#ffe0b8';c.beginPath();c.arc(sx,gy-size*.72,size*.15,0,Math.PI*2);c.fill();
  c.fillStyle='#93c5fd';c.font='13px sans-serif';c.textAlign='center';c.fillText('👤 等位',sx,gy-size*.95);
  c.fillStyle=o.patience<16?'#f87171':'#86efac';c.fillRect(sx-size*.18,gy-size*1.04,size*.36*Math.max(0,Math.min(1,o.patience/62)),4);});}
function draw(){
  var i;c.fillStyle='#0a160f';c.fillRect(0,0,W,H/2);c.fillStyle='#14291b';c.fillRect(0,H/2,W,H/2);
  c.strokeStyle='rgba(74,222,128,.1)';c.lineWidth=1;
  for(i=1;i<=6;i++){c.beginPath();c.moveTo(0,240+180/i);c.stroke();}
  for(i=-5;i<=5;i++){c.beginPath();c.moveTo(400+i*26,240);c.lineTo(400+i*300,480);c.stroke();}
  for(i=0;i<RAYS;i++){var a=ang-FOV/2+(i/RAYS)*FOV,hit=cast(a);var h=Math.min(520,(250/Math.max(hit.d,.18))*1.05),shade=Math.max(.3,1-hit.d/9),col=stationColor(hit.type);
    c.fillStyle='rgb('+Math.round(col[0]*shade)+','+Math.round(col[1]*shade)+','+Math.round(col[2]*shade)+')';c.fillRect(i*(W/RAYS),240-h/2,W/RAYS+1,h);
    if(hit.type&&hit.type!==1&&h>30){c.fillStyle='rgba(8,24,16,.55)';c.fillRect(i*(W/RAYS),240-h*.3,W/RAYS+1,h*.18);}}
  drawCustomers();
  c.fillStyle='rgba(4,20,12,.85)';c.fillRect(0,0,W,34);c.fillStyle='#a3e635';c.font='bold 14px sans-serif';c.textAlign='left';c.textBaseline='middle';
  c.fillText('第 '+day+'/30 天',12,17);c.fillText('剩余 '+Math.max(0,Math.ceil(dayLeft))+'s',104,17);
  c.fillStyle='#86efac';c.fillText('口碑 '+rep,196,17);c.fillText('等位 '+orders.length,282,17);
  c.fillText('交付 '+servedToday,364,17);c.fillStyle='#f4c95d';c.fillText('现金 ¥'+cash,452,17);
  var st='';
  if(active){
    st=pstate==='need-check'?'去登记台登记':pstate==='need-smell'?('闻香选「'+GOODS[active.good]+'」')
      :pstate==='need-mix'?'去调配香精':pstate==='mixing'?('调配中 '+Math.ceil(workLeft)+'s'):pstate==='need-bottle'?'去装瓶贴标':pstate==='need-cash'?'去收银交付':'继续服务';
  } else if(pstate==='mixing'){st='调配中 '+Math.ceil(workLeft)+'s';}
  if(st){c.fillStyle='rgba(4,20,12,.9)';c.fillRect(12,42,560,26);c.fillStyle='#a3e635';c.font='bold 14px sans-serif';c.textAlign='left';c.fillText('手上的单：'+st,20,59);}
  var nn=near(),hint='';
  if(nn&&running){hint='E '+nn.label;c.font='bold 16px sans-serif';c.textAlign='center';var tw=c.measureText(hint).width+26;
    c.fillStyle='rgba(4,20,12,.9)';c.fillRect(W/2-tw/2,440,tw,30);c.fillStyle='#a3e635';c.fillText(hint,W/2,455);}
  if(msgT>0){c.fillStyle='rgba(4,20,12,.9)';c.fillRect(120,78,560,34);c.fillStyle='#f4c95d';c.font='bold 14px sans-serif';c.textAlign='center';c.fillText(msg,400,95);}
}
function bindHold(id,key){var el=$(id);if(!el)return;el.addEventListener('pointerdown',function(e){keys[key]=true;e.preventDefault();});['pointerup','pointercancel','pointerleave'].forEach(function(ev){el.addEventListener(ev,function(){keys[key]=false;});});}
bindHold('mLeft','left');bindHold('mRight','right');bindHold('mFwd','fwd');bindHold('mBack','back');
$('mAct').addEventListener('click',function(){YG.click();act();});
$('mDay').addEventListener('click',function(){YG.click();endDay();});
window.addEventListener('keydown',function(e){var k=e.key.toLowerCase();
  if(k==='w'||k==='arrowup'){keys.fwd=true;e.preventDefault();}
  else if(k==='s'||k==='arrowdown'){keys.back=true;e.preventDefault();}
  else if(k==='a'||k==='arrowleft'){keys.left=true;e.preventDefault();}
  else if(k==='d'||k==='arrowright'){keys.right=true;e.preventDefault();}
  else if(k==='e'||k===' '){act();e.preventDefault();}
  else if(k==='n'){endDay();e.preventDefault();}});
window.addEventListener('keyup',function(e){var k=e.key.toLowerCase();
  if(k==='w'||k==='arrowup')keys.fwd=false;else if(k==='s'||k==='arrowdown')keys.back=false;
  else if(k==='a'||k==='arrowleft')keys.left=false;else if(k==='d'||k==='arrowright')keys.right=false;});
$('newBtn').addEventListener('click',function(){YG.click();start();});
$('ovAgain').addEventListener('click',function(){YG.click();start();});
cash=2000;rep=55;day=1;dayLeft=55;servedToday=0;orders=[];active=null;pstate='none';px=6.5;py=6.5;ang=-Math.PI/2;msg='';msgT=0;hud();draw();
})();
