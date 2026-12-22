(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "bike-share-tycoon-3d",
  "name": "共享单车大亨 3D",
  "en": "Bike Share Tycoon 3D",
  "icon": "🚲",
  "seed": 31102,
  "world": {
    "mode": "third",
    "ground": "#1d3b33",
    "playerColor": "#a3e635",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "共享单车大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3900,
    "rent": 240,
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
  "bonusRes": "part",
  "desc": "第二视角亲手经营立体共享单车运营站：单车采购、检修保养、站点调度、智能锁装配、骑行会员、城市联名卡，12 天把街角停车点做成全城绿色出行标杆。",
  "ov": "你是这座立体经营场所的负责人。摄像机随你在第二视角立体空间移动，走到各工位按 E 逐步推进生产链，再到右侧面板采购原料、按行情出售成品、升级设备、研发新项目、招募员工。每天客流与价格都在变化，达成营收配额，12 天做成全城知名地标！",
  "res": [
    {
      "key": "part",
      "name": "单车配件",
      "ico": "🔩",
      "base": 6
    },
    {
      "key": "lock",
      "name": "智能车锁",
      "ico": "🔐",
      "base": 10
    },
    {
      "key": "broken",
      "name": "待修单车",
      "ico": "🚲",
      "base": 0,
      "buy": false
    },
    {
      "key": "ready",
      "name": "可骑单车",
      "ico": "🛴",
      "base": 0,
      "buy": false
    },
    {
      "key": "dock",
      "name": "调度车辆",
      "ico": "🅿️",
      "base": 0,
      "buy": false
    },
    {
      "key": "ride",
      "name": "骑行订单",
      "ico": "🧾",
      "base": 230,
      "sell": true
    },
    {
      "key": "card",
      "name": "骑行月卡",
      "ico": "💳",
      "base": 200,
      "sell": true
    },
    {
      "key": "city",
      "name": "城市联名卡",
      "ico": "🏙️",
      "base": 270,
      "sell": true
    }
  ],
  "startInv": {
    "part": 24,
    "lock": 12
  },
  "stations": [
    {
      "key": "buy",
      "name": "单车采购",
      "model": "cashier",
      "x": -9,
      "z": -9,
      "color": "#a3e635",
      "s": 1.25,
      "in": {
        "part": 1
      },
      "out": {
        "broken": 3
      },
      "cd": 2.3,
      "equip": "buy",
      "score": 9
    },
    {
      "key": "fix",
      "name": "检修保养",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#86efac",
      "s": 1.3,
      "in": {
        "broken": 3,
        "part": 1
      },
      "out": {
        "ready": 3
      },
      "cd": 2.5,
      "equip": "fix",
      "score": 12
    },
    {
      "key": "lock",
      "name": "智能锁装配",
      "model": "counter",
      "x": 5,
      "z": -9,
      "color": "#f4c95d",
      "s": 1.25,
      "in": {
        "ready": 3,
        "lock": 1
      },
      "out": {
        "dock": 3
      },
      "cd": 2.7,
      "equip": "lock",
      "score": 14
    },
    {
      "key": "ride",
      "name": "站点投放",
      "model": "wheel",
      "x": 10,
      "z": -4,
      "color": "#7dd3fc",
      "s": 1.05,
      "in": {
        "dock": 3
      },
      "out": {
        "ride": 3
      },
      "cd": 2.9,
      "equip": "ride",
      "score": 15
    },
    {
      "key": "member",
      "name": "会员中心",
      "model": "shelf",
      "x": 10,
      "z": 4,
      "color": "#fbbf24",
      "s": 1.25,
      "in": {
        "ride": 1,
        "lock": 1
      },
      "out": {
        "card": 3
      },
      "cd": 3.0,
      "equip": "member",
      "score": 16
    },
    {
      "key": "city",
      "name": "城市联名",
      "model": "building",
      "x": 3,
      "z": 10,
      "color": "#c084fc",
      "s": 1.15,
      "in": {
        "card": 1,
        "ride": 1
      },
      "out": {
        "city": 2
      },
      "cd": 3.2,
      "equip": "city",
      "score": 18,
      "reqResearch": "brand"
    }
  ],
  "equipList": [
    {
      "key": "buy",
      "name": "采购通道",
      "ico": "🚲",
      "cost": 200,
      "max": 4
    },
    {
      "key": "fix",
      "name": "检修工位",
      "ico": "🔧",
      "cost": 260,
      "max": 4
    },
    {
      "key": "lock",
      "name": "装锁台",
      "ico": "🔐",
      "cost": 340,
      "max": 4
    },
    {
      "key": "ride",
      "name": "停车桩",
      "ico": "🅿️",
      "cost": 400,
      "max": 4
    },
    {
      "key": "member",
      "name": "会员柜台",
      "ico": "💳",
      "cost": 460,
      "max": 4
    },
    {
      "key": "city",
      "name": "联名运营部",
      "ico": "🏙️",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "gps",
      "name": "精准定位调度",
      "ico": "🛰️",
      "cost": 420,
      "desc": "全线调度提效",
      "yield": 0.12
    },
    {
      "key": "app",
      "name": "扫码即骑系统",
      "ico": "📱",
      "cost": 650,
      "desc": "骑行订单溢价",
      "req": "gps",
      "price": {
        "ride": 1.25
      }
    },
    {
      "key": "brand",
      "name": "城市绿色品牌",
      "ico": "🌿",
      "cost": 880,
      "desc": "解锁城市联名"
    },
    {
      "key": "vip",
      "name": "不限次月卡",
      "ico": "👑",
      "cost": 1100,
      "desc": "会员与联名溢价",
      "req": "brand",
      "price": {
        "card": 1.3,
        "city": 1.25
      }
    }
  ],
  "spoilRes": "ready",
  "hazardColor": "#9fb8a8",
  "decorModels": [
    "pine",
    "tree",
    "lamp",
    "fence"
  ],
  "decorColors": [
    "#1f7a43",
    "#2f9d5e",
    "#f4c95d",
    "#6d8a78"
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "街角停车点"
    },
    {
      "p": 2,
      "day": 4,
      "name": "片区共享车队"
    },
    {
      "p": 3,
      "day": 8,
      "name": "智慧出行网络",
      "research": "gps"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城绿色标杆",
      "research": "vip",
      "desc": "低碳出行"
    }
  ],
  "events": [
    {
      "text": "通勤高峰，骑行订单需求上升",
      "priceMul": {
        "ride": 1.4
      }
    },
    {
      "text": "绿色出行补贴到账 +¥240",
      "cash": 240
    },
    {
      "text": "连日调度，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "月卡推广走红，售价 +45%",
      "priceMul": {
        "card": 1.45
      }
    },
    {
      "text": "政企骑行合作收入 +¥160",
      "cash": 160
    },
    {
      "text": "共享单车例行检修 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    { "key": "first", "name": "首日开骑", "ico": "🚲", "desc": "累计完成 10 次调度", "test": function(s,g){return s.totalProduced>=10;} },
    { "key": "seller", "name": "订单标杆", "ico": "📤", "desc": "累计完成 20 单出货", "test": function(s,g){return s.totalSold>=20;} },
    { "key": "rich", "name": "单日营收破千", "ico": "💎", "desc": "单日营收 ≥1000", "test": function(s,g){return s.maxDayRev>=1000;} },
    { "key": "tech", "name": "技术先锋", "ico": "🧪", "desc": "完成全部 4 项研发", "test": function(s,g){return Object.keys(s.research).length>=4;} },
    { "key": "staff", "name": "调度团队", "ico": "👷", "desc": "招募 3 名员工", "test": function(s,g){return s.workers>=3;} },
    { "key": "fame", "name": "金牌口碑", "ico": "⭐", "desc": "口碑达到 80", "test": function(s,g){return g.rep>=80;} },
    { "key": "boss", "name": "出行大亨", "ico": "👑", "desc": "完成 12 天经营", "test": function(s,g){return s.finished&&s.day>=12;} }
  ]
}
  );
})();
