(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D({
  "id": "logging-camp-tycoon-3d",
  "name": "伐木林场大亨 3D",
  "en": "Logging Camp Tycoon 3D",
  "icon": "🪵",
  "seed": 91001,
  "world": {
    "mode": "third",
    "ground": "#263a24",
    "playerColor": "#fbbf24",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "伐木林场大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3400,
    "rent": 200,
    "rep": 50
  },
  "quota": {
    "base": 560,
    "grow": 118,
    "bonus": 160,
    "boss": 780
  },
  "maxWorkers": 3,
  "hireCost": 300,
  "workerWage": 54,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "desc": "第二视角亲手经营立体伐木林场：采伐原木、锯木制材、烘干成板、打造家具，出售木板与家具，12 天把小林场做成家居集团。",
  "ov": "你是林场场主。摄像机随你在第二视角立体林场移动，走到各工位按 E 逐步作业：伐木→锯材→烘干→家具制造，再到右侧面板采购燃料、出售木板家具、升级设备、研发工艺、雇请工人。木价每天波动，每天达成营收配额，12 天做成家居集团！",
  "res": [
    {
      "key": "fuel",
      "name": "燃料",
      "ico": "⛽",
      "base": 12
    },
    {
      "key": "log",
      "name": "原木",
      "ico": "🪵",
      "base": 0,
      "buy": false
    },
    {
      "key": "timber",
      "name": "锯材",
      "ico": "🪚",
      "base": 0,
      "buy": false
    },
    {
      "key": "board",
      "name": "木板",
      "ico": "📏",
      "base": 120,
      "sell": true
    },
    {
      "key": "furniture",
      "name": "家具",
      "ico": "🛋️",
      "base": 190,
      "sell": true
    }
  ],
  "startInv": {
    "fuel": 20
  },
  "stations": [
    {
      "key": "felling",
      "name": "采伐场",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#f97316",
      "s": 1.25,
      "in": {
        "fuel": 2
      },
      "out": {
        "log": 3
      },
      "cd": 2.4,
      "equip": "saw",
      "score": 9
    },
    {
      "key": "sawmill",
      "name": "锯木厂",
      "model": "building",
      "x": -2,
      "z": -10,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "log": 3
      },
      "out": {
        "timber": 3
      },
      "cd": 2.6,
      "equip": "mill",
      "score": 12
    },
    {
      "key": "kiln",
      "name": "烘干窑",
      "model": "oven",
      "x": 5,
      "z": -9,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "timber": 2,
        "fuel": 1
      },
      "out": {
        "board": 3
      },
      "cd": 2.7,
      "equip": "kiln",
      "score": 14
    },
    {
      "key": "factory",
      "name": "家具厂",
      "model": "building",
      "x": 10,
      "z": -4,
      "color": "#38bdf8",
      "s": 1.3,
      "in": {
        "board": 2
      },
      "out": {
        "furniture": 3
      },
      "cd": 3.0,
      "equip": "shop",
      "score": 15,
      "reqResearch": "design"
    }
  ],
  "equipList": [
    {
      "key": "saw",
      "name": "电锯",
      "ico": "🪚",
      "cost": 200,
      "max": 4
    },
    {
      "key": "mill",
      "name": "锯木机",
      "ico": "⚙️",
      "cost": 260,
      "max": 4
    },
    {
      "key": "kiln",
      "name": "烘干窑",
      "ico": "🔥",
      "cost": 320,
      "max": 4
    },
    {
      "key": "shop",
      "name": "木工坊",
      "ico": "🏭",
      "cost": 400,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "dry",
      "name": "快速烘干",
      "ico": "💨",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "sawtech",
      "name": "精密锯切",
      "ico": "📐",
      "cost": 650,
      "desc": "产量提升",
      "req": "dry",
      "yield": 0.14
    },
    {
      "key": "design",
      "name": "家具设计",
      "ico": "🛋️",
      "cost": 880,
      "desc": "家具售价提升",
      "req": "sawtech",
      "price": {
        "furniture": 1.28
      }
    },
    {
      "key": "eco",
      "name": "生态认证",
      "ico": "🌿",
      "cost": 1100,
      "desc": "木板售价提升",
      "req": "design",
      "price": {
        "board": 1.25
      }
    }
  ],
  "spoilRes": "log",
  "hazardColor": "#b8c8cc",
  "decorModels": [
    "tree",
    "pine",
    "rock",
    "crate"
  ],
  "decorColors": [
    "#1f7a43",
    "#14663a",
    "#5f6f66",
    "#8a6236"
  ],
  "bonusRes": "fuel",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "小林场"
    },
    {
      "p": 2,
      "day": 4,
      "name": "锯木厂"
    },
    {
      "p": 3,
      "day": 8,
      "name": "木材工坊",
      "research": "sawtech"
    },
    {
      "p": 4,
      "day": 11,
      "name": "家居集团",
      "research": "eco",
      "desc": "生态认证"
    }
  ],
  "events": [
    {
      "text": "装修旺季，木板 +30%",
      "priceMul": {
        "board": 1.3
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
      "text": "家具出口订单，家具 +45%",
      "priceMul": {
        "furniture": 1.45
      }
    },
    {
      "text": "林业补贴 +¥160",
      "cash": 160
    },
    {
      "text": "燃料涨价，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首根原木",
      "ico": "🪵",
      "desc": "累计产出 10 件",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "木板畅销",
      "ico": "📏",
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
      "name": "伐木大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
