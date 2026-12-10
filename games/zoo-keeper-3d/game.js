(function () {
  'use strict';
  var ID = 'zoo-keeper-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#33412a',
    playerColor: '#f4c95d',
    size: 20,
    start: [0, 13],
    speed: 5.2,
    jump: false,
    goal: 18,
    timeLimit: 150,
    camDist: 5.6,
    
    build: function (g) {
      var seed = 1433; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<14;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("fence",x,z,{}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("sign",x,z,{"color": "#1f6b45"}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("sink",x,z,{}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("table",x,z,{}); }
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<2.6){i--;continue;} g.item("crate",x,z,{value:10,color:["#b98349", "#d9a05b"]}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<4.00){i--;continue;} g.enemy("character",x,z,{speed:1.5,r:.7,kind:'patrol',bx:x+6,bz:z+4,color:'#a3e635'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('投喂饲料  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被猛兽吓退  −6'); },

  };
  new M3D.Runner(C);
})();
