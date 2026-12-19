(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D({
  "id": "cement-plant-tycoon-3d",
  "name": "水泥厂大亨 3D",
  "en": "Cement Plant Tycoon 3D",
  "icon": "🏗️",
  "seed": 93001,
  "world": {
    "mode": "third",
    "ground": "#3a3a34",
    "playerColor": "#fbbf24",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "水泥厂大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3600,
    "rent": 220,
    "rep": 50
  },
  "quota": {
    "base": 600,
    "grow": 125,
    "bonus": 170,
    "boss": 820
  },
  "maxWorkers": 3,
  "hireCost": 320,
  "workerWage": 58,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "desc": "第二视角亲手经营立体水泥厂：开采石灰石、破碎生料、回转窑煅烧成熟料、粉磨装袋，出售散装与袋装水泥，12 天把小厂做成建材集团。",
  "ov": "你是水泥厂厂长。摄像机随你在第二视角立体厂区移动，走到各工位按 E 逐步作业：采石→破碎→煅烧→粉磨→装袋，再到右侧面板采购燃料、出售水泥、升级设备、研发工艺、雇请工人。水泥价格每天波动，每天达成营收配额，12 天做成建材集团！",
  "res": [
    {
      "key": "fuel",
      "name": "燃料",
      "ico": "⛽",
      "base": 12
    },
    {
      "key": "limestone",
      "name": "石灰石",
      "ico": "🪨",
      "base": 0,
      "buy": false
    },
    {
      "key": "meal",
      "name": "生料",
      "ico": "🥣",
      "base": 0,
      "buy": false
    },
    {
      "key": "clinker",
      "name": "熟料",
      "ico": "🔵",
      "base": 0,
      "buy": false
    },
    {
      "key": "cement",
      "name": "散装水泥",
      "ico": "⚪",
      "base": 125,
      "sell": true
    },
    {
      "key": "bagged",
      "name": "袋装水泥",
      "ico": "📦",
      "base": 195,
      "sell": true
    }
  ],
  "startInv": {
    "fuel": 20
  },
  "stations": [
    {
      "key": "quarry",
      "name": "采石场",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#94a3b8",
      "s": 1.25,
      "in": {
        "fuel": 2
      },
      "out": {
        "limestone": 3
      },
      "cd": 2.4,
      "equip": "drill",
      "score": 9
    },
    {
      "key": "crusher",
      "name": "破碎机",
      "model": "building",
      "x": -2,
      "z": -10,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "limestone": 3
      },
      "out": {
        "meal": 3
      },
      "cd": 2.6,
      "equip": "crusher",
      "score": 12
    },
    {
      "key": "kiln",
      "name": "回转窑",
      "model": "oven",
      "x": 5,
      "z": -9,
      "color": "#fb923c",
      "s": 1.3,
      "in": {
        "meal": 3,
        "fuel": 2
      },
      "out": {
        "clinker": 3
      },
      "cd": 2.7,
      "equip": "kiln",
      "score": 14
    },
    {
      "key": "mill",
      "name": "水泥磨",
      "model": "machine",
      "x": 10,
      "z": -4,
      "color": "#38bdf8",
      "s": 1.3,
      "in": {
        "clinker": 3
      },
      "out": {
        "cement": 3
      },
      "cd": 2.7,
      "equip": "mill",
      "score": 14
    },
    {
      "key": "packing",
      "name": "包装线",
      "model": "building",
      "x": 10,
      "z": 4,
      "color": "#f472b6",
      "s": 1.3,
      "in": {
        "cement": 2
      },
      "out": {
        "bagged": 3
      },
      "cd": 3.0,
      "equip": "pack",
      "score": 16,
      "reqResearch": "packtech"
    }
  ],
  "equipList": [
    {
      "key": "drill",
      "name": "凿岩机",
      "ico": "⛏️",
      "cost": 200,
      "max": 4
    },
    {
      "key": "crusher",
      "name": "破碎机",
      "ico": "⚙️",
      "cost": 260,
      "max": 4
    },
    {
      "key": "kiln",
      "name": "回转窑",
      "ico": "🔥",
      "cost": 340,
      "max": 4
    },
    {
      "key": "mill",
      "name": "球磨机",
      "ico": "🌀",
      "cost": 400,
      "max": 4
    },
    {
      "key": "pack",
      "name": "包装机",
      "ico": "📦",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "dry",
      "name": "干法工艺",
      "ico": "💨",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "grind",
      "name": "高效粉磨",
      "ico": "⚙️",
      "cost": 650,
      "desc": "产量提升",
      "req": "dry",
      "yield": 0.14
    },
    {
      "key": "packtech",
      "name": "自动包装",
      "ico": "📦",
      "cost": 880,
      "desc": "解锁袋装水泥工位",
      "req": "grind"
    },
    {
      "key": "eco",
      "name": "绿色建材",
      "ico": "🌿",
      "cost": 1100,
      "desc": "水泥售价提升",
      "req": "packtech",
      "price": {
        "cement": 1.25,
        "bagged": 1.3
      }
    }
  ],
  "spoilRes": "limestone",
  "hazardColor": "#b8c8cc",
  "decorModels": [
    "rock",
    "crate",
    "barrel",
    "machine"
  ],
  "decorColors": [
    "#6b7280",
    "#8a6236",
    "#a16207",
    "#64748b"
  ],
  "bonusRes": "fuel",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "小石料场"
    },
    {
      "p": 2,
      "day": 4,
      "name": "破碎生产线"
    },
    {
      "p": 3,
      "day": 8,
      "name": "水泥工厂",
      "research": "grind"
    },
    {
      "p": 4,
      "day": 11,
      "name": "建材集团",
      "research": "eco",
      "desc": "绿色建材"
    }
  ],
  "events": [
    {
      "text": "基建旺季，水泥 +30%",
      "priceMul": {
        "cement": 1.3
      }
    },
    {
      "text": "工程预付款 +¥240",
      "cash": 240
    },
    {
      "text": "设备故障，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "出口订单，袋装水泥 +45%",
      "priceMul": {
        "bagged": 1.45
      }
    },
    {
      "text": "节能补贴 +¥160",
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
      "name": "首块熟料",
      "ico": "🔵",
      "desc": "累计产出 10 件",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "水泥畅销",
      "ico": "⚪",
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
      "name": "建材大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
