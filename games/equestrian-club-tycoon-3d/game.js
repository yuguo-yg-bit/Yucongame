(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D({
    "id": "equestrian-club-tycoon-3d",
    "name": "马术俱乐部大亨 3D",
    "en": "Equestrian Club Tycoon 3D",
    "icon": "🏇",
    "seed": 84001,
    "world": {
      "mode": "third",
      "ground": "#2f4a3a",
      "playerColor": "#a7f3d0",
      "size": 20,
      "start": [
        0,
        15
      ],
      "fogStart": 30,
      "fogEnd": 96
    },
    "title": "马术俱乐部大亨 3D",
    "sim": {
      "days": 12,
      "dayLength": 74,
      "cash": 3400,
      "rent": 200,
      "rep": 50
    },
    "quota": {
      "base": 540,
      "grow": 116,
      "bonus": 160,
      "boss": 760
    },
    "maxWorkers": 3,
    "hireCost": 300,
    "workerWage": 52,
    "equipGain": 0.34,
    "hazards": 2,
    "decorCount": 18,
    "bonusModel": "coin",
    "desc": "第二视角亲手经营立体马术俱乐部：采购草料、驯养马匹、训练骑术、承办赛事与收取会员费，12 天把小马场做成闻名遐迩的马术名校。",
    "ov": "你是马术俱乐部的场长。摄像机随你在第二视角立体马场移动，走到各工位按 E 逐步作业：备料→驯马→训练→赛事，再到右侧面板采购草料、出售会员与赛事门票、升级马厩、研发训练法、雇请教练。行情每天波动，每天达成营收配额，12 天做成马术名校！",
    "res": [
      {
        "key": "hay",
        "name": "优质草料",
        "ico": "🌾",
        "base": 8
      },
      {
        "key": "grain",
        "name": "精饲料",
        "ico": "🌽",
        "base": 11
      },
      {
        "key": "saddle",
        "name": "马具",
        "ico": "🪢",
        "base": 14
      },
      {
        "key": "colt",
        "name": "幼驹",
        "ico": "🐴",
        "base": 0,
        "buy": false
      },
      {
        "key": "horse",
        "name": "训练马",
        "ico": "🐎",
        "base": 0,
        "buy": false
      },
      {
        "key": "member",
        "name": "会员会费",
        "ico": "🎫",
        "base": 140,
        "sell": true
      },
      {
        "key": "prize",
        "name": "赛事奖金",
        "ico": "🏆",
        "base": 190,
        "sell": true
      }
    ],
    "startInv": {
      "hay": 16,
      "grain": 12,
      "saddle": 10
    },
    "stations": [
      {
        "key": "breed",
        "name": "配种马厩",
        "model": "crate",
        "x": -9,
        "z": -9,
        "color": "#c084fc",
        "s": 1.25,
        "in": {
          "hay": 3,
          "grain": 2
        },
        "out": {
          "colt": 2
        },
        "cd": 2.4,
        "equip": "breed",
        "score": 9
      },
      {
        "key": "train",
        "name": "驯马场",
        "model": "fence",
        "x": -2,
        "z": -10,
        "color": "#fbbf24",
        "s": 1.3,
        "in": {
          "colt": 2,
          "saddle": 1
        },
        "out": {
          "horse": 2
        },
        "cd": 2.6,
        "equip": "train",
        "score": 11
      },
      {
        "key": "ride",
        "name": "骑术学校",
        "model": "building",
        "x": 5,
        "z": -9,
        "color": "#a3e635",
        "s": 1.3,
        "in": {
          "horse": 2
        },
        "out": {
          "member": 4
        },
        "cd": 2.7,
        "equip": "ride",
        "score": 14
      },
      {
        "key": "event",
        "name": "赛事中心",
        "model": "ring",
        "x": 10,
        "z": -4,
        "color": "#38bdf8",
        "s": 1.3,
        "in": {
          "horse": 3
        },
        "out": {
          "prize": 3
        },
        "cd": 3.0,
        "equip": "event",
        "score": 15
      }
    ],
    "equipList": [
      {
        "key": "breed",
        "name": "配种马厩",
        "ico": "🏠",
        "cost": 190,
        "max": 4
      },
      {
        "key": "train",
        "name": "驯马场",
        "ico": "🪢",
        "cost": 230,
        "max": 4
      },
      {
        "key": "ride",
        "name": "骑术学校",
        "ico": "🏫",
        "cost": 300,
        "max": 4
      },
      {
        "key": "event",
        "name": "赛事中心",
        "ico": "🏟️",
        "cost": 360,
        "max": 4
      }
    ],
    "researchList": [
      {
        "key": "blood",
        "name": "良种血统",
        "ico": "🧬",
        "cost": 440,
        "desc": "全线产量提升",
        "yield": 0.12
      },
      {
        "key": "dressage",
        "name": "盛装舞步",
        "ico": "💃",
        "cost": 680,
        "desc": "会员会费提升",
        "req": "blood",
        "price": {
          "member": 1.26
        }
      },
      {
        "key": "jump",
        "name": "障碍赛训",
        "ico": "🏇",
        "cost": 900,
        "desc": "赛事奖金提升",
        "req": "dressage",
        "price": {
          "prize": 1.28
        }
      },
      {
        "key": "academy",
        "name": "马术名校",
        "ico": "🎓",
        "cost": 1150,
        "desc": "产量大幅提升",
        "req": "jump",
        "yield": 0.2
      }
    ],
    "spoilRes": "horse",
    "hazardColor": "#9fb8ab",
    "decorModels": [
      "tree",
      "lamp",
      "fence",
      "sign"
    ],
    "decorColors": [
      "#1f7a43",
      "#f4c95d",
      "#557361",
      "#1f6b45"
    ],
    "bonusRes": "hay",
    "phases": [
      {
        "p": 1,
        "day": 1,
        "name": "小型马场"
      },
      {
        "p": 2,
        "day": 4,
        "name": "骑术俱乐部"
      },
      {
        "p": 3,
        "day": 8,
        "name": "赛事名门",
        "research": "dressage",
        "desc": "盛装舞步"
      },
      {
        "p": 4,
        "day": 11,
        "name": "马术名校",
        "research": "academy",
        "desc": "马术名校"
      }
    ],
    "events": [
      {
        "text": "会员招募火热，会费 +30%",
        "priceMul": {
          "member": 1.3
        }
      },
      {
        "text": "赞助商注资 +¥220",
        "cash": 220
      },
      {
        "text": "马匹流感，疲劳 +20",
        "fatigue": 20
      },
      {
        "text": "大赛邀约，奖金 +45%",
        "priceMul": {
          "prize": 1.45
        }
      },
      {
        "text": "政府补贴 +¥160",
        "cash": 160
      },
      {
        "text": "草料涨价，支出 −¥130",
        "cash": -130
      }
    ],
    "achievements": [
      {
        "key": "first",
        "name": "初出茅庐",
        "ico": "🏇",
        "desc": "累计产出 10 件",
        "test": function(s,g){return s.totalProduced>=10;}
      },
      {
        "key": "seller",
        "name": "会员满堂",
        "ico": "🎫",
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
        "name": "教练满员",
        "ico": "👷",
        "desc": "雇佣 3 名员工",
        "test": function(s,g){return s.workers>=3;}
      },
      {
        "key": "fame",
        "name": "口碑大师",
        "ico": "⭐",
        "desc": "口碑达到 90",
        "test": function(s,g){return g.rep>=90;}
      },
      {
        "key": "brand",
        "name": "事业巅峰",
        "ico": "🌍",
        "desc": "进入阶段 4",
        "test": function(s,g){return s.phase>=4;}
      },
      {
        "key": "boss",
        "name": "马术巨头",
        "ico": "👑",
        "desc": "完成 12 天经营",
        "test": function(s,g){return s.finished&&g.day>=12;}
      }
    ]
  }
  );
})();
