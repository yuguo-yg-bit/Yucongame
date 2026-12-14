(function () {
  'use strict';
  /* 剧院大亨 3D · 立体经营模拟，摄像机随角色移动，第二视角 */
  window.__TYCOON = new Tycoon3D({
    "id": "theater-tycoon-3d",
    "title": "剧院大亨 3D",
    "en": "Theater Tycoon 3D",
    "icon": "🎭",
    "seed": 73519,
    "world": {"mode": "third", "ground": "#2f2436", "playerColor": "#f4c95d", "size": 20, "start": [0, 15], "camDist": 6.6, "fogStart": 30, "fogEnd": 92},
    "desc": "第二视角亲手经营立体剧院：写剧本、排舞蹈、制戏服、登台演出，12 天把街头小剧场做成城市旗舰大剧院。",
    "ov": "你是剧院经理。摄像机随角色在立体剧院移动，走到各工位按 E 完成一道道工序：创作剧本→排练舞蹈→制作戏服→登台演出，再到右侧面板采购道具、出售演出门票与周边、升级设备、研发剧目、招演员。道具行情每天波动，每天达成营收配额，12 天做成城市旗舰大剧院！",
    "sim": {"days": 12, "dayLength": 68, "cash": 2600, "rent": 180, "rep": 50},
    "res": [{"key": "prop", "name": "道具", "ico": "🎬", "base": 0, "buy": false}, {"key": "script", "name": "剧本", "ico": "📜", "base": 0, "buy": false}, {"key": "dance", "name": "排练", "ico": "💃", "base": 0, "buy": false}, {"key": "costume", "name": "戏服", "ico": "👗", "base": 0, "buy": false}, {"key": "ticket", "name": "演出门票", "ico": "🎟️", "base": 45, "sell": true}],
    "startInv": {"prop": 8},
    "stations": [{"key": "write", "name": "创作剧本", "model": "table", "x": -9, "z": -9, "color": "#b45309", "s": 1.3, "out": {"script": 3}, "cd": 2.0, "equip": "desk", "score": 6}, {"key": "rehearse", "name": "排练舞蹈", "model": "slide", "x": -3, "z": -10, "color": "#2563eb", "s": 1.3, "out": {"dance": 3}, "cd": 2.2, "equip": "studio", "score": 8, "in": {"script": 2}}, {"key": "costume", "name": "制作戏服", "model": "shelf", "x": 3, "z": -9, "color": "#db2777", "s": 1.3, "out": {"costume": 3}, "cd": 2.4, "equip": "sewing", "score": 9, "in": {"dance": 2}}, {"key": "stage", "name": "登台演出", "model": "wheel", "x": 9, "z": -6, "color": "#7c3aed", "s": 1.3, "out": {"ticket": 3}, "cd": 2.2, "equip": "lights", "score": 10, "in": {"costume": 2, "script": 1}}],
    "equipList": [{"key": "desk", "name": "创作书桌", "ico": "✒️", "cost": 150, "max": 4}, {"key": "studio", "name": "排练镜厅", "ico": "🪞", "cost": 180, "max": 4}, {"key": "sewing", "name": "缝纫工坊", "ico": "🧵", "cost": 210, "max": 4}, {"key": "lights", "name": "舞台灯光", "ico": "💡", "cost": 230, "max": 3}],
    "equipGain": 0.34,
    "researchList": [{"key": "story", "name": "剧本创作法", "ico": "📖", "cost": 440, "desc": "剧本产量提升", "yield": 0.12}, {"key": "choreo", "name": "舞台编舞术", "ico": "🩰", "cost": 660, "desc": "排练产量提升", "req": "story", "yield": 0.18}, {"key": "design", "name": "戏服设计学", "ico": "🧵", "cost": 880, "desc": "戏服产量提升", "req": "choreo", "yield": 0.2}, {"key": "premium", "name": "金牌剧目认证", "ico": "🏆", "cost": 1160, "desc": "门票售价提升", "price": {"ticket": 1.26}, "req": "design"}],
    "quota": {"base": 260, "grow": 70, "bonus": 110, "boss": 560},
    "maxWorkers": 3,
    "hireCost": 260,
    "workerWage": 42,
    "spoilRes": "ticket",
    "hazards": 4,
    "hazardColor": "#b8c8cc",
    "decorCount": 16,
    "decorModels": ["chair", "lamp", "shelf", "sign"],
    "decorColors": ["#3f8a5c", "#f4c95d", "#8a6236", "#a3e635"],
    "bonusModel": "coin",
    "bonusRes": "prop",
    "phases": [{"p": 1, "day": 1, "name": "街头小剧场"}, {"p": 2, "day": 4, "name": "社区剧社"}, {"p": 3, "day": 8, "name": "城市大剧院", "research": "choreo", "desc": "编舞术落地"}, {"p": 4, "day": 11, "name": "旗舰剧院", "research": "premium", "desc": "金牌认证落地"}],
    "events": [{"text": "票务平台推广，门票售价 +30%", "priceMul": {"ticket": 1.3}}, {"text": "文化基金拨款 +¥170", "cash": 170}, {"text": "道具损坏，疲劳 +20", "fatigue": 20}, {"text": "巡演爆满，门票售价 +45%", "priceMul": {"ticket": 1.45}}, {"text": "周边义卖收入 +¥130", "cash": 130}, {"text": "剧场维护支出 −¥120", "cash": -120}],
    "achievements": [
    {
      "key": "first", "name": "首演成功", "ico": "🎭", "desc": "累计产出 10 份",
      "test": function (s, g) { return s.totalProduced >= 10; }
    },
    {
      "key": "seller", "name": "票房能手", "ico": "🎟️", "desc": "累计售出 20 单",
      "test": function (s, g) { return s.totalSold >= 20; }
    },
    {
      "key": "rich", "name": "日营收破600", "ico": "💰", "desc": "单日营收 ≥600",
      "test": function (s, g) { return s.maxDayRev >= 600; }
    },
    {
      "key": "tech", "name": "研发全开", "ico": "🔬", "desc": "完成全部 4 项研发",
      "test": function (s, g) { return Object.keys(s.research).length >= 4; }
    },
    {
      "key": "staff", "name": "演员满员", "ico": "👷", "desc": "雇佣 3 名员工",
      "test": function (s, g) { return s.workers >= 3; }
    },
    {
      "key": "fame", "name": "口碑大师", "ico": "⭐", "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep >= 90; }
    },
    {
      "key": "brand", "name": "旗舰剧院", "ico": "🏆", "desc": "进入阶段 4",
      "test": function (s, g) { return s.phase >= 4; }
    },
    {
      "key": "boss", "name": "剧院帝国", "ico": "👑", "desc": "第 12 天达成终局配额",
      "test": function (s, g) { return s.day >= 12 && s.today.rev >= s.quota; }
    }
    ]
  });
})();
