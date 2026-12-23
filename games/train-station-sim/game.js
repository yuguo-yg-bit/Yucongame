(function () {
  'use strict';
  /* 火车站大亨 —— 真 WebGL 3D 深度经营：实物资源链 + 市场波动 + 前置研发 + 疲劳事故 + 成就终局 */
  window.__TYCOON = new Tycoon3D(
{
  "id": "train-station-sim",
  "title": "火车站大亨",
  "seed": 4101,
  "world": {
    "mode": "first",
    "ground": "#24303c",
    "playerColor": "#f4c95d",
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
      "key": "ticket",
      "name": "车票纸",
      "ico": "🎫",
      "base": 9
    },
    {
      "key": "parts",
      "name": "检修件",
      "ico": "🔧",
      "base": 10
    },
    {
      "key": "power",
      "name": "牵引电力",
      "ico": "⚡",
      "base": 8
    },
    {
      "key": "cater",
      "name": "车载餐食",
      "ico": "🍱",
      "base": 11
    },
    {
      "key": "checked",
      "name": "检票凭证",
      "ico": "🧾",
      "base": 0,
      "buy": false
    },
    {
      "key": "readycar",
      "name": "整备车厢",
      "ico": "🚃",
      "base": 0,
      "buy": false
    },
    {
      "key": "local",
      "name": "短途客运",
      "ico": "🚆",
      "base": 52,
      "sell": true
    },
    {
      "key": "express",
      "name": "城际快车",
      "ico": "🚄",
      "base": 108,
      "sell": true
    },
    {
      "key": "scenic",
      "name": "观光专列",
      "ico": "🚂",
      "base": 178,
      "sell": true
    }
  ],
  "startInv": {
    "ticket": 10,
    "parts": 6,
    "power": 8,
    "cater": 4
  },
  "stations": [
    {
      "key": "booth",
      "name": "售票窗口",
      "model": "sign",
      "x": -8,
      "z": -8,
      "color": "#1d4ed8",
      "s": 1.25,
      "solid": true,
      "in": {
        "ticket": 1
      },
      "out": {
        "checked": 2
      },
      "cd": 2.1,
      "equip": "desk",
      "score": 7
    },
    {
      "key": "gate",
      "name": "站台检票",
      "model": "counter",
      "x": -3,
      "z": -10,
      "color": "#38bdf8",
      "s": 1.2,
      "solid": true,
      "in": {
        "checked": 2,
        "power": 1
      },
      "out": {
        "readycar": 2
      },
      "cd": 2.3,
      "equip": "gate",
      "score": 9
    },
    {
      "key": "depot",
      "name": "机务整备",
      "model": "machine",
      "x": 3,
      "z": -10,
      "color": "#f59e0b",
      "s": 1.3,
      "solid": true,
      "in": {
        "readycar": 2,
        "parts": 1
      },
      "out": {
        "local": 2
      },
      "cd": 2.4,
      "equip": "depot",
      "score": 12
    },
    {
      "key": "dispatch",
      "name": "高铁调度台",
      "model": "flag",
      "x": 8,
      "z": -6,
      "color": "#a3e635",
      "s": 1.25,
      "solid": true,
      "in": {
        "readycar": 2,
        "cater": 1
      },
      "out": {
        "express": 2
      },
      "cd": 2.6,
      "equip": "dispatch",
      "score": 16,
      "reqResearch": "express"
    },
    {
      "key": "scenic",
      "name": "观光专列发车",
      "model": "car",
      "x": 0,
      "z": -14,
      "color": "#f472b6",
      "s": 1.3,
      "solid": true,
      "in": {
        "local": 2,
        "express": 1,
        "cater": 1
      },
      "out": {
        "scenic": 2
      },
      "cd": 3.0,
      "equip": "scenic",
      "score": 22,
      "reqResearch": "scenic"
    }
  ],
  "equipList": [
    {
      "key": "desk",
      "name": "售票窗口",
      "ico": "🎫",
      "cost": 160,
      "max": 4
    },
    {
      "key": "gate",
      "name": "闸机通道",
      "ico": "🚧",
      "cost": 185,
      "max": 4
    },
    {
      "key": "depot",
      "name": "机务段",
      "ico": "🔧",
      "cost": 220,
      "max": 4
    },
    {
      "key": "dispatch",
      "name": "高铁调度",
      "ico": "🚄",
      "cost": 260,
      "max": 4
    },
    {
      "key": "scenic",
      "name": "观光车队",
      "ico": "🚂",
      "cost": 300,
      "max": 4
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "eticket",
      "name": "电子客票",
      "ico": "📱",
      "cost": 420,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    {
      "key": "express",
      "name": "城际快车线",
      "ico": "🚄",
      "cost": 620,
      "desc": "解锁高铁调度台，城际快车售价 ×1.2",
      "req": "eticket",
      "price": {
        "express": 1.2
      }
    },
    {
      "key": "timing",
      "name": "智能时刻表",
      "ico": "⏱️",
      "cost": 820,
      "desc": "短途客运售价 ×1.25",
      "req": "express",
      "price": {
        "local": 1.25
      }
    },
    {
      "key": "scenic",
      "name": "观光专列线",
      "ico": "🚂",
      "cost": 1080,
      "desc": "解锁观光专列发车，专列售价 ×1.3",
      "req": "timing",
      "price": {
        "scenic": 1.3
      }
    },
    {
      "key": "hub",
      "name": "区域铁路枢纽",
      "ico": "🏅",
      "cost": 1420,
      "desc": "全工序产量 +20%",
      "req": "scenic",
      "yield": 0.2
    }
  ],
  "quota": {
    "base": 255,
    "grow": 66,
    "bonus": 115,
    "boss": 520
  },
  "maxWorkers": 3,
  "hireCost": 270,
  "workerWage": 45,
  "spoilRes": "local",
  "hazards": 3,
  "hazardColor": "#e05a5a",
  "decorCount": 16,
  "decorModels": [
    "cone",
    "fence",
    "sign",
    "lamp"
  ],
  "decorColors": [
    "#e05a5a",
    "#557361",
    "#1d4ed8",
    "#f4c95d"
  ],
  "bonusModel": "coin",
  "bonusRes": "ticket",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "城郊小站台"
    },
    {
      "p": 2,
      "day": 4,
      "name": "准点通勤站"
    },
    {
      "p": 3,
      "day": 8,
      "name": "城际枢纽",
      "research": "timing"
    },
    {
      "p": 4,
      "day": 11,
      "name": "区域铁路枢纽",
      "research": "hub",
      "desc": "节假日专列筹备"
    }
  ],
  "events": [
    {
      "text": "节假日客流暴增，短途客运溢价 +35%",
      "priceMul": {
        "local": 1.35
      }
    },
    {
      "text": "铁路局到货检修件降价，抓紧囤货"
    },
    {
      "text": "准点率考核补贴到账 +¥170",
      "cash": 170
    },
    {
      "text": "暴雨诱发信号故障，疲劳 +18",
      "fatigue": 18
    },
    {
      "text": "城际商务出行旺季，快车售价 +30%",
      "priceMul": {
        "express": 1.3
      }
    },
    {
      "text": "旅游集团包厢预订 +¥140",
      "cash": 140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首班发车",
      "ico": "📦",
      "desc": "累计产出 10 件",
      "test": function (s) { return s.totalProduced >= 10; }
    },
    {
      "key": "seller",
      "name": "客运能手",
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
      "name": "调度全研发",
      "ico": "🔬",
      "desc": "完成全部 5 项研发",
      "test": function (s) { return Object.keys(s.research).length >= 5; }
    },
    {
      "key": "staff",
      "name": "站务满员",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function (s) { return s.workers >= 3; }
    },
    {
      "key": "fame",
      "name": "准点之星",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep >= 90; }
    },
    {
      "key": "brand",
      "name": "区域枢纽",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s) { return s.phase >= 4; }
    },
    {
      "key": "boss",
      "name": "满员专列",
      "ico": "🏆",
      "desc": "第 12 天达成终局配额",
      "test": function (s) { return s.day >= 12 && s.today.rev >= s.quota; }
    }
  ],
  "_resMap": {
    "ticket": {
      "key": "ticket",
      "name": "车票纸",
      "ico": "🎫",
      "base": 9
    },
    "parts": {
      "key": "parts",
      "name": "检修件",
      "ico": "🔧",
      "base": 10
    },
    "power": {
      "key": "power",
      "name": "牵引电力",
      "ico": "⚡",
      "base": 8
    },
    "cater": {
      "key": "cater",
      "name": "车载餐食",
      "ico": "🍱",
      "base": 11
    },
    "checked": {
      "key": "checked",
      "name": "检票凭证",
      "ico": "🧾",
      "base": 0,
      "buy": false
    },
    "readycar": {
      "key": "readycar",
      "name": "整备车厢",
      "ico": "🚃",
      "base": 0,
      "buy": false
    },
    "local": {
      "key": "local",
      "name": "短途客运",
      "ico": "🚆",
      "base": 52,
      "sell": true
    },
    "express": {
      "key": "express",
      "name": "城际快车",
      "ico": "🚄",
      "base": 108,
      "sell": true
    },
    "scenic": {
      "key": "scenic",
      "name": "观光专列",
      "ico": "🚂",
      "base": 178,
      "sell": true
    }
  },
  "_equipMap": {
    "desk": {
      "key": "desk",
      "name": "售票窗口",
      "ico": "🎫",
      "cost": 160,
      "max": 4
    },
    "gate": {
      "key": "gate",
      "name": "闸机通道",
      "ico": "🚧",
      "cost": 185,
      "max": 4
    },
    "depot": {
      "key": "depot",
      "name": "机务段",
      "ico": "🔧",
      "cost": 220,
      "max": 4
    },
    "dispatch": {
      "key": "dispatch",
      "name": "高铁调度",
      "ico": "🚄",
      "cost": 260,
      "max": 4
    },
    "scenic": {
      "key": "scenic",
      "name": "观光车队",
      "ico": "🚂",
      "cost": 300,
      "max": 4
    }
  },
  "_researchMap": {
    "eticket": {
      "key": "eticket",
      "name": "电子客票",
      "ico": "📱",
      "cost": 420,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    "express": {
      "key": "express",
      "name": "城际快车线",
      "ico": "🚄",
      "cost": 620,
      "desc": "解锁高铁调度台，城际快车售价 ×1.2",
      "req": "eticket",
      "price": {
        "express": 1.2
      }
    },
    "timing": {
      "key": "timing",
      "name": "智能时刻表",
      "ico": "⏱️",
      "cost": 820,
      "desc": "短途客运售价 ×1.25",
      "req": "express",
      "price": {
        "local": 1.25
      }
    },
    "scenic": {
      "key": "scenic",
      "name": "观光专列线",
      "ico": "🚂",
      "cost": 1080,
      "desc": "解锁观光专列发车，专列售价 ×1.3",
      "req": "timing",
      "price": {
        "scenic": 1.3
      }
    },
    "hub": {
      "key": "hub",
      "name": "区域铁路枢纽",
      "ico": "🏅",
      "cost": 1420,
      "desc": "全工序产量 +20%",
      "req": "scenic",
      "yield": 0.2
    }
  }
}
  );
})();
