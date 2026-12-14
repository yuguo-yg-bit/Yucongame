(function () {
  'use strict';
  /* 啤酒工坊大亨 3D · 立体经营模拟，摄像机随角色移动 */
  new Tycoon3D({
  "id": "brewery-tycoon-3d",
  "title": "啤酒工坊大亨 3D",
  "en": "Brewery Tycoon 3D",
  "seed": 44101,
  "world": {
    "mode": "third",
    "ground": "#6b5a3a",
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
  "ground": "#6b5a3a",
  "pc": "#f4c95d",
  "desc": "第二视角亲手经营立体精酿啤酒工坊：脱粒备麦、发芽焙烤、糖化熬煮与发酵灌装，12 天把社区小酒坊做成城市精酿品牌。",
  "ov": "你是酿酒师。摄像机随角色在立体啤酒工坊移动，走到各工位按 E 完成一道道工序：大麦脱粒→麦芽焙烤→糖化制汁→发酵灌装，再到右侧面板出售鲜啤、升级设备、研发工艺、雇佣员工。麦价与口碑随时波动，小心捣乱的障碍。每天达成营收配额，12 天做成精酿品牌！",
  "sim": {
    "days": 12,
    "dayLength": 68,
    "cash": 2800,
    "rent": 190,
    "rep": 50
  },
  "res": [
    {
      "key": "barley",
      "name": "大麦",
      "ico": "🌾",
      "base": 0,
      "buy": false
    },
    {
      "key": "malt",
      "name": "麦芽",
      "ico": "🌱",
      "base": 0,
      "buy": false
    },
    {
      "key": "wort",
      "name": "麦汁",
      "ico": "🫗",
      "base": 0,
      "buy": false
    },
    {
      "key": "beer",
      "name": "鲜啤",
      "ico": "🍺",
      "base": 36,
      "sell": true
    }
  ],
  "startInv": {
    "barley": 8
  },
  "stations": [
    {
      "key": "thresh",
      "name": "脱粒备麦",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#eab308",
      "s": 1.3,
      "out": {
        "barley": 3
      },
      "cd": 2.0,
      "equip": "thresher",
      "score": 6
    },
    {
      "key": "kiln",
      "name": "发芽焙烤",
      "model": "oven",
      "x": -3,
      "z": -10,
      "color": "#d97706",
      "s": 1.3,
      "in": {
        "barley": 2
      },
      "out": {
        "malt": 3
      },
      "cd": 2.2,
      "equip": "kiln",
      "score": 8
    },
    {
      "key": "mash",
      "name": "糖化熬煮",
      "model": "sink",
      "x": 3,
      "z": -9,
      "color": "#06b6d4",
      "s": 1.3,
      "in": {
        "malt": 2
      },
      "out": {
        "wort": 3
      },
      "cd": 2.4,
      "equip": "tun",
      "score": 10
    },
    {
      "key": "ferment",
      "name": "发酵灌装",
      "model": "barrel",
      "x": 9,
      "z": -6,
      "color": "#22c55e",
      "s": 1.3,
      "in": {
        "wort": 2
      },
      "out": {
        "beer": 3
      },
      "cd": 2.6,
      "equip": "fermenter",
      "score": 12
    }
  ],
  "equipList": [
    {
      "key": "thresher",
      "name": "脱粒机",
      "ico": "⚙️",
      "cost": 150,
      "max": 4
    },
    {
      "key": "kiln",
      "name": "焙烤炉",
      "ico": "🔥",
      "cost": 180,
      "max": 4
    },
    {
      "key": "tun",
      "name": "糖化锅",
      "ico": "🍲",
      "cost": 220,
      "max": 4
    },
    {
      "key": "fermenter",
      "name": "发酵罐",
      "ico": "🛢️",
      "cost": 260,
      "max": 3
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "enzyme",
      "name": "酶制剂",
      "ico": "🧪",
      "cost": 440,
      "desc": "大麦产量提升",
      "yield": 0.12
    },
    {
      "key": "yeast",
      "name": "优选酵母",
      "ico": "🧬",
      "cost": 660,
      "desc": "麦汁产量提升",
      "req": "enzyme",
      "yield": 0.18
    },
    {
      "key": "cold",
      "name": "冷酿工艺",
      "ico": "❄️",
      "cost": 840,
      "desc": "鲜啤产量提升",
      "req": "yeast",
      "yield": 0.2
    },
    {
      "key": "craft",
      "name": "精酿认证",
      "ico": "🏅",
      "cost": 1140,
      "desc": "鲜啤售价提升",
      "price": {
        "beer": 1.26
      },
      "req": "cold"
    }
  ],
  "quota": {
    "base": 260,
    "grow": 70,
    "bonus": 110,
    "boss": 540
  },
  "maxWorkers": 3,
  "hireCost": 260,
  "workerWage": 42,
  "spoilRes": "beer",
  "hazards": 4,
  "hazardColor": "#f4c95d",
  "decorCount": 16,
  "decorModels": [
    "barrel",
    "machine",
    "crate",
    "lamp"
  ],
  "decorColors": [
    "#8a6236",
    "#427a5c",
    "#8a6236",
    "#f4c95d"
  ],
  "bonusModel": "coin",
  "bonusRes": null,
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区小酒坊"
    },
    {
      "p": 2,
      "day": 4,
      "name": "精酿工坊"
    },
    {
      "p": 3,
      "day": 8,
      "name": "城市酒厂",
      "research": "yeast",
      "desc": "优选酵母落地"
    },
    {
      "p": 4,
      "day": 11,
      "name": "精酿品牌",
      "research": "craft",
      "desc": "精酿认证落地"
    }
  ],
  "events": [
    {
      "text": "秋收丰收，大麦出麦芽提升",
      "priceMul": {
        "beer": 1.3
      }
    },
    {
      "text": "啤酒节订单到账 +¥180",
      "cash": 180
    },
    {
      "text": "连日高温，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "精酿展销，鲜啤售价 +45%",
      "priceMul": {
        "beer": 1.45
      }
    },
    {
      "text": "餐饮团购 +¥120",
      "cash": 120
    },
    {
      "text": "发酵罐检修支出 −¥130",
      "cash": -130
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "开酿大吉",
      "ico": "🍺",
      "desc": "累计产出 10 件",
      "test": function (s, g) { return s.totalProduced>=10; }
    },
    {
      "key": "seller",
      "name": "售酒能手",
      "ico": "🍻",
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
      "name": "精酿品牌",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s, g) { return s.phase>=4; }
    },
    {
      "key": "boss",
      "name": "啤酒帝国",
      "ico": "👑",
      "desc": "第 12 天达成终局配额",
      "test": function (s, g) { return s.day>=12&&s.today.rev>=s.quota; }
    }
  ]
});
})();
