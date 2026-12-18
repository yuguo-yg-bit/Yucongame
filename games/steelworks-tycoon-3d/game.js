(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D({
    "id": "steelworks-tycoon-3d",
    "name": "钢铁冶炼大亨 3D",
    "en": "Steelworks Tycoon 3D",
    "icon": "🏭",
    "seed": 85001,
    "world": {
      "mode": "third",
      "ground": "#3a3f42",
      "playerColor": "#fbbf24",
      "size": 20,
      "start": [
        0,
        15
      ],
      "fogStart": 30,
      "fogEnd": 96
    },
    "title": "钢铁冶炼大亨 3D",
    "sim": {
      "days": 12,
      "dayLength": 74,
      "cash": 3600,
      "rent": 220,
      "rep": 50
    },
    "quota": {
      "base": 580,
      "grow": 124,
      "bonus": 170,
      "boss": 820
    },
    "maxWorkers": 3,
    "hireCost": 320,
    "workerWage": 56,
    "equipGain": 0.34,
    "hazards": 3,
    "decorCount": 16,
    "bonusModel": "coin",
    "desc": "第二视角亲手经营立体钢铁厂：采购铁矿石与焦炭、烧结高炉、转炉炼钢、连铸轧材，出售钢材与特种合金，12 天把小作坊做成钢铁巨头。",
    "ov": "你是钢铁厂的厂长。摄像机随你在第二视角立体厂区移动，走到各工位按 E 逐步作业：烧结→高炉炼铁→转炉炼钢→连铸轧材，再到右侧面板采购矿料、出售钢材、升级设备、研发冶炼技术、雇请工人。钢价每天波动，每天达成营收配额，12 天做成钢铁巨头！",
    "res": [
      {
        "key": "ore",
        "name": "铁矿石",
        "ico": "⛏️",
        "base": 9
      },
      {
        "key": "coke",
        "name": "焦炭",
        "ico": "⚫",
        "base": 12
      },
      {
        "key": "lime",
        "name": "石灰石",
        "ico": "🪨",
        "base": 7
      },
      {
        "key": "pig",
        "name": "生铁",
        "ico": "🔴",
        "base": 0,
        "buy": false
      },
      {
        "key": "billet",
        "name": "钢坯",
        "ico": "🟠",
        "base": 0,
        "buy": false
      },
      {
        "key": "steel",
        "name": "钢材",
        "ico": "🏗️",
        "base": 150,
        "sell": true
      },
      {
        "key": "alloy",
        "name": "特种合金",
        "ico": "🛠️",
        "base": 210,
        "sell": true
      }
    ],
    "startInv": {
      "ore": 18,
      "coke": 14,
      "lime": 10
    },
    "stations": [
      {
        "key": "sinter",
        "name": "烧结炉",
        "model": "machine",
        "x": -9,
        "z": -9,
        "color": "#f97316",
        "s": 1.25,
        "in": {
          "ore": 3,
          "coke": 1
        },
        "out": {
          "pig": 2
        },
        "cd": 2.4,
        "equip": "blast",
        "score": 9
      },
      {
        "key": "limekiln",
        "name": "石灰窑",
        "model": "oven",
        "x": -2,
        "z": -10,
        "color": "#fbbf24",
        "s": 1.3,
        "in": {
          "lime": 2,
          "coke": 1
        },
        "out": {
          "pig": 2
        },
        "cd": 2.6,
        "equip": "blast",
        "score": 11
      },
      {
        "key": "converter",
        "name": "转炉炼钢",
        "model": "building",
        "x": 5,
        "z": -9,
        "color": "#a3e635",
        "s": 1.3,
        "in": {
          "pig": 3
        },
        "out": {
          "steel": 4
        },
        "cd": 2.7,
        "equip": "steel",
        "score": 14
      },
      {
        "key": "rolling",
        "name": "特种轧线",
        "model": "machine",
        "x": 10,
        "z": -4,
        "color": "#38bdf8",
        "s": 1.3,
        "in": {
          "steel": 2
        },
        "out": {
          "alloy": 3
        },
        "cd": 3.0,
        "equip": "roll",
        "score": 15
      }
    ],
    "equipList": [
      {
        "key": "blast",
        "name": "高炉",
        "ico": "🏭",
        "cost": 200,
        "max": 4
      },
      {
        "key": "steel",
        "name": "转炉",
        "ico": "⚙️",
        "cost": 260,
        "max": 4
      },
      {
        "key": "roll",
        "name": "轧机",
        "ico": "🛞",
        "cost": 320,
        "max": 4
      }
    ],
    "researchList": [
      {
        "key": "coke",
        "name": "焦比优化",
        "ico": "🔥",
        "cost": 460,
        "desc": "全线产量提升",
        "yield": 0.12
      },
      {
        "key": "oxygen",
        "name": "富氧炼钢",
        "ico": "💨",
        "cost": 700,
        "desc": "产量提升",
        "req": "coke",
        "yield": 0.14
      },
      {
        "key": "quality",
        "name": "精轧工艺",
        "ico": "📐",
        "cost": 920,
        "desc": "钢材售价提升",
        "req": "oxygen",
        "price": {
          "steel": 1.26
        }
      },
      {
        "key": "special",
        "name": "特种冶炼",
        "ico": "🧪",
        "cost": 1180,
        "desc": "合金售价提升",
        "req": "quality",
        "price": {
          "alloy": 1.3
        }
      }
    ],
    "spoilRes": "steel",
    "hazardColor": "#b8c8cc",
    "decorModels": [
      "rock",
      "lamp",
      "crate",
      "barrel"
    ],
    "decorColors": [
      "#5f6f66",
      "#f4c95d",
      "#8a6236",
      "#3f7f5f"
    ],
    "bonusRes": "ore",
    "phases": [
      {
        "p": 1,
        "day": 1,
        "name": "小冶炼厂"
      },
      {
        "p": 2,
        "day": 4,
        "name": "钢铁工厂"
      },
      {
        "p": 3,
        "day": 8,
        "name": "现代钢城",
        "research": "oxygen"
      },
      {
        "p": 4,
        "day": 11,
        "name": "钢铁巨头",
        "research": "special",
        "desc": "特种冶炼"
      }
    ],
    "events": [
      {
        "text": "基建潮来袭，钢材 +30%",
        "priceMul": {
          "steel": 1.3
        }
      },
      {
        "text": "订单预付款 +¥240",
        "cash": 240
      },
      {
        "text": "设备故障，疲劳 +20",
        "fatigue": 20
      },
      {
        "text": "航天订单，合金 +45%",
        "priceMul": {
          "alloy": 1.45
        }
      },
      {
        "text": "环保奖励 +¥160",
        "cash": 160
      },
      {
        "text": "矿价上涨，支出 −¥140",
        "cash": -140
      }
    ],
    "achievements": [
      {
        "key": "first",
        "name": "第一炉钢",
        "ico": "🔥",
        "desc": "累计产出 10 件",
        "test": function(s,g){return s.totalProduced>=10;}
      },
      {
        "key": "seller",
        "name": "钢材畅销",
        "ico": "🏗️",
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
        "name": "工人满员",
        "ico": "👷",
        "desc": "雇佣 3 名工人",
        "test": function(s,g){return s.workers>=3;}
      },
      {
        "key": "fame",
        "name": "口碑名企",
        "ico": "⭐",
        "desc": "口碑达到 80",
        "test": function(s,g){return g.rep>=80;}
      },
      {
        "key": "boss",
        "name": "钢铁巨头",
        "ico": "👑",
        "desc": "完成 12 天经营",
        "test": function(s,g){return s.finished&&s.day>=12;}
      }
    ]
  }
  );
})();
