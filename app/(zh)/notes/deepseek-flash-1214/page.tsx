import Link from "next/link";
import { Header } from "../../../components/Header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DeepSeek 今天更新了 Flash — Hobson",
  description:
    "DeepSeek V4.1 Flash 升到 1214 版，网页端、APP、API 一起换；调用方式和价格不变，电脑操作重点强化。共 7 张贴图。",
  alternates: { canonical: "https://danghb.cn/notes/deepseek-flash-1214/" },
};

const CREDIT = "Hobson 小党贴图 · 2026-12-14";

const cards = [
  ["01-cover.png", "封面：DeepSeek 今天更新了 Flash"],
  ["02-这次换了什么.png", "这次换了什么"],
  ["03-测试分数.png", "测试分数"],
  ["04-耗时.png", "耗时"],
  ["05-自动电脑操作.png", "自动电脑操作"],
  ["06-从零搭项目.png", "从零搭项目"],
  ["07-往前翻.png", "往前翻"],
] as const;

const paragraphs = [
  "今天 DeepSeek API 文档的更新页多了一条，V4.1 Flash 升到 DeepSeek-V4.1-Flash-1214。网页端、APP 和 API 都换成了新模型，页面写它是通过英伟达和昇腾 950DT 联合训练的。",
  "API 这边，调用方式和价格保持不变，还是用 deepseek-flash 就能调到最新模型。",
  "对比上一版 1017，页面列了 5 个测试分数：Terminal Bench 4.1 是 61.1，Terminal Bench Science 0.1 是 46.5，SWE-sweep 13.1，OSWorld V2.1 83.3，THU-ResearchMath 65.7。官方说是显著提升，不过这一条里没列 1017 的分数，涨了多少看不出来。",
  "这次官方强调的是耗时。页面说总输出长度和前代差不多，新模型靠并行工具调用，少等工具返回，端到端任务耗时大幅缩短。具体缩短多少，没给数字。",
  "重点强化的是自动电脑操作，英文叫 Computer Use。给了相应权限、指令说清楚，模型就能在后台操作电脑、读屏幕，把一串操作做完。可以在 DeepSeek Harness、Codex、Claude Code、OpenCode 这些框架里调用。",
  "另外，提示和参考素材给得少也能从零搭完整项目，这项能力页面说在持续提升，例子点了 3D 建模和视频动态场景重建。",
  "还有一点，在 dsh 中已经可以用了。截图的模型列表里，DeepSeek-V4.1-Flash 旁边带着浅色标签「1214」。",
  "往前翻，11-13 把 App 里的联网搜索、文件输入、阅读链接这些能力开放成了 API，10-17 开放了自研搜索 API，也把 Flash 升到了 1017。",
  "据 DeepSeek API 文档更新页，2026-12-14 核对。\nhttps://api-docs.deepseek.com/zh-cn/updates/",
  "你平时用 DeepSeek，是在网页和 App 里聊，还是自己调 API？",
];

export default function Page() {
  return (
    <>
      <Header lang="zh" current="/" />
      <main id="main">
        <section className="shell hero">
          <Link className="notes-back" href="/#notes">← 全部笔记</Link>
          <p className="hero-spine">贴图笔记 · 2026-12-14</p>
          <div>
            <p className="kicker">DeepSeek 更新</p>
            <h1>DeepSeek 今天更新了 Flash</h1>
            <p className="lede">
              DeepSeek V4.1 Flash 升到 1214 版，网页端、APP、API 一起换；调用方式和价格不变，电脑操作重点强化。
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
                <img src={`/notes/deepseek-flash-1214/${file}`} alt={alt} />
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
              <p key={text.slice(0, 24)}>
                {text.startsWith("据 DeepSeek API 文档更新页") ? (
                  <>
                    据 DeepSeek API 文档更新页，2026-12-14 核对。
                    <br />
                    <a href="https://api-docs.deepseek.com/zh-cn/updates/" target="_blank" rel="noopener noreferrer">https://api-docs.deepseek.com/zh-cn/updates/</a>
                  </>
                ) : (
                  text
                )}
              </p>
            ))}
          </div>
          <p className="source-line">{CREDIT}</p>
        </section>
      </main>
    </>
  );
}
