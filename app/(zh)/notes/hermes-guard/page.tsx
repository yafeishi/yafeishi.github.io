import type { Metadata } from "next";
import { PublishedNote, type PublishedNoteData } from "../../../components/PublishedNote";

const note = {
  "layout": "gallery",
  "title": "Hermes Guard 防空转实测",
  "description": "长期运行的 Personal Agent，除了任务执行能力，还有一个经常被忽视的问题：当上下文反复逼近上限时，如何避免无效压缩？",
  "canonical": "https://danghb.cn/notes/hermes-guard/",
  "date": "2026-12-28",
  "kicker": "AI",
  "lede": "长期运行的 Personal Agent，除了任务执行能力，还有一个经常被忽视的问题：当上下文反复逼近上限时，如何避免无效压缩？",
  "credit": "同步自微信公众号「Hobson 小党」 · 2026-12-28",
  "blocks": [
    {
      "type": "img",
      "src": "/notes/hermes-guard/01-hermes-guard-ca6a60d8.png",
      "alt": "封面：Agent越勤快为何越容易空转"
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "长期运行的 Personal Agent，除了任务执行能力，还有一个经常被忽视的问题：当上下文反复逼近上限时，如何避免无效压缩？"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "Hermes Agent 最近的 Canary 把摘要失败冷却、结构无进展退避、无效压缩熔断和快速回填观察拆成了独立 Guard。我用 12 月 27 日版本的两个官方模块做了隔离回放，12 项测试全部通过，其中状态网格覆盖 1,536 种确定性组合。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "这个设计真正值得借鉴的，是把模型决策与程序约束分离。让模型判断内容价值，让程序控制何时允许重试和恢复。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "注意：此次只验证 Guard 纯逻辑，并未验证实际压缩质量、Token 节约、并发及生产稳定性。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "来源："
        },
        {
          "type": "link",
          "text": "Hermes 官方版本",
          "href": "https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261227T064431Z-v1.1.1"
        },
        {
          "type": "text",
          "text": " · "
        },
        {
          "type": "link",
          "text": "Guard 源码提交",
          "href": "https://github.com/NousResearch/hermes-agent/commit/747d1a1df23ba42f0e6c3a6e6834ef08f7475f1b"
        },
        {
          "type": "text",
          "text": "。"
        }
      ]
    },
    {
      "type": "img",
      "src": "/notes/hermes-guard/02-hermes-guard-70bb154c.png",
      "alt": "压缩不等于进展"
    },
    {
      "type": "img",
      "src": "/notes/hermes-guard/03-hermes-guard-f1eba43c.png",
      "alt": "四道防线"
    },
    {
      "type": "img",
      "src": "/notes/hermes-guard/04-hermes-guard-bb73e341.png",
      "alt": "熔断恢复"
    },
    {
      "type": "img",
      "src": "/notes/hermes-guard/05-hermes-guard-b869df9c.png",
      "alt": "独立测试"
    },
    {
      "type": "img",
      "src": "/notes/hermes-guard/06-hermes-guard-bbaf0c3e.png",
      "alt": "工程启示"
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
