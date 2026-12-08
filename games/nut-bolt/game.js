(function () {
  'use strict';
  var ID = 'nut-bolt';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 900, H = 480;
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

  var bolts,holes,level,combo;
  var COL=['#f87171','#facc15','#38bdf8','#c084fc','#4ade80'];
  function gen(){
    bolts=[];holes=[];
    var n=6+level;
    for(var i=0;i<n;i++){var ci=YG.randInt(Math.min(4,3+level));
      holes.push({x:80+i*76,y:392,ci:ci,done:false});
      bolts.push({x:80+YG.randInt(7)*72,y:160+YG.randInt(2)*80,ci:ci,placed:false});}
    YG.shuffle(bolts);
    for(var j=0;j<bolts.length;j++)bolts[j].x=90+(j%7)*70;
  }
  function reset(){level=0;combo=0;gen();setExtra('关卡 1');}
  function update(dt){}
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.fillStyle='#86efac';c.font='bold 15px sans-serif';c.textAlign='center';c.fillText('关卡 '+(level+1)+' · 把螺丝拧进同色的孔',W/2,32);
    c.fillStyle='#f4c95d';c.font='bold 12px sans-serif';c.fillText('连击 ×'+combo,W/2,56);
    bolts.forEach(function(b,i){
      if(b.placed)return;
      c.fillStyle='rgba(255,255,255,.06)';c.fillRect(b.x-24,b.y-24,48,48);
      c.fillStyle=COL[b.ci];c.beginPath();c.arc(b.x,b.y,18,0,Math.PI*2);c.fill();
      c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=3;c.beginPath();c.moveTo(b.x-10,b.y);c.lineTo(b.x+10,b.y);c.stroke();
      c.fillStyle='#86efac';c.font='bold 11px sans-serif';c.fillText(i+1,b.x,b.y-30);});
    holes.forEach(function(h){
      c.fillStyle=h.done?'rgba(74,222,128,.12)':'rgba(255,255,255,.07)';
      c.beginPath();c.arc(h.x,h.y,22,0,Math.PI*2);c.fill();
      c.strokeStyle=COL[h.ci];c.lineWidth=3;c.beginPath();c.arc(h.x,h.y,22,0,Math.PI*2);c.stroke();
      c.strokeStyle=COL[h.ci];c.lineWidth=2;c.beginPath();c.moveTo(h.x-11,h.y);c.lineTo(h.x+11,h.y);c.stroke();});
  }
  function pickBolt(x,y){for(var i=0;i<bolts.length;i++){var b=bolts[i];if(!b.placed&&Math.abs(x-b.x)<26&&Math.abs(y-b.y)<26)return i;}return -1;}
  function tryPlace(bi,hx,hy){
    var b=bolts[bi];if(b.placed)return;
    for(var i=0;i<holes.length;i++){var h=holes[i];
      if(Math.hypot(hx-h.x,hy-h.y)<28){
        if(h.done){YG.bad();return;}
        if(h.ci===b.ci){b.placed=true;h.done=true;combo++;addScore(10+combo*2);YG.good();
          if(bolts.every(function(x){return x.placed;})){
            addScore(40+level*10);level++;combo=0;
            if(level>=6)finish('全部通关','6 关全部完成，得分 '+score);else gen();setExtra('关卡 '+(level+1));}
        }else{combo=0;YG.bad();}
        return;}}
  }
  function bind(){
    cv.addEventListener('pointerdown',function(e){var p=pxy(e),bi=pickBolt(p.x,p.y);if(bi>=0)tryPlace(bi,p.x,p.y);e.preventDefault();});
    window.addEventListener('keydown',function(e){var n=parseInt(e.key,10);if(!isNaN(n)&&n>=1&&n<=bolts.length){
      var bi=n-1,b=bolts[bi];if(!b.placed){for(var i=0;i<holes.length;i++){var h=holes[i];if(!h.done&&h.ci===b.ci){tryPlace(bi,h.x,h.y);break;}}}
      e.preventDefault();}});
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
