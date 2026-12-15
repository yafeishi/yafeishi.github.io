const icons: Record<string, string> = {
  专注提示: "M3 8V4h4m10 0h4v4m0 8v4h-4M7 20H3v-4M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0",
  "ai-time-guard": "M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0m9-5v5l4 2",
  "content-publisher": "m2 8 10-5 10 5-10 5Zm0 4 10 5 10-5M2 16l10 5 10-5",
  "apple-tv-controller": "M2 5h20v13H2zM9 21h6m-5-13 5 3.5-5 3.5z",
  "video-maker": "M3 5h13v14H3zM16 10l6-4v12l-6-4",
  "composer-history-dsh": "M2 5h20v14H2zM5 9h.5m3 0H9m3 0h.5m3 0h3M5 12h.5m3 0H9m3 0h.5m3 0h3M8 15h8",
  "herdr-session-history": "M3 4v6h6m-6 0a9 9 0 1 1 2 8m7-11v6l4 2",
  "herdr-agent-quota": "M4 18a10 10 0 1 1 16 0H4Zm8-3 5-6M5 13h1m12 0h1m-7-7v1",
  "wecom-keepalive": "M2 12h5l3-8 4 16 3-8h5",
  调研站: "M4 10a6.5 6.5 0 1 0 13 0 6.5 6.5 0 1 0-13 0m11 5 6 6",
  服务状态: "M3 19V9m6 10V4m6 15v-7m6 7V6",
  笔记: "M4 3h16v18H4zM8 8h8M8 12h8M8 16h4",
};

export function ProjectIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d={icons[name] ?? "M3 4h18v16H3zM7 9l3 3-3 3m6 0h4"} />
    </svg>
  );
}
