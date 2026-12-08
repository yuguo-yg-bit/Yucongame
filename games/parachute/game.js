(function () {
  'use strict';
  var ID = 'parachute';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 480;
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

  var carX=W/2, CW=82, people=[], spawnT=0, lives=3, caught=0;
  function reset(){ carX=W/2; people=[]; spawnT=0.5; lives=3; caught=0; }
  function getExtra(){ return lives; }
  function onMove(p){ carX=Math.max(CW/2,Math.min(W-CW/2,p.x)); }
  function onDown(p){ carX=Math.max(CW/2,Math.min(W-CW/2,p.x)); }
  function onKey(e){ var k=e.key.toLowerCase();
    if(k==='arrowleft'||k==='a'){keys.left=true;e.preventDefault();}
    else if(k==='arrowright'||k==='d'){keys.right=true;e.preventDefault();}
  }
  function onKeyUp(e){ var k=e.key.toLowerCase();
    if(k==='arrowleft'||k==='a')keys.left=false;
    if(k==='arrowright'||k==='d')keys.right=false;
  }
  function update(dt){
    if(keys.left)carX-=280*dt; if(keys.right)carX+=280*dt;
    carX=Math.max(CW/2,Math.min(W-CW/2,carX));
    spawnT-=dt;
    if(spawnT<=0){ spawnT=0.85+Math.random()*0.6; people.push({x:30+Math.random()*(W-60),y:-20,vy:66+Math.random()*44,bad:Math.random()<0.2}); }
    for(var i=people.length-1;i>=0;i--){ var p=people[i]; p.y+=p.vy*dt;
      if(p.y>422){
        if(Math.abs(p.x-carX)<CW/2+12){ if(p.bad){lives--;YG.bad();}else{caught++;addScore(20);YG.good();} }
        else if(!p.bad){lives--;YG.bad();}
        people.splice(i,1);
      }
    }
    if(lives<=0) finish('救援结束','成功接住 '+caught+' 名跳伞员');
  }
  function draw(){
    c.fillStyle='#071a24'; c.fillRect(0,0,W,H);
    c.fillStyle='#1b3a2a'; c.fillRect(0,440,W,40);
    c.fillStyle='rgba(248,113,113,.3)'; for(var x=0;x<W;x+=60)c.fillRect(x,432,30,8);
    people.forEach(function(p){
      c.fillStyle=p.bad?'#f87171':'#60a5fa'; c.beginPath(); c.arc(p.x,p.y,7,0,Math.PI*2); c.fill();
      c.strokeStyle='rgba(255,255,255,.65)'; c.lineWidth=1.5;
      c.beginPath(); c.moveTo(p.x-16,p.y-10); c.quadraticCurveTo(p.x,p.y-30,p.x+16,p.y-10); c.stroke();
    });
    c.fillStyle='#a3e635'; c.fillRect(carX-CW/2,422,CW,24);
    c.fillStyle='#eafff2'; c.fillRect(carX-14,412,28,12);
    c.fillStyle='#0a1710'; c.beginPath(); c.arc(carX-24,448,7,0,Math.PI*2); c.fill(); c.beginPath(); c.arc(carX+24,448,7,0,Math.PI*2); c.fill();
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,0,W,28);
    c.fillStyle='#a3e635'; c.font='bold 14px sans-serif'; c.textAlign='left'; c.fillText('接住 '+caught+' 人 · 生命 '+lives,10,19);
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
