(function () {
  'use strict';
  var ID = 'slope-run';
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

  var bx,obs,coins,distance,life,lane,scored;
  var COLS=[100,220,340,460,540];
  function reset(){bx=W/2;obs=[];coins=[];distance=0;life=3;lane=2;spawnT=0;scored=0;setExtra('生命 3');}
  var spawnT;
  function spawn(){var ln=YG.randInt(5);obs.push({x:COLS[ln],y:-30,w:44,h:44,c:['#f87171','#fb923c','#facc15'][YG.randInt(3)]});
    if(Math.random()<.6){var ln2=YG.randInt(5);if(ln2!==ln)coins.push({x:COLS[ln2],y:-30});}}
  function update(dt){
    if(!running)return;
    distance+=dt*24;var sc=Math.floor(distance/5);if(sc>scored){addScore((sc-scored)*8);scored=sc;}
    spawnT-=dt;if(spawnT<=0){spawn();spawnT=.62+Math.random()*.5;}
    for(var i=obs.length-1;i>=0;i--){var o=obs[i];o.y+=260*dt;
      if(Math.abs(o.x-bx)<30&&Math.abs(o.y-360)<26){obs.splice(i,1);life--;setExtra('生命 '+Math.max(0,life));YG.bad();
        if(life<=0){finish('撞上障碍','跑了 '+Math.floor(distance)+' 米，得分 '+score);return;}}
      else if(o.y>H+40)obs.splice(i,1);}
    for(var j=coins.length-1;j>=0;j--){var cc=coins[j];cc.y+=260*dt;
      if(Math.abs(cc.x-bx)<34&&Math.abs(cc.y-360)<28){coins.splice(j,1);addScore(30);YG.good();}
      else if(cc.y>H+40)coins.splice(j,1);}
  }
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.fillStyle='#0f2b1c';c.fillRect(70,0,W-140,H);
    for(var i=0;i<5;i++){c.strokeStyle='rgba(74,222,128,.22)';c.beginPath();c.moveTo(COLS[i]-30,0);c.lineTo(COLS[i]-30,H);c.stroke();}
    var off=(distance*4)%60;
    for(var y=-60+off;y<H;y+=60){c.strokeStyle='rgba(74,222,128,.14)';c.beginPath();c.moveTo(70,y);c.lineTo(W-70,y);c.stroke();}
    obs.forEach(function(o){c.fillStyle=o.c;c.fillRect(o.x-22,o.y-22,44,44);
      c.fillStyle='rgba(0,0,0,.2)';c.fillRect(o.x-22,o.y+14,44,8);});
    coins.forEach(function(cc){c.fillStyle='#f4c95d';c.beginPath();c.arc(cc.x,cc.y,13,0,Math.PI*2);c.fill();
      c.fillStyle='#b45309';c.font='bold 15px sans-serif';c.textAlign='center';c.fillText('¥',cc.x,cc.y+5);});
    c.fillStyle='#a3e635';c.beginPath();c.arc(bx,360,17,0,Math.PI*2);c.fill();
    c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.arc(bx-5,354,5,0,Math.PI*2);c.fill();
    c.fillStyle='#eafff2';c.font='bold 15px sans-serif';c.fillText(Math.floor(distance)+' m',W/2,30);
  }
  function bind(){
    cv.addEventListener('pointerdown',function(e){var x=pxy(e).x;bx=Math.max(80,Math.min(W-80,x));e.preventDefault();});
    cv.addEventListener('pointermove',function(e){if(e.buttons)bx=Math.max(80,Math.min(W-80,pxy(e).x));});
    window.addEventListener('keydown',function(e){var k=e.key.toLowerCase();
      if(k==='arrowleft'||k==='a'){bx=Math.max(80,bx-84);e.preventDefault();}
      else if(k==='arrowright'||k==='d'){bx=Math.min(W-80,bx+84);e.preventDefault();}});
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
