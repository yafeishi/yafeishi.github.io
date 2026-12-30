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
              {/* content-publisher:latest-notes-data:W3sic2x1ZyI6InRpbnlhc3ItY29tcGFyaXNvbiIsImRhdGUiOiIyMDI2LTEyLTMwIiwidGl0bGUiOiIzNk1CIOeahCBUaW55QVNS77yM5ouJ5p2lIDQg5Liq56a757q/IEFTUiDlkIzmnLrmr5Tkuobmr5QiLCJzdW1tYXJ5Ijoi5pio5aSpIFRlbGVncmFtIOaKiuemu+e6v+ivremfs+i9rOaWh+Wtl+W8leaTjiBUaW55QVNSIOS7jiBHUEwtMy4wIOaUueaIkCBBcGFjaGUgMi4w77yM6L+eIDc1IOenjeivreiogOeahCBJTlQ0IOmHj+WMluadg+mHjeS4gOi1t+W8gOaUvuWVhueUqO+8jOWGsuS4iiBIdWdnaW7igKYiLCJraWNrZXIiOiJBSSJ9LHsic2x1ZyI6ImR0LW9jci0xLjAiLCJkYXRlIjoiMjAyNi0xMi0yOSIsInRpdGxlIjoi6JqC6JqB5byA5rqQIDAuOEIgT0NSIOeZu+mhtu+8jE1hYyDlrp7mtYvnnJ/pppkiLCJzdW1tYXJ5Ijoi5pio5aSp77yIMTIg5pyIIDI4IOaXpe+8ieiaguiageaVsOenkeW8gOa6kOS6hiBEVC1PQ1ItMS4w77yM5p2D6YeN5Y+q5pyJIDAuODUzQu+8iDEuNiBHQu+8jEFwYWNoZSAyLjAg5Y+v5ZWG55So77yJ77yMT21uaURvY0JlbmNoIHYxLjYg6LeR5Ye6IDk34oCmIiwia2lja2VyIjoiQUkifSx7InNsdWciOiJjb2RleC1jbG91ZC1pb3MtcHJldmlldyIsImRhdGUiOiIyMDI2LTEyLTI5IiwidGl0bGUiOiLkupHnq6/pooTop4jmiJHlrp7pmYXngrnov4fkuoYiLCJzdW1tYXJ5Ijoi5LuK5aSp5ZyoIENvZGV4IENsb3VkIOmHjOWunumZheeCueS6hiBpUGhvbmUg6aKE6KeI44CCUGx1cyDotKblj7fov5vljrvlkI7vvIzpgInkupHnq6/pu5jorqTnjq/looPvvIzmsqHmnInov57mjqUgR2l0SHViIOS7k+W6k+OAguaooeWei+eUqCBHUFQtNi4zIEFzdHJhIOi9u+W6pu+8jOaPkOS6pOazoeKApiIsImtpY2tlciI6IkFJIn0seyJzbHVnIjoiaGVybWVzLWd1YXJkIiwiZGF0ZSI6IjIwMjYtMTItMjgiLCJ0aXRsZSI6Ikhlcm1lcyBHdWFyZCDpmLLnqbrovazlrp7mtYsiLCJzdW1tYXJ5Ijoi6ZW/5pyf6L+Q6KGM55qEIFBlcnNvbmFsIEFnZW5077yM6Zmk5LqG5Lu75Yqh5omn6KGM6IO95Yqb77yM6L+Y5pyJ5LiA5Liq57uP5bi46KKr5b+96KeG55qE6Zeu6aKY77ya5b2T5LiK5LiL5paH5Y+N5aSN6YC86L+R5LiK6ZmQ5pe277yM5aaC5L2V6YG/5YWN5peg5pWI5Y6L57yp77yfIiwia2lja2VyIjoiQUkifSx7InNsdWciOiJnbG0tNS00LW9wZW4td2VpZ2h0cy0xMjI0IiwiZGF0ZSI6IjIwMjYtMTItMjQiLCJ0aXRsZSI6IkdMTS01LjQg57uI5LqO5byA5rqQ5p2D6YeN5LqG77yaNzI3IEdpQiDnmoQgTG9vcCBUcmFuc2Zvcm1lcu+8jOaIkeaLv+ecn+WunuS7o+eggeWNlea1i+WSjCBHTE0tNS4zIOato+mdoui3keS6huS4gOi9riIsInN1bW1hcnkiOiJHTE0tNS40IOW8gOa6kOadg+mHjeWunua1i++8mjI0SyDkuIrpmZDkuIvkuKTlpZfnoazmoLjlt6XnqIvljZXmtYsgMjQvMjQg5LiA5qyh5YWo6L+H77yMR0xNLTUuMyDkuKTpgZPpopjpg73lnKjmgJ3ogIPph4zogJfliLAgMjQsNTc0IHRva2VuIOayoeWQkOWHuuS7o+egge+8m+S9hiA4LDE5MiDnmoTpu5jorqTkuIrpmZDkvJrorqkgR0xNLTUuNCDpopHnuYHmiKrmlq3jgIIiLCJraWNrZXIiOiJBSSJ9LHsic2x1ZyI6ImtpbWktazMtMi12cy1kZWVwc2Vlay12NC0xIiwiZGF0ZSI6IjIwMjYtMTItMjIiLCJ0aXRsZSI6IktpbWkgSzMuMiB2cyBEZWVwU2VlayBWNC4xIOWunua1iyIsInN1bW1hcnkiOiJLaW1pIEszLjIgRmxhc2gg5Yia5Y+R5biD77yM5oiR5ou/5a6D5ZKMIERlZXBTZWVrIFY0LjEgRmxhc2gg5Zyo5pys5py6572R5YWz6LeR5LqG5LiA6YGN77yaNTIg6YGT6aKY77yM6KaG55uW5pel5bi45L2/55So44CBSGVybWVzIOWKqeaJi+OAgeWKnuWFrOaWh+aho+S4ieexu+WcuuaZr+OAgiIsImtpY2tlciI6IkFJIn0seyJzbHVnIjoid29ya2J1ZGR5LWFjYWRlbXkiLCJkYXRlIjoiMjAyNi0xMi0xNCIsInRpdGxlIjoiV29ya0J1ZGR5IOWumOaWueivvueoi+mDveacieWVpSIsInN1bW1hcnkiOiJXb3JrQnVkZHkg5a6Y5pa55a2m5Lmg5Lit5b+DIEJ1ZGR5IOWtpumZou+8jOOAjOWFqOmDqOWtpuS5oOi1hOa6kOOAjemHjOS4gOWFsSAzMjMg5p2h77yM5a6Y5pa557K+6YCJ5piv44CMV29ya0J1ZGR5IOWFpemXqOesrOS4gOivvuOAjeOAgiIsImtpY2tlciI6IueslOiusCJ9LHsic2x1ZyI6ImVnby1saXRlLWRhaWx5IiwiZGF0ZSI6IjIwMjYtMTItMTAiLCJ0aXRsZSI6IkVnbyBMaXRlIOeUqOi1t+adpe+8jOWFtuWunuaMuuaWueS+vyIsInN1bW1hcnkiOiLlrrbph4wgTWFjIE1pbmkg5LiK5LiA55u05byA552AIEVnbyBMaXRl44CC5Lik5Liq5oqW6Z+z5Y+35ZCE55So5LiA5LiqIHByb2ZpbGUg5ZCM5pe255m7552A77yMYWdlbnQg5Lmf6IO95o6l552A55So5bey57uP55m75aW955qE54q25oCB44CCIiwia2lja2VyIjoi56yU6K6wIn1d */}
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
