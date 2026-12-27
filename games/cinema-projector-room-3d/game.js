(function () {
  'use strict';
  var ID = "cinema-projector-room-3d";
  var M = M3D.models;
  M.g_filmReel=function(r,o){r.draw("torus",{"pos":[0,1.05,0],"scl":[1.0,0.22,1.0],"color":"#334155","rx":1.57});r.draw("cyl",{"pos":[0,1.05,0],"scl":[0.34,0.18,0.34],"color":"#f4c95d","rx":1.57,"emis":0.3});r.draw("box",{"pos":[0.45,1.05,0],"scl":[0.35,0.12,0.08],"color":"#d8f5df"});r.draw("sphere",{"pos":[0,1.05,-0.1],"scl":[0.12,0.12,0.12],"color":"#a3e635","emis":0.65});};
  M.g_reelBot=function(r,o){r.draw("box",{"pos":[0,0.9,0],"scl":[0.9,1.3,0.8],"color":"#475569"});r.draw("torus",{"pos":[-0.5,1.35,0],"scl":[0.7,0.18,0.7],"color":"#f4c95d","ry":1.57});r.draw("torus",{"pos":[0.5,1.35,0],"scl":[0.7,0.18,0.7],"color":"#f4c95d","ry":1.57});r.draw("box",{"pos":[0,1.65,0],"scl":[0.85,0.5,0.6],"color":"#94a3b8"});r.draw("sphere",{"pos":[0,1.65,-0.34],"scl":[0.16,0.1,0.05],"color":"#ff5b5b","emis":0.7});};
  M.g_projectorRig=function(r,o){r.draw("box",{"pos":[0,0.75,0],"scl":[1.5,1.5,1.2],"color":"#334155"});r.draw("cyl",{"pos":[-0.4,1.5,0],"scl":[0.7,0.4,0.7],"color":"#94a3b8","rz":1.57});r.draw("cyl",{"pos":[0.4,1.5,0],"scl":[0.7,0.4,0.7],"color":"#94a3b8","rz":1.57});r.draw("box",{"pos":[0,1.8,-0.7],"scl":[0.55,0.55,0.5],"color":"#f4c95d","emis":0.4});};
  M.g_screenFrame=function(r,o){r.draw("box",{"pos":[0,2.2,0],"scl":[3.8,2.6,0.2],"color":"#1e293b"});r.draw("box",{"pos":[0,2.2,-0.12],"scl":[3.4,2.2,0.05],"color":"#e2f5ec","emis":0.35});r.draw("box",{"pos":[0,3.6,0],"scl":[4.1,0.2,0.35],"color":"#334155"});};
  M.g_cuttingDesk=function(r,o){r.draw("box",{"pos":[0,0.6,0],"scl":[2.2,1.2,1.1],"color":"#6d4a2c"});r.draw("box",{"pos":[0,1.25,0],"scl":[2.35,0.1,1.2],"color":"#d8b98a"});r.draw("torus",{"pos":[-0.5,1.4,0],"scl":[0.45,0.1,0.45],"color":"#f4c95d"});r.draw("sphere",{"pos":[0.5,1.45,0],"scl":[0.22,0.22,0.22],"color":"#a3e635","emis":0.6});};
  var C = {
    id: ID,
    mode: "third",
    ground: "#232c34",
    playerColor: "#a3e635",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 17,
    timeLimit: 134,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 61007;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["g_projectorRig", "g_screenFrame", "crate", "lamp"];
      var DECOC = ["#8a6236", "#427a5c", "#8a6236", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('g_projectorRig', -13, -10, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('g_screenFrame', 13, -9, {s:1.2, color:'#427a5c', solid:true, sw:1.2, sd:1.2});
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
        g.item('g_filmReel', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 17 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('g_filmReel', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('g_reelBot', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#427a5c' });
      }
      g.prop('g_cuttingDesk', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:"胶片剪接台"});
      g.prop('g_soundBoard', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#427a5c', name:"调音控制台"});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      g.addScore(pts);
      var msg = '收集电影胶片盘  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (g._combo > 0 && g._combo % 5 === 4) { g.enemies.forEach(function(e){e.frozen=true;}); setTimeout(function(){g.enemies.forEach(function(e){e.frozen=false;});}, 5200); g.showMsg('❄ 定住敌人 5.2 秒！'); } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被放映机偶撞到  −6'); },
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
