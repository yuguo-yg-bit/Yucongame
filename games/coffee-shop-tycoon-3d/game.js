(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "coffee-shop-tycoon-3d",
  "name": "咖啡馆大亨 3D",
  "en": "Coffee Shop Tycoon 3D",
  "icon": "☕",
  "seed": 72012,
  "world": {
    "mode": "third",
    "ground": "#2a241c",
    "playerColor": "#fde68a",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "咖啡馆大亨 3D",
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
  "desc": "第二视角亲手经营立体咖啡馆：采购豆子、烘焙研磨、冲泡出杯、手作甜点、会员礼包、口碑经营，12 天把街角小店做成全城爆火的咖啡地标。",
  "ov": "你是一家街角咖啡馆的店主。摄像机随你在第二视角立体咖啡馆移动，走到各工位按 E 逐步推进：原料仓→烘焙间→冲泡台→甜品台→会员吧，再到右侧面板采购咖啡豆与糖浆、出售精品咖啡与甜点、升级设备、研发意式浓缩与会员系统、招募店员。每天来客与预算都在变化，达成营收配额，12 天做成全城咖啡地标！",
  "res": [
    {
      "key": "bean",
      "name": "咖啡豆",
      "ico": "🫘",
      "base": 14
    },
    {
      "key": "sugar",
      "name": "糖浆",
      "ico": "🍬",
      "base": 8
    },
    {
      "key": "roast",
      "name": "烘焙豆",
      "ico": "🔥",
      "base": 0,
      "buy": false
    },
    {
      "key": "powder",
      "name": "咖啡粉",
      "ico": "☕",
      "base": 0,
      "buy": false
    },
    {
      "key": "drink",
      "name": "精品咖啡",
      "ico": "☕",
      "base": 260,
      "sell": true
    },
    {
      "key": "pastry",
      "name": "手作甜点",
      "ico": "🍰",
      "base": 180,
      "sell": true
    },
    {
      "key": "combo",
      "name": "会员礼包",
      "ico": "🎁",
      "base": 220,
      "sell": true
    }
  ],
  "startInv": {
    "bean": 20,
    "sugar": 10
  },
  "stations": [
    {
      "key": "store",
      "name": "原料仓",
      "model": "counter",
      "x": -9,
      "z": -9,
      "color": "#fde68a",
      "s": 1.25,
      "in": {
        "bean": 2
      },
      "out": {
        "roast": 3
      },
      "cd": 2.4,
      "equip": "store",
      "score": 9
    },
    {
      "key": "roast",
      "name": "烘焙间",
      "model": "oven",
      "x": -2,
      "z": -10,
      "color": "#fb923c",
      "s": 1.3,
      "in": {
        "roast": 3
      },
      "out": {
        "powder": 3
      },
      "cd": 2.6,
      "equip": "roast",
      "score": 12
    },
    {
      "key": "brew",
      "name": "冲泡台",
      "model": "sink",
      "x": 5,
      "z": -9,
      "color": "#60a5fa",
      "s": 1.3,
      "in": {
        "powder": 3
      },
      "out": {
        "drink": 3
      },
      "cd": 2.7,
      "equip": "brew",
      "score": 14
    },
    {
      "key": "bakery",
      "name": "甜品台",
      "model": "table",
      "x": 10,
      "z": -4,
      "color": "#f472b6",
      "s": 1.35,
      "in": {
        "bean": 1,
        "sugar": 2
      },
      "out": {
        "pastry": 3
      },
      "cd": 2.9,
      "equip": "bakery",
      "score": 15
    },
    {
      "key": "member",
      "name": "会员吧",
      "model": "cashier",
      "x": 10,
      "z": 4,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "drink": 2,
        "pastry": 1
      },
      "out": {
        "combo": 3
      },
      "cd": 3,
      "equip": "member",
      "score": 16,
      "reqResearch": "member"
    }
  ],
  "equipList": [
    {
      "key": "store",
      "name": "原料仓",
      "ico": "🫘",
      "cost": 200,
      "max": 4
    },
    {
      "key": "roast",
      "name": "烘焙间",
      "ico": "🔥",
      "cost": 260,
      "max": 4
    },
    {
      "key": "brew",
      "name": "冲泡台",
      "ico": "☕",
      "cost": 340,
      "max": 4
    },
    {
      "key": "bakery",
      "name": "甜品台",
      "ico": "🍰",
      "cost": 400,
      "max": 4
    },
    {
      "key": "member",
      "name": "会员吧",
      "ico": "🎁",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "espresso",
      "name": "意式浓缩",
      "ico": "☕",
      "cost": 420,
      "desc": "全线出品效率提升",
      "yield": 0.12
    },
    {
      "key": "latte",
      "name": "拿铁艺术",
      "ico": "🥛",
      "cost": 650,
      "desc": "出品效率提升",
      "req": "espresso",
      "yield": 0.14
    },
    {
      "key": "member",
      "name": "会员系统",
      "ico": "💳",
      "cost": 880,
      "desc": "解锁会员吧"
    },
    {
      "key": "chain",
      "name": "连锁品牌",
      "ico": "🌐",
      "cost": 1100,
      "desc": "咖啡与礼包售价提升",
      "req": "member",
      "price": {
        "drink": 1.25,
        "combo": 1.3
      }
    }
  ],
  "spoilRes": "roast",
  "hazardColor": "#b8a48c",
  "decorModels": [
    "chair",
    "table",
    "lamp",
    "sign"
  ],
  "decorColors": [
    "#3f8a5c",
    "#9a6b40",
    "#f4c95d",
    "#1f6b45"
  ],
  "bonusRes": "bean",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "街角咖啡摊"
    },
    {
      "p": 2,
      "day": 4,
      "name": "社区咖啡馆"
    },
    {
      "p": 3,
      "day": 8,
      "name": "城市连锁",
      "research": "latte"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城咖啡地标",
      "research": "chain",
      "desc": "咖啡地标"
    }
  ],
  "events": [
    {
      "text": "咖啡豆节，采购成本下降",
      "cash": 180
    },
    {
      "text": "设备补贴到账 +¥240",
      "cash": 240
    },
    {
      "text": "连续营业，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "甜点热销，售价 +45%",
      "priceMul": {
        "pastry": 1.45
      }
    },
    {
      "text": "回头客涌入 +¥160",
      "cash": 160
    },
    {
      "text": "水电租金上涨 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首杯咖啡",
      "ico": "☕",
      "desc": "累计完成 10 次处置",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "出杯标杆",
      "ico": "🥛",
      "desc": "累计售出 20 件成品",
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
      "name": "咖啡先锋",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "店员满员",
      "ico": "👷",
      "desc": "招募 3 名店员",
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
      "name": "咖啡大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
