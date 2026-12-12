import Link from "next/link";
import { Header } from "../components/Header";
import { BOOK_CAT_EN, books } from "../content/books";
import { career } from "../content/career";
import { GITHUB_SYNCED_AT, githubProfile, publicProjects } from "../content/github";
import { localePath, type Lang } from "../i18n";
import { ProjectMeta } from "./ProjectMeta";

const featuredBooks = ["无伤跑法", "跑步圣经", "高性能 MySQL", "云原生数据库：原理与实践", "纳瓦尔宝典", "人类简史"].map(
  (title) => books.find((book) => book.title === title)!,
);

const content = {
  zh: {
    spine: "夜航 · 不疾不徐",
    lede: "你好，我是 Hobson，一名解决方案架构师。十五年里，从 Oracle DBA、分布式数据库和金融核心系统，走到企业 AI 与 Agent 工程化。我的工作始终站在业务、客户与技术的交汇处：把复杂问题拆清楚，把隐性 know-how 沉淀下来，再把方案做到真实环境里。",
    ctaWork: "查看实践",
    ctaAbout: "关于我",
    x: "推特 @yafeishi",
    focusTitle: "此刻在做",
    focusNote: "把多年数据与架构经验，转化为企业 AI 时代可复用、可验证的交付能力。",
    focuses: [
      {
        title: "企业 AI 转型",
        body: "从高价值活动出发，识别并沉淀 know-how，再把它重构为 Human + AI 工作流。关注的不只是模型，而是从辅助到委派、再到执行的完整能力闭环。",
      },
      {
        title: "Agent 工程化",
        body: "围绕 Context、Tools、Memory、MCP、RAG 与 Evaluation 做持续实践。让 Agent 有清晰边界、可靠工具、可观测过程和交付前验证。",
      },
      {
        title: "数据与云数据库",
        body: "从 Oracle、PostgreSQL 到分布式与云数据库，继续关注迁移、容灾、性能、混合检索，以及数据基础设施怎样成为 AI 的可靠底座。",
      },
    ],
    projectsTitle: "公开项目",
    projectsNote: "把个人实践整理成可以复用、验证和持续维护的开源项目。",
    github: `GitHub @${githubProfile.login} · ${githubProfile.publicRepos} 个公开仓库 · ${githubProfile.bio} · 同步于 ${GITHUB_SYNCED_AT}`,
    careerTitle: "经历",
    careerNote: "从数据库运维与产品，走向数据与企业 AI 解决方案。",
    notesTitle: "我的判断",
    notesNote: "关于企业 AI、工程落地，以及如何真正把事情做成。",
    notes: [
      {
        source: "架构判断",
        text: "企业 AI 的关键，不是接入一个模型，而是让 Context、Data、Tools、Permissions、Governance 与 Evaluation 形成闭环。",
      },
      {
        source: "转型方法",
        text: "把隐性 know-how 结构化，再沿着 Know-how → Workflow → Agent → Capability，把个人经验变成组织能力。",
      },
      { source: "工程原则", text: "知识与上下文优先，工具契约清晰，验证闭环，工程落地优先。" },
      { source: "周记", text: "要有思考，更要有行动，只有动起来，才有进展。" },
    ],
    worksTitle: "精选实践",
    worksAll: "全部实践",
    works: [
      {
        year: "2026",
        title: "herdr-session-history",
        summary: "Herdr 的按 pane 会话历史栏：列出当前 agent 会话的用户轮次，点击即可跳回 Grok 对应提示。",
        tag: "Herdr / Plugin",
        href: "https://github.com/yafeishi/herdr-session-history",
      },
      {
        year: "2026",
        title: "life-twin 数字分身",
        summary: "把多年的 Obsidian 笔记做成能用我口吻说话的第一人称智能体：本地混合检索、长期记忆、文风画像，以及可持续更新的个人上下文。",
        tag: "AI / Memory",
      },
      {
        year: "2026",
        title: "Agent 生产化方法",
        summary: "围绕 MCP、Skill、Harness、沙箱、可观测性与分层评测，持续整理 Agent 从 Demo 走向稳定交付所需要的工程约束。",
        tag: "Agent / Eval",
      },
      {
        year: "2022—",
        title: "金融行业数据库方案",
        summary: "在证券、期货、保险等场景做选型、PoC、迁移与容灾，把分布式数据库和信创替代收成能上线、可运维的方案。",
        tag: "Data / Database",
      },
    ],
    booksTitle: "工作之外",
    booksAll: "全部书单",
  },
  en: {
    spine: "Night voyage · unhurried",
    lede: "Hi, I'm Hobson, a solutions architect. Over fifteen years I've moved from Oracle DBA work, distributed databases and core financial systems to enterprise AI and agent engineering. My work has always sat where business, customers and technology meet: untangling complex problems, capturing the know-how people carry in their heads, and getting solutions running in real environments.",
    ctaWork: "See my work",
    ctaAbout: "About me",
    x: "X @yafeishi",
    focusTitle: "What I'm working on",
    focusNote: "Turning years of data and architecture experience into delivery capabilities for the AI era — reusable and verifiable.",
    focuses: [
      {
        title: "Enterprise AI transformation",
        body: "Start from high-value activities, surface and capture know-how, then rebuild it as Human + AI workflows. The point isn't just the model — it's closing the loop from assistance to delegation to execution.",
      },
      {
        title: "Agent engineering",
        body: "Ongoing, hands-on work across context, tools, memory, MCP, RAG and evaluation, so agents have clear boundaries, reliable tools, observable runs and verification before anything ships.",
      },
      {
        title: "Data & cloud databases",
        body: "From Oracle and PostgreSQL to distributed and cloud databases: migration, disaster recovery, performance and hybrid search — and how data infrastructure becomes a dependable foundation for AI.",
      },
    ],
    projectsTitle: "Open source",
    projectsNote: "Personal experiments, packaged as open-source projects that others can reuse, verify and maintain.",
    github: `GitHub @${githubProfile.login} · ${githubProfile.publicRepos} public repos · ${githubProfile.bio} · synced ${GITHUB_SYNCED_AT}`,
    careerTitle: "Experience",
    careerNote: "From database operations and product work to data and enterprise AI solutions.",
    notesTitle: "What I believe",
    notesNote: "On enterprise AI, engineering that ships, and how things actually get done.",
    notes: [
      {
        source: "Architecture",
        text: "The key to enterprise AI isn't plugging in a model. It's getting context, data, tools, permissions, governance and evaluation to work as one closed loop.",
      },
      {
        source: "Transformation",
        text: "Make tacit know-how explicit, then follow Know-how → Workflow → Agent → Capability to turn individual experience into organizational capability.",
      },
      {
        source: "Engineering",
        text: "Knowledge and context first. Clear tool contracts. Closed verification loops. Shipping over theorizing.",
      },
      { source: "Weekly journal", text: "Think, yes — but above all, act. Progress only comes from moving." },
    ],
    worksTitle: "Selected work",
    worksAll: "All work",
    works: [
      {
        year: "2026",
        title: "herdr-session-history",
        summary: "A per-pane conversation history rail for Herdr: it lists the turns in the current agent session and jumps straight back to the matching prompt in Grok.",
        tag: "Herdr / Plugin",
        href: "https://github.com/yafeishi/herdr-session-history",
      },
      {
        year: "2026",
        title: "life-twin, a digital twin",
        summary: "Years of Obsidian notes turned into a first-person agent that speaks in my voice: local hybrid search, long-term memory, a writing-style profile and personal context that keeps updating.",
        tag: "AI / Memory",
      },
      {
        year: "2026",
        title: "Taking agents to production",
        summary: "An evolving playbook on MCP, skills, harnesses, sandboxes, observability and layered evaluation — the engineering constraints an agent needs to go from demo to dependable delivery.",
        tag: "Agent / Eval",
      },
      {
        year: "2022—",
        title: "Database solutions for finance",
        summary: "Selection, PoCs, migration and disaster recovery for securities, futures and insurance firms — turning distributed databases and domestic-stack replacements into systems that go live and stay maintainable.",
        tag: "Data / Database",
      },
    ],
    booksTitle: "Beyond work",
    booksAll: "Full reading list",
  },
};

export function HomeView({ lang }: { lang: Lang }) {
  const t = content[lang];
  return (
    <>
      <Header lang={lang} current="/" />
      <main id="main">
        <section className="shell hero">
          <p className="hero-spine">{t.spine}</p>
          <div>
            <p className="kicker">Solutions Architect / AI × Data</p>
            <h1>
              <em>Hobson</em>
            </h1>
            <p className="lede">{t.lede}</p>
            <div className="hero-meta">
              <span>Enterprise AI · Data · Agent</span>
              <span>Context → Decision → Action</span>
              <a href="https://x.com/yafeishi" target="_blank" rel="noreferrer">
                {t.x}
              </a>
            </div>
            <div className="cta-row">
              <Link className="btn" href={localePath(lang, "/work")}>
                {t.ctaWork}
              </Link>
              <Link className="btn ghost" href={localePath(lang, "/about")}>
                {t.ctaAbout}
              </Link>
            </div>
          </div>
        </section>

        {lang === "zh" && (
          <section className="shell section" id="notes">
            <div className="section-head">
              <h2>最新文章</h2>
              <p className="section-note">调研与实践笔记。</p>
            </div>
            <div className="work-list">
              {/* content-publisher:latest-notes:start */}
              {/* content-publisher:latest-notes-data:W3sic2x1ZyI6ImVnby1saXRlLWRhaWx5IiwiZGF0ZSI6IjIwMjYtMTItMTAiLCJ0aXRsZSI6IkVnbyBMaXRlIOeUqOi1t+adpe+8jOWFtuWunuaMuuaWueS+vyIsInN1bW1hcnkiOiLlrrbph4wgTWFjIE1pbmkg5LiK5LiA55u05byA552AIEVnbyBMaXRl44CC5Lik5Liq5oqW6Z+z5Y+35ZCE55So5LiA5LiqIHByb2ZpbGUg5ZCM5pe255m7552A77yMYWdlbnQg5Lmf6IO95o6l552A55So5bey57uP55m75aW955qE54q25oCB44CCIiwia2lja2VyIjoi56yU6K6wIn0seyJzbHVnIjoiaGVybWVzLTEtMCIsImRhdGUiOiIyMDI2LTEyLTEwIiwidGl0bGUiOiLku4rmmZrmiorlrrbph4znmoQgSGVybWVzIOWNh+WIsOS6hiAxLjAiLCJzdW1tYXJ5Ijoi5LuK5pma5Zyo5a626YeMIE1hYyBNaW5pIOS4iu+8jOaKiiBIZXJtZXMg5LuOIHYwLjIzLjYg5Y2H5Yiw5LqGIHYxLjAuMOOAgjIyOjUzIOW8gOWni++8jOWFiOWBmuS6huWkh+S7ve+8jOWkh+S7veaWh+S7tiA2NTFN44CC5Lit6Ze05a6D5Zyo562JIHRlYW1sZWFkIOeahOS4gOadoeKApiIsImtpY2tlciI6IueslOiusCJ9LHsic2x1ZyI6ImNoYXRncHQtZG90IiwiZGF0ZSI6IjIwMjYtMTItMDUiLCJ0aXRsZSI6IkNoYXRHUFQgRG90IOS6keeUteiEkeWunua1i++8muiDvei3keS7gOS5iO+8nyIsInN1bW1hcnkiOiLmiJHorqkgQ2hhdEdQVCBEb3Qg5Zyo5a6D6Ieq5bex55qE5LqR55S16ISR5LiK6LeR5LqG5LiA6L2u55+t5rWL44CC6IO95LiN6IO95YaZ5Luj56CB5Y+q5piv56ys5LiA6Zeu77yM5oiR5pu05oOz55+l6YGT77ya5ou/5p2l57yW6K+R44CB6LeR5Y2V5rWL44CB5aSN546w5pWw5o2u5bqT6KGM5Li677yM5aSf5LiN5aSf55So77yfIiwia2lja2VyIjoi56yU6K6wIn1d */}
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
          </section>
        )}

        <section className="shell section">
          <div className="section-head">
            <h2>{t.focusTitle}</h2>
            <p className="section-note">{t.focusNote}</p>
          </div>
          <div className="grid-3">
            {t.focuses.map((item, index) => (
              <article className="card" key={item.title}>
                <p className="card-index">{String(index + 1).padStart(2, "0")}</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="shell section">
          <div className="section-head">
            <h2>{t.projectsTitle}</h2>
            <p className="section-note">{t.projectsNote}</p>
          </div>
          <div className="work-list">
            {publicProjects.map((project) => (
              <article className="work-item" key={project.name}>
                <p className="work-year">OPEN</p>
                <div>
                  <h3>
                    <a href={project.href} target="_blank" rel="noreferrer">
                      {project.name}
                    </a>
                  </h3>
                  <p>{project.summary[lang]}</p>
                  <ProjectMeta project={project} lang={lang} />
                </div>
                <p className="work-tag">{project.tag}</p>
              </article>
            ))}
          </div>
          <p className="github-line">
            <a href={githubProfile.url} target="_blank" rel="noreferrer">
              {t.github}
            </a>
          </p>
        </section>

        <section className="shell section">
          <div className="section-head">
            <h2>{t.careerTitle}</h2>
            <p className="section-note">{t.careerNote}</p>
          </div>
          <div className="timeline">
            {career[lang].map((item) => (
              <article className="timeline-item" key={item.year}>
                <p className="timeline-year">{item.year}</p>
                <div>
                  <h3>{item.role}</h3>
                  <p>{item.org}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="shell section">
          <div className="section-head">
            <h2>{t.notesTitle}</h2>
            <p className="section-note">{t.notesNote}</p>
          </div>
          <div className="note-list">
            {t.notes.map((note) => (
              <blockquote className="note-item" key={note.source}>
                <p>{note.text}</p>
                <cite>{note.source}</cite>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="shell section">
          <div className="section-head">
            <h2>{t.worksTitle}</h2>
            <Link className="btn ghost" href={localePath(lang, "/work")}>
              {t.worksAll}
            </Link>
          </div>
          <div className="work-list">
            {t.works.map((work) => (
              <article className="work-item" key={work.title}>
                <p className="work-year">{work.year}</p>
                <div>
                  <h3>
                    {"href" in work && work.href ? (
                      <a href={work.href} target="_blank" rel="noreferrer">
                        {work.title}
                      </a>
                    ) : (
                      work.title
                    )}
                  </h3>
                  <p>{work.summary}</p>
                </div>
                <p className="work-tag">{work.tag}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="shell section">
          <div className="section-head">
            <h2>{t.booksTitle}</h2>
            <Link className="btn ghost" href={localePath(lang, "/books")}>
              {t.booksAll}
            </Link>
          </div>
          <div className="book-list">
            {featuredBooks.map((book) => (
              <article className="book-item" key={book.title}>
                <p className="book-cat">
                  {lang === "en" ? BOOK_CAT_EN[book.cat as keyof typeof BOOK_CAT_EN] : book.cat}
                </p>
                <h3>{lang === "en" ? book.en.title : book.title}</h3>
                <p>{lang === "en" ? book.en.author : book.author}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
