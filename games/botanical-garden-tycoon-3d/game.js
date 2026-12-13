(function () {
  'use strict';
  var ID = "botanical-garden-tycoon-3d";
  var C = {
    id: ID, mode: 'third', ground: "#1f4a2a", playerColor: "#a3e635", playerModel: 'character',
    size: 20, start: [0, 15], speed: 5.0, jump: true, camDist: 6.4,
    fogStart: 30, fogEnd: 92,
    sim: { days: 12, dayLength: 55, cash: 2400, rent: 220, rep: 50 },
    build: function (g) {
  var seed=7202; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
      g.prop("sign",-8,-6,{"interact": true, "radius": 3.0, "s": 1.15, "name": "票务销售", "color": "#2f6a4a"});
      g.prop("building",-4,-9,{"interact": true, "radius": 3.0, "s": 1.15, "name": "温室培育", "color": "#2b6b4a"});
      g.prop("mushroom",0,-10,{"interact": true, "radius": 3.0, "s": 1.15, "name": "珍稀植物", "color": "#c084fc"});
      g.prop("lamp",4,-9,{"interact": true, "radius": 3.0, "s": 1.15, "name": "科普讲解", "color": "#f4c95d"});
      g.prop("cashier",8,-6,{"interact": true, "radius": 3.0, "s": 1.15, "name": "纪念品店", "color": "#2f6a4a"});
      g.prop("bin",0,-3,{"interact": true, "radius": 3.0, "s": 1.15, "name": "园区维护", "color": "#2c6e4f"});
      g.prop("tree",-10,6,{});
      g.prop("tree",10,7,{});
      g.prop("tree",-8,9,{"color":"#259254"});
      g.prop("pine",9,8,{"s":1.2});
      g.prop("rock",-10,-2,{"s":1.2});
      g.prop("fence",8,-9,{});
  for(i=0;i<10;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("star",x,z,{s:(0.9+rnd()*0.6),color:"#f4c95d",ry:rnd()*6.28}); }
  for(i=0;i<3;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("jelly",x,z,{color:"#a855f7",speed:1.3,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onInteract: function (g, o) {
      var gain = GAINS[o.name] || 8;
      g.cash += gain; g.addScore(Math.round(gain / 5));
      g.showMsg(o.name + ' 完成  营收 +¥' + gain);
      if (o.name.indexOf('温室培育') >= 0 || o.name.indexOf('珍稀植物') >= 0 || o.name.indexOf('园区维护') >= 0 || o.name.indexOf('科普讲解') >= 0) g.rep = Math.min(100, g.rep + 3);
    },
    onDayEnd: function (g) {
      var extra = 20 + (g.rep / 4 | 0);
      g.cash += extra; g.addScore(4);
      g.showMsg('第 ' + g.day + ' 天结算：营收 +¥' + extra);
    },
  };
  var GAINS = {"票务销售": 75,"温室培育": 85,"珍稀植物": 95,"科普讲解": 55,"纪念品店": 60,"园区维护": 50};
  new M3D.Runner(C);
})();
