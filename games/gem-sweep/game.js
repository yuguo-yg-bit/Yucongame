(function () {
  'use strict';
  var ID = 'gem-sweep';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 520, H = 520;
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

  var N=8, PAD=10, CS=(W-2*PAD)/N, M=10;
  var mines=[], vals=[], open=[], flag=[], left=0, revealed=0;
  function idx(r,cc){return r*N+cc;}
  function reset(){
    mines=[]; var all=[]; for(var i=0;i<N*N;i++)all.push(i); YG.shuffle(all);
    for(var k=0;k<M;k++)mines.push(all[k]);
    mines.sort(function(a,b){return a-b;});
    vals=[]; open=[]; flag=[];
    for(var i=0;i<N*N;i++){open.push(false);flag.push(false);}
    for(var r=0;r<N;r++)for(var cc=0;cc<N;cc++){
      var cnt=0;
      for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++){if(dr===0&&dc===0)continue;
        var nr=r+dr,nc=cc+dc; if(nr>=0&&nr<N&&nc>=0&&nc<N&&mines.indexOf(idx(nr,nc))>=0)cnt++;}
      vals[idx(r,cc)]=cnt;
    }
    left=M; revealed=0;
  }
  function getExtra(){ return left; }
  function openAt(i){
    if(!running||open[i]||flag[i])return;
    if(mines.indexOf(i)>=0){ YG.bad(); finish('踩到宝石矿','所有宝石已暴露'); return; }
    floodOpen(i); checkWin();
  }
  function floodOpen(start){
    var q=[start], seen={};
    while(q.length){ var i=q.shift(); if(seen[i]||open[i]||flag[i])continue; seen[i]=1;
      if(mines.indexOf(i)>=0)continue;
      open[i]=true; revealed++; addScore(4);
      if(vals[i]===0){ var r=Math.floor(i/N),cc=i%N;
        for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++){var nr=r+dr,nc=cc+dc;
          if(nr>=0&&nr<N&&nc>=0&&nc<N)q.push(idx(nr,nc));}
      }
    }
  }
  function checkWin(){ if(revealed>=N*N-M){ var bonus=left*50+Math.floor(400/(1+T*0.05)); addScore(bonus); YG.good(); finish('全部安全挖出','用时 '+Math.floor(T)+'s，剩余旗 '+left); } }
  function onDown(p,e){
    if(!running)return;
    var cc=Math.floor((p.x-PAD)/CS), r=Math.floor((p.y-PAD)/CS);
    if(r<0||r>=N||cc<0||cc>=N)return;
    var i=idx(r,cc);
    if(e&&e.button===2){ flag[i]=!flag[i]; left+=flag[i]?-1:1; YG.click(); return; }
    openAt(i);
  }
  function bind(){ cv.addEventListener('contextmenu',function(e){e.preventDefault();});
    var lastLong=0;
    cv.addEventListener('pointerdown',function(e){lastLong=Date.now();});
    cv.addEventListener('pointerup',function(e){
      if(Date.now()-lastLong>450){var r=cv.getBoundingClientRect();var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
        var cc=Math.floor((x-PAD)/CS),rr=Math.floor((y-PAD)/CS);if(rr>=0&&rr<N&&cc>=0&&cc<N){var i=idx(rr,cc);flag[i]=!flag[i];left+=flag[i]?-1:1;YG.click();}}
    });
  }
  function draw(){
    c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
    for(var r=0;r<N;r++)for(var cc=0;cc<N;cc++){
      var i=idx(r,cc),x=PAD+cc*CS,y=PAD+r*CS;
      c.fillStyle=open[i]?'#0f281a':'#1d5b3a'; c.fillRect(x+1,y+1,CS-2,CS-2);
      c.strokeStyle='rgba(74,222,128,.2)'; c.lineWidth=1; c.strokeRect(x+1,y+1,CS-2,CS-2);
      if(open[i]){ if(vals[i]>0){c.fillStyle=['#7dd3fc','#86efac','#fca5a5','#c4b5fd','#fcd34d','#67e8f9','#f9a8d4','#d1d5db'][Math.min(7,vals[i]-1)];
          c.font='bold '+Math.floor(CS*.55)+'px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(vals[i],x+CS/2,y+CS/2);}}
      else if(flag[i]){ c.font=Math.floor(CS*.6)+'px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🚩',x+CS/2,y+CS/2);}
      else { c.fillStyle='rgba(163,230,53,.15)'; c.fillRect(x+CS*.3,y+CS*.3,CS*.4,CS*.4); }
    }
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,H-26,W,26);
    c.fillStyle='#a3e635'; c.font='bold 13px sans-serif'; c.textAlign='left'; c.textBaseline='alphabetic';
    c.fillText('剩余宝石 '+left+' · 用时 '+Math.floor(T)+'s · 右键/长按插旗',10,H-8);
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
