(function () {
  'use strict';
  var ID = 'bug-catcher';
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

  var nx=W/2, ny=H/2, bugs=[], time=45, spawnT=0, combo=0, comboT=0;
  function reset(){ nx=W/2; ny=H/2; bugs=[]; time=45; spawnT=0.2; combo=0; comboT=0; }
  function getExtra(){ return Math.ceil(time); }
  function onMove(p){ nx=p.x; ny=p.y; }
  function onDown(p){ nx=p.x; ny=p.y; catchBug(); }
  function onKey(e){ var k=e.key.toLowerCase();
    if(k==='arrowleft'||k==='a'){keys.left=true;e.preventDefault();}
    else if(k==='arrowright'||k==='d'){keys.right=true;e.preventDefault();}
    else if(k==='arrowup'||k==='w'){keys.up=true;e.preventDefault();}
    else if(k==='arrowdown'||k==='s'){keys.down=true;e.preventDefault();}
    else if(e.key===' '){catchBug();e.preventDefault();}
  }
  function onKeyUp(e){ var k=e.key.toLowerCase();
    if(k==='arrowleft'||k==='a')keys.left=false; if(k==='arrowright'||k==='d')keys.right=false;
    if(k==='arrowup'||k==='w')keys.up=false; if(k==='arrowdown'||k==='s')keys.down=false;
  }
  function catchBug(){ if(!running)return; var hit=-1;
    for(var i=0;i<bugs.length;i++){if(Math.hypot(bugs[i].x-nx,bugs[i].y-ny)<40){hit=i;break;}}
    if(hit>=0){var b=bugs[hit];combo++;comboT=1.2;addScore((b.gold?40:15)*(1+Math.min(4,Math.floor(combo/3))));YG.good();bugs.splice(hit,1);}
    else{combo=0;YG.click();}
  }
  function update(dt){
    time-=dt; if(comboT>0)comboT-=dt; if(comboT<=0)combo=0;
    if(keys.left)nx-=240*dt; if(keys.right)nx+=240*dt; if(keys.up)ny-=240*dt; if(keys.down)ny+=240*dt;
    nx=Math.max(20,Math.min(W-20,nx)); ny=Math.max(20,Math.min(H-20,ny));
    spawnT-=dt;
    if(spawnT<=0){ spawnT=Math.max(.3,.7-time*0.006);
      var gold=Math.random()<0.18; bugs.push({x:40+Math.random()*(W-80),y:40+Math.random()*(H-80),vx:(Math.random()*2-1)*90,vy:(Math.random()*2-1)*90,gold:gold,t:3+Math.random()*2}); }
    for(var i=bugs.length-1;i>=0;i--){var b=bugs[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.t-=dt;
      if(b.x<24||b.x>W-24)b.vx*=-1; if(b.y<24||b.y>H-24)b.vy*=-1;
      if(b.t<=0){bugs.splice(i,1);combo=0;}
    }
    if(time<=0)finish('时间到','连击最高 '+combo+' · 捕捉数量可观');
  }
  function draw(){
    c.fillStyle='#0c1a10'; c.fillRect(0,0,W,H);
    c.fillStyle='rgba(74,222,128,.05)'; for(var g=0;g<W;g+=40)c.fillRect(g,0,1,H);
    bugs.forEach(function(b){
      c.fillStyle=b.gold?'#f4c95d':'#84cc16'; c.beginPath(); c.ellipse(b.x,b.y,12,9,0,0,Math.PI*2); c.fill();
      c.fillStyle='#1a2e12'; c.beginPath(); c.arc(b.x,b.y,5,0,Math.PI*2); c.fill();
      c.strokeStyle=b.gold?'#f4c95d':'#84cc16'; c.lineWidth=2;
      c.beginPath();c.moveTo(b.x-12,b.y-6);c.lineTo(b.x-18,b.y-14);c.moveTo(b.x+12,b.y-6);c.lineTo(b.x+18,b.y-14);c.stroke();
    });
    c.strokeStyle='rgba(163,230,53,.8)'; c.lineWidth=3; c.beginPath(); c.arc(nx,ny-8,26,0,Math.PI*2); c.stroke();
    c.beginPath(); c.moveTo(nx,ny+18); c.lineTo(nx,ny+40); c.stroke();
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,0,W,28);
    c.fillStyle='#a3e635'; c.font='bold 14px sans-serif'; c.textAlign='left'; c.fillText('时间 '+Math.ceil(time)+'s · 连击 x'+combo,10,19);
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
