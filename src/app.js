(() => {
  const catalog = window.GAME_CATALOG;
  if (!catalog?.games?.length) {
    document.querySelector("#resultCount").textContent = "目录数据未加载";
    document.querySelector("#gameGrid").innerHTML = '<p class="load-error">请使用本地静态服务器打开项目，或重新运行 scripts/fetch_catalog.py。</p>';
    return;
  }

  const games = catalog.games;
  const bySlug = new Map(games.map((game) => [game.slug, game]));
  const favoriteKey = "miniverse-favorites-v1";
  const storedFavorites = readFavorites();
  let favorites = new Set(storedFavorites);
  let activeFilter = "all";
  let searchTerm = "";
  let sortMode = "popular";
  let visibleLimit = 24;
  let showOnlyFavorites = false;
  let currentGame = null;

  const $ = (selector) => document.querySelector(selector);
  const grid = $("#gameGrid");
  const dialog = $("#gameDialog");
  const imagePath = (game) => game.thumb_local ? `./public${game.thumb_local}` : "";
  const safeUrl = (value) => {
    try {
      const url = new URL(value);
      return ["http:", "https:"].includes(url.protocol) ? url.href : "";
    } catch {
      return "";
    }
  };
  const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
  const numeric = (value) => Number(String(value ?? "").replace(/[^\d.]/g, "")) || 0;
  const initials = (name = "游戏") => Array.from(name.replace(/[^\p{L}\p{N}]/gu, "")).slice(0, 2).join("") || "✳";
  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "社区作品";
    return new Intl.DateTimeFormat("zh-CN", { month: "short", day: "numeric" }).format(date);
  };
  const sortedByPopularity = [...games].sort((a, b) => numeric(b.likes) - numeric(a.likes));

  function readFavorites() {
    try {
      const value = JSON.parse(localStorage.getItem(favoriteKey) || "[]");
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }

  function saveFavorites() {
    try { localStorage.setItem(favoriteKey, JSON.stringify([...favorites])); } catch { /* private browsing */ }
    $("#favoriteCount").textContent = favorites.size;
    $("#dialogFavorite").textContent = currentGame && favorites.has(currentGame.slug) ? "♥ 已收藏" : "♡ 收藏";
    renderGames();
    renderRanking();
  }

  function placeholderImage(game) {
    return `<div class="thumb-fallback" aria-hidden="true"><span>${escapeHtml(initials(game.name))}</span><i>✳</i></div>`;
  }

  function imageMarkup(game, extraClass = "") {
    const image = imagePath(game);
    if (!image) return placeholderImage(game);
    return `<img class="${extraClass}" src="${escapeHtml(image)}" alt="${escapeHtml(game.name)} 游戏画面" loading="lazy" decoding="async" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'thumb-fallback',innerHTML:'<span>✳</span><i>✳</i>'}))">`;
  }

  function getFilteredGames() {
    let result = games.filter((game) => {
      if (activeFilter === "playable" && !game.play) return false;
      if ((activeFilter === "favorites" || showOnlyFavorites) && !favorites.has(game.slug)) return false;
      if (searchTerm) {
        const haystack = `${game.name} ${game.creator} ${game.slug} ${game.tweet_text || ""}`.toLocaleLowerCase();
        if (!haystack.includes(searchTerm)) return false;
      }
      return true;
    });
    if (sortMode === "latest") {
      result = result.sort((a, b) => new Date(b.tweet_created_at || 0) - new Date(a.tweet_created_at || 0));
    } else if (sortMode === "az") {
      result = result.sort((a, b) => a.name.localeCompare(b.name, "zh-CN"));
    } else {
      result = result.sort((a, b) => numeric(b.likes) - numeric(a.likes));
    }
    return result;
  }

  function gameCard(game, index) {
    const name = escapeHtml(game.name);
    const creator = escapeHtml(game.creator || "社区创作者");
    const playable = Boolean(game.play && safeUrl(game.url));
    const liked = favorites.has(game.slug);
    const image = imageMarkup(game, "game-image");
    const views = game.views ? `<span>◉ ${escapeHtml(game.views)}</span>` : "";
    return `<article class="game-card" style="--card-index:${Math.min(index, 18)}" data-slug="${escapeHtml(game.slug)}">
      <button class="card-art" type="button" data-action="details" data-slug="${escapeHtml(game.slug)}" aria-label="查看 ${name}">
        ${image}<span class="art-shade"></span><span class="art-index">${String(index + 1).padStart(2, "0")}</span>
        <span class="art-play">${playable ? "▶" : "↗"}</span>
        <span class="art-status ${playable ? "is-playable" : ""}"><i></i>${playable ? "可试玩" : "查看作品"}</span>
      </button>
      <div class="card-info">
        <div class="card-title-row"><h3 title="${name}">${name}</h3><button class="card-favorite ${liked ? "is-favorite" : ""}" data-action="favorite" data-slug="${escapeHtml(game.slug)}" aria-label="${liked ? "取消收藏" : "收藏"} ${name}" aria-pressed="${liked}">${liked ? "♥" : "♡"}</button></div>
        <div class="card-creator">BY <span>${creator}</span></div>
        <div class="card-meta"><span>${formatDate(game.tweet_created_at)}</span><span class="meta-dot">·</span><span>♥ ${numeric(game.likes).toLocaleString("zh-CN")}</span>${views}</div>
      </div>
    </article>`;
  }

  function renderGames() {
    const filtered = getFilteredGames();
    const shown = filtered.slice(0, visibleLimit);
    grid.innerHTML = shown.map(gameCard).join("");
    $("#emptyState").hidden = filtered.length > 0;
    $("#loadMore").hidden = filtered.length <= shown.length;
    $("#resultCount").textContent = filtered.length
      ? `展示 ${shown.length} / ${filtered.length} 款作品`
      : "没有匹配作品";
    $("#allTabCount").textContent = games.length;
    document.querySelectorAll(".filter-tab").forEach((button) => {
      button.classList.toggle("is-selected", button.dataset.filter === activeFilter);
    });
    $("#favoritesToggle").classList.toggle("is-on", showOnlyFavorites);
    $("#favoritesToggle").setAttribute("aria-pressed", String(showOnlyFavorites));
  }

  function renderRanking() {
    const topGames = sortedByPopularity.filter((game) => game.play).slice(0, 4);
    $("#rankingList").innerHTML = topGames.map((game, index) => `<button class="ranking-item" type="button" data-action="details" data-slug="${escapeHtml(game.slug)}">
      <span class="ranking-number">0${index + 1}</span><span class="ranking-thumb">${imageMarkup(game, "ranking-image")}</span>
      <span class="ranking-copy"><strong title="${escapeHtml(game.name)}">${escapeHtml(game.name)}</strong><small>${escapeHtml(game.creator || "社区创作者")}</small></span><span class="ranking-score">♥ ${numeric(game.likes).toLocaleString("zh-CN")}</span>
    </button>`).join("");
  }

  function setFeature(game) {
    if (!game) return;
    const image = imagePath(game);
    const featureImage = $("#featureImage");
    if (image) {
      featureImage.src = image;
      featureImage.alt = `${game.name} 游戏画面`;
      featureImage.onerror = () => featureImage.removeAttribute("src");
    } else featureImage.removeAttribute("src");
    $("#featureTitle").textContent = game.name;
    $("#featureCreator").textContent = `由 ${game.creator || "社区创作者"} 创作 · ${numeric(game.likes).toLocaleString("zh-CN")} 人气`;
    $("#featurePlay").onclick = () => openGame(game);
    const source = safeUrl(game.tweet);
    $("#featureDetails").href = source || "#";
    $("#featureDetails").hidden = !source;
  }

  function openGame(game) {
    currentGame = game;
    const url = safeUrl(game.url);
    const source = safeUrl(game.tweet);
    const image = imagePath(game);
    $("#dialogTitle").textContent = game.name;
    $("#dialogCreator").textContent = `创作者 ${game.creator || "社区创作者"}　·　${numeric(game.likes).toLocaleString("zh-CN")} 人气`;
    $("#dialogSource").href = source || "#";
    $("#dialogSource").hidden = !source;
    $("#dialogSourceInline").href = source || "#";
    $("#dialogSourceInline").hidden = !source;
    const dialogImage = $("#dialogImage");
    if (image) {
      dialogImage.src = image;
      dialogImage.alt = `${game.name} 游戏画面`;
      dialogImage.hidden = false;
    } else {
      dialogImage.removeAttribute("src");
      dialogImage.alt = "";
      dialogImage.hidden = true;
    }
    const description = String(game.tweet_text || "").trim();
    $("#dialogDescription").textContent = description || "创作者暂未添加作品简介，前往作品主页或原帖了解更多。";
    $("#dialogDate").textContent = formatDate(game.tweet_created_at);
    $("#dialogLikes").textContent = numeric(game.likes).toLocaleString("zh-CN");
    $("#dialogViews").textContent = game.views || "—";
    const playable = Boolean(game.play && url);
    const playableBadge = $("#dialogPlayable");
    playableBadge.textContent = playable ? "浏览器可试玩" : "查看作品主页";
    playableBadge.classList.toggle("is-playable", playable);
    $("#dialogExternal").href = url || source || "#";
    $("#dialogExternal").innerHTML = `${playable ? "前往原站试玩" : "查看作品主页"} <span>↗</span>`;
    $("#dialogFavorite").textContent = favorites.has(game.slug) ? "♥ 已收藏" : "♡ 收藏";
    if (!dialog.open) dialog.showModal();
  }

  function toggleFavorite(slug) {
    if (!slug) return;
    if (favorites.has(slug)) favorites.delete(slug);
    else favorites.add(slug);
    saveFavorites();
  }

  grid.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    const game = bySlug.get(target.dataset.slug);
    if (!game) return;
    if (target.dataset.action === "favorite") toggleFavorite(game.slug);
    else openGame(game);
  });

  $("#rankingList").addEventListener("click", (event) => {
    const target = event.target.closest("[data-slug]");
    if (target && bySlug.has(target.dataset.slug)) openGame(bySlug.get(target.dataset.slug));
  });
  document.querySelectorAll(".filter-tab").forEach((button) => button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    showOnlyFavorites = false;
    visibleLimit = 24;
    renderGames();
  }));
  $("#favoritesToggle").addEventListener("click", () => {
    showOnlyFavorites = !showOnlyFavorites;
    activeFilter = showOnlyFavorites ? "favorites" : "all";
    visibleLimit = 24;
    renderGames();
    if (showOnlyFavorites) $("#games").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#searchInput").addEventListener("input", (event) => {
    searchTerm = event.target.value.trim().toLocaleLowerCase();
    visibleLimit = 24;
    renderGames();
  });
  $("#sortSelect").addEventListener("change", (event) => {
    sortMode = event.target.value;
    visibleLimit = 24;
    renderGames();
  });
  $("#loadMore").addEventListener("click", () => {
    visibleLimit += 24;
    renderGames();
  });
  $("#resetFilters").addEventListener("click", () => {
    activeFilter = "all";
    showOnlyFavorites = false;
    searchTerm = "";
    $("#searchInput").value = "";
    visibleLimit = 24;
    renderGames();
  });
  $("#closeDialog").addEventListener("click", () => dialog.close());
  $("#dialogFavorite").addEventListener("click", () => currentGame && toggleFavorite(currentGame.slug));
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !dialog.open && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      $("#searchInput").focus();
    }
  });

  const featured = bySlug.get("aftershock") || sortedByPopularity.find((game) => game.play) || games[0];
  setFeature(featured);
  renderRanking();
  renderGames();
  $("#totalCount").textContent = catalog.total_games || games.length;
  $("#playableCount").textContent = catalog.playable_games || games.filter((game) => game.play).length;
  $("#localImageCount").textContent = games.filter((game) => game.thumb_local).length;
  $("#favoriteCount").textContent = favorites.size;
  const generated = new Date(catalog.fetched_at);
  if (!Number.isNaN(generated.getTime())) {
    $("#updatedLabel").textContent = `目录更新于 ${new Intl.DateTimeFormat("zh-CN", { month: "numeric", day: "numeric" }).format(generated)}`;
  }
})();
