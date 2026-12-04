/* global React, ReactDOM, TweaksPanel, useTweaks, TweakSection, TweakRadio, TweakToggle */
const {
  useState,
  useEffect,
  useRef
} = React;
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "blue",
  "_note": "default theme: Apple blue (chosen)",
  "showMockups": true,
  "showPrinciples": true
} /*EDITMODE-END*/;
const THEME_CLASS = {
  blue: "",
  warm: "theme-warm",
  mono: "theme-mono"
};

/* ===== Icons (line SVG, SF Symbol-ish) ===== */
const Icon = ({
  name,
  size = 18
}) => {
  const stroke = "currentColor";
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke,
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };
  switch (name) {
    case "mic":
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("rect", {
        x: "9",
        y: "3",
        width: "6",
        height: "12",
        rx: "3"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M5 11a7 7 0 0 0 14 0M12 18v3"
      }));
    case "book":
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5v-17z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
      }));
    case "arrow-right":
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M5 12h14M13 6l6 6-6 6"
      }));
    case "download":
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M12 3v12m-5-5 5 5 5-5M4 21h16"
      }));
    case "sparkle":
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("path", {
        d: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"
      }));
    case "lock":
      return /*#__PURE__*/React.createElement("svg", props, /*#__PURE__*/React.createElement("rect", {
        x: "4",
        y: "11",
        width: "16",
        height: "10",
        rx: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M8 11V7a4 4 0 0 1 8 0v4"
      }));
    default:
      return null;
  }
};

/* ===== Top Nav ===== */
const Nav = () => /*#__PURE__*/React.createElement("nav", {
  className: "nav"
}, /*#__PURE__*/React.createElement("div", {
  className: "nav-inner"
}, /*#__PURE__*/React.createElement("a", {
  href: "./",
  className: "nav-logo"
}, /*#__PURE__*/React.createElement("span", {
  className: "nav-logo-mark"
}), "ClearSky"), /*#__PURE__*/React.createElement("div", {
  className: "nav-links"
}, /*#__PURE__*/React.createElement("a", {
  href: "#products"
}, "\u4EA7\u54C1"), /*#__PURE__*/React.createElement("a", {
  href: "#updates"
}, "\u66F4\u65B0"), /*#__PURE__*/React.createElement("a", {
  href: "#about"
}, "\u5173\u4E8E"), /*#__PURE__*/React.createElement("a", {
  href: "#blog"
}, "Blog"))));

/* ===== Hero with mockups ===== */
const HeroMockups = () => /*#__PURE__*/React.createElement("div", {
  className: "hero-stage",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("div", {
  className: "mock mock-jotbee"
}, /*#__PURE__*/React.createElement("div", {
  className: "mock-jotbee-bar"
}, /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null)), /*#__PURE__*/React.createElement("div", {
  className: "mock-jotbee-body"
}, /*#__PURE__*/React.createElement("div", {
  className: "mock-jotbee-date"
}, "2026 \xB7 05 \xB7 04 \xB7 MON"), /*#__PURE__*/React.createElement("div", {
  className: "mock-jotbee-title"
}, "\u5173\u4E8E\u65E9\u6668\u7684\u4E00\u676F\u5496\u5561"), /*#__PURE__*/React.createElement("div", {
  className: "mock-jotbee-line medium"
}), /*#__PURE__*/React.createElement("div", {
  className: "mock-jotbee-line"
}), /*#__PURE__*/React.createElement("div", {
  className: "mock-jotbee-line short"
}), /*#__PURE__*/React.createElement("div", {
  className: "mock-jotbee-emoji"
}, /*#__PURE__*/React.createElement("span", {
  className: "mock-jotbee-tag"
}, "\u65E5\u5E38"), /*#__PURE__*/React.createElement("span", {
  className: "mock-jotbee-tag"
}, "\u5496\u5561")))), /*#__PURE__*/React.createElement("div", {
  className: "mock mock-voicebee"
}, /*#__PURE__*/React.createElement("div", {
  className: "mock-voicebee-text"
}, "\u4ECA\u5929\u7684\u5929\u6C14\u771F\u4E0D\u9519\uFF0C\u9002\u5408\u51FA\u53BB\u8D70\u8D70", /*#__PURE__*/React.createElement("span", {
  className: "mock-voicebee-cursor"
})), /*#__PURE__*/React.createElement("div", {
  className: "mock-voicebee-bottom"
}, /*#__PURE__*/React.createElement("div", {
  className: "mock-voicebee-wave"
}, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null)), /*#__PURE__*/React.createElement("div", {
  className: "mock-voicebee-kbd"
}, "fn"))));
const Hero = ({
  showMockups
}) => /*#__PURE__*/React.createElement("section", {
  className: "section section-dark"
}, /*#__PURE__*/React.createElement("div", {
  className: "section-inner"
}, /*#__PURE__*/React.createElement("div", {
  className: "hero",
  style: !showMockups ? {
    gridTemplateColumns: "1fr",
    textAlign: "center"
  } : undefined
}, /*#__PURE__*/React.createElement("div", {
  className: "hero-text"
}, /*#__PURE__*/React.createElement("div", {
  className: "eyebrow"
}, "\u72EC\u7ACB\u5DE5\u4F5C\u5BA4 \xB7 \u4E00\u4EBA + AI"), /*#__PURE__*/React.createElement("h1", {
  className: "headline-hero"
}, "\u4E0D\u4F1A\u5199\u4EE3\u7801\uFF0C", /*#__PURE__*/React.createElement("br", null), "\u4F46\u77E5\u9053\u81EA\u5DF1\u8981\u4EC0\u4E48\u3002"), /*#__PURE__*/React.createElement("p", {
  className: "subtitle",
  style: !showMockups ? {
    marginLeft: "auto",
    marginRight: "auto"
  } : undefined
}, "\u6211\u662F ClearSky\u3002\u7528 AI \u505A\u51FA\u4E86\u81EA\u5DF1\u9700\u8981\u7684\u5DE5\u5177\uFF0C\u5DF2\u4E0A\u67B6 App Store\u3002"), /*#__PURE__*/React.createElement("div", {
  className: "hero-meta"
}, /*#__PURE__*/React.createElement("a", {
  href: "#products",
  className: "btn btn-primary"
}, "\u67E5\u770B\u4F5C\u54C1", /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-right",
  size: 14
})), /*#__PURE__*/React.createElement("a", {
  href: "#about",
  className: "btn btn-ghost"
}, "\u5173\u4E8E\u6211"), /*#__PURE__*/React.createElement("span", {
  className: "hero-stat"
}, /*#__PURE__*/React.createElement("span", {
  className: "hero-stat-dot"
}), "5 \u6B3E\u4EA7\u54C1\u5728\u7EBF \xB7 \u6301\u7EED\u66F4\u65B0"))), showMockups && /*#__PURE__*/React.createElement(HeroMockups, null))));

/* ===== Films(作品卡片上的「观看影片」+ 弹出播放层) ===== */
const FILMS = {
  translate: {
    title: "ClearSky 双语翻译",
    tagline: "外文网页、外文视频，一个插件读懂。",
    src: "assets/films/translate.mp4",
    poster: "assets/films/translate-poster.jpg"
  },
  jotbee: {
    title: "JotBee",
    tagline: "随手记录，酿造生活。",
    src: "assets/films/jotbee.mp4",
    poster: "assets/films/jotbee-poster.jpg"
  }
};
const FilmLink = ({
  film
}) => {
  // 卡片整体是 <a>,这里拦住点击,不跳转
  const open = e => {
    e.preventDefault();
    e.stopPropagation();
    window.dispatchEvent(new CustomEvent("open-film", {
      detail: film
    }));
  };
  return /*#__PURE__*/React.createElement("span", {
    className: "product-tile-film",
    role: "button",
    tabIndex: 0,
    onClick: open,
    onKeyDown: e => {
      if (e.key === "Enter" || e.key === " ") open(e);
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: 12,
    cy: 12,
    r: 10.5,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5
  }), /*#__PURE__*/React.createElement("path", {
    d: "M10 8.2v7.6l6-3.8z",
    fill: "currentColor"
  })), "观看影片");
};
const FilmModal = () => {
  const [film, setFilm] = useState(null);
  useEffect(() => {
    const open = e => setFilm(e.detail);
    const key = e => {
      if (e.key === "Escape") setFilm(null);
    };
    window.addEventListener("open-film", open);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("open-film", open);
      window.removeEventListener("keydown", key);
    };
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = film ? "hidden" : "";
  }, [film]);
  if (!film || !FILMS[film]) return null;
  const f = FILMS[film];
  return /*#__PURE__*/React.createElement("div", {
    className: "film-overlay",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": f.title + " 影片",
    onClick: () => setFilm(null)
  }, /*#__PURE__*/React.createElement("button", {
    className: "film-close",
    "aria-label": "关闭影片",
    onClick: () => setFilm(null)
  }, "\xD7"), /*#__PURE__*/React.createElement("video", {
    className: "film-video",
    src: f.src,
    poster: f.poster,
    controls: true,
    autoPlay: true,
    playsInline: true,
    onClick: e => e.stopPropagation()
  }));
};

const PlayGlyph = ({
  size = 18
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M8 5.5v13l11-6.5z",
  fill: "currentColor"
}));
const FilmCard = ({
  film
}) => {
  const ref = useRef(null);
  const f = FILMS[film];
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true; // React 不会可靠地写出 muted 属性,自动播放前手动设置
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) v.play().catch(() => {});else v.pause();
      });
    }, {
      threshold: 0.35
    });
    obs.observe(v);
    return () => obs.disconnect();
  }, []);
  const open = () => window.dispatchEvent(new CustomEvent("open-film", {
    detail: film
  }));
  return /*#__PURE__*/React.createElement("div", {
    className: "film-card fade-in",
    role: "button",
    tabIndex: 0,
    "aria-label": "播放 " + f.title + " 影片（有声）",
    onClick: open,
    onKeyDown: e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "film-card-frame"
  }, /*#__PURE__*/React.createElement("video", {
    ref: ref,
    src: f.src,
    poster: f.poster,
    muted: true,
    loop: true,
    playsInline: true,
    preload: "metadata"
  }), /*#__PURE__*/React.createElement("span", {
    className: "film-card-play"
  }, /*#__PURE__*/React.createElement(PlayGlyph, {
    size: 16
  }), "有声播放")), /*#__PURE__*/React.createElement("h3", null, f.title), /*#__PURE__*/React.createElement("p", null, f.tagline));
};
const Films = () => /*#__PURE__*/React.createElement("section", {
  id: "films",
  className: "section section-films"
}, /*#__PURE__*/React.createElement("div", {
  className: "section-inner center"
}, /*#__PURE__*/React.createElement("div", {
  className: "eyebrow"
}, "影片"), /*#__PURE__*/React.createElement("h2", {
  className: "headline-section"
}, "30 秒，看个大概。"), /*#__PURE__*/React.createElement("p", {
  className: "subtitle"
}, "先看再读。点开有声音。"), /*#__PURE__*/React.createElement("div", {
  className: "films-grid"
}, /*#__PURE__*/React.createElement(FilmCard, {
  film: "translate"
}), /*#__PURE__*/React.createElement(FilmCard, {
  film: "jotbee"
}))));

/* ===== Products ===== */
const Products = () => /*#__PURE__*/React.createElement("section", {
  id: "products",
  className: "section section-white"
}, /*#__PURE__*/React.createElement("div", {
  className: "section-inner"
}, /*#__PURE__*/React.createElement("div", {
  className: "eyebrow"
}, "\u4F5C\u54C1"), /*#__PURE__*/React.createElement("h2", {
  className: "headline-section"
}, "五个工具，一个工作室。"), /*#__PURE__*/React.createElement("p", {
  className: "subtitle"
}, "\u4E3A\u81EA\u5DF1\u9020\u7684\u4E1C\u897F\uFF0C\u6700\u540E\u4E5F\u5E2E\u5230\u4E86\u522B\u4EBA\u3002"), /*#__PURE__*/React.createElement("div", {
  className: "products-grid"
}, /*#__PURE__*/React.createElement("a", {
  href: "translate/",
  className: "product-tile product-tile-wide"
}, /*#__PURE__*/React.createElement("div", {
  className: "product-tile-head"
}, /*#__PURE__*/React.createElement("img", {
  src: "assets/translate-icon.png",
  alt: "",
  className: "product-tile-icon"
}), /*#__PURE__*/React.createElement("div", {
  className: "product-tile-meta"
}, /*#__PURE__*/React.createElement("h3", null, "ClearSky 双语翻译"), /*#__PURE__*/React.createElement("span", {
  className: "product-tile-platform"
}, "Chrome 插件 \xB7 已上架"))), /*#__PURE__*/React.createElement("div", {
  className: "product-tile-tagline"
}, "外文网页、外文视频，一个插件读懂。"), /*#__PURE__*/React.createElement("p", {
  className: "product-tile-desc"
}, "网页双语对照或整页只看译文，一键切换；YouTube 字幕自动变成中英双语。可接 DeepSeek、通义千问等大模型，也能零配置免费用。"), /*#__PURE__*/React.createElement("div", {
  className: "product-tile-features"
}, /*#__PURE__*/React.createElement("span", null, "双语对照"), /*#__PURE__*/React.createElement("span", null, "仅显示译文"), /*#__PURE__*/React.createElement("span", null, "视频双语字幕"), /*#__PURE__*/React.createElement("span", null, "大模型翻译")), /*#__PURE__*/React.createElement("div", {
  className: "product-tile-actions"
}, /*#__PURE__*/React.createElement("span", {
  className: "product-tile-cta"
}, "了解更多 ", /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-right",
  size: 14
})), /*#__PURE__*/React.createElement(FilmLink, {
  film: "translate"
}))), /*#__PURE__*/React.createElement("a", {
  href: "https://md.tangzhihong.com/",
  className: "product-tile"
}, /*#__PURE__*/React.createElement("div", {
  className: "product-tile-head"
}, /*#__PURE__*/React.createElement("img", {
  src: "assets/mdeditor-icon.png",
  alt: "",
  className: "product-tile-icon"
}), /*#__PURE__*/React.createElement("div", {
  className: "product-tile-meta"
}, /*#__PURE__*/React.createElement("h3", null, "MD 编辑器"), /*#__PURE__*/React.createElement("span", {
  className: "product-tile-platform"
}, "Web \xB7 云同步"))), /*#__PURE__*/React.createElement("div", {
  className: "product-tile-tagline"
}, "Markdown 进，公众号出。"), /*#__PURE__*/React.createElement("p", {
  className: "product-tile-desc"
}, "微信公众号排版编辑器。左手 Markdown，右手成稿，一键复制到公众号、知乎、掘金，文章云端同步。"), /*#__PURE__*/React.createElement("div", {
  className: "product-tile-features"
}, /*#__PURE__*/React.createElement("span", null, "公众号排版"), /*#__PURE__*/React.createElement("span", null, "知乎 / 掘金"), /*#__PURE__*/React.createElement("span", null, "云同步"), /*#__PURE__*/React.createElement("span", null, "GitHub 登录")), /*#__PURE__*/React.createElement("span", {
  className: "product-tile-cta"
}, "立即使用 ", /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-right",
  size: 14
}))), /*#__PURE__*/React.createElement("a", {
  href: "https://voicebee.tangzhihong.com/",
  className: "product-tile"
}, /*#__PURE__*/React.createElement("div", {
  className: "product-tile-head"
}, /*#__PURE__*/React.createElement("img", {
  src: "assets/voicebee-icon.png",
  alt: "",
  className: "product-tile-icon"
}), /*#__PURE__*/React.createElement("div", {
  className: "product-tile-meta"
}, /*#__PURE__*/React.createElement("h3", null, "VoiceBee"), /*#__PURE__*/React.createElement("span", {
  className: "product-tile-platform"
}, "macOS \xB7 \u656C\u8BF7\u671F\u5F85"))), /*#__PURE__*/React.createElement("div", {
  className: "product-tile-tagline"
}, "\u6309\u4F4F\u8BF4\u8BDD\uFF0C\u677E\u5F00\u8F93\u5165\u3002"), /*#__PURE__*/React.createElement("p", {
  className: "product-tile-desc"
}, "macOS \u539F\u751F\u8BED\u97F3\u8F93\u5165\u6CD5\u3002\u6D41\u5F0F\u8BC6\u522B\uFF0CAI \u6DA6\u8272\uFF0C\u9009\u4E2D\u5373\u7FFB\u8BD1\u3002\u4EFB\u4F55 App \u4EFB\u4F55\u8F93\u5165\u6846\u53EF\u7528\u3002"), /*#__PURE__*/React.createElement("div", {
  className: "product-tile-features"
}, /*#__PURE__*/React.createElement("span", null, "5 \u79CD\u8BED\u8A00"), /*#__PURE__*/React.createElement("span", null, "\u5168\u5C40\u5FEB\u6377\u952E"), /*#__PURE__*/React.createElement("span", null, "可离线识别"), /*#__PURE__*/React.createElement("span", null, "AI \u6DA6\u8272")), /*#__PURE__*/React.createElement("span", {
  className: "product-tile-cta"
}, "\u4E86\u89E3\u66F4\u591A ", /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-right",
  size: 14
}))), /*#__PURE__*/React.createElement("a", {
  href: "https://jotbee.app",
  className: "product-tile"
}, /*#__PURE__*/React.createElement("div", {
  className: "product-tile-head"
}, /*#__PURE__*/React.createElement("img", {
  src: "assets/jotbee-icon.png",
  alt: "",
  className: "product-tile-icon"
}), /*#__PURE__*/React.createElement("div", {
  className: "product-tile-meta"
}, /*#__PURE__*/React.createElement("h3", null, "JotBee"), /*#__PURE__*/React.createElement("span", {
  className: "product-tile-platform"
}, "iOS \xB7 macOS \xB7 v1.4.1"))), /*#__PURE__*/React.createElement("div", {
  className: "product-tile-tagline"
}, "\u968F\u624B\u8BB0\u5F55\uFF0C\u917F\u9020\u751F\u6D3B\u3002"), /*#__PURE__*/React.createElement("p", {
  className: "product-tile-desc"
}, "\u5373\u5F00\u5373\u5199\u7684\u65E5\u8BB0\u672C\u3002\u539F\u751F SwiftUI\uFF0C\u79D2\u5F00\u79D2\u5199\u3002iCloud \u7167\u7247\u540C\u6B65\uFF0CAI Reflect \u6E29\u6696\u56DE\u5E94\u3002"), /*#__PURE__*/React.createElement("div", {
  className: "product-tile-features"
}, /*#__PURE__*/React.createElement("span", null, "iOS + macOS"), /*#__PURE__*/React.createElement("span", null, "iCloud \u540C\u6B65"), /*#__PURE__*/React.createElement("span", null, "5 \u79CD AI \u5F15\u64CE"), /*#__PURE__*/React.createElement("span", null, "早期用户 Plus 永久免费")), /*#__PURE__*/React.createElement("div", {
  className: "product-tile-actions"
}, /*#__PURE__*/React.createElement("span", {
  className: "product-tile-cta"
}, "\u4E86\u89E3\u66F4\u591A ", /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-right",
  size: 14
})), /*#__PURE__*/React.createElement(FilmLink, {
  film: "jotbee"
}))), /*#__PURE__*/React.createElement("a", {
  href: "https://fund.jotbee.app",
  className: "product-tile"
}, /*#__PURE__*/React.createElement("div", {
  className: "product-tile-head"
}, /*#__PURE__*/React.createElement("img", {
  src: "assets/funddx-icon.png",
  alt: "",
  className: "product-tile-icon"
}), /*#__PURE__*/React.createElement("div", {
  className: "product-tile-meta"
}, /*#__PURE__*/React.createElement("h3", null, "\u57FA\u91D1\u8BCA\u65AD"), /*#__PURE__*/React.createElement("span", {
  className: "product-tile-platform"
}, "Web \xB7 \u6388\u6743\u5185\u6D4B"))), /*#__PURE__*/React.createElement("div", {
  className: "product-tile-tagline"
}, "\u6362 / \u89C2\u5BDF / \u7559\uFF0C\u7ED9\u5230\u80FD\u884C\u52A8\u7684\u7ED3\u8BBA\u3002"), /*#__PURE__*/React.createElement("p", {
  className: "product-tile-desc"
}, "\u89C4\u5219\u5316\u57FA\u91D1\u4F53\u68C0\u5DE5\u5177\uFF1A\u5355\u57FA\u91D1\u591A\u7EF4\u6253\u5206\u3001\u7EC4\u5408\u91CD\u5408\u5EA6\u3001\u5386\u53F2\u56DE\u6D4B\u4E0E\u5E02\u573A\u6E29\u5EA6\u3002\u6570\u636E\u6765\u81EA\u516C\u5F00\u6E20\u9053\uFF0C\u8BDA\u5B9E\u6807\u6CE8\u6BCF\u4E00\u5904\u5C40\u9650\u3002"), /*#__PURE__*/React.createElement("div", {
  className: "product-tile-features"
}, /*#__PURE__*/React.createElement("span", null, "\u5355\u57FA\u91D1\u8BCA\u65AD"), /*#__PURE__*/React.createElement("span", null, "\u7EC4\u5408\u4F53\u68C0"), /*#__PURE__*/React.createElement("span", null, "\u5386\u53F2\u56DE\u6D4B"), /*#__PURE__*/React.createElement("span", null, "\u5E02\u573A\u6E29\u5EA6")), /*#__PURE__*/React.createElement("span", {
  className: "product-tile-cta"
}, "\u4E86\u89E3\u66F4\u591A ", /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-right",
  size: 14
}))))));

/* ===== Updates timeline ===== */
const Updates = () => /*#__PURE__*/React.createElement("section", {
  id: "updates",
  className: "section section-light"
}, /*#__PURE__*/React.createElement("div", {
  className: "section-inner"
}, /*#__PURE__*/React.createElement("div", {
  className: "eyebrow"
}, "\u6700\u65B0\u52A8\u6001"), /*#__PURE__*/React.createElement("h2", {
  className: "headline-section"
}, "\u4E00\u76F4\u5728\u8FED\u4EE3\u3002"), /*#__PURE__*/React.createElement("p", {
  className: "subtitle"
}, "\u6BCF\u4E00\u6B21\u66F4\u65B0\u90FD\u6765\u81EA\u771F\u5B9E\u4F7F\u7528\u4E2D\u7684\u75D2\u70B9\u3002"), /*#__PURE__*/React.createElement("div", {
  className: "updates-timeline"
}, /*#__PURE__*/React.createElement("div", {
  className: "update-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "update-date"
}, "即将上线"), /*#__PURE__*/React.createElement("div", {
  className: "update-content"
}, /*#__PURE__*/React.createElement("h3", null, "JotBee ", /*#__PURE__*/React.createElement("span", {
  className: "update-version"
}, "v1.5.0（审核中）")), /*#__PURE__*/React.createElement("ul", {
  className: "update-list"
}, /*#__PURE__*/React.createElement("li", null, "四种照片排版：经典、竖列、拍立得、杂志，同一篇日记换一种排法"), /*#__PURE__*/React.createElement("li", null, "单张照片可以点赞、加星标、写评论，加了星标的照片集中在「我的收藏」"), /*#__PURE__*/React.createElement("li", null, "PDF 导出更好看：第一张照片做封面，照片不裁切，一组照片不拆页"), /*#__PURE__*/React.createElement("li", null, "更流畅：iPhone 和 Mac 滚动、打字、打开笔记本都更顺，照片多也不卡"), /*#__PURE__*/React.createElement("li", null, "推出 JotBee Plus；付费版上线前下载的用户是早期用户，Plus 永久免费，App 自动识别")))), /*#__PURE__*/React.createElement("div", {
  className: "update-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "update-date"
}, "2026.11.02"), /*#__PURE__*/React.createElement("div", {
  className: "update-content"
}, /*#__PURE__*/React.createElement("h3", null, "JotBee ", /*#__PURE__*/React.createElement("span", {
  className: "update-version"
}, "v1.4.1")), /*#__PURE__*/React.createElement("ul", {
  className: "update-list"
}, /*#__PURE__*/React.createElement("li", null, "9 种界面语言，在设置里随时切换，选完立即生效"), /*#__PURE__*/React.createElement("li", null, "PDF 可以按月或按季度分段导出，带进度、可取消"), /*#__PURE__*/React.createElement("li", null, "正文字体可以自己选；日记时间可以改，同一天的先后顺序也能调"), /*#__PURE__*/React.createElement("li", null, "AI 回顾有 6 种风格可选，也能写自己的提示词")))), /*#__PURE__*/React.createElement("div", {
  className: "update-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "update-date"
}, "2026.10.26"), /*#__PURE__*/React.createElement("div", {
  className: "update-content"
}, /*#__PURE__*/React.createElement("h3", null, "JotBee ", /*#__PURE__*/React.createElement("span", {
  className: "update-version"
}, "v1.4.0")), /*#__PURE__*/React.createElement("ul", {
  className: "update-list"
}, /*#__PURE__*/React.createElement("li", null, "录音：日记里可以录一段或几段语音，iPhone 和 Mac 都能录、能听，随 iCloud 同步"), /*#__PURE__*/React.createElement("li", null, "记录地址：在设置里打开「记录地址」，新日记会记下所在的街道和城市"), /*#__PURE__*/React.createElement("li", null, "移动日记：日记可以移到其他笔记本，Mac 上直接把卡片拖到侧栏"), /*#__PURE__*/React.createElement("li", null, "看照片：点照片直接看大图，可以放大、左右翻页、保存到相册")))), /*#__PURE__*/React.createElement("div", {
  className: "update-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "update-date"
}, "2026.10.19"), /*#__PURE__*/React.createElement("div", {
  className: "update-content"
}, /*#__PURE__*/React.createElement("h3", null, "JotBee ", /*#__PURE__*/React.createElement("span", {
  className: "update-version"
}, "v1.3.0")), /*#__PURE__*/React.createElement("ul", {
  className: "update-list"
}, /*#__PURE__*/React.createElement("li", null, "全文搜索：正文和标签都能搜"), /*#__PURE__*/React.createElement("li", null, "标签筛选：点一下只看某个标签，可以多选组合"), /*#__PURE__*/React.createElement("li", null, "带图日记更流畅：照片后台处理，不卡顿"), /*#__PURE__*/React.createElement("li", null, "Mac 版焕新设计：搜索收进标题栏放大镜（⌘F），字号回到系统默认，字号和配色统一放进设置")))), /*#__PURE__*/React.createElement("div", {
  className: "update-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "update-date"
}, "2026.10.11"), /*#__PURE__*/React.createElement("div", {
  className: "update-content"
}, /*#__PURE__*/React.createElement("h3", null, "ClearSky 双语翻译 ", /*#__PURE__*/React.createElement("span", {
  className: "update-version"
}, "v1.0.5")), /*#__PURE__*/React.createElement("ul", {
  className: "update-list"
}, /*#__PURE__*/React.createElement("li", null, "视频字幕的原文颜色也可以自定义，白色原文被画面挡住时可以换一种颜色"), /*#__PURE__*/React.createElement("li", null, "优化视频双语字幕的性能，减少播放时的后台运算")))), /*#__PURE__*/React.createElement("div", {
  className: "update-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "update-date"
}, "2026.10.06"), /*#__PURE__*/React.createElement("div", {
  className: "update-content"
}, /*#__PURE__*/React.createElement("h3", null, "ClearSky 双语翻译 ", /*#__PURE__*/React.createElement("span", {
  className: "update-version"
}, "v1.0.4")), /*#__PURE__*/React.createElement("ul", {
  className: "update-list"
}, /*#__PURE__*/React.createElement("li", null, "修复论文摘要等正文里夹着引用标记时，整段不翻译的问题")))), /*#__PURE__*/React.createElement("div", {
  className: "update-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "update-date"
}, "2026.10.05"), /*#__PURE__*/React.createElement("div", {
  className: "update-content"
}, /*#__PURE__*/React.createElement("h3", null, "VoiceBee ", /*#__PURE__*/React.createElement("span", {
  className: "update-version"
}, "v1.3.3")), /*#__PURE__*/React.createElement("ul", {
  className: "update-list"
}, /*#__PURE__*/React.createElement("li", null, "\u53E3\u8FF0\u7FFB\u8BD1\u5931\u8D25\u65F6\uFF0C\u60AC\u6D6E\u7A97\u4F1A\u76F4\u63A5\u63D0\u793A\u539F\u56E0\uFF0C\u4E0D\u518D\u6084\u6084\u8F93\u51FA\u539F\u6587"), /*#__PURE__*/React.createElement("li", null, "WhisperKit \u5F15\u64CE\uFF1A\u4FEE\u590D\u53E5\u5C3E\u4E22\u5B57\u3001\u77ED\u53E5\u8BC6\u522B\u4E0D\u51FA\u7684\u95EE\u9898\uFF0C\u51FA\u5B57\u660E\u663E\u52A0\u5FEB"), /*#__PURE__*/React.createElement("li", null, "WhisperKit \u73B0\u6807\u6CE8\u4E3A\u5B9E\u9A8C\u6027\u5F15\u64CE\uFF0C\u65E5\u5E38\u4F7F\u7528\u5EFA\u8BAE\u9009\u5185\u7F6E\u5F15\u64CE")))), /*#__PURE__*/React.createElement("div", {
  className: "update-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "update-date"
}, "2026.10.04"), /*#__PURE__*/React.createElement("div", {
  className: "update-content"
}, /*#__PURE__*/React.createElement("h3", null, "VoiceBee ", /*#__PURE__*/React.createElement("span", {
  className: "update-version"
}, "v1.3.2")), /*#__PURE__*/React.createElement("ul", {
  className: "update-list"
}, /*#__PURE__*/React.createElement("li", null, "\u4FEE\u590D\u8BF4\u5B8C\u8BDD\u540E\u6700\u540E\u4E00\u4E24\u4E2A\u5B57\u5076\u5C14\u6CA1\u6709\u4E0A\u5C4F\u7684\u95EE\u9898")))), /*#__PURE__*/React.createElement("div", {
  className: "update-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "update-date"
}, "2026.10.02"), /*#__PURE__*/React.createElement("div", {
  className: "update-content"
}, /*#__PURE__*/React.createElement("h3", null, "ClearSky 双语翻译 ", /*#__PURE__*/React.createElement("span", {
  className: "update-version"
}, "v1.0.3")), /*#__PURE__*/React.createElement("ul", {
  className: "update-list"
}, /*#__PURE__*/React.createElement("li", null, "新增微软免费翻译，与谷歌互为备份，国内通常无需代理"), /*#__PURE__*/React.createElement("li", null, "支持 YouTube 直播双语字幕"), /*#__PURE__*/React.createElement("li", null, "原文、译文字号分开调节，全屏字幕不再变大")))), /*#__PURE__*/React.createElement("div", {
  className: "update-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "update-date"
}, "2026.10.01"), /*#__PURE__*/React.createElement("div", {
  className: "update-content"
}, /*#__PURE__*/React.createElement("h3", null, "ClearSky 双语翻译 ", /*#__PURE__*/React.createElement("span", {
  className: "update-version"
}, "v1.0.1")), /*#__PURE__*/React.createElement("ul", {
  className: "update-list"
}, /*#__PURE__*/React.createElement("li", null, "新作品：Chrome 双语翻译插件，已提交应用商店审核"), /*#__PURE__*/React.createElement("li", null, "网页双语对照 / 仅显示译文一键切换，YouTube 双语字幕"), /*#__PURE__*/React.createElement("li", null, "权限按需申请：只在你操作时访问当前网页")))), /*#__PURE__*/React.createElement("div", {
  className: "update-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "update-date"
}, "2026.09.24"), /*#__PURE__*/React.createElement("div", {
  className: "update-content"
}, /*#__PURE__*/React.createElement("h3", null, "VoiceBee ", /*#__PURE__*/React.createElement("span", {
  className: "update-version"
}, "v1.3.1")), /*#__PURE__*/React.createElement("ul", {
  className: "update-list"
}, /*#__PURE__*/React.createElement("li", null, "\u677E\u5F00\u5FEB\u6377\u952E\u540E\u7EE7\u7EED\u6536\u97F3\u7EA6 0.3 \u79D2\uFF0C\u5C3E\u5B57\u4E0D\u518D\u88AB\u622A\u65AD"), /*#__PURE__*/React.createElement("li", null, "\u65B0\u589E\u9690\u79C1\u8BF4\u660E\u9875\uFF0C\u6570\u636E\u53BB\u5411\u4E00\u76EE\u4E86\u7136"), /*#__PURE__*/React.createElement("li", null, "\u6743\u9650\u8BF4\u660E\u5982\u5B9E\u6807\u6CE8 Apple \u8BED\u97F3\u8BC6\u522B\u7684\u6570\u636E\u5904\u7406\u65B9\u5F0F")))), /*#__PURE__*/React.createElement("div", {
  className: "update-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "update-date"
}, "2026.08.31"), /*#__PURE__*/React.createElement("div", {
  className: "update-content"
}, /*#__PURE__*/React.createElement("h3", null, "JotBee ", /*#__PURE__*/React.createElement("span", {
  className: "update-version"
}, "v1.2.3")), /*#__PURE__*/React.createElement("ul", {
  className: "update-list"
}, /*#__PURE__*/React.createElement("li", null, "\u8865\u5199\u8FC7\u53BB\u7684\u65E5\u5B50\uFF1A\u5199\u4E4B\u524D\u5148\u9009\u65E5\u671F\uFF0C\u5DF2\u5199\u597D\u7684\u4E5F\u80FD\u6539"), /*#__PURE__*/React.createElement("li", null, "\u8865\u5199\u540E\u81EA\u52A8\u8DF3\u5230\u90A3\u4E00\u5929\uFF0C\u4E0D\u7528\u81EA\u5DF1\u5F80\u4E0B\u7FFB"), /*#__PURE__*/React.createElement("li", null, "\u754C\u9762\u7115\u65B0\uFF1A\u53BB\u6389\u533A\u5757\u786C\u5206\u9694\u7EBF\uFF0C\u6539\u7528\u7559\u767D\u4E0E\u5149\u5F71\u5206\u5C42"), /*#__PURE__*/React.createElement("li", null, "8 \u5957\u4E3B\u9898\u7684\u6587\u5B57\u5BF9\u6BD4\u5EA6\u5168\u90E8\u63D0\u5230\u65E0\u969C\u788D\u6807\u51C6")))), /*#__PURE__*/React.createElement("div", {
  className: "update-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "update-date"
}, "2026.07.18"), /*#__PURE__*/React.createElement("div", {
  className: "update-content"
}, /*#__PURE__*/React.createElement("h3", null, "基金诊断 ", /*#__PURE__*/React.createElement("span", {
  className: "update-version"
}, "v2.0")), /*#__PURE__*/React.createElement("ul", {
  className: "update-list"
}, /*#__PURE__*/React.createElement("li", null, "评分口径升级：债基 / QDII / FOF 品类分流，各用各的尺子"), /*#__PURE__*/React.createElement("li", null, "行业基金按行业指数计分，基准换沪深300全收益"), /*#__PURE__*/React.createElement("li", null, "指数估值扩容：行业 / 主题指数也有近10年 PE 分位")))), /*#__PURE__*/React.createElement("div", {
  className: "update-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "update-date"
}, "2026.06.12"), /*#__PURE__*/React.createElement("div", {
  className: "update-content"
}, /*#__PURE__*/React.createElement("h3", null, "JotBee ", /*#__PURE__*/React.createElement("span", {
  className: "update-version"
}, "v1.2.0")), /*#__PURE__*/React.createElement("ul", {
  className: "update-list"
}, /*#__PURE__*/React.createElement("li", null, "\u5199\u65e5\u8bb0\u81ea\u52a8\u8bb0\u5f55\u5f53\u65f6\u5929\u6c14\uff0c\u65f6\u95f4\u7ebf\u5929\u6c14\u56fe\u6807\u7115\u65b0"), /*#__PURE__*/React.createElement("li", null, "\u8be6\u60c5\u9875\u65b0\u589e\u5929\u6c14\u5361\u7247\uff1a\u6e29\u5ea6 \xB7 \u4f53\u611f \xB7 \u57ce\u5e02"), /*#__PURE__*/React.createElement("li", null, "\u4fee\u590d\u90e8\u5206\u60c5\u51b5\u4e0b\u5929\u6c14\u65e0\u6cd5\u83b7\u53d6\u7684\u95ee\u9898"), /*#__PURE__*/React.createElement("li", null, "AI \u52a9\u624b\u914d\u7f6e\u9519\u8bef\u65f6\u7ed9\u51fa\u660e\u786e\u63d0\u793a\uff0c\u505c\u6b62\u54cd\u5e94\u66f4\u53ca\u65f6")))), /*#__PURE__*/React.createElement("div", {
  className: "update-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "update-date"
}, "2026.05.04"), /*#__PURE__*/React.createElement("div", {
  className: "update-content"
}, /*#__PURE__*/React.createElement("h3", null, "VoiceBee ", /*#__PURE__*/React.createElement("span", {
  className: "update-version"
}, "v1.2.1")), /*#__PURE__*/React.createElement("ul", {
  className: "update-list"
}, /*#__PURE__*/React.createElement("li", null, "\u5F55\u97F3\u6D6E\u7A97\u89C6\u89C9\u7B80\u5316\uFF0C\u53BB\u9664\u591A\u4F59\u9634\u5F71"), /*#__PURE__*/React.createElement("li", null, "4 \u79CD\u8F93\u51FA\u98CE\u683C\u73B0\u5728\u7528 4 \u79CD\u989C\u8272\u533A\u5206"), /*#__PURE__*/React.createElement("li", null, "\u53CC\u51FB Fn \u5207\u6362\u98CE\u683C\u65F6\uFF0C\u63D0\u793A\u6D6E\u7A97\u7684\u989C\u8272\u4E0E\u76EE\u6807\u98CE\u683C\u4E00\u81F4")))), /*#__PURE__*/React.createElement("div", {
  className: "update-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "update-date"
}, "2026.04.24"), /*#__PURE__*/React.createElement("div", {
  className: "update-content"
}, /*#__PURE__*/React.createElement("h3", null, "JotBee ", /*#__PURE__*/React.createElement("span", {
  className: "update-version"
}, "v1.1.0")), /*#__PURE__*/React.createElement("ul", {
  className: "update-list"
}, /*#__PURE__*/React.createElement("li", null, "\u5168\u65B0\u5E94\u7528\u56FE\u6807\uFF0C\u89C6\u89C9\u66F4\u6210\u719F"), /*#__PURE__*/React.createElement("li", null, "\u7167\u7247\u652F\u6301 iCloud \u540C\u6B65\uFF0C\u8DE8\u8BBE\u5907\u65E0\u7F1D\u6D41\u52A8"), /*#__PURE__*/React.createElement("li", null, "iOS \u4E0E macOS \u53CC\u7AEF\u5DF2\u4E0A\u7EBF App Store")))), /*#__PURE__*/React.createElement("div", {
  className: "update-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "update-date"
}, "2026.04.14"), /*#__PURE__*/React.createElement("div", {
  className: "update-content"
}, /*#__PURE__*/React.createElement("h3", null, "VoiceBee ", /*#__PURE__*/React.createElement("span", {
  className: "update-version"
}, "v1.1.0")), /*#__PURE__*/React.createElement("ul", {
  className: "update-list"
}, /*#__PURE__*/React.createElement("li", null, "\u6DA6\u8272\u6A21\u5F0F\u5168\u9762\u5347\u7EA7\uFF0C\u6D41\u5F0F\u54CD\u5E94\uFF0C\u9996\u5B57 ~0.5 \u79D2\u51FA\u73B0"), /*#__PURE__*/React.createElement("li", null, "\u6D6E\u7A97\u5B9E\u65F6\u663E\u793A AI \u6DA6\u8272\u8FC7\u7A0B"), /*#__PURE__*/React.createElement("li", null, "Ollama / Claude / DeepSeek / Gemini \u5168\u5F15\u64CE\u6D41\u5F0F\u8F93\u51FA")))), /*#__PURE__*/React.createElement("div", {
  className: "update-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "update-date"
}, "2026.04.12"), /*#__PURE__*/React.createElement("div", {
  className: "update-content"
}, /*#__PURE__*/React.createElement("h3", null, "VoiceBee ", /*#__PURE__*/React.createElement("span", {
  className: "update-version"
}, "v1.0.0")), /*#__PURE__*/React.createElement("ul", {
  className: "update-list"
}, /*#__PURE__*/React.createElement("li", null, "\u65B0\u589E\u7FFB\u8BD1\u529F\u80FD\uFF0C\u9009\u4E2D\u6587\u5B57\u6309 \u2325T \u5373\u53EF\u7FFB\u8BD1"), /*#__PURE__*/React.createElement("li", null, "\u7FFB\u8BD1\u5F15\u64CE\u72EC\u7ACB\u914D\u7F6E\uFF0C\u652F\u6301\u591A\u5F15\u64CE"), /*#__PURE__*/React.createElement("li", null, "\u8BBE\u7F6E\u754C\u9762\u65B0\u589E\u7FFB\u8BD1 Tab")))))));

/* ===== About strip ===== */
const About = () => /*#__PURE__*/React.createElement("section", {
  id: "about",
  className: "section section-dark"
}, /*#__PURE__*/React.createElement("div", {
  className: "section-inner"
}, /*#__PURE__*/React.createElement("div", {
  className: "about-strip"
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "eyebrow"
}, "\u5173\u4E8E"), /*#__PURE__*/React.createElement("h2", null, "\u81EA\u5DF1\u9700\u8981\u7684\u4E1C\u897F\uFF0C", /*#__PURE__*/React.createElement("br", null), "\u81EA\u5DF1\u9020\u3002")), /*#__PURE__*/React.createElement("div", {
  className: "about-strip-aside"
}, /*#__PURE__*/React.createElement("p", null, "\u7528\u4E86\u5F88\u4E45\u7684\u65E5\u8BB0 App \u4E0D\u518D\u7EF4\u62A4\uFF0C\u5361\u987F\u5230\u6253\u4E0D\u5F00 \u2014 \u81EA\u5DF1\u9020\u4E86\u4E00\u4E2A\u3002"), /*#__PURE__*/React.createElement("p", null, "\u8DDF AI \u5BF9\u8BDD\u5168\u9760\u6253\u5B57\uFF0C\u6548\u7387\u592A\u4F4E\uFF0C\u73B0\u6709\u8BED\u97F3\u8F93\u5165\u6CD5\u53C8\u4E0D\u4FE1\u4EFB \u2014 \u53C8\u9020\u4E86\u4E00\u4E2A\u3002"), /*#__PURE__*/React.createElement("p", null, "\u6211\u7ED9\u81EA\u5DF1\u7684\u5B9A\u4F4D\u4ECE\u6765\u4E0D\u662F\u7A0B\u5E8F\u5458\uFF0C\u800C\u662F\u4EA7\u54C1\u7ECF\u7406\u3002AI \u662F\u6211\u7684\u642D\u6863\u3002"), /*#__PURE__*/React.createElement("a", {
  href: "blog/why-i-build.html",
  className: "link-arrow"
}, "\u6211\u7684\u6545\u4E8B ", /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-right",
  size: 14
}))))));

/* ===== Principles ===== */
const Principles = () => /*#__PURE__*/React.createElement("section", {
  className: "section section-white",
  style: {
    paddingTop: "0",
    paddingBottom: "120px"
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "section-inner"
}, /*#__PURE__*/React.createElement("div", {
  className: "principles"
}, /*#__PURE__*/React.createElement("div", {
  className: "principle"
}, /*#__PURE__*/React.createElement("div", {
  className: "principle-num"
}, "01"), /*#__PURE__*/React.createElement("h3", null, "\u9700\u6C42\u9A71\u52A8"), /*#__PURE__*/React.createElement("p", null, "\u6BCF\u4E2A\u4EA7\u54C1\u90FD\u6765\u81EA\u771F\u5B9E\u7684\u75DB\u70B9\uFF0C\u4E0D\u662F\"\u60F3\u505A\u4E2A App \u8BD5\u8BD5\"\u3002")), /*#__PURE__*/React.createElement("div", {
  className: "principle"
}, /*#__PURE__*/React.createElement("div", {
  className: "principle-num"
}, "02"), /*#__PURE__*/React.createElement("h3", null, "\u9690\u79C1\u4FE1\u4EF0"), /*#__PURE__*/React.createElement("p", null, "\u4E0D\u4FE1\u4EFB\u5927\u5382\u7684\u8BED\u97F3\u5904\u7406\uFF0C\u6240\u4EE5\u81EA\u5DF1\u9020\u3002\u6570\u636E\u7559\u5728\u4F60\u7684\u8BBE\u5907\u4E0A\u3002")), /*#__PURE__*/React.createElement("div", {
  className: "principle"
}, /*#__PURE__*/React.createElement("div", {
  className: "principle-num"
}, "03"), /*#__PURE__*/React.createElement("h3", null, "\u5BA1\u7F8E\u5E95\u7EBF"), /*#__PURE__*/React.createElement("p", null, "\u4E0D\u597D\u770B\u7684\u4E1C\u897F\u6211\u81EA\u5DF1\u90FD\u4E0D\u7528\u3002\u754C\u9762\u7F8E\u89C2\u662F\u5E95\u7EBF\uFF0C\u4E0D\u662F\u52A0\u5206\u9879\u3002")), /*#__PURE__*/React.createElement("div", {
  className: "principle"
}, /*#__PURE__*/React.createElement("div", {
  className: "principle-num"
}, "04"), /*#__PURE__*/React.createElement("h3", null, "\u4E00\u4EBA\u56E2\u961F"), /*#__PURE__*/React.createElement("p", null, "\u4E00\u4E2A\u4EBA + \u4E00\u4E2A AI\uFF0C\u4ECE\u60F3\u6CD5\u5230\u4E0A\u67B6 App Store\u3002")))));

/* ===== Blog ===== */
const Blog = () => /*#__PURE__*/React.createElement("section", {
  id: "blog",
  className: "section section-light"
}, /*#__PURE__*/React.createElement("div", {
  className: "section-inner"
}, /*#__PURE__*/React.createElement("div", {
  className: "eyebrow"
}, "Blog"), /*#__PURE__*/React.createElement("h2", {
  className: "headline-section"
}, "\u4E00\u4E2A\u975E\u7A0B\u5E8F\u5458\u7684\u9020\u7269\u7B14\u8BB0\u3002"), /*#__PURE__*/React.createElement("p", {
  className: "subtitle"
}, "\u4E0D\u5B9A\u671F\u66F4\u65B0\uFF0C\u5199\u70B9\u60F3\u6CD5\u548C\u8FC7\u7A0B\u3002"), /*#__PURE__*/React.createElement("div", {
  className: "blog-list"
}, /*#__PURE__*/React.createElement("a", {
  href: "blog/calligraphy-aesthetics.html",
  className: "blog-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "blog-row-date"
}, "2026.09.26"), /*#__PURE__*/React.createElement("h3", null, "\u6D45\u8C08\u4E66\u6CD5\u5BA1\u7F8E"), /*#__PURE__*/React.createElement("span", {
  className: "blog-row-arrow"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-right",
  size: 16
}))), /*#__PURE__*/React.createElement("a", {
  href: "blog/why-i-build.html",
  className: "blog-row"
}, /*#__PURE__*/React.createElement("div", {
  className: "blog-row-date"
}, "2026.07.20"), /*#__PURE__*/React.createElement("h3", null, "\u4E0D\u4F1A\u5199\u4EE3\u7801\u7684\u4EBA\uFF0C\u4E3A\u4EC0\u4E48\u505A\u51FA\u4E86\u4E09\u4E2A\u4EA7\u54C1"), /*#__PURE__*/React.createElement("span", {
  className: "blog-row-arrow"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-right",
  size: 16
})))), /*#__PURE__*/React.createElement("div", {
  className: "blog-cta"
}, /*#__PURE__*/React.createElement("a", {
  href: "blog/",
  className: "link-arrow"
}, "\u67E5\u770B\u5168\u90E8\u6587\u7AE0 ", /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-right",
  size: 14
})))));

/* ===== Notes (replaces Quotes) ===== */
const Notes = () => /*#__PURE__*/React.createElement("section", {
  className: "section section-white"
}, /*#__PURE__*/React.createElement("div", {
  className: "section-inner"
}, /*#__PURE__*/React.createElement("div", {
  className: "eyebrow"
}, "\u5199\u5728\u4EA7\u54C1\u80CC\u540E"), /*#__PURE__*/React.createElement("h2", {
  className: "headline-section"
}, "\u4E00\u4E9B\u96F6\u788E\u7684\u7B14\u8BB0\u3002"), /*#__PURE__*/React.createElement("div", {
  className: "notes"
}, /*#__PURE__*/React.createElement("div", {
  className: "note"
}, /*#__PURE__*/React.createElement("div", {
  className: "note-num"
}, "N. 01"), /*#__PURE__*/React.createElement("p", null, "2023 \u5E74\u6211\u5B66\u4E0D\u4F1A\u5199\u4EE3\u7801\uFF0C2026 \u5E74\u6211\u53D1\u73B0\u6211\u6839\u672C\u4E0D\u9700\u8981\u4F1A\u3002")), /*#__PURE__*/React.createElement("div", {
  className: "note"
}, /*#__PURE__*/React.createElement("div", {
  className: "note-num"
}, "N. 02"), /*#__PURE__*/React.createElement("p", null, "\u9690\u79C1\u4E0D\u662F\u4E00\u4E2A\u529F\u80FD\uFF0C\u662F\u4E00\u4E2A\u5E95\u7EBF\u3002")), /*#__PURE__*/React.createElement("div", {
  className: "note"
}, /*#__PURE__*/React.createElement("div", {
  className: "note-num"
}, "N. 03"), /*#__PURE__*/React.createElement("p", null, "\u4EA7\u54C1\u4F1A\u88AB\u66F4\u597D\u7684\u4EA7\u54C1\u66FF\u4EE3\uFF0C\u4F46\u6545\u4E8B\u4E0D\u4F1A\u3002")))));

/* ===== CTA ===== */
const CTA = () => /*#__PURE__*/React.createElement("section", {
  className: "section section-dark",
  style: {
    padding: "100px 0"
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "section-inner center"
}, /*#__PURE__*/React.createElement("h2", {
  className: "headline-section"
}, "\u5F00\u59CB\u4F7F\u7528\u3002"), /*#__PURE__*/React.createElement("p", {
  className: "subtitle",
  style: {
    margin: "16px auto 0"
  }
}, "\u5927\u591A\u6570\u5DE5\u5177\u514D\u8D39\u4F7F\u7528\u3002\u6CA1\u6709\u5E7F\u544A\uFF0C\u4E0D\u6253\u6270\u3002"), /*#__PURE__*/React.createElement("div", {
  className: "cta-buttons"
}, /*#__PURE__*/React.createElement("a", {
  href: "https://voicebee.tangzhihong.com/",
  className: "btn btn-primary"
}, "VoiceBee \xB7 \u656C\u8BF7\u671F\u5F85"), /*#__PURE__*/React.createElement("a", {
  href: "https://jotbee.app",
  className: "btn btn-ghost"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "download",
  size: 14
}), "JotBee for iOS \xB7 macOS"))));

/* ===== Footer ===== */
const Footer = () => /*#__PURE__*/React.createElement("footer", {
  className: "footer"
}, /*#__PURE__*/React.createElement("div", {
  className: "footer-inner"
}, /*#__PURE__*/React.createElement("div", {
  className: "footer-brand-col"
}, /*#__PURE__*/React.createElement("div", {
  className: "footer-brand"
}, "ClearSky"), /*#__PURE__*/React.createElement("p", {
  className: "footer-tagline"
}, "\u72EC\u7ACB\u5DE5\u4F5C\u5BA4\u3002\u4E00\u4EBA + AI\uFF0C\u505A\u81EA\u5DF1\u9700\u8981\u7684\u5DE5\u5177\u3002")), /*#__PURE__*/React.createElement("div", {
  className: "footer-col"
}, /*#__PURE__*/React.createElement("h4", null, "Products"), /*#__PURE__*/React.createElement("a", {
  href: "https://voicebee.tangzhihong.com/"
}, "VoiceBee"), /*#__PURE__*/React.createElement("a", {
  href: "https://jotbee.app"
}, "JotBee"), /*#__PURE__*/React.createElement("a", {
  href: "translate/"
}, "双语翻译")), /*#__PURE__*/React.createElement("div", {
  className: "footer-col"
}, /*#__PURE__*/React.createElement("h4", null, "Resources"), /*#__PURE__*/React.createElement("a", {
  href: "blog/"
}, "Blog")), /*#__PURE__*/React.createElement("div", {
  className: "footer-col"
}, /*#__PURE__*/React.createElement("h4", null, "Contact"), /*#__PURE__*/React.createElement("a", {
  href: "privacy.html"
}, "Privacy"), /*#__PURE__*/React.createElement("a", {
  href: "mailto:xtry96@gmail.com"
}, "Email"))), /*#__PURE__*/React.createElement("div", {
  className: "footer-legal"
}, /*#__PURE__*/React.createElement("span", null, "Copyright \xA9 2026 ClearSky. All rights reserved."), /*#__PURE__*/React.createElement("a", {
  href: "privacy.html"
}, "\u9690\u79C1\u653F\u7B56")));

/* ===== Tweaks ===== */
const THEME_LABELS = ["Apple 蓝", "暖金米白", "极简黑白"];
const THEME_KEYS = ["blue", "warm", "mono"];
const Tweaks = ({
  tweaks,
  setTweak
}) => /*#__PURE__*/React.createElement(TweaksPanel, {
  title: "Tweaks"
}, /*#__PURE__*/React.createElement(TweakSection, {
  label: "\u4E3B\u9898\u8272\u8C03"
}), /*#__PURE__*/React.createElement(TweakRadio, {
  label: "Accent",
  value: THEME_LABELS[THEME_KEYS.indexOf(tweaks.theme)] || THEME_LABELS[0],
  options: THEME_LABELS,
  onChange: v => setTweak("theme", THEME_KEYS[THEME_LABELS.indexOf(v)])
}), /*#__PURE__*/React.createElement(TweakSection, {
  label: "\u5E03\u5C40"
}), /*#__PURE__*/React.createElement(TweakToggle, {
  label: "Hero mockup",
  value: tweaks.showMockups,
  onChange: v => setTweak("showMockups", v)
}), /*#__PURE__*/React.createElement(TweakToggle, {
  label: "\u8BBE\u8BA1\u539F\u5219\u533A\u5757",
  value: tweaks.showPrinciples,
  onChange: v => setTweak("showPrinciples", v)
}));

/* ===== Fade-in observer ===== */
const useFadeIn = () => {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          obs.unobserve(e.target);
        }
      });
    }, {
      threshold: 0.12
    });
    document.querySelectorAll(".fade-in").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
};

/* ===== App ===== */
const App = () => {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  useFadeIn();
  useEffect(() => {
    document.body.className = THEME_CLASS[tweaks.theme] || "";
  }, [tweaks.theme]);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Nav, null), /*#__PURE__*/React.createElement(FilmModal, null), /*#__PURE__*/React.createElement("main", {
    id: "main"
  }, /*#__PURE__*/React.createElement(Hero, {
    showMockups: tweaks.showMockups
  }), /*#__PURE__*/React.createElement(Films, null), /*#__PURE__*/React.createElement(Products, null), /*#__PURE__*/React.createElement(Updates, null), /*#__PURE__*/React.createElement(About, null), tweaks.showPrinciples && /*#__PURE__*/React.createElement(Principles, null), /*#__PURE__*/React.createElement(Blog, null), /*#__PURE__*/React.createElement(Notes, null), /*#__PURE__*/React.createElement(CTA, null)), /*#__PURE__*/React.createElement(Footer, null), /*#__PURE__*/React.createElement(Tweaks, {
    tweaks: tweaks,
    setTweak: setTweak
  }));
};
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));