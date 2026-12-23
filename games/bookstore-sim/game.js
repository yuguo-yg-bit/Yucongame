(function () {
  'use strict';
  /* 书店大亨 —— 真 WebGL 3D 深度经营：实物资源链 + 市场波动 + 前置研发 + 疲劳事故 + 成就终局 */
  window.__TYCOON = new Tycoon3D(
{
  "id": "bookstore-sim",
  "title": "书店大亨",
  "seed": 5212,
  "world": {
    "mode": "third",
    "ground": "#332b24",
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
    "cash": 2100,
    "rent": 145,
    "rep": 50
  },
  "res": [
    {
      "key": "paper",
      "name": "简装书源",
      "ico": "📖",
      "base": 8
    },
    {
      "key": "hard",
      "name": "精装书源",
      "ico": "📕",
      "base": 12
    },
    {
      "key": "coffee",
      "name": "咖啡豆",
      "ico": "☕",
      "base": 9
    },
    {
      "key": "wrap",
      "name": "包装文具",
      "ico": "🎁",
      "base": 7
    },
    {
      "key": "wish",
      "name": "读者荐书单",
      "ico": "📝",
      "base": 0,
      "buy": false
    },
    {
      "key": "shelf",
      "name": "陈列书匣",
      "ico": "📚",
      "base": 0,
      "buy": false
    },
    {
      "key": "novel",
      "name": "热销图书",
      "ico": "📗",
      "base": 50,
      "sell": true
    },
    {
      "key": "signed",
      "name": "签名特装",
      "ico": "📘",
      "base": 106,
      "sell": true
    },
    {
      "key": "salon",
      "name": "书吧会员礼",
      "ico": "☕",
      "base": 174,
      "sell": true
    }
  ],
  "startInv": {
    "paper": 10,
    "hard": 6,
    "coffee": 6,
    "wrap": 8
  },
  "stations": [
    {
      "key": "desk",
      "name": "接待荐书",
      "model": "counter",
      "x": -8,
      "z": -8,
      "color": "#f4c95d",
      "s": 1.25,
      "solid": true,
      "in": {
        "paper": 1
      },
      "out": {
        "wish": 2
      },
      "cd": 2.1,
      "equip": "desk",
      "score": 7
    },
    {
      "key": "shelf",
      "name": "采编陈列",
      "model": "shelf",
      "x": -3,
      "z": -10,
      "color": "#a16207",
      "s": 1.25,
      "solid": true,
      "in": {
        "wish": 2,
        "hard": 1
      },
      "out": {
        "shelf": 2
      },
      "cd": 2.3,
      "equip": "shelf",
      "score": 9
    },
    {
      "key": "sale",
      "name": "收银包装",
      "model": "cashier",
      "x": 3,
      "z": -10,
      "color": "#38bdf8",
      "s": 1.25,
      "solid": true,
      "in": {
        "shelf": 2,
        "wrap": 1
      },
      "out": {
        "novel": 2
      },
      "cd": 2.4,
      "equip": "sale",
      "score": 12
    },
    {
      "key": "sign",
      "name": "签名特装台",
      "model": "table",
      "x": 8,
      "z": -6,
      "color": "#f472b6",
      "s": 1.25,
      "solid": true,
      "in": {
        "shelf": 2,
        "coffee": 1
      },
      "out": {
        "signed": 2
      },
      "cd": 2.6,
      "equip": "sign",
      "score": 16,
      "reqResearch": "signed"
    },
    {
      "key": "salon",
      "name": "独立书吧",
      "model": "chair",
      "x": 0,
      "z": -14,
      "color": "#c084fc",
      "s": 1.3,
      "solid": true,
      "in": {
        "novel": 2,
        "signed": 1,
        "coffee": 1
      },
      "out": {
        "salon": 2
      },
      "cd": 3.0,
      "equip": "salon",
      "score": 22,
      "reqResearch": "salon"
    }
  ],
  "equipList": [
    {
      "key": "desk",
      "name": "荐书前台",
      "ico": "📝",
      "cost": 150,
      "max": 4
    },
    {
      "key": "shelf",
      "name": "主题书架",
      "ico": "📚",
      "cost": 180,
      "max": 4
    },
    {
      "key": "sale",
      "name": "收银台",
      "ico": "💳",
      "cost": 215,
      "max": 4
    },
    {
      "key": "sign",
      "name": "签售活动台",
      "ico": "🖊️",
      "cost": 250,
      "max": 4
    },
    {
      "key": "salon",
      "name": "阁楼书吧",
      "ico": "☕",
      "cost": 290,
      "max": 4
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "card",
      "name": "读者会员卡",
      "ico": "💳",
      "cost": 410,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    {
      "key": "signed",
      "name": "作者签售通道",
      "ico": "🖊️",
      "cost": 600,
      "desc": "解锁签名特装台，特装售价 ×1.2",
      "req": "card",
      "price": {
        "signed": 1.2
      }
    },
    {
      "key": "aroma",
      "name": "咖啡香气陈列",
      "ico": "☕",
      "cost": 800,
      "desc": "热销图书售价 ×1.25",
      "req": "signed",
      "price": {
        "novel": 1.25
      }
    },
    {
      "key": "salon",
      "name": "独立书吧牌照",
      "ico": "🏛️",
      "cost": 1060,
      "desc": "解锁书吧会员礼，会员礼售价 ×1.3",
      "req": "aroma",
      "price": {
        "salon": 1.3
      }
    },
    {
      "key": "brand",
      "name": "全城文化书房",
      "ico": "🏅",
      "cost": 1380,
      "desc": "全工序产量 +20%",
      "req": "salon",
      "yield": 0.2
    }
  ],
  "quota": {
    "base": 245,
    "grow": 62,
    "bonus": 108,
    "boss": 510
  },
  "maxWorkers": 3,
  "hireCost": 250,
  "workerWage": 40,
  "spoilRes": "signed",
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
    "#38bdf8",
    "#d97706"
  ],
  "bonusModel": "coin",
  "bonusRes": "paper",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "旧城小书摊"
    },
    {
      "p": 2,
      "day": 4,
      "name": "社区独立书店"
    },
    {
      "p": 3,
      "day": 8,
      "name": "签售文化空间",
      "research": "aroma"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城闻名书房",
      "research": "brand",
      "desc": "城市阅读节主会场筹备"
    }
  ],
  "events": [
    {
      "text": "开学与考试季，热销图书溢价 +35%",
      "priceMul": {
        "novel": 1.35
      }
    },
    {
      "text": "出版社清仓，简装书源降价"
    },
    {
      "text": "读书会赞助到账 +¥165",
      "cash": 165
    },
    {
      "text": "整架理货，店员疲劳 +18",
      "fatigue": 18
    },
    {
      "text": "名家签售预热，签名特装售价 +30%",
      "priceMul": {
        "signed": 1.3
      }
    },
    {
      "text": "书友口碑推荐 +¥140",
      "cash": 140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "第一位读者",
      "ico": "📦",
      "desc": "累计产出 10 件",
      "test": function (s) { return s.totalProduced >= 10; }
    },
    {
      "key": "seller",
      "name": "荐书能手",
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
      "name": "书房全研发",
      "ico": "🔬",
      "desc": "完成全部 5 项研发",
      "test": function (s) { return Object.keys(s.research).length >= 5; }
    },
    {
      "key": "staff",
      "name": "店员满员",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function (s) { return s.workers >= 3; }
    },
    {
      "key": "fame",
      "name": "书香口碑",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep >= 90; }
    },
    {
      "key": "brand",
      "name": "文化书房",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s) { return s.phase >= 4; }
    },
    {
      "key": "boss",
      "name": "阅读节",
      "ico": "🏆",
      "desc": "第 12 天达成终局配额",
      "test": function (s) { return s.day >= 12 && s.today.rev >= s.quota; }
    }
  ],
  "_resMap": {
    "paper": {
      "key": "paper",
      "name": "简装书源",
      "ico": "📖",
      "base": 8
    },
    "hard": {
      "key": "hard",
      "name": "精装书源",
      "ico": "📕",
      "base": 12
    },
    "coffee": {
      "key": "coffee",
      "name": "咖啡豆",
      "ico": "☕",
      "base": 9
    },
    "wrap": {
      "key": "wrap",
      "name": "包装文具",
      "ico": "🎁",
      "base": 7
    },
    "wish": {
      "key": "wish",
      "name": "读者荐书单",
      "ico": "📝",
      "base": 0,
      "buy": false
    },
    "shelf": {
      "key": "shelf",
      "name": "陈列书匣",
      "ico": "📚",
      "base": 0,
      "buy": false
    },
    "novel": {
      "key": "novel",
      "name": "热销图书",
      "ico": "📗",
      "base": 50,
      "sell": true
    },
    "signed": {
      "key": "signed",
      "name": "签名特装",
      "ico": "📘",
      "base": 106,
      "sell": true
    },
    "salon": {
      "key": "salon",
      "name": "书吧会员礼",
      "ico": "☕",
      "base": 174,
      "sell": true
    }
  },
  "_equipMap": {
    "desk": {
      "key": "desk",
      "name": "荐书前台",
      "ico": "📝",
      "cost": 150,
      "max": 4
    },
    "shelf": {
      "key": "shelf",
      "name": "主题书架",
      "ico": "📚",
      "cost": 180,
      "max": 4
    },
    "sale": {
      "key": "sale",
      "name": "收银台",
      "ico": "💳",
      "cost": 215,
      "max": 4
    },
    "sign": {
      "key": "sign",
      "name": "签售活动台",
      "ico": "🖊️",
      "cost": 250,
      "max": 4
    },
    "salon": {
      "key": "salon",
      "name": "阁楼书吧",
      "ico": "☕",
      "cost": 290,
      "max": 4
    }
  },
  "_researchMap": {
    "card": {
      "key": "card",
      "name": "读者会员卡",
      "ico": "💳",
      "cost": 410,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    "signed": {
      "key": "signed",
      "name": "作者签售通道",
      "ico": "🖊️",
      "cost": 600,
      "desc": "解锁签名特装台，特装售价 ×1.2",
      "req": "card",
      "price": {
        "signed": 1.2
      }
    },
    "aroma": {
      "key": "aroma",
      "name": "咖啡香气陈列",
      "ico": "☕",
      "cost": 800,
      "desc": "热销图书售价 ×1.25",
      "req": "signed",
      "price": {
        "novel": 1.25
      }
    },
    "salon": {
      "key": "salon",
      "name": "独立书吧牌照",
      "ico": "🏛️",
      "cost": 1060,
      "desc": "解锁书吧会员礼，会员礼售价 ×1.3",
      "req": "aroma",
      "price": {
        "salon": 1.3
      }
    },
    "brand": {
      "key": "brand",
      "name": "全城文化书房",
      "ico": "🏅",
      "cost": 1380,
      "desc": "全工序产量 +20%",
      "req": "salon",
      "yield": 0.2
    }
  }
}
  );
})();
