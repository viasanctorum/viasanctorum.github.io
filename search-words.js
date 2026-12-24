'use strict';
/* Search in the reader's own language. The lives are written in English, so a reader on a translated page
   (or anyone) who types "Franz von Assisi", "Juan de la Cruz", "Santo Yosef" or "聖フランシスコ・ザビエル"
   gets the English names and words added to the search. Each entry: English | words in other languages. */
const SEARCH_WORDS_TABLE=`
francis|franz|franziskus|francesco|francisco|francois|franciszek|fransiskus|frans|franciscus|phanxico|francesc|франциск|франциско
francesca|franziska|francisca|francoise|franciszka|fransiska
xavier|xaver|xaverius|saverio|javier|xavier|ksawery|xaveri|xavie
john|johannes|johann|hans|giovanni|juan|jean|joao|jan|yohanes|ioannes|ivan|iwan|gioan|giovan|joan|jon|jhon|іван|иоанн
joan|jane|jeanne|juana|giovanna|johanna|joanna|joana|ioana
joseph|josef|giuseppe|jose|jozef|jozsef|yosef|yusuf|giuse|josep|йосип|иосиф
mary|maria|marie|marija|maryja|mariam|maryam|марія|мария
peter|petrus|pietro|pedro|pierre|piotr|pieter|pere|pedru|phero|петро|петр
paul|paulus|paolo|pablo|paulo|pawel|pal|phaolo|павло|павел
anthony|antony|antonius|antonio|antoine|antoni|anton|anton|antonin|anthonius|антоній|антоний
clare|klara|chiara|clara|claire|klaire
teresa|therese|theresia|teresia|tereza|teresa|terezia|teresinha|tereska
catherine|katharina|caterina|catalina|katarzyna|katarina|katalin|caterine|katerina
elizabeth|elisabeth|elisabetta|isabel|isabella|elzbieta|elisabet|erzsebet|elisabete|elizabet
ignatius|ignazio|ignacio|ignace|ignacy|ignasius|inhaxio|inaxio
dominic|dominikus|domenico|domingo|dominique|dominik|daminh
benedict|benedikt|benedetto|benito|benoit|benedykt|benediktus|bento
augustine|augustinus|agostino|agustin|augustin|augustyn|agustinus|agostinho
thomas|tommaso|tomas|tomasz|toma|tomas
james|jakobus|jacobus|giacomo|santiago|jacques|jakub|yakobus|jaime|diego|giacobe|tiago
andrew|andreas|andrea|andres|andre|andrzej|andrei|andrij|anre|андрій|андрей
matthew|matthaus|matteo|mateo|matthieu|mateusz|matius|mateus
mark|markus|marco|marcos|marc|marek
luke|lukas|luca|lucas|luc|lukasz
stephen|stephan|stefan|stefano|esteban|etienne|szczepan|stefanus|estevao|istvan
george|georg|giorgio|jorge|georges|jerzy|georgius
michael|michele|miguel|michel|michal|mikael|micheal|mihaly
bernard|bernhard|bernardo|bernardus|bernat
bonaventure|bonaventura|buenaventura|boaventura
clement|klemens|clemente|clemens
gregory|gregor|gregorio|gregoire|grzegorz|gregorius
jerome|hieronymus|girolamo|jeronimo|hieronim|hieronimus
ambrose|ambrosius|ambrogio|ambrosio|ambroise|ambrozy
lawrence|laurentius|lorenzo|laurent|wawrzyniec|lourenco|laurensius|lorenz
sebastian|sebastiano|sebastien|sebastianus|sebastiao
agnes|agnese|ines|agnieszka
lucy|lucia|lucie|lucja|lusia|luzia
cecilia|cacilia|cecile|cecylia|sesilia
monica|monika|monique
rose|rosa|roza
margaret|margarete|margarethe|margherita|margarita|marguerite|malgorzata|margareta
helen|helena|elena|helene|ilona
anne|anna|ana|ann
joachim|gioacchino|joaquin|joaquim|yoakim
pius|pio|pie
pio of pietrelcina|pater pio|padre pio|pere pio|ojciec pio|bapa pio
teresa of calcutta|mutter teresa|madre teresa|mere teresa|matka teresa|bunda teresa|ibu teresa
leo|leone|leon
vincent|vinzenz|vincenzo|vicente|wincenty|vinsensius|vincentius
charles|karl|carlo|carlos|karol|karolus
louis|ludwig|luigi|luis|ludwik|ludovikus|ludovico|lluis
henry|heinrich|enrico|enrique|henri|henryk|henrikus
william|wilhelm|guglielmo|guillermo|guillaume|willem
philip|philipp|filippo|felipe|philippe|filip|filipus
bartholomew|bartholomaus|bartolomeo|bartolome|barthelemy|bartlomiej|bartolomeus
nicholas|nikolaus|niccolo|nicola|nicolas|mikolaj|nikolas|nicolau|миколай|николай
martin|martino|martinus|marcin
christopher|christophorus|cristoforo|cristobal|christophe|krzysztof|kristoforus
cyril|kyrill|cirillo|cirilo|cyrille|cyryl|sirilus
methodius|method|metodio|methode|metody|metodiusz
patrick|patrizio|patricio|patryk|patrisius|padraig
bridget|birgitta|brigitta|brigida|brygida|brigitte
hedwig|edvige|eduvigis|jadwiga
wenceslaus|wenzel|venceslao|wenceslao|waclaw|vaclav
adalbert|adalberto|wojciech|vojtech|albert
casimir|kasimir|casimiro|kazimierz
stanislaus|stanislao|estanislao|stanislaw
faustina|faustyna
damien|damian|damiano|damiao
christ|christus|cristo|chrystus|kristus|christo|krist
jesus|jesu|gesu|jezus|yesus|giesu
cross|kreuz|croce|cruz|croix|krzyz|salib|kruis
angel|engel|angelo|angel|ange|aniol|malaikat
heart|herz|cuore|corazon|coeur|serce|hati
saint|heilige|heiliger|heiligen|hl|santo|santa|san|sant|sao|sainte|st|swiety|swieta|sw|santi|santos|santas|sto|thanh|святий|свята|святой
blessed|selig|selige|seliger|seligen|beato|beata|beati|beatos|bienheureux|bienheureuse|blogoslawiony|blogoslawiona|bienaventurado|zalig|chan phuoc|блаженний|блаженный
venerable|ehrwurdig|ehrwurdige|venerabile|venerable|venerabil|czcigodny|eerbiedwaardig
martyr|martyrs|martyrer|martyrerin|martire|martiri|martir|martires|martyre|meczennik|meczennicy|meczenniczka|martelaar|мученик|мучениця
pope|papst|papa|pape|papiez|paus|giao hoang
bishop|bischof|vescovo|obispo|eveque|biskup|uskup|bisschop|giam muc
archbishop|erzbischof|arcivescovo|arzobispo|archeveque|arcybiskup|uskup agung
priest|priester|sacerdote|pretre|kaplan|ksiadz|imam|pastor|padre|linh muc|presbitero
monk|monch|monaco|monje|moine|mnich|biarawan|monnik
nun|nonne|suora|monja|religieuse|zakonnica|biarawati|siostra|hermana
virgin|jungfrau|vergine|virgen|vierge|dziewica|perawan|maagd
hermit|einsiedler|eremita|ermite|pustelnik|pertapa|kluizenaar
missionary|missionar|missionario|misionero|missionnaire|misjonarz|misionaris|missionaris
widow|witwe|vedova|viuda|veuve|wdowa|janda|weduwe
mother|mutter|madre|mere|matka|ibu|moeder|mae
father|vater|pere|ojciec|bapa|pater|vader|pai|romo
padre|pater|ojciec|romo
child|children|kind|kinder|bambino|bambini|nino|ninos|enfant|enfants|dziecko|dzieci|anak|kinderen
youth|jugend|giovani|jovenes|jeunes|mlodziez|pemuda|remaja
tomb|grab|tomba|tumba|tombeau|grob|makam|graf|sepolcro|sepulcro
relics|reliquien|reliquie|reliquias|reliques|relikwie|relikui|relieken
pilgrimage|wallfahrt|pellegrinaggio|peregrinacion|pelerinage|pielgrzymka|ziarah|bedevaart|romaria
church|kirche|chiesa|iglesia|eglise|kosciol|gereja|kerk|igreja
monastery|kloster|monastero|monasterio|monastere|klasztor|biara|klooster|mosteiro|abtei|abbazia|abadia|abbaye|opactwo
convent|konvent|convento|couvent
cathedral|dom|kathedrale|cattedrale|catedral|cathedrale|katedra|katedral|duomo
doctor|arzt|medico|medecin|lekarz|dokter|arts
teacher|lehrer|lehrerin|insegnante|maestro|maestra|profesor|enseignant|nauczyciel|guru|leraar
nurse|krankenschwester|infermiera|enfermera|infirmiere|pielegniarka|perawat|verpleegster
poor|arme|armen|poveri|pobres|pauvres|ubodzy|miskin|armen
sick|kranke|kranken|malati|enfermos|malades|chorzy|sakit|zieken
franciscan|franziskaner|francescano|francescani|franciscano|franciscanos|franciscain|franciscains|franciszkanin|franciszkanie|fransiskan|minderbroeder
jesuit|jesuiten|gesuita|gesuiti|jesuita|jesuitas|jesuite|jesuites|jezuita|jezuici|yesuit|jezuiet
dominican|dominikaner|domenicano|domenicani|dominico|dominicos|dominicain|dominicains|dominikanin|dominikanie|dominikan
benedictine|benediktiner|benedettino|benedettini|benedictino|benedictinos|benedictin|benedictins|benedyktyn|benediktin
carmelite|karmeliten|karmelitin|carmelitano|carmelitani|carmelita|carmelitas|carme|carmes|karmelita|karmelit
poor clares|klarissen|clarisse|clarisas|clarisses|klaryski|klaris
rome|rom|roma|rzym
milan|mailand|milano|mediolan
naples|neapel|napoli|napoles|neapol
florence|florenz|firenze|florencia|florencja
venice|venedig|venezia|venecia|venise|wenecja
padua|padova|padoue|padwa
assisi|assise|asyz|asis
jerusalem|jerusalen|gerusalemme|jerozolima|yerusalem
egypt|agypten|egitto|egipto|egypte|egipt|mesir
france|frankreich|francia|francja|prancis|frankrijk|franca
spain|spanien|spagna|espana|espagne|hiszpania|spanyol|spanje|espanha
italy|italien|italia|italie|wlochy|italie
germany|deutschland|germania|alemania|allemagne|niemcy|jerman|duitsland|alemanha
poland|polen|polonia|pologne|polska|polandia
japan|giappone|japon|japonia|jepang|japao
china|cina|chine|chiny|tiongkok|cina
korea|corea|coree|korea selatan
mexico|mexiko|messico|meksyk|meksiko
ireland|irland|irlanda|irlande|irlandia
england|inghilterra|inglaterra|angleterre|anglia|inggris|engeland
portugal|portogallo|portugalia
netherlands|niederlande|paesi bassi|paises bajos|pays-bas|holandia|belanda|nederland
belgium|belgien|belgio|belgica|belgique|belgia|belgie
hungary|ungarn|ungheria|hungria|hongrie|wegry|hongaria|hongarije
austria|osterreich|autriche|oostenrijk
switzerland|schweiz|svizzera|suiza|suisse|szwajcaria|swiss|zwitserland
vietnam|viet nam
philippines|philippinen|filippine|filipinas|filipina|pilipinas
indonesia|indonesien|indonesie
india|indien|inde|indie
africa|afrika|afrique
america|amerika|amerique|ameryka
ukraine|ukraina|україна
lithuania|litauen|lituania|litwa
uganda|ouganda
brazil|brasilien|brasile|brasil|bresil|brazylia
`;
const SEARCH_WORDS_CJK=`
francis|フランシスコ|方济各|方濟各|프란치스코
xavier|ザビエル|沙勿略|하비에르
john|ヨハネ|若望|요한
paul|パウロ|保禄|保祿|바오로
peter|ペトロ|伯多禄|伯多祿|베드로
mary|マリア|玛利亚|瑪利亞|마리아
joseph|ヨセフ|若瑟|요셉
teresa|テレサ|德兰|德蘭|데레사
anthony|アントニオ|安多尼|안토니오
clare|クララ|嘉勒|클라라
ignatius|イグナチオ|依纳爵|依納爵|이냐시오
dominic|ドミニコ|道明|도미니코
augustine|アウグスチヌス|奥斯定|奧斯定|아우구스티노
taegon|金大建|김대건
andrew|アンデレ|安德肋|안드레아
kolbe|コルベ|高比|콜베
saint|聖人|圣人|聖|圣|성인
blessed|福者|真福|복자
martyr|殉教者|殉教|殉道者|殉道|순교자
pope|教皇|교황
`;
const SEARCH_WORDS=(()=>{const map=new Map(),fold=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,'').replace(/[łŁ]/g,'l').replace(/[đĐ]/g,'d').replace(/ß/g,'ss').replace(/[øØ]/g,'o').replace(/[æÆ]/g,'ae').replace(/[œŒ]/g,'oe');
 const add=(k,v)=>{k=fold(k).trim();if(!k)return;const s=map.get(k)||new Set();v.forEach(x=>s.add(x));map.set(k,s);};
 for(const line of SEARCH_WORDS_TABLE.trim().split('\n')){const [en,...rest]=line.split('|').map(x=>x.trim()).filter(Boolean);for(const w of rest)if(fold(w)!==en)add(w,[en]);}
 const cjk=[];for(const line of SEARCH_WORDS_CJK.trim().split('\n')){const [en,...rest]=line.split('|');for(const w of rest)cjk.push([fold(w),en]);}
 cjk.sort((a,b)=>b[0].length-a[0].length);
 return {map,cjk,fold};})();
// Small words that carry no meaning in a search ("Franz von Assisi", "Juan de la Cruz", "Rosa da Lima").
const SEARCH_STOPWORDS=new Set(['von','vom','zu','der','die','das','den','dem','des','de','di','da','do','dos','das','del','della','dello','delle','degli','dei','du','la','le','les','lo','el','los','las','van','ter','z','ze','dari','ng','ni','y','e','et','und','i','dan','at','va','und','en','the','of','and','a']);
/* Each search word becomes a group of acceptable spellings: the word itself plus its English equivalents. */
function searchWordGroups(query){
 let q=SEARCH_WORDS.fold(query).replace(/[.,;:!?()"“”«»„·・]/g,' ');
 const CJK=/[\u1100-\u11ff\u3040-\u30ff\u3130-\u318f\u3400-\u9fff\uac00-\ud7af\u3099\u309a]+/g;if(CJK.test(q)){let found=false;for(const [w,en] of SEARCH_WORDS.cjk)if(q.includes(w)){q=q.split(w).join(' '+en+' ');found=true;}if(found)q=q.replace(CJK,' ');}
 let words=q.trim().split(/\s+/).filter(Boolean);
 // two-word phrases in the table ("chan phuoc", "poor clares", "giao hoang")
 const out=[];for(let i=0;i<words.length;i++){const two=i+1<words.length?words[i]+' '+words[i+1]:null;if(two&&SEARCH_WORDS.map.has(two)){out.push([two,...SEARCH_WORDS.map.get(two)]);i++;continue;}const w=words[i];if(words.length>1&&SEARCH_STOPWORDS.has(w))continue;out.push([w,...(SEARCH_WORDS.map.get(w)||[])]);}
 return out;}
if(typeof module!=='undefined')module.exports={searchWordGroups};
