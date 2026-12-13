(function () {
  'use strict';
  /* 博物馆大亨 3D · 立体经营模拟，摄像机随角色移动 */
  new Tycoon3D({
    id: 'museum-tycoon-3d',
    title: '博物馆大亨 3D',
    seed: 9401,
    world: { mode: 'third', ground: '#2f2a3f', playerColor: '#f4c95d', size: 20, start: [0, 15], camDist: 6.4, fogStart: 30, fogEnd: 92 },
    sim: {
    days: 12,
    dayLength: 68,
    cash: 2600,
    rent: 180,
    rep: 50
  },
    res: [
      {
      key: "relic",
      name: "出土文物",
      ico: "📿",
      base: 0,
      buy: false
    },
      {
      key: "restored",
      name: "修复文物",
      ico: "🏺",
      base: 0,
      buy: false
    },
      {
      key: "exhibit",
      name: "主题展览",
      ico: "🖼️",
      base: 0,
      buy: false
    },
      {
      key: "ticket",
      name: "参观门票",
      ico: "🎟️",
      base: 0,
      buy: false
    },
      {
      key: "merch",
      name: "文创周边",
      ico: "🛍️",
      base: 34,
      sell: true
    }
    ],
    startInv: {
    relic: 8
  },
    stations: [
      {
      key: "dig",
      name: "考古发掘",
      model: "table",
      x: -9,
      z: -8,
      color: "#b45309",
      s: 1.25,
      out: {
        relic: 3
      },
      cd: 2.0,
      equip: "shovel",
      score: 6
    },
      {
      key: "restore",
      name: "文物修复",
      model: "machine",
      x: -3,
      z: -10,
      color: "#f43f5e",
      s: 1.3,
      in: {
        relic: 3
      },
      out: {
        restored: 3
      },
      cd: 2.3,
      equip: "lab",
      score: 8
    },
      {
      key: "curate",
      name: "策展布展",
      model: "portal",
      x: 3,
      z: -9,
      color: "#6366f1",
      s: 1.3,
      in: {
        restored: 3
      },
      out: {
        exhibit: 3
      },
      cd: 2.5,
      equip: "gallery",
      score: 10
    },
      {
      key: "guide",
      name: "讲解导览",
      model: "sign",
      x: 9,
      z: -6,
      color: "#22d3ee",
      s: 1.3,
      in: {
        exhibit: 3
      },
      out: {
        ticket: 3
      },
      cd: 2.6,
      equip: "audio",
      score: 12
    },
      {
      key: "shop",
      name: "文创商店",
      model: "cashier",
      x: 9,
      z: 2,
      color: "#f4c95d",
      s: 1.2,
      in: {
        ticket: 2
      },
      out: {
        merch: 2
      },
      cd: 2.4,
      equip: "vendor",
      score: 14
    }
    ],
    equipList: [
      {
      key: "shovel",
      name: "考古工具箱",
      ico: "🧰",
      cost: 150,
      max: 4
    },
      {
      key: "lab",
      name: "修复工作台",
      ico: "🔬",
      cost: 180,
      max: 4
    },
      {
      key: "gallery",
      name: "展陈灯光",
      ico: "💡",
      cost: 220,
      max: 4
    },
      {
      key: "audio",
      name: "导览设备",
      ico: "🎧",
      cost: 260,
      max: 3
    },
      {
      key: "vendor",
      name: "文创货架",
      ico: "🛍️",
      cost: 280,
      max: 3
    }
    ],
    equipGain: 0.34,
    researchList: [
      {
      key: "catalog",
      name: "文物编目",
      ico: "📖",
      cost: 440,
      desc: "文物产量提升",
      yield: 0.12
    },
      {
      key: "chemistry",
      name: "修复化学",
      ico: "⚗️",
      cost: 660,
      desc: "修复产量提升",
      yield: 0.18,
      req: "catalog"
    },
      {
      key: "immersive",
      name: "沉浸布展",
      ico: "🎬",
      cost: 840,
      desc: "展览产量提升",
      yield: 0.2,
      req: "chemistry"
    },
      {
      key: "ip",
      name: "文创IP",
      ico: "⭐",
      cost: 1140,
      desc: "文创售价提升",
      price: {
        merch: 1.26
      },
      req: "immersive"
    }
    ],
    quota: {
    base: 250,
    grow: 66,
    bonus: 110,
    boss: 540
  },
    maxWorkers: 3, hireCost: 260, workerWage: 42,
    spoilRes: 'merch', hazards: 4, hazardColor: '#f4c95d',
    decorCount: 16, decorModels: ["crate","barrel","bin","lamp"], decorColors: ["#4c1d95","#7c3aed","#f4c95d","#22d3ee"],
    bonusModel: 'gem', bonusRes: null,
    phases: [
      {
      p: 1,
      day: 1,
      name: "小展馆"
    },
      {
      p: 2,
      day: 4,
      name: "专题展厅"
    },
      {
      p: 3,
      day: 8,
      name: "沉浸博物馆",
      research: "immersive",
      desc: "沉浸式策展"
    },
      {
      p: 4,
      day: 11,
      name: "文化地标",
      research: "ip",
      desc: "文创IP落地"
    }
    ],
    events: [
      {
      text: "周末参观潮，文创周边售价上涨",
      priceMul: {
        merch: 1.3
      }
    },
      {
      text: "企业赞助到账 +¥180",
      cash: 180
    },
      {
      text: "设备故障频发，疲劳 +20",
      fatigue: 20
    },
      {
      text: "文创爆火，周边收入 +45%",
      priceMul: {
        merch: 1.45
      }
    },
      {
      text: "团体讲解收入 +¥120",
      cash: 120
    },
      {
      text: "布展升级支出 −¥130",
      cash: -130
    }
    ],
    achievements: [
      {
      key: "first",
      name: "开门迎客",
      ico: "🎟️",
      desc: "累计产出 10 件", test: function (s, g) { return s.totalProduced >= 10; } },
      {
      key: "seller",
      name: "销售能手",
      ico: "🛍️",
      desc: "累计出货 20 单", test: function (s, g) { return s.totalSold >= 20; } },
      {
      key: "rich",
      name: "日营收破600",
      ico: "💰",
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
      name: "文化地标",
      ico: "🏛️",
      desc: "进入阶段 4", test: function (s, g) { return s.phase >= 4; } },
      {
      key: "boss",
      name: "博物馆帝国",
      ico: "👑",
      desc: "第 12 天达成终局配额", test: function (s, g) { return s.day >= 12 && s.today.rev >= s.quota; } }
    ]
  });
})();
