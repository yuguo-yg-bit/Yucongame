(function () {
'use strict';
var ID='couplet', NAME='对对联';
var $ = function(id){return document.getElementById(id);};
var cv=$('cv'), c=cv.getContext('2d'), W=800, H=480;
var BANK=[{"q": "上联：海阔凭鱼跃", "a": "天高任鸟飞", "w": ["山高水又长", "风吹草低见", "云淡风轻近"]}, {"q": "上联：青山不老", "a": "绿水长流", "w": ["白云悠悠", "明月清风", "春花烂漫"]}, {"q": "上联：书山有路勤为径", "a": "学海无涯苦作舟", "w": ["艺海无涯乐作舟", "学海无边苦作舟", "书海无涯勤作桨"]}, {"q": "上联：风声雨声读书声", "a": "家事国事天下事", "w": ["山声水声歌笑声", "花声鸟声欢笑声", "琴声棋声笔墨声"]}, {"q": "上联：一帆风顺年年好", "a": "万事如意步步高", "w": ["四季平安岁岁安", "双喜临门事事顺", "五福临门天天乐"]}, {"q": "上联：春回大地风光好", "a": "福满人间喜事多", "w": ["秋到人间月色明", "喜临门第笑声甜", "日暖神州气象新"]}, {"q": "上联：墙上芦苇，头重脚轻根底浅", "a": "山间竹笋，嘴尖皮厚腹中空", "w": ["水中浮萍，随波逐浪无根基", "林中树木，枝繁叶茂根基深", "天上浮云，来去匆匆无定形"]}, {"q": "上联：落霞与孤鹜齐飞", "a": "秋水共长天一色", "w": ["春水共长天一色", "朝霞共远山一色", "明月共清风同在"]}, {"q": "上联：两个黄鹂鸣翠柳", "a": "一行白鹭上青天", "w": ["一只蝴蝶舞花间", "一群鸭子戏清水", "数只燕子掠长空"]}, {"q": "上联：治病救人施妙手", "a": "悬壶济世献爱心", "w": ["救死扶伤显神通", "妙手回春传美名", "仁心仁术暖人间"]}, {"q": "上联：春风入喜财入户", "a": "岁月更新福满门", "w": ["秋月流光财满堂", "瑞雪纷飞兆丰年", "喜气盈门福临门"]}, {"q": "上联：世事洞明皆学问", "a": "人情练达即文章", "w": ["人情冷暖是文章", "世间百态皆学问", "生活处处有文章"]}];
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
