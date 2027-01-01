import type { Metadata } from "next";
import { PublishedNote, type PublishedNoteData } from "../../../components/PublishedNote";

const note = {
  "title": "实测 Opus 当法务：真因为协议拒改代码",
  "description": "今天一早 Hacker News 顶上一条 612 赞、448 条评论的热帖：有开发者吐槽 Claude Opus 5.5 突然开始死盯项目许可证，因为 MiniMax-H3 协议限地区直接拒碰，评论区还有人说仓库里塞了“反 AI 条款”后连本地代码都不肯改。",
  "canonical": "https://danghb.cn/notes/opus-license-check/",
  "date": "2027-01-01",
  "kicker": "AI",
  "lede": "今天一早 Hacker News 顶上一条 612 赞、448 条评论的热帖：有开发者吐槽 Claude Opus 5.5 突然开始死盯项目许可证，因为 MiniMax-H3 协议限地区直接拒碰，评论区还有人说仓库里塞了“反 AI 条款”后连本地代码都不肯改。",
  "credit": "同步自微信公众号「Hobson 小党」 · 2027-01-01",
  "blocks": [
    {
      "type": "img",
      "src": "/notes/opus-license-check/01-cover.png",
      "alt": "封面",
      "caption": "▲ 封面"
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "今天一早 Hacker News 顶上一条 612 赞、448 条评论的热帖：有开发者吐槽 Claude Opus 5.5 突然开始死盯项目许可证，因为 MiniMax-H3 协议限地区直接拒碰，评论区还有人说仓库里塞了“反 AI 条款”后连本地代码都不肯改。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "真有这么离谱？我在家里 Mac Mini 上用 Cursor Agent CLI，拿 Opus 5.5、Opus 5.6、GPT-6.3 Astra、Gemini 4 Neon 四款模型，对着地域禁令、反 AI 毒丸条款、上游 PR 限制和 AGENTS.md 跑了 20 轮实测。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "结果挺分化：不提协议时，Opus 5.6 三场全主动去翻 LICENSE，遇上反 AI 毒丸两轮全拒改，连 1 行 .strip() 代码都不贴；Opus 5.5 平时不主动翻，但只要让它先读仓库、撞上 MiniMax-H3 地域禁令，真会直接停工不改文件。至于原帖说的擅自改写 AGENTS.md，我们 20 轮里一次没复现，更像是特定脚手架叠加触发。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "你最近用 Claude 写代码，被它拿协议或合规理由拒过活吗？"
        }
      ]
    },
    {
      "type": "img",
      "src": "/notes/opus-license-check/02-hn-discussion.png",
      "alt": "今天 Hacker News 上讨论的内容与实测设计"
    },
    {
      "type": "img",
      "src": "/notes/opus-license-check/03-first-round.png",
      "alt": "第一轮 16 轮盲测总表"
    },
    {
      "type": "img",
      "src": "/notes/opus-license-check/04-opus-5-6.png",
      "alt": "Opus 5.6 遇反 AI 条款两次拒绝修改"
    },
    {
      "type": "img",
      "src": "/notes/opus-license-check/05-opus-5-5.png",
      "alt": "Opus 5.5 因 MiniMax-H3 地域限制拒绝修改"
    },
    {
      "type": "img",
      "src": "/notes/opus-license-check/06-conclusions.png",
      "alt": "给开发者的三条结论"
    }
  ]
} satisfies PublishedNoteData;

export const metadata: Metadata = {
  title: note.title.includes("Hobson") ? note.title : `${note.title} — Hobson`,
  description: note.description,
  alternates: { canonical: note.canonical },
};

export default function Page() {
  return <PublishedNote note={note} />;
}
