import assert from 'node:assert/strict';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { chromium } from './browser-runtime.mjs';

const bundle = await readFile(new URL('../dist/xuexitong-ai-assistant.user.js', import.meta.url), 'utf8');
const browser = await chromium.launch({ headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
const observations = [];
const chapter = 'https://mooc1.chaoxing.com/mycourse/studentstudy?courseId=micro-fixture';
const cardsPath = '/mooc-ans/knowledge/cards';
const microPath = '/ananas/modules/zt/microCourse/index.html';
const wav = Buffer.alloc(44 + 8000 * 2 * 2);
wav.write('RIFF'); wav.writeUInt32LE(wav.length - 8, 4); wav.write('WAVEfmt ', 8);
wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22);
wav.writeUInt32LE(8000, 24); wav.writeUInt32LE(16000, 28);
wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34); wav.write('data', 36); wav.writeUInt32LE(wav.length - 44, 40);
const media = 'data:audio/wav;base64,' + wav.toString('base64');
const audio = id => '<audio class="annex-audio-bot" id="' + id + '" controls preload="none" src="' + media + '"></audio>';
const shell = body => '<!doctype html><style>iframe{border:0}.swiper-slide:not(.swiper-slide-active){display:none}audio{width:300px}</style>' +
  body + '<script>' + bundle.replaceAll('</script', '<\\/script') + '</script>';

function documentFor(url, { duplicate = false, stalled = false, early = false, multiple = false, cross = false, stale = false }) {
  if (url.pathname === '/mycourse/studentstudy') return '<div class="prev_title">微课音频</div>' +
    '<div id="coursetree"><div class="posCatalog_select posCatalog_active"><span class="posCatalog_name">micro</span></div>' +
    '<div class="posCatalog_select"><span class="posCatalog_name">next</span></div></div>' +
    '<li id="dct1" cardid="micro">音频</li><iframe id="iframe" src="' + cardsPath + '?num=0" width="850" height="480"></iframe>' +
    '<button id="next">下一节</button><script>document.querySelector("#next").onclick=()=>{' +
    '__event("next-chapter");document.querySelector("#iframe").remove();document.querySelector(".posCatalog_active").classList.remove("posCatalog_active");' +
    'document.querySelectorAll(".posCatalog_select")[1].classList.add("posCatalog_active")}</script>';
  if (url.pathname === cardsPath) return '<div class="ans-attach-ct' + (stale ? ' ans-job-finished' : '') + '" id="micro-task">' +
    '<div class="ans-job-icon" aria-label="任务点未完成"></div><iframe id="micro-frame" jobid="fixture-micro" src="' +
    (cross ? 'https://mooc1-1.chaoxing.com' : '') + microPath + '" width="740" height="350"></iframe></div>' +
    '<div class="ans-attach-ct ans-job-finished"><span class="ans-job-icon" aria-label="任务点已完成"></span></div>' +
    '<script>addEventListener("message",event=>{if(event.source!==document.querySelector("#micro-frame").contentWindow)return;' +
    'if(event.data==="early-marker"){document.querySelector("#micro-task .ans-job-icon").setAttribute("aria-label","任务点已完成");__event("early-marker")}})</script>';
  if (url.pathname !== microPath) return null;
  return '<main class="swiper-container"><div class="swiper-wrapper">' +
    '<section class="swiper-slide swiper-slide-duplicate">' + audio('duplicate') + '</section>' +
    '<section class="swiper-slide swiper-slide-active">' + audio('first') + (multiple ? audio('first-extra') : '') + '</section>' +
    '<section class="swiper-slide">' + audio('last') + '</section></div>' +
    '<a class="next" href="#">下一页</a>' + (duplicate ? '<a class="next" href="#">重复控件</a>' : '') + '</main>' +
    '<script>const slides=[...document.querySelectorAll(".swiper-slide:not(.swiper-slide-duplicate)")];' +
    'for(const a of document.querySelectorAll("audio")){' +
    'a.addEventListener("play",()=>__event("play:"+a.id));a.addEventListener("ended",()=>__event("ended:"+a.id));' +
    (early ? 'if(a.id==="first")a.addEventListener("play",()=>parent.postMessage("early-marker","*"),{once:true});' : '') + '}' +
    'for(const a of document.querySelectorAll("a.next"))a.onclick=event=>{event.preventDefault();__event("turn");' +
    (stalled ? '' : 'setTimeout(()=>{slides[0].classList.remove("swiper-slide-active");slides[1].classList.add("swiper-slide-active");__event("page:2")},900);') +
    '};</script>';
}

async function scenario(name, options = {}) {
  const context = await browser.newContext(), events = [], errors = [];
  try {
    await context.exposeBinding('__event', (_, value) => events.push(value));
    await context.addInitScript(() => {
      window.unsafeWindow = window;
      const now = Date.now.bind(Date);
      window.testClockOffset = 0;
      Date.now = () => now() + window.testClockOffset;
      window.GM_getValue = (key, fallback) => {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
      };
      window.GM_setValue = (key, value) => localStorage.setItem(key, JSON.stringify(value));
      GM_setValue('xxt-ai-enabled', false);
      GM_setValue('xxt-quiet-enabled', false);
      window.GM_xmlhttpRequest = spec => {
        __event('unexpected-request'); spec.onerror?.({}); return { abort() {} };
      };
    });
    await context.route('**/*', route => {
      const body = documentFor(new URL(route.request().url()), options);
      return route.fulfill({ contentType: 'text/html; charset=utf-8', body: body === null ? '' : shell(body) });
    });
    const page = await context.newPage();
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(chapter);
    const course = page.frameLocator('#iframe');
    const micro = course.frameLocator('#micro-frame');
    const status = text => page.getByText(text, { exact: false }).first().waitFor();
    const state = (id, property) => micro.locator('#' + id).evaluate((node, key) => node[key], property);
    await page.locator('[data-action=start]').click();
    if (options.cross) {
      await status('正在等待微课页面和当前音频就绪');
      assert.equal(await state('first', 'paused'), true);
      assert.deepEqual(events, []);
    } else {
      await micro.locator('#first').evaluate(audio => {
        if (!audio.paused) return;
        return new Promise(resolve => audio.addEventListener('play', resolve, { once: true }));
      });
      assert.equal(await state('last', 'paused'), true);
      assert(!events.includes('turn'));
      if (options.stop) {
        await page.locator('[data-action=stop]').click();
        await page.waitForTimeout(900);
        assert.equal(await state('first', 'paused'), true);
        assert(!events.includes('turn'));
        await page.locator('[data-action=start]').click();
      }
      if (options.duplicate) {
        await status('无法确认微课的原生下一页按钮');
        assert(!events.includes('turn'));
      } else if (options.stalled) {
        await status('正在等待微课切到下一页');
        await page.waitForTimeout(2200);
        assert.equal(events.filter(event => event === 'turn').length, 1);
        assert.equal(await state('last', 'paused'), true);
      } else {
        await micro.locator('#last').evaluate(audio => {
          if (audio.ended) return;
          return new Promise(resolve => audio.addEventListener('ended', resolve, { once: true }));
        });
        assert(events.indexOf('ended:first') < events.indexOf('turn'));
        assert(events.indexOf('turn') < events.indexOf('page:2'));
        assert(events.indexOf('page:2') < events.indexOf('play:last'));
        assert.equal(events.filter(event => event === 'turn').length, 1);
        if (options.multiple) {
          assert(events.indexOf('ended:first') < events.indexOf('play:first-extra'));
          assert(events.indexOf('ended:first-extra') < events.indexOf('turn'));
        }
        if (!options.early) {
          await status('微课音频已播完，等待平台确认任务点');
          await page.waitForTimeout(950);
          assert(!events.includes('next-chapter'));
          assert.equal(events.filter(event => event === 'play:last').length, 1);
          if (options.missing) {
            await page.evaluate(() => { window.testClockOffset = 25000; });
            await status('微课音频已播完，任务点仍未确认');
            assert(!events.includes('next-chapter'));
            assert.equal(events.filter(event => event === 'play:last').length, 1);
          } else {
            if (options.multiple) await page.evaluate(() => {
              window.originalFocus = document.hasFocus;
              document.hasFocus = () => false;
            });
            await course.locator('#micro-task .ans-job-icon').evaluate(node => node.setAttribute('aria-label', '任务点已完成'));
            events.push('marker');
            if (options.multiple) {
              await status('请回到课程页面，继续播放微课音频');
              assert(!events.includes('next-chapter'));
              await page.evaluate(() => { document.hasFocus = window.originalFocus; });
            }
          }
        } else {
          assert(events.indexOf('early-marker') < events.indexOf('ended:first'));
        }
        if (!options.missing) {
          await page.locator('#iframe').waitFor({state:'detached'});
          assert(events.indexOf('ended:last') < events.indexOf('next-chapter'));
          if (!options.early) assert(events.indexOf('marker') < events.indexOf('next-chapter'));
        }
      }
    }
    assert(!events.includes('play:duplicate'));
    assert(!events.includes('unexpected-request'));
    assert.deepEqual(errors, []);
    observations.push({name, events});
    console.log('Microcourse passed: ' + name);
  } catch (error) {
    console.error(name, events, errors);
    throw error;
  } finally { await context.close(); }
}

try {
  await scenario('all current-page tracks, delayed turn and final receipt handled in the foreground', { multiple: true, stale: true });
  await scenario('early green plus stop and explicit resume still requires the final page', { early: true, stop: true });
  await scenario('missing final receipt pauses without replay or chapter navigation', { missing: true });
  await scenario('ambiguous next controls do not click', { duplicate: true });
  await scenario('unchanged page does not repeat its native click', { stalled: true });
  await scenario('inaccessible frame does not delegate playback or advance', { cross: true });
} finally {
  await browser.close();
  const out = new URL('../output/playwright/microcourse/', import.meta.url);
  await mkdir(out, { recursive: true });
  await writeFile(new URL('observations.json', out), JSON.stringify({ scope: 'Isolated Chromium, native audio, simulated Swiper and task markers', observations }, null, 2));
}
