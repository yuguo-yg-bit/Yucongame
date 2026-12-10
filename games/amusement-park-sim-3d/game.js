(function () {
  'use strict';
  var ID = 'amusement-park-sim-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#274532',
    playerColor: '#f4c95d',
    size: 22.0,
    start: [0.0, 12.0],
    speed: 5.00,
    jump: false,
    goal: 0,
    timeLimit: 0,
    camDist: 6.2,
    build: function (g) {
      var i,a,st;
      st=function(model,x,z,name,color){var o=g.prop(model,x,z,{interact:true,radius:2.8,s:1.1,name:name,color:color});o.cool=0;return o;};
      st('cashier', 0, 13.5, '售票', '#2f6a4a');
      st('sign', 8, 13.5, '检票入园', '#1f6b45');
      st('wheel', -9, 5, '启动摩天轮', '#a3e635');
      st('slide', 9, 5, '开放滑梯', '#e07a5f');
      st('counter', 0, -4, '小吃补货', '#2f6a4a');
      st('machine', -9, -11, '设备检修', '#427a5c');
      g.prop('lamp',-12,14,{s:.9});g.prop('lamp',12,14,{s:.9});g.prop('tree',-14,-2,{s:1.2});g.prop('tree',14,-2,{s:1.2});g.prop('cashier',-4,13.5,{s:1});
      for(i=0;i<8;i++){
        a=i/8*Math.PI*2;
        g.enemy('character',Math.cos(a)*6,Math.sin(a)*5,{color:['#a3e635','#7dd3fc','#f4c95d','#f0a8ff'][i%4],speed:1.1,r:.6,kind:'patrol',bx:Math.cos(a+1.6)*8,bz:Math.sin(a+1.6)*7});
      }

    },
    sim: { days:12, dayLength:60, cash:1200, rent:90, rep:50 },
    extraText: function (g) { return '¥'+g.cash; },
    update: function (g, dt) {
      g.props.forEach(function(o){ if(o.cool>0) o.cool-=dt; });
    },
    onInteract: function (g, o) {
      var cash=0,pt=0,msg='';
      if(false){}
      else if(o.name==='售票'){cash=45;pt=8;msg='售出一张门票';}
      else if(o.name==='检票入园'){cash=30;pt=6;msg='检票放行';}
      else if(o.name==='启动摩天轮'){if(o.cool>0){g.showMsg('启动摩天轮冷却中 '+Math.ceil(o.cool)+'s');return;}cash=85;pt=14;o.cool=7;msg='摩天轮转了一圈';}
      else if(o.name==='开放滑梯'){if(o.cool>0){g.showMsg('开放滑梯冷却中 '+Math.ceil(o.cool)+'s');return;}cash=70;pt=12;o.cool=6;msg='滑梯开放一轮';}
      else if(o.name==='小吃补货'){if(o.cool>0){g.showMsg('小吃补货冷却中 '+Math.ceil(o.cool)+'s');return;}cash=55;pt=10;o.cool=5;msg='小吃摊补货完成';}
      else if(o.name==='设备检修'){if(o.cool>0){g.showMsg('设备检修冷却中 '+Math.ceil(o.cool)+'s');return;}cash=40;pt=11;o.cool=8;msg='设备检修完毕';}
      g.cash+=cash; g.addScore(pt); g.rep=Math.min(100,g.rep+1);
      g.showMsg(msg+'  +¥'+cash+'  +'+pt+'分');
      if(window.YG)YG.good();
    },
    onHit: function (g) { g.showMsg('游客经过，注意安全'); },
    onDayEnd: function (g) {
      var bonus=Math.round(g.cash*.03+g.rep*.6);
      g.addScore(bonus); g.showMsg('今日结算 +'+bonus+'分');
    },
    onNewDay: function (g) {
      g.props.forEach(function(o){ o.cool=0; });
      var a=Math.random()*Math.PI*2;
      g.enemy('character',Math.cos(a)*7,Math.sin(a)*6,{color:'#a3e635',speed:1.1,r:.6,kind:'patrol',bx:Math.cos(a+1.2)*8,bz:Math.sin(a+1.2)*7});
    },

  };
  new M3D.Runner(C);
})();
