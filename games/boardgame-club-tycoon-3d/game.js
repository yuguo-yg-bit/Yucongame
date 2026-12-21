(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "boardgame-club-tycoon-3d",
  "name": "桌游俱乐部大亨 3D",
  "en": "Board Game Club Tycoon 3D",
  "icon": "🎲",
  "seed": 81237,
  "world": {
    "mode": "third",
    "ground": "#2a2340",
    "playerColor": "#fde047",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "桌游俱乐部大亨 3D",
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
  "desc": "第二视角亲手经营立体桌游俱乐部：采购桌游、规则教学、组局对局、举办赛事、会员运营、周边售卖，12 天把小活动室做成全城爆火的桌游地标。",
  "ov": "你是桌游俱乐部主理人。摄像机随你在第二视角立体场馆移动，走到各工位按 E 逐步推进：采购→教学→组局→对局→赛事→会员运营，再到右侧面板采购桌游、出售会员卡与周边、升级工位、研发规则精通与社群运营、招募主持人。每天玩家口味与赛事热度都在变化，达成营收配额，12 天做成桌游地标！",
  "res": [
    {
      "key": "gamebox",
      "name": "桌游盒",
      "ico": "🎲",
      "base": 15
    },
    {
      "key": "teach",
      "name": "规则教学",
      "ico": "📖",
      "base": 0,
      "buy": false
    },
    {
      "key": "group",
      "name": "组局名单",
      "ico": "👥",
      "base": 0,
      "buy": false
    },
    {
      "key": "match",
      "name": "精彩对局",
      "ico": "♟️",
      "base": 0,
      "buy": false
    },
    {
      "key": "event",
      "name": "主题赛事",
      "ico": "🏆",
      "base": 0,
      "buy": false
    },
    {
      "key": "member",
      "name": "会员卡",
      "ico": "💳",
      "base": 240,
      "sell": true
    },
    {
      "key": "merch",
      "name": "桌游周边",
      "ico": "🎁",
      "base": 180,
      "sell": true
    }
  ],
  "startInv": {
    "gamebox": 20
  },
  "stations": [
    {
      "key": "library",
      "name": "桌游库",
      "model": "shelf",
      "x": -9,
      "z": -9,
      "color": "#fde047",
      "s": 1.25,
      "in": {
        "gamebox": 2
      },
      "out": {
        "teach": 3
      },
      "cd": 2.4,
      "equip": "library",
      "score": 9
    },
    {
      "key": "tutorial",
      "name": "教学台",
      "model": "table",
      "x": -2,
      "z": -10,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "teach": 3
      },
      "out": {
        "group": 3
      },
      "cd": 2.6,
      "equip": "tutorial",
      "score": 12
    },
    {
      "key": "matching",
      "name": "组局区",
      "model": "counter",
      "x": 5,
      "z": -9,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "group": 3
      },
      "out": {
        "match": 3
      },
      "cd": 2.7,
      "equip": "matching",
      "score": 14
    },
    {
      "key": "tournament",
      "name": "赛事台",
      "model": "machine",
      "x": 10,
      "z": -4,
      "color": "#c084fc",
      "s": 1.35,
      "in": {
        "match": 3
      },
      "out": {
        "event": 3
      },
      "cd": 2.7,
      "equip": "tournament",
      "score": 14
    },
    {
      "key": "membership",
      "name": "会员部",
      "model": "building",
      "x": 10,
      "z": 4,
      "color": "#f472b6",
      "s": 1.3,
      "in": {
        "event": 3
      },
      "out": {
        "member": 3
      },
      "cd": 3,
      "equip": "membership",
      "score": 16
    },
    {
      "key": "merchshop",
      "name": "周边柜",
      "model": "cashier",
      "x": 2,
      "z": 8,
      "color": "#60a5fa",
      "s": 1.3,
      "in": {
        "member": 2
      },
      "out": {
        "merch": 3
      },
      "cd": 3,
      "equip": "merchshop",
      "score": 16,
      "reqResearch": "community"
    }
  ],
  "equipList": [
    {
      "key": "library",
      "name": "桌游库",
      "ico": "🎲",
      "cost": 200,
      "max": 4
    },
    {
      "key": "tutorial",
      "name": "教学台",
      "ico": "📖",
      "cost": 260,
      "max": 4
    },
    {
      "key": "matching",
      "name": "组局区",
      "ico": "👥",
      "cost": 340,
      "max": 4
    },
    {
      "key": "tournament",
      "name": "赛事台",
      "ico": "🏆",
      "cost": 400,
      "max": 4
    },
    {
      "key": "membership",
      "name": "会员部",
      "ico": "💳",
      "cost": 460,
      "max": 4
    },
    {
      "key": "merchshop",
      "name": "周边柜",
      "ico": "🎁",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "rules",
      "name": "规则精通",
      "ico": "🧠",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "fandom",
      "name": "社群运营",
      "ico": "💬",
      "cost": 650,
      "desc": "产量提升",
      "req": "rules",
      "yield": 0.14
    },
    {
      "key": "community",
      "name": "社群品牌",
      "ico": "🏅",
      "cost": 880,
      "desc": "解锁桌游周边柜",
      "req": "fandom"
    },
    {
      "key": "league",
      "name": "连锁联赛",
      "ico": "🌐",
      "cost": 1100,
      "desc": "会员卡与周边售价提升",
      "req": "community",
      "price": {
        "member": 1.25,
        "merch": 1.3
      }
    }
  ],
  "spoilRes": "teach",
  "hazardColor": "#b8a8c8",
  "decorModels": [
    "sign",
    "lamp",
    "crate",
    "barrel"
  ],
  "decorColors": [
    "#4a3b66",
    "#5a4a7a",
    "#3a2e52",
    "#6a5a3a"
  ],
  "bonusRes": "gamebox",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区桌游活动室"
    },
    {
      "p": 2,
      "day": 4,
      "name": "城市桌游俱乐部"
    },
    {
      "p": 3,
      "day": 8,
      "name": "连锁桌游公社",
      "research": "fandom"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城桌游地标",
      "research": "league",
      "desc": "玩家云集"
    }
  ],
  "events": [
    {
      "text": " 桌游展周，会员卡价 +30%",
      "priceMul": {
        "member": 1.3
      }
    },
    {
      "text": " 赛事赞助定金 +¥240",
      "cash": 240
    },
    {
      "text": " 通宵组局，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": " 桌游周边热卖，售价 +45%",
      "priceMul": {
        "merch": 1.45
      }
    },
    {
      "text": " 场地合作赞助 +¥160",
      "cash": 160
    },
    {
      "text": " 桌游采购涨价，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "开局大吉",
      "ico": "🎲",
      "desc": "累计完成 10 次加工",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "会员热卖",
      "ico": "💰",
      "desc": "累计出货 20 单",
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
      "name": "桌游大师",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "团队满员",
      "ico": "👷",
      "desc": "招募 3 名主持人",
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
      "name": "桌游大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
