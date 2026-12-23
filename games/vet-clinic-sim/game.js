(function () {
  'use strict';
  /* 宠物医院大亨 —— 真 WebGL 3D 深度经营：实物资源链 + 市场波动 + 前置研发 + 疲劳事故 + 成就终局 */
  window.__TYCOON = new Tycoon3D(
{
  "id": "vet-clinic-sim",
  "title": "宠物医院大亨",
  "seed": 4707,
  "world": {
    "mode": "first",
    "ground": "#1f3b3a",
    "playerColor": "#34d399",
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
    "cash": 2400,
    "rent": 180,
    "rep": 50
  },
  "res": [
    {
      "key": "reagent",
      "name": "体检试剂",
      "ico": "🧪",
      "base": 9
    },
    {
      "key": "anesthesia",
      "name": "麻醉药剂",
      "ico": "💉",
      "base": 12
    },
    {
      "key": "kit",
      "name": "手术耗材",
      "ico": "🧰",
      "base": 11
    },
    {
      "key": "diet",
      "name": "处方营养",
      "ico": "🥣",
      "base": 8
    },
    {
      "key": "triage",
      "name": "分诊病历",
      "ico": "📋",
      "base": 0,
      "buy": false
    },
    {
      "key": "diag",
      "name": "化验报告",
      "ico": "🔬",
      "base": 0,
      "buy": false
    },
    {
      "key": "check",
      "name": "基础诊疗",
      "ico": "🩺",
      "base": 54,
      "sell": true
    },
    {
      "key": "surgery",
      "name": "外科手术",
      "ico": "⚕️",
      "base": 114,
      "sell": true
    },
    {
      "key": "icu",
      "name": "重症监护",
      "ico": "💚",
      "base": 184,
      "sell": true
    }
  ],
  "startInv": {
    "reagent": 10,
    "anesthesia": 5,
    "kit": 6,
    "diet": 8
  },
  "stations": [
    {
      "key": "desk",
      "name": "接诊分诊",
      "model": "counter",
      "x": -8,
      "z": -8,
      "color": "#34d399",
      "s": 1.25,
      "solid": true,
      "in": {
        "reagent": 1
      },
      "out": {
        "triage": 2
      },
      "cd": 2.1,
      "equip": "desk",
      "score": 7
    },
    {
      "key": "lab",
      "name": "化验诊断",
      "model": "machine",
      "x": -3,
      "z": -10,
      "color": "#38bdf8",
      "s": 1.25,
      "solid": true,
      "in": {
        "triage": 2,
        "diet": 1
      },
      "out": {
        "diag": 2
      },
      "cd": 2.3,
      "equip": "lab",
      "score": 9
    },
    {
      "key": "ward",
      "name": "基础诊疗",
      "model": "bed",
      "x": 3,
      "z": -10,
      "color": "#86efac",
      "s": 1.25,
      "solid": true,
      "in": {
        "diag": 2,
        "kit": 1
      },
      "out": {
        "check": 2
      },
      "cd": 2.4,
      "equip": "ward",
      "score": 12
    },
    {
      "key": "op",
      "name": "外科手术室",
      "model": "sink",
      "x": 8,
      "z": -6,
      "color": "#fb7185",
      "s": 1.25,
      "solid": true,
      "in": {
        "diag": 2,
        "anesthesia": 1
      },
      "out": {
        "surgery": 2
      },
      "cd": 2.6,
      "equip": "op",
      "score": 16,
      "reqResearch": "surgery"
    },
    {
      "key": "icu",
      "name": "重症监护中心",
      "model": "building",
      "x": 0,
      "z": -14,
      "color": "#a3e635",
      "s": 1.3,
      "solid": true,
      "in": {
        "check": 2,
        "surgery": 1,
        "anesthesia": 1
      },
      "out": {
        "icu": 2
      },
      "cd": 3.0,
      "equip": "icu",
      "score": 22,
      "reqResearch": "icu"
    }
  ],
  "equipList": [
    {
      "key": "desk",
      "name": "分诊前台",
      "ico": "📋",
      "cost": 165,
      "max": 4
    },
    {
      "key": "lab",
      "name": "血检分析仪",
      "ico": "🔬",
      "cost": 195,
      "max": 4
    },
    {
      "key": "ward",
      "name": "诊疗住院部",
      "ico": "🛏️",
      "cost": 230,
      "max": 4
    },
    {
      "key": "op",
      "name": "无菌手术台",
      "ico": "⚕️",
      "cost": 270,
      "max": 4
    },
    {
      "key": "icu",
      "name": "ICU 监护舱",
      "ico": "💚",
      "cost": 310,
      "max": 4
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "his",
      "name": "电子病历系统",
      "ico": "💻",
      "cost": 430,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    {
      "key": "surgery",
      "name": "软组织外科",
      "ico": "⚕️",
      "cost": 630,
      "desc": "解锁外科手术室，手术售价 ×1.2",
      "req": "his",
      "price": {
        "surgery": 1.2
      }
    },
    {
      "key": "ultra",
      "name": "影像诊断升级",
      "ico": "📷",
      "cost": 830,
      "desc": "基础诊疗售价 ×1.25",
      "req": "surgery",
      "price": {
        "check": 1.25
      }
    },
    {
      "key": "icu",
      "name": "重症监护资质",
      "ico": "💚",
      "cost": 1090,
      "desc": "解锁重症监护中心，监护售价 ×1.3",
      "req": "ultra",
      "price": {
        "icu": 1.3
      }
    },
    {
      "key": "brand",
      "name": "全城信赖宠物医院",
      "ico": "🏅",
      "cost": 1450,
      "desc": "全工序产量 +20%",
      "req": "icu",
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
  "hireCost": 280,
  "workerWage": 48,
  "spoilRes": "surgery",
  "hazards": 3,
  "hazardColor": "#fb7185",
  "decorCount": 16,
  "decorModels": [
    "tree",
    "lamp",
    "sign",
    "chair"
  ],
  "decorColors": [
    "#2f9d5e",
    "#f4c95d",
    "#7dd3fc",
    "#86efac"
  ],
  "bonusModel": "coin",
  "bonusRes": "reagent",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区小诊所"
    },
    {
      "p": 2,
      "day": 4,
      "name": "规范宠物诊所"
    },
    {
      "p": 3,
      "day": 8,
      "name": "外科诊疗中心",
      "research": "ultra"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城宠物医院",
      "research": "brand",
      "desc": "全城救助医疗行动筹备"
    }
  ],
  "events": [
    {
      "text": "宠物疫病高发，基础诊疗溢价 +35%",
      "priceMul": {
        "check": 1.35
      }
    },
    {
      "text": "试剂供应商降价，抓紧囤货"
    },
    {
      "text": "社区动物保护补贴 +¥175",
      "cash": 175
    },
    {
      "text": "连台手术，兽医疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "绝育季开启，外科手术售价 +30%",
      "priceMul": {
        "surgery": 1.3
      }
    },
    {
      "text": "宠主口碑推荐 +¥140",
      "cash": 140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "第一位病患",
      "ico": "📦",
      "desc": "累计产出 10 件",
      "test": function (s) { return s.totalProduced >= 10; }
    },
    {
      "key": "seller",
      "name": "诊疗能手",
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
      "name": "医疗全研发",
      "ico": "🔬",
      "desc": "完成全部 5 项研发",
      "test": function (s) { return Object.keys(s.research).length >= 5; }
    },
    {
      "key": "staff",
      "name": "医护满员",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function (s) { return s.workers >= 3; }
    },
    {
      "key": "fame",
      "name": "仁心口碑",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep >= 90; }
    },
    {
      "key": "brand",
      "name": "信赖医院",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s) { return s.phase >= 4; }
    },
    {
      "key": "boss",
      "name": "救助行动",
      "ico": "🏆",
      "desc": "第 12 天达成终局配额",
      "test": function (s) { return s.day >= 12 && s.today.rev >= s.quota; }
    }
  ],
  "_resMap": {
    "reagent": {
      "key": "reagent",
      "name": "体检试剂",
      "ico": "🧪",
      "base": 9
    },
    "anesthesia": {
      "key": "anesthesia",
      "name": "麻醉药剂",
      "ico": "💉",
      "base": 12
    },
    "kit": {
      "key": "kit",
      "name": "手术耗材",
      "ico": "🧰",
      "base": 11
    },
    "diet": {
      "key": "diet",
      "name": "处方营养",
      "ico": "🥣",
      "base": 8
    },
    "triage": {
      "key": "triage",
      "name": "分诊病历",
      "ico": "📋",
      "base": 0,
      "buy": false
    },
    "diag": {
      "key": "diag",
      "name": "化验报告",
      "ico": "🔬",
      "base": 0,
      "buy": false
    },
    "check": {
      "key": "check",
      "name": "基础诊疗",
      "ico": "🩺",
      "base": 54,
      "sell": true
    },
    "surgery": {
      "key": "surgery",
      "name": "外科手术",
      "ico": "⚕️",
      "base": 114,
      "sell": true
    },
    "icu": {
      "key": "icu",
      "name": "重症监护",
      "ico": "💚",
      "base": 184,
      "sell": true
    }
  },
  "_equipMap": {
    "desk": {
      "key": "desk",
      "name": "分诊前台",
      "ico": "📋",
      "cost": 165,
      "max": 4
    },
    "lab": {
      "key": "lab",
      "name": "血检分析仪",
      "ico": "🔬",
      "cost": 195,
      "max": 4
    },
    "ward": {
      "key": "ward",
      "name": "诊疗住院部",
      "ico": "🛏️",
      "cost": 230,
      "max": 4
    },
    "op": {
      "key": "op",
      "name": "无菌手术台",
      "ico": "⚕️",
      "cost": 270,
      "max": 4
    },
    "icu": {
      "key": "icu",
      "name": "ICU 监护舱",
      "ico": "💚",
      "cost": 310,
      "max": 4
    }
  },
  "_researchMap": {
    "his": {
      "key": "his",
      "name": "电子病历系统",
      "ico": "💻",
      "cost": 430,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    "surgery": {
      "key": "surgery",
      "name": "软组织外科",
      "ico": "⚕️",
      "cost": 630,
      "desc": "解锁外科手术室，手术售价 ×1.2",
      "req": "his",
      "price": {
        "surgery": 1.2
      }
    },
    "ultra": {
      "key": "ultra",
      "name": "影像诊断升级",
      "ico": "📷",
      "cost": 830,
      "desc": "基础诊疗售价 ×1.25",
      "req": "surgery",
      "price": {
        "check": 1.25
      }
    },
    "icu": {
      "key": "icu",
      "name": "重症监护资质",
      "ico": "💚",
      "cost": 1090,
      "desc": "解锁重症监护中心，监护售价 ×1.3",
      "req": "ultra",
      "price": {
        "icu": 1.3
      }
    },
    "brand": {
      "key": "brand",
      "name": "全城信赖宠物医院",
      "ico": "🏅",
      "cost": 1450,
      "desc": "全工序产量 +20%",
      "req": "icu",
      "yield": 0.2
    }
  }
}
  );
})();
