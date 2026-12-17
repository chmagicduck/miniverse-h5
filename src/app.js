(() => {
  const catalog = window.GAME_CATALOG;
  const $ = (selector) => document.querySelector(selector);
  if (!catalog?.games?.length) {
    const count = $("#resultCount");
    const grid = $("#gameGrid");
    if (count) count.textContent = "目录数据未加载";
    if (grid) grid.innerHTML = '<p class="load-error">请使用本地静态服务器打开项目，或重新运行 scripts/fetch_catalog.py。</p>';
    return;
  }

  const desktopGames = catalog.games.filter((game) => game.play && /^https?:\/\//i.test(game.url || ""));
  const originalBySlug = new Map(desktopGames.map((game) => [game.slug, game]));
  const blackRain = originalBySlug.get("black-rain");
  const gatefront = {
    slug: "gatefront",
    name: "枪火军团",
    nameEn: "GATEFRONT",
    creator: "GATEFRONT",
    url: "https://xiangnningm.pages.dev/",
    play: true,
    likes: null,
    views: "",
    tweet_created_at: "",
    tweet_text: "",
    description: "一款以现代战场为背景的浏览器射击游戏。进入战区，与小队并肩推进，争夺前线控制权。",
    descriptionEn: "A browser-based tactical shooter set on a modern battlefield. Join the fight, push through the frontline, and explore the game on its original site.",
    thumb_local: "/assets/mobile/gatefront-cover.webp",
  };
  const mobileGames = [gatefront, ...(blackRain ? [blackRain] : [])];
  const bySlug = new Map([...desktopGames, gatefront].map((game) => [game.slug, game]));
  const favoriteKey = "miniverse-favorites-v1";
  const languageKey = "miniverse-language-v1";
  const translations = {
    zh: {
      title: "小游宇宙 · 发现下一场游戏", navGames: "游戏广场", navAbout: "关于收录", favorites: "我的收藏",
      eyebrow: "THE GAME UNIVERSE · 精选游戏", heroTitle: "下一场游戏，<br /><em>就在宇宙里。</em>",
      intro: "从独立创作者的灵感出发，发现值得探索的手游与端游。点开卡片先看作品详情，再前往游戏主页。",
      updated: "每日更新中", creatorMeta: "作品来自独立创作者", total: "收录作品", playableCount: "可前往游玩", localImages: "本地游戏图片",
      featured: "精选游戏", featureDetail: "查看作品详情", visitGame: "进入游戏主页", rankingKicker: "CURATED FOR YOU", ranking: "站长推荐", exploreAll: "探索本频道",
      nextObsession: "YOUR NEXT OBSESSION", plaza: "站长推荐", sectionNote: "精选好玩的游戏。", mobileChannel: "手游频道", desktopChannel: "端游频道",
      channelNoteMobile: "精选手游 · 浏览器打开", channelNoteDesktop: "社区端游目录", all: "全部", playable: "可游玩", favoriteFilter: "已收藏", search: "搜索游戏、创作者…",
      sort: "排序", popular: "人气优先", latest: "最近收录", az: "名称 A–Z", loading: "正在载入作品…", selectedCount: (shown, total) => `展示 ${shown} / ${total} 款作品`,
      noResults: "没有匹配作品", emptyTitle: "没有找到这颗星球", emptyText: "试试更短的关键词，或换一个筛选条件。", clearFilters: "清除筛选 →", keepExploring: "继续探索", universeLarge: "还有更多游戏，慢慢逛",
      aboutTitle: "由创意驱动，由社区点亮。", aboutText: "手游与端游分频道展示。点击卡片先看详情，再通过游戏主页继续体验；项目图片资源保存在本地。", sourceLink: "查看收录来源",
      footerLine: "为好奇心留一块游乐场。", detailsLabel: "作品详情", sourcePost: "查看原帖 ↗", close: "关闭", creator: "创作者", communityCreator: "社区创作者",
      playableBadge: "浏览器可试玩", viewSite: "查看作品主页", descriptionFallback: "创作者暂未添加作品简介，前往作品主页了解更多。", likes: "喜欢", views: "浏览",
      creatorPost: "在 X 查看创作者原帖", takeCloser: "作品详情", dialogNote: "先看看作品介绍，再决定去哪里继续探索。", openSite: "前往作品主页", saved: "已收藏", save: "收藏",
      viewDetails: "查看作品详情", canPlay: "可游玩", viewWork: "查看作品", communityWork: "社区作品", updatedOn: (date) => `目录更新于 ${date}`,
      mobileUpdated: "手游频道 · 精选游戏", pcUpdated: "端游频道 · 社区目录",
      wechatTitle: "请在浏览器中打开", wechatText: "微信内可能无法正常打开游戏。请点右上角菜单，选择“在浏览器打开”。", wechatStep: "右上角菜单 → 在浏览器打开", wechatDismiss: "继续在微信查看",
    },
    en: {
      title: "Mini Game Universe · Discover your next game", navGames: "Game Arcade", navAbout: "About", favorites: "Favorites",
      eyebrow: "THE GAME UNIVERSE · CURATED GAMES", heroTitle: "Your next game,<br /><em>somewhere in the universe.</em>",
      intro: "Discover games from independent creators across mobile and desktop channels. Open a card for details, then visit the game’s own site.",
      updated: "Updated regularly", creatorMeta: "Made by independent creators", total: "Games listed", playableCount: "Playable links", localImages: "Local images",
      featured: "FEATURED GAME", featureDetail: "View game details", visitGame: "Visit game site", rankingKicker: "CURATED FOR YOU", ranking: "Editor's Picks", exploreAll: "Explore this channel",
      nextObsession: "YOUR NEXT OBSESSION", plaza: "Editor's Picks", sectionNote: "Games selected by the site owner.", mobileChannel: "Mobile", desktopChannel: "Desktop",
      channelNoteMobile: "Featured mobile games · Play in browser", channelNoteDesktop: "Community desktop catalog", all: "All", playable: "Playable", favoriteFilter: "Favorites", search: "Search games or creators…",
      sort: "Sort", popular: "Most popular", latest: "Recently added", az: "Name A–Z", loading: "Loading games…", selectedCount: (shown, total) => `Showing ${shown} of ${total} games`,
      noResults: "No matching games", emptyTitle: "No games found", emptyText: "Try a shorter search or another filter.", clearFilters: "Clear filters →", keepExploring: "Load more", universeLarge: "More games to explore",
      aboutTitle: "Powered by creativity and community.", aboutText: "Mobile and desktop games have separate channels. Open a card to read its details, then continue on the game’s own site. Images used in this project are stored locally.", sourceLink: "Catalog source",
      footerLine: "A little playground for curiosity.", detailsLabel: "Game details", sourcePost: "View original post ↗", close: "Close", creator: "Creator", communityCreator: "Community creator",
      playableBadge: "Playable in browser", viewSite: "View game site", descriptionFallback: "No description yet. Visit the game site to learn more.", likes: "Likes", views: "Views",
      creatorPost: "View creator post on X", takeCloser: "GAME DETAILS", dialogNote: "Read about the game, then choose where to explore next.", openSite: "Visit game site", saved: "Saved", save: "Save",
      viewDetails: "View details", canPlay: "Playable", viewWork: "View game", communityWork: "Community game", updatedOn: (date) => `Catalog updated ${date}`,
      mobileUpdated: "Mobile channel · Curated games", pcUpdated: "Desktop channel · Community catalog",
      wechatTitle: "Open in your browser", wechatText: "Some games may not work inside WeChat. Tap the menu in the top-right corner and choose “Open in Browser.”", wechatStep: "Top-right menu → Open in Browser", wechatDismiss: "Continue in WeChat",
    },
  };

  let language = localStorage.getItem(languageKey) === "en" ? "en" : "zh";
  let activeChannel = "mobile";
  let activeFilter = "all";
  let searchTerm = "";
  let sortMode = "popular";
  let visibleLimit = 24;
  let showOnlyFavorites = false;
  let currentGame = null;
  const favorites = new Set(readFavorites());
  const grid = $("#gameGrid");
  const dialog = $("#gameDialog");
  const t = (key, ...args) => {
    const value = translations[language][key];
    return typeof value === "function" ? value(...args) : (value ?? key);
  };
  const gamesInChannel = () => activeChannel === "mobile" ? mobileGames : desktopGames;
  const number = (value) => Number(String(value ?? "").replace(/[^\d.]/g, "")) || 0;
  const numberText = (value) => new Intl.NumberFormat(language === "en" ? "en-US" : "zh-CN").format(number(value));
  const safeUrl = (value) => {
    try { const url = new URL(value); return ["http:", "https:"].includes(url.protocol) ? url.href : ""; }
    catch { return ""; }
  };
  const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
  const gameName = (game) => language === "en" ? (game.nameEn || game.name_en || game.name) : (game.name_zh || window.GAME_COPY_ZH?.[game.slug]?.name || (game.slug === "black-rain" ? "黑雨" : game.name));
  const imagePath = (game) => game.thumb_local ? `./public${game.thumb_local}` : "";
  const formatDate = (value) => {
    const date = new Date(value);
    if (!value || Number.isNaN(date.getTime())) return t("communityWork");
    return new Intl.DateTimeFormat(language === "en" ? "en-US" : "zh-CN", { month: "short", day: "numeric" }).format(date);
  };

  function readFavorites() {
    try { const value = JSON.parse(localStorage.getItem(favoriteKey) || "[]"); return Array.isArray(value) ? value : []; }
    catch { return []; }
  }

  function saveFavorites() {
    try { localStorage.setItem(favoriteKey, JSON.stringify([...favorites])); } catch { /* private browsing */ }
    $("#favoriteCount").textContent = favorites.size;
    if (currentGame) updateFavoriteButton();
    renderGames();
    renderRanking();
  }

  function updateFavoriteButton() {
    $("#dialogFavorite").textContent = `${favorites.has(currentGame.slug) ? "♥ " + t("saved") : "♡ " + t("save")}`;
  }

  function applyTranslations() {
    document.documentElement.lang = language === "en" ? "en" : "zh-CN";
    document.title = t("title");
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const value = t(node.dataset.i18n);
      if (node.dataset.i18n === "heroTitle") node.innerHTML = value;
      else node.textContent = value;
    });
    $("#heroDescription").textContent = t("intro");
    $("#creatorMeta").textContent = t("creatorMeta");
    $("#searchInput").placeholder = t("search");
    $("#sortSelect").setAttribute("aria-label", t("sort"));
    $("#searchInput").setAttribute("aria-label", t("search"));
    $("#gameDialog").setAttribute("aria-label", t("detailsLabel"));
    $("#closeDialog").setAttribute("aria-label", t("close"));
    $("#languageToggle").textContent = language === "zh" ? "EN" : "中文";
    $("#languageToggle").setAttribute("aria-label", language === "zh" ? "Switch to English" : "切换到简体中文");
    $("#mobileChannel").setAttribute("aria-selected", String(activeChannel === "mobile"));
    $("#desktopChannel").setAttribute("aria-selected", String(activeChannel === "desktop"));
    document.querySelectorAll(".channel-tab").forEach((button) => button.classList.toggle("is-selected", button.dataset.channel === activeChannel));
    $("#dialogFavorite").textContent = currentGame ? `${favorites.has(currentGame.slug) ? "♥ " + t("saved") : "♡ " + t("save")}` : `♡ ${t("save")}`;
    renderFeature();
    renderGames();
    renderRanking();
  }

  function placeholderImage(game) {
    const initials = Array.from(gameName(game).replace(/[^\p{L}\p{N}]/gu, "")).slice(0, 2).join("") || "✳";
    return `<div class="thumb-fallback" aria-hidden="true"><span>${escapeHtml(initials)}</span><i>✳</i></div>`;
  }

  function imageMarkup(game, extraClass = "") {
    const image = imagePath(game);
    if (!image) return placeholderImage(game);
    const name = escapeHtml(gameName(game));
    return `<img class="${extraClass}" src="${escapeHtml(image)}" alt="${name}" loading="lazy" decoding="async" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'thumb-fallback',innerHTML:'<span>✳</span><i>✳</i>'}))">`;
  }

  function getFilteredGames() {
    let result = gamesInChannel().filter((game) => {
      if (activeFilter === "playable" && !game.play) return false;
      if ((activeFilter === "favorites" || showOnlyFavorites) && !favorites.has(game.slug)) return false;
      if (searchTerm) {
        const haystack = `${gameName(game)} ${game.name} ${game.creator || ""} ${game.slug} ${game.tweet_text || ""}`.toLocaleLowerCase(language === "en" ? "en-US" : "zh-CN");
        if (!haystack.includes(searchTerm)) return false;
      }
      return true;
    });
    if (sortMode === "latest") result.sort((a, b) => new Date(b.tweet_created_at || 0) - new Date(a.tweet_created_at || 0));
    else if (sortMode === "az") result.sort((a, b) => gameName(a).localeCompare(gameName(b), language === "en" ? "en" : "zh-CN"));
    else result.sort((a, b) => number(b.likes) - number(a.likes));
    return result;
  }

  function gameCard(game, index) {
    const name = escapeHtml(gameName(game));
    const creator = escapeHtml(game.creator || t("communityCreator"));
    const playable = Boolean(game.play && safeUrl(game.url));
    const liked = favorites.has(game.slug);
    const views = game.views && game.views !== "—" ? `<span>◉ ${escapeHtml(game.views)}</span>` : "";
    const likes = game.likes !== null && game.likes !== undefined && game.likes !== "" ? `<span>♥ ${numberText(game.likes)}</span>` : "";
    return `<article class="game-card" style="--card-index:${Math.min(index, 18)}" data-slug="${escapeHtml(game.slug)}">
      <button class="card-art" type="button" data-action="details" data-slug="${escapeHtml(game.slug)}" aria-label="${escapeHtml(t("viewDetails"))}: ${name}">
        ${imageMarkup(game, "game-image")}<span class="art-shade"></span><span class="art-index">${String(index + 1).padStart(2, "0")}</span>
        <span class="art-play">${playable ? "▶" : "↗"}</span>
        <span class="art-status ${playable ? "is-playable" : ""}"><i></i>${playable ? t("canPlay") : t("viewWork")}</span>
      </button>
      <div class="card-info">
        <div class="card-title-row"><h3 title="${name}">${name}</h3><button class="card-favorite ${liked ? "is-favorite" : ""}" data-action="favorite" data-slug="${escapeHtml(game.slug)}" aria-label="${liked ? t("saved") : t("save")} ${name}" aria-pressed="${liked}">${liked ? "♥" : "♡"}</button></div>
        <div class="card-creator">BY <span>${creator}</span></div>
        <div class="card-meta"><span>${formatDate(game.tweet_created_at)}</span>${likes ? `<span class="meta-dot">·</span>${likes}` : ""}${views}</div>
      </div>
    </article>`;
  }

  function renderGames() {
    const activeGames = gamesInChannel();
    const filtered = getFilteredGames();
    const shown = filtered.slice(0, visibleLimit);
    grid.innerHTML = shown.map(gameCard).join("");
    $("#emptyState").hidden = filtered.length > 0;
    $("#loadMore").hidden = filtered.length <= shown.length;
    $("#resultCount").textContent = filtered.length ? t("selectedCount", shown.length, filtered.length) : t("noResults");
    $("#allTabCount").textContent = activeGames.length;
    document.querySelectorAll(".filter-tab").forEach((button) => button.classList.toggle("is-selected", button.dataset.filter === activeFilter));
    $("#favoritesToggle").classList.toggle("is-on", showOnlyFavorites);
    $("#favoritesToggle").setAttribute("aria-pressed", String(showOnlyFavorites));
    $("#totalCount").textContent = activeGames.length;
    $("#playableCount").textContent = activeGames.filter((game) => game.play && safeUrl(game.url)).length;
    $("#localImageCount").textContent = activeGames.filter((game) => game.thumb_local).length;
    $("#updatedLabel").textContent = activeChannel === "mobile" ? t("mobileUpdated") : getDesktopUpdatedLabel();
    $("#channelNote").textContent = activeChannel === "mobile" ? t("channelNoteMobile") : t("channelNoteDesktop");
    $("#resultAside").textContent = activeChannel === "mobile" ? t("channelNoteMobile") : t("channelNoteDesktop");
    document.body.dataset.channel = activeChannel;
  }

  function getDesktopUpdatedLabel() {
    const date = new Date(catalog.fetched_at);
    if (Number.isNaN(date.getTime())) return t("pcUpdated");
    const formatted = new Intl.DateTimeFormat(language === "en" ? "en-US" : "zh-CN", { month: "numeric", day: "numeric" }).format(date);
    return `${t("pcUpdated")} · ${t("updatedOn", formatted)}`;
  }

  function renderRanking() {
    const topGames = [...gamesInChannel()].filter((game) => game.play).sort((a, b) => number(b.likes) - number(a.likes)).slice(0, 4);
    $("#rankingList").innerHTML = topGames.map((game, index) => `<button class="ranking-item" type="button" data-slug="${escapeHtml(game.slug)}">
      <span class="ranking-number">0${index + 1}</span><span class="ranking-thumb">${imageMarkup(game, "ranking-image")}</span>
      <span class="ranking-copy"><strong title="${escapeHtml(gameName(game))}">${escapeHtml(gameName(game))}</strong><small>${escapeHtml(game.creator || t("communityCreator"))}</small></span><span class="ranking-score">${game.likes === null || game.likes === undefined ? "" : `♥ ${numberText(game.likes)}`}</span>
    </button>`).join("");
  }

  function renderFeature() {
    const featureImage = $("#featureImage");
    const image = imagePath(gatefront);
    featureImage.src = image;
    featureImage.alt = gameName(gatefront);
    featureImage.onerror = () => featureImage.removeAttribute("src");
    $("#featureTitle").textContent = gameName(gatefront);
    $("#featureCreator").textContent = language === "en" ? "Mobile tactical shooter · Browser game" : "手游 · 战术射击 · 浏览器游戏";
    $("#featurePlay").onclick = () => openGame(gatefront);
    $("#featureDetails").href = safeUrl(gatefront.url);
    $("#featureDetails").hidden = !gatefront.url;
    $("#featureDetails").setAttribute("aria-label", `${t("visitGame")}: ${gameName(gatefront)}`);
  }

  function openGame(game) {
    currentGame = game;
    const url = safeUrl(game.url);
    const source = safeUrl(game.tweet);
    const image = imagePath(game);
    $("#dialogTitle").textContent = gameName(game);
    const hasLikes = game.likes !== null && game.likes !== undefined && game.likes !== "";
    const hasViews = Boolean(game.views && game.views !== "—");
    $("#dialogCreator").textContent = `${t("creator")} ${game.creator || t("communityCreator")}${hasLikes ? `　·　${numberText(game.likes)} ${t("likes")}` : ""}`;
    $("#dialogSource").href = source || "#";
    $("#dialogSource").hidden = !source;
    $("#dialogSourceInline").href = source || "#";
    $("#dialogSourceInline").hidden = !source;
    const dialogImage = $("#dialogImage");
    if (image) {
      dialogImage.src = image;
      dialogImage.alt = gameName(game);
      dialogImage.hidden = false;
    } else {
      dialogImage.removeAttribute("src");
      dialogImage.alt = "";
      dialogImage.hidden = true;
    }
    const description = localizedDescription(game);
    $("#dialogDescription").textContent = description || t("descriptionFallback");
    $("#dialogDate").textContent = formatDate(game.tweet_created_at);
    $("#dialogLikes").textContent = hasLikes ? numberText(game.likes) : "";
    $("#dialogViews").textContent = hasViews ? game.views : "";
    $("#dialogLikeStat").hidden = !hasLikes;
    $("#dialogViewStat").hidden = !hasViews;
    $("#dialogStats").hidden = !hasLikes && !hasViews;
    const playable = Boolean(game.play && url);
    const playableBadge = $("#dialogPlayable");
    playableBadge.textContent = playable ? t("playableBadge") : t("viewSite");
    playableBadge.classList.toggle("is-playable", playable);
    $("#dialogExternal").href = url || source || "#";
    $("#dialogExternal").innerHTML = `${t("openSite")} <span>↗</span>`;
    updateFavoriteButton();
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
  document.querySelectorAll(".channel-tab").forEach((button) => button.addEventListener("click", () => {
    activeChannel = button.dataset.channel;
    activeFilter = "all";
    showOnlyFavorites = false;
    searchTerm = "";
    $("#searchInput").value = "";
    visibleLimit = 24;
    applyTranslations();
  }));
  $("#languageToggle").addEventListener("click", () => {
    language = language === "zh" ? "en" : "zh";
    try { localStorage.setItem(languageKey, language); } catch { /* private browsing */ }
    applyTranslations();
  });
  $("#wechatDismiss").addEventListener("click", () => { $("#wechatPrompt").hidden = true; });
  $("#favoritesToggle").addEventListener("click", () => {
    showOnlyFavorites = !showOnlyFavorites;
    activeFilter = showOnlyFavorites ? "favorites" : "all";
    visibleLimit = 24;
    renderGames();
    if (showOnlyFavorites) $("#games").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#searchInput").addEventListener("input", (event) => {
    searchTerm = event.target.value.trim().toLocaleLowerCase(language === "en" ? "en-US" : "zh-CN");
    visibleLimit = 24;
    renderGames();
  });
  $("#sortSelect").addEventListener("change", (event) => { sortMode = event.target.value; visibleLimit = 24; renderGames(); });
  $("#loadMore").addEventListener("click", () => { visibleLimit += 24; renderGames(); });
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

  $("#favoriteCount").textContent = favorites.size;
  $("#allTabCount").textContent = mobileGames.length;
  applyTranslations();
  if (/MicroMessenger/i.test(navigator.userAgent)) $("#wechatPrompt").hidden = false;

  function localizedDescription(game) {
    if (language === "en") {
      if (game.slug === "gatefront") return game.descriptionEn;
      return String(game.tweet_text || "").trim() || t("descriptionFallback");
    }
    if (game.slug === "gatefront") return game.description;
    if (game.slug === "black-rain") return "在暴雨中的欧洲城市里求生，躲开成群的丧尸，探索街区并寻找逃生机会。";
    if (game.description_zh) return game.description_zh;
    const entry = window.GAME_COPY_ZH?.[game.slug];
    if (entry?.description) return entry.description;
    const theme = `${game.slug} ${gameName(game)} ${game.page_title || ""}`.toLocaleLowerCase();
    if (/destroy|demolition|爆破|破坏|拆楼|拆城|拆建筑/.test(theme)) return "使用工具或武器破坏建筑，看看楼房倒塌和碎片飞散的效果。";
    if (/horror|zombie|surviv|monster|恐怖|丧尸|僵尸|生存|怪兽|怪物|dead crossing|backrooms/.test(theme)) return "在危险场景里探索，避开怪物和危险，想办法完成挑战或活下来。";
    if (/race|racer|racing|rally|drift|drive|driving|motocross|bmx|赛车|竞速|漂移|驾驶|摩托|速降/.test(theme)) return "驾驶赛车、摩托或其他载具，在赛道和道路上竞速并躲开障碍。";
    if (/shooter|fps|gun|combat|battle|war|strike|枪战|射击|战斗|枪|火力|军团|防线/.test(theme)) return "操控角色与敌人交战，灵活走位、使用武器，完成战场挑战。";
    if (/fishing|钓鱼|台钓/.test(theme)) return "在湖边选择钓具和鱼饵，抛竿、收线，体验钓鱼过程。";
    if (/subway|metro|train|rail|地铁|铁路|列车/.test(theme)) return "驾驶列车沿线路行驶，按站点和提示完成一段旅程。";
    if (/pinball|弹珠台/.test(theme)) return "控制挡板弹射小球，击中目标并尽量拿到更高分数。";
    if (/puzzle|riddle|card|棋|牌|解谜|谜题/.test(theme)) return "观察线索并尝试不同策略，逐步解开关卡中的挑战。";
    if (/flight|aircraft|spaceship|space|orbital|sky|飞行|太空|轨道|天空/.test(theme)) return "驾驶飞行器穿越天空或太空，避开障碍并探索周围环境。";
    if (/village|town|city|isle|island|world|aquarium|garden|村|镇|城市|小岛|水族馆|世界/.test(theme)) return "在一个可探索的世界里漫游，发现不同地点和可以互动的内容。";
    if (/simulator|simulation|模拟/.test(theme)) return "体验一个场景或职业的模拟玩法，按照提示操作并完成任务。";
    return `这是一款以“${gameName(game)}”为主题的网页游戏，打开详情了解玩法，再前往游戏主页体验。`;
  }
})();
