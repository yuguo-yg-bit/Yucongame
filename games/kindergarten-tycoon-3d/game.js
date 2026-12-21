(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "kindergarten-tycoon-3d",
  "name": "幼儿园大亨 3D",
  "en": "Kindergarten Tycoon 3D",
  "icon": "🧸",
  "seed": 82021,
  "world": {
    "mode": "third",
    "ground": "#2e2c1e",
    "playerColor": "#fde68a",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "幼儿园大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3800,
    "rent": 230,
    "rep": 50
  },
  "quota": {
    "base": 640,
    "grow": 135,
    "bonus": 180,
    "boss": 880
  },
  "maxWorkers": 3,
  "hireCost": 340,
  "workerWage": 60,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "desc": "第二视角亲手经营立体幼儿园：采购玩具绘本、晨检查体、主题活动、课堂教学、图书阅角、家长接送，12 天把社区小托班做成全城口碑幼教名园。",
  "ov": "你是一家社区幼儿园的园长。摄像机随你在第二视角立体园区移动，走到各工位按 E 逐步推进：晨检台→备课室→主题教室→活动室→家长吧，再到右侧面板采购玩具与绘本、出售晨检服务与主题课、升级设备、研发蒙氏与奥尔夫课程、招募幼师。每天来客与预算都在变化，达成营收配额，12 天做成全城口碑幼教名园！",
  "res": [
    {
      "key": "toy",
      "name": "玩具",
      "ico": "🧸",
      "base": 14
    },
    {
      "key": "book",
      "name": "绘本",
      "ico": "📖",
      "base": 8
    },
    {
      "key": "lesson",
      "name": "备课案",
      "ico": "📝",
      "base": 0,
      "buy": false
    },
    {
      "key": "activity",
      "name": "活动卡",
      "ico": "🎨",
      "base": 0,
      "buy": false
    },
    {
      "key": "care",
      "name": "晨检服务",
      "ico": "🩺",
      "base": 260,
      "sell": true
    },
    {
      "key": "course",
      "name": "主题课",
      "ico": "🎓",
      "base": 180,
      "sell": true
    },
    {
      "key": "combo",
      "name": "成长礼包",
      "ico": "🎁",
      "base": 220,
      "sell": true
    }
  ],
  "startInv": {
    "toy": 20,
    "book": 10
  },
  "stations": [
    {
      "key": "check",
      "name": "晨检台",
      "model": "counter",
      "x": -9,
      "z": -9,
      "color": "#fde68a",
      "s": 1.25,
      "in": {
        "toy": 2
      },
      "out": {
        "lesson": 3
      },
      "cd": 2.4,
      "equip": "check",
      "score": 9
    },
    {
      "key": "prep",
      "name": "备课室",
      "model": "table",
      "x": -2,
      "z": -10,
      "color": "#fb923c",
      "s": 1.3,
      "in": {
        "lesson": 3
      },
      "out": {
        "activity": 3
      },
      "cd": 2.6,
      "equip": "prep",
      "score": 12
    },
    {
      "key": "teach",
      "name": "主题教室",
      "model": "shelf",
      "x": 5,
      "z": -9,
      "color": "#60a5fa",
      "s": 1.3,
      "in": {
        "activity": 3
      },
      "out": {
        "care": 3
      },
      "cd": 2.7,
      "equip": "teach",
      "score": 14
    },
    {
      "key": "art",
      "name": "活动室",
      "model": "slide",
      "x": 10,
      "z": -4,
      "color": "#f472b6",
      "s": 1.35,
      "in": {
        "toy": 1,
        "book": 2
      },
      "out": {
        "course": 3
      },
      "cd": 2.9,
      "equip": "art",
      "score": 15
    },
    {
      "key": "parent",
      "name": "家长吧",
      "model": "cashier",
      "x": 10,
      "z": 4,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "care": 2,
        "course": 1
      },
      "out": {
        "combo": 3
      },
      "cd": 3,
      "equip": "parent",
      "score": 16,
      "reqResearch": "parent"
    }
  ],
  "equipList": [
    {
      "key": "check",
      "name": "晨检台",
      "ico": "🩺",
      "cost": 200,
      "max": 4
    },
    {
      "key": "prep",
      "name": "备课室",
      "ico": "📝",
      "cost": 260,
      "max": 4
    },
    {
      "key": "teach",
      "name": "主题教室",
      "ico": "🎓",
      "cost": 340,
      "max": 4
    },
    {
      "key": "art",
      "name": "活动室",
      "ico": "🎨",
      "cost": 400,
      "max": 4
    },
    {
      "key": "parent",
      "name": "家长吧",
      "ico": "🎁",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "montessori",
      "name": "蒙台梭利",
      "ico": "🧠",
      "cost": 420,
      "desc": "全线教学效率提升",
      "yield": 0.12
    },
    {
      "key": "orff",
      "name": "奥尔夫音乐",
      "ico": "🎵",
      "cost": 650,
      "desc": "教学效率提升",
      "req": "montessori",
      "yield": 0.14
    },
    {
      "key": "parent",
      "name": "家长系统",
      "ico": "💳",
      "cost": 880,
      "desc": "解锁家长吧"
    },
    {
      "key": "chain",
      "name": "连锁幼教",
      "ico": "🌐",
      "cost": 1100,
      "desc": "主题课与礼包售价提升",
      "req": "parent",
      "price": {
        "course": 1.25,
        "combo": 1.3
      }
    }
  ],
  "spoilRes": "lesson",
  "hazardColor": "#d8c8a8",
  "decorModels": [
    "chair",
    "table",
    "lamp",
    "sign"
  ],
  "decorColors": [
    "#f472b6",
    "#9a6b40",
    "#f4c95d",
    "#1f6b45"
  ],
  "bonusRes": "toy",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区小托班"
    },
    {
      "p": 2,
      "day": 4,
      "name": "精品幼儿园"
    },
    {
      "p": 3,
      "day": 8,
      "name": "连锁幼教",
      "research": "orff"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城口碑名园",
      "research": "chain",
      "desc": "幼教名园"
    }
  ],
  "events": [
    {
      "text": "亲子活动日，采购成本下降",
      "cash": 180
    },
    {
      "text": "幼教补贴到账 +¥240",
      "cash": 240
    },
    {
      "text": "连续开园，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "主题课热报，售价 +45%",
      "priceMul": {
        "course": 1.45
      }
    },
    {
      "text": "家长口碑推荐 +¥160",
      "cash": 160
    },
    {
      "text": "水电租金上涨 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "开园首日",
      "ico": "🧸",
      "desc": "累计完成 10 次处置",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "出课标杆",
      "ico": "🎓",
      "desc": "累计售出 20 件成品",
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
      "name": "幼教先锋",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "幼师满员",
      "ico": "👷",
      "desc": "招募 3 名幼师",
      "test": function(s,g){return s.workers>=3;}
    },
    {
      "key": "fame",
      "name": "金牌口碑",
      "ico": "⭐",
      "desc": "口碑达到 80",
      "test": function(s,g){return g.rep>=80;}
    },
    {
      "key": "boss",
      "name": "幼教大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
