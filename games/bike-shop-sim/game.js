(function () {
  'use strict';
  /* 自行车店大亨 —— 真 WebGL 3D 深度经营：实物资源链 + 市场波动 + 前置研发 + 疲劳事故 + 成就终局 */
  window.__TYCOON = new Tycoon3D(
{
  "id": "bike-shop-sim",
  "title": "自行车店大亨",
  "seed": 4808,
  "world": {
    "mode": "first",
    "ground": "#26382e",
    "playerColor": "#a3e635",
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
    "dayLength": 70,
    "cash": 2200,
    "rent": 155,
    "rep": 50
  },
  "res": [
    {
      "key": "chain",
      "name": "链条飞轮",
      "ico": "⛓️",
      "base": 7
    },
    {
      "key": "brake",
      "name": "刹车套件",
      "ico": "🛑",
      "base": 9
    },
    {
      "key": "frame",
      "name": "车架管材",
      "ico": "🚲",
      "base": 13
    },
    {
      "key": "group",
      "name": "变速套件",
      "ico": "⚙️",
      "base": 12
    },
    {
      "key": "order",
      "name": "接车工单",
      "ico": "🧾",
      "base": 0,
      "buy": false
    },
    {
      "key": "parts",
      "name": "检修清单",
      "ico": "🔧",
      "base": 0,
      "buy": false
    },
    {
      "key": "tune",
      "name": "常规保养",
      "ico": "🔧",
      "base": 50,
      "sell": true
    },
    {
      "key": "build",
      "name": "整车组装",
      "ico": "🚴",
      "base": 106,
      "sell": true
    },
    {
      "key": "custom",
      "name": "竞赛定制",
      "ico": "🏆",
      "base": 176,
      "sell": true
    }
  ],
  "startInv": {
    "chain": 10,
    "brake": 8,
    "frame": 5,
    "group": 5
  },
  "stations": [
    {
      "key": "desk",
      "name": "接车登记",
      "model": "counter",
      "x": -8,
      "z": -8,
      "color": "#a3e635",
      "s": 1.25,
      "solid": true,
      "in": {
        "chain": 1
      },
      "out": {
        "order": 2
      },
      "cd": 2.1,
      "equip": "desk",
      "score": 7
    },
    {
      "key": "check",
      "name": "检修诊断",
      "model": "machine",
      "x": -3,
      "z": -10,
      "color": "#38bdf8",
      "s": 1.25,
      "solid": true,
      "in": {
        "order": 2,
        "brake": 1
      },
      "out": {
        "parts": 2
      },
      "cd": 2.3,
      "equip": "check",
      "score": 9
    },
    {
      "key": "tune",
      "name": "常规保养台",
      "model": "wheel",
      "x": 3,
      "z": -10,
      "color": "#f4c95d",
      "s": 1.25,
      "solid": true,
      "in": {
        "parts": 2,
        "group": 1
      },
      "out": {
        "tune": 2
      },
      "cd": 2.4,
      "equip": "tune",
      "score": 12
    },
    {
      "key": "build",
      "name": "整车组装台",
      "model": "crate",
      "x": 8,
      "z": -6,
      "color": "#ff8c42",
      "s": 1.25,
      "solid": true,
      "in": {
        "parts": 2,
        "frame": 1
      },
      "out": {
        "build": 2
      },
      "cd": 2.6,
      "equip": "build",
      "score": 16,
      "reqResearch": "build"
    },
    {
      "key": "custom",
      "name": "竞赛调校间",
      "model": "star",
      "x": 0,
      "z": -14,
      "color": "#c084fc",
      "s": 1.3,
      "solid": true,
      "in": {
        "tune": 2,
        "build": 1,
        "frame": 1
      },
      "out": {
        "custom": 2
      },
      "cd": 3.0,
      "equip": "custom",
      "score": 22,
      "reqResearch": "custom"
    }
  ],
  "equipList": [
    {
      "key": "desk",
      "name": "接车前台",
      "ico": "🧾",
      "cost": 155,
      "max": 4
    },
    {
      "key": "check",
      "name": "检修台架",
      "ico": "🔧",
      "cost": 185,
      "max": 4
    },
    {
      "key": "tune",
      "name": "调校工具墙",
      "ico": "⚙️",
      "cost": 220,
      "max": 4
    },
    {
      "key": "build",
      "name": "装配工作台",
      "ico": "🚴",
      "cost": 255,
      "max": 4
    },
    {
      "key": "custom",
      "name": "竞赛测功房",
      "ico": "🏆",
      "cost": 295,
      "max": 4
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "crm",
      "name": "骑友会员系统",
      "ico": "📱",
      "cost": 420,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    {
      "key": "build",
      "name": "整车组装线",
      "ico": "🚴",
      "cost": 610,
      "desc": "解锁整车组装台，整车售价 ×1.2",
      "req": "crm",
      "price": {
        "build": 1.2
      }
    },
    {
      "key": "tune",
      "name": "精密变速调校",
      "ico": "⚙️",
      "cost": 810,
      "desc": "常规保养售价 ×1.25",
      "req": "build",
      "price": {
        "tune": 1.25
      }
    },
    {
      "key": "custom",
      "name": "碳纤维定制",
      "ico": "🏆",
      "cost": 1070,
      "desc": "解锁竞赛调校间，定制售价 ×1.3",
      "req": "tune",
      "price": {
        "custom": 1.3
      }
    },
    {
      "key": "brand",
      "name": "全城骑友名店",
      "ico": "🏅",
      "cost": 1400,
      "desc": "全工序产量 +20%",
      "req": "custom",
      "yield": 0.2
    }
  ],
  "quota": {
    "base": 245,
    "grow": 63,
    "bonus": 110,
    "boss": 515
  },
  "maxWorkers": 3,
  "hireCost": 260,
  "workerWage": 42,
  "spoilRes": "custom",
  "hazards": 2,
  "hazardColor": "#f59e0b",
  "decorCount": 16,
  "decorModels": [
    "wheel",
    "cone",
    "sign",
    "crate"
  ],
  "decorColors": [
    "#a3e635",
    "#ff8c42",
    "#38bdf8",
    "#f4c95d"
  ],
  "bonusModel": "coin",
  "bonusRes": "chain",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "绿道小车铺"
    },
    {
      "p": 2,
      "day": 4,
      "name": "社区保养站"
    },
    {
      "p": 3,
      "day": 8,
      "name": "整车装配名店",
      "research": "tune"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城骑友名店",
      "research": "brand",
      "desc": "环城赛保障大单筹备"
    }
  ],
  "events": [
    {
      "text": "骑行季开启，常规保养溢价 +35%",
      "priceMul": {
        "tune": 1.35
      }
    },
    {
      "text": "配件厂季末清仓，抓紧囤货"
    },
    {
      "text": "骑行俱乐部团单定金 +¥165",
      "cash": 165
    },
    {
      "text": "批量调校，技师疲劳 +18",
      "fatigue": 18
    },
    {
      "text": "山地赛预热，整车组装售价 +30%",
      "priceMul": {
        "build": 1.3
      }
    },
    {
      "text": "老骑友口碑推荐 +¥140",
      "cash": 140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "第一辆保养",
      "ico": "📦",
      "desc": "累计产出 10 件",
      "test": function (s) { return s.totalProduced >= 10; }
    },
    {
      "key": "seller",
      "name": "装配能手",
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
      "name": "车行全研发",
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
      "name": "骑友口碑",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep >= 90; }
    },
    {
      "key": "brand",
      "name": "信赖车行",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s) { return s.phase >= 4; }
    },
    {
      "key": "boss",
      "name": "环城赛",
      "ico": "🏆",
      "desc": "第 12 天达成终局配额",
      "test": function (s) { return s.day >= 12 && s.today.rev >= s.quota; }
    }
  ],
  "_resMap": {
    "chain": {
      "key": "chain",
      "name": "链条飞轮",
      "ico": "⛓️",
      "base": 7
    },
    "brake": {
      "key": "brake",
      "name": "刹车套件",
      "ico": "🛑",
      "base": 9
    },
    "frame": {
      "key": "frame",
      "name": "车架管材",
      "ico": "🚲",
      "base": 13
    },
    "group": {
      "key": "group",
      "name": "变速套件",
      "ico": "⚙️",
      "base": 12
    },
    "order": {
      "key": "order",
      "name": "接车工单",
      "ico": "🧾",
      "base": 0,
      "buy": false
    },
    "parts": {
      "key": "parts",
      "name": "检修清单",
      "ico": "🔧",
      "base": 0,
      "buy": false
    },
    "tune": {
      "key": "tune",
      "name": "常规保养",
      "ico": "🔧",
      "base": 50,
      "sell": true
    },
    "build": {
      "key": "build",
      "name": "整车组装",
      "ico": "🚴",
      "base": 106,
      "sell": true
    },
    "custom": {
      "key": "custom",
      "name": "竞赛定制",
      "ico": "🏆",
      "base": 176,
      "sell": true
    }
  },
  "_equipMap": {
    "desk": {
      "key": "desk",
      "name": "接车前台",
      "ico": "🧾",
      "cost": 155,
      "max": 4
    },
    "check": {
      "key": "check",
      "name": "检修台架",
      "ico": "🔧",
      "cost": 185,
      "max": 4
    },
    "tune": {
      "key": "tune",
      "name": "调校工具墙",
      "ico": "⚙️",
      "cost": 220,
      "max": 4
    },
    "build": {
      "key": "build",
      "name": "装配工作台",
      "ico": "🚴",
      "cost": 255,
      "max": 4
    },
    "custom": {
      "key": "custom",
      "name": "竞赛测功房",
      "ico": "🏆",
      "cost": 295,
      "max": 4
    }
  },
  "_researchMap": {
    "crm": {
      "key": "crm",
      "name": "骑友会员系统",
      "ico": "📱",
      "cost": 420,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    "build": {
      "key": "build",
      "name": "整车组装线",
      "ico": "🚴",
      "cost": 610,
      "desc": "解锁整车组装台，整车售价 ×1.2",
      "req": "crm",
      "price": {
        "build": 1.2
      }
    },
    "tune": {
      "key": "tune",
      "name": "精密变速调校",
      "ico": "⚙️",
      "cost": 810,
      "desc": "常规保养售价 ×1.25",
      "req": "build",
      "price": {
        "tune": 1.25
      }
    },
    "custom": {
      "key": "custom",
      "name": "碳纤维定制",
      "ico": "🏆",
      "cost": 1070,
      "desc": "解锁竞赛调校间，定制售价 ×1.3",
      "req": "tune",
      "price": {
        "custom": 1.3
      }
    },
    "brand": {
      "key": "brand",
      "name": "全城骑友名店",
      "ico": "🏅",
      "cost": 1400,
      "desc": "全工序产量 +20%",
      "req": "custom",
      "yield": 0.2
    }
  }
}
  );
})();
