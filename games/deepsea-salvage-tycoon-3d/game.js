(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "deepsea-salvage-tycoon-3d",
  "name": "深海打捞大亨 3D",
  "en": "Deep Sea Salvage Tycoon 3D",
  "icon": "🚢",
  "seed": 21091,
  "world": {
    "mode": "third",
    "ground": "#122c3a",
    "playerColor": "#67e8f9",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "深海打捞大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3800,
    "rent": 240,
    "rep": 50
  },
  "quota": {
    "base": 620,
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
  "bonusRes": "fuel",
  "desc": "第二视角亲手经营立体深海打捞基地：声呐探测、下潜作业、沉船打捞、文物修复、海底展销，12 天把小打捞船做成全城海洋探索标杆。",
  "ov": "你是一支深海打捞队的队长。摄像机随你在第二视角立体码头基地移动，走到各工位按 E 逐步推进：声呐站→下潜舱→打捞臂→清洗台→修复室→展销厅，再到右侧面板采购燃料与声呐浮标、出售古瓷与珍珠展品、升级设备、研发深潜与修复技术、招募船员。每天海况与收购价都在变化，达成营收配额，12 天做成全城海洋探索标杆！",
  "res": [
    {
      "key": "fuel",
      "name": "潜航燃料",
      "ico": "⛽",
      "base": 6
    },
    {
      "key": "sonar",
      "name": "声呐浮标",
      "ico": "📡",
      "base": 11
    },
    {
      "key": "silt",
      "name": "海底淤泥",
      "ico": "🟤",
      "base": 0,
      "buy": false
    },
    {
      "key": "relic",
      "name": "古瓷残片",
      "ico": "🏺",
      "base": 0,
      "buy": false
    },
    {
      "key": "bronze",
      "name": "沉船铜币",
      "ico": "🪙",
      "base": 0,
      "buy": false
    },
    {
      "key": "pearl",
      "name": "深海珍珠",
      "ico": "🐚",
      "base": 250,
      "sell": true
    },
    {
      "key": "specimen",
      "name": "海洋标本",
      "ico": "🪸",
      "base": 195,
      "sell": true
    },
    {
      "key": "exhibit",
      "name": "馆藏展品",
      "ico": "🏛️",
      "base": 270,
      "sell": true
    }
  ],
  "startInv": {
    "fuel": 24,
    "sonar": 12
  },
  "stations": [
    {
      "key": "sonar",
      "name": "声呐站",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#67e8f9",
      "s": 1.25,
      "in": {
        "sonar": 1
      },
      "out": {
        "silt": 3
      },
      "cd": 2.4,
      "equip": "sonar",
      "score": 9
    },
    {
      "key": "dive",
      "name": "下潜舱",
      "model": "barrel",
      "x": -2,
      "z": -10,
      "color": "#38bdf8",
      "s": 1.45,
      "in": {
        "silt": 3,
        "fuel": 1
      },
      "out": {
        "relic": 3
      },
      "cd": 2.6,
      "equip": "dive",
      "score": 12
    },
    {
      "key": "arm",
      "name": "打捞臂",
      "model": "wheel",
      "x": 5,
      "z": -9,
      "color": "#f4c95d",
      "s": 1.3,
      "in": {
        "relic": 3
      },
      "out": {
        "bronze": 3
      },
      "cd": 2.7,
      "equip": "arm",
      "score": 14
    },
    {
      "key": "wash",
      "name": "清洗台",
      "model": "sink",
      "x": 10,
      "z": -4,
      "color": "#a5f3fc",
      "s": 1.3,
      "in": {
        "bronze": 2,
        "fuel": 1
      },
      "out": {
        "pearl": 3
      },
      "cd": 2.9,
      "equip": "wash",
      "score": 15
    },
    {
      "key": "restore",
      "name": "文物修复室",
      "model": "oven",
      "x": 10,
      "z": 4,
      "color": "#c4b5fd",
      "s": 1.3,
      "in": {
        "bronze": 2,
        "relic": 1
      },
      "out": {
        "specimen": 3
      },
      "cd": 3.0,
      "equip": "restore",
      "score": 16
    },
    {
      "key": "gallery",
      "name": "海底展销厅",
      "model": "cashier",
      "x": 3,
      "z": 10,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "pearl": 1,
        "specimen": 1
      },
      "out": {
        "exhibit": 2
      },
      "cd": 3.2,
      "equip": "gallery",
      "score": 18,
      "reqResearch": "museum"
    }
  ],
  "equipList": [
    {
      "key": "sonar",
      "name": "声呐站",
      "ico": "📡",
      "cost": 200,
      "max": 4
    },
    {
      "key": "dive",
      "name": "下潜舱",
      "ico": "🤿",
      "cost": 260,
      "max": 4
    },
    {
      "key": "arm",
      "name": "打捞臂",
      "ico": "🦾",
      "cost": 340,
      "max": 4
    },
    {
      "key": "wash",
      "name": "清洗台",
      "ico": "💧",
      "cost": 400,
      "max": 4
    },
    {
      "key": "restore",
      "name": "修复室",
      "ico": "🏺",
      "cost": 460,
      "max": 4
    },
    {
      "key": "gallery",
      "name": "展销厅",
      "ico": "🏛️",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "deep",
      "name": "深潜技术",
      "ico": "🤿",
      "cost": 420,
      "desc": "全线打捞效率提升",
      "yield": 0.12
    },
    {
      "key": "sonar3d",
      "name": "三维声呐成像",
      "ico": "📡",
      "cost": 650,
      "desc": "珍珠售价提升",
      "req": "deep",
      "price": {
        "pearl": 1.25
      }
    },
    {
      "key": "museum",
      "name": "海底展馆",
      "ico": "🏛️",
      "cost": 880,
      "desc": "解锁展销厅"
    },
    {
      "key": "brand",
      "name": "海洋探索品牌",
      "ico": "🌊",
      "cost": 1100,
      "desc": "展品与标本溢价",
      "req": "museum",
      "price": {
        "exhibit": 1.3,
        "specimen": 1.25
      }
    }
  ],
  "spoilRes": "relic",
  "hazardColor": "#7fb3c4",
  "decorModels": [
    "barrel",
    "crate",
    "lamp",
    "sink"
  ],
  "decorColors": [
    "#2e6b7d",
    "#3f8f80",
    "#6d8a78",
    "#f4c95d"
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区打捞船"
    },
    {
      "p": 2,
      "day": 4,
      "name": "远洋打捞队"
    },
    {
      "p": 3,
      "day": 8,
      "name": "深海考古所",
      "research": "deep"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城海洋地标",
      "research": "brand",
      "desc": "海洋标杆"
    }
  ],
  "events": [
    {
      "text": "海况平稳，燃料采购下降",
      "cash": 180
    },
    {
      "text": "海洋文化补贴到账 +¥240",
      "cash": 240
    },
    {
      "text": "连续深潜，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "珍珠拍卖旺季，售价 +45%",
      "priceMul": {
        "pearl": 1.45
      }
    },
    {
      "text": "标本合作协议 +¥160",
      "cash": 160
    },
    {
      "text": "船体检修支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首航告捷",
      "ico": "🚢",
      "desc": "累计完成 10 次作业",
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
      "name": "船员满员",
      "ico": "👷",
      "desc": "招募 3 名船员",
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
      "name": "打捞大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
