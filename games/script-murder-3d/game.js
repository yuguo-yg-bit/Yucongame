(function () {
  'use strict';
  var ID = 'script-murder-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2a1830',
    playerColor: '#f472b6',
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 190,
    camDist: 5.6,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 4212;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = [["building","#4a2a4a"],["table","#5a3a4a"],["chair","#7a3a5c"],["lamp","#f472b6"]];
      var half = 18.5;
      var sz = 13;
      for (i=0;i<26;i++) { x=(rnd()*2-1)*half; z=(rnd()*2-1)*half; if (Math.hypot(x,z-sz)<3.4) continue; var d=DECO[i%DECO.length]; g.prop(d[0], x, z, {s:0.8+rnd()*0.6, color:d[1]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*(half-0.8); z=(rnd()*2-1)*(half-0.8); if (Math.hypot(x,z-sz)<2.8) { i--; continue; } g.item('chest', x, z, {value:10, color:'#f472b6'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*(half-1.2); z=(rnd()*2-1)*(half-1.2); if (Math.hypot(x,z-sz)<4.2) { i--; continue; } g.enemy('bat', x, z, {speed:1.6, r:0.72, kind:(i%2?'chase':'patrol'), bx:x+6, bz:z+4, color:'#5b3f66'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('找到关键线索箱  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上黑影机关蝠  −6'); }
  };
  new M3D.Runner(C);
})();
