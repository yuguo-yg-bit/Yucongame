(function () {
  'use strict';
  var ID = "clocktower-gear-loft-3d";
  var M = M3D.models;
  M.brassGear=function(r,o){r.draw('torus',{pos:[0,0.85,0],scl:[1.0,1.0,1.0],color:'#d99a4e',emis:0.2});r.draw('cyl',{pos:[0,0.85,0],scl:[0.4,0.18,0.4],color:'#fde68a',rx:1.57});r.draw('box',{pos:[0,0.85,0.6],scl:[0.18,0.22,0.3],color:'#b45309'});r.draw('box',{pos:[0,0.85,-0.6],scl:[0.18,0.22,0.3],color:'#b45309'});r.draw('box',{pos:[0.6,0.85,0],scl:[0.3,0.22,0.18],color:'#b45309'});r.draw('box',{pos:[-0.6,0.85,0],scl:[0.3,0.22,0.18],color:'#b45309'});r.draw('sphere',{pos:[0,0.85,0],scl:[0.16,0.16,0.16],color:'#fef08a',emis:0.6});};
  M.gearAutomaton=function(r,o){r.draw('sphere',{pos:[0,0.85,0],scl:[0.8,0.75,0.7],color:'#7d8f95'});r.draw('torus',{pos:[0,0.85,0],scl:[1.1,1.1,1.1],color:'#f4c95d',ry:1.57});r.draw('box',{pos:[0,1.5,0],scl:[0.45,0.3,0.45],color:'#475569'});r.draw('sphere',{pos:[0,1.75,0],scl:[0.2,0.2,0.2],color:'#ff5b5b',emis:0.6});r.draw('cyl',{pos:[-0.45,0.25,0],scl:[0.2,0.5,0.2],color:'#334155'});r.draw('cyl',{pos:[0.45,0.25,0],scl:[0.2,0.5,0.2],color:'#334155'});};
  M.clockFace=function(r,o){r.draw('box',{pos:[0,1.6,0],scl:[0.5,3.2,2.4],color:'#5b3f24'});r.draw('cyl',{pos:[0,2.2,-0.3],scl:[1.9,0.2,1.9],color:'#fef3c7',rx:1.57});r.draw('cyl',{pos:[0,2.2,-0.42],scl:[1.65,0.06,1.65],color:'#fde68a',rx:1.57,emis:0.25});r.draw('box',{pos:[0,2.55,-0.48],scl:[0.1,0.6,0.06],color:'#1f2937'});r.draw('box',{pos:[0.25,2.2,-0.48],scl:[0.55,0.1,0.06],color:'#1f2937'});};
  M.clockBench=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.8,1.1,1.0],color:'#5b3f24'});r.draw('box',{pos:[0,1.14,0],scl:[2.0,0.12,1.15],color:'#d99a4e'});r.draw('torus',{pos:[-0.4,1.5,0],scl:[0.5,0.5,0.5],color:'#f4c95d',rx:1.57,emis:0.3});r.draw('torus',{pos:[0.35,1.5,0],scl:[0.35,0.35,0.35],color:'#fbbf24',rx:1.57,emis:0.3});r.draw('cyl',{pos:[0.75,1.4,0],scl:[0.12,0.5,0.12],color:'#94a3b8'});};
  var C = {
    id: ID,
    mode: "third",
    ground: "#2b2b34",
    playerColor: "#f4c95d",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 15,
    timeLimit: 130,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 41008;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["clockFace", "crate", "lamp", "machine"];
      var DECOC = ["#fde68a", "#8a6236", "#f4c95d", "#427a5c"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('clockFace', -13, -11, {s:1.2, color:'#fde68a', solid:true, sw:1.2, sd:1.2});
      g.prop('clockFace', 13, -10, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', -12, 6, {s:1.3, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      g.prop('machine', 12, 6, {s:1.3, color:'#427a5c', solid:true, sw:1.2, sd:1.2});
      var solids = [];
      for (i = 0; i < g.walls.length; i++) solids.push(g.walls[i]);
      var cnt = 0, guard = 0;
      while (cnt < 15 && guard++ < 900) {
        x = (rnd()*2-1)*17.2; z = (rnd()*2-1)*17.2;
        if (Math.hypot(x, z-13) < 2.8) continue;
        var ok = true;
        for (i = 0; i < solids.length; i++) {
          var w = solids[i];
          if (Math.abs(x-w.x) < w.w/2 + 0.9 && Math.abs(z-w.z) < w.d/2 + 0.9) { ok = false; break; }
        }
        if (!ok) continue;
        g.item('brassGear', x, z, { value: 10, color: '#fde68a' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 15 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('brassGear', x, z, { value: 10, color: '#fde68a' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('gearAutomaton', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#8a6236' });
      }
      g.prop('clockBench', -8, 9, {s:1.2, interact:true, radius:2.9, color:'#fde68a', name:'擒纵调校台'});
      g.prop('clockBench', 8, 8, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:'齿轮铸造台'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集黄铜齿轮  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g.invuln = 2.6; var p=g.player; g.enemies.forEach(function(e){var dx=e.x-p.x,dz=e.z-p.z,d=Math.hypot(dx,dz)||1; e.x+=dx/d*3.6; e.z+=dz/d*3.6;}); g.showMsg('✨ 震退周围敌人！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被齿轮机偶撞到  −6'); },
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
