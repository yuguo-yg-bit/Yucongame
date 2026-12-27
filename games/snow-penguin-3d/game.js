(function () {
  'use strict';
  var ID = 'snow-penguin-3d';
  var M = M3D.models;
  M.snowman=function(r,o){r.draw('sphere',{pos:[0,0.5,0],scl:[0.9,0.85,0.9],color:'#f8fafc'});r.draw('sphere',{pos:[0,1.15,0],scl:[0.62,0.6,0.62],color:'#f8fafc'});r.draw('sphere',{pos:[0,1.55,0],scl:[0.42,0.42,0.42],color:'#f8fafc'});r.draw('cone',{pos:[0,1.52,-0.3],scl:[0.12,0.34,0.12],rx:-Math.PI/2,color:'#f97316'});r.draw('sphere',{pos:[-0.12,1.62,-0.2],scl:[0.06,0.06,0.05],color:'#111827'});r.draw('sphere',{pos:[0.12,1.62,-0.2],scl:[0.06,0.06,0.05],color:'#111827'});r.draw('cyl',{pos:[-0.45,1.15,0],scl:[0.05,0.6,0.05],rz:.8,color:'#78350f'});r.draw('cyl',{pos:[0.45,1.15,0],scl:[0.05,0.6,0.05],rz:-.8,color:'#78350f'});};
  var C = {
    id: ID,
    mode: 'third',
    ground: '#cfe8f0',
    playerColor: '#f0f5ef',
    playerModel: 'penguin',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 170,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 21006;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["pine", "ice", "rock", "flag", "penguin"];
      var DECOC = ["#1d8450", "#a8e0f0", "#7c8a86", "#5eead4", "#26333c"];
      for (i = 0; i < 24; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('building', -13, -10, {s:1.0,color:'#dbeafe',solid:true,sw:2.4,sd:2.2,h:2.6});
g.prop('crate', 12, -9, {s:1.4,color:'#bfdbfe',solid:true,sw:1.0,sd:1.0});
g.prop('crate', -14, 4, {s:1.4,color:'#bfdbfe',solid:true,sw:1.0,sd:1.0});
g.prop('crate', 13, 4, {s:1.4,color:'#bfdbfe',solid:true,sw:1.0,sd:1.0});
g.prop('rock', -9, -2, {s:1.5,color:'#94a3b8',solid:true,sw:1.1,sd:1.0});
g.prop('rock', 9, -2, {s:1.5,color:'#94a3b8',solid:true,sw:1.1,sd:1.0});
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
        g.item('fish', x, z, { value: 10, color: '#93c5fd' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 300) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('fish', x, z, { value: 10, color: '#93c5fd' });
        cnt++;
      }
      for (i=0;i<5;i++){
      var guard2=0; do { x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x,z-13)<4.8 && guard2<40);
      g.enemy('snowman', x, z, {speed:1.6, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#f8fafc'});
    }
      g.prop('crate', -8, 9, {s:1.1,interact:true,radius:2.9,color:'#60a5fa',name:'补给箱'});
g.prop('chest', 8, 9, {s:1.1,interact:true,radius:2.9,color:'#38bdf8',name:'冰屋宝箱'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      g.addScore(it.value + bonus);
      g.showMsg('抓到冰鱼  +' + (it.value + bonus) + (bonus ? '　连击 x' + (g._combo + 1) : ''));
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被雪人撞到  −6'); },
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
