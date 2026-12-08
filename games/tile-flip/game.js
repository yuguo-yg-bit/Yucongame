(function () {
  'use strict';
  var ID = 'tile-flip';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 600, H = 480;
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

  var COLS=6, ROWS=4, GAP=8, cells=[], openA=-1, openB=-1, lock=false, steps=0, matched=0;
  function reset(){
    var icons=['🍎','🍌','🍇','🍓','🍉','🍒','🥝','🍑','🥥','🍍','🥭','🍐'];
    var deck=[]; for(var k=0;k<COLS*ROWS/2;k++){deck.push(icons[k]);deck.push(icons[k]);} YG.shuffle(deck);
    cells=[]; for(var i=0;i<COLS*ROWS;i++)cells.push({icon:deck[i],up:false,match:false});
    openA=-1;openB=-1;lock=false;steps=0;matched=0;
  }
  function getExtra(){ return steps; }
  function flip(i){
    if(!running||lock||i<0||i>=cells.length||cells[i].up||cells[i].match)return;
    cells[i].up=true; YG.click();
    if(openA<0){openA=i;return;}
    openB=i; steps++; lock=true; hud();
    if(cells[openA].icon===cells[openB].icon){
      setTimeout(function(){cells[openA].match=true;cells[openB].match=true;matched+=2;
        addScore(30);YG.good();openA=-1;openB=-1;lock=false;
        if(matched===cells.length){var bonus=Math.max(0,800-steps*20);addScore(bonus);YG.good();finish('全部配对','用 '+steps+' 步清空砖墙');}
      },420);
    } else {
      setTimeout(function(){cells[openA].up=false;cells[openB].up=false;openA=-1;openB=-1;lock=false;YG.bad();},700);
    }
  }
  function onDown(p){ var cw=(W-GAP*(COLS+1))/COLS, ch=(H-GAP*(ROWS+1))/ROWS;
    var c=Math.floor((p.x-GAP)/(cw+GAP)), r=Math.floor((p.y-GAP)/(ch+GAP));
    if(c>=0&&c<COLS&&r>=0&&r<ROWS)flip(r*COLS+c); }
  function draw(){
    c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
    var cw=(W-GAP*(COLS+1))/COLS, ch=(H-GAP*(ROWS+1))/ROWS;
    for(var i=0;i<cells.length;i++){var r=Math.floor(i/COLS),cc=i%COLS,x=GAP+cc*(cw+GAP),y=GAP+r*(ch+GAP),cel=cells[i];
      c.fillStyle=cel.match?'#14532d':(cel.up?'#1d5b3a':'#123a26'); c.fillRect(x,y,cw,ch);
      c.strokeStyle=cel.match?'#a3e635':'rgba(74,222,128,.3)';c.lineWidth=2;c.strokeRect(x,y,cw,ch);
      if(cel.up||cel.match){ c.font=Math.floor(ch*.55)+'px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(cel.icon,x+cw/2,y+ch/2); }
      else { c.fillStyle='rgba(163,230,53,.2)'; c.fillRect(x+cw*.35,y+ch*.35,cw*.3,ch*.3); }
    }
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,H-26,W,26);
    c.fillStyle='#a3e635'; c.font='bold 13px sans-serif'; c.textAlign='left'; c.textBaseline='alphabetic'; c.fillText('步数 '+steps+' · 配对 '+matched+'/'+cells.length,10,H-8);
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
