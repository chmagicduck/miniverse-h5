# 小游宇宙

一个支持简体中文和英文的轻量 H5 游戏发现页。页面采用浅色主题，分为手游和端游频道，默认显示手游频道。

## 频道内容

- 手游频道：GATEFRONT、BLACK RAIN。卡片点击后先展示作品详情，再通过游戏主页继续体验。
- 端游频道：收录 `game.rpcx.io` 上的 241 款社区游戏与互动作品。
- 图片资源保存在 `public/assets/`。GATEFRONT 封面保存在 `public/assets/mobile/gatefront-cover.webp`，取自该游戏公开主页。

## 本地预览

在项目目录启动一个静态服务器：

```powershell
py -3.11 -m http.server 5173
```

然后打开 `http://localhost:5173/`。也可以用 VS Code Live Server 打开 `index.html`。

## 内容与来源

- 端游标题、作者、试玩地址、热度和原帖链接来自 [game.rpcx.io](https://game.rpcx.io/) 的公开目录。
- 目录缩略图保存在 `public/assets/thumbs/`，数据位于 `public/data/games.json` 与页面使用的 `public/data/games.js`。
- 游戏程序仍由各创作者原站托管；本项目展示详情，并提供前往原站的链接。作品图片及原帖版权归各自创作者/来源所有。
- `scripts/fetch_catalog.py` 可重新抓取端游目录和缩略图。
