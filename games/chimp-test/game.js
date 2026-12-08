(function () {
  'use strict';
  var ID = 'chimp-test';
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

  var seq,shown,input,level,phase,timer,msg;
  function gen(){var n=3+level;seq=[];for(var i=0;i<n;i++)seq.push(1+YG.randInt(9));shown=0;input=[];phase='show';timer=0;msg='记住数字顺序';}
  function reset(){level=0;gen();setExtra('关卡 1');}
  function update(dt){
    if(!running)return;timer+=dt;
    if(phase==='show'){var step=.62;shown=Math.min(seq.length,Math.floor(timer/step));
      if(shown>=seq.length&&timer>seq.length*step+.4){phase='input';timer=0;msg='按刚才顺序点出数字';}}
    else if(phase==='wrong'){if(timer>.9){gen();}}
    else if(phase==='right'){if(timer>1){level++;gen();setExtra('关卡 '+(level+1));}}
  }
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.fillStyle='#86efac';c.font='bold 16px sans-serif';c.textAlign='center';c.fillText(msg,W/2,40);
    c.fillStyle='#f4c95d';c.font='bold 14px sans-serif';c.fillText('关卡 '+(level+1)+'　长度 '+(3+level),W/2,70);
    if(phase==='show'){
      var idx=Math.min(seq.length-1,Math.floor(timer/.62));
      if(timer<seq.length*.62+.4){
        c.fillStyle='rgba(163,230,53,.25)';c.fillRect(W/2-90,150,180,180);
        c.strokeStyle='#a3e635';c.lineWidth=3;c.strokeRect(W/2-90,150,180,180);
        c.fillStyle='#eafff2';c.font='bold 100px sans-serif';c.fillText(seq[idx],W/2,270);}
    }else{
      c.fillStyle='rgba(4,20,12,.8)';c.fillRect(W/2-110,140,220,70);
      c.fillStyle='#a3e635';c.font='bold 32px sans-serif';c.fillText(input.join(' ')||'…',W/2,186);
      for(var i=1;i<=9;i++){var x=170+((i-1)%3)*100,y=270+Math.floor((i-1)/3)*70;
        c.fillStyle='rgba(34,197,94,.2)';c.fillRect(x,y,84,58);
        c.strokeStyle='#4ade80';c.lineWidth=2;c.strokeRect(x,y,84,58);
        c.fillStyle='#eafff2';c.font='bold 28px sans-serif';c.fillText(i,x+42,y+38);}
    }
    if(phase==='right'){c.fillStyle='#a3e635';c.font='bold 30px sans-serif';c.fillText('✓ 答对了！',W/2,505);}
    if(phase==='wrong'){c.fillStyle='#f87171';c.font='bold 30px sans-serif';c.fillText('✗ 正确答案：'+seq.join(' '),W/2,505);}
  }
  function press(n){
    if(phase!=='input')return;
    input.push(n);YG.click();
    var ok=true;for(var i=0;i<input.length;i++)if(input[i]!==seq[i]){ok=false;break;}
    if(!ok){phase='wrong';timer=0;YG.bad();return;}
    if(input.length===seq.length){phase='right';timer=0;addScore(10+level*5);YG.good();
      if(level>=9)finish('全部通关','10 关全部完成，最终得分 '+score);}
  }
  function bind(){
    cv.addEventListener('pointerdown',function(e){var p=pxy(e);
      for(var i=1;i<=9;i++){var x=170+((i-1)%3)*100,y=270+Math.floor((i-1)/3)*70;
        if(p.x>x&&p.x<x+84&&p.y>y&&p.y<y+58){press(i);break;}}e.preventDefault();});
    window.addEventListener('keydown',function(e){var n=parseInt(e.key,10);if(n>=1&&n<=9){press(n);e.preventDefault();}});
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
