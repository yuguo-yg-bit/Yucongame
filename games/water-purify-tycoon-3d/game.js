(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "water-purify-tycoon-3d",
  "name": "纯净水厂大亨 3D",
  "en": "Pure Water Tycoon 3D",
  "icon": "💧",
  "seed": 84032,
  "world": {
    "mode": "third",
    "ground": "#173038",
    "playerColor": "#bae6fd",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "纯净水厂大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3800,
    "rent": 230,
    "rep": 50
  },
  "quota": {
    "base": 640,
    "grow": 135,
    "bonus": 180,
    "boss": 880
  },
  "maxWorkers": 3,
  "hireCost": 340,
  "workerWage": 60,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "desc": "第二视角亲手经营立体纯净水厂：抽取原水、精滤除杂、矿化调质、灌装桶装、礼盒封装，12 天把乡镇小水厂做成全城知名的纯净水品牌。",
  "ov": "你是一家乡镇纯净水厂的老板。摄像机随你在第二视角立体水厂移动，走到各工位按 E 逐步推进：原水塔→精滤机→矿化槽→灌装线→礼盒线，再到右侧面板采购原水与滤芯、出售纯净水与桶装水、升级设备、研发膜技术与矿化工艺、招募工人。每天用水需求与预算都在变化，达成营收配额，12 天做成全城知名的纯净水品牌！",
  "res": [
    {
      "key": "raw",
      "name": "原水",
      "ico": "🛢️",
      "base": 6
    },
    {
      "key": "cartridge",
      "name": "滤芯",
      "ico": "🧯",
      "base": 12
    },
    {
      "key": "prefilter",
      "name": "粗滤水",
      "ico": "🫗",
      "base": 0,
      "buy": false
    },
    {
      "key": "pure",
      "name": "纯净水",
      "ico": "💧",
      "base": 175,
      "sell": true
    },
    {
      "key": "mineral",
      "name": "矿泉水",
      "ico": "🚰",
      "base": 245,
      "sell": true
    },
    {
      "key": "bucket",
      "name": "桶装水",
      "ico": "🪣",
      "base": 210,
      "sell": true
    },
    {
      "key": "gift",
      "name": "水礼盒",
      "ico": "🎁",
      "base": 300,
      "sell": true
    }
  ],
  "startInv": {
    "raw": 24,
    "cartridge": 12
  },
  "stations": [
    {
      "key": "rawtower",
      "name": "原水塔",
      "model": "barrel",
      "x": -9,
      "z": -9,
      "color": "#bae6fd",
      "s": 1.35,
      "in": {
        "raw": 2
      },
      "out": {
        "prefilter": 3
      },
      "cd": 2.4,
      "equip": "rawtower",
      "score": 9
    },
    {
      "key": "refine",
      "name": "精滤机",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#60a5fa",
      "s": 1.3,
      "in": {
        "prefilter": 3,
        "cartridge": 1
      },
      "out": {
        "pure": 3
      },
      "cd": 2.6,
      "equip": "refine",
      "score": 12
    },
    {
      "key": "mineral",
      "name": "矿化槽",
      "model": "sink",
      "x": 5,
      "z": -9,
      "color": "#38bdf8",
      "s": 1.3,
      "in": {
        "pure": 2
      },
      "out": {
        "mineral": 3
      },
      "cd": 2.7,
      "equip": "mineral",
      "score": 14,
      "reqResearch": "mineral"
    },
    {
      "key": "fill",
      "name": "灌装线",
      "model": "cashier",
      "x": 10,
      "z": -4,
      "color": "#7dd3fc",
      "s": 1.35,
      "in": {
        "pure": 3
      },
      "out": {
        "bucket": 3
      },
      "cd": 2.9,
      "equip": "fill",
      "score": 15
    },
    {
      "key": "pack",
      "name": "礼盒线",
      "model": "counter",
      "x": 10,
      "z": 4,
      "color": "#e0f2fe",
      "s": 1.3,
      "in": {
        "mineral": 1,
        "bucket": 2
      },
      "out": {
        "gift": 3
      },
      "cd": 3.0,
      "equip": "pack",
      "score": 16,
      "reqResearch": "pack"
    }
  ],
  "equipList": [
    {
      "key": "rawtower",
      "name": "原水塔",
      "ico": "🛢️",
      "cost": 200,
      "max": 4
    },
    {
      "key": "refine",
      "name": "精滤机",
      "ico": "⚙️",
      "cost": 260,
      "max": 4
    },
    {
      "key": "mineral",
      "name": "矿化槽",
      "ico": "💧",
      "cost": 340,
      "max": 4
    },
    {
      "key": "fill",
      "name": "灌装线",
      "ico": "🪣",
      "cost": 400,
      "max": 4
    },
    {
      "key": "pack",
      "name": "礼盒线",
      "ico": "🎁",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "membrane",
      "name": "膜过滤技术",
      "ico": "🧪",
      "cost": 420,
      "desc": "全线生产效率提升",
      "yield": 0.12
    },
    {
      "key": "mineral",
      "name": "矿化工艺",
      "ico": "💎",
      "cost": 650,
      "desc": "解锁矿化槽"
    },
    {
      "key": "pack",
      "name": "礼盒产线",
      "ico": "🎁",
      "cost": 880,
      "desc": "解锁礼盒线",
      "req": "mineral"
    },
    {
      "key": "brand",
      "name": "品牌溢价",
      "ico": "🏷️",
      "cost": 1100,
      "desc": "桶装水与礼盒售价提升",
      "req": "pack",
      "price": {
        "bucket": 1.25,
        "gift": 1.3
      }
    }
  ],
  "spoilRes": "pure",
  "hazardColor": "#a8c0cc",
  "decorModels": [
    "barrel",
    "crate",
    "sink",
    "lamp"
  ],
  "decorColors": [
    "#3f7f5f",
    "#8a6236",
    "#6d8a78",
    "#f4c95d"
  ],
  "bonusRes": "raw",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "乡镇小水厂"
    },
    {
      "p": 2,
      "day": 4,
      "name": "城市纯净水厂"
    },
    {
      "p": 3,
      "day": 8,
      "name": "瓶装水品牌",
      "research": "membrane"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城水务龙头",
      "research": "brand",
      "desc": "知名品牌"
    }
  ],
  "events": [
    {
      "text": "夏季用水高峰，采购成本下降",
      "cash": 180
    },
    {
      "text": "品牌推广补贴 +¥240",
      "cash": 240
    },
    {
      "text": "连续生产，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "纯净水抢购，售价 +45%",
      "priceMul": {
        "pure": 1.45
      }
    },
    {
      "text": "大客户团购 +¥160",
      "cash": 160
    },
    {
      "text": "滤芯涨价支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "开业首日",
      "ico": "🏭",
      "desc": "累计完成 10 次处置",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "出货标杆",
      "ico": "📤",
      "desc": "累计售出 20 件成品",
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
      "name": "员工满员",
      "ico": "👷",
      "desc": "招募 3 名员工",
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
      "name": "水业大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
