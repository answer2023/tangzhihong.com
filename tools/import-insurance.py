#!/usr/bin/env python3
"""把公众号长文（本地 .md 正文 + 已发布的排版 .html 里的测算说明和资料来源）转成网站文章。
用法：python3 tools/import-insurance.py <保险研究目录>
清单在 tools/insurance.json。贴图文案、合规提示等内部附录不会进入网站。
"""
import html, json, pathlib, re, shutil, sys
root = pathlib.Path(sys.argv[1]); here = pathlib.Path(__file__).resolve().parent.parent
out = here / "src/insurance"; (out / "img").mkdir(parents=True, exist_ok=True)
STOP = re.compile(r"^#{2,3}\s*(附|资料来源)")
DROP = re.compile(r"^\**(下一篇预告|💬|留言互动|「.+」系列|.+系列目录|下一篇)|^【图.*占位|^本文为第.+篇。$|^注：|^\**免责声明|^---$|^文｜")
strip = lambda s: html.unescape(re.sub(r"<[^>]+>", "", s)).strip()

def tail(path):
    s = re.sub(r' style="[^"]*"', "", path.read_text("utf8")); r = []
    m = re.search(r"<section><p>附：([^<]*)</p>(.*?)</section>", s, re.S)
    if m:
        r.append(f"## 附：{m[1]}\n")
        r += [re.sub(r"</?b>|</?strong>", "**", p).replace("** ", "**") + "\n" for p in re.findall(r"<p>(.*?)</p>", m[2], re.S)]
    m = re.search(r"<p>((?:注：|免责声明).*?)</p>", s, re.S)
    note = strip(m[1]) if m else ""
    src = []
    for sec in re.findall(r"<section><p><span>\d+</span><strong>(.*?)</strong></p>(.*?)</section>", s[s.rfind("<p>资料来源</p>"):], re.S):
        ps = [strip(x) for x in re.findall(r"<p>(.*?)</p>", sec[1], re.S)]; items = []; t = ""
        for p in ps:
            if p.startswith("http"): items.append(f'<a href="{html.escape(p)}" rel="noopener">{html.escape(t or p)}</a>'); t = ""
            else:
                if t: items.append(html.escape(t))
                t = p
        if t: items.append(html.escape(t))
        src.append(f"<li><strong>{strip(sec[0])}</strong>　{'；'.join(items)}</li>")
    return r, note, src

for a in json.loads((here / "tools/insurance.json").read_text("utf8")):
    md = root / a["md"]; L = md.read_text("utf8").split("\n"); body = []; pts = []; skip = False; seen = False
    for l in L:
        if STOP.match(l): break
        if l.startswith("## "): seen = True
        q = l.startswith(">"); t = l.lstrip("> ").strip()
        if not seen and re.match(r"(\d+\.|-)\s", t): pts.append(re.sub(r"^(\d+\.|-)\s+", "", t)); continue
        if not seen and (q or l.startswith("# ") or re.match(r"^20\d\d年", l)): continue
        if DROP.match(t): skip = bool(re.search("系列", t)) and not t.startswith("注"); continue
        if skip and (t.startswith("- ") or not t): continue
        skip = False
        l = re.sub(r"^(## )(\d+)\s*[｜ ]\s*", r"\1\2　", l)
        m = re.match(r"!\[(.*?)\]\((.*?)\)", l)
        if m:
            f = a["slug"] + "-" + str(sum("/insurance/img/" in x for x in body) + 1) + ".png"
            shutil.copy(md.parent / m[2], out / "img" / f)
            cap = m[1] or a.get("captions", {}).get(pathlib.Path(m[2]).name, "")
            l = f'<figure><img src="/insurance/img/{f}" alt="{cap}" loading="lazy">' + (f"<figcaption>{cap}</figcaption>" if cap else "") + "</figure>"
        body.append(l)
    # 图题并进 figure；知识卡片、表题、资料来源行单独成样式；内部附录的引用改成读者看得到的说法
    j = "\n".join(body)
    j = re.sub(r"(<figure><img [^>]*?)alt=\"[^\"]*\"([^>]*>)(?:<figcaption>.*?</figcaption>)?</figure>\s*\n+\s*(图\d+｜[^\n]+)", lambda m: f'{m[1]}alt="{m[3]}"{m[2]}<figcaption>{m[3]}</figcaption></figure>\n', j)
    j = re.sub(r"(?m)^\**(表\d+　[^\n*]+?)\**$", r'<p class="tcap">\1</p>', j)
    j = re.sub(r"(?m)^\**(资料来源：[^\n]+?)$", r'<p class="tsrc">\1</p>', j)
    j = j.replace("见附三", "见文末资料来源").replace("和附三", "和文末资料来源").replace("见附一", "见文末测算说明")
    body = [re.sub(r"^>\s?", "> ", x) for x in j.split("\n")]
    extra, note, src = tail(root / a["html"])
    fm = {"title": a["title"], "date": a["date"], "description": a["desc"], "layout": "insurance.njk", "tags": "insurance",
          "permalink": f"/insurance/{a['slug']}.html", "nav": "insurance", "series": a["series"], "no": a["no"], "points": [re.sub(r"\*\*(.+?)\*\*", r"\1", p) for p in pts], "note": note}
    text = "---\n" + "\n".join(f"{k}: {json.dumps(v, ensure_ascii=False) if k != 'date' else v}" for k, v in fm.items()) + "\n---\n"
    text += re.sub(r"\n{3,}", "\n\n", "\n".join(body)).strip() + "\n\n" + "\n".join(extra)
    head, b = text.split("\n---\n", 1)
    b = re.sub(r"\*\*(?=\S)(.+?)(?<=\S)\*\*", r"<strong>\1</strong>", b)  # 中文标点旁的 ** 有时不生效，直接写标签
    # 知识卡片：标题 + 紧跟的列表包成 .kcard；引用块式的一段话同样处理
    b = re.sub(r"(?m)^(?:> )?(?:<strong>)?【知识卡片(?:[｜|]|】)\s*([^\n】<]+)】?(?:</strong>)?[ \t]*\n((?:\s*\n|(?:> ?)?- [^\n]*(?:\n|$)|> ?\n)*)",
               lambda m: f'<div class="kcard"><p class="kcap">知识卡片：{m[1]}</p>\n\n' + re.sub(r"(?m)^> ?", "", m[2]).strip() + "\n\n</div>\n\n", b)
    b = re.sub(r"(?m)^> <strong>【知识卡片】(.+?)</strong>\s*(.+)$", r'<div class="kcard"><p class="kcap">知识卡片：\1</p>\n\n\2\n\n</div>', b)
    b = re.sub(r'(?m)^(<p class="tsrc">)(.+)$', lambda m: m[1] + re.sub(r"\[([^\]]+)\]\((https?://[^)]+)\)", r'<a href="\2" rel="noopener">\1</a>', m[2]), b)
    b = re.sub(r"(?m)^(本文测算模型[^\n]*|计算：[^\n]*)$", r'<p class="tsrc">\1</p>', b)
    text = head + "\n---\n" + b
    if src:
        lst = '<ol class="notes-list">\n' + "\n".join(src) + "\n</ol>"
        text += f'\n<details class="notes src"{" open" if len(src) <= 8 else ""}><summary>资料来源（{len(src)}条）</summary>\n{lst}</details>\n'
    (out / (a["slug"] + ".md")).write_text(text, "utf8")
    print(a["slug"], "要点", len(pts), "来源", len(src), "千分位", len(re.findall(r"(?<![\d.,])\d{1,3}(?:,\d{3})+(?!\d)", text)), "内部字样", re.findall("贴图|合规提示|合规同事|占位|附[一二三]", text))
