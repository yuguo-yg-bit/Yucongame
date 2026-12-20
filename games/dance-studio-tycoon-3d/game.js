(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
    "id": "dance-studio-tycoon-3d",
    "name": "舞蹈工作室大亨 3D",
    "en": "Dance Studio Tycoon 3D",
    "icon": "💃",
    "seed": 66209,
    "world": {
      "mode": "third",
      "ground": "#3a2440",
      "playerColor": "#f9a8d4",
      "size": 20,
      "start": [
        0,
        15
      ],
      "fogStart": 30,
      "fogEnd": 96
    },
    "title": "舞蹈工作室大亨 3D",
    "sim": {
      "days": 12,
      "dayLength": 74,
      "cash": 3400,
      "rent": 200,
      "rep": 50
    },
    "quota": {
      "base": 600,
      "grow": 125,
      "bonus": 170,
      "boss": 820
    },
    "maxWorkers": 3,
    "hireCost": 300,
    "workerWage": 56,
    "equipGain": 0.34,
    "hazards": 3,
    "decorCount": 16,
    "bonusModel": "coin",
    "desc": "第二视角亲手经营立体舞蹈工作室：招生宣传、基础训练、进阶编舞、舞台演出、录播课程、赛事夺冠，12 天把社区教室做成城市舞蹈名校。",
    "ov": "你是舞蹈工作室主理人。摄像机随你在第二视角立体场馆移动，走到各工位按 E 逐步推进：前台招生→基础教室→进阶教室→排练舞台→录播间→赛场，再到右侧面板采购宣传单、出售课程包与奖杯、升级教室、研发教学方案、招募教练。每天学员热度与赛事行情都在变化，达成营收配额，12 天做成舞蹈名校！",
    "res": [
      {
        "key": "flyer",
        "name": "宣传单",
        "ico": "📄",
        "base": 8
      },
      {
        "key": "student",
        "name": "学员",
        "ico": "🧑‍🎓",
        "base": 0,
        "buy": false
      },
      {
        "key": "basic",
        "name": "基础课",
        "ico": "🩰",
        "base": 0,
        "buy": false
      },
      {
        "key": "advanced",
        "name": "进阶课",
        "ico": "💃",
        "base": 0,
        "buy": false
      },
      {
        "key": "show",
        "name": "演出",
        "ico": "🎭",
        "base": 0,
        "buy": false
      },
      {
        "key": "course",
        "name": "课程包",
        "ico": "🎟️",
        "base": 160,
        "sell": true
      },
      {
        "key": "trophy",
        "name": "奖杯",
        "ico": "🏆",
        "base": 240,
        "sell": true
      }
    ],
    "startInv": {
      "flyer": 20
    },
    "stations": [
      {
        "key": "front",
        "name": "前台",
        "model": "counter",
        "x": -9,
        "z": -9,
        "color": "#f9a8d4",
        "s": 1.3,
        "in": {
          "flyer": 2
        },
        "out": {
          "student": 3
        },
        "cd": 2.4,
        "equip": "front",
        "score": 9
      },
      {
        "key": "basic",
        "name": "基础教室",
        "model": "table",
        "x": -2,
        "z": -10,
        "color": "#f472b6",
        "s": 1.3,
        "in": {
          "student": 3
        },
        "out": {
          "basic": 3
        },
        "cd": 2.6,
        "equip": "basic",
        "score": 12
      },
      {
        "key": "adv",
        "name": "进阶教室",
        "model": "machine",
        "x": 5,
        "z": -9,
        "color": "#c084fc",
        "s": 1.3,
        "in": {
          "basic": 3
        },
        "out": {
          "advanced": 3
        },
        "cd": 2.7,
        "equip": "adv",
        "score": 14
      },
      {
        "key": "stage",
        "name": "排练舞台",
        "model": "building",
        "x": 10,
        "z": -4,
        "color": "#a78bfa",
        "s": 1.3,
        "in": {
          "advanced": 3
        },
        "out": {
          "show": 3
        },
        "cd": 2.8,
        "equip": "stage",
        "score": 15
      },
      {
        "key": "record",
        "name": "录播间",
        "model": "shelf",
        "x": 10,
        "z": 4,
        "color": "#fb7185",
        "s": 1.3,
        "in": {
          "show": 2
        },
        "out": {
          "course": 3
        },
        "cd": 3.0,
        "equip": "record",
        "score": 16
      },
      {
        "key": "contest",
        "name": "赛场",
        "model": "sign",
        "x": 2,
        "z": 9,
        "color": "#f4c95d",
        "s": 1.3,
        "in": {
          "show": 3
        },
        "out": {
          "trophy": 3
        },
        "cd": 3.1,
        "equip": "contest",
        "score": 17,
        "reqResearch": "star"
      }
    ],
    "equipList": [
      {
        "key": "front",
        "name": "前台",
        "ico": "📋",
        "cost": 200,
        "max": 4
      },
      {
        "key": "basic",
        "name": "基础教室",
        "ico": "🩰",
        "cost": 260,
        "max": 4
      },
      {
        "key": "adv",
        "name": "进阶教室",
        "ico": "💃",
        "cost": 340,
        "max": 4
      },
      {
        "key": "stage",
        "name": "排练舞台",
        "ico": "🎭",
        "cost": 420,
        "max": 4
      },
      {
        "key": "record",
        "name": "录播间",
        "ico": "🎥",
        "cost": 480,
        "max": 4
      },
      {
        "key": "contest",
        "name": "赛场",
        "ico": "🏆",
        "cost": 540,
        "max": 4
      }
    ],
    "researchList": [
      {
        "key": "teach",
        "name": "教学法",
        "ico": "📘",
        "cost": 420,
        "desc": "全线产量提升",
        "yield": 0.12
      },
      {
        "key": "choreo",
        "name": "编舞术",
        "ico": "✨",
        "cost": 660,
        "desc": "产量提升",
        "req": "teach",
        "yield": 0.14
      },
      {
        "key": "star",
        "name": "明星学员",
        "ico": "🌟",
        "cost": 900,
        "desc": "解锁赛场",
        "req": "choreo"
      },
      {
        "key": "brand",
        "name": "舞蹈品牌",
        "ico": "🏅",
        "cost": 1120,
        "desc": "课程包与奖杯售价提升",
        "req": "star",
        "price": {
          "course": 1.25,
          "trophy": 1.3
        }
      }
    ],
    "spoilRes": "basic",
    "hazardColor": "#d8c0d8",
    "decorModels": [
      "sign",
      "lamp",
      "crate",
      "barrel"
    ],
    "decorColors": [
      "#7a4a70",
      "#8a6a90",
      "#5a4a6a",
      "#6a5a7a"
    ],
    "bonusRes": "flyer",
    "phases": [
      {
        "p": 1,
        "day": 1,
        "name": "社区教室"
      },
      {
        "p": 2,
        "day": 4,
        "name": "培训机构"
      },
      {
        "p": 3,
        "day": 8,
        "name": "舞蹈中心",
        "research": "choreo"
      },
      {
        "p": 4,
        "day": 11,
        "name": "艺术名校",
        "research": "brand",
        "desc": "明星摇篮"
      }
    ],
    "events": [
      {
        "text": " 汇演季来临，课程包 +30%",
        "priceMul": {
          "course": 1.3
        }
      },
      {
        "text": " 学员报名定金 +¥240",
        "cash": 240
      },
      {
        "text": " 集训连日，疲劳 +20",
        "fatigue": 20
      },
      {
        "text": " 赛事奖杯热卖，售价 +45%",
        "priceMul": {
          "trophy": 1.45
        }
      },
      {
        "text": " 社区补贴 +¥160",
        "cash": 160
      },
      {
        "text": " 场地维护，支出 −¥130",
        "cash": -130
      }
    ],
    "achievements": [
      {
        "key": "first",
        "name": "首次开课",
        "ico": "💃",
        "desc": "累计完成 10 次加工",
        "test": function(s,g){return s.totalProduced>=10;}
      },
      {
        "key": "seller",
        "name": "课程热卖",
        "ico": "🎟️",
        "desc": "累计出货 20 单",
        "test": function(s,g){return s.totalSold>=20;}
      },
      {
        "key": "rich",
        "name": "单日营收破千",
        "ico": "💰",
        "desc": "单日营收 ≥1000",
        "test": function(s,g){return s.maxDayRev>=1000;}
      },
      {
        "key": "tech",
        "name": "金牌编舞",
        "ico": "🧪",
        "desc": "完成全部 4 项研发",
        "test": function(s,g){return Object.keys(s.research).length>=4;}
      },
      {
        "key": "staff",
        "name": "团队满员",
        "ico": "👷",
        "desc": "招募 3 名教练",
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
        "name": "舞蹈大亨",
        "ico": "👑",
        "desc": "完成 12 天经营",
        "test": function(s,g){return s.finished&&s.day>=12;}
      }
    ]
  }
  );
})();
