(function () {
  'use strict';
  var ID = 'paint-ball';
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

  var px=W/2, PY=H-40, balls=[], splats=[], ammo=12, target=[], TA=0;
  var COLORS=['#f87171','#60a5fa','#4ade80','#fbbf24','#c084fc'];
  function reset(){ px=W/2; balls=[]; splats=[]; ammo=12; target=[]; TA=0;
    for(var r=0;r<3;r++)for(var cc=0;cc<5;cc++)target.push({x:190+cc*62,y:90+r*54,col:COLORS[(r+cc)%5],filled:false});
  }
  function getExtra(){ return ammo; }
  function onMove(p){ px=Math.max(20,Math.min(W-20,p.x)); }
  function onDown(p){ px=Math.max(20,Math.min(W-20,p.x)); shoot(); }
  function onKey(e){ var k=e.key.toLowerCase();
    if(k==='arrowleft'||k==='a'){keys.left=true;e.preventDefault();}
    else if(k==='arrowright'||k==='d'){keys.right=true;e.preventDefault();}
    else if(e.key===' '){shoot();e.preventDefault();} }
  function onKeyUp(e){ var k=e.key.toLowerCase(); if(k==='arrowleft'||k==='a')keys.left=false; if(k==='arrowright'||k==='d')keys.right=false; }
  function shoot(){ if(!running||ammo<=0)return; ammo--; balls.push({x:px,y:PY-10,vy:-330}); YG.click(); }
  function update(dt){
    if(keys.left)px-=230*dt; if(keys.right)px+=230*dt; px=Math.max(20,Math.min(W-20,px));
    for(var i=balls.length-1;i>=0;i--){var b=balls[i];b.y+=b.vy*dt;
      var hit=-1;
      for(var k=0;k<target.length;k++){var t=target[k];if(!t.filled&&Math.abs(b.x-t.x)<30&&Math.abs(b.y-t.y)<26){hit=k;break;}}
      if(hit>=0){var t=target[hit]; if(t.col===COLORS[TA%5]){t.filled=true;addScore(30);YG.good();TA++;}else{addScore(-10);YG.bad();}
        splats.push({x:b.x,y:b.y,col:t.col});balls.splice(i,1);continue;}
      if(b.y<-20){balls.splice(i,1);}
    }
    var allFilled=target.every(function(t){return t.filled;});
    if(allFilled){addScore(200);YG.good();finish('全部涂满','用掉 '+(12-ammo)+' 发颜料');}
    else if(ammo<=0&&balls.length===0)finish('颜料用尽','涂满 '+target.filter(function(t){return t.filled;}).length+'/'+target.length+' 块');
  }
  function draw(){
    c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
    c.fillStyle='rgba(163,230,53,.8)'; c.font='bold 16px sans-serif'; c.textAlign='left';
    c.fillText('当前颜料：',20,34);
    c.fillStyle=COLORS[TA%5]; c.beginPath(); c.arc(122,29,12,0,Math.PI*2); c.fill();
    target.forEach(function(t){
      c.fillStyle=t.filled?t.col:'rgba(255,255,255,.07)'; c.fillRect(t.x-28,t.y-22,56,44);
      c.strokeStyle=t.filled?t.col:'rgba(74,222,128,.25)'; c.lineWidth=2; c.strokeRect(t.x-28,t.y-22,56,44);
      if(!t.filled){c.fillStyle=t.col;c.beginPath();c.arc(t.x,t.y,7,0,Math.PI*2);c.fill();}
    });
    c.fillStyle='#fff'; balls.forEach(function(b){c.beginPath();c.arc(b.x,b.y,6,0,Math.PI*2);c.fill();});
    splats.forEach(function(s){c.fillStyle=s.col;c.beginPath();c.arc(s.x,s.y,5,0,Math.PI*2);c.fill();});
    c.fillStyle='#a3e635'; c.fillRect(px-16,PY-8,32,16);
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,H-26,W,26);
    c.fillStyle='#a3e635'; c.font='bold 13px sans-serif'; c.fillText('颜料 '+ammo+' · 点击/空格发射匹配当前色块',10,H-8);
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
