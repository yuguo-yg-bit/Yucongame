(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "city-zoo-tycoon-3d",
  "title": "城市动物园大亨 3D",
  "seed": 93401,
  "quota": {
    "base": 610,
    "grow": 132,
    "bonus": 185,
    "boss": 880
  },
  "maxWorkers": 3,
  "hireCost": 350,
  "workerWage": 60,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "star",
  "bonusRes": "feed",
  "spoilRes": "health",
  "hazardColor": "#fb923c",
  "ground": "#2d4c3b",
  "playerColor": "#facc15",
  "decorModels": [
    "tree",
    "rock",
    "fence",
    "lamp"
  ],
  "decorColors": [
    "#3f7a4d",
    "#8a8578",
    "#a1663a",
    "#f4c95d"
  ],
  "res": [
    {
      "key": "feed",
      "name": "动物饲料",
      "ico": "🌾",
      "base": 6
    },
    {
      "key": "vet",
      "name": "兽药疫苗",
      "ico": "💉",
      "base": 7
    },
    {
      "key": "straw",
      "name": "干净垫料",
      "ico": "🧹",
      "base": 5
    },
    {
      "key": "fence",
      "name": "笼舍建材",
      "ico": "🧱",
      "base": 8
    },
    {
      "key": "enrich",
      "name": "丰容玩具",
      "ico": "🎾",
      "base": 7
    },
    {
      "key": "keeper",
      "name": "饲养工时",
      "ico": "👨‍🌾",
      "base": 0,
      "buy": false
    },
    {
      "key": "health",
      "name": "体检档案",
      "ico": "🩺",
      "base": 0,
      "buy": false
    },
    {
      "key": "habitat",
      "name": "生态展区",
      "ico": "🌿",
      "base": 0,
      "buy": false
    },
    {
      "key": "animal",
      "name": "展出动物",
      "ico": "🦒",
      "base": 0,
      "buy": false
    },
    {
      "key": "ticket",
      "name": "动物园门票",
      "ico": "🎫",
      "base": 180,
      "sell": true
    },
    {
      "key": "safari",
      "name": "夜游观光票",
      "ico": "🌙",
      "base": 215,
      "sell": true
    },
    {
      "key": "adopt",
      "name": "繁育认养计划",
      "ico": "🐾",
      "base": 250,
      "sell": true
    }
  ],
  "startInv": {
    "feed": 24,
    "vet": 22,
    "straw": 20,
    "fence": 18,
    "enrich": 16
  },
  "stations": [
    {
      "key": "prep",
      "name": "饲养备餐间",
      "model": "sink",
      "x": -9,
      "z": -9,
      "color": "#86efac",
      "s": 1.25,
      "cd": 2.2,
      "equip": "prep",
      "score": 9,
      "in": {
        "feed": 1,
        "straw": 1
      },
      "out": {
        "keeper": 2
      }
    },
    {
      "key": "check",
      "name": "兽舍巡检站",
      "model": "shelf",
      "x": -2,
      "z": -10,
      "color": "#6ee7b7",
      "s": 1.25,
      "cd": 2.3,
      "equip": "check",
      "score": 10,
      "in": {
        "keeper": 1,
        "vet": 1
      },
      "out": {
        "health": 2
      }
    },
    {
      "key": "habitat",
      "name": "生态展区营造",
      "model": "fence",
      "x": 5,
      "z": -9,
      "color": "#4ade80",
      "s": 1.2,
      "cd": 2.5,
      "equip": "habitat",
      "score": 12,
      "in": {
        "health": 1,
        "fence": 1
      },
      "out": {
        "habitat": 2
      }
    },
    {
      "key": "enrich",
      "name": "动物丰容中心",
      "model": "machine",
      "x": 10,
      "z": -4,
      "color": "#fbbf24",
      "s": 1.25,
      "cd": 2.7,
      "equip": "enrich",
      "score": 14,
      "in": {
        "habitat": 1,
        "enrich": 1
      },
      "out": {
        "animal": 2
      }
    },
    {
      "key": "gate",
      "name": "大门售票处",
      "model": "cashier",
      "x": 10,
      "z": 4,
      "color": "#f472b6",
      "s": 1.2,
      "cd": 2.6,
      "equip": "gate",
      "score": 13,
      "in": {
        "animal": 1,
        "keeper": 1
      },
      "out": {
        "ticket": 2
      }
    },
    {
      "key": "night",
      "name": "夜游观光车队",
      "model": "portal",
      "x": 3,
      "z": 10,
      "color": "#93c5fd",
      "s": 1.25,
      "cd": 3.0,
      "equip": "night",
      "score": 18,
      "reqResearch": "night",
      "in": {
        "ticket": 1,
        "animal": 1,
        "health": 1
      },
      "out": {
        "safari": 2
      }
    },
    {
      "key": "adopt",
      "name": "繁育认养中心",
      "model": "building",
      "x": -5,
      "z": 9,
      "color": "#c084fc",
      "s": 1.25,
      "cd": 3.1,
      "equip": "adopt",
      "score": 20,
      "reqResearch": "breed",
      "in": {
        "safari": 1,
        "animal": 1,
        "vet": 1
      },
      "out": {
        "adopt": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "prep",
      "name": "自动配餐台",
      "ico": "🌾",
      "cost": 200,
      "max": 4
    },
    {
      "key": "check",
      "name": "兽医巡检站",
      "ico": "🩺",
      "cost": 245,
      "max": 4
    },
    {
      "key": "habitat",
      "name": "仿生栖架组",
      "ico": "🌿",
      "cost": 290,
      "max": 4
    },
    {
      "key": "enrich",
      "name": "丰容训练场",
      "ico": "🎾",
      "cost": 350,
      "max": 4
    },
    {
      "key": "gate",
      "name": "智能闸机群",
      "ico": "🎫",
      "cost": 310,
      "max": 4
    },
    {
      "key": "night",
      "name": "夜游观光车",
      "ico": "🌙",
      "cost": 450,
      "max": 4
    },
    {
      "key": "adopt",
      "name": "繁育基因库",
      "ico": "🐾",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "care",
      "name": "动物福利与饲养规范",
      "ico": "🛡️",
      "cost": 420,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "night",
      "name": "夜游灯光与安防体系",
      "ico": "🌙",
      "cost": 640,
      "desc": "解锁夜游观光",
      "req": "care",
      "price": {
        "ticket": 1.2
      }
    },
    {
      "key": "breed",
      "name": "珍稀动物繁育技术",
      "ico": "🐾",
      "cost": 780,
      "desc": "解锁繁育认养",
      "req": "night"
    },
    {
      "key": "brand",
      "name": "城市自然教育品牌",
      "ico": "🏆",
      "cost": 1080,
      "desc": "解锁认养溢价",
      "req": "breed",
      "price": {
        "adopt": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区小动物展园"
    },
    {
      "p": 2,
      "day": 4,
      "name": "市立动物园"
    },
    {
      "p": 3,
      "day": 8,
      "name": "生态野生动物园",
      "research": "care"
    },
    {
      "p": 4,
      "day": 11,
      "name": "国际自然教育基地",
      "research": "brand",
      "desc": "夜游与繁育认养全面开放"
    }
  ],
  "events": [
    {
      "text": "亲子游园高峰，动物园门票 +40%",
      "priceMul": {
        "ticket": 1.4
      }
    },
    {
      "text": "自然教育专项补贴 +¥240",
      "cash": 240
    },
    {
      "text": "高温天气，兽舍巡检疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "夜游季开幕，夜游观光票 +45%",
      "priceMul": {
        "safari": 1.45
      }
    },
    {
      "text": "饲料集采返点 +¥160",
      "cash": 160
    },
    {
      "text": "笼舍维护费用上升 −¥140",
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
    "ground": "#2d4c3b",
    "playerColor": "#facc15",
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
      "name": "饲养熟手",
      "ico": "🎯",
      "desc": "累计完成 10 次工位作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "游客盈门",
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
      "name": "科普先锋",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "饲养团队",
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
      "name": "城市动物园传奇",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
