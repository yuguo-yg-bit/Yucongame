(function () {
  'use strict';
  var ID = 'slingshot';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 680, H = 460;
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
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
    if (typeof onFinish === 'function') onFinish();
  }
  function pxy(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; }

  var ox=90, oy=372, angle=-0.5, power=400, aiming=false;
  var stone=null, wind=0, tx=0, ty=0, ammo=10;
  function reset(){ ammo=10; angle=-0.5; power=400; stone=null; aiming=false; newTarget(); }
  function newTarget(){ tx=380+YG.randInt(250); ty=110+YG.randInt(180); wind=(Math.random()*2-1)*70; }
  function updateAim(p){ var dx=p.x-ox, dy=p.y-oy, len=Math.hypot(dx,dy)||1; angle=Math.atan2(-dy,-dx); power=Math.min(520,Math.max(90,len*1.7)); }
  function launch(){ if(!running||stone||ammo<=0)return; stone={x:ox,y:oy,vx:Math.cos(angle)*power,vy:Math.sin(angle)*power}; ammo--; hud(); YG.click(); }
  function onDown(p){ if(!running||stone||ammo<=0)return; aiming=true; updateAim(p); }
  function onMove(p){ if(aiming) updateAim(p); }
  function onUp(){ if(aiming){ aiming=false; launch(); } }
  function onKey(e){
    if(!running)return;
    if(e.key==='ArrowLeft'){angle-=0.04;e.preventDefault();}
    else if(e.key==='ArrowRight'){angle+=0.04;e.preventDefault();}
    else if(e.key==='ArrowUp'){power=Math.min(520,power+12);e.preventDefault();}
    else if(e.key==='ArrowDown'){power=Math.max(90,power-12);e.preventDefault();}
    else if(e.key===' '){launch();e.preventDefault();}
  }
  function getExtra(){ return ammo; }
  function update(dt){
    if(!stone)return;
    stone.vy+=200*dt; stone.vx+=wind*dt; stone.x+=stone.vx*dt; stone.y+=stone.vy*dt;
    var d=Math.hypot(stone.x-tx,stone.y-ty);
    if(d<18){addScore(100);YG.good();stone=null;newTarget();checkEnd();}
    else if(d<32){addScore(50);YG.good();stone=null;newTarget();checkEnd();}
    else if(d<48){addScore(20);YG.click();stone=null;newTarget();checkEnd();}
    else if(stone.y>H+30||stone.x>W+30||stone.x<-30){stone=null;checkEnd();}
  }
  function checkEnd(){ if(ammo<=0&&!stone) finish('射击结束','共投出 10 发石子'); }
  function draw(){
    c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
    c.fillStyle='rgba(74,222,128,.06)'; for(var g=0;g<W;g+=40)c.fillRect(g,0,1,H);
    c.fillStyle='#8fae9e'; c.font='13px sans-serif'; c.textAlign='left';
    c.fillText('风: '+(wind>0?'→':'←')+' '+Math.abs(wind|0),14,24);
    var rings=[[48,'#1e3a5f'],[32,'#166534'],[18,'#7f1d1d'],[7,'#b45309']];
    rings.forEach(function(r){ c.fillStyle=r[1]; c.beginPath(); c.arc(tx,ty,r[0],0,Math.PI*2); c.fill(); });
    c.strokeStyle='#a3e635'; c.lineWidth=4; c.beginPath(); c.moveTo(ox,oy); c.lineTo(ox-14,oy-22); c.moveTo(ox,oy); c.lineTo(ox+14,oy-22); c.stroke();
    if(aiming){ c.strokeStyle='rgba(163,230,53,.5)'; c.setLineDash([4,4]); c.beginPath(); c.moveTo(ox,oy); c.lineTo(ox+Math.cos(angle)*76,oy+Math.sin(angle)*76); c.stroke(); c.setLineDash([]); }
    if(stone){ c.fillStyle='#fff'; c.beginPath(); c.arc(stone.x,stone.y,6,0,Math.PI*2); c.fill(); }
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,H-26,W,26);
    c.fillStyle='#a3e635'; c.font='bold 13px sans-serif'; c.fillText('石子 '+ammo+' · 拖拽蓄力松开发射 / 方向键调角度力度 + 空格',10,H-8);
  }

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
  cv.addEventListener('pointerdown', function (e) { if (typeof onDown === 'function') onDown(pxy(e), e); });
  cv.addEventListener('pointermove', function (e) { if (typeof onMove === 'function') onMove(pxy(e), e); });
  window.addEventListener('pointerup', function (e) { if (typeof onUp === 'function') onUp(null, e); e && e.preventDefault && 0; });
  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
