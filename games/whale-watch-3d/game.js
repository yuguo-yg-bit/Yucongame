(function () {
  'use strict';
  var ID = 'whale-watch-3d';
  var C = {
    id: ID, mode: 'third', ground: '#1f5a78', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.4, jump: false, camDist: 6.0,
    goal: 15, timeLimit: 85,
    build: function (g) {
  var seed=1033; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
  for(i=0;i<8;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(1.0+rnd()*0.4),color:['#5f6f66','#728178'][i%2],ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('barrel',x,z,{s:(0.9+rnd()*0.2),color:['#c98b4b'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<15;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('fish',x,z,{value:14,color:['#4a90d9','#7db8e8'][i%2]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('jelly',x,z,{color:['#c084fc','#e0b0ff'][i%2],speed:1.3,r:0.85,kind:'patrol',bx:Math.max(-13,Math.min(13,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('记录鲸鱼  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上水母  −6'); },
  };
  new M3D.Runner(C);
})();
