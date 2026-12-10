(function () {
  'use strict';
  var ID = 'car-dealership-sim-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2a343e',
    playerColor: '#38bdf8',
    size: 20,
    start: [0, 14],
    speed: 5.4,
    jump: false,
    goal: 0,
    timeLimit: 0,
    camDist: 6.4,
    
    build: function (g) {
      var i,a,x,z; var seed = 9002; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      function st(model,x,z,name,color){var o=g.prop(model,x,z,{interact:true,radius:3.1,s:1.2,name:name,color:color});o.cool=0;return o;}
      st('cashier',-12,14,'客户接待','#1d6a4a');
      st('car',-5,15,'车辆展示','#e05a5a');
      st('sign',2,16,'试驾登记','#1f6b45');
      st('shelf',9,14,'配件销售','#8a6236');
      st('machine',-8,4,'维修保养','#427a5c');
      st('table',8,3,'签约交付','#9a6b40');
      for(i=0;i<10;i++){ x=(rnd()*2-1)*19; z=(rnd()*2-1)*19; if(Math.hypot(x,z-14)<3.2){continue;} g.prop('car',x,z,{color:['#e05a5a','#38bdf8','#f4c95d','#d8f5df'][i%4]}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*19; z=(rnd()*2-1)*19; if(Math.hypot(x,z-14)<3.2){continue;} g.prop('lamp',x,z,{color:'#a5f3fc'}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*19; z=(rnd()*2-1)*19; if(Math.hypot(x,z-14)<3.2){continue;} g.prop('building',x,z,{color:'#3a5a6a',h:3}); }
      for(i=0;i<8;i++){var a=i/8*Math.PI*2; g.enemy('character',Math.cos(a)*9,Math.sin(a)*8,{color:['#7dd3fc','#a3e635','#f4c95d'][i%3],speed:1.1,r:.6,kind:'patrol',bx:Math.cos(a+1.5)*12,bz:Math.sin(a+1.5)*10}); }
    },
    onInteract: function (g, o) {
      var table = {'客户接待':[35,8,4,'接待客户'], '车辆展示':[90,14,7,'展示新车'],
        '试驾登记':[55,10,6,'试驾完成'], '配件销售':[48,10,5,'售出配件'],
        '维修保养':[75,13,8,'维保完工'], '签约交付':[120,18,9,'签约交车']};
      var v = table[o.name] || [20,4,3,'日常维护'];
      if(o.cool>0){ g.showMsg(o.name+'冷却中 '+Math.ceil(o.cool)+'s'); return; }
      o.cool = v[2];
      g.cash += v[0]; g.addScore(v[1]); g.rep = Math.min(100, g.rep + 1);
      g.showMsg(v[3]+'  +¥'+v[0]+'  +'+v[1]+'分');
      if(window.YG)YG.good();
    },
    onHit: function (g) { g.showMsg('注意来往客户，小心碰撞'); },
    onDayEnd: function (g) { var bonus=Math.round(g.cash*.04+g.rep*.8); g.addScore(bonus); g.showMsg('今日结算 +'+bonus+'分'); },
    onNewDay: function (g) { g.props.forEach(function(o){ o.cool=0; }); var a=Math.random()*Math.PI*2; g.enemy('character',Math.cos(a)*7,Math.sin(a)*6,{color:'#38bdf8',speed:1.1,r:.6,kind:'patrol',bx:Math.cos(a+1.2)*9,bz:Math.sin(a+1.2)*8}); },
  };
  new M3D.Runner(C);
})();
