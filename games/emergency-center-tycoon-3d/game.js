(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "emergency-center-tycoon-3d",
  "name": "急救中心大亨 3D",
  "en": "Emergency Center Tycoon 3D",
  "icon": "🚑",
  "seed": 90211,
  "world": {
    "mode": "third",
    "ground": "#1c2c38",
    "playerColor": "#f87171",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "急救中心大亨 3D",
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
  "desc": "第二视角亲手经营立体急救中心：接警调度、分诊检查、抢救处置、住院观察、康复出院，12 天把小急救站做成全城信赖的急救枢纽。",
  "ov": "你是急救中心站长。摄像机随你在第二视角立体急救中心移动，走到各工位按 E 逐步推进：接警→分诊→检查→抢救→住院→康复出院，再到右侧面板采购求救线索、出售成功救治与康复礼包、升级工位、研发智能分诊与远程医疗、招募医护。每天病情与出勤预算都在变化，达成营收配额，12 天做成急救枢纽！",
  "res": [
    {
      "key": "call",
      "name": "求救线索",
      "ico": "📞",
      "base": 16
    },
    {
      "key": "triage",
      "name": "分诊记录",
      "ico": "📋",
      "base": 0,
      "buy": false
    },
    {
      "key": "check",
      "name": "检查报告",
      "ico": "🔬",
      "base": 0,
      "buy": false
    },
    {
      "key": "treat",
      "name": "急救处置",
      "ico": "💉",
      "base": 0,
      "buy": false
    },
    {
      "key": "ward",
      "name": "住院观察",
      "ico": "🛏️",
      "base": 0,
      "buy": false
    },
    {
      "key": "rescue",
      "name": "成功救治",
      "ico": "🚑",
      "base": 260,
      "sell": true
    },
    {
      "key": "healthpack",
      "name": "康复礼包",
      "ico": "🎁",
      "base": 200,
      "sell": true
    }
  ],
  "startInv": {
    "call": 20
  },
  "stations": [
    {
      "key": "dispatch",
      "name": "调度台",
      "model": "table",
      "x": -9,
      "z": -9,
      "color": "#f87171",
      "s": 1.25,
      "in": {
        "call": 2
      },
      "out": {
        "triage": 3
      },
      "cd": 2.4,
      "equip": "dispatch",
      "score": 9
    },
    {
      "key": "triage",
      "name": "分诊台",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "triage": 3
      },
      "out": {
        "check": 3
      },
      "cd": 2.6,
      "equip": "triage",
      "score": 12
    },
    {
      "key": "lab",
      "name": "检验科",
      "model": "counter",
      "x": 5,
      "z": -9,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "check": 3
      },
      "out": {
        "treat": 3
      },
      "cd": 2.7,
      "equip": "lab",
      "score": 14
    },
    {
      "key": "er",
      "name": "抢救室",
      "model": "bed",
      "x": 10,
      "z": -4,
      "color": "#c084fc",
      "s": 1.35,
      "in": {
        "treat": 3
      },
      "out": {
        "ward": 3
      },
      "cd": 2.7,
      "equip": "er",
      "score": 14
    },
    {
      "key": "ward",
      "name": "住院部",
      "model": "building",
      "x": 10,
      "z": 4,
      "color": "#60a5fa",
      "s": 1.3,
      "in": {
        "ward": 3
      },
      "out": {
        "rescue": 3
      },
      "cd": 3,
      "equip": "ward",
      "score": 16
    },
    {
      "key": "rehab",
      "name": "康复部",
      "model": "cashier",
      "x": 2,
      "z": 8,
      "color": "#fb923c",
      "s": 1.3,
      "in": {
        "rescue": 2
      },
      "out": {
        "healthpack": 3
      },
      "cd": 3,
      "equip": "rehab",
      "score": 16,
      "reqResearch": "rehab"
    }
  ],
  "equipList": [
    {
      "key": "dispatch",
      "name": "调度台",
      "ico": "📞",
      "cost": 200,
      "max": 4
    },
    {
      "key": "triage",
      "name": "分诊台",
      "ico": "📋",
      "cost": 260,
      "max": 4
    },
    {
      "key": "lab",
      "name": "检验科",
      "ico": "🔬",
      "cost": 340,
      "max": 4
    },
    {
      "key": "er",
      "name": "抢救室",
      "ico": "💉",
      "cost": 400,
      "max": 4
    },
    {
      "key": "ward",
      "name": "住院部",
      "ico": "🛏️",
      "cost": 460,
      "max": 4
    },
    {
      "key": "rehab",
      "name": "康复部",
      "ico": "🎁",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "smart",
      "name": "智能分诊",
      "ico": "📊",
      "cost": 420,
      "desc": "全线处置效率提升",
      "yield": 0.12
    },
    {
      "key": "imaging",
      "name": "影像诊断",
      "ico": "🖥️",
      "cost": 650,
      "desc": "处置效率提升",
      "req": "smart",
      "yield": 0.14
    },
    {
      "key": "rehab",
      "name": "康复体系",
      "ico": "🏅",
      "cost": 880,
      "desc": "解锁康复部",
      "req": "imaging"
    },
    {
      "key": "telemed",
      "name": "远程医疗",
      "ico": "🤖",
      "cost": 1100,
      "desc": "救治与礼包售价提升",
      "req": "rehab",
      "price": {
        "rescue": 1.25,
        "healthpack": 1.3
      }
    }
  ],
  "spoilRes": "triage",
  "hazardColor": "#9fb3c8",
  "decorModels": [
    "sign",
    "lamp",
    "crate",
    "barrel"
  ],
  "decorColors": [
    "#3b4a5a",
    "#4a5c6f",
    "#2e3a48",
    "#5a4a3a"
  ],
  "bonusRes": "call",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区急救站"
    },
    {
      "p": 2,
      "day": 4,
      "name": "城市急救中心"
    },
    {
      "p": 3,
      "day": 8,
      "name": "区域急救枢纽",
      "research": "imaging"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城急救地标",
      "research": "telemed",
      "desc": "生命守护"
    }
  ],
  "events": [
    {
      "text": " 急救高峰，救治补贴 +30%",
      "priceMul": {
        "rescue": 1.3
      }
    },
    {
      "text": " 卫生专项拨款 +¥240",
      "cash": 240
    },
    {
      "text": " 连续出勤，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": " 康复礼包热销，售价 +45%",
      "priceMul": {
        "healthpack": 1.45
      }
    },
    {
      "text": " 社会捐赠 +¥160",
      "cash": 160
    },
    {
      "text": " 耗材采购涨价，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首诊告捷",
      "ico": "🚑",
      "desc": "累计完成 10 次处置",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "救治标杆",
      "ico": "💰",
      "desc": "累计出院 20 单",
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
      "name": "医学先锋",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "医护满员",
      "ico": "👷",
      "desc": "招募 3 名医护",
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
      "name": "急救大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
