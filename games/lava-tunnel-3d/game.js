(function () {
  'use strict';
  var ID = 'lava-tunnel-3d';
  var C = {
    id: ID, mode: 'third', ground: '#4a2a22', playerColor: '#fb923c', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.800000, jump: true, camDist: 5.8,
    goal: 18, timeLimit: 90,
    build: function (g) {
  var seed=3808; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<16;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(1.20+rnd()*0.4),color:'#5a3a2a',ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('lava',x,z,{s:(1.00+rnd()*0.4),color:'#e2552f',ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('crystal',x,z,{s:(1.00+rnd()*0.4),color:'#fb923c',ry:rnd()*6.28}); }
  for(i=0;i<24;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('gem',x,z,{value:10+(i%3)*2,color:['#f97316','#fb923c','#fdba74'][i%3]}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:'#a8552a',speed:2.5,r:0.85,kind:'patrol',bx:Math.max(-16,Math.min(16,x+6))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集火晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到障碍  −6'); },
  };
  new M3D.Runner(C);
})();
