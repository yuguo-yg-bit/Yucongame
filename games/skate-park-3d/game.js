(function () {
  'use strict';
  var ID = 'skate-park-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#1c2e3c',
    playerColor: '#f472b6',
    size: 20,
    start: [0, 13],
    speed: 6.2,
    jump: true,
    goal: 16,
    timeLimit: 120,
    camDist: 6.0,
    
    build: function (g) {
      var seed = 501; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("cone",x,z,{"color": "#e05a5a"}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("fence",x,z,{"ry": 0}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("lamp",x,z,{}); }
      for(i=0;i<16;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<2.6){i--;continue;} g.item("coin",x,z,{value:10}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<4.00){i--;continue;} g.enemy("robot",x,z,{color:"#94a3b8",speed:1.7,r:.7,kind:'patrol',bx:x+6,bz:z+4}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('漂亮！拾到金币  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上路障  −6'); },

  };
  new M3D.Runner(C);
})();
