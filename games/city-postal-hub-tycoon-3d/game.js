(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "city-postal-hub-tycoon-3d",
  "title": "城市邮政枢纽大亨 3D",
  "seed": 61237,
  "quota": {
    "base": 680,
    "grow": 145,
    "bonus": 200,
    "boss": 960
  },
  "maxWorkers": 3,
  "hireCost": 350,
  "workerWage": 60,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "bonusRes": "label",
  "spoilRes": "sorted",
  "hazardColor": "#facc15",
  "ground": "#2c3b4a",
  "playerColor": "#facc15",
  "decorModels": [
    "fence",
    "barrel",
    "crate",
    "lamp"
  ],
  "decorColors": [
    "#a1663a",
    "#7dd3fc",
    "#facc15",
    "#86efac"
  ],
  "res": [
    {
      "key": "box",
      "name": "标准包装箱",
      "ico": "📦",
      "base": 7
    },
    {
      "key": "label",
      "name": "面单条码",
      "ico": "🏷️",
      "base": 6
    },
    {
      "key": "van",
      "name": "干线运力",
      "ico": "🚚",
      "base": 8
    },
    {
      "key": "fuel",
      "name": "车辆燃油",
      "ico": "⛽",
      "base": 6
    },
    {
      "key": "scan",
      "name": "分拣设备",
      "ico": "📷",
      "base": 9
    },
    {
      "key": "staff",
      "name": "派送班组",
      "ico": "🧑‍✈️",
      "base": 7
    },
    {
      "key": "sorted",
      "name": "已分拣包裹",
      "ico": "📮",
      "base": 0,
      "buy": false
    },
    {
      "key": "loaded",
      "name": "装车待发件",
      "ico": "🛻",
      "base": 0,
      "buy": false
    },
    {
      "key": "express",
      "name": "次日达快递",
      "ico": "⚡",
      "base": 185,
      "sell": true
    },
    {
      "key": "ems",
      "name": "特快专递服务",
      "ico": "📄",
      "base": 225,
      "sell": true
    },
    {
      "key": "crossborder",
      "name": "跨境包裹专线",
      "ico": "🌍",
      "base": 275,
      "sell": true
    }
  ],
  "startInv": {
    "box": 26,
    "label": 22,
    "van": 20,
    "fuel": 20,
    "scan": 18,
    "staff": 16
  },
  "stations": [
    {
      "key": "intake",
      "name": "网点揽收验视",
      "model": "counter",
      "x": -9,
      "z": -9,
      "color": "#86efac",
      "s": 1.25,
      "cd": 2.2,
      "equip": "intake",
      "score": 9,
      "in": {
        "box": 1,
        "label": 1
      },
      "out": {
        "sorted": 2
      }
    },
    {
      "key": "sort",
      "name": "自动交叉带分拣",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#7dd3fc",
      "s": 1.3,
      "cd": 2.4,
      "equip": "sort",
      "score": 11,
      "in": {
        "sorted": 1,
        "scan": 1
      },
      "out": {
        "loaded": 2
      }
    },
    {
      "key": "linehaul",
      "name": "干线运输发车",
      "model": "car",
      "x": 5,
      "z": -9,
      "color": "#fbbf24",
      "s": 1.25,
      "cd": 2.5,
      "equip": "linehaul",
      "score": 13,
      "in": {
        "loaded": 1,
        "fuel": 1
      },
      "out": {
        "express": 2
      }
    },
    {
      "key": "lastmile",
      "name": "末端派送签收",
      "model": "robot",
      "x": 10,
      "z": -4,
      "color": "#fde68a",
      "s": 1.2,
      "cd": 2.6,
      "equip": "lastmile",
      "score": 14,
      "in": {
        "express": 1,
        "staff": 1
      },
      "out": {
        "ems": 2
      },
      "reqResearch": "route"
    },
    {
      "key": "cold",
      "name": "生鲜冷链专递",
      "model": "barrel",
      "x": 10,
      "z": 4,
      "color": "#a5f3fc",
      "s": 1.2,
      "cd": 2.7,
      "equip": "cold",
      "score": 15,
      "in": {
        "express": 1,
        "van": 1
      },
      "out": {
        "ems": 2
      },
      "reqResearch": "cold"
    },
    {
      "key": "customs",
      "name": "跨境报关查验",
      "model": "sign",
      "x": 3,
      "z": 10,
      "color": "#c084fc",
      "s": 1.3,
      "cd": 2.9,
      "equip": "customs",
      "score": 18,
      "in": {
        "ems": 1,
        "label": 1
      },
      "out": {
        "crossborder": 2
      },
      "reqResearch": "global"
    },
    {
      "key": "hub",
      "name": "国际枢纽集运",
      "model": "chest",
      "x": -5,
      "z": 9,
      "color": "#fb923c",
      "s": 1.25,
      "cd": 3.1,
      "equip": "hub",
      "score": 20,
      "in": {
        "crossborder": 1,
        "ems": 1
      },
      "out": {
        "crossborder": 3
      },
      "reqResearch": "smart"
    }
  ],
  "equipList": [
    {
      "key": "intake",
      "name": "手持扫码验视终端",
      "ico": "📱",
      "cost": 210,
      "max": 4
    },
    {
      "key": "sort",
      "name": "交叉带自动分拣线",
      "ico": "⚙️",
      "cost": 260,
      "max": 4
    },
    {
      "key": "linehaul",
      "name": "厢式干线甩挂车队",
      "ico": "🚛",
      "cost": 310,
      "max": 4
    },
    {
      "key": "lastmile",
      "name": "新能源末端配送车",
      "ico": "🛵",
      "cost": 360,
      "max": 4
    },
    {
      "key": "cold",
      "name": "温控生鲜周转箱",
      "ico": "❄️",
      "cost": 420,
      "max": 4
    },
    {
      "key": "customs",
      "name": "智能报关预约系统",
      "ico": "🛃",
      "cost": 480,
      "max": 4
    },
    {
      "key": "hub",
      "name": "航空集运调度中心",
      "ico": "✈️",
      "cost": 550,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "route",
      "name": "智能路径规划",
      "ico": "🗺️",
      "cost": 380,
      "desc": "解锁末端派送签收"
    },
    {
      "key": "cold",
      "name": "生鲜冷链标准",
      "ico": "🧊",
      "cost": 520,
      "desc": "解锁生鲜冷链专递",
      "req": "route",
      "price": {
        "ems": 1.15
      }
    },
    {
      "key": "global",
      "name": "跨境清关协作",
      "ico": "🌐",
      "cost": 660,
      "desc": "解锁跨境报关查验",
      "req": "cold",
      "yield": 0.12
    },
    {
      "key": "smart",
      "name": "智慧邮政枢纽网",
      "ico": "🏆",
      "cost": 890,
      "desc": "解锁国际枢纽集运",
      "req": "global",
      "price": {
        "crossborder": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区代收代寄点"
    },
    {
      "p": 2,
      "day": 4,
      "name": "区域快递分拨中心"
    },
    {
      "p": 3,
      "day": 8,
      "name": "现代化邮政枢纽",
      "research": "global"
    },
    {
      "p": 4,
      "day": 11,
      "name": "国际跨境集运中心",
      "research": "smart",
      "desc": "跨境专线全开"
    }
  ],
  "events": [
    {
      "text": "电商大促，次日达快递 +40%",
      "priceMul": {
        "express": 1.4
      }
    },
    {
      "text": "绿色物流补贴 +¥250",
      "cash": 250
    },
    {
      "text": "高峰期件量激增，分拣疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "跨境海淘旺季，专线 +45%",
      "priceMul": {
        "crossborder": 1.45
      }
    },
    {
      "text": "末端网点返点 +¥170",
      "cash": 170
    },
    {
      "text": "干线油价上调 −¥140",
      "cash": -140
    }
  ],
  "sim": {
    "days": 12,
    "dayLength": 76,
    "cash": 4200,
    "rent": 0,
    "rep": 50
  },
  "world": {
    "mode": "third",
    "ground": "#2c3b4a",
    "playerColor": "#facc15",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  }
,
  "achievements": [
    {"key": "first", "name": "岗位熟手", "ico": "🎯", "desc": "累计完成 10 次工位作业", "test": function(s,g){return s.totalProduced>=10;}},
    {"key": "seller", "name": "口碑畅销", "ico": "📤", "desc": "累计完成 25 单出货", "test": function(s,g){return s.totalSold>=25;}},
    {"key": "rich", "name": "单日营收破千", "ico": "💎", "desc": "单日营收 ≥1000", "test": function(s,g){return s.maxDayRev>=1000;}},
    {"key": "tech", "name": "全链研发", "ico": "🧪", "desc": "完成全部 4 项研发", "test": function(s,g){return Object.keys(s.research).length>=4;}},
    {"key": "staff", "name": "精干团队", "ico": "👷", "desc": "招募 3 名员工", "test": function(s,g){return s.workers>=3;}},
    {"key": "fame", "name": "金牌口碑", "ico": "⭐", "desc": "口碑达到 80", "test": function(s,g){return g.rep>=80;}},
    {"key": "boss", "name": "城市标杆", "ico": "👑", "desc": "完成 12 天经营", "test": function(s,g){return s.finished&&s.day>=12;}}
  ]
  }
  );
})();
