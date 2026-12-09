(function () {
  'use strict';
  var ID = 'color-bridge';
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), c = cv.getContext('2d'), W = 620, H = 300;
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
  
  var PAL = ['#f87171','#60a5fa','#4ade80','#fbbf24','#c084fc'];
  var PNAMES = ['红','蓝','绿','黄','紫'];
  var seq, step, placed, walkT, level, keyMap;
  function reset() { level=1; seq=[]; step=0; placed=[]; walkT=0; buildSeq(); }
  function buildSeq() {
    seq = []; for (var i=0;i<5+level;i++) seq.push(YG.randInt(5));
    step=0; placed=[];
  }
  function getExtra() { return step+'/'+(5+level); }
  function tapColor(idx) {
    if (!running) return;
    if (idx === seq[step]) {
      placed.push(idx); step++; addScore(10); walkT=1; YG.good();
      if (step >= seq.length) { addScore(120); level++; buildSeq(); }
    } else { addScore(-8); combo=0; YG.bad(); }
  }
  var combo = 0;
  function onKey(e) {
    var n = parseInt(e.key,10);
    if (n>=1 && n<=5) { tapColor(n-1); e.preventDefault(); }
  }
  function onDown(p) {
    var bx = 60, bw = 100, by = 240;
    for (var i=0;i<5;i++) if (p.x>=bx+i*bw && p.x<bx+(i+1)*bw && p.y>=by && p.y<by+48) { tapColor(i); return; }
  }
  function update(dt) { if (walkT>0) walkT-=dt; }
  function draw() {
    c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
    c.fillStyle='#0e3a5c'; c.fillRect(0,96,W,108);
    c.fillStyle='rgba(74,222,128,.12)'; c.fillRect(0,96,W,108);
    c.fillStyle='#14532d'; c.fillRect(0,80,W,16); c.fillRect(0,204,W,16);
    // placed bridge segments
    for (var i=0;i<placed.length;i++) {
      c.fillStyle=PAL[placed[i]]; c.fillRect(150+i*30,140,28,24);
      c.strokeStyle='rgba(255,255,255,.3)'; c.strokeRect(150+i*30,140,28,24);
    }
    // walker
    var wx = 150 + Math.min(placed.length, seq.length)*30 - (walkT>0?10:0);
    c.fillStyle='#fef08a'; c.font='22px sans-serif'; c.textAlign='center'; c.fillText('🚶',wx,138);
    c.fillStyle='#86efac'; c.font='14px sans-serif'; c.textAlign='left';
    c.fillText('下一个:',10,42);
    if (step < seq.length) { c.fillStyle=PAL[seq[step]]; c.font='bold 18px sans-serif'; c.fillText(PNAMES[seq[step]]+'色',90,42); }
    // color buttons
    for (var i=0;i<5;i++) {
      c.fillStyle=PAL[i]; c.fillRect(60+i*100,240,92,48);
      c.fillStyle='#04150d'; c.font='bold 15px sans-serif'; c.textAlign='center'; c.fillText((i+1)+' '+PNAMES[i],60+i*100+46,270);
    }
    c.fillStyle='#86efac'; c.font='11px sans-serif'; c.textAlign='left';
    c.fillText('按 1-5 或点击下方色块，按提示顺序铺桥',10,H-6);
  }

  if (typeof bind === 'function') bind();
  if (typeof reset === 'function') reset();
  hud();
  if (typeof draw === 'function') draw();
})();
