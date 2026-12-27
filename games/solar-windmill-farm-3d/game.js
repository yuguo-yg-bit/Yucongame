(function () {
  'use strict';
  var ID = "solar-windmill-farm-3d";
  var M = M3D.models;
  M.g_sunflowerDisc=function(r,o){r.draw("cyl",{"pos":[0,1.05,0],"scl":[0.95,0.18,0.95],"color":"#f4c95d","rx":1.4,"emis":0.35});r.draw("sphere",{"pos":[0,1.05,-0.08],"scl":[0.42,0.42,0.16],"color":"#6b4a2a"});r.draw("torus",{"pos":[0,1.05,0],"scl":[0.98,0.12,0.98],"color":"#f59e0b","rx":1.4,"emis":0.2});r.draw("sphere",{"pos":[0,1.5,0],"scl":[0.12,0.12,0.12],"color":"#a3e635","emis":0.65});};
  M.g_scarecrowBot=function(r,o){r.draw("cyl",{"pos":[0,0.75,0],"scl":[0.12,1.5,0.12],"color":"#6b4a2a"});r.draw("box",{"pos":[0,1.25,0],"scl":[1.6,0.22,0.22],"color":"#8a6236"});r.draw("sphere",{"pos":[0,1.85,0],"scl":[0.5,0.5,0.5],"color":"#d9a441"});r.draw("sphere",{"pos":[-0.15,1.9,-0.26],"scl":[0.09,0.09,0.05],"color":"#ff5b5b","emis":0.7});r.draw("sphere",{"pos":[0.15,1.9,-0.26],"scl":[0.09,0.09,0.05],"color":"#ff5b5b","emis":0.7});r.draw("cone",{"pos":[0,2.25,0],"scl":[1.0,0.45,1.0],"color":"#8a6236"});};
  M.g_windmillBig=function(r,o){r.draw("cone",{"pos":[0,2.0,0],"scl":[1.5,3.6,1.5],"color":"#d9c39a"});r.draw("box",{"pos":[0,4.0,-0.3],"scl":[0.2,3.4,0.14],"color":"#8a6236","rz":0.65});r.draw("box",{"pos":[0,4.0,-0.3],"scl":[3.4,0.2,0.14],"color":"#8a6236","rz":0.65});r.draw("box",{"pos":[0,0.9,-0.95],"scl":[0.7,1.3,0.08],"color":"#5b3f24"});};
  M.g_solarPanel=function(r,o){r.draw("cyl",{"pos":[0,0.7,0],"scl":[0.14,1.4,0.14],"color":"#94a3b8"});r.draw("box",{"pos":[0,1.55,0],"scl":[2.4,0.1,1.4],"color":"#1e3a5f","rx":-0.45,"emis":0.2});r.draw("box",{"pos":[0,1.58,0],"scl":[2.2,0.04,1.2],"color":"#38bdf8","rx":-0.45,"emis":0.35});};
  M.g_harvestStand=function(r,o){r.draw("box",{"pos":[0,0.55,0],"scl":[2.2,1.1,1],"color":"#8a6236"});r.draw("box",{"pos":[0,1.15,0],"scl":[2.4,0.1,1.15],"color":"#e8d5b5"});r.draw("sphere",{"pos":[-0.5,1.4,0],"scl":[0.35,0.3,0.35],"color":"#f4c95d","emis":0.3});r.draw("sphere",{"pos":[0.5,1.4,0],"scl":[0.35,0.3,0.35],"color":"#f59e0b","emis":0.3});};
  var C = {
    id: ID,
    mode: "third",
    ground: "#3a4a26",
    playerColor: "#a3e635",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 18,
    timeLimit: 138,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 61013;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["g_windmillBig", "g_solarPanel", "fence", "tree"];
      var DECOC = ["#8a6236", "#427a5c", "#8a6236", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('g_windmillBig', -13, -10, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('g_solarPanel', 13, -9, {s:1.2, color:'#427a5c', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', -12, 6, {s:1.3, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', 12, 6, {s:1.3, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      var solids = [];
      for (i = 0; i < g.walls.length; i++) solids.push(g.walls[i]);
      var cnt = 0, guard = 0;
      while (cnt < 18 && guard++ < 900) {
        x = (rnd()*2-1)*17.2; z = (rnd()*2-1)*17.2;
        if (Math.hypot(x, z-13) < 2.8) continue;
        var ok = true;
        for (i = 0; i < solids.length; i++) {
          var w = solids[i];
          if (Math.abs(x-w.x) < w.w/2 + 0.9 && Math.abs(z-w.z) < w.d/2 + 0.9) { ok = false; break; }
        }
        if (!ok) continue;
        g.item('g_sunflowerDisc', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 18 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('g_sunflowerDisc', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('g_scarecrowBot', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#427a5c' });
      }
      g.prop('g_harvestStand', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:"丰收展台"});
      g.prop('g_irrigationPump', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#427a5c', name:"滴灌泵站"});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集日光花盘  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) { g._double = now + 7000; g.showMsg('✨ 双倍得分 7 秒！'); } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被稻草机偶撞到  −6'); },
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
