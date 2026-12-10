(function () {
  'use strict';
  var ID = 'night-market-sim-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2a2340',
    playerColor: '#f4c95d',
    size: 20,
    start: [0, 14],
    speed: 5.4,
    jump: false,
    goal: 0,
    timeLimit: 0,
    camDist: 6.4,
    
    build: function (g) {
      var i,a,x,z; var seed = 9001; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      function st(model,x,z,name,color,rad){var o=g.prop(model,x,z,{interact:true,radius:rad||3.0,s:1.15,name:name,color:color});o.cool=0;return o;}
      st('counter',-12,14,'烧烤摊','#b45309');
      st('table',-6,16,'小吃摊','#a16207');
      st('barrel',0,16,'鲜榨饮品','#0e7490');
      st('shelf',7,15,'玩具杂货','#7c3aed');
      st('ring',13,13,'幸运套圈','#db2777',3.4);
      st('sign',0,-13,'舞台揽客','#be123c');
      for(i=0;i<14;i++){ x=(rnd()*2-1)*19; z=(rnd()*2-1)*19; if(Math.hypot(x,z-14)<3.2){continue;} g.prop('lamp',x,z,{color:'#fde68a'}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*19; z=(rnd()*2-1)*19; if(Math.hypot(x,z-14)<3.2){continue;} g.prop('building',x,z,{color:'#3a2f5a',h:3.2}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*19; z=(rnd()*2-1)*19; if(Math.hypot(x,z-14)<3.2){continue;} g.prop('crate',x,z,{}); }
      for(i=0;i<4;i++){var a=i/4*Math.PI*2; g.prop('car',Math.cos(a)*12,Math.sin(a)*10,{color:'#e05a5a'});}
      for(i=0;i<8;i++){var a=i/8*Math.PI*2; g.enemy('character',Math.cos(a)*9,Math.sin(a)*8,{color:['#f472b6','#67e8f9','#a3e635'][i%3],speed:1.1,r:.6,kind:'patrol',bx:Math.cos(a+1.4)*12,bz:Math.sin(a+1.4)*10}); }
    },
    onInteract: function (g, o) {
      var table = {'烧烤摊':[55,10,5,'烤串飘香'], '小吃摊':[42,8,4,'小吃出餐'], '鲜榨饮品':[38,8,4,'饮品售出'],
        '玩具杂货':[45,9,5,'玩具热卖'], '幸运套圈':[60,12,6,'套圈中奖'], '舞台揽客':[35,10,7,'舞台表演']};
      var v = table[o.name] || [20,4,3,'日常维护'];
      if(o.cool>0){ g.showMsg(o.name+'冷却中 '+Math.ceil(o.cool)+'s'); return; }
      o.cool = v[2];
      g.cash += v[0]; g.addScore(v[1]); g.rep = Math.min(100, g.rep + 1);
      g.showMsg(v[3]+'  +¥'+v[0]+'  +'+v[1]+'分');
      if(window.YG)YG.good();
    },
    onHit: function (g) { g.showMsg('注意来往顾客，小心碰撞'); },
    onDayEnd: function (g) { var bonus=Math.round(g.cash*.04+g.rep*.8); g.addScore(bonus); g.showMsg('今日结算 +'+bonus+'分'); },
    onNewDay: function (g) { g.props.forEach(function(o){ o.cool=0; }); var a=Math.random()*Math.PI*2; g.enemy('character',Math.cos(a)*7,Math.sin(a)*6,{color:'#f472b6',speed:1.1,r:.6,kind:'patrol',bx:Math.cos(a+1.2)*9,bz:Math.sin(a+1.2)*8}); },
  };
  new M3D.Runner(C);
})();
