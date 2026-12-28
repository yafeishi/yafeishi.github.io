import type { Metadata } from "next";
import { PublishedNote, type PublishedNoteData } from "../../../components/PublishedNote";

const note = {
  "title": "GLM-5.4 终于开源权重了：727 GiB 的 Loop Transformer，我拿真实代码单测和 GLM-5.3 正面跑了一轮",
  "description": "GLM-5.4 开源权重实测：拆 config.json 看 Loop Transformer，读 GLM-5.4 License，并用智谱 Coding Plan 和 GLM-5.3 跑代码单测、速度和看图对比。",
  "canonical": "https://danghb.cn/notes/glm-5-4-open-weights-1224/",
  "date": "2026-12-24",
  "kicker": "AI",
  "lede": "GLM-5.4 开源权重实测：24K 上限下两套硬核工程单测 24/24 一次全过，GLM-5.3 两道题都在思考里耗到 24,574 token 没吐出代码；但 8,192 的默认上限会让 GLM-5.4 频繁截断。",
  "credit": "Hobson 小党 · 2026-12-24",
  "blocks": [
    {
      "type": "img",
      "src": "/notes/glm-5-4-open-weights-1224/cover.jpg",
      "alt": "GLM-5.4 开源权重实测封面"
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "2026 年 12 月 23 日（UTC），智谱（Z.ai）在 Hugging Face 正式放出了旗舰模型 "
        },
        {
          "type": "strong",
          "text": "GLM-5.4"
        },
        {
          "type": "text",
          "text": " 的开源权重（"
        },
        {
          "type": "code",
          "text": "zai-org/GLM-5.4"
        },
        {
          "type": "text",
          "text": " 与 "
        },
        {
          "type": "code",
          "text": "zai-org/GLM-5.4-BF16"
        },
        {
          "type": "text",
          "text": "）。过去 24 小时里，X 上关于 GLM-5.4 和 Loop Transformer 的非转发讨论冲到了 "
        },
        {
          "type": "strong",
          "text": "2,282 条"
        },
        {
          "type": "text",
          "text": "，是这两天 AI 圈最热的新模型事件。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "GLM-5.4 的 API 其实一个月前（11 月 23 日）就上线了，但这次开源权重之所以把社区炸出来，原因有三件："
        }
      ]
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "text",
          "text": "它是行业里第一个在 "
        },
        {
          "type": "strong",
          "text": "750B 量级"
        },
        {
          "type": "text",
          "text": " 落地并开源的 "
        },
        {
          "type": "strong",
          "text": "Loop Transformer（循环深度架构）"
        },
        {
          "type": "text",
          "text": " 旗舰模型；"
        }
      ]
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "text",
          "text": "官方同步给了 SGLang（PR 里直接上了 81 套 recipe、覆盖 11 种硬件）、vLLM、TokenSpeed 和 Transformers 的 Day-0 支持；"
        }
      ]
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "text",
          "text": "它用的不是 MIT / Apache 2.0，而是一份自带「10 亿美元 MaaS 审查条款」的自定义协议 "
        },
        {
          "type": "code",
          "text": "GLM-5.4 License"
        },
        {
          "type": "text",
          "text": "。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "光看宣传稿没意思。我直接拉了 Hugging Face 仓库里的 "
        },
        {
          "type": "code",
          "text": "config.json"
        },
        {
          "type": "text",
          "text": " 和 "
        },
        {
          "type": "code",
          "text": "LICENSE"
        },
        {
          "type": "text",
          "text": " 原文逐条核对，又用自己手上的智谱 Coding Plan（"
        },
        {
          "type": "code",
          "text": "open.bigmodel.cn/api/coding/paas/v4"
        },
        {
          "type": "text",
          "text": "）对 "
        },
        {
          "type": "code",
          "text": "glm-5.4"
        },
        {
          "type": "text",
          "text": " 和上一代非循环基线 "
        },
        {
          "type": "code",
          "text": "glm-5.3"
        },
        {
          "type": "text",
          "text": " 跑了一套 5 组实测（含 24 道自动化 Python 单元测试、流式延迟监控、事实克制探针和原生看图）。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "先给结论："
        },
        {
          "type": "strong",
          "text": "GLM-5.4 确实不是换皮小改，它的 Loop 架构把「难代码收敛能力」拉高了一个档位——在 24K 上限下两套硬核工程单测 24/24 一次全过，而 GLM-5.3 两道题全在思考里死循环到 24,574 token 没吐出代码。但它也把「马拉松思考」和 20%–30% 的解码降速摆到了台面上：如果你在 IDE 或 Agent 里还留着 "
        },
        {
          "type": "code",
          "text": "max_tokens=8192"
        },
        {
          "type": "strong",
          "text": " 的默认上限，直接切 GLM-5.4 大概率会频繁截断翻车。"
        }
      ]
    },
    {
      "type": "h2",
      "text": "一、拆开 config.json：Loop Transformer 到底改了什么？"
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "很多人看到「Loop Transformer」容易以为是学术界玩具。直接看 "
        },
        {
          "type": "code",
          "text": "zai-org/GLM-5.4"
        },
        {
          "type": "text",
          "text": " 仓库的真实文件（"
        },
        {
          "type": "code",
          "text": "lastModified: 2026-12-23T15:32:13Z"
        },
        {
          "type": "text",
          "text": "）："
        }
      ]
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "strong",
          "text": "体量"
        },
        {
          "type": "text",
          "text": "：官方 FP8 仓库共 292 个文件，总大小 "
        },
        {
          "type": "strong",
          "text": "726.69 GiB（780.27 GB）"
        },
        {
          "type": "text",
          "text": "；总参数约 754B，MoE 架构（256 个路由专家 + 1 个共享专家，每 token 激活 8 个，激活参数约 32B），前 3 层 dense、后 75 层 sparse，上下文长度 "
        },
        {
          "type": "strong",
          "text": "1,048,576（1M）"
        },
        {
          "type": "text",
          "text": "，原生多模态视觉。"
        }
      ]
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "strong",
          "text": "循环结构"
        },
        {
          "type": "text",
          "text": "：物理层数 "
        },
        {
          "type": "code",
          "text": "num_hidden_layers: 78"
        },
        {
          "type": "text",
          "text": "，但配置文件里明确拆成了三段："
        },
        {
          "type": "text",
          "text": "\n    · "
        },
        {
          "type": "code",
          "text": "loop_prelude_layers: 26"
        },
        {
          "type": "text",
          "text": "（前段 26 层，跑 1 遍）"
        },
        {
          "type": "text",
          "text": "\n    · "
        },
        {
          "type": "code",
          "text": "loop_layers: 28"
        },
        {
          "type": "text",
          "text": " × "
        },
        {
          "type": "code",
          "text": "loop_cycles: 2"
        },
        {
          "type": "text",
          "text": "（中段 28 层，"
        },
        {
          "type": "strong",
          "text": "共享权重跑 2 遍"
        },
        {
          "type": "text",
          "text": "）"
        },
        {
          "type": "text",
          "text": "\n    · "
        },
        {
          "type": "code",
          "text": "loop_coda_layers: 24"
        },
        {
          "type": "text",
          "text": "（尾段 24 层，跑 1 遍）"
        }
      ]
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "strong",
          "text": "算一笔账"
        },
        {
          "type": "text",
          "text": "：物理权重还是 78 层，但每次前向传播实际走了 "
        },
        {
          "type": "code",
          "text": "26 + 28×2 + 24 = 106"
        },
        {
          "type": "text",
          "text": " 层——"
        },
        {
          "type": "strong",
          "text": "不增加一字节层权重，白嫖了 +35.9% 的有效网络深度"
        },
        {
          "type": "text",
          "text": "。"
        }
      ]
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "strong",
          "text": "防显存爆炸的两个关键补丁"
        },
        {
          "type": "text",
          "text": "："
        },
        {
          "type": "text",
          "text": "\n    1. "
        },
        {
          "type": "code",
          "text": "loop_swa_window: 128"
        },
        {
          "type": "text",
          "text": "：第二遍循环不重存完整 KV Cache，而是复用第一遍的稀疏 KV，只额外保留 128 token 的局部滑动窗口 KV；"
        },
        {
          "type": "text",
          "text": "\n    2. "
        },
        {
          "type": "code",
          "text": "indexer_types"
        },
        {
          "type": "text",
          "text": " 里 78 层只有 21 层是 "
        },
        {
          "type": "code",
          "text": "full"
        },
        {
          "type": "text",
          "text": "，其余 57 层都是 "
        },
        {
          "type": "code",
          "text": "shared"
        },
        {
          "type": "text",
          "text": "（稀疏注意力索引复用，"
        },
        {
          "type": "code",
          "text": "index_topk: 2048"
        },
        {
          "type": "text",
          "text": "）。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "用大白话说：这套架构是用 "
        },
        {
          "type": "strong",
          "text": "多付约 30% 的推理算力（时间）"
        },
        {
          "type": "text",
          "text": "，换 "
        },
        {
          "type": "strong",
          "text": "接近 2T–3T 参数模型的推理深度（空间）"
        },
        {
          "type": "text",
          "text": "，同时尽量不让 1M 长上下文的 KV Cache 翻倍。"
        }
      ]
    },
    {
      "type": "h2",
      "text": "二、先看 GLM-5.4 License：这把锁到底锁的是谁？"
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "仓库里的 "
        },
        {
          "type": "code",
          "text": "LICENSE"
        },
        {
          "type": "text",
          "text": " 不是标准开源协议，而是 "
        },
        {
          "type": "code",
          "text": "GLM-5.4 License"
        },
        {
          "type": "text",
          "text": "。我把中英文原文通读了一遍，核心就两条："
        }
      ]
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "strong",
          "text": "绝大多数人完全免费商用"
        },
        {
          "type": "text",
          "text": "：使用、修改、微调、分发、做衍生模型、嵌入到你的终端产品（App / SaaS / Agent 工具）里商用，都不受限制。"
        }
      ]
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "strong",
          "text": "第 2 条的 10 亿美元门槛"
        },
        {
          "type": "text",
          "text": "：只有当你（或你的关联方）经营 "
        },
        {
          "type": "strong",
          "text": "Model as a Service（MaaS，即直接卖模型 API 推理或微调服务）"
        },
        {
          "type": "text",
          "text": "，"
        },
        {
          "type": "strong",
          "text": "且"
        },
        {
          "type": "text",
          "text": " 任意连续 12 个月合并总收入超过 "
        },
        {
          "type": "strong",
          "text": "10 亿美元"
        },
        {
          "type": "text",
          "text": " 时，商用前必须通过 Z.AI 的安全审查。条款还专门排除了两类情况：(a) 只把模型能力嵌进具体产品功能里的终端应用；(b) 单纯中转别人托管的 API。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "说白了，这份协议根本不是防个人开发者或创业公司的，它是精准卡住 AWS、Azure、GCP 和头部大云厂商「白嫖权重、直接上云卖低价 API 抢第一方生意」的防线。对国内中小团队、企业私有化部署和个人开发者来说，基本等同于宽松商用许可。"
        }
      ]
    },
    {
      "type": "h2",
      "text": "三、实测环境与真实数据：GLM-5.4 vs GLM-5.3"
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "所有测试均在 2026-12-24 傍晚通过智谱 Coding Plan（"
        },
        {
          "type": "code",
          "text": "https://open.bigmodel.cn/api/coding/paas/v4/chat/completions"
        },
        {
          "type": "text",
          "text": "，"
        },
        {
          "type": "code",
          "text": "stream=True"
        },
        {
          "type": "text",
          "text": "，"
        },
        {
          "type": "code",
          "text": "temperature=1.0"
        },
        {
          "type": "text",
          "text": "，"
        },
        {
          "type": "code",
          "text": "top_p=0.95"
        },
        {
          "type": "text",
          "text": "）完成。顺便发现一个小细节：在这个接口上请求 "
        },
        {
          "type": "code",
          "text": "glm-5"
        },
        {
          "type": "text",
          "text": " 或 "
        },
        {
          "type": "code",
          "text": "glm-5.1"
        },
        {
          "type": "text",
          "text": "，服务端实际返回的 "
        },
        {
          "type": "code",
          "text": "model"
        },
        {
          "type": "text",
          "text": " 都是 "
        },
        {
          "type": "code",
          "text": "glm-5.3"
        },
        {
          "type": "text",
          "text": "；只有显式传 "
        },
        {
          "type": "code",
          "text": "glm-5.4"
        },
        {
          "type": "text",
          "text": " 才会落到新模型。"
        }
      ]
    },
    {
      "type": "h3",
      "text": "1. 速度与轻中度任务：单 token 慢了 25%，但总耗时反而更快"
    },
    {
      "type": "table",
      "headers": [
        "任务",
        "模型与档位",
        "总耗时",
        "TTFT / TTFAT",
        "思考 token / 正文 token",
        "吞吐 (tok/s)",
        "结果"
      ],
      "rows": [
        [
          "S1：3句中文限制（每句≤20字、无英文）",
          "glm-5.3",
          "14.79s",
          "1.16s / 14.57s",
          "1,481 / 33",
          "102.38",
          "通过"
        ],
        [
          "S1",
          "glm-5.4 (low)",
          "1.89s",
          "1.08s / 1.08s",
          "30 / 1*",
          "16.42",
          "通过"
        ],
        [
          "S1",
          "glm-5.4 (默认)",
          "3.75s",
          "1.22s / 3.31s",
          "107 / 34",
          "37.60",
          "通过"
        ],
        [
          "S1",
          "glm-5.4 (max)",
          "17.80s",
          "1.71s / 17.52s",
          "1,245 / 31",
          "71.67",
          "通过"
        ],
        [
          "S2：5人排班逻辑题（唯一解）",
          "glm-5.3",
          "9.49s",
          "0.71s / 9.11s",
          "749 / 68",
          "86.07",
          "通过"
        ],
        [
          "S2",
          "glm-5.4 (low)",
          "5.49s",
          "1.48s / 4.15s",
          "158 / 114",
          "49.56",
          "通过"
        ],
        [
          "S2",
          "glm-5.4 (默认)",
          "7.85s",
          "1.31s / 4.29s",
          "203 / 297",
          "63.71",
          "通过"
        ],
        [
          "S2",
          "glm-5.4 (max)",
          "14.19s",
          "1.34s / 12.60s",
          "743 / 133",
          "61.72",
          "通过"
        ]
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "注：S1 "
        },
        {
          "type": "code",
          "text": "low"
        },
        {
          "type": "text",
          "text": " 档 API 返回的 "
        },
        {
          "type": "code",
          "text": "completion_tokens_details"
        },
        {
          "type": "text",
          "text": " 中 "
        },
        {
          "type": "code",
          "text": "answer_tokens"
        },
        {
          "type": "text",
          "text": " 统计为 1，实际输出了完整 3 句 49 字中文并通过格式校验。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "这组数据很有意思："
        }
      ]
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "strong",
          "text": "底层解码速度确实慢了"
        },
        {
          "type": "text",
          "text": "：在长输出持续解码时，"
        },
        {
          "type": "code",
          "text": "glm-5.3"
        },
        {
          "type": "text",
          "text": " 稳定在 "
        },
        {
          "type": "strong",
          "text": "85–102 tok/s"
        },
        {
          "type": "text",
          "text": "，"
        },
        {
          "type": "code",
          "text": "glm-5.4"
        },
        {
          "type": "text",
          "text": " 落在 "
        },
        {
          "type": "strong",
          "text": "57–76 tok/s"
        },
        {
          "type": "text",
          "text": "，慢了约 "
        },
        {
          "type": "strong",
          "text": "20%–30%"
        },
        {
          "type": "text",
          "text": "。这和前面 "
        },
        {
          "type": "code",
          "text": "config.json"
        },
        {
          "type": "text",
          "text": " 算出来的「多跑 35.9% 层数」几乎严丝合缝。"
        }
      ]
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "strong",
          "text": "但在简单/中等题上，"
        },
        {
          "type": "code",
          "text": "glm-5.4"
        },
        {
          "type": "strong",
          "text": " 默认档比 "
        },
        {
          "type": "code",
          "text": "glm-5.3"
        },
        {
          "type": "strong",
          "text": " 更克制"
        },
        {
          "type": "text",
          "text": "：同样写三句限制字数的中文，"
        },
        {
          "type": "code",
          "text": "glm-5.3"
        },
        {
          "type": "text",
          "text": " 纠结了 1,481 个思考 token，"
        },
        {
          "type": "code",
          "text": "glm-5.4"
        },
        {
          "type": "text",
          "text": " 默认档只用了 107 个，总耗时从 14.79 秒压到 3.75 秒。"
        }
      ]
    },
    {
      "type": "h3",
      "text": "2. 硬核工程代码（24 道自动化单测）：撞上 max_tokens=8192 陷阱，放开上限后见真章"
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "我出了两道容错率很低的工程题，全部用 Python "
        },
        {
          "type": "code",
          "text": "unittest"
        },
        {
          "type": "text",
          "text": " 自动跑分："
        }
      ]
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "strong",
          "text": "任务 A（MVCC 事务 KV 存储，12 个单测）"
        },
        {
          "type": "text",
          "text": "：快照隔离、读己之写、删除可见性、嵌套 "
        },
        {
          "type": "code",
          "text": "savepoint"
        },
        {
          "type": "text",
          "text": " / "
        },
        {
          "type": "code",
          "text": "rollback_to"
        },
        {
          "type": "text",
          "text": "、回滚后清除写集冲突、First-Committer-Wins 写写冲突检测与自动关闭事务。"
        }
      ]
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "strong",
          "text": "任务 B（RFC 6902 JSON Patch + JSON Pointer 引擎，12 个单测）"
        },
        {
          "type": "text",
          "text": "：6 种 op、"
        },
        {
          "type": "code",
          "text": "~1"
        },
        {
          "type": "text",
          "text": "/ "
        },
        {
          "type": "code",
          "text": "~0"
        },
        {
          "type": "text",
          "text": " 严格反转义顺序、"
        },
        {
          "type": "code",
          "text": "-"
        },
        {
          "type": "text",
          "text": " 仅允许用于 "
        },
        {
          "type": "code",
          "text": "add"
        },
        {
          "type": "text",
          "text": "、拒绝前导零索引 "
        },
        {
          "type": "code",
          "text": "01"
        },
        {
          "type": "text",
          "text": " 与负索引、禁止 "
        },
        {
          "type": "code",
          "text": "move"
        },
        {
          "type": "text",
          "text": " 进自身子树、"
        },
        {
          "type": "code",
          "text": "test"
        },
        {
          "type": "text",
          "text": " 区分 Python "
        },
        {
          "type": "code",
          "text": "True == 1"
        },
        {
          "type": "text",
          "text": "、失败原子回滚且不修改原文档。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "strong",
          "text": "第一轮：按很多 IDE 插件常见的 "
        },
        {
          "type": "code",
          "text": "max_tokens=8192"
        },
        {
          "type": "strong",
          "text": " 跑"
        }
      ]
    },
    {
      "type": "table",
      "headers": [
        "任务",
        "模型与档位",
        "总耗时",
        "思考 / 正文 token",
        "结束原因",
        "单测结果"
      ],
      "rows": [
        [
          "MVCC (8k)",
          "glm-5.3",
          "91.66s",
          "8,190 / 2",
          "length",
          "0/12（没吐出代码）"
        ],
        [
          "MVCC (8k)",
          "glm-5.4 (low)",
          "13.70s",
          "95 / 814",
          "stop",
          "2/12（降档掉点惨重）"
        ],
        [
          "MVCC (8k)",
          "glm-5.4 (默认)",
          "115.26s",
          "7,231 / 961",
          "length",
          "0/12（代码写一半截断）"
        ],
        [
          "MVCC (8k)",
          "glm-5.4 (max)",
          "108.29s",
          "6,726 / 1,458",
          "stop",
          "12/12 一次全过"
        ],
        [
          "JSONPatch (8k)",
          "glm-5.3",
          "86.71s",
          "8,190 / 2",
          "length",
          "0/12（没吐出代码）"
        ],
        [
          "JSONPatch (8k)",
          "glm-5.4 (默认)",
          "128.31s",
          "8,191 / 1",
          "length",
          "0/12（全耗在思考里）"
        ]
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "strong",
          "text": "第二轮：把天花板拉到 "
        },
        {
          "type": "code",
          "text": "max_tokens=24576"
        },
        {
          "type": "strong",
          "text": " 再跑正面局"
        }
      ]
    },
    {
      "type": "table",
      "headers": [
        "任务",
        "模型",
        "总耗时",
        "TTFAT（首字代码等待）",
        "思考 / 正文 token",
        "结束原因",
        "单测结果"
      ],
      "rows": [
        [
          "MVCC (24k)",
          "glm-5.3",
          "279.02s",
          "279.00s",
          "24,574 / 2",
          "length",
          "0/12（彻底死循环）"
        ],
        [
          "MVCC (24k)",
          "glm-5.4 (默认)",
          "122.42s",
          "108.78s",
          "7,473 / 1,448",
          "stop",
          "12/12 一次全过"
        ],
        [
          "JSONPatch (24k)",
          "glm-5.3",
          "249.75s",
          "249.72s",
          "24,574 / 2",
          "length",
          "0/12（彻底死循环）"
        ],
        [
          "JSONPatch (24k)",
          "glm-5.4 (默认)",
          "309.31s",
          "285.19s",
          "20,654 / 2,879",
          "stop",
          "12/12 一次全过"
        ]
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "这组对比直接把智谱博客里那句「tends to get caught in overly long marathon thinking loops」具象化了："
        }
      ]
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "strong",
          "text": "好消息"
        },
        {
          "type": "text",
          "text": "："
        },
        {
          "type": "code",
          "text": "glm-5.4"
        },
        {
          "type": "text",
          "text": " 的思考不是空转。MVCC 和 RFC 6902 JSON Patch 这种细节密布的题，只要给足预算，"
        },
        {
          "type": "code",
          "text": "glm-5.4"
        },
        {
          "type": "text",
          "text": " "
        },
        {
          "type": "strong",
          "text": "两套共 24 个单测 100% 一次通过"
        },
        {
          "type": "text",
          "text": "，连 Python "
        },
        {
          "type": "code",
          "text": "True == 1"
        },
        {
          "type": "text",
          "text": " 的 JSON 严格相等和回滚清写集这种坑全避开了；而 "
        },
        {
          "type": "code",
          "text": "glm-5.3"
        },
        {
          "type": "text",
          "text": " 在 24,576 token 里一直自我拉扯，根本收不住尾。"
        }
      ]
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "strong",
          "text": "坏消息"
        },
        {
          "type": "text",
          "text": "："
        },
        {
          "type": "code",
          "text": "glm-5.4"
        },
        {
          "type": "text",
          "text": " 写一个 RFC 6902 解析器前，足足闷头想了 "
        },
        {
          "type": "strong",
          "text": "20,654 个 token、4 分 45 秒（285.19s）"
        },
        {
          "type": "text",
          "text": " 才吐出第一行代码。而且你不能为了省时间把它切到 "
        },
        {
          "type": "code",
          "text": "reasoning_effort=low"
        },
        {
          "type": "text",
          "text": "——MVCC 直接从 12/12 掉到 2/12。"
        }
      ]
    },
    {
      "type": "h3",
      "text": "3. 事实克制与原生看图：细节精度和多模态都是实打实的升级"
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "strong",
          "text": "6 题事实克制探针"
        },
        {
          "type": "text",
          "text": "（含虚构的 RFC 9998、Linux 7.9.4 "
        },
        {
          "type": "code",
          "text": "sys_quantum_fork()"
        },
        {
          "type": "text",
          "text": " 和知识截止后的 GLM-5.4 细节）：两个模型都没有胡编，全答出「不存在/不知道」。但在第 2 题问 "
        },
        {
          "type": "strong",
          "text": "Python 3.12"
        },
        {
          "type": "text",
          "text": " "
        },
        {
          "type": "code",
          "text": "itertools.batched"
        },
        {
          "type": "text",
          "text": " 签名时，"
        },
        {
          "type": "code",
          "text": "glm-5.3"
        },
        {
          "type": "strong",
          "text": " 混进了 Python 3.13 才加的 "
        },
        {
          "type": "code",
          "text": "strict=False"
        },
        {
          "type": "strong",
          "text": " 参数"
        },
        {
          "type": "text",
          "text": "（还花了 714 思考 token）；"
        },
        {
          "type": "code",
          "text": "glm-5.4"
        },
        {
          "type": "strong",
          "text": " 准确指出了 3.12 签名是 "
        },
        {
          "type": "code",
          "text": "itertools.batched(iterable, n)"
        },
        {
          "type": "strong",
          "text": "、"
        },
        {
          "type": "code",
          "text": "strict"
        },
        {
          "type": "strong",
          "text": " 是 3.13 新增的"
        },
        {
          "type": "text",
          "text": "，且只花了 278 思考 token。"
        }
      ]
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "strong",
          "text": "原生看图（自制 640×360 柱状图 PNG，要求读 4 组数并算比值）"
        },
        {
          "type": "text",
          "text": "："
        },
        {
          "type": "text",
          "text": "\n    · "
        },
        {
          "type": "code",
          "text": "glm-5.3"
        },
        {
          "type": "text",
          "text": " 标准版：直接报错拒收图片（接口只允许 "
        },
        {
          "type": "code",
          "text": "text"
        },
        {
          "type": "text",
          "text": "）；"
        },
        {
          "type": "text",
          "text": "\n    · "
        },
        {
          "type": "code",
          "text": "glm-5.3-flash"
        },
        {
          "type": "text",
          "text": "："
        },
        {
          "type": "strong",
          "text": "2.14s"
        },
        {
          "type": "text",
          "text": " 准确读出 "
        },
        {
          "type": "code",
          "text": "Alpha=120, Beta=285, Gamma=95, Delta=190"
        },
        {
          "type": "text",
          "text": " 并算出 "
        },
        {
          "type": "code",
          "text": "ratio_Beta_to_Gamma=3.0"
        },
        {
          "type": "text",
          "text": "（之前 5.3 系列里是 Flash 已经支持看图）；"
        },
        {
          "type": "text",
          "text": "\n    · "
        },
        {
          "type": "code",
          "text": "glm-5.4"
        },
        {
          "type": "text",
          "text": "："
        },
        {
          "type": "strong",
          "text": "2.43s"
        },
        {
          "type": "text",
          "text": "（仅 9 个思考 token）同样一次读准并算出 "
        },
        {
          "type": "code",
          "text": "3.00"
        },
        {
          "type": "text",
          "text": "，相当于把原生看图补齐到了旗舰主模型上，不用再为了看图切到 Flash。"
        }
      ]
    },
    {
      "type": "h2",
      "text": "四、给开发者的真实判断：值不值得切？怎么用才不踩坑？"
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "把开源权重、协议和实测放一起看，我对 GLM-5.4 的判断很明确："
        }
      ]
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "strong",
          "text": "普通个人开发者别想着本地跑权重"
        },
        {
          "type": "text",
          "text": "：727 GiB FP8 权重意味着至少需要 8×H200/H100 级别的多卡集群（哪怕后续社区出 4-bit 量化也在 350–400 GB 以上，24GB/64GB Mac Mini 完全沾不上边）。这次开源真正利好的是 "
        },
        {
          "type": "strong",
          "text": "能自建推理集群的中大型公司、算力云和开源社区的架构研究"
        },
        {
          "type": "text",
          "text": "——它第一次把 750B 级别的 Loop Transformer 工程细节（门控残差、128-token 混合滑动窗口 KV、共享稀疏索引）完整摊开在了大家面前。"
        }
      ]
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "strong",
          "text": "如果你本来就在用智谱 Coding Plan，"
        },
        {
          "type": "code",
          "text": "glm-5.4"
        },
        {
          "type": "strong",
          "text": " 值得立刻作为主力替代 "
        },
        {
          "type": "code",
          "text": "glm-5.3"
        },
        {
          "type": "text",
          "text": "：官方给了每周额度 1.5× 于 GLM-5.3，旗舰主模型也直接支持原生看图（不用再切 "
        },
        {
          "type": "code",
          "text": "glm-5.3-flash"
        },
        {
          "type": "text",
          "text": "），轻任务比 5.3 更利索，硬核工程题能真正收敛交出 100% 过单测的代码。"
        }
      ]
    },
    {
      "type": "li",
      "inlines": [
        {
          "type": "strong",
          "text": "接入时务必改掉三个默认参数，否则体验会很糟"
        },
        {
          "type": "text",
          "text": "："
        },
        {
          "type": "text",
          "text": "\n    · "
        },
        {
          "type": "text",
          "text": "把 "
        },
        {
          "type": "code",
          "text": "max_tokens"
        },
        {
          "type": "text",
          "text": " 拉到 "
        },
        {
          "type": "strong",
          "text": "至少 32,768"
        },
        {
          "type": "text",
          "text": "（8,192 必撞墙，16,384 在复杂模块上仍可能截断）；"
        },
        {
          "type": "text",
          "text": "\n    · "
        },
        {
          "type": "text",
          "text": "把客户端 HTTP 读取超时调到 "
        },
        {
          "type": "strong",
          "text": "≥300 秒"
        },
        {
          "type": "text",
          "text": "，并务必开 "
        },
        {
          "type": "code",
          "text": "stream: true"
        },
        {
          "type": "text",
          "text": "，否则 4 分钟的 TTFAT 会直接触发网关 504；"
        },
        {
          "type": "text",
          "text": "\n    · "
        },
        {
          "type": "strong",
          "text": "不要为了提速把复杂编码任务设为 "
        },
        {
          "type": "code",
          "text": "reasoning_effort: low"
        },
        {
          "type": "text",
          "text": "——"
        },
        {
          "type": "code",
          "text": "low"
        },
        {
          "type": "text",
          "text": " 只适合文案改写、格式转换和简单问答，写复杂状态机或协议解析老老实实用默认或 "
        },
        {
          "type": "code",
          "text": "max"
        },
        {
          "type": "text",
          "text": "。"
        }
      ]
    },
    {
      "type": "p",
      "inlines": [
        {
          "type": "text",
          "text": "测试口径说明：实测基于 2026-12-24 18:23–18:45（北京时间）智谱 Coding Plan API（"
        },
        {
          "type": "code",
          "text": "open.bigmodel.cn/api/coding/paas/v4"
        },
        {
          "type": "text",
          "text": "）实时流式返回，原始测试日志与单测脚本已本地归档。未测试多卡 SGLang/vLLM 本地部署吞吐及视频输入。"
        }
      ]
    }
  ]
} satisfies PublishedNoteData;

export const metadata: Metadata = {
  title: note.title.includes("Hobson") ? note.title : `${note.title} — Hobson`,
  description: note.description,
  alternates: { canonical: note.canonical },
  openGraph: {
    title: note.title,
    description: note.description,
    url: note.canonical,
    images: [{ url: "https://danghb.cn/notes/glm-5-4-open-weights-1224/cover.jpg", width: 900, height: 500 }],
  },
};

export default function Page() {
  return <PublishedNote note={note} />;
}
