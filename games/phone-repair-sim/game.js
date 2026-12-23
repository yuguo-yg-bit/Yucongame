(function () {
  'use strict';
  /* 手机维修铺大亨 —— 真 WebGL 3D 深度经营：实物资源链 + 市场波动 + 前置研发 + 疲劳事故 + 成就终局 */
  window.__TYCOON = new Tycoon3D(
{
  "id": "phone-repair-sim",
  "title": "手机维修铺大亨",
  "seed": 4404,
  "world": {
    "mode": "third",
    "ground": "#222b38",
    "playerColor": "#38bdf8",
    "size": 20,
    "start": [
      0,
      15
    ],
    "camDist": 6.4,
    "fogStart": 30,
    "fogEnd": 92
  },
  "sim": {
    "days": 12,
    "dayLength": 68,
    "cash": 2300,
    "rent": 170,
    "rep": 50
  },
  "res": [
    {
      "key": "screen",
      "name": "屏幕总成",
      "ico": "🖥️",
      "base": 12
    },
    {
      "key": "battery",
      "name": "电池电芯",
      "ico": "🔋",
      "base": 9
    },
    {
      "key": "chip",
      "name": "主板元件",
      "ico": "🔩",
      "base": 13
    },
    {
      "key": "seal",
      "name": "防水胶圈",
      "ico": "💧",
      "base": 7
    },
    {
      "key": "ticket",
      "name": "维修工单",
      "ico": "🧾",
      "base": 0,
      "buy": false
    },
    {
      "key": "diag",
      "name": "检测报告",
      "ico": "🔍",
      "base": 0,
      "buy": false
    },
    {
      "key": "swap",
      "name": "换屏换电",
      "ico": "📱",
      "base": 55,
      "sell": true
    },
    {
      "key": "board",
      "name": "主板精修",
      "ico": "🛠️",
      "base": 115,
      "sell": true
    },
    {
      "key": "pro",
      "name": "官方授权修",
      "ico": "🛡️",
      "base": 185,
      "sell": true
    }
  ],
  "startInv": {
    "screen": 8,
    "battery": 10,
    "chip": 5,
    "seal": 6
  },
  "stations": [
    {
      "key": "intake",
      "name": "接机登记",
      "model": "counter",
      "x": -8,
      "z": -8,
      "color": "#38bdf8",
      "s": 1.25,
      "solid": true,
      "in": {
        "screen": 1
      },
      "out": {
        "ticket": 2
      },
      "cd": 2.1,
      "equip": "desk",
      "score": 7
    },
    {
      "key": "scan",
      "name": "仪器检测",
      "model": "machine",
      "x": -3,
      "z": -10,
      "color": "#a3e635",
      "s": 1.25,
      "solid": true,
      "in": {
        "ticket": 2,
        "battery": 1
      },
      "out": {
        "diag": 2
      },
      "cd": 2.3,
      "equip": "scan",
      "score": 9
    },
    {
      "key": "swap",
      "name": "换件工位",
      "model": "sink",
      "x": 3,
      "z": -10,
      "color": "#f4c95d",
      "s": 1.25,
      "solid": true,
      "in": {
        "diag": 2,
        "seal": 1
      },
      "out": {
        "swap": 2
      },
      "cd": 2.4,
      "equip": "bench",
      "score": 12
    },
    {
      "key": "board",
      "name": "主板精修台",
      "model": "crate",
      "x": 8,
      "z": -6,
      "color": "#f87171",
      "s": 1.25,
      "solid": true,
      "in": {
        "diag": 2,
        "chip": 1
      },
      "out": {
        "board": 2
      },
      "cd": 2.6,
      "equip": "board",
      "score": 16,
      "reqResearch": "board"
    },
    {
      "key": "pro",
      "name": "授权服务中心",
      "model": "building",
      "x": 0,
      "z": -14,
      "color": "#818cf8",
      "s": 1.3,
      "solid": true,
      "in": {
        "swap": 2,
        "board": 1,
        "seal": 1
      },
      "out": {
        "pro": 2
      },
      "cd": 3.0,
      "equip": "pro",
      "score": 22,
      "reqResearch": "pro"
    }
  ],
  "equipList": [
    {
      "key": "desk",
      "name": "接机前台",
      "ico": "🧾",
      "cost": 160,
      "max": 4
    },
    {
      "key": "scan",
      "name": "检测仪器",
      "ico": "🔍",
      "cost": 190,
      "max": 4
    },
    {
      "key": "bench",
      "name": "恒温焊台",
      "ico": "🛠️",
      "cost": 220,
      "max": 4
    },
    {
      "key": "board",
      "name": "显微维修台",
      "ico": "🔬",
      "cost": 265,
      "max": 4
    },
    {
      "key": "pro",
      "name": "无尘授权间",
      "ico": "🛡️",
      "cost": 305,
      "max": 4
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "crm",
      "name": "工单管理系统",
      "ico": "💻",
      "cost": 430,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    {
      "key": "board",
      "name": "主板级维修",
      "ico": "🔬",
      "cost": 630,
      "desc": "解锁主板精修台，主板售价 ×1.2",
      "req": "crm",
      "price": {
        "board": 1.2
      }
    },
    {
      "key": "fast",
      "name": "快修电池仓",
      "ico": "⚡",
      "cost": 830,
      "desc": "换屏换电售价 ×1.25",
      "req": "board",
      "price": {
        "swap": 1.25
      }
    },
    {
      "key": "pro",
      "name": "官方授权资质",
      "ico": "🛡️",
      "cost": 1090,
      "desc": "解锁授权服务中心，授权修售价 ×1.3",
      "req": "fast",
      "price": {
        "pro": 1.3
      }
    },
    {
      "key": "lab",
      "name": "数据恢复实验室",
      "ico": "🏅",
      "cost": 1450,
      "desc": "全工序产量 +20%",
      "req": "pro",
      "yield": 0.2
    }
  ],
  "quota": {
    "base": 255,
    "grow": 66,
    "bonus": 115,
    "boss": 530
  },
  "maxWorkers": 3,
  "hireCost": 275,
  "workerWage": 46,
  "spoilRes": "board",
  "hazards": 3,
  "hazardColor": "#f87171",
  "decorCount": 16,
  "decorModels": [
    "crate",
    "lamp",
    "sign",
    "machine"
  ],
  "decorColors": [
    "#38bdf8",
    "#f4c95d",
    "#64748b",
    "#a3e635"
  ],
  "bonusModel": "coin",
  "bonusRes": "screen",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "数码街小铺"
    },
    {
      "p": 2,
      "day": 4,
      "name": "快修专营店"
    },
    {
      "p": 3,
      "day": 8,
      "name": "主板精修中心",
      "research": "fast"
    },
    {
      "p": 4,
      "day": 11,
      "name": "官方授权名店",
      "research": "lab",
      "desc": "企业批量换屏大单筹备"
    }
  ],
  "events": [
    {
      "text": "新机发布后换屏潮，换屏换电溢价 +35%",
      "priceMul": {
        "swap": 1.35
      }
    },
    {
      "text": "屏幕总成到货价回落，抓紧囤货"
    },
    {
      "text": "企业维保合同预付款 +¥175",
      "cash": 175
    },
    {
      "text": "静电击穿事故，疲劳 +18",
      "fatigue": 18
    },
    {
      "text": "主板故障高发季，精修售价 +30%",
      "priceMul": {
        "board": 1.3
      }
    },
    {
      "text": "老客户好评返单 +¥140",
      "cash": 140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "第一台修复",
      "ico": "📦",
      "desc": "累计产出 10 件",
      "test": function (s) { return s.totalProduced >= 10; }
    },
    {
      "key": "seller",
      "name": "维修能手",
      "ico": "💰",
      "desc": "累计交付 20 单",
      "test": function (s) { return s.totalSold >= 20; }
    },
    {
      "key": "rich",
      "name": "日营收破650",
      "ico": "🤑",
      "desc": "单日营收 ≥650",
      "test": function (s) { return s.maxDayRev >= 650; }
    },
    {
      "key": "tech",
      "name": "维修全研发",
      "ico": "🔬",
      "desc": "完成全部 5 项研发",
      "test": function (s) { return Object.keys(s.research).length >= 5; }
    },
    {
      "key": "staff",
      "name": "技师满员",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function (s) { return s.workers >= 3; }
    },
    {
      "key": "fame",
      "name": "匠心口碑",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep >= 90; }
    },
    {
      "key": "brand",
      "name": "信赖名店",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s) { return s.phase >= 4; }
    },
    {
      "key": "boss",
      "name": "企业大单",
      "ico": "🏆",
      "desc": "第 12 天达成终局配额",
      "test": function (s) { return s.day >= 12 && s.today.rev >= s.quota; }
    }
  ],
  "_resMap": {
    "screen": {
      "key": "screen",
      "name": "屏幕总成",
      "ico": "🖥️",
      "base": 12
    },
    "battery": {
      "key": "battery",
      "name": "电池电芯",
      "ico": "🔋",
      "base": 9
    },
    "chip": {
      "key": "chip",
      "name": "主板元件",
      "ico": "🔩",
      "base": 13
    },
    "seal": {
      "key": "seal",
      "name": "防水胶圈",
      "ico": "💧",
      "base": 7
    },
    "ticket": {
      "key": "ticket",
      "name": "维修工单",
      "ico": "🧾",
      "base": 0,
      "buy": false
    },
    "diag": {
      "key": "diag",
      "name": "检测报告",
      "ico": "🔍",
      "base": 0,
      "buy": false
    },
    "swap": {
      "key": "swap",
      "name": "换屏换电",
      "ico": "📱",
      "base": 55,
      "sell": true
    },
    "board": {
      "key": "board",
      "name": "主板精修",
      "ico": "🛠️",
      "base": 115,
      "sell": true
    },
    "pro": {
      "key": "pro",
      "name": "官方授权修",
      "ico": "🛡️",
      "base": 185,
      "sell": true
    }
  },
  "_equipMap": {
    "desk": {
      "key": "desk",
      "name": "接机前台",
      "ico": "🧾",
      "cost": 160,
      "max": 4
    },
    "scan": {
      "key": "scan",
      "name": "检测仪器",
      "ico": "🔍",
      "cost": 190,
      "max": 4
    },
    "bench": {
      "key": "bench",
      "name": "恒温焊台",
      "ico": "🛠️",
      "cost": 220,
      "max": 4
    },
    "board": {
      "key": "board",
      "name": "显微维修台",
      "ico": "🔬",
      "cost": 265,
      "max": 4
    },
    "pro": {
      "key": "pro",
      "name": "无尘授权间",
      "ico": "🛡️",
      "cost": 305,
      "max": 4
    }
  },
  "_researchMap": {
    "crm": {
      "key": "crm",
      "name": "工单管理系统",
      "ico": "💻",
      "cost": 430,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    "board": {
      "key": "board",
      "name": "主板级维修",
      "ico": "🔬",
      "cost": 630,
      "desc": "解锁主板精修台，主板售价 ×1.2",
      "req": "crm",
      "price": {
        "board": 1.2
      }
    },
    "fast": {
      "key": "fast",
      "name": "快修电池仓",
      "ico": "⚡",
      "cost": 830,
      "desc": "换屏换电售价 ×1.25",
      "req": "board",
      "price": {
        "swap": 1.25
      }
    },
    "pro": {
      "key": "pro",
      "name": "官方授权资质",
      "ico": "🛡️",
      "cost": 1090,
      "desc": "解锁授权服务中心，授权修售价 ×1.3",
      "req": "fast",
      "price": {
        "pro": 1.3
      }
    },
    "lab": {
      "key": "lab",
      "name": "数据恢复实验室",
      "ico": "🏅",
      "cost": 1450,
      "desc": "全工序产量 +20%",
      "req": "pro",
      "yield": 0.2
    }
  }
}
  );
})();
