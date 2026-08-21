# 🎮 游戏乐园

一个纯静态的游戏聚合 Web 站点，无需后端、无需登录，开箱即用。

## 项目简介

游戏乐园是一个轻量级的游戏聚合站点，采用纯 HTML / CSS / JS 实现，不依赖任何外部 CDN 或框架。通过**配置驱动**的方式管理游戏，新增、删除、修改游戏都极为便捷。

### 核心特性

- **纯静态**：无服务器、无数据库，直接用浏览器打开即可运行
- **零依赖**：不引入任何外部 CDN 或 npm 包，完全离线可用
- **配置驱动**：所有游戏通过 `js/games-config.js` 一个文件管理
- **响应式**：适配手机、平板、桌面各种屏幕
- **搜索与筛选**：支持按名称搜索、按标签多选筛选
- **模态框加载**：点击卡片在模态框内通过 iframe 加载游戏，无需跳转页面

## 目录结构

```
/
├── index.html              # 游戏中心首页
├── css/
│   └── style.css           # 全局样式
├── js/
│   ├── games-config.js     # 游戏配置文件（核心管理入口）
│   └── app.js              # 首页逻辑（读取配置、渲染卡片、搜索筛选）
├── games/
│   ├── 2048.html           # 2048 游戏
│   └── snake.html          # 贪吃蛇游戏
└── README.md               # 管理说明文档（本文件）
```

## 如何添加新游戏

1. 将你的游戏 HTML 文件放入 `games/` 目录（例如 `games/my-game.html`）
2. 打开 `js/games-config.js`
3. 在 `games` 数组中添加一条新的配置：

```javascript
{
  id: "my-game",
  title: "我的游戏",
  description: "一句话描述游戏内容",
  path: "games/my-game.html",
  icon: "🎮",
  tags: ["休闲", "动作"],
  difficulty: "中等",
  addedDate: "2026-08-21"
}
```

4. 保存文件，刷新首页即可看到新游戏卡片

> **提示**：新游戏会按 `addedDate` 降序排列，日期最新的排在最前面。

## 如何删除游戏

1. 打开 `js/games-config.js`
2. 找到要删除的游戏配置项，删除整个对象（包含花括号及末尾逗号）
3. 保存文件，刷新首页即可
4. （可选）删除 `games/` 目录下对应的 HTML 文件

## 如何修改游戏

直接编辑 `games/` 目录下对应的游戏 HTML 文件即可。如果需要修改游戏在首页的展示信息（标题、描述、标签等），编辑 `js/games-config.js` 中对应的配置项。

## 配置字段说明

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `id` | string | 是 | 游戏唯一标识，建议用英文小写加连字符 |
| `title` | string | 是 | 游戏显示名称，显示在卡片标题 |
| `description` | string | 是 | 游戏简短描述，显示在卡片正文 |
| `path` | string | 是 | 游戏 HTML 文件路径，相对于项目根目录 |
| `icon` | string | 是 | 游戏 Emoji 图标，如 `🎮` `🐍` `🔢` |
| `tags` | string[] | 是 | 游戏标签数组，用于分类筛选（自动去重收集） |
| `difficulty` | string | 是 | 难度等级：`简单` / `中等` / `困难` |
| `addedDate` | string | 是 | 添加日期，格式 `YYYY-MM-DD`，用于排序（新游戏排前面） |

## 游戏开发建议

开发新的游戏页面时，建议遵循以下规范：

1. **自包含**：所有 CSS 和 JS 内嵌在单个 HTML 文件中，不依赖外部文件
2. **返回首页**：添加一个返回首页的按钮，使用以下代码实现在 iframe 中关闭模态框：

```javascript
function goHome() {
  if (window.parent !== window) {
    window.parent.postMessage({ type: "closeGameModal" }, "*");
  } else {
    window.location.href = "../index.html";
  }
}
```

3. **触摸支持**：添加 `touch-action: none` 到 body 样式以防止移动端滑动冲突
4. **localStorage**：使用 `localStorage` 保存最高分等数据
5. **响应式**：确保游戏在不同屏幕尺寸下可玩

## 技术栈

- HTML5 + CSS3 + 原生 JavaScript（ES6+，无需编译）
- CSS Grid 布局
- CSS 自定义属性（变量）
- Canvas API（贪吃蛇游戏）
- localStorage（分数持久化）
- PostMessage API（iframe 通信）

## 许可

© 2026 游戏乐园 · 纯静态站点
