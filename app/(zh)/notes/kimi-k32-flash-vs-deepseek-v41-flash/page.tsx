import type { Metadata } from "next";
import { PublishedNote, type PublishedNoteData } from "../../../components/PublishedNote";

const note = {
  "title": "Kimi K3.2 vs DeepSeek V4.1 实测",
  "description": "Kimi K3.2 Flash 刚发布，我拿它和 DeepSeek V4.1 Flash 在本机网关跑了一遍：52 道题，覆盖日常使用、Hermes 助手、办公文档三类场景。",
  "canonical": "https://danghb.cn/notes/kimi-k32-flash-vs-deepseek-v41-flash/",
  "date": "2026-12-22",
  "kicker": "AI",
  "lede": "Kimi K3.2 Flash 刚发布，我拿它和 DeepSeek V4.1 Flash 在本机网关跑了一遍：52 道题，覆盖日常使用、Hermes 助手、办公文档三类场景。",
  "credit": "同步自微信公众号「Hobson 小党」 · 2026-12-22",
  "blocks": [
    {
      "type": "img",
      "src": "/notes/kimi-k32-flash-vs-deepseek-v41-flash/01-2a651f11.png",
      "alt": "封面",
      "caption": "▲ 封面"
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "Kimi K3.2 Flash 刚发布，我拿它和 DeepSeek V4.1 Flash 在本机网关跑了一遍：52 道题，覆盖日常使用、Hermes 助手、办公文档三类场景。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "纯文字、图片、长上下文、多步工具链，两家基本打平；差别在视频——Kimi 能直接看视频，DeepSeek 在本机这条通道上返回 400，其他渠道未复核。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "官方价格（2026-12-22 核对）：两家高峰时段同价，输入 2 元、输出 8 元每百万 token，DeepSeek 闲时减半。"
        }
      ]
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
