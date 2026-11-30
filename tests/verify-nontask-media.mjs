import {chromium} from './browser-runtime.mjs';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';

const baseline=process.env.XXT_OPTIONAL_MEDIA_BUNDLE;
const bundle=await readFile(baseline ||
    new URL('../dist/xuexitong-ai-assistant.user.js',import.meta.url),'utf8');
const output=resolve(import.meta.dirname,'../output/playwright/nontask-media');
const wav=Buffer.alloc(44+8000*2*30);
wav.write('RIFF'); wav.writeUInt32LE(wav.length-8,4); wav.write('WAVEfmt ',8);
wav.writeUInt32LE(16,16); wav.writeUInt16LE(1,20); wav.writeUInt16LE(1,22);
wav.writeUInt32LE(8000,24); wav.writeUInt32LE(16000,28);
wav.writeUInt16LE(2,32); wav.writeUInt16LE(16,34); wav.write('data',36); wav.writeUInt32LE(wav.length-44,40);
const media='data:audio/wav;base64,'+wav.toString('base64');
const pendingIcon='<span class="ans-job-icon ans-job-video" aria-label="任务点未完成"></span>';
const cases=[
    {name:'adjacent-green-cards-then-pending-video',loadingPlayer:true},
    {name:'cross-origin-optional-player-and-inline-check',cross:true,inline:true},
    {name:'green-arrives-during-optional-playback',turnsGreen:true},
    {name:'green-directory-but-media-job-announced',announced:true},
    {name:'unknown-directory-state-keeps-normal-playback',unknown:true},
];
const browser=await chromium.launch({headless:true,args:['--autoplay-policy=no-user-gesture-required']});
const reports=[];
try {
    for (const spec of (baseline?cases.slice(0,1):cases)) {
        const context=await browser.newContext({viewport:{width:1360,height:960}});
        const events=[];
        await context.exposeBinding('__event',(_,event)=>events.push(event));
        await context.addInitScript(()=>{
            window.unsafeWindow=window;
            window.GM_getValue=(key,fallback)=>{
                const raw=localStorage.getItem(key);
                return raw===null?fallback:JSON.parse(raw);
            };
            window.GM_setValue=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
            GM_setValue('xxt-quiet-enabled',false);
            GM_setValue('xxt-ai-config',{provider:'codex',protocol:'codex',baseUrl:'http://127.0.0.1:18763',key:'b'.repeat(64)});
            window.GM_xmlhttpRequest=spec=>{
                const payload=spec.data&&JSON.parse(spec.data);
                if(payload)__event('model');
                const response=payload?{answers:payload.questions.map(q=>({id:q.id,choices:['A'],confidence:1,readable:true,explanation:'测试'}))}:{ok:true};
                queueMicrotask(()=>spec.onload({status:200,responseText:JSON.stringify(response)}));
                return {abort(){}};
            };
        });
        await context.route('**/*',route=>{
            const url=new URL(route.request().url());
            const chapter=Number(url.searchParams.get('chapter')||0), card=Number(url.searchParams.get('num')||0);
            let html;
            if (url.pathname==='/mycourse/studentstudy') {
                const green='<span class="icon_Completed">✓</span>';
                const first=spec.unknown||spec.turnsGreen?'':green;
                html='<div id="coursetree">'+[first,green,green+'<span class="orangeNew">1</span>'].map((badge,index)=>
                    '<div class="posCatalog_select '+(index===0?'posCatalog_active':'')+'"><button class="posCatalog_name" data-chapter="'+index+'">Section '+index+'</button>'+badge+'</div>'
                ).join('')+'</div><div id="cards"></div><iframe id="iframe" style="width:1000px;height:650px" src="/mooc-ans/knowledge/cards?chapter=0&num=0"></iframe>'+
                '<script>let chapter=0;const cards=document.getElementById("cards");const frame=document.getElementById("iframe");'+
                    'function render(){cards.innerHTML=chapter===1&&!'+Boolean(spec.inline)+'?\'<ul><li id="dct1" cardid="video">视频</li><li id="dct2" cardid="check">学习检测</li></ul>\':"";'+
                    'cards.querySelector("#dct2")?.addEventListener("click",()=>{__event("quiz-card");frame.src="/mooc-ans/knowledge/cards?chapter=1&num=1"});}'+
                    'for(const button of document.querySelectorAll("[data-chapter]"))button.onclick=()=>{chapter=Number(button.dataset.chapter);__event("chapter:"+chapter);'+
                    'document.querySelector(".posCatalog_active").classList.remove("posCatalog_active");button.parentElement.classList.add("posCatalog_active");'+
                    'render();setTimeout(()=>frame.src="/mooc-ans/knowledge/cards?chapter="+chapter+"&num=0",350)};render();</script>';
            } else if (url.pathname==='/mooc-ans/knowledge/cards') {
                const hasQuiz=chapter===1&&(card===1||spec.inline);
                const hasPlayer=card===0;
                const required=chapter===2, announced=chapter===0&&spec.announced;
                const origin=spec.cross&&!required?'https://mooc1-1.chaoxing.com':'';
                const playerUrl=origin+'/ananas/modules/video/index.html?chapter='+chapter;
                html=(hasPlayer?'<div class="ans-attach-ct videoContainer">'+(required?pendingIcon:'')+
                    '<iframe '+(required||announced?'jobid="fixture-job" ':'')+'src="'+playerUrl+'" style="width:850px;height:310px"></iframe></div>':'')+
                    (hasQuiz?'<div class="ans-attach-ct"><span class="ans-job-icon" aria-label="任务点未完成"></span>'+
                        '<iframe src="/work/late-check" style="width:850px;height:250px"></iframe></div>':'');
            } else if (url.pathname==='/ananas/modules/video/index.html') {
                html='<video id="video_html5_api" muted controls src="'+media+'" style="width:790px;height:280px"></video>'+
                    '<script>const player=document.querySelector("video");player.addEventListener("play",()=>__event("play:'+chapter+'"));player.addEventListener("ended",()=>__event("ended:'+chapter+'"));</script>'+
                    (chapter===1&&spec.loadingPlayer?'<script src="/fixture/player-init.js"></script>':'');
            } else if (url.pathname==='/fixture/player-init.js') {
                return new Promise(resolve=>setTimeout(resolve,3500)).then(()=>route.fulfill({
                    contentType:'application/javascript',body:'__event("player-parsed:1")'
                }));
            } else if (url.pathname==='/work/late-check') {
                return delayedQuiz(route);
            } else return route.fulfill({body:''});
            return deliver(route,html);
        });
        const page=await context.newPage();
        try {
            await page.goto('https://mooc1.chaoxing.com/mycourse/studentstudy?courseId=fixture-nontask-media');
            const start=page.locator('[data-action=start]');
            await start.click();
            if (spec.turnsGreen) {
                await waitForEvent(events,'play:0');
                await page.evaluate(()=>{
                    const green=document.createElement('span');
                    green.className='icon_Completed'; green.textContent='✓';
                    document.querySelector('.posCatalog_active').append(green);
                    document.querySelector('#iframe').contentDocument.querySelector('.videoContainer').classList.add('ans-job-finished');
                });
            }
            if (baseline||spec.announced||spec.unknown) {
                await waitForEvent(events,'play:0');
                assert(!events.some(event=>event.startsWith('chapter:')));
            } else {
                await waitForEvent(events,'play:2');
                assert.equal(events.includes('play:0'),Boolean(spec.turnsGreen));
                assert(!events.includes('play:1')&&!events.includes('ended:0'));
                if (spec.loadingPlayer) assert(events.indexOf('player-parsed:1') > events.indexOf('chapter:1') &&
                    events.indexOf('player-parsed:1') < events.indexOf('quiz-card'));
                const expected=['chapter:1',...(spec.inline?[]:['quiz-card']),'quiz-ready','model','submit','chapter:2','play:2'];
                assert.deepEqual(events.filter(event=>expected.includes(event)),expected);
            }
            await page.locator('[data-action=stop]').click();
            reports.push({name:spec.name,events,passed:true});
        } catch (error) {
            console.error({name:spec.name,events,status:await page.locator('[data-xxt-codex-panel] pre').textContent().catch(()=>null)});
            throw error;
        } finally {await context.close();}
    }
} finally {await browser.close();}

function deliver(route,html) {
    return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html>'+html+
        '<script>'+bundle.replaceAll('</script','<\\/script')+'</script>'});
}
async function delayedQuiz(route) {
    await new Promise(resolve=>setTimeout(resolve,1300));
    return deliver(route,'<div class="TiMu"><div class="Zy_TItle"><span class="newZy_TItle">【单选题】</span>Fixture?</div>'+
        '<ul class="Zy_ulTop"><li><span class="num_option">A</span><a class="after">Yes</a></li>'+
        '<li><span class="num_option">B</span><a class="after">No</a></li></ul></div><a class="btnSubmit workBtnIndex">提交</a>'+
        '<script>__event("quiz-ready");document.querySelector(".num_option").onclick=e=>e.currentTarget.classList.add("check_answer");'+
        'document.querySelector(".btnSubmit").onclick=()=>{__event("submit");window.frameElement.closest(".ans-attach-ct").classList.add("ans-job-finished");'+
        'document.body.innerHTML="<p>满分:100</p><p>最终成绩100分</p>"};</script>');
}
async function waitForEvent(events,wanted) {
    const deadline=Date.now()+28000;
    while(!events.includes(wanted)&&Date.now()<deadline) await new Promise(resolve=>setTimeout(resolve,100));
    assert(events.includes(wanted),'Missing event: '+wanted);
}
await mkdir(output,{recursive:true});
await writeFile(resolve(output,baseline?'baseline.json':'observations.json'),JSON.stringify({
    scope:'Read-only real structure replay and synthetic playback, check submission and platform receipts',
    reports
},null,2)+'\n');
console.log(baseline?'Baseline reproduces replaying a green non-task section.':'Non-task media: '+reports.length+' isolated browser scenarios passed.');
