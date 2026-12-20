(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "script-murder-tycoon-3d",
  "name": "剧本杀推理馆大亨 3D",
  "en": "Murder Mystery Tycoon 3D",
  "icon": "🕵️",
  "seed": 82282,
  "world": {
    "mode": "third",
    "ground": "#1e2a24",
    "playerColor": "#fca5a5",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "剧本杀推理馆大亨 3D",
  "sim": {
    "days": 12,
    "dayLength": 74,
    "cash": 3600,
    "rent": 210,
    "rep": 50
  },
  "quota": {
    "base": 600,
    "grow": 130,
    "bonus": 175,
    "boss": 850
  },
  "maxWorkers": 3,
  "hireCost": 320,
  "workerWage": 58,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "desc": "第二视角亲手经营立体剧本杀推理馆：创作剧本、制作道具、搭建场景、培训 NPC、排练主持、开本接客、售卖周边，12 天把小推理社做成全城爆火的沉浸地标。",
  "ov": "你是剧本杀推理馆主理人。摄像机随你在第二视角立体场馆移动，走到各工位按 E 逐步推进：编剧→道具→布景→NPC培训→主持排练→开本接客→周边售卖，再到右侧面板采购剧本、出售门票与周边、升级工位、研发沉浸布景与连锁品牌、招募 DM。每天玩家口味与热度都在变化，达成营收配额，12 天做成沉浸推理地标！",
  "res": [
    {
      "key": "script",
      "name": "剧本",
      "ico": "📜",
      "base": 15
    },
    {
      "key": "prop",
      "name": "道具",
      "ico": "🗡️",
      "base": 0,
      "buy": false
    },
    {
      "key": "scene",
      "name": "场景",
      "ico": "🎭",
      "base": 0,
      "buy": false
    },
    {
      "key": "npc",
      "name": "NPC培训",
      "ico": "🧑‍🎤",
      "base": 0,
      "buy": false
    },
    {
      "key": "host",
      "name": "主持人",
      "ico": "🎙️",
      "base": 0,
      "buy": false
    },
    {
      "key": "ticket",
      "name": "开本门票",
      "ico": "🎟️",
      "base": 240,
      "sell": true
    },
    {
      "key": "merch",
      "name": "剧本周边",
      "ico": "🧩",
      "base": 180,
      "sell": true
    }
  ],
  "startInv": {
    "script": 20
  },
  "stations": [
    {
      "key": "writer",
      "name": "编剧室",
      "model": "table",
      "x": -9,
      "z": -9,
      "color": "#fca5a5",
      "s": 1.25,
      "in": {
        "script": 2
      },
      "out": {
        "prop": 3
      },
      "cd": 2.4,
      "equip": "writer",
      "score": 9
    },
    {
      "key": "props",
      "name": "道具间",
      "model": "shelf",
      "x": -2,
      "z": -10,
      "color": "#fdba74",
      "s": 1.3,
      "in": {
        "prop": 3
      },
      "out": {
        "scene": 3
      },
      "cd": 2.6,
      "equip": "props",
      "score": 12
    },
    {
      "key": "staging",
      "name": "布景间",
      "model": "building",
      "x": 5,
      "z": -9,
      "color": "#c084fc",
      "s": 1.3,
      "in": {
        "scene": 3
      },
      "out": {
        "npc": 3
      },
      "cd": 2.7,
      "equip": "staging",
      "score": 14
    },
    {
      "key": "rehearsal",
      "name": "排练厅",
      "model": "chair",
      "x": 10,
      "z": -4,
      "color": "#86efac",
      "s": 1.35,
      "in": {
        "npc": 3
      },
      "out": {
        "host": 3
      },
      "cd": 2.7,
      "equip": "rehearsal",
      "score": 14
    },
    {
      "key": "gamemaster",
      "name": "推理厅",
      "model": "machine",
      "x": 10,
      "z": 4,
      "color": "#f472b6",
      "s": 1.3,
      "in": {
        "host": 3
      },
      "out": {
        "ticket": 3
      },
      "cd": 3,
      "equip": "gamemaster",
      "score": 16
    },
    {
      "key": "merchshop",
      "name": "周边店",
      "model": "cashier",
      "x": 2,
      "z": 8,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "ticket": 2
      },
      "out": {
        "merch": 3
      },
      "cd": 3,
      "equip": "merchshop",
      "score": 16,
      "reqResearch": "brand"
    }
  ],
  "equipList": [
    {
      "key": "writer",
      "name": "编剧室",
      "ico": "📜",
      "cost": 200,
      "max": 4
    },
    {
      "key": "props",
      "name": "道具间",
      "ico": "🗡️",
      "cost": 260,
      "max": 4
    },
    {
      "key": "staging",
      "name": "布景间",
      "ico": "🎭",
      "cost": 340,
      "max": 4
    },
    {
      "key": "rehearsal",
      "name": "排练厅",
      "ico": "🪑",
      "cost": 400,
      "max": 4
    },
    {
      "key": "gamemaster",
      "name": "推理厅",
      "ico": "🎙️",
      "cost": 460,
      "max": 4
    },
    {
      "key": "merchshop",
      "name": "周边店",
      "ico": "🧩",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "writing",
      "name": "剧本创作",
      "ico": "✍️",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "immersion",
      "name": "沉浸布景",
      "ico": "🏚️",
      "cost": 650,
      "desc": "产量提升",
      "req": "writing",
      "yield": 0.14
    },
    {
      "key": "brand",
      "name": "口碑营销",
      "ico": "📣",
      "cost": 880,
      "desc": "解锁剧本周边店",
      "req": "immersion"
    },
    {
      "key": "chain",
      "name": "连锁品牌",
      "ico": "🏢",
      "cost": 1100,
      "desc": "门票与周边售价提升",
      "req": "brand",
      "price": {
        "ticket": 1.25,
        "merch": 1.3
      }
    }
  ],
  "spoilRes": "prop",
  "hazardColor": "#9fb8a8",
  "decorModels": [
    "sign",
    "lamp",
    "crate",
    "barrel"
  ],
  "decorColors": [
    "#3a6a4a",
    "#4a7a5a",
    "#5a4a6a",
    "#6a5a7a"
  ],
  "bonusRes": "script",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区推理社"
    },
    {
      "p": 2,
      "day": 4,
      "name": "城市剧本馆"
    },
    {
      "p": 3,
      "day": 8,
      "name": "沉浸推理馆",
      "research": "immersion"
    },
    {
      "p": 4,
      "day": 11,
      "name": "连锁剧本品牌",
      "research": "chain",
      "desc": "全城爆火"
    }
  ],
  "events": [
    {
      "text": " 周末爆满，门票 +30%",
      "priceMul": {
        "ticket": 1.3
      }
    },
    {
      "text": " 企业团建定金 +¥240",
      "cash": 240
    },
    {
      "text": " 连续开本，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": " 周边热卖，售价 +45%",
      "priceMul": {
        "merch": 1.45
      }
    },
    {
      "text": " 场地合作补贴 +¥160",
      "cash": 160
    },
    {
      "text": " 剧本采购涨价，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首场开本",
      "ico": "🕵️",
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
      "ico": "💎",
      "desc": "单日营收 ≥1000",
      "test": function(s,g){return s.maxDayRev>=1000;}
    },
    {
      "key": "tech",
      "name": "推理大师",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "团队满员",
      "ico": "👷",
      "desc": "招募 3 名 DM",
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
      "name": "推理大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
