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
/* "Did you mean". When a search finds fewer than three people, names that come close to what was typed are offered under the search box.
   Names only, never the full text, and the normal results stay as they were. Three layers:
   1. the same given name in other languages (NAME_FAMILIES, copied from research/name-families.json by scripts/build-name-families.cjs),
   2. spelling slips: a trigram index of every word in every name and alias, then at most one changed, missing, extra or swapped letter
      in a word of 4 or 5 letters and two in a longer word,
   3. sound-alike spellings compared alike: accents, ph and f, th and t, y and i, ou and u, double letters, and the endings -us, -ius, -io, -o, -e, -a.
   The index is built once, on the first search that needs it (window.vsNameSuggestBuildMs). */
// name-families:start
const NAME_FAMILIES=[["john","jean","juan","giovanni","johannes","johann","joao","jan","ioannes","joannes","ivan","iwan","hans","jon","johan","janos","jovan","yohanes","sean","ian","evan"],["joan","jane","jeanne","juana","giovanna","johanna","joanna","joana","jana","janina","ioanna"],["peter","pierre","pedro","pietro","petrus","piotr","pieter","pere","pier","piero","petro","petr","peder","pedru"],["francis","francois","francisco","francesco","franziskus","franciszek","franciscus","franz","frans","francesc","fransiskus","frank"],["frances","francoise","francisca","francesca","franziska","franciszka","fransiska"],["mary","marie","maria","marija","maryja","mariam","maryam","miriam","mari"],["anthony","antony","antoine","antonio","antonius","anton","antoni","antonin","antao"],["antonia","antoinette","antonietta","antonina"],["james","jacques","jacob","jacobus","giacomo","jakob","jakub","jakobus","santiago","jaime","jaume","jacopo","iacopo","jacobo","tiago","iago"],["thomas","tommaso","tomas","tomasz","toma","tomaso","tomasso"],["joseph","jose","giuseppe","josef","jozef","josep","josephus","iosif","yosef","giuse"],["josephine","josefa","giuseppina","josepha","jozefa","josefina","josephina"],["andrew","andre","andres","andrea","andreas","andrzej","andrei","andrija","andries"],["william","guillaume","guglielmo","guillermo","wilhelm","willem","guilherme","gulielmus","guillem","wilhelmus"],["paul","paolo","pablo","paulo","paulus","pawel","pau","pal","pavel","poul"],["paula","paola","paule","pauline","paulina","pavla"],["louis","luis","luigi","ludwig","ludovico","lodovico","ludovicus","ludwik","lluis","lewis","aloysius","alois","aloisio","luiz","lodewijk"],["louise","luisa","luise","ludovica","louisa","luigia","ludwika"],["martin","martino","martinus","marcin","martim","maarten"],["michael","michel","michele","miguel","michal","michiel","mikael","mihaly","micheal"],["margaret","marguerite","margarete","margarethe","margherita","margarita","malgorzata","margareta","margaretha","margarida","margriet","marketa"],["nicholas","nicolas","nicola","niccolo","nicolo","nikolaus","nicolaus","mikolaj","nicolau","nikola","klaus","mykola"],["bartholomew","barthelemy","bartolomeo","bartolome","bartholomaus","bartlomiej","bartolomeu","bartholomeus","bartolo"],["stephen","etienne","stefano","esteban","stephan","stefan","szczepan","estevao","stephanus","istvan","steven"],["catherine","catharine","caterina","catalina","katharina","katarzyna","catarina","katarina","katherine","kateri","catharina","katalin","caterine"],["felix","felice","feliks","felis"],["vincent","vincenzo","vicente","vincentius","wincenty","vicenc"],["didacus","diego","didace","diogo","didak"],["dominic","dominique","domenico","domingo","dominicus","dominik","domingos"],["bernard","bernardo","bernhard","bernat","bernardus"],["bernardine","bernardino","bernardin","bernardinus"],["philip","philippe","filippo","felipe","philipp","filip","philippus","filipe"],["alphonsus","alphonse","alfonso","alonso","alfons","alfonsus","afonso","alphonsa"],["angelo","ange","angel","angelus","aniol"],["angela","angele","angelique"],["benedict","benoit","benedetto","benito","benedikt","benedykt","benedictus","bento","benet"],["benedicta","benedetta","benoite","benita","benedykta"],["elizabeth","elisabeth","elisabetta","isabel","isabella","isabelle","elzbieta","elisabet","erzsebet","elisabete","ysabel","isabeau"],["gregory","gregoire","gregorio","gregor","grzegorz","gregorius"],["leo","leon","leone","leao","lev"],["julian","julien","giuliano","julianus","juliano"],["juliana","julienne","giuliana","juliane","julianna"],["teresa","therese","theresa","theresia","tereza","teresia","teresinha"],["anne","anna","ana","ann","hanna","hannah"],["charles","carlo","carlos","karl","karol","carolus","carl","karel"],["matthew","matteo","mateo","matthieu","mateusz","matthaus","mateus","matthaeus","matheus"],["matthias","mattia","matias","maciej","mathias"],["simon","simone","simao","szymon"],["alexander","alessandro","alejandro","alexandre","aleksander","alexandros","alexandru"],["jerome","girolamo","jeronimo","hieronymus","hieronim","geronimo"],["gerard","gerardo","gherardo","gerhard","gerardus"],["christopher","christophe","cristoforo","cristobal","christoph","krzysztof","christophorus","cristovao"],["agnes","agnese","ines","agnieszka","ynes","anezka"],["robert","roberto","robertus"],["augustine","augustin","agostino","agustin","augustinus","augustyn","agostinho","austin"],["mark","marc","marco","marcos","markus","marek","marcus"],["emmanuel","manuel","emanuele","emanuel","manoel"],["george","georges","giorgio","jorge","georg","jerzy","georgius","jiri"],["henry","henri","enrico","enrique","heinrich","henryk","henricus","hendrik","enric"],["sebastian","sebastien","sebastiano","sebastiao","sebastianus"],["richard","riccardo","ricardo","ryszard","richardus"],["theodore","theodor","teodoro","theodorus","teodor","theodoros"],["edward","edouard","eduardo","edoardo","eduard"],["luke","luc","luca","lucas","lukas","lukasz"],["bonaventure","bonaventura","buenaventura","boaventura"],["clare","claire","chiara","clara","klara"],["boniface","bonifacio","bonifatius","bonifacius"],["albert","alberto","albertus","albrecht"],["gabriel","gabriele"],["clement","clemente","clemens","klemens"],["ignatius","ignace","ignacio","ignazio","ignacy","inigo"],["lawrence","laurence","laurent","lorenzo","laurentius","lorenz","wawrzyniec","lourenco"],["cyril","cyrille","cirillo","cirilo","cyrillus","cyryl","kyrill"],["hugh","hugues","hugo","ugo"],["daniel","daniele","danilo"],["giles","gilles","egidio","egidius","aegidius","gil","idzi"],["ambrose","ambroise","ambrogio","ambrosio","ambrosius","ambrozy"],["conrad","corrado","konrad","conrado","conradus"],["beatrice","beatrix","beatriz","beatrycze"],["denis","dionysius","dionigi","dionisio","denys","dennis","dionizy"],["adrian","adriano","adrien","hadrian","adrianus","hadrianus"],["isidore","isidoro","isidorus","isidor","izydor"],["victor","vittore","vitor","wiktor","viktor"],["ferdinand","fernando","ferdinando","fernand","ferran"],["helen","helena","helene","elena","ellen","jelena"],["christina","christine","cristina","krystyna","kristina"],["gaspar","gaspard","gaspare","caspar","kaspar","jasper","kacper"],["melchior","melchiorre","melchor"],["balthasar","baltasar","baldassarre","balthazar","baltazar"],["raymond","raimondo","ramon","raimundo","raymund","raimund","raymundus","rajmund"],["constance","constantia","costanza","constanza","konstancja"],["constantine","costantino","constantino","konstantin","constantin","constantinus","konstanty"],["cornelius","cornelio","corneille","cornelis","korneliusz"],["eugene","eugenio","eugenius","eugen","eugeniusz"],["edmund","edmond","edmondo","edmundo"],["thaddeus","taddeo","tadeo","tadeusz","thaddaus","thadee"],["innocent","innocenzo","inocencio","innocentius","innocenty"],["damian","damien","damiano","damiao","damianus"],["claude","claudio","claudius"],["basil","basile","basilio","basilius","bazyli","vasyl"],["valentine","valentin","valentino","valentinus","walenty"],["cecilia","cecile","caecilia","cecylia","cacilia"],["maurice","maurizio","mauricio","moritz","mauritius","maurycy"],["rose","rosa","roza"],["hyacinth","hyacinthe","giacinto","jacinto","jacek","hyacinthus"],["jacinta","giacinta","hyacintha"],["joachim","gioacchino","joaquin","joaquim"],["lucy","lucia","lucie","luzia","lucja"],["elias","elijah","elia","elie","eliasz"],["timothy","timothee","timoteo","timotheus","tymoteusz"],["urban","urbano","urbain","urbanus"],["pius","pio","pie"],["herman","hermann","ermanno","hermannus"],["christian","christiaan","cristiano","krystian","christianus"],["raphael","raffaele","rafael","rafal"],["patrick","patrice","patrizio","patricio","patryk","padraig"],["frederick","frederic","federico","friedrich","fryderyk","fredericus"],["julius","giulio","julio","jules","juliusz"],["marcellus","marcel","marcello","marcelo","marceli"],["leonard","leonardo","leonhard","leonardus"],["anselm","anselme","anselmo","anselmus"],["justin","justinus","giustino","justino"],["stanislaus","stanislas","stanislao","estanislao","stanislaw"],["casimir","kazimierz","casimiro","kasimir"],["adalbert","wojciech","adalberto","vojtech","adalbertus"],["hedwig","jadwiga","edvige","eduvigis","hedwige"],["wenceslaus","wenceslas","vaclav","waclaw","wenzel","venceslao"],["ladislaus","ladislas","wladyslaw","laszlo","ladislao","ladislav"],["monica","monika","monique"],["bridget","brigid","birgitta","brigitta","brigida","brygida","brigitte"],["hildegard","hildegarde","ildegarda"],["gertrude","gertrud","gertrudis","geltrude","gertruda"],["matilda","mathilde","matilde","mechtild","mechtilde","mathilda"],["veronica","veronique","veronika"],["barbara","barbe","barbora"],["dorothy","dorothea","dorotea","dorota","dorothee"],["magdalen","magdalene","madeleine","maddalena","magdalena"],["jordan","giordano","jordanus","jordao"],["anastasius","anastasio","anastase","anastazy"],["apollinaris","apollinare","apolinar","apollinaire"],["maximilian","massimiliano","maximiliano","maksymilian","maximilien","maximilianus"],["maximus","massimo","maxime","maximo","maksym"],["odoric","odorico","oderic"],["seraphin","serafino","seraphinus","serafin","seraphim"],["paschal","pascal","pasquale","pascual","paschalis"],["crispin","crispino","crispinus"],["juniper","ginepro","junipero"],["salvator","salvatore","salvador"],["turibius","toribio"],["roch","rocco","roque","rochus"],["ivo","yves","ives"],["gonzalo","gonzalve","goncalo","gonsalvo","gundisalvus"],["leopold","leopoldo","leopoldus"],["kunigunde","cunegonde","kinga","kunegunda","cunegunda"],["lambert","lamberto","lambertus"],["hilary","hilaire","ilario","hilarius","hilario"],["eustace","eustachio","eustaquio","eustachius","eustache"],["lazarus","lazare","lazzaro","lazaro"],["zachary","zechariah","zaccaria","zacarias","zacharie","zacharias"],["isaac","isacco","isaak","izaak"],["germanus","germain","germano"],["severinus","severin","severino","seweryn"],["kilian","killian","cillian"],["vladimir","wlodzimierz","volodymyr","wladimir"],["felicity","felicita","felicitas","felicidad","felicite"],["agatha","agata","agathe","agueda"],["susanna","susan","suzanne","susana","zuzanna"],["martha","marta","marthe"],["hubert","uberto","hubertus"],["norbert","norberto","norbertus"],["bernadette","bernadetta"],["camillus","camillo","camilo","kamil"],["camilla","camille","kamila"],["oscar","oskar"],["rupert","ruprecht","ruperto"]];
// name-families:end
const nameSuggest=(()=>{
 const fold=SEARCH_WORDS.fold,clock=typeof performance!=='undefined'?performance:Date;
 const SKIP=new Set([...SEARCH_STOPWORDS,'saint','st','sts','saints','blessed','bl','venerable','ven','servant','god','san','santa','santo','sankt','sainte','beato','beata','beati','sao','pope','martyr','martyrs','companions','father','mother','brother','sister','fr','sr','don','dom']);
 const PLACE_STATUS=new Set(['Biblical place','Gospel place','Marian shrine','Liturgical celebration']);
 const wordsOf=s=>fold(s).replace(/[^a-z]+/g,' ').trim().split(' ').filter(w=>w&&!SKIP.has(w));
 const sound=w=>{w=w.replace(/ph/g,'f').replace(/th/g,'t').replace(/y/g,'i').replace(/ou/g,'u').replace(/(.)\1+/g,'$1');const s=w.replace(/(?:ius|io|us|o|e|a)$/,'');return s.length>=3?s:w;};
 // Trigrams of a word with its start and end marked (^ and $), as numbers: letters a–z are 0–25, ^ is 26 and $ is 27.
 const grams=w=>{const n=w.length,code=i=>i<0?26:i>=n?27:w.charCodeAt(i)-97,g=[];for(let i=-1;i+1<=n;i++)g.push(code(i)*784+code(i+1)*28+code(i+2));return g;};
 // Damerau-Levenshtein (adjacent swaps count once), stopping as soon as the distance must exceed max.
 const rows=[new Int32Array(64),new Int32Array(64),new Int32Array(64)];
 function distance(a,b,max){const la=a.length,lb=b.length;if(Math.abs(la-lb)>max)return max+1;if(lb>62)return max+1;let p2=rows[0],p1=rows[1],c=rows[2];for(let j=0;j<=lb;j++)p1[j]=j;
  for(let i=1;i<=la;i++){c[0]=i;let low=i;const ai=a.charCodeAt(i-1);for(let j=1;j<=lb;j++){const bj=b.charCodeAt(j-1);let v=p1[j-1]+(ai===bj?0:1);if(p1[j]+1<v)v=p1[j]+1;if(c[j-1]+1<v)v=c[j-1]+1;if(i>1&&j>1&&ai===b.charCodeAt(j-2)&&a.charCodeAt(i-2)===bj&&p2[j-2]+1<v)v=p2[j-2]+1;c[j]=v;if(v<low)low=v;}if(low>max)return max+1;const t=p2;p2=p1;p1=c;c=t;}return p1[lb];}
 let index=null;
 function build(){const t0=clock.now(),entries=[],vocab=new Map(),words=[],post=[],sounds=new Map();
  const wordId=w=>{let k=vocab.get(w);if(k===undefined){k=words.length;vocab.set(w,k);words.push(w);post.push([]);}return k;};
  // Every word of every name form (forms separated by " | ", the first one the record's own name), filed under its sound-alike key.
  const add=(id,name,years,status,weight,text)=>{const e=entries.length,re=/[a-z]+|\|/g;let m,f=0,any=false;
   while((m=re.exec(text))!==null){const w=m[0];if(w==='|'){if(++f>=32)break;continue;}if(SKIP.has(w))continue;let x=sounds.get(w);if(x===undefined)sounds.set(w,x=sound(w));const list=post[wordId(x)],ef=e*32+f;if(list[list.length-1]!==ef)list.push(ef);any=true;}
   if(any)entries.push({id,name:String(name).split(/\s+—\s+/)[0],years,status,weight});};
  if(typeof SEARCH_INDEX!=='undefined'&&SEARCH_INDEX.rows){const S=SEARCH_INDEX;for(const r of S.rows){const status=S.statuses[r[3]];if(r[6]&1||r[7]||PLACE_STATUS.has(status))continue;const name=fold(r[1]);add(r[0],r[1],r[2],status,r[11],r[6]&2?r[8]:r[8]?name+' | '+r[8]:name);}}
  else{const seen=new Set();for(const list of [typeof PLACES!=='undefined'?PLACES:[],typeof SACRED_SITES!=='undefined'?SACRED_SITES:[],typeof READING_LIVES!=='undefined'?READING_LIVES:[]])for(const p of list){if(!p||!p.id||!p.name||seen.has(p.id)||p.personOf||p.entityKind==='celebration'||PLACE_STATUS.has(p.status))continue;seen.add(p.id);add(p.id,p.name,p.years||'',p.status||'',({Saint:4,Blessed:3,Venerable:2}[p.status]||1)+(p.life||p.lifeFrom?2:0),fold([p.name,...(p.personAliases||[]),...(p.discovery?.nameSearchAliases||[])].join(' | ')));}}
  // Each name family as sound keys, and the families each key belongs to.
  const fams=NAME_FAMILIES.map(f=>[...new Set(f.map(x=>sound(fold(x).replace(/[^a-z]/g,''))))]),famOf=new Map();
  fams.forEach((f,i)=>{for(const x of f){const a=famOf.get(x);if(a)a.push(i);else famOf.set(x,[i]);}});
  // The words of each trigram, packed in one array (tri.start[t] to tri.start[t+1]).
  const G=21952,start=new Int32Array(G+1),wg=words.map(grams);for(const g of wg)for(const t of g)start[t+1]++;for(let t=0;t<G;t++)start[t+1]+=start[t];
  const at=start.slice(0,G),list=new Int32Array(start[G]);wg.forEach((g,k)=>{for(const t of g)list[at[t]++]=k;});const tri={start,list};
  const sorted=words.map((w,k)=>k).sort((a,b)=>words[a]<words[b]?-1:words[a]>words[b]?1:0);
  index={entries,vocab,words,post,tri,fams,famOf,sorted,count:new Uint8Array(words.length)};if(typeof window!=='undefined')window.vsNameSuggestBuildMs=clock.now()-t0;return index;}
 // The name words a typed word may stand for, each with a quality from 0 to 1.
 function candidates(w,last){const {vocab,words,tri,fams,famOf,sorted,count}=index,s=sound(w),out=new Map(),put=(k,q)=>{if(k!==undefined&&!(out.get(k)>=q))out.set(k,q);};
  const family=(key,q)=>{for(const f of famOf.get(key)||[])for(const x of fams[f])put(vocab.get(x),x===key?q:q*0.9);};
  put(vocab.get(s),1);family(s,1);
  if(w.length>=4){const max=w.length>=6&&s.length>=6?2:1,g=[...new Set(grams(s))],need=Math.max(max,g.length-3*max),touched=[];
   for(const t of g)for(let i=tri.start[t],e=tri.start[t+1];i<e;i++){const k=tri.list[i];if(!count[k])touched.push(k);count[k]++;}
   for(const k of touched){const n=count[k];count[k]=0;if(n<need)continue;const x=words[k];if(Math.abs(x.length-s.length)>max)continue;const d=x===s?0:distance(s,x,max);if(d>max)continue;const q=0.86-0.12*d+0.1*(2*n/(g.length+x.length));put(k,q);family(x,q*0.95);}
   // The last word may still be being typed: names that begin with it (found in the sorted words).
   if(last&&s.length>=4){let lo=0,hi=sorted.length;while(lo<hi){const m=(lo+hi)>>1;if(words[sorted[m]]<s)lo=m+1;else hi=m;}for(let i=lo;i<sorted.length&&words[sorted[i]].startsWith(s);i++)if(words[sorted[i]]!==s)put(sorted[i],0.9);}}
  return out;}
 /* Up to `limit` people whose names come close to the query, best first, leaving out the ids in `exclude`.
    Each typed word must find a close name word (with three words or more, all but one), in one name or alias of the person. */
 function suggest(query,{exclude=null,limit=5}={}){const typed=wordsOf(query);if(typed.join('').length<4||!typed.some(w=>w.length>=4))return [];
  if(!index)build();const t0=clock.now(),nq=typed.length,need=nq<=2?nq:nq-1,acc=new Map();
  typed.forEach((w,i)=>{for(const [k,q] of candidates(w,i===nq-1))for(const ef of index.post[k]){let a=acc.get(ef);if(!a){a=new Float64Array(nq*2);acc.set(ef,a);}if(q>a[i]){a[i]=q;a[nq+i]=k+1;}}});
  const best=new Map();
  for(const [ef,a] of acc){let n=0,sum=0;for(let i=0;i<nq;i++)if(a[i]){n++;sum+=a[i];}if(n<need)continue;const e=ef>>5,score=sum/nq+((ef&31)===0?0.03:0);const b=best.get(e);if(!b||score>b.score)best.set(e,{score,word:a[nq]});}
  const rows=[];for(const [e,b] of best){const x=index.entries[e];if(b.score<0.6||exclude&&exclude.has(x.id))continue;rows.push({x,match:b.score,score:b.score+0.004*(x.weight||0),word:b.word});}
  rows.sort((a,b)=>b.score-a.score||a.x.name.length-b.x.name.length||a.x.name.localeCompare(b.x.name));
  // One person per name. With one typed word, each close spelling (Marguerite, Margherita, Margarita…) leads once before a second person with it.
  const names=new Set(),spellings=new Set(),first=[],later=[];
  for(const r of rows){const n=fold(r.x.name);if(names.has(n))continue;names.add(n);(nq===1&&(spellings.has(r.word)||r.match<0.85)?later:first).push(r);spellings.add(r.word);if(first.length>=limit)break;}
  const out=[...first,...later].slice(0,limit).map(r=>({id:r.x.id,name:r.x.name,years:r.x.years,status:r.x.status}));
  if(typeof window!=='undefined')window.vsNameSuggestMs=clock.now()-t0;return out;}
 return {suggest,sound,distance,build:()=>index||build()};})();
if(typeof module!=='undefined')module.exports={searchWordGroups,nameSuggest};
