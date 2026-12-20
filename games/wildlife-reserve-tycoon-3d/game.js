(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "wildlife-reserve-tycoon-3d",
  "name": "野生动物保护区大亨 3D",
  "en": "Wildlife Reserve Tycoon 3D",
  "icon": "🦁",
  "seed": 88037,
  "world": {
    "mode": "third",
    "ground": "#1e3524",
    "playerColor": "#a3e635",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "野生动物保护区大亨 3D",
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
  "desc": "第二视角亲手经营立体野生动物保护区：巡护招新、救助收容、繁育扩群、生态旅游、科普文创，12 天把小型救护站做成国际生态保护区。",
  "ov": "你是野生动物保护区站长。摄像机随你在第二视角立体园区移动，走到各工位按 E 逐步运营：巡护→救助→繁育→生态游，再到右侧面板采购物资、出售生态游门票与科普文创、升级设施、研发保护技术、招募护林员。每天气候变化，达成营收配额，12 天做成国际生态保护区！",
  "res": [
    {
      "key": "volunteer",
      "name": "志愿者",
      "ico": "🙋",
      "base": 14
    },
    {
      "key": "patrol",
      "name": "巡护记录",
      "ico": "🔭",
      "base": 0,
      "buy": false
    },
    {
      "key": "rescue",
      "name": "救助收容",
      "ico": "🦌",
      "base": 0,
      "buy": false
    },
    {
      "key": "breed",
      "name": "繁育种群",
      "ico": "🐾",
      "base": 0,
      "buy": false
    },
    {
      "key": "ecotour",
      "name": "生态游门票",
      "ico": "🎫",
      "base": 150,
      "sell": true
    },
    {
      "key": "souvenir",
      "name": "科普文创",
      "ico": "🦉",
      "base": 240,
      "sell": true
    }
  ],
  "startInv": {
    "volunteer": 20
  },
  "stations": [
    {
      "key": "ranger",
      "name": "巡护站",
      "model": "building",
      "x": -9,
      "z": -9,
      "color": "#a3e635",
      "s": 1.25,
      "in": {
        "volunteer": 2
      },
      "out": {
        "patrol": 3
      },
      "cd": 2.4,
      "equip": "ranger",
      "score": 9
    },
    {
      "key": "clinic",
      "name": "救助站",
      "model": "sink",
      "x": -2,
      "z": -10,
      "color": "#4ade80",
      "s": 1.3,
      "in": {
        "patrol": 3
      },
      "out": {
        "rescue": 3
      },
      "cd": 2.6,
      "equip": "clinic",
      "score": 12
    },
    {
      "key": "nursery",
      "name": "繁育中心",
      "model": "shelf",
      "x": 5,
      "z": -9,
      "color": "#86efac",
      "s": 1.3,
      "in": {
        "rescue": 3
      },
      "out": {
        "breed": 3
      },
      "cd": 2.7,
      "equip": "nursery",
      "score": 14
    },
    {
      "key": "gate",
      "name": "生态游入口",
      "model": "building",
      "x": 10,
      "z": -4,
      "color": "#34d399",
      "s": 1.35,
      "in": {
        "breed": 3
      },
      "out": {
        "ecotour": 3
      },
      "cd": 2.7,
      "equip": "gate",
      "score": 14
    },
    {
      "key": "shop",
      "name": "文创馆",
      "model": "counter",
      "x": 10,
      "z": 4,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "ecotour": 2
      },
      "out": {
        "souvenir": 3
      },
      "cd": 3,
      "equip": "shop",
      "score": 16,
      "reqResearch": "brand"
    }
  ],
  "equipList": [
    {
      "key": "ranger",
      "name": "巡护站",
      "ico": "🔭",
      "cost": 200,
      "max": 4
    },
    {
      "key": "clinic",
      "name": "救助站",
      "ico": "🏥",
      "cost": 260,
      "max": 4
    },
    {
      "key": "nursery",
      "name": "繁育中心",
      "ico": "🐾",
      "cost": 340,
      "max": 4
    },
    {
      "key": "gate",
      "name": "生态游入口",
      "ico": "🎫",
      "cost": 400,
      "max": 4
    },
    {
      "key": "shop",
      "name": "文创馆",
      "ico": "🛍️",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "gps",
      "name": "GPS巡护",
      "ico": "🛰️",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "vet",
      "name": "兽医技术",
      "ico": "💉",
      "cost": 650,
      "desc": "产量提升",
      "req": "gps",
      "yield": 0.14
    },
    {
      "key": "brand",
      "name": "生态品牌",
      "ico": "🌿",
      "cost": 880,
      "desc": "解锁文创馆",
      "req": "vet"
    },
    {
      "key": "edu",
      "name": "科普教育",
      "ico": "📚",
      "cost": 1100,
      "desc": "门票与文创售价提升",
      "req": "brand",
      "price": {
        "ecotour": 1.25,
        "souvenir": 1.3
      }
    }
  ],
  "spoilRes": "patrol",
  "hazardColor": "#8fa88f",
  "decorModels": [
    "tree",
    "rock",
    "crate",
    "mushroom"
  ],
  "decorColors": [
    "#2f7a4f",
    "#5f7d6f",
    "#7a6a34",
    "#86efac"
  ],
  "bonusRes": "volunteer",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "小型救护站"
    },
    {
      "p": 2,
      "day": 4,
      "name": "市级保护区"
    },
    {
      "p": 3,
      "day": 8,
      "name": "国家级保护区",
      "research": "vet"
    },
    {
      "p": 4,
      "day": 11,
      "name": "国际生态基地",
      "research": "edu",
      "desc": "万物共生"
    }
  ],
  "events": [
    {
      "text": " 观鸟季来临，生态游 +30%",
      "priceMul": {
        "ecotour": 1.3
      }
    },
    {
      "text": " 生态专项拨款 +¥240",
      "cash": 240
    },
    {
      "text": " 暴雨巡护，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": " 文创热销，售价 +45%",
      "priceMul": {
        "souvenir": 1.45
      }
    },
    {
      "text": " 保护基金补贴 +¥160",
      "cash": 160
    },
    {
      "text": " 饲料涨价，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
      {
        "key": "first",
        "name": "首批救助",
        "ico": "🦌",
        "desc": "累计完成 10 次加工",
        "test": function(s,g){return s.totalProduced>=10;}
      },
      {
        "key": "seller",
        "name": "生态热销",
        "ico": "🎫",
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
        "name": "科技护生",
        "ico": "🧪",
        "desc": "完成全部 4 项研发",
        "test": function(s,g){return Object.keys(s.research).length>=4;}
      },
      {
        "key": "staff",
        "name": "护林满员",
        "ico": "👷",
        "desc": "招募 3 名护林员",
        "test": function(s,g){return s.workers>=3;}
      },
      {
        "key": "fame",
        "name": "生态口碑",
        "ico": "⭐",
        "desc": "口碑达到 80",
        "test": function(s,g){return g.rep>=80;}
      },
      {
        "key": "boss",
        "name": "保护区大亨",
        "ico": "👑",
        "desc": "完成 12 天经营",
        "test": function(s,g){return s.finished&&s.day>=12;}
      }
    ]
}
  );
})();
