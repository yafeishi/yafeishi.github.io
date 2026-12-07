import { ProjectsCatalog } from "../components/ProjectsCatalog";
import { Header } from "../components/Header";
import { projectGroups } from "../content/projects";
import type { Lang } from "../i18n";

const intro = {
  zh: {
    eyebrow: "Projects",
    title: "我每天在用的，和我做出来的",
    lede: "这些项目都来自自己的真实需求，能开源的就开源。",
    total: (_n: number) => "个项目",
    oss: (_n: number) => "个开源仓库",
    site: (_n: number) => "个网站",
    personal: (_n: number) => "个自用工具",
  },
  en: {
    eyebrow: "Projects",
    title: "What I use every day, and what I built",
    lede: "These came from real needs of my own. What can be open source, is.",
    total: (n: number) => (n === 1 ? "project" : "projects"),
    oss: (n: number) => (n === 1 ? "public repo" : "public repos"),
    site: (n: number) => (n === 1 ? "site" : "sites"),
    personal: (n: number) => (n === 1 ? "private tool" : "private tools"),
  },
};

export function ProjectsView({ lang }: { lang: Lang }) {
  const t = intro[lang];
  const counts = {
    total: projectGroups.reduce((sum, group) => sum + group.items.length, 0),
    oss: projectGroups.find((group) => group.id === "oss")?.items.length ?? 0,
    site: projectGroups.find((group) => group.id === "site")?.items.length ?? 0,
    personal: projectGroups.find((group) => group.id === "private")?.items.length ?? 0,
  };

  return (
    <>
      <Header lang={lang} current="/projects" />
      <main id="main" className="shell">
        <header className="page-intro">
          <p className="kicker">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="lede">{t.lede}</p>
          <p className="project-stats">
            <span>
              <b>{counts.total}</b> {t.total(counts.total)}
            </span>
            <span>
              <b>{counts.oss}</b> {t.oss(counts.oss)}
            </span>
            <span>
              <b>{counts.site}</b> {t.site(counts.site)}
            </span>
            <span>
              <b>{counts.personal}</b> {t.personal(counts.personal)}
            </span>
          </p>
        </header>
        <ProjectsCatalog lang={lang} />
      </main>
    </>
  );
}
