(function () {
  'use strict';
  var ID = 'snowball';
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

  var px=W/2, PY=H-52, penguins=[], pballs=[], aballs=[], lives=3, shootT=0;
  function reset(){ px=W/2; penguins=[]; pballs=[]; aballs=[]; lives=3; shootT=0;
    for(var i=0;i<4;i++)penguins.push({x:70+i*(W-140)/3,y:90+YG.randInt(90),dx:(Math.random()<.5?-1:1)*(40+Math.random()*40),t:Math.random()*3});
  }
  function getExtra(){ return lives; }
  function onMove(p){ px=Math.max(24,Math.min(W-24,p.x)); }
  function onDown(p){ px=Math.max(24,Math.min(W-24,p.x)); shoot(); }
  function onKey(e){ var k=e.key.toLowerCase();
    if(k==='arrowleft'||k==='a'){keys.left=true;e.preventDefault();}
    else if(k==='arrowright'||k==='d'){keys.right=true;e.preventDefault();}
    else if(e.key===' '){shoot();e.preventDefault();}
  }
  function onKeyUp(e){ var k=e.key.toLowerCase(); if(k==='arrowleft'||k==='a')keys.left=false; if(k==='arrowright'||k==='d')keys.right=false; }
  function shoot(){ if(!running||shootT>0)return; shootT=0.28; pballs.push({x:px,y:PY-14,vy:-340}); YG.click(); }
  function update(dt){
    if(keys.left)px-=240*dt; if(keys.right)px+=240*dt; px=Math.max(24,Math.min(W-24,px));
    shootT-=dt;
    penguins.forEach(function(p){ p.x+=p.dx*dt; if(p.x<40||p.x>W-40)p.dx*=-1; p.t-=dt;
      if(p.t<=0){p.t=2.4+Math.random()*2.6; aballs.push({x:p.x,y:p.y+10,vy:120,vx:(px-p.x)*0.35});}
    });
    for(var i=pballs.length-1;i>=0;i--){var b=pballs[i];b.y+=b.vy*dt;
      var hit=-1; for(var k=0;k<penguins.length;k++){var p=penguins[k];if(Math.hypot(b.x-p.x,b.y-p.y)<26){hit=k;break;}}
      if(hit>=0){addScore(15);YG.good();penguins.splice(hit,1);pballs.splice(i,1);
        if(penguins.length===0){ if(pballs.length===0&&aballs.length===0){ addScore(100);finish('全部击退','企鹅们投降啦'); } }
        continue;}
      if(b.y<-20)pballs.splice(i,1);
    }
    for(var j=aballs.length-1;j>=0;j--){var a=aballs[j];a.x+=a.vx*dt;a.y+=a.vy*dt;
      if(a.y>PY-16&&Math.abs(a.x-px)<26){lives--;YG.bad();aballs.splice(j,1);continue;}
      if(a.y>H+20)aballs.splice(j,1);
    }
    if(lives<=0)finish('被击中了','企鹅们占了上风');
  }
  function draw(){
    c.fillStyle='#0b1c26'; c.fillRect(0,0,W,H);
    c.fillStyle='#dbeafe'; c.fillRect(0,H-18,W,18);
    penguins.forEach(function(p){
      c.fillStyle='#111827'; c.beginPath(); c.ellipse(p.x,p.y,17,22,0,0,Math.PI*2); c.fill();
      c.fillStyle='#fff'; c.beginPath(); c.ellipse(p.x,p.y+6,10,13,0,0,Math.PI*2); c.fill();
      c.fillStyle='#fbbf24'; c.beginPath(); c.moveTo(p.x-4,p.y-6);c.lineTo(p.x+10,p.y-3);c.lineTo(p.x-4,p.y+1);c.fill();
    });
    c.fillStyle='#fff'; pballs.forEach(function(b){c.beginPath();c.arc(b.x,b.y,6,0,Math.PI*2);c.fill();});
    c.fillStyle='#94a3b8'; aballs.forEach(function(b){c.beginPath();c.arc(b.x,b.y,6,0,Math.PI*2);c.fill();});
    c.fillStyle='#a3e635'; c.fillRect(px-18,PY-8,36,20);
    c.fillStyle='#f472b6'; c.fillRect(px-14,PY-18,28,12);
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,0,W,28);
    c.fillStyle='#a3e635'; c.font='bold 14px sans-serif'; c.textAlign='left'; c.fillText('剩余企鹅 '+penguins.length+' · 生命 '+lives,10,19);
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
