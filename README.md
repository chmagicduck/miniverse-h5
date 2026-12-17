# 小游宇宙

一个浅色主题的轻量 H5 游戏发现页，支持简体中文和英文。首页直接展示精选手游，也可以切换到端游频道。

## 频道内容

- 手游频道：枪火军团（GATEFRONT）、黑雨（BLACK RAIN）。点击卡片先看中文介绍，再前往游戏主页体验。
- 端游频道：展示目录中有游戏试玩地址的 228 款作品；无法直接访问的目录条目不展示。
- 游戏图片资源保存在 `public/assets/`，GATEFRONT 封面保存在 `public/assets/mobile/gatefront-cover.webp`。
- 中文游戏名映射保存在 `public/data/games-zh.js`。

## 本地预览

在项目目录启动一个静态服务器：

```powershell
py -3.11 -m http.server 5173
```

然后打开 `http://localhost:5173/`。也可以用 VS Code Live Server 打开 `index.html`。

## 内容与来源

- 端游标题、作者、试玩地址和原帖链接来自 [game.rpcx.io](https://game.rpcx.io/) 的公开目录。
- 目录缩略图保存在 `public/assets/thumbs/`，数据位于 `public/data/games.json` 与页面使用的 `public/data/games.js`。
- 游戏程序仍由各创作者原站托管；本项目展示简体中文简介，并提供前往原站的链接。作品图片和原帖版权归各自创作者/来源所有。
- 微信内置浏览器会显示“在浏览器打开”的操作提示。
- `scripts/fetch_catalog.py` 可重新抓取端游目录和缩略图。
