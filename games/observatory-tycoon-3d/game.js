(function () {
  'use strict';
  /* 立体经营模拟：摄像机随角色移动，走到工位按 E 加工 */
  window.__TYCOON = new Tycoon3D({
  "id": "observatory-tycoon-3d",
  "name": "天文台大亨 3D",
  "en": "Observatory Tycoon 3D",
  "icon": "🔭",
  "seed": 88463,
  "world": {
    "mode": "first",
    "ground": "#1a1c30",
    "playerColor": "#c4b5fd",
    "size": 20,
    "start": [
      0,
      15
    ],
    "camDist": 6.6,
    "fogStart": 30,
    "fogEnd": 94
  },
  "desc": "第一视角亲手经营立体天文台：天文观测、绘制星图、撰写论文、科普研学，12 天把山顶小台做成城市天文科普中心。",
  "ov": "你是天文台台长。摄像机随角色第一视角在立体天文台移动，走到各工位按 E 完成研究链：天文观测→绘制星图→撰写论文→科普研学，再到右侧面板采购耗材、出售科普门票、升级设备、研发观测技术、招研究员。门票行情每天波动，每天达成营收配额，12 天做成城市天文科普中心！",
  "sim": {
    "days": 12,
    "dayLength": 68,
    "cash": 2600,
    "rent": 175,
    "rep": 50
  },
  "res": [
    {
      "key": "data",
      "name": "观测数据",
      "ico": "📡",
      "base": 0,
      "buy": false
    },
    {
      "key": "chart",
      "name": "星图",
      "ico": "🗺️",
      "base": 0,
      "buy": false
    },
    {
      "key": "paper",
      "name": "科研论文",
      "ico": "📄",
      "base": 0,
      "buy": false
    },
    {
      "key": "ticket",
      "name": "科普门票",
      "ico": "🎟️",
      "base": 50,
      "sell": true
    }
  ],
  "startInv": {
    "data": 6
  },
  "stations": [
    {
      "key": "observe",
      "name": "天文观测",
      "model": "rocket",
      "x": -9,
      "z": -9,
      "color": "#6366f1",
      "s": 1.3,
      "out": {
        "data": 3
      },
      "cd": 2.0,
      "equip": "scope",
      "score": 6
    },
    {
      "key": "draw",
      "name": "绘制星图",
      "model": "table",
      "x": -3,
      "z": -10,
      "color": "#8b5cf6",
      "s": 1.3,
      "out": {
        "chart": 3
      },
      "cd": 2.2,
      "equip": "desk",
      "score": 8,
      "in": {
        "data": 2
      }
    },
    {
      "key": "write",
      "name": "撰写论文",
      "model": "shelf",
      "x": 3,
      "z": -9,
      "color": "#2563eb",
      "s": 1.3,
      "out": {
        "paper": 3
      },
      "cd": 2.4,
      "equip": "lab",
      "score": 9,
      "in": {
        "chart": 2
      }
    },
    {
      "key": "lecture",
      "name": "科普研学",
      "model": "wheel",
      "x": 9,
      "z": -6,
      "color": "#0ea5e9",
      "s": 1.3,
      "out": {
        "ticket": 3
      },
      "cd": 2.2,
      "equip": "dome",
      "score": 10,
      "in": {
        "paper": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "scope",
      "name": "天文望远镜",
      "ico": "🔭",
      "cost": 160,
      "max": 4
    },
    {
      "key": "desk",
      "name": "绘图桌",
      "ico": "📐",
      "cost": 170,
      "max": 4
    },
    {
      "key": "lab",
      "name": "研究室",
      "ico": "🧪",
      "cost": 200,
      "max": 4
    },
    {
      "key": "dome",
      "name": "球幕厅",
      "ico": "🌐",
      "cost": 230,
      "max": 3
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "optics",
      "name": "光学镜组",
      "ico": "💠",
      "cost": 440,
      "desc": "观测数据提升",
      "yield": 0.12
    },
    {
      "key": "ccd",
      "name": "CCD 成像",
      "ico": "📷",
      "cost": 660,
      "desc": "星图产量提升",
      "req": "optics",
      "yield": 0.18
    },
    {
      "key": "ai",
      "name": "AI 识星",
      "ico": "🤖",
      "cost": 880,
      "desc": "论文产量提升",
      "req": "ccd",
      "yield": 0.2
    },
    {
      "key": "famous",
      "name": "网红天文台",
      "ico": "🌟",
      "cost": 1160,
      "desc": "门票售价提升",
      "req": "ai",
      "price": {
        "ticket": 1.28
      }
    }
  ],
  "quota": {
    "base": 255,
    "grow": 70,
    "bonus": 110,
    "boss": 560
  },
  "maxWorkers": 3,
  "hireCost": 260,
  "workerWage": 42,
  "spoilRes": "ticket",
  "hazards": 3,
  "hazardColor": "#b8c8cc",
  "decorCount": 16,
  "decorModels": [
    "rock",
    "lamp",
    "tree",
    "sign"
  ],
  "decorColors": [
    "#4a4a66",
    "#c4b5fd",
    "#1f7a43",
    "#6366f1"
  ],
  "bonusModel": "star",
  "bonusRes": "data",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "山顶小观测台"
    },
    {
      "p": 2,
      "day": 4,
      "name": "业余天文社"
    },
    {
      "p": 3,
      "day": 8,
      "name": "城市天文台",
      "research": "ccd",
      "desc": "CCD 成像落地"
    },
    {
      "p": 4,
      "day": 11,
      "name": "天文科普中心",
      "research": "famous",
      "desc": "网红品牌落地"
    }
  ],
  "events": [
    {
      "text": "流星雨观测夜，门票售价 +34%",
      "priceMul": {
        "ticket": 1.34
      }
    },
    {
      "text": "科研基金拨款 +¥175",
      "cash": 175
    },
    {
      "text": "设备校准，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "天文节爆满，门票售价 +48%",
      "priceMul": {
        "ticket": 1.48
      }
    },
    {
      "text": "科普赞助收入 +¥130",
      "cash": 130
    },
    {
      "text": "台站维护支出 −¥120",
      "cash": -120
    }
  ],
  "title": "天文台大亨 3D",
  "achievements": [
    {"key": "first", "name": "首次观测", "ico": "🔭", "desc": "累计产出 10 份", "test": function (s, g) { return s.totalProduced>=10; }},
    {"key": "seller", "name": "科普能手", "ico": "🎟️", "desc": "累计售出 20 单", "test": function (s, g) { return s.totalSold>=20; }},
    {"key": "rich", "name": "日营收破600", "ico": "💰", "desc": "单日营收 ≥600", "test": function (s, g) { return s.maxDayRev>=600; }},
    {"key": "tech", "name": "研发全开", "ico": "🔬", "desc": "完成全部 4 项研发", "test": function (s, g) { return Object.keys(s.research).length>=4; }},
    {"key": "staff", "name": "研究员满员", "ico": "👷", "desc": "雇佣 3 名员工", "test": function (s, g) { return s.workers>=3; }},
    {"key": "fame", "name": "口碑大师", "ico": "⭐", "desc": "口碑达到 90", "test": function (s, g) { return g.rep>=90; }},
    {"key": "brand", "name": "科普中心", "ico": "🏆", "desc": "进入阶段 4", "test": function (s, g) { return s.phase>=4; }},
    {"key": "boss", "name": "天文帝国", "ico": "👑", "desc": "第 12 天达成终局配额", "test": function (s, g) { return s.day>=12&&s.today.rev>=s.quota; }}
  ]
});
})();
