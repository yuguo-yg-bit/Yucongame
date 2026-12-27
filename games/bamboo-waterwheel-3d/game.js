(function () {
  'use strict';
  var ID = "bamboo-waterwheel-3d";
  var M = M3D.models;
  M.bambooCup=function(r,o){r.draw('cyl',{pos:[0,0.8,0],scl:[0.55,1.0,0.55],color:'#84cc16'});r.draw('cyl',{pos:[0,0.32,0],scl:[0.6,0.1,0.6],color:'#4d7c0f'});r.draw('cyl',{pos:[0,1.28,0],scl:[0.6,0.1,0.6],color:'#65a30d'});r.draw('cyl',{pos:[0,1.05,0],scl:[0.45,0.12,0.45],color:'#38bdf8',emis:0.35,alpha:0.85});r.draw('sphere',{pos:[0,1.45,0],scl:[0.16,0.16,0.16],color:'#a8e0f0',emis:0.5});};
  M.wheelFrog=function(r,o){r.draw('sphere',{pos:[0,0.55,0],scl:[0.95,0.6,0.8],color:'#16a34a'});r.draw('sphere',{pos:[0,0.95,-0.4],scl:[0.55,0.45,0.45],color:'#22c55e'});r.draw('sphere',{pos:[-0.22,1.08,-0.72],scl:[0.14,0.14,0.1],color:'#fef08a',emis:0.55});r.draw('sphere',{pos:[0.22,1.08,-0.72],scl:[0.14,0.14,0.1],color:'#fef08a',emis:0.55});r.draw('cyl',{pos:[-0.5,0.25,0.35],scl:[0.2,0.5,0.2],color:'#15803d',rz:0.4});r.draw('cyl',{pos:[0.5,0.25,0.35],scl:[0.2,0.5,0.2],color:'#15803d',rz:-0.4});};
  M.waterwheel=function(r,o){r.draw('torus',{pos:[0,1.8,0],scl:[1.8,1.8,1.8],color:'#a3e635'});r.draw('cyl',{pos:[0,1.8,0],scl:[0.24,0.6,0.24],color:'#6b4a2a',rx:1.57});r.draw('box',{pos:[0,1.8,0],scl:[3.5,0.14,0.14],color:'#65a30d'});r.draw('box',{pos:[0,1.8,0],scl:[0.14,0.14,3.5],color:'#65a30d'});r.draw('box',{pos:[0,0.15,0],scl:[1.8,0.3,2.4],color:'#2b8fb3',alpha:0.72});};
  M.bambooPump=function(r,o){r.draw('cyl',{pos:[-0.7,1.0,0],scl:[0.24,2.0,0.24],color:'#84cc16'});r.draw('cyl',{pos:[0.7,1.0,0],scl:[0.24,2.0,0.24],color:'#65a30d'});r.draw('cyl',{pos:[0,1.9,0],scl:[0.3,1.8,0.3],color:'#a3e635',rz:1.4});r.draw('box',{pos:[0,0.4,0],scl:[1.6,0.8,1.0],color:'#6b4a2a'});r.draw('sphere',{pos:[0,1.0,0.35],scl:[0.3,0.3,0.3],color:'#38bdf8',emis:0.35});};
  var C = {
    id: ID,
    mode: "first",
    ground: "#1d4a35",
    playerColor: "#86efac",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 17,
    timeLimit: 136,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 41017;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["waterwheel", "tree", "water", "rock"];
      var DECOC = ["#a3e635", "#1f7a43", "#2b8fb3", "#6b7f70"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('waterwheel', -13, -10, {s:1.2, color:'#a3e635', solid:true, sw:1.2, sd:1.2});
      g.prop('waterwheel', 13, -9, {s:1.2, color:'#1f7a43', solid:true, sw:1.2, sd:1.2});
      g.prop('water', -9, 4, {s:2.0, color:'#2b8fb3', solid:true, sw:1.2, sd:1.2});
      g.prop('water', 9, 5, {s:2.0, color:'#6b7f70', solid:true, sw:1.2, sd:1.2});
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
        g.item('bambooCup', x, z, { value: 10, color: '#a3e635' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 17 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('bambooCup', x, z, { value: 10, color: '#a3e635' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('wheelFrog', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#1f7a43' });
      }
      g.prop('bambooPump', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#a3e635', name:'引水竹槽'});
      g.prop('bambooPump', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#1f7a43', name:'竹筒工棚'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集竹筒水匣  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g.enemies.forEach(function(e){e.frozen=true;}); setTimeout(function(){g.enemies.forEach(function(e){e.frozen=false;});}, 5800); g.showMsg('✨ 定身全场 5.8 秒！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被水车蛙影撞到  −6'); },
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
