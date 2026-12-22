(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "ski-resort-tycoon-3d",
  "title": "滑雪度假村大亨 3D",
  "seed": 72102,
  "quota": {
    "base": 620,
    "grow": 135,
    "bonus": 180,
    "boss": 880
  },
  "maxWorkers": 3,
  "hireCost": 340,
  "workerWage": 60,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "bonusRes": "drink",
  "spoilRes": "warm",
  "hazardColor": "#c0d8e8",
  "ground": "#b8d4e8",
  "playerColor": "#f97316",
  "decorModels": [
    "pine",
    "ice",
    "rock",
    "lamp"
  ],
  "decorColors": [
    "#2f7d52",
    "#a5e8ff",
    "#8fa6b8",
    "#f4c95d"
  ],
  "res": [
    {
      "key": "gear",
      "name": "雪具",
      "ico": "🎿",
      "base": 7
    },
    {
      "key": "lift",
      "name": "缆车票",
      "ico": "🚡",
      "base": 6
    },
    {
      "key": "drink",
      "name": "热饮",
      "ico": "☕",
      "base": 5
    },
    {
      "key": "wear",
      "name": "保暖服",
      "ico": "🧥",
      "base": 9
    },
    {
      "key": "groom",
      "name": "压雪雪道",
      "ico": "⛷️",
      "base": 0,
      "buy": false
    },
    {
      "key": "rent",
      "name": "租赁套装",
      "ico": "🥾",
      "base": 0,
      "buy": false
    },
    {
      "key": "warm",
      "name": "暖心补给",
      "ico": "🍲",
      "base": 0,
      "buy": false
    },
    {
      "key": "pass",
      "name": "滑雪套票",
      "ico": "🎫",
      "base": 180,
      "sell": true
    },
    {
      "key": "coach",
      "name": "私教课程",
      "ico": "🏅",
      "base": 245,
      "sell": true
    },
    {
      "key": "night",
      "name": "雪夜篝火",
      "ico": "🔥",
      "base": 165,
      "sell": true
    }
  ],
  "startInv": {
    "gear": 24,
    "lift": 20,
    "drink": 22,
    "wear": 14
  },
  "stations": [
    {
      "key": "grooming",
      "name": "压雪整备",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#7dd3fc",
      "s": 1.25,
      "cd": 2.2,
      "equip": "grooming",
      "score": 9,
      "in": {
        "gear": 1
      },
      "out": {
        "groom": 2
      }
    },
    {
      "key": "rental",
      "name": "雪具租赁",
      "model": "shelf",
      "x": -2,
      "z": -10,
      "color": "#86efac",
      "s": 1.25,
      "cd": 2.4,
      "equip": "rental",
      "score": 10,
      "in": {
        "groom": 1,
        "gear": 1
      },
      "out": {
        "rent": 2
      }
    },
    {
      "key": "liftgate",
      "name": "缆车接驳",
      "model": "cashier",
      "x": 5,
      "z": -9,
      "color": "#f4c95d",
      "s": 1.2,
      "cd": 2.7,
      "equip": "liftgate",
      "score": 14,
      "in": {
        "rent": 1,
        "lift": 1
      },
      "out": {
        "pass": 2
      }
    },
    {
      "key": "warmbar",
      "name": "热饮补给",
      "model": "counter",
      "x": 10,
      "z": -4,
      "color": "#fb923c",
      "s": 1.25,
      "cd": 2.6,
      "equip": "warmbar",
      "score": 11,
      "in": {
        "drink": 1,
        "wear": 1
      },
      "out": {
        "warm": 2
      }
    },
    {
      "key": "coachline",
      "name": "私教课程",
      "model": "sign",
      "x": 10,
      "z": 4,
      "color": "#a5b4fc",
      "s": 1.2,
      "cd": 3.1,
      "equip": "coachline",
      "score": 16,
      "reqResearch": "coach",
      "in": {
        "pass": 1,
        "warm": 1
      },
      "out": {
        "coach": 2
      }
    },
    {
      "key": "nightfire",
      "name": "雪夜篝火",
      "model": "oven",
      "x": 3,
      "z": 10,
      "color": "#f87171",
      "s": 1.25,
      "cd": 2.7,
      "equip": "nightfire",
      "score": 12,
      "reqResearch": "night",
      "in": {
        "warm": 1,
        "drink": 1
      },
      "out": {
        "night": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "grooming",
      "name": "压雪车",
      "ico": "🚜",
      "cost": 200,
      "max": 4
    },
    {
      "key": "rental",
      "name": "智能雪具架",
      "ico": "🎿",
      "cost": 250,
      "max": 4
    },
    {
      "key": "liftgate",
      "name": "高速缆车",
      "ico": "🚡",
      "cost": 330,
      "max": 4
    },
    {
      "key": "warmbar",
      "name": "山间咖啡吧",
      "ico": "☕",
      "cost": 390,
      "max": 4
    },
    {
      "key": "coachline",
      "name": "滑雪学院",
      "ico": "🏅",
      "cost": 450,
      "max": 4
    },
    {
      "key": "nightfire",
      "name": "篝火剧场",
      "ico": "🔥",
      "cost": 280,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "safety",
      "name": "雪道安全",
      "ico": "🛡️",
      "cost": 420,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "coach",
      "name": "滑雪教练团",
      "ico": "🏅",
      "cost": 640,
      "desc": "私教课程溢价",
      "req": "safety",
      "price": {
        "coach": 1.25
      }
    },
    {
      "key": "night",
      "name": "夜间照明",
      "ico": "💡",
      "cost": 760,
      "desc": "解锁雪夜篝火",
      "req": "coach"
    },
    {
      "key": "brand",
      "name": "冰雪名片",
      "ico": "📣",
      "cost": 1100,
      "desc": "滑雪套票溢价",
      "req": "night",
      "price": {
        "pass": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "山间小雪场"
    },
    {
      "p": 2,
      "day": 4,
      "name": "滑雪俱乐部"
    },
    {
      "p": 3,
      "day": 8,
      "name": "冰雪度假区",
      "research": "safety"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城冰雪地标",
      "research": "brand",
      "desc": "承办冬季滑雪锦标赛"
    }
  ],
  "events": [
    {
      "text": "周末雪友涌入，滑雪套票需求上升",
      "priceMul": {
        "pass": 1.4
      }
    },
    {
      "text": "旅行社团队预订 +¥240",
      "cash": 240
    },
    {
      "text": "雪道检修，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "私教课程走红，售价 +45%",
      "priceMul": {
        "coach": 1.45
      }
    },
    {
      "text": "雪夜活动收入 +¥160",
      "cash": 160
    },
    {
      "text": "装备采购成本回落 −¥140",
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
    "ground": "#b8d4e8",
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
      "name": "开板迎客",
      "ico": "🎿",
      "desc": "累计完成 10 次雪场作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "宾客盈门",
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
      "name": "技术先锋",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "专业团队",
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
      "name": "冰雪大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
