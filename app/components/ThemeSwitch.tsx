"use client";

import { useEffect, useState } from "react";
import { ui, type Lang } from "../i18n";
import { THEME_STORAGE_KEY, resolveTheme, type Theme } from "../theme";

export function ThemeSwitch({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const [theme, setTheme] = useState<Theme>("classic");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setTheme(resolveTheme(document.documentElement.dataset.theme));
    setReady(true);

    function syncPreference(event: StorageEvent) {
      if (event.key !== THEME_STORAGE_KEY && event.key !== null) return;
      const next = resolveTheme(event.newValue);
      document.documentElement.dataset.theme = next;
      setTheme(next);
    }

    window.addEventListener("storage", syncPreference);
    return () => window.removeEventListener("storage", syncPreference);
  }, []);

  function selectTheme(next: Theme) {
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // The current page still switches when browser storage is unavailable.
    }
  }

  return (
    <div className="theme-switch" role="group" aria-label={t.themeGroup} hidden={!ready}>
      <button type="button" title={t.themeClassic} aria-pressed={theme === "classic"} onClick={() => selectTheme("classic")}>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21 13A9 9 0 0 1 11 3a9.1 9.1 0 1 0 10 10Z" />
        </svg>
        <span className="sr-only">{t.themeClassic}</span>
      </button>
      <button type="button" title={t.themeGlass} aria-pressed={theme === "glass"} onClick={() => selectTheme("glass")}>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </svg>
        <span className="sr-only">{t.themeGlass}</span>
      </button>
    </div>
  );
}
