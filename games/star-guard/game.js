(function () {
  'use strict';
  var ID = 'star-guard';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 460;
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

  var gx=W/2, GY=H-70, monsters=[], wave=1, spawned=0, total=0, spawnT=0, lives=3;
  function reset(){ gx=W/2; monsters=[]; wave=1; spawned=0; total=4; spawnT=0.4; lives=3; }
  function getExtra(){ return wave; }
  function onMove(p){ gx=Math.max(24,Math.min(W-24,p.x)); }
  function onDown(p){ gx=Math.max(24,Math.min(W-24,p.x)); }
  function onKey(e){ var k=e.key.toLowerCase();
    if(k==='arrowleft'||k==='a'){keys.left=true;e.preventDefault();}
    else if(k==='arrowright'||k==='d'){keys.right=true;e.preventDefault();} }
  function onKeyUp(e){ var k=e.key.toLowerCase(); if(k==='arrowleft'||k==='a')keys.left=false; if(k==='arrowright'||k==='d')keys.right=false; }
  function update(dt){
    if(keys.left)gx-=250*dt; if(keys.right)gx+=250*dt; gx=Math.max(24,Math.min(W-24,gx));
    spawnT-=dt;
    if(spawnT<=0&&spawned<total){ spawnT=Math.max(.5,1.2-wave*0.06);
      var fromLeft=Math.random()<0.5;
      monsters.push({x:fromLeft?20:W-20,y:40+Math.random()*120,sp:60+wave*8,slow:Math.random()<0.2}); spawned++; }
    for(var i=monsters.length-1;i>=0;i--){var m=monsters[i];
      var dir=m.x<gx?1:-1; m.x+=dir*m.sp*dt*(m.slow?0.5:1); m.y+=(GY-m.y)*0.9*dt;
      if(Math.abs(m.x-gx)<34&&Math.abs(m.y-GY)<40){addScore(20+wave*3);YG.good();monsters.splice(i,1);continue;}
      if(m.y>H+20){ lives--; YG.bad(); monsters.splice(i,1); }
    }
    if(spawned>=total&&monsters.length===0){ wave++; spawned=0; total=4+wave*2; addScore(60+wave*10); YG.good(); }
    if(lives<=0)finish('星星失守','守到第 '+wave+' 波');
  }
  function draw(){
    c.fillStyle='#0a1018'; c.fillRect(0,0,W,H);
    for(var i=0;i<40;i++){var sx=(i*97)%W,sy=(i*53)%(H-120);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(sx,sy,2,2);}
    c.fillStyle='#f4c95d'; c.font='34px sans-serif'; c.textAlign='center'; c.fillText('⭐',W/2,H-14);
    monsters.forEach(function(m){ c.fillStyle=m.slow?'#c084fc':'#f87171';
      c.beginPath(); c.arc(m.x,m.y,14,0,Math.PI*2); c.fill();
      c.fillStyle='#fff'; c.beginPath(); c.arc(m.x-5,m.y-3,3,0,Math.PI*2); c.arc(m.x+5,m.y-3,3,0,Math.PI*2); c.fill(); });
    c.fillStyle='#a3e635'; c.beginPath(); c.moveTo(gx,GY-24); c.lineTo(gx-18,GY+16); c.lineTo(gx+18,GY+16); c.closePath(); c.fill();
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,0,W,28);
    c.fillStyle='#a3e635'; c.font='bold 14px sans-serif'; c.textAlign='left'; c.fillText('第 '+wave+' 波 · 生命 '+lives,10,19);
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
