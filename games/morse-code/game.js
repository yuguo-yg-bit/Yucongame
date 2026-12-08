(function () {
  'use strict';
  var ID = 'morse-code';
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

  var MORSE={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..'};
  var keysList,cur,options,qn,timeLeft,lock,playT,idxSound;
  function reset(){keysList=Object.keys(MORSE);YG.shuffle(keysList);qn=0;lock=false;timeLeft=60;playT=0;idxSound=-1;next();setExtra('第 1/10 题');}
  function next(){
    if(qn>=10){finish('答题结束','10 题完成，答对 '+(score/10)+' 题');return;}
    cur=keysList[qn%keysList.length];
    options=[cur];var pool=keysList.slice();YG.shuffle(pool);
    for(var i=0;i<pool.length&&options.length<4;i++)if(pool[i]!==cur&&options.indexOf(pool[i])<0)options.push(pool[i]);
    YG.shuffle(options);lock=false;playT=0;idxSound=-1;setExtra('第 '+(qn+1)+'/10 题');
  }
  function update(dt){
    if(!running)return;timeLeft-=dt;
    if(timeLeft<=0){finish('时间到','60 秒结束，答对 '+(score/10)+' 题');return;}
    if(!lock&&idxSound<MORSE[cur].length){playT+=dt;if(playT>=(idxSound<0?0:(MORSE[cur][idxSound]==='.'?.16:.42)+.14)){
        idxSound++;playT=0;if(idxSound<MORSE[cur].length)YG.tone(MORSE[cur][idxSound]==='.'?680:440,MORSE[cur][idxSound]==='.'?.14:.4,'sine',.07);}}
  }
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.fillStyle='#86efac';c.font='bold 15px sans-serif';c.textAlign='center';c.fillText('听电码，选出对应的字母（可看提示码）',W/2,34);
    c.fillStyle='#f4c95d';c.font='bold 20px sans-serif';c.fillText('剩余 '+Math.max(0,Math.ceil(timeLeft))+'s',W/2,66);
    var code=MORSE[cur],cx=W/2-code.length*22/2;
    for(var i=0;i<code.length;i++){c.fillStyle=i<idxSound?'#a3e635':'#166534';
      if(code[i]==='.'){c.beginPath();c.arc(cx+i*22+8,132,6,0,Math.PI*2);c.fill();}
      else c.fillRect(cx+i*22+2,126,16,12);}
    c.fillStyle='#86efac';c.font='bold 14px sans-serif';c.fillText(code,W/2,166);
    options.forEach(function(o,i){var x=110+(i%2)*300,y=220+Math.floor(i/2)*96;
      c.fillStyle='rgba(34,197,94,.18)';c.fillRect(x,y,240,70);
      c.strokeStyle='#4ade80';c.lineWidth=2;c.strokeRect(x,y,240,70);
      c.fillStyle='#eafff2';c.font='bold 34px sans-serif';c.fillText(o,x+120,y+46);});
  }
  function answer(x,y){
    if(lock)return;
    for(var i=0;i<4;i++){var bx=110+(i%2)*300,by=220+Math.floor(i/2)*96;
      if(x>bx&&x<bx+240&&y>by&&y<by+70){
        if(options[i]===cur){addScore(10);YG.good();}else YG.bad();
        lock=true;qn++;if(qn>=10)finish('答题结束','10 题完成，答对 '+(score/10)+' 题');else setTimeout(function(){if(running)next();},450);
        return;}}
  }
  function bind(){
    cv.addEventListener('pointerdown',function(e){var p=pxy(e);answer(p.x,p.y);e.preventDefault();});
    window.addEventListener('keydown',function(e){var k=e.key.toLowerCase();var idx={a:0,b:1,c:2,d:3}[k];
      if(idx!==undefined&&!lock){var bx=110+(idx%2)*300,by=220+Math.floor(idx/2)*96;answer(bx+120,by+35);e.preventDefault();}});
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
