(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "bakery-tycoon-3d",
  "seed": 52102,
  "title": "烘焙工坊大亨 3D",
  "quota": {
    "base": 640,
    "grow": 135,
    "bonus": 180,
    "boss": 880
  },
  "maxWorkers": 3,
  "hireCost": 320,
  "workerWage": 58,
  "equipGain": 0.34,
  "hazards": 2,
  "decorCount": 16,
  "bonusModel": "coin",
  "bonusRes": "flour",
  "spoilRes": "bread",
  "hazardColor": "#b8c8cc",
  "ground": "#4a3a28",
  "playerColor": "#f4c95d",
  "decorModels": [
    "table",
    "chair",
    "lamp",
    "shelf"
  ],
  "decorColors": [
    "#9a6b40",
    "#3f8a5c",
    "#f4c95d",
    "#a3e635"
  ],
  "res": [
    {
      "key": "flour",
      "name": "面粉",
      "ico": "🌾",
      "base": 7
    },
    {
      "key": "sugar",
      "name": "细砂糖",
      "ico": "🍬",
      "base": 8
    },
    {
      "key": "cream",
      "name": "鲜奶油",
      "ico": "🥛",
      "base": 11
    },
    {
      "key": "dough",
      "name": "发酵面团",
      "ico": "🫓",
      "base": 0,
      "buy": false
    },
    {
      "key": "baked",
      "name": "新鲜出炉",
      "ico": "🍞",
      "base": 0,
      "buy": false
    },
    {
      "key": "pastry",
      "name": "装饰甜点",
      "ico": "🧁",
      "base": 0,
      "buy": false
    },
    {
      "key": "bread",
      "name": "招牌面包",
      "ico": "🥖",
      "base": 195,
      "sell": true
    },
    {
      "key": "cake",
      "name": "庆典蛋糕",
      "ico": "🎂",
      "base": 265,
      "sell": true
    },
    {
      "key": "tea",
      "name": "下午茶套餐",
      "ico": "☕",
      "base": 225,
      "sell": true
    }
  ],
  "startInv": {
    "flour": 24,
    "sugar": 18,
    "cream": 14
  },
  "stations": [
    {
      "key": "knead",
      "name": "和面发酵",
      "model": "sink",
      "x": -9,
      "z": -9,
      "color": "#f4c95d",
      "s": 1.25,
      "cd": 2.3,
      "equip": "knead",
      "score": 9,
      "in": {
        "flour": 1
      },
      "out": {
        "dough": 2
      }
    },
    {
      "key": "oven",
      "name": "烤炉烘焙",
      "model": "oven",
      "x": -2,
      "z": -10,
      "color": "#fb923c",
      "s": 1.25,
      "cd": 2.6,
      "equip": "oven",
      "score": 12,
      "in": {
        "dough": 2
      },
      "out": {
        "baked": 2
      }
    },
    {
      "key": "cream",
      "name": "奶油打发",
      "model": "machine",
      "x": 5,
      "z": -9,
      "color": "#e0f7ff",
      "s": 1.2,
      "cd": 2.5,
      "equip": "cream",
      "score": 11,
      "in": {
        "cream": 1,
        "sugar": 1
      },
      "out": {
        "creamx": 2
      }
    },
    {
      "key": "deco",
      "name": "裱花装饰",
      "model": "counter",
      "x": 10,
      "z": -4,
      "color": "#f9a8d4",
      "s": 1.25,
      "cd": 2.8,
      "equip": "deco",
      "score": 14,
      "in": {
        "baked": 1,
        "creamx": 1
      },
      "out": {
        "pastry": 2
      }
    },
    {
      "key": "display",
      "name": "门店售卖",
      "model": "shelf",
      "x": 10,
      "z": 4,
      "color": "#a3e635",
      "s": 1.25,
      "cd": 2.6,
      "equip": "display",
      "score": 12,
      "in": {
        "baked": 1
      },
      "out": {
        "bread": 2
      }
    },
    {
      "key": "cake",
      "name": "庆典蛋糕",
      "model": "table",
      "x": 3,
      "z": 10,
      "color": "#c084fc",
      "s": 1.2,
      "cd": 3.1,
      "equip": "cake",
      "score": 16,
      "in": {
        "pastry": 2,
        "sugar": 1
      },
      "out": {
        "cake": 2
      }
    },
    {
      "key": "tea",
      "name": "下午茶套餐",
      "model": "counter",
      "x": -4,
      "z": 10,
      "color": "#7dd3fc",
      "s": 1.25,
      "reqResearch": "tea",
      "cd": 3.0,
      "equip": "tea",
      "score": 17,
      "in": {
        "pastry": 1,
        "bread": 1
      },
      "out": {
        "tea": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "knead",
      "name": "和面机",
      "ico": "🌀",
      "cost": 190,
      "max": 4
    },
    {
      "key": "oven",
      "name": "多层烤炉",
      "ico": "🔥",
      "cost": 280,
      "max": 4
    },
    {
      "key": "cream",
      "name": "奶油打发机",
      "ico": "🥛",
      "cost": 240,
      "max": 4
    },
    {
      "key": "deco",
      "name": "裱花工作台",
      "ico": "🎨",
      "cost": 330,
      "max": 4
    },
    {
      "key": "display",
      "name": "恒温展示柜",
      "ico": "🪟",
      "cost": 300,
      "max": 4
    },
    {
      "key": "cake",
      "name": "蛋糕工坊",
      "ico": "🎂",
      "cost": 420,
      "max": 4
    },
    {
      "key": "tea",
      "name": "茶歇吧台",
      "ico": "☕",
      "cost": 480,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "yeast",
      "name": "天然酵母",
      "ico": "🧫",
      "cost": 400,
      "desc": "全线产出提升",
      "yield_": 0.12
    },
    {
      "key": "brand",
      "name": "社区口碑",
      "ico": "📣",
      "cost": 610,
      "desc": "招牌面包溢价",
      "req": "yeast",
      "price": {
        "bread": 1.25
      }
    },
    {
      "key": "tea",
      "name": "下午茶企划",
      "ico": "🫖",
      "cost": 740,
      "desc": "解锁下午茶套餐",
      "req": "brand"
    },
    {
      "key": "fame",
      "name": "全城甜点标杆",
      "ico": "👑",
      "cost": 1080,
      "desc": "蛋糕与套餐溢价",
      "req": "tea",
      "price": {
        "cake": 1.3,
        "tea": 1.25
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "街角面包房"
    },
    {
      "p": 2,
      "day": 4,
      "name": "社区烘焙坊"
    },
    {
      "p": 3,
      "day": 8,
      "name": "甜点专门店",
      "research": "yeast"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城甜点标杆",
      "research": "fame",
      "desc": "承接庆典大单"
    }
  ],
  "events": [
    {
      "text": "早餐季来临，面包需求上升",
      "priceMul": {
        "bread": 1.4
      }
    },
    {
      "text": "企业庆典订单 +¥240",
      "cash": 240
    },
    {
      "text": "烤炉检修，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "蛋糕口碑走红，售价 +45%",
      "priceMul": {
        "cake": 1.45
      }
    },
    {
      "text": "下午茶联名收入 +¥160",
      "cash": 160
    },
    {
      "text": "原料涨价 −¥140",
      "cash": -140
    }
  ],
  "sim": {
    "days": 12,
    "dayLength": 76,
    "cash": 3600,
    "rent": 0,
    "rep": 50
  },
  "world": {
    "mode": "third",
    "ground": "#4a3a28",
    "playerColor": "#f4c95d",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "ov": "你是这座立体烘焙工坊的负责人。摄像机随你在第二视角立体空间移动，走到各工位按 E 逐步推进面粉→和面→烤炉→裱花→门店→庆典产业链，再到右侧面板采购原料、按行情出售成品、升级设备、研发新项目、招募员工。每天客流与价格都在变化，达成营收配额，12 天把街角面包房做成全城甜点标杆！",
  "achievements": [
    {
      "key": "first",
      "name": "开张营业",
      "ico": "🥐",
      "desc": "累计完成 10 次烘焙作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "顾客盈门",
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
      "name": "烘焙大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
