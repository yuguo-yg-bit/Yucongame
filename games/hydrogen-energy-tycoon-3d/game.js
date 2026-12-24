(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "hydrogen-energy-tycoon-3d",
  "name": "氢能产业大亨 3D",
  "title": "氢能产业大亨 3D",
  "seed": 32234,
  "quota": {"base": 620, "grow": 135, "bonus": 195, "boss": 900},
  "maxWorkers": 3,
  "hireCost": 350,
  "workerWage": 60,
  "equipGain": 0.34,
  "hazards": 3,
  "decorCount": 16,
  "bonusModel": "coin",
  "bonusRes": "mat1",
  "spoilRes": "mid1",
  "hazardColor": "#38bdf8",
  "ground": "#2f4d52",
  "playerColor": "#bbf7d0",
  "decorModels": ["machine", "barrel", "lamp", "fence"],
  "decorColors": ["#0e7490", "#38bdf8", "#a3e635", "#64748b"],
  "res": [{"key": "mat1", "name": "绿电配额", "ico": "🔌", "base": 6}, {"key": "mat2", "name": "纯水滤芯", "ico": "💧", "base": 5}, {"key": "mat3", "name": "电解槽组件", "ico": "⚙️", "base": 7}, {"key": "mat4", "name": "高压储氢瓶", "ico": "🛢️", "base": 8}, {"key": "mat5", "name": "加氢机配件", "ico": "⛽", "base": 6}, {"key": "mat6", "name": "安全检测件", "ico": "📡", "base": 7}, {"key": "mid1", "name": "粗制氢气", "ico": "🫧", "base": 0, "buy": false}, {"key": "mid2", "name": "高纯氢流", "ico": "💨", "base": 0, "buy": false}, {"key": "mid3", "name": "储运氢组", "ico": "🚛", "base": 0, "buy": false}, {"key": "mid4", "name": "加注成品", "ico": "⚡", "base": 0, "buy": false}, {"key": "prod1", "name": "加氢站供应", "ico": "⛽", "base": 190, "sell": true}, {"key": "prod2", "name": "氢能公交燃料", "ico": "🚌", "base": 230, "sell": true}, {"key": "prod3", "name": "绿氢液氢大单", "ico": "🏆", "base": 280, "sell": true}],
  "startInv": {"mat1": 24, "mat2": 22, "mat3": 22, "mat4": 20, "mat5": 20, "mat6": 18},
  "stations": [{"key": "st1", "name": "绿电制氢", "model": "machine", "x": -9, "z": -9, "color": "#38bdf8", "s": 1.25, "cd": 2.2, "equip": "eq1", "score": 10, "in": {"mat1": 1, "mat2": 1}, "out": {"mid1": 2}}, {"key": "st2", "name": "纯化分离", "model": "barrel", "x": -2, "z": -10, "color": "#0ea5e9", "s": 1.25, "cd": 2.3, "equip": "eq2", "score": 11, "in": {"mid1": 1, "mat3": 1}, "out": {"mid2": 2}}, {"key": "st3", "name": "高压压缩", "model": "shelf", "x": 5, "z": -9, "color": "#eab308", "s": 1.2, "cd": 2.4, "equip": "eq3", "score": 13, "in": {"mid2": 1, "mat4": 1}, "out": {"mid3": 2}}, {"key": "st4", "name": "安全检测", "model": "table", "x": 10, "z": -4, "color": "#a3e635", "s": 1.25, "cd": 2.5, "equip": "eq4", "score": 14, "in": {"mid3": 1, "mat6": 1}, "out": {"mid4": 2}}, {"key": "st5", "name": "加氢站供应", "model": "counter", "x": 10, "z": 4, "color": "#f472b6", "s": 1.2, "cd": 2.7, "equip": "eq5", "score": 16, "reqResearch": "r2", "in": {"mid4": 1, "mat5": 1}, "out": {"prod1": 2}}, {"key": "st6", "name": "公交加注线", "model": "cashier", "x": 3, "z": 10, "color": "#38bdf8", "s": 1.25, "cd": 2.9, "equip": "eq6", "score": 18, "reqResearch": "r3", "in": {"prod1": 1, "mat1": 1}, "out": {"prod2": 2}}, {"key": "st7", "name": "液氢交付", "model": "portal", "x": -5, "z": 9, "color": "#facc15", "s": 1.2, "cd": 3.1, "equip": "eq7", "score": 21, "reqResearch": "r4", "in": {"prod2": 1, "prod1": 1, "mat4": 1}, "out": {"prod3": 2}}],
  "equipList": [{"key": "eq1", "name": " PEM 电解槽", "ico": "⚡", "cost": 200, "max": 4}, {"key": "eq2", "name": "纯化分离塔", "ico": "🧪", "cost": 250, "max": 4}, {"key": "eq3", "name": "高压压缩机组", "ico": "🛢️", "cost": 290, "max": 4}, {"key": "eq4", "name": "氢安全检测台", "ico": "🔍", "cost": 310, "max": 4}, {"key": "eq5", "name": "加氢岛", "ico": "⛽", "cost": 330, "max": 4}, {"key": "eq6", "name": "公交加注臂", "ico": "🚌", "cost": 450, "max": 4}, {"key": "eq7", "name": "液氢储运中心", "ico": "🏆", "cost": 530, "max": 4}],
  "researchList": [{"key": "r1", "name": "绿氢溯源体系", "ico": "🛡️", "cost": 420, "desc": "全线产能提升", "yield": 0.12}, {"key": "r2", "name": "加氢站运营资质", "ico": "🏅", "cost": 640, "desc": "解锁加氢站供应", "req": "r1", "price": {"prod1": 1.2}}, {"key": "r3", "name": "氢能公交联盟", "ico": "🚌", "cost": 790, "desc": "解锁公交加注线", "req": "r2"}, {"key": "r4", "name": "液氢储运认证", "ico": "👑", "cost": 1080, "desc": "解锁液氢交付", "req": "r3", "price": {"prod3": 1.3}}],
  "phases": [{"p": 1, "day": 1, "name": "小型制氢站"}, {"p": 2, "day": 4, "name": "区域供氢商"}, {"p": 3, "day": 8, "name": "绿氢示范基地", "research": "r1"}, {"p": 4, "day": 11, "name": "清洁能源龙头", "research": "r4", "desc": "接下城市级液氢供应大单"}],
  "events": [{"text": "交通能源转型提速，加氢报价上涨", "priceMul": {"prod1": 1.4}}, {"text": "清洁能源示范补贴拨付 +¥240", "cash": 240}, {"text": "电网负荷波动，设备疲劳 +20", "fatigue": 20}, {"text": "公交集团集中采购，燃料订单 +45%", "priceMul": {"prod2": 1.45}}, {"text": "碳减排交易收益到账 +¥160", "cash": 160}, {"text": "储氢瓶组例行检测 −¥140", "cash": -140}],
  "sim": {"days": 12, "dayLength": 76, "cash": 3900, "rent": 0, "rep": 50},
  "world": {"mode": "third", "ground": "#2f4d52", "playerColor": "#bbf7d0", "size": 20, "start": [0, 15], "fogStart": 30, "fogEnd": 96},
  "achievements": [{"key": "first", "name": "初次开工", "ico": "🎯", "desc": "累计完成 10 次工位作业", "test": function(s,g){return s.totalProduced>=10;}}, {"key": "seller", "name": "货通全城", "ico": "📤", "desc": "累计完成 20 单出货", "test": function(s,g){return s.totalSold>=20;}}, {"key": "rich", "name": "单日营收破千", "ico": "💎", "desc": "单日营收 ≥1000", "test": function(s,g){return s.maxDayRev>=1000;}}, {"key": "tech", "name": "工艺大师", "ico": "🧪", "desc": "完成全部 4 项研发", "test": function(s,g){return Object.keys(s.research).length>=4;}}, {"key": "staff", "name": "得力团队", "ico": "👷", "desc": "招募 3 名员工", "test": function(s,g){return s.workers>=3;}}, {"key": "fame", "name": "金字口碑", "ico": "⭐", "desc": "口碑达到 80", "test": function(s,g){return g.rep>=80;}}, {"key": "boss", "name": "行业大亨", "ico": "👑", "desc": "完成 12 天经营", "test": function(s,g){return s.finished&&s.day>=12;}}]
}
  );
})();
