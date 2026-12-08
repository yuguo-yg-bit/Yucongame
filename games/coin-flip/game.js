(function () {
  'use strict';
  var ID = 'coin-flip';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 680, H = 480;
  var score = 0, bestAtStart = 0, running = false, raf = 0, last = 0, T = 0;
  function hud() {
    $('score').textContent = score;
    if (score > 0) YG.best(ID, score);
    $('best').textContent = YG.best(ID) || '--';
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
  function pxy(e) {
    var r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
  }
  // ===== 游戏逻辑 =====

  var round,streak,mult,flipping,flipT,result,guess,scoreBefore,settled;
  function reset(){round=0;streak=0;mult=1;flipping=false;flipT=0;result=null;guess=null;settled=false;setExtra('连胜 0');}
  function flip(g){if(!running||flipping||round>=12)return;guess=g;flipping=true;flipT=0;settled=false;scoreBefore=score;YG.click();}
  function update(dt){
    if(!flipping)return;
    flipT+=dt;
    if(flipT>1.5){flipping=false;result=Math.random()<.5?'正':'反';round++;
      if(result===guess){streak++;mult=Math.min(8,streak);addScore(10*mult);YG.good();}
      else{streak=0;mult=1;YG.bad();}
      settled=true;setExtra('连胜 '+streak);
      if(round>=12)finish('12 轮结束','12 轮猜硬币结束，最终得分 '+score);
    }
  }
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.fillStyle='#86efac';c.font='bold 16px sans-serif';c.textAlign='center';c.fillText('第 '+Math.min(round+1,12)+' / 12 轮　·　当前倍率 ×'+mult,W/2,44);
    var face=flipping?((Math.floor(flipT*18)%2)?'正':'反'):(result||'？');
    var spin=flipping?Math.abs(Math.cos(flipT*10)):1;
    c.save();c.translate(W/2,220);c.scale(Math.max(.08,spin),1);
    c.fillStyle='#f4c95d';c.beginPath();c.arc(0,0,84,0,Math.PI*2);c.fill();
    c.strokeStyle='#b45309';c.lineWidth=6;c.beginPath();c.arc(0,0,84,0,Math.PI*2);c.stroke();
    c.fillStyle='#7c4a03';c.font='bold 52px sans-serif';c.fillText(face,0,18);c.restore();
    if(!flipping&&round<12){c.fillStyle='#a3e635';c.font='bold 17px sans-serif';c.fillText('选一面下注',W/2,358);}
    var b1={x:180,y:390,w:120,h:52},b2={x:340,y:390,w:120,h:52};
    c.fillStyle=guess==='正'&&!settled?'#a3e635':'rgba(34,197,94,.22)';c.fillRect(b1.x,b1.y,b1.w,b1.h);
    c.fillStyle=guess==='反'&&!settled?'#a3e635':'rgba(34,197,94,.22)';c.fillRect(b2.x,b2.y,b2.w,b2.h);
    c.fillStyle='#eafff2';c.font='bold 20px sans-serif';c.fillText('正 面',b1.x+60,b1.y+33);c.fillText('反 面',b2.x+60,b2.y+33);
    if(settled&&round<12){c.fillStyle='#f4c95d';c.font='bold 16px sans-serif';c.fillText(result===guess?'猜对了！+'+(10*mult):'猜错了，连胜中断',W/2,480);}
  }
  function choose(sx,sy){var b1={x:180,y:390,w:120,h:52},b2={x:340,y:390,w:120,h:52};
    if(sx>b1.x&&sx<b1.x+b1.w&&sy>b1.y&&sy<b1.y+b1.h)flip('正');
    else if(sx>b2.x&&sx<b2.x+b2.w&&sy>b2.y&&sy<b2.y+b2.h)flip('反');}
  function bind(){
    cv.addEventListener('pointerdown',function(e){var p=pxy(e);choose(p.x,p.y);e.preventDefault();});
    window.addEventListener('keydown',function(e){var k=e.key.toLowerCase();
      if(k==='a'||k==='arrowleft'){flip('正');e.preventDefault();}
      else if(k==='d'||k==='arrowright'){flip('反');e.preventDefault();}});
  }

  // ===== /游戏逻辑 =====
  function frame(now) {
    if (!running) return;
    var dt = Math.min(.05, (now - last) / 1000); last = now; T += dt;
    update(dt); draw();
    raf = requestAnimationFrame(frame);
  }
  function start() {
    $('overlay').classList.add('hidden');
    bestAtStart = YG.best(ID); score = 0; running = true; T = 0;
    reset(); hud();
    last = performance.now(); cancelAnimationFrame(raf);
    raf = requestAnimationFrame(frame);
    if (typeof onStart === 'function') onStart();
  }
  $('newBtn').addEventListener('click', function () { YG.click(); start(); });
  $('ovAgain').addEventListener('click', function () { YG.click(); start(); });
  if (typeof bind === 'function') bind();
  reset(); hud(); draw();
})();
