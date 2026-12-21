(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "blood-bank-tycoon-3d",
  "name": "献血服务中心大亨 3D",
  "en": "Blood Bank Tycoon 3D",
  "icon": "🩸",
  "seed": 91337,
  "world": {
    "mode": "third",
    "ground": "#2a1c2c",
    "playerColor": "#f472b6",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "献血服务中心大亨 3D",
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
  "desc": "第二视角亲手经营立体献血服务中心：献血登记、健康体检、采血检测、成分分离、冷藏配送、爱心回馈，12 天把小采血点做成全城信赖的献血枢纽。",
  "ov": "你是献血服务中心主任。摄像机随你在第二视角立体献血大厅移动，走到各工位按 E 逐步推进：登记→体检→采血→检测→分离→冷藏配送，再到右侧面板招募献血者、出售血液制品与爱心纪念品、升级工位、研发快速检测与冷链储运、招募医护。每天献血人数与用血需求都在变化，达成营收配额，12 天做成献血枢纽！",
  "res": [
    {
      "key": "donor",
      "name": "献血者线索",
      "ico": "📣",
      "base": 16
    },
    {
      "key": "reg",
      "name": "献血登记",
      "ico": "📋",
      "base": 0,
      "buy": false
    },
    {
      "key": "test",
      "name": "健康体检",
      "ico": "🩺",
      "base": 0,
      "buy": false
    },
    {
      "key": "collect",
      "name": "采集血液",
      "ico": "🩸",
      "base": 0,
      "buy": false
    },
    {
      "key": "separate",
      "name": "成分分离",
      "ico": "⚗️",
      "base": 0,
      "buy": false
    },
    {
      "key": "product",
      "name": "血液制品",
      "ico": "💉",
      "base": 260,
      "sell": true
    },
    {
      "key": "gift",
      "name": "爱心纪念品",
      "ico": "🎁",
      "base": 200,
      "sell": true
    }
  ],
  "startInv": {
    "donor": 20
  },
  "stations": [
    {
      "key": "regdesk",
      "name": "登记台",
      "model": "table",
      "x": -9,
      "z": -9,
      "color": "#f472b6",
      "s": 1.25,
      "in": {
        "donor": 2
      },
      "out": {
        "reg": 3
      },
      "cd": 2.4,
      "equip": "regdesk",
      "score": 9
    },
    {
      "key": "physical",
      "name": "体检区",
      "model": "machine",
      "x": -2,
      "z": -10,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "reg": 3
      },
      "out": {
        "test": 3
      },
      "cd": 2.6,
      "equip": "physical",
      "score": 12
    },
    {
      "key": "collect",
      "name": "采血室",
      "model": "counter",
      "x": 5,
      "z": -9,
      "color": "#a3e635",
      "s": 1.3,
      "in": {
        "test": 3
      },
      "out": {
        "collect": 3
      },
      "cd": 2.7,
      "equip": "collect",
      "score": 14
    },
    {
      "key": "lab",
      "name": "检验科",
      "model": "sink",
      "x": 10,
      "z": -4,
      "color": "#c084fc",
      "s": 1.35,
      "in": {
        "collect": 3
      },
      "out": {
        "separate": 3
      },
      "cd": 2.7,
      "equip": "lab",
      "score": 14
    },
    {
      "key": "center",
      "name": "成分制备",
      "model": "building",
      "x": 10,
      "z": 4,
      "color": "#60a5fa",
      "s": 1.3,
      "in": {
        "separate": 3
      },
      "out": {
        "product": 3
      },
      "cd": 3,
      "equip": "center",
      "score": 16
    },
    {
      "key": "giftshop",
      "name": "爱心超市",
      "model": "cashier",
      "x": 2,
      "z": 8,
      "color": "#fb923c",
      "s": 1.3,
      "in": {
        "product": 2
      },
      "out": {
        "gift": 3
      },
      "cd": 3,
      "equip": "giftshop",
      "score": 16,
      "reqResearch": "gift"
    }
  ],
  "equipList": [
    {
      "key": "regdesk",
      "name": "登记台",
      "ico": "📣",
      "cost": 200,
      "max": 4
    },
    {
      "key": "physical",
      "name": "体检区",
      "ico": "📋",
      "cost": 260,
      "max": 4
    },
    {
      "key": "collect",
      "name": "采血室",
      "ico": "🩺",
      "cost": 340,
      "max": 4
    },
    {
      "key": "lab",
      "name": "检验科",
      "ico": "🩸",
      "cost": 400,
      "max": 4
    },
    {
      "key": "center",
      "name": "成分制备",
      "ico": "⚗️",
      "cost": 460,
      "max": 4
    },
    {
      "key": "giftshop",
      "name": "爱心超市",
      "ico": "🎁",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "booking",
      "name": "预约系统",
      "ico": "📊",
      "cost": 420,
      "desc": "全线效率提升",
      "yield": 0.12
    },
    {
      "key": "rapid",
      "name": "快速检测",
      "ico": "🖥️",
      "cost": 650,
      "desc": "检测效率提升",
      "req": "booking",
      "yield": 0.14
    },
    {
      "key": "gift",
      "name": "爱心文创",
      "ico": "🏅",
      "cost": 880,
      "desc": "解锁爱心超市",
      "req": "rapid"
    },
    {
      "key": "coldchain",
      "name": "冷链储运",
      "ico": "🤖",
      "cost": 1100,
      "desc": "制品与纪念品售价提升",
      "req": "gift",
      "price": {
        "product": 1.25,
        "gift": 1.3
      }
    }
  ],
  "spoilRes": "reg",
  "hazardColor": "#c8a0b8",
  "decorModels": [
    "sign",
    "lamp",
    "crate",
    "barrel"
  ],
  "decorColors": [
    "#4a3a4a",
    "#5c4a5f",
    "#3a2e3a",
    "#5a4a3a"
  ],
  "bonusRes": "donor",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区采血点"
    },
    {
      "p": 2,
      "day": 4,
      "name": "城市献血中心"
    },
    {
      "p": 3,
      "day": 8,
      "name": "区域献血枢纽",
      "research": "rapid"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城爱心地标",
      "research": "coldchain",
      "desc": "生命续航"
    }
  ],
  "events": [
    {
      "text": " 用血高峰，制品补贴 +30%",
      "priceMul": {
        "product": 1.3
      }
    },
    {
      "text": " 公益专项拨款 +¥240",
      "cash": 240
    },
    {
      "text": " 连续采血，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": " 爱心纪念品热销，售价 +45%",
      "priceMul": {
        "gift": 1.45
      }
    },
    {
      "text": " 企业团体献血赞助 +¥160",
      "cash": 160
    },
    {
      "text": " 试剂采购涨价，支出 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首献告捷",
      "ico": "🩸",
      "desc": "累计完成 10 次处置",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "供血标杆",
      "ico": "💰",
      "desc": "累计配送 20 单",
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
      "name": "检测先锋",
      "ico": "🧪",
      "desc": "完成全部 4 项研发",
      "test": function(s,g){return Object.keys(s.research).length>=4;}
    },
    {
      "key": "staff",
      "name": "医护满员",
      "ico": "👷",
      "desc": "招募 3 名医护",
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
      "name": "献血大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
