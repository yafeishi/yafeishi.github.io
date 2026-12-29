import type { Metadata } from "next";
import { PublishedNote, type PublishedNoteData } from "../../../components/PublishedNote";

const note = {
  "title": "云端预览我实际点过了",
  "description": "今天在 Codex Cloud 里实际点了 iPhone 预览。Plus 账号进去后，选云端默认环境，没有连接 GitHub 仓库。模型用 GPT-6.3 Astra 轻度，提交泡芙零食计数器这个 SwiftUI 任务，2 分 49 秒出了代码和预览入口。SwiftUI 是苹果写界面用的框架。预览里连点三次 +1，计数…",
  "canonical": "https://danghb.cn/notes/codex-cloud-ios-preview/",
  "date": "2026-12-29",
  "kicker": "AI",
  "lede": "今天在 Codex Cloud 里实际点了 iPhone 预览。Plus 账号进去后，选云端默认环境，没有连接 GitHub 仓库。模型用 GPT-6.3 Astra 轻度，提交泡芙零食计数器这个 SwiftUI 任务，2 分 49 秒出了代码和预览入口。SwiftUI 是苹果写界面用的框架。预览里连点三次 +1，计数从 0 到 3，弹出泡芙变成小泡芙啦。10 秒散步倒计时按秒走完，弹出散步时间到。减 1 和重置也正常，单次点击不到 1…",
  "credit": "同步自微信公众号「Hobson 小党」 · 2026-12-29",
  "blocks": [
    {
      "type": "img",
      "src": "/notes/codex-cloud-ios-preview/codex-cloud-ios-preview-01-cover-43cb2f5.png",
      "alt": "封面",
      "caption": "▲ 封面"
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "今天在 Codex Cloud 里实际点了 iPhone 预览。Plus 账号进去后，选云端默认环境，没有连接 GitHub 仓库。模型用 GPT-6.3 Astra 轻度，提交泡芙零食计数器这个 SwiftUI 任务，2 分 49 秒出了代码和预览入口。SwiftUI 是苹果写界面用的框架。预览里连点三次 +1，计数从 0 到 3，弹出泡芙变成小泡芙啦。10 秒散步倒计时按秒走完，弹出散步时间到。减 1 和重置也正常，单次点击不到 1 秒。中间有两个坑。第一次打开卡在 Opening app，大约 70 秒，点 Reload 后 25 秒内才出画面，前后一共大约 1 分 45 秒。聊天里的私有预览链接，在同一个浏览器点在浏览器中打开，会跳回登录页，要求重新登录。这次 Codex 的回复写了，实时预览通过 WebAssembly 运行 SwiftUI 子集，安装到真机需要 Mac 和 Xcode。WebAssembly 是一种能在浏览器里跑程序的格式。家里 M6 Mac Mini 上，269 行滑雪小游戏的模拟器 SDK 编译用了 2.96 秒，真机 SDK 编译用了 2.41 秒，都一次通过。签名检查是 0 个可用签名身份，所以没有装到真机。你会先拿它试个什么小工具？"
        }
      ]
    },
    {
      "type": "img",
      "src": "/notes/codex-cloud-ios-preview/codex-cloud-ios-preview-02-demo-8424db23.png",
      "alt": "Codex Cloud 实时预览交互"
    },
    {
      "type": "img",
      "src": "/notes/codex-cloud-ios-preview/codex-cloud-ios-preview-03-phone-link-4a.png",
      "alt": "Codex Cloud 生成过程"
    },
    {
      "type": "img",
      "src": "/notes/codex-cloud-ios-preview/codex-cloud-ios-preview-04-limits-8b11ec.png",
      "alt": "两次实测遇到的问题"
    },
    {
      "type": "img",
      "src": "/notes/codex-cloud-ios-preview/codex-cloud-ios-preview-05-macmini-compi.png",
      "alt": "预览能力与真机限制"
    },
    {
      "type": "img",
      "src": "/notes/codex-cloud-ios-preview/codex-cloud-ios-preview-06-signing-7bf4e.png",
      "alt": "Mac Mini 本地编译与签名"
    },
    {
      "type": "img",
      "src": "/notes/codex-cloud-ios-preview/codex-cloud-ios-preview-07-scope-d349694.png",
      "alt": "本次实测范围"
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
