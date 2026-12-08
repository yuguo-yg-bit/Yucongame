(function () {
  'use strict';
  var ID = 'color-tunnel';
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

  var COL=['#f87171','#60a5fa','#4ade80','#fbbf24'];
  var ci=0, rings=[], spawnT=0, combo=0, speed=150;
  function reset(){ ci=0; rings=[]; spawnT=0.6; combo=0; speed=150; }
  function getExtra(){ return combo; }
  function switchColor(){ if(!running)return; ci=(ci+1)%COL.length; YG.click(); }
  function onDown(p){ switchColor(); }
  function onKey(e){ if(e.key===' '){switchColor();e.preventDefault();}
    var n=parseInt(e.key,10); if(n>=1&&n<=4){ci=n-1;e.preventDefault();} }
  function update(dt){
    speed=Math.min(280,150+combo*10);
    spawnT-=dt;
    if(spawnT<=0){ spawnT=Math.max(.5,1.05-combo*0.02); rings.push({y:-30,col:YG.randInt(4),passed:false}); }
    for(var i=rings.length-1;i>=0;i--){var r=rings[i];r.y+=speed*dt;
      if(!r.passed&&r.y>=H-100){ r.passed=true;
        if(r.col===ci){combo++;addScore(10+combo*2);YG.good();}else{YG.bad();finish('颜色不匹配','连击 '+combo+' · 请让小球颜色与环一致');return;}
      }
      if(r.y>H+30)rings.splice(i,1);
    }
  }
  function draw(){
    c.fillStyle='#0a1018'; c.fillRect(0,0,W,H);
    c.fillStyle='rgba(74,222,128,.05)'; for(var g=0;g<W;g+=40)c.fillRect(g,0,1,H);
    rings.forEach(function(r){
      c.strokeStyle=COL[r.col]; c.lineWidth=16; c.beginPath(); c.arc(W/2,r.y,110,0,Math.PI*2); c.stroke();
      c.strokeStyle='rgba(255,255,255,.12)'; c.lineWidth=2; c.beginPath(); c.arc(W/2,r.y,110,0,Math.PI*2); c.stroke();
    });
    c.fillStyle=COL[ci]; c.beginPath(); c.arc(W/2,H-70,20,0,Math.PI*2); c.fill();
    c.fillStyle='#fff'; c.font='bold 15px sans-serif'; c.textAlign='center'; c.fillText('点击/空格切换',W/2,H-28);
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,0,W,28);
    c.fillStyle='#a3e635'; c.font='bold 14px sans-serif'; c.textAlign='left'; c.fillText('连击 '+combo,10,19);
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
