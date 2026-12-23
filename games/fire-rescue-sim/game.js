(function () {
  'use strict';
  /* 消防救援队大亨 —— 真 WebGL 3D 深度经营：实物资源链 + 市场波动 + 前置研发 + 疲劳事故 + 成就终局 */
  window.__TYCOON = new Tycoon3D(
{
  "id": "fire-rescue-sim",
  "title": "消防救援队大亨",
  "seed": 4202,
  "world": {
    "mode": "first",
    "ground": "#2d2320",
    "playerColor": "#f97316",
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
    "rent": 175,
    "rep": 50
  },
  "res": [
    {
      "key": "foam",
      "name": "灭火药剂",
      "ico": "🧪",
      "base": 9
    },
    {
      "key": "gear",
      "name": "防护装备",
      "ico": "🦺",
      "base": 12
    },
    {
      "key": "hose",
      "name": "高压水带",
      "ico": "🚿",
      "base": 8
    },
    {
      "key": "rope",
      "name": "救援绳索",
      "ico": "🪢",
      "base": 10
    },
    {
      "key": "alert",
      "name": "出动指令",
      "ico": "📟",
      "base": 0,
      "buy": false
    },
    {
      "key": "rig",
      "name": "整备消防车",
      "ico": "🚒",
      "base": 0,
      "buy": false
    },
    {
      "key": "rescue",
      "name": "常规救援",
      "ico": "🧯",
      "base": 54,
      "sell": true
    },
    {
      "key": "hazmat",
      "name": "危化处置",
      "ico": "☣️",
      "base": 112,
      "sell": true
    },
    {
      "key": "elite",
      "name": "特勤救援",
      "ico": "🏆",
      "base": 182,
      "sell": true
    }
  ],
  "startInv": {
    "foam": 10,
    "gear": 6,
    "hose": 8,
    "rope": 4
  },
  "stations": [
    {
      "key": "call",
      "name": "接警调度台",
      "model": "sign",
      "x": -8,
      "z": -8,
      "color": "#ef4444",
      "s": 1.25,
      "solid": true,
      "in": {
        "foam": 1
      },
      "out": {
        "alert": 2
      },
      "cd": 2.1,
      "equip": "desk",
      "score": 7
    },
    {
      "key": "garage",
      "name": "装备整备",
      "model": "machine",
      "x": -3,
      "z": -10,
      "color": "#f59e0b",
      "s": 1.25,
      "solid": true,
      "in": {
        "alert": 2,
        "gear": 1
      },
      "out": {
        "rig": 2
      },
      "cd": 2.3,
      "equip": "garage",
      "score": 9
    },
    {
      "key": "engine",
      "name": "水枪出动",
      "model": "sink",
      "x": 3,
      "z": -10,
      "color": "#38bdf8",
      "s": 1.3,
      "solid": true,
      "in": {
        "rig": 2,
        "hose": 1
      },
      "out": {
        "rescue": 2
      },
      "cd": 2.4,
      "equip": "engine",
      "score": 12
    },
    {
      "key": "hazmat",
      "name": "危化处置组",
      "model": "crate",
      "x": 8,
      "z": -6,
      "color": "#a3e635",
      "s": 1.25,
      "solid": true,
      "in": {
        "rig": 2,
        "rope": 1
      },
      "out": {
        "hazmat": 2
      },
      "cd": 2.6,
      "equip": "hazmat",
      "score": 16,
      "reqResearch": "hazmat"
    },
    {
      "key": "elite",
      "name": "高层特勤队",
      "model": "rocket",
      "x": 0,
      "z": -14,
      "color": "#f97316",
      "s": 1.3,
      "solid": true,
      "in": {
        "rescue": 2,
        "hazmat": 1,
        "gear": 1
      },
      "out": {
        "elite": 2
      },
      "cd": 3.0,
      "equip": "elite",
      "score": 22,
      "reqResearch": "elite"
    }
  ],
  "equipList": [
    {
      "key": "desk",
      "name": "接警系统",
      "ico": "📟",
      "cost": 165,
      "max": 4
    },
    {
      "key": "garage",
      "name": "装备库",
      "ico": "🦺",
      "cost": 190,
      "max": 4
    },
    {
      "key": "engine",
      "name": "水罐车队",
      "ico": "🚒",
      "cost": 225,
      "max": 4
    },
    {
      "key": "hazmat",
      "name": "危化编队",
      "ico": "☣️",
      "cost": 265,
      "max": 4
    },
    {
      "key": "elite",
      "name": "特勤中队",
      "ico": "🏆",
      "cost": 305,
      "max": 4
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "radio",
      "name": "数字集群通信",
      "ico": "📡",
      "cost": 430,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    {
      "key": "hazmat",
      "name": "危化处置资质",
      "ico": "☣️",
      "cost": 630,
      "desc": "解锁危化处置组，危化处置售价 ×1.2",
      "req": "radio",
      "price": {
        "hazmat": 1.2
      }
    },
    {
      "key": "pump",
      "name": "高压细水雾",
      "ico": "💦",
      "cost": 830,
      "desc": "常规救援售价 ×1.25",
      "req": "hazmat",
      "price": {
        "rescue": 1.25
      }
    },
    {
      "key": "elite",
      "name": "高层绳索特勤",
      "ico": "🪢",
      "cost": 1090,
      "desc": "解锁高层特勤队，特勤售价 ×1.3",
      "req": "pump",
      "price": {
        "elite": 1.3
      }
    },
    {
      "key": "brigade",
      "name": "王牌救援队",
      "ico": "🏅",
      "cost": 1450,
      "desc": "全工序产量 +20%",
      "req": "elite",
      "yield": 0.2
    }
  ],
  "quota": {
    "base": 245,
    "grow": 64,
    "bonus": 115,
    "boss": 530
  },
  "maxWorkers": 3,
  "hireCost": 280,
  "workerWage": 48,
  "spoilRes": "rescue",
  "hazards": 4,
  "hazardColor": "#fb923c",
  "decorCount": 16,
  "decorModels": [
    "cone",
    "barrel",
    "lamp",
    "rock"
  ],
  "decorColors": [
    "#ef4444",
    "#f59e0b",
    "#f4c95d",
    "#5b4b45"
  ],
  "bonusModel": "coin",
  "bonusRes": "foam",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "城西小消防站"
    },
    {
      "p": 2,
      "day": 4,
      "name": "标准出动队"
    },
    {
      "p": 3,
      "day": 8,
      "name": "危化应急中心",
      "research": "pump"
    },
    {
      "p": 4,
      "day": 11,
      "name": "王牌救援队",
      "research": "brigade",
      "desc": "特大火场联合行动筹备"
    }
  ],
  "events": [
    {
      "text": "干燥大风天，常规救援溢价 +35%",
      "priceMul": {
        "rescue": 1.35
      }
    },
    {
      "text": "消防器材厂让利，药剂补给回落"
    },
    {
      "text": "市政府装备补贴到账 +¥175",
      "cash": 175
    },
    {
      "text": "连续出警，队员疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "化工园区演练，危化处置售价 +30%",
      "priceMul": {
        "hazmat": 1.3
      }
    },
    {
      "text": "社区消防 fund 募捐 +¥140",
      "cash": 140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首次出动",
      "ico": "📦",
      "desc": "累计产出 10 件",
      "test": function (s) { return s.totalProduced >= 10; }
    },
    {
      "key": "seller",
      "name": "救援能手",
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
      "name": "特勤全研发",
      "ico": "🔬",
      "desc": "完成全部 5 项研发",
      "test": function (s) { return Object.keys(s.research).length >= 5; }
    },
    {
      "key": "staff",
      "name": "队员满编",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function (s) { return s.workers >= 3; }
    },
    {
      "key": "fame",
      "name": "守护之星",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep >= 90; }
    },
    {
      "key": "brand",
      "name": "王牌消防站",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s) { return s.phase >= 4; }
    },
    {
      "key": "boss",
      "name": "特大火场",
      "ico": "🏆",
      "desc": "第 12 天达成终局配额",
      "test": function (s) { return s.day >= 12 && s.today.rev >= s.quota; }
    }
  ],
  "_resMap": {
    "foam": {
      "key": "foam",
      "name": "灭火药剂",
      "ico": "🧪",
      "base": 9
    },
    "gear": {
      "key": "gear",
      "name": "防护装备",
      "ico": "🦺",
      "base": 12
    },
    "hose": {
      "key": "hose",
      "name": "高压水带",
      "ico": "🚿",
      "base": 8
    },
    "rope": {
      "key": "rope",
      "name": "救援绳索",
      "ico": "🪢",
      "base": 10
    },
    "alert": {
      "key": "alert",
      "name": "出动指令",
      "ico": "📟",
      "base": 0,
      "buy": false
    },
    "rig": {
      "key": "rig",
      "name": "整备消防车",
      "ico": "🚒",
      "base": 0,
      "buy": false
    },
    "rescue": {
      "key": "rescue",
      "name": "常规救援",
      "ico": "🧯",
      "base": 54,
      "sell": true
    },
    "hazmat": {
      "key": "hazmat",
      "name": "危化处置",
      "ico": "☣️",
      "base": 112,
      "sell": true
    },
    "elite": {
      "key": "elite",
      "name": "特勤救援",
      "ico": "🏆",
      "base": 182,
      "sell": true
    }
  },
  "_equipMap": {
    "desk": {
      "key": "desk",
      "name": "接警系统",
      "ico": "📟",
      "cost": 165,
      "max": 4
    },
    "garage": {
      "key": "garage",
      "name": "装备库",
      "ico": "🦺",
      "cost": 190,
      "max": 4
    },
    "engine": {
      "key": "engine",
      "name": "水罐车队",
      "ico": "🚒",
      "cost": 225,
      "max": 4
    },
    "hazmat": {
      "key": "hazmat",
      "name": "危化编队",
      "ico": "☣️",
      "cost": 265,
      "max": 4
    },
    "elite": {
      "key": "elite",
      "name": "特勤中队",
      "ico": "🏆",
      "cost": 305,
      "max": 4
    }
  },
  "_researchMap": {
    "radio": {
      "key": "radio",
      "name": "数字集群通信",
      "ico": "📡",
      "cost": 430,
      "desc": "全工序产量 +12%",
      "yield": 0.12
    },
    "hazmat": {
      "key": "hazmat",
      "name": "危化处置资质",
      "ico": "☣️",
      "cost": 630,
      "desc": "解锁危化处置组，危化处置售价 ×1.2",
      "req": "radio",
      "price": {
        "hazmat": 1.2
      }
    },
    "pump": {
      "key": "pump",
      "name": "高压细水雾",
      "ico": "💦",
      "cost": 830,
      "desc": "常规救援售价 ×1.25",
      "req": "hazmat",
      "price": {
        "rescue": 1.25
      }
    },
    "elite": {
      "key": "elite",
      "name": "高层绳索特勤",
      "ico": "🪢",
      "cost": 1090,
      "desc": "解锁高层特勤队，特勤售价 ×1.3",
      "req": "pump",
      "price": {
        "elite": 1.3
      }
    },
    "brigade": {
      "key": "brigade",
      "name": "王牌救援队",
      "ico": "🏅",
      "cost": 1450,
      "desc": "全工序产量 +20%",
      "req": "elite",
      "yield": 0.2
    }
  }
}
  );
})();
