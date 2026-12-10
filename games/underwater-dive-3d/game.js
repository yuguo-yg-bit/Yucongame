(function () {
  'use strict';
  var ID = 'underwater-dive-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#123b4a',
    playerColor: '#a3e635',
    size: 20.0,
    start: [0.0, 13.0],
    speed: 5.40,
    jump: false,
    goal: 19,
    timeLimit: 120,
    camDist: 5.6,
    build: function (g) {
      var seed = 97;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      g.item('gem', 0.0, 11.1, { color:'#e0f7ff', value:10 });
      for(i=0;i<23;i++){
        x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0;
        if(Math.hypot(x-(0.0),z-(13.0))<2.2){i--;continue;}
        g.item('gem',x,z,{color:'#e0f7ff',value:10});
      }
      for(i=0;i<12;i++){
        x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0;
        if(Math.hypot(x-(0.0),z-(13.0))<3.0)continue;
        g.prop('rock',x,z,{s:.75+rnd()*.7,solid:true,sw:.8,sd:.8,color:'#2d6b70'});
      }
      for(i=0;i<8;i++){
        x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0;
        if(Math.hypot(x-(0.0),z-(13.0))<3.5){i--;continue;}
        g.enemy('robot',x,z,{color:'#c084fc',speed:1.60,r:0.8,kind:'patrol',bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8});
      }

    },

  };
  new M3D.Runner(C);
})();
