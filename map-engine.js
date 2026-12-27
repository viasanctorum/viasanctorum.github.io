/* Shared map interactions. Leaflet.markercluster 1.5.3 is vendored under MIT. */
'use strict';
const MAP_CATEGORIES=[['','All tags'],...TAG_CATALOGUE.filter(t=>t.mappedCount).map(t=>[t.id,t.display||t.label])];
let tagFilter='';
let mapClusters=null,areaFilter=null;
/* Town-level pins mark only the town (the exact grave, church or spot is not located), so they are hidden unless the visitor asks for them. */
const townLevel=p=>{const x=p?.precision||'';return /^(Town|Village|Area|City)\b/i.test(x)||/marker at (town|village|city) coordinates/i.test(x);};
let townHiddenCount=0;
/* Pin categories the visitor can show or hide: tombs where the body rests today, churches that keep relics, martyrdom sites, historic burials whose tomb no longer survives or is only recorded, and others such as memorials. */
const PIN_KINDS=['tomb','relics','martyr','historic','other'];
const PIN_KIND_LABELS={tomb:'Tomb',relics:'Relics',martyr:'Martyrdom',historic:'Historic burial',other:'Others'};
const pinKind=p=>{const t=p?.type||'',x=p?.precision||'';if(t==='Historic burial site'||/destroyed|site of (?:the )?(?:former|lost|original)|former (?:tomb|grave|burial)|historic burial/i.test(x))return 'historic';if(t==='Martyrdom site')return 'martyr';if(t==='Tomb')return 'tomb';if(t==='Relics'||/relic/i.test(t))return 'relics';return 'other';};
/* Saved choices from before the split had one 'tomb' toggle for tombs and relics together. That old setting now turns both on or both off. */
function pinKindsFromSaved(v,versioned){const s=new Set();for(const k of v){if(/^tombs?[\s/&+-]*(?:and[\s-]*)?relics?$/i.test(String(k))){s.add('tomb');s.add('relics');}else if(PIN_KINDS.includes(k))s.add(k);}if(!versioned.v2&&!v.includes('other'))s.add('other');if(!versioned.v3&&v.includes('tomb'))s.add('relics');return s;}
let pinKindsShown=(()=>{try{const v=JSON.parse(localStorage.getItem('via-sanctorum-pin-kinds')||'null');if(Array.isArray(v))return pinKindsFromSaved(v,{v2:!!localStorage.getItem('via-sanctorum-pin-kinds-v2'),v3:!!localStorage.getItem('via-sanctorum-pin-kinds-v3')});}catch{}return new Set(PIN_KINDS);})();
/* Counts per category for the records that pass every other filter, tallied while the list is filtered. */
let pinKindTally=new Map();
function pinKindTallyReset(){pinKindTally=new Map();}
function pinKindAllowed(p){if(!Number.isFinite(p?.lat))return true;const k=pinKind(p);pinKindTally.set(p.id,k);return pinKindsShown.has(k);}
function pinKindCounts(){const c=Object.fromEntries(PIN_KINDS.map(k=>[k,0]));for(const k of pinKindTally.values())c[k]++;return c;}
function syncPinKindCounts(){const c=pinKindCounts();document.querySelectorAll('[data-pin-count]').forEach(el=>{const n=c[el.dataset.pinCount]||0;el.textContent=n.toLocaleString('en');el.closest('[data-pin-kind]')?.setAttribute('aria-label',`${PIN_KIND_LABELS[el.dataset.pinCount]||''} (${n} ${n===1?'record':'records'})`);});}
function pinKindBadgeHTML(p){if(!Number.isFinite(p?.lat)||p.entityKind)return '';const k=pinKind(p);return `<span class="pin-kind-badge ${k}"><i class="legend-dot ${k}"></i>${PIN_KIND_LABELS[k]}</span>`;}
function syncPinKindButtons(){document.querySelectorAll('[data-pin-kind]').forEach(b=>{const on=pinKindsShown.has(b.dataset.pinKind);b.setAttribute('aria-pressed',String(on));b.classList.toggle('off',!on);});syncPinKindCounts();}
function togglePinKind(k){if(/^tombs?[\s/&+-]*(?:and[\s-]*)?relics?$/i.test(k)){const on=!(pinKindsShown.has('tomb')&&pinKindsShown.has('relics'));for(const x of ['tomb','relics'])on?pinKindsShown.add(x):pinKindsShown.delete(x);}else if(pinKindsShown.has(k))pinKindsShown.delete(k);else pinKindsShown.add(k);try{localStorage.setItem('via-sanctorum-pin-kinds',JSON.stringify([...pinKindsShown]));localStorage.setItem('via-sanctorum-pin-kinds-v2','1');localStorage.setItem('via-sanctorum-pin-kinds-v3','1');}catch{}syncPinKindButtons();if(typeof applyFilters==='function')applyFilters(false);}
if(typeof document!=='undefined'&&typeof document.addEventListener==='function'){document.addEventListener('click',ev=>{const b=ev.target.closest?.('[data-pin-kind]');if(b){ev.preventDefault();togglePinKind(b.dataset.pinKind);}});document.addEventListener('DOMContentLoaded',syncPinKindButtons);}
let showTownPins=(()=>{try{return localStorage.getItem('via-sanctorum-town-pins')==='1';}catch{return false;}})();
function setTownPins(on){showTownPins=!!on;try{localStorage.setItem('via-sanctorum-town-pins',showTownPins?'1':'0');}catch{}if($('#mapTownPins'))$('#mapTownPins').checked=showTownPins;}
const townPinsApply=()=>!!$('#mapTownPins');
const mapPage=()=>document.body?.classList.contains('map-only');
const wrapLongitude=x=>((x+180)%360+360)%360-180;
function inMapArea(p){if(!areaFilter)return true;const lng=wrapLongitude(p.lng),west=wrapLongitude(areaFilter.west),east=wrapLongitude(areaFilter.east);return p.lat>=areaFilter.south&&p.lat<=areaFilter.north&&(areaFilter.east-areaFilter.west>=359.9||(west<=east?lng>=west&&lng<=east:lng>=west||lng<=east));}
function mapCategory(){return tagFilter;}
function applyMapCategory(value){$('#collection').value='';$('#type').value='';const filter=discoveryFilterFor(value,[...RECORDS,...READING_LIVES]);tagFilter=filter.tag||'';if(filter.family){$('#family').value=filter.family;$('#branch').value=filter.branch||'';}if(filter.country)$('#country').value=filter.country;if(filter.query)$('#search').value=filter.query;}
function syncMapLayout(){const pane=document.querySelector('.map-pane'),toolbar=document.querySelector('.map-toolbar');if(pane&&toolbar)$('#atlas').style.setProperty('--map-toolbar-height',toolbar.offsetHeight+'px');}
function setupMapControls(){
 $('#mapFilterPanel').open=false;$('#worldMap').onclick=()=>fitPlaces(true);
 $('#mapFilterPanel').addEventListener('toggle',syncMapLayout);
 new ResizeObserver(syncMapLayout).observe(document.querySelector('.map-toolbar'));
 $('#mapCategory').add(new Option('All tags',''));
 for(const group of TAG_GROUPS){const tags=TAG_CATALOGUE.filter(t=>t.mappedCount&&t.group===group.label);if(!tags.length)continue;const opt=document.createElement('optgroup');opt.label=group.label;for(const t of tags)opt.append(new Option(t.display||t.label,t.id));$('#mapCategory').append(opt);}
 for(const family of [...new Set([...RECORDS,...READING_LIVES].flatMap(p=>p.families||[]))].sort())$('#mapFamily').add(new Option(family,family));
 $('#mapFamily').onchange=()=>{$('#family').value=$('#mapFamily').value;$('#branch').value='';applyFilters();};
 for(const c of coverageCountries())$('#mapCountry').add(new Option(c.country,c.country));
 $('#mapSearchForm').onsubmit=e=>{e.preventDefault();$('#search').value=$('#mapSearch').value;applyFilters();};
 $('#mapClearSearch').onclick=()=>{$('#mapSearch').value='';$('#search').value='';applyFilters();$('#mapSearch').focus();};
 $('#mapTownPins').checked=showTownPins;$('#mapTownPins').onchange=()=>{setTownPins($('#mapTownPins').checked);applyFilters(false);};
 $('#mapCategory').onchange=()=>{applyMapCategory($('#mapCategory').value);applyFilters();};
 $('#mapBranch').onchange=()=>{$('#branch').value=$('#mapBranch').value;applyFilters();};
 $('#mapStatus').onchange=()=>{$('#status').value=$('#mapStatus').value;applyFilters();};
 $('#mapCountry').onchange=()=>{region='All';$('#country').value=$('#mapCountry').value;applyFilters();};
 $('#searchArea').onclick=()=>{if(!map)return;const b=map.getBounds();areaFilter={south:b.getSouth(),north:b.getNorth(),west:b.getWest(),east:b.getEast()};applyFilters(false);};
 $('#clearArea').onclick=()=>{areaFilter=null;applyFilters();};
 $('#mapTownHidden').onclick=()=>{setTownPins(true);applyFilters(false);};
 $('#mapResultsToggle').onclick=()=>{const open=document.body.classList.toggle('map-results-open');$('#mapResultsToggle').setAttribute('aria-expanded',String(open));syncMapControls();map?.invalidateSize();};
 $('#mapResearchLink').onclick=()=>{if(readingMapMatches().length){document.body.classList.add('map-results-open');syncMapControls();$('#readingMapMatches').scrollIntoView({block:'nearest'});}else{openDialog('#aboutDialog');$('#researchQueue').scrollIntoView({block:'start'});}};
 if(mapPage()){
  const params=new URLSearchParams(location.search);const site=byId(params.get('site'));if(site&&townLevel(site))setTownPins(true);$('#search').value=site?site.name:params.get('q')||'';if(site)selected=site.id;const category=params.get('category')||'';if(category==='Secular Franciscans'){applyMapCategory('Franciscan');$('#branch').value='ofs';}else if(category)applyMapCategory(category);if(Object.hasOwn(BRANCHES,params.get('branch')))$('#branch').value=params.get('branch');
  {const family=params.get('family')&&((typeof canonicalFamilyLabel==='function'&&canonicalFamilyLabel(params.get('family')))||params.get('family'));if(family&&[...RECORDS,...READING_LIVES].some(p=>(p.families||[]).includes(family)))$('#family').value=family;}
  if(coverageCountries().some(c=>c.country===params.get('country')))$('#country').value=params.get('country');
  if(['Saint','Blessed','Venerable','Servant of God','Locally remembered Catholic'].includes(params.get('status')))$('#status').value=params.get('status');
 }
}
function syncMapControls(){if(typeof syncPinKindCounts==='function')syncPinKindCounts();if(!$('#mapSearch'))return;$('#mapFilterSummary').textContent=[(t=>t?.display||t?.label)(TAG_CATALOGUE.find(t=>t.id===tagFilter)),$('#family').value,$('#branch').value&&BRANCHES[$('#branch').value]?.[1],$('#status').value,$('#country').value].filter(Boolean).join(' · ');$('#mapSearch').value=$('#search').value;$('#mapCategory').value=mapCategory();$('#mapFamily').value=$('#family').value;$('#mapStatus').value=$('#status').value;const bc=$('#branch').value;$('#mapBranch').replaceChildren(new Option('All branches',''));for(const [code,[family,label]] of Object.entries(BRANCHES)){if(!$('#family').value||family===$('#family').value)$('#mapBranch').add(new Option(label,code));}$('#mapBranch').value=bc;document.querySelectorAll('[data-region]').forEach(b=>b.classList.toggle('active',b.dataset.region===region));$('#mapCountry').value=$('#country').value;$('#clearArea').hidden=!areaFilter;const sites=uniqueSites(filtered).length;$('#mapResultCount').textContent=`${sites} ${sites===1?'site':'sites'} · ${filtered.length} ${filtered.length===1?'record':'records'}${areaFilter?' in selected area':''}`;const hiddenTown=townPinsApply()&&!showTownPins?townHiddenCount:0;$('#mapTownHidden').hidden=!hiddenTown;$('#mapTownHidden').textContent=hiddenTown?`${hiddenTown} town-level ${hiddenTown===1?'place':'places'} hidden · Show`:'';$('#mapResultsToggle').textContent=document.body.classList.contains('map-results-open')?'Hide places':`Places (${filtered.length})`;const leads=$('#search').value.trim()?matchingCandidates($('#search').value.trim(),$('#country').value,$('#status').value,$('#family').value,$('#collection').value).length:0;const lives=readingMapMatches().length;$('#mapResearchLink').hidden=!(leads||lives);$('#mapResearchLink').textContent=lives?`${lives} ${lives===1?'life':'lives'} to read · place research continues`:`${leads} research ${leads===1?'lead':'leads'}`;const u=new URL('map.html',location.href);if($('#search').value)u.searchParams.set('q',$('#search').value);if(mapCategory())u.searchParams.set('category',mapCategory());if($('#family').value)u.searchParams.set('family',$('#family').value);if($('#branch').value)u.searchParams.set('branch',$('#branch').value);if($('#country').value)u.searchParams.set('country',$('#country').value);if($('#status').value)u.searchParams.set('status',$('#status').value);const previous=new URLSearchParams(location.search),linked=byId(previous.get('site'));for(const key of ['place','record','tool'])if(previous.has(key))u.searchParams.set(key,previous.get(key));if(linked&&$('#search').value===linked.name)u.searchParams.set('site',linked.id);$('#openMapPage').href=u.pathname+u.search;if(mapPage()&&typeof history!=='undefined'&&history.replaceState)history.replaceState({},'',u.pathname+u.search);}
function readVisitView(){try{const v=JSON.parse(localStorage.getItem('via-sanctorum-map-view')||'null');return v&&Array.isArray(v.center)&&v.center.length===2&&v.center.every(Number.isFinite)&&Number.isFinite(v.zoom)&&v.zoom>=2&&v.zoom<=18?v:null;}catch{return null;}}
function initMap(){
 if(!window.L){$('#mapError').hidden=false;return;}
 map=L.map('map',{zoomControl:false,scrollWheelZoom:!!mapPage(),minZoom:2,maxZoom:18,worldCopyJump:true}).setView([46,8],5);
 L.control.zoom({position:'bottomright'}).addTo(map);
 const tiles=L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',maxZoom:19});
 tiles.on('tileerror',()=>{if(++tileFailures>=4)$('#mapError').hidden=false;});tiles.on('tileload',()=>{$('#mapError').hidden=true;tileFailures=0;});tiles.addTo(map);
 if(L.markerClusterGroup)mapClusters=L.markerClusterGroup({maxClusterRadius:58,showCoverageOnHover:false,spiderfyOnMaxZoom:true,zoomToBoundsOnClick:true,spiderfyDistanceMultiplier:1.6,iconCreateFunction:cluster=>{const n=cluster.getChildCount();return L.divIcon({className:'site-cluster',html:`<span aria-label="${n} pilgrimage sites. Select to zoom in.">${n}</span>`,iconSize:[48,48]});}}).addTo(map);
 else $('#mapClusterNotice').textContent='Clustering is unavailable. Zoom in to separate places.';
 map.on('click',()=>map.scrollWheelZoom.enable());map.on('moveend',()=>{try{const c=map.getCenter();localStorage.setItem('via-sanctorum-map-view',JSON.stringify({center:[c.lat,c.lng],zoom:map.getZoom()}));}catch{}});
}
function icon(p){const index=route.findIndex(id=>siteKey(byId(id))===siteKey(p));const family='';return L.divIcon({className:'map-pin',html:`<div class="pin-inner ${family} ${pinKind(p)==='martyr'?'martyr':pinKind(p)==='historic'?'historic':pinKind(p)==='relics'?'relics':p.type==='Memorial'?'memorial':''} ${index>=0?'in-route':''}"><span>${index>=0?index+1:p.type==='Martyrdom site'?'✣':p.type==='Memorial'?'◇':pinKind(p)==='relics'?'✧':'✦'}</span></div>`,iconSize:[32,36],iconAnchor:[16,35],popupAnchor:[0,-30]});}
/* A popup taller than the free part of the map makes Leaflet pan the pin off screen, the cluster layer drops it, and the popup closes. Keep the list inside the space left under the toolbar and let it scroll. */
function popupTopInset(){const toolbar=document.querySelector('.map-toolbar'),mapElement=$('#map');return mapPage()&&window.matchMedia?.('(max-width:700px)').matches&&toolbar&&mapElement?Math.max(30,toolbar.getBoundingClientRect().bottom-mapElement.getBoundingClientRect().top+16):30;}
function popupMaxHeight(){const mapElement=$('#map');if(!mapElement)return 360;const free=mapElement.clientHeight-popupTopInset()-110;return Math.max(150,Math.min(360,free));}
function renderMarkers(fit=true){
 if(!map)return;if(mapClusters)mapClusters.clearLayers();else markers.forEach(m=>m.remove());markers=[];if(routeLine){routeLine.remove();routeLine=null;}
 const displayLng=longitudeFrame([...filtered,...route.map(byId)]);
 for(const p of uniqueSites(filtered)){
  const occupants=filtered.filter(x=>siteKey(x)===siteKey(p)),popup=document.createElement('div');popup.className='site-popup';popup.innerHTML=`<strong>${escapeHTML(p.site)}</strong><p>${escapeHTML(p.city)} · ${escapeHTML(p.country)}</p><small>${escapeHTML(typeof pinPrecision==='function'?pinPrecision(p):'Approximate venue pin')} · ${occupants.length} ${occupants.length===1?'record':'records'}</small>`;
  // One button per person: a tomb and a relic record of the same person at one site open the same page.
  const people=typeof personCanonical==='function'?occupants.filter((x,i,a)=>a.findIndex(y=>personCanonical(y).id===personCanonical(x).id)===i):occupants;
  for(const person of people){const b=document.createElement('button');b.textContent=typeof personName==='function'?personName(person):person.name;b.onclick=()=>openDetail(person.id);popup.append(b);}
  if(townLevel(p))popup.querySelector('small').textContent=`Town-level pin: the exact spot is not located · ${occupants.length} ${occupants.length===1?'record':'records'}`;
  const sitePopup=L.popup({maxWidth:390,minWidth:240,autoPanPadding:[25,30],className:occupants.length>3?'long-popup':''}).setContent(popup);
  Object.defineProperty(sitePopup.options,'maxHeight',{get:popupMaxHeight,configurable:true});Object.defineProperty(sitePopup.options,'autoPanPaddingTopLeft',{get:()=>[25,popupTopInset()],configurable:true});
  const marker=L.marker([p.lat,displayLng(p.lng)],{icon:icon(p),title:`${p.site} · ${occupants.length} ${occupants.length===1?'record':'records'}`,alt:p.name}).bindPopup(sitePopup);marker._siteKey=siteKey(p);marker.on('popupopen',()=>{const t=document.querySelector('.map-toolbar'),b=$('#mapToolbarToggle');if(mapPage()&&occupants.length>2&&t&&b&&!t.classList.contains('toolbar-collapsed')&&window.matchMedia?.('(max-width:700px)').matches&&popupMaxHeight()<300){b.click();requestAnimationFrame(()=>sitePopup.isOpen()&&sitePopup.update());}});marker.on('click',()=>{selected=p.id;renderCards();});markers.push(marker);
 }
 if(mapClusters)mapClusters.addLayers(markers);else markers.forEach(m=>m.addTo(map));
 if(route.length>1)routeLine=L.polyline(route.map(id=>[byId(id).lat,displayLng(byId(id).lng)]),{color:'#ac8049',weight:3,dashArray:'5 7',opacity:.8,interactive:false}).addTo(map);
 if(fit)fitPlaces();
}
function fitPlaces(showAll=false){
 if(!map)return;map.invalidateSize();if(!filtered.length){map.setView([46,8],5);return;}
 const toolbar=document.querySelector('.map-toolbar'),pane=document.querySelector('.map-pane');
 const leftPanel=mapPage()&&pane.clientWidth>900;
 const options={paddingTopLeft:leftPanel?[toolbar.offsetWidth+40,30]:[25,toolbar.offsetHeight+35],paddingBottomRight:[40,65],maxZoom:filtered.length===1?14:15};
 if(!showAll&&!$('#search').value&&!$('#country').value&&region==='All'&&new Set(filtered.map(p=>p.region)).size>3){const last=readVisitView();map.setView(last?.center||[46,8],last?.zoom||5);return;}
 const displayLng=longitudeFrame([...filtered,...route.map(byId)]);map.fitBounds(filtered.map(p=>[p.lat,displayLng(p.lng)]),options);
}
function focusPlace(id){const p=byId(id);if(!p||!map)return;selected=id;if(mapPage()){document.body.classList.remove('map-results-open');$('#mapResultsToggle').setAttribute('aria-expanded','false');syncMapControls();}$('#atlas').classList.remove('list-only');const marker=markers.find(m=>m._siteKey===siteKey(p));if(!marker)return;$('#atlas').scrollIntoView({behavior:'smooth',block:'start'});map.invalidateSize();if(mapClusters)mapClusters.zoomToShowLayer(marker,()=>marker.openPopup());else{map.setView(marker.getLatLng(),15);marker.openPopup();}renderCards();}
