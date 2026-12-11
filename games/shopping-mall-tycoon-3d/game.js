(function () {
  'use strict';
  var ID = 'shopping-mall-tycoon-3d';
  var C = {

    id: ID, mode: 'third', ground: '#6a7a8a', playerColor: '#a3e635', playerModel: 'character',
    size: 22, start: [0, 14], speed: 5, jump: true, camDist: 6.4,
    fogStart: 30, fogEnd: 90,
    sim: { days: 12, dayLength: 55, cash: 2000, rent: 180, rep: 50 },
    build: function (g) {
      var seed = 2021; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 14;
      { var o=g.prop('counter',-8,-6,{interact:true,radius:2.9,s:1.15,name:'招商入驻',color:'#2f6a4a'}); o.cool=0; }
      { var o=g.prop('shelf',-4,-9,{interact:true,radius:2.9,s:1.15,name:'店铺装修',color:'#8a5a3c'}); o.cool=0; }
      { var o=g.prop('oven',0,-10,{interact:true,radius:2.9,s:1.15,name:'美食广场',color:'#5b6f64'}); o.cool=0; }
      { var o=g.prop('machine',4,-9,{interact:true,radius:2.9,s:1.15,name:'影院放映',color:'#427a5c'}); o.cool=0; }
      { var o=g.prop('sign',8,-6,{interact:true,radius:2.9,s:1.15,name:'活动促销',color:'#1f6b45'}); o.cool=0; }
      { var o=g.prop('cashier',0,-2,{interact:true,radius:2.9,s:1.15,name:'客服中心',color:'#2f6a4a'}); o.cool=0; }
      for(i=0;i<12;i++){ x=(rnd()*2-1)*19; z=(rnd()*2-1)*19; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('crate',x,z,{s:0.9+rnd()*(1.2-0.9),color:['#4a6b8a', '#3a5a78']}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*19; z=(rnd()*2-1)*19; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('barrel',x,z,{s:1,color:['#3f7f5f']}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*19; z=(rnd()*2-1)*19; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy('robot',x,z,{color:['#b8c8cc', '#9fb0b6'],speed:1.3,r:0.7,kind:'patrol',bx:Math.max(-20,Math.min(20,x+5))}); }
    },
    onInteract: function (g, o) {
      var gain = GAIN_SHOPPING_MALL_TYCOON_3D[o.name] || 8;
      g.cash += gain; g.addScore(Math.round(gain / 5)); g.showMsg(o.name + ' 完成  营收 +¥' + gain);
      if (o.name.indexOf('班') >= 0 || o.name.indexOf('签约') >= 0 || o.name.indexOf('入驻') >= 0) g.rep = Math.min(100, g.rep + 3);
    },
    onDayEnd: function (g) {
      var extra = 20 + (g.rep / 4 | 0);
      g.cash += extra; g.addScore(4);
      g.showMsg('第 ' + g.day + ' 天结算：营收 +¥' + extra);
    },
  };
  var GAIN_SHOPPING_MALL_TYCOON_3D = {'招商入驻':55, '店铺装修':48, '美食广场':52, '影院放映':70, '活动促销':60, '客服中心':45};
  new M3D.Runner(C);
})();
