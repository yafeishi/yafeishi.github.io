import type { Metadata } from "next";
import { PublishedNote, type PublishedNoteData } from "../../../components/PublishedNote";

const note = {
  "title": "今晚把家里的 Hermes 升到了 1.0",
  "description": "今晚在家里 Mac Mini 上，把 Hermes 从 v0.23.6 升到了 v1.0.0。22:53 开始，先做了备份，备份文件 651M。中间它在等 teamlead 的一条微信会话结束，日志写着 live work is never interrupted，正在干的活不会被打断。然后暂停网关，装好依赖，再把网关…",
  "canonical": "https://danghb.cn/notes/hermes-1-0/",
  "date": "2026-12-10",
  "kicker": "笔记",
  "lede": "今晚在家里 Mac Mini 上，把 Hermes 从 v0.23.6 升到了 v1.0.0。22:53 开始，先做了备份，备份文件 651M。中间它在等 teamlead 的一条微信会话结束，日志写着 live work is never interrupted，正在干的活不会被打断。然后暂停网关，装好依赖，再把网关拉起来。23:03 脚本正常退出，微信和飞书都重新连上了。",
  "credit": "同步自微信公众号「Hobson 小党」 · 2026-12-10",
  "blocks": [
    {
      "type": "img",
      "src": "/notes/hermes-1-0/01-c26d7f4b.png",
      "alt": "贴图 1：封面"
    },
    {
      "type": "img",
      "src": "/notes/hermes-1-0/02-108af421.png",
      "alt": "贴图 2：升级过程"
    },
    {
      "type": "img",
      "src": "/notes/hermes-1-0/03-bfbe7a7f.png",
      "alt": "贴图 3：升级后提示"
    },
    {
      "type": "img",
      "src": "/notes/hermes-1-0/04-1-0-46185d2a.png",
      "alt": "贴图 4：1.0 特性一"
    },
    {
      "type": "img",
      "src": "/notes/hermes-1-0/05-1-0-7b14890a.png",
      "alt": "贴图 5：1.0 特性二"
    },
    {
      "type": "img",
      "src": "/notes/hermes-1-0/06-1-0-f998330d.png",
      "alt": "贴图 6：1.0 特性三"
    },
    {
      "type": "img",
      "src": "/notes/hermes-1-0/07-015cc80e.png",
      "alt": "贴图 7：小结"
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "今晚在家里 Mac Mini 上，把 Hermes 从 v0.23.6 升到了 v1.0.0。22:53 开始，先做了备份，备份文件 651M。中间它在等 teamlead 的一条微信会话结束，日志写着 live work is never interrupted，正在干的活不会被打断。然后暂停网关，装好依赖，再把网关拉起来。23:03 脚本正常退出，微信和飞书都重新连上了。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "升级完日志里还有几条提示，我都没改。default 和另外 9 个配置档配了同一份微信凭证，重复的被拒绝启动。原来按时间自动重置会话的设置不再应用，现在只在发 /new 或 /reset 时重置。Slack 开着但没有机器人凭证。teamlead 的飞书提示 feishu_doc 和 feishu_drive 两个工具集找不到。飞书、Home Assistant、微信三个插件有更新，还没应用。好几个配置档原来的子代理步数上限 250 被去掉了，现在默认不限步数。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "1.0 官方代号 The Olympus Release，GitHub 发布说明是北京时间 12 月 8 日 20:23 发的。挑了几条跟家里有关的。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "桌面端和网页端换了新界面，默认启用，旧布局在设置里还能切回去。群聊跑在网关上，能拉进别的机器上的 bot。提示词缓存会自己管，保温只在比重新发送更便宜时才做，官方推特说 API 花费约低 15%，这是推特的说法，发布说明里没有给实测节省。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "远程或云端的 agent 要你允许，才能在开着桌面端的这台电脑上跑命令、读写文件，默认是关的。本地的 agent 可以存成一个文件，或者挪到云端。飞书、微信这些消息平台从核心拆成了插件，已经在用的会自动装上，设置保留。定时任务这类没人盯着的回合，默认拒绝合并、发版和推到 main。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "升级前的备份还在，真要退回 0.23.6，手里有这份。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "你那边的 Hermes 升到 1.0 了吗？"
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
