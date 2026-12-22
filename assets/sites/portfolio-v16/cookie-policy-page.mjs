import AboutShell from './ChirNjdW4iFqcQvPX8TCVtvs189Ub6VqR3bwvbR7S0c.Dzc1R8mH.mjs';
import {d as createElement,g as useState,v as useEffect} from './react.B4lOa1lM.mjs';
const markup=document.querySelector('#main main').innerHTML;
const desktop=matchMedia('(min-width:1200px)'),tablet=matchMedia('(min-width:810px)');
const breakpoint=()=>desktop.matches?'Desktop':tablet.matches?'Tablet':'Phone';
// Other routes have their own static document head and initial content.
document.addEventListener('click',event=>{
 if(event.defaultPrevented || event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
 const anchor=event.target.closest?.('a[href]');if(!anchor || anchor.target==='_blank')return;
 const url=new URL(anchor.href,location.href);
 if(url.origin!==location.origin || !['/','/about','/work'].includes(url.pathname.replace(/\/$/,'')||'/'))return;
 event.preventDefault();event.stopPropagation();
 if(url.pathname==='/')try{sessionStorage.setItem('portfolio-logo-return',String(Date.now()+10000));}catch{}
 location.assign(url.href);
},true);
export default function CookiePolicyPage(){
 const [variant,setVariant]=useState(breakpoint);
 useEffect(()=>{const update=()=>setVariant(breakpoint());for(const mq of [desktop,tablet])mq.addEventListener('change',update);update();return()=>{for(const mq of [desktop,tablet])mq.removeEventListener('change',update);};},[]);
 return createElement(AboutShell,{variant,policyMarkup:markup,style:{width:'100%',minHeight:'100svh'}});
}
