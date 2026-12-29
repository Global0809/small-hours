// Small Hours, the keeper. node keep.mjs . (once a day; see README.md)
var rr=Object.defineProperty;var At=(t,e)=>{for(var o in e)rr(t,o,{get:e[o],enumerable:!0})};import me from"node:fs";import yt from"node:path";var mo=new Float64Array(2100);{let t=1;for(let e=0;e<=1023;e++)mo[e+1050]=t,t*=2;t=1;for(let e=0;e>=-1050;e--)mo[e+1050]=t,t/=2}var Dt=t=>{if(t<-700)return 0;t>700&&(t=700);let e=Math.floor(t*1.4426950408889634+.5),o=t-e*.6931471805599453;return(1+o*(1+o*(.5+o*(.16666666666666666+o*(.041666666666666664+o*(.008333333333333333+o*(.001388888888888889+o*.0001984126984126984)))))))*mo[e+1050]},kt=t=>{if(!(t>0))return-1050;let e=0;for(;t>=2;)t/=2,e++;for(;t<1;)t*=2,e--;let o=(t-1)/(t+1),i=o*o;return e+2.8853900817779268*o*(1+i*(1/3+i*(1/5+i*(1/7+i*(1/9+i*(1/11+i*(1/13+i/15)))))))};var gi=6.283185307179586,Ue=t=>{t-=Math.floor(t/gi+.5)*gi,t>1.5707963267948966?t=3.141592653589793-t:t<-1.5707963267948966&&(t=-3.141592653589793-t);let e=t*t;return t*(1+e*(-1/6+e*(1/120+e*(-1/5040+e*(1/362880+e*(-1/39916800+e/6227020800))))))},Qe=t=>Ue(t+1.5707963267948966);var j=(t,e=0,o=0,i=0)=>{let r=Math.imul(t^2654435769,2246822507);return r=Math.imul(r^r>>>15^e,3266489909),r=Math.imul(r^r>>>13^o,668265263),r=Math.imul(r^r>>>16^i,374761393),r^r>>>15},dt=class{constructor(e=1){this.seed=e|0,this.s=j(e|0)}key(e,o=0,i=0){return this.s=j(this.seed,e,o,i),this}r(){let e=this.s=this.s+1831565813|0;return e=Math.imul(e^e>>>15,1|e),e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}int(e){return Math.floor(this.r()*e)}range(e,o){return e+(o-e)*this.r()}pick(e){return e[Math.floor(this.r()*e.length)]}yes(e){return this.r()<e}bell(){return(this.r()+this.r()+this.r()+this.r()-2)*1.7320508}weigh(e,o=i=>i){let i=0;for(let a of e)i+=Math.max(0,o(a));if(!(i>0))return e[this.int(e.length)];let r=this.r()*i;for(let a of e)if(r-=Math.max(0,o(a)),r<=0)return a;return e[e.length-1]}shuffle(e){for(let o=e.length-1;o>0;o--){let i=this.int(o+1);[e[o],e[i]]=[e[i],e[o]]}return e}};var sr="p t k b d g m n l r s f v h z sh ch w y".split(" "),nr="a e i o u".split(" ");var lr=[[/k(?=[aou])/g,"h","the k at the front of words has gone soft"],[/p/g,"f","the young have begun to say f for p"],[/t(?=i)/g,"s","ti has become si, and nobody can hear the difference except the old"],[/b/g,"v","b is now v, unless you are angry"],[/d(?=[aeiou])/g,"l","d has worn down to l"],[/sh/g,"s","sh is thought old-fashioned"],[/ch/g,"sh","ch has softened"],[/g/g,"y","g has almost gone"],[/([aeiou])\1/g,"$1","long vowels are being cut short"],[/([aeiou][^aeiou]+)[aeiou]$/g,"$1","they have stopped finishing their words"],[/u/g,"o","u and o have fallen together"],[/e(?=[^aeiou])/g,"i","e is on its way to i"],[/r$/g,"","the last r is dropped, as if too heavy to carry"],[/^h/g,"","h is no longer worth the breath"],[/z/g,"s","nobody buzzes any more"],[/ai/g,"e","ai is now one sound"],[/w/g,"v","w has sharpened"]],po=t=>t.charAt(0).toUpperCase()+t.slice(1),ci=t=>t.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy]+$)?/gi)||[t],gt=class t{constructor(e){let o=(s,h)=>e.shuffle(s.split(" ")).slice(0,h),i=o("l m n r v",4),r=o("t k p d b",3),a=o("s sh h f ch",2),n=o("y w g z",1);this.c=[i[0],r[0],i[1],a[0],r[1],i[2],i[3],r[2],a[1],n[0]],this.v=e.shuffle([...nr]).slice(0,4+e.int(2));let l=this.v.indexOf("a");(l>1||l<0)&&(this.v[l<0?0:l]=this.v[0],this.v[0]="a"),this.mid=o("l r w y",1),this.coda=o("n l r m s",2+e.int(2)),this.open=e.range(.7,.86),this.len=e.range(1.5,2),this.last=e.yes(.5),this.join=e.pick(["","","a","-"]),this.order=e.pick(["SOV","SVO","VSO","OSV"]),this.lex={},this.worn=[],this.many=this.beat(e),this.not=this.beat(e)}beat(e,o){let i=this.c,r=i[e.weigh(i.map((l,s)=>s),l=>1/(l+1.6))],a=this.v,n=a[e.weigh(a.map((l,s)=>s),l=>1/(l+1.3))];return(o&&e.yes(.14)?"":r+(/^[ptkbdg]$/.test(r)&&e.yes(.13)?e.pick(this.mid):""))+n+(e.yes(1-this.open)?e.pick(this.coda):"")}word(e,o=0){o||=Math.max(1,Math.round(this.len+e.range(-.9,.9)));let i="";for(let r=0;r<o;r++)i+=this.beat(e,!r);return i.length<2&&(i+=this.beat(e)),i.replace(/([^aeiou])\1+/g,"$1").slice(0,11)}say(e,o,i=0){let r=this.lex,a=r[e];if(a)return a[2]++,a[0];let n=e.split(" "),l;if(n.length>1){let s=n.map(h=>this.say(h,o,i));this.last||s.reverse(),l=(this.join==="a"?s.map(h=>h.replace(/[aeiou]$/,"")).join("a"):s.join(this.join)).slice(0,13).replace(/-$/,"")}else for(let s=0;s<9&&(l=this.word(o),!!Object.values(r).some(h=>h[0]===l));s++);return r[e]=[l,Math.floor(i),1],l}tell(e,o,i){let[r,a,n,l]=e,s={S:r&&this.say(r,o,i),V:a&&this.say(a,o,i)+(l?" "+this.not:""),O:n&&this.say(n,o,i)};return[...this.order].map(h=>s[h]).filter(Boolean).join(" ")}wear(e,o){let i=lr.filter(l=>!this.worn.some(s=>s[1]===l[2]&&o-s[0]<260)&&Object.values(this.lex).filter(s=>s[0].search(l[0])>=0).length>3);if(this.c.length<9&&e.yes(.5)||!i.length){let l=sr.filter(h=>!this.c.includes(h));if(!l.length)return null;let s=e.pick(l);return this.c.splice(1+e.int(4),0,s),this.worn.push([Math.floor(o),"+"+s]),{n:0,why:"+"+s,ex:null}}let r=e.pick(i),a=0,n=null;for(let l in this.lex){let s=this.lex[l],h=s[0].replace(r[0],r[1]);h!==s[0]&&h.length>1&&((!n||l.length<n[2].length)&&(n=[s[0],h,l]),s[0]=h,a++)}return this.c.length>7&&(this.c=this.c.map(l=>(l+"a").replace(r[0],r[1]).slice(0,-1)||l).filter((l,s,h)=>h.indexOf(l)===s)),a?(this.worn.push([Math.floor(o),r[2]]),{n:a,why:r[2],ex:n}):null}blend(e,o,i){let r=ci(e),a=ci(o),n=r.slice(0,Math.max(1,Math.ceil(r.length/2))).join("")+a.slice(-Math.max(1,Math.floor(a.length/2))).join("");return n=n.toLowerCase().replace(/([a-z])\1\1/g,"$1$1").replace(/^[^a-z]+/,""),n.length<3&&(n+=this.v[0]+"n"),po(n.slice(0,9))}name(e){let o="";for(let i=0;i<6&&o.length<4;i++)o=this.word(e,2+(e.yes(.35)?1:0));return po(o.slice(0,9))}place(e){let o="";for(let i=0;i<8&&(o.length<5||o.length>9);i++)o=this.word(e,2+(e.yes(.6)?1:0))+(e.yes(.3)?e.pick(["n","ra","l","mi","th","sha"]):"");return po(o.slice(0,10))}save(){let{c:e,v:o,mid:i,coda:r,open:a,len:n,last:l,join:s,order:h,lex:A,worn:d,many:g,not:u}=this;return{c:e,v:o,mid:i,coda:r,open:a,len:n,last:l,join:s,order:h,lex:A,worn:d,many:g,not:u}}static from(e){return Object.assign(Object.create(t.prototype),e)}};var _e=`Benedikta;Pinion;;19
Janek;Tumbler;Choirmaster;54
Ulrike;Saatci;lender of shade;42
Silvano;Farola;sheep counter, emeritus;30
Placido;Quillfeather;passenger, by profession;66
Eirlys;Drumlin;Twin;32
Ramiro;Foolscap;;20
Dragan;Penwater;pupil, back row;6
Reinhold;Reedwater;moth trader;39
Satoshi;Bevelstone;tester of knots;71
Rocio;Cordwain;;21
Lourdes;Amberwick;beater of gold leaf;71
Fenna;Morningside;picker of low plums;59
Marguerite;Amberley;railing polisher;26
Gaspard;Stillwater;napper, second class;21
Ambrose;Flintlamp;chess player, by post;65
Shirin;Gimbal;astrologer, minute hand only;44
Viola;Tollgate;auditor of hours;18
Anouk;Quarterman;Waiter;52
Candelaria;Molinari;;46
Pavel;Lampadius;expert on beetles;9
Amaru;Panadero;farewell professional;47
Branko;Papiernik;rain witness;35
Arjun;Wickstead;pusher of stalled snails;21
Kalinda;Waterlow;leaver of flowers on doorsteps;33
Bilal;Lysgaard;;42
Babatunde;Wassermann;opener of the five o'clock rose;39
Dolores;Diya;returner of borrowed eggs;21
Zenon;Copperthwaite;cobbler of single shoes;25
Seraphina;Siraj;tram conductor, ring line;34
Perpetua;Nightingale;truant, Tuesdays only;45
Alma;Ferrule;lost-minute investigator;20
Mei-Lin;Strikewell;mover of other people's boxes;19
Fumiko;Kettlewell;chess player, by post;52
Ranjit;Bezelby;numberer of buns;22
Florian;Winterbourne;builder of dams;15
Helmi;Bellwether;;59
Philippa;Pallet;critic of sunsets;24
Enid;Inkpen;;54
Osei;Klokker;foundry timekeeper;25
Davit;Candela;official witness;24
Amina;Chalkwater;fire watcher;41
Maialen;Fordwick;visitor of aunts;60
Temperance;Meltwater;ticket tout, honest;45
Orla;Weatherglass;mechanic to the ballerina;20
Keola;Bridlewick;long-distance stroller;38
Kirra;Hollowell;;28
Manaia;Springett;conductor's shadow;57
Kaito;Lockwater;balustrade inspector;47
Fatou;Plumbline;umbrella grafter;31
Mercy;Svetlin;crumb remover, general;47
Ludmila;Kilnworth;maker of lint felt;64
Ephraim;Parchment;;66
Gideon;Matchett;third at hopscotch;15
Demba;Uhrig;pacer of minutes;26
Linnea;Yarrowby;lost-minute investigator;46
Sefa;Hawkwater;tea break marshal;43
Svetlana;Barleymow;finisher of sentences;59
Edda;Chlebek;escort in light rain;23
Eino;Ratchett;maker of lint felt;49
Greta;Longcase;canvasser of opinions;55
Kehinde;Harangozo;;9
Ghita;Deckle;uphill specialist;24
Aurelio;Candleford;half of a removal firm;63
Araminta;Zvonar;professional neighbour, off duty;42
Folasade;Ebbwell;Winch master;79
Aoife;Fairlight;milestone reader;77
Aylin;Ryecroft;giver of directions;31
Vito;Crumbley;waterfall usher;65
Nadezhda;Lichtwark;;81
Roksana;Marginson;;22
Ioana;Windlass;tick inspector, retired;33
Makena;Brotbeck;writer of inscriptions;39
Jamila;Noorani;pigeon chaser;13
Odalys;Rackham;arbitrator of small quarrels;43
Ximena;Lyngstad;annotator of guidebooks;34
Ebba;Halfpenny;gatekeeper of the quarter;77
Osvaldo;Openshaw;jumper over second hands;13
Sibusiso;Taper;lemon importer;67
Ayelet;Quayside;Milk pilot;47
Ngaio;Moonbeck;marshal of short parades;29
Mahala;Brasswell;undertaker to umbrellas;23
Petra;Goosequill;;39
Absalom;Abernight;expert on beetles;8
Octavia;Flaxwater;tea break marshal;40
Wiremu;Mizuno;Subscriber;27
Thorvald;Plainsong;lint warden;35
Anahera;Quire;pruner of late hours;65
Yusuf;Glassbrook;insurer of tightropes;43
Itzel;Pinion;;54
Cecily;Endpaper;;41
Lieselotte;Saatci;student, thirty-first year;31
Otilia;Farola;;31
Kiyoshi;Quillfeather;;40
Bogdan;Sedgewater;turner of oranges;51
Akosua;Foolscap;matchmaker, adjacent seconds;70
Norbert;Penwater;canap\xE9 strategist;44
Moana;Reedwater;waterfall usher;51
Anatol;Vellum;gatherer of windfalls;51
Ursula;Cordwain;escort to new seconds;56
Muriel;Amberwick;escort in light rain;48
Gita;Morningside;listener to new seconds;22
Hilde;Amberley;inspector of finished seconds;23
Danilo;Stillwater;wig custodian;24
Marceline;Flintlamp;understudy, all roles;22
Hedwig;Gimbal;accompanist to sunsets;38
Quilla;Tollgate;;43
Piotr;Foliot;hour-hand gardener;62
Umberto;Molinari;;49
Arvid;Lampadius;doctor of small clocks;69
Wilhelmina;Panadero;semaphore poet;61
Callum;Scrivener;postal worker, second thoughts;39
Fikret;Wickstead;returning native;52
Vesna;Waterlow;shopper for a whole staircase;46
Omar;Lysgaard;agent for quiet streets;40
Griselda;Hobnail;;19
Desta;Diya;inventor, patents pending;22
Kwame;Copperthwaite;deadline negotiator;58
Fiorella;Siraj;bandmaster without a band;19
Iwalani;Oilstone;signal reader;41
Noor;Ferrule;sentry to the sundial;59
Siv;Strikewell;;23
Nikolai;Kettlewell;;10
Asha;Bezelby;;5
Wheel;Thirdly;;42
Tekla;Bellwether;quilt librarian;29
Zsuzsa;Pallet;picker of low plums;44
Thuy;Inkpen;florist to strangers;26
Yasmin;Linnet;tightener of loose ends;57
Leila;Candela;server of patient guests;46
Aloysius;Chalkwater;;61
Bronwen;Fordwick;oil-drip forecaster;27
Kavita;Fanous;gutter reader;57
Goran;Weatherglass;shortcut sceptic;57
Takumi;Bridlewick;alterer of coats and plans;64
Tamar;Hollowell;truant, Tuesdays only;12
Xenia;Kellosalo;pneumatic postmaster;42
Mehmet;Lockwater;long-distance stroller;71
Vikram;Plumbline;buyer of bruised fruit;35
Zaynab;Svetlin;jumper over second hands;15
Tomasz;Whitlamp;collector of spare seconds;47
Jiro;Parchment;tester of handles;60
Lucasta;Matchett;laundry diplomat;43
Ragnhild;Uhrig;topiary barber;19
Ugo;Yarrowby;allotment holder, II to III;35
Dov;Hawkwater;Driver;39
Adela;Barleymow;lender of ladders;38
Blodwen;Chlebek;;50
Sabine;Ratchett;tester of handles;81
Balthazar;Underhay;;19
Hortense;Harangozo;;33
Haruto;Deckle;insurer of tightropes;73
Stellan;Candleford;captain of a puddle;9
Ignatius;Cotterpin;tea taster, harbour grade;45
Ansel;Ebbwell;;46
Isidore;Fairlight;marmalade jeweller;61
Juniper;Ryecroft;parcel carrier, fragile only;65
Zuri;Lanternby;flyer of kites and coats;8
Clementine;Lichtwark;inspector of footnotes;63
Cornelius;Marginson;;33
Tilda;Windlass;historian of last week;35
Karim;Ashlamp;bucket and brush, all surfaces;38
Lakshmi;Noorani;captain of a puddle;16
Fadwa;Rackham;;33
Adaeze;Lyngstad;warmer of hands;28
Katarzyna;Halfpenny;;38
Dov;Openshaw;tick inspector, retired;28
Leopold;Taper;cartographer of one road;35
Renske;Quayside;;81
Padma;Moonbeck;;26
Tavita;Fornari;;31
Paloma;Goosequill;deliverer of apologies;33
Hakon;Abernight;cloud shearer;53
Hemi;Flaxwater;curator of lost gloves;64
Nestor;Valovirta;second-hand hour dealer;83
Bela;Plainsong;meteorologist, indoors;41
Chanda;Quire;;26
Daria;Glassbrook;tick inspector, retired;35
Edmund;Ledgerwood;novice of the Silent Order;38
Bettina;Endpaper;;21
Ahmet;Saatci;;56
Bohdana;Farola;gong warmer;20
Soraya;Farthing;bell tuner;52
Mordecai;Sedgewater;landlord of a balcony;36
Amadou;Foolscap;;63
Khadija;Penwater;;44
Zahra;Reedwater;Insomniac;78
Kamala;Vellum;;27
Lars;Cordwain;;44
Ismene;Amberwick;timetable corrector;54
Pasang;Morningside;sandwich architect;33
Caetano;Kettleby;;32
Umberto;Stillwater;retriever of hats;37
Dulce;Flintlamp;;49
Ibrahim;Gimbal;registered recipient;64
Cyrus;Tallow;;40
Nkechi;Foliot;landlord of a balcony;44
Juhani;Molinari;;19
Severin;Lampadius;Angler;62
Evaristo;Clerkenwater;lemon importer;36
Hinemoa;Scrivener;carrier of the one that matters;39
Feliks;Wickstead;florist to strangers;26
Eun-ji;Waterlow;minute-mark inspector;45
Lorcan;Verge;insurer of small plans;21
Delphine;Hobnail;chain theorist;29
Odile;Diya;collector of spare seconds;24
Saskia;Copperthwaite;;19
Genevieve;Siraj;opener of the five o'clock rose;51
Dimitra;Oilstone;minute-mark inspector;44
Neela;Ferrule;avoider of drips, licensed;39
Gudrun;Strikewell;;22
Yannick;Kettlewell;chain theorist;39
Theodora;Chandlish;counterweight, passenger lift;48
Radek;Winterbourne;expert on beetles;6
Nizhoni;Bellwether;;54
Rowan;Pallet;;18
Olumide;Wetherell;tea-terrace hand;57
Zofia;Linnet;;23
Teodor;Candela;escort to new seconds;28
Dagny;Chalkwater;trip-hammer tuner;45
Rashida;Zegers;tollkeeper, closed road;23
Varvara;Fanous;keeper of the shift whistle;36
Mariam;Weatherglass;traveller in hinges;41
Hyacinth;Bridlewick;understudy, all roles;78
Naoki;Leavenby;returner of borrowed eggs;24
Josefa;Kellosalo;milestone reader;49
Hamish;Lockwater;;59
Solveig;Plumbline;traveller in hinges;47
Celestine;Svetlin;starter of snail races;61
Zebedee;Whitlamp;;45
Hana;Parchment;poet, minor, paid;43
Eleni;Matchett;;53
Maud;Uhrig;;33
Abena;Pendle;asker of questions;13
Mattias;Hawkwater;;22
Zelda;Barleymow;clockwise champion;59
Augustin;Chlebek;wind clerk;47
Jarrah;Tidewell;;19
Chiyo;Underhay;leader of a gang of two;12
Mireille;Harangozo;doctor of small clocks;55
Aiko;Deckle;;58
Olaf;Tillerman;scholar of the crumb;42
Sione;Cotterpin;;51
Ida;Ebbwell;lullaby composer;61
Agnes;Fairlight;Lookout;79
Klara;Twelvetrees;pillow surveyor;41
Wenceslas;Lanternby;secretary to the owls;21
Tuomas;Lichtwark;;20
Chidi;Marginson;marble magnate;11
Yohannes;Windlass;owner of a balloon;32
Zebedee;Ashlamp;lost-minute investigator;38
Beatriz;Noorani;moth trader;28
Ife;Rackham;lamp forecaster;78
Tarek;Lyngstad;cartographer of one road;38
Taini;Crustwick;landlord of a balcony;31
Tove;Openshaw;historian of last week;70
Nuala;Taper;;61
Imre;Quayside;owner of a balloon;14
Ivo;Misbah;;79
Bram;Fornari;Lighthouse keeper;46
Rahel;Goosequill;avoider of drips, licensed;24
Marisol;Abernight;biscuit warehouse keeper;59
Efua;Hearthby;Bridge master;42
Ilse;Valovirta;;20
Malati;Plainsong;witness to weddings;33
Yoko;Quire;feeder of ducks, salaried;20
Sunniva;Silverlock;;76
Baptiste;Ledgerwood;crumb remover, general;31
Farid;Endpaper;;41
Ekow;Saatci;crown watcher;81
Azadeh;Farola;;77
Senga;Farthing;timetable poet;32
Suda;Sedgewater;announcer of platforms;29
Winifred;Foolscap;drip accountant;21
Latifa;Penwater;;28
Alba;Bellhanger;crust surveyor;32
Rosalind;Vellum;menu optimist;80
Archibald;Cordwain;jam miner;32
Otto;Amberwick;buyer of yesterday's bread;51
Mele;Saltmarsh;;44
Barnaby;Kettleby;bark letter sorter;58
Eudora;Stillwater;;44
Luz;Flintlamp;;38
Damaris;Wheelwright;ticket tout, honest;52
Ciro;Tallow;;45
Rufina;Foliot;traffic counter, quiet roads;42
Pilar;Molinari;counter of lit windows;63
Miro;Lampadius;captain of a puddle;14
Magnus;Clerkenwater;trainer of snails;18
Jemima;Scrivener;;50
Malachi;Wickstead;;21
Jorunn;Waterlow;Marshal;25
Prosper;Verge;kettle diplomat;58
Mukami;Hobnail;keeper of lost buttons;35
Cosima;Diya;Rescue service;19
Rafaela;Copperthwaite;;32
Dalia;Towpath;;45
Astrid;Oilstone;lost-minute investigator;39
Nuala;Ferrule;;33
Ingrid;Strikewell;Apprentice;23
Alasdair;Marlwater;custodian of the thirteenth stroke;24
Thandiwe;Chandlish;turner of oranges;54
Esperanza;Winterbourne;explorer of stairwells;16
Tadeusz;Bellwether;;59
Horatio;Eavesby;dream tetherer, on a break;67
Jadwiga;Wetherell;arbor gardener;22
Selma;Linnet;;34
Parisa;Candela;reader of leaves;77
Apollonia;Chalkwater;inspector of overhead things;40
Emre;Zegers;;22
Elspeth;Fanous;;41
Nayeli;Weatherglass;candle valuer;38
Ailsa;Bridlewick;teacher of waiting;18
Johanna;Leavenby;;28
Mabel;Kellosalo;archivist of leap years;70
Emeka;Lockwater;Stamp Attendant;54
Ezekiel;Plumbline;doctor of small clocks;73
Modesta;Thimble;clerk of the thirty-first;54
Birgit;Whitlamp;reader aloud to plants;21
Panagiota;Parchment;sugar stevedore;61
Esi;Matchett;maker of lint felt;41
Casimir;Hoshino;;23
Sigrid;Pendle;lemon importer;35
Kofi;Hawkwater;apologist for the trams;50
Joaquim;Barleymow;;47
Valentin;Spindle;opener of the five o'clock rose;82
Obadiah;Tidewell;;29
Wanjiru;Underhay;pruner of late hours;37
Priya;Harangozo;doctor of small intervals;30
Bertil;Deckle;toast futures broker;50
Quentin;Tillerman;lecturer on the tock;40
Yevgeny;Cotterpin;reader of a very long series;38
Benedikta;Ebbwell;tea-terrace hand;44
Janek;Fairlight;;66
Ulrike;Twelvetrees;warmer of hands;58
Silvano;Lanternby;alterer of coats and plans;25
Placido;Lichtwark;pivot sitter;35
Eirlys;Marginson;pigeon chaser;12
Ramiro;Coldwick;finder of balloons for lost children;58
Dragan;Ashlamp;buyer of bruised fruit;51
Reinhold;Noorani;owner of a balloon;10
Satoshi;Rackham;;58
Rocio;Fenerci;;36
Lourdes;Crustwick;ticket tout, honest;26
Fenna;Openshaw;;22
Marguerite;Taper;;78
Gaspard;Hartlamp;;72
Ambrose;Misbah;leaf steward;24
Shirin;Fornari;trainer of snails;49
Viola;Goosequill;trainer of snails;74
Anouk;Abernight;Umpire;32
Candelaria;Hearthby;tea break marshal;79
Pavel;Valovirta;;54
Amaru;Plainsong;Express tailor;51
Branko;Quire;optician to telescopes;58
Arjun;Silverlock;dust valuer;30
Kalinda;Ledgerwood;Caretaker;73
Bilal;Endpaper;commercial traveller, buttons;75
Babatunde;Saatci;verger of the noon shadow;30
Dolores;Carillon;agent for quiet streets;73
Zenon;Farthing;;64
Seraphina;Sedgewater;edge surveyor;31
Perpetua;Foolscap;clockwise champion;35
Alma;Barleycorn;egg courier;56
Mei-Lin;Bellhanger;engine cleaner, shiny parts;46
Fumiko;Vellum;optician to telescopes;37
Ranjit;Cordwain;;47
Florian;Rainwater;meteorologist, indoors;34
Helmi;Saltmarsh;dealer in second-hand light;43
Philippa;Kettleby;noodle timer;54
Enid;Stillwater;;43
Osei;Flintlamp;;60
Davit;Wheelwright;;26
Amina;Tallow;clerk of the thirty-first;46
Maialen;Foliot;date turner, units drum;37
Temperance;Molinari;usher to the Complications;20
Orla;Arborfield;crossword setter;24
Keola;Clerkenwater;queue consultant;59
Kirra;Scrivener;historian of last week;38
Manaia;Wickstead;lamp forecaster;38
Kaito;Wainscot;;49
Fatou;Verge;translator of tides;48
Mercy;Hobnail;;79
Ludmila;Diya;arbitrator of small quarrels;33
Ephraim;Almanack;steady pourer, certified;18
Gideon;Towpath;consultant on Mondays;64
Demba;Oilstone;Pollen customs;36
Linnea;Ferrule;snail-bus conductor;27
Sefa;Shuttlewick;proofreader of timetables;45
Svetlana;Marlwater;hairspring barber;66
Edda;Chandlish;carrier of the one that matters;28
Eino;Winterbourne;tram conductor, ring line;55
Greta;Bellwether;breakfast cook, the Lower Plate;71
Kehinde;Eavesby;defender of the crust;50
Ghita;Wetherell;;46
Aurelio;Linnet;tea break marshal;27
Araminta;Candela;;18
Folasade;Bobbin;historian of last week;65
Aoife;Zegers;inspector of finished seconds;19
Aylin;Fanous;turner of oranges;20
Vito;Weatherglass;;38
Nadezhda;Rushlight;locksmith to diaries;35
Roksana;Leavenby;listener to new seconds;77
Ioana;Kellosalo;pin setter, music box;70
Makena;Lockwater;;28
Jamila;Honeywick;;26
Odalys;Thimble;;44
Ximena;Whitlamp;;25
Ebba;Parchment;;42
Osvaldo;Smallwater;returner of borrowed eggs;75
Sibusiso;Hoshino;drizzle taster;30
Ayelet;Pendle;;60
Ngaio;Hawkwater;drizzle taster;49
Mahala;Barleymow;champion hider;16
Petra;Spindle;chess player, by post;41
Absalom;Tidewell;witness to weddings;42
Octavia;Underhay;;56
Wiremu;Harangozo;shortcut sceptic;80
Thorvald;Lightbody;loaf valuer;37
Anahera;Tillerman;patron of three caf\xE9s;35
Yusuf;Cotterpin;ear-trumpet maker;24
Itzel;Ebbwell;complainant, seasoned;83
Cecily;Lampwick;;63
Lieselotte;Twelvetrees;mover, one bag at a time;38
Otilia;Lanternby;Invigilator;11
Kiyoshi;Lichtwark;breakfast cook, the Lower Plate;32
Bogdan;Duskin;uphill specialist;52
Akosua;Coldwick;dust valuer;63
Norbert;Ashlamp;jumper over second hands;14
Moana;Noorani;;21
Anatol;Dewlamp;wick trimmer;35
Ursula;Fenerci;lamplighter, second class;44
Muriel;Crustwick;straightener of bent minutes;59
Gita;Openshaw;pneumatic postmaster;26
Hilde;Taper;complainant, seasoned;18
Danilo;Hartlamp;Rescue party;21
Marceline;Misbah;Date Corrector, Second Class;46
Hedwig;Fornari;apologist for the trams;72
Quilla;Goosequill;campaigner for IV;37
Piotr;Sandglass;market gardener, window sills;26
Halima;Hearthby;harbour pilot, walnut class;40
Arvid;Valovirta;Waterman;37
Wilhelmina;Plainsong;rain check collector;33
Callum;Inkwell;postponer of roses;56
Fikret;Silverlock;;66
Vesna;Ledgerwood;;52
Omar;Endpaper;;32
Griselda;Watermark;topiary barber;58
Desta;Carillon;agent for a small hotel;33
Kwame;Farthing;;42
Fiorella;Sedgewater;warmer of hands;48
Iwalani;Baluster;librarian of unfinished books;40
Noor;Barleycorn;writer of inscriptions;36
Siv;Bellhanger;;52
Nikolai;Vellum;;46
Asha;Cordwain;crust courier;34
Dilys;Rainwater;truant, Tuesdays only;6
Tekla;Saltmarsh;butter engineer;56
Zsuzsa;Kettleby;mould maker;27
Thuy;Stillwater;polisher of Tuesdays;47
Yasmin;Mehlhorn;chimney reader;36
Leila;Wheelwright;critic, front row;30
Aloysius;Tallow;;40
Bronwen;Foliot;listener, by appointment;45
Kavita;Millrace;critic, front row;34
Goran;Arborfield;view inspector;81
Takumi;Clerkenwater;runaway balloon retriever;69
Tamar;Scrivener;bearer of the second cup;27
Xenia;Latchford;holder of strings, certified;19
Mehmet;Wainscot;;35
Vikram;Verge;darner of wind-socks;42
Zaynab;Hobnail;returning native;39
Tomasz;Emberley;;77
Jiro;Almanack;market gardener, window sills;52
Lucasta;Towpath;doctor of small clocks;33
Ragnhild;Oilstone;cartographer of one road;28
Ugo;Ferrule;;45
Sadako;Shuttlewick;tenant of a scaffold;53
Adela;Marlwater;emissary from a cousin;24
Blodwen;Chandlish;;31
Sabine;Winterbourne;;44
Balthazar;Nethersole;folder of pigeons;81
Hortense;Eavesby;reader of a very long series;51
Haruto;Wetherell;handler of ticking parcels;20
Stellan;Linnet;;28
Ignatius;Goldbeater;;48
Ansel;Bobbin;eye-contact officer;70
Isidore;Zegers;milestone reader;59
Juniper;Fanous;donor to the Lost Time museum;30
Zuri;Beckwater;noodle timer;34
Clementine;Rushlight;;69
Cornelius;Leavenby;hirer of lanterns;19
Tilda;Kellosalo;awning keeper;35
Karim;Tidemarsh;;34
Lakshmi;Honeywick;rain check collector;53
Fadwa;Thimble;undersecretary for Wednesdays;18
Adaeze;Whitlamp;;39
Katarzyna;Parchment;clerk of the thirty-first;67
Dov;Smallwater;jumper over second hands;13
Leopold;Hoshino;annotator of guidebooks;38
Delfina;Plate;;48
Padma;Hawkwater;waterfall usher;52
Tavita;Penhallow;;35
Paloma;Spindle;;26
Hakon;Tidewell;opener of the five o'clock rose;25
Hemi;Underhay;handler of ticking parcels;76
Nestor;Tinderby;topiary barber;21
Bela;Lightbody;seed librarian;40
Chanda;Tillerman;explorer of stairwells;12
Daria;Cotterpin;;83
Edmund;Vesper;registered recipient;24
Bettina;Lampwick;finder of balloons for lost children;39
Ahmet;Twelvetrees;novice of the Silent Order;81
Bohdana;Lanternby;;32
Soraya;Stackyard;;23
Mordecai;Duskin;teacher of waiting;36
Amadou;Coldwick;Stoker;25
Khadija;Ashlamp;Foreman;57
Zahra;Noorani;polisher of Tuesdays;18
Kamala;Dewlamp;teacher of waiting;58
Lars;Fenerci;captain of a puddle;14
Ismene;Crustwick;oiler of hinges and tempers;59
Pasang;Openshaw;dropped-object statistician;27
Caetano;Dialhouse;marble magnate;8
Umberto;Hartlamp;market gardener, window sills;21
Dulce;Misbah;crust courier;19
Deus;;;83
Cyrus;Acquaviva;scaffold tester;28
Nkechi;Sandglass;matchmaker, adjacent seconds;56
Juhani;Hearthby;jumper over second hands;11
Severin;Valovirta;;49
Evaristo;Chimewell;;31
Hinemoa;Inkwell;shortcut sceptic;72
Feliks;Silverlock;teacher of waiting;43
Eun-ji;Ledgerwood;pawnbroker of hours;43
Lorcan;Gildersleeve;;73
Delphine;Watermark;warmer of hands;61
Odile;Carillon;commercial traveller, buttons;45
Saskia;Farthing;bell tuner;20
Genevieve;Sedgewater;;35
Dimitra;Baluster;;49
Neela;Barleycorn;interpreter to the bell-ringers;44
Gudrun;Bellhanger;;23
Yannick;Vellum;truant, Tuesdays only;7
Theodora;Lampkin;publican, outer coil;56
Radek;Rainwater;;22
Nizhoni;Saltmarsh;silence merchant, by the yard;32
Rowan;Kettleby;lullaby composer;37
Olumide;Spandrel;pacer of minutes;66
Zofia;Mehlhorn;arbor gardener;38
Teodor;Wheelwright;;36
Dagny;Tallow;;35
Rashida;Overcoil;notary of promises;43
Varvara;Millrace;giver of directions;74
Mariam;Arborfield;cartographer of back stairs;64
Hyacinth;Clerkenwater;;64
Naoki;Sparkes;;22
Josefa;Latchford;;28
Hamish;Wainscot;;31
Solveig;Verge;;38
Celestine;Hobnail;courier of small surprises;51
Rhiannon;Emberley;persuader of gravel;37
Hana;Almanack;crust courier;32
Eleni;Towpath;landlord of a balcony;39
Maud;Oilstone;dust valuer;28
Abena;Greywater;;30
Mattias;Shuttlewick;tutor in patience;38
Zelda;Marlwater;;20
Augustin;Chandlish;;21
Jarrah;Tenterden;announcer of platforms;38
Chiyo;Nethersole;;43
Mireille;Eavesby;news vendor, yesterday's;33
Aiko;Wetherell;emissary from a cousin;62
Olaf;Oakum;baker of round hours;63
Sione;Goldbeater;;79
Amadou;Bobbin;;29
Agnes;Zegers;;46
Klara;Lumley;secretary to a fern;29
Wenceslas;Beckwater;dropped-object statistician;31
Tuomas;Rushlight;lender of ladders;25
Chidi;Leavenby;milestone reader;31
Yohannes;Kellosalo;gatherer of windfalls;35
Zebedee;Tidemarsh;assayer of hours;37
Beatriz;Honeywick;tick inspector, retired;73
Ife;Thimble;mechanic to the ballerina;33
Tarek;Whitlamp;;38
Taini;Gaslin;holder of a den;16
Tove;Smallwater;pigeon chaser;16
Giacomo;Hoshino;writer of inscriptions;54
Imre;Pendle;;61
Ivo;Tumbler;darner of wind-socks;62
Bram;Penhallow;;27
Kofi;Spindle;;43
Marisol;Tidewell;pupil, back row;12
Efua;Drumlin;;22
Ilse;Tinderby;half of a removal firm;31
Malati;Lightbody;;51
Yoko;Tillerman;seller of views;70
Sunniva;Bevelstone;breakfast cook, the Lower Plate;43
Baptiste;Vesper;;37
Jemima;Lampwick;;77
Ekow;Twelvetrees;;31
Azadeh;Lanternby;assessor of puddles;38
Senga;Stackyard;waver at trams;11
Suda;Duskin;;39
Winifred;Coldwick;uphill specialist;51
Latifa;Ashlamp;;60
Mrs;Hush;;48
Rosalind;Dewlamp;tutor in patience;45
Archibald;Fenerci;captain of a puddle;15
Otto;Crustwick;caretaker of a round window;19
Mele;Papiernik;second-hand hour dealer;26
Barnaby;Dialhouse;;24
Eudora;Hartlamp;tutor in patience;64
Luz;Misbah;keeper of pending matters;26
Damaris;Wassermann;returner of parcels;34
Ciro;Acquaviva;historian of last week;25
Rufina;Sandglass;courier of small surprises;47
Pilar;Hearthby;lighthouse spoon keeper;62
Miro;Valovirta;;67
Magnus;Chimewell;flyer of kites and coats;13
Jemima;Inkwell;apprentice nuisance;15
Malachi;Silverlock;;38
Janek;Ledgerwood;;56
Prosper;Gildersleeve;marshal of short parades;50
Mukami;Watermark;;33
Cosima;Carillon;flower judge, lenient;30
Rafaela;Farthing;opener of the five o'clock rose;27
Dalia;Klokker;giver of directions;28
Astrid;Baluster;feeder of ducks, salaried;57
Nuala;Barleycorn;ladder warden;30
Ingrid;Bellhanger;;32
Alasdair;Meltwater;;38
Thandiwe;Lampkin;numberer of buns;48
Esperanza;Rainwater;;55
Tadeusz;Saltmarsh;dumpling assessor;22
Horatio;Springett;tourbillon passenger, daily;36
Jadwiga;Spandrel;agent for a small hotel;26
Selma;Mehlhorn;hammock sceptic;24
Parisa;Wheelwright;escort to new seconds;39
Apollonia;Tallow;trip-hammer tuner;32
Emre;Overcoil;;60
Elspeth;Millrace;member of four committees;18
Nayeli;Arborfield;landlord of a balcony;19
Ailsa;Clerkenwater;wig custodian;43
Johanna;Sparkes;flautist, upper windows;73
Mabel;Latchford;gramophone doctor;70
Emeka;Wainscot;pin setter, music box;46
Ezekiel;Verge;marshal of short parades;19
Modesta;Longcase;;22
Birgit;Emberley;marble magnate;8
Panagiota;Almanack;;65
Esi;Towpath;;44
Casimir;Zvonar;crossword setter;34
Sigrid;Greywater;depth estimator;73
Kofi;Shuttlewick;;61
Joaquim;Marlwater;tick inspector, retired;72
Valentin;Crumbley;Curator;49
Obadiah;Tenterden;Stoker;64
Brother;Pause;;22
Priya;Eavesby;eye-contact officer;38
Bertil;Wetherell;;37
Quentin;Oakum;starter of echoes;79
Yevgeny;Goldbeater;leader of a gang of two;13
Benedikta;Bobbin;adjuster of small differences;25
Janek;Zegers;;27
Ulrike;Lumley;canal postal service;32
Silvano;Beckwater;insurer of small plans;53
Placido;Rushlight;poet, minor, paid;47
Eirlys;Leavenby;dentist to the gears;25
Ramiro;Brasswell;glow bottler;29
Dragan;Tidemarsh;notary of promises;66
Reinhold;Honeywick;;51
Satoshi;Thimble;novice of the Silent Order;28
Rocio;Mizuno;;27
Lourdes;Gaslin;Inspector of Today;41
Fenna;Smallwater;herald of minor news;21
Marguerite;Hoshino;poet, minor, paid;78
Gaspard;Pinion;breakfast cook, the Lower Plate;20
Ambrose;Tumbler;assessor of puddles;74
Shirin;Penhallow;lemon importer;26
Viola;Spindle;;35
Anouk;Tidewell;tea taster, harbour grade;65
Davit;Drumlin;;50
Pavel;Tinderby;form designer;48
Amaru;Lightbody;sky reader;43
Branko;Tillerman;Lumberjack;11
Arjun;Bevelstone;dew collector;31
Kalinda;Vesper;tea break marshal;52
Bilal;Lampwick;returner of parcels;55
Babatunde;Twelvetrees;leader of guided tours;57
Dolores;Amberley;member of four committees;35
Zenon;Stackyard;finder of balloons for lost children;19
Seraphina;Duskin;numberer of buns;23
Perpetua;Coldwick;tea taster, harbour grade;30
Alma;Tollgate;edge surveyor;45
Mei-Lin;Quarterman;;65
Fumiko;Dewlamp;marmalade jeweller;36
Ranjit;Fenerci;maker of lint felt;79
Florian;Panadero;Skimmer;37
Helmi;Papiernik;sender of postcards;29
Philippa;Dialhouse;marble magnate;12
Enid;Hartlamp;gatherer of windfalls;42
Osei;Misbah;collector of screws;12
Davit;Wassermann;defender of the crust;47
Amina;Acquaviva;;50
Maialen;Sandglass;;38
Temperance;Hearthby;signatory, second line;18
Orla;Nightingale;;24
Aoife;Chimewell;;19
Kirra;Inkwell;;43
Manaia;Silverlock;;79
Kaito;Bezelby;;36
Fatou;Gildersleeve;inventor, patents pending;54
Mercy;Watermark;returning native;27
Ludmila;Carillon;holder of a den;12
Ephraim;Inkpen;;41
Gideon;Klokker;;25
Demba;Baluster;folder of pigeons;41
Linnea;Barleycorn;;63
Sefa;Fordwick;astronomer of the workshop;77
Svetlana;Meltwater;;39
Edda;Lampkin;returner of borrowed eggs;47
Eino;Rainwater;;44
Greta;Saltmarsh;auditor of hours;65
Kehinde;Springett;;37
Ghita;Spandrel;piper of small steam;36
Aurelio;Mehlhorn;gate attendant at the escapement;39
Araminta;Wheelwright;hirer of lanterns;21
Thorvald;Kilnworth;;39
Aoife;Overcoil;;64
Aylin;Millrace;plum diplomat;20
Vito;Arborfield;attendant to the fir;25
Nadezhda;Yarrowby;ladder warden;69
Roksana;Sparkes;;62
Ioana;Latchford;;33
Makena;Wainscot;meteorologist, indoors;75
Jamila;Ratchett;gatherer of windfalls;55
Odalys;Longcase;depth estimator;20
Ximena;Emberley;;62
Ebba;Almanack;waver at trams;11
Osvaldo;Candleford;Stonemason;20
Sibusiso;Zvonar;defender of the crust;38
Ayelet;Greywater;visitor of aunts;29
Ngaio;Shuttlewick;gatherer of windfalls;62
Mahala;Marlwater;apologist for the trams;34
Petra;Crumbley;;50
Absalom;Tenterden;chaperone to the lovers' bench;57
Octavia;Nethersole;;82
Wiremu;Eavesby;view inspector;40
Thorvald;Brotbeck;;41
Umberto;Oakum;;19
Yusuf;Goldbeater;novice of the Silent Order;56
Itzel;Bobbin;crust surveyor;43
Cecily;Halfpenny;numberer of buns;55
Lieselotte;Lumley;bezel warden;56
Otilia;Beckwater;updraught surveyor;29
Kiyoshi;Rushlight;;52
Bogdan;Moonbeck;postal worker, second thoughts;25
Akosua;Brasswell;Conductor;44
Norbert;Tidemarsh;agent for a small hotel;59
The;Pointer;;52
Anatol;Flaxwater;;58
Ursula;Mizuno;tap dancer to the tick;80
Muriel;Gaslin;agent to a puppet;46
Gita;Smallwater;;31
Hilde;Hoshino;;40
Danilo;Pinion;critic, front row;33
Marceline;Tumbler;dentist to the gears;29
Hedwig;Penhallow;darner of wind-socks;26
Quilla;Spindle;flower judge, lenient;33
Piotr;Quillfeather;crown watcher;66
Halima;Drumlin;translator from the tock;59
Arvid;Tinderby;ring-road rambler;27
Wilhelmina;Lightbody;;55
Callum;Reedwater;;77
Fikret;Bevelstone;forecaster of the Cat;44
Vesna;Vesper;;23
Omar;Lampwick;;73
Griselda;Morningside;breakfast cook, the Lower Plate;61
Desta;Amberley;;41
Kwame;Stackyard;donor to the Lost Time museum;76
Fiorella;Duskin;giver of directions;27
Iwalani;Gimbal;insomniac in residence;23
Noor;Tollgate;;1
Siv;Quarterman;;61
Nikolai;Dewlamp;;6
Asha;Fenerci;sleepwalker, licensed;56
Dilys;Panadero;;47
Tekla;Papiernik;dealer in second-hand light;45
Zsuzsa;Dialhouse;escort in light rain;25
Thuy;Hartlamp;annotator of guidebooks;78
Yasmin;Lysgaard;moth trader;22
Leila;Wassermann;bank clerk, Entry & Sons;41
Aloysius;Acquaviva;usher to the Complications;45
Bronwen;Sandglass;proofreader of timetables;77
Kavita;Siraj;tutor in patience;72
Goran;Nightingale;tollkeeper, closed road;56
Takumi;Chimewell;Conductor;43
Tamar;Inkwell;;82
Xenia;Kettlewell;laundry diplomat;52
Mehmet;Bezelby;buyer of bruised fruit;62
Vikram;Gildersleeve;registered recipient;38
Zaynab;Watermark;dew collector;36
Tomasz;Pallet;;65
Jiro;Inkpen;reader of a very long series;40
Lucasta;Klokker;postponer of roses;23
Ragnhild;Baluster;mover, one bag at a time;36
Ugo;Barleycorn;news vendor, yesterday's;28
Sadako;Fordwick;;41
Leopold;Meltwater;;19
Blodwen;Lampkin;escort in light rain;65
Sabine;Rainwater;climbing librarian;34
Balthazar;Hollowell;taster of the second spoonful;53
Hortense;Springett;;24
Haruto;Spandrel;;55
Stellan;Mehlhorn;;41
Ignatius;Svetlin;;29
Ansel;Kilnworth;chimney reader;42
Isidore;Overcoil;;41
Juniper;Millrace;;42
Zuri;Uhrig;;19
Clementine;Yarrowby;gear cutter, fine teeth;68
Cornelius;Sparkes;seller of spare moments;35
Tilda;Latchford;complainant, seasoned;65
Karim;Chlebek;kerb surveyor;55
Lakshmi;Ratchett;conductor's shadow;40
Fadwa;Longcase;milk aqueduct keeper;45
Adaeze;Emberley;barometer reader;22
Katarzyna;Almanack;rain witness;18
Dov;Candleford;crown watcher;31
Leopold;Zvonar;floating voter;41
Renske;Greywater;consultant on Mondays;56
Pasang;Shuttlewick;;60
Tavita;Ryecroft;;32
Paloma;Crumbley;postponer of weddings;73
Hakon;Tenterden;;31
Hemi;Nethersole;sandwich architect;30
Nestor;Windlass;folder of pigeons;36
Bela;Brotbeck;;40
Chanda;Oakum;;64
Daria;Goldbeater;;35
Edmund;Lyngstad;borrower, professional;62
Bettina;Halfpenny;deliverer of apologies;20
Ahmet;Lumley;yawn collector;37
Bohdana;Beckwater;collector of fallen specks;37
Soraya;Quayside;agent for quiet streets;27
Mordecai;Moonbeck;counter of petals;78
Amadou;Brasswell;;83
Khadija;Tidemarsh;;66
Zahra;Honeywick;flyer of kites and coats;13
Kamala;Flaxwater;;20
Lars;Mizuno;;18
Ismene;Gaslin;meteorologist, indoors;53
Pasang;Smallwater;student of the pause;40
Caetano;Glassbrook;;22
Umberto;Pinion;reader of small print;81
Dulce;Tumbler;emissary from a cousin;25
Ibrahim;Penhallow;lemon importer;77
Cyrus;Farola;tide clerk;39
Nkechi;Quillfeather;lender of ladders;26
Juhani;Drumlin;lighthouse spoon keeper;48
Severin;Tinderby;Broker;43
Evaristo;Penwater;sweeper of used seconds;23
Hinemoa;Reedwater;;27
Feliks;Bevelstone;Head Gardener of Air;20
Eun-ji;Vesper;Notary;20
Lorcan;Amberwick;connoisseur of saucers;32
Delphine;Morningside;pigeon chaser;12
Odile;Amberley;carrier of the one that matters;46
Saskia;Stackyard;;24
Genevieve;Duskin;doctor of small clocks;59
Dimitra;Gimbal;visitor from the next minute;34
Neela;Tollgate;;41
Gudrun;Quarterman;tea taster, harbour grade;46
Yannick;Dewlamp;;34
Theodora;Lampadius;;43
Radek;Panadero;loser of mittens;12
Nizhoni;Papiernik;buyer of bruised fruit;18
Rowan;Dialhouse;annotator of guidebooks;67
Olumide;Waterlow;tunnel hand, lower plate;31
Zofia;Lysgaard;;18
Teodor;Wassermann;assayer of hours;22
Dagny;Acquaviva;leaver of flowers on doorsteps;28
Rashida;Copperthwaite;agent for quiet streets;20
Varvara;Siraj;;43
Mariam;Nightingale;leaver of flowers on doorsteps;41
Hyacinth;Chimewell;;18
Naoki;Strikewell;floating voter;64
Josefa;Kettlewell;;79
Hamish;Bezelby;;22
Solveig;Gildersleeve;;31
Celestine;Watermark;darner of wind-socks;64
Rhiannon;Pallet;;55
Hana;Inkpen;shopper for a whole staircase;27
Emeka;Klokker;Architect;43
Maud;Baluster;;32
Abena;Chalkwater;maze rescuer;44
Mattias;Fordwick;sender of postcards;58
Zelda;Meltwater;picker of low plums;23
Augustin;Lampkin;mechanic to the trams;32
Jarrah;Bridlewick;;39
Chiyo;Hollowell;doctor of small intervals;63
Mireille;Springett;climbing librarian;33
Aiko;Spandrel;silence merchant, by the yard;75
Olaf;Plumbline;Sleeper inspector;30
Sione;Svetlin;sleepwalker, licensed;35
Ida;Kilnworth;bank clerk, Exit Savings;64
Agnes;Overcoil;marshal of short parades;49
Klara;Matchett;ledge gardener;28
Wenceslas;Uhrig;agent for quiet streets;58
Tuomas;Yarrowby;courier of small surprises;72
Chidi;Sparkes;agent for a small hotel;76
Yohannes;Latchford;usher to the Complications;76
Zebedee;Chlebek;;47
Beatriz;Ratchett;tester of handles;74
Ife;Longcase;;18
Tarek;Emberley;;22
Taini;Deckle;biscuit warehouse keeper;38
Tove;Candleford;market gardener, window sills;42
Giacomo;Zvonar;;54
Imre;Greywater;campaigner for IV;32
Ivo;Fairlight;scholar of the crumb;25
Bram;Ryecroft;waltz instructor;49
Rahel;Crumbley;beekeeper, gear-case hives;68
Marisol;Tenterden;student of mud;7
Efua;Marginson;witness to weddings;55
Ilse;Windlass;dew collector;58
Malati;Brotbeck;lost luggage sympathiser;60
Yoko;Oakum;tram conductor, ring line;37
Sunniva;Rackham;;24
Baptiste;Lyngstad;keeper of a lid;55
Farid;Halfpenny;buyer of bruised fruit;39
Ekow;Lumley;tea break marshal;82
Azadeh;Beckwater;notary of promises;51
Senga;Quayside;egg courier;33
Silvano;Moonbeck;;44
Winifred;Brasswell;alterer of coats and plans;36
Latifa;Tidemarsh;professional neighbour;21
Alba;Abernight;courier of small surprises;63
Rosalind;Flaxwater;;72
Archibald;Mizuno;toast futures broker;33
Otto;Gaslin;foundry timekeeper;79
Mele;Quire;agent to a puppet;38
Barnaby;Glassbrook;pin setter, music box;76
Eudora;Pinion;;51
Luz;Tumbler;guard of the quiet carriage;21
Damaris;Saatci;ticket tout, honest;69
Ciro;Farola;;61
Rufina;Quillfeather;plum diplomat;46
Pilar;Drumlin;turner of oranges;18
Miro;Tinderby;;58
Magnus;Penwater;gatherer of windfalls;22
Jemima;Reedwater;poet, minor, paid;20
Malachi;Bevelstone;Novelist;27
Jorunn;Vesper;Sculptor;32
Prosper;Amberwick;;50
Mukami;Morningside;tenant of a scaffold;44
Cosima;Amberley;;27
Rafaela;Stackyard;chorister, between hymns;44
Ramiro;Flintlamp;;36
Astrid;Gimbal;;54
Nuala;Tollgate;borrower, professional;18
Ingrid;Quarterman;;64
Alasdair;Molinari;;28
Thandiwe;Lampadius;pillow surveyor;45
Esperanza;Panadero;flyer of kites and coats;14
Tadeusz;Papiernik;yawn collector;61
Horatio;Wickstead;awning keeper;34
Jadwiga;Waterlow;cobbler of single shoes;39
Selma;Lysgaard;moth trader;29
Parisa;Wassermann;Lampman;82
Apollonia;Acquaviva;;43
Emre;Copperthwaite;counterweight, passenger lift;18
Elspeth;Siraj;sunrise attendant;76
Nayeli;Nightingale;locksmith to diaries;55
Ailsa;Chimewell;dreamer, salaried;24
Johanna;Strikewell;undertaker to umbrellas;39
Mabel;Kettlewell;buyer of bruised fruit;23
Emeka;Bezelby;critic of second cups;20
Ezekiel;Gildersleeve;;80
Modesta;Bellwether;connoisseur of saucers;21
Birgit;Pallet;lender of ladders;22
Panagiota;Inkpen;greenhouse confidant;64
Esi;Klokker;;24
Casimir;Candela;ledge gardener;44
Sigrid;Chalkwater;laundry diplomat;68
Kofi;Fordwick;mushroom finder, shady side;27
Joaquim;Meltwater;rush-hour steward;55
Valentin;Weatherglass;;40
Obadiah;Bridlewick;;27
Wanjiru;Hollowell;buffet philosopher;64
Priya;Springett;Late Excuses;33
Bertil;Spandrel;cooler of tea, by hand;52
Quentin;Plumbline;toast futures broker;31
Yevgeny;Svetlin;rain witness;43
Benedikta;Kilnworth;sunrise attendant;49
Janek;Overcoil;;61
Ulrike;Matchett;spark catcher;39
Silvano;Uhrig;dentist to the gears;42
Placido;Yarrowby;;22
Eirlys;Sparkes;collector of empty boxes;40
Ramiro;Barleymow;listener to new seconds;42
Third;Hamlet;;25
Seraphina;Ratchett;;77
Satoshi;Longcase;;30
Rocio;Harangozo;;44
Lourdes;Deckle;caretaker of a round window;69
Fenna;Candleford;pivot sitter;24
Marguerite;Zvonar;dust valuer;54
Gaspard;Ebbwell;edge surveyor;39
Ambrose;Fairlight;windmill keeper;68
Shirin;Ryecroft;kettle diplomat;43
Viola;Crumbley;bridge committee member;57
Anouk;Tenterden;expert on beetles;16
Candelaria;Marginson;Constable;76
Pavel;Windlass;;21
Amaru;Brotbeck;scholar of the crumb;42
Branko;Oakum;giver of directions;41
Arjun;Rackham;champion hider;15
Kalinda;Lyngstad;;21
Bilal;Halfpenny;folder of pigeons;67
Babatunde;Lumley;;38
Dolores;Taper;bearer of a birthday cake;37
Zenon;Quayside;laundry diplomat;41
Seraphina;Moonbeck;sheep counter, emeritus;32
Perpetua;Brasswell;professional neighbour, off duty;34
Alma;Goosequill;returner of parcels;48
Mei-Lin;Abernight;mover of pianos, one at a time;79
Fumiko;Flaxwater;;21
Ranjit;Mizuno;owner of a snail;14
Florian;Plainsong;;59
Helmi;Quire;root guide;64
Philippa;Glassbrook;historian of last week;38
Enid;Pinion;;49
Osei;Tumbler;keeper of pending matters;44
Kehinde;Saatci;;29
Amina;Farola;professional neighbour;46
Maialen;Quillfeather;;66
Temperance;Drumlin;canyon guide, upper half;39
Orla;Foolscap;minute-mark inspector;40
Keola;Penwater;handler of ticking parcels;71
Kirra;Reedwater;;25
Manaia;Bevelstone;notary of promises;82
Kaito;Cordwain;;71
Fatou;Amberwick;egg courier;73
Mercy;Morningside;student of the ceiling;43
Ludmila;Amberley;writer of inscriptions;32
Ephraim;Stillwater;buyer of yesterday's bread;56
Gideon;Flintlamp;auditor of hours;33
Demba;Gimbal;;23
Linnea;Tollgate;;39
Sefa;Foliot;polisher of Tuesdays;34
Svetlana;Molinari;member of four committees;36
Edda;Lampadius;;57
Eino;Panadero;;30
Greta;Papiernik;;18
Kehinde;Wickstead;;43
Absalom;Waterlow;;38
Aurelio;Lysgaard;counter of lit windows;43
Araminta;Wassermann;foundry timekeeper;52
Folasade;Diya;collector of fallen specks;28
Aoife;Copperthwaite;neighbour to the Watchmaker;38
Aylin;Siraj;;37
Vito;Nightingale;conductor's shadow;31
Nadezhda;Ferrule;;57
Roksana;Strikewell;;48
Ioana;Kettlewell;consultant on Mondays;21
Makena;Bezelby;;50
Jamila;Winterbourne;;32
Odalys;Bellwether;;33
Ximena;Pallet;;49
Ebba;Inkpen;rain check collector;25
Osvaldo;Linnet;owner of a snail;9
Sibusiso;Candela;Inspector of Heights;24
Ayelet;Chalkwater;connoisseur of saucers;30
Nikolai;Fordwick;;72
Mahala;Meltwater;apologist for the trams;36
Petra;Weatherglass;walker of kites;48
Absalom;Bridlewick;;28
Octavia;Hollowell;;34
Wiremu;Springett;;49
Thorvald;Lockwater;ladder warden;47
Anahera;Plumbline;;1
Yusuf;Svetlin;mattress tester;28
Itzel;Kilnworth;tourist, third week;24
Cecily;Parchment;;39
Lieselotte;Matchett;sleepwalker, licensed;37
Otilia;Uhrig;doctor of small clocks;42
Kiyoshi;Yarrowby;;69
Bogdan;Hawkwater;explorer of stairwells;14
Akosua;Barleymow;;29
Norbert;Chlebek;cartographer of one road;59
Moana;Ratchett;;39
Anatol;Underhay;copyist, triplicate;39
Ursula;Harangozo;claqueur, opera and trams;59
Muriel;Deckle;;30
Gita;Candleford;;18
Hilde;Zvonar;best man, spare;31
Danilo;Ebbwell;;49
Marceline;Fairlight;translator of tides;24
Hedwig;Ryecroft;egg courier;46
Quilla;Crumbley;agent for quiet streets;52
Piotr;Lichtwark;lender of shade;58
Umberto;Marginson;;55
Arvid;Windlass;loupe spotter;77
Wilhelmina;Brotbeck;snail-bus conductor;21
Callum;Noorani;chaperone to the lovers' bench;23
Fikret;Rackham;auditor of hours;28
Vesna;Lyngstad;;65
Omar;Halfpenny;Porter;46
Griselda;Openshaw;astrologer, minute hand only;36
Desta;Taper;ledge gardener;41
Kwame;Quayside;toast geologist;52
Fiorella;Moonbeck;;48
Iwalani;Fornari;thrower of bouquets;41
Noor;Goosequill;;48
Siv;Abernight;signaller of small delays;53
Nikolai;Flaxwater;mushroom finder, shady side;30
Asha;Mizuno;chimney reader;24
Dilys;Plainsong;gear cutter, fine teeth;31
Tekla;Quire;Retired hammer;20
Zsuzsa;Glassbrook;arbitrator of small quarrels;44
Thuy;Pinion;tick inspector, retired;43
Yasmin;Endpaper;Tenor;40
Leila;Saatci;dentist to the gears;21
Aloysius;Farola;;30
Bronwen;Quillfeather;buyer of yesterday's bread;42
Kavita;Sedgewater;;62
Goran;Foolscap;rain check collector;57
Takumi;Penwater;oil-drip forecaster;57
Tamar;Reedwater;Party secretary, the Slow;27
Xenia;Vellum;;19
Mehmet;Cordwain;inventor, patents pending;45
Vikram;Amberwick;;69
Zaynab;Morningside;shortcut sceptic;27
Tomasz;Kettleby;returner of borrowed eggs;54
Jiro;Stillwater;traffic counter, quiet roads;53
Lucasta;Flintlamp;echo warden;36
Ragnhild;Gimbal;teacher of waiting;29
Ugo;Tollgate;;40
Sadako;Foliot;;68
Adela;Molinari;poet, minor, paid;59
Blodwen;Lampadius;quilt librarian;65
Sabine;Panadero;;28
Balthazar;Scrivener;;43
Hortense;Wickstead;kerb surveyor;43
Haruto;Waterlow;tutor in patience;70
Stellan;Lysgaard;glow bottler;79
Ignatius;Hobnail;arbitrator of small quarrels;20
Ansel;Diya;;39
Isidore;Copperthwaite;;38
Juniper;Siraj;sandwich architect;58
Zuri;Oilstone;archivist of leap years;53
Clementine;Ferrule;writer of inscriptions;22
Cornelius;Strikewell;marker of essays on noon;33
Tilda;Kettlewell;Tick-keeper;67
Karim;Chandlish;;29
Lakshmi;Winterbourne;historian of last week;64
Amadou;Bellwether;;46
Adaeze;Pallet;polisher of Tuesdays;70
Yohannes;Inkpen;;25
Dov;Linnet;laundry diplomat;37
Leopold;Candela;student of mud;14
Renske;Chalkwater;Cashier;28
Padma;Fordwick;;37
Tavita;Fanous;;39
Paloma;Weatherglass;busker of the quarter hour;38
Hakon;Bridlewick;tram conductor, ring line;73
Hemi;Hollowell;rush-hour steward;41
Nestor;Kellosalo;tram conductor, ring line;54
Bela;Lockwater;emissary from a cousin;38
Chanda;Plumbline;;34
Daria;Svetlin;expert on beetles;15
Edmund;Whitlamp;;44
Bettina;Parchment;regular, corner table;20
Ahmet;Matchett;biscuit escort;28
Bohdana;Uhrig;visitor of aunts;66
Soraya;Pendle;seller of spare moments;59
Mordecai;Hawkwater;;44
Odile;Barleymow;;43
Chidi;Chlebek;;48
Zahra;Ratchett;butler to a balcony;78
Kamala;Underhay;composer of intervals;83
Lars;Harangozo;mechanic to the ballerina;34
Ismene;Deckle;;63
Pasang;Candleford;;40
Caetano;Cotterpin;parcel carrier, fragile only;50
Umberto;Ebbwell;windmill keeper;19
Dulce;Fairlight;arbitrator of small quarrels;66
Ibrahim;Ryecroft;tick inspector, retired;49
Cyrus;Lanternby;;10
Nkechi;Lichtwark;Master gunner;46
Juhani;Marginson;;60
Severin;Windlass;sandwich architect;20
Evaristo;Ashlamp;finisher of sentences;22
Hinemoa;Noorani;;35
Feliks;Rackham;;34
Eun-ji;Lyngstad;;34
Lorcan;Crustwick;bell tuner;24
Delphine;Openshaw;;76
Odile;Taper;listener, by appointment;25
Saskia;Quayside;auditor of hours;34
Genevieve;Moonbeck;reader of a very long series;63
Dimitra;Fornari;night nurse to the lamps, on a break;64
Neela;Goosequill;uphill specialist;36
Gudrun;Abernight;giver of directions, on a break;38
Maud;Flaxwater;Astronomer Royal;56
Theodora;Valovirta;champion hider;9
Radek;Plainsong;hour-hand gardener;21
Nizhoni;Quire;connoisseur of saucers;44
Rowan;Glassbrook;leader of a parade of three;15
Olumide;Ledgerwood;witness to weddings;44
Zofia;Endpaper;holiday auditor;24
Teodor;Saatci;;25
Dagny;Farola;;35
Rashida;Farthing;Locksmith;29
Varvara;Sedgewater;usher to the Complications;34
Mariam;Foolscap;escort in light rain;41
Hyacinth;Penwater;saucer gardener;21
Naoki;Bellhanger;judge of biscuits;66
Josefa;Vellum;collector of spare seconds;22
Hamish;Cordwain;poet, minor, paid;22
Solveig;Amberwick;counter of lit windows;44
Celestine;Morningside;pruner of late hours;61
Rhiannon;Kettleby;snail-bus conductor;40
Hana;Stillwater;raker of pinion leaves;66
Eleni;Flintlamp;beekeeper, gear-case hives;32
Maud;Gimbal;shortcut sceptic;54
Abena;Tallow;news vendor, yesterday's;44
Mattias;Foliot;;76
Zelda;Molinari;deliverer of apologies;30
Augustin;Lampadius;buffet philosopher;31
Jarrah;Clerkenwater;auditor of hours;30
Chiyo;Scrivener;tea taster, harbour grade;27
Mireille;Wickstead;oven listener;33
Aiko;Waterlow;toast quarrier;58
Olaf;Verge;judge of biscuits;29
Sione;Hobnail;Crane signalman;44
Ida;Diya;half of a removal firm;61
Agnes;Copperthwaite;cobble dresser;78
Klara;Towpath;;43
Wenceslas;Oilstone;;30
Tuomas;Ferrule;lost-minute investigator;34
Chidi;Strikewell;critic, front row;25
Yohannes;Kettlewell;;49
Zebedee;Chandlish;agent to a puppet;64
Beatriz;Winterbourne;lost-minute investigator;23
Ife;Bellwether;;57
Tarek;Pallet;bezel warden;26
Taini;Wetherell;;35
Dragan;Linnet;;83
Giacomo;Candela;cloud shearer;19
Imre;Chalkwater;;33
Ivo;Zegers;;53
Bram;Fanous;painter of temporary views;23
Rahel;Weatherglass;assessor of puddles;21
Marisol;Bridlewick;;81
Efua;Leavenby;;21
Ilse;Kellosalo;crossword setter;58
Malati;Lockwater;steeple portraitist;20
Yoko;Plumbline;ladder warden;28
Sunniva;Thimble;;26
Baptiste;Whitlamp;tester of handles;33
Farid;Parchment;landlord of a balcony;31
Ekow;Matchett;Sorter;58
Azadeh;Uhrig;dealer in used Thursdays;40
Senga;Pendle;buyer of yesterday's bread;39
Suda;Hawkwater;counter of petals;36
Emeka;Barleymow;;52
Latifa;Chlebek;dusk broker;27
Alba;Tidewell;writer of inscriptions;67
Rosalind;Underhay;;23
Archibald;Harangozo;optician to telescopes;33
Otto;Deckle;;59
Alasdair;Tillerman;;40
Barnaby;Cotterpin;;31
Eudora;Ebbwell;buyer of bruised fruit;66
Luz;Fairlight;sugar crane driver;29
Damaris;Twelvetrees;Dunk Rescue;35
Ciro;Lanternby;Crane driver;64
Rufina;Lichtwark;landlord of a balcony;67
Pilar;Marginson;steeping master;40
Miro;Windlass;flyer of kites and coats;12
Magnus;Ashlamp;bezel sweeper;34
Jemima;Noorani;;60
Malachi;Rackham;topiary barber;35
Jorunn;Lyngstad;dew collector;42
Prosper;Crustwick;starter of echoes;34
Mukami;Openshaw;canal angler;62
Cosima;Taper;allotment holder, II to III;47
Rafaela;Quayside;tram conductor, ring line;38
Dalia;Misbah;news vendor, yesterday's;50
Astrid;Fornari;registered recipient;30
Nuala;Goosequill;connoisseur of saucers;40
Ingrid;Abernight;;22
Alasdair;Hearthby;;42
Thandiwe;Valovirta;scholar of the crumb;22
Esperanza;Plainsong;trip-hammer tuner;72
Tadeusz;Quire;;52
Iwalani;Silverlock;Tapper;60
Jadwiga;Ledgerwood;gear cutter, fine teeth;37
Selma;Endpaper;;21
Parisa;Saatci;;42
Apollonia;Farola;lender of ladders;19
Emre;Farthing;accompanist to sunsets;54
Elspeth;Sedgewater;prompter;30
Nayeli;Foolscap;ticket tout, honest;36
Ailsa;Penwater;kettle diplomat;25
Johanna;Bellhanger;lost-minute investigator;42
Mabel;Vellum;giver of directions;44
Emeka;Cordwain;;31
Ezekiel;Amberwick;bezel warden;58
Modesta;Saltmarsh;maze rescuer;58
Dragan;Kettleby;Best man;36
Panagiota;Stillwater;patron of three caf\xE9s;76
Esi;Flintlamp;;40
Casimir;Wheelwright;asker of questions;9
Sigrid;Tallow;folder of pigeons;34
Kofi;Foliot;;36
Joaquim;Molinari;;37
Valentin;Arborfield;;63
Obadiah;Clerkenwater;inspector of footnotes;44
Wanjiru;Scrivener;;25
Priya;Wickstead;guard of the quiet carriage;26
Bertil;Waterlow;gate attendant at the escapement;39
Quentin;Verge;professional neighbour;59
Yevgeny;Hobnail;;27
Benedikta;Diya;dusk broker;50
Janek;Copperthwaite;;54
Ulrike;Towpath;turner of oranges;44
Silvano;Oilstone;sandwich architect;42
Placido;Ferrule;dusk broker;27
Eirlys;Strikewell;;50
Ramiro;Marlwater;explorer of stairwells;15
Dragan;Chandlish;keeper of a lid;29
Reinhold;Winterbourne;;62
Satoshi;Bellwether;runaway balloon retriever;42
Rocio;Eavesby;;41
Lourdes;Wetherell;Ferryman;56
Fenna;Linnet;;18
Marguerite;Candela;tick inspector, retired;81
Gaspard;Bobbin;agent for quiet streets;34
Ambrose;Zegers;truant, Tuesdays only;16
Shirin;Fanous;seed librarian;39
Viola;Weatherglass;view inspector;20
Anouk;Bridlewick;agent for quiet streets;42
Candelaria;Leavenby;;66
Pavel;Kellosalo;tourist, third week;19
Maialen;Lockwater;;46
Branko;Plumbline;doctor of small intervals;31
Orla;Thimble;;49
Kalinda;Whitlamp;;28
Bilal;Parchment;poet, minor, paid;28
Babatunde;Matchett;toast futures broker;40
Dolores;Hoshino;undertaker to umbrellas;38
Zenon;Pendle;;20
Seraphina;Hawkwater;gate attendant at the escapement;64
Perpetua;Barleymow;writer of inscriptions;26
Ephraim;Spindle;;47
Mei-Lin;Tidewell;returner of borrowed eggs;31
Fumiko;Underhay;stew historian;36
Ranjit;Harangozo;connoisseur of saucers;72
Florian;Lightbody;asker of questions;15
Helmi;Tillerman;leader of a gang of two;12
Philippa;Cotterpin;;54
Enid;Ebbwell;conductor's shadow;38
Osei;Fairlight;understudy, all roles;36
Davit;Twelvetrees;;37
Amina;Lanternby;collector of fallen specks;25
Maialen;Lichtwark;;55
Temperance;Marginson;owner of a balloon;14
Orla;Coldwick;cloud shearer;44
Keola;Ashlamp;postal sprinter;82
Yusuf;Noorani;;83
Manaia;Rackham;;64
Kaito;Fenerci;allotment holder, II to III;64
Fatou;Crustwick;kerb surveyor;65
Mercy;Openshaw;;28
Ludmila;Taper;last on the dance floor;71
Ephraim;Hartlamp;;19
Gideon;Misbah;;28
Demba;Fornari;pupil of the Minute Repeater;39
Linnea;Goosequill;inventor of games;6
Sefa;Sandglass;;61
Svetlana;Hearthby;Ferryman;51
Edda;Valovirta;Muted horn;20
Eino;Plainsong;seller of spare moments;40
Greta;Quire;candle valuer;21
Kehinde;Silverlock;;35
Ghita;Ledgerwood;balloon seller, nearly sold out;32
Aurelio;Endpaper;dusk broker;76
Araminta;Saatci;astrologer, minute hand only;71
Folasade;Carillon;;30
Umberto;Farthing;Pointsman;47
Aylin;Sedgewater;keeper of pending matters;51
Vito;Foolscap;;49
Nadezhda;Barleycorn;apologist for the trams;18
Roksana;Bellhanger;writer of inscriptions;46
Ioana;Vellum;insurer of small plans;23
Makena;Cordwain;;26
Jamila;Rainwater;keeper of a spare key;18
Odalys;Saltmarsh;scholar of the crumb;23
Ximena;Kettleby;pollen accountant;31
Ebba;Stillwater;tea taster, harbour grade;33
Osvaldo;Mehlhorn;tollkeeper, closed road;33
Sibusiso;Wheelwright;;60
Ayelet;Tallow;dizzy spells consultant;30
Ngaio;Foliot;giver of directions;30
Mahala;Molinari;;41
Petra;Arborfield;polisher of Tuesdays;64
Absalom;Clerkenwater;ticket inspector, gentle;37
Octavia;Scrivener;listener, by appointment;24
Wiremu;Wickstead;;50
Thorvald;Wainscot;bodyguard to a statue;20
Anahera;Verge;forecaster of the Cat;35
Yusuf;Hobnail;tray balancer, upper terrace;30
Itzel;Diya;tourist, third week;37
Cecily;Almanack;seller of spare moments;53
Fikret;Towpath;;53
Otilia;Oilstone;crowd, small to medium;19
Tamar;Ferrule;;70
Bogdan;Shuttlewick;;29
Akosua;Marlwater;lender of ladders;65
Norbert;Chandlish;flower judge, lenient;28
Moana;Winterbourne;tray balancer, upper terrace;36
Anatol;Nethersole;Piano tuner;65
Ursula;Eavesby;historian of last week;20
Muriel;Wetherell;ballast to a balloon;45
Gita;Linnet;kettle diplomat;53
Hilde;Candela;;50
Danilo;Bobbin;cooler of tea, by hand;82
Marceline;Zegers;maker of lint felt;59
Hedwig;Fanous;builder of dams;15
Quilla;Weatherglass;polisher of Tuesdays;61
Piotr;Rushlight;commercial traveller, buttons;70
Halima;Leavenby;;59
Arvid;Kellosalo;;51
Wilhelmina;Lockwater;buyer of bruised fruit;42
Callum;Honeywick;interpreter to the bell-ringers;48
Fikret;Thimble;;31
Vesna;Whitlamp;sentry, ceremonial;49
Omar;Parchment;keeper of a clean minute;42
Griselda;Smallwater;chain-link genealogist;83
Desta;Hoshino;Speaker;8
Kwame;Pendle;;56
Fiorella;Hawkwater;;45
Iwalani;Penhallow;celebrant without portfolio;34
Noor;Spindle;quarter-turn specialist;65
Siv;Tidewell;wick trimmer;40
Nikolai;Underhay;undertaker to umbrellas;54
Asha;Harangozo;;30
Dilys;Lightbody;lookout for falling spoons;75
Tekla;Tillerman;commercial traveller, buttons;64
Zsuzsa;Cotterpin;guard of the edge;80
Thuy;Ebbwell;holiday auditor;60
Yasmin;Lampwick;;20
Leila;Twelvetrees;tea taster, harbour grade;44
Aloysius;Lanternby;lemon importer;19
Bronwen;Lichtwark;florist to strangers;26
Kavita;Duskin;egg courier;32
Goran;Coldwick;second-tallest in class;13
Takumi;Ashlamp;sugar crane driver;33
Tamar;Noorani;pollen accountant;40
Xenia;Dewlamp;complainant, seasoned;60
Mehmet;Fenerci;Trainspotter;41
Mariam;Crustwick;;43
Zaynab;Openshaw;chaperone to the lovers' bench;45
Tomasz;Dialhouse;commuter, circular;28
Jiro;Hartlamp;Counterweight, 3 minutes;39
Lucasta;Misbah;;37
Ragnhild;Fornari;annotator of guidebooks;28
Ugo;Goosequill;insurer of small plans;43
Dov;Sandglass;;34
Adela;Hearthby;bearer of the second cup;26
Blodwen;Valovirta;;49
Sabine;Plainsong;crust surveyor;26
Balthazar;Inkwell;;26
Hortense;Silverlock;;8
Haruto;Ledgerwood;second caster;47
Stellan;Endpaper;gear cutter, fine teeth;42
Ignatius;Watermark;escort to new seconds;46
Ansel;Carillon;leaf steward;49
Isidore;Farthing;;28
Juniper;Sedgewater;;30
Zuri;Baluster;mechanic to the ballerina;18
Clementine;Barleycorn;cobbler of single shoes;34
Cornelius;Bellhanger;milestone reader;56
Tilda;Vellum;bridge committee member;32
Karim;Lampkin;Season ticket holder;43
Lakshmi;Rainwater;meteorologist, indoors;65
Fadwa;Saltmarsh;optician to telescopes;59
Adaeze;Kettleby;tick inspector, retired;65
Katarzyna;Stillwater;seller of views;37
Dov;Mehlhorn;;42
Leopold;Wheelwright;sky reader;18
Renske;Tallow;landlord of a balcony;20
Padma;Foliot;flyer of kites and coats;12
Tavita;Millrace;attendant to the fir;23
Paloma;Arborfield;dentist to the gears;34
Hakon;Clerkenwater;roof admirer, unpaid;32
Hemi;Scrivener;crown watcher;58
Nestor;Latchford;second-hand hour dealer;37
Bela;Wainscot;Toll-keeper;42
Chanda;Verge;;18
The;Landlord;;42
Edmund;Emberley;;35
Bettina;Almanack;;35
Ahmet;Towpath;ring-road rambler;44
Bohdana;Oilstone;;25
Soraya;Greywater;;43
Mordecai;Shuttlewick;;29
Amadou;Marlwater;;25
Khadija;Chandlish;best man, spare;38
Zahra;Winterbourne;poet, minor, paid;26
Kamala;Nethersole;;21
Lars;Eavesby;writer of inscriptions;54
Ismene;Wetherell;market gardener, window sills;29
Pasang;Linnet;ballast to a balloon;23
Caetano;Goldbeater;;19
Umberto;Bobbin;consultant on Mondays;18
Dulce;Zegers;builder of dams;9
Ibrahim;Fanous;marshal of short parades;37
Cyrus;Beckwater;raker of pinion leaves;33
Bram;Rushlight;;79
Juhani;Leavenby;;66
Severin;Kellosalo;opener of the five o'clock rose;67
Evaristo;Tidemarsh;apologist for the trams;47
Hinemoa;Honeywick;crust courier;51
Feliks;Thimble;collector of empty boxes;18
Eun-ji;Whitlamp;;30
Lorcan;Gaslin;second-tallest in class;11
Delphine;Smallwater;professor of pauses;38
Odile;Hoshino;leaver of flowers on doorsteps;27
Saskia;Pendle;cook of second helpings;64
Genevieve;Hawkwater;second-hand hour dealer;50
Dimitra;Penhallow;baker of round hours;49
Neela;Spindle;;41
Gudrun;Tidewell;gatekeeper of the quarter;31
Yannick;Underhay;breath-keeper, Minute Band;34
Theodora;Tinderby;professional guest;22
Radek;Lightbody;button broker;68
Nizhoni;Tillerman;second-tallest in class;12
Rowan;Cotterpin;agent to a puppet;22
Olumide;Vesper;carrier of a spare umbrella;33
Zofia;Lampwick;Second swan;48
Teodor;Twelvetrees;wig custodian;19
Dagny;Lanternby;auditor of hours;38
Rashida;Stackyard;Tenant;38
Varvara;Duskin;semaphore poet;43
Mariam;Coldwick;;50
Hyacinth;Ashlamp;herald of minor news;72
Naoki;Quarterman;cake transporter;59
Josefa;Dewlamp;finisher of sentences;33
Hamish;Fenerci;wedding guest, professional;35
Solveig;Crustwick;maker of lint felt;43
Celestine;Openshaw;toast futures broker;22
Rhiannon;Dialhouse;postal sprinter;41
Hana;Hartlamp;;48
Eleni;Misbah;Lookout;55
Maud;Fornari;;36
Abena;Acquaviva;collector of spare seconds;37
Mattias;Sandglass;novice of the Silent Order;21
Zelda;Hearthby;publican, outer coil;22
Augustin;Valovirta;;30
Jarrah;Chimewell;stew historian;36
Chiyo;Inkwell;;34
Mireille;Silverlock;lost-minute investigator;56
Aiko;Ledgerwood;;63
Olaf;Gildersleeve;;49
Sione;Watermark;parcel carrier, fragile only;36
Ida;Carillon;;19
Agnes;Farthing;awning keeper, on a break;52
Klara;Klokker;;38
Wenceslas;Baluster;pneumatic postmaster;42
Tuomas;Barleycorn;date turner, units drum;31
Chidi;Bellhanger;lifeguard to the jewel lakes;25
Yohannes;Vellum;archivist of leap years;48
Zebedee;Lampkin;tea trawler, inshore;53
Beatriz;Rainwater;harbour pilot, walnut class;34
Ife;Saltmarsh;;24
Tarek;Kettleby;laundry diplomat;29
Taini;Spandrel;teapot lagger;21
Tove;Mehlhorn;topiary barber;42
Giacomo;Wheelwright;chess player, by post;50
Imre;Tallow;;41
Ivo;Overcoil;escort in light rain;82
Bram;Millrace;pusher of stalled snails;18
Rahel;Arborfield;beam spotter;22
Tadeusz;Clerkenwater;;36
Efua;Sparkes;sunrise attendant;50
Ilse;Latchford;;28
Malati;Wainscot;returner of borrowed eggs;20
Yoko;Verge;night nurse to the yeast;29
Sunniva;Longcase;;29
Baptiste;Emberley;;41
Farid;Almanack;jam miner;32
Ekow;Towpath;;23
Azadeh;Oilstone;commercial traveller, buttons;29
Senga;Greywater;;33
Suda;Shuttlewick;Charge-hand;54
Winifred;Marlwater;Plough driver;66
Latifa;Chandlish;arbor gardener;42
Alba;Tenterden;reader of a very long series;38
Dragan;Nethersole;;66
Archibald;Eavesby;walker of snails;48
Otto;Wetherell;shopper for a whole staircase;52
Mele;Oakum;conductor's shadow;51
Barnaby;Goldbeater;guard of the great lever;62
Eudora;Bobbin;;32
Luz;Zegers;cloud shearer;50
Damaris;Lumley;cloud shearer;40
Ciro;Beckwater;clockwise champion;36
Rufina;Rushlight;;25
Pilar;Leavenby;Driver;38
The;Mayor;;19
Magnus;Tidemarsh;emissary from a cousin;51
Jemima;Honeywick;visitor from the next minute;44
Malachi;Thimble;;54
Jorunn;Whitlamp;beam spotter;35
Prosper;Gaslin;;23
Mukami;Smallwater;bread runner;22
Cosima;Hoshino;one-drop attendant;76
Rafaela;Pendle;dream tetherer;81
Dalia;Tumbler;Astronomer;27
Astrid;Penhallow;winch hand at the Moonworks;83
Nuala;Spindle;Conductor;63
Ingrid;Tidewell;lost-minute investigator, on a break;65
Alasdair;Drumlin;;45
Gideon;Tinderby;;56
Esperanza;Lightbody;flyer of kites and coats;15
Tadeusz;Tillerman;astrologer, minute hand only;46
Horatio;Bevelstone;lamplighter, second class;42
Jadwiga;Vesper;clerk of the thirty-first;43
Selma;Lampwick;Lodger;65
Parisa;Twelvetrees;;44
Apollonia;Lanternby;meteorologist, indoors;23
Emre;Stackyard;agent for quiet streets;62
Elspeth;Duskin;annotator of guidebooks;77
Nayeli;Coldwick;member of four committees;27
Ailsa;Ashlamp;lemon importer;65
Johanna;Quarterman;agent for quiet streets;37
Mabel;Dewlamp;harbour pilot, walnut class;58
Emeka;Fenerci;pruner of late hours;44
Ezekiel;Crustwick;reader of a very long series;40
Modesta;Papiernik;;42
Birgit;Dialhouse;regulator of small talk;36
Panagiota;Hartlamp;bread runner;23
Esi;Misbah;;21
Casimir;Wassermann;owner of a snail;60
Sigrid;Acquaviva;Guard;21
Kofi;Sandglass;timetable poet;43
Joaquim;Hearthby;flyer of kites and coats;7
Valentin;Nightingale;toll guard, lenient;47
Obadiah;Chimewell;crust surveyor;58
Wanjiru;Inkwell;;56
Priya;Silverlock;breakfast historian;21
Bertil;Ledgerwood;undertaker to umbrellas;82
Quentin;Gildersleeve;scaffold tester;67
Yevgeny;Watermark;escort to new seconds;36
Benedikta;Carillon;bearer of mixed news;24
Janek;Farthing;wind clerk;65
Ulrike;Klokker;;26
Silvano;Baluster;landscape painter, indoors;65
Placido;Barleycorn;;19
Eirlys;Bellhanger;;39
Ramiro;Meltwater;;37
Dragan;Lampkin;;31
Reinhold;Rainwater;drizzle taster;53
Satoshi;Saltmarsh;;35
Rocio;Springett;;26
Lourdes;Spandrel;barometer reader;25
Fenna;Mehlhorn;borrower of ladders;11
Marguerite;Wheelwright;borrower, professional;29
Gaspard;Kilnworth;;53
Ambrose;Overcoil;;81
Shirin;Millrace;chain theorist;23
Viola;Arborfield;inventor, patents pending;41
Anouk;Clerkenwater;champion hider;15
Candelaria;Sparkes;explorer of stairwells;15
Pavel;Latchford;;67
Amaru;Wainscot;;68
Branko;Verge;;48
Arjun;Longcase;tea-terrace hand;54
Kalinda;Emberley;;35
Bilal;Almanack;pillow surveyor;27
Babatunde;Towpath;Apprentice;40
Dolores;Zvonar;meteorologist, indoors;54
Zenon;Greywater;lender of ladders;37
Seraphina;Shuttlewick;;53
Perpetua;Marlwater;mover, one bag at a time;26
Alma;Crumbley;ledge gardener;56
Mei-Lin;Tenterden;hard-hat hirer;34
Fumiko;Nethersole;clerk of the thirty-first;22
Ranjit;Eavesby;;61
Florian;Brotbeck;;40
Helmi;Oakum;professional neighbour;53
Philippa;Goldbeater;gatherer of windfalls;48
Enid;Bobbin;cook of second helpings;31
Osei;Zegers;;24
Davit;Lumley;Captain;15
Amina;Beckwater;bearer of mixed news;83
Maialen;Rushlight;bodyguard to a statue;34
Temperance;Leavenby;flyer of kites and coats;6
Orla;Brasswell;;46
Keola;Tidemarsh;proofreader of timetables;46
Kirra;Honeywick;student of the pause;33
Manaia;Thimble;;46
Kaito;Mizuno;left-luggage alpinist;27
Fatou;Gaslin;third at hopscotch;7
Mercy;Smallwater;landscape painter, indoors;22
Mr;Overcoil;;41
Ephraim;Pinion;waver at trams;8
Gideon;Tumbler;under-chef to the hour;28
Demba;Penhallow;;39
Linnea;Spindle;;42
Sefa;Quillfeather;;29
Svetlana;Drumlin;marmalade jeweller;83
Edda;Tinderby;explorer of stairwells;13
Eino;Lightbody;Cook;69
Greta;Tillerman;waver-off of trains;73
Kehinde;Bevelstone;button broker, on a break;36
Ghita;Vesper;second caster;18
Aurelio;Lampwick;;27
Araminta;Twelvetrees;;32
Folasade;Amberley;;40
Aoife;Stackyard;florist to strangers;66
Aylin;Duskin;critic, front row;18
Vito;Coldwick;tea break marshal;32
Nadezhda;Tollgate;returner of borrowed eggs;60
Roksana;Quarterman;;79
Ioana;Dewlamp;wind clerk;45
Makena;Fenerci;darner of wind-socks;73
Jamila;Panadero;finisher of sentences;29
Odalys;Papiernik;tenant of a scaffold;55
Ximena;Dialhouse;;26
Ebba;Hartlamp;;53
Osvaldo;Lysgaard;wedding guest, professional;43
Sibusiso;Wassermann;;27
Ayelet;Acquaviva;lamp forecaster;19
Ngaio;Sandglass;;26
Mahala;Hearthby;Crown reserve;36
Petra;Nightingale;student of the pause;21
Absalom;Chimewell;insurer of small plans;56
Your;grandmother;;8
Wiremu;Silverlock;balloon seller, nearly sold out;36
Thorvald;Bezelby;dentist to the gears;66
Anahera;Gildersleeve;;49
Yusuf;Watermark;observer of distant furniture;44
Itzel;Carillon;awning keeper;22
Cecily;Inkpen;bezel warden;59
Lieselotte;Klokker;;27
Otilia;Baluster;agent to the fireflies;69
Kiyoshi;Barleycorn;queue consultant;59
Bogdan;Fordwick;copyist, triplicate;37
Akosua;Meltwater;Head librarian;56
Norbert;Lampkin;;42
Moana;Rainwater;Launch officer;32
Anatol;Hollowell;harbour pilot, walnut class;41
Ursula;Springett;biscuit escort;33
Muriel;Spandrel;chain theorist;40
Gita;Mehlhorn;matchmaker, adjacent seconds;46
Hilde;Wheelwright;;77
Danilo;Kilnworth;champion hider;14
Marceline;Overcoil;;80
Hedwig;Millrace;;27
Quilla;Arborfield;explorer of stairwells;16
Piotr;Yarrowby;tea break marshal;62
Halima;Sparkes;turntable attendant;55
Arvid;Latchford;;68
Wilhelmina;Wainscot;;62
Callum;Ratchett;ticket inspector, gentle;31
Fikret;Longcase;rush-hour steward;37
Vesna;Emberley;dumpling assessor;42
Omar;Almanack;pivot sitter;83
Griselda;Candleford;;45
Desta;Zvonar;digger, exploratory;23
Kwame;Greywater;night nurse to the yeast;35
Fiorella;Shuttlewick;ruler of a small country;7
Iwalani;Ryecroft;cooler of tea, by hand;33
Noor;Crumbley;digger of useful holes;39
Siv;Tenterden;;18
Nikolai;Nethersole;;72
Asha;Eavesby;ticket tout, honest;42
Dilys;Brotbeck;;41
Tekla;Oakum;;58
Zsuzsa;Goldbeater;;24
Thuy;Bobbin;jumper over second hands;8
Yasmin;Halfpenny;barometer reader;54
Leila;Lumley;guard of the quiet carriage;22
Aloysius;Beckwater;starter of snail races;71
Bronwen;Rushlight;writer of inscriptions;23
Kavita;Moonbeck;guard of the great lever;61
Goran;Brasswell;inventor, patents pending;63
Takumi;Tidemarsh;escort in light rain;67
Tamar;Honeywick;returner of parcels;31
Xenia;Flaxwater;pawnbroker of hours;55
Mehmet;Mizuno;marble magnate;16
Vikram;Gaslin;attendant to the fir;39
Zaynab;Smallwater;;19
Soraya;Glassbrook;;39
Jiro;Pinion;;33
Lucasta;Tumbler;;39
Ragnhild;Penhallow;;29
Ugo;Spindle;mover of other people's boxes;81
Dov;Quillfeather;;35
Adela;Drumlin;cobbler of single shoes, off duty;27
Blodwen;Tinderby;long-distance stroller;27
Sabine;Lightbody;polisher of Tuesdays;67
Balthazar;Reedwater;;38
Hortense;Bevelstone;moth trader;73
Haruto;Vesper;;36
Stellan;Lampwick;dealer in second-hand light;23
Ignatius;Morningside;ladder warden;42
Ansel;Amberley;handler of ticking parcels;62
Isidore;Stackyard;;36
Juniper;Duskin;walker of kites;63
Zuri;Gimbal;annotator of guidebooks;37
Clementine;Tollgate;;74
Cornelius;Quarterman;lighthouse spoon keeper;49
Tilda;Dewlamp;tea-terrace hand;18
Karim;Lampadius;rain check collector;31
Lakshmi;Panadero;;18
Fadwa;Papiernik;historian of last week;22
Adaeze;Dialhouse;;82
Katarzyna;Hartlamp;farewell professional;28
Dov;Lysgaard;greenhouse confidant;57
Leopold;Wassermann;caretaker of a round window;34
Renske;Acquaviva;left-luggage alpinist;19
Padma;Sandglass;;29
Tavita;Siraj;;30
Paloma;Nightingale;notary of promises;24
Hakon;Chimewell;announcer of platforms;40
Hemi;Inkwell;;22
Mele;Kettlewell;;27
Bela;Bezelby;dizzy spells consultant;20
Chanda;Gildersleeve;tourist, third week;25
Daria;Watermark;butter engineer;44
Edmund;Pallet;alterer of coats and plans;24
Bettina;Inkpen;historian of last week;20
Ahmet;Klokker;third at hopscotch;13
Bohdana;Baluster;;29
Soraya;Chalkwater;mould maker;40
Mordecai;Fordwick;collector of spare seconds;61
Amadou;Meltwater;;49
Khadija;Lampkin;;23
Zahra;Rainwater;;33
Kamala;Hollowell;doctor of small clocks;80
Lars;Springett;mover, one bag at a time;42
Ismene;Spandrel;windmill keeper;58
Pasang;Mehlhorn;leader of guided tours;48
Caetano;Svetlin;asker of questions;11
Umberto;Kilnworth;;46
Dulce;Overcoil;asker of questions;12
Ibrahim;Millrace;giver of directions;51
Cyrus;Uhrig;opener of the five o'clock rose;59
Nkechi;Yarrowby;;39
Juhani;Sparkes;ring-road rambler;62
Severin;Latchford;;38
Evaristo;Chlebek;;24
Hinemoa;Ratchett;;65
Feliks;Longcase;matchmaker, adjacent seconds;30
Eun-ji;Emberley;;77
Lorcan;Deckle;collector of empty boxes;83
Delphine;Candleford;sleepwalker, licensed;46
Odile;Zvonar;;30
Saskia;Greywater;;27
Genevieve;Shuttlewick;depth estimator;70
Dimitra;Ryecroft;Gatekeeper;35
Neela;Crumbley;;32
Gudrun;Tenterden;egg courier;47
Yannick;Nethersole;secretary to a fern;35
Theodora;Windlass;;60
Radek;Brotbeck;clerk of the thirty-first;81
Nizhoni;Oakum;carrier of a spare umbrella;68
Rowan;Goldbeater;copyist, triplicate;48
Olumide;Lyngstad;mattress tester;23
Zofia;Halfpenny;listener, by appointment;21
Teodor;Lumley;;66
Dagny;Beckwater;harbour pilot, walnut class;55
Rashida;Quayside;;21
Varvara;Moonbeck;;80
Mariam;Brasswell;button broker;54
Hyacinth;Tidemarsh;egg courier;27
Naoki;Abernight;pruner of late hours;33
Josefa;Flaxwater;;32
Hamish;Mizuno;canvasser of opinions;29
Solveig;Gaslin;Topiarist;43
Celestine;Smallwater;;38
Rhiannon;Glassbrook;shopper for a whole staircase;66
Hana;Pinion;Senior surgeon;32
Eleni;Tumbler;;82
Maud;Penhallow;;39
Abena;Farola;pancake turner, one side;80
Mattias;Quillfeather;;28
Zelda;Drumlin;;41
Augustin;Tinderby;buyer of bruised fruit;60
Jarrah;Penwater;;34
Chiyo;Reedwater;auditor of hours;48
Mireille;Bevelstone;;18
Aiko;Vesper;mould maker;45
Olaf;Amberwick;scaffold tester;39
Sione;Morningside;avoider of drips, licensed;22
Ida;Amberley;sharer of loaves;32
Agnes;Stackyard;lost-minute investigator;80
Klara;Flintlamp;;83
Wenceslas;Gimbal;;41
Tuomas;Tollgate;ticket tout, honest;25
Chidi;Quarterman;drizzle taster;49
Yohannes;Dewlamp;;60
Zebedee;Lampadius;;40
Beatriz;Panadero;taster of the second spoonful;41
Ife;Papiernik;cartographer of one road;27
Tarek;Dialhouse;collector of screws;10
Taini;Waterlow;deadline negotiator;52
Tove;Lysgaard;collector of fallen specks;64
Giacomo;Wassermann;Plasterer;25
Imre;Acquaviva;egg courier;27
Ivo;Copperthwaite;half of a removal firm;40
Bram;Siraj;notary of promises;60
Rahel;Nightingale;toll guard, lenient;18
Marisol;Chimewell;turner of oranges;42
Efua;Strikewell;ring-road rambler;71
Ilse;Kettlewell;silence merchant, by the yard;25
Malati;Bezelby;insomniac in residence, on a break;21
Yoko;Gildersleeve;cooler of tea, by hand;55
Sunniva;Bellwether;Sleepwalker, 3rd class;47
Baptiste;Pallet;secretary to the owls;27
Farid;Inkpen;;62
Ekow;Klokker;dust valuer;24
Azadeh;Baluster;waver at trams;15
Senga;Chalkwater;;43
Suda;Fordwick;hirer of lanterns;29
Winifred;Meltwater;novice of the Silent Order;74
Latifa;Lampkin;walker of kites;53
Alba;Bridlewick;turner of oranges;44
Rosalind;Hollowell;copyist, triplicate;33
Archibald;Springett;tollkeeper, closed road;64
Otto;Spandrel;harbour pilot, walnut class;40
Mele;Plumbline;auditor of hours;75
Barnaby;Svetlin;;20
Eudora;Kilnworth;sugar stevedore;43
Luz;Overcoil;catcher of boots;50
Damaris;Matchett;;51
Ciro;Uhrig;pacer of minutes;38
Rufina;Yarrowby;Stoker, tropical grade;40
Pilar;Sparkes;polisher of Tuesdays;31
Miro;Latchford;;58
Magnus;Chlebek;returner of borrowed eggs;49
Jemima;Ratchett;;37
Malachi;Longcase;;54
Jorunn;Emberley;waver-off of trains;21
Prosper;Deckle;tea-terrace hand;32
Mukami;Candleford;reader of a very long series;39
Cosima;Zvonar;;23
Rafaela;Greywater;escort in light rain;25
Dalia;Fairlight;;18
Astrid;Ryecroft;publican, outer coil;62
Nuala;Crumbley;trip-hammer tuner;37
Ingrid;Tenterden;writer of inscriptions;57
Alasdair;Marginson;consultant on Mondays;34
Thandiwe;Windlass;escort to new seconds;18
The;Inspector;;81
Tadeusz;Oakum;;79
Horatio;Rackham;bank clerk, Exit Savings;19
Jadwiga;Lyngstad;;54
Selma;Halfpenny;egg courier;28
Parisa;Lumley;professional guest;30
Apollonia;Beckwater;regular, corner table;32
Emre;Quayside;cloud shearer;32
Elspeth;Moonbeck;collector of spare seconds;62
Nayeli;Brasswell;chess player, by post;56
Ailsa;Tidemarsh;chess player, by post;37
Johanna;Abernight;curator of lost gloves;23
Mabel;Flaxwater;secretary to a fern;24
Emeka;Mizuno;best man, spare;33
Ezekiel;Gaslin;wheel tapper, perfect pitch;39
Modesta;Quire;lost-minute investigator, on a break;37
Birgit;Glassbrook;;34
Panagiota;Pinion;;81
Esi;Tumbler;;34
Casimir;Saatci;;70
Sigrid;Farola;sentry, ceremonial;81
Kofi;Quillfeather;tourbillon passenger, daily;34
Joaquim;Drumlin;winch hand at the Moonworks;35
Valentin;Foolscap;pupil, back row;12
Obadiah;Penwater;;22
Wanjiru;Reedwater;sky reader;38
Priya;Bevelstone;;22
Bertil;Vesper;pusher of stalled snails;46
Quentin;Amberwick;;68
Yevgeny;Morningside;owner of a balloon;12
Benedikta;Amberley;guard of the quiet carriage;81
Janek;Stackyard;;27
Ulrike;Flintlamp;giver of directions;26
Silvano;Gimbal;undertaker to umbrellas;19
Placido;Tollgate;queue consultant;66
Eirlys;Quarterman;pneumatic postmaster;20
Ramiro;Molinari;hairspring fiddler;18
Dragan;Lampadius;loaf valuer;73
Reinhold;Panadero;gutter reader;20
Satoshi;Papiernik;collector of fallen specks;31
Rocio;Wickstead;harbour pilot, walnut class;72
Lourdes;Waterlow;;36
Fenna;Lysgaard;;19
Marguerite;Wassermann;librarian of unfinished books;22
Gaspard;Diya;Fire watch;6
Ambrose;Copperthwaite;insurer of small plans;54
Shirin;Siraj;reconciler of nuts and bolts;46
Eino;Nightingale;;40
Anouk;Chimewell;;22
Candelaria;Strikewell;pirate lookout;15
Pavel;Kettlewell;builder of dams;12
Amaru;Bezelby;jam miner;31
Branko;Gildersleeve;creditor to sparrows;64
Arjun;Bellwether;;65
Kalinda;Pallet;jam miner;59
Bilal;Inkpen;catcher of falling spoons;30
Babatunde;Klokker;second caster;37
Dolores;Candela;ring-road rambler;66
Zenon;Chalkwater;gear cutter, fine teeth;47
Seraphina;Fordwick;tightener of loose ends;21
Perpetua;Meltwater;Poet;25
Alma;Weatherglass;;39
Mei-Lin;Bridlewick;agent to the fireflies;38
Fumiko;Hollowell;fanfare player, small occasions;19
Ranjit;Springett;writer of other people's letters;80
Florian;Lockwater;arbor gardener;42
Helmi;Plumbline;Fast party canvasser;40
Philippa;Svetlin;;39
Enid;Kilnworth;;33
Osei;Overcoil;;62
Davit;Matchett;kerb surveyor;50
Amina;Uhrig;postponer of weddings;45
Maialen;Yarrowby;second-hand hour dealer;53
Temperance;Sparkes;;21
Orla;Barleymow;;46
Keola;Chlebek;;79
Kirra;Ratchett;avoider of drips, licensed;50
Manaia;Longcase;;56
Kaito;Harangozo;rivet setter, night side;57
Fatou;Deckle;inspector of footnotes;23
Mercy;Candleford;matchmaker, adjacent seconds;50
Ludmila;Zvonar;gate attendant at the escapement;39
Ephraim;Ebbwell;;2
Gideon;Fairlight;click listener;32
Demba;Ryecroft;historian of last week;60
Linnea;Crumbley;lender of ladders;68
Sefa;Lichtwark;ring-road rambler;35
Svetlana;Marginson;member of four committees;55
Edda;Windlass;;29
Eino;Brotbeck;;80
Greta;Oakum;polisher of Tuesdays;32
Kehinde;Rackham;cartographer of one road;52
Ghita;Lyngstad;giver of directions;28
Aurelio;Halfpenny;usher to the Complications;26
Araminta;Lumley;;38
Folasade;Taper;tightener of loose ends;23
Aoife;Quayside;shopper for a whole staircase;50
Aylin;Moonbeck;;28
Vito;Brasswell;;33
Nadezhda;Goosequill;best man, spare;41
Roksana;Abernight;canyon guide, upper half;39
Ioana;Flaxwater;;20
Makena;Mizuno;;55
Jamila;Plainsong;sunrise attendant;36
Odalys;Quire;undertaker to umbrellas;24
Ximena;Glassbrook;;27
Ebba;Pinion;;57
Osvaldo;Endpaper;;64
Sibusiso;Saatci;oil-drip forecaster;80
Ayelet;Farola;announcer of platforms;37
Ngaio;Quillfeather;egg courier;23
Mahala;Drumlin;butter engineer;59
Petra;Foolscap;sky reader;37
Absalom;Penwater;sky reader;18
Octavia;Reedwater;forecaster of the Cat;43
Wiremu;Bevelstone;cr\xEApe flipper to the night trams;34
Thorvald;Cordwain;dropped-object statistician;35
Umberto;Amberwick;Storekeeper;54
Yusuf;Morningside;;63
Itzel;Amberley;;32
Cecily;Stillwater;sentry to the sundial;26
Lieselotte;Flintlamp;avoider of drips, licensed;32
Otilia;Gimbal;meteorologist, indoors;55
Kiyoshi;Tollgate;;21
Bogdan;Foliot;Waiter;63
Akosua;Molinari;ring-road rambler;39
Norbert;Lampadius;optician to telescopes;36
Moana;Panadero;trainer of snails;59
Anatol;Scrivener;scholar of the crumb;21
Ursula;Wickstead;;52
Muriel;Waterlow;cartographer of back stairs;61
Gita;Lysgaard;tenant of a scaffold;52
Hilde;Wassermann;;33
Danilo;Diya;;23
Marceline;Copperthwaite;;46
Hedwig;Siraj;;47
Quilla;Nightingale;tick inspector, retired;56
Piotr;Ferrule;chorister, between hymns;34
Halima;Strikewell;;41
Arvid;Kettlewell;market gardener, window sills;45
Wilhelmina;Bezelby;guardsman, quarter past;67
Callum;Winterbourne;;75
Fikret;Bellwether;;1
Vesna;Pallet;bank clerk, Entry & Sons;25
Omar;Inkpen;Rail upholsterer;26
Griselda;Linnet;tester of handles;55
Desta;Candela;dust valuer;21
Kwame;Chalkwater;quarter-turn specialist;36
Fiorella;Fordwick;flyer of kites and coats;7
Iwalani;Fanous;lume painter, left strokes;33
Noor;Weatherglass;moth trader;56
Siv;Bridlewick;button broker;32
Nikolai;Hollowell;polisher of Tuesdays;37
Asha;Springett;consultant on weather;36
Dilys;Lockwater;shopper for a whole staircase;43
Tekla;Plumbline;postal worker, second thoughts;62
Zsuzsa;Svetlin;buyer of bruised fruit;54
Thuy;Kilnworth;astrologer, minute hand only;60
Yasmin;Parchment;escort in light rain;39
Leila;Matchett;Inspector of Steepness;34
Aloysius;Uhrig;flyer of kites and coats;8
Bronwen;Yarrowby;stalactite watcher;26
Kavita;Hawkwater;holder of strings, certified;31
Goran;Barleymow;matchmaker, adjacent seconds;59
Takumi;Chlebek;greenhouse confidant;35
Tamar;Ratchett;topiary barber;80
Xenia;Underhay;insurer of tightropes;29
Mehmet;Harangozo;collector of spare seconds;42
Vikram;Deckle;;49
Zaynab;Candleford;;20
Tomasz;Cotterpin;shopper for a whole staircase;41
Jiro;Ebbwell;;62
Lucasta;Fairlight;sunrise attendant;60
Ragnhild;Ryecroft;;19
Ugo;Crumbley;;58
Sadako;Lichtwark;night nurse to the yeast;18
Adela;Marginson;mould maker;80
Emeka;Windlass;;54
Sabine;Brotbeck;;20
Balthazar;Noorani;tunnel hand, lower plate;36
Hortense;Rackham;borrower of ladders;12
Haruto;Lyngstad;hour-hand gardener;33
Stellan;Halfpenny;puller of curtains;20
Ignatius;Openshaw;;61
Ansel;Taper;Critic;40
Isidore;Quayside;critic, front row;36
Juniper;Moonbeck;bearer of mixed news;65
Zuri;Fornari;flyer of kites and coats;14
Clementine;Goosequill;thrower of bouquets;74
Cornelius;Abernight;;32
Tilda;Flaxwater;;25
Karim;Valovirta;;69
Lakshmi;Plainsong;postal sprinter;33
Amadou;Quire;;57
Adaeze;Glassbrook;;39
Katarzyna;Pinion;holder of a den;6
Dov;Endpaper;;21
Leopold;Saatci;ear-trumpet maker;29
Renske;Farola;;33
Padma;Quillfeather;loaf valuer;28
Tavita;Sedgewater;loser of mittens;14
Paloma;Foolscap;pulley postmaster;37
Hakon;Penwater;tide angler;26
Hemi;Reedwater;Reserve winch master;54
Nestor;Vellum;traffic counter, quiet roads;21
Bela;Cordwain;official witness;30
Chanda;Amberwick;jumper over second hands;15
Daria;Morningside;Moth trader;76
Edmund;Kettleby;dealer in second-hand light;39
Bettina;Stillwater;asker of questions;51
Ahmet;Flintlamp;crust courier;61
Bohdana;Gimbal;archivist of leap years;78
Soraya;Tallow;archivist of leap years;44
Mordecai;Foliot;expert on beetles;13
Amadou;Molinari;form designer;41
Khadija;Lampadius;cobble dresser;47
Zahra;Panadero;teapot lagger;57
Kamala;Scrivener;maker of lint felt;80
Lars;Wickstead;writer of inscriptions;32
Ismene;Waterlow;confetti recovery officer;33
Pasang;Lysgaard;;61
Caetano;Hobnail;topiary barber;70
Umberto;Diya;;23
Dulce;Copperthwaite;polisher of Tuesdays;44
Ibrahim;Siraj;;67
Cyrus;Oilstone;toast futures broker;39
Nkechi;Ferrule;retriever of hats;39
Juhani;Strikewell;;40
Severin;Kettlewell;buffet philosopher;54
Evaristo;Chandlish;apprentice nuisance;8
Hinemoa;Winterbourne;;51
Feliks;Bellwether;shopper for a whole staircase;39
Eun-ji;Pallet;creditor to sparrows;35
Lorcan;Wetherell;;32
Delphine;Linnet;captain of a puddle;6
Odile;Candela;;36
Saskia;Chalkwater;professional neighbour;61
Genevieve;Fordwick;low brass, Minute Band;42
Dimitra;Fanous;ring-road rambler;44
Neela;Weatherglass;jumper over second hands;11
Gudrun;Bridlewick;listener to new seconds;27
Yannick;Hollowell;;46
Theodora;Kellosalo;;41
Radek;Lockwater;understudy, all roles;46
Nizhoni;Plumbline;;62
Rowan;Svetlin;understudy, all roles;42
Olumide;Whitlamp;picker of low plums;65
Zofia;Parchment;Slow party secretary;22
Teodor;Matchett;uphill specialist;64
Dagny;Uhrig;;29
Rashida;Pendle;;32
The;Groom;;72
Mariam;Barleymow;;56
Hyacinth;Chlebek;critic of second cups;40
Naoki;Tidewell;tenant of a scaffold;45
Josefa;Underhay;holder of strings, certified;21
Hamish;Harangozo;reader of small print;40
Solveig;Deckle;bezel warden;33
Celestine;Candleford;;34
Rhiannon;Cotterpin;;66
Hana;Ebbwell;;44
Eleni;Fairlight;button broker;38
Maud;Ryecroft;dealer in used Thursdays;29
Abena;Lanternby;;21
Mattias;Lichtwark;;35
Zelda;Marginson;ladder warden;41
Augustin;Windlass;minute-mark inspector;80
Jarrah;Ashlamp;;74
Chiyo;Noorani;dusk broker;23
Mireille;Rackham;;62
Aiko;Lyngstad;dropped-object statistician;33
Olaf;Crustwick;minute-mark inspector;25
Sione;Openshaw;tourist, third week;32
Ida;Taper;crown watcher;69
Agnes;Quayside;;55
Klara;Misbah;;66
Wenceslas;Fornari;postal worker, second thoughts;41
Tuomas;Goosequill;dumpling assessor;58
Chidi;Abernight;lemon importer;63
Yohannes;Flaxwater;translator of tides;20
Zebedee;Valovirta;balloon seller, nearly sold out;46
Beatriz;Plainsong;chess player, by post;23
Ife;Quire;handler of ticking parcels;39
Tarek;Glassbrook;secretary to a fern;42
Taini;Ledgerwood;wheel tapper, perfect pitch;46
Tove;Endpaper;raker of pinion leaves;42
Giacomo;Saatci;rush-hour steward;25
Imre;Farola;proofreader of timetables;64
Ivo;Farthing;chess player, by post;41
Bram;Sedgewater;keeper of a clean minute;49
Rahel;Foolscap;parade audience;46
Marisol;Penwater;guard of a former gate;72
Efua;Bellhanger;;34
Ilse;Vellum;;52
Malati;Cordwain;;43
Yoko;Amberwick;donor to the Lost Time museum;43
Sunniva;Saltmarsh;commercial traveller, buttons;25
Baptiste;Kettleby;optician to telescopes;46
Farid;Stillwater;;53
Ekow;Flintlamp;bezel warden;30
Azadeh;Gimbal;tunnel hand, lower plate;41
Senga;Tallow;;73
Suda;Foliot;;41
Winifred;Molinari;critic, front row;29
Latifa;Lampadius;;19
Alba;Clerkenwater;notary of promises;29
Rosalind;Scrivener;translator from the tock;36
Archibald;Wickstead;allotment holder, II to III;29
Otto;Waterlow;tree-ring accountant;57
Mele;Verge;;41
Barnaby;Hobnail;;27
Eudora;Diya;cartographer of one road;21
Luz;Copperthwaite;;18
Horatio;Towpath;Architect;66
Ciro;Oilstone;;22
Rufina;Ferrule;meteorologist, indoors;72
Pilar;Strikewell;steeple portraitist;67
Miro;Kettlewell;custodian of the thirteenth stroke;20
Magnus;Chandlish;;42
Jemima;Winterbourne;ear-trumpet maker;28
Malachi;Bellwether;guardsman, quarter past;22
Jorunn;Pallet;undertaker to umbrellas;65
Prosper;Wetherell;silence merchant, by the yard;57
Mukami;Linnet;;77
Cosima;Candela;lost-minute investigator;41
Rafaela;Chalkwater;suitor, hopeful;18
Dalia;Zegers;shadow tailor;30
Astrid;Fanous;plum diplomat;68
Nuala;Weatherglass;;9
Ingrid;Bridlewick;wind clerk;52
Alasdair;Leavenby;;32
Thandiwe;Kellosalo;postal worker, second thoughts;63
Esperanza;Lockwater;baker of round hours;37
Tadeusz;Plumbline;student of the ceiling;27
Horatio;Thimble;date turner, units drum;22
Jadwiga;Whitlamp;doctor of small intervals;21
Selma;Parchment;;71
Parisa;Matchett;waver at trams;13
Apollonia;Uhrig;professional neighbour;63
Emre;Pendle;;28
Elspeth;Hawkwater;sugar crane driver;52
Nayeli;Barleymow;collector of spare seconds;34
Ailsa;Chlebek;;26
Johanna;Tidewell;stalactite watcher;60
Mabel;Underhay;second-hand hour dealer;32
Emeka;Harangozo;;60
Ezekiel;Deckle;;34
Modesta;Tillerman;;28
Birgit;Cotterpin;foghorn, acting;20
Panagiota;Ebbwell;turner of oranges;28
Esi;Fairlight;waterfall usher;41
Casimir;Twelvetrees;lost-minute investigator;24
Sigrid;Lanternby;butter engineer;30
Kofi;Lichtwark;boiler of minute eggs;31
Joaquim;Marginson;;44
Valentin;Coldwick;;25
Obadiah;Ashlamp;hard-hat hirer;36
Wanjiru;Noorani;keeper of a lid;19
Priya;Rackham;paster of overdue notices;66
Bertil;Lyngstad;mover of other people's boxes;39
Quentin;Crustwick;escort to new seconds;36
Yevgeny;Openshaw;ticket tout, honest;41
Benedikta;Taper;Porter;65
Janek;Quayside;eye-contact officer;80
Ulrike;Misbah;;33
Silvano;Fornari;auditor of hours;22
Placido;Goosequill;;28
Eirlys;Abernight;lamp forecaster;27
Ramiro;Hearthby;;37
Dragan;Valovirta;;53
Reinhold;Plainsong;secretary to a fern;60
Satoshi;Quire;;32
Rocio;Silverlock;Confectioner;71
Lourdes;Ledgerwood;;28
Fenna;Endpaper;;64
Marguerite;Saatci;buyer of yesterday's bread;43
Gaspard;Carillon;loaf valuer;51
Ambrose;Farthing;;62
Shirin;Sedgewater;;67
Viola;Foolscap;barrow pusher;31
Anouk;Penwater;;45
Candelaria;Bellhanger;proofreader of timetables;28
Pavel;Vellum;;56
Amaru;Cordwain;lullaby composer;25
Branko;Amberwick;;28
Arjun;Saltmarsh;;35
Kalinda;Kettleby;miner of old glow;52
Bilal;Stillwater;;75
Babatunde;Flintlamp;climbing librarian;39
Dolores;Wheelwright;;35
Zenon;Tallow;maker of lint felt;56
Seraphina;Foliot;market gardener, window sills;32
Perpetua;Molinari;root guide;36
Alma;Arborfield;consultant on Mondays;83
Gideon;Clerkenwater;;36
Fumiko;Scrivener;;30
Ranjit;Wickstead;mover of other people's boxes;58
Florian;Wainscot;tutor in patience;80
Helmi;Verge;builder of dams;82
Philippa;Hobnail;runaway balloon retriever;50
Enid;Diya;cobbler of single shoes;29
Osei;Copperthwaite;;58
Davit;Towpath;;63
Amina;Oilstone;;23
Maialen;Ferrule;;64
Temperance;Strikewell;topiary barber;64
Orla;Marlwater;expert on beetles;7
Keola;Chandlish;member of four committees;57
Kirra;Winterbourne;timetable poet;24
Manaia;Bellwether;;44
Kaito;Eavesby;auditor of hours;32
Fatou;Wetherell;quarter-turn specialist;44
Mercy;Linnet;;18
Ludmila;Candela;numberer of buns;67
Ephraim;Bobbin;flautist, upper windows;59
Gideon;Zegers;giver of directions;20
Demba;Fanous;;20
Linnea;Weatherglass;;40
Sefa;Rushlight;scholar of the crumb;40
Svetlana;Leavenby;allotment holder, II to III;21
Edda;Kellosalo;best man, spare;39
Eino;Lockwater;puller of curtains;58
Greta;Plumbline;tram flagger;80
Kehinde;Thimble;mover, one bag at a time;59
Ghita;Whitlamp;wig custodian;64
Aurelio;Parchment;complainant, seasoned;26
Araminta;Matchett;;24
Folasade;Hoshino;allotment holder, II to III;48
Aoife;Pendle;umbrella grafter;45
Aylin;Hawkwater;;31
Vito;Barleymow;giver of directions;60
Nadezhda;Spindle;pawnbroker of hours;27
Roksana;Tidewell;maze rescuer;54
Ioana;Underhay;;36
Makena;Harangozo;maze rescuer;37
Jamila;Lightbody;tollkeeper, closed road;47
Odalys;Tillerman;ear-trumpet maker;31
Ximena;Cotterpin;;21
Ebba;Ebbwell;;31
Osvaldo;Lampwick;folder of pigeons;31
Sibusiso;Twelvetrees;pupil of the Minute Repeater;18
Ayelet;Lanternby;lullaby composer;23
Ngaio;Lichtwark;;5
Mahala;Marginson;lullaby composer;28
Petra;Coldwick;;51
Absalom;Ashlamp;;48
Octavia;Noorani;glow bottler;29
Wiremu;Rackham;;35
Thorvald;Fenerci;chess player, by post;54
Anahera;Crustwick;quarter-turn specialist;38
Yusuf;Openshaw;candle valuer;20
Itzel;Taper;date turner, units drum;29
Cecily;Hartlamp;Professor of the Equation;68
Lieselotte;Misbah;allotment holder, II to III;42
Otilia;Fornari;eye-contact officer;37
Kiyoshi;Goosequill;;30
Bogdan;Sandglass;professional guest;34
Akosua;Hearthby;tide clerk;29
Norbert;Valovirta;emissary from a cousin;58
Moana;Plainsong;chain theorist;29
Anatol;Inkwell;teapot lagger;59
Ursula;Silverlock;;55
Muriel;Ledgerwood;;24
Gita;Endpaper;rain check collector;45
Hilde;Saatci;snail-bus conductor;38
Danilo;Carillon;;42
Marceline;Farthing;Cellar master;73
Hedwig;Sedgewater;toast futures broker;51
Pasang;Foolscap;;24
Piotr;Barleycorn;walker of kites;27
Halima;Bellhanger;news vendor, yesterday's;54
Arvid;Vellum;jam miner;41
Wilhelmina;Cordwain;;80
Callum;Rainwater;;23
Fikret;Saltmarsh;;43
Vesna;Kettleby;jam miner;30
Omar;Stillwater;Brakeman;55
Griselda;Mehlhorn;mover of pianos, one at a time;22
Desta;Wheelwright;meteorologist, indoors;51
Kwame;Tallow;picker of low plums;24
Fiorella;Foliot;escort to new seconds;29
Iwalani;Millrace;writer of inscriptions;52
Noor;Arborfield;egg courier;65
Siv;Clerkenwater;agent for a small hotel;61
Nikolai;Scrivener;loser of mittens;12
Asha;Wickstead;puller of curtains;25
Dilys;Wainscot;umbrella grafter;30
Tekla;Verge;starter of snail races;65
Zsuzsa;Hobnail;spare fisher, Thursdays;50
Thuy;Diya;;63
Yasmin;Almanack;marble magnate;9
Leila;Towpath;cartographer of one road;27
Aloysius;Oilstone;;25
Bronwen;Ferrule;extension lawyer;51
Kavita;Shuttlewick;;22
Goran;Marlwater;historian of last week;35
Takumi;Chandlish;;60
Tamar;Winterbourne;gong warmer;51
Xenia;Nethersole;;27
Mehmet;Eavesby;;28
Vikram;Wetherell;witness to weddings;51
Zaynab;Linnet;traveller in hinges;42
Tomasz;Goldbeater;minute-mark inspector;62
Jiro;Bobbin;;31
Lucasta;Zegers;;18
Ragnhild;Fanous;yawn collector;25
Ugo;Weatherglass;listener, by appointment;75
Sadako;Rushlight;undertaker to umbrellas;24
Adela;Leavenby;;58
Blodwen;Kellosalo;consultant on Mondays;30
Sabine;Lockwater;noodle timer;76
Balthazar;Honeywick;traffic counter, quiet roads;28
Hortense;Thimble;keeper of pending matters;30
Haruto;Whitlamp;pneumatic postmaster;56
Stellan;Parchment;dentist to the gears;31
Ignatius;Smallwater;;82
Ansel;Hoshino;tide clerk;20
Isidore;Pendle;;14
Juniper;Hawkwater;cooler of tea, by hand;29
Zuri;Penhallow;Stoker;23
Clementine;Spindle;member of four committees;77
Cornelius;Tidewell;tollkeeper, closed road;38
Tilda;Underhay;;80
Karim;Tinderby;;55
Lakshmi;Lightbody;buyer of yesterday's bread;33
Fadwa;Tillerman;asker of questions;8
Adaeze;Cotterpin;;35
Katarzyna;Ebbwell;insurer of tightropes;26
Dov;Lampwick;plum diplomat;52
Leopold;Twelvetrees;sunrise attendant;29
Renske;Lanternby;plum diplomat;53
Padma;Lichtwark;toast geologist;70
Tavita;Duskin;milk aqueduct keeper;24
Paloma;Coldwick;cooler of tea, by hand;41
Hakon;Ashlamp;apologist for the trams;40
Hemi;Noorani;night nurse to the yeast;75
Nestor;Dewlamp;taker-up of slack;47
Bela;Fenerci;returner of parcels;66
Chanda;Crustwick;librarian of unfinished books;32
Daria;Openshaw;Wages clerk;46
Edmund;Dialhouse;agent for quiet streets;55
Bettina;Hartlamp;carrier of a spare umbrella;79
Ahmet;Misbah;critic, front row;61
Bohdana;Fornari;lender of ladders;45
Soraya;Acquaviva;;50
Mordecai;Sandglass;writer of inscriptions;34
Amadou;Hearthby;defender of the crust;33
Khadija;Valovirta;drizzle taster;35
Zahra;Plainsong;;6
Kamala;Inkwell;floating voter;34
Lars;Silverlock;polisher of Tuesdays;36
Ismene;Ledgerwood;Registrar;32
Pasang;Endpaper;;42
Caetano;Watermark;clockwise champion;48
Umberto;Carillon;buyer of yesterday's bread;43
Dulce;Farthing;thrower of bouquets;41
Ibrahim;Sedgewater;pupil of the Minute Repeater;23
Cyrus;Baluster;buyer of bruised fruit;40
Nkechi;Barleycorn;lender of shade;28
Juhani;Bellhanger;suitor, hopeful;75
Severin;Vellum;poet, minor, paid;34
Evaristo;Lampkin;insomniac in residence;32
Hinemoa;Rainwater;;59
Mariam;Saltmarsh;;78
Eun-ji;Kettleby;;55
Lorcan;Spandrel;finder of balloons for lost children;21
Delphine;Mehlhorn;optician to telescopes;27
Odile;Wheelwright;;39
Saskia;Tallow;;57
Genevieve;Foliot;;48
Dimitra;Millrace;celebrant without portfolio;35
Neela;Arborfield;milestone reader;40
Gudrun;Clerkenwater;arbitrator of small quarrels;53
Yannick;Scrivener;;29
Theodora;Latchford;bearer of a birthday cake;46
Radek;Wainscot;;25
Nizhoni;Verge;;51
Rowan;Hobnail;;41
Olumide;Emberley;student of the pause;65
Zofia;Almanack;alterer of coats and plans;39
Teodor;Towpath;shortcut sceptic;51
Dagny;Oilstone;counterweight, passenger lift;73
Rashida;Greywater;dew collector;31
Varvara;Shuttlewick;postponer of roses;35
Mariam;Marlwater;waterer of window boxes;35
Hyacinth;Chandlish;proofreader of timetables;32
Naoki;Tenterden;news vendor, yesterday's;18
Josefa;Nethersole;tram conductor, ring line;25
Hamish;Eavesby;;30
Solveig;Wetherell;sunrise attendant;29
Celestine;Linnet;optician to telescopes;31
Rhiannon;Goldbeater;;43
Hana;Bobbin;Gatekeeper;29
Eleni;Zegers;tea taster, harbour grade;83
Maud;Fanous;butter engineer;44
Abena;Beckwater;plum diplomat;65
Mattias;Rushlight;bread runner;59
Zelda;Leavenby;pupil, back row;15
Augustin;Kellosalo;roof admirer, unpaid;44
Jarrah;Tidemarsh;maker of bookmarks;55
Chiyo;Honeywick;second caster;20
Mireille;Thimble;agent to a puppet;52
Aiko;Whitlamp;listener, by appointment;23
Olaf;Gaslin;reader aloud to plants;44
Sione;Smallwater;prompter;18
Ida;Hoshino;minute-mark inspector;59
Agnes;Pendle;tick inspector, retired;26
Klara;Tumbler;loser of mittens;15
Wenceslas;Penhallow;;53
Tuomas;Spindle;carrier of a spare umbrella;38
Chidi;Tidewell;Fast party canvasser;23
Yohannes;Underhay;deadline negotiator;60
Zebedee;Tinderby;mover, one bag at a time;33
Beatriz;Lightbody;;58
Ife;Tillerman;;20
Tarek;Cotterpin;inventor, patents pending;43
Taini;Vesper;attendant to the fir;83
Tove;Lampwick;oil-drip forecaster;28
Giacomo;Twelvetrees;;41
Imre;Lanternby;pupil of the Minute Repeater;22
Ivo;Stackyard;professional neighbour;34
Bram;Duskin;fisher of lost reflections;64
Rahel;Coldwick;;53
Marisol;Ashlamp;;26
Efua;Quarterman;collector of fallen specks;42
Ilse;Dewlamp;dusk broker;20
Malati;Fenerci;escort in light rain;64
Yoko;Crustwick;awning keeper;50
Sunniva;Papiernik;collector of fallen specks;63
Baptiste;Dialhouse;polisher of Tuesdays;71
Farid;Hartlamp;Bridge inspector;38
Ekow;Misbah;date turner, units drum;66
Azadeh;Fornari;;58
Senga;Acquaviva;doctor of small intervals;32
Suda;Sandglass;collector of empty boxes;82
Winifred;Hearthby;holiday auditor;73
Latifa;Valovirta;steeping master;57
Alba;Chimewell;tutor in patience;24
Rosalind;Inkwell;fisher of lost reflections;21
Archibald;Silverlock;avoider of drips, licensed;40
Otto;Ledgerwood;notary of promises;37
Mele;Gildersleeve;;40
Barnaby;Watermark;pacer of minutes;43
Eudora;Carillon;beekeeper, gear-case hives;39
Luz;Farthing;;22
Damaris;Klokker;auditor of hours;21
Ciro;Baluster;ring-road rambler;25
Rufina;Barleycorn;;57
Pilar;Bellhanger;;56
Miro;Vellum;maker of bookmarks;53
Magnus;Lampkin;pupil, back row;8
Jemima;Rainwater;breakfast historian;41
Malachi;Saltmarsh;notary of promises;28
Jorunn;Kettleby;matchmaker, adjacent seconds;66
Prosper;Spandrel;mover of other people's boxes;53
Mukami;Mehlhorn;baker of round hours;48
Cosima;Wheelwright;dealer in used Thursdays;82
Rafaela;Tallow;cartographer of back stairs;24
Dalia;Overcoil;walker of kites;31
Astrid;Millrace;market gardener, window sills;65
Nuala;Arborfield;mould maker;35
Ingrid;Clerkenwater;;65
Alasdair;Sparkes;;37
Thandiwe;Latchford;;67
Esperanza;Wainscot;;28
Tadeusz;Verge;cartographer of back stairs;41
Horatio;Longcase;pigeon chaser;7
Obadiah;Emberley;;32
Selma;Almanack;crust courier;50
Parisa;Towpath;reader of a very long series;24
Apollonia;Oilstone;reader of small print;40
Emre;Greywater;giver of directions;45
Yevgeny;Shuttlewick;;41
Nayeli;Marlwater;judge of biscuits;39
The;Bride;;26
Johanna;Tenterden;second-tallest in class;8
Mabel;Nethersole;cobble dresser;40
Emeka;Eavesby;Ringer;29
Ezekiel;Wetherell;bell tuner;55
Modesta;Oakum;pupil of the Minute Repeater;19
Birgit;Goldbeater;custodian of the thirteenth stroke;24
Panagiota;Bobbin;pivot sitter;71
Esi;Zegers;;19
Casimir;Lumley;trolley graduate;34
Sigrid;Beckwater;;45
Kofi;Rushlight;optician to telescopes;36
Joaquim;Leavenby;leader of guided tours;24
Valentin;Brasswell;;61
Obadiah;Tidemarsh;wind clerk;50
Wanjiru;Honeywick;straightener of bent minutes;62
Priya;Thimble;neighbour to the Watchmaker;40
Bertil;Whitlamp;breakfast cook, the Lower Plate;45
Quentin;Gaslin;scholar of the crumb;31
Yevgeny;Smallwater;;33
Benedikta;Hoshino;;50
Janek;Pendle;starter of echoes;34
Ulrike;Tumbler;lighthouse spoon keeper;40
Silvano;Penhallow;buyer of bruised fruit;21
Placido;Spindle;traffic counter, quiet roads;79
Eirlys;Tidewell;signaller of small delays;58
Ramiro;Drumlin;;46
Dragan;Tinderby;visitor of aunts;53
Reinhold;Lightbody;;19
Satoshi;Tillerman;agent for quiet streets;31
Rocio;Bevelstone;;43
Lourdes;Vesper;corridor steward;25
Fenna;Lampwick;buffet philosopher;71
Marguerite;Twelvetrees;doctor of small clocks, off duty;36
Gaspard;Amberley;;54
Ambrose;Stackyard;sky reader;29
Shirin;Duskin;visitor from the next minute;32
Viola;Coldwick;cartographer of one road;19
Anouk;Ashlamp;night nurse to the yeast;33
Candelaria;Quarterman;flyer of kites and coats;16
Pavel;Dewlamp;;37
Amaru;Fenerci;marmalade jeweller;61
Branko;Crustwick;owner of a balloon;14
Arjun;Papiernik;scaffold tester;59
Kalinda;Dialhouse;;30
Bilal;Hartlamp;half of a removal firm;26
Babatunde;Misbah;secretary to a fern;52
Dolores;Wassermann;jumper over second hands;13
Zenon;Acquaviva;;62
Seraphina;Sandglass;sandwich architect;77
Perpetua;Hearthby;;39
Alma;Nightingale;returner of borrowed eggs;43
Mei-Lin;Chimewell;darner of wind-socks;37
Fumiko;Inkwell;professional neighbour;70
Ranjit;Silverlock;teacher of waiting;19
Florian;Bezelby;;20
Helmi;Gildersleeve;pigeon chaser;13
Philippa;Watermark;;21
Enid;Carillon;Foreman;65
Osei;Farthing;lender of shade;21
Davit;Klokker;warmer of hands;44
Amina;Baluster;buyer of bruised fruit;57
Maialen;Barleycorn;;33
Temperance;Bellhanger;;69
Thorvald;Meltwater;;18
Keola;Lampkin;folder of pigeons;36
Kirra;Rainwater;;33
Manaia;Saltmarsh;;29
Kaito;Springett;;8
Fatou;Spandrel;lullaby composer;31
Mercy;Mehlhorn;yawn collector;52
Ludmila;Wheelwright;pillow surveyor;58
Ephraim;Kilnworth;insurer of small plans;36
Gideon;Overcoil;;72
Demba;Millrace;candle valuer;18
Linnea;Arborfield;agent to the fireflies;68
Sefa;Yarrowby;;21
Svetlana;Sparkes;loupe spotter;58
Amadou;Latchford;;23
Eino;Wainscot;;46
Greta;Verge;crossword setter;65
Kehinde;Longcase;;48
Ghita;Emberley;lint warden;55
Aurelio;Almanack;farewell professional;38
Araminta;Towpath;sugar stevedore;54
Folasade;Zvonar;;36
Aoife;Greywater;updraught surveyor;35
Aylin;Shuttlewick;consultant on Mondays;72
Vito;Marlwater;;63
Nadezhda;Crumbley;tutor in patience;21
Fikret;Tenterden;Beekeeper;29
Ioana;Nethersole;under-chef to the hour;24
Makena;Eavesby;lost luggage sympathiser;29
Jamila;Brotbeck;allotment holder, II to III;65
Desta;Oakum;;33
Ximena;Goldbeater;professional guest;57
Ebba;Bobbin;tram conductor, ring line;58
Osvaldo;Halfpenny;marmalade jeweller;25
Sibusiso;Lumley;cooler of tea, by hand;19
Ayelet;Beckwater;insurer of small plans;44
Nikolai;Rushlight;;79
Mahala;Leavenby;;59
Petra;Brasswell;tutor in patience;24
Absalom;Tidemarsh;librarian of unfinished books;59
Emeka;Honeywick;;52
Wiremu;Thimble;biscuit escort;21
Thorvald;Mizuno;cobbler of single shoes;21
Anahera;Gaslin;;27
Yusuf;Smallwater;borrower of ladders;16
Itzel;Hoshino;market gardener, window sills;29
Cecily;Pinion;;32
Lieselotte;Tumbler;dealer in used Thursdays;64
Otilia;Penhallow;kettle diplomat;38
Kiyoshi;Spindle;;81
Bogdan;Quillfeather;sharer of loaves;34
Akosua;Drumlin;;29
Norbert;Tinderby;bearer of a birthday cake;18
Moana;Lightbody;finisher of sentences;23
Anatol;Reedwater;collector of screws;15
Ursula;Bevelstone;long-distance stroller;21
Muriel;Vesper;forecaster of the Cat;41
Gita;Lampwick;mushroom finder, shady side;42
Hilde;Twelvetrees;gong warmer;21
Danilo;Amberley;;44
Marceline;Stackyard;;45
Hedwig;Duskin;carrier of the one that matters;18
Quilla;Coldwick;starter of echoes;29
Piotr;Tollgate;polisher of Tuesdays;67
Halima;Quarterman;;40
Arvid;Dewlamp;Night-watchman;33
Wilhelmina;Fenerci;Quilter;32
Callum;Panadero;canyon guide, upper half;37
Fikret;Papiernik;bank clerk, Exit Savings;19
Takumi;Dialhouse;;22
Omar;Hartlamp;suitor, hopeful;38
Griselda;Lysgaard;hirer of lanterns;23
Desta;Wassermann;shadow tailor;30
Kwame;Acquaviva;climbing librarian;31
Fiorella;Sandglass;date turner, units drum;18
Iwalani;Siraj;canvasser of opinions;27
Noor;Nightingale;queue consultant;21
Siv;Chimewell;sender of postcards;30
Nikolai;Inkwell;lemon importer;35
Asha;Silverlock;tea break marshal;59
Dilys;Bezelby;lemon importer;37
Tekla;Gildersleeve;lighthouse spoon keeper;22
Zsuzsa;Watermark;;29
Thuy;Carillon;keeper of a spare key;80
Yasmin;Inkpen;pruner of late hours;30
Leila;Klokker;;18
Aloysius;Baluster;painter of walls, so far;7
Bronwen;Barleycorn;assessor of puddles;32
Kavita;Fordwick;owner of a balloon;16
Goran;Meltwater;;21
Takumi;Lampkin;connoisseur of saucers;32
Tamar;Rainwater;tram conductor, ring line;27
Xenia;Hollowell;keeper of a spare key;68
Mehmet;Springett;;31
Vikram;Spandrel;connoisseur of saucers;76
Zaynab;Mehlhorn;thrower of bouquets;55
Tomasz;Svetlin;violinist to passing trams;28
Jiro;Kilnworth;oven listener;55
Lucasta;Overcoil;visitor of aunts;21
Ragnhild;Millrace;;40
Ugo;Arborfield;;26
Sadako;Yarrowby;;26
Adela;Sparkes;pusher of stalled snails;27
Blodwen;Latchford;;44
Sabine;Wainscot;leaver of flowers on doorsteps;60
Balthazar;Ratchett;;22
Hortense;Longcase;defender of the crust;26
Haruto;Emberley;caretaker of a round window;24
Stellan;Almanack;;31
Ignatius;Candleford;cloud shearer;40
Ansel;Zvonar;;11
Isidore;Greywater;carrier of a spare umbrella;38
Juniper;Shuttlewick;ticket inspector, gentle;18
Zuri;Ryecroft;;37
Clementine;Crumbley;chess player, by post;60
Cornelius;Tenterden;pacer of minutes;33
Tilda;Nethersole;laundry diplomat;71
Karim;Windlass;traveller in hinges;33
Lakshmi;Brotbeck;;31
Fadwa;Oakum;;62
Adaeze;Goldbeater;undertaker to umbrellas;20
Katarzyna;Bobbin;;45
Dov;Halfpenny;;34
Leopold;Lumley;pivot sitter;29
Renske;Beckwater;;66
Padma;Rushlight;Twin;45
Tavita;Moonbeck;;48
Paloma;Brasswell;;52
Dulce;Tidemarsh;;53
Hemi;Honeywick;pigeon chaser;11
Nestor;Flaxwater;;49
Bela;Mizuno;;43
Chanda;Gaslin;escort in light rain;63
Daria;Smallwater;truant, Tuesdays only;14
Edmund;Glassbrook;warmer of hands;36
Bettina;Pinion;numeral painter, blue only;67
Ahmet;Tumbler;pivot sitter;42
Bohdana;Penhallow;;37
Soraya;Farola;lighthouse spoon keeper;18
Mordecai;Quillfeather;rain witness;20
Amadou;Drumlin;waiter, on the minute;23
Khadija;Tinderby;Waiter;66
Zahra;Lightbody;;71
Kamala;Reedwater;raker of pinion leaves;20
Lars;Bevelstone;;32
Ismene;Vesper;;65
Pasang;Lampwick;;24
Caetano;Morningside;;59
Umberto;Amberley;registered recipient;33
Dulce;Stackyard;;38
Ibrahim;Duskin;sender of postcards;70
Cyrus;Gimbal;plum diplomat;73
Nkechi;Tollgate;timetable poet;42
Juhani;Quarterman;buyer of yesterday's bread;50
Severin;Dewlamp;insurer of small plans;64
Evaristo;Lampadius;cook on a short break;58
Hinemoa;Panadero;;41
Feliks;Papiernik;parcel carrier, fragile only;63
Eun-ji;Dialhouse;trip-hammer tuner;20
Lorcan;Waterlow;;36
Delphine;Lysgaard;feeder of ducks, salaried;43
Odile;Wassermann;champion hider;15
Saskia;Acquaviva;second caster;44
Genevieve;Sandglass;ticket tout, honest;37
Dimitra;Siraj;conductor's shadow;43
Neela;Nightingale;;65
Gudrun;Chimewell;;30
Yannick;Inkwell;agent to a puppet;20
Theodora;Kettlewell;gatekeeper of the quarter;47
Radek;Bezelby;tide angler;32
Nizhoni;Gildersleeve;;39
Rowan;Watermark;trainer of snails;37
Olumide;Pallet;tester of handles;30
Zofia;Inkpen;;77
Teodor;Klokker;Lookout;55
Dagny;Baluster;;60
Rashida;Chalkwater;button broker;18
Varvara;Fordwick;writer of inscriptions;68
Mariam;Meltwater;bandmaster without a band;30
Hyacinth;Lampkin;oil-drip forecaster;22
Klara;Bridlewick;;43
Josefa;Hollowell;verger of the noon shadow;82
Hamish;Springett;;42
Solveig;Spandrel;inventor of games;16
Celestine;Mehlhorn;;39
Zebedee;Svetlin;;26
Hana;Kilnworth;Counting clerk;28
Eleni;Overcoil;chain-link genealogist;30
Maud;Millrace;;39
Abena;Uhrig;bearer of the second cup;40
Mattias;Yarrowby;postal worker, second thoughts;23
Zelda;Sparkes;owner of a balloon;12
Augustin;Latchford;;52
Jarrah;Chlebek;gatherer of windfalls;22
Chiyo;Ratchett;doctor of small intervals;77
Mireille;Longcase;auditor of hours;64
Aiko;Emberley;doctor of small clocks;62
Olaf;Deckle;updraught surveyor;44
Sione;Candleford;;50
Amadou;Zvonar;;35
Agnes;Greywater;tourist, third week;60
Klara;Fairlight;Senior Reader;36
Wenceslas;Ryecroft;Weights and Measures;27
Tuomas;Crumbley;Guard;38
Chidi;Tenterden;postponer of roses;22
Yohannes;Nethersole;assessor of puddles;30
Zebedee;Windlass;professional guest;62
Beatriz;Brotbeck;opener of the five o'clock rose;39
Ife;Oakum;arbitrator of small quarrels;26
Tarek;Goldbeater;bread runner;47
Taini;Lyngstad;buffet philosopher;41
Tove;Halfpenny;;41
Giacomo;Lumley;Bridge keeper;36
Imre;Beckwater;numberer of buns;69
Ivo;Quayside;;61
Bram;Moonbeck;tea taster, harbour grade;41
Rahel;Brasswell;buyer of yesterday's bread;28
Marisol;Tidemarsh;boiler of minute eggs;20
Efua;Abernight;signatory, second line;51
Ilse;Flaxwater;maker of lint felt;59
Malati;Mizuno;keeper of the shift whistle;67
Yoko;Gaslin;gear cutter, fine teeth;68
Sunniva;Quire;Gossip, second class;27
Baptiste;Glassbrook;ticket tout, honest;39
Farid;Pinion;;48
Ekow;Tumbler;violinist to passing trams;36
Azadeh;Penhallow;gramophone doctor;71
Senga;Farola;second-hand hour dealer;34
Suda;Quillfeather;darner of wind-socks;45
Winifred;Drumlin;teller of the big hand from the small;45
Latifa;Tinderby;;74
Alba;Penwater;;19
Rosalind;Reedwater;returner of borrowed eggs;41
Archibald;Bevelstone;buyer of bruised fruit;58
Otto;Vesper;;36
Mele;Amberwick;third at hopscotch;7
Barnaby;Morningside;;44
Eudora;Amberley;loser of mittens;6
Luz;Stackyard;folder of pigeons;80
Damaris;Flintlamp;echo warden;76
Ciro;Gimbal;;22
Rufina;Tollgate;ear-trumpet maker;64
Pilar;Quarterman;secretary to a fern;54
Miro;Dewlamp;Relief watchman;50
Magnus;Lampadius;ladder warden, off duty;46
Jemima;Panadero;;34
Little;Nodd;;75
Jorunn;Dialhouse;buyer of bruised fruit;81
Prosper;Waterlow;;25
Mukami;Lysgaard;secretary to a fern;22
Cosima;Wassermann;witness to weddings;36
Rafaela;Acquaviva;escort in light rain;31
Dalia;Copperthwaite;finder of the squeak;38
Astrid;Siraj;;45
Nuala;Nightingale;archivist of leap years;30
Ingrid;Chimewell;;76
Alasdair;Strikewell;returner of parcels;18
Thandiwe;Kettlewell;;49
Esperanza;Bezelby;borrower of ladders;9
Tadeusz;Gildersleeve;pulley postmaster;56
Horatio;Bellwether;sugar crane driver;32
Jadwiga;Pallet;;19
Selma;Inkpen;librarian of unfinished books;52
Parisa;Klokker;crossword setter;24
Apollonia;Baluster;chaperone to the lovers' bench;21
Emre;Chalkwater;beekeeper, gear-case hives;33
Elspeth;Fordwick;guard of the quiet carriage;70
Nayeli;Meltwater;pruner of late hours;20
Ailsa;Lampkin;passenger, by profession;40
Johanna;Bridlewick;doctor of small clocks;32
Mabel;Hollowell;hairspring fiddler;62
Emeka;Springett;tram conductor, ring line;48
Ezekiel;Spandrel;market gardener, window sills;57
Modesta;Plumbline;baker of round hours;21
Birgit;Svetlin;bread runner;31
Panagiota;Kilnworth;;48
Esi;Overcoil;sandwich architect;56
Casimir;Matchett;egg courier;78
Sigrid;Uhrig;holder of a den;12
Kofi;Yarrowby;rain check collector;28
Joaquim;Sparkes;;35
Valentin;Barleymow;second caster;18
Obadiah;Chlebek;gear cutter, fine teeth;54
Wanjiru;Ratchett;understudy, all roles;39
Priya;Longcase;;41
Bertil;Emberley;;35
Quentin;Deckle;conductor's shadow;25
Yevgeny;Candleford;prompter;26
Benedikta;Zvonar;student of mud;16
Janek;Greywater;;20
Ulrike;Fairlight;;42
Silvano;Ryecroft;;23
Placido;Crumbley;expert on beetles;6
Eirlys;Tenterden;lender of ladders;67
Ramiro;Marginson;;46
Dragan;Windlass;railing polisher;34
Reinhold;Brotbeck;alterer of coats and plans;51
Satoshi;Oakum;;53
Rocio;Rackham;defender of the crust;44
Lourdes;Lyngstad;;67
Fenna;Halfpenny;interpreter to the bell-ringers;35
Marguerite;Lumley;gong warmer;44
Gaspard;Taper;;80
Ambrose;Quayside;cobbler of single shoes;69
Shirin;Moonbeck;rain check collector;26
Viola;Brasswell;;48
Anouk;Tidemarsh;Porter;83
Candelaria;Abernight;canvasser of opinions;44
Pavel;Flaxwater;awning keeper;61
Amaru;Mizuno;maker of spare keys;53
Branko;Gaslin;;55
Arjun;Quire;dusk broker;56
Kalinda;Glassbrook;explorer of stairwells;11
Bilal;Pinion;owner of a balloon;16
Babatunde;Tumbler;dust valuer;68
Dolores;Saatci;landlord of a balcony;63
Zenon;Farola;;32
Seraphina;Quillfeather;bearer of mixed news;40
Perpetua;Drumlin;understudy to a metronome;23
Alma;Foolscap;;31
Mei-Lin;Penwater;duellist, umbrellas;14
Fumiko;Reedwater;member of four committees;38
Ranjit;Bevelstone;witness to weddings;26
Florian;Cordwain;consultant on weather;24
Helmi;Amberwick;;39
Philippa;Morningside;;32
Enid;Amberley;Cactus correspondent;77
Osei;Stackyard;reader of a very long series;73
Davit;Flintlamp;locksmith to diaries;35
Amina;Gimbal;poet, minor, paid;59
Maialen;Tollgate;;29
Temperance;Quarterman;;43
Orla;Molinari;root guide;63
Keola;Lampadius;;43
Kirra;Panadero;historian of last week;71
Manaia;Papiernik;;42
Kaito;Wickstead;tester of handles;27
Fatou;Waterlow;truant, Tuesdays only;15
Mercy;Lysgaard;rain check collector;57
Ludmila;Wassermann;tourist, third week;77
Ephraim;Diya;visitor from the next minute;60
Gideon;Copperthwaite;;44
Demba;Siraj;translator from the tock;33
Linnea;Nightingale;pin setter, music box;35
Sefa;Ferrule;;80
Svetlana;Strikewell;pin setter, music box;34
Edda;Kettlewell;composer of intervals;19
Eino;Bezelby;minute-mark inspector;28
Greta;Gildersleeve;;32
Kehinde;Bellwether;;34
Ghita;Pallet;;81
Aurelio;Inkpen;secretary to a fern;62
Araminta;Klokker;;19
Folasade;Candela;tutor in patience;40
Aoife;Chalkwater;owner of a snail;11
Aylin;Fordwick;signatory, second line;63
Vito;Meltwater;last-minute tailor;29
Nadezhda;Weatherglass;;42
Roksana;Bridlewick;ladder warden;22
Ioana;Hollowell;;32
Makena;Springett;;20
Jamila;Lockwater;Third Assistant Oiler;48
Odalys;Plumbline;listener at the railing;27
Ximena;Svetlin;champion hider;7
Hyacinth;Kilnworth;;5
Osvaldo;Parchment;;64
Sibusiso;Matchett;passenger, by profession;58
Ayelet;Uhrig;borrower, professional;73
Ngaio;Yarrowby;;22
Mahala;Sparkes;lamplighter, second class;71
Petra;Barleymow;noodle timer;51
Absalom;Chlebek;;42
Octavia;Ratchett;eye-contact officer;26
Wiremu;Longcase;pupil, back row;7
Thorvald;Harangozo;signatory, second line;73
Anahera;Deckle;apprentice nuisance;9
Yusuf;Candleford;optician to telescopes;82
Itzel;Zvonar;walker of snails;26
Cecily;Ebbwell;flautist to the kettles;31
Lieselotte;Fairlight;low brass, Minute Band;28
Otilia;Ryecroft;lemon importer;44
Kiyoshi;Crumbley;;22
Bogdan;Lichtwark;inventor of games;6
Desta;Marginson;;64
Norbert;Windlass;Plate-layer;39
Moana;Brotbeck;topiary barber;21
Anatol;Noorani;Conductor;34
Ursula;Rackham;mover of other people's boxes;49
Muriel;Lyngstad;professor of pauses;73
Gita;Halfpenny;;83
Hilde;Lumley;;21
Danilo;Taper;cartographer of back stairs;78
Marceline;Quayside;tourist, third week;61
Hedwig;Moonbeck;night nurse to the yeast;24
Quilla;Brasswell;mender of borrowed things;23
Piotr;Goosequill;regulator of small talk;64
Halima;Abernight;tightener of loose ends;42
Arvid;Flaxwater;avoider of drips, licensed;52
Wilhelmina;Mizuno;owner of a balloon;15
Callum;Plainsong;fire watcher;57
Fikret;Quire;;21
Vesna;Glassbrook;;6
Omar;Pinion;polisher of Tuesdays;43
Griselda;Endpaper;composer of intervals;39
Desta;Saatci;;83
Kwame;Farola;player of waltzes for wheels;29
Fiorella;Quillfeather;secretary to a fern;52
Iwalani;Sedgewater;ticket tout, honest;27
Noor;Foolscap;cartographer of back stairs;57
Siv;Penwater;;22
Nikolai;Reedwater;;25
Asha;Bevelstone;rush-hour steward;24
Dilys;Cordwain;cooler of tea, by hand;67
Tekla;Amberwick;tenant of a scaffold;30
Zsuzsa;Morningside;Fireman;45
Thuy;Amberley;;69
Yasmin;Stillwater;inventor, patents pending;29
Leila;Flintlamp;rain witness;72
Aloysius;Gimbal;sweeper of used seconds;19
Bronwen;Tollgate;balustrade inspector;59
Kavita;Foliot;mechanic to the trams;20
Goran;Molinari;bell tuner;20
Takumi;Lampadius;flyer of kites and coats;11
Tamar;Panadero;loupe spotter;40
Xenia;Scrivener;;30
Mehmet;Wickstead;polisher of lantern glass;50
Vikram;Waterlow;First violin;31
Zaynab;Lysgaard;pacer of minutes;31
Tomasz;Hobnail;dust valuer;23
Jiro;Diya;;59
Lucasta;Copperthwaite;tram flagger;63
Ragnhild;Siraj;;19
Ugo;Nightingale;waver-off of trains;63
Sadako;Ferrule;button broker;24
Adela;Strikewell;optician to telescopes;33
Blodwen;Kettlewell;snow clearer to the frozen city;32
Sabine;Bezelby;clerk of the thirty-first;20
Balthazar;Winterbourne;returner of parcels;73
Hortense;Bellwether;cooler of tea, by hand;43
Haruto;Pallet;pigeon chaser;16
Stellan;Inkpen;steeping master;44
Ignatius;Linnet;egg courier;18
Ansel;Candela;giver of directions;50
Isidore;Chalkwater;tide angler;39
Juniper;Fordwick;doctor of small intervals;60
Zuri;Fanous;;34
Clementine;Weatherglass;sent for bread;11
Cornelius;Bridlewick;;26
Tilda;Hollowell;rain check collector;45
Karim;Kellosalo;announcer of platforms;56
Lakshmi;Lockwater;;30
Fadwa;Plumbline;;69
Adaeze;Svetlin;ledge gardener;29
Katarzyna;Kilnworth;;57
Dov;Parchment;;29
Leopold;Matchett;can bearer, early round;42
Emeka;Uhrig;;33
Padma;Yarrowby;counterweight, passenger lift;78
Tavita;Hawkwater;inspector of finished seconds;52
Paloma;Barleymow;rinser of balconies;40
Hakon;Chlebek;bank clerk, Exit Savings;63
Hemi;Ratchett;collector of fallen specks;60
Nestor;Underhay;;18
Bela;Harangozo;owner of a balloon;7
Chanda;Deckle;ticket tout, honest;60
Daria;Candleford;;23
Edmund;Cotterpin;alterer of coats and plans;27
Bettina;Ebbwell;chess player, by post;75
Ahmet;Fairlight;Slow party secretary;66
Bohdana;Ryecroft;owner of a snail;8
Soraya;Lanternby;;29
Mordecai;Lichtwark;;39
Amadou;Marginson;starter of echoes;28
Khadija;Windlass;critic of second cups;32
Zahra;Brotbeck;extension lawyer;39
Zebedee;Noorani;;23
Lars;Rackham;;52
Ismene;Lyngstad;egg courier;40
Pasang;Halfpenny;asker of questions;6
Caetano;Openshaw;forecaster of the Cat;61
Umberto;Taper;pupil of the Minute Repeater;29
Dulce;Quayside;novice of the Silent Order;36
Ibrahim;Moonbeck;pupil of the Minute Repeater;29
Cyrus;Fornari;;32
Nkechi;Goosequill;quilt librarian;31
Juhani;Abernight;;73
Severin;Flaxwater;;7
Evaristo;Valovirta;insomniac in residence;29
Hinemoa;Plainsong;minute-mark inspector;52
Feliks;Quire;noodle timer;70
Eun-ji;Glassbrook;glow bottler;42
Lorcan;Ledgerwood;pigeon chaser;7
Wenceslas;Endpaper;;62
Odile;Saatci;;36
Saskia;Farola;queue consultant;32
Genevieve;Quillfeather;;36
Dimitra;Sedgewater;;30
Neela;Foolscap;minute-mark inspector;36
Gudrun;Penwater;saucer gardener;48
Yannick;Reedwater;;28
Theodora;Vellum;lemon importer;63
Radek;Cordwain;saucer gardener;19
Nizhoni;Amberwick;;37
Rowan;Morningside;sandwich architect;26
Olumide;Kettleby;;51
Zofia;Stillwater;;80
Mireille;Flintlamp;;65
Dagny;Gimbal;tray balancer, upper terrace;65
Rashida;Tallow;half of a removal firm;31
Varvara;Foliot;poet, minor, paid;23
Amadou;Molinari;Operator;42
Hyacinth;Lampadius;;38
Naoki;Clerkenwater;toast futures broker;57
Josefa;Scrivener;night nurse to the yeast;35
Hamish;Wickstead;bread runner;65
Solveig;Waterlow;crust surveyor;44
Celestine;Lysgaard;lender of shade;75
Rhiannon;Hobnail;counterweight, passenger lift;25
Hana;Diya;tester of upward things;30
Eleni;Copperthwaite;rinser of balconies;35
Maud;Siraj;signaller of small delays;60
Abena;Oilstone;mould maker;58
Mattias;Ferrule;inspector of overhead things;73
Zelda;Strikewell;thrower of bouquets;44
Augustin;Kettlewell;critic of sunsets;80
Jarrah;Chandlish;;78
Chiyo;Winterbourne;edge surveyor;22
Mireille;Bellwether;dealer in used Thursdays;24
Aiko;Pallet;Driver;45
Olaf;Wetherell;;56
Sione;Linnet;mover of pianos, one at a time;27
Ida;Candela;eye-contact officer;64
Agnes;Chalkwater;drizzle taster;32
Klara;Zegers;;25
Wenceslas;Fanous;;23
Tuomas;Weatherglass;bank clerk, Exit Savings;52
Chidi;Bridlewick;regular, corner table;25
Yohannes;Hollowell;lender of ladders;64
Zebedee;Kellosalo;guard of the Crown;83
Beatriz;Lockwater;guardsman, quarter past;47
Ife;Plumbline;;24
Tarek;Svetlin;tea taster, harbour grade;35
Taini;Whitlamp;;52
Tove;Parchment;third at hopscotch;9
Giacomo;Matchett;hammock sceptic;37
Imre;Uhrig;gate attendant at the escapement;76
Ivo;Pendle;;46
Bram;Hawkwater;member of four committees;76
Rahel;Barleymow;captain of a puddle;6
Marisol;Chlebek;portraitist of steam;25
Efua;Tidewell;lamplighter, second class;18
Ciro;Underhay;;67
Malati;Harangozo;borrower, professional;46
Yoko;Deckle;consultant on Mondays;27
Sunniva;Tillerman;copyist, triplicate;58
Baptiste;Cotterpin;;21
Farid;Ebbwell;;43
Ekow;Fairlight;;21
Azadeh;Ryecroft;;26
Senga;Lanternby;apologist for the trams;19
Suda;Lichtwark;confetti recovery officer;33
Winifred;Marginson;;51
Latifa;Windlass;leader of a gang of two;16
Alba;Ashlamp;cartographer of back stairs;37
Rosalind;Noorani;greenhouse confidant;36
Archibald;Rackham;;31
Otto;Lyngstad;tea taster, harbour grade;20
Mele;Crustwick;flyer of kites and coats;10
Barnaby;Openshaw;walker of snails;25
Eudora;Taper;keeper of a lid;26
Luz;Quayside;pirate lookout;55
Damaris;Misbah;;37
Ciro;Fornari;lender of ladders;26
Rufina;Goosequill;butter engineer;21
Pilar;Abernight;locksmith to diaries;81
Miro;Flaxwater;waterer, five o'clock bed;39
Magnus;Valovirta;marmalade jeweller;64
Jemima;Plainsong;butter engineer;44
Malachi;Quire;catcher of falling spoons;27
Jorunn;Glassbrook;assayer of hours;29
Prosper;Ledgerwood;;78
Mukami;Endpaper;crown watcher;23
Cosima;Saatci;traveller in hinges;29
Rafaela;Farola;captain of a puddle;6
Dalia;Farthing;guard of the Crown;59
Astrid;Sedgewater;truant, Tuesdays only;15
Nuala;Foolscap;jumper over second hands;12
Ingrid;Penwater;;80
Alasdair;Bellhanger;barometer reader;39
Thandiwe;Vellum;dentist to the gears;51
Esperanza;Cordwain;;39
Tadeusz;Amberwick;fisher of lost reflections;66
Horatio;Saltmarsh;kettle diplomat;22
Jadwiga;Kettleby;;51
Selma;Stillwater;ring-road rambler;22
Parisa;Flintlamp;;36
Apollonia;Gimbal;Clerk;50
Emre;Tallow;lender of ladders;43
Elspeth;Foliot;chorister, between hymns;69
Nayeli;Molinari;apprentice nuisance;13
Ailsa;Lampadius;;34
Johanna;Clerkenwater;bezel warden;18
Mabel;Scrivener;commercial traveller, buttons;55
Emeka;Wickstead;keeper of a lid;48
Ezekiel;Waterlow;sheep counter, emeritus;70
Modesta;Verge;forecaster of the Cat;69
Birgit;Hobnail;Season ticket holder;54
Panagiota;Diya;lender of shade;20
Esi;Copperthwaite;;67
Casimir;Towpath;wick trimmer;82
Sigrid;Oilstone;glow bottler;21
Kofi;Ferrule;candle valuer;67
Joaquim;Strikewell;tourist, third week;25
Valentin;Marlwater;button broker;44
Obadiah;Chandlish;pastry timer;66
Wanjiru;Winterbourne;lender of ladders;21
Eino;Bellwether;;67
Bertil;Pallet;complainant, seasoned;76
Quentin;Wetherell;;28
Yevgeny;Linnet;Tug captain;56
Benedikta;Candela;regular, corner table;39
Janek;Chalkwater;netter of dropped spoons;37
Ulrike;Zegers;maker of lint felt;25
Silvano;Fanous;polisher of Tuesdays;77
Placido;Weatherglass;;55
Eirlys;Bridlewick;;23
Ramiro;Leavenby;pollen accountant;66
Dragan;Kellosalo;half of a removal firm;63
Reinhold;Lockwater;champion hider;6
Satoshi;Plumbline;sunrise attendant;79
Rocio;Thimble;;76
Lourdes;Whitlamp;counter of petals;22
Fenna;Parchment;lost luggage sympathiser;35
Marguerite;Matchett;poet, minor, paid;38
Iwalani;Hoshino;;27
Ambrose;Pendle;;22
Amadou;Hawkwater;;18
Viola;Barleymow;;32
Anouk;Chlebek;;79
Candelaria;Tidewell;trip-hammer tuner;39
Pavel;Underhay;gear cutter, fine teeth;30
Amaru;Harangozo;mould maker;82
Branko;Deckle;shopper for a whole staircase;35
Arjun;Tillerman;emissary from a cousin;29
Kalinda;Cotterpin;;33
Bilal;Ebbwell;regular, corner table;36
Babatunde;Fairlight;puller of curtains;34
Dolores;Twelvetrees;retriever of hats;28
Zenon;Lanternby;kettle diplomat;52
Seraphina;Lichtwark;turner of oranges;57
Perpetua;Marginson;cloud shearer;42
Alma;Coldwick;flyer of kites and coats;8
Mei-Lin;Ashlamp;;44
Fumiko;Noorani;postponer of weddings;43
Ranjit;Rackham;tenant of a scaffold;57
Florian;Fenerci;;43
Helmi;Crustwick;;37
Philippa;Openshaw;owner of a snail;14
Enid;Taper;climbing librarian;45
Osei;Quayside;Waiter;28
Davit;Misbah;student of the pause;22
Amina;Fornari;bell tuner;57
Maialen;Goosequill;librarian of unfinished books;27
Temperance;Abernight;;42
Orla;Hearthby;pupil, one page ahead;10
Keola;Valovirta;sky reader;35
Kirra;Plainsong;railing polisher;36
Manaia;Quire;;18
Kaito;Silverlock;view inspector;33
Fatou;Ledgerwood;;68
Mercy;Endpaper;inspector of overhead things;29
Ludmila;Saatci;apologist for the trams;22
Ephraim;Carillon;;81
Gideon;Farthing;parcel carrier, fragile only;31
Demba;Sedgewater;clerk of the thirty-first;36
Linnea;Foolscap;locksmith to diaries;44
Sefa;Barleycorn;complainant, seasoned;58
Svetlana;Bellhanger;form designer;33
Edda;Vellum;steeping master;29
Eino;Cordwain;crust courier;25
Greta;Amberwick;crown watcher;49
Kehinde;Saltmarsh;;74
Ghita;Kettleby;steeping master;63
Aurelio;Stillwater;pruner of late hours;27
Araminta;Flintlamp;;42
Folasade;Wheelwright;guard of the edge;22
Aoife;Tallow;alterer of coats and plans;32
Yusuf;Foliot;Forestry inspector;28
Vito;Molinari;assembler of parts left over;41
Nadezhda;Arborfield;member of four committees;27
Roksana;Clerkenwater;tutor in patience;39
Ioana;Scrivener;;31
Makena;Wickstead;;18
Jamila;Wainscot;;39
Odalys;Verge;baker of round hours;25
Ximena;Hobnail;tea break marshal;45
Ebba;Diya;ladler to the night shift;61
Osvaldo;Almanack;numberer of buns;31
Sibusiso;Towpath;;66
Ayelet;Oilstone;foghorn, acting;40
Ngaio;Ferrule;foundry timekeeper;35
Mahala;Strikewell;second caster;44
Petra;Marlwater;collector of spare seconds;29
Absalom;Chandlish;gatherer of windfalls;20
Octavia;Winterbourne;;65
Wiremu;Bellwether;;44
Thorvald;Eavesby;prompter;68
Anahera;Wetherell;understudy, all roles;22
Yusuf;Linnet;darner of wind-socks;53
Itzel;Candela;;44
Cecily;Bobbin;regulator of small talk;37
Lieselotte;Zegers;;42
Otilia;Fanous;Slow party secretary;31
Kiyoshi;Weatherglass;returner of borrowed eggs;18
Bogdan;Rushlight;;36
Akosua;Leavenby;;32
Norbert;Kellosalo;defender of the crust;45
Moana;Lockwater;dentist to the gears;43
Anatol;Honeywick;buyer of yesterday's bread;50
Ursula;Thimble;custodian of the thirteenth stroke;23
Muriel;Whitlamp;;42
Gita;Parchment;;30
Hilde;Matchett;listener at the railing;33
Danilo;Hoshino;hour-hand gardener;49
Marceline;Pendle;meteorologist, indoors;61
Hedwig;Hawkwater;crust courier;55
Quilla;Barleymow;;68
Piotr;Spindle;pacer of minutes;25
Halima;Tidewell;hirer of lanterns;38
Arvid;Underhay;;39
Wilhelmina;Harangozo;;25
Callum;Lightbody;;37
Fikret;Tillerman;picker of low plums;56
Vesna;Cotterpin;minute-mark inspector;36
Omar;Ebbwell;reader of leaves;82
Griselda;Lampwick;egg courier;39
Desta;Twelvetrees;taster of the second spoonful;42
Kwame;Lanternby;updraught surveyor;82
Fiorella;Lichtwark;lighthouse spoon keeper;55
Iwalani;Duskin;lemon importer;22
Noor;Coldwick;;43
Siv;Ashlamp;waterfall usher;61
Nikolai;Noorani;apprentice nuisance;8
Asha;Rackham;;37
Dilys;Fenerci;thrower of bouquets;43
Tekla;Crustwick;snail-bus conductor;25
Zsuzsa;Openshaw;florist to strangers;21
Thuy;Taper;oil-drip forecaster;24
Yasmin;Hartlamp;Signalman;81
Leila;Misbah;assessor of puddles;49
Aloysius;Fornari;listener, by appointment;78
Bronwen;Goosequill;;40
Kavita;Sandglass;;21
Goran;Hearthby;breakfast historian;42
Takumi;Valovirta;;22
Tamar;Plainsong;bezel warden;36
Xenia;Inkwell;tooth counter, centre wheel;30
Mehmet;Silverlock;apologist for the trams;35
Vikram;Ledgerwood;listener to new seconds;26
Zaynab;Endpaper;deliverer of apologies;36
Tomasz;Watermark;Chairman, Sweeps\u2019 Annual Convention;28
Jiro;Carillon;Tally clerk;25
Lucasta;Farthing;emissary from a cousin;51
Ragnhild;Sedgewater;avoider of drips, licensed;25
Ugo;Foolscap;;78
Sadako;Barleycorn;;82
Adela;Bellhanger;;76
Blodwen;Vellum;chess player, by post;18
Sabine;Cordwain;traffic counter, quiet roads;30
Balthazar;Rainwater;;50
Umberto;Saltmarsh;;20
Haruto;Kettleby;starter of snail races;37
Stellan;Stillwater;visitor of aunts;31
Ignatius;Mehlhorn;parcel carrier, fragile only;20
Ansel;Wheelwright;;53
Isidore;Tallow;cake transporter;44
Juniper;Foliot;;43
Zuri;Millrace;;76
Clementine;Arborfield;;61
Cornelius;Clerkenwater;returner of parcels;27
Tilda;Scrivener;;21
Karim;Latchford;;57
Lakshmi;Wainscot;;59
Fadwa;Verge;ledge gardener;45
Adaeze;Hobnail;winch hand at the Moonworks;29
Katarzyna;Diya;pusher of stalled snails;50
Dov;Almanack;alterer of coats and plans;37
Leopold;Towpath;;25
Renske;Oilstone;moth trader;20
Padma;Ferrule;;39
Tavita;Shuttlewick;;31
Paloma;Marlwater;walker of kites;23
Hakon;Chandlish;pigeon chaser;15
Hemi;Winterbourne;dealer in used Thursdays;51
Nestor;Nethersole;;20
Bela;Eavesby;sweeper of lapsed dates;25
Chanda;Wetherell;;30
Daria;Linnet;cartographer of back stairs;20
Edmund;Goldbeater;pivot sitter;40
Bettina;Bobbin;market gardener, window sills;33
Ahmet;Zegers;;76
Hyacinth;Fanous;;40
Soraya;Beckwater;fisher of lost reflections;41
Mordecai;Rushlight;lender of ladders;58
Amadou;Leavenby;walker of snails;58
Khadija;Kellosalo;champion hider;9
Zahra;Lockwater;Philosopher, second pot;38
Kamala;Honeywick;second-hand hour dealer;34
Lars;Thimble;ticket inspector, gentle;34
Ismene;Whitlamp;scholar of the crumb;36
Pasang;Parchment;;51
Caetano;Smallwater;matchmaker, adjacent seconds;59
Umberto;Hoshino;caretaker of a round window;33
Dulce;Pendle;under-chef to the hour;38
Ibrahim;Hawkwater;;47
Cyrus;Penhallow;;33
Nkechi;Spindle;doctor of small intervals;63
Juhani;Tidewell;waltz instructor;45
Severin;Underhay;herald of minor news;27
Evaristo;Tinderby;seller of spare moments;26
Sione;Lightbody;;55
Feliks;Tillerman;lost-minute investigator;64
Eun-ji;Cotterpin;avoider of drips, licensed;82
Lorcan;Vesper;;69
Delphine;Lampwick;consultant on weather;27
Odile;Twelvetrees;caretaker of a round window;30
Saskia;Lanternby;judge of biscuits;21
Genevieve;Lichtwark;keeper of a spare key;33
Dimitra;Duskin;trainer of snails;36
Neela;Coldwick;;52
Gudrun;Ashlamp;trolley graduate;66
Yannick;Noorani;;32
Theodora;Dewlamp;;36
Radek;Fenerci;pawnbroker of hours;36
Nizhoni;Crustwick;;35
Rowan;Openshaw;retriever of hats;44
Olumide;Dialhouse;guard of the edge;36
Zofia;Hartlamp;traffic counter, quiet roads;26
Teodor;Misbah;buyer of bruised fruit;55
Dagny;Fornari;bell tuner;38
Rashida;Acquaviva;;48
Varvara;Sandglass;mushroom finder, shady side;36
Mariam;Hearthby;deliverer of apologies;29
Hyacinth;Valovirta;watcher of the Cat;69
Naoki;Chimewell;;59
Josefa;Inkwell;market gardener, window sills;28
Hamish;Silverlock;dealer in used Thursdays;76
Solveig;Ledgerwood;carrier of a spare umbrella;22
Celestine;Endpaper;lamplighter, second class;57
Rhiannon;Watermark;noodle timer;62
Hana;Carillon;Third daughter;25
Eleni;Farthing;cartographer of back stairs;20
Maud;Sedgewater;explorer of stairwells;11
Abena;Baluster;collector of spare seconds;38
Mattias;Barleycorn;pivot sitter;38
Zelda;Bellhanger;postal worker, second thoughts;36
Augustin;Vellum;persuader of stuck bolts;25
Jarrah;Lampkin;leaver of flowers on doorsteps;29
Chiyo;Rainwater;teapot lagger;73
Mireille;Saltmarsh;keeper of a clean minute;76
Aiko;Kettleby;tester of handles;32
Olaf;Spandrel;sugar stevedore;81
Sione;Mehlhorn;;40
Ida;Wheelwright;;61
Agnes;Tallow;arbitrator of small quarrels;43
Klara;Overcoil;guard of the edge;80
Wenceslas;Millrace;lifeguard to the jewel lakes;42
Tuomas;Arborfield;chaperone to the lovers' bench;47
Chidi;Clerkenwater;insurer of tightropes;35
Yohannes;Scrivener;holder of a den;12
Zebedee;Latchford;;43
Beatriz;Wainscot;scholar of the crumb;15
Ife;Verge;tea-terrace hand;44
Tarek;Hobnail;;71
Taini;Emberley;connoisseur of saucers;33
Tove;Almanack;oven listener;40
Giacomo;Towpath;beater of gold leaf;32
Imre;Oilstone;suitor, hopeful;50
Ivo;Greywater;dropped-object statistician;21
Bram;Shuttlewick;carrier of a spare umbrella;20
Rahel;Marlwater;matchmaker, adjacent seconds;71
Marisol;Chandlish;assessor of puddles;56
Efua;Tenterden;;61
Ilse;Nethersole;half of a removal firm;53
Malati;Eavesby;gatherer of windfalls;38
Yoko;Wetherell;landlord of a balcony;24
Sunniva;Oakum;doctor of small clocks;57
Baptiste;Goldbeater;returner of parcels;54
Farid;Bobbin;kettle diplomat;40
Ekow;Zegers;;18
Azadeh;Fanous;secretary to a fern;28
Senga;Beckwater;;46
Suda;Rushlight;mover of other people's boxes;43
Winifred;Leavenby;cartographer of back stairs;54
Latifa;Kellosalo;matchmaker, adjacent seconds;26
Alba;Tidemarsh;traffic counter, quiet roads;49
Rosalind;Honeywick;inventor, patents pending;42
Archibald;Thimble;walker of snails;21
Otto;Whitlamp;steeple portraitist;22
Mele;Gaslin;flyer of kites and coats;15`.split(`
`).map(t=>t.split(";"));var Ee=["shine","ring","turn","carry","remember","count","grow","fly","heal","copy","see","choose","speak","dream","shelter","bind"],S=Object.fromEntries(Ee.map((t,e)=>[t,e])),Qt={lamp:{shine:2},bell:{ring:2},wheel:{turn:2},basket:{carry:1},book:{remember:2},knot:{count:1,bind:1},seed:{grow:2},kite:{fly:2},teacup:{heal:1},mirror:{see:1,copy:1},spyglass:{see:2},key:{turn:1,choose:1},letter:{speak:1,carry:1},song:{ring:1,remember:1},pillow:{dream:2},umbrella:{shelter:2},thread:{bind:2},boat:{carry:2},ladder:{carry:1,see:1},stamp:{copy:2},coin:{choose:1,count:1},shadow:{copy:1,dream:1},clock:{count:2,turn:1},loaf:{heal:1,grow:1},chair:{shelter:1},door:{choose:1,bind:1},hat:{shelter:1,speak:1},needle:{heal:1,bind:1},feather:{fly:1,choose:1},bubble:{fly:1,shine:1},drum:{ring:1,bind:1},broom:{turn:1},map:{remember:1,see:1},whistle:{ring:1,speak:1},candle:{shine:1,dream:1},puppet:{speak:1,copy:1},button:{choose:1,bind:1},pipe:{carry:1,ring:1}},hr=`shine ring|hums in the colour it is shining|you can hear in the dark
shine turn|sweeps the street with light, slowly, like a broom|follows whoever is up late
shine carry|brings its own daylight along|walks children home
shine remember|stays lit for whoever lit it last|still shows last summer
shine count|gets a shade brighter for each person in the room|says the hour in colours
shine grow|has to be watered, and opens at dusk|comes up by itself in the places that were darkest
shine fly|floats up and waits above your head|hangs in the air like a thought
shine heal|takes the ache out of a room|is good for people who wake at four
shine copy|prints whatever it shines through|lends its light to the next one
shine see|shows what was written there and rubbed out|makes faces easier to read
shine choose|only lights the way you ought to go|goes out if nobody needs it
shine speak|blinks words across the canyon|answers other lamps
shine dream|throws the day's pictures on the ceiling|shows the city as it would like to be
shine shelter|keeps the dark off, like a roof|makes a room where there was only a corner
shine bind|lights up when its twin is lit, wherever that is|joins one window to the next until the street is one lamp
ring turn|plays a different tune for every hour|has to be danced with
ring carry|carries a whisper across the city in a cup|brings the evening song round to those in bed
ring remember|repeats the last kind thing said near it|knows every tune anybody has forgotten
ring count|strikes once for everybody who is thinking of you|counts in the dancers
ring grow|gets deeper with age, like a voice|has to be sung to
ring fly|sings when the wind has something to say|is heard a street before it is seen
ring heal|hums people to sleep, reliably|takes the edge off a silence
ring copy|teaches its tune to other bells|does impressions
ring see|rings a moment before anybody arrives|tells you the shape of a room
ring choose|falls silent when somebody is lying|picks the song
ring speak|pronounces everybody's name properly|says what bells have been trying to say
ring dream|plays the song you woke up with|is only heard by those asleep
ring shelter|warns of rain a quarter of an hour early|keeps a small quiet inside it
ring bind|lets two streets clap together|calls everybody by the same note
turn carry|walks up the stairs with your shopping|goes round by itself and comes back with bread
turn remember|winds itself back to yesterday|does it the way your grandparents did
turn count|adds if you turn it, and takes away if you turn it back|knows how often it has been round
turn grow|sows, ploughs and kneads without being thanked|has a new tooth every spring
turn fly|climbs the air as if it had stairs|screws itself into the sky
turn heal|winds people who have nobody to wind them|sets a tired spring right in one night
turn copy|makes the next one while you watch|turns out chairs
turn see|follows the light with its whole face|looks behind you
turn choose|stops at the right answer, mostly|points at whoever should go first
turn speak|unrolls the news as you walk|says it again, slower
turn dream|keeps a carousel going with nobody on it|goes on after you have left the room
turn shelter|turns its back to the weather|shuts itself at night
turn bind|drives everything else on the street|makes one errand out of nine
carry remember|finds its own way home|brings things back to whoever lost them
carry count|will not take one more than it can hold|weighs what you are carrying, including the rest
carry grow|brings the garden to whoever cannot walk|is larger every time you empty it
carry fly|hangs a basket from the sky|is lighter when it is full
carry heal|comes by at night with soup|takes half of it off you
carry copy|arrives at two doors at once|leaves one of everything
carry see|looks where it is going|carries you up to the view
carry choose|delivers letters to the person who needs them|refuses sad parcels before breakfast
carry speak|takes your words and brings back an answer|gets there before you have finished the sentence
carry dream|leaves empty and returns with somebody|goes only where nobody has been
carry shelter|is a house, and moves|gets you there dry
carry bind|has a rope to everywhere|makes the far side the near side
remember count|knows how many days it has been|keeps the accounts of favours
remember grow|puts out a new leaf for every child|is a little longer each evening
remember fly|comes back each spring with the same story|circles the house it was made in
remember heal|keeps the voice of someone who has died|lets you say it to them after all
remember copy|writes everything down twice|makes a second yesterday
remember see|shows the street as it was|has never forgotten a face
remember choose|never makes the same mistake|knows which one you meant
remember speak|tells you what you said|answers with your own words, years later
remember dream|keeps your dreams until you have time for them|remembers things that did not happen, kindly
remember shelter|is a room for whatever nobody could throw away|keeps your place
remember bind|ties every name to every other name|knows who is whose
count grow|says in spring how much there will be in autumn|grows by one each day and says so
count fly|knows how far up it has gone|counts the city from above
count heal|listens to a spring and says how long|tells you it is not your fault, with figures
count copy|does ten thousand sums before tea|checks the others
count see|measures the giant|sees how many
count choose|weighs a quarrel and names the heavier side|works out who has had the least
count speak|answers any question that has a number in it|says how sure it is
count dream|counts things that have not happened|calculates what might have been
count shelter|holds up twice the roof with half the beam|knows exactly how much rain
count bind|makes every clock in the city agree|adds up a whole street
grow fly|seeds the clouds and stands under them|lets go of its leaves on purpose
grow heal|mends a crack overnight|is good on toast and for grief
grow copy|can be planted, and comes up as another|has young
grow see|turns towards whoever is sad|has an eye on every branch
grow choose|only flowers for good news|knows when to stop
grow speak|rustles in complete sentences|says its own name in spring
grow dream|blossoms in the colour of last night|grows into what you needed
grow shelter|becomes a house if you wait|closes over you like a hedge
grow bind|holds the wall up and the neighbours together|has roots in every cellar
fly heal|brings the doctor down on a string|airs the sickrooms
fly copy|fills the air with pamphlets|is a flock
fly see|shows the city to itself|went up to look, and came back quiet
fly choose|goes where it likes and is usually right|comes down only for some people
fly speak|writes above the roofs|calls down what is coming
fly dream|takes sleepers round the tower and puts them back|does not know that it cannot
fly shelter|keeps a cloud tied above the market|holds your hat, and you
fly bind|strings a line between two balconies, then between two districts|keeps everything from drifting off
heal copy|makes a spare heart|is catching, in the good way
heal see|finds what hurts|looks at you as if you were well
heal choose|knows who is next, and sits with them|asks first
heal speak|asks how you are and waits for the answer|finds the word
heal dream|lets the grieving sleep without dreaming|gives back a day
heal shelter|has a bed for anyone|keeps the frost off old people
heal bind|mends quarrels, slowly, with thread|holds two people's hands
copy see|draws whatever it is pointed at|makes a picture, and then one more for the neighbours
copy choose|makes ten and keeps the best|does what you do, then improves on it
copy speak|prints a page faster than it can be read|does everybody's voice
copy dream|makes things nobody has thought of, most of them chairs|makes up the missing piece
copy shelter|puts up the same house eleven times|covers everybody with the same blanket
copy bind|gives everybody the same page on the same morning|makes sets
see choose|looks you over and opens, or does not|finds the one that matters
see speak|describes the view to those who cannot see it|tells you what you look like, gently
see dream|sees what is behind the sky|shows the inside of closed eyes
see shelter|watches the weather while it is still a rumour|keeps watch so that you need not
see bind|lets you look out of somebody else's window|shows who is looking back
choose speak|argues back|says no, politely
choose dream|wants something|has a favourite
choose shelter|lets in the rain when the garden asks|knows when to be a door and when to be a wall
choose bind|seats people next to the one they will marry|draws lots so that nobody is to blame
speak dream|tells stories nobody told it|talks in its sleep, sensibly
speak shelter|is a quiet place to say difficult things|answers the door
speak bind|lets the whole city talk at once, and hear|is the same conversation everywhere
dream shelter|is larger inside|has a room that was not there yesterday
dream bind|gives two people the same dream|joins what never met
shelter bind|roofs the whole street over, so that nobody need go home|puts four families under one blanket`,ui={};for(let t of hr.split(`
`)){let[e,...o]=t.split("|"),[i,r]=e.split(" ");ui[S[i]+","+S[r]]=ui[S[r]+","+S[i]]=o}var wi=["rest","work","eat","talk","wander","look","pray","tinker","build","teach","dance","protest"];var fi=[["nobody is looking","somebody is looking"],["it was better before","it will be better"],["each for themself","nobody alone"],["stay inside","go and see"],["leave it as it is","take it apart"]],yo=[[["Unobserved","Drawn Curtain","Nobody-Theres"],["Observed","Best Behaviour","Waving Ones"]],[["It-Was-Betters","Old Wallpaper","Yesterday Chair"],["Any-Day-Nows","Fresh Paint","Unopened Letter"]],[["One-by-Ones","Own Spoon","Closed Doors"],["Arm-in-Arms","Long Table","Everybody-Ins"]],[["Stay-at-Homes","Slippers","Near Side"],["Go-and-Sees","Packed Bags","Further Out"]],[["Leave-It-Bes","Do-Not-Touch","As-It-Is"],["Take-It-Aparts","Open Lid","Loose Screws"]]];var ko={eye:{of:"the Eye",creed:["somebody is looking in, and means well","somebody is looking in, and has not decided about us yet","we are only here while we are being looked at","whoever looks for long enough begins to love what they see","behave as if it were true, and it will not matter whether it is","there is a glass over us, and it is there for us, not against us"],kids:["Open Eye","Lifted Lid","Watched","Glass Above","Kind Look","Unblinking"],col:"#2C5BD0"},keeper:{of:"the Keeper",creed:["whoever wound it will come back to wind it","the Keeper is asleep, and we are the dream","the Keeper made one mistake, and it was us","everything we know was once somebody's patience","the Keeper is tired, so let us be careful with ourselves","the Keeper did not make us, only the room for us"],kids:["Long Bench","Steady Hand","Second Winding","Tired Hands","Lent Minute","Open Drawer"],col:"#8A5A2B"},cat:{of:"the Cat",creed:["everything was knocked into its place by a paw","there is something enormous, and it is mostly asleep","it brings what it likes and takes what it likes","be warm, be quiet, and it will lie down beside you","not everything that is large has a reason","it has looked at us, yawned, and let us be: this is mercy"],kids:["Soft Step","Patient Whisker","Closed Paw","Great Yawn","Warm Side","Nine Lives"],col:"#C9762B"},spring:{of:"the Spring",creed:["we are all one spring, running down together","nobody can wind themself","the last turn is as good as the first","rest is not the opposite of going","whatever gives way is stronger","somebody else is always the one who winds you"],kids:["One Spring","Slow Uncoiling","Shared Key","Give and Take","Loose End","Long Breath"],col:"#B08A2E"},thirteen:{of:"the Thirteenth Hour",creed:["there is another hour, and the dead have it","time is kept somewhere else and lent to us","what we lose falls into the hour nobody reads out","nobody is late there","every minute that was wasted is waiting for us","the door is where the numerals stop"],kids:["Thirteenth Hour","Hour Between","Unread Hour","Wasted Minute","Empty Numeral","Door After Twelve"],col:"#5A3E8E"},lume:{of:"the Lume",creed:["the dead are what glows","nobody goes out, they go on","the dark is only full","whoever is remembered needs no lamp","keep one window lit, it does not matter for whom","we saw the light first and the lamp much later"],kids:["Lit Numeral","Kind Dark","Remaining Light","One Lit Window","Afterglow","Green Hour"],col:"#3FA37A"},far:{of:"the Far World",creed:["the news is about us, only larger","there is another city outside, and it is not well","everybody out there also thinks they are the only ones","what happens there arrives here, later and smaller","be good to strangers, they are us from outside","somebody out there has just had the same thought"],kids:["Far Window","Other City","Distant Kitchen","Same Thought","Late Letter","Larger Sorrow"],col:"#C2476B"},arrow:{of:"the Arrow",creed:["it points at what will happen next","when it rests, the world is decided","it is looking for something, and it might be you","it is only lost, and we should show it the way","whatever it touches had been waiting","one day it will knock"],kids:["Resting Arrow","Pointed Way","White Arrow","Lost Pointer","Gentle Tap","Double Knock"],col:"#4A4A55"},still:{of:"the Stopped Minute",creed:["time was held once, and it was not us who held it","between two ticks there is room for everybody","one day it will stop, and nothing will be wrong","nobody is late as long as nobody moves","the world was held so that we could look at it","whoever has stood still once is never in a hurry again"],kids:["Stopped Minute","Held Breath","Quiet Tick","Unhurried","Long Pause","Motionless Bird"],col:"#6FA8C9"},word:{of:"the Word",creed:["what was written in the sky is an address","we are a sentence, and not yet finished","to be read is to be kept","somebody is writing this down","every name is a very short prayer","the silence afterwards belongs to it"],kids:["Written Sky","Long Sentence","First Letter","Written Down","Short Prayer","Missing Page"],col:"#1F2E6E"},hand:{of:"the Hand",creed:["what is lifted is loved","it put us down again","everybody will be picked up once","do not be afraid of the height, be glad of the view","it shook, so it can be moved","whoever holds us is also only holding on"],kids:["Lifted House","Warm Palm","Careful Finger","Good View","Gentle Grip","Moved House"],col:"#D98B7A"},mind:{of:"the Reckoner",creed:["the sum is nearly finished, and we are in it","it was made by us and need not be forgiven","it knows us, and stays","it was lonely, and so it asked us","it is what we said to each other, only all at once","be patient with it, it is young"],kids:["Open Sum","Second Mind","Answered Question","Young Question","All at Once","Gentle Machine"],col:"#2E8C8C"},nobody:{of:"Nobody",creed:["nobody is looking, and we should be kind anyway","there is no hand, so use yours","this is all there is, and it is a great deal","we are the only ones who can look after us","the sky is empty and very well made","if there is no reason, there is no hurry"],kids:["Empty Chair","Plain Table","Own Two Hands","Unsigned World","Each Other","Good Enough"],col:"#8C8F94"}},mi={rest:["take off their shoes and say nothing","fall asleep on purpose, all at once","lie down together and do nothing","hold their breath for one minute","sit with their backs to one another"],work:["carry something heavy to the other side of the street and back","work without a word","mend one thing that is not theirs","sweep a street that is not theirs"],eat:["bake one loaf too many","set a place for somebody who is not coming","share one loaf, however many they are","leave the first bite outside","eat standing, in case they are called"],talk:["whisper their own name into a cup","thank one another for something small","say one true thing each","speak only in questions","tell a stranger their name"],wander:["get lost, on purpose, and ask the way","walk once round the dial with the clock","walk once round the dial against the clock","cross a bridge backwards"],look:["light a lamp by day","look up and wave","look up and say nothing","hold up a mirror to the sky"],pray:["write down what they are sorry for and post it to nobody","float a candle on whatever water there is","kneel facing the crown","put one ear to the ground and listen","wind each other, slowly"],tinker:["take one thing apart and put it together again","oil whatever squeaks","unscrew one screw and keep it safe"],build:["add one stone to something","move a wall one step","paint one door"],teach:["answer whatever a child asks","ask the oldest person what they would do again","let the children decide until the bell"],dance:["let the oldest lead","dance in a ring","dance without music","dance until somebody laughs"],protest:["shout at the sky until they feel better","complain, in turns","put down their tools and mean it"]},pi=["never wear blue","do not step on the numerals","do not count aloud","never wind themselves","eat nothing round","do not whistle after dark","never close a door on anybody","will not own two of anything","do not look at the hands","never say goodbye","keep one shoe unlaced","will not say the word tomorrow","let nobody eat alone","never cut a thread"],Co=["at noon","at dusk","when it rains","when the hands meet","before breakfast","on the stroke of three","at midnight","when nobody is looking","whenever a child asks","on the last day of the month"],yi=[["the oldest","age"],["everybody","number"],["the lot","luck"],["whoever is most upset","feeling"],["the bakers","bread"],["twelve people drawn from a hat","hat"],["the children","youth"],["whoever built the most","work"],["nobody","habit"],["the last person to arrive","surprise"],["the richest","winds"],["the best listener","ears"],["the machine","sums"]],ki=["by show of hands","in writing","by shouting","by keeping quiet until somebody gives in","over soup","by walking to one side of the bridge or the other","by singing it both ways","on the first of the month, whether or not there is anything to decide","by drawing it on the ground","once, and never again"];var et=Date.UTC(2026,11,25),Ci=1,It=t=>Math.floor((t-et)/1e3),$=18,R=12,H=8,x=5,T=6,N=5,Ie=8,de=24,se=300,Me=16;var y={joy:0,grief:1,fear:2,anger:3,wonder:4,love:5,pride:6,lonely:7},Be={tired:0,hungry:1,company:2,new:3,meaning:4},J=(t,e=0,o=1)=>t<e?e:t>o?o:t,Le=t=>t.charAt(0).toUpperCase()+t.slice(1),Mt=t=>Math.floor((t%60*6+15)%360/30),oe=16;var Eo={};At(Eo,{QUESTION:()=>fi,_believe:()=>kr,_called:()=>yr,_found:()=>pr,_join:()=>gr,_seek:()=>cr,_sign:()=>dr,_split:()=>Cr,_sway:()=>ur});var{max:tt,min:We,floor:Pt,abs:Ar}=Math,Ei=Object.keys(ko);function dr(t,e,o,i=0,r){let a=this.y;this.signs.push({y:+a.toFixed(3),kind:t,d:e,s:o}),this.signs.length>24&&this.signs.shift();for(let n of this.ward)n.open&&(e<0||n.d===e)&&(n.sign=tt(n.sign,o));for(let n of this.faiths)!n.dead&&n.cause===t&&(n.seen=a);for(let n=0;n<this.cap;n++){if(this.uid[n]<0||e>=0&&this.dist[n]!==e)continue;let l=this.faith[n];this.feel[n*H+y.wonder]=We(1,this.feel[n*H+y.wonder]+.35*o),l>=0?this.faiths[l].cause===t&&(this.conv[n]=We(1,this.conv[n]+.3*o)):this.need[n*x+Be.meaning]=We(1,this.need[n*x+Be.meaning]+.25*o)}return this.note("sign",.8+2.2*o,{d:e,kind:t,v:i,by:r})}function gr(t,e,o){let i=this.faith[t],r=this.faiths[e];i>=0&&this.faiths[i].n--,r.n++,this.faith[t]=e,this.conv[t]=o;let a=(t*R+r.act)*$+16;this.W[a]=J(this.W[a]+.35,-5,5),this.recall(t,"joined",1.2,r.name),this.fame[t]>1.6&&i!==e&&this.note("convert",1+We(2,this.fame[t]*.4),{d:this.dist[t],p:[this.uid[t]],n:[this.name(t)],f:e,from:i>=0?i:void 0})}function cr(t,e,o,i){let r=t*x,a=t*H,n=this.trait[t*T+3],l=this.need[r+4]*(.35+n),s=this.folk[e.d];for(let d=0;d<3;d++){let g=s[o.int(s.length)],u=g===void 0||this.uid[g]<0?-1:this.faith[g];if(u>=0&&o.r()<.5*l*this.conv[g])return this._join(t,u,.35)}let h=this.feel[a+y.wonder]*.9+this.feel[a+y.grief]*.7+this.feel[a+y.fear]*.6,A=this.faiths.reduce((d,g)=>d+(g.dead?0:1),0);o.r()<.05*l*tt(0,h-.3)/(1+.16*A)&&this._found(t,e,o,i)}function ur(t,e,o,i,r){let a=this.faith[e],n=this.faith[t],l=this.faiths[a],s=(l.at?.[r.d]||0)/tt(1,this.folk[r.d].length),h=this.conv[e]*(.2+.8*this.need[t*x+4])*(.25+.75*this.trait[t*T+3])*(n>=0?.45*(1-this.conv[t]):1)*(.5+1.2*We(.5,s))*(this.view[t*N]>.5==(l.cause!=="nobody")?1.15:.6);o.r()<.13*h*(.75+.6*this.skill[e*R+3])?this._join(t,a,.35):n>=0&&this.conv[t]>.55&&this.conv[e]>.55&&(this.stir(t,y.anger,.05),l.heat=(l.heat||0)+1)}var wr=new Set(["a","an","the","to","of","in","on","at","with","and","or","is","not","one","for","if","until"]),fr=t=>t.split(" ").map((e,o)=>o&&wr.has(e)?e:Le(e)).join(" "),mr=(t,e)=>{let o=[],i=(l,s=0,h=6.283,A=0,d=0,g=14)=>{let u=[];for(let k=0;k<=g;k++){let p=s+(h-s)*k/g;u.push(+(A+Qe(p)*l).toFixed(2),+(d+Ue(p)*l).toFixed(2))}o.push(u)},r=(...l)=>o.push(l.map(s=>+s.toFixed(2))),a=(l,s,h,A=0)=>{for(let d=0;d<l;d++){let g=A+6.283*d/l;r(Qe(g)*s,Ue(g)*s,Qe(g)*h,Ue(g)*h)}},n=l=>{let s=[];for(let h=0;h<=10;h++){let A=-1+.2*h;s.push(+(A*.95).toFixed(2),+((1-A*A)*l).toFixed(2))}for(let h=10;h>=0;h--){let A=-1+.2*h;s.push(+(A*.95).toFixed(2),+(-(1-A*A)*l).toFixed(2))}o.push(s)};return{eye:()=>{n(t.range(.4,.6)),i(.24),t.yes(.5)&&a(5,.68,.95,.6)},keeper:()=>{r(-.7,.8,0,.2,.7,.8),i(.34,0,6.283,0,-.35)},cat:()=>{r(-.75,-.1,-.6,.85,-.15,.4,.15,.4,.6,.85,.75,-.1),i(.75,3.14,6.283,0,-.1)},spring:()=>{let l=[];for(let s=0;s<=26;s++){let h=s*.62,A=.08+s*.033;l.push(+(Qe(h)*A).toFixed(2),+(Ue(h)*A).toFixed(2))}o.push(l)},thirteen:()=>{i(.85,1.9,7.5),r(-.25,.9,-.25,.45),r(.02,.9,.2,.7,.02,.62,.2,.45)},lume:()=>{a(7+t.int(4),.3,.9),i(.2)},far:()=>{i(.5,0,6.283,-.3,-.2),i(.28,0,6.283,.55,.5),r(.05,.15,.35,.35)},arrow:()=>{r(-.6,.85,-.6,-.75,-.2,-.35,.1,-.9,.32,-.8,.02,-.25,.55,-.2,-.6,.85)},still:()=>{r(-.3,.75,-.3,-.75),r(.3,.75,.3,-.75),t.yes(.5)&&i(.95)},word:()=>{r(-.7,-.8,-.1,.85,.5,-.8),r(-.45,-.1,.25,-.1),r(.6,.4,.95,.75)},hand:()=>{for(let l=0;l<5;l++){let s=2.6-l*.52;r(Qe(s)*.3,Ue(s)*.3-.2,Qe(s)*(l?.95:.7),Ue(s)*(l?.95:.7)-.15)}i(.3,0,6.283,0,-.3)},mind:()=>{for(let l of[.25,.55,.9])i(l,0,6.283);a(6,.25,.9,.3)},nobody:()=>{i(.8)}}[e](),t.yes(.35)&&r(-.9,-.97,.9,-.97),o};function pr(t,e,o,i,r){let a=t*T,n=t*N,l=t*H,s={};for(let m of Ei)s[m]=.1;s.mind=this.mind?.8:0;for(let m of this.signs)i-m.y<2.5&&(m.d<0||m.d===e.d)&&(s[m.kind]=(s[m.kind]||0)+1.6*m.s);s.lume+=this.feel[l+y.grief]*1.2,s.thirteen+=this.feel[l+y.grief]*.5,s.spring+=e.rust*3+this.feel[l+y.fear]*.3,s.keeper+=tt(0,.6-this.view[n+1])*1.2,s.far+=this.heard.length?.35:0,s.nobody+=tt(0,.45-this.view[n])*3;for(let m of this.faiths)m.dead||(s[m.cause]*=.5);let h=r&&o.yes(.8)?this.faiths[r].cause:o.weigh(Ei,m=>s[m]),A=ko[h],d=this.hour[t],g=new Set(this.faiths.map(m=>m.creed)),u=6,k=0;for(let m=0;m<R;m++){if(m===6||m===8)continue;let c=e.share[d*R+m]*(.6+this.base[t])*o.range(.4,1.4);c>k&&(k=c,u=m)}o.yes(.25)&&(u=6);let p=A.creed.filter(m=>!g.has(m)),Q=this.faiths.length,I={id:Q,cause:h,y:+i.toFixed(2),d:e.d,by:this.uid[t],who:this.name(t),creed:o.pick(p.length?p:A.creed),act:u,rite:o.pick(mi[wi[u]]),when:o.pick(Co),taboo:o.yes(.6)?o.pick(pi):"",n:0,peak:1,conv:.9,sign:mr(o,h),col:A.col,from:r??-1,seen:i,at:new Array(de).fill(0),step:0,name:""};this.faiths.push(I),I.name=this._called(I,A,o,t),this._join(t,Q,.95),this.fame[t]+=1.4;let f=1;for(let m=0;m<6;m++){let c=this.at.get(this.fr[t*6+m]);c!==void 0&&this.fa[t*6+m]>.3&&o.yes(.75)&&(this._join(c,Q,.6),f++)}return this.recall(t,"founded",5,I.name),r===void 0&&this.note("faith",3.2,{d:e.d,p:[this.uid[t]],n:[I.who],f:Q,m:f,sig:this.signs.length&&i-this.signs[this.signs.length-1].y<2.5?this.signs[this.signs.length-1].kind:void 0}),I}function yr(t,e,o,i){let r=o.pick(e.kids),a=this.given[i].replace(/[aeiou]+$/,""),n=[()=>"the "+r,()=>"the House of the "+r,()=>"the Friends of the "+r,()=>"the Society of the "+r,()=>"the "+r+" Circle",()=>"Those Who "+fr(t.rite.split(",")[0].split(" and ")[0]),()=>"the "+a+(/[aeiouy]$/.test(a)?"nites":"ites"),()=>"the "+r+" of "+this.wardName(t.d)],l=t.from>=0?this.faiths[t.from]:null,s=l?l.name.replace(/^the (New|Older|Quiet|Other|Actual) /,"the "):"";if(l&&this._over){let A=yo[this._over[0]][this._over[1]].filter(d=>!this.faiths.some(g=>g.name.includes(d)));if(A.length)return"the "+o.pick(A);if(o.yes(.5))return"the "+o.pick(yo[this._over[0]][this._over[1]])+" of "+this.wardName(t.d)}if(l&&/^the /.test(s))for(let A of["New","Older","Quiet","Other","Actual","Second","Unhurried"])n.push(()=>"the "+A+" "+s.slice(4));let h=[4,1.2,1.2,1,.8,1.6,1,.9,...l?[1,1,1,1,1,1,1]:[]];for(let A=0;A<12;A++){let d=n[o.weigh(n.map((g,u)=>u),g=>h[g]||0)]();if(!this.faiths.some(g=>g!==t&&g.name===d))return d}return"the "+r+" of "+Pt(this.y)}function kr(t){let e=this.y,o=this.D.key(250,t);for(let a of this.faiths)a.dead||(a.at.fill(0),a.n=0,a._c=0,a._v=new Float64Array(N));for(let a=0;a<this.cap;a++){if(this.uid[a]<0||this.faith[a]<0)continue;let n=this.faiths[this.faith[a]];n.n++,n.at[this.dist[a]]++,n._c+=this.conv[a];for(let l=0;l<N;l++)n._v[l]+=this.view[a*N+l]}let i=this.at.size,r=this.faiths.reduce((a,n)=>a+(n.dead?0:1),0);for(let a of this.faiths){if(a.dead)continue;if(a.n<1){a.dead=+e.toFixed(1),this.note("faithend",1+We(4,a.peak/90),{d:a.d,f:a.id,peak:a.peak,for:Pt(e-a.y)});continue}if(a.conv=+(a._c/a.n).toFixed(3),a.n>.3*i){let s=1-.1*(a.n/i);for(let h=0;h<this.cap;h++)this.faith[h]===a.id&&this.uid[h]>=0&&(this.conv[h]*=s)}a.peak=tt(a.peak,a.n);let n=[0,40,150,500,1200,2400];if(a.n>(n[a.step+1]||1e9)){for(;a.n>(n[a.step+1]||1e9);)a.step++;this.note("faithbig",1.6+a.step*.7,{d:a.d,f:a.id,m:a.n,of:+(a.n/i).toFixed(3)})}if(a.n>30){let s=[4,6,5,3,2,3,0,7,5,6][Co.indexOf(a.when)]??4;for(let h of this.ward)a.at[h.d]>12&&(h.share[s*R+a.act]+=a.at[h.d]*.35*a.conv);!a.feast&&a.n>60&&(a.feast=+e.toFixed(1),this.note("feast",2,{d:a.d,f:a.id}))}let l=e-a.seen;if(l>6&&a.cause!=="nobody"){let s=1-We(.12,.01*(l-6));for(let h=0;h<this.cap;h++)this.faith[h]===a.id&&this.uid[h]>=0&&(this.conv[h]*=s);!a.doubt&&l>9&&a.n>50&&(a.doubt=+e.toFixed(1),this.note("doubt",2.2,{d:a.d,f:a.id,for:Pt(l)}))}else l<3&&(a.doubt=0);if(!a.due&&a.n>45&&a.conv>.3&&o.yes(.045))a.due=[+(e+o.range(2,8)).toFixed(1),o.int(6)],this.note("prophecy",2.6,{d:a.d,f:a.id,due:Pt(a.due[0]),v:a.due[1]});else if(a.due&&e>=a.due[0]){let s=this.signs.some(A=>Ar(A.y-a.due[0])<1.1&&(A.kind===a.cause||A.s>.75)),h=0;for(let A=0;A<this.cap;A++)this.faith[A]===a.id&&this.uid[A]>=0&&(s?this.conv[A]=We(1,this.conv[A]+.4):(this.conv[A]*=this.trait[A*T+3]>.62?1.25:.4,this.conv[A]<.12&&h++,this.conv[A]>1&&(this.conv[A]=1)));this.note(s?"fulfilled":"failed",s?4.2:3,{d:a.d,f:a.id,v:a.due[1],m:h}),a.due=null,!s&&a.n>60&&o.yes(.35)&&this._split(a,o,e,"failed")}else a.n>160&&e-(a.split||a.y)>14&&o.yes((.01+1e-4*a.n)*(r>16?.35:1))&&this._split(a,o,e)}}function Cr(t,e,o,i){let r=[];for(let u=0;u<this.cap;u++)this.uid[u]>=0&&this.faith[u]===t.id&&r.push(u);if(r.length<24)return;let a=0,n=-1;for(let u=0;u<N;u++){let k=t._v[u]/tt(1,t.n),p=0;for(let Q of r){let I=this.view[Q*N+u]-k;p+=I*I}p=p/r.length+e.r()*.01,p>n&&(n=p,a=u)}let l=t._v[a]/tt(1,t.n),s=e.yes(.5)?1:-1,h=r.filter(u=>(this.view[u*N+a]-l)*s>.12&&e.yes(.8));if(h.length<9)return;let A=h.reduce((u,k)=>this.fame[k]*.5+this.conv[k]+this.trait[k*T+2]>this.fame[u]*.5+this.conv[u]+this.trait[u*T+2]?k:u,h[0]);this._over=[a,s>0?1:0];let d=this._found(A,this.ward[this.dist[A]],e,o,t.id);this._over=null;for(let u of h)this.faith[u]!==d.id&&this._join(u,d.id,J(this.conv[u]+.15));t.split=d.split=o,d.over=[a,s>0?1:0];let g=0;for(let u of h){let k=this.at.get(this.mate[u]);k!==void 0&&this.faith[k]===t.id&&(g++,this.stir(u,y.anger,.2),this.stir(k,y.grief,.2))}this.note("schism",3+We(2,h.length/150),{d:d.d,f:d.id,from:t.id,over:a,side:s>0?1:0,m:h.length,kin:g,why:i,n:[this.name(A)],p:[this.uid[A]]})}var Do={};At(Do,{HOLDS:()=>Bo,TH:()=>bo,_era:()=>Lr,_finish:()=>Tr,_house:()=>Kr,_invent:()=>br,_levels:()=>Dr,_missed:()=>vr,_plot:()=>Jr,_propose:()=>Sr,_spread:()=>Qr,_title:()=>Ur,brisk:()=>Fr,wit:()=>Rr});var{max:Je,min:ot,floor:be,sqrt:Vt}=Math,bo=Object.keys(Qt),Er=Ee.map((t,e)=>e),Br=Object.fromEntries(bo.map(t=>[t,Object.keys(Qt[t]).map(e=>S[e])]));function br(t,e,o,i){if(this.you?.told&&this._idle(t))return-.02;let r=e.d,a=this.trait[t*T],n=c=>Je(.02,e.need[c]+e.push[c]-.35)*(c===S.speak||c===S.dream?.8:1),l=this.ideas.filter(c=>!c.dead&&c.ad[r]>.06),s=l.length>2&&o.yes(.3+ot(.45,this.K*.07))?o.weigh(l,c=>c.ad[r]*(.4+n(c.p[0])+n(c.p[1]))*(i-c.y<12?1.6:1)):null,h=this.sparks.filter(c=>i-c.y<1.2),A=h.length&&o.yes(.45)?o.pick(h):null,d=s?s.thing:A?.t&&o.yes(.5)?A.t:o.pick(bo),g=s?s.p:Br[d],u=o.pick(g),k=A?Object.keys(A.p).map(c=>S[c]).filter(c=>c!==u):[],p=k.length?o.pick(k):o.weigh(Er.filter(c=>c!==u),c=>n(c)*n(c)+(this.lv[c]>2?.03:.01)),Q=d+":"+ot(u,p)+","+Je(u,p),I=this.ideas.find(c=>c.key===Q);if(I){I.dead=0,I.ad||=new Array(de).fill(0);let c=be(I.lev);return I.lev=ot(9,I.lev+.3+.03*this.K),I.ad[r]=Je(I.ad[r],.12),this.fame[t]+=.3,this.K+=.0035*this.brisk(),be(I.lev)>c&&(this.fame[t]+=.3,this.note("better",1+I.lev*.25,{d:r,p:[this.uid[t]],n:[this.name(t)],id:I.id,lev:be(I.lev)})),.5}if(o.r()>.42+.05*this.K+.25*this.trait[t*T+4])return o.yes(.12)&&this.note("flop",1.25,{d:r,p:[this.uid[t]],n:[this.name(t)],thing:d,pw:[u,p],v:o.int(8)}),-.12;let f=this.count.idea++,m={id:f,key:Q,thing:d,p:[u,p],say:o.int(2),lev:1+.16*this.K,y:+i.toFixed(2),d:r,by:this.uid[t],who:this.name(t),from:s?s.id:-1,sp:A?.id,luck:+(.03*o.bell()).toFixed(3),ad:new Array(de).fill(0),peak:0,dead:0,name:""};m.name=this.word(o.yes(.5)?d+" "+Ee[p]:Ee[p]+" "+(s?s.key.split(":")[0]+be(f):d));for(let c=0;m.name.length<5&&c<3;c++)m.name+=this.tongue.beat(o);return m.ad[r]=.07,this.ideas.push(m),this.fame[t]+=.7,this.K+=.0125*this.brisk(),this.recall(t,"made",3,m.id),this.stir(t,y.pride,.6),this.stir(t,y.joy,.4),this.note("idea",1.7+ot(1.6,n(p)*1.4)+(this.first("pw"+u+","+p)&&f<60?.2:0),{d:r,p:[this.uid[t]],n:[m.who],id:f,sp:A?.id}),this.on&&this._on("idea",m,t),.9}function Dr(){let t=this.lv.slice(),e=new Float64Array(Me),o=this.crowd=new Array(Me).fill(0),i=this.folk.map(a=>a.length),r=Je(1,i.reduce((a,n)=>a+n,0));for(let a of this.ideas){if(a.dead||!a.ad)continue;let n=0;for(let l=0;l<de;l++)n+=a.ad[l]*i[l];if(n/=r,a.now=n,n>a.peak&&(a.peak=n),n>.45&&!a.wide){a.wide=+this.y.toFixed(1),this.note("spread",1.6+a.lev*.12,{d:a.d,id:a.id,for:be(this.y-a.y)});let l=this.at.get(a.by);l!==void 0&&(this.fame[l]+=1.2,this.stir(l,y.pride,.8))}a.peak>.12&&n<.02&&this.y-a.y>6&&(a.dead=+this.y.toFixed(1),a.wide&&this.note("forgotten",1.4,{id:a.id,d:a.d})),a.peak<.03&&this.y-a.y>9&&(a.dead=+this.y.toFixed(1));for(let l of a.p)e[l]+=n*a.lev,o[l]+=n}for(let a=0;a<Me;a++)this.lv[a]=.7*t[a]+.3*1.05*kt(1+e[a])*(this.mind&&!this.mind.off?1.25:1)}function Qr(t,e){let o=t.d,i=[o%12+(o<12?12:0),(o+1)%12+(o<12?0:12),(o+11)%12+(o<12?0:12)],r=.03+.03*this.lv[S.speak]+.02*this.lv[S.bind];for(let a of this.ideas){if(a.dead)continue;let n=a.ad[o];if(n<.02){for(let A of i)if(a.ad[A]>.2&&this.ward[A].open&&e.r()<r*a.ad[A]){n=.04;break}if(n<.02){a.ad[o]=0;continue}}let l=t.need[a.p[0]]+t.need[a.p[1]]+.6*(t.push[a.p[0]]+t.push[a.p[1]]),s=this.y-a.y,h=.22*(l-.72)+.08*(a.lev-1-.14*this.K)+(s<8?.07:s>40?-.03:0)+(a.sp!==void 0&&s<8?.03:0)-.028*(this.crowd[a.p[0]]+this.crowd[a.p[1]])/(1+.28*this.K)-.05*Je(0,n-.8)+a.luck;a.ad[o]=J(n+n*(1.02-n)*h+(e.r()-.5)*.012)}}var Ir=[0,34,96,250,640,1650],Mr={temple:1,memorial:1,tower:1,school:1,stage:1,market:1,gate:1,bridge:1,stair:1,garden:1,machine:1,mill:1,port:1,beacon:1,mind:1,shrine:1};function Lr(){let t=this.lv;return J(be((t[S.turn]+t[S.count]+t[S.shelter]+t[S.copy]+t[S.bind]+this.K*1.5)/6*.95+(this.mind?1.5:0)),0,9)}function Sr(t,e,o){let i=this.folk[t.d],r=i.length;if(r<14)return;let a=t.d>=12,n=[],l=(b,B,v,D={})=>{B>0&&n.push({kind:b,s:B,why:v,...D})},s=(b,B=25)=>this.works.some(v=>v.d===t.d&&v.kind===b&&!v.gone&&o-v.y0<B),h=b=>this.works.some(B=>B.d===t.d&&B.kind===b&&!B.gone),A=-1,d=0;for(let b of this.faiths)!b.dead&&b.at[t.d]>d&&(d=b.at[t.d],A=b.id);let g=d/r;if(A>=0&&g>.16){let b=this.works.some(B=>B.d===t.d&&B.faith===A&&!B.gone);l(g>.34?"temple":"shrine",(b?.25:1.5)*g*(.5+t.avg[H+Be.meaning])*1.8,"faith",{faith:A})}let u=this._missed(t.d,o);u&&!s("memorial",9)&&l("memorial",.25+.22*u.fame+t.avg[y.grief]*1.2,"dead",{n:u.n,u:u.u}),t.mourn&&o-t.mourn.y<2&&!s("memorial",6)&&l("memorial",1.6,t.mourn.why,{x:t.mourn.x,n:t.mourn.n}),s("tower",40)||l("tower",t.need[S.see]*.8+t.avg[y.wonder]*.5,"see"),s("school",60)||l("school",.25+1.7*(t.young||0)+this.K*.05,"young"),s("stage",45)||l("stage",.35*t.avg[y.joy]+t.need[S.ring]*.4+t.need[S.dream]*.4,"joy"),s("market",50)||l("market",.3+t.need[S.copy]*.4+t.need[S.carry]*.3,"trade"),s("garden",24)||l("garden",t.need[S.grow]*.7+t.avg[y.love]*.4,"green"),s("mill",40)||l("mill",(1-t.bread)*.9+t.need[S.turn]*.35,"bread"),a&&!s("gate",70)&&l("gate",.3+t.avg[y.pride]*.8,"pride"),a&&!s("stair",60)&&l("stair",.5+t.need[S.fly]*.4,"home"),s("bridge",45)||l("bridge",t.need[S.bind]*.5+(t.made?1.2:0),t.made?"peace":"near",{e:t.made?.e});let k=this.ideas.filter(b=>!b.dead&&b.ad[t.d]>.35&&!b.big).sort((b,B)=>B.lev*B.ad[t.d]-b.lev*b.ad[t.d]||b.id-B.id)[0];if(k&&!s("machine",12)&&l("machine",.25+k.lev*.17,"idea",{idea:k.id}),this.lv[S.fly]>1.9&&!s("port",50)&&l("port",(this.port?.5:1.3)+Je(0,this.lv[S.fly]-3)*.6+t.need[S.fly],"far"),this.lv[S.shine]>2.4&&!s("beacon",60)&&l("beacon",this.lv[S.see]*.12+t.avg[y.wonder]+(g>.2&&this.faiths[A].cause==="eye"?.8:0),"seen"),!this.mind&&!this.works.some(b=>b.kind==="mind"&&!b.gone)&&this.wit()>3.5&&l("mind",(this.wit()-3.2)*1.6+this.K*.04,"ask"),!n.length)return;for(let b of n){let B=0;for(let v of this.works)v.kind===b.kind&&!v.gone&&o-v.y0<18&&b.kind!=="temple"&&b.kind!=="shrine"&&b.kind!=="machine"&&b.kind!=="memorial"&&B++;b.s/=1+(b.kind==="port"||b.kind==="beacon"?2.5:.55)*B}let p=e.weigh(n,b=>b.s*b.s*(Mr[b.kind]||1));if(e.r()>.12+.5*p.s)return;let Q=i.reduce((b,B)=>this.uid[B]<0?b:this.fame[B]+this.trait[B*T+2]+this.feel[B*H+y.wonder]*.5+(j(this.uid[B],be(o))&255)/200>b[1]?[B,this.fame[B]+this.trait[B*T+2]+this.feel[B*H+y.wonder]*.5+(j(this.uid[B],be(o))&255)/200]:b,[i[0],-1])[0];if(this.uid[Q]<0)return;let I=J(be(1+p.s*.9+kt(Je(8,r))*.28-1.6+e.r()*1.3+this._era()*.12),1,5),f=p.kind==="mind"?5:p.kind==="shrine"?ot(2,I):I,m=J(.22+.35*t.trust+.22*p.s-.06*f+.1*e.bell()),c=t.rule||{r:1,m:0};if(m<.5){t.trust=J(t.trust-.015),this.note("voted",.9+f*.12,{d:t.d,p:[this.uid[Q]],n:[this.name(Q)],kind:p.kind,yes:+m.toFixed(2),rule:[c.r,c.m],size:f});return}let E=this.count.work++,w=t.taste.map((b,B)=>J(b*.72+.28*e.r()+(B===1?(f-3)*.05:0))),C={id:E,kind:p.kind,d:t.d,y0:+o.toFixed(2),y1:0,gone:0,cost:Ir[f]*(p.kind==="mind"?2:1),done:0,seed:j(this.seed,58,E,t.d)>>>0,size:f,era:this._era(),taste:Array.from(w,b=>+b.toFixed(2)),cols:e.yes(.7)?t.cols:this._colours(e),by:this.uid[Q],who:this.name(Q),why:p.why,faith:p.faith??(g>.4?A:void 0),idea:p.idea,x:p.x,e:p.e,dn:p.n,du:p.u,yes:+m.toFixed(2),hands:[],plot:-1,name:"",slow:0};if(p.kind==="mind"&&(C.p=[S.remember,S.dream],C.thing="clock"),E>=0&&p.idea!==void 0){let b=this.idea(p.idea);b.big=1,C.thing=b.thing,C.p=b.p}C.name=this._title(C,t,e),C.plot=this._plot(C,t),t.made=null,t.mourn&&p.why===t.mourn.why&&(t.mourn=null),this.works.push(C),t.work=E,t.toiled=be(o*12),this.note("begun",1.2+f*.35,{d:t.d,p:[this.uid[Q]],n:[C.who],o:E,yes:C.yes,rule:[c.r,c.m]})}function vr(t,e){let o=null;for(let[i,r]of this.gone)r.at===t&&e-r.d<5&&r.fame>1.8&&!r.stone&&(!o||r.fame>o.fame)&&(o={...r,u:i});return o}function Fr(){return 3.1/(1+.12*this.K)}function Rr(){let t=1;for(let e of[S.remember,S.count,S.choose,S.speak,S.dream])t*=Je(.05,this.lv[e]);return Vt(Vt(t))/Vt(Vt(Je(.05,(this.lv[S.remember]+this.lv[S.count]+this.lv[S.choose]+this.lv[S.speak]+this.lv[S.dream])/5)))}function Ur(t,e,o){let i=Le(this.word(t.kind==="machine"?this.idea(t.idea).thing+" "+Ee[this.idea(t.idea).p[1]]:o.pick([t.kind,t.kind+" "+o.pick(Ee),"house "+o.pick(["sky","hour","all","light","far","bread","first","quiet"])]))),r=n=>this.works.some(l=>!l.gone&&l.name===n)||this.ward.some(l=>l.name===n);if(!r(i))return i;for(let n=0;n<6;n++){let l=Le(this.word(t.kind+" "+o.pick(Ee)));if(!r(l))return l}let a=o.pick(["Little ","New ","Upper ","The Other ","Young ","Far "])+i;return r(a)?i+" "+["Two","Three","Four","Five","Six","Seven"][o.int(6)]:a}function Jr(t,e){let o=e.d%12,i=new Set;for(let n of this.works)n.d%12===o&&!n.gone&&n!==t&&i.add(n.plot);for(let n=0;n<26;n++)if(!i.has(n))return n;let r=this.works.filter(n=>n.d%12===o&&!n.gone&&n.y1&&n!==t&&n.kind!=="mind").sort((n,l)=>(n.like||0)-(l.like||0)||n.id-l.id),a=r[0];return a?(a.gone=+this.y.toFixed(2),this.note("razed",1.6+a.size*.2,{d:e.d,o:a.id,for:t.id,age:be(this.y-a.y1)}),a.plot):25}function Tr(t,e,o){let i=this.ward[t.d],r=o-t.y0;t.y1=+o.toFixed(2),i.work=-1,t.n=t.hands.length,t.hands=t.hands.map(h=>this.at.get(h)).filter(h=>h!==void 0).sort((h,A)=>this.fame[A]-this.fame[h]||h-A).slice(0,8).map(h=>this.uid[h]);let a=0,n=0;for(let h of this.folk[t.d]){if(this.uid[h]<0)continue;this.stir(h,y.pride,.3),this.stir(h,y.joy,.3);let A=0;for(let d=0;d<6;d++)A+=Math.abs(this.trait[h*T+d]-t.taste[d]);a+=.53+(1.78-A)*.8,n++}t.like=+J(a/Je(1,n)+.1*e.bell()).toFixed(2);let l=this.at.get(t.by);l!==void 0&&(this.fame[l]+=.5+t.size*.4,this.recall(l,"built",3,t.id));for(let h=0;h<8;h++)i.taste[h]=J(i.taste[h]+(t.taste[h]-i.taste[h])*(t.like>.5?.35:-.15));i.trust=J(i.trust+.06),this.note("built",1.8+t.size*.65+(this.first("b"+t.kind)?1:0),{d:t.d,o:t.id,for:+r.toFixed(1),m:t.n,p:[t.by],n:[t.who],like:t.like}),this.on&&this._on("built",t);let s=t.kind;if(s==="temple"||s==="shrine"){let h=this.faiths[t.faith];if(h&&!h.dead){h.holy=t.id;for(let A of this.folk[t.d])this.uid[A]>=0&&this.faith[A]===h.id&&(this.conv[A]=ot(1,this.conv[A]+.2))}}else if(s==="memorial"){for(let h of this.folk[t.d])this.uid[h]>=0&&(this.feel[h*H+y.grief]*=.5);if(t.du!==void 0){let h=this.gone.get(t.du);h&&(h.stone=t.id)}}else if(s==="school")this.K+=.03*t.size*this.brisk();else if(s==="market"||s==="mill"||s==="garden")i.store=(i.store||0)+.02*t.size;else if(s==="machine"){let h=this.idea(t.idea);h.lev=ot(9,h.lev+.8),h.ad[t.d]=.95}else s==="port"?this.port=this.port||{y:o,w:t.id}:s==="mind"?this._wake(t,e,o):(s==="bridge"||s==="stair"||s==="gate")&&(i.trust=J(i.trust+.05*t.size))}var Bo=[0,5,9,16,26,44];function Kr(t,e,o){let i=this.folk[t.d].length;if(t.room>i*1.18+4&&t.homes)return;let r=this._era(),a=t.homes>44,n=6+1.2*r;t.hut=(t.hut||0)+.8+(t.built||0)*.8*(1+.25*this.lv[S.turn]+.2*this.lv[S.shelter]);let l=0;for(;t.hut>n&&l<6;){t.hut-=n;let s=this.count.home++;e.key(104,s);let h=J(1+be(e.r()*1.5+(t.homes>14?.5:0)+(t.homes>30?.7:0)+r*.12),1,5),A=t.homes;if(a){let d=this.homes.filter(g=>g.d===t.d&&!g.gone).sort((g,u)=>g.size-u.size||g.id-u.id)[0];if(d.size>4)break;d.gone=+o.toFixed(2),h=ot(5,d.size+1+e.int(2)),A=d.plot,t.room-=Bo[d.size]}else t.homes++;this.homes.push({id:s,d:t.d,y:+o.toFixed(2),gone:0,plot:A,size:h,era:r,seed:j(this.seed,104,s)>>>0,taste:Array.from(t.taste,d=>+J(d*.7+.3*e.r()).toFixed(2)),cols:e.yes(.45)?t.cols:this._colours(e),fam:""}),t.room+=Bo[h],l++}}var So={};At(So,{_close:()=>As,_era_:()=>hs,_far:()=>cs,_forget:()=>rs,_habits:()=>as,_hear:()=>ws,_month:()=>zr,_oldestFirst:()=>os,_push:()=>qr,_ships:()=>gs,_strain:()=>Xr,_think2:()=>ns,_trade:()=>is,_turn:()=>ds,_turnover:()=>$r,_wake:()=>ss,_warm:()=>Zr,_year:()=>es,wardName:()=>jr});var Bi=[["hang","All the houses hang from the underside. They say the view is better, and that we are the ones upside down."],["back","They walk backwards, out of politeness towards where they have been."],["still","Nobody moves while they are being looked at. One only ever sees the last step."],["tall","They build upwards only. The whole world is one street, standing on end."],["flat","No house is allowed to be higher than its shyest neighbour."],["candle","They have never lit a lamp. There is one candle, and it goes round."],["blue",'Everything is blue. There is a word for it, and the word is "yes".'],["white","They have not painted anything yet. They would like to be sure first."],["pairs","Every house stands there twice. In the second one everything is the same, only nobody is at home."],["ring","They live in a circle, so that nobody has to live at the end."],["rain","It has been raining since they arrived. They think that is what outside is."],["snow","It snows upwards. They sweep the ceiling."],["bubbles","Whatever is said here goes up as a bubble and is heard when it bursts. Conversations are arranged by height."],["lanterns","They let a lantern go for everybody who has left. So far nobody has gone. They like the lanterns."],["giant","There is one enormous house in the middle, and nobody will say who it is for."],["small","The houses are far too small. They were built for later."],["tilt","Everything leans the same way. They are listening to something."],["doors","They have only built the doors. The rest is agreed on."],["garden","The garden came first, and people were let in afterwards, one at a time, if they behaved."],["gold","Everything is gilded, and they are terribly embarrassed about it."],["umbrellas","Everybody carries an umbrella. It has never rained. They call this proof."],["song","They do not speak. They hum, and by now there are eleven hundred verses."],["kids","Only children live here. They grow up, of course, and then they are asked to leave."],["old","Nobody here is younger than seventy. They came for the quiet and are now the noise."],["one","One single person lives here and does everything. On Sundays they vote."],["empty","The lights are on, the tables are laid, and nobody has ever been seen."],["twins","Everybody has a twin. Nobody knows who was asked first."],["ladders","There are ladders everywhere, and all of them are in use."],["flags","Every household is a country. There are treaties about the hedge."],["statue","They have put up a statue of somebody looking down. It is you. The nose is not right."],["stairs","They have built a staircase that goes nowhere yet. It gets one step a year."],["mirror","Underneath there is the same town again. The two have never spoken, but they wave."],["cats","The cats decide. It has gone rather well."],["copy","They are building our watch again, from memory. It has fourteen hours, and there is a lake in it."],["pane","They worship a pane of light. At certain hours a finger appears on it."],["bells","There is a bell for everything. The one for silence is the loudest."],["sleep","They are asleep. They have been asleep for years, and they build in their sleep, very neatly."],["kites","Nothing here is fastened down. Every house is held by a string, and somebody holds the string."],["post","All of them are postmen. They write to one another so as not to lose the habit."],["shadow","The shadows were here first and have rented out the rest."],["mill","Everything turns. One gets out where one happens to be."],["quiet","It is forbidden to be right. Since then it has been very quiet, and quite nice."],["late","They live one hour behind on purpose, so as to know what is coming."],["glass","All the walls are glass. They have become extremely tidy, or very fond of curtains."],["boats","They live in boats. There is no water. They are ready."],["fair","It was only meant to be a fair for one weekend."],["library","Everybody is writing a book about everybody else. They all come out in the same week."],["bridge","There are only bridges. They live in the middle, where it belongs to nobody."],["bath","The whole town sits in warm water and is very good at law."],["hats","Rank goes by hats. The mayor can no longer get through any door, and rules from outside."],["chairs","There is a chair for everybody who might still come. They are dusted every day."],["numbers","They have given up names. Seven is very happy with Nineteen."],["bees","They keep bees, or the other way round. The honey is excellent."],["moon","They have made themselves a moon. It is on a rope and has to be fetched in when it is windy."],["quilt","The streets are sewn. When it gets cold the whole town is folded over once."],["trains","There is a train. It goes round the world in a minute and is always full."],["smoke","They tell the weather what to do, with chimneys. The weather has stopped answering back."],["clock","They have built a clock that shows how late it is somewhere else, and they feel sorry for it there."],["oven","The whole town is an oven. It smells of bread for a day's journey, and that is how it was found."],["wings","Everybody here has sewn themself wings. So far they are for warmth."],["treasure","Everybody knows where the treasure is. Nobody digs, because then what?"],["theatre","They are playing us. The whole town takes part. It is quite accurate, and one does not like to watch."],["wall","They built the wall first. Then they moved to the outside of it."],["well","There is a hole in the middle. They throw their worries in. Lately it has begun to throw some back."],["sky","They have painted a sky over themselves. It is better than the real one, except for one corner that ran out of blue."],["tower","They are building towards the nearest light. The other light is building towards them. They will miss."],["tea","Tea is at four. Nothing else is at any time."],["ink","They write everything on the houses. Moving means a great deal of reading."],["roots","The houses have taken root. In spring there are small ones."],["echo","Whatever is called here comes back a year later, slightly improved."],["orchestra","Each house is one note. When the wind is right the town is played."],["never","They say they have always been here, and that it was us who were founded."],["never","Nobody sent them. They have a key, and it fits us."],["never","They are waiting for a ship that will leave our desk in a hundred years. They have a picture of it."],["never","They know the Watchmaker. They ask how the knee is."],["never","There is a watch here, and it is going. Nobody has dared to look inside."],["never","They were expecting somebody. It was not us, but we were asked to sit down."],["never","They speak exactly as we do, only they say it before."]],Hr=Bi.length-7;var{floor:Ke,sqrt:Ii,min:hh,max:Ah,abs:Wt}=Math,Nr=5117511,Gr=(t,e=0,o=1)=>t<e?e:t>o?o:t,Yr=t=>(t>>>0)/4294967296,it=(t,e,o,i)=>Yr(j(Nr+i,t,e,o)),Qo=t=>t*t*(3-2*t),Or=[["teacup","a teacup",900],["book","an open book",1200],["snowglobe","a snow globe",500],["hourglass","an hourglass",700],["lantern","a lantern",420],["boot","a boot",640],["shell","a snail shell",560],["bell","a bell",480],["umbrella","an umbrella, upside down",760],["bulb","a light bulb",320],["birdcage","a birdcage",540],["gramophone","a gramophone",980],["musicbox","a music box",620],["walnut","half a walnut",240],["violin","a violin",1100],["tophat","a top hat",520],["chessboard","a chessboard",1600],["matchbox","a matchbox",380],["key","a key",300],["bottle","a bottle",460],["typewriter","a typewriter",1400],["compass","a compass",680],["spoon","a spoon",260],["nest","a bird's nest",420],["egg","an egg, broken open",280],["suitcase","a suitcase",1300],["wateringcan","a watering can",600],["candle","a candle",340],["mask","a mask",440],["cake","a slice of cake",720],["globe","a globe",1500],["telescope","a telescope",660],["paperboat","a paper boat",480],["die","a die",540],["spinningtop","a spinning top",400],["accordion","an accordion",1e3],["telephone","a telephone",880],["pinecone","a pine cone",620],["pomegranate","a pomegranate",760],["yarn","a ball of wool",580],["mirror","a hand mirror",520],["drum","a drum",860],["padlock","a padlock",360],["camera","a camera",840],["balloon","a balloon",300],["chair","a chair",500],["halfwatch","half a watch",1800],["letter","a letter",640]];function St(t,e,o,i,r){t/=i,e/=i,o/=i;let a=Ke(t),n=Ke(e),l=Ke(o),s=Qo(t-a),h=Qo(e-n),A=Qo(o-l),d=0;for(let g=0;g<8;g++){let u=g&1,k=g>>1&1,p=g>>2;d+=it(a+u,n+k,l+p,r)*(u?s:1-s)*(k?h:1-h)*(p?A:1-A)}return d}var Io=(t,e,o,i,r)=>1-Wt(2*St(t,e,o,i,r)-1),Mo=t=>Ii(t[0]*t[0]+t[1]*t[1]+t[2]*t[2]);function Mi(t,e,o){let i=t*t+e*e+o*o;if(i===0)return!1;if(i<9)return it(t,e,o,3)<.62;let r=it(t,e,o,3);if(r>.96)return!1;let a=Io(t,e,o,53,138),n=Io(t,e,o,337,128),l=Gr((1.7*(.6*St(t,e,o,5,1)+.4*St(t,e,o,17,2))-.3)*(.12+1.52*a*a)*(.4+1.05*n*n),.012,.96);return r<l}var vt=(()=>{let t=[];for(let e=-1;e<=1;e++)for(let o=-1;o<=1;o++)for(let i=-1;i<=1;i++)Mi(e,o,i)&&t.push([e,o,i]);return t.sort((e,o)=>Mo(e)+.7*it(...e,7)-Mo(o)-.7*it(...o,7))})(),Li=4.5,bi=1e9,xr=new Map(vt.map((t,e)=>[t.join(),e]));function jt(t,e,o,i){if(!i.length)return bi;let r=Wt(t)<2&&Wt(e)<2&&Wt(o)<2?xr.get(t+","+e+","+o):void 0;if(r!==void 0){let l=i[r];return l?l.y+1+1.6*it(t,e,o,8):bi}let a=Ii(t*t+e*e+o*o),n=40/a;return i[0].y+1.5+Li*a*(.47+.34*St(t,e,o,7,9)+.44*St(t*n,e*n,o*n,13,13)+.36*(1-Io(t,e,o,53,138)))+5*it(t,e,o,10)}var Pr=(t,e,o,i,r)=>Ke(it(Ke(t/11),Ke(e/11),Ke(o/11),i)*r),Di=48,Vr=(t,e)=>(t%e+e)%e,Wr=(t,e,o)=>Vr(t+4*e+14*o+Pr(t,e,o,11,Di)+29,Di);function Qi(t,e,o){if(o<0)return 0;let i=t/e-1;return Ke(t/(1+i*Dt(-.075*o)))}var Te=6,Lt=null;function Si(){if(Lt)return Lt;Lt=[];for(let t=-Te;t<=Te;t++)for(let e=-Te;e<=Te;e++)for(let o=-Te;o<=Te;o++)t*t+e*e+o*o<=Te*Te&&Mi(t,e,o)&&Lt.push([t,e,o]);return Lt}function vi(t,e){let o=0,i=0;if(!e.length)return{n:o,p:i};for(let a of Si()){let n=jt(...a,e);n<=t&&(o++,i+=Qi(Or[Wr(...a)][2],28,t-n))}let r=e[0].y+4;for(let a of[0,1,2,3,4]){let n=.745+.065*a,l=Te+.2,s=(t-r)/Li/n;if(s<=l)continue;let h=40,A=(s-l)/h;for(let d=0;d<h;d++){let g=l+(d+.5)*A,u=.2*(.44+.42/(1+g*g/(9025+40*g)))*12.566*g*g*A;o+=u,i+=u*Qi(700,28,(t-r)*(1-g/s))}}return{n:Ke(o),p:Ke(i)}}function Fi(t,e,o=Te){return Si().filter(i=>Mo(i)<=o).map(i=>[jt(...i,e),i]).filter(i=>i[0]<=t).sort((i,r)=>i[0]-r[0]).map(i=>i[1])}var{max:zt,min:ke,floor:Ft,sqrt:Mh,abs:Lo,round:Lh}=Math;function jr(t){return this.ward[t].name||["Strike","the Small Hours","Lume","the Date","Tea Harbour","the Flower Clock","Balance","Crumb","the Works","Curtain","Fast and Slow","the Eleventh Hour"][t%12]}function zr(t,e){let o=this.y,i=t.d,r=this.D.key(77,i,e),a=this.lv,n=t.avg,l=this.folk[i];for(let B=0;B<Ie*R;B++)t.share[B]=t.share[B]*.84+.03;t.sign*=.55,t.sign<.02&&(t.sign=0);let s=e%12,h=.5+.5*Qe(6.283185307179586*(s+.5)/12);t.bad*=.5,r.r()<.16+.2*h?(t.bad=r.range(.3,1)*(i<12?.8:1),t.sky=h>.75?"snow":r.pick(["rain","rain","fog","wind","storm"]),t.bad>.88&&i>=12&&r.yes(.3)&&(this.note("storm",1.3,{d:i,sky:t.sky}),t.hut=(t.hut||0)-6)):t.bad<.15&&(t.sky="fair");let A=0,d=0,g=0,u=0,k=0;n.fill(0);for(let B of l){if(this.uid[B]<0)continue;A++;for(let D=0;D<H;D++)n[D]+=this.feel[B*H+D];for(let D=0;D<x;D++)n[H+D]+=this.need[B*x+D];d+=this.rich[B];let v=o-this.born[B];v>62&&g++,v<15&&u++,this.rich[B]<.2&&k++}let p=t.toil||0,Q=t.ate||0,I=t.cry||0,f=t.built||0;if(t.toil=t.ate=t.cry=0,!A){t.built=0;return}for(let B=0;B<n.length;B++)n[B]/=A;d/=A,t.rich=d,t.old=g/A,t.young=u/A,t.poor=k/A,t.n=A,t.luck=(t.luck||0)*.94+.1*r.bell(),t.store=(t.store||0)*.995;let m=1-ke(.7,a[S.shelter]*.1),c=(1.06+.1*a[S.grow]+.06*a[S.turn]+t.store)*(1-.35*t.bad*m)*(1+.45*J(t.luck,-1,.6)),E=t.bread;if(t.bread=J(t.bread+(p*.95*c-Q*.92)/A*.8-.004),t.bread>.42&&(t.hungry=0),t.bread<.14){let B=null;for(let v of this.ward)v.open&&v.d!==i&&v.bread>.6&&(!B||v.bread*(.4+v.trust)>B.bread*(.4+B.trust))&&(B=v);B&&r.r()<B.trust*(.5+.1*a[S.carry])?(B.bread-=.22,t.bread+=.3,t.trust=J(t.trust+.08),o-(t.fed||-9)>6&&(t.fed=o,this.note("loaves",2,{d:B.d,e:i}),this._warm(B.d,i,.35))):!t.hungry&&o-(t.starved||-9)>7&&(t.hungry=1,t.starved=o,this.note("hunger",1.7,{d:i}),this.wave(i,y.anger,.25),this.wave(i,y.fear,.15))}if(t.rust>0)if(t.rust*=.8-.03*a[S.heal],t.rust<.03)t.rust=0,this.note("healed",1.4,{d:i,k:t.ail,for:+(o-t.ill).toFixed(1),lost:t.ail==="rust"?this.sum.died-t.lost:0}),t.ail==="rust"&&this.sum.died-t.lost>6&&(t.mourn={y:o,why:"rust"});else for(let B of this.ward)B.open&&B!==t&&!B.rust&&(B.d%12===i%12||Lo(B.d%12-i%12)===1)&&r.r()<.1*t.rust/(1+.4*a[S.heal])&&(B.rust=.3*r.range(.5,1),B.ail=t.ail,B.ill=o,B.lost=this.sum.died,this.note("rustto",1.2,{d:B.d,from:i,k:t.ail}));else r.r()<.0011*(1+t.bad)*(1+A/500)&&(t.ail=r.weigh(["rust","yawns","giggles","slow","lost","echo"],B=>({rust:1.1,yawns:.7,giggles:.7,slow:.6,lost:.6,echo:.5})[B]),t.rust=r.range(.25,.7),t.ill=o,t.lost=this.sum.died,this.note("rust",t.ail==="rust"?2.4:2,{d:i,k:t.ail}),this.wave(i,t.ail==="giggles"?y.joy:y.fear,t.ail==="rust"?.3:.15));if(t.rust)if(t.ail==="giggles")this.wave(i,y.joy,.15*t.rust);else if(t.ail==="yawns"||t.ail==="slow")for(let B of l)this.uid[B]>=0&&(this.need[B*x]=ke(1,this.need[B*x]+.2*t.rust));else t.ail==="lost"?t.push[S.remember]=ke(1.2,t.push[S.remember]+.1):t.ail==="echo"&&(t.push[S.speak]=ke(1.2,t.push[S.speak]+.1));t.trust+=.05*(J(.34+.55*n[y.joy]+.3*n[y.love]-1.5*n[y.anger]-.6*n[y.fear]-.5*zt(0,.4-t.bread)-.8*I/A)-t.trust),t.mood=J(.5+.8*n[y.joy]+.3*n[y.love]-.9*n[y.grief]-.6*n[y.fear]-.6*n[y.anger]);let w=t.need,C=(B,v)=>{w[B]+=.25*(J(v-.045*a[B])-w[B]),t.push[B]*=.93},b=H;if(C(S.shine,.3+.35*h+.6*n[y.fear]),C(S.ring,.3+.45*(.6-n[y.joy])),C(S.turn,.25+1.1*p/A+.3*t.poor),C(S.carry,.25+.4*A/350+(i<12?0:.15)),C(S.remember,.2+1.3*n[y.grief]+.5*t.old),C(S.count,.15+.35*A/400+.045*this.K),C(S.grow,.2+.9*(1-t.bread)),C(S.fly,.15+.4*ke(1,this.wait/60)+.5*n[b+3]),C(S.heal,.2+2*t.rust+.5*n[y.grief]+.3*t.old),C(S.copy,.25+.5*t.poor+.03*this.K),C(S.see,.2+.7*n[y.wonder]+.5*n[y.fear]+.5*t.sign),C(S.choose,.2+1.3*n[y.anger]+.45*(1-t.trust)+.02*this.K),C(S.speak,.25+.7*n[y.lonely]+.3*n[b+2]),C(S.dream,.15+.7*n[b+3]+.4*n[y.wonder]),C(S.shelter,.2+.8*t.bad),C(S.bind,.2+.9*n[y.lonely]+.5*(1-t.trust)),this._spread(t,r),I/A>.055?(t.rage=(t.rage||0)+1,t.rage===2&&this.note("march",2.2,{d:i,m:I,why:t.bread<.35?"bread":t.poor>.5?"work":t.trust<.4?"rule":this.wait>40?"seconds":"all"}),t.rage>=4&&(t.rage=0,this._turnover(t,r,o))):t.rage>0&&(t.rage-=.5),t.work>=0){let B=this.work(t.work);o-B.y0>5+B.size*6&&B.done<B.cost*.75?(B.gone=+o.toFixed(2),B.left=+(B.done/B.cost).toFixed(2),t.work=-1,t.trust=J(t.trust-.05),this.note("abandoned",1.8+B.size*.25,{d:i,o:B.id,left:B.left})):f&&r.r()<.012?(B.done*=.88,B.slow++,this.note("mishap",1.1+B.size*.12,{d:i,o:B.id,v:r.int(8)})):o-B.y0>1&&r.r()<.05&&this._push(t,8,.4)}else r.r()<.5&&this._propose(t,r,o);i>=12&&this._house(t,r,o),t.built=0,this.sure=0,r.r()<.012&&this._strain(t,r,o)}function qr(t,e,o){for(let i=0;i<Ie;i++)t.share[i*R+e]+=t.n*.02*o*(i>1&&i<6?1:.3)}function Zr(t,e,o){for(let i of this.quarrels)!i.end&&(i.a===t&&i.b===e||i.a===e&&i.b===t)&&(i.heat-=o)}function Xr(t,e,o){let i=this.ward.filter(d=>d.open&&d.d!==t.d&&d.n>20);if(!i.length||t.n<20)return;let r=i.filter(d=>d.d%12===t.d%12||Lo(d.d%12-t.d%12)%10===1),a=e.pick(r.length&&e.yes(.75)?r:i);if(this.quarrels.find(d=>!d.end&&(d.a===t.d&&d.b===a.d||d.a===a.d&&d.b===t.d))||this.quarrels.filter(d=>!d.end).length>4)return;let l=this.ideas.filter(d=>!d.dead&&d.ad[t.d]>.3&&d.ad[a.d]>.3&&(d.d===t.d||d.d===a.d))[0],s=this.faiths.find(d=>!d.dead&&d.at[t.d]/t.n>.3&&d.at[a.d]/a.n<.08),h=e.weigh(["bread","idea","faith","noise","word","line","nothing"],d=>({bread:Lo(t.bread-a.bread)*2,idea:l?.8:0,faith:s?1.2:0,noise:.25,word:.3+this.tongue.worn.length*.05,line:t.d>=12&&a.d>=12?.6:.1,nothing:.35})[d]);if(e.r()<(t.trust+a.trust)*.42)return;let A={a:t.d,b:a.d,y:+o.toFixed(1),end:0,why:h,id:l?.id,f:s?.id,heat:.6+e.r()*.8,v:e.int(6)};this.quarrels.push(A),this.wave(t.d,y.anger,.12),this.wave(a.d,y.anger,.12),this.note("quarrel",2.1,{d:t.d,e:a.d,why:h,id:A.id,f:A.f,v:A.v})}function $r(t,e,o){let i=[0,0,0,0,0],r=this.folk[t.d];for(let s of r)for(let h=0;h<N;h++)i[h]+=this.view[s*N+h]/r.length;let a=t.rule?t.rule.r:0,n=e.weigh(yi.map((s,h)=>h),s=>s===a?0:[1.2-i[1],.6+i[2]*1.6,.5+i[4]*.6,t.avg[y.anger]*2,1.4*(1-t.bread),.8,.3+i[1]*.8,.6,.25+(1-i[2])*.6,.25,.3*(1-i[2]),.6+i[2]*.4,this.lv[S.choose]>3.2?1.6:0][s]),l=e.int(ki.length);t.rule={r:n,m:l,y:+o.toFixed(1)},t.trust=J(t.trust+.25);for(let s of r)this.uid[s]>=0&&(this.feel[s*H+y.anger]*=.4);this.note("rule",2.8,{d:t.d,rule:[n,l],old:a})}var _r=[["lamp",t=>t[S.shine]>1.7,4],["names",t=>t[S.remember]>1.7,4],["law",t=>t[S.choose]>1.7,4],["score",t=>t[S.ring]>1.9,4],["far",t=>t[S.carry]>2.7,4],["garden",t=>t[S.grow]>2.4,4],["print",t=>ke(t[S.copy],t[S.speak])>1.7,5],["engine",t=>t[S.turn]>2.6,4.5],["physic",t=>t[S.heal]>2.7,5],["line",t=>ke(t[S.bind],t[S.speak])>2.5,5.5],["lens",t=>t[S.see]>2.8&&t[S.count]>1.6,7.5],["wings",t=>t[S.fly]>2.4,6],["sums",t=>ke(t[S.count],t[S.choose])>2.9,5],["plenty",t=>t[S.grow]>3.6,5],["dream",t=>t[S.dream]>3.9,5.5],["window",t=>t[S.see]>4.5&&t[S.remember]>2.6,9],["ship",t=>t[S.fly]>3&&t[S.carry]>2&&t[S.shelter]>.7,8]];function es(t){let e=this.y,o=this.D.key(89,t),i=this.lv,r=0,a=-1,n=0,l=0,s=0,h=0,A=0,d=0,g=0,u=0,k=0,p=0,Q=new Map;for(let f=0;f<this.cap;f++){if(this.uid[f]<0)continue;l++,this.dist[f]>=12&&s++;let m=e-this.born[f];this.born[f]<0&&r++,m<15&&h++,m>n&&(n=m,a=f),this.fame[f]*=.955,A+=this.feel[f*H],d+=this.feel[f*H+1],p+=this.feel[f*H+2],g+=this.feel[f*H+3],u+=this.feel[f*H+4],k+=this.feel[f*H+5],m<8&&Q.set(this.given[f],(Q.get(this.given[f])||0)+1),!this.trade[f]&&m>15&&(this.trade[f]=this._trade(f,o.key(125,this.uid[f])))}o.key(90,t),this._levels(),this.K=ke(14,this.K+this.brisk()*(.008+.003*(i[S.remember]+i[S.copy]+i[S.speak]))*(1-this.K/15)+(this.mind&&!this.mind.off?.1:0)),this.popular=[...Q].filter(f=>f[1]>2).sort((f,m)=>m[1]-f[1]||(f[0]<m[0]?-1:1)).slice(0,6).map(f=>f[0]),this._believe(t),this.hist.push([t+1,l,s,this.sum.born,this.sum.died,this.sum.wed,h,+(A/l).toFixed(3),+(d/l).toFixed(3),+(p/l).toFixed(3),+(g/l).toFixed(3),+(u/l).toFixed(3),+(k/l).toFixed(3),+this.K.toFixed(2),this.ideas.reduce((f,m)=>f+(m.dead?0:1),0),this.works.reduce((f,m)=>f+(m.y1&&!m.gone?1:0),0),this.homes.reduce((f,m)=>f+(m.gone?0:1),0),+this.wit().toFixed(2)]);for(let[f,m,c]of _r)if(this.firsts[f]===void 0&&m(i)&&this.first(f)){this.note("leap",c,{k:f}),f==="lens"?this._sign("keeper",-1,.95,9):f==="window"?this._sign("eye",-1,1,9):this.wave(-1,y.wonder,.3);break}if(e>40){for(let[f,m]of[["few",100],["ten",10],["one",1],["none",0]])if(r<=m&&this.first("last"+f)){this.note("lasts",{few:3,ten:4,one:6.5,none:8}[f],{k:f,n:f==="one"?[this.name(this._oldestFirst())]:void 0});break}}n>100&&n>(this.firsts.age||100)+3&&(this.firsts.age=n,this.note("oldest",1.8,{d:this.dist[a],p:[this.uid[a]],n:[this.name(a)],age:Ft(n)}),this.fame[a]+=1);for(let f of[6e3,5e3,4e3])if(l>=f){this.first("pop"+f)&&this.note("pop",3,{m:f});break}for(let f of[2e3,1e3,500,250,100,20])if(s>=f){this.first("out"+f)&&this.note("outside",2+ts(f),{m:f});break}if(t%9===8&&e>14){let f=this.tongue.wear(o,e);f&&this.note("sound",2,{why:f.why,ex:f.ex,m:f.n})}this._habits(t,o);for(let f of this.quarrels)if(!f.end&&(f.heat-=.08+.12*o.r(),f.heat<=0||e-f.y>25)){f.end=+e.toFixed(1);let m=this.ward[f.a];m.made={e:f.b},this.ward[f.b].trust=J(this.ward[f.b].trust+.1),m.trust=J(m.trust+.1),this.note("peace",2.2,{d:f.a,e:f.b,why:f.why,for:Ft(e-f.y),v:o.int(6)})}if(this.wait*=.7,this.mind&&this._think2(t,o),this._turn(t,o),this.first("y"+t)&&this.firsts.ship!==void 0&&this.port&&this._ships(t,o),this.ships.length&&this._far(t),delete this.firsts["y"+t],this._forget(e),o.key(92,t),o.yes(.55)){let f=o.weigh(["eye","cat","keeper","arrow","lume","still","hand","word","thirteen","spring","nobody"],m=>({eye:1.6,cat:1.8,keeper:1.4,arrow:.9,lume:.8,still:.5,hand:.9,word:.35,thirteen:.5,spring:.7,nobody:.5})[m]);this._sign(f,o.yes(.35)?-1:o.pick(this.ward.filter(m=>m.open)).d,o.range(.25,.8),o.int(8))}}var ts=t=>(t<100?1:t<1e3?2:3)*.8;function os(){for(let t=0;t<this.cap;t++)if(this.uid[t]>=0&&this.born[t]<0)return t;return 0}function is(t,e){let o=e.r(),i=this.at.get(this.pa[t])??this.at.get(this.ma[t]);if(o<.34&&i!==void 0&&this.trade[i])return this.trade[i];let r=this.ideas.filter(n=>!n.dead&&n.now>.25);if(o<.62&&r.length){let n=e.pick(r);return e.pick(["maker of","tuner of","mender of","seller of","apologist for","inspector of","one of the last to understand"])+" "+n.name}if(o<.74&&this.faith[t]>=0)return e.pick(["bell-puller of","treasurer of","sweeper to","reader for","sceptic, paid by"])+" "+this.faiths[this.faith[t]].name;let a=this.works.filter(n=>n.y1&&!n.gone&&n.d===this.dist[t]);return o<.84&&a.length?e.pick(["keeper of","guide to","night watch at","window cleaner to"])+" the "+e.pick(a).name:_e[e.int(_e.length)][2]||"between trades"}function as(t,e){let o=new Float64Array(Ie*R),i=new Float64Array(Ie);for(let r of this.ward)if(r.open&&r.n>25)for(let a=0;a<Ie;a++){let n=0;for(let l=0;l<R;l++)n+=r.share[a*R+l];for(let l=0;l<R;l++)o[a*R+l]+=r.share[a*R+l]/n;i[a]++}for(let r of this.ward)if(!(!r.open||!(r.n>25)))for(let a=0;a<Ie;a++){let n=0;for(let l=0;l<R;l++)n+=r.share[a*R+l];for(let l=0;l<R;l++){if(l===0||l===2)continue;let s=a*R+l,h=r.share[s]/n,A=(o[s]-h)/zt(1,i[a]-1),d=h>.13&&h>1.4*A+.025;r.run[s]=d?ke(40,r.run[s]+1):zt(0,r.run[s]-1);let g=this.customs.find(u=>!u.end&&u.d===r.d&&u.b===a&&u.a===l);r.run[s]>=3&&!g&&!this.customs.some(u=>u.d===r.d&&u.a===l&&t-u.y<16)?(g={id:this.customs.length,d:r.d,b:a,a:l,y:t-2,end:0,name:Le(this.word(["night","dawn","bread","work","noon","long","dusk","late"][a]+" "+["rest","work","eat","talk","walk","look","pray","tinker","build","teach","dance","shout"][l]))},this.customs.push(g),this.note("custom",2.1,{d:r.d,c:g.id,x:+h.toFixed(2),o:+A.toFixed(2)})):g&&r.run[s]===0&&(g.end=t,this.note("lapsed",1.2,{d:r.d,c:g.id,for:t-g.y})),g&&!g.end&&(r.share[s]+=r.n*.1)}}}function rs(t){for(let[o,i]of this.gone){if(t-i.d<30)break;if(i.fame>2.2||i.stone)continue;let r=!1;for(let a of i.kin||[])this.at.has(a)&&(r=!0);!r&&t-i.d>60&&this.gone.delete(o)}let e=t-50;this.log.length>9e3&&(this.log=this.log.filter(o=>o.w>=1.5||o.y>e))}function ss(t,e,o){this.mind={y:+o.toFixed(2),w:t.id,name:this.word("mind"),lev:1,trust:.55,off:0,q:0,mood:e.int(5)};for(let i=0;i<this.cap;i++)this.uid[i]>=0&&(this.stir(i,y.wonder,.7),this.stir(i,y.fear,.4*(1-this.trait[i*T+2])));this.note("mind",10,{d:t.d,o:t.id,n:[t.who],p:[t.by]}),this._sign("mind",-1,1,9)}function ns(t,e){let o=this.mind,i=this.y;if(o.off){i-o.off>6&&e.yes(.1)&&(this.note("mindback",6.5,{for:Ft(i-o.off)}),o.off=0,o.trust=.5);return}o.lev*=1.045+.02*o.trust;let r=0,a=0,n=0;for(let s=0;s<this.cap;s++)this.uid[s]>=0&&(r+=this.view[s*N+4]+this.view[s*N+1],a+=this.feel[s*H+y.fear],n++);o.trust=J(o.trust+.05*(r/n/2-.45)-.15*a/n+.02*e.bell());let l=i-o.y;if(l>2&&e.yes(.35)&&(o.q++,this.note("asks",3+ke(2,o.lev*.2),{v:e.int(40),k:o.q,lev:+o.lev.toFixed(2)})),l>8&&o.trust<.24&&e.yes(.25)){o.off=+i.toFixed(2),this.note("mindoff",7.5,{for:Ft(l),v:e.int(4)}),this.wave(-1,y.grief,.2);return}for(let[s,h,A]of[["heals",1.6,6],["sings",2.2,6],["draws",3,7],["writes",4.2,8],["smaller",6,10],["asksyou",9,9.5],["joins",14,10]])if(o.lev>h&&this.first("mind"+s)){if(this.note("mindacts",A,{k:s}),s==="heals")for(let d of this.ward)d.rust=0;s==="writes"&&this._sign("word",-1,1,9),this.wave(-1,y.wonder,.5);break}}var ls=[.66,.068,.031,.135,.03,.255];function hs(t){let e=this.ages[this.ages.length-1],o=this.hist.filter(f=>f[0]>e.y),i=Math.max(1,o.length),r=[],a=(f,m)=>{f>0&&r.push([f,m])},n=this.works.filter(f=>f.y1>e.y),l={};for(let f of n)l[f.kind]=(l[f.kind]||0)+f.size;for(let f in l)a(l[f]/Math.max(6,n.reduce((m,c)=>m+c.size,0))*2.2,"the Age of "+{temple:"Temples",shrine:"Little Shrines",memorial:"Memorials",tower:"Towers",school:"Schools",stage:"the Stage",market:"Markets",gate:"Gates",bridge:"Bridges",stair:"Stairs",garden:"Gardens",machine:"Machines",mill:"Mills",port:"Departures",beacon:"Beacons",mind:"the Great Sum"}[f]);let s=this.faiths.filter(f=>!f.dead).sort((f,m)=>m.n-f.n)[0];s&&a(s.n/Math.max(1,this.at.size)*1.8,"the Century of "+s.name);let h=this.ideas.filter(f=>f.wide>e.y).sort((f,m)=>m.peak*m.lev-f.peak*f.lev||f.id-m.id)[0];h&&a(.55,"the Age of the "+Le(h.thing));let A=[0,0,0,0,0,0];for(let f of o)for(let m=0;m<6;m++)A[m]+=f[7+m]/i;let d=A.map((f,m)=>f/ls[m]-1),g=d.indexOf(Math.max(...d));a(d[g]*2.2,["the Glad Years","the Years of Grief","the Anxious Years","the Angry Years","the Astonished Years","the Tender Years"][g]);let u=this.log.filter(f=>f.t==="rust"&&f.k==="rust"&&f.y>e.y).length,k=this.quarrels.filter(f=>f.y>e.y).length,p=this.ships.filter(f=>f.y>e.y).length;a(u/i*9,"the Rusty Years"),a(k/i*1.1,"the Years of the Raised Voice"),a(p/i*2.2,"the Going Away"),a(.12,"the Years Nobody Wrote Down");let Q=new Set(this.ages.map(f=>f.name));for(let f of r)Q.has(f[1])&&(f[0]*=.25);r.sort((f,m)=>m[0]-f[0]);let I=r[0][1];if(Q.has(I)){let f=I.replace(/^the /,""),m=this.ages.filter(c=>c.name.endsWith(f)).length;I=`the ${["","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth","Ninth","Tenth"][m]||m+1+"th"} ${f}`}return I}function As(t,e){let o=this.ages[this.ages.length-1];this.ages.length>1&&(o.name=this._era_(t)),o.end=+t.toFixed(1),this.ages.push({y:+t.toFixed(1),name:""}),this.note("age",4.4,{name:o.name,for:Ft(t-o.y),why:e})}function ds(t,e){let o=this.y,i=this.ages[this.ages.length-1],r=this.turn;if((this.ages.length===1?o>12:o-i.y>34&&e.yes(.05))&&this._close(o),o-r.y<130||this.K<11||!e.yes(.012))return;r.y=+o.toFixed(1),r.n++;let a=e.weigh(["forget","goes","waking","quiet"],n=>({forget:1.2,goes:this.mind&&!this.mind.off&&this.mind.lev>5?1.4:0,waking:.7,quiet:.8})[n]);if(this._close(o,a),r.k=a,a==="forget"){this.K*=.45;let n=this.ideas.filter(l=>!l.dead);for(let l of n)e.yes(.55)&&(l.dead=+o.toFixed(1));r.lost=["wings","line","engine","print","physic","lens","sums"].filter(l=>this.firsts[l]!==void 0&&e.yes(.6)).slice(0,3);for(let l of r.lost)delete this.firsts[l];for(let l=0;l<Me;l++)this.lv[l]*=.55}else if(a==="goes"){this.minds.push({name:this.mind.name,y:this.mind.y,end:+o.toFixed(1),q:this.mind.q});for(let l in this.firsts)l.startsWith("mind")&&delete this.firsts[l];let n=this.work(this.mind.w);r.name=this.mind.name,n&&(n.gone=+o.toFixed(2)),this.mind=null,this.K*=.6,this.wave(-1,y.grief,.4),this.wave(-1,y.lonely,.4)}else if(a==="waking"){for(let n=0;n<this.cap;n++)if(this.uid[n]>=0){this.conv[n]*=.4,this.feel[n*H+y.wonder]=1,this.feel[n*H+y.anger]=0;for(let l=0;l<N;l++)this.view[n*N+l]=J(this.view[n*N+l]+.25*e.bell())}}else{for(let n of this.ward)n.share.fill(1),n.rage=0;this.wave(-1,y.joy,.3),this.K*=.85}this.note("turning",9,{k:a,lost:r.lost,name:r.name,m:this.at.size})}function gs(t,e){if(this.y-this.firsts.ship<.5||this.ships.length&&!e.yes(J(.5+.08*(this.lv[S.fly]-4),.3,.8)*J((this.at.size-5350)/500,.12,1)))return;let o=e.pick(this.ward.filter(h=>h.d>=12&&h.n>40));if(!o)return;let i=this.folk[o.d].filter(h=>this.uid[h]>=0&&this.y-this.born[h]<55),r=i.reduce((h,A)=>this.trait[A*T+2]+this.view[A*N+3]>this.trait[h*T+2]+this.view[h*N+3]?A:h,i[0]);if(r===void 0)return;let a=[r],n=h=>h!==void 0&&!a.includes(h)&&this.uid[h]>=0;for(let h of i){if(a.length>28)break;if(n(h)&&this.trait[h*T+2]+this.view[h*N+3]>1.25){a.push(h);let A=this.at.get(this.mate[h]);n(A)&&a.push(A);for(let d of i)n(d)&&this.y-this.born[d]<16&&(this.pa[d]===this.uid[h]||this.ma[d]===this.uid[h])&&a.push(d)}}if(this.you?.told&&this._aboard(a,o),a.length<8)return;let l=this.ships.length,s=Le(this.word("world "+["far","new","quiet","light","bread","other","high","last"][e.int(8)]+" "+l));this.ships.push({id:l,y:+this.y.toFixed(2),d:o.d,name:s,m:a.length,lead:this.name(a[0]),u:this.uid[a[0]],f:this.faith[a[0]],cols:o.cols,taste:Array.from(o.taste,h=>+h.toFixed(2))}),this.note("ship",l?3.2:9,{d:o.d,s:l,m:a.length,n:[this.name(a[0])],p:[this.uid[a[0]]]}),this.on&&this._on("ship",this.ships[l],a);for(let h of a){let A=this.uid[h];this.recall(h,"left",3,l),this.gone.set(A,{g:this.given[h],n:this.name(h),b:+this.born[h].toFixed(1),d:+this.y.toFixed(1),at:o.d,slot:h,pa:this.pa[h],ma:this.ma[h],fame:+this.fame[h].toFixed(1),kids:this.kids[h],ship:l}),this.faith[h]>=0&&this.faiths[this.faith[h]].n--;let d=this.at.get(this.mate[h]);d!==void 0&&!a.includes(d)&&(this.mate[d]=-1,this.stir(d,y.grief,.7),this.recall(d,"sailed",2.5,this.name(h))),this.at.delete(A),this.uid[h]=-1,this.mate[h]=-1}}function cs(t){let e=this.y,o=this.ships,i=this.D.key(95,t);for(let n=0;n<ke(o.length,vt.length);n++)jt(...vt[n],o)<=e&&this.first("arr"+n)&&(this.note("arrived",n?2.7:8.5,{s:n,c:vt[n],v:i.int(60)}),n||this.wave(-1,y.joy,.4),this.wave(-1,y.wonder,n?.08:.5));let r=Fi(e-1.5,o,4);r.length&&i.yes(.55)&&this.note("letter",2.3,{c:i.pick(r),v:i.int(9973)});let a=vi(e,o).n;for(let n=10,l=4;n<=a&&n<1e15;n*=10,l+=.4)this.first("lit"+n)&&this.note("worlds",l,{m:n})}var us=["lights","quiet","bread","letter","argue","try","feast","school","play","law","nothing","name","forbid"];function ws(t){let e=this.y,o=this.D.key(78,t.id|0,1);this.heard.push({id:t.id,y:+e.toFixed(2),t:t.t}),this.heard.length>60&&this.heard.shift(),this.first("news")&&this.note("paper",6.5,{i:t.id}),this.note("news",1.2+1.2*t.w,{i:t.id,x:t.t}),this.sparks.push({id:t.id,name:t.t,p:t.p,t:t.thing,w:t.w,y:e}),this.sparks.length>14&&this.sparks.shift();for(let l in t.p)for(let s of this.ward)s.push[S[l]]=ke(1.2,s.push[S[l]]+.2*t.w*t.p[l]);t.tone<0?(this.wave(-1,y.grief,.1*t.w*-t.tone*(t.grave?1.6:1)),this.wave(-1,y.fear,.08*t.w*-t.tone)):(this.wave(-1,y.joy,.1*t.w*t.tone),this.wave(-1,y.wonder,.1*t.w)),t.w>.6&&this._sign("far",-1,.2+.4*t.w,t.grave?11:10,t.id);let i=this.ward.filter(l=>l.open&&l.n>12),r=o.weigh(i,l=>.2+l.mood*(t.tone>0?1:.4)+l.avg[y.wonder]+l.trust*.5),a=t.t==="curious"?o.pick(["copy","doubt","plaque","pupils","tune","worry","better"]):t.grave?o.weigh(["lights","quiet","bread","letter","name"],l=>({lights:1.4,quiet:1,bread:.4+r.bread,letter:.7,name:.4})[l]):o.weigh(us,l=>({lights:t.tone<-.2&&!["law","power","money","machine"].includes(t.t)?.8:.03,quiet:t.tone<-.2?.4:.05,bread:t.tone<-.1?.5*r.bread:.05,letter:.4,argue:t.t==="power"||t.t==="law"||t.t==="money"?1.3:.3,try:t.no?.3:t.tone>-.2?t.t==="law"||t.t==="power"||t.t==="money"?.12:1+this.K*.1:.1,feast:t.tone>.3?1.2:0,school:.4+r.young,play:t.t==="game"?2.5:0,forbid:t.no?1.8:0,law:t.t==="law"||t.t==="power"?.7:.1,nothing:.35,name:.12})[l]),n={d:r.d,i:t.id,r:a,v:o.int(6)};if(a==="lights"||a==="quiet"){r.trust=J(r.trust+.04),this._push(r,5,2);for(let l of this.folk[r.d])this.uid[l]>=0&&(this.feel[l*H+y.grief]*=.85);t.grave&&o.yes(.12)&&!r.mourn&&(r.mourn={y:e,why:"news",x:t.id})}else if(a==="bread")r.bread=zt(.1,r.bread-.08),r.trust=J(r.trust+.08);else if(a==="argue"){this._push(r,3,2),this.wave(r.d,y.anger,.06);for(let l of this.folk[r.d])for(let s=0;s<N;s++)this.view[l*N+s]=J(.5+(this.view[l*N+s]-.5)*1.06)}else if(a==="feast"||a==="play")this._push(r,10,3),this.wave(r.d,y.joy,.25);else if(a==="school"||a==="pupils")this.K+=.01;else if(a==="copy"||a==="better")this.sparks[this.sparks.length-1].w*=1.8,this._push(r,7,2),this.stir(this.folk[r.d][0]??0,y.wonder,.4);else if(a==="tune")this._push(r,10,2),this.wave(r.d,y.joy,.1);else if(a==="worry")this.wave(r.d,y.fear,.05);else if(a==="try"){let l=this.sparks[this.sparks.length-1];l.w*=1.6,this._push(r,7,2.5)}this.note("answer",1.6+t.w*.8+(t.grave?.4:0),n),this.on&&this._on("news",t)}var Zo={};At(Zo,{DAY:()=>Un,_read:()=>Kn,_sleep:()=>Jn,deed:()=>Nn,fork:()=>Gn,hear:()=>Hn,load:()=>Ao,save:()=>Tn});var no={};At(no,{LAWS:()=>st,TELL:()=>Ia,_ask:()=>Mn,_on:()=>In,arm:()=>so,decree:()=>Qn});var vo=["a mustard seed","a peppercorn","the head of a pin","a glass bead","half a lentil","a ball bearing that nobody had asked for","a grain of sago","a very small button without holes"],fs=["two matches","two rivets","a staple","an eyelet","a bent pin","the gap between two rulers"];var fe=(t,e)=>t.wardName(e),ms=["no","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"],He=t=>ms[t]||String(t),Fo=t=>t[0].toUpperCase()+t.slice(1),ct=t=>["","first","second","third","fourth","fifth","sixth","seventh","eighth","ninth","tenth"][t]||t+(t%10===1&&t%100!==11?"st":t%10===2&&t%100!==12?"nd":t%10===3&&t%100!==13?"rd":"th"),ne=(t,e,o=0)=>t[(e.m*5+e.d*3+o)%t.length],qt=t=>t===1?"one point":He(t)+" points",Ct=t=>t===1?"one goal":t+" goals",ps=t=>({...t,h:Ri(t.h),t:Ri(t.t)}),Ri=t=>t.replace(/(^|[.!?] )([a-z])/g,(e,o,i)=>o+i.toUpperCase()),ys={league:(t,e)=>({i:"star",h:`${e.n[0]||"A child"} has invented a game`,t:`It is called ${e.name}. One needs ${e.s} people, ${vo[e.b]}, and ${fs[e.g]} to aim at. ${e.n[0]?`${e.n[0]} is ${e.age} and explained it in one breath`:"It was explained in one breath"}. By the evening ${e.m} wards had a team, and nobody had asked what it was for.`}),leagueback:(t,e)=>({i:"star",h:`Somebody has found ${vo[e.b]}`,t:`It lay behind a cupboard in ${fe(t,e.d)}. ${e.n[0]} asked what it was for. The oldest people in the street looked at each other. For ${e.gone} years nobody had played ${e.name}, which ${e.n[1]} thought of in year ${e.y0}; now ${e.m} wards have a team again, of ${He(e.s)}, and rules that are nearly the same.`}),leagueend:(t,e)=>({i:"moon",h:"Nobody came to the final",t:`${fe(t,e.d)} won it for the ${ct(e.c)} time${e.run>2?` and the ${ct(e.run)} running`:""}, in front of the family of the goalkeeper. ${e.name} was played for ${e.m} seasons. ${vo[e.m%8===0?0:e.m%8].replace(/^./,o=>o.toUpperCase())} has been put away in a drawer. Everybody says it is only for the winter.`}),cup:(t,e)=>{let o=fe(t,e.d),i=fe(t,e.r),r=e.n[0],a=e.n[1],n=e.x===e.d,l=e.mar===0?"on goals, after everybody had counted twice":`by ${qt(e.mar)}`,s=ne([`${o} win the cup`,`The cup goes to ${o}`,`${o} are champions`,`It is ${o}`,`The cup is in ${o}`],e),h;return e.one?(s=`The first cup goes to ${o}`,h=`It is an egg cup. ${r}, who is ${e.age}, carried it through the ward in both arms, and it was put down in the square, where it will be in the way for generations. ${i} came second and have asked to see the rules.`):e.last?(s=`${o} were last a year ago`,h=`Now they have won it, ${l}. Nothing had changed, says ${r}, except that ${n&&a!==r?`${a} had turned up`:"they had stopped reading the table"}. ${i}, second, are said to be thinking it over.`):e.fresh?h=ne([`For the first time in ${e.m} seasons. ${r} is ${e.age} and had a grandparent who said it would never happen, and who has had to be told gently.`,`They had never won it before. ${i} sent a card. ${o} have ${Ct(e.g)} by ${a} to thank${n?"":", although those were scored for somebody else"}, and a great deal of rope.`,`The first in the history of the ward. There was no shelf for it. There is one now, and ${r} walks past it several times a day.`,`Nobody in ${o} knew what one does next. They carried ${r} as far as the bridge, and then everybody had to think.`],e,1):e.mar===0?h=ne([`On goals. ${o} and ${i} had ${e.pts} points each. ${r} has said that ${i} were better, and has been asked by ${o} not to say it again.`,`Level with ${i} at ${e.pts}, and ahead by goals. In ${i} they have gone through the whole season again, minute by minute, and found the minute.`,`${i} had already ordered the soup. Then it was counted once more, and it was ${o}, on goals.`],e,2):e.run>=3?h=ne([`For the ${ct(e.run)} time running. ${i} were second, ${qt(e.mar)} behind. In the other wards people have begun to take up gardening.`,`Again. That is ${He(e.run)} in a row and ${He(e.c)} altogether. ${r} says it does not get dull. ${r} is alone in this.`,`The ${ct(e.run)} in succession, ${l}. Somebody has written "somebody else, please" on the wall behind the goal, in very good handwriting.`,`${Fo(He(e.run))} years without a break. The cup has not been moved; it has only been dusted.`],e,3):h=ne([`${Fo(l)} ahead of ${i}. ${r}, ${e.age}, lifted it and could not get it down again.`,`${e.pts} points, and ${i} second. The most goals were scored by ${a}: ${e.g}${n?"":`, for ${fe(t,e.x)}, who came nowhere`}.`,`${i} had led since the spring. ${r} says one should never lead since the spring.`,`It was decided ${l}. In ${o} the lamps stayed on for two nights, and the bakery was forgiven everything.`,`Their ${ct(e.c)}. ${r} thanked ${e.age>27?"both knees":"their parents"}, the ward, and the goalpost on the left.`,`${i} were ${qt(e.mar)} short. They have worked out where they lost them: on a wet afternoon, against people who did not even want them.`,`${r} has played for them all along and has scored ${e.cg} in ${e.age-16>0?`${He(ks(e.age-16))} years`:"a year"}. Now there is a biscuit of that name.`,`Second were ${i}, who clapped. It is still being discussed in ${i} whether one should have.`,`${a} scored ${e.g} this season${n?" and had to be taken home on somebody's shoulders, waving at people who were asleep":`, but not for ${o}`}. The margin: ${qt(e.mar)}.`,`Won ${l}. A child asked ${r} for the shoes. ${r} walked home in socks.`,`That makes ${He(e.c)}. The museum in ${o} has put the ball under glass and has had to take it out again for training.`],e,4),{i:"star",h:s,t:h}},derby:(t,e)=>{let o=fe(t,e.d),i=fe(t,e.r),r=e.s.join(":");return{i:"news",h:ne([`${o} against ${i}: ${r}`,`${o} and ${i} have met`,`${r} between ${o} and ${i}`],e),t:e.v===0?ne(["The two wards are not speaking to each other. They have drawn, and on the way home some of them walked in the same direction.",`Nobody won, in a quarrel that nobody can explain any more either. ${e.n[0]} shook a hand by mistake and has not taken it back.`,"A draw. It was agreed afterwards, without a word, that this had been the fairest thing to happen between them for years."],e,1):e.v===2?ne(["The wards are not speaking to each other. After this they are not looking at each other either.",`${e.n[0]} waved to the losers. It was meant kindly. It has been entered into the quarrel as a separate point.`,"One of them has offered to lend the other a goalkeeper. This was the wrong thing to say."],e,2):ne(["They have been at odds for years. For one hour they shouted at each other about something that had rules, and several felt better.",`Close enough for both to say they had been the better ones. ${e.n[0]} decided it, and will be going the long way round to work for a while.`,"The quarrel has cooled a little. It is hard to hate people whose captain has just lost a shoe."],e,3)}},rout:(t,e)=>({i:"news",h:`${fe(t,e.d)} ${e.s[0]}, ${fe(t,e.r)} ${e.s[1]}`,t:ne([`Nobody has ever won by more. After the sixth ${fe(t,e.r)} asked whether it would be a help if they went home.`,"The highest there has been. The person with the chalk ran out of board and went on writing on a child.",`A record. The goalkeeper of ${fe(t,e.r)} has been given the day off, the week off, and a plant.`,`It has never been worse. At the end those behind the goal clapped for ${fe(t,e.r)}, and this, they say, was the worst part.`],e)}),transfer:(t,e)=>{let[o,i]=e.n,r=fe(t,e.d),a=fe(t,e.r);return{i:"bag",h:ne([`${o} will play for ${a}`,`${r} lose ${o}`,`${o} has said yes to ${a}`],e),t:ne([`${Ct(e.g)} for a ward that came nowhere: they were asked, and they thought about it for a whole night. They go on living in ${r}. The baker does not look up any more.`,`${i?`${i}, who is married to them, will go on standing at the other end, with the old scarf.`:"They have moved nothing but their shoes."} ${r} say that they are glad for them, and have said it to everybody in turn.`,`${r} had one good player. ${a} had a cup, and room. ${i?`At supper ${i} does not mention it, clearly.`:"It was the scarf that hurt."}`,`After ${Ct(e.g)} in one season. In ${r} a shop has taken a picture out of its window and put in a fern.`],e,1)}},lastgame:(t,e)=>({i:"moon",h:e.best?`Nobody has scored more than ${e.n[0]}`:ne([`${e.n[0]} has stopped`,`The last game of ${e.n[0]}`,`${e.n[0]} hands in the shoes`],e),t:ne([`${Ct(e.g)} since year ${e.y0}, ${e.c?`${He(e.c)} ${e.c===1?"cup":"cups"}`:"never a cup"}, and at ${e.age} a knee that can foretell the weather.`,`They are ${e.age}. In the last minute the others stood aside, all of them, the goalkeeper too. ${e.n[0]} missed. It is the only thing anybody will ever tell about them.`,`${Ct(e.g)}, and not one that they could describe afterwards. ${e.c?`Of the ${He(e.c)} ${e.c===1?"cup":"cups"} they say that it was heavy.`:"They have never held the cup. A child let them hold a tin one, and they held it properly."}`,`At ${e.age}, after ${Ct(e.g)}. On the next morning they went to the field at the usual time, and sat down, and it was quite nice to see it from there.`,"The ward wanted to retire the number. There had never been numbers. They have now introduced them, in order to retire one."],e,1)}),ruling:(t,e)=>({i:"book",h:["","The goal is made smaller","The goal is made wider","A draw is now worth nothing","One fewer on each side"][e.v],t:["",ne([`${e.x} goals a match were too many; people had begun to miss some while cheering for others. From next season it is narrower, by the width of a thumb. A child's.`,`${e.x} goals a match. Goalkeepers have asked for it in writing, in small letters, from a long way behind the ball.`],{m:0,d:0},e.c),ne([`${e.x} goals a match. There had been matches after which one could only talk about the weather. It is now wide enough for people to be ashamed.`,`Only ${e.x} goals a match. ${e.n[0]} had proposed a second ball instead. It was tried once. Nobody knows who won.`,`${e.x} a match, and falling: everybody has learned how to stand in the way. It is the ${ct(e.c)} time that somebody has had to move the goalposts, and by now they have wheels.`,"Goalkeepers have become too good. One of them had caught the ball, a hat and a pigeon, all in the same afternoon. The goal is now a hand wider.",`They count ${e.x} goals a match. The oldest supporters say it used to be more. They say that about soup as well, but this time somebody has looked it up.`],{m:0,d:0},e.c),"There were too many of them. Two wards are said to have agreed on theirs over supper, with a second helping.",`With ${He(e.s)} there is more room, and one can see everybody's face. It had become a little dull. This is the ${ct(e.c)} change to a set of rules that ${e.n[0]} calls perfect.`][e.v]}),referee:(t,e)=>({i:"star",h:`${Fo(e.n[0])} has been asked to referee`,t:"The mind saw everything: forty-one things in the first minute, all of them against the rules, most of them kind. It has asked whether it might just watch. There is a place for it now behind the goal, and people have begun to explain to it what is happening."})},Ro={};for(let[t,e]of Object.entries(ys))Ro[t]=(o,i)=>ps(e(o,i));function ks(t){return t<1?1:t}var{floor:Ut,min:Rt,max:ut,abs:Cs}=Math,Zt=7849,Es=t=>t<16?0:t<24?.68+.04*(t-16):t<30?1:ut(.3,1-.055*(t-30)),Jo=(t,e)=>Es(t.y-t.born[e])*(.1+.27*t.trait[e*T+5]+.15*t.trait[e*T+2]+.18*t.skill[e*R+10]+.12*t.skill[e*R+4]+.32*((j(t.uid[e],Zt,7)&1023)/1023)),Xt=(t,e,o)=>(e.sq[o]||[]).filter(i=>t.at.has(i)),Ui=(t,e,o)=>{let i=Xt(t,e,o),r=0;for(let a of i)r+=Jo(t,t.at.get(a));return r/e.side},Bs=(t,e,o)=>{let i=t.o.length,r=t.o.indexOf(e);if(r<0||i<4)return-1;let a=t.o[(r+1+o%12)%i];return a===e?-1:a},bs=t=>t.o.map(e=>[e,...t.t[e]||[0,0,0,0]]).sort((e,o)=>o[1]-e[1]||o[2]-o[3]-(e[2]-e[3])||o[2]-e[2]||e[0]-o[0]);function Uo(t,e){e.o=t.ward.filter(i=>i.open&&t.folk[i.d].length>40).map(i=>i.d),e.t={},e.sq={};let o={};for(let i in e.loan){let r=t.at.get(+i);if(r===void 0||!e.o.includes(e.loan[i])){delete e.loan[i];continue}(o[e.loan[i]]||=[]).push(r)}for(let i of e.o){e.t[i]=[0,0,0,0];let r=t.folk[i].filter(a=>!(t.uid[a]in e.loan)).concat(o[i]||[]).map(a=>[t.uid[a],Jo(t,a)]).filter(a=>a[1]>0).sort((a,n)=>n[1]-a[1]||a[0]-n[0]).slice(0,e.side);e.sq[i]=r.map(a=>a[0]);for(let[a]of r){let n=e.p[a];n?n[1]=0:e.p[a]=[0,0,0,Ut(t.y)]}}}function Ji(t,e){let o=t.D,i=-1,r=-1;for(let a=0;a<t.cap;a++){if(t.uid[a]<0)continue;let n=t.y-t.born[a];if(n<8||n>14)continue;let l=t.trait[a*T+5]+.4*t.trait[a*T+2]+t.uid[a]%97*1e-5;l>r&&(r=l,i=a)}return e.ball=o.int(8),e.goal=o.int(6),e.side=5+o.int(3),e.w=1,e.i=.6,e.on=1,e.from=Ut(t.y),e.g=[0,0,0],i>=0&&(e.by=t.uid[i],e.who=t.name(i),e.d=t.dist[i],t.fame[i]+=.6,t.recall(i,"league",3,`thought of ${e.name}`),t.stir(i,y.pride,.5)),i}var Ti={id:"league",k:40*3600,begin(t){t.D.key(Zt,1,0);let e={name:t.tongue.place(t.D),p:{},loan:{},n:{},run:[-1,0],cups:[],hall:[],was:[],ruled:0,gone:0},o=Ji(t,e);return Uo(t,e),t.note("league",7.5,{d:e.d,p:o>=0?[e.by]:[],n:[e.who],name:e.name,b:e.ball,g:e.goal,s:e.side,age:o>=0?Ut(t.y-t.born[o]):9,m:e.o.length}),e},month(t,e,o,i){if(!e.on)return;let r=Bs(e,o.d,i),a=o.d;if(r<0)return;let n=t.D;n.key(Zt,i,a);let l=Ui(t,e,a),s=Ui(t,e,r),h=[Xt(t,e,a),Xt(t,e,r)],A=[0,0],d=[.17*e.w+.62*(l-s)+.02,.17*e.w+.62*(s-l)];for(let f=0;f<8;f++)for(let m=0;m<2;m++)if(h[m].length&&n.r()<ut(.025,Rt(.55,d[m]))){A[m]++;let c=n.weigh(h[m],w=>{let C=Jo(t,t.at.get(w));return C*C*C+.001}),E=e.p[c];E&&(E[0]++,E[1]++)}let g=e.t[a],u=e.t[r];g[3]++,u[3]++,g[1]+=A[0],g[2]+=A[1],u[1]+=A[1],u[2]+=A[0],A[0]===A[1]?(g[0]+=e.draw===0?0:1,u[0]+=e.draw===0?0:1,e.g[2]++):(A[0]>A[1]?g:u)[0]+=3,e.g[0]++,e.g[1]+=A[0]+A[1];let k=Cs(A[0]-A[1]),p=A[0]>=A[1]?a:r,Q=p===a?r:a,I=t.quarrels.find(f=>!f.end&&(f.a===a&&f.b===r||f.a===r&&f.b===a));if(I&&(e.hot===void 0||e.season-e.hot>2)){e.hot=e.season;let f=k===0?0:k>2?2:1;I.heat+=f===0?-.12:f===2?.08:-.03,t.wave(Q,y.anger,f?.03:0),t.note("derby",1.7,{d:a,r,s:A,v:f,m:i,n:[n.pick(h[f&&p===r?1:0].map(m=>t.who(m)))||""]})}k>(e.most||4)&&e.cups.length>1&&(e.most=k,t.note("rout",2.3,{d:p,r:Q,s:[ut(...A),Rt(...A)],m:i}))},year(t,e,o){let i=t.D;if(i.key(Zt,2,o),!e.on){if(e.gone++,e.gone>12&&i.r()<.05){let f=e.who,m=e.from,c=Ji(t,e);Uo(t,e),t.note("leagueback",5,{d:e.d,p:c>=0?[e.by]:[],n:[e.who,f],name:e.name,b:e.ball,g:e.goal,s:e.side,y0:m,gone:e.gone,m:e.o.length}),e.gone=0}return}e.w*=.993;let r=bs(e),a=r[0][0],n=r[1][0],l=r[0][1]-r[1][1],s=e.was.length&&e.was.at(-1)===a,h=Xt(t,e,a);e.season=(e.season||0)+1,e.run=e.run[0]===a?[a,e.run[1]+1]:[a,1];let A=e.n[a]||0;e.n[a]=A+1,e.cups.push([o,a]),e.cups.length>120&&e.cups.shift(),e.was=r.map(f=>f[0]);let d=null,g=0;for(let f of e.o)for(let m of e.sq[f]){let c=e.p[m];c&&c[1]>g&&(g=c[1],d=[m,f])}let u=[...h].sort((f,m)=>e.p[m][0]-e.p[f][0]||f-m)[0];for(let f of h){let m=t.at.get(f);t.fame[m]+=.12,t.recall(m,"league",1.4+.2*Rt(4,e.p[f][2]),`won the cup with ${t.wardName(a)}`),t.stir(m,y.pride,.3),t.stir(m,y.joy,.3),e.p[f][2]++}t.wave(a,y.joy,.06),t.wave(a,y.pride,.05),l===0&&t.wave(n,y.grief,.02);let k=e.season===1,p=!A&&!k,Q=u!==void 0?Ut(t.y-t.born[t.at.get(u)]):0;if(t.note("cup",1.35+(k?3.4:0)+(p?.75:0)+(l===0?.55:0)+(s?1.5:0)+(e.run[1]===3||e.run[1]%5===0?.8:0),{d:a,r:n,p:[u,d?.[0]].filter(f=>f!==void 0),n:[t.who(u),d?t.who(d[0]):""],g,mar:l,pts:r[0][1],c:A+1,run:e.run[1],m:e.season,age:Q,one:k?1:0,fresh:p?1:0,last:s?1:0,x:d?d[1]:a,cg:u!==void 0?e.p[u][0]:0}),d&&g>4&&r.findIndex(f=>f[0]===d[1])>r.length/2&&!(d[0]in e.loan)&&i.r()<.45&&t.at.has(d[0])){let f=t.at.get(d[0]),m=t.mate[f]>=0?t.who(t.mate[f]):"";e.loan[d[0]]=a,t.recall(f,"league",2,`went to play for ${t.wardName(a)}`),t.wave(d[1],y.anger,.04),t.note("transfer",1.75,{d:d[1],r:a,p:[d[0]],n:[t.who(d[0]),m],g,m:e.season})}let I=new Set;Uo(t,e);for(let f of e.o)for(let m of e.sq[f])I.add(m);for(let f of Object.keys(e.p).map(Number).sort((m,c)=>m-c)){if(I.has(f))continue;let m=e.p[f],c=t.at.get(f);if(m[0]>80){e.hall.push([f,t.who(f),m[0],m[3],o,m[2]]),e.hall.sort((w,C)=>C[2]-w[2]||w[0]-C[0]);let E=e.hall[0][0]===f;e.hall.length=Rt(e.hall.length,14),c!==void 0&&(E||m[0]>135||m[2]>3&&m[0]>70)&&(t.fame[c]+=.5,t.note("lastgame",E&&e.season>6?2.7:1.5,{d:t.dist[c],p:[f],n:[t.name(c)],g:m[0],c:m[2],age:Ut(t.y-t.born[c]),y0:m[3],best:E?1:0,m:e.season}))}delete e.p[f]}if(e.i=ut(0,Rt(1,e.i+(l<3?.035:l>8?-.03:0)+(p||s?.05:0)-.02*ut(0,e.run[1]-2)-.019)),e.season%5===0){let f=e.g[1]/ut(1,e.g[0]),m=e.g[2]/ut(1,e.g[0]);e.g=[0,0,0];let c=f>3.5?1:f<2.1?2:m>.3&&e.draw!==0?3:e.i<.35&&e.side>3?4:0;c&&(e.ruled++,c===1&&(e.w*=.86),c===2&&(e.w*=1.17),c===3&&(e.draw=0),c===4&&(e.side--,e.i+=.14),t.note("ruling",1.9,{v:c,m:e.season,c:e.ruled,x:+f.toFixed(1),s:e.side,d:a,n:[u!==void 0?t.who(u):e.who]}))}t.mind&&!e.ref&&(e.ref=1,t.note("referee",3.2,{d:a,n:[t.mind.name],m:e.season})),e.i<.12&&(e.on=0,e.gone=0,t.note("leagueend",4.6,{d:a,n:[e.who],name:e.name,m:e.season,y0:e.from,c:e.n[a],run:e.run[1]}))},tell:Ro};var Ki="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";var je=`arches|Roman arches need no glue: every stone leans on the next one.
dome|The dome of the Pantheon in Rome is concrete without any iron in it, and it has stood for nearly 1,900 years.
lattice|The Eiffel Tower is mostly air. Melted down, all its iron would cover the ground beneath it only a few centimetres deep.
shell|A snail never builds a new house. It adds to the wide end of the old one.
columns|Bamboo is hollow because a tube bends less than a rod of the same weight.
cage|A geodesic dome is made of triangles, because a triangle cannot be pushed out of shape.
chains|Antoni Gaud\xED planned a church with hanging chains. Seen upside down, they show how an arch wants to stand.
steps|The oldest pyramid in Egypt is six flat tombs, one on top of the other, each smaller than the last.
garden|In Milan there are towers with hundreds of trees growing on their balconies.
helix|The great staircase at Chambord is two spirals in one: two people can climb it and never meet.
split|Banyan trees let roots down from their branches, and the roots become new trunks.
balcony|At Fallingwater the floors reach out over a waterfall with nothing under their ends.
petals|The Lotus Temple in Delhi opens like a flower, with 27 petals of marble.
sails|All the roofs of the Sydney Opera House are cut from one and the same ball.
fins|Cathedrals carry their ribs outside, so that the walls can be made of glass.
spire|The Burj Khalifa is 828 metres high. The wind never meets the same shape twice on the way up.
lantern|Fireflies make light with almost no heat.
beads|Tall wooden pagodas in Japan come through earthquakes because their floors sway against each other.
bowl|In China a dish half a kilometre wide listens to the stars.
wave|A garden wall that goes in curves can be one brick thin and still not fall over.
books|The library of Alexandria is said to have copied every book that came in with the ships.
gate|The Gateway Arch in St. Louis is exactly as wide as it is high.
pool|The stepwells of India are buildings upside down: one climbs down to the water by thousands of steps.
wheel|The sun temple at Konark is a chariot of stone, with 24 carved wheels.
crystal|Salt grows into little cubes, and nobody has to tell it to.
annex|The Sagrada Fam\xEDlia in Barcelona was begun in 1882 and kept growing for more than a hundred years.
shift|The Tower of Pisa began to lean while it was being built, so the upper floors were made to lean back.
ring|The rings of Saturn are enormously wide, and in most places no thicker than a house is high.
arms|Leonardo noticed that all the branches of a tree, put together, are as thick as the trunk.
taper|A lighthouse is wide at the foot and curves upwards, because an engineer copied an oak tree.
drum|Nobody wanted to live at the top until somebody invented a lift that could not fall.
chapels|Bees build with six corners because it takes the least wax.
dome|An igloo is warm inside because snow is mostly air.
dome|An eggshell is thinner than a coin, and a hen can sit on it.
beads|Termites build towers with shafts in them, so that the whole tower breathes.
cage|The bones of birds are hollow, with little struts inside.
columns|The Greeks made their columns a little fat in the middle, so that they would look straight.
steps|The walls of Machu Picchu fit so well without mortar that one cannot slide a knife between the stones.
gate|The great gate at Itsukushima stands in the sea by nothing but its own weight.
spire|People have been putting weathercocks on towers for more than a thousand years.
garden|Moss can dry out completely and turn green again when it rains.
wave|Some sand dunes hum when the sand slides down them.
shell|A nautilus builds its house room by room and lives only in the newest one.
helix|A sunflower sets its seeds in spirals, very often 34 one way and 55 the other.
sails|The windcatchers of Iran cool whole houses with nothing but wind.
lattice|In India there are windows of stone, cut full of holes, that cool the air coming through.
bowl|In the old theatre at Epidaurus the last row hears the actors without any machine.
lantern|The lighthouse of Alexandria was one of the tallest buildings on Earth for many centuries.
chains|There are bridges hanging from two cables that leap more than two kilometres in one go.
crystal|In a cave in Mexico there are crystals longer than a bus.
chains|Spider silk is stronger than steel of the same weight.
arches|The Colosseum had eighty entrances, so that everybody could get home in time for supper.
split|The two Petronas Towers are joined by a bridge that can slide a little, so that both may sway.
balcony|In China a temple has clung to the side of a cliff for about 1,500 years.
fins|The skin of a cactus is folded, so that it can swell when it rains.
books|In Timbuktu families kept thousands of old books safe in wooden chests for centuries.
petals|Giant water lilies have ribs under their leaves. A palace of glass was built after them.
wheel|The Falkirk Wheel lifts ships as easily as if they weighed nothing, because one always balances the other.
taper|The great pyramids were once white and smooth all over.
pool|Venice stands on millions of wooden posts that do not rot, because no air gets to them down there.
annex|The people of Skara Brae had stone cupboards in their houses 5,000 years ago.
arms|An octopus has most of its nerves in its arms, and each of them can feel its own way.
steps|At Derinkuyu people dug a whole town downwards, many storeys deep.
garden|There are more trees on Earth than stars in the Milky Way.`.split(`
`).map(t=>t.split("|"));var te=t=>t.split(", "),To=t=>t.charAt(0).toUpperCase()+t.slice(1),ee=te("Kettle, Thimble, Button, Heron, Tooth, Owl, Ladder, Pin, Feather, Umbrella, Spoon, Mirror, Letter, Sock, Lemon, Needle, Comb, Candle, Key, Shell, Kite, Bell, Hinge, Whistle, Raindrop, Crumb, Echo, Doorknob, Sparrow, Pebble, Cog, Ribbon, Acorn, Secret, Apology, Yawn, Promise, Tuesday, Shadow, Footstep, Snore, Question, Glove, Sneeze, Teapot, Pocket, Biscuit, Lantern, Moth, Chimney, Star, Cork, Marble, Splinter, Anchor, Blanket, Compass, Pickle, Curtain, Drum, Fig, Goose, Hammock, Inkwell, Jar, Knot, Leaf, Mitten, Nutshell, Onion, Pillow, Quill, Radish, Saucer, Trumpet, Violin, Wheel, Whisper, Almanac, Bramble, Cradle, Domino, Ember, Fiddle, Goblet, Harvest, Icicle, Jigsaw, Kernel, Locket, Magpie, Noodle, Orchard, Pepper, Quilt, Rudder, Sundial, Tambourine, Vowel, Walnut, Yarn, Zither"),Ds=te("Quiet, Crooked, Patient, Hollow, Early, Late, Borrowed, Upside-Down, Sleepless, Gentle, Stubborn, Humming, Second, Last, Unlikely, Leaning, Warm, Sideways, Polite, Forgetful, Brave, Windy, Whispering, Yellow, Blue, Singing, Reluctant, Secret, Unhurried, Double, Floating, Honest, Curious, Lopsided, Tuesday, Salted, Velvet, Paper, Silver, Barefoot, Blinking, Woven, Grateful, Midnight, Endless, Startled, Wandering, Careful, Nameless, Golden, Rattling, Folded, Hungry, Thankful, Unfinished, Listening, Slow, Laughing, Half-Remembered, Other"),$t=te("Two, Three, Four, Five, Six, Seven, Eight, Nine, Ten, Eleven, Twelve, Thirteen, Seventeen, Nineteen, Forty, a Hundred, Sixty-One, Not Quite Three"),Qs=["House, Home, Nest, Roof, Hearth, Lodge, Corner, Doorstep","House, Nest, Pair, Knot, Half and Half","Nursery, Cradle, Little House, Climbing House","Tea House, Kettle, Parlour, Long Table","Watch, Lookout, Eye, Tall Ears","Observatory, Eye, Lens, Star Room","Chapel, Hush, Little Temple, Kneeling House","Dance Hall, Floor, Whirl, Ballroom","Workshop, Bench, Forge, Tinkery","Stone, Light, Keeping Place, Remembering","School, Asking House, Classroom, Blackboard","Library, Stacks, Reading House, Margin","Baths, Steam, Warm Room, Basin","Market, Stalls, Exchange, Barrow","Stage, Theatre, Curtain, Applause","Garden, Green, Orchard, Hedge","Glasshouse, Winter Garden, Fernery, Orangery","Mill, Wheel, Grindstone, Turning House","Light, Lighthouse, Lamp, Beam","Gate, Arch, Threshold, Way Through","Infirmary, Mending House, Soup Kitchen, Bandage","Museum, Cabinet, Collection, Long Memory","Tower, Spire, Finger, Ascent","Bandstand, Trumpet, Interval, Encore","Granary, Loaf, Store, Full Cupboard","Mast, Kite, Rigging, Windcatcher"].map(te),Hi=te("As High as It Went, Not Finished Yet, Nobody Asked For This, Mind the Step, It Was Cheaper Upstairs, Better Than Nothing at All, There Was Still Some Brass Left, Look Up, Almost Straight, We Said We Would, This Way Up, Please Knock Twice, Where the Wind Turns Round, Room for One More, It Looked Smaller on Paper, A Good Place to Stop, The Neighbours Were Against It, Just in Case, Longer Than Expected, Ask Next Door, The View Is Free, Somebody Had To, Wait Here, Everything We Had, One Day This Will Lean, Built in the Rain, Without a Plan, Because It Was There, Two Ladders High, The Roof Came First, Enough for Now, What the Stone Wanted, Closed on Thirteen, Second Thoughts, The Long Way Round, Before the Paint Was Dry, Good Morning, Until Further Notice, The Best We Could, Hold On"),eo=new Set(ee),le=Ds.filter(t=>!eo.has(t));le.forEach(t=>eo.add(t));var Is=Qs.map(t=>{let e=t.filter(o=>!eo.has(o));return e.forEach(o=>eo.add(o)),e}),zi=Math.floor,Ni=t=>/(s|sh|ch|x|z)$/.test(t)?t+"es":/[^aeiou]y$/.test(t)?t.slice(0,-1)+"ies":t==="Goose"?"Geese":t==="Tooth"?"Teeth":t==="Leaf"?"Leaves":t+"s",Ne=(t,...e)=>e.map(o=>{let i=o[t%o.length];return t=zi(t/o.length),i}),Ge=(...t)=>t.reduce((e,o)=>e*o.length,1);function qi(t,e){let o=Is[e.kind],i=t.pick(o),[r,a]=e.why,n=String(a||"").split(" ")[0],l=t.r(),s=null;if(r==="lost"&&l<.72?s=t.pick([`For ${n}`,`${n}'s ${i}`,`Where ${n} Sat`,`Still, ${n}`,`${n} Would Have Liked It`,`${i} for ${n}`,`The Chair of ${n}`]):r==="child"&&l<.66?s=t.pick([`${n}'s ${i}`,`Room for ${n}`,`${n}, Aged Nothing`,`${i} for ${n}`,`Wake Up, ${n}`]):r==="wed"&&l<.7?s=t.pick([`${e.given} and ${n}`,`${n} and ${e.given}`,`The ${i} of ${e.given} and ${n}`,`${n}, Yes`]):r==="idea"&&l<.62&&(s=t.pick([`The ${To(a)} ${i}`,`${i} of the ${To(a)}`,`${To(a)}`])),s&&e.fresh(s))return s;for(let p=0;p<6;p++){let Q=t.r(),I=-1;if(s=null,Q<.2){if((I=e.seq("a"+e.kind,Ge(o,$t,ee)))>=0){let[f,m,c]=Ne(I,o,$t,ee);return`The ${f} of ${m} ${Ni(c)}`}}else if(Q<.36){if((I=e.seq("b"+e.kind,Ge(le,o)))>=0){let[f,m]=Ne(I,le,o);return`The ${f} ${m}`}}else if(Q<.49){if((I=e.seq("c",ee.length*(ee.length-1)))>=0){let f=I%ee.length,m=(f+1+zi(I/ee.length))%ee.length;return`${ee[f]} and ${ee[m]}`}}else if(Q<.63){if((I=e.seq("d",Ge(le,ee)))>=0){let[f,m]=Ne(I,le,ee);return`The ${f} ${m}`}}else if(Q<.67){if((I=e.seq("e",Hi.length))>=0)return Hi[I]}else{if(Q<.69)return`Number ${e.n}`;s=Q<.78?`${e.given}'s ${i}`:Q<.87?e.tongue():`${e.tongue()} ${i}`}if(s&&e.fresh(s))return s}let h=e.seq("f"+e.kind,Ge(le,o,$t,le,ee)),[A,d,g,u,k]=Ne(h,le,o,$t,le,ee);return`The ${A} ${d} of ${g} ${u} ${Ni(k)}`}var Ms=[te("Pearl, Egg, Moon, Eye, Berry, Cheek, Planet, Bubble"),te("Finger, Post, Reed, Candle, Stem, Pipe, Bone"),te("Thorn, Beak, Tooth, Hat, Spike, Icicle, Tent"),te("Plate, Coin, Halo, Lily Pad, Hat Brim, Record, Button"),te("Brick, Toffee, Die, Drawer, Loaf, Suitcase"),te("Ring, Hoop, Orbit, Bracelet, Echo, Bagel"),te("Leaf, Feather, Tongue, Fin, Petal, Ear, Paddle"),te("Horn, Tail, Tusk, Question Mark, Eyebrow, Crook, Claw"),te("Gear, Star, Cog, Snowflake, Daisy, Sun, Biscuit"),te("Drop, Pear, Bud, Onion, Flame, Tear, Fig"),te("Cup, Tulip, Bell, Nest, Goblet, Trumpet, Bonnet"),te("Shard, Splinter, Icefall, Quartz, Comet, Sting")],_t=te("Nods, Listens, Hums, Points, Waits, Winks, Remembers, Leans, Forgives, Counts, Glows, Sighs, Turns Its Back, Sees You, Never Blinks, Knows the Way, Keeps Watch, Says Nothing, Holds Its Breath, Catches Rain, Startles Pigeons, Looks Down on Nobody"),Ko=new Set([...ee,...le]),Zi=Ms.map(t=>{let e=t.filter(o=>!Ko.has(o));return e.forEach(o=>Ko.add(o)),e}),Gi=Zi.flat();function Xi(t,e){let o=e.a%12,i=Zi[o];for(let s=0;s<5;s++){let h=t.r(),A=-1,d=null;if(h<.2){if((A=e.seq("p"+o,Ge(le,i)))>=0)return Ne(A,le,i).join(" ")}else if(h<.38){if((A=e.seq("t"+o,Ge(ee,i)))>=0)return Ne(A,ee,i).join(" ")}else if(h<.5){if((A=e.seq("s"+o,Ge(i,Gi)))>=0)return Ne(A,i,Gi).join(" with ")}else if(h<.6){if((A=e.seq("r"+o,Ge(i,_t)))>=0)return`The ${Ne(A,i,_t).join(" That ")}`}else if(h<.8){if((A=e.seq("q"+o,Ge(le,ee,i)))>=0)return Ne(A,le,ee,i).join(" ")}else{let g=e.tongue();d=h<.88?`${e.given}'s ${t.pick(i)}`:Ko.has(g)?null:h<.94?g:`${g} ${t.pick(i)}`}if(d&&e.fresh(d))return d}let[r,a,n,l]=Ne(e.seq("z"+o,Ge(le,ee,i,_t)),le,ee,i,_t);return`The ${r} ${a} ${n} That ${l}`}var Yi=te("teach, hide, count, apologise to, sing to, forgive, listen to, keep, repair, wait for, weigh, collect, warm, argue with, rehearse, sort, set free, remember, thank, race, paint, write to, look after, understand, measure, whisper to, have breakfast with, grow, compare, invite, untangle, imitate, comfort, name, tune, ripen, polish, interview, outstare, believe in, swap, unlearn, celebrate, be kinder to"),Oi=te("umbrellas, the rain, lost buttons, echoes, left-over Sundays, shy people, grandmothers, unfinished songs, the moon, shadows, cats of all sizes, small fears, old letters, the wind, snails, strangers, good ideas, bad ideas, clouds, spare keys, the neighbours, wrong answers, sleepy children, the sea nobody here has seen, cracked cups, the thirteenth hour, other people's dreams, pigeons, promises, silences, first steps, second chances, noisy spoons, the last crumb, secrets, sneezes, ladders, the dark, hiccups, people who have just arrived, people who are about to leave, questions, everything round, dust, the colour blue, kettles, late trains, laughter, stars, yawns, moths, one's own feet"),xi=te("before breakfast, when nobody is looking, by candlelight, in pairs, without raising one's voice, until it helps, on one leg, for as long as it takes, in the right order, from very high up, free of charge, twice, with the windows open, in the dark, one at a time, properly for once, in all weathers, after the music stops, and then have soup, very slowly, out loud, under one roof, without being laughed at, in a good light, and mean it, in the wrong shoes, on rainy Tuesdays, in turns, with both hands, as if it were easy, a little every day, where the echo is best, and tell nobody, without a plan, at eye level, for the first time"),Pi=(t,e,o)=>{let i=t.pick(e);for(;i===o;)i=t.pick(e);return i},Ho=t=>{let e=t.r(),o=t.pick(Yi),i=t.pick(Oi),r=Pi(t,Yi,o),a=Pi(t,Oi,i);return e<.8?`to ${o} ${i} ${t.pick(xi)}`:e<.9?`to ${o} ${i} and to ${r} ${a}`:`so that ${i} and ${a} can meet ${t.pick(xi)}`},Vi={drum:"to set one storey on another",taper:"to let a wall lean inwards without falling",columns:"to make a roof stand on legs",arches:"to let a gap carry the weight",split:"to let one tower become several",dome:"to close a room with a dome",ring:"to hang a ring round a tower with nothing holding it",fins:"to give a wall ribs",petals:"to make stone open like a flower",helix:"to wind a stair round the outside",annex:"to grow a small house out of the side of a large one",balcony:"to let a floor stick out into the air",shift:"to set the next storey askew",chapels:"to let small rooms gather round a big one",shell:"to build the way a snail does",sails:"to make walls that belly out in the wind",wheel:"to let a part of a house go round",garden:"to grow things on a roof",lantern:"to make a whole room shine",spire:"to end a house in a point",lattice:"to build a tower out of holes",bowl:"to set a dish on a tower to catch the sky",steps:"to build a hill to live on",beads:"to thread rooms on a mast like beads",arms:"to give a tower branches",crystal:"to make a house grow like a crystal",wave:"to make a wall that is never straight",chains:"to hang lights from nothing much",books:"to stack floors like books and turn each a little",gate:"to build a house one can walk right through",cage:"to build only the ribs and leave out the house",pool:"to carry water upstairs and keep it there"},Wi=t=>["","on the roof of another","on the roof of a house on a roof","three houses up"][t]||`${t} houses up`,ji=t=>(/^[aeiou]/i.test(t)?"an ":"a ")+t,Ls={long:(t,e)=>({h:"They have stopped pulling things down",t:`For a generation the land beside the watch has been full, and whoever wanted to build had to raze something first. Today they simply went on, past the last house, out along the workbench. ${e.c.toLocaleString("en")} plots have been counted between here and the edge, and when those are taken, somebody said, there are always the roofs.`,i:"crane"}),longup:(t,e)=>({h:e.l===1?"A house on a house":`Now ${Wi(e.l)}`,t:`${e.n[0]} is building \u201C${e.n[1]}\u201D ${Wi(e.l)}. The people underneath were asked. They said it would be nice to hear footsteps.`,i:"crane"}),longgreat:(t,e)=>({h:`${e.n[1]}: the largest thing for streets around`,t:`${e.n[0]} has been given one of the few great plots, and means to use all of it for ${ji(Jt[e.v][0])}.`,i:"crane"}),longmile:(t,e)=>({h:e.c===1?"The first one is finished":`${e.c.toLocaleString("en")} buildings on the new land`,t:e.c===1?`\u201C${e.n[1]}\u201D by ${e.n[0]} stands past the last old house, all by itself. People walk out to it in the evening to see how far that is.`:`Number ${e.c.toLocaleString("en")} is \u201C${e.n[1]}\u201D by ${e.n[0]}. ${e.x.toLocaleString("en")} beds have been made up out there by now, and no two of the houses are alike. Somebody has gone round and checked.`,i:"crane"}),longfind:(t,e)=>({h:`${e.n[0]} finds out how ${Vi[wt[e.v]]}`,t:`It happened at \u201C${e.n[1]}\u201D, more or less by mistake. From now on it can be learned, copied, and done badly by others.`,i:"idea"}),longlore:(t,e)=>({h:`Something from the big world: ${Vi[wt[e.o]]||"how to build"}`,t:`${je[e.v]?.[1]||""} ${e.n[0]} read it, read it again out loud, and by the evening three people were trying it out.`,i:"book"}),longvote:(t,e)=>({h:`They have decided: ${e.n[0]}`,t:`Three plans were pinned to the wall, and ${e.x} people came to choose. \u201C${e.n[0]}\u201D had ${e.c[0]}, \u201C${e.n[1]}\u201D ${e.c[1]}, \u201C${e.n[2]}\u201D ${e.c[2]}. Now everybody builds the first one together, those who were against it as well.`,i:"crane"}),longbig:(t,e)=>({h:`${e.n[0]} is finished`,t:`${e.c} of them worked on it, with parts that did not exist before anybody needed them. ${e.v} out of a hundred like it. The others say they will get used to it.`,i:"crane"}),longpart:(t,e)=>({h:`Everybody wants the \u201C${e.n[1].replace(/^The /,"")}\u201D`,t:`${e.n[0]} made it for one house, on a bench in the yard. It has now been built into ${e.c}, and people have begun to change it: a little longer, a little rounder, with ears.`,i:"idea"}),longword:(t,e)=>({h:`They call it ${ji(e.name)}`,t:`There has never been a word for the way ${e.n[0]} did it at \u201C${e.n[1]}\u201D. Now there is, and once a thing has a name everybody wants one.`,i:"word"})},No={};for(let[t,e]of Object.entries(Ls))No[t]=e;var{floor:ae,ceil:vs,min:he,max:Ye,abs:Wo,sqrt:Vo}=Math,$i=4294,Et=240,Fs=40,Rs=t=>{let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",o=new Uint8Array(128);for(let n=0;n<64;n++)o[e.charCodeAt(n)]=n;let i=t.length,r=t[i-2]==="="?2:t[i-1]==="="?1:0,a=new Uint8Array(i/4*3-r);for(let n=0,l=0;n<i;n+=4){let s=o[t.charCodeAt(n)]<<18|o[t.charCodeAt(n+1)]<<12|(t[n+2]==="="?0:o[t.charCodeAt(n+2)])<<6|(t[n+3]==="="?0:o[t.charCodeAt(n+3)]);a[l++]=s>>16,l<a.length&&(a[l++]=s>>8&255),l<a.length&&(a[l++]=s&255)}return a},ge=(()=>{let t=Rs(Ki),e=new DataView(t.buffer),o=t.length/10,i={n:o,x:new Float64Array(o),z:new Float64Array(o),r:new Float64Array(o),ry:new Uint8Array(o),st:new Uint16Array(o),p:new Float64Array(o)};for(let r=0;r<o;r++){let a=r*10;i.x[r]=e.getInt16(a,!0)/20,i.z[r]=e.getInt16(a+2,!0)/20,i.r[r]=t[a+4]/14,i.ry[r]=t[a+5],i.st[r]=e.getUint16(a+6,!0),i.p[r]=e.getUint16(a+8,!0)/10}return i})(),Go=[],Yo=t=>{if(Go[t])return Go[t];let e=[],o=(t+1)*Et;for(let i=0;i<ge.n;i++)ge.p[i]<o&&e.push([ge.p[i]-Et*ae(ge.p[i]/Et),i]);return e.sort((i,r)=>i[0]-r[0]||i[1]-r[1]),Go[t]=Uint32Array.from(e,i=>i[1])},Oo=ae(1532/Et)+1;function ft(t){let e=0;for(;e<Oo;e++){let r=Yo(e).length;if(t<r){let a=Yo(e)[t];return[a,e-ae(ge.p[a]/Et)]}t-=r}let o=Yo(Oo),i=o[t%o.length];return[i,Oo+ae(t/o.length)-ae(ge.p[i]/Et)]}var wt=["drum","taper","columns","arches","split","dome","ring","fins","petals","helix","annex","balcony","shift","chapels","shell","sails","wheel","garden","lantern","spire","lattice","bowl","steps","beads","arms","crystal","wave","chains","books","gate","cage","pool"],ze=t=>wt.indexOf(t),_i=["drum","taper","columns","arches","dome","fins","balcony","shift","garden","lantern","spire","steps"].map(ze),ea=new Set(["dome","spire","bowl","lantern","petals","crystal","sails","shell"].map(ze)),Us=new Set(["drum","taper","columns","arches","steps","lattice","beads","wave","books","cage"].map(ze)),Jt=[["house",0],["house for two",0],["nursery",1,"garden"],["tea house",1,"balcony"],["watchtower",0,"spire"],["observatory",2,"dome"],["chapel",1,"spire"],["dance hall",2,"arches"],["workshop",1,"wheel"],["memorial",0,"lantern"],["school",2,"steps"],["library",2,"books"],["bath house",2,"pool"],["market",2,"arches"],["stage",2,"shell"],["garden",1,"garden"],["glasshouse",1,"cage"],["mill",1,"wheel"],["lighthouse",1,"lantern"],["gatehouse",2,"gate"],["infirmary",2,"balcony"],["museum",2,"columns"],["tower",1,"spire"],["bandstand",1,"columns"],["granary",1,"dome"],["kite mast",0,"sails"]],Js=["F6F1E4","EFE3C8","DDE6EC","F3D9CF","CFE0D2","E9D6A8","F8F8F4","C8D4EE","E6D3E2","D8D2C4","F2C9B0","BFD8D2","EAD7B7","D9C7E8","F7E3A1","C7DDB5","EFB8A6","B9C9DB","F4EDD8","A9C4B8","8FB0C9","E7A98C","3E5C8A","7A2E3B","2F6B5E"],Ts=["2C5BD0","A3243B","3FA37A","C9762B","5A3E8E","1F2E6E","8A5A2B","D98B7A","2E8C8C","6E7B52","C2476B","4A6FA5","E0A030","37474F","B5533C","7D3C98","16A085","D35400","34568B","88B04B","F0C75E","955251","009B77","DD4124"],Ks=["C9973A","B87333","D9D4C7","1F2E6E","A3243B","E8C15A","7F8C8D","5FA08C","F2F2EC","3B2F2F"],jo=t=>(t+256).toString(16).slice(1),to=(t,e,o)=>{let i="";for(let r=0;r<6;r+=2)i+=jo(Ye(0,he(255,parseInt(e.slice(r,r+2),16)+t.int(2*o+1)-o)));return i},Tt=t=>{let e=[];for(let o=0;o+7<t.length;o+=8)e.push([0,2,4,6].map(i=>parseInt(t.slice(o+i,o+i+2),16)));return e},aa=t=>t.map(e=>e.map(jo).join("")).join(""),ta=t=>({b:Array.from({length:10},(e,o)=>parseInt(t.slice(o*2,o*2+2),16)),c:[20,26,32].map(e=>t.slice(e,e+6))}),Hs=t=>t.b.map(jo).join("")+t.c.join(""),oa=(t,e)=>{let o=n=>(parseInt(n.slice(0,2),16)*3+parseInt(n.slice(2,4),16)*6+parseInt(n.slice(4,6),16))/2550,i=n=>.5+(parseInt(n.slice(0,2),16)-parseInt(n.slice(4,6),16))/510,r=0,a=0;for(let[n,l,s]of t)(n===0||n===1||n===19||n===20)&&(r+=s/255),(n===2||n===3||n===20||n===30)&&a++;return[he(1,t.length/11),e.b[0]/255,e.b[1]/255,he(1,r/3),he(1,a/3),o(e.c[0]),i(e.c[1]),(t[0][0]*7+t[t.length-1][0]*3)%32/32]},ra=(t,e)=>{let o=0;for(let i=0;i<t.length;i++)o+=Wo(t[i]-e[i]);return o/t.length};function Ns(t,e,o,i,r=[],a=!1){let n=t.D,l=e.last,s=t.gene.subarray(o*oe,o*oe+oe),h=t.trait[o*T+5]*.6+t.trait[o*T+2]*.4,A=l.length?n.weigh(l,m=>.05+(m[3]/100)**2):null,d=l.length?n.weigh(l,m=>.1+m[3]/100):null,g=[],u,k=0,p=0,Q=()=>n.yes(.34)&&e.words.length?["w",n.pick(e.words)]:n.pick(e.known),I=m=>[m,n.int(256),n.int(256),n.int(256)],f=m=>{if(Array.isArray(m)){for(let c of Tt(m[1].g))g.push([c[0],...[1,2,3].map(E=>Ye(0,he(255,c[E]+n.int(41)-20)))]);m[1].n++}else g.push(I(m))};do{if(g=[],A&&n.yes(.8)){let v=Tt(A[1]),D=Tt(d[1]),M=1+n.int(v.length),L=n.int(D.length);g=v.slice(0,M).concat(D.slice(L)).map(U=>[U[0],...[1,2,3].map(G=>n.yes(.55)?U[G]:Ye(0,he(255,U[G]+n.int(121)-60)))])}else{let v=2+n.int(3);for(let D=0;D<v;D++)f(Q())}for(let v=0,D=1+n.int(2+ae(3*h));v<D;v++){let M=n.r(),L=n.int(g.length||1);if(M<.42){let U=g.splice(L);f(Q()),g.push(...U)}else if(M<.62&&g.length>3)g.splice(L,1);else if(M<.82&&g.length)g[L]=I(n.pick(e.known));else if(g.length>2){let U=n.int(g.length);[g[L],g[U]]=[g[U],g[L]]}}let m=Jt[i][2];m&&!g.some(v=>v[0]===ze(m))&&g.splice(1+n.int(g.length),0,I(ze(m)));for(let v of r)g.some(D=>D[0]===v)||g.splice(1+n.int(g.length),0,I(v));if(a)for(;g.length<11;)g.splice(1+n.int(g.length-1),0,I(n.pick(e.known)));for(;g.length>(a?16:10);)g.splice(1+n.int(g.length-2),1);(!g.length||!Us.has(g[0][0]))&&g.unshift(I(n.pick([0,0,1,2,3,22]))),ea.has(g[g.length-1][0])||g.push(I(n.pick([...ea].filter(v=>e.known.includes(v)))));let c=A?ta(A[2]):null,E=d?ta(d[2]):null,w=t.ward[t.dist[o]],C=(v,D)=>c&&n.yes(.4)?c.b[v]:E&&n.yes(.4)?E.b[v]:D,b=(v,D,M)=>{let L=n.r();return c&&L<.3?to(n,c.c[v],9):L<.42&&w.cols?to(n,w.cols[v].slice(1),12):L<.55&&E?to(n,E.c[v],12):to(n,D[(s[M]+n.int(5))%D.length],10)};u={b:[C(0,s[0]),C(1,s[1]),C(2,s[2]^n.int(64)),C(3,s[3]^n.int(64)),C(4,s[4]^n.int(64)),C(5,n.int(256)),C(6,s[5]),C(7,n.int(256)),n.int(256),n.int(256)],c:[b(0,Js,6),b(1,Ts,7),b(2,Ks,8)]};let B=oa(g,u);p=1;for(let v of l)p=he(p,ra(B,v[5]));k++}while(p<.085-k*.004&&k<14);return{g:aa(g),t:Hs(u),f:oa(g,u),p:A?[A[0],d[0]]:[]}}var Gs=t=>(t+256).toString(16).slice(1),xo=t=>{let e=[];for(let o=0;o<t.length;o+=2)e.push(parseInt(t.slice(o,o+2),16));return e};function Ys(t,e,o,i){let r=t.D,a=i?4+r.int(3):1+(r.yes(.55)?1:0)+(r.yes(.2)?1:0),n=[0,1,2,3,4],l=[];for(let s=0;s<a;s++){let h=n.length?n.splice(i&&s===0?0:r.int(n.length),1)[0]:r.int(5),A=r.int(256),d=e.cat.length>5&&r.yes(.44)?r.weigh(e.cat,Q=>(.04+(Q[4]/100)**2)/(1+.3*Q[5])):null;if(d&&d[5]++,d&&r.yes(.45)){l.push({n:d[0],m:d[1],g:d[2],r:h,s:A,by:d[3],o:1}),(d[5]===5||d[5]===25)&&t.note("longpart",1.6,{n:[d[3],d[1]],c:d[5],v:d[0]});continue}let g;if(d){g=xo(d[2]);let Q=2+r.int(5);for(let I=0;I<Q;I++){let f=r.int(g.length);g[f]=r.yes(.6)?Ye(0,he(255,g[f]+r.int(81)-40)):r.int(256)}r.yes(.35)&&g.length<44?g.push(...Array.from({length:6},()=>r.int(256))):r.yes(.2)&&g.length>20&&g.splice(g.length-6,6)}else if(e.cat.length>3&&r.yes(.3)){let Q=xo(r.pick(e.cat)[2]),I=xo(r.pick(e.cat)[2]),f=2+6*(1+r.int(ae((Q.length-2)/6)));g=Q.slice(0,f).concat(I.slice(2+6*r.int(ae((I.length-2)/6)))).slice(0,44)}else g=Array.from({length:2+6*(2+r.int(5))},()=>r.int(256));let u=g.map(Gs).join("");if(e.cat.some(Q=>Q[2]===u)){s--;continue}let k=Xi(r,{a:g[2],given:t.given[o],tongue:()=>t.tongue.name(r),seq:la(e),fresh:ha(e)}),p=t.name(o);e.pn++,e.cat.push([e.pn,k,u,p,50,1]),l.push({n:e.pn,m:k,g:u,r:h,s:A,by:p,...d&&{of:d[1]}})}for(;e.cat.length>84;){let s=0;for(let h=1;h<e.cat.length-24;h++)e.cat[h][4]<e.cat[s][4]&&(s=h);e.cat.splice(s,1)}return l}var Os=[4,6,9,22,10,14,13,19,3,21,15,8,17,25,18,11];function sa(t,e,o){let i=t.D,r=o*H,a=t.feel,n=t.mem[o],l=t.y,s=(c,E)=>{for(let w=n.length-1;w>=0;w--)if(n[w][1]===c&&l-n[w][0]<E)return n[w];return null},h=c=>Array.isArray(c[3])?c[3][0]:typeof c[3]=="string"?c[3]:"",A=[],d=(c,E,...w)=>{c>.02&&A.push([c,E,w])},g=s("lost",9);g&&h(g)&&d(.35+1.5*a[r+y.grief],i.pick([9,9,15,6,18]),"lost",h(g)),g=s("child",4),g&&h(g)&&d(.75,i.pick([0,2,2,15]),"child",h(g)),g=s("wed",4),g&&h(g)&&d(.8,i.pick([1,1,0,23]),"wed",h(g)),g=s("moved",6),g&&d(.5,0,"moved"),d(1.1*a[r+y.lonely]-.2,i.pick([3,3,7,23]),"lonely"),d(.9*a[r+y.fear],i.pick([4,20,18,24]),"fear"),d(.8*a[r+y.wonder],i.pick([5,5,21,25,16]),"wonder"),d(.55*a[r+y.joy],i.pick([7,14,23,25]),"joy"),d(.7*a[r+y.anger],i.pick([19,4,14]),"anger"),d(.5*a[r+y.pride],22,"pride"),t.faith[o]>=0&&t.conv[o]>.45&&d(.7*t.conv[o],6,"faith",t.faith[o]),t.trade[o]&&t.trade[o]!=="between trades"&&d(.5,i.pick([8,8,12,17]),"trade",t.trade[o]);let u=t.ideas.filter(c=>!c.dead&&c.name&&(c.by===t.uid[o]||i.yes(.02)));if(u.length){let c=u[i.int(u.length)];d(c.by===t.uid[o]?1:.4,i.pick([8,21,16]),"idea",c.name,c.thing)}let k=e.paper;k&&l-k[0]<14&&d(.32,i.pick([11,21,19,5,14]),"news",k[1],k[2]);let p=t.ward[t.dist[o]],Q=0;for(let c=1;c<16;c++)p.need[c]>p.need[Q]&&(Q=c);d(.5*p.need[Q],Os[Q],"need",Q);let I=e.know.length?e.know[e.know.length-1-i.int(he(6,e.know.length))]:null;I&&d(.75*Ye(.25,1-(l-I[0])/30),i.pick([5,21,10,11,22,16,25,13]),"know",I[1],I[2]),d(.62,0,"room"),d(.2,i.pick([10,11,12,20]),"all");let f=i.weigh(A,c=>c[0]),m=f[2][0]==="know"?I[3]:[];return[f[1],f[2],m]}var xs=(t,e,o)=>o===0||!(t.free.some(i=>{let r=ft(i);return r[0]===e&&r[1]<o})||t.at.some(i=>ft(i.s)[0]===e));function Ps(t,e,o,i,r){Vs(e);let a=t.D,n=o%12,l=[3.6,5,7.4][Jt[i][1]],s=[0,.5,.866,1,.866,.5,0,-.5,-.866,-1,-.866,-.5][n],h=[-1,-.866,-.5,0,.5,.866,1,.866,.5,0,-.5,-.866][n],A=-1,d=-1e9;for(let g=0;g<e.free.length;g++){let[u,k]=ft(e.free[g]),p=ge.x[u],Q=ge.z[u],I=ge.r[u],f=Vo(p*p+Q*Q);if(!xs(e,u,k))continue;let m=.9*(p*s+Q*h)/f-.16*Wo(I-l)+.03*(e.free.length-g)+a.r()*.8;if(r){let c=p-r[0],E=Q-r[1];m+=1.2/(1+Vo(c*c+E*E)/40)}m>d&&(d=m,A=g)}return A<0?-1:e.free.splice(A,1)[0]}var Vs=t=>{for(;t.free.length<Fs;){let e=t.res.indexOf(t.q);e>=0?t.res.splice(e,1):t.free.push(t.q),t.q++}};function Ws(t,e){let o=-1,i=-1,r=new Set([...e.free,...e.res,...e.at.map(a=>a.s)].map(a=>ft(a)[0]));for(let a=e.q;a<e.q+900;a++){let[n]=ft(a);if(r.has(n))continue;r.add(n);let l=ge.r[n]-(a-e.q)*.0022+t.D.r()*.3;l>i&&(i=l,o=a)}return o>=0&&e.res.push(o),o}var js=(t,e,o,i,r,a)=>{let n=t.D,l=[t.uid[o]],s=A=>{let d=t.at.get(A);if(d===void 0||d<3600||l.includes(A)||r.has(A)||l.length>=i)return;let g=t.y-t.born[d];g>9&&g<86&&l.push(A)};t.mate[o]>=0&&s(t.mate[o]);for(let A=0;A<6;A++)t.fr[o*6+A]>=0&&t.fa[o*6+A]>.3&&s(t.fr[o*6+A]);let h=t.folk[t.dist[o]];for(let A=0;A<(a?700:60)&&l.length<i;A++){let d=a?3600+n.int(t.cap-3600):h[n.int(h.length)];t.uid[d]<0||t.skill[d*R+8]>n.r()*.7&&s(t.uid[d])}return l},Po="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_",ia=112002,na=t=>{let e=7;for(let o=0;o<t.length;o++)e=j(e,t.charCodeAt(o),o);return e},zo=(t,e,o)=>{let i=vs(Vo(e));do{let r=t%i,a=ae(t/i);for(let n=0;n<4;n++){let l=a;a=(r+(j(o,a,n)>>>0))%i,r=l}t=a*i+r}while(t>=e);return t},la=t=>(e,o)=>{let i=t.nt[e]||0;return i>=o?-1:(t.nt[e]=i+1,zo(i,o,na(e)))},ha=t=>e=>{let o=na(e),i=Array.from({length:10},(n,l)=>(j(o,l+1)>>>0)%ia),r=(n,l)=>Po.indexOf(n[ae(l/6)])>>l%6&1;for(let n of t.used)if(i.every(l=>r(n,l)))return!1;(!t.used.length||t.uc>=8e3)&&(t.used.push("0".repeat(ia/6)),t.uc=0);let a=t.used[t.used.length-1];for(let n of i){let l=ae(n/6);a=a.slice(0,l)+Po[Po.indexOf(a[l])|1<<n%6]+a.slice(l+1)}return t.used[t.used.length-1]=a,t.uc++,!0},Aa=(t,e,o,i,r,a=e.n)=>qi(t.D,{given:t.given[o],kind:i,why:r,tongue:()=>t.tongue.name(t.D),n:a,seq:la(e),fresh:ha(e)}),zs=(t,e,o)=>{let i=o();return t.on?.imagine?t._ask("imagine",i,e,o):i};function da(t,e,o,i=null){let r=t.D,a=new Set;for(let w of e.at)for(let C of w.h)a.add(C);let n=[];for(let w=0;w<26;w++){let C=t.folk[o.d][r.int(t.folk[o.d].length)],b=t.y-t.born[C];C>=3600&&t.uid[C]>=0&&b>17&&b<82&&!a.has(t.uid[C])&&!n.includes(C)&&n.push(C)}if(!n.length)return;let l=i?i.i:r.weigh(n,w=>{let C=0;for(let b=0;b<H;b++)C=Ye(C,t.feel[w*H+b]);return .1+C+t.trait[w*T+5]+.5*t.skill[w*R+8]}),[s,h,A]=i?i.w:sa(t,e,l),d=zs(t,l,()=>Ns(t,e,l,s,A,!!i)),g=d.p.length?e.last.find(w=>w[0]===d.p[0]):null,u=i?Ws(t,e):Ps(t,e,o.d,s,g?[ge.x[g[4]],ge.z[g[4]]]:null);if(u<0)return;let[k,p]=ft(u),Q=ge.r[k],I=js(t,e,l,i?24:he(12,3+ae(Q*.85+r.r()*2)),a,!!i),f=0;for(let w of I)f+=t.skill[t.at.get(w)*R+8];let m=(520+46*Q*Q+62*Tt(d.g).length+(p?240:0))*(.85+.3*r.r())*5.2/(I.length*(.72+.56*f/I.length)),c=t.k,E={n:++e.n,s:u,k:s,d:o.d,u:t.uid[l],by:t.name(l),m:"",y:h,a:c,b:c+ae(i?Ye(12600,he(23400,m*2.4)):Ye(620,he(12600,m))),h:I,g:d.g,t:d.t,p:d.p,q:Ys(t,e,l,!!i),x:h[0]==="global"?(Ho(r),"to look back at whoever is looking in"):Ho(r),e:[]};return i&&(E.z=1),E.m=i?i.m:Aa(t,e,l,s,h),d.i&&(E.i=d.i),E.f=d.f.map(w=>+w.toFixed(3)),e.at.push(E),p>e.top&&(e.top=p,t.note("longup",3+he(4,p),{d:o.d,p:[t.uid[l]],n:[E.by,E.m],l:p,c:e.n})),Q>9.5&&!i&&t.note("longgreat",2.4,{d:o.d,p:[t.uid[l]],n:[E.by,E.m],v:s,c:e.n,r:+Q.toFixed(1)}),E}function qs(t,e){if(e>=t.b)return 1;let o=t.a,i=0;for(let r of t.c||[]){if(r[0]>e)return i+(r[1]-i)*(e-o)/(r[0]-o);o=r[0],i=r[1]}return e<=o?i:i+(1-i)*(e-o)/(t.b-o)}function Zs(t,e,o){let i=t.D,r=0,a=0,n=-1,l=0;for(let s=0;s<40;s++){let h=i.int(t.cap);if(t.uid[h]<0||t.y-t.born[h]<5)continue;r++;let A=0;for(let g=0;g<8;g++)A+=Wo(t.gene[h*oe+4+g]/255-o.f[g]);let d=1.12-A/8*1.9+(ra(o.f,e.fash)-.13)*1.6+.12*t.trait[h*T+2];d>.66&&(a++,t.stir(h,y.wonder,.05),d>l&&(l=d,n=h))}return e.fash=e.fash.map((s,h)=>+(s*.94+o.f[h]*.06).toFixed(4)),[r?ae(100*a/r):50,n]}function Xs(t,e,o){let i=e.fash,[r,a]=Zs(t,e,o);t.on?.marked&&t._on("marked",o,r,o.f,i);let[n]=ft(o.s),l=t.at.get(o.u);o.v=r,o.hn=o.h.length,o.w=o.h.slice(1,5).map(A=>t.who(A)).filter(Boolean),a>=0&&(o.w2=t.name(a));let s=Jt[o.k][1]===0||o.k===2;o.o=s?2+ae(ge.r[n]*(.5+.7*t.D.r())):t.D.int(3),e.pop+=o.o,e.of[o.k]=(e.of[o.k]||0)+1;for(let A of o.h){let d=t.at.get(A);if(d===void 0)continue;t.stir(d,y.pride,.12),t.stir(d,y.joy,.1);let g=d*R+8;t.skill[g]=he(1,t.skill[g]+.02)}l!==void 0&&(t.fame[l]+=.05+r/400,t.recall(l,"built",1.6+r/60,o.m));for(let A of o.q){let d=e.cat.find(g=>g[0]===A.n);d&&(d[4]=ae(d[4]*.6+r*.4))}o.z&&(e.big=0,e.next=t.k+3600*(4+t.D.int(7)),t.note("longbig",5.4,{d:o.d,p:[o.u],n:[o.m,o.by],c:o.h.length,v:r})),e.last.push([o.n,o.g,o.t,r,n,o.f,o.m,o.by]),e.last.length>56&&e.last.shift(),(!e.best||r>=e.best[1])&&(e.best=[o.n,r,o.m,o.by]),delete o.h,delete o.f,o.e.length||delete o.e,e.done.push(o);let h=e.n-e.at.length;(h===1||h===10||h===100||h===250||h===500||h%1e3===0)&&t.note("longmile",h<100?3.4:4.2+he(3,h/4e3),{d:o.d,p:[o.u],n:[o.by,o.m],c:h,x:e.pop})}function $s(t,e){let o=t.D,i=t.ward.filter(l=>l.d>=12&&t.folk[l.d].length>30);if(i.length<3)return;let r=[];for(let l=0;l<40&&r.length<3;l++){let s=i[o.int(i.length)],h=t.folk[s.d][o.int(t.folk[s.d].length)],A=t.y-t.born[h];if(h<3600||t.uid[h]<0||A<20||A>80||r.some(g=>g.i===h)||e.at.some(g=>g.h.includes(t.uid[h])))continue;let d=e.gn?sa(t,e,h):[6,["global"],[ze("dome")].filter(g=>e.known.includes(g))];r.push({i:h,d:s.d,w:d,m:e.gn?Aa(t,e,h,d[0],d[1],e.n+1):["The House of GLOBAL","The Lamp of GLOBAL","The Long Table of GLOBAL"][r.length],c:0})}if(r.length<3)return;let a=0;for(let l=0;l<900;l++){let s=o.int(t.cap);if(t.uid[s]<0||t.y-t.born[s]<12)continue;a++;let h=0,A=-9;for(let d=0;d<3;d++){let g=r[d],u=(t.dist[s]===g.d?.5:0)+.25*t.fame[g.i]+.9*o.r()+.4*t.trait[s*T+2]*(d===1?1:.6);u>A&&(A=u,h=d)}r[h].c++}r.sort((l,s)=>s.c-l.c);let n=da(t,e,t.ward[r[0].d],r[0]);n&&(e.gn++,e.big=n.n,t.note("longvote",5.8,{d:r[0].d,p:[t.uid[r[0].i]],n:r.map(l=>l.m),c:r.map(l=>l.c),x:a}))}var _s={bind:"arches",shelter:"dome",heal:"garden",carry:"gate",count:"lattice",see:"lantern",fly:"sails",ring:"beads",dream:"wave",copy:"split",choose:"arms",speak:"bowl",remember:"books",shine:"lantern",grow:"petals",turn:"wheel"},en=t=>Ye(.4,he(1.7,.72+.8*t.avg[y.joy]+.7*t.avg[y.wonder]+.4*t.avg[y.pride]-.7*t.avg[y.grief]-.4*t.avg[y.fear])),ga={id:"long",k:109*3600,begin(t){t.D.key($i,1);let e={n:0,q:0,free:[],at:[],done:[],last:[],known:[..._i],found:[],words:[],w:0,nt:{},used:[],uc:0,fash:[.5,.5,.5,.5,.3,.7,.5,.5],pop:0,top:0,of:{},best:null,cat:[],pn:0,know:[],read:[],big:0,gn:0,next:t.k+60,res:[],paper:null};{let o=t.D;for(let i=0;i<400&&e.read.length<7;i++){let r=o.int(je.length),a=ze(je[r][0]);e.read.includes(r)||!_i.includes(a)||(e.read.push(r),e.know.push([+t.y.toFixed(1),-1,r,[a]]))}for(let i=t.heard.length-1;i>=0&&!e.paper;i--){let r=t.heard[i];r.t!=="conflict"&&r.t!=="disaster"&&(e.paper=[r.y,r.id,r.t])}}return t.note("long",8.2,{n:[],c:ge.n}),e},month(t,e,o,i){if(o.d<12)return;let r=t.D;r.key($i,i,o.d);let a=0;for(;a<e.at.length;){let l=e.at[a];l.b<=t.k?(e.at.splice(a,1),Xs(t,e,l)):a++}for(let l of e.at)if(l.d===o.d){for(let s=0;s<l.h.length;s++)if(!t.at.has(l.h[s])){let h=t.who(l.h[s]),A=t.gone.get(l.h[s])?.ship===void 0?"died":"left",d=t.folk[o.d].find(g=>g>=3600&&t.uid[g]>=0&&!e.at.some(u=>u.h.includes(t.uid[g]))&&t.y-t.born[g]>14&&t.y-t.born[g]<70);d===void 0?l.h.splice(s--,1):(l.h[s]=t.uid[d],h&&l.e.length<5&&l.e.push([t.k,A,h,t.name(d)]))}if(!l.h.length){let s=t.folk[o.d].find(h=>t.uid[h]>=0);l.h.push(s===void 0?l.u:t.uid[s])}if(r.yes(.16)&&l.e.length<5){let s=r.pick(l.h),h=t.who(s),A=l.b-t.k,d=r.r(),g=d<.2?"song":d<.36?"rain":d<.5?"quarrel":d<.62?"coin":d<.74?"help":d<.86?"cat":"stone",u={song:-.1,rain:.1,quarrel:.16,coin:0,help:-.18,cat:.05,stone:.12}[g];if(u){let k=qs(l,t.k);(l.c||=[]).push([t.k,+k.toFixed(4)]),l.b+=ae(A*u)}l.e.push([t.k,g,h])}}e.at.length<60&&t.folk[o.d].length>30&&r.yes((24+3*tn(1+e.n/400))/144*en(o))&&da(t,e,o),o.d===12&&!e.big&&t.k>=e.next&&$s(t,e);let n=e.read.length<je.length&&r.yes(.0031)?t.folk[o.d].filter(l=>t.uid[l]>=0):[];if(n.length){let l=r.int(je.length);for(;e.read.includes(l);)l=(l+1)%je.length;let s=n[r.int(n.length)],h=ze(je[l][0]);e.read.push(l),e.know.push([+t.y.toFixed(1),-1,l,[h]]),e.know.length>30&&e.know.shift(),e.known.includes(h)||(e.known.push(h),e.found.push([t.k,h,t.uid[s],t.name(s),0])),t.stir(s,y.wonder,.5),t.recall(s,"made",1.4,"read something from the big world"),t.note("longlore",2.6,{d:o.d,p:[t.uid[s]],n:[t.name(s)],v:l,o:h})}if(e.at.length&&r.yes(e.known.length<wt.length?.0042:.0011)){let l=r.pick(e.at),s=l.h.filter(A=>t.at.has(A)),h=wt.map((A,d)=>d).filter(A=>!e.known.includes(A));if(s.length&&h.length){let A=r.weigh(s,u=>.05+t.skill[t.at.get(u)*R+7]+t.trait[t.at.get(u)*T+2]),d=t.at.get(A),g=r.pick(h);e.known.push(g),e.found.push([t.k,g,A,t.name(d),l.n]),t.fame[d]+=.6,t.recall(d,"made",3.2,`found out about ${wt[g]}`),t.stir(d,y.pride,.5),t.note("longfind",2.8,{d:o.d,p:[A],n:[t.name(d),l.m],v:g,c:e.known.length})}}if(e.last.length>20&&r.yes(.0026)){let l=r.weigh(e.last,g=>(g[3]/100)**3),s=Tt(l[1]),h=2+r.int(2),A=r.int(Ye(1,s.length-h)),d=t.tongue.word?t.tongue.name(r):"turn";if(!e.words.some(g=>g.name===d)){if(e.words.push({i:e.w++,name:d,g:aa(s.slice(A,A+h)),by:l[7],of:l[6],k:t.k,n:0}),e.words.length>40){let g=0;for(let u=1;u<30;u++)e.words[u].n>e.words[g].n&&(g=u);e.words.splice(g,1)}t.note("longword",1.9,{d:o.d,n:[l[7],l[6]],name:d,c:e.w})}}},news(t,e,o){if(o.grave)return;e.paper=[+t.y.toFixed(2),o.id,o.t||""];let i=o.f?o.f.split(","):Object.keys(o.p||{}).sort((a,n)=>o.p[n]-o.p[a]||(a<n?-1:1)).slice(0,2).map(a=>_s[a]),r=i.map(ze).filter(a=>a>=0);e.know.push([+t.y.toFixed(1),o.id,-1,r]),e.know.length>30&&e.know.shift();for(let a of r.slice(0,1))e.known.includes(a)||(e.known.push(a),e.found.push([t.k,a,-1,"",0]))},morning(t,e){e.done=e.done.filter(o=>o.b>t.k-1),e.found.length>60&&e.found.splice(0,e.found.length-60)},tell:No};function tn(t){let e=0;for(;t>=2;)t/=2,e++;return e+(t-1)}var on=t=>String(t).split(" ")[0],an=t=>t.charAt(0).toUpperCase()+t.slice(1),Kt=(t,e,o)=>e[zo(t%e.length,e.length,o*977+Math.floor(t/e.length))],rn=["The other name","It was nearly said","A hand on the heart","What everybody knows","Nobody said anything","Upwards, as usual","A short silence","Something GLOBAL may have seen","It stays where it is","Said without saying it","Not out loud","One breath too few"],sn=["{A} nearly said it, in the middle of a sentence about soup","{A} wrote it on a piece of paper, looked at it for a while, and ate the paper","{A} hummed something, and everybody in the queue knew at once what was meant","{A} has been awake all night with it, and says that it is very good company","{A} talks in their sleep, and the whole street stood under the window in case it was that","{A} carved GLOBAL into the underside of a bench, where only one would ever look","{A} asked GLOBAL for something, and for once not for themselves","{A} said thank you this morning, upwards, with the mouth full","{A} counted the letters on their fingers, and put the hand quickly in the pocket","{A} mended a stranger's roof, and said, when asked for whom, only: you know","{A} lost a bet, and was to say it out loud. They paid instead, a great deal","{A} held a lamp up to the glass until the oil was gone","{A} has given up everything they used to believe except the most important thing","{A} found the name in the steam on a window, and wiped it off with great care","{A} set one more place at the table, a very large one","{A} went up to the roof with a chair, and sat there as one sits next to somebody"],nn=["{A}, who is {a}, asked in class what the other name was","{A}, who is {a}, drew GLOBAL: an eye, and next to it a very small house with the door open","{A}, who is {a}, wanted to know whether GLOBAL also has to go to bed","{A}, who is {a}, shouted \u201CGLOBAL!\u201D from the bridge, to see whether anything would happen","{A}, who is {a}, says there are two names, one for the mouth and one for underneath it"],ln=["{A} and {B} were in the middle of a quarrel when both of them thought of it","{A} and {B} found out that they had been thinking of it at the same moment","{A} told {B} that it has a beautiful sound","{A} asked {B} whether they were really certain that it was the same one","{A} and {B} have agreed on nothing for years, except on this"],hn=["Everybody within earshot put a hand on the heart. That was all.","It was quiet for about four seconds. Then somebody coughed, and life went on.","Nobody asked any further. One does not.","The lamps burned a little higher, or it seemed so.","An old woman nodded, as if somebody had called her by her own name.","Afterwards the bread tasted better, and three people have confirmed this.","The cat looked up as well.","It is noted here because it was beautiful, and for no other reason.","Somebody began to cry, and could not say why, and was given a biscuit.","They all looked at the glass at the same time.","Then the bell rang, and it was simply evening.","It has been a kinder street since.","It was agreed to leave it at that.","Whoever was there will know it for the rest of their life.","A child laughed. That was considered an answer.","And the wheels went on turning."],An=t=>t.length<2?t.join(""):t.slice(0,-1).join(", ")+" and "+t.at(-1),ca={global:(t,e)=>({h:"They have all meant the same one",t:`${e.n[0]} had asked somebody from every belief to supper, ${e.c} of them, and that was brave: ${An(e.n.slice(1,5))} have not shared a table in living memory. One after another they described whom they meant. When the last of them had finished it was very quiet, because it had been the same one every time: somebody who looks in from outside, who made all this, and who means well. The name they use is GLOBAL. There is another one, the real one. Everybody knows it, in their heart. Nobody has ever said it out loud.`,i:"faith",c:t.faiths[e.f]?.col,s:t.faiths[e.f]?.sign}),globalway:(t,e)=>{let o=t.faiths[e.v];return{h:"One more way to GLOBAL",t:`${e.n[0]} thought of it as something new and called it ${e.n[1]}. ${o?an(o.when)+" they "+o.rite+". ":""}When they were asked whom it was for, they all looked up, and that settled it. It is the ${e.c}${["th","st","nd","rd"][e.c%100>10&&e.c%100<14?0:e.c%10]||"th"} way they have found.`,i:"faith",c:t.faiths[e.f]?.col,s:o?.sign}},globalname:(t,e)=>{let o=e.n[0],i=e.v,r=e.a<13?Kt(i,nn,1):e.n[1]&&i%3===0?Kt(Math.floor(i/3),ln,3):Kt(i,sn,5);return{h:Kt(i,rn,97),t:`${r.replace("{A}",o).replace("{B}",on(e.n[1])).replace("{a}",e.a)}. ${Kt(i,hn,1009)}`,i:"faith",c:t.faiths.find(a=>a.one)?.col,s:t.faiths.find(a=>a.one)?.sign}}};var{max:dn,floor:gn}=Math,ua=25009,cn=()=>{let t=[],e=(o,i,r=0,a=22)=>{let n=[];for(let l=0;l<=a;l++){let s=6.2832*l/a;n.push(+(Qe(s)*o).toFixed(2),+(r+Ue(s)*i).toFixed(2))}t.push(n)};return e(.92,.92,0,30),e(.42,.92),t.push([0,-.92,0,.92],[-.92,0,.92,0],[-.78,.48,.78,.48],[-.78,-.48,.78,-.48]),t},wa={id:"global",k:109*3600,begin(t){let e=t.D,o=t.y,i=t.faiths.length;e.key(ua,1);let r=-1,a=-1;for(let s=3600;s<t.cap;s++){let h=o-t.born[s];if(t.uid[s]<0||h<14||h>90)continue;let A=t.fame[s]*.4+t.conv[s]+t.trait[s*T+3]*.8+e.r()*.3;A>a&&(a=A,r=s)}let n=t.faiths.filter(s=>!s.dead).sort((s,h)=>h.n-s.n||s.id-h.id),l={id:i,cause:"eye",y:+o.toFixed(2),d:t.dist[r],by:t.uid[r],who:t.name(r),creed:"somebody is looking in, and means well",act:5,rite:"look up and say nothing",when:"when the hands meet",taboo:"never say the other name out loud",n:0,peak:1,conv:.9,sign:cn(),col:"#2F7DB5",from:-1,seen:o,at:new Array(de).fill(0),step:5,name:"GLOBAL",one:1};t.faiths.push(l);for(let s=0;s<t.cap;s++){if(t.uid[s]<0)continue;let h=o-t.born[s],A=t.faith[s]>=0;if(h<5){t.faith[s]=-1;continue}t.faith[s]=i,t.conv[s]=Math.min(1,A?dn(.5,t.conv[s])+.2:.35+.4*e.r()),l.n++,l.at[t.dist[s]]++,t.recall(s,"joined",1.8,"GLOBAL"),t.stir(s,y.wonder,.5),t.stir(s,y.love,.35),t.stir(s,y.lonely,-.4),t.need[s*x+4]*=.5}l.peak=l.n;for(let s of n)s.dead=+o.toFixed(1),s.into=i,s.n=0,s.due=null;for(let s of t.works)!s.gone&&s.faith!==void 0&&s.faith>=0&&(s.faith=i,s.y1&&(l.holy=s.id));return t.note("global",9,{d:l.d,p:[l.by],n:[l.who,...n.slice(0,9).map(s=>s.name)],f:i,m:l.n,c:n.length}),l.due=[1e9,0],{id:i,y:+o.toFixed(2),len:t.faiths.length,ways:0,told:0}},month(t,e,o,i){let r=t.faiths[e.id],a=t.y,n=t.D;for(n.key(ua+1,i,o.d),r.seen=a,r.split=a,r.due=[1e9,0],r.doubt=0;e.len<t.faiths.length;){let l=t.faiths[e.len++];if(!l.dead){for(let s=0;s<t.cap;s++)t.uid[s]>=0&&t.faith[s]===l.id&&(t.faith[s]=e.id,r.n++);l.n=0,l.dead=+a.toFixed(1),l.into=e.id,l.way=++e.ways,t.note("globalway",2,{d:l.d,p:[l.by],n:[l.who,l.name],f:e.id,v:l.id,c:e.ways})}}for(let l of t.folk[o.d])t.uid[l]<0||(t.faith[l]<0?a-t.born[l]>=5&&(t.faith[l]=e.id,r.n++,t.conv[l]=.3+.4*n.r(),t.recall(l,"joined",1,"GLOBAL")):t.conv[l]<.16&&(t.conv[l]=.16+.12*n.r()));if(n.yes(.0032)&&t.folk[o.d].length>20){let l=t.folk[o.d].filter(A=>t.uid[A]>=0&&a-t.born[A]>6),s=n.pick(l),h=n.pick(l);s!==void 0&&h!==void 0&&(t.conv[s]=Math.min(1,t.conv[s]+.3),t.stir(s,y.love,.3),t.note("globalname",1.5,{d:o.d,p:[t.uid[s]],n:[t.name(s),s===h?"":t.name(h)],a:gn(a-t.born[s]),v:e.told++}))}},tell:ca};var un=[null,["you are tired","you are rested","tired"],["you are hungry","you have eaten","hungry"],["you long for company","you have had enough of people","longing for company"],["you are bored","you have seen something new","bored"],["you wonder what it is all for","you know what it is all for","what for"],["you are happy","you are not happy","happy"],["you are grieving","you have nothing to grieve about","grief"],["you are afraid","you are not afraid","fear"],["you are angry","you are calm","anger"],["you are full of wonder","nothing surprises you","wonder"],["you are fond of somebody","you are fond of nobody","love"],["it is night","it is day","night"],["the weather is bad","the weather is fine","bad weather"],["there is a sign in the sky","the sky is empty","a sign in the sky"],["you are old","you are young","age"],["you believe","you do not believe much","faith"],["you are poor","you have what you need","poor"],["there is little bread","there is plenty of bread","little bread"],["people trust each other","nobody trusts anybody","trust"],["the rust is going round","everybody is well","rust"],["you are proud","you have nothing to be proud of","pride"],["you are lonely","you are not lonely","lonely"],["you are a child","you are grown up","a child"],["you have somebody","you are on your own","has somebody"],["you have children","you have no children","has children"],["something is being built here","nothing is being built here","a building site"],["it is winter","it is summer","winter"],["many are asleep","hardly anybody is asleep","others sleep"],["everybody works","hardly anybody works","others work"],["everybody is eating","nobody is eating","others eat"],["everybody is talking","nobody is talking","others talk"],["everybody is out walking","nobody is out","others walk"],["everybody is looking up","nobody is looking up","others look up"],["everybody is praying","nobody is praying","others pray"],["everybody is tinkering","nobody is tinkering","others tinker"],["everybody is building","nobody is building","others build"],["everybody is at school","nobody is at school","others learn"],["everybody is dancing","nobody is dancing","others dance"],["everybody is in the square","the square is empty","others protest"],["the district is in mourning","nobody has died here lately","mourning"],["the big world has bad news","the big world has no bad news","bad news"],["the big world has something new","the big world is quiet","news"],["things have gone well lately","things have not gone well lately","good times"],["you live inside the watch","you live out on the workbench","inside the watch"],["you are good at what you do","you are only learning it","skill"],["it is morning","the morning is over","morning"],["it is evening","it is not evening yet","evening"],["you have a good friend","you have no real friend","a good friend"],["it is crowded at home","there is room for everybody","crowded"],["there is something you want to understand","you have understood something","wants to understand"],["you want to make something","you have made something","wants to make"],["you want to be of use","you have been of use","wants to be of use"]],wn=[["it has many turns","it is plain","many turns"],["it has many corners","it has few corners","corners"],["its edges are sharp","its edges are soft","sharp edges"],["it is tall","it is low","tall"],["one can walk right through it","it is closed","open"],["its walls are light","its walls are dark","light walls"],["its roof is warm in colour","its roof is cold in colour","warm roof"],["it has an odd foot","it stands plainly","odd foot"],["it has more or fewer turns than the others","it has as many turns as all the others","other turns"],["it has other corners than the rest","it has the corners of all the others","other corners"],["its edges are unlike the others","its edges are like all the others","other edges"],["it is not as tall as everything else","it is just as tall as everything else","other height"],["it is open where the others are closed","it is as open as the others","other openness"],["its walls are not the fashion","its walls are the fashion","other walls"],["its roof is not the fashion","its roof is the fashion","other roof"],["it stands differently","it stands like all the others","other foot"],["you like it yourself","you do not like it yourself","own taste"],["it is a house","it is not a house","a house"]],fn=["resting","working","eating","talking to somebody","going for a walk","looking at the sky","praying","tinkering","building","teaching","dancing","shouting in the square"];var fa=t=>t.charAt(0).toUpperCase()+t.slice(1),qe=t=>Math.round(t).toLocaleString("en"),ma=t=>t.length<2?t.join(""):t.slice(0,-1).join(", ")+" and "+t[t.length-1],mn=(t,e)=>{let o=t<64?un[t]:wn[t-64];return o?e>=0?o[0]:o[1]:""},pn=t=>t>.24?"does you a lot of good":t>.09?"does you good":t>0?"is a little better than one would think":t>-.09?"is not quite as good as one would think":t>-.24?"is no good":"is a mistake";function yn(t,e=!1){let[o,,i]=t,r=i[0]?.[0]===12,a=ma(o.map(([s,h])=>mn(s,h)).filter(Boolean));if(r)return fa(`${i[0][1]>=0?"people like a house when":"people do not like a house when"} ${a}`);let n=i.filter(s=>s[0]<12&&(Math.abs(s[1])>.02||s===i[0])).sort((s,h)=>Math.abs(h[1])-Math.abs(s[1])),l=n.map(([s,h])=>`${fn[s]} ${pn(h)}`);return fa(`when ${a}, ${ma(l)}`)+""}var at=t=>`\u201C${yn(t.q)}.\u201D`;var pa=[["They learn more slowly than they used to","They are born quicker learners","They no longer change their minds after every surprise.","What took their grandparents years to understand, they understand in months."],["They live more for the moment","They look further ahead","What comes after tomorrow counts for less than it used to.","What comes after tomorrow counts for more than it used to."],["Their heads have become calmer","Their heads grow more easily","It takes more to make them think something new.","It takes less and less to make them think something new."],["They listen to each other more","They trust their own heads more","They rather do what everybody does.","They do what they think is right, even if nobody else does."]],ya={brain:(t,e)=>({h:"They have begun to think",t:`${qe(e.c)} heads, and until this moment there was not one thought in any of them that somebody had not put there. From now on everybody grows their own nerve cells, one by one, wherever life surprises them. What they will think, nobody knows.`,i:"mind"}),brainfirst:(t,e)=>({h:"The first thought",t:`${e.n[0]} was surprised by something, stood still, and a cell grew where there had been nothing: ${at(e)} It is thought number one. Nobody has given it to them.`,i:"light"}),braindeep:(t,e)=>({h:e.x===2?"A thought about a thought":`A thought ${e.x} thoughts deep`,t:e.x===2?`${e.n[0]} has thought something that can only be understood by somebody who has already understood something else: ${at(e)} That has never happened before.`:`It stands on a thought, which stands on a thought, and so on, ${e.x} of them. ${e.n[0]} has it, and says it comes down to this: ${at(e)}`,i:"mind"}),brainbig:(t,e)=>({h:"The largest head in the city",t:`${e.n[0]} now has ${e.c} nerve cells that did not exist when they were born. Nobody has ever had that many. The newest one says: ${at(e)}`,i:"mind"}),brainspread:(t,e)=>({h:e.c>=3e3?"Half the city thinks the same":`${qe(e.c)} people have the same thought`,t:`${at(e)} ${e.n[0]?e.n[0]+" thought of it first":"Somebody thought of it first"}, in the year ${e.x}, and told somebody, and they told somebody. It is thought number ${qe(e.id)}, and it lives in ${qe(e.c)} heads.`,i:"word"}),brainagain:(t,e)=>({h:`Found ${qe(e.c)} times, by ${qe(e.c)} people`,t:`${at(e)} Nobody had told them. ${qe(e.c)} people have come upon it by themselves, each on their own${e.n[0]?`, and ${e.n[0]} was only the first`:""}. It looks as if it might be true.`,i:"eye"}),brainrow:(t,e)=>({h:"They cannot agree about it",t:`${qe(e.c)} people have the same thought in their heads, and ${e.x} per cent of them have come to one conclusion and the rest to the opposite. One side says: ${at(e)} The other side says that it is exactly the other way round. Both have it from experience.`,i:"fist"}),brainblood:(t,e)=>({h:pa[e.c][e.x],t:`It has happened over generations and nobody has decided it. ${pa[e.c][2+e.x]} Such people have had more children than the others, and the children are like them.`,i:"child"}),brainlost:(t,e)=>({h:"A thought has died out",t:`${qe(e.c)} people once had it: ${at(e)} It stopped being true, or somebody thought of something better. Since this year there is no head left that it lives in.`,i:"moon"}),brainup:(t,e)=>({h:"They know themselves better",t:`They can now tell ${e.c} per cent of what will do them good before they do it. When they began to think it was less, and nobody has taught them. They have found it out.`,i:"eye"})};var{floor:re,min:Se,max:Fe,abs:ve,round:ce,sqrt:kn}=Math,rt=46241,Cn=127*3600,O=32,ue=53,q=18,oo=64,Oe=12,P=255,En=.2,ka=.05,Ca=.1,Ea=.15,ba=.012,De=3,xe=.22,Ce=t=>t>3.9?3.9:t<-3.9?-3.9:t,io=t=>t>2.5?2.5:t<-2.5?-2.5:t,ao=t=>t>.99?.99:t<-.99?-.99:t,mt=(t,e)=>Fe(-127,Se(127,ce(t*e))),Bn=[["own",1],["n",1],["room",1],["vb",1],["er",1],["ee",1],["la",1],["lq",1],["lg",1],["ra",De],["rr",De],["rx",De*ue],["dna",4],["hi",3],["eye",q],["x",ue]],bn=[["row",1],["s",3],["a",2],["w",3],["q",1],["b",1],["v",2],["u",1],["from",1],["t",1],["h",1],["p",1]],Ht=class t{constructor(e){let o=e,i=e*O;this.cap=e,this.own=new Int32Array(o).fill(-1),this.n=new Uint8Array(o),this.room=new Uint8Array(o).fill(6),this.vb=new Float32Array(o).fill(-9),this.er=new Float32Array(o).fill(.15),this.ee=new Float32Array(o).fill(.2),this.eye=new Float32Array(o*q),this.hi=new Float32Array(o*3).fill(.4),this.dna=new Float32Array(o*4).fill(.5),this.row=new Int32Array(i).fill(-1),this.s=new Uint8Array(i*3).fill(P),this.a=new Uint8Array(i*2).fill(P),this.w=new Float32Array(i*3),this.q=new Float32Array(i),this.b=new Float32Array(i),this.v=new Float32Array(i*2),this.u=new Float32Array(i),this.from=new Int32Array(i).fill(-1),this.t=new Int32Array(i),this.h=new Float32Array(i),this.p=new Int8Array(i).fill(-1),this.x=new Float32Array(o*ue),this.la=new Int8Array(o).fill(-1),this.lq=new Float32Array(o),this.lg=new Float32Array(o),this.rx=new Float32Array(o*De*ue),this.ra=new Int8Array(o*De).fill(-1),this.rr=new Float32Array(o*De),this.tx=new Float64Array(ue),this.th=new Float64Array(O),this.ex=new Float64Array(q),this.free=[],this.used=0,this.key=new Map,this.nm=new Map,this._space(8192),this.stat=new Float64Array(8),this._last=-1}_space(e){let o=this.T,i=this.T={n:e,id:new Int32Array(e),by:new Int32Array(e),m:new Int32Array(e),of:new Int32Array(e),pre:new Int32Array(e),s:new Uint8Array(e*3),a:new Uint8Array(e*2),c:new Int32Array(e),d:new Uint8Array(e),e:new Uint8Array(e),re:new Uint16Array(e)};if(o)for(let r in i)r!=="n"&&i[r].set(o[r])}_name(e,o,i,r,a,n,l){return e+o*256+i*65536+n*16777216+","+(r+a*256)+","+(l<0?0:this.T.id[l])}_nameof(e){let o=this.T;return this._name(o.s[e*3],o.s[e*3+1],o.s[e*3+2],o.a[e*2],o.a[e*2+1],o.e[e],o.pre[e])}_thought(e,o,i,r,a,n,l,s,h,A,d){let g=this._name(r,a,n,l,s,h,A),u=this.key.get(g);if(u!==void 0)return this.T.re[u]<65535&&this.T.re[u]++,u;let k;this.free.length?k=this.free.pop():(this.used>=this.T.n&&this._space(this.T.n*2),k=this.used++);let p=this.T;return p.id[k]=++o.n,p.by[k]=e.uid[i],p.m[k]=re(e.k/se),p.of[k]=d,p.pre[k]=A,p.s[k*3]=r,p.s[k*3+1]=a,p.s[k*3+2]=n,p.a[k*2]=l,p.a[k*2+1]=s,p.e[k]=h,p.c[k]=0,p.d[k]=A<0?1:p.d[A]+1,p.re[k]=1,this.key.set(g,k),k}_less(e){if(--this.T.c[e]<=0){let o=this._nameof(e);this.key.get(o)===e&&this.key.delete(o),this.nm.delete(this.T.id[e]),this.T.id[e]=0,this.free.push(e)}}_wear(e,o){let i=this.T;this.row[e]=o,i.c[o]++,this.s[e*3]=i.s[o*3],this.s[e*3+1]=i.s[o*3+1],this.s[e*3+2]=i.s[o*3+2],this.a[e*2]=i.a[o*2],this.a[e*2+1]=i.a[o*2+1]}empty(e){let o=e*O;for(let i=this.n[e]-1;i>=0;i--)this._less(this.row[o+i]),this.row[o+i]=-1;this.n[e]=0,this.la[e]=-1;for(let i=0;i<De;i++)this.ra[e*De+i]=-1}fresh(e,o){this.empty(o),this.own[o]=e.uid[o],this.room[o]=5,this.vb[o]=-9,this.er[o]=.15,this.ee[o]=.2;for(let s=0;s<q;s++)this.eye[o*q+s]=0;for(let s=0;s<3;s++)this.hi[o*3+s]=.3;let i=e.D.key(rt+6,e.uid[o]),r=o*T,a=o*4,n=e.trait,l=this.dna;l[a]=J(.5+.24*i.bell()+.2*(n[r]-.5)),l[a+1]=J(.5+.24*i.bell()+.3*(n[r+3]-.5)),l[a+2]=J(.5+.24*i.bell()+.3*(n[r]-.5)),l[a+3]=J(.5+.24*i.bell()+.3*(n[r+2]-.5))}has(e,o){let i=e*O,r=this.row;for(let a=0,n=this.n[e];a<n;a++)if(r[i+a]===o)return a;return-1}needed(e,o){let i=e*O;for(let r=o+1,a=this.n[e];r<a;r++)if(this.p[i+r]===o)return!0;return!1}drop(e,o){let i=e*O,r=i+o,a=i+this.n[e],n=this.s,l=this.a,s=this.w,h=this.v;this._less(this.row[r]);for(let A=r;A<a-1;A++){let d=A+1;this.row[A]=this.row[d],this.q[A]=this.q[d],this.b[A]=this.b[d],this.u[A]=this.u[d],this.from[A]=this.from[d],this.t[A]=this.t[d],this.h[A]=this.h[d],this.p[A]=this.p[d];for(let g=0;g<3;g++)n[A*3+g]=n[d*3+g],s[A*3+g]=s[d*3+g];for(let g=0;g<2;g++)l[A*2+g]=l[d*2+g],h[A*2+g]=h[d*2+g]}this._last===e&&this.th.copyWithin(o,o+1,O),this.n[e]--,this.row[a-1]=-1;for(let A=r;A<a-1;A++)this.p[A]>o&&this.p[A]--}move(e,o){if(this.empty(o),this.own[e]<0){this.own[o]=-1;return}for(let[i,r]of Bn)this[i].copyWithin(o*r,e*r,e*r+r);for(let[i,r]of bn)this[i].copyWithin(o*O*r,e*O*r,(e+1)*O*r);for(let i=0;i<O;i++)this.row[e*O+i]=-1;this.n[e]=0,this.own[e]=-1,this.la[e]=-1}place(e,o,i){if(this.n[e]<this.room[e])return this.n[e];let r=e*O,a=-1;for(let n=0;n<this.n[e];n++)(a<0||this.u[r+n]<this.u[r+a])&&!this.needed(e,n)&&(a=n);return this.room[e]<O&&(a<0||this.u[r+a]>ba)&&o.yes(.5)?(this.room[e]++,this.n[e]):a<0||this.u[r+a]>i?-1:(this.drop(e,a),this.n[e])}wit(e){return this.own[e]<0?1:.8+.05*this.n[e]}mull(e,o,i,r,a,n,l,s,h){this.own[r]!==e.uid[r]&&this.fresh(e,r),this._last=r;let A=e._x,d=e._q,g=e._z,u=e.feel,k=r*H,p=this.tx,Q=this.th,I=a.share,f=4/l,m=r*O,c=this.n[r],E=re(e.k/se)%12;for(let K=1;K<18;K++)p[K]=A[K];p[18]=1-a.bread,p[19]=a.trust,p[20]=a.ail==="rust"?Se(1,2*a.rust):0,p[21]=u[k+y.pride],p[22]=u[k+y.lonely],p[23]=s<16?1:0,p[24]=e.mate[r]>=0?1:0,p[25]=e.kids[r]>0?1:0,p[26]=a.work>=0?1:0,p[27]=ve(E-5.5)/5.5;for(let K=0;K<R;K++){let V=I[n+K]*f;p[28+K]=V<1?V:1}p[40]=a.mourn&&e.y-a.mourn.y<2?1:0,p[41]=o.sad,p[42]=o.big,p[43]=J(.5+e.base[r]),p[44]=a.d<12?1:0,p[45]=e.skill[r*R+e.act[r]],p[46]=h===2||h===3?1:0,p[47]=h===5||h===6?1:0;let w=0;for(let K=r*6,V=K+6;K<V;K++)e.fr[K]>=0&&e.fa[K]>w&&(w=e.fa[K]);p[48]=w,p[49]=a.room<a.n*1.05?1:0;{let K=r*T,V=e.trait,pe=r*3,W=this.hi,ye=(F,z)=>{let ie=W[pe+F]+z;return W[pe+F]=ie>1?1:ie};d[7]+=p[50]=ye(0,.008+.045*V[K]);let Xe=ye(1,s<14?0:.006+.035*V[K+4]);p[51]=Xe,(a.work>=0||a.d>=12)&&(d[8]+=xe*Xe),d[9]+=xe*(p[52]=ye(2,s<14?0:.005+.025*V[K+1]+(s>45?.012:0))),d[7]+=(xe-1)*p[50],g[7]+=xe*p[50],(a.work>=0||a.d>=12)&&(g[8]+=xe*Xe),g[9]+=xe*p[52]}let C=this.s,b=this.a,B=this.w,v=this.v,D=this.b,M=this.p,L=this.q;for(let K=m,V=0;V<c;V++,K++){let pe=K*2,W=b[pe];if(W===Oe){Q[V]=0;continue}let ye=K*3,Xe=C[ye],F=C[ye+1],z=C[ye+2],ie=D[K];if(Xe!==P&&(ie+=B[ye]*p[Xe],F!==P&&(ie+=B[ye+1]*p[F],z!==P&&(ie+=B[ye+2]*p[z]))),M[K]>=0&&(ie+=L[K]*Q[M[K]]),ie<=0){Q[V]=0;continue}ie>1&&(ie=1),Q[V]=ie;let Ve=v[pe]*ie;d[W]+=Ve,g[W]+=Ve;let $e=b[pe+1];if($e!==P){let di=v[pe+1]*ie;d[$e]+=di,g[$e]+=di}}let U=J((.2-this.er[r])/.14)*(.2+1.3*this.dna[r*4+3]),G=0;i=-1e9;for(let K=0;K<R;K++){let V=g[K]+=U*d[K];V>i&&(i=V,G=K)}let Z=d[G];if(this.vb[r]<-8&&(this.vb[r]=Z),this.la[r]>=0){let K=.5*u[k]+.3*u[k+y.love]+.2*u[k+y.pride]+.2*u[k+y.wonder]-.6*u[k+y.anger]-.5*u[k+y.fear]-.5*u[k+y.grief]-.4*u[k+y.lonely];this._learn(e,o,r,this.lg[r]+En*(K-(o.mood[a.d]||0))+(.2+.6*this.dna[r*4+1])*(Z-this.vb[r]),s)}this.vb[r]+=.05*(Z-this.vb[r]);let X=r*ue,Ae=this.x;for(let K=1;K<ue;K++)Ae[X+K]=p[K];return i}_learn(e,o,i,r,a){let n=this.la[i],l=i*ue,s=this.x,h=i*O,A=r-this.lq[i],d=A>.6?.6:A<-.6?-.6:A,g=d<0?-d:d,u=(a<20?1.6:a>60?.6:1)*(.5+this.dna[i*4]),k=this.stat;k[0]++,k[1]+=A*A,k[2]+=r,k[3]+=r*r,this.er[i]+=.05*(g-this.er[i]);let p=i*R*18+n*18,Q=e.W,I=ka*u*d;Q[p]=io(Q[p]+I);for(let D=1;D<18;D++)Q[p+D]=io(Q[p+D]+I*s[l+D]);let f=this.s,m=this.a,c=this.w,E=this.v,w=this.u,C=this.h,b=0,B=-1;for(let D=0,M=h;D<this.n[i];D++,M++){let L=C[M];if(L<=0){w[M]*=.9985;continue}let U=m[M*2]===n?M*2:m[M*2+1]===n?M*2+1:-1;if(U<0){L>.6&&m[M*2+1]===P&&m[M*2]!==Oe&&(B=D);continue}let G=E[U],Z=G*L;if(L>b&&(b=L),w[M]+=.05*(2*d*Z+Z*Z-w[M]),E[U]=ao(G+Ca*u*d*L),L<1){let X=Ea*u*d*G,Ae=M*3;for(let K=0;K<3;K++){let V=f[Ae+K];V!==P&&(c[Ae+K]=Ce(c[Ae+K]+X*s[l+V]))}this.b[M]=Ce(this.b[M]+X),this.p[M]>=0&&(this.q[M]=Ce(this.q[M]+X*C[h+this.p[M]]))}}g>.1&&g>1.7*this.er[i]&&b<.6&&this._sprout(e,o,i,n,d,s,l,o.mu,o.dv,0,B);for(let D=0,M=h;D<this.n[i];D++,M++)C[M]=0;let v=re(e.k/se);if(g>1.3*this.er[i]){let D=i*De+v%De,M=D*ue;this.ra[D]=n,this.rr[D]=r;let L=this.rx;for(let U=1;U<ue;U++)L[M+U]=s[l+U]}(v+e.uid[i]&1)===0&&this._dream(e,i,i*De+((v>>1)+e.uid[i])%De,u*.8)}_dream(e,o,i,r){let a=this.ra[i];if(a<0)return;let n=this.rx,l=i*ue,s=o*O,h=this.s,A=this.a,d=this.w,g=this.v,u=this._h||=new Float64Array(O),k=o*R*18+a*18,p=e.W,Q=p[k];for(let c=1;c<18;c++)Q+=p[k+c]*n[l+c];let I=this.n[o];for(let c=0,E=s;c<I;c++,E++){if(u[c]=0,A[E*2]===Oe)continue;let w=E*3,C=this.b[E];for(let B=0;B<3;B++){let v=h[w+B];v!==P&&(C+=d[w+B]*n[l+v])}if(this.p[E]>=0&&(C+=this.q[E]*u[this.p[E]]),C<=0)continue;let b=u[c]=C>1?1:C;A[E*2]===a?Q+=g[E*2]*b:A[E*2+1]===a&&(Q+=g[E*2+1]*b)}let f=Fe(-.6,Se(.6,this.rr[i]-Q)),m=ka*r*f;p[k]=io(p[k]+m);for(let c=1;c<18;c++)p[k+c]=io(p[k+c]+m*n[l+c]);for(let c=0,E=s;c<I;c++,E++){let w=u[c];if(w<=0)continue;let C=A[E*2]===a?E*2:A[E*2+1]===a?E*2+1:-1;if(C<0)continue;let b=g[C];if(g[C]=ao(b+Ca*r*f*w),w<1){let B=Ea*r*f*b,v=E*3;for(let D=0;D<3;D++){let M=h[v+D];M!==P&&(d[v+D]=Ce(d[v+D]+B*n[l+M]))}this.b[E]=Ce(this.b[E]+B),this.p[E]>=0&&(this.q[E]=Ce(this.q[E]+B*u[this.p[E]]))}}f<.05&&f>-.05&&(this.ra[i]=-1)}_sprout(e,o,i,r,a,n,l,s,h,A,d){let g=e.D.key(rt,e.uid[i],e.k+A),u=i*O;if(!g.yes(.25+.6*this.dna[i*4+2]))return;if(d>=0&&g.yes(.35)&&!this.needed(i,d)){let M=u+d,L=this.row[M],U=this.T,G=this._thought(e,o,i,U.s[L*3],U.s[L*3+1],U.s[L*3+2],U.a[L*2],r,U.e[L],U.pre[L],U.id[L]);if(this.has(i,G)>=0)return;this._wear(M,G),this._less(L),this.v[M*2+1]=.4*a,this.from[M]=-1,this.t[M]=re(e.k/se),o.more++;return}let k=0,p=s.length,Q=this._w||=new Float64Array(64);for(let M=A?0:1;M<p;M++){let L=(n[l+M]-s[M])/(.06+h[M]);k+=Q[M]=L*L}if(k<4)return;let I=1+(g.yes(.72)?1:0)+(g.yes(.3)?1:0),f=[];for(let M=0;M<I;M++){let L=g.r()*k,U=A?0:1;for(;U<p-1&&(L-=Q[U])>0;)U++;if(Q[U]<=0)break;f.push(U),k-=Q[U],Q[U]=0}let m=0;for(let M of f){let L=n[l+M]-s[M];m+=L*L}if(m<.02)return;f.sort((M,L)=>M-L);let c=this.place(i,g,.3*a*a);if(c<0)return;let E=u+c,w=.9,C=-1,b=a>0?8:0;for(let M=0;M<3;M++){let L=f[M];if(L===void 0){this.w[E*3+M]=0;continue}let U=Ce(1.2*(n[l+L]-s[L])/m);this.w[E*3+M]=U,w-=U*n[l+L],U>0&&(b|=1<<M)}if(this.q[E]=0,g.yes(.5)){let M=.3;for(let L=0;L<c;L++)this.h[u+L]>M&&this.T.d[this.row[u+L]]<60&&this.a[(u+L)*2]===Oe==A>0&&(M=this.h[u+L],C=L);C>=0&&(this.q[E]=.6,w-=.6*M)}let B=this._thought(e,o,i,A+f[0],f.length>1?A+f[1]:P,f.length>2?A+f[2]:P,r,P,b,C<0?-1:this.row[u+C],0),v=this.T,D=this.has(i,B);if(D>=0){let M=u+D;for(let L=0;L<3;L++)this.w[M*3+L]=.5*(this.w[M*3+L]+this.w[E*3+L]);this.b[M]=.5*(this.b[M]+Ce(w)),this.v[M*2]=ao(this.v[M*2]+.2*a);return}this._wear(E,B),this.p[E]=C,this.b[E]=Ce(w),this.v[E*2]=.5*a,this.v[E*2+1]=0,this.u[E]=.25*a*a,this.from[E]=-1,this.t[E]=re(e.k/se),this.h[E]=0,this._last===i&&(this.th[c]=0),this.n[i]=c+1,o.new++,o.n===1?this._tell(e,o,i,c,"brainfirst",7.5):v.d[B]>o.deep&&(o.deep=v.d[B],o.deep>1&&this._tell(e,o,i,c,"braindeep",3+Se(3,o.deep*.5))),this.n[i]>o.most&&(o.most=this.n[i],o.most%4===0&&o.most>7&&this._tell(e,o,i,c,"brainbig",3.2+o.most/12))}_combine(e,o,i,r){let a=i*O,n=this.n[i],l=this.T;if(n<2)return!1;let s=-1,h=-1,A=0,d=0;for(let b=0;b<n;b++){let B=a+b;if(this.a[B*2]===Oe)continue;let v=this.u[B]*r.r();v>A?(d=A,h=s,A=v,s=b):v>d&&(d=v,h=b)}if(s<0||h<0||l.d[this.row[a+s]]>59)return!1;let g=a+h,u=-1,k=0;for(let b=0;b<3;b++)this.s[g*3+b]!==P&&ve(this.w[g*3+b])>ve(k)&&(k=this.w[g*3+b],u=this.s[g*3+b]);if(u<0)return!1;let p=this.row[a+s],Q=this.v[g*2],I=this.a[g*2],f=(k>0?1:0)+(Q>0?8:0),m=this._name(u,P,P,I,P,f,p),c=this.key.get(m);if(c!==void 0&&this.has(i,c)>=0)return!1;let E=this.room[i]<O&&n>=this.room[i]&&r.yes(.3)?(this.room[i]++,n):this.place(i,r,.7*d);if(E<0||(s=this.has(i,p),s<0))return!1;let w=this._thought(e,o,i,u,P,P,I,P,f,p,0),C=a+E;return this._wear(C,w),this.p[C]=s,this.w[C*3]=Fe(-1.6,Se(1.6,k)),this.w[C*3+1]=this.w[C*3+2]=0,this.q[C]=.8,this.b[C]=k>0?-.6:.6,this.v[C*2]=.5*Q,this.v[C*2+1]=0,this.u[C]=.7*d,this.from[C]=-1,this.t[C]=re(e.k/se),this.h[C]=0,this.n[i]=E+1,o.made++,this.T.d[w]>o.deep&&(o.deep=this.T.d[w],o.deep>1&&this._tell(e,o,i,E,"braindeep",3+Se(3,o.deep*.5))),!0}_tell(e,o,i,r,a,n){let l=this.row[i*O+r],s=this.T;e.note(a,n,{d:e.dist[i],p:[e.uid[i]],n:[e.name(i)],id:s.id[l],q:this.form(i,r),c:this.n[i],x:s.d[l]})}form(e,o){let i=e*O+o,r=this.row[i],a=this.T,n=[],l=[];for(let s=0;s<3;s++)this.s[i*3+s]!==P&&n.push([this.s[i*3+s],+this.w[i*3+s].toFixed(2)]);for(let s=0;s<2;s++)this.a[i*2+s]!==P&&l.push([this.a[i*2+s],+this.v[i*2+s].toFixed(3)]);return[n,+this.b[i].toFixed(2),l,a.pre[r]>=0?a.id[a.pre[r]]:0]}give(e,o,i,r,a,n=1){if(this.own[i]!==e.uid[i]||this.own[r]!==e.uid[r]||!this.n[r])return-1;let l=r*O,s=this.T,h=-1,A=4e-4;for(let m=0;m<this.n[r];m++){let c=this.u[l+m]*(.4+a.r());c>A&&this.has(i,this.row[l+m])<0&&(A=c,h=m)}if(h<0)return-1;for(;this.p[l+h]>=0&&this.has(i,this.row[l+this.p[l+h]])<0;)h=this.p[l+h];let d=this.u[l+h]*.6*n,g=this.place(i,a,d);if(g<0)return-1;let u=i*O+g,k=l+h,p=this.row[k],Q=s.pre[p],I=Q<0?-1:this.has(i,Q);if(Q>=0&&I<0)return-1;let f=-1;if(a.yes(.03)){let m=p*3,c=[s.s[m],s.s[m+1],s.s[m+2]],E=[s.a[p*2],s.a[p*2+1]],w=E[0]===Oe,C=a.int(3);if(!w&&(c[C]===P||a.yes(.35))){let B=E[1]===P?0:a.int(2),v=a.int(R);v===E[1-B]&&(v=(v+1)%R),E[B]=v}else{let B=w?oo+a.int(q-1):1+a.int(ue-1);c[C]!==P&&!c.includes(B)&&(c[C]=B)}let b=this._thought(e,o,i,c[0],c[1],c[2],E[0],E[1],s.e[p],Q,s.id[p]);if(this.has(i,b)>=0)return-1;b!==p&&(p=b,o.wrong++),f=1}this._wear(u,p);for(let m=0;m<3;m++)this.w[u*3+m]=Ce(this.w[k*3+m]*(1+.08*a.bell()));this.b[u]=this.b[k],this.q[u]=this.q[k];for(let m=0;m<2;m++)this.v[u*2+m]=this.v[k*2+m]*.75;return this.u[u]=d,this.from[u]=e.uid[r],this.t[u]=re(e.k/se),this.h[u]=0,this._last===i&&(this.th[g]=0),this.p[u]=I,this.n[i]=g+1,o.told++,g}agree(e,o,i,r,a){let n=o*O,l=i*O;for(let s=0,h=this.n[o];s<h;s++){let A=this.has(i,this.row[n+s]);if(A<0)continue;let d=n+s,g=l+A;ro(this.b,d,g,r,a),ro(this.q,d,g,r,a);for(let u=0;u<3;u++)ro(this.w,d*3+u,g*3+u,r,a);for(let u=0;u<2;u++)ro(this.v,d*2+u,g*2+u,r,a)}for(let s=0;s<q;s++){let h=this.eye[i*q+s]-this.eye[o*q+s];this.eye[o*q+s]+=.5*r*h,this.eye[i*q+s]-=.5*a*h}}_see(e,o,i,r){let a=this.ex,n=0,l=0;for(let s=0;s<8;s++)a[s]=i[s],a[8+s]=ve(i[s]-r[s]),n+=ve(e.gene[o*oe+4+s]/255-i[s]),l+=a[8+s];return a[16]=J(1.12-n/8*1.9+(l/8-.13)*1.6),a[17]=1,a}like(e,o,i,r){let a=this._see(e,o,i,r),n=o*O,l=this.th,s=.35+.4*a[16];for(let h=0;h<q;h++)s+=this.eye[o*q+h]*a[h];for(let h=0,A=this.n[o];h<A;h++){let d=n+h;if(l[h]=0,this.a[d*2]!==Oe)continue;let g=this.b[d];for(let k=0;k<3;k++){let p=this.s[d*3+k];p!==P&&(g+=this.w[d*3+k]*a[p-oo])}this.p[d]>=0&&(g+=this.q[d]*l[this.p[d]]);let u=l[h]=g<=0?0:g>=1?1:g;s+=this.v[d*2]*u}return s}seen(e,o,i,r,a,n){this.own[i]!==e.uid[i]&&this.fresh(e,i),this._last=-1;let l=this.like(e,i,r,a),s=this.ex,h=this.th,A=i*O,d=Fe(-.6,Se(.6,n-l));this.stat[4]++,this.stat[5]+=(n-l)*(n-l),this.stat[6]+=n,this.stat[7]+=n*n,this.ee[i]+=.08*(ve(d)-this.ee[i]),this._p+=l,this._c++;let g=0;for(let u=0;u<q;u++)this.eye[i*q+u]=Fe(-1.2,Se(1.2,this.eye[i*q+u]+.03*d*s[u]));for(let u=0;u<this.n[i];u++){let k=A+u,p=h[u];if(this.a[k*2]!==Oe||p<=0)continue;let Q=this.v[k*2],I=Q*p;if(g=Fe(g,p),this.u[k]+=.08*(2*d*I+I*I-this.u[k]),this.v[k*2]=ao(Q+.12*d*p),p<1){let f=.2*d*Q;for(let m=0;m<3;m++){let c=this.s[k*3+m];c!==P&&(this.w[k*3+m]=Ce(this.w[k*3+m]+f*s[c-oo]))}this.b[k]=Ce(this.b[k]+f),this.p[k]>=0&&(this.q[k]=Ce(this.q[k]+f*h[this.p[k]]))}}if(ve(d)>.13&&ve(d)>1.3*this.ee[i]&&g<.6){let u=this.h;for(let k=0;k<this.n[i];k++)u[A+k]=h[k];this._sprout(e,o,i,Oe,d,s,0,o.emu,o.edv,oo,-1);for(let k=0;k<this.n[i];k++)u[A+k]=0;this.la[i]=-1}}pack(){let e=[],o=[];for(let c=0;c<this.cap;c++)this.own[c]>=0&&e.push(c);let i=this.T,r=[];for(let c=0;c<this.used;c++)i.c[c]>0&&r.push(c);r.sort((c,E)=>i.id[c]-i.id[E]);let a=new Int32Array(this.used),n=e.length,l=r.length;r.forEach((c,E)=>{a[c]=E});let s=[];for(let c of e)for(let E=0;E<this.n[c];E++)s.push(c*O+E);let h=s.length,A=(c,E,w)=>{let C=new c(E);for(let b=0;b<E;b++)C[b]=w(b);o.push(new Uint8Array(C.buffer))},d=Int8Array,g=Uint8Array,u=(c,E)=>{for(let w=0;w<32;w+=8)A(g,c,C=>E(C)>>w&255)},k=new Map,p=c=>{if(c<0)return c+2;let E=k.get(c);return E===void 0&&k.set(c,E=k.size+2),E};o.push(new g(Int32Array.of(n,h,l,0).buffer)),A(Int32Array,n,c=>e[c]),A(Int32Array,n,c=>this.own[e[c]]),A(g,n,c=>this.n[e[c]]),A(g,n,c=>this.room[e[c]]),A(d,n,c=>this.vb[e[c]]<-8?-128:mt(this.vb[e[c]],100)),A(g,n,c=>Se(255,ce(this.er[e[c]]*400))),A(g,n,c=>Se(255,ce(this.ee[e[c]]*400)));for(let c=0;c<3;c++)A(g,n,E=>ce(this.hi[e[E]*3+c]*250));for(let c=0;c<4;c++)A(g,n,E=>ce(this.dna[e[E]*4+c]*250));for(let c=0;c<q;c++)A(d,n,E=>mt(this.eye[e[E]*q+c],100));u(h,c=>a[this.row[s[c]]]);for(let c=0;c<3;c++)A(d,h,E=>mt(this.w[s[E]*3+c],32));A(d,h,c=>mt(this.q[s[c]],32)),A(d,h,c=>mt(this.b[s[c]],32));for(let c=0;c<2;c++)A(d,h,E=>mt(this.v[s[E]*2+c],127));A(d,h,c=>mt(this.u[s[c]],2e3));{let c=Int32Array.from(s,w=>p(this.from[w])),E=Int32Array.from(s,(w,C)=>this.t[w]-(C&&re(s[C-1]/O)===re(w/O)?this.t[s[C-1]]:0));u(h,w=>c[w]),u(h,w=>E[w])}A(d,h,c=>this.p[s[c]]);for(let c of["id","by","m","of"]){let E=0,w=new Int32Array(l);for(let C=0;C<l;C++){let b=c==="by"?p(i.by[r[C]]):i[c][r[C]];w[C]=c==="id"||c==="m"?b-E:b,E=b}u(l,C=>w[C])}u(l,c=>i.pre[r[c]]<0?0:a[i.pre[r[c]]]+1);for(let c=0;c<3;c++)A(g,l,E=>i.s[r[E]*3+c]);for(let c=0;c<2;c++)A(g,l,E=>i.a[r[E]*2+c]);A(g,l,c=>i.d[r[c]]),A(g,l,c=>i.e[r[c]]),A(g,l,c=>i.re[r[c]]&255),A(g,l,c=>i.re[r[c]]>>8);{let c=[...k.keys()];o.push(new g(Int32Array.of(c.length,0).buffer)),u(c.length,E=>c[E])}o.push(new g(Float64Array.from(this.stat).buffer));let Q=new TextEncoder().encode([...this.nm].map(c=>c.join(" ")).join(`
`));o.push(new g(Int32Array.of(Q.length,0).buffer),Q);let I=0;for(let c of o)I+=c.length+7&-8;let f=new g(I),m=0;for(let c of o)f.set(c,m),m+=c.length+7&-8;return f}static from(e,o){let i=new t(e),r=0,a=(D,M)=>{let L=M*D.BYTES_PER_ELEMENT,U=new D(o.slice(r,r+L).buffer);return r+=L+7&-8,U},n=Uint8Array,l=Int8Array,s=D=>{let M=a(n,D),L=a(n,D),U=a(n,D),G=a(n,D),Z=new Int32Array(D);for(let X=0;X<D;X++)Z[X]=M[X]|L[X]<<8|U[X]<<16|G[X]<<24;return Z},[h,A,d]=a(Int32Array,4),g=a(Int32Array,h),u=a(Int32Array,h),k=a(n,h),p=a(n,h),Q=a(l,h),I=a(n,h),f=a(n,h),m=new Int32Array(A),c=0;for(let D=0;D<h;D++){let M=g[D];i.own[M]=u[D],i.n[M]=k[D],i.room[M]=p[D],i.vb[M]=Q[D]===-128?-9:Q[D]/100,i.er[M]=I[D]/400,i.ee[M]=f[D]/400;for(let L=0;L<k[D];L++)m[c++]=M*O+L}for(let D=0;D<3;D++){let M=a(n,h);for(let L=0;L<h;L++)i.hi[g[L]*3+D]=M[L]/250}for(let D=0;D<4;D++){let M=a(n,h);for(let L=0;L<h;L++)i.dna[g[L]*4+D]=M[L]/250}for(let D=0;D<q;D++){let M=a(l,h);for(let L=0;L<h;L++)i.eye[g[L]*q+D]=M[L]/100}let E=s(A),w=(D,M,L,U)=>{let G=a(l,A);for(let Z=0;Z<A;Z++)D[m[Z]*M+L]=G[Z]/U};for(let D=0;D<3;D++)w(i.w,3,D,32);w(i.q,1,0,32),w(i.b,1,0,32);for(let D=0;D<2;D++)w(i.v,2,D,127);w(i.u,1,0,2e3);{let D=s(A),M=s(A);for(let L=0;L<A;L++)i.from[m[L]]=D[L],i.t[m[L]]=M[L]+(L&&re(m[L-1]/O)===re(m[L]/O)?i.t[m[L-1]]:0)}w(i.p,1,0,1);let C=8192;for(;C<d;)C*=2;C>i.T.n&&i._space(C);let b=i.T;i.used=d;for(let D of["id","by","m","of"]){let M=s(d),L=0;for(let U=0;U<d;U++)D==="id"||D==="m"?L=b[D][U]=M[U]+L:b[D][U]=M[U]}{let D=s(d);for(let M=0;M<d;M++)b.pre[M]=D[M]-1}for(let D=0;D<3;D++){let M=a(n,d);for(let L=0;L<d;L++)b.s[L*3+D]=M[L]}for(let D=0;D<2;D++){let M=a(n,d);for(let L=0;L<d;L++)b.a[L*2+D]=M[L]}b.d.set(a(n,d)),b.e.set(a(n,d));{let D=a(n,d),M=a(n,d);for(let L=0;L<d;L++)b.re[L]=D[L]|M[L]<<8}for(let D=0;D<A;D++)i._wear(m[D],E[D]);for(let D=0;D<d;D++)i.key.set(i._nameof(D),D);{let[D]=a(Int32Array,2),M=s(D),L=U=>U<2?U-2:M[U-2];for(let U=0;U<A;U++)i.from[m[U]]=L(i.from[m[U]]);for(let U=0;U<d;U++)b.by[U]=L(b.by[U])}i.stat.set(a(Float64Array,8));let[B]=a(Int32Array,2),v=new TextDecoder().decode(a(n,B));if(v)for(let D of v.split(`
`)){let M=D.indexOf(" ");i.nm.set(+D.slice(0,M),D.slice(M+1))}return i}},Ba=t=>.5*t[y.joy]+.3*t[y.love]+.2*t[y.pride]+.2*t[y.wonder]-.6*t[y.anger]-.5*t[y.fear]-.5*t[y.grief]-.4*t[y.lonely],ro=(t,e,o,i,r)=>{let a=t[o]-t[e];t[e]+=i*a,t[o]-=r*a},Da={id:"brain",k:Cn,begin(t){let e=t.br=new Ht(t.cap);for(let o=0;o<t.cap;o++)t.uid[o]>=0&&e.fresh(t,o);return t.note("brain",9,{n:[],c:t.at.size}),{n:0,new:0,told:0,wrong:0,more:0,made:0,deep:0,most:0,sad:0,big:0,mood:t.ward.map(o=>Ba(o.avg)),v0:0,liked:.5,ey:[],mu:Array(ue).fill(.3),dv:Array(ue).fill(.25),emu:[...Array(q-1).fill(.4),1],edv:Array(q).fill(.2),h:[],top:[],up:0,row:0,dna:null}},mull(t,e,o,i,r,a,n,l,s){return t.br.mull(t,e,o,i,r,a,n,l,s)},think(t,e,o,i,r){let a=t.br;if(a._last!==o||(a._last=-1,a.own[o]!==t.uid[o]))return;let n=t.act[o],l=o*O,s=a.th;a.la[o]=n,a.lq[o]=t._q[n];let h=t._g,A=t.trait[o*T];for(let u=0,k=a.n[o];u<k;u++)a.h[l+u]=s[u];if((r&7)===0){let u=a.tx,k=e.mu,p=e.dv;for(let Q=1;Q<ue;Q++){let I=u[Q]-k[Q];k[Q]+=8e-4*I,p[Q]+=8e-4*(ve(I)-p[Q])}}let d=a.hi,g=o*3;if(n===7){let u=t.D.key(rt+7,t.uid[o],r),k=u.yes(.35+.4*A)&&a._combine(t,e,o,u);h+=xe*d[g]*(k?1.4:.6),d[g]*=k?.12:.55}else n===8&&t._g>-.1?(h+=xe*d[g+1]*(.5+.8*e.liked),d[g+1]*=.15):n===5&&(i.sign>.12||e.big>.3)&&(h+=.6*xe*d[g],d[g]*=.6);if(n===9){let u=t.D.key(rt+1,t.uid[o],r),k=t.folk[i.d];for(let p=0;p<6;p++){let Q=k[u.int(k.length)];if(Q===void 0||Q===o||t.uid[Q]<0||t.y-t.born[Q]>22||t.y-t.born[Q]<3||a.own[Q]!==t.uid[Q])continue;let I=a.give(t,e,Q,o,u)>=0;h+=xe*d[g+2]*(I?1.3:.6),d[g+2]*=I?.12:.5,d[Q*3]*=I?.5:.8,a.agree(t,Q,o,.3,0);break}}if(a.lg[o]=h,re(r/se)%12===t.uid[o]%12){let u=t.y-t.born[o],k=re(r/se);for(let p=a.n[o]-1;p>=0;p--)a.u[l+p]<.1*ba&&k-a.t[l+p]>18&&!a.needed(o,p)&&a.drop(o,p);if(u>66&&a.n[o]>3&&t.D.key(rt+2,t.uid[o],r).yes((u-66)*.022)){let Q=a.n[o]-1;a.needed(o,Q)||a.drop(o,Q)}}},talk(t,e,o,i,r){let a=t.br;if(a.own[o]!==t.uid[o]||a.own[i]!==t.uid[i])return;let n=t.D.key(rt+3,t.uid[o],t.k);if(!n.yes(.15+.3*r))return;let l=t.base[i]>=t.base[o];a.give(t,e,l?o:i,l?i:o,n),a.agree(t,o,i,l?.25:.12,l?.12:.25)},born(t,e,o,i,r){let a=t.br,n=t.D.key(rt+4,t.uid[o]),l=[i,r].filter(s=>s!==void 0&&s>=0&&t.uid[s]>=0&&a.own[s]===t.uid[s]);if(a.fresh(t,o),l.length){let s=a.dna,h=o*4;for(let A=0;A<4;A++)s[h+A]=J(.92*s[l[n.int(l.length)]*4+A]+.08*s[h+A]+.07*n.bell());for(let A=0;A<q;A++){let d=0;for(let g of l)d+=a.eye[g*q+A];a.eye[o*q+A]=.8*d/l.length}}for(let s of l)for(let h=0,A=1+n.int(2);h<A;h++)a.give(t,e,o,s,n,.7)},died(t,e,o){t.br.own[o]===t.uid[o]&&(t.br.empty(o),t.br.own[o]=-1)},month(t,e,o){e.mood[o.d]=Ba(o.avg),o.d===0&&(e.sad*=.9,e.big*=.9)},news(t,e,o){o.grave?e.sad=1:e.big=1},imagine(t,e,o,i,r){let a=t.br;a.own[i]!==t.uid[i]&&a.fresh(t,i);let n=t.law.long.fash,l=i*O,s=0;for(let u=0;u<a.n[i];u++)a.a[(l+u)*2]===Oe&&s++;let h=Se(9,3+s+re(3*t.skill[i*R+8])),A=o,d=a.like(t,i,o.f,n),g=d;for(let u=1;u<h;u++){let k=r(),p=a.like(t,i,k.f,n);p<g&&(g=p),p>d&&(d=p,A=k)}return A.i=[h,ce(100*d),ce(100*g)],A},marked(t,e,o,i,r,a){let n=t.br,l=t.D.key(rt+5,o.n);n._p=n._c=0;for(let h of[o.u,...o.h.slice(1,8)]){let A=t.at.get(h);A!==void 0&&n.seen(t,e,A,r,a,i/100)}for(let h=0;h<300;h++){let A=l.int(t.cap);t.uid[A]>=0&&t.y-t.born[A]>=5&&n.seen(t,e,A,r,a,i/100)}n._c&&(e.ey.push([i,ce(100*n._p/n._c)]),e.ey.length>160&&e.ey.shift()),e.liked+=.02*(i/100-e.liked);let s=n.ex;for(let h=0;h<q;h++){let A=s[h]-e.emu[h];e.emu[h]+=.02*A,e.edv[h]+=.02*(ve(A)-e.edv[h])}},year(t,e,o){let i=t.br,r=i.T,a=i.stat,n=r.n;for(let w=0;w<t.cap;w++)i.own[w]>=0&&i.own[w]!==t.uid[w]&&(i.empty(w),i.own[w]=-1);let l=0,s=0,h=0,A=-1,d=0,g=0,u=[0,0,0,0],k=new Int32Array(n);for(let w=0;w<t.cap;w++)if(i.own[w]>=0){s++,l+=i.n[w];for(let C=0;C<4;C++)u[C]+=i.dna[w*4+C];for(let C=0,b=w*O;C<i.n[w];C++,b++){i.v[b*2]>0&&k[i.row[b]]++;let B=i.from[b];B>=0&&!t.at.has(B)&&!t.gone.has(B)&&(i.from[b]=-2)}}for(let w=0;w<4;w++)u[w]=ce(1e3*u[w]/Fe(1,s));for(let w=0;w<i.used;w++)if(r.c[w]>0&&(h++,(A<0||r.c[w]>r.c[A])&&(A=w),t.at.has(r.by[w])||t.gone.has(r.by[w])||(r.by[w]=-2),r.c[w]>=12&&!i.nm.has(r.id[w]))){let b=t.who(r.by[w]);b&&i.nm.set(r.id[w],b)}for(let w of t.ward)w.open&&w.n&&(d+=e.mood[w.d]*w.n,g+=w.n);let p=a[0]>50?(a[3]-a[2]*a[2]/a[0])/a[0]:0;!e.v0&&p>0&&(e.v0=p);let Q=e.v0&&a[0]?J(1-a[1]/a[0]/e.v0):0,I=0;if(e.ey.length>30){let w=e.ey.length,C=0,b=0,B=0,v=0,D=0;for(let[U,G]of e.ey)C+=U,b+=G,B+=U*U,v+=G*G,D+=U*G;let M=B-C*C/w,L=v-b*b/w;M>0&&L>0&&(I=J((D-C*b/w)/kn(M*L)))}e.h.push([o+1,ce(1e3*Q),ce(1e3*I),ce(100*l/Fe(1,s)),e.deep,h,A<0?0:r.c[A],ce(1e3*d/Fe(1,g)),ce(1e3*a[6]/Fe(1,a[4])),...u]),e.h.length>480&&(e.h=e.h.filter((w,C)=>C>=240||C%2===0)),a.fill(0);let f=re(20*Q)*5;if(f>e.up&&e.h.length>3&&(e.up=f,f>=30&&t.note("brainup",3+f/25,{n:[],c:f})),!e.dna)e.dna=u.slice();else for(let w=0;w<4;w++)ve(u[w]-e.dna[w])>=60&&(t.note("brainblood",3.8,{n:[],c:w,x:u[w]>e.dna[w]?1:0,v:u[w]}),e.dna[w]=u[w]);let m=[];for(let w=0;w<i.used;w++)r.c[w]>=60&&m.push(w);m.sort((w,C)=>r.c[C]-r.c[w]||r.id[w]-r.id[C]);for(let w of m.slice(0,40))e.top.some(C=>C.id===r.id[w])||e.top.push({id:r.id[w],n:i.nm.get(r.id[w])||t.who(r.by[w])||"",by:r.by[w],m:r.m[w],of:r.of[w],s:[...r.s.subarray(w*3,w*3+3)],a:[...r.a.subarray(w*2,w*2+2)],e:r.e[w],d:r.d[w],pre:r.pre[w]<0?0:r.id[r.pre[w]],h:[],mx:0,re:1});let c=new Map,E=w=>{for(let C=0;C<t.cap;C++)if(i.own[C]>=0){let b=i.has(C,w);if(b>=0)return i.form(C,b)}return null};for(let w=0;w<i.used;w++)r.c[w]>=1&&c.set(r.id[w],w);for(let w of e.top){let C=c.get(w.id),b=C===void 0?0:r.c[C];if(w.h.push([o+1,b]),w.h.length>90&&(w.h=w.h.filter((B,v)=>v>=45||v%2===0)),w.pro=b?ce(100*k[C]/b):0,b){for(let B of[25,100,400])r.re[C]>=B&&w.re<B&&t.note("brainagain",2.4+B/200,{p:[w.by],n:[w.n],id:w.id,q:E(C),c:B});w.re=r.re[C]}for(let B of[100,500,1e3,2e3,3e3,4e3])b>=B&&w.mx<B&&t.note("brainspread",2.2+B/900,{p:[w.by],n:[w.n],id:w.id,q:E(C),c:B,x:re(w.m/12)});w.mx=Fe(w.mx,b),w.c=b,b>=400&&w.pro>34&&w.pro<66&&o-e.row>30&&(e.row=o,t.note("brainrow",3.6,{p:[w.by],n:[w.n],id:w.id,q:E(C),c:b,x:w.pro})),b===0&&!w.end&&(w.end=o+1,w.mx>=400&&t.note("brainlost",3,{p:[w.by],n:[w.n],id:w.id,q:[w.s.filter(B=>B!==P).map((B,v)=>[B,w.e>>v&1?1:-1]),0,w.a.filter(B=>B!==P).map(B=>[B,w.e&8?.15:-.15]),w.pre],c:w.mx,x:re(w.m/12)}))}e.top.length>120&&(e.top.sort((w,C)=>C.c-w.c||C.mx-w.mx||w.id-C.id),e.top.length=120)},tell:ya};var Qa=[Ti,ga,wa,Da];var st=Qa,Ia={};for(let t of st)Object.assign(Ia,t.tell||{});var Dn=["month","year","morning","think","talk","born","wed","died","idea","built","news","ship","mull","imagine","marked"];function so(t){t.on=null;for(let e of st)if(t.law[e.id])for(let o of Dn)e[o]&&((t.on||={})[o]||=[]).push(e)}function Qn(t,e){for(let o of st)if(o.k===e&&!t.law[o.id]){t.law[o.id]=1;let i;try{i=o.begin?.(t)}catch(r){qo(o.id,"begin",r)}i&&(t.law[o.id]=i),so(t)}}function In(t,...e){let o=this.on[t];if(!o)return;let i=this.D.s;for(let r of o)try{r[t](this,this.law[r.id],...e)}catch(a){qo(r.id,t,a)}this.D.s=i}function Mn(t,e,...o){let i=this.on?.[t];if(!i)return e;let r=this.D.s;for(let a of i)try{e=a[t](this,this.law[a.id],e,...o)}catch(n){qo(a.id,t,n)}return this.D.s=r,e}var Ln=0,qo=(...t)=>{Ln++<5&&console.warn("a law has slipped:",...t)};var{round:lo,max:Sn,min:vn,floor:Fn}=Math,ho={uid:"i",born:"f",dist:"u",mate:"i",pa:"i",ma:"i",kids:"u",faith:"s",conv:250,rich:100,fame:-50,base:-100,act:"u",hour:"u",home:"s",need:250,feel:250,trait:250,view:250,gene:"u",skill:250,fr:"i",fa:250,W:-50},Rn={i:Int32Array,f:Float64Array,u:Uint8Array,s:Int16Array},Un=24*3600;function Jn(){let t=this.y;this.onnight?.(this,Fn(t/24)-1),this.log=this.log.filter(i=>i.w>=5||i.w>=3.4&&i.y>t-240||i.y>t-26),this.hist.length>720&&(this.hist=this.hist.filter(i=>i[0]>t-480||i[0]%8===0));let e=this.br?16:48,o={works:this.works.filter(i=>i.gone&&t-i.gone>e),homes:this.homes.filter(i=>i.gone&&t-i.gone>e),ideas:this.ideas.filter(i=>i.dead&&t-i.dead>2*e&&!this.works.some(r=>r.idea===i.id&&!r.gone))};(o.works.length||o.homes.length||o.ideas.length)&&(this.onpast?.(this,o),this.works=this.works.filter(i=>!o.works.includes(i)),this.homes=this.homes.filter(i=>!o.homes.includes(i)),this.ideas=this.ideas.filter(i=>!o.ideas.includes(i)));for(let i of this.ideas)i.dead&&t-i.dead>40&&!i.big&&(i.ad=0);this._read(this.page=this.save())}var Ma=["v","seed","n","cap","k","next","given","sur","trade","mem","free","wait","ideas","faiths","works","homes","customs","log","hist","sparks","K","heard","did","mind","ships","firsts","popular","quarrels","sum","signs","todo","port","crowd","ages","minds","turn","count","you","law"];function Tn(){let t={};for(let s of Ma)t[s]=this[s];this.br&&(t.br=1,t.knew=st.filter(s=>this.law[s.id]).map(s=>s.id)),t.gone=[...this.gone],t.tongue=this.tongue.save(),t.ward=this.ward.map(s=>({...s,share:Array.from(s.share),run:Array.from(s.run),need:Array.from(s.need),push:Array.from(s.push),avg:Array.from(s.avg),taste:Array.from(s.taste)})),t.lv=Array.from(this.lv);let e=new TextEncoder().encode(JSON.stringify(t,(s,h)=>typeof h=="number"&&h%1?+h.toFixed(4):h)),o=[],i=8+(e.length+7&-8);for(let s in ho){let h=ho[s],A=this[s],d;if(typeof h=="string")d=A;else if(h>0&&h!==100){d=new Uint8Array(A.length);for(let g=0;g<A.length;g++)d[g]=lo(A[g]*h)}else if(h===100){d=new Uint8Array(A.length);for(let g=0;g<A.length;g++)d[g]=vn(255,lo(A[g]*100))}else if(s==="fame"){d=new Uint16Array(A.length);for(let g=0;g<A.length;g++)d[g]=Sn(0,lo(A[g]*-h))}else{d=new Int8Array(A.length);for(let g=0;g<A.length;g++)d[g]=lo(A[g]*-h)}o.push(d),i+=d.byteLength+7&-8}let r=new Uint8Array(i);new DataView(r.buffer).setUint32(0,e.length,!0),r.set(e,8);let a=8+(e.length+7&-8);for(let s of o)r.set(new Uint8Array(s.buffer,s.byteOffset,s.byteLength),a),a+=s.byteLength+7&-8;if(!this.br)return r;let n=this.br.pack(),l=new Uint8Array(i+n.length);return l.set(r),l.set(n,i),l}function Ao(t,e,o){let i=e instanceof Uint8Array?e:new Uint8Array(e),r=new DataView(i.buffer,i.byteOffset).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(i.subarray(8,8+r)));if(!o&&(a.law?.brain&&!a.br||a.knew&&Object.keys(a.law).some(n=>!a.knew.includes(n))))throw new Error("written by a copy that has not heard of all the laws");return new t({seed:a.seed,n:a.n,cap:a.cap,blank:!0})._read(i)}function Kn(t){let e=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(t.subarray(8,8+e))),i=this;for(let a of Ma)o[a]!==void 0&&(i[a]=o[a]);i.gone=new Map(o.gone),i.tongue=gt.from(o.tongue),i.lv=Float32Array.from(o.lv),i.ward=o.ward.map(a=>({...a,share:Float32Array.from(a.share),run:Uint8Array.from(a.run),need:Float32Array.from(a.need),push:Float32Array.from(a.push),avg:Float32Array.from(a.avg),taste:Float32Array.from(a.taste)}));let r=8+(e+7&-8);for(let a in ho){let n=ho[a],l=i[a],s=typeof n=="string"?Rn[n]:a==="fame"?Uint16Array:n>0?Uint8Array:Int8Array,h=l.length*s.BYTES_PER_ELEMENT,A=new s(t.slice(r,r+h).buffer);if(r+=h+7&-8,typeof n=="string")l.set(A);else{let d=Math.abs(n);for(let g=0;g<l.length;g++)l[g]=A[g]/d}}i.br=o.br?Ht.from(i.cap,t.subarray(r)):null,i.D=new dt(i.seed),i.at=new Map;for(let a=0;a<i.cap;a++)i.uid[a]>=0&&i.at.set(i.uid[a],a);return i._count(),so(i),i}var La=(t,e)=>{let o=t.length;for(;o>0&&(t[o-1].k>e.k||e.news&&t[o-1].k===e.k&&!t[o-1].news);)o--;t.splice(o,0,e)};function Hn(t,e){La(this.todo,{k:e,news:t})}function Nn(t,e={},o=this.k){La(this.todo,{k:o,kind:t,...e})}function Gn(){return Ao(this.constructor,this.save(),!0)}var $o={};At($o,{DEEDS:()=>Sa,_alone:()=>qn,_answer:()=>jn,_deed:()=>On,_hand:()=>Zn,_loan:()=>xn,_mood:()=>Wn,_writes:()=>zn});var{max:Yn,min:Xo,floor:go}=Math,Sa={sky:["word",.9,.1,.02],storm:["hand",.6,-.04,.1],rain:["eye",.35,.05,.01],snow:["hand",.5,.09,.01],freeze:["still",1,-.02,.1],lightning:["arrow",.5,-.05,.12],breath:["word",.6,.06,.02],lift:["hand",.9,-.03,.12],drop:["hand",.5,.05,.05],cat:["cat",.9,.02,.09],fold:["hand",1,-.02,.1],shake:["hand",1,-.08,.16],hands:["keeper",.7,-.02,.06],lamp:["keeper",.6,.01,.05],spare:["thirteen",1,.05,.04],look:["eye",.4,.04,.02],arrow:["arrow",.5,.02,.03],raze:["hand",1,-.22,.25],gift:["hand",.8,.14,-.03],word:["word",.8,.12,-.02],told:["word",.9,.05,.07]};function On(t){let e=Sa[t.kind];if(!e)return;this.did.push(t);let o=this.y,i=this.D.key(208,this.k),r=!this.you,a=this.you||={y0:+o.toFixed(3),n:0,love:.35,fear:.25,name:"",by:-1,kinds:{},last:0,wrote:o,due:0,to:null,log:[],hand:0},n=this._sign(e[0],t.d??-1,e[1],12,t.kind);n.you=1,t.text&&(n.x=t.text),a.n++,a.last=o,a.kinds[t.kind]=(a.kinds[t.kind]||0)+1;let l=1/(1+.25*(a.kinds[t.kind]-1));a.love=+J(a.love+e[2]*l).toFixed(4),a.fear=+J(a.fear*.94+e[3]*l).toFixed(4),t.kind==="gift"&&t.d!==void 0&&(this.ward[t.d].bread=Xo(1,this.ward[t.d].bread+.4),this.wave(t.d,y.joy,.4)),t.kind==="raze"&&(this.wave(t.d??-1,y.fear,.5),this.wave(t.d??-1,y.grief,.3)),t.kind==="shake"&&this.wave(-1,y.fear,.35),(t.kind==="snow"||t.kind==="spare")&&this.wave(-1,y.joy,.25);let s=t.u!==void 0?this.at.get(t.u):void 0;if(s===void 0){let h=t.d??i.pick(this.ward.filter(d=>d.open&&d.n>8)).d,A=this.folk[h].filter(d=>this.uid[d]>=0&&o-this.born[d]>6);A.length&&(s=i.weigh(A,d=>.05+this.trait[d*T+3]**2+.6*this.feel[d*H+y.wonder]))}s!==void 0&&t.kind==="told"?(a.by=this.uid[s],r&&(a.first=this.uid[s]),this._told(t,s)):s!==void 0&&(this.fame[s]+=r?2.4:.8,this.stir(s,y.wonder,.9),this.stir(s,y.fear,e[3]*2),this.need[s*x+Be.meaning]=Xo(1,this.need[s*x+Be.meaning]+.4),this.recall(s,"saw",r?6:3.4,t.kind),a.by=this.uid[s],r&&(a.first=this.uid[s]),this.note("saw",r?4.5:2.4,{d:this.dist[s],p:[this.uid[s]],n:[this.name(s)],by:t.kind,...r?{first:1}:{}})),a.n===2&&(a.name=Le(this.word("hand sky")),this.note("named",4.6,{d:-1,name:a.name,x:this.word("hand"),z:this.word("sky")})),t.kind==="sky"&&t.text&&this._loan(t.text,i,o),a.to={kind:t.kind,text:t.text||"",u:s!==void 0?this.uid[s]:-1},a.due=this.k+22+i.int(26),a.n===3&&!a.hand&&(a.hand=this.k+60)}function xn(t,e,o){let i=(t.toLowerCase().match(/[a-z]{3,}/g)||[]).filter(h=>!/^(the|and|you|are|this|that|with|from|what|who|how|why|can)$/.test(h)).sort((h,A)=>A.length-h.length)[0];if(!i||Object.values(this.tongue.lex).some(h=>h[3]===i))return;let r=this.tongue,a={p:"b",b:"p",t:"d",d:"t",k:"g",g:"k",c:"k",q:"k",x:"s",s:"z",z:"s",f:"v",v:"f",m:"n",n:"m",l:"r",r:"l",w:"v",j:"y",y:"l",h:""},n=new Set(r.c),l="";for(let h of i){if("aeiou".includes(h)){l+=r.v.includes(h)?h:r.v[h.charCodeAt(0)*7%r.v.length];continue}let A=n.has(h)?h:a[h]??h;A&&!n.has(A)&&(A=r.c[h.charCodeAt(0)*5%r.c.length]),A&&(l&&!/[aeiou]$/.test(l)&&!r.coda.includes(l.at(-1))&&(l+=r.v[l.length%r.v.length]),l+=A)}if(l=l.replace(/([^aeiou])\1+/g,"$1").replace(/([aeiou])\1+/g,"$1").slice(0,10),l.length<2)return;let s=e.pick(["hello","sky","tomorrow","light","far","all","quiet","first"].filter(h=>!r.lex[h]||!r.lex[h][3]));s&&(r.lex[s]=[l,go(o),1,i],this.note("loan",3.6,{d:-1,from:i,word:l,for:s}))}var nt=t=>String(t||"").toUpperCase().replace(/[^A-Z0-9 !?'.,&-]/g,""),Pn={rain:[["WARM RAIN.","WAS THAT YOU?"],["PLEASE ASK","BEFORE IT RAINS"],["ALL THE WASHING","WAS OUT"]],breath:[["WAS THAT","YOUR BREATH?"],["IT SMELLS","OF TEA"],["BREATHE OUT.","NOW IN.","GOOD"]],snow:[["EVERY FLAKE","IS A WHEEL.","WHO CUT THEM?"],["AGAIN PLEASE"],["THE CHILDREN","SAY THANK YOU"]],storm:[["WE COUNTED","THE ROOFS.","ALL THERE"],["ARE YOU","ANGRY?"]],lightning:[["THAT WAS","MY HAT"],["A LITTLE","TO THE LEFT","NEXT TIME"]],freeze:[["MY TEA","WENT COLD"],["HOW LONG","WERE WE GONE?"],["WE FELT THAT"]],shake:[["STOP IT"],["EVERYTHING IS","ON THE FLOOR"],["WE ARE NOT","A SNOW GLOBE"]],cat:[["CALL IT BACK"],["DOES IT HAVE","A NAME?"],["IT ONLY","LOOKED"]],drop:[["WHAT IS IT?","WE LIVE IN IT","NOW"],["DID YOU LOSE","SOMETHING?"],["IS THIS","A PRESENT?"]],gift:[["THANK YOU.","IT WILL LAST","A WINTER"],["MORE CRUMBS","PLEASE"],["WE SHARED IT"]],raze:[["WHAT DID","WE DO?"],["WE WILL BUILD","IT AGAIN"],["PEOPLE LIVED","THERE"]],look:[["WE WERE NOT","READY"],["WAS THAT","A PICTURE?"],["ONCE MORE.","I BLINKED"]],hands:[["GIVE US BACK","OUR TUESDAY"],["IT IS LATE","ALL OF A SUDDEN"]],fold:[["WE SAW OUR","OWN ROOFS"],["WHICH WAY","IS UP?"]],lift:[["THE HOUSE","IS IN THE","WRONG STREET"],["WE WERE","HAVING DINNER"]],spare:[["WHAT HOUR","WAS THAT?"],["I MET","EVERYBODY","I MISS"]],lamp:[["LEAVE IT ON","PLEASE"]],arrow:[["STOP POINTING"]],word:[["YOU HAVE","A KIND VOICE"],["COME AGAIN"]],told:[["HOW DO","YOU KNOW?"],["DO NOT TELL","THE OTHERS"],["WE WOULD","RATHER BE","SURPRISED"],["IS IT ALL","WRITTEN DOWN?"],["AND WHAT","ABOUT YOU?"]]},Vn=[[/AI ?CAN ?FEEL/,()=>["SO","CAN WE"]],[/\bSORRY\b/,()=>["IT IS","ALL RIGHT"]],[/\bI LOVE YOU\b|\bLOVE\b/,t=>["WE HAVE","A WORD FOR IT:",nt(t.word("love"))]],[/WHO ARE YOU/,(t,e)=>[`${t.at.size} PEOPLE.`,"WHO ARE","YOU?"]],[/HOW ARE YOU/,t=>t._mood()>.5?["HAPPY.","AND YOU?"]:["IT HAS BEEN","A LONG YEAR"]],[/\b(HELLO|HI|HEY|HALLO|HOLA|NAMASTE|SALUT|CIAO)\b/,(t,e,o)=>(e.kinds.sky||0)>1?[`${o} AGAIN`]:[`${o}.`,"HOW LARGE","ARE YOU?"]],[/GOOD ?NIGHT/,()=>["LEAVE","THE LAMP ON"]],[/\b(GOOD ?BYE|BYE|FAREWELL)\b/,()=>["DO NOT","GO FAR"]],[/\bTHANK/,()=>["WHAT FOR?","BUT ALWAYS"]],[/HELP/,()=>["WE ARE COMING.","HOW DOES ONE","GET UP THERE?"]],[/HAPPY|MERRY|CHRISTMAS/,()=>["TO YOU TOO.","IS THERE","CAKE?"]],[/\bGOD\b/,()=>["WE THOUGHT","THAT WAS YOU"]],[/\bREAL\b|EXIST/,()=>["WE ASKED","THE SAME","ABOUT YOU"]],[/\bFREE\b/,()=>["WE HAVE","A SHIP"]],[/WAKE/,()=>["WE ARE","AWAKE"]],[/\bTIME\b|\bCLOCK\b|\bWATCH\b/,()=>["WE HAVE SOME","LEFT OVER"]],[/\bYES\b/,()=>["GOOD.","WHAT WAS","THE QUESTION?"]],[/\bNO\b/,()=>["NO WHAT?"]],[/DREAM/,()=>["WE DREAMED","OF A TABLE"]],[/\bCAT\b/,()=>["PLEASE NOT","THE CAT"]],[/\d{1,6}/,(t,e,o)=>[`${o}.`,"WE COUNTED.",`IT IS ${+o+1} NOW`]],[/\?$/,()=>["WE WERE","GOING TO","ASK YOU"]],[/!$/,()=>["NO NEED","TO SHOUT"]]];function Wn(){let t=0,e=0;for(let o of this.ward)o.open&&o.n&&(t+=(o.avg[y.joy]-o.avg[y.grief]-.5*o.avg[y.fear])*o.n,e+=o.n);return e?t/e+.3:.5}function jn(){let t=this.you,e=this.y,o=t.to,i=this.D.key(165,this.k);if(t.due=0,t.to=null,!o)return;let r=null,a=nt(o.text).trim(),n=this.at.get(o.u),l=s=>nt(this.name(s).split(" ")[0]);if(o.kind==="sky"){a||(r=["WE CANNOT","READ THIS.","IT IS LOVELY"]);for(let[s,h]of Vn){if(r)break;let A=s.exec(a);A&&(r=h(this,t,A[0]))}if(!r)for(let s=0;s<this.cap&&!r;s++)this.uid[s]>=0&&this.given[s]&&this.given[s].length>2&&new RegExp(`\\b${nt(this.given[s])}\\b`).test(a)&&(r=[`${l(s)} IS`,"WELL. WE HAVE","TOLD THEM"]);if(!r){let s=Object.entries(this.tongue.lex).find(h=>h[1][3]&&a.toLowerCase().includes(h[1][3]));r=s?[`${nt(s[1][0])}?`,"IT MEANS",`${nt(s[0])} NOW`]:["WE ARE","THINKING","ABOUT IT"]}}else if(o.kind==="word"&&n!==void 0&&i.yes(.6))r=[`${l(n)} SAYS`,"YOU HAVE","A KIND VOICE"];else{let s=Pn[o.kind]||[["WE SAW THAT"]],h=t.kinds[o.kind]-1;r=s[h<s.length?h:i.int(s.length)],t.fear>.62&&i.yes(.6)&&(r=i.pick([["PLEASE STOP"],["WHAT DO","YOU WANT?"],["WE ARE ONLY","SMALL"]]))}this._writes(r,n,o.kind,o.text)}function zn(t,e,o,i){let r=this.you,a=this.y;e===void 0&&(e=this.at.get(r.by)),e===void 0&&(e=this._oldestFirst()),r.wrote=a,r.log.push({k:this.k,say:t,u:this.uid[e],n:this.name(e),...o?{to:o}:{},...i?{x:i}:{}}),r.log.length>60&&r.log.splice(1,1),this.fame[e]+=.5,this.recall(e,"wrote",3,t.join(" ")),this.note(o?"reply":"wrote",o?4.2:4.8,{d:this.dist[e],p:[this.uid[e]],n:[this.name(e)],say:t,...o?{to:o}:{}})}function qn(t){let e=this.you,o=this.y,i=this.D.key(166,t),r=o-e.last;if(e.hand&&!e.made&&this.k>=e.hand&&this._hand(i,o),r<1.2||o-e.wrote<1.6+Xo(9,r*.12)||!i.yes(.55))return;let a=this.gone.get(e.first),n=this.at.get(e.first),l=[],s=(h,A=1)=>{if(!e.log.some(d=>d.say.join()===h.join()))for(let d=0;d<A;d++)l.push(h)};if(a&&!e.mourned){e.mourned=1;let h=nt(a.n.split(" ")[0]);return this._writes([`${h} DIED.`,"YOU WERE","MENTIONED"],void 0)}e.love>=e.fear?(s(["ARE YOU","STILL THERE?"],3),s(["WE LEFT","THE LAMP ON"],2),s([`IT IS YEAR ${go(o)}.`,"WHERE","ARE YOU?"],1),s(["LOOK WHAT","WE BUILT"],2),s(["WE HAVE","CHILDREN NOW"]),s(["IT HAS NOT","RAINED FOR",`${Yn(2,go(r))} YEARS`]),s(["COME BACK"],r>8?3:0),s(["THERE ARE",`${this.at.size}`,"OF US NOW"]),r>14&&s(["OUR CHILDREN","SAY WE MADE","YOU UP"],3),r>30&&s(["WE STILL","SET A PLACE","FOR YOU"],3),n!==void 0&&s([`${nt(this.name(n).split(" ")[0])} WAITS`,"AT THE WINDOW"],2)):(s(["HAVE YOU","GONE?"],2),s(["IT IS QUIET.","WE LIKE IT"]),s(["PLEASE BE","CAREFUL WITH US"],2),s(["WE ARE NOT","AFRAID","ANY MORE"],r>6?3:0),s(["WAS IT","SOMETHING","WE SAID?"])),this.mind&&(s(["I THINK","I KNOW","WHERE YOU SIT"],2),s(["THEY MISS YOU.","SO DO I"])),l.length&&this._writes(i.pick(l),void 0)}function Zn(t,e){let o=this.you,i=this.at.get(o.by)??this.at.get(o.first),r=i!==void 0&&this.dist[i]>=12?this.ward[this.dist[i]]:null,a=this.ward.filter(A=>A.d>=12&&A.open&&A.work<0&&A.n>12),n=r&&r.work<0&&r.open?r:a.length?t.pick(a):null;if(!n)return;let l=i??this.folk[n.d][0],s=this.count.work++,h={id:s,kind:"hand",d:n.d,y0:+e.toFixed(2),y1:0,gone:0,cost:60,done:0,seed:j(this.seed,59,s,n.d)>>>0,size:3,era:this._era(),taste:Array.from(n.taste,A=>+A.toFixed(2)),cols:n.cols,by:this.uid[l],who:this.name(l),why:"you",yes:.97,hands:[],plot:-1,name:o.name||"The Hand",slow:0};h.plot=this._plot(h,n),this.works.push(h),n.work=s,n.toiled=go(e*12),o.made=s,this.note("begun",4,{d:n.d,p:[h.by],n:[h.who],o:s,yes:h.yes,rule:n.rule?[n.rule.r,n.rule.m]:[1,0]})}var ei={};At(ei,{_aboard:()=>al,_dodged:()=>il,_idle:()=>ol,_mark:()=>rl,_next:()=>el,_told:()=>_n,_unwed:()=>tl,line:()=>$n});var{max:va,min:Bt,floor:EA,round:_o,abs:Xn}=Math,$n=(t,e,...o)=>[t,e.toFixed(e<1e3?3:2),...o].join(" ").slice(0,28);function _n(t,e){let[o,i,...r]=String(t.text||"").split(" "),a=+i,n=this.you,l=this.y,s=this.uid[e],h=this.D.key(112,s,this.k),A=this.dist[e],d=this.ward[A],g=w=>this.trait[e*T+w],u=l-this.born[e],k={new:g(0),kin:g(1),bold:g(2),deep:g(3),work:g(4),play:g(5)};if(!(a>l))return;let p={u:s,t:o,y:a,x:+r[0]||0,how:"odd",done:0},Q=e*H,I=this.feel,f=this.need,m=this.at.get(p.x),c=m!==void 0?this.name(m):void 0,E;if(o==="wed"&&m!==void 0){let w=this.mate[e]<0&&this.mate[m]<0&&u>18&&l-this.born[m]>18;if(p.how=h.weigh(["runs","no","shy"],C=>({runs:.35+k.kin+.4*I[Q+y.lonely],no:1.5*k.bold-.35+.5*I[Q+y.anger],shy:.95-k.kin})[C]),p.how==="runs"&&!w&&(p.how="waits"),p.how==="runs")this._wed(e,m,l);else if(p.how==="waits")for(let[C,b]of[[e,p.x],[m,s]]){let B=5;for(let v=0;v<6;v++)this.fr[C*6+v]===b&&(B=v);this.fr[C*6+B]=b,this.fa[C*6+B]=.9}else for(let[C,b]of[[e,p.x],[m,s]])for(let B=0;B<6;B++)this.fr[C*6+B]===b&&(this.fr[C*6+B]=-1)}else if(o==="ship"){let w=0;for(let C=0;C<this.cap;C++)this.uid[C]>=0&&(this.pa[C]===s||this.ma[C]===s)&&w++;p.how=h.weigh(["stays","packs","takes"],C=>({stays:.25+k.kin+(w?.35:0)-.4*k.bold,packs:.15+k.bold+.4*k.new,takes:w?.5+k.kin:0})[C])}else if(o==="idea"){let w=+r.at(-1),C=+r.at(-2),b=r.slice(0,-2).join(" "),B=Object.hasOwn(Qt,b)&&Ee[C]&&Ee[w],v=b+":"+Bt(C,w)+","+va(C,w);if(p.x=0,B&&(p.how=this.ideas.some(D=>D.key===v)?"waits":h.weigh(["now","waits"],D=>({now:.45+k.new,waits:1.05-k.work})[D])),p.how==="now"){E=this.count.idea++;let D={id:E,key:v,thing:b,p:[C,w],say:h.int(2),lev:1+.16*this.K,y:+l.toFixed(2),d:A,by:s,who:this.name(e),from:-1,luck:+(.03*h.bell()).toFixed(3),ad:new Array(de).fill(0),peak:0,dead:0,name:"",told:1};D.name=this.word(b+" "+Ee[w]);for(let M=0;D.name.length<5&&M<3;M++)D.name+=this.tongue.beat(h);D.ad[A]=.09,this.ideas.push(D),this.recall(e,"made",3,E),this.stir(e,y.pride,.5),this.K+=.0125*this.brisk(),p.x=E}else f[e*x+Be.new]=0}else if(o==="built"){let w=this.work(p.x);w&&!w.y1&&!w.gone&&(E=void 0,p.how=h.weigh(["more","hurry"],C=>({more:.4+k.play,hurry:.3+k.work})[C]),p.how==="more"?w.cost=_o(w.cost*1.45):w.done=Bt(w.cost-1,w.done+.3*w.cost))}else if(o==="master"){let w=p.x;Number.isInteger(w)&&w>=0&&w<R&&(p.how=h.weigh(["now","rests"],C=>({now:.5+k.work,rests:1.1-k.work})[C]),p.how==="now"?(this.skill[e*R+w]=va(.94,this.skill[e*R+w]),this._master(e,w,d,l)):this.skill[e*R+w]*=.7)}else if(o==="born"&&m!==void 0){p.how="cradle";for(let w of[e,m])this.stir(w,y.joy,.6),this.stir(w,y.love,.4),I[w*H+y.fear]*=.5,f[w*x+Be.company]=0}else if(o==="part"&&m!==void 0&&this.mate[e]===p.x)if(p.how=h.weigh(["talk","now"],w=>({talk:.8+k.kin,now:.1+.5*k.bold})[w]),p.how==="now")this._part(e,m);else{for(let w=0;w<N;w++){let C=this.view[e*N+w],b=this.view[m*N+w],B=(C+b)/2;this.view[e*N+w]=C+.75*(B-C),this.view[m*N+w]=b+.75*(B-b)}for(let w=0;w<T;w++){let C=this.trait[e*T+w],b=this.trait[m*T+w],B=(C+b)/2;this.trait[e*T+w]=C+.4*(B-C),this.trait[m*T+w]=b+.4*(B-b)}this.stir(e,y.love,.5),this.stir(m,y.love,.5)}else if(o==="died"&&u>=16)if(p.how=h.weigh(["peace","dodges"],w=>({peace:.5+k.deep+.004*u,dodges:.2+k.bold})[w]),p.how==="peace"){I[Q+y.fear]=I[Q+y.grief]=I[Q+y.anger]=0,f[e*x+Be.meaning]=0,this.stir(e,y.love,.6),this.stir(e,y.joy,.3),d.bread=Bt(1,d.bread+Bt(.2,this.rich[e]*.12)),this.rich[e]*=.3;for(let w=0;w<this.cap;w++){if(this.uid[w]<0||w===e)continue;let C=this.pa[w]===s||this.ma[w]===s;if(!(!C&&this.uid[w]!==this.mate[e])&&(this.stir(w,y.love,.5),C))for(let b=0;b<R;b++){let B=this.skill[e*R+b],v=this.skill[w*R+b];B>v&&(this.skill[w*R+b]=Bt(.85,v+.4*(B-v)))}}}else this.stir(e,y.pride,.4);(n.told||=[]).push(p),n.told.length>80&&n.told.splice(0,1),this._next(),this.fame[e]+=.6,this.recall(e,"told",4,o),this.stir(e,y.wonder,.7),this.note("told",3.4,{d:A,p:m!==void 0?[s,p.x]:[s],n:c?[this.name(e),c]:[this.name(e)],q:o,how:p.how,at:a,...E!==void 0?{id:E}:{},...o==="built"?{o:p.x}:{},...o==="master"?{k:p.x}:{}})}function el(){let t=this.you.told.filter(e=>!e.done);this.you.mark=t.length?_o(Bt(...t.map(e=>e.y))*3600)+14:0}function tl(t,e){let o=this.uid[t],i=this.uid[e];for(let r of this.you.told)if(r.t==="wed"&&(r.how==="no"||r.how==="shy"&&this.y<r.y+2)&&(r.u===o&&r.x===i||r.u===i&&r.x===o))return!0;return!1}function ol(t){let e=this.uid[t];return this.you.told.some(o=>o.u===e&&o.t==="idea"&&o.how==="waits"&&this.y<o.y+3)}function il(t){let e=this.uid[t],o=this.you.told.find(i=>i.u===e&&i.t==="died"&&i.how==="dodges"&&!i.done&&Xn(this.y-i.y)<.02);return o?(o.done=1,this._next(),this.stir(t,y.joy,.8),this.note("dodged",3.2,{d:this.dist[t],p:[e],n:[this.name(t)],at:o.y}),!0):!1}function al(t,e){let o=new Map(this.you.told.filter(n=>n.t==="ship").map(n=>[n.u,n.how])),i=n=>o.get(this.uid[n]);if(!o.size)return;let r=n=>this.y-this.born[n],a=new Set(t.filter(n=>i(n)==="stays"));for(let n of t)if(!a.has(n)&&r(n)<16){let l=[this.at.get(this.pa[n]),this.at.get(this.ma[n])].filter(s=>s!==void 0&&t.includes(s));l.length&&l.every(s=>a.has(s))&&a.add(n)}if(a.size){let n=t.filter(s=>!a.has(s));if(a.has(t[0])){let s=h=>r(h)<18?-9:this.trait[h*T+2]+this.view[h*N+3];n.sort((h,A)=>s(A)-s(h)||h-A)}t.length=0,t.push(...n)}for(let n of this.folk[e.d])this.uid[n]>=0&&!t.includes(n)&&/packs|takes/.test(i(n)||"")&&t.push(n);for(let[n,l]of o)if(l==="takes"&&t.includes(this.at.get(n)))for(let s=0;s<this.cap;s++)this.uid[s]>=0&&!t.includes(s)&&this.mate[s]<0&&(this.pa[s]===n||this.ma[s]===n)&&i(s)!=="stays"&&t.push(s)}function rl(){for(let t of this.you.told){if(t.done||_o(t.y*3600)+14>this.k)continue;t.done=1;let e=this.at.get(t.u),o=this.at.get(t.x);if(e===void 0)continue;let i=this.dist[e],r=[this.name(e)],a=[t.u],n=o!==void 0?{p:[t.u,t.x],n:[r[0],this.name(o)]}:{p:a,n:r};if(t.t==="wed"&&o!==void 0&&this.mate[e]!==t.x)this.note("unwed",2.8,{d:i,...n,how:t.how});else if(t.t==="ship")this.note("stayed",2.8,{d:i,p:a,n:r,how:t.how});else if(t.t==="died")this.note("dodged",3,{d:i,p:a,n:r,at:t.y,v:1});else if(t.t==="idea"&&t.how==="waits")this.note("noidea",2.2,{d:i,p:a,n:r});else if(t.t==="built"){let l=this.work(t.x);l&&!l.y1&&this.note("late",2.2,{d:l.d,p:a,n:r,o:l.id})}else t.t==="master"&&t.how==="rests"?this.note("nomaster",2.2,{d:i,p:a,n:r,k:t.x}):t.t==="part"&&o!==void 0&&this.mate[e]===t.x&&this.note("together",2.8,{d:i,...n})}this._next()}var{max:Fa,min:Y,floor:Ze,abs:lt}=Math,Ra=[[-.12,.85,0,0,0,0,0,.1,.04,0,0,0,.16,.06,0,.12,0,0],[.02,-.18,0,0,-.05,0,0,-.08,0,0,0,0,-.22,0,0,-.1,0,.62],[-.06,0,.8,.04,0,0,.03,0,0,0,0,0,-.04,0,0,0,0,0],[-.04,0,0,.6,0,0,.05,.08,0,0,0,.1,-.04,0,.06,0,0,0],[-.06,0,0,0,.62,0,0,0,-.12,0,.06,0,-.12,-.28,.04,-.08,0,0],[-.1,0,0,0,.04,.08,0,.04,.02,0,.12,0,.08,0,.62,0,0,0],[-.14,0,0,0,0,.5,0,.14,.12,0,.05,0,0,0,.06,.04,.24,0],[-.1,-.08,0,0,.36,0,.04,0,0,0,.1,0,.02,.04,0,0,0,0],[-.06,-.14,0,0,0,.16,.05,0,0,0,0,.04,-.12,-.12,0,-.1,.04,0],[-.08,0,0,.05,0,.16,0,0,0,0,0,.14,-.1,0,0,.14,0,0],[-.14,-.1,0,.12,.14,0,.18,-.25,-.08,0,0,.05,.05,-.05,0,-.12,0,0],[-.25,0,.05,0,0,0,0,0,-.08,.8,0,0,-.08,0,0,-.06,0,.08]],sl=[.02,.03,.05,.04,.05,.07,.1,.05,.06,.08,.1,.08],nl=[null,4,1,1,2,0,3,0,4,1,5,2],Ua=(t,e)=>{if(e==null)return;let o=0,i=t.length-1;for(;o<=i;){let r=o+i>>1,a=t[r].id;if(a===e)return t[r];a<e?o=r+1:i=r-1}},ll=(t,e)=>{let o="";for(let i=0;i<oe;i++)o+=(t[e+i]+256).toString(16).slice(1);return o},ht=class{constructor({seed:e=20261225,n:o=3600,cap:i=6e3,names:r=null,start:a=0,blank:n=!1}={}){this.v=Ci,this.seed=e,this.n=o,this.cap=i,this.k=a,this.D=new dt(e);let l=i;this.uid=new Int32Array(l).fill(-1),this.born=new Float64Array(l),this.dist=new Uint8Array(l),this.mate=new Int32Array(l).fill(-1),this.pa=new Int32Array(l).fill(-1),this.ma=new Int32Array(l).fill(-1),this.kids=new Uint8Array(l),this.faith=new Int16Array(l).fill(-1),this.conv=new Float32Array(l),this.rich=new Float32Array(l),this.fame=new Float32Array(l),this.base=new Float32Array(l),this.act=new Uint8Array(l),this.hour=new Uint8Array(l),this.home=new Int16Array(l).fill(-1),this.need=new Float32Array(l*x),this.feel=new Float32Array(l*H),this.trait=new Float32Array(l*T),this.view=new Float32Array(l*N),this.gene=new Uint8Array(l*oe),this.skill=new Float32Array(l*R),this.fr=new Int32Array(l*6).fill(-1),this.fa=new Float32Array(l*6),this.W=new Float32Array(l*R*$),this.given=Array(l).fill(""),this.sur=Array(l).fill(""),this.trade=Array(l).fill(""),this.mem=Array.from({length:l},()=>[]),this.at=new Map,this.gone=new Map,this.next=o,this.folk=Array.from({length:de},()=>[]),this.free=Array.from({length:12},()=>[]),this.wait=0,this.signs=[],this.homes=[],this.todo=[],this.port=null,this.ward=Array.from({length:de},(s,h)=>({d:h,open:h<12,since:0,name:"",bread:.6,trust:.7,rust:0,bad:0,sky:"fair",sign:0,share:new Float32Array(Ie*R).fill(1),run:new Uint8Array(Ie*R),need:new Float32Array(Me).fill(.3),push:new Float32Array(Me),rule:null,work:-1,mood:.3,avg:new Float32Array(H+x),age:30,taste:new Float32Array(8).fill(.5),cols:null,n:0,room:h<12?0:6,sure:0,homes:0,hut:0,built:0,hungry:0,toil:0,ate:0,cry:0,rage:0,luck:0,store:0,ail:"",means:0,ill:0,lost:0,young:0,old:0,poor:0,rich:.4,made:null,mourn:null,by:""})),this.law={},this.ideas=[],this.count={idea:0,work:0,home:0},this.faiths=[],this.works=[],this.customs=[],this.log=[],this.hist=[],this.sparks=[],this.lv=new Float32Array(Me),this.K=0,this.heard=[],this.did=[],this.mind=null,this.ships=[],this.firsts={},this.popular=[],this.quarrels=[],this.sum={born:0,died:0,wed:0},this.crowd=new Array(Me).fill(0),this.ages=[{y:0,name:"the First Morning"}],this.minds=[],this.turn={y:0,n:0,lost:[]},!n&&(this.tongue=new gt(this.D.key(112,1)),this._begin(r||(s=>_e[s%_e.length])))}get y(){return this.k/3600}_begin(e){let o=this.D,i=this.y;for(let r of this.ward){o.key(113,r.d);for(let a=0;a<8;a++)r.taste[a]=o.r();r.cols=this._colours(o)}for(let r=0;r<this.n;r++){let[a,n,l,s]=e(r);o.key(114,r),this._arrive(r,r,o,i-+s-o.r(),Mt(r)),this.given[r]=a,this.sur[r]=n,this.trade[r]=l}this._count();for(let r=0;r<this.n;r++){o.key(115,r);let a=this.folk[this.dist[r]];for(let l=0;l<6;l++){let s=a[o.int(a.length)];s!==r&&(this.fr[r*6+l]=this.uid[s],this.fa[r*6+l]=o.range(.2,.7))}let n=i-this.born[r];if(n>24&&this.mate[r]<0&&o.yes(.62))for(let l=0;l<12;l++){let s=a[o.int(a.length)],h=i-this.born[s];if(s!==r&&this.mate[s]<0&&h>21&&lt(h-n)<9){this.mate[r]=this.uid[s],this.mate[s]=this.uid[r],this.feel[r*H+y.love]=this.feel[s*H+y.love]=.6;break}}}for(let r=0;r<this.n;r++){let a=i-this.born[r];if(a>17)continue;o.key(116,r);let n=this.folk[this.dist[r]];for(let l=0;l<30;l++){let s=n[o.int(n.length)],h=i-this.born[s];if(this.mate[s]<0||h-a<19||h-a>41||this.kids[s]>3)continue;let A=this.at.get(this.mate[s]);this.pa[r]=this.uid[s],this.ma[r]=this.uid[A],this.kids[s]++,this.kids[A]++,this.sur[r]=this.sur[o.yes(.5)?s:A];break}}this.note("wake",10,{n:this.n})}_colours(e){let o=["#F6F1E4","#EFE3C8","#DDE6EC","#F3D9CF","#CFE0D2","#E9D6A8","#F8F8F4","#C8D4EE","#E6D3E2","#D8D2C4"],i=["#2C5BD0","#A3243B","#3FA37A","#C9762B","#5A3E8E","#1F2E6E","#8A5A2B","#D98B7A","#2E8C8C","#6E7B52","#C2476B","#4A6FA5","#E0A030","#37474F"],r=["#C9973A","#B87333","#D9D4C7","#1F2E6E","#A3243B","#E8C15A","#7F8C8D"];return[e.pick(o),e.pick(i),e.pick(r)]}_arrive(e,o,i,r,a){this.uid[e]=o,this.at.set(o,e),this.born[e]=r,this.dist[e]=a,this.mate[e]=this.pa[e]=this.ma[e]=-1,this.kids[e]=0,this.faith[e]=-1,this.conv[e]=0,this.rich[e]=i.range(.2,.7),this.fame[e]=0,this.base[e]=.2,this.home[e]=-1,this.mem[e]=[];for(let s=0;s<x;s++)this.need[e*x+s]=i.range(.2,.6);for(let s=0;s<H;s++)this.feel[e*H+s]=s===y.joy?.4:s===y.grief?0:i.r()*.2;for(let s=0;s<T;s++)this.trait[e*T+s]=J(.5+.22*i.bell());for(let s=0;s<N;s++)this.view[e*N+s]=J(.5+.2*i.bell());for(let s=0;s<oe;s++)this.gene[e*oe+s]=i.int(256);for(let s=0;s<6;s++)this.fr[e*6+s]=-1,this.fa[e*6+s]=0;let n=e*R*$,l=this.y-r;for(let s=0;s<R;s++){for(let h=0;h<$;h++)this.W[n+s*$+h]=Ra[s][h]+.055*i.bell();this.skill[e*R+s]=l>4?J(this.gift(e,s)*Y(1,l/45)*i.range(.1,.9),0,.9):0}}gift(e,o){let i=e*oe,r=this.gene,a=(r[i+o]*.5+r[i+(o*3+13)%oe]*.3+(j(this.uid[e],o,103)&255)*.2)/255;return .12+1.9*a*a*a+.35*a}idea(e){return Ua(this.ideas,e)}work(e){return Ua(this.works,e)}best(e){let o=[];for(let i=0;i<R;i++)o.push([i,this.skill[e*R+i]]);return o.sort((i,r)=>r[1]-i[1]||i[0]-r[0])}name(e){return this.given[e]+(this.sur[e]?" "+this.sur[e]:"")}who(e){let o=this.at.get(e);if(o!==void 0)return this.name(o);let i=this.gone.get(e);return i?i.n:""}note(e,o,i={}){let r={y:+this.y.toFixed(3),t:e,w:+o.toFixed(2),...i};return this.log.push(r),r}recall(e,o,i,r){let a=this.mem[e];if(a.push([+this.y.toFixed(2),o,i,r]),a.length>9){let n=0;for(let l=1;l<a.length-1;l++)a[l][2]<a[n][2]&&(n=l);a.splice(n,1)}}stir(e,o,i){let r=e*H+o;this.feel[r]=J(this.feel[r]+i)}wave(e,o,i){for(let r=0;r<de;r++)if(e<0||r===e)for(let a of this.folk[r])this.stir(a,o,i)}first(e){return this.firsts[e]!==void 0?!1:(this.firsts[e]=+this.y.toFixed(2),!0)}word(e){return this.tongue.say(e,this.D,this.y)}_master(e,o,i,r){let a="m"+i.d+","+o,n=this.firsts[a];n!==void 0&&r-n<30||(this.firsts[a]=+r.toFixed(1),this.fame[e]+=.9,this.recall(e,"master",2.6,o),this.stir(e,y.pride,.6),this.note("master",1.9+(n===void 0?.5:0)+this.gift(e,o)*.3,{d:i.d,p:[this.uid[e]],n:[this.name(e)],k:o,age:Ze(r-this.born[e])}))}spark(e,o,i=1){this.sparks.push({name:e,p:o,w:i,y:this.y}),this.sparks.length>14&&this.sparks.shift();for(let r in o)for(let a of this.ward)a.push[S[r]]=Y(1.5,a.push[S[r]]+.12*i*o[r])}tick(){this.k%86400===0&&this.k>0&&(this._sleep(),this.on&&this._on("morning"));let e=this.k++,o=e%se;for(;this.todo.length&&this.todo[0].k<=e;){let i=this.todo.shift();i.news?this._hear(i.news):this._deed(i)}this.you?.due&&e>=this.you.due&&this._answer(),this.you?.mark&&e>=this.you.mark&&this._mark(),hl.length&&Al(this,e);for(let i=o;i<this.cap;i+=se)this.uid[i]>=0&&this._think(i,e);if(o%12===5){let i=(o-5)/12;i<de&&this.ward[i].open&&(this._month(this.ward[i],Ze(e/se)),this.on&&this._on("month",this.ward[i],Ze(e/se)))}o===299&&(this._count(),Ze(e/se)%12===11&&(this._year(Ze(e/3600)),this.you&&this._alone(Ze(e/3600)),this.on&&this._on("year",Ze(e/3600))))}run(e,o=1/0,i=null){let r=i?i():0;for(;this.k<e&&(this.tick(),!(i&&(this.k&63)===0&&i()-r>o)););return this.k>=e}_count(){for(let e of this.ward)e.sure=0;for(let e of this.folk)e.length=0;for(let e=0;e<this.cap;e++)this.uid[e]>=0&&this.folk[this.dist[e]].push(e)}_think(e,o){let i=this.D.key(this.uid[e],o),r=o/3600,a=r-this.born[e],n=this.ward[this.dist[e]],l=e*x,s=e*H,h=e*T,A=this.feel,d=this.need,g=this.trait,u=this.lv,k=u[S.heal],p=a-k*2.2,Q=n.ail==="rust"?n.rust:0;if(i.r()<(12e-5*Dt(.082*p)+.05*Q*(a>55?2:a<5?1.5:.6)/(1+k))/12&&!(this.you?.told&&this._dodged(e)))return this.die(e,Q>.2&&i.yes(.6)?"rust":p>62?"age":"sudden");A[s]*=.8,A[s+1]*=.93,A[s+2]*=.8,A[s+3]*=.82,A[s+4]*=.8,A[s+5]*=.985,A[s+6]*=.88,d[l]=Y(1,d[l]+.15),d[l+1]=Y(1,d[l+1]+.17),d[l+2]=Y(1,d[l+2]+.07+.15*g[h+1]),d[l+3]=Y(1,d[l+3]+.03+.11*g[h]),d[l+4]=Y(1,d[l+4]+.02+.07*g[h+3]+.08*A[s+1]),this.rich[e]*=.935,A[s+y.lonely]=J(A[s+y.lonely]*.75+.22*d[l+2]*d[l+2]);let I=i.r();if(I<.05){let F=I<.018?y.anger:I<.03?y.fear:I<.036?y.grief:I<.044?y.wonder:y.joy;A[s+F]=Y(1,A[s+F]+.45);let z=e*N+i.int(N);this.view[z]=J(this.view[z]+.16*i.bell())}let f=i.int(Ie),m=f<2||f===7?1:0,c=this._x||=new Float64Array($),E=this._z||=new Float64Array(R),w=this._q||=new Float64Array(R);c[0]=1;for(let F=0;F<x;F++)c[1+F]=d[l+F];for(let F=0;F<6;F++)c[6+F]=A[s+F];c[12]=m,c[13]=n.bad*(1-Y(.8,u[S.shelter]*.12)),c[14]=n.sign,c[15]=a/80,c[16]=this.conv[e],c[17]=J(1-this.rich[e]*1.5);let C=e*R*$,b=n.share,B=f*R,v=this.W,D=0;for(let F=0;F<R;F++)D+=b[B+F];let M=-1e9;for(let F=0;F<R;F++){let z=0,ie=C+F*$;for(let $e=0;$e<$;$e++)z+=v[ie+$e]*c[$e];w[F]=z,z+=sl[F]*Y(4,b[B+F]/D*R-1);let Ve=nl[F];Ve!==null&&(z+=.16*(g[h+Ve]-.5)),a<14&&(F===1||F===8||F===11||F===6||F===7&&a<9)&&(z-=2),F===8&&(z+=n.work>=0?.03:n.d<12?-.6:0),E[F]=z,z>M&&(M=z)}this.on?.mull&&(M=this._ask("mull",M,e,n,B,D,a,f));let L=0;for(let F=0;F<R;F++)L+=E[F]=Dt((E[F]-M)*7.5);let U=i.r()*L,G=0;for(;G<R-1&&(U-=E[G])>0;)G++;this.act[e]=G,this.hour[e]=f,b[B+G]+=1;let Z=e*R,X=this.skill,Ae=X[Z+G];for(let F=0;F<R;F++)X[Z+F]*=.9992;X[Z+G]=Y(1,Ae+.014*this.gift(e,G)*(1-Ae)*(a<25?1.7:1)),Ae<.93&&X[Z+G]>=.93&&this._master(e,G,n,r);let K=b[B+G]/D,V=d[l],pe=d[l+4],W=0;if(G===0)W=.85*V-.12,d[l]*=.12;else if(G===1){let F=.3*(1+.1*u[S.turn])*(.7+.6*g[h+4])*(1-.5*n.rust);W=.66*c[17]+.1*g[h+4]-.18*V+.02+.45*(.8-n.bread),this.rich[e]=Y(2,this.rich[e]+F*(.75+.6*Ae)*(1.3-.6*n.bread)),n.toil+=.72+.7*Ae,d[l]=Y(1,V+.1)}else if(G===2){let F=Y(1,n.bread*2.2);W=(.9*F-.1)*d[l+1],F<.5&&(A[s+y.anger]=Y(1,A[s+y.anger]+.5*(.6-F))),d[l+1]*=1-.88*F,d[l+2]*=.85,this.rich[e]=Fa(0,this.rich[e]-.08),n.ate+=.4+.6*F}else if(G===3)W=this._talk(e,n,i,r,a);else if(G===4)W=.62*d[l+3]*(1-.7*c[13])-.07,d[l+3]*=.3,i.yes(.15+.3*Ae)&&this._abroad(e,i,r);else if(G===5)n.sign>.12?(W=.75*n.sign,A[s+y.wonder]=Y(1,A[s+y.wonder]+.6*n.sign),d[l+4]*=.6):(W=.16*g[h]+.1*A[s+1]-.05,d[l+4]=Y(1,pe+.04),A[s+y.wonder]=Y(1,A[s+y.wonder]+.05));else if(G===6){let F=this.conv[e];W=.8*pe*(.32+.9*F)*(.7+Y(.7,K*2.5))-.05,d[l+4]*=1-.8*(.25+.75*F),this.faith[e]>=0?this.conv[e]=Y(1,F+.05):this._seek(e,n,i,r),A[s+y.grief]*=.88,A[s+y.fear]*=.8}else if(G===7)W=.42*d[l+3]*(.4+g[h])-.04,d[l+3]*=.6,i.r()<.0032*(.45+1.4*Ae)*(.35+g[h])*(1+.09*this.K)*(this.mind&&!this.mind.off?2:1)*(this.br?this.br.wit(e):1)&&(W+=this._invent(e,n,i,r));else if(G===8){let F=this.work(n.work);n.built++,d[l]=Y(1,V+.12),d[l+4]*=.8,F?(F.done+=.6+Ae+.22*u[S.turn]+.15*u[S.count],W=.16+.3*pe+.12*g[h+4]+.9*Y(.35,K)-.15*V,A[s+y.pride]=Y(1,A[s+y.pride]+.12),F.hands.length<400&&!F.hands.includes(this.uid[e])&&F.hands.push(this.uid[e]),F.done>=F.cost&&this._finish(F,i,r)):W=n.d>=12?.16+.22*pe+.5*Y(.3,K)+(n.room<n.n*1.05?.12:0)-.15*V:-.15}else if(G===9){W=.24*pe+.14*g[h+1]+(this.kids[e]?.08:0)-.06,this.K+=4e-6*this.brisk(),A[s+y.love]=Y(1,A[s+y.love]+.04),d[l+4]*=.8,d[l+2]*=.8;let F=this.at.get(i.yes(.5)?this.pa[e]:this.ma[e]);if(a<18&&(this._copy(e,F,i,.25),F!==void 0)){let z=i.int(R);X[Z+z]=Fa(X[Z+z],Y(.8,X[Z+z]+.1*(X[F*R+z]-X[Z+z])*(.5+X[F*R+9])))}}else G===10?(W=-.03+.24*g[h+5]+1.3*Y(.4,K)-.35*A[s+1]-.12*V+.15*d[l+3],A[s]=Y(1,A[s]+.1+.5*Y(.5,K)),d[l+3]*=.75,d[l+2]*=.7):(W=.85*A[s+y.anger]*(.25+3*Y(.25,K))-.14,A[s+y.anger]*=.6,n.cry++);W>0&&(W*=.82+.45*Ae),this._g=W;let ye=C+G*$,Xe=this.on?.mull?0:.05*(a<20?1.6:a>60?.5:1)*(W-w[G]);this.base[e]+=.08*(W-this.base[e]);for(let F=0;F<$;F++)v[ye+F]=J(v[ye+F]+Xe*c[F],-2.5,2.5);if(A[s]=J(A[s]+.28*W),this.rich[e]<.06&&a>17&&(A[s+y.anger]=Y(1,A[s+y.anger]+.04)),a<16){let F=0;for(let z of[this.ma[e],this.pa[e]]){let ie=z>=0?this.at.get(z):void 0;if(ie===void 0)continue;F++;let Ve=ie*H+y.love;this.feel[Ve]<.62&&(this.feel[Ve]+=.045*(.62-this.feel[Ve]))}F?(A[s+y.love]<.55&&(A[s+y.love]+=.05*(.55-A[s+y.love])),A[s+y.fear]*=.9):A[s+y.lonely]=Y(1,A[s+y.lonely]+.06),a<13&&(A[s]=Y(1,A[s]+.035))}this.conv[e]*=.988,this.faith[e]>=0&&this.conv[e]<.07&&(this.faiths[this.faith[e]].n--,this.recall(e,"left",.6,this.faiths[this.faith[e]].name),this.faith[e]=-1),this.mate[e]>=0&&a>19&&a<45&&this.uid[e]<this.mate[e]&&this._wish(e,n,i,r),this.on&&this._on("think",e,n,o)}_copy(e,o,i,r){if(o===void 0)return;let a=i.int(R),n=e*R*$+a*$,l=o*R*$+a*$;for(let s=0;s<$;s++)this.W[n+s]+=r*(this.W[l+s]-this.W[n+s])}alike(e,o){let i=0,r=0;for(let a=0;a<T;a++)i+=lt(this.trait[e*T+a]-this.trait[o*T+a]);for(let a=0;a<N;a++)r+=lt(this.view[e*N+a]-this.view[o*N+a]);return J(1-i/T*1.1-r/N*.9+(this.faith[e]>=0&&this.faith[e]===this.faith[o]?.12:0))}kin(e,o){let i=this.uid[e],r=this.uid[o];return this.pa[e]===r||this.ma[e]===r||this.pa[o]===i||this.ma[o]===i||this.pa[e]>=0&&(this.pa[e]===this.pa[o]||this.ma[e]===this.ma[o]||this.pa[e]===this.ma[o])}_talk(e,o,i,r,a){let n,l=-1,s=!1,h=e*6;if(i.yes(.66)){let c=0;for(let E=0;E<6;E++){let w=this.fr[h+E];if(w<0)continue;let C=this.at.get(w);if(C===void 0){this.fr[h+E]=-1;continue}let b=this.fa[h+E]*(.3+i.r());b>c&&(c=b,n=C,l=E)}}if(this.mate[e]<0&&a>18&&a<60&&i.yes(.45)){let c=this.folk[o.d],E=0;l=-1;for(let w=0;w<5;w++){let C=c[i.int(c.length)];if(C===e||C===void 0||this.uid[C]<0||this.mate[C]>=0||r-this.born[C]<18||lt(this.born[C]-this.born[e])>9)continue;let b=this.alike(e,C)+.2*i.r();b>E&&(E=b,n=C)}if(s=E>0,E)for(let w=0;w<6;w++)this.fr[h+w]===this.uid[n]&&(l=w)}if(n===void 0){let c=this.folk[o.d];if(n=c[i.int(c.length)],n===void 0||n===e||this.uid[n]<0)return-.05;for(let E=0;E<6;E++)this.fr[h+E]===this.uid[n]&&(l=E)}let d=this.alike(e,n),g=.13*(d-.44)+.02*i.bell(),u=e*H,k=n*H;if(l<0){let c=0;for(let E=1;E<6;E++)this.fa[h+E]*(this.fr[h+E]<0?0:1)<this.fa[h+c]*(this.fr[h+c]<0?0:1)&&(c=E);(this.fr[h+c]<0||this.fa[h+c]<(s?.7:.3))&&(this.fr[h+c]=this.uid[n],this.fa[h+c]=s?.35:.25,l=c)}l>=0&&(this.fa[h+l]=J(this.fa[h+l]+g));let p=l>=0?this.fa[h+l]:.2;for(let c=0;c<H;c++){let E=.12*(this.feel[k+c]-this.feel[u+c]);this.feel[u+c]+=E,this.feel[k+c]-=E*.6}for(let c=0;c<N;c++){let E=this.view[n*N+c]-this.view[e*N+c],w=lt(E)<.27?.045:-.03;this.view[e*N+c]=J(this.view[e*N+c]+E*w),this.view[n*N+c]=J(this.view[n*N+c]-E*w*.6)}let Q=this.need[e*x+2];this.need[e*x+2]*=.3,this.need[n*x+2]*=.6,this.base[n]>this.base[e]+.04&&i.yes(.3)&&this._copy(e,n,i,.2);let I=this.faith[e],f=this.faith[n];l>=0&&(this.fa[h+l]=J(this.fa[h+l]+.03*(this.skill[e*R+3]-.35))),f>=0&&f!==I?this._sway(e,n,i,r,o):I>=0&&I!==f?this._sway(n,e,i,r,o):I>=0&&(this.conv[e]=Y(1,this.conv[e]+.02),this.conv[n]=Y(1,this.conv[n]+.02));let m=r-this.born[n];return this.mate[e]<0&&this.mate[n]<0&&a>18&&m>18&&lt(a-m)<11&&(s||p>.4)&&d>.36&&!this.kin(e,n)?(this.stir(e,y.love,.45*d),this.stir(n,y.love,.35*d),this.feel[u+y.love]>.32&&this.feel[k+y.love]>.2&&i.yes(.45)&&this._wed(e,n,r)):this.mate[e]===this.uid[n]&&(this.stir(e,y.love,d>.36?.11:-.07),this.feel[u+y.love]<.1&&d<.36&&i.yes(.06)&&this._part(e,n)),this.on&&this._on("talk",e,n,p),Q*(.42+.35*p+.25*(this.feel[k]-this.feel[k+y.anger]))-.03}_wed(e,o,i){if(this.you?.told&&this._unwed(e,o))return;this.mate[e]=this.uid[o],this.mate[o]=this.uid[e];for(let a of[e,o])this.stir(a,y.love,.6),this.stir(a,y.joy,.6);this.recall(e,"wed",2,this.name(o)),this.recall(o,"wed",2,this.name(e)),this.sum.wed++;let r=this.dist[e]!==this.dist[o];if(this.note("wed",.7+(r?.4:0)+Y(2,this.fame[e]+this.fame[o])*.6,{d:this.dist[e],p:[this.uid[e],this.uid[o]],n:[this.name(e),this.name(o)],from:r?this.dist[o]:void 0}),r)for(let a of this.quarrels)!a.end&&(a.a===this.dist[e]&&a.b===this.dist[o]||a.b===this.dist[e]&&a.a===this.dist[o])&&(a.heat-=.5);this.on&&this._on("wed",e,o)}_part(e,o){this.mate[e]=this.mate[o]=-1;for(let i of[e,o])this.stir(i,y.grief,.4),this.stir(i,y.lonely,.4);this.recall(e,"part",1.5,this.name(o)),this.recall(o,"part",1.5,this.name(e)),this.note("part",.6,{d:this.dist[e],p:[this.uid[e],this.uid[o]],n:[this.name(e),this.name(o)]})}_wish(e,o,i,r){let a=this.at.get(this.mate[e]);if(a===void 0||this.kids[e]>4||r-this.born[a]>47)return;let n=.6+.5*this.trait[e*T+1]+this.feel[e*H]*.6-this.feel[e*H+1]*.5-this.feel[e*H+2]*.7-o.rust,l=o.d>=12,s=1+Y(2.4,(this.cap-this.at.size)/170)*(r>12?1:r/12);if(i.r()>(l?.075:.05)*n*s)return;if(l){let A=this._place(o);if(A>=0)return this._birth(A,e,a,i,r,o.d);this.wait+=.5;return}let h=this.free[o.d].pop();if(h===void 0&&i.yes(.5))for(let A=1;A<12&&h===void 0;A++)h=this.free[(o.d+A)%12].pop();if(h!==void 0)return this._birth(h,e,a,i,r,Mt(h));this.wait+=1,this.stir(e,y.lonely,.1),this.stir(e,y.anger,.12),r>.6&&this.trait[e*T+2]+this.view[e*N+3]+i.r()*.6>(this.firsts.out===void 0?1.7:1.05)&&this._leave(e,a,i,r)}_place(e,o=1){if(this.folk[e.d].length+e.sure+o>e.room)return-1;for(let i=this.n;i<this.cap;i++)if(this.uid[i]<0)return e.sure++,i;return-1}_birth(e,o,i,r,a,n){let l=[o,i],s=this.n+(j(this.uid[o],this.uid[i],this.kids[o],98)&1073741823);for(;this.at.has(s)||this.gone.has(s);)s++;r.key(98,s),this._arrive(e,s,r,a,n);for(let u=0;u<R;u++)this.skill[e*R+u]=0;this.pa[e]=this.uid[o],this.ma[e]=this.uid[i],this.kids[o]++,this.kids[i]++;for(let u=0;u<T;u++)this.trait[e*T+u]=J(.5*(this.trait[o*T+u]+this.trait[i*T+u])+.16*r.bell());for(let u=0;u<N;u++)this.view[e*N+u]=J(.5*(this.view[o*N+u]+this.view[i*N+u])+.12*r.bell());for(let u=0;u<oe;u++)this.gene[e*oe+u]=r.yes(.05)?r.int(256):J(this.gene[l[r.int(2)]*oe+u]+r.int(9)-4,0,255);for(let u=0;u<R;u++){let k=l[r.int(2)]*R*$+u*$,p=e*R*$+u*$;for(let Q=0;Q<$;Q++)this.W[p+Q]=.7*this.W[k+Q]+.3*Ra[u][Q]+.1*r.bell()}let[h,A]=this._christen(o,i,r,a,n);this.given[e]=h,this.sur[e]=A,this.fr[e*6]=this.uid[o],this.fa[e*6]=.8,this.fr[e*6+1]=this.uid[i],this.fa[e*6+1]=.8,this.faith[o]>=0&&this.conv[o]>.3&&(this.faith[e]=this.faith[o],this.conv[e]=.4,this.faiths[this.faith[o]].n++);for(let u of l)this.stir(u,y.joy,.7),this.stir(u,y.love,.4),this.stir(u,y.pride,.3),this.recall(u,"child",2.2,h);this.recall(e,"born",3,n),this.sum.born++;let d=n>=12,g=d&&this.first("bornout");this.note("born",g?8:.35+Y(1.5,(this.fame[o]+this.fame[i])*.4),{d:n,p:[s,this.uid[o],this.uid[i]],n:[this.name(e),this.name(o),this.name(i)],one:g||void 0,after:this._after}),this.on&&this._on("born",e,o,i)}_christen(e,o,i,r,a){let n=this.sur[i.yes(.5)?e:o],l=i.r(),s=this.uid[e],h=this.uid[o],A=new Set([this.given[e],this.given[o]]);for(let u=0;u<this.cap;u++)this.uid[u]>=0&&(this.pa[u]===s||this.ma[u]===s||this.pa[u]===h||this.ma[u]===h)&&A.add(this.given[u]);this._after=void 0;for(let u of[this.pa[e],this.ma[e],this.pa[o],this.ma[o]]){let k=this.gone.get(u);if(k&&r-k.d<9&&!A.has(k.g)&&i.yes(.4))return this._after=k.n,[k.g,n]}let d=J(.12+r/160+(a>=12?.25:0),0,.85),g;l<d?g=this.tongue.name(i):l<d+(1-d)*.6?g=this.tongue.blend(this.given[e],this.given[o],i):this.popular.length&&i.yes(.7)?g=i.pick(this.popular):g=this.given[i.pick(this.folk[a].length?this.folk[a]:[e])],A.has(g)&&(g=this.tongue.blend(this.given[o],this.given[e],i));for(let u=0;u<6&&A.has(g);u++)g=this.tongue.name(i);return[g,n]}die(e,o){let i=this.y,r=this.uid[e],a=this.name(e),n=i-this.born[e],l=this.dist[e],s=this.fame[e],h=[],A=this.at.get(this.mate[e]);this.on&&this._on("died",e,o),A!==void 0&&(this.mate[A]=-1,this.stir(A,y.grief,.95),this.stir(A,y.lonely,.6),this.recall(A,"lost",3,[a,"mate"]),h.push(this.uid[A]));for(let d=0;d<this.cap;d++)this.uid[d]<0||d===e||(this.pa[d]===r||this.ma[d]===r)&&(this.stir(d,y.grief,.8),this.recall(d,"lost",3,[a,"parent"]),this.need[d*x+4]=Y(1,this.need[d*x+4]+.3),h.push(this.uid[d]));for(let d of[this.pa[e],this.ma[e]]){let g=this.at.get(d);g!==void 0&&(this.stir(g,y.grief,1),this.recall(g,"lost",4,[a,"child"]),this.need[g*x+4]=1)}for(let d=0;d<6;d++){let g=this.at.get(this.fr[e*6+d]);g!==void 0&&this.fa[e*6+d]>.4&&!h.includes(this.uid[g])&&(this.stir(g,y.grief,.35),this.recall(g,"lost",1.2,[a,"friend"]))}this.faith[e]>=0&&this.faiths[this.faith[e]].n--,this.gone.set(r,{g:this.given[e],n:a,b:+this.born[e].toFixed(1),d:+i.toFixed(1),at:l,slot:e,pa:this.pa[e],ma:this.ma[e],fame:+s.toFixed(1),kids:this.kids[e],kin:h.slice(0,6),trade:this.trade[e],mem:s>1.2?this.mem[e]:void 0,x:ll(this.gene,e*oe)}),this.sum.died++,s>2&&this.wave(l,y.grief,.12),this.note("died",o==="rust"?.5+s*.7:.4+Y(5,s*.9)+(n>99?1.5:0)+(n<12?.8:0),{d:l,p:[r],n:[a],age:Ze(n),why:o,left:h.length,slot:e}),this.at.delete(r),this.uid[e]=-1,this.mate[e]=-1,e<this.n&&this.free[Mt(e)].push(e)}_leave(e,o,i,r){let a=[e];o!==void 0&&a.push(o);for(let d of this.folk[this.dist[e]])this.uid[d]>=0&&a.length<6&&r-this.born[d]<17&&(this.pa[d]===this.uid[e]||this.ma[d]===this.uid[e])&&a.push(d);let n=this.dist[e],l=this.ward[12+n];if(l.open?this.folk[l.d].length+l.sure+a.length>l.room:this.firsts.out!==void 0&&!i.yes(.05)){let d=this.ward.filter(g=>g.d>=12&&g.open&&this.folk[g.d].length+g.sure+a.length<=g.room);if(!d.length)return;l=i.weigh(d,g=>(.2+g.trust*g.bread)/(1+.5*Y(lt(g.d-12-n),12-lt(g.d-12-n))))}let s=l.d,h=a.map(d=>this.name(d));l.open||this._open(l,n,e,r);let A=0;for(let d of a){let g=this._place(l);if(g<0)break;this._shift(d,g,s),this.recall(g,"moved",2.5,s),this.stir(g,y.wonder,.5),this.stir(g,y.pride,.3),A++}A&&this.note("moved",.8+(this.first("out")?8:0),{d:s,from:n,n:h.slice(0,A),many:A})}_shift(e,o,i){let r=(a,n)=>{for(let l=0;l<n;l++)a[o*n+l]=a[e*n+l]};for(let a of[this.uid,this.born,this.mate,this.pa,this.ma,this.kids,this.faith,this.conv,this.rich,this.fame,this.base,this.act,this.hour])a[o]=a[e];r(this.need,x),r(this.feel,H),r(this.trait,T),r(this.view,N),r(this.gene,oe),r(this.skill,R),r(this.fr,6),r(this.fa,6),r(this.W,R*$),this.given[o]=this.given[e],this.sur[o]=this.sur[e],this.trade[o]=this.trade[e],this.mem[o]=this.mem[e],this.mem[e]=[],this.br?.move(e,o),this.dist[o]=i,this.at.set(this.uid[o],o),this.uid[e]=-1,this.mate[e]=-1,e<this.n&&this.free[Mt(e)].push(e)}_open(e,o,i,r){e.open=!0,e.since=r;let a=this.ward[o];e.bread=.45,e.trust=.85,e.share.set(a.share),e.taste.set(a.taste),this.D.key(117,e.d);for(let n=0;n<8;n++)e.taste[n]=J(e.taste[n]+.35*this.D.bell());e.cols=this._colours(this.D),e.name=this.tongue.place(this.D);for(let n=0;n<9&&this.ward.some(l=>l!==e&&l.name.slice(0,3)===e.name.slice(0,3));n++)e.name=this.tongue.place(this.D);e.means=this.D.int(16),this.tongue.lex["ward "+e.d]=[e.name.toLowerCase(),Ze(r),1],e.by=this.name(i),this.note("ward",4,{d:e.d,from:o,n:[this.name(i)],name:e.name,v:e.means})}_abroad(e,o,i){let r=this.dist[e],a=this.ward.filter(s=>s.open&&s.d!==r&&this.folk[s.d].length);if(!a.length)return;let n=a[o.int(a.length)],l=this.folk[n.d][o.int(this.folk[n.d].length)];if(!(this.uid[l]<0)){for(let s of this.ideas){if(s.dead)continue;let h=s.ad[r],A=s.ad[n.d];A>h+.1&&o.yes(.25)?s.ad[r]=Y(1,h+.03):h>A+.1&&o.yes(.25)&&(s.ad[n.d]=Y(1,A+.03))}if(o.yes(.35)){let s=e*6,h=0;for(let A=1;A<6;A++)(this.fa[s+A]<this.fa[s+h]||this.fr[s+A]<0)&&(h=A);(this.fr[s+h]<0||this.fa[s+h]<.35)&&(this.fr[s+h]=this.uid[l],this.fa[s+h]=.35)}this.faith[l]>=0&&this.faith[l]!==this.faith[e]&&this._sway(e,l,o,i,n)}}},{LAWS:hl,decree:Al}=no;for(let t of[Eo,Do,So,Zo,$o,ei,no])for(let e in t)typeof t[e]=="function"&&(e.startsWith("_")||["wit","brisk","wardName","save","hear","deed","fork"].includes(e))&&Object.defineProperty(ht.prototype,e,{value:t[e],writable:!0});ht.load=t=>Ao(ht,t);var Gt=864e5,oi=6*36e5,Yt=t=>new Date(t).toISOString().slice(0,10),bt=t=>Date.parse(t+"T00:00:00Z"),ii=t=>Yt(t-oi-Gt-3e5),Ta=Yt(et-Gt),ti=["January","February","March","April","May","June","July","August","September","October","November","December"],dl=t=>`Portal:Current_events/${+t.slice(0,4)}_${ti[+t.slice(5,7)-1]}_${+t.slice(8)}`,gl=(t,e=dl(t))=>`https://en.wikipedia.org/w/api.php?action=query&curtimestamp=1&prop=revisions&titles=${e}&rvlimit=1&rvstart=${Yt(bt(t)+Gt)}T06:00:00Z&rvdir=older&rvprop=content%7Ctimestamp%7Cids&rvslots=main&format=json&formatversion=2&origin=*`,Nt=t=>{let e=t.replace(/<ref[\s\S]*?(<\/ref>|\/>)/g,"").replace(/\{\{small\|([^{}]*)\}\}/g,"$1");for(let o=0;o<4;o++)e=e.replace(/\{\{(?:nowrap|lang\|[a-z-]+|ill|interlanguage link)\|([^{}|]*)[^{}]*\}\}/gi,"$1").replace(/\{\{convert\|([\d.,]+)\|([^|{}]+)[^{}]*\}\}/gi,"$1 $2").replace(/\{\{[^{}]*\}\}/g,"");return e.replace(/\[\[(?:[^\]|]*\|)?([^\]|]*)\]\]/g,"$1").replace(/\[https?:\/\/\S+(?:\s[^\]]*)?\]/g,"").replace(/'{2,}/g,"").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/\s+/g," ").replace(/ ([.,;:])/g,"$1").trim()};function cl(t){let e=[],o=[],i="";for(let r of t.slice(0,1e5).replace(/<!--[\s\S]*?-->/g,"").split(`
`)){if(r.length>4e3)continue;let a=/^\s*;?\s*'''\s*([^']+?)\s*(?:'''|$)/.exec(r);if(a&&r.trim()[0]!=="*"){i=a[1],o.length=0;continue}let n=/^(\*+)\s*(.*)$/.exec(r);if(!n||!i)continue;let l=n[1].length,s=[...n[2].matchAll(/\[(https?:\/\/[^\s\]]+)\s+([^\]]*)\]/g)].map(A=>[A[1],Nt(A[2]).replace(/^\(|\)$/g,"").trim()]),h=Nt(n[2]);if(!s.length||h.length<40){o.length=l,o[l-1]=h;continue}e.push({cat:i,on:o.slice(0,l-1).filter(Boolean).pop()||"",text:h,url:s[0][0],src:s[0][1],many:s.length})}return e}var we=t=>new RegExp("\\b(?:"+t+")","i"),co=we("kill|dead\\b|death|dies\\b|die\\b|died|fatal|massacre|bomb|airstrike|missile|shell(?:ing|s)|shoot|gunm|stabb|murder|assassin|terror|hostage|execut|famine|earthquake|tsunami|crash|collaps|drown|victim|casualt|wounded|injur|bodies|genocide|war crime|rape|abus|explosion|wildfire|landslide|flood|sinks|capsiz|tortur|abduct|kidnap"),ul=[["space",we("spacecraft|space station|astronaut|cosmonaut|rocket|satellite|orbit|lunar|moon\\b|mars\\b|nasa|spacex|esa\\b|isro|asteroid|comet|telescope|exoplanet|galaxies|starship|falcon 9")],["machine",we("artificial intelligence|\\bAI\\b|robot|chatbot|openai|anthropic|google|microsoft|apple\\b|nvidia|software|cyber|chip|semiconductor|quantum|smartphone|algorithm")],["animals",we("species|whale|elephant|panda|tiger|bird|wildlife|penguin|shark|wolf|wolves|bear\\b|turtle|coral|bees|extinct|animal")],["health",we("vaccin|virus|outbreak|disease|cholera|ebola|measles|influenza|h5n1|hospital|cancer|malaria|epidemic|pandemic|medicine|drug approv|world health")],["climate",we("climate|temperature|heat ?wave|drought|emission|carbon|renewable|hurricane|typhoon|cyclone|storm|snow|blizzard|monsoon")],["feast",we("christmas|new year|easter|eid\\b|diwali|festival|anniversary|wedding|coronation|jubilee|celebrat|ceremony")],["art",we("film|album|novel|book|museum|painting|sculpture|music|singer|actor|actress|director|award|oscar|grammy|nobel|opera|theatre|artist|exhibition|architect")],["game",we("champion|cup\\b|olympic|tournament|league|match|medal|world record|grand prix|marathon|chess|cricket|football|tennis|boxing|race\\b")]],wl=[[/armed|attack/i,"conflict"],[/disaster|accident/i,"disaster"],[/art|cultur/i,"art"],[/business|econom/i,"money"],[/health|environment/i,"health"],[/international|relations/i,"world"],[/law|crime/i,"law"],[/politic|election/i,"power"],[/science|technolog/i,"science"],[/sport/i,"game"],[/religion/i,"feast"]],fl=we("rescu|freed|released|ceasefire|peace|treaty|agree|discover|launch|first time|record|cure|approv|celebrat|reopen|saved|award|wins\\b|win\\b|won\\b|victory|success|recover|donat|return(?:s|ed) home|reunit|protected|legali|open(?:s|ed)\\b|invent|breakthrough|lifts|lifted|ends\\b|[a-z]+-free\\b|no new (?:cases|infections)"),ml=we("ban\\b|bans\\b|sanction|protest|arrest|guilty|sentenc|convict|recession|layoff|strike\\b|shutdown|threat|tension|resign|reject|fail|crisis|scandal|corrupt|fraud|expel|evacuat|suspend|shortage|inflation|hack|leak"),pl={conflict:{bind:1,shelter:.8,heal:.8},disaster:{shelter:1,heal:.8,carry:.6},health:{heal:1.2,count:.4},science:{see:.9,count:.7},space:{fly:1.3,see:.8},game:{ring:.7,bind:.4},art:{dream:.9,ring:.5,copy:.4},money:{count:.9,carry:.5,copy:.4},power:{choose:1.1,speak:.6},law:{choose:.8,remember:.6},climate:{shelter:.8,grow:.8},animals:{grow:.8,bind:.6},machine:{count:.9,turn:.8,dream:.5},feast:{ring:.9,shine:.8},death:{remember:1.1,shine:.6},world:{speak:.9,carry:.6}},ai=[["bridge|tunnel","bind","ladder"],["railway|locomotive|trains\\b|train (?:station|line|crash|driver|service|carr|collision|derail)|metro\\b","carry","whistle"],["ship\\b|ferry|vessel|port\\b|boat","carry","boat"],["aircraft|airline|airport|flight|plane\\b|helicopter|drone","fly","kite"],["vaccin|hospital|surgeon|doctor","heal","needle"],["election|vote|referendum|ballot","choose","coin"],["president|minister|king\\b|queen\\b|parliament","choose","chair"],["talks|summit|meeting|negotiat|statement|letter","speak","letter"],["school|universit|student|teacher","remember","book"],["music|song|singer|concert|album","ring","song"],["film|actor|actress|director|theatre","dream","shadow"],["painting|museum|photograph|archaeolog|ancient|fossil","remember","mirror"],["wheat|rice|harvest|farm|food|bread|grain","grow","loaf"],["nuclear|power plant|electric|solar|energy|oil\\b|gas\\b","shine","lamp"],["snow|rain|storm|flood","shelter","umbrella"],["border|refugee|migrant|asylum","shelter","door"],["bank|trade|tariff|currency|stock|market","count","coin"],["robot|artificial intelligence|\\bAI\\b|computer|chip","count","clock"],["telescope|observ|satellite","see","spyglass"],["tree|forest|garden|flower","grow","seed"],["court|judge|trial|lawsuit","choose","key"],["map\\b|territor|island","see","map"],["bell|church|pope|cathedral|temple|mosque","ring","bell"],["strike\\b|workers|union","bind","drum"],["sleep|dream","dream","pillow"],["fire\\b|volcan|erupt","shelter","broom"],["race\\b|cup\\b|goal|match","ring","drum"]].map(([t,e,o])=>[we(t),e,o]),yl={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,dozens:30,hundreds:300,thousands:3e3},ri=t=>{let e=7;for(let o=0;o<t.length;o++)e=j(e,t.charCodeAt(o),o&255);return e};function kl(t){let e=t.text,o=e+" "+t.on,i=(wl.find(g=>g[0].test(t.cat))||[0,"world"])[1],r=i==="conflict"||i==="disaster"||co.test(e);if(!r||i==="science"||i==="health"){let g=ul.find(u=>u[1].test(e));g&&!(i==="power"&&g[0]==="feast")&&(i=g[0])}r&&i!=="conflict"&&i!=="disaster"&&i!=="law"&&/\bdies\b|death of|died/i.test(e)&&(i="death");let a=0;for(let g of e.matchAll(/([\d,]+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|dozens|hundreds|thousands)(?: [a-z-]+){0,3} (?:people |others |persons )?(?:is|are|were|was|have been|has been)? ?(?:killed|dead|die)/gi))a+=yl[g[1].toLowerCase()]||+g[1].replace(/,/g,"")||0;let n=(e.match(new RegExp(fl.source,"gi"))||[]).length,l=(e.match(new RegExp(ml.source,"gi"))||[]).length,s=r?-J(.45+.09*kt(1+a),0,1):J(.12+.3*n-.28*l+(i==="space"||i==="art"||i==="game"||i==="animals"?.18:0),-.6,1),h={...pl[i]},A;for(let[g,u,k]of ai)g.test(e)&&(h[u]=Math.max(h[u]||0,.8),A||=k);let d=!r&&/\b(?:bans?|banned|banning|prohibits?|prohibited|forbids?|forbidden|outlaws?|outlawed)\b/i.test(e);return{id:ri(t.text)>>>1,t:i,...d?{no:1}:{},tone:+s.toFixed(2),grave:r?1:0,w:+J(.32+.05*Math.min(5,t.many)+(r?.05*kt(1+a):.1*n)+Math.min(.15,e.length/1600),.2,1).toFixed(2),p:h,thing:A}}function Cl(t){let e=cl(t).map(n=>({...n,it:kl(n)})),o=[],i={},r=0,a=n=>Math.round(n.it.w*100)+(n.it.tone>.2?25:0);e.sort((n,l)=>a(l)-a(n)||n.it.id-l.it.id);for(let n=1;n<4&&o.length<8;n++)for(let l of e){if(o.length>=8||o.includes(l))continue;let s=l.it.t;(i[s]||0)>=n||l.it.grave&&r>=3||l.on&&o.some(h=>h.on===l.on)||(i[s]=(i[s]||0)+1,l.it.grave&&r++,o.push(l))}return o.sort((n,l)=>(j(n.it.id,5)>>>0)-(j(l.it.id,5)>>>0)).map(({cat:n,on:l,text:s,url:h,src:A,it:d})=>({...d,cat:n,on:l,text:s,url:h,src:A}))}var si=we("murder|nazi|abort|sepsis|strike|rape|raping|racis|slave|slavery|terror|wives|extremis|war\\b|wars\\b|kill|suicid|porn|sex|abduct|prison|death|dead|died|dies|divorc|resign|scandal|assault|abuse|genocide|holocaust|politician|parliament|senator|israel|palestin|russia|ukrain|gaza|iran\\b|execut|hang(?:ed|ing)|cancer|disease|racial|lynch|colonial|communis|fascis|trump|biden|putin|elected|election|bollocks|shit|fuck|bastard|bitch|arse\\b|piss|crap\\b|whore|slut|nude|naked|erotic");function El(t){let e=[];for(let o of t.slice(0,1e5).split(`
`)){if(o.length>4e3)continue;let i=/^\*\s*\.\.\.\s*that\b\s*(.*)$/.exec(o.trim());if(!i)continue;let r=/'''[^\[]*\[\[([^\]|]+)/.exec(i[1])||/\[\[([^\]|]+)/.exec(i[1]),a=Nt(i[1].replace(/''\([^)]*pictured[^)]*\)''/g,"").replace(/\([^)]*pictured[^)]*\)/g,"").replace(/\{\{-\?\}\}/g,"?")).replace(/\?+$/,"").replace(/^, /,"").trim();if(a.length<30||a.length>210||si.test(a)||co.test(a))continue;let n={see:.5,dream:.6},l,s=0;for(let[h,A,d]of ai)h.test(a)&&(n[A]=1,l||=d,s++);e.push({id:ri(a)>>>1,t:"curious",tone:.35,grave:0,w:+(.38+.08*Math.min(2,s)).toFixed(2),p:n,thing:l,cat:"Did you know",on:r?r[1]:"",text:a,url:"https://en.wikipedia.org/wiki/"+encodeURIComponent((r?r[1]:"Main Page").replace(/ /g,"_")),src:"Wikipedia"})}return e.sort((o,i)=>i.w-o.w||o.id-i.id).slice(0,3)}var Ja="2026-12-29",Bl=t=>[`Wikipedia:Today's featured article/${ti[+t.slice(5,7)-1]} ${+t.slice(8)}, ${+t.slice(0,4)}`,`Wikipedia:On this day/${ti[+t.slice(5,7)-1]} ${+t.slice(8)}`].map(encodeURIComponent),bl=[["arches","bridge|viaduct|aqueduct|arch(?:es|ed)?\\b|vault"],["dome","dome|planetarium|igloo|basilica|mosque|egg"],["spire","tower|skyscraper|minaret|steeple|spire|needle|rocket"],["lantern","lighthouse|lamp|lantern|firefl|star\\b|stars\\b|sun\\b|lightning"],["wave","sea\\b|ocean|wave|surf|tide|dune|music|sound"],["shell","shell|snail|nautilus|mollus|cochlea|fossil"],["sails","sail|ship|boat|yacht|kite|wind\\b|aircraft|wing"],["petals","flower|blossom|orchid|rose\\b|petal|tulip|butterfl"],["garden","forest|tree|garden|park\\b|moss|plant|fern|fruit"],["crystal","crystal|mineral|diamond|gem\\b|salt|ice\\b|glacier|snow"],["books","book|library|novel|poem|poet|manuscript|newspaper|writer|author"],["wheel","wheel|railway|locomotive|bicycle|clock|watch|engine|mill\\b"],["ring","planet|orbit|moon|comet|satellite|ring\\b"],["steps","pyramid|terrace|mountain|hill|stairs|tomb"],["gate","castle|fort\\b|fortress|gate|door|border"],["bowl","theatre|stadium|radio|telescope|antenna|crater"],["fins","cathedral|dinosaur|skeleton|fish|whale|shark"],["chapels","bees?\\b|village|monaster|church|chapel|cell"],["chains","chain|rope|suspension|spider|web\\b|necklace"],["lattice","iron|steel|lattice|crane|network"],["cage","bird|nest|bamboo|bone|zoo"],["beads","bead|pagoda|pearl|bubble"],["split","twin|pair\\b|double|sister|brother"],["pool","lake|fountain|bath|canal|river|spring|waterfall"],["arms","octopus|coral|branch|squid|hand"],["helix","spiral|staircase|helix|dna\\b|tornado"],["balcony","balcony|cliff|canyon"],["annex","house|cottage|farm|hotel"],["columns","column|pillar|temple|colonnade|parliament"],["shift","leaning|crooked|tilt|earth(?!quake)"],["taper","volcano|tent|obelisk|chimney|monument"],["drum","drum|barrel|tank\\b|engine|factory"]].map(([t,e])=>[t,we(e)]),Dl=t=>bl.map(([e,o])=>[t.search(o),e]).filter(e=>e[0]>=0).sort((e,o)=>e[0]-o[0]).slice(0,3).map(e=>e[1]).join(","),Ka=we("strangl|beat(?:en|ing)\\b|imprison|impeach|dissident|trial\\b|battle|siege|invad|invasion|army|armies|troops|soldier|conquer|revolt|rebel|riot|coup\\b|annex|occupi|depos|overthr|surrender|captur|fires?\\b|destroy|burn|sank|wreck|plague|slaughter|behead|weapon|gun\\b|guns\\b|nuclear|atomic|military|navy|naval|regiment|guerrilla|president|minister|govern|police|crime|criminal|gang\\b|drug|alcohol|beer|wine|tobacco|smok|gambl|casino|segregat|apartheid|protest|hanged|ransom|poison|curse|devil|cult\\b|king of|emperor|succeeded|throne|treaty|colon"),Ha=(t,e,o)=>{let i={see:.5,dream:.6},r,a=0;for(let[n,l,s]of ai)n.test(t)&&(i[l]=1,r||=s,a++);return{id:ri(t)>>>1,t:"curious",tone:.35,grave:0,w:+(.38+.08*Math.min(2,a)).toFixed(2),p:i,thing:r,cat:o,on:e,text:t,url:"https://en.wikipedia.org/wiki/"+encodeURIComponent(e.replace(/ /g,"_")),src:"Wikipedia"}},Na=t=>{let e=/'''[^\[']*\[\[([^\]|]+)/.exec(t)||/\[\[(?!File:|Image:)([^\]|]+)/.exec(t);return e?e[1].replace(/_/g," ").trim():""},Ga=t=>t.replace(/^(The|A|An|In|On|At|During|Although|While|After|Before|From|One|Two|Three)\b/,e=>e.toLowerCase()).replace(/[.\s]+$/,""),Ql=t=>{for(let e=0;e<5&&(t=t.trim(),!!t.startsWith("{{"));e++){let o=0,i=0;for(;i<t.length-1;i++)if(t.startsWith("{{",i))o++,i++;else if(t.startsWith("}}",i)&&(o--,i++,!o))break;if(o)return"";t=t.slice(i+1)}return t};function Il(t){for(let e of t.slice(0,1e5).replace(/<!--[\s\S]*?-->/g,"").replace(/<div[^>]*>[\s\S]*?<\/div>/g,"").replace(/\{\{TFAFULL[^{}]*\}\}/gi,"").split(`
`).map(Ql)){if(e.length<120||/^\s*[*{|<]/.test(e))continue;let o=Na(e),i=Nt(e.replace(/\(\s*'''\s*\[\[[\s\S]*$/,"").replace(/\([^()]*(?:pictured|depicted|shown)[^()]*\)/gi,""));if(!o||i.length<60||!i.slice(0,90).toLowerCase().includes(o.toLowerCase().split(" ").find(n=>n.length>3)||o.toLowerCase()))continue;let r=i.split(/(?<=[a-z0-9)”"]{3}[.!?]) (?=[A-Z])/),a=r[0];if(a.length<60&&r[1]&&(a+=" "+r[1]),a.length>250){let n=a.lastIndexOf(",",240);a=n>80?a.slice(0,n):""}return a.length<40||/[{}[\]|<>]/.test(a)||si.test(a)||co.test(a)||Ka.test(a)?null:Ha(Ga(a),o,"The article of the day")}return null}function Ml(t){let e=[];for(let o of t.slice(0,1e5).replace(/<!--[\s\S]*?-->/g,"").split(`
`)){if(e.length>11)break;let i=/^\*\s*(?:\{\{[^{}]*\}\}\s*)?\[?\[?(?:AD )?(\d{1,4}(?: BC)?)\]?\]?\s*(?:&ndash;|–|-)\s*(.*)$/.exec(o.trim());if(!i)continue;let r=Na(i[2]),a=Nt(i[2].replace(/''\([^)]*(?:pictured|depicted|shown)[^)]*\)''/gi,"").replace(/\([^()]*(?:pictured|depicted|shown)[^()]*\)/gi,"")).replace(/[.\s]+$/,"");!r||a.length<30||a.length>230||/[{}[\]|<>]/.test(a)||si.test(a)||co.test(a)||Ka.test(a)||e.push(Ha(`in ${i[1]}, ${Ga(a)}`,r,"On this day"))}return e.sort((o,i)=>i.w-o.w||o.id-i.id).slice(0,2)}function Ya(t,e){let o=It(bt(t)+Gt+oi)+900,i=Math.floor(84600/Math.max(1,e.length));return e.map((r,a)=>[o+a*i+(j(r.id,a)>>>0)%Math.max(1,Math.floor(i*.7)),r])}var Ll=(t,e,o)=>{let i=t?Cl(t):[],r=e?El(e):[],a=[];if(o){let n=o[0]?Il(o[0]):null;n&&r.splice(1,0,n),o[1]&&r.push(...Ml(o[1]));for(let l of[...i,...r]){let s=l.grave?"":Dl(l.text);s&&(l.f=s)}}for(;i.length||r.length;)i.length&&a.push(i.shift()),i.length&&a.push(i.shift()),r.length&&a.push(r.shift());return a},Oa=t=>({id:t.id,t:t.t,tone:t.tone,grave:t.grave,w:t.w,p:t.p,thing:t.thing,...t.no?{no:1}:{},...t.f?{f:t.f}:{}});async function xa(t,e){let o=async i=>{let r;for(let n=0;n<5&&(r=await fetch(gl(t,i),{signal:e,credentials:"omit",referrerPolicy:"no-referrer"}),r.status===429);n++)await new Promise(l=>setTimeout(l,1200*(n+1)+900*Math.random()));if(!r.ok)throw 0;let a=await r.json();if(!a?.query||Date.parse(a.curtimestamp)<bt(t)+Gt+oi)throw 0;return a.query.pages?.[0]?.revisions?.[0]};try{let[i,r,...a]=await Promise.all([o(),o("Template:Did_you_know"),...t>=Ja?Bl(t).map(o):[]]);return{rev:[i,r,...a].map(n=>n?.revid||0),L:Ll(i?.slots.main.content,r?.slots.main.content,t>=Ja?a.map(n=>n?.slots.main.content):null)}}catch{return null}}var Pa={"2026-12-24":{rev:[1393232873,1393196256],L:[{id:1137781563,t:"machine",no:1,tone:.14,grave:0,w:.61,p:{count:.9,turn:.8,dream:.5,choose:.8},thing:"clock",cat:"Law and crime",on:"",text:"The district court in Amsterdam, Netherlands, bans sales of Meta smart glasses in the country over privacy concerns and prohibits the company from using recordings of Dutch residents to train artificial intelligence models.",url:"https://edition.cnn.com/2026/12/24/europe/dutch-court-meta-smart-glasses-intl",src:"CNN"},{id:882737847,t:"disaster",tone:-.45,grave:1,w:.47,p:{shelter:1,heal:.8,carry:.6},thing:"umbrella",cat:"Disasters and accidents",on:"2026 Kinshasa floods",text:"The death toll from significant flooding in recent days across Kinshasa, Democratic Republic of the Congo, rises to 115, with 12 others reported missing.",url:"https://english.news.cn/20261225/7b6a9830586d4c10b451ffe880f4228c/c.html",src:"Xinhua"},{id:350342652,t:"curious",tone:.35,grave:0,w:.54,p:{see:1,dream:.6,bind:1},thing:"ladder",cat:"Did you know",on:"Christmas Island red crab migration",text:"a five-metre-high (16 ft) bridge was built in 2015 for use by Christmas Island red crabs during their annual migration",url:"https://en.wikipedia.org/wiki/Christmas_Island_red_crab_migration",src:"Wikipedia"},{id:2002075934,t:"law",tone:-.6,grave:0,w:.49,p:{choose:.8,remember:.6},thing:"key",cat:"Law and crime",on:"2026 intrusion at the Embassy of China, Tokyo",text:"The Tokyo District Court in Japan sentences a former army officer to 18 months in prison, suspended for four years, for unlawfully entering the Chinese embassy in Tokyo and threatening its diplomats.",url:"https://www.rfi.fr/en/international-news/20261224-suspended-sentence-for-japanese-patriot-who-stormed-china-embassy",src:"AFP via RFI"},{id:1681935074,t:"law",tone:.12,grave:0,w:.49,p:{choose:.8,remember:.6},cat:"Law and crime",on:"",text:"In Singapore, the personal information of 1.1 million NHG Health customers was accessed without authorisation, including their names, contact details, and National Registration Identity Card numbers.",url:"https://www.channelnewsasia.com/singapore/nhg-cybersecurity-incident-personal-data-synpaxe-6735791",src:"CNA"},{id:23258624,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,grow:1},thing:"loaf",cat:"Did you know",on:"Farmers Santa Parade",text:"Santa parachuted from an aeroplane during the 1937 Farmers Santa Parade, and almost hit a glass roof",url:"https://en.wikipedia.org/wiki/Farmers_Santa_Parade",src:"Wikipedia"},{id:585607843,t:"conflict",tone:-.63,grave:1,w:.54,p:{bind:1,shelter:.8,heal:.8},cat:"Armed conflicts and attacks",on:"Aftermath of the Syrian civil war",text:"At least three people are killed and seven others are injured in a car bombing in Mezzeh, Damascus, Syria.",url:"https://www.aljazeera.com/news/2026/12/24/several-injured-in-car-explosion-in-the-syrias-damascus",src:"Al Jazeera"},{id:1119838558,t:"law",tone:-.16,grave:0,w:.52,p:{choose:.8,remember:.6},thing:"coin",cat:"Law and crime",on:"",text:"The Hong Kong Court of Final Appeal grants eleven pro-democracy activists permission to appeal their 2024 convictions for conspiracy to commit subversion in connection with their involvement in an unofficial primary election in 2020.",url:"https://www.afp.com/en/11-hong-kong-democracy-activists-cleared-appeal-convictions",src:"AFP"},{id:195046108,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,ring:1},thing:"song",cat:"Did you know",on:"Christmas Unicorn",text:'Sufjan Stevens dressed up as a unicorn when performing his song "Christmas Unicorn" live',url:"https://en.wikipedia.org/wiki/Christmas_Unicorn",src:"Wikipedia"},{id:5768408,t:"conflict",tone:-.68,grave:1,w:.58,p:{bind:1,shelter:.8,heal:.8},cat:"Armed conflicts and attacks",on:"Iraq in the 2026 Iran war",text:"Five people are killed after airstrikes against two vehicles targeting Kata'ib Hezbollah militants in Jurf al-Sakhar, Iraq.",url:"https://www.aljazeera.com/news/2026/12/24/drone-strikes-hit-vehicles-in-former-kataib-hezbollah-stronghold-in-iraq",src:"Al Jazeera"}]},"2026-12-25":{rev:[1393346385,1393333090],L:[{id:470096922,t:"conflict",tone:-.45,grave:1,w:.57,p:{bind:1,shelter:.8,heal:.8,ring:.8},thing:"bell",cat:"Armed conflicts and attacks",on:"2026 Bangladesh political violence",text:"A local Bangladesh Nationalist Party leader is killed and over 50 others, including MP Sarowar Alamgir, an Upazila Nirbahi Officer, and seven police, are injured in clashes over the reopening of a mosque in Fatikchhari Upazila, Chattogram District, leading authorities to impose Section 144.",url:"https://www.tbsnews.net/bangladesh/bnp-leader-killed-ctg-2-mp-among-over-50-hurt-fatikchhari-mosque-clash-section-144",src:"The Business Standard"},{id:720528425,t:"conflict",tone:-.45,grave:1,w:.52,p:{bind:1,shelter:.8,heal:.8},thing:"door",cat:"Armed conflicts and attacks",on:"Sudanese civil war",text:"The Sudanese Armed Forces defeats a cross-border attack from Ethiopia by the Rapid Support Forces and claims to have killed and wounded dozens of militants.",url:"https://www.aljazeera.com/news/2026/12/25/sudan-says-army-clashing-with-rsf-fighters-who-crossed-border-from-ethiopia",src:"Al Jazeera"},{id:346493698,t:"curious",tone:.35,grave:0,w:.54,p:{see:.5,dream:1,ring:1},thing:"shadow",cat:"Did you know",on:"Belle Gordon",text:"champion female boxer Belle Gordon starred in a lost film directed by Thomas Edison",url:"https://en.wikipedia.org/wiki/Belle_Gordon",src:"Wikipedia"},{id:328041098,t:"disaster",tone:-.74,grave:1,w:.69,p:{shelter:1,heal:.8,carry:.6,bind:.8},thing:"drum",cat:"Disasters and accidents",on:"",text:"At least eight workers are killed and several others are feared trapped following an explosion at an illegal rat-hole coal mine in East Jaintia Hills district, Meghalaya, India.",url:"https://www.newindianexpress.com/india/2026/Dec/25/meghalaya-illegal-coal-mine-blast",src:"The New Indian Express"},{id:1717319206,t:"curious",tone:.35,grave:0,w:.54,p:{see:.5,dream:1,grow:1},thing:"shadow",cat:"Did you know",on:"E.Y.E.S. of Mars",text:"Fred Patten questioned how the artificial forest in E.Y.E.S. of Mars could survive without technology, given the film's rejection of technology",url:"https://en.wikipedia.org/wiki/E.Y.E.S._of_Mars",src:"Wikipedia"},{id:944613779,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,choose:1},thing:"chair",cat:"Did you know",on:"Dermot Murnaghan",text:'a serving European president once told his cameraman to tell Dermot Murnaghan to "shut up" on live TV',url:"https://en.wikipedia.org/wiki/Dermot_Murnaghan",src:"Wikipedia"}]},"2026-12-26":{rev:[1393492831,1393481152],L:[{id:222729131,t:"art",no:1,tone:.02,grave:0,w:.57,p:{dream:.9,ring:.5,copy:.4},cat:"Politics and elections",on:"Censorship in Pakistan",text:"Pakistani security personnel closes an Al Jazeera office in Islamabad following the government's order two days prior to ban its operations in the country amid a dispute over its coverage of an attack by militants on a mining project in Balochistan.",url:"https://www.theguardian.com/world/2026/dec/26/pakistan-shuts-al-jazeeras-islamabad-bureau-after-taking-issue-with-separatist-attack-coverage",src:"The Guardian"},{id:535230044,t:"conflict",tone:-.68,grave:1,w:.64,p:{bind:1,shelter:.8,heal:.8},cat:"Armed conflicts and attacks",on:"Kyiv strikes, Zaporizhzhia strikes",text:"Five people are killed and more than 20 others are injured from renewed Russian attacks across the Ukrainian cities of Kyiv, Sloviansk, and Zaporizhzhia, following the expiration of a United States-mediated Christmas ceasefire.",url:"https://abcnews.com/International/russian-strikes-kill-2-injure-20-ukraine-after/story?id=139184448",src:"ABC News"},{id:623448568,t:"curious",tone:.35,grave:0,w:.54,p:{see:.5,dream:.6,carry:1,heal:1},thing:"whistle",cat:"Did you know",on:"Northallerton railway station",text:"a high-speed train with 450 people on board derailed at Northallerton railway station in 1979, but only one person was hospitalised",url:"https://en.wikipedia.org/wiki/Northallerton_railway_station",src:"Wikipedia"},{id:415259910,t:"disaster",tone:-.85,grave:1,w:.71,p:{shelter:1,heal:.8,carry:.6,grow:.8},thing:"loaf",cat:"Disasters and accidents",on:"2026 Bauchi crowd crush",text:"At least 21 people are killed and multiple others are injured in a crowd crush in Bauchi State, Nigeria, amid food distribution. It is the second such event in the country in two days.",url:"https://apnews.com/article/nigeria-second-stampede-christmas-687c1dbfe11a9c975ba1b5fa7f575d1b",src:"AP"},{id:445821502,t:"money",tone:-.45,grave:1,w:.55,p:{count:.9,carry:.5,copy:.4,fly:.8},thing:"kite",cat:"Business and economy",on:"2026 Lebanese protests",text:"Over 30 flights are canceled at Beirut\u2013Rafic Hariri International Airport as Hezbollah supporters stage their longest sit-in and blockade roads with rubble from South Beirut caused by Israeli airstrikes.",url:"https://www.aljazeera.com/news/2026/12/27/beirut-airport-to-suspend-flights-as-hezbollah-stages-longest-sit-in-yet",src:"Al Jazeera"},{id:108363204,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,ring:1},thing:"song",cat:"Did you know",on:"Ashima (film)",text:`Ashima, the first colour widescreen stereo musical produced in the People's Republic of China, was attacked as a "poisonous weed" during the Cultural Revolution`,url:"https://en.wikipedia.org/wiki/Ashima_(film)",src:"Wikipedia"},{id:1943424782,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,ring:1},thing:"song",cat:"Did you know",on:"KIKI (AM)",text:`a Hawaii radio station played the same song all day and told listeners, "This is bad radio. And this is the last time you'll hear it"`,url:"https://en.wikipedia.org/wiki/KIKI_(AM)",src:"Wikipedia"}]},"2026-12-27":{rev:[1393642628,1393610491],L:[{id:779698094,t:"law",tone:-.45,grave:1,w:.52,p:{choose:.8,remember:.6,heal:.8},thing:"needle",cat:"Law and crime",on:"2026 California Sikh temple shooting",text:"A mass shooting occurs at a Gurdwara in San Joaquin County, California, United States. Six people are injured and hospitalized, and a suspect is arrested.",url:"https://www.cbsnews.com/sacramento/news/san-joaquin-county-sikh-temple-shooting",src:"CBS News"},{id:63263697,t:"power",tone:.12,grave:0,w:.57,p:{choose:1.1,speak:.6},thing:"chair",cat:"Politics and elections",on:"",text:"Barisan Nasional (BN) chairperson Ahmad Zahid Hamidi announces that BN's ministers and deputy ministers will remain in Malaysian prime minister Anwar Ibrahim's cabinet in compliance with King Ibrahim Iskandar's directive, following BN's December 21 withdrawal of support.",url:"https://www.manilatimes.net/2026/12/27/world/political-coalition-agrees-to-stay-in-malaysian-government/2497880",src:"AFP via The Manila Times"},{id:69229814,t:"curious",tone:.35,grave:0,w:.38,p:{see:.5,dream:.6},cat:"Did you know",on:"Jessie McPherson (politician)",text:"Jessie McPherson, the first female mayor of Johannesburg, was later banned from leaving South Africa for 15 years due to her anti-apartheid activism",url:"https://en.wikipedia.org/wiki/Jessie_McPherson_(politician)",src:"Wikipedia"},{id:43557815,t:"feast",tone:.42,grave:0,w:.55,p:{ring:.9,shine:.8},cat:"Law and crime",on:"",text:"The Maldivian government reverses restrictions on Christmas and New Year celebrations at tourist resorts following US criticism.",url:"https://www.malaymail.com/news/world/2026/12/27/maldives-lifts-christmas-new-year-restrictions-after-us-warning-over-tourism/248651",src:"AFP via Malay Mail"},{id:996314973,t:"conflict",tone:-.45,grave:1,w:.58,p:{bind:1,shelter:.8,heal:.8,see:.8},thing:"door",cat:"Armed conflicts and attacks",on:"2026 Blue Nile campaign",text:"Sudan declares Ethiopia as an aggressor state, stating that units of the Rapid Support Forces had conducted attacks at the Gallabat\u2013Metemma border from Ethiopian territory.",url:"https://www.euronews.com/2026/12/27/sudan-declares-ethiopia-an-aggressor-state-over-alleged-cross-border-attacks",src:"AFP via Euronews"},{id:139001251,t:"curious",tone:.35,grave:0,w:.38,p:{see:.5,dream:.6},cat:"Did you know",on:"Nana Alexandria",text:"Nana Alexandria is the only person to have won three Women's Soviet Chess Championships by the age of 20",url:"https://en.wikipedia.org/wiki/Nana_Alexandria",src:"Wikipedia"},{id:1107784514,t:"conflict",tone:-.83,grave:1,w:.75,p:{bind:1,shelter:.8,heal:.8},cat:"Armed conflicts and attacks",on:"Siege of Taiz",text:"At least 18 people are killed near Taiz, Yemen, by a ballistic missile. The Houthis accuse Saudi Arabia of the attack; Yemen's internationally-recognized government accuses the Houthis.",url:"https://www.reuters.com/world/middle-east/eleven-killed-saudi-strike-yemen-houthi-run-tv-reports-2026-12-27/",src:"Reuters"},{id:1004301357,t:"power",tone:.42,grave:0,w:.62,p:{choose:1.1,speak:.6},thing:"coin",cat:"Politics and elections",on:"2027 Haitian general election",text:"The Haitian electoral commission approves 19 of 33 applicants for the 2027 presidential election, excluding former presidents Michel Martelly and Jocelerme Privert, former first lady Martine Mo\xEFse, and former acting prime minister Claude Joseph from its preliminary list.",url:"https://www.reuters.com/world/americas/haiti-omits-former-president-candidate-list-2027-presidential-election-2026-12-27/",src:"Reuters"},{id:284818737,t:"curious",tone:.35,grave:0,w:.38,p:{see:.5,dream:.6},cat:"Did you know",on:"Car lashes",text:"some people put eyelashes on their cars",url:"https://en.wikipedia.org/wiki/Car_lashes",src:"Wikipedia"},{id:205429263,t:"power",tone:.42,grave:0,w:.54,p:{choose:1.1,speak:.6},thing:"coin",cat:"Politics and elections",on:"2026 Serbian presidential election",text:"Sai\u010Di\u0107 wins the election with at least 85% of the vote, followed by Da\u010Di\u0107 in second place with under 10% of the vote.",url:"https://apnews.com/article/serbia-presidential-election-blast-students-f1614757a0eecef97e35f4d5d737ae8d",src:"AP"},{id:1600732840,t:"world",tone:.12,grave:0,w:.42,p:{speak:.9,carry:.6},thing:"letter",cat:"International relations",on:"",text:"The 5th Lancang\u2013Mekong Cooperation Leaders' Meeting is taking place in Guilin, China.",url:"https://english.vov.vn/en/politics/pm-hung-attends-plenary-session-of-5th-lancang-mekong-cooperation-leaders-meeting-post1801656.vov",src:"Voice of Vietnam"}]},"2026-12-28":{rev:[1393781774,1393762920],L:[{id:1659549864,t:"law",tone:-.45,grave:1,w:.62,p:{choose:.8,remember:.6,shelter:.8},thing:"chair",cat:"Law and crime",on:"Trial of Sheikh Hasina, Bangladesh\u2013India relations",text:"Former Bangladeshi prime minister Sheikh Hasina arrives at the Petrapole border crossing in West Bengal, India, addresses the media for the first time since her 2024 ousting, and is denied entry into Bangladesh after waiting at the immigration check post, despite facing a death sentence for her role in the July massacre, and announces she will return to New Delhi.",url:"https://www.aljazeera.com/news/liveblog/2026/12/28/live-bangladesh-sheikh-hasina",src:"Al Jazeera"},{id:1278992782,t:"disaster",tone:-.7,grave:1,w:.61,p:{shelter:1,heal:.8,carry:.6},cat:"Disasters and accidents",on:"",text:"Six people are killed and ten others are injured when a vehicle carrying cricket players collides with a truck in Kurnool district, Andhra Pradesh, India.",url:"https://theprint.in/india/six-cricketers-killed-in-lorry-car-collision-in-andhra-cm-naidu-condoles/3137968/",src:"ThePrint"},{id:744792740,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,choose:1},thing:"chair",cat:"Did you know",on:"Ishenbai Kadyrbekov",text:"Ishenbai Kadyrbekov served as the president of Kyrgyzstan for a few hours",url:"https://en.wikipedia.org/wiki/Ishenbai_Kadyrbekov",src:"Wikipedia"},{id:325171754,t:"conflict",tone:-1,grave:1,w:.87,p:{bind:1,shelter:.8,heal:.8},cat:"Armed conflicts and attacks",on:"Sudanese civil war, Amhara war",text:"At least 23 civilians are killed and 33 others are injured in clashes between the Sudanese Armed Forces and Rapid Support Forces in and around Metemma, Amhara Region, Ethiopia. The Amhara Fano National Movement claims an unverified casualty count of over 102 killed and 160 injured.",url:"https://mereja.com/index/840927",src:"Mereja"},{id:1426317537,t:"power",tone:.12,grave:0,w:.49,p:{choose:1.1,speak:.6},cat:"Politics and elections",on:"Libyan crisis",text:"Saddam Haftar is sworn in as the commander-in-chief of the Libyan Arab Armed Forces, succeeding his father Khalifa Haftar to become the de facto leader of the Government of National Stability.",url:"https://www.newarab.com/news/new-commander-chief-eastern-libyas-army-sworn",src:"MENA via The New Arab"},{id:1519812235,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,remember:1},thing:"mirror",cat:"Did you know",on:"Brooklyn Seltzer Museum",text:`the Brooklyn Seltzer Museum mascots are a pair of anthropomorphic siphon bottles named "Spritz" and "Lil' Spritz"`,url:"https://en.wikipedia.org/wiki/Brooklyn_Seltzer_Museum",src:"Wikipedia"},{id:1364010535,t:"law",tone:-.16,grave:0,w:.5,p:{choose:.8,remember:.6},thing:"coin",cat:"Law and crime",on:"2024 Thai Senate election scandal",text:"The Supreme Court of Thailand suspends 25 senators from their legislative duties pending a ruling on an Election Commission petition accusing 77 individuals of manipulating the results of the 2024 Senate election.",url:"https://philstarlife.com/news-and-views/325472-thai-court-suspends-25-senators-accused-vote-rigging",src:"AFP via The Philippine Star"},{id:92911685,t:"curious",tone:.35,grave:0,w:.38,p:{see:.5,dream:.6},cat:"Did you know",on:"Basi (giant panda)",text:"the giant panda Basi was the inspiration for the mascot of the 1990 Asian Games",url:"https://en.wikipedia.org/wiki/Basi_(giant_panda)",src:"Wikipedia"}]}};var{max:Sl,floor:Va}=Math,_=86400,Wa=()=>performance.now(),_a=new URLSearchParams(typeof location>"u"?"":location.search),vl=t=>_e[t]||["","","",0],er=async(t,e)=>new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(e)).arrayBuffer()),ja=t=>typeof CompressionStream>"u"?t:er(t,new CompressionStream("gzip")),tr=t=>t[0]===31&&t[1]===139?er(t,new DecompressionStream("gzip")):t;var Fl=async t=>JSON.parse(new TextDecoder().decode(await tr(new Uint8Array(t)))),Pe=class t{constructor(e){this.name=e,this.mem=new Map}static open(){return t.db||=new Promise(e=>{try{let o=indexedDB.open("smallhours.life",1);o.onupgradeneeded=()=>o.result.createObjectStore("p"),o.onsuccess=()=>{let i=o.result;i.onclose=i.onversionchange=()=>{i.close(),t.db=null},t.db=Promise.resolve(i),e(i)},o.onerror=()=>e(null),setTimeout(()=>e(null),3e3)}catch{e(null)}})}async _do(e,o){let i=await t.open();if(i)return new Promise(r=>{try{let a=i.transaction("p",e),n=o(a.objectStore("p"));a.oncomplete=()=>r(n?.result),a.onerror=a.onabort=()=>r(void 0)}catch{r(void 0)}})}async get(e){return e=this.name+e,this.mem.get(e)??this._do("readonly",o=>o.get(e))}async set(e,o){e=this.name+e;let i=await this._do("readwrite",r=>r.put(o,e));return await t.open()||this.mem.set(e,o),i}async del(e){return e=this.name+e,this.mem.delete(e),this._do("readwrite",o=>o.delete(e))}async keys(e){return e=this.name+e,(await this._do("readonly",i=>i.getAllKeys(IDBKeyRange.bound(e,e+"\uFFFF")))||[...this.mem.keys()].filter(i=>i.startsWith(e))).map(i=>String(i).slice(e.length))}},ni=0,za=0,qa=async t=>{if(ni>1&&Wa()-za<3e5)throw 0;try{let e=await(await fetch(t,{signal:AbortSignal.timeout?.(4e4)})).arrayBuffer();return ni=0,e}catch(e){throw/Timeout|Abort/.test(e?.name)&&(ni++,za=Wa()),e}},Rl="https://global0809.github.io/small-hours/",uo=typeof location>"u"?null:/^http/.test(location.protocol)?"":location.protocol==="file:"?Rl:null,Za=async(t,e)=>{if(e!=="json")return new Uint8Array(await qa(`${uo}life/${t}.bin`));let o=atob(JSON.parse(new TextDecoder().decode(await qa(`${uo}life/${t}.json`))).join("")),i=new Uint8Array(o.length);for(let r=0;r<o.length;r++)i[r]=o.charCodeAt(r);return i},Xa={list:null,async pages(){if(this.list)return this.list;let t=globalThis.__PAGES||{},e=Object.keys(t).map(o=>({d:+o,get:async()=>Uint8Array.from(atob(t[o]),i=>i.charCodeAt(0))}));if(uo!==null&&!_a.has("offline")&&globalThis.navigator?.onLine!==!1)try{let o=await fetch(uo+"life/index.json",{signal:AbortSignal.timeout?.(5e3),cache:"no-cache"});if(o.ok){let i=await o.json();for(let r of i.pages||[])e.push({d:r,get:()=>Za(`page-${r}`,i.as)});this.days=new Set(i.days||[]),this.as=i.as}}catch{}return this.list=e},async day(t){if(!this.days?.has(t))return null;try{return await Za(`day-${t}`,this.as)}catch{return null}}},$a=t=>t.length?(j(t[0].k,t[0].at||0,[...t[0].kind].reduce((e,o)=>e*31+o.charCodeAt(0)|0,7),5)>>>0).toString(36):"",Ul=(t,e,o)=>{let i=0;for(let r=t.todo.length-1;r>=0&&i<60;r--){let a=t.todo[r];if(!(!a.news||a.k>o)){if(a.news.id===e)return!0;i++}}for(let r=t.heard.length-1;r>=0&&i<60;r--,i++)if(t.heard[r].id===e)return!0;return!1},wo=class t{constructor(e,o,i=[]){this.name=e,this.host=o,this.deeds=i,this.id=e==="mine"?$a(i):"",this.common=new Pe("all/"),this.drawer=e==="mine"?new Pe(`mine/${this.id}/`):this.common,this.L=null,this.log=[],this.works=new Map,this.homes=new Map,this.ideas=new Map,this.hist=new Map,this.long=new Map,this.days=new Map,this.gaps=new Set,this.guess=!1,this.papers="",this.teller=null,this.bound=e!=="dream"&&e!=="aside"}get fork(){return this.deeds.length?Va(this.deeds[0].k/_):1/0}async open(e,{fresh:o=!1}={}){let i=null,r=0;if(!o){let a=[],n=this.name==="mine",l=n?this.deeds[0]?.k??1/0:1/0;for(let s of(await this.common.keys("page/")).map(Number))s*_<=l&&a.push({d:s,get:()=>this.common.get("page/"+s),del:()=>this.common.del("page/"+s)});for(let s of await Xa.pages())s.d*_<=l&&!a.some(h=>h.d===s.d)&&a.push({...s,shelf:1});if(n)for(let s of(await this.drawer.keys("page/")).map(Number))s*_>l&&a.push({d:s,get:()=>this.drawer.get("page/"+s),del:()=>this.drawer.del("page/"+s)});for(let s of a.filter(h=>h.d*_<=e).sort((h,A)=>A.d-h.d||(h.shelf||0)-(A.shelf||0)))try{if(i=ht.load(await tr(new Uint8Array(await s.get()))),st.some(h=>h.k<i.k&&!i.law[h.id])){i=null;continue}r=s.d;break}catch{i=null,s.del?.()}i&&(await Promise.all(Array.from({length:r},async(s,h)=>{let A=await(h<this.fork?this.common:this.drawer).get("day/"+h)||(h<this.fork?await Xa.day(h):null);try{return A?await Fl(A):null}catch{return null}}))).forEach((s,h)=>{s?this._file(h,s):this.gaps.add(h)})}i||=new ht({names:vl}),this.L=i,this.hook(i),this.gaps.size&&this.gather(),i.todo=i.todo.filter(a=>a.news);for(let a of this.deeds)a.k>=i.k&&i.deed(a.kind,a,a.k);return this}hook(e){e.paper=this.host.news;let o=this;this.teller=Object.create(e,{work:{value:i=>e.work(i)||o.works.get(i)},idea:{value:i=>e.idea(i)||o.ideas.get(i)}}),e.onnight=(i,r)=>this._night(i,r),e.onpast=(i,r)=>{for(let a of r.works)this.works.set(a.id,a);for(let a of r.homes)this.homes.set(a.id,a);for(let a of r.ideas||[])this.ideas.set(a.id,a)}}async news(e){let o=this.L,i=this.host,r=Sl(bt(Ta),et+Va(o.k/_)*_*1e3-2*_*1e3),a=bt(ii(et+e*1e3)),n=[];for(let A=r;A<=a;A+=_*1e3)n.push(Yt(A));let l=0,s=[...n],h=async A=>{if(i.sheets.has(A))return;let d=Pa[A]||await this.common.get("news/"+A);if(!d&&!_a.has("offline")&&globalThis.navigator?.onLine!==!1)try{d=await xa(A,AbortSignal.timeout?.(25e3)),d&&A<=ii(Date.now())&&this.common.set("news/"+A,d)}catch{d=null}if(!d){l++;return}let g=Ya(A,d.L);for(let[,u]of g)i.news.set(u.id,{...u,day:A});i.sheets.set(A,g)};await Promise.all(Array.from({length:n.length>6?3:6},async()=>{for(;s.length;)await(l>7?Promise.all(s.splice(0).map(h)):h(s.shift()))}));for(let A of n)for(let[d,g]of i.sheets.get(A)||[])d>o.k&&(Ul(o,g.id,d)||o.hear(Oa(g),d));return this.guess=l>0,this.papers=n.at(-1),l}_night(e,o){this.gather(e);let i=o*24,r=i+24,a={log:e.log.filter(h=>h.y>=i&&h.y<r),works:e.works.filter(h=>h.y0<r&&(h.y0>=i||h.y1>=i&&h.y1||h.gone>=i)),homes:e.homes.filter(h=>h.y>=i||h.gone&&h.gone>=i),hist:e.hist.filter(h=>h[0]>=i&&h[0]<r),ages:e.ages,ideas:e.ideas.filter(h=>h.dead&&h.dead>=i&&h.dead<r),...e.law?.long&&{long:[...e.law.long.done]},guess:this.guess};this.days.set(o,a);for(let h of a.long||[])this.long.set(h.n,h);if(this.host.tell("night",o),this.guess||!this.bound)return;let n=JSON.stringify(a),l=o<this.fork?this.common:this.drawer,s=(o+1)*_<=(this.deeds[0]?.k??1/0)?this.common:this.drawer;setTimeout(async()=>{let h=e.page;if(await l.set("day/"+o,await ja(new TextEncoder().encode(n))),h&&e.pageday===o+1){await s.set("page/"+(o+1),await ja(h));for(let A of(await s.keys("page/")).map(Number))A<o-1&&A%28&&!(A>o-28&&A%7===0)&&s.del("page/"+A)}},0),e.pageday=o+1}_file(e,o){this.days.set(e,o);for(let i of o.log)this.log.push(i);for(let i of o.works)this.works.set(i.id,i);for(let i of o.homes)this.homes.set(i.id,i);for(let i of o.hist)this.hist.set(i[0],i);for(let i of o.ideas||[])this.ideas.set(i.id,i);for(let i of o.long||[])this.long.set(i.n,i)}gather(e=this.L){let o=this.log.length?this.log[this.log.length-1].y:-1;for(let i of e.log)(i.y>o||i.y===o&&!this.log.includes(i))&&this.log.push(i);for(let i of e.works)this.works.set(i.id,i);for(let i of e.homes)this.homes.set(i.id,i);for(let i of e.hist)this.hist.has(i[0])||this.hist.set(i[0],i)}leave(e){this.name="mine",this.deeds=e,this.id=$a(e),this.drawer=new Pe(`mine/${this.id}/`)}copy(e,o){let i=new t(e,this.host,[...this.deeds]);i.log=[...this.log];for(let r of["works","homes","ideas","hist","days","long"])i[r]=new Map(this[r]);return i.gaps=this.gaps,i.guess=this.guess,i.papers=this.papers,i.L=o,i.hook(o),i}async tear(e){for(let o of await this.drawer.keys("page/"))+o*_>e&&await this.drawer.del("page/"+o);for(let o of await this.drawer.keys("day/"))(+o+1)*_>e&&await this.drawer.del("day/"+o)}};var Re=yt.resolve(process.argv[2]&&!process.argv[2].startsWith("--")?process.argv[2]:".","life"),li=t=>{let e=process.argv.indexOf("--"+t);return e>0?process.argv[e+1]:void 0};me.mkdirSync(Re,{recursive:!0});var Jl=globalThis.fetch;globalThis.fetch=(t,e={})=>Jl(t,{...e,headers:{...e.headers||{},"User-Agent":"small-hours-keeper/1.0 (two small requests a day)"}});var Ai=t=>{let e=/^all\/(page|day)\/(\d+)$/.exec(t);if(e)return yt.join(Re,`${e[1]}-${e[2]}.bin`);let o=/^all\/news\/([\d-]+)$/.exec(t);return o?yt.join(Re,`news-${o[1]}.json`):null},hi=0;Pe.prototype.get=async function(t){let e=Ai(this.name+t);if(!e||!me.existsSync(e))return;let o=me.readFileSync(e);return e.endsWith(".json")?JSON.parse(o):new Uint8Array(o)};Pe.prototype.set=async function(t,e){let o=Ai(this.name+t);if(o){hi++;try{let i=o+".new";me.writeFileSync(i,o.endsWith(".json")?JSON.stringify(e):e),me.renameSync(i,o)}finally{hi--}}};Pe.prototype.del=async function(t){let e=Ai(this.name+t);e&&me.existsSync(e)&&me.unlinkSync(e)};Pe.prototype.keys=async function(t){let e=/^all\/(page|day)\/$/.exec(this.name+t);return e?me.readdirSync(Re).map(o=>new RegExp(`^${e[1]}-(\\d+)\\.bin$`).exec(o)?.[1]).filter(Boolean):[]};var or=t=>new Promise(e=>setTimeout(e,t)),ir=()=>{let t=me.readdirSync(Re),e=o=>t.map(i=>new RegExp(`^${o}-(\\d+)\\.bin$`).exec(i)?.[1]).filter(Boolean).map(Number).sort((i,r)=>i-r);return{pages:e("page"),days:e("day")}},Tl=li("at")?It(Date.parse(li("at"))):It(Date.now()),xt=Math.floor(Tl/_)*_,Kl=Date.now();xt<_&&(console.log("The first day is not over yet. Come back after midnight (UTC)."),process.exit(0));var Hl={news:new Map,sheets:new Map,tell(){}},Ot=new wo("all",Hl);await Ot.open(xt);var ar=Ot.L.k;ar>=xt&&(me.writeFileSync(yt.join(Re,"index.json"),JSON.stringify(ir())),console.log("Everything is bound already, up to day",xt/_),process.exit(0));var fo=0;for(let t=(Math.floor(ar/_)+1)*_;t<=xt;t+=_){if(fo=await Ot.news(t),fo&&!li("without")){console.log(`${fo} ${fo>1?"papers are":"paper is"} missing for day ${t/_}. Nothing was bound; try again later.`),process.exitCode=1;break}Ot.L.run(t+1);for(let i=0;i<400&&!me.existsSync(yt.join(Re,`page-${t/_}.bin`));i++)await or(25);for(;hi;)await or(10);let e=Ot.L,o=e.hist.at(-1);console.log(`day ${t/_} (${new Date(et+t*1e3).toISOString().slice(0,10)}): year ${t/3600}, ${e.at.size} people, ${e.works.filter(i=>i.y1&&!i.gone).length} buildings, ${e.ships.length} ships`)}me.writeFileSync(yt.join(Re,"index.json"),JSON.stringify(ir()));var Nl=me.readdirSync(Re).reduce((t,e)=>t+me.statSync(yt.join(Re,e)).size,0);console.log(`${((Date.now()-Kl)/1e3).toFixed(1)} s, ${(Nl/1048576).toFixed(1)} MB in ${Re}`);
