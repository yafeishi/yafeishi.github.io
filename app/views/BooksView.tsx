import { BooksCatalog } from "../components/BooksCatalog";
import { books } from "../content/books";
import { Header } from "../components/Header";
import { PageIntro } from "../components/PageIntro";
import type { Lang } from "../i18n";

const intro = {
  zh: {
    label: "书单 · Reading list",
    title: "我的书架",
    lede: `调优先看证据，再改参数。跑步先学会慢下来，再谈速度。这 ${books.length} 本书里，我记下的是下次遇到问题时，还能用得上的判断。`,
  },
  en: {
    label: "Reading list",
    title: "My bookshelf",
    lede: `Check the evidence before tuning a database. Learn to run slowly before chasing speed. These notes on ${books.length} books capture ideas I can put to work the next time I face a problem.`,
  },
};

export function BooksView({ lang }: { lang: Lang }) {
  return (
    <>
      <Header lang={lang} current="/books" />
      <main id="main" className="shell">
        <PageIntro page="books" copy={intro[lang]} />
        <BooksCatalog lang={lang} />
      </main>
    </>
  );
}
