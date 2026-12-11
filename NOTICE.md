# 来源与许可

IrisBud 有权授权的原创代码和文档按 [MIT 许可证](LICENSE) 提供。混合文件和打包产物中的各部分按各自的来源及许可条款使用。下文列出上游代码、第三方依赖和素材的来源与适用范围。

本项目的视频控制代码基于 [chaolucky18/xuexitongScript](https://github.com/chaolucky18/xuexitongScript) 修改，另增加了页面适配、学习流程、AI 接口和界面。

2026-10-15 检查上游仓库页面和项目文件时，未发现 LICENSE 文件。2026-12-02 复查时，GitHub 仍未为该上游仓库识别许可证。项目保留上游归属。

**上游代码的再分发许可尚未确认。** 复用素材前请按条目核对再分发授权。公开上传或再分发衍生文件前，应确认上游允许的范围或取得授权。未确认许可范围前，应将源码用于本地审阅。目前仍在核对授权范围。

仓库提供的 AI 接口和界面代码不包含私人提示词、连接令牌或私人测试内容。仓库公开展示，第三方素材授权按下文逐项核对。

第三方库：

- jQuery 3.6.0：MIT，许可证见 `vendor/jquery.LICENSE.txt`。
- html2canvas 1.4.1：MIT，许可证见 `vendor/html2canvas.LICENSE`。
- PDF.js 6.5.438：Apache-2.0。考试面板仅在导入 PDF 时使用本地文字读取组件。固定来源和校验值见 `vendor/exam-pdf/manifest.json`，许可证见 `vendor/exam-pdf/LICENSE.txt`。

可选奶龙和奶蛙主题使用的角色图片另列于 [主题素材说明](assets/themes/README.md)，不属于项目代码许可范围。

1.1.0 的分流、批次、诊断和集中补做设计参考了 [zhu-hailin/chaoxing-ai-assistant](https://github.com/zhu-hailin/chaoxing-ai-assistant/tree/343ee48228f5109b2be7ccddc1449cc8e3842ebd)。审阅时未发现该仓库的项目级许可证，因此本项目独立实现这些设计，没有复制其业务源码。1.2.0 为修复替换字体分流，直接从独立上游引入固定版本的 MIT 字体解析依赖，未使用对方打包实现。该说明不改变上述既有上游代码的许可边界。

## 字体解析依赖（1.2.0）

1.5.15 的课程队列、待刷目录和可选页面隐藏参考了 [zhu-hailin/chaoxing-ai-assistant](https://github.com/zhu-hailin/chaoxing-ai-assistant/tree/9f27234cfe4b1e00ffa75cf0c29473402ad06ca5) 的交互组织，按本项目控制流程独立实现。当前参考提交包含 MIT 许可；这与前文旧提交的历史核查不是同一次状态。未复制其业务模块、安装按钮或截图，也未引入第二个参考项目的答题实现，不改变本项目整体的既有许可说明。

Typr.js、Typr.U.js 直接取自 Photopea 上游固定提交；JavaScript-MD5 取自 blueimp 2.19.0。源码字节与 SHA-256 均记录在 [依赖清单](vendor/font/manifest.json)，对应完整 MIT 许可证保留在同目录并嵌入构建。项目自写字体读取、校验与分流逻辑，不复制参考项目的业务实现。固定字形字典由 forestpolice.org 提供，运行时只读 JSON，不随仓库重分发，网络与缓存范围见[隐私说明](docs/SECURITY.md)。

作业的另一种文字阅读理解题组参考了 LuoyeAutumn 在 [zhu-hailin/chaoxing-ai-assistant PR #11](https://github.com/zhu-hailin/chaoxing-ai-assistant/pull/11) 公开的页面结构。适配沿用本项目的作业流程与测试夹具。

## AI 角色和品牌图标（1.3.0）

原角色设计作者为 B 站 UP 主 [ZipZipPipe](https://space.bilibili.com/4168597)。角色为参考其形象后生成的界面素材，来源、生成记录和适用说明见 [角色图鉴](docs/THEMES.md) 与 assets/personas。模型品牌图标来自 LobeHub/lobe-icons，MIT 完整许可见 assets/model-icons/LICENSE.txt，固定提交和文件哈希见 manifest.json。品牌和原角色的权利归各权利人。
# Issue #11 HTTP compatibility dependency

`vendor/noble-sha256.cjs` bundles the SHA-256 implementation from `@noble/hashes` 1.8.0 (MIT), maintained by Paul Miller. The original license is included in `vendor/noble-hashes-LICENSE.txt`. Source: https://github.com/paulmillr/noble-hashes/tree/1.8.0 . The library is bundled locally; it makes no runtime download or model requests. UUID generation uses the browser's native secure RNG, never the hash library's optional random helper.
