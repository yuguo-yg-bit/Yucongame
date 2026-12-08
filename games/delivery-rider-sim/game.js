(function () {
  'use strict';
  var ID = 'delivery-rider-sim';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 800, H = 480;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0, T = 0;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
  }
  function addScore(n) { score = Math.max(0, score + n); hud(); }
  function setExtra(v) { $('extra').textContent = v; }
  function finish(title, text) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '游戏结束');
    $('ovText').textContent = (text || '') + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
    if (typeof onFinish === 'function') onFinish();
  }
  function pxy(e) {
    var r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
  }
  // ===== 游戏逻辑 =====

  var W8=800,H8=480,FOV=Math.PI/2.3,RAYS=150;
  var px,py,ang,keys={},day,cash,rep,dayLeft,spawnT,delivered,msg,msgT,orders,active,pstate;
  var ST={REST:2,CUSTA:3,CUSTB:4,CUSTC:5,CHARGE:6};
  var DISH=['🍜','🍔','🍣','🍕','🧋','🍗','🥗','🍰'];
  function hud2(){setExtra('¥'+cash);}
  function showMsg(t){msg=t;msgT=2.4;}
  function wallAt(x,y){
    if(x<0||y<0||x>=12||y>=12)return 1;
    if(x===0||y===0||x===11||y===11){
      if(y===0&&(x===4||x===5))return ST.REST;
      if(x===11&&(y===3||y===4))return ST.CUSTA;
      if(y===11&&(x===3||x===4))return ST.CUSTB;
      if(x===0&&(y===7||y===8))return ST.CUSTC;
      if(y===0&&(x===8||x===9))return ST.CHARGE;
      return 1;
    }
    return 0;
  }
  function blocked(x,y){
    return wallAt(Math.floor(x-.22),Math.floor(y))||wallAt(Math.floor(x+.22),Math.floor(y))||
      wallAt(Math.floor(x),Math.floor(y-.22))||wallAt(Math.floor(x),Math.floor(y+.22));
  }
  function spawnOrder(){
    var d=DISH[YG.randInt(DISH.length)],cust=[ST.CUSTA,ST.CUSTB,ST.CUSTC][YG.randInt(3)];
    orders.push({dish:d,cust:cust,patience:70,color:['#fca5a5','#93c5fd','#fcd34d'][YG.randInt(3)]});
  }
  function custName(t){return t===ST.CUSTA?'东街':t===ST.CUSTB?'南巷':'西城';}
  function near(){
    var cands=[{t:ST.REST,x:4.5,y:.95},{t:ST.CUSTA,x:10.95,y:3.5},{t:ST.CUSTB,x:3.5,y:10.95},
      {t:ST.CUSTC,x:.95,y:7.5},{t:ST.CHARGE,x:8.5,y:.95}];
    var best=1.9,obj=null;
    for(var i=0;i<cands.length;i++){var d=Math.hypot(px-cands[i].x,py-cands[i].y);if(d<best){best=d;obj=cands[i];}}
    return obj;
  }
  function act(){
    if(!running)return;
    var n=near();if(!n){showMsg('这里没有可操作的站点');YG.bad();return;}
    if(n.t===ST.REST){
      if(active&&active.pstate==='carry'){showMsg('餐已在手，快去送');YG.click();return;}
      if(!orders.length){showMsg('暂时没有新订单');YG.bad();return;}
      active=orders.shift();active.pstate='carry';addScore(5);
      showMsg('取到 '+active.dish+'，送往'+custName(active.cust));YG.good();hud2();return;
    }
    if(active&&active.pstate==='carry'&&n.t===active.cust){
      var fee=40+YG.randInt(30);cash+=fee;delivered++;addScore(45+(active.patience>25?20:0));
      rep=Math.min(100,rep+1);showMsg('送达 '+custName(active.cust)+' +¥'+fee);YG.good();
      active=null;hud2();return;
    }
    if(n.t===ST.CHARGE){
      if(cash<40){showMsg('资金不足，无法充电');YG.bad();return;}
      cash-=40;dayLeft=Math.min(75,dayLeft+18);showMsg('充电 +18s −¥40');YG.good();hud2();return;
    }
    showMsg('不是这一单的目的地，去'+custName(active?active.cust:ST.CUSTA));YG.bad();
  }
  function move(dt){
    var f=0,t=0;if(keys.fwd)f+=1;if(keys.back)f-=1;if(keys.right)t+=1;if(keys.left)t-=1;
    ang+=t*2*dt;
    var nx=px+Math.cos(ang)*f*3.2*dt,ny=py+Math.sin(ang)*f*3.2*dt;
    if(!blocked(nx,py))px=nx;if(!blocked(px,ny))py=ny;
  }
  function update(dt){
    if(!running)return;
    move(dt);
    orders.forEach(function(o){o.patience-=dt;});
    orders=orders.filter(function(o){if(o.patience<=0){rep=Math.max(0,rep-2);showMsg('订单超时，口碑 −2');YG.bad();return false;}return true;});
    if(active)active.patience-=dt*.4;
    if(active&&active.patience<=0){active=null;rep=Math.max(0,rep-2);showMsg('手上的单超时了，口碑 −2');YG.bad();}
    if(msgT>0)msgT-=dt;
    dayLeft-=dt;spawnT-=dt;
    if(spawnT<=0){spawnT=7+Math.random()*4;if(orders.length<4)spawnOrder();}
    if(dayLeft<=0)endDay();
  }
  function endDay(){
    if(!running)return;
    addScore(Math.round(rep*.4+cash*.01+delivered*8));
    if(day>=30){finish('经营结束','30 天骑手生涯结束！资金 ¥'+cash+'，口碑 '+rep+'，共送达 '+delivered+' 单');return;}
    day++;cash=Math.max(0,cash-(60+day*4));dayLeft=60;delivered=0;orders=[];active=null;
    showMsg('第 '+day+' 天：租车费已付，继续接单');hud2();
  }
  function onFinish(){}
  function reset(){
    W=800;H=480;day=1;cash=1800;rep=55;dayLeft=60;spawnT=1.5;delivered=0;
    orders=[];active=null;px=6.5;py=6.5;ang=-Math.PI/2;keys={};msg='';msgT=0;
    spawnOrder();spawnOrder();hud2();
  }
  function cast(a){var dx=Math.cos(a),dy=Math.sin(a),d=0;
    for(var s=0;s<210;s++){d+=.04;var t=wallAt(Math.floor(px+dx*d),Math.floor(py+dy*d));if(t)return {d:d,type:t};}
    return {d:8.4,type:0};}
  function stColor(t){if(t===ST.REST)return [244,201,93];if(t===ST.CUSTA)return [248,113,113];
    if(t===ST.CUSTB)return [56,189,248];if(t===ST.CUSTC)return [192,132,252];if(t===ST.CHARGE)return [163,230,53];return [34,197,94];}
  function draw(){
    var i;
    c.fillStyle='#0a160f';c.fillRect(0,0,800,240);
    c.fillStyle='#14291b';c.fillRect(0,240,800,240);
    c.strokeStyle='rgba(74,222,128,.1)';c.lineWidth=1;
    for(i=1;i<=6;i++){c.beginPath();c.moveTo(0,240+180/i);c.stroke();}
    for(i=-5;i<=5;i++){c.beginPath();c.moveTo(400+i*26,240);c.lineTo(400+i*300,480);c.stroke();}
    for(i=0;i<RAYS;i++){
      var a=ang-FOV/2+(i/RAYS)*FOV,hit=cast(a),h=Math.min(520,(250/Math.max(hit.d,.18))*1.05),sh=Math.max(.3,1-hit.d/9),col=stColor(hit.type);
      c.fillStyle='rgb('+Math.round(col[0]*sh)+','+Math.round(col[1]*sh)+','+Math.round(col[2]*sh)+')';
      c.fillRect(i*(800/RAYS),240-h/2,800/RAYS+1,h);
      if(hit.type&&hit.type!==1&&h>30){c.fillStyle='rgba(8,24,16,.55)';c.fillRect(i*(800/RAYS),240-h*.3,800/RAYS+1,h*.18);}
    }
    orders.forEach(function(o,i){var sx=300+(i%2)*200,yy=330+Math.floor(i/2)*26;
      c.fillStyle=o.color;c.fillRect(sx-30,yy-60,60,60);
      c.fillStyle='#ffe0b8';c.beginPath();c.arc(sx,yy-72,18,0,Math.PI*2);c.fill();
      c.fillStyle='#f4c95d';c.font='bold 13px sans-serif';c.textAlign='center';c.fillText('🛵 '+o.dish,sx,yy-92);
      c.fillStyle=o.patience<20?'#f87171':'#86efac';c.fillRect(sx-32,yy-100,64*Math.max(0,Math.min(1,o.patience/70)),4);});
    c.fillStyle='rgba(4,20,12,.85)';c.fillRect(0,0,800,34);
    c.fillStyle='#a3e635';c.font='bold 14px sans-serif';c.textAlign='left';c.textBaseline='middle';
    c.fillText('第 '+day+'/30 天',12,17);c.fillText('剩余 '+Math.max(0,Math.ceil(dayLeft))+'s',104,17);
    c.fillStyle='#86efac';c.fillText('口碑 '+rep,200,17);c.fillText('待送 '+orders.length,286,17);
    c.fillText('送达 '+delivered,364,17);c.fillStyle='#f4c95d';c.fillText('现金 ¥'+cash,450,17);
    if(active){c.fillStyle='rgba(4,20,12,.9)';c.fillRect(12,42,520,26);
      c.fillStyle='#a3e635';c.font='bold 14px sans-serif';c.fillText('手上的餐：'+active.dish+' → '+custName(active.cust),20,55);}
    var n=near(),hint='';
    if(n&&running){hint=n.t===ST.REST?'E 接单/取餐':n.t===ST.CHARGE?'E 充电':'E 送达';
      c.font='bold 16px sans-serif';c.textAlign='center';
      var tw=c.measureText(hint).width+26;c.fillStyle='rgba(4,20,12,.9)';c.fillRect(400-tw/2,440,tw,30);
      c.fillStyle='#a3e635';c.fillText(hint,400,455);}
    if(msgT>0){c.fillStyle='rgba(4,20,12,.9)';c.fillRect(170,78,460,34);c.fillStyle='#f4c95d';
      c.font='bold 14px sans-serif';c.textAlign='center';c.fillText(msg,400,95);}
  }
  function bind(){
    var btns=[['mLeft','left'],['mRight','right'],['mFwd','fwd'],['mBack','back']];
    btns.forEach(function(o){var el=$(o[0]);
      el.addEventListener('pointerdown',function(e){keys[o[1]]=true;e.preventDefault();});
      ['pointerup','pointercancel','pointerleave'].forEach(function(ev){el.addEventListener(ev,function(){keys[o[1]]=false;});});});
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
  }

  // ===== /游戏逻辑 =====
  function frame(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now; T += dt;
    update(dt); draw();
    raf = requestAnimationFrame(frame);
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; T = 0;
    reset(); hud();
    last = performance.now(); cancelAnimationFrame(raf);
    raf = requestAnimationFrame(frame);
    if (typeof onStart === 'function') onStart();
  }
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  if (typeof bind === 'function') bind();
  reset(); hud(); draw();
})();
