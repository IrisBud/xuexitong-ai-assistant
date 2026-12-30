# 1.8.25 · 2026-12-30

重新访问下表 10 家服务商的 51 个官方入口，核对目录、公告和推理参数。88 个现有 ID 均能检索到，沿用原目录。部分平台的下线时间、Kimi 与百炼的开关取值未逐项确认，未实调付费接口。

# 2026-12-30 · 1.8.24 模型目录复核

重新读取下表 10 家服务商的 51 个官方入口，88 个对话模型 ID 均在各自来源中找到，目录保持不变。Kimi 与百炼的部分推理开关未能逐项确认，未实调付费模型或验证各地区账号权限。

# 2026-12-29 · 1.8.23 正式版模型目录复核

复查 51 个官方入口，保留原有 ID 和手动输入，新增四项，共 88 项。未逐个实调。

| 服务商 | 核查记录 |
| --- | --- |
| OpenAI | 核对 Astra 目录、推理档位及弃用列表。 [目录](https://developers.openai.com/api/docs/models) · [更新](https://developers.openai.com/api/docs/changelog) · [下线](https://developers.openai.com/api/docs/deprecations) · [推理](https://developers.openai.com/api/docs/guides/reasoning) |
| Claude | 核对 5.6 系列、effort 和更新公告。 [目录](https://platform.claude.com/docs/en/models/overview) · [弃用](https://platform.claude.com/docs/en/about-claude/model-deprecations) · [Effort](https://platform.claude.com/docs/en/build-with-claude/effort) |
| Gemini | 核对 Helium 和思考档位，保留 Argon 迁移提示。 [目录](https://ai.google.dev/gemini-api/docs/models) · [更新](https://aistudio.google.com/docs/changelog) · [弃用](https://aistudio.google.com/docs/deprecations) · [思考](https://ai.google.dev/gemini-api/docs/thinking) |
| DeepSeek | 核对 Flash、V4 Pro 和思考模式。 [目录](https://api-docs.deepseek.com/api/list-models/) · [更新](https://api-docs.deepseek.com/updates/) · [思考](https://api-docs.deepseek.com/guides/thinking_mode/) |
| 小米 MiMo | 复查 V2.6、退役公告及英文接口页。 [目录](https://mimo.mi.com/docs/zh-CN/quick-start/summary/model) · [更新](https://mimo.mi.com/docs/en-US/updates/model) · [下线](https://mimo.mi.com/docs/zh-CN/updates/deprecate) · [Chat API](https://mimo.mi.com/docs/en-US/api/chat/openai-api-post) |
| Kimi | 新增 kimi-k3.2-flash，始终思考，支持 low、medium、high、xhigh、max。K2.6 开关枚举本次未完整复核。 [目录及迁移](https://platform.kimi.com/docs/models) · [思考](https://platform.kimi.com/docs/guide/use-thinking-models) · [推理强度](https://platform.kimi.com/docs/guide/use-reasoning-effort) |
| 智谱 | 核对 GLM-5.4 和思考开关，未完整核实下线清单。 [国内目录](https://docs.bigmodel.cn/cn/guide/models) · [国内思考](https://docs.bigmodel.cn/cn/guide/capabilities/thinking) · [国际目录](https://docs.z.ai/guides/llm/glm-5.3) |
| 百炼 | 核对上架和下线记录，部分思考参数未逐项确认。 [目录](https://help.aliyun.com/zh/model-studio/models) · [上架](https://help.aliyun.com/zh/model-studio/newly-released-models) · [下线](https://help.aliyun.com/zh/model-studio/model-depreciation) · [思考](https://help.aliyun.com/zh/model-studio/deep-thinking/) |
| 火山方舟 | 按上架公告加入 Kimi K3.2 Flash（保留默认推理参数）、Seed 2.2 Turbo 和 Coze 2.2 Turbo（开放思考开关）。未验证账号权限及托管端全部图片能力。 [目录](https://docs.volcengine.com/docs/ark/model-list?lang=zh) · [更新](https://docs.volcengine.com/docs/ark/model-release-announcement?lang=zh) · [思考](https://docs.volcengine.com/docs/ark/deep-thinking?lang=zh) |
| 硅基流动 | 公告称 2027-01-08 起两项 Pro 请求转至标准版，当前保留并提示。 [更新及下线](https://docs.siliconflow.cn/docs/release-notes/overview) · [Chat API](https://docs.siliconflow.cn/docs/api/chat-completions-post) |

# 2026-12-29 · 1.8.22 正式版模型目录复核

复查十家服务商的 52 个官方入口，保留 84 个对话型号及手动输入。未使用付费账号逐一调用。

| 服务商 | 核查记录 |
| --- | --- |
| OpenAI | 核对 Astra 目录、推理档位及弃用列表。 [目录](https://developers.openai.com/api/docs/models) · [更新](https://developers.openai.com/api/docs/changelog) · [下线](https://developers.openai.com/api/docs/deprecations) · [推理](https://developers.openai.com/api/docs/guides/reasoning) |
| Claude | 核对 5.6 系列、effort 和更新公告。 [目录](https://platform.claude.com/docs/en/models/overview) · [弃用](https://platform.claude.com/docs/en/about-claude/model-deprecations) · [Effort](https://platform.claude.com/docs/en/build-with-claude/effort) |
| Gemini | 核对 Helium 和思考档位，保留 Argon 迁移提示。 [目录](https://ai.google.dev/gemini-api/docs/models) · [更新](https://aistudio.google.com/docs/changelog) · [弃用](https://aistudio.google.com/docs/deprecations) · [思考](https://ai.google.dev/gemini-api/docs/thinking) |
| DeepSeek | 核对 Flash、V4 Pro 和思考模式。 [目录](https://api-docs.deepseek.com/api/list-models/) · [更新](https://api-docs.deepseek.com/updates/) · [思考](https://api-docs.deepseek.com/guides/thinking_mode/) |
| 小米 MiMo | 复查 V2.6、退役公告及英文接口页。 [目录](https://mimo.mi.com/docs/zh-CN/quick-start/summary/model) · [更新](https://mimo.mi.com/docs/en-US/updates/model) · [下线](https://mimo.mi.com/docs/zh-CN/updates/deprecate) · [Chat API](https://mimo.mi.com/docs/en-US/api/chat/openai-api-post) |
| Kimi | 核对 K3.1 Pro 和推理强度，未逐项确认开关枚举。 [目录及迁移](https://platform.kimi.com/docs/models) · [思考](https://platform.kimi.com/docs/guide/use-thinking-models) · [推理强度](https://platform.kimi.com/docs/guide/use-reasoning-effort) |
| 智谱 | 核对 GLM-5.4 和思考开关，未完整核实下线清单。 [国内目录](https://docs.bigmodel.cn/cn/guide/models) · [国内思考](https://docs.bigmodel.cn/cn/guide/capabilities/thinking) · [国际目录](https://docs.z.ai/guides/llm/glm-5.3) |
| 百炼 | 核对上架和下线记录，部分思考参数未逐项确认。 [目录](https://help.aliyun.com/zh/model-studio/models) · [上架](https://help.aliyun.com/zh/model-studio/newly-released-models) · [下线](https://help.aliyun.com/zh/model-studio/model-depreciation) · [思考](https://help.aliyun.com/zh/model-studio/deep-thinking/) |
| 火山方舟 | 核对目录和思考档位，账号可用范围未验证。 [目录](https://docs.volcengine.com/docs/ark/model-list?lang=zh) · [更新](https://docs.volcengine.com/docs/ark/model-release-announcement?lang=zh) · [思考](https://docs.volcengine.com/docs/ark/deep-thinking?lang=zh) |
| 硅基流动 | 公告称 2027-01-08 起两项 Pro 请求转至标准版，当前保留并提示。 [更新及下线](https://docs.siliconflow.cn/docs/release-notes/overview) · [Chat API](https://docs.siliconflow.cn/docs/api/chat-completions-post) |

# 2026-12-28 · 1.8.21 正式版模型目录复核

本次复查沿用 84 个对话型号及手动输入。

| 服务商 | 核查记录 |
| --- | --- |
| OpenAI | 核对 GPT-6.3 Astra 的五档推理强度和弃用公告。 [目录](https://developers.openai.com/api/docs/models) · [更新](https://developers.openai.com/api/docs/changelog) · [下线](https://developers.openai.com/api/docs/deprecations) · [推理](https://developers.openai.com/api/docs/guides/reasoning) |
| Claude | 核对 5.6 系列、更新、弃用公告及 effort。 [目录](https://platform.claude.com/docs/en/models/overview) · [弃用](https://platform.claude.com/docs/en/about-claude/model-deprecations) · [Effort](https://platform.claude.com/docs/en/build-with-claude/effort) |
| Gemini | 核对 Helium 的推理选项及 Argon 迁移提示。 [目录](https://ai.google.dev/gemini-api/docs/models) · [更新](https://aistudio.google.com/docs/changelog) · [弃用](https://aistudio.google.com/docs/deprecations) · [思考](https://ai.google.dev/gemini-api/docs/thinking) |
| DeepSeek | 核对模型目录及 1214 更新，继续使用 deepseek-flash。 [目录](https://api-docs.deepseek.com/api/list-models/) · [更新](https://api-docs.deepseek.com/updates/) · [思考](https://api-docs.deepseek.com/guides/thinking_mode/) |
| 小米 MiMo | 核对 V2.6 和下线公告，旧中文 Chat 页面无正文，另查英文接口页。 [目录](https://mimo.mi.com/docs/zh-CN/quick-start/summary/model) · [更新](https://mimo.mi.com/docs/en-US/updates/model) · [下线](https://mimo.mi.com/docs/zh-CN/updates/deprecate) · [Chat API](https://mimo.mi.com/docs/en-US/api/chat/openai-api-post) |
| Kimi | 核对 K3.1 Pro 和推理强度，保留现有配置。 [目录及迁移](https://platform.kimi.com/docs/models) · [思考](https://platform.kimi.com/docs/guide/use-thinking-models) · [推理强度](https://platform.kimi.com/docs/guide/use-reasoning-effort) |
| 智谱 | 核对 GLM-5.4 与思考参数，保留国内外平台区分。 [国内目录](https://docs.bigmodel.cn/cn/guide/models) · [国内思考](https://docs.bigmodel.cn/cn/guide/capabilities/thinking) · [国际目录](https://docs.z.ai/guides/llm/glm-5.3) |
| 百炼 | 核对上架、下线和思考参数，保留平台专用 ID。 [目录](https://help.aliyun.com/zh/model-studio/models) · [上架](https://help.aliyun.com/zh/model-studio/newly-released-models) · [下线](https://help.aliyun.com/zh/model-studio/model-depreciation) · [思考](https://help.aliyun.com/zh/model-studio/deep-thinking/) |
| 火山方舟 | 模型列表和上架页本次仅返回导航，思考文档可读。沿用同日上一版已核对的 261214 两项，未逐项确认全部存量 ID。 [目录](https://docs.volcengine.com/docs/ark/model-list?lang=zh) · [更新](https://docs.volcengine.com/docs/ark/model-release-announcement?lang=zh) · [思考](https://docs.volcengine.com/docs/ark/deep-thinking?lang=zh) |
| 硅基流动 | 核对发布及下线记录和 Chat 字段。 [更新及下线](https://docs.siliconflow.cn/docs/release-notes/overview) · [Chat API](https://docs.siliconflow.cn/docs/api/chat-completions-post) |

# 2026-12-28 · 1.8.20 正式版模型目录复核

保留 84 个对话型号及手动输入。

| 服务商 | 核查记录 |
| --- | --- |
| OpenAI | 核对 GPT-6.3 Astra 的五档推理强度和弃用公告。 [目录](https://developers.openai.com/api/docs/models) · [更新](https://developers.openai.com/api/docs/changelog) · [下线](https://developers.openai.com/api/docs/deprecations) · [推理](https://developers.openai.com/api/docs/guides/reasoning) |
| Claude | 核对 5.6 系列、更新、弃用公告及 effort。 [目录](https://platform.claude.com/docs/en/models/overview) · [弃用](https://platform.claude.com/docs/en/about-claude/model-deprecations) · [Effort](https://platform.claude.com/docs/en/build-with-claude/effort) |
| Gemini | 核对 Helium 的推理选项及 Argon 迁移提示。 [目录](https://ai.google.dev/gemini-api/docs/models) · [更新](https://aistudio.google.com/docs/changelog) · [弃用](https://aistudio.google.com/docs/deprecations) · [思考](https://ai.google.dev/gemini-api/docs/thinking) |
| DeepSeek | 核对模型目录及 1214 更新，继续使用 deepseek-flash。 [目录](https://api-docs.deepseek.com/api/list-models/) · [更新](https://api-docs.deepseek.com/updates/) · [思考](https://api-docs.deepseek.com/guides/thinking_mode/) |
| 小米 MiMo | 核对 V2.6 和下线公告，旧中文 Chat 页面无正文，另查英文接口页。 [目录](https://mimo.mi.com/docs/zh-CN/quick-start/summary/model) · [更新](https://mimo.mi.com/docs/en-US/updates/model) · [下线](https://mimo.mi.com/docs/zh-CN/updates/deprecate) · [Chat API](https://mimo.mi.com/docs/en-US/api/chat/openai-api-post) |
| Kimi | 核对 K3.1 Pro 和推理强度，保留现有配置。 [目录及迁移](https://platform.kimi.com/docs/models) · [思考](https://platform.kimi.com/docs/guide/use-thinking-models) · [推理强度](https://platform.kimi.com/docs/guide/use-reasoning-effort) |
| 智谱 | 核对 GLM-5.4 与思考参数，保留国内外平台区分。 [国内目录](https://docs.bigmodel.cn/cn/guide/models) · [国内思考](https://docs.bigmodel.cn/cn/guide/capabilities/thinking) · [国际目录](https://docs.z.ai/guides/llm/glm-5.3) |
| 百炼 | 核对上架、下线和思考参数，保留平台专用 ID。 [目录](https://help.aliyun.com/zh/model-studio/models) · [上架](https://help.aliyun.com/zh/model-studio/newly-released-models) · [下线](https://help.aliyun.com/zh/model-studio/model-depreciation) · [思考](https://help.aliyun.com/zh/model-studio/deep-thinking/) |
| 火山方舟 | 目录仅返回导航，依据上架公告复核 261214 两项及思考文档，未逐项确认全部存量 ID。 [目录](https://docs.volcengine.com/docs/ark/model-list?lang=zh) · [更新](https://docs.volcengine.com/docs/ark/model-release-announcement?lang=zh) · [思考](https://docs.volcengine.com/docs/ark/deep-thinking?lang=zh) |
| 硅基流动 | 核对发布及下线记录和 Chat 字段。 [更新及下线](https://docs.siliconflow.cn/docs/release-notes/overview) · [Chat API](https://docs.siliconflow.cn/docs/api/chat-completions-post) |

# 2026-12-26 · 1.8.19 正式版模型目录复核

快捷列表保留已有配置和手动输入。账号权限、地域和计费以服务商为准。

| 服务商 | 核查记录 |
| --- | --- |
| OpenAI | 新增 GPT-6.3 Astra，沿用五档推理强度。 [目录](https://developers.openai.com/api/docs/models) · [更新](https://developers.openai.com/api/docs/changelog) · [下线](https://developers.openai.com/api/docs/deprecations) · [推理](https://developers.openai.com/api/docs/guides/reasoning) |
| Claude | 新增 Opus 5.6 和 Sonnet 5.6，沿用 effort 设置。 [目录](https://platform.claude.com/docs/en/models/overview) · [弃用](https://platform.claude.com/docs/en/about-claude/model-deprecations) · [Effort](https://platform.claude.com/docs/en/build-with-claude/effort) |
| Gemini | 新增 Helium，提供 low 到 xhigh。保留旧 Argon 设置，提示迁移到 Carbon。 [目录](https://ai.google.dev/gemini-api/docs/models) · [更新](https://aistudio.google.com/docs/changelog) · [弃用](https://aistudio.google.com/docs/deprecations) · [思考](https://ai.google.dev/gemini-api/docs/thinking) |
| DeepSeek | 1214 更新沿用 deepseek-flash。 [目录](https://api-docs.deepseek.com/api/list-models/) · [更新](https://api-docs.deepseek.com/updates/) · [思考](https://api-docs.deepseek.com/guides/thinking_mode/) |
| 小米 MiMo | V2.6 列表和下线公告已查，旧 Chat API 链接未返回接口正文，保留已有设置。 [目录](https://mimo.mi.com/docs/zh-CN/quick-start/summary/model) · [更新](https://mimo.mi.com/docs/en-US/updates/model) · [下线](https://mimo.mi.com/docs/zh-CN/updates/deprecate) · [Chat API](https://mimo.mi.com/docs/en-US/api/chat/openai-api-post) |
| Kimi | 复核 K3.1 Pro 的推理强度和 K2 兼容项。 [目录及迁移](https://platform.kimi.com/docs/models) · [思考](https://platform.kimi.com/docs/guide/use-thinking-models) · [推理强度](https://platform.kimi.com/docs/guide/use-reasoning-effort) |
| 智谱 | 保留国内 GLM-5.4 与国际 GLM-5.3 的区分。 [国内目录](https://docs.bigmodel.cn/cn/guide/models) · [国内思考](https://docs.bigmodel.cn/cn/guide/capabilities/thinking) · [国际目录](https://docs.z.ai/guides/llm/glm-5.3) |
| 百炼 | 新增 DeepSeek V4.1 Flash 1214 和万擎托管项，沿用服务端默认推理设置。 [目录](https://help.aliyun.com/zh/model-studio/models) · [上架](https://help.aliyun.com/zh/model-studio/newly-released-models) · [下线](https://help.aliyun.com/zh/model-studio/model-depreciation) · [思考](https://help.aliyun.com/zh/model-studio/deep-thinking/) |
| 火山方舟 | 增加 261214 标准与经济版 ID。 [目录](https://docs.volcengine.com/docs/ark/model-list?lang=zh) · [更新](https://docs.volcengine.com/docs/ark/model-release-announcement?lang=zh) · [思考](https://docs.volcengine.com/docs/ark/deep-thinking?lang=zh) |
| 硅基流动 | 核对更新公告及 Chat 请求参数，保留已有型号。 [更新及下线](https://docs.siliconflow.cn/docs/release-notes/overview) · [Chat API](https://docs.siliconflow.cn/docs/api/chat-completions-post) |

# 2026-12-11 · 1.8.18 正式版模型目录复核

智谱国内 Chat Completions 增加图文对话 `glm-5.4`，推理强度提供 `low`、`high`、`max`。模型默认启用思考，面板沿用服务端默认值。百炼和其他托管服务继续使用各自发布的 ID。快捷列表共 76 个对话 ID，保留手填型号和已有配置。账号权限、地域可用性和付费调用未实测。 [智谱模型](https://docs.bigmodel.cn/cn/guide/models/glm-5.4) · [智谱思考参数](https://docs.bigmodel.cn/cn/guide/capabilities/thinking)

| 服务商 | 核查记录 |
| --- | --- |
| OpenAI | 核对 GPT-6.x 的模型和推理档位。12 月 11 日公告中的 GPT-5 系列停用项未列在快捷目录。 [目录](https://developers.openai.com/api/docs/models) · [更新](https://developers.openai.com/api/docs/changelog) · [下线](https://developers.openai.com/api/docs/deprecations) · [推理](https://developers.openai.com/api/docs/guides/reasoning) |
| Claude | 目录及弃用公告与本版所用公开型号相符。effort 页直连超时后用网页补查，继续使用 `output_config.effort`。 [目录](https://platform.claude.com/docs/en/models/overview) · [弃用](https://platform.claude.com/docs/en/about-claude/model-deprecations) · [Effort](https://platform.claude.com/docs/en/build-with-claude/effort) |
| Gemini | 核对对话模型、思考参数及 2.5 系列迁移。12 月 10 日发布的 Gemini Transcribe 1 用于转写，未加入对话列表。 [目录](https://ai.google.dev/gemini-api/docs/models) · [更新](https://aistudio.google.com/docs/changelog) · [弃用](https://aistudio.google.com/docs/deprecations) · [思考](https://ai.google.dev/gemini-api/docs/thinking) |
| DeepSeek | 核对对话 ID 和 `reasoning_effort`，保留当前档位。近期扩展的工具能力不影响快捷对话列表。 [目录](https://api-docs.deepseek.com/api/list-models/) · [更新](https://api-docs.deepseek.com/updates/) · [思考](https://api-docs.deepseek.com/guides/thinking_mode/) |
| 小米 MiMo | 查阅 V2.6 模型列表、更新与下线公告。中文 Chat API 旧地址未返回正文，用英文兼容接口核对思考开关。 [目录](https://mimo.mi.com/docs/zh-CN/quick-start/summary/model) · [更新](https://mimo.mi.com/docs/en-US/updates/model) · [下线](https://mimo.mi.com/docs/zh-CN/updates/deprecate) · [Chat API](https://mimo.mi.com/docs/en-US/api/chat/openai-api-post) |
| Kimi | 复核 K3 与 K2 的迁移提示及各自支持的参数。K2 的存量账号按公告过渡。 [目录及迁移](https://platform.kimi.com/docs/models) · [思考](https://platform.kimi.com/docs/guide/use-thinking-models) · [推理强度](https://platform.kimi.com/docs/guide/use-reasoning-effort) |
| 智谱 | 国内 `glm-5.4` 核对普通 Chat 接口和参数，国际平台核对已有 GLM-5.3 文档。套餐和地域权限以账户为准。 [国内目录](https://docs.bigmodel.cn/cn/guide/models) · [国内思考](https://docs.bigmodel.cn/cn/guide/capabilities/thinking) · [国际目录](https://docs.z.ai/guides/llm/glm-5.3) |
| 百炼 | 核对目录、上架、下线和百炼的思考控制。托管模型仍使用百炼提供的 ID，地域和业务空间需匹配。 [目录](https://help.aliyun.com/zh/model-studio/models) · [上架](https://help.aliyun.com/zh/model-studio/newly-released-models) · [下线](https://help.aliyun.com/zh/model-studio/model-depreciation) · [思考](https://help.aliyun.com/zh/model-studio/deep-thinking/) |
| 火山方舟 | 核对 Seed、托管对话项和相应思考档位，专属接入点仍可手填。 [目录](https://docs.volcengine.com/docs/ark/model-list?lang=zh) · [更新](https://docs.volcengine.com/docs/ark/model-release-announcement?lang=zh) · [思考](https://docs.volcengine.com/docs/ark/deep-thinking?lang=zh) |
| 硅基流动 | 复核公告、现有托管对话项和请求字段，沿用对应参数范围。 [更新及下线](https://docs.siliconflow.cn/docs/release-notes/overview) · [Chat API](https://docs.siliconflow.cn/docs/api/chat-completions-post) |

# 2026-12-03 · 1.8.17 正式版模型目录复核

重查十家服务商的官方模型目录、更新与下线公告及推理参数。百炼快捷列表加入 `qwen4-max` 和华北 2（北京）的 `ZHIPU/GLM-5.4`，共 75 个对话 ID。Qwen4-Max 沿用百炼的 `enable_thinking` 开关，强度留给服务端默认值。百炼托管的 GLM-5.4 沿用服务端推理设置，智谱原站普通 API 开放范围仍待确认。保留手动填写和原有模型设置。 [Qwen4-Max](https://help.aliyun.com/zh/model-studio/qwen4-max) · [百炼 GLM-5.4](https://help.aliyun.com/zh/model-studio/glm-5-4-by-zhipu) · [百炼上架公告](https://help.aliyun.com/zh/model-studio/newly-released-models)

DeepSeek 思考文档和部分百炼、MiMo 地址直连未取得正文，已通过可读官方页面补查。MiMo 中文 Chat API 旧地址只返回站点外壳，以英文 Chat API 核对思考设置。未实测账号权限、地区可用性或调用模型。 [DeepSeek 思考文档](https://api-docs.deepseek.com/guides/thinking_mode/) · [MiMo Chat API](https://mimo.mi.com/docs/en-US/api/chat/openai-api-post)

# 2026-12-02 · 1.8.16 正式版模型目录复核

复核十家服务商的官方模型目录、更新或停用公告及推理设置，沿用 73 个对话 ID 和现有参数。已知 Gemini 2.5 Pro 与 2.5 Flash 的迁移、Kimi 旧型号的预计下线范围及 GLM-5.4 的适用范围仍按官方资料记录。继续保留手动输入与已有账户配置。中文 MiMo Chat API 旧入口若仅加载站点外壳，以 [英文 Chat API](https://mimo.mi.com/docs/en-US/api/chat/openai-api-post) 补查。未调用模型或实测账号权限。

# 2026-12-01 · 1.8.15 模型目录复核

重新查阅十家服务商的模型目录、改版或停用公告与推理设置，沿用 73 个对话 ID 和当前参数。Gemini 2.5 Pro 与 2.5 Flash 的迁移见 [Google 弃用公告](https://aistudio.google.com/docs/deprecations)。Kimi 的迁移范围见 [模型目录](https://platform.kimi.com/docs/models)。Claude 的目录、弃用和 effort 以 [官方文档](https://platform.claude.com/docs/en/build-with-claude/effort) 为准。

部分 Google、Claude、Kimi 官方地址直连失败，使用可读的官方网页补查，中文 MiMo 旧接口地址只返回站点外壳，已另查 [英文 Chat API](https://mimo.mi.com/docs/en-US/api/chat/openai-api-post)。模型访问权限、地域、独立关联公告和实际响应本轮未逐项实测。未调用模型。

# 2026-12-01 · 1.8.14 模型目录复核

重查十家服务商的官方目录、更新与下线公告及推理参数。Gemini 2.5 Pro 和 2.5 Flash 自今天起分别转到 3.8 Flash 和 3.5 Flash-Lite，并按新型号计费；快捷列表现提供替代型号，已有手填或保存的配置仍可编辑。Gemini 2.5 Flash-Lite 是另一个型号，照常列出。 [Google AI Studio 弃用公告](https://aistudio.google.com/docs/deprecations#gemini-25-models)

OpenAI 与 Claude 的推理档位按各自文档保留。DeepSeek、MiMo、Kimi、智谱、百炼、火山方舟和硅基流动沿用各平台的现有调用 ID 与推理映射。智谱 GLM-5.4 官方页说明了 Coding Plan 的开放范围，普通 API 的开放情况待核实。MiMo 中文 Chat API 的旧地址只返回网站外壳，另核对了英文 Chat API 与模型公告。十家服务商共 73 个快捷 ID。逐项 URL 和回读结果见本地验收记录。

用量、账号权限和地域可用性请查账号控制台。此次核查读取官方资料。

# 2026-11-30 · 1.8.13 模型目录复核

重新检查十家服务商的模型目录、变更与下线公告、推理参数，沿用 75 个对话 ID 及现有参数映射。部分 Gemini、Claude 和 OpenAI 单模型入口原生请求超时，通过各服务商可读的官方文档复核；硅基流动列表备用入口未取得正文，继续以官方更新公告与接口说明核对。部分关联公告、账号权限和地域可用性仍未实测，未调用模型。

# 2026-11-29 · 1.8.12 模型目录复核

重新请求十家服务商的模型目录、更新与退役公告和推理指南，沿用 75 个对话 ID 与现有参数映射。OpenAI、Claude、DeepSeek、MiMo、智谱和硅基流动沿用本日官方资料复核结果。Gemini、Kimi、百炼和火山方舟部分入口直连未取得正文，结合该服务商可读的官方替代地址及同日记录核对。部分公告正文和账号、地域权限仍未验证，未调用付费模型。

# 2026-11-29 · 1.8.11 模型目录复核

重新请求下方列出的官方目录、发布与下线公告及推理参数文档。继续沿用十家服务商的 75 个对话 ID 和现有推理映射。

- OpenAI、Claude 和 Gemini 核对目录及弃用公告，沿用 reasoning.effort、Claude effort 和 Gemini thinkingLevel / thinkingBudget。OpenAI 6.1 Terra 单型号入口直连未取得正文，保留现有条目。 [OpenAI](https://developers.openai.com/api/docs/models) · [Claude](https://platform.claude.com/docs/en/about-claude/model-deprecations) · [Gemini](https://aistudio.google.com/docs/deprecations)
- DeepSeek、MiMo 和 Kimi 核对现有对话 ID、过渡说明及推理字段，沿用现有映射。 [DeepSeek](https://api-docs.deepseek.com/updates/) · [MiMo](https://mimo.mi.com/docs/zh-CN/updates/deprecate) · [Kimi](https://platform.kimi.com/docs/models)
- 智谱、百炼、火山方舟和硅基流动核对相应平台的托管 ID、更新公告和推理参数。火山方舟部分直连地址失败，模型和思考说明通过官方替代入口复核。账号权限、地域可用性及直连失败入口的其他内容尚未实测。未调用付费模型。 [智谱](https://docs.bigmodel.cn/cn/guide/models) · [百炼](https://help.aliyun.com/zh/model-studio/models) · [火山方舟](https://docs.volcengine.com/docs/ark/deep-thinking?lang=zh) · [硅基流动](https://docs.siliconflow.cn/docs/release-notes/overview)

# 2026-11-28 · 1.8.10 模型目录复核

检查十家服务商的模型目录、变更、下线与推理参数来源，沿用 75 个模型 ID 和现有推理映射。部分直连页面超时或只返回入口，继续保留原有条目。账号与地域权限及部分关联变更尚未核实。本次未调用模型。

- OpenAI 查阅目录及推理指南的 reasoning.effort 和 reasoning_effort。部分单型号、变更和弃用页面直连未取得完整正文。 [目录](https://developers.openai.com/api/docs/models) · [推理](https://developers.openai.com/api/docs/guides/reasoning)
- Claude 查阅模型总览和弃用公告，Opus 4.5 与 Sonnet 4.5 的退役项未列在当前快捷目录。独立 effort 指南直连超时。 [模型](https://platform.claude.com/docs/en/models/overview) · [弃用](https://platform.claude.com/docs/en/about-claude/model-deprecations)
- Gemini 用官方变更和弃用页面补查。2.5 Pro 与 2.5 Flash 从 12 月 1 日起分别转到 3.8 Flash 和 3.5 Flash-Lite，按新型号计费。保留既有配置并更新提示。复核 thinkingLevel 和 thinkingBudget。 [变更](https://aistudio.google.com/docs/changelog) · [弃用](https://aistudio.google.com/docs/deprecations) · [思考](https://ai.google.dev/gemini-api/docs/generate-content/thinking)
- DeepSeek 查阅更新及 Chat Completions 的推理参数。独立模型列表和思考指南直连超时。 [更新](https://api-docs.deepseek.com/updates/) · [接口](https://api-docs.deepseek.com/zh-cn/api/create-chat-completion/)
- MiMo 核对 V2.6 目录及 Chat 接口。退役入口直连超时，使用官网的 V2.5 迁移公告补查。 [模型](https://mimo.mi.com/docs/zh-CN/quick-start/summary/model) · [接口](https://mimo.mi.com/docs/en-US/api/chat/openai-api-post) · [迁移公告](https://mimo.mi.com/docs/news/latest/llms.txt)
- Kimi 用官方目录复核高速版 ID。K2.7 Code、K2.7 Code Highspeed 和 K2.6 已停止向新注册账号提供，官方预计 12 月底下线。 [目录](https://platform.kimi.com/docs/models) · [强度](https://platform.kimi.com/docs/guide/use-reasoning-effort)
- 智谱阅读国内目录与国际推理指南。国内更新日志和国际 GLM-5.3 单型号入口未取得正文。 [目录](https://docs.bigmodel.cn/cn/guide/models) · [推理](https://docs.z.ai/guides/capabilities/thinking)
- 百炼核对目录、上架、下线与 enable_thinking。 [目录](https://help.aliyun.com/zh/model-studio/models) · [上架](https://help.aliyun.com/zh/model-studio/newly-released-models) · [下线](https://help.aliyun.com/zh/model-studio/model-depreciation) · [推理](https://help.aliyun.com/zh/model-studio/deep-thinking/)
- 火山方舟核对托管模型 ID、发布公告和各系列使用的思考参数。 [目录](https://docs.volcengine.com/docs/ark/model-list?lang=zh) · [公告](https://docs.volcengine.com/docs/ark/model-release-announcement?lang=zh) · [思考](https://docs.volcengine.com/docs/ark/deep-thinking?lang=zh)
- 硅基流动核对已收录的托管 ID、公告和 Chat 接口参数。 [公告](https://docs.siliconflow.cn/docs/release-notes/overview) · [接口](https://docs.siliconflow.cn/docs/api/chat-completions-post)

# 2026-11-27 · 1.8.9 发布日模型目录复核

重新请求下表十家服务商的 48 个官方入口，核对现有 ID、上架、下线与所用推理字段。沿用 75 个对话 ID 和对应参数。Claude 弃用、Gemini 部分目录及变更、DeepSeek 模型列表、MiMo 部分入口、Kimi 部分推理页面和火山方舟的思考页面有直连未取得正文的情况。使用同服务商可读页面及前一日官方记录交叉核对，部分关联公告、FlashX 和各帐号地域权限仍未核实。未调用付费模型。

## 2026-11-26 官方来源与首次核对

重新查阅十家服务商的模型、变更、弃用和推理参数页面，共请求 48 个官方入口。保留现有 75 个对话 ID 和推理映射。百炼新上线的 decision-model 用于分类与打标，语音模型也未列入。智谱 GLM-5.3 FlashX 本轮所取页面未显示完整的 ID 和权限，暂沿用既有条目。账户权限和完整地域范围未验证，未调用付费接口。

| 服务商 | 本次核对 |
| --- | --- |
| OpenAI | 核对 GPT ID、更新、弃用及推理档位。 [目录](https://developers.openai.com/api/docs/models) · [更新](https://developers.openai.com/api/docs/changelog) · [弃用](https://developers.openai.com/api/docs/deprecations) · [推理](https://developers.openai.com/api/docs/guides/reasoning) |
| Claude | 核对 5.x ID、弃用和 effort。 [目录](https://platform.claude.com/docs/en/models/overview) · [更新](https://platform.claude.com/docs/en/release-notes/overview) · [弃用](https://platform.claude.com/docs/en/about-claude/model-deprecations) · [强度](https://platform.claude.com/docs/en/build-with-claude/effort) |
| Gemini | 核对已收录 ID、弃用及 thinkingLevel、thinkingBudget。 [目录](https://aistudio.google.com/docs/models) · [更新](https://aistudio.google.com/docs/changelog) · [弃用](https://aistudio.google.com/docs/deprecations) · [推理](https://aistudio.google.com/docs/thinking) |
| DeepSeek | 核对对话 ID 及思考模式。 [目录](https://api-docs.deepseek.com/api/list-models/) · [更新](https://api-docs.deepseek.com/updates/) · [推理](https://api-docs.deepseek.com/guides/thinking_mode/) |
| 小米 MiMo | 复核 V2.6 ID、退役日期及 Chat 的 thinking.type 开关。 [目录](https://mimo.mi.com/docs/zh-CN/quick-start/summary/model) · [更新](https://mimo.mi.com/docs/zh-CN/updates/model) · [退役](https://mimo.mi.com/docs/zh-CN/updates/deprecate) · [思考](https://mimo.mi.com/docs/zh-CN/quick-start/usage-guide/text-generation/deep-thinking) |
| Kimi | 核对 K3/K2 系列保留条目、过渡及思考设置。 [目录](https://platform.kimi.com/docs/models) · [推理](https://platform.kimi.com/docs/guide/use-thinking-models) · [强度](https://platform.kimi.com/docs/guide/use-reasoning-effort) |
| 智谱 | 核对国内 GLM-5.4 公告及国际 GLM-5.3 文档，已收录 ID 暂沿用。 [国内 5.4](https://docs.bigmodel.cn/cn/guide/models/glm-5.4) · [国际 5.3](https://docs.z.ai/guides/llm/glm-5.3) |
| 百炼 | 核对现有 ID、上下架及 enable_thinking。 [目录](https://help.aliyun.com/zh/model-studio/models) · [上架](https://help.aliyun.com/zh/model-studio/newly-released-models) · [下线](https://help.aliyun.com/zh/model-studio/model-depreciation) · [推理](https://help.aliyun.com/zh/model-studio/deep-thinking/) |
| 火山方舟 | 核对 Seed、托管条目和推理开关。 [目录](https://www.volcengine.com/docs/ark/model-list?lang=zh) · [更新](https://www.volcengine.com/docs/ark/model-release-announcement?lang=zh) · [推理](https://www.volcengine.com/docs/ark/deep-thinking?lang=zh) |
| 硅基流动 | 核对托管 ID、更新及接口参数。 [API](https://docs.siliconflow.cn/docs/api/chat-completions-post) · [更新](https://docs.siliconflow.cn/docs/release-notes/overview) |

# 2026-11-25 · 1.8.8 正式版模型目录复核

本次重新请求十家服务商登记的 45 个官方入口。Claude 与 Gemini 部分直连失败，通过官方文档的公开页面补读。保留 75 个对话 ID、手动填写和既有推理映射。关联公告、账户权限和地域范围未穷尽，未调用付费模型。

| 服务商 | 本次核对 |
| --- | --- |
| OpenAI | 核对现有 GPT 模型 API ID、更新、弃用及推理档位。 [目录](https://developers.openai.com/api/docs/models) · [更新](https://developers.openai.com/api/docs/changelog) · [弃用](https://developers.openai.com/api/docs/deprecations) · [推理](https://developers.openai.com/api/docs/guides/reasoning) |
| Claude | 复核已有 5.x ID 和 effort，Opus 4.5 弃用不涉及快捷列表。 [目录](https://platform.claude.com/docs/en/models/overview) · [公告](https://platform.claude.com/docs/en/release-notes/overview) · [弃用](https://platform.claude.com/docs/en/about-claude/model-deprecations) · [强度](https://platform.claude.com/docs/en/build-with-claude/effort) |
| Gemini | 复核模型、更新、弃用和思考配置。Genie 4 专用生成接口不纳入。 [目录](https://aistudio.google.com/docs/models) · [公告](https://aistudio.google.com/docs/changelog) · [弃用](https://aistudio.google.com/docs/deprecations) · [思考](https://aistudio.google.com/docs/thinking) |
| DeepSeek | 保留对话 ID 与已核对的推理参数。 [模型](https://api-docs.deepseek.com/api/list-models/) · [更新](https://api-docs.deepseek.com/updates/) · [思考](https://api-docs.deepseek.com/guides/thinking_mode/) |
| 小米 MiMo | 核对 V2.6 模型及退役公告，使用官方兼容接口页面补读参数。 [模型](https://mimo.mi.com/docs/zh-CN/quick-start/summary/model) · [退役](https://mimo.mi.com/docs/zh-CN/updates/deprecate) · [Chat](https://mimo.mi.com/docs/en-US/api/chat/openai-api-post) |
| Kimi | 复核 K3/K2 模型目录、思考参数与过渡说明。 [目录](https://platform.kimi.com/docs/models) · [思考](https://platform.kimi.com/docs/guide/use-thinking-models) · [强度](https://platform.kimi.com/docs/guide/use-reasoning-effort) |
| 智谱 | 公开模型 API 尚未开放 GLM-5.4，沿用 GLM-5.3 系列。 [国内 5.4](https://docs.bigmodel.cn/cn/guide/models/glm-5.4) · [国际 5.3](https://docs.z.ai/guides/llm/glm-5.3) |
| 百炼 | 复核区域、推理参数和上下架信息。 [目录](https://help.aliyun.com/zh/model-studio/models) · [上架](https://help.aliyun.com/zh/model-studio/newly-released-models) · [下线](https://help.aliyun.com/zh/model-studio/model-depreciation) · [推理](https://help.aliyun.com/zh/model-studio/deep-thinking/) |
| 火山方舟 | 复核 Seed 及托管模型的目录、发布公告和思考参数。 [目录](https://docs.volcengine.com/docs/ark/model-list?lang=zh) · [发布](https://docs.volcengine.com/docs/ark/model-release-announcement?lang=zh) · [思考](https://docs.volcengine.com/docs/ark/deep-thinking?lang=zh) |
| 硅基流动 | 复核公告、托管模型 ID 和 API 参数。 [API](https://docs.siliconflow.cn/docs/api/chat-completions-post) · [更新](https://docs.siliconflow.cn/docs/release-notes/overview) |

# 2026-11-24 · 1.8.7 正式版模型目录复核

重新读取十家服务商登记的 45 个官方入口，并补查 Claude 发布公告、MiMo Chat API 及智谱 GLM-5.4。保留现有 75 个对话 ID、手动填写与调用参数。关联公告与各账号、各地域权限未穷尽，未调用付费模型。

| 服务商 | 本次核对 |
| --- | --- |
| OpenAI | 模型目录、更新、弃用和 GPT-6 推理档位。推理参数长页下载超时前已取得正文，另核对模型详情。 [模型目录](https://developers.openai.com/api/docs/models) · [更新](https://developers.openai.com/api/docs/changelog) · [弃用](https://developers.openai.com/api/docs/deprecations) · [推理](https://developers.openai.com/api/docs/guides/reasoning) |
| Claude | Opus 4.5 已宣布弃用，未列在本脚本快捷目录。现有 5.x 的 API ID 与 effort 映射继续沿用。 [目录](https://platform.claude.com/docs/en/models/overview) · [发布公告](https://platform.claude.com/docs/en/release-notes/overview) · [退役](https://platform.claude.com/docs/en/about-claude/model-deprecations) · [effort](https://platform.claude.com/docs/en/build-with-claude/effort) |
| Gemini | 目录、更新、弃用和 thinkingLevel/ thinkingBudget 范围，沿用各型号参数与账号限制。 [目录](https://ai.google.dev/gemini-api/docs/models) · [更新](https://ai.google.dev/gemini-api/docs/changelog) · [弃用](https://ai.google.dev/gemini-api/docs/deprecations) · [思考](https://ai.google.dev/gemini-api/docs/thinking) |
| DeepSeek | 由官方模型目录、更新与 thinking 指南核对可用 ID 和强度。 [模型](https://api-docs.deepseek.com/api/list-models/) · [更新](https://api-docs.deepseek.com/updates/) · [思考](https://api-docs.deepseek.com/guides/thinking_mode/) |
| 小米 MiMo | 目录和退役公告保持。Chat API 原直连正文过少，使用官方兼容接口正文核对 V2.6、max_completion_tokens、thinking.type。 [模型](https://mimo.mi.com/docs/zh-CN/quick-start/summary/model) · [更新](https://mimo.mi.com/docs/zh-CN/updates/model) · [退役](https://mimo.mi.com/docs/zh-CN/updates/deprecate) · [Chat API](https://mimo.mi.com/docs/en-US/api/chat/openai-api-post) |
| Kimi | 核对 K3/K2 目录、思考开关和强度，保留账号过渡说明。 [目录](https://platform.kimi.com/docs/models) · [思考](https://platform.kimi.com/docs/guide/use-thinking-models) · [强度](https://platform.kimi.com/docs/guide/use-reasoning-effort) |
| 智谱 | GLM-5.4 已向 Coding Plan 开放，公开模型 API 尚待开放，暂不加入快捷目录。沿用 GLM-5.3 系列设置。 [国内 5.4](https://docs.bigmodel.cn/cn/guide/models/glm-5.4) · [国际 5.3](https://docs.z.ai/guides/llm/glm-5.3) |
| 百炼 | 上架公告新增音频对话与打标，超出本目录范围。核对地域、下线公告与已有对话模型的 enable_thinking 设置。 [目录](https://help.aliyun.com/zh/model-studio/models) · [上架](https://help.aliyun.com/zh/model-studio/newly-released-models) · [下线](https://help.aliyun.com/zh/model-studio/model-depreciation) · [思考](https://help.aliyun.com/zh/model-studio/deep-thinking/) |
| 火山方舟 | 复核模型目录、Seed 思考开关和强度、托管模型参数和发布公告。 [目录](https://docs.volcengine.com/docs/ark/model-list?lang=zh) · [深度思考](https://docs.volcengine.com/docs/ark/deep-thinking?lang=zh) · [更新](https://docs.volcengine.com/docs/ark/model-release-announcement?lang=zh) |
| 硅基流动 | 11 月 23 日公告中的 Xing4.0-29B 下线项未列在本目录。保持现有带组织前缀的 ID 与协议默认设置。 [API](https://docs.siliconflow.cn/docs/api/chat-completions-post) · [公告](https://docs.siliconflow.cn/docs/release-notes/overview) |

# 2026-11-21 · 1.8.6 正式版模型目录复核

本次重新请求十家服务商的 46 个官方入口，保留 75 个对话 ID、手动填写及推理参数。Claude 四个登记入口直连未取得正文，使用下列官方网页复核。MiMo Chat API 独立正文、部分关联退役公告、账号和地域权限未完整核实。未调用付费模型。

# 2026-11-21 · 1.8.5 正式版模型目录复核

发布前重新核对十家服务商的 46 个官方入口。Claude 四项直连未取得正文，改用官方目录、下线公告、推理强度及发布公告复核。保留 75 个对话 ID、手动填写和现有推理映射。MiMo Chat API 独立正文、火山方舟发布公告的完整条目、部分关联退役公告和账号地域权限未完整核实。未调用付费接口。

# 2026-11-21 · 1.8.4 考试保存修复本地候选

重新请求十家服务商的 46 个官方入口。Claude 的四个直连入口改用下方官方网页复核。保留 75 个对话 ID、手动输入和现有推理参数。MiMo Chat API 独立正文、部分关联退役公告及账号和地域权限仍未完整核实。本地候选沿用同日 1.8.4 的目录版本标记，未调用付费模型。

# 2026-11-21 · 1.8.4 正式版模型目录复核

发布前重新请求十家登记的 45 个官方入口和 Claude 发布公告，逐家来源见下表。保留 75 个对话 ID、手动输入和现有推理参数。MiMo Chat API 正文、个别关联退役公告及各账号和地域的可用范围未完整核实。未调用付费接口。

# 2026-11-21 · 1.8.3 正式版模型目录复核

重新读取十家登记的 45 个目录、变更、退役或参数入口。开放正文和同日复核资料支持继续保留 75 个对话 ID、手动输入及现有参数。OpenAI 及 Claude 的部分直连失败，改用官方文档网页读取模型目录、公告或推理参数。完整关联退役清单、个别单型号页面、MiMo Chat API 正文及账号与地域权限未穷尽。考试复查沿用各协议的现有调用字段，没有付费实调。

# 2026-11-21 · 1.8.2 正式版模型目录复核

本次再次查阅十家服务商的 45 个登记来源，保留 75 个文本与图文对话条目、手动输入和推理参数。OpenAI、Gemini、DeepSeek、MiMo、Kimi、智谱、百炼、火山方舟与硅基流动的登记入口走原生请求。43 个登记入口返回 HTTP 200。Claude 总览和退役公告的原生请求未取得正文，通过官方网页复核 [模型目录](https://platform.claude.com/docs/en/models/overview)、[退役公告](https://platform.claude.com/docs/en/about-claude/model-deprecations)、[推理强度](https://platform.claude.com/docs/en/build-with-claude/effort) 及 [发布公告](https://platform.claude.com/docs/en/release-notes/overview)。小米 Chat API 的独立正文及部分地域、账号权限与关联退役文档未核实。未调用付费模型。本次保留现有目录和推理参数，下方逐家来源表继续适用。

# 2026-11-20 · 1.8.0 模型目录复核

本次迁移保留 75 个现有对话模型 ID、思考参数映射及手动填写入口。登记的 45 个官方来源均重新检查，部分站点只返回页面框架。没有调用模型，也未核实账号与地域权限或所有关联退役公告。

| 服务商 | 复核范围 |
| --- | --- |
| OpenAI | GPT-6.2 Astra 和 Sol 支持 `low` 至 `max` 的现用档位。核对目录、更新及弃用记录，Live 音频未加入对话目录。[目录](https://developers.openai.com/api/docs/models) · [更新](https://developers.openai.com/api/docs/changelog) · [弃用](https://developers.openai.com/api/docs/deprecations) · [推理](https://developers.openai.com/api/docs/guides/reasoning) |
| Claude | Fable 5.2 和现有 5.5 对话模型保留。11 月的新计费选项和旧版文本水印不改本脚本调用方式。[目录](https://platform.claude.com/docs/en/models/overview) · [公告](https://platform.claude.com/docs/en/release-notes/overview) · [弃用](https://platform.claude.com/docs/en/about-claude/model-deprecations) · [effort](https://platform.claude.com/docs/en/build-with-claude/effort) |
| Gemini | 保留 Gemini 4 等现有型号及各自思考等级。公告中的 Genie 4 不加入对话目录。[目录](https://ai.google.dev/gemini-api/docs/models) · [更新](https://ai.google.dev/gemini-api/docs/changelog) · [弃用](https://ai.google.dev/gemini-api/docs/deprecations) · [思考](https://ai.google.dev/gemini-api/docs/generate-content/thinking) |
| DeepSeek | 现有 V4.1 选择保留，思考强度沿用 `low/high/max`。旧 V4 Flash 的路由兼容不作为新模型收录。[目录](https://api-docs.deepseek.com/api/list-models/) · [更新](https://api-docs.deepseek.com/updates/) · [思考](https://api-docs.deepseek.com/guides/thinking_mode/) |
| 小米 MiMo | 目录和下线公告确认保留 V2.6。Chat API 参数页本次仍未读取到正文，继续沿用已记录参数。[目录](https://mimo.mi.com/docs/zh-CN/quick-start/summary/model) · [更新](https://mimo.mi.com/docs/zh-CN/updates/model) · [退役](https://mimo.mi.com/docs/zh-CN/updates/deprecate) · [Chat API](https://mimo.mi.com/docs/zh-CN/api/chat/openai-api) |
| Kimi | 目录包含 K3.1 与已有 K2 选项，保留新旧账号限制和思考映射。[目录和下线](https://platform.kimi.com/docs/models) · [思考](https://platform.kimi.com/docs/guide/use-thinking-models) · [强度](https://platform.kimi.com/docs/guide/use-reasoning-effort) |
| 智谱 | 国内目录跳转到 Flash/FlashX，国际页复核 GLM-5.3 只能开启思考，强度为 `low/high/max`。国内完整退役清单未核全。[国内](https://docs.bigmodel.cn/cn/guide/models/vlm/glm-5.3-flash) · [国际](https://docs.z.ai/guides/llm/glm-5.3) |
| 百炼 | 复核目录、深度思考及 Omni 的参数组合。新增的北京地域 `kimi-k3.1-pro-prime` 按实际权限手动填写。[目录](https://help.aliyun.com/zh/model-studio/models) · [上架](https://help.aliyun.com/zh/model-studio/newly-released-models) · [下线](https://help.aliyun.com/zh/model-studio/model-depreciation) · [思考](https://help.aliyun.com/zh/model-studio/deep-thinking/) |
| 火山方舟 | 复核 Seed-Evolving ID 和思考请求。目录标注即将下线的 `doubao-seed-2-0-pro-260215` 已在快捷项之外。[目录](https://docs.volcengine.com/docs/ark/model-list?lang=zh) · [发布](https://docs.volcengine.com/docs/ark/model-release-announcement?lang=zh) · [思考](https://docs.volcengine.com/docs/ark/deep-thinking?lang=zh) |
| 硅基流动 | 复核 Chat API 的托管模型 ID 和强度映射，保留已有选择。[公告](https://docs.siliconflow.cn/docs/release-notes/overview) · [Chat API](https://docs.siliconflow.cn/docs/api/chat-completions-post) |

# 2026-11-20 本地候选 1.7.16

考试资料按相同的对话协议传递。已重新读取十家服务商的目录、变更及参数来源，保留现有 75 个快捷 ID 与参数映射。未调用付费模型。

| 服务商 | 本轮复核 |
| --- | --- |
| OpenAI | GPT‑6.2 的现有对话接口和推理档位保留。Live 音频接口未纳入对话目录。[目录](https://developers.openai.com/api/docs/models) · [更新](https://developers.openai.com/api/docs/changelog) · [弃用](https://developers.openai.com/api/docs/deprecations) · [推理](https://developers.openai.com/api/docs/guides/reasoning) |
| Claude | Fable 5.2 和三款 5.5 仍在目录。延续自适应思考和 effort 映射。[目录](https://platform.claude.com/docs/en/models/overview) · [更新](https://platform.claude.com/docs/en/release-notes/overview) · [弃用](https://platform.claude.com/docs/en/about-claude/model-deprecations) · [effort](https://platform.claude.com/docs/en/build-with-claude/effort) |
| Gemini | 复核 Gemini 4 现有型号及思考说明，保留各型号档位。[目录](https://ai.google.dev/gemini-api/docs/models) · [更新](https://ai.google.dev/gemini-api/docs/changelog) · [弃用](https://ai.google.dev/gemini-api/docs/deprecations) · [思考](https://ai.google.dev/gemini-api/docs/generate-content/thinking) |
| DeepSeek | 核对对话兼容接口和思考模式。应用工具更新不涉及当前请求。[目录接口](https://api-docs.deepseek.com/api/list-models/) · [更新](https://api-docs.deepseek.com/updates/) · [思考](https://api-docs.deepseek.com/guides/thinking_mode/) |
| 小米 MiMo | 目录、更新及退役公告可读，V2.6 保留。Chat API 入口仍无正文。[目录](https://mimo.mi.com/docs/zh-CN/quick-start/summary/model) · [更新](https://mimo.mi.com/docs/zh-CN/updates/model) · [退役](https://mimo.mi.com/docs/zh-CN/updates/deprecate) |
| Kimi | 继续使用已核对的 K3、K2 及思考能力标注。[目录与下线](https://platform.kimi.com/docs/models) · [思考](https://platform.kimi.com/docs/guide/use-thinking-models) · [推理强度](https://platform.kimi.com/docs/guide/use-reasoning-effort) |
| 智谱 | 国内总入口跳转 Flash/FlashX，核对 GLM‑5.3 的思考参数。国内完整退役范围未核全。[国内详情](https://docs.bigmodel.cn/cn/guide/models/vlm/glm-5.3-flash) · [国际详情](https://docs.z.ai/guides/llm/glm-5.3) |
| 百炼 | 目录显示 `qwen4-max`，上架公告列出北京地域的 `kimi-k3.1-pro-prime`。本次保持快捷列表，按地域可手动填入确切 ID。[目录](https://help.aliyun.com/zh/model-studio/models) · [上架](https://help.aliyun.com/zh/model-studio/newly-released-models) · [下线](https://help.aliyun.com/zh/model-studio/model-depreciation) · [思考](https://help.aliyun.com/zh/model-studio/deep-thinking/) |
| 火山方舟 | 核对目录可读片段与发布公告，Seed-Evolving 沿用统一 ID。推理文档本轮超时。[目录](https://docs.volcengine.com/docs/ark/model-list?lang=zh) · [发布公告](https://docs.volcengine.com/docs/ark/model-release-announcement?lang=zh) |
| 硅基流动 | 核对 Chat API 与 GLM‑5.1 退役公告。账号可用列表未经实调。[公告](https://docs.siliconflow.cn/docs/release-notes/overview) · [Chat API](https://docs.siliconflow.cn/docs/api/chat-completions-post) |

# 2026-11-20 本地候选 1.7.15

再次读取十家服务商的官方来源，保留 75 个已有快捷 ID、自定义输入和调用参数。没有发出付费模型请求。

| 服务商 | 本轮复核 |
| --- | --- |
| OpenAI | GPT‑6.2 仍列在 Responses 与 Chat Completions。11 月 19 日新增 Live API 音频模型，未纳入文本目录。[更新](https://developers.openai.com/api/docs/changelog) · [弃用](https://developers.openai.com/api/docs/deprecations) · [推理](https://developers.openai.com/api/docs/guides/reasoning) |
| Claude | Fable 5.2 与三款 5.5 在列，保留自适应思考和现用 effort 映射。[目录](https://platform.claude.com/docs/en/models/overview) · [更新](https://platform.claude.com/docs/en/release-notes/overview) · [退役](https://platform.claude.com/docs/en/about-claude/model-deprecations) · [effort](https://platform.claude.com/docs/en/build-with-claude/effort) |
| Gemini | 复核现有 Gemini 4 条目、思考等级与迁移记录。11 月 19 日的工具检索更新不改变当前脚本接口。[模型](https://ai.google.dev/gemini-api/docs/models) · [更新](https://ai.google.dev/gemini-api/docs/changelog) · [弃用](https://ai.google.dev/gemini-api/docs/deprecations) · [思考](https://ai.google.dev/gemini-api/docs/generate-content/thinking) |
| DeepSeek | 复核对话模型及思考模式。11 月应用工具更新不改变现用对话参数。[目录](https://api-docs.deepseek.com/api/list-models/) · [更新](https://api-docs.deepseek.com/updates/) · [思考](https://api-docs.deepseek.com/guides/thinking_mode/) |
| 小米 MiMo | 核对 V2.6 与 V2.5 退役公告。Chat API 入口没有返回正文，保留既有思考映射。[目录](https://mimo.mi.com/docs/zh-CN/quick-start/summary/model) · [更新](https://mimo.mi.com/docs/zh-CN/updates/model) · [退役](https://mimo.mi.com/docs/zh-CN/updates/deprecate) |
| Kimi | 核对 K3/K2 与 K2 的新旧账号限制、下线列表和思考设置。[目录与下线](https://platform.kimi.com/docs/models) · [思考](https://platform.kimi.com/docs/guide/use-thinking-models) · [推理强度](https://platform.kimi.com/docs/guide/use-reasoning-effort) |
| 智谱 | 国内入口跳转到 Flash/FlashX 说明，继续使用已收录三款和现用思考参数。法律专用变体未收录，国内完整生命周期未核全。[国内详情](https://docs.bigmodel.cn/cn/guide/models/vlm/glm-5.3-flash) · [国际详情](https://docs.z.ai/guides/llm/glm-5.3) |
| 百炼 | 已读取北京地域新增 `kimi-k3.1-pro-prime` 的上架说明，本次保留原快捷列表，可按实际地域手动填入。[上架](https://help.aliyun.com/zh/model-studio/newly-released-models) · [下线](https://help.aliyun.com/zh/model-studio/model-depreciation) · [思考](https://help.aliyun.com/zh/model-studio/deep-thinking/) |
| 火山方舟 | 发布公告确认 Seed-Evolving 仍用原 ID，模型列表与推理文档本轮超时。[发布公告](https://docs.volcengine.com/docs/ark/model-release-announcement?lang=zh) |
| 硅基流动 | 核对 GLM‑5.1 已退役与 Chat API 参数说明，账号实际可用列表未调用。[公告](https://docs.siliconflow.cn/docs/release-notes/overview) · [Chat API](https://docs.siliconflow.cn/docs/api/chat-completions-post) |

# 2026-11-20 本地候选 1.7.14

逐家读取 10 家服务商的目录、更新、退役和参数来源。以下变动只影响快捷选项，既有配置和手动输入保留。

| 服务商 | 本次确认 |
| --- | --- |
| OpenAI | 补充 GPT‑6.2 Astra、Sol。Responses 和 Chat Completions 均接受这两个 ID，两个型号均拒绝 `none`。[更新记录](https://developers.openai.com/api/docs/changelog) · [推理说明](https://developers.openai.com/api/docs/guides/reasoning) |
| Claude | 增加 Fable 5.2。沿用已核验的五档 effort，Fable 5.1 仍在服务中。[模型目录](https://platform.claude.com/docs/en/models/overview) · [effort](https://platform.claude.com/docs/en/build-with-claude/effort) · [退役表](https://platform.claude.com/docs/en/about-claude/model-deprecations) |
| Gemini | 增加 Carbon、Hydrogen、Neon。Carbon 为 low/medium/high，Hydrogen 与 Neon 支持 xhigh。[更新记录](https://ai.google.dev/gemini-api/docs/changelog) · [GenerateContent 思考配置](https://ai.google.dev/gemini-api/docs/generate-content/thinking) |
| DeepSeek | 11 月新增应用工具。文本对话继续沿用现有 ID 和思考参数。[更新记录](https://api-docs.deepseek.com/updates/) |
| 小米 MiMo | 核对 V2.6 目录、更新及 2.5 退役公告。Chat API 原入口本次只有页面壳，保留既有映射。[模型目录](https://mimo.mi.com/docs/zh-CN/quick-start/summary/model) · [退役公告](https://mimo.mi.com/docs/zh-CN/updates/deprecate) |
| Kimi | 核对 K3/K2 目录和思考参数，保留 K2 新旧账号说明。[模型目录](https://platform.kimi.com/docs/models) · [思考强度](https://platform.kimi.com/docs/guide/use-reasoning-effort) |
| 智谱 | 国内模型页和国际 GLM‑5.3 文档可读，另查的更新入口返回 404。[国内模型](https://docs.bigmodel.cn/cn/guide/models) · [国际模型](https://docs.z.ai/guides/llm/glm-5.3) |
| 百炼 | 核对原生与托管 ID、区域和 thinking 参数，沿用已确认映射。[上架公告](https://help.aliyun.com/zh/model-studio/newly-released-models) · [下线公告](https://help.aliyun.com/zh/model-studio/model-depreciation) |
| 火山方舟 | Seed-Evolving 自动升级，官方统一 ID 保持。Seedance 视频生成不收录。[发布公告](https://docs.volcengine.com/docs/ark/model-release-announcement?lang=zh) |
| 硅基流动 | 从快捷列表移除 11 月 10 日退役的 `Pro/zai-org/GLM-5.1`。官方 API 列表文档与实际账号可用列表分开核对。[发布与退役公告](https://docs.siliconflow.cn/docs/release-notes/overview) |

本地证据保留官方响应状态和可读片段。账号、地域、关联退役页覆盖和付费实调仍有未核范围。

# 2026-10-31 发布文件核查

本批 1.7.8–1.7.13 共用同一次逐家来源核查：41 个登记 URL，40 项原生读取，Claude 总览通过官方网页补读。对照当前目录的 70 个文本/图文对话 ID、更新与退役记录、现用协议参数，未发现足以新增、删除或改映射的确定证据。保留手动 ID、账号与地域边界，不把页面出现 ID 当成账号可调用证明。

| 服务商 | 本次核对 |
| --- | --- |
| OpenAI | 5 个 ID；模型页、更新、弃用与推理参数；各模型 none 支持范围保持区分 |
| Claude | 4 个当前 ID；总览网页补读、退役与 effort；保留自适应思考，不新增采样参数 |
| Gemini | 10 个对话 ID；模型、更新、思考说明；不收录音频、TTS、Live、图像生成 |
| DeepSeek | 2 个 ID；思考开关与 none/low/high/max 保持 |
| 小米 MiMo | 3 个 2.6 ID；开关、UltraSpeed 权限及 2.5 下线说明保持 |
| Kimi | 6 个 ID；K3 推理强度与 K2 思考区别；K2 新账号限制自今日生效，旧账号按公告过渡 |
| 智谱 | 3 个 ID；low/high/max、不能关闭思考及国内/国际权限区别保持 |
| 百炼 | 17 个原生和托管 ID；混合思考、Omni、2.4T 与地域参数边界保持 |
| 火山方舟 | 11 个实际平台 ID；Seed 和托管模型映射分开，ep- 仍手动输入 |
| 硅基流动 | 9 个组织/模型 ID；按该平台文档核参数，不照搬原厂协议 |

仅 Kimi 生命周期说明改为明确生效日期，未改已保存的自定义模型。verifiedAt 表示此次来源复核日期，结构命令不替代联网阅读。原始响应、逐家判断和未核范围保存在本批交付 verification/model-review.json。关联退役页、动态内容、完整模型全集及账号/地区权限非穷尽，未付费实调。

以下保留早期核查记录，按各自日期阅读。
## 1.7.7 WorkBuddy 模型选择（2026-10-29）

CodeBuddy / WorkBuddy 不作为新的云端模型目录：模型沿用官方 CLI 账号设置，`XXT_CODEBUDDY_MODEL` 应填写该账号实际可用的完整 ID。原有 10 家目录及参数保留；未逐模型付费调用，也未全面确认账号或地域权限。

## 1.7.6 来源初步复核（2026-10-29）

本次对10家服务商的41个登记来源重新发起请求；40项原生请求返回HTTP 200，Claude模型总览原生请求超时后通过官方网页补读。对响应自动搜索已登记ID和参数线索，暂保留70个对话模型与现有映射；部分页面可能只返回动态页面壳，未穷尽各页面内容、关联退役公告、账号/地域权限或付费推理，不将HTTP成功、检索记录或结构检查视为逐模型实调。原始响应和初步索引保存在本地候选 `artifacts/homework-choice-fix/model-sources`。

## 1.7.5 发布复核（2026-10-28）

发布前重新请求10家服务商全部41项登记官方来源。33项原生正文可读；OpenAI的6项来源原生请求遇到403，已通过同一官方网页补读目录、更新/下线公告、GPT-6指南及Sol/Terra说明。豆包模型列表与发布公告本轮仅返回页面壳，网页补读仍失败或无正文；可读到推理文档里的登记 ID，完整模型列表和公告待补查。保留70个对话ID、手动输入与现有协议参数映射，不凭名称增删型号。未穷尽关联退役公告、账号/地域权限或付费推理。原始请求、逐页片段和网页补读记录保存在本次发布验证资料中；实际模型调用另计。

## Issue #7 本地维护复核（2026-10-28）

重新请求10家服务商全部41项登记官方来源：41项HTTP 200，其中40项正文可读；豆包模型列表只返回页面壳，官方网页补读也没有列表正文。已读取其发布公告与推理说明中的登记ID；保留70个对话ID和已有参数映射，没有凭名称追加型号。未穷尽各页关联的退役公告，也未验证账号/地域权限或付费推理，不能据此声称所有模型生命周期已全面核实。逐页原始资料与片段保存在本地维护验收证据中。本地候选基于1.7.4，GitHub正式版仍为1.7.4。

## 1.7.4正式发布复核（2026-10-27）

本轮重新读取10家服务商的41项登记官方来源，41项HTTP完整可读。逐家比对已收录模型ID及可读推理参数片段，保留70个对话ID和原协议映射；继续使用托管平台自己的ID，保留自定义输入。未做付费推理、完整关联退役清单或账号/地域权限验证。本次实际下载安装审计另存发布报告。

# 模型目录与推理设置

## 1.7.3正式发布复核（2026-10-27）

发布前再次读取10家服务商的全部41项登记来源：39项原生HTTP完整可读；OpenAI下线公告和Z.AI GLM-5.3说明两页原生超时后，通过官方网页补读。逐家比对本轮已收录ID与可读推理参数片段，70个快捷ID及协议映射保持不变。GLM-5.3的enabled及low/high/max与现有映射一致；OpenAI目录/公告及Terra资料沿用本轮实读依据。没有调用付费模型，完整关联退役清单、账号及地域权限仍未全面验证。发布前正式1.5.6实际安装/源码与README入口审计通过；1.7.3发布后另做实际下载核对。

## 1.7.3本轮核对（2026-10-27）

课程目录浮窗及空白章节按钮修补时，重新读取全部41个登记来源：40项原生HTTP完整可读，小米中文模型发布页超时后web补读。逐家比对已收录ID与可读推理参数片段，保留70个对话ID及映射；版本元数据同步1.7.3。未做鉴权/付费推理，完整关联退役、账号和地域权限未全面核实。正式1.5.6的安装与源码等实际入口本轮重新下载核对通过，本地修补未发布。

## 当前候选核对：1.7.2 / 2026-10-27

同日将README开头预览改为默认主题“山行”时，再次读取41个配置来源：40个原生HTTP完整可读，小米Chat Completions参数页超时后通过官方网页补读，确认既有三款V2.6模型及thinking.type的enabled/disabled取值。逐家比对本轮目录ID和参数片段后保持70个ID与映射不变；没有模型调用，关联完整退役和账号/地域权限的未核范围不变。

本轮重新读取全部服务商配置的官方目录、公告与参数来源。OpenAI官方10月26日公告和模型页确认新增 gpt-6.1-terra，支持文本/图片输入与文本输出，effort为none/low/medium/high/xhigh/max；沿用已有OpenAI协议映射，没有替换用户已保存模型。官方来源：https://developers.openai.com/api/docs/models/gpt-6.1-terra 及 https://developers.openai.com/api/docs/changelog 。其他平台本轮读取的结果、限制和数量见下方完成记录；结构检查与联网核查分别执行。

本轮最终候选再次实时读取41个配置来源：40个原生HTTP完整可读，小米英文模型发布页超时后通过web完整补读。十家已收录ID及可读推理参数逐家复核，70个快捷ID保留；新增Terra的参数映射已经通过结构与请求构造回归。原始响应/片段在本地验收证据中保存，既有手动ID不覆盖。

本轮没有逐一调用所有模型，也没有全面确认各账号/地域权限及页面链接的全部关联退役公告。账号调用权限请查服务商控制台。小米补读来源：[Model Release](https://mimo.mi.com/docs/en-US/updates/model)。

## 合并来源的历史核查：1.5.16 / 2026-10-27

撤去人物占位、恢复按钮对齐时再次请求40个来源，37个完整可读，Kimi推理说明及火山目录/推理两个入口超时。可读目录和片段逐家复查后保留69个ID及参数；超时入口不按本轮完整成功计数，完整关联退役及账号/地域权限仍未核实。本次证据为本地artifacts/compact-portrait-r5/model-sources。

背景人物避让修订时再次请求40个来源，36个完整可读，硅基流动接口文档及火山三个入口超时；这些入口沿用同日上轮证据，不能视为本轮完整复核。逐家查看可读ID和参数片段后保持现有目录不变，未增加模型、未调用真实推理。证据为本地artifacts/portrait-clearance-r4/model-sources；完整关联退役和账号/地域权限仍未核实。

随后删除README介绍卡、缩小安装按钮并生成全主题预览时，同日再次请求上述40个官方来源，结果仍为39个完整可读、火山目录超时；逐家核对可读ID和参数片段，模型目录未变。本次证据为本地artifacts/readme-feedback-r3/model-sources，未核范围沿用下述说明。

同日按用户反馈调整README和移除考试占位入口时，再次读取全部40个配置来源：39个完整返回200，火山模型目录两次读取超时（第二次收到部分200正文，未按完整成功计数）；另两个火山来源可读。逐家复查已收录ID与可读参数片段，保留原69个ID和参数，未增加模型。本次证据在本地artifacts/readme-feedback-r2/model-sources；超时入口及全部关联退役、账号/地域权限仍未完整核实。

布局与文案更新时再次重新下载十家配置的全部40个官方来源，逐家核对已收录ID与可读的目录、更新、下线和推理说明；原始响应及片段保存在本地验收产物的model-sources。目录现有69个快捷ID，手动输入和既有自定义配置保留。

| 服务商 | 本次处理 |
| --- | --- |
| OpenAI | 核对Astra、6.1 Sol、Sol、Luna及effort差异，保留已有ID与参数。 |
| Claude | 当前目录及effort文档仍列Fable 5.1、Opus/Sonnet/Haiku 5.5；保留映射。 |
| Gemini | 核对3.8 Flash、4 Argon及旧型号迁移说明；保留已有账号/预览版范围提示。 |
| DeepSeek | 确认Flash调用ID不随1017升级变化；保留none/low/high/max映射。 |
| 小米 | 确认2.6及UltraSpeed，2.5已于10月21日下线；保留权限提示。 |
| Kimi | 确认K3.1/K3/K2.7/K2.6与K2系列新账号限制、计划退役说明。 |
| 智谱 | 核对GLM-5.3/Flash/FlashX和推理设置；套餐与平台权限仍需用户自查。 |
| 百炼 | 核对当前目录、上架及思考/Omni说明；使用百炼实际ID，不照搬原厂名称。 |
| 火山 | 三个入口本次返回正文；复核已收录的官方实际ID kimi-k3-1-pro-261024，支持图文，推理设置暂沿用服务端默认，不猜测原厂映射。 |
| 硅基流动 | 确认平台组织/模型ID、1017升级不改ID及GLM-5.3的low/high/max；保留手动填写。 |

没有逐条核查所有关联退役公告、全部地域及账号权限，也没有调用每个模型测试。网页列出的 ID 可用于对照，调用权限以账号控制台为准。未核实的完整退役清单及未列出的平台托管型号不作保证。下文保留各历史版本的核查日期和来源。

## 历史核对记录

1.5.10 作业本地候选于2026-10-27重新打开十家配置的40个官方来源，并定向复核目录、推理参数及退役资料。保留68个快捷ID和已有映射，保留自定义输入；没有用原厂名称替换托管平台ID，也未根据显示名猜测参数。可读内容核对当前OpenAI/Claude/Gemini、DeepSeek、MiMo、Kimi、智谱、百炼及硅基流动已收录项。Kimi仍保留K2系列10月31日新账号限制和12月底计划退役说明；硅基GLM-5.3按平台官方说明保持文字能力与low/high/max。

本次火山三个来源只返回JavaScript空壳，无法完整复核；百炼关联公告完整退役ID清单、部分平台全部托管型号和独立完整退役范围未核实。以上范围保持既有配置，不能称为全面更新或保证全部ID可用。未验证任何账号权限、真实推理或付费调用。原始读取证据保存在本地artifacts/homework-20261026/model-audit-raw.json；下方逐家来源及历史记录继续保留。

目录核对日期：**2026-10-26**。面板先选择服务商，再从“模型”下拉框选择准确 ID；列表末尾有 **没有我要的模型，手动填写**。原有自定义 ID 会自动进入手动填写模式，不会被换成另一个模型。

本目录收录已核实、适合文本或图文问答的模型，不包含语音合成、图像生成、向量嵌入和专用工具模型，也不是每个账号的实时可用列表。模型权限、地域、套餐、预览版与下线时间仍以服务商控制台为准。切换选项不会联网或产生 API 费用；“测试 AI”和实际答题可能计费。

1.3.0 和 1.4.0 发布前分别于 2026-10-21 重新读取十家官方模型入口，并检查可读的发布、退役与推理参数资料；1.4.0 开发完成后再次复读全部入口，保留 **63 个快捷 ID**，未发现需要变更的已收录 ID；读取限制与下述记录一致。这不是各平台的完整目录，也未逐项付费调用。

本次读取了 OpenAI 目录、更新、弃用与 GPT-6 参数，Claude 目录、退役和 effort，Gemini 目录、更新、弃用和思考，DeepSeek 模型/Chat 参数/更新，小米目录/发布/下线/Chat 参数，Kimi 当前/历史型号与思考强度，智谱国内 Flash/FlashX 与国际 GLM-5.3，百炼目录/上下架/思考/Omni，以及硅基流动 Chat 参数/调整公告。小米 2.5 的公告下线时间为北京时间 10 月 21 日 10:00，继续不列入快捷选项；聚合平台的同名模型不直接套用原厂退役时间。

读取限制：火山三个目录/参数/发布入口返回 JavaScript 空壳，官方检索索引可交叉确认部分已收录 ID 与思考参数，但不足以证明完整目录没有变化；百炼独立下线页未返回可核对的清单，不能称完整退役检查通过。智谱、Kimi、硅基流动的独立完整下线范围也不能从本次可读资料全部确认。未核实部分保留已有 ID、手动填写与权限说明，不猜测新增或删除。

1.4.1 / 1.4.2 本轮于同日再次复读十家官方入口、更新/退役公告与推理参数；保留现有 63 个快捷 ID，不根据显示名称推测新增型号。MiMo 中文入口本次部分返回旧目录，补读英文发布页确认 V2.6 三个 ID；火山目录超时或返回 JavaScript 空壳，仅官方索引可确认部分型号和参数。百炼下线页本次可见公告链接，未逐条完成所有关联公告，不能声称完整退役核查。Kimi 思考模式入口超时，K3 强度及当前/历史型号页面可读。其余权限、地区与不可读范围仍按上文保留说明，没有逐个付费验证。

1.4.3 发布前于2026-10-21重新读取十家官方目录及可读的更新、下线和推理参数资料，保留63个快捷ID；本次未发现必须变更的已收录ID，不把示例或显示名称当成新ID。Kimi模型列表本次可读，确认K3/K2.7 Code/K2.6与旧系列退役提示；MiMo列表确认V2.6三个ID及V2.5已下线。OpenAI、Claude、Gemini、DeepSeek和GLM参数与现有映射相符。百炼本次另打开下线页关联的六则公告，但正文只返回标题、部分影响时间与通用页脚，仍无法逐项核对退役ID；火山目录、参数和发布入口仍为空壳或超时，官方检索索引只用于交叉确认部分型号。智谱与硅基流动独立完整退役范围也不能据此全部确认。读取限制保留，不宣称完整目录或账号可用性已全部核实，未逐项付费调用。

1.4.4 发布前于 2026-10-22 再次尝试读取全部十家 sources 中的官方目录、更新/下线与推理资料，并补读百炼六则退役公告和火山参数支持页。保留现有 63 个快捷 ID 与参数映射；可读资料未提供必须变更已收录 ID 的明确证据，不把显示名称、其他协议示例或控制台权限当作可用 ID。Kimi 当前型号及退役表、K3 强度可读，思考模式页本次超时；MiMo 2.5 下线与 V2.6 替换可核对。火山目录/发布页仍为 JavaScript 空壳，思考参数页部分正文可读；完整目录与下线范围未核实。百炼六则关联公告中四则仅标题/影响时间可读，两则超时，未取得完整退役 ID 清单；智谱等无独立完整退役清单的范围继续保留限制。未进行模型推理或付费验证。

1.4.5 发布前于同日再次尝试读取十家 sources 中的官方目录、更新/下线与推理参数入口，并单独核对 GPT-6 Luna 官方规格：支持图片输入及 low 推理强度。保留 63 个快捷 ID 与既有参数映射；这不是账号权限或真实模型识别验证。部分入口可能返回导航、JavaScript 页面或超时，无法完整核对的目录与退役范围继续保留上文限制，不据此猜测新增/移除型号。

1.4.6 发布前于 2026-10-22 再次尝试读取全部十家 sources 的 40 项官方目录、更新/下线和参数入口，并核对可读的当前 ID、强度及下线表。保留 63 个快捷 ID 和既有协议映射；本次未发现需变更已收录项的明确证据。Kimi 思考页本次可读；火山三页仍为 JavaScript 空壳，硅基流动 Chat 参数入口两次超时，百炼关联下线通知及部分服务商完整退役范围仍未全部核实，不声称目录完整或账号可用性已验证。

1.4.7 发布前于同日再次检索十家 sources 的全部 40 项官方目录、更新/下线和参数入口，保留 63 个快捷 ID 与协议映射。Kimi 思考页和硅基流动 Chat 参数本次可读；火山发布页一度返回部分型号，随后与目录页一样只返回页面外壳，深度思考页超时。完整目录和退役范围待补查。百炼关联通知及部分服务商完整退役清单未逐项核实；维持手动填写、权限/地区说明，不把目录当实际调用验证。

1.4.8 正式发布前于 2026-10-22 再次读取十家 sources 的 40 项官方入口，核对已收录 ID 与可读的推理、发布及下线资料，保留 63 个快捷 ID 和原有参数映射。Kimi 思考页及硅基 Chat/调整公告本次可读；火山目录、思考及发布页本次均为 JavaScript 空壳，官方搜索索引只能补充部分资料。百炼机制页及相关通知、智谱等完整独立退役范围仍未全部核实；不声称完整目录更新或账号可用。目录为快捷选择，保留手动 ID；未调用模型。

## 各服务商目录与来源

1.4.2 上传前最后复查仍保留63个快捷ID。此次小米中文列表已明确展示V2.6与V2.5下线；Kimi思考模式及强度页可读，但模型列表入口超时；火山三个入口仍为JavaScript空壳；百炼下线页可见关联公告链接，未逐条打开完整清单。硅基流动10月21日公告说明DeepSeek-V4.1-Flash升级1017而调用ID不变。未把不可读范围写成完整核验，也未付费测试所有ID。

| 服务商 | 本次核查与收录范围 | 官方来源 |
| --- | --- | --- |
| OpenAI | GPT-6 Astra、6.1 Sol、6 Sol、6 Luna；使用 API ID，不使用 Codex 界面里的显示名称 | [模型目录](https://developers.openai.com/api/docs/models)、[GPT-6 参数](https://developers.openai.com/api/docs/guides/latest-model)、[GPT-6 Sol](https://developers.openai.com/api/docs/models/gpt-6-sol) |
| Claude | Fable 5.1、Opus/Sonnet/Haiku 5.5 | [模型 ID](https://platform.claude.com/docs/en/models/overview)、[effort](https://platform.claude.com/docs/en/build-with-claude/effort) |
| Gemini | Gemini 4 Argon（low/medium/high）、当前 Flash 与 Flash-Lite、仍列出的 Pro/Flash 预览版和 2.5 系列；旧账号限制见官方说明 | [模型目录](https://ai.google.dev/gemini-api/docs/models)、[思考参数](https://ai.google.dev/gemini-api/docs/generate-content/thinking)、[更新与弃用](https://ai.google.dev/gemini-api/docs/changelog) |
| DeepSeek | `deepseek-flash`、`deepseek-v4-pro`；Flash 为当前官方调用别名 | [模型列表](https://api-docs.deepseek.com/api/list-models/)、[更新](https://api-docs.deepseek.com/updates/)、[请求参数](https://api-docs.deepseek.com/zh-cn/api/create-chat-completion/) |
| 小米 MiMo | V2.6 Pro、Flash、Pro UltraSpeed；即将下线的 2.5 系列不作为快捷选项 | [模型目录](https://mimo.mi.com/docs/zh-CN/quick-start/summary/model)、[Chat API](https://mimo.mi.com/docs/zh-CN/api/chat/openai-api)、[模型更新](https://mimo.mi.com/docs/zh-CN/updates/model)、[英文发布记录](https://mimo.mi.com/docs/en-US/updates/model)、[下线公告](https://mimo.mi.com/docs/zh-CN/updates/deprecate) |
| Kimi | K3、K2.6、K2.7 Code 及高速版；不再列出已下线的 K2.5/moonshot-v1 | [模型目录](https://platform.kimi.com/docs/models)、[思考模式](https://platform.kimi.com/docs/guide/use-thinking-models)、[K3 强度](https://platform.kimi.com/docs/guide/use-reasoning-effort)、[官方故障排查](https://www.kimi.com/help/kimi-api/api-troubleshooting) |
| 智谱 GLM | `glm-5.3`、`glm-5.3-flash`、`glm-5.3-flashx`；Flash/FlashX 原生支持图片，参数与 5.3 一致，不能关闭思考，需匹配 API 权限 | [国内目录](https://docs.bigmodel.cn/cn/guide/models)、[GLM-5.3 官方说明](https://docs.z.ai/guides/llm/glm-5.3) |
| 千问 / 百炼 | 已核实的 3.8/3.7/3.6/3.5 系列和 VL，新增 27B、2.4T-A95B、Omni Flash；托管第三方模型可手填 | [模型大全](https://help.aliyun.com/zh/model-studio/models)、[模型范围](https://help.aliyun.com/zh/model-studio/batch-inference)、[深度思考](https://help.aliyun.com/zh/model-studio/deep-thinking/)、[文本生成](https://help.aliyun.com/zh/model-studio/text-generation)、[上下架公告](https://help.aliyun.com/zh/model-studio/newly-released-models)、[Omni 参数](https://help.aliyun.com/zh/model-studio/qwen-omni) |
| 豆包 / 火山方舟 | 当前 Seed 2.1 Pro/Lite/Turbo、Evolving、2.0 Lite 及已核实的托管 DeepSeek/GLM；专属 `ep-` 接入点使用手动填写 | [模型目录](https://docs.volcengine.com/docs/ark/model-list?lang=zh)、[深度思考](https://docs.volcengine.com/docs/ark/deep-thinking?lang=zh)、[模型发布](https://docs.volcengine.com/docs/ark/model-release-announcement?lang=zh) |
| 硅基流动 | 已核实的 GLM、DeepSeek、Kimi、Qwen 托管 ID；保留组织前缀，不与原厂 ID 混用。国际与国内目录可能不同 | [调整公告](https://docs.siliconflow.cn/docs/release-notes/overview)、[GLM-5.3 部署说明](https://www.siliconflow.com/zh-tw/blog/glm-5.3-now-live-on-siliconflow) |

下线与限制核对：[OpenAI](https://developers.openai.com/api/docs/deprecations)、[Claude](https://platform.claude.com/docs/en/about-claude/model-deprecations)、[Gemini](https://ai.google.dev/gemini-api/docs/deprecations)、[千问](https://help.aliyun.com/zh/model-studio/model-depreciation)。当前 Gemini 2.5 系列仅部分原有账号可用；不因出现在列表就保证新账号能调用。DeepSeek 的新版本继续使用 `deepseek-flash` 别名，不把显示名拼成另一个 ID。

目录和具体 ID 保存在 [src/models.cjs](../src/models.cjs)，随脚本版本更新。服务商页面无法成功读取的部分会注明，不宣称全部型号均已核实或实测。

GPT-6 Sol 与 Luna 可选 none；Astra 与 6.1 Sol 不能关闭推理。依据各自型号页分别设置，不在整个 GPT-6 系列套用同一选项。

## 推理设置怎样适配

默认选择 **使用模型默认值（建议）**，不额外发送推理参数。高强度可能增加输出预算、费用与等待时间。请查看实际效果后选档。

| 服务商 / 模型 | 可选设置 | 实际请求参数 |
| --- | --- | --- |
| OpenAI 当前 GPT-6 | low / medium / high / xhigh / max；6 Sol 与 Luna 另有 none | Responses 的 `reasoning.effort`，或 Chat 的 `reasoning_effort` |
| Claude 当前目录模型 | low / medium / high / xhigh / max | 原生 Messages 的 `output_config.effort` |
| Gemini 4 Argon / 3.8 Flash | low / medium / high | `generationConfig.thinkingConfig.thinkingLevel` |
| DeepSeek 当前目录模型 | none / low / high / max | `reasoning_effort`，none 表示关闭思考 |
| 小米 V2.6 | 开启 / 关闭思考 | `thinking.type`，不发送 xhigh |
| Kimi K3 | low / high / max | `reasoning_effort`，不能关闭思考 |
| Kimi K2.6 | 开启 / 关闭思考 | `thinking.type` |
| Kimi K2.7 Code | 服务商默认值 | 始终思考，不发送关闭参数 |
| 智谱 GLM-5.3 / Flash / FlashX | low / high / max | `reasoning_effort`，不能关闭思考 |
| 当前目录的千问混合思考模型（不含 Omni） | 开启 / 关闭思考 | 顶层 `enable_thinking` 布尔值 |
| 千问 3.8 2.4T-A95B / 百炼托管 MiMo | 服务商默认值 | 2.4T 不能关闭思考；托管 MiMo 暂不猜测额外参数 |
| 千问 3.8 Omni Flash | none / minimal / low / medium / high / xhigh / max | Chat 顶层 `reasoning_effort`；minimal 映射 low，high/max 映射 xhigh，none 关闭思考 |
| 当前目录的豆包 Seed | 开启 / 关闭，或 none / minimal / low / medium / high / xhigh / max | 开关发送 `thinking.type`，强度发送 Chat 顶层 `reasoning_effort`，不同时发送；none/minimal 关闭，xhigh/max 映射 high |
| 火山托管 DeepSeek Flash / GLM Flash | 前者 none / low / high / max；后者 low / high / max | 平台实际 `reasoning_effort`；GLM 的低档仍会思考 |
| 硅基流动 GLM-5.3 | low / high / max | 平台部署支持的 `reasoning_effort` |
| 其他未核实模型、不同协议组合 | 服务商默认值 | 不猜测兼容参数 |
| 自定义 Chat / Responses | 通用强度选项 | 由使用者确认网关支持范围 |
| 本地 Codex | 在连接服务中设置 | 面板不覆盖 CLI 模型或推理强度 |

更换模型、服务商或协议时会刷新选项并回到默认值；不会把上一家的 xhigh 自动带给下一家。旧版本保存了不兼容强度时，沿用模型和密钥，仅恢复推理默认值。

选择图片用途时，请核对模型图片能力。保存时明确选择文字、图片或两种用途；手动模型不会被擅自推断为视觉模型。即使目录标注支持图片，账号权限和输入格式仍可能限制调用。


1.4.10 发布前于2026-10-22重新尝试读取十家sources中的40个官方入口，并复核可读的目录、更新、下线与参数资料。按百炼上架公告补充 `MiniMax/MiniMax-M3.1-Flash`、`deepseek-v4.1-flash-1017`，按硅基流动升级公告补充 `deepseek-ai/DeepSeek-V4.1-Flash`，快捷ID共66个。上述新增托管模型尚未逐项核实强度参数，使用平台默认值，不照搬原厂映射；硅基新增项图片能力未从公告完整确认，保留用途确认。Kimi思考页超时、火山三入口空壳/读取错误，仅官方检索索引交叉确认部分参数；百炼六则退役通知中一则超时，其余只有标题或影响时间，完整退役ID清单仍未核实。其余已收录项保留现有映射；未验证账号权限或付费推理，完整目录与退役限制按前述说明保留。


1.4.10 于2026-10-23正式发布前再次读取十家sources的40个官方入口，并补读Claude更新记录、百炼MiniMax型号页/六则退役公告、火山最新型号与下线说明。复核可读的当前ID和协议参数后保留66个快捷ID及既有映射，新增托管型号仍使用平台默认强度。Kimi思考页本次可读；火山模型列表与思考映射本次取得正文，发布/下线页仍返回JavaScript空壳，官方检索索引只能补证部分范围。百炼六则退役公告四则超时、两则只有标题或影响时间，未取得完整退役ID清单；智谱等独立完整退役范围也未全部建立。目录不是账号实时可用列表，保留自定义ID和地区/权限说明；未调用模型或验证账号权限。


2026-10-25本批逐版本发布共同核查：重新读取十家sources全部40官方入口及定向参数、更新/退役资料；Kimi官方目录确认kimi-k3.1-pro和kimi-k3.1-pro-highspeed，前者图文且顶层reasoning_effort支持low/high/max，后者保留默认强度，不猜测映射。保留其他已收录ID/自定义输入，共68快捷ID。火山目录超时，思考/发布入口JavaScript空壳；百炼关联退役公告及部分厂商完整独立退役范围未全部确认，不声称完整目录、账号权限或真实模型推理已验证。

1.5.5 于 2026-10-25 再次读取全部十家 sources 的 40 个官方入口，并定向核对当前 ID、推理参数和退役信息；保留 68 个快捷 ID 与已有手动输入，不根据显示名猜测型号。Kimi 目录本次可读，补充 K2 系列 10 月 31 日起不向新账号开放、已有账号过渡的说明；法律专用等非通用模型不纳入目录。火山三个入口仍只返回 JavaScript 提示，百炼独立下线页未返回完整清单；其余平台未取得独立完整退役范围的限制继续保留。本次没有验证账号权限、逐模型推理或收费调用。

1.5.6 于 2026-10-25 再次尝试读取十家 sources 全部 40 官方入口，复用当日已核对的型号、参数与退役依据；可读来源未提供必须调整现有 68 ID 的新证据，保留原目录与手动 ID。火山目录/思考入口仅 JavaScript 提示、发布入口读取错误，百炼完整退役清单等未核范围保留；没有验证账号权限或付费推理。

1.5.7 于 2026-10-25 重新读取十家 sources 的全部 40 个官方入口，并定向复核当前 ID、推理参数和退役资料，保留现有 68 个快捷 ID 和协议映射。OpenAI、Claude、Gemini、DeepSeek、MiMo、Kimi、GLM、百炼和硅基流动的可读内容与当前收录项核对；Kimi 补充官方计划于 12 月底下线 K2 系列的说明，未提前移除仍在过渡期的型号。火山模型列表本次取得正文，思考和发布入口仍仅 JavaScript 提示；百炼下线机制页可读但关联公告的完整退役 ID 清单未全部核实，其他平台无独立完整清单的范围仍保留限制。本次没有验证账号权限或进行付费模型调用。
本地 1.5.7 追加绿色文案时，于同日再次读取上述十家 sources 的全部 40 个官方入口，沿用本轮可读型号/参数依据与未核实范围；没有新增或移除快捷 ID，也未进行模型调用。

1.5.8 讨论题候选于同日再次读取十家全部40个官方入口，并定向复核已收录ID、推理字段与下线表。保留68个快捷ID、协议参数及自定义输入；讨论沿用现有纯文字essay请求，不新增服务或权限。Kimi思考页本次超时，推理强度页可读；火山目录为JavaScript空壳，思考/发布页超时；百炼关联公告完整退役ID清单和其他平台未建立的完整退役范围仍未全部核实。已做目录结构和模拟回归检查。账号权限、真实模型输出与付费接口状态请按实际账号核对。本轮未进行模型推理或付费调用。


1.5.8讨论默认AI修订于2026-10-26再次打开十家40项官方来源，并定向检查ID、推理参数及下线资料；保留现有68个ID和协议映射。Kimi思考页本次可读，K3三档强度、K2.7始终思考与K2.6开关和当前配置一致；保留10月31日起K2系列新用户限制及12月底计划下线提示。火山三入口均为JavaScript空壳，百炼关联公告完整退役ID与其他厂商完整独立退役范围未全部核实，不声称目录完整。没有真实模型或付费调用。原始读取结果见本地artifacts/discussion-20261025/default-ai-20261026。


1.5.11讨论灵活字数/原帖图片候选于2026-10-26重新打开全部10家40项sources，并定向26项ID/推理/退役资料；保留68ID及参数。OpenAI图像输入资料复核支持多张PNG输入，脚本复用已有视觉请求格式，没有新增协议或权限。Kimi思考页本次可读，火山三页为JavaScript空壳，百炼关联完整退役清单与部分厂商完整独立退役范围仍未核实，不声称目录完整或账号可用。原始证据在本地artifacts/discussion-flexible-20261026/flexOfficial*.json及flexFind.json；未调用付费模型。

## 1.5.13 本轮复核（2026-10-26）
重新打开登记的10家服务商40个官方入口，并对ID、推理参数、更新与下线记录做28项定向查找；保留68个ID。火山模型列表/思考页为JS空壳，更新公告超时；百炼为目录入口，完整关联退役清单及各账号地域权限未穷尽。未调用鉴权模型列表或付费推理，不承诺目录完整性。原始证据在本轮artifacts/model-open与model-find，结构检查不代替实调。



2026-10-27 本地1.5.14核对：本次只改变讨论页状态显示，无模型调用协议或目录ID迁移；按根目录更新规则重开全部40官方入口，实际读取与未核范围见候选验收报告。未以结构检查替代联网核查，未调用付费模型。
