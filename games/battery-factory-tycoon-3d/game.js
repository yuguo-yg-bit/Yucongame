(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D({
  "id": "battery-factory-tycoon-3d",
  "name": "电池制造大亨 3D",
  "en": "Battery Factory Tycoon 3D",
  "icon": "🔋",
  "seed": 84631,
  "world": {
    "mode": "third",
    "ground": "#2c3440",
    "playerColor": "#38bdf8",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "电池制造大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3000,
    "rent": 190,
    "rep": 50
  },
  "quota": {
    "base": 520,
    "grow": 112,
    "bonus": 155,
    "boss": 740
  },
  "maxWorkers": 3,
  "hireCost": 280,
  "workerWage": 48,
  "equipGain": 0.34,
  "hazards": 2,
  "decorCount": 18,
  "bonusModel": "coin",
  "desc": "第二视角亲手经营立体电池制造厂：采购锂矿石墨、提炼电极、卷绕注液、模组组装，12 天把一间小作坊做成动力电池巨头。",
  "ov": "你是电池厂的掌柜。摄像机随你在第二视角立体厂房移动，走到各工位按 E 逐步加工：正极提炼→负极涂布→卷绕封装→注液活化→模组组装，再到右侧面板采购原料、出售电池包动力电池、升级设备、研发技术、雇请工人。市场行情每天波动，每天达成营收配额，12 天做成动力电池巨头！",
  "res": [
    {
      "key": "lithium",
      "name": "锂矿",
      "ico": "🪨",
      "base": 8
    },
    {
      "key": "graphite",
      "name": "石墨",
      "ico": "⚫",
      "base": 7
    },
    {
      "key": "membrane",
      "name": "隔膜",
      "ico": "📄",
      "base": 9
    },
    {
      "key": "electrolyte",
      "name": "电解液",
      "ico": "💧",
      "base": 10
    },
    {
      "key": "cathode",
      "name": "正极粉",
      "ico": "🔴",
      "base": 0,
      "buy": false
    },
    {
      "key": "anode",
      "name": "负极粉",
      "ico": "⚫",
      "base": 0,
      "buy": false
    },
    {
      "key": "cell",
      "name": "电芯",
      "ico": "🔋",
      "base": 0,
      "buy": false
    },
    {
      "key": "pack",
      "name": "电池包",
      "ico": "🔋",
      "base": 220,
      "sell": true
    },
    {
      "key": "evpack",
      "name": "动力电池组",
      "ico": "⚡",
      "base": 420,
      "sell": true
    }
  ],
  "startInv": {
    "lithium": 12,
    "graphite": 10,
    "membrane": 8,
    "electrolyte": 8
  },
  "stations": [
    {
      "key": "refine",
      "name": "正极提炼",
      "model": "oven",
      "x": -9,
      "z": -9,
      "color": "#f59e0b",
      "s": 1.25,
      "in": {
        "lithium": 3
      },
      "out": {
        "cathode": 3
      },
      "cd": 2.2,
      "equip": "refine",
      "score": 8
    },
    {
      "key": "coat",
      "name": "负极涂布",
      "model": "machine",
      "x": -3,
      "z": -10,
      "color": "#38bdf8",
      "s": 1.3,
      "in": {
        "graphite": 2
      },
      "out": {
        "anode": 2
      },
      "cd": 2.6,
      "equip": "coat",
      "score": 11
    },
    {
      "key": "wind",
      "name": "卷绕封装",
      "model": "machine",
      "x": 3,
      "z": -9,
      "color": "#a3e635",
      "s": 1.2,
      "in": {
        "cathode": 2,
        "anode": 2,
        "membrane": 1
      },
      "out": {
        "cell": 2
      },
      "cd": 2.8,
      "equip": "wind",
      "score": 14
    },
    {
      "key": "fill",
      "name": "注液活化",
      "model": "sink",
      "x": 9,
      "z": -7,
      "color": "#f472b6",
      "s": 1.2,
      "in": {
        "cell": 2,
        "electrolyte": 1
      },
      "out": {
        "pack": 2
      },
      "cd": 3,
      "equip": "fill",
      "score": 16
    },
    {
      "key": "assemble",
      "name": "模组组装",
      "model": "table",
      "x": 0,
      "z": -4,
      "color": "#c084fc",
      "s": 1.2,
      "in": {
        "pack": 2,
        "membrane": 1
      },
      "out": {
        "evpack": 2
      },
      "cd": 3.2,
      "equip": "assemble",
      "score": 19
    }
  ],
  "equipList": [
    {
      "key": "refine",
      "name": "正极炉",
      "ico": "🔥",
      "cost": 180,
      "max": 4
    },
    {
      "key": "coat",
      "name": "涂布机",
      "ico": "🖌️",
      "cost": 220,
      "max": 4
    },
    {
      "key": "wind",
      "name": "卷绕机",
      "ico": "🌀",
      "cost": 250,
      "max": 4
    },
    {
      "key": "fill",
      "name": "注液机",
      "ico": "💉",
      "cost": 320,
      "max": 3
    },
    {
      "key": "assemble",
      "name": "组装线",
      "ico": "🏭",
      "cost": 370,
      "max": 3
    }
  ],
  "researchList": [
    {
      "key": "purity",
      "name": "提纯工艺",
      "ico": "🛠️",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "fast",
      "name": "快充技术",
      "ico": "⚡",
      "cost": 650,
      "desc": "电池包售价提升",
      "req": "purity",
      "price": {
        "pack": 1.26
      }
    },
    {
      "key": "solid",
      "name": "固态电池",
      "ico": "🧪",
      "cost": 870,
      "desc": "动力电池售价提升",
      "req": "fast",
      "price": {
        "evpack": 1.25
      }
    },
    {
      "key": "giga",
      "name": "超级工厂",
      "ico": "🌐",
      "cost": 1120,
      "desc": "产量大幅提升",
      "req": "solid",
      "yield": 0.2
    }
  ],
  "spoilRes": "evpack",
  "hazardColor": "#7a8a9a",
  "decorModels": [
    "machine",
    "crate",
    "lamp",
    "building"
  ],
  "decorColors": [
    "#427a5c",
    "#8a6236",
    "#f4c95d",
    "#5a6a72"
  ],
  "bonusRes": "lithium",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "手工电池坊"
    },
    {
      "p": 2,
      "day": 4,
      "name": "电池车间"
    },
    {
      "p": 3,
      "day": 8,
      "name": "新能源工厂",
      "research": "fast",
      "desc": "快充技术"
    },
    {
      "p": 4,
      "day": 11,
      "name": "动力电池巨头",
      "research": "giga",
      "desc": "超级工厂"
    }
  ],
  "events": [
    {
      "text": "新能源车热销，电池包 +30%",
      "priceMul": {
        "pack": 1.3
      }
    },
    {
      "text": "车企订金 +¥210",
      "cash": 210
    },
    {
      "text": "电解液泄漏，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "储能订单爆满，动力电池 +45%",
      "priceMul": {
        "evpack": 1.45
      }
    },
    {
      "text": "技术奖励 +¥150",
      "cash": 150
    },
    {
      "text": "锂矿涨价，支出 −¥120",
      "cash": -120
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "开张大吉",
      "ico": "🎬",
      "desc": "累计产出 10 件",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "销售冠军",
      "ico": "🏆",
      "desc": "累计售出 20 单",
      "test": function(s,g){return s.totalSold>=20;}
    },
    {
      "key": "rich",
      "name": "日营收破千",
      "ico": "💰",
      "desc": "单日营收 ≥1000",
      "test": function(s,g){return s.maxDayRev>=1000;}
    },
    {
      "key": "tech",
      "name": "研发全开",
      "ico": "🔬",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "团队满员",
      "ico": "👷",
      "desc": "雇佣 3 名员工",
      "test": function(s,g){return s.workers>=3;}
    },
    {
      "key": "fame",
      "name": "口碑大师",
      "ico": "⭐",
      "desc": "口碑达到 90",
      "test": function(s,g){return g.rep>=90;}
    },
    {
      "key": "brand",
      "name": "事业巅峰",
      "ico": "🌍",
      "desc": "进入阶段 4",
      "test": function(s,g){return s.phase>=4;}
    },
    {
      "key": "boss",
      "name": "行业巨头",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=days;}
    }
  ]
});
})();
