(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "bowling-alley-tycoon-3d",
  "name": "保龄球馆大亨 3D",
  "en": "Bowling Alley Tycoon 3D",
  "icon": "🎳",
  "seed": 81302,
  "world": {
    "mode": "third",
    "ground": "#2a2438",
    "playerColor": "#f472b6",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "保龄球馆大亨 3D",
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
  "desc": "第二视角亲手经营立体保龄球馆：接待预约、安排球道、教练指导、餐饮配套、计分结算、派对套餐，12 天把小球馆做成全城爆火的娱乐地标。",
  "ov": "你是保龄球馆老板。摄像机随你在第二视角立体球馆移动，走到各工位按 E 逐步推进：预约→排道→指导→餐饮→计分完赛→派对套餐，再到右侧面板采购预约单、出售完赛场次与派对套餐、升级工位、研发保龄教程与 LED 球道、招募教练。每天客流与预算都在变化，达成营收配额，12 天做成娱乐地标！",
  "res": [
    {
      "key": "booking",
      "name": "预约单",
      "ico": "📅",
      "base": 16
    },
    {
      "key": "lane",
      "name": "空场安排",
      "ico": "📋",
      "base": 0,
      "buy": false
    },
    {
      "key": "service",
      "name": "球道服务",
      "ico": "🎳",
      "base": 0,
      "buy": false
    },
    {
      "key": "snack",
      "name": "餐饮配套",
      "ico": "🍿",
      "base": 0,
      "buy": false
    },
    {
      "key": "game",
      "name": "完赛场次",
      "ico": "🏆",
      "base": 270,
      "sell": true
    },
    {
      "key": "party",
      "name": "派对套餐",
      "ico": "🎉",
      "base": 210,
      "sell": true
    }
  ],
  "startInv": {
    "booking": 20
  },
  "stations": [
    {
      "key": "front",
      "name": "前台接待",
      "model": "counter",
      "x": -9,
      "z": -9,
      "color": "#f472b6",
      "s": 1.25,
      "in": {
        "booking": 2
      },
      "out": {
        "lane": 3
      },
      "cd": 2.4,
      "equip": "front",
      "score": 9
    },
    {
      "key": "lanes",
      "name": "球道区",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#60a5fa",
      "s": 1.3,
      "in": {
        "lane": 3
      },
      "out": {
        "service": 3
      },
      "cd": 2.6,
      "equip": "lanes",
      "score": 12
    },
    {
      "key": "coach",
      "name": "教练指导",
      "model": "table",
      "x": 5,
      "z": -9,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "service": 3
      },
      "out": {
        "snack": 3
      },
      "cd": 2.7,
      "equip": "coach",
      "score": 14
    },
    {
      "key": "score",
      "name": "计分台",
      "model": "cashier",
      "x": 10,
      "z": -4,
      "color": "#34d399",
      "s": 1.35,
      "in": {
        "snack": 3
      },
      "out": {
        "game": 3
      },
      "cd": 3,
      "equip": "score",
      "score": 16
    },
    {
      "key": "party",
      "name": "派对厅",
      "model": "building",
      "x": 10,
      "z": 4,
      "color": "#c084fc",
      "s": 1.3,
      "in": {
        "game": 2
      },
      "out": {
        "party": 3
      },
      "cd": 3,
      "equip": "party",
      "score": 16,
      "reqResearch": "party"
    }
  ],
  "equipList": [
    {
      "key": "front",
      "name": "前台接待",
      "ico": "📅",
      "cost": 200,
      "max": 4
    },
    {
      "key": "lanes",
      "name": "球道区",
      "ico": "🎳",
      "cost": 260,
      "max": 4
    },
    {
      "key": "coach",
      "name": "教练指导",
      "ico": "🎯",
      "cost": 340,
      "max": 4
    },
    {
      "key": "score",
      "name": "计分台",
      "ico": "🏆",
      "cost": 400,
      "max": 4
    },
    {
      "key": "party",
      "name": "派对厅",
      "ico": "🎉",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "teach",
      "name": "保龄教程",
      "ico": "📖",
      "cost": 420,
      "desc": "全线服务效率提升",
      "yield": 0.12
    },
    {
      "key": "led",
      "name": "LED 球道",
      "ico": "💡",
      "cost": 650,
      "desc": "服务效率提升",
      "req": "teach",
      "yield": 0.14
    },
    {
      "key": "party",
      "name": "派对厅",
      "ico": "🎉",
      "cost": 880,
      "desc": "解锁派对厅",
      "req": "led"
    },
    {
      "key": "league",
      "name": "联赛运营",
      "ico": "🏅",
      "cost": 1100,
      "desc": "场次与派对售价提升",
      "req": "party",
      "price": {
        "game": 1.25,
        "party": 1.3
      }
    }
  ],
  "spoilRes": "lane",
  "hazardColor": "#b8a8c8",
  "decorModels": [
    "chair",
    "lamp",
    "machine",
    "barrel"
  ],
  "decorColors": [
    "#4a3a5a",
    "#5a4a6a",
    "#3a3a52",
    "#6a4a5a"
  ],
  "bonusRes": "booking",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区保龄球馆"
    },
    {
      "p": 2,
      "day": 4,
      "name": "城市保龄中心"
    },
    {
      "p": 3,
      "day": 8,
      "name": "区域联赛场馆",
      "research": "led"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城娱乐地标",
      "research": "league",
      "desc": "欢乐殿堂"
    }
  ],
  "events": [
    {
      "text": " 周末高峰，场次收费 +30%",
      "priceMul": {
        "game": 1.3
      }
    },
    {
      "text": " 文体专项资金 +¥240",
      "cash": 240
    },
    {
      "text": " 连续经营，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": " 派对套餐热销，售价 +45%",
      "priceMul": {
        "party": 1.45
      }
    },
    {
      "text": " 会员充值 +¥160",
      "cash": 160
    },
    {
      "text": " 设备维修，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首场告捷",
      "ico": "🎳",
      "desc": "累计完成 10 次处置",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "服务标杆",
      "ico": "🏆",
      "desc": "累计完赛 20 单",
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
      "name": "娱乐先锋",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "教练满员",
      "ico": "👷",
      "desc": "招募 3 名教练",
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
      "name": "娱乐大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
