# 小游宇宙

一个轻量 H5 游戏发现页，收录 `game.rpcx.io` 上的 241 款社区游戏与互动作品。

## 本地预览

在项目目录启动一个静态服务器：

```powershell
py -3.11 -m http.server 5173
```

然后打开 `http://localhost:5173/`。也可以用 VS Code Live Server 打开 `index.html`。

## 内容与来源

- 游戏标题、作者、试玩地址、热度和原帖链接来自 [game.rpcx.io](https://game.rpcx.io/) 的公开目录。
- 239 张目录缩略图保存在 `public/assets/thumbs/`，目录数据保存在 `public/data/games.json` 与页面使用的 `public/data/games.js`。
- 游戏程序仍由各创作者原站托管；点击卡片先显示作品详情，再通过“前往原站试玩”打开游戏。
- `scripts/fetch_catalog.py` 可重新抓取目录和缩略图。作品图片及原帖版权归各自创作者/来源所有。

