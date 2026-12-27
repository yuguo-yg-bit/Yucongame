(function () {
  'use strict';
  var ID = "starlight-observatory-3d";
  var M = M3D.models;
  M.starLens=function(r,o){r.draw('torus',{pos:[0,0.85,0],scl:[0.85,0.85,0.85],color:'#7dd3fc',emis:0.45});r.draw('octa',{pos:[0,0.85,0],scl:[0.5,0.65,0.5],color:'#fde68a',emis:0.6});r.draw('sphere',{pos:[0,0.85,0],scl:[0.22,0.22,0.22],color:'#ffffff',emis:0.7});r.draw('cyl',{pos:[0,0.3,0],scl:[0.1,0.5,0.1],color:'#94a3b8'});};
  M.meteorShard=function(r,o){r.draw('octa',{pos:[0,0.85,0],scl:[0.9,1.1,0.8],color:'#fb923c',ry:0.5,emis:0.35});r.draw('octa',{pos:[0.4,0.5,0.3],scl:[0.45,0.5,0.45],color:'#f97316',emis:0.4});r.draw('sphere',{pos:[-0.3,1.2,-0.2],scl:[0.16,0.16,0.16],color:'#fef08a',emis:0.7});r.draw('torus',{pos:[0,0.85,0],scl:[1.2,1.2,1.2],color:'#fdba74',rx:1.1,alpha:0.55});};
  M.telescope=function(r,o){r.draw('cyl',{pos:[0,0.9,0],scl:[0.16,1.8,0.16],color:'#94a3b8'});r.draw('cyl',{pos:[0,1.9,-0.2],scl:[0.52,1.8,0.52],color:'#cbd5e1',rx:0.6});r.draw('cyl',{pos:[0,2.35,-0.65],scl:[0.62,0.28,0.62],color:'#38bdf8',rx:0.6,emis:0.35});r.draw('box',{pos:[0,0.15,0],scl:[1.2,0.3,1.2],color:'#334155'});r.draw('sphere',{pos:[0,0.4,0],scl:[0.2,0.2,0.2],color:'#fde68a',emis:0.5});};
  M.starConsole=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.6,1.1,1.0],color:'#1e293b'});r.draw('box',{pos:[0,1.35,-0.1],scl:[1.5,0.55,0.9],color:'#334155',rx:-0.4});r.draw('box',{pos:[0,1.45,-0.35],scl:[1.1,0.3,0.06],color:'#38bdf8',emis:0.6});r.draw('sphere',{pos:[0.5,1.75,0],scl:[0.2,0.2,0.2],color:'#a3e635',emis:0.6});r.draw('cyl',{pos:[-0.55,1.6,0],scl:[0.06,0.5,0.06],color:'#94a3b8'});};
  var C = {
    id: ID,
    mode: "first",
    ground: "#111a33",
    playerColor: "#7dd3fc",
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
      var seed = 41003;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["telescope", "crystal", "lamp", "rock"];
      var DECOC = ["#7dd3fc", "#c084fc", "#fde68a", "#475569"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('telescope', -12, -10, {s:1.3, color:'#7dd3fc', solid:true, sw:1.2, sd:1.2});
      g.prop('telescope', 12, -8, {s:1.3, color:'#c084fc', solid:true, sw:1.2, sd:1.2});
      g.prop('crystal', -13, 6, {s:1.4, color:'#fde68a', solid:true, sw:1.2, sd:1.2});
      g.prop('crystal', 11, 6, {s:1.4, color:'#475569', solid:true, sw:1.2, sd:1.2});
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
        g.item('starLens', x, z, { value: 10, color: '#7dd3fc' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 17 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('starLens', x, z, { value: 10, color: '#7dd3fc' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('meteorShard', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#c084fc' });
      }
      g.prop('starConsole', -8, 8, {s:1.2, interact:true, radius:2.9, color:'#7dd3fc', name:'星图校准台'});
      g.prop('starConsole', 8, 9, {s:1.2, interact:true, radius:2.9, color:'#c084fc', name:'光谱记录仪'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集星轨镜片  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g.C.speed = 8.4; setTimeout(function(){g.C.speed = 5.4;}, 6500); g.showMsg('✨ 疾行加速 6.5 秒！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被流星碎块撞到  −6'); },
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
