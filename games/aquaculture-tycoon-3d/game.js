(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "aquaculture-tycoon-3d",
  "name": "水产养殖大亨 3D",
  "title": "水产养殖大亨 3D",
  "seed": 93107,
  "quota": {
    "base": 600,
    "grow": 130,
    "bonus": 185,
    "boss": 870
  },
  "maxWorkers": 3,
  "hireCost": 350,
  "workerWage": 60,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "fish",
  "bonusRes": "ice",
  "spoilRes": "fish",
  "hazardColor": "#fb7185",
  "ground": "#bfe9e6",
  "playerColor": "#f97316",
  "decorModels": [
    "water",
    "crystal",
    "barrel",
    "lamp"
  ],
  "decorColors": [
    "#38bdf8",
    "#67e8f9",
    "#f59e0b",
    "#fde68a"
  ],
  "res": [
    {
      "key": "feed",
      "name": "专用饲料",
      "ico": "🌾",
      "base": 6
    },
    {
      "key": "net",
      "name": "养殖网箱",
      "ico": "🕸️",
      "base": 7
    },
    {
      "key": "oxygen",
      "name": "增氧设备",
      "ico": "🫧",
      "base": 6
    },
    {
      "key": "salt",
      "name": "海盐净水剂",
      "ico": "🧂",
      "base": 5
    },
    {
      "key": "ice",
      "name": "保鲜冰块",
      "ico": "🧊",
      "base": 6
    },
    {
      "key": "fry",
      "name": "优质鱼苗",
      "ico": "🐟",
      "base": 0,
      "buy": false
    },
    {
      "key": "clean",
      "name": "净化海水",
      "ico": "💧",
      "base": 0,
      "buy": false
    },
    {
      "key": "fish",
      "name": "生态成鱼",
      "ico": "🐠",
      "base": 0,
      "buy": false
    },
    {
      "key": "fillet",
      "name": "生鲜鱼片",
      "ico": "🍣",
      "base": 0,
      "buy": false
    },
    {
      "key": "giftbox",
      "name": "海鲜礼盒",
      "ico": "🎁",
      "base": 190,
      "sell": true
    },
    {
      "key": "coldchain",
      "name": "冷链直供",
      "ico": "🚚",
      "base": 215,
      "sell": true
    },
    {
      "key": "eco",
      "name": "生态水产认证",
      "ico": "🏅",
      "base": 245,
      "sell": true
    }
  ],
  "startInv": {
    "feed": 24,
    "net": 22,
    "oxygen": 20,
    "salt": 20,
    "ice": 20
  },
  "stations": [
    {
      "key": "hatch",
      "name": "育苗孵化",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#38bdf8",
      "s": 1.25,
      "cd": 2.3,
      "equip": "hatch",
      "score": 10,
      "in": {
        "feed": 1,
        "net": 1
      },
      "out": {
        "fry": 2
      }
    },
    {
      "key": "water",
      "name": "水质净化",
      "model": "sink",
      "x": -2,
      "z": -10,
      "color": "#67e8f9",
      "s": 1.25,
      "cd": 2.2,
      "equip": "water",
      "score": 9,
      "in": {
        "salt": 1,
        "oxygen": 1
      },
      "out": {
        "clean": 2
      }
    },
    {
      "key": "grow",
      "name": "网箱养殖",
      "model": "water",
      "x": 5,
      "z": -9,
      "color": "#22d3ee",
      "s": 1.25,
      "cd": 2.5,
      "equip": "grow",
      "score": 12,
      "in": {
        "fry": 1,
        "feed": 1,
        "clean": 1
      },
      "out": {
        "fish": 2
      }
    },
    {
      "key": "process",
      "name": "生鲜加工",
      "model": "oven",
      "x": 10,
      "z": -4,
      "color": "#818cf8",
      "s": 1.25,
      "cd": 2.8,
      "equip": "process",
      "score": 15,
      "in": {
        "fish": 1,
        "ice": 1
      },
      "out": {
        "fillet": 2
      }
    },
    {
      "key": "gift",
      "name": "礼盒包装",
      "model": "counter",
      "x": 10,
      "z": 4,
      "color": "#f472b6",
      "s": 1.2,
      "cd": 2.7,
      "equip": "gift",
      "score": 14,
      "reqResearch": "gift",
      "in": {
        "fillet": 1,
        "ice": 1
      },
      "out": {
        "giftbox": 2
      }
    },
    {
      "key": "cold",
      "name": "冷链直供",
      "model": "car",
      "x": 3,
      "z": 10,
      "color": "#60a5fa",
      "s": 1.25,
      "cd": 3.0,
      "equip": "cold",
      "score": 18,
      "reqResearch": "cold",
      "in": {
        "fillet": 1,
        "clean": 1
      },
      "out": {
        "coldchain": 2
      }
    },
    {
      "key": "eco",
      "name": "生态认证",
      "model": "portal",
      "x": -5,
      "z": 9,
      "color": "#34d399",
      "s": 1.2,
      "cd": 3.1,
      "equip": "eco",
      "score": 20,
      "reqResearch": "eco",
      "in": {
        "fillet": 1,
        "giftbox": 1,
        "clean": 1
      },
      "out": {
        "eco": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "hatch",
      "name": "恒温育苗池",
      "ico": "🥚",
      "cost": 200,
      "max": 4
    },
    {
      "key": "water",
      "name": "循环净水系统",
      "ico": "💧",
      "cost": 240,
      "max": 4
    },
    {
      "key": "grow",
      "name": "深水网箱",
      "ico": "🕸️",
      "cost": 260,
      "max": 4
    },
    {
      "key": "process",
      "name": "洁净加工线",
      "ico": "🔪",
      "cost": 360,
      "max": 4
    },
    {
      "key": "gift",
      "name": "礼盒包装台",
      "ico": "🎁",
      "cost": 300,
      "max": 4
    },
    {
      "key": "cold",
      "name": "冷链运输车",
      "ico": "🚚",
      "cost": 460,
      "max": 4
    },
    {
      "key": "eco",
      "name": "生态认证中心",
      "ico": "🏅",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "pure",
      "name": "生态净水体系",
      "ico": "🛡️",
      "cost": 420,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "gift",
      "name": "节庆礼盒企划",
      "ico": "🎁",
      "cost": 640,
      "desc": "解锁礼盒包装",
      "req": "pure",
      "price": {
        "giftbox": 1.2
      }
    },
    {
      "key": "cold",
      "name": "全程冷链物流",
      "ico": "❄️",
      "cost": 780,
      "desc": "解锁冷链直供",
      "req": "gift"
    },
    {
      "key": "eco",
      "name": "海洋生态认证",
      "ico": "🌊",
      "cost": 1080,
      "desc": "解锁生态认证",
      "req": "cold",
      "price": {
        "eco": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "海边小渔排"
    },
    {
      "p": 2,
      "day": 4,
      "name": "生态养殖基地"
    },
    {
      "p": 3,
      "day": 8,
      "name": "水产加工中心",
      "research": "pure"
    },
    {
      "p": 4,
      "day": 11,
      "name": "现代水产供应链",
      "research": "eco",
      "desc": "主导区域生态水产直供"
    }
  ],
  "events": [
    {
      "text": "海鲜礼盒节开启，礼盒需求上升",
      "priceMul": {
        "giftbox": 1.4
      }
    },
    {
      "text": "渔业补贴拨付 +¥240",
      "cash": 240
    },
    {
      "text": "赤潮预警，增氧能耗与疲劳上升",
      "fatigue": 20
    },
    {
      "text": "高端餐厅抢购，生态认证 +45%",
      "priceMul": {
        "eco": 1.45
      }
    },
    {
      "text": "渔港集采返点 +¥160",
      "cash": 160
    },
    {
      "text": "台风过境，网箱检修 −¥140",
      "cash": -140
    }
  ],
  "sim": {
    "days": 12,
    "dayLength": 76,
    "cash": 3800,
    "rent": 0,
    "rep": 50
  },
  "world": {
    "mode": "third",
    "ground": "#bfe9e6",
    "playerColor": "#f97316",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "achievements": [
    {
      "key": "first",
      "name": "初次投苗",
      "ico": "🎯",
      "desc": "累计完成 10 次工位作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "鲜货出塘",
      "ico": "📤",
      "desc": "累计完成 20 单出货",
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
      "name": "生态先锋",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "养殖战队",
      "ico": "👷",
      "desc": "招募 3 名员工",
      "test": function(s,g){return s.workers>=3;}
    },
    {
      "key": "fame",
      "name": "金字口碑",
      "ico": "⭐",
      "desc": "口碑达到 80",
      "test": function(s,g){return g.rep>=80;}
    },
    {
      "key": "boss",
      "name": "水产大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
