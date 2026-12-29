import {chromium} from './browser-runtime.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const browser=await chromium.launch({channel:'msedge',headless:true});
try{
for(const path of process.argv.slice(2)){
 const bundle=readFileSync(path,'utf8'),old=path.startsWith('artifacts/xuexitong-');
 console.log(browser.version(),path);
 const p=await browser.newPage();
 await p.route('**/*',r=>r.fulfill({contentType:'text/html',body:'<body></body>'}));
 await p.goto('https://mooc1.chaoxing.com/mooc-ans/work/doHomeWorkNew');
 await p.addScriptTag({content:bundle});
 const result=await p.evaluate(async()=>{
 const form=document.createElement('div');document.body.append(form);
 const pixel=document.createElement('canvas');pixel.width=pixel.height=32;pixel.getContext('2d').fillRect(0,0,32,32);
 const src=pixel.toDataURL();
 form.innerHTML='<div class="fanyaMarking"><form id="submitForm"></form></div><div class="TiMu"><div class="Zy_TItle"><span class="newZy_TItle">单选题</span>图片</div><ul class="Zy_ulTop" aria-hidden="true"></ul></div>';
 for(const n of [1,2,3]){
 const box=document.createElement('div');box.className='questionLi singleQuesId';box.id='question'+n;box.setAttribute('typename','解答题');
 box.innerHTML='<h3 class="mark_name"><span class="colorShallow">解答题</span>'+('<img src="'+src+'">').repeat(n)+'</h3><div class="stem_answer"><div class="eidtDiv"><div><iframe id="ueditor_'+n+'"></iframe></div><textarea id="answer'+n+'" name="answer'+n+'"></textarea></div></div>';
 form.querySelector('form').append(box);
 }
 const types=()=>XxtHomeworkDom.scan(document).map(e=>e.question.type);
 const essays=types();form.querySelector('.eidtDiv').append(document.createElement('textarea'));
 const invalid=types()[0];
 for(const key of ['A','B','C','D'])form.querySelector('ul').insertAdjacentHTML('beforeend','<li role="radio"><span class="num_option choice123">'+key+'</span><a class="after"><img src="'+src+'" data-original="http://p.ananas.chaoxing.com/'+key+'.png"></a></li>');
 const original=window.fetch.bind(window),calls=[];window.fetch=async url=>{calls.push(url);return new Response(await (await original(src)).blob())};
 function extract(){return XxtCodexDom.extract(document)[0].question}
 
 const q=extract();let validation='ok',capture='ok';
 try{XxtCodexCore.validateQuestions([q])}catch(e){validation=e.message}
 try{const data=await XxtQuestionCapture.capture(form.querySelector('.TiMu'));if(!data.startsWith('data:image/'))throw Error('empty')}catch(e){capture=e.message}
 const img=form.querySelector('.after img');img.style.display='none';const hidden=!!extract().options[0].imageKey;
 img.dataset.original='http://chaoxing.com.example.org/test';let blocked=false;try{await XxtQuestionCapture.image(img)}catch(e){blocked=e.message.includes('无法读取')}
 return {essays,invalid,validation,keys:q.options.filter(o=>o.imageKey).length,capture,calls,hidden,blocked};
 });
 console.log(result);assert.equal(result.invalid,'unsupported');assert(!result.hidden&&result.blocked);
 assert.deepEqual(result.essays,Array(3).fill(old?'unsupported':'essay'));
 assert.equal(result.keys,old?0:4);assert.equal(result.validation,old?'选项无效或重复':'ok');
 assert.equal(result.capture,old?'题目图片地址无法读取':'ok');
 if(!old)assert.deepEqual(result.calls,['A','B','C','D'].map(k=>'https://p.ananas.chaoxing.com/'+k+'.png'));
 await p.close();
 for(const count of [300,375,512,513]){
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
 await page.addScriptTag({content:bundle});
 await page.locator('[data-choice-group="学习板块"][data-choice="homework"]').click({timeout:4000});
 await page.locator('[data-action=solve]').click();
 const out=page.locator('[data-xxt-codex-panel] pre');
 try{await page.waitForFunction(()=>/题目数量|第1题：/.test(document.querySelector('[data-xxt-codex-panel] pre').textContent),null,{timeout:12000})}catch{console.log(await out.textContent());throw Error('preview timeout')}
 const msg=await out.textContent(),calls=await page.evaluate(()=>batches);
 console.log(count,msg.slice(0,24),calls.length,calls.flat().length);
 if(old||count>512){assert(msg.includes(old?'256':'512'));assert.equal(calls.length,0)}
 else{assert(calls.every(c=>c.length<=16));assert.deepEqual(calls.flat(),Array.from({length:count},(_,i)=>'question'+(i+1)));assert(msg.includes('第'+count+'题：'))}
 }finally{await page.close()}
 }
}
}finally{await browser.close()}
