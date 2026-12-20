(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "post-office-tycoon-3d",
  "name": "邮政总局大亨 3D",
  "en": "Post Office Tycoon 3D",
  "icon": "📮",
  "seed": 77247,
  "world": {
    "mode": "third",
    "ground": "#1e3340",
    "playerColor": "#7dd3fc",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "邮政总局大亨 3D",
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
  "desc": "第二视角亲手经营立体邮政总局：收件揽收、自动分拣、干线运输、末端派送、签收结算、集邮增值，12 天把小邮局做成全国物流枢纽。",
  "ov": "你是邮政总局局长。摄像机随你在第二视角立体邮局移动，走到各工位按 E 逐步推进：收件→分拣→干线→派送→签收→集邮增值，再到右侧面板采购包裹、出售邮票与加急服务、升级工位、研发物流技术、招募投递员。每天行情与运单量都在变化，达成营收配额，12 天做成物流枢纽！",
  "res": [
    {
      "key": "parcel",
      "name": "包裹",
      "ico": "📦",
      "base": 14
    },
    {
      "key": "sorted",
      "name": "分拣件",
      "ico": "🗂️",
      "base": 0,
      "buy": false
    },
    {
      "key": "trunk",
      "name": "干线件",
      "ico": "🚚",
      "base": 0,
      "buy": false
    },
    {
      "key": "delivery",
      "name": "派送件",
      "ico": "🛵",
      "base": 0,
      "buy": false
    },
    {
      "key": "signed",
      "name": "签收单",
      "ico": "✅",
      "base": 0,
      "buy": false
    },
    {
      "key": "stamp",
      "name": "邮票",
      "ico": "🎫",
      "base": 150,
      "sell": true
    },
    {
      "key": "express",
      "name": "加急服务",
      "ico": "⚡",
      "base": 240,
      "sell": true
    }
  ],
  "startInv": {
    "parcel": 20
  },
  "stations": [
    {
      "key": "intake",
      "name": "收件台",
      "model": "counter",
      "x": -9,
      "z": -9,
      "color": "#7dd3fc",
      "s": 1.25,
      "in": {
        "parcel": 2
      },
      "out": {
        "sorted": 3
      },
      "cd": 2.4,
      "equip": "intake",
      "score": 9
    },
    {
      "key": "sorting",
      "name": "分拣中心",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#38bdf8",
      "s": 1.3,
      "in": {
        "sorted": 3
      },
      "out": {
        "trunk": 3
      },
      "cd": 2.6,
      "equip": "sorting",
      "score": 12
    },
    {
      "key": "depot",
      "name": "货运站",
      "model": "building",
      "x": 5,
      "z": -9,
      "color": "#818cf8",
      "s": 1.3,
      "in": {
        "trunk": 3
      },
      "out": {
        "delivery": 3
      },
      "cd": 2.7,
      "equip": "depot",
      "score": 14
    },
    {
      "key": "route",
      "name": "派送站",
      "model": "car",
      "x": 10,
      "z": -4,
      "color": "#f472b6",
      "s": 1.35,
      "in": {
        "delivery": 3
      },
      "out": {
        "signed": 3
      },
      "cd": 2.7,
      "equip": "route",
      "score": 14
    },
    {
      "key": "counter",
      "name": "营业厅",
      "model": "building",
      "x": 10,
      "z": 4,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "signed": 3
      },
      "out": {
        "stamp": 3
      },
      "cd": 3,
      "equip": "counter",
      "score": 16
    },
    {
      "key": "philately",
      "name": "集邮柜台",
      "model": "shelf",
      "x": 2,
      "z": 8,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "stamp": 2
      },
      "out": {
        "express": 3
      },
      "cd": 3,
      "equip": "philately",
      "score": 16,
      "reqResearch": "express"
    }
  ],
  "equipList": [
    {
      "key": "intake",
      "name": "收件台",
      "ico": "📥",
      "cost": 200,
      "max": 4
    },
    {
      "key": "sorting",
      "name": "分拣中心",
      "ico": "🗂️",
      "cost": 260,
      "max": 4
    },
    {
      "key": "depot",
      "name": "货运站",
      "ico": "🚚",
      "cost": 340,
      "max": 4
    },
    {
      "key": "route",
      "name": "派送站",
      "ico": "🛵",
      "cost": 400,
      "max": 4
    },
    {
      "key": "counter",
      "name": "营业厅",
      "ico": "🏤",
      "cost": 460,
      "max": 4
    },
    {
      "key": "philately",
      "name": "集邮柜台",
      "ico": "🎫",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "auto",
      "name": "自动分拣",
      "ico": "🤖",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "route",
      "name": "智能路由",
      "ico": "🗺️",
      "cost": 650,
      "desc": "产量提升",
      "req": "auto",
      "yield": 0.14
    },
    {
      "key": "express",
      "name": "加急网络",
      "ico": "⚡",
      "cost": 880,
      "desc": "解锁集邮增值柜台",
      "req": "route"
    },
    {
      "key": "brand",
      "name": "邮政品牌",
      "ico": "🏅",
      "cost": 1100,
      "desc": "邮票与加急售价提升",
      "req": "express",
      "price": {
        "stamp": 1.25,
        "express": 1.3
      }
    }
  ],
  "spoilRes": "sorted",
  "hazardColor": "#b8c8cc",
  "decorModels": [
    "crate",
    "barrel",
    "sign",
    "lamp"
  ],
  "decorColors": [
    "#4a6a8a",
    "#5b7a9a",
    "#3b5a7a",
    "#6a7a8a"
  ],
  "bonusRes": "parcel",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区邮局"
    },
    {
      "p": 2,
      "day": 4,
      "name": "城市分局"
    },
    {
      "p": 3,
      "day": 8,
      "name": "物流网络",
      "research": "route"
    },
    {
      "p": 4,
      "day": 11,
      "name": "物流枢纽",
      "research": "brand",
      "desc": "通达全国"
    }
  ],
  "events": [
    {
      "text": " 电商大促，邮票 +30%",
      "priceMul": {
        "stamp": 1.3
      }
    },
    {
      "text": " 货运专项补贴 +¥240",
      "cash": 240
    },
    {
      "text": " 连续夜班，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": " 加急需求旺盛，售价 +45%",
      "priceMul": {
        "express": 1.45
      }
    },
    {
      "text": " 邮政补贴 +¥160",
      "cash": 160
    },
    {
      "text": " 燃油涨价，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首单包裹",
      "ico": "📦",
      "desc": "累计完成 10 次加工",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "邮票热卖",
      "ico": "🎫",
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
      "name": "智慧物流",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "团队满员",
      "ico": "👷",
      "desc": "招募 3 名投递员",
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
      "name": "邮政大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
