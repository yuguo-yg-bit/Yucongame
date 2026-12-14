(function () {
  'use strict';
  /* 乐器工坊大亨 3D · 立体经营模拟，摄像机随角色移动，第一视角 */
  new Tycoon3D({
  "id": "instrument-workshop-tycoon-3d",
  "title": "乐器工坊大亨 3D",
  "en": "Instrument Workshop Tycoon 3D",
  "icon": "🎻",
  "seed": 54017,
  "world": {
    "mode": "first",
    "ground": "#5a4330",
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
  "ground": "#5a4330",
  "pc": "#f4c95d",
  "desc": "第一视角亲手经营立体乐器工坊：选木料、制琴身、装弦校音、打磨上漆，12 天把街边小作坊做成名匠乐器行。",
  "ov": "你是制琴师。摄像机随角色在立体工坊移动，走到各工位按 E 完成一道道工序：选料备木→制作琴身→装弦校音→打磨上漆，再到右侧面板出售乐器、升级工具、钻研制琴工艺、招学徒。木料与琴弦行情随时波动，小心打扰的故障。每天达成营收配额，12 天做成名匠乐器行！",
  "sim": {
    "days": 12,
    "dayLength": 68,
    "cash": 2600,
    "rent": 170,
    "rep": 50
  },
  "res": [
    {
      "key": "wood",
      "name": "木料",
      "ico": "🪵",
      "base": 0,
      "buy": false
    },
    {
      "key": "body",
      "name": "琴身",
      "ico": "🎸",
      "base": 0,
      "buy": false
    },
    {
      "key": "tuned",
      "name": "成琴",
      "ico": "🎻",
      "base": 0,
      "buy": false
    },
    {
      "key": "violin",
      "name": "名匠乐器",
      "ico": "🎼",
      "base": 40,
      "sell": true
    }
  ],
  "startInv": {
    "wood": 8
  },
  "stations": [
    {
      "key": "select",
      "name": "选料备木",
      "model": "crate",
      "x": -9,
      "z": -9,
      "color": "#a16207",
      "s": 1.3,
      "out": {
        "wood": 3
      },
      "cd": 2,
      "equip": "saw",
      "score": 6
    },
    {
      "key": "build",
      "name": "制作琴身",
      "model": "table",
      "x": -3,
      "z": -10,
      "color": "#b45309",
      "s": 1.3,
      "in": {
        "wood": 2
      },
      "out": {
        "body": 3
      },
      "cd": 2.2,
      "equip": "bench",
      "score": 8
    },
    {
      "key": "tune",
      "name": "装弦校音",
      "model": "machine",
      "x": 3,
      "z": -9,
      "color": "#2563eb",
      "s": 1.3,
      "in": {
        "body": 2
      },
      "out": {
        "tuned": 3
      },
      "cd": 2.4,
      "equip": "tuner",
      "score": 10
    },
    {
      "key": "polish",
      "name": "打磨上漆",
      "model": "sink",
      "x": 9,
      "z": -6,
      "color": "#16a34a",
      "s": 1.3,
      "in": {
        "tuned": 2
      },
      "out": {
        "violin": 3
      },
      "cd": 2.2,
      "equip": "polisher",
      "score": 9
    }
  ],
  "equipList": [
    {
      "key": "saw",
      "name": "精工锯",
      "ico": "🪚",
      "cost": 150,
      "max": 4
    },
    {
      "key": "bench",
      "name": "制琴工作台",
      "ico": "🛠️",
      "cost": 180,
      "max": 4
    },
    {
      "key": "tuner",
      "name": "校音仪",
      "ico": "🎛️",
      "cost": 230,
      "max": 4
    },
    {
      "key": "polisher",
      "name": "上漆抛光机",
      "ico": "✨",
      "cost": 210,
      "max": 3
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "season",
      "name": "木料干燥法",
      "ico": "🌬️",
      "cost": 440,
      "desc": "木料产量提升",
      "yield": 0.12
    },
    {
      "key": "varnish",
      "name": "虫胶漆配方",
      "ico": "🧪",
      "cost": 660,
      "desc": "琴身产量提升",
      "req": "season",
      "yield": 0.18
    },
    {
      "key": "acoustic",
      "name": "声学共鸣工艺",
      "ico": "🎵",
      "cost": 880,
      "desc": "乐器产量提升",
      "req": "varnish",
      "yield": 0.2
    },
    {
      "key": "master",
      "name": "名匠认证",
      "ico": "🏅",
      "cost": 1160,
      "desc": "乐器售价提升",
      "price": {
        "violin": 1.26
      },
      "req": "acoustic"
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
  "spoilRes": "violin",
  "hazards": 4,
  "hazardColor": "#b8c8cc",
  "decorCount": 16,
  "decorModels": [
    "barrel",
    "table",
    "shelf",
    "lamp"
  ],
  "decorColors": [
    "#8a6236",
    "#a16207",
    "#7a5a3c",
    "#f4c95d"
  ],
  "bonusModel": "coin",
  "bonusRes": "wood",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "街边小作坊"
    },
    {
      "p": 2,
      "day": 4,
      "name": "社区琴行"
    },
    {
      "p": 3,
      "day": 8,
      "name": "城市乐器厂",
      "research": "varnish",
      "desc": "虫胶漆落地"
    },
    {
      "p": 4,
      "day": 11,
      "name": "名匠乐器行",
      "research": "master",
      "desc": "名匠认证落地"
    }
  ],
  "events": [
    {
      "text": "音乐节临近，乐器售价 +30%",
      "priceMul": {
        "violin": 1.3
      }
    },
    {
      "text": "乐团订单到账 +¥170",
      "cash": 170
    },
    {
      "text": "木料受潮变形，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "名校弦乐团采购，乐器售价 +45%",
      "priceMul": {
        "violin": 1.45
      }
    },
    {
      "text": "乐器展销会 +¥130",
      "cash": 130
    },
    {
      "text": "工具检修支出 −¥120",
      "cash": -120
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "开张大吉",
      "ico": "🎻",
      "desc": "累计产出 10 件",
      "test": function (s, g) { return s.totalProduced >= 10; }
    },
    {
      "key": "seller",
      "name": "售琴能手",
      "ico": "🎼",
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
      "name": "学徒满员",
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
      "name": "名匠乐器行",
      "ico": "🏅",
      "desc": "进入阶段 4",
      "test": function (s, g) { return s.phase >= 4; }
    },
    {
      "key": "boss",
      "name": "乐器帝国",
      "ico": "👑",
      "desc": "第 12 天达成终局配额",
      "test": function (s, g) { return s.day >= 12 && s.today.rev >= s.quota; }
    }
  ]
});
})();
