(function () {
  'use strict';
  var ID = 'freecell';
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


  var SUITS=['♠','♥','♣','♦'],RANK=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  var cols,free,foundations,sel;
  function mk(){var d=[];for(var s=0;s<4;s++)for(var r=1;r<=13;r++)d.push({s:s,r:r,up:false});YG.shuffle(d);return d;}
  function reset(){var d=mk();cols=[];for(var i=0;i<8;i++)cols.push([]);
    d.forEach(function(c,i){cols[i%8].push(c);});
    cols.forEach(function(col){col[col.length-1].up=true;});
    free=[null,null,null,null];foundations=[[],[],[],[]];sel=null;setExtra('步数 0');}
  function canStack(a,b){return (a.s%2)!==(b.s%2)&&a.r===b.r+1;}
  function top(col){return col.length?col[col.length-1]:null;}
  function afterMove(){autoFound();
    var done=foundations.reduce(function(a,f){return a+f.length;},0);
    if(done===52)finish('通关！','52 张牌全部归位，得分 '+score);}
  function takeCol(i){
    var col=cols[i];if(!col.length)return;var card=top(col);
    if(sel){if(canStack(sel,card)){col.push(sel);sel=null;addScore(3);YG.good();afterMove();}else YG.bad();}
    else{sel=col.pop();if(col.length&&!top(col).up)top(col).up=true;YG.click();}}
  function takeFree(i){
    if(sel){if(free[i]){YG.bad();return;}free[i]=sel;sel=null;addScore(4);YG.click();afterMove();}
    else if(free[i]){sel=free[i];free[i]=null;YG.click();}}
  function foundTry(s){if(!sel)return;var f=foundations[s];
    var need=f.length?f[f.length-1].r+1:1;
    if(sel.s===s&&sel.r===need){f.push(sel);addScore(15);YG.good();sel=null;afterMove();}
    else YG.bad();}
  function autoFound(){var moved=true;
    while(moved){moved=false;
      for(var s=0;s<4;s++){var f=foundations[s],need=f.length?f[f.length-1].r+1:1;
        for(var i=0;i<8;i++){var c=top(cols[i]);
          if(c&&c.up&&c.s===s&&c.r===need){cols[i].pop();f.push(c);addScore(12);YG.good();moved=true;
            if(cols[i].length&&!top(cols[i]).up)top(cols[i]).up=true;break;}}}}}
  function update(dt){}
  function draw(){
    c.fillStyle='#0a1710';c.fillRect(0,0,W,H);
    c.fillStyle='#86efac';c.font='bold 13px sans-serif';c.textAlign='center';
    c.fillText('空当接龙：红黑交替、点数递减叠放，A-K 送回上方底座即通关',W/2,24);
    var fw=52,fh=70;
    for(var i=0;i<4;i++){var x=40+i*66;
      c.fillStyle='rgba(34,197,94,.15)';c.fillRect(x,38,fw,fh);c.strokeStyle='#4ade80';c.lineWidth=1;c.strokeRect(x,38,fw,fh);
      c.fillStyle='#86efac';c.font='bold 24px sans-serif';c.fillText(SUITS[i],x+fw/2,80);
      var f=foundations[i];if(f.length){c.fillStyle='#eafff2';c.font='bold 15px sans-serif';c.fillText(f[f.length-1].r,x+fw/2,76);}}
    for(var i=0;i<4;i++){var x=330+i*66;
      c.fillStyle='rgba(34,197,94,.12)';c.fillRect(x,38,fw,fh);c.strokeStyle='#4ade80';c.strokeRect(x,38,fw,fh);
      if(free[i])drawCard(free[i],x,38);}
    var cw=52,ch=68,gap=20,x0=(W-(cw*8+gap*7))/2,y0=128;
    for(var i=0;i<8;i++){var col=cols[i],x=x0+i*(cw+gap);
      c.fillStyle='rgba(34,197,94,.07)';c.fillRect(x,y0,cw,210);c.strokeStyle='rgba(74,222,128,.25)';c.strokeRect(x,y0,cw,210);
      col.forEach(function(card,k){drawCard(card,x,y0+k*22);});}
    if(sel){c.fillStyle='#a3e635';c.font='bold 14px sans-serif';c.fillText('已拿起：'+RANK[sel.r]+SUITS[sel.s]+'（点目标列 / 空位 / 底座放下）',W/2,458);}
    var done=foundations.reduce(function(a,f){return a+f.length;},0);
    c.fillStyle='#f4c95d';c.font='bold 13px sans-serif';c.fillText('已归位 '+done+'/52',W/2,H-8);}
  function drawCard(card,x,y){c.fillStyle=card.up?'#eafff2':'#14532d';c.fillRect(x,y,52,68);
    c.strokeStyle='#4ade80';c.lineWidth=1;c.strokeRect(x,y,52,68);
    if(card.up){c.fillStyle=card.s%2?'#dc2626':'#0f3a24';c.font='bold 16px sans-serif';c.textAlign='center';
      c.fillText(RANK[card.r],x+26,y+20);c.fillText(SUITS[card.s],x+26,y+38);}}
  function clickAt(x,y){
    for(var i=0;i<4;i++)if(x>40+i*66&&x<40+i*66+52&&y>38&&y<108){foundTry(i);return;}
    for(var i=0;i<4;i++)if(x>330+i*66&&x<330+i*66+52&&y>38&&y<108){takeFree(i);return;}
    var cw=52,gap=20,x0=(W-(cw*8+gap*7))/2,y0=128;
    for(var i=0;i<8;i++)if(x>x0+i*(cw+gap)&&x<x0+i*(cw+gap)+cw&&y>y0){takeCol(i);return;}}
  function bind(){
    cv.addEventListener('pointerdown',function(e){var p=pxy(e);clickAt(p.x,p.y);e.preventDefault();});
    window.addEventListener('keydown',function(e){var k=e.key.toLowerCase();if(k==='a')autoFound();e.preventDefault();});}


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
