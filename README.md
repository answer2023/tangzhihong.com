# tangzhihong.com

ClearSky 主站。Eleventy 静态站，零 JavaScript、零第三方请求，字体自托管。

## 日常怎么改

- **发版本**：在 `src/changelog/` 新建 `YYYY-MM-DD-<产品>-<版本>.md`，front matter 写 `date` / `product`（translate, jotbee, voicebee, mdeditor, fund）/ `version`，正文是 `- ` 列表。首页「最近更新」、`/changelog/`、`/translate/` 的版本记录都会自动更新。
- **写文章**：在 `src/` 放一个 `.md`，front matter 照 `src/why-i-build.md`（title / date / description / lede / permalink）。`/blog/`、RSS、sitemap、llms.txt 自动更新。
- **改产品信息**：`src/_data/products.json`。
- **改样式**：`src/css/site.css`，颜色和字号变量在文件开头。

## 上线

```bash
npm install          # 第一次
./tools/deploy.sh    # 构建并同步到仓库根目录
git add -A && git commit -m "..." && git push
```

GitHub Pages 从 `main` 分支根目录发布，推送即上线。

## 字体

标题字体是 Noto Serif CJK SC（= 思源宋体）600/900 的子集，分 core（站内标题已用到的字，约 90 KB）和 8 片 ext（GB2312 一级常用字，按需下载）。`tools/subset-fonts.py` 在 `npm run build` 时自动运行；机器上没有 Noto Serif CJK 源字体时会跳过，沿用 `src/fonts/` 里已有的文件。写了含生僻字的新标题想进 core，就在装有 `fonts-noto-cjk` 的机器（或 CI）上重新 build 一次。
