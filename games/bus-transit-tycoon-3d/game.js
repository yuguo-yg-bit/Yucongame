(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D({
  "id": "bus-transit-tycoon-3d",
  "name": "公交公司大亨 3D",
  "en": "Bus Transit Tycoon 3D",
  "icon": "🚌",
  "seed": 82002,
  "world": {
    "mode": "third",
    "ground": "#2a3a4a",
    "playerColor": "#fcd34d",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "公交公司大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3000,
    "rent": 190,
    "rep": 50
  },
  "quota": {
    "base": 540,
    "grow": 115,
    "bonus": 160,
    "boss": 760
  },
  "maxWorkers": 3,
  "hireCost": 300,
  "workerWage": 52,
  "equipGain": 0.34,
  "hazards": 2,
  "decorCount": 18,
  "bonusModel": "coin",
  "desc": "第二视角亲手经营立体公交公司：购车修车、编排线路、售票载客、投放车身广告，12 天把小车队做成城市公共交通巨头。",
  "ov": "你是公交公司的经理。摄像机随你在第二视角立体场站移动，走到各工位按 E 逐步作业：整车采购→场站调度→黄金线路→广告招商，再到右侧面板采购配件、售票与拉广告、升级车辆、研发票务与新能源、雇请司机。客流每天波动，每天达成营收配额，12 天做成城市公交巨头！",
  "res": [
    {
      "key": "chassis",
      "name": "巴士底盘",
      "ico": "🚚",
      "base": 13
    },
    {
      "key": "parts",
      "name": "零配件",
      "ico": "🔧",
      "base": 8
    },
    {
      "key": "fuel",
      "name": "燃料",
      "ico": "⛽",
      "base": 6
    },
    {
      "key": "bus",
      "name": "公交车辆",
      "ico": "🚌",
      "base": 0,
      "buy": false
    },
    {
      "key": "fare",
      "name": "票务收入",
      "ico": "🎫",
      "base": 130,
      "sell": true
    },
    {
      "key": "ads",
      "name": "广告收入",
      "ico": "📢",
      "base": 95,
      "sell": true
    }
  ],
  "startInv": {
    "chassis": 12,
    "parts": 16,
    "fuel": 20
  },
  "stations": [
    {
      "key": "garage",
      "name": "整车采购区",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#38bdf8",
      "s": 1.25,
      "in": {
        "chassis": 3,
        "parts": 2
      },
      "out": {
        "bus": 2
      },
      "cd": 2.4,
      "equip": "garage",
      "score": 9
    },
    {
      "key": "depot",
      "name": "场站调度区",
      "model": "counter",
      "x": -2,
      "z": -10,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "bus": 2,
        "fuel": 3
      },
      "out": {
        "fare": 4
      },
      "cd": 2.7,
      "equip": "depot",
      "score": 13
    },
    {
      "key": "route",
      "name": "黄金线路",
      "model": "building",
      "x": 5,
      "z": -9,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "bus": 2,
        "fuel": 2
      },
      "out": {
        "ads": 3
      },
      "cd": 2.9,
      "equip": "route",
      "score": 15
    }
  ],
  "equipList": [
    {
      "key": "garage",
      "name": "维修工位",
      "ico": "🔧",
      "cost": 190,
      "max": 4
    },
    {
      "key": "depot",
      "name": "充电桩",
      "ico": "🔌",
      "cost": 240,
      "max": 4
    },
    {
      "key": "route",
      "name": "调度中心",
      "ico": "📡",
      "cost": 300,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "card",
      "name": "智慧公交卡",
      "ico": "🛠️",
      "cost": 440,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "ticket",
      "name": "移动票务",
      "ico": "📱",
      "cost": 680,
      "desc": "票务收入提升",
      "req": "card",
      "price": {
        "fare": 1.26
      }
    },
    {
      "key": "media",
      "name": "车身媒体",
      "ico": "📢",
      "cost": 900,
      "desc": "广告收入提升",
      "req": "ticket",
      "price": {
        "ads": 1.28
      }
    },
    {
      "key": "ev",
      "name": "新能源车队",
      "ico": "🔋",
      "cost": 1150,
      "desc": "产量大幅提升",
      "req": "media",
      "yield": 0.2
    }
  ],
  "spoilRes": "bus",
  "hazardColor": "#9fa8b8",
  "decorModels": [
    "car",
    "lamp",
    "sign",
    "fence"
  ],
  "decorColors": [
    "#3f5a6b",
    "#8aa0b5",
    "#f4c95d",
    "#5a6a72"
  ],
  "bonusRes": "fuel",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "城郊小队"
    },
    {
      "p": 2,
      "day": 4,
      "name": "城市公交"
    },
    {
      "p": 3,
      "day": 8,
      "name": "智慧公交",
      "research": "ticket",
      "desc": "移动票务"
    },
    {
      "p": 4,
      "day": 11,
      "name": "公共交通集团",
      "research": "ev",
      "desc": "新能源车队"
    }
  ],
  "events": [
    {
      "text": "早晚高峰，票务 +30%",
      "priceMul": {
        "fare": 1.3
      }
    },
    {
      "text": "广告大单到账 +¥220",
      "cash": 220
    },
    {
      "text": "车辆故障，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "会展客流爆满，票务 +45%",
      "priceMul": {
        "fare": 1.45
      }
    },
    {
      "text": "运营补贴 +¥160",
      "cash": 160
    },
    {
      "text": "油价上涨，支出 −¥130",
      "cash": -130
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "车队启程",
      "ico": "🚌",
      "desc": "累计产出 10 件",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "售票冠军",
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
      "name": "交通巨头",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
