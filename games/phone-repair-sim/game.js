(function () {
  'use strict';
  var ID = 'phone-repair-sim';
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

  var W8=800,H8=480,px,py,keys={},day,cash,rep,dayLeft,spawnT,served,msg,msgT,queue,active,stage;
  var MODELS=['📱','📲','☎️'],ISSUES=['黑屏','电池','进水','卡顿','摄像头'];
  var STATIONS=[
    {id:'reception',name:'接待台',x:110,y:90,color:'#f4c95d'},
    {id:'check',name:'检测台',x:400,y:90,color:'#60a5fa'},
    {id:'repair',name:'维修台',x:690,y:90,color:'#c084fc'},
    {id:'parts',name:'配件柜',x:690,y:390,color:'#f472b6'},
    {id:'counter',name:'收银台',x:110,y:390,color:'#a3e635'}
  ];
  function hud2(){setExtra('¥'+cash);}
  function showMsg(t){msg=t;msgT=2.4;}
  function spawnClient(){var m=MODELS[YG.randInt(MODELS.length)],is=ISSUES[YG.randInt(ISSUES.length)];
    queue.push({model:m,issue:is,patience:72,color:['#fca5a5','#93c5fd','#fcd34d','#c4b5fd'][YG.randInt(4)],part:false});}
  function near(){var best=68,obj=null;
    for(var i=0;i<STATIONS.length;i++){var d=Math.hypot(px-STATIONS[i].x,py-STATIONS[i].y);if(d<best){best=d;obj=STATIONS[i];}}return obj;}
  function act(){
    if(!running)return;var s=near();if(!s){showMsg('走到工位旁再按交互');YG.bad();return;}
    if(s.id==='reception'){
      if(active){showMsg('手上还有一台机器');YG.bad();return;}
      if(!queue.length){showMsg('暂时没有客人');YG.bad();return;}
      active=queue.shift();stage='toCheck';active.part=false;addScore(5);
      showMsg('接待 '+active.model+'（'+active.issue+'），去检测台');YG.good();hud2();return;}
    if(s.id==='check'){
      if(!active||stage!=='toCheck'){showMsg(active?'还没到检测环节':'先在接待台接机');YG.bad();return;}
      stage='toParts';addScore(6);showMsg('检测完成：'+active.issue+'，去配件柜取件');YG.good();return;}
    if(s.id==='parts'){
      if(!active||stage!=='toParts'){showMsg('先检测再来取配件');YG.bad();return;}
      active.part=true;stage='toRepair';addScore(6);showMsg('拿到配件，去维修台开工');YG.good();return;}
    if(s.id==='repair'){
      if(!active||stage!=='toRepair'){showMsg(active?'还没到维修环节':'先接待再检测');YG.bad();return;}
      stage='repairing';repairLeft=3;showMsg('维修中，等 3 秒');YG.good();return;}
    if(s.id==='counter'){
      if(!active||stage!=='toCounter'){showMsg('修好后再来收银');YG.bad();return;}
      var fee=60+YG.randInt(40);cash+=fee;served++;addScore(48+(active.patience>25?20:0));
      rep=Math.min(100,rep+1);showMsg('交付 '+active.model+' +¥'+fee);YG.good();
      active=null;stage='none';hud2();return;}
  }
  var repairLeft=0;
  function update(dt){
    if(!running)return;move(dt);
    queue.forEach(function(q){q.patience-=dt;});
    queue=queue.filter(function(q){if(q.patience<=0){rep=Math.max(0,rep-2);showMsg('客人等不及走了，口碑 −2');YG.bad();return false;}return true;});
    if(stage==='repairing'){repairLeft-=dt;if(repairLeft<=0){stage='toCounter';showMsg('修好了，去收银台交付');YG.good();}}
    if(active)active.patience-=dt*.35;
    if(active&&active.patience<=0){active=null;stage='none';rep=Math.max(0,rep-2);showMsg('客人等太久走了，口碑 −2');YG.bad();}
    if(msgT>0)msgT-=dt;
    dayLeft-=dt;spawnT-=dt;
    if(spawnT<=0){spawnT=7+Math.random()*4;if(queue.length<4)spawnClient();}
    if(dayLeft<=0)endDay();
  }
  function move(dt){var dx=0,dy=0;
    if(keys.left)dx-=1;if(keys.right)dx+=1;if(keys.up)dy-=1;if(keys.down)dy+=1;
    if(dx&&dy){dx*=.707;dy*=.707;}
    px=Math.max(28,Math.min(772,px+dx*215*dt));py=Math.max(28,Math.min(452,py+dy*215*dt));}
  function endDay(){
    if(!running)return;addScore(Math.round(rep*.4+cash*.01+served*8));
    if(day>=30){finish('经营结束','30 天经营结束！资金 ¥'+cash+'，口碑 '+rep+'，共维修 '+served+' 台');return;}
    day++;cash=Math.max(0,cash-(110+day*6));dayLeft=60;served=0;queue=[];active=null;stage='none';
    showMsg('第 '+day+' 天：房租已付，继续营业');hud2();}
  function onFinish(){}
  function stageLabel(){
    if(stage==='toCheck')return '去检测台';
    if(stage==='toParts')return '去配件柜';
    if(stage==='toRepair')return '去维修台';
    if(stage==='repairing')return '维修中 '+Math.max(0,Math.ceil(repairLeft))+'s';
    if(stage==='toCounter')return '去收银台交付';return '待接机';}
  function reset(){
    day=1;cash=2000;rep=55;dayLeft=60;spawnT=1.5;served=0;queue=[];active=null;stage='none';
    px=400;py=250;keys={};msg='';msgT=0;repairLeft=0;spawnClient();spawnClient();hud2();}
  function draw(){
    c.fillStyle='#0a1a12';c.fillRect(0,0,800,480);
    c.strokeStyle='rgba(74,222,128,.1)';c.lineWidth=1;
    for(var g=0;g<800;g+=40){c.beginPath();c.moveTo(g,0);c.lineTo(g,480);c.stroke();}
    for(var g2=0;g2<480;g2+=40){c.beginPath();c.moveTo(0,g2);c.lineTo(800,g2);c.stroke();}
    STATIONS.forEach(function(s){
      c.fillStyle='rgba(255,255,255,.04)';c.fillRect(s.x-52,s.y-30,104,60);
      c.strokeStyle=s.color;c.lineWidth=2;c.strokeRect(s.x-52,s.y-30,104,60);
      c.fillStyle=s.color;c.font='bold 13px sans-serif';c.textAlign='center';c.fillText(s.name,s.x,s.y+4);});
    queue.forEach(function(q,i){var qx=430+i*62,qy=428;
      c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(qx,qy+2,20,5,0,0,Math.PI*2);c.fill();
      c.fillStyle=q.color;c.fillRect(qx-13,qy-38,26,38);
      c.fillStyle='#ffe0b8';c.beginPath();c.arc(qx,qy-46,11,0,Math.PI*2);c.fill();
      c.fillStyle='#f4c95d';c.font='bold 12px sans-serif';c.fillText(q.model,qx,qy-62);
      c.fillStyle=q.patience<20?'#f87171':'#86efac';c.fillRect(qx-15,qy-70,30*Math.max(0,Math.min(1,q.patience/72)),3);});
    c.fillStyle='#a3e635';c.beginPath();c.arc(px,py,14,0,Math.PI*2);c.fill();
    c.fillStyle='#eafff2';c.font='bold 11px sans-serif';c.fillText('🧑‍🔧',px,py+4);
    var n=near();
    if(n&&running){c.strokeStyle='#a3e635';c.lineWidth=2;c.strokeRect(n.x-56,n.y-34,112,68);
      c.fillStyle='#a3e635';c.font='bold 13px sans-serif';c.textAlign='center';
      var hint='E 交互 · '+n.name;c.fillText(hint,n.x,n.y-42);}
    c.fillStyle='rgba(4,20,12,.85)';c.fillRect(0,0,800,32);
    c.fillStyle='#a3e635';c.font='bold 13px sans-serif';c.textAlign='left';c.textBaseline='middle';
    c.fillText('第 '+day+'/30 天',12,16);c.fillText('剩余 '+Math.max(0,Math.ceil(dayLeft))+'s',96,16);
    c.fillStyle='#86efac';c.fillText('口碑 '+rep,186,16);c.fillText('排队 '+queue.length,260,16);
    c.fillText('交付 '+served,332,16);c.fillStyle='#f4c95d';c.fillText('现金 ¥'+cash,404,16);
    if(active){c.fillStyle='rgba(4,20,12,.9)';c.fillRect(12,40,470,26);
      c.fillStyle='#a3e635';c.font='bold 13px sans-serif';c.fillText('在手：'+active.model+' '+active.issue+' → '+stageLabel(),20,53);}
    if(msgT>0){c.fillStyle='rgba(4,20,12,.9)';c.fillRect(230,76,400,32);c.fillStyle='#f4c95d';
      c.font='bold 13px sans-serif';c.textAlign='center';c.fillText(msg,430,92);}
  }
  function bind(){
    var btns=[['mLeft','left'],['mRight','right'],['mFwd','up'],['mBack','down']];
    btns.forEach(function(o){var el=$(o[0]);if(!el)return;
      el.addEventListener('pointerdown',function(e){keys[o[1]]=true;e.preventDefault();});
      ['pointerup','pointercancel','pointerleave'].forEach(function(ev){el.addEventListener(ev,function(){keys[o[1]]=false;});});});
    if($('mAct'))$('mAct').addEventListener('click',function(){YG.click();act();});
    if($('mDay'))$('mDay').addEventListener('click',function(){YG.click();endDay();});
    window.addEventListener('keydown',function(e){var k=e.key.toLowerCase();
      if(k==='w'||k==='arrowup'){keys.up=true;e.preventDefault();}
      else if(k==='s'||k==='arrowdown'){keys.down=true;e.preventDefault();}
      else if(k==='a'||k==='arrowleft'){keys.left=true;e.preventDefault();}
      else if(k==='d'||k==='arrowright'){keys.right=true;e.preventDefault();}
      else if(k==='e'||k===' '){act();e.preventDefault();}
      else if(k==='n'){endDay();e.preventDefault();}});
    window.addEventListener('keyup',function(e){var k=e.key.toLowerCase();
      if(k==='w'||k==='arrowup')keys.up=false;else if(k==='s'||k==='arrowdown')keys.down=false;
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
