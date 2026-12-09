(function () {
  'use strict';
  var ID = 'word-wheel';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 560, H = 460;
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
    $('ovAgain').textContent = '再玩一次'; $('overlay').classList.remove('hidden');
    YG.best(ID, score); hud();
    if (typeof onFinish === 'function') onFinish();
  }
  function pxy(e) { var r = cxvRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; }
  function cxvRect() { return cv.getBoundingClientRect(); }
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
  cv.addEventListener('pointerdown', function (e) { if (typeof onDown === 'function') onDown(pxy(e), e); e.preventDefault(); });
  cv.addEventListener('pointermove', function (e) { if (typeof onMove === 'function') onMove(pxy(e), e, e.buttons); });
  window.addEventListener('pointerup', function (e) { if (typeof onUp === 'function') onUp(e); });
  
  var LETTERS, selected, found, timeLeft, inputStr;
  var WORDS = ('CAT DOG SUN RUN EAT TEA SET TEN NET PEN PET BED RED BED MAN FAN CAN RAN MAP CAP '+
    'STAR TREE FISH BIRD BOOK CAKE MOON SOUND HOUSE WATER FIRE LAND SAND CARD HARD COLD GOLD '+
    'EAT TEA OAT EAT SEA EAT ART PART HEART EARTH NAME GAME LAME SAME TIME LIME RIDE ROAD').split(' ');
  var DICT = {}; WORDS.forEach(function(w){DICT[w]=1;});
  function reset() {
    var pool='AAEEEEIIIIOOOONNRSTLMDCPBGH';
    LETTERS=[]; for(var i=0;i<8;i++) LETTERS.push(pool[YG.randInt(pool.length)]);
    if(!LETTERS.some(function(l){return 'AEIOU'.indexOf(l)>=0;})) LETTERS[0]='A';
    selected=[]; found={}; inputStr=''; timeLeft=75;
  }
  function getExtra() { return Object.keys(found).length; }
  function pick(i){ if(selected.indexOf(i)<0 && selected.length<8){selected.push(i);inputStr+=LETTERS[i];YG.click();} }
  function submit(){
    var w=inputStr.toLowerCase();
    if(w.length>=2 && DICT[w] && !found[w]){
      found[w]=1; addScore(w.length*w.length*10); YG.good();
    } else YG.bad();
    selected=[]; inputStr='';
  }
  function undo(){ selected.pop(); inputStr=inputStr.slice(0,-1); }
  function onKey(e){
    var k=e.key.toLowerCase();
    if(k>='a'&&k<='z'){ var idx=LETTERS.indexOf(k.toUpperCase()); if(idx>=0&&selected.indexOf(idx)<0){selected.push(idx);inputStr+=LETTERS[idx];} }
    else if(k==='enter')submit();
    else if(k==='backspace'){e.preventDefault();undo();}
  }
  function onDown(p){
    for(var i=0;i<8;i++){
      var a=-Math.PI/2+i/8*Math.PI*2, cx0=280+Math.cos(a)*130, cy0=210+Math.sin(a)*130;
      if(Math.hypot(p.x-cx0,p.y-cy0)<28){pick(i);return;}
    }
    if(p.y>388){
      if(p.x<W/2-60) { undo(); }
      else if(p.x<W/2+70) { submit(); }
      else { reset(); }
    }
  }
  function update(dt){ timeLeft-=dt; if(timeLeft<=0){ timeLeft=0; finish('时间到','找出 '+Object.keys(found).length+' 个单词'); } }
  function draw(){
    c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
    c.strokeStyle='rgba(74,222,128,.25)'; c.lineWidth=2; c.beginPath(); c.arc(280,210,130,0,Math.PI*2); c.stroke();
    c.beginPath(); c.arc(280,210,74,0,Math.PI*2); c.stroke();
    for(var i=0;i<8;i++){
      var a=-Math.PI/2+i/8*Math.PI*2, cx0=280+Math.cos(a)*130, cy0=210+Math.sin(a)*130;
      var on=selected.indexOf(i)>=0;
      c.fillStyle=on?'#a3e635':'#1d5b3a'; c.beginPath(); c.arc(cx0,cy0,26,0,Math.PI*2); c.fill();
      c.fillStyle=on?'#04150d':'#eafff2'; c.font='bold 20px sans-serif'; c.textAlign='center'; c.textBaseline='middle';
      c.fillText(LETTERS[i],cx0,cy0+1);
    }
    c.textBaseline='alphabetic';
    c.fillStyle='#f4c95d'; c.font='bold 24px sans-serif'; c.fillText(inputStr||'…',280,220);
    c.fillStyle='#86efac'; c.font='12px sans-serif'; c.textAlign='left';
    var fl=Object.keys(found); c.fillText('已找到: '+fl.slice(-6).join(' '),10,374);
    c.fillStyle='rgba(74,222,128,.12)'; c.fillRect(W/2-90,396,60,40); c.fillRect(W/2-25,396,90,40); c.fillRect(W/2+70,396,60,40);
    c.fillStyle='#eafff2'; c.font='bold 13px sans-serif'; c.textAlign='center';
    c.fillText('撤销',W/2-60,421); c.fillText('提交 ↵',W/2+20,421); c.fillText('换词',W/2+100,421);
    c.fillStyle='#86efac'; c.font='12px sans-serif'; c.textAlign='right'; c.fillText('剩余 '+Math.ceil(timeLeft)+'s',W-10,374);
  }

  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
