(function () {
  'use strict';
  /* 立体经营模拟：露营营地大亨 3D · 第二视角，摄像机随角色移动，走到工位按 E 加工 */
  window.__TYCOON = new Tycoon3D({
  "id": "camping-ground-tycoon-3d",
  "name": "露营营地大亨 3D",
  "en": "Camping Ground Tycoon 3D",
  "icon": "⛺",
  "seed": 55201,
  "world": {
    "mode": "third",
    "ground": "#1c3a2a",
    "playerColor": "#fbbf24",
    "size": 20,
    "start": [
      0,
      15
    ],
    "camDist": 6.6,
    "fogStart": 30,
    "fogEnd": 92
  },
  "title": "露营营地大亨 3D",
  "desc": "第二视角亲手经营立体露营营地：搭帐篷、生火烧烤、接待游客、升级营地，12 天把林间小营地做成城市网红度假地。",
  "ov": "你是露营营地主人。摄像机随角色在立体营地移动，走到各工位按 E 完成工序：搭帐篷→生火烧烤→接待打包，再到右侧面板采购原料、出售露营套餐、升级设备、研发营地技术、雇工人。行情每天波动，每天达成营收配额，12 天做成城市网红露营度假地！",
  "sim": {
    "days": 12,
    "dayLength": 68,
    "cash": 2600,
    "rent": 170,
    "rep": 50
  },
  "res": [
    {
      "key": "log",
      "name": "原木",
      "ico": "🪵",
      "base": 7
    },
    {
      "key": "canvas",
      "name": "帆布",
      "ico": "🧵",
      "base": 9
    },
    {
      "key": "meal",
      "name": "食材",
      "ico": "🥩",
      "base": 6
    },
    {
      "key": "tent",
      "name": "帐篷",
      "ico": "⛺",
      "base": 0,
      "buy": false
    },
    {
      "key": "feast",
      "name": "烧烤大餐",
      "ico": "🍖",
      "base": 0,
      "buy": false
    },
    {
      "key": "combo",
      "name": "露营套餐",
      "ico": "🎒",
      "base": 72,
      "sell": true
    }
  ],
  "startInv": {
    "log": 6,
    "canvas": 6,
    "meal": 6
  },
  "stations": [
    {
      "key": "pitch",
      "name": "搭建帐篷",
      "model": "cone",
      "x": -9,
      "z": -9,
      "color": "#f59e0b",
      "s": 1.4,
      "in": {
        "log": 2,
        "canvas": 1
      },
      "out": {
        "tent": 3
      },
      "cd": 2,
      "equip": "stakes",
      "score": 7
    },
    {
      "key": "grill",
      "name": "生火烧烤",
      "model": "oven",
      "x": -2,
      "z": -10,
      "color": "#ef4444",
      "s": 1.3,
      "in": {
        "meal": 2,
        "log": 1
      },
      "out": {
        "feast": 3
      },
      "cd": 2,
      "equip": "grill",
      "score": 7
    },
    {
      "key": "host",
      "name": "接待打包",
      "model": "cashier",
      "x": 6,
      "z": -9,
      "color": "#84cc16",
      "s": 1.3,
      "in": {
        "tent": 1,
        "feast": 2
      },
      "out": {
        "combo": 3
      },
      "cd": 2.2,
      "equip": "reception",
      "score": 10
    },
    {
      "key": "supply",
      "name": "营地补给",
      "model": "shelf",
      "x": 11,
      "z": -4,
      "color": "#0ea5e9",
      "s": 1.2,
      "out": {
        "log": 2,
        "canvas": 1,
        "meal": 2
      },
      "cd": 2.4,
      "equip": "store",
      "score": 5
    }
  ],
  "equipList": [
    {
      "key": "stakes",
      "name": "加固营钉",
      "ico": "📌",
      "cost": 150,
      "max": 4
    },
    {
      "key": "grill",
      "name": "炭火烤炉",
      "ico": "🔥",
      "cost": 170,
      "max": 4
    },
    {
      "key": "reception",
      "name": "接待前台",
      "ico": "🛎️",
      "cost": 200,
      "max": 4
    },
    {
      "key": "store",
      "name": "补给推车",
      "ico": "🛒",
      "cost": 220,
      "max": 3
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "waterproof",
      "name": "防水面料",
      "ico": "🧪",
      "cost": 440,
      "desc": "帐篷产量提升",
      "yield": 0.12
    },
    {
      "key": "recipe",
      "name": "秘制酱料",
      "ico": "🍯",
      "cost": 660,
      "desc": "烧烤产量提升",
      "req": "waterproof",
      "yield": 0.18
    },
    {
      "key": "eco",
      "name": "生态营地",
      "ico": "🌿",
      "cost": 880,
      "desc": "套餐售价提升",
      "req": "recipe",
      "price": {
        "combo": 1.26
      }
    },
    {
      "key": "brand",
      "name": "网红品牌",
      "ico": "📸",
      "cost": 1160,
      "desc": "套餐售价再提升",
      "req": "eco",
      "price": {
        "combo": 1.3
      }
    }
  ],
  "quota": {
    "base": 250,
    "grow": 68,
    "bonus": 110,
    "boss": 560
  },
  "maxWorkers": 3,
  "hireCost": 260,
  "workerWage": 42,
  "spoilRes": "combo",
  "hazards": 3,
  "hazardColor": "#9aa8ad",
  "decorCount": 18,
  "decorModels": [
    "tree",
    "pine",
    "rock",
    "lamp",
    "cone"
  ],
  "decorColors": [
    "#1f7a43",
    "#14663a",
    "#5f6f66",
    "#f4c95d",
    "#ff8c42"
  ],
  "bonusModel": "star",
  "bonusRes": "meal",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "林间小营地"
    },
    {
      "p": 2,
      "day": 4,
      "name": "湖畔露营地"
    },
    {
      "p": 3,
      "day": 8,
      "name": "城市度假营地",
      "research": "recipe",
      "desc": "秘制酱料落地"
    },
    {
      "p": 4,
      "day": 11,
      "name": "网红露营旗舰",
      "research": "brand",
      "desc": "品牌效应爆发"
    }
  ],
  "events": [
    {
      "text": "露营旺季来临，套餐售价 +32%",
      "priceMul": {
        "combo": 1.32
      }
    },
    {
      "text": "文旅补贴拨款 +¥170",
      "cash": 170
    },
    {
      "text": "连日暴雨，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "亲子客潮，套餐售价 +46%",
      "priceMul": {
        "combo": 1.46
      }
    },
    {
      "text": "绿色营地奖励 +¥130",
      "cash": 130
    },
    {
      "text": "设备维护支出 −¥120",
      "cash": -120
    }
  ],
  "achievements": [
    {"key":"first","name":"开营大吉","ico":"⛺","desc":"累计产出 10 份","test":function(s,g){return s.totalProduced>=10;}},
    {"key":"seller","name":"接待能手","ico":"🎒","desc":"累计售出 20 单","test":function(s,g){return s.totalSold>=20;}},
    {"key":"rich","name":"日营收破600","ico":"💰","desc":"单日营收 ≥600","test":function(s,g){return s.maxDayRev>=600;}},
    {"key":"tech","name":"研发全开","ico":"🔬","desc":"完成全部 4 项研发","test":function(s,g){return Object.keys(s.research).length>=4;}},
    {"key":"staff","name":"员工满员","ico":"👷","desc":"雇佣 3 名员工","test":function(s,g){return s.workers>=3;}},
    {"key":"fame","name":"口碑大师","ico":"⭐","desc":"口碑达到 90","test":function(s,g){return g.rep>=90;}},
    {"key":"brand","name":"网红旗舰","ico":"📸","desc":"进入阶段 4","test":function(s,g){return s.phase>=4;}},
    {"key":"boss","name":"露营帝国","ico":"👑","desc":"第 12 天达成终局配额","test":function(s,g){return s.day>=12&&s.today.rev>=s.quota;}}
  ]
});
})();
