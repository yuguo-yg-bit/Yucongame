(function () {
  'use strict';
  var ID = 'ice-cream-stand-3d';
  var C = {
    id: ID, mode: 'third', ground: '#2f3a2a', playerColor: '#f9a8d4',
    size: 20, start: [0, 13], speed: 6.0, jump: true,
    goal: 14, timeLimit: 100, camDist: 6.0,
    build: function (g) {
      var seed = 2823; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#f9a8d4", "#fbbf24", "#f472b6", "#a3e635"], dm = ["table", "chair", "sign", "counter"];
      for(i=0;i<17;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.85+rnd()*0.4}); }
      for(i=0;i<17;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-0,z-13)<3){i--;continue;} g.item('gem',x,z,{value:10,color:'#fbcfe8'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-13)<6){i--;continue;} g.enemy('character',x,z,{color:'#fb7185',speed:1.8,r:0.8,kind:'chase',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('卖出一支冰淇淋  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到排队的顾客  −6'); },
  };
  new M3D.Runner(C);
})();
