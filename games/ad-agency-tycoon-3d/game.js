(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "ad-agency-tycoon-3d",
  "name": "广告传媒大亨 3D",
  "en": "Ad Agency Tycoon 3D",
  "icon": "📣",
  "seed": 81191,
  "world": {
    "mode": "third",
    "ground": "#1e2c3a",
    "playerColor": "#f472b6",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "广告传媒大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3800,
    "rent": 230,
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
  "desc": "第二视角亲手经营立体广告传媒公司：客户接单、市场调研、创意策划、设计制作、媒介投放、战役结算，12 天把小工作室做成全城瞩目的广告地标。",
  "ov": "你是广告传媒公司主理人。摄像机随你在第二视角立体写字楼移动，走到各工位按 E 逐步推进：接单→调研→策划→制作→投放→战役结算，再到右侧面板采购委托、出售战役成果与品牌周边、升级工位、研发数据分析与程序化投放、招募策划师。每天行情与客户预算都在变化，达成营收配额，12 天做成广告地标！",
  "res": [
    {
      "key": "brief",
      "name": "客户委托",
      "ico": "📋",
      "base": 16
    },
    {
      "key": "survey",
      "name": "市场调研",
      "ico": "🔎",
      "base": 0,
      "buy": false
    },
    {
      "key": "idea",
      "name": "创意策划",
      "ico": "💡",
      "base": 0,
      "buy": false
    },
    {
      "key": "design",
      "name": "设计制作",
      "ico": "🎨",
      "base": 0,
      "buy": false
    },
    {
      "key": "media",
      "name": "媒介素材",
      "ico": "📱",
      "base": 0,
      "buy": false
    },
    {
      "key": "campaign",
      "name": "广告战役",
      "ico": "📣",
      "base": 260,
      "sell": true
    },
    {
      "key": "brandkit",
      "name": "品牌周边",
      "ico": "🎁",
      "base": 200,
      "sell": true
    }
  ],
  "startInv": {
    "brief": 20
  },
  "stations": [
    {
      "key": "account",
      "name": "客户部",
      "model": "table",
      "x": -9,
      "z": -9,
      "color": "#f472b6",
      "s": 1.25,
      "in": {
        "brief": 2
      },
      "out": {
        "survey": 3
      },
      "cd": 2.4,
      "equip": "account",
      "score": 9
    },
    {
      "key": "insight",
      "name": "调研部",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "survey": 3
      },
      "out": {
        "idea": 3
      },
      "cd": 2.6,
      "equip": "insight",
      "score": 12
    },
    {
      "key": "creative",
      "name": "创意工坊",
      "model": "counter",
      "x": 5,
      "z": -9,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "idea": 3
      },
      "out": {
        "design": 3
      },
      "cd": 2.7,
      "equip": "creative",
      "score": 14
    },
    {
      "key": "production",
      "name": "制作部",
      "model": "sink",
      "x": 10,
      "z": -4,
      "color": "#c084fc",
      "s": 1.35,
      "in": {
        "design": 3
      },
      "out": {
        "media": 3
      },
      "cd": 2.7,
      "equip": "production",
      "score": 14
    },
    {
      "key": "buymedia",
      "name": "投放部",
      "model": "building",
      "x": 10,
      "z": 4,
      "color": "#60a5fa",
      "s": 1.3,
      "in": {
        "media": 3
      },
      "out": {
        "campaign": 3
      },
      "cd": 3,
      "equip": "buymedia",
      "score": 16
    },
    {
      "key": "brandshop",
      "name": "品牌部",
      "model": "cashier",
      "x": 2,
      "z": 8,
      "color": "#fb923c",
      "s": 1.3,
      "in": {
        "campaign": 2
      },
      "out": {
        "brandkit": 3
      },
      "cd": 3,
      "equip": "brandshop",
      "score": 16,
      "reqResearch": "branding"
    }
  ],
  "equipList": [
    {
      "key": "account",
      "name": "客户部",
      "ico": "📋",
      "cost": 200,
      "max": 4
    },
    {
      "key": "insight",
      "name": "调研部",
      "ico": "🔎",
      "cost": 260,
      "max": 4
    },
    {
      "key": "creative",
      "name": "创意工坊",
      "ico": "💡",
      "cost": 340,
      "max": 4
    },
    {
      "key": "production",
      "name": "制作部",
      "ico": "🎨",
      "cost": 400,
      "max": 4
    },
    {
      "key": "buymedia",
      "name": "投放部",
      "ico": "📱",
      "cost": 460,
      "max": 4
    },
    {
      "key": "brandshop",
      "name": "品牌部",
      "ico": "🎁",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "analytics",
      "name": "数据分析",
      "ico": "📊",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "digital",
      "name": "数字制作",
      "ico": "🖥️",
      "cost": 650,
      "desc": "产量提升",
      "req": "analytics",
      "yield": 0.14
    },
    {
      "key": "branding",
      "name": "品牌包装",
      "ico": "🏅",
      "cost": 880,
      "desc": "解锁品牌周边部",
      "req": "digital"
    },
    {
      "key": "programmatic",
      "name": "程序化投放",
      "ico": "🤖",
      "cost": 1100,
      "desc": "战役与周边售价提升",
      "req": "branding",
      "price": {
        "campaign": 1.25,
        "brandkit": 1.3
      }
    }
  ],
  "spoilRes": "survey",
  "hazardColor": "#9fb3c8",
  "decorModels": [
    "sign",
    "lamp",
    "crate",
    "barrel"
  ],
  "decorColors": [
    "#3b4a5a",
    "#4a5c6f",
    "#2e3a48",
    "#5a4a3a"
  ],
  "bonusRes": "brief",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区广告工作室"
    },
    {
      "p": 2,
      "day": 4,
      "name": "城市传媒公司"
    },
    {
      "p": 3,
      "day": 8,
      "name": "品牌传播集团",
      "research": "digital"
    },
    {
      "p": 4,
      "day": 11,
      "name": "国际广告地标",
      "research": "programmatic",
      "desc": "客户云集"
    }
  ],
  "events": [
    {
      "text": " 品牌投放旺季，战役价 +30%",
      "priceMul": {
        "campaign": 1.3
      }
    },
    {
      "text": " 客户专项定金 +¥240",
      "cash": 240
    },
    {
      "text": " 连夜改稿，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": " 品牌周边热卖，售价 +45%",
      "priceMul": {
        "brandkit": 1.45
      }
    },
    {
      "text": " 场地赞助 +¥160",
      "cash": 160
    },
    {
      "text": " 委托采购涨价，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首单告捷",
      "ico": "📣",
      "desc": "累计完成 10 次加工",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "战役热卖",
      "ico": "💰",
      "desc": "累计出货 20 单",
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
      "name": "传播大师",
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
      "name": "广告大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
