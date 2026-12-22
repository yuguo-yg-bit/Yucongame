(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "cable-car-tycoon-3d",
  "name": "山地索道大亨 3D",
  "en": "Mountain Cable Car Tycoon 3D",
  "icon": "🚡",
  "seed": 21092,
  "world": {
    "mode": "third",
    "ground": "#1d3a2c",
    "playerColor": "#a3e635",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 30,
    "fogEnd": 96
  },
  "title": "山地索道大亨 3D",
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
  "bonusRes": "cable",
  "desc": "第二视角亲手经营立体山地索道：售票检票、缆车调度、山顶观景、山腰餐饮、文创纪念品，12 天把社区小索道做成全城网红山地度假地标。",
  "ov": "你是一座山地索道站的站长。摄像机随你在第二视角立体山谷移动，走到各工位按 E 逐步推进：售票处→检票口→缆车机房→山顶观景台→山腰咖啡屋→文创商店，再到右侧面板采购钢缆与润滑油、出售观光票与山景餐饮、升级设备、研发高速缆车与观景套餐、招募员工。每天客流与票价都在变化，达成营收配额，12 天做成全城网红山地度假地标！",
  "res": [
    {
      "key": "cable",
      "name": "钢缆配件",
      "ico": "🔩",
      "base": 6
    },
    {
      "key": "oil",
      "name": "润滑油",
      "ico": "🛢️",
      "base": 10
    },
    {
      "key": "queue",
      "name": "待乘游客",
      "ico": "🧑‍🤝‍🧑",
      "base": 0,
      "buy": false
    },
    {
      "key": "card",
      "name": "电子票卡",
      "ico": "🎫",
      "base": 0,
      "buy": false
    },
    {
      "key": "rider",
      "name": "山顶客流",
      "ico": "🎿",
      "base": 0,
      "buy": false
    },
    {
      "key": "ticket",
      "name": "观光票",
      "ico": "🎟️",
      "base": 240,
      "sell": true
    },
    {
      "key": "food",
      "name": "山景餐饮",
      "ico": "🍜",
      "base": 190,
      "sell": true
    },
    {
      "key": "gift",
      "name": "文创纪念品",
      "ico": "🗿",
      "base": 260,
      "sell": true
    }
  ],
  "startInv": {
    "cable": 24,
    "oil": 12
  },
  "stations": [
    {
      "key": "sell",
      "name": "售票处",
      "model": "cashier",
      "x": -9,
      "z": -9,
      "color": "#a3e635",
      "s": 1.25,
      "in": {
        "cable": 1
      },
      "out": {
        "queue": 3
      },
      "cd": 2.4,
      "equip": "sell",
      "score": 9
    },
    {
      "key": "check",
      "name": "检票口",
      "model": "counter",
      "x": -2,
      "z": -10,
      "color": "#86efac",
      "s": 1.25,
      "in": {
        "queue": 3
      },
      "out": {
        "card": 3
      },
      "cd": 2.6,
      "equip": "check",
      "score": 12
    },
    {
      "key": "drive",
      "name": "缆车机房",
      "model": "machine",
      "x": 5,
      "z": -9,
      "color": "#f4c95d",
      "s": 1.35,
      "in": {
        "card": 3,
        "oil": 1
      },
      "out": {
        "rider": 3
      },
      "cd": 2.7,
      "equip": "drive",
      "score": 14
    },
    {
      "key": "view",
      "name": "山顶观景台",
      "model": "wheel",
      "x": 10,
      "z": -4,
      "color": "#7dd3fc",
      "s": 1.05,
      "in": {
        "rider": 3
      },
      "out": {
        "ticket": 3
      },
      "cd": 2.9,
      "equip": "view",
      "score": 15
    },
    {
      "key": "cafe",
      "name": "山腰咖啡屋",
      "model": "oven",
      "x": 10,
      "z": 4,
      "color": "#fbbf24",
      "s": 1.3,
      "in": {
        "rider": 2,
        "oil": 1
      },
      "out": {
        "food": 3
      },
      "cd": 3.0,
      "equip": "cafe",
      "score": 16
    },
    {
      "key": "shop",
      "name": "文创商店",
      "model": "shelf",
      "x": 3,
      "z": 10,
      "color": "#c084fc",
      "s": 1.25,
      "in": {
        "ticket": 1,
        "food": 1
      },
      "out": {
        "gift": 2
      },
      "cd": 3.2,
      "equip": "shop",
      "score": 18,
      "reqResearch": "brand"
    }
  ],
  "equipList": [
    {
      "key": "sell",
      "name": "售票处",
      "ico": "🎫",
      "cost": 200,
      "max": 4
    },
    {
      "key": "check",
      "name": "检票口",
      "ico": "🛂",
      "cost": 260,
      "max": 4
    },
    {
      "key": "drive",
      "name": "缆车机房",
      "ico": "🚡",
      "cost": 340,
      "max": 4
    },
    {
      "key": "view",
      "name": "观景台",
      "ico": "🔭",
      "cost": 400,
      "max": 4
    },
    {
      "key": "cafe",
      "name": "咖啡屋",
      "ico": "☕",
      "cost": 460,
      "max": 4
    },
    {
      "key": "shop",
      "name": "文创店",
      "ico": "🛍️",
      "cost": 520,
      "max": 4
    }
  ],
  "researchList": [
    {
      "key": "fast",
      "name": "高速缆车",
      "ico": "⚡",
      "cost": 420,
      "desc": "全线运力提升",
      "yield": 0.12
    },
    {
      "key": "smart",
      "name": "智慧预约系统",
      "ico": "📱",
      "cost": 650,
      "desc": "观光票售价提升",
      "req": "fast",
      "price": {
        "ticket": 1.25
      }
    },
    {
      "key": "brand",
      "name": "山地度假品牌",
      "ico": "🏔️",
      "cost": 880,
      "desc": "解锁文创商店"
    },
    {
      "key": "vip",
      "name": "VIP 观景套餐",
      "ico": "👑",
      "cost": 1100,
      "desc": "文创与餐饮溢价",
      "req": "brand",
      "price": {
        "gift": 1.3,
        "food": 1.25
      }
    }
  ],
  "spoilRes": "card",
  "hazardColor": "#9fb8a8",
  "decorModels": [
    "pine",
    "tree",
    "lamp",
    "fence"
  ],
  "decorColors": [
    "#1f7a43",
    "#2f9d5e",
    "#f4c95d",
    "#6d8a78"
  ],
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "社区小索道"
    },
    {
      "p": 2,
      "day": 4,
      "name": "山谷观光线"
    },
    {
      "p": 3,
      "day": 8,
      "name": "高山度假区",
      "research": "fast"
    },
    {
      "p": 4,
      "day": 11,
      "name": "全城山地地标",
      "research": "vip",
      "desc": "网红地标"
    }
  ],
  "events": [
    {
      "text": "周末客流暴涨，观光票需求上升",
      "priceMul": {
        "ticket": 1.4
      }
    },
    {
      "text": "文旅补贴到账 +¥240",
      "cash": 240
    },
    {
      "text": "连续调度，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "山景餐饮走红，售价 +45%",
      "priceMul": {
        "food": 1.45
      }
    },
    {
      "text": "团票合作收入 +¥160",
      "cash": 160
    },
    {
      "text": "索道例行检修 −¥140",
      "cash": -140
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "首日开缆",
      "ico": "🚡",
      "desc": "累计完成 10 次调度",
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
      "name": "索道大亨",
      "ico": "👑",
      "desc": "完成 12 天经营",
      "test": function(s,g){return s.finished&&s.day>=12;}
    }
  ]
}
  );
})();
