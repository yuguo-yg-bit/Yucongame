(function () {
  'use strict';
  var ID = 'cup-stack';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 640, H = 420;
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

  var cups=[0,1,2], ball=0, swaps=[], si=0, phase=0, round=1, animT=0, curSwap=null;
  function reset(){ cups=[0,1,2]; ball=YG.randInt(3); swaps=[]; si=0; phase=0; round=1; animT=0; curSwap=null; makeSwaps(); }
  function makeSwaps(){
    swaps=[]; var n=2+round;
    for(var i=0;i<n;i++){var a=YG.randInt(3),b=YG.randInt(3);if(a===b)b=(b+1)%3;swaps.push([a,b]);}
    si=0; phase=1; animT=0.6;
  }
  function getExtra(){ return round; }
  function onDown(p){
    if(!running||phase!==2)return;
    var idx=0,best=1e9;
    for(var i=0;i<3;i++){var cx=W/2+(i-1)*130,d=Math.abs(p.x-cx);if(d<best){best=d;idx=i;}}
    guess(idx);
  }
  function onKey(e){ if(!running||phase!==2)return; var n=parseInt(e.key,10); if(n>=1&&n<=3){guess(n-1);e.preventDefault();} }
  function guess(idx){
    if(idx===ball){addScore(100+round*20);YG.good();round++;cups=[0,1,2];ball=YG.randInt(3);makeSwaps();}
    else{YG.bad();finish('猜错了','小球在第 '+(ball+1)+' 个杯子 · 通过 '+(round-1)+' 回合');}
  }
  function update(dt){
    if(phase===1){ animT-=dt;
      if(animT<=0){
        if(curSwap){ var a=curSwap[0],b=curSwap[1],t=cups[a];cups[a]=cups[b];cups[b]=t;curSwap=null;animT=0.35; }
        else if(si<swaps.length){curSwap=swaps[si++];animT=0.35;}
        else{phase=2;curSwap=null;}
      }
    }
  }
  function draw(){
    c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
    c.fillStyle='rgba(74,222,128,.06)'; for(var g=0;g<W;g+=40)c.fillRect(g,0,1,H);
    c.font='bold 16px sans-serif'; c.textAlign='center';
    c.fillStyle='#8fae9e';
    c.fillText(phase===1?'仔细看洗牌…':(phase===2?'小球在哪个杯子？点它！':''),W/2,50);
    for(var i=0;i<3;i++){
      var cx=W/2+(i-1)*130, y=H-110, lift=(curSwap&&(curSwap[0]===i||curSwap[1]===i))?18:0;
      c.fillStyle='#166534'; c.beginPath(); c.moveTo(cx-42,y-lift); c.lineTo(cx+42,y-lift); c.lineTo(cx+32,y+50-lift); c.lineTo(cx-32,y+50-lift); c.closePath(); c.fill();
      c.strokeStyle='#a3e635'; c.lineWidth=2; c.stroke();
      c.fillStyle='#eafff2'; c.font='bold 22px sans-serif'; c.fillText(String(i+1),cx,y+26-lift);
    }
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,0,W,28);
    c.fillStyle='#a3e635'; c.font='bold 14px sans-serif'; c.textAlign='left'; c.fillText('回合 '+round+' · 通过 '+(round-1)+' 回合',10,19);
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
