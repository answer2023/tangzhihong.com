#!/usr/bin/env python3
"""把公众号已发布的排版 HTML 原样搬到网站：文字、版式、图表与公众号一致。
只做网页需要的改动：来源网址可点、编号标题改成 h2、去掉“下一篇预告／留言互动”和旧目录（网站自动生成目录）。
用法：python3 tools/import-wx.py <排版.html> <slug>（沿用 src/insurance/<slug>.md 里的标题、日期等信息）
"""
import pathlib, re, sys
s = pathlib.Path(sys.argv[1]).read_text("utf8").strip(); f = pathlib.Path(__file__).resolve().parent.parent / f"src/insurance/{sys.argv[2]}.md"
n0 = len(s)
s, a = re.subn(r'<section style="[^"]*dashed #FBCD08[^"]*">(?:(?!</section>).)*?下一篇预告.*?</section>', "", s, flags=re.S)
s, b = re.subn(r'<section style="[^"]*border-top:4px solid #022A99[^"]*">(?:(?!</section>).)*?系列</span>.*?</section>', "<!--SERIES-->", s, flags=re.S)
s, c = re.subn(r'<p style="[^"]*">（公众号正文不支持外链[^<]*</p>', "", s)
s, d = re.subn(r'>(https?://[^<\s]+)</p>', r'><a href="\1" rel="noopener">\1</a></p>', s)
s, e = re.subn(r'<p style="margin:0;line-height:1.5;">(<span style="display:inline-block;width:28px.*?</span><span style="font-size:19px.*?</span>)</p>', r'<h2>\1</h2>', s, flags=re.S)
s = s.replace("\n", "")
fm = f.read_text("utf8").split("\n---\n")[0]
fm = re.sub(r"\n(points|note):[^\n]*", "", fm).replace('"insurance.njk"', '"insurance-wx.njk"')
f.write_text(fm + "\n---\n" + s + "\n", "utf8")
print("预告", a, "旧目录", b, "外链说明", c, "来源链接", d, "小标题", e, "千分位", len(re.findall(r"(?<![\d.,])\d{1,3}(?:,\d{3})+(?!\d)", re.sub(r"<[^>]+>|https?://\S+", "", s))), "待发布", s.count("待发布"), "img", s.count("<img"))
