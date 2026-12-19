(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D({
  "id": "pharmaceutical-factory-tycoon-3d",
  "name": "制药厂大亨 3D",
  "en": "Pharmaceutical Factory Tycoon 3D",
  "icon": "💊",
  "seed": 74001,
  "world": {
    "mode": "third",
    "ground": "#243a34",
    "playerColor": "#a3e635",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "制药厂大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3600,
    "rent": 220,
    "rep": 50
  },
  "quota": {
    "base": 620,
    "grow": 130,
    "bonus": 175,
    "boss": 840
  },
  "maxWorkers": 3,
  "hireCost": 320,
  "workerWage": 58,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "desc": "第二视角亲手经营立体制药厂：采购草药与溶剂、提取有效成分、浓缩成药粉、压片成型、包衣装瓶，出售药片与成品药，12 天把小药坊做成制药集团。",
  "ov": "你是制药厂厂长。摄像机随你在第二视角立体厂区移动，走到各工位按 E 逐步作业：提取→浓缩→压片→包衣装瓶，再到右侧面板采购草药溶剂、出售药品、升级设备、研发工艺、雇请工人。药价每天波动，每天达成营收配额，12 天做成制药集团！",
  "res": [
    {
      "key": "solvent",
      "name": "溶剂",
      "ico": "🧪",
      "base": 14
    },
    {
      "key": "herb",
      "name": "草药",
      "ico": "🌿",
      "base": 0,
      "buy": false
    },
    {
      "key": "extract",
      "name": "提取液",
      "ico": "💧",
      "base": 0,
      "buy": false
    },
    {
      "key": "powder",
      "name": "药粉",
      "ico": "🥣",
      "base": 0,
      "buy": false
    },
    {
      "key": "tablet",
      "name": "药片",
      "ico": "💊",
      "base": 130,
      "sell": true
    },
    {
      "key": "bottle",
      "name": "成品药",
      "ico": "🧴",
      "base": 200,
      "sell": true
    }
  ],
  "startInv": {
    "solvent": 20
  },
  "stations": [
    {
      "key": "extractor",
      "name": "提取罐",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#94a3b8",
      "s": 1.25,
      "in": {
        "solvent": 2
      },
      "out": {
        "herb": 3
      },
      "cd": 2.4,
      "equip": "tank",
      "score": 9
    },
    {
      "key": "condenser",
      "name": "浓缩锅",
      "model": "oven",
      "x": -2,
      "z": -10,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "herb": 3
      },
      "out": {
        "extract": 3
      },
      "cd": 2.6,
      "equip": "cond",
      "score": 12
    },
    {
      "key": "dryer",
      "name": "干燥塔",
      "model": "machine",
      "x": 5,
      "z": -9,
      "color": "#fb923c",
      "s": 1.3,
      "in": {
        "extract": 3
      },
      "out": {
        "powder": 3
      },
      "cd": 2.7,
      "equip": "dry",
      "score": 14
    },
    {
      "key": "press",
      "name": "压片机",
      "model": "building",
      "x": 10,
      "z": -4,
      "color": "#38bdf8",
      "s": 1.3,
      "in": {
        "powder": 3
      },
      "out": {
        "tablet": 3
      },
      "cd": 2.7,
      "equip": "press",
      "score": 14
    },
    {
      "key": "bottling",
      "name": "装瓶线",
      "model": "building",
      "x": 10,
      "z": 4,
      "color": "#f472b6",
      "s": 1.3,
      "in": {
        "tablet": 2
      },
      "out": {
        "bottle": 3
      },
      "cd": 3.0,
      "equip": "bottle",
      "score": 16,
      "reqResearch": "gmp"
    }
  ],
  "equipList": [
    {
      "key": "tank",
      "name": "提取罐",
      "ico": "⚗️",
      "cost": 200,
      "max": 4
    },
    {
      "key": "cond",
      "name": "浓缩锅",
      "ico": "🔥",
      "cost": 260,
      "max": 4
    },
    {
      "key": "dry",
      "name": "干燥塔",
      "ico": "💨",
      "cost": 340,
      "max": 4
    },
    {
      "key": "press",
      "name": "压片机",
      "ico": "💊",
      "cost": 400,
      "max": 4
    },
    {
      "key": "bottle",
      "name": "装瓶机",
      "ico": "🧴",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "pure",
      "name": "提纯工艺",
      "ico": "💧",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "concentrate",
      "name": "高效浓缩",
      "ico": "⚙️",
      "cost": 650,
      "desc": "产量提升",
      "req": "pure",
      "yield": 0.14
    },
    {
      "key": "gmp",
      "name": "GMP认证",
      "ico": "✅",
      "cost": 880,
      "desc": "解锁装瓶线",
      "req": "concentrate"
    },
    {
      "key": "patent",
      "name": "专利新药",
      "ico": "🧬",
      "cost": 1100,
      "desc": "药品售价提升",
      "req": "gmp",
      "price": {
        "tablet": 1.25,
        "bottle": 1.3
      }
    }
  ],
  "spoilRes": "herb",
  "hazardColor": "#b8c8cc",
  "decorModels": [
    "tree",
    "crate",
    "barrel",
    "machine"
  ],
  "decorColors": [
    "#1f7a43",
    "#8a6236",
    "#a16207",
    "#64748b"
  ],
  "bonusRes": "solvent",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "草药作坊"
    },
    {
      "p": 2,
      "day": 4,
      "name": "提取车间"
    },
    {
      "p": 3,
      "day": 8,
      "name": "制药工厂",
      "research": "concentrate"
    },
    {
      "p": 4,
      "day": 11,
      "name": "制药集团",
      "research": "patent",
      "desc": "专利新药"
    }
  ],
  "events": [
    {
      "text": "流感季，药片 +30%",
      "priceMul": {
        "tablet": 1.3
      }
    },
    {
      "text": "政府采购 +¥240",
      "cash": 240
    },
    {
      "text": "设备故障，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "出口订单，成品药 +45%",
      "priceMul": {
        "bottle": 1.45
      }
    },
    {
      "text": "科研补贴 +¥160",
      "cash": 160
    },
    {
      "text": "原料涨价，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首批药片",
      "ico": "💊",
      "desc": "累计产出 10 件",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "药品畅销",
      "ico": "🧴",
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
      "name": "制药大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
