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
    { id: 'guess-number', name: '密码破译局', en: 'Cipher Bureau', desc: '几A几B逻辑推理！12桩案件、4章剧情、幽灵协议BOSS，连胜升级解锁破译工具。', tags: ['推理', '剧情', '闯关'], cat: '数字', icon: '🔐', path: 'games/guess-number/index.html' },
    { id: 'whack-a-mole', name: '打地鼠', en: 'Whack a Mole', desc: '12 关守卫丰收节：连击倍率、金币强化、四种道具，最后决战鼹鼠王。', tags: ['闯关', '连击', 'BOSS'], cat: '反应', icon: '🔨', path: 'games/whack-a-mole/index.html' },
    { id: 'sokoban', name: '推箱子', en: 'Sokoban', desc: '把箱子推到目标点。一步走错就得重来，经典空间益智。', tags: ['益智', '关卡', '推箱子'], cat: '益智', icon: '📦', path: 'games/sokoban/index.html' },
    { id: 'gomoku', name: '五子棋', en: 'Gomoku', desc: '横竖斜连成五子即胜。和 AI 斗智，也能双人对战。', tags: ['对战', 'AI', '棋类'], cat: '对战', icon: '⚫', path: 'games/gomoku/index.html' },
    { id: 'game24', name: '24 点', en: '24 Game', desc: '四张牌用加减乘除凑出 24。算得快不如算得巧。', tags: ['数学', '益智', '速算'], cat: '数字', icon: '➗', path: 'games/game24/index.html' },
    { id: 'simon', name: '记忆序列', en: 'Simon', desc: '记住灯光闪烁顺序并复述，每过一关多亮一步。', tags: ['记忆', '挑战', '经典'], cat: '记忆', icon: '💡', path: 'games/simon/index.html' },
    { id: 'maze', name: '迷宫逃脱', en: 'Maze Escape', desc: '在限时内找到出口，方向键或滑动操控，别走进死胡同。', tags: ['迷宫', '探索', '计时'], cat: '益智', icon: '🌀', path: 'games/maze/index.html' },
    { id: 'fruit-catcher', name: '接水果', en: 'Fruit Catcher', desc: '移动篮子接住掉落的水果，躲开炸弹，连击越高分越多。', tags: ['休闲', '反应', '连击'], cat: '休闲', icon: '🍎', path: 'games/fruit-catcher/index.html' },
    { id: 'balloon-pop', name: '气球爆破', en: 'Balloon Pop', desc: '点击飘起的气球，红色加分、黑色扣分，眼疾手快。', tags: ['手速', '休闲', '限时'], cat: '反应', icon: '🎈', path: 'games/balloon-pop/index.html' },
    { id: 'merge-drop', name: '数字合成', en: 'Merge Drop', desc: '把相同数字落下合并，越大越高。比 2048 更讲究落点。', tags: ['数字', '策略', '合成'], cat: '数字', icon: '⬇️', path: 'games/merge-drop/index.html' },
    { id: 'match3', name: '果园物语', en: 'Orchard Tales', desc: '12关三消冒险！收集果实、破冰除藤、火箭炸弹彩虹连击，星星装修荒废果园。', tags: ['消除', '闯关', '装修'], cat: '消除', icon: '🍎', path: 'games/match3/index.html' },
    { id: 'spot-difference', name: '找不同', en: 'Spot Difference', desc: '两幅图藏着若干处不同，用鼠标或手指圈出来，考验眼力。', tags: ['观察', '休闲', '找茬'], cat: '休闲', icon: '🔍', path: 'games/spot-difference/index.html' },
    { id: 'dice-duel', name: '骰子对决', en: 'Dice Duel', desc: '15 层骰子塔爬塔：进攻/蓄力/防御/加注的策略博弈，道具构筑与三阶段 BOSS。', tags: ['策略', '爬塔', '对战'], cat: '对战', icon: '🎲', path: 'games/dice-duel/index.html' },
    { id: 'jump-game', name: '跳一跳', en: 'Jump', desc: '按住蓄力松开起跳，稳稳落在下一个平台上，越跳越远。', tags: ['反应', '节奏', '魔性'], cat: '反应', icon: '🦘', path: 'games/jump-game/index.html' },
    { id: 'pong', name: '像素乒乓', en: 'Pong', desc: '经典双人乒乓，移动球板接球，先得 11 分者获胜。', tags: ['对战', '经典', '双人'], cat: '对战', icon: '🏓', path: 'games/pong/index.html' },

    /* ===== 新增 4 款大游戏 ===== */
    { id: 'hospital-sim', name: '医院模拟', en: 'Hospital Sim', desc: '从社区诊所到三甲名院：分诊病人、管理医生疲劳、扩建科室，每一次取舍都影响医院的命运。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🏥', path: 'games/hospital-sim/index.html', big: true },
    { id: 'restaurant-sim', name: '餐厅经营', en: 'Restaurant Sim', desc: '从街边小馆到米其林：看行情进货、安排厨师出餐、清台翻台，用真实经营征服食客。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🍳', path: 'games/restaurant-sim/index.html', big: true },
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
    { id: 'theme-park-sim', name: '游乐园大亨', en: 'Theme Park Tycoon', desc: '建游乐设施、售门票、勤维修，30 天把荒地做成欢乐乐园。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🎡', path: 'games/theme-park-sim/index.html', big: true },

    /* ===== 自动新增 10 款小游戏 ===== */
    { id: 'space-shooter', name: '星际射击', en: 'Space Shooter', desc: '驾驶战机穿梭星海，击落来袭敌舰，守住最后防线。', tags: ['射击', '街机', '手速'], cat: '经典', icon: '🚀', path: 'games/space-shooter/index.html' },
    { id: 'slide-puzzle', name: '数字华容道', en: 'Slide Puzzle', desc: '滑动方块，把 1 到 8 依次归位。步数越少、用时越短，分数越高。', tags: ['滑块', '推理', '益智'], cat: '益智', icon: '🔢', path: 'games/slide-puzzle/index.html' },
    { id: 'type-rush', name: '极速打字', en: 'Type Rush', desc: '单词不断落下，敲对就消除。连击越高，得分越猛，90 秒挑战你的手速。', tags: ['打字', '手速', '挑战'], cat: '休闲', icon: '⌨️', path: 'games/type-rush/index.html' },
    { id: 'color-rush', name: '色彩风暴', en: 'Color Rush', desc: '看准提示的颜色，在时间耗尽前狂点对应色块。手快还要眼准。', tags: ['反应', '颜色', '手速'], cat: '反应', icon: '🎨', path: 'games/color-rush/index.html' },
    { id: 'racing', name: '狂飙赛车', en: 'Neon Racing', desc: '三车道无限狂飙，变换车道躲开前车，跑得越远分数越高。', tags: ['赛车', '躲避', '街机'], cat: '经典', icon: '🏎️', path: 'games/racing/index.html' },
    { id: 'bubble-shooter', name: '泡泡龙', en: 'Bubble Shooter', desc: '发射彩泡，三个同色相连就能消除。别让泡泡压到底线。', tags: ['消除', '泡泡', '策略'], cat: '消除', icon: '🫧', path: 'games/bubble-shooter/index.html' },
    { id: 'link-game', name: '连连看', en: 'Link Match', desc: '找出相同图案，用不超过两次转折的路线相连消除，清空棋盘得分。', tags: ['消除', '观察', '配对'], cat: '益智', icon: '🀄', path: 'games/link-game/index.html' },
    { id: 'stack-tower', name: '叠叠高', en: 'Stack Tower', desc: '让落下的方块精准叠在前一层上，错位会被削掉，完美叠加有连击奖励。', tags: ['堆叠', '节奏', '手速'], cat: '休闲', icon: '🧱', path: 'games/stack-tower/index.html' },
    { id: 'fruit-ninja', name: '水果忍者', en: 'Fruit Ninja', desc: '挥动手指切开飞起的水果，连切加分，千万别切到炸弹。', tags: ['切割', '反应', '连击'], cat: '反应', icon: '🍉', path: 'games/fruit-ninja/index.html' },
    { id: 'battleship', name: '海战棋', en: 'Battleship', desc: '在有限炮弹内找出并击沉隐藏舰队，命中率越高排名越靠前。', tags: ['策略', '对战', '推理'], cat: '对战', icon: '🚢', path: 'games/battleship/index.html' },

    /* ===== 自动新增 2 款大游戏 ===== */
    { id: 'bank-sim', name: '银行大亨', en: 'Finance Empire', desc: '接待排队客户、逐笔审批贷款、雇员工研科技，30天从储蓄所到金融集团，坏账挤兑可破产。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🏦', path: 'games/bank-sim/index.html', big: true },
    { id: 'zoo-sim', name: '动物园大亨', en: 'Zoo Tycoon', desc: '建展区、引入珍兽、定票价，30 天把荒地做成亲子打卡胜地。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🦁', path: 'games/zoo-sim/index.html', big: true },

    /* ===== 自动新增 2 款大游戏 ===== */
    { id: 'logistics-sim', name: '快递物流大亨', en: 'Logistics Tycoon', desc: '建分拣、购货车、招募站点，30 天把社区小站做成全国物流网络。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🚚', path: 'games/logistics-sim/index.html', big: true },
    { id: 'cinema-sim', name: '电影院大亨', en: 'Cinema Tycoon', desc: '建影厅、挑好片、定票价、卖爆米花，30 天把小影院做成城市地标。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🎬', path: 'games/cinema-sim/index.html', big: true },

    /* ===== 自动新增 2 款大游戏 ===== */
    { id: 'gym-sim', name: '健身俱乐部大亨', en: 'Gym Tycoon', desc: '建器械、开课程、聘教练、定会费，30 天把小健身房做成城市运动地标。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🏋️', path: 'games/gym-sim/index.html', big: true },
    { id: 'auto-repair-sim', name: '汽车修理厂大亨', en: 'Auto Repair Tycoon', desc: '扩工位、招技师、备配件、定价格，30 天把路边小铺做成全城信赖的修车名店。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🔧', path: 'games/auto-repair-sim/index.html', big: true },

    /* ===== 自动新增 2 款大游戏 ===== */
    { id: 'museum-sim', name: '博物馆大亨', en: 'Museum Tycoon', desc: '建展厅、征藏品、办特展、定票价，30 天把小陈列室做成城市文化地标。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🏛️', path: 'games/museum-sim/index.html', big: true },
    { id: 'ski-resort-sim', name: '滑雪场大亨', en: 'Ski Resort Tycoon', desc: '修雪道、架缆车、开租赁、建山屋，30 天把雪坡经营成热门度假胜地。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🎿', path: 'games/ski-resort-sim/index.html', big: true },

    /* ===== 自动新增 10 款小游戏 ===== */
    { id: 'zuma', name: '祖玛消消乐', en: 'Zuma', desc: '击打轨道上的彩球，让三个同色相连即可消除，别让球链滚进终点。', tags: ['消除', '益智', '连锁'], cat: '消除', icon: '🔮', path: 'games/zuma/index.html' },
    { id: 'color-sort', name: '彩液排序', en: 'Color Sort', desc: '把混在一起的彩色液体倒来倒去，让每种颜色各自归拢到一个试管里。', tags: ['益智', '排序', '休闲'], cat: '益智', icon: '🧪', path: 'games/color-sort/index.html' },
    { id: 'bowling', name: '保龄球大战', en: 'Bowling', desc: '调整站位与角度投出保龄球，十局之内撞倒尽可能多的球瓶。', tags: ['体育', '瞄准', '休闲'], cat: '休闲', icon: '🎳', path: 'games/bowling/index.html' },
    { id: 'darts', name: '飞镖达人', en: 'Darts', desc: '瞄准移动的靶盘投出飞镖，越靠近靶心得分越高，限时 60 秒。', tags: ['瞄准', '反应', '限时'], cat: '反应', icon: '🎯', path: 'games/darts/index.html' },
    { id: 'lights-out', name: '灭灯行动', en: 'Lights Out', desc: '点击灯泡会同时翻转它和上下左右的灯，把整片灯阵全部熄灭即可过关。', tags: ['益智', '推理', '关卡'], cat: '益智', icon: '💡', path: 'games/lights-out/index.html' },
    { id: 'mastermind', name: '猜色大师', en: 'Mastermind', desc: '推理出 4 位隐藏颜色序列，每次猜测都会给出位置与颜色的提示。', tags: ['推理', '记忆', '经典'], cat: '益智', icon: '🔐', path: 'games/mastermind/index.html' },
    { id: 'frogger', name: '归途大冒险', en: 'Hopping Home', desc: '9关送蛙归家！躲避车流踩浮木，昼夜天气变化，母蛙苍蝇奖励，鳄鱼王BOSS与皮肤收集。', tags: ['街机', '闯关', '收集'], cat: '经典', icon: '🐸', path: 'games/frogger/index.html' },
    { id: 'golf', name: '迷你高尔夫', en: 'Mini Golf', desc: '拖拽瞄准、控制力度击球，绕过障碍把球打进洞，用最少的杆数通关。', tags: ['体育', '瞄准', '关卡'], cat: '休闲', icon: '⛳', path: 'games/golf/index.html' },
    { id: 'pinball', name: '弹珠台', en: 'Pinball', desc: '发射弹珠，用两侧挡板把球击回上方，撞击目标累积分数，别让球掉落。', tags: ['街机', '弹球', '经典'], cat: '经典', icon: '🕹️', path: 'games/pinball/index.html' },
    { id: 'checkers', name: '西洋跳棋', en: 'Checkers', desc: '与电脑对弈跳棋，斜走斜吃、到底线升王，吃光对方棋子即获胜。', tags: ['棋类', '对战', 'AI'], cat: '对战', icon: '♟️', path: 'games/checkers/index.html' },

    /* ===== 自动新增 2 款大游戏 ===== */
    { id: 'bakery-sim', name: '烘焙坊物语', en: 'Bakery Story', desc: '选配方、进烤箱、控保鲜、定价格，30 天把街角小店做成全城人气烘焙坊。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🥐', path: 'games/bakery-sim/index.html', big: true },
    { id: 'pet-shop-sim', name: '宠物店大亨', en: 'Pet Shop Tycoon', desc: '进货萌宠、喂食清洁陪玩，养出好品相再出售或收寄养费，30 天把小店做成城市萌宠乐园。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🐾', path: 'games/pet-shop-sim/index.html', big: true },

    /* ===== 自动新增 10 款小游戏 ===== */
    { id: 'reversi', name: '黑白棋', en: 'Reversi', desc: '落子翻转对手棋子，抢占角落、步步为营，终局棋子多者获胜。', tags: ['棋类', '策略', '对战'], cat: '对战', icon: '⚫', path: 'games/reversi/index.html' },
    { id: 'connect4', name: '四子棋', en: 'Connect Four', desc: '从上方投下棋子，抢先在横、竖、斜方向连成四子，小心对手的封堵。', tags: ['棋类', '策略', '对战'], cat: '对战', icon: '🔴', path: 'games/connect4/index.html' },
    { id: 'hangman', name: '猜词大作战', en: 'Word Guess', desc: '看提示猜英文单词，选字母试错。错 6 次就失败，猜对越单词得分越高。', tags: ['单词', '推理', '休闲'], cat: '益智', icon: '🔤', path: 'games/hangman/index.html' },
    { id: 'asteroids', name: '小行星大作战', en: 'Asteroids', desc: '驾驶飞船旋转推进，击碎来袭小行星。大行星会裂成小块，别让飞船撞上去。', tags: ['射击', '街机', '反应'], cat: '经典', icon: '🛸', path: 'games/asteroids/index.html' },
    { id: 'basketball', name: '投篮高手', en: 'Hoop Shooter', desc: '调整角度与力度，把篮球抛进移动的篮筐。十次机会，命中越多分数越高。', tags: ['体育', '瞄准', '休闲'], cat: '休闲', icon: '🏀', path: 'games/basketball/index.html' },
    { id: 'hanoi', name: '汉诺塔', en: 'Tower of Hanoi', desc: '把整摞圆盘从最左柱搬到最右柱，每次只能移动最上面的一个，大盘不能压在小盘上。', tags: ['益智', '推理', '经典'], cat: '益智', icon: '🗼', path: 'games/hanoi/index.html' },
    { id: 'math-rush', name: '极速心算', en: 'Math Rush', desc: '60 秒限时心算挑战，连续答对有连击加成。看看你能冲到多高的分数。', tags: ['数字', '心算', '限时'], cat: '数字', icon: '🧮', path: 'games/math-rush/index.html' },
    { id: 'ski-run', name: '高山滑雪', en: 'Alpine Ski', desc: '沿着雪道飞驰，左右闪避树木与岩石。滑得越远分数越高，撞上就结束。', tags: ['体育', '躲避', '街机'], cat: '经典', icon: '⛷️', path: 'games/ski-run/index.html' },
    { id: 'bingo', name: '宾果达人', en: 'Bingo Master', desc: '随机号码不断开出，快速在 5×5 卡片上标记。先连成一线即可得分，闯关越多分越高。', tags: ['数字', '反应', '休闲'], cat: '数字', icon: '🎱', path: 'games/bingo/index.html' },
    { id: 'traffic-light', name: '红绿灯反应王', en: 'Green Light', desc: '红灯亮起时千万别动，等绿灯瞬间立即拍下。10 回合测出你的极限反应速度。', tags: ['反应', '手速', '挑战'], cat: '反应', icon: '🚦', path: 'games/traffic-light/index.html' },

    /* ===== 自动新增 2 款大游戏 ===== */
    { id: 'gas-station-sim', name: '加油站大亨', en: 'Gas Station Tycoon', desc: '建加油机、开便利店、上充电桩、定油价，30 天把路边小站做成全城车流必停的能源驿站。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '⛽', path: 'games/gas-station-sim/index.html', big: true },
    { id: 'wedding-sim', name: '婚礼策划大亨', en: 'Wedding Planner Tycoon', desc: '接喜帖、搭舞台、配花艺与车队，30 天把一间小工作室做成全城新人信赖的婚礼品牌。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '💒', path: 'games/wedding-sim/index.html', big: true },

    /* ===== 自动新增 10 款小游戏 ===== */
    { id: 'jigsaw', name: '拼图大师', en: 'Jigsaw Puzzle', desc: '打乱的方块等你归位。点两块交换位置，步数越少、用时越短，得分越高，共三关。', tags: ['益智', '拼图', '交换'], cat: '益智', icon: '🧩', path: 'games/jigsaw/index.html' },
    { id: 'nonogram', name: '数织拼图', en: 'Picross', desc: '根据行列数字提示填满格子，揭开隐藏的图案。数字代表连续空格的长度，共四幅。', tags: ['益智', '推理', '图案'], cat: '益智', icon: '🔲', path: 'games/nonogram/index.html' },
    { id: 'flow-free', name: '彩色连线', en: 'Flow Free', desc: '把相同颜色的两个端点连起来，路径不能交叉或重叠。连满所有颜色即可过关。', tags: ['益智', '连线', '颜色'], cat: '益智', icon: '🌈', path: 'games/flow-free/index.html' },
    { id: 'doodle-jump', name: '弹跳大师', en: 'Doodle Jump', desc: '自动弹跳向上冲，左右移动踩准平台。跳得越高分数越高，掉出屏幕就结束。', tags: ['街机', '跳跃', '反应'], cat: '经典', icon: '🦘', path: 'games/doodle-jump/index.html' },
    { id: 'runner', name: '极限酷跑', en: 'Neon Runner', desc: '一路狂奔，跳过障碍、收集金币。速度越来越快，看你能跑多远。', tags: ['跑酷', '躲避', '街机'], cat: '经典', icon: '🏃', path: 'games/runner/index.html' },
    { id: 'blackjack', name: '21 点', en: 'Blackjack', desc: '和庄家斗智：要牌还是停牌？点数尽量接近 21 又不爆牌，赢取筹码。', tags: ['纸牌', '策略', '博弈'], cat: '休闲', icon: '🃏', path: 'games/blackjack/index.html' },
    { id: 'word-search', name: '单词搜索', en: 'Word Search', desc: '在字母方阵中找出隐藏的英文单词，横竖斜都有可能。找到越多分越高。', tags: ['单词', '观察', '休闲'], cat: '益智', icon: '🔤', path: 'games/word-search/index.html' },
    { id: 'pipe-connect', name: '管道连接', en: 'Pipe Connect', desc: '旋转管道，让水流从入口一路通到出口。接口对齐才能接通，步数越少越好。', tags: ['益智', '旋转', '通路'], cat: '益智', icon: '🔧', path: 'games/pipe-connect/index.html' },
    { id: 'ludo', name: '飞行棋', en: 'Ludo', desc: '掷骰子、走棋子，把四架飞机送回终点。踩中对手还能把它送回机场。', tags: ['棋类', '骰子', '对战'], cat: '对战', icon: '🎲', path: 'games/ludo/index.html' },
    { id: 'balloon-defense', name: '气球拦截', en: 'Balloon Defense', desc: '气球不断升起，抢在它们飞走前戳破。连击有加成，漏掉太多就失败。', tags: ['反应', '手速', '连击'], cat: '反应', icon: '🎈', path: 'games/balloon-defense/index.html' },

    /* ===== 自动新增 2 款大游戏 ===== */
    { id: 'bubble-tea-sim', name: '奶茶店大亨', en: 'Bubble Tea Tycoon', desc: '照单调茶底、加配料、定甜度，一杯杯做出口碑，30 天把街边小店开成人气茶饮品牌。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🧋', path: 'games/bubble-tea-sim/index.html', big: true },
    { id: 'library-sim', name: '图书馆大亨', en: 'Library Tycoon', desc: '看读者热点备书、控馆藏损耗、升座位与环境，30 天把社区阅览室办成人气图书馆。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '📚', path: 'games/library-sim/index.html', big: true },

    /* ===== 自动新增 20 款小游戏 ===== */
    { id: 'pacman', name: '吃豆人', en: 'Pac Man', desc: '在迷宫里吃光豆子，避开幽灵，吃下能量豆即可反杀。', tags: ['迷宫', '街机', '经典'], cat: '经典', icon: '🟡', path: 'games/pacman/index.html' },
    { id: 'wordle', name: '猜词达人', en: 'Wordle', desc: '六次机会猜出五字母单词，绿色位置对、黄色字母对。', tags: ['单词', '推理', '经典'], cat: '益智', icon: '🔤', path: 'games/wordle/index.html' },
    { id: 'space-invaders', name: '太空侵略者', en: 'Space Invaders', desc: '守住防线，消灭一波波逼近的外星舰队。', tags: ['射击', '街机', '波次'], cat: '经典', icon: '👽', path: 'games/space-invaders/index.html' },
    { id: 'qbert', name: '金字塔跳跃', en: 'Qbert', desc: '沿着立方体金字塔跳跃，踩遍每一块，别被怪物抓到。', tags: ['跳跃', '街机', '反应'], cat: '经典', icon: '🔺', path: 'games/qbert/index.html' },
    { id: 'reaction-test', name: '极速反应', en: 'Reaction Test', desc: '等绿灯亮起立刻出手，五轮平均反应速度决定成绩。', tags: ['反应', '手速', '挑战'], cat: '反应', icon: '⚡', path: 'games/reaction-test/index.html' },
    { id: 'balance-ball', name: '平衡迷宫', en: 'Balance Ball', desc: '倾斜迷宫，引导小球避开陷阱滚到终点。', tags: ['迷宫', '物理', '益智'], cat: '益智', icon: '⚖️', path: 'games/balance-ball/index.html' },
    { id: 'odd-one-out', name: '火眼金睛', en: 'Odd One Out', desc: '在一堆图标中找出唯一的异类，越快分越高。', tags: ['观察', '找茬', '限时'], cat: '休闲', icon: '🔍', path: 'games/odd-one-out/index.html' },
    { id: 'snakes-ladders', name: '蛇梯大冒险', en: 'Snakes & Ladders', desc: '掷骰子爬楼梯、躲蛇，抢先抵达 100 格。', tags: ['骰子', '棋类', '对战'], cat: '对战', icon: '🎲', path: 'games/snakes-ladders/index.html' },
    { id: 'stick-game', name: '21根火柴', en: '21 Sticks', desc: '每次取 1~3 根，取走最后一根的人输。', tags: ['策略', '推理', '博弈'], cat: '益智', icon: '🪵', path: 'games/stick-game/index.html' },
    { id: 'count-rush', name: '极速数数', en: 'Count Rush', desc: '快速数出指定图标的数量，选对得分。', tags: ['数字', '反应', '限时'], cat: '数字', icon: '🔢', path: 'games/count-rush/index.html' },
    { id: 'fishing', name: '钓鱼达人', en: 'Fishing', desc: '看准时机收线，钓起大鱼，别钓到旧靴子。', tags: ['休闲', '时机', '连击'], cat: '休闲', icon: '🎣', path: 'games/fishing/index.html' },
    { id: 'archery', name: '射箭高手', en: 'Archery', desc: '考虑风力，瞄准移动的靶心，一箭定胜负。', tags: ['体育', '瞄准', '休闲'], cat: '休闲', icon: '🏹', path: 'games/archery/index.html' },
    { id: 'dodge-ball', name: '躲避球', en: 'Dodge Ball', desc: '左右闪避落下的球，撑得越久分越高。', tags: ['躲避', '反应', '街机'], cat: '反应', icon: '🏐', path: 'games/dodge-ball/index.html' },
    { id: 'color-switch', name: '颜色切换', en: 'Color Switch', desc: '切换小球颜色，穿过同色的障碍环。', tags: ['反应', '颜色', '魔性'], cat: '反应', icon: '🎨', path: 'games/color-switch/index.html' },
    { id: 'memory-grid', name: '记忆方格', en: 'Memory Grid', desc: '记住亮起的格子顺序，再依次点出来。', tags: ['记忆', '关卡', '挑战'], cat: '记忆', icon: '🧠', path: 'games/memory-grid/index.html' },
    { id: 'math-battle', name: '算术对决', en: 'Math Battle', desc: '快速算出正确答案攻击对手，答错自己受伤。', tags: ['数学', '对战', '心算'], cat: '数字', icon: '⚔️', path: 'games/math-battle/index.html' },
    { id: 'mini-tower-defense', name: '迷你塔防', en: 'Mini TD', desc: '沿路布置炮塔，挡住一波波来袭的敌人。', tags: ['策略', '塔防', '闯关'], cat: '策略', icon: '🗼', path: 'games/mini-tower-defense/index.html' },
    { id: 'pattern-lock', name: '图案解锁', en: 'Pattern Lock', desc: '记住并复现九宫格上的连线图案。', tags: ['记忆', '图案', '挑战'], cat: '记忆', icon: '🔒', path: 'games/pattern-lock/index.html' },
    { id: 'bubble-wrap', name: '捏泡泡乐', en: 'Bubble Wrap', desc: '在倒计时内捏破所有泡泡，解压又考验手速。', tags: ['休闲', '手速', '解压'], cat: '休闲', icon: '🫧', path: 'games/bubble-wrap/index.html' },
    { id: 'sort-trash', name: '垃圾分类', en: 'Trash Sort', desc: '把落下的垃圾投进正确的垃圾桶，环保又有趣。', tags: ['休闲', '分类', '反应'], cat: '休闲', icon: '♻️', path: 'games/sort-trash/index.html' },

    /* ===== 自动新增 2 款大游戏 ===== */
    { id: 'car-wash-sim', name: '洗车店大亨', en: 'Car Wash Tycoon', desc: '洗车、打蜡、镀晶、吸尘，30 天把路边洗车点做成全城车主信赖的美容名店。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '🚗', path: 'games/car-wash-sim/index.html', big: true },
    { id: 'flower-shop-sim', name: '花店大亨', en: 'Flower Shop Tycoon', desc: '选花材、扎花束、控保鲜、定价格，30 天把街角小花摊做成全城人气的花艺名店。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '💐', path: 'games/flower-shop-sim/index.html', big: true },

    /* ===== 自动新增 20 款小游戏 + 2 款经营模拟大游戏 ===== */
    { id: 'lucky-wheel', name: '幸运转盘', en: 'Lucky Wheel', desc: '看准时机喊停，指针停在哪个扇区就拿下对应分数，八次机会冲击高分。', tags: ['转盘', '时机', '休闲'], cat: '休闲', icon: '🎡', path: 'games/lucky-wheel/index.html' },
    { id: 'rock-paper-scissors', name: '猜拳大作战', en: 'Rock Paper Scissors', desc: '宗门擂台十关闯关：读对手惯用手法，用佯攻/以静制动/破绽洞察三大内力招式博弈，升段解锁技能，决战拳圣。', tags: ['猜拳', '闯关', '策略', '成长'], cat: '对战', icon: '✊', path: 'games/rock-paper-scissors/index.html' },
    { id: 'slot-machine', name: '幸运老虎机', en: 'Lucky Slots', desc: '转运七机：押注档位、锁定滚轮凑三同、攒幸运符兑换，10 张赌桌递进升级机器，挑战幸运女神。', tags: ['老虎机', '策略', '闯关', '成长'], cat: '休闲', icon: '🎰', path: 'games/slot-machine/index.html' },
    { id: 'helix-jump', name: '螺旋跳跃', en: 'Helix Jump', desc: '小球不断下坠，左右旋转塔身让缺口对准小球，一层层穿过，越往下越快。', tags: ['旋转', '下落', '反应'], cat: '休闲', icon: '🌀', path: 'games/helix-jump/index.html' },
    { id: 'number-chain', name: '数字接龙', en: 'Number Chain', desc: '25 个数字乱成一团，按 1 到 25 的顺序逐个点出来，手眼并用别点错。', tags: ['数字', '顺序', '限时'], cat: '数字', icon: '🔢', path: 'games/number-chain/index.html' },
    { id: 'word-scramble', name: '字母拼词', en: 'Word Scramble', desc: '打乱的字母藏着一个英文单词，看提示、找答案，十道题比拼词汇量。', tags: ['单词', '益智', '限时'], cat: '益智', icon: '🔤', path: 'games/word-scramble/index.html' },
    { id: 'quiz-rush', name: '知识速答', en: 'Quiz Rush', desc: '十二道常识题轮番来袭，连对越多加成越高，看看你能冲到多少分。', tags: ['问答', '常识', '连击'], cat: '益智', icon: '🧠', path: 'games/quiz-rush/index.html' },
    { id: 'cookie-clicker', name: '点击大师', en: 'Click Master', desc: '点饼干、攒分数、买升级，从手动点击一路进化到全自动流水线。', tags: ['点击', '升级', '放置'], cat: '休闲', icon: '🍪', path: 'games/cookie-clicker/index.html' },
    { id: 'war-cards', name: '卡牌大战', en: 'War Cards', desc: '12 张赌桌的牌局博弈：选牌、跟注/加注/弃牌、读对手习惯，攒筹码买牌升级牌库，决战牌圣。', tags: ['纸牌', '博弈', '策略', '成长'], cat: '休闲', icon: '🃏', path: 'games/war-cards/index.html' },
    { id: 'sniper-shot', name: '狙击训练营', en: 'Sniper Training', desc: '架起狙击枪，在风偏中锁定目标。十发子弹，命中越靠近靶心分越高。', tags: ['射击', '瞄准', '反应'], cat: '休闲', icon: '🎯', path: 'games/sniper-shot/index.html' },
    { id: 'pov-maze', name: '第一人称迷宫', en: 'First Person Maze', desc: '走进立体迷宫，靠墙面与迷你地图辨路，找到那块金色的出口。', tags: ['迷宫', '探索', '第一人称'], cat: '益智', icon: '🧭', path: 'games/pov-maze/index.html' },
    { id: 'meteor-defender', name: '陨石守卫', en: 'Meteor Defender', desc: '陨石雨来袭，操纵防御炮台发射拦截弹，别让任何一颗砸到地面。', tags: ['射击', '躲避', '街机'], cat: '经典', icon: '☄️', path: 'games/meteor-defender/index.html' },
    { id: 'cannon-blast', name: '炮轰靶场', en: 'Cannon Blast', desc: '调整角度与火力，让炮弹划出漂亮弧线，把靶子一个个炸飞。', tags: ['瞄准', '物理', '休闲'], cat: '休闲', icon: '💥', path: 'games/cannon-blast/index.html' },
    { id: 'rush-hour', name: '移车出关', en: 'Rush Hour', desc: '车堵成一团了。挪开挡路的车，把红色小车一路开到右侧出口。', tags: ['解谜', '滑块', '关卡'], cat: '益智', icon: '🚗', path: 'games/rush-hour/index.html' },
    { id: 'tug-of-war', name: '拔河大赛', en: 'Tug of War', desc: '抓紧绳子往回拉！比拼手速与节奏，三局两胜，把对手拽过中线。', tags: ['拔河', '手速', '对战'], cat: '休闲', icon: '🪢', path: 'games/tug-of-war/index.html' },
    { id: 'tap-beat', name: '节拍大师', en: 'Beat Master', desc: '指针来回扫动，在正中间的一瞬间敲下去。越准连击越高，分数越猛。', tags: ['节奏', '时机', '连击'], cat: '反应', icon: '🥁', path: 'games/tap-beat/index.html' },
    { id: 'color-drop', name: '彩色收纳', en: 'Color Drop', desc: '染坊分拣流水线：12 个订单配额递进，彩虹球/炸弹球/加速球机制，金币升级染缸，决战混色风暴。', tags: ['分拣', '闯关', '反应', '成长'], cat: '休闲', icon: '🌈', path: 'games/color-drop/index.html' },
    { id: 'lunar-lander', name: '登月着陆', en: 'Lunar Lander', desc: '控制推力与姿态，让登月舱稳稳落在平台中央。速度太快可是会摔个粉碎的。', tags: ['物理', '着陆', '街机'], cat: '经典', icon: '🌕', path: 'games/lunar-lander/index.html' },
    { id: 'yahtzee', name: '快艇骰子', en: 'Yahtzee', desc: '五颗骰子、三次机会，凑出顺子、葫芦或五同，在十三轮里拿下最高总分。', tags: ['骰子', '策略', '数字'], cat: '数字', icon: '🎲', path: 'games/yahtzee/index.html' },
    { id: 'crossword-mini', name: '迷你填字', en: 'Mini Crossword', desc: '四个英文单词交织在 5×5 的方格里，看着提示把字母一个个填进去。', tags: ['填字', '单词', '益智'], cat: '益智', icon: '📝', path: 'games/crossword-mini/index.html' },
    { id: 'pharmacy-sim', name: '药店大亨', en: 'Pharmacy Tycoon', desc: '备药、定价、聘药师、看行情。30 天把社区小药铺经营成街坊信赖的健康驿站。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '💊', path: 'games/pharmacy-sim/index.html', big: true },
    { id: 'post-office-sim', name: '邮局大亨', en: 'Post Office Tycoon', desc: '分拣包裹、安排线路、招募快递员。30 天把社区小邮局做成四通八达的寄递枢纽。', tags: ['经营', '模拟', '大游戏'], cat: '经营', icon: '📮', path: 'games/post-office-sim/index.html', big: true },

    /* ===== 自动新增 20 款小游戏 + 2 款第一/第二视角经营大游戏 ===== */
    { id: 'aquarium-sim', name: '水族馆大亨', en: 'Aquarium Tycoon', desc: '第二视角亲临展厅：走动喂鱼、刷缸、售票、补货，30 天把小水族馆做成城市打卡地。', tags: ['经营', '模拟', '大游戏', '第二视角'], cat: '经营', icon: '🐠', path: 'games/aquarium-sim/index.html', big: true },
    { id: 'train-station-sim', name: '火车站大亨', en: 'Train Station Tycoon', desc: '第一视角站上站台：检票、开关车门、调度发车，30 天把小站台做成繁忙铁路枢纽。', tags: ['经营', '模拟', '大游戏', '第一视角'], cat: '经营', icon: '🚉', path: 'games/train-station-sim/index.html', big: true },
    { id: 'solitaire', name: '纸牌接龙', en: 'Solitaire', desc: '经典七列接龙：翻牌、移牌、归堆，把 52 张牌全部送回四个底座。', tags: ['纸牌', '经典', '益智'], cat: '经典', icon: '🃏', path: 'games/solitaire/index.html' },
    { id: 'poker', name: '德州扑克', en: 'Poker Duel', desc: '五张牌定胜负：跟注、加注还是弃牌？读懂对手，赢下筹码。', tags: ['纸牌', '博弈', '对战'], cat: '休闲', icon: '🃏', path: 'games/poker/index.html' },
    { id: 'gold-miner', name: '黄金矿工', en: 'Gold Miner', desc: '摆动钩爪，抓金块躲石头，60 秒内挖到目标金额。', tags: ['抓取', '时机', '街机'], cat: '经典', icon: '⛏️', path: 'games/gold-miner/index.html' },
    { id: 'kakuro', name: '数字谜宫', en: 'Kakuro', desc: '根据行列提示填入数字，让每一段数字之和恰好等于线索。', tags: ['数字', '推理', '益智'], cat: '数字', icon: '🔢', path: 'games/kakuro/index.html' },
    { id: 'futoshiki', name: '不等式谜题', en: 'Futoshiki', desc: '填满方阵，让每行每列数字不重复，且全部满足大小于号。', tags: ['推理', '数字', '益智'], cat: '益智', icon: '⚖️', path: 'games/futoshiki/index.html' },
    { id: 'skyscraper-puzzle', name: '摩天楼谜题', en: 'Skyscraper', desc: '根据四周的可见楼数，把不同高度的楼房填进方阵。', tags: ['推理', '逻辑', '益智'], cat: '益智', icon: '🏙️', path: 'games/skyscraper-puzzle/index.html' },
    { id: 'number-sort', name: '数字速排', en: 'Number Sort', desc: '按从小到大顺序快速点完所有数字，考验眼力与手速。', tags: ['数字', '反应', '限时'], cat: '数字', icon: '🔢', path: 'games/number-sort/index.html' },
    { id: 'shape-match', name: '图形速配', en: 'Shape Match', desc: '翻开卡片找出相同图形，用最少步数完成全部配对。', tags: ['记忆', '配对', '益智'], cat: '记忆', icon: '🔷', path: 'games/shape-match/index.html' },
    { id: 'color-tap', name: '颜色速点', en: 'Color Tap', desc: '看准提示的颜色，在时限内狂点对应色块。', tags: ['颜色', '反应', '连击'], cat: '反应', icon: '🎨', path: 'games/color-tap/index.html' },
    { id: 'agario-lite', name: '细胞大作战', en: 'Agario Lite', desc: '操纵你的细胞吃小点长大，躲开比自己大的细胞。', tags: ['吞噬', '躲避', '休闲'], cat: '休闲', icon: '🫧', path: 'games/agario-lite/index.html' },
    { id: 'traffic-control', name: '交通指挥官', en: 'Traffic Control', desc: '切换红绿灯，让车流顺畅通过路口，别撞车也别堵死。', tags: ['调度', '反应', '策略'], cat: '休闲', icon: '🚦', path: 'games/traffic-control/index.html' },
    { id: 'elevator-sim', name: '电梯调度师', en: 'Elevator Dispatch', desc: '调度电梯接送乘客，把每个人送到目标楼层。', tags: ['调度', '模拟', '反应'], cat: '休闲', icon: '🛗', path: 'games/elevator-sim/index.html' },
    { id: 'laser-reflect', name: '激光反射', en: 'Laser Reflect', desc: '摆放镜面，把激光反射到目标上。', tags: ['解谜', '镜面', '关卡'], cat: '益智', icon: '🔆', path: 'games/laser-reflect/index.html' },
    { id: 'magnet-run', name: '磁铁跑酷', en: 'Magnet Run', desc: '切换磁极，让小球在轨道间吸附穿行。', tags: ['跑酷', '反应', '街机'], cat: '经典', icon: '🧲', path: 'games/magnet-run/index.html' },
    { id: 'star-hopper', name: '摘星小能手', en: 'Star Hopper', desc: '跳上平台收集星星，跳得越高分数越多。', tags: ['跳跃', '收集', '街机'], cat: '经典', icon: '⭐', path: 'games/star-hopper/index.html' },
    { id: 'dice-merge', name: '骰子合成', en: 'Dice Merge', desc: '合并相同点数的骰子，一路合到六点大骰。', tags: ['合成', '骰子', '策略'], cat: '数字', icon: '🎲', path: 'games/dice-merge/index.html' },
    { id: 'chain-react', name: '连锁引爆', en: 'Chain React', desc: '点爆一个方块，让连锁反应席卷整个棋盘。', tags: ['连锁', '消除', '策略'], cat: '益智', icon: '💥', path: 'games/chain-react/index.html' },
    { id: 'ice-breaker', name: '破冰行动', en: 'Ice Breaker', desc: '在冰面上凿出通道，救出被困的小企鹅。', tags: ['解谜', '闯关', '休闲'], cat: '益智', icon: '🧊', path: 'games/ice-breaker/index.html' },
    { id: 'word-chain', name: '单词接龙', en: 'Word Chain', desc: '用上一个单词的结尾字母接出下一个单词。', tags: ['单词', '接龙', '益智'], cat: '益智', icon: '🔤', path: 'games/word-chain/index.html' },
    { id: 'tap-rush', name: '手速狂潮', en: 'Tap Rush', desc: '30 秒内疯狂点击出现的目标，冲击极限手速。', tags: ['手速', '反应', '限时'], cat: '反应', icon: '👆', path: 'games/tap-rush/index.html' },

    /* ===== 自动新增 2 款第一/第二视角经营大游戏 ===== */
    { id: 'barbershop-sim', name: '理发店大亨', en: 'Barbershop Tycoon', desc: '第二视角亲自走动：取工具、给顾客洗发剪发染发、收银结账，30 天把小理发店做成全城人气造型屋。', tags: ['经营', '模拟', '大游戏', '第二视角'], cat: '经营', icon: '💈', path: 'games/barbershop-sim/index.html', big: true },
    { id: 'pizza-sim', name: '披萨店大亨', en: 'Pizza Shop Tycoon', desc: '第一视角站进厨房：接单、备料、烤制、出餐一步不少，30 天把小披萨店做成全城人气餐厅。', tags: ['经营', '模拟', '大游戏', '第一视角'], cat: '经营', icon: '🍕', path: 'games/pizza-sim/index.html', big: true },

    /* ===== 自动新增 2 款第一/第二视角经营大游戏 ===== */
    { id: 'dental-clinic-sim', name: '牙科诊所大亨', en: 'Dental Clinic Tycoon', desc: '第一视角站进诊室：接诊、取器械、做治疗、收银，30 天把小牙科做成全城信赖的口腔名店。', tags: ['经营', '模拟', '大游戏', '第一视角'], cat: '经营', icon: '🦷', path: 'games/dental-clinic-sim/index.html', big: true },
    { id: 'parcel-sorting-sim', name: '快递分拣中心大亨', en: 'Parcel Sorting Tycoon', desc: '第二视角走进分拣大厅：卸货、扫码、投格口、装车、发车，30 天把小站点做成高效物流枢纽。', tags: ['经营', '模拟', '大游戏', '第二视角'], cat: '经营', icon: '📦', path: 'games/parcel-sorting-sim/index.html', big: true },

    /* ===== 自动新增 2 款第一/第二视角经营大游戏 ===== */
    { id: 'fire-rescue-sim', name: '消防救援队大亨', en: 'Fire Rescue Tycoon', desc: '第一视角亲临火场：接警、装备、出警，端起水枪瞄准火舌、救出被困者，30 天把小消防站做成王牌救援队。', tags: ['经营', '模拟', '大游戏', '第一视角'], cat: '经营', icon: '🚒', path: 'games/fire-rescue-sim/index.html', big: true },
    { id: 'laundry-sim', name: '洗衣店大亨', en: 'Laundry Tycoon', desc: '第二视角走进洗衣店：收衣、洗涤、烘干、熨烫、交付，每件衣物都过你的手，30 天做成全城信赖的洗护名店。', tags: ['经营', '模拟', '大游戏', '第二视角'], cat: '经营', icon: '🧺', path: 'games/laundry-sim/index.html', big: true },

    /* ===== 自动新增 20 款小游戏 + 2 款第一/第二视角经营大游戏（第二批） ===== */
    { id: 'brick-blitz', name: '砖块风暴', en: 'Brick Blitz', desc: '移动挡板反弹小球，清空五层砖块。球别掉下去，连关奖励等你来拿。', tags: ['打砖块', '街机', '经典'], cat: '经典', icon: '🧱', path: 'games/brick-blitz/index.html' },
    { id: 'galaxy-guard', name: '银河守卫', en: 'Galaxy Guard', desc: '驾驶战机左右穿梭，发射炮弹击落来袭敌机。金色敌舰分值翻倍，三条命守住防线。', tags: ['射击', '街机', '反应'], cat: '经典', icon: '🚀', path: 'games/galaxy-guard/index.html' },
    { id: 'bubble-burst', name: '气泡爆破', en: 'Bubble Burst', desc: '泡泡不断上浮，抓准时机戳破它们。连击越高倍率越高，30 秒冲击高分。', tags: ['手速', '连击', '限时'], cat: '反应', icon: '🫧', path: 'games/bubble-burst/index.html' },
    { id: 'star-catcher', name: '摘星达人', en: 'Star Catcher', desc: '移动篮子接住坠落的星星，躲开陨石。连接有加成，三条命撑满 60 秒。', tags: ['接物', '反应', '连击'], cat: '休闲', icon: '⭐', path: 'games/star-catcher/index.html' },
    { id: 'samegame', name: '同色消消消', en: 'Same Game', desc: '点击相连的同色方块成片消除，块数越多得分越高。消到无处可消，看你能拿多少分。', tags: ['消除', '益智', '策略'], cat: '益智', icon: '🧩', path: 'games/samegame/index.html' },
    { id: 'tap-target', name: '精准点靶', en: 'Tap Target', desc: '靶子随机闪现，命中得分、落空扣连击。30 秒考验你的眼力与手速。', tags: ['瞄准', '手速', '限时'], cat: '反应', icon: '🎯', path: 'games/tap-target/index.html' },
    { id: 'color-stroop', name: '色彩干扰', en: 'Color Stroop', desc: '文字说红、字却是蓝？别被词义骗了，点出文字真正的颜色。30 秒挑战大脑。', tags: ['反应', '益智', '限时'], cat: '反应', icon: '🎨', path: 'games/color-stroop/index.html' },
    { id: 'neon-dodge', name: '霓虹闪避', en: 'Neon Dodge', desc: '在霓虹雨中左右闪避落下的障碍，撑得越久分数越高。速度会越来越快。', tags: ['躲避', '反应', '街机'], cat: '反应', icon: '⚡', path: 'games/neon-dodge/index.html' },
    { id: 'volcano-escape', name: '火山逃生', en: 'Volcano Escape', desc: '岩浆不断上涨，踩着平台向上攀爬。跳得越高活得越久，一步踏空就被岩浆吞没。', tags: ['跳跃', '逃脱', '街机'], cat: '经典', icon: '🌋', path: 'games/volcano-escape/index.html' },
    { id: 'high-jump', name: '跳高高手', en: 'High Jump', desc: '看准力量条蓄力起跳，越过不断升高的横杆。三次失误结束，看你能跳多高。', tags: ['时机', '体育', '挑战'], cat: '休闲', icon: '🤸', path: 'games/high-jump/index.html' },
    { id: 'penalty-shoot', name: '点球大战', en: 'Penalty Shoot', desc: '轮流主罚与扑救：选准角度射门，读出对手意图扑出点球，五轮定胜负。', tags: ['体育', '博弈', '对战'], cat: '休闲', icon: '⚽', path: 'games/penalty-shoot/index.html' },
    { id: 'mini-chess', name: '迷你国际象棋', en: 'Mini Chess', desc: '6×6 袖珍棋盘，兵马象车后王俱全。带兵升变，吃子得分，将死对手赢大奖。', tags: ['棋类', '策略', 'AI'], cat: '对战', icon: '♟️', path: 'games/mini-chess/index.html' },
    { id: 'shape-sequence', name: '图形序列', en: 'Shape Sequence', desc: '记住亮起的图形顺序，再依次点出来。每过一关多一个图形，看你能记到几步。', tags: ['记忆', '关卡', '挑战'], cat: '记忆', icon: '🔷', path: 'games/shape-sequence/index.html' },
    { id: 'number-sprint', name: '数字冲刺', en: 'Number Sprint', desc: '乱序数字铺满屏幕，按从小到大依次点完。越快完成分数越高。', tags: ['数字', '手速', '限时'], cat: '数字', icon: '🔢', path: 'games/number-sprint/index.html' },
    { id: 'grid-memory', name: '闪格记忆', en: 'Grid Memory', desc: '4×4 方格依次闪烁，记住顺序再复现。每关多亮一格，挑战你的记忆力。', tags: ['记忆', '关卡', '挑战'], cat: '记忆', icon: '🧠', path: 'games/grid-memory/index.html' },
    { id: 'billiards', name: '台球大师', en: 'Billiards', desc: '俯视台球桌：拖动瞄准、控制力度击球，把彩球打入袋口。三杆一局，进球越多分越高。', tags: ['体育', '瞄准', '物理'], cat: '休闲', icon: '🎱', path: 'games/billiards/index.html' },
    { id: 'claw-machine', name: '娃娃机', en: 'Claw Machine', desc: '第二视角站到娃娃机前：移动爪子、看准时机抓取，60 秒抓到越多毛绒越多分。', tags: ['抓取', '时机', '休闲'], cat: '休闲', icon: '🧸', path: 'games/claw-machine/index.html' },
    { id: 'parking-master', name: '停车大师', en: 'Parking Master', desc: '第二视角倒车入库：控制方向与油门，把车稳稳停进车位，别碰到障碍。三关递进。', tags: ['驾驶', '模拟', '关卡'], cat: '休闲', icon: '🅿️', path: 'games/parking-master/index.html' },
    { id: 'balance-scale', name: '天平称重', en: 'Balance Scale', desc: '用有限砝码配出目标重量，让天平平衡。砝码越少、用时越短，得分越高。', tags: ['益智', '策略', '数字'], cat: '数字', icon: '⚖️', path: 'games/balance-scale/index.html' },
    { id: 'pipe-flow', name: '接水管', en: 'Pipe Flow', desc: '旋转管道，让水流从起点一路通到终点。接口对齐才能接通，步数越少评分越高。', tags: ['解谜', '旋转', '通路'], cat: '益智', icon: '🔧', path: 'games/pipe-flow/index.html' },
    { id: 'sushi-sim', name: '寿司料理店大亨', en: 'Sushi Shop Tycoon', desc: '第一视角站进料理台：接单、捏饭、加料、卷制、上菜、收银一步不少，30 天把小铺做成全城人气寿司店。', tags: ['经营', '模拟', '大游戏', '第一视角'], cat: '经营', icon: '🍣', path: 'games/sushi-sim/index.html', big: true },
    { id: 'pet-grooming-sim', name: '宠物美容院大亨', en: 'Pet Grooming Tycoon', desc: '第二视角走进美容院：接待、洗澡、吹干、剪造型、交付收银，每件萌宠都过你的手，30 天做成全城人气宠物美容院。', tags: ['经营', '模拟', '大游戏', '第二视角'], cat: '经营', icon: '🐩', path: 'games/pet-grooming-sim/index.html', big: true },

    
    
    
    
    
    
    /* ===== 自动新增 20 款小游戏 + 2 款第一/第二视角经营大游戏（第三批） ===== */
    { id: 'plinko', name: '弹珠大乐透', en: 'Plinko', desc: '投放弹珠，看它在钉阵间跳跃落袋。越靠边分值越高，12 颗珠冲击最高分，键盘 A/D 瞄准、空格投放，触屏直接点。', tags: ['物理', '运气', '街机'], cat: '休闲', icon: '🎯', path: 'games/plinko/index.html' },
    { id: 'pop-it', name: '戳戳乐', en: 'Pop It', desc: '4×6 泡泡板限时 30 秒，戳破全部即可通关，连戳有额外奖励。', tags: ['解压', '手速', '限时'], cat: '休闲', icon: '🫧', path: 'games/pop-it/index.html' },
    { id: 'coin-flip', name: '猜硬币', en: 'Coin Flip', desc: '猜正面还是反面，连对倍率一路翻倍，12 轮定胜负。', tags: ['运气', '博弈', '连击'], cat: '休闲', icon: '🪙', path: 'games/coin-flip/index.html' },
    { id: 'baccarat', name: '百家乐', en: 'Baccarat', desc: '庄闲对决，押注庄、闲或和。发牌比点数，20 局内把筹码越滚越多。', tags: ['博弈', '纸牌', '策略'], cat: '休闲', icon: '🃏', path: 'games/baccarat/index.html' },
    { id: 'morse-code', name: '摩尔斯电码', en: 'Morse Code', desc: '听电码、看提示，从四个字母中选出正确答案。10 题限时 60 秒。', tags: ['记忆', '听辨', '益智'], cat: '益智', icon: '📡', path: 'games/morse-code/index.html' },
    { id: 'chimp-test', name: '猩猩记忆', en: 'Chimp Test', desc: '屏幕依次闪现数字，按顺序点出来。关卡越高，数字越长、闪得越快。', tags: ['记忆', '反应', '挑战'], cat: '记忆', icon: '🧠', path: 'games/chimp-test/index.html' },
    { id: 'schulte-grid', name: '舒尔特方格', en: 'Schulte Grid', desc: '5×5 方格按 1 到 25 顺序点完，用时越短得分越高。', tags: ['反应', '眼力', '计时'], cat: '反应', icon: '🔢', path: 'games/schulte-grid/index.html' },
    { id: 'keep-up', name: '顶球挑战', en: 'Keep Up', desc: '左右移动挡板，别让弹跳球落地。接得越多分数越高，三次落地结束。', tags: ['反应', '街机', '解压'], cat: '反应', icon: '🏓', path: 'games/keep-up/index.html' },
    { id: 'slope-run', name: '斜坡狂奔', en: 'Slope Run', desc: '控制小球在斜坡上左右穿梭，躲开障碍、收集金币，跑得越远越好。', tags: ['躲避', '跑酷', '街机'], cat: '经典', icon: '⛷️', path: 'games/slope-run/index.html' },
    { id: 'suika', name: '合成大西瓜', en: 'Suika', desc: '投放水果，相同的碰到一起就会合成更大一级。别让水果堆过警戒线。', tags: ['合成', '物理', '解压'], cat: '休闲', icon: '🍉', path: 'games/suika/index.html' },
    { id: 'nut-bolt', name: '拧螺丝', en: 'Nut & Bolt', desc: '把散落的螺丝拧进同色的螺孔，连对有倍率加成。六关递进。', tags: ['分类', '反应', '益智'], cat: '益智', icon: '🔩', path: 'games/nut-bolt/index.html' },
    { id: 'hitori', name: '消消乐', en: 'Hitori', desc: '点击格子涂黑重复数字，让每行每列都不出现重复。五关逻辑推理。', tags: ['推理', '逻辑', '益智'], cat: '益智', icon: '🔢', path: 'games/hitori/index.html' },
    { id: 'sudoku-6', name: '六宫数独', en: 'Mini Sudoku', desc: '6×6 六宫格数独，每行每列 1-6 不重复。四关挑战。', tags: ['数独', '推理', '数字'], cat: '数字', icon: '🧩', path: 'games/sudoku-6/index.html' },
    { id: 'air-hockey', name: '空气曲棍球', en: 'Air Hockey', desc: '操控球拍把冰球撞进对方球门，进八球获胜。', tags: ['体育', '对战', '反应'], cat: '休闲', icon: '🏒', path: 'games/air-hockey/index.html' },
    { id: 'curling', name: '冰壶挑战', en: 'Curling', desc: '调整角度和力度投出冰壶，撞击靶心得分。八次投掷见真章。', tags: ['体育', '瞄准', '物理'], cat: '休闲', icon: '🥌', path: 'games/curling/index.html' },
    { id: 'long-jump', name: '跳远高手', en: 'Long Jump', desc: '助跑蓄速，看准时机起跳，落点越远越好。六次试跳冲击纪录。', tags: ['体育', '时机', '挑战'], cat: '休闲', icon: '🏃', path: 'games/long-jump/index.html' },
    { id: 'block-blast', name: '方块爆破', en: 'Block Blast', desc: '把方块拖进 8×8 棋盘，填满整行整列即可消除，连锁消除分数翻倍。', tags: ['拼放', '消除', '策略'], cat: '益智', icon: '🧱', path: 'games/block-blast/index.html' },
    { id: 'freecell', name: '空当接龙', en: 'FreeCell', desc: '经典空当接龙：红黑交替、点数递减叠放，把 52 张牌全部送回底座即通关。', tags: ['纸牌', '经典', '策略'], cat: '经典', icon: '🃏', path: 'games/freecell/index.html' },
    { id: 'mahjong-solitaire', name: '麻将连连看', en: 'Mahjong Solitaire', desc: '找出相同牌面的麻将配对消除，五关递进，90 秒限时。', tags: ['消除', '配对', '观察'], cat: '消除', icon: '🀄', path: 'games/mahjong-solitaire/index.html' },
    { id: 'emoji-quiz', name: '表情猜谜', en: 'Emoji Quiz', desc: '看表情组合猜词语，12 道题连对越多分越高。', tags: ['猜谜', '趣味', '文字'], cat: '休闲', icon: '🤔', path: 'games/emoji-quiz/index.html' },
    { id: 'delivery-rider-sim', name: '外卖骑手大亨', en: 'Delivery Rider Tycoon', desc: '第一视角跨上电动车：接单、取餐、导航送达、充电续航，30 天把兼职跑成全城金牌骑手。', tags: ['经营', '模拟', '大游戏', '第一视角'], cat: '经营', icon: '🛵', path: 'games/delivery-rider-sim/index.html', big: true },
    { id: 'phone-repair-sim', name: '手机维修铺大亨', en: 'Phone Repair Tycoon', desc: '第二视角走进维修铺：接待、检测、取配件、维修、收银，30 天把路边小铺做成全城信赖的维修名店。', tags: ['经营', '模拟', '大游戏', '第二视角'], cat: '经营', icon: '📱', path: 'games/phone-repair-sim/index.html', big: true },
    /* ===== 本次自动新增 20 款小游戏 + 2 款第一/第二视角经营大游戏 ===== */
    { id: 'flood-fill', name: '染色扩散', en: 'Flood Fill', desc: '从左上角出发挑选颜色向外扩张，用有限的步数把整张棋盘染成同一种颜色。', tags: ['填色', '策略', '益智'], cat: '益智', icon: '🟦', path: 'games/flood-fill/index.html' },
    { id: 'slingshot', name: '弹弓神射手', en: 'Slingshot', desc: '拖动弹弓蓄力，松手把石子射向靶子。风会影响弹道，命中靶心得高分。', tags: ['瞄准', '物理', '休闲'], cat: '休闲', icon: '🎯', path: 'games/slingshot/index.html' },
    { id: 'parachute', name: '空降救援', en: 'Parachute Rescue', desc: '开着救援车左右移动，接住空降的跳伞员，别让他们落到危险区。', tags: ['接物', '反应', '救援'], cat: '反应', icon: '🪂', path: 'games/parachute/index.html' },
    { id: 'circuit', name: '电路达人', en: 'Circuit Master', desc: '旋转线路方块，把电源和所有灯泡连成通路。每一步都要算好走向。', tags: ['解谜', '旋转', '通路'], cat: '益智', icon: '🔌', path: 'games/circuit/index.html' },
    { id: 'snowball', name: '雪球大战', en: 'Snowball Fight', desc: '左右移动投出雪球，砸中捣乱的企鹅。小心它们也会反击。', tags: ['投掷', '反应', '休闲'], cat: '休闲', icon: '⛄', path: 'games/snowball/index.html' },
    { id: 'bubble-rise', name: '泡泡逃生', en: 'Bubble Escape', desc: '控制泡泡一路上浮，躲开尖刺与障碍，飞得越高分越多。', tags: ['躲避', '上升', '街机'], cat: '经典', icon: '🫧', path: 'games/bubble-rise/index.html' },
    { id: 'color-tunnel', name: '色彩隧道', en: 'Color Tunnel', desc: '切换小球颜色，穿过同色的障碍环。看准下一个环的颜色。', tags: ['反应', '颜色', '魔性'], cat: '反应', icon: '🌀', path: 'games/color-tunnel/index.html' },
    { id: 'cup-stack', name: '猜杯寻球', en: 'Cup Stack', desc: '记住小球藏在哪个杯子里，跟着洗牌的步骤，最后指出正确的杯子。', tags: ['记忆', '观察', '休闲'], cat: '记忆', icon: '🥤', path: 'games/cup-stack/index.html' },
    { id: 'rocket-jump', name: '火箭升空', en: 'Rocket Launch', desc: '按住蓄力点燃火箭，松开升空，躲避障碍飞得越高越好。', tags: ['蓄力', '躲避', '街机'], cat: '经典', icon: '🚀', path: 'games/rocket-jump/index.html' },
    { id: 'bug-catcher', name: '捕虫达人', en: 'Bug Catcher', desc: '挥动网兜捕捉四处乱飞的虫子，连捕有加成，别让它们跑掉。', tags: ['捕捉', '连击', '限时'], cat: '休闲', icon: '🐛', path: 'games/bug-catcher/index.html' },
    { id: 'gem-sweep', name: '宝石扫雷', en: 'Gem Sweep', desc: '根据格子周围的数字推理宝石的位置，把所有宝石挖出来。', tags: ['推理', '扫雷', '益智'], cat: '益智', icon: '💎', path: 'games/gem-sweep/index.html' },
    { id: 'fruit-stack', name: '水果叠叠', en: 'Fruit Stack', desc: '让落下的水果稳稳叠在高塔上，歪太多就会倒塌，越叠越高分越多。', tags: ['堆叠', '平衡', '休闲'], cat: '休闲', icon: '🍓', path: 'games/fruit-stack/index.html' },
    { id: 'ice-fishing', name: '冰钓达人', en: 'Ice Fishing', desc: '在冰面上选点打洞下钩，看准鱼咬钩的时机拉竿，钓起大鱼。', tags: ['时机', '钓鱼', '休闲'], cat: '休闲', icon: '🎣', path: 'games/ice-fishing/index.html' },
    { id: 'train-switch', name: '火车调度', en: 'Train Switch', desc: '切换铁轨道岔，把火车引导到对应颜色的车站，别让它们撞车。', tags: ['调度', '反应', '策略'], cat: '休闲', icon: '🚂', path: 'games/train-switch/index.html' },
    { id: 'paint-ball', name: '彩球涂鸦', en: 'Paint Ball', desc: '发射彩色颜料球，把目标区域涂满指定颜色，涂得越准分越高。', tags: ['射击', '涂色', '休闲'], cat: '休闲', icon: '🎨', path: 'games/paint-ball/index.html' },
    { id: 'shadow-jump', name: '暗影跳跃', en: 'Shadow Jump', desc: '在平台间跳跃向上冲刺，踩稳每一块石板，别掉进深渊。', tags: ['跳跃', '平台', '街机'], cat: '经典', icon: '🌑', path: 'games/shadow-jump/index.html' },
    { id: 'star-guard', name: '星星守卫', en: 'Star Guard', desc: '拦截想偷走星星的怪物，站在星星前把它们全部挡下来。', tags: ['防守', '反应', '街机'], cat: '反应', icon: '⭐', path: 'games/star-guard/index.html' },
    { id: 'number-climb', name: '数字攀登', en: 'Number Climb', desc: '按从小到大的顺序依次踩上数字台阶，越快越高分。', tags: ['数字', '顺序', '限时'], cat: '数字', icon: '🔢', path: 'games/number-climb/index.html' },
    { id: 'tile-flip', name: '翻砖消消', en: 'Tile Flip', desc: '翻开两块相同的图案即可消除，用最少的步数清空所有砖块。', tags: ['记忆', '配对', '消除'], cat: '记忆', icon: '🔲', path: 'games/tile-flip/index.html' },
    { id: 'wave-surfer', name: '冲浪达人', en: 'Wave Surfer', desc: '驾驶冲浪板在海面上飞驰，跳过海浪与障碍，冲得越远越好。', tags: ['跑酷', '躲避', '街机'], cat: '经典', icon: '🏄', path: 'games/wave-surfer/index.html' },
    { id: 'photo-studio-sim', name: '摄影工作室大亨', en: 'Photo Studio Tycoon', desc: '第一视角走进影棚：布景、打光、对焦、按下快门、修图交付，30 天把小工作室做成全城网红影楼。', tags: ['经营', '模拟', '大游戏', '第一视角'], cat: '经营', icon: '📸', path: 'games/photo-studio-sim/index.html', big: true },
    { id: 'tailor-sim', name: '裁缝铺大亨', en: 'Tailor Tycoon', desc: '第二视角经营裁缝铺：量体、选料、裁剪、缝纫、试衣、收银，30 天把小铺做成全城高定名店。', tags: ['经营', '模拟', '大游戏', '第二视角'], cat: '经营', icon: '🧵', path: 'games/tailor-sim/index.html', big: true },

    /* ===== 自动新增 20 款小游戏 + 2 款第一视角经营大游戏（第四批） ===== */
    { id: 'typing-rush2', name: '极速盲打', en: 'Typing Blitz', desc: '字母从上方掉落，敲对键就消除，连击越高分数越猛，90 秒挑战极限手速。', tags: ['手速', '打字', '限时'], cat: '休闲', icon: '⌨️', path: 'games/typing-rush2/index.html' },
    { id: 'color-graph', name: '颜色领地', en: 'Color Realm', desc: '点击两种颜色让它们连成一片，用最少的连线次数把整张棋盘统一。', tags: ['颜色', '策略', '益智'], cat: '益智', icon: '🎨', path: 'games/color-graph/index.html' },
    { id: 'kakuro-lite', name: '数谜入门', en: 'Kakuro Lite', desc: '根据行列的数字提示填格子，让每段数字之和恰好等于线索。', tags: ['数字', '推理', '益智'], cat: '数字', icon: '🔢', path: 'games/kakuro-lite/index.html' },
    { id: 'memory-cards2', name: '翻牌记忆', en: 'Memory Match', desc: '翻开两张卡片找相同图案，用最少步数和时间完成全部配对。', tags: ['记忆', '配对', '休闲'], cat: '记忆', icon: '🃏', path: 'games/memory-cards2/index.html' },
    { id: 'jump-bridge', name: '过河搭桥', en: 'Bridge Jump', desc: '踩着漂浮的木板过河，木板会下沉，跳得越远分数越高。', tags: ['敏捷', '跳跃', '街机'], cat: '反应', icon: '🌉', path: 'games/jump-bridge/index.html' },
    { id: 'bubble-shooter2', name: '彩泡射击', en: 'Bubble Pop Shot', desc: '瞄准并发射彩泡，三个同色相连即可消除，别让泡泡压到底线。', tags: ['消除', '泡泡', '策略'], cat: '消除', icon: '🫧', path: 'games/bubble-shooter2/index.html' },
    { id: 'number-rush2', name: '数字速点', en: 'Number Dash', desc: '乱序数字铺满屏幕，按从小到大依次点完，越快分数越高。', tags: ['数字', '反应', '限时'], cat: '数字', icon: '🔟', path: 'games/number-rush2/index.html' },
    { id: 'laser-maze', name: '激光迷宫', en: 'Laser Maze', desc: '操控光点穿过旋转的激光束，触碰即失败，看你能闯到第几关。', tags: ['躲避', '反应', '闯关'], cat: '反应', icon: '⚡', path: 'games/laser-maze/index.html' },
    { id: 'fruit-slice2', name: '水果连切', en: 'Fruit Slice', desc: '滑动切开飞起的水果，连切加分，千万别切到炸弹。', tags: ['切割', '反应', '连击'], cat: '反应', icon: '🍉', path: 'games/fruit-slice2/index.html' },
    { id: 'tile-merge', name: '方块合成', en: 'Tile Merge', desc: '拖动方块到棋盘，相同的相邻自动合并，冲出更大的方块。', tags: ['合成', '益智', '策略'], cat: '益智', icon: '🧩', path: 'games/tile-merge/index.html' },
    { id: 'reaction-race', name: '反应赛跑', en: 'Reaction Race', desc: '绿灯亮起立刻起跑，抢在对手前冲线，抢跑要罚时。', tags: ['反应', '手速', '对决'], cat: '反应', icon: '🏃', path: 'games/reaction-race/index.html' },
    { id: 'shape-lock2', name: '图形解锁', en: 'Shape Unlock', desc: '记住图形亮起的顺序再依次点出，每关多一个，挑战你的记忆。', tags: ['记忆', '关卡', '挑战'], cat: '记忆', icon: '🔷', path: 'games/shape-lock2/index.html' },
    { id: 'balloon-lift', name: '气球升空', en: 'Balloon Lift', desc: '控制气球穿过缝隙一路上升，收集金币，躲开尖刺云。', tags: ['躲避', '上升', '街机'], cat: '经典', icon: '🎈', path: 'games/balloon-lift/index.html' },
    { id: 'sort-by-color', name: '颜色分拣', en: 'Color Sort', desc: '把落下的彩色球投进对应颜色的桶里，投错扣分。', tags: ['分类', '反应', '休闲'], cat: '休闲', icon: '🧺', path: 'games/sort-by-color/index.html' },
    { id: 'mine-sweep2', name: '宝石矿洞', en: 'Gem Mine', desc: '根据周围数字推理宝石位置，把所有宝石挖出来，别踩到空坑。', tags: ['推理', '扫雷', '益智'], cat: '益智', icon: '💎', path: 'games/mine-sweep2/index.html' },
    { id: 'stack-cup', name: '叠杯挑战', en: 'Cup Stack', desc: '把落下的杯子精准叠到前一只上，错位就倒，追求最高塔。', tags: ['堆叠', '精准', '休闲'], cat: '休闲', icon: '🥤', path: 'games/stack-cup/index.html' },
    { id: 'whack-shape', name: '敲图形', en: 'Shape Whack', desc: '地鼠洞里冒出不同图形，按提示敲对应的那个，连击加分。', tags: ['反应', '手速', '连击'], cat: '反应', icon: '🔨', path: 'games/whack-shape/index.html' },
    { id: 'dice-roll', name: '骰子对对碰', en: 'Dice Match', desc: '翻开两颗骰子比点数，猜大小赢筹码，连胜有翻倍奖励。', tags: ['骰子', '博弈', '休闲'], cat: '休闲', icon: '🎲', path: 'games/dice-roll/index.html' },
    { id: 'frog-hop2', name: '青蛙过河', en: 'Frog Hop', desc: '三步一跳穿过车流与河流，安全到达对岸得分，闯关越多越难。', tags: ['街机', '跳跃', '闯关'], cat: '经典', icon: '🐸', path: 'games/frog-hop2/index.html' },
    { id: 'circuit-connect2', name: '电路连接', en: 'Circuit Link', desc: '旋转线路块，把电源和所有灯泡连成通路，步骤越少评分越高。', tags: ['解谜', '旋转', '通路'], cat: '益智', icon: '🔌', path: 'games/circuit-connect2/index.html' },
    { id: 'vet-clinic-sim', name: '宠物医院大亨', en: 'Vet Clinic Tycoon', desc: '第一视角站进诊室：接诊、体检、诊断、治疗、喂药、收银，30 天把小诊所做成全城信赖的宠物医院。', tags: ['经营', '模拟', '大游戏', '第一视角'], cat: '经营', icon: '🐾', path: 'games/vet-clinic-sim/index.html', big: true },
    { id: 'bike-shop-sim', name: '自行车店大亨', en: 'Bike Shop Tycoon', desc: '第一视角走进车行：接车、检修、换件、组装、调试、交车收银，30 天把小车铺做成全城骑友信赖的名店。', tags: ['经营', '模拟', '大游戏', '第一视角'], cat: '经营', icon: '🚲', path: 'games/bike-shop-sim/index.html', big: true },

    /* ===== 自动新增 20 款小游戏 + 2 款第一/第二视角经营大游戏（第五批） ===== */
    { id: 'lava-tiles', name: '岩浆地砖', en: 'Lava Tiles', desc: '脚下的地砖会不断塌陷成岩浆！用方向键或点击跳到相邻的安全砖上，撑得越久、踩得越多分越高。', tags: ['反应', '逃生', '街机'], cat: '反应', icon: '🌋', path: 'games/lava-tiles/index.html' },
    { id: 'arrow-escape', name: '箭头迷阵', en: 'Arrow Escape', desc: '只能顺着脚下的箭头方向前进！旋转箭头规划路线，收集星星到达终点。', tags: ['解谜', '路线', '益智'], cat: '益智', icon: '➡️', path: 'games/arrow-escape/index.html' },
    { id: 'ring-toss', name: '套圈达人', en: 'Ring Toss', desc: '左右移动瞄准，投出套圈圈住移动的瓶子。套中越多分越高，连中有额外奖励。', tags: ['瞄准', '时机', '连击'], cat: '休闲', icon: '🎯', path: 'games/ring-toss/index.html' },
    { id: 'pixel-painter', name: '像素画师', en: 'Pixel Painter', desc: '按目标图案给像素格涂上对应颜色，涂对得分、涂错扣分，看谁还原得又快又准。', tags: ['涂色', '记忆', '休闲'], cat: '休闲', icon: '🎨', path: 'games/pixel-painter/index.html' },
    { id: 'bubble-grid', name: '泡泡矩阵', en: 'Bubble Grid', desc: '点击相连的同色泡泡成片消除，一次消得越多分越高，清空整个矩阵。', tags: ['消除', '连击', '益智'], cat: '消除', icon: '🫧', path: 'games/bubble-grid/index.html' },
    { id: 'coin-rush', name: '金币狂潮', en: 'Coin Rush', desc: '左右移动接住掉落的金币，避开炸药包。接得越多分越高，三条命撑满 60 秒。', tags: ['接物', '反应', '限时'], cat: '反应', icon: '🪙', path: 'games/coin-rush/index.html' },
    { id: 'dodge-rain', name: '雨滴闪避', en: 'Dodge Rain', desc: '左右闪避不断落下的雨滴与冰雹，撑得越久分越高，速度会越来越快。', tags: ['躲避', '反应', '街机'], cat: '反应', icon: '🌧️', path: 'games/dodge-rain/index.html' },
    { id: 'ice-slide', name: '冰面滑行', en: 'Ice Slide', desc: '在冰面上滑行，一旦出发就要撞到障碍才停。规划路线滑到金色终点。', tags: ['解谜', '滑行', '关卡'], cat: '益智', icon: '⛸️', path: 'games/ice-slide/index.html' },
    { id: 'star-ladder', name: '摘星天梯', en: 'Star Ladder', desc: '左右移动踩着平台向上跳，收集星星。跳得越高、摘得越多分越高。', tags: ['跳跃', '收集', '街机'], cat: '经典', icon: '⭐', path: 'games/star-ladder/index.html' },
    { id: 'meteor-dodge', name: '陨石闪避', en: 'Meteor Dodge', desc: '驾驶飞船在陨石带中穿梭，上下左右闪避来袭陨石，撑得越久分越高。', tags: ['躲避', '射击', '街机'], cat: '经典', icon: '🛸', path: 'games/meteor-dodge/index.html' },
    { id: 'word-tap', name: '单词速点', en: 'Word Tap', desc: '按提示单词的顺序，快速点出字母。全部点对得分，限时挑战你的眼力。', tags: ['单词', '反应', '限时'], cat: '益智', icon: '🔤', path: 'games/word-tap/index.html' },
    { id: 'torch-run', name: '火炬狂奔', en: 'Torch Run', desc: '在黑暗中左右奔跑收集火把维持光明，火把燃尽前继续冲刺，收集越多分越高。', tags: ['反应', '收集', '街机'], cat: '反应', icon: '🔥', path: 'games/torch-run/index.html' },
    { id: 'color-tower', name: '色彩叠塔', en: 'Color Tower', desc: '让落下的色块叠成高塔，相邻同色三个即可消除。消得越多、叠得越高分越高。', tags: ['消除', '堆叠', '策略'], cat: '益智', icon: '🧱', path: 'games/color-tower/index.html' },
    { id: 'bomb-defuse', name: '拆弹专家', en: 'Bomb Defuse', desc: '按屏幕提示的颜色顺序依次剪断线缆，剪错或超时即引爆。考验记忆与手感。', tags: ['记忆', '限时', '挑战'], cat: '记忆', icon: '💣', path: 'games/bomb-defuse/index.html' },
    { id: 'hopper', name: '精准跳格', en: 'Hopper', desc: '按住蓄力松开起跳，稳稳落在目标格上。落点越准分越高，连续命中还有奖励。', tags: ['时机', '跳跃', '精准'], cat: '休闲', icon: '🦘', path: 'games/hopper/index.html' },
    { id: 'diamond-dash', name: '钻石快跑', en: 'Diamond Dash', desc: '三车道无限狂奔，切换车道收集钻石、躲开障碍，跑得越远分越高。', tags: ['跑酷', '躲避', '街机'], cat: '经典', icon: '💎', path: 'games/diamond-dash/index.html' },
    { id: 'paddle-hero', name: '挡板英雄', en: 'Paddle Hero', desc: '移动挡板反弹小球击碎上方砖块，别让球掉落。清空砖块过关。', tags: ['弹球', '打砖块', '关卡'], cat: '经典', icon: '🏓', path: 'games/paddle-hero/index.html' },
    { id: 'penguin-slide', name: '企鹅滑行', en: 'Penguin Slide', desc: '操纵企鹅左右滑行躲避冰山，收集沿途的鱼。撞上冰山就结束。', tags: ['躲避', '收集', '街机'], cat: '经典', icon: '🐧', path: 'games/penguin-slide/index.html' },
    { id: 'grid-runner', name: '方格快跑', en: 'Grid Runner', desc: '在网格中躲避追击的危险方块，收集能量块。撑得越久分越高。', tags: ['躲避', '网格', '街机'], cat: '反应', icon: '🏃', path: 'games/grid-runner/index.html' },
    { id: 'target-tap', name: '靶心速点', en: 'Target Tap', desc: '靶心随机闪现，命中得分、落空断连击。30 秒冲击最高连击与分数。', tags: ['瞄准', '手速', '连击'], cat: '反应', icon: '🎯', path: 'games/target-tap/index.html' },
    { id: 'optician-sim', name: '眼镜店大亨', en: 'Optician Tycoon', desc: '第一视角站进眼镜店：验光、选镜框、配镜片、加工、交付收银，30 天把小店做成全城信赖的配镜名店。', tags: ['经营', '模拟', '大游戏', '第一视角'], cat: '经营', icon: '👓', path: 'games/optician-sim/index.html', big: true },
    { id: 'icecream-sim', name: '冰淇淋店大亨', en: 'Ice Cream Tycoon', desc: '第二视角走进冰淇淋店：接单、挖球、加配料、装杯、交付收银，30 天把街角小铺做成全城人气甜品店。', tags: ['经营', '模拟', '大游戏', '第二视角'], cat: '经营', icon: '🍦', path: 'games/icecream-sim/index.html', big: true },

    /* ===== 自动新增 20 款小游戏 + 2 款第一视角经营大游戏（第六批） ===== */
    { id: 'hex-fall', name: '六角坠落', en: 'Hex Fall', desc: '六边形棋盘上落下彩珠，三个同色相连即消除。合理规划落点，别让棋盘堆满。', tags: ['六边形', '消除', '策略'], cat: '消除', icon: '⬡', path: 'games/hex-fall/index.html' },
    { id: 'orbit-defense', name: '轨道防御', en: 'Orbit Defense', desc: '驾驶环形炮台绕星球旋转，瞄准并击落逼近的陨石，守住核心能量。', tags: ['射击', '轨道', '反应'], cat: '经典', icon: '🛰️', path: 'games/orbit-defense/index.html' },
    { id: 'color-bridge', name: '彩虹桥', en: 'Color Bridge', desc: '看准顺序铺出彩色桥段，同色相接才能通行，把小人送过河对岸。', tags: ['颜色', '排序', '益智'], cat: '益智', icon: '🌈', path: 'games/color-bridge/index.html' },
    { id: 'frost-jump', name: '冰霜跳跃', en: 'Frost Jump', desc: '在湿滑的冰台上向上跳跃，落脚会打滑，稳住重心跳得越高越好。', tags: ['跳跃', '物理', '街机'], cat: '经典', icon: '❄️', path: 'games/frost-jump/index.html' },
    { id: 'dice-path', name: '骰子探路', en: 'Dice Path', desc: '掷骰子决定步数，在棋盘上收集金币与星星，规划路线冲向终点。', tags: ['骰子', '策略', '棋盘'], cat: '休闲', icon: '🎲', path: 'games/dice-path/index.html' },
    { id: 'word-wheel', name: '字母转盘', en: 'Word Wheel', desc: '转动字母转盘，用有限的字母拼出更多英文单词，词汇量决定分数。', tags: ['单词', '益智', '转盘'], cat: '益智', icon: '🔤', path: 'games/word-wheel/index.html' },
    { id: 'star-merge', name: '星辰合成', en: 'Star Merge', desc: '合并相同等级的星星，一路合成出闪亮的超新星，别让棋盘塞满。', tags: ['合成', '策略', '数字'], cat: '数字', icon: '⭐', path: 'games/star-merge/index.html' },
    { id: 'rocket-rush', name: '火箭突进', en: 'Rocket Rush', desc: '驾驶火箭穿过重重窄缝，左右微调航线，撞上岩壁就爆炸。', tags: ['躲避', '飞行', '反应'], cat: '反应', icon: '🚀', path: 'games/rocket-rush/index.html' },
    { id: 'bug-blast', name: '灭虫行动', en: 'Bug Blast', desc: '害虫四处乱窜，限时内点击拍扁它们，连拍有加成，别漏网。', tags: ['手速', '连击', '限时'], cat: '反应', icon: '🐛', path: 'games/bug-blast/index.html' },
    { id: 'coin-climb', name: '金币攀登', en: 'Coin Climb', desc: '在阶梯间跳跃向上，沿途收集金币，踩空就跌落，爬得越高分越多。', tags: ['跳跃', '收集', '街机'], cat: '经典', icon: '🪙', path: 'games/coin-climb/index.html' },
    { id: 'meteor-miner', name: '陨石矿工', en: 'Meteor Miner', desc: '摆动钩爪抓取飘落的陨石矿石，抓金块得分、躲开不稳定的炸裂石。', tags: ['抓取', '时机', '街机'], cat: '经典', icon: '⛏️', path: 'games/meteor-miner/index.html' },
    { id: 'balance-drop', name: '平衡投放', en: 'Balance Drop', desc: '把落下的砝码投到天平两侧，保持两端平衡不倾覆，投得越多分越高。', tags: ['平衡', '策略', '物理'], cat: '益智', icon: '⚖️', path: 'games/balance-drop/index.html' },
    { id: 'tunnel-run', name: '隧道穿梭', en: 'Tunnel Run', desc: '操控飞船穿过不断移动的隧道缝隙，越飞越快，看你能撑多久。', tags: ['躲避', '飞行', '街机'], cat: '反应', icon: '🛸', path: 'games/tunnel-run/index.html' },
    { id: 'bee-hive', name: '蜜蜂采蜜', en: 'Bee Hive', desc: '操纵小蜜蜂在花丛间穿梭采蜜，避开马蜂，把花蜜一趟趟运回蜂巢。', tags: ['收集', '躲避', '休闲'], cat: '休闲', icon: '🐝', path: 'games/bee-hive/index.html' },
    { id: 'lava-jump', name: '熔岩跳台', en: 'Lava Jump', desc: '脚下熔岩不断上涨，踩着浮台向上跳，一步踏空就被吞没。', tags: ['跳跃', '逃生', '街机'], cat: '经典', icon: '🌋', path: 'games/lava-jump/index.html' },
    { id: 'pulse-tap', name: '节奏脉冲', en: 'Pulse Tap', desc: '光环收缩到靶心的瞬间点击，越准连击越高，跟着节拍冲击高分。', tags: ['节奏', '时机', '连击'], cat: '反应', icon: '💓', path: 'games/pulse-tap/index.html' },
    { id: 'grid-flip', name: '翻格迷阵', en: 'Grid Flip', desc: '点击格子会翻转它和相邻的格子，把整片棋盘翻成同一面即可过关。', tags: ['翻转', '推理', '关卡'], cat: '益智', icon: '🔲', path: 'games/grid-flip/index.html' },
    { id: 'arrow-dash', name: '箭头疾走', en: 'Arrow Dash', desc: '只能沿箭头方向前进，切换箭头规划路线，收集星星抵达终点。', tags: ['路线', '解谜', '关卡'], cat: '益智', icon: '➡️', path: 'games/arrow-dash/index.html' },
    { id: 'bubble-trap', name: '气泡陷阱', en: 'Bubble Trap', desc: '戳破上浮的气球拿分，黑色炸弹气球千万别碰，连戳有倍率奖励。', tags: ['手速', '连击', '限时'], cat: '休闲', icon: '🫧', path: 'games/bubble-trap/index.html' },
    { id: 'shot-gallery', name: '射击训练场', en: 'Shot Gallery', desc: '靶子随机弹出，举枪瞄准射击，命中靶心高分、误伤平民扣分。', tags: ['射击', '瞄准', '限时'], cat: '反应', icon: '🎯', path: 'games/shot-gallery/index.html' },
    { id: 'brewery-sim', name: '精酿啤酒厂大亨', en: 'Brewery Tycoon', desc: '第一视角走进酿造车间：取麦芽、糖化、煮沸、加酒花、发酵、灌装、贴标、交付，30 天把小作坊做成全城精酿名厂。', tags: ['经营', '模拟', '大游戏', '第一视角'], cat: '经营', icon: '🍺', path: 'games/brewery-sim/index.html', big: true },
    { id: 'nail-salon-sim', name: '美甲沙龙大亨', en: 'Nail Salon Tycoon', desc: '第一视角站进美甲台：接待、修形、打磨、上色、烤灯、装饰、收银，30 天把小摊位做成全城网红沙龙。', tags: ['经营', '模拟', '大游戏', '第一视角'], cat: '经营', icon: '💅', path: 'games/nail-salon-sim/index.html', big: true },



    /* ===== 自动新增 20 款小游戏 + 2 款第一/第二视角经营大游戏（第七批） ===== */
    { id: 'idiom-quiz', name: '成语小达人', en: 'Idiom Quiz', desc: '看释义猜成语，四选一。答对越多连击越高，十题见真章。', tags: ['成语', '问答', '连击'], cat: '益智', icon: '🏮', path: 'games/idiom-quiz/index.html' },
    { id: 'flag-quiz', name: '环球国旗', en: 'Flag Quiz', desc: '看国旗猜国家，四选一。十五道题环游世界，考验你的地理眼力。', tags: ['地理', '问答', '国旗'], cat: '益智', icon: '🚩', path: 'games/flag-quiz/index.html' },
    { id: 'science-quiz', name: '科学探秘', en: 'Science Quiz', desc: '物理、化学、天文、生物，十二道科学常识题轮番来袭。', tags: ['科学', '问答', '常识'], cat: '益智', icon: '🔬', path: 'games/science-quiz/index.html' },
    { id: 'math-equation', name: '算式填空', en: 'Equation Fill', desc: '补全算式中的空缺数字，越快越准分越高，限时 60 秒。', tags: ['数学', '速算', '限时'], cat: '数字', icon: '➗', path: 'games/math-equation/index.html' },
    { id: 'color-snap', name: '色彩速配', en: 'Color Snap', desc: '屏幕闪出目标色名，抢在时限内点中对应色块，连击有加成。', tags: ['颜色', '反应', '连击'], cat: '反应', icon: '🎨', path: 'games/color-snap/index.html' },
    { id: 'emoji-hunt', name: '表情寻宝', en: 'Emoji Hunt', desc: '在一堆表情里快速找出指定目标，眼力与速度的双重考验。', tags: ['观察', '找茬', '限时'], cat: '反应', icon: '🔍', path: 'games/emoji-hunt/index.html' },
    { id: 'neon-tap', name: '霓虹连击', en: 'Neon Tap', desc: '霓虹方块随机闪现，点中得分、漏点断连，30 秒冲击高分。', tags: ['手速', '连击', '限时'], cat: '反应', icon: '⚡', path: 'games/neon-tap/index.html' },
    { id: 'quick-tap', name: '极速拍打', en: 'Quick Tap', desc: '30 秒极限手速：疯狂点击屏幕中央的能量核，冲击你的手速纪录。', tags: ['手速', '反应', '限时'], cat: '反应', icon: '👆', path: 'games/quick-tap/index.html' },
    { id: 'bubble-tap', name: '气泡连拍', en: 'Bubble Tap', desc: '气泡不断上浮，戳破得分、连拍有倍率，黑色炸弹气泡千万别碰。', tags: ['手速', '连击', '反应'], cat: '反应', icon: '🫧', path: 'games/bubble-tap/index.html' },
    { id: 'ball-catch', name: '接球达人', en: 'Ball Catch', desc: '左右移动挡板接住弹球，漏接扣命。速度会越来越快。', tags: ['接物', '反应', '街机'], cat: '反应', icon: '🏀', path: 'games/ball-catch/index.html' },
    { id: 'star-drop', name: '流星接接接', en: 'Star Drop', desc: '移动篮子接住坠落的星星，躲开炸弹，连接有加成。', tags: ['接物', '连击', '反应'], cat: '反应', icon: '⭐', path: 'games/star-drop/index.html' },
    { id: 'meteor-fall', name: '陨石雨', en: 'Meteor Fall', desc: '驾驶飞船左右躲闪陨石雨，撑得越久分越高，三命挑战。', tags: ['躲避', '街机', '反应'], cat: '经典', icon: '☄️', path: 'games/meteor-fall/index.html' },
    { id: 'fish-catch', name: '捕鱼达人', en: 'Fish Catch', desc: '移动渔网捞起游鱼，别捞到水母。金币鱼分值翻倍。', tags: ['接物', '反应', '街机'], cat: '休闲', icon: '🐟', path: 'games/fish-catch/index.html' },
    { id: 'cloud-jump', name: '云朵跳跃', en: 'Cloud Jump', desc: '踩着云朵一路向上跳，落脚要稳，掉下去就结束。', tags: ['跳跃', '街机', '反应'], cat: '经典', icon: '☁️', path: 'games/cloud-jump/index.html' },
    { id: 'barrier-run', name: '跨栏飞奔', en: 'Barrier Run', desc: '一路狂奔跨过障碍，空格起跳，跑得越远分越高。', tags: ['跑酷', '躲避', '街机'], cat: '经典', icon: '🏃', path: 'games/barrier-run/index.html' },
    { id: 'color-order', name: '颜色排序', en: 'Color Order', desc: '记住颜色闪烁顺序，再依次点出来。每关多一格，挑战记忆力。', tags: ['记忆', '顺序', '关卡'], cat: '记忆', icon: '🎨', path: 'games/color-order/index.html' },
    { id: 'shape-pair', name: '图形配对', en: 'Shape Pair', desc: '翻开卡片找出相同图形，用最少步数完成全部配对。', tags: ['记忆', '配对', '休闲'], cat: '记忆', icon: '🔷', path: 'games/shape-pair/index.html' },
    { id: 'number-link', name: '数字连线', en: 'Number Link', desc: '按从小到大的顺序依次点完所有数字，越快分数越高。', tags: ['数字', '反应', '限时'], cat: '数字', icon: '🔢', path: 'games/number-link/index.html' },
    { id: 'tile-turn', name: '翻转方块', en: 'Tile Turn', desc: '点击方块会翻转它和相邻方块，把整片棋盘翻成同色即可过关。', tags: ['益智', '翻转', '关卡'], cat: '益智', icon: '🔲', path: 'games/tile-turn/index.html' },
    { id: 'path-find', name: '寻路达人', en: 'Path Find', desc: '用方向键控制小人穿过迷宫，收集星星抵达出口，别撞墙。', tags: ['迷宫', '探索', '闯关'], cat: '益智', icon: '🧭', path: 'games/path-find/index.html' },
    { id: 'bookstore-sim', name: '书店大亨', en: 'Bookstore Tycoon', desc: '第二视角走进书店：接客、登记、找书、收银、理货，30 天把小书摊做成全城闻名的书房。', tags: ['经营', '模拟', '大游戏', '第二视角'], cat: '经营', icon: '📚', path: 'games/bookstore-sim/index.html', big: true },
    { id: 'jewelry-sim', name: '珠宝店大亨', en: 'Jewelry Tycoon', desc: '第一视角站进珠宝店：接客、鉴定、选宝石、镶嵌、交付，30 天把小铺做成全城信赖的名店。', tags: ['经营', '模拟', '大游戏', '第一视角'], cat: '经营', icon: '💎', path: 'games/jewelry-sim/index.html', big: true },
  ];

  global.YG_GAMES = G;
  global.YG_GAME_MAP = (function () { var m = {}; G.forEach(function (g) { m[g.id] = g; }); return m; })();
})(window);
