(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "pet-clinic-tycoon-3d",
  "title": "宠物诊所大亨 3D",
  "seed": 72101,
  "quota": {
    "base": 620,
    "grow": 135,
    "bonus": 180,
    "boss": 880
  },
  "maxWorkers": 3,
  "hireCost": 340,
  "workerWage": 60,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "bonusRes": "med",
  "spoilRes": "care",
  "hazardColor": "#9ec5d4",
  "ground": "#1f3b4a",
  "playerColor": "#a3e635",
  "decorModels": [
    "tree",
    "lamp",
    "sign",
    "chair"
  ],
  "decorColors": [
    "#2f9d5e",
    "#f4c95d",
    "#7dd3fc",
    "#86efac"
  ],
  "res": [
    {
      "key": "food",
      "name": "宠粮",
      "ico": "🦴",
      "base": 6
    },
    {
      "key": "vaccine",
      "name": "疫苗",
      "ico": "💉",
      "base": 9
    },
    {
      "key": "med",
      "name": "药品",
      "ico": "💊",
      "base": 8
    },
    {
      "key": "kit",
      "name": "耗材",
      "ico": "🧰",
      "base": 5
    },
    {
      "key": "check",
      "name": "体检报告",
      "ico": "📋",
      "base": 0,
      "buy": false
    },
    {
      "key": "treat",
      "name": "诊疗记录",
      "ico": "🩺",
      "base": 0,
      "buy": false
    },
    {
      "key": "care",
      "name": "康复方案",
      "ico": "📗",
      "base": 0,
      "buy": false
    },
    {
      "key": "pet",
      "name": "健康宠宝",
      "ico": "🐶",
      "base": 175,
      "sell": true
    },
    {
      "key": "vaxpkg",
      "name": "疫苗套餐",
      "ico": "🐱",
      "base": 235,
      "sell": true
    },
    {
      "key": "groom",
      "name": "美容造型",
      "ico": "🐩",
      "base": 160,
      "sell": true
    }
  ],
  "startInv": {
    "food": 24,
    "vaccine": 14,
    "med": 20,
    "kit": 24
  },
  "stations": [
    {
      "key": "triage",
      "name": "挂号分诊",
      "model": "counter",
      "x": -9,
      "z": -9,
      "color": "#7dd3fc",
      "s": 1.25,
      "cd": 2.2,
      "equip": "triage",
      "score": 9,
      "in": {
        "kit": 1
      },
      "out": {
        "check": 2
      }
    },
    {
      "key": "checkup",
      "name": "基础体检",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#86efac",
      "s": 1.25,
      "cd": 2.4,
      "equip": "checkup",
      "score": 10,
      "in": {
        "check": 1,
        "kit": 1
      },
      "out": {
        "treat": 2
      }
    },
    {
      "key": "treat",
      "name": "诊疗处置",
      "model": "sink",
      "x": 5,
      "z": -9,
      "color": "#f4c95d",
      "s": 1.2,
      "cd": 2.6,
      "equip": "treat",
      "score": 13,
      "in": {
        "treat": 1,
        "med": 1
      },
      "out": {
        "care": 2
      }
    },
    {
      "key": "discharge",
      "name": "康复出院",
      "model": "cashier",
      "x": 10,
      "z": -4,
      "color": "#4fd1c5",
      "s": 1.25,
      "cd": 2.8,
      "equip": "discharge",
      "score": 15,
      "in": {
        "care": 1,
        "food": 1
      },
      "out": {
        "pet": 2
      }
    },
    {
      "key": "vaxline",
      "name": "疫苗接种",
      "model": "machine",
      "x": 10,
      "z": 4,
      "color": "#a5b4fc",
      "s": 1.2,
      "cd": 3.0,
      "equip": "vaxline",
      "score": 16,
      "reqResearch": "vax",
      "in": {
        "treat": 1,
        "vaccine": 1
      },
      "out": {
        "vaxpkg": 2
      }
    },
    {
      "key": "groomline",
      "name": "美容造型",
      "model": "table",
      "x": 3,
      "z": 10,
      "color": "#f9a8d4",
      "s": 1.25,
      "cd": 2.6,
      "equip": "groomline",
      "score": 12,
      "reqResearch": "beauty",
      "in": {
        "check": 1,
        "kit": 1
      },
      "out": {
        "groom": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "triage",
      "name": "智能分诊台",
      "ico": "📋",
      "cost": 200,
      "max": 4
    },
    {
      "key": "checkup",
      "name": "影像体检仪",
      "ico": "🩺",
      "cost": 250,
      "max": 4
    },
    {
      "key": "treat",
      "name": "无菌处置台",
      "ico": "💊",
      "cost": 330,
      "max": 4
    },
    {
      "key": "discharge",
      "name": "康复结算台",
      "ico": "🐾",
      "cost": 390,
      "max": 4
    },
    {
      "key": "vaxline",
      "name": "恒温疫苗柜",
      "ico": "💉",
      "cost": 450,
      "max": 4
    },
    {
      "key": "groomline",
      "name": "宠物美容台",
      "ico": "🛁",
      "cost": 280,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "hygiene",
      "name": "无菌诊疗",
      "ico": "🧼",
      "cost": 420,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "vax",
      "name": "免疫体系",
      "ico": "💉",
      "cost": 640,
      "desc": "疫苗套餐溢价",
      "req": "hygiene",
      "price": {
        "vaxpkg": 1.25
      }
    },
    {
      "key": "beauty",
      "name": "宠物SPA",
      "ico": "🛁",
      "cost": 760,
      "desc": "解锁美容造型",
      "req": "vax"
    },
    {
      "key": "brand",
      "name": "口碑认证",
      "ico": "🏅",
      "cost": 1100,
      "desc": "健康宠宝溢价",
      "req": "beauty",
      "price": {
        "pet": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区小诊所"
    },
    {
      "p": 2,
      "day": 4,
      "name": "宠物医疗站"
    },
    {
      "p": 3,
      "day": 8,
      "name": "无菌诊疗中心",
      "research": "hygiene"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城宠物医疗中心",
      "research": "brand",
      "desc": "接下大型救助合作"
    }
  ],
  "events": [
    {
      "text": "萌宠领养日，健康宠宝需求上升",
      "priceMul": {
        "pet": 1.4
      }
    },
    {
      "text": "连锁宠物店转诊合作 +¥240",
      "cash": 240
    },
    {
      "text": "器械消毒，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "疫苗季来临，套餐售价 +45%",
      "priceMul": {
        "vaxpkg": 1.45
      }
    },
    {
      "text": "宠物美容节收入 +¥160",
      "cash": 160
    },
    {
      "text": "药品采购成本回落 −¥140",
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
    "ground": "#1f3b4a",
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
      "name": "开门接诊",
      "ico": "🐾",
      "desc": "累计完成 10 次诊疗作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "康复出院",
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
      "name": "专业医护",
      "ico": "👩‍⚕️",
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
      "name": "宠物名医",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
