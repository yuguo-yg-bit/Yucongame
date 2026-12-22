(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "oceanarium-tycoon-3d",
  "seed": 52101,
  "title": "海洋馆经营大亨 3D",
  "quota": {
    "base": 660,
    "grow": 140,
    "bonus": 190,
    "boss": 900
  },
  "maxWorkers": 3,
  "hireCost": 340,
  "workerWage": 60,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "bonusRes": "salt",
  "spoilRes": "fry",
  "hazardColor": "#b8c8cc",
  "ground": "#1f4a5c",
  "playerColor": "#a3e635",
  "decorModels": [
    "pine",
    "tree",
    "lamp",
    "sign"
  ],
  "decorColors": [
    "#1f7a43",
    "#2f9d5e",
    "#f4c95d",
    "#a3e635"
  ],
  "res": [
    {
      "key": "salt",
      "name": "海盐",
      "ico": "🧂",
      "base": 6
    },
    {
      "key": "feed",
      "name": "营养饲料",
      "ico": "🌾",
      "base": 8
    },
    {
      "key": "glass",
      "name": "展缸玻璃",
      "ico": "🪟",
      "base": 12
    },
    {
      "key": "clean",
      "name": "净化海水",
      "ico": "💧",
      "base": 0,
      "buy": false
    },
    {
      "key": "ration",
      "name": "配给饵料",
      "ico": "🥣",
      "base": 0,
      "buy": false
    },
    {
      "key": "fry",
      "name": "繁育幼鱼",
      "ico": "🐟",
      "base": 0,
      "buy": false
    },
    {
      "key": "tank",
      "name": "主题展缸",
      "ico": "🪸",
      "base": 0,
      "buy": false
    },
    {
      "key": "ticket",
      "name": "海洋门票",
      "ico": "🎟️",
      "base": 215,
      "sell": true
    },
    {
      "key": "show",
      "name": "剧场表演",
      "ico": "🎪",
      "base": 270,
      "sell": true
    },
    {
      "key": "souvenir",
      "name": "海洋文创",
      "ico": "🛍️",
      "base": 185,
      "sell": true
    }
  ],
  "startInv": {
    "salt": 22,
    "feed": 16,
    "glass": 12
  },
  "stations": [
    {
      "key": "filter",
      "name": "海水净化",
      "model": "sink",
      "x": -9,
      "z": -9,
      "color": "#7dd3fc",
      "s": 1.25,
      "cd": 2.3,
      "equip": "filter",
      "score": 9,
      "in": {
        "salt": 1
      },
      "out": {
        "clean": 2
      }
    },
    {
      "key": "feedmix",
      "name": "饵料配制",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#86efac",
      "s": 1.25,
      "cd": 2.4,
      "equip": "feedmix",
      "score": 10,
      "in": {
        "feed": 1
      },
      "out": {
        "ration": 2
      }
    },
    {
      "key": "breed",
      "name": "幼鱼繁育",
      "model": "barrel",
      "x": 5,
      "z": -9,
      "color": "#f4c95d",
      "s": 1.2,
      "cd": 2.7,
      "equip": "breed",
      "score": 13,
      "in": {
        "clean": 2,
        "ration": 1
      },
      "out": {
        "fry": 2
      }
    },
    {
      "key": "exhibit",
      "name": "主题展缸",
      "model": "shelf",
      "x": 10,
      "z": -4,
      "color": "#4fd1c5",
      "s": 1.25,
      "cd": 2.9,
      "equip": "exhibit",
      "score": 15,
      "in": {
        "glass": 1,
        "fry": 2
      },
      "out": {
        "tank": 2
      }
    },
    {
      "key": "theater",
      "name": "海豚剧场",
      "model": "portal",
      "x": 10,
      "z": 4,
      "color": "#a5b4fc",
      "s": 1.2,
      "cd": 3.1,
      "equip": "theater",
      "score": 16,
      "in": {
        "tank": 2,
        "ration": 1
      },
      "out": {
        "show": 2
      }
    },
    {
      "key": "ticketing",
      "name": "游客服务",
      "model": "cashier",
      "x": 3,
      "z": 10,
      "color": "#f4c95d",
      "s": 1.25,
      "cd": 2.7,
      "equip": "ticketing",
      "score": 12,
      "in": {
        "tank": 1
      },
      "out": {
        "ticket": 2
      }
    },
    {
      "key": "shop",
      "name": "海洋文创",
      "model": "shelf",
      "x": -4,
      "z": 10,
      "color": "#c084fc",
      "s": 1.25,
      "reqResearch": "gift",
      "cd": 3.0,
      "equip": "shop",
      "score": 17,
      "in": {
        "show": 1,
        "glass": 1
      },
      "out": {
        "souvenir": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "filter",
      "name": "多层过滤槽",
      "ico": "💧",
      "cost": 200,
      "max": 4
    },
    {
      "key": "feedmix",
      "name": "自动投饵机",
      "ico": "⚙️",
      "cost": 250,
      "max": 4
    },
    {
      "key": "breed",
      "name": "育幼恒温箱",
      "ico": "🥚",
      "cost": 330,
      "max": 4
    },
    {
      "key": "exhibit",
      "name": "沉浸式展缸",
      "ico": "🪟",
      "cost": 390,
      "max": 4
    },
    {
      "key": "theater",
      "name": "剧场声光系统",
      "ico": "🎪",
      "cost": 450,
      "max": 4
    },
    {
      "key": "ticketing",
      "name": "智慧票务",
      "ico": "📱",
      "cost": 280,
      "max": 4
    },
    {
      "key": "shop",
      "name": "文创设计室",
      "ico": "🎨",
      "cost": 500,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "bio",
      "name": "生态循环系统",
      "ico": "🌿",
      "cost": 420,
      "desc": "全线产出提升",
      "yield_": 0.12
    },
    {
      "key": "smart",
      "name": "智慧导览",
      "ico": "📲",
      "cost": 640,
      "desc": "门票溢价",
      "req": "bio",
      "price": {
        "ticket": 1.25
      }
    },
    {
      "key": "gift",
      "name": "文创授权",
      "ico": "🎁",
      "cost": 760,
      "desc": "解锁海洋文创",
      "req": "smart"
    },
    {
      "key": "brand",
      "name": "国家级海洋公园",
      "ico": "🏆",
      "cost": 1100,
      "desc": "表演与文创溢价",
      "req": "gift",
      "price": {
        "show": 1.3,
        "souvenir": 1.25
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区水族角"
    },
    {
      "p": 2,
      "day": 4,
      "name": "城市海洋馆"
    },
    {
      "p": 3,
      "day": 8,
      "name": "极地剧场",
      "research": "bio"
    },
    {
      "p": 4,
      "day": 11,
      "name": "国家级海洋公园",
      "research": "brand",
      "desc": "承接海洋科普大单"
    }
  ],
  "events": [
    {
      "text": "亲子周末爆满，门票需求上升",
      "priceMul": {
        "ticket": 1.4
      }
    },
    {
      "text": "企业海洋科普合作 +¥240",
      "cash": 240
    },
    {
      "text": "高温换水，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "剧场表演口碑走红，售价 +45%",
      "priceMul": {
        "show": 1.45
      }
    },
    {
      "text": "海洋文创联名收入 +¥160",
      "cash": 160
    },
    {
      "text": "展缸维护 −¥140",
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
    "ground": "#1f4a5c",
    "playerColor": "#a3e635",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "ov": "你是这座立体海洋馆的负责人。摄像机随你在第二视角立体空间移动，走到各工位按 E 逐步推进海水→饵料→繁育→展缸→剧场→票务产业链，再到右侧面板采购原料、按行情出售成品、升级设备、研发新项目、招募员工。每天客流与价格都在变化，达成营收配额，12 天做成国家级海洋公园！",
  "achievements": [
    {
      "key": "first",
      "name": "开馆营业",
      "ico": "🐠",
      "desc": "累计完成 10 次海洋馆作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "游客如织",
      "ico": "📤",
      "desc": "累计完成 20 单服务",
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
      "name": "金牌口碑",
      "ico": "⭐",
      "desc": "口碑达到 80",
      "test": function(s,g){return g.rep>=80;}
    },
    {
      "key": "boss",
      "name": "海洋大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
