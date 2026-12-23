(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "logistics-hub-tycoon-3d",
  "title": "智慧物流大亨 3D",
  "seed": 81201,
  "quota": {
    "base": 600,
    "grow": 130,
    "bonus": 180,
    "boss": 860
  },
  "maxWorkers": 3,
  "hireCost": 340,
  "workerWage": 60,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "bonusRes": "box",
  "spoilRes": "route",
  "hazardColor": "#94a3b8",
  "ground": "#5b7183",
  "playerColor": "#facc15",
  "decorModels": [
    "crate",
    "barrel",
    "building",
    "lamp"
  ],
  "decorColors": [
    "#a1663a",
    "#3f7f5f",
    "#5b7183",
    "#f4c95d"
  ],
  "res": [
    {
      "key": "parcel",
      "name": "包裹",
      "ico": "📦",
      "base": 6
    },
    {
      "key": "label",
      "name": "面单",
      "ico": "🏷️",
      "base": 5
    },
    {
      "key": "fuel",
      "name": "燃油",
      "ico": "⛽",
      "base": 7
    },
    {
      "key": "box",
      "name": "周转箱",
      "ico": "🧰",
      "base": 8
    },
    {
      "key": "sort",
      "name": "分拣件",
      "ico": "🔀",
      "base": 0,
      "buy": false
    },
    {
      "key": "load",
      "name": "干线货",
      "ico": "🚚",
      "base": 0,
      "buy": false
    },
    {
      "key": "route",
      "name": "城际专线",
      "ico": "🛣️",
      "base": 0,
      "buy": false
    },
    {
      "key": "express",
      "name": "次日达",
      "ico": "⚡",
      "base": 175,
      "sell": true
    },
    {
      "key": "cold",
      "name": "冷链配送",
      "ico": "❄️",
      "base": 225,
      "sell": true
    },
    {
      "key": "bulk",
      "name": "企业包车",
      "ico": "🏭",
      "base": 160,
      "sell": true
    }
  ],
  "startInv": {
    "parcel": 24,
    "label": 20,
    "fuel": 20,
    "box": 16
  },
  "stations": [
    {
      "key": "intake",
      "name": "收货验视",
      "model": "shelf",
      "x": -9,
      "z": -9,
      "color": "#38bdf8",
      "s": 1.25,
      "cd": 2.2,
      "equip": "intake",
      "score": 9,
      "in": {
        "parcel": 1
      },
      "out": {
        "sort": 2
      }
    },
    {
      "key": "scan",
      "name": "自动分拣",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#86efac",
      "s": 1.25,
      "cd": 2.4,
      "equip": "scan",
      "score": 10,
      "in": {
        "sort": 1,
        "label": 1
      },
      "out": {
        "load": 2
      }
    },
    {
      "key": "linehaul",
      "name": "干线发车",
      "model": "car",
      "x": 5,
      "z": -9,
      "color": "#f4c95d",
      "s": 1.2,
      "cd": 2.7,
      "equip": "linehaul",
      "score": 14,
      "in": {
        "load": 1,
        "fuel": 1
      },
      "out": {
        "route": 2
      }
    },
    {
      "key": "lastmile",
      "name": "末端派送",
      "model": "cashier",
      "x": 10,
      "z": -4,
      "color": "#fb923c",
      "s": 1.25,
      "cd": 2.6,
      "equip": "lastmile",
      "score": 11,
      "in": {
        "route": 1,
        "parcel": 1
      },
      "out": {
        "express": 2
      }
    },
    {
      "key": "coldchain",
      "name": "冷链仓",
      "model": "oven",
      "x": 10,
      "z": 4,
      "color": "#a5b4fc",
      "s": 1.2,
      "cd": 3.1,
      "equip": "coldchain",
      "score": 16,
      "reqResearch": "coldtech",
      "in": {
        "route": 1,
        "box": 1
      },
      "out": {
        "cold": 2
      }
    },
    {
      "key": "contract",
      "name": "企业包车",
      "model": "counter",
      "x": 3,
      "z": 10,
      "color": "#f87171",
      "s": 1.25,
      "cd": 2.7,
      "equip": "contract",
      "score": 12,
      "reqResearch": "fleet",
      "in": {
        "load": 1,
        "box": 1
      },
      "out": {
        "bulk": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "intake",
      "name": "智能收货台",
      "ico": "📥",
      "cost": 200,
      "max": 4
    },
    {
      "key": "scan",
      "name": "交叉带分拣机",
      "ico": "🔀",
      "cost": 260,
      "max": 4
    },
    {
      "key": "linehaul",
      "name": "干线重卡",
      "ico": "🚚",
      "cost": 330,
      "max": 4
    },
    {
      "key": "lastmile",
      "name": "无人配送车",
      "ico": "🤖",
      "cost": 380,
      "max": 4
    },
    {
      "key": "coldchain",
      "name": "冷链仓库",
      "ico": "❄️",
      "cost": 440,
      "max": 4
    },
    {
      "key": "contract",
      "name": "合同车队",
      "ico": "🏭",
      "cost": 280,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "routeopt",
      "name": "智能路径规划",
      "ico": "🗺️",
      "cost": 420,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "coldtech",
      "name": "温控冷链",
      "ico": "❄️",
      "cost": 640,
      "desc": "冷链配送溢价",
      "req": "routeopt",
      "price": {
        "cold": 1.25
      }
    },
    {
      "key": "fleet",
      "name": "企业车队",
      "ico": "🚛",
      "cost": 760,
      "desc": "解锁企业包车",
      "req": "coldtech"
    },
    {
      "key": "brand",
      "name": "全国时效品牌",
      "ico": "📣",
      "cost": 1100,
      "desc": "次日达溢价",
      "req": "fleet",
      "price": {
        "express": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区驿站"
    },
    {
      "p": 2,
      "day": 4,
      "name": "城市分拨中心"
    },
    {
      "p": 3,
      "day": 8,
      "name": "区域物流枢纽",
      "research": "routeopt"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全国智慧物流网",
      "research": "brand",
      "desc": "承接双十一干线峰谷"
    }
  ],
  "events": [
    {
      "text": "电商大促，次日达需求上升",
      "priceMul": {
        "express": 1.4
      }
    },
    {
      "text": "企业签订长期配送协议 +¥240",
      "cash": 240
    },
    {
      "text": "分拣设备检修，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "生鲜季来临，冷链配送 +45%",
      "priceMul": {
        "cold": 1.45
      }
    },
    {
      "text": "仓储租赁返点 +¥160",
      "cash": 160
    },
    {
      "text": "燃油采购回落 −¥140",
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
    "ground": "#5b7183",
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
      "name": "初试身手",
      "ico": "🎯",
      "desc": "累计完成 10 次工位作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "客似云来",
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
      "name": "行业大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
