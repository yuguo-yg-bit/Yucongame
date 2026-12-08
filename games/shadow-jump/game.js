(function () {
  'use strict';
  var ID = 'shadow-jump';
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

  var jx=W/2, jy=H-160, vy=0, platforms=[], height=0, camY=0, scoreY=0;
  function reset(){ jx=W/2; jy=H-160; vy=0; platforms=[]; height=0; camY=0; scoreY=0;
    platforms.push({x:W/2,y:H-90,w:120});
    for(var y=H-190;y>0;y-=90)platforms.push({x:50+Math.random()*(W-100),y:y,w:90+Math.random()*50});
  }
  function getExtra(){ return Math.floor(height); }
  function onKey(e){ var k=e.key.toLowerCase();
    if(k==='arrowleft'||k==='a'){keys.left=true;e.preventDefault();}
    else if(k==='arrowright'||k==='d'){keys.right=true;e.preventDefault();}
    else if(e.key===' '){jump();e.preventDefault();} }
  function onKeyUp(e){ var k=e.key.toLowerCase(); if(k==='arrowleft'||k==='a')keys.left=false; if(k==='arrowright'||k==='d')keys.right=false; }
  function onDown(p){ jump(); }
  function jump(){ if(!running||vy>=0||jy<camY+40)return; vy=-470; YG.click(); }
  function update(dt){
    if(keys.left)jx-=230*dt; if(keys.right)jx+=230*dt;
    if(jx<16)jx=W-16; if(jx>W-16)jx=16;
    vy+=1100*dt; jy+=vy*dt;
    if(vy>0){ for(var i=0;i<platforms.length;i++){var p=platforms[i];
      if(jy+16>=p.y-6 && jy+16<=p.y+10 && Math.abs(jx-p.x)<p.w/2 && vy>0){
        jy=p.y-16; vy=-480; YG.good(); break;}}
    }
    var top=jy;
    if(top<camY+H*0.4){ camY=top-H*0.4; }
    height=Math.max(height,-camY*0.1);
    if(height>scoreY){ addScore(Math.floor(height)-scoreY); scoreY=Math.floor(height); }
    if(jy>camY+H+40){YG.bad();finish('坠落了','到达高度 '+Math.floor(height)+' 米');return;}
    for(var i=0;i<platforms.length;i++){var p=platforms[i]; if(p.y>camY+H+60){
      platforms.splice(i,1); platforms.push({x:50+Math.random()*(W-100),y:camY-40,w:90+Math.random()*50}); break;}}
  }
  function draw(){
    c.fillStyle='#080f18'; c.fillRect(0,0,W,H);
    for(var y=0;y<H;y+=50){var yy=((y+camY*0.5)%H+H)%H;c.strokeStyle='rgba(74,222,128,.06)';c.beginPath();c.moveTo(0,yy);c.lineTo(W,yy);c.stroke();}
    platforms.forEach(function(p){var sy=p.y-camY;
      if(sy>-30&&sy<H+30){c.fillStyle='#3b9e5f';c.fillRect(p.x-p.w/2,sy,p.w,12);c.fillStyle='#a3e635';c.fillRect(p.x-p.w/2,sy,p.w,3);}});
    var sy=jy-camY;
    c.fillStyle='#eafff2'; c.beginPath(); c.arc(jx,sy,14,0,Math.PI*2); c.fill();
    c.fillStyle='#a3e635'; c.beginPath(); c.arc(jx-4,sy-3,5,0,Math.PI*2); c.fill();
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,0,W,28);
    c.fillStyle='#a3e635'; c.font='bold 14px sans-serif'; c.textAlign='left'; c.fillText('高度 '+Math.floor(height)+' 米 · ←→移动 / 空格跳跃',10,19);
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
