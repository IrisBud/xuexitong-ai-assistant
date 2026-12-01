/* The course shell and the chapter iframe may have different effective DOM origins. */
(() => {
    'use strict';
    const shellPath='/mooc2-ans/mycourse/stu';
    const listPath='/mooc2-ans/mycourse/studentcourse';
    const channel='xxt-course-directory-v1';
    const ticketPattern=/^[a-f0-9-]{36}$/i;
    const chapterPattern=/^cur\d+$/;

    function scope(url){
        const p=url.searchParams;
        const course=p.get('courseid')||p.get('courseId');
        const clazz=p.get('clazzid')||p.get('clazzId');
        const cpi=p.get('cpi');
        return course&&clazz&&cpi?{key:course+'/'+clazz,cpi}:null;
    }

    function visible(node){
        return !!node?.isConnected&&!node.closest('[hidden],[aria-hidden="true"]')&&node.getClientRects().length>0;
    }

    function pick(doc,allowExpand){
        const root=doc.querySelector('#fanyaChapter');
        if(!visible(root))return null;
        if(allowExpand){
            const toggle=[...root.querySelectorAll('a,button,[role="button"]')].find(node=>
                visible(node)&&!node.closest('[disabled],[aria-disabled="true"]')&&node.textContent.trim()==='展开全部章节');
            if(toggle)return {action:'expand',node:toggle};
        }
        let pending,unknown,completed;
        for(const row of root.querySelectorAll('.chapter_item[id^="cur"][onclick]')){
            if(!chapterPattern.test(row.id)||!/^\s*toOld\s*\(/.test(row.getAttribute('onclick')))continue;
            const node=row.querySelector(':scope > .catalog_title[role="link"] .newCatalog_name a.clicktitle');
            if(!visible(node)||node.closest('[aria-disabled="true"],[disabled],.lock,.locked')||node.target==='_blank')continue;
            const title=node.closest('.catalog_title');
            const count=title.querySelector('.knowledgeJobCount .catalog_points_yi,.orangeNew')?.textContent.trim()||'';
            const entry={action:'open',chapter:row.id,node};
            if(/^\d+$/.test(count)&&Number(count)>0)pending??=entry;
            else if(title.querySelector('.catalog_state.icon_yiwanc,.icon_Completed'))completed??=entry;
            else unknown??=entry;
        }
        return pending||unknown||completed||null;
    }

    function isOffer(data){
        return data?.channel===channel&&data.type==='offer'&&(
            data.action==='empty'||data.action==='expand'||
            data.action==='open'&&typeof data.chapter==='string'&&chapterPattern.test(data.chapter)
        );
    }

    function installFrame(){
        if(window===window.top||window.parent!==window.top)return;
        const here=new URL(location.href);
        if(here.pathname!==listPath||!XxtPlatform.isCourseUrl(here.href)||!document.referrer)return;
        const shell=new URL(document.referrer);
        const current=scope(here),expected=scope(shell);
        if(shell.origin!==here.origin||shell.pathname!==shellPath||!current||
            current.key!==expected?.key||current.cpi!==expected.cpi)return;

        let offer=null,consumed='';
        window.addEventListener('message',event=>{
            const data=event.data;
            if(event.source!==window.parent||event.origin!==shell.origin||document.hidden||
                data?.channel!==channel||typeof data.ticket!=='string'||!ticketPattern.test(data.ticket)||
                data.key!==current.key||data.cpi!==current.cpi||data.ticket===consumed)return;

            const allowExpand=data.allowExpand===true;
            if(data.type==='probe'){
                const entry=pick(document,allowExpand);
                offer=entry&&{...entry,ticket:data.ticket,at:Date.now(),allowExpand};
                window.parent.postMessage({channel,type:'offer',ticket:data.ticket,
                    action:entry?.action||'empty',chapter:entry?.chapter},shell.origin);
                return;
            }
            if(data.type!=='activate'||offer?.ticket!==data.ticket||offer.action!==data.action||
                offer.chapter!==data.chapter||Date.now()-offer.at>4000)return;

            const selected=pick(document,offer.allowExpand);
            if(selected?.node!==offer.node||selected.chapter!==offer.chapter)return;
            consumed=data.ticket;
            offer=null;
            selected.node.click();
        });
    }

    globalThis.XxtCourseDirectory={shellPath,listPath,channel,scope,pick,isOffer};
    installFrame();
})();
