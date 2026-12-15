import { ProjectsCatalog } from "../components/ProjectsCatalog";
import { Header } from "../components/Header";
import { PageIntro } from "../components/PageIntro";
import type { Lang } from "../i18n";

const intro = {
  zh: {
    label: "项目 · Projects",
    title: "我的工具箱",
    lede: "一篇文章要发到几个平台，我就做了本地发布台。想知道每天用 AI 写了多久代码，我做了个计时器，只算真正动手的时间。",
  },
  en: {
    label: "Projects",
    title: "My toolkit",
    lede: "I built a local publishing desk to send one article to several platforms. When I wanted to know how much time I spent coding with AI, I built a tracker that counts only active use.",
  },
};

export function ProjectsView({ lang }: { lang: Lang }) {
  return (
    <>
      <Header lang={lang} current="/projects" />
      <main id="main" className="shell">
        <PageIntro page="projects" copy={intro[lang]} />
        <ProjectsCatalog lang={lang} />
      </main>
    </>
  );
}
