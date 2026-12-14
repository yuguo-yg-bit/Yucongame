(function () {
  'use strict';
  /* 香水庄园大亨 3D · 立体经营模拟，摄像机随角色移动 */
  new Tycoon3D({
  "id": "perfume-tycoon-3d",
  "title": "香水庄园大亨 3D",
  "en": "Perfume Manor Tycoon 3D",
  "seed": 55201,
  "world": {
    "mode": "third",
    "ground": "#3a5a4a",
    "playerColor": "#f9a8d4",
    "size": 20,
    "start": [
      0,
      15
    ],
    "camDist": 6.4,
    "fogStart": 30,
    "fogEnd": 92
  },
  "ground": "#3a5a4a",
  "pc": "#f9a8d4",
  "desc": "第二视角亲手经营立体香水庄园：采花育种、蒸馏萃取、调配香基与灌装香水，12 天把小花田做成知名香氛品牌。",
  "ov": "你是调香师。摄像机随角色在立体香水庄园移动，走到各工位按 E 完成一道道工序：花瓣采摘→蒸馏萃取→调配香基→灌装香水，再到右侧面板出售香水、升级设备、研发工艺、雇佣员工。花香与口碑随时波动，小心捣乱的障碍。每天达成营收配额，12 天做成香氛品牌！",
  "sim": {
    "days": 12,
    "dayLength": 68,
    "cash": 2800,
    "rent": 190,
    "rep": 50
  },
  "res": [
    {
      "key": "petal",
      "name": "花瓣",
      "ico": "🌸",
      "base": 0,
      "buy": false
    },
    {
      "key": "essence",
      "name": "精油",
      "ico": "💧",
      "base": 0,
      "buy": false
    },
    {
      "key": "accord",
      "name": "香基",
      "ico": "🧪",
      "base": 0,
      "buy": false
    },
    {
      "key": "perfume",
      "name": "香水",
      "ico": "🌷",
      "base": 48,
      "sell": true
    }
  ],
  "startInv": {
    "petal": 8
  },
  "stations": [
    {
      "key": "grow",
      "name": "种植采花",
      "model": "tree",
      "x": -9,
      "z": -9,
      "color": "#1f7a43",
      "s": 1.3,
      "out": {
        "petal": 3
      },
      "cd": 2.0,
      "equip": "greenhouse",
      "score": 6
    },
    {
      "key": "distill",
      "name": "蒸馏萃取",
      "model": "machine",
      "x": -3,
      "z": -10,
      "color": "#06b6d4",
      "s": 1.3,
      "in": {
        "petal": 2
      },
      "out": {
        "essence": 3
      },
      "cd": 2.3,
      "equip": "still",
      "score": 8
    },
    {
      "key": "blend",
      "name": "调配香基",
      "model": "counter",
      "x": 3,
      "z": -9,
      "color": "#a855f7",
      "s": 1.3,
      "in": {
        "essence": 2
      },
      "out": {
        "accord": 3
      },
      "cd": 2.5,
      "equip": "mixer",
      "score": 10
    },
    {
      "key": "bottle",
      "name": "灌装香水",
      "model": "shelf",
      "x": 9,
      "z": -6,
      "color": "#ec4899",
      "s": 1.2,
      "in": {
        "accord": 2
      },
      "out": {
        "perfume": 3
      },
      "cd": 2.6,
      "equip": "filler",
      "score": 12
    }
  ],
  "equipList": [
    {
      "key": "greenhouse",
      "name": "育苗温室",
      "ico": "🌱",
      "cost": 150,
      "max": 4
    },
    {
      "key": "still",
      "name": "蒸馏釜",
      "ico": "⚗️",
      "cost": 180,
      "max": 4
    },
    {
      "key": "mixer",
      "name": "调香台",
      "ico": "🥣",
      "cost": 220,
      "max": 4
    },
    {
      "key": "filler",
      "name": "灌装机",
      "ico": "🧴",
      "cost": 260,
      "max": 3
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "breed",
      "name": "花卉育种",
      "ico": "🧬",
      "cost": 440,
      "desc": "花瓣产量提升",
      "yield": 0.12
    },
    {
      "key": "steam",
      "name": "蒸汽蒸馏",
      "ico": "♨️",
      "cost": 660,
      "desc": "精油产量提升",
      "req": "breed",
      "yield": 0.18
    },
    {
      "key": "fix",
      "name": "定香工艺",
      "ico": "🧪",
      "cost": 840,
      "desc": "香基产量提升",
      "req": "steam",
      "yield": 0.2
    },
    {
      "key": "luxury",
      "name": "奢华认证",
      "ico": "🏆",
      "cost": 1140,
      "desc": "香水售价提升",
      "price": {
        "perfume": 1.26
      },
      "req": "fix"
    }
  ],
  "quota": {
    "base": 300,
    "grow": 80,
    "bonus": 120,
    "boss": 600
  },
  "maxWorkers": 3,
  "hireCost": 260,
  "workerWage": 42,
  "spoilRes": "perfume",
  "hazards": 4,
  "hazardColor": "#f9a8d4",
  "decorCount": 16,
  "decorModels": [
    "tree",
    "mushroom",
    "fence",
    "lamp"
  ],
  "decorColors": [
    "#1f7a43",
    "#d94f4f",
    "#557361",
    "#f9a8d4"
  ],
  "bonusModel": "coin",
  "bonusRes": null,
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "街角小花田"
    },
    {
      "p": 2,
      "day": 4,
      "name": "香氛工坊"
    },
    {
      "p": 3,
      "day": 8,
      "name": "庄园香水",
      "research": "steam",
      "desc": "蒸汽蒸馏落地"
    },
    {
      "p": 4,
      "day": 11,
      "name": "奢侈香氛品牌",
      "research": "luxury",
      "desc": "奢华认证落地"
    }
  ],
  "events": [
    {
      "text": "花季盛放，香水售价上涨",
      "priceMul": {
        "perfume": 1.3
      }
    },
    {
      "text": "美妆买手订单 +¥180",
      "cash": 180
    },
    {
      "text": "连日阴雨，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "香氛展会，香水售价 +45%",
      "priceMul": {
        "perfume": 1.45
      }
    },
    {
      "text": "礼盒团购 +¥120",
      "cash": 120
    },
    {
      "text": "蒸馏釜检修支出 −¥130",
      "cash": -130
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "初调香",
      "ico": "🌸",
      "desc": "累计产出 10 件",
      "test": function (s, g) { return s.totalProduced>=10; }
    },
    {
      "key": "seller",
      "name": "售香能手",
      "ico": "💐",
      "desc": "累计售出 20 单",
      "test": function (s, g) { return s.totalSold>=20; }
    },
    {
      "key": "rich",
      "name": "日营收破600",
      "ico": "💰",
      "desc": "单日营收 ≥600",
      "test": function (s, g) { return s.maxDayRev>=600; }
    },
    {
      "key": "tech",
      "name": "研发全开",
      "ico": "🔬",
      "desc": "完成全部 4 项研发",
      "test": function (s, g) { return Object.keys(s.research).length>=4; }
    },
    {
      "key": "staff",
      "name": "员工满员",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function (s, g) { return s.workers>=3; }
    },
    {
      "key": "fame",
      "name": "口碑大师",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep>=90; }
    },
    {
      "key": "brand",
      "name": "奢侈品牌",
      "ico": "🏆",
      "desc": "进入阶段 4",
      "test": function (s, g) { return s.phase>=4; }
    },
    {
      "key": "boss",
      "name": "香氛帝国",
      "ico": "👑",
      "desc": "第 12 天达成终局配额",
      "test": function (s, g) { return s.day>=12&&s.today.rev>=s.quota; }
    }
  ]
});
})();
