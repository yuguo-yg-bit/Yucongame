(function () {
'use strict';
var ID='flag-capital', NAME='世界首都';
var $ = function(id){return document.getElementById(id);};
var cv=$('cv'), c=cv.getContext('2d'), W=800, H=480;
var BANK=[{"q": "🇨🇳 中国的首都是？", "a": "北京", "w": ["上海", "广州", "南京"]}, {"q": "🇯🇵 日本的首都是？", "a": "东京", "w": ["京都", "大阪", "名古屋"]}, {"q": "🇫🇷 法国的首都是？", "a": "巴黎", "w": ["里昂", "马赛", "尼斯"]}, {"q": "🇬🇧 英国的首都是？", "a": "伦敦", "w": ["曼彻斯特", "利物浦", "伯明翰"]}, {"q": "🇺🇸 美国的首都是？", "a": "华盛顿", "w": ["纽约", "洛杉矶", "芝加哥"]}, {"q": "🇩🇪 德国的首都是？", "a": "柏林", "w": ["慕尼黑", "汉堡", "法兰克福"]}, {"q": "🇮🇹 意大利的首都是？", "a": "罗马", "w": ["米兰", "威尼斯", "佛罗伦萨"]}, {"q": "🇰🇷 韩国的首都是？", "a": "首尔", "w": ["釜山", "仁川", "大邱"]}, {"q": "🇷🇺 俄罗斯的首都是？", "a": "莫斯科", "w": ["圣彼得堡", "喀山", "新西伯利亚"]}, {"q": "🇦🇺 澳大利亚的首都是？", "a": "堪培拉", "w": ["悉尼", "墨尔本", "布里斯班"]}, {"q": "🇧🇷 巴西的首都是？", "a": "巴西利亚", "w": ["里约热内卢", "圣保罗", "萨尔瓦多"]}, {"q": "🇮🇳 印度的首都是？", "a": "新德里", "w": ["孟买", "加尔各答", "班加罗尔"]}, {"q": "🇪🇬 埃及的首都是？", "a": "开罗", "w": ["亚历山大", "吉萨", "卢克索"]}, {"q": "🇨🇦 加拿大的首都是？", "a": "渥太华", "w": ["多伦多", "温哥华", "蒙特利尔"]}, {"q": "🇹🇭 泰国的首都是？", "a": "曼谷", "w": ["清迈", "普吉", "芭提雅"]}];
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
