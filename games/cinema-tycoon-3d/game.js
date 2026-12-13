(function () {
  'use strict';
  /* 电影院大亨 3D · 立体经营模拟，摄像机随角色移动 */
  new Tycoon3D({
    id: "cinema-tycoon-3d",
    title: "电影院大亨 3D",
    seed: 9501,
    world: {
      mode: "third",
      ground: "#2a1f3d",
      playerColor: "#f4c95d",
      size: 20,
      start: [
        0,
        15
      ],
      camDist: 6.4,
      fogStart: 30,
      fogEnd: 92
    },
    sim: {
      days: 12,
      dayLength: 68,
      cash: 2400,
      rent: 170,
      rep: 50
    },
    res: [
      {
        key: "film",
        name: "影片拷贝",
        ico: "🎞️",
        base: 0,
        buy: false
      },
      {
        key: "schedule",
        name: "排片计划",
        ico: "📅",
        base: 0,
        buy: false
      },
      {
        key: "audience",
        name: "到场观众",
        ico: "👥",
        base: 0,
        buy: false
      },
      {
        key: "ticket",
        name: "电影票",
        ico: "🎟️",
        base: 0,
        buy: false
      },
      {
        key: "popcorn",
        name: "爆米花套餐",
        ico: "🍿",
        base: 32,
        sell: true
      }
    ],
    startInv: {
      film: 8
    },
    stations: [
      {
        key: "buyfilm",
        name: "影片采购",
        model: "shelf",
        x: -9,
        z: -8,
        color: "#a855f7",
        s: 1.25,
        out: {
          film: 3
        },
        cd: 2.0,
        equip: "lic",
        score: 6
      },
      {
        key: "schedule",
        name: "排片策划",
        model: "table",
        x: -3,
        z: -10,
        color: "#6366f1",
        s: 1.3,
        in: {
          film: 3
        },
        out: {
          schedule: 3
        },
        cd: 2.3,
        equip: "plan",
        score: 8
      },
      {
        key: "screen",
        name: "放映厅",
        model: "portal",
        x: 3,
        z: -9,
        color: "#22d3ee",
        s: 1.3,
        in: {
          schedule: 3
        },
        out: {
          audience: 3
        },
        cd: 2.5,
        equip: "projector",
        score: 10
      },
      {
        key: "ticket",
        name: "售票处",
        model: "cashier",
        x: 9,
        z: -6,
        color: "#f43f5e",
        s: 1.2,
        in: {
          audience: 3
        },
        out: {
          ticket: 3
        },
        cd: 2.5,
        equip: "counter",
        score: 12
      },
      {
        key: "snack",
        name: "卖品部",
        model: "counter",
        x: 9,
        z: 2,
        color: "#f4c95d",
        s: 1.2,
        in: {
          ticket: 2
        },
        out: {
          popcorn: 2
        },
        cd: 2.4,
        equip: "machine",
        score: 14
      }
    ],
    equipList: [
      {
        key: "lic",
        name: "片源渠道",
        ico: "📀",
        cost: 150,
        max: 4
      },
      {
        key: "plan",
        name: "排片系统",
        ico: "🗓️",
        cost: 180,
        max: 4
      },
      {
        key: "projector",
        name: "激光放映机",
        ico: "📽️",
        cost: 220,
        max: 4
      },
      {
        key: "counter",
        name: "自助取票机",
        ico: "🖥️",
        cost: 260,
        max: 3
      },
      {
        key: "machine",
        name: "爆米花机",
        ico: "🍿",
        cost: 280,
        max: 3
      }
    ],
    equipGain: 0.34,
    researchList: [
      {
        key: "imax",
        name: "巨幕影厅",
        ico: "🎬",
        cost: 440,
        desc: "影片产量提升",
        yield: 0.12
      },
      {
        key: "dolby",
        name: "全景声",
        ico: "🔊",
        cost: 660,
        desc: "放映产量提升",
        yield: 0.18,
        req: "imax"
      },
      {
        key: "vip",
        name: "VIP 影厅",
        ico: "👑",
        cost: 840,
        desc: "观众产量提升",
        yield: 0.2,
        req: "dolby"
      },
      {
        key: "brand",
        name: "连锁院线",
        ico: "⭐",
        cost: 1140,
        desc: "套餐售价提升",
        price: {
          popcorn: 1.26
        },
        req: "vip"
      }
    ],
    quota: {
      base: 250,
      grow: 66,
      bonus: 110,
      boss: 540
    },
    maxWorkers: 3,
    hireCost: 260,
    workerWage: 42,
    spoilRes: "popcorn",
    hazards: 4,
    hazardColor: "#f4c95d",
    decorCount: 16,
    decorModels: [
      "crate",
      "barrel",
      "bin",
      "lamp"
    ],
    decorColors: [
      "#4c1d95",
      "#7c3aed",
      "#f4c95d",
      "#22d3ee"
    ],
    bonusModel: "gem",
    bonusRes: null,
    phases: [
      {
        p: 1,
        day: 1,
        name: "社区影院"
      },
      {
        p: 2,
        day: 4,
        name: "多厅影城"
      },
      {
        p: 3,
        day: 8,
        name: "巨幕影城",
        research: "vip",
        desc: "VIP 影厅落地"
      },
      {
        p: 4,
        day: 11,
        name: "城市院线",
        research: "brand",
        desc: "连锁院线成型"
      }
    ],
    events: [
      {
        text: "周末观影潮，套餐售价上涨",
        priceMul: {
          popcorn: 1.3
        }
      },
      {
        text: "片方返点到账 +¥180",
        cash: 180
      },
      {
        text: "设备故障频发，疲劳 +20",
        fatigue: 20
      },
      {
        text: "大片热映，套餐收入 +45%",
        priceMul: {
          popcorn: 1.45
        }
      },
      {
        text: "团体包场收入 +¥120",
        cash: 120
      },
      {
        text: "设备升级支出 −¥130",
        cash: -130
      }
    ],
    achievements: [
      {
        key: "first",
        name: "开场放映",
        ico: "🎬",
        desc: "累计产出 10 件",
        test: function (s, g) { return s.totalProduced >= 10; }
      },
      {
        key: "seller",
        name: "销售能手",
        ico: "🍿",
        desc: "累计出货 20 单",
        test: function (s, g) { return s.totalSold >= 20; }
      },
      {
        key: "rich",
        name: "日营收破600",
        ico: "💰",
        desc: "单日营收 ≥600",
        test: function (s, g) { return s.maxDayRev >= 600; }
      },
      {
        key: "tech",
        name: "研发全开",
        ico: "🔬",
        desc: "完成全部 4 项研发",
        test: function (s, g) { return Object.keys(s.research).length >= 4; }
      },
      {
        key: "staff",
        name: "员工满员",
        ico: "👷",
        desc: "雇佣 3 名员工",
        test: function (s, g) { return s.workers >= 3; }
      },
      {
        key: "fame",
        name: "口碑大师",
        ico: "⭐",
        desc: "口碑达到 90",
        test: function (s, g) { return g.rep >= 90; }
      },
      {
        key: "brand",
        name: "城市院线",
        ico: "🏙️",
        desc: "进入阶段 4",
        test: function (s, g) { return s.phase >= 4; }
      },
      {
        key: "boss",
        name: "院线帝国",
        ico: "👑",
        desc: "第 12 天达成终局配额",
        test: function (s, g) { return s.day >= 12 && s.today.rev >= s.quota; }
      }
    ]
  });
})();
