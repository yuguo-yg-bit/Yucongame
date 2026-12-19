(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "cosmetics-tycoon-3d",
  "name": "化妆品大亨 3D",
  "en": "Cosmetics Tycoon 3D",
  "icon": "💄",
  "seed": 99002,
  "world": {
    "mode": "third",
    "ground": "#2e2440",
    "playerColor": "#a3e635",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "化妆品大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3600,
    "rent": 220,
    "rep": 50
  },
  "quota": {
    "base": 640,
    "grow": 135,
    "bonus": 180,
    "boss": 860
  },
  "maxWorkers": 3,
  "hireCost": 320,
  "workerWage": 58,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "desc": "第二视角亲手经营立体化妆品工坊：采购基础油与花萃、萃取精华、浓缩乳化、灌装面霜、精致包装，出售面霜与礼盒，12 天把小作坊做成美妆集团。",
  "ov": "你是化妆品工坊的老板。摄像机随你在第二视角立体车间移动，走到各工位按 E 逐步作业：萃取→浓缩→乳化→灌装包装，再到右侧面板采购基础油与花萃、出售面霜礼盒、升级设备、研发配方、雇请工人。美妆价格每天波动，每天达成营收配额，12 天做成美妆集团！",
  "res": [
    {
      "key": "carrier",
      "name": "基础油",
      "ico": "🫒",
      "base": 12
    },
    {
      "key": "floral",
      "name": "花萃",
      "ico": "🌸",
      "base": 9
    },
    {
      "key": "botanical",
      "name": "花草精华",
      "ico": "🌿",
      "base": 0,
      "buy": false
    },
    {
      "key": "essence",
      "name": "浓缩精华",
      "ico": "💧",
      "base": 0,
      "buy": false
    },
    {
      "key": "cream",
      "name": "养颜面霜",
      "ico": "🧴",
      "base": 140,
      "sell": true
    },
    {
      "key": "gift",
      "name": "美妆礼盒",
      "ico": "🎁",
      "base": 210,
      "sell": true
    }
  ],
  "startInv": {
    "carrier": 20,
    "floral": 12
  },
  "stations": [
    {
      "key": "extract",
      "name": "萃取罐",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#a3e635",
      "s": 1.25,
      "in": {
        "carrier": 2,
        "floral": 1
      },
      "out": {
        "botanical": 3
      },
      "cd": 2.4,
      "equip": "ext",
      "score": 9
    },
    {
      "key": "condense",
      "name": "浓缩锅",
      "model": "oven",
      "x": -2,
      "z": -10,
      "color": "#fb923c",
      "s": 1.3,
      "in": {
        "botanical": 3
      },
      "out": {
        "essence": 3
      },
      "cd": 2.6,
      "equip": "cond",
      "score": 12
    },
    {
      "key": "emulsify",
      "name": "乳化机",
      "model": "machine",
      "x": 5,
      "z": -9,
      "color": "#38bdf8",
      "s": 1.3,
      "in": {
        "essence": 3
      },
      "out": {
        "cream": 3
      },
      "cd": 2.7,
      "equip": "emul",
      "score": 14
    },
    {
      "key": "packing",
      "name": "包装线",
      "model": "building",
      "x": 10,
      "z": 3,
      "color": "#f472b6",
      "s": 1.3,
      "in": {
        "cream": 2
      },
      "out": {
        "gift": 3
      },
      "cd": 3.0,
      "equip": "pack",
      "score": 16,
      "reqResearch": "brand"
    }
  ],
  "equipList": [
    {
      "key": "ext",
      "name": "萃取罐",
      "ico": "⚗️",
      "cost": 200,
      "max": 4
    },
    {
      "key": "cond",
      "name": "浓缩锅",
      "ico": "🔥",
      "cost": 260,
      "max": 4
    },
    {
      "key": "emul",
      "name": "乳化机",
      "ico": "🌀",
      "cost": 340,
      "max": 4
    },
    {
      "key": "pack",
      "name": "包装机",
      "ico": "🎁",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "pure",
      "name": "植物提纯",
      "ico": "🌿",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "concentrate",
      "name": "低温浓缩",
      "ico": "💧",
      "cost": 650,
      "desc": "产量提升",
      "req": "pure",
      "yield": 0.14
    },
    {
      "key": "brand",
      "name": "品牌包装",
      "ico": "🎀",
      "cost": 880,
      "desc": "解锁包装线",
      "req": "concentrate"
    },
    {
      "key": "luxury",
      "name": "奢华配方",
      "ico": "💎",
      "cost": 1100,
      "desc": "美妆售价提升",
      "req": "brand",
      "price": {
        "cream": 1.25,
        "gift": 1.3
      }
    }
  ],
  "spoilRes": "botanical",
  "hazardColor": "#c0b0d0",
  "decorModels": [
    "tree",
    "crate",
    "barrel",
    "machine"
  ],
  "decorColors": [
    "#7a4a9a",
    "#8a6236",
    "#a16207",
    "#64748b"
  ],
  "bonusRes": "floral",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "手作工坊"
    },
    {
      "p": 2,
      "day": 4,
      "name": "萃取车间"
    },
    {
      "p": 3,
      "day": 8,
      "name": "美妆工厂",
      "research": "concentrate"
    },
    {
      "p": 4,
      "day": 11,
      "name": "美妆集团",
      "research": "luxury",
      "desc": "奢华配方"
    }
  ],
  "events": [
    {
      "text": "美妆节，面霜 +30%",
      "priceMul": {
        "cream": 1.3
      }
    },
    {
      "text": "电商订单 +¥240",
      "cash": 240
    },
    {
      "text": "设备故障，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "节日热销，礼盒 +45%",
      "priceMul": {
        "gift": 1.45
      }
    },
    {
      "text": "科研补贴 +¥160",
      "cash": 160
    },
    {
      "text": "原料涨价，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首批成品",
      "ico": "🧴",
      "desc": "累计产出 10 件",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "美妆畅销",
      "ico": "🎁",
      "desc": "累计售出 20 单",
      "test": function(s,g){return s.totalSold>=20;}
    },
    {
      "key": "rich",
      "name": "日营收破千",
      "ico": "💰",
      "desc": "单日营收 ≥1000",
      "test": function(s,g){return s.maxDayRev>=1000;}
    },
    {
      "key": "tech",
      "name": "研发全开",
      "ico": "🔬",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "工人满员",
      "ico": "👷",
      "desc": "雇佣 3 名工人",
      "test": function(s,g){return s.workers>=3;}
    },
    {
      "key": "fame",
      "name": "口碑名企",
      "ico": "⭐",
      "desc": "口碑达到 80",
      "test": function(s,g){return g.rep>=80;}
    },
    {
      "key": "boss",
      "name": "美妆大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
