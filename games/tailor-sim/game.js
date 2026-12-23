(function () {
  'use strict';
  /* 裁缝铺大亨 —— 真 WebGL 3D 深度经营：实物资源链 + 市场波动 + 前置研发 + 疲劳事故 + 成就终局 */
  window.__TYCOON = new Tycoon3D(
{
  "id": "tailor-sim",
  "title": "裁缝铺大亨",
  "seed": 4606,
  "world": {
    "mode": "third",
    "ground": "#3a2b26",
    "playerColor": "#f4c95d",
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
      "key": "cotton",
      "name": "棉麻布料",
      "ico": "🧶",
      "base": 8
    },
    {
      "key": "silk",
      "name": "真丝缎面",
      "ico": "✨",
      "base": 13
    },
    {
      "key": "wool",
      "name": "精纺羊毛",
      "ico": "🧥",
      "base": 11
    },
    {
      "key": "trim",
      "name": "金线纽扣",
      "ico": "🔘",
      "base": 9
    },
    {
      "key": "measure",
      "name": "量体版型",
      "ico": "📏",
      "base": 0,
      "buy": false
    },
    {
      "key": "cut",
      "name": "裁片包",
      "ico": "✂️",
      "base": 0,
      "buy": false
    },
    {
      "key": "shirt",
      "name": "成衣定制",
      "ico": "👔",
      "base": 52,
      "sell": true
    },
    {
      "key": "suit",
      "name": "手工西装",
      "ico": "🤵",
      "base": 108,
      "sell": true
    },
    {
      "key": "couture",
      "name": "高定礼服",
      "ico": "👗",
      "base": 178,
      "sell": true
    }
  ],
  "startInv": {
    "cotton": 10,
    "silk": 5,
    "wool": 6,
    "trim": 6
  },
  "stations": [
    {
      "key": "desk",
      "name": "接单量体",
      "model": "counter",
      "x": -8,
      "z": -8,
      "color": "#f4c95d",
      "s": 1.25,
      "solid": true,
      "in": {
        "cotton": 1
      },
      "out": {
        "measure": 2
      },
      "cd": 2.1,
      "equip": "desk",
      "score": 7
    },
    {
      "key": "table",
      "name": "选料裁剪",
      "model": "table",
      "x": -3,
      "z": -10,
      "color": "#a16207",
      "s": 1.25,
      "solid": true,
      "in": {
        "measure": 2,
        "wool": 1
      },
      "out": {
        "cut": 2
      },
      "cd": 2.3,
      "equip": "table",
      "score": 9
    },
    {
      "key": "sew",
      "name": "缝纫成衣",
      "model": "machine",
      "x": 3,
      "z": -10,
      "color": "#38bdf8",
      "s": 1.25,
      "solid": true,
      "in": {
        "cut": 2,
        "trim": 1
      },
      "out": {
        "shirt": 2
      },
      "cd": 2.4,
      "equip": "sew",
      "score": 12
    },
    {
      "key": "suit",
      "name": "手工西装台",
      "model": "chair",
      "x": 8,
      "z": -6,
      "color": "#f472b6",
      "s": 1.25,
      "solid": true,
      "in": {
        "cut": 2,
        "silk": 1
      },
      "out": {
        "suit": 2
      },
      "cd": 2.6,
      "equip": "suit",
      "score": 16,
      "reqResearch": "suit"
    },
    {
      "key": "couture",
      "name": "高定礼服间",
      "model": "star",
      "x": 0,
      "z": -14,
      "color": "#c084fc",
      "s": 1.3,
      "solid": true,
      "in": {
        "shirt": 2,
        "suit": 1,
        "silk": 1
      },
      "out": {
        "couture": 2
      },
      "cd": 3.0,
      "equip": "couture",
      "score": 22,
      "reqResearch": "couture"
    }
  ],
  "equipList": [
    {
      "key": "desk",
      "name": "量体前台",
      "ico": "📏",
      "cost": 155,
      "max": 4
    },
    {
      "key": "table",
      "name": "裁剪大案",
      "ico": "✂️",
      "cost": 185,
      "max": 4
    },
    {
      "key": "sew",
      "name": "工业缝纫机",
      "ico": "🧵",
      "cost": 220,
      "max": 4
    },
    {
      "key": "suit",
      "name": "立体整烫台",
      "ico": "🤵",
      "cost": 260,
      "max": 4
    },
    {
      "key": "couture",
      "name": "高定工坊",
      "ico": "👗",
      "cost": 300,
      "max": 4
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "book",
      "name": "预约量体册",
      "ico": "📒",
      "cost": 420,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    {
      "key": "suit",
      "name": "手工西装工艺",
      "ico": "🤵",
      "cost": 620,
      "desc": "解锁手工西装台，西装售价 ×1.2",
      "req": "book",
      "price": {
        "suit": 1.2
      }
    },
    {
      "key": "silk",
      "name": "真丝立体裁剪",
      "ico": "✨",
      "cost": 820,
      "desc": "成衣定制售价 ×1.25",
      "req": "suit",
      "price": {
        "shirt": 1.25
      }
    },
    {
      "key": "couture",
      "name": "高定礼服认证",
      "ico": "👗",
      "cost": 1080,
      "desc": "解锁高定礼服间，礼服售价 ×1.3",
      "req": "silk",
      "price": {
        "couture": 1.3
      }
    },
    {
      "key": "atelier",
      "name": "城市高定名店",
      "ico": "🏅",
      "cost": 1420,
      "desc": "全工序产量 +20%",
      "req": "couture",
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
  "spoilRes": "couture",
  "hazards": 2,
  "hazardColor": "#fb923c",
  "decorCount": 16,
  "decorModels": [
    "shelf",
    "chair",
    "lamp",
    "crate"
  ],
  "decorColors": [
    "#f4c95d",
    "#a16207",
    "#f472b6",
    "#78350f"
  ],
  "bonusModel": "coin",
  "bonusRes": "cotton",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "老街裁缝铺"
    },
    {
      "p": 2,
      "day": 4,
      "name": "社区成衣店"
    },
    {
      "p": 3,
      "day": 8,
      "name": "手工西装坊",
      "research": "silk"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城高定名店",
      "research": "atelier",
      "desc": "时装周压轴礼服筹备"
    }
  ],
  "events": [
    {
      "text": "婚礼季临近，成衣定制溢价 +35%",
      "priceMul": {
        "shirt": 1.35
      }
    },
    {
      "text": "纺织品市场让利，布料价格回落"
    },
    {
      "text": "老客团购定金 +¥170",
      "cash": 170
    },
    {
      "text": "赶工三套西装，裁缝疲劳 +18",
      "fatigue": 18
    },
    {
      "text": "商务年会旺季，手工西装售价 +30%",
      "priceMul": {
        "suit": 1.3
      }
    },
    {
      "text": "街坊口碑推荐 +¥140",
      "cash": 140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "第一件成衣",
      "ico": "📦",
      "desc": "累计产出 10 件",
      "test": function (s) { return s.totalProduced >= 10; }
    },
    {
      "key": "seller",
      "name": "裁剪能手",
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
      "name": "缝纫全研发",
      "ico": "🔬",
      "desc": "完成全部 5 项研发",
      "test": function (s) { return Object.keys(s.research).length >= 5; }
    },
    {
      "key": "staff",
      "name": "裁缝满员",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function (s) { return s.workers >= 3; }
    },
    {
      "key": "fame",
      "name": "手艺口碑",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep >= 90; }
    },
    {
      "key": "brand",
      "name": "高定名店",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s) { return s.phase >= 4; }
    },
    {
      "key": "boss",
      "name": "时装周",
      "ico": "🏆",
      "desc": "第 12 天达成终局配额",
      "test": function (s) { return s.day >= 12 && s.today.rev >= s.quota; }
    }
  ],
  "_resMap": {
    "cotton": {
      "key": "cotton",
      "name": "棉麻布料",
      "ico": "🧶",
      "base": 8
    },
    "silk": {
      "key": "silk",
      "name": "真丝缎面",
      "ico": "✨",
      "base": 13
    },
    "wool": {
      "key": "wool",
      "name": "精纺羊毛",
      "ico": "🧥",
      "base": 11
    },
    "trim": {
      "key": "trim",
      "name": "金线纽扣",
      "ico": "🔘",
      "base": 9
    },
    "measure": {
      "key": "measure",
      "name": "量体版型",
      "ico": "📏",
      "base": 0,
      "buy": false
    },
    "cut": {
      "key": "cut",
      "name": "裁片包",
      "ico": "✂️",
      "base": 0,
      "buy": false
    },
    "shirt": {
      "key": "shirt",
      "name": "成衣定制",
      "ico": "👔",
      "base": 52,
      "sell": true
    },
    "suit": {
      "key": "suit",
      "name": "手工西装",
      "ico": "🤵",
      "base": 108,
      "sell": true
    },
    "couture": {
      "key": "couture",
      "name": "高定礼服",
      "ico": "👗",
      "base": 178,
      "sell": true
    }
  },
  "_equipMap": {
    "desk": {
      "key": "desk",
      "name": "量体前台",
      "ico": "📏",
      "cost": 155,
      "max": 4
    },
    "table": {
      "key": "table",
      "name": "裁剪大案",
      "ico": "✂️",
      "cost": 185,
      "max": 4
    },
    "sew": {
      "key": "sew",
      "name": "工业缝纫机",
      "ico": "🧵",
      "cost": 220,
      "max": 4
    },
    "suit": {
      "key": "suit",
      "name": "立体整烫台",
      "ico": "🤵",
      "cost": 260,
      "max": 4
    },
    "couture": {
      "key": "couture",
      "name": "高定工坊",
      "ico": "👗",
      "cost": 300,
      "max": 4
    }
  },
  "_researchMap": {
    "book": {
      "key": "book",
      "name": "预约量体册",
      "ico": "📒",
      "cost": 420,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    "suit": {
      "key": "suit",
      "name": "手工西装工艺",
      "ico": "🤵",
      "cost": 620,
      "desc": "解锁手工西装台，西装售价 ×1.2",
      "req": "book",
      "price": {
        "suit": 1.2
      }
    },
    "silk": {
      "key": "silk",
      "name": "真丝立体裁剪",
      "ico": "✨",
      "cost": 820,
      "desc": "成衣定制售价 ×1.25",
      "req": "suit",
      "price": {
        "shirt": 1.25
      }
    },
    "couture": {
      "key": "couture",
      "name": "高定礼服认证",
      "ico": "👗",
      "cost": 1080,
      "desc": "解锁高定礼服间，礼服售价 ×1.3",
      "req": "silk",
      "price": {
        "couture": 1.3
      }
    },
    "atelier": {
      "key": "atelier",
      "name": "城市高定名店",
      "ico": "🏅",
      "cost": 1420,
      "desc": "全工序产量 +20%",
      "req": "couture",
      "yield": 0.2
    }
  }
}
  );
})();
