(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D({
  "id": "sugar-refinery-tycoon-3d",
  "name": "制糖厂大亨 3D",
  "en": "Sugar Refinery Tycoon 3D",
  "icon": "🍬",
  "seed": 94001,
  "world": {
    "mode": "third",
    "ground": "#2f3d28",
    "playerColor": "#fcd34d",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "制糖厂大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3400,
    "rent": 200,
    "rep": 50
  },
  "quota": {
    "base": 560,
    "grow": 120,
    "bonus": 160,
    "boss": 800
  },
  "maxWorkers": 3,
  "hireCost": 300,
  "workerWage": 54,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "desc": "第二视角亲手经营立体制糖厂：种植甘蔗、压榨取汁、蒸发浓缩、结晶成糖、熬制糖果，出售白砂糖与糖果，12 天把小作坊做成甜蜜帝国。",
  "ov": "你是制糖厂厂主。摄像机随你在第二视角立体糖厂移动，走到各工位按 E 逐步作业：种蔗→压榨→蒸发→结晶→熬糖，再到右侧面板采购燃料、出售砂糖糖果、升级设备、研发工艺、雇请工人。糖价每天波动，每天达成营收配额，12 天做成甜蜜帝国！",
  "res": [
    {
      "key": "fuel",
      "name": "燃料",
      "ico": "⛽",
      "base": 12
    },
    {
      "key": "cane",
      "name": "甘蔗",
      "ico": "🎋",
      "base": 0,
      "buy": false
    },
    {
      "key": "juice",
      "name": "蔗汁",
      "ico": "🥤",
      "base": 0,
      "buy": false
    },
    {
      "key": "syrup",
      "name": "糖浆",
      "ico": "🍯",
      "base": 0,
      "buy": false
    },
    {
      "key": "sugar",
      "name": "白砂糖",
      "ico": "⚪",
      "base": 120,
      "sell": true
    },
    {
      "key": "candy",
      "name": "糖果",
      "ico": "🍬",
      "base": 190,
      "sell": true
    }
  ],
  "startInv": {
    "fuel": 20
  },
  "stations": [
    {
      "key": "field",
      "name": "甘蔗田",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#84cc16",
      "s": 1.25,
      "in": {
        "fuel": 2
      },
      "out": {
        "cane": 3
      },
      "cd": 2.4,
      "equip": "harvest",
      "score": 9
    },
    {
      "key": "press",
      "name": "压榨机",
      "model": "building",
      "x": -2,
      "z": -10,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "cane": 3
      },
      "out": {
        "juice": 3
      },
      "cd": 2.6,
      "equip": "press",
      "score": 12
    },
    {
      "key": "evap",
      "name": "蒸发罐",
      "model": "oven",
      "x": 5,
      "z": -9,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "juice": 3,
        "fuel": 1
      },
      "out": {
        "syrup": 3
      },
      "cd": 2.7,
      "equip": "evap",
      "score": 14
    },
    {
      "key": "crystal",
      "name": "结晶罐",
      "model": "machine",
      "x": 10,
      "z": -4,
      "color": "#38bdf8",
      "s": 1.3,
      "in": {
        "syrup": 3
      },
      "out": {
        "sugar": 3
      },
      "cd": 2.7,
      "equip": "crystal",
      "score": 14
    },
    {
      "key": "candyline",
      "name": "糖果线",
      "model": "building",
      "x": 10,
      "z": 4,
      "color": "#f472b6",
      "s": 1.3,
      "in": {
        "sugar": 2
      },
      "out": {
        "candy": 3
      },
      "cd": 3.0,
      "equip": "cook",
      "score": 16,
      "reqResearch": "candytech"
    }
  ],
  "equipList": [
    {
      "key": "harvest",
      "name": "收割机",
      "ico": "🚜",
      "cost": 200,
      "max": 4
    },
    {
      "key": "press",
      "name": "压榨机",
      "ico": "⚙️",
      "cost": 260,
      "max": 4
    },
    {
      "key": "evap",
      "name": "蒸发罐",
      "ico": "🔥",
      "cost": 320,
      "max": 4
    },
    {
      "key": "crystal",
      "name": "结晶罐",
      "ico": "💎",
      "cost": 400,
      "max": 4
    },
    {
      "key": "cook",
      "name": "熬糖锅",
      "ico": "🍬",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "enzyme",
      "name": "酶法澄清",
      "ico": "🧪",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "vacuum",
      "name": "真空蒸发",
      "ico": "💨",
      "cost": 650,
      "desc": "产量提升",
      "req": "enzyme",
      "yield": 0.14
    },
    {
      "key": "candytech",
      "name": "糖果工艺",
      "ico": "🍬",
      "cost": 880,
      "desc": "解锁糖果生产线",
      "req": "vacuum"
    },
    {
      "key": "brand",
      "name": "甜蜜品牌",
      "ico": "⭐",
      "cost": 1100,
      "desc": "糖果售价提升",
      "req": "candytech",
      "price": {
        "sugar": 1.25,
        "candy": 1.3
      }
    }
  ],
  "spoilRes": "cane",
  "hazardColor": "#fde68a",
  "decorModels": [
    "tree",
    "crate",
    "barrel",
    "machine"
  ],
  "decorColors": [
    "#15803d",
    "#8a6236",
    "#a16207",
    "#64748b"
  ],
  "bonusRes": "fuel",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "甘蔗小坊"
    },
    {
      "p": 2,
      "day": 4,
      "name": "压榨作坊"
    },
    {
      "p": 3,
      "day": 8,
      "name": "制糖工厂",
      "research": "vacuum"
    },
    {
      "p": 4,
      "day": 11,
      "name": "甜蜜帝国",
      "research": "brand",
      "desc": "甜蜜品牌"
    }
  ],
  "events": [
    {
      "text": "节日旺季，糖果 +30%",
      "priceMul": {
        "candy": 1.3
      }
    },
    {
      "text": "订单预付款 +¥240",
      "cash": 240
    },
    {
      "text": "设备结垢，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "出口订单，白砂糖 +45%",
      "priceMul": {
        "sugar": 1.45
      }
    },
    {
      "text": "农业补贴 +¥160",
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
      "name": "首罐糖浆",
      "ico": "🍯",
      "desc": "累计产出 10 件",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "砂糖畅销",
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
      "name": "制糖大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
