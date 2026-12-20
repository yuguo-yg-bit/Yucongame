(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D({
  "id": "fire-station-tycoon-3d",
  "name": "消防局大亨 3D",
  "en": "Fire Station Tycoon 3D",
  "icon": "🚒",
  "seed": 93001,
  "world": {
    "mode": "third",
    "ground": "#2b2020",
    "playerColor": "#fb923c",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "消防局大亨 3D",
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
  "desc": "第二视角亲手经营立体消防局：接警研判、出警驰援、扑灭火势、抢险救援、表彰嘉奖，守护城市平安，12 天把小中队做成标杆消防局。",
  "ov": "你是消防中队长。摄像机随你在第二视角立体消防局移动，走到各工位按 E 逐步处置：接警→出警→灭火→救援→嘉奖，再到右侧面板采购消防物资、结案上缴、升级装备、研发消防技术、招募消防员。险情每天变化，每天达成救援配额，12 天做成标杆消防局！",
  "res": [
    {
      "key": "alarm",
      "name": "警情",
      "ico": "📞",
      "base": 14
    },
    {
      "key": "dispatch",
      "name": "出动单",
      "ico": "📋",
      "base": 0,
      "buy": false
    },
    {
      "key": "fire",
      "name": "火情控制",
      "ico": "🚒",
      "base": 0,
      "buy": false
    },
    {
      "key": "rescue",
      "name": "救援记录",
      "ico": "🧯",
      "base": 0,
      "buy": false
    },
    {
      "key": "safe",
      "name": "平安捷报",
      "ico": "✅",
      "base": 150,
      "sell": true
    },
    {
      "key": "honor",
      "name": "功勋勋章",
      "ico": "🏅",
      "base": 240,
      "sell": true
    }
  ],
  "startInv": {
    "alarm": 20
  },
  "stations": [
    {
      "key": "dispatch",
      "name": "接警台",
      "model": "counter",
      "x": -9,
      "z": -9,
      "color": "#fb923c",
      "s": 1.25,
      "in": {
        "alarm": 2
      },
      "out": {
        "dispatch": 3
      },
      "cd": 2.4,
      "equip": "dispatch",
      "score": 9
    },
    {
      "key": "engine",
      "name": "出警库",
      "model": "car",
      "x": -2,
      "z": -10,
      "color": "#ef4444",
      "s": 1.3,
      "in": {
        "dispatch": 3
      },
      "out": {
        "fire": 3
      },
      "cd": 2.6,
      "equip": "engine",
      "score": 12
    },
    {
      "key": "hose",
      "name": "灭火组",
      "model": "sink",
      "x": 5,
      "z": -9,
      "color": "#60a5fa",
      "s": 1.3,
      "in": {
        "fire": 3
      },
      "out": {
        "rescue": 3
      },
      "cd": 2.7,
      "equip": "hose",
      "score": 14
    },
    {
      "key": "rescue",
      "name": "抢险队",
      "model": "oven",
      "x": 10,
      "z": -4,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "rescue": 3
      },
      "out": {
        "safe": 3
      },
      "cd": 2.7,
      "equip": "rescue",
      "score": 14
    },
    {
      "key": "honor",
      "name": "表彰办",
      "model": "building",
      "x": 10,
      "z": 4,
      "color": "#f87171",
      "s": 1.3,
      "in": {
        "safe": 2
      },
      "out": {
        "honor": 3
      },
      "cd": 3,
      "equip": "honor",
      "score": 16,
      "reqResearch": "honor"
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
      "key": "engine",
      "name": "出警库",
      "ico": "🚒",
      "cost": 260,
      "max": 4
    },
    {
      "key": "hose",
      "name": "灭火组",
      "ico": "🧯",
      "cost": 340,
      "max": 4
    },
    {
      "key": "rescue",
      "name": "抢险队",
      "ico": "🚨",
      "cost": 400,
      "max": 4
    },
    {
      "key": "honor",
      "name": "表彰办",
      "ico": "🏅",
      "cost": 460,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "alarm",
      "name": "智能接警",
      "ico": "📞",
      "cost": 420,
      "desc": "全线产量提升",
      "yield": 0.12
    },
    {
      "key": "foam",
      "name": "高效泡沫",
      "ico": "🧪",
      "cost": 650,
      "desc": "产量提升",
      "req": "alarm",
      "yield": 0.14
    },
    {
      "key": "honor",
      "name": "表彰制度",
      "ico": "🏅",
      "cost": 880,
      "desc": "解锁表彰办",
      "req": "foam"
    },
    {
      "key": "intel",
      "name": "智慧消防",
      "ico": "💻",
      "cost": 1100,
      "desc": "捷报售价提升",
      "req": "honor",
      "price": {
        "safe": 1.25,
        "honor": 1.3
      }
    }
  ],
  "spoilRes": "dispatch",
  "hazardColor": "#b8a4a4",
  "decorModels": [
    "tree",
    "crate",
    "barrel",
    "machine"
  ],
  "decorColors": [
    "#8a3a3a",
    "#8a6236",
    "#7a3a3a",
    "#5b4a4a"
  ],
  "bonusRes": "alarm",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区中队"
    },
    {
      "p": 2,
      "day": 4,
      "name": "责任消防站"
    },
    {
      "p": 3,
      "day": 8,
      "name": "特勤大队",
      "research": "foam"
    },
    {
      "p": 4,
      "day": 11,
      "name": "标杆消防局",
      "research": "intel",
      "desc": "智慧消防"
    }
  ],
  "events": [
    {
      "text": " 集中灭火周，捷报 +30%",
      "priceMul": {
        "safe": 1.3
      }
    },
    {
      "text": " 上级专项拨款 +¥240",
      "cash": 240
    },
    {
      "text": " 连续出警，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": " 功臣表彰，勋章 +45%",
      "priceMul": {
        "honor": 1.45
      }
    },
    {
      "text": " 消防基金补贴 +¥160",
      "cash": 160
    },
    {
      "text": " 装备涨价，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首批捷报",
      "ico": "✅",
      "desc": "累计完成 10 次救援",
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
      "name": "单日营收破千",
      "ico": "💰",
      "desc": "单日营收 ≥1000",
      "test": function(s,g){return s.maxDayRev>=1000;}
    },
    {
      "key": "tech",
      "name": "科技强消",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "消防员满员",
      "ico": "🚒",
      "desc": "招募 3 名消防员",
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
      "name": "消防大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
