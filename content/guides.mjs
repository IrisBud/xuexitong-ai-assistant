export const guides = [
  {
    id: 'start', title: '安装与入门', kicker: '第一次使用',
    summary: '装好油猴和脚本，进入一条具体小节。只看视频、读文档，可以先不配 AI。',
    minutes: 4, keywords: ['安装', '脚本猫', 'ScriptCat', '油猴', 'Tampermonkey', '允许用户脚本', '面板', '更新', '开始自动'],
    sourceDocs: ['README.md', 'docs/INSTALL.md', 'docs/GUIDE.md', 'docs/UPDATES.md', 'docs/SCRIPTCAT.md', 'docs/SCHOOL_DOMAINS.md'],
    sections: [
      {id: 'tampermonkey', title: '先装油猴', html: `<p>在电脑浏览器安装 <a href="https://www.tampermonkey.net/">Tampermonkey（油猴）</a>。Chrome、Edge、Firefox 都可以按扩展商店的提示安装；本教程以电脑浏览器为主。</p><p>打开浏览器的扩展管理，找到油猴的详情页，确认<strong>允许用户脚本</strong>已开启。浏览器没有这个开关时，按油猴自己的提示检查权限。</p><figure><img src="../assets/tampermonkey-permissions.png" alt="油猴扩展详情页，框出允许用户脚本开关" loading="lazy"><figcaption>先检查扩展权限，再安装脚本。</figcaption></figure>`},
      {id: 'install', title: '安装学习助手', html: `<p>打开<a href="https://raw.githubusercontent.com/IrisBud/xuexitong-ai-assistant/main/dist/xuexitong-ai-assistant.user.js">脚本安装地址</a>。<strong>第一次下载时，如果看到油猴的英文页面「SCRIPT INSTALLATION」，请先别关闭，多等一会儿。等安装确认页弹出后，点击「安装」。</strong></p><p>更新脚本时，点击「更新」。如果只看到脚本代码，始终没有弹出确认页，请用下面的备用方法。</p><details><summary>安装按钮打不开：用 ZIP 覆盖安装</summary><ol><li>从<a href="https://github.com/IrisBud/xuexitong-ai-assistant/releases/latest">最新正式版</a>下载源码 ZIP 并解压。</li><li>用记事本打开 <code>dist/xuexitong-ai-assistant.user.js</code>，按 Ctrl+A、Ctrl+C 复制全部内容。</li><li>首次安装：油猴图标 → 添加新脚本 → 全选替换默认代码 → Ctrl+S 保存。已有脚本：进入原脚本编辑页，替换全部代码后保存。</li></ol><p>源码 ZIP 不是油猴备份包，不要用“导入备份”安装。更新时保留原脚本，避免丢掉设置。</p></details><p>使用脚本猫（ScriptCat）时，在扩展详情中开启「允许运行用户脚本」，再打开上方的安装地址并确认安装。若权限尚未生效，重启浏览器后再试。脚本猫使用播放器静音。</p><p>只启用一份控制同一课程的脚本。以前装过 BG、FACE、PREVIEW 等测试脚本的，先把它们停掉。</p>`},
      {id: 'where', title: '进入一条具体小节', html: `<ol><li>打开学习通，进入自己的课程。</li><li>点击“章节”，再点击“1.1”“1.2”这样的小节名称。</li><li>正文出现视频、文档或测验后，查看右下角的“学习助手”。安装前就打开的页面，需要刷新。</li></ol><p>课程首页和章节目录没有学习面板。大章旁的箭头只负责展开目录，要点击里面的小节名称。</p><figure><img src="../assets/chapter-directory.png" alt="章节目录中可点击的具体小节名称" loading="lazy"><figcaption>先点具体小节，进入正文。</figcaption></figure><figure><img src="../assets/chapter-study.png" alt="具体小节学习页及右下角学习助手的位置" loading="lazy"><figcaption>学习页的面板位置示例，图片中的版本仅作入口示意。</figcaption></figure>`},
      {id: 'no-ai', title: '只看视频、读文档', html: `<p>在面板选择<strong>不接入 AI</strong>，然后点<strong>开始自动</strong>。不用填 Key，也不会发送模型请求。</p><p>这个模式处理音视频和已识别的阅读任务。遇到需要答题的内容时，可以手动作答。已跳过的任务可在「记录」区查看，之后也可以配置 AI 再补做。</p><p>运行时让课程标签保持在前台，电脑不要休眠。具体规则见<a href="./media.html">音视频和阅读</a>。</p>`},
      {id: 'with-ai', title: '需要 AI 辅助答题', searchSummary: '第一次配 AI？跟着图把 DeepSeek Flash 接进学习助手。', html: `<ol><li>打开面板的“接口”区，选择接入 AI。</li><li>添加服务商、地址、模型和自己的 API Key，选择文字或图片用途，保存。</li><li>点“测试 AI”，确认对应用途通过，再点“开始自动”。</li></ol><p>文字题和图片题可以分别配置。不会填接口时，从<a href="./ai.html">接入 AI</a>开始；用电脑上的 Codex 时，打开<a href="./codex.html">本地 Codex 连接</a>；用 WorkBuddy 对应账号连接时，打开<a href="./workbuddy.html">WorkBuddy / CodeBuddy</a>。</p><p>测试也会调用模型，可能产生费用。实际答题时可逐题核对 AI 建议。</p>
        <details id="deepseek-flash">
          <summary>第一次配 AI？跟着图接入 DeepSeek Flash</summary>
          <p>平时只做些文字题，可以先选 DeepSeek Flash。它的输入、输出单价都比 Pro 低，按实际用量扣费。先拿 5 元试用，用完再充就行。能用多久取决于题量、题目长度和模型写了多少。只看视频或读资料时，可以直接用「不接入 AI」模式。<a href="https://api-docs.deepseek.com/zh-cn/quick_start/pricing/">查看 DeepSeek 官方价格</a></p>
          <h3>1. 打开 DeepSeek 开放平台</h3>
          <p>打开 <a href="https://www.deepseek.com/">DeepSeek 官网</a>，点首页的「API 开放平台」。还没登录的话，先用自己的账号登录。</p>
          <figure><img src="../assets/deepseek-home.png" alt="DeepSeek 官网首页用红框标出的 API 开放平台入口" loading="lazy"><figcaption>点红框里的「API 开放平台」。<a href="../assets/deepseek-home.png">查看官网截图大图</a></figcaption></figure>
          <figure><img src="../assets/deepseek-sign-in.png" alt="DeepSeek 开放平台登录页，可选手机号、密码或微信登录" loading="lazy"><figcaption>登录开放平台后再创建 Key。</figcaption></figure>
          <h3>2. 创建 API Key，当场复制</h3>
          <p>登录后，从左侧打开「API keys」，点右侧「创建 API key」。名字可以填「学习通专用」，方便以后认出来，再点「创建」。</p>
          <figure><img src="../assets/deepseek-api-keys.png" alt="左侧 API keys 和右侧创建 API key 已框出，列表仅显示一项示范名称" loading="lazy"><figcaption>打开「API keys」，再点「创建 API key」。<a href="../assets/deepseek-api-keys.png">查看密钥列表大图</a></figcaption></figure>
          <figure><img src="../assets/deepseek-key-create.png" alt="创建弹窗中填写了学习通专用，下面是创建按钮" loading="lazy"><figcaption>填个自己认得出的名字。</figcaption></figure>
          <aside class="deepseek-key-note" aria-label="保存 API Key"><p><strong>先复制整串 Key，再关弹窗。</strong> 完整 Key 只在这时显示。复制后可以直接粘进脚本。需要备份时，存到密码管理器或自己能访问的加密文档里。请勿发到聊天、截图或共享文档里。</p></aside>
          <figure><img src="../assets/deepseek-key-copy.png" alt="创建成功弹窗，密钥已遮住，右侧保留复制按钮" loading="lazy"><figcaption>点「复制」即可拿到你自己的完整 Key。</figcaption></figure>
          <h3>3. 余额不足时，先充一小笔</h3>
          <p>点左侧「用量信息」，再点「去充值」。如果页面允许，第一次充 5 元就可以开始试用。充值金额以页面可选项为准。用过几次后，回来这里看看余额和消耗，再决定要不要补充。</p>
          <figure><img src="../assets/deepseek-top-up.png" alt="用量信息页标出左侧菜单和去充值按钮，余额与累计消费已遮盖" loading="lazy"><figcaption>从「用量信息」进入充值。<a href="../assets/deepseek-top-up.png">查看充值入口大图</a></figcaption></figure>
          <h3>4. 把 DeepSeek Flash 接进脚本</h3>
          <ol>
            <li>回到学习通，打开一个具体小节。在学习助手的「接口」区选「接入 AI（自动答题）」，展开「添加 / 编辑接口」。</li>
            <li>服务商选 <strong>DeepSeek</strong>，接口协议用 <strong>OpenAI Chat Completions</strong>，Base URL 保留脚本预填的 <code>https://api.deepseek.com/v1</code>。模型选 <code>deepseek-flash</code>。下拉框里找不到时，选手动填写，再填同一个模型 ID。</li>
            <li>把刚复制的 Key 粘进「API Key / 本地连接码」，在「这个接口用于」选「文字题＋图片题」，点「保存设置」。推理、最大输出等先用默认设置。</li>
            <li>点面板上方的「测试 AI」。脚本会分别测文字和图片，确认两项都通过后，再点「开始自动」。</li>
          </ol>
          <figure><img src="../assets/deepseek-script-settings.png" alt="学习助手已选 DeepSeek Flash，用途为文字题＋图片题，Key 输入框留空" loading="lazy"><figcaption>用途选「文字题＋图片题」。Key 输入框留给你粘贴自己的密钥。<a href="../assets/deepseek-script-settings.png">查看脚本设置大图</a></figcaption></figure>
          <p>如果提示 401，回到开放平台核对 Key，重新复制时留意有没有多余空格。如果提示 402，先检查余额。<a href="https://api-docs.deepseek.com/zh-cn/quick_start/error_codes/">DeepSeek 官方错误码说明</a></p>
        </details>`},
      {id: 'school-domains', title: '学校域名设置', searchSummary: '学校自有域名需要在脚本里批准来源，并在油猴里添加用户匹配。', html: `<p>学校自有域名上的课程页不显示面板时，先覆盖安装最新版，只启用一份脚本，然后分别设置：</p><ol><li>在能运行脚本的学习通页面停止自动运行。打开油猴菜单中的「学校域名设置」，每行填写一个实际来源，例如 <code>https://mooc1.school.example</code>。只填协议和主机。HTTP、HTTPS 和不同子域名分别设置。</li><li>进入油猴管理面板，打开本脚本「设置 → 包含/排除 → 用户匹配」，增加例如 <code>https://mooc1.school.example/*</code> 的对应规则，保留原始匹配项。</li><li>保存并刷新相关页面。若已知题目或文档实际使用另一个学校来源，也要分别批准和匹配。核对面板后再手动开始。</li></ol><p>示例里的主机要换成学校实际使用的主机。请勿复制带个人参数的完整课程地址。HTTP 兼容保留原站点的传输属性。使用本地 Codex 或 WorkBuddy 桥接时，还要按页末仓库说明单独配置桥接允许的学校来源。</p>`},
      {id: 'update', title: '以后怎么更新', html: `<p>从旧仓库装过脚本的用户，请用上面的新安装地址覆盖原脚本，保留原脚本及设置。</p><p>在个人空间的「课程队列」面板，点「收起」左边的循环箭头即可检查更新。打开「设置 → 脚本更新」可调整自动检查条件，选项与学习页的「更多 → 脚本更新」同步。</p><p>在学习页，点学习助手右上角的更新图标，或在油猴管理面板里对本脚本执行“检查更新”。最终仍要在油猴确认页点“更新”，再刷新学习页核对版本。</p><p>中转页可能需要等待一分钟左右，网络慢时更久；出现确认页前不要急着关闭。数分钟仍没有反应，再按上面的 ZIP 方法覆盖原脚本。</p><p>面板先检查 GitHub Raw，失败时改用手册备用来源。每次打开个人空间或学习页后，第一次点开始按钮会在后台检查一次。定时检查仍可选仅 WLAN、联网时或关闭。发现新版时，面板顶部会显示提醒。旧版两个入口都报错时，可从<a href="https://github.com/IrisBud/xuexitong-ai-assistant/releases/latest">GitHub 最新发行</a>打开脚本附件，覆盖原脚本。历版变化见<a href="https://github.com/IrisBud/xuexitong-ai-assistant/blob/main/CHANGELOG.md">更新日志</a>。油猴更新方法见<a href="https://github.com/IrisBud/xuexitong-ai-assistant/blob/main/docs/UPDATES.md">仓库文档</a>。</p>`}
    ]
  },
  {
    id: 'media', title: '音视频与资料阅读', kicker: '课程学习',
    summary: '看懂倍速、90% 选项和阅读计时。播完以后，还要等平台确认任务点。',
    minutes: 5, keywords: ['视频', '音频', 'PDF', 'Word', '专题', '倍速', '90%', '任务点', '夜间', '前台', '静音'],
    sourceDocs: ['README.md', 'docs/GUIDE.md', 'docs/FEATURES.md', 'docs/ISSUE_7_TASKPOINT.md', 'src/rate-notice.js', 'src/workflow.js', 'src/homework-runtime.js', 'src/course-hub.js'],
    sections: [
      {id: 'foreground', title: '课程页保持前台', html: `<p>浏览器可能限制后台标签页的运行速度，导致弹题处理或章节切换延迟。请选中课程标签页，保持窗口可见，避免电脑锁屏或休眠。切回课程时，先查看面板提示和页面结果。</p><p>边学习边处理其他事情时，可以参考<a href="./appearance.html#window">独立窗口摆放</a>。</p>`},
      {id: 'playback', title: '音视频按顺序处理', html: `<p>脚本逐段核对播放器自己的任务标记。同页混有选看音视频与必修内容，或目录已打勾时，确认无任务点的音视频可免播。必修音视频按顺序处理，等待平台确认当前任务点完成，再检查本小节其余部分，包括学习检测。音视频不需要配置 AI；视频中途弹出的题目需要 AI 才能自动作答。</p><p>静音和倍速在“学习”区设置。音频按完整播放处理，视频可以选择播放至 90% 或 100%，默认是 100%。</p><p>在已适配的微课里，每页音频全部播完后，助手会点平台的“下一页”。最后一页播完后，等平台确认这个任务点，再继续本节的其他任务。</p><figure><img src="../assets/panel-study.png" alt="学习区的倍速、静音、视频进度和夜间选项" loading="lazy"><figcaption>在「学习」区设置播放速度、静音和视频播放进度。</figcaption></figure>`},
      {id: 'speed', title: '倍速能改变什么', html: `<p>可选 1×、1.1×、1.2×、1.25×、1.5×、1.75×、2×、4×、8×、16×。选择非 1× 时会先显示友情提示，确认后才采用所选速度。</p><p>部分课程会核对实际累计观看时间。视频更快播完，任务点仍可能没有完成，之后还要等待或重播。不要用进度条代替平台的学习记录。</p><aside><p><strong>播放器本身开放倍速、课程也允许使用的视频：可以</strong>按课程要求正常选择倍速。</p></aside><p>播放器原本限制倍速时，建议保持 1×。强制倍速尝试调整播放速度。实际学习时间请看平台记录。</p>`},
      {id: 'completion', title: '视频任务点：90% 也要等待确认', searchSummary: '播完后检查当前视频的平台任务点，了解等待和重播。', html: `<p>选择视频 90% 后，脚本会多留一点进度余量，并核对对应的平台任务点；未确认完成时继续播放。这个选项不适用于音频。</p><p>如果视频播完后任务点仍未变绿，助手会等待平台更新，必要时尝试重播。仍未完成的任务会列在「记录」区的「跳过记录」中，方便集中补做。</p><p>一节里有多个任务时，要分别核对。文档、测验与其他视频各有自己的完成状态。</p><p>判断当前视频是否已完成时，脚本以该视频自己的任务点为准。平台明确显示未完成时，即使播放器报播放结束或页面残留完成样式，也会等待或留下待复核记录。</p>`},
      {id: 'reading', title: '普通文档和专题阅读', html: `<p>PDF、Word 预览采用文档流程：默认停留 30 秒，并滚动到可识别的阅读器底部。跨域、未加载或陌生阅读器可能无法完成，需要查看面板提示。</p><p>“去阅读”打开的专题采用另一套计时：逐项进入目录，每项累计前台、有焦点的 90 秒。切走后不累计有效停留，读完再回到原课程处理剩余内容。</p><p>完成文档和专题操作后，请核对学习通上的任务点。专题打开的新标签也需要启用同一份脚本。</p>`},
      {id: 'rest', title: '夜间休息和定时休息', html: `<p>默认启用北京时间 23:00—次日 07:00 的夜间休息，可在“学习”区取消。普通章节自动运行进入夜休时，面板可能显示“07:00 后自动继续”；夜间点击开始，也会显示预约提示。请以面板当前提示确认是否有预约。</p><p>手动停止或预览答案会取消自动继续。讨论任务和独立作业会在夜间休息时停止。休息结束后，需要手动点击开始按钮继续。出现验证码时也要人工处理后再开始。</p><p>“页面与学习设置”里的<strong>定时休息</strong>是另一项功能，默认关闭；开启后每轮暂停，休息结束需要手动继续。</p>`}
    ]
  },
  {
    id: 'answers', title: '测验、作业、讨论与考试', kicker: 'AI 辅助',
    summary: '先分清预览、填写、保存和提交。含简答题的测验与独立作业，各有自己的设置。',
    minutes: 6, keywords: ['答题', '单选', '多选', '判断', '填空', '简答', '作业', '考试', '整卷预览', 'AI 自评', '讨论', '预览', '暂存', '待批阅', '复查'],
    sourceDocs: ['README.md', 'docs/HOMEWORK.md', 'docs/GUIDE.md', 'src/homework-runtime.js', 'src/core.cjs'],
    sections: [
      {id: 'preview', title: '先看答案，不动页面填写', html: `<p>点<strong>预览 AI 答案</strong>，答案和解析会出现在“记录”区。预览不填写、不保存、不提交；预览期间自动运行会停止。想取消等待，点“停止”或关闭预览。</p><p>预览也可能调用模型并产生费用。看完建议后，可选择手动填写或回到作答入口。</p><figure><img src="../assets/panel-records.png" alt="记录区中的答案预览和待复核记录" loading="lazy"><figcaption>在「记录」区查看 AI 给出的答案和解析。</figcaption></figure>`},
      {id: 'chapter', title: '章节测验', html: `<p>当前支持已适配的单选、多选、判断、填空和简答结构。英文题按题目要求的语言回答，中文解析另放；翻译题按目标语言作答。</p><p>有图片、图表、公式图片或读不清的特殊字体时，需要可用的图片接口。文字题通常只发送文字。请在「接口」区为图片题选择支持图片识别的模型，并点「测试 AI」。</p><p>章节自动提交中，选择题若被模型标为低置信度或无法读清，脚本可能随机选择并标注“随机”；填空和简答不会据此随机编造文本。需要先核对时，请使用答案预览。</p><p>同章课前、课后等多份测验会分别处理。可展开其他测验查看各自状态。页面结构不支持或缺少有效答案时，需要查看记录并人工核对。</p>`},
      {id: 'essay-policy', title: '整份测验里有简答题', html: `<p>部分只有一个富文本答题框的主观题也按简答题处理。在“学习”区选择简答题策略：<strong>直接提交、暂时保存、直接跳过</strong>。首次使用默认暂时保存，已经保存过的明确选择会保留。</p><p>这个选择作用于整份含简答题的测验，包括其中的客观题。暂存只在核对本次保存成功提示后记为保存，不表示已提交或得分。</p><p>暂存成功的测验可在“暂时保存的测验”列表返回原章节和具体测验；返回不会自行续填或提交。直接跳过不会调用 AI 或填写该份测验。</p>`},
      {id: 'homework', title: '独立作业（测试版）', html: `<ol><li>从课程“作业”入口打开一份作业，并保持前台。</li><li>在面板顶部选择“作业”。</li><li>检查主观题开关和结束后的处理方式，再点“作答当前作业”。</li></ol><p>默认只处理客观题，保留主观题原有内容；作答后不额外点保存或提交。需要 AI 回答编程、计算、简答、论述等已适配主观题时，单独开启，并明确选择暂存或直接提交。</p><figure><img src="../assets/panel-homework.png" alt="作业模式中主观题处理及收尾方式设置" loading="lazy"><figcaption>在独立作业面板设置作答方式并复查答案。</figcaption></figure><p>“复查 AI 作答”重新调用接口，逐题与当前填写比较，只列差异，不替换原答。两轮答案吻合时会标为一致。需要时可继续人工核对。脚本只处理当前作业，不自动进入下一份。</p><p>编程题支持每题一个 UEditor 答案框。按题目指定语言生成代码，未指定时默认使用 C。C/C++ 题使用学习通原生 C/C++ 代码块，并把紧凑的语句分行、缩进。预览与填写使用同一排版，写入后核对代码块与作答字段。复查按源代码对比，程序功能相同但写法不同也可能显示不一致。</p><p>如果选项是公式图片，先配置并测试图片接口。脚本会截取整道题，把题干和按原顺序排列的选项一起交给图片接口。</p><p>已适配的文字阅读理解单选题会按小题发送共享文章。填写后核对页面选项与该小题的作答字段，任一小题未确认时暂停暂存和提交。含听力音频的题组仍需手动作答。</p><p>识别到多空富文本填空时，按页面空号逐项填写。已有人工作答会保留。空号、编辑器归属或保存值无法核对时，先人工检查。</p>`},
      {id: 'exam', title: '考试辅助（测试版）', searchSummary: '先导入参考资料，再开始考试辅助并复查 AI 理由。', html: `<ol><li>在平台打开试卷，先选择答题和交卷方式，默认由你填写和交卷。</li><li>在逐题作答页或整卷预览页打开「考试 → 知识文件」，点「导入参考资料」。等文件出现在列表里，再点「开始考试辅助」。从逐题页开始时，脚本会打开学习通的「整卷预览」，并带上同一答卷的资料。若资料未带到整卷预览，请在该页重新导入后再开始。</li><li>逐题核对建议和理由。每题右上角是 AI 对该题建议答案的自评确定度。题目可按确定度筛选，得分请在学习通查看。在「考试 → 答题与交卷」调整「复查确定度阈值（%）」，可填 0 到 100 的整数，默认 80%。低于阈值的题会标为待复查。更改后重新开始本卷，可用已有答案按新阈值判断。答案缺失、题图未读清、人工答案冲突和保存待确认仍需核对。</li><li>首次待复查时，AI 会补充逐项或简答理由。点「去复查」定位题目，选择答案或填写文本，再点「确认作答」。原生保存已确认后会清除标记。若运行状态提示某题未确认，请回到原生试卷核对对应选项。</li></ol><p>多选自动作答或点「确认作答」时，脚本会先填完整组，再保存整题一次。填写结束会重新核对整卷。面板将答案「待复查」和平台「保存待确认」分别显示。有未确认的题时会暂停自动交卷。若遇到未适配题目，可从面板<a href="./troubleshooting.html#question-feedback">生成结构报告</a>。</p><p>中断后，在同一答卷再点「开始考试辅助」可复用已保存的结果。使用本地 Codex 或 CodeBuddy 时，请同步更新桥接服务。</p><p>「只生成答案」可在整卷预览页使用，保留页面现有作答。「导出理由」可将逐题答案建议和理由保存为 TXT。只有在「考试 → 答题与交卷」中选择「AI 直接作答」后，才能启用自动交卷，启用前请核对最早交卷时间和所有题目。提交以学习通回执为准。</p><p>请在课程练习或明确允许使用 AI 的测验中使用考试辅助，并遵守学校及任课教师的相关规定。</p>`},
      {id: 'discussion', title: '章节讨论', searchSummary: '设置回复长度，发表后核对章节任务点。', html: `<p>讨论属于章节任务，没有单独的讨论模式入口。在“学习”区设置简短、详细或自定义长度；老师明确要求的字数优先，没有明确要求时，简短和详细模式按题意组织，最多 800 字。</p><p>脚本读取老师原帖及对应图片，不把同学回复、头像当成题目。原帖图片需要图片接口。已有人工草稿或真实附件会保护。</p><p>发表后会回课程核对任务点。发表结果不明、或刷新后仍未确认完成时，不反复发表同一条，保留待复核。停止、预览、夜休和验证码会取消讨论操作。</p>`},
      {id: 'course-discussion', title: '课程侧栏的讨论', searchSummary: '读取、回复课程话题，或发布课程问题和学习收获。', html: `<p>从课程侧栏打开「讨论」，展开「学习助手 · 课程讨论」，点「读取话题」。每次收录最多 50 条不同话题，有更多时可点「再读 50 条」，保留已勾选的话题，能确认自己回复过的会标记「已回复」。勾选要处理的话题，再点「回复选中话题」或「点赞选中话题」。已回复的话题也能点赞。回复设置与章节讨论共用，优先按话题要求的字数。</p><p>在「新建话题」中选择「课程问题」或「学习收获」，填写发布数量。多条内容会从不同角度生成，逐条确认后继续。发布后以平台回执为准。</p><p>在课程侧栏的「讨论」里，如果上次话题已经发布，「发布话题」却仍是灰色，请点「核对待确认发布」。助手会等「我发布的」列表加载，再核对完整标题。如果仍未匹配，请打开「我发布的」核对标题和内容。确认已发布后，回到「新建话题」，勾选确认并点击「解除发布限制」。这一步不会重发旧话题，也不会自动发布新话题。</p>`},
      {id: 'results', title: '提交后看平台结果', html: `<p>待批阅表示老师还没给出最终结果。脚本保留已提交内容，不擅自刷新、改答案或重交，再处理可以接续的内容。</p><p>平台给了可匹配的正确答案、并允许重做时，脚本可以按反馈重新处理；没有参考答案时，会按历史得分复核，避免重复提交同一组失败答案。次数仍由平台决定。</p><p>选词拖拽、连线、排序、作图和部分共享文章子题需要手动处理。考试交卷方式见<a href="#exam">考试辅助</a>。遇到不支持的页面，请先停止并<a href="./troubleshooting.html#feedback">提供脱敏反馈</a>，不需要为了采集问题重复提交。</p><p><strong>请分别查看平台的提交回执、任务点和成绩。</strong></p>`}
    ]
  },
  {
    id: 'courses', title: '课程与队列管理', kicker: '课程与队列',
    summary: '一门课从 1.1 接到 1.2，不需要先建队列。队列用来安排多门课程的顺序。',
    minutes: 4, keywords: ['课程', '队列', '勾选', '个人空间', '下一节', '章节', '搜索', '补做', '过期', '账号不匹配'],
    sourceDocs: ['README.md', 'docs/FEATURES.md', 'docs/PANEL_LAYOUT.md', 'docs/COURSE_QUEUE_ENTRY.md', 'src/course-hub.js', 'src/workflow.js'],
    sections: [
      {id: 'one-course', title: '只学当前这门课', html: `<p>打开一条具体小节，点<strong>开始自动</strong>。脚本按当前页面的任务和原生导航接续，不要求先设置多课程队列。</p><p>课程首页、目录页和具体小节是三个位置。学习面板在具体小节里；目录旁的黑体大章通常只是分组，不是可以开始学习的小节。</p><p>本课原生“下一节”缺失或未生效时，脚本会回查同课目录，至多尝试一次唯一可用的相邻小节。小节锁定或归属不明确时，请手动接续。如果已完成当前任务，却出现“平台未切换到下一节，请手动导航”，说明导航没有被确认。处理方法见<a href="./troubleshooting.html#next-chapter">不切下一节</a>。</p>`},
      {id: 'queue', title: '安排多门课程', html: `<ol><li>回到学习通<strong>个人空间</strong>，打开平台的“课程”栏目。</li><li>找到脚本自己的<strong>学习助手 · 课程队列</strong>浮窗。</li><li>在这个浮窗的课程列表里勾选，用“上移”“下移”调整顺序。</li><li>点<strong>开始所选课程</strong>，保持当前标签在前台。课程默认打开「任务」时，助手会切到「章节」，等目录加载后优先打开还有任务点的小节。目录页提示暂停时，可点击「继续队列」重试，或手动打开小节后在「课程 → 课程队列」点「继续队列」。</li></ol><p>要勾选的是助手浮窗里的课程。直接点击平台原生课程名称，通常会打开课程，不会自动把它加入队列。</p><p>浮窗列表为空时，可点“打开课程列表”进入平台已有入口。继续队列前，先确认曾经建过队列。浮窗分为选课、队列和设置，外观随主面板主题变化。</p>`},
      {id: 'scope', title: '队列为什么会暂停', html: `<p>队列绑定创建时的浏览器标签和当前账号，保存的有效期为 12 小时。更换账号、课程身份无法匹配、入口变化、过期、人工验证等情况会暂停，防止进入错误课程。</p><p>未建队列、账号不匹配、记录过期或损坏等情况各有提示。点“继续队列”后，脚本先等队列状态保存确认；等待期间主动停止，队列会保持停止。</p><p>进入下一门课前，脚本需要看到目录各小节明确的完成标记。未知、未加载或无法匹配的状态不会被当作课程已完成。主动跳过的课程仍需复核。</p>`},
      {id: 'find', title: '在本课找章节', html: `<p>进入学习面板的“课程”区，展开“待刷列表与章节目录”。可搜索名称、筛选未完成或待核对项，再通过平台原有章节入口定位。</p><figure><img src="../assets/panel-course.png" alt="课程区的章节搜索和待刷目录" loading="lazy"><figcaption>课程区布局示意。实际成绩请查看学习通成绩页。</figcaption></figure><p>手动点目录切章后，请核对当前页面，再点开始。自动运行时，可以点「跳过当前任务」，略过正在处理的音视频或资料，继续本章其余任务。跳过项列入「记录」，平台任务点保持原状态。要跳过整节，用「跳过当前章节」。</p>`},
      {id: 'review', title: '回头补做和反馈', html: `<p>“记录”区保存最近跳过的内容，也有集中补做入口。补做前会重新核对当前账号、课程和目录；提交结果不明或归属不符的记录不会直接重新提交。</p><p>暂存测验有独立列表。打开它只负责回到原位置，仍需要自己检查是否保存、是否提交。</p><p>队列有问题时，反馈脚本版本、个人空间课程列表是否正常显示、助手浮窗是否有复选框，以及报错前点了哪个按钮。截图先遮掉姓名、学号、完整课程地址和连接码，具体见<a href="./troubleshooting.html#feedback">反馈方法</a>。</p>`}
    ]
  },
  {
    id: 'ai', title: 'AI 接口配置', kicker: '模型与接口',
    summary: '服务商、地址、模型和 Key 要对应。文字题与图片题可以分别选接口。',
    minutes: 5, keywords: ['AI', 'API', 'Key', 'Base URL', '服务商', '模型', '图片', '文字', '接口', '401', '403', '404', '429', 'JSON'],
    sourceDocs: ['README.md', 'docs/PROVIDERS.md', 'docs/CUSTOM_API.md', 'docs/MODELS.md', 'src/theme.js', 'src/ai.js'],
    sections: [
      {id: 'choose', title: '先选连接方式', html: `<p>有服务商 API Key 的，使用本页的接口配置。已经登录本机 Codex CLI 的，读<a href="./codex.html">本地 Codex</a>；想使用 WorkBuddy 对应账号的 CodeBuddy CLI，读<a href="./workbuddy.html">WorkBuddy 连接</a>。</p><p>内置服务商包括 DeepSeek、Kimi、智谱、通义千问、豆包、小米 MiMo、硅基流动、OpenAI、Claude、Gemini。也可以填写自定义兼容接口。</p><p>模型权限、区域和价格会变化。具体地址、协议和模型目录见<a href="https://github.com/IrisBud/xuexitong-ai-assistant/blob/main/docs/PROVIDERS.md">服务商配置</a>和<a href="https://github.com/IrisBud/xuexitong-ai-assistant/blob/main/docs/MODELS.md">模型目录</a>，自己的控制台信息仍需核对。</p>`},
      {id: 'fields', title: '在接口区填这几项', html: `<ol><li>服务商：选实际提供 API 的平台。</li><li>Base URL：填平台给的基础地址。使用兼容接口时，不要再把 <code>/chat/completions</code> 粘到末尾；脚本会按协议补全路径。部分平台使用 <code>/api/v3</code> 等地址，不必一律改成 <code>/v1</code>。</li><li>协议：按平台支持的格式选择，OpenAI 兼容、Claude Messages、Gemini 等不能随意互换。</li><li>模型：从下拉框选，或选择“没有我要的模型，手动填写”，复制控制台的完整模型 ID。</li><li>API Key：使用该平台、该区域和套餐对应的 Key。</li><li>用途：先选文字题并保存，需要看图时再配置图片用途。</li></ol><p>局域网内的模型服务可填写私有 IP，例如 <code>http://192.168.1.50:11434/v1</code>。支持 10.x.x.x、172.16.x.x 至 172.31.x.x、192.168.x.x 和 IPv6 唯一本地地址（fc00::/7）。公网地址和非 localhost 域名请使用 HTTPS。HTTP 会明文传输密钥、题目和所选资料，仅在可信网络中使用。</p><figure><img src="../assets/panel-ai.png" alt="接口区中服务商、地址、模型和用途的填写位置" loading="lazy"><figcaption>接口区布局示意。图中为配置示例。</figcaption></figure>`},
      {id: 'roles', title: '文字和图片分别选', html: `<p>普通文字题走文字用途。题目真正含图片、图表、公式图片或无法还原的字体时，才进入图片流程。页面按钮上的装饰图标不会把文字题变成图片题。</p><p>一个接口可以同时负责两种用途，也可以给文字和图片各选一个。保存后，在“已保存接口”里用“用于文字”“用于图片”切换；每种用途当前只对应一个接口。</p><p>没有可用图片接口时，图片题无法可靠处理，可能留下待复核项；同页缺题时不会把不完整测验直接当成已完成。遇到图片准备失败，不要让文字模型猜图。</p>`},
      {id: 'test', title: '保存后测试', html: `<p>保存设置后，点<strong>测试 AI</strong>。脚本分别报告当前文字和图片用途的结果。图片会用随机数字图单独测试。</p><p>测试会实际调用模型，可能消耗 API 额度或账号积分。测试通过后即可开始使用。答题时，建议优先复查 AI 把握较低的题目。</p><p>不确定时先沿用模型默认推理设置，JSON 模式先不勾。确认接口能用以后，再按该模型的支持范围调整。请在服务商控制台查看账号可用型号。</p>`},
      {id: 'errors', title: '按错误码排查', html: `<table><thead><tr><th>提示</th><th>先检查</th></tr></thead><tbody><tr><td>401 / 403</td><td>Key 是否属于当前平台，账号是否有模型权限，区域或套餐是否匹配。</td></tr><tr><td>404</td><td>基础地址、模型 ID、区域或接入点。不要把文档网页地址当 API 地址。</td></tr><tr><td>400</td><td>协议和模型参数。可先关闭 JSON、推理参数，再手动测试。</td></tr><tr><td>429</td><td>控制台余额、额度与限流。按平台提示等待后再手动尝试。</td></tr><tr><td>返回网页或非 JSON</td><td>地址是否填成服务商首页，协议是否对应，模型是否按所需格式返回。</td></tr></tbody></table><p>反馈错误码和脱敏提示即可，不需要把 Key 发给维护者。第三方兼容接口和 Ollama 等配置见<a href="https://github.com/IrisBud/xuexitong-ai-assistant/blob/main/docs/CUSTOM_API.md">独立操作说明</a>。</p>`},
      {id: 'saved', title: '保存、切换和费用', html: `<p>最多保存 30 组接口。保存后 Key 输入框会清空，列表只显示遮挡后的 Key 和最近成功调用时间。配置保存在当前浏览器的油猴存储，不自动同步到其他浏览器。</p><p>更换地址、服务商或协议时，需要重新填写 Key，并会停止当前自动任务。确认新配置和用途、测试通过后再开始。</p><p>预览、复查、重做中的额外求答都可能增加用量。「停止」会结束本地等待。已处理的请求请查看服务商账单。数据如何发送，见<a href="./privacy.html">数据和使用范围</a>。</p>`}
    ]
  },
  {
    id: 'troubleshooting', title: '常见问题与故障排查', kicker: '问题排查',
    summary: '遇到问题时，先查看面板提示和运行记录，找到卡住的步骤。',
    minutes: 5, keywords: ['报错', '故障', '卡住', '不支持题型', '题目反馈', '未适配题目', '结构报告', '读取成绩', '验证码', '反馈', 'Issue', '下一节', '面板不显示'],
    sourceDocs: ['README.md', 'docs/GUIDE.md', 'docs/INSTALL.md', 'docs/HOMEWORK.md', 'docs/SECURITY.md', 'docs/ISSUE_10_COLLECTION.md', 'src/manual-verification.js', 'src/workflow.js'],
    sections: [
      {id: 'panel', title: '没有学习助手面板', html: `<ol><li>确认进的是具体小节正文，或已打开的独立作业，不是课程首页和目录。</li><li>在油猴里确认脚本已启用，浏览器允许用户脚本。</li><li>只保留一份控制这门课的脚本，然后刷新当前页面。</li><li>核对已安装版本。仅在电脑里下载了文件，还不算安装到油猴。</li></ol><p>完整入口步骤见<a href="./start.html#where">进入一条具体小节</a>。课程使用学校自有域名时，再检查<a href="./start.html#school-domains">学校域名设置</a>。</p>`},
      {id: 'next-chapter', title: '不切下一节', html: `<p>先保持课程标签在前台，查看当前视频是否有弹题、是否还显示“继续学习”，以及本节是否还有文档、测验等任务。各项完成状态可在本节逐项查看。</p><p>面板明确提示“平台未切换到下一节，请手动导航”时，先点<strong>停止</strong>，核对页面原生“下一节”和目录是否可用。手动打开下一小节后，再点「开始自动」。</p><p>本课切节不需要多课程队列。队列显示为空、过期或账号不符时，按<a href="./courses.html">课程与队列</a>区分处理。</p>`},
      {id: 'questions', title: '提示题型不支持', html: `<p>先记录题目显示的题型和完整提示，点停止。报告里可以补充选项、输入框或拖拽区域的样子。</p><p>面板出现提示时，优先<a href="#question-feedback">生成题目结构报告</a>。也可提供第一道失败题的脱敏截图或维护者指定的<a href="#structure-collection">只读结构采集</a>结果。题干、选项、编辑区、保存按钮和子页面关系，可能需要一起确认；不要只截错误提示。</p><p>不需要为了复现而重新提交、重做、休眠或切换到陌生题目。已经填过或提交过的内容先保留。</p>`},
      {"id":"question-feedback","title":"遇到未适配题目怎么反馈","searchSummary":"直接从学习助手复制或下载题目结构报告，提交到 GitHub。","html":"<p>在可作答的页面开始或预览时，如果发现未适配的题目，面板会显示「章节」「作业」或「考试」的反馈卡。点右上角的 × 可以关闭。</p><ol><li>留在答题页，点「反馈步骤与采集信息」，核对报告里的题目结构。点「复制报告」或「下载报告」。</li><li>点「打开 GitHub 反馈」。登录后，把报告贴到正文或拖入 TXT 文件。如有需要，可补上含完整题干、选项和作答区的截图。</li><li>点「Submit new issue」。以后可在同一个 Issue 查看回复。</li></ol><p>GitHub 反馈是公开的。报告提取控件结构，个人作答、课程链接和联系方式请留在本地。截图先遮住个人资料和作答。考试内容请按学校要求分享。</p>"},
      {id: 'structure-collection', title: '只读结构采集', searchSummary: '题型无法识别时，可为维护者提供脱敏的页面结构。', html: `<p>如果脱敏截图无法说明题型问题，可按仓库的<a href="https://github.com/IrisBud/xuexitong-ai-assistant/blob/main/tools/issue10/使用说明.txt">采集器使用说明</a>补充必要结构。采集器独立于主助手，需先停用主助手的自动操作、关闭预览，再手动临时启用。</p><p>采集只用于识别控件和页面结构。导出前检查脱敏预览，反馈只附必要内容。结束后停用或移除采集器。</p>`},
      {id: 'result', title: '一直显示读取成绩', html: `<p>先看平台是否正在判题、待批阅，或者当前仍停留在原答题页。实际分数请在学习通成绩页查看。</p><p>不要连续点提交或重做。结果不明时先停止，保留页面和已填写内容。反馈时说明平台有没有成功提示、成绩是否可见、是否曾手动刷新，以及脚本停在哪一句。</p><p>如果开发者工具显示 <code>Paused in debugger</code>，浏览器脚本可能被调试暂停。把这个状态单独说明，请同时记录当时的题型和页面状态。</p>`},
      {id: 'verification', title: '出现验证码或人工验证', html: `<p>学习通出现滑块、图片验证码或已识别的人脸验证时，面板会变成琥珀色并提示手动处理，折叠时也能看到提醒。脚本会暂停播放、导航、预览和模型请求。请在学习通原有窗口手动完成验证。</p><p>验证消失或刷新页面后，仍可能保持人工暂停。先确认验证完成，再手动点击开始；不要为了恢复运行反复触发验证码。</p><p>正式考试、监考和平台禁止继续的情况，交回平台原有流程处理。</p>`},
      {id: 'feedback', title: '反馈时给这些信息', html: `<ol><li>脚本版本、浏览器、油猴或其他脚本管理器版本。</li><li>预期做什么、实际停在哪一步；例如播放、读题、填写、保存、提交、等结果或切章。</li><li>面板完整提示，以及对应位置的一张脱敏截图。已有截图够用时，不必再重截。</li><li>涉及 AI 时给服务商、模型名和错误码；涉及页面结构时，再按维护者提供的只读采集方法补材料。</li></ol><p>可以从“记录”区手动导出脱敏诊断，再自行决定是否上传。它不包含题目原文，也不会自动发给维护者。</p><p>GitHub Issue 是公开的。发送前遮掉姓名、学号、Cookie、Key、本地连接码和带私人参数的完整课程地址。不要导出整份油猴存储给别人。</p><p><a href="https://github.com/IrisBud/xuexitong-ai-assistant/issues/new/choose">前往 GitHub 提交问题</a></p>`}
    ]
  },
  {
    id: 'codex', title: 'Codex 本地连接', kicker: '本地连接',
    summary: '在电脑上启动 Codex 连接服务，将 http://127.0.0.1:18763 和连接码填入学习助手。使用期间请保持服务窗口运行。',
    minutes: 6, keywords: ['Codex', 'CLI', '本地', '18763', 'bridge-token', '连接码', 'Node.js', 'ENOENT', 'PowerShell'],
    sourceDocs: ['docs/INSTALL.md', 'src/theme.js', 'src/ai.js', 'package.json'],
    sections: [
      {id: 'requirements', title: '先确认命令行版可用', html: `<p>需要 Node.js 20.11 或更高版本，以及已经登录的 Codex CLI。本地服务需要 Codex CLI。先在 PowerShell 运行下面的命令检查。</p><pre><code>node --version
npm --version
codex --version
codex login status</code></pre><p>前三条应显示版本，最后一条应显示登录状态。缺少环境时，先按<a href="https://nodejs.org/zh-cn/download">Node.js 官方下载</a>和<a href="https://learn.chatgpt.com/docs/codex/cli">Codex CLI 官方说明</a>完成安装登录。</p>`},
      {id: 'folder', title: '解压完整源码，进对文件夹', html: `<ol><li>下载并解压<a href="https://github.com/IrisBud/xuexitong-ai-assistant/releases/latest">最新正式版源码 ZIP</a>。</li><li>打开解压后的项目文件夹，能看见 <code>package.json</code>。</li><li>Windows 文件管理器地址栏输入 <code>powershell</code> 并回车，在这个文件夹打开终端。</li></ol><pre><code>Test-Path .\package.json</code></pre><p>看到 <code>True</code> 再继续。显示 <code>False</code> 或报 <code>ENOENT</code>，说明终端位置不对；回到已解压、含该文件的文件夹重开。不要直接在 ZIP 内运行。</p>`},
      {id: 'start-service', title: '启动并选模型', html: `<pre><code>npm run start:codex</code></pre><p>依次用方向键和回车选择模型、推理强度。首次需要读取本机 CLI 模型目录，稍等即可；不确定时选择模型默认强度。</p><p>正常启动后，会看到本地地址 <code>http://127.0.0.1:18763</code> 和连接码文件位置。窗口停在这里等待浏览器连接是正常的，保持打开，不用继续输入命令。这个服务按教程启动不需要先执行 <code>npm install</code>。</p><p>模型列表可能来自缓存，实际账号权限请在调用时核对。模型和强度以服务启动菜单为准，浏览器里其他 API 的模型下拉框、桌面聊天窗口的选项不会直接替本服务切换。</p>`},
      {id: 'panel', title: '填入面板并测试', html: `<ol><li>打开 <code>src/local/bridge-token.txt</code>，复制完整连接码。</li><li>学习助手“接口 → 添加 / 编辑接口”，选择本地 Codex。</li><li>地址填写 <code>http://127.0.0.1:18763</code>，Key 填连接码，先分配文字用途并保存。</li><li>点“测试 AI”。要处理图片，再分配图片用途并测试。</li></ol><p>文字和图片分别测试，图片测试失败时仍可使用已通过测试的文字接口。测试可能消耗模型额度。</p><p>连接码只用于这份本地服务，不要填写平台登录密码，也不要发给别人。</p>`},
      {id: 'next-time', title: '下次启动和常见报错', html: `<p>在原来含 <code>package.json</code> 的文件夹重新运行 <code>npm run start:codex</code>，确认菜单即可。地址和连接码没变时，面板保存的配置可以继续用。</p><table><thead><tr><th>现象</th><th>处理</th></tr></thead><tbody><tr><td>连接不上本机</td><td>先看服务窗口是否还开着，再核对端口。服务窗口可以最小化，课程浏览器仍需前台。</td></tr><tr><td>401 / 连接码无效</td><td>从当前服务文件夹的 bridge-token.txt 重新复制完整连接码。</td></tr><tr><td>npm.ps1 被系统策略阻止</td><td>用 <code>npm.cmd run start:codex</code>，不需要为此修改系统执行策略。</td></tr><tr><td>想换模型</td><td>服务窗口 Ctrl+C 停止，再运行启动命令，在菜单里重选。</td></tr></tbody></table><p>关闭服务窗口或按 Ctrl+C 会停止服务。停止会结束浏览器里的等待。已发生的用量请查看服务商账单。</p>`}
    ]
  },
  {
    id: 'workbuddy', title: 'WorkBuddy / CodeBuddy 连接', kicker: '本地连接',
    summary: '使用官方 CodeBuddy CLI，登录与 WorkBuddy 相同的站点和账号。积分能否使用，要查自己的用量明细。',
    minutes: 6, keywords: ['WorkBuddy', 'CodeBuddy', '积分', '18764', '官方CLI', 'codebuddy-token', '账号', '登录'],
    sourceDocs: ['docs/WORKBUDDY.md', 'README.md', 'package.json', 'src/codebuddy-runner.mjs'],
    sections: [
      {id: 'requirements', title: '准备完整源码和 Node.js', html: `<p>只安装油猴脚本还不够：先下载并解压<a href="https://github.com/IrisBud/xuexitong-ai-assistant/releases/latest">完整源码 ZIP</a>，进入含 <code>package.json</code> 的文件夹，再打开终端。</p><p>需要 Node.js 20.11 或更高版本。Windows、macOS、Linux 都按各自终端运行；下面命令在项目目录执行。</p><pre><code>node --version
npm --version</code></pre>`},
      {id: 'install-cli', title: '安装官方 CLI', html: `<pre><code>npm install --prefix ./src/local/codebuddy --cache ./src/local/npm-cache --no-audit --no-fund @tencent-ai/codebuddy-code@2.177.1</code></pre><p>这条命令把 CLI 和缓存放在项目私有目录。首次安装的依赖较大，失败时保留终端错误，不要从别人处导入登录文件或账号凭据。</p><p>已经安装官方 CLI 的用户，也可以沿用自己的安装。程序找不到时，再按<a href="https://github.com/IrisBud/xuexitong-ai-assistant/blob/main/docs/WORKBUDDY.md">完整连接说明</a>设置实际入口。</p>`},
      {id: 'login', title: '登录本人账号', html: `<pre><code>npm run login:codebuddy</code></pre><p>按官方菜单选择与 WorkBuddy <strong>相同站点、相同账号</strong>，在官方页面完成登录。国内站、国际站、企业账号要分别核对，不能只因为账号名称相同就假定可以跨站使用积分。</p><p>首次创建的登录配置在 <code>src/local/codebuddy-config</code>，不要分享。自定义配置目录时，登录与服务启动要使用同一个目录，否则可能出现“已经登录但仍要求认证”。</p>`},
      {id: 'service', title: '启动 18764 本地服务', html: `<pre><code>npm run start:codebuddy</code></pre><p>保持服务窗口开启。默认地址为 <code>http://127.0.0.1:18764</code>，模型交由 CLI 选择。若需指定模型，使用自己账号已确认可用的完整 ID，具体环境变量见完整连接说明。</p><p>不要把 WorkBuddy 积分数量、模型显示名称或其他平台的 ID 当成本平台模型 ID。面板不会覆盖本服务启动时选定的模型。</p><p>Codex 服务使用 18763；两种服务的端口和连接码不同，不要混填。</p>`},
      {id: 'panel', title: '保存到学习助手', html: `<ol><li>面板“接口 → 添加 / 编辑接口”，选择<strong>本地 CodeBuddy / WorkBuddy</strong>。</li><li>Base URL 填 <code>http://127.0.0.1:18764</code>。</li><li>打开 <code>src/local/codebuddy-token.txt</code>，将完整连接码填入“API Key / 本地连接码”。</li><li>先选择文字用途，保存并点“测试 AI”。需要图片，再配置图片用途并单独测试。</li></ol><p>不要填 WorkBuddy 密码、Cookie、其他 API Key，或 Codex 的连接码。服务能连接后，还要通过实际模型测试；文字和图片分别报告结果。</p>`},
      {id: 'credits', title: '自己核对积分和模型权限', html: `<p>CodeBuddy CLI 调用模型可能消耗账号积分。不同账号可用的积分类型可能不同。打开官方「套餐与用量」，按测试时间查找对应模型的调用明细，查看扣减的积分类型和数量。</p><p><a href="https://www.codebuddy.cn/docs/cli/quickstart">官方安装与登录</a> · <a href="https://www.codebuddy.cn/docs/workbuddy/Usage">官方用量查询</a> · <a href="https://github.com/IrisBud/xuexitong-ai-assistant/blob/main/docs/WORKBUDDY.md">完整连接与排错</a></p>`}
    ]
  },
  {
    id: 'appearance', title: '面板、外观与窗口设置', kicker: '用得顺手',
    summary: '找到五个工作区，调整主题和静音。把课程放在独立窗口，方便观察面板。',
    minutes: 4, keywords: ['面板', '主题', '山行', '潮汐', '彩虹', '15套', '静音', '窗口', '动效', '折叠', '拖动', '窄屏'],
    sourceDocs: ['docs/PANEL_LAYOUT.md', 'docs/THEMES.md', 'docs/TAB_MUTE.md', 'docs/WINDOW_LAYOUT.md', 'docs/PANEL_MOTION.md', 'src/rate-notice.js'],
    sections: [
      {id: 'workspaces', title: '五个工作区', html: `<table><thead><tr><th>入口</th><th>找什么</th></tr></thead><tbody><tr><td>学习</td><td>倍速、静音、夜间设置，章节或作业策略；最下方是“页面与学习设置”。</td></tr><tr><td>课程</td><td>章节搜索、未完成筛选、目录定位和课程队列。</td></tr><tr><td>接口</td><td>运行模式，文字和图片配置，已保存接口。</td></tr><tr><td>记录</td><td>答案预览、待复核项、集中补做、暂存测验返回、诊断导出。</td></tr><tr><td>更多</td><td>主题、版本检查、更新说明和反馈。</td></tr></tbody></table><p>「更多」下方的爱心是「支持作者」入口，窄屏时位于「更多」右侧。切换工作区只改变显示，不会开始学习或提交。开始、停止和状态保留在上方，右上角图标可检查更新。</p><figure><img src="../assets/panel-overview.png" alt="学习助手五个工作区与上方固定操作区" loading="lazy"><figcaption>面板左侧是五个工作区的切换入口。</figcaption></figure>`},
      {id: 'themes', title: '主题怎么换', html: `<p>在“更多”里选择外观。山行、潮汐、彩虹、默认、奶龙、奶蛙，加上九个 AI 角色主题，共 15 套。彩虹使用暖纸色、柔紫按钮和分色侧栏图标。山行、潮汐和彩虹可在未连接 AI 时切换，所需样式和素材已内置。课程队列会沿用主面板选择的主题。</p><p>文字接口测试通过后，会切到可识别的对应 AI 主题；图片接口不决定主主题。之后仍可手动切回喜欢的主题。主题出现只说明对应连接验证状态，不表示题目已经答对。</p><figure><img src="../assets/themes-preview.png" alt="山行、潮汐或现有主题面板预览" loading="lazy"><figcaption>现有主题展示，具体图片与版本以仓库记录为准。</figcaption></figure><p>角色原设计来源及许可说明保留在<a href="https://github.com/IrisBud/xuexitong-ai-assistant/blob/main/docs/THEMES.md">主题图鉴</a>。</p>`},
      {id: 'mute', title: '标签页静音和播放器静音', html: `<p>勾选“静音播放”时，脚本优先尝试让当前浏览器标签页静音。油猴和浏览器支持并确认成功后，才解除播放器本身的静音；不支持、失败或超时时，保留播放器静音。</p><p>取消勾选只撤销本次脚本设置的标签页静音；原本由你手动设定的静音会保留。不会调整其他标签页或系统总音量。</p><p>修改静音不会启动媒体，也不会恢复已停止的任务。有声自动播放仍可能被浏览器限制；必要时自己点击平台播放按钮。</p>`},
      {id: 'window', title: '把课程放在独立窗口', html: `<p>可以把课程标签拖成独立窗口，保持课程处于选中状态，再把助手面板移到方便观察的位置。这样少切标签，也容易看到需要人工处理的提示。</p><figure><img src="../assets/window-layout.png" alt="课程独立窗口和助手面板的摆放示例" loading="lazy"><figcaption>将课程标签放在单独窗口的示例。</figcaption></figure><p>不要最小化课程窗口，也不要让电脑休眠。专题阅读打开新标签时，需让阅读标签获得前台焦点才累计有效停留。完整四步图见<a href="https://github.com/IrisBud/xuexitong-ai-assistant/blob/main/docs/WINDOW_LAYOUT.md">窗口摆放说明</a>。</p>`},
      {id: 'motion', title: '收起、窄屏和减少动效', html: `<p>面板可以拖动和收起。收起后，标题栏显示当前运行状态。窗口高度不超过 800 CSS 像素时，左侧五区入口可以上下滚动。页面宽度不超过 600 CSS 像素时，五区入口会自动改为横排；没有单独的手动宽窄按钮。预览网页的屏宽切换不会改变已安装脚本。</p><p>动效可在外观设置关闭，也会遵循系统的“减少动态效果”。动效显示当前界面的变化。</p><p>“页面与学习设置”里的隐藏选项默认关闭，取消勾选可恢复被隐藏元素。隐藏只调整显示。取消勾选后可恢复课程卡片。</p>`}
    ]
  },
  {
    id: 'privacy', title: '数据、费用与使用范围', kicker: '使用前了解',
    summary: '题目发送给自己配置的模型，Key 存在油猴里。任务点、提交提示和实际成绩要分别核对。',
    minutes: 4, keywords: ['隐私', '数据', 'Key', '费用', '安全', '权限', '成绩', '验证', '许可', 'Cookie', '账号'],
    sourceDocs: ['docs/SECURITY.md', 'docs/VALIDATION.md', 'NOTICE.md', 'README.md', 'src/course-hub.js', 'src/ai.js'],
    sections: [
      {id: 'data', title: '题目发到哪里', html: `<p>启用 AI 后，题干、选项、必要的答案反馈会发送到你保存的模型接口。需要看图时还会发送准备好的题目截图。第三方中转或自建网关也能接触该接口使用的 Key 和请求内容，填写前先核对地址。</p><p>项目没有作者运营的 AI 中转服务器，也没有自动收集题库或上传整份课程目录的功能。课程队列会读取本机当前账号标识用于范围核对；这与把登录信息发送给模型是不同的数据用途。</p><p>不接入 AI 模式不发送模型请求。安装更新、平台页面资源和字体字典等普通联网仍可能发生，不能把“不调用模型”理解成完全离线。</p>`},
      {id: 'local', title: '哪些内容保存在本机', html: `<p>接口与 Key、文字/图片用途、外观和学习设置、部分作答状态、待复核和专题进度，保存在浏览器的脚本存储中。接口配置不自动跨浏览器同步。</p><p>油猴存储不是加密保险箱。不要把整份存储、浏览器数据目录、本地 CLI 登录目录或连接码文件发给别人。公开截图也要先检查输入框、地址栏和终端。</p><p>删除配置或清除本地 Key，不会撤销服务商控制台的 Key。真正失效需要到该平台删除或重新生成。</p>`},
      {id: 'cost', title: '哪些操作可能计费', html: `<p>连接测试、图片测试、答案预览、自动答题、复查和重做中的额外求答，都可能产生模型用量。API 按提供方账单计费，本地 CLI 也可能使用账号额度或积分。</p><p>“停止”会取消本地等待和后续页面操作，已经被服务商接收或处理的请求是否退费，由提供方决定。脚本不会代购额度或替用户开通付费订阅。</p><p>只在面板检查公开版本更新，不调用模型。WorkBuddy 积分的使用范围另见<a href="./workbuddy.html#credits">账号明细核对</a>。</p>`},
      {id: 'control', title: '保留人工核对', html: `<p>脚本辅助处理已适配页面，答案和课程进度请在学习通核对。验证码、正式考试监考、平台禁止前进和未知结果，都可能需要自己接手。</p><p>预览不填写、不保存、不提交。提交结果不明时，不应反复重交；待批阅保留已提交内容。章节任务点变绿、保存成功、提交成功和实际得分，要在平台分别查看。</p><p>运行时只启用一份控制同一课程的脚本，并按课程允许的方式使用。前台运行条件见<a href="./media.html#foreground">音视频和阅读</a>。</p>`},
      {id: 'sharing', title: '反馈、素材和许可', html: `<p>脱敏诊断由用户手动导出，不自动上传。是否发到公开 Issue 由你决定；先检查是否含私人题目或账号信息。需要反馈时按<a href="./troubleshooting.html#feedback">问题排查中的信息清单</a>准备。</p><p>字体解析依赖、jQuery 和 html2canvas 有各自许可证。角色原设计作者为 B 站 UP 主 <a href="https://space.bilibili.com/4168597">ZipZipPipe</a>。</p><p>代码来源、第三方素材和未确认的再分发许可范围，见<a href="https://github.com/IrisBud/xuexitong-ai-assistant/blob/main/NOTICE.md">来源与许可</a>；不要从“仓库公开”推断所有内容都可任意再分发。</p>`}
    ]
  }
];
