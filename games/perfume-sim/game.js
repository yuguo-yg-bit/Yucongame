(function () {
  'use strict';
  /* 香水工坊大亨 —— 真 WebGL 3D 深度经营：实物资源链 + 市场波动 + 前置研发 + 疲劳事故 + 成就终局 */
  window.__TYCOON = new Tycoon3D(
{
  "id": "perfume-sim",
  "title": "香水工坊大亨",
  "seed": 5515,
  "world": {
    "mode": "first",
    "ground": "#33253a",
    "playerColor": "#f472b6",
    "size": 20,
    "start": [
      0,
      15
    ],
    "camDist": 6.4,
    "fogStart": 30,
    "fogEnd": 92
  },
  "sim": {
    "days": 12,
    "dayLength": 68,
    "cash": 2300,
    "rent": 170,
    "rep": 50
  },
  "res": [
    {
      "key": "rose",
      "name": "玫瑰原精",
      "ico": "🌹",
      "base": 12
    },
    {
      "key": "jasmine",
      "name": "茉莉净油",
      "ico": "🌼",
      "base": 11
    },
    {
      "key": "sandal",
      "name": "檀香木料",
      "ico": "🪵",
      "base": 10
    },
    {
      "key": "bottle",
      "name": "玻璃瓶胚",
      "ico": "🍾",
      "base": 8
    },
    {
      "key": "scent",
      "name": "闻香问诊单",
      "ico": "📝",
      "base": 0,
      "buy": false
    },
    {
      "key": "blend",
      "name": "原液调配",
      "ico": "🧪",
      "base": 0,
      "buy": false
    },
    {
      "key": "edt",
      "name": "日常淡香",
      "ico": "🌸",
      "base": 54,
      "sell": true
    },
    {
      "key": "niche",
      "name": "沙龙定制香",
      "ico": "💐",
      "base": 112,
      "sell": true
    },
    {
      "key": "haute",
      "name": "高定限量香",
      "ico": "👑",
      "base": 184,
      "sell": true
    }
  ],
  "startInv": {
    "rose": 8,
    "jasmine": 8,
    "sandal": 6,
    "bottle": 10
  },
  "stations": [
    {
      "key": "desk",
      "name": "闻香问诊",
      "model": "counter",
      "x": -8,
      "z": -8,
      "color": "#f472b6",
      "s": 1.25,
      "solid": true,
      "in": {
        "rose": 1
      },
      "out": {
        "scent": 2
      },
      "cd": 2.1,
      "equip": "desk",
      "score": 7
    },
    {
      "key": "scale",
      "name": "称量调配",
      "model": "machine",
      "x": -3,
      "z": -10,
      "color": "#c084fc",
      "s": 1.25,
      "solid": true,
      "in": {
        "scent": 2,
        "jasmine": 1
      },
      "out": {
        "blend": 2
      },
      "cd": 2.3,
      "equip": "scale",
      "score": 9
    },
    {
      "key": "bottle",
      "name": "静置装瓶",
      "model": "sink",
      "x": 3,
      "z": -10,
      "color": "#7dd3fc",
      "s": 1.25,
      "solid": true,
      "in": {
        "blend": 2,
        "bottle": 1
      },
      "out": {
        "edt": 2
      },
      "cd": 2.4,
      "equip": "bottle",
      "score": 12
    },
    {
      "key": "niche",
      "name": "沙龙定制台",
      "model": "shelf",
      "x": 8,
      "z": -6,
      "color": "#a3e635",
      "s": 1.25,
      "solid": true,
      "in": {
        "blend": 2,
        "sandal": 1
      },
      "out": {
        "niche": 2
      },
      "cd": 2.6,
      "equip": "niche",
      "score": 16,
      "reqResearch": "niche"
    },
    {
      "key": "haute",
      "name": "高定陈化窖",
      "model": "crystal",
      "x": 0,
      "z": -14,
      "color": "#fbbf24",
      "s": 1.3,
      "solid": true,
      "in": {
        "edt": 2,
        "niche": 1,
        "sandal": 1
      },
      "out": {
        "haute": 2
      },
      "cd": 3.0,
      "equip": "haute",
      "score": 22,
      "reqResearch": "haute"
    }
  ],
  "equipList": [
    {
      "key": "desk",
      "name": "闻香咨询台",
      "ico": "📝",
      "cost": 160,
      "max": 4
    },
    {
      "key": "scale",
      "name": "精密天平",
      "ico": "⚖️",
      "cost": 190,
      "max": 4
    },
    {
      "key": "bottle",
      "name": "恒温灌装线",
      "ico": "🍾",
      "cost": 225,
      "max": 4
    },
    {
      "key": "niche",
      "name": "沙龙调香台",
      "ico": "💐",
      "cost": 265,
      "max": 4
    },
    {
      "key": "haute",
      "name": "陈化酒窖式柜",
      "ico": "👑",
      "cost": 305,
      "max": 4
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "crm",
      "name": "香氛档案系统",
      "ico": "📒",
      "cost": 430,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    {
      "key": "niche",
      "name": "沙龙定制配方",
      "ico": "💐",
      "cost": 630,
      "desc": "解锁沙龙定制台，定制香售价 ×1.2",
      "req": "crm",
      "price": {
        "niche": 1.2
      }
    },
    {
      "key": "macerate",
      "name": "低温陈化工艺",
      "ico": "❄️",
      "cost": 830,
      "desc": "日常淡香售价 ×1.25",
      "req": "niche",
      "price": {
        "edt": 1.25
      }
    },
    {
      "key": "haute",
      "name": "高定限量认证",
      "ico": "👑",
      "cost": 1090,
      "desc": "解锁高定陈化窖，限量香售价 ×1.3",
      "req": "macerate",
      "price": {
        "haute": 1.3
      }
    },
    {
      "key": "brand",
      "name": "全城香氛名店",
      "ico": "🏅",
      "cost": 1450,
      "desc": "全工序产量 +20%",
      "req": "haute",
      "yield": 0.2
    }
  ],
  "quota": {
    "base": 255,
    "grow": 65,
    "bonus": 115,
    "boss": 530
  },
  "maxWorkers": 3,
  "hireCost": 275,
  "workerWage": 45,
  "spoilRes": "niche",
  "hazards": 2,
  "hazardColor": "#fb7185",
  "decorCount": 16,
  "decorModels": [
    "crystal",
    "lamp",
    "shelf",
    "sign"
  ],
  "decorColors": [
    "#f472b6",
    "#c084fc",
    "#f4c95d",
    "#7dd3fc"
  ],
  "bonusModel": "coin",
  "bonusRes": "rose",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "香氛小巷小铺"
    },
    {
      "p": 2,
      "day": 4,
      "name": "独立调香工坊"
    },
    {
      "p": 3,
      "day": 8,
      "name": "沙龙定制香氛馆",
      "research": "macerate"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城追捧香氛名店",
      "research": "brand",
      "desc": "香氛展联名大单筹备"
    }
  ],
  "events": [
    {
      "text": "礼赠季开启，日常淡香溢价 +35%",
      "priceMul": {
        "edt": 1.35
      }
    },
    {
      "text": "产区丰收，玫瑰原精到货价回落"
    },
    {
      "text": "香氛买手店订货定金 +¥175",
      "cash": 175
    },
    {
      "text": "调配串味返工，调香师疲劳 +18",
      "fatigue": 18
    },
    {
      "text": "高定沙龙预热，定制香售价 +30%",
      "priceMul": {
        "niche": 1.3
      }
    },
    {
      "text": "香评人推荐引流 +¥140",
      "cash": 140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "第一瓶香",
      "ico": "📦",
      "desc": "累计产出 10 件",
      "test": function (s) { return s.totalProduced >= 10; }
    },
    {
      "key": "seller",
      "name": "调香能手",
      "ico": "💰",
      "desc": "累计交付 20 单",
      "test": function (s) { return s.totalSold >= 20; }
    },
    {
      "key": "rich",
      "name": "日营收破650",
      "ico": "🤑",
      "desc": "单日营收 ≥650",
      "test": function (s) { return s.maxDayRev >= 650; }
    },
    {
      "key": "tech",
      "name": "香氛全研发",
      "ico": "🔬",
      "desc": "完成全部 5 项研发",
      "test": function (s) { return Object.keys(s.research).length >= 5; }
    },
    {
      "key": "staff",
      "name": "调香师满员",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function (s) { return s.workers >= 3; }
    },
    {
      "key": "fame",
      "name": "气味口碑",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep >= 90; }
    },
    {
      "key": "brand",
      "name": "香氛名店",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s) { return s.phase >= 4; }
    },
    {
      "key": "boss",
      "name": "联名大单",
      "ico": "🏆",
      "desc": "第 12 天达成终局配额",
      "test": function (s) { return s.day >= 12 && s.today.rev >= s.quota; }
    }
  ],
  "_resMap": {
    "rose": {
      "key": "rose",
      "name": "玫瑰原精",
      "ico": "🌹",
      "base": 12
    },
    "jasmine": {
      "key": "jasmine",
      "name": "茉莉净油",
      "ico": "🌼",
      "base": 11
    },
    "sandal": {
      "key": "sandal",
      "name": "檀香木料",
      "ico": "🪵",
      "base": 10
    },
    "bottle": {
      "key": "bottle",
      "name": "玻璃瓶胚",
      "ico": "🍾",
      "base": 8
    },
    "scent": {
      "key": "scent",
      "name": "闻香问诊单",
      "ico": "📝",
      "base": 0,
      "buy": false
    },
    "blend": {
      "key": "blend",
      "name": "原液调配",
      "ico": "🧪",
      "base": 0,
      "buy": false
    },
    "edt": {
      "key": "edt",
      "name": "日常淡香",
      "ico": "🌸",
      "base": 54,
      "sell": true
    },
    "niche": {
      "key": "niche",
      "name": "沙龙定制香",
      "ico": "💐",
      "base": 112,
      "sell": true
    },
    "haute": {
      "key": "haute",
      "name": "高定限量香",
      "ico": "👑",
      "base": 184,
      "sell": true
    }
  },
  "_equipMap": {
    "desk": {
      "key": "desk",
      "name": "闻香咨询台",
      "ico": "📝",
      "cost": 160,
      "max": 4
    },
    "scale": {
      "key": "scale",
      "name": "精密天平",
      "ico": "⚖️",
      "cost": 190,
      "max": 4
    },
    "bottle": {
      "key": "bottle",
      "name": "恒温灌装线",
      "ico": "🍾",
      "cost": 225,
      "max": 4
    },
    "niche": {
      "key": "niche",
      "name": "沙龙调香台",
      "ico": "💐",
      "cost": 265,
      "max": 4
    },
    "haute": {
      "key": "haute",
      "name": "陈化酒窖式柜",
      "ico": "👑",
      "cost": 305,
      "max": 4
    }
  },
  "_researchMap": {
    "crm": {
      "key": "crm",
      "name": "香氛档案系统",
      "ico": "📒",
      "cost": 430,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    "niche": {
      "key": "niche",
      "name": "沙龙定制配方",
      "ico": "💐",
      "cost": 630,
      "desc": "解锁沙龙定制台，定制香售价 ×1.2",
      "req": "crm",
      "price": {
        "niche": 1.2
      }
    },
    "macerate": {
      "key": "macerate",
      "name": "低温陈化工艺",
      "ico": "❄️",
      "cost": 830,
      "desc": "日常淡香售价 ×1.25",
      "req": "niche",
      "price": {
        "edt": 1.25
      }
    },
    "haute": {
      "key": "haute",
      "name": "高定限量认证",
      "ico": "👑",
      "cost": 1090,
      "desc": "解锁高定陈化窖，限量香售价 ×1.3",
      "req": "macerate",
      "price": {
        "haute": 1.3
      }
    },
    "brand": {
      "key": "brand",
      "name": "全城香氛名店",
      "ico": "🏅",
      "cost": 1450,
      "desc": "全工序产量 +20%",
      "req": "haute",
      "yield": 0.2
    }
  }
}
  );
})();
