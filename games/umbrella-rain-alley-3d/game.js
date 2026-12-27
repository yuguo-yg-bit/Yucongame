(function () {
  'use strict';
  var ID = "umbrella-rain-alley-3d";
  var M = M3D.models;
  M.g_oilUmbrella=function(r,o){r.draw("cone",{"pos":[0,1.35,0],"scl":[1.3,0.62,1.3],"color":"#e07a5f","emis":0.15});r.draw("cyl",{"pos":[0,0.75,0],"scl":[0.06,1.2,0.06],"color":"#7a3f2a"});r.draw("sphere",{"pos":[0,1.7,0],"scl":[0.1,0.1,0.1],"color":"#f4c95d","emis":0.6});};
  M.g_rainWisp=function(r,o){r.draw("sphere",{"pos":[0,1.1,0],"scl":[0.75,1.1,0.75],"color":"#7dd3fc","alpha":0.68,"emis":0.3});r.draw("cone",{"pos":[0,0.4,0],"scl":[0.7,0.85,0.7],"color":"#38bdf8","alpha":0.6,"rx":3.14});r.draw("sphere",{"pos":[-0.18,1.15,-0.38],"scl":[0.09,0.09,0.06],"color":"#ff5b5b","emis":0.7});r.draw("sphere",{"pos":[0.18,1.15,-0.38],"scl":[0.09,0.09,0.06],"color":"#ff5b5b","emis":0.7});};
  M.g_stoneArch=function(r,o){r.draw("box",{"pos":[-1.5,1.6,0],"scl":[0.5,3.2,0.5],"color":"#9aab9e"});r.draw("box",{"pos":[1.5,1.6,0],"scl":[0.5,3.2,0.5],"color":"#9aab9e"});r.draw("box",{"pos":[0,3.3,0],"scl":[3.8,0.35,0.6],"color":"#b8c9bd"});r.draw("box",{"pos":[0,3.05,0],"scl":[2.8,0.12,0.7],"color":"#2f6a4a"});};
  M.g_rainBarrel=function(r,o){r.draw("cyl",{"pos":[0,0.65,0],"scl":[1.0,1.3,1.0],"color":"#6b4a2a"});r.draw("cyl",{"pos":[0,1.32,0],"scl":[1.06,0.1,1.06],"color":"#38bdf8","emis":0.35});r.draw("torus",{"pos":[0,0.65,0],"scl":[0.98,0.08,0.98],"color":"#94a3b8"});};
  M.g_umbrellaRack=function(r,o){r.draw("box",{"pos":[0,0.55,0],"scl":[2.1,1.1,0.55],"color":"#7a5a3c"});r.draw("cone",{"pos":[-0.65,1.55,0],"scl":[0.85,0.5,0.85],"color":"#e07a5f"});r.draw("cone",{"pos":[0.05,1.55,0],"scl":[0.85,0.5,0.85],"color":"#f4c95d"});r.draw("cone",{"pos":[0.75,1.55,0],"scl":[0.85,0.5,0.85],"color":"#38bdf8"});};
  var C = {
    id: ID,
    mode: "first",
    ground: "#24363a",
    playerColor: "#a3e635",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 136,
    camDist: 0,
    camHeight: 0,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 61016;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["g_stoneArch", "g_rainBarrel", "fence", "lamp"];
      var DECOC = ["#8a6236", "#427a5c", "#8a6236", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('g_stoneArch', -13, -10, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('g_rainBarrel', 13, -9, {s:1.2, color:'#427a5c', solid:true, sw:1.2, sd:1.2});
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
        g.item('g_oilUmbrella', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('g_oilUmbrella', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('g_rainWisp', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#427a5c' });
      }
      g.prop('g_umbrellaRack', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:"纸伞架"});
      g.prop('g_alleyBench', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#427a5c', name:"雨巷长凳"});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集桐油纸伞  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) { g._double = now + 7000; g.showMsg('✨ 双倍得分 7 秒！'); } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被雨巷幽影撞到  −6'); },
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
