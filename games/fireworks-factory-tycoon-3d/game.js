(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "fireworks-factory-tycoon-3d",
  "seed": 91301,
  "quota": {
    "base": 620,
    "grow": 135,
    "bonus": 190,
    "boss": 900
  },
  "maxWorkers": 3,
  "hireCost": 350,
  "workerWage": 60,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "bonusRes": "powder",
  "spoilRes": "charge",
  "hazardColor": "#f87171",
  "ground": "#3d3f52",
  "playerColor": "#facc15",
  "decorModels": [
    "crate",
    "barrel",
    "lamp",
    "flag"
  ],
  "decorColors": [
    "#a1663a",
    "#b45309",
    "#f4c95d",
    "#f472b6"
  ],
  "res": [
    {
      "key": "nitrate",
      "name": "硝石",
      "ico": "🧪",
      "base": 6
    },
    {
      "key": "sulfur",
      "name": "硫磺",
      "ico": "🟡",
      "base": 5
    },
    {
      "key": "tube",
      "name": "纸筒",
      "ico": "📜",
      "base": 7
    },
    {
      "key": "fuse",
      "name": "引线",
      "ico": "🧵",
      "base": 6
    },
    {
      "key": "pigment",
      "name": "色粉",
      "ico": "🎨",
      "base": 8
    },
    {
      "key": "powder",
      "name": "安全药粉",
      "ico": "✨",
      "base": 0,
      "buy": false
    },
    {
      "key": "shell",
      "name": "筒坯",
      "ico": "🧻",
      "base": 0,
      "buy": false
    },
    {
      "key": "charge",
      "name": "礼花半成品",
      "ico": "🎇",
      "base": 0,
      "buy": false
    },
    {
      "key": "firework",
      "name": "成品礼花",
      "ico": "🎆",
      "base": 0,
      "buy": false
    },
    {
      "key": "show",
      "name": "夜场焰火",
      "ico": "🌃",
      "base": 180,
      "sell": true
    },
    {
      "key": "gala",
      "name": "庆典大秀",
      "ico": "🏙️",
      "base": 235,
      "sell": true
    },
    {
      "key": "custom",
      "name": "定制礼花",
      "ico": "💐",
      "base": 165,
      "sell": true
    }
  ],
  "startInv": {
    "nitrate": 24,
    "sulfur": 22,
    "tube": 20,
    "fuse": 20,
    "pigment": 16
  },
  "stations": [
    {
      "key": "mill",
      "name": "配料研磨",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#fb923c",
      "s": 1.25,
      "cd": 2.2,
      "equip": "mill",
      "score": 9,
      "in": {
        "nitrate": 1,
        "sulfur": 1
      },
      "out": {
        "powder": 2
      }
    },
    {
      "key": "roll",
      "name": "卷筒成型",
      "model": "shelf",
      "x": -2,
      "z": -10,
      "color": "#86efac",
      "s": 1.25,
      "cd": 2.4,
      "equip": "roll",
      "score": 10,
      "in": {
        "tube": 1,
        "powder": 1
      },
      "out": {
        "shell": 2
      }
    },
    {
      "key": "pack",
      "name": "装药压药",
      "model": "oven",
      "x": 5,
      "z": -9,
      "color": "#f87171",
      "s": 1.2,
      "cd": 2.7,
      "equip": "pack",
      "score": 14,
      "in": {
        "shell": 1,
        "powder": 1
      },
      "out": {
        "charge": 2
      }
    },
    {
      "key": "fusework",
      "name": "引线装配",
      "model": "counter",
      "x": 10,
      "z": -4,
      "color": "#f4c95d",
      "s": 1.25,
      "cd": 2.6,
      "equip": "fusework",
      "score": 11,
      "in": {
        "charge": 1,
        "fuse": 1
      },
      "out": {
        "firework": 2
      }
    },
    {
      "key": "nightshow",
      "name": "夜场燃放",
      "model": "flag",
      "x": 10,
      "z": 4,
      "color": "#c084fc",
      "s": 1.2,
      "cd": 3.0,
      "equip": "nightshow",
      "score": 16,
      "reqResearch": "night",
      "in": {
        "firework": 1,
        "pigment": 1
      },
      "out": {
        "show": 2
      }
    },
    {
      "key": "gala",
      "name": "庆典大秀",
      "model": "portal",
      "x": 3,
      "z": 10,
      "color": "#f472b6",
      "s": 1.25,
      "cd": 3.2,
      "equip": "gala",
      "score": 18,
      "reqResearch": "grand",
      "in": {
        "firework": 1,
        "show": 1
      },
      "out": {
        "gala": 2
      }
    },
    {
      "key": "custom",
      "name": "定制礼花",
      "model": "rocket",
      "x": -5,
      "z": 9,
      "color": "#7dd3fc",
      "s": 1.2,
      "cd": 2.8,
      "equip": "custom",
      "score": 13,
      "reqResearch": "brand",
      "in": {
        "firework": 1,
        "pigment": 1
      },
      "out": {
        "custom": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "mill",
      "name": "防爆研磨机",
      "ico": "⚙️",
      "cost": 200,
      "max": 4
    },
    {
      "key": "roll",
      "name": "自动卷筒线",
      "ico": "📜",
      "cost": 260,
      "max": 4
    },
    {
      "key": "pack",
      "name": "数控压药台",
      "ico": "🔧",
      "cost": 330,
      "max": 4
    },
    {
      "key": "fusework",
      "name": "高速装引线机",
      "ico": "🧵",
      "cost": 380,
      "max": 4
    },
    {
      "key": "nightshow",
      "name": "滨江燃放台",
      "ico": "🌃",
      "cost": 440,
      "max": 4
    },
    {
      "key": "gala",
      "name": "大型焰火编队",
      "ico": "🎆",
      "cost": 520,
      "max": 4
    },
    {
      "key": "custom",
      "name": "主题定制工位",
      "ico": "💐",
      "cost": 300,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "safe",
      "name": "安全配方体系",
      "ico": "🛡️",
      "cost": 420,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "night",
      "name": "夜场燃放许可",
      "ico": "🌃",
      "cost": 640,
      "desc": "解锁夜场焰火",
      "req": "safe",
      "price": {
        "show": 1.2
      }
    },
    {
      "key": "grand",
      "name": "庆典编队烟花",
      "ico": "🎇",
      "cost": 780,
      "desc": "解锁庆典大秀",
      "req": "night"
    },
    {
      "key": "brand",
      "name": "主题定制品牌",
      "ico": "💐",
      "cost": 1080,
      "desc": "定制礼花溢价",
      "req": "grand",
      "price": {
        "custom": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "街边花炮铺"
    },
    {
      "p": 2,
      "day": 4,
      "name": "城郊烟花工坊"
    },
    {
      "p": 3,
      "day": 8,
      "name": "滨江焰火公司",
      "research": "safe"
    },
    {
      "p": 4,
      "day": 11,
      "name": "国际焰火演艺集团",
      "research": "brand",
      "desc": "承接跨年大型烟花大秀"
    }
  ],
  "events": [
    {
      "text": "跨年夜临近，夜场焰火需求上升",
      "priceMul": {
        "show": 1.4
      }
    },
    {
      "text": "市政签订庆典演出合同 +¥240",
      "cash": 240
    },
    {
      "text": "安全巡检，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "婚庆旺季，定制礼花 +45%",
      "priceMul": {
        "custom": 1.45
      }
    },
    {
      "text": "原料集采返点 +¥160",
      "cash": 160
    },
    {
      "text": "仓储保费上升 −¥140",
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
    "ground": "#3d3f52",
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
      "name": "初试烟火",
      "ico": "🎯",
      "desc": "累计完成 10 次工位作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "节庆订单",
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
      "name": "焰火大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
