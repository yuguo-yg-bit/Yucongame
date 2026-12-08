(function () {
  'use strict';
  var ID = 'pop-it';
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

  var cells=[],timeLeft,bubbleBurst=[];
  function board(){cells=[];for(var r=0;r<4;r++)for(var i=0;i<6;i++)cells.push({x:78+i*82,y:86+r*88,on:true,s:1,pop:0,hue:(r*6+i)*22%360});}
  function reset(){timeLeft=30;board();bubbleBurst=[];setExtra('时间 30');}
  function update(dt){
    if(!running)return;
    timeLeft-=dt;setExtra('时间 '+Math.max(0,Math.ceil(timeLeft)));
    for(var i=0;i<cells.length;i++)if(cells[i].pop>0)cells[i].pop-=dt*3;
    if(timeLeft<=0){var left=cells.filter(function(c){return c.on;}).length;finish('时间到','30 秒结束，剩余 '+left+' 颗未戳破');}
  }
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.fillStyle='rgba(74,222,128,.06)';for(var g=0;g<W;g+=48)c.fillRect(g,0,1,H);
    cells.forEach(function(b){
      if(!b.on){c.fillStyle='rgba(74,222,128,.08)';c.beginPath();c.arc(b.x,b.y,30,0,Math.PI*2);c.fill();return;}
      var rr=31*(b.pop>0?(1+b.pop*.25):1);
      c.fillStyle='hsla('+b.hue+',70%,55%,.28)';c.beginPath();c.arc(b.x,b.y+3,rr,0,Math.PI*2);c.fill();
      c.fillStyle='hsla('+b.hue+',80%,62%,.9)';c.beginPath();c.arc(b.x,b.y,rr,0,Math.PI*2);c.fill();
      c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(b.x-9,b.y-10,8,0,Math.PI*2);c.fill();
    });
    c.fillStyle='#86efac';c.font='bold 14px sans-serif';c.textAlign='center';c.fillText('戳破全部泡泡，30 秒倒计时',W/2,34);
  }
  function hit(p){for(var i=0;i<cells.length;i++){var b=cells[i];if(b.on&&Math.hypot(p.x-b.x,p.y-b.y)<32){b.on=false;addScore(10);YG.good();
    if(cells.every(function(x){return !x.on;})){addScore(120);finish('全部戳破','太棒了，整板清空奖励 +120！');}return true;}}return false;}
  function bind(){
    cv.addEventListener('pointerdown',function(e){hit(pxy(e));e.preventDefault();});
    window.addEventListener('keydown',function(e){
      if(!running)return;
      var k=e.key.toLowerCase(),idx={q:0,w:1,e:2,r:3,t:4,y:5,a:6,s:7,d:8,f:9,g:10,h:11,z:12,x:13,c:14,v:15,b:16,n:17,m:18}[k];
      if(idx!==undefined){hit({x:78+(idx%6)*82,y:86+Math.floor(idx/6)*88});e.preventDefault();}
    });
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
