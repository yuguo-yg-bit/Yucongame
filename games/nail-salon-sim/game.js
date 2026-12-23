(function () {
  'use strict';
  /* 美甲沙龙大亨 —— 真 WebGL 3D 深度经营：实物资源链 + 市场波动 + 前置研发 + 疲劳事故 + 成就终局 */
  window.__TYCOON = new Tycoon3D(
{
  "id": "nail-salon-sim",
  "title": "美甲沙龙大亨",
  "seed": 5111,
  "world": {
    "mode": "first",
    "ground": "#3a2638",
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
      "key": "gel",
      "name": "甲油胶",
      "ico": "💅",
      "base": 9
    },
    {
      "key": "file",
      "name": "打磨耗材",
      "ico": "🪛",
      "base": 7
    },
    {
      "key": "lamp",
      "name": "光疗灯管",
      "ico": "💡",
      "base": 10
    },
    {
      "key": "gem",
      "name": "晶石贴饰",
      "ico": "💎",
      "base": 12
    },
    {
      "key": "book",
      "name": "预约档期",
      "ico": "📅",
      "base": 0,
      "buy": false
    },
    {
      "key": "base",
      "name": "修形底胶",
      "ico": "✨",
      "base": 0,
      "buy": false
    },
    {
      "key": "mani",
      "name": "基础美甲",
      "ico": "💅",
      "base": 52,
      "sell": true
    },
    {
      "key": "gelart",
      "name": "光疗造型",
      "ico": "🌈",
      "base": 108,
      "sell": true
    },
    {
      "key": "bridal",
      "name": "新娘高定",
      "ico": "👑",
      "base": 178,
      "sell": true
    }
  ],
  "startInv": {
    "gel": 10,
    "file": 8,
    "lamp": 6,
    "gem": 5
  },
  "stations": [
    {
      "key": "desk",
      "name": "接待预约",
      "model": "counter",
      "x": -8,
      "z": -8,
      "color": "#f472b6",
      "s": 1.25,
      "solid": true,
      "in": {
        "gel": 1
      },
      "out": {
        "book": 2
      },
      "cd": 2.1,
      "equip": "desk",
      "score": 7
    },
    {
      "key": "shape",
      "name": "修形打磨",
      "model": "chair",
      "x": -3,
      "z": -10,
      "color": "#f4c95d",
      "s": 1.25,
      "solid": true,
      "in": {
        "book": 2,
        "file": 1
      },
      "out": {
        "base": 2
      },
      "cd": 2.3,
      "equip": "shape",
      "score": 9
    },
    {
      "key": "color",
      "name": "上色烤灯",
      "model": "lamp",
      "x": 3,
      "z": -10,
      "color": "#c084fc",
      "s": 1.25,
      "solid": true,
      "in": {
        "base": 2,
        "lamp": 1
      },
      "out": {
        "mani": 2
      },
      "cd": 2.4,
      "equip": "color",
      "score": 12
    },
    {
      "key": "art",
      "name": "光疗彩绘",
      "model": "table",
      "x": 8,
      "z": -6,
      "color": "#38bdf8",
      "s": 1.25,
      "solid": true,
      "in": {
        "base": 2,
        "gem": 1
      },
      "out": {
        "gelart": 2
      },
      "cd": 2.6,
      "equip": "art",
      "score": 16,
      "reqResearch": "gelart"
    },
    {
      "key": "bridal",
      "name": "新娘高定台",
      "model": "star",
      "x": 0,
      "z": -14,
      "color": "#fbbf24",
      "s": 1.3,
      "solid": true,
      "in": {
        "mani": 2,
        "gelart": 1,
        "gem": 1
      },
      "out": {
        "bridal": 2
      },
      "cd": 3.0,
      "equip": "bridal",
      "score": 22,
      "reqResearch": "bridal"
    }
  ],
  "equipList": [
    {
      "key": "desk",
      "name": "预约前台",
      "ico": "📅",
      "cost": 155,
      "max": 4
    },
    {
      "key": "shape",
      "name": "美甲工位",
      "ico": "💺",
      "cost": 185,
      "max": 4
    },
    {
      "key": "color",
      "name": "双色光疗灯",
      "ico": "💡",
      "cost": 220,
      "max": 4
    },
    {
      "key": "art",
      "name": "彩绘工作台",
      "ico": "🎨",
      "cost": 260,
      "max": 4
    },
    {
      "key": "bridal",
      "name": "高定贵宾间",
      "ico": "👑",
      "cost": 300,
      "max": 4
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "member",
      "name": "会员色卡系统",
      "ico": "📒",
      "cost": 420,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    {
      "key": "gelart",
      "name": "光疗彩绘工艺",
      "ico": "🌈",
      "cost": 620,
      "desc": "解锁光疗彩绘台，彩绘售价 ×1.2",
      "req": "member",
      "price": {
        "gelart": 1.2
      }
    },
    {
      "key": "care",
      "name": "甲面养护方案",
      "ico": "✨",
      "cost": 820,
      "desc": "基础美甲售价 ×1.25",
      "req": "gelart",
      "price": {
        "mani": 1.25
      }
    },
    {
      "key": "bridal",
      "name": "新娘高定系列",
      "ico": "👑",
      "cost": 1080,
      "desc": "解锁新娘高定台，高定售价 ×1.3",
      "req": "care",
      "price": {
        "bridal": 1.3
      }
    },
    {
      "key": "brand",
      "name": "全城网红沙龙",
      "ico": "🏅",
      "cost": 1420,
      "desc": "全工序产量 +20%",
      "req": "bridal",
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
  "spoilRes": "gelart",
  "hazards": 2,
  "hazardColor": "#fb7185",
  "decorCount": 16,
  "decorModels": [
    "chair",
    "lamp",
    "shelf",
    "sign"
  ],
  "decorColors": [
    "#f472b6",
    "#f4c95d",
    "#c084fc",
    "#f9a8d4"
  ],
  "bonusModel": "coin",
  "bonusRes": "gel",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "潮流街小美甲摊"
    },
    {
      "p": 2,
      "day": 4,
      "name": "社区美甲沙龙"
    },
    {
      "p": 3,
      "day": 8,
      "name": "光疗彩绘名店",
      "research": "care"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城网红沙龙",
      "research": "brand",
      "desc": "新娘美甲季筹备"
    }
  ],
  "events": [
    {
      "text": "派对季临近，基础美甲溢价 +35%",
      "priceMul": {
        "mani": 1.35
      }
    },
    {
      "text": "甲油胶新色到货，采购价回落"
    },
    {
      "text": "网红探店合作费 +¥170",
      "cash": 170
    },
    {
      "text": "满档连做六位，美甲师疲劳 +18",
      "fatigue": 18
    },
    {
      "text": "婚纱展联动，光疗造型售价 +30%",
      "priceMul": {
        "gelart": 1.3
      }
    },
    {
      "text": "老客带新返现 +¥140",
      "cash": 140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "第一位顾客",
      "ico": "📦",
      "desc": "累计产出 10 件",
      "test": function (s) { return s.totalProduced >= 10; }
    },
    {
      "key": "seller",
      "name": "美甲能手",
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
      "name": "沙龙全研发",
      "ico": "🔬",
      "desc": "完成全部 5 项研发",
      "test": function (s) { return Object.keys(s.research).length >= 5; }
    },
    {
      "key": "staff",
      "name": "美甲师满员",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function (s) { return s.workers >= 3; }
    },
    {
      "key": "fame",
      "name": "潮流口碑",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep >= 90; }
    },
    {
      "key": "brand",
      "name": "网红沙龙",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s) { return s.phase >= 4; }
    },
    {
      "key": "boss",
      "name": "新娘季",
      "ico": "🏆",
      "desc": "第 12 天达成终局配额",
      "test": function (s) { return s.day >= 12 && s.today.rev >= s.quota; }
    }
  ],
  "_resMap": {
    "gel": {
      "key": "gel",
      "name": "甲油胶",
      "ico": "💅",
      "base": 9
    },
    "file": {
      "key": "file",
      "name": "打磨耗材",
      "ico": "🪛",
      "base": 7
    },
    "lamp": {
      "key": "lamp",
      "name": "光疗灯管",
      "ico": "💡",
      "base": 10
    },
    "gem": {
      "key": "gem",
      "name": "晶石贴饰",
      "ico": "💎",
      "base": 12
    },
    "book": {
      "key": "book",
      "name": "预约档期",
      "ico": "📅",
      "base": 0,
      "buy": false
    },
    "base": {
      "key": "base",
      "name": "修形底胶",
      "ico": "✨",
      "base": 0,
      "buy": false
    },
    "mani": {
      "key": "mani",
      "name": "基础美甲",
      "ico": "💅",
      "base": 52,
      "sell": true
    },
    "gelart": {
      "key": "gelart",
      "name": "光疗造型",
      "ico": "🌈",
      "base": 108,
      "sell": true
    },
    "bridal": {
      "key": "bridal",
      "name": "新娘高定",
      "ico": "👑",
      "base": 178,
      "sell": true
    }
  },
  "_equipMap": {
    "desk": {
      "key": "desk",
      "name": "预约前台",
      "ico": "📅",
      "cost": 155,
      "max": 4
    },
    "shape": {
      "key": "shape",
      "name": "美甲工位",
      "ico": "💺",
      "cost": 185,
      "max": 4
    },
    "color": {
      "key": "color",
      "name": "双色光疗灯",
      "ico": "💡",
      "cost": 220,
      "max": 4
    },
    "art": {
      "key": "art",
      "name": "彩绘工作台",
      "ico": "🎨",
      "cost": 260,
      "max": 4
    },
    "bridal": {
      "key": "bridal",
      "name": "高定贵宾间",
      "ico": "👑",
      "cost": 300,
      "max": 4
    }
  },
  "_researchMap": {
    "member": {
      "key": "member",
      "name": "会员色卡系统",
      "ico": "📒",
      "cost": 420,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    "gelart": {
      "key": "gelart",
      "name": "光疗彩绘工艺",
      "ico": "🌈",
      "cost": 620,
      "desc": "解锁光疗彩绘台，彩绘售价 ×1.2",
      "req": "member",
      "price": {
        "gelart": 1.2
      }
    },
    "care": {
      "key": "care",
      "name": "甲面养护方案",
      "ico": "✨",
      "cost": 820,
      "desc": "基础美甲售价 ×1.25",
      "req": "gelart",
      "price": {
        "mani": 1.25
      }
    },
    "bridal": {
      "key": "bridal",
      "name": "新娘高定系列",
      "ico": "👑",
      "cost": 1080,
      "desc": "解锁新娘高定台，高定售价 ×1.3",
      "req": "care",
      "price": {
        "bridal": 1.3
      }
    },
    "brand": {
      "key": "brand",
      "name": "全城网红沙龙",
      "ico": "🏅",
      "cost": 1420,
      "desc": "全工序产量 +20%",
      "req": "bridal",
      "yield": 0.2
    }
  }
}
  );
})();
