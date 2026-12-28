(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "city-convention-center-tycoon-3d",
  "title": "城市会展中心大亨 3D",
  "seed": 73019,
  "quota": {
    "base": 620,
    "grow": 140,
    "bonus": 190,
    "boss": 900
  },
  "maxWorkers": 3,
  "hireCost": 350,
  "workerWage": 60,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "bonusRes": "badge",
  "spoilRes": "hall",
  "hazardColor": "#c084fc",
  "ground": "#334b45",
  "playerColor": "#a3e635",
  "decorModels": [
    "lamp",
    "sign",
    "table",
    "fence"
  ],
  "decorColors": [
    "#86efac",
    "#f4c95d",
    "#7dd3fc",
    "#a3e635"
  ],
  "res": [
    {
      "key": "booth",
      "name": "展位搭建料",
      "ico": "🧱",
      "base": 6
    },
    {
      "key": "power",
      "name": "会场电力",
      "ico": "🔌",
      "base": 6
    },
    {
      "key": "badge",
      "name": "嘉宾证件",
      "ico": "🪪",
      "base": 5
    },
    {
      "key": "cater",
      "name": "茶歇食材",
      "ico": "🍰",
      "base": 7
    },
    {
      "key": "av",
      "name": "同传视听",
      "ico": "🎧",
      "base": 8
    },
    {
      "key": "security",
      "name": "安保耗材",
      "ico": "🛡️",
      "base": 7
    },
    {
      "key": "hall",
      "name": "标准展位",
      "ico": "🏟️",
      "base": 0,
      "buy": false
    },
    {
      "key": "service",
      "name": "会务服务包",
      "ico": "📋",
      "base": 0,
      "buy": false
    },
    {
      "key": "expo",
      "name": "行业博览会",
      "ico": "🎪",
      "base": 185,
      "sell": true
    },
    {
      "key": "summit",
      "name": "国际高峰论坛",
      "ico": "🌐",
      "base": 225,
      "sell": true
    },
    {
      "key": "gala",
      "name": "品牌盛典夜",
      "ico": "✨",
      "base": 260,
      "sell": true
    }
  ],
  "startInv": {
    "booth": 26,
    "power": 22,
    "badge": 24,
    "cater": 20,
    "av": 18,
    "security": 20
  },
  "stations": [
    {
      "key": "build",
      "name": "标准展位搭建",
      "model": "crate",
      "x": -9,
      "z": -9,
      "color": "#fbbf24",
      "s": 1.25,
      "cd": 2.2,
      "equip": "build",
      "score": 9,
      "in": {
        "booth": 1,
        "power": 1
      },
      "out": {
        "hall": 2
      }
    },
    {
      "key": "reception",
      "name": "嘉宾签到接待",
      "model": "counter",
      "x": -2,
      "z": -10,
      "color": "#86efac",
      "s": 1.25,
      "cd": 2.4,
      "equip": "reception",
      "score": 11,
      "in": {
        "hall": 1,
        "badge": 1
      },
      "out": {
        "service": 2
      }
    },
    {
      "key": "av",
      "name": "同传视听调试",
      "model": "machine",
      "x": 5,
      "z": -9,
      "color": "#7dd3fc",
      "s": 1.25,
      "cd": 2.5,
      "equip": "av",
      "score": 13,
      "in": {
        "service": 1,
        "av": 1
      },
      "out": {
        "expo": 2
      }
    },
    {
      "key": "security",
      "name": "安保巡检调度",
      "model": "sign",
      "x": 10,
      "z": -4,
      "color": "#fde68a",
      "s": 1.25,
      "cd": 2.6,
      "equip": "security",
      "score": 14,
      "in": {
        "service": 1,
        "security": 1
      },
      "out": {
        "hall": 2
      },
      "reqResearch": "safety"
    },
    {
      "key": "cater",
      "name": "茶歇餐饮供应",
      "model": "sink",
      "x": 10,
      "z": 4,
      "color": "#f9a8d4",
      "s": 1.2,
      "cd": 2.7,
      "equip": "cater",
      "score": 15,
      "in": {
        "expo": 1,
        "cater": 1
      },
      "out": {
        "summit": 2
      },
      "reqResearch": "green"
    },
    {
      "key": "summit",
      "name": "国际论坛承办",
      "model": "table",
      "x": 3,
      "z": 10,
      "color": "#c084fc",
      "s": 1.3,
      "cd": 2.9,
      "equip": "summit",
      "score": 18,
      "in": {
        "summit": 1,
        "av": 1
      },
      "out": {
        "gala": 2
      },
      "reqResearch": "intl"
    },
    {
      "key": "gala",
      "name": "品牌盛典之夜",
      "model": "wheel",
      "x": -5,
      "z": 9,
      "color": "#f4c95d",
      "s": 1.3,
      "cd": 3.1,
      "equip": "gala",
      "score": 20,
      "in": {
        "gala": 1,
        "service": 1
      },
      "out": {
        "summit": 3
      },
      "reqResearch": "brand"
    }
  ],
  "equipList": [
    {
      "key": "build",
      "name": "模块化展架",
      "ico": "🧱",
      "cost": 200,
      "max": 4
    },
    {
      "key": "reception",
      "name": "自助签到闸机",
      "ico": "🪪",
      "cost": 250,
      "max": 4
    },
    {
      "key": "av",
      "name": "多语种同传舱",
      "ico": "🎧",
      "cost": 300,
      "max": 4
    },
    {
      "key": "security",
      "name": "智慧安防巡检",
      "ico": "🛡️",
      "cost": 340,
      "max": 4
    },
    {
      "key": "cater",
      "name": "中央厨房茶歇线",
      "ico": "🍰",
      "cost": 390,
      "max": 4
    },
    {
      "key": "summit",
      "name": "峰会同传主控",
      "ico": "🌐",
      "cost": 460,
      "max": 4
    },
    {
      "key": "gala",
      "name": "沉浸式灯光舞美",
      "ico": "✨",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "safety",
      "name": "会展安全标准",
      "ico": "🛡️",
      "cost": 420,
      "desc": "解锁安保巡检调度"
    },
    {
      "key": "green",
      "name": "绿色会展与餐饮",
      "ico": "🍃",
      "cost": 640,
      "desc": "解锁茶歇餐饮供应",
      "req": "safety",
      "price": {
        "summit": 1.2
      }
    },
    {
      "key": "intl",
      "name": "国际会议认证",
      "ico": "🌐",
      "cost": 780,
      "desc": "解锁国际论坛承办",
      "req": "green"
    },
    {
      "key": "brand",
      "name": "城市会展品牌",
      "ico": "🏆",
      "cost": 1080,
      "desc": "解锁品牌盛典夜",
      "req": "intl",
      "price": {
        "gala": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区小型展馆"
    },
    {
      "p": 2,
      "day": 4,
      "name": "城市展览中心"
    },
    {
      "p": 3,
      "day": 8,
      "name": "区域会展枢纽",
      "research": "safety"
    },
    {
      "p": 4,
      "day": 11,
      "name": "国际会展地标",
      "research": "brand",
      "desc": "博览会、论坛与盛典全开"
    }
  ],
  "events": [
    {
      "text": "产业展会扎堆，行业博览会 +40%",
      "priceMul": {
        "expo": 1.4
      }
    },
    {
      "text": "会展业扶持资金 +¥240",
      "cash": 240
    },
    {
      "text": "布展撤展加班，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "国际峰会落地，国际高峰论坛 +45%",
      "priceMul": {
        "summit": 1.45
      }
    },
    {
      "text": "赞助商返点 +¥160",
      "cash": 160
    },
    {
      "text": "场馆能耗上涨 −¥130",
      "cash": -130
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
    "ground": "#334b45",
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
      "name": "会务熟手",
      "ico": "🎯",
      "desc": "累计完成 10 次工位作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "展位热销",
      "ico": "📤",
      "desc": "累计完成 25 单出货",
      "test": function(s,g){return s.totalSold>=25;}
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
      "name": "智慧会展",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "专业会务团",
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
      "name": "会展大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
