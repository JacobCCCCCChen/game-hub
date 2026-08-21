/**
 * games-config.js — 游戏聚合站点的唯一管理入口
 *
 * 新增游戏：将游戏 HTML 放入 games/ 目录，然后在下方 games 数组中添加一条配置
 * 删除游戏：删除下方对应的配置项（可选删除 games/ 下的 HTML 文件）
 * 修改游戏：直接编辑 games/ 目录下对应的游戏 HTML 文件
 *
 * 首页会自动读取此配置并渲染卡片，支持搜索与标签筛选。
 */
const GAMES_CONFIG = {
  games: [
    {
      id: "2048",
      title: "2048",
      description: "合并数字，挑战2048！经典数字益智游戏",
      path: "games/2048.html",
      icon: "🔢",
      tags: ["益智", "数字"],
      difficulty: "简单",
      addedDate: "2026-08-21"
    },
    {
      id: "snake",
      title: "贪吃蛇",
      description: "经典贪吃蛇游戏，吃食物变长，挑战最高分",
      path: "games/snake.html",
      icon: "🐍",
      tags: ["经典", "休闲"],
      difficulty: "简单",
      addedDate: "2026-08-21"
    },
    {
      id: "moumou_battle",
      title: "牟牟牛大战牟牟狗",
      description: "丢屎小游戏",
      path: "games/moumou_battle.html",
      icon: "💩",
      tags: ["经典", "休闲"],
      difficulty: "简单",
      addedDate: "2026-08-21"
    },
    {
      id: "tetris",
      title: "俄罗斯方块",
      description: "经典堆叠小游戏",
      path: "games/tetris.html",
      icon: "🧱",
      tags: ["经典", "休闲"],
      difficulty: "简单",
      addedDate: "2026-08-21"
    },
    {
      id: "whack",
      title: "打地鼠",
      description: "快速反应，敲打冒出来的地鼠",
      path: "games/whack.html",
      icon: "🔨",
      tags: ["休闲", "反应"],
      difficulty: "简单",
      addedDate: "2026-08-21"
    },
    {
      id: "breakout",
      title: "弹球打砖块",
      description: "控制挡板反弹球，打碎所有砖块",
      path: "games/breakout.html",
      icon: "🧱",
      tags: ["经典", "休闲"],
      difficulty: "简单",
      addedDate: "2026-08-21"
    },
    {
      id: "shooter",
      title: "飞机大战",
      description: "操控战机射击敌机，躲避子弹",
      path: "games/shooter.html",
      icon: "✈️",
      tags: ["动作", "射击"],
      difficulty: "中等",
      addedDate: "2026-08-21"
    },
    {
      id: "catch",
      title: "接水果",
      description: "移动篮子接住掉落的水果",
      path: "games/catch.html",
      icon: "🧺",
      tags: ["休闲", "反应"],
      difficulty: "简单",
      addedDate: "2026-08-21"
    },
    {
      id: "minesweeper",
      title: "扫雷",
      description: "经典 Windows 扫雷，标旗推理排雷",
      path: "games/minesweeper.html",
      icon: "💣",
      tags: ["益智", "经典"],
      difficulty: "中等",
      addedDate: "2026-08-21"
    },
    {
      id: "memory",
      title: "记忆翻牌",
      description: "翻开卡牌，找出相同图案的对子",
      path: "games/memory.html",
      icon: "🃏",
      tags: ["益智", "记忆"],
      difficulty: "简单",
      addedDate: "2026-08-21"
    },
    {
      id: "gomoku",
      title: "五子棋",
      description: "黑白对弈，五子连珠获胜",
      path: "games/gomoku.html",
      icon: "⚫",
      tags: ["棋牌", "策略"],
      difficulty: "中等",
      addedDate: "2026-08-21"
    },
    {
      id: "flappy",
      title: "Flappy 小鸟",
      description: "点击屏幕让小鸟穿过管道缝隙",
      path: "games/flappy.html",
      icon: "🐦",
      tags: ["休闲", "反应"],
      difficulty: "中等",
      addedDate: "2026-08-21"
    },
    {
      id: "bubble_burst",
      title: "同色消消消",
      description: "刺破连续同色小气球",
      path: "games/bubble_burst.html",
      icon: "🎈",
      tags: ["休闲"],
      difficulty: "中等",
      addedDate: "2026-08-21"
    }
  ]
};
