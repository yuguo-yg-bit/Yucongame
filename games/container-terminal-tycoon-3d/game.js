(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "container-terminal-tycoon-3d",
  "title": "集装箱码头大亨 3D",
  "seed": 72041,
  "quota": {
    "base": 680,
    "grow": 145,
    "bonus": 200,
    "boss": 960
  },
  "maxWorkers": 3,
  "hireCost": 350,
  "workerWage": 60,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "bonusRes": "empty",
  "spoilRes": "container",
  "hazardColor": "#facc15",
  "ground": "#2b4652",
  "playerColor": "#facc15",
  "decorModels": [
    "fence",
    "barrel",
    "crate",
    "lamp"
  ],
  "decorColors": [
    "#a1663a",
    "#7dd3fc",
    "#facc15",
    "#86efac"
  ],
  "res": [
    {
      "key": "empty",
      "name": "空箱调运",
      "ico": "📦",
      "base": 7
    },
    {
      "key": "fuel",
      "name": "岸桥燃油",
      "ico": "⛽",
      "base": 6
    },
    {
      "key": "seal",
      "name": "关封单证",
      "ico": "📄",
      "base": 7
    },
    {
      "key": "labor",
      "name": "装卸班组",
      "ico": "👷",
      "base": 8
    },
    {
      "key": "slot",
      "name": "舱位配额",
      "ico": "🎫",
      "base": 9
    },
    {
      "key": "reefer",
      "name": "冷藏插电",
      "ico": "🔌",
      "base": 8
    },
    {
      "key": "container",
      "name": "标准重箱",
      "ico": "📦",
      "base": 0,
      "buy": false
    },
    {
      "key": "inspected",
      "name": "查验放行箱",
      "ico": "✅",
      "base": 0,
      "buy": false
    },
    {
      "key": "export",
      "name": "外贸出口箱",
      "ico": "🚢",
      "base": 195,
      "sell": true
    },
    {
      "key": "cold",
      "name": "冷链冷藏箱",
      "ico": "❄️",
      "base": 235,
      "sell": true
    },
    {
      "key": "express",
      "name": "快航拼箱",
      "ico": "⚡",
      "base": 265,
      "sell": true
    }
  ],
  "startInv": {
    "empty": 26,
    "fuel": 22,
    "seal": 20,
    "labor": 20,
    "slot": 18,
    "reefer": 16
  },
  "stations": [
    {
      "key": "berth",
      "name": "泊位靠泊引导",
      "model": "sign",
      "x": -9,
      "z": -9,
      "color": "#7dd3fc",
      "s": 1.25,
      "cd": 2.2,
      "equip": "berth",
      "score": 9,
      "in": {
        "empty": 1,
        "fuel": 1
      },
      "out": {
        "container": 2
      }
    },
    {
      "key": "crane",
      "name": "岸桥吊装作业",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#facc15",
      "s": 1.3,
      "cd": 2.4,
      "equip": "crane",
      "score": 11,
      "in": {
        "container": 1,
        "labor": 1
      },
      "out": {
        "inspected": 2
      }
    },
    {
      "key": "yard",
      "name": "堆场分区排版",
      "model": "crate",
      "x": 5,
      "z": -9,
      "color": "#86efac",
      "s": 1.25,
      "cd": 2.5,
      "equip": "yard",
      "score": 13,
      "in": {
        "inspected": 1,
        "seal": 1
      },
      "out": {
        "export": 2
      }
    },
    {
      "key": "customs",
      "name": "海关查验放行",
      "model": "counter",
      "x": 10,
      "z": -4,
      "color": "#fde68a",
      "s": 1.25,
      "cd": 2.6,
      "equip": "customs",
      "score": 14,
      "in": {
        "inspected": 1,
        "seal": 1
      },
      "out": {
        "container": 2
      },
      "reqResearch": "clear"
    },
    {
      "key": "reefer",
      "name": "冷藏箱插电",
      "model": "barrel",
      "x": 10,
      "z": 4,
      "color": "#a5f3fc",
      "s": 1.2,
      "cd": 2.7,
      "equip": "reefer",
      "score": 15,
      "in": {
        "export": 1,
        "reefer": 1
      },
      "out": {
        "cold": 2
      },
      "reqResearch": "coldchain"
    },
    {
      "key": "truck",
      "name": "集卡提箱发运",
      "model": "car",
      "x": 3,
      "z": 10,
      "color": "#fb923c",
      "s": 1.3,
      "cd": 2.9,
      "equip": "truck",
      "score": 18,
      "in": {
        "export": 1,
        "slot": 1
      },
      "out": {
        "express": 2
      },
      "reqResearch": "fastlane"
    },
    {
      "key": "liner",
      "name": "远洋干线签约",
      "model": "chest",
      "x": -5,
      "z": 9,
      "color": "#c084fc",
      "s": 1.25,
      "cd": 3.1,
      "equip": "liner",
      "score": 20,
      "in": {
        "cold": 1,
        "export": 1
      },
      "out": {
        "export": 3
      },
      "reqResearch": "global"
    }
  ],
  "equipList": [
    {
      "key": "berth",
      "name": "自动化泊位导引",
      "ico": "⚓",
      "cost": 210,
      "max": 4
    },
    {
      "key": "crane",
      "name": "双小车岸桥",
      "ico": "🏗️",
      "cost": 260,
      "max": 4
    },
    {
      "key": "yard",
      "name": "智能堆场龙门吊",
      "ico": "📦",
      "cost": 310,
      "max": 4
    },
    {
      "key": "customs",
      "name": "无纸化通关系统",
      "ico": "🛃",
      "cost": 340,
      "max": 4
    },
    {
      "key": "reefer",
      "name": "智能冷箱监控",
      "ico": "❄️",
      "cost": 390,
      "max": 4
    },
    {
      "key": "truck",
      "name": "无人集卡编队",
      "ico": "🚚",
      "cost": 460,
      "max": 4
    },
    {
      "key": "liner",
      "name": "远洋干线联盟",
      "ico": "🚢",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "clear",
      "name": "智慧海关查验",
      "ico": "🛃",
      "cost": 430,
      "desc": "解锁海关查验放行"
    },
    {
      "key": "coldchain",
      "name": "冷链插电技术",
      "ico": "🔌",
      "cost": 650,
      "desc": "解锁冷藏箱插电",
      "req": "clear",
      "price": {
        "cold": 1.2
      }
    },
    {
      "key": "fastlane",
      "name": "港区快速通道",
      "ico": "⚡",
      "cost": 790,
      "desc": "解锁集卡快航拼箱",
      "req": "coldchain"
    },
    {
      "key": "global",
      "name": "国际枢纽港协议",
      "ico": "🏆",
      "cost": 1100,
      "desc": "解锁远洋干线签约",
      "req": "fastlane",
      "price": {
        "export": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "支线内贸小码头"
    },
    {
      "p": 2,
      "day": 4,
      "name": "区域集装箱作业区"
    },
    {
      "p": 3,
      "day": 8,
      "name": "现代化深水集装箱港",
      "research": "clear"
    },
    {
      "p": 4,
      "day": 11,
      "name": "国际集装箱枢纽港",
      "research": "global",
      "desc": "远洋干线与冷链全开"
    }
  ],
  "events": [
    {
      "text": "外贸出货高峰，外贸出口箱 +40%",
      "priceMul": {
        "export": 1.4
      }
    },
    {
      "text": "港区设备补贴 +¥250",
      "cash": 250
    },
    {
      "text": "台风预警，装卸疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "跨境电商大促，快航拼箱 +45%",
      "priceMul": {
        "express": 1.45
      }
    },
    {
      "text": "空箱调运返点 +¥170",
      "cash": 170
    },
    {
      "text": "燃油附加费上涨 −¥140",
      "cash": -140
    }
  ],
  "sim": {
    "days": 12,
    "dayLength": 76,
    "cash": 4200,
    "rent": 0,
    "rep": 50
  },
  "world": {
    "mode": "third",
    "ground": "#2b4652",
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
      "name": "码头熟手",
      "ico": "🎯",
      "desc": "累计完成 10 次工位作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "远洋畅销",
      "ico": "📤",
      "desc": "累计完成 25 单出货",
      "test": function(s,g){return s.totalSold>=25;}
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
      "name": "智慧港口",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "装卸铁军",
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
      "name": "枢纽港大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
