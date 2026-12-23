(function () {
  'use strict';
  /* 陶艺坊大亨 —— 真 WebGL 3D 深度经营：实物资源链 + 市场波动 + 前置研发 + 疲劳事故 + 成就终局 */
  window.__TYCOON = new Tycoon3D(
{
  "id": "pottery-sim",
  "title": "陶艺坊大亨",
  "seed": 5414,
  "world": {
    "mode": "first",
    "ground": "#3b2a22",
    "playerColor": "#f59e0b",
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
      "key": "clay",
      "name": "陶土泥料",
      "ico": "🟤",
      "base": 7
    },
    {
      "key": "glaze",
      "name": "釉料",
      "ico": "🎨",
      "base": 10
    },
    {
      "key": "saggar",
      "name": "耐火匣钵",
      "ico": "🧱",
      "base": 9
    },
    {
      "key": "wood",
      "name": "窑柴燃料",
      "ico": "🪵",
      "base": 8
    },
    {
      "key": "order",
      "name": "定制订单",
      "ico": "📋",
      "base": 0,
      "buy": false
    },
    {
      "key": "green",
      "name": "素坯",
      "ico": "🏺",
      "base": 0,
      "buy": false
    },
    {
      "key": "cup",
      "name": "日用茶器",
      "ico": "🍵",
      "base": 52,
      "sell": true
    },
    {
      "key": "vase",
      "name": "釉彩花器",
      "ico": "🏺",
      "base": 108,
      "sell": true
    },
    {
      "key": "kiln",
      "name": "柴烧藏品",
      "ico": "🌟",
      "base": 178,
      "sell": true
    }
  ],
  "startInv": {
    "clay": 12,
    "glaze": 7,
    "saggar": 6,
    "wood": 8
  },
  "stations": [
    {
      "key": "desk",
      "name": "接客选泥",
      "model": "counter",
      "x": -8,
      "z": -8,
      "color": "#d97706",
      "s": 1.25,
      "solid": true,
      "in": {
        "clay": 1
      },
      "out": {
        "order": 2
      },
      "cd": 2.1,
      "equip": "desk",
      "score": 7
    },
    {
      "key": "wheel",
      "name": "拉坯塑形",
      "model": "wheel",
      "x": -3,
      "z": -10,
      "color": "#f59e0b",
      "s": 1.25,
      "solid": true,
      "in": {
        "order": 2,
        "wood": 1
      },
      "out": {
        "green": 2
      },
      "cd": 2.3,
      "equip": "wheel",
      "score": 9
    },
    {
      "key": "glaze",
      "name": "施釉装饰",
      "model": "sink",
      "x": 3,
      "z": -10,
      "color": "#38bdf8",
      "s": 1.25,
      "solid": true,
      "in": {
        "green": 2,
        "glaze": 1
      },
      "out": {
        "cup": 2
      },
      "cd": 2.4,
      "equip": "glaze",
      "score": 12
    },
    {
      "key": "kiln",
      "name": "釉烧花器",
      "model": "oven",
      "x": 8,
      "z": -6,
      "color": "#fb923c",
      "s": 1.25,
      "solid": true,
      "in": {
        "green": 2,
        "saggar": 1
      },
      "out": {
        "vase": 2
      },
      "cd": 2.6,
      "equip": "kiln",
      "score": 16,
      "reqResearch": "vase"
    },
    {
      "key": "master",
      "name": "柴烧藏品窑",
      "model": "lava",
      "x": 0,
      "z": -14,
      "color": "#c084fc",
      "s": 1.3,
      "solid": true,
      "in": {
        "cup": 2,
        "vase": 1,
        "wood": 1
      },
      "out": {
        "kiln": 2
      },
      "cd": 3.0,
      "equip": "master",
      "score": 22,
      "reqResearch": "kiln"
    }
  ],
  "equipList": [
    {
      "key": "desk",
      "name": "选泥展示台",
      "ico": "🟤",
      "cost": 150,
      "max": 4
    },
    {
      "key": "wheel",
      "name": "电动拉坯机",
      "ico": "🌀",
      "cost": 185,
      "max": 4
    },
    {
      "key": "glaze",
      "name": "施釉工作台",
      "ico": "🎨",
      "cost": 220,
      "max": 4
    },
    {
      "key": "kiln",
      "name": "电窑控温炉",
      "ico": "🔥",
      "cost": 260,
      "max": 4
    },
    {
      "key": "master",
      "name": "柴烧龙窑",
      "ico": "🌟",
      "cost": 300,
      "max": 4
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "booking",
      "name": "体验课预约",
      "ico": "📅",
      "cost": 420,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    {
      "key": "vase",
      "name": "窑变釉色配方",
      "ico": "🏺",
      "cost": 610,
      "desc": "解锁釉烧花器，花器售价 ×1.2",
      "req": "booking",
      "price": {
        "vase": 1.2
      }
    },
    {
      "key": "glaze",
      "name": "结晶釉工艺",
      "ico": "✨",
      "cost": 810,
      "desc": "日用茶器售价 ×1.25",
      "req": "vase",
      "price": {
        "cup": 1.25
      }
    },
    {
      "key": "kiln",
      "name": "柴烧非遗认证",
      "ico": "🌟",
      "cost": 1070,
      "desc": "解锁柴烧藏品窑，藏品售价 ×1.3",
      "req": "glaze",
      "price": {
        "kiln": 1.3
      }
    },
    {
      "key": "brand",
      "name": "全城陶艺名店",
      "ico": "🏅",
      "cost": 1400,
      "desc": "全工序产量 +20%",
      "req": "kiln",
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
  "spoilRes": "kiln",
  "hazards": 2,
  "hazardColor": "#ef4444",
  "decorCount": 16,
  "decorModels": [
    "barrel",
    "crate",
    "lamp",
    "sign"
  ],
  "decorColors": [
    "#d97706",
    "#f4c95d",
    "#a3e635",
    "#fb923c"
  ],
  "bonusModel": "coin",
  "bonusRes": "clay",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "文创街小陶艺坊"
    },
    {
      "p": 2,
      "day": 4,
      "name": "体验拉坯馆"
    },
    {
      "p": 3,
      "day": 8,
      "name": "釉彩器物工坊",
      "research": "glaze"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城陶艺名店",
      "research": "brand",
      "desc": "文创展百件窑变大单筹备"
    }
  ],
  "events": [
    {
      "text": "手作体验季，日用茶器溢价 +35%",
      "priceMul": {
        "cup": 1.35
      }
    },
    {
      "text": "陶土矿场到货，泥料降价"
    },
    {
      "text": "文创园区扶持金 +¥165",
      "cash": 165
    },
    {
      "text": "窑温波动返工，疲劳 +18",
      "fatigue": 18
    },
    {
      "text": "茶博会临近，釉彩花器售价 +30%",
      "priceMul": {
        "vase": 1.3
      }
    },
    {
      "text": "手作达人打卡引流 +¥140",
      "cash": 140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "第一件陶器",
      "ico": "📦",
      "desc": "累计产出 10 件",
      "test": function (s) { return s.totalProduced >= 10; }
    },
    {
      "key": "seller",
      "name": "拉坯能手",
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
      "name": "陶艺全研发",
      "ico": "🔬",
      "desc": "完成全部 5 项研发",
      "test": function (s) { return Object.keys(s.research).length >= 5; }
    },
    {
      "key": "staff",
      "name": "陶艺师满员",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function (s) { return s.workers >= 3; }
    },
    {
      "key": "fame",
      "name": "窑火口碑",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep >= 90; }
    },
    {
      "key": "brand",
      "name": "陶艺名店",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s) { return s.phase >= 4; }
    },
    {
      "key": "boss",
      "name": "百件窑变",
      "ico": "🏆",
      "desc": "第 12 天达成终局配额",
      "test": function (s) { return s.day >= 12 && s.today.rev >= s.quota; }
    }
  ],
  "_resMap": {
    "clay": {
      "key": "clay",
      "name": "陶土泥料",
      "ico": "🟤",
      "base": 7
    },
    "glaze": {
      "key": "glaze",
      "name": "釉料",
      "ico": "🎨",
      "base": 10
    },
    "saggar": {
      "key": "saggar",
      "name": "耐火匣钵",
      "ico": "🧱",
      "base": 9
    },
    "wood": {
      "key": "wood",
      "name": "窑柴燃料",
      "ico": "🪵",
      "base": 8
    },
    "order": {
      "key": "order",
      "name": "定制订单",
      "ico": "📋",
      "base": 0,
      "buy": false
    },
    "green": {
      "key": "green",
      "name": "素坯",
      "ico": "🏺",
      "base": 0,
      "buy": false
    },
    "cup": {
      "key": "cup",
      "name": "日用茶器",
      "ico": "🍵",
      "base": 52,
      "sell": true
    },
    "vase": {
      "key": "vase",
      "name": "釉彩花器",
      "ico": "🏺",
      "base": 108,
      "sell": true
    },
    "kiln": {
      "key": "kiln",
      "name": "柴烧藏品",
      "ico": "🌟",
      "base": 178,
      "sell": true
    }
  },
  "_equipMap": {
    "desk": {
      "key": "desk",
      "name": "选泥展示台",
      "ico": "🟤",
      "cost": 150,
      "max": 4
    },
    "wheel": {
      "key": "wheel",
      "name": "电动拉坯机",
      "ico": "🌀",
      "cost": 185,
      "max": 4
    },
    "glaze": {
      "key": "glaze",
      "name": "施釉工作台",
      "ico": "🎨",
      "cost": 220,
      "max": 4
    },
    "kiln": {
      "key": "kiln",
      "name": "电窑控温炉",
      "ico": "🔥",
      "cost": 260,
      "max": 4
    },
    "master": {
      "key": "master",
      "name": "柴烧龙窑",
      "ico": "🌟",
      "cost": 300,
      "max": 4
    }
  },
  "_researchMap": {
    "booking": {
      "key": "booking",
      "name": "体验课预约",
      "ico": "📅",
      "cost": 420,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    "vase": {
      "key": "vase",
      "name": "窑变釉色配方",
      "ico": "🏺",
      "cost": 610,
      "desc": "解锁釉烧花器，花器售价 ×1.2",
      "req": "booking",
      "price": {
        "vase": 1.2
      }
    },
    "glaze": {
      "key": "glaze",
      "name": "结晶釉工艺",
      "ico": "✨",
      "cost": 810,
      "desc": "日用茶器售价 ×1.25",
      "req": "vase",
      "price": {
        "cup": 1.25
      }
    },
    "kiln": {
      "key": "kiln",
      "name": "柴烧非遗认证",
      "ico": "🌟",
      "cost": 1070,
      "desc": "解锁柴烧藏品窑，藏品售价 ×1.3",
      "req": "glaze",
      "price": {
        "kiln": 1.3
      }
    },
    "brand": {
      "key": "brand",
      "name": "全城陶艺名店",
      "ico": "🏅",
      "cost": 1400,
      "desc": "全工序产量 +20%",
      "req": "kiln",
      "yield": 0.2
    }
  }
}
  );
})();
