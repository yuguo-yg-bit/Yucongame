(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D({
  "id": "police-station-tycoon-3d",
  "name": "警察局大亨 3D",
  "en": "Police Station Tycoon 3D",
  "icon": "👮",
  "seed": 91001,
  "world": {
    "mode": "third",
    "ground": "#26313f",
    "playerColor": "#93c5fd",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "警察局大亨 3D",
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
  "desc": "第二视角亲手经营立体警察局：接警研判、现场勘察、取证鉴定、审讯结案、立功嘉奖，12 天做成标杆警局。",
  "ov": "你是派出所所长。走到各工位按 E 逐步办案：接警→勘察→取证→审讯→嘉奖，右侧面板采购、结案、升级、研发、招募。每天达成破案配额，12 天做成标杆警局！",
  "res": [
    {
      "key": "tip",
      "name": "线索",
      "ico": "🔎",
      "base": 14
    },
    {
      "key": "scene",
      "name": "现场记录",
      "ico": "📋",
      "base": 0,
      "buy": false
    },
    {
      "key": "evidence",
      "name": "证据",
      "ico": "🧾",
      "base": 0,
      "buy": false
    },
    {
      "key": "case",
      "name": "案卷",
      "ico": "📁",
      "base": 0,
      "buy": false
    },
    {
      "key": "closed",
      "name": "结案",
      "ico": "✅",
      "base": 150,
      "sell": true
    },
    {
      "key": "merit",
      "name": "功勋",
      "ico": "🏅",
      "base": 240,
      "sell": true
    }
  ],
  "startInv": {
    "tip": 20
  },
  "stations": [
    {
      "key": "dispatch",
      "name": "接警台",
      "model": "counter",
      "x": -9,
      "z": -9,
      "color": "#60a5fa",
      "s": 1.25,
      "in": {
        "tip": 2
      },
      "out": {
        "scene": 3
      },
      "cd": 2.4,
      "equip": "dispatch",
      "score": 9
    },
    {
      "key": "scene",
      "name": "勘察组",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#93c5fd",
      "s": 1.2,
      "in": {
        "scene": 3
      },
      "out": {
        "evidence": 3
      },
      "cd": 2.6,
      "equip": "scene",
      "score": 12
    },
    {
      "key": "forensic",
      "name": "鉴定室",
      "model": "sink",
      "x": 5,
      "z": -9,
      "color": "#a5b4fc",
      "s": 1.3,
      "in": {
        "evidence": 3
      },
      "out": {
        "case": 3
      },
      "cd": 2.7,
      "equip": "forensic",
      "score": 14
    },
    {
      "key": "court",
      "name": "审讯室",
      "model": "oven",
      "x": 10,
      "z": -4,
      "color": "#fb923c",
      "s": 1.3,
      "in": {
        "case": 3
      },
      "out": {
        "closed": 3
      },
      "cd": 2.7,
      "equip": "court",
      "score": 14
    },
    {
      "key": "honor",
      "name": "嘉奖办",
      "model": "building",
      "x": 10,
      "z": 4,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "closed": 2
      },
      "out": {
        "merit": 3
      },
      "cd": 3,
      "equip": "honor",
      "score": 16,
      "reqResearch": "merit"
    }
  ],
  "equipList": [
    {
      "key": "dispatch",
      "name": "接警台",
      "ico": "📞",
      "cost": 200,
      "max": 4
    },
    {
      "key": "scene",
      "name": "勘察组",
      "ico": "🔦",
      "cost": 260,
      "max": 4
    },
    {
      "key": "forensic",
      "name": "鉴定室",
      "ico": "🔬",
      "cost": 340,
      "max": 4
    },
    {
      "key": "court",
      "name": "审讯室",
      "ico": "⚖️",
      "cost": 400,
      "max": 4
    },
    {
      "key": "honor",
      "name": "嘉奖办",
      "ico": "🏅",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "trace",
      "name": "痕迹提取",
      "ico": "🔍",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "dna",
      "name": "法医物证",
      "ico": "🧬",
      "cost": 650,
      "desc": "产量提升",
      "req": "trace",
      "yield": 0.14
    },
    {
      "key": "merit",
      "name": "立功嘉奖制度",
      "ico": "🏅",
      "cost": 880,
      "desc": "解锁嘉奖办",
      "req": "dna"
    },
    {
      "key": "intel",
      "name": "智慧警务",
      "ico": "💻",
      "cost": 1100,
      "desc": "结案售价提升",
      "req": "merit",
      "price": {
        "closed": 1.25,
        "merit": 1.3
      }
    }
  ],
  "spoilRes": "scene",
  "hazardColor": "#93a4b8",
  "decorModels": [
    "tree",
    "crate",
    "barrel",
    "machine"
  ],
  "decorColors": [
    "#1f7a43",
    "#8a6236",
    "#3b5a7a",
    "#5b6b7a"
  ],
  "bonusRes": "tip",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区警务"
    },
    {
      "p": 2,
      "day": 4,
      "name": "责任区中队"
    },
    {
      "p": 3,
      "day": 8,
      "name": "刑侦大队",
      "research": "dna"
    },
    {
      "p": 4,
      "day": 11,
      "name": "标杆警局",
      "research": "intel",
      "desc": "智慧警务"
    }
  ],
  "events": [
    {
      "text": " assizes 集中破案周，结案 +30%",
      "priceMul": {
        "closed": 1.3
      }
    },
    {
      "text": "上级嘉奖专项拨款 +¥240",
      "cash": 240
    },
    {
      "text": "连续出警，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "功臣表彰，功勋 +45%",
      "priceMul": {
        "merit": 1.45
      }
    },
    {
      "text": "治安基金补贴 +¥160",
      "cash": 160
    },
    {
      "text": "装备涨价，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首批结案",
      "ico": "✅",
      "desc": "累计结案 10 件",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "战绩赫赫",
      "ico": "📁",
      "desc": "累计上缴 20 单",
      "test": function(s,g){return s.totalSold>=20;}
    },
    {
      "key": "rich",
      "name": "单日破案破千",
      "ico": "💰",
      "desc": "单日营收 ≥1000",
      "test": function(s,g){return s.maxDayRev>=1000;}
    },
    {
      "key": "tech",
      "name": "科技强警",
      "ico": "🔬",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "警员满员",
      "ico": "👮",
      "desc": "招募 3 名警员",
      "test": function(s,g){return s.workers>=3;}
    },
    {
      "key": "fame",
      "name": "安心口碑",
      "ico": "⭐",
      "desc": "口碑达到 80",
      "test": function(s,g){return g.rep>=80;}
    },
    {
      "key": "boss",
      "name": "警察大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
