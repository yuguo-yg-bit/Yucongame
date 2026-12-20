(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "wedding-tycoon-3d",
  "name": "婚礼策划大亨 3D",
  "en": "Wedding Planner Tycoon 3D",
  "icon": "💒",
  "seed": 77131,
  "world": {
    "mode": "third",
    "ground": "#2e2038",
    "playerColor": "#f9a8d4",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "婚礼策划大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3600,
    "rent": 220,
    "rep": 50
  },
  "quota": {
    "base": 620,
    "grow": 130,
    "bonus": 175,
    "boss": 840
  },
  "maxWorkers": 3,
  "hireCost": 320,
  "workerWage": 58,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "desc": "第二视角亲手经营立体婚礼策划帝国：花艺设计、现场布置、司仪主持、摄影记录、婚宴承办、纪念礼盒，12 天把小工作室做成全城婚礼地标。",
  "ov": "你是婚礼策划工作室主理人。摄像机随你在第二视角立体场馆移动，走到各工位按 E 逐步推进：花艺→布置→司仪→摄影→婚宴→纪念礼盒，再到右侧面板采购鲜花、出售请柬与礼盒、升级工位、研发策划方案、招募策划师。每天行情与新人需求都在变化，达成营收配额，12 天做成婚礼地标！",
  "res": [
    {
      "key": "flower",
      "name": "鲜花",
      "ico": "🏵️",
      "base": 14
    },
    {
      "key": "decor",
      "name": "现场布置",
      "ico": "💐",
      "base": 0,
      "buy": false
    },
    {
      "key": "host",
      "name": "司仪主持",
      "ico": "🎤",
      "base": 0,
      "buy": false
    },
    {
      "key": "photo",
      "name": "摄影记录",
      "ico": "📷",
      "base": 0,
      "buy": false
    },
    {
      "key": "banquet",
      "name": "婚宴承办",
      "ico": "🍽️",
      "base": 0,
      "buy": false
    },
    {
      "key": "invite",
      "name": "请柬",
      "ico": "💌",
      "base": 150,
      "sell": true
    },
    {
      "key": "gift",
      "name": "纪念礼盒",
      "ico": "🎁",
      "base": 240,
      "sell": true
    }
  ],
  "startInv": {
    "flower": 20
  },
  "stations": [
    {
      "key": "florist",
      "name": "花艺坊",
      "model": "table",
      "x": -9,
      "z": -9,
      "color": "#f9a8d4",
      "s": 1.25,
      "in": {
        "flower": 2
      },
      "out": {
        "decor": 3
      },
      "cd": 2.4,
      "equip": "florist",
      "score": 9
    },
    {
      "key": "decorhall",
      "name": "布置间",
      "model": "building",
      "x": -2,
      "z": -10,
      "color": "#f472b6",
      "s": 1.3,
      "in": {
        "decor": 3
      },
      "out": {
        "host": 3
      },
      "cd": 2.6,
      "equip": "decorhall",
      "score": 12
    },
    {
      "key": "stage",
      "name": "司仪台",
      "model": "counter",
      "x": 5,
      "z": -9,
      "color": "#c084fc",
      "s": 1.3,
      "in": {
        "host": 3
      },
      "out": {
        "photo": 3
      },
      "cd": 2.7,
      "equip": "stage",
      "score": 14
    },
    {
      "key": "studio",
      "name": "影棚",
      "model": "machine",
      "x": 10,
      "z": -4,
      "color": "#a78bfa",
      "s": 1.35,
      "in": {
        "photo": 3
      },
      "out": {
        "banquet": 3
      },
      "cd": 2.7,
      "equip": "studio",
      "score": 14
    },
    {
      "key": "hall",
      "name": "宴会厅",
      "model": "building",
      "x": 10,
      "z": 4,
      "color": "#fb7185",
      "s": 1.3,
      "in": {
        "banquet": 3
      },
      "out": {
        "invite": 3
      },
      "cd": 3,
      "equip": "hall",
      "score": 16
    },
    {
      "key": "giftshop",
      "name": "礼品店",
      "model": "counter",
      "x": 2,
      "z": 8,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "invite": 2
      },
      "out": {
        "gift": 3
      },
      "cd": 3,
      "equip": "giftshop",
      "score": 16,
      "reqResearch": "brand"
    }
  ],
  "equipList": [
    {
      "key": "florist",
      "name": "花艺坊",
      "ico": "💐",
      "cost": 200,
      "max": 4
    },
    {
      "key": "decorhall",
      "name": "布置间",
      "ico": "🎀",
      "cost": 260,
      "max": 4
    },
    {
      "key": "stage",
      "name": "司仪台",
      "ico": "🎤",
      "cost": 340,
      "max": 4
    },
    {
      "key": "studio",
      "name": "影棚",
      "ico": "📷",
      "cost": 400,
      "max": 4
    },
    {
      "key": "hall",
      "name": "宴会厅",
      "ico": "🍽️",
      "cost": 460,
      "max": 4
    },
    {
      "key": "giftshop",
      "name": "礼品店",
      "ico": "🎁",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "floral",
      "name": "花艺美学",
      "ico": "🌷",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "plan",
      "name": "策划流程",
      "ico": "📋",
      "cost": 650,
      "desc": "产量提升",
      "req": "floral",
      "yield": 0.14
    },
    {
      "key": "brand",
      "name": "婚礼品牌",
      "ico": "💍",
      "cost": 880,
      "desc": "解锁纪念礼盒店",
      "req": "plan"
    },
    {
      "key": "media",
      "name": "影像传媒",
      "ico": "🎬",
      "cost": 1100,
      "desc": "请柬与礼盒售价提升",
      "req": "brand",
      "price": {
        "invite": 1.25,
        "gift": 1.3
      }
    }
  ],
  "spoilRes": "decor",
  "hazardColor": "#c9b8c8",
  "decorModels": [
    "sign",
    "lamp",
    "crate",
    "barrel"
  ],
  "decorColors": [
    "#7a4a70",
    "#8a6a90",
    "#5a4a6a",
    "#6a5a7a"
  ],
  "bonusRes": "flower",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区工作室"
    },
    {
      "p": 2,
      "day": 4,
      "name": "城市花坊"
    },
    {
      "p": 3,
      "day": 8,
      "name": "婚礼策划",
      "research": "plan"
    },
    {
      "p": 4,
      "day": 11,
      "name": "婚礼地标",
      "research": "media",
      "desc": "全城首选"
    }
  ],
  "events": [
    {
      "text": " 婚礼旺季，请柬 +30%",
      "priceMul": {
        "invite": 1.3
      }
    },
    {
      "text": " 新人专项定金 +¥240",
      "cash": 240
    },
    {
      "text": " 连续加班，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": " 纪念礼盒热卖，售价 +45%",
      "priceMul": {
        "gift": 1.45
      }
    },
    {
      "text": " 场地补贴 +¥160",
      "cash": 160
    },
    {
      "text": " 鲜花涨价，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首场婚礼",
      "ico": "💒",
      "desc": "累计完成 10 次加工",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "请柬热卖",
      "ico": "💌",
      "desc": "累计出货 20 单",
      "test": function(s,g){return s.totalSold>=20;}
    },
    {
      "key": "rich",
      "name": "单日营收破千",
      "ico": "💰",
      "desc": "单日营收 ≥1000",
      "test": function(s,g){return s.maxDayRev>=1000;}
    },
    {
      "key": "tech",
      "name": "创意策划",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "团队满员",
      "ico": "👷",
      "desc": "招募 3 名策划师",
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
      "name": "婚礼大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
