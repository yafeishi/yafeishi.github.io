"use client";

import { useState, type ReactNode } from "react";
import { projectGroups, type ProjectItem, type ProjectKind } from "../content/projects";
import type { Lang } from "../i18n";

const kindLabel: Record<Lang, Record<ProjectKind, string>> = {
  zh: { oss: "开源", site: "网站", private: "自用" },
  en: { oss: "Open source", site: "Site", private: "Private" },
};

const chipLabel: Record<Lang, Record<ProjectKind, string>> = {
  zh: kindLabel.zh,
  en: { oss: "Open source", site: "Sites", private: "Private" },
};

const ui = {
  zh: {
    filters: "按类别筛选",
    all: "全部",
    more: "再看一句",
    stars: (n: number) => `GitHub 星标 ${n}`,
    external: "在新标签页打开",
  },
  en: {
    filters: "Filter by group",
    all: "All",
    more: "One more line",
    stars: (n: number) => `GitHub stars ${n}`,
    external: "Opens in a new tab",
  },
};

type Filter = "all" | ProjectKind;

function text(copy: { zh: string; en: string }, lang: Lang) {
  return copy[lang];
}

function projectName(item: ProjectItem, lang: Lang) {
  return lang === "en" && item.nameEn ? item.nameEn : item.name;
}

function ProjectAnchor({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a className={className} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

export function ProjectsCatalog({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const [filter, setFilter] = useState<Filter>("all");
  const visible = projectGroups.filter((group) => filter === "all" || group.id === filter);
  const chips: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: t.all, count: projectGroups.reduce((sum, group) => sum + group.items.length, 0) },
    ...projectGroups.map((group) => ({
      id: group.id as Filter,
      label: chipLabel[lang][group.id],
      count: group.items.length,
    })),
  ];

  return (
    <div className="project-catalog">
      <div className="book-filters project-filters" role="tablist" aria-label={t.filters}>
        {chips.map((chip) => (
          <button
            key={chip.id}
            type="button"
            role="tab"
            id={`project-filter-${chip.id}`}
            aria-selected={filter === chip.id}
            aria-controls="project-list"
            className={filter === chip.id ? "book-filter active" : "book-filter"}
            onClick={() => setFilter(chip.id)}
          >
            {chip.label} <span className="project-chip-n">{chip.count}</span>
          </button>
        ))}
      </div>
      <div id="project-list">
        {visible.map((group) => (
          <section className="project-group" key={group.id} aria-labelledby={`project-group-${group.id}`}>
            <header className="project-group-h">
              <h2 id={`project-group-${group.id}`}>{text(group.title, lang)}</h2>
              <span className="project-group-n">{group.items.length}</span>
            </header>
            <p className="project-group-note">{text(group.note, lang)}</p>
            <div className="project-list">
              {group.items.map((item) => (
                <article className={item.kind === "private" ? "project-row is-plain" : "project-row"} key={item.name}>
                  <div className="project-title">
                    <h3>
                      {item.kind === "private" ? (
                        projectName(item, lang)
                      ) : (
                        <ProjectAnchor href={item.href}>{projectName(item, lang)}</ProjectAnchor>
                      )}
                    </h3>
                    <span className="project-tag">{kindLabel[lang][item.kind]}</span>
                  </div>
                  <div className="project-body">
                    <p>{text(item.summary, lang)}</p>
                    {item.detail ? (
                      <details className="project-detail">
                        <summary>{t.more}</summary>
                        <p>{text(item.detail, lang)}</p>
                      </details>
                    ) : null}
                  </div>
                  {item.kind === "oss" ? (
                    <p className="project-side">
                      <ProjectAnchor href={item.href} className="project-out">
                        <span className="sr-only">{t.stars(item.stars)}</span>
                        <span aria-hidden="true">★ {item.stars}</span>
                        <span className="project-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </ProjectAnchor>
                    </p>
                  ) : null}
                  {item.kind === "site" ? (
                    <p className="project-side">
                      <ProjectAnchor href={item.href} className="project-out">
                        {item.linkLabel}
                        <span className="project-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </ProjectAnchor>
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
