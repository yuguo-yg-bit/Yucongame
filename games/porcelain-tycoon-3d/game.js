(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "porcelain-tycoon-3d",
  "name": "瓷器大亨 3D",
  "en": "Porcelain Tycoon 3D",
  "icon": "🏺",
  "seed": 88001,
  "world": {
    "mode": "third",
    "ground": "#2a3340",
    "playerColor": "#a3e635",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "瓷器大亨 3D",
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
  "desc": "第二视角亲手经营立体瓷器工坊：淘洗高岭土、拉坯成型、施釉上色、入窑烧制、彩绘描金，出售日用瓷与精品瓷，12 天把小作坊做成远近闻名的瓷器名窑。",
  "ov": "你是瓷器作坊的掌柜。摄像机随你在第二视角立体窑场移动，走到各工位按 E 逐步作业：淘泥→拉坯→施釉→烧窑→彩绘，再到右侧面板采购高岭土、出售瓷器、升级设备、研发工艺、雇请工匠。瓷价每天波动，每天达成营收配额，12 天做成瓷器名窑！",
  "res": [
    {
      "key": "kaolin",
      "name": "高岭土",
      "ico": "🪨",
      "base": 14
    },
    {
      "key": "slip",
      "name": "陶泥",
      "ico": "🥣",
      "base": 0,
      "buy": false
    },
    {
      "key": "blank",
      "name": "瓷坯",
      "ico": "🏺",
      "base": 0,
      "buy": false
    },
    {
      "key": "glazed",
      "name": "釉坯",
      "ico": "💠",
      "base": 0,
      "buy": false
    },
    {
      "key": "porcelain",
      "name": "日用瓷",
      "ico": "🍵",
      "base": 150,
      "sell": true
    },
    {
      "key": "fineware",
      "name": "精品瓷",
      "ico": "✨",
      "base": 240,
      "sell": true
    }
  ],
  "startInv": {
    "kaolin": 20
  },
  "stations": [
    {
      "key": "pug",
      "name": "淘洗池",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#94a3b8",
      "s": 1.25,
      "in": {
        "kaolin": 2
      },
      "out": {
        "slip": 3
      },
      "cd": 2.4,
      "equip": "pug",
      "score": 9
    },
    {
      "key": "wheel",
      "name": "拉坯台",
      "model": "wheel",
      "x": -2,
      "z": -10,
      "color": "#a3e635",
      "s": 1.2,
      "in": {
        "slip": 3
      },
      "out": {
        "blank": 3
      },
      "cd": 2.6,
      "equip": "wheel",
      "score": 12
    },
    {
      "key": "glazing",
      "name": "施釉台",
      "model": "machine",
      "x": 5,
      "z": -9,
      "color": "#7dd3fc",
      "s": 1.3,
      "in": {
        "blank": 3
      },
      "out": {
        "glazed": 3
      },
      "cd": 2.7,
      "equip": "glaze",
      "score": 14
    },
    {
      "key": "kiln",
      "name": "烧窑",
      "model": "oven",
      "x": 10,
      "z": -4,
      "color": "#fb923c",
      "s": 1.3,
      "in": {
        "glazed": 3
      },
      "out": {
        "porcelain": 3
      },
      "cd": 2.7,
      "equip": "kiln",
      "score": 14
    },
    {
      "key": "painting",
      "name": "彩绘坊",
      "model": "building",
      "x": 10,
      "z": 4,
      "color": "#f472b6",
      "s": 1.3,
      "in": {
        "porcelain": 2
      },
      "out": {
        "fineware": 3
      },
      "cd": 3.0,
      "equip": "paint",
      "score": 16,
      "reqResearch": "glaze"
    }
  ],
  "equipList": [
    {
      "key": "pug",
      "name": "淘洗池",
      "ico": "🪣",
      "cost": 200,
      "max": 4
    },
    {
      "key": "wheel",
      "name": "拉坯台",
      "ico": "🎡",
      "cost": 260,
      "max": 4
    },
    {
      "key": "glaze",
      "name": "施釉台",
      "ico": "💧",
      "cost": 340,
      "max": 4
    },
    {
      "key": "kiln",
      "name": "烧窑",
      "ico": "🔥",
      "cost": 400,
      "max": 4
    },
    {
      "key": "paint",
      "name": "彩绘台",
      "ico": "🖌️",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "clay",
      "name": "精炼泥料",
      "ico": "🥣",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "fire",
      "name": "窑火控制",
      "ico": "🔥",
      "cost": 650,
      "desc": "产量提升",
      "req": "clay",
      "yield": 0.14
    },
    {
      "key": "glaze",
      "name": "彩绘釉料",
      "ico": "🎨",
      "cost": 880,
      "desc": "解锁彩绘坊",
      "req": "fire"
    },
    {
      "key": "kiln",
      "name": "柴烧秘技",
      "ico": "✨",
      "cost": 1100,
      "desc": "瓷器售价提升",
      "req": "glaze",
      "price": {
        "porcelain": 1.25,
        "fineware": 1.3
      }
    }
  ],
  "spoilRes": "slip",
  "hazardColor": "#b8c8cc",
  "decorModels": [
    "tree",
    "crate",
    "barrel",
    "machine"
  ],
  "decorColors": [
    "#1f7a43",
    "#8a6236",
    "#a16207",
    "#64748b"
  ],
  "bonusRes": "kaolin",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "陶土作坊"
    },
    {
      "p": 2,
      "day": 4,
      "name": "拉坯工坊"
    },
    {
      "p": 3,
      "day": 8,
      "name": "瓷器窑场",
      "research": "fire"
    },
    {
      "p": 4,
      "day": 11,
      "name": "瓷器名窑",
      "research": "kiln",
      "desc": "柴烧秘技"
    }
  ],
  "events": [
    {
      "text": "文博展会，日用瓷 +30%",
      "priceMul": {
        "porcelain": 1.3
      }
    },
    {
      "text": "海外订单 +¥240",
      "cash": 240
    },
    {
      "text": "窑火失控，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "收藏热，精品瓷 +45%",
      "priceMul": {
        "fineware": 1.45
      }
    },
    {
      "text": "非遗补贴 +¥160",
      "cash": 160
    },
    {
      "text": "原料涨价，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首批瓷器",
      "ico": "🏺",
      "desc": "累计产出 10 件",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "瓷器畅销",
      "ico": "🍵",
      "desc": "累计售出 20 单",
      "test": function(s,g){return s.totalSold>=20;}
    },
    {
      "key": "rich",
      "name": "日营收破千",
      "ico": "💰",
      "desc": "单日营收 ≥1000",
      "test": function(s,g){return s.maxDayRev>=1000;}
    },
    {
      "key": "tech",
      "name": "研发全开",
      "ico": "🔬",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "工匠满员",
      "ico": "👷",
      "desc": "雇佣 3 名工匠",
      "test": function(s,g){return s.workers>=3;}
    },
    {
      "key": "fame",
      "name": "口碑名窑",
      "ico": "⭐",
      "desc": "口碑达到 80",
      "test": function(s,g){return g.rep>=80;}
    },
    {
      "key": "boss",
      "name": "瓷器大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
