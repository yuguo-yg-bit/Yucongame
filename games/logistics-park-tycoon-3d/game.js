(function () {
  'use strict';
  /* 物流园大亨 3D · 立体经营模拟，摄像机随角色移动 */
  new Tycoon3D({
    id: 'logistics-park-tycoon-3d',
    title: '物流园大亨 3D',
    seed: 9402,
    world: { mode: 'third', ground: '#26333b', playerColor: '#fbbf24', size: 20, start: [0, 15], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: {
    days: 12,
    dayLength: 68,
    cash: 2800,
    rent: 190,
    rep: 50
  },
    res: [
      {
      key: "parcel",
      name: "待收包裹",
      ico: "📦",
      base: 0,
      buy: false
    },
      {
      key: "sorted",
      name: "分拣件",
      ico: "🧺",
      base: 0,
      buy: false
    },
      {
      key: "stored",
      name: "仓储件",
      ico: "🏬",
      base: 0,
      buy: false
    },
      {
      key: "waybill",
      name: "配送运单",
      ico: "🚚",
      base: 0,
      buy: false
    },
      {
      key: "revenue",
      name: "结算收入",
      ico: "💰",
      base: 30,
      sell: true
    }
    ],
    startInv: {
    parcel: 8
  },
    stations: [
      {
      key: "receive",
      name: "收货口",
      model: "table",
      x: -9,
      z: -8,
      color: "#38bdf8",
      s: 1.25,
      out: {
        parcel: 3
      },
      cd: 2.0,
      equip: "dock",
      score: 6
    },
      {
      key: "sort",
      name: "自动分拣",
      model: "machine",
      x: -3,
      z: -10,
      color: "#f43f5e",
      s: 1.3,
      in: {
        parcel: 3
      },
      out: {
        sorted: 3
      },
      cd: 2.3,
      equip: "belt",
      score: 8
    },
      {
      key: "warehouse",
      name: "仓储上架",
      model: "shelf",
      x: 3,
      z: -9,
      color: "#a3e635",
      s: 1.3,
      in: {
        sorted: 3
      },
      out: {
        stored: 3
      },
      cd: 2.5,
      equip: "rack",
      score: 10
    },
      {
      key: "dispatch",
      name: "配送发车",
      model: "car",
      x: 9,
      z: -6,
      color: "#f59e0b",
      s: 1.3,
      in: {
        stored: 3
      },
      out: {
        waybill: 3
      },
      cd: 2.6,
      equip: "fleet",
      score: 12
    },
      {
      key: "settle",
      name: "财务结算",
      model: "cashier",
      x: 9,
      z: 2,
      color: "#f4c95d",
      s: 1.2,
      in: {
        waybill: 2
      },
      out: {
        revenue: 2
      },
      cd: 2.4,
      equip: "system",
      score: 14
    }
    ],
    equipList: [
      {
      key: "dock",
      name: "卸货月台",
      ico: "🚧",
      cost: 150,
      max: 4
    },
      {
      key: "belt",
      name: "分拣传送带",
      ico: "⚙️",
      cost: 180,
      max: 4
    },
      {
      key: "rack",
      name: "立体货架",
      ico: "🏗️",
      cost: 220,
      max: 4
    },
      {
      key: "fleet",
      name: "配送车队",
      ico: "🚛",
      cost: 260,
      max: 3
    },
      {
      key: "system",
      name: "结算系统",
      ico: "💻",
      cost: 280,
      max: 3
    }
    ],
    equipGain: 0.34,
    researchList: [
      {
      key: "barcode",
      name: "条码识别",
      ico: "🏷️",
      cost: 440,
      desc: "收货产量提升",
      yield: 0.12
    },
      {
      key: "auto",
      name: "自动分拣",
      ico: "🤖",
      cost: 660,
      desc: "分拣产量提升",
      yield: 0.18,
      req: "barcode"
    },
      {
      key: "route",
      name: "智能路径",
      ico: "🗺️",
      cost: 840,
      desc: "配送产量提升",
      yield: 0.2,
      req: "auto"
    },
      {
      key: "contract",
      name: "大客户协议",
      ico: "📑",
      cost: 1140,
      desc: "结算收入提升",
      price: {
        revenue: 1.26
      },
      req: "route"
    }
    ],
    quota: {
    base: 260,
    grow: 70,
    bonus: 115,
    boss: 560
  },
    maxWorkers: 3, hireCost: 270, workerWage: 44,
    spoilRes: 'revenue', hazards: 4, hazardColor: '#fbbf24',
    decorCount: 16, decorModels: ["crate","barrel","bin","car"], decorColors: ["#1e3a5f","#334155","#fbbf24","#38bdf8"],
    bonusModel: 'coin', bonusRes: null,
    phases: [
      {
      p: 1,
      day: 1,
      name: "社区站点"
    },
      {
      p: 2,
      day: 4,
      name: "分拣中心"
    },
      {
      p: 3,
      day: 8,
      name: "智能物流园",
      research: "route",
      desc: "智能配送"
    },
      {
      p: 4,
      day: 11,
      name: "全城枢纽",
      research: "contract",
      desc: "大客户协议"
    }
    ],
    events: [
      {
      text: "电商大促，结算收入暴涨",
      priceMul: {
        revenue: 1.3
      }
    },
      {
      text: "政府补贴到账 +¥180",
      cash: 180
    },
      {
      text: "车辆故障频发，疲劳 +20",
      fatigue: 20
    },
      {
      text: "加急件爆单，收入 +45%",
      priceMul: {
        revenue: 1.45
      }
    },
      {
      text: "大客户签约收入 +¥120",
      cash: 120
    },
      {
      text: "油费上涨支出 −¥130",
      cash: -130
    }
    ],
    achievements: [
      {
      key: "first",
      name: "开站营业",
      ico: "📦",
      desc: "累计产出 10 件", test: function (s, g) { return s.totalProduced >= 10; } },
      {
      key: "seller",
      name: "结算能手",
      ico: "💰",
      desc: "累计出货 20 单", test: function (s, g) { return s.totalSold >= 20; } },
      {
      key: "rich",
      name: "日营收破600",
      ico: "💎",
      desc: "单日营收 ≥600", test: function (s, g) { return s.maxDayRev >= 600; } },
      {
      key: "tech",
      name: "研发全开",
      ico: "🔬",
      desc: "完成全部 4 项研发", test: function (s, g) { return Object.keys(s.research).length >= 4; } },
      {
      key: "staff",
      name: "员工满员",
      ico: "👷",
      desc: "雇佣 3 名员工", test: function (s, g) { return s.workers >= 3; } },
      {
      key: "fame",
      name: "口碑大师",
      ico: "⭐",
      desc: "口碑达到 90", test: function (s, g) { return g.rep >= 90; } },
      {
      key: "brand",
      name: "全城枢纽",
      ico: "🚚",
      desc: "进入阶段 4", test: function (s, g) { return s.phase >= 4; } },
      {
      key: "boss",
      name: "物流帝国",
      ico: "👑",
      desc: "第 12 天达成终局配额", test: function (s, g) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
