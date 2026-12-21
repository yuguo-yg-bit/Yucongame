(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "sewage-treatment-tycoon-3d",
  "name": "净水环保大亨 3D",
  "en": "Water Treatment Tycoon 3D",
  "icon": "♻️",
  "seed": 83031,
  "world": {
    "mode": "third",
    "ground": "#173a30",
    "playerColor": "#a7f3d0",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "净水环保大亨 3D",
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
  "desc": "第二视角亲手经营立体净水环保厂：收集污水、格栅过滤、沉淀净化、生化处理、消毒中水回用，12 天把社区污水站做成全城绿色环保水务标杆。",
  "ov": "你是一家社区净水环保厂的厂长。摄像机随你在第二视角立体厂区移动，走到各工位按 E 逐步推进：格栅间→沉淀池→生化池→消毒池→中水站，再到右侧面板采购污水与药剂、出售净化水与中水沼气、升级设备、研发生物处理与膜技术、招募工人。每天来水与环保预算都在变化，达成营收配额，12 天做成全城绿色环保水务标杆！",
  "res": [
    {
      "key": "sewage",
      "name": "污水",
      "ico": "🛢️",
      "base": 5
    },
    {
      "key": "chem",
      "name": "药剂",
      "ico": "⚗️",
      "base": 11
    },
    {
      "key": "grid",
      "name": "格栅渣",
      "ico": "🕸️",
      "base": 0,
      "buy": false
    },
    {
      "key": "sludge",
      "name": "污泥",
      "ico": "🟤",
      "base": 0,
      "buy": false
    },
    {
      "key": "clean",
      "name": "净化水",
      "ico": "💧",
      "base": 260,
      "sell": true
    },
    {
      "key": "reuse",
      "name": "中水",
      "ico": "🔵",
      "base": 190,
      "sell": true
    },
    {
      "key": "biogas",
      "name": "沼气",
      "ico": "🔥",
      "base": 210,
      "sell": true
    }
  ],
  "startInv": {
    "sewage": 24,
    "chem": 12
  },
  "stations": [
    {
      "key": "intake",
      "name": "格栅间",
      "model": "sink",
      "x": -9,
      "z": -9,
      "color": "#a7f3d0",
      "s": 1.25,
      "in": {
        "sewage": 2
      },
      "out": {
        "grid": 3
      },
      "cd": 2.4,
      "equip": "intake",
      "score": 9
    },
    {
      "key": "settle",
      "name": "沉淀池",
      "model": "water",
      "x": -2,
      "z": -10,
      "color": "#38bdf8",
      "s": 1.6,
      "in": {
        "grid": 3
      },
      "out": {
        "sludge": 3
      },
      "cd": 2.6,
      "equip": "settle",
      "score": 12
    },
    {
      "key": "bio",
      "name": "生化池",
      "model": "barrel",
      "x": 5,
      "z": -9,
      "color": "#4ade80",
      "s": 1.3,
      "in": {
        "sludge": 3
      },
      "out": {
        "biogas": 3
      },
      "cd": 2.7,
      "equip": "bio",
      "score": 14
    },
    {
      "key": "disinfect",
      "name": "消毒池",
      "model": "machine",
      "x": 10,
      "z": -4,
      "color": "#60a5fa",
      "s": 1.35,
      "in": {
        "sludge": 2,
        "chem": 1
      },
      "out": {
        "clean": 3
      },
      "cd": 2.9,
      "equip": "disinfect",
      "score": 15
    },
    {
      "key": "reuse",
      "name": "中水站",
      "model": "cashier",
      "x": 10,
      "z": 4,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "clean": 2
      },
      "out": {
        "reuse": 3
      },
      "cd": 3.0,
      "equip": "reuse",
      "score": 16,
      "reqResearch": "reuse"
    }
  ],
  "equipList": [
    {
      "key": "intake",
      "name": "格栅间",
      "ico": "🕸️",
      "cost": 200,
      "max": 4
    },
    {
      "key": "settle",
      "name": "沉淀池",
      "ico": "💧",
      "cost": 260,
      "max": 4
    },
    {
      "key": "bio",
      "name": "生化池",
      "ico": "🟢",
      "cost": 340,
      "max": 4
    },
    {
      "key": "disinfect",
      "name": "消毒池",
      "ico": "⚗️",
      "cost": 400,
      "max": 4
    },
    {
      "key": "reuse",
      "name": "中水站",
      "ico": "🔵",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "bio",
      "name": "生物处理",
      "ico": "🧬",
      "cost": 420,
      "desc": "全线处理效率提升",
      "yield": 0.12
    },
    {
      "key": "membrane",
      "name": "膜分离技术",
      "ico": "🧪",
      "cost": 650,
      "desc": "净化水品质提升",
      "req": "bio",
      "price": {
        "clean": 1.25
      }
    },
    {
      "key": "reuse",
      "name": "中水回用",
      "ico": "♻️",
      "cost": 880,
      "desc": "解锁中水站"
    },
    {
      "key": "green",
      "name": "绿色循环",
      "ico": "🌱",
      "cost": 1100,
      "desc": "中水与沼气售价提升",
      "req": "reuse",
      "price": {
        "reuse": 1.3,
        "biogas": 1.25
      }
    }
  ],
  "spoilRes": "sludge",
  "hazardColor": "#9fb8a8",
  "decorModels": [
    "barrel",
    "bin",
    "sink",
    "lamp"
  ],
  "decorColors": [
    "#3f7f5f",
    "#2c6e4f",
    "#6d8a78",
    "#f4c95d"
  ],
  "bonusRes": "sewage",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区污水站"
    },
    {
      "p": 2,
      "day": 4,
      "name": "城市净水厂"
    },
    {
      "p": 3,
      "day": 8,
      "name": "生态水处理",
      "research": "bio"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城水务标杆",
      "research": "green",
      "desc": "绿色标杆"
    }
  ],
  "events": [
    {
      "text": "雨季来水增多，污水采购下降",
      "cash": 180
    },
    {
      "text": "环保补贴到账 +¥240",
      "cash": 240
    },
    {
      "text": "连续运行，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "净化水需求旺季，售价 +45%",
      "priceMul": {
        "clean": 1.45
      }
    },
    {
      "text": "沼气并网发电 +¥160",
      "cash": 160
    },
    {
      "text": "设备检修支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "开业首日",
      "ico": "🏭",
      "desc": "累计完成 10 次处置",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "出货标杆",
      "ico": "📤",
      "desc": "累计售出 20 件成品",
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
      "name": "员工满员",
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
      "name": "水务大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
