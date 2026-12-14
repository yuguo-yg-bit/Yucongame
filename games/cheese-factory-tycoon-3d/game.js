(function () {
  'use strict';
  /* 奶酪工厂大亨 3D · 立体经营模拟，摄像机随角色移动 */
  new Tycoon3D({
  "id": "cheese-factory-tycoon-3d",
  "title": "奶酪工厂大亨 3D",
  "en": "Cheese Factory Tycoon 3D",
  "seed": 44209,
  "world": {
    "mode": "third",
    "ground": "#6b5a2a",
    "playerColor": "#fde047",
    "size": 20,
    "start": [
      0,
      15
    ],
    "camDist": 6.4,
    "fogStart": 30,
    "fogEnd": 92
  },
  "ground": "#6b5a2a",
  "pc": "#fde047",
  "desc": "第二视角亲手经营立体奶酪工坊：收奶杀菌、发酵凝乳、压榨熟成与礼盒包装，12 天把家庭小作坊做成知名奶酪品牌。",
  "ov": "你是奶酪工坊主理人。摄像机随角色在立体工坊移动，走到各工位按 E 完成一道道工序，形成完整产出链；右侧面板采购鲜奶、出货、升级设备、研发工艺、雇佣员工。奶价与口碑随时波动，小心捣乱的障碍。每天达成营收配额，12 天做成行业地标！",
  "sim": {
    "days": 12,
    "dayLength": 68,
    "cash": 2600,
    "rent": 180,
    "rep": 50
  },
  "res": [
    {
      "key": "milk",
      "name": "新鲜牛乳",
      "ico": "🥛",
      "base": 0,
      "buy": false
    },
    {
      "key": "curd",
      "name": "发酵凝乳",
      "ico": "🥣",
      "base": 0,
      "buy": false
    },
    {
      "key": "cheese",
      "name": "熟成奶酪",
      "ico": "🧀",
      "base": 0,
      "buy": false
    },
    {
      "key": "gift",
      "name": "奶酪礼盒",
      "ico": "🎁",
      "base": 40,
      "sell": true
    }
  ],
  "startInv": {
    "milk": 8
  },
  "stations": [
    {
      "key": "pasteur",
      "name": "收奶杀菌",
      "model": "barrel",
      "x": -9,
      "z": -9,
      "color": "#eab308",
      "s": 1.3,
      "out": {
        "milk": 3
      },
      "cd": 2.0,
      "equip": "tank",
      "score": 6
    },
    {
      "key": "ferment",
      "name": "发酵凝乳",
      "model": "machine",
      "x": -3,
      "z": -10,
      "color": "#f59e0b",
      "s": 1.3,
      "in": {
        "milk": 2
      },
      "out": {
        "curd": 3
      },
      "cd": 2.3,
      "equip": "vat",
      "score": 8
    },
    {
      "key": "press",
      "name": "压榨熟成",
      "model": "sink",
      "x": 3,
      "z": -9,
      "color": "#06b6d4",
      "s": 1.3,
      "in": {
        "curd": 2
      },
      "out": {
        "cheese": 3
      },
      "cd": 2.4,
      "equip": "press",
      "score": 10
    },
    {
      "key": "pack",
      "name": "礼盒包装",
      "model": "counter",
      "x": 9,
      "z": -6,
      "color": "#f43f5e",
      "s": 1.2,
      "in": {
        "cheese": 2
      },
      "out": {
        "gift": 3
      },
      "cd": 2.5,
      "equip": "packer",
      "score": 12
    }
  ],
  "equipList": [
    {
      "key": "tank",
      "name": "恒温储奶罐",
      "ico": "🥛",
      "cost": 150,
      "max": 4
    },
    {
      "key": "vat",
      "name": "发酵凝乳槽",
      "ico": "🥣",
      "cost": 180,
      "max": 4
    },
    {
      "key": "press",
      "name": "液压压榨机",
      "ico": "⚙️",
      "cost": 220,
      "max": 4
    },
    {
      "key": "packer",
      "name": "礼盒包装机",
      "ico": "🎀",
      "cost": 260,
      "max": 3
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "culture",
      "name": "优良菌种",
      "ico": "🧬",
      "cost": 440,
      "desc": "牛乳产量提升",
      "yield": 0.12
    },
    {
      "key": "aging",
      "name": "窖藏熟成",
      "ico": "🕳️",
      "cost": 660,
      "desc": "凝乳产量提升",
      "yield": 0.18,
      "req": "culture"
    },
    {
      "key": "craft",
      "name": "手工压榨",
      "ico": "🧀",
      "cost": 840,
      "desc": "奶酪产量提升",
      "yield": 0.2,
      "req": "aging"
    },
    {
      "key": "brand",
      "name": "有机认证",
      "ico": "🏅",
      "cost": 1140,
      "desc": "礼盒售价提升",
      "price": {
        "gift": 1.26
      },
      "req": "craft"
    }
  ],
  "quota": {
    "base": 260,
    "grow": 70,
    "bonus": 110,
    "boss": 560
  },
  "maxWorkers": 3,
  "hireCost": 260,
  "workerWage": 42,
  "spoilRes": "gift",
  "hazards": 4,
  "hazardColor": "#fde047",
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
    "#facc15"
  ],
  "bonusModel": "coin",
  "bonusRes": null,
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "家庭小作坊"
    },
    {
      "p": 2,
      "day": 4,
      "name": "社区奶酪坊"
    },
    {
      "p": 3,
      "day": 8,
      "name": "城市乳品厂",
      "research": "aging",
      "desc": "窖藏工艺落地"
    },
    {
      "p": 4,
      "day": 11,
      "name": "有机奶酪品牌",
      "research": "brand",
      "desc": "有机认证落地"
    }
  ],
  "events": [
    {
      "text": "牧场丰产，鲜奶供应充足",
      "priceMul": {
        "gift": 1.3
      }
    },
    {
      "text": "农业补贴到账 +¥180",
      "cash": 180
    },
    {
      "text": "发酵车间温度异常，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "网红奶酪爆火，礼盒收入 +45%",
      "priceMul": {
        "gift": 1.45
      }
    },
    {
      "text": "企业团购收入 +¥120",
      "cash": 120
    },
    {
      "text": "冷链设备检修支出 −¥130",
      "cash": -130
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首批出炉",
      "ico": "🧀",
      "desc": "累计产出 10 件",
      "test": function (s, g) { return s.totalProduced>=10; }
    },
    {
      "key": "seller",
      "name": "销售能手",
      "ico": "🎁",
      "desc": "累计售出 20 单",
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
      "name": "有机品牌",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s, g) { return s.phase>=4; }
    },
    {
      "key": "boss",
      "name": "奶酪帝国",
      "ico": "👑",
      "desc": "第 12 天达成终局配额",
      "test": function (s, g) { return s.day>=12&&s.today.rev>=s.quota; }
    }
  ]
});
})();
