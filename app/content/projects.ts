// Public project list for /projects/. Star counts were read from the GitHub API
// (GET /repos/yafeishi/<name>) on GITHUB_STARS_AS_OF. Descriptions are limited
// to what those READMEs, repo descriptions, or a live page response actually say.
//
// Checked the same day and left off:
// - r.danghb.cn returned HTTP 503 with an offline message, so it is not listed.

export const GITHUB_STARS_AS_OF = "2026-12-07";

export type ProjectKind = "oss" | "site" | "private";

type Copy = { zh: string; en: string };

type ProjectBase = {
  name: string;
  /** English label when it differs from `name`. Repo names stay as written. */
  nameEn?: string;
  summary: Copy;
  /** Second sentence, hidden until the reader asks. */
  detail?: Copy;
};

export type ProjectItem =
  | (ProjectBase & { kind: "oss"; href: string; stars: number })
  | (ProjectBase & { kind: "site"; href: string; linkLabel: string })
  | (ProjectBase & { kind: "private" });

export type ProjectGroup = {
  id: ProjectKind;
  title: Copy;
  note: Copy;
  items: ProjectItem[];
};

export const projectGroups: ProjectGroup[] = [
  {
    id: "oss",
    title: { zh: "开源", en: "Open source" },
    note: {
      zh: `公开在 GitHub 的仓库。★ 后的数字是 ${GITHUB_STARS_AS_OF} 或项目收录当日从 GitHub API 获取的星标。`,
      en: `Public GitHub repositories. Star counts come from the GitHub API on ${GITHUB_STARS_AS_OF} or the date the project was added.`,
    },
    items: [
      {
        kind: "oss",
        name: "专注提示",
        nameEn: "Focus Banner",
        href: "https://github.com/yafeishi/focus-banner",
        stars: 0,
        summary: {
          zh: "macOS 菜单栏工具，把正在做的事和已经用掉的时间显示在屏幕上。",
          en: "A macOS menu bar app that keeps your current tasks and elapsed time visible on screen.",
        },
        detail: {
          zh: "每项独立计时，可单独或全部暂停和继续。完成用时保存在本机，提示条可直接拖动位置和调节不透明度。",
          en: "Pause and resume timers individually or together, and review completed durations on your Mac. Drag the banner to reposition it and use the opacity slider to adjust its visibility.",
        },
      },
      {
        kind: "oss",
        name: "ai-time-guard",
        href: "https://github.com/yafeishi/ai-time-guard",
        stars: 0,
        summary: {
          zh: "本地优先的 macOS 菜单栏应用，按实际使用时间统计 Cursor、Claude Code、Codex 等 AI 编程工具。",
          en: "A local-first macOS menu bar app that tracks active time in AI coding tools such as Cursor, Claude Code, and Codex.",
        },
        detail: {
          zh: "可以设每日限额，在本机看趋势和分享卡片。使用记录默认留在自己的 Mac 上。",
          en: "It can set a daily limit and show trends and a share card on the machine. Usage history stays on the Mac by default.",
        },
      },
      {
        kind: "oss",
        name: "content-publisher",
        href: "https://github.com/yafeishi/content-publisher",
        stars: 0,
        summary: {
          zh: "本地内容工作台：用 AI 辅助起稿，并可把内容同步到微信公众号、墨问、小红书和 Obsidian。",
          en: "A local content workspace for AI-assisted drafting, with optional sync to WeChat Official Accounts, Mowen, Xiaohongshu, and Obsidian.",
        },
        detail: {
          zh: "选题、素材、草稿和发布记录放在本机。它同步过来的笔记，会出现在这个主页的「最新文章」里。",
          en: "Topics, assets, drafts, and publish records stay on the machine. Notes it syncs are inserted into the latest-articles section on the Chinese homepage.",
        },
      },
      {
        kind: "oss",
        name: "apple-tv-controller",
        href: "https://github.com/yafeishi/apple-tv-controller",
        stars: 0,
        summary: {
          zh: "跑在 macOS 上的本地网页遥控器，在同一局域网里发现并控制 Apple TV。",
          en: "A local web remote that runs on macOS and finds and controls an Apple TV on the same network.",
        },
        detail: {
          zh: "能做播放、音量和方向键。默认只听本机，没有云账号。",
          en: "Playback, volume, and a D-pad. It listens on localhost by default, and it has no cloud account.",
        },
      },
      {
        kind: "oss",
        name: "video-maker",
        href: "https://github.com/yafeishi/video-maker",
        stars: 0,
        summary: {
          zh: "视频工作台：每部片是一个网页，无头 Chrome 逐帧截图，配音、配乐和字幕走同一条时间线，再用 ffmpeg 出片。",
          en: "A video workbench: each film is a web page, headless Chrome captures frames, and voice, music, and subtitles share one timeline before ffmpeg cuts the file.",
        },
        detail: {
          zh: "浏览器里可以实时预览、拖时间轴，并一键渲染。",
          en: "The browser studio can preview live, scrub the timeline, and render in one step.",
        },
      },
      {
        kind: "oss",
        name: "composer-history-dsh",
        href: "https://github.com/yafeishi/composer-history-dsh",
        stars: 0,
        summary: {
          zh: "DeepSeek Harness 上的实验性插件：草稿为空时，用 ↑ / ↓ 翻本会话已发送的消息。",
          en: "An experimental DeepSeek Harness plugin: with an empty draft, ↑ / ↓ walks messages already sent in the current conversation.",
        },
        detail: {
          zh: "仓库写明仍是 0.x，核心逻辑有模拟测试，尚未在真实界面完成端到端验证。",
          en: "The repo marks it as 0.x: the core logic has simulation tests and has not yet been verified end to end on the real interface.",
        },
      },
      {
        kind: "oss",
        name: "herdr-session-history",
        href: "https://github.com/yafeishi/herdr-session-history",
        stars: 0,
        summary: {
          zh: "Herdr 插件：每个窗格一份当前会话的轮次列表，点一下就跳到对应的用户输入。",
          en: "A Herdr plugin: each pane gets a list of turns in the current session, and choosing one jumps to that user prompt.",
        },
        detail: {
          zh: "列表跟窗格走，关掉那个窗格，这条栏也一起关掉。",
          en: "The list belongs to that pane. Closing the pane closes the rail.",
        },
      },
      {
        kind: "oss",
        name: "herdr-agent-quota",
        href: "https://github.com/yafeishi/herdr-agent-quota",
        stars: 0,
        summary: {
          zh: "Herdr 插件：在 Agent 侧栏按凭证查看 Claude、Codex、Grok、Cursor 等的额度、上下文和缓存。",
          en: "A Herdr plugin that shows credential-scoped quota, context, and cache for Claude, Codex, Grok, Cursor, and others in the Agent sidebar.",
        },
        detail: {
          zh: "简介里的范围还包括 Agy、OpenCode、Pi、omp、Devin 和 Muse。侧栏按 Space 分组。",
          en: "The repo description also names Agy, OpenCode, Pi, omp, Devin, and Muse. The sidebar groups rows by Space.",
        },
      },
      {
        kind: "oss",
        name: "wecom-keepalive",
        href: "https://github.com/yafeishi/wecom-keepalive",
        stars: 0,
        summary: {
          zh: "不联网的 macOS 小工具：空闲一段时间并完成倒计时后，把鼠标挪动 1 像素。",
          en: "An offline macOS utility that moves the mouse by one pixel after an idle period and a countdown.",
        },
        detail: {
          zh: "用 Swift 写成。不读取企业微信里的内容；倒计时期间如果有真实操作，这一次会取消。",
          en: "Written in Swift. It does not read WeCom data, and real input during the countdown cancels that nudge.",
        },
      },
    ],
  },
  {
    id: "site",
    title: { zh: "网站", en: "Sites" },
    note: {
      zh: `这些地址在 ${GITHUB_STARS_AS_OF} 打开有响应。当时打不开的没有放进来。`,
      en: `These URLs responded on ${GITHUB_STARS_AS_OF}. Anything that did not respond that day is left off.`,
    },
    items: [
      {
        kind: "site",
        name: "调研站",
        nameEn: "Research",
        href: "https://research.danghb.cn/",
        linkLabel: "research.danghb.cn",
        summary: {
          zh: "调研报告站。打开后先到登录页。",
          en: "A research-report site. Opening it lands on a login page.",
        },
      },
      {
        kind: "site",
        name: "服务状态",
        nameEn: "Status",
        href: "https://status.danghb.cn/",
        linkLabel: "status.danghb.cn",
        summary: {
          zh: "服务状态页，用异地节点看服务是否在线。",
          en: "A status page that checks whether services are up from a remote probe.",
        },
      },
      {
        kind: "site",
        name: "笔记",
        nameEn: "Notes",
        href: "/#notes",
        linkLabel: "danghb.cn",
        summary: {
          zh: "写在这个主页上的调研与实践笔记。",
          en: "Research and practice notes published on this site.",
        },
      },
    ],
  },
  {
    id: "private",
    title: { zh: "自用工具", en: "Tools I keep to myself" },
    note: {
      zh: "只在自己的机器上用。这里只有名字和一句话，没有仓库链接。",
      en: "These stay on my own machines. A name and one line, and no repository link.",
    },
    items: [
      {
        kind: "private",
        name: "web-shell",
        summary: {
          zh: "浏览器里的本地终端。",
          en: "A local terminal in the browser.",
        },
      },
      {
        kind: "private",
        name: "meeting-copilot",
        summary: {
          zh: "本地离线的会议助手：实时转写、知识库检索，并收成一图纪要。",
          en: "An offline, on-device meeting assistant: live transcription, knowledge-base search, and a one-image summary.",
        },
      },
      {
        kind: "private",
        name: "x-operator",
        summary: {
          zh: "X 运营自动化。",
          en: "Automation for running X.",
        },
      },
      {
        kind: "private",
        name: "puff-ops",
        summary: {
          zh: "泡芙运营台，记下抖音和 YouTube Shorts 的过程与数据。",
          en: "An ops desk for Puff: process and numbers for Douyin and YouTube Shorts.",
        },
      },
      {
        kind: "private",
        name: "ops-dashboard",
        summary: {
          zh: "运维总控。",
          en: "An operations console.",
        },
      },
      {
        kind: "private",
        name: "Mac Mini 本地模型",
        nameEn: "Local model on a Mac Mini",
        summary: {
          zh: "在 24GB 内存的 M6 Mac Mini 上跑 Qwen4-35B-A3B。",
          en: "Qwen4-35B-A3B running on a 24GB M6 Mac Mini.",
        },
      },
    ],
  },
];

export function projectItems(): ProjectItem[] {
  return projectGroups.flatMap((group) => group.items);
}
