(function () {
  'use strict';
  var ID = 'bug-blast';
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
  
  var bugs, timeLeft, combo, comboT, miss;
  function reset(){ bugs=[]; timeLeft=30; combo=0; comboT=0; miss=0; for(var i=0;i<3;i++)spawn(); }
  function getExtra(){ return combo; }
  function spawn(){
    bugs.push({x:24+Math.random()*(W-48),y:24+Math.random()*(H-60),vx:(Math.random()-.5)*90,vy:(Math.random()-.5)*70,life:2.6+Math.random()*1.6,r:14});
  }
  function onDown(p){
    for(var i=bugs.length-1;i>=0;i--){
      if(Math.hypot(p.x-bugs[i].x,p.y-bugs[i].y)<bugs[i].r+10){
        combo++; comboT=1.2; addScore(10+combo*2); YG.good(); bugs.splice(i,1); spawn(); return;
      }
    }
    combo=0; YG.bad();
  }
  function update(dt){
    timeLeft-=dt; comboT-=dt; if(comboT<=0)combo=0;
    bugs.forEach(function(b){
      b.x+=b.vx*dt; b.y+=b.vy*dt; b.life-=dt;
      if(b.x<20||b.x>W-20)b.vx*=-1; if(b.y<20||b.y>H-50)b.vy*=-1;
    });
    var escaped=bugs.filter(function(b){return b.life<=0;}).length;
    bugs=bugs.filter(function(b){return b.life>0;});
    if(escaped){ miss+=escaped; combo=0; for(var i=0;i<escaped;i++)spawn(); }
    if(timeLeft<=0){ timeLeft=0; finish('时间到','拍扁得分，漏网 '+miss+' 只'); }
  }
  function draw(){
    c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
    c.fillStyle='rgba(74,222,128,.05)'; c.fillRect(0,0,W,H-30);
    bugs.forEach(function(b){
      c.fillStyle='#15803d'; c.beginPath(); c.ellipse(b.x,b.y,b.r,b.r*.8,0,0,Math.PI*2); c.fill();
      c.fillStyle='#a3e635'; c.beginPath(); c.arc(b.x,b.y,b.r*.7,0,Math.PI*2); c.fill();
      c.fillStyle='#04150d'; c.font='16px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🐛',b.x,b.y);
    });
    c.textBaseline='alphabetic';
    c.fillStyle='rgba(4,20,12,.9)'; c.fillRect(0,H-30,W,30);
    c.fillStyle='#a3e635'; c.font='bold 13px sans-serif'; c.textAlign='left';
    c.fillText('剩余 '+Math.ceil(timeLeft)+'s　连击 x'+combo+'　漏网 '+miss,10,H-10);
  }

  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
