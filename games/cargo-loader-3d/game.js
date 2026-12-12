(function () {
  'use strict';
  var ID = 'cargo-loader-3d';
  var C = {
    id: ID, mode: 'third', ground: '#5a5a4a', playerColor: '#a3e635', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.4, jump: false, camDist: 5.8,
    goal: 18, timeLimit: 88,
    build: function (g) {
  var seed=2117; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<12;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('crate',x,z,{s:(1.0+rnd()*0.45),color:['#8a6236','#a07848'][i%2],ry:rnd()*6.28}); }
  for(i=0;i<8;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.8){continue;} g.prop('barrel',x,z,{s:(1.0+rnd()*0.45),color:['#3f7f5f'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<22;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('chest',x,z,{value:12,color:['#f4c95d','#e07a5f'][i%2]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:['#7d8f95'][i%1],speed:1.9,r:0.85,kind:'patrol',bx:Math.max(-16,Math.min(16,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('搬运货物箱  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上叉车机器人  −6'); },
  };
  new M3D.Runner(C);
})();
