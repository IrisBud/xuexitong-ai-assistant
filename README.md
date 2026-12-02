# 超星学习通 · 学习助手

> **目前脚本最新版本为 1.8.17，请已安装脚本的用户尽快更新。** 旧版若无法检查更新，请从 [GitHub 最新发行](https://github.com/IrisBud/xuexitong-ai-assistant/releases/latest) 覆盖原脚本并保留设置。安装后刷新学习页。

用着顺手，欢迎点个 [Star⭐](https://github.com/IrisBud/xuexitong-ai-assistant/stargazers)~ 也可以 [![支持作者](docs/support-badge.svg)](docs/SUPPORT.md)

[![最新版本](docs/readme/version.svg)](https://github.com/IrisBud/xuexitong-ai-assistant/releases/latest)
[![Tampermonkey](https://img.shields.io/badge/Tampermonkey-油猴脚本-267356?style=flat-square)](https://www.tampermonkey.net/)
[![GitHub Stars](docs/readme/star-count.svg)](https://github.com/IrisBud/xuexitong-ai-assistant/stargazers)

[![一键安装 / 更新脚本](docs/readme/install.svg)](https://raw.githubusercontent.com/IrisBud/xuexitong-ai-assistant/main/dist/xuexitong-ai-assistant.user.js)
[![打开使用手册](docs/readme/manual.svg)](https://irisbud.github.io/xuexitong-ai-assistant/)

<a id="三步跑起来"></a>
<a id="安装学习助手"></a>
<a id="第一次使用从哪里打开学习助手"></a>

<a id="先跑起来"></a>

## 安装步骤/使用教程

1. **装油猴。** 在 Chrome、Edge 等电脑浏览器安装 [Tampermonkey](https://www.tampermonkey.net/)，到扩展详情开启“允许用户脚本”。[看权限设置图](docs/getting-started/tampermonkey-permissions.png)
2. **装脚本。** 点上面的“一键安装 / 更新脚本”，在油猴确认页点安装或更新。装好后刷新学习通页面。
3. **打开具体小节。** 进入课程 → 章节 → 点击“1.1”“1.2”这样的小节名称，右下角出现“学习助手”。课程首页和目录页没有学习面板。

<a id="配置-ai"></a>
<a id="模型配置"></a>

只看视频、读资料，选“不接入 AI”，直接点“开始自动”。需要辅助答题，先到“接口”区保存自己的[模型配置](https://irisbud.github.io/xuexitong-ai-assistant/guides/ai.html)，点“测试 AI”，通过后再开始。

<details>
<summary>安装按钮打不开，或只显示一整页代码？</summary>

下载 [源码 ZIP](https://github.com/IrisBud/xuexitong-ai-assistant/archive/refs/heads/main.zip) 并解压，用记事本打开 `dist/xuexitong-ai-assistant.user.js`，复制全部代码，粘到油猴编辑器后保存。更新时覆盖原脚本，保留已有设置。源码 ZIP 不能作为油猴备份包导入。

[完整安装步骤](https://irisbud.github.io/xuexitong-ai-assistant/guides/start.html)

</details>

<a id="能干什么"></a>

<a id="能做哪些事"></a>

## 功能
<!-- 功能核对版本：1.8.17 -->

遇到未适配的章节、作业或考试题目，可从面板生成结构报告并反馈。 [看反馈步骤](https://irisbud.github.io/xuexitong-ai-assistant/guides/troubleshooting.html#question-feedback)

- **课程学习：** 视频、音频、PDF / Word 和专题阅读，支持静音与倍速。小节已打勾或同页有独立任务点时，确认无任务点的音视频可免播，仍逐部分核对必修内容和检测题。
- **章节测验与作业（作业为测试版）：** 支持已适配题型的答案预览、填写、暂存和提交，作业支持 UEditor 编程题、原生 C/C++ 代码块、已适配的文字阅读理解单选题及图片选项。
- **章节与课程讨论：** 章节讨论可设置回复字数。课程讨论支持回复话题、发布课程问题和学习收获。
- **考试辅助（测试版）：** 支持开始前导入参考资料、整卷预览和逐题复核，可调整复查确定度阈值。使用范围见[考试教程](https://irisbud.github.io/xuexitong-ai-assistant/guides/answers.html#exam)。
- **课程安排：** 支持章节搜索、跳过记录、集中补做和多门课程队列。只学本课，无需先建队列。
- **模型与外观：** 文字、图片接口可分开配置，支持主流服务商、自定义接口、本地 Codex 和 WorkBuddy / CodeBuddy。可切换彩虹等面板主题。

![学习助手：打开一节课，开始学习](docs/readme/guide-cover.svg)

<a id="开始前记住这几件事"></a>
<a id="建议将课程页保持在前台"></a>

## 最近更新

| 版本 | 变化 |
| --- | --- |
| 1.8.17 · 2026-12-03 | **1.8.17：[考试]开始前可导入参考资料**<br>逐题页和整卷预览页都能先导入资料，再开始考试辅助。 |
| 1.8.16 · 2026-12-02 | **1.8.16：[课程]修复队列卡在「章节」目录**<br>进入章节目录后，能从独立加载的列表打开还有任务点的小节。 |
| 1.8.15 · 2026-12-01 | **1.8.15：[课程]修复队列卡在「任务」页**<br>开始课程队列后自动切到「章节」，优先打开有待办任务点的小节。更新说明先显示摘要，再列详情。 |
| 1.8.14 · 2026-12-01 | **1.8.14：[更新]题目反馈与首次启动检查**<br>遇到未适配题目可从面板直接采集并反馈。每次打开学习页后首次点开始时检查更新。历版更新日志也改写了。 |
| 1.8.13 · 2026-11-30 | **1.8.13：[章节]同页优先播放必修音视频**<br>同页选看的音视频可跳过，助手继续播放有任务点的内容。播放器重新加载时会等它准备好。 |
| 1.8.12 · 2026-11-29 | **1.8.12：[章节]跳过已完成小节的选看内容**<br>打过勾的小节里，确认属于选看的音视频可跳过播放，助手继续查看其余内容。 |
| 1.8.11 · 2026-11-29 | **1.8.11：[作业]支持图片选项**<br>独立作业支持纯图片选项和图文混排选项。 |
| 1.8.10 · 2026-11-28 | **1.8.10：[作业]阅读理解题型更新**<br>作业支持文字阅读理解里的单选小题。每道小题都会结合整篇文章作答。 |
| 1.8.9 · 2026-11-27 | **1.8.9：[考试]可调复查门槛**<br>考试可调整复查门槛。新增彩虹主题和备用更新来源，修复课程队列卡在总目录及更新图标被挡住的问题。 |
| 1.8.8 · 2026-11-25 | **1.8.8：[作业]C/C++ 原生代码块**<br>作业中的 C/C++ 编程题使用平台代码块，代码会分行和缩进。 |
| 1.8.7 · 2026-11-24 | **1.8.7：[作业]支持编程题**<br>作业开始支持编程题，保留代码排版和已有作答。 |
| 1.8.6 · 2026-11-21 | **1.8.6：[考试]多选整题暂存**<br>考试多选先选完整组再保存，面板分开显示答案复查和保存待确认。 |
| 1.8.5 · 2026-11-21 | **1.8.5：[考试]逐题确认保存**<br>考试逐题等学习通确认保存。整卷写完再核对一次，修复选项亮起却漏存的问题。 |
| 1.8.4 · 2026-11-21 | **1.8.4：[考试]修复多选复查**<br>修复考试复查时多选答案改不全的问题，面板会指出未更新的选项。 |
| 1.8.3 · 2026-11-21 | **1.8.3：[考试]续做与答案复查**<br>考试中断后可接着做。待复查题会补充理由，也可在面板定位并确认作答。 |
| 1.8.2 · 2026-11-21 | **1.8.2：[作业]多空题逐空填写**<br>作业多空题可以逐空填写。自动学习可跳过当前音视频或资料。考试可以从逐题页进入整卷预览，并显示 AI 自评确定度。 |
| 1.8.0 · 2026-11-20 | **1.8.0：[考试]新增考试辅助测试版**<br>新增考试和课程讨论辅助。考试可导入资料、核对逐题理由、设置答题和交卷方式。遇到人工验证时，面板会变色提醒。 |
| 1.7.15 · 2026-11-20（本地候选） | **1.7.15：[面板]人工验证提醒**<br>遇到滑块、图片验证码或人脸验证时，面板变色提示接手。完成验证后手动继续。 |
| 1.7.14 · 2026-11-20（本地候选） | **1.7.14：[讨论]课程侧栏话题辅助**<br>课程讨论可查看哪些话题已回复，也可回复、发问题或写学习收获。 |
| 1.7.13 · 2026-10-31 | **1.7.13：[兼容]学校域名与 HTTP 支持**<br>支持配置学校自己的学习通域名，修复 HTTP 初始化和跨域阅读器问题。 |
| 1.7.12 · 2026-10-31 | **1.7.12：[课程]队列面板与主题**<br>课程队列沿用主面板的 14 套主题，选课、排序和设置各有区域。 |
| 1.7.11 · 2026-10-31 | **1.7.11：[反馈]独立题型采集器**<br>提供独立采集器和教程，方便反馈未识别的题型。 |
| 1.7.10 · 2026-10-31 | **1.7.10：[章节]视频任务点确认**<br>视频播完后等学习通确认对应任务点，再处理下一项。 |
| 1.7.9 · 2026-10-31 | **1.7.9：[课程]修复选课与切节**<br>修复选课列表和队列状态。原生下一节打不开时，从本课程目录再试一次。 |
| 1.7.8 · 2026-10-31 | **1.7.8：[安装]脚本猫兼容说明**<br>新增脚本猫兼容说明、脚本站介绍及 GitHub 下载反馈入口。 |
| 1.7.7 · 2026-10-29 | **1.7.7：[接口]WorkBuddy 本地连接**<br>新增 WorkBuddy / CodeBuddy 本地连接和教程。 |
| 1.7.6 · 2026-10-29 | **1.7.6：[作业]修复多选题识别**<br>修复部分作业多选题被当成未知题型的问题。 |
| 1.7.5 · 2026-10-28 | **1.7.5：[章节]等待慢加载播放器**<br>慢加载的播放器会等准备好，切换小节后重新检查播放器。 |

[最新正式版](https://github.com/IrisBud/xuexitong-ai-assistant/releases/latest) · [完整更新记录](CHANGELOG.md) · [历史版本](docs/HISTORY.md) · [安装后怎么更新](https://irisbud.github.io/xuexitong-ai-assistant/guides/start.html#update)

## 反馈与贡献

[反馈问题或建议](https://github.com/IrisBud/xuexitong-ai-assistant/issues/new/choose)时，写清版本、卡在哪一步和面板提示；截图先遮掉账号、Key、连接码及完整课程地址。想提代码或补教程，欢迎看 [贡献说明](CONTRIBUTING.md)。

IrisBud 有权授权的原创代码和文档采用 [MIT 许可证](LICENSE)。上游代码、第三方依赖及角色素材的来源与许可范围见 [NOTICE.md](NOTICE.md)。角色原设计作者为 [ZipZipPipe](https://space.bilibili.com/4168597)。

## 使用时留意

- **请把课程页留在前台，保持电脑唤醒。** [窗口怎么摆](https://irisbud.github.io/xuexitong-ai-assistant/guides/appearance.html#window)
- **只启用一份控制同一课程的脚本。** 旧测试版和同类脚本先停用。
- **脚本免费，AI 调用费用自理。** 测试也可能计费，题目会发给你配置的接口；Key 和本地连接码不要发给别人。
- **答案建议可在「记录」复核。**

[全部教程](https://irisbud.github.io/xuexitong-ai-assistant/) · [数据与使用范围](https://irisbud.github.io/xuexitong-ai-assistant/guides/privacy.html) · [验证记录](docs/VALIDATION.md)

请按课程和考试规则使用。正式考试及未适配题目由你处理，保存、提交、任务点和成绩请到学习通核对。
