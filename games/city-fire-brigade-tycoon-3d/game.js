(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "city-fire-brigade-tycoon-3d",
  "title": "城市消防局大亨 3D",
  "seed": 58109,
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
  "bonusRes": "foam",
  "spoilRes": "dispatch",
  "hazardColor": "#facc15",
  "ground": "#3a2c30",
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
      "key": "pump",
      "name": "消防泵配件",
      "ico": "⚙️",
      "base": 7
    },
    {
      "key": "foam",
      "name": "灭火泡沫液",
      "ico": "🧪",
      "base": 6
    },
    {
      "key": "suit",
      "name": "防火战斗服",
      "ico": "🥽",
      "base": 8
    },
    {
      "key": "water",
      "name": "高压水源",
      "ico": "💧",
      "base": 6
    },
    {
      "key": "radio",
      "name": "指挥电台",
      "ico": "📻",
      "base": 9
    },
    {
      "key": "med",
      "name": "急救医疗包",
      "ico": "🩹",
      "base": 7
    },
    {
      "key": "dispatch",
      "name": "出勤调度单",
      "ico": "📋",
      "base": 0,
      "buy": false
    },
    {
      "key": "rescued",
      "name": "被困人员转移",
      "ico": "🛟",
      "base": 0,
      "buy": false
    },
    {
      "key": "extinguish",
      "name": "火场扑救服务",
      "ico": "🧯",
      "base": 185,
      "sell": true
    },
    {
      "key": "inspect",
      "name": "防火巡检认证",
      "ico": "✅",
      "base": 220,
      "sell": true
    },
    {
      "key": "emergency",
      "name": "特种应急救援",
      "ico": "🚨",
      "base": 270,
      "sell": true
    }
  ],
  "startInv": {
    "pump": 26,
    "foam": 22,
    "suit": 20,
    "water": 20,
    "radio": 18,
    "med": 16
  },
  "stations": [
    {
      "key": "alarm",
      "name": "接警调度台",
      "model": "sign",
      "x": -9,
      "z": -9,
      "color": "#f87171",
      "s": 1.25,
      "cd": 2.2,
      "equip": "alarm",
      "score": 9,
      "in": {
        "radio": 1,
        "water": 1
      },
      "out": {
        "dispatch": 2
      }
    },
    {
      "key": "engine",
      "name": "消防车出动",
      "model": "car",
      "x": -2,
      "z": -10,
      "color": "#ef4444",
      "s": 1.3,
      "cd": 2.4,
      "equip": "engine",
      "score": 11,
      "in": {
        "dispatch": 1,
        "pump": 1
      },
      "out": {
        "rescued": 2
      }
    },
    {
      "key": "hose",
      "name": "高压水枪灭火",
      "model": "machine",
      "x": 5,
      "z": -9,
      "color": "#60a5fa",
      "s": 1.25,
      "cd": 2.5,
      "equip": "hose",
      "score": 13,
      "in": {
        "rescued": 1,
        "foam": 1
      },
      "out": {
        "extinguish": 2
      }
    },
    {
      "key": "rescue",
      "name": "搜救破拆作业",
      "model": "robot",
      "x": 10,
      "z": -4,
      "color": "#fbbf24",
      "s": 1.2,
      "cd": 2.6,
      "equip": "rescue",
      "score": 14,
      "in": {
        "rescued": 1,
        "suit": 1
      },
      "out": {
        "extinguish": 1,
        "rescued": 1
      },
      "reqResearch": "rescue"
    },
    {
      "key": "medical",
      "name": "现场急救转运",
      "model": "bed",
      "x": 10,
      "z": 4,
      "color": "#86efac",
      "s": 1.2,
      "cd": 2.7,
      "equip": "medical",
      "score": 15,
      "in": {
        "rescued": 1,
        "med": 1
      },
      "out": {
        "inspect": 2
      },
      "reqResearch": "medical"
    },
    {
      "key": "audit",
      "name": "防火巡检复核",
      "model": "counter",
      "x": 3,
      "z": 10,
      "color": "#fde68a",
      "s": 1.3,
      "cd": 2.9,
      "equip": "audit",
      "score": 18,
      "in": {
        "extinguish": 1,
        "radio": 1
      },
      "out": {
        "inspect": 2
      },
      "reqResearch": "smart"
    },
    {
      "key": "command",
      "name": "特勤应急指挥",
      "model": "chest",
      "x": -5,
      "z": 9,
      "color": "#c084fc",
      "s": 1.25,
      "cd": 3.1,
      "equip": "command",
      "score": 20,
      "in": {
        "inspect": 1,
        "extinguish": 1
      },
      "out": {
        "emergency": 2
      },
      "reqResearch": "elite"
    }
  ],
  "equipList": [
    {
      "key": "alarm",
      "name": "智能接警平台",
      "ico": "📞",
      "cost": 210,
      "max": 4
    },
    {
      "key": "engine",
      "name": "大功率水罐消防车",
      "ico": "🚒",
      "cost": 260,
      "max": 4
    },
    {
      "key": "hose",
      "name": "压缩空气泡沫系统",
      "ico": "🚿",
      "cost": 310,
      "max": 4
    },
    {
      "key": "rescue",
      "name": "液压破拆工具组",
      "ico": "🛠️",
      "cost": 360,
      "max": 4
    },
    {
      "key": "medical",
      "name": "负压救护车",
      "ico": "🚑",
      "cost": 420,
      "max": 4
    },
    {
      "key": "audit",
      "name": "隐患排查溯源系统",
      "ico": "🔍",
      "cost": 480,
      "max": 4
    },
    {
      "key": "command",
      "name": "城市应急联动指挥车",
      "ico": "🚨",
      "cost": 550,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "rescue",
      "name": "高层搜救战术",
      "ico": "🪜",
      "cost": 380,
      "desc": "解锁搜救破拆作业"
    },
    {
      "key": "medical",
      "name": "院前急救体系",
      "ico": "💉",
      "cost": 520,
      "desc": "解锁现场急救转运",
      "req": "rescue",
      "price": {
        "inspect": 1.15
      }
    },
    {
      "key": "smart",
      "name": "智慧消防物联网",
      "ico": "📡",
      "cost": 660,
      "desc": "解锁防火巡检复核",
      "req": "medical",
      "yield": 0.12
    },
    {
      "key": "elite",
      "name": "城市特种救援大队",
      "ico": "🏆",
      "cost": 890,
      "desc": "解锁特种应急救援",
      "req": "smart",
      "price": {
        "emergency": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区志愿消防点"
    },
    {
      "p": 2,
      "day": 4,
      "name": "标准消防中队"
    },
    {
      "p": 3,
      "day": 8,
      "name": "现代化消防救援站",
      "research": "smart"
    },
    {
      "p": 4,
      "day": 11,
      "name": "城市应急联动中心",
      "research": "elite",
      "desc": "特种救援全开"
    }
  ],
  "events": [
    {
      "text": "干燥大风预警，扑救服务 +40%",
      "priceMul": {
        "extinguish": 1.4
      }
    },
    {
      "text": "市级消防装备补贴 +¥250",
      "cash": 250
    },
    {
      "text": "连续出警，指战员疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "消防安全宣传月，巡检认证 +45%",
      "priceMul": {
        "inspect": 1.45
      }
    },
    {
      "text": "公益演练经费返点 +¥170",
      "cash": 170
    },
    {
      "text": "装备维保支出 −¥140",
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
    "ground": "#3a2c30",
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
