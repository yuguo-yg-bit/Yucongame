(function () {
  'use strict';
  var ID = 'mining-sim-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2e2a24',
    playerColor: '#f4c95d',
    size: 22,
    start: [0, 14],
    speed: 5.0,
    jump: false,
    goal: 0,
    timeLimit: 0,
    camDist: 6.4,
    build: function (g) {
      var seed = 7102; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      function st(model,x,z,name,color){var o=g.prop(model,x,z,{interact:true,radius:2.9,s:1.1,name:name,color:color});o.cool=0;return o;}
      st('rock',8.0,-3.6,'地质勘探','#5f6f66');
      st('machine',5.5,-6.3,'矿井开采','#427a5c');
      st('car',2.0,-7.8,'矿石运输','#e05a5a');
      st('oven',-2.0,-7.8,'冶炼加工','#5b6f64');
      st('shelf',-5.5,-6.3,'质检分级','#7a5a3c');
      st('cashier',-8.0,-3.6,'销售出货','#2f6a4a');
      var dc = ["#8a6236", "#3f7f5f", "#5f6f66", "#f4c95d"];
      var dm = ["crate", "barrel", "rock", "fence", "lamp"];
      for(i=0;i<14;i++){ x=(rnd()*2-1)*19.0; z=(rnd()*2-1)*19.0; if(Math.hypot(x-0,z-14)<3.4){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length]}); }
      for(i=0;i<8;i++){ var a=i/8*Math.PI*2; g.enemy('robot',Math.cos(a)*8,Math.sin(a)*7,{color:'#7dd3fc',speed:1.1,r:0.6,kind:'patrol',bx:Math.cos(a+1.4)*11,bz:Math.sin(a+1.4)*9}); }
    },
    sim: { days: 12, dayLength: 60, cash: 1200, rent: 110, rep: 50 },
    extraText: function (g) { return '¥' + g.cash; },
    update: function (g, dt) { g.props.forEach(function(o){ if(o.cool>0) o.cool-=dt; }); },
    onInteract: function (g, o) {
      var map = { '地质勘探':[40,7,0,'地质勘探完成'], '矿井开采':[70,11,6,'矿井开采完成'], '矿石运输':[85,12,6,'矿石运输完成'], '冶炼加工':[100,14,7,'冶炼加工完成'], '质检分级':[65,10,5,'质检分级完成'], '销售出货':[120,16,7,'销售出货完成'] };
      var d = map[o.name]; if (!d) { g.showMsg('这里暂时无法操作'); return; }
      if (o.cool > 0) { g.showMsg(o.name + '冷却中 ' + Math.ceil(o.cool) + 's'); return; }
      o.cool = d[2];
      g.cash += d[0]; g.addScore(d[1]); g.rep = Math.min(100, g.rep + 1);
      g.showMsg(d[3] + '  +¥' + d[0] + '  +' + d[1] + '分');
      if (window.YG) YG.good();
    },
    onHit: function (g) { g.showMsg('注意来往人员，小心碰撞'); },
    onDayEnd: function (g) { var b=Math.round(g.cash*0.03+g.rep*0.6); g.addScore(b); g.showMsg('今日结算 +'+b+'分'); },
    onNewDay: function (g) { g.props.forEach(function(o){ o.cool=0; }); },
  };
  new M3D.Runner(C);
})();