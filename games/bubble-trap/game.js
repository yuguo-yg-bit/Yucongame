(function () {
  'use strict';
  var ID = 'bubble-trap';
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
  
  var balloons,timeLeft,combo,comboT,miss;
  function reset(){balloons=[];timeLeft=35;combo=0;comboT=0;miss=0;for(var i=0;i<3;i++)spawn();}
  function getExtra(){return combo;}
  function spawn(){var bomb=Math.random()<.22;balloons.push({x:30+Math.random()*(W-60),y:H+20,vy:-(30+Math.random()*45),r:16,bomb:bomb});}
  function onDown(p){
    for(var i=balloons.length-1;i>=0;i--){
      var b=balloons[i];
      if(Math.hypot(p.x-b.x,p.y-b.y)<b.r+10){
        if(b.bomb){combo=0;addScore(-20);YG.bad();}
        else {combo++;comboT=1;addScore(10+combo*2);YG.good();}
        balloons.splice(i,1);spawn();return;
      }
    }
  }
  function update(dt){
    timeLeft-=dt;comboT-=dt;if(comboT<=0)combo=0;
    balloons.forEach(function(b){b.y+=b.vy*dt;});
    var escaped=balloons.filter(function(b){return b.y<-20;}).length;
    balloons=balloons.filter(function(b){return b.y>=-20;});
    if(escaped){miss+=escaped;combo=0;for(var i=0;i<escaped;i++)spawn();}
    if(timeLeft<=0){timeLeft=0;finish('时间到','连击 '+combo+' · 漏掉 '+miss);}
  }
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.fillStyle='rgba(74,222,128,.04)';c.fillRect(0,0,W,H);
    balloons.forEach(function(b){
      c.fillStyle=b.bomb?'#1f2937':['#f87171','#60a5fa','#4ade80','#fbbf24','#c084fc'][YG.randInt(5)];
      c.beginPath();c.arc(b.x,b.y,b.r,0,Math.PI*2);c.fill();
      c.fillStyle='#04150d';c.font='14px sans-serif';c.textAlign='center';c.fillText(b.bomb?'💣':'🫧',b.x,b.y+5);
      c.strokeStyle='rgba(255,255,255,.35)';c.beginPath();c.moveTo(b.x,b.y+b.r);c.lineTo(b.x,b.y+b.r+14);c.stroke();
    });
    c.fillStyle='rgba(4,20,12,.9)';c.fillRect(0,H-28,W,28);
    c.fillStyle='#a3e635';c.font='bold 12px sans-serif';c.textAlign='left';
    c.fillText('戳彩色气球得分 · 避开黑色炸弹 · 连击 x'+combo+' · '+Math.ceil(timeLeft)+'s',10,H-9);
  }

  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
