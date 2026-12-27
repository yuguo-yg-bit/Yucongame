(function () {
  'use strict';
  var ID = "cinnamon-bakery-lane-3d";
  var M = M3D.models;
  M.g_cinnamonRoll=function(r,o){r.draw("torus",{"pos":[0,0.85,0],"scl":[0.52,0.26,0.52],"color":"#e0a35e"});r.draw("torus",{"pos":[0,0.85,0],"scl":[0.28,0.16,0.28],"color":"#b45309"});r.draw("sphere",{"pos":[0,1.05,0],"scl":[0.14,0.1,0.14],"color":"#fef3c7","emis":0.4});r.draw("sphere",{"pos":[0.3,1.0,-0.2],"scl":[0.1,0.1,0.1],"color":"#a3e635","emis":0.6});};
  M.g_flourGolem=function(r,o){r.draw("sphere",{"pos":[0,0.9,0],"scl":[1.05,1.25,0.9],"color":"#f0ece1"});r.draw("sphere",{"pos":[0,1.9,0],"scl":[0.65,0.6,0.6],"color":"#e0d8c8"});r.draw("sphere",{"pos":[-0.16,1.95,-0.32],"scl":[0.1,0.1,0.06],"color":"#ff5b5b","emis":0.7});r.draw("sphere",{"pos":[0.16,1.95,-0.32],"scl":[0.1,0.1,0.06],"color":"#ff5b5b","emis":0.7});r.draw("box",{"pos":[-0.7,0.85,0],"scl":[0.25,0.9,0.3],"color":"#d8cec0"});};
  M.g_ovenArch=function(r,o){r.draw("box",{"pos":[0,1.2,0],"scl":[2.8,2.4,1.0],"color":"#8a5a34"});r.draw("box",{"pos":[0,0.85,-0.52],"scl":[1.9,1.2,0.06],"color":"#0c2418","emis":0.35});r.draw("box",{"pos":[0,1.7,-0.54],"scl":[1.6,0.14,0.05],"color":"#f4c95d","emis":0.5});r.draw("cone",{"pos":[0,2.8,0],"scl":[3.2,0.8,1.3],"color":"#5b3f24"});};
  M.g_pastryRack=function(r,o){r.draw("box",{"pos":[0,1.0,0],"scl":[2.0,2.0,0.55],"color":"#7a5a3c"});r.draw("box",{"pos":[0,0.65,-0.32],"scl":[1.8,0.08,0.05],"color":"#d8b98a"});r.draw("box",{"pos":[0,1.3,-0.32],"scl":[1.8,0.08,0.05],"color":"#d8b98a"});r.draw("sphere",{"pos":[-0.4,0.85,-0.35],"scl":[0.3,0.22,0.22],"color":"#e0a35e"});r.draw("sphere",{"pos":[0.4,1.5,-0.35],"scl":[0.3,0.22,0.22],"color":"#e0a35e"});};
  M.g_bakeCounter=function(r,o){r.draw("box",{"pos":[0,0.55,0],"scl":[2.2,1.1,1],"color":"#8a5a34"});r.draw("box",{"pos":[0,1.15,0],"scl":[2.35,0.1,1.15],"color":"#e8d5b5"});r.draw("sphere",{"pos":[-0.5,1.38,0],"scl":[0.32,0.22,0.32],"color":"#e0a35e"});r.draw("sphere",{"pos":[0.45,1.38,0],"scl":[0.32,0.22,0.32],"color":"#e0a35e"});r.draw("sphere",{"pos":[0,1.8,0],"scl":[0.16,0.16,0.16],"color":"#a3e635","emis":0.6});};
  var C = {
    id: ID,
    mode: "first",
    ground: "#3d2f23",
    playerColor: "#a3e635",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 132,
    camDist: 0,
    camHeight: 0,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 61010;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["g_ovenArch", "g_pastryRack", "crate", "lamp"];
      var DECOC = ["#8a6236", "#427a5c", "#8a6236", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('g_ovenArch', -13, -10, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('g_pastryRack', 13, -9, {s:1.2, color:'#427a5c', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', -12, 6, {s:1.3, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', 12, 6, {s:1.3, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      var solids = [];
      for (i = 0; i < g.walls.length; i++) solids.push(g.walls[i]);
      var cnt = 0, guard = 0;
      while (cnt < 16 && guard++ < 900) {
        x = (rnd()*2-1)*17.2; z = (rnd()*2-1)*17.2;
        if (Math.hypot(x, z-13) < 2.8) continue;
        var ok = true;
        for (i = 0; i < solids.length; i++) {
          var w = solids[i];
          if (Math.abs(x-w.x) < w.w/2 + 0.9 && Math.abs(z-w.z) < w.d/2 + 0.9) { ok = false; break; }
        }
        if (!ok) continue;
        g.item('g_cinnamonRoll', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('g_cinnamonRoll', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('g_flourGolem', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#427a5c' });
      }
      g.prop('g_bakeCounter', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:"出炉柜台"});
      g.prop('g_spiceShelf', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#427a5c', name:"香料架"});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      g.addScore(pts);
      var msg = '收集肉桂卷  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (g._combo > 0 && g._combo % 5 === 4) { g.C.speed=8.4; setTimeout(function(){g.C.speed=5.4;}, 6500); g.showMsg('⚡ 疾行加速 6.5 秒！'); } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被面粉傀儡撞到  −6'); },
    onInteract: function (g, n) { g.addScore(10); g.showMsg(n.name + ' 完成  +10'); }
  };
  var game = new M3D.Runner(C);
  function holdKey(id, k) {
    var el = document.getElementById(id); if (!el) return;
    el.addEventListener('pointerdown', function (e) { game.keys[k] = true; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      el.addEventListener(ev, function () { game.keys[k] = false; });
    });
  }
  window.__YG_GAME = game;
  holdKey('mTurnL', 'q'); holdKey('mTurnR', 'r');
})();
