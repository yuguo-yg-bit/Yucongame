(function () {
  'use strict';
  var ID = 'number-climb';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 520, H = 560;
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
    $('ovAgain').textContent = '再玩一次';
    $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
    if (typeof onFinish === 'function') onFinish();
  }
  function pxy(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; }

  var N=5, PAD=10, nums=[], next=1, total=25, t=0, started=false;
  function reset(){ nums=[]; var grid=[]; for(var i=0;i<N*N;i++)grid.push(i+1); YG.shuffle(grid);
    var cs=(W-2*PAD)/N;
    for(var i=0;i<N;i++)for(var j=0;j<N;j++)nums.push({x:PAD+j*cs+cs/2,y:PAD+i*cs+cs/2,val:grid[i*N+j],cs:cs});
    next=1; started=false; t=0;
  }
  function getExtra(){ return next; }
  function onDown(p){
    if(!running)return; started=true;
    for(var i=0;i<nums.length;i++){var n=nums[i];
      if(Math.abs(p.x-n.x)<n.cs/2-2&&Math.abs(p.y-n.y)<n.cs/2-2){
        if(n.val===next){next++;addScore(10+Math.floor(next/5)*2);YG.good();
          if(next>total){var bonus=Math.max(0,600-Math.floor(t*8));addScore(bonus);YG.good();finish('全部踩完','用时 '+t.toFixed(1)+'s');}}
        else{ YG.bad(); next=1; addScore(-5); }
        return;}}
  }
  function onKey(e){ var n=parseInt(e.key,10); if(n>=1&&n<=25&&n===next){onDown({x:0,y:0});/* 键盘用查找 */}
    if(/^[0-9]+$/.test(e.key)){ var v=parseInt(e.key,10);
      if(v>=1&&v<=25){ for(var i=0;i<nums.length;i++)if(nums[i].val===v){onDown({x:nums[i].x,y:nums[i].y});break;} } }
  }
  function update(dt){ if(started)t+=dt; }
  function draw(){
    c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
    nums.forEach(function(n){
      var isNext=n.val===next, isDone=n.val<next;
      c.fillStyle=isDone?'#14532d':isNext?'#166534':'rgba(255,255,255,.05)';
      c.fillRect(n.x-n.cs/2+2,n.y-n.cs/2+2,n.cs-4,n.cs-4);
      c.strokeStyle=isNext?'#a3e635':'rgba(74,222,128,.2)'; c.lineWidth=isNext?3:1;
      c.strokeRect(n.x-n.cs/2+2,n.y-n.cs/2+2,n.cs-4,n.cs-4);
      c.fillStyle=isDone?'#4ade80':isNext?'#eafff2':'#8fae9e';
      c.font='bold '+Math.floor(n.cs*.5)+'px sans-serif'; c.textAlign='center'; c.textBaseline='middle';
      c.fillText(n.val,n.x,n.y);
    });
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,H-26,W,26);
    c.fillStyle='#a3e635'; c.font='bold 13px sans-serif'; c.textAlign='left'; c.textBaseline='alphabetic';
    c.fillText('下一个 '+next+' / '+total+' · 用时 '+t.toFixed(1)+'s',10,H-8);
  }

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
  cv.addEventListener('pointerdown', function (e) { if (typeof onDown === 'function') onDown(pxy(e), e); });
  cv.addEventListener('pointermove', function (e) { if (typeof onMove === 'function') onMove(pxy(e), e); });
  window.addEventListener('pointerup', function (e) { if (typeof onUp === 'function') onUp(null, e); e && e.preventDefault && 0; });
  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
