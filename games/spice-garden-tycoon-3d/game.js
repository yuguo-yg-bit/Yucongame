(function () {
  'use strict';
  /* 香料园艺大亨 3D · 立体经营模拟，摄像机随角色移动 */
  new Tycoon3D({
  "id": "spice-garden-tycoon-3d",
  "title": "香料园艺大亨 3D",
  "en": "Spice Garden Tycoon 3D",
  "seed": 9713,
  "world": {
    "mode": "third",
    "ground": "#3f5a2a",
    "playerColor": "#a3e635",
    "size": 20,
    "start": [
      0,
      15
    ],
    "camDist": 6.4,
    "fogStart": 30,
    "fogEnd": 92
  },
  "sim": {
    "days": 12,
    "dayLength": 68,
    "cash": 2500,
    "rent": 180,
    "rep": 50
  },
  "res": [
    {
      "key": "seedling",
      "name": "香料幼苗",
      "ico": "🌱",
      "base": 0,
      "buy": false
    },
    {
      "key": "leaf",
      "name": "新鲜香料",
      "ico": "🌿",
      "base": 0,
      "buy": false
    },
    {
      "key": "dried",
      "name": "干香料",
      "ico": "🍂",
      "base": 0,
      "buy": false
    },
    {
      "key": "powder",
      "name": "研磨香料",
      "ico": "🧂",
      "base": 0,
      "buy": false
    },
    {
      "key": "spice",
      "name": "精品香料罐",
      "ico": "🫙",
      "base": 40,
      "sell": true
    }
  ],
  "startInv": {
    "seedling": 8
  },
  "stations": [
    {
      "key": "nursery",
      "name": "育苗温室",
      "model": "bed",
      "x": -10,
      "z": -9,
      "color": "#22c55e",
      "s": 1.25,
      "out": {
        "seedling": 3
      },
      "cd": 2.0,
      "equip": "greenhouse",
      "score": 6
    },
    {
      "key": "plant",
      "name": "香料种植",
      "model": "tree",
      "x": -5,
      "z": -10,
      "color": "#15803d",
      "s": 1.3,
      "in": {
        "seedling": 2
      },
      "out": {
        "leaf": 3
      },
      "cd": 2.2,
      "equip": "plot",
      "score": 7
    },
    {
      "key": "dry",
      "name": "晾晒烘干",
      "model": "shelf",
      "x": 1,
      "z": -10,
      "color": "#eab308",
      "s": 1.3,
      "in": {
        "leaf": 2
      },
      "out": {
        "dried": 3
      },
      "cd": 2.4,
      "equip": "dryer",
      "score": 9
    },
    {
      "key": "grind",
      "name": "研磨加工",
      "model": "machine",
      "x": 6,
      "z": -8,
      "color": "#06b6d4",
      "s": 1.25,
      "in": {
        "dried": 2
      },
      "out": {
        "powder": 3
      },
      "cd": 2.4,
      "equip": "grinder",
      "score": 11
    },
    {
      "key": "pack",
      "name": "灌装装罐",
      "model": "cashier",
      "x": 10,
      "z": -4,
      "color": "#f43f5e",
      "s": 1.2,
      "in": {
        "powder": 2
      },
      "out": {
        "spice": 3
      },
      "cd": 2.5,
      "equip": "filler",
      "score": 13
    }
  ],
  "equipList": [
    {
      "key": "greenhouse",
      "name": "智能温室",
      "ico": "🏡",
      "cost": 150,
      "max": 4
    },
    {
      "key": "plot",
      "name": "立体种植架",
      "ico": "🌿",
      "cost": 170,
      "max": 4
    },
    {
      "key": "dryer",
      "name": "循环烘干房",
      "ico": "🌬️",
      "cost": 200,
      "max": 4
    },
    {
      "key": "grinder",
      "name": "超细研磨机",
      "ico": "⚙️",
      "cost": 240,
      "max": 3
    },
    {
      "key": "filler",
      "name": "自动灌装线",
      "ico": "🫙",
      "cost": 280,
      "max": 3
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "seed",
      "name": "育种改良",
      "ico": "🧬",
      "cost": 440,
      "desc": "幼苗产量提升",
      "yield": 0.12
    },
    {
      "key": "irrigate",
      "name": "滴灌系统",
      "ico": "💧",
      "cost": 660,
      "desc": "香料产量提升",
      "yield": 0.18,
      "req": "seed"
    },
    {
      "key": "aroma",
      "name": "锁香工艺",
      "ico": "🌡️",
      "cost": 840,
      "desc": "干香料产量提升",
      "yield": 0.2,
      "req": "irrigate"
    },
    {
      "key": "brand",
      "name": "地理标志",
      "ico": "🏅",
      "cost": 1140,
      "desc": "香料罐售价提升",
      "price": {
        "spice": 1.26
      },
      "req": "aroma"
    }
  ],
  "quota": {
    "base": 280,
    "grow": 74,
    "bonus": 115,
    "boss": 580
  },
  "maxWorkers": 3,
  "hireCost": 260,
  "workerWage": 42,
  "spoilRes": "spice",
  "hazards": 4,
  "hazardColor": "#b8c8cc",
  "decorCount": 16,
  "decorModels": [
    "tree",
    "rock",
    "mushroom",
    "lamp"
  ],
  "decorColors": [
    "#166534",
    "#15803d",
    "#a16207",
    "#22d3ee"
  ],
  "bonusModel": "coin",
  "bonusRes": null,
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "阳台香料角"
    },
    {
      "p": 2,
      "day": 4,
      "name": "社区香料园"
    },
    {
      "p": 3,
      "day": 8,
      "name": "城市香辛工坊",
      "research": "irrigate",
      "desc": "滴灌系统上线"
    },
    {
      "p": 4,
      "day": 11,
      "name": "地标香料品牌",
      "research": "brand",
      "desc": "地理标志认证"
    }
  ],
  "events": [
    {
      "text": "美食节来临，香料需求上涨",
      "priceMul": {
        "spice": 1.3
      }
    },
    {
      "text": "农业补贴到账 +¥180",
      "cash": 180
    },
    {
      "text": "连日阴雨，工人疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "名厨推荐爆火，香料收入 +45%",
      "priceMul": {
        "spice": 1.45
      }
    },
    {
      "text": "连锁超市订单收入 +¥120",
      "cash": 120
    },
    {
      "text": "设备检修支出 −¥130",
      "cash": -130
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "开园育苗",
      "ico": "🌱",
      "desc": "累计产出 10 件",
      "test": function (s, g) { return s.totalProduced>=10; }
    },
    {
      "key": "seller",
      "name": "销售能手",
      "ico": "🫙",
      "desc": "累计出货 20 单",
      "test": function (s, g) { return s.totalSold>=20; }
    },
    {
      "key": "rich",
      "name": "日营收破600",
      "ico": "💰",
      "desc": "单日营收 ≥600",
      "test": function (s, g) { return s.maxDayRev>=600; }
    },
    {
      "key": "tech",
      "name": "研发全开",
      "ico": "🔬",
      "desc": "完成全部 4 项研发",
      "test": function (s, g) { return Object.keys(s.research).length>=4; }
    },
    {
      "key": "staff",
      "name": "员工满员",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function (s, g) { return s.workers>=3; }
    },
    {
      "key": "fame",
      "name": "口碑大师",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep>=90; }
    },
    {
      "key": "brand",
      "name": "地标香料品牌",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s, g) { return s.phase>=4; }
    },
    {
      "key": "boss",
      "name": "香料帝国",
      "ico": "👑",
      "desc": "第 12 天达成终局配额",
      "test": function (s, g) { return s.day>=12&&s.today.rev>=s.quota; }
    }
  ]
});
})();
