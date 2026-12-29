'use strict';
function siteSection(pathname,search){const params=new URLSearchParams(search),file=(pathname.split('/').pop()||'index').replace(/\.html$/i,'');return file==='map'||file==='atlas'?'map':file==='country-research'?'research':params.get('view')==='saved'?'saved':params.get('view')==='calendar'?'calendar':params.get('view')==='about'?'about':params.get('story')||params.get('view')==='explore'||params.has('tag')?'explore':'today';}
function refreshSiteNavigation(){const section=siteSection(location.pathname,location.search);document.querySelectorAll('[data-site-nav]').forEach(a=>{if(a.dataset.siteNav===section)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});let n=0;try{const saved=JSON.parse(localStorage.getItem('via-sanctorum-reading')||'[]'),ids=new Set(typeof SEARCH_INDEX!=='undefined'&&SEARCH_INDEX.rows?SEARCH_INDEX.rows.map(r=>r[0]):[...PLACES,...SACRED_SITES,...READING_LIVES,...CELEBRATIONS].map(p=>p.id));const visiting=JSON.parse(localStorage.getItem('via-sanctorum-route')||'[]');n=new Set([...(Array.isArray(saved)?saved:[]),...(Array.isArray(visiting)?visiting:[])].filter(id=>ids.has(id))).size;}catch{}document.querySelectorAll('[data-saved-count]').forEach(el=>el.textContent=n);if(window.vsUpdateMore)window.vsUpdateMore();}
refreshSiteNavigation();if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('DOMContentLoaded',refreshSiteNavigation);window.addEventListener('reading-list-changed',refreshSiteNavigation);window.addEventListener('popstate',refreshSiteNavigation);window.addEventListener('storage',refreshSiteNavigation);const siteHeader=document.querySelector('.site-header');if(siteHeader&&window.ResizeObserver)new ResizeObserver(()=>document.documentElement.style.setProperty('--site-header-height',siteHeader.offsetHeight+'px')).observe(siteHeader);

/* Header search: one box on every page. On the map it searches places on the map; elsewhere it opens Explore with the query. On small screens a magnifier button opens it as a full-width row. */
(function(){const header=document.querySelector('.site-header'),tabs=header&&header.querySelector('.site-tabs');if(!header||!tabs||header.querySelector('.site-search'))return;
 const onMap=/(?:^|\/)(?:map|atlas)\.html$/i.test(location.pathname);
 const icon='<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
 const form=document.createElement('form');form.className='site-search';form.setAttribute('role','search');
 form.innerHTML='<label class="sr-only" for="siteSearchInput">Search saints, places, and themes</label><input id="siteSearchInput" type="search" name="q" autocomplete="off" placeholder="'+(onMap?'Search places on the map':'Search saints, places, themes')+'"><button type="submit" aria-label="Search">'+icon+'</button>';
 const params=new URLSearchParams(location.search);if(params.get('q'))form.querySelector('input').value=params.get('q');
 form.addEventListener('submit',ev=>{ev.preventDefault();const q=form.querySelector('input').value.trim();if(!q)return;location.href=(window.vsKeep||String)(onMap?'map.html?q='+encodeURIComponent(q):'index.html?view=explore&q='+encodeURIComponent(q)+'#discover');});
 const toggle=document.createElement('button');toggle.type='button';toggle.className='site-search-toggle';toggle.setAttribute('aria-label','Open search');toggle.setAttribute('aria-expanded','false');toggle.innerHTML=icon;
 toggle.addEventListener('click',()=>{const open=header.classList.toggle('search-open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close search':'Open search');if(open)form.querySelector('input').focus();});
 header.insertBefore(form,tabs);header.insertBefore(toggle,form);
})();
/* Live results under the header search. While the reader types (from 2 characters, 150 ms after the last key) the best name, alias and place matches appear in a short list; the full-text search of every life stays on the results page ("See all results", or Enter with nothing highlighted). Multilingual names ("Franz von Assisi") go through searchWordGroups when search-words.js is loaded. */
(function(){
 const form=document.querySelector('.site-header .site-search'),input=form&&form.querySelector('input');if(!form||!input||form.querySelector('.site-suggest'))return;
 const keep=u=>(window.vsKeep||String)(u),onMap=/(?:^|\/)(?:map|atlas)\.html$/i.test(location.pathname),MAX=8;
 const fold=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,'').replace(/ł/g,'l').replace(/đ/g,'d').replace(/ß/g,'ss').replace(/ø/g,'o').replace(/æ/g,'ae').replace(/œ/g,'oe');
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const STOP=new Set(['von','vom','zu','der','die','das','de','di','da','do','dos','del','della','du','la','le','les','lo','el','los','las','van','y','e','et','und','en','the','of','and','a']);
 const TITLES=new Set(['saint','st','sts','saints','blessed','bl','venerable','ven','servant','san','santa','santo','sankt','sainte','beato','beata','beati','sao','santa','pope']);
 let index=null;
 // Names in their own script: compared without spaces or dots, so "聖保祿 徐光啟" and "徐光啟" both find Paul Xu Guangqi.
 const compact=s=>fold(s).replace(/[\u064b-\u065f\u0670]/g,'').replace(/[\s.,;:!?()"“”«»„·・\-‐]/g,'');
 // The small index (search-data.js) loads before the large data files, so results appear as soon as the page opens. Without it, the index is built from the full records.
 function buildIndex(){
  if(typeof SEARCH_INDEX!=='undefined'&&SEARCH_INDEX.rows){const S=SEARCH_INDEX,out=S.rows.map(r=>{const name=fold(r[1]);return {p:{id:r[0],name:r[1],years:r[2],status:S.statuses[r[3]],city:r[4],country:S.countries[r[5]],entityKind:r[6]&1?'celebration':undefined,personOf:r[7]||undefined},name,names:r[6]&2?r[8]:r[8]?name+' | '+r[8]:name,place:r[9],status:fold(S.statuses[r[3]]),native:r[10].map(([n,whole])=>({n,whole:!!whole})),weight:r[11]};});out.byId=new Map(out.map(e=>[e.p.id,e]));return out;}
  const lists=[typeof PLACES!=='undefined'?PLACES:[],typeof SACRED_SITES!=='undefined'?SACRED_SITES:[],typeof READING_LIVES!=='undefined'?READING_LIVES:[],typeof CELEBRATIONS!=='undefined'?CELEBRATIONS:[]],seen=new Set(),out=[];
  for(const list of lists)for(const p of list){if(!p||!p.id||!p.name||seen.has(p.id))continue;seen.add(p.id);const d=p.discovery||{};
   const accounts=(p.habigAccount?1:0)+(p.leonAccounts||[]).length+(p.barthDevotions||[]).length+(p.dominicanShortLives?1:0)+(p.jesuitAccounts||[]).length;
   const weight=({Saint:4,Blessed:3,Venerable:2}[p.status]||1)+(/General Roman/i.test(p.calendar||'')?4:0)+(p.life||p.lifeFrom?2:0)+(p.witnessStory?1:0)+Math.min(3,accounts)+(p.lat!=null?1:0);
   out.push({p,name:fold(p.name),names:fold([p.name,...(p.personAliases||[]),...(d.nameSearchAliases||[]),...(p.nameAliasesNative||[]).map(x=>x.name)].join(' | ')),place:fold([p.site,p.local,p.city,p.country,p.area,...(p.locationAliases||[])].filter(Boolean).join(' | ')),status:fold(p.status),native:(p.nameAliasesNative||[]).map(x=>({n:compact(x.name),whole:/\s/.test(String(x.name).trim())})).filter(x=>/[^\u0000-\u024f\u1e00-\u1eff]/.test(x.n)).map(x=>({...x,whole:x.whole||/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af\u1100-\u11ff]/.test(x.n)})),weight});}
  out.byId=new Map(out.map(e=>[e.p.id,e]));return out;}
 function groupsFor(q){let g=typeof searchWordGroups==='function'?searchWordGroups(q):fold(q).replace(/[.,;:!?()"“”«»„·・]/g,' ').split(/\s+/).filter(w=>w).map(w=>[w]);
  if(typeof searchWordGroups!=='function'&&g.length>1)g=g.filter(x=>!STOP.has(x[0]));
  g=g.map(x=>[...new Set(x.map(fold).filter(Boolean))]).filter(x=>x.length);
  const titles=g.filter(x=>x.some(t=>TITLES.has(t.replace(/\.$/,'')))),rest=g.filter(x=>!titles.includes(x));
  return rest.length?{rest,titles}:{rest:titles,titles:[]};}
 function hit(text,t){const i=text.indexOf(t);if(i<0)return 0;if(i===0)return 3;return /[a-z0-9]/.test(text[i-1])?(text.includes(' '+t)||text.includes('-'+t)||text.includes('('+t)?2:1):2;}
 function search(q){index=index||buildIndex();const {rest,titles}=groupsFor(q),typed=fold(q).replace(/[.,;:!?()"“”«»„·・]/g,' ').split(/\s+/).filter(w=>w&&(!titles.length||!TITLES.has(w))).join(' '),phrases=[...new Set([typed,rest.map(g=>g[1]||g[0]).join(' ')])].filter(x=>x.length>2);const scored=[];
  const cq=compact(q);
  for(const e of index){let score=0,ok=true;
   const nat=[...cq].length>1&&e.native.length?e.native.reduce((n,x)=>Math.max(n,x.n===cq?3:x.whole&&cq.includes(x.n)?2:x.n.includes(cq)?1:0),0):0;
   if(nat){scored.push([150+nat*40+e.weight,e]);continue;}
   for(const g of rest){let best=0;for(const t of g){const n=hit(e.names,t);if(n){best=Math.max(best,(n===3?30:n===2?20:8)+(e.name.includes(t)?6:0));continue;}const pl=hit(e.place,t);if(pl)best=Math.max(best,pl>=2?5:2);}if(!best){ok=false;break;}score+=best;}
   if(!ok)continue;
   for(const g of titles){if(g.some(t=>e.status.includes(t)||/^(st|sts|san|santa|santo|sankt|sainte|sao)$/.test(t)&&e.status==='saint'||/^(bl|beato|beata|beati)$/.test(t)&&e.status==='blessed'))score+=4;else if(!rest.length){ok=false;break;}}
   if(!ok||(!rest.length&&!titles.length))continue;
   for(const ph of phrases){if(e.names.includes(ph)){score+=e.name.startsWith(ph)?40:20;if(e.name===ph)score+=40;break;}}
   scored.push([score+e.weight,e]);}
  scored.sort((a,b)=>b[0]-a[0]||a[1].p.name.length-b[1].p.name.length||a[1].p.name.localeCompare(b[1].p.name));
  // One person, one suggestion: a relic or tomb record leads to the person's one page.
  const once=new Set(),uniq=[];for(const x of scored){const k=x[1].p.personOf||x[1].p.id;if(once.has(k))continue;once.add(k);uniq.push(index.byId.get(k)||x[1]);}
  return {total:uniq.length,items:uniq.slice(0,MAX),terms:rest.flat()};}
 // Bold the part of the written name that matched, keeping accents as written.
 function marked(name,terms){const chars=[...name],map=[];let f='';chars.forEach((c,i)=>{const x=fold(c);for(let k=0;k<x.length;k++)map.push(i);f+=x;});
  let s=-1,len=0;for(const t of terms.slice().sort((a,b)=>b.length-a.length)){const i=f.indexOf(t);if(i>=0&&(s<0||i<s)){s=i;len=t.length;}}
  if(s<0)return esc(name);const a=map[s],b=map[s+len-1]+1;return esc(chars.slice(0,a).join(''))+'<mark>'+esc(chars.slice(a,b).join(''))+'</mark>'+esc(chars.slice(b).join(''));}
 const allHref=q=>keep(onMap?'map.html?q='+encodeURIComponent(q):'index.html?view=explore&q='+encodeURIComponent(q)+'#discover');
 const list=document.createElement('div');list.className='site-suggest';list.id='siteSuggest';list.setAttribute('role','listbox');list.setAttribute('aria-label','Suggestions');list.hidden=true;
 const live=document.createElement('span');live.className='sr-only';live.setAttribute('role','status');live.setAttribute('aria-live','polite');
 form.append(list,live);
 input.setAttribute('role','combobox');input.setAttribute('aria-autocomplete','list');input.setAttribute('aria-controls','siteSuggest');input.setAttribute('aria-expanded','false');
 let active=-1,timer=0,lastQ='';
 const options=()=>[...list.querySelectorAll('[role=option]')];
 function setActive(i){const o=options();active=o.length?(i+o.length)%o.length:-1;o.forEach((el,k)=>el.setAttribute('aria-selected',String(k===active)));if(active>=0){input.setAttribute('aria-activedescendant',o[active].id);o[active].scrollIntoView({block:'nearest'});}else input.removeAttribute('aria-activedescendant');}
 function close(){list.hidden=true;active=-1;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');form.classList.remove('suggest-open');}
 function render(){const q=input.value.trim();lastQ=q;if(q.length<2){close();live.textContent='';return;}
  const t0=performance.now(),r=search(q);window.vsSuggestMs=performance.now()-t0;
  // When fewer than three match, names close to the typed one (another spelling or language) are offered: "Margarete Bays" → Marguerite Bays.
  const near=r.total<3&&typeof nameSuggest!=='undefined'?nameSuggest.suggest(q,{exclude:new Set(r.items.map(e=>e.p.id))}):[];
  list.innerHTML=r.items.map((e,i)=>{const p=e.p,place=p.entityKind==='celebration'?'':[p.city,p.country].filter(Boolean).filter((x,k,a)=>a.indexOf(x)===k).join(', ');
   return '<a role="option" aria-selected="false" tabindex="-1" class="site-suggest-item" id="siteSuggest-'+i+'" href="'+esc(keep('index.html?story='+encodeURIComponent(p.id)))+'"><span class="site-suggest-line"><span class="site-suggest-name notranslate" translate="no">'+marked(String(p.name).split(/\s+—\s+/)[0],r.terms)+'</span>'+(p.years?'<span class="site-suggest-years">'+esc(p.years)+'</span>':'')+'</span><span class="site-suggest-meta">'+(p.status?'<span class="site-suggest-status">'+esc(p.status)+'</span>':'')+(p.status&&place?' · ':'')+esc(place)+'</span></a>';}).join('')
   +(r.items.length?'':'<p class="site-suggest-empty">No names or places match. The full search also reads every life.</p>')
   +(near.length?'<p class="site-suggest-dym">Did you mean '+near.map((p,i)=>'<a role="option" aria-selected="false" tabindex="-1" class="site-suggest-dym-name notranslate" translate="no" id="siteSuggest-near-'+i+'" href="'+esc(keep('index.html?story='+encodeURIComponent(p.id)))+'">'+esc(p.name)+'</a>'+(i<near.length-2?', ':i===near.length-2?(near.length>2?', or ':' or '):'')).join('')+'?</p>':'')
   +'<a role="option" aria-selected="false" tabindex="-1" class="site-suggest-item site-suggest-all" id="siteSuggest-all" href="'+esc(allHref(q))+'">'+(onMap?'Search the map for':'See all results for')+' “<span class="notranslate" translate="no">'+esc(q)+'</span>”</a>';
  list.hidden=false;form.classList.add('suggest-open');input.setAttribute('aria-expanded','true');active=-1;input.removeAttribute('aria-activedescendant');
  live.textContent=(r.items.length?(r.total>MAX?MAX+' of '+r.total:r.total)+' suggestions':'No suggestions')+(near.length?'. Did you mean '+(near.length>1?near.slice(0,-1).map(p=>p.name).join(', ')+(near.length>2?',':'')+' or ':'')+near[near.length-1].name+'?':'');}
 // Debounced: a pause of three times the last search time, between 30 and 120 ms, so results keep up with typing.
 input.addEventListener('input',()=>{clearTimeout(timer);if(input.value.trim().length<2){close();return;}timer=setTimeout(render,Math.min(120,Math.max(30,(window.vsSuggestMs||0)*3)));});
 const warm=()=>{if(!index){const t0=performance.now();index=buildIndex();window.vsSuggestIndexMs=performance.now()-t0;}};
 window.vsHeaderSearch=search; // used by tests/search-performance.cjs and speed checks
 input.addEventListener('focus',()=>{warm();if(input.value.trim().length>=2&&list.hidden)render();});
 if(window.requestIdleCallback)requestIdleCallback(warm,{timeout:4000});
 input.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(list.hidden||input.value.trim()!==lastQ){clearTimeout(timer);render();}if(list.hidden)return;setActive(active<0?(e.key==='ArrowDown'?0:-1):active+(e.key==='ArrowDown'?1:-1));}
  else if(e.key==='Enter'){const o=options()[active];if(!list.hidden&&o){e.preventDefault();close();location.href=o.href;}}
  else if(e.key==='Escape'){if(!list.hidden){e.preventDefault();e.stopPropagation();close();}}});
 list.addEventListener('mousedown',e=>e.preventDefault()); // keep focus in the box while clicking a result
 list.addEventListener('click',()=>setTimeout(close,0));
 document.addEventListener('pointerdown',e=>{if(!form.contains(e.target))close();});
 form.addEventListener('focusout',e=>{if(!e.relatedTarget||!form.contains(e.relatedTarget))setTimeout(()=>{if(!form.contains(document.activeElement))close();},120);});
 form.addEventListener('submit',close);
})();

/* Reading in another language. The site stays in English; a reader may open Google Translate's translated copy of the page (translate.goog). The reader's own browser language (not their location) decides which language is offered; the choice is remembered on this device. */
(function(){
 if(typeof document==='undefined'||typeof location==='undefined')return;
 const tabs=document.querySelector('.site-tabs');if(!tabs||document.querySelector('.site-lang'))return; // only ever one language selector
 const L={id:['Bahasa Indonesia','Situs ini berbahasa Inggris. Ingin membacanya dalam Bahasa Indonesia dengan Google Terjemahan?','Baca dalam Bahasa Indonesia','Terjemahan mesin. Nama dan istilah bisa kurang tepat.'],
 es:['Español','Este sitio está en inglés. ¿Quiere leerlo en español con Google Traductor?','Leer en español','Traducción automática. Los nombres y términos pueden no ser exactos.'],
 it:['Italiano','Questo sito è in inglese. Vuoi leggerlo in italiano con Google Traduttore?','Leggi in italiano','Traduzione automatica: nomi e termini potrebbero non essere precisi.'],
 pt:['Português','Este site está em inglês. Deseja lê-lo em português com o Google Tradutor?','Ler em português','Tradução automática. Nomes e termos podem não ser exatos.'],
 fr:['Français','Ce site est en anglais. Voulez-vous le lire en français avec Google Traduction ?','Lire en français','Traduction automatique : les noms et les termes peuvent être imprécis.'],
 de:['Deutsch','Diese Website ist auf Englisch. Möchten Sie sie mit Google Übersetzer auf Deutsch lesen?','Auf Deutsch lesen','Maschinelle Übersetzung – Namen und Begriffe können ungenau sein.'],
 pl:['Polski','Ta strona jest po angielsku. Czy chcesz ją czytać po polsku w Tłumaczu Google?','Czytaj po polsku','Tłumaczenie maszynowe – nazwy i terminy mogą być nieścisłe.'],
 nl:['Nederlands','Deze site is in het Engels. Wilt u hem in het Nederlands lezen met Google Translate?','Lezen in het Nederlands','Machinevertaling. Namen en termen kunnen onnauwkeurig zijn.'],
 uk:['Українська','Цей сайт англійською мовою. Бажаєте читати його українською за допомогою Google Перекладача?','Читати українською','Машинний переклад: імена та терміни можуть бути неточними.'],
 vi:['Tiếng Việt','Trang web này bằng tiếng Anh. Bạn có muốn đọc bằng tiếng Việt với Google Dịch không?','Đọc bằng tiếng Việt','Bản dịch máy. Tên và thuật ngữ có thể chưa chính xác.'],
 tl:['Filipino','Nasa Ingles ang site na ito. Gusto mo bang basahin ito sa Filipino gamit ang Google Translate?','Basahin sa Filipino','Makinang pagsasalin. Maaaring hindi eksakto ang mga pangalan at termino.'],
 ja:['日本語','このサイトは英語です。Google 翻訳で日本語で読みますか？','日本語で読む','機械翻訳のため、人名や用語が不正確な場合があります。'],
 ko:['한국어','이 사이트는 영어로 되어 있습니다. Google 번역으로 한국어로 읽으시겠습니까?','한국어로 읽기','기계 번역이므로 이름과 용어가 정확하지 않을 수 있습니다.'],
 'zh-CN':['简体中文','本网站为英文。要使用 Google 翻译以中文阅读吗？','以中文阅读','机器翻译，人名和术语可能不准确。'],
 'zh-TW':['繁體中文','本網站為英文。要使用 Google 翻譯以中文閱讀嗎？','以中文閱讀','機器翻譯，人名與術語可能不準確。']};
 const KEY='via-sanctorum-language',store={get(){try{return localStorage.getItem(KEY);}catch{return null;}},set(v){try{localStorage.setItem(KEY,v);}catch{}}};
 const host=location.hostname||'',proxied=/\.translate\.goog$/i.test(host);
 const originalHost=proxied?host.replace(/\.translate\.goog$/i,'').replace(/--/g,'\u0000').replace(/-/g,'.').replace(/\u0000/g,'-'):host;
 const canProxy=/\./.test(originalHost)&&!/^(localhost|127\.|\[::1\])/.test(originalHost);
 const clean=()=>{const u=new URL(location.href);for(const k of [...u.searchParams.keys()])if(k.startsWith('_x_tr_'))u.searchParams.delete(k);return u;};
 const current=proxied?(new URL(location.href).searchParams.get('_x_tr_tl')||''):'en';
 function go(code){
  if(code==='en'){store.set('en');if(proxied){const u=clean();u.hostname=originalHost;u.protocol='https:';u.port='';u.searchParams.set('vs_lang','en');location.href=u.href;}return;}
  store.set(code);if(!canProxy)return;
  const u=clean();u.hostname=originalHost.replace(/-/g,'--').replace(/\./g,'-')+'.translate.goog';u.protocol='https:';u.port='';
  u.searchParams.set('_x_tr_sl','en');u.searchParams.set('_x_tr_tl',code);u.searchParams.set('_x_tr_hl',code);u.searchParams.set('_x_tr_pto','wapp');location.href=u.href;}
 // Language selector after About: a compact code that opens a short list.
 const globe='<svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
 const wrap=document.createElement('div');wrap.className='site-lang notranslate';wrap.setAttribute('translate','no');
 const label=(current&&current!=='en'?current.split('-')[0]:'EN').toUpperCase();
 wrap.innerHTML='<button type="button" class="site-lang-button" aria-haspopup="true" aria-expanded="false" aria-label="Language">'+globe+'<span>'+label+'</span></button><ul class="site-lang-menu" hidden>'+['<li><button type="button" data-lang="en"'+(current==='en'?' aria-current="true"':'')+'>English</button></li>'].concat(Object.entries(L).map(([k,v])=>'<li><button type="button" data-lang="'+k+'"'+(current===k?' aria-current="true"':'')+'>'+v[0]+'</button></li>')).join('')+'<li class="site-lang-note">Other languages: machine translation by Google</li></ul>';
 tabs.after(wrap);
 const btn=wrap.querySelector('.site-lang-button'),menu=wrap.querySelector('.site-lang-menu');
 const close=()=>{menu.hidden=true;btn.setAttribute('aria-expanded','false');};
 btn.addEventListener('click',e=>{e.stopPropagation();menu.hidden=!menu.hidden;btn.setAttribute('aria-expanded',String(!menu.hidden));});
 menu.addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(b){close();go(b.dataset.lang);}});
 document.addEventListener('click',e=>{if(!wrap.contains(e.target))close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
 if(proxied||!canProxy)return;
 // No automatic redirects: a reader always lands on the English site and chooses a translation from the menu. Coming back from a translated copy (?vs_lang=en) settles on English.
 {const u=new URL(location.href);if(u.searchParams.get('vs_lang')==='en'){store.set('en');u.searchParams.delete('vs_lang');history.replaceState(null,'',u.pathname+u.search+u.hash);}}
 const saved=store.get();
 if(saved)return;
 // First visit: offer the browser's language once, in that language and in English.
 const nav=(typeof navigator!=='undefined'&&(navigator.languages||[navigator.language]))||[];
 let code=null;for(const raw of nav){const l=String(raw||'').toLowerCase();if(l.startsWith('en'))break;if(l.startsWith('zh'))code=/tw|hk|mo|hant/.test(l)?'zh-TW':'zh-CN';else if(l.startsWith('fil'))code='tl';else{const p=l.split('-')[0];if(L[p])code=p;}if(code)break;}
 if(!code)return;
 const t=L[code],card=document.createElement('aside');card.className='lang-offer';card.setAttribute('role','dialog');card.setAttribute('aria-label','Choose reading language');
 card.innerHTML='<p class="lang-offer-local" lang="'+code+'">'+t[1]+'</p><p class="lang-offer-en">This site is in English. You can keep reading in English or open a version translated by Google.</p><div class="lang-offer-actions"><button type="button" data-choice="en">Continue in English</button><button type="button" class="lang-offer-go" data-choice="'+code+'" lang="'+code+'">'+t[2]+'</button></div><p class="lang-offer-note" lang="'+code+'">'+t[3]+'</p>';
 card.addEventListener('click',e=>{const b=e.target.closest('[data-choice]');if(!b)return;card.remove();go(b.dataset.choice);});
 document.body.append(card);
})();


/* All seven destinations stay reachable on narrow screens. When the tabs do not fit (phones, enlarged text),
   the last ones move into a "More" disclosure at the end of the row. The links inside keep data-site-nav,
   so the current page and the saved count stay marked there too. */
(function(){if(typeof document==='undefined'||typeof document.querySelector!=='function')return;const header=document.querySelector('.site-header'),tabs=header&&typeof header.querySelector==='function'&&header.querySelector('.site-tabs');if(!header||!tabs||tabs.querySelector('.site-more'))return;
 const links=[...tabs.querySelectorAll(':scope>a[data-site-nav]')];if(links.length<3)return;
 const wrap=document.createElement('div');wrap.className='site-more';wrap.hidden=true;
 wrap.innerHTML='<button type="button" class="site-more-button" aria-expanded="false" aria-controls="siteMorePanel">More<span aria-hidden="true"> ▾</span></button>';
 const button=wrap.firstChild,panel=document.createElement('div');panel.className='site-more-panel';panel.id='siteMorePanel';panel.hidden=true;panel.setAttribute('aria-label','More destinations');
 tabs.append(wrap);header.append(panel);
 const open=v=>{panel.hidden=!v;button.setAttribute('aria-expanded',String(v));header.classList.toggle('more-open',v);};
 button.addEventListener('click',()=>{open(panel.hidden);if(!panel.hidden)panel.querySelector('a')?.focus();});
 panel.addEventListener('keydown',e=>{if(e.key==='Escape'){open(false);button.focus();}});
 button.addEventListener('keydown',e=>{if(e.key==='Escape')open(false);});
 document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!wrap.contains(e.target))open(false);});
 let busy=false;
 // When the current page is one of the folded destinations, the button shows its name ("Calendar ▾").
 function mark(){const cur=links.find(a=>a.classList.contains('nav-overflow')&&a.getAttribute('aria-current')==='page');wrap.classList.toggle('has-current',!!cur);button.firstChild.textContent=cur?cur.textContent.trim():'More';button.setAttribute('aria-label',cur?'More destinations, current page '+cur.textContent.trim():'More destinations');}
 window.vsUpdateMore=()=>{if(!busy)mark();};
 function fit(){if(busy)return;busy=true;try{
  links.forEach(a=>a.classList.remove('nav-overflow'));wrap.hidden=true;
  const fits=()=>tabs.scrollWidth<=tabs.clientWidth+1&&header.scrollWidth<=header.clientWidth+1;
  if(!fits()){wrap.hidden=false;for(let i=links.length-1;i>0&&!fits();i--)links[i].classList.add('nav-overflow');}
  const hidden=links.filter(a=>a.classList.contains('nav-overflow'));
  panel.replaceChildren(...hidden.map(a=>{const c=a.cloneNode(true);c.classList.remove('nav-overflow');return c;}));
  if(!hidden.length)open(false);
  mark();
 }finally{busy=false;}}
 fit();if(window.ResizeObserver){const ro=new ResizeObserver(()=>requestAnimationFrame(fit));ro.observe(header);ro.observe(tabs);}else window.addEventListener('resize',fit);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
})();
// Text size: Standard, Large, or Larger, remembered on this device. The head of each page applies the saved choice before drawing.
(function(){if(typeof document==='undefined'||typeof document.querySelector!=='function')return;
 const header=document.querySelector('.site-header'),tabs=header&&header.querySelector('.site-tabs');if(!header||!tabs||header.querySelector('.site-size'))return;
 const root=document.documentElement,KEY='vs-text-size',SIZES=[['standard','Standard'],['large','Large'],['larger','Larger']];
 const get=()=>{try{return localStorage.getItem(KEY)||'standard';}catch(e){return root.dataset.textSize||'standard';}};
 const set=v=>{if(v==='standard')delete root.dataset.textSize;else root.dataset.textSize=v;try{v==='standard'?localStorage.removeItem(KEY):localStorage.setItem(KEY,v);}catch(e){}};
 const wrap=document.createElement('div');wrap.className='site-size notranslate';wrap.setAttribute('translate','no');
 wrap.innerHTML='<button type="button" class="site-size-button" aria-haspopup="true" aria-expanded="false" aria-controls="siteSizeMenu" aria-label="Text size" title="Text size"><span aria-hidden="true">Aa</span></button><div class="site-size-menu" id="siteSizeMenu" role="radiogroup" aria-label="Text size" hidden><p>Text size</p>'+SIZES.map(([k,l])=>'<button type="button" role="radio" data-size="'+k+'">'+l+'</button>').join('')+'</div>';
 const lang=header.querySelector('.site-lang');(lang||tabs).after(wrap);if(lang)lang.before(wrap);
 const btn=wrap.querySelector('.site-size-button'),menu=wrap.querySelector('.site-size-menu');
 const mark=()=>{const v=get();menu.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.size===v)));};
 const close=()=>{menu.hidden=true;btn.setAttribute('aria-expanded','false');};
 btn.addEventListener('click',e=>{e.stopPropagation();menu.hidden=!menu.hidden;btn.setAttribute('aria-expanded',String(!menu.hidden));if(!menu.hidden){mark();const c=menu.querySelector('[aria-checked=true]');if(c)c.focus();}});
 menu.addEventListener('click',e=>{const b=e.target.closest('[data-size]');if(!b)return;set(b.dataset.size);mark();});
 menu.addEventListener('keydown',e=>{const all=[...menu.querySelectorAll('[data-size]')],i=all.indexOf(document.activeElement);if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();all[(i+(e.key==='ArrowDown'?1:all.length-1))%all.length].focus();}});
 document.addEventListener('click',e=>{if(!wrap.contains(e.target))close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){close();btn.focus();}});
 mark();
})();
