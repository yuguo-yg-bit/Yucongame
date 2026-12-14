(function () {
  'use strict';
  /* 光伏农场大亨 3D · 立体经营模拟，摄像机随角色移动 */
  new Tycoon3D({
  "id": "solar-farm-tycoon-3d",
  "title": "光伏农场大亨 3D",
  "en": "Solar Farm Tycoon 3D",
  "seed": 33101,
  "world": {
    "mode": "third",
    "ground": "#2f5a4a",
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
  "ground": "#2f5a4a",
  "pc": "#f4c95d",
  "desc": "第二视角亲手经营立体光伏农场：硅砂提纯、拉棒切片、电池封装与清洁售电，12 天把小型光伏场做成城市绿色电站。",
  "ov": "你是电站站长。摄像机随角色在立体光伏农场移动，走到各工位按 E 完成一道道工序，形成完整产出链；右侧面板采购原料、售电、升级设备、研发工艺、雇佣员工。电价与口碑随时波动，小心捣乱的障碍。每天达成营收配额，12 天做成绿色能源地标！",
  "sim": {
    "days": 12,
    "dayLength": 68,
    "cash": 2800,
    "rent": 190,
    "rep": 50
  },
  "res": [
    {
      "key": "sand",
      "name": "高纯硅砂",
      "ico": "⛏️",
      "base": 0,
      "buy": false
    },
    {
      "key": "wafer",
      "name": "单晶硅片",
      "ico": "🔲",
      "base": 0,
      "buy": false
    },
    {
      "key": "cell",
      "name": "光伏电池片",
      "ico": "🔷",
      "base": 0,
      "buy": false
    },
    {
      "key": "power",
      "name": "清洁电力",
      "ico": "⚡",
      "base": 34,
      "sell": true
    }
  ],
  "startInv": {
    "sand": 8
  },
  "stations": [
    {
      "key": "purify",
      "name": "硅砂提纯",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#eab308",
      "s": 1.3,
      "out": {
        "sand": 3
      },
      "cd": 2.0,
      "equip": "furnace",
      "score": 6
    },
    {
      "key": "slice",
      "name": "拉棒切片",
      "model": "sink",
      "x": -3,
      "z": -10,
      "color": "#06b6d4",
      "s": 1.3,
      "in": {
        "sand": 2
      },
      "out": {
        "wafer": 3
      },
      "cd": 2.3,
      "equip": "cutter",
      "score": 8
    },
    {
      "key": "cell",
      "name": "电池封装",
      "model": "counter",
      "x": 3,
      "z": -9,
      "color": "#3b82f6",
      "s": 1.3,
      "in": {
        "wafer": 2
      },
      "out": {
        "cell": 3
      },
      "cd": 2.4,
      "equip": "cellmaker",
      "score": 10
    },
    {
      "key": "plant",
      "name": "并网售电",
      "model": "building",
      "x": 9,
      "z": -6,
      "color": "#22c55e",
      "s": 1.15,
      "in": {
        "cell": 2
      },
      "out": {
        "power": 3
      },
      "cd": 2.5,
      "equip": "grid",
      "score": 12
    }
  ],
  "equipList": [
    {
      "key": "furnace",
      "name": "提纯熔炉",
      "ico": "🔥",
      "cost": 150,
      "max": 4
    },
    {
      "key": "cutter",
      "name": "金刚线切片机",
      "ico": "⚙️",
      "cost": 180,
      "max": 4
    },
    {
      "key": "cellmaker",
      "name": "电池封装线",
      "ico": "🔷",
      "cost": 220,
      "max": 4
    },
    {
      "key": "grid",
      "name": "智能并网柜",
      "ico": "🔌",
      "cost": 260,
      "max": 3
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "pure",
      "name": "高纯提纯",
      "ico": "🧪",
      "cost": 440,
      "desc": "硅砂产量提升",
      "yield": 0.12
    },
    {
      "key": "mono",
      "name": "单晶拉棒",
      "ico": "🧬",
      "cost": 660,
      "desc": "硅片产量提升",
      "yield": 0.18,
      "req": "pure"
    },
    {
      "key": "celltech",
      "name": "PERC 电池",
      "ico": "⚡",
      "cost": 840,
      "desc": "电池片产量提升",
      "yield": 0.2,
      "req": "mono"
    },
    {
      "key": "green",
      "name": "绿电认证",
      "ico": "🏅",
      "cost": 1140,
      "desc": "售电价格提升",
      "price": {
        "power": 1.26
      },
      "req": "celltech"
    }
  ],
  "quota": {
    "base": 280,
    "grow": 75,
    "bonus": 115,
    "boss": 580
  },
  "maxWorkers": 3,
  "hireCost": 260,
  "workerWage": 42,
  "spoilRes": "power",
  "hazards": 4,
  "hazardColor": "#f4c95d",
  "decorCount": 16,
  "decorModels": [
    "machine",
    "tree",
    "rock",
    "lamp"
  ],
  "decorColors": [
    "#1e3a8a",
    "#166534",
    "#5f6f66",
    "#facc15"
  ],
  "bonusModel": "coin",
  "bonusRes": null,
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区小光伏"
    },
    {
      "p": 2,
      "day": 4,
      "name": "园区示范站"
    },
    {
      "p": 3,
      "day": 8,
      "name": "城市绿色电站",
      "research": "mono",
      "desc": "单晶工艺落地"
    },
    {
      "p": 4,
      "day": 11,
      "name": "绿电品牌",
      "research": "green",
      "desc": "绿电认证落地"
    }
  ],
  "events": [
    {
      "text": "日照充足，清洁电力售价上涨",
      "priceMul": {
        "power": 1.3
      }
    },
    {
      "text": "绿色补贴到账 +¥180",
      "cash": 180
    },
    {
      "text": "沙尘天气，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "并网政策利好，售电收入 +45%",
      "priceMul": {
        "power": 1.45
      }
    },
    {
      "text": "企业绿电团购 +¥120",
      "cash": 120
    },
    {
      "text": "逆变器检修支出 −¥130",
      "cash": -130
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "并网发电",
      "ico": "⚡",
      "desc": "累计产出 10 件",
      "test": function (s, g) { return s.totalProduced>=10; }
    },
    {
      "key": "seller",
      "name": "售电能手",
      "ico": "🔌",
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
      "name": "绿电品牌",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s, g) { return s.phase>=4; }
    },
    {
      "key": "boss",
      "name": "绿色帝国",
      "ico": "👑",
      "desc": "第 12 天达成终局配额",
      "test": function (s, g) { return s.day>=12&&s.today.rev>=s.quota; }
    }
  ]
});
})();
