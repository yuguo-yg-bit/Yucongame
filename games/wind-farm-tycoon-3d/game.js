(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D({
  "id": "wind-farm-tycoon-3d",
  "name": "风力电场大亨 3D",
  "en": "Wind Farm Tycoon 3D",
  "icon": "🌬️",
  "seed": 81001,
  "world": {
    "mode": "third",
    "ground": "#2f4a3a",
    "playerColor": "#a7f3d0",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "风力电场大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3200,
    "rent": 200,
    "rep": 50
  },
  "quota": {
    "base": 560,
    "grow": 118,
    "bonus": 165,
    "boss": 780
  },
  "maxWorkers": 3,
  "hireCost": 300,
  "workerWage": 52,
  "equipGain": 0.34,
  "hazards": 2,
  "decorCount": 18,
  "bonusModel": "coin",
  "desc": "第二视角亲手经营立体风力电场：采购叶片塔筒、装配风车、并网发电、出售绿电与碳汇，12 天把小风场做成清洁能源巨头。",
  "ov": "你是风电场的场长。摄像机随你在第二视角立体电场移动，走到各工位按 E 逐步作业：叶片装配→整机吊装→并网发电，再到右侧面板采购部件、出售绿电与碳汇、升级设备、研发技术、雇请工人。市场行情每天波动，每天达成营收配额，12 天做成清洁能源巨头！",
  "res": [
    {
      "key": "blade",
      "name": "风机叶片",
      "ico": "🌀",
      "base": 9
    },
    {
      "key": "tower",
      "name": "塔筒",
      "ico": "🗼",
      "base": 12
    },
    {
      "key": "nacelle",
      "name": "机舱",
      "ico": "⚙️",
      "base": 15
    },
    {
      "key": "cable",
      "name": "电缆",
      "ico": "🔌",
      "base": 7
    },
    {
      "key": "turbine",
      "name": "风力机组",
      "ico": "🌬️",
      "base": 0,
      "buy": false
    },
    {
      "key": "power",
      "name": "绿色电力",
      "ico": "⚡",
      "base": 150,
      "sell": true
    },
    {
      "key": "carbon",
      "name": "碳汇额度",
      "ico": "🌱",
      "base": 110,
      "sell": true
    }
  ],
  "startInv": {
    "blade": 14,
    "tower": 10,
    "nacelle": 8,
    "cable": 16
  },
  "stations": [
    {
      "key": "bladeAsm",
      "name": "叶片装配区",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#38bdf8",
      "s": 1.25,
      "in": {
        "blade": 3,
        "nacelle": 1
      },
      "out": {
        "turbine": 2
      },
      "cd": 2.4,
      "equip": "bladeAsm",
      "score": 9
    },
    {
      "key": "towerAsm",
      "name": "塔筒吊装区",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "tower": 2,
        "cable": 2
      },
      "out": {
        "turbine": 2
      },
      "cd": 2.6,
      "equip": "towerAsm",
      "score": 11
    },
    {
      "key": "gridA",
      "name": "并网发电站A",
      "model": "building",
      "x": 5,
      "z": -9,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "turbine": 2
      },
      "out": {
        "power": 4
      },
      "cd": 2.7,
      "equip": "grid",
      "score": 14
    },
    {
      "key": "gridB",
      "name": "并网发电站B",
      "model": "building",
      "x": 10,
      "z": -4,
      "color": "#4ade80",
      "s": 1.3,
      "in": {
        "turbine": 2
      },
      "out": {
        "carbon": 3
      },
      "cd": 3.0,
      "equip": "grid",
      "score": 15
    }
  ],
  "equipList": [
    {
      "key": "bladeAsm",
      "name": "叶片装配机",
      "ico": "🌀",
      "cost": 190,
      "max": 4
    },
    {
      "key": "towerAsm",
      "name": "塔筒吊车",
      "ico": "🏗️",
      "cost": 230,
      "max": 4
    },
    {
      "key": "grid",
      "name": "并网柜",
      "ico": "🔌",
      "cost": 300,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "aero",
      "name": "气动叶片",
      "ico": "🛠️",
      "cost": 440,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "smart",
      "name": "智能电网",
      "ico": "📡",
      "cost": 680,
      "desc": "绿电售价提升",
      "req": "aero",
      "price": {
        "power": 1.26
      }
    },
    {
      "key": "carbonR",
      "name": "碳汇交易",
      "ico": "🌍",
      "cost": 900,
      "desc": "碳汇售价提升",
      "req": "smart",
      "price": {
        "carbon": 1.28
      }
    },
    {
      "key": "offshore",
      "name": "海上风电",
      "ico": "🌊",
      "cost": 1150,
      "desc": "产量大幅提升",
      "req": "carbonR",
      "yield": 0.2
    }
  ],
  "spoilRes": "turbine",
  "hazardColor": "#9fb8ab",
  "decorModels": [
    "machine",
    "lamp",
    "sign",
    "fence"
  ],
  "decorColors": [
    "#3f6b54",
    "#8aa596",
    "#f4c95d",
    "#5a6a72"
  ],
  "bonusRes": "blade",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "试验风场"
    },
    {
      "p": 2,
      "day": 4,
      "name": "并网电场"
    },
    {
      "p": 3,
      "day": 8,
      "name": "智慧风场",
      "research": "smart",
      "desc": "智能电网"
    },
    {
      "p": 4,
      "day": 11,
      "name": "清洁能源集团",
      "research": "offshore",
      "desc": "海上风电"
    }
  ],
  "events": [
    {
      "text": "清风徐来，绿电 +30%",
      "priceMul": {
        "power": 1.3
      }
    },
    {
      "text": "碳汇补贴到账 +¥220",
      "cash": 220
    },
    {
      "text": "机组过载，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "绿电招标热，绿电 +45%",
      "priceMul": {
        "power": 1.45
      }
    },
    {
      "text": "并网奖励 +¥160",
      "cash": 160
    },
    {
      "text": "叶片涨价，支出 −¥130",
      "cash": -130
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "风机初转",
      "ico": "🌬️",
      "desc": "累计产出 10 件",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "售电冠军",
      "ico": "🏆",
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
      "name": "团队满员",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function(s,g){return s.workers>=3;}
    },
    {
      "key": "fame",
      "name": "口碑大师",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function(s,g){return g.rep>=90;}
    },
    {
      "key": "brand",
      "name": "事业巅峰",
      "ico": "🌍",
      "desc": "进入阶段 4",
      "test": function(s,g){return s.phase>=4;}
    },
    {
      "key": "boss",
      "name": "能源巨头",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
