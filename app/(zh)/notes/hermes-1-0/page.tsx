import Link from "next/link";
import { Header } from "../../../components/Header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "今晚把家里的 Hermes 升到了 1.0 — Hobson",
  description:
    "今晚在家里 Mac Mini 上，把 Hermes 从 v0.23.6 升到了 v1.0.0。升级过程、升级后日志里的提示，以及 1.0 里跟家里有关的几条变化，共 7 张贴图。",
  alternates: { canonical: "https://danghb.cn/notes/hermes-1-0/" },
};

const CREDIT = "同步自微信公众号「Hobson 小党」· 2026-12-10 · 原发公众号贴图";

const cards = [
  ["01-c26d7f4b.png", "封面：今晚把家里的 Hermes 升到了 1.0，从 v0.23.6 到 v1.0.0"],
  ["02-108af421.png", "从 22:53 到 23:03：备份、等待会话、暂停网关、装依赖、拉起网关"],
  ["03-bfbe7a7f.png", "升级完看到的几条提示"],
  ["04-1-0-46185d2a.png", "Hermes 1.0 改了什么"],
  ["05-1-0-7b14890a.png", "动作的电脑，要先点允许"],
  ["06-1-0-f998330d.png", "跟家里这套有关的三条"],
  ["07-015cc80e.png", "升级本身挺顺，提示还有几条挂着"],
] as const;

const paragraphs = [
  "今晚在家里 Mac Mini 上，把 Hermes 从 v0.23.6 升到了 v1.0.0。22:53 开始，先做了备份，备份文件 651M。中间它在等 teamlead 的一条微信会话结束，日志写着 live work is never interrupted，正在干的活不会被打断。然后暂停网关，装好依赖，再把网关拉起来。23:03 脚本正常退出，微信和飞书都重新连上了。",
  "升级完日志里还有几条提示，我都没改。default 和另外 9 个配置档配了同一份微信凭证，重复的被拒绝启动。原来按时间自动重置会话的设置不再应用，现在只在发 /new 或 /reset 时重置。Slack 开着但没有机器人凭证。teamlead 的飞书提示 feishu_doc 和 feishu_drive 两个工具集找不到。飞书、Home Assistant、微信三个插件有更新，还没应用。好几个配置档原来的子代理步数上限 250 被去掉了，现在默认不限步数。",
  "1.0 官方代号 The Olympus Release，GitHub 发布说明是北京时间 12 月 8 日 20:23 发的。挑了几条跟家里有关的。",
  "桌面端和网页端换了新界面，默认启用，旧布局在设置里还能切回去。群聊跑在网关上，能拉进别的机器上的 bot。提示词缓存会自己管，保温只在比重新发送更便宜时才做，官方推特说 API 花费约低 15%，这是推特的说法，发布说明里没有给实测节省。",
  "远程或云端的 agent 要你允许，才能在开着桌面端的这台电脑上跑命令、读写文件，默认是关的。本地的 agent 可以存成一个文件，或者挪到云端。飞书、微信这些消息平台从核心拆成了插件，已经在用的会自动装上，设置保留。定时任务这类没人盯着的回合，默认拒绝合并、发版和推到 main。",
  "升级前的备份还在，真要退回 0.23.6，手里有这份。",
  "你那边的 Hermes 升到 1.0 了吗？",
];

export default function Page() {
  return (
    <>
      <Header lang="zh" current="/" />
      <main id="main">
        <section className="shell hero">
          <Link className="notes-back" href="/#notes">← 全部笔记</Link>
          <p className="hero-spine">贴图笔记 · 2026-12-10</p>
          <div>
            <p className="kicker">Hermes 1.0</p>
            <h1>今晚把家里的 Hermes 升到了 1.0</h1>
            <p className="lede">
              今晚在家里 Mac Mini 上，把 Hermes 从 v0.23.6 升到了 v1.0.0。22:53 开始，23:03 脚本正常退出，微信和飞书都重新连上了。
            </p>
            <a className="note-jump" href="#text">直达正文 ↓</a>
          </div>
        </section>

        <section className="shell section">
          <div className="section-head">
            <h2>贴图</h2>
            <p className="section-note">公众号贴图原文，共 7 张，首张是封面。</p>
          </div>
          <div className="grid-2">
            {cards.map(([file, alt], index) => (
              <figure className="note-figure" key={file}>
                <img src={`/notes/hermes-1-0/${file}`} alt={alt} />
                <figcaption>贴图 {index + 1} / 7{index === 0 ? " · 封面" : ""}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="shell section" id="text">
          <div className="section-head">
            <h2>正文</h2>
            <Link className="btn ghost" href="/">返回主页</Link>
          </div>
          <div className="prose">
            {paragraphs.map((text) => (
              <p key={text.slice(0, 12)}>{text}</p>
            ))}
          </div>
          <p className="source-line">{CREDIT}</p>
        </section>
      </main>
    </>
  );
}
