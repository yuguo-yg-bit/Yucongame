(function () {
  'use strict';
  var ID = 'clover-meadow-3d';
  var C = {
    id: ID, mode: 'first', ground: '#3f8a4a', playerColor: '#86efac', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.600000, jump: true, camDist: 5.8,
    goal: 18, timeLimit: 90,
    build: function (g) {
  var seed=4717; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<14;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('mushroom',x,z,{s:(1.00+rnd()*0.4),color:'#d94f4f',ry:rnd()*6.28}); }
  for(i=0;i<8;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('fence',x,z,{s:(1.00+rnd()*0.4),color:'#9acaa0',ry:rnd()*6.28}); }
  for(i=0;i<8;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('tree',x,z,{s:(1.00+rnd()*0.4),color:'#2f8f5f',ry:rnd()*6.28}); }
  for(i=0;i<24;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('gem',x,z,{value:10+(i%3)*2,color:['#4ade80','#86efac','#a3e635'][i%3]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('ufo',x,z,{color:'#9aa88a',speed:2.2,r:0.85,kind:'patrol',bx:Math.max(-16,Math.min(16,x+6))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集幸运晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到障碍  −6'); },
  };
  new M3D.Runner(C);
})();
