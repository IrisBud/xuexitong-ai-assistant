import {chromium} from './browser-runtime.mjs';import {readFile,mkdir,writeFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const hub=(await Promise.all(['src/platform.cjs','src/compat.cjs','src/course-directory.js','src/course-hub.js'].map(file=>readFile(new URL('../'+file,import.meta.url),'utf8')))).join('\n'),bundle=await readFile(new URL('../dist/xuexitong-ai-assistant.user.js',import.meta.url),'utf8'),out=new URL('../artifacts/course-hub/',import.meta.url);await mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true}),checks=[];let stored={},navigations=[];
const cards='<div id="courselistArea">'+['1','2'].map(id=>`<div class="course"><div class="course-info"><a class="color1" href="https://mooc2-ans.chaoxing.com/visit/stucoursemiddle?courseid=${id}&clazzid=c${id}&cpi=p${id}">合成课程${id}</a></div></div>`).join('')+'<div class="course"><span class="not-open-tip">课程已结束</span><div class="course-info"><a href="/visit/stucoursemiddle?courseid=3&clazzid=c3&cpi=p3">已结束</a></div></div></div>';
async function setup(){stored={unrelated:'preserve'};navigations=[];const ctx=await browser.newContext({viewport:{width:1280,height:900}});await ctx.addCookies([{name:'_uid',value:'12345',domain:'.chaoxing.com',path:'/'}]);await ctx.exposeBinding('__readTab',()=>stored);await ctx.exposeBinding('__saveTab',(_,value)=>{stored=structuredClone(value);});await ctx.addInitScript(()=>{window.__gm={'xxt-ai-enabled':false,'xxt-quiet-enabled':false};window.GM_getValue=(k,d)=>__gm[k]??d;window.GM_setValue=(k,v)=>__gm[k]=structuredClone(v);window.GM_getTab=cb=>__readTab().then(cb);window.GM_saveTab=(v,cb)=>__saveTab(v).then(()=>cb?.());window.GM_xmlhttpRequest=()=>{throw Error('Unexpected network / AI request')};window.unsafeWindow=window;window.__clicked=[];document.addEventListener('click',e=>{if(e.target.matches?.('.posCatalog_name'))__clicked.push(e.target.textContent);});});await ctx.route('**/*',route=>{const url=new URL(route.request().url());let html;if(url.hostname==='i.chaoxing.com')html='<aside><div class="label-item" id="first1" role="menuitem">课程</div><div class="label-item" id="first2" role="menuitem">笔记</div></aside><iframe id="frame_content" src="https://mooc2-ans.chaoxing.com/visit/interaction"></iframe>';else if(url.pathname==='/visit/interaction')html=cards;else if(url.pathname==='/visit/stucoursemiddle'){navigations.push(url.href);const target=`https://mooc2-ans.chaoxing.com/mycourse/studentstudy?courseId=${url.searchParams.get('courseid')}&clazzid=${url.searchParams.get('clazzid')}&cpi=${url.searchParams.get('cpi')}`;return route.fulfill({contentType:'text/html; charset=utf-8',body:`<script>location.replace(${JSON.stringify(target)})</script>`});}else html='<div class="prev_title">合成演示（无真实课程）</div><div id="coursetree"><div class="posCatalog_select posCatalog_active"><span class="posCatalog_name">章节甲</span><span class="icon_Completed"></span></div><div class="posCatalog_select"><span class="posCatalog_name">章节乙</span><span class="icon_Completed"></span></div></div>';return route.fulfill({headers:{'origin-agent-cluster':'?0'},contentType:'text/html; charset=utf-8',body:html});});return ctx;}
try{
 for(const initialView of ['chapters','tasks','wrong-course','delayed-entry','domain-isolated','domain-stop']){
  const ctx=await setup(),page=await ctx.newPage();
  const origin='https://mooc2-ans.chaoxing.com',directory='/mooc2-ans/mycourse/stu',chapterList='/mooc2-ans/mycourse/studentcourse';
  const isolated=initialView.startsWith('domain-');
  const clusterHeaders={'origin-agent-cluster':'?0'};
  let menuClicks=0,chapterClicks=[];
  await ctx.exposeBinding('__chapterMenu',()=>{menuClicks++;});
  await ctx.exposeBinding('__chapterOpen',(_,id)=>{chapterClicks.push(String(id));});
  await ctx.route('**/visit/stucoursemiddle?**',r=>{
   const url=new URL(r.request().url());navigations.push(url.pathname);
   return r.fulfill({headers:{'origin-agent-cluster':'?0'},contentType:'text/html',body:`<script>location.replace(${JSON.stringify(origin+directory+url.search)})</script>`});
  });
  await ctx.route('**/mooc2-ans/mycourse/stu?**',r=>{
   const url=new URL(r.request().url());
   const target=chapterList+url.search;
   const frame=initialView==='chapters'?target:initialView==='wrong-course'
    ?chapterList+'?courseid=999&clazzid=c1&cpi=p1':'/fixture-task-list';
   return r.fulfill({headers:clusterHeaders,contentType:'text/html; charset=utf-8',body:`
    <nav><a href="#" title="任务" data-url="/fixture-task-list">任务</a>
    <a id="chapter-menu" href="javascript:void(0)" title="章节" data-url="${chapterList}">章节</a>
    <a href="#" title="章节" data-url="https://example.invalid${chapterList}">章节</a></nav>
    <iframe id="frame_content-zj" width="700" height="500" src="${frame}"></iframe>
    <script>if(${isolated})document.domain='chaoxing.com';document.querySelector('#chapter-menu').onclick=()=>{void __chapterMenu();if(${initialView==='delayed-entry'}&&!window.__allowDirectory)return;setTimeout(()=>{
     document.querySelector('iframe').src=${JSON.stringify(target)};
    },450);};</script>`});
  });
  await ctx.route('**/mooc2-ans/mycourse/studentcourse?**',r=>{
   const url=new URL(r.request().url()),target='https://mooc1.chaoxing.com/mycourse/studentstudy?chapterId=11&'+url.search.slice(1);
   return r.fulfill({headers:clusterHeaders,contentType:'text/html; charset=utf-8',body:`<div id="fanyaChapter"><div class="catalog_level">
    <div class="chapter_item" id="cur10"><div class="catalog_title" role="link"><div class="newCatalog_name"><a class="clicktitle">分组</a></div></div></div>
    <div class="chapter_item" id="cur12" onclick="toOld('12')"><div class="catalog_title" role="link"><div class="inputCheck fl"><span class="catalog_state icon_yiwanc"></span></div><div class="newCatalog_name"><a class="clicktitle">1.1 已完成</a></div></div></div>
    <div class="chapter_item" id="cur13" onclick="toOld('13')"><div class="catalog_title" role="link" aria-disabled="true"><span class="orangeNew">1</span><div class="newCatalog_name"><a class="clicktitle">1.2 已锁定</a></div></div></div>
    <div class="chapter_item" id="cur11" onclick="toOld('11','1','c1',0)"><div class="catalog_title" role="link"><div class="newCatalog_name"><a class="clicktitle">2.1 待完成</a></div><div class="catalog_task"><div class="knowledgeJobCount"><span class="catalog_points_yi">1</span></div></div></div></div></div></div>
    <script>async function toOld(id){await __chapterOpen(id);top.location=${JSON.stringify(target)};}</script>`});
  });
  await page.goto('https://i.chaoxing.com/base');await page.addScriptTag({content:hub});
  await page.frames().find(f=>f.url().includes('/visit/interaction')).addScriptTag({content:hub});
  await page.locator('[data-hub-courses] input').first().check();
  if(initialView==='tasks')await page.locator('[data-hub-courses] input').nth(1).check();
  await page.locator('[data-hub-start]').click();await page.waitForURL('**/mooc2-ans/mycourse/stu?**');
  if(initialView==='delayed-entry')await page.clock.install({time:Date.now()});
  await page.addScriptTag({content:bundle});
  if(isolated){
   const frame=await page.waitForEvent('framenavigated',{predicate:f=>f.url().includes(chapterList)});
   assert.equal(await page.locator('#frame_content-zj').evaluate(node=>node.contentDocument===null),true);
   if(initialView==='domain-stop'){
    await page.getByRole('button',{name:'停止队列',exact:true}).click();
    await frame.addScriptTag({content:bundle});
    await page.waitForTimeout(1400);
    assert.equal(stored.xxtCourseQueue.state,'stopped');
    assert.deepEqual(chapterClicks,[]);
    checks.push('stop-before-isolated-frame-ready-prevents-navigation');
    await ctx.close();
    continue;
   }
   await frame.addScriptTag({content:bundle});
  }
  if(initialView==='delayed-entry'){
   const resume=page.getByRole('button',{name:'继续队列',exact:true});
   await page.waitForFunction(()=>document.querySelector('[data-hub-directory-notice]')?.textContent.includes('正在等待章节目录'));
   await page.clock.fastForward(22000);
   await resume.waitFor({state:'visible'});
   assert.deepEqual(chapterClicks,[]);
   assert.equal(stored.xxtCourseQueue.index,0);
   await page.evaluate(()=>{window.__allowDirectory=true;});
   await resume.click();
  }
  await page.waitForURL('**/mycourse/studentstudy?chapterId=11&**');
  assert.deepEqual(navigations,['/visit/stucoursemiddle']);
  assert.equal(menuClicks,{chapters:0,'delayed-entry':2}[initialView]??1);
  assert.deepEqual(chapterClicks,['11']);
  assert.equal(stored.xxtCourseQueue.index,0);assert.deepEqual(stored.xxtCourseQueue.results,[]);
  await page.addScriptTag({content:hub});
  await page.evaluate(()=>{window.__started=0;XxtCourseHub.attach(document.body,{catalog:()=>[],canStart:()=>true,start:()=>__started++,stop:()=>{}});});
  await page.waitForFunction(()=>__started===1);
  if(initialView==='tasks'){
   await page.evaluate(()=>XxtCourseHub.courseComplete([{completion:'pending'}]));
   assert.equal(stored.xxtCourseQueue.index,0);
   await page.evaluate(()=>XxtCourseHub.courseComplete([{completion:'completed'}]));
   await page.waitForURL('**/mooc2-ans/mycourse/stu?courseid=2&**');
   assert.deepEqual(stored.xxtCourseQueue.results,[{index:0,state:'completed'}]);
   await page.addScriptTag({content:bundle});
   await page.waitForURL('**/mycourse/studentstudy?chapterId=11&courseid=2&**');
   assert.equal(menuClicks,2);
   assert.deepEqual(chapterClicks,['11','11']);
  }
  checks.push(initialView+'-directory-native-chapter-entry-and-same-tab-resume');await ctx.close();
 }
 {const ctx=await setup(),page=await ctx.newPage();await page.goto('https://i.chaoxing.com/base');await page.addScriptTag({content:hub});const frame=page.frames().find(f=>f.url().includes('/visit/interaction'));assert(frame);await frame.addScriptTag({content:hub});await page.waitForFunction(()=>document.querySelectorAll('[data-hub-courses] li').length===2);checks.push('real-cross-origin-frame-publish-to-parent-native-cards-ended-excluded');await page.locator('[data-hub-courses] input').nth(0).check();await page.locator('[data-hub-courses] input').nth(1).check();await page.locator('[data-hub-courses] li').nth(1).getByRole('button',{name:'上移'}).click();assert.equal(await page.locator('[data-hub-courses] li').nth(1).locator('small').textContent(),'队列第 1 门');await page.screenshot({path:new URL('personal-queue.png',out).pathname.slice(1),fullPage:true});await page.getByRole('button',{name:'开始所选课程',exact:true}).click();await page.waitForURL('**/mycourse/studentstudy?courseId=2&*');assert.equal(stored.xxtCourseQueue.items[0].key,'2/c2');assert.equal(stored.unrelated,'preserve');assert.equal(navigations.length,1);checks.push('explicit-selection-reorder-saved-before-native-navigation');await page.addScriptTag({content:hub});await page.evaluate(()=>{window.__started=0;XxtCourseHub.attach(document.body,{catalog:()=>[],canStart:()=>true,start:()=>__started++,stop:()=>{},skip:()=>{}});});await page.waitForFunction(()=>__started===1);await page.evaluate(()=>XxtCourseHub.courseComplete([{completion:'completed'}]));await page.waitForURL('**/mycourse/studentstudy?courseId=1&*');assert.equal(stored.xxtCourseQueue.index,1);assert.equal(stored.xxtCourseQueue.results[0].state,'completed');assert.equal(navigations.length,2);checks.push('same-tab-cross-page-next-course-after-positive-directory-completion');await ctx.close();}
 {const ctx=await setup(),page=await ctx.newPage();await page.goto('https://mooc2-ans.chaoxing.com/mycourse/studentstudy?courseId=1&clazzid=c1&cpi=p1');await page.addScriptTag({content:bundle});await page.locator('[data-workspace-tab=course]').click();await page.locator('[data-xxt-hub] summary').first().click();await page.getByRole('button',{name:'章节乙',exact:true}).click();assert.deepEqual(await page.evaluate(()=>__clicked),['章节乙']);assert.equal(navigations.length,0);assert.equal(stored.xxtCourseQueue,undefined);await page.screenshot({path:new URL('study-directory.png',out).pathname.slice(1)});await page.setViewportSize({width:390,height:844});await page.screenshot({path:new URL('study-directory-390.png',out).pathname.slice(1)});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));checks.push('full-bundle-directory-native-click-without-starting-or-creating-course-queue');await ctx.close();}
 {const ctx=await setup(),page=await ctx.newPage();await page.goto('https://mooc2-ans.chaoxing.com/mycourse/studentstudy?courseId=1&clazzid=c1&cpi=p1');await page.addScriptTag({content:hub});const values=await page.evaluate(()=>{let now=Date.now();Date.now=()=>now;__gm['xxt-hub-video-gap']=5;const first={ended:false},next={ended:false};const a=XxtCourseHub.mediaGate(first);first.ended=true;XxtCourseHub.mediaEnded();const b=XxtCourseHub.mediaGate(next);now+=6000;const c=XxtCourseHub.mediaGate(next);return[a,b,c];});assert.deepEqual(values,[false,true,false]);checks.push('video-gap-counts-once-between-finished-and-next-media');await ctx.close();}
 {const ctx=await setup();let hash=2166136261;for(const char of '12345')hash=Math.imul(hash^char.charCodeAt(0),16777619);stored={xxtCourseQueue:{v:1,account:(hash>>>0).toString(16),at:Date.now(),items:[{key:'1/c1',cpi:'p1',title:'合成课程1',href:'https://mooc2-ans.chaoxing.com/visit/stucoursemiddle?courseid=1&clazzid=c1&cpi=p1'}],index:0,state:'running',results:[]}};const page=await ctx.newPage();await page.goto('https://mooc2-ans.chaoxing.com/mycourse/studentstudy?courseId=1&clazzid=c1&cpi=p1');await page.addScriptTag({content:bundle});await page.waitForFunction(()=>sessionStorage.getItem('xxt-auto:https://mooc2-ans.chaoxing.com/1/c1')==='1');await page.locator('[data-action="stop"]').click();await page.waitForTimeout(100);assert.equal(stored.xxtCourseQueue.state,'stopped');assert.equal(await page.evaluate(()=>sessionStorage.getItem('xxt-auto:https://mooc2-ans.chaoxing.com/1/c1')),null);checks.push('full-bundle-queue-start-and-native-stop-clear-both-leases');await ctx.close();}
 {const ctx=await setup(),page=await ctx.newPage();await page.goto('https://mooc2-ans.chaoxing.com/mycourse/studentstudy?courseId=1&clazzid=c1&cpi=p1');await page.evaluate(()=>{document.body.innerHTML='<div id="coursetree"><div class="posCatalog_select posCatalog_active"><span class="posCatalog_name">甲</span><span class="orangeNew">1</span></div><div class="posCatalog_select"><span class="posCatalog_name">乙</span><span class="orangeNew">1</span></div></div><ul><li id="dct1" cardid="video">视频</li><li id="dct2" cardid="quiz">学习检测</li></ul><button id="native-next">下一节</button>';window.__cards=0;window.__next=0;document.querySelectorAll('[cardid]').forEach(n=>n.onclick=()=>__cards++);document.querySelector('#native-next').onclick=()=>{__next++;document.querySelector('.posCatalog_active').classList.remove('posCatalog_active');document.querySelectorAll('.posCatalog_select')[1].classList.add('posCatalog_active');};});await page.addScriptTag({content:bundle});await page.locator('[data-workspace-tab=course]').click();await page.locator('[data-xxt-hub] summary').first().click();await page.getByRole('button',{name:'跳过当前章节',exact:true}).click();await page.waitForFunction(()=>__next===1);await page.locator('[data-action="stop"]').click();assert.equal(await page.evaluate(()=>__cards),0);assert.equal(await page.locator('.orangeNew').count(),2);assert(await page.evaluate(()=>Object.entries(__gm).some(([key,value])=>key.startsWith('xxt-skipped:')&&Array.isArray(value)&&value.some(x=>x.reason.includes('用户主动跳过')))));checks.push('full-bundle-explicit-skip-bypasses-all-cards-records-review-keeps-task-markers');await ctx.close();}
 await writeFile(new URL('bridge-verification.json',out),JSON.stringify({scope:'Synthetic native pages, cross-origin frames, model calls forbidden and GM tab persistence mock. No live platform action or grade.',checks},null,2));console.log(JSON.stringify({passed:checks.length,checks}));
}finally{await browser.close();}
