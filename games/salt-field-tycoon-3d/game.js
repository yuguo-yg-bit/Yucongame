(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "salt-field-tycoon-3d",
  "seed": 92402,
  "quota": {
    "base": 600,
    "grow": 130,
    "bonus": 180,
    "boss": 860
  },
  "maxWorkers": 3,
  "hireCost": 340,
  "workerWage": 58,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "gem",
  "bonusRes": "brine",
  "spoilRes": "crystal",
  "hazardColor": "#94a3b8",
  "ground": "#6d8a78",
  "playerColor": "#facc15",
  "decorModels": [
    "water",
    "crate",
    "barrel",
    "lamp"
  ],
  "decorColors": [
    "#2b8fb3",
    "#a1663a",
    "#cbd5e1",
    "#f4c95d"
  ],
  "res": [
    {
      "key": "brine",
      "name": "海水",
      "ico": "🌊",
      "base": 5
    },
    {
      "key": "mat",
      "name": "芦苇席",
      "ico": "🪵",
      "base": 6
    },
    {
      "key": "fuel",
      "name": "燃料",
      "ico": "⛽",
      "base": 7
    },
    {
      "key": "bag",
      "name": "包装袋",
      "ico": "🛍️",
      "base": 5
    },
    {
      "key": "concentrate",
      "name": "浓缩卤水",
      "ico": "💧",
      "base": 0,
      "buy": false
    },
    {
      "key": "crystal",
      "name": "粗盐晶",
      "ico": "🧊",
      "base": 0,
      "buy": false
    },
    {
      "key": "refined",
      "name": "精制盐",
      "ico": "✨",
      "base": 0,
      "buy": false
    },
    {
      "key": "table",
      "name": "食用海盐",
      "ico": "🧂",
      "base": 170,
      "sell": true
    },
    {
      "key": "industrial",
      "name": "工业用盐",
      "ico": "🏭",
      "base": 145,
      "sell": true
    },
    {
      "key": "gift",
      "name": "海盐礼盒",
      "ico": "🎁",
      "base": 230,
      "sell": true
    }
  ],
  "startInv": {
    "brine": 26,
    "mat": 22,
    "fuel": 18,
    "bag": 20
  },
  "stations": [
    {
      "key": "intake",
      "name": "引潮纳水",
      "model": "water",
      "x": -9,
      "z": -9,
      "color": "#38bdf8",
      "s": 1.25,
      "cd": 2.2,
      "equip": "intake",
      "score": 9,
      "in": {
        "brine": 1
      },
      "out": {
        "concentrate": 2
      }
    },
    {
      "key": "evap",
      "name": "蒸发结晶",
      "model": "sink",
      "x": -2,
      "z": -10,
      "color": "#86efac",
      "s": 1.25,
      "cd": 2.4,
      "equip": "evap",
      "score": 11,
      "in": {
        "concentrate": 1,
        "mat": 1
      },
      "out": {
        "crystal": 2
      }
    },
    {
      "key": "harvest",
      "name": "收盐堆坨",
      "model": "crate",
      "x": 5,
      "z": -9,
      "color": "#f4c95d",
      "s": 1.2,
      "cd": 2.6,
      "equip": "harvest",
      "score": 12,
      "in": {
        "crystal": 1,
        "fuel": 1
      },
      "out": {
        "refined": 2
      }
    },
    {
      "key": "pack",
      "name": "精制分装",
      "model": "cashier",
      "x": 10,
      "z": -4,
      "color": "#fb923c",
      "s": 1.25,
      "cd": 2.5,
      "equip": "pack",
      "score": 12,
      "in": {
        "refined": 1,
        "bag": 1
      },
      "out": {
        "table": 2
      }
    },
    {
      "key": "industry",
      "name": "工业盐专线",
      "model": "barrel",
      "x": 10,
      "z": 4,
      "color": "#a5b4fc",
      "s": 1.2,
      "cd": 2.9,
      "equip": "industry",
      "score": 14,
      "reqResearch": "indline",
      "in": {
        "crystal": 2,
        "mat": 1
      },
      "out": {
        "industrial": 2
      }
    },
    {
      "key": "gift",
      "name": "海盐礼盒",
      "model": "shelf",
      "x": 3,
      "z": 10,
      "color": "#f472b6",
      "s": 1.25,
      "cd": 3.0,
      "equip": "gift",
      "score": 17,
      "reqResearch": "giftbox",
      "in": {
        "refined": 1,
        "bag": 2
      },
      "out": {
        "gift": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "intake",
      "name": "潮汐闸门",
      "ico": "🌊",
      "cost": 200,
      "max": 4
    },
    {
      "key": "evap",
      "name": "梯度蒸发池",
      "ico": "☀️",
      "cost": 260,
      "max": 4
    },
    {
      "key": "harvest",
      "name": "自动收盐车",
      "ico": "🚜",
      "cost": 320,
      "max": 4
    },
    {
      "key": "pack",
      "name": "洁净分装线",
      "ico": "📦",
      "cost": 370,
      "max": 4
    },
    {
      "key": "industry",
      "name": "工业散装线",
      "ico": "🏭",
      "cost": 420,
      "max": 4
    },
    {
      "key": "gift",
      "name": "文创礼盒线",
      "ico": "🎁",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "grad",
      "name": "梯度蒸发工艺",
      "ico": "🧪",
      "cost": 420,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "indline",
      "name": "工业盐供应资质",
      "ico": "🏭",
      "cost": 620,
      "desc": "解锁工业盐专线",
      "req": "grad"
    },
    {
      "key": "giftbox",
      "name": "海盐文创礼盒",
      "ico": "🎁",
      "cost": 760,
      "desc": "解锁海盐礼盒",
      "req": "indline"
    },
    {
      "key": "brand",
      "name": "天然海盐品牌",
      "ico": "📣",
      "cost": 1060,
      "desc": "礼盒与食用盐溢价",
      "req": "giftbox",
      "price": {
        "gift": 1.3,
        "table": 1.2
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "海边小盐田"
    },
    {
      "p": 2,
      "day": 4,
      "name": "盐区合作社"
    },
    {
      "p": 3,
      "day": 8,
      "name": "现代化晒场",
      "research": "grad"
    },
    {
      "p": 4,
      "day": 11,
      "name": "海盐产业集团",
      "research": "brand",
      "desc": "承接全国商超礼盒订单"
    }
  ],
  "events": [
    {
      "text": "盛夏晴热，蒸发效率提升",
      "priceMul": {
        "table": 1.3
      }
    },
    {
      "text": "商超签订长期供货协议 +¥240",
      "cash": 240
    },
    {
      "text": "风暴潮来袭，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "节礼季，海盐礼盒 +45%",
      "priceMul": {
        "gift": 1.45
      }
    },
    {
      "text": "盐田设备补贴 +¥160",
      "cash": 160
    },
    {
      "text": "燃料涨价 −¥140",
      "cash": -140
    }
  ],
  "sim": {
    "days": 12,
    "dayLength": 76,
    "cash": 3800,
    "rent": 0,
    "rep": 50
  },
  "world": {
    "mode": "third",
    "ground": "#6d8a78",
    "playerColor": "#facc15",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "achievements": [
    {
      "key": "first",
      "name": "初试晒盐",
      "ico": "🎯",
      "desc": "累计完成 10 次工位作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "盐运通商",
      "ico": "📤",
      "desc": "累计完成 20 单出货",
      "test": function(s,g){return s.totalSold>=20;}
    },
    {
      "key": "rich",
      "name": "单日营收破千",
      "ico": "💎",
      "desc": "单日营收 ≥1000",
      "test": function(s,g){return s.maxDayRev>=1000;}
    },
    {
      "key": "tech",
      "name": "技术先锋",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "专业团队",
      "ico": "👷",
      "desc": "招募 3 名员工",
      "test": function(s,g){return s.workers>=3;}
    },
    {
      "key": "fame",
      "name": "金字口碑",
      "ico": "⭐",
      "desc": "口碑达到 80",
      "test": function(s,g){return g.rep>=80;}
    },
    {
      "key": "boss",
      "name": "海盐巨擘",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
