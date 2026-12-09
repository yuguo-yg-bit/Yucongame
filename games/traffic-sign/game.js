(function () {
'use strict';
var ID='traffic-sign', NAME='交通标志';
var $ = function(id){return document.getElementById(id);};
var cv=$('cv'), c=cv.getContext('2d'), W=800, H=480;
var BANK=[{"q": "🔴 圆形红底白横杠标志表示？", "a": "禁止通行", "w": ["允许通行", "注意危险", "减速慢行"]}, {"q": "🟡 黄色三角形黑边标志表示？", "a": "注意警告", "w": ["禁止停车", "可以掉头", "单行道路"]}, {"q": "🔵 蓝色圆形白色箭头向右表示？", "a": "靠右侧道路行驶", "w": ["禁止右转", "注意行人", "前方修路"]}, {"q": "🚦 红灯亮时车辆应？", "a": "停止通行", "w": ["加速通过", "随意通行", "鸣笛通过"]}, {"q": "🛑 红色八角形 STOP 标志表示？", "a": "停车让行", "w": ["减速让行", "禁止鸣笛", "注意落石"]}, {"q": "🚸 黄底黑图案两个小孩表示？", "a": "注意儿童", "w": ["注意牲畜", "学校区域停车", "禁止行人"]}, {"q": "⛔ 红圈白底标志表示？", "a": "禁止驶入", "w": ["允许掉头", "前方路口", "注意弯道"]}, {"q": "🅿️ 蓝色方形白色 P 表示？", "a": "停车场", "w": ["加油站", "公交车站", "急救站"]}, {"q": "↩️ 蓝色圆方形白色掉头箭头表示？", "a": "允许掉头", "w": ["禁止掉头", "只能直行", "靠左行驶"]}, {"q": "🌀 黄底黑色连续弯曲线条表示？", "a": "连续弯路", "w": ["注意横风", "前方塌方", "环形交叉"]}, {"q": "🚧 红白相间条纹标志表示？", "a": "道路施工", "w": ["注意落石", "易滑路段", "窄桥"]}, {"q": "🦌 黄底黑图案鹿角表示？", "a": "注意野生动物", "w": ["注意行人", "禁止狩猎", "动物园区"]}];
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
