(function () {
  'use strict';
  var ID = 'fruit-stack';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 520, H = 560;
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

  var COLORS=['#f87171','#fb923c','#facc15','#a3e635','#60a5fa','#c084fc'];
  var tower=[], cur=null, swing=0, dropping=false, vy=0, cx=0;
  function reset(){ tower=[]; spawn(); }
  function spawn(){ var base=tower.length?tower[tower.length-1].x:W/2; cx=base; swing=0; cur={x:base,y:60,col:COLORS[tower.length%COLORS.length],r:26}; dropping=false; vy=0; }
  function getExtra(){ return tower.length; }
  function drop(){ if(!running||dropping||!cur)return; dropping=true; vy=0; YG.click(); }
  function onDown(p){ drop(); }
  function onKey(e){ if(e.key===' '){drop();e.preventDefault();} }
  function update(dt){
    if(!cur)return;
    if(!dropping){ swing+=dt*2.2; cur.x=cx+Math.sin(swing)*70; cur.y=60; }
    else{
      vy+=520*dt; cur.y+=vy*dt;
      var topY=tower.length?tower[tower.length-1].y:H-40;
      if(cur.y>=topY-34){
        var prev=tower.length?tower[tower.length-1].x:W/2;
        var dx=Math.abs(cur.x-prev);
        if(dx>70){ YG.bad(); finish('塔倒了','叠了 '+tower.length+' 层 · 落点偏离 '+Math.floor(dx)+'px'); return; }
        tower.push({x:cur.x,y:topY-34,col:cur.col,r:26});
        addScore(20+tower.length*3); YG.good();
        spawn();
      }
    }
  }
  function draw(){
    c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
    c.fillStyle='#14291b'; c.fillRect(0,H-44,W,44);
    for(var i=0;i<tower.length;i++){var t=tower[i];
      c.fillStyle=t.col; c.beginPath(); c.arc(t.x,t.y,t.r,0,Math.PI*2); c.fill();
      c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.arc(t.x-7,t.y-7,6,0,Math.PI*2); c.fill();}
    if(cur){ c.fillStyle=cur.col; c.beginPath(); c.arc(cur.x,cur.y,cur.r,0,Math.PI*2); c.fill();
      if(!dropping){c.strokeStyle='rgba(163,230,53,.5)';c.lineWidth=1;c.setLineDash([4,4]);c.beginPath();c.moveTo(cur.x,cur.y);c.lineTo(cur.x,H-40);c.stroke();c.setLineDash([]);} }
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,0,W,28);
    c.fillStyle='#a3e635'; c.font='bold 14px sans-serif'; c.textAlign='left'; c.fillText('层数 '+tower.length+' · 点击/空格放下水果',10,19);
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
