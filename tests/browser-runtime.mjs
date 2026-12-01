import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.XXT_PLAYWRIGHT_PATH || 'playwright');
function browserOptions(options={}){
 options={...options};
 const value=process.env.XXT_BROWSER_CHANNEL;
 if(value==='chromium')delete options.channel;else if(value)options.channel=value;
 return options;
}
const launch=chromium.launch.bind(chromium);
const persistent=chromium.launchPersistentContext.bind(chromium);
async function useInstalledVersion(surface){
 // Keep the first-start manifest request separate from the tests' AI stubs.
 await surface.addInitScript(()=>{
  const current=window.GM_xmlhttpRequest;
  let request;
  const wrap=mock=>typeof mock!=='function'?mock:function(spec){
   const url=new URL(spec?.url||location.href,location.href);
   const manifest=spec?.method==='GET'&&spec.anonymous===true&&(
    (url.origin==='https://raw.githubusercontent.com'&&url.pathname==='/IrisBud/xuexitong-ai-assistant/main/dist/release.json')||
    (url.origin==='https://irisbud.github.io'&&url.pathname==='/xuexitong-ai-assistant/assets/release.json')
   );
   if(!manifest)return mock.call(this,spec);
   const timer=setTimeout(()=>{
    if(!window.XxtRelease){spec.onerror();return;}
    spec.onload({status:200,finalUrl:spec.url,responseText:JSON.stringify(window.XxtRelease)});
   },0);
   return {abort:()=>{clearTimeout(timer);spec.onabort?.();}};
  };
  request=wrap(current);
  Object.defineProperty(window,'GM_xmlhttpRequest',{configurable:true,
   get:()=>request,set:mock=>{request=wrap(mock);}
  });
 });
 return surface;
}
chromium.launch=async ({fixtureUpdates=false,...options}={})=>{
 const browser=await launch(browserOptions(options));
 if(!fixtureUpdates){
  for(const create of ['newContext','newPage']){
   const open=browser[create].bind(browser);
   browser[create]=async (...args)=>useInstalledVersion(await open(...args));
  }
 }
 return browser;
};
chromium.launchPersistentContext=async (dir,{fixtureUpdates=false,...options}={})=>{
 const context=await persistent(dir,browserOptions(options));
 return fixtureUpdates?context:useInstalledVersion(context);
};
export {chromium};
