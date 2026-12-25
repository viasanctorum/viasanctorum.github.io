'use strict';
function easterDate(year){const a=year%19,b=Math.floor(year/100),c=year%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;return new Date(Date.UTC(year,Math.floor(n/31)-1,n%31+1,12));}
function calendarDate(e,year){
 const iso=d=>d.toISOString().slice(0,10),plus=(d,n)=>new Date(d.valueOf()+n*86400000),easter=easterDate(year);
 if(e.date){
  const date=new Date(Date.UTC(year,Number(e.date.slice(0,2))-1,Number(e.date.slice(3)),12)),day=date.getUTCDay(),fromEaster=Math.round((date-easter)/86400000);
  if(e.id==='roman-42'||/Annunciation of the Lord/.test(e.name||'')){
   if(fromEaster>=-7&&fromEaster<=7)return iso(plus(easter,8));
   if(day===0)return iso(plus(date,1));
  }
  if(e.date==='03-19'&&/Joseph/.test(e.name||'')){
   if(fromEaster>=-7&&fromEaster<0)return iso(plus(easter,-8));
   if(day===0)return iso(plus(date,1));
  }
  if(e.date==='12-08'&&/Immaculate Conception/.test(e.name||'')&&day===0)return iso(plus(date,1));
  return iso(date);
 }
 const offsets={'Ash Wednesday':-46,'Palm Sunday':-7,'Holy Thursday':-3,'Good Friday':-2,'Holy Saturday':-1,'Easter Sunday':0,'Second Sunday of Easter':7,'Thursday in the Sixth Week of Easter':39,'Pentecost Sunday':49,'Monday after Pentecost':50,'First Sunday after Pentecost':56,'Thursday after Holy Trinity':60,'Friday after the Second Sunday after Pentecost':68,'Saturday after the Second Sunday after Pentecost':69};
 if(Object.hasOwn(offsets,e.rule))return iso(plus(easter,offsets[e.rule]));
 if(e.rule==='Sunday after 6 January'){const d=new Date(Date.UTC(year,0,6,12));return iso(plus(d,7-d.getUTCDay()));}
 if(e.rule==='Last Sunday in Ordinary Time'){const d=new Date(Date.UTC(year,10,26,12));return iso(plus(d,-d.getUTCDay()));}
 if(e.rule==='First Sunday of Advent'){const d=new Date(Date.UTC(year,11,3,12));return iso(plus(d,-d.getUTCDay()));}
 if(/Octave of Christmas/.test(e.rule||'')){const d=new Date(Date.UTC(year,11,25,12)),offset=7-d.getUTCDay();return iso(plus(d,offset===7?5:offset));}
 return null;
}
function calendarPriority(e){if(Number.isFinite(e.priority))return e.priority;const rank=(e.rank||'').toLowerCase();return rank.includes('solemn')?20:rank==='feast'?40:rank==='memorial'?50:60;}
function romanOnDate(date){return ROMAN_CALENDAR.entries.filter(e=>calendarDate(e,Number(date.slice(0,4)))===date).sort((a,b)=>calendarPriority(a)-calendarPriority(b));}
function allCalendarEntries(records,year){const general=ROMAN_CALENDAR.entries.map(e=>({...e,when:calendarDate(e,year),general:true}));const key=p=>typeof personCanonical==='function'?(personCanonical(p)||p).id:p.id,label=p=>typeof personName==='function'?personName(p):p.name,once=new Set();const local=records.filter(p=>{if(!p.feast)return false;const k=key(p);if(general.some(e=>e.date===p.feast&&e.recordIds?.some(id=>id===p.id||key(id)===k)))return false;if(once.has(k+'|'+p.feast))return false;once.add(k+'|'+p.feast);return true;}).map(p=>({id:'library-'+key(p),name:label(p),date:p.feast,when:year+'-'+p.feast,rank:'Sourced commemoration',scope:p.calendar,source:p.feastSource||p.statusSource||p.locationSource,recordIds:[key(p)],general:false}));return [...general,...local].sort((a,b)=>String(a.when||'').localeCompare(b.when||'')||calendarPriority(a)-calendarPriority(b)||a.name.localeCompare(b.name));}
function isDateObservance(p,date){const observances=p.romanObservances||[];return observances.some(e=>calendarDate(e,Number(date.slice(0,4)))===date)||(p.feast===date.slice(5)&&!observances.some(e=>e.date===p.feast));}
