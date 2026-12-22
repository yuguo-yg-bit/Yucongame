(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "cold-chain-tycoon-3d",
  "name": "冷链仓储大亨 3D",
  "en": "Cold Chain Tycoon 3D",
  "icon": "🧊",
  "desc": "第二视角亲手经营立体冷链仓储中心：生鲜入库、预冷分拣、恒温仓储、冷链配送、订单履约、商超直供，12 天把社区小冷库做成全城生鲜供应链标杆。",
  "seed": 42102,
  "title": "冷链仓储大亨 3D",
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
    "boss": 880
  },
  "maxWorkers": 3,
  "hireCost": 340,
  "workerWage": 60,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "bonusRes": "power",
  "spoilRes": "fresh",
  "hazardColor": "#b8c8cc",
  "decorModels": [
    "crate",
    "barrel",
    "lamp",
    "machine"
  ],
  "decorColors": [
    "#38bdf8",
    "#64748b",
    "#f4c95d",
    "#7dd3fc"
  ],
  "res": [
    {
      "key": "power",
      "name": "制冷电力",
      "ico": "⚡",
      "base": 7
    },
    {
      "key": "box",
      "name": "保温周转箱",
      "ico": "📦",
      "base": 9
    },
    {
      "key": "fresh",
      "name": "预冷生鲜",
      "ico": "🥬",
      "base": 0,
      "buy": false
    },
    {
      "key": "frozen",
      "name": "恒温冻品",
      "ico": "🧊",
      "base": 0,
      "buy": false
    },
    {
      "key": "order",
      "name": "商超直供单",
      "ico": "🧾",
      "base": 250,
      "sell": true
    },
    {
      "key": "express",
      "name": "生鲜宅配包",
      "ico": "🚚",
      "base": 190,
      "sell": true
    },
    {
      "key": "contract",
      "name": "连锁年度合约",
      "ico": "📑",
      "base": 280,
      "sell": true
    }
  ],
  "startInv": {
    "power": 22,
    "box": 14
  },
  "stations": [
    {
      "key": "intake",
      "name": "生鲜入库",
      "model": "sink",
      "x": -9,
      "z": -9,
      "color": "#a3e635",
      "s": 1.25,
      "in": {
        "power": 1
      },
      "out": {
        "fresh": 3
      },
      "cd": 2.3,
      "equip": "intake",
      "score": 9
    },
    {
      "key": "precool",
      "name": "预冷分拣",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#86efac",
      "s": 1.3,
      "in": {
        "fresh": 3,
        "power": 1
      },
      "out": {
        "frozen": 3
      },
      "cd": 2.6,
      "equip": "precool",
      "score": 12
    },
    {
      "key": "store",
      "name": "恒温仓储",
      "model": "shelf",
      "x": 5,
      "z": -9,
      "color": "#f4c95d",
      "s": 1.25,
      "in": {
        "frozen": 3,
        "box": 1
      },
      "out": {
        "order": 3
      },
      "cd": 2.8,
      "equip": "store",
      "score": 14
    },
    {
      "key": "deliver",
      "name": "冷链配送",
      "model": "car",
      "x": 10,
      "z": -4,
      "color": "#7dd3fc",
      "s": 1.15,
      "in": {
        "order": 3
      },
      "out": {
        "express": 3
      },
      "cd": 2.9,
      "equip": "deliver",
      "score": 15
    },
    {
      "key": "retail",
      "name": "商超直供",
      "model": "cashier",
      "x": 10,
      "z": 4,
      "color": "#fbbf24",
      "s": 1.25,
      "in": {
        "frozen": 1,
        "box": 1
      },
      "out": {
        "contract": 3
      },
      "cd": 3.0,
      "equip": "retail",
      "score": 16
    },
    {
      "key": "hub",
      "name": "城市集配中心",
      "model": "counter",
      "x": 3,
      "z": 10,
      "color": "#c084fc",
      "s": 1.25,
      "reqResearch": "iot",
      "in": {
        "order": 1,
        "express": 1
      },
      "out": {
        "contract": 2,
        "express": 1
      },
      "cd": 3.2,
      "equip": "hub",
      "score": 18
    }
  ],
  "equipList": [
    {
      "key": "intake",
      "name": "入库月台",
      "ico": "🚪",
      "cost": 200,
      "max": 4
    },
    {
      "key": "precool",
      "name": "速冷隧道",
      "ico": "❄️",
      "cost": 260,
      "max": 4
    },
    {
      "key": "store",
      "name": "立体冷库架",
      "ico": "🏗️",
      "cost": 340,
      "max": 4
    },
    {
      "key": "deliver",
      "name": "冷藏车队",
      "ico": "🚚",
      "cost": 400,
      "max": 4
    },
    {
      "key": "retail",
      "name": "商超结算台",
      "ico": "🧾",
      "cost": 460,
      "max": 4
    },
    {
      "key": "hub",
      "name": "智能调度台",
      "ico": "🖥️",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "solar",
      "name": "光伏制冷",
      "ico": "☀️",
      "cost": 420,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "trace",
      "name": "全程溯源系统",
      "ico": "🔍",
      "cost": 650,
      "desc": "宅配包溢价",
      "req": "solar",
      "price": {
        "express": 1.25
      }
    },
    {
      "key": "iot",
      "name": "温控物联网",
      "ico": "📡",
      "cost": 880,
      "desc": "解锁城市集配"
    },
    {
      "key": "brand",
      "name": "生鲜供应链品牌",
      "ico": "👑",
      "cost": 1100,
      "desc": "合约与直供溢价",
      "req": "iot",
      "price": {
        "contract": 1.3,
        "order": 1.25
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区小冷库"
    },
    {
      "p": 2,
      "day": 4,
      "name": "标准冷链仓"
    },
    {
      "p": 3,
      "day": 8,
      "name": "区域生鲜枢纽",
      "research": "solar"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城供应链标杆",
      "research": "brand",
      "desc": "城市集配"
    }
  ],
  "events": [
    {
      "text": "生鲜节商超备货，直供单需求上升",
      "priceMul": {
        "order": 1.4
      }
    },
    {
      "text": "农超对接补贴 +¥240",
      "cash": 240
    },
    {
      "text": "机组除霜检修，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "宅配订单爆增，售价 +45%",
      "priceMul": {
        "express": 1.45
      }
    },
    {
      "text": "连锁超市年框收入 +¥160",
      "cash": 160
    },
    {
      "text": "冷库电费上调 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首单入库",
      "ico": "🧊",
      "desc": "累计完成 10 次冷链作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "履约标杆",
      "ico": "📤",
      "desc": "累计完成 20 单交付",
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
      "name": "金牌口碑",
      "ico": "⭐",
      "desc": "口碑达到 80",
      "test": function(s,g){return g.rep>=80;}
    },
    {
      "key": "boss",
      "name": "冷链大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ],
  "world": {
    "mode": "third",
    "ground": "#24404f",
    "playerColor": "#7dd3fc",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "ov": "你是这座立体经营场所的负责人。摄像机随你在第二视角立体空间移动，走到各工位按 E 逐步推进生产链，再到右侧面板采购原料、按行情出售成品、升级设备、研发新项目、招募员工。每天客流与价格都在变化，达成营收配额，12 天做成全城知名地标！"
}
  );
})();
