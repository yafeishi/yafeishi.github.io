import type { Metadata } from "next";
import { PublishedNote, type PublishedNoteData } from "../../../components/PublishedNote";

const note = {
  "title": "36MB 的 TinyASR，拉来 4 个离线 ASR 同机比了比",
  "description": "昨天 Telegram 把离线语音转文字引擎 TinyASR 从 GPL-3.0 改成 Apache 2.0，连 75 种语言的 INT4 量化权重一起开放商用，冲上 Hugging Face 趋势榜第一。",
  "canonical": "https://danghb.cn/notes/tinyasr-comparison/",
  "date": "2026-12-30",
  "kicker": "AI",
  "lede": "昨天 Telegram 把离线语音转文字引擎 TinyASR 从 GPL-3.0 改成 Apache 2.0，连 75 种语言的 INT4 量化权重一起开放商用，冲上 Hugging Face 趋势榜第一。",
  "credit": "同步自微信公众号「Hobson 小党」 · 2026-12-30",
  "blocks": [
    {
      "type": "img",
      "src": "/notes/tinyasr-comparison/01-cover.png",
      "alt": "封面",
      "caption": "▲ 封面"
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "昨天 Telegram 把离线语音转文字引擎 TinyASR 从 GPL-3.0 改成 Apache 2.0，连 75 种语言的 INT4 量化权重一起开放商用，冲上 Hugging Face 趋势榜第一。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "上午我在家里 Mac Mini 上跑了 TinyASR，后来又拿同一批音频，把 4 个常用的离线 ASR 放在同一台机器上跑了一遍：Whisper large-v3-turbo、Whisper small、阿里的 SenseVoiceSmall 和 Paraformer-large。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "1. 体积确实小：TinyASR 中文包 35.52 MiB，Whisper small 459 MiB，SenseVoice 893 MiB，Paraformer 944 MiB，Whisper turbo 1539 MiB。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "2. 但小不等于最快：70.7 秒普通话，Paraformer 0.67 秒（105.3×），SenseVoice 1.02 秒（69.2×），TinyASR 贪心模式 1.73 秒（40.8×），Whisper small 2.21 秒（32.0×），turbo 3.16 秒（22.4×）。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "3. 长音频里 TinyASR 把「加载」听成「家在」，Whisper small 也一样；turbo、SenseVoice、Paraformer 听对了。「偏置」这个词 5 个模型全写错。20 秒切块处的重复，只有 TinyASR 有。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "4. 中英混杂大家都吃力：只有 Paraformer 听对了 TinyASR，但它把 Apache 听成「f ph」。粤语 TinyASR 和 SenseVoice 保留粤语写法比较好，Paraformer 整句乱掉；英文是两个 Whisper 拼写最稳。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "所以要塞进手机 App 或浏览器，TinyASR 的体积优势很实在；在电脑本地转普通话，SenseVoice 和 Paraformer 更快也更稳一些。你转文字更在乎模型够小，还是转出来够准？"
        }
      ]
    },
    {
      "type": "img",
      "src": "/notes/tinyasr-comparison/02-why-hot.png",
      "alt": "TinyASR 为什么突然爆了"
    },
    {
      "type": "img",
      "src": "/notes/tinyasr-comparison/03-speed-ram.png",
      "alt": "Mac Mini M6 速度实测"
    },
    {
      "type": "img",
      "src": "/notes/tinyasr-comparison/04-zh-accuracy.png",
      "alt": "普通话抗噪与长音频实测"
    },
    {
      "type": "img",
      "src": "/notes/tinyasr-comparison/05-code-switch.png",
      "alt": "中英混杂与热词偏置"
    },
    {
      "type": "img",
      "src": "/notes/tinyasr-comparison/06-multi-and-pitfall.png",
      "alt": "粤语、英文与语种识别"
    },
    {
      "type": "img",
      "src": "/notes/tinyasr-comparison/07-compare-size-speed.png",
      "alt": "5 个离线 ASR 的体积、加载时间与速度对比"
    },
    {
      "type": "img",
      "src": "/notes/tinyasr-comparison/08-compare-choice.png",
      "alt": "5 个离线 ASR 的转写内容对比与选型"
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
