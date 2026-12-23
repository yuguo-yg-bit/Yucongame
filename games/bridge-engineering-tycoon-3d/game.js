(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "bridge-engineering-tycoon-3d",
  "name": "桥梁工程大亨 3D",
  "title": "桥梁工程大亨 3D",
  "seed": 95389,
  "quota": {
    "base": 620,
    "grow": 135,
    "bonus": 195,
    "boss": 900
  },
  "maxWorkers": 3,
  "hireCost": 360,
  "workerWage": 62,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "crystal",
  "bonusRes": "steel",
  "spoilRes": "deck",
  "hazardColor": "#eab308",
  "ground": "#4b6270",
  "playerColor": "#fbbf24",
  "decorModels": [
    "crate",
    "barrel",
    "cone",
    "lamp"
  ],
  "decorColors": [
    "#eab308",
    "#64748b",
    "#f97316",
    "#f4c95d"
  ],
  "res": [
    {
      "key": "survey",
      "name": "测绘图纸",
      "ico": "🗺️",
      "base": 6
    },
    {
      "key": "concrete",
      "name": "高标号混凝土",
      "ico": "🧱",
      "base": 5
    },
    {
      "key": "steel",
      "name": "桥梁钢构",
      "ico": "🔩",
      "base": 7
    },
    {
      "key": "cable",
      "name": "斜拉索材",
      "ico": "🧵",
      "base": 6
    },
    {
      "key": "asphalt",
      "name": "桥面沥青",
      "ico": "🛣️",
      "base": 5
    },
    {
      "key": "sensor",
      "name": "监测传感件",
      "ico": "📡",
      "base": 7
    },
    {
      "key": "footing",
      "name": "待检地基",
      "ico": "📐",
      "base": 0,
      "buy": false
    },
    {
      "key": "pier",
      "name": "桥墩主体",
      "ico": "🏗️",
      "base": 0,
      "buy": false
    },
    {
      "key": "deck",
      "name": "桥面结构",
      "ico": "🌉",
      "base": 0,
      "buy": false
    },
    {
      "key": "toll",
      "name": "通车许可",
      "ico": "🎫",
      "base": 0,
      "buy": false
    },
    {
      "key": "contract",
      "name": "跨江工程合同",
      "ico": "📑",
      "base": 200,
      "sell": true
    },
    {
      "key": "smart",
      "name": "智慧收费系统",
      "ico": "💳",
      "base": 230,
      "sell": true
    },
    {
      "key": "landmark",
      "name": "城市地标大桥",
      "ico": "🏆",
      "base": 270,
      "sell": true
    }
  ],
  "startInv": {
    "survey": 24,
    "concrete": 22,
    "steel": 22,
    "cable": 20,
    "asphalt": 20,
    "sensor": 18
  },
  "stations": [
    {
      "key": "surveySt",
      "name": "地形勘测",
      "model": "sign",
      "x": -9,
      "z": -9,
      "color": "#38bdf8",
      "s": 1.25,
      "cd": 2.2,
      "equip": "survey",
      "score": 10,
      "in": {
        "survey": 1,
        "concrete": 1
      },
      "out": {
        "footing": 2
      }
    },
    {
      "key": "pile",
      "name": "打桩基础",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#f97316",
      "s": 1.25,
      "cd": 2.3,
      "equip": "pile",
      "score": 11,
      "in": {
        "footing": 1,
        "concrete": 1
      },
      "out": {
        "pier": 2
      }
    },
    {
      "key": "truss",
      "name": "钢构架设",
      "model": "shelf",
      "x": 5,
      "z": -9,
      "color": "#eab308",
      "s": 1.2,
      "cd": 2.4,
      "equip": "truss",
      "score": 13,
      "in": {
        "pier": 1,
        "steel": 1,
        "cable": 1
      },
      "out": {
        "deck": 2
      }
    },
    {
      "key": "pave",
      "name": "桥面铺装",
      "model": "table",
      "x": 10,
      "z": -4,
      "color": "#64748b",
      "s": 1.25,
      "cd": 2.5,
      "equip": "pave",
      "score": 14,
      "in": {
        "deck": 1,
        "asphalt": 1
      },
      "out": {
        "toll": 2
      }
    },
    {
      "key": "contract",
      "name": "工程交付",
      "model": "counter",
      "x": 10,
      "z": 4,
      "color": "#f472b6",
      "s": 1.2,
      "cd": 2.7,
      "equip": "contract",
      "score": 16,
      "reqResearch": "contract",
      "in": {
        "toll": 1,
        "survey": 1
      },
      "out": {
        "contract": 2
      }
    },
    {
      "key": "smart",
      "name": "智能收费",
      "model": "cashier",
      "x": 3,
      "z": 10,
      "color": "#38bdf8",
      "s": 1.25,
      "cd": 2.9,
      "equip": "smart",
      "score": 18,
      "reqResearch": "smart",
      "in": {
        "toll": 1,
        "sensor": 1
      },
      "out": {
        "smart": 2
      }
    },
    {
      "key": "landmark",
      "name": "地标大桥",
      "model": "portal",
      "x": -5,
      "z": 9,
      "color": "#facc15",
      "s": 1.2,
      "cd": 3.1,
      "equip": "landmark",
      "score": 21,
      "reqResearch": "landmark",
      "in": {
        "smart": 1,
        "contract": 1,
        "cable": 1
      },
      "out": {
        "landmark": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "survey",
      "name": "三维测绘仪",
      "ico": "📡",
      "cost": 200,
      "max": 4
    },
    {
      "key": "pile",
      "name": "旋挖钻机",
      "ico": "⚙️",
      "cost": 250,
      "max": 4
    },
    {
      "key": "truss",
      "name": "架桥龙门吊",
      "ico": "🏗️",
      "cost": 290,
      "max": 4
    },
    {
      "key": "pave",
      "name": "沥青摊铺机",
      "ico": "🛣️",
      "cost": 310,
      "max": 4
    },
    {
      "key": "contract",
      "name": "工程交付部",
      "ico": "📑",
      "cost": 330,
      "max": 4
    },
    {
      "key": "smart",
      "name": "ETC 收费系统",
      "ico": "💳",
      "cost": 450,
      "max": 4
    },
    {
      "key": "landmark",
      "name": "景观照明设计院",
      "ico": "🌉",
      "cost": 530,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "safety",
      "name": "荷载安全体系",
      "ico": "🛡️",
      "cost": 420,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "contract",
      "name": "跨江总包资质",
      "ico": "📑",
      "cost": 640,
      "desc": "解锁工程交付",
      "req": "safety",
      "price": {
        "contract": 1.2
      }
    },
    {
      "key": "smart",
      "name": "智慧桥联网",
      "ico": "💳",
      "cost": 790,
      "desc": "解锁智能收费",
      "req": "contract"
    },
    {
      "key": "landmark",
      "name": "地标景观方案",
      "ico": "🏆",
      "cost": 1080,
      "desc": "解锁地标大桥",
      "req": "smart",
      "price": {
        "landmark": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "街巷修缮队"
    },
    {
      "p": 2,
      "day": 4,
      "name": "桥梁施工队"
    },
    {
      "p": 3,
      "day": 8,
      "name": "跨江工程公司",
      "research": "safety"
    },
    {
      "p": 4,
      "day": 11,
      "name": "桥梁建设集团",
      "research": "landmark",
      "desc": "承建跨海景观大桥"
    }
  ],
  "events": [
    {
      "text": "跨江工程招标开启，合同报价上涨",
      "priceMul": {
        "contract": 1.4
      }
    },
    {
      "text": "市政基建补贴拨付 +¥240",
      "cash": 240
    },
    {
      "text": "汛期水位上涨，工期延误疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "智慧交通示范项目落地，收费系统 +45%",
      "priceMul": {
        "smart": 1.45
      }
    },
    {
      "text": "钢材集采返点 +¥160",
      "cash": 160
    },
    {
      "text": "大型设备维保 −¥140",
      "cash": -140
    }
  ],
  "sim": {
    "days": 12,
    "dayLength": 76,
    "cash": 3900,
    "rent": 0,
    "rep": 50
  },
  "world": {
    "mode": "third",
    "ground": "#4b6270",
    "playerColor": "#fbbf24",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "achievements": [
    {
      "key": "first",
      "name": "初次开工",
      "ico": "🎯",
      "desc": "累计完成 10 次工位作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "工程交付",
      "ico": "📤",
      "desc": "累计完成 20 单出货",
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
      "name": "桥梁总工",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "工程铁军",
      "ico": "👷",
      "desc": "招募 3 名员工",
      "test": function(s,g){return s.workers>=3;}
    },
    {
      "key": "fame",
      "name": "金字口碑",
      "ico": "⭐",
      "desc": "口碑达到 80",
      "test": function(s,g){return g.rep>=80;}
    },
    {
      "key": "boss",
      "name": "建桥大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
