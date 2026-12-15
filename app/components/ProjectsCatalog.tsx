"use client";

import { useState } from "react";
import { projectGroups, type ProjectItem, type ProjectKind } from "../content/projects";
import type { Lang } from "../i18n";
import { ProjectIcon } from "./ProjectIcon";

const chipLabel: Record<Lang, Record<ProjectKind, string>> = {
  zh: { oss: "开源", site: "网站", private: "自用" },
  en: { oss: "Open source", site: "Sites", private: "Private" },
};

const ui = {
  zh: {
    filters: "按类别筛选",
    all: "全部",
    more: "使用细节",
  },
  en: {
    filters: "Filter by group",
    all: "All",
    more: "Details",
  },
};

type Filter = "all" | ProjectKind;

function ProjectCard({ item, lang }: { item: ProjectItem; lang: Lang }) {
  const name = lang === "en" && item.nameEn ? item.nameEn : item.name;
  return (
    <article className="project-row">
      <ProjectIcon name={item.name} />
      <h3>
        {item.kind === "private" ? name : (
          <a href={item.href} {...(item.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
            {name}
            <span className="project-out">
              {item.kind === "oss" ? "GitHub" : item.linkLabel} <span aria-hidden="true">↗</span>
            </span>
          </a>
        )}
      </h3>
      <p>{item.summary[lang]}</p>
      {item.detail && (
        <details className="project-detail">
          <summary>{ui[lang].more}</summary>
          <p>{item.detail[lang]}</p>
        </details>
      )}
    </article>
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
      <div className="filters project-filters" role="group" aria-label={t.filters}>
        {chips.map((chip) => (
          <button
            key={chip.id}
            type="button"
            aria-pressed={filter === chip.id}
            aria-controls="project-list"
            onClick={() => setFilter(chip.id)}
          >
            {chip.label} <span>{chip.count}</span>
          </button>
        ))}
      </div>
      <div id="project-list">
        {visible.map((group) => (
          <section className="project-group" key={group.id} aria-labelledby={`project-group-${group.id}`}>
            <h2 id={`project-group-${group.id}`}>{group.title[lang]}</h2>
            <p className="section-note">{group.note[lang]}</p>
            <div className="project-list">
              {group.items.map((item) => (
                <ProjectCard key={item.name} item={item} lang={lang} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
