(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D({
  "id": "travel-agency-tycoon-3d",
  "name": "旅行社大亨 3D",
  "en": "Travel Agency Tycoon 3D",
  "icon": "✈️",
  "seed": 94001,
  "world": {
    "mode": "third",
    "ground": "#1c2b3a",
    "playerColor": "#67e8f9",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "旅行社大亨 3D",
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
  "desc": "第二视角亲手经营立体旅行社：接待咨询、报名签约、设计行程、地接执行、口碑经营，带客户走遍山河，12 天把小门店做成王牌旅行社。",
  "ov": "你是旅行社店长。摄像机随你在第二视角立体门店移动，走到各工位按 E 逐步服务：咨询→报名→行程→地接→口碑，再到右侧面板采购旅游物资、结团上缴、升级门店、研发旅游产品、招募导游。客流每天变化，每天达成发团配额，12 天做成王牌旅行社！",
  "res": [
    {
      "key": "consult",
      "name": "咨询",
      "ico": "💬",
      "base": 14
    },
    {
      "key": "signup",
      "name": "报名单",
      "ico": "📝",
      "base": 0,
      "buy": false
    },
    {
      "key": "route",
      "name": "行程案",
      "ico": "🗺️",
      "base": 0,
      "buy": false
    },
    {
      "key": "guide",
      "name": "地接单",
      "ico": "🧭",
      "base": 0,
      "buy": false
    },
    {
      "key": "group",
      "name": "发团捷报",
      "ico": "✅",
      "base": 150,
      "sell": true
    },
    {
      "key": "fame",
      "name": "口碑奖章",
      "ico": "🏅",
      "base": 240,
      "sell": true
    }
  ],
  "startInv": {
    "consult": 20
  },
  "stations": [
    {
      "key": "desk",
      "name": "咨询台",
      "model": "counter",
      "x": -9,
      "z": -9,
      "color": "#67e8f9",
      "s": 1.25,
      "in": {
        "consult": 2
      },
      "out": {
        "signup": 3
      },
      "cd": 2.4,
      "equip": "desk",
      "score": 9
    },
    {
      "key": "sign",
      "name": "报名处",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#38bdf8",
      "s": 1.3,
      "in": {
        "signup": 3
      },
      "out": {
        "route": 3
      },
      "cd": 2.6,
      "equip": "sign",
      "score": 12
    },
    {
      "key": "plan",
      "name": "行程部",
      "model": "sink",
      "x": 5,
      "z": -9,
      "color": "#a5b4fc",
      "s": 1.3,
      "in": {
        "route": 3
      },
      "out": {
        "guide": 3
      },
      "cd": 2.7,
      "equip": "plan",
      "score": 14
    },
    {
      "key": "local",
      "name": "地接组",
      "model": "oven",
      "x": 10,
      "z": -4,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "guide": 3
      },
      "out": {
        "group": 3
      },
      "cd": 2.7,
      "equip": "local",
      "score": 14
    },
    {
      "key": "fame",
      "name": "口碑部",
      "model": "building",
      "x": 10,
      "z": 4,
      "color": "#f472b6",
      "s": 1.3,
      "in": {
        "group": 2
      },
      "out": {
        "fame": 3
      },
      "cd": 3,
      "equip": "fame",
      "score": 16,
      "reqResearch": "fame"
    }
  ],
  "equipList": [
    {
      "key": "desk",
      "name": "咨询台",
      "ico": "💬",
      "cost": 200,
      "max": 4
    },
    {
      "key": "sign",
      "name": "报名处",
      "ico": "📝",
      "cost": 260,
      "max": 4
    },
    {
      "key": "plan",
      "name": "行程部",
      "ico": "🗺️",
      "cost": 340,
      "max": 4
    },
    {
      "key": "local",
      "name": "地接组",
      "ico": "🧭",
      "cost": 400,
      "max": 4
    },
    {
      "key": "fame",
      "name": "口碑部",
      "ico": "🏅",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "crm",
      "name": "客户管理",
      "ico": "💬",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "route",
      "name": "精品线路",
      "ico": "🗺️",
      "cost": 650,
      "desc": "产量提升",
      "req": "crm",
      "yield": 0.14
    },
    {
      "key": "fame",
      "name": "口碑体系",
      "ico": "🏅",
      "cost": 880,
      "desc": "解锁口碑部",
      "req": "route"
    },
    {
      "key": "online",
      "name": "智慧旅游",
      "ico": "💻",
      "cost": 1100,
      "desc": "捷报售价提升",
      "req": "fame",
      "price": {
        "group": 1.25,
        "fame": 1.3
      }
    }
  ],
  "spoilRes": "desk",
  "hazardColor": "#a4b8c8",
  "decorModels": [
    "tree",
    "crate",
    "barrel",
    "machine"
  ],
  "decorColors": [
    "#1f7a5a",
    "#8a6236",
    "#3b5a7a",
    "#5b6b7a"
  ],
  "bonusRes": "consult",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区门店"
    },
    {
      "p": 2,
      "day": 4,
      "name": "区域门市"
    },
    {
      "p": 3,
      "day": 8,
      "name": "旅游公司",
      "research": "route"
    },
    {
      "p": 4,
      "day": 11,
      "name": "王牌旅行社",
      "research": "online",
      "desc": "智慧旅游"
    }
  ],
  "events": [
    {
      "text": " 黄金周发团潮，捷报 +30%",
      "priceMul": {
        "group": 1.3
      }
    },
    {
      "text": " 旅游局专项拨款 +¥240",
      "cash": 240
    },
    {
      "text": " 连续带团，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": " 游客好评，奖章 +45%",
      "priceMul": {
        "fame": 1.45
      }
    },
    {
      "text": " 文旅基金补贴 +¥160",
      "cash": 160
    },
    {
      "text": " 物料涨价，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首批发团",
      "ico": "✅",
      "desc": "累计完成 10 次发团",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "客源滚滚",
      "ico": "📁",
      "desc": "累计上缴 20 单",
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
      "name": "智慧旅游",
      "ico": "🗺️",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "导游满员",
      "ico": "🧭",
      "desc": "招募 3 名导游",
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
      "name": "旅行社大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
