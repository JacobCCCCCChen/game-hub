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
    }
  ]
};
