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
              {/* content-publisher:latest-notes-data:W3sic2x1ZyI6ImNvZGV4LWNsb3VkLWlvcy1wcmV2aWV3IiwiZGF0ZSI6IjIwMjYtMTItMjkiLCJ0aXRsZSI6IuS6keerr+mihOiniOaIkeWunumZheeCuei/h+S6hiIsInN1bW1hcnkiOiLku4rlpKnlnKggQ29kZXggQ2xvdWQg6YeM5a6e6ZmF54K55LqGIGlQaG9uZSDpooTop4jjgIJQbHVzIOi0puWPt+i/m+WOu+WQju+8jOmAieS6keerr+m7mOiupOeOr+Wig++8jOayoeaciei/nuaOpSBHaXRIdWIg5LuT5bqT44CC5qih5Z6L55SoIEdQVC02LjMgQXN0cmEg6L275bqm77yM5o+Q5Lqk5rOh4oCmIiwia2lja2VyIjoiQUkifSx7InNsdWciOiJoZXJtZXMtZ3VhcmQiLCJkYXRlIjoiMjAyNi0xMi0yOCIsInRpdGxlIjoiSGVybWVzIEd1YXJkIOmYsuepuui9rOWunua1iyIsInN1bW1hcnkiOiLplb/mnJ/ov5DooYznmoQgUGVyc29uYWwgQWdlbnTvvIzpmaTkuobku7vliqHmiafooYzog73lipvvvIzov5jmnInkuIDkuKrnu4/luLjooqvlv73op4bnmoTpl67popjvvJrlvZPkuIrkuIvmloflj43lpI3pgLzov5HkuIrpmZDml7bvvIzlpoLkvZXpgb/lhY3ml6DmlYjljovnvKnvvJ8iLCJraWNrZXIiOiJBSSJ9LHsic2x1ZyI6ImdsbS01LTQtb3Blbi13ZWlnaHRzLTEyMjQiLCJkYXRlIjoiMjAyNi0xMi0yNCIsInRpdGxlIjoiR0xNLTUuNCDnu4jkuo7lvIDmupDmnYPph43kuobvvJo3MjcgR2lCIOeahCBMb29wIFRyYW5zZm9ybWVy77yM5oiR5ou/55yf5a6e5Luj56CB5Y2V5rWL5ZKMIEdMTS01LjMg5q2j6Z2i6LeR5LqG5LiA6L2uIiwic3VtbWFyeSI6IkdMTS01LjQg5byA5rqQ5p2D6YeN5a6e5rWL77yaMjRLIOS4iumZkOS4i+S4pOWll+ehrOaguOW3peeoi+WNlea1iyAyNC8yNCDkuIDmrKHlhajov4fvvIxHTE0tNS4zIOS4pOmBk+mimOmDveWcqOaAneiAg+mHjOiAl+WIsCAyNCw1NzQgdG9rZW4g5rKh5ZCQ5Ye65Luj56CB77yb5L2GIDgsMTkyIOeahOm7mOiupOS4iumZkOS8muiuqSBHTE0tNS40IOmikee5geaIquaWreOAgiIsImtpY2tlciI6IkFJIn0seyJzbHVnIjoia2ltaS1rMy0yLXZzLWRlZXBzZWVrLXY0LTEiLCJkYXRlIjoiMjAyNi0xMi0yMiIsInRpdGxlIjoiS2ltaSBLMy4yIHZzIERlZXBTZWVrIFY0LjEg5a6e5rWLIiwic3VtbWFyeSI6IktpbWkgSzMuMiBGbGFzaCDliJrlj5HluIPvvIzmiJHmi7/lroPlkowgRGVlcFNlZWsgVjQuMSBGbGFzaCDlnKjmnKzmnLrnvZHlhbPot5HkuobkuIDpgY3vvJo1MiDpgZPpopjvvIzopobnm5bml6XluLjkvb/nlKjjgIFIZXJtZXMg5Yqp5omL44CB5Yqe5YWs5paH5qGj5LiJ57G75Zy65pmv44CCIiwia2lja2VyIjoiQUkifSx7InNsdWciOiJ3b3JrYnVkZHktYWNhZGVteSIsImRhdGUiOiIyMDI2LTEyLTE0IiwidGl0bGUiOiJXb3JrQnVkZHkg5a6Y5pa56K++56iL6YO95pyJ5ZWlIiwic3VtbWFyeSI6IldvcmtCdWRkeSDlrpjmlrnlrabkuaDkuK3lv4MgQnVkZHkg5a2m6Zmi77yM44CM5YWo6YOo5a2m5Lmg6LWE5rqQ44CN6YeM5LiA5YWxIDMyMyDmnaHvvIzlrpjmlrnnsr7pgInmmK/jgIxXb3JrQnVkZHkg5YWl6Zeo56ys5LiA6K++44CN44CCIiwia2lja2VyIjoi56yU6K6wIn0seyJzbHVnIjoiZWdvLWxpdGUtZGFpbHkiLCJkYXRlIjoiMjAyNi0xMi0xMCIsInRpdGxlIjoiRWdvIExpdGUg55So6LW35p2l77yM5YW25a6e5oy65pa55L6/Iiwic3VtbWFyeSI6IuWutumHjCBNYWMgTWluaSDkuIrkuIDnm7TlvIDnnYAgRWdvIExpdGXjgILkuKTkuKrmipbpn7Plj7flkITnlKjkuIDkuKogcHJvZmlsZSDlkIzml7bnmbvnnYDvvIxhZ2VudCDkuZ/og73mjqXnnYDnlKjlt7Lnu4/nmbvlpb3nmoTnirbmgIHjgIIiLCJraWNrZXIiOiLnrJTorrAifSx7InNsdWciOiJoZXJtZXMtMS0wIiwiZGF0ZSI6IjIwMjYtMTItMTAiLCJ0aXRsZSI6IuS7iuaZmuaKiuWutumHjOeahCBIZXJtZXMg5Y2H5Yiw5LqGIDEuMCIsInN1bW1hcnkiOiLku4rmmZrlnKjlrrbph4wgTWFjIE1pbmkg5LiK77yM5oqKIEhlcm1lcyDku44gdjAuMjMuNiDljYfliLDkuoYgdjEuMC4w44CCMjI6NTMg5byA5aeL77yM5YWI5YGa5LqG5aSH5Lu977yM5aSH5Lu95paH5Lu2IDY1MU3jgILkuK3pl7TlroPlnKjnrYkgdGVhbWxlYWQg55qE5LiA5p2h4oCmIiwia2lja2VyIjoi56yU6K6wIn0seyJzbHVnIjoiY2hhdGdwdC1kb3QiLCJkYXRlIjoiMjAyNi0xMi0wNSIsInRpdGxlIjoiQ2hhdEdQVCBEb3Qg5LqR55S16ISR5a6e5rWL77ya6IO96LeR5LuA5LmI77yfIiwic3VtbWFyeSI6IuaIkeiuqSBDaGF0R1BUIERvdCDlnKjlroPoh6rlt7HnmoTkupHnlLXohJHkuIrot5HkuobkuIDova7nn63mtYvjgILog73kuI3og73lhpnku6PnoIHlj6rmmK/nrKzkuIDpl67vvIzmiJHmm7Tmg7Pnn6XpgZPvvJrmi7/mnaXnvJbor5HjgIHot5HljZXmtYvjgIHlpI3njrDmlbDmja7lupPooYzkuLrvvIzlpJ/kuI3lpJ/nlKjvvJ8iLCJraWNrZXIiOiLnrJTorrAifV0= */}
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
              <article className="work-item" data-publisher-slug="ego-lite-daily">
                <p className="work-year">{"2026-12"}</p>
                <div>
                  <h3>
                    <Link href="/notes/ego-lite-daily">{"Ego Lite 用起来，其实挺方便"}</Link>
                  </h3>
                  <p>{"家里 Mac Mini 上一直开着 Ego Lite。两个抖音号各用一个 profile 同时登着，agent 也能接着用已经登好的状态。"}</p>
                </div>
                <p className="work-tag">{"笔记"}</p>
              </article>
              <article className="work-item" data-publisher-slug="hermes-1-0">
                <p className="work-year">{"2026-12"}</p>
                <div>
                  <h3>
                    <Link href="/notes/hermes-1-0">{"今晚把家里的 Hermes 升到了 1.0"}</Link>
                  </h3>
                  <p>{"今晚在家里 Mac Mini 上，把 Hermes 从 v0.23.6 升到了 v1.0.0。22:53 开始，先做了备份，备份文件 651M。中间它在等 teamlead 的一条…"}</p>
                </div>
                <p className="work-tag">{"笔记"}</p>
              </article>
              <article className="work-item" data-publisher-slug="chatgpt-dot">
                <p className="work-year">{"2026-12"}</p>
                <div>
                  <h3>
                    <Link href="/notes/chatgpt-dot">{"ChatGPT Dot 云电脑实测：能跑什么？"}</Link>
                  </h3>
                  <p>{"我让 ChatGPT Dot 在它自己的云电脑上跑了一轮短测。能不能写代码只是第一问，我更想知道：拿来编译、跑单测、复现数据库行为，够不够用？"}</p>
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
