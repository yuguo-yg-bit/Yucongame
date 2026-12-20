(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
    "id": "art-gallery-tycoon-3d",
    "name": "艺术画廊大亨 3D",
    "en": "Art Gallery Tycoon 3D",
    "icon": "🖼️",
    "seed": 88421,
    "world": {
      "mode": "third",
      "ground": "#3b2a4a",
      "playerColor": "#f0abfc",
      "size": 20,
      "start": [
        0,
        15
      ],
      "fogStart": 30,
      "fogEnd": 96
    },
    "title": "艺术画廊大亨 3D",
    "sim": {
      "days": 12,
      "dayLength": 76,
      "cash": 3800,
      "rent": 240,
      "rep": 50
    },
    "quota": {
      "base": 680,
      "grow": 140,
      "bonus": 190,
      "boss": 900
    },
    "maxWorkers": 3,
    "hireCost": 340,
    "workerWage": 60,
    "equipGain": 0.34,
    "hazards": 3,
    "decorCount": 16,
    "bonusModel": "coin",
    "desc": "第二视角亲手经营立体艺术画廊：画布采购、素描装裱、策展布展、拍卖成交、文创出版，12 天把社区画室做成城市艺术地标。",
    "ov": "你是艺术画廊主理人。摄像机随你在第二视角立体场馆移动，走到各工位按 E 逐步推进：画室→装裱坊→展厅→拍卖台→出版间，再到右侧面板采购画布、出售名画与画册、升级工位、研发策展方案、招募策展人。每天行情与藏家偏好都在变化，达成营收配额，12 天做成艺术地标！",
    "res": [
      {
        "key": "canvas",
        "name": "画布",
        "ico": "🖼️",
        "base": 12
      },
      {
        "key": "sketch",
        "name": "素描",
        "ico": "✏️",
        "base": 0,
        "buy": false
      },
      {
        "key": "oil",
        "name": "油画",
        "ico": "🎨",
        "base": 0,
        "buy": false
      },
      {
        "key": "exhibit",
        "name": "策展",
        "ico": "🖼️",
        "base": 0,
        "buy": false
      },
      {
        "key": "painting",
        "name": "名画",
        "ico": "🏆",
        "base": 190,
        "sell": true
      },
      {
        "key": "album",
        "name": "画册",
        "ico": "📖",
        "base": 130,
        "sell": true
      }
    ],
    "startInv": {
      "canvas": 20
    },
    "stations": [
      {
        "key": "studio",
        "name": "画室",
        "model": "table",
        "x": -9,
        "z": -9,
        "color": "#f0abfc",
        "s": 1.3,
        "in": {
          "canvas": 2
        },
        "out": {
          "sketch": 3
        },
        "cd": 2.4,
        "equip": "studio",
        "score": 9
      },
      {
        "key": "frame",
        "name": "装裱坊",
        "model": "counter",
        "x": -2,
        "z": -10,
        "color": "#c084fc",
        "s": 1.3,
        "in": {
          "sketch": 3
        },
        "out": {
          "oil": 3
        },
        "cd": 2.6,
        "equip": "frame",
        "score": 12
      },
      {
        "key": "hall",
        "name": "展厅",
        "model": "building",
        "x": 5,
        "z": -9,
        "color": "#a78bfa",
        "s": 1.3,
        "in": {
          "oil": 3
        },
        "out": {
          "exhibit": 3
        },
        "cd": 2.7,
        "equip": "hall",
        "score": 14
      },
      {
        "key": "auction",
        "name": "拍卖台",
        "model": "cashier",
        "x": 10,
        "z": -4,
        "color": "#f4c95d",
        "s": 1.3,
        "in": {
          "exhibit": 3
        },
        "out": {
          "painting": 3
        },
        "cd": 2.8,
        "equip": "auction",
        "score": 15
      },
      {
        "key": "print",
        "name": "出版间",
        "model": "shelf",
        "x": 10,
        "z": 4,
        "color": "#fb7185",
        "s": 1.3,
        "in": {
          "exhibit": 2
        },
        "out": {
          "album": 3
        },
        "cd": 3.0,
        "equip": "print",
        "score": 16,
        "reqResearch": "brand"
      }
    ],
    "equipList": [
      {
        "key": "studio",
        "name": "画室",
        "ico": "🖌️",
        "cost": 220,
        "max": 4
      },
      {
        "key": "frame",
        "name": "装裱坊",
        "ico": "🖼️",
        "cost": 280,
        "max": 4
      },
      {
        "key": "hall",
        "name": "展厅",
        "ico": "🏛️",
        "cost": 360,
        "max": 4
      },
      {
        "key": "auction",
        "name": "拍卖台",
        "ico": "🔨",
        "cost": 440,
        "max": 4
      },
      {
        "key": "print",
        "name": "出版间",
        "ico": "📚",
        "cost": 500,
        "max": 4
      }
    ],
    "researchList": [
      {
        "key": "color",
        "name": "色彩理论",
        "ico": "🎨",
        "cost": 440,
        "desc": "全线产量提升",
        "yield": 0.12
      },
      {
        "key": "curate",
        "name": "策展学",
        "ico": "📋",
        "cost": 680,
        "desc": "产量提升",
        "req": "color",
        "yield": 0.14
      },
      {
        "key": "artist",
        "name": "艺术家签约",
        "ico": "🤝",
        "cost": 920,
        "desc": "解锁出版间",
        "req": "curate"
      },
      {
        "key": "brand",
        "name": "画廊品牌",
        "ico": "🏅",
        "cost": 1140,
        "desc": "名画与画册售价提升",
        "req": "artist",
        "price": {
          "painting": 1.25,
          "album": 1.3
        }
      }
    ],
    "spoilRes": "sketch",
    "hazardColor": "#d2c0dc",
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
    "bonusRes": "canvas",
    "phases": [
      {
        "p": 1,
        "day": 1,
        "name": "社区画室"
      },
      {
        "p": 2,
        "day": 4,
        "name": "街角画廊"
      },
      {
        "p": 3,
        "day": 8,
        "name": "策展空间",
        "research": "curate"
      },
      {
        "p": 4,
        "day": 11,
        "name": "艺术地标",
        "research": "brand",
        "desc": "全城藏家首选"
      }
    ],
    "events": [
      {
        "text": " 艺术节开幕，名画 +30%",
        "priceMul": {
          "painting": 1.3
        }
      },
      {
        "text": " 藏家预付定金 +¥260",
        "cash": 260
      },
      {
        "text": " 布展连夜加班，疲劳 +20",
        "fatigue": 20
      },
      {
        "text": " 画册热卖，售价 +45%",
        "priceMul": {
          "album": 1.45
        }
      },
      {
        "text": " 展览补贴 +¥180",
        "cash": 180
      },
      {
        "text": " 画布涨价，支出 −¥140",
        "cash": -140
      }
    ],
    "achievements": [
      {
        "key": "first",
        "name": "首幅作品",
        "ico": "🖼️",
        "desc": "累计完成 10 次加工",
        "test": function(s,g){return s.totalProduced>=10;}
      },
      {
        "key": "seller",
        "name": "名画热卖",
        "ico": "🏆",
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
        "name": "策展大师",
        "ico": "🧪",
        "desc": "完成全部 4 项研发",
        "test": function(s,g){return Object.keys(s.research).length>=4;}
      },
      {
        "key": "staff",
        "name": "团队满员",
        "ico": "👷",
        "desc": "招募 3 名策展人",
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
        "name": "画廊大亨",
        "ico": "👑",
        "desc": "完成 12 天经营",
        "test": function(s,g){return s.finished&&s.day>=12;}
      }
    ]
  }
  );
})();
