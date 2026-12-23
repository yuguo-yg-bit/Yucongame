(function () {
  'use strict';
  /* 珠宝店大亨 —— 真 WebGL 3D 深度经营：实物资源链 + 市场波动 + 前置研发 + 疲劳事故 + 成就终局 */
  window.__TYCOON = new Tycoon3D(
{
  "id": "jewelry-sim",
  "title": "珠宝店大亨",
  "seed": 5313,
  "world": {
    "mode": "first",
    "ground": "#2a2333",
    "playerColor": "#fbbf24",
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
    "cash": 2500,
    "rent": 185,
    "rep": 50
  },
  "res": [
    {
      "key": "gold",
      "name": "足金金料",
      "ico": "🪙",
      "base": 13
    },
    {
      "key": "diamond",
      "name": "裸钻",
      "ico": "💎",
      "base": 15
    },
    {
      "key": "gemstone",
      "name": "彩色宝石",
      "ico": "🔴",
      "base": 11
    },
    {
      "key": "setting",
      "name": "镶嵌配托",
      "ico": "⚙️",
      "base": 9
    },
    {
      "key": "appraisal",
      "name": "鉴定证书",
      "ico": "📜",
      "base": 0,
      "buy": false
    },
    {
      "key": "mount",
      "name": "镶嵌半成品",
      "ico": "💍",
      "base": 0,
      "buy": false
    },
    {
      "key": "ring",
      "name": "素金饰品",
      "ico": "💍",
      "base": 56,
      "sell": true
    },
    {
      "key": "bespoke",
      "name": "定制钻饰",
      "ico": "✨",
      "base": 118,
      "sell": true
    },
    {
      "key": "heirloom",
      "name": "传世藏品",
      "ico": "👑",
      "base": 192,
      "sell": true
    }
  ],
  "startInv": {
    "gold": 10,
    "diamond": 5,
    "gemstone": 7,
    "setting": 8
  },
  "stations": [
    {
      "key": "desk",
      "name": "接客鉴定",
      "model": "counter",
      "x": -8,
      "z": -8,
      "color": "#fbbf24",
      "s": 1.25,
      "solid": true,
      "in": {
        "gold": 1
      },
      "out": {
        "appraisal": 2
      },
      "cd": 2.1,
      "equip": "desk",
      "score": 7
    },
    {
      "key": "select",
      "name": "选石配料",
      "model": "shelf",
      "x": -3,
      "z": -10,
      "color": "#38bdf8",
      "s": 1.25,
      "solid": true,
      "in": {
        "appraisal": 2,
        "gemstone": 1
      },
      "out": {
        "mount": 2
      },
      "cd": 2.3,
      "equip": "select",
      "score": 9
    },
    {
      "key": "cast",
      "name": "素金铸造",
      "model": "oven",
      "x": 3,
      "z": -10,
      "color": "#f59e0b",
      "s": 1.25,
      "solid": true,
      "in": {
        "mount": 2,
        "setting": 1
      },
      "out": {
        "ring": 2
      },
      "cd": 2.4,
      "equip": "cast",
      "score": 12
    },
    {
      "key": "set",
      "name": "精工镶嵌",
      "model": "machine",
      "x": 8,
      "z": -6,
      "color": "#f472b6",
      "s": 1.25,
      "solid": true,
      "in": {
        "mount": 2,
        "diamond": 1
      },
      "out": {
        "bespoke": 2
      },
      "cd": 2.6,
      "equip": "set",
      "score": 16,
      "reqResearch": "bespoke"
    },
    {
      "key": "heirloom",
      "name": "高定藏品台",
      "model": "star",
      "x": 0,
      "z": -14,
      "color": "#c084fc",
      "s": 1.3,
      "solid": true,
      "in": {
        "ring": 2,
        "bespoke": 1,
        "diamond": 1
      },
      "out": {
        "heirloom": 2
      },
      "cd": 3.0,
      "equip": "heirloom",
      "score": 22,
      "reqResearch": "heirloom"
    }
  ],
  "equipList": [
    {
      "key": "desk",
      "name": "鉴定柜台",
      "ico": "🔍",
      "cost": 175,
      "max": 4
    },
    {
      "key": "select",
      "name": "宝石陈列柜",
      "ico": "💎",
      "cost": 205,
      "max": 4
    },
    {
      "key": "cast",
      "name": "精密铸造炉",
      "ico": "🔥",
      "cost": 240,
      "max": 4
    },
    {
      "key": "set",
      "name": "显微镶嵌台",
      "ico": "⚙️",
      "cost": 280,
      "max": 4
    },
    {
      "key": "heirloom",
      "name": "高定保险展柜",
      "ico": "👑",
      "cost": 320,
      "max": 4
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "cert",
      "name": "珠宝鉴定证书",
      "ico": "📜",
      "cost": 450,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    {
      "key": "bespoke",
      "name": "定制钻饰工艺",
      "ico": "💍",
      "cost": 660,
      "desc": "解锁精工镶嵌台，钻饰售价 ×1.2",
      "req": "cert",
      "price": {
        "bespoke": 1.2
      }
    },
    {
      "key": "cast",
      "name": "失蜡精铸",
      "ico": "💍",
      "cost": 870,
      "desc": "素金饰品售价 ×1.25",
      "req": "bespoke",
      "price": {
        "ring": 1.25
      }
    },
    {
      "key": "heirloom",
      "name": "传世藏品认证",
      "ico": "👑",
      "cost": 1140,
      "desc": "解锁高定藏品台，藏品售价 ×1.3",
      "req": "cast",
      "price": {
        "heirloom": 1.3
      }
    },
    {
      "key": "brand",
      "name": "全城珠宝名店",
      "ico": "🏅",
      "cost": 1500,
      "desc": "全工序产量 +20%",
      "req": "heirloom",
      "yield": 0.2
    }
  ],
  "quota": {
    "base": 260,
    "grow": 68,
    "bonus": 120,
    "boss": 545
  },
  "maxWorkers": 3,
  "hireCost": 290,
  "workerWage": 50,
  "spoilRes": "bespoke",
  "hazards": 3,
  "hazardColor": "#f87171",
  "decorCount": 16,
  "decorModels": [
    "gem",
    "lamp",
    "sign",
    "shelf"
  ],
  "decorColors": [
    "#fbbf24",
    "#38bdf8",
    "#f472b6",
    "#a3e635"
  ],
  "bonusModel": "coin",
  "bonusRes": "gold",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "商厦小珠宝铺"
    },
    {
      "p": 2,
      "day": 4,
      "name": "定制珠宝坊"
    },
    {
      "p": 3,
      "day": 8,
      "name": "精工钻饰中心",
      "research": "cast"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城信赖名店",
      "research": "brand",
      "desc": "珠宝展压轴藏品筹备"
    }
  ],
  "events": [
    {
      "text": "婚庆旺季，素金饰品溢价 +35%",
      "priceMul": {
        "ring": 1.35
      }
    },
    {
      "text": "金料国际报价回落，抓紧囤货"
    },
    {
      "text": "VIP 定制定金到账 +¥180",
      "cash": 180
    },
    {
      "text": "展柜巡检延误，疲劳 +18",
      "fatigue": 18
    },
    {
      "text": "拍卖季预热，定制钻饰售价 +30%",
      "priceMul": {
        "bespoke": 1.3
      }
    },
    {
      "text": "世家老客推荐 +¥150",
      "cash": 150
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "第一件首饰",
      "ico": "📦",
      "desc": "累计产出 10 件",
      "test": function (s) { return s.totalProduced >= 10; }
    },
    {
      "key": "seller",
      "name": "镶嵌能手",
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
      "name": "珠宝全研发",
      "ico": "🔬",
      "desc": "完成全部 5 项研发",
      "test": function (s) { return Object.keys(s.research).length >= 5; }
    },
    {
      "key": "staff",
      "name": "匠人满员",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function (s) { return s.workers >= 3; }
    },
    {
      "key": "fame",
      "name": "世家口碑",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep >= 90; }
    },
    {
      "key": "brand",
      "name": "珠宝名店",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s) { return s.phase >= 4; }
    },
    {
      "key": "boss",
      "name": "压轴藏品",
      "ico": "🏆",
      "desc": "第 12 天达成终局配额",
      "test": function (s) { return s.day >= 12 && s.today.rev >= s.quota; }
    }
  ],
  "_resMap": {
    "gold": {
      "key": "gold",
      "name": "足金金料",
      "ico": "🪙",
      "base": 13
    },
    "diamond": {
      "key": "diamond",
      "name": "裸钻",
      "ico": "💎",
      "base": 15
    },
    "gemstone": {
      "key": "gemstone",
      "name": "彩色宝石",
      "ico": "🔴",
      "base": 11
    },
    "setting": {
      "key": "setting",
      "name": "镶嵌配托",
      "ico": "⚙️",
      "base": 9
    },
    "appraisal": {
      "key": "appraisal",
      "name": "鉴定证书",
      "ico": "📜",
      "base": 0,
      "buy": false
    },
    "mount": {
      "key": "mount",
      "name": "镶嵌半成品",
      "ico": "💍",
      "base": 0,
      "buy": false
    },
    "ring": {
      "key": "ring",
      "name": "素金饰品",
      "ico": "💍",
      "base": 56,
      "sell": true
    },
    "bespoke": {
      "key": "bespoke",
      "name": "定制钻饰",
      "ico": "✨",
      "base": 118,
      "sell": true
    },
    "heirloom": {
      "key": "heirloom",
      "name": "传世藏品",
      "ico": "👑",
      "base": 192,
      "sell": true
    }
  },
  "_equipMap": {
    "desk": {
      "key": "desk",
      "name": "鉴定柜台",
      "ico": "🔍",
      "cost": 175,
      "max": 4
    },
    "select": {
      "key": "select",
      "name": "宝石陈列柜",
      "ico": "💎",
      "cost": 205,
      "max": 4
    },
    "cast": {
      "key": "cast",
      "name": "精密铸造炉",
      "ico": "🔥",
      "cost": 240,
      "max": 4
    },
    "set": {
      "key": "set",
      "name": "显微镶嵌台",
      "ico": "⚙️",
      "cost": 280,
      "max": 4
    },
    "heirloom": {
      "key": "heirloom",
      "name": "高定保险展柜",
      "ico": "👑",
      "cost": 320,
      "max": 4
    }
  },
  "_researchMap": {
    "cert": {
      "key": "cert",
      "name": "珠宝鉴定证书",
      "ico": "📜",
      "cost": 450,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    "bespoke": {
      "key": "bespoke",
      "name": "定制钻饰工艺",
      "ico": "💍",
      "cost": 660,
      "desc": "解锁精工镶嵌台，钻饰售价 ×1.2",
      "req": "cert",
      "price": {
        "bespoke": 1.2
      }
    },
    "cast": {
      "key": "cast",
      "name": "失蜡精铸",
      "ico": "💍",
      "cost": 870,
      "desc": "素金饰品售价 ×1.25",
      "req": "bespoke",
      "price": {
        "ring": 1.25
      }
    },
    "heirloom": {
      "key": "heirloom",
      "name": "传世藏品认证",
      "ico": "👑",
      "cost": 1140,
      "desc": "解锁高定藏品台，藏品售价 ×1.3",
      "req": "cast",
      "price": {
        "heirloom": 1.3
      }
    },
    "brand": {
      "key": "brand",
      "name": "全城珠宝名店",
      "ico": "🏅",
      "cost": 1500,
      "desc": "全工序产量 +20%",
      "req": "heirloom",
      "yield": 0.2
    }
  }
}
  );
})();
