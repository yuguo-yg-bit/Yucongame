(function () {
  'use strict';
  var ID = 'keep-up';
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

  var bx,by,bvx,bvy,px,lives,hitCount;
  function reset(){bx=W/2;by=300;bvx=2.6;bvy=-3.2;px=W/2;lives=3;hitCount=0;setExtra('生命 3');}
  function update(dt){
    if(!running)return;
    bx+=bvx;by+=bvy;bvy+=.045;
    if(bx<12){bx=12;bvx=Math.abs(bvx);}
    if(bx>W-12){bx=W-12;bvx=-Math.abs(bvx);}
    if(bvy>0&&by>436&&by<452&&Math.abs(bx-px)<52){by=436;bvy=-Math.abs(bvy)*1.02;bvx+= (bx-px)*.02;hitCount++;
      addScore(5+Math.min(20,hitCount));YG.click();}
    if(by>H+20){lives--;setExtra('生命 '+Math.max(0,lives));YG.bad();
      if(lives<=0){finish('球落地了','共接住 '+hitCount+' 次，得分 '+score);return;}
      hitCount=0;bx=W/2;by=260;bvx=(Math.random()<.5?-1:1)*2.6;bvy=-3.2;}
  }
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.strokeStyle='rgba(74,222,128,.12)';for(var i=0;i<W;i+=48){c.beginPath();c.moveTo(i,0);c.lineTo(i,H);c.stroke();}
    c.fillStyle='#a3e635';c.fillRect(px-52,442,104,12);
    c.fillStyle='#22c55e';c.fillRect(px-52,442,104,4);
    var grd=c.createRadialGradient(bx,by,2,bx,by,16);grd.addColorStop(0,'#fff');grd.addColorStop(1,'#a3e635');
    c.fillStyle=grd;c.beginPath();c.arc(bx,by,15,0,Math.PI*2);c.fill();
    c.fillStyle='#86efac';c.font='bold 14px sans-serif';c.textAlign='center';c.fillText('接住 '+hitCount+' 次　生命 '+lives,W/2,32);
  }
  function bind(){
    cv.addEventListener('pointermove',function(e){px=Math.max(52,Math.min(W-52,pxy(e).x));});
    cv.addEventListener('pointerdown',function(e){px=Math.max(52,Math.min(W-52,pxy(e).x));e.preventDefault();});
    window.addEventListener('keydown',function(e){var k=e.key.toLowerCase();
      if(k==='arrowleft'||k==='a'){px=Math.max(52,px-30);e.preventDefault();}
      else if(k==='arrowright'||k==='d'){px=Math.min(W-52,px+30);e.preventDefault();}});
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
