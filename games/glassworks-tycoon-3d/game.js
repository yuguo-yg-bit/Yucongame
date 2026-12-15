(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D({
  "id": "glassworks-tycoon-3d",
  "name": "玻璃工坊大亨 3D",
  "en": "Glassworks Tycoon 3D",
  "icon": "🔮",
  "seed": 47021,
  "world": {
    "mode": "first",
    "ground": "#20323a",
    "playerColor": "#7dd3fc",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 92
  },
  "title": "玻璃工坊大亨 3D",
  "desc": "第一视角亲手经营立体玻璃工坊：熔炼石英、吹制成型、退火打磨、镀膜雕花，12 天把家庭小作坊做成城市玻璃艺术名坊。",
  "ov": "你是玻璃工坊的匠人。摄像机随角色在第一视角立体工坊移动，走到各工位按 E 完成工序：开采石英砂→高温熔炼→吹制成型→退火打磨→镀膜雕花，再到右侧面板采购原料、出售玻璃艺术品、升级设备、研发工艺、雇工人。行情每天波动，每天达成营收配额，12 天做成城市玻璃艺术名坊！",
  "sim": {
    "days": 12,
    "dayLength": 68,
    "cash": 2600,
    "rent": 170,
    "rep": 50
  },
  "res": [
    {
      "key": "sand",
      "name": "石英砂",
      "ico": "🏖️",
      "base": 6
    },
    {
      "key": "soda",
      "name": "纯碱",
      "ico": "🧂",
      "base": 5
    },
    {
      "key": "glass",
      "name": "玻璃液",
      "ico": "🫧",
      "base": 0,
      "buy": false
    },
    {
      "key": "blank",
      "name": "玻璃坯",
      "ico": "🥛",
      "base": 0,
      "buy": false
    },
    {
      "key": "art",
      "name": "玻璃工艺品",
      "ico": "🏺",
      "base": 92,
      "sell": true
    }
  ],
  "startInv": {
    "sand": 6,
    "soda": 6
  },
  "stations": [
    {
      "key": "mine",
      "name": "开采石英",
      "model": "rock",
      "x": -9,
      "z": -9,
      "color": "#8a9fb0",
      "s": 1.3,
      "out": {
        "sand": 4
      },
      "cd": 2,
      "equip": "furnace",
      "score": 6
    },
    {
      "key": "melt",
      "name": "高温熔炼",
      "model": "oven",
      "x": -3,
      "z": -10,
      "color": "#f97316",
      "s": 1.3,
      "in": {
        "sand": 3,
        "soda": 2
      },
      "out": {
        "glass": 3
      },
      "cd": 2.2,
      "equip": "melter",
      "score": 8
    },
    {
      "key": "blow",
      "name": "吹制成型",
      "model": "machine",
      "x": 3,
      "z": -9,
      "color": "#38bdf8",
      "s": 1.3,
      "in": {
        "glass": 2
      },
      "out": {
        "blank": 2
      },
      "cd": 2.2,
      "equip": "blower",
      "score": 9
    },
    {
      "key": "finish",
      "name": "退火镀膜",
      "model": "cashier",
      "x": 9,
      "z": -6,
      "color": "#a855f7",
      "s": 1.3,
      "in": {
        "blank": 2
      },
      "out": {
        "art": 3
      },
      "cd": 2.4,
      "equip": "kiln",
      "score": 12
    }
  ],
  "equipList": [
    {
      "key": "furnace",
      "name": "采矿铲车",
      "ico": "⛏️",
      "cost": 150,
      "max": 4
    },
    {
      "key": "melter",
      "name": "熔炼炉",
      "ico": "🔥",
      "cost": 170,
      "max": 4
    },
    {
      "key": "blower",
      "name": "吹制台",
      "ico": "💨",
      "cost": 200,
      "max": 4
    },
    {
      "key": "kiln",
      "name": "镀膜线",
      "ico": "✨",
      "cost": 220,
      "max": 3
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "flux",
      "name": "助熔剂",
      "ico": "🧪",
      "cost": 440,
      "desc": "产量提升",
      "yield": 0.12
    },
    {
      "key": "color",
      "name": "彩釉配方",
      "ico": "🎨",
      "cost": 660,
      "desc": "工艺品售价提升",
      "req": "flux",
      "price": {
        "art": 1.24
      }
    },
    {
      "key": "anneal",
      "name": "精密退火",
      "ico": "❄️",
      "cost": 880,
      "desc": "工艺品售价再提升",
      "req": "color",
      "price": {
        "art": 1.28
      }
    },
    {
      "key": "master",
      "name": "大师工艺",
      "ico": "🏅",
      "cost": 1160,
      "desc": "产量大幅提升",
      "req": "anneal",
      "yield": 0.2
    }
  ],
  "quota": {
    "base": 280,
    "grow": 76,
    "bonus": 120,
    "boss": 620
  },
  "maxWorkers": 3,
  "hireCost": 260,
  "workerWage": 42,
  "spoilRes": "art",
  "hazards": 2,
  "hazardColor": "#9aa8b8",
  "decorCount": 16,
  "decorModels": [
    "rock",
    "crystal",
    "lamp",
    "barrel"
  ],
  "decorColors": [
    "#7dd3fc",
    "#a855f7",
    "#f4c95d",
    "#8a9fb0"
  ],
  "bonusModel": "gem",
  "bonusRes": "sand",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "家庭小作坊"
    },
    {
      "p": 2,
      "day": 4,
      "name": "玻璃工坊"
    },
    {
      "p": 3,
      "day": 8,
      "name": "城市名坊",
      "research": "color",
      "desc": "彩釉工艺落地"
    },
    {
      "p": 4,
      "day": 11,
      "name": "玻璃艺术馆",
      "research": "master",
      "desc": "大师工艺面世"
    }
  ],
  "events": [
    {
      "text": "艺术节来临，工艺品售价 +32%",
      "priceMul": {
        "art": 1.32
      }
    },
    {
      "text": "文旅拨款 +¥180",
      "cash": 180
    },
    {
      "text": "连日高温，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "玻璃艺术展，工艺品售价 +46%",
      "priceMul": {
        "art": 1.46
      }
    },
    {
      "text": "非遗补贴奖励 +¥140",
      "cash": 140
    },
    {
      "text": "窑炉维护支出 −¥120",
      "cash": -120
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "开炉大吉",
      "ico": "🔮",
      "desc": "累计产出 10 份",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "销售能手",
      "ico": "🏆",
      "desc": "累计售出 20 单",
      "test": function(s,g){return s.totalSold>=20;}
    },
    {
      "key": "rich",
      "name": "日营收破680",
      "ico": "💰",
      "desc": "单日营收 ≥680",
      "test": function(s,g){return s.maxDayRev>=680;}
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
      "name": "员工满员",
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
      "name": "城市名坊",
      "ico": "🌍",
      "desc": "进入阶段 4",
      "test": function(s,g){return s.phase>=4;}
    },
    {
      "key": "boss",
      "name": "玻璃艺术帝国",
      "ico": "👑",
      "desc": "第 12 天达成终局配额",
      "test": function(s,g){return s.day>=12&&s.today.rev>=s.quota;}
    }
  ]
});
})();
