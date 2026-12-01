import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium } from './browser-runtime.mjs';

const root=resolve(import.meta.dirname,'..');
const out=resolve(root,'output/playwright/question-feedback');
await mkdir(out,{recursive:true});
const bundle=await readFile(resolve(root,'dist/xuexitong-ai-assistant.user.js'),'utf8');
const {version}=JSON.parse(await readFile(resolve(root,'src/release.json'),'utf8'));
const origin='https://mooc1.chaoxing.com';
const controls='<div class="stem_answer"><input type="hidden" name="sample-field-19" value="sample-value-19"><div role="listbox" data-value="sample-person-20"><button draggable="true">sample-option-21</button><textarea>sample-draft-22</textarea></div></div>';
const heading='<h3 class="mark_name">1. <span class="colorShallow">连线题</span>sample-stem-23</h3>';
const chapter='<div class="TiMu" typename="连线题"><div class="newZy_TItle">连线题</div><div class="Zy_TItle">sample-stem-23</div>'+controls+'</div><button class="btnSubmit workBtnIndex">提交</button>';
const question='<div class="questionLi singleQuesId" id="question123" typename="连线题">'+heading+controls+'</div>';
const homework='<div class="fanyaMarking"><form id="submitForm">'+question+'</form></div>';
const exam='<aside>题量：1</aside><div class="sub-button"><a href="#" class="completeBtn">交卷</a></div>'+question;
const cases=[
    {kind:'chapter',name:'章节',path:'/work/doHomeWorkNew?courseId=fixture',html:chapter},
    {kind:'homework',name:'作业',path:'/mooc-ans/mooc2/work/dowork?workId=fixture',html:homework},
    {kind:'exam',name:'考试',path:'/exam-ans/mooc2/exam/preview?examAnswerId=fixture',html:exam}
];
const browser=await chromium.launch({headless:true,fixtureUpdates:true}),results=[];
async function setup(spec,{mode='new',embedded=false}={}){
    const width=spec.kind==='homework'?390:1050;
    const context=await browser.newContext({viewport:{width,height:850},acceptDownloads:true});
    const page=await context.newPage(),errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await context.route('**/*',route=>{
        const url=new URL(route.request().url());
        const body=embedded&&url.origin===origin?'<div id="coursetree"><div class="posCatalog_active" data-id="1"><span class="posCatalog_name">模拟章节</span></div></div><iframe style="width:90vw;height:420px" src="https://mooc2-ans.chaoxing.com/work/doHomeWorkNew"></iframe>':spec.html;
        return route.fulfill({contentType:'text/html; charset=utf-8',body});
    });
    await context.addInitScript(({mode,version,kind})=>{
        window.unsafeWindow=window;window.__requests=[];window.__copies=[];window.__writes=0;
        const store={'xxt-homework-settings':{mode:kind==='homework'?'homework':'chapter',subjective:'ai',after:'submit'},
            'xxt-ai-enabled':true,'xxt-quiet-enabled':false,'xxt-update-notes-seen':version,
            'xxt-update-auto-mode':'off','xxt-update-last-attempt':Date.now()};
        window.GM_getValue=(key,fallback)=>store[key]??fallback;
        window.GM_setValue=(key,value)=>{store[key]=value;};
        Object.defineProperty(navigator,'onLine',{configurable:true,get:()=>mode!=='offline'});
        Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async value=>{
            if(kind==='homework')throw Error('clipboard unavailable');
            window.__copies.push(value);
        }}});
        document.hasFocus=()=>true;
        window.GM_xmlhttpRequest=spec=>{
            window.__requests.push({url:spec.url,anonymous:spec.anonymous,data:spec.data});
            const timer=setTimeout(()=>{
                if(mode==='failed'||!spec.url.includes('/release.json')){spec.onerror();return;}
                const latest=mode==='current'?version:(Number(version.split('.')[0])+1)+'.0.0';
                spec.onload({status:200,finalUrl:spec.url,responseText:JSON.stringify({version:latest,date:'2026-12-01',changes:['测试更新']})});
            },35);
            return {abort(){clearTimeout(timer);spec.onabort?.();}};
        };
        document.addEventListener('click',event=>{
            if(event.target.closest('form,.sub-button,.btnSubmit,.stem_answer'))window.__writes++;
        });
    },{mode,version,kind:spec.kind});
    await page.goto(origin+(embedded?'/mycourse/studentstudy?courseId=fixture':spec.path));
    await page.addScriptTag({content:bundle});
    if(embedded)await page.frame({url:/mooc2-ans/}).addScriptTag({content:bundle});
    return {context,page,errors};
}

try{
    for(const spec of cases){
        const {context,page,errors}=await setup(spec);
        try{
            const card=page.locator('[data-xxt-question-feedback]');
            const start=page.locator('[data-action=start]');
            await start.waitFor();
            assert.equal(await card.isVisible(),false);
            assert.equal(await page.evaluate(()=>__requests.length),0);
            await start.click();
            await card.waitFor().catch(async error=>{console.error(spec.kind,await page.locator('.xxt-status-card').allTextContents(),errors);throw error;});
            assert.equal(await card.locator('strong').innerText(),spec.name+' · 发现未适配题目');
            await page.locator('[data-update-banner]').waitFor();
            await card.locator('summary').click();
            const report=await card.getByRole('textbox',{name:'题目结构报告'}).inputValue();
            assert(report.includes(spec.name+'题型反馈'));
            assert.match(report,/role=listbox/);
            assert.match(report,/input .*type=hidden/);
            assert.doesNotMatch(report,/sample-|question123/);
            const link=new URL(await card.getByRole('link').getAttribute('href'));
            assert.equal(link.origin,'https://github.com');
            assert.equal(link.pathname,'/IrisBud/xuexitong-ai-assistant/issues/new');
            assert.equal(link.searchParams.get('title'),'['+spec.name+'] 未适配题目');
            assert.doesNotMatch(link.href,/sample-/);
            await card.getByRole('button',{name:'复制报告'}).click();
            if(spec.kind==='homework'){
                await card.getByText(/按 Ctrl\+C 复制/).waitFor();
                const [download]=await Promise.all([page.waitForEvent('download'),card.getByRole('button',{name:'下载报告'}).click()]);
                assert.equal(await readFile(await download.path(),'utf8'),report);
            }else assert.deepEqual(await page.evaluate(()=>__copies),[report]);
            await card.locator('summary').click();
            await card.screenshot({path:resolve(out,spec.kind+'.png')});
            const box=await card.boundingBox();
            assert(box.x>=0&&box.x+box.width<=await page.evaluate(()=>innerWidth));
            await card.getByRole('button',{name:'关闭题目反馈'}).click();
            assert.equal(await card.isVisible(),false);
            await start.click();
            const calls=await page.evaluate(()=>__requests);
            assert.equal(calls.length,1,spec.kind);
            assert.equal(calls[0].anonymous,true);
            assert.equal(calls[0].data,undefined);
            assert.equal(await page.evaluate(()=>__writes),0,spec.kind);
            assert.deepEqual(errors,[]);
            results.push(spec.kind+' feedback and first-start update');
        }finally{await context.close();}
    }
    for(const mode of ['offline','failed','current']){
        const {context,page,errors}=await setup(cases[1],{mode});
        try{
            const start=page.locator('[data-action=start]'),status=page.locator('[data-update-status]');
            const before=await status.textContent();
            await start.click();
            await page.locator('[data-xxt-question-feedback]').waitFor();
            const expected=mode==='offline'?0:mode==='failed'?2:1;
            await page.waitForFunction(count=>__requests.length===count&&!document.querySelector('[data-update-check]').disabled,expected);
            await start.click();
            assert.equal(await status.textContent(),before);
            assert.equal(await page.locator('[data-update-banner]').isVisible(),false);
            assert.equal(await page.evaluate(()=>__requests.length),expected);
            assert.deepEqual(errors,[]);
            results.push('silent first start '+mode);
        }finally{await context.close();}
    }
    const {context,page,errors}=await setup(cases[0],{embedded:true,mode:'offline'});
    try{
        await page.locator('[data-action=solve]').click();
        const card=page.locator('[data-xxt-question-feedback]');
        await card.waitFor();
        assert.match(await card.locator('strong').innerText(),/^章节 · 发现未适配题目$/);
        assert.equal(await page.evaluate(()=>__requests.length),0);
        assert.deepEqual(errors,[]);
        results.push('cross-origin chapter preview forwards the structure');
    }finally{await context.close();}
    await writeFile(resolve(out,'observations.json'),JSON.stringify(results,null,2)+'\n');
    console.log(results.length+' feedback and first-start update scenarios passed.');
}finally{
    await browser.close();
}
