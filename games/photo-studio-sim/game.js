(function () {
  'use strict';
  /* 摄影工作室大亨 —— 真 WebGL 3D 深度经营：实物资源链 + 市场波动 + 前置研发 + 疲劳事故 + 成就终局 */
  window.__TYCOON = new Tycoon3D(
{
  "id": "photo-studio-sim",
  "title": "摄影工作室大亨",
  "seed": 4505,
  "world": {
    "mode": "first",
    "ground": "#2a2533",
    "playerColor": "#c084fc",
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
    "rent": 165,
    "rep": 50
  },
  "res": [
    {
      "key": "paper",
      "name": "背景纸卷",
      "ico": "🎨",
      "base": 8
    },
    {
      "key": "light",
      "name": "柔光耗材",
      "ico": "💡",
      "base": 9
    },
    {
      "key": "lens",
      "name": "镜头滤镜",
      "ico": "🔭",
      "base": 12
    },
    {
      "key": "album",
      "name": "相册装帧",
      "ico": "📖",
      "base": 10
    },
    {
      "key": "booking",
      "name": "拍摄档期",
      "ico": "📅",
      "base": 0,
      "buy": false
    },
    {
      "key": "rawshot",
      "name": "原始底片",
      "ico": "🖼️",
      "base": 0,
      "buy": false
    },
    {
      "key": "portrait",
      "name": "写真套系",
      "ico": "📷",
      "base": 52,
      "sell": true
    },
    {
      "key": "commercial",
      "name": "商业大片",
      "ico": "🎬",
      "base": 108,
      "sell": true
    },
    {
      "key": "editorial",
      "name": "杂志封面",
      "ico": "🌟",
      "base": 178,
      "sell": true
    }
  ],
  "startInv": {
    "paper": 10,
    "light": 8,
    "lens": 5,
    "album": 5
  },
  "stations": [
    {
      "key": "desk",
      "name": "档期接待",
      "model": "counter",
      "x": -8,
      "z": -8,
      "color": "#c084fc",
      "s": 1.25,
      "solid": true,
      "in": {
        "paper": 1
      },
      "out": {
        "booking": 2
      },
      "cd": 2.1,
      "equip": "desk",
      "score": 7
    },
    {
      "key": "set",
      "name": "布景与打光",
      "model": "lamp",
      "x": -3,
      "z": -10,
      "color": "#f4c95d",
      "s": 1.25,
      "solid": true,
      "in": {
        "booking": 2,
        "light": 1
      },
      "out": {
        "rawshot": 2
      },
      "cd": 2.3,
      "equip": "set",
      "score": 9
    },
    {
      "key": "shoot",
      "name": "影棚拍摄",
      "model": "machine",
      "x": 3,
      "z": -10,
      "color": "#38bdf8",
      "s": 1.25,
      "solid": true,
      "in": {
        "rawshot": 2,
        "lens": 1
      },
      "out": {
        "portrait": 2
      },
      "cd": 2.4,
      "equip": "shoot",
      "score": 12
    },
    {
      "key": "retouch",
      "name": "商业精修台",
      "model": "shelf",
      "x": 8,
      "z": -6,
      "color": "#f472b6",
      "s": 1.25,
      "solid": true,
      "in": {
        "rawshot": 2,
        "album": 1
      },
      "out": {
        "commercial": 2
      },
      "cd": 2.6,
      "equip": "retouch",
      "score": 16,
      "reqResearch": "commercial"
    },
    {
      "key": "editorial",
      "name": "杂志封面棚",
      "model": "star",
      "x": 0,
      "z": -14,
      "color": "#fbbf24",
      "s": 1.3,
      "solid": true,
      "in": {
        "portrait": 2,
        "commercial": 1,
        "album": 1
      },
      "out": {
        "editorial": 2
      },
      "cd": 3.0,
      "equip": "editorial",
      "score": 22,
      "reqResearch": "editorial"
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
      "key": "set",
      "name": "电动背景架",
      "ico": "🎨",
      "cost": 185,
      "max": 4
    },
    {
      "key": "shoot",
      "name": "全画幅机身",
      "ico": "📷",
      "cost": 225,
      "max": 4
    },
    {
      "key": "retouch",
      "name": "色彩校准屏",
      "ico": "🖥️",
      "cost": 260,
      "max": 4
    },
    {
      "key": "editorial",
      "name": "大片影棚",
      "ico": "🌟",
      "cost": 300,
      "max": 4
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "online",
      "name": "线上选片系统",
      "ico": "☁️",
      "cost": 420,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    {
      "key": "commercial",
      "name": "商业摄影资质",
      "ico": "🎬",
      "cost": 620,
      "desc": "解锁商业精修台，商业大片售价 ×1.2",
      "req": "online",
      "price": {
        "commercial": 1.2
      }
    },
    {
      "key": "softbox",
      "name": "柔光布光方案",
      "ico": "💡",
      "cost": 820,
      "desc": "写真套系售价 ×1.25",
      "req": "commercial",
      "price": {
        "portrait": 1.25
      }
    },
    {
      "key": "editorial",
      "name": "杂志合作通道",
      "ico": "🌟",
      "cost": 1080,
      "desc": "解锁杂志封面棚，封面售价 ×1.3",
      "req": "softbox",
      "price": {
        "editorial": 1.3
      }
    },
    {
      "key": "brand",
      "name": "网红影楼品牌",
      "ico": "🏅",
      "cost": 1420,
      "desc": "全工序产量 +20%",
      "req": "editorial",
      "yield": 0.2
    }
  ],
  "quota": {
    "base": 250,
    "grow": 65,
    "bonus": 112,
    "boss": 525
  },
  "maxWorkers": 3,
  "hireCost": 265,
  "workerWage": 44,
  "spoilRes": "album",
  "hazards": 2,
  "hazardColor": "#fbbf24",
  "decorCount": 16,
  "decorModels": [
    "lamp",
    "sign",
    "chair",
    "crate"
  ],
  "decorColors": [
    "#c084fc",
    "#f4c95d",
    "#f472b6",
    "#38bdf8"
  ],
  "bonusModel": "coin",
  "bonusRes": "paper",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "老城小影棚"
    },
    {
      "p": 2,
      "day": 4,
      "name": "写真工作室"
    },
    {
      "p": 3,
      "day": 8,
      "name": "商业摄影机构",
      "research": "softbox"
    },
    {
      "p": 4,
      "day": 11,
      "name": "网红影楼",
      "research": "brand",
      "desc": "年度品牌大片筹备"
    }
  ],
  "events": [
    {
      "text": "毕业季写真爆满，套系溢价 +35%",
      "priceMul": {
        "portrait": 1.35
      }
    },
    {
      "text": "背景纸厂商清仓，抓紧囤货"
    },
    {
      "text": "品牌试拍定金到账 +¥170",
      "cash": 170
    },
    {
      "text": "连拍十小时，摄影师疲劳 +18",
      "fatigue": 18
    },
    {
      "text": "电商大促商拍需求旺，大片售价 +30%",
      "priceMul": {
        "commercial": 1.3
      }
    },
    {
      "text": "老客转介绍 +¥140",
      "cash": 140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "第一组写真",
      "ico": "📦",
      "desc": "累计产出 10 件",
      "test": function (s) { return s.totalProduced >= 10; }
    },
    {
      "key": "seller",
      "name": "快门能手",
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
      "name": "影棚全研发",
      "ico": "🔬",
      "desc": "完成全部 5 项研发",
      "test": function (s) { return Object.keys(s.research).length >= 5; }
    },
    {
      "key": "staff",
      "name": "团队满员",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function (s) { return s.workers >= 3; }
    },
    {
      "key": "fame",
      "name": "光影口碑",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep >= 90; }
    },
    {
      "key": "brand",
      "name": "网红影楼",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s) { return s.phase >= 4; }
    },
    {
      "key": "boss",
      "name": "年度大片",
      "ico": "🏆",
      "desc": "第 12 天达成终局配额",
      "test": function (s) { return s.day >= 12 && s.today.rev >= s.quota; }
    }
  ],
  "_resMap": {
    "paper": {
      "key": "paper",
      "name": "背景纸卷",
      "ico": "🎨",
      "base": 8
    },
    "light": {
      "key": "light",
      "name": "柔光耗材",
      "ico": "💡",
      "base": 9
    },
    "lens": {
      "key": "lens",
      "name": "镜头滤镜",
      "ico": "🔭",
      "base": 12
    },
    "album": {
      "key": "album",
      "name": "相册装帧",
      "ico": "📖",
      "base": 10
    },
    "booking": {
      "key": "booking",
      "name": "拍摄档期",
      "ico": "📅",
      "base": 0,
      "buy": false
    },
    "rawshot": {
      "key": "rawshot",
      "name": "原始底片",
      "ico": "🖼️",
      "base": 0,
      "buy": false
    },
    "portrait": {
      "key": "portrait",
      "name": "写真套系",
      "ico": "📷",
      "base": 52,
      "sell": true
    },
    "commercial": {
      "key": "commercial",
      "name": "商业大片",
      "ico": "🎬",
      "base": 108,
      "sell": true
    },
    "editorial": {
      "key": "editorial",
      "name": "杂志封面",
      "ico": "🌟",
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
    "set": {
      "key": "set",
      "name": "电动背景架",
      "ico": "🎨",
      "cost": 185,
      "max": 4
    },
    "shoot": {
      "key": "shoot",
      "name": "全画幅机身",
      "ico": "📷",
      "cost": 225,
      "max": 4
    },
    "retouch": {
      "key": "retouch",
      "name": "色彩校准屏",
      "ico": "🖥️",
      "cost": 260,
      "max": 4
    },
    "editorial": {
      "key": "editorial",
      "name": "大片影棚",
      "ico": "🌟",
      "cost": 300,
      "max": 4
    }
  },
  "_researchMap": {
    "online": {
      "key": "online",
      "name": "线上选片系统",
      "ico": "☁️",
      "cost": 420,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    "commercial": {
      "key": "commercial",
      "name": "商业摄影资质",
      "ico": "🎬",
      "cost": 620,
      "desc": "解锁商业精修台，商业大片售价 ×1.2",
      "req": "online",
      "price": {
        "commercial": 1.2
      }
    },
    "softbox": {
      "key": "softbox",
      "name": "柔光布光方案",
      "ico": "💡",
      "cost": 820,
      "desc": "写真套系售价 ×1.25",
      "req": "commercial",
      "price": {
        "portrait": 1.25
      }
    },
    "editorial": {
      "key": "editorial",
      "name": "杂志合作通道",
      "ico": "🌟",
      "cost": 1080,
      "desc": "解锁杂志封面棚，封面售价 ×1.3",
      "req": "softbox",
      "price": {
        "editorial": 1.3
      }
    },
    "brand": {
      "key": "brand",
      "name": "网红影楼品牌",
      "ico": "🏅",
      "cost": 1420,
      "desc": "全工序产量 +20%",
      "req": "editorial",
      "yield": 0.2
    }
  }
}
  );
})();
