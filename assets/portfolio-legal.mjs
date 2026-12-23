import {syncRum, publicRumTag, trackRumPage} from './portfolio-rum.mjs';
import {measurementId, consentKey, originAllowed, idValid, readChoice, clearAnalyticsCookies} from './portfolio-analytics-config.mjs';
const notice=document.querySelector('[data-storage-notice]');
const accept=document.querySelector('[data-storage-accept]');
const reject=document.querySelector('[data-storage-reject]');
const settings=document.querySelector('[data-storage-settings]');
const enabled=originAllowed() && idValid();
const paths=new Set(['/','/about','/work','/privacy','/cookies','/work/tagnifi','/work/tagmarkets','/work/adify']);
const currentPath=()=>{ const p=location.pathname.replace(/\/+$/,'') || '/'; return paths.has(p)?p:'/404'; };
let frame=null, mode=null, ready=false, lastPath=null, timer=null, transient=null;
const choice=()=>readChoice() ?? (transient && transient.at+180*86400000>Date.now()?transient:null);
function stop() {
  if(frame){ try { frame.contentWindow['ga-disable-'+measurementId]=true; } catch {} frame.remove(); }
  frame=null;mode=null;ready=false;
}
function emit(name,channel) {
  if(!enabled || !ready || !frame || choice()?.choice==='off') return;
  if(mode==='granted' && readChoice()?.choice!=='accept')return;
  if(mode==='denied' && name!=='page_view')return;
  const path=currentPath();
  if(name==='page_view' && path===lastPath) return;
  if(name==='page_view') lastPath=path;
  if(mode==='denied'){frame.contentWindow.postMessage({type:'page',path},'*');return;}
  frame.contentWindow.postMessage({type:'portfolio-ga4-event',name,path,channel},location.origin);
}
// Framer marks the loader "Appeared" only on its final variant.
function updateNotice(){
  if(!notice)return;
  const home=['/','/index.html'].includes(location.pathname);
  const loaded=!home || document.documentElement.hasAttribute('data-portfolio-skip-intro') ||
    !!document.querySelector('.framer-hosmox-container [data-framer-name="Appeared"]');
  notice.hidden=!openedFromSettings && ((!!choice() && (!publicRumTag || choice().choice!=='accept' || choice().rumNotice===2)) || !loaded);
}
function sync() {
  const saved=choice();
  syncRum(readChoice());
  clearTimeout(timer);
  const target=!enabled || saved?.choice==='off'?null:readChoice()?.choice==='accept'?'granted':'denied';
  if(mode!==target)stop();
  if(enabled && target!=='granted')clearAnalyticsCookies();
  if(target && !frame){
    mode=target;
    frame=document.createElement('iframe');frame.hidden=true;frame.tabIndex=-1;
    frame.setAttribute('aria-hidden','true');frame.title='Portfolio analytics';
    frame.referrerPolicy='no-referrer';
    if(mode==='denied'){frame.setAttribute('sandbox','allow-scripts');frame.src='/assets/portfolio-ga4-denied.html';}
    else frame.src='/assets/portfolio-ga4-frame.html';
    document.body.append(frame);
  }
  updateNotice();
  if(saved) timer=setTimeout(sync,Math.min(2147480000,Math.max(1,saved.at+180*86400000-Date.now())));
}
let openedFromSettings=false;
function choose(next){
  const nextChoice={choice:next,at:Date.now(),rumNotice:notice?.dataset.rumNotice==='2'?2:0};
  try {localStorage.setItem(consentKey,JSON.stringify(nextChoice));transient=null;}catch{transient=nextChoice;}
  if(next==='off')lastPath=null;
  const returnFocus=openedFromSettings;openedFromSettings=false;sync();if(returnFocus)settings?.focus({preventScroll:true});
}
if(notice && accept && reject){
  if(settings)settings.hidden=false;
  settings?.addEventListener('click',()=>{openedFromSettings=true;notice.hidden=false;reject.focus();});
  accept.addEventListener('click',()=>choose('accept'));
  reject.addEventListener('click',()=>choose('reject'));
  addEventListener('message',e=>{
    if(frame && mode==='denied' && e.source===frame.contentWindow && e.origin==='null' && e.data?.type==='portfolio-denied-ready'){
      frame.contentWindow.postMessage({type:'init',id:measurementId,path:currentPath()},'*');ready=true;emit('page_view');
    }
    if(frame && mode==='granted' && e.source===frame.contentWindow && e.origin===location.origin && e.data?.type==='portfolio-ga4-ready'){
      ready=true;emit('page_view');
    }
  });
  addEventListener('storage',e=>{if(!e.key || e.key===consentKey){transient=null;sync();}});
  addEventListener('pageshow',sync);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){sync();emit('page_view');}});
  // Framer performs client-side navigation; do not transmit query, hash, page title, or referrer.
  for(const name of ['pushState','replaceState']){
    const orig=history[name];
    history[name]=function(...args){const result=orig.apply(this,args);updateNotice();trackRumPage(readChoice());emit('page_view');return result;};
  }
  addEventListener('popstate',()=>{updateNotice();trackRumPage(readChoice());emit('page_view');});
  let open=false;
  const drawer='.framer-jzqjoc,.framer-15l6yfy,.framer-1pxjsam,.framer-1kemtdb,.framer-qr0ekc';
  const observer=new MutationObserver(()=>{
    updateNotice();
    const next=!!document.querySelector(drawer);
    if(next && !open) emit('contact_open');
    open=next;
  });
  observer.observe(document.querySelector('#main') || document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-framer-name']});
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-portfolio-skip-intro']});
  document.addEventListener('click',e=>{
    const a=e.target.closest?.('a[href]');if(!a || !ready)return;
    const u=new URL(a.href,location.href);
    const channel=u.protocol==='mailto:'?'email':u.protocol==='tel:'?'phone':
      ({'wa.me':'whatsapp','t.me':'telegram','linkedin.com':'linkedin','www.linkedin.com':'linkedin','github.com':'github'})[u.hostname];
    if(channel)emit('contact_channel_click',channel);
  },true);
  sync();
}
