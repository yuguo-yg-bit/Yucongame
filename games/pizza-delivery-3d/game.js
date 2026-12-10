(function () {
  'use strict';
  var ID = 'pizza-delivery-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2b2a3a',
    playerColor: '#e05a5a',
    size: 21,
    start: [0, 14],
    speed: 6.8,
    jump: true,
    goal: 14,
    timeLimit: 110,
    camDist: 6.0,
    build: function (g) {
      var seed = 6112; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#2b6b4a", "#f4c95d", "#1f6b45", "#e05a5a"];
      var dm = ["building", "lamp", "sign", "car"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0,z-14)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.9+rnd()*0.3}); }
      for(i=0;i<14;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x-0,z-14)<2.8){i--;continue;} g.item('chest',x,z,{value:10,color:'#b98349'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-14)<5){i--;continue;} g.enemy('robot',x,z,{color:'#94a3b8',speed:1.7,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('送达一份披萨  +10'); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到路人  −6'); },
  };
  new M3D.Runner(C);
})();