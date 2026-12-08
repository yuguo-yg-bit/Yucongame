(function () {
  'use strict';
  var ID = 'mahjong-solitaire';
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

  var tiles,pairs,sel,timeLeft,level;
  var KIND=['🀀','🀁','🀂','🀃','🀄','🀅','🀆','🀇','🀈','🀉','🀊','🀋','🀌','🀍','🀎','🀏','🀐','🀑','🀒'];
  function gen(){
    var n=8+level*2;pairs=[];
    for(var i=0;i<n;i++){var k=KIND[YG.randInt(KIND.length)];
      pairs.push({k:k,removed:false,id:i*2},{k:k,removed:false,id:i*2+1});}
    YG.shuffle(pairs);tiles=pairs;
  }
  function reset(){level=0;gen();sel=null;timeLeft=90;setExtra('关卡 1');}
  function left(){return tiles.filter(function(t){return !t.removed;}).length;}
  function update(dt){if(!running)return;timeLeft-=dt;setExtra('时间 '+Math.max(0,Math.ceil(timeLeft)));
    if(timeLeft<=0)finish('时间到','剩余 '+left()+' 张未消除');}
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.fillStyle='#86efac';c.font='bold 14px sans-serif';c.textAlign='center';c.fillText('找出相同牌面配对消除 · 关卡 '+(level+1)+' · 剩余 '+left()+' 张',W/2,30);
    c.fillStyle='#f4c95d';c.font='bold 13px sans-serif';c.fillText('时间 '+Math.max(0,Math.ceil(timeLeft))+'s',W/2,52);
    var n=tiles.length,cols=6,rows=Math.ceil(n/cols),tw=76,th=62,x0=(W-cols*tw)/2,y0=74;
    tiles.forEach(function(t,i){if(t.removed)return;
      var x=x0+(i%cols)*tw,y=y0+Math.floor(i/cols)*th;
      c.fillStyle=sel===t?'rgba(163,230,53,.4)':'rgba(34,197,94,.18)';c.fillRect(x+3,y+3,tw-6,th-6);
      c.strokeStyle=sel===t?'#a3e635':'rgba(74,222,128,.4)';c.lineWidth=sel===t?3:1;c.strokeRect(x+3,y+3,tw-6,th-6);
      c.fillStyle='#eafff2';c.font='bold 30px sans-serif';c.fillText(t.k,x+tw/2,y+th/2+11);});
  }
  function tap(x,y){
    var cols=6,tw=76,th=62,x0=(W-cols*tw)/2,y0=74;
    for(var i=0;i<tiles.length;i++){var t=tiles[i];if(t.removed)continue;
      var tx=x0+(i%cols)*tw,ty=y0+Math.floor(i/cols)*th;
      if(x>tx&&x<tx+tw&&y>ty&&y<ty+th){
        if(sel===t){sel=null;return;}
        if(!sel){sel=t;YG.click();return;}
        if(sel.k===t.k){sel.removed=true;t.removed=true;sel=null;addScore(20);YG.good();
          if(left()===0){addScore(60+level*20);level++;
            if(level>=5)finish('全部通关','5 关全部完成，得分 '+score);else{gen();timeLeft=90;setExtra('关卡 '+(level+1));}}
        }else{sel=t;YG.bad();}
        return;}}
  }
  function bind(){cv.addEventListener('pointerdown',function(e){var p=pxy(e);tap(p.x,p.y);e.preventDefault();});
    window.addEventListener('keydown',function(e){if(e.key.toLowerCase()==='r'){reset();YG.click();}});}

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
