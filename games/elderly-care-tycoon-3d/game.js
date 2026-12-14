(function () {
  'use strict';
  /* 养老护理大亨 3D · 立体经营模拟，摄像机随角色移动，第一视角 */
  window.__TYCOON = new Tycoon3D({
    "id": "elderly-care-tycoon-3d",
    "title": "养老护理大亨 3D",
    "en": "Elderly Care Tycoon 3D",
    "icon": "🏡",
    "seed": 62031,
    "world": {"mode": "first", "ground": "#33452f", "playerColor": "#f4c95d", "size": 20, "start": [0, 15], "camDist": 6.4, "fogStart": 30, "fogEnd": 92},
    "desc": "第一视角亲手经营立体养老护理院：配营养餐、做康复理疗、组织文娱活动、护理查房，12 天把社区小院办成星级养老中心。",
    "ov": "你是养老护理院院长。摄像机随角色在立体内移动，走到各功能区按 E 完成一道道工序：备餐→康复→文娱→查房，再到右侧面板采购物资、出售床位与照护套餐、升级设备、研发护理方案、招护工。物资行情每天波动，每天达成营收配额，12 天做成星级养老中心！",
    "sim": {"days": 12, "dayLength": 68, "cash": 2600, "rent": 170, "rep": 50},
    "res": [{"key": "food", "name": "食材", "ico": "🥬", "base": 0, "buy": false}, {"key": "nutri", "name": "营养餐", "ico": "🥣", "base": 0, "buy": false}, {"key": "rehab", "name": "康复方案", "ico": "🩺", "base": 0, "buy": false}, {"key": "fun", "name": "文娱活动", "ico": "🎭", "base": 0, "buy": false}, {"key": "service", "name": "照护套餐", "ico": "🛏️", "base": 42, "sell": true}],
    "startInv": {"food": 8},
    "stations": [{"key": "cook", "name": "营养配餐", "model": "oven", "x": -9, "z": -9, "color": "#b45309", "s": 1.3, "out": {"nutri": 3}, "cd": 2.0, "equip": "kitchen", "score": 6}, {"key": "rehab", "name": "康复理疗", "model": "bed", "x": -3, "z": -10, "color": "#2563eb", "s": 1.3, "out": {"rehab": 3}, "cd": 2.2, "equip": "device", "score": 8, "in": {"nutri": 2}}, {"key": "fun", "name": "文娱活动", "model": "table", "x": 3, "z": -9, "color": "#16a34a", "s": 1.3, "out": {"fun": 3}, "cd": 2.4, "equip": "stage", "score": 9, "in": {"rehab": 2}}, {"key": "care", "name": "护理查房", "model": "sink", "x": 9, "z": -6, "color": "#7c3aed", "s": 1.3, "out": {"service": 3}, "cd": 2.2, "equip": "monitor", "score": 10, "in": {"fun": 2, "nutri": 1}}],
    "equipList": [{"key": "kitchen", "name": "营养厨房", "ico": "🍲", "cost": 150, "max": 4}, {"key": "device", "name": "康复设备", "ico": "🦽", "cost": 180, "max": 4}, {"key": "stage", "name": "活动舞台", "ico": "🎪", "cost": 210, "max": 4}, {"key": "monitor", "name": "监护系统", "ico": "📋", "cost": 230, "max": 3}],
    "equipGain": 0.34,
    "researchList": [{"key": "diet", "name": "科学膳食配方", "ico": "🥗", "cost": 440, "desc": "配餐产量提升", "yield": 0.12}, {"key": "physio", "name": "物理康复疗法", "ico": "💪", "cost": 660, "desc": "康复产量提升", "req": "diet", "yield": 0.18}, {"key": "music", "name": "音乐照护法", "ico": "🎵", "cost": 880, "desc": "文娱产量提升", "req": "physio", "yield": 0.2}, {"key": "star", "name": "星级护理认证", "ico": "🏅", "cost": 1160, "desc": "套餐售价提升", "price": {"service": 1.26}, "req": "music"}],
    "quota": {"base": 250, "grow": 68, "bonus": 110, "boss": 540},
    "maxWorkers": 3,
    "hireCost": 250,
    "workerWage": 40,
    "spoilRes": "service",
    "hazards": 4,
    "hazardColor": "#b8c8cc",
    "decorCount": 16,
    "decorModels": ["tree", "chair", "lamp", "shelf"],
    "decorColors": ["#1f7a43", "#8a6236", "#f4c95d", "#7a5a3c"],
    "bonusModel": "coin",
    "bonusRes": "food",
    "phases": [{"p": 1, "day": 1, "name": "社区小院"}, {"p": 2, "day": 4, "name": "街道护理站"}, {"p": 3, "day": 8, "name": "城市养老中心", "research": "physio", "desc": "康复疗法落地"}, {"p": 4, "day": 11, "name": "星级护理院", "research": "star", "desc": "星级认证落地"}],
    "events": [{"text": "家属探访日，照护套餐售价 +30%", "priceMul": {"service": 1.3}}, {"text": "政府补贴到账 +¥170", "cash": 170}, {"text": "食材临期损耗，疲劳 +20", "fatigue": 20}, {"text": "连锁养老集团考察，套餐售价 +45%", "priceMul": {"service": 1.45}}, {"text": "义演义卖收入 +¥130", "cash": 130}, {"text": "设备年检支出 −¥120", "cash": -120}],
    "achievements": [
    {
      "key": "first", "name": "开门迎客", "ico": "🏡", "desc": "累计产出 10 份",
      "test": function (s, g) { return s.totalProduced >= 10; }
    },
    {
      "key": "seller", "name": "照护专家", "ico": "🛏️", "desc": "累计售出 20 单",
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
      "key": "staff", "name": "护工满员", "ico": "👷", "desc": "雇佣 3 名员工",
      "test": function (s, g) { return s.workers >= 3; }
    },
    {
      "key": "fame", "name": "口碑大师", "ico": "⭐", "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep >= 90; }
    },
    {
      "key": "brand", "name": "星级护理院", "ico": "🏅", "desc": "进入阶段 4",
      "test": function (s, g) { return s.phase >= 4; }
    },
    {
      "key": "boss", "name": "养老帝国", "ico": "👑", "desc": "第 12 天达成终局配额",
      "test": function (s, g) { return s.day >= 12 && s.today.rev >= s.quota; }
    }
    ]
  });
})();
