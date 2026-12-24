'use strict';
/* Keeps a Google-translated copy of the site translated while the reader moves around it.
   Google Translate serves the site from *.translate.goog and needs its _x_tr_* settings on every address.
   The site's own scripts change addresses (search, stories, filters), and the proxy rewrites in-page links (#section)
   into links back to the main page; both are handled here. Shared and copied links always point to the original site.
   On the original site only vsOriginal/vsKeep are defined, and they change nothing. */
(function(){
 const loc=typeof location!=='undefined'?location:null;
 const proxied=!!loc&&/\.translate\.goog$/i.test(loc.hostname);
 const TR=[];if(proxied){for(const [k,v] of new URLSearchParams(loc.search))if(k.startsWith('_x_tr_'))TR.push([k,v]);}
 const originalHost=proxied?loc.hostname.replace(/\.translate\.goog$/i,'').replace(/--/g,'\u0000').replace(/-/g,'.').replace(/\u0000/g,'-'):(loc?loc.hostname:'');
 const page=p=>(p||'/').replace(/\/index\.html$/,'/');
 function keep(u){if(!proxied||u==null)return u;try{const url=new URL(String(u),loc.href);if(url.host!==loc.host)return u;for(const [k,v] of TR)if(!url.searchParams.has(k))url.searchParams.set(k,v);return url.pathname+url.search+url.hash;}catch{return u;}}
 function original(u){try{const url=new URL(String(u),loc.href);if(!proxied||url.host!==loc.host)return url;for(const k of [...url.searchParams.keys()])if(k.startsWith('_x_tr_'))url.searchParams.delete(k);url.protocol='https:';url.hostname=originalHost;url.port='';return url;}catch{return null;}}
 if(typeof window!=='undefined'){window.vsKeep=keep;window.vsOriginal=original;}
 if(!proxied)return;
 for(const m of ['pushState','replaceState']){const orig=history[m].bind(history);history[m]=function(state,title,url){return orig(state,title,url==null?url:keep(url));};}
 window.addEventListener('click',ev=>{
  const a=ev.target&&ev.target.closest&&ev.target.closest('a[href]');if(!a||ev.button!==0||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey||a.target==='_blank'||a.hasAttribute('download'))return;
  const raw=a.getAttribute('href')||'';let url;try{url=new URL(raw,loc.href);}catch{return;}
  const onSite=url.host===loc.host||url.hostname===originalHost;
  const hash=(()=>{try{return decodeURIComponent((url.hash||'').slice(1));}catch{return '';}})();
  // In-page section links (Google rewrites "#about" into a link to the main page): stay on this page and scroll.
  if(hash&&onSite&&(raw.startsWith('#')||page(url.pathname)===page(loc.pathname))){const target=document.getElementById(hash);if(target){ev.preventDefault();ev.stopImmediatePropagation();target.scrollIntoView({behavior:'smooth',block:'start'});if(target.tabIndex<0&&!/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(target.tagName))target.setAttribute('tabindex','-1');target.focus({preventScroll:true});return;}}
  // Pages of the original site: open their translated copy in the same language.
  if(url.hostname===originalHost&&url.host!==loc.host){ev.preventDefault();ev.stopImmediatePropagation();const u=new URL(url.pathname+url.search+url.hash,loc.href);loc.href=keep(u.href);return;}
  if(url.host===loc.host&&TR.some(([k])=>!url.searchParams.has(k))){ev.preventDefault();ev.stopImmediatePropagation();loc.href=keep(url.href);}
 },true);
})();
