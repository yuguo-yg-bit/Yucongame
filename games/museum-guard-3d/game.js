(function () {
  'use strict';
  var ID = 'museum-guard-3d';
  var C = {
    id: ID, mode: 'first', ground: '#3a3a4a', playerColor: '#a3e635', playerModel: 'character',
    size: 17, start: [0, 14], speed: 5.2, jump: false, camDist: 5.8,
    goal: 16, timeLimit: 92,
    build: function (g) {
  var seed=2120; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
  for(i=0;i<9;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.4){continue;} g.prop('shelf',x,z,{s:(1.0+rnd()*0.45),color:['#7a5a3c'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<8;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.8){continue;} g.prop('crate',x,z,{s:(1.0+rnd()*0.45),color:['#8a6236'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<20;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('gem',x,z,{value:12,color:['#f4c95d','#7dd3fc'][i%2]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:['#9aa5b1'][i%1],speed:1.7,r:0.85,kind:'patrol',bx:Math.max(-15,Math.min(15,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('回收珍贵展品  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上安保机器人  −6'); },
  };
  new M3D.Runner(C);
})();
