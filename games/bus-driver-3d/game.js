(function () {
  'use strict';
  var ID = 'bus-driver-3d';
  var C = {

    id: ID, mode: 'first', ground: '#2f3b46', playerColor: '#38bdf8', playerModel: 'character',
    size: 20, start: [0, 14], speed: 5.6, jump: true, camDist: 6,
    goal: 18, timeLimit: 100,
    build: function (g) {
      var seed = 4959; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 14;
      var dm = ['sign'], dc = ['#1f6b45'];
      for(i=0;i<10;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1.1-1),color:dc[i%dc.length]}); }
      var dm = ['lamp'], dc = ['#f4c95d'];
      for(i=0;i<8;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1-1),color:dc[i%dc.length]}); }
      for(i=0;i<22;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('character',x,z,{value:9,color:'#7dd3fc'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:'#94a3b8',speed:2,r:0.85,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('接到一位乘客  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('差点撞到行人  −' + 6); },
  };
  new M3D.Runner(C);
})();
