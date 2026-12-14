(function () {
  'use strict';
  /* 印刷厂大亨 3D · 立体经营模拟，摄像机随角色移动，第二视角 */
  new Tycoon3D({
  "id": "printing-press-tycoon-3d",
  "title": "印刷厂大亨 3D",
  "en": "Printing Press Tycoon 3D",
  "icon": "🖨️",
  "seed": 52031,
  "world": {
    "mode": "third",
    "ground": "#4a5666",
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
  "ground": "#4a5666",
  "pc": "#f4c95d",
  "desc": "第二视角亲手经营立体印刷厂：接订单、排铅字、调油墨、上机印刷与装订裁切，12 天把社区小印社做成城市印务中心。",
  "ov": "你是印厂老板。摄像机随角色在立体印厂移动，走到各工位按 E 完成一道道工序：排版制版→调墨→上机印刷→装订裁切，再到右侧面板接单出货、升级设备、研发工艺、雇佣工人。纸张与油墨行情随时波动，小心捣乱的故障。每天达成营收配额，12 天做成印务中心！",
  "sim": {
    "days": 12,
    "dayLength": 68,
    "cash": 2600,
    "rent": 170,
    "rep": 50
  },
  "res": [
    {
      "key": "paper",
      "name": "纸张",
      "ico": "📄",
      "base": 0,
      "buy": false
    },
    {
      "key": "plate",
      "name": "印版",
      "ico": "🗂️",
      "base": 0,
      "buy": false
    },
    {
      "key": "ink",
      "name": "油墨",
      "ico": "🖌️",
      "base": 0,
      "buy": false
    },
    {
      "key": "print",
      "name": "印刷品",
      "ico": "📰",
      "base": 34,
      "sell": true
    }
  ],
  "startInv": {
    "paper": 8
  },
  "stations": [
    {
      "key": "typeset",
      "name": "排版制版",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#eab308",
      "s": 1.3,
      "out": {
        "plate": 3
      },
      "cd": 2,
      "equip": "typesetter",
      "score": 6
    },
    {
      "key": "mixin",
      "name": "调墨备料",
      "model": "barrel",
      "x": -3,
      "z": -10,
      "color": "#7c3aed",
      "s": 1.3,
      "in": {
        "plate": 2
      },
      "out": {
        "ink": 3
      },
      "cd": 2.2,
      "equip": "mixer",
      "score": 8
    },
    {
      "key": "press",
      "name": "上机印刷",
      "model": "machine",
      "x": 3,
      "z": -9,
      "color": "#2563eb",
      "s": 1.3,
      "in": {
        "ink": 2,
        "paper": 1
      },
      "out": {
        "print": 3
      },
      "cd": 2.4,
      "equip": "press",
      "score": 10
    },
    {
      "key": "bind",
      "name": "装订裁切",
      "model": "counter",
      "x": 9,
      "z": -6,
      "color": "#16a34a",
      "s": 1.3,
      "in": {
        "print": 2
      },
      "out": {
        "print": 3
      },
      "cd": 2.2,
      "equip": "binder",
      "score": 9
    }
  ],
  "equipList": [
    {
      "key": "typesetter",
      "name": "照相排版机",
      "ico": "⚙️",
      "cost": 150,
      "max": 4
    },
    {
      "key": "mixer",
      "name": "调墨机",
      "ico": "🎨",
      "cost": 180,
      "max": 4
    },
    {
      "key": "press",
      "name": "印刷机",
      "ico": "🖨️",
      "cost": 230,
      "max": 4
    },
    {
      "key": "binder",
      "name": "装订裁切机",
      "ico": "📚",
      "cost": 210,
      "max": 3
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "offset",
      "name": "胶印工艺",
      "ico": "🧪",
      "cost": 440,
      "desc": "印版产量提升",
      "yield": 0.12
    },
    {
      "key": "cmyk",
      "name": "四色套印",
      "ico": "🌈",
      "cost": 660,
      "desc": "油墨产量提升",
      "req": "offset",
      "yield": 0.18
    },
    {
      "key": "digital",
      "name": "数字印刷",
      "ico": "💻",
      "cost": 880,
      "desc": "印刷品产量提升",
      "req": "cmyk",
      "yield": 0.2
    },
    {
      "key": "quality",
      "name": "精品印务认证",
      "ico": "🏅",
      "cost": 1160,
      "desc": "印刷品售价提升",
      "price": {
        "print": 1.26
      },
      "req": "digital"
    }
  ],
  "quota": {
    "base": 250,
    "grow": 68,
    "bonus": 110,
    "boss": 540
  },
  "maxWorkers": 3,
  "hireCost": 250,
  "workerWage": 40,
  "spoilRes": "print",
  "hazards": 4,
  "hazardColor": "#b8c8cc",
  "decorCount": 16,
  "decorModels": [
    "crate",
    "machine",
    "shelf",
    "lamp"
  ],
  "decorColors": [
    "#8a6236",
    "#427a5c",
    "#7a5a3c",
    "#f4c95d"
  ],
  "bonusModel": "coin",
  "bonusRes": "paper",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区小印社"
    },
    {
      "p": 2,
      "day": 4,
      "name": "街边印务店"
    },
    {
      "p": 3,
      "day": 8,
      "name": "城市印刷厂",
      "research": "cmyk",
      "desc": "四色套印落地"
    },
    {
      "p": 4,
      "day": 11,
      "name": "印务中心",
      "research": "quality",
      "desc": "精品认证落地"
    }
  ],
  "events": [
    {
      "text": "开学季教辅订单暴涨，印刷品售价 +30%",
      "priceMul": {
        "print": 1.3
      }
    },
    {
      "text": "企业年报大单到账 +¥170",
      "cash": 170
    },
    {
      "text": "纸张受潮报废，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "展会宣传册急单，印刷品售价 +45%",
      "priceMul": {
        "print": 1.45
      }
    },
    {
      "text": "政府公文印刷合同 +¥130",
      "cash": 130
    },
    {
      "text": "印刷机检修支出 −¥120",
      "cash": -120
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "开机大吉",
      "ico": "🖨️",
      "desc": "累计产出 10 件",
      "test": function (s, g) { return s.totalProduced >= 10; }
    },
    {
      "key": "seller",
      "name": "接单能手",
      "ico": "📰",
      "desc": "累计售出 20 单",
      "test": function (s, g) { return s.totalSold >= 20; }
    },
    {
      "key": "rich",
      "name": "日营收破600",
      "ico": "💰",
      "desc": "单日营收 ≥600",
      "test": function (s, g) { return s.maxDayRev >= 600; }
    },
    {
      "key": "tech",
      "name": "研发全开",
      "ico": "🔬",
      "desc": "完成全部 4 项研发",
      "test": function (s, g) { return Object.keys(s.research).length >= 4; }
    },
    {
      "key": "staff",
      "name": "员工满员",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function (s, g) { return s.workers >= 3; }
    },
    {
      "key": "fame",
      "name": "口碑大师",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function (s, g) { return g.rep >= 90; }
    },
    {
      "key": "brand",
      "name": "印务中心",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s, g) { return s.phase >= 4; }
    },
    {
      "key": "boss",
      "name": "印务帝国",
      "ico": "👑",
      "desc": "第 12 天达成终局配额",
      "test": function (s, g) { return s.day >= 12 && s.today.rev >= s.quota; }
    }
  ]
});
})();
