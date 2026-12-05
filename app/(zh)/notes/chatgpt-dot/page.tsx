import type { Metadata } from "next";
import { PublishedNote, type PublishedNoteData } from "../../../components/PublishedNote";

const note = {
  "title": "ChatGPT Dot 云电脑实测：能跑什么？",
  "description": "我让 ChatGPT Dot 在它自己的云电脑上跑了一轮短测。能不能写代码只是第一问，我更想知道：拿来编译、跑单测、复现数据库行为，够不够用？",
  "canonical": "https://danghb.cn/notes/chatgpt-dot/",
  "date": "2026-12-05",
  "kicker": "笔记",
  "lede": "我让 ChatGPT Dot 在它自己的云电脑上跑了一轮短测。能不能写代码只是第一问，我更想知道：拿来编译、跑单测、复现数据库行为，够不够用？",
  "credit": "同步自微信公众号「Hobson 小党」 · 2026-12-05",
  "blocks": [
    {
      "type": "img",
      "src": "/notes/chatgpt-dot/1796478243522-z2u3v.jpg",
      "alt": "封面",
      "caption": "▲ 封面"
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "我让 ChatGPT Dot 在它自己的云电脑上跑了一轮短测。能不能写代码只是第一问，我更想知道：拿来编译、跑单测、复现数据库行为，够不够用？"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "这次看到的是 9 vCPU、9.7 GiB 内存、20 GB 工作盘。系统是 Debian 13，CPU 型号显示为 AMD EPYC 9V74，没检测到可用 GPU。Linux 报的 2.596 GHz 是虚拟机读数，不是物理核心的实时主频。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "OpenSSL SHA-256 用 9 个并发进程时约为单进程的 8 倍；512 MiB 内存复制中位数 14.4 GiB/s。磁盘顺序读写分别是 2.1、1.9 GB/s；4 KiB、QD1 随机读写约 9500、14400 IOPS。SQLite 用 WAL + FULL、单行提交的小测试，约 3100 次提交/秒，P95 约 0.83 ms。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "我会拿它做编译、单测和 MySQL／PostgreSQL 的功能验证。磁盘是 384 MiB 短测，绕过了 Linux 页缓存，但不排除云端缓存；随机写没逐次刷盘。别拿这些数字当生产库性能，也别当成能保证 24 小时在线的服务器。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "2026 年 12 月 5 日单次环境实测，非官方固定规格。"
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
