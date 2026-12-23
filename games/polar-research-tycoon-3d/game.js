(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "polar-research-tycoon-3d",
  "title": "极地科考大亨 3D",
  "seed": 92402,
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
  "bonusModel": "crystal",
  "bonusRes": "diesel",
  "spoilRes": "specimen",
  "hazardColor": "#fb7185",
  "ground": "#cfe3ef",
  "playerColor": "#f97316",
  "decorModels": [
    "ice",
    "crystal",
    "pine",
    "barrel"
  ],
  "decorColors": [
    "#bae6fd",
    "#7dd3fc",
    "#2e6b57",
    "#f97316"
  ],
  "res": [
    {
      "key": "diesel",
      "name": "科考柴油",
      "ico": "🛢️",
      "base": 6
    },
    {
      "key": "steel",
      "name": "耐寒钢材",
      "ico": "🔩",
      "base": 7
    },
    {
      "key": "ration",
      "name": "极地口粮",
      "ico": "🍲",
      "base": 5
    },
    {
      "key": "sensor",
      "name": "探测元件",
      "ico": "📡",
      "base": 8
    },
    {
      "key": "seal",
      "name": "密封件",
      "ico": "🧰",
      "base": 6
    },
    {
      "key": "core",
      "name": "冰芯样本",
      "ico": "🧊",
      "base": 0,
      "buy": false
    },
    {
      "key": "data",
      "name": "观测数据",
      "ico": "📊",
      "base": 0,
      "buy": false
    },
    {
      "key": "specimen",
      "name": "生物样本",
      "ico": "🔬",
      "base": 0,
      "buy": false
    },
    {
      "key": "report",
      "name": "科研报告",
      "ico": "📑",
      "base": 0,
      "buy": false
    },
    {
      "key": "grant",
      "name": "科研经费拨款",
      "ico": "💰",
      "base": 180,
      "sell": true
    },
    {
      "key": "expedition",
      "name": "国际合作考察",
      "ico": "🚩",
      "base": 200,
      "sell": true
    },
    {
      "key": "patent",
      "name": "极地技术专利",
      "ico": "📜",
      "base": 235,
      "sell": true
    }
  ],
  "startInv": {
    "diesel": 24,
    "steel": 22,
    "ration": 20,
    "sensor": 18,
    "seal": 20
  },
  "stations": [
    {
      "key": "drill",
      "name": "冰芯钻探",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#38bdf8",
      "s": 1.25,
      "cd": 2.3,
      "equip": "drill",
      "score": 10,
      "in": {
        "diesel": 1,
        "steel": 1
      },
      "out": {
        "core": 2
      }
    },
    {
      "key": "weather",
      "name": "气象观测",
      "model": "lamp",
      "x": -2,
      "z": -10,
      "color": "#fbbf24",
      "s": 1.25,
      "cd": 2.2,
      "equip": "weather",
      "score": 9,
      "in": {
        "sensor": 1,
        "diesel": 1
      },
      "out": {
        "data": 2
      }
    },
    {
      "key": "bio",
      "name": "样本采集",
      "model": "sink",
      "x": 5,
      "z": -9,
      "color": "#34d399",
      "s": 1.2,
      "cd": 2.4,
      "equip": "bio",
      "score": 10,
      "in": {
        "ration": 1,
        "seal": 1
      },
      "out": {
        "specimen": 2
      }
    },
    {
      "key": "lab",
      "name": "低温化验",
      "model": "oven",
      "x": 10,
      "z": -4,
      "color": "#818cf8",
      "s": 1.25,
      "cd": 2.8,
      "equip": "lab",
      "score": 15,
      "in": {
        "core": 1,
        "specimen": 1
      },
      "out": {
        "report": 2
      }
    },
    {
      "key": "grant",
      "name": "经费申报",
      "model": "counter",
      "x": 10,
      "z": 4,
      "color": "#f472b6",
      "s": 1.2,
      "cd": 2.7,
      "equip": "grant",
      "score": 14,
      "reqResearch": "grant",
      "in": {
        "report": 1,
        "data": 1
      },
      "out": {
        "grant": 2
      }
    },
    {
      "key": "patent",
      "name": "技术专利",
      "model": "shelf",
      "x": 3,
      "z": 10,
      "color": "#c084fc",
      "s": 1.25,
      "cd": 3.0,
      "equip": "patent",
      "score": 18,
      "reqResearch": "patent",
      "in": {
        "report": 1,
        "core": 1,
        "data": 1
      },
      "out": {
        "patent": 2
      }
    },
    {
      "key": "expedition",
      "name": "联合科考",
      "model": "portal",
      "x": -5,
      "z": 9,
      "color": "#7dd3fc",
      "s": 1.2,
      "cd": 3.1,
      "equip": "expedition",
      "score": 20,
      "reqResearch": "global",
      "in": {
        "report": 1,
        "specimen": 1,
        "data": 1
      },
      "out": {
        "expedition": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "drill",
      "name": "深冰钻机",
      "ico": "⛏️",
      "cost": 200,
      "max": 4
    },
    {
      "key": "weather",
      "name": "自动气象站",
      "ico": "📡",
      "cost": 240,
      "max": 4
    },
    {
      "key": "bio",
      "name": "极地采样车",
      "ico": "🔬",
      "cost": 260,
      "max": 4
    },
    {
      "key": "lab",
      "name": "低温实验舱",
      "ico": "🧪",
      "cost": 360,
      "max": 4
    },
    {
      "key": "grant",
      "name": "课题申报中心",
      "ico": "📑",
      "cost": 300,
      "max": 4
    },
    {
      "key": "patent",
      "name": "专利转化中心",
      "ico": "📜",
      "cost": 460,
      "max": 4
    },
    {
      "key": "expedition",
      "name": "国际联络站",
      "ico": "🚩",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "cold",
      "name": "极寒保障体系",
      "ico": "🛡️",
      "cost": 420,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "grant",
      "name": "国家课题申报",
      "ico": "💰",
      "cost": 640,
      "desc": "解锁经费申报",
      "req": "cold",
      "price": {
        "grant": 1.2
      }
    },
    {
      "key": "patent",
      "name": "冰芯专利技术",
      "ico": "📜",
      "cost": 780,
      "desc": "解锁技术专利",
      "req": "grant"
    },
    {
      "key": "global",
      "name": "国际科考联盟",
      "ico": "🌐",
      "cost": 1080,
      "desc": "解锁联合科考",
      "req": "patent",
      "price": {
        "expedition": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "前沿观测帐篷"
    },
    {
      "p": 2,
      "day": 4,
      "name": "冰川科考营地"
    },
    {
      "p": 3,
      "day": 8,
      "name": "极地科研站",
      "research": "cold"
    },
    {
      "p": 4,
      "day": 11,
      "name": "国际极地科研城",
      "research": "global",
      "desc": "主导多国联合冰盖科考计划"
    }
  ],
  "events": [
    {
      "text": "极昼观测窗口开启，观测数据需求上升",
      "priceMul": {
        "grant": 1.4
      }
    },
    {
      "text": "国际科考基金拨付 +¥240",
      "cash": 240
    },
    {
      "text": "暴风雪来袭，设备巡检疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "冰芯样本走红，极地技术专利 +45%",
      "priceMul": {
        "patent": 1.45
      }
    },
    {
      "text": "补给船抵达，物资集采返点 +¥160",
      "cash": 160
    },
    {
      "text": "取暖能耗上升 −¥140",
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
    "ground": "#cfe3ef",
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
      "name": "初次钻探",
      "ico": "🎯",
      "desc": "累计完成 10 次工位作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "成果转化",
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
      "name": "科研先锋",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "科考战队",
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
      "name": "极地大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
