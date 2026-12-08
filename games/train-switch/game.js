(function () {
  'use strict';
  var ID = 'train-switch';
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

  var trains=[], stations=[], spawnT=0, passed=0, lives=0, tracks=3;
  var COLORS=['#f87171','#60a5fa','#4ade80'];
  function reset(){ trains=[]; spawnT=0.6; passed=0; lives=3;
    stations=[]; for(var i=0;i<tracks;i++)stations.push({x:100+i*(W-200)/(tracks-1),col:COLORS[i],dir:i-1});
  }
  function getExtra(){ return lives; }
  function onDown(p){ if(!running)return;
    for(var i=0;i<trains.length;i++){var t=trains[i];
      if(Math.abs(p.x-t.x)<46&&t.y>200){ t.dir = t.dir===0?1:0; YG.click(); return; } }
  }
  function onKey(e){ if(!running)return;
    if(e.key===' '){ for(var i=0;i<trains.length;i++){var t=trains[i];if(t.y>200&&t.y<H-90){t.dir=t.dir===0?1:0;YG.click();break;}} e.preventDefault(); }
    var n=parseInt(e.key,10); if(n>=1&&n<=3){ for(var i=0;i<trains.length;i++){var t=trains[i];if(t.y>200&&t.y<H-90){t.dir=n-2;YG.click();break;}} }
  }
  function update(dt){
    spawnT-=dt;
    if(spawnT<=0){ spawnT=1.6; trains.push({x:W/2,y:-20,col:COLORS[YG.randInt(3)],sc:YG.randInt(3),dir:0}); }
    for(var i=trains.length-1;i>=0;i--){var t=trains[i]; t.y+=110*dt; t.x+=t.dir*130*dt;
      if(t.y>H-90){
        var ok = stations[t.sc] && Math.abs(t.x-stations[t.sc].x)<70;
        if(ok){addScore(30);passed++;YG.good();}else{lives--;YG.bad();}
        trains.splice(i,1);
        if(lives<=0){finish('调度结束','正确进站 '+passed+' 列');return;}
      }
    }
  }
  function draw(){
    c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
    c.fillStyle='#14291b'; c.fillRect(0,H-90,W,90);
    c.strokeStyle='rgba(74,222,128,.2)'; c.lineWidth=2;
    for(var i=0;i<tracks;i++){var sx=stations[i].x;c.beginPath();c.moveTo(W/2,0);c.lineTo(sx,H-100);c.stroke();}
    stations.forEach(function(s){
      c.fillStyle=s.col; c.fillRect(s.x-34,H-90,68,26);
      c.fillStyle='#eafff2'; c.font='bold 12px sans-serif'; c.textAlign='center'; c.fillText('车站'+(s.dir+2),s.x,H-72);
    });
    trains.forEach(function(t){
      c.fillStyle=t.col; c.fillRect(t.x-22,t.y-18,44,34);
      c.fillStyle='#0a1710'; c.fillRect(t.x-16,t.y-12,12,8); c.fillRect(t.x+4,t.y-12,12,8);
      c.fillStyle='#a3e635'; c.font='bold 13px sans-serif'; c.textAlign='center'; c.fillText('▲',t.x,t.y+2);
    });
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,0,W,28);
    c.fillStyle='#a3e635'; c.font='bold 14px sans-serif'; c.textAlign='left'; c.fillText('进站 '+passed+' · 生命 '+lives+' · 点列车切轨/空格',10,19);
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
