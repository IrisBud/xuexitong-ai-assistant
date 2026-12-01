(() => {
    'use strict';
    const sections = {chapter:'章节',homework:'作业',exam:'考试'};
    const choice = (values, value) => values.includes(value) ? value : '';
    const tags = 'div section form fieldset legend article header h2 h3 h4 p span label ul ol li dl dt dd a button input textarea select option iframe img svg math canvas audio video table tbody tr td th summary details br pre code'.split(' ');
    const classes = 'TiMu ZYIndex Zy_TItle newZy_TItle Zy_ulTop Zy_ulTk fontLabel answerBg answer_p num_option num_option_dx qtDetail stem_answer questionLi singleQuesId mark_name colorShallow readComprehensionQues reading_answer reader_answer_tit read_type eidtDiv blankItemDiv tiankong blankItemInp textDIV InpDIV mark_read mark_item aiAreaContent question question-content options option option-item blank editor ueditor answer matching sortable draggable drag-item drop-zone'.split(' ');
    const attributes = 'onclick onchange onfocus oninput id name value data qid qtype typename contenteditable disabled readonly tabindex draggable for aria-label aria-checked aria-selected data-type data-value'.split(' ');
    const inputTypes = 'radio checkbox hidden text number password file search button submit reset range email tel url'.split(' ');
    const roles = 'radio checkbox button textbox listbox option combobox group slider'.split(' ');
    const kinds = '单选题 多选题 判断题 填空题 简答题 论述题 阅读理解 阅读理解题 选词填空 完形填空 编程题 计算题 连线题 排序题 拖拽题 名词解释 资料分析 其它 其他'.split(' ');
    const handlers = 'addChoice clickChoice chooseAnswer selectAnswer changeAnswer saveAnswer'.split(' ');
    const allowed = (values,list) => Array.isArray(list) ? values.filter(value=>list.slice(0,40).includes(value)) : [];

    function describe(root) {
        const tree = [];
        function scan(node,depth) {
            if(depth>10||tree.length>=140||!choice(tags,node.localName))return;
            const tag=node.localName;
            const names=attributes.filter(name=>node.hasAttribute(name));
            const type=tag==='input'?choice(inputTypes,node.type):'';
            const role=choice(roles,node.getAttribute('role'));
            const markers=['qtype','typename'].map(name=>node.getAttribute(name)?.trim()).map(value=>choice(kinds,value));
            const code=node.getAttribute('onclick')?.match(/^\s*(?:return\s+)?([a-zA-Z]+)\s*\(/)?.[1];
            const groupedClasses=classes.filter(name=>node.classList.contains(name));
            const control=choice(handlers,code);
            const row={depth,tag};
            if(groupedClasses.length)row.classes=groupedClasses;
            if(names.length)row.attributes=names;
            if(type)row.input=type;
            if(role)row.role=role;
            if(markers.some(Boolean))row.kinds=markers.filter(Boolean);
            if(control)row.handler=control;
            tree.push(row);
            if(['svg','math','canvas','audio','video','iframe','textarea','option'].includes(tag))return;
            for(const child of node.children){
                if(tree.length>=140)break;
                scan(child,depth+1);
            }
        }
        if(root?.nodeType===1&&root.isConnected)scan(root,0);
        return tree;
    }
    function collect(entries) {
        const roots=[...new Set(entries.map(entry=>entry.element))].slice(0,3);
        return {count:entries.length,questions:roots.map(describe)};
    }
    function normalize(report) {
        if(!Number.isInteger(report?.count)||report.count<1||report.count>1000||!Array.isArray(report.questions))return null;
        const questions=report.questions.slice(0,3).filter(Array.isArray).map(tree=>tree.slice(0,140).flatMap(row=>{
            const tag=choice(tags,row?.tag),depth=row?.depth;
            if(!tag||!Number.isInteger(depth)||depth<0||depth>10)return [];
            const result={depth,tag};
            for(const [key,values] of [['classes',classes],['attributes',attributes],['kinds',kinds]]){
                const list=allowed(values,row[key]);
                if(list.length)result[key]=list;
            }
            for(const [key,values] of [['input',inputTypes],['role',roles],['handler',handlers]]){
                const value=choice(values,row[key]);
                if(value)result[key]=value;
            }
            return [result];
        }));
        return {count:report.count,questions};
    }

    function create() {
        const card=document.createElement('aside'),heading=document.createElement('strong'),instructions=document.createElement('ol');
        card.dataset.xxtQuestionFeedback='true';
        card.className='xxt-question-feedback';
        card.hidden=true;
        heading.setAttribute('role','status');
        const close=document.createElement('button');
        close.type='button';close.textContent='×';close.className='xxt-update-close';
        close.setAttribute('aria-label','关闭题目反馈');
        const details=document.createElement('details'),summary=document.createElement('summary');
        summary.textContent='反馈步骤与采集信息';
        const preview=document.createElement('textarea');
        preview.readOnly=true;preview.rows=5;preview.setAttribute('aria-label','题目结构报告');
        details.append(summary,instructions,preview);
        const actions=document.createElement('div');
        actions.className='xxt-question-feedback-actions';
        const copy=document.createElement('button'),download=document.createElement('button');
        copy.type=download.type='button';
        copy.textContent='复制报告';download.textContent='下载报告';
        const issue=document.createElement('a');
        issue.target='_blank';issue.rel='noopener noreferrer';issue.textContent='打开 GitHub 反馈';
        actions.append(copy,download,issue);
        const status=document.createElement('small');status.setAttribute('role','status');
        const note=document.createElement('small');
        note.textContent='GitHub 反馈公开可见。请遮住截图中的个人资料、课程链接及作答。考试内容请按学校要求分享。';
        card.append(heading,close,actions,status,details,note);

        let current='', dismissed='', filename='';
        const selectReport=()=>{details.open=true;preview.focus();preview.select();};
        copy.onclick=async()=>{
            const text=preview.value;
            try{
                await navigator.clipboard.writeText(text);
                if(preview.value===text)status.textContent='报告已复制，到 GitHub 粘贴即可。';
            }catch{
                if(preview.value!==text)return;
                selectReport();
                status.textContent='报告已选中，按 Ctrl+C 复制，或点「下载报告」。';
            }
        };
        download.onclick=()=>{
            const url=URL.createObjectURL(new Blob([preview.value],{type:'text/plain;charset=utf-8'}));
            const link=document.createElement('a');link.href=url;link.download=filename;
            link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
            status.textContent='请在 GitHub 反馈中附上报告。';
        };
        close.onclick=()=>{
            dismissed=current;card.hidden=true;
            card.closest('[data-xxt-codex-panel]')?.querySelector('[data-action="start"]')?.focus({preventScroll:true});
        };
        function show(section,report,context=''){
            if(!Object.hasOwn(sections,section))return;
            const safe=normalize(report);
            if(!safe)return;
            const label=sections[section],version=globalThis.XxtRelease.version;
            const signature=JSON.stringify({section,context,...safe});
            if(signature===current)return;
            current=signature;
            if(signature===dismissed){card.hidden=true;return;}
            heading.textContent=label+' · 发现未适配题目';
            const steps=[
                '复制或下载当前题目的结构报告。',
                '打开 GitHub 反馈，把报告贴到正文或上传文件。需要时附上完整题干、选项和作答区的截图。',
                '点「Submit new issue」，可在同一个 Issue 查看回复。'
            ];
            instructions.replaceChildren(...steps.map(text=>Object.assign(document.createElement('li'),{textContent:text})));
            const prefix='## '+label+'题型反馈\n\n脚本版本 '+version+'\n发现 '+safe.count+' 道待适配题目\n\n';
            const outline=safe.questions.map((tree,index)=>{
                const rows=tree.map(({depth,tag,classes=[],attributes=[],input,role,kinds=[],handler})=>
                    '  '.repeat(depth)+[tag,...classes.map(name=>'.'+name),...attributes.map(name=>'['+name+']'),
                        input&&'type='+input,role&&'role='+role,...kinds,handler&&handler+'()'].filter(Boolean).join(' '));
                return '样本 '+(index+1)+'\n'+rows.join('\n');
            }).join('\n\n');
            preview.value=prefix+(outline?'~~~text\n'+outline+'\n~~~':'当前报告只有板块和题目数量。');
            filename='xxt-question-'+section+'-'+version+'.txt';
            const params=new URLSearchParams({
                title:'['+label+'] 未适配题目',
                body:'请在这里粘贴采集报告，或上传 TXT 文件。'
            });
            issue.href='https://github.com/IrisBud/xuexitong-ai-assistant/issues/new?'+params;
            status.textContent='';
            details.open=false;
            card.hidden=false;
        }
        return {card,show};
    }
    globalThis.XxtQuestionFeedback={create,collect,normalize};
})();
