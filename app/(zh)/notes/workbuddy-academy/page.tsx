import Link from "next/link";
import { Header } from "../../../components/Header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WorkBuddy 官方课程都有啥 — Hobson",
  description:
    "WorkBuddy 官方学习中心 Buddy 学院：「全部学习资源」里一共 323 条，官方精选是「WorkBuddy 入门第一课」。共 7 张贴图。",
  alternates: { canonical: "https://danghb.cn/notes/workbuddy-academy/" },
};

const CREDIT = "Hobson 小党贴图 · 2026-12-14";

const cards = [
  ["01-封面.png", "封面：WorkBuddy 官方课程都有啥"],
  ["02-学院里有什么.png", "学院里有什么"],
  ["03-入门第一课.png", "入门第一课"],
  ["04-入门之后的课.png", "入门之后的课"],
  ["05-岗位实践.png", "岗位实践"],
  ["06-方案与认证.png", "方案与认证"],
  ["07-怎么学.png", "怎么学"],
] as const;

const paragraphs = [
  "WorkBuddy 官方出了个学习中心，叫 Buddy 学院，首页标题是「学会用 WorkBuddy，让办公更轻松」。我把公开页面翻了一遍。",
  "「全部学习资源」里一共 323 条：课程 14 门，实践 31 个，解决方案 278 个。",
  "官方精选放的是「WorkBuddy 入门第一课」，页面写着「不需要任何基础，任何人都可以从这门课开始」。共 16 课，约 2 小时，分四个模块：认识 WorkBuddy，让它成为你的专属工具，在任意场景使用，共享、协作与安全。这门是图文课，16 课下面还有 120 个小节。",
  "往后还有 Prompt、功能进阶、定时任务、手机端和小程序、AI 使用安全与数据防护这些课。",
  "想看自己岗位怎么用，可以翻「实践」，多数是视频课。法务、数据分析、内容运营、财务、人事、行政、招聘、电商运营、外贸都有单独一场，还有从 0 到 1 搭小程序的。",
  "解决方案按行业和角色分。行业有制造业、零售、跨境电商、金融、教育培训、医疗健康、电信、能源化工、汽车、泛互联网 10 个；角色有 HR、财务、行政、法务、销售、市场、运营、产品、采购。",
  "页面底部是认证专区，列了 4 项：OPC 从业者、应用师、高级应用师，还有腾讯云人工智能前沿部署工程师（FDE）。学院里也有对应的备考课。",
  "另外有个线下的「WorkBuddy FDE 精英班」，页面写的是线下集训、90 天陪伴、能力认证。",
  "这几页上我没看到课程价格。课程目录和图文内容，不登录也能打开看。",
  "你是刚开始用 WorkBuddy，还是已经在拿它干活了？",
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
            <p className="kicker">WorkBuddy 学院</p>
            <h1>WorkBuddy 官方课程都有啥</h1>
            <p className="lede">
              WorkBuddy 官方学习中心 Buddy 学院，「全部学习资源」里一共 323 条，官方精选是「WorkBuddy 入门第一课」。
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
                <img src={`/notes/workbuddy-academy/${file}`} alt={alt} />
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
              <p key={text.slice(0, 12)}>
                {text}
                {text.startsWith("这几页上我没看到课程价格") && (
                  <>
                    <br />
                    入口：<a href="https://www.workbuddy.cn/academy" target="_blank" rel="noopener noreferrer">https://www.workbuddy.cn/academy</a>
                  </>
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
