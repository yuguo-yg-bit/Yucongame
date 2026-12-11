(function () {
  'use strict';
  var ID = 'canoe-river-3d';
  var C = {

    id: ID, mode: 'third', ground: '#2b8fb3', playerColor: '#fbbf24', playerModel: 'character',
    size: 20, start: [0, 14], speed: 5.2, jump: true, camDist: 6.6,
    goal: 18, timeLimit: 95,
    build: function (g) {
      var seed = 6192; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 14;
      var dm = ['rock'], dc = ['#6b7a72', '#7a8a82'];
      for(i=0;i<16;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:0.9+rnd()*(1.2-0.9),color:dc[i%dc.length]}); }
      var dm = ['tree'], dc = ['#1f7a43'];
      for(i=0;i<8;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1.2-1),color:dc[i%dc.length]}); }
      for(i=0;i<22;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('barrel',x,z,{value:10,color:'#d9a86c'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('rock',x,z,{color:'#4a5a52',speed:1.9,r:1,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('捞起一个漂流瓶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上礁石  −' + 6); },
  };
  new M3D.Runner(C);
})();
