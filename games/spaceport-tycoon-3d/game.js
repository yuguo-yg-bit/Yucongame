(function () {
  'use strict';
  var ID = 'spaceport-tycoon-3d';
  var C = {

    id: ID, mode: 'third', ground: '#3a4258', playerColor: '#a3e635', playerModel: 'character',
    size: 22, start: [0, 14], speed: 5, jump: true, camDist: 6.6,
    fogStart: 30, fogEnd: 90,
    sim: { days: 12, dayLength: 55, cash: 2400, rent: 200, rep: 50 },
    build: function (g) {
      var seed = 2022; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 14;
      { var o=g.prop('rocket',-8,-6,{interact:true,radius:2.9,s:1.15,name:'火箭总装',color:'#e8efe8'}); o.cool=0; }
      { var o=g.prop('barrel',-4,-9,{interact:true,radius:2.9,s:1.15,name:'燃料加注',color:'#f4c95d'}); o.cool=0; }
      { var o=g.prop('machine',0,-10,{interact:true,radius:2.9,s:1.15,name:'发射塔调试',color:'#427a5c'}); o.cool=0; }
      { var o=g.prop('ufo',4,-9,{interact:true,radius:2.9,s:1.15,name:'载荷测试',color:'#8a9fb0'}); o.cool=0; }
      { var o=g.prop('crystal',8,-6,{interact:true,radius:2.9,s:1.15,name:'科研合作',color:'#7dd3fc'}); o.cool=0; }
      { var o=g.prop('counter',0,-2,{interact:true,radius:2.9,s:1.15,name:'发射签约',color:'#2f6a4a'}); o.cool=0; }
      for(i=0;i<12;i++){ x=(rnd()*2-1)*19; z=(rnd()*2-1)*19; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('crate',x,z,{s:0.9+rnd()*(1.2-0.9),color:['#4a5a78', '#3a4a68']}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*19; z=(rnd()*2-1)*19; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('barrel',x,z,{s:1,color:['#5f7f5f']}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*19; z=(rnd()*2-1)*19; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy('robot',x,z,{color:['#9fb0b6', '#8a9fb0'],speed:1.3,r:0.7,kind:'patrol',bx:Math.max(-20,Math.min(20,x+5))}); }
    },
    onInteract: function (g, o) {
      var gain = GAIN_SPACEPORT_TYCOON_3D[o.name] || 8;
      g.cash += gain; g.addScore(Math.round(gain / 5)); g.showMsg(o.name + ' 完成  营收 +¥' + gain);
      if (o.name.indexOf('班') >= 0 || o.name.indexOf('签约') >= 0 || o.name.indexOf('入驻') >= 0) g.rep = Math.min(100, g.rep + 3);
    },
    onDayEnd: function (g) {
      var extra = 20 + (g.rep / 4 | 0);
      g.cash += extra; g.addScore(4);
      g.showMsg('第 ' + g.day + ' 天结算：营收 +¥' + extra);
    },
  };
  var GAIN_SPACEPORT_TYCOON_3D = {'火箭总装':80, '燃料加注':55, '发射塔调试':75, '载荷测试':65, '科研合作':60, '发射签约':90};
  new M3D.Runner(C);
})();
