(function () {
  'use strict';
  /* 冰淇淋店大亨 —— 真 WebGL 3D 深度经营：实物资源链 + 市场波动 + 前置研发 + 疲劳事故 + 成就终局 */
  window.__TYCOON = new Tycoon3D(
{
  "id": "icecream-sim",
  "title": "冰淇淋店大亨",
  "seed": 5010,
  "world": {
    "mode": "third",
    "ground": "#3b2c3d",
    "playerColor": "#f9a8d4",
    "size": 20,
    "start": [
      0,
      15
    ],
    "camDist": 6.4,
    "fogStart": 30,
    "fogEnd": 92
  },
  "sim": {
    "days": 12,
    "dayLength": 70,
    "cash": 2100,
    "rent": 150,
    "rep": 50
  },
  "res": [
    {
      "key": "milk",
      "name": "鲜奶基底",
      "ico": "🥛",
      "base": 8
    },
    {
      "key": "cream",
      "name": "淡奶油",
      "ico": "🍶",
      "base": 10
    },
    {
      "key": "fruit",
      "name": "时令果泥",
      "ico": "🍓",
      "base": 11
    },
    {
      "key": "cone",
      "name": "脆筒杯具",
      "ico": "🍦",
      "base": 7
    },
    {
      "key": "order",
      "name": "点单小票",
      "ico": "🧾",
      "base": 0,
      "buy": false
    },
    {
      "key": "base",
      "name": "凝冻奶浆",
      "ico": "🥣",
      "base": 0,
      "buy": false
    },
    {
      "key": "scoop",
      "name": "经典挖球",
      "ico": "🍨",
      "base": 50,
      "sell": true
    },
    {
      "key": "sundae",
      "name": "招牌圣代",
      "ico": "🍧",
      "base": 106,
      "sell": true
    },
    {
      "key": "limited",
      "name": "联名限定",
      "ico": "🎂",
      "base": 174,
      "sell": true
    }
  ],
  "startInv": {
    "milk": 10,
    "cream": 8,
    "fruit": 6,
    "cone": 10
  },
  "stations": [
    {
      "key": "desk",
      "name": "接单收银",
      "model": "counter",
      "x": -8,
      "z": -8,
      "color": "#f9a8d4",
      "s": 1.25,
      "solid": true,
      "in": {
        "milk": 1
      },
      "out": {
        "order": 2
      },
      "cd": 2.0,
      "equip": "desk",
      "score": 7
    },
    {
      "key": "freeze",
      "name": "低温凝冻",
      "model": "machine",
      "x": -3,
      "z": -10,
      "color": "#7dd3fc",
      "s": 1.25,
      "solid": true,
      "in": {
        "order": 2,
        "cream": 1
      },
      "out": {
        "base": 2
      },
      "cd": 2.2,
      "equip": "freeze",
      "score": 9
    },
    {
      "key": "scoop",
      "name": "挖球塑形",
      "model": "cone",
      "x": 3,
      "z": -10,
      "color": "#f4c95d",
      "s": 1.25,
      "solid": true,
      "in": {
        "base": 2,
        "cone": 1
      },
      "out": {
        "scoop": 2
      },
      "cd": 2.3,
      "equip": "scoop",
      "score": 12
    },
    {
      "key": "sundae",
      "name": "圣代配料台",
      "model": "sink",
      "x": 8,
      "z": -6,
      "color": "#fb7185",
      "s": 1.25,
      "solid": true,
      "in": {
        "base": 2,
        "fruit": 1
      },
      "out": {
        "sundae": 2
      },
      "cd": 2.5,
      "equip": "sundae",
      "score": 16,
      "reqResearch": "sundae"
    },
    {
      "key": "limited",
      "name": "联名限定柜",
      "model": "star",
      "x": 0,
      "z": -14,
      "color": "#c084fc",
      "s": 1.3,
      "solid": true,
      "in": {
        "scoop": 2,
        "sundae": 1,
        "fruit": 1
      },
      "out": {
        "limited": 2
      },
      "cd": 2.9,
      "equip": "limited",
      "score": 22,
      "reqResearch": "limited"
    }
  ],
  "equipList": [
    {
      "key": "desk",
      "name": "点单机",
      "ico": "🧾",
      "cost": 150,
      "max": 4
    },
    {
      "key": "freeze",
      "name": "凝冻机",
      "ico": "❄️",
      "cost": 180,
      "max": 4
    },
    {
      "key": "scoop",
      "name": "展示冰柜",
      "ico": "🍨",
      "cost": 215,
      "max": 4
    },
    {
      "key": "sundae",
      "name": "圣代配料台",
      "ico": "🍓",
      "cost": 250,
      "max": 4
    },
    {
      "key": "limited",
      "name": "限定研发柜",
      "ico": "🎂",
      "cost": 290,
      "max": 4
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "pos",
      "name": "扫码点单",
      "ico": "📱",
      "cost": 410,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    {
      "key": "sundae",
      "name": "招牌圣代配方",
      "ico": "🍧",
      "cost": 600,
      "desc": "解锁圣代配料台，圣代售价 ×1.2",
      "req": "pos",
      "price": {
        "sundae": 1.2
      }
    },
    {
      "key": "cold",
      "name": "急速锁鲜工艺",
      "ico": "❄️",
      "cost": 800,
      "desc": "经典挖球售价 ×1.25",
      "req": "sundae",
      "price": {
        "scoop": 1.25
      }
    },
    {
      "key": "limited",
      "name": "联名限定款",
      "ico": "🎂",
      "cost": 1060,
      "desc": "解锁限定柜，限定售价 ×1.3",
      "req": "cold",
      "price": {
        "limited": 1.3
      }
    },
    {
      "key": "brand",
      "name": "全城人气甜品店",
      "ico": "🏅",
      "cost": 1380,
      "desc": "全工序产量 +20%",
      "req": "limited",
      "yield": 0.2
    }
  ],
  "quota": {
    "base": 245,
    "grow": 63,
    "bonus": 110,
    "boss": 515
  },
  "maxWorkers": 3,
  "hireCost": 250,
  "workerWage": 40,
  "spoilRes": "sundae",
  "hazards": 2,
  "hazardColor": "#fb7185",
  "decorCount": 16,
  "decorModels": [
    "tree",
    "lamp",
    "chair",
    "cone"
  ],
  "decorColors": [
    "#f9a8d4",
    "#f4c95d",
    "#a3e635",
    "#7dd3fc"
  ],
  "bonusModel": "coin",
  "bonusRes": "milk",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "海边小冰淇淋铺"
    },
    {
      "p": 2,
      "day": 4,
      "name": "人气挖球店"
    },
    {
      "p": 3,
      "day": 8,
      "name": "圣代甜品站",
      "research": "cold"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城甜品名店",
      "research": "brand",
      "desc": "音乐节甜品供应筹备"
    }
  ],
  "events": [
    {
      "text": "高温预警！经典挖球溢价 +35%",
      "priceMul": {
        "scoop": 1.35
      }
    },
    {
      "text": "奶源到货价回落，抓紧囤货"
    },
    {
      "text": "景区摊位分成到账 +¥165",
      "cash": 165
    },
    {
      "text": "停电凝冻中断，疲劳 +18",
      "fatigue": 18
    },
    {
      "text": "周末情侣潮，招牌圣代售价 +30%",
      "priceMul": {
        "sundae": 1.3
      }
    },
    {
      "text": "社交平台打卡引流 +¥140",
      "cash": 140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "第一支甜筒",
      "ico": "📦",
      "desc": "累计产出 10 件",
      "test": function (s) { return s.totalProduced >= 10; }
    },
    {
      "key": "seller",
      "name": "挖球能手",
      "ico": "💰",
      "desc": "累计交付 20 单",
      "test": function (s) { return s.totalSold >= 20; }
    },
    {
      "key": "rich",
      "name": "日营收破650",
      "ico": "🤑",
      "desc": "单日营收 ≥650",
      "test": function (s) { return s.maxDayRev >= 650; }
    },
    {
      "key": "tech",
      "name": "甜品全研发",
      "ico": "🔬",
      "desc": "完成全部 5 项研发",
      "test": function (s) { return Object.keys(s.research).length >= 5; }
    },
    {
      "key": "staff",
      "name": "店员满员",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function (s) { return s.workers >= 3; }
    },
    {
      "key": "fame",
      "name": "人气口碑",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep >= 90; }
    },
    {
      "key": "brand",
      "name": "甜品名店",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s) { return s.phase >= 4; }
    },
    {
      "key": "boss",
      "name": "音乐节",
      "ico": "🏆",
      "desc": "第 12 天达成终局配额",
      "test": function (s) { return s.day >= 12 && s.today.rev >= s.quota; }
    }
  ],
  "_resMap": {
    "milk": {
      "key": "milk",
      "name": "鲜奶基底",
      "ico": "🥛",
      "base": 8
    },
    "cream": {
      "key": "cream",
      "name": "淡奶油",
      "ico": "🍶",
      "base": 10
    },
    "fruit": {
      "key": "fruit",
      "name": "时令果泥",
      "ico": "🍓",
      "base": 11
    },
    "cone": {
      "key": "cone",
      "name": "脆筒杯具",
      "ico": "🍦",
      "base": 7
    },
    "order": {
      "key": "order",
      "name": "点单小票",
      "ico": "🧾",
      "base": 0,
      "buy": false
    },
    "base": {
      "key": "base",
      "name": "凝冻奶浆",
      "ico": "🥣",
      "base": 0,
      "buy": false
    },
    "scoop": {
      "key": "scoop",
      "name": "经典挖球",
      "ico": "🍨",
      "base": 50,
      "sell": true
    },
    "sundae": {
      "key": "sundae",
      "name": "招牌圣代",
      "ico": "🍧",
      "base": 106,
      "sell": true
    },
    "limited": {
      "key": "limited",
      "name": "联名限定",
      "ico": "🎂",
      "base": 174,
      "sell": true
    }
  },
  "_equipMap": {
    "desk": {
      "key": "desk",
      "name": "点单机",
      "ico": "🧾",
      "cost": 150,
      "max": 4
    },
    "freeze": {
      "key": "freeze",
      "name": "凝冻机",
      "ico": "❄️",
      "cost": 180,
      "max": 4
    },
    "scoop": {
      "key": "scoop",
      "name": "展示冰柜",
      "ico": "🍨",
      "cost": 215,
      "max": 4
    },
    "sundae": {
      "key": "sundae",
      "name": "圣代配料台",
      "ico": "🍓",
      "cost": 250,
      "max": 4
    },
    "limited": {
      "key": "limited",
      "name": "限定研发柜",
      "ico": "🎂",
      "cost": 290,
      "max": 4
    }
  },
  "_researchMap": {
    "pos": {
      "key": "pos",
      "name": "扫码点单",
      "ico": "📱",
      "cost": 410,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    "sundae": {
      "key": "sundae",
      "name": "招牌圣代配方",
      "ico": "🍧",
      "cost": 600,
      "desc": "解锁圣代配料台，圣代售价 ×1.2",
      "req": "pos",
      "price": {
        "sundae": 1.2
      }
    },
    "cold": {
      "key": "cold",
      "name": "急速锁鲜工艺",
      "ico": "❄️",
      "cost": 800,
      "desc": "经典挖球售价 ×1.25",
      "req": "sundae",
      "price": {
        "scoop": 1.25
      }
    },
    "limited": {
      "key": "limited",
      "name": "联名限定款",
      "ico": "🎂",
      "cost": 1060,
      "desc": "解锁限定柜，限定售价 ×1.3",
      "req": "cold",
      "price": {
        "limited": 1.3
      }
    },
    "brand": {
      "key": "brand",
      "name": "全城人气甜品店",
      "ico": "🏅",
      "cost": 1380,
      "desc": "全工序产量 +20%",
      "req": "limited",
      "yield": 0.2
    }
  }
}
  );
})();
