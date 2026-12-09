(function () {
  'use strict';
  var ID = 'dice-path';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 520, H = 460;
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
  
  var N=30, path, pos, money, stars, rolling, rollVal, rollT, done;
  function reset() {
    path=[]; pos=0; money=0; stars=0; rolling=false; rollVal=0; rollT=0; done=false;
    for(var i=0;i<N;i++){ var r=Math.random(); path.push(r<.18?'coin':r<.28?'star':r<.34?'bomb':'empty'); }
    path[N-1]='goal';
  }
  function getExtra() { return pos+' / '+N; }
  function roll() {
    if (rolling||done||!running) return; rolling=true; rollT=.7; rollVal=0; YG.click();
  }
  function onKey(e){ if(e.key===' '||e.key==='enter'){roll();e.preventDefault();} }
  function onDown(p){ if(p.y>360) roll(); }
  function land() {
    var cell=path[pos];
    if(cell==='coin'){money+=50;addScore(50);YG.good();}
    else if(cell==='star'){stars++;addScore(120);YG.good();}
    else if(cell==='bomb'){money=Math.max(0,money-40);addScore(-30);YG.bad();}
    else YG.click();
    if(pos>=N-1){done=true;addScore(300+money+stars*100);YG.good();finish('抵达终点','金币 ¥'+money+' · 星星 '+stars);}
  }
  function update(dt){
    if(!rolling)return; rollT-=dt;
    if(rollT>0){ rollVal=1+YG.randInt(6); }
    else { rolling=false; pos=Math.min(N-1,pos+rollVal); land(); }
  }
  function draw() {
    c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
    var cols=6, cw=72, ch=52, ox=40, oy=30;
    for(var i=0;i<N;i++){
      var row=Math.floor(i/cols), col=(row%2===0)?i%cols:(cols-1-i%cols);
      var x=ox+col*cw, y=oy+row*ch;
      c.fillStyle=i===pos?'#166534':'#10261a'; c.fillRect(x,y,cw-6,ch-6);
      c.strokeStyle='rgba(74,222,128,.2)'; c.strokeRect(x,y,cw-6,ch-6);
      var ic=path[i]==='coin'?'🪙':path[i]==='star'?'⭐':path[i]==='bomb'?'💣':path[i]==='goal'?'🏁':'';
      c.font='20px sans-serif'; c.textAlign='center'; c.fillText(ic,x+(cw-6)/2,y+30);
    }
    c.fillStyle='rgba(4,20,12,.9)'; c.fillRect(0,356,W,104);
    c.fillStyle='#a3e635'; c.font='bold 16px sans-serif'; c.textAlign='center';
    c.fillText(rolling?('掷骰中… '+rollVal):'点击此处 / 空格 掷骰',W/2,384);
    c.fillStyle='#86efac'; c.font='13px sans-serif'; c.fillText('金币 ¥'+money+'　星星 '+stars+'　步数 '+pos+'/'+N,W/2,414);
    c.fillStyle='#f4c95d'; c.font='12px sans-serif'; c.fillText('🪙+50  ⭐+120  💣-30  🏁+300',W/2,440);
  }

  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
