import Link from "next/link";
import { Header } from "../components/Header";
import { books } from "../content/books";
import { career } from "../content/career";
import { githubProfile, publicProjects } from "../content/github";
import { localePath, type Lang } from "../i18n";
import { ProjectArt } from "./ProjectArt";
import styles from "./HomeView.module.css";

const featured = ["content-publisher", "ai-time-guard", "video-maker"].map(
  (name) => publicProjects.find((project) => project.name === name)!,
);

const reading = ["无伤跑法", "高性能 MySQL", "纳瓦尔宝典"].map(
  (title) => books.find((book) => book.title === title)!,
);

const content = {
  zh: {
    voyage: "夜航",
    role: "企业 AI 与数据解决方案架构师",
    bio: "从 Oracle DBA 到金融核心系统，我和数据打了十五年交道。如今，我在上海帮企业把 AI Agent 用进日常工作。",
    work: "查看实践",
    about: "关于我",
    email: "给我写信",
    featured: "代表作",
    projects: "全部项目",
    experience: "经历",
    reading: "书架一角",
    books: "全部书单",
  },
  en: {
    voyage: "Night voyage",
    role: "Enterprise AI & Data Solutions Architect",
    bio: "I’m based in Shanghai. After fifteen years working with data, from Oracle databases to core financial systems, I now help teams bring AI agents into their daily work.",
    work: "My work",
    about: "About me",
    email: "Email me",
    featured: "Selected projects",
    projects: "All projects",
    experience: "Experience",
    reading: "On my shelf",
    books: "All books",
  },
};

function Arrow({ external = false }) {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d={external ? "M4 16 16 4M5 4h11v11" : "M2 10h16m-7-7 7 7-7 7"} />
    </svg>
  );
}

function ContactLinks({ lang }: { lang: Lang }) {
  return (
    <div className={styles.socials}>
      <a href={githubProfile.url} target="_blank" rel="noreferrer" aria-label="GitHub">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.8-.25.8-.56v-2.18c-3.23.7-3.91-1.38-3.91-1.38-.52-1.34-1.3-1.69-1.3-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.78 1.2 1.78 1.2 1.03 1.77 2.72 1.26 3.38.96.1-.75.4-1.26.74-1.55-2.58-.29-5.28-1.29-5.28-5.74 0-1.27.45-2.3 1.2-3.12-.12-.3-.52-1.48.12-3.08 0 0 .97-.31 3.19 1.19a11.2 11.2 0 0 1 5.82 0c2.22-1.5 3.19-1.19 3.19-1.19.64 1.6.24 2.78.12 3.08.75.82 1.2 1.85 1.2 3.12 0 4.46-2.72 5.44-5.3 5.73.42.36.79 1.07.79 2.15v3.2c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
        </svg>
      </a>
      <a href="https://x.com/yafeishi" target="_blank" rel="noreferrer" aria-label="X @yafeishi">
        <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none" aria-hidden="true">
          <path d="M3 3h5l13 18h-5ZM3 21l7.7-8.3M13.4 10.2 20 3" />
        </svg>
      </a>
      <a href="mailto:yafeishiorcl@gmail.com" aria-label={content[lang].email}>
        <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" aria-hidden="true">
          <rect x="2" y="4.5" width="20" height="15" rx="2" />
          <path d="m3 6 9 7 9-7" />
        </svg>
      </a>
    </div>
  );
}

export function HomeView({ lang }: { lang: Lang }) {
  const t = content[lang];
  return (
    <>
      <Header lang={lang} current="/" />
      <main id="main" className={styles.home}>
        <section className={styles.hero}>
          <div className={styles.profile}>
            <p className={styles.voyage}>{t.voyage}{lang === "zh" && <span>Night Voyage</span>}</p>
            <h1>Hobson<span>.</span></h1>
            <p className={styles.role}>{t.role}</p>
            <p className={styles.bio}>{t.bio}</p>
            <div className={styles.actions}>
              <Link className={styles.work} href={localePath(lang, "/work")}>
                {t.work} <Arrow />
              </Link>
              <ContactLinks lang={lang} />
            </div>
          </div>
          <img className={styles.vista} src="/voyage.webp" width="1800" height="1152" fetchPriority="high" alt="" />
        </section>

        <section className={styles.section}>
          <div className={styles.heading}>
            <h2>{t.featured}{lang === "zh" && <span>Selected projects</span>}</h2>
            <Link href={localePath(lang, "/projects")}>{t.projects} <Arrow /></Link>
          </div>
          <div className={styles.projects}>
            {featured.map((project) => (
              <a className={styles.project} href={project.href} target="_blank" rel="noreferrer" key={project.name}>
                <ProjectArt name={project.name} />
                <h3>{project.name}<Arrow external /></h3>
                <p>{project.summary[lang]}</p>
              </a>
            ))}
          </div>
        </section>

        {lang === "zh" && (
          <section className={styles.section} id="notes">
            <div className={styles.heading}>
              <h2>最新文章<span>Field notes</span></h2>
            </div>
            <p className={styles.noteIntro}>选模型、试工具、跑实测。我会分清楚哪些是官方数据，哪些是我在自己机器上测出来的。</p>
            <div className={styles.articles}>
              {/* content-publisher:latest-notes:start */}
              {/* content-publisher:latest-notes-data:W3sic2x1ZyI6Im9wdXMtbGljZW5zZS1jaGVjayIsImRhdGUiOiIyMDI3LTAxLTAxIiwidGl0bGUiOiLlrp7mtYsgT3B1cyDlvZPms5XliqHvvJrnnJ/lm6DkuLrljY/orq7mi5LmlLnku6PnoIEiLCJzdW1tYXJ5Ijoi5LuK5aSp5LiA5pepIEhhY2tlciBOZXdzIOmhtuS4iuS4gOadoSA2MTIg6LWe44CBNDQ4IOadoeivhOiuuueahOeDreW4lu+8muacieW8gOWPkeiAheWQkOanvSBDbGF1ZGUgT3B1cyA1LjUg56qB54S25byA5aeL5q2755uv6aG555uu6K645Y+v6K+B77yM5Zug5Li6IE1pbmlNYXgtSDMg5Y2P6K6u4oCmIiwia2lja2VyIjoiQUkifSx7InNsdWciOiJ0aW55YXNyLWNvbXBhcmlzb24iLCJkYXRlIjoiMjAyNi0xMi0zMCIsInRpdGxlIjoiMzZNQiDnmoQgVGlueUFTUu+8jOaLieadpSA0IOS4quemu+e6vyBBU1Ig5ZCM5py65q+U5LqG5q+UIiwic3VtbWFyeSI6IuaYqOWkqSBUZWxlZ3JhbSDmiornprvnur/or63pn7PovazmloflrZflvJXmk44gVGlueUFTUiDku44gR1BMLTMuMCDmlLnmiJAgQXBhY2hlIDIuMO+8jOi/niA3NSDnp43or63oqIDnmoQgSU5UNCDph4/ljJbmnYPph43kuIDotbflvIDmlL7llYbnlKjvvIzlhrLkuIogSHVnZ2lu4oCmIiwia2lja2VyIjoiQUkifSx7InNsdWciOiJkdC1vY3ItMS4wIiwiZGF0ZSI6IjIwMjYtMTItMjkiLCJ0aXRsZSI6IuiaguiageW8gOa6kCAwLjhCIE9DUiDnmbvpobbvvIxNYWMg5a6e5rWL55yf6aaZIiwic3VtbWFyeSI6IuaYqOWkqe+8iDEyIOaciCAyOCDml6XvvInomoLomoHmlbDnp5HlvIDmupDkuoYgRFQtT0NSLTEuMO+8jOadg+mHjeWPquaciSAwLjg1M0LvvIgxLjYgR0LvvIxBcGFjaGUgMi4wIOWPr+WVhueUqO+8ie+8jE9tbmlEb2NCZW5jaCB2MS42IOi3keWHuiA5N+KApiIsImtpY2tlciI6IkFJIn0seyJzbHVnIjoiY29kZXgtY2xvdWQtaW9zLXByZXZpZXciLCJkYXRlIjoiMjAyNi0xMi0yOSIsInRpdGxlIjoi5LqR56uv6aKE6KeI5oiR5a6e6ZmF54K56L+H5LqGIiwic3VtbWFyeSI6IuS7iuWkqeWcqCBDb2RleCBDbG91ZCDph4zlrp7pmYXngrnkuoYgaVBob25lIOmihOiniOOAglBsdXMg6LSm5Y+36L+b5Y675ZCO77yM6YCJ5LqR56uv6buY6K6k546v5aKD77yM5rKh5pyJ6L+e5o6lIEdpdEh1YiDku5PlupPjgILmqKHlnovnlKggR1BULTYuMyBBc3RyYSDovbvluqbvvIzmj5DkuqTms6HigKYiLCJraWNrZXIiOiJBSSJ9LHsic2x1ZyI6Imhlcm1lcy1ndWFyZCIsImRhdGUiOiIyMDI2LTEyLTI4IiwidGl0bGUiOiJIZXJtZXMgR3VhcmQg6Ziy56m66L2s5a6e5rWLIiwic3VtbWFyeSI6IumVv+acn+i/kOihjOeahCBQZXJzb25hbCBBZ2VudO+8jOmZpOS6huS7u+WKoeaJp+ihjOiDveWKm++8jOi/mOacieS4gOS4que7j+W4uOiiq+W/veinhueahOmXrumimO+8muW9k+S4iuS4i+aWh+WPjeWkjemAvOi/keS4iumZkOaXtu+8jOWmguS9lemBv+WFjeaXoOaViOWOi+e8qe+8nyIsImtpY2tlciI6IkFJIn0seyJzbHVnIjoiZ2xtLTUtNC1vcGVuLXdlaWdodHMtMTIyNCIsImRhdGUiOiIyMDI2LTEyLTI0IiwidGl0bGUiOiJHTE0tNS40IOe7iOS6juW8gOa6kOadg+mHjeS6hu+8mjcyNyBHaUIg55qEIExvb3AgVHJhbnNmb3JtZXLvvIzmiJHmi7/nnJ/lrp7ku6PnoIHljZXmtYvlkowgR0xNLTUuMyDmraPpnaLot5HkuobkuIDova4iLCJzdW1tYXJ5IjoiR0xNLTUuNCDlvIDmupDmnYPph43lrp7mtYvvvJoyNEsg5LiK6ZmQ5LiL5Lik5aWX56Gs5qC45bel56iL5Y2V5rWLIDI0LzI0IOS4gOasoeWFqOi/h++8jEdMTS01LjMg5Lik6YGT6aKY6YO95Zyo5oCd6ICD6YeM6ICX5YiwIDI0LDU3NCB0b2tlbiDmsqHlkJDlh7rku6PnoIHvvJvkvYYgOCwxOTIg55qE6buY6K6k5LiK6ZmQ5Lya6K6pIEdMTS01LjQg6aKR57mB5oiq5pat44CCIiwia2lja2VyIjoiQUkifSx7InNsdWciOiJraW1pLWszLTItdnMtZGVlcHNlZWstdjQtMSIsImRhdGUiOiIyMDI2LTEyLTIyIiwidGl0bGUiOiJLaW1pIEszLjIgdnMgRGVlcFNlZWsgVjQuMSDlrp7mtYsiLCJzdW1tYXJ5IjoiS2ltaSBLMy4yIEZsYXNoIOWImuWPkeW4g++8jOaIkeaLv+Wug+WSjCBEZWVwU2VlayBWNC4xIEZsYXNoIOWcqOacrOacuue9keWFs+i3keS6huS4gOmBje+8mjUyIOmBk+mimO+8jOimhuebluaXpeW4uOS9v+eUqOOAgUhlcm1lcyDliqnmiYvjgIHlip7lhazmlofmoaPkuInnsbvlnLrmma/jgIIiLCJraWNrZXIiOiJBSSJ9LHsic2x1ZyI6IndvcmtidWRkeS1hY2FkZW15IiwiZGF0ZSI6IjIwMjYtMTItMTQiLCJ0aXRsZSI6IldvcmtCdWRkeSDlrpjmlrnor77nqIvpg73mnInllaUiLCJzdW1tYXJ5IjoiV29ya0J1ZGR5IOWumOaWueWtpuS5oOS4reW/gyBCdWRkeSDlrabpmaLvvIzjgIzlhajpg6jlrabkuaDotYTmupDjgI3ph4zkuIDlhbEgMzIzIOadoe+8jOWumOaWueeyvumAieaYr+OAjFdvcmtCdWRkeSDlhaXpl6jnrKzkuIDor77jgI3jgIIiLCJraWNrZXIiOiLnrJTorrAifV0= */}
              <article className="work-item" data-publisher-slug="opus-license-check">
                <p className="work-year">{"2027-01"}</p>
                <div>
                  <h3>
                    <Link href="/notes/opus-license-check">{"实测 Opus 当法务：真因为协议拒改代码"}</Link>
                  </h3>
                  <p>{"今天一早 Hacker News 顶上一条 612 赞、448 条评论的热帖：有开发者吐槽 Claude Opus 5.5 突然开始死盯项目许可证，因为 MiniMax-H3 协议…"}</p>
                </div>
                <p className="work-tag">{"AI"}</p>
              </article>
              <article className="work-item" data-publisher-slug="tinyasr-comparison">
                <p className="work-year">{"2026-12"}</p>
                <div>
                  <h3>
                    <Link href="/notes/tinyasr-comparison">{"36MB 的 TinyASR，拉来 4 个离线 ASR 同机比了比"}</Link>
                  </h3>
                  <p>{"昨天 Telegram 把离线语音转文字引擎 TinyASR 从 GPL-3.0 改成 Apache 2.0，连 75 种语言的 INT4 量化权重一起开放商用，冲上 Huggin…"}</p>
                </div>
                <p className="work-tag">{"AI"}</p>
              </article>
              <article className="work-item" data-publisher-slug="dt-ocr-1.0">
                <p className="work-year">{"2026-12"}</p>
                <div>
                  <h3>
                    <Link href="/notes/dt-ocr-1.0">{"蚂蚁开源 0.8B OCR 登顶，Mac 实测真香"}</Link>
                  </h3>
                  <p>{"昨天（12 月 28 日）蚂蚁数科开源了 DT-OCR-1.0，权重只有 0.853B（1.6 GB，Apache 2.0 可商用），OmniDocBench v1.6 跑出 97…"}</p>
                </div>
                <p className="work-tag">{"AI"}</p>
              </article>
              <article className="work-item" data-publisher-slug="codex-cloud-ios-preview">
                <p className="work-year">{"2026-12"}</p>
                <div>
                  <h3>
                    <Link href="/notes/codex-cloud-ios-preview">{"云端预览我实际点过了"}</Link>
                  </h3>
                  <p>{"今天在 Codex Cloud 里实际点了 iPhone 预览。Plus 账号进去后，选云端默认环境，没有连接 GitHub 仓库。模型用 GPT-6.3 Astra 轻度，提交泡…"}</p>
                </div>
                <p className="work-tag">{"AI"}</p>
              </article>
              <article className="work-item" data-publisher-slug="hermes-guard">
                <p className="work-year">{"2026-12"}</p>
                <div>
                  <h3>
                    <Link href="/notes/hermes-guard">{"Hermes Guard 防空转实测"}</Link>
                  </h3>
                  <p>{"长期运行的 Personal Agent，除了任务执行能力，还有一个经常被忽视的问题：当上下文反复逼近上限时，如何避免无效压缩？"}</p>
                </div>
                <p className="work-tag">{"AI"}</p>
              </article>
              <article className="work-item" data-publisher-slug="glm-5-4-open-weights-1224">
                <p className="work-year">{"2026-12"}</p>
                <div>
                  <h3>
                    <Link href="/notes/glm-5-4-open-weights-1224">{"GLM-5.4 终于开源权重了：727 GiB 的 Loop Transformer，我拿真实代码单测和 GLM-5.3 正面跑了一轮"}</Link>
                  </h3>
                  <p>{"GLM-5.4 开源权重实测：24K 上限下两套硬核工程单测 24/24 一次全过，GLM-5.3 两道题都在思考里耗到 24,574 token 没吐出代码；但 8,192 的默认上限会让 GLM-5.4 频繁截断。"}</p>
                </div>
                <p className="work-tag">{"AI"}</p>
              </article>
              <article className="work-item" data-publisher-slug="kimi-k3-2-vs-deepseek-v4-1">
                <p className="work-year">{"2026-12"}</p>
                <div>
                  <h3>
                    <Link href="/notes/kimi-k3-2-vs-deepseek-v4-1">{"Kimi K3.2 vs DeepSeek V4.1 实测"}</Link>
                  </h3>
                  <p>{"Kimi K3.2 Flash 刚发布，我拿它和 DeepSeek V4.1 Flash 在本机网关跑了一遍：52 道题，覆盖日常使用、Hermes 助手、办公文档三类场景。"}</p>
                </div>
                <p className="work-tag">{"AI"}</p>
              </article>
              <article className="work-item" data-publisher-slug="workbuddy-academy">
                <p className="work-year">{"2026-12"}</p>
                <div>
                  <h3>
                    <Link href="/notes/workbuddy-academy">{"WorkBuddy 官方课程都有啥"}</Link>
                  </h3>
                  <p>{"WorkBuddy 官方学习中心 Buddy 学院，「全部学习资源」里一共 323 条，官方精选是「WorkBuddy 入门第一课」。"}</p>
                </div>
                <p className="work-tag">{"笔记"}</p>
              </article>
              {/* content-publisher:latest-notes:end */}







            </div>
            <details className={styles.archive}>
              <summary>往期文章</summary>
              <div className={styles.articles}>
                <article className="work-item">
                  <p className="work-year">2026-10</p>
                  <div>
                    <h3><Link href="/notes/mac-workbuddy">手机遥控 Mac：WorkBuddy 远程已通</Link></h3>
                    <p>手机同账号连上，能实时看桌面，也能遥控键鼠。</p>
                  </div>
                </article>
                <article className="work-item">
                  <p className="work-year">2026-10</p>
                  <div>
                    <h3>
                      <Link href="/notes/hermes-ttft">【实测】Hermes 里 6 个模型，谁先吐字？</Link>
                    </h3>
                    <p>Mac Mini 上测 Hermes 原生 gateway 的首字延迟。短提示下 MiniMax-M3.1-Flash 中位 0.89 秒，DeepSeek V4.1 Flash 0.91 秒；Kimi 追问到 13.81 秒。样本小，不是智商榜。</p>
                  </div>
                  <p className="work-tag">Hermes / TTFT</p>
                </article>
                <article className="work-item">
                  <p className="work-year">2026-10</p>
                  <div>
                    <h3>
                      <Link href="/notes/gpt-6-tiers">GPT-6 四档怎么选？</Link>
                    </h3>
                    <p>Astra、Sol、Terra、Luna。难的用强的，简单的用省的。价格按 OpenAI 文档的 API 每百万 token 口径。</p>
                  </div>
                  <p className="work-tag">Model / GPT-6</p>
                </article>
                <article className="work-item">
                  <p className="work-year">2026-10</p>
                  <div>
                    <h3>
                      <Link href="/notes/google-ai-pro-family">Google AI Pro 家庭组</Link>
                    </h3>
                    <p>一人订阅，全家共享。每人 $25/年，周期 2026-10-25 至 2027-10-25，最多 5 位成员。</p>
                  </div>
                  <p className="work-tag">Google / AI Pro</p>
                </article>
                <article className="work-item">
                  <p className="work-year">2026-10</p>
                  <div>
                    <h3>
                      <Link href="/notes/ego-browser">为什么 ego 浏览器比 Chrome 更适合 Agent</Link>
                    </h3>
                    <p>ego (lite) 基于 Chromium，让 Agent 在独立 Space 里复用你的登录态，一段脚本完成多步操作。快在少往返、少读图、少登录、不抢屏。</p>
                  </div>
                  <p className="work-tag">Agent / Browser</p>
                </article>
              </div>
            </details>
          </section>
        )}

        <div className={styles.asides}>
          <section className={styles.section}>
            <div className={styles.heading}>
              <h2>{t.experience}</h2>
              <Link href={localePath(lang, "/about")}>{t.about} <Arrow /></Link>
            </div>
            {career[lang].map((job) => (
              <p key={job.year} className={styles.job}><span>{job.year}</span>{job.role}</p>
            ))}
          </section>
          <section className={styles.section}>
            <div className={styles.heading}>
              <h2>{t.reading}</h2>
              <Link href={localePath(lang, "/books")}>{t.books} <Arrow /></Link>
            </div>
            {reading.map((book) => {
              const text = lang === "en" ? book.en : book;
              return (
                <a key={book.title} className={styles.book} href={book.douban} target="_blank" rel="noreferrer">
                  {text.title}<span>{text.author}</span>
                </a>
              );
            })}
          </section>
        </div>
      </main>
    </>
  );
}
