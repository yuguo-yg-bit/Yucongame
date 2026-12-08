(function () {
  'use strict';
  var ID = 'circuit';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 540, H = 540;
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

  var N=5, CS=100, PAD=20, mask=[], energized={}, steps=0, cur={x:0,y:0};
  function dirBit(dx,dy){ return dx===1?2:dx===-1?8:dy===1?4:1; }
  function opp(b){ return b===1?4:b===4?1:b===2?8:2; }
  function rot(m){ return ((m<<1)&15)|(m>>3); }
  function reset(){
    mask=[]; for(var i=0;i<N;i++){mask[i]=[];for(var j=0;j<N;j++)mask[i][j]=0;}
    var turn=1+YG.randInt(3), pts=[];
    for(var j=0;j<=turn;j++)pts.push([0,j]);
    for(var i=1;i<=4;i++)pts.push([i,turn]);
    for(var j=turn+1;j<=4;j++)pts.push([4,j]);
    for(var k=0;k<pts.length-1;k++){var a=pts[k],b=pts[k+1],d=[b[0]-a[0],b[1]-a[1]];
      mask[a[0]][a[1]]|=dirBit(d[0],d[1]); mask[b[0]][b[1]]|=dirBit(-d[0],-d[1]);}
    var extra=[3,6,12,9,5,10];
    for(var i=0;i<N;i++)for(var j=0;j<N;j++){ if(mask[i][j]===0)mask[i][j]=extra[YG.randInt(6)];
      var r=YG.randInt(4); for(var t=0;t<r;t++)mask[i][j]=rot(mask[i][j]); }
    steps=0; cur={x:0,y:0}; compute();
  }
  function compute(){
    energized={}; var q=[[0,0]]; energized['0,0']=1;
    var dirs=[[-1,0,1],[0,1,2],[1,0,4],[0,-1,8]];
    while(q.length){ var p=q.shift(),x=p[0],y=p[1],m=mask[x][y];
      for(var d=0;d<4;d++){ var dd=dirs[d]; if(m&dd[2]){
        var nx=x+dd[0],ny=y+dd[1];
        if(nx>=0&&ny>=0&&nx<N&&ny<N&&!energized[nx+','+ny]&&(mask[nx][ny]&opp(dd[2]))){energized[nx+','+ny]=1;q.push([nx,ny]);}
      }}
    }
  }
  function pick(x,y){ if(!running)return; mask[x][y]=rot(mask[x][y]); steps++; YG.click(); compute();
    if(energized['4,4']){ addScore(Math.max(100,1200-steps*20)); YG.good(); finish('电路接通！','用 '+steps+' 步点亮灯泡'); }
  }
  function getExtra(){ return steps; }
  function onDown(p){ var j=Math.floor((p.x-PAD)/CS), i=Math.floor((p.y-PAD)/CS); if(i>=0&&i<N&&j>=0&&j<N)pick(i,j); }
  function onKey(e){ if(!running)return;
    if(e.key==='ArrowLeft'){cur.y=Math.max(0,cur.y-1);e.preventDefault();}
    else if(e.key==='ArrowRight'){cur.y=Math.min(N-1,cur.y+1);e.preventDefault();}
    else if(e.key==='ArrowUp'){cur.x=Math.max(0,cur.x-1);e.preventDefault();}
    else if(e.key==='ArrowDown'){cur.x=Math.min(N-1,cur.x+1);e.preventDefault();}
    else if(e.key===' '){pick(cur.x,cur.y);e.preventDefault();}
  }
  function draw(){
    c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
    for(var i=0;i<N;i++)for(var j=0;j<N;j++){
      var x=PAD+j*CS,y=PAD+i*CS,m=mask[i][j],on=energized[i+','+j],cx=x+CS/2,cy=y+CS/2;
      c.fillStyle=on?'rgba(34,197,94,.16)':'rgba(255,255,255,.04)'; c.fillRect(x+2,y+2,CS-4,CS-4);
      c.strokeStyle=on?'#a3e635':'#4b6b57'; c.lineWidth=6; c.lineCap='round';
      if(m&1){c.beginPath();c.moveTo(cx,cy);c.lineTo(cx,y+4);c.stroke();}
      if(m&2){c.beginPath();c.moveTo(cx,cy);c.lineTo(x+CS-4,cy);c.stroke();}
      if(m&4){c.beginPath();c.moveTo(cx,cy);c.lineTo(cx,y+CS-4);c.stroke();}
      if(m&8){c.beginPath();c.moveTo(cx,cy);c.lineTo(x+4,cy);c.stroke();}
      c.fillStyle=on?'#eafff2':'#5c7a68'; c.beginPath(); c.arc(cx,cy,5,0,Math.PI*2); c.fill();
    }
    c.font='bold 20px sans-serif'; c.textAlign='center';
    c.fillText('⚡',PAD+CS/2,PAD+CS/2+7);
    c.fillText(energized['4,4']?'💡':'🔅',PAD+4*CS+CS/2,PAD+4*CS+CS/2+7);
    c.strokeStyle='#a3e635'; c.lineWidth=2; c.strokeRect(PAD+cur.y*CS+1,PAD+cur.x*CS+1,CS-2,CS-2);
    c.fillStyle='rgba(4,20,12,.85)'; c.fillRect(0,H-26,W,26);
    c.fillStyle='#a3e635'; c.font='bold 13px sans-serif'; c.textAlign='left';
    c.fillText('步数 '+steps+' · 点击管道旋转 / 方向键移动光标 + 空格旋转',10,H-8);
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
