(function () {
  'use strict';
  var ID = 'baccarat';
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

  var chips,round,bet,pstate,banker,player,dealing,dealT,msg;
  function cardVal(r){return r===1?1:(r>=10?0:r);}
  function drawCard(){var r=1+YG.randInt(13),s=['♠','♥','♣','♦'][YG.randInt(4)];return {r:r,s:s,v:cardVal(r)};}
  function pts(hand){return hand.reduce(function(a,x){return a+x.v;},0)%10;}
  function reset(){chips=1000;round=0;bet=50;pstate='bet';banker=[];player=[];dealing=false;dealT=0;msg='';setExtra('¥1000');}
  function setBet(d){if(pstate!=='bet')return;bet=Math.max(10,Math.min(500,bet+d));YG.click();}
  function deal(){if(pstate!=='bet'||chips<bet)return;chips-=bet;setExtra('¥'+chips);
    player=[drawCard(),drawCard()];banker=[drawCard(),drawCard()];
    if(pts(player)<6)player.push(drawCard());
    else if(pts(player)===6&&pts(banker)<6)player.push(drawCard());
    if(pts(player)<8&&(pts(banker)<5||(pts(banker)===5&&pts(player)<5)))banker.push(drawCard());
    pstate='deal';dealing=true;dealT=0;YG.click();}
  function settle(){dealing=false;round++;var p=pts(player),b=pts(banker),win;
    if(p>b){win='player';chips+=Math.round(bet*2);addScore(20);}
    else if(b>p){win='banker';chips+=Math.round(bet*1.9);addScore(12);}
    else{win='tie';chips+=bet*9;addScore(8);}
    msg=win==='player'?'闲家胜！':win==='banker'?'庄家胜！':'和局！';
    YG.good();pstate='result';setExtra('¥'+chips);
    if(chips<10||round>=20)finish('本局结束','共 20 局 / 筹码见底，剩余资金 ¥'+chips);
  }
  function next(){if(pstate!=='result')return;pstate='bet';bet=50;msg='';}
  function draw(){
    c.fillStyle='#0b2117';c.fillRect(0,0,W,H);
    c.fillStyle='#0f3a24';c.beginPath();c.ellipse(W/2,250,300,120,0,0,Math.PI*2);c.fill();
    c.strokeStyle='#a3e635';c.lineWidth=3;c.beginPath();c.ellipse(W/2,250,300,120,0,0,Math.PI*2);c.stroke();
    c.fillStyle='#a3e635';c.font='bold 16px sans-serif';c.textAlign='center';
    c.fillText('第 '+Math.min(round+1,20)+' / 20 局　筹码 ¥'+chips+'　注 ¥'+bet,W/2,32);
    function hand(hand,x,y,label){
      c.fillStyle='#86efac';c.font='bold 14px sans-serif';c.fillText(label,x,y-56);
      hand.forEach(function(card,i){var cx=x-70+i*54,cy=y;
        c.fillStyle='#eafff2';c.fillRect(cx,cy,46,70);
        c.strokeStyle='#22c55e';c.lineWidth=2;c.strokeRect(cx,cy,46,70);
        c.fillStyle=(card.s==='♥'||card.s==='♦')?'#dc2626':'#0f3a24';
        c.font='bold 22px sans-serif';c.fillText(card.r>10?['','A','2','3','4','5','6','7','8','9','10','J','Q','K'][card.r]:card.r,cx+23,cy+30);
        c.fillText(card.s,cx+23,cy+56);});
      c.fillStyle='#f4c95d';c.font='bold 18px sans-serif';c.fillText(hand.length?'点数 '+pts(hand):'—',x,y+96);
    }
    hand(banker,W/2,170,'庄家 BANKER');hand(player,W/2,320,'闲家 PLAYER');
    c.fillStyle='#eafff2';c.font='bold 15px sans-serif';c.fillText(msg,W/2,460);
    var labels=[['−',210],['＋',300],['发牌',390],['下一局',470]];
    labels.forEach(function(o){c.fillStyle='rgba(34,197,94,.25)';c.fillRect(o[1],430,72,34);
      c.fillStyle='#eafff2';c.font='bold 15px sans-serif';c.fillText(o[0],o[1]+36,452);});
  }
  function click(x,y){
    if(y>=430&&y<=464){
      if(x>=210&&x<282)setBet(-50);
      else if(x>=300&&x<372)setBet(50);
      else if(x>=390&&x<462){if(pstate==='bet')deal();else if(pstate==='result')next();}
    }
  }
  function update(dt){if(dealing){dealT+=dt;if(dealT>.7)settle();}}
  function bind(){
    cv.addEventListener('pointerdown',function(e){var p=pxy(e);click(p.x,p.y);e.preventDefault();});
    window.addEventListener('keydown',function(e){var k=e.key.toLowerCase();
      if(k==='arrowleft')setBet(-50);else if(k==='arrowright')setBet(50);
      else if(k===' '||k==='enter'){if(pstate==='bet')deal();else if(pstate==='result')next();}e.preventDefault();});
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
