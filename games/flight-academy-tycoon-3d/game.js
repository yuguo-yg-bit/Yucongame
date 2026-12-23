(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "flight-academy-tycoon-3d",
  "title": "飞行学院大亨 3D",
  "seed": 92401,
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
  "bonusRes": "fuel",
  "spoilRes": "check",
  "hazardColor": "#f87171",
  "ground": "#243b53",
  "playerColor": "#facc15",
  "decorModels": [
    "crate",
    "lamp",
    "flag",
    "barrel"
  ],
  "decorColors": [
    "#a1663a",
    "#f4c95d",
    "#60a5fa",
    "#b45309"
  ],
  "res": [
    {
      "key": "fuel",
      "name": "航空燃油",
      "ico": "🛢️",
      "base": 6
    },
    {
      "key": "manual",
      "name": "飞行教材",
      "ico": "📘",
      "base": 5
    },
    {
      "key": "part",
      "name": "航材配件",
      "ico": "🔩",
      "base": 7
    },
    {
      "key": "uniform",
      "name": "飞行制服",
      "ico": "🧥",
      "base": 6
    },
    {
      "key": "simcode",
      "name": "模拟课包",
      "ico": "💾",
      "base": 8
    },
    {
      "key": "lesson",
      "name": "理论课时",
      "ico": "🎓",
      "base": 0,
      "buy": false
    },
    {
      "key": "simhour",
      "name": "模拟机时",
      "ico": "🕹️",
      "base": 0,
      "buy": false
    },
    {
      "key": "check",
      "name": "航医评估",
      "ico": "🩺",
      "base": 0,
      "buy": false
    },
    {
      "key": "cadet",
      "name": "结业学员",
      "ico": "👨‍✈️",
      "base": 0,
      "buy": false
    },
    {
      "key": "private",
      "name": "私照培训班",
      "ico": "🪪",
      "base": 175,
      "sell": true
    },
    {
      "key": "charter",
      "name": "航司委培班",
      "ico": "🛫",
      "base": 195,
      "sell": true
    },
    {
      "key": "commercial",
      "name": "商照定向班",
      "ico": "✈️",
      "base": 230,
      "sell": true
    }
  ],
  "startInv": {
    "fuel": 24,
    "manual": 22,
    "part": 20,
    "uniform": 18,
    "simcode": 16
  },
  "stations": [
    {
      "key": "ground",
      "name": "理论课堂",
      "model": "shelf",
      "x": -9,
      "z": -9,
      "color": "#93c5fd",
      "s": 1.25,
      "cd": 2.2,
      "equip": "ground",
      "score": 9,
      "in": {
        "manual": 1,
        "simcode": 1
      },
      "out": {
        "lesson": 2
      }
    },
    {
      "key": "sim",
      "name": "模拟机库",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#fbbf24",
      "s": 1.25,
      "cd": 2.5,
      "equip": "sim",
      "score": 11,
      "in": {
        "lesson": 1,
        "fuel": 1
      },
      "out": {
        "simhour": 2
      }
    },
    {
      "key": "checkup",
      "name": "航医体检",
      "model": "bed",
      "x": 5,
      "z": -9,
      "color": "#6ee7b7",
      "s": 1.2,
      "cd": 2.3,
      "equip": "checkup",
      "score": 10,
      "in": {
        "simhour": 1,
        "uniform": 1
      },
      "out": {
        "check": 2
      }
    },
    {
      "key": "flight",
      "name": "真机带飞",
      "model": "rocket",
      "x": 10,
      "z": -4,
      "color": "#60a5fa",
      "s": 1.25,
      "cd": 2.8,
      "equip": "flight",
      "score": 15,
      "in": {
        "simhour": 1,
        "part": 1,
        "fuel": 1
      },
      "out": {
        "cadet": 2
      }
    },
    {
      "key": "private",
      "name": "私照考核",
      "model": "counter",
      "x": 10,
      "z": 4,
      "color": "#f472b6",
      "s": 1.2,
      "cd": 2.7,
      "equip": "private",
      "score": 13,
      "reqResearch": "license",
      "in": {
        "cadet": 1,
        "check": 1
      },
      "out": {
        "private": 2
      }
    },
    {
      "key": "commercial",
      "name": "商照进阶",
      "model": "flag",
      "x": 3,
      "z": 10,
      "color": "#c084fc",
      "s": 1.25,
      "cd": 3.0,
      "equip": "commercial",
      "score": 18,
      "reqResearch": "airline",
      "in": {
        "cadet": 1,
        "simhour": 1,
        "check": 1
      },
      "out": {
        "commercial": 2
      }
    },
    {
      "key": "charter",
      "name": "航司委培",
      "model": "portal",
      "x": -5,
      "z": 9,
      "color": "#7dd3fc",
      "s": 1.2,
      "cd": 3.1,
      "equip": "charter",
      "score": 20,
      "reqResearch": "contract",
      "in": {
        "cadet": 1,
        "commercial": 1
      },
      "out": {
        "charter": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "ground",
      "name": "智能教学屏",
      "ico": "📘",
      "cost": 200,
      "max": 4
    },
    {
      "key": "sim",
      "name": "全动模拟机",
      "ico": "🕹️",
      "cost": 260,
      "max": 4
    },
    {
      "key": "checkup",
      "name": "航医检测舱",
      "ico": "🩺",
      "cost": 250,
      "max": 4
    },
    {
      "key": "flight",
      "name": "双发教练机",
      "ico": "✈️",
      "cost": 360,
      "max": 4
    },
    {
      "key": "private",
      "name": "私照考务台",
      "ico": "🪪",
      "cost": 300,
      "max": 4
    },
    {
      "key": "commercial",
      "name": "商照训练中心",
      "ico": "🎓",
      "cost": 460,
      "max": 4
    },
    {
      "key": "charter",
      "name": "航司合作中心",
      "ico": "🤝",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "safe",
      "name": "安全飞行体系",
      "ico": "🛡️",
      "cost": 420,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "license",
      "name": "私照考核资质",
      "ico": "🪪",
      "cost": 640,
      "desc": "解锁私照培训班",
      "req": "safe",
      "price": {
        "private": 1.2
      }
    },
    {
      "key": "airline",
      "name": "商照进阶课程",
      "ico": "✈️",
      "cost": 780,
      "desc": "解锁商照定向班",
      "req": "license"
    },
    {
      "key": "contract",
      "name": "航司委培协议",
      "ico": "🤝",
      "cost": 1080,
      "desc": "解锁航司委培班",
      "req": "airline",
      "price": {
        "charter": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区飞行俱乐部"
    },
    {
      "p": 2,
      "day": 4,
      "name": "市郊航校"
    },
    {
      "p": 3,
      "day": 8,
      "name": "区域飞行学院",
      "research": "safe"
    },
    {
      "p": 4,
      "day": 11,
      "name": "国际民航培训集团",
      "research": "contract",
      "desc": "承接各大航空公司委培订单"
    }
  ],
  "events": [
    {
      "text": "航季校招启动，私照培训班需求上升",
      "priceMul": {
        "private": 1.4
      }
    },
    {
      "text": "地方民航局拨付实训补贴 +¥240",
      "cash": 240
    },
    {
      "text": "机场安检升级，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "航空展临近，商照定向班 +45%",
      "priceMul": {
        "commercial": 1.45
      }
    },
    {
      "text": "航材集采返点 +¥160",
      "cash": 160
    },
    {
      "text": "机库维护费用上升 −¥140",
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
    "ground": "#243b53",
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
      "name": "初次起飞",
      "ico": "🎯",
      "desc": "累计完成 10 次工位作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "首批毕业",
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
      "name": "教学先锋",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "金牌教员团",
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
      "name": "航空大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
