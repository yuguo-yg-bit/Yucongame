(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "pet-adoption-tycoon-3d",
  "name": "宠物领养中心大亨 3D",
  "en": "Pet Adoption Center Tycoon 3D",
  "icon": "🐾",
  "seed": 31101,
  "world": {
    "mode": "third",
    "ground": "#224334",
    "playerColor": "#a3e635",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "宠物领养中心大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3600,
    "rent": 220,
    "rep": 50
  },
  "quota": {
    "base": 640,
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
  "bonusRes": "food",
  "desc": "第二视角亲手经营立体宠物领养中心：接收入院、体检驱虫、疫苗建档、行为训练、领养匹配、用品义卖，12 天把社区小救助站做成全城信赖的爱心领养地标。",
  "ov": "你是这座立体经营场所的负责人。摄像机随你在第二视角立体空间移动，走到各工位按 E 逐步推进生产链，再到右侧面板采购原料、按行情出售成品、升级设备、研发新项目、招募员工。每天客流与价格都在变化，达成营收配额，12 天做成全城知名地标！",
  "res": [
    {
      "key": "food",
      "name": "宠物粮",
      "ico": "🍖",
      "base": 7
    },
    {
      "key": "med",
      "name": "驱虫药剂",
      "ico": "💊",
      "base": 11
    },
    {
      "key": "stray",
      "name": "待救助宠物",
      "ico": "🐾",
      "base": 0,
      "buy": false
    },
    {
      "key": "record",
      "name": "健康档案",
      "ico": "📋",
      "base": 0,
      "buy": false
    },
    {
      "key": "trained",
      "name": "训练完宠物",
      "ico": "🐕",
      "base": 0,
      "buy": false
    },
    {
      "key": "adopt",
      "name": "领养服务包",
      "ico": "🏡",
      "base": 250,
      "sell": true
    },
    {
      "key": "kit",
      "name": "爱心用品包",
      "ico": "🎁",
      "base": 190,
      "sell": true
    },
    {
      "key": "vip",
      "name": "会员寄养卡",
      "ico": "💳",
      "base": 280,
      "sell": true
    }
  ],
  "startInv": {
    "food": 22,
    "med": 12
  },
  "stations": [
    {
      "key": "intake",
      "name": "接收入院",
      "model": "sink",
      "x": -9,
      "z": -9,
      "color": "#a3e635",
      "s": 1.25,
      "in": {
        "food": 1
      },
      "out": {
        "stray": 3
      },
      "cd": 2.3,
      "equip": "intake",
      "score": 9
    },
    {
      "key": "check",
      "name": "体检驱虫",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#86efac",
      "s": 1.3,
      "in": {
        "stray": 3,
        "med": 1
      },
      "out": {
        "record": 3
      },
      "cd": 2.6,
      "equip": "check",
      "score": 12
    },
    {
      "key": "train",
      "name": "行为训练",
      "model": "wheel",
      "x": 5,
      "z": -9,
      "color": "#f4c95d",
      "s": 1.05,
      "in": {
        "record": 3,
        "food": 1
      },
      "out": {
        "trained": 3
      },
      "cd": 2.8,
      "equip": "train",
      "score": 14
    },
    {
      "key": "match",
      "name": "领养匹配",
      "model": "cashier",
      "x": 10,
      "z": -4,
      "color": "#7dd3fc",
      "s": 1.25,
      "in": {
        "trained": 3
      },
      "out": {
        "adopt": 3
      },
      "cd": 2.9,
      "equip": "match",
      "score": 15
    },
    {
      "key": "shop",
      "name": "用品义卖",
      "model": "shelf",
      "x": 10,
      "z": 4,
      "color": "#fbbf24",
      "s": 1.25,
      "in": {
        "food": 1,
        "record": 1
      },
      "out": {
        "kit": 3
      },
      "cd": 3.0,
      "equip": "shop",
      "score": 16
    },
    {
      "key": "vip",
      "name": "会员寄养",
      "model": "counter",
      "x": 3,
      "z": 10,
      "color": "#c084fc",
      "s": 1.25,
      "in": {
        "adopt": 1,
        "kit": 1
      },
      "out": {
        "vip": 2
      },
      "cd": 3.2,
      "equip": "vip",
      "score": 18,
      "reqResearch": "community"
    }
  ],
  "equipList": [
    {
      "key": "intake",
      "name": "接收笼舍",
      "ico": "🐾",
      "cost": 200,
      "max": 4
    },
    {
      "key": "check",
      "name": "体检台",
      "ico": "🩺",
      "cost": 260,
      "max": 4
    },
    {
      "key": "train",
      "name": "训练场",
      "ico": "🪀",
      "cost": 340,
      "max": 4
    },
    {
      "key": "match",
      "name": "领养洽谈室",
      "ico": "🏡",
      "cost": 400,
      "max": 4
    },
    {
      "key": "shop",
      "name": "义卖货架",
      "ico": "🎁",
      "cost": 460,
      "max": 4
    },
    {
      "key": "vip",
      "name": "寄养会员部",
      "ico": "💳",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "vaccine",
      "name": "联合疫苗计划",
      "ico": "💉",
      "cost": 420,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "online",
      "name": "线上领养平台",
      "ico": "📱",
      "cost": 650,
      "desc": "领养服务包溢价",
      "req": "vaccine",
      "price": {
        "adopt": 1.25
      }
    },
    {
      "key": "community",
      "name": "社区爱心联盟",
      "ico": "🤝",
      "cost": 880,
      "desc": "解锁会员寄养"
    },
    {
      "key": "brand",
      "name": "城市爱心品牌",
      "ico": "👑",
      "cost": 1100,
      "desc": "会员卡与用品溢价",
      "req": "community",
      "price": {
        "vip": 1.3,
        "kit": 1.25
      }
    }
  ],
  "spoilRes": "health",
  "hazardColor": "#b8c8cc",
  "decorModels": [
    "pine",
    "tree",
    "lamp",
    "fence"
  ],
  "decorColors": [
    "#1f7a43",
    "#2f9d5e",
    "#f4c95d",
    "#6d8a78"
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区小救助站"
    },
    {
      "p": 2,
      "day": 4,
      "name": "规范领养中心"
    },
    {
      "p": 3,
      "day": 8,
      "name": "线上领养名站",
      "research": "vaccine"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城爱心地标",
      "research": "brand",
      "desc": "爱心领养"
    }
  ],
  "events": [
    {
      "text": "周末亲子领养热潮，领养包需求上升",
      "priceMul": {
        "adopt": 1.4
      }
    },
    {
      "text": "爱心人士捐赠 +¥240",
      "cash": 240
    },
    {
      "text": "连续照护，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "宠物用品义卖走红，售价 +45%",
      "priceMul": {
        "kit": 1.45
      }
    },
    {
      "text": "企业公益合作收入 +¥160",
      "cash": 160
    },
    {
      "text": "笼舍消杀维护 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    { "key": "first", "name": "首日救助", "ico": "🐾", "desc": "累计完成 10 次养护", "test": function(s,g){return s.totalProduced>=10;} },
    { "key": "seller", "name": "领养标杆", "ico": "📤", "desc": "累计完成 20 单服务", "test": function(s,g){return s.totalSold>=20;} },
    { "key": "rich", "name": "单日营收破千", "ico": "💎", "desc": "单日营收 ≥1000", "test": function(s,g){return s.maxDayRev>=1000;} },
    { "key": "tech", "name": "技术先锋", "ico": "🧪", "desc": "完成全部 4 项研发", "test": function(s,g){return Object.keys(s.research).length>=4;} },
    { "key": "staff", "name": "爱心团队", "ico": "👷", "desc": "招募 3 名员工", "test": function(s,g){return s.workers>=3;} },
    { "key": "fame", "name": "金牌口碑", "ico": "⭐", "desc": "口碑达到 80", "test": function(s,g){return g.rep>=80;} },
    { "key": "boss", "name": "爱心大亨", "ico": "👑", "desc": "完成 12 天经营", "test": function(s,g){return s.finished&&s.day>=12;} }
  ]
}
  );
})();
