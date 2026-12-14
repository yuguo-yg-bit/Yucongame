(function () {
  'use strict';
  /* 蜂蜜工坊大亨 3D · 立体经营模拟，摄像机随角色移动 */
  new Tycoon3D({
  "id": "honey-workshop-tycoon-3d",
  "title": "蜂蜜工坊大亨 3D",
  "en": "Honey Workshop Tycoon 3D",
  "seed": 9701,
  "world": {
    "mode": "third",
    "ground": "#6b5a1e",
    "playerColor": "#f4c95d",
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
    "cash": 2600,
    "rent": 180,
    "rep": 50
  },
  "res": [
    {
      "key": "nectar",
      "name": "花蜜",
      "ico": "🌸",
      "base": 0,
      "buy": false
    },
    {
      "key": "honey",
      "name": "原蜜",
      "ico": "🍯",
      "base": 0,
      "buy": false
    },
    {
      "key": "jar",
      "name": "罐装蜂蜜",
      "ico": "🫙",
      "base": 0,
      "buy": false
    },
    {
      "key": "gift",
      "name": "蜂蜜礼盒",
      "ico": "🎁",
      "base": 38,
      "sell": true
    }
  ],
  "startInv": {
    "nectar": 8
  },
  "stations": [
    {
      "key": "apiary",
      "name": "蜂箱养殖",
      "model": "barrel",
      "x": -9,
      "z": -9,
      "color": "#eab308",
      "s": 1.3,
      "out": {
        "nectar": 3
      },
      "cd": 2.0,
      "equip": "hive",
      "score": 6
    },
    {
      "key": "extract",
      "name": "摇蜜取浆",
      "model": "machine",
      "x": -3,
      "z": -10,
      "color": "#f59e0b",
      "s": 1.3,
      "in": {
        "nectar": 2
      },
      "out": {
        "honey": 3
      },
      "cd": 2.3,
      "equip": "extractor",
      "score": 8
    },
    {
      "key": "bottle",
      "name": "灌装封罐",
      "model": "sink",
      "x": 3,
      "z": -9,
      "color": "#06b6d4",
      "s": 1.3,
      "in": {
        "honey": 2
      },
      "out": {
        "jar": 3
      },
      "cd": 2.4,
      "equip": "filler",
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
        "jar": 2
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
      "key": "hive",
      "name": "智能蜂箱",
      "ico": "🐝",
      "cost": 150,
      "max": 4
    },
    {
      "key": "extractor",
      "name": "离心摇蜜机",
      "ico": "⚙️",
      "cost": 180,
      "max": 4
    },
    {
      "key": "filler",
      "name": "自动灌装线",
      "ico": "🫙",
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
      "key": "breed",
      "name": "优良蜂种",
      "ico": "🧬",
      "cost": 440,
      "desc": "花蜜产量提升",
      "yield": 0.12
    },
    {
      "key": "pure",
      "name": "低温浓缩",
      "ico": "❄️",
      "cost": 660,
      "desc": "原蜜产量提升",
      "yield": 0.18,
      "req": "breed"
    },
    {
      "key": "glass",
      "name": "无菌灌装",
      "ico": "🧪",
      "cost": 840,
      "desc": "罐装产量提升",
      "yield": 0.2,
      "req": "pure"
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
      "req": "glass"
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
  "hazardColor": "#f4c95d",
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
      "name": "家庭小蜂场"
    },
    {
      "p": 2,
      "day": 4,
      "name": "社区蜂蜜坊"
    },
    {
      "p": 3,
      "day": 8,
      "name": "城市蜜业",
      "research": "pure",
      "desc": "低温浓缩工艺"
    },
    {
      "p": 4,
      "day": 11,
      "name": "有机蜜品牌",
      "research": "brand",
      "desc": "有机认证落地"
    }
  ],
  "events": [
    {
      "text": "油菜花期，花蜜产量上涨",
      "priceMul": {
        "gift": 1.3
      }
    },
    {
      "text": "农业补贴到账 +¥180",
      "cash": 180
    },
    {
      "text": "蜂群骚动，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "网红蜂蜜爆火，礼盒收入 +45%",
      "priceMul": {
        "gift": 1.45
      }
    },
    {
      "text": "企业团购收入 +¥120",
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
      "name": "开箱采蜜",
      "ico": "🍯",
      "desc": "累计产出 10 件",
      "test": function (s, g) { return s.totalProduced>=10; }
    },
    {
      "key": "seller",
      "name": "销售能手",
      "ico": "🎁",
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
      "name": "有机蜜品牌",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s, g) { return s.phase>=4; }
    },
    {
      "key": "boss",
      "name": "甜蜜帝国",
      "ico": "👑",
      "desc": "第 12 天达成终局配额",
      "test": function (s, g) { return s.day>=12&&s.today.rev>=s.quota; }
    }
  ]
});
})();
