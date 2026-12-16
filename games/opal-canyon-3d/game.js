(function () {
  'use strict';
  var ID = 'opal-canyon-3d';
  var C = {
    id: ID, mode: 'third', ground: '#7a5a6a', playerColor: '#f0abfc', playerModel: 'character',
    size: 19, start: [0, 15], speed: 5.600000, jump: true, camDist: 5.8,
    goal: 18, timeLimit: 94,
    build: function (g) {
  var seed=3606; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<16;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(1.20+rnd()*0.4),color:'#8a6a7a',ry:rnd()*6.28}); }
  for(i=0;i<8;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('crystal',x,z,{s:(1.00+rnd()*0.4),color:'#d8b4fe',ry:rnd()*6.28}); }
  for(i=0;i<3;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('building',x,z,{s:(0.90+rnd()*0.4),color:'#6a4a5a',ry:rnd()*6.28}); }
  for(i=0;i<24;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('gem',x,z,{value:10+(i%3)*2,color:['#c084fc','#f0abfc','#e879f9'][i%3]}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:'#8a7a95',speed:2.3,r:0.85,kind:'patrol',bx:Math.max(-17,Math.min(17,x+6))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集蛋白石  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到障碍  −6'); },
  };
  new M3D.Runner(C);
})();
