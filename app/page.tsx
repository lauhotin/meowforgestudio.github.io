"use client";

import { useEffect, useRef, useState } from "react";

const languageOptions = [
  { value: "en", label: "EN", name: "English" },
  { value: "zh-Hant", label: "繁中", name: "繁體中文" },
  { value: "zh-Hans", label: "简中", name: "简体中文" },
] as const;
type Language = (typeof languageOptions)[number]["value"];

function isLanguage(value: unknown): value is Language {
  return languageOptions.some((option) => option.value === value);
}

function readLanguagePreference(): Language | null {
  const requested = new URLSearchParams(window.location.search).get("lang");
  if (isLanguage(requested)) return requested;

  try {
    const saved = localStorage.getItem("meomi-language");
    return isLanguage(saved) ? saved : null;
  } catch {
    return null;
  }
}

const Arrow = () => <span aria-hidden="true">↗</span>;
const contactEmail = "meomiforge@gmail.com";
const trailerId = "yXzrNopY_Ug";
const pressKitPath = "/press-kit/nullstride-press-kit-zh-hant.pdf";
const screenshotSource = (index: number) => index === 0 ? "/images/gameplay-01-updated.webp" : `/images/gameplay-0${index + 1}.webp`;
const times = ["00:06", "00:12", "00:18", "00:23.5", "00:31", "00:43.5"];
const copy = {
  en: {
    studio: "Meomi Forge Studio", game: "NULLSTRIDE", home: "Meomi Forge Studio home",
    games: "Games", about: "Studio", contact: "Contact", enter: "Enter the void", navigation: "Primary navigation", languageLabel: "Language",
    location: "Independent games / Hong Kong", heroA: "GAMES THAT", heroB: "LEAVE A MARK.",
    intro: "Meomi Forge Studio creates bold, kinetic worlds for players who want to feel the impact.",
    explore: "Explore our games", scroll: "SCROLL TO DISCOVER — 2026", signal: "01 / Our signal",
    manifestoA: "We forge", manifestoAccent: "strange", manifestoB: "things for the curious.",
    studioA: "Meomi Forge Studio is a Hong Kong-based indie game studio creating small but memorable interactive experiences.",
    studioB: "We believe play is not just entertainment. It is a way to breathe, reflect, and reconnect with life.",
    development: "02 / In development", motion: "ONE WORLD IN MOTION", genre: "Action / Sci-fi", status: "In development",
    presents: "Meomi Forge Studio presents", teaser: "Cut through a fractured city where every stride rewrites the rules of the fight.",
    meet: "Meet NULLSTRIDE", moveA: "MOVE", moveB: "BEYOND", moveC: "THE LINE.",
    descriptionA: " is a fast-paced sci-fi action platformer combining precision melee sword combat with high-speed, fluid parkour.",
    descriptionB: "Leap between massive structures, run along walls, and cut through corrupted machines with your blade. Venture deeper into the mysterious ",
    zone: "Null Zone", descriptionC: " in search of its hidden ", core: "Core", descriptionD: ", and uncover the secrets of this forbidden place.",
    genreLabel: "Genre", genreValue: "High-speed action", statusLabel: "Status", soon: "Coming soon", connect: "Get on the signal",
    coverAlt: "NULLSTRIDE cover featuring the silver-haired heroine and her glowing pink blade", poseAlt: "Portrait of the silver-haired NULLSTRIDE heroine",
    art: "NULLSTRIDE / CHARACTER ART", trailerTitle: "NULLSTRIDE Trailer", watchOnYouTube: "Watch on YouTube",
    readPressKit: "Read press kit (Traditional Chinese + English)", downloadPressKit: "Download PDF",
    gallery: "03 / Gameplay", galleryTitle: "Every stride. In motion.",
    galleryIntro: "Actual gameplay from NULLSTRIDE. A closer look at high-speed traversal and blade combat.",
    work: "Development footage · Work in progress", enlarge: "View full screenshot", screenshot: "Gameplay screenshot", of: "of",
    captions: ["Across the megastructure", "Into the corridor", "Vertical ascent", "Along the wall", "Above the city", "Blade impact"],
    screenshotAlts: ["The heroine leaping above an elevated industrial platform", "The heroine running through an industrial corridor", "The heroine scaling a tall orange wall", "The heroine wall-running beside an industrial structure", "The heroine traversing the side of a high-rise structure", "The heroine striking approaching mechanical enemies with her blade"],
    close: "Close screenshot", previous: "Previous screenshot", next: "Next screenshot", keyboard: "Use ← → to browse · Esc to close",
    intent: "Made with intent", statementA: "Play", statementAccent: "outside", statementB: "the expected.",
    touch: "Keep in touch", socialLabel: "Meomi Forge Studio on X", future: "Follow future transmissions from Meomi Forge Studio.",
    curious: "MADE FOR THE CURIOUS", top: "Back to top ↑",
  },
  "zh-Hant": {
    studio: "喵米遊戲工坊", game: "零域之痕", home: "喵米遊戲工坊首頁",
    games: "遊戲", about: "關於工坊", contact: "聯絡", enter: "踏入零域", navigation: "主要導覽", languageLabel: "語言",
    location: "獨立遊戲 / 香港", heroA: "打造遊戲", heroB: "留下深刻印記。",
    intro: "喵米遊戲工坊打造大膽而充滿動感的世界，為渴望感受每次衝擊的玩家而生。",
    explore: "探索我們的遊戲", scroll: "向下探索 — 2026", signal: "01 / 我們的理念",
    manifestoA: "為好奇的你", manifestoAccent: "鍛造", manifestoB: "不一樣的世界。",
    studioA: "喵米遊戲工坊是一間立足香港的獨立遊戲工作室，致力創造小巧卻令人難忘的互動體驗。",
    studioB: "我們相信，遊戲不只是娛樂，更是讓人喘息、反思，並與生活重新連結的方式。",
    development: "02 / 開發中", motion: "一個持續躍動的世界", genre: "動作 / 科幻", status: "開發中",
    presents: "喵米遊戲工坊 呈獻", teaser: "穿越支離破碎的城市，讓每一步都改寫戰鬥的規則。",
    meet: "認識《零域之痕》", moveA: "疾行", moveB: "突破", moveC: "界限。",
    descriptionA: " 是一款節奏明快的科幻動作平台遊戲，融合精準凌厲的近戰劍術與高速流暢的跑酷動作。",
    descriptionB: "在巨型建築之間飛躍穿梭、沿著牆壁疾走，以手中利刃斬破受侵蝕的機械敵人。隨著探索不斷深入，玩家將逐步踏入神秘的",
    zone: "「零域」（Null Zone）", descriptionC: "，尋找隱藏於深處的", core: "「核心」（Core）", descriptionD: "，揭開這片禁忌之地背後的秘密。",
    genreLabel: "類型", genreValue: "高速動作", statusLabel: "狀態", soon: "敬請期待", connect: "接收最新消息",
    coverAlt: "《零域之痕》封面：銀髮女主角與發光的粉紅色能量劍", poseAlt: "《零域之痕》銀髮女主角肖像",
    art: "零域之痕 / 角色插畫", trailerTitle: "《零域之痕》預告片", watchOnYouTube: "前往 YouTube 觀看",
    readPressKit: "閱讀媒體資料（繁中／英文）", downloadPressKit: "下載 PDF",
    gallery: "03 / 實機遊玩畫面", galleryTitle: "每一步，皆是動力。",
    galleryIntro: "《零域之痕》實際遊玩截圖，近距離感受高速跑酷與刀劍戰鬥。",
    work: "開發中畫面 · 非最終版本", enlarge: "放大截圖", screenshot: "實機截圖", of: "/",
    captions: ["穿越巨型建築", "深入通道", "垂直攀升", "沿壁疾走", "飛越城市", "利刃衝擊"],
    screenshotAlts: ["女主角躍過高架工業平台", "女主角穿越工業通道", "女主角攀上橙色高牆", "女主角沿著工業建築的牆壁疾走", "女主角在高層建築外側穿梭", "女主角揮劍斬向接近的機械敵人"],
    close: "關閉截圖", previous: "上一張截圖", next: "下一張截圖", keyboard: "使用 ← → 瀏覽 · Esc 關閉",
    intent: "用心創作", statementA: "跳出", statementAccent: "框架", statementB: "玩出想像。",
    touch: "保持聯繫", socialLabel: "在 X 上關注喵米遊戲工坊", future: "敬請留意喵米遊戲工坊的最新消息。",
    curious: "為好奇的你而造", top: "返回頂部 ↑",
  },
  "zh-Hans": {
    studio: "喵米游戏工坊", game: "零域之痕", home: "喵米游戏工坊首页",
    games: "游戏", about: "关于工坊", contact: "联系", enter: "踏入零域", navigation: "主导航", languageLabel: "语言",
    location: "独立游戏 / 香港", heroA: "打造游戏", heroB: "留下深刻印记。",
    intro: "喵米游戏工坊打造大胆而充满动感的世界，为渴望感受每次冲击的玩家而生。",
    explore: "探索我们的游戏", scroll: "向下探索 — 2026", signal: "01 / 我们的理念",
    manifestoA: "为好奇的你", manifestoAccent: "锻造", manifestoB: "不一样的世界。",
    studioA: "喵米游戏工坊是一家立足香港的独立游戏工作室，致力于打造小巧却令人难忘的互动体验。",
    studioB: "我们相信，游戏不只是娱乐，也是让人喘息、反思并与生活重新建立联系的方式。",
    development: "02 / 开发中", motion: "一个持续跃动的世界", genre: "动作 / 科幻", status: "开发中",
    presents: "喵米游戏工坊 呈献", teaser: "穿越支离破碎的城市，让每一步都改写战斗的规则。",
    meet: "认识《零域之痕》", moveA: "疾行", moveB: "突破", moveC: "界限。",
    descriptionA: " 是一款节奏明快的科幻动作平台游戏，融合精准凌厉的近战剑术与高速流畅的跑酷动作。",
    descriptionB: "在巨型建筑之间飞跃穿梭，沿墙疾跑，用手中的利刃斩破受侵蚀的机械敌人。随着探索不断深入，玩家将逐步踏入神秘的",
    zone: "「零域」（Null Zone）", descriptionC: "，寻找隐藏在深处的", core: "「核心」（Core）", descriptionD: "，揭开这片禁地背后的秘密。",
    genreLabel: "类型", genreValue: "高速动作", statusLabel: "状态", soon: "敬请期待", connect: "接收最新消息",
    coverAlt: "《零域之痕》封面：银发女主角和她发着粉红光芒的能量剑", poseAlt: "《零域之痕》银发女主角肖像",
    art: "零域之痕 / 角色插画", trailerTitle: "《零域之痕》预告片", watchOnYouTube: "前往 YouTube 观看",
    readPressKit: "阅读媒体资料（繁中／英文）", downloadPressKit: "下载 PDF",
    gallery: "03 / 实机游戏画面", galleryTitle: "每一步，都是动力。",
    galleryIntro: "《零域之痕》实机截图，近距离感受高速跑酷与刀剑战斗。",
    work: "开发中画面 · 非最终版本", enlarge: "放大截图", screenshot: "实机截图", of: "/",
    captions: ["穿越巨型建筑", "深入通道", "垂直攀升", "沿墙疾跑", "飞越城市", "利刃冲击"],
    screenshotAlts: ["女主角跃过高架工业平台", "女主角穿越工业通道", "女主角攀上橙色高墙", "女主角沿着工业建筑的墙壁疾跑", "女主角在高层建筑外侧穿梭", "女主角挥剑斩向逼近的机械敌人"],
    close: "关闭截图", previous: "上一张截图", next: "下一张截图", keyboard: "用 ← → 浏览 · Esc 关闭",
    intent: "用心创作", statementA: "跳出", statementAccent: "框架", statementB: "玩出想象。",
    touch: "保持联系", socialLabel: "在 X 上关注喵米游戏工坊", future: "敬请关注喵米游戏工坊的最新消息。",
    curious: "为好奇的你而造", top: "返回顶部 ↑",
  },
};

export default function Home() {
  const [preferredLanguage, setPreferredLanguage] = useState<Language | null>();
  const [regionalLanguage, setRegionalLanguage] = useState<Language>("en");
  const [activeShot, setActiveShot] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const language = preferredLanguage ?? regionalLanguage;
  const c = copy[language];

  useEffect(() => {
    const syncLanguage = () => setPreferredLanguage(readLanguagePreference());
    syncLanguage();
    window.addEventListener("popstate", syncLanguage);
    return () => window.removeEventListener("popstate", syncLanguage);
  }, []);

  useEffect(() => {
    if (preferredLanguage !== null) return;

    const controller = new AbortController();
    fetch("/api/regional-language", { signal: controller.signal })
      .then((response) => response.ok ? response.text() : null)
      .then((regionDefault) => {
        if (isLanguage(regionDefault)) setRegionalLanguage(regionDefault);
      })
      .catch(() => {
        // The site can use English when Netlify geolocation is unavailable.
      });

    return () => controller.abort();
  }, [preferredLanguage]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${c.studio} — ${c.game}`;
  }, [language, c]);

  function selectLanguage(next: Language) {
    setPreferredLanguage(next);
    try { localStorage.setItem("meomi-language", next); } catch { /* The URL still retains the choice. */ }
    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState(null, "", url);
  }

  function openShot(index: number) {
    setActiveShot(index);
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
  }

  function stepShot(direction: number) {
    setActiveShot((current) => (current + direction + times.length) % times.length);
  }

  return (
    <main data-language={language}>
      <nav className="site-nav" aria-label={c.navigation}>
        <a className="wordmark" href="#top" aria-label={c.home}>
          <img className="nav-logo" src="/meomiforge-logo.png" alt="" />
          <span>{language === "en" ? <>Meomi Forge<br />Studio</> : c.studio}</span>
        </a>
        <div className="nav-links"><a href="#games">{c.games}</a><a href="#studio">{c.about}</a><a href="#contact">{c.contact}</a></div>
        <div className="nav-actions">
          <div className="language-switch" role="group" aria-label={c.languageLabel}>
            {languageOptions.map(({ value, label, name }) => (
              <button key={value} type="button" lang={value} aria-label={name} aria-pressed={language === value} onClick={() => selectLanguage(value)}>{label}</button>
            ))}
          </div>
          <a className="nav-cta" href="#nullstride">{c.enter} <Arrow /></a>
        </div>
      </nav>
      <section className="hero" id="top">
        <div className="hero-noise" aria-hidden="true" /><p className="eyebrow">{c.location}</p>
        <h1>{c.heroA}<br /><i>{c.heroB}</i></h1>
        <div className="hero-bottom"><p>{c.intro}</p><a className="circle-link" href="#games" aria-label={c.explore}>↓</a></div>
        <p className="hero-side">{c.scroll}</p>
      </section>
      <section className="manifesto" id="studio">
        <div>
          <p className="eyebrow">{c.signal}</p>
          <div className="studio-brand">
            <img src="/meomiforge-logo.png" alt="" width={1254} height={1254} loading="lazy" />
            <p>{c.studio}</p>
          </div>
        </div>
        <div className="manifesto-copy"><h2>{c.manifestoA} <em>{c.manifestoAccent}</em><br />{c.manifestoB}</h2><div className="studio-description"><p>{c.studioA}</p><p>{c.studioB}</p></div></div>
      </section>
      <section className="games" id="games">
        <div className="section-head"><p className="eyebrow">{c.development}</p><p>{c.motion}</p></div>
        <article className="game-card" id="nullstride">
          <div className="game-card-top"><span>01</span><span>{c.genre}</span><span>{c.status}</span></div>
          <div className="game-cover-wrap">
            <img className="game-image" src="/images/nullstride-cover.webp" alt={c.coverAlt} width={1670} height={941} draggable={false} />
            <div className="art-watermark" aria-hidden="true">© {c.studio}</div><div className="art-shield" aria-hidden="true" />
          </div>
          <div className="game-card-bottom"><div><p className="game-kicker">{c.presents}</p><h2>{language === "en" ? <>NULL<span>STRIDE</span></> : <>零域<span>之痕</span></>}</h2><p className="game-description">{c.teaser}</p></div><a className="discover" href="#gameplay">{c.gallery.replace("03 / ", "")} <Arrow /></a></div>
        </article>
      </section>
      <section className="feature-split">
        <figure className="feature-image-wrap">
          <div className="feature-portrait">
            <img src="/images/nullstride-pose.webp" alt={c.poseAlt} width={1086} height={1448} loading="lazy" draggable={false} />
            <div className="art-watermark" aria-hidden="true">© {c.studio}</div>
            <div className="art-shield" aria-hidden="true" />
          </div>
          <figcaption>{c.art}</figcaption>
        </figure>
        <div className="feature-copy">
          <p className="eyebrow">{c.meet}</p><h2>{c.moveA}<br />{c.moveB}<br /><em>{c.moveC}</em></h2>
          <div className="game-long-description"><p><strong>{language === "en" ? c.game : "《零域之痕》（NULLSTRIDE）"}</strong>{c.descriptionA}</p><p>{c.descriptionB}<strong>{c.zone}</strong>{c.descriptionC}<strong>{c.core}</strong>{c.descriptionD}</p></div>
          <div className="stat-row"><span>{c.genreLabel}</span><b>{c.genreValue}</b></div><div className="stat-row"><span>{c.statusLabel}</span><b>{c.soon}</b></div>
          <p className="press-kit-links" id="press-kit">
            <a href={pressKitPath}>{c.readPressKit}</a>
            <a href={pressKitPath} download="NULLSTRIDE-Press-Kit.pdf">{c.downloadPressKit}</a>
          </p>
          <a className="text-link" href="#contact">{c.connect} <Arrow /></a>
        </div>
      </section>
      <section className="trailer" id="trailer" aria-labelledby="trailer-title">
        <div className="trailer-content">
          <div className="trailer-head">
            <h2 id="trailer-title">{c.trailerTitle}</h2>
            <a href={`https://www.youtube.com/watch?v=${trailerId}`}>{c.watchOnYouTube} <Arrow /></a>
          </div>
          <iframe
            className="trailer-player"
            src={`https://www.youtube.com/embed/${trailerId}?playsinline=1`}
            title={c.trailerTitle}
            width={1280}
            height={720}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </section>
      <section className="gameplay" id="gameplay" aria-labelledby="gameplay-title">
        <div className="section-head"><p className="eyebrow">{c.gallery}</p><p>{c.work}</p></div>
        <div className="gallery-intro"><h2 id="gameplay-title">{c.galleryTitle}</h2><p>{c.galleryIntro}</p></div>
        <div className="screenshot-grid">{times.map((time, index) => (
          <figure key={time}><button type="button" className="screenshot-button" onClick={() => openShot(index)} aria-label={`${c.enlarge} ${index + 1}: ${c.captions[index]}`} aria-haspopup="dialog"><img src={screenshotSource(index)} alt={c.screenshotAlts[index]} width={2560} height={1440} loading="lazy" /><span className="screenshot-expand" aria-hidden="true">↗</span></button><figcaption><span><b>0{index + 1}</b> {c.captions[index]}</span><span>{time}</span></figcaption></figure>
        ))}</div><p className="gallery-note">{c.work}</p>
      </section>
      <dialog ref={dialog} className="screenshot-dialog" aria-labelledby="screenshot-title" onClose={() => { document.body.style.overflow = ""; }} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }} onKeyDown={(event) => {
        if (event.key === "ArrowLeft") { event.preventDefault(); stepShot(-1); }
        if (event.key === "ArrowRight") { event.preventDefault(); stepShot(1); }
      }}>
        <div className="lightbox-content"><div className="lightbox-head"><p id="screenshot-title">{c.game} / {c.screenshot} {activeShot + 1} {c.of} {times.length}</p><button autoFocus type="button" onClick={() => dialog.current?.close()} aria-label={c.close}>×</button></div><img src={screenshotSource(activeShot)} alt={c.screenshotAlts[activeShot]} width={2560} height={1440} /><div className="lightbox-footer"><button type="button" onClick={() => stepShot(-1)} aria-label={c.previous}>←</button><p aria-live="polite">{c.captions[activeShot]} <span>{times[activeShot]}</span></p><button type="button" onClick={() => stepShot(1)} aria-label={c.next}>→</button></div><p className="lightbox-hint">{c.keyboard}</p></div>
      </dialog>
      <section className="statement"><p className="eyebrow">{c.intent}</p><p className="statement-type">{c.statementA} <em>{c.statementAccent}</em><br />{c.statementB}</p></section>
      <footer id="contact">
        <div className="footer-brand"><img src="/meomiforge-logo.png" alt="" /><p>{language === "en" ? <>Meomi Forge<br />Studio</> : c.studio}</p></div>
        <div className="footer-contact">
          <p className="eyebrow">{c.touch}</p>
          <div className="contact-links">
            <a className="contact-email" href={`mailto:${contactEmail}`}>{contactEmail}</a>
            <a className="contact-social" href="https://x.com/MeomiForge" aria-label={c.socialLabel}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.29 19.49h2.039L6.488 3.24H4.3l13.31 17.403Z" />
              </svg>
            </a>
          </div>
          <p className="footer-note">{c.future}</p>
        </div>
        <div className="footer-bottom"><span>© 2026 {c.studio}</span><span>{c.curious}</span><a href="#top">{c.top}</a></div>
      </footer>
    </main>
  );
}

