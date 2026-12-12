(function () {
  'use strict';
  var ID = 'savanna-drive-3d';
  var C = {
    id: ID, mode: 'third', ground: '#6a5a3a', playerColor: '#fbbf24', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.6, jump: false, camDist: 5.8,
    goal: 16, timeLimit: 90,
    build: function (g) {
  var seed=4120; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
  for(i=0;i<10;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('tree',x,z,{s:(1.0+rnd()*0.45),color:['#8a7a3a','#9a8a42'],ry:rnd()*6.28}); }
  for(i=0;i<8;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.6){continue;} g.prop('rock',x,z,{s:(1.0+rnd()*0.45),color:['#8a7f70','#9a9080'],ry:rnd()*6.28}); }
  for(i=0;i<20;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('gem',x,z,{value:12,color:['#fbbf24','#fcd34d']}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy('car',x,z,{color:'#8a5a3a',speed:1.8,r:0.85,kind:'patrol',bx:Math.max(-14,Math.min(14,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾取动物宝石  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上越野车  −6'); },
  };
  new M3D.Runner(C);
})();
