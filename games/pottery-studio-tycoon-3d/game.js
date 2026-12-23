(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "pottery-studio-tycoon-3d",
  "name": "陶艺工坊大亨 3D",
  "title": "陶艺工坊大亨 3D",
  "seed": 94621,
  "quota": {
    "base": 600,
    "grow": 130,
    "bonus": 185,
    "boss": 870
  },
  "maxWorkers": 3,
  "hireCost": 350,
  "workerWage": 60,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "gem",
  "bonusRes": "glaze",
  "spoilRes": "vase",
  "hazardColor": "#b45309",
  "ground": "#e5c9a8",
  "playerColor": "#f97316",
  "decorModels": [
    "crate",
    "barrel",
    "lamp",
    "tree"
  ],
  "decorColors": [
    "#c2703e",
    "#d9a066",
    "#f4c95d",
    "#6b8e5a"
  ],
  "res": [
    {
      "key": "clay",
      "name": "精选陶土",
      "ico": "🟤",
      "base": 5
    },
    {
      "key": "glaze",
      "name": "矿物釉料",
      "ico": "🎨",
      "base": 7
    },
    {
      "key": "wood",
      "name": "窑烧木柴",
      "ico": "🪵",
      "base": 6
    },
    {
      "key": "pack",
      "name": "礼盒包装",
      "ico": "📦",
      "base": 5
    },
    {
      "key": "tool",
      "name": "修坯工具",
      "ico": "🛠️",
      "base": 6
    },
    {
      "key": "blank",
      "name": "练制泥坯",
      "ico": "🧱",
      "base": 0,
      "buy": false
    },
    {
      "key": "biscuit",
      "name": "素烧坯体",
      "ico": "🏺",
      "base": 0,
      "buy": false
    },
    {
      "key": "vase",
      "name": "彩釉瓷器",
      "ico": "🫙",
      "base": 0,
      "buy": false
    },
    {
      "key": "ceramic",
      "name": "成瓷器皿",
      "ico": "🍶",
      "base": 0,
      "buy": false
    },
    {
      "key": "teaset",
      "name": "手作茶器套装",
      "ico": "🍵",
      "base": 185,
      "sell": true
    },
    {
      "key": "exhibit",
      "name": "艺术展陈作品",
      "ico": "🖼️",
      "base": 215,
      "sell": true
    },
    {
      "key": "custom",
      "name": "定制文创瓷器",
      "ico": "🎁",
      "base": 250,
      "sell": true
    }
  ],
  "startInv": {
    "clay": 24,
    "glaze": 20,
    "wood": 22,
    "pack": 20,
    "tool": 20
  },
  "stations": [
    {
      "key": "wed",
      "name": "练泥备料",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#c2703e",
      "s": 1.25,
      "cd": 2.3,
      "equip": "wed",
      "score": 10,
      "in": {
        "clay": 1,
        "tool": 1
      },
      "out": {
        "blank": 2
      }
    },
    {
      "key": "throw",
      "name": "拉坯成型",
      "model": "wheel",
      "x": -2,
      "z": -10,
      "color": "#d97706",
      "s": 1.25,
      "cd": 2.2,
      "equip": "throw",
      "score": 10,
      "in": {
        "blank": 1,
        "wood": 1
      },
      "out": {
        "biscuit": 2
      }
    },
    {
      "key": "glazing",
      "name": "施釉彩绘",
      "model": "sink",
      "x": 5,
      "z": -9,
      "color": "#38bdf8",
      "s": 1.2,
      "cd": 2.4,
      "equip": "glazing",
      "score": 11,
      "in": {
        "biscuit": 1,
        "glaze": 1
      },
      "out": {
        "vase": 2
      }
    },
    {
      "key": "fire",
      "name": "釉烧出窑",
      "model": "oven",
      "x": 10,
      "z": -4,
      "color": "#f97316",
      "s": 1.25,
      "cd": 2.8,
      "equip": "fire",
      "score": 15,
      "in": {
        "vase": 1,
        "wood": 1
      },
      "out": {
        "ceramic": 2
      }
    },
    {
      "key": "tea",
      "name": "茶器套装",
      "model": "counter",
      "x": 10,
      "z": 4,
      "color": "#f472b6",
      "s": 1.2,
      "cd": 2.7,
      "equip": "tea",
      "score": 14,
      "reqResearch": "tea",
      "in": {
        "ceramic": 1,
        "pack": 1
      },
      "out": {
        "teaset": 2
      }
    },
    {
      "key": "exhibit",
      "name": "艺术展陈",
      "model": "shelf",
      "x": 3,
      "z": 10,
      "color": "#c084fc",
      "s": 1.25,
      "cd": 3.0,
      "equip": "exhibit",
      "score": 18,
      "reqResearch": "exhibit",
      "in": {
        "ceramic": 1,
        "glaze": 1,
        "pack": 1
      },
      "out": {
        "exhibit": 2
      }
    },
    {
      "key": "custom",
      "name": "定制文创",
      "model": "portal",
      "x": -5,
      "z": 9,
      "color": "#facc15",
      "s": 1.2,
      "cd": 3.1,
      "equip": "custom",
      "score": 20,
      "reqResearch": "custom",
      "in": {
        "ceramic": 1,
        "teaset": 1,
        "pack": 1
      },
      "out": {
        "custom": 2
      }
    }
  ],
  "equipList": [
    {
      "key": "wed",
      "name": "真空练泥机",
      "ico": "⚙️",
      "cost": 200,
      "max": 4
    },
    {
      "key": "throw",
      "name": "电动拉坯机",
      "ico": "🌀",
      "cost": 240,
      "max": 4
    },
    {
      "key": "glazing",
      "name": "釉料喷涂台",
      "ico": "🎨",
      "cost": 260,
      "max": 4
    },
    {
      "key": "fire",
      "name": "智能电窑",
      "ico": "🔥",
      "cost": 360,
      "max": 4
    },
    {
      "key": "tea",
      "name": "茶器礼盒线",
      "ico": "🍵",
      "cost": 300,
      "max": 4
    },
    {
      "key": "exhibit",
      "name": "画廊展陈架",
      "ico": "🖼️",
      "cost": 460,
      "max": 4
    },
    {
      "key": "custom",
      "name": "手作定制工坊",
      "ico": "🎁",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "kiln",
      "name": "控温烧窑体系",
      "ico": "🛡️",
      "cost": 420,
      "desc": "全线产出提升",
      "yield": 0.12
    },
    {
      "key": "tea",
      "name": "茶器美学礼盒",
      "ico": "🍵",
      "cost": 640,
      "desc": "解锁茶器套装",
      "req": "kiln",
      "price": {
        "teaset": 1.2
      }
    },
    {
      "key": "exhibit",
      "name": "艺术家联名展",
      "ico": "🖼️",
      "cost": 780,
      "desc": "解锁艺术展陈",
      "req": "tea"
    },
    {
      "key": "custom",
      "name": "城市文创定制",
      "ico": "🎁",
      "cost": 1080,
      "desc": "解锁定制文创",
      "req": "exhibit",
      "price": {
        "custom": 1.3
      }
    }
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "街角陶吧"
    },
    {
      "p": 2,
      "day": 4,
      "name": "手作陶艺工坊"
    },
    {
      "p": 3,
      "day": 8,
      "name": "陶瓷设计工作室",
      "research": "kiln"
    },
    {
      "p": 4,
      "day": 11,
      "name": "城市文创陶瓷品牌",
      "research": "custom",
      "desc": "主办全城陶艺双年展"
    }
  ],
  "events": [
    {
      "text": "茶器礼盒季开启，手作茶器需求上升",
      "priceMul": {
        "teaset": 1.4
      }
    },
    {
      "text": "文旅手作补贴拨付 +¥240",
      "cash": 240
    },
    {
      "text": "雨季陶土受潮，练泥疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "美术馆联名款走红，艺术展陈 +45%",
      "priceMul": {
        "exhibit": 1.45
      }
    },
    {
      "text": "文创市集集采返点 +¥160",
      "cash": 160
    },
    {
      "text": "窑炉检修耗材 −¥140",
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
    "ground": "#e5c9a8",
    "playerColor": "#f97316",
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
      "name": "初次拉坯",
      "ico": "🎯",
      "desc": "累计完成 10 次工位作业",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "瓷器出窑",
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
      "name": "窑火匠人",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "陶艺战队",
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
      "name": "陶艺大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
