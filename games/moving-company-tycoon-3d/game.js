(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D({
  "id": "moving-company-tycoon-3d",
  "name": "搬家公司大亨 3D",
  "en": "Moving Company Tycoon 3D",
  "icon": "🚚",
  "seed": 92002,
  "world": {
    "mode": "third",
    "ground": "#3a3326",
    "playerColor": "#fcd34d",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "搬家公司大亨 3D",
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
  "desc": "第二视角亲手经营立体搬家公司：接单报价、上门打包、装车搬运、干线运输、保险理赔，12 天做成搬家集团。",
  "ov": "你是搬家公司老板。走到各工位按 E 逐步作业：接单→打包→装车→运输→理赔，右侧面板采购、结算、升级、研发、雇佣。每天达成营收配额，12 天做成搬家集团！",
  "res": [
    {
      "key": "order",
      "name": "订单",
      "ico": "📦",
      "base": 14
    },
    {
      "key": "packed",
      "name": "打包件",
      "ico": "📦",
      "base": 0,
      "buy": false
    },
    {
      "key": "loaded",
      "name": "装车件",
      "ico": "🚚",
      "base": 0,
      "buy": false
    },
    {
      "key": "shipped",
      "name": "在途货物",
      "ico": "🛣️",
      "base": 0,
      "buy": false
    },
    {
      "key": "delivered",
      "name": "送达",
      "ico": "✅",
      "base": 150,
      "sell": true
    },
    {
      "key": "insurance",
      "name": "理赔单",
      "ico": "📄",
      "base": 240,
      "sell": true
    }
  ],
  "startInv": {
    "order": 20
  },
  "stations": [
    {
      "key": "sales",
      "name": "接单台",
      "model": "counter",
      "x": -9,
      "z": -9,
      "color": "#fbbf24",
      "s": 1.25,
      "in": {
        "order": 2
      },
      "out": {
        "packed": 3
      },
      "cd": 2.4,
      "equip": "sales",
      "score": 9
    },
    {
      "key": "pack",
      "name": "打包区",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#f59e0b",
      "s": 1.2,
      "in": {
        "packed": 3
      },
      "out": {
        "loaded": 3
      },
      "cd": 2.6,
      "equip": "pack",
      "score": 12
    },
    {
      "key": "load",
      "name": "装货台",
      "model": "crate",
      "x": 5,
      "z": -9,
      "color": "#d97706",
      "s": 1.3,
      "in": {
        "loaded": 3
      },
      "out": {
        "shipped": 3
      },
      "cd": 2.7,
      "equip": "load",
      "score": 14
    },
    {
      "key": "fleet",
      "name": "运输队",
      "model": "oven",
      "x": 10,
      "z": -4,
      "color": "#fb923c",
      "s": 1.3,
      "in": {
        "shipped": 3
      },
      "out": {
        "delivered": 3
      },
      "cd": 2.7,
      "equip": "fleet",
      "score": 14
    },
    {
      "key": "claim",
      "name": "理赔部",
      "model": "building",
      "x": 10,
      "z": 4,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "delivered": 2
      },
      "out": {
        "insurance": 3
      },
      "cd": 3,
      "equip": "claim",
      "score": 16,
      "reqResearch": "claim"
    }
  ],
  "equipList": [
    {
      "key": "sales",
      "name": "接单台",
      "ico": "📞",
      "cost": 200,
      "max": 4
    },
    {
      "key": "pack",
      "name": "打包区",
      "ico": "📦",
      "cost": 260,
      "max": 4
    },
    {
      "key": "load",
      "name": "装货台",
      "ico": "🏗️",
      "cost": 340,
      "max": 4
    },
    {
      "key": "fleet",
      "name": "运输队",
      "ico": "🚚",
      "cost": 400,
      "max": 4
    },
    {
      "key": "claim",
      "name": "理赔部",
      "ico": "📄",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "box",
      "name": "标准打包",
      "ico": "📦",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "route",
      "name": "智能路线",
      "ico": "🗺️",
      "cost": 650,
      "desc": "产量提升",
      "req": "box",
      "yield": 0.14
    },
    {
      "key": "claim",
      "name": "货运保险",
      "ico": "📄",
      "cost": 880,
      "desc": "解锁理赔部",
      "req": "route"
    },
    {
      "key": "fleetmgmt",
      "name": "车队管理",
      "ico": "🚛",
      "cost": 1100,
      "desc": "送达售价提升",
      "req": "claim",
      "price": {
        "delivered": 1.25,
        "insurance": 1.3
      }
    }
  ],
  "spoilRes": "packed",
  "hazardColor": "#b8a888",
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
  "bonusRes": "order",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "街边搬家"
    },
    {
      "p": 2,
      "day": 4,
      "name": "社区车队"
    },
    {
      "p": 3,
      "day": 8,
      "name": "同城物流",
      "research": "route"
    },
    {
      "p": 4,
      "day": 11,
      "name": "城际集团",
      "research": "fleetmgmt",
      "desc": "车队管理"
    }
  ],
  "events": [
    {
      "text": "搬家旺季，送达 +30%",
      "priceMul": {
        "delivered": 1.3
      }
    },
    {
      "text": "大客户长约 +¥240",
      "cash": 240
    },
    {
      "text": "车辆故障，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "保险推广，理赔 +45%",
      "priceMul": {
        "insurance": 1.45
      }
    },
    {
      "text": "运费补贴 +¥160",
      "cash": 160
    },
    {
      "text": "油价上涨，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首批送达",
      "ico": "✅",
      "desc": "累计送达 10 单",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "订单不断",
      "ico": "📦",
      "desc": "累计结算 20 单",
      "test": function(s,g){return s.totalSold>=20;}
    },
    {
      "key": "rich",
      "name": "单日营收破千",
      "ico": "💰",
      "desc": "单日营收 ≥1000",
      "test": function(s,g){return s.maxDayRev>=1000;}
    },
    {
      "key": "tech",
      "name": "管理全开",
      "ico": "🔬",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "搬运工满员",
      "ico": "👷",
      "desc": "雇佣 3 名工人",
      "test": function(s,g){return s.workers>=3;}
    },
    {
      "key": "fame",
      "name": "口碑车队",
      "ico": "⭐",
      "desc": "口碑达到 80",
      "test": function(s,g){return g.rep>=80;}
    },
    {
      "key": "boss",
      "name": "搬家大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
