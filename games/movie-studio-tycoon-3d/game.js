(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "movie-studio-tycoon-3d",
  "title": "影视制片大亨 3D",
  "seed": 81202,
  "quota": {
    "base": 620,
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
  "bonusRes": "costume",
  "spoilRes": "cut",
  "hazardColor": "#c0b8d0",
  "ground": "#4b4258",
  "playerColor": "#f472b6",
  "decorModels": [
    "building",
    "lamp",
    "sign",
    "flag"
  ],
  "decorColors": [
    "#6b5b80",
    "#f4c95d",
    "#e879a0",
    "#7dd3fc"
  ],
  "res": [
    {
      "key": "script",
      "name": "剧本",
      "ico": "📜",
      "base": 7
    },
    {
      "key": "props",
      "name": "道具",
      "ico": "🎭",
      "base": 6
    },
    {
      "key": "film",
      "name": "胶片",
      "ico": "🎞️",
      "base": 5
    },
    {
      "key": "costume",
      "name": "戏服",
      "ico": "👗",
      "base": 8
    },
    {
      "key": "set",
      "name": "置景",
      "ico": "🏗️",
      "base": 0,
      "buy": false
    },
    {
      "key": "shot",
      "name": "成片素材",
      "ico": "🎥",
      "base": 0,
      "buy": false
    },
    {
      "key": "cut",
      "name": "精剪版",
      "ico": "✂️",
      "base": 0,
      "buy": false
    },
    {
      "key": "short",
      "name": "网络短片",
      "ico": "📱",
      "base": 170,
      "sell": true
    },
    {
      "key": "feature",
      "name": "院线大片",
      "ico": "🍿",
      "base": 250,
      "sell": true
    },
    {
      "key": "gala",
      "name": "首映礼",
      "ico": "🌟",
      "base": 190,
      "sell": true
    }
  ],
  "startInv": {
    "script": 24,
    "props": 20,
    "film": 22,
    "costume": 14
  },
  "stations": [
    {
      "key": "writer",
      "name": "剧本工坊",
      "model": "shelf",
      "x": -9,
      "z": -9,
      "color": "#a78bfa",
      "s": 1.25,
      "cd": 2.2,
      "equip": "writer",
      "score": 9,
      "in": {
        "script": 1
      },
      "out": {
        "set": 2
      }
    },
    {
      "key": "stage",
      "name": "影棚置景",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#86efac",
      "s": 1.25,
      "cd": 2.4,
      "equip": "stage",
      "score": 10,
      "in": {
        "set": 1,
        "props": 1
      },
      "out": {
        "shot": 2
      }
    },
    {
      "key": "camera",
      "name": "摄影拍摄",
      "model": "cashier",
      "x": 5,
      "z": -9,
      "color": "#f4c95d",
      "s": 1.2,
      "cd": 2.7,
      "equip": "camera",
      "score": 14,
      "in": {
        "shot": 1,
        "film": 1
      },
      "out": {
        "cut": 2
      }
    },
    {
      "key": "edit",
      "name": "后期剪辑",
      "model": "counter",
      "x": 10,
      "z": -4,
      "color": "#fb923c",
      "s": 1.25,
      "cd": 2.6,
      "equip": "edit",
      "score": 11,
      "in": {
        "cut": 1,
        "script": 1
      },
      "out": {
        "short": 2
      }
    },
    {
      "key": "premiere",
      "name": "院线发行",
      "model": "oven",
      "x": 10,
      "z": 4,
      "color": "#a5b4fc",
      "s": 1.2,
      "cd": 3.1,
      "equip": "premiere",
      "score": 16,
      "reqResearch": "cinema",
      "in": {
        "cut": 1,
        "costume": 1
      },
      "out": {
        "feature": 2
      }
    },
    {
      "key": "gala",
      "name": "红毯首映",
      "model": "sign",
      "x": 3,
      "z": 10,
      "color": "#f87171",
      "s": 1.25,
      "cd": 2.7,
      "equip": "gala",
      "score": 12,
      "reqResearch": "star",
      "in": {
        "feature": 1,
        "costume": 1
      },
      "out": {
        "gala": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "writer",
      "name": "编剧工作室",
      "ico": "✍️",
      "cost": 200,
      "max": 4
    },
    {
      "key": "stage",
      "name": "数字影棚",
      "ico": "🏗️",
      "cost": 250,
      "max": 4
    },
    {
      "key": "camera",
      "name": "电影摄影机",
      "ico": "🎥",
      "cost": 330,
      "max": 4
    },
    {
      "key": "edit",
      "name": "剪辑调色台",
      "ico": "✂️",
      "cost": 390,
      "max": 4
    },
    {
      "key": "premiere",
      "name": "院线发行部",
      "ico": "🍿",
      "cost": 450,
      "max": 4
    },
    {
      "key": "gala",
      "name": "首映礼堂",
      "ico": "🌟",
      "cost": 280,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "light",
      "name": "灯光美学",
      "ico": "💡",
      "cost": 420,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "cinema",
      "name": "巨幕院线",
      "ico": "🎞️",
      "cost": 640,
      "desc": "院线大片溢价",
      "req": "light",
      "price": {
        "feature": 1.25
      }
    },
    {
      "key": "star",
      "name": "明星宣发",
      "ico": "⭐",
      "cost": 760,
      "desc": "解锁红毯首映",
      "req": "cinema"
    },
    {
      "key": "ip",
      "name": "超级 IP 宇宙",
      "ico": "🏆",
      "cost": 1100,
      "desc": "网络短片溢价",
      "req": "star",
      "price": {
        "short": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "独立制片屋"
    },
    {
      "p": 2,
      "day": 4,
      "name": "商业摄影棚"
    },
    {
      "p": 3,
      "day": 8,
      "name": "影视制作公司",
      "research": "light"
    },
    {
      "p": 4,
      "day": 11,
      "name": "国际影业集团",
      "research": "ip",
      "desc": "年度电影节开幕大单"
    }
  ],
  "events": [
    {
      "text": "暑期档开启，院线大片热卖",
      "priceMul": {
        "feature": 1.4
      }
    },
    {
      "text": "版权预售到账 +¥240",
      "cash": 240
    },
    {
      "text": "外景地天气突变，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "网络平台抢购短片，售价 +45%",
      "priceMul": {
        "short": 1.45
      }
    },
    {
      "text": "赞助商冠名收入 +¥160",
      "cash": 160
    },
    {
      "text": "器材租赁成本回落 −¥140",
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
    "ground": "#4b4258",
    "playerColor": "#f472b6",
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
      "name": "初试身手",
      "ico": "🎯",
      "desc": "累计完成 10 次工位作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "客似云来",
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
      "name": "行业大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
