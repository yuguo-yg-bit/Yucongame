(function () {
  'use strict';
  var ID = 'shot-gallery';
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
  
  var targets,timeLeft,hits,miss,crossX,crossY;
  function reset(){targets=[];timeLeft=45;hits=0;miss=0;crossX=W/2;crossY=H/2;for(var i=0;i<2;i++)spawn();}
  function getExtra(){return hits;}
  function spawn(){var civilian=Math.random()<.25;targets.push({x:40+Math.random()*(W-80),y:40+Math.random()*(H-80),life:1.9,civ:civilian,r:20});}
  function onDown(p){crossX=p.x;crossY=p.y;shoot();}
  function onMove(p,p2,btn){if(btn){crossX=p.x;crossY=p.y;}}
  function onKey(e){
    var k=e.key.toLowerCase();
    if(k==='a'||k==='arrowleft')crossX-=18;else if(k==='d'||k==='arrowright')crossX+=18;
    else if(k==='w'||k==='arrowup')crossY-=18;else if(k==='s'||k==='arrowdown')crossY+=18;
    else if(k===' '){shoot();e.preventDefault();}
  }
  function shoot(){
    for(var i=targets.length-1;i>=0;i--){
      var t=targets[i];
      if(Math.hypot(crossX-t.x,crossY-t.y)<t.r+8){
        if(t.civ){addScore(-25);YG.bad();miss++;}
        else {addScore(20);YG.good();hits++;}
        targets.splice(i,1);spawn();return;
      }
    }
    YG.click();
  }
  function update(dt){
    timeLeft-=dt;
    targets.forEach(function(t){t.life-=dt;});
    var gone=targets.filter(function(t){return t.life<=0;}).length;
    targets=targets.filter(function(t){return t.life>0;});
    for(var i=0;i<gone;i++)spawn();
    if(timeLeft<=0){timeLeft=0;finish('训练结束','命中 '+hits+' · 误伤 '+miss);}
  }
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.fillStyle='rgba(74,222,128,.04)';c.fillRect(0,0,W,H);
    targets.forEach(function(t){
      c.fillStyle=t.civ?'#60a5fa':'#f87171';c.beginPath();c.arc(t.x,t.y,t.r,0,Math.PI*2);c.fill();
      c.fillStyle='#fff';c.beginPath();c.arc(t.x,t.y,t.r*.5,0,Math.PI*2);c.fill();
      c.fillStyle='#04150d';c.font='16px sans-serif';c.textAlign='center';c.fillText(t.civ?'🧍':'🎯',t.x,t.y+6);
      c.fillStyle='#a3e635';c.fillRect(t.x-t.r,t.y-t.r-6,t.r*2*Math.max(0,t.life/1.9),3);
    });
    c.strokeStyle='#a3e635';c.lineWidth=2;
    c.beginPath();c.moveTo(crossX-16,crossY);c.lineTo(crossX+16,crossY);c.moveTo(crossX,crossY-16);c.lineTo(crossX,crossY+16);c.stroke();
    c.beginPath();c.arc(crossX,crossY,10,0,Math.PI*2);c.stroke();
    c.fillStyle='#86efac';c.font='12px sans-serif';c.textAlign='left';
    c.fillText('移动准星点击射击 · 红靶+20 蓝人-25 · 命中 '+hits+' · '+Math.ceil(timeLeft)+'s',10,H-10);
  }

  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
