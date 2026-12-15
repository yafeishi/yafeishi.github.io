type PageIntroProps = {
  page: "projects" | "work" | "books";
  copy: { label: string; title: string; lede: string };
};

export function PageIntro({ page, copy }: PageIntroProps) {
  return (
    <header className="page-intro">
      <div>
        <p className="kicker">{copy.label}</p>
        <h1>{copy.title}<span aria-hidden="true">.</span></h1>
        <p className="lede">{copy.lede}</p>
      </div>
      <img src={`/${page}.webp`} width="1200" height="768" fetchPriority="high" alt="" />
    </header>
  );
}
