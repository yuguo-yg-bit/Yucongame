(function () {
  'use strict';
  var ID = "jade-dew-tea-terrace-3d";
  var M = M3D.models;
  M.teaBud=function(r,o){r.draw('cyl',{pos:[0,0.35,0],scl:[0.08,0.7,0.08],color:'#4d8b3a'});r.draw('cone',{pos:[-0.16,0.75,0],scl:[0.36,0.55,0.22],color:'#86efac',ry:0.4});r.draw('cone',{pos:[0.16,0.75,0],scl:[0.36,0.55,0.22],color:'#a3e635',ry:-0.4});r.draw('sphere',{pos:[0,1.05,0],scl:[0.22,0.26,0.22],color:'#d9f99d',emis:0.35});r.draw('cyl',{pos:[0,0.08,0],scl:[0.42,0.12,0.42],color:'#5b3f24'});};
  M.scarecrow=function(r,o){r.draw('cyl',{pos:[0,0.8,0],scl:[0.12,1.6,0.12],color:'#6b4a2a'});r.draw('box',{pos:[0,1.15,0],scl:[0.95,0.75,0.28],color:'#b07d42'});r.draw('box',{pos:[0,1.2,0],scl:[1.6,0.14,0.16],color:'#8a6236'});r.draw('sphere',{pos:[0,1.78,0],scl:[0.48,0.5,0.48],color:'#e7c98a'});r.draw('cone',{pos:[0,2.1,0],scl:[0.75,0.42,0.75],color:'#8a6236'});r.draw('sphere',{pos:[-0.12,1.78,-0.22],scl:[0.07,0.07,0.05],color:'#ff5b5b',emis:0.6});r.draw('sphere',{pos:[0.12,1.78,-0.22],scl:[0.07,0.07,0.05],color:'#ff5b5b',emis:0.6});};
  M.teaBush=function(r,o){r.draw('cyl',{pos:[0,0.3,0],scl:[0.35,0.6,0.35],color:'#6b4a2a'});r.draw('sphere',{pos:[0,0.85,0],scl:[1.3,0.85,1.3],color:'#1f7a43'});r.draw('sphere',{pos:[-0.45,1.02,0.25],scl:[0.7,0.5,0.7],color:'#2f9e5b'});r.draw('sphere',{pos:[0.45,1.0,-0.2],scl:[0.7,0.5,0.7],color:'#38b870'});r.draw('sphere',{pos:[0,1.3,0],scl:[0.4,0.25,0.4],color:'#86efac'});};
  M.teaKiosk=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.6,1.1,1.2],color:'#7a5a3c'});r.draw('box',{pos:[0,1.2,0],scl:[2.1,0.16,1.6],color:'#a3e635'});r.draw('cyl',{pos:[-0.8,1.8,0],scl:[0.1,1.2,0.1],color:'#6b4a2a'});r.draw('cyl',{pos:[0.8,1.8,0],scl:[0.1,1.2,0.1],color:'#6b4a2a'});r.draw('box',{pos:[0,2.45,0],scl:[2.3,0.18,1.8],color:'#2a6b45'});r.draw('sphere',{pos:[0,1.45,0],scl:[0.4,0.35,0.4],color:'#fde68a',emis:0.5});};
  var C = {
    id: ID,
    mode: "first",
    ground: "#163b28",
    playerColor: "#a3e635",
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
      var seed = 41001;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["teaBush", "tree", "lamp", "rock"];
      var DECOC = ["#2f9e5b", "#1f7a43", "#f4c95d", "#6b7f70"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('teaBush', -12, -10, {s:1.3, color:'#2f9e5b', solid:true, sw:1.2, sd:1.2});
      g.prop('teaBush', 12, -9, {s:1.3, color:'#1f7a43', solid:true, sw:1.2, sd:1.2});
      g.prop('rock', -13, 6, {s:1.4, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      g.prop('rock', 11, 5, {s:1.4, color:'#6b7f70', solid:true, sw:1.2, sd:1.2});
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
        g.item('teaBud', x, z, { value: 10, color: '#2f9e5b' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 15 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('teaBud', x, z, { value: 10, color: '#2f9e5b' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('scarecrow', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#1f7a43' });
      }
      g.prop('teaKiosk', -8, 8, {s:1.2, interact:true, radius:2.9, color:'#2f9e5b', name:'茶室品茗'});
      g.prop('teaKiosk', 8, 9, {s:1.2, interact:true, radius:2.9, color:'#1f7a43', name:'炒茶工坊'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集玉露茶芽  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g._double = now + 7500; g.showMsg('✨ 双倍得分 7.5 秒！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被茶园稻草人撞到  −6'); },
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
