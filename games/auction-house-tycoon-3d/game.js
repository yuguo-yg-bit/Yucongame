(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "auction-house-tycoon-3d",
  "name": "拍卖行大亨 3D",
  "en": "Auction House Tycoon 3D",
  "icon": "🏺",
  "seed": 81171,
  "world": {
    "mode": "third",
    "ground": "#2e2438",
    "playerColor": "#f4c95d",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "拍卖行大亨 3D",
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
  "desc": "第二视角亲手经营立体拍卖行：征集古董、鉴定真伪、修复保养、布展图录、举槌成交、文创纪念，12 天把小典当铺做成全城瞩目的拍卖地标。",
  "ov": "你是拍卖行主理人。摄像机随你在第二视角立体场馆移动，走到各工位按 E 逐步推进：征集→鉴定→修复→布展→图录→拍卖成交→文创纪念，再到右侧面板采购古董、出售成交品与文创、升级工位、研发鉴定学与线上拍卖、招募鉴定师。每天行情与藏家需求都在变化，达成营收配额，12 天做成拍卖地标！",
  "res": [
    {
      "key": "antique",
      "name": "古董藏品",
      "ico": "🏺",
      "base": 16
    },
    {
      "key": "appraise",
      "name": "鉴定",
      "ico": "🔍",
      "base": 0,
      "buy": false
    },
    {
      "key": "restore",
      "name": "修复",
      "ico": "🛠️",
      "base": 0,
      "buy": false
    },
    {
      "key": "exhibit",
      "name": "布展",
      "ico": "🖼️",
      "base": 0,
      "buy": false
    },
    {
      "key": "catalog",
      "name": "拍卖图录",
      "ico": "📖",
      "base": 0,
      "buy": false
    },
    {
      "key": "ticket",
      "name": "拍卖成交",
      "ico": "💰",
      "base": 260,
      "sell": true
    },
    {
      "key": "souvenir",
      "name": "文创纪念品",
      "ico": "🎁",
      "base": 200,
      "sell": true
    }
  ],
  "startInv": {
    "antique": 20
  },
  "stations": [
    {
      "key": "collect",
      "name": "征集处",
      "model": "table",
      "x": -9,
      "z": -9,
      "color": "#f4c95d",
      "s": 1.25,
      "in": {
        "antique": 2
      },
      "out": {
        "appraise": 3
      },
      "cd": 2.4,
      "equip": "collect",
      "score": 9
    },
    {
      "key": "appraisal",
      "name": "鉴定室",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "appraise": 3
      },
      "out": {
        "restore": 3
      },
      "cd": 2.6,
      "equip": "appraisal",
      "score": 12
    },
    {
      "key": "restoration",
      "name": "修复室",
      "model": "sink",
      "x": 5,
      "z": -9,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "restore": 3
      },
      "out": {
        "exhibit": 3
      },
      "cd": 2.7,
      "equip": "restoration",
      "score": 14
    },
    {
      "key": "gallery",
      "name": "展厅",
      "model": "building",
      "x": 10,
      "z": -4,
      "color": "#c084fc",
      "s": 1.35,
      "in": {
        "exhibit": 3
      },
      "out": {
        "catalog": 3
      },
      "cd": 2.7,
      "equip": "gallery",
      "score": 14
    },
    {
      "key": "auctionhall",
      "name": "拍卖厅",
      "model": "counter",
      "x": 10,
      "z": 4,
      "color": "#f472b6",
      "s": 1.3,
      "in": {
        "catalog": 3
      },
      "out": {
        "ticket": 3
      },
      "cd": 3,
      "equip": "auctionhall",
      "score": 16
    },
    {
      "key": "souvenirshop",
      "name": "文创店",
      "model": "cashier",
      "x": 2,
      "z": 8,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "ticket": 2
      },
      "out": {
        "souvenir": 3
      },
      "cd": 3,
      "equip": "souvenirshop",
      "score": 16,
      "reqResearch": "brand"
    }
  ],
  "equipList": [
    {
      "key": "collect",
      "name": "征集处",
      "ico": "🏺",
      "cost": 200,
      "max": 4
    },
    {
      "key": "appraisal",
      "name": "鉴定室",
      "ico": "🔍",
      "cost": 260,
      "max": 4
    },
    {
      "key": "restoration",
      "name": "修复室",
      "ico": "🛠️",
      "cost": 340,
      "max": 4
    },
    {
      "key": "gallery",
      "name": "展厅",
      "ico": "🖼️",
      "cost": 400,
      "max": 4
    },
    {
      "key": "auctionhall",
      "name": "拍卖厅",
      "ico": "🔨",
      "cost": 460,
      "max": 4
    },
    {
      "key": "souvenirshop",
      "name": "文创店",
      "ico": "🎁",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "connoisseur",
      "name": "鉴定学",
      "ico": "🔎",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "craft",
      "name": "修复工艺",
      "ico": "🧰",
      "cost": 650,
      "desc": "产量提升",
      "req": "connoisseur",
      "yield": 0.14
    },
    {
      "key": "brand",
      "name": "拍卖品牌",
      "ico": "🏅",
      "cost": 880,
      "desc": "解锁文创纪念品店",
      "req": "craft"
    },
    {
      "key": "online",
      "name": "线上拍卖",
      "ico": "💻",
      "cost": 1100,
      "desc": "成交品与文创售价提升",
      "req": "brand",
      "price": {
        "ticket": 1.25,
        "souvenir": 1.3
      }
    }
  ],
  "spoilRes": "appraise",
  "hazardColor": "#b8a8c8",
  "decorModels": [
    "sign",
    "lamp",
    "crate",
    "barrel"
  ],
  "decorColors": [
    "#7a5a3a",
    "#8a6a4a",
    "#5a4a6a",
    "#6a5a7a"
  ],
  "bonusRes": "antique",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区典当铺"
    },
    {
      "p": 2,
      "day": 4,
      "name": "城市拍卖行"
    },
    {
      "p": 3,
      "day": 8,
      "name": "拍卖公司",
      "research": "craft"
    },
    {
      "p": 4,
      "day": 11,
      "name": "国际拍卖地标",
      "research": "online",
      "desc": "藏家云集"
    }
  ],
  "events": [
    {
      "text": " 拍卖旺季，成交价 +30%",
      "priceMul": {
        "ticket": 1.3
      }
    },
    {
      "text": " 藏家专项定金 +¥240",
      "cash": 240
    },
    {
      "text": " 连夜布展，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": " 文创纪念品热卖，售价 +45%",
      "priceMul": {
        "souvenir": 1.45
      }
    },
    {
      "text": " 场地赞助 +¥160",
      "cash": 160
    },
    {
      "text": " 古董采购涨价，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首场拍卖",
      "ico": "🏺",
      "desc": "累计完成 10 次加工",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "成交热卖",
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
      "name": "鉴定大师",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "团队满员",
      "ico": "👷",
      "desc": "招募 3 名鉴定师",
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
      "name": "拍卖大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
