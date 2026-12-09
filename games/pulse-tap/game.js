(function () {
  'use strict';
  var ID = 'pulse-tap';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 440, H = 440;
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
  
  var target, ringR, speed, combo, hits, timeLeft, restT;
  function reset(){target=null;combo=0;hits=0;timeLeft=40;restT=.3;newTarget();}
  function getExtra(){return combo;}
  function newTarget(){target={x:60+Math.random()*(W-120),y:60+Math.random()*(H-120)};ringR=180;speed=105;}
  function tap(p){
    if(!target)return;
    var d=Math.hypot(p.x-target.x,p.y-target.y);
    if(Math.abs(d-34)<20){combo++;hits++;addScore(10+combo*3);YG.good();}
    else {combo=0;YG.bad();}
    newTarget();
  }
  function onKey(e){if(e.key===' '){tap(target||{x:W/2,y:H/2});e.preventDefault();}}
  function onDown(p){tap(p);}
  function update(dt){
    timeLeft-=dt;ringR-=speed*dt;
    if(ringR<10){combo=0;newTarget();YG.bad();}
    if(timeLeft<=0){timeLeft=0;finish('时间到','命中 '+hits+' 次');}
  }
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    if(target){
      c.strokeStyle='#22c55e';c.lineWidth=4;c.beginPath();c.arc(target.x,target.y,34,0,Math.PI*2);c.stroke();
      c.strokeStyle=Math.abs(ringR-34)<20?'#a3e635':'rgba(74,222,128,.5)';c.lineWidth=3;
      c.beginPath();c.arc(target.x,target.y,Math.max(4,ringR),0,Math.PI*2);c.stroke();
      c.fillStyle='#f4c95d';c.font='20px sans-serif';c.textAlign='center';c.fillText('💓',target.x,target.y+7);
    }
    c.fillStyle='#86efac';c.font='12px sans-serif';c.textAlign='left';
    c.fillText('光环缩到靶心时点击 · 连击 x'+combo+' · '+Math.ceil(timeLeft)+'s',10,H-10);
  }

  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
