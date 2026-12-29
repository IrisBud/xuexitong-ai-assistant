import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {chromium} from './browser-runtime.mjs';
const root=resolve(import.meta.dirname,'..'),out=resolve(root,process.env.XXT_HOMEWORK_OUTPUT||'output/playwright/homework');await mkdir(out,{recursive:true});
const bundle=await readFile(process.env.XXT_HOMEWORK_BUNDLE||resolve(root,'dist/xuexitong-ai-assistant.user.js'),'utf8');
const selected=process.env.XXT_HOMEWORK_CASE,legacy=process.env.XXT_HOMEWORK_LEGACY==='1';
const samples=await Promise.all(['boolean.html','calculation.html','save.html','submit.html'].map(async n=>({html:{value:await readFile(resolve(root,'tests/fixtures/homework',n),'utf8'),truncated:false}})));
const html=`<style>body{font:16px sans-serif;margin:24px}.fanyaMarking{width:700px}.questionLi{padding:15px}.edui-editor-toolbarbox,.edui-editor-bottomContainer{display:none}.eidtDiv iframe{width:660px;height:130px}.eidtDiv textarea{display:none}.answerBg{height:45px;cursor:pointer}.num_option{display:inline-block;padding:10px}.check_answer{background:#1677ff;color:white}img{width:180px;height:60px}.subNav a{display:inline-block;padding:12px;background:#def}</style><div class="subNav"><div id="submitFocus">${samples[2].html.value}${samples[3].html.value}</div></div><div class="fanyaMarking TiMu"><form id="submitForm">${samples[0].html.value}${samples[1].html.value}</form></div>`;
const browser=await chromium.launch({channel:'chrome',headless:true}),observations=[];
async function scenario(name,options={},check){
 if(selected&&name!==selected)return;
 const context=await browser.newContext({viewport:{width:1400,height:1000}}),p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await context.route('**/*',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:html}));
 await p.goto('https://mooc1.chaoxing.com/mooc-ans/mooc2/work/dowork?courseId=synthetic-course&classId=synthetic-class&cpi=synthetic-person&workId=synthetic-work');
 await p.evaluate(async options=>{
  if(options.platformPre){const style=document.createElement('style');style.textContent='pre{background:rgb(248,248,248)!important;border:1px solid #eee!important;padding:16px!important}';document.head.append(style);}
  window.unsafeWindow=window;window.__visible=true;document.hasFocus=()=>true;Object.defineProperty(document,'visibilityState',{get:()=>__visible?'visible':'hidden'});
  const config={provider:'custom',protocol:'chat',baseUrl:'https://model.synthetic.invalid/v1',model:'fixture-only',key:'fixture-only',maxTokens:8192,jsonMode:false,reasoning:''};
  window.__gm={'xxt-quiet-enabled':false,'xxt-ai-enabled':true,'xxt-ai-config':config,'xxt-ai-vision-enabled':true,'xxt-ai-vision-config':config,'xxt-purpose-schema':true};
  window.GM_getValue=(k,d)=>Object.hasOwn(__gm,k)?__gm[k]:d;window.GM_setValue=(k,v)=>__gm[k]=v;
  window.__counts={models:0,save:0,submit:0,write:0,sync:0,choice:0};
  window.GM_xmlhttpRequest=spec=>{let cancelled=false;__counts.models++;const timer=setTimeout(()=>{if(cancelled)return;const payload=JSON.parse(spec.data),content=payload.messages[0].content,text=Array.isArray(content)?content[0].text:content;const qs=JSON.parse(text.split('\n题目：')[1].split('\n之前的平台反馈')[0]);const answers=qs.map(q=>({id:q.id,choices:q.type==='boolean'?[window.__different?'B':'A']:[],...(q.type==='essay'?{texts:['第一行\n第二行']}:q.type==='blank'?{texts:Array.from({length:q.slots},(_,i)=>['甲；含标点','乙&<','丙'][i])}:{}),readable:true,confidence:1,explanation:'synthetic fixture'}));spec.onload({status:200,responseText:JSON.stringify({choices:[{message:{content:JSON.stringify({answers})}}]})});},options.slow?1200:20);return{abort(){cancelled=true;clearTimeout(timer);spec.onabort?.();}};};
  const c=document.createElement('canvas');c.width=240;c.height=80;const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,240,80);ctx.fillStyle='black';ctx.font='20px sans-serif';ctx.fillText('Synthetic question image',3,35);const img=c.toDataURL('image/png');
  for(const image of document.querySelectorAll('img')){image.src=img;await image.decode();}
  window.UE={instants:{}};
  const field=document.querySelector('.eidtDiv textarea'),frame=document.querySelector('.eidtDiv iframe');frame.contentDocument.body.contentEditable='true';frame.contentDocument.body.innerHTML=options.draft?'<p>人工草稿</p>':'<p><br></p>';
  UE.instants.editor={key:field.id,textarea:field,iframe:frame,body:frame.contentDocument.body,isReady:false,setContent(v){__counts.write++;this.body.innerHTML=v;},getContent(){return this.body.innerHTML;},sync(){__counts.sync++;field.value=this.getContent();},fireEvent(){}};
  window.__slotWrites=[];
  for(const b of document.querySelectorAll('#submitFocus a'))b.onclick=()=>{const isSubmit=b.classList.contains('completeBtn');__counts[isSubmit?'submit':'save']++;if(options.noToast)return;const toast=document.createElement('p');toast.textContent=isSubmit?'提交成功!':'保存成功!';document.body.append(toast);};
  if(options.programming){
   window.__programmingWrites=[];
   window.__programmingPrompt=null;
   window.__programmingSource='#include <stdio.h>\nint main(void){printf("<&>\\n");return 0;}';
   window.__programmingCode='#include <stdio.h>\nint main(void) {\n    printf("<&>\\n");\n    return 0;\n}';
   window.GM_xmlhttpRequest=spec=>{
    __counts.models++;
    const prompt=JSON.parse(spec.data).messages[0].content;
    const questions=JSON.parse(prompt.split('\n题目：')[1].split('\n之前的平台反馈')[0]);
    __programmingPrompt={questions,asksForSource:prompt.includes('一项完整源代码')&&prompt.includes('未指定时使用标准 C')};
    const answers=questions.map((q,index)=>({
     id:q.id,choices:[],texts:[options.programmingWrongLanguage&&index===0?'#!/usr/bin/env python3\nprint(123)':'~~~c\r\n'+__programmingSource.replace('return 0','return '+index)+'\r\n~~~'],
     readable:true,confidence:1,explanation:'synthetic programming fixture'
    }));
    const timer=setTimeout(()=>spec.onload({status:200,responseText:JSON.stringify({
     choices:[{message:{content:JSON.stringify({answers})}}]
    })}),20);
    return{abort(){clearTimeout(timer);spec.onabort?.();}};
   };
   const form=document.querySelector('#submitForm');
   form.replaceChildren();
   for(let index=0;index<8;index++){
    const suffix=900020+index, question=document.createElement('div');
    question.id='question'+suffix;
    question.className='questionLi singleQuesId';
    question.setAttribute('typename','编程题');
    question.setAttribute('aria-label','题目 '+(index+1)+'.');
    question.innerHTML='<h3 class="mark_name">'+(index+1)+'. <span class="colorShallow">(编程题)</span>'+
     '<p>Write a program: printf a marker and return the requested status.</p>'+
     '<table class="editor-table"><tr><td>输入</td><td>输出</td></tr><tr><td>3</td><td>示例 9</td></tr></table></h3>'+
     '<input type="hidden" name="answertype'+suffix+'">'+
     '<div class="stem_answer"><div class="eidtDiv"><div class="edui-editor"><div class="edui-editor-iframeholder">'+
     '<iframe id="ueditor_program_'+index+'"></iframe></div></div>'+
     '<textarea id="answer'+suffix+'" name="answer'+suffix+'"></textarea></div></div>';
    form.append(question);
    const iframe=question.querySelector('iframe'),textarea=question.querySelector('textarea'),body=iframe.contentDocument.body;
    body.contentEditable='true';
    body.innerHTML=options.programmingDraft&&index===7?'<pre>    human draft</pre>':'<p>&nbsp;</p>';
    textarea.value=body.innerHTML;
    UE.instants['program'+index]={
     key:textarea.id,textarea,iframe,body,
     setContent(html){__programmingWrites.push(index);body.innerHTML=html;},
     getContent(){return body.innerHTML;},
     sync(){textarea.value=options.programmingSyncLoss&&index===0?body.innerHTML.replace('&nbsp;',''):body.innerHTML;}
    };
   }
   return;
  }
  if(options.rich){
   const question=document.createElement('div');question.id='question900010';question.className='questionLi singleQuesId';
   question.innerHTML='<h3 class="mark_name">3. <span class="colorShallow">填空题</span>按空位作答</h3><div class="stem_answer"></div>';
   document.querySelector('#submitForm').append(question);
   for(const n of [3,1,2]){
    const row=document.createElement('div');row.className='blankItemDiv';const suffix=9000100+n;
    row.innerHTML='<span class="tiankong">第'+(options.duplicate&&n===3?2:n)+'空：</span><div class="blankItemInp"><div class="InpDIV" id="inpDiv'+suffix+'">展开编辑器</div><div class="textDIV" style="display:none"><textarea id="answerEditor'+suffix+'" hidden></textarea><iframe id="ueditor_slot_'+n+'" title="文本编辑器"></iframe></div></div>';
    question.querySelector('.stem_answer').append(row);
    const frame=row.querySelector('iframe'),textarea=row.querySelector('textarea'),body=frame.contentDocument.body;
    body.contentEditable='true';body.innerHTML=options.slotDraft&&n===2?'<p>人工填答</p>':'';textarea.value=body.innerHTML;
    UE.instants['slot'+n]={key:textarea.id,textarea,iframe:frame,body,setContent(value){__slotWrites.push(n);body.innerHTML=value;},getContent(){return body.innerHTML;},sync(){if(!(options.slotFail&&n===2))textarea.value=body.innerHTML;}};
    row.querySelector('.InpDIV').onclick=()=>{for(const item of question.querySelectorAll('.textDIV'))item.style.display='none';row.querySelector('.textDIV').style.display='';};
   }
  }
  const q=document.querySelector('.qtDetail').closest('.questionLi'),hidden=document.createElement('input');hidden.type='hidden';hidden.id='answer'+q.id.slice(8);q.append(hidden);
  for(const row of q.querySelectorAll('.answerBg'))row.onclick=()=>{__counts.choice++;for(const other of q.querySelectorAll('.num_option'))other.classList.remove('check_answer');row.querySelector('.num_option').classList.add('check_answer');hidden.value=row.querySelector('.answer_p').textContent==='对'?'true':'false';};
 },options);
 if(options.imageEssay)await p.evaluate(()=>{
  const title=document.querySelector('.eidtDiv').closest('.questionLi').querySelector('h3');
  title.querySelector('.colorShallow').textContent='(解答题, 10分)';
  title.querySelector('p').remove();
  title.append(title.querySelector('img').cloneNode());
 });
 await p.addScriptTag({content:bundle});
 const choice=(g,v)=>p.locator(`[data-choice-group="${g}"][data-choice="${v}"]`);
 await p.locator('[data-homework-modes]').waitFor();assert.equal(await p.locator('[data-xxt-codex-panel]').count(),1);
 await choice('学习板块','homework').click();
 try{await check(p,choice);assert.deepEqual(errors,[]);observations.push({name,passed:true});}finally{await context.close();}
}
const completed=async p=>p.waitForFunction(()=>document.querySelector('[data-xxt-codex-panel] pre').textContent.startsWith('已填写'));
try{
 await scenario('platform-pre-style-isolation',{platformPre:true},async p=>{const style=await p.locator('[data-xxt-codex-panel] .xxt-status-card pre').evaluate(el=>({color:getComputedStyle(el).color,background:getComputedStyle(el).backgroundColor,padding:getComputedStyle(el).padding,border:getComputedStyle(el).borderTopWidth,text:el.textContent}));assert.equal(style.background,legacy?'rgb(248, 248, 248)':'rgba(0, 0, 0, 0)');assert.equal(style.color,'rgb(244, 246, 251)');if(!legacy){assert.equal(style.padding,'0px');assert.equal(style.border,'0px');}await p.locator('[data-action=stop]').click();assert.match(await p.locator('.xxt-status-card pre').textContent(),/已停止作业操作/);await p.screenshot({path:resolve(out,'status-platform-pre.png'),animations:'disabled'});});
 for(const action of ['start','solve','homework-review'])await scenario('entry-guard-visible-'+action,{},async p=>{await p.evaluate(()=>document.hasFocus=()=>false);const prior=await p.locator('.xxt-status-card pre').textContent();await p.locator('[data-action='+action+']').click();if(legacy){await p.waitForTimeout(200);assert.equal(await p.locator('.xxt-status-card pre').textContent(),prior);}else await p.waitForFunction(()=>document.querySelector('.xxt-status-card pre').textContent.includes('失去前台焦点'));assert.equal(await p.evaluate(()=>__counts.models+__counts.choice+__counts.write+__counts.save+__counts.submit),0);});
 await scenario('full-default-fills-objective-only-no-finish',{},async(p,c)=>{assert.equal(await p.locator('[data-short-answer-settings]').isVisible(),false);await c('学习板块','chapter').click();assert.equal(await p.locator('[data-short-answer-settings]').isVisible(),true);await c('学习板块','homework').click();await p.evaluate(()=>__gm['xxt-short-answer-mode']='submit');await p.locator('[data-action=start]').click();await completed(p);const n=await p.evaluate(()=>__counts);assert.equal(n.choice,1);assert.equal(n.write+n.save+n.submit,0);assert(n.models>=1);await p.screenshot({path:resolve(out,'runtime-default.png'),animations:'disabled'});});
 for(const imageEssay of [false,true])await scenario(imageEssay?'image-essay-issue-4':'AI-essay-write-sync-without-finish',{imageEssay},async(p,c)=>{await c('主观题','ai').click();await p.locator('[data-action=start]').click();await completed(p);const n=await p.evaluate(()=>__counts);assert.equal(n.write,1);assert.equal(n.sync,1);assert.equal(n.save+n.submit,0);});
 await scenario('save-only-configured-AI-essay',{},async(p,c)=>{await c('主观题','ai').click();await c('作答后','save').click();await p.locator('[data-action=start]').click();await p.waitForFunction(()=>document.querySelector('[data-xxt-codex-panel] pre').textContent.includes('暂时保存成功'));assert.deepEqual(await p.evaluate(()=>[__counts.write,__counts.save,__counts.submit]),[1,1,0]);});
 await scenario('submit-only-explicit-all-answers',{},async(p,c)=>{await c('主观题','ai').click();await c('作答后','submit').click();await p.locator('[data-action=start]').click();await p.waitForFunction(()=>document.querySelector('[data-xxt-codex-panel] pre').textContent.includes('作业提交成功'));await p.locator('[data-action=start]').click();await p.waitForTimeout(300);assert.equal(await p.evaluate(()=>__counts.submit),1);});
 await scenario('two-independent-reviews-display-question-difference',{},async p=>{await p.locator('[data-action=start]').click();await completed(p);await p.evaluate(()=>__different=true);const review=p.locator('[data-action=homework-review]');await review.click();await p.waitForFunction(()=>document.querySelector('[data-homework-review-result]').textContent.startsWith('第1轮'));assert.match(await p.locator('[data-homework-review-details]').textContent(),/第1题：不一致/);await review.click();await p.waitForFunction(()=>document.querySelector('[data-homework-review-result]').textContent.startsWith('第2轮'));assert.deepEqual(await p.evaluate(()=>[__counts.choice,__counts.write,__counts.save,__counts.submit]),[1,0,0,0]);});
 await scenario('stop-slow-model-prevents-late-write',{slow:true},async p=>{await p.locator('[data-action=start]').click();await p.waitForFunction(()=>__counts.models>0);await p.locator('[data-action=stop]').click();await p.waitForTimeout(1400);assert.equal(await p.evaluate(()=>__counts.choice+__counts.write+__counts.save+__counts.submit),0);});
 await scenario('subjective-draft-preserved',{draft:true},async(p,c)=>{await c('主观题','ai').click();await p.locator('[data-action=start]').click();await p.waitForFunction(()=>document.querySelector('[data-xxt-codex-panel] pre').textContent.includes('已有作答'));assert.equal(await p.evaluate(()=>__counts.choice+__counts.write+__counts.save+__counts.submit),0);});
 await scenario('preview-does-not-fill-or-finish',{},async p=>{await p.locator('[data-action=solve]').click();await p.waitForFunction(()=>document.querySelector('[data-xxt-codex-panel] pre').textContent.startsWith('第1题：'));assert.equal(await p.evaluate(()=>__counts.choice+__counts.write+__counts.save+__counts.submit),0);});
 await scenario('missing-image-interface-no-model-or-write',{},async p=>{await p.evaluate(()=>__gm['xxt-ai-vision-enabled']=false);await p.locator('[data-action=start]').click();await p.waitForFunction(()=>document.querySelector('[data-xxt-codex-panel] pre').textContent.includes('图片接口'));assert.equal(await p.evaluate(()=>__counts.models+__counts.choice+__counts.write+__counts.save+__counts.submit),0);});
 await scenario('manual-edit-during-model-retained',{slow:true},async p=>{await p.locator('[data-action=start]').click();await p.waitForFunction(()=>__counts.models>0);await p.evaluate(()=>UE.instants.editor.body.textContent='请求期间人工修改');await p.waitForFunction(()=>document.querySelector('[data-xxt-codex-panel] pre').textContent.includes('作答内容在请求期间变化'));assert.equal(await p.evaluate(()=>__counts.choice+__counts.write+__counts.save+__counts.submit),0);});
 await scenario('mode-switch-cancels-late-model',{slow:true},async(p,c)=>{await p.locator('[data-action=start]').click();await p.waitForFunction(()=>__counts.models>0);await c('学习板块','chapter').click();await p.waitForTimeout(1400);assert.equal(await p.evaluate(()=>__counts.choice+__counts.write+__counts.save+__counts.submit),0);});
 for(const trigger of ['background','quiet','identity','captcha'])await scenario(trigger+'-prevents-late-write-and-no-auto-resume',{slow:true},async p=>{
  await p.locator('[data-action=start]').click();await p.waitForFunction(()=>__counts.models>0);
  await p.evaluate(trigger=>{
   if(trigger==='background'){__visible=false;document.dispatchEvent(new Event('visibilitychange'));}
   if(trigger==='quiet'){__gm['xxt-quiet-enabled']=true;XxtCodexCore.quietHoursAt=()=>true;}
   if(trigger==='identity')history.replaceState(null,'','?courseId=changed&cpi=changed&workId=changed');
   if(trigger==='captcha'){const form=document.createElement('form');form.id='challenge';form.innerHTML='<div class="yzmTips"><p>[9010] 操作异常，请输入图片中的验证码</p><input id="ucode" class="yzmInp" type="text" placeholder="输入验证码"><img id="ccc"><input class="submit" type="submit"></div>';document.body.append(form);}
  },trigger);await p.waitForTimeout(1450);
  if(trigger==='captcha'&&!legacy)assert.equal(await p.locator('[data-xxt-verification="captcha"] .xxt-verification-notice').isVisible(),true);
  assert.equal(await p.evaluate(()=>__counts.choice+__counts.write+__counts.save+__counts.submit),0);
  const calls=await p.evaluate(()=>__counts.models);
  await p.evaluate(()=>{__visible=true;__gm['xxt-quiet-enabled']=false;document.querySelector('#challenge')?.remove();document.dispatchEvent(new Event('visibilitychange'));});await p.waitForTimeout(350);assert.equal(await p.evaluate(()=>__counts.models),calls);
  if(trigger==='captcha'&&!legacy)assert.match(await p.locator('[data-xxt-verification="waiting"] .xxt-verification-notice').textContent(),/作答当前作业/);
 });
 if(!legacy){
  await scenario('programming-default-skips-subjective',{programming:true},async p=>{
   await p.locator('[data-action=start]').click();
   await p.waitForFunction(()=>document.querySelector('.xxt-status-card pre').textContent.includes('当前只有主观题'));
   assert.deepEqual(await p.evaluate(()=>[__counts.models,__programmingWrites.length,__counts.save,__counts.submit]),[0,0,0,0]);
  });
  await scenario('programming-preview-examples-and-code',{programming:true},async(p,c)=>{
   await c('主观题','ai').click();await p.locator('[data-action=solve]').click();
   await p.waitForFunction(()=>document.querySelector('.xxt-status-card pre').textContent.includes('第8题'));
   const result=await p.evaluate(()=>({...__programmingPrompt,writes:__programmingWrites.length,status:document.querySelector('.xxt-status-card pre').textContent}));
   assert.equal(result.asksForSource,true);
   assert.equal(result.questions.length,8);
   assert(result.questions.every(q=>q.type==='essay'&&q.answerFormat==='code'&&q.codeLanguage==='C'&&q.slots===1&&/输入\s+输出\s+3\s+示例 9/.test(q.text)));
   assert.match(result.status,/\n    printf\("<&>\\n"\);\n    return 7;/);
   assert(!result.status.includes('~~~'));assert.equal(result.writes,0);
  });
  await scenario('programming-fill-native-editors-and-save',{programming:true},async(p,c)=>{
   await c('主观题','ai').click();await c('作答后','save').click();await p.locator('[data-action=start]').click();
   await p.waitForFunction(()=>document.querySelector('.xxt-status-card pre').textContent.includes('暂时保存成功'));
   assert.deepEqual(await p.evaluate(()=>{
    const editors=Object.entries(UE.instants).filter(([key])=>key.startsWith('program')).map(([,editor])=>editor);
    return [__programmingWrites,__counts.save,__counts.submit,editors.every((editor,index)=>{
     const code=editor.body.querySelector('pre > code[lang="C/C++"]');
     return code?.innerText.replaceAll('\u00a0',' ')===__programmingCode.replace('return 0','return '+index)&&editor.textarea.value===editor.body.innerHTML;
    })];
   }),[[0,1,2,3,4,5,6,7],1,0,true]);
   await p.locator('[data-action=homework-review]').click();
   await p.waitForFunction(()=>document.querySelector('[data-homework-review-result]').textContent.includes('一致8题'));
   assert.deepEqual(await p.evaluate(()=>[__programmingWrites.length,__counts.save,__counts.submit]),[8,1,0]);
  });
  await scenario('programming-preserves-existing-draft',{programming:true,programmingDraft:true},async(p,c)=>{
   await c('主观题','ai').click();await c('作答后','save').click();await p.locator('[data-action=start]').click();
   await p.waitForFunction(()=>document.querySelector('.xxt-status-card pre').textContent.includes('已有作答'));
   assert.deepEqual(await p.evaluate(()=>[UE.instants.program7.body.textContent,__programmingWrites.length,__counts.save,__counts.submit]),['    human draft',0,0,0]);
  });
  await scenario('programming-wrong-language-blocks-writing',{programming:true,programmingWrongLanguage:true},async(p,c)=>{
   await c('主观题','ai').click();await c('作答后','submit').click();await p.locator('[data-action=start]').click();
   await p.waitForFunction(()=>document.querySelector('.xxt-status-card pre').textContent.includes('第 1 题未返回符合题目语言的源代码'));
   assert.deepEqual(await p.evaluate(()=>[__programmingWrites.length,__counts.save,__counts.submit]),[0,0,0]);
  });
  await scenario('programming-sync-indent-loss-blocks-finish',{programming:true,programmingSyncLoss:true},async(p,c)=>{
   await c('主观题','ai').click();await c('作答后','submit').click();await p.locator('[data-action=start]').click();
   await p.waitForFunction(()=>document.querySelector('.xxt-status-card pre').textContent.includes('字段未同步'));
   assert.deepEqual(await p.evaluate(()=>[__programmingWrites,__counts.save,__counts.submit]),[[0],0,0]);
  });
  await scenario('rich-blanks-fill-native-slot-order',{rich:true},async p=>{await p.locator('[data-action=start]').click();await completed(p);assert.deepEqual(await p.evaluate(()=>__slotWrites),[1,2,3]);assert.deepEqual(await p.evaluate(()=>Object.keys(UE.instants).filter(k=>k.startsWith('slot')).sort().map(k=>UE.instants[k].body.textContent)),['甲；含标点','乙&<','丙']);assert.equal(await p.evaluate(()=>__counts.save+__counts.submit),0);});
  await scenario('rich-blanks-duplicate-label-and-draft-are-protected',{rich:true,duplicate:true},async p=>{await p.locator('[data-action=start]').click();await p.waitForFunction(()=>document.querySelector('.xxt-status-card pre').textContent.includes('未适配'));assert.deepEqual(await p.evaluate(()=>[__counts.models,__slotWrites.length]),[0,0]);});
  await scenario('rich-blanks-handwritten-draft-is-preserved',{rich:true,slotDraft:true},async p=>{await p.locator('[data-action=start]').click();await p.waitForFunction(()=>document.querySelector('.xxt-status-card pre').textContent.includes('已有作答'));assert.equal(await p.evaluate(()=>UE.instants.slot2.body.textContent),'人工填答');assert.deepEqual(await p.evaluate(()=>__slotWrites),[]);});
  await scenario('rich-blanks-sync-failure-stops-later-slots',{rich:true,slotFail:true},async(p,c)=>{await c('作答后','save').click();await p.locator('[data-action=start]').click();await p.waitForFunction(()=>document.querySelector('.xxt-status-card pre').textContent.includes('第 2 空'));assert.deepEqual(await p.evaluate(()=>__slotWrites),[1,2]);assert.equal(await p.evaluate(()=>__counts.save+__counts.submit),0);});
 }
 await scenario('missing-before-submit',{},async(p,c)=>{
  await c('主观题','ai').click();await c('作答后','submit').click();
  await p.evaluate(()=>document.querySelector('#submitFocus .completeBtn').classList.add('disabled'));
  const start=p.locator('[data-action=start]'), status=p.locator('[data-xxt-codex-panel] pre');
  await start.click();
  await p.waitForFunction(()=>document.querySelector('[data-xxt-codex-panel] pre').textContent.includes('按钮缺失'));
  assert.equal(await p.evaluate(()=>__counts.submit),0);
  await p.evaluate(()=>document.querySelector('#submitFocus .completeBtn').classList.remove('disabled'));
  await start.click();await p.waitForFunction(()=>document.querySelector('[data-xxt-codex-panel] pre').textContent.includes('提交成功'));
  assert.equal(await p.evaluate(()=>__counts.submit),1);
 });
 await writeFile(resolve(out,'runtime-observations.json'),JSON.stringify({scope:'Final dist userscript in synthetic course/model/UEditor/handlers; uses user DOM shape and real browser capture/events. No live homework, paid model, save/submit or grades.',observations},null,2));console.log(JSON.stringify({passed:observations.length,observations}));
}finally{await browser.close();}
