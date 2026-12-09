(function () {
  'use strict';
  var ID = 'meteor-miner';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 440;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0, T = 0;
  var keys = {};
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
    if (typeof getExtra === 'function') $('extra').textContent = getExtra();
  }
  function addScore(n) { score = Math.max(0, score + n); hud(); }
  function setExtra(v) { $('extra').textContent = v; }
  function finish(title, text) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf);
    var isNew = score > bestAtStart;
    $('ovTitle').textContent = isNew ? '🎉 新纪录！' : (title || '游戏结束');
    $('ovText').textContent = (text || '') + '　得分 ' + score + (isNew ? '　刷新最佳！' : '');
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
    if (typeof onFinish === 'function') onFinish();
  }
  function pxy(e) { var r = cxvRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; }
  function cxvRect() { return cv.getBoundingClientRect(); }
  function frame(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now; T += dt;
    if (typeof update === 'function') update(dt);
    if (typeof draw === 'function') draw();
    raf = requestAnimationFrame(frame);
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; T = 0; keys = {};
    if (typeof reset === 'function') reset();
    hud();
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
    if (typeof onStart === 'function') onStart();
  }
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  window.addEventListener('keydown', function (e) { if (typeof onKey === 'function') onKey(e); });
  window.addEventListener('keyup', function (e) { if (typeof onKeyUp === 'function') onKeyUp(e); });
  cv.addEventListener('pointerdown', function (e) { if (typeof onDown === 'function') onDown(pxy(e), e); e.preventDefault(); });
  cv.addEventListener('pointermove', function (e) { if (typeof onMove === 'function') onMove(pxy(e), e, e.buttons); });
  window.addEventListener('pointerup', function (e) { if (typeof onUp === 'function') onUp(e); });
  
  var ang, dir, hook, state, gold, target, timeLeft, caught;
  var ITEMS=[{ic:'🪨',w:8,v:12},{ic:'🥇',w:12,v:60},{ic:'💎',w:9,v:100},{ic:'🧨',w:11,v:-40}];
  function reset(){ ang=Math.PI/2; dir=1; hook=0; state='swing'; gold=0; target=300; timeLeft=60; spawn(); }
  function spawn(){ var i=YG.randInt(ITEMS.length); caught={x:40+Math.random()*(W-80),y:75+Math.random()*150,item:ITEMS[i]}; }
  function getExtra(){ return '¥'+gold; }
  function fire(){ if(state==='swing'){state='out';hook=0;YG.click();} }
  function onKey(e){ if(e.key===' '||e.key==='enter'){fire();e.preventDefault();} }
  function onDown(){ fire(); }
  function tip(reach){ return { x:W/2+Math.cos(ang)*reach, y:26+Math.sin(ang)*reach }; }
  function update(dt){
    timeLeft-=dt;
    if(state==='swing'){ ang+=dir*1.5*dt; if(ang>=Math.PI/2+.9||ang<=Math.PI/2-.9)dir*=-1; }
    else if(state==='out'){
      hook+=dt*2.2;
      var t=tip(140+hook*60);
      if(hook>=1 || (caught && Math.hypot(t.x-caught.x,t.y-caught.y)<24)){ state='back'; resolve(); }
    } else if(state==='back'){ hook-=dt*1.9; if(hook<=0){hook=0;state='swing';spawn();} }
    if(timeLeft<=0){timeLeft=0;finish(gold>=target?'挖矿达标':'目标未达','收获 ¥'+gold);}
  }
  function resolve(){
    var t=tip(140+hook*60);
    if(caught && Math.hypot(t.x-caught.x,t.y-caught.y)<44){
      var v=caught.item.v; gold=Math.max(0,gold+v); addScore(v>0?v:0);
      if(v<0)YG.bad(); else YG.good();
      caught=null;
    }
  }
  function draw(){
    c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
    c.fillStyle='rgba(74,222,128,.04)'; c.fillRect(0,0,W,H-30);
    c.fillStyle='#3f3f46'; c.fillRect(0,0,W,26);
    c.fillStyle='#a3e635'; c.beginPath(); c.arc(W/2,26,10,0,Math.PI*2); c.fill();
    var reach=state==='swing'?140:(140+hook*60);
    var t=tip(reach);
    c.strokeStyle='#94a3b8';c.lineWidth=3;c.beginPath();c.moveTo(W/2,26);c.lineTo(t.x,t.y);c.stroke();
    c.strokeStyle='#e2e8f0';c.lineWidth=2;c.beginPath();
    c.moveTo(t.x-9,t.y);c.lineTo(t.x+9,t.y);c.stroke();
    if(caught){c.font='26px sans-serif';c.textAlign='center';c.fillText(caught.item.ic,caught.x,caught.y);}
    c.fillStyle='rgba(4,20,12,.9)';c.fillRect(0,H-30,W,30);
    c.fillStyle='#a3e635';c.font='bold 13px sans-serif';c.textAlign='left';
    c.fillText('空格/点击 放钩爪 · 目标 ¥'+target+' · 计时 '+Math.ceil(timeLeft)+'s',10,H-10);
  }

  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
