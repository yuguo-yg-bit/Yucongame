(function () {
  'use strict';
  /* 宠物美容院大亨 —— 真 WebGL 3D 深度经营：实物资源链 + 市场波动 + 前置研发 + 疲劳事故 + 成就终局 */
  window.__TYCOON = new Tycoon3D(
{
  "id": "pet-grooming-sim",
  "title": "宠物美容院大亨",
  "seed": 4303,
  "world": {
    "mode": "third",
    "ground": "#2d3b32",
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
    "dayLength": 70,
    "cash": 2200,
    "rent": 160,
    "rep": 50
  },
  "res": [
    {
      "key": "shampoo",
      "name": "宠物浴液",
      "ico": "🧴",
      "base": 8
    },
    {
      "key": "balm",
      "name": "护毛素",
      "ico": "🧼",
      "base": 9
    },
    {
      "key": "comb",
      "name": "梳剪耗材",
      "ico": "✂️",
      "base": 7
    },
    {
      "key": "ribbon",
      "name": "造型发饰",
      "ico": "🎀",
      "base": 11
    },
    {
      "key": "checkin",
      "name": "接待登记",
      "ico": "📋",
      "base": 0,
      "buy": false
    },
    {
      "key": "clean",
      "name": "洁净萌宠",
      "ico": "🐶",
      "base": 0,
      "buy": false
    },
    {
      "key": "wash",
      "name": "基础洗护",
      "ico": "🛁",
      "base": 50,
      "sell": true
    },
    {
      "key": "style",
      "name": "创意造型",
      "ico": "🐩",
      "base": 104,
      "sell": true
    },
    {
      "key": "show",
      "name": "赛级美容",
      "ico": "👑",
      "base": 172,
      "sell": true
    }
  ],
  "startInv": {
    "shampoo": 10,
    "balm": 7,
    "comb": 8,
    "ribbon": 4
  },
  "stations": [
    {
      "key": "desk",
      "name": "接待登记",
      "model": "counter",
      "x": -8,
      "z": -8,
      "color": "#f472b6",
      "s": 1.25,
      "solid": true,
      "in": {
        "shampoo": 1
      },
      "out": {
        "checkin": 2
      },
      "cd": 2.1,
      "equip": "desk",
      "score": 7
    },
    {
      "key": "bath",
      "name": "温水洗浴",
      "model": "sink",
      "x": -3,
      "z": -10,
      "color": "#38bdf8",
      "s": 1.25,
      "solid": true,
      "in": {
        "checkin": 2,
        "balm": 1
      },
      "out": {
        "clean": 2
      },
      "cd": 2.3,
      "equip": "bath",
      "score": 9
    },
    {
      "key": "dry",
      "name": "吹干护理",
      "model": "machine",
      "x": 3,
      "z": -10,
      "color": "#f4c95d",
      "s": 1.25,
      "solid": true,
      "in": {
        "clean": 2,
        "comb": 1
      },
      "out": {
        "wash": 2
      },
      "cd": 2.4,
      "equip": "dry",
      "score": 12
    },
    {
      "key": "style",
      "name": "创意造型",
      "model": "chair",
      "x": 8,
      "z": -6,
      "color": "#a3e635",
      "s": 1.25,
      "solid": true,
      "in": {
        "clean": 2,
        "ribbon": 1
      },
      "out": {
        "style": 2
      },
      "cd": 2.6,
      "equip": "style",
      "score": 16,
      "reqResearch": "style"
    },
    {
      "key": "show",
      "name": "赛级美容台",
      "model": "star",
      "x": 0,
      "z": -14,
      "color": "#c084fc",
      "s": 1.3,
      "solid": true,
      "in": {
        "wash": 2,
        "style": 1,
        "ribbon": 1
      },
      "out": {
        "show": 2
      },
      "cd": 3.0,
      "equip": "show",
      "score": 22,
      "reqResearch": "show"
    }
  ],
  "equipList": [
    {
      "key": "desk",
      "name": "预约前台",
      "ico": "📋",
      "cost": 155,
      "max": 4
    },
    {
      "key": "bath",
      "name": "恒温浴缸",
      "ico": "🛁",
      "cost": 180,
      "max": 4
    },
    {
      "key": "dry",
      "name": "静音吹水机",
      "ico": "💨",
      "cost": 215,
      "max": 4
    },
    {
      "key": "style",
      "name": "造型台",
      "ico": "✂️",
      "cost": 250,
      "max": 4
    },
    {
      "key": "show",
      "name": "赛级护理间",
      "ico": "👑",
      "cost": 295,
      "max": 4
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "booking",
      "name": "在线预约",
      "ico": "📅",
      "cost": 420,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    {
      "key": "style",
      "name": "创意染色造型",
      "ico": "🎀",
      "cost": 610,
      "desc": "解锁创意造型台，造型售价 ×1.2",
      "req": "booking",
      "price": {
        "style": 1.2
      }
    },
    {
      "key": "spa",
      "name": "药浴 SPA",
      "ico": "🛁",
      "cost": 810,
      "desc": "基础洗护售价 ×1.25",
      "req": "style",
      "price": {
        "wash": 1.25
      }
    },
    {
      "key": "show",
      "name": "赛级美容认证",
      "ico": "👑",
      "cost": 1070,
      "desc": "解锁赛级美容台，赛级售价 ×1.3",
      "req": "spa",
      "price": {
        "show": 1.3
      }
    },
    {
      "key": "brand",
      "name": "全城萌宠名店",
      "ico": "🏅",
      "cost": 1400,
      "desc": "全工序产量 +20%",
      "req": "show",
      "yield": 0.2
    }
  ],
  "quota": {
    "base": 250,
    "grow": 64,
    "bonus": 110,
    "boss": 520
  },
  "maxWorkers": 3,
  "hireCost": 260,
  "workerWage": 42,
  "spoilRes": "style",
  "hazards": 2,
  "hazardColor": "#c084fc",
  "decorCount": 16,
  "decorModels": [
    "tree",
    "lamp",
    "chair",
    "crate"
  ],
  "decorColors": [
    "#4ade80",
    "#f4c95d",
    "#f9a8d4",
    "#93c5fd"
  ],
  "bonusModel": "coin",
  "bonusRes": "shampoo",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "街角小美容院"
    },
    {
      "p": 2,
      "day": 4,
      "name": "社区洗护店"
    },
    {
      "p": 3,
      "day": 8,
      "name": "创意造型名店",
      "research": "spa"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城萌宠美容院",
      "research": "brand",
      "desc": "萌宠选美大会筹备"
    }
  ],
  "events": [
    {
      "text": "换毛季到来，基础洗护溢价 +35%",
      "priceMul": {
        "wash": 1.35
      }
    },
    {
      "text": "浴液厂商促销，抓紧囤货"
    },
    {
      "text": "宠友推荐返现 +¥165",
      "cash": 165
    },
    {
      "text": "大型犬集体到店，美容师疲劳 +18",
      "fatigue": 18
    },
    {
      "text": "选美季预热，创意造型售价 +30%",
      "priceMul": {
        "style": 1.3
      }
    },
    {
      "text": "宠物品牌联名赞助 +¥140",
      "cash": 140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首位毛孩子",
      "ico": "📦",
      "desc": "累计产出 10 件",
      "test": function (s) { return s.totalProduced >= 10; }
    },
    {
      "key": "seller",
      "name": "洗护能手",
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
      "name": "美容全研发",
      "ico": "🔬",
      "desc": "完成全部 5 项研发",
      "test": function (s) { return Object.keys(s.research).length >= 5; }
    },
    {
      "key": "staff",
      "name": "美容师满员",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function (s) { return s.workers >= 3; }
    },
    {
      "key": "fame",
      "name": "萌宠之友",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep >= 90; }
    },
    {
      "key": "brand",
      "name": "人气美容院",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s) { return s.phase >= 4; }
    },
    {
      "key": "boss",
      "name": "选美大会",
      "ico": "🏆",
      "desc": "第 12 天达成终局配额",
      "test": function (s) { return s.day >= 12 && s.today.rev >= s.quota; }
    }
  ],
  "_resMap": {
    "shampoo": {
      "key": "shampoo",
      "name": "宠物浴液",
      "ico": "🧴",
      "base": 8
    },
    "balm": {
      "key": "balm",
      "name": "护毛素",
      "ico": "🧼",
      "base": 9
    },
    "comb": {
      "key": "comb",
      "name": "梳剪耗材",
      "ico": "✂️",
      "base": 7
    },
    "ribbon": {
      "key": "ribbon",
      "name": "造型发饰",
      "ico": "🎀",
      "base": 11
    },
    "checkin": {
      "key": "checkin",
      "name": "接待登记",
      "ico": "📋",
      "base": 0,
      "buy": false
    },
    "clean": {
      "key": "clean",
      "name": "洁净萌宠",
      "ico": "🐶",
      "base": 0,
      "buy": false
    },
    "wash": {
      "key": "wash",
      "name": "基础洗护",
      "ico": "🛁",
      "base": 50,
      "sell": true
    },
    "style": {
      "key": "style",
      "name": "创意造型",
      "ico": "🐩",
      "base": 104,
      "sell": true
    },
    "show": {
      "key": "show",
      "name": "赛级美容",
      "ico": "👑",
      "base": 172,
      "sell": true
    }
  },
  "_equipMap": {
    "desk": {
      "key": "desk",
      "name": "预约前台",
      "ico": "📋",
      "cost": 155,
      "max": 4
    },
    "bath": {
      "key": "bath",
      "name": "恒温浴缸",
      "ico": "🛁",
      "cost": 180,
      "max": 4
    },
    "dry": {
      "key": "dry",
      "name": "静音吹水机",
      "ico": "💨",
      "cost": 215,
      "max": 4
    },
    "style": {
      "key": "style",
      "name": "造型台",
      "ico": "✂️",
      "cost": 250,
      "max": 4
    },
    "show": {
      "key": "show",
      "name": "赛级护理间",
      "ico": "👑",
      "cost": 295,
      "max": 4
    }
  },
  "_researchMap": {
    "booking": {
      "key": "booking",
      "name": "在线预约",
      "ico": "📅",
      "cost": 420,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    "style": {
      "key": "style",
      "name": "创意染色造型",
      "ico": "🎀",
      "cost": 610,
      "desc": "解锁创意造型台，造型售价 ×1.2",
      "req": "booking",
      "price": {
        "style": 1.2
      }
    },
    "spa": {
      "key": "spa",
      "name": "药浴 SPA",
      "ico": "🛁",
      "cost": 810,
      "desc": "基础洗护售价 ×1.25",
      "req": "style",
      "price": {
        "wash": 1.25
      }
    },
    "show": {
      "key": "show",
      "name": "赛级美容认证",
      "ico": "👑",
      "cost": 1070,
      "desc": "解锁赛级美容台，赛级售价 ×1.3",
      "req": "spa",
      "price": {
        "show": 1.3
      }
    },
    "brand": {
      "key": "brand",
      "name": "全城萌宠名店",
      "ico": "🏅",
      "cost": 1400,
      "desc": "全工序产量 +20%",
      "req": "show",
      "yield": 0.2
    }
  }
}
  );
})();
