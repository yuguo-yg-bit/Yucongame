(function () {
  'use strict';
  var ID = "cocoa-roasting-house-3d";
  var M = M3D.models;
  M.cocoaPod=function(r,o){r.draw('octa',{pos:[0,0.85,0],scl:[0.55,1.2,0.55],color:'#d97706',emis:0.15});r.draw('octa',{pos:[0,0.85,0],scl:[0.35,1.0,0.35],color:'#92400e'});r.draw('cyl',{pos:[0,1.45,0],scl:[0.08,0.2,0.08],color:'#4d7c0f'});r.draw('sphere',{pos:[-0.22,0.85,0.2],scl:[0.08,0.16,0.08],color:'#fde68a',emis:0.4});r.draw('sphere',{pos:[0.22,0.85,0.2],scl:[0.08,0.16,0.08],color:'#fde68a',emis:0.4});};
  M.roastRobot=function(r,o){r.draw('box',{pos:[0,0.9,0],scl:[1.0,1.2,0.9],color:'#78350f'});r.draw('cyl',{pos:[0,1.75,0],scl:[0.65,0.5,0.65],color:'#d97706'});r.draw('cyl',{pos:[0,1.52,-0.35],scl:[0.42,0.35,0.42],color:'#f59e0b',rx:1.57,emis:0.4});r.draw('sphere',{pos:[-0.16,1.0,-0.48],scl:[0.09,0.09,0.06],color:'#ff5b5b',emis:0.7});r.draw('sphere',{pos:[0.16,1.0,-0.48],scl:[0.09,0.09,0.06],color:'#ff5b5b',emis:0.7});r.draw('cyl',{pos:[-0.6,0.3,0],scl:[0.18,0.6,0.18],color:'#451a03'});r.draw('cyl',{pos:[0.6,0.3,0],scl:[0.18,0.6,0.18],color:'#451a03'});};
  M.cocoaTree=function(r,o){r.draw('cyl',{pos:[0,0.9,0],scl:[0.35,1.8,0.35],color:'#6b4a2a'});r.draw('sphere',{pos:[0,2.2,0],scl:[2.2,1.3,2.2],color:'#15803d'});r.draw('sphere',{pos:[-0.7,2.3,0.4],scl:[1.0,0.8,1.0],color:'#22c55e'});r.draw('octa',{pos:[0.5,1.6,0.5],scl:[0.3,0.65,0.3],color:'#d97706'});r.draw('octa',{pos:[-0.5,1.6,-0.4],scl:[0.3,0.65,0.3],color:'#b45309'});};
  M.cocoaTable=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.8,1.1,1.0],color:'#7c4a1e'});r.draw('box',{pos:[0,1.14,0],scl:[2.0,0.12,1.15],color:'#d8b98a'});r.draw('cyl',{pos:[-0.45,1.42,0],scl:[0.35,0.5,0.35],color:'#5b6f64'});r.draw('sphere',{pos:[0.4,1.35,0],scl:[0.28,0.28,0.28],color:'#78350f'});r.draw('sphere',{pos:[0.4,1.55,0],scl:[0.2,0.2,0.2],color:'#fbbf24',emis:0.35});};
  var C = {
    id: ID,
    mode: "third",
    ground: "#3e2a20",
    playerColor: "#fbbf24",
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
      var seed = 41014;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["cocoaTree", "oven", "crate", "lamp"];
      var DECOC = ["#15803d", "#5b6f64", "#8a6236", "#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('cocoaTree', -12, -10, {s:1.3, color:'#15803d', solid:true, sw:1.2, sd:1.2});
      g.prop('cocoaTree', 12, -9, {s:1.3, color:'#5b6f64', solid:true, sw:1.2, sd:1.2});
      g.prop('oven', -12, 6, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('oven', 12, 6, {s:1.2, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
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
        g.item('cocoaPod', x, z, { value: 10, color: '#15803d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 15 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('cocoaPod', x, z, { value: 10, color: '#15803d' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('roastRobot', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#5b6f64' });
      }
      g.prop('cocoaTable', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#15803d', name:'烘焙筛豆台'});
      g.prop('cocoaTable', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#5b6f64', name:'可可研磨台'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集可可豆荚  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g.C.speed = 8.4; setTimeout(function(){g.C.speed = 5.4;}, 6500); g.showMsg('✨ 疾行加速 6.5 秒！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被烘焙机偶撞到  −6'); },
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
