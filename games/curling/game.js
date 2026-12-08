(function () {
  'use strict';
  var ID = 'curling';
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

  var stone,angle,power,state,throws,scoreTotal,targets;
  function genTargets(){targets=[];for(var i=0;i<5;i++)targets.push({x:220+i*90,y:120+YG.randInt(3)*40,r:24});}
  function reset(){stone=null;angle=-Math.PI/2;power=0;state='aim';throws=0;scoreTotal=0;genTargets();setExtra('第 1/8 投');}
  function launch(){if(!running||state!=='aim')return;state='slide';
    stone={x:W/2,y:H-60,vx:Math.cos(angle)*power*2.4,vy:Math.sin(angle)*power*2.4};YG.click();}
  function update(dt){
    if(!running)return;
    if(state==='aim'){power+=.9*dtDir*dt;if(power>100||power<4)dtDir*=-1;power=Math.max(4,Math.min(100,power));}
    if(state==='slide'&&stone){stone.x+=stone.vx;stone.y+=stone.vy;stone.vx*=0.988;stone.vy*=0.988;
      if(stone.y<28||stone.x<20||stone.x>W-20||(Math.abs(stone.vx)+Math.abs(stone.vy))<.4){
        var hit=false;
        targets.forEach(function(t){if(Math.hypot(stone.x-t.x,stone.y-t.y)<t.r+16){
          var pts=Math.max(5,Math.round(28-Math.hypot(stone.x-t.x,stone.y-t.y)));
          addScore(pts);scoreTotal+=pts;hit=true;YG.good();t.x=220+YG.randInt(5)*90;t.y=120+YG.randInt(3)*40;}});
        if(!hit)YG.bad();
        throws++;state='aim';power=0;stone=null;
        if(throws>=8)finish('投掷结束','8 次投掷完成，命中得分 '+scoreTotal);
        else setExtra('第 '+(throws+1)+'/8 投');}}
  }
  var dtDir=1;
  function draw(){
    c.fillStyle='#eaf4f7';c.fillRect(0,0,W,H);
    c.fillStyle='#d7e9ee';c.fillRect(0,0,W,H);
    c.strokeStyle='#a8c8d0';c.lineWidth=1;
    for(var x=0;x<W;x+=60){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke();}
    for(var y=0;y<H;y+=60){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}
    c.fillStyle='rgba(34,197,94,.15)';c.beginPath();c.arc(W/2,180,110,0,Math.PI*2);c.fill();
    c.strokeStyle='#4ade80';c.lineWidth=2;c.beginPath();c.arc(W/2,180,110,0,Math.PI*2);c.stroke();
    targets.forEach(function(t){c.fillStyle='#f87171';c.beginPath();c.arc(t.x,t.y,t.r,0,Math.PI*2);c.fill();
      c.fillStyle='#fff';c.font='bold 13px sans-serif';c.textAlign='center';c.fillText('10',t.x,t.y+5);});
    c.fillStyle='#1f2937';c.font='bold 14px sans-serif';c.fillText('第 '+Math.min(throws+1,8)+'/8 投 · 击中红心得分',W/2,24);
    if(state==='aim'){
      c.save();c.translate(W/2,H-60);c.rotate(angle);
      c.strokeStyle='#1f2937';c.lineWidth=2;c.beginPath();c.moveTo(0,0);c.lineTo(0,-power*1.4);c.stroke();
      c.restore();
      c.fillStyle='#1f2937';c.beginPath();c.arc(W/2,H-60,16,0,Math.PI*2);c.fill();
      c.fillStyle='#374151';c.fillRect(20,H-28,(W-40)*power/100,8);
      c.fillStyle='#1f2937';c.font='bold 12px sans-serif';c.textAlign='left';c.fillText('力度',20,H-36);
      c.fillStyle='#2563eb';c.font='bold 13px sans-serif';c.textAlign='center';c.fillText('点击投出 / 空格发射',W/2,H-10);
    }
    if(stone){c.fillStyle='#1f2937';c.beginPath();c.arc(stone.x,stone.y,16,0,Math.PI*2);c.fill();
      c.fillStyle='#fff';c.beginPath();c.arc(stone.x-5,stone.y-5,5,0,Math.PI*2);c.fill();}
  }
  function aimAt(e){if(state!=='aim')return;var p=pxy(e);angle=Math.atan2(p.y-(H-60),p.x-W/2);}
  function bind(){
    cv.addEventListener('pointermove',function(e){aimAt(e);});
    cv.addEventListener('pointerdown',function(e){aimAt(e);launch();e.preventDefault();});
    window.addEventListener('keydown',function(e){var k=e.key.toLowerCase();
      if(k==='arrowleft'||k==='a'){angle-=.05;e.preventDefault();}
      else if(k==='arrowright'||k==='d'){angle+=.05;e.preventDefault();}
      else if(k===' '||k==='enter'){launch();e.preventDefault();}});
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
