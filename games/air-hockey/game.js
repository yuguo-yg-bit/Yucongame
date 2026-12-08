(function () {
  'use strict';
  var ID = 'air-hockey';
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

  var puck,px,py,goalW,scoreG,life,msg;
  function reset(){puck={x:W/2,y:H/2,vx:2.4,vy:1.8};px=W/2;py=H-70;scoreG=0;life=3;msg='';setExtra('进球 0');}
  function update(dt){
    if(!running)return;
    puck.x+=puck.vx;puck.y+=puck.vy;
    if(puck.x<16||puck.x>W-16){puck.vx*=-1;puck.x=Math.max(16,Math.min(W-16,puck.x));YG.click();}
    if(puck.y<16){puck.vy*=-1;puck.y=16;YG.click();}
    var d=Math.hypot(puck.x-px,puck.y-py);
    if(d<44&&puck.vy>0){var nx=(puck.x-px)/d,ny=(puck.y-py)/d,v=5.2;
      puck.vx=nx*v+(px-px)*.001;puck.vy=-Math.abs(ny*v)-2.6;
      puck.x=px+nx*44;puck.y=py+ny*44;YG.click();addScore(2);}
    if(puck.y>H-16){puck.vy*=-1;puck.y=H-16;}
    if(puck.y<46&&puck.x>W/2-goalW/2&&puck.x<W/2+goalW/2){scoreG++;addScore(40);YG.good();
      msg='进球！';setExtra('进球 '+scoreG);
      if(scoreG>=8)finish('胜利','打进 8 球，得分 '+score);
      puck={x:W/2,y:H/2,vx:(Math.random()<.5?-1:1)*2.4,vy:1.8};}
    if(msg){msgT2=(msgT2||0)-dt;if(msgT2<=0)msg='';}
  }
  var msgT2=0;
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.strokeStyle='rgba(74,222,128,.35)';c.lineWidth=2;c.strokeRect(20,20,W-40,H-40);
    c.beginPath();c.arc(W/2,H/2,54,0,Math.PI*2);c.stroke();
    c.beginPath();c.moveTo(W/2,20);c.lineTo(W/2,H-20);c.stroke();
    c.fillStyle='#a3e635';c.fillRect(W/2-goalW/2,20,goalW,8);
    c.fillStyle='#3b82f6';c.beginPath();c.arc(px,py,26,0,Math.PI*2);c.fill();
    c.fillStyle='rgba(255,255,255,.3)';c.beginPath();c.arc(px-7,py-7,8,0,Math.PI*2);c.fill();
    c.fillStyle='#f4c95d';c.beginPath();c.arc(puck.x,puck.y,15,0,Math.PI*2);c.fill();
    c.fillStyle='#86efac';c.font='bold 14px sans-serif';c.textAlign='center';c.fillText('把冰球撞进上方球门 · 进 8 球获胜',W/2,H-6);
    if(msg){c.fillStyle='#a3e635';c.font='bold 28px sans-serif';c.fillText(msg,W/2,110);}
  }
  function bind(){
    cv.addEventListener('pointermove',function(e){var p=pxy(e);px=Math.max(40,Math.min(W-40,p.x));py=Math.max(H/2,Math.min(H-40,p.y));});
    cv.addEventListener('pointerdown',function(e){var p=pxy(e);px=Math.max(40,Math.min(W-40,p.x));py=Math.max(H/2,Math.min(H-40,p.y));e.preventDefault();});
    window.addEventListener('keydown',function(e){var k=e.key.toLowerCase();
      if(k==='arrowleft'||k==='a'){px=Math.max(40,px-22);e.preventDefault();}
      else if(k==='arrowright'||k==='d'){px=Math.min(W-40,px+22);e.preventDefault();}
      else if(k==='arrowup'||k==='w'){py=Math.max(H/2,py-22);e.preventDefault();}
      else if(k==='arrowdown'||k==='s'){py=Math.min(H-40,py+22);e.preventDefault();}});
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
