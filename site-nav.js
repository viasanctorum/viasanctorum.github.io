'use strict';
function siteSection(pathname,search){const params=new URLSearchParams(search),file=(pathname.split('/').pop()||'index').replace(/\.html$/i,'');return file==='map'||file==='atlas'?'map':file==='country-research'?'research':params.get('view')==='saved'?'saved':params.get('view')==='calendar'?'calendar':params.get('view')==='about'?'about':params.get('story')||params.get('view')==='explore'||params.has('tag')?'explore':'today';}
function refreshSiteNavigation(){const section=siteSection(location.pathname,location.search);document.querySelectorAll('[data-site-nav]').forEach(a=>{if(a.dataset.siteNav===section)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});let n=0;try{const saved=JSON.parse(localStorage.getItem('via-sanctorum-reading')||'[]'),ids=new Set([...PLACES,...SACRED_SITES,...READING_LIVES,...CELEBRATIONS].map(p=>p.id));const visiting=JSON.parse(localStorage.getItem('via-sanctorum-route')||'[]');n=new Set([...(Array.isArray(saved)?saved:[]),...(Array.isArray(visiting)?visiting:[])].filter(id=>ids.has(id))).size;}catch{}document.querySelectorAll('[data-saved-count]').forEach(el=>el.textContent=n);}
refreshSiteNavigation();window.addEventListener('reading-list-changed',refreshSiteNavigation);window.addEventListener('popstate',refreshSiteNavigation);window.addEventListener('storage',refreshSiteNavigation);const siteHeader=document.querySelector('.site-header');if(siteHeader&&window.ResizeObserver)new ResizeObserver(()=>document.documentElement.style.setProperty('--site-header-height',siteHeader.offsetHeight+'px')).observe(siteHeader);

/* Header search: one box on every page. On the map it searches places on the map; elsewhere it opens Explore with the query. On small screens a magnifier button opens it as a full-width row. */
(function(){const header=document.querySelector('.site-header'),tabs=header&&header.querySelector('.site-tabs');if(!header||!tabs||header.querySelector('.site-search'))return;
 const onMap=/(?:^|\/)(?:map|atlas)\.html$/i.test(location.pathname);
 const icon='<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
 const form=document.createElement('form');form.className='site-search';form.setAttribute('role','search');
 form.innerHTML='<label class="sr-only" for="siteSearchInput">Search saints, places and themes</label><input id="siteSearchInput" type="search" name="q" autocomplete="off" placeholder="'+(onMap?'Search places on the map':'Search saints, places, themes')+'"><button type="submit" aria-label="Search">'+icon+'</button>';
 const params=new URLSearchParams(location.search);if(params.get('q'))form.querySelector('input').value=params.get('q');
 form.addEventListener('submit',ev=>{ev.preventDefault();const q=form.querySelector('input').value.trim();if(!q)return;location.href=(window.vsKeep||String)(onMap?'map.html?q='+encodeURIComponent(q):'index.html?view=explore&q='+encodeURIComponent(q)+'#discover');});
 const toggle=document.createElement('button');toggle.type='button';toggle.className='site-search-toggle';toggle.setAttribute('aria-label','Open search');toggle.setAttribute('aria-expanded','false');toggle.innerHTML=icon;
 toggle.addEventListener('click',()=>{const open=header.classList.toggle('search-open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close search':'Open search');if(open)form.querySelector('input').focus();});
 header.insertBefore(form,tabs);header.insertBefore(toggle,form);
})();

/* Reading in another language. The site stays in English; a reader may open Google Translate's translated copy of the page (translate.goog). The reader's own browser language (not their location) decides which language is offered; the choice is remembered on this device. */
(function(){
 if(typeof document==='undefined'||typeof location==='undefined')return;
 const tabs=document.querySelector('.site-tabs');if(!tabs||document.querySelector('.site-lang'))return; // only ever one language selector
 const L={id:['Bahasa Indonesia','Situs ini berbahasa Inggris. Ingin membacanya dalam Bahasa Indonesia dengan Google Terjemahan?','Baca dalam Bahasa Indonesia','Terjemahan mesin; nama dan istilah bisa kurang tepat.'],
 es:['Español','Este sitio está en inglés. ¿Quiere leerlo en español con Google Traductor?','Leer en español','Traducción automática; los nombres y términos pueden no ser exactos.'],
 it:['Italiano','Questo sito è in inglese. Vuoi leggerlo in italiano con Google Traduttore?','Leggi in italiano','Traduzione automatica: nomi e termini potrebbero non essere precisi.'],
 pt:['Português','Este site está em inglês. Deseja lê-lo em português com o Google Tradutor?','Ler em português','Tradução automática; nomes e termos podem não ser exatos.'],
 fr:['Français','Ce site est en anglais. Voulez-vous le lire en français avec Google Traduction ?','Lire en français','Traduction automatique : les noms et les termes peuvent être imprécis.'],
 de:['Deutsch','Diese Website ist auf Englisch. Möchten Sie sie mit Google Übersetzer auf Deutsch lesen?','Auf Deutsch lesen','Maschinelle Übersetzung – Namen und Begriffe können ungenau sein.'],
 pl:['Polski','Ta strona jest po angielsku. Czy chcesz ją czytać po polsku w Tłumaczu Google?','Czytaj po polsku','Tłumaczenie maszynowe – nazwy i terminy mogą być nieścisłe.'],
 nl:['Nederlands','Deze site is in het Engels. Wilt u hem in het Nederlands lezen met Google Translate?','Lezen in het Nederlands','Machinevertaling; namen en termen kunnen onnauwkeurig zijn.'],
 uk:['Українська','Цей сайт англійською мовою. Бажаєте читати його українською за допомогою Google Перекладача?','Читати українською','Машинний переклад: імена та терміни можуть бути неточними.'],
 vi:['Tiếng Việt','Trang web này bằng tiếng Anh. Bạn có muốn đọc bằng tiếng Việt với Google Dịch không?','Đọc bằng tiếng Việt','Bản dịch máy; tên và thuật ngữ có thể chưa chính xác.'],
 tl:['Filipino','Nasa Ingles ang site na ito. Gusto mo bang basahin ito sa Filipino gamit ang Google Translate?','Basahin sa Filipino','Makinang pagsasalin; maaaring hindi eksakto ang mga pangalan at termino.'],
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

