(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "ktv-tycoon-3d",
  "name": "欢唱城大亨 3D",
  "en": "KTV Tycoon 3D",
  "icon": "🎤",
  "seed": 82022,
  "world": {
    "mode": "third",
    "ground": "#2a2030",
    "playerColor": "#f0abfc",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "欢唱城大亨 3D",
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
  "desc": "第二视角亲手经营立体欢唱城：采购酒水小食、前台接待、包厢保洁、点歌服务、酒水吧、VIP 包厢，12 天把街边 KTV 做成全城欢唱地标。",
  "ov": "你是一家街边 KTV 的老板。摄像机随你在第二视角立体欢唱城移动，走到各工位按 E 逐步推进：前台→保洁间→点歌台→酒水吧→VIP 包厢，再到右侧面板采购酒水与小食、出售包厢服务与欢唱套餐、升级设备、研发环绕音响与海量曲库、招募员工。每天来客与预算都在变化，达成营收配额，12 天做成全城欢唱地标！",
  "res": [
    {
      "key": "drink",
      "name": "酒水",
      "ico": "🍺",
      "base": 14
    },
    {
      "key": "snack",
      "name": "小食",
      "ico": "🍟",
      "base": 8
    },
    {
      "key": "clean",
      "name": "清洁",
      "ico": "🧹",
      "base": 0,
      "buy": false
    },
    {
      "key": "ready",
      "name": "备场",
      "ico": "🎤",
      "base": 0,
      "buy": false
    },
    {
      "key": "room",
      "name": "包厢服务",
      "ico": "🎤",
      "base": 260,
      "sell": true
    },
    {
      "key": "singing",
      "name": "欢唱套餐",
      "ico": "🎶",
      "base": 180,
      "sell": true
    },
    {
      "key": "vip",
      "name": "VIP 包厢",
      "ico": "👑",
      "base": 220,
      "sell": true
    }
  ],
  "startInv": {
    "drink": 20,
    "snack": 10
  },
  "stations": [
    {
      "key": "front",
      "name": "前台",
      "model": "counter",
      "x": -9,
      "z": -9,
      "color": "#f0abfc",
      "s": 1.25,
      "in": {
        "drink": 2
      },
      "out": {
        "clean": 3
      },
      "cd": 2.4,
      "equip": "front",
      "score": 9
    },
    {
      "key": "clean",
      "name": "保洁间",
      "model": "sink",
      "x": -2,
      "z": -10,
      "color": "#60a5fa",
      "s": 1.3,
      "in": {
        "clean": 3
      },
      "out": {
        "ready": 3
      },
      "cd": 2.6,
      "equip": "clean",
      "score": 12
    },
    {
      "key": "song",
      "name": "点歌台",
      "model": "machine",
      "x": 5,
      "z": -9,
      "color": "#c084fc",
      "s": 1.3,
      "in": {
        "ready": 3
      },
      "out": {
        "room": 3
      },
      "cd": 2.7,
      "equip": "song",
      "score": 14
    },
    {
      "key": "bar",
      "name": "酒水吧",
      "model": "table",
      "x": 10,
      "z": -4,
      "color": "#fb923c",
      "s": 1.35,
      "in": {
        "drink": 1,
        "snack": 2
      },
      "out": {
        "singing": 3
      },
      "cd": 2.9,
      "equip": "bar",
      "score": 15
    },
    {
      "key": "vip",
      "name": "VIP 包厢",
      "model": "cashier",
      "x": 10,
      "z": 4,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "room": 2,
        "singing": 1
      },
      "out": {
        "vip": 3
      },
      "cd": 3,
      "equip": "vip",
      "score": 16,
      "reqResearch": "vip"
    }
  ],
  "equipList": [
    {
      "key": "front",
      "name": "前台",
      "ico": "🛎️",
      "cost": 200,
      "max": 4
    },
    {
      "key": "clean",
      "name": "保洁间",
      "ico": "🧹",
      "cost": 260,
      "max": 4
    },
    {
      "key": "song",
      "name": "点歌台",
      "ico": "🎤",
      "cost": 340,
      "max": 4
    },
    {
      "key": "bar",
      "name": "酒水吧",
      "ico": "🍺",
      "cost": 400,
      "max": 4
    },
    {
      "key": "vip",
      "name": "VIP 包厢",
      "ico": "👑",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "sound",
      "name": "环绕音响",
      "ico": "🔊",
      "cost": 420,
      "desc": "全线服务效率提升",
      "yield": 0.12
    },
    {
      "key": "songs",
      "name": "海量曲库",
      "ico": "🎵",
      "cost": 650,
      "desc": "服务效率提升",
      "req": "sound",
      "yield": 0.14
    },
    {
      "key": "vip",
      "name": "会员系统",
      "ico": "💳",
      "cost": 880,
      "desc": "解锁 VIP 包厢"
    },
    {
      "key": "chain",
      "name": "连锁品牌",
      "ico": "🌐",
      "cost": 1100,
      "desc": "欢唱套餐与 VIP 售价提升",
      "req": "vip",
      "price": {
        "singing": 1.25,
        "vip": 1.3
      }
    }
  ],
  "spoilRes": "clean",
  "hazardColor": "#b8a8c8",
  "decorModels": [
    "chair",
    "table",
    "lamp",
    "sign"
  ],
  "decorColors": [
    "#c084fc",
    "#9a6b40",
    "#f4c95d",
    "#1f6b45"
  ],
  "bonusRes": "drink",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "街边 KTV"
    },
    {
      "p": 2,
      "day": 4,
      "name": "量贩欢唱"
    },
    {
      "p": 3,
      "day": 8,
      "name": "城市连锁",
      "research": "songs"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城欢唱地标",
      "research": "chain",
      "desc": "欢唱地标"
    }
  ],
  "events": [
    {
      "text": "周末欢唱潮，采购成本下降",
      "cash": 180
    },
    {
      "text": "设备补贴到账 +¥240",
      "cash": 240
    },
    {
      "text": "连续营业，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "VIP 热订，售价 +45%",
      "priceMul": {
        "vip": 1.45
      }
    },
    {
      "text": "回头客涌入 +¥160",
      "cash": 160
    },
    {
      "text": "水电租金上涨 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "开张首日",
      "ico": "🎤",
      "desc": "累计完成 10 次处置",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "出厢标杆",
      "ico": "🎶",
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
      "name": "欢唱先锋",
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
      "name": "欢唱大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
