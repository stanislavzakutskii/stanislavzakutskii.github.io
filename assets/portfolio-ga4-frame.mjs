// The Google tag lives on an empty page: it cannot automatically capture clicks,
// downloads, form data, URLs or history changes from the portfolio document.
import {measurementId as id, originAllowed, idValid, readChoice, consentKey} from './portfolio-analytics-config.mjs';
if (parent !== window && originAllowed() && idValid() && readChoice()?.choice === 'accept') {
  const denied = {ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied', analytics_storage:'denied'};
  const ok = () => readChoice()?.choice === 'accept';
  const eventPaths = new Set(['/','/about','/work','/privacy','/cookies','/work/tagnifi','/work/tagmarkets','/work/adify','/404']);
  const channels = new Set(['email','phone','whatsapp','telegram','linkedin','github']);
  window.dataLayer = [];
  function gtag(){ window.dataLayer.push(arguments); }
  gtag('consent','default',denied);
  gtag('consent','update',{...denied,analytics_storage:'granted'});
  gtag('set',{allow_google_signals:false,allow_ad_personalization_signals:false,
    ads_data_redaction:true,url_passthrough:false,page_referrer:'',page_location:location.origin+'/',page_title:'Portfolio'});
  gtag('js',new Date());
  gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,
    cookie_domain:'stanislavzakutskii.com',cookie_path:'/',cookie_expires:15552000,cookie_update:false});
  function stop(){window['ga-disable-'+id]=true;}
  addEventListener('storage',e=>{if ((!e.key || e.key===consentKey) && !ok()) stop();});
  addEventListener('message',e=>{
    if (e.origin!==location.origin || e.source!==parent || e.data?.type!=='portfolio-ga4-event' || !ok()) return;
    const {name,path,channel}=e.data;
    if (!eventPaths.has(path) || !['page_view','contact_open','contact_channel_click'].includes(name)) return;
    if (name==='contact_channel_click' && !channels.has(channel)) return;
    const page_location=location.origin+path, page_title=path==='/'?'Portfolio':path.slice(1);
    gtag('set',{page_location,page_title,page_referrer:''});
    gtag('event',name,{send_to:id,page_location,page_title,page_referrer:'',
      ...(name==='contact_channel_click'?{contact_channel:channel}:{})});
  });
  const script=document.createElement('script');
  script.async=true; script.referrerPolicy='no-referrer';
  script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);
  document.head.append(script);
  parent.postMessage({type:'portfolio-ga4-ready'},location.origin);
}
