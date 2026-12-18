(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D({
  "id": "dairy-ranch-tycoon-3d",
  "name": "奶牛牧场大亨 3D",
  "en": "Dairy Ranch Tycoon 3D",
  "icon": "🐄",
  "seed": 92002,
  "world": {
    "mode": "third",
    "ground": "#2f4230",
    "playerColor": "#fbbf24",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "奶牛牧场大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3500,
    "rent": 210,
    "rep": 50
  },
  "quota": {
    "base": 570,
    "grow": 120,
    "bonus": 165,
    "boss": 800
  },
  "maxWorkers": 3,
  "hireCost": 310,
  "workerWage": 56,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "desc": "第二视角亲手经营立体奶牛牧场：种植牧草、饲养奶牛、收集原奶、发酵酸奶、压制奶酪与黄油，12 天把小牧场做成乳业集团。",
  "ov": "你是牧场场主。摄像机随你在第二视角立体牧场移动，走到各工位按 E 逐步作业：牧草→饲养→挤奶→发酵→奶酪黄油，再到右侧面板采购草料、出售乳制品、升级设备、研发工艺、雇请工人。奶价每天波动，每天达成营收配额，12 天做成乳业集团！",
  "res": [
    {
      "key": "grass",
      "name": "牧草",
      "ico": "🌱",
      "base": 8
    },
    {
      "key": "feed",
      "name": "饲料",
      "ico": "🌾",
      "base": 13
    },
    {
      "key": "milk",
      "name": "原奶",
      "ico": "🥛",
      "base": 0,
      "buy": false
    },
    {
      "key": "yogurt",
      "name": "酸奶",
      "ico": "🥣",
      "base": 110,
      "sell": true
    },
    {
      "key": "cheese",
      "name": "奶酪",
      "ico": "🧀",
      "base": 175,
      "sell": true
    },
    {
      "key": "butter",
      "name": "黄油",
      "ico": "🧈",
      "base": 150,
      "sell": true
    }
  ],
  "startInv": {
    "grass": 18,
    "feed": 12
  },
  "stations": [
    {
      "key": "pasture",
      "name": "牧草场",
      "model": "tree",
      "x": -9,
      "z": -9,
      "color": "#4ade80",
      "s": 1.25,
      "in": {
        "feed": 1
      },
      "out": {
        "grass": 3
      },
      "cd": 2.3,
      "equip": "herd",
      "score": 8
    },
    {
      "key": "cowshed",
      "name": "奶牛舍",
      "model": "building",
      "x": -2,
      "z": -10,
      "color": "#f4e0b0",
      "s": 1.3,
      "in": {
        "grass": 2,
        "feed": 1
      },
      "out": {
        "milk": 3
      },
      "cd": 2.6,
      "equip": "herd",
      "score": 12
    },
    {
      "key": "dairy",
      "name": "酸奶车间",
      "model": "machine",
      "x": 5,
      "z": -9,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "milk": 3
      },
      "out": {
        "yogurt": 3
      },
      "cd": 2.7,
      "equip": "vat",
      "score": 14
    },
    {
      "key": "cheese",
      "name": "奶酪工坊",
      "model": "oven",
      "x": 10,
      "z": -4,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "milk": 4
      },
      "out": {
        "cheese": 2
      },
      "cd": 3.0,
      "equip": "press",
      "score": 16,
      "reqResearch": "ferment"
    },
    {
      "key": "butter",
      "name": "黄油坊",
      "model": "machine",
      "x": 3,
      "z": -2,
      "color": "#fde68a",
      "s": 1.25,
      "in": {
        "milk": 3
      },
      "out": {
        "butter": 3
      },
      "cd": 2.8,
      "equip": "churn",
      "score": 14,
      "reqResearch": "cream"
    }
  ],
  "equipList": [
    {
      "key": "herd",
      "name": "牛群",
      "ico": "🐄",
      "cost": 220,
      "max": 4
    },
    {
      "key": "vat",
      "name": "发酵罐",
      "ico": "🫙",
      "cost": 280,
      "max": 4
    },
    {
      "key": "press",
      "name": "压榨机",
      "ico": "⚙️",
      "cost": 340,
      "max": 4
    },
    {
      "key": "churn",
      "name": "搅拌机",
      "ico": "🌀",
      "cost": 360,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "breed",
      "name": "良种培育",
      "ico": "🧬",
      "cost": 440,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "ferment",
      "name": "发酵工艺",
      "ico": "🫧",
      "cost": 680,
      "desc": "产量提升",
      "req": "breed",
      "yield": 0.14
    },
    {
      "key": "cream",
      "name": "奶油分离",
      "ico": "🧈",
      "cost": 880,
      "desc": "黄油售价提升",
      "req": "ferment",
      "price": {
        "butter": 1.3
      }
    },
    {
      "key": "brand",
      "name": "有机认证",
      "ico": "🏅",
      "cost": 1120,
      "desc": "奶酪酸奶售价提升",
      "req": "cream",
      "price": {
        "cheese": 1.28,
        "yogurt": 1.2
      }
    }
  ],
  "spoilRes": "milk",
  "hazardColor": "#b8c8cc",
  "decorModels": [
    "tree",
    "pine",
    "fence",
    "barrel"
  ],
  "decorColors": [
    "#1f7a43",
    "#14663a",
    "#557361",
    "#3f7f5f"
  ],
  "bonusRes": "grass",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "家庭牧场"
    },
    {
      "p": 2,
      "day": 4,
      "name": "奶牛场"
    },
    {
      "p": 3,
      "day": 8,
      "name": "乳品工坊",
      "research": "ferment"
    },
    {
      "p": 4,
      "day": 11,
      "name": "乳业集团",
      "research": "brand",
      "desc": "有机认证"
    }
  ],
  "events": [
    {
      "text": "健康饮食潮，酸奶 +30%",
      "priceMul": {
        "yogurt": 1.3
      }
    },
    {
      "text": "订单预付款 +¥240",
      "cash": 240
    },
    {
      "text": "设备故障，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "出口订单，奶酪 +45%",
      "priceMul": {
        "cheese": 1.45
      }
    },
    {
      "text": "农业补贴 +¥160",
      "cash": 160
    },
    {
      "text": "饲料涨价，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "第一桶奶",
      "ico": "🥛",
      "desc": "累计产出 10 件",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "乳品畅销",
      "ico": "🧀",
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
      "name": "工人满员",
      "ico": "👷",
      "desc": "雇佣 3 名工人",
      "test": function(s,g){return s.workers>=3;}
    },
    {
      "key": "fame",
      "name": "口碑名企",
      "ico": "⭐",
      "desc": "口碑达到 80",
      "test": function(s,g){return g.rep>=80;}
    },
    {
      "key": "boss",
      "name": "乳业大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
