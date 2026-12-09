(function () {
  'use strict';
  var ID = 'bee-hive';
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
  
  var bx,by,carry,flowers,wasps,honey,lives,timeLeft,dirx,diry;
  function reset(){
    bx=80;by=H/2;carry=0;honey=0;lives=3;timeLeft=60;dirx=0;diry=0;
    flowers=[];for(var i=0;i<4;i++)flowers.push({x:200+Math.random()*(W-240),y:50+Math.random()*(H-100),n:3});
    wasps=[];for(var i=0;i<2;i++)wasps.push({x:300+Math.random()*200,y:80+Math.random()*260,vx:(Math.random()-.5)*80,vy:(Math.random()-.5)*70});
  }
  function getExtra(){return honey;}
  function onKey(e){
    var k=e.key.toLowerCase();
    if(k==='a'||k==='arrowleft')dirx=-1;else if(k==='d'||k==='arrowright')dirx=1;
    else if(k==='w'||k==='arrowup')diry=-1;else if(k==='s'||k==='arrowdown')diry=1;
  }
  function onKeyUp(e){var k=e.key.toLowerCase();if((k==='a'||k==='arrowleft'||k==='d'||k==='arrowright'))dirx=0;if((k==='w'||k==='arrowup'||k==='s'||k==='arrowdown'))diry=0;}
  function onDown(p){bx=p.x;by=p.y;}
  function onMove(p,p2,btn){if(btn){bx=p.x;by=p.y;}}
  function update(dt){
    timeLeft-=dt;
    bx+=dirx*170*dt;by+=diry*170*dt;bx=Math.max(14,Math.min(W-14,bx));by=Math.max(14,Math.min(H-14,by));
    flowers.forEach(function(f){
      if(f.n>0&&!carry&&Math.hypot(bx-f.x,by-f.y)<22){f.n--;carry=1;YG.good();}
    });
    if(carry&&bx<58){carry=0;honey++;addScore(60);YG.good();}
    wasps.forEach(function(w){
      w.x+=w.vx*dt;w.y+=w.vy*dt;
      if(w.x<180||w.x>W-20)w.vx*=-1;if(w.y<30||w.y>H-30)w.vy*=-1;
      if(Math.hypot(bx-w.x,by-w.y)<22){lives--;YG.bad();bx=80;by=H/2;carry=0;
        if(lives<=0){finish('被马蜂蜇退','采蜜 '+honey+' 趟');}}
    });
    if(timeLeft<=0){timeLeft=0;finish('收工','采蜜 '+honey+' 趟');}
  }
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.fillStyle='rgba(74,222,128,.04)';c.fillRect(0,0,W,H);
    c.fillStyle='#7c2d12';c.fillRect(0,H/2-40,46,80);
    c.fillStyle='#f4c95d';c.font='24px sans-serif';c.textAlign='center';c.fillText('🐝',23,H/2+8);
    flowers.forEach(function(f){if(f.n>0){c.font='24px sans-serif';c.fillText('🌸',f.x,f.y);c.fillStyle='#86efac';c.font='11px sans-serif';c.fillText('x'+f.n,f.x,f.y+16);}});
    wasps.forEach(function(w){c.font='22px sans-serif';c.fillText('🐝',w.x,w.y);});
    c.font='22px sans-serif';c.fillText(carry?'🐝🍯':'🐝',bx,by);
    c.fillStyle='#86efac';c.font='12px sans-serif';c.textAlign='left';
    c.fillText('采蜜 '+honey+' · 命 '+lives+' · '+Math.ceil(timeLeft)+'s',10,20);
    c.fillText('方向键/拖动移动 · 采花后回左侧蜂巢',10,H-10);
  }

  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
