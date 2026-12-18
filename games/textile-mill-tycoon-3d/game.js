(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D({
  "id": "textile-mill-tycoon-3d",
  "name": "纺织印染大亨 3D",
  "en": "Textile Mill Tycoon 3D",
  "icon": "🧵",
  "seed": 73321,
  "world": {
    "mode": "third",
    "ground": "#3a3a44",
    "playerColor": "#fcd34d",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "纺织印染大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3000,
    "rent": 190,
    "rep": 50
  },
  "quota": {
    "base": 520,
    "grow": 112,
    "bonus": 155,
    "boss": 740
  },
  "maxWorkers": 3,
  "hireCost": 280,
  "workerWage": 48,
  "equipGain": 0.34,
  "hazards": 2,
  "decorCount": 18,
  "bonusModel": "coin",
  "desc": "第二视角亲手经营立体纺织印染厂：采购原棉染料、纺纱织布、染色印花、缝制成衣，12 天把一间小作坊做成纺织印染巨头。",
  "ov": "你是纺织厂的掌柜。摄像机随你在第二视角立体厂房移动，走到各工位按 E 逐步加工：纺纱→织布→染色→印花→缝制，再到右侧面板采购原棉染料、出售成衣家纺、升级设备、研发工艺、雇请工人。市场行情每天波动，每天达成营收配额，12 天做成纺织印染巨头！",
  "res": [
    {
      "key": "cotton",
      "name": "原棉",
      "ico": "🧺",
      "base": 6
    },
    {
      "key": "dye",
      "name": "染料",
      "ico": "🎨",
      "base": 9
    },
    {
      "key": "agent",
      "name": "助剂",
      "ico": "🧪",
      "base": 7
    },
    {
      "key": "yarn",
      "name": "棉纱",
      "ico": "🧵",
      "base": 0,
      "buy": false
    },
    {
      "key": "fabric",
      "name": "坯布",
      "ico": "🧣",
      "base": 0,
      "buy": false
    },
    {
      "key": "dyed",
      "name": "色布",
      "ico": "🎽",
      "base": 0,
      "buy": false
    },
    {
      "key": "garment",
      "name": "时尚成衣",
      "ico": "👕",
      "base": 210,
      "sell": true
    },
    {
      "key": "bedding",
      "name": "精品家纺",
      "ico": "🛏️",
      "base": 400,
      "sell": true
    }
  ],
  "startInv": {
    "cotton": 12,
    "dye": 8,
    "agent": 10
  },
  "stations": [
    {
      "key": "spin",
      "name": "纺纱车间",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#f59e0b",
      "s": 1.25,
      "in": {
        "cotton": 3
      },
      "out": {
        "yarn": 3
      },
      "cd": 2.2,
      "equip": "spin",
      "score": 8
    },
    {
      "key": "weave",
      "name": "织布车间",
      "model": "table",
      "x": -3,
      "z": -10,
      "color": "#38bdf8",
      "s": 1.3,
      "in": {
        "yarn": 2
      },
      "out": {
        "fabric": 2
      },
      "cd": 2.6,
      "equip": "weave",
      "score": 11
    },
    {
      "key": "dye",
      "name": "染色车间",
      "model": "sink",
      "x": 3,
      "z": -9,
      "color": "#f472b6",
      "s": 1.25,
      "in": {
        "fabric": 2,
        "dye": 1
      },
      "out": {
        "dyed": 2
      },
      "cd": 2.5,
      "equip": "dye",
      "score": 12
    },
    {
      "key": "print",
      "name": "印花车间",
      "model": "machine",
      "x": 9,
      "z": -7,
      "color": "#a3e635",
      "s": 1.2,
      "in": {
        "dyed": 2,
        "agent": 1
      },
      "out": {
        "garment": 2
      },
      "cd": 2.8,
      "equip": "print",
      "score": 15
    },
    {
      "key": "sew",
      "name": "缝制车间",
      "model": "table",
      "x": 0,
      "z": -4,
      "color": "#c084fc",
      "s": 1.2,
      "in": {
        "dyed": 2,
        "cotton": 1
      },
      "out": {
        "bedding": 2
      },
      "cd": 3.2,
      "equip": "sew",
      "score": 18
    }
  ],
  "equipList": [
    {
      "key": "spin",
      "name": "纺纱机",
      "ico": "🌀",
      "cost": 180,
      "max": 4
    },
    {
      "key": "weave",
      "name": "织布机",
      "ico": "🧶",
      "cost": 220,
      "max": 4
    },
    {
      "key": "dye",
      "name": "染缸",
      "ico": "🫗",
      "cost": 250,
      "max": 4
    },
    {
      "key": "print",
      "name": "印花机",
      "ico": "🖨️",
      "cost": 320,
      "max": 3
    },
    {
      "key": "sew",
      "name": "缝纫线",
      "ico": "🧵",
      "cost": 370,
      "max": 3
    }
  ],
  "researchList": [
    {
      "key": "comb",
      "name": "精梳工艺",
      "ico": "🛠️",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "color",
      "name": "活性染料",
      "ico": "🎨",
      "cost": 650,
      "desc": "成衣售价提升",
      "req": "comb",
      "price": {
        "garment": 1.26
      }
    },
    {
      "key": "digital",
      "name": "数码印花",
      "ico": "🖥️",
      "cost": 870,
      "desc": "家纺售价提升",
      "req": "color",
      "price": {
        "bedding": 1.25
      }
    },
    {
      "key": "brand",
      "name": "纺织名牌",
      "ico": "🌐",
      "cost": 1120,
      "desc": "产量大幅提升",
      "req": "digital",
      "yield": 0.2
    }
  ],
  "spoilRes": "bedding",
  "hazardColor": "#8a7a6a",
  "decorModels": [
    "table",
    "crate",
    "lamp",
    "building"
  ],
  "decorColors": [
    "#6a5a3a",
    "#8a6236",
    "#f4c95d",
    "#5a6a72"
  ],
  "bonusRes": "cotton",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "家庭作坊"
    },
    {
      "p": 2,
      "day": 4,
      "name": "纺织小厂"
    },
    {
      "p": 3,
      "day": 8,
      "name": "印染工坊",
      "research": "color",
      "desc": "活性染料"
    },
    {
      "p": 4,
      "day": 11,
      "name": "纺织集团",
      "research": "brand",
      "desc": "纺织名牌"
    }
  ],
  "events": [
    {
      "text": "秋装热销，成衣 +30%",
      "priceMul": {
        "garment": 1.3
      }
    },
    {
      "text": "外贸订单订金 +¥210",
      "cash": 210
    },
    {
      "text": "染料泄漏，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "家纺展会热，家纺 +45%",
      "priceMul": {
        "bedding": 1.45
      }
    },
    {
      "text": "工艺大奖奖励 +¥150",
      "cash": 150
    },
    {
      "text": "原棉涨价，支出 −¥120",
      "cash": -120
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "开张大吉",
      "ico": "🎬",
      "desc": "累计产出 10 件",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "销售冠军",
      "ico": "🏆",
      "desc": "累计售出 20 单",
      "test": function(s,g){return s.totalSold>=20;}
    },
    {
      "key": "rich",
      "name": "日营收破千",
      "ico": "💰",
      "desc": "单日营收 ≥1000",
      "test": function(s,g){return s.maxDayRev>=1000;}
    },
    {
      "key": "tech",
      "name": "研发全开",
      "ico": "🔬",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "团队满员",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function(s,g){return s.workers>=3;}
    },
    {
      "key": "fame",
      "name": "口碑大师",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function(s,g){return g.rep>=90;}
    },
    {
      "key": "brand",
      "name": "事业巅峰",
      "ico": "🌍",
      "desc": "进入阶段 4",
      "test": function(s,g){return s.phase>=4;}
    },
    {
      "key": "boss",
      "name": "行业巨头",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=days;}
    }
  ]
});
})();
