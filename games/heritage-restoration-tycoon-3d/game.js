(function () {
  'use strict';
  window.__TYCOON = new Tycoon3D(
{
  "id": "heritage-restoration-tycoon-3d",
  "name": "古建修缮大亨 3D",
  "title": "古建修缮大亨 3D",
  "seed": 31123,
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
  "hazardColor": "#d97706",
  "ground": "#5a4d3c",
  "playerColor": "#fde68a",
  "decorModels": ["tree", "rock", "fence", "lamp"],
  "decorColors": ["#15803d", "#a16207", "#d97706", "#f4c95d"],
  "res": [{"key": "mat1", "name": "古法青砖", "ico": "🧱", "base": 6}, {"key": "mat2", "name": "老杉木料", "ico": "🪵", "base": 7}, {"key": "mat3", "name": "青灰瓦片", "ico": "🏺", "base": 6}, {"key": "mat4", "name": "矿物颜料", "ico": "🎨", "base": 8}, {"key": "mat5", "name": "榫卯铁件", "ico": "🔩", "base": 7}, {"key": "mat6", "name": "文保检测件", "ico": "📡", "base": 7}, {"key": "mid1", "name": "勘测图纸", "ico": "📐", "base": 0, "buy": false}, {"key": "mid2", "name": "修整木构", "ico": "🏛️", "base": 0, "buy": false}, {"key": "mid3", "name": "屋面瓦作", "ico": "🧱", "base": 0, "buy": false}, {"key": "mid4", "name": "彩绘构件", "ico": "🖌️", "base": 0, "buy": false}, {"key": "prod1", "name": "古建修缮验收", "ico": "🏯", "base": 195, "sell": true}, {"key": "prod2", "name": "文旅开放套票", "ico": "🎫", "base": 235, "sell": true}, {"key": "prod3", "name": "非遗研学大单", "ico": "🏆", "base": 285, "sell": true}],
  "startInv": {"mat1": 24, "mat2": 24, "mat3": 22, "mat4": 20, "mat5": 20, "mat6": 18},
  "stations": [{"key": "st1", "name": "测绘勘察", "model": "sign", "x": -9, "z": -9, "color": "#38bdf8", "s": 1.25, "cd": 2.2, "equip": "eq1", "score": 10, "in": {"mat1": 1, "mat2": 1}, "out": {"mid1": 2}}, {"key": "st2", "name": "木构纠偏", "model": "machine", "x": -2, "z": -10, "color": "#f97316", "s": 1.25, "cd": 2.3, "equip": "eq2", "score": 11, "in": {"mid1": 1, "mat5": 1}, "out": {"mid2": 2}}, {"key": "st3", "name": "瓦作屋面", "model": "shelf", "x": 5, "z": -9, "color": "#eab308", "s": 1.2, "cd": 2.4, "equip": "eq3", "score": 13, "in": {"mid2": 1, "mat3": 1}, "out": {"mid3": 2}}, {"key": "st4", "name": "彩绘髹饰", "model": "table", "x": 10, "z": -4, "color": "#a855f7", "s": 1.25, "cd": 2.5, "equip": "eq4", "score": 14, "in": {"mid3": 1, "mat4": 1}, "out": {"mid4": 2}}, {"key": "st5", "name": "文保验收", "model": "counter", "x": 10, "z": 4, "color": "#f472b6", "s": 1.2, "cd": 2.7, "equip": "eq5", "score": 16, "reqResearch": "r2", "in": {"mid4": 1, "mat6": 1}, "out": {"prod1": 2}}, {"key": "st6", "name": "文旅开放", "model": "cashier", "x": 3, "z": 10, "color": "#38bdf8", "s": 1.25, "cd": 2.9, "equip": "eq6", "score": 18, "reqResearch": "r3", "in": {"prod1": 1, "mat2": 1}, "out": {"prod2": 2}}, {"key": "st7", "name": "非遗研学", "model": "portal", "x": -5, "z": 9, "color": "#facc15", "s": 1.2, "cd": 3.1, "equip": "eq7", "score": 21, "reqResearch": "r4", "in": {"prod2": 1, "prod1": 1, "mat4": 1}, "out": {"prod3": 2}}],
  "equipList": [{"key": "eq1", "name": "三维测绘仪", "ico": "📐", "cost": 200, "max": 4}, {"key": "eq2", "name": "木构纠偏架", "ico": "🏛️", "cost": 250, "max": 4}, {"key": "eq3", "name": "瓦作工棚", "ico": "🧱", "cost": 290, "max": 4}, {"key": "eq4", "name": "彩绘工作台", "ico": "🖌️", "cost": 310, "max": 4}, {"key": "eq5", "name": "文保验收台", "ico": "🔍", "cost": 330, "max": 4}, {"key": "eq6", "name": "游客服务中心", "ico": "🎫", "cost": 450, "max": 4}, {"key": "eq7", "name": "研学讲堂", "ico": "🏆", "cost": 530, "max": 4}],
  "researchList": [{"key": "r1", "name": "修旧如旧规范", "ico": "🛡️", "cost": 420, "desc": "全线效率提升", "yield": 0.12}, {"key": "r2", "name": "文保验收体系", "ico": "🏅", "cost": 640, "desc": "解锁文保验收", "req": "r1", "price": {"prod1": 1.2}}, {"key": "r3", "name": "古建文旅路线", "ico": "🎫", "cost": 790, "desc": "解锁文旅开放", "req": "r2"}, {"key": "r4", "name": "非遗研学认证", "ico": "👑", "cost": 1080, "desc": "解锁非遗研学", "req": "r3", "price": {"prod3": 1.3}}],
  "phases": [{"p": 1, "day": 1, "name": "街巷修缮队"}, {"p": 2, "day": 4, "name": "古建工坊"}, {"p": 3, "day": 8, "name": "文保示范单位", "research": "r1"}, {"p": 4, "day": 11, "name": "行业标杆", "research": "r4", "desc": "接下省级古建研学大单"}],
  "events": [{"text": "文旅旺季开启，开放套票报价上涨", "priceMul": {"prod2": 1.4}}, {"text": "文物保护专项补贴拨付 +¥240", "cash": 240}, {"text": "雨季影响了木构工期，疲劳 +20", "fatigue": 20}, {"text": "研学团预订火热，非遗大单 +45%", "priceMul": {"prod3": 1.45}}, {"text": "老匠人技术指导返点 +¥160", "cash": 160}, {"text": "传统材料例行养护 −¥140", "cash": -140}],
  "sim": {"days": 12, "dayLength": 76, "cash": 3900, "rent": 0, "rep": 50},
  "world": {"mode": "third", "ground": "#5a4d3c", "playerColor": "#fde68a", "size": 20, "start": [0, 15], "fogStart": 30, "fogEnd": 96},
  "achievements": [{"key": "first", "name": "初次开工", "ico": "🎯", "desc": "累计完成 10 次工位作业", "test": function(s,g){return s.totalProduced>=10;}}, {"key": "seller", "name": "货通全城", "ico": "📤", "desc": "累计完成 20 单出货", "test": function(s,g){return s.totalSold>=20;}}, {"key": "rich", "name": "单日营收破千", "ico": "💎", "desc": "单日营收 ≥1000", "test": function(s,g){return s.maxDayRev>=1000;}}, {"key": "tech", "name": "工艺大师", "ico": "🧪", "desc": "完成全部 4 项研发", "test": function(s,g){return Object.keys(s.research).length>=4;}}, {"key": "staff", "name": "得力团队", "ico": "👷", "desc": "招募 3 名员工", "test": function(s,g){return s.workers>=3;}}, {"key": "fame", "name": "金字口碑", "ico": "⭐", "desc": "口碑达到 80", "test": function(s,g){return g.rep>=80;}}, {"key": "boss", "name": "行业大亨", "ico": "👑", "desc": "完成 12 天经营", "test": function(s,g){return s.finished&&s.day>=12;}}]
}
  );
})();
