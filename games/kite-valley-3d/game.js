(function () {
  'use strict';
  var ID = 'kite-valley-3d';
  var C = {
    id: ID, mode: 'first', ground: '#5a8a5a', playerColor: '#fde047', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.600000, jump: true, camDist: 5.8,
    goal: 18, timeLimit: 92,
    build: function (g) {
  var seed=4111; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<12;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('flag',x,z,{s:(1.00+rnd()*0.4),color:'#f472b6',ry:rnd()*6.28}); }
  for(i=0;i<9;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('tree',x,z,{s:(1.00+rnd()*0.4),color:'#3a8a52',ry:rnd()*6.28}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('ring',x,z,{s:(1.00+rnd()*0.4),color:'#a3e635',ry:rnd()*6.28}); }
  for(i=0;i<24;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('star',x,z,{value:10+(i%3)*2,color:['#fde047','#fef08a','#a3e635'][i%3]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('ufo',x,z,{color:'#9aa88a',speed:2.2,r:0.85,kind:'patrol',bx:Math.max(-16,Math.min(16,x+6))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集风车星  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到障碍  −6'); },
  };
  new M3D.Runner(C);
})();
