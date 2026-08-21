/**
 * app.js — 首页逻辑
 *
 * 职责：
 *   1. 读取 GAMES_CONFIG 配置
 *   2. 渲染游戏卡片网格（按添加日期降序排列）
 *   3. 搜索栏（按标题、描述、标签模糊匹配）
 *   4. 标签筛选（多选，AND 逻辑）
 *   5. 模态框加载游戏（iframe），支持 ESC / 点击遮罩 / 游戏内返回按钮关闭
 *   6. 空状态提示
 */
(function () {
  "use strict";

  // ── 数据准备 ──────────────────────────────────────────────
  var rawGames =
    typeof GAMES_CONFIG !== "undefined" && GAMES_CONFIG.games
      ? GAMES_CONFIG.games
      : [];

  // 按添加日期降序排列（新游戏排前面）
  var games = rawGames.slice().sort(function (a, b) {
    return new Date(b.addedDate) - new Date(a.addedDate);
  });

  var activeTags = new Set(); // 当前激活的标签集合
  var searchQuery = ""; // 当前搜索关键词

  // ── DOM 元素引用 ──────────────────────────────────────────
  var grid = document.getElementById("games-grid");
  var searchInput = document.getElementById("search-input");
  var clearSearch = document.getElementById("clear-search");
  var tagFilters = document.getElementById("tag-filters");
  var emptyState = document.getElementById("empty-state");
  var gameCount = document.getElementById("game-count");
  var modal = document.getElementById("game-modal");
  var modalTitle = document.getElementById("modal-title");
  var iframe = document.getElementById("game-iframe");
  var modalClose = document.getElementById("modal-close");

  // ── 工具函数 ──────────────────────────────────────────────

  /** 收集所有游戏中的唯一标签 */
  function getAllTags() {
    var tagSet = new Set();
    games.forEach(function (g) {
      g.tags.forEach(function (t) {
        tagSet.add(t);
      });
    });
    return Array.from(tagSet);
  }

  /** 根据搜索词与激活标签筛选游戏 */
  function getFilteredGames() {
    var q = searchQuery.toLowerCase();
    return games.filter(function (g) {
      // 搜索匹配：标题、描述、标签
      if (q) {
        var titleMatch = g.title.toLowerCase().indexOf(q) !== -1;
        var descMatch = g.description.toLowerCase().indexOf(q) !== -1;
        var tagMatch = g.tags.some(function (t) {
          return t.toLowerCase().indexOf(q) !== -1;
        });
        if (!titleMatch && !descMatch && !tagMatch) return false;
      }
      // 标签筛选：必须包含所有激活标签
      if (activeTags.size > 0) {
        var hasAll = Array.from(activeTags).every(function (t) {
          return g.tags.indexOf(t) !== -1;
        });
        if (!hasAll) return false;
      }
      return true;
    });
  }

  /** 难度 → CSS 类名映射 */
  function difficultyClass(difficulty) {
    switch (difficulty) {
      case "简单":
        return "easy";
      case "中等":
        return "medium";
      case "困难":
        return "hard";
      default:
        return "easy";
    }
  }

  /** HTML 转义，防止配置中的特殊字符破坏 DOM */
  function escapeHtml(str) {
    var div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  // ── 渲染：标签筛选栏 ─────────────────────────────────────
  function renderTagFilters() {
    var tags = getAllTags();
    tagFilters.innerHTML = "";
    tags.forEach(function (tag) {
      var btn = document.createElement("button");
      btn.className = "tag-btn";
      btn.textContent = tag;
      btn.addEventListener("click", function () {
        if (activeTags.has(tag)) {
          activeTags.delete(tag);
          btn.classList.remove("active");
        } else {
          activeTags.add(tag);
          btn.classList.add("active");
        }
        renderGames();
      });
      tagFilters.appendChild(btn);
    });
  }

  // ── 渲染：游戏卡片 ───────────────────────────────────────
  function createCard(game, index) {
    var card = document.createElement("div");
    card.className = "game-card";
    card.style.animationDelay = (index * 0.06) + "s";

    var tagsHtml = game.tags
      .map(function (t) {
        return '<span class="card-tag">' + escapeHtml(t) + "</span>";
      })
      .join("");

    card.innerHTML =
      '<div class="card-icon">' + escapeHtml(game.icon) + "</div>" +
      '<div class="card-body">' +
      '<h3 class="card-title">' + escapeHtml(game.title) + "</h3>" +
      '<p class="card-desc">' + escapeHtml(game.description) + "</p>" +
      '<div class="card-tags">' + tagsHtml + "</div>" +
      "</div>" +
      '<div class="card-footer">' +
      '<span class="difficulty ' + difficultyClass(game.difficulty) + '">' +
      escapeHtml(game.difficulty) + "</span>" +
      '<span class="play-btn">▶ 开始游戏</span>' +
      "</div>";

    card.addEventListener("click", function () {
      openGame(game);
    });
    return card;
  }

  function renderGames() {
    var filtered = getFilteredGames();
    grid.innerHTML = "";

    if (filtered.length === 0) {
      emptyState.style.display = "block";
      grid.style.display = "none";
    } else {
      emptyState.style.display = "none";
      grid.style.display = "grid";
      filtered.forEach(function (game, i) {
        grid.appendChild(createCard(game, i));
      });
    }
  }

  // ── 模态框：加载游戏 ─────────────────────────────────────
  function openGame(game) {
    modalTitle.textContent = game.icon + " " + game.title;
    iframe.src = game.path;
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("active");
    // 清空 src 以停止游戏运行（释放资源）
    iframe.src = "about:blank";
    setTimeout(function () {
      iframe.src = "";
    }, 100);
    document.body.style.overflow = "";
  }

  // ── 事件绑定 ─────────────────────────────────────────────

  // 搜索输入
  searchInput.addEventListener("input", function (e) {
    searchQuery = e.target.value;
    clearSearch.style.display = searchQuery ? "block" : "none";
    renderGames();
  });

  // 清除搜索
  clearSearch.addEventListener("click", function () {
    searchInput.value = "";
    searchQuery = "";
    clearSearch.style.display = "none";
    searchInput.focus();
    renderGames();
  });

  // 模态框关闭：关闭按钮
  modalClose.addEventListener("click", closeModal);

  // 模态框关闭：点击遮罩区域
  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
  });

  // 模态框关闭：ESC 键
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });

  // 监听 iframe 内游戏发出的关闭消息（游戏页"返回首页"按钮）
  window.addEventListener("message", function (e) {
    if (e.data && e.data.type === "closeGameModal") {
      closeModal();
    }
  });

  // ── 初始化 ───────────────────────────────────────────────
  function updateCount() {
    gameCount.textContent = games.length;
  }

  renderTagFilters();
  renderGames();
  updateCount();
})();
