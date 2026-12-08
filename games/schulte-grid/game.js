(function () {
  'use strict';
  var ID = 'schulte-grid';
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

  var nums,next,startT,elapsed,done;
  function reset(){nums=[];for(var i=1;i<=25;i++)nums.push(i);YG.shuffle(nums);next=1;startT=performance.now();elapsed=0;done=false;setExtra('目标 1');}
  function update(dt){if(!running||done)return;elapsed=(performance.now()-startT)/1000;setExtra('用时 '+elapsed.toFixed(1)+'s');}
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.fillStyle='#86efac';c.font='bold 16px sans-serif';c.textAlign='center';c.fillText('按 1 → 25 顺序依次点击，越快越好',W/2,34);
    c.fillStyle='#f4c95d';c.font='bold 15px sans-serif';c.fillText('下一个：'+next,W/2,62);
    for(var i=0;i<25;i++){var r=Math.floor(i/5),cc=i%5,x=96+cc*90,y=90+r*70;
      c.fillStyle=nums[i]<next?'rgba(74,222,128,.08)':'rgba(34,197,94,.18)';c.fillRect(x,y,80,60);
      c.strokeStyle=nums[i]===next?'#a3e635':'rgba(74,222,128,.4)';c.lineWidth=nums[i]===next?3:1;c.strokeRect(x,y,80,60);
      c.fillStyle=nums[i]<next?'#4b7a5e':(nums[i]===next?'#a3e635':'#eafff2');
      c.font='bold '+(nums[i]===next?'26':'22')+'px sans-serif';c.fillText(nums[i],x+40,y+38);}
  }
  function click(x,y){if(!running||done)return;
    for(var i=0;i<25;i++){var r=Math.floor(i/5),cc=i%5,bx=96+cc*90,by=90+r*70;
      if(x>bx&&x<bx+80&&y>by&&y<by+60){if(nums[i]===next){next++;YG.click();
          if(next>25){done=true;var t=elapsed;var sc=Math.max(100,Math.round(3000/t));addScore(sc);YG.good();
            finish('全部完成','用时 '+t.toFixed(2)+' 秒，速度得分 '+sc);setExtra('完成');}
          else setExtra('目标 '+next);}
        else{YG.bad();}return;}}}
  function bind(){cv.addEventListener('pointerdown',function(e){click(pxy(e).x,pxy(e).y);e.preventDefault();});
    window.addEventListener('keydown',function(e){var n=parseInt(e.key,10);if(!isNaN(n)){for(var i=0;i<25;i++)if(nums[i]===n){click(96+(i%5)*90+40,90+Math.floor(i/5)*70+30);break;}}});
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
