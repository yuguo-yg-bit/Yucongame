(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "mushroom-cultivation-tycoon-3d",
  "name": "菌菇培育大亨 3D",
  "title": "菌菇培育大亨 3D",
  "seed": 95271,
  "quota": {
    "base": 580,
    "grow": 125,
    "bonus": 180,
    "boss": 840
  },
  "maxWorkers": 3,
  "hireCost": 340,
  "workerWage": 58,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "gem",
  "bonusRes": "spawn",
  "spoilRes": "fresh",
  "hazardColor": "#a16207",
  "ground": "#4e5d45",
  "playerColor": "#a3e635",
  "decorModels": [
    "mushroom",
    "tree",
    "crate",
    "barrel"
  ],
  "decorColors": [
    "#c084fc",
    "#3f6b4b",
    "#a1663a",
    "#d9a066"
  ],
  "res": [
    {
      "key": "spawn",
      "name": "原种菌丝",
      "ico": "🧫",
      "base": 5
    },
    {
      "key": "substrate",
      "name": "木屑基质",
      "ico": "🪵",
      "base": 6
    },
    {
      "key": "steril",
      "name": "灭菌包材",
      "ico": "🧴",
      "base": 5
    },
    {
      "key": "humid",
      "name": "雾化耗材",
      "ico": "💧",
      "base": 6
    },
    {
      "key": "pack",
      "name": "保鲜礼盒",
      "ico": "📦",
      "base": 5
    },
    {
      "key": "jar",
      "name": "菌汤料包",
      "ico": "🫙",
      "base": 7
    },
    {
      "key": "bag",
      "name": "接种菌袋",
      "ico": "🌱",
      "base": 0,
      "buy": false
    },
    {
      "key": "run",
      "name": "发菌菌棒",
      "ico": "🍄",
      "base": 0,
      "buy": false
    },
    {
      "key": "fresh",
      "name": "鲜采菌菇",
      "ico": "🥬",
      "base": 0,
      "buy": false
    },
    {
      "key": "dried",
      "name": "烘干山珍",
      "ico": "🍂",
      "base": 0,
      "buy": false
    },
    {
      "key": "gift",
      "name": "山珍礼盒",
      "ico": "🎁",
      "base": 190,
      "sell": true
    },
    {
      "key": "soup",
      "name": "菌汤料理包",
      "ico": "🍲",
      "base": 225,
      "sell": true
    },
    {
      "key": "organic",
      "name": "有机菌菇宴",
      "ico": "🏆",
      "base": 260,
      "sell": true
    }
  ],
  "startInv": {
    "spawn": 24,
    "substrate": 22,
    "steril": 20,
    "humid": 20,
    "pack": 20,
    "jar": 18
  },
  "stations": [
    {
      "key": "expand",
      "name": "菌种扩繁",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#a78bfa",
      "s": 1.25,
      "cd": 2.2,
      "equip": "expand",
      "score": 10,
      "in": {
        "spawn": 1,
        "substrate": 1
      },
      "out": {
        "bag": 2
      }
    },
    {
      "key": "sterile",
      "name": "基质灭菌",
      "model": "oven",
      "x": -2,
      "z": -10,
      "color": "#f97316",
      "s": 1.25,
      "cd": 2.3,
      "equip": "sterile",
      "score": 11,
      "in": {
        "bag": 1,
        "steril": 1
      },
      "out": {
        "run": 2
      }
    },
    {
      "key": "inoculate",
      "name": "控温发菌",
      "model": "sink",
      "x": 5,
      "z": -9,
      "color": "#38bdf8",
      "s": 1.2,
      "cd": 2.4,
      "equip": "inoculate",
      "score": 12,
      "in": {
        "run": 1,
        "humid": 1
      },
      "out": {
        "fresh": 2
      }
    },
    {
      "key": "harvest",
      "name": "出菇采收",
      "model": "table",
      "x": 10,
      "z": -4,
      "color": "#84cc16",
      "s": 1.25,
      "cd": 2.5,
      "equip": "harvest",
      "score": 13,
      "in": {
        "fresh": 1,
        "substrate": 1
      },
      "out": {
        "dried": 2
      }
    },
    {
      "key": "gift",
      "name": "山珍礼盒",
      "model": "counter",
      "x": 10,
      "z": 4,
      "color": "#f472b6",
      "s": 1.2,
      "cd": 2.7,
      "equip": "gift",
      "score": 16,
      "reqResearch": "gift",
      "in": {
        "dried": 1,
        "pack": 1
      },
      "out": {
        "gift": 2
      }
    },
    {
      "key": "soup",
      "name": "菌汤工坊",
      "model": "shelf",
      "x": 3,
      "z": 10,
      "color": "#fb923c",
      "s": 1.25,
      "cd": 2.9,
      "equip": "soup",
      "score": 18,
      "reqResearch": "soup",
      "in": {
        "dried": 1,
        "jar": 1,
        "pack": 1
      },
      "out": {
        "soup": 2
      }
    },
    {
      "key": "feast",
      "name": "有机菌菇宴",
      "model": "portal",
      "x": -5,
      "z": 9,
      "color": "#facc15",
      "s": 1.2,
      "cd": 3.1,
      "equip": "feast",
      "score": 21,
      "reqResearch": "feast",
      "in": {
        "soup": 1,
        "gift": 1,
        "pack": 1
      },
      "out": {
        "organic": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "expand",
      "name": "无菌扩繁舱",
      "ico": "⚙️",
      "cost": 200,
      "max": 4
    },
    {
      "key": "sterile",
      "name": "高压灭菌釜",
      "ico": "🔥",
      "cost": 240,
      "max": 4
    },
    {
      "key": "inoculate",
      "name": "智能出菇房",
      "ico": "💧",
      "cost": 260,
      "max": 4
    },
    {
      "key": "harvest",
      "name": "自动采收线",
      "ico": "🧺",
      "cost": 300,
      "max": 4
    },
    {
      "key": "gift",
      "name": "礼盒封装台",
      "ico": "🎁",
      "cost": 320,
      "max": 4
    },
    {
      "key": "soup",
      "name": "菌汤熬制锅",
      "ico": "🍲",
      "cost": 440,
      "max": 4
    },
    {
      "key": "feast",
      "name": "生态宴席厅",
      "ico": "🏆",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "humid",
      "name": "恒湿育菇体系",
      "ico": "🛡️",
      "cost": 410,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "gift",
      "name": "山珍伴手礼",
      "ico": "🎁",
      "cost": 620,
      "desc": "解锁山珍礼盒",
      "req": "humid",
      "price": {
        "gift": 1.2
      }
    },
    {
      "key": "soup",
      "name": "菌汤秘方",
      "ico": "🍲",
      "cost": 780,
      "desc": "解锁菌汤料理包",
      "req": "gift"
    },
    {
      "key": "feast",
      "name": "有机生态认证",
      "ico": "🏆",
      "cost": 1060,
      "desc": "解锁有机菌菇宴",
      "req": "soup",
      "price": {
        "organic": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "林间菇棚"
    },
    {
      "p": 2,
      "day": 4,
      "name": "菌菇培育基地"
    },
    {
      "p": 3,
      "day": 8,
      "name": "山珍加工工坊",
      "research": "humid"
    },
    {
      "p": 4,
      "day": 11,
      "name": "生态菌业品牌",
      "research": "feast",
      "desc": "主办城市菌菇美食节"
    }
  ],
  "events": [
    {
      "text": "山珍礼盒季开启，礼盒需求上升",
      "priceMul": {
        "gift": 1.4
      }
    },
    {
      "text": "林下经济补贴拨付 +¥240",
      "cash": 240
    },
    {
      "text": "连日阴雨，菇房湿度过高，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "菌汤料理走红网络，料理包 +45%",
      "priceMul": {
        "soup": 1.45
      }
    },
    {
      "text": "农超对接返点 +¥160",
      "cash": 160
    },
    {
      "text": "灭菌设备检修 −¥140",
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
    "ground": "#4e5d45",
    "playerColor": "#a3e635",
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
      "name": "初次采菇",
      "ico": "🎯",
      "desc": "累计完成 10 次工位作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "山珍出山",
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
      "name": "育菇专家",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "菇棚战队",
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
      "name": "菌业大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
