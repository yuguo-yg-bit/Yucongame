(function () {
'use strict';
var ID='flag-quiz', NAME='环球国旗';
var $ = function(id){return document.getElementById(id);};
var cv=$('cv'), c=cv.getContext('2d'), W=800, H=480;
var BANK=[{"q": "🇨🇳 这是哪个国家的国旗？", "a": "中国", "w": ["日本", "韩国", "越南"]}, {"q": "🇯🇵 这是哪个国家的国旗？", "a": "日本", "w": ["中国", "韩国", "泰国"]}, {"q": "🇫🇷 这是哪个国家的国旗？", "a": "法国", "w": ["意大利", "德国", "荷兰"]}, {"q": "🇬🇧 这是哪个国家的国旗？", "a": "英国", "w": ["美国", "澳大利亚", "加拿大"]}, {"q": "🇧🇷 这是哪个国家的国旗？", "a": "巴西", "w": ["墨西哥", "阿根廷", "智利"]}, {"q": "🇮🇳 这是哪个国家的国旗？", "a": "印度", "w": ["巴基斯坦", "孟加拉国", "尼泊尔"]}, {"q": "🇪🇬 这是哪个国家的国旗？", "a": "埃及", "w": ["利比亚", "伊拉克", "伊朗"]}, {"q": "🇿🇦 这是哪个国家的国旗？", "a": "南非", "w": ["尼日利亚", "肯尼亚", " Ghana"]}, {"q": "🇷🇺 这是哪个国家的国旗？", "a": "俄罗斯", "w": ["波兰", "捷克", "斯洛伐克"]}, {"q": "🇸🇬 这是哪个国家的国旗？", "a": "新加坡", "w": ["马来西亚", "印度尼西亚", "泰国"]}, {"q": "🇦🇺 这是哪个国家的国旗？", "a": "澳大利亚", "w": ["新西兰", "加拿大", "英国"]}, {"q": "🇰🇷 这是哪个国家的国旗？", "a": "韩国", "w": ["朝鲜", "日本", "中国"]}, {"q": "🇮🇹 这是哪个国家的国旗？", "a": "意大利", "w": ["法国", "墨西哥", "爱尔兰"]}, {"q": "🇩🇪 这是哪个国家的国旗？", "a": "德国", "w": ["比利时", "荷兰", "瑞士"]}, {"q": "🇨🇦 这是哪个国家的国旗？", "a": "加拿大", "w": ["美国", "澳大利亚", "新西兰"]}], N=15, TIMED=false;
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
    if(!TIMED && qi>=Math.min(N,order.length)){ end(); return; }
    if(qi>=order.length) order=shuffle(BANK.map(function(_,i){return i;})), qi=0;
    buildOpts();
  }, 620);
}
function end(){
  if(!running) return;
  running=false; cancelAnimationFrame(raf);
  var isNew=score>YG.best(ID); YG.best(ID,score);
  $('ovTitle').textContent=isNew?'🎉 新纪录！':'挑战结束';
  $('ovText').textContent='得分 '+score+'，最高连击已计入排行榜。'+(isNew?' 恭喜刷新最佳！':'');
  $('ovAgain').textContent='再玩一次'; $('overlay').classList.remove('hidden'); hud();
}
function tick(now){
  if(!running) return;
  var dt=(now-last)/1000; last=now;
  if(TIMED){ timeLeft-=dt; if(timeLeft<=0){ end(); return; } draw(); }
  raf=requestAnimationFrame(tick);
}
function draw(){
  c.fillStyle='#0a1710'; c.fillRect(0,0,W,H);
  c.textAlign='center'; c.textBaseline='middle';
  c.fillStyle='#86efac'; c.font='bold 20px sans-serif';
  c.fillText(NAME, W/2, 40);
  c.fillStyle='#e9f7ef'; c.font='bold 27px sans-serif';
  c.fillText(item?item.q:'', W/2, 110);
  c.fillStyle='#8fae9e'; c.font='14px sans-serif';
  c.fillText(TIMED?('剩余 '+Math.max(0,Math.ceil(timeLeft))+'s　·　第 '+(qi+1)+' 题'):('第 '+Math.min(qi+1,Math.min(N,order.length))+' / '+Math.min(N,order.length)+' 题'), W/2, 160);
  var bw=340, bh=70, gx=24, gy=210;
  for(var i=0;i<4;i++){
    var col=(i===flashIdx)?(flash===1?'rgba(163,230,53,.35)':'rgba(248,113,113,.35)'):'rgba(34,197,94,.10)';
    var border=(i===flashIdx&&flash===1)?'#a3e635':'rgba(74,222,128,.45)';
    var x=40+(i%2)*(W/2-20), y=gy+Math.floor(i/2)*(bh+24);
    c.fillStyle=col; c.fillRect(x,y,bw,bh);
    c.strokeStyle=border; c.lineWidth=2; c.strokeRect(x,y,bw,bh);
    c.fillStyle='#a3e635'; c.font='bold 18px sans-serif'; c.textAlign='left';
    c.fillText((i+1)+'.', x+16, y+bh/2);
    c.fillStyle='#e9f7ef'; c.font='bold 22px sans-serif';
    c.fillText(opts[i]||'', x+58, y+bh/2);
  }
}
function hit(px,py){
  var bw=340, bh=70, gy=210;
  for(var i=0;i<4;i++){
    var x=40+(i%2)*(W/2-20), y=gy+Math.floor(i/2)*(bh+24);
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
hud();
})();