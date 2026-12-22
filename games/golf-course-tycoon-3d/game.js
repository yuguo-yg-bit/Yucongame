(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "golf-course-tycoon-3d",
  "name": "高尔夫球场大亨 3D",
  "en": "Golf Course Tycoon 3D",
  "icon": "⛳",
  "desc": "第二视角亲手经营立体高尔夫球场：草坪养护、球具租赁、发球接待、球童陪打、会所餐饮、巡回赛事，12 天把郊野练习场做成全城名流汇聚的锦标赛球场。",
  "seed": 42101,
  "title": "高尔夫球场大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3600,
    "rent": 220,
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
  "bonusRes": "turf",
  "spoilRes": "turf",
  "hazardColor": "#b8c8cc",
  "decorModels": [
    "pine",
    "tree",
    "lamp",
    "flag"
  ],
  "decorColors": [
    "#1f7a43",
    "#2f9d5e",
    "#f4c95d",
    "#a3e635"
  ],
  "res": [
    {
      "key": "turf",
      "name": "草坪养护剂",
      "ico": "🌱",
      "base": 7
    },
    {
      "key": "ball",
      "name": "高尔夫球",
      "ico": "⚪",
      "base": 9
    },
    {
      "key": "green",
      "name": "养护果岭",
      "ico": "⛳",
      "base": 0,
      "buy": false
    },
    {
      "key": "caddie",
      "name": "球童服务",
      "ico": "🧑‍🦱",
      "base": 0,
      "buy": false
    },
    {
      "key": "round",
      "name": "会员下场套票",
      "ico": "🎟️",
      "base": 250,
      "sell": true
    },
    {
      "key": "club",
      "name": "球具租赁包",
      "ico": "🏌️",
      "base": 190,
      "sell": true
    },
    {
      "key": "banquet",
      "name": "会所餐饮宴",
      "ico": "🍽️",
      "base": 280,
      "sell": true
    }
  ],
  "startInv": {
    "turf": 22,
    "ball": 14
  },
  "stations": [
    {
      "key": "green",
      "name": "果岭养护",
      "model": "sink",
      "x": -9,
      "z": -9,
      "color": "#a3e635",
      "s": 1.25,
      "in": {
        "turf": 1
      },
      "out": {
        "green": 3
      },
      "cd": 2.3,
      "equip": "green",
      "score": 9
    },
    {
      "key": "range",
      "name": "发球台接待",
      "model": "counter",
      "x": -2,
      "z": -10,
      "color": "#86efac",
      "s": 1.25,
      "in": {
        "green": 3,
        "ball": 1
      },
      "out": {
        "caddie": 3
      },
      "cd": 2.6,
      "equip": "range",
      "score": 12
    },
    {
      "key": "caddie",
      "name": "球童陪打",
      "model": "character",
      "x": 5,
      "z": -9,
      "color": "#f4c95d",
      "s": 1.1,
      "in": {
        "caddie": 3
      },
      "out": {
        "round": 3
      },
      "cd": 2.8,
      "equip": "caddie",
      "score": 14
    },
    {
      "key": "rental",
      "name": "球具租赁",
      "model": "shelf",
      "x": 10,
      "z": -4,
      "color": "#7dd3fc",
      "s": 1.25,
      "in": {
        "ball": 1,
        "caddie": 1
      },
      "out": {
        "club": 3
      },
      "cd": 2.9,
      "equip": "rental",
      "score": 15
    },
    {
      "key": "clubhouse",
      "name": "会所餐饮",
      "model": "oven",
      "x": 10,
      "z": 4,
      "color": "#fbbf24",
      "s": 1.25,
      "in": {
        "green": 1,
        "ball": 1
      },
      "out": {
        "banquet": 3
      },
      "cd": 3.0,
      "equip": "clubhouse",
      "score": 16
    },
    {
      "key": "tour",
      "name": "巡回赛承办",
      "model": "flag",
      "x": 3,
      "z": 10,
      "color": "#c084fc",
      "s": 1.35,
      "reqResearch": "championship",
      "in": {
        "round": 1,
        "banquet": 1
      },
      "out": {
        "round": 2,
        "banquet": 1
      },
      "cd": 3.2,
      "equip": "tour",
      "score": 18
    }
  ],
  "equipList": [
    {
      "key": "green",
      "name": "自动喷灌",
      "ico": "💧",
      "cost": 200,
      "max": 4
    },
    {
      "key": "range",
      "name": "发球台计分屏",
      "ico": "📺",
      "cost": 260,
      "max": 4
    },
    {
      "key": "caddie",
      "name": "球童培训营",
      "ico": "🎒",
      "cost": 340,
      "max": 4
    },
    {
      "key": "rental",
      "name": "球具工坊",
      "ico": "🏌️",
      "cost": 400,
      "max": 4
    },
    {
      "key": "clubhouse",
      "name": "会所厨房",
      "ico": "🍳",
      "cost": 460,
      "max": 4
    },
    {
      "key": "tour",
      "name": "赛事运营部",
      "ico": "🏆",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "grass",
      "name": "耐踩草种",
      "ico": "🌿",
      "cost": 420,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "booking",
      "name": "线上预约系统",
      "ico": "📱",
      "cost": 650,
      "desc": "下场套票溢价",
      "req": "grass",
      "price": {
        "round": 1.25
      }
    },
    {
      "key": "championship",
      "name": "巡回赛资质",
      "ico": "🏅",
      "cost": 880,
      "desc": "解锁赛事承办"
    },
    {
      "key": "brand",
      "name": "名流球场品牌",
      "ico": "👑",
      "cost": 1100,
      "desc": "餐饮与球具溢价",
      "req": "championship",
      "price": {
        "banquet": 1.3,
        "club": 1.25
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "郊野练习场"
    },
    {
      "p": 2,
      "day": 4,
      "name": "标准十八洞"
    },
    {
      "p": 3,
      "day": 8,
      "name": "会员制俱乐部",
      "research": "grass"
    },
    {
      "p": 4,
      "day": 11,
      "name": "锦标赛名场",
      "research": "brand",
      "desc": "承办巡回赛"
    }
  ],
  "events": [
    {
      "text": "周末会员下场热潮，套票需求上升",
      "priceMul": {
        "round": 1.4
      }
    },
    {
      "text": "企业团建预订 +¥240",
      "cash": 240
    },
    {
      "text": "高温养护，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "会所餐饮口碑走红，售价 +45%",
      "priceMul": {
        "banquet": 1.45
      }
    },
    {
      "text": "赛事赞助合作收入 +¥160",
      "cash": 160
    },
    {
      "text": "草坪打孔维护 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "开张营业",
      "ico": "⛳",
      "desc": "累计完成 10 次球场作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "下场如流",
      "ico": "📤",
      "desc": "累计完成 20 单服务",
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
      "name": "技术先锋",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "专业团队",
      "ico": "👷",
      "desc": "招募 3 名员工",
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
      "name": "球场大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ],
  "world": {
    "mode": "third",
    "ground": "#235232",
    "playerColor": "#a3e635",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "ov": "你是这座立体经营场所的负责人。摄像机随你在第二视角立体空间移动，走到各工位按 E 逐步推进生产链，再到右侧面板采购原料、按行情出售成品、升级设备、研发新项目、招募员工。每天客流与价格都在变化，达成营收配额，12 天做成全城知名地标！"
}
  );
})();
