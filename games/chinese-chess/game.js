(function () {
'use strict';
var ID='chinese-chess';
var $=function(id){return document.getElementById(id);};
var cv=$('cv'), c=cv.getContext('2d'), W=800, H=480;
var CELL=50, OX=75, OY=25, COLS=9, ROWS=10;
var board=[], turn='r', sel=null, running=false, raf, score=0, moves=0, gameOver=false, msg='';
var lastMove=null;
// 初始布局：r 红（下方，玩家） b 黑（上方，AI）
var INIT=[
 ['b车','b马','b象','b士','b将','b士','b象','b马','b车'],
 ['','','','','','','','',''],
 ['','b炮','','','','','','b炮',''],
 ['b卒','','b卒','','b卒','','b卒','','b卒'],
 ['','','','','','','','',''],
 ['','','','','','','','',''],
 ['r兵','','r兵','','r兵','','r兵','','r兵'],
 ['','r炮','','','','','','r炮',''],
 ['','','','','','','','',''],
 ['r车','r马','r相','r仕','r帅','r仕','r相','r马','r车']
];
function clone(b){ return b.map(function(row){return row.slice();}); }
function hud(){ $('score').textContent=score; $('extra').textContent=moves+'步'; $('best').textContent=YG.best(ID)||'--'; }
function inside(r,col){ return r>=0&&r<ROWS&&col>=0&&col<COLS; }
function color(p){ return p?p.charAt(0):null; }
function name(p){ return p?p.charAt(1):null; }

function genMoves(b,r,col){
  var p=b[r][col], side=color(p), nm=name(p), res=[];
  function add(rr,cc){ if(inside(rr,cc)&&color(b[rr][cc])!==side) res.push([rr,cc]); }
  function clearPath(r1,c1,r2,c2){
    var dr=r2>r1?1:(r2<r1?-1:0), dc=c2>c1?1:(c2<c1?-1:0), r=r1+dr,c=c1+dc, n=0;
    while(r!==r2||c!==c2){ if(b[r][c]) n++; r+=dr; c+=dc; }
    return n===0;
  }
  if(nm==='车'){
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
      var rr=r+d[0],cc=col+d[1];
      while(inside(rr,cc)){
        if(!b[rr][cc]) res.push([rr,cc]); else { if(color(b[rr][cc])!==side)res.push([rr,cc]); break; }
        rr+=d[0]; cc+=d[1];
      }
    });
  } else if(nm==='马'){
    var d=[[2,1],[2,-1],[-2,1],[-2,-1],[1,2],[1,-2],[-1,2],[-1,-2]];
    d.forEach(function(m){
      var rr=r+m[0],cc=col+m[1]; if(!inside(rr,cc))return;
      var legR=r+(m[0]>0?1:-1), legC=(Math.abs(m[0])===2)?col:col+(m[1]>0?1:-1);
      if(!inside(legR,legC)||!b[legR][legC]) add(rr,cc);
    });
  } else if(nm==='炮'){
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
      var rr=r+d[0],cc=col+d[1],screen=false;
      while(inside(rr,cc)){
        if(!screen){ if(!b[rr][cc]) res.push([rr,cc]); else screen=true; }
        else { if(b[rr][cc]){ if(color(b[rr][cc])!==side)res.push([rr,cc]); break; } }
        rr+=d[0]; cc+=d[1];
      }
    });
  } else if(nm==='相'||nm==='象'){
    [[2,2],[2,-2],[-2,2],[-2,-2]].forEach(function(m){
      var rr=r+m[0],cc=col+m[1]; if(!inside(rr,cc))return;
      var er=(r+rr)/2,ec=(col+cc)/2;
      if(b[er][ec])return;
      var own=side==='r'?0:5, maxR=side==='r'?9:4;
      if(rr>=own&&rr<=maxR) add(rr,cc);
    });
  } else if(nm==='仕'||nm==='士'){
    [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function(m){
      var rr=r+m[0],cc=col+m[1]; if(!inside(rr,cc))return;
      var minC=3,maxC=5,minR=side==='r'?7:0,maxR=side==='r'?9:2;
      if(rr>=minR&&rr<=maxR&&cc>=minC&&cc<=maxC) add(rr,cc);
    });
  } else if(nm==='将'||nm==='帅'){
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(m){
      var rr=r+m[0],cc=col+m[1]; if(!inside(rr,cc))return;
      var minR=side==='r'?7:0,maxR=side==='r'?9:2;
      if(rr>=minR&&rr<=maxR&&cc>=3&&cc<=5) add(rr,cc);
    });
  } else if(nm==='兵'||nm==='卒'){
    var fwd=side==='r'?-1:1;
    add(r+fwd,col);
    var crossed=side==='r'?r<=4:r>=5;
    if(crossed){ add(r,col-1); add(r,col+1); }
  }
  return res;
}
function findKing(b,side){
  var k=side==='r'?'r帅':'b将';
  for(var r=0;r<ROWS;r++)for(var col=0;col<COLS;col++)if(b[r][col]===k)return [r,col];
  return null;
}
function inCheck(b,side){
  var kp=findKing(b,side); if(!kp)return true;
  for(var r=0;r<ROWS;r++)for(var col=0;col<COLS;col++){
    if(color(b[r][col])===side||!b[r][col])continue;
    var ms=genMoves(b,r,col);
    for(var i=0;i<ms.length;i++)if(ms[i][0]===kp[0]&&ms[i][1]===kp[1])return true;
  }
  return false;
}
function apply(b,from,to){ var p=b[from[0]][from[1]]; b[to[0]][to[1]]=p; b[from[0]][from[1]]=''; return p; }
function legalMoves(b,r,col){
  var side=color(b[r][col]), ms=genMoves(b,r,col), out=[];
  for(var i=0;i<ms.length;i++){
    var nb=clone(b); apply(nb,[r,col],ms[i]);
    if(!inCheck(nb,side)) out.push(ms[i]);
  }
  return out;
}
function allMoves(b,side){
  var out=[];
  for(var r=0;r<ROWS;r++)for(var col=0;col<COLS;col++){
    if(color(b[r][col])!==side)continue;
    var ms=legalMoves(b,r,col);
    for(var i=0;i<ms.length;i++) out.push({from:[r,col],to:ms[i],piece:b[r][col]});
  }
  return out;
}
var VAL={'帅':10000,'将':10000,'车':900,'马':400,'炮':450,'相':200,'象':200,'仕':200,'士':200,'兵':100,'卒':100};
function evaluate(b,side){
  var s=0;
  for(var r=0;r<ROWS;r++)for(var col=0;col<COLS;col++){
    var p=b[r][col]; if(!p)continue;
    var v=VAL[name(p)]||0;
    s += (color(p)===side)?v:-v;
  }
  return s;
}
function aiMove(){
  if(gameOver||!running)return;
  var moves=allMoves(board,'b'); if(!moves.length){ finish('r'); return; }
  var best=-1e9, bestM=null;
  moves.forEach(function(m){
    var nb=clone(board); apply(nb,m.from,m.to);
    var sc=evaluate(nb,'b') + (Math.random()*20);
    // 简单两层：考虑红方最佳回应
    var replies=allMoves(nb,'r');
    if(replies.length){
      var worst=1e9;
      replies.forEach(function(rep){
        var nb2=clone(nb); apply(nb2,rep.from,rep.to);
        worst=Math.min(worst,evaluate(nb2,'b'));
      });
      sc=sc*0.5+worst*0.5;
    }
    if(sc>best){ best=sc; bestM=m; }
  });
  if(bestM){
    var captured=board[bestM.to[0]][bestM.to[1]];
    apply(board,bestM.from,bestM.to);
    lastMove=bestM; moves++;
    if(captured){ score+=VAL[name(captured)]/10|0; YG.good(); }
    else YG.click();
    turn='r'; hud(); draw();
    if(!allMoves(board,'r').length) finish('b');
  }
}
function finish(winner){
  gameOver=true; running=false;
  var isNew=score>YG.best(ID); YG.best(ID,score);
  $('ovTitle').textContent=winner==='r'?'🎉 你赢了！':(winner==='b'?'😢 惜败':'和棋');
  $('ovText').textContent='得分 '+score+'，共走 '+moves+' 步。'+(isNew?' 刷新最佳！':'');
  $('ovAgain').textContent='再玩一次'; $('overlay').classList.remove('hidden'); hud();
}
function start(){
  board=clone(INIT); turn='r'; sel=null; score=0; moves=0; gameOver=false; lastMove=null; msg='';
  running=true; $('overlay').classList.add('hidden'); hud(); draw();
}
function clickCell(r,col){
  if(!running||gameOver||turn!=='r')return;
  var p=board[r][col];
  if(sel){
    if(sel[0]===r&&sel[1]===col){ sel=null; draw(); return; }
    var ms=legalMoves(board,sel[0],sel[1]);
    var valid=ms.some(function(m){return m[0]===r&&m[1]===col;});
    if(valid){
      var captured=board[r][col];
      board[r][col]=board[sel[0]][sel[1]]; board[sel[0]][sel[1]]='';
      lastMove={from:sel,to:[r,col]}; sel=null; moves++;
      if(captured){ score+=VAL[name(captured)]/10|0; YG.good(); } else YG.click();
      turn='b'; hud(); draw();
      if(!allMoves(board,'b').length){ finish('r'); return; }
      setTimeout(aiMove, 350);
      return;
    }
  }
  if(p&&color(p)==='r'){ sel=[r,col]; YG.click(); draw(); }
  else sel=null;
  draw();
}
function draw(){
  c.fillStyle='#0e2a1c'; c.fillRect(0,0,W,H);
  // 棋盘
  var bw=COLS*CELL, bh=ROWS*CELL;
  c.fillStyle='#d9b877'; c.fillRect(OX-20,OY-20,bw+40,bh+40);
  c.strokeStyle='#5b3f1e'; c.lineWidth=2;
  // 横线
  for(var r=0;r<ROWS;r++){ c.beginPath(); c.moveTo(OX,OY+r*CELL); c.lineTo(OX+(COLS-1)*CELL,OY+r*CELL); c.stroke(); }
  // 竖线（楚河汉界断开）
  for(var col=0;col<COLS;col++){
    if(col===0||col===COLS-1){ c.beginPath(); c.moveTo(OX+col*CELL,OY); c.lineTo(OX+col*CELL,OY+(ROWS-1)*CELL); c.stroke(); }
    else {
      c.beginPath(); c.moveTo(OX+col*CELL,OY); c.lineTo(OX+col*CELL,OY+4*CELL); c.stroke();
      c.beginPath(); c.moveTo(OX+col*CELL,OY+5*CELL); c.lineTo(OX+col*CELL,OY+9*CELL); c.stroke();
    }
  }
  c.fillStyle='#5b3f1e'; c.font='bold 20px sans-serif'; c.textAlign='center'; c.textBaseline='middle';
  c.fillText('楚 河　　　漢 界', OX+bw/2, OY+4.5*CELL);
  // 九宫斜线
  c.strokeStyle='#5b3f1e'; c.lineWidth=1;
  [[0,3,2,5],[7,3,9,5]].forEach(function(g){
    c.beginPath(); c.moveTo(OX+g[2]*CELL,OY+g[0]*CELL); c.lineTo(OX+g[3]*CELL,OY+g[1]*CELL); c.stroke();
    c.beginPath(); c.moveTo(OX+g[3]*CELL,OY+g[0]*CELL); c.lineTo(OX+g[2]*CELL,OY+g[1]*CELL); c.stroke();
  });
  // 高亮
  if(sel&&running){
    c.fillStyle='rgba(163,230,53,.35)'; c.fillRect(OX+sel[1]*CELL-18,OY+sel[0]*CELL-18,36,36);
    var ms=legalMoves(board,sel[0],sel[1]);
    ms.forEach(function(m){
      c.fillStyle='rgba(34,197,94,.25)'; c.beginPath(); c.arc(OX+m[1]*CELL,OY+m[0]*CELL,8,0,Math.PI*2); c.fill();
    });
  }
  if(lastMove){
    c.strokeStyle='rgba(244,201,93,.7)'; c.lineWidth=2;
    c.strokeRect(OX+lastMove.to[1]*CELL-19,OY+lastMove.to[0]*CELL-19,38,38);
  }
  // 棋子
  for(var r=0;r<ROWS;r++)for(var col=0;col<COLS;col++){
    var p=board[r][col]; if(!p)continue;
    var x=OX+col*CELL, y=OY+r*CELL;
    c.fillStyle='#f3e6bf'; c.beginPath(); c.arc(x,y,20,0,Math.PI*2); c.fill();
    c.strokeStyle=color(p)==='r'?'#b91c1c':'#1f2937'; c.lineWidth=2; c.stroke();
    c.fillStyle=color(p)==='r'?'#b91c1c':'#1f2937'; c.font='bold 18px sans-serif'; c.textAlign='center'; c.textBaseline='middle';
    c.fillText(name(p),x,y);
  }
  // HUD
  c.fillStyle='rgba(4,20,12,.9)'; c.fillRect(0,0,W,22);
  c.fillStyle='#a3e635'; c.font='bold 12px sans-serif'; c.textAlign='left'; c.textBaseline='middle';
  c.fillText('得分 '+score+'　'+moves+' 步　'+(turn==='r'?(running?'轮到你（红方）':''):'AI 思考中…'),10,11);
  c.textAlign='right'; c.fillText('点击棋子走棋',W-10,11);
}
cv.addEventListener('pointerdown',function(e){
  if(!running)return;
  var r=cv.getBoundingClientRect();
  var px=(e.clientX-r.left)*(W/r.width), py=(e.clientY-r.top)*(H/r.height);
  var col=Math.round((px-OX)/CELL), row=Math.round((py-OY)/CELL);
  if(inside(row,col)&&Math.abs(px-(OX+col*CELL))<24&&Math.abs(py-(OY+row*CELL))<24) clickCell(row,col);
});
window.addEventListener('keydown',function(e){
  if(e.key==='r'||e.key==='R'){ /* 保留：重玩请用按钮 */ }
});
$('newBtn').addEventListener('click',function(){YG.click();start();});
$('ovAgain').addEventListener('click',function(){YG.click();start();});
board=clone(INIT); hud(); draw();
})();
