(function(){
'use strict';
var ID='shape-pair';
var $=function(id){return document.getElementById(id);};
var cv=$('cv'),c=cv.getContext('2d'),W=800,H=480;
var SYM=['🍎','🍌','🍇','🍓','🍊','🥝','🌽','🥕'];
var COLS=4,ROWS=4,cards=[],first=-1,second=-1,lock=false,steps=0,matched=0,running=false;
function hud(){ $('score').textContent=score; $('extra').textContent=steps; $('best').textContent=YG.best(ID)||'--'; }
var score=0;
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function start(){score=0;steps=0;matched=0;first=-1;second=-1;lock=false;var deck=[];for(var i=0;i<8;i++){deck.push(SYM[i]);deck.push(SYM[i]);}deck=shuffle(deck);cards=deck.map(function(s){return {s:s,open:false,done:false};});running=true;$('overlay').classList.add('hidden');hud();draw();}
function end(){if(!running)return;running=false;score=Math.max(0,1000-steps*15);var isNew=score>YG.best(ID);YG.best(ID,score);$('ovTitle').textContent=isNew?'🎉 新纪录！':'全部配对';$('ovText').textContent='用了 '+steps+' 步完成配对，得分 '+score+'。';$('ovAgain').textContent='再玩一次';$('overlay').classList.remove('hidden');hud();}
function tap(i){if(!running||lock||cards[i].open||cards[i].done)return;cards[i].open=true;
  if(first<0){first=i;YG.click();draw();return;}
  second=i;steps++;lock=true;draw();
  if(cards[first].s===cards[second].s){setTimeout(function(){cards[first].done=true;cards[second].done=true;matched++;first=-1;second=-1;lock=false;YG.good();draw();if(matched===8)end();},420);}
  else{setTimeout(function(){cards[first].open=false;cards[second].open=false;first=-1;second=-1;lock=false;YG.bad();draw();},700);}
  hud();
}
function draw(){c.fillStyle='#0a1710';c.fillRect(0,0,W,H);var cw=150,ch=110,gap=14,ox=(W-(COLS*cw+(COLS-1)*gap))/2,oy=(H-(ROWS*ch+(ROWS-1)*gap))/2+10;
  for(var i=0;i<cards.length;i++){var x=ox+(i%COLS)*(cw+gap),y=oy+Math.floor(i/COLS)*(ch+gap);var cd=cards[i];
    if(cd.open||cd.done){c.fillStyle=cd.done?'rgba(163,230,53,.2)':'rgba(34,197,94,.18)';c.fillRect(x,y,cw,ch);c.strokeStyle=cd.done?'#a3e635':'#4ade80';c.lineWidth=2;c.strokeRect(x,y,cw,ch);c.font='48px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(cd.s,x+cw/2,y+ch/2);}
    else{c.fillStyle='#143424';c.fillRect(x,y,cw,ch);c.strokeStyle='rgba(74,222,128,.4)';c.lineWidth=2;c.strokeRect(x,y,cw,ch);c.fillStyle='#4ade80';c.font='40px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('?',x+cw/2,y+ch/2);}}
}
cv.addEventListener('pointerdown',function(e){if(!running)return;var r=cv.getBoundingClientRect();var px=(e.clientX-r.left)*(W/r.width),py=(e.clientY-r.top)*(H/r.height);var cw=150,ch=110,gap=14,ox=(W-(COLS*cw+(COLS-1)*gap))/2,oy=(H-(ROWS*ch+(ROWS-1)*gap))/2+10;var cx=Math.floor((px-ox)/(cw+gap)),cy=Math.floor((py-oy)/(ch+gap));if(cx>=0&&cx<COLS&&cy>=0&&cy<ROWS){var i=cy*COLS+cx;if(px>=ox+cx*(cw+gap)&&px<=ox+cx*(cw+gap)+cw&&py>=oy+cy*(ch+gap)&&py<=oy+cy*(ch+gap)+ch)tap(i);}});
$('newBtn').addEventListener('click',function(){YG.click();start();});$('ovAgain').addEventListener('click',function(){YG.click();start();});
hud();
})();