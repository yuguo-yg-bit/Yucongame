(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "stock-exchange-tycoon-3d",
  "name": "证券交易所大亨 3D",
  "en": "Stock Exchange Tycoon 3D",
  "icon": "📈",
  "seed": 71301,
  "world": {
    "mode": "third",
    "ground": "#1a2b3c",
    "playerColor": "#fbbf24",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "证券交易所大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3800,
    "rent": 230,
    "rep": 50
  },
  "quota": {
    "base": 640,
    "grow": 135,
    "bonus": 180,
    "boss": 880
  },
  "maxWorkers": 3,
  "hireCost": 340,
  "workerWage": 60,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "desc": "第二视角亲手经营立体证券交易所：搜集线索、市场调研、估值建模、策略配置、撮合交易、分红派息，12 天把小营业部做成全城瞩目的金融地标。",
  "ov": "你是证券营业部总经理。摄像机随你在第二视角立体交易大厅移动，走到各工位按 E 逐步推进：线索→调研→估值→策略→撮合成交→分红派息，再到右侧面板采购投资线索、出售成功交易与分红礼包、升级工位、研发量化分析与算法交易、招募分析师。每天行情与预算都在变化，达成营收配额，12 天做成金融地标！",
  "res": [
    {
      "key": "lead",
      "name": "投资线索",
      "ico": "📞",
      "base": 16
    },
    {
      "key": "survey",
      "name": "调研报告",
      "ico": "📋",
      "base": 0,
      "buy": false
    },
    {
      "key": "valuation",
      "name": "估值模型",
      "ico": "📊",
      "base": 0,
      "buy": false
    },
    {
      "key": "portfolio",
      "name": "投资组合",
      "ico": "💼",
      "base": 0,
      "buy": false
    },
    {
      "key": "trade",
      "name": "成功交易",
      "ico": "💰",
      "base": 280,
      "sell": true
    },
    {
      "key": "dividend",
      "name": "分红礼包",
      "ico": "🎁",
      "base": 220,
      "sell": true
    }
  ],
  "startInv": {
    "lead": 20
  },
  "stations": [
    {
      "key": "front",
      "name": "调研台",
      "model": "table",
      "x": -9,
      "z": -9,
      "color": "#fbbf24",
      "s": 1.25,
      "in": {
        "lead": 2
      },
      "out": {
        "survey": 3
      },
      "cd": 2.4,
      "equip": "front",
      "score": 9
    },
    {
      "key": "val",
      "name": "估值室",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#60a5fa",
      "s": 1.3,
      "in": {
        "survey": 3
      },
      "out": {
        "valuation": 3
      },
      "cd": 2.6,
      "equip": "val",
      "score": 12
    },
    {
      "key": "strategy",
      "name": "策略部",
      "model": "counter",
      "x": 5,
      "z": -9,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "valuation": 3
      },
      "out": {
        "portfolio": 3
      },
      "cd": 2.7,
      "equip": "strategy",
      "score": 14
    },
    {
      "key": "floor",
      "name": "交易大厅",
      "model": "cashier",
      "x": 10,
      "z": -4,
      "color": "#34d399",
      "s": 1.35,
      "in": {
        "portfolio": 3
      },
      "out": {
        "trade": 3
      },
      "cd": 3,
      "equip": "floor",
      "score": 16
    },
    {
      "key": "wealth",
      "name": "财富管理",
      "model": "building",
      "x": 10,
      "z": 4,
      "color": "#c084fc",
      "s": 1.3,
      "in": {
        "trade": 2
      },
      "out": {
        "dividend": 3
      },
      "cd": 3,
      "equip": "wealth",
      "score": 16,
      "reqResearch": "wealth"
    }
  ],
  "equipList": [
    {
      "key": "front",
      "name": "调研台",
      "ico": "📞",
      "cost": 200,
      "max": 4
    },
    {
      "key": "val",
      "name": "估值室",
      "ico": "📊",
      "cost": 260,
      "max": 4
    },
    {
      "key": "strategy",
      "name": "策略部",
      "ico": "💼",
      "cost": 340,
      "max": 4
    },
    {
      "key": "floor",
      "name": "交易大厅",
      "ico": "💰",
      "cost": 400,
      "max": 4
    },
    {
      "key": "wealth",
      "name": "财富管理",
      "ico": "🎁",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "quant",
      "name": "量化分析",
      "ico": "📈",
      "cost": 420,
      "desc": "全线撮合效率提升",
      "yield": 0.12
    },
    {
      "key": "algo",
      "name": "算法交易",
      "ico": "🤖",
      "cost": 650,
      "desc": "撮合效率提升",
      "req": "quant",
      "yield": 0.14
    },
    {
      "key": "wealth",
      "name": "财富管理",
      "ico": "💎",
      "cost": 880,
      "desc": "解锁财富管理部",
      "req": "algo"
    },
    {
      "key": "global",
      "name": "全球市场",
      "ico": "🌐",
      "cost": 1100,
      "desc": "交易与分红售价提升",
      "req": "wealth",
      "price": {
        "trade": 1.25,
        "dividend": 1.3
      }
    }
  ],
  "spoilRes": "survey",
  "hazardColor": "#8fa5bd",
  "decorModels": [
    "building",
    "lamp",
    "sign",
    "crate"
  ],
  "decorColors": [
    "#2b4a66",
    "#3a5a78",
    "#1f3a54",
    "#5a4a3a"
  ],
  "bonusRes": "lead",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区证券营业部"
    },
    {
      "p": 2,
      "day": 4,
      "name": "城市证券中心"
    },
    {
      "p": 3,
      "day": 8,
      "name": "区域交易所",
      "research": "algo"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城金融地标",
      "research": "global",
      "desc": "资本枢纽"
    }
  ],
  "events": [
    {
      "text": " 牛市来临，交易佣金 +30%",
      "priceMul": {
        "trade": 1.3
      }
    },
    {
      "text": " 金融扶持拨款 +¥240",
      "cash": 240
    },
    {
      "text": " 连续盯盘，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": " 分红礼包热销，售价 +45%",
      "priceMul": {
        "dividend": 1.45
      }
    },
    {
      "text": " 新客户注资 +¥160",
      "cash": 160
    },
    {
      "text": " 行情回调，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首单告捷",
      "ico": "📈",
      "desc": "累计完成 10 次处置",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "成交标杆",
      "ico": "💰",
      "desc": "累计成交 20 单",
      "test": function(s,g){return s.totalSold>=20;}
    },
    {
      "key": "rich",
      "name": "单日营收破千",
      "ico": "💎",
      "desc": "单日营收 ≥1000",
      "test": function(s,g){return s.maxDayRev>=1000;}
    },
    {
      "key": "tech",
      "name": "量化先锋",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "分析师满员",
      "ico": "👷",
      "desc": "招募 3 名分析师",
      "test": function(s,g){return s.workers>=3;}
    },
    {
      "key": "fame",
      "name": "金牌口碑",
      "ico": "⭐",
      "desc": "口碑达到 80",
      "test": function(s,g){return g.rep>=80;}
    },
    {
      "key": "boss",
      "name": "金融大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
