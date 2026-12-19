(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D({
  "id": "electronics-factory-tycoon-3d",
  "name": "电子厂大亨 3D",
  "en": "Electronics Factory Tycoon 3D",
  "icon": "🔧",
  "seed": 75001,
  "world": {
    "mode": "third",
    "ground": "#2a3240",
    "playerColor": "#38bdf8",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "电子厂大亨 3D",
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
    "boss": 860
  },
  "maxWorkers": 3,
  "hireCost": 340,
  "workerWage": 60,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "desc": "第二视角亲手经营立体电子厂：采购硅片与铜材、光刻晶圆、蚀刻芯片、贴片组装、测试包装，出售电路板与智能终端，12 天把小作坊做成电子巨头。",
  "ov": "你是电子厂厂长。摄像机随你在第二视角立体厂区移动，走到各工位按 E 逐步作业：切片→光刻→蚀刻→贴片→测试包装，再到右侧面板采购硅片铜材、出售电子产品、升级设备、研发制程、雇请工人。电子价每天波动，每天达成营收配额，12 天做成电子巨头！",
  "res": [
    {
      "key": "copper",
      "name": "铜材",
      "ico": "🟠",
      "base": 15
    },
    {
      "key": "silicon",
      "name": "硅片",
      "ico": "🔘",
      "base": 0,
      "buy": false
    },
    {
      "key": "wafer",
      "name": "晶圆",
      "ico": "💿",
      "base": 0,
      "buy": false
    },
    {
      "key": "chip",
      "name": "芯片",
      "ico": "🔲",
      "base": 0,
      "buy": false
    },
    {
      "key": "board",
      "name": "电路板",
      "ico": "🟩",
      "base": 140,
      "sell": true
    },
    {
      "key": "device",
      "name": "智能终端",
      "ico": "📱",
      "base": 215,
      "sell": true
    }
  ],
  "startInv": {
    "copper": 20
  },
  "stations": [
    {
      "key": "slicer",
      "name": "切片机",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#94a3b8",
      "s": 1.25,
      "in": {
        "copper": 2
      },
      "out": {
        "silicon": 3
      },
      "cd": 2.4,
      "equip": "slicer",
      "score": 9
    },
    {
      "key": "litho",
      "name": "光刻机",
      "model": "oven",
      "x": -2,
      "z": -10,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "silicon": 3
      },
      "out": {
        "wafer": 3
      },
      "cd": 2.6,
      "equip": "litho",
      "score": 12
    },
    {
      "key": "etch",
      "name": "蚀刻机",
      "model": "machine",
      "x": 5,
      "z": -9,
      "color": "#fb923c",
      "s": 1.3,
      "in": {
        "wafer": 3
      },
      "out": {
        "chip": 3
      },
      "cd": 2.7,
      "equip": "etch",
      "score": 14
    },
    {
      "key": "smt",
      "name": "贴片机",
      "model": "building",
      "x": 10,
      "z": -4,
      "color": "#38bdf8",
      "s": 1.3,
      "in": {
        "chip": 3
      },
      "out": {
        "board": 3
      },
      "cd": 2.7,
      "equip": "smt",
      "score": 14
    },
    {
      "key": "assembly",
      "name": "组装线",
      "model": "building",
      "x": 10,
      "z": 4,
      "color": "#f472b6",
      "s": 1.3,
      "in": {
        "board": 2
      },
      "out": {
        "device": 3
      },
      "cd": 3.0,
      "equip": "assembly",
      "score": 16,
      "reqResearch": "smart"
    }
  ],
  "equipList": [
    {
      "key": "slicer",
      "name": "切片机",
      "ico": "🔪",
      "cost": 200,
      "max": 4
    },
    {
      "key": "litho",
      "name": "光刻机",
      "ico": "💡",
      "cost": 260,
      "max": 4
    },
    {
      "key": "etch",
      "name": "蚀刻机",
      "ico": "⚗️",
      "cost": 340,
      "max": 4
    },
    {
      "key": "smt",
      "name": "贴片机",
      "ico": "🤖",
      "cost": 400,
      "max": 4
    },
    {
      "key": "assembly",
      "name": "组装线",
      "ico": "📱",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "clean",
      "name": "洁净工艺",
      "ico": "🧼",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "nano",
      "name": "纳米制程",
      "ico": "🔬",
      "cost": 650,
      "desc": "产量提升",
      "req": "clean",
      "yield": 0.14
    },
    {
      "key": "smart",
      "name": "智能组装",
      "ico": "🤖",
      "cost": 880,
      "desc": "解锁组装线",
      "req": "nano"
    },
    {
      "key": "brand",
      "name": "品牌溢价",
      "ico": "⭐",
      "cost": 1100,
      "desc": "产品售价提升",
      "req": "smart",
      "price": {
        "board": 1.25,
        "device": 1.3
      }
    }
  ],
  "spoilRes": "chip",
  "hazardColor": "#aab8c4",
  "decorModels": [
    "crate",
    "barrel",
    "robot",
    "machine"
  ],
  "decorColors": [
    "#8a6236",
    "#3f7f5f",
    "#64748b",
    "#427a5c"
  ],
  "bonusRes": "copper",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "电子小作坊"
    },
    {
      "p": 2,
      "day": 4,
      "name": "光刻车间"
    },
    {
      "p": 3,
      "day": 8,
      "name": "电子工厂",
      "research": "nano"
    },
    {
      "p": 4,
      "day": 11,
      "name": "电子巨头",
      "research": "brand",
      "desc": "品牌溢价"
    }
  ],
  "events": [
    {
      "text": "数码旺季，电路板 +30%",
      "priceMul": {
        "board": 1.3
      }
    },
    {
      "text": "大客户订单 +¥240",
      "cash": 240
    },
    {
      "text": "设备故障，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "出口订单，终端 +45%",
      "priceMul": {
        "device": 1.45
      }
    },
    {
      "text": "技改补贴 +¥160",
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
      "name": "首批芯片",
      "ico": "🔲",
      "desc": "累计产出 10 件",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "产品畅销",
      "ico": "📱",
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
      "name": "电子大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
