(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "herbal-medicine-tycoon-3d",
  "name": "中药炮制大亨 3D",
  "title": "中药炮制大亨 3D",
  "seed": 22711,
  "quota": {
    "base": 620,
    "grow": 135,
    "bonus": 195,
    "boss": 900
  },
  "maxWorkers": 3,
  "hireCost": 350,
  "workerWage": 60,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "bonusRes": "mat1",
  "spoilRes": "mid1",
  "hazardColor": "#eab308",
  "ground": "#3f5b44",
  "playerColor": "#a3e635",
  "decorModels": [
    "tree",
    "crate",
    "barrel",
    "lamp"
  ],
  "decorColors": [
    "#15803d",
    "#a16207",
    "#d97706",
    "#f4c95d"
  ],
  "res": [
    {
      "key": "mat1",
      "name": "精选原料",
      "ico": "📦",
      "base": 6
    },
    {
      "key": "mat2",
      "name": "辅料包材",
      "ico": "🧰",
      "base": 5
    },
    {
      "key": "mat3",
      "name": "工艺耗材",
      "ico": "🧵",
      "base": 7
    },
    {
      "key": "mat4",
      "name": "特性配料",
      "ico": "🌿",
      "base": 6
    },
    {
      "key": "mat5",
      "name": "精装配件",
      "ico": "🎀",
      "base": 5
    },
    {
      "key": "mat6",
      "name": "检测认证件",
      "ico": "📡",
      "base": 7
    },
    {
      "key": "mid1",
      "name": "初制半成品",
      "ico": "⚙️",
      "base": 0,
      "buy": false
    },
    {
      "key": "mid2",
      "name": "精修半成品",
      "ico": "🛠️",
      "base": 0,
      "buy": false
    },
    {
      "key": "mid3",
      "name": "成品组件",
      "ico": "🧩",
      "base": 0,
      "buy": false
    },
    {
      "key": "mid4",
      "name": "待检成品",
      "ico": "📐",
      "base": 0,
      "buy": false
    },
    {
      "key": "prod1",
      "name": "招牌产品",
      "ico": "🏅",
      "base": 190,
      "sell": true
    },
    {
      "key": "prod2",
      "name": "定制礼盒",
      "ico": "🎁",
      "base": 225,
      "sell": true
    },
    {
      "key": "prod3",
      "name": "大师典藏",
      "ico": "🏆",
      "base": 270,
      "sell": true
    }
  ],
  "startInv": {
    "mat1": 24,
    "mat2": 22,
    "mat3": 22,
    "mat4": 20,
    "mat5": 20,
    "mat6": 18
  },
  "stations": [
    {
      "key": "st1",
      "name": "原料净选",
      "model": "sign",
      "x": -9,
      "z": -9,
      "color": "#38bdf8",
      "s": 1.25,
      "cd": 2.2,
      "equip": "eq1",
      "score": 10,
      "in": {
        "mat1": 1,
        "mat2": 1
      },
      "out": {
        "mid1": 2
      }
    },
    {
      "key": "st2",
      "name": "初胚加工",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#f97316",
      "s": 1.25,
      "cd": 2.3,
      "equip": "eq2",
      "score": 11,
      "in": {
        "mid1": 1,
        "mat3": 1
      },
      "out": {
        "mid2": 2
      }
    },
    {
      "key": "st3",
      "name": "精修成型",
      "model": "shelf",
      "x": 5,
      "z": -9,
      "color": "#eab308",
      "s": 1.2,
      "cd": 2.4,
      "equip": "eq3",
      "score": 13,
      "in": {
        "mid2": 1,
        "mat4": 1,
        "mat5": 1
      },
      "out": {
        "mid3": 2
      }
    },
    {
      "key": "st4",
      "name": "品质检验",
      "model": "table",
      "x": 10,
      "z": -4,
      "color": "#64748b",
      "s": 1.25,
      "cd": 2.5,
      "equip": "eq4",
      "score": 14,
      "in": {
        "mid3": 1,
        "mat6": 1
      },
      "out": {
        "mid4": 2
      }
    },
    {
      "key": "st5",
      "name": "门店交付",
      "model": "counter",
      "x": 10,
      "z": 4,
      "color": "#f472b6",
      "s": 1.2,
      "cd": 2.7,
      "equip": "eq5",
      "score": 16,
      "reqResearch": "r2",
      "in": {
        "mid4": 1,
        "mat2": 1
      },
      "out": {
        "prod1": 2
      }
    },
    {
      "key": "st6",
      "name": "礼盒定制",
      "model": "cashier",
      "x": 3,
      "z": 10,
      "color": "#38bdf8",
      "s": 1.25,
      "cd": 2.9,
      "equip": "eq6",
      "score": 18,
      "reqResearch": "r3",
      "in": {
        "mid4": 1,
        "mat5": 1
      },
      "out": {
        "prod2": 2
      }
    },
    {
      "key": "st7",
      "name": "典藏工坊",
      "model": "portal",
      "x": -5,
      "z": 9,
      "color": "#facc15",
      "s": 1.2,
      "cd": 3.1,
      "equip": "eq7",
      "score": 21,
      "reqResearch": "r4",
      "in": {
        "prod2": 1,
        "prod1": 1,
        "mat4": 1
      },
      "out": {
        "prod3": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "eq1",
      "name": "净选工作台",
      "ico": "🪵",
      "cost": 200,
      "max": 4
    },
    {
      "key": "eq2",
      "name": "初加工机组",
      "ico": "⚙️",
      "cost": 250,
      "max": 4
    },
    {
      "key": "eq3",
      "name": "精修台",
      "ico": "🛠️",
      "cost": 290,
      "max": 4
    },
    {
      "key": "eq4",
      "name": "质检仪器",
      "ico": "🔍",
      "cost": 310,
      "max": 4
    },
    {
      "key": "eq5",
      "name": "门店展陈柜",
      "ico": "🏬",
      "cost": 330,
      "max": 4
    },
    {
      "key": "eq6",
      "name": "礼盒包装线",
      "ico": "🎁",
      "cost": 450,
      "max": 4
    },
    {
      "key": "eq7",
      "name": "大师工作室",
      "ico": "🏆",
      "cost": 530,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "r1",
      "name": "标准工艺体系",
      "ico": "🛡️",
      "cost": 420,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "r2",
      "name": "品牌门店计划",
      "ico": "🏅",
      "cost": 640,
      "desc": "解锁门店交付",
      "req": "r1",
      "price": {
        "prod1": 1.2
      }
    },
    {
      "key": "r3",
      "name": "节礼定制方案",
      "ico": "🎁",
      "cost": 790,
      "desc": "解锁礼盒定制",
      "req": "r2"
    },
    {
      "key": "r4",
      "name": "非遗典藏认证",
      "ico": "👑",
      "cost": 1080,
      "desc": "解锁典藏工坊",
      "req": "r3",
      "price": {
        "prod3": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "街坊小作坊"
    },
    {
      "p": 2,
      "day": 4,
      "name": "专业工坊"
    },
    {
      "p": 3,
      "day": 8,
      "name": "城市连锁品牌",
      "research": "r1"
    },
    {
      "p": 4,
      "day": 11,
      "name": "行业标杆",
      "research": "r4",
      "desc": "接下年度典藏大单"
    }
  ],
  "events": [
    {
      "text": "节庆消费升温，招牌产品报价上涨",
      "priceMul": {
        "prod1": 1.4
      }
    },
    {
      "text": "文旅扶持补贴拨付 +¥240",
      "cash": 240
    },
    {
      "text": "原料行情波动，生产疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "礼品采购季开启，定制礼盒 +45%",
      "priceMul": {
        "prod2": 1.45
      }
    },
    {
      "text": "老客户集采返点 +¥160",
      "cash": 160
    },
    {
      "text": "设备例行维保 −¥140",
      "cash": -140
    }
  ],
  "sim": {
    "days": 12,
    "dayLength": 76,
    "cash": 3900,
    "rent": 0,
    "rep": 50
  },
  "world": {
    "mode": "third",
    "ground": "#3f5b44",
    "playerColor": "#a3e635",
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
      "name": "初次开工",
      "ico": "🎯",
      "desc": "累计完成 10 次工位作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "货通全城",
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
      "name": "工艺大师",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "得力团队",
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
      "name": "行业大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
