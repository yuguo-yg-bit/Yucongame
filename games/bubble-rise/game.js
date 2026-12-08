(function () {
  'use strict';
  var ID = 'bubble-rise';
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

  var bx=W/2, BY=H-120, spikes=[], height=0, spawnT=0, speed=90;
  function reset(){ bx=W/2; spikes=[]; height=0; spawnT=0.4; speed=90; }
  function getExtra(){ return Math.floor(height); }
  function onMove(p){ bx=Math.max(26,Math.min(W-26,p.x)); }
  function onDown(p){ bx=Math.max(26,Math.min(W-26,p.x)); }
  function onKey(e){ var k=e.key.toLowerCase();
    if(k==='arrowleft'||k==='a'){keys.left=true;e.preventDefault();}
    else if(k==='arrowright'||k==='d'){keys.right=true;e.preventDefault();}
  }
  function onKeyUp(e){ var k=e.key.toLowerCase(); if(k==='arrowleft'||k==='a')keys.left=false; if(k==='arrowright'||k==='d')keys.right=false; }
  function update(dt){
    if(keys.left)bx-=250*dt; if(keys.right)bx+=250*dt; bx=Math.max(26,Math.min(W-26,bx));
    height+=speed*dt*.1; speed=Math.min(180,90+height*0.02);
    spawnT-=dt;
    if(spawnT<=0){ spawnT=Math.max(.45,1.1-height*0.002);
      var gapX=60+Math.random()*(W-120), gapW=110;
      spikes.push({y:-30,gx:gapX,gw:gapW});
    }
    for(var i=spikes.length-1;i>=0;i--){var s=spikes[i];s.y+=speed*dt*1.4;
      if(bx<s.gx||bx>s.gx+s.gw){ if(Math.abs(s.y-BY)<26){YG.bad();finish('撞上尖刺','飞升高度 '+Math.floor(height)+' 米');return;} }
      else if(Math.abs(s.y-BY)<10){ addScore(5); }
      if(s.y>H+40)spikes.splice(i,1);
    }
  }
  function draw(){
    c.fillStyle='#071620'; c.fillRect(0,0,W,H);
    for(var y=0;y<H;y+=48){c.strokeStyle='rgba(74,222,128,.07)';c.beginPath();c.moveTo(0,(y+height*2)%H);c.lineTo(W,(y+height*2)%H);c.stroke();}
    spikes.forEach(function(s){
      c.fillStyle='#f87171';
      for(var x=0;x<s.gx;x+=22){c.beginPath();c.moveTo(x,s.y+22);c.lineTo(x+11,s.y);c.lineTo(x+22,s.y+22);c.fill();}
      for(var x2=s.gx+s.gw;x2<W;x2+=22){c.beginPath();c.moveTo(x2,s.y+22);c.lineTo(x2+11,s.y);c.lineTo(x2+22,s.y+22);c.fill();}
    });
    c.fillStyle='rgba(163,230,53,.85)'; c.beginPath(); c.arc(bx,BY,22,0,Math.PI*2); c.fill();
    c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.arc(bx-7,BY-7,6,0,Math.PI*2); c.fill();
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,0,W,28);
    c.fillStyle='#a3e635'; c.font='bold 14px sans-serif'; c.textAlign='left'; c.fillText('高度 '+Math.floor(height)+' 米',10,19);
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
