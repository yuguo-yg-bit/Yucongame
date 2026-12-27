(function () {
  'use strict';
  var ID = "celestial-garden-3d";
  var M = M3D.models;
  M.g_starBloom=function(r,o){r.draw("cyl",{"pos":[0,0.55,0],"scl":[0.08,1.1,0.08],"color":"#2f8f5b"});r.draw("sphere",{"pos":[0,1.2,0],"scl":[0.52,0.3,0.52],"color":"#c084fc","emis":0.4});r.draw("octa",{"pos":[0,1.3,0],"scl":[0.38,0.45,0.38],"color":"#fde68a","emis":0.65});r.draw("sphere",{"pos":[0,1.65,0],"scl":[0.12,0.12,0.12],"color":"#a3e635","emis":0.7});};
  M.g_nebulaWisp=function(r,o){r.draw("sphere",{"pos":[0,1.15,0],"scl":[0.85,0.95,0.85],"color":"#8b5cf6","alpha":0.72,"emis":0.4});r.draw("torus",{"pos":[0,1.15,0],"scl":[1.25,0.18,1.25],"color":"#c084fc","ry":1.2,"emis":0.4});r.draw("sphere",{"pos":[-0.18,1.2,-0.42],"scl":[0.09,0.09,0.06],"color":"#ff5b5b","emis":0.7});r.draw("sphere",{"pos":[0.18,1.2,-0.42],"scl":[0.09,0.09,0.06],"color":"#ff5b5b","emis":0.7});};
  M.g_starArch=function(r,o){r.draw("cyl",{"pos":[-1.5,1.6,0],"scl":[0.16,3.2,0.16],"color":"#c8d8cc"});r.draw("cyl",{"pos":[1.5,1.6,0],"scl":[0.16,3.2,0.16],"color":"#c8d8cc"});r.draw("torus",{"pos":[0,3.0,0],"scl":[1.55,0.55,0.3],"color":"#a78bfa","emis":0.4});r.draw("octa",{"pos":[0,3.3,0],"scl":[0.3,0.45,0.3],"color":"#fde68a","emis":0.7});};
  M.g_moonFountain=function(r,o){r.draw("cyl",{"pos":[0,0.35,0],"scl":[1.8,0.7,1.8],"color":"#94a3b8"});r.draw("cyl",{"pos":[0,0.75,0],"scl":[1.5,0.12,1.5],"color":"#38bdf8","emis":0.35});r.draw("cyl",{"pos":[0,1.2,0],"scl":[0.22,1.0,0.22],"color":"#c8d8cc"});r.draw("sphere",{"pos":[0,2.0,0],"scl":[0.62,0.62,0.62],"color":"#fef08a","emis":0.55});};
  M.g_astralAltar=function(r,o){r.draw("cyl",{"pos":[0,0.4,0],"scl":[1.6,0.8,1.6],"color":"#475569"});r.draw("cyl",{"pos":[0,0.86,0],"scl":[1.2,0.12,1.2],"color":"#8b5cf6","emis":0.4});r.draw("octa",{"pos":[0,1.5,0],"scl":[0.45,0.8,0.45],"color":"#fde68a","emis":0.7});};
  var C = {
    id: ID,
    mode: "first",
    ground: "#212a44",
    playerColor: "#a3e635",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 17,
    timeLimit: 140,
    camDist: 0,
    camHeight: 0,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 61018;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["g_starArch", "g_moonFountain", "lamp", "rock"];
      var DECOC = ["#8a6236", "#427a5c", "#8a6236", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('g_starArch', -13, -10, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('g_moonFountain', 13, -9, {s:1.2, color:'#427a5c', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', -12, 6, {s:1.3, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', 12, 6, {s:1.3, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      var solids = [];
      for (i = 0; i < g.walls.length; i++) solids.push(g.walls[i]);
      var cnt = 0, guard = 0;
      while (cnt < 17 && guard++ < 900) {
        x = (rnd()*2-1)*17.2; z = (rnd()*2-1)*17.2;
        if (Math.hypot(x, z-13) < 2.8) continue;
        var ok = true;
        for (i = 0; i < solids.length; i++) {
          var w = solids[i];
          if (Math.abs(x-w.x) < w.w/2 + 0.9 && Math.abs(z-w.z) < w.d/2 + 0.9) { ok = false; break; }
        }
        if (!ok) continue;
        g.item('g_starBloom', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 17 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('g_starBloom', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('g_nebulaWisp', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#427a5c' });
      }
      g.prop('g_astralAltar', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:"观星祭台"});
      g.prop('g_starBench', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#427a5c', name:"星辉长椅"});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      g.addScore(pts);
      var msg = '收集星辰花  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (g._combo > 0 && g._combo % 5 === 4) { g.enemies.forEach(function(e){e.frozen=true;}); setTimeout(function(){g.enemies.forEach(function(e){e.frozen=false;});}, 5200); g.showMsg('❄ 定住敌人 5.2 秒！'); } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被星云幽灵撞到  −6'); },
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
