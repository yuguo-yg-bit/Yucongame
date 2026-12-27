(function () {
  'use strict';
  var ID = 'knight-castle-3d';
  var M = M3D.models;
  M.knight=function(r,o){var c=o.color||'#cbd5e1';r.draw('box',{pos:[-0.18,0.34,0],scl:[0.24,0.68,0.28],color:'#475569'});r.draw('box',{pos:[0.18,0.34,0],scl:[0.24,0.68,0.28],color:'#475569'});r.draw('box',{pos:[0,1.0,0],scl:[0.7,0.76,0.46],color:c});r.draw('box',{pos:[-0.46,1.0,0],scl:[0.2,0.56,0.22],color:c});r.draw('box',{pos:[0.46,1.0,0],scl:[0.2,0.56,0.22],color:c});r.draw('sphere',{pos:[0,1.56,0],scl:[0.46,0.48,0.46],color:c});r.draw('box',{pos:[0,1.54,-0.22],scl:[0.3,0.1,0.06],color:'#0f172a'});r.draw('cone',{pos:[0,1.86,0.05],scl:[0.18,0.42,0.18],color:o.plume||'#ef4444'});r.draw('box',{pos:[0.52,0.95,-0.1],scl:[0.08,0.55,0.42],color:o.shield||'#f4c95d'});};
M.shieldItem=function(r,o){r.draw('cyl',{pos:[0,0.7,0],scl:[0.62,0.14,0.62],rx:Math.PI/2,color:o.color||'#f4c95d',emis:.22});r.draw('sphere',{pos:[0,0.7,-0.1],scl:[0.22,0.22,0.16],color:'#fef3c7',emis:.3});};
  var C = {
    id: ID,
    mode: 'third',
    ground: '#243a2c',
    playerColor: '#cbd5e1',
    playerModel: 'knight',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 165,
    camDist: 5.8,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 21005;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["flag", "lamp", "fence", "barrel", "sign"];
      var DECOC = ["#a3e635", "#f4c95d", "#6d8a78", "#3f7f5f", "#1f6b45"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('building', -13, -10, {s:1.1,color:'#2b6b4a',solid:true,sw:2.4,sd:2.2,h:3.5});
g.prop('building', 12, -9, {s:1.1,color:'#2b6b4a',solid:true,sw:2.4,sd:2.2,h:3.5});
g.prop('crate', -14, 4, {s:1.4,color:'#8a6236',solid:true,sw:1.0,sd:1.0});
g.prop('crate', 13, 4, {s:1.4,color:'#8a6236',solid:true,sw:1.0,sd:1.0});
g.prop('barrel', -9, -2, {s:1.3,color:'#3f7f5f',solid:true,sw:0.9,sd:0.9});
g.prop('barrel', 9, -2, {s:1.3,color:'#3f7f5f',solid:true,sw:0.9,sd:0.9});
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
        g.item('shield', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 300) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('shield', x, z, { value: 10, color: '#f4c95d' });
        cnt++;
      }
      for (i=0;i<6;i++){
      var guard2=0; do { x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x,z-13)<4.8 && guard2<40);
      g.enemy('knight', x, z, {speed:1.75, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#b91c1c'});
    }
      g.prop('portal', -8, 9, {s:1.1,interact:true,radius:2.9,color:'#7dd3fc',name:'城堡大门'});
g.prop('chest', 8, 9, {s:1.1,interact:true,radius:2.9,color:'#a16207',name:'军械箱'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      g.addScore(it.value + bonus);
      g.showMsg('拾得骑士盾牌  +' + (it.value + bonus) + (bonus ? '　连击 x' + (g._combo + 1) : ''));
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被守卫骑士撞到  −6'); },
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
