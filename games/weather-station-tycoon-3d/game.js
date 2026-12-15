(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D({
  "id": "weather-station-tycoon-3d",
  "name": "气象台大亨 3D",
  "en": "Weather Station Tycoon 3D",
  "icon": "🌦️",
  "seed": 58310,
  "world": {
    "mode": "third",
    "ground": "#223a44",
    "playerColor": "#7dd3fc",
    "size": 20,
    "start": [
      0,
      15
    ],
    "fogStart": 32,
    "fogEnd": 94
  },
  "title": "气象台大亨 3D",
  "desc": "第二视角亲手经营立体气象台：观测天气、采集数据、绘制图表、发布预报，12 天把山顶小观测站做成城市气象服务中心。",
  "ov": "你是气象台台长。摄像机随角色在第二视角立体气象站移动，走到各工位按 E 完成工序：操作雷达观测→采集气象数据→分析绘制图表→发布天气预报，再到右侧面板采购耗材、出售专业气象服务、升级设备、研发预报模型、雇预报员。行情每天波动，每天达成营收配额，12 天做成城市气象服务中心！",
  "sim": {
    "days": 12,
    "dayLength": 68,
    "cash": 2800,
    "rent": 180,
    "rep": 50
  },
  "res": [
    {
      "key": "sensor",
      "name": "传感器",
      "ico": "📡",
      "base": 6
    },
    {
      "key": "paper",
      "name": "记录纸",
      "ico": "📄",
      "base": 5
    },
    {
      "key": "data",
      "name": "气象数据",
      "ico": "🗃️",
      "base": 0,
      "buy": false
    },
    {
      "key": "chart",
      "name": "分析图表",
      "ico": "📊",
      "base": 0,
      "buy": false
    },
    {
      "key": "service",
      "name": "气象服务",
      "ico": "🌐",
      "base": 94,
      "sell": true
    }
  ],
  "startInv": {
    "sensor": 6,
    "paper": 6
  },
  "stations": [
    {
      "key": "radar",
      "name": "雷达观测",
      "model": "machine",
      "x": -9,
      "z": -9,
      "color": "#38bdf8",
      "s": 1.3,
      "out": {
        "data": 4
      },
      "cd": 2,
      "equip": "radar_eq",
      "score": 6
    },
    {
      "key": "collect",
      "name": "采集数据",
      "model": "sink",
      "x": -3,
      "z": -10,
      "color": "#7dd3fc",
      "s": 1.3,
      "in": {
        "data": 3,
        "paper": 2
      },
      "out": {
        "chart": 3
      },
      "cd": 2.2,
      "equip": "collector",
      "score": 8
    },
    {
      "key": "analyze",
      "name": "分析绘图",
      "model": "shelf",
      "x": 3,
      "z": -9,
      "color": "#a78bfa",
      "s": 1.3,
      "in": {
        "chart": 2
      },
      "out": {
        "chart": 2,
        "data": 1
      },
      "cd": 2.2,
      "equip": "analyzer",
      "score": 9
    },
    {
      "key": "publish",
      "name": "发布预报",
      "model": "cashier",
      "x": 9,
      "z": -6,
      "color": "#34d399",
      "s": 1.3,
      "in": {
        "chart": 2,
        "sensor": 2
      },
      "out": {
        "service": 3
      },
      "cd": 2.4,
      "equip": "broadcast",
      "score": 12
    }
  ],
  "equipList": [
    {
      "key": "radar_eq",
      "name": "观测雷达",
      "ico": "📡",
      "cost": 150,
      "max": 4
    },
    {
      "key": "collector",
      "name": "采集终端",
      "ico": "💾",
      "cost": 170,
      "max": 4
    },
    {
      "key": "analyzer",
      "name": "分析主机",
      "ico": "🖥️",
      "cost": 200,
      "max": 4
    },
    {
      "key": "broadcast",
      "name": "发布平台",
      "ico": "📻",
      "cost": 220,
      "max": 3
    }
  ],
  "equipGain": 0.34,
  "researchList": [
    {
      "key": "model",
      "name": "数值模型",
      "ico": "🧮",
      "cost": 440,
      "desc": "产量提升",
      "yield": 0.12
    },
    {
      "key": "satellite",
      "name": "卫星数据",
      "ico": "🛰️",
      "cost": 660,
      "desc": "服务售价提升",
      "req": "model",
      "price": {
        "service": 1.24
      }
    },
    {
      "key": "ai",
      "name": "AI 预报",
      "ico": "🤖",
      "cost": 880,
      "desc": "服务售价再提升",
      "req": "satellite",
      "price": {
        "service": 1.28
      }
    },
    {
      "key": "center",
      "name": "服务中心",
      "ico": "🏙️",
      "cost": 1160,
      "desc": "产量大幅提升",
      "req": "ai",
      "yield": 0.2
    }
  ],
  "quota": {
    "base": 290,
    "grow": 78,
    "bonus": 120,
    "boss": 640
  },
  "maxWorkers": 3,
  "hireCost": 260,
  "workerWage": 42,
  "spoilRes": "service",
  "hazards": 2,
  "hazardColor": "#9aa8b8",
  "decorCount": 16,
  "decorModels": [
    "machine",
    "tree",
    "lamp",
    "rock"
  ],
  "decorColors": [
    "#38bdf8",
    "#1f7a43",
    "#f4c95d",
    "#8a9fb0"
  ],
  "bonusModel": "gem",
  "bonusRes": "sensor",
  "phases": [
    {
      "p": 1,
      "day": 1,
      "name": "山顶小观测站"
    },
    {
      "p": 2,
      "day": 4,
      "name": "专业气象台"
    },
    {
      "p": 3,
      "day": 8,
      "name": "城市气象中心",
      "research": "satellite",
      "desc": "卫星数据接入"
    },
    {
      "p": 4,
      "day": 11,
      "name": "区域服务中心",
      "research": "center",
      "desc": "服务中心落成"
    }
  ],
  "events": [
    {
      "text": "台风季来临，气象服务售价 +32%",
      "priceMul": {
        "service": 1.32
      }
    },
    {
      "text": "科研拨款 +¥180",
      "cash": 180
    },
    {
      "text": "连续暴雨，疲劳 +20",
      "fatigue": 20
    },
    {
      "text": "大型活动保障，服务售价 +46%",
      "priceMul": {
        "service": 1.46
      }
    },
    {
      "text": "科普奖励 +¥140",
      "cash": 140
    },
    {
      "text": "设备维护支出 −¥120",
      "cash": -120
    }
  ],
  "achievements": [
    {
      "key": "first",
      "name": "初露锋芒",
      "ico": "🌦️",
      "desc": "累计产出 10 份",
      "test": function(s,g){return s.totalProduced>=10;}
    },
    {
      "key": "seller",
      "name": "服务明星",
      "ico": "🏆",
      "desc": "累计售出 20 单",
      "test": function(s,g){return s.totalSold>=20;}
    },
    {
      "key": "rich",
      "name": "日营收破700",
      "ico": "💰",
      "desc": "单日营收 ≥700",
      "test": function(s,g){return s.maxDayRev>=700;}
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
      "name": "员工满员",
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
      "name": "区域中心",
      "ico": "🌍",
      "desc": "进入阶段 4",
      "test": function(s,g){return s.phase>=4;}
    },
    {
      "key": "boss",
      "name": "气象服务帝国",
      "ico": "👑",
      "desc": "第 12 天达成终局配额",
      "test": function(s,g){return s.day>=12&&s.today.rev>=s.quota;}
    }
  ]
});
})();
