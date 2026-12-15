(function () {
  'use strict';
  /* 立体经营模拟：摄像机随角色移动，走到工位按 E 加工 */
  window.__TYCOON = new Tycoon3D({
  "id": "fish-farm-tycoon-3d",
  "name": "生态渔场大亨 3D",
  "en": "Fish Farm Tycoon 3D",
  "icon": "🐟",
  "seed": 77231,
  "world": {
    "mode": "third",
    "ground": "#15333a",
    "playerColor": "#7dd3fc",
    "size": 20,
    "start": [
      0,
      15
    ],
    "camDist": 6.6,
    "fogStart": 30,
    "fogEnd": 92
  },
  "desc": "第二视角亲手经营立体生态渔场：孵鱼苗、配饲料、生态养殖、礼盒打包，12 天把小渔塘做成城市海鲜供应基地。",
  "ov": "你是渔场场主。摄像机随角色在立体渔场移动，走到各工位按 E 完成工序：孵化鱼苗→配制饲料→生态养殖→礼盒打包，再到右侧面板采购原料、出售海鲜礼盒、升级设备、研发养殖技术、雇工人。行情每天波动，每天达成营收配额，12 天做成城市海鲜供应基地！",
  "sim": {
    "days": 12,
    "dayLength": 68,
    "cash": 2600,
    "rent": 170,
    "rep": 50
  },
  "res": [
    {
      "key": "fingerling",
      "name": "鱼苗",
      "ico": "🐠",
      "base": 8
    },
    {
      "key": "feed",
      "name": "饲料",
      "ico": "🌾",
      "base": 6
    },
    {
      "key": "fish",
      "name": "成鱼",
      "ico": "🐟",
      "base": 0,
      "buy": false
    },
    {
      "key": "seafood",
      "name": "海鲜礼盒",
      "ico": "📦",
      "base": 54,
      "sell": true
    }
  ],
  "startInv": {
    "fingerling": 8,
    "feed": 6
  },
  "stations": [
    {
      "key": "hatch",
      "name": "孵化鱼苗",
      "model": "water",
      "x": -9,
      "z": -9,
      "color": "#0ea5e9",
      "s": 1.4,
      "out": {
        "fingerling": 3
      },
      "cd": 2.0,
      "equip": "pool",
      "score": 6
    },
    {
      "key": "feedmill",
      "name": "配制饲料",
      "model": "barrel",
      "x": -3,
      "z": -10,
      "color": "#84cc16",
      "s": 1.3,
      "out": {
        "feed": 4
      },
      "cd": 2.0,
      "equip": "mill",
      "score": 6
    },
    {
      "key": "pond",
      "name": "生态养殖",
      "model": "sink",
      "x": 3,
      "z": -9,
      "color": "#0891b2",
      "s": 1.4,
      "out": {
        "fish": 3
      },
      "cd": 2.2,
      "equip": "aerator",
      "score": 9,
      "in": {
        "fingerling": 2,
        "feed": 2
      }
    },
    {
      "key": "pack",
      "name": "礼盒打包",
      "model": "cashier",
      "x": 9,
      "z": -6,
      "color": "#f59e0b",
      "s": 1.3,
      "out": {
        "seafood": 3
      },
      "cd": 2.2,
      "equip": "freezer",
      "score": 10,
      "in": {
        "fish": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "pool",
      "name": "孵化池",
      "ico": "🥚",
      "cost": 150,
      "max": 4
    },
    {
      "key": "mill",
      "name": "饲料机",
      "ico": "⚙️",
      "cost": 170,
      "max": 4
    },
    {
      "key": "aerator",
      "name": "增氧机",
      "ico": "💨",
      "cost": 200,
      "max": 4
    },
    {
      "key": "freezer",
      "name": "冷藏柜",
      "ico": "🧊",
      "cost": 220,
      "max": 3
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "breed",
      "name": "良种孵化",
      "ico": "🧬",
      "cost": 440,
      "desc": "鱼苗产量提升",
      "yield": 0.12
    },
    {
      "key": "formula",
      "name": "高效饲料",
      "ico": "📊",
      "cost": 660,
      "desc": "饲料产量提升",
      "req": "breed",
      "yield": 0.18
    },
    {
      "key": "aqua",
      "name": "生态净水",
      "ico": "💧",
      "cost": 880,
      "desc": "成鱼产量提升",
      "req": "formula",
      "yield": 0.2
    },
    {
      "key": "brand",
      "name": "有机认证",
      "ico": "🏅",
      "cost": 1160,
      "desc": "礼盒售价提升",
      "req": "aqua",
      "price": {
        "seafood": 1.26
      }
    }
  ],
  "quota": {
    "base": 250,
    "grow": 68,
    "bonus": 110,
    "boss": 560
  },
  "maxWorkers": 3,
  "hireCost": 260,
  "workerWage": 42,
  "spoilRes": "seafood",
  "hazards": 4,
  "hazardColor": "#8a9fb0",
  "decorCount": 16,
  "decorModels": [
    "rock",
    "tree",
    "lamp",
    "sign"
  ],
  "decorColors": [
    "#5f6f66",
    "#1f7a43",
    "#f4c95d",
    "#1f6b45"
  ],
  "bonusModel": "fish",
  "bonusRes": "feed",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区小渔塘"
    },
    {
      "p": 2,
      "day": 4,
      "name": "生态养殖场"
    },
    {
      "p": 3,
      "day": 8,
      "name": "城市水产基地",
      "research": "formula",
      "desc": "高效饲料落地"
    },
    {
      "p": 4,
      "day": 11,
      "name": "海鲜供应龙头",
      "research": "brand",
      "desc": "有机认证落地"
    }
  ],
  "events": [
    {
      "text": "海鲜节来临，礼盒售价 +32%",
      "priceMul": {
        "seafood": 1.32
      }
    },
    {
      "text": "渔业补贴拨款 +¥170",
      "cash": 170
    },
    {
      "text": "鱼苗病害，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "商超抢购，礼盒售价 +46%",
      "priceMul": {
        "seafood": 1.46
      }
    },
    {
      "text": "绿色养殖奖励 +¥130",
      "cash": 130
    },
    {
      "text": "设备维护支出 −¥120",
      "cash": -120
    }
  ],
  "title": "生态渔场大亨 3D",
  "achievements": [
    {"key": "first", "name": "开张大吉", "ico": "🐟", "desc": "累计产出 10 份", "test": function (s, g) { return s.totalProduced>=10; }},
    {"key": "seller", "name": "供货能手", "ico": "📦", "desc": "累计售出 20 单", "test": function (s, g) { return s.totalSold>=20; }},
    {"key": "rich", "name": "日营收破600", "ico": "💰", "desc": "单日营收 ≥600", "test": function (s, g) { return s.maxDayRev>=600; }},
    {"key": "tech", "name": "研发全开", "ico": "🔬", "desc": "完成全部 4 项研发", "test": function (s, g) { return Object.keys(s.research).length>=4; }},
    {"key": "staff", "name": "工人满员", "ico": "👷", "desc": "雇佣 3 名员工", "test": function (s, g) { return s.workers>=3; }},
    {"key": "fame", "name": "口碑大师", "ico": "⭐", "desc": "口碑达到 90", "test": function (s, g) { return g.rep>=90; }},
    {"key": "brand", "name": "供应龙头", "ico": "🏆", "desc": "进入阶段 4", "test": function (s, g) { return s.phase>=4; }},
    {"key": "boss", "name": "渔业帝国", "ico": "👑", "desc": "第 12 天达成终局配额", "test": function (s, g) { return s.day>=12&&s.today.rev>=s.quota; }}
  ]
});
})();
