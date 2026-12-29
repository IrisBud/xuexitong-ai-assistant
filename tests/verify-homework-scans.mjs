import {chromium} from './browser-runtime.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const browser=await chromium.launch({channel:'msedge',headless:true});
try{
{
 const path=process.env.XXT_HOMEWORK_BUNDLE||'dist/xuexitong-ai-assistant.user.js';
 const bundle=readFileSync(path,'utf8');
 console.log(browser.version(),path);
 for(const count of [32,64,128,256,375]){
 const page=await browser.newPage();
 try{
 const sample=readFileSync('tests/fixtures/homework/boolean.html','utf8').replace(/<img[^>]*>/g,'测试');
 const html='<div class="fanyaMarking"><form id="submitForm">'+Array.from({length:count},(_,i)=>sample.replaceAll('101',String(i+1)).replace('题目 1.', '题目 '+(i+1)+'.')).join('')+'</form></div>';
 await page.route('**/*',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:html}));
 await page.goto('https://mooc1.chaoxing.com/mooc-ans/mooc2/work/dowork?workId=test');
 await page.evaluate(()=>{
 const gm={'xxt-quiet-enabled':false,'xxt-ai-enabled':true,'xxt-ai-config':{provider:'custom',protocol:'chat',baseUrl:'https://model.synthetic.invalid/v1',model:'fixture-only',key:'fixture-only',maxTokens:8192,jsonMode:false,reasoning:''},'xxt-purpose-schema':true};
 window.GM_getValue=(k,d)=>gm[k]??d;window.GM_setValue=(k,v)=>gm[k]=v;window.batches=[];
 window.GM_xmlhttpRequest=spec=>{
 if(!spec.data)return {abort(){}};
 const content=JSON.parse(spec.data).messages[0].content,text=Array.isArray(content)?content[0].text:content;
 const qs=JSON.parse(text.split('\n题目：')[1].split('\n之前的平台反馈')[0]);
 batches.push(qs.map(q=>q.id));
 const answers=qs.map(q=>({id:q.id,choices:['A'],readable:true,confidence:1,explanation:'fixture'}));
 setTimeout(()=>spec.onload({status:200,responseText:JSON.stringify({choices:[{message:{content:JSON.stringify({answers})}}]})}),5);return{abort(){}};
 };
 });
 await page.evaluate(()=>{
   for(const row of document.querySelectorAll('.answerBg'))if(row.querySelector('.num_option').textContent==='A')row.querySelector('.num_option').classList.add('check_answer');
   const q=Element.prototype.querySelectorAll;
   window.scans=0;
   Element.prototype.querySelectorAll=function(sel){if(this.id==='submitForm'&&sel.includes('singleQuesId'))scans++;return q.call(this,sel)};
 });
 await page.addScriptTag({content:bundle});
 await page.locator('[data-choice-group="学习板块"][data-choice="homework"]').click({timeout:4000});

 await page.evaluate(()=>{window.scans=0;window.begin=performance.now()});
 await page.locator('[data-action=start]').click();
 await page.waitForFunction(()=>/已填写|未正确|未通过|请先人工/.test(document.querySelector('[data-xxt-codex-panel] pre').textContent),null,{timeout:180000});
 const result=await page.evaluate(()=>({scans,ms:Math.round(performance.now()-begin),status:document.querySelector('[data-xxt-codex-panel] pre').textContent}));
 assert.match(result.status,/已填写.*未执行额外保存或提交/);
 assert.ok(result.scans>0 && result.scans<=6,JSON.stringify(result));
 console.log(count,result);
 }finally{await page.close()}
 }
}
}finally{await browser.close()}
