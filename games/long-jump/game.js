(function () {
  'use strict';
  var ID = 'long-jump';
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

  var runSpeed,state,distance,bestDist,attempts,result,timing;
  function reset(){runSpeed=0;state='run';distance=0;bestDist=0;attempts=0;result='';timing=0;setExtra('最好 0m');}
  function jump(){if(!running||state!=='run')return;state='fly';timing=0;YG.click();}
  function update(dt){
    if(!running)return;
    if(state==='run'){runSpeed=Math.min(100,runSpeed+22*dt);}
    else if(state==='fly'){
      timing+=dt;
      if(timing>1.5){state='land';
        distance=Math.round(3+runSpeed*.09+(timing>.9?8:timing*8));
        if(timing>.9)distance-=(timing-.9)*10|0;
        distance=Math.max(1,distance);
        if(distance>bestDist){bestDist=distance;addScore(distance*3);YG.good();result='新纪录 '+distance+'m';}
        else{addScore(distance);result='本次 '+distance+'m';}
        setExtra('最好 '+bestDist+'m');attempts++;
        if(attempts>=6)finish('6 次试跳结束','最好成绩 '+bestDist+'m，得分 '+score);
      }
    }
    else if(state==='land'){if(timing>2.2){state='run';runSpeed=0;result='';}}
  }
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    var grd=c.createLinearGradient(0,0,0,H);grd.addColorStop(0,'#122b1d');grd.addColorStop(1,'#0a1710');
    c.fillStyle=grd;c.fillRect(0,0,W,H);
    c.fillStyle='#1a4b2e';c.fillRect(0,360,W,120);
    for(var i=0;i<6;i++){c.fillStyle='rgba(255,255,255,.08)';c.fillRect(120+i*90,348,60,12);}
    var x=state==='run'?140:(state==='fly'?140+Math.min(timing,1.5)*180:320);
    var y=state==='fly'?340-Math.sin(Math.min(timing/1.5,1)*Math.PI)*130:340;
    c.fillStyle='#f4c95d';c.beginPath();c.arc(x,y-24,12,0,Math.PI*2);c.fill();
    c.strokeStyle='#eafff2';c.lineWidth=6;c.beginPath();c.moveTo(x,y-12);c.lineTo(x,y+14);c.stroke();
    c.beginPath();c.moveTo(x,y+14);c.lineTo(x-12,y+30);c.moveTo(x,y+14);c.lineTo(x+12,y+30);c.stroke();
    c.beginPath();c.moveTo(x,y-6);c.lineTo(x-18,y+6);c.moveTo(x,y-6);c.lineTo(x+18,y+4);c.stroke();
    c.strokeStyle='#86efac';c.lineWidth=4;c.beginPath();c.moveTo(x-6,y+30);c.lineTo(x+30,y+30);c.stroke();
    c.fillStyle='#86efac';c.font='bold 15px sans-serif';c.textAlign='center';
    c.fillText('第 '+Math.min(attempts+1,6)+'/6 次 · 助跑速度 '+Math.round(runSpeed)+'%',W/2,32);
    c.fillStyle='rgba(34,197,94,.3)';c.fillRect(180,60,280,14);
    c.fillStyle='#a3e635';c.fillRect(180,60,280*runSpeed/100,14);
    c.fillStyle='#f4c95d';c.font='bold 16px sans-serif';c.fillText(result||'空格/点击起跳，落点越远越好',W/2,100);
    c.fillStyle='#eafff2';c.font='bold 22px sans-serif';c.fillText('本次 '+distance+'m　最好 '+bestDist+'m',W/2,470);
    if(state==='run'){c.fillStyle='#a3e635';c.font='bold 13px sans-serif';c.fillText('助跑中… 按空格起跳',W/2,140);}
  }
  function bind(){
    cv.addEventListener('pointerdown',function(e){jump();e.preventDefault();});
    window.addEventListener('keydown',function(e){if(e.key===' '||e.key==='enter'){jump();e.preventDefault();}});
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
