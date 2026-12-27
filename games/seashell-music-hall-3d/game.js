(function () {
  'use strict';
  var ID = "seashell-music-hall-3d";
  var M = M3D.models;
  M.conchNote=function(r,o){r.draw('sphere',{pos:[0,0.85,0],scl:[0.55,0.55,0.55],color:'#fbcfe8',emis:0.25});r.draw('cone',{pos:[0.4,0.85,0],scl:[0.5,0.75,0.5],color:'#f9a8d4',rz:-1.57,emis:0.25});r.draw('cyl',{pos:[0.2,1.4,0],scl:[0.06,0.7,0.06],color:'#f472b6'});r.draw('sphere',{pos:[0.05,1.72,0],scl:[0.24,0.18,0.18],color:'#ffffff',emis:0.6});r.draw('torus',{pos:[0,0.6,0],scl:[0.8,0.8,0.8],color:'#7dd3fc',rx:1.57,alpha:0.55});};
  M.musicJelly=function(r,o){r.draw('sphere',{pos:[0,1.05,0],scl:[0.85,0.65,0.85],color:'#c084fc',alpha:0.78,emis:0.25});r.draw('torus',{pos:[0,0.75,0],scl:[0.8,0.8,0.8],color:'#e9d5ff',alpha:0.65});r.draw('cyl',{pos:[-0.25,0.45,0],scl:[0.08,0.7,0.08],color:'#f0abfc',alpha:0.7});r.draw('cyl',{pos:[0.25,0.45,0],scl:[0.08,0.7,0.08],color:'#f0abfc',alpha:0.7});r.draw('sphere',{pos:[-0.16,1.05,-0.36],scl:[0.07,0.07,0.05],color:'#fde68a',emis:0.65});r.draw('sphere',{pos:[0.16,1.05,-0.36],scl:[0.07,0.07,0.05],color:'#fde68a',emis:0.65});};
  M.conchStage=function(r,o){r.draw('cyl',{pos:[0,0.25,0],scl:[2.6,0.5,2.6],color:'#f9a8d4'});r.draw('sphere',{pos:[0,1.0,0],scl:[1.5,1.2,1.5],color:'#fbcfe8'});r.draw('cone',{pos:[0.9,1.1,0],scl:[1.0,1.6,1.0],color:'#f472b6',rz:-0.8});r.draw('torus',{pos:[0,0.55,0],scl:[2.2,2.2,2.2],color:'#7dd3fc',alpha:0.7});r.draw('sphere',{pos:[0,2.0,0],scl:[0.22,0.22,0.22],color:'#fde68a',emis:0.6});};
  M.musicPodium=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.7,1.1,1.0],color:'#334155'});r.draw('box',{pos:[0,1.14,0],scl:[1.9,0.12,1.15],color:'#e0f2fe'});r.draw('box',{pos:[0,1.55,0],scl:[0.9,0.7,0.08],color:'#7dd3fc',rx:-0.25,emis:0.3});r.draw('cyl',{pos:[-0.6,1.45,0.15],scl:[0.1,0.65,0.1],color:'#f9a8d4',emis:0.3});r.draw('cyl',{pos:[0.6,1.45,0.15],scl:[0.1,0.65,0.1],color:'#fbcfe8',emis:0.3});};
  var C = {
    id: ID,
    mode: "first",
    ground: "#1f334f",
    playerColor: "#f9a8d4",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 17,
    timeLimit: 140,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 41019;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["conchStage", "crystal", "lamp", "water"];
      var DECOC = ["#fbcfe8", "#7dd3fc", "#f4c95d", "#2b8fb3"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('conchStage', -13, -10, {s:1.2, color:'#fbcfe8', solid:true, sw:1.2, sd:1.2});
      g.prop('conchStage', 13, -9, {s:1.2, color:'#7dd3fc', solid:true, sw:1.2, sd:1.2});
      g.prop('crystal', -12, 6, {s:1.3, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      g.prop('crystal', 12, 6, {s:1.3, color:'#2b8fb3', solid:true, sw:1.2, sd:1.2});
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
        g.item('conchNote', x, z, { value: 10, color: '#fbcfe8' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 17 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('conchNote', x, z, { value: 10, color: '#fbcfe8' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('musicJelly', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#7dd3fc' });
      }
      g.prop('musicPodium', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#fbcfe8', name:'海螺演奏台'});
      g.prop('musicPodium', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#7dd3fc', name:'和声调音台'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集海螺音符  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g.invuln = 2.6; var p=g.player; g.enemies.forEach(function(e){var dx=e.x-p.x,dz=e.z-p.z,d=Math.hypot(dx,dz)||1; e.x+=dx/d*3.6; e.z+=dz/d*3.6;}); g.showMsg('✨ 震退周围敌人！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被乐厅浮母撞到  −6'); },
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
