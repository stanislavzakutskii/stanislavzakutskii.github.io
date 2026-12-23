// Populate only after verifying dedicated app billing, residency and remote collection:
// Web Vitals only; disable ALL other collectors, including errors, replay, console,
// identity, analytics, fingerprinting and cross-domain tracking. Never reuse school tag.
export const publicRumTag = 'rtx12iDkBxjFL8PEU1ukaQtY';
const paths = new Set(['/','/about','/work','/work/tagnifi','/work/tagmarkets','/work/adify','/cookies','/privacy']);
let started = false, previousPage=null;
export function trackRumPage(choice) {
  if(!started || choice?.choice!=='accept' || choice.rumNotice!==2)return;
  const u=new URL(location.href);
  if(!safe(u)){previousPage=null;return}
  const page=u.origin+(u.pathname.replace(/\/+$/,'')||'/');
  if(previousPage===page)return;
  window.betterstack('track',previousPage?'page-change':'page-load',{url:page});
  previousPage=page;
}
function safe(url) {
  return ['https://stanislavzakutskii.com','https://www.stanislavzakutskii.com'].includes(url.origin)
    && paths.has(url.pathname.replace(/\/+$/,'') || '/') && !url.search && !url.hash;
}
export function syncRum(choice) {
  if(!publicRumTag || !['https://stanislavzakutskii.com','https://www.stanislavzakutskii.com'].includes(location.origin))return;
  const grant = choice?.choice === 'accept' && choice?.rumNotice === 2;
  if (!grant) {
    for(const d of ['',location.hostname,'stanislavzakutskii.com']){
      document.cookie='_bs=; Path=/; Max-Age=0; SameSite=Lax'+(d?'; Domain='+d:'');
    }
    try{localStorage.removeItem('_bs')}catch{}
    if(started)location.reload();
    return;
  }
  if(started || !/^[a-zA-Z0-9]{12,100}$/.test(publicRumTag) || !safe(new URL(location.href))
    || (document.referrer && !safe(new URL(document.referrer))) || window!==window.top)return;
  started=true;
  const bs=window.betterstack=function(){(bs.q=bs.q||[]).push(Array.from(arguments))};
  bs.l=Date.now();
  bs('config',{crossDomainCookie:false,redactUrl:s=>{try{const u=new URL(s);return safe(u)?u.origin+u.pathname:location.origin+'/';}catch{return location.origin+'/';}},
    sentry:{sendDefaultPii:false,beforeBreadcrumb:()=>null,beforeSend:()=>null,beforeSendTransaction:()=>null}});
  bs('init',{environment:'production',autoPageview:false});
  trackRumPage(choice);
  const el=document.createElement('script');el.async=true;el.crossOrigin='anonymous';el.referrerPolicy='no-referrer';
  el.src='https://betterstack.net/b.js?t='+encodeURIComponent(publicRumTag);document.head.appendChild(el);
}
