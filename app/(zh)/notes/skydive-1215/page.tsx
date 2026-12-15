import Link from "next/link";
import { Header } from "../../../components/Header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "开口就做，又快又准 — Hobson",
  description:
    "OpenAI 发布 Skydive：开口或打字，它看着桌面替你点、替你打字。反应速度默认档 17 倍，做完一个桌面任务快了 5 倍多。共 7 张贴图。",
  alternates: { canonical: "https://danghb.cn/notes/skydive-1215/" },
};

const CREDIT = "Hobson 小党贴图 · 2026-12-15";

const cards = [
  ["01.png", "封面：开口就做，又快又准"],
  ["02.png", "话没说完就动手"],
  ["03.png", "发布会一路加速"],
  ["04.png", "三个速度数字"],
  ["05.png", "准在细节"],
  ["06.png", "谁能用和额度"],
  ["07.png", "随时能叫停"],
] as const;

const paragraphs = [
  "北京时间 12 月 15 日凌晨，OpenAI 直播发布 Skydive。开口，或者打字，它看着你的整个桌面，替你点、替你打字。话没说完，它常常已经开始做第一步。官方直播回放大约 23 分钟。",
  "快，有三个官方数字。反应速度：默认档 17 倍，最快档 26 倍。做完一个桌面任务：OSWorld 2.1 测试里约 2 分钟，以前约 11 分钟，快了 5 倍多，准确率相近。17 倍、26 倍是反应有多快，5 倍多是一件事从头到尾做完有多快。对比对象都是同一个模型跑旧的电脑操作。",
  "准，看发布会现场。Gmail 演示里，它按口述换字体、加下划线，署名 Ari, Luke, and Ryan 时加上牛津逗号；说发送，它先停下来等确认。旁边的人聊天，它分得清哪些话是对它说的。Illustrator 演示里，它出错后很快自己纠正。视频里找台上戴墨镜的画面，第一次没找准，再找，找到后暂停。",
  "现场还有这些：2048 先听口令走，再说「能多快就多快」，它越玩越快。受伤后用不了键盘的 Steve Way，只用声音在 Premiere 里剪切、调色、导出。",
  "谁能用：Mac 上的 Pro 100、200、500，欧洲经济区、英国、瑞士的 Pro 暂未开放；Business Premium 席位全球可用。Plus 不在名单里，直播说假期会给 Plus 和 Business Standard 一些免费使用时间，细节之后公布。",
  "能用多久：额度全部用来跑 Skydive 时，官方估算每周大约 Pro 100 为 5 小时，Pro 200 为 10 小时，Pro 500 默认档 25 小时，最快档 2.7 小时，Business Premium 5 小时。",
  "快，但你随时能叫停。动鼠标或打字可以让它暂停，点停止或 1 秒内按两次 Esc 停下当前任务。",
  "你要是能用上 Skydive，第一件想让它替你做的事是什么？",
];

export default function Page() {
  return (
    <>
      <Header lang="zh" current="/" />
      <main id="main">
        <section className="shell hero">
          <Link className="notes-back" href="/#notes">← 全部笔记</Link>
          <p className="hero-spine">贴图笔记 · 2026-12-15</p>
          <div>
            <p className="kicker">OpenAI Skydive</p>
            <h1>开口就做，又快又准</h1>
            <p className="lede">
              OpenAI 发布 Skydive：开口或打字，它看着桌面替你点、替你打字。反应速度默认档 17 倍，做完一个桌面任务快了 5 倍多。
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
                <img src={`/notes/skydive-1215/${file}`} alt={alt} />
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
              <p key={text.slice(0, 24)}>{text}</p>
            ))}
          </div>
          <p className="source-line">{CREDIT}</p>
        </section>
      </main>
    </>
  );
}
