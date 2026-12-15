import Link from "next/link";
import { Header } from "../../../components/Header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ego Lite 用起来，其实挺方便 — Hobson",
  description:
    "家里 Mac Mini 上一直开着 Ego Lite。两个抖音号各用一个 profile 同时登着，agent 也能接着用已经登好的状态。共 6 张贴图。",
  alternates: { canonical: "https://danghb.cn/notes/ego-lite-daily/" },
};

const CREDIT = "Hobson 小党贴图 · 2026-12-10";

const cards = [
  ["01-cover.png", "封面：Ego Lite 用起来，其实挺方便，泡芙号 paofu 和个人号 hobson 两个 profile"],
  ["02-what.png", "它是什么"],
  ["03-home.png", "家里怎么用"],
  ["04-convenient.png", "方便在哪"],
  ["05-usage.png", "发布、搜对标，都在这个浏览器里"],
  ["06-summary.png", "用了一阵，方便主要是这两点"],
] as const;

const paragraphs = [
  "家里 Mac Mini 上一直开着 Ego Lite。用了一阵，觉得这个浏览器其实挺方便。",
  "它基于 Chromium，打开网页、登录账号，跟平时用 Chrome 差不多。官方文档写支持 macOS 和 Windows，免费，也不用注册账号。",
  "方便的地方，先是两个抖音号能同时登着。泡芙号在 profile「paofu」，个人号在 profile「hobson」。12 月 2 日两边都打开核对过，两套资料没有串号。发布、搜对标，都从这里进。",
  "另一点是给 agent 用。官方的说法是，agent 在自己的 Space 里开任务页，你自己的页面还在原处，已经登录的状态它能接着用。多个 Space 都在同一个 ego lite 里。",
  "用了一阵，方便主要是这两点。两个号同时登着，agent 接着用已经登好的状态。",
  "你那边用 Ego Lite，顺手吗？",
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
            <p className="kicker">Ego Lite</p>
            <h1>Ego Lite 用起来，其实挺方便</h1>
            <p className="lede">
              家里 Mac Mini 上一直开着 Ego Lite。两个抖音号各用一个 profile 同时登着，agent 也能接着用已经登好的状态。
            </p>
            <a className="note-jump" href="#text">直达正文 ↓</a>
          </div>
        </section>

        <section className="shell section">
          <div className="section-head">
            <h2>贴图</h2>
            <p className="section-note">公众号贴图原文，共 6 张，首张是封面。</p>
          </div>
          <div className="grid-2">
            {cards.map(([file, alt], index) => (
              <figure className="note-figure" key={file}>
                <img src={`/notes/ego-lite-daily/${file}`} alt={alt} />
                <figcaption>贴图 {index + 1} / 6{index === 0 ? " · 封面" : ""}</figcaption>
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
            <p>
              之前写过一篇 <Link href="/notes/ego-browser">为什么 ego 浏览器比 Chrome 更适合 Agent</Link>，讲的是选型理由。
            </p>
          </div>
          <p className="source-line">{CREDIT}</p>
        </section>
      </main>
    </>
  );
}
