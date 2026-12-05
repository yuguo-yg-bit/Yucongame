/* 玉国游戏 · 游戏目录元数据
 * 新增游戏只需在这里追加一条记录，首页会自动出现卡片、支持搜索与分类。
 * 字段：id 唯一标识 / name 中文名 / en 英文名 / desc 简介 / tags 标签 / cat 分类 / icon 图标 / path 入口 / big 是否大游戏
 */
(function (global) {
  'use strict';
  var G = [
    /* ===== 经典 10 款 ===== */
    { id: '2048', name: '2048', en: '2048', desc: '滑动合并相同数字，冲向 2048。一步一算，越玩越上头。', tags: ['数字', '策略'], cat: '数字', icon: '🔢', path: 'games/2048/index.html' },
    { id: 'piano-tiles', name: '钢琴块', en: 'Piano Tiles', desc: '只点绿块，避开空白。三首内置曲目，长短块交织，考验手速。', tags: ['节奏', '手速', '音效'], cat: '休闲', icon: '🎹', path: 'games/piano-tiles/index.html' },
    { id: 'snake', name: '黑金贪吃蛇', en: 'Golden Snake', desc: '1600×1600 自由世界，摄像机跟随，NPC 蛇出没，任意角度游走。', tags: ['街机', '经典', '自由世界'], cat: '经典', icon: '🐍', path: 'games/snake/index.html' },
    { id: 'tetris', name: '俄罗斯方块', en: 'Tetris', desc: '方块永不停落，旋转、移动、消行，追求那一记漂亮的全消。', tags: ['下落', '消行', '预览'], cat: '经典', icon: '🧱', path: 'games/tetris/index.html' },
    { id: 'minesweeper', name: '扫雷', en: 'Minesweeper', desc: '根据数字推理雷区，插旗标记，一次点错前功尽弃。', tags: ['推理', '三档难度', '计时'], cat: '益智', icon: '💣', path: 'games/minesweeper/index.html' },
    { id: 'flappy', name: '像素鸟', en: 'Flappy Bird', desc: '轻点起飞，穿越管道间隙。简单/普通/困难三档，撞柱立即结束。', tags: ['魔性', '反应', '一指操作'], cat: '反应', icon: '🐦', path: 'games/flappy/index.html' },
    { id: 'breakout', name: '打砖块', en: 'Breakout', desc: '移动挡板反弹小球，清空所有砖块。爽快的解压神器。', tags: ['弹球', '关卡', '道具'], cat: '经典', icon: '🧨', path: 'games/breakout/index.html' },
    { id: 'memory', name: '记忆翻牌', en: 'Memory', desc: '翻开两张找出相同图案，用最少的步数完成配对。', tags: ['记忆', '休闲', '计时'], cat: '记忆', icon: '🃏', path: 'games/memory/index.html' },
    { id: 'tictactoe', name: '井字棋', en: 'Tic Tac Toe', desc: '三子连线就赢。和 AI 对战，看看你能不能跳出平局的宿命。', tags: ['对战', 'AI', '双人'], cat: '对战', icon: '❌', path: 'games/tictactoe/index.html' },
    { id: 'sudoku', name: '数独', en: 'Sudoku', desc: '九宫格数字推理，三档难度，笔记模式助你层层突破。', tags: ['推理', '笔记', '检查'], cat: '数字', icon: '9️⃣', path: 'games/sudoku/index.html' },

    /* ===== 新增 15 款小游戏 ===== */
    { id: 'guess-number', name: '猜数字', en: 'Guess Number', desc: '1 到 100，几次机会猜中秘密数字。大小提示帮你层层逼近。', tags: ['推理', '数字', '短平快'], cat: '数字', icon: '🤔', path: 'games/guess-number/index.html' },
    { id: 'whack-a-mole', name: '打地鼠', en: 'Whack a Mole', desc: '地鼠从洞里冒头，限时敲中拿高分，别砸到小兔子。', tags: ['反应', '手速', '限时'], cat: '反应', icon: '🔨', path: 'games/whack-a-mole/index.html' },
    { id: 'sokoban', name: '推箱子', en: 'Sokoban', desc: '把箱子推到目标点。一步走错就得重来，经典空间益智。', tags: ['益智', '关卡', '推箱子'], cat: '益智', icon: '📦', path: 'games/sokoban/index.html' },
    { id: 'gomoku', name: '五子棋', en: 'Gomoku', desc: '横竖斜连成五子即胜。和 AI 斗智，也能双人对战。', tags: ['对战', 'AI', '棋类'], cat: '对战', icon: '⚫', path: 'games/gomoku/index.html' },
    { id: 'game24', name: '24 点', en: '24 Game', desc: '四张牌用加减乘除凑出 24。算得快不如算得巧。', tags: ['数学', '益智', '速算'], cat: '数字', icon: '➗', path: 'games/game24/index.html' },
    { id: 'simon', name: '记忆序列', en: 'Simon', desc: '记住灯光闪烁顺序并复述，每过一关多亮一步。', tags: ['记忆', '挑战', '经典'], cat: '记忆', icon: '💡', path: 'games/simon/index.html' },
    { id: 'maze', name: '迷宫逃脱', en: 'Maze Escape', desc: '在限时内找到出口，方向键或滑动操控，别走进死胡同。', tags: ['迷宫', '探索', '计时'], cat: '益智', icon: '🌀', path: 'games/maze/index.html' },
    { id: 'fruit-catcher', name: '接水果', en: 'Fruit Catcher', desc: '移动篮子接住掉落的水果，躲开炸弹，连击越高分越多。', tags: ['休闲', '反应', '连击'], cat: '休闲', icon: '🍎', path: 'games/fruit-catcher/index.html' },
    { id: 'balloon-pop', name: '气球爆破', en: 'Balloon Pop', desc: '点击飘起的气球，红色加分、黑色扣分，眼疾手快。', tags: ['手速', '休闲', '限时'], cat: '反应', icon: '🎈', path: 'games/balloon-pop/index.html' },
    { id: 'merge-drop', name: '数字合成', en: 'Merge Drop', desc: '把相同数字落下合并，越大越高。比 2048 更讲究落点。', tags: ['数字', '策略', '合成'], cat: '数字', icon: '⬇️', path: 'games/merge-drop/index.html' },
    { id: 'match3', name: '三消大师', en: 'Match 3', desc: '交换相邻宝石，三个同类连成一线即可消除，连锁有惊喜。', tags: ['消除', '益智', '连锁'], cat: '消除', icon: '💎', path: 'games/match3/index.html' },
    { id: 'spot-difference', name: '找不同', en: 'Spot Difference', desc: '两幅图藏着若干处不同，用鼠标或手指圈出来，考验眼力。', tags: ['观察', '休闲', '找茬'], cat: '休闲', icon: '🔍', path: 'games/spot-difference/index.html' },
    { id: 'dice-duel', name: '骰子对决', en: 'Dice Duel', desc: '和电脑各掷骰子比大小，三局两胜，运气与策略的博弈。', tags: ['运气', '对战', '休闲'], cat: '对战', icon: '🎲', path: 'games/dice-duel/index.html' },
    { id: 'jump-game', name: '跳一跳', en: 'Jump', desc: '按住蓄力松开起跳，稳稳落在下一个平台上，越跳越远。', tags: ['反应', '节奏', '魔性'], cat: '反应', icon: '🦘', path: 'games/jump-game/index.html' },
    { id: 'pong', name: '像素乒乓', en: 'Pong', desc: '经典双人乒乓，移动球板接球，先得 11 分者获胜。', tags: ['对战', '经典', '双人'], cat: '对战', icon: '🏓', path: 'games/pong/index.html' },

    /* ===== 新增 4 款大游戏 ===== */
    { id: 'hospital-sim', name: '医院模拟', en: 'Hospital Sim', desc: '经营你的医院：招募医生、扩建科室、诊断病人，把小诊所做成三甲名院。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🏥', path: 'games/hospital-sim/index.html', big: true },
    { id: 'restaurant-sim', name: '餐厅经营', en: 'Restaurant Sim', desc: '从街边小馆到米其林：安排座位、研发菜品、升级厨房，征服食客的胃。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🍳', path: 'games/restaurant-sim/index.html', big: true },
    { id: 'farm-sim', name: '农场物语', en: 'Farm Sim', desc: '播种、浇水、收获，用 30 天把一片荒地经营成远近闻名的丰收农场。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🌾', path: 'games/farm-sim/index.html', big: true },
    { id: 'city-sim', name: '城市建造', en: 'City Builder', desc: '规划住宅、商铺、道路与公园，24 个月打造一座人口百万的幸福名城。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🏙️', path: 'games/city-sim/index.html', big: true },

    /* ===== 新增 2 款大游戏 ===== */
    { id: 'supermarket-sim', name: '超市经营', en: 'Supermarket Sim', desc: '开货架、勤补货、定价格、雇收银，30 天把社区小铺做成人气连锁超市。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🛒', path: 'games/supermarket-sim/index.html', big: true },
    { id: 'airport-sim', name: '机场大亨', en: 'Airport Tycoon', desc: '修跑道、建登机口、挑航班接单，30 天把小型机场经营成四通八达的空港枢纽。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🛫', path: 'games/airport-sim/index.html', big: true },

    /* ===== 自动新增 2 款大游戏 ===== */
    { id: 'school-sim', name: '校园经营大师', en: 'School Tycoon', desc: '建教室、聘名师、定学费，12 个学期把一所乡村小学办成远近闻名的名校。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🏫', path: 'games/school-sim/index.html', big: true },
    { id: 'cafe-sim', name: '咖啡馆物语', en: 'Café Story', desc: '摆设备、研新品、定价格，30 天把街角小店经营成人气咖啡馆。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '☕', path: 'games/cafe-sim/index.html', big: true },

    /* ===== 自动新增 2 款大游戏 ===== */
    { id: 'hotel-sim', name: '酒店大亨', en: 'Hotel Tycoon', desc: '建客房、配设施、定房价，30 天把小旅馆经营成五星级酒店。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🏨', path: 'games/hotel-sim/index.html', big: true },
    { id: 'theme-park-sim', name: '游乐园大亨', en: 'Theme Park Tycoon', desc: '建游乐设施、售门票、勤维修，30 天把荒地做成欢乐乐园。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🎡', path: 'games/theme-park-sim/index.html', big: true }
  ];

  global.YG_GAMES = G;
  global.YG_GAME_MAP = (function () { var m = {}; G.forEach(function (g) { m[g.id] = g; }); return m; })();
})(window);
