(function () {
  'use strict';
  /* 眼镜店大亨 —— 真 WebGL 3D 深度经营：实物资源链 + 市场波动 + 前置研发 + 疲劳事故 + 成就终局 */
  window.__TYCOON = new Tycoon3D(
{
  "id": "optician-sim",
  "title": "眼镜店大亨",
  "seed": 4909,
  "world": {
    "mode": "first",
    "ground": "#252f3d",
    "playerColor": "#7dd3fc",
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
    "rent": 165,
    "rep": 50
  },
  "res": [
    {
      "key": "frame",
      "name": "镜框胚料",
      "ico": "🖼️",
      "base": 9
    },
    {
      "key": "lens",
      "name": "光学镜片",
      "ico": "🔍",
      "base": 11
    },
    {
      "key": "coat",
      "name": "镀膜药水",
      "ico": "💧",
      "base": 8
    },
    {
      "key": "case",
      "name": "镜盒配件",
      "ico": "📦",
      "base": 7
    },
    {
      "key": "rx",
      "name": "验光处方",
      "ico": "📋",
      "base": 0,
      "buy": false
    },
    {
      "key": "cutlens",
      "name": "定制镜片",
      "ico": "⚙️",
      "base": 0,
      "buy": false
    },
    {
      "key": "basic",
      "name": "基础配镜",
      "ico": "👓",
      "base": 52,
      "sell": true
    },
    {
      "key": "progress",
      "name": "渐进多焦点",
      "ico": "🔭",
      "base": 110,
      "sell": true
    },
    {
      "key": "pro",
      "name": "夜间驾驶镜",
      "ico": "🌙",
      "base": 180,
      "sell": true
    }
  ],
  "startInv": {
    "frame": 10,
    "lens": 8,
    "coat": 6,
    "case": 8
  },
  "stations": [
    {
      "key": "desk",
      "name": "接待验光",
      "model": "counter",
      "x": -8,
      "z": -8,
      "color": "#7dd3fc",
      "s": 1.25,
      "solid": true,
      "in": {
        "frame": 1
      },
      "out": {
        "rx": 2
      },
      "cd": 2.1,
      "equip": "desk",
      "score": 7
    },
    {
      "key": "select",
      "name": "选框定片",
      "model": "shelf",
      "x": -3,
      "z": -10,
      "color": "#a3e635",
      "s": 1.25,
      "solid": true,
      "in": {
        "rx": 2,
        "case": 1
      },
      "out": {
        "cutlens": 2
      },
      "cd": 2.3,
      "equip": "select",
      "score": 9
    },
    {
      "key": "grind",
      "name": "镜片加工",
      "model": "machine",
      "x": 3,
      "z": -10,
      "color": "#38bdf8",
      "s": 1.25,
      "solid": true,
      "in": {
        "cutlens": 2,
        "lens": 1
      },
      "out": {
        "basic": 2
      },
      "cd": 2.4,
      "equip": "grind",
      "score": 12
    },
    {
      "key": "progress",
      "name": "渐进片工坊",
      "model": "sink",
      "x": 8,
      "z": -6,
      "color": "#818cf8",
      "s": 1.25,
      "solid": true,
      "in": {
        "cutlens": 2,
        "coat": 1
      },
      "out": {
        "progress": 2
      },
      "cd": 2.6,
      "equip": "progress",
      "score": 16,
      "reqResearch": "progress"
    },
    {
      "key": "pro",
      "name": "夜间驾驶镜",
      "model": "star",
      "x": 0,
      "z": -14,
      "color": "#fbbf24",
      "s": 1.3,
      "solid": true,
      "in": {
        "basic": 2,
        "progress": 1,
        "coat": 1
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
      "name": "综合验光仪",
      "ico": "🔍",
      "cost": 165,
      "max": 4
    },
    {
      "key": "select",
      "name": "镜框陈列墙",
      "ico": "🖼️",
      "cost": 185,
      "max": 4
    },
    {
      "key": "grind",
      "name": "自动磨片机",
      "ico": "⚙️",
      "cost": 220,
      "max": 4
    },
    {
      "key": "progress",
      "name": "渐进片生产线",
      "ico": "🔭",
      "cost": 260,
      "max": 4
    },
    {
      "key": "pro",
      "name": "功能镀膜舱",
      "ico": "🌙",
      "cost": 300,
      "max": 4
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "crm",
      "name": "视光档案系统",
      "ico": "💻",
      "cost": 430,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    {
      "key": "progress",
      "name": "渐进多焦点工艺",
      "ico": "🔭",
      "cost": 630,
      "desc": "解锁渐进片工坊，渐进片售价 ×1.2",
      "req": "crm",
      "price": {
        "progress": 1.2
      }
    },
    {
      "key": "coat",
      "name": "防蓝光镀膜",
      "ico": "💧",
      "cost": 830,
      "desc": "基础配镜售价 ×1.25",
      "req": "progress",
      "price": {
        "basic": 1.25
      }
    },
    {
      "key": "pro",
      "name": "夜间驾驶镜片",
      "ico": "🌙",
      "cost": 1090,
      "desc": "解锁夜间驾驶镜，功能镜售价 ×1.3",
      "req": "coat",
      "price": {
        "pro": 1.3
      }
    },
    {
      "key": "brand",
      "name": "全城信赖配镜名店",
      "ico": "🏅",
      "cost": 1450,
      "desc": "全工序产量 +20%",
      "req": "pro",
      "yield": 0.2
    }
  ],
  "quota": {
    "base": 250,
    "grow": 65,
    "bonus": 112,
    "boss": 525
  },
  "maxWorkers": 3,
  "hireCost": 270,
  "workerWage": 45,
  "spoilRes": "progress",
  "hazards": 2,
  "hazardColor": "#fbbf24",
  "decorCount": 16,
  "decorModels": [
    "shelf",
    "lamp",
    "sign",
    "chair"
  ],
  "decorColors": [
    "#7dd3fc",
    "#f4c95d",
    "#a3e635",
    "#818cf8"
  ],
  "bonusModel": "coin",
  "bonusRes": "lens",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "商业街小眼镜店"
    },
    {
      "p": 2,
      "day": 4,
      "name": "标准验光店"
    },
    {
      "p": 3,
      "day": 8,
      "name": "功能镜片中心",
      "research": "coat"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城配镜名店",
      "research": "brand",
      "desc": "校园视力筛查筹备"
    }
  ],
  "events": [
    {
      "text": "开学季配镜高峰，基础配镜溢价 +35%",
      "priceMul": {
        "basic": 1.35
      }
    },
    {
      "text": "镜片原厂让利，抓紧囤货"
    },
    {
      "text": "校园筛查预付款 +¥175",
      "cash": 175
    },
    {
      "text": "磨片机过热停机，疲劳 +18",
      "fatigue": 18
    },
    {
      "text": "长途驾驶季，夜间镜片售价 +30%",
      "priceMul": {
        "pro": 1.3
      }
    },
    {
      "text": "老客复购推荐 +¥140",
      "cash": 140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "第一副眼镜",
      "ico": "📦",
      "desc": "累计产出 10 件",
      "test": function (s) { return s.totalProduced >= 10; }
    },
    {
      "key": "seller",
      "name": "配镜能手",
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
      "name": "视光全研发",
      "ico": "🔬",
      "desc": "完成全部 5 项研发",
      "test": function (s) { return Object.keys(s.research).length >= 5; }
    },
    {
      "key": "staff",
      "name": "验光师满员",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function (s) { return s.workers >= 3; }
    },
    {
      "key": "fame",
      "name": "专业口碑",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep >= 90; }
    },
    {
      "key": "brand",
      "name": "配镜名店",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s) { return s.phase >= 4; }
    },
    {
      "key": "boss",
      "name": "校园筛查",
      "ico": "🏆",
      "desc": "第 12 天达成终局配额",
      "test": function (s) { return s.day >= 12 && s.today.rev >= s.quota; }
    }
  ],
  "_resMap": {
    "frame": {
      "key": "frame",
      "name": "镜框胚料",
      "ico": "🖼️",
      "base": 9
    },
    "lens": {
      "key": "lens",
      "name": "光学镜片",
      "ico": "🔍",
      "base": 11
    },
    "coat": {
      "key": "coat",
      "name": "镀膜药水",
      "ico": "💧",
      "base": 8
    },
    "case": {
      "key": "case",
      "name": "镜盒配件",
      "ico": "📦",
      "base": 7
    },
    "rx": {
      "key": "rx",
      "name": "验光处方",
      "ico": "📋",
      "base": 0,
      "buy": false
    },
    "cutlens": {
      "key": "cutlens",
      "name": "定制镜片",
      "ico": "⚙️",
      "base": 0,
      "buy": false
    },
    "basic": {
      "key": "basic",
      "name": "基础配镜",
      "ico": "👓",
      "base": 52,
      "sell": true
    },
    "progress": {
      "key": "progress",
      "name": "渐进多焦点",
      "ico": "🔭",
      "base": 110,
      "sell": true
    },
    "pro": {
      "key": "pro",
      "name": "夜间驾驶镜",
      "ico": "🌙",
      "base": 180,
      "sell": true
    }
  },
  "_equipMap": {
    "desk": {
      "key": "desk",
      "name": "综合验光仪",
      "ico": "🔍",
      "cost": 165,
      "max": 4
    },
    "select": {
      "key": "select",
      "name": "镜框陈列墙",
      "ico": "🖼️",
      "cost": 185,
      "max": 4
    },
    "grind": {
      "key": "grind",
      "name": "自动磨片机",
      "ico": "⚙️",
      "cost": 220,
      "max": 4
    },
    "progress": {
      "key": "progress",
      "name": "渐进片生产线",
      "ico": "🔭",
      "cost": 260,
      "max": 4
    },
    "pro": {
      "key": "pro",
      "name": "功能镀膜舱",
      "ico": "🌙",
      "cost": 300,
      "max": 4
    }
  },
  "_researchMap": {
    "crm": {
      "key": "crm",
      "name": "视光档案系统",
      "ico": "💻",
      "cost": 430,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    "progress": {
      "key": "progress",
      "name": "渐进多焦点工艺",
      "ico": "🔭",
      "cost": 630,
      "desc": "解锁渐进片工坊，渐进片售价 ×1.2",
      "req": "crm",
      "price": {
        "progress": 1.2
      }
    },
    "coat": {
      "key": "coat",
      "name": "防蓝光镀膜",
      "ico": "💧",
      "cost": 830,
      "desc": "基础配镜售价 ×1.25",
      "req": "progress",
      "price": {
        "basic": 1.25
      }
    },
    "pro": {
      "key": "pro",
      "name": "夜间驾驶镜片",
      "ico": "🌙",
      "cost": 1090,
      "desc": "解锁夜间驾驶镜，功能镜售价 ×1.3",
      "req": "coat",
      "price": {
        "pro": 1.3
      }
    },
    "brand": {
      "key": "brand",
      "name": "全城信赖配镜名店",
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
