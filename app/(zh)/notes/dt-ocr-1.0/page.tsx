import type { Metadata } from "next";
import { PublishedNote, type PublishedNoteData } from "../../../components/PublishedNote";

const note = {
  "title": "蚂蚁开源 0.8B OCR 登顶，Mac 实测真香",
  "description": "昨天（12 月 28 日）蚂蚁数科开源了 DT-OCR-1.0，权重只有 0.853B（1.6 GB，Apache 2.0 可商用），OmniDocBench v1.6 跑出 97.83 排第一。",
  "canonical": "https://danghb.cn/notes/dt-ocr-1.0/",
  "date": "2026-12-29",
  "kicker": "AI",
  "lede": "昨天（12 月 28 日）蚂蚁数科开源了 DT-OCR-1.0，权重只有 0.853B（1.6 GB，Apache 2.0 可商用），OmniDocBench v1.6 跑出 97.83 排第一。",
  "credit": "同步自微信公众号「Hobson 小党」 · 2026-12-29",
  "blocks": [
    {
      "type": "img",
      "src": "/notes/dt-ocr-1.0/01_cover.png",
      "alt": "封面",
      "caption": "▲ 封面"
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "昨天（12 月 28 日）蚂蚁数科开源了 DT-OCR-1.0，权重只有 0.853B（1.6 GB，Apache 2.0 可商用），OmniDocBench v1.6 跑出 97.83 排第一。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "今天下班前拿家里 24GB Mac Mini M6 原生 BF16 实测了 10 组样本：权重只占 1.59 GB 显存，峰值 2.31 GB，2.78 秒加载完，速度 35–47.5 tok/s。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "实测里，42 格多层合并财报表（压糊到 720px 也测了）、倾斜 2.6° 加红色大水印的报销单、ELBO 复合公式、甚至 9.5px 密集三栏整页都一次过了。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "不过真拿去干活前，有 3 个边界先记下：小表格单独裁图把「跨栏串行」认成了「跨栏并行」；单用表格模式会自动扔掉表外标题和单位行；官方一键部署绑在 Linux CUDA 上，Mac 目前得自己搭切块。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "你平时转 PDF 最头疼哪种：合并单元格错位、公式乱码，还是别人微信发来的带水印糊图？"
        }
      ]
    },
    {
      "type": "img",
      "src": "/notes/dt-ocr-1.0/02_what_is_it.png",
      "alt": "DT-OCR-1.0 是什么：先切再认"
    },
    {
      "type": "img",
      "src": "/notes/dt-ocr-1.0/03_mac_mini_speed.png",
      "alt": "Mac Mini 本地实测速度"
    },
    {
      "type": "img",
      "src": "/notes/dt-ocr-1.0/04_hard_tests.png",
      "alt": "合并财报表、红水印报销单与复合公式实测"
    },
    {
      "type": "img",
      "src": "/notes/dt-ocr-1.0/05_layout_and_pitfalls.png",
      "alt": "实测发现的三个边界"
    },
    {
      "type": "img",
      "src": "/notes/dt-ocr-1.0/06_verdict.png",
      "alt": "适用场景与总结"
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
