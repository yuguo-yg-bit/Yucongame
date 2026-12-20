(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "ice-hockey-tycoon-3d",
  "name": "冰球俱乐部大亨 3D",
  "en": "Ice Hockey Club Tycoon 3D",
  "icon": "🏒",
  "seed": 77021,
  "world": {
    "mode": "third",
    "ground": "#162a3a",
    "playerColor": "#7dd3fc",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "冰球俱乐部大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3600,
    "rent": 220,
    "rep": 50
  },
  "quota": {
    "base": 620,
    "grow": 130,
    "bonus": 175,
    "boss": 840
  },
  "maxWorkers": 3,
  "hireCost": 320,
  "workerWage": 58,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "desc": "第二视角亲手经营立体冰球俱乐部：青训招募、体能训练、战术磨合、主场赛事、商业开发，12 天把社区球队做成冰球豪门。",
  "ov": "你是冰球俱乐部总经理。摄像机随你在第二视角立体球馆移动，走到各工位按 E 逐步运营：青训→训练→战术→赛事，再到右侧面板采购物资、出售门票与纪念品、升级场馆、研发战术、招募教练。每天行情与赛程都在变化，达成营收配额，12 天做成冰球豪门！",
  "res": [
    {
      "key": "rookie",
      "name": "青训苗子",
      "ico": "🧒",
      "base": 14
    },
    {
      "key": "train",
      "name": "训练成果",
      "ico": "💪",
      "base": 0,
      "buy": false
    },
    {
      "key": "tactic",
      "name": "战术方案",
      "ico": "📋",
      "base": 0,
      "buy": false
    },
    {
      "key": "match",
      "name": "赛事战报",
      "ico": "🏆",
      "base": 0,
      "buy": false
    },
    {
      "key": "ticket",
      "name": "门票收入",
      "ico": "🎟️",
      "base": 150,
      "sell": true
    },
    {
      "key": "merch",
      "name": "冠军纪念品",
      "ico": "🏅",
      "base": 240,
      "sell": true
    }
  ],
  "startInv": {
    "rookie": 20
  },
  "stations": [
    {
      "key": "academy",
      "name": "青训营",
      "model": "building",
      "x": -9,
      "z": -9,
      "color": "#7dd3fc",
      "s": 1.25,
      "in": {
        "rookie": 2
      },
      "out": {
        "train": 3
      },
      "cd": 2.4,
      "equip": "academy",
      "score": 9
    },
    {
      "key": "gym",
      "name": "体能馆",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#38bdf8",
      "s": 1.3,
      "in": {
        "train": 3
      },
      "out": {
        "tactic": 3
      },
      "cd": 2.6,
      "equip": "gym",
      "score": 12
    },
    {
      "key": "board",
      "name": "战术室",
      "model": "table",
      "x": 5,
      "z": -9,
      "color": "#818cf8",
      "s": 1.3,
      "in": {
        "tactic": 3
      },
      "out": {
        "match": 3
      },
      "cd": 2.7,
      "equip": "board",
      "score": 14
    },
    {
      "key": "arena",
      "name": "主场馆",
      "model": "building",
      "x": 10,
      "z": -4,
      "color": "#f472b6",
      "s": 1.35,
      "in": {
        "match": 3
      },
      "out": {
        "ticket": 3
      },
      "cd": 2.7,
      "equip": "arena",
      "score": 14
    },
    {
      "key": "shop",
      "name": "纪念品店",
      "model": "counter",
      "x": 10,
      "z": 4,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "ticket": 2
      },
      "out": {
        "merch": 3
      },
      "cd": 3,
      "equip": "shop",
      "score": 16,
      "reqResearch": "brand"
    }
  ],
  "equipList": [
    {
      "key": "academy",
      "name": "青训营",
      "ico": "🏟️",
      "cost": 200,
      "max": 4
    },
    {
      "key": "gym",
      "name": "体能馆",
      "ico": "💪",
      "cost": 260,
      "max": 4
    },
    {
      "key": "board",
      "name": "战术室",
      "ico": "📋",
      "cost": 340,
      "max": 4
    },
    {
      "key": "arena",
      "name": "主场馆",
      "ico": "🏒",
      "cost": 400,
      "max": 4
    },
    {
      "key": "shop",
      "name": "纪念品店",
      "ico": "🛍️",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "fit",
      "name": "科学体能",
      "ico": "🧬",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "tactics",
      "name": "战术体系",
      "ico": "📋",
      "cost": 650,
      "desc": "产量提升",
      "req": "fit",
      "yield": 0.14
    },
    {
      "key": "brand",
      "name": "俱乐部品牌",
      "ico": "🏅",
      "cost": 880,
      "desc": "解锁纪念品店",
      "req": "tactics"
    },
    {
      "key": "media",
      "name": "转播运营",
      "ico": "📺",
      "cost": 1100,
      "desc": "门票与纪念品售价提升",
      "req": "brand",
      "price": {
        "ticket": 1.25,
        "merch": 1.3
      }
    }
  ],
  "spoilRes": "tactic",
  "hazardColor": "#b8c8cc",
  "decorModels": [
    "ice",
    "crate",
    "barrel",
    "machine"
  ],
  "decorColors": [
    "#3b7a9a",
    "#4a6a8a",
    "#5b7a9a",
    "#5b6a8a"
  ],
  "bonusRes": "rookie",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区球队"
    },
    {
      "p": 2,
      "day": 4,
      "name": "城市联赛"
    },
    {
      "p": 3,
      "day": 8,
      "name": "职业联盟",
      "research": "tactics"
    },
    {
      "p": 4,
      "day": 11,
      "name": "冰球豪门",
      "research": "media",
      "desc": "冠军之师"
    }
  ],
  "events": [
    {
      "text": " 主场德比周，门票 +30%",
      "priceMul": {
        "ticket": 1.3
      }
    },
    {
      "text": " 联盟专项拨款 +¥240",
      "cash": 240
    },
    {
      "text": " 连续客场，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": " 纪念品热卖，售价 +45%",
      "priceMul": {
        "merch": 1.45
      }
    },
    {
      "text": " 冰场补贴 +¥160",
      "cash": 160
    },
    {
      "text": " 装备涨价，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
      {
        "key": "first",
        "name": "首场胜利",
        "ico": "🏒",
        "desc": "累计完成 10 次加工",
        "test": function(s,g){return s.totalProduced>=10;}
      },
      {
        "key": "seller",
        "name": "门票热卖",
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
        "name": "科技强队",
        "ico": "🧪",
        "desc": "完成全部 4 项研发",
        "test": function(s,g){return Object.keys(s.research).length>=4;}
      },
      {
        "key": "staff",
        "name": "教练满员",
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
        "name": "冰球大亨",
        "ico": "👑",
        "desc": "完成 12 天经营",
        "test": function(s,g){return s.finished&&s.day>=12;}
      }
    ]
}
  );
})();
