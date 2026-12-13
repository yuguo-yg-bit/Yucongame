(function () {
  'use strict';
  /* 动物园大亨 3D · 立体经营模拟，摄像机随角色移动 */
  new Tycoon3D({
    id: "zoo-tycoon-3d",
    title: "动物园大亨 3D",
    seed: 9601,
    world: {
      mode: "third",
      ground: "#1f4a35",
      playerColor: "#a3e635",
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
      cash: 2500,
      rent: 180,
      rep: 50
    },
    res: [
      {
        key: "cub",
        name: "动物幼崽",
        ico: "🐾",
        base: 0,
        buy: false
      },
      {
        key: "feed",
        name: "专用饲料",
        ico: "🌾",
        base: 0,
        buy: false
      },
      {
        key: "exhibit",
        name: "特色展区",
        ico: "🦁",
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
        name: "动物文创",
        ico: "🛍️",
        base: 34,
        sell: true
      }
    ],
    startInv: {
      cub: 8
    },
    stations: [
      {
        key: "breed",
        name: "繁育中心",
        model: "bed",
        x: -9,
        z: -8,
        color: "#22c55e",
        s: 1.25,
        out: {
          cub: 3
        },
        cd: 2.0,
        equip: "nest",
        score: 6
      },
      {
        key: "feed",
        name: "饲料站",
        model: "sink",
        x: -3,
        z: -10,
        color: "#eab308",
        s: 1.3,
        out: {
          feed: 3
        },
        cd: 2.1,
        equip: "silo",
        score: 7
      },
      {
        key: "exhibit",
        name: "饲养展示",
        model: "fence",
        x: 3,
        z: -9,
        color: "#06b6d4",
        s: 1.3,
        in: {
          cub: 2,
          feed: 2
        },
        out: {
          exhibit: 3
        },
        cd: 2.5,
        equip: "habitat",
        score: 10
      },
      {
        key: "gate",
        name: "售票入园",
        model: "cashier",
        x: 9,
        z: -6,
        color: "#f43f5e",
        s: 1.2,
        in: {
          exhibit: 3
        },
        out: {
          ticket: 3
        },
        cd: 2.5,
        equip: "gate",
        score: 12
      },
      {
        key: "shop",
        name: "文创商店",
        model: "shelf",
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
        key: "nest",
        name: "繁育巢箱",
        ico: "🥚",
        cost: 150,
        max: 4
      },
      {
        key: "silo",
        name: "饲料仓",
        ico: "🏚️",
        cost: 180,
        max: 4
      },
      {
        key: "habitat",
        name: "生态展区",
        ico: "🌿",
        cost: 220,
        max: 4
      },
      {
        key: "gate",
        name: "智能闸机",
        ico: "🚪",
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
        key: "gene",
        name: "繁育基因学",
        ico: "🧬",
        cost: 440,
        desc: "幼崽产量提升",
        yield: 0.12
      },
      {
        key: "nutri",
        name: "科学配方",
        ico: "🥗",
        cost: 660,
        desc: "饲料产量提升",
        yield: 0.18,
        req: "gene"
      },
      {
        key: "habitat",
        name: "沉浸式展区",
        ico: "🌳",
        cost: 840,
        desc: "展区产量提升",
        yield: 0.2,
        req: "nutri"
      },
      {
        key: "ip",
        name: "动物 IP",
        ico: "⭐",
        cost: 1140,
        desc: "文创售价提升",
        price: {
          merch: 1.26
        },
        req: "habitat"
      }
    ],
    quota: {
      base: 250,
      grow: 68,
      bonus: 110,
      boss: 560
    },
    maxWorkers: 3,
    hireCost: 260,
    workerWage: 42,
    spoilRes: "merch",
    hazards: 4,
    hazardColor: "#f4c95d",
    decorCount: 16,
    decorModels: [
      "tree",
      "rock",
      "fence",
      "lamp"
    ],
    decorColors: [
      "#166534",
      "#15803d",
      "#a16207",
      "#22d3ee"
    ],
    bonusModel: "gem",
    bonusRes: null,
    phases: [
      {
        p: 1,
        day: 1,
        name: "社区动物园"
      },
      {
        p: 2,
        day: 4,
        name: "城市动物园"
      },
      {
        p: 3,
        day: 8,
        name: "生态野生园",
        research: "habitat",
        desc: "沉浸式展区开放"
      },
      {
        p: 4,
        day: 11,
        name: "国家级园区",
        research: "ip",
        desc: "动物 IP 落地"
      }
    ],
    events: [
      {
        text: "亲子游高峰，文创售价上涨",
        priceMul: {
          merch: 1.3
        }
      },
      {
        text: "科普赞助到账 +¥180",
        cash: 180
      },
      {
        text: "设备故障频发，疲劳 +20",
        fatigue: 20
      },
      {
        text: "网红动物爆火，文创收入 +45%",
        priceMul: {
          merch: 1.45
        }
      },
      {
        text: "研学团体收入 +¥120",
        cash: 120
      },
      {
        text: "展区升级支出 −¥130",
        cash: -130
      }
    ],
    achievements: [
      {
        key: "first",
        name: "开园迎客",
        ico: "🦁",
        desc: "累计产出 10 件",
        test: function (s, g) { return s.totalProduced >= 10; }
      },
      {
        key: "seller",
        name: "销售能手",
        ico: "🛍️",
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
        name: "国家级园区",
        ico: "🏞️",
        desc: "进入阶段 4",
        test: function (s, g) { return s.phase >= 4; }
      },
      {
        key: "boss",
        name: "动物王国",
        ico: "👑",
        desc: "第 12 天达成终局配额",
        test: function (s, g) { return s.day >= 12 && s.today.rev >= s.quota; }
      }
    ]
  });
})();
