(function () {
  'use strict';
  var ID = 'ice-fishing';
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

  var HOLES=5, holes=[], cur=-1, target=0, time=0, fish=0, wrong=0;
  function reset(){ holes=[]; for(var i=0;i<HOLES;i++)holes.push({x:W/2+(i-(HOLES-1)/2)*100,state:0,t:0,type:0});
    cur=-1; fish=0; wrong=0; pickHole(); }
  function pickHole(){
    var avail=[]; for(var i=0;i<HOLES;i++)if(holes[i].state===0)avail.push(i);
    if(avail.length===0){ YG.good(); finish('钓鱼完成','钓到 '+fish+' 条鱼'); return; }
    cur=avail[YG.randInt(avail.length)];
    holes[cur].state=1; holes[cur].t=0.6+Math.random()*1.8; holes[cur].type=Math.random()<0.18?2:1;
  }
  function getExtra(){ return fish; }
  function onDown(p){
    if(!running||cur<0)return;
    var h=holes[cur];
    if(h.state===2){ if(h.type===1){fish++;addScore(35);YG.good();}else{wrong++;addScore(-15);YG.bad();}
      h.state=0; pickHole(); }
  }
  function onKey(e){ if(e.key===' '){onDown(null);e.preventDefault();} }
  function update(dt){
    if(cur<0)return;
    var h=holes[cur]; h.t-=dt;
    if(h.state===1&&h.t<=0){h.state=2;h.t=0.75;}
    if(h.state===2){h.t-=dt;if(h.t<=0){h.state=0;pickHole();}}
  }
  function draw(){
    c.fillStyle='#0b1a26'; c.fillRect(0,0,W,H);
    c.fillStyle='#bae6fd'; c.fillRect(0,H-120,W,120);
    c.strokeStyle='rgba(255,255,255,.4)'; c.lineWidth=2; for(var y=H-120;y<H;y+=26){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}
    c.fillStyle='#e0f2fe'; c.fillRect(0,0,W,H-120);
    holes.forEach(function(h,i){
      c.fillStyle='#0c4a6e'; c.beginPath(); c.ellipse(h.x,H-120,32,10,0,0,Math.PI*2); c.fill();
      if(h.state>0){
        c.strokeStyle='#7dd3fc'; c.lineWidth=2; c.beginPath(); c.moveTo(h.x,H-115); c.lineTo(h.x,H-115-60); c.stroke();
        if(h.state===2){ c.fillStyle=h.type===1?'#f4c95d':'#64748b';
          c.beginPath(); c.arc(h.x,H-120-58,10,0,Math.PI*2); c.fill();
          c.fillStyle='#f87171'; c.font='bold 18px sans-serif'; c.textAlign='center'; c.fillText('!',h.x,H-170);
        } else { c.fillStyle='#a3e635'; c.font='bold 13px sans-serif'; c.textAlign='center'; c.fillText('等待…',h.x,H-190); }
      }
    });
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,0,W,28);
    c.fillStyle='#a3e635'; c.font='bold 14px sans-serif'; c.textAlign='left'; c.fillText('钓到 '+fish+' 条 · 失误 '+wrong+' · 浮标猛沉时点画面/空格拉竿',10,19);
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
