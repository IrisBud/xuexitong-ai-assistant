import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from './browser-runtime.mjs';

const interactive = process.env.XXT_MIXED_MEDIA_INTERACTIVE === '1';
const baseline = process.env.XXT_MIXED_MEDIA_BASELINE;
const bundle = await readFile(baseline || new URL('../dist/xuexitong-ai-assistant.user.js', import.meta.url), 'utf8');
const pageUrl = 'https://mooc1.chaoxing.com/mycourse/studentstudy?courseId=mixed-media-fixture';
const scenarios = [
    { name: 'optional-video-before-required', receipt: true },
    { name: 'required-before-optional', reversed: true, receipt: true },
    { name: 'optional-audio-and-cross-origin-required-video', audio: true, cross: true, receipt: true },
    { name: 'optional-player-rendered-before-markers', slow: true, receipt: true },
    { name: 'await-own-platform-receipt', receipt: false },
    { name: 'required-play-interrupted-by-reload', interrupted: 'AbortError', receipt: true },
    { name: 'real-autoplay-denial-keeps-prompt', interrupted: 'NotAllowedError' }
];
const browser = await chromium.launch({ headless: !interactive, args: ['--autoplay-policy=no-user-gesture-required'] });
const reports = [];
try {
    for (const scenario of interactive || baseline ? [scenarios[0]] : scenarios) {
        const report = await runScenario(scenario);
        reports.push(report);
        console.log(JSON.stringify(report));
    }
} finally {
    await browser.close();
}
const output = new URL('../output/playwright/mixed-media/', import.meta.url);
await mkdir(output, { recursive: true });
const reportFile = baseline ? 'baseline.json' : interactive ? 'computer-use-candidate.json' : 'observations.json';
await writeFile(new URL(reportFile, output), JSON.stringify({
    scope: 'Isolated browser. Mock learning check, playback and task-point receipts.',
    interactive, reports
}, null, 2) + '\n');

async function runScenario(scenario) {
    const context = await browser.newContext({ viewport: { width: 1220, height: 850 } });
    const events = [];
    await context.exposeBinding('__xxtEvent', (_, event) => events.push(event));
    await context.addInitScript(({ unmuted }) => {
        window.unsafeWindow = window;
        window.GM_getValue = (key, fallback) => {
            const value = localStorage.getItem(key);
            return value === null ? fallback : JSON.parse(value);
        };
        window.GM_setValue = (key, value) => localStorage.setItem(key, JSON.stringify(value));
        GM_setValue('xxt-quiet-enabled', false);
        GM_setValue('xxt-video-muted', !unmuted);
        GM_setValue('xxt-ai-config', { provider: 'codex', protocol: 'codex', baseUrl: 'http://127.0.0.1:18763', key: 'b'.repeat(64) });
        window.GM_xmlhttpRequest = options => {
            const payload = options.data && JSON.parse(options.data);
            void __xxtEvent(payload ? 'model' : 'health');
            const result = payload ? { answers: payload.questions.map(q => ({
                id: q.id, choices: ['A'], confidence: 1, readable: true, explanation: '模拟'
            })) } : { ok: true };
            queueMicrotask(() => options.onload({ status: 200, responseText: JSON.stringify(result) }));
            return { abort() {} };
        };
    }, { unmuted: Boolean(scenario.interrupted) });
    await context.route('**/*', route => serve(route, scenario));
    const page = await context.newPage();
    const status = page.locator('[data-xxt-codex-panel] pre');
    const statuses = [];
    try {
        await page.goto(pageUrl, { waitUntil: 'domcontentloaded' });
        await page.exposeBinding('__xxtStatus', (_, value) => statuses.push(value));
        await status.evaluate(element => new MutationObserver(() => __xxtStatus(element.textContent))
            .observe(element, { childList: true, subtree: true, characterData: true }));
        if (!interactive) await page.locator('[data-action=start]').click();
        if (baseline) {
            await waitFor(() => events.includes('play:optional'), interactive ? 120000 : 35000);
            assert(!events.includes('play:required'));
        } else if (scenario.interrupted === 'NotAllowedError') {
            await waitFor(() => statuses.some(value => value.includes('浏览器阻止有声自动播放')));
            await page.waitForTimeout(700);
            assert(events.includes('error:NotAllowedError'));
            assert(!events.includes('health') && !events.includes('model') && !events.includes('next'));
            assert.match(await status.textContent(), /浏览器阻止有声自动播放/);
        } else if (!scenario.receipt) {
            await waitFor(async () => (await status.textContent()).includes('等待对应任务点结算'));
            assert(events.includes('ended:required'));
            assert(!events.includes('model') && !events.includes('next'));
        } else {
            await waitFor(() => events.includes('next'), interactive ? 120000 : 30000);
            assert.deepEqual(events.filter(event => ['play:required', 'ended:required', 'receipt', 'model', 'submit', 'next'].includes(event)),
                ['play:required', 'ended:required', 'receipt', 'model', 'submit', 'next']);
            if (scenario.interrupted) assert(events.includes('error:AbortError') && !events.includes('health'));
        }
        if (!baseline) assert(!events.includes('play:optional'), 'The unmarked player should stay paused');
        const observation = { name: scenario.name, events: [...events], status: await status.textContent() };
        if (interactive) {
            await page.locator('#result').evaluate((element, message) => { element.textContent = message; }, baseline ?
                '旧版复现：先播放上方选看视频，延后了下方任务点。' : '候选通过：跳过选看，任务点结算后处理了学习检测。');
            await page.waitForEvent('close', { timeout: 90000 }).catch(() => {});
        }
        return observation;
    } catch (error) {
        console.error({ name: scenario.name, events, statuses, status: await status.textContent().catch(() => null) });
        throw error;
    } finally {
        await context.close();
    }
}

async function serve(route, scenario) {
    const { pathname, searchParams } = new URL(route.request().url());
    const owner = searchParams.get('owner');
    if (pathname === '/mycourse/studentstudy') {
        return page(route, `<title>学习通 · 同页混排模拟${baseline ? ' · 正式版' : ' · 修复候选'}</title>
        <main style="font:16px system-ui;padding:12px 20px"><h1>同页混排模拟</h1><p id="result">隔离页面。点击脚本面板的「开始自动」运行。</p>
        <div id="coursetree"><div class="posCatalog_select posCatalog_active"><button class="posCatalog_name">混排小节</button><span class="orangeNew">2</span></div>
        <div class="posCatalog_select"><button id="next" class="posCatalog_name">下一小节</button></div></div>
        <iframe id="iframe" style="width:min(74vw, 875px);height:850px;border:0" src="/mooc-ans/knowledge/cards?num=0"></iframe></main>
        <script>document.getElementById('next').onclick=()=>{__xxtEvent('next');document.querySelector('.posCatalog_active').classList.remove('posCatalog_active');document.getElementById('next').parentElement.classList.add('posCatalog_active');document.getElementById('iframe').src='/mooc-ans/knowledge/cards?num=1';};</script>`);
    }
    if (pathname === '/mooc-ans/knowledge/cards') {
        if (searchParams.get('num') === '1') return page(route, '<h2>已进入下一小节</h2>');
        const origin = scenario.cross ? 'https://mooc1-1.chaoxing.com' : '';
        const type = scenario.audio ? 'audio' : 'video';
        const optional = `<section class="ans-attach-ct ${type}Container"><h2>选看内容 · 无任务点</h2>
            <iframe src="/ananas/modules/${type}/index.html?owner=optional" style="width:94%;height:170px;border:0"></iframe></section>`;
        const required = `<section class="ans-attach-ct videoContainer" id="required"><h2>必修视频</h2>
            <i class="ans-job-icon ans-job-video ans-job-icon-clear" aria-label="任务点未完成" style="color:#b85c00">任务点</i><br>
            <iframe jobid="fixture-required" src="${origin}/ananas/modules/video/index.html?owner=required" style="width:94%;height:170px;border:0"></iframe></section>`;
        const check = `<section class="ans-attach-ct"><i class="ans-job-icon" aria-label="任务点未完成"></i>
            <iframe src="/work/late-check" style="width:94%;height:300px;border:0"></iframe></section>`;
        const ordered = scenario.reversed ? required + optional : optional +
            (scenario.slow ? '<script src="/fixture/pause-parser"></script>' : '') + required;
        return page(route, ordered + check + `<script>
          addEventListener('message', event=>{
            if(event.source!==document.querySelector('#required iframe').contentWindow || event.data!=='fixture-ended')return;
            ${scenario.receipt ? `setTimeout(()=>{
              const owner=document.getElementById('required'); owner.classList.add('ans-job-finished');
              owner.querySelector('i').setAttribute('aria-label','任务点已完成');
              parent.document.querySelector('.orangeNew').textContent='1'; __xxtEvent('receipt');
            },1100);` : ''}
          });</script>`);
    }
    if (pathname === '/fixture/pause-parser') {
        await new Promise(resolve => setTimeout(resolve, 1800));
        return route.fulfill({ contentType: 'application/javascript', body: '__xxtEvent("other-owners-arriving")' });
    }
    if (owner && /^\/ananas\/modules\/(video|audio)\//.test(pathname)) {
        const tag = pathname.includes('/audio/') ? 'audio' : 'video';
        const reject = owner === 'required' ? scenario.interrupted : null;
        return page(route, `<body style="margin:0;background:#edf2fa"><${tag} controls preload="auto" id="player" style="width:100%;height:150px" src="${mediaSource(owner === 'required' ? 1.3 : 30)}"></${tag}>
        <script>const node=document.getElementById('player');
          node.onplay=()=>__xxtEvent('play:${owner}');
          node.onended=()=>{__xxtEvent('ended:${owner}');parent.postMessage('fixture-ended','*');};
          ${reject ? `const play=node.play.bind(node);let tries=0;
          node.play=()=>{if(tries++===0 || '${reject}'==='NotAllowedError'){
            __xxtEvent('error:${reject}');return Promise.reject(new DOMException('模拟播放器异常','${reject}'));
          } return play();};` : ''}
        </script>`);
    }
    if (pathname === '/work/late-check') {
        return page(route, `<div class="TiMu"><div class="Zy_TItle"><span class="newZy_TItle">【单选题】</span>模拟题</div>
          <ul class="Zy_ulTop"><li><span class="num_option choice1">A</span><a class="after">Yes</a></li>
          <li><span class="num_option choice1">B</span><a class="after">No</a></li></ul></div><a class="btnSubmit workBtnIndex">提交</a>
          <script>document.querySelector('.num_option').onclick=e=>e.currentTarget.classList.add('check_answer');
            document.querySelector('.btnSubmit').onclick=()=>{__xxtEvent('submit');
            const owner=frameElement.closest('.ans-attach-ct');owner.classList.add('ans-job-finished');
            owner.querySelector('i').setAttribute('aria-label','任务点已完成');
            top.document.querySelector('.orangeNew').remove();
            const mark=top.document.createElement('i');mark.className='icon_Completed';top.document.querySelector('.posCatalog_active').append(mark);
            document.body.innerHTML='<p>满分:100</p><p>最终成绩100分</p>';};</script>`);
    }
    return route.fulfill({ status: 204 });
}

function page(route, body) {
    return route.fulfill({ contentType: 'text/html; charset=utf-8',
        body: '<!doctype html><meta charset=utf-8>' + body + '<script>' + bundle.replaceAll('</script', '<\\/script') + '</script>' });
}

function mediaSource(seconds) {
    const pcm = Buffer.alloc(44 + Math.round(seconds * 16000));
    pcm.write('RIFF');
    pcm.writeUInt32LE(pcm.length - 8, 4);
    pcm.write('WAVEfmt ', 8);
    pcm.writeUInt32LE(16, 16);
    pcm.writeUInt16LE(1, 20);
    pcm.writeUInt16LE(1, 22);
    pcm.writeUInt32LE(8000, 24);
    pcm.writeUInt32LE(16000, 28);
    pcm.writeUInt16LE(2, 32);
    pcm.writeUInt16LE(16, 34);
    pcm.write('data', 36);
    pcm.writeUInt32LE(pcm.length - 44, 40);
    return 'data:audio/wav;base64,' + pcm.toString('base64');
}

async function waitFor(check, timeout = 18000) {
    const end = Date.now() + timeout;
    while (Date.now() < end) {
        if (await check()) return;
        await new Promise(resolve => setTimeout(resolve, 100));
    }
    assert.fail('Expected browser event did not arrive');
}
