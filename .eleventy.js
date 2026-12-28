const crypto = require("crypto");
const fs = require("fs");
const markdownIt = require("markdown-it");
const footnote = require("markdown-it-footnote");

const pad = (n) => String(n).padStart(2, "0");

module.exports = function (eleventyConfig) {
  // CSS 改了就换地址，回访的人不会拿新页面配旧样式
  eleventyConfig.addGlobalData("cssVersion", () => {
    const hash = crypto.createHash("md5");
    for (const f of ["src/css/fonts.css", "src/css/site.css"]) hash.update(fs.readFileSync(f));
    return hash.digest("hex").slice(0, 8);
  });

  // passthrough
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/translate/*.png");
  eleventyConfig.addPassthroughCopy("src/fonts");
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/CNAME");
  eleventyConfig.addPassthroughCopy("src/robots.txt");
  eleventyConfig.addPassthroughCopy("src/.nojekyll");

  // markdown
  const md = markdownIt({ html: true, linkify: false, typographer: false }).use(footnote);
  // 脚注角标：无方括号；脚注区：标题「注释」；回链用文字，不用箭头
  md.renderer.rules.footnote_caption = (tokens, idx) => {
    let n = Number(tokens[idx].meta.id + 1).toString();
    if (tokens[idx].meta.subId > 0) n += ":" + tokens[idx].meta.subId;
    return n;
  };
  md.renderer.rules.footnote_block_open = () =>
    '<section class="notes footnotes" role="doc-endnotes"><p class="notes-title">注释</p>\n<ol class="notes-list">\n';
  md.renderer.rules.footnote_block_close = () => "</ol>\n</section>\n";
  md.renderer.rules.footnote_anchor = (tokens, idx, options, env, slf) => {
    let id = slf.rules.footnote_anchor_name(tokens, idx, options, env, slf);
    if (tokens[idx].meta.subId > 0) id += ":" + tokens[idx].meta.subId;
    return ` <a href="#fnref${id}" class="notes-back" aria-label="回到正文">回正文</a>`;
  };
  eleventyConfig.setLibrary("md", md);

  // filters
  const toDate = (d) => (d instanceof Date ? d : new Date(d));
  eleventyConfig.addFilter("dotDate", (d) => {
    d = toDate(d);
    return `${d.getUTCFullYear()}.${pad(d.getUTCMonth() + 1)}.${pad(d.getUTCDate())}`;
  });
  eleventyConfig.addFilter("rfc822", (d) => toDate(d).toUTCString());
  eleventyConfig.addFilter("newestDate", (items) => new Date(Math.max(...items.map((i) => +i.date))));
  eleventyConfig.addFilter("take", (arr, n) => arr.slice(0, n));
  eleventyConfig.addFilter("isoDate", (d) => toDate(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("stripV", (v) => String(v).replace(/^v/i, ""));
  eleventyConfig.addFilter("readMinutes", (content) => {
    const text = String(content || "").replace(/<[^>]+>/g, "");
    const cjk = (text.match(/[一-鿿]/g) || []).length;
    return Math.max(1, Math.round(cjk / 420));
  });
  eleventyConfig.addFilter("listItems", (html) =>
    [...String(html).matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => m[1].replace(/<[^>]+>/g, "").trim())
  );
  // 首页「最近更新」：前 3 条用「；」连成一句
  eleventyConfig.addFilter("sentence", (items) => {
    const parts = items.slice(0, 3).map((s) => s.trim().replace(/[。；;]+$/, ""));
    return parts.join("；") + "。";
  });
  // 首页「最近更新」：只取第一条全文；N>1 时句末加「　另有 N−1 项。」
  eleventyConfig.addFilter("firstItem", (items) => {
    const first = items[0].trim().replace(/[。；;]+$/, "") + "。";
    return items.length > 1 ? `${first}　另有 ${items.length - 1} 项。` : first;
  });
  eleventyConfig.addFilter("product", (slug, products) => products.find((p) => p.slug === slug) || {});
  // h1：最后一行包 .hl（以第一个「，」断行；没有逗号则整个标题为一行）
  eleventyConfig.addFilter("h1html", (title) => {
    const i = title.indexOf("，");
    if (i === -1) return `<span class="hl">${title}</span>`;
    return `${title.slice(0, i + 1)}<br><span class="hl">${title.slice(i + 1)}</span>`;
  });

  // 保险观察：系列查找、表格外包一层可横向滚动
  eleventyConfig.addFilter("bySeries", (id, list) => list.find((s) => s.id === id) || {});
  eleventyConfig.addFilter("inSeries", (posts, id) => (posts || []).filter((p) => p.data.series === id).sort((a, b) => a.data.no - b.data.no));
  // 表格按列数给类名；短数字单元格不折行；超过 2 列在手机上可横滑
  eleventyConfig.addFilter("wrapTables", (h) => String(h).replace(/<table>([\s\S]*?)<\/table>/g, (_, t) => {
    const cols = (t.split("</tr>")[0].match(/<th/g) || []).length;
    t = t.replace(/<td([^>]*)>([^<]{1,12})<\/td>/g, (m, a, x) => (/^[约少\d.,%—–\-+／/万亿港美日元年月 ]+$/.test(x) ? `<td${a} class="n">${x}</td>` : m));
    return `<div class="tbl c${Math.min(cols, 4)}" tabindex="0" role="region" aria-label="表格，可左右滑动"><table>${t}</table></div>`;
  }));
  // 标题：有「：」就在最后一个冒号后断行，黄底只给冒号后；否则按第一个「，」
  eleventyConfig.addFilter("h1ins", (t) => {
    let i = t.lastIndexOf("：");
    if (i === -1) i = t.indexOf("，");
    if (i === -1) return `<span class="hl">${t}</span>`;
    const head = t.slice(0, i + 1).split(/(?<=[，：])/).map((x) => `<span class="ph">${x}</span>`).join("");
    return `${head}<br><span class="hl">${t.slice(i + 1)}</span>`;
  });
  eleventyConfig.addFilter("h2num", (h) => String(h).replace(/<h2>(\d\d)　([\s\S]*?)<\/h2>/g, '<h2 class="nh"><span class="no">$1</span><span>$2</span></h2>'));
  // 同系列超过 6 篇时，只列当前篇前后各 2 篇
  eleventyConfig.addFilter("around", (list, url) => {
    if (list.length <= 6) return list;
    const i = list.findIndex((p) => p.url === url);
    const a = Math.max(0, Math.min(i - 2, list.length - 5));
    return list.slice(a, a + 5);
  });
  eleventyConfig.addFilter("neighbor", (list, url, d) => list[list.findIndex((p) => p.url === url) + d]);
  eleventyConfig.addPassthroughCopy("src/insurance/img");

  // collections
  eleventyConfig.addCollection("insurance", (api) => api.getFilteredByTag("insurance").sort((a, b) => b.date - a.date));
  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByTag("post").sort((a, b) => a.date - b.date)
  );
  eleventyConfig.addCollection("translateLog", (api) =>
    api.getFilteredByTag("changelog").filter((e) => e.data.product === "translate")
      .sort((a, b) => b.date - a.date || String(b.data.version).localeCompare(String(a.data.version), "en", { numeric: true }))
  );
  eleventyConfig.addCollection("changelogDesc", (api) =>
    api.getFilteredByTag("changelog").sort((a, b) => b.date - a.date || String(b.data.version).localeCompare(String(a.data.version), "en", { numeric: true }))
  );

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
    templateFormats: ["njk", "md", "html"],
  };
};
