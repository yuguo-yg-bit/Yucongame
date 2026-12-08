(function () {
  'use strict';
  var ID = 'rocket-jump';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 480, H = 640;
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

  var rx=W/2, ry=H-90, vy=0, charging=false, charge=0, height=0, rocks=[], spawnT=0;
  function reset(){ rx=W/2; ry=H-90; vy=0; charging=false; charge=0; height=0; rocks=[]; spawnT=0.5; }
  function getExtra(){ return Math.floor(height); }
  function onDown(p){ charging=true; }
  function onUp(){ if(charging){ charging=false; vy=-260-charge*3.5; charge=0; YG.click(); } }
  function onKey(e){ if(e.key===' '){ if(!charging){charging=true;e.preventDefault();} }
    var k=e.key.toLowerCase(); if(k==='arrowleft'||k==='a'){keys.left=true;e.preventDefault();} else if(k==='arrowright'||k==='d'){keys.right=true;e.preventDefault();} }
  function onKeyUp(e){ if(e.key===' '){ if(charging){charging=false;vy=-260-charge*3.5;charge=0;YG.click();} }
    var k=e.key.toLowerCase(); if(k==='arrowleft'||k==='a')keys.left=false; if(k==='arrowright'||k==='d')keys.right=false; }
  function update(dt){
    if(charging)charge=Math.min(120,charge+90*dt);
    if(keys.left)rx-=200*dt; if(keys.right)rx+=200*dt; rx=Math.max(24,Math.min(W-24,rx));
    vy+=180*dt; vy=Math.min(vy,360); ry+=vy*dt;
    if(ry<H*0.35){ var delta=H*0.35-ry; ry=H*0.35; rocks.forEach(function(r){r.y+=delta;}); height+=delta*0.1; }
    if(ry>H-70){ ry=H-70; vy=0; }
    spawnT-=dt;
    if(spawnT<=0){ spawnT=Math.max(.5,1.0-height*0.001); rocks.push({x:40+Math.random()*(W-80),y:-30,w:40+Math.random()*40}); }
    for(var i=rocks.length-1;i>=0;i--){var r=rocks[i];r.y+=130*dt;
      if(Math.abs(r.y-ry)<34&&Math.abs(r.x-rx)<r.w/2+18){YG.bad();finish('撞上岩石','飞升高度 '+Math.floor(height)+' 米');return;}
      if(r.y>H+40)rocks.splice(i,1);
    }
    if(height>2)addScore(Math.floor(height)- (score));
  }
  function draw(){
    c.fillStyle='#0a1420'; c.fillRect(0,0,W,H);
    for(var y=0;y<H;y+=56){var yy=((y+height*10)%H);c.strokeStyle='rgba(74,222,128,.07)';c.beginPath();c.moveTo(0,yy);c.lineTo(W,yy);c.stroke();}
    rocks.forEach(function(r){ c.fillStyle='#4b5563'; c.fillRect(r.x-r.w/2,r.y-18,r.w,36); c.fillStyle='#6b7280'; c.fillRect(r.x-r.w/2,r.y-18,r.w,8); });
    c.fillStyle='#e5e7eb'; c.beginPath(); c.moveTo(rx,ry-26); c.lineTo(rx-13,ry+16); c.lineTo(rx+13,ry+16); c.closePath(); c.fill();
    c.fillStyle='#f87171'; c.beginPath(); c.arc(rx,ry+12,6,0,Math.PI*2); c.fill();
    if(charging){ c.fillStyle='#fbbf24'; c.fillRect(rx-24,ry+26,48,6); c.fillStyle='#a3e635'; c.fillRect(rx-24,ry+26,48*charge/120,6);
      c.fillStyle='#f87171'; for(var p=0;p<charge/12;p++)c.fillRect(rx-6+Math.random()*12,ry+18+Math.random()*8,4,8); }
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,0,W,28);
    c.fillStyle='#a3e635'; c.font='bold 14px sans-serif'; c.textAlign='left'; c.fillText('高度 '+Math.floor(height)+' 米 · 按住蓄力松开点火',10,19);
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
