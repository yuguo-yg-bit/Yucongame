(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "umbrella-factory-tycoon-3d",
  "seed": 63101,
  "title": "雨伞制造大亨 3D",
  "quota": {
    "base": 620,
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
  "bonusRes": "fabric",
  "spoilRes": "umbrella",
  "hazardColor": "#9aa7b8",
  "ground": "#2b3a52",
  "playerColor": "#a3e635",
  "decorModels": [
    "tree",
    "lamp",
    "sign",
    "crate"
  ],
  "decorColors": [
    "#1f7a43",
    "#f4c95d",
    "#a3e635",
    "#8a6236"
  ],
  "res": [
    {
      "key": "fabric",
      "name": "伞布",
      "ico": "🧵",
      "base": 6
    },
    {
      "key": "rib",
      "name": "伞骨",
      "ico": "🪵",
      "base": 8
    },
    {
      "key": "handle",
      "name": "伞柄",
      "ico": "🖇️",
      "base": 10
    },
    {
      "key": "paint",
      "name": "防水涂层",
      "ico": "🧴",
      "base": 12
    },
    {
      "key": "cut",
      "name": "伞布裁片",
      "ico": "✂️",
      "base": 0,
      "buy": false
    },
    {
      "key": "frame",
      "name": "伞骨架",
      "ico": "☂️",
      "base": 0,
      "buy": false
    },
    {
      "key": "canopy",
      "name": "缝合伞面",
      "ico": "🪡",
      "base": 0,
      "buy": false
    },
    {
      "key": "umbrella",
      "name": "晴雨伞",
      "ico": "☂️",
      "base": 210,
      "sell": true
    },
    {
      "key": "fold",
      "name": "折叠伞",
      "ico": "🌂",
      "base": 285,
      "sell": true
    },
    {
      "key": "gift",
      "name": "礼品伞",
      "ico": "🎁",
      "base": 165,
      "sell": true
    }
  ],
  "startInv": {
    "fabric": 22,
    "rib": 16,
    "handle": 12,
    "paint": 10
  },
  "stations": [
    {
      "key": "cutting",
      "name": "伞布裁剪",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#7dd3fc",
      "s": 1.25,
      "cd": 2.3,
      "equip": "cutting",
      "score": 9,
      "in": {
        "fabric": 2
      },
      "out": {
        "cut": 2
      }
    },
    {
      "key": "framing",
      "name": "骨架组装",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#86efac",
      "s": 1.25,
      "cd": 2.4,
      "equip": "framing",
      "score": 10,
      "in": {
        "rib": 2
      },
      "out": {
        "frame": 2
      }
    },
    {
      "key": "sewing",
      "name": "伞面缝合",
      "model": "table",
      "x": 5,
      "z": -9,
      "color": "#f4c95d",
      "s": 1.2,
      "cd": 2.7,
      "equip": "sewing",
      "score": 13,
      "in": {
        "cut": 1,
        "frame": 1
      },
      "out": {
        "canopy": 2
      }
    },
    {
      "key": "coating",
      "name": "防水涂层",
      "model": "barrel",
      "x": 10,
      "z": -4,
      "color": "#4fd1c5",
      "s": 1.25,
      "cd": 2.9,
      "equip": "coating",
      "score": 15,
      "in": {
        "canopy": 1,
        "paint": 1
      },
      "out": {
        "umbrella": 2
      }
    },
    {
      "key": "folding",
      "name": "折叠工艺",
      "model": "machine",
      "x": 10,
      "z": 4,
      "color": "#a5b4fc",
      "s": 1.2,
      "cd": 3.1,
      "equip": "folding",
      "score": 16,
      "reqResearch": "foldtech",
      "in": {
        "umbrella": 1,
        "handle": 1
      },
      "out": {
        "fold": 2
      }
    },
    {
      "key": "gifting",
      "name": "礼品包装",
      "model": "shelf",
      "x": 3,
      "z": 10,
      "color": "#c084fc",
      "s": 1.25,
      "cd": 2.7,
      "equip": "gifting",
      "score": 12,
      "reqResearch": "giftbox",
      "in": {
        "umbrella": 1
      },
      "out": {
        "gift": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "cutting",
      "name": "自动裁布机",
      "ico": "✂️",
      "cost": 200,
      "max": 4
    },
    {
      "key": "framing",
      "name": "骨架装配线",
      "ico": "⚙️",
      "cost": 250,
      "max": 4
    },
    {
      "key": "sewing",
      "name": "高速缝纫机",
      "ico": "🪡",
      "cost": 330,
      "max": 4
    },
    {
      "key": "coating",
      "name": "纳米喷涂线",
      "ico": "🧴",
      "cost": 390,
      "max": 4
    },
    {
      "key": "folding",
      "name": "折叠机构",
      "ico": "🌂",
      "cost": 450,
      "max": 4
    },
    {
      "key": "gifting",
      "name": "礼品包装线",
      "ico": "🎁",
      "cost": 280,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "textile",
      "name": "精纺伞布",
      "ico": "🧵",
      "cost": 420,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "waterproof",
      "name": "纳米防水",
      "ico": "💧",
      "cost": 640,
      "desc": "晴雨伞溢价",
      "req": "textile",
      "price": {
        "umbrella": 1.25
      }
    },
    {
      "key": "foldtech",
      "name": "折叠机构",
      "ico": "🌂",
      "cost": 760,
      "desc": "解锁折叠伞产线",
      "req": "waterproof"
    },
    {
      "key": "giftbox",
      "name": "礼盒设计",
      "ico": "🎁",
      "cost": 1100,
      "desc": "解锁礼品伞·溢价",
      "req": "foldtech",
      "price": {
        "gift": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "街边伞摊"
    },
    {
      "p": 2,
      "day": 4,
      "name": "品牌伞厂"
    },
    {
      "p": 3,
      "day": 8,
      "name": "防水科技",
      "research": "textile"
    },
    {
      "p": 4,
      "day": 11,
      "name": "高端伞业集团",
      "research": "giftbox",
      "desc": "承接出口大单"
    }
  ],
  "events": [
    {
      "text": "梅雨季来临，晴雨伞需求上升",
      "priceMul": {
        "umbrella": 1.4
      }
    },
    {
      "text": "连锁商超订单 +¥240",
      "cash": 240
    },
    {
      "text": "车间除湿，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "折叠伞走红网络，售价 +45%",
      "priceMul": {
        "fold": 1.45
      }
    },
    {
      "text": "品牌联名收入 +¥160",
      "cash": 160
    },
    {
      "text": "伞布价格波动，成本 −¥140",
      "cash": -140
    }
  ],
  "sim": {
    "days": 12,
    "dayLength": 76,
    "cash": 3800,
    "rent": 0,
    "rep": 50
  },
  "world": {
    "mode": "third",
    "ground": "#2b3a52",
    "playerColor": "#a3e635",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "achievements": [
    {
      "key": "first",
      "name": "开门大吉",
      "ico": "🏭",
      "desc": "累计完成 10 次加工作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "货如轮转",
      "ico": "📤",
      "desc": "累计完成 20 单出货",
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
      "name": "金字口碑",
      "ico": "⭐",
      "desc": "口碑达到 80",
      "test": function(s,g){return g.rep>=80;}
    },
    {
      "key": "boss",
      "name": "行业大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ],
  "ov": "你是这座立体雨伞工厂的负责人。摄像机随你在第二视角立体空间移动，走到各工位按 E 逐步推进伞布裁剪→骨架组装→伞面缝合→防水涂层→晴雨伞产业链，研发折叠与礼盒产线，再到右侧面板采购原料、按行情出售成品、升级设备、研发新项目、招募员工。每天客流与价格都在变化，达成营收配额，12 天做成高端伞业集团！"
}
  );
})();
