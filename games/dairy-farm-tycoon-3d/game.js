(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "dairy-farm-tycoon-3d",
  "title": "乳品牧场大亨 3D",
  "seed": 93402,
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
  "bonusModel": "coin",
  "bonusRes": "pasture",
  "spoilRes": "milk",
  "hazardColor": "#7dd3fc",
  "ground": "#3c5f44",
  "playerColor": "#f8fafc",
  "decorModels": [
    "fence",
    "barrel",
    "crate",
    "lamp"
  ],
  "decorColors": [
    "#a1663a",
    "#e2e8f0",
    "#7dd3fc",
    "#f4c95d"
  ],
  "res": [
    {
      "key": "pasture",
      "name": "牧草种子",
      "ico": "🌱",
      "base": 6
    },
    {
      "key": "feed",
      "name": "精饲料",
      "ico": "🌾",
      "base": 5
    },
    {
      "key": "mineral",
      "name": "矿物质预混料",
      "ico": "🧂",
      "base": 7
    },
    {
      "key": "cooler",
      "name": "冷链耗材",
      "ico": "🧊",
      "base": 6
    },
    {
      "key": "bottle",
      "name": "包装瓶",
      "ico": "🍼",
      "base": 6
    },
    {
      "key": "culture",
      "name": "发酵菌种",
      "ico": "🫧",
      "base": 8
    },
    {
      "key": "forage",
      "name": "青贮牧草",
      "ico": "🌿",
      "base": 0,
      "buy": false
    },
    {
      "key": "milk",
      "name": "生鲜乳",
      "ico": "🥛",
      "base": 0,
      "buy": false
    },
    {
      "key": "pasteur",
      "name": "巴氏杀菌乳",
      "ico": "🧴",
      "base": 0,
      "buy": false
    },
    {
      "key": "yogurt",
      "name": "酸奶基料",
      "ico": "🥣",
      "base": 0,
      "buy": false
    },
    {
      "key": "fresh",
      "name": "每日鲜奶配送",
      "ico": "🚚",
      "base": 175,
      "sell": true
    },
    {
      "key": "yogurtcup",
      "name": "风味酸奶礼盒",
      "ico": "🍦",
      "base": 205,
      "sell": true
    },
    {
      "key": "cheesebox",
      "name": "熟成奶酪臻选",
      "ico": "🧀",
      "base": 250,
      "sell": true
    }
  ],
  "startInv": {
    "pasture": 24,
    "feed": 22,
    "mineral": 20,
    "cooler": 18,
    "bottle": 20,
    "culture": 16
  },
  "stations": [
    {
      "key": "field",
      "name": "牧草种植区",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#86efac",
      "s": 1.25,
      "cd": 2.2,
      "equip": "field",
      "score": 9,
      "in": {
        "pasture": 1,
        "feed": 1
      },
      "out": {
        "forage": 2
      }
    },
    {
      "key": "barn",
      "name": "牛舍科学喂养",
      "model": "sink",
      "x": -2,
      "z": -10,
      "color": "#bbf7d0",
      "s": 1.25,
      "cd": 2.4,
      "equip": "barn",
      "score": 11,
      "in": {
        "forage": 1,
        "mineral": 1
      },
      "out": {
        "milk": 2
      }
    },
    {
      "key": "milking",
      "name": "无菌挤奶厅",
      "model": "barrel",
      "x": 5,
      "z": -9,
      "color": "#7dd3fc",
      "s": 1.2,
      "cd": 2.5,
      "equip": "milking",
      "score": 13,
      "in": {
        "milk": 1,
        "cooler": 1
      },
      "out": {
        "pasteur": 2
      }
    },
    {
      "key": "pasteur",
      "name": "巴氏杀菌线",
      "model": "oven",
      "x": 10,
      "z": -4,
      "color": "#fde68a",
      "s": 1.25,
      "cd": 2.6,
      "equip": "pasteur",
      "score": 14,
      "in": {
        "pasteur": 1,
        "bottle": 1
      },
      "out": {
        "fresh": 2
      }
    },
    {
      "key": "ferment",
      "name": "酸奶发酵室",
      "model": "counter",
      "x": 10,
      "z": 4,
      "color": "#f9a8d4",
      "s": 1.2,
      "cd": 2.7,
      "equip": "ferment",
      "score": 15,
      "reqResearch": "flavor",
      "in": {
        "pasteur": 1,
        "culture": 1
      },
      "out": {
        "yogurt": 2
      }
    },
    {
      "key": "cup",
      "name": "酸奶灌装礼盒",
      "model": "shelf",
      "x": 3,
      "z": 10,
      "color": "#c084fc",
      "s": 1.25,
      "cd": 2.9,
      "equip": "cup",
      "score": 18,
      "reqResearch": "brand",
      "in": {
        "yogurt": 1,
        "bottle": 1
      },
      "out": {
        "yogurtcup": 2
      }
    },
    {
      "key": "cheese",
      "name": "奶酪熟成窖",
      "model": "chest",
      "x": -5,
      "z": 9,
      "color": "#fbbf24",
      "s": 1.25,
      "cd": 3.1,
      "equip": "cheese",
      "score": 20,
      "reqResearch": "cheese",
      "in": {
        "pasteur": 1,
        "milk": 1,
        "culture": 1
      },
      "out": {
        "cheesebox": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "field",
      "name": "滴灌割草机",
      "ico": "🌱",
      "cost": 200,
      "max": 4
    },
    {
      "key": "barn",
      "name": "TMR 混合喂料车",
      "ico": "🌾",
      "cost": 250,
      "max": 4
    },
    {
      "key": "milking",
      "name": "转盘式挤奶机",
      "ico": "🥛",
      "cost": 310,
      "max": 4
    },
    {
      "key": "pasteur",
      "name": "巴氏杀菌罐",
      "ico": "🧴",
      "cost": 340,
      "max": 4
    },
    {
      "key": "ferment",
      "name": "恒温发酵舱",
      "ico": "🥣",
      "cost": 390,
      "max": 4
    },
    {
      "key": "cup",
      "name": "高速灌装线",
      "ico": "🍦",
      "cost": 460,
      "max": 4
    },
    {
      "key": "cheese",
      "name": "恒温熟成酒窖",
      "ico": "🧀",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "hygiene",
      "name": "牧场卫生与冷链体系",
      "ico": "🛡️",
      "cost": 420,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "flavor",
      "name": "风味发酵工艺",
      "ico": "🫧",
      "cost": 640,
      "desc": "解锁酸奶发酵室",
      "req": "hygiene",
      "price": {
        "fresh": 1.2
      }
    },
    {
      "key": "cheese",
      "name": "手工奶酪熟成工艺",
      "ico": "🧀",
      "cost": 780,
      "desc": "解锁奶酪熟成窖",
      "req": "flavor"
    },
    {
      "key": "brand",
      "name": "城市乳品冷链品牌",
      "ico": "🏆",
      "cost": 1080,
      "desc": "解锁酸奶礼盒溢价",
      "req": "cheese",
      "price": {
        "yogurtcup": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "家庭奶牛棚"
    },
    {
      "p": 2,
      "day": 4,
      "name": "标准化生态牧场"
    },
    {
      "p": 3,
      "day": 8,
      "name": "现代乳品加工园",
      "research": "hygiene"
    },
    {
      "p": 4,
      "day": 11,
      "name": "城市乳业集团",
      "research": "brand",
      "desc": "鲜奶、酸奶与奶酪全线上架"
    }
  ],
  "events": [
    {
      "text": "清晨订奶高峰，每日鲜奶 +40%",
      "priceMul": {
        "fresh": 1.4
      }
    },
    {
      "text": "现代农业补贴 +¥240",
      "cash": 240
    },
    {
      "text": "换季防疫，牛舍巡检疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "酸奶节热卖，风味酸奶礼盒 +45%",
      "priceMul": {
        "yogurtcup": 1.45
      }
    },
    {
      "text": "牧草集采返点 +¥160",
      "cash": 160
    },
    {
      "text": "冷链电费上涨 −¥140",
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
    "ground": "#3c5f44",
    "playerColor": "#f8fafc",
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
      "name": "牧场熟手",
      "ico": "🎯",
      "desc": "累计完成 10 次工位作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "鲜奶畅销",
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
      "name": "乳品创新",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "专业牧工队",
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
      "name": "乳业大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
