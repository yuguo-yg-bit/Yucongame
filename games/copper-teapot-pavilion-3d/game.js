(function () {
  'use strict';
  var C = {"id":"copper-teapot-pavilion-3d","mode":"first","ground":"#2f3d2f","playerColor":"#a3e635","size":20,"start":[0,15],"speed":5.3,"jump":true,"goal":15,"timeLimit":130,"camDist":0.1,"camHeight":1.7,"fogStart":28,"fogEnd":92,"ability":"double","layout":"plaza","coreModel":"building","itemModel":"ring","itemKind":"铜壶茶盏","enemyModel":"bat","enemyName":"茶亭蝠影","seed":93100,"colors":["#bbf7d0","#fde68a","#a3e635","#86efac","#f4c95d"],"abilityName":"双倍得分","landmarks":[["building",9.0,0.0,1.1,"#bbf7d0"],["sign",9.526,5.5,1.22,"#fde68a"],["tree",4.5,7.794,1.34,"#a3e635"],["building",0.0,11.0,1.46,"#86efac"],["table",-4.5,7.794,1.1,"#f4c95d"],["shelf",-9.526,5.5,1.22,"#bbf7d0"],["building",-9.0,0.0,1.34,"#fde68a"],["barrel",-9.526,-5.5,1.46,"#a3e635"],["lamp",-4.5,-7.794,1.1,"#86efac"],["building",-0.0,-11.0,1.22,"#f4c95d"],["tree",4.5,-7.794,1.34,"#bbf7d0"],["fence",9.526,-5.5,1.46,"#fde68a"]]};
  var LAST = 0, COMBO = 0, FREEZE_UNTIL = 0, BASE_SPEED = C.speed;

  C.build = function (gs) {
    var seed = C.seed;
    function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
    LAST = 0; COMBO = 0; FREEZE_UNTIL = 0;
    gs.C.speed = BASE_SPEED;
    gs.doubleUntil = 0; gs.boostUntil = 0; gs.shockUntil = 0;
    var cols = C.colors, i, x, z, ang;
    // 主题化立体建筑与地标
    C.landmarks.forEach(function (lm) {
      gs.prop(lm[0], lm[1], lm[2], { s: lm[3], color: lm[4], ry: (lm[1] * 0.13 + lm[2] * 0.07) });
    });
    var props = [C.coreModel, 'lamp', 'sign', 'tree', 'fence', 'crate', 'barrel', 'table', 'chair', 'rock', 'pine', 'shelf', 'flag'];
    if (C.layout === 'ring') {
      for (i = 0; i < 14; i++) {
        ang = (i / 14) * Math.PI * 2;
        gs.prop(props[i % props.length], Math.cos(ang) * 17.4, Math.sin(ang) * 17.4,
          { s: 0.78 + rnd() * 0.5, color: cols[i % cols.length], ry: ang });
      }
    } else if (C.layout === 'avenue') {
      for (i = 0; i < 12; i++) {
        z = -16 + i * 3;
        for (var side = -1; side <= 1; side += 2) {
          gs.prop(props[(i + (side > 0 ? 1 : 0)) % props.length], side * (7.5 + rnd() * 2), z,
            { s: 0.75 + rnd() * 0.45, color: cols[(i + 2) % cols.length], ry: rnd() * 6.28 });
        }
      }
    } else if (C.layout === 'plaza') {
      for (i = 0; i < 16; i++) {
        ang = (i / 8) * Math.PI;
        gs.prop(props[i % props.length], Math.cos(ang) * (8 + (i % 2) * 7), Math.sin(ang) * (8 + (i % 2) * 7),
          { s: 0.7 + rnd() * 0.55, color: cols[i % cols.length], ry: ang });
      }
    } else {
      for (i = 0; i < 22; i++) {
        x = (rnd() * 2 - 1) * 17.4; z = (rnd() * 2 - 1) * 17.4;
        if (Math.hypot(x, z - 15) < 3.8 || Math.hypot(x, z) < 3.0) continue;
        gs.prop(props[i % props.length], x, z, { s: 0.68 + rnd() * 0.55, color: cols[i % cols.length], ry: rnd() * 6.28 });
      }
    }
    for (i = 0; i < 14; i++) {
      x = (rnd() * 2 - 1) * 17.5; z = (rnd() * 2 - 1) * 17.5;
      if (Math.hypot(x, z - 15) < 4.2 || Math.hypot(x, z) < 3.4 || (Math.abs(x) < 3.2 && z > 7)) continue;
      gs.prop(props[i % props.length], x, z, { s: 0.66 + rnd() * 0.55, color: cols[i % cols.length], ry: rnd() * 6.28 });
    }
    // 能力装置
    for (i = 0; i < 3; i++) {
      x = (i - 1) * 9; z = 2 + (i % 2) * 3;
      var p = gs.prop('portal', x, z, { s: 1.05, color: cols[0], interact: true, radius: 2.8, name: C.abilityName });
      p.lastT = -9999;
    }
    // 主题收集物
    for (i = 0; i < C.goal; i++) {
      x = (rnd() * 2 - 1) * 17.2; z = (rnd() * 2 - 1) * 17.2;
      if (Math.hypot(x, z - 15) < 3.2 || Math.hypot(x, z) < 2.2) { i--; continue; }
      gs.item(C.itemModel, x, z, { value: 10, color: cols[0], kind: C.itemKind });
    }
    // 金币
    for (i = 0; i < 10; i++) {
      x = (rnd() * 2 - 1) * 17; z = (rnd() * 2 - 1) * 17;
      if (Math.hypot(x, z - 15) < 3.2) { i--; continue; }
      gs.item('coin', x, z, { value: 5, color: '#f4c95d', kind: '金币' });
    }
    // 游荡敌人
    for (i = 0; i < 6; i++) {
      x = (rnd() * 2 - 1) * 15; z = (rnd() * 2 - 1) * 15;
      if (Math.hypot(x, z - 15) < 5) { i--; continue; }
      gs.enemy(C.enemyModel, x, z, { color: cols[(i + 1) % cols.length], speed: 1.5 + rnd() * 1.1,
        bx: Math.max(-17, Math.min(17, x + (rnd() * 2 - 1) * 9)), bz: Math.max(-17, Math.min(17, z + (rnd() * 2 - 1) * 9)),
        kind: 'patrol', r: 0.85 });
    }
  };
  C.onStart = function (gs) { LAST = 0; COMBO = 0; FREEZE_UNTIL = 0; gs.C.speed = BASE_SPEED; };
  C.onPickup = function (gs, it) {
    var now = performance.now();
    COMBO = (now - LAST < 3200) ? Math.min(COMBO + 1, 8) : 1;
    LAST = now;
    var mul = (gs.doubleUntil && now < gs.doubleUntil) ? 2 : 1;
    var bonus = Math.min(COMBO - 1, 5) * 3;
    var pts = (it.value + bonus) * mul;
    gs.addScore(pts);
    gs.showMsg('拾得' + (it.kind || '宝物') + ' +' + pts + (COMBO > 1 ? '（连击 x' + COMBO + '）' : ''));
  };
  C.onInteract = function (gs, o) {
    var now = performance.now();
    if (o.lastT && now - o.lastT < 8000) { gs.showMsg('能力充能中…'); return; }
    o.lastT = now;
    gs.addScore(20);
    if (C.ability === 'double') {
      gs.doubleUntil = now + 8000;
      gs.showMsg('✨ ' + o.name + ' 激活 +20，8 秒双倍得分');
    } else if (C.ability === 'boost') {
      gs.boostUntil = now + 8000; gs.C.speed = BASE_SPEED * 1.65;
      gs.showMsg('✨ ' + o.name + ' 激活 +20，8 秒疾行加速');
    } else if (C.ability === 'freeze') {
      FREEZE_UNTIL = now + 8000;
      gs.showMsg('✨ ' + o.name + ' 激活 +20，8 秒定住游荡敌人');
    } else {
      gs.shockUntil = now + 5000;
      gs.enemies.forEach(function (e) {
        var dx = e.x - gs.player.x, dz = e.z - gs.player.z, d = Math.hypot(dx, dz) || 1;
        if (d < 11) { e.x += dx / d * 5.5; e.z += dz / d * 5.5; }
      });
      gs.showMsg('✨ ' + o.name + ' 激活 +20，震退周围敌人');
    }
  };
  C.update = function (gs, dt) {
    var now = performance.now();
    if (gs.boostUntil && now > gs.boostUntil) { gs.boostUntil = 0; gs.C.speed = BASE_SPEED; }
    var frozen = !!(FREEZE_UNTIL && now < FREEZE_UNTIL);
    gs.enemies.forEach(function (e) { e.frozen = frozen; });
  };
  C.extraText = function (gs) {
    var now = performance.now();
    var tag = (gs.boostUntil && now < gs.boostUntil) ? ' · 疾行' :
      ((gs.doubleUntil && now < gs.doubleUntil) ? ' · 双倍' :
      ((FREEZE_UNTIL && now < FREEZE_UNTIL) ? ' · 定敌' :
      ((gs.shockUntil && now < gs.shockUntil) ? ' · 震荡' : '')));
    return gs.collected + '/' + C.goal + ' · 连击 x' + Math.max(1, COMBO) + tag + ' · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
  };
  window.__runner = new M3D.Runner(C);
})();
