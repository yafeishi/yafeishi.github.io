import Link from "next/link";
import { localePath, ui, type Lang, type PagePath } from "../i18n";
import { LangSwitch } from "./LangSwitch";
import { ThemeSwitch } from "./ThemeSwitch";

const paths: PagePath[] = ["/", "/about", "/work", "/projects", "/books"];

export function Header({ lang, current }: { lang: Lang; current: PagePath }) {
  const t = ui[lang];
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href={localePath(lang, "/")} className="mark">
          <svg width="33" height="34" viewBox="0 0 36 37" fill="currentColor" aria-hidden="true">
            <path d="M18.4 1C13.8 11.5 8.3 19.1 2 25l16.4-2.2ZM21 6l11 19-11-2.2Z" />
            <path d="M.5 28c11.7-2.5 23-2.5 35 0L30 33l-22 .6Z" />
          </svg>
          Hobson
        </Link>
        <div className="header-actions">
          <nav className="nav" aria-label={t.navLabel}>
            {paths.map((path) => (
              <Link
                key={path}
                href={localePath(lang, path)}
                className={current === path ? "active" : undefined}
                aria-current={current === path ? "page" : undefined}
              >
                {t.nav[path]}
              </Link>
            ))}
          </nav>
          <div className="header-controls">
            <ThemeSwitch lang={lang} />
            <LangSwitch lang={lang} current={current} />
          </div>
        </div>
      </div>
    </header>
  );
}
