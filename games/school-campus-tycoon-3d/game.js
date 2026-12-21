(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "school-campus-tycoon-3d",
  "name": "校园大亨 3D",
  "en": "School Campus Tycoon 3D",
  "icon": "🏫",
  "seed": 72011,
  "world": {
    "mode": "third",
    "ground": "#163a2a",
    "playerColor": "#a3e635",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "校园大亨 3D",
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
  "desc": "第二视角亲手经营立体校园：招生分班、课堂教学、考核评估、升学输送、毕业典礼、校友回馈，12 天把社区学堂做成全城瞩目的名校地标。",
  "ov": "你是一所社区的校长。摄像机随你在第二视角立体校园移动，走到各工位按 E 逐步推进：招生→排课→授课→考核→升学→毕业典礼，再到右侧面板采购生源、出售优秀毕业生与校友捐赠、升级教室、研发精品教材与智慧课堂、招募教师。每天招生与预算都在变化，达成升学配额，12 天做成全城名校！",
  "res": [
    {
      "key": "enroll",
      "name": "生源指标",
      "ico": "🎓",
      "base": 16
    },
    {
      "key": "schedule",
      "name": "课程表",
      "ico": "📅",
      "base": 0,
      "buy": false
    },
    {
      "key": "lesson",
      "name": "授课成果",
      "ico": "📚",
      "base": 0,
      "buy": false
    },
    {
      "key": "grade",
      "name": "学业评估",
      "ico": "📝",
      "base": 0,
      "buy": false
    },
    {
      "key": "graduate",
      "name": "优秀毕业生",
      "ico": "🎓",
      "base": 280,
      "sell": true
    },
    {
      "key": "donation",
      "name": "校友捐赠",
      "ico": "💰",
      "base": 220,
      "sell": true
    }
  ],
  "startInv": {
    "enroll": 20
  },
  "stations": [
    {
      "key": "office",
      "name": "招生办",
      "model": "table",
      "x": -9,
      "z": -9,
      "color": "#fbbf24",
      "s": 1.25,
      "in": {
        "enroll": 2
      },
      "out": {
        "schedule": 3
      },
      "cd": 2.4,
      "equip": "office",
      "score": 9
    },
    {
      "key": "class",
      "name": "教室",
      "model": "counter",
      "x": -2,
      "z": -10,
      "color": "#60a5fa",
      "s": 1.3,
      "in": {
        "schedule": 3
      },
      "out": {
        "lesson": 3
      },
      "cd": 2.6,
      "equip": "class",
      "score": 12
    },
    {
      "key": "lab",
      "name": "教研室",
      "model": "machine",
      "x": 5,
      "z": -9,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "lesson": 3
      },
      "out": {
        "grade": 3
      },
      "cd": 2.7,
      "equip": "lab",
      "score": 14
    },
    {
      "key": "exam",
      "name": "考场",
      "model": "cashier",
      "x": 10,
      "z": -4,
      "color": "#34d399",
      "s": 1.35,
      "in": {
        "grade": 3
      },
      "out": {
        "graduate": 3
      },
      "cd": 3,
      "equip": "exam",
      "score": 16
    },
    {
      "key": "ceremony",
      "name": "礼堂",
      "model": "building",
      "x": 10,
      "z": 4,
      "color": "#c084fc",
      "s": 1.3,
      "in": {
        "graduate": 2
      },
      "out": {
        "donation": 3
      },
      "cd": 3,
      "equip": "ceremony",
      "score": 16,
      "reqResearch": "alumni"
    }
  ],
  "equipList": [
    {
      "key": "office",
      "name": "招生办",
      "ico": "🎓",
      "cost": 200,
      "max": 4
    },
    {
      "key": "class",
      "name": "教室",
      "ico": "📚",
      "cost": 260,
      "max": 4
    },
    {
      "key": "lab",
      "name": "教研室",
      "ico": "🔬",
      "cost": 340,
      "max": 4
    },
    {
      "key": "exam",
      "name": "考场",
      "ico": "📝",
      "cost": 400,
      "max": 4
    },
    {
      "key": "ceremony",
      "name": "礼堂",
      "ico": "🏆",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "textbook",
      "name": "精品教材",
      "ico": "📖",
      "cost": 420,
      "desc": "全线教学效率提升",
      "yield": 0.12
    },
    {
      "key": "eclass",
      "name": "智慧课堂",
      "ico": "💻",
      "cost": 650,
      "desc": "教学效率提升",
      "req": "textbook",
      "yield": 0.14
    },
    {
      "key": "alumni",
      "name": "校友会",
      "ico": "🤝",
      "cost": 880,
      "desc": "解锁毕业典礼"
    },
    {
      "key": "ivy",
      "name": "常春藤联盟",
      "ico": "🌐",
      "cost": 1100,
      "desc": "毕业生与捐赠售价提升",
      "req": "alumni",
      "price": {
        "graduate": 1.25,
        "donation": 1.3
      }
    }
  ],
  "spoilRes": "grade",
  "hazardColor": "#8fa5bd",
  "decorModels": [
    "building",
    "lamp",
    "sign",
    "crate"
  ],
  "decorColors": [
    "#2b4a3a",
    "#3a5a42",
    "#1f3a2c",
    "#5a4a3a"
  ],
  "bonusRes": "enroll",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区学堂"
    },
    {
      "p": 2,
      "day": 4,
      "name": "城市学校"
    },
    {
      "p": 3,
      "day": 8,
      "name": "重点中学",
      "research": "eclass"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城名校",
      "research": "ivy",
      "desc": "教育地标"
    }
  ],
  "events": [
    {
      "text": "招生季来临，生源充足",
      "cash": 200
    },
    {
      "text": "教育拨款到账 +¥240",
      "cash": 240
    },
    {
      "text": "连续备课，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "升学率是升，捐赠 +45%",
      "priceMul": {
        "donation": 1.45
      }
    },
    {
      "text": "校友回访 +¥160",
      "cash": 160
    },
    {
      "text": "校舍维修支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首任校长",
      "ico": "🎓",
      "desc": "累计完成 10 次处置",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "升学标杆",
      "ico": "📝",
      "desc": "累计输送 20 名毕业生",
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
      "name": "教育先锋",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "名师满员",
      "ico": "👷",
      "desc": "招募 3 名教师",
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
      "name": "教育大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
