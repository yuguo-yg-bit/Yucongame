(function () {
  'use strict';
  var ID = 'car-wash-worker-3d';
  var C = {

    id: ID, mode: 'third', ground: '#3a4a52', playerColor: '#38bdf8', playerModel: 'character',
    size: 19, start: [0, 13], speed: 5.2, jump: true, camDist: 6.2,
    goal: 17, timeLimit: 90,
    build: function (g) {
      var seed = 6466; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      var dm = ['car'], dc = ['#e05a5a', '#5a8ae0', '#e0c05a'];
      for(i=0;i<8;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1-1),color:dc[i%dc.length]}); }
      var dm = ['machine'], dc = ['#427a5c'];
      for(i=0;i<6;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1-1),color:dc[i%dc.length]}); }
      for(i=0;i<21;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('balloon',x,z,{value:10,color:'#7dd3fc'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('car',x,z,{color:'#94a3b8',speed:2,r:1.1,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('擦亮一辆车  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被车辆碰到  −' + 6); },
  };
  new M3D.Runner(C);
})();
