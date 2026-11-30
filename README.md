# 超星学习通 · 学习助手

> **目前脚本最新版本为 1.8.13，请已安装脚本的用户尽快更新。** 旧版若无法检查更新，请从 [GitHub 最新发行](https://github.com/IrisBud/xuexitong-ai-assistant/releases/latest) 覆盖原脚本并保留设置。安装后刷新学习页。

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
<!-- 功能核对版本：1.8.13 -->

- **课程学习：** 视频、音频、PDF / Word 和专题阅读，支持静音与倍速。小节已打勾或同页有独立任务点时，确认无任务点的音视频可免播，仍逐部分核对必修内容和检测题。
- **章节测验与作业（作业为测试版）：** 支持已适配题型的答案预览、填写、暂存和提交，作业支持 UEditor 编程题、原生 C/C++ 代码块、已适配的文字阅读理解单选题及图片选项。
- **章节与课程讨论：** 章节讨论可设置回复字数。课程讨论支持回复话题、发布课程问题和学习收获。
- **考试辅助（测试版）：** 支持整卷预览、参考资料导入和逐题复核，可调整复查确定度阈值。使用范围见[考试教程](https://irisbud.github.io/xuexitong-ai-assistant/guides/answers.html#exam)。
- **课程安排：** 支持章节搜索、跳过记录、集中补做和多门课程队列。只学本课，无需先建队列。
- **模型与外观：** 文字、图片接口可分开配置，支持主流服务商、自定义接口、本地 Codex 和 WorkBuddy / CodeBuddy。可切换彩虹等面板主题。

![学习助手：打开一节课，开始学习](docs/readme/guide-cover.svg)

<a id="开始前记住这几件事"></a>
<a id="建议将课程页保持在前台"></a>

## 使用时留意

- **课程页保持在前台，电脑不要休眠。** 后台不能保证稳定运行。[窗口怎么摆](https://irisbud.github.io/xuexitong-ai-assistant/guides/appearance.html#window)
- **只启用一份控制同一课程的脚本。** 旧测试版和同类脚本先停用。
- **脚本免费，AI 调用费用自理。** 测试也可能计费，题目会发给你配置的接口；Key 和本地连接码不要发给别人。
- **任务点变绿不等于满分。** 预览不会填写或提交；答案请复核，正式考试和未适配题型需要自己处理。

[全部教程](https://irisbud.github.io/xuexitong-ai-assistant/) · [数据与使用范围](https://irisbud.github.io/xuexitong-ai-assistant/guides/privacy.html) · [验证记录](docs/VALIDATION.md)

## 最近更新

| 版本 | 变化 |
| --- | --- |
| 1.8.13 · 2026-11-30 | 修复同页无任务点音视频挡住必修任务的问题。逐项核对各自标记，等待必修任务结算后继续检查本节。播放器重新加载时等待恢复。 |
| 1.8.12 · 2026-11-29 | 当前小节已打勾且确认无任务点的音视频无需播放。仍逐一检查小节的各部分，按原流程处理检测与待完成任务。 |
| 1.8.11 · 2026-11-29 | 独立作业支持纯图片和图文混排选项。题干与各选项按原顺序送入图片接口。 |
| 1.8.10 · 2026-11-28 | 作业阅读理解的单选小题带上共享文章，填写后核对页面选项和作答字段。 |
| 1.8.9 · 2026-11-27 | 修复课程队列在总目录停住、AI 主题遮住更新图标的问题。新增备用更新源、彩虹主题和可调的考试复查确定度阈值，支持作者移到侧栏爱心入口。 |
| 1.8.8 · 2026-11-25 | 作业的 C/C++ 编程题使用原生代码块，自动分行、缩进并拦截明显错用语言的回复。 |
| 1.8.7 · 2026-11-24 | 独立作业支持 UEditor 编程题，保留代码换行、缩进和已有作答。 |
| 1.8.6 · 2026-11-21 | 修复考试多选漏选和确认一次只填一项的问题，区分答案待复查与保存待确认。 |
| 1.8.5 · 2026-11-21 | 修复考试选项已亮起却未保存的问题。逐题等待保存确认，结束后重新核对整卷。 |
| 1.8.4 · 2026-11-21 | 修复考试复查替换多选答案时无法写入的问题，确认失败会显示当前题号和未更新的选项。 |
| 1.8.3 · 2026-11-21 | 考试中断后接续已保存进度，首次待复查题由 AI 补充分析，可在面板内确认作答。 |
| 1.8.2 · 2026-11-21 | 多空富文本作业逐空作答；只跳过当前音视频或资料。并入考试整卷预览、选项回读修复和 AI 自评标注。 |
| 1.8.0 · 2026-11-20 | 新增考试测试版，支持资料导入及强相关加权、逐题理由与待复查标记、可选自动作答及交卷时间。包含课程讨论辅助和三类人工验证提醒。 |
| 1.7.15 · 2026-11-20（本地候选） | 滑块、图片验证码和人脸验证共用整板变色和人工处理提示。验证结束后需手动继续。 |
| 1.7.14 · 2026-11-20（本地候选） | 增加课程讨论列表、已回复标记、共享字数设置，以及发布课程问题和学习收获。 |
| 1.7.13 · 2026-10-31 | 新增精确学校来源配置、HTTP 的 UUID/摘要能力后备和跨域阅读器握手；保留窗口、来源、任务和停止检查。学校域名批准与油猴用户匹配分别设置。 |
| 1.7.12 · 2026-10-31 | 课程队列跟随主面板 14 套主题，采用选课、队列、设置分区；保留勾选、顺序、设置与 Issue #8 接续修复。 |
| 1.7.11 · 2026-10-31 | 新增独立只读采集器、使用说明及回复草稿，便于反馈未知题型；不宣称 Issue #10 已修复，主助手不自动运行采集器。 |
| 1.7.10 · 2026-10-31 | 读取任务图标外层的明确完成状态；播放结束或子播放器消息不再代替当前必需视频的平台任务点确认。 |
| 1.7.9 · 2026-10-31 | 修复独立课程列表勾选、空列表入口和队列状态提示；原生下一节失效时至多通过同课目录接续一次。已上线的精简 README、使用手册和专业标题保持。 |
| 1.7.8 · 2026-10-31 | 收录脚本猫兼容边界、脚本站介绍和 GitHub 下载反馈入口；沿用默认油猴安装，不宣称脚本猫已实装验收。 |
| 1.7.7 · 2026-10-29 | 新增 WorkBuddy / CodeBuddy 本地连接与教程入口 |
| 1.7.6 · 2026-10-29 | 修复部分作业多选题的选项结构识别 |
| 1.7.5 · 2026-10-28 | 等待慢加载播放器，切章时清理旧播放器状态 |

[最新正式版](https://github.com/IrisBud/xuexitong-ai-assistant/releases/latest) · [完整更新记录](CHANGELOG.md) · [历史版本](docs/HISTORY.md) · [安装后怎么更新](https://irisbud.github.io/xuexitong-ai-assistant/guides/start.html#update)

## 反馈与贡献

[反馈问题或建议](https://github.com/IrisBud/xuexitong-ai-assistant/issues/new/choose)时，写清版本、卡在哪一步和面板提示；截图先遮掉账号、Key、连接码及完整课程地址。想提代码或补教程，欢迎看 [贡献说明](CONTRIBUTING.md)。

字体解析、jQuery、html2canvas 的许可及角色素材来源见 [NOTICE.md](NOTICE.md)。角色原设计作者为 [ZipZipPipe](https://space.bilibili.com/4168597)，不代表模型服务商官方形象。
