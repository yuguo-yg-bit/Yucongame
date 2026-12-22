(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "gum-factory-tycoon-3d",
  "seed": 63201,
  "title": "口香糖工厂大亨 3D",
  "quota": {
    "base": 600,
    "grow": 130,
    "bonus": 175,
    "boss": 850
  },
  "maxWorkers": 3,
  "hireCost": 330,
  "workerWage": 58,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "bonusRes": "gum",
  "spoilRes": "chew",
  "hazardColor": "#c8b8cc",
  "ground": "#3a2b4a",
  "playerColor": "#a3e635",
  "decorModels": [
    "lamp",
    "tree",
    "sign",
    "barrel"
  ],
  "decorColors": [
    "#f4c95d",
    "#2f9d5e",
    "#a3e635",
    "#c084fc"
  ],
  "res": [
    {
      "key": "gum",
      "name": "胶基",
      "ico": "🫧",
      "base": 7
    },
    {
      "key": "sugar",
      "name": "糖粉",
      "ico": "🍬",
      "base": 5
    },
    {
      "key": "flavor",
      "name": "香精",
      "ico": "🌿",
      "base": 9
    },
    {
      "key": "wrap",
      "name": "包装纸",
      "ico": "📦",
      "base": 8
    },
    {
      "key": "soft",
      "name": "软胶基",
      "ico": "🫧",
      "base": 0,
      "buy": false
    },
    {
      "key": "mixed",
      "name": "调味糖团",
      "ico": "🍭",
      "base": 0,
      "buy": false
    },
    {
      "key": "shaped",
      "name": "成型糖块",
      "ico": "🧁",
      "base": 0,
      "buy": false
    },
    {
      "key": "chew",
      "name": "口香糖",
      "ico": "🍬",
      "base": 180,
      "sell": true
    },
    {
      "key": "mint",
      "name": "薄荷糖",
      "ico": "🌱",
      "base": 245,
      "sell": true
    },
    {
      "key": "bubble",
      "name": "泡泡糖",
      "ico": "🫧",
      "base": 150,
      "sell": true
    }
  ],
  "startInv": {
    "gum": 24,
    "sugar": 20,
    "flavor": 14,
    "wrap": 12
  },
  "stations": [
    {
      "key": "refine",
      "name": "软胶炼制",
      "model": "oven",
      "x": -9,
      "z": -9,
      "color": "#7dd3fc",
      "s": 1.25,
      "cd": 2.3,
      "equip": "refine",
      "score": 9,
      "in": {
        "gum": 2
      },
      "out": {
        "soft": 2
      }
    },
    {
      "key": "mixing",
      "name": "加糖搅拌",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#86efac",
      "s": 1.25,
      "cd": 2.4,
      "equip": "mixing",
      "score": 10,
      "in": {
        "soft": 1,
        "sugar": 2
      },
      "out": {
        "mixed": 2
      }
    },
    {
      "key": "shaping",
      "name": "成型切块",
      "model": "machine",
      "x": 5,
      "z": -9,
      "color": "#f4c95d",
      "s": 1.2,
      "cd": 2.7,
      "equip": "shaping",
      "score": 13,
      "in": {
        "mixed": 1,
        "flavor": 1
      },
      "out": {
        "shaped": 2
      }
    },
    {
      "key": "packing",
      "name": "包装出杯",
      "model": "cashier",
      "x": 10,
      "z": -4,
      "color": "#4fd1c5",
      "s": 1.25,
      "cd": 2.9,
      "equip": "packing",
      "score": 15,
      "in": {
        "shaped": 1,
        "wrap": 1
      },
      "out": {
        "chew": 2
      }
    },
    {
      "key": "mintline",
      "name": "薄荷产线",
      "model": "machine",
      "x": 10,
      "z": 4,
      "color": "#a5b4fc",
      "s": 1.2,
      "cd": 3.1,
      "equip": "mintline",
      "score": 16,
      "reqResearch": "cool",
      "in": {
        "shaped": 1,
        "flavor": 1
      },
      "out": {
        "mint": 2
      }
    },
    {
      "key": "bubbleline",
      "name": "泡泡产线",
      "model": "oven",
      "x": 3,
      "z": 10,
      "color": "#c084fc",
      "s": 1.25,
      "cd": 2.7,
      "equip": "bubbleline",
      "score": 12,
      "reqResearch": "bubbletech",
      "in": {
        "mixed": 1,
        "sugar": 1
      },
      "out": {
        "bubble": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "refine",
      "name": "连续炼胶机",
      "ico": "🔥",
      "cost": 200,
      "max": 4
    },
    {
      "key": "mixing",
      "name": "高速搅拌机",
      "ico": "⚙️",
      "cost": 250,
      "max": 4
    },
    {
      "key": "shaping",
      "name": "精密成型机",
      "ico": "🧁",
      "cost": 330,
      "max": 4
    },
    {
      "key": "packing",
      "name": "自动包装线",
      "ico": "📦",
      "cost": 390,
      "max": 4
    },
    {
      "key": "mintline",
      "name": "薄荷冷却线",
      "ico": "🌱",
      "cost": 450,
      "max": 4
    },
    {
      "key": "bubbleline",
      "name": "膨化生产线",
      "ico": "🫧",
      "cost": 280,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "hygiene",
      "name": "洁净车间",
      "ico": "🧼",
      "cost": 420,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "cool",
      "name": "清凉配方",
      "ico": "❄️",
      "cost": 640,
      "desc": "薄荷糖溢价",
      "req": "hygiene",
      "price": {
        "mint": 1.25
      }
    },
    {
      "key": "bubbletech",
      "name": "膨化技术",
      "ico": "🫧",
      "cost": 760,
      "desc": "解锁泡泡糖产线",
      "req": "cool"
    },
    {
      "key": "brand",
      "name": "品牌营销",
      "ico": "📣",
      "cost": 1100,
      "desc": "解锁礼品装·溢价",
      "req": "bubbletech",
      "price": {
        "chew": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "街边小作坊"
    },
    {
      "p": 2,
      "day": 4,
      "name": "糖果车间"
    },
    {
      "p": 3,
      "day": 8,
      "name": "洁净产线",
      "research": "hygiene"
    },
    {
      "p": 4,
      "day": 11,
      "name": "糖果集团",
      "research": "brand",
      "desc": "承接出口大单"
    }
  ],
  "events": [
    {
      "text": "开学季热销，口香糖需求上升",
      "priceMul": {
        "chew": 1.4
      }
    },
    {
      "text": "连锁便利店订单 +¥240",
      "cash": 240
    },
    {
      "text": "设备清洗，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "薄荷糖走红，售价 +45%",
      "priceMul": {
        "mint": 1.45
      }
    },
    {
      "text": "品牌联名收入 +¥160",
      "cash": 160
    },
    {
      "text": "糖价波动，成本 −¥140",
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
    "ground": "#3a2b4a",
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
  "ov": "你是这座立体口香糖工厂的负责人。摄像机随你在第二视角立体空间移动，走到各工位按 E 逐步推进软胶炼制→加糖搅拌→成型切块→包装出杯→口香糖产业链，研发薄荷与泡泡糖产线，再到右侧面板采购原料、按行情出售成品、升级设备、研发新项目、招募员工。每天客流与价格都在变化，达成营收配额，12 天做成糖果集团！"
}
  );
})();
