(function () {
  'use strict';
  var ID = 'emoji-quiz';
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

  var QUIZ=[
    {q:'🔥 + 🐱 = ？',a:['喵喵起飞','烤小猫','暴躁猫咪','火猫'],i:1},
    {q:'🐟 + 🍅 = ？',a:['番茄鱼','鱼缸','鱼番茄','茄鱼'],i:0},
    {q:'🌧️ + ☂️ = ？',a:['雨伞','下雨打伞','晴天','雨衣'],i:1},
    {q:'🐎 + 🏇 = ？',a:['赛马','骑马','木马','马术'],i:0},
    {q:'📱 + 📞 = ？',a:['打电话','手机','电话机','短信'],i:1},
    {q:'🍎 + 🍐 + 🍇 = ？',a:['水果拼盘','果汁','果园','果茶'],i:0},
    {q:'🚗 + 🛣️ = ？',a:['堵车','公路','开车上路','停车场'],i:2},
    {q:'⭐ + 🌙 = ？',a:['星月夜','月亮','星星','夜晚'],i:0},
    {q:'👨‍🍳 + 🍰 = ？',a:['蛋糕店','厨师做蛋糕','烘焙','甜点师'],i:1},
    {q:'🐝 + 🍯 = ？',a:['蜂蜜','蜜蜂采蜜','蜂巢','养蜂'],i:0},
    {q:'📚 + 🎓 = ？',a:['毕业','图书馆','上学读书','学生'],i:2},
    {q:'🌱 + 💧 + ☀️ = ？',a:['浇水','植物生长','花洒','种花'],i:1}
  ];
  var qn,lock,timeLeft,scoreE,streak;
  function reset(){qn=0;lock=false;timeLeft=75;scoreE=0;streak=0;setExtra('第 1/12 题');}
  function update(dt){if(!running)return;timeLeft-=dt;setExtra('时间 '+Math.max(0,Math.ceil(timeLeft)));
    if(timeLeft<=0)finish('时间到','答对 '+(scoreE/10)+' 题，得分 '+score);}
  function draw(){
    if(qn>=QUIZ.length){finish('全部答完','12 题完成，得分 '+score);return;}
    var q=QUIZ[qn];
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.fillStyle='#86efac';c.font='bold 15px sans-serif';c.textAlign='center';c.fillText('第 '+(qn+1)+'/12 题 · 看图猜词',W/2,34);
    c.fillStyle='#f4c95d';c.font='bold 14px sans-serif';c.fillText('剩余 '+Math.max(0,Math.ceil(timeLeft))+'s · 连对 '+streak,W/2,60);
    c.fillStyle='rgba(34,197,94,.14)';c.fillRect(90,90,W-180,120);
    c.fillStyle='#eafff2';c.font='bold 46px sans-serif';c.fillText(q.q,W/2,162);
    q.a.forEach(function(opt,i){var x=90+(i%2)*300,y=250+Math.floor(i/2)*80;
      c.fillStyle='rgba(34,197,94,.18)';c.fillRect(x,y,280,64);
      c.strokeStyle='rgba(74,222,128,.5)';c.lineWidth=2;c.strokeRect(x,y,280,64);
      c.fillStyle='#eafff2';c.font='bold 18px sans-serif';c.fillText((i+1)+'. '+opt,x+140,y+38);});
  }
  function answer(i){if(lock||qn>=QUIZ.length)return;lock=true;
    var q=QUIZ[qn];if(i===q.i){streak++;addScore(10+streak*2);YG.good();}else{streak=0;YG.bad();}
    qn++;if(qn>=QUIZ.length){finish('全部答完','12 题完成，得分 '+score);}
    else{setTimeout(function(){if(running){lock=false;setExtra('第 '+(qn+1)+'/12 题');}},400);}}
  function bind(){
    cv.addEventListener('pointerdown',function(e){var p=pxy(e);
      for(var i=0;i<4;i++){var x=90+(i%2)*300,y=250+Math.floor(i/2)*80;
        if(p.x>x&&p.x<x+280&&p.y>y&&p.y<y+64){answer(i);break;}}e.preventDefault();});
    window.addEventListener('keydown',function(e){var n=parseInt(e.key,10);if(n>=1&&n<=4)answer(n-1);});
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
