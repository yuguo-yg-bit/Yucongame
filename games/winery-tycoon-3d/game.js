(function () {
  'use strict';
  /* 立体经营模拟：酒庄大亨 3D · 第一视角，摄像机随角色移动，走到工位按 E 加工 */
  window.__TYCOON = new Tycoon3D({
  "id": "winery-tycoon-3d",
  "name": "酒庄大亨 3D",
  "en": "Winery Tycoon 3D",
  "icon": "🍷",
  "seed": 66310,
  "world": {
    "mode": "first",
    "ground": "#2a1f35",
    "playerColor": "#f472b6",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 92
  },
  "title": "酒庄大亨 3D",
  "desc": "第一视角亲手经营立体葡萄酒庄：种葡萄、压榨取汁、发酵酿制、陈酿装瓶，12 天把家庭小酒坊做成国际知名酒庄。",
  "ov": "你是酒庄庄主。摄像机随角色在第一视角立体酒庄移动，走到各工位按 E 完成工序：种植葡萄→压榨取汁→发酵酿制→陈酿装瓶，再到右侧面板采购原料、出售陈酿名酒、升级设备、研发酿造工艺、雇工人。行情每天波动，每天达成营收配额，12 天做成国际知名酒庄！",
  "sim": {
    "days": 12,
    "dayLength": 68,
    "cash": 2800,
    "rent": 180,
    "rep": 50
  },
  "res": [
    {
      "key": "grape",
      "name": "葡萄",
      "ico": "🍇",
      "base": 6
    },
    {
      "key": "bottle",
      "name": "酒瓶",
      "ico": "🍾",
      "base": 8
    },
    {
      "key": "juice",
      "name": "葡萄汁",
      "ico": "🧃",
      "base": 0,
      "buy": false
    },
    {
      "key": "wine",
      "name": "原酒",
      "ico": "🍷",
      "base": 0,
      "buy": false
    },
    {
      "key": "premium",
      "name": "陈酿名酒",
      "ico": "🏆",
      "base": 88,
      "sell": true
    }
  ],
  "startInv": {
    "grape": 6,
    "bottle": 6
  },
  "stations": [
    {
      "key": "vineyard",
      "name": "葡萄种植",
      "model": "tree",
      "x": -9,
      "z": -9,
      "color": "#7c3aed",
      "s": 1.3,
      "out": {
        "grape": 4
      },
      "cd": 2,
      "equip": "vine",
      "score": 6
    },
    {
      "key": "crush",
      "name": "压榨取汁",
      "model": "barrel",
      "x": -3,
      "z": -10,
      "color": "#a855f7",
      "s": 1.3,
      "in": {
        "grape": 3
      },
      "out": {
        "juice": 3
      },
      "cd": 2,
      "equip": "crusher",
      "score": 7
    },
    {
      "key": "ferment",
      "name": "发酵酿制",
      "model": "machine",
      "x": 3,
      "z": -9,
      "color": "#6d28d9",
      "s": 1.3,
      "in": {
        "juice": 2
      },
      "out": {
        "wine": 2
      },
      "cd": 2.2,
      "equip": "tank",
      "score": 8
    },
    {
      "key": "bottle",
      "name": "陈酿装瓶",
      "model": "cashier",
      "x": 9,
      "z": -6,
      "color": "#be123c",
      "s": 1.3,
      "in": {
        "wine": 2,
        "bottle": 2
      },
      "out": {
        "premium": 3
      },
      "cd": 2.4,
      "equip": "line",
      "score": 11
    }
  ],
  "equipList": [
    {
      "key": "vine",
      "name": "葡萄架",
      "ico": "🍇",
      "cost": 150,
      "max": 4
    },
    {
      "key": "crusher",
      "name": "压榨机",
      "ico": "⚙️",
      "cost": 170,
      "max": 4
    },
    {
      "key": "tank",
      "name": "发酵罐",
      "ico": "🛢️",
      "cost": 200,
      "max": 4
    },
    {
      "key": "line",
      "name": "灌装线",
      "ico": "🍾",
      "cost": 220,
      "max": 3
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "yeast",
      "name": "优良酵母",
      "ico": "🧬",
      "cost": 440,
      "desc": "产量提升",
      "yield": 0.12
    },
    {
      "key": "oak",
      "name": "橡木桶",
      "ico": "🛢️",
      "cost": 660,
      "desc": "名酒售价提升",
      "req": "yeast",
      "price": {
        "premium": 1.24
      }
    },
    {
      "key": "organic",
      "name": "有机认证",
      "ico": "🌱",
      "cost": 880,
      "desc": "名酒售价再提升",
      "req": "oak",
      "price": {
        "premium": 1.28
      }
    },
    {
      "key": "reserve",
      "name": "珍藏工艺",
      "ico": "🏅",
      "cost": 1160,
      "desc": "产量大幅提升",
      "req": "organic",
      "yield": 0.2
    }
  ],
  "quota": {
    "base": 270,
    "grow": 74,
    "bonus": 120,
    "boss": 600
  },
  "maxWorkers": 3,
  "hireCost": 260,
  "workerWage": 42,
  "spoilRes": "premium",
  "hazards": 2,
  "hazardColor": "#8a9fb0",
  "decorCount": 16,
  "decorModels": [
    "tree",
    "barrel",
    "sign",
    "lamp"
  ],
  "decorColors": [
    "#7c3aed",
    "#3f7f5f",
    "#be123c",
    "#f4c95d"
  ],
  "bonusModel": "gem",
  "bonusRes": "grape",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "家庭小酒坊"
    },
    {
      "p": 2,
      "day": 4,
      "name": "精品酒庄"
    },
    {
      "p": 3,
      "day": 8,
      "name": "城市名庄",
      "research": "oak",
      "desc": "橡木桶陈酿落地"
    },
    {
      "p": 4,
      "day": 11,
      "name": "国际酒业",
      "research": "reserve",
      "desc": "珍藏工艺面世"
    }
  ],
  "events": [
    {
      "text": "红酒节来临，名酒售价 +32%",
      "priceMul": {
        "premium": 1.32
      }
    },
    {
      "text": "文旅拨款 +¥180",
      "cash": 180
    },
    {
      "text": "连日阴雨，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "名庄品鉴会，名酒售价 +46%",
      "priceMul": {
        "premium": 1.46
      }
    },
    {
      "text": "有机认证奖励 +¥140",
      "cash": 140
    },
    {
      "text": "酒窖维护支出 −¥120",
      "cash": -120
    }
  ],
  "achievements": [
    {"key":"first","name":"开庄大吉","ico":"🍷","desc":"累计产出 10 份","test":function(s,g){return s.totalProduced>=10;}},
    {"key":"seller","name":"销售能手","ico":"🏆","desc":"累计售出 20 单","test":function(s,g){return s.totalSold>=20;}},
    {"key":"rich","name":"日营收破650","ico":"💰","desc":"单日营收 ≥650","test":function(s,g){return s.maxDayRev>=650;}},
    {"key":"tech","name":"研发全开","ico":"🔬","desc":"完成全部 4 项研发","test":function(s,g){return Object.keys(s.research).length>=4;}},
    {"key":"staff","name":"员工满员","ico":"👷","desc":"雇佣 3 名员工","test":function(s,g){return s.workers>=3;}},
    {"key":"fame","name":"口碑大师","ico":"⭐","desc":"口碑达到 90","test":function(s,g){return g.rep>=90;}},
    {"key":"brand","name":"国际酒业","ico":"🌍","desc":"进入阶段 4","test":function(s,g){return s.phase>=4;}},
    {"key":"boss","name":"酒业帝国","ico":"👑","desc":"第 12 天达成终局配额","test":function(s,g){return s.day>=12&&s.today.rev>=s.quota;}}
  ]
});
})();
