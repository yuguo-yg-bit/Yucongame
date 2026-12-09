(function () {
'use strict';
var ID='history-timeline', NAME='历史年代';
var $ = function(id){return document.getElementById(id);};
var cv=$('cv'), c=cv.getContext('2d'), W=800, H=480;
var BANK=[{"q": "秦统一六国建立秦朝的年份是？", "a": "公元前221年", "w": ["公元前206年", "公元前202年", "公元前256年"]}, {"q": "唐朝建立的年份是？", "a": "公元618年", "w": ["公元581年", "公元626年", "公元618年前"]}, {"q": "明朝建立的年份是？", "a": "公元1368年", "w": ["公元1279年", "公元1405年", "公元1360年"]}, {"q": "辛亥革命爆发的年份是？", "a": "1911年", "w": ["1919年", "1912年", "1905年"]}, {"q": "中华人民共和国成立的年份是？", "a": "1949年", "w": ["1945年", "1950年", "1937年"]}, {"q": "商鞅变法发生在哪个时期？", "a": "战国时期", "w": ["春秋时期", "秦朝", "西汉"]}, {"q": "『贞观之治』出现在哪位皇帝在位时？", "a": "唐太宗", "w": ["唐玄宗", "汉文帝", "宋仁宗"]}, {"q": "郑和下西洋始于哪位皇帝时期？", "a": "明成祖", "w": ["明太祖", "明神宗", "明宪宗"]}, {"q": "赤壁之战发生在哪一年？", "a": "公元208年", "w": ["公元200年", "公元220年", "公元208年前"]}, {"q": "第一次世界大战爆发于哪一年？", "a": "1914年", "w": ["1912年", "1918年", "1916年"]}, {"q": "第二次世界大战结束于哪一年？", "a": "1945年", "w": ["1943年", "1947年", "1949年"]}, {"q": "文艺复兴运动最早兴起于哪个国家？", "a": "意大利", "w": ["法国", "英国", "德国"]}];
var score=0, combo=0, qi=0, order=[], running=false, locked=false, timeLeft=60, last=0, raf;
var item=null, opts=[], flash=0, flashIdx=-1;
function hud(){ $('score').textContent=score; $('extra').textContent=combo>0?('x'+combo):'0'; $('best').textContent=YG.best(ID)||'--'; }
function shuffle(a){ for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;} return a; }
function buildOpts(){
  var b=BANK[order[qi]]; item=b;
  var pool=[]; for(var i=0;i<BANK.length;i++){ if(BANK[i].a!==b.a) pool.push(BANK[i].a); }
  pool=shuffle(pool); opts=[b.a, pool[0], pool[1], pool[2]]; opts=shuffle(opts);
  locked=false; flash=0; flashIdx=-1; draw();
}
function start(){
  score=0; combo=0; qi=0; timeLeft=60; locked=false;
  order=shuffle(BANK.map(function(_,i){return i;}));
  $('overlay').classList.add('hidden'); running=true; hud();
  buildOpts(); last=performance.now(); cancelAnimationFrame(raf); raf=requestAnimationFrame(tick);
}
function pick(i){
  if(!running||locked) return;
  locked=true; flashIdx=i;
  if(opts[i]===item.a){ combo++; score+=10+combo*2; YG.good(); flash=1; }
  else { combo=0; score=Math.max(0,score-3); YG.bad(); flash=2; }
  hud(); draw();
  setTimeout(function(){
    if(!running) return;
    qi++;
    if(qi>=order.length){ end(); return; }
    buildOpts();
  }, 560);
}
function end(){
  if(!running) return;
  running=false; cancelAnimationFrame(raf);
  var isNew=score>YG.best(ID); YG.best(ID,score);
  $('ovTitle').textContent=isNew?'🎉 新纪录！':'挑战结束';
  $('ovText').textContent='得分 '+score+'，答对题数已计入成绩。'+(isNew?' 恭喜刷新最佳！':'');
  $('ovAgain').textContent='再玩一次'; $('overlay').classList.remove('hidden'); hud();
}
function tick(now){
  if(!running) return;
  var dt=(now-last)/1000; last=now;
  timeLeft-=dt; if(timeLeft<=0){ end(); return; }
  draw(); raf=requestAnimationFrame(tick);
}
function wrapText(txt,max){
  var line='', lines=[];
  for(var i=0;i<txt.length;i++){ var test=line+txt[i]; if(c.measureText(test).width>max && line){ lines.push(line); line=txt[i]; } else line=test; }
  if(line) lines.push(line); return lines;
}
function draw(){
  c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
  c.textAlign='center'; c.textBaseline='middle';
  c.fillStyle='#86efac'; c.font='bold 20px sans-serif'; c.fillText(NAME, W/2, 30);
  c.fillStyle='#f4c95d'; c.font='13px sans-serif';
  c.fillText('第 '+Math.min(qi+1,order.length)+' / '+order.length+' 题　·　剩余 '+Math.max(0,Math.ceil(timeLeft))+'s', W/2, 54);
  var qLines=wrapText(item?item.q:'', 720);
  c.fillStyle='#e9f7ef'; c.font='bold 24px sans-serif';
  for(var l=0;l<qLines.length;l++) c.fillText(qLines[l], W/2, 100+l*34);
  var bw=340, bh=64, gy=250;
  for(var i=0;i<4;i++){
    var col=(i===flashIdx)?(flash===1?'rgba(163,230,53,.35)':'rgba(248,113,113,.35)'):'rgba(34,197,94,.10)';
    var border=(i===flashIdx&&flash===1)?'#a3e635':'rgba(74,222,128,.45)';
    var x=40+(i%2)*(W/2-20), y=gy+Math.floor(i/2)*(bh+20);
    c.fillStyle=col; c.fillRect(x,y,bw,bh);
    c.strokeStyle=border; c.lineWidth=2; c.strokeRect(x,y,bw,bh);
    c.fillStyle='#a3e635'; c.font='bold 18px sans-serif'; c.textAlign='left';
    c.fillText((i+1)+'.', x+16, y+bh/2);
    var oLines=wrapText(opts[i]||'', 280);
    c.fillStyle='#e9f7ef'; c.font='bold 19px sans-serif';
    for(var k=0;k<oLines.length;k++) c.fillText(oLines[k], x+54, y+bh/2+(k-(oLines.length-1)/2)*22);
  }
}
function hit(px,py){
  var bw=340, bh=64, gy=250;
  for(var i=0;i<4;i++){
    var x=40+(i%2)*(W/2-20), y=gy+Math.floor(i/2)*(bh+20);
    if(px>=x&&px<=x+bw&&py>=y&&py<=y+bh) return i;
  }
  return -1;
}
cv.addEventListener('pointerdown', function(e){
  if(!running) return;
  var r=cv.getBoundingClientRect();
  var px=(e.clientX-r.left)*(W/r.width), py=(e.clientY-r.top)*(H/r.height);
  var i=hit(px,py); if(i>=0){ YG.click(); pick(i); }
});
window.addEventListener('keydown', function(e){
  if(!running) return;
  var k=e.key;
  if(k>='1'&&k<='4'){ pick(parseInt(k,10)-1); e.preventDefault(); }
});
$('newBtn').addEventListener('click', function(){ YG.click(); start(); });
$('ovAgain').addEventListener('click', function(){ YG.click(); start(); });
hud(); item=BANK[0]; opts=['','','','']; draw();
})();
