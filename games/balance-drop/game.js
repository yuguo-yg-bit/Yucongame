(function () {
  'use strict';
  var ID = 'balance-drop';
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
  
  var leftW, rightW, tilt, placed, dropSide, flash;
  function reset(){leftW=0;rightW=0;tilt=0;placed=0;dropSide=-1;flash=0;}
  function getExtra(){return placed;}
  function drop(side){
    var w=1+YG.randInt(5);
    if(side<0)leftW+=w; else rightW+=w;
    placed++; tilt=(rightW-leftW)*2.0;
    if(Math.abs(rightW-leftW)<=1){addScore(18);YG.good();flash=1;}
    else {addScore(8);YG.click();}
    if(Math.abs(tilt)>=24){YG.bad();finish('天平倾覆','共投放 '+placed+' 个砝码');}
  }
  function onKey(e){
    var k=e.key.toLowerCase();
    if(k==='a'||k==='arrowleft'){dropSide=-1;drop(-1);e.preventDefault();}
    else if(k==='d'||k==='arrowright'){dropSide=1;drop(1);e.preventDefault();}
    else if(k===' '||k==='enter'){drop(dropSide);e.preventDefault();}
  }
  function onDown(p){ drop(p.x<W/2?-1:1); }
  function update(dt){ if(flash>0)flash-=dt; }
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.save();c.translate(W/2,200);c.rotate(tilt*Math.PI/180);
    c.strokeStyle='#4ade80';c.lineWidth=6;c.beginPath();c.moveTo(-200,0);c.lineTo(200,0);c.stroke();
    c.fillStyle='#22c55e';c.beginPath();c.arc(0,0,12,0,Math.PI*2);c.fill();
    [-160,160].forEach(function(px){
      c.strokeStyle='#86efac';c.lineWidth=2;c.beginPath();c.moveTo(px,0);c.lineTo(px-26,0);c.moveTo(px,0);c.lineTo(px+26,0);c.stroke();
      c.strokeStyle='rgba(134,239,172,.5)';c.beginPath();c.moveTo(px-26,0);c.lineTo(px-26,44);c.lineTo(px+26,44);c.lineTo(px+26,0);c.stroke();
    });
    c.restore();
    c.fillStyle='#166534';c.beginPath();c.moveTo(W/2,200);c.lineTo(W/2-50,H-30);c.lineTo(W/2+50,H-30);c.closePath();c.fill();
    c.fillStyle='#86efac';c.font='bold 15px sans-serif';c.textAlign='left';c.fillText('左 '+leftW+' ⚖ 右 '+rightW,12,26);
    c.fillStyle='#a3e635';c.font='13px sans-serif';c.textAlign='center';c.fillText(flash>0?'完美平衡 +18':'投得越多分越高',W/2,60);
    c.fillStyle='#86efac';c.font='12px sans-serif';c.fillText('A/D 或点击左右投放 · 倾角过大就倾覆',W/2,H-10);
  }

  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
