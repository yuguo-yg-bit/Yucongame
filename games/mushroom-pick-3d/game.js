(function () {
  'use strict';
  var ID = 'mushroom-pick-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2b3a24',
    playerColor: '#a3e635',
    size: 18.0,
    start: [0.0, 13.0],
    speed: 5.40,
    jump: true,
    goal: 20,
    timeLimit: 90,
    camDist: 5.6,
    build: function (g) {
      var seed = 163;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      g.item('mushroom', 0.0, 11.1, { color:'#d94f4f', value:9 });
      for(i=0;i<23;i++){
        x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0;
        if(Math.hypot(x-(0.0),z-(13.0))<2.2){i--;continue;}
        g.item('mushroom',x,z,{color:'#d94f4f',value:9});
      }
      for(i=0;i<6;i++){
        x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0;
        if(Math.hypot(x-(0.0),z-(13.0))<3.0)continue;
        g.prop('tree',x,z,{s:.75+rnd()*.7,solid:true,sw:.8,sd:.8,color:'#1f7a43'});
      }
      for(i=0;i<7;i++){
        x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0;
        if(Math.hypot(x-(0.0),z-(13.0))<3.5){i--;continue;}
        g.enemy('robot',x,z,{color:'#8b5b9c',speed:1.50,r:0.7,kind:'patrol',bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8});
      }

    },

  };
  new M3D.Runner(C);
})();
