(function () {
  'use strict';
  var ID = 'corsair-bay-3d';
  var M = M3D.models;
  M.pirate=function(r,o){var c=o.color||'#b91c1c';r.draw('box',{pos:[-0.18,0.34,0],scl:[0.22,0.68,0.24],color:'#1f2937'});r.draw('box',{pos:[0.18,0.34,0],scl:[0.22,0.68,0.24],color:'#1f2937'});r.draw('box',{pos:[0,0.98,0],scl:[0.68,0.74,0.46],color:c});r.draw('box',{pos:[-0.46,0.98,0],scl:[0.18,0.56,0.2],color:c});r.draw('box',{pos:[0.46,0.98,0],scl:[0.18,0.56,0.2],color:c});r.draw('sphere',{pos:[0,1.52,0],scl:[0.44,0.46,0.44],color:'#ffd9a8'});r.draw('cone',{pos:[0,1.86,0],scl:[0.5,0.4,0.5],color:'#111827'});r.draw('box',{pos:[0,1.84,0],scl:[0.8,0.08,0.08],color:'#111827'});r.draw('box',{pos:[-0.1,1.5,-0.21],scl:[0.16,0.06,0.04],color:'#111827'});r.draw('box',{pos:[0.1,1.5,-0.21],scl:[0.16,0.06,0.04],color:'#111827'});};
M.crab=function(r,o){var c=o.color||'#ef4444';r.draw('sphere',{pos:[0,0.62,0],scl:[0.95,0.56,0.75],color:c});r.draw('sphere',{pos:[-0.5,0.78,-0.3],scl:[0.3,0.3,0.3],color:'#f87171'});r.draw('sphere',{pos:[0.5,0.78,-0.3],scl:[0.3,0.3,0.3],color:'#f87171'});r.draw('cyl',{pos:[-0.22,0.92,0],scl:[0.06,0.22,0.06],color:c});r.draw('cyl',{pos:[0.22,0.92,0],scl:[0.06,0.22,0.06],color:c});r.draw('sphere',{pos:[-0.22,1.05,0],scl:[0.1,0.1,0.1],color:'#111827'});r.draw('sphere',{pos:[0.22,1.05,0],scl:[0.1,0.1,0.1],color:'#111827'});for(var i=0;i<3;i++){r.draw('box',{pos:[-0.55,0.24,-0.2+i*0.2],scl:[0.34,0.08,0.08],color:'#b91c1c'});r.draw('box',{pos:[0.55,0.24,-0.2+i*0.2],scl:[0.34,0.08,0.08],color:'#b91c1c'});}};
  var C = {
    id: ID,
    mode: 'third',
    ground: '#1c3f4a',
    playerColor: '#b91c1c',
    playerModel: 'pirate',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 165,
    camDist: 5.8,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 21004;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["water", "barrel", "crate", "rock", "flag"];
      var DECOC = ["#2b8fb3", "#3f7f5f", "#8a6236", "#5f6f66", "#e05a5a"];
      for (i = 0; i < 24; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('crate', -13, -10, {s:1.5,color:'#8a6236',solid:true,sw:1.0,sd:1.0});
g.prop('crate', 12, -9, {s:1.5,color:'#8a6236',solid:true,sw:1.0,sd:1.0});
g.prop('barrel', -14, 4, {s:1.3,color:'#3f7f5f',solid:true,sw:0.9,sd:0.9});
g.prop('barrel', 13, 4, {s:1.3,color:'#3f7f5f',solid:true,sw:0.9,sd:0.9});
g.prop('crate', -10, -1, {s:1.4,color:'#8a6236',solid:true,sw:1.0,sd:1.0});
g.prop('barrel', 10, -2, {s:1.3,color:'#3f7f5f',solid:true,sw:0.9,sd:0.9});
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
        g.item('coin', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 300) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('coin', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      for (i=0;i<6;i++){
      var guard2=0; do { x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x,z-13)<4.8 && guard2<40);
      g.enemy('crab', x, z, {speed:1.6, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#ef4444'});
    }
      g.prop('chest', -8, 9, {s:1.1,interact:true,radius:2.9,color:'#b45309',name:'藏宝箱'});
g.prop('chest', 8, 9, {s:1.1,interact:true,radius:2.9,color:'#92400e',name:'漂流箱'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      g.addScore(it.value + bonus);
      g.showMsg('拾得海盗金币  +' + (it.value + bonus) + (bonus ? '　连击 x' + (g._combo + 1) : ''));
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被巨型螃蟹撞到  −6'); },
    onInteract: function (g, n) {
      g.addScore(8);
      g.showMsg(n.name + ' 完成  +8');
    }
  };
  var game = new M3D.Runner(C);
  function holdKey(id, k) {
    var el = document.getElementById(id); if (!el) return;
    el.addEventListener('pointerdown', function (e) { game.keys[k] = true; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      el.addEventListener(ev, function () { game.keys[k] = false; });
    });
  }
  holdKey('mTurnL', 'q'); holdKey('mTurnR', 'r');
})();
