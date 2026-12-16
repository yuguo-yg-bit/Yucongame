(function () {
  'use strict';
  var ID = 'starlit-desert-3d';
  var C = {
    id: ID, mode: 'third', ground: '#b08d57', playerColor: '#fcd34d', playerModel: 'character',
    size: 20, start: [0, 15], speed: 5.700000, jump: true, camDist: 5.8,
    goal: 20, timeLimit: 96,
    build: function (g) {
  var seed=4414; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<15;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(1.10+rnd()*0.4),color:'#c2a878',ry:rnd()*6.28}); }
  for(i=0;i<8;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('crystal',x,z,{s:(1.00+rnd()*0.4),color:'#fcd34d',ry:rnd()*6.28}); }
  for(i=0;i<3;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('building',x,z,{s:(0.90+rnd()*0.4),color:'#8a6a4a',ry:rnd()*6.28}); }
  for(i=0;i<26;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('star',x,z,{value:10+(i%3)*2,color:['#fcd34d','#fde68a','#fbbf24'][i%3]}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:'#9a8a6a',speed:2.3,r:0.85,kind:'patrol',bx:Math.max(-18,Math.min(18,x+6))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集星砂晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到障碍  −6'); },
  };
  new M3D.Runner(C);
})();
