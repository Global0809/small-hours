// Small Hours, the keeper. node keep.mjs . (once a day; see README.md)
var ar=Object.defineProperty;var Ee=(t,e)=>{for(var a in e)ar(t,a,{get:e[a],enumerable:!0})};import j from"node:fs";import Be from"node:path";var bt=new Float64Array(2100);{let t=1;for(let e=0;e<=1023;e++)bt[e+1050]=t,t*=2;t=1;for(let e=0;e>=-1050;e--)bt[e+1050]=t,t/=2}var Ke=t=>{if(t<-700)return 0;t>700&&(t=700);let e=Math.floor(t*1.4426950408889634+.5),a=t-e*.6931471805599453;return(1+a*(1+a*(.5+a*(.16666666666666666+a*(.041666666666666664+a*(.008333333333333333+a*(.001388888888888889+a*.0001984126984126984)))))))*bt[e+1050]},Pe=t=>{if(!(t>0))return-1050;let e=0;for(;t>=2;)t/=2,e++;for(;t<1;)t*=2,e--;let a=(t-1)/(t+1),r=a*a;return e+2.8853900817779268*a*(1+r*(1/3+r*(1/5+r*(1/7+r*(1/9+r*(1/11+r*(1/13+r/15)))))))};var Xt=6.283185307179586,pe=t=>{t-=Math.floor(t/Xt+.5)*Xt,t>1.5707963267948966?t=3.141592653589793-t:t<-1.5707963267948966&&(t=-3.141592653589793-t);let e=t*t;return t*(1+e*(-1/6+e*(1/120+e*(-1/5040+e*(1/362880+e*(-1/39916800+e/6227020800))))))},ce=t=>pe(t+1.5707963267948966);var G=(t,e=0,a=0,r=0)=>{let o=Math.imul(t^2654435769,2246822507);return o=Math.imul(o^o>>>15^e,3266489909),o=Math.imul(o^o>>>13^a,668265263),o=Math.imul(o^o>>>16^r,374761393),o^o>>>15},Me=class{constructor(e=1){this.seed=e|0,this.s=G(e|0)}key(e,a=0,r=0){return this.s=G(this.seed,e,a,r),this}r(){let e=this.s=this.s+1831565813|0;return e=Math.imul(e^e>>>15,1|e),e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}int(e){return Math.floor(this.r()*e)}range(e,a){return e+(a-e)*this.r()}pick(e){return e[Math.floor(this.r()*e.length)]}yes(e){return this.r()<e}bell(){return(this.r()+this.r()+this.r()+this.r()-2)*1.7320508}weigh(e,a=r=>r){let r=0;for(let i of e)r+=Math.max(0,a(i));if(!(r>0))return e[this.int(e.length)];let o=this.r()*r;for(let i of e)if(o-=Math.max(0,a(i)),o<=0)return i;return e[e.length-1]}shuffle(e){for(let a=e.length-1;a>0;a--){let r=this.int(a+1);[e[a],e[r]]=[e[r],e[a]]}return e}};var rr="p t k b d g m n l r s f v h z sh ch w y".split(" "),ir="a e i o u".split(" ");var or=[[/k(?=[aou])/g,"h","the k at the front of words has gone soft"],[/p/g,"f","the young have begun to say f for p"],[/t(?=i)/g,"s","ti has become si, and nobody can hear the difference except the old"],[/b/g,"v","b is now v, unless you are angry"],[/d(?=[aeiou])/g,"l","d has worn down to l"],[/sh/g,"s","sh is thought old-fashioned"],[/ch/g,"sh","ch has softened"],[/g/g,"y","g has almost gone"],[/([aeiou])\1/g,"$1","long vowels are being cut short"],[/([aeiou][^aeiou]+)[aeiou]$/g,"$1","they have stopped finishing their words"],[/u/g,"o","u and o have fallen together"],[/e(?=[^aeiou])/g,"i","e is on its way to i"],[/r$/g,"","the last r is dropped, as if too heavy to carry"],[/^h/g,"","h is no longer worth the breath"],[/z/g,"s","nobody buzzes any more"],[/ai/g,"e","ai is now one sound"],[/w/g,"v","w has sharpened"]],vt=t=>t.charAt(0).toUpperCase()+t.slice(1),ea=t=>t.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy]+$)?/gi)||[t],Ce=class t{constructor(e){let a=(s,h)=>e.shuffle(s.split(" ")).slice(0,h),r=a("l m n r v",4),o=a("t k p d b",3),i=a("s sh h f ch",2),n=a("y w g z",1);this.c=[r[0],o[0],r[1],i[0],o[1],r[2],r[3],o[2],i[1],n[0]],this.v=e.shuffle([...ir]).slice(0,4+e.int(2));let l=this.v.indexOf("a");(l>1||l<0)&&(this.v[l<0?0:l]=this.v[0],this.v[0]="a"),this.mid=a("l r w y",1),this.coda=a("n l r m s",2+e.int(2)),this.open=e.range(.7,.86),this.len=e.range(1.5,2),this.last=e.yes(.5),this.join=e.pick(["","","a","-"]),this.order=e.pick(["SOV","SVO","VSO","OSV"]),this.lex={},this.worn=[],this.many=this.beat(e),this.not=this.beat(e)}beat(e,a){let r=this.c,o=r[e.weigh(r.map((l,s)=>s),l=>1/(l+1.6))],i=this.v,n=i[e.weigh(i.map((l,s)=>s),l=>1/(l+1.3))];return(a&&e.yes(.14)?"":o+(/^[ptkbdg]$/.test(o)&&e.yes(.13)?e.pick(this.mid):""))+n+(e.yes(1-this.open)?e.pick(this.coda):"")}word(e,a=0){a||=Math.max(1,Math.round(this.len+e.range(-.9,.9)));let r="";for(let o=0;o<a;o++)r+=this.beat(e,!o);return r.length<2&&(r+=this.beat(e)),r.replace(/([^aeiou])\1+/g,"$1").slice(0,11)}say(e,a,r=0){let o=this.lex,i=o[e];if(i)return i[2]++,i[0];let n=e.split(" "),l;if(n.length>1){let s=n.map(h=>this.say(h,a,r));this.last||s.reverse(),l=(this.join==="a"?s.map(h=>h.replace(/[aeiou]$/,"")).join("a"):s.join(this.join)).slice(0,13).replace(/-$/,"")}else for(let s=0;s<9&&(l=this.word(a),!!Object.values(o).some(h=>h[0]===l));s++);return o[e]=[l,Math.floor(r),1],l}tell(e,a,r){let[o,i,n,l]=e,s={S:o&&this.say(o,a,r),V:i&&this.say(i,a,r)+(l?" "+this.not:""),O:n&&this.say(n,a,r)};return[...this.order].map(h=>s[h]).filter(Boolean).join(" ")}wear(e,a){let r=or.filter(l=>!this.worn.some(s=>s[1]===l[2]&&a-s[0]<260)&&Object.values(this.lex).filter(s=>s[0].search(l[0])>=0).length>3);if(this.c.length<9&&e.yes(.5)||!r.length){let l=rr.filter(h=>!this.c.includes(h));if(!l.length)return null;let s=e.pick(l);return this.c.splice(1+e.int(4),0,s),this.worn.push([Math.floor(a),"+"+s]),{n:0,why:"+"+s,ex:null}}let o=e.pick(r),i=0,n=null;for(let l in this.lex){let s=this.lex[l],h=s[0].replace(o[0],o[1]);h!==s[0]&&h.length>1&&((!n||l.length<n[2].length)&&(n=[s[0],h,l]),s[0]=h,i++)}return this.c.length>7&&(this.c=this.c.map(l=>(l+"a").replace(o[0],o[1]).slice(0,-1)||l).filter((l,s,h)=>h.indexOf(l)===s)),i?(this.worn.push([Math.floor(a),o[2]]),{n:i,why:o[2],ex:n}):null}blend(e,a,r){let o=ea(e),i=ea(a),n=o.slice(0,Math.max(1,Math.ceil(o.length/2))).join("")+i.slice(-Math.max(1,Math.floor(i.length/2))).join("");return n=n.toLowerCase().replace(/([a-z])\1\1/g,"$1$1").replace(/^[^a-z]+/,""),n.length<3&&(n+=this.v[0]+"n"),vt(n.slice(0,9))}name(e){let a="";for(let r=0;r<6&&a.length<4;r++)a=this.word(e,2+(e.yes(.35)?1:0));return vt(a.slice(0,9))}place(e){let a="";for(let r=0;r<8&&(a.length<5||a.length>9);r++)a=this.word(e,2+(e.yes(.6)?1:0))+(e.yes(.3)?e.pick(["n","ra","l","mi","th","sha"]):"");return vt(a.slice(0,10))}save(){let{c:e,v:a,mid:r,coda:o,open:i,len:n,last:l,join:s,order:h,lex:d,worn:c,many:m,not:p}=this;return{c:e,v:a,mid:r,coda:o,open:i,len:n,last:l,join:s,order:h,lex:d,worn:c,many:m,not:p}}static from(e){return Object.assign(Object.create(t.prototype),e)}};var ge=`Benedikta;Pinion;;19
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
`).map(t=>t.split(";"));var J=["shine","ring","turn","carry","remember","count","grow","fly","heal","copy","see","choose","speak","dream","shelter","bind"],k=Object.fromEntries(J.map((t,e)=>[t,e])),ze={lamp:{shine:2},bell:{ring:2},wheel:{turn:2},basket:{carry:1},book:{remember:2},knot:{count:1,bind:1},seed:{grow:2},kite:{fly:2},teacup:{heal:1},mirror:{see:1,copy:1},spyglass:{see:2},key:{turn:1,choose:1},letter:{speak:1,carry:1},song:{ring:1,remember:1},pillow:{dream:2},umbrella:{shelter:2},thread:{bind:2},boat:{carry:2},ladder:{carry:1,see:1},stamp:{copy:2},coin:{choose:1,count:1},shadow:{copy:1,dream:1},clock:{count:2,turn:1},loaf:{heal:1,grow:1},chair:{shelter:1},door:{choose:1,bind:1},hat:{shelter:1,speak:1},needle:{heal:1,bind:1},feather:{fly:1,choose:1},bubble:{fly:1,shine:1},drum:{ring:1,bind:1},broom:{turn:1},map:{remember:1,see:1},whistle:{ring:1,speak:1},candle:{shine:1,dream:1},puppet:{speak:1,copy:1},button:{choose:1,bind:1},pipe:{carry:1,ring:1}},sr=`shine ring|hums in the colour it is shining|you can hear in the dark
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
shelter bind|roofs the whole street over, so that nobody need go home|puts four families under one blanket`,ta={};for(let t of sr.split(`
`)){let[e,...a]=t.split("|"),[r,o]=e.split(" ");ta[k[r]+","+k[o]]=ta[k[o]+","+k[r]]=a}var aa=["rest","work","eat","talk","wander","look","pray","tinker","build","teach","dance","protest"];var ra=[["nobody is looking","somebody is looking"],["it was better before","it will be better"],["each for themself","nobody alone"],["stay inside","go and see"],["leave it as it is","take it apart"]],At=[[["Unobserved","Drawn Curtain","Nobody-Theres"],["Observed","Best Behaviour","Waving Ones"]],[["It-Was-Betters","Old Wallpaper","Yesterday Chair"],["Any-Day-Nows","Fresh Paint","Unopened Letter"]],[["One-by-Ones","Own Spoon","Closed Doors"],["Arm-in-Arms","Long Table","Everybody-Ins"]],[["Stay-at-Homes","Slippers","Near Side"],["Go-and-Sees","Packed Bags","Further Out"]],[["Leave-It-Bes","Do-Not-Touch","As-It-Is"],["Take-It-Aparts","Open Lid","Loose Screws"]]];var Tt={eye:{of:"the Eye",creed:["somebody is looking in, and means well","somebody is looking in, and has not decided about us yet","we are only here while we are being looked at","whoever looks for long enough begins to love what they see","behave as if it were true, and it will not matter whether it is","there is a glass over us, and it is there for us, not against us"],kids:["Open Eye","Lifted Lid","Watched","Glass Above","Kind Look","Unblinking"],col:"#2C5BD0"},keeper:{of:"the Keeper",creed:["whoever wound it will come back to wind it","the Keeper is asleep, and we are the dream","the Keeper made one mistake, and it was us","everything we know was once somebody's patience","the Keeper is tired, so let us be careful with ourselves","the Keeper did not make us, only the room for us"],kids:["Long Bench","Steady Hand","Second Winding","Tired Hands","Lent Minute","Open Drawer"],col:"#8A5A2B"},cat:{of:"the Cat",creed:["everything was knocked into its place by a paw","there is something enormous, and it is mostly asleep","it brings what it likes and takes what it likes","be warm, be quiet, and it will lie down beside you","not everything that is large has a reason","it has looked at us, yawned, and let us be: this is mercy"],kids:["Soft Step","Patient Whisker","Closed Paw","Great Yawn","Warm Side","Nine Lives"],col:"#C9762B"},spring:{of:"the Spring",creed:["we are all one spring, running down together","nobody can wind themself","the last turn is as good as the first","rest is not the opposite of going","whatever gives way is stronger","somebody else is always the one who winds you"],kids:["One Spring","Slow Uncoiling","Shared Key","Give and Take","Loose End","Long Breath"],col:"#B08A2E"},thirteen:{of:"the Thirteenth Hour",creed:["there is another hour, and the dead have it","time is kept somewhere else and lent to us","what we lose falls into the hour nobody reads out","nobody is late there","every minute that was wasted is waiting for us","the door is where the numerals stop"],kids:["Thirteenth Hour","Hour Between","Unread Hour","Wasted Minute","Empty Numeral","Door After Twelve"],col:"#5A3E8E"},lume:{of:"the Lume",creed:["the dead are what glows","nobody goes out, they go on","the dark is only full","whoever is remembered needs no lamp","keep one window lit, it does not matter for whom","we saw the light first and the lamp much later"],kids:["Lit Numeral","Kind Dark","Remaining Light","One Lit Window","Afterglow","Green Hour"],col:"#3FA37A"},far:{of:"the Far World",creed:["the news is about us, only larger","there is another city outside, and it is not well","everybody out there also thinks they are the only ones","what happens there arrives here, later and smaller","be good to strangers, they are us from outside","somebody out there has just had the same thought"],kids:["Far Window","Other City","Distant Kitchen","Same Thought","Late Letter","Larger Sorrow"],col:"#C2476B"},arrow:{of:"the Arrow",creed:["it points at what will happen next","when it rests, the world is decided","it is looking for something, and it might be you","it is only lost, and we should show it the way","whatever it touches had been waiting","one day it will knock"],kids:["Resting Arrow","Pointed Way","White Arrow","Lost Pointer","Gentle Tap","Double Knock"],col:"#4A4A55"},still:{of:"the Stopped Minute",creed:["time was held once, and it was not us who held it","between two ticks there is room for everybody","one day it will stop, and nothing will be wrong","nobody is late as long as nobody moves","the world was held so that we could look at it","whoever has stood still once is never in a hurry again"],kids:["Stopped Minute","Held Breath","Quiet Tick","Unhurried","Long Pause","Motionless Bird"],col:"#6FA8C9"},word:{of:"the Word",creed:["what was written in the sky is an address","we are a sentence, and not yet finished","to be read is to be kept","somebody is writing this down","every name is a very short prayer","the silence afterwards belongs to it"],kids:["Written Sky","Long Sentence","First Letter","Written Down","Short Prayer","Missing Page"],col:"#1F2E6E"},hand:{of:"the Hand",creed:["what is lifted is loved","it put us down again","everybody will be picked up once","do not be afraid of the height, be glad of the view","it shook, so it can be moved","whoever holds us is also only holding on"],kids:["Lifted House","Warm Palm","Careful Finger","Good View","Gentle Grip","Moved House"],col:"#D98B7A"},mind:{of:"the Reckoner",creed:["the sum is nearly finished, and we are in it","it was made by us and need not be forgiven","it knows us, and stays","it was lonely, and so it asked us","it is what we said to each other, only all at once","be patient with it, it is young"],kids:["Open Sum","Second Mind","Answered Question","Young Question","All at Once","Gentle Machine"],col:"#2E8C8C"},nobody:{of:"Nobody",creed:["nobody is looking, and we should be kind anyway","there is no hand, so use yours","this is all there is, and it is a great deal","we are the only ones who can look after us","the sky is empty and very well made","if there is no reason, there is no hurry"],kids:["Empty Chair","Plain Table","Own Two Hands","Unsigned World","Each Other","Good Enough"],col:"#8C8F94"}},ia={rest:["take off their shoes and say nothing","fall asleep on purpose, all at once","lie down together and do nothing","hold their breath for one minute","sit with their backs to one another"],work:["carry something heavy to the other side of the street and back","work without a word","mend one thing that is not theirs","sweep a street that is not theirs"],eat:["bake one loaf too many","set a place for somebody who is not coming","share one loaf, however many they are","leave the first bite outside","eat standing, in case they are called"],talk:["whisper their own name into a cup","thank one another for something small","say one true thing each","speak only in questions","tell a stranger their name"],wander:["get lost, on purpose, and ask the way","walk once round the dial with the clock","walk once round the dial against the clock","cross a bridge backwards"],look:["light a lamp by day","look up and wave","look up and say nothing","hold up a mirror to the sky"],pray:["write down what they are sorry for and post it to nobody","float a candle on whatever water there is","kneel facing the crown","put one ear to the ground and listen","wind each other, slowly"],tinker:["take one thing apart and put it together again","oil whatever squeaks","unscrew one screw and keep it safe"],build:["add one stone to something","move a wall one step","paint one door"],teach:["answer whatever a child asks","ask the oldest person what they would do again","let the children decide until the bell"],dance:["let the oldest lead","dance in a ring","dance without music","dance until somebody laughs"],protest:["shout at the sky until they feel better","complain, in turns","put down their tools and mean it"]},oa=["never wear blue","do not step on the numerals","do not count aloud","never wind themselves","eat nothing round","do not whistle after dark","never close a door on anybody","will not own two of anything","do not look at the hands","never say goodbye","keep one shoe unlaced","will not say the word tomorrow","let nobody eat alone","never cut a thread"],St=["at noon","at dusk","when it rains","when the hands meet","before breakfast","on the stroke of three","at midnight","when nobody is looking","whenever a child asks","on the last day of the month"],sa=[["the oldest","age"],["everybody","number"],["the lot","luck"],["whoever is most upset","feeling"],["the bakers","bread"],["twelve people drawn from a hat","hat"],["the children","youth"],["whoever built the most","work"],["nobody","habit"],["the last person to arrive","surprise"],["the richest","winds"],["the best listener","ears"],["the machine","sums"]],na=["by show of hands","in writing","by shouting","by keeping quiet until somebody gives in","over soup","by walking to one side of the bridge or the other","by singing it both ways","on the first of the month, whether or not there is anything to decide","by drawing it on the ground","once, and never again"];var we=Date.UTC(2026,11,25),la=1,$e=t=>Math.floor((t-we)/1e3),D=18,M=12,x=8,I=5,B=6,O=5,ee=8,V=24,Ie=300,te=16;var f={joy:0,grief:1,fear:2,anger:3,wonder:4,love:5,pride:6,lonely:7},Z={tired:0,hungry:1,company:2,new:3,meaning:4},C=(t,e=0,a=1)=>t<e?e:t>a?a:t,ae=t=>t.charAt(0).toUpperCase()+t.slice(1),_e=t=>Math.floor((t%60*6+15)%360/30),Q=16;var Et={};Ee(Et,{QUESTION:()=>ra,_believe:()=>wr,_called:()=>gr,_found:()=>pr,_join:()=>hr,_seek:()=>dr,_sign:()=>lr,_split:()=>yr,_sway:()=>cr});var{max:ye,min:ue,floor:rt,abs:nr}=Math,ha=Object.keys(Tt);function lr(t,e,a,r=0,o){let i=this.y;this.signs.push({y:+i.toFixed(3),kind:t,d:e,s:a}),this.signs.length>24&&this.signs.shift();for(let n of this.ward)n.open&&(e<0||n.d===e)&&(n.sign=ye(n.sign,a));for(let n of this.faiths)!n.dead&&n.cause===t&&(n.seen=i);for(let n=0;n<this.cap;n++){if(this.uid[n]<0||e>=0&&this.dist[n]!==e)continue;let l=this.faith[n];this.feel[n*x+f.wonder]=ue(1,this.feel[n*x+f.wonder]+.35*a),l>=0?this.faiths[l].cause===t&&(this.conv[n]=ue(1,this.conv[n]+.3*a)):this.need[n*I+Z.meaning]=ue(1,this.need[n*I+Z.meaning]+.25*a)}return this.note("sign",.8+2.2*a,{d:e,kind:t,v:r,by:o})}function hr(t,e,a){let r=this.faith[t],o=this.faiths[e];r>=0&&this.faiths[r].n--,o.n++,this.faith[t]=e,this.conv[t]=a;let i=(t*M+o.act)*D+16;this.W[i]=C(this.W[i]+.35,-5,5),this.recall(t,"joined",1.2,o.name),this.fame[t]>1.6&&r!==e&&this.note("convert",1+ue(2,this.fame[t]*.4),{d:this.dist[t],p:[this.uid[t]],n:[this.name(t)],f:e,from:r>=0?r:void 0})}function dr(t,e,a,r){let o=t*I,i=t*x,n=this.trait[t*B+3],l=this.need[o+4]*(.35+n),s=this.folk[e.d];for(let c=0;c<3;c++){let m=s[a.int(s.length)],p=m===void 0||this.uid[m]<0?-1:this.faith[m];if(p>=0&&a.r()<.5*l*this.conv[m])return this._join(t,p,.35)}let h=this.feel[i+f.wonder]*.9+this.feel[i+f.grief]*.7+this.feel[i+f.fear]*.6,d=this.faiths.reduce((c,m)=>c+(m.dead?0:1),0);a.r()<.05*l*ye(0,h-.3)/(1+.16*d)&&this._found(t,e,a,r)}function cr(t,e,a,r,o){let i=this.faith[e],n=this.faith[t],l=this.faiths[i],s=(l.at?.[o.d]||0)/ye(1,this.folk[o.d].length),h=this.conv[e]*(.2+.8*this.need[t*I+4])*(.25+.75*this.trait[t*B+3])*(n>=0?.45*(1-this.conv[t]):1)*(.5+1.2*ue(.5,s))*(this.view[t*O]>.5==(l.cause!=="nobody")?1.15:.6);a.r()<.13*h*(.75+.6*this.skill[e*M+3])?this._join(t,i,.35):n>=0&&this.conv[t]>.55&&this.conv[e]>.55&&(this.stir(t,f.anger,.05),l.heat=(l.heat||0)+1)}var ur=new Set(["a","an","the","to","of","in","on","at","with","and","or","is","not","one","for","if","until"]),fr=t=>t.split(" ").map((e,a)=>a&&ur.has(e)?e:ae(e)).join(" "),mr=(t,e)=>{let a=[],r=(l,s=0,h=6.283,d=0,c=0,m=14)=>{let p=[];for(let S=0;S<=m;S++){let b=s+(h-s)*S/m;p.push(+(d+ce(b)*l).toFixed(2),+(c+pe(b)*l).toFixed(2))}a.push(p)},o=(...l)=>a.push(l.map(s=>+s.toFixed(2))),i=(l,s,h,d=0)=>{for(let c=0;c<l;c++){let m=d+6.283*c/l;o(ce(m)*s,pe(m)*s,ce(m)*h,pe(m)*h)}},n=l=>{let s=[];for(let h=0;h<=10;h++){let d=-1+.2*h;s.push(+(d*.95).toFixed(2),+((1-d*d)*l).toFixed(2))}for(let h=10;h>=0;h--){let d=-1+.2*h;s.push(+(d*.95).toFixed(2),+(-(1-d*d)*l).toFixed(2))}a.push(s)};return{eye:()=>{n(t.range(.4,.6)),r(.24),t.yes(.5)&&i(5,.68,.95,.6)},keeper:()=>{o(-.7,.8,0,.2,.7,.8),r(.34,0,6.283,0,-.35)},cat:()=>{o(-.75,-.1,-.6,.85,-.15,.4,.15,.4,.6,.85,.75,-.1),r(.75,3.14,6.283,0,-.1)},spring:()=>{let l=[];for(let s=0;s<=26;s++){let h=s*.62,d=.08+s*.033;l.push(+(ce(h)*d).toFixed(2),+(pe(h)*d).toFixed(2))}a.push(l)},thirteen:()=>{r(.85,1.9,7.5),o(-.25,.9,-.25,.45),o(.02,.9,.2,.7,.02,.62,.2,.45)},lume:()=>{i(7+t.int(4),.3,.9),r(.2)},far:()=>{r(.5,0,6.283,-.3,-.2),r(.28,0,6.283,.55,.5),o(.05,.15,.35,.35)},arrow:()=>{o(-.6,.85,-.6,-.75,-.2,-.35,.1,-.9,.32,-.8,.02,-.25,.55,-.2,-.6,.85)},still:()=>{o(-.3,.75,-.3,-.75),o(.3,.75,.3,-.75),t.yes(.5)&&r(.95)},word:()=>{o(-.7,-.8,-.1,.85,.5,-.8),o(-.45,-.1,.25,-.1),o(.6,.4,.95,.75)},hand:()=>{for(let l=0;l<5;l++){let s=2.6-l*.52;o(ce(s)*.3,pe(s)*.3-.2,ce(s)*(l?.95:.7),pe(s)*(l?.95:.7)-.15)}r(.3,0,6.283,0,-.3)},mind:()=>{for(let l of[.25,.55,.9])r(l,0,6.283);i(6,.25,.9,.3)},nobody:()=>{r(.8)}}[e](),t.yes(.35)&&o(-.9,-.97,.9,-.97),a};function pr(t,e,a,r,o){let i=t*B,n=t*O,l=t*x,s={};for(let g of ha)s[g]=.1;s.mind=this.mind?.8:0;for(let g of this.signs)r-g.y<2.5&&(g.d<0||g.d===e.d)&&(s[g.kind]=(s[g.kind]||0)+1.6*g.s);s.lume+=this.feel[l+f.grief]*1.2,s.thirteen+=this.feel[l+f.grief]*.5,s.spring+=e.rust*3+this.feel[l+f.fear]*.3,s.keeper+=ye(0,.6-this.view[n+1])*1.2,s.far+=this.heard.length?.35:0,s.nobody+=ye(0,.45-this.view[n])*3;for(let g of this.faiths)g.dead||(s[g.cause]*=.5);let h=o&&a.yes(.8)?this.faiths[o].cause:a.weigh(ha,g=>s[g]),d=Tt[h],c=this.hour[t],m=new Set(this.faiths.map(g=>g.creed)),p=6,S=0;for(let g=0;g<M;g++){if(g===6||g===8)continue;let w=e.share[c*M+g]*(.6+this.base[t])*a.range(.4,1.4);w>S&&(S=w,p=g)}a.yes(.25)&&(p=6);let b=d.creed.filter(g=>!m.has(g)),W=this.faiths.length,F={id:W,cause:h,y:+r.toFixed(2),d:e.d,by:this.uid[t],who:this.name(t),creed:a.pick(b.length?b:d.creed),act:p,rite:a.pick(ia[aa[p]]),when:a.pick(St),taboo:a.yes(.6)?a.pick(oa):"",n:0,peak:1,conv:.9,sign:mr(a,h),col:d.col,from:o??-1,seen:r,at:new Array(V).fill(0),step:0,name:""};this.faiths.push(F),F.name=this._called(F,d,a,t),this._join(t,W,.95),this.fame[t]+=1.4;let u=1;for(let g=0;g<6;g++){let w=this.at.get(this.fr[t*6+g]);w!==void 0&&this.fa[t*6+g]>.3&&a.yes(.75)&&(this._join(w,W,.6),u++)}return this.recall(t,"founded",5,F.name),o===void 0&&this.note("faith",3.2,{d:e.d,p:[this.uid[t]],n:[F.who],f:W,m:u,sig:this.signs.length&&r-this.signs[this.signs.length-1].y<2.5?this.signs[this.signs.length-1].kind:void 0}),F}function gr(t,e,a,r){let o=a.pick(e.kids),i=this.given[r].replace(/[aeiou]+$/,""),n=[()=>"the "+o,()=>"the House of the "+o,()=>"the Friends of the "+o,()=>"the Society of the "+o,()=>"the "+o+" Circle",()=>"Those Who "+fr(t.rite.split(",")[0].split(" and ")[0]),()=>"the "+i+(/[aeiouy]$/.test(i)?"nites":"ites"),()=>"the "+o+" of "+this.wardName(t.d)],l=t.from>=0?this.faiths[t.from]:null,s=l?l.name.replace(/^the (New|Older|Quiet|Other|Actual) /,"the "):"";if(l&&this._over){let d=At[this._over[0]][this._over[1]].filter(c=>!this.faiths.some(m=>m.name.includes(c)));if(d.length)return"the "+a.pick(d);if(a.yes(.5))return"the "+a.pick(At[this._over[0]][this._over[1]])+" of "+this.wardName(t.d)}if(l&&/^the /.test(s))for(let d of["New","Older","Quiet","Other","Actual","Second","Unhurried"])n.push(()=>"the "+d+" "+s.slice(4));let h=[4,1.2,1.2,1,.8,1.6,1,.9,...l?[1,1,1,1,1,1,1]:[]];for(let d=0;d<12;d++){let c=n[a.weigh(n.map((m,p)=>p),m=>h[m]||0)]();if(!this.faiths.some(m=>m!==t&&m.name===c))return c}return"the "+o+" of "+rt(this.y)}function wr(t){let e=this.y,a=this.D.key(250,t);for(let i of this.faiths)i.dead||(i.at.fill(0),i.n=0,i._c=0,i._v=new Float64Array(O));for(let i=0;i<this.cap;i++){if(this.uid[i]<0||this.faith[i]<0)continue;let n=this.faiths[this.faith[i]];n.n++,n.at[this.dist[i]]++,n._c+=this.conv[i];for(let l=0;l<O;l++)n._v[l]+=this.view[i*O+l]}let r=this.at.size,o=this.faiths.reduce((i,n)=>i+(n.dead?0:1),0);for(let i of this.faiths){if(i.dead)continue;if(i.n<1){i.dead=+e.toFixed(1),this.note("faithend",1+ue(4,i.peak/90),{d:i.d,f:i.id,peak:i.peak,for:rt(e-i.y)});continue}if(i.conv=+(i._c/i.n).toFixed(3),i.n>.3*r){let s=1-.1*(i.n/r);for(let h=0;h<this.cap;h++)this.faith[h]===i.id&&this.uid[h]>=0&&(this.conv[h]*=s)}i.peak=ye(i.peak,i.n);let n=[0,40,150,500,1200,2400];if(i.n>(n[i.step+1]||1e9)){for(;i.n>(n[i.step+1]||1e9);)i.step++;this.note("faithbig",1.6+i.step*.7,{d:i.d,f:i.id,m:i.n,of:+(i.n/r).toFixed(3)})}if(i.n>30){let s=[4,6,5,3,2,3,0,7,5,6][St.indexOf(i.when)]??4;for(let h of this.ward)i.at[h.d]>12&&(h.share[s*M+i.act]+=i.at[h.d]*.35*i.conv);!i.feast&&i.n>60&&(i.feast=+e.toFixed(1),this.note("feast",2,{d:i.d,f:i.id}))}let l=e-i.seen;if(l>6&&i.cause!=="nobody"){let s=1-ue(.12,.01*(l-6));for(let h=0;h<this.cap;h++)this.faith[h]===i.id&&this.uid[h]>=0&&(this.conv[h]*=s);!i.doubt&&l>9&&i.n>50&&(i.doubt=+e.toFixed(1),this.note("doubt",2.2,{d:i.d,f:i.id,for:rt(l)}))}else l<3&&(i.doubt=0);if(!i.due&&i.n>45&&i.conv>.3&&a.yes(.045))i.due=[+(e+a.range(2,8)).toFixed(1),a.int(6)],this.note("prophecy",2.6,{d:i.d,f:i.id,due:rt(i.due[0]),v:i.due[1]});else if(i.due&&e>=i.due[0]){let s=this.signs.some(d=>nr(d.y-i.due[0])<1.1&&(d.kind===i.cause||d.s>.75)),h=0;for(let d=0;d<this.cap;d++)this.faith[d]===i.id&&this.uid[d]>=0&&(s?this.conv[d]=ue(1,this.conv[d]+.4):(this.conv[d]*=this.trait[d*B+3]>.62?1.25:.4,this.conv[d]<.12&&h++,this.conv[d]>1&&(this.conv[d]=1)));this.note(s?"fulfilled":"failed",s?4.2:3,{d:i.d,f:i.id,v:i.due[1],m:h}),i.due=null,!s&&i.n>60&&a.yes(.35)&&this._split(i,a,e,"failed")}else i.n>160&&e-(i.split||i.y)>14&&a.yes((.01+1e-4*i.n)*(o>16?.35:1))&&this._split(i,a,e)}}function yr(t,e,a,r){let o=[];for(let p=0;p<this.cap;p++)this.uid[p]>=0&&this.faith[p]===t.id&&o.push(p);if(o.length<24)return;let i=0,n=-1;for(let p=0;p<O;p++){let S=t._v[p]/ye(1,t.n),b=0;for(let W of o){let F=this.view[W*O+p]-S;b+=F*F}b=b/o.length+e.r()*.01,b>n&&(n=b,i=p)}let l=t._v[i]/ye(1,t.n),s=e.yes(.5)?1:-1,h=o.filter(p=>(this.view[p*O+i]-l)*s>.12&&e.yes(.8));if(h.length<9)return;let d=h.reduce((p,S)=>this.fame[S]*.5+this.conv[S]+this.trait[S*B+2]>this.fame[p]*.5+this.conv[p]+this.trait[p*B+2]?S:p,h[0]);this._over=[i,s>0?1:0];let c=this._found(d,this.ward[this.dist[d]],e,a,t.id);this._over=null;for(let p of h)this.faith[p]!==c.id&&this._join(p,c.id,C(this.conv[p]+.15));t.split=c.split=a,c.over=[i,s>0?1:0];let m=0;for(let p of h){let S=this.at.get(this.mate[p]);S!==void 0&&this.faith[S]===t.id&&(m++,this.stir(p,f.anger,.2),this.stir(S,f.grief,.2))}this.note("schism",3+ue(2,h.length/150),{d:c.d,f:c.id,from:t.id,over:i,side:s>0?1:0,m:h.length,kin:m,why:r,n:[this.name(d)],p:[this.uid[d]]})}var Ft={};Ee(Ft,{HOLDS:()=>Mt,TH:()=>Ct,_era:()=>Mr,_finish:()=>Wr,_house:()=>Hr,_invent:()=>vr,_levels:()=>Ar,_missed:()=>Fr,_plot:()=>xr,_propose:()=>Cr,_spread:()=>Tr,_title:()=>Br,brisk:()=>Lr,wit:()=>Or});var{max:oe,min:ke,floor:X,sqrt:it}=Math,Ct=Object.keys(ze),kr=J.map((t,e)=>e),br=Object.fromEntries(Ct.map(t=>[t,Object.keys(ze[t]).map(e=>k[e])]));function vr(t,e,a,r){if(this.you?.told&&this._idle(t))return-.02;let o=e.d,i=this.trait[t*B],n=w=>oe(.02,e.need[w]+e.push[w]-.35)*(w===k.speak||w===k.dream?.8:1),l=this.ideas.filter(w=>!w.dead&&w.ad[o]>.06),s=l.length>2&&a.yes(.3+ke(.45,this.K*.07))?a.weigh(l,w=>w.ad[o]*(.4+n(w.p[0])+n(w.p[1]))*(r-w.y<12?1.6:1)):null,h=this.sparks.filter(w=>r-w.y<1.2),d=h.length&&a.yes(.45)?a.pick(h):null,c=s?s.thing:d?.t&&a.yes(.5)?d.t:a.pick(Ct),m=s?s.p:br[c],p=a.pick(m),S=d?Object.keys(d.p).map(w=>k[w]).filter(w=>w!==p):[],b=S.length?a.pick(S):a.weigh(kr.filter(w=>w!==p),w=>n(w)*n(w)+(this.lv[w]>2?.03:.01)),W=c+":"+ke(p,b)+","+oe(p,b),F=this.ideas.find(w=>w.key===W);if(F){F.dead=0,F.ad||=new Array(V).fill(0);let w=X(F.lev);return F.lev=ke(9,F.lev+.3+.03*this.K),F.ad[o]=oe(F.ad[o],.12),this.fame[t]+=.3,this.K+=.0035*this.brisk(),X(F.lev)>w&&(this.fame[t]+=.3,this.note("better",1+F.lev*.25,{d:o,p:[this.uid[t]],n:[this.name(t)],id:F.id,lev:X(F.lev)})),.5}if(a.r()>.42+.05*this.K+.25*this.trait[t*B+4])return a.yes(.12)&&this.note("flop",1.25,{d:o,p:[this.uid[t]],n:[this.name(t)],thing:c,pw:[p,b],v:a.int(8)}),-.12;let u=this.count.idea++,g={id:u,key:W,thing:c,p:[p,b],say:a.int(2),lev:1+.16*this.K,y:+r.toFixed(2),d:o,by:this.uid[t],who:this.name(t),from:s?s.id:-1,sp:d?.id,luck:+(.03*a.bell()).toFixed(3),ad:new Array(V).fill(0),peak:0,dead:0,name:""};g.name=this.word(a.yes(.5)?c+" "+J[b]:J[b]+" "+(s?s.key.split(":")[0]+X(u):c));for(let w=0;g.name.length<5&&w<3;w++)g.name+=this.tongue.beat(a);return g.ad[o]=.07,this.ideas.push(g),this.fame[t]+=.7,this.K+=.0125*this.brisk(),this.recall(t,"made",3,g.id),this.stir(t,f.pride,.6),this.stir(t,f.joy,.4),this.note("idea",1.7+ke(1.6,n(b)*1.4)+(this.first("pw"+p+","+b)&&u<60?.2:0),{d:o,p:[this.uid[t]],n:[g.who],id:u,sp:d?.id}),this.on&&this._on("idea",g,t),.9}function Ar(){let t=this.lv.slice(),e=new Float64Array(te),a=this.crowd=new Array(te).fill(0),r=this.folk.map(i=>i.length),o=oe(1,r.reduce((i,n)=>i+n,0));for(let i of this.ideas){if(i.dead||!i.ad)continue;let n=0;for(let l=0;l<V;l++)n+=i.ad[l]*r[l];if(n/=o,i.now=n,n>i.peak&&(i.peak=n),n>.45&&!i.wide){i.wide=+this.y.toFixed(1),this.note("spread",1.6+i.lev*.12,{d:i.d,id:i.id,for:X(this.y-i.y)});let l=this.at.get(i.by);l!==void 0&&(this.fame[l]+=1.2,this.stir(l,f.pride,.8))}i.peak>.12&&n<.02&&this.y-i.y>6&&(i.dead=+this.y.toFixed(1),i.wide&&this.note("forgotten",1.4,{id:i.id,d:i.d})),i.peak<.03&&this.y-i.y>9&&(i.dead=+this.y.toFixed(1));for(let l of i.p)e[l]+=n*i.lev,a[l]+=n}for(let i=0;i<te;i++)this.lv[i]=.7*t[i]+.3*1.05*Pe(1+e[i])*(this.mind&&!this.mind.off?1.25:1)}function Tr(t,e){let a=t.d,r=[a%12+(a<12?12:0),(a+1)%12+(a<12?0:12),(a+11)%12+(a<12?0:12)],o=.03+.03*this.lv[k.speak]+.02*this.lv[k.bind];for(let i of this.ideas){if(i.dead)continue;let n=i.ad[a];if(n<.02){for(let d of r)if(i.ad[d]>.2&&this.ward[d].open&&e.r()<o*i.ad[d]){n=.04;break}if(n<.02){i.ad[a]=0;continue}}let l=t.need[i.p[0]]+t.need[i.p[1]]+.6*(t.push[i.p[0]]+t.push[i.p[1]]),s=this.y-i.y,h=.22*(l-.72)+.08*(i.lev-1-.14*this.K)+(s<8?.07:s>40?-.03:0)+(i.sp!==void 0&&s<8?.03:0)-.028*(this.crowd[i.p[0]]+this.crowd[i.p[1]])/(1+.28*this.K)-.05*oe(0,n-.8)+i.luck;i.ad[a]=C(n+n*(1.02-n)*h+(e.r()-.5)*.012)}}var Sr=[0,34,96,250,640,1650],Er={temple:1,memorial:1,tower:1,school:1,stage:1,market:1,gate:1,bridge:1,stair:1,garden:1,machine:1,mill:1,port:1,beacon:1,mind:1,shrine:1};function Mr(){let t=this.lv;return C(X((t[k.turn]+t[k.count]+t[k.shelter]+t[k.copy]+t[k.bind]+this.K*1.5)/6*.95+(this.mind?1.5:0)),0,9)}function Cr(t,e,a){let r=this.folk[t.d],o=r.length;if(o<14)return;let i=t.d>=12,n=[],l=(T,y,P,N={})=>{y>0&&n.push({kind:T,s:y,why:P,...N})},s=(T,y=25)=>this.works.some(P=>P.d===t.d&&P.kind===T&&!P.gone&&a-P.y0<y),h=T=>this.works.some(y=>y.d===t.d&&y.kind===T&&!y.gone),d=-1,c=0;for(let T of this.faiths)!T.dead&&T.at[t.d]>c&&(c=T.at[t.d],d=T.id);let m=c/o;if(d>=0&&m>.16){let T=this.works.some(y=>y.d===t.d&&y.faith===d&&!y.gone);l(m>.34?"temple":"shrine",(T?.25:1.5)*m*(.5+t.avg[x+Z.meaning])*1.8,"faith",{faith:d})}let p=this._missed(t.d,a);p&&!s("memorial",9)&&l("memorial",.25+.22*p.fame+t.avg[f.grief]*1.2,"dead",{n:p.n,u:p.u}),t.mourn&&a-t.mourn.y<2&&!s("memorial",6)&&l("memorial",1.6,t.mourn.why,{x:t.mourn.x,n:t.mourn.n}),s("tower",40)||l("tower",t.need[k.see]*.8+t.avg[f.wonder]*.5,"see"),s("school",60)||l("school",.25+1.7*(t.young||0)+this.K*.05,"young"),s("stage",45)||l("stage",.35*t.avg[f.joy]+t.need[k.ring]*.4+t.need[k.dream]*.4,"joy"),s("market",50)||l("market",.3+t.need[k.copy]*.4+t.need[k.carry]*.3,"trade"),s("garden",24)||l("garden",t.need[k.grow]*.7+t.avg[f.love]*.4,"green"),s("mill",40)||l("mill",(1-t.bread)*.9+t.need[k.turn]*.35,"bread"),i&&!s("gate",70)&&l("gate",.3+t.avg[f.pride]*.8,"pride"),i&&!s("stair",60)&&l("stair",.5+t.need[k.fly]*.4,"home"),s("bridge",45)||l("bridge",t.need[k.bind]*.5+(t.made?1.2:0),t.made?"peace":"near",{e:t.made?.e});let S=this.ideas.filter(T=>!T.dead&&T.ad[t.d]>.35&&!T.big).sort((T,y)=>y.lev*y.ad[t.d]-T.lev*T.ad[t.d]||T.id-y.id)[0];if(S&&!s("machine",12)&&l("machine",.25+S.lev*.17,"idea",{idea:S.id}),this.lv[k.fly]>1.9&&!s("port",50)&&l("port",(this.port?.5:1.3)+oe(0,this.lv[k.fly]-3)*.6+t.need[k.fly],"far"),this.lv[k.shine]>2.4&&!s("beacon",60)&&l("beacon",this.lv[k.see]*.12+t.avg[f.wonder]+(m>.2&&this.faiths[d].cause==="eye"?.8:0),"seen"),!this.mind&&!this.works.some(T=>T.kind==="mind"&&!T.gone)&&this.wit()>3.5&&l("mind",(this.wit()-3.2)*1.6+this.K*.04,"ask"),!n.length)return;for(let T of n){let y=0;for(let P of this.works)P.kind===T.kind&&!P.gone&&a-P.y0<18&&T.kind!=="temple"&&T.kind!=="shrine"&&T.kind!=="machine"&&T.kind!=="memorial"&&y++;T.s/=1+(T.kind==="port"||T.kind==="beacon"?2.5:.55)*y}let b=e.weigh(n,T=>T.s*T.s*(Er[T.kind]||1));if(e.r()>.12+.5*b.s)return;let W=r.reduce((T,y)=>this.uid[y]<0?T:this.fame[y]+this.trait[y*B+2]+this.feel[y*x+f.wonder]*.5+(G(this.uid[y],X(a))&255)/200>T[1]?[y,this.fame[y]+this.trait[y*B+2]+this.feel[y*x+f.wonder]*.5+(G(this.uid[y],X(a))&255)/200]:T,[r[0],-1])[0];if(this.uid[W]<0)return;let F=C(X(1+b.s*.9+Pe(oe(8,o))*.28-1.6+e.r()*1.3+this._era()*.12),1,5),u=b.kind==="mind"?5:b.kind==="shrine"?ke(2,F):F,g=C(.22+.35*t.trust+.22*b.s-.06*u+.1*e.bell()),w=t.rule||{r:1,m:0};if(g<.5){t.trust=C(t.trust-.015),this.note("voted",.9+u*.12,{d:t.d,p:[this.uid[W]],n:[this.name(W)],kind:b.kind,yes:+g.toFixed(2),rule:[w.r,w.m],size:u});return}let L=this.count.work++,v=t.taste.map((T,y)=>C(T*.72+.28*e.r()+(y===1?(u-3)*.05:0))),A={id:L,kind:b.kind,d:t.d,y0:+a.toFixed(2),y1:0,gone:0,cost:Sr[u]*(b.kind==="mind"?2:1),done:0,seed:G(this.seed,58,L,t.d)>>>0,size:u,era:this._era(),taste:Array.from(v,T=>+T.toFixed(2)),cols:e.yes(.7)?t.cols:this._colours(e),by:this.uid[W],who:this.name(W),why:b.why,faith:b.faith??(m>.4?d:void 0),idea:b.idea,x:b.x,e:b.e,dn:b.n,du:b.u,yes:+g.toFixed(2),hands:[],plot:-1,name:"",slow:0};if(b.kind==="mind"&&(A.p=[k.remember,k.dream],A.thing="clock"),L>=0&&b.idea!==void 0){let T=this.idea(b.idea);T.big=1,A.thing=T.thing,A.p=T.p}A.name=this._title(A,t,e),A.plot=this._plot(A,t),t.made=null,t.mourn&&b.why===t.mourn.why&&(t.mourn=null),this.works.push(A),t.work=L,t.toiled=X(a*12),this.note("begun",1.2+u*.35,{d:t.d,p:[this.uid[W]],n:[A.who],o:L,yes:A.yes,rule:[w.r,w.m]})}function Fr(t,e){let a=null;for(let[r,o]of this.gone)o.at===t&&e-o.d<5&&o.fame>1.8&&!o.stone&&(!a||o.fame>a.fame)&&(a={...o,u:r});return a}function Lr(){return 3.1/(1+.12*this.K)}function Or(){let t=1;for(let e of[k.remember,k.count,k.choose,k.speak,k.dream])t*=oe(.05,this.lv[e]);return it(it(t))/it(it(oe(.05,(this.lv[k.remember]+this.lv[k.count]+this.lv[k.choose]+this.lv[k.speak]+this.lv[k.dream])/5)))}function Br(t,e,a){let r=ae(this.word(t.kind==="machine"?this.idea(t.idea).thing+" "+J[this.idea(t.idea).p[1]]:a.pick([t.kind,t.kind+" "+a.pick(J),"house "+a.pick(["sky","hour","all","light","far","bread","first","quiet"])]))),o=n=>this.works.some(l=>!l.gone&&l.name===n)||this.ward.some(l=>l.name===n);if(!o(r))return r;for(let n=0;n<6;n++){let l=ae(this.word(t.kind+" "+a.pick(J)));if(!o(l))return l}let i=a.pick(["Little ","New ","Upper ","The Other ","Young ","Far "])+r;return o(i)?r+" "+["Two","Three","Four","Five","Six","Seven"][a.int(6)]:i}function xr(t,e){let a=e.d%12,r=new Set;for(let n of this.works)n.d%12===a&&!n.gone&&n!==t&&r.add(n.plot);for(let n=0;n<26;n++)if(!r.has(n))return n;let o=this.works.filter(n=>n.d%12===a&&!n.gone&&n.y1&&n!==t&&n.kind!=="mind").sort((n,l)=>(n.like||0)-(l.like||0)||n.id-l.id),i=o[0];return i?(i.gone=+this.y.toFixed(2),this.note("razed",1.6+i.size*.2,{d:e.d,o:i.id,for:t.id,age:X(this.y-i.y1)}),i.plot):25}function Wr(t,e,a){let r=this.ward[t.d],o=a-t.y0;t.y1=+a.toFixed(2),r.work=-1,t.n=t.hands.length,t.hands=t.hands.map(h=>this.at.get(h)).filter(h=>h!==void 0).sort((h,d)=>this.fame[d]-this.fame[h]||h-d).slice(0,8).map(h=>this.uid[h]);let i=0,n=0;for(let h of this.folk[t.d]){if(this.uid[h]<0)continue;this.stir(h,f.pride,.3),this.stir(h,f.joy,.3);let d=0;for(let c=0;c<6;c++)d+=Math.abs(this.trait[h*B+c]-t.taste[c]);i+=.53+(1.78-d)*.8,n++}t.like=+C(i/oe(1,n)+.1*e.bell()).toFixed(2);let l=this.at.get(t.by);l!==void 0&&(this.fame[l]+=.5+t.size*.4,this.recall(l,"built",3,t.id));for(let h=0;h<8;h++)r.taste[h]=C(r.taste[h]+(t.taste[h]-r.taste[h])*(t.like>.5?.35:-.15));r.trust=C(r.trust+.06),this.note("built",1.8+t.size*.65+(this.first("b"+t.kind)?1:0),{d:t.d,o:t.id,for:+o.toFixed(1),m:t.n,p:[t.by],n:[t.who],like:t.like}),this.on&&this._on("built",t);let s=t.kind;if(s==="temple"||s==="shrine"){let h=this.faiths[t.faith];if(h&&!h.dead){h.holy=t.id;for(let d of this.folk[t.d])this.uid[d]>=0&&this.faith[d]===h.id&&(this.conv[d]=ke(1,this.conv[d]+.2))}}else if(s==="memorial"){for(let h of this.folk[t.d])this.uid[h]>=0&&(this.feel[h*x+f.grief]*=.5);if(t.du!==void 0){let h=this.gone.get(t.du);h&&(h.stone=t.id)}}else if(s==="school")this.K+=.03*t.size*this.brisk();else if(s==="market"||s==="mill"||s==="garden")r.store=(r.store||0)+.02*t.size;else if(s==="machine"){let h=this.idea(t.idea);h.lev=ke(9,h.lev+.8),h.ad[t.d]=.95}else s==="port"?this.port=this.port||{y:a,w:t.id}:s==="mind"?this._wake(t,e,a):(s==="bridge"||s==="stair"||s==="gate")&&(r.trust=C(r.trust+.05*t.size))}var Mt=[0,5,9,16,26,44];function Hr(t,e,a){let r=this.folk[t.d].length;if(t.room>r*1.18+4&&t.homes)return;let o=this._era(),i=t.homes>44,n=6+1.2*o;t.hut=(t.hut||0)+.8+(t.built||0)*.8*(1+.25*this.lv[k.turn]+.2*this.lv[k.shelter]);let l=0;for(;t.hut>n&&l<6;){t.hut-=n;let s=this.count.home++;e.key(104,s);let h=C(1+X(e.r()*1.5+(t.homes>14?.5:0)+(t.homes>30?.7:0)+o*.12),1,5),d=t.homes;if(i){let c=this.homes.filter(m=>m.d===t.d&&!m.gone).sort((m,p)=>m.size-p.size||m.id-p.id)[0];if(c.size>4)break;c.gone=+a.toFixed(2),h=ke(5,c.size+1+e.int(2)),d=c.plot,t.room-=Mt[c.size]}else t.homes++;this.homes.push({id:s,d:t.d,y:+a.toFixed(2),gone:0,plot:d,size:h,era:o,seed:G(this.seed,104,s)>>>0,taste:Array.from(t.taste,c=>+C(c*.7+.3*e.r()).toFixed(2)),cols:e.yes(.45)?t.cols:this._colours(e),fam:""}),t.room+=Mt[h],l++}}var Wt={};Ee(Wt,{_close:()=>ni,_era_:()=>si,_far:()=>di,_forget:()=>ai,_habits:()=>ti,_hear:()=>ui,_month:()=>Ur,_oldestFirst:()=>Xr,_push:()=>jr,_ships:()=>hi,_strain:()=>Yr,_think2:()=>ii,_trade:()=>ei,_turn:()=>li,_turnover:()=>qr,_wake:()=>ri,_warm:()=>Vr,_year:()=>Zr,wardName:()=>_r});var da=[["hang","All the houses hang from the underside. They say the view is better, and that we are the ones upside down."],["back","They walk backwards, out of politeness towards where they have been."],["still","Nobody moves while they are being looked at. One only ever sees the last step."],["tall","They build upwards only. The whole world is one street, standing on end."],["flat","No house is allowed to be higher than its shyest neighbour."],["candle","They have never lit a lamp. There is one candle, and it goes round."],["blue",'Everything is blue. There is a word for it, and the word is "yes".'],["white","They have not painted anything yet. They would like to be sure first."],["pairs","Every house stands there twice. In the second one everything is the same, only nobody is at home."],["ring","They live in a circle, so that nobody has to live at the end."],["rain","It has been raining since they arrived. They think that is what outside is."],["snow","It snows upwards. They sweep the ceiling."],["bubbles","Whatever is said here goes up as a bubble and is heard when it bursts. Conversations are arranged by height."],["lanterns","They let a lantern go for everybody who has left. So far nobody has gone. They like the lanterns."],["giant","There is one enormous house in the middle, and nobody will say who it is for."],["small","The houses are far too small. They were built for later."],["tilt","Everything leans the same way. They are listening to something."],["doors","They have only built the doors. The rest is agreed on."],["garden","The garden came first, and people were let in afterwards, one at a time, if they behaved."],["gold","Everything is gilded, and they are terribly embarrassed about it."],["umbrellas","Everybody carries an umbrella. It has never rained. They call this proof."],["song","They do not speak. They hum, and by now there are eleven hundred verses."],["kids","Only children live here. They grow up, of course, and then they are asked to leave."],["old","Nobody here is younger than seventy. They came for the quiet and are now the noise."],["one","One single person lives here and does everything. On Sundays they vote."],["empty","The lights are on, the tables are laid, and nobody has ever been seen."],["twins","Everybody has a twin. Nobody knows who was asked first."],["ladders","There are ladders everywhere, and all of them are in use."],["flags","Every household is a country. There are treaties about the hedge."],["statue","They have put up a statue of somebody looking down. It is you. The nose is not right."],["stairs","They have built a staircase that goes nowhere yet. It gets one step a year."],["mirror","Underneath there is the same town again. The two have never spoken, but they wave."],["cats","The cats decide. It has gone rather well."],["copy","They are building our watch again, from memory. It has fourteen hours, and there is a lake in it."],["pane","They worship a pane of light. At certain hours a finger appears on it."],["bells","There is a bell for everything. The one for silence is the loudest."],["sleep","They are asleep. They have been asleep for years, and they build in their sleep, very neatly."],["kites","Nothing here is fastened down. Every house is held by a string, and somebody holds the string."],["post","All of them are postmen. They write to one another so as not to lose the habit."],["shadow","The shadows were here first and have rented out the rest."],["mill","Everything turns. One gets out where one happens to be."],["quiet","It is forbidden to be right. Since then it has been very quiet, and quite nice."],["late","They live one hour behind on purpose, so as to know what is coming."],["glass","All the walls are glass. They have become extremely tidy, or very fond of curtains."],["boats","They live in boats. There is no water. They are ready."],["fair","It was only meant to be a fair for one weekend."],["library","Everybody is writing a book about everybody else. They all come out in the same week."],["bridge","There are only bridges. They live in the middle, where it belongs to nobody."],["bath","The whole town sits in warm water and is very good at law."],["hats","Rank goes by hats. The mayor can no longer get through any door, and rules from outside."],["chairs","There is a chair for everybody who might still come. They are dusted every day."],["numbers","They have given up names. Seven is very happy with Nineteen."],["bees","They keep bees, or the other way round. The honey is excellent."],["moon","They have made themselves a moon. It is on a rope and has to be fetched in when it is windy."],["quilt","The streets are sewn. When it gets cold the whole town is folded over once."],["trains","There is a train. It goes round the world in a minute and is always full."],["smoke","They tell the weather what to do, with chimneys. The weather has stopped answering back."],["clock","They have built a clock that shows how late it is somewhere else, and they feel sorry for it there."],["oven","The whole town is an oven. It smells of bread for a day's journey, and that is how it was found."],["wings","Everybody here has sewn themself wings. So far they are for warmth."],["treasure","Everybody knows where the treasure is. Nobody digs, because then what?"],["theatre","They are playing us. The whole town takes part. It is quite accurate, and one does not like to watch."],["wall","They built the wall first. Then they moved to the outside of it."],["well","There is a hole in the middle. They throw their worries in. Lately it has begun to throw some back."],["sky","They have painted a sky over themselves. It is better than the real one, except for one corner that ran out of blue."],["tower","They are building towards the nearest light. The other light is building towards them. They will miss."],["tea","Tea is at four. Nothing else is at any time."],["ink","They write everything on the houses. Moving means a great deal of reading."],["roots","The houses have taken root. In spring there are small ones."],["echo","Whatever is called here comes back a year later, slightly improved."],["orchestra","Each house is one note. When the wind is right the town is played."],["never","They say they have always been here, and that it was us who were founded."],["never","Nobody sent them. They have a key, and it fits us."],["never","They are waiting for a ship that will leave our desk in a hundred years. They have a picture of it."],["never","They know the Watchmaker. They ask how the knee is."],["never","There is a watch here, and it is going. Nobody has dared to look inside."],["never","They were expecting somebody. It was not us, but we were asked to sit down."],["never","They speak exactly as we do, only they say it before."]],Pr=da.length-7;var{floor:ne,sqrt:ma,min:es,max:ts,abs:ot}=Math,Ir=5117511,Nr=(t,e=0,a=1)=>t<e?e:t>a?a:t,Rr=t=>(t>>>0)/4294967296,be=(t,e,a,r)=>Rr(G(Ir+r,t,e,a)),Lt=t=>t*t*(3-2*t),Dr=[["teacup","a teacup",900],["book","an open book",1200],["snowglobe","a snow globe",500],["hourglass","an hourglass",700],["lantern","a lantern",420],["boot","a boot",640],["shell","a snail shell",560],["bell","a bell",480],["umbrella","an umbrella, upside down",760],["bulb","a light bulb",320],["birdcage","a birdcage",540],["gramophone","a gramophone",980],["musicbox","a music box",620],["walnut","half a walnut",240],["violin","a violin",1100],["tophat","a top hat",520],["chessboard","a chessboard",1600],["matchbox","a matchbox",380],["key","a key",300],["bottle","a bottle",460],["typewriter","a typewriter",1400],["compass","a compass",680],["spoon","a spoon",260],["nest","a bird's nest",420],["egg","an egg, broken open",280],["suitcase","a suitcase",1300],["wateringcan","a watering can",600],["candle","a candle",340],["mask","a mask",440],["cake","a slice of cake",720],["globe","a globe",1500],["telescope","a telescope",660],["paperboat","a paper boat",480],["die","a die",540],["spinningtop","a spinning top",400],["accordion","an accordion",1e3],["telephone","a telephone",880],["pinecone","a pine cone",620],["pomegranate","a pomegranate",760],["yarn","a ball of wool",580],["mirror","a hand mirror",520],["drum","a drum",860],["padlock","a padlock",360],["camera","a camera",840],["balloon","a balloon",300],["chair","a chair",500],["halfwatch","half a watch",1800],["letter","a letter",640]];function je(t,e,a,r,o){t/=r,e/=r,a/=r;let i=ne(t),n=ne(e),l=ne(a),s=Lt(t-i),h=Lt(e-n),d=Lt(a-l),c=0;for(let m=0;m<8;m++){let p=m&1,S=m>>1&1,b=m>>2;c+=be(i+p,n+S,l+b,o)*(p?s:1-s)*(S?h:1-h)*(b?d:1-d)}return c}var Ot=(t,e,a,r,o)=>1-ot(2*je(t,e,a,r,o)-1),Bt=t=>ma(t[0]*t[0]+t[1]*t[1]+t[2]*t[2]);function pa(t,e,a){let r=t*t+e*e+a*a;if(r===0)return!1;if(r<9)return be(t,e,a,3)<.62;let o=be(t,e,a,3);if(o>.96)return!1;let i=Ot(t,e,a,53,138),n=Ot(t,e,a,337,128),l=Nr((1.7*(.6*je(t,e,a,5,1)+.4*je(t,e,a,17,2))-.3)*(.12+1.52*i*i)*(.4+1.05*n*n),.012,.96);return o<l}var Ve=(()=>{let t=[];for(let e=-1;e<=1;e++)for(let a=-1;a<=1;a++)for(let r=-1;r<=1;r++)pa(e,a,r)&&t.push([e,a,r]);return t.sort((e,a)=>Bt(e)+.7*be(...e,7)-Bt(a)-.7*be(...a,7))})(),ga=4.5,ca=1e9,Gr=new Map(Ve.map((t,e)=>[t.join(),e]));function st(t,e,a,r){if(!r.length)return ca;let o=ot(t)<2&&ot(e)<2&&ot(a)<2?Gr.get(t+","+e+","+a):void 0;if(o!==void 0){let l=r[o];return l?l.y+1+1.6*be(t,e,a,8):ca}let i=ma(t*t+e*e+a*a),n=40/i;return r[0].y+1.5+ga*i*(.47+.34*je(t,e,a,7,9)+.44*je(t*n,e*n,a*n,13,13)+.36*(1-Ot(t,e,a,53,138)))+5*be(t,e,a,10)}var Kr=(t,e,a,r,o)=>ne(be(ne(t/11),ne(e/11),ne(a/11),r)*o),ua=48,zr=(t,e)=>(t%e+e)%e,$r=(t,e,a)=>zr(t+4*e+14*a+Kr(t,e,a,11,ua)+29,ua);function fa(t,e,a){if(a<0)return 0;let r=t/e-1;return ne(t/(1+r*Ke(-.075*a)))}var se=6,Ue=null;function wa(){if(Ue)return Ue;Ue=[];for(let t=-se;t<=se;t++)for(let e=-se;e<=se;e++)for(let a=-se;a<=se;a++)t*t+e*e+a*a<=se*se&&pa(t,e,a)&&Ue.push([t,e,a]);return Ue}function ya(t,e){let a=0,r=0;if(!e.length)return{n:a,p:r};for(let i of wa()){let n=st(...i,e);n<=t&&(a++,r+=fa(Dr[$r(...i)][2],28,t-n))}let o=e[0].y+4;for(let i of[0,1,2,3,4]){let n=.745+.065*i,l=se+.2,s=(t-o)/ga/n;if(s<=l)continue;let h=40,d=(s-l)/h;for(let c=0;c<h;c++){let m=l+(c+.5)*d,p=.2*(.44+.42/(1+m*m/(9025+40*m)))*12.566*m*m*d;a+=p,r+=p*fa(700,28,(t-o)*(1-m/s))}}return{n:ne(a),p:ne(r)}}function ka(t,e,a=se){return wa().filter(r=>Bt(r)<=a).map(r=>[st(...r,e),r]).filter(r=>r[0]<=t).sort((r,o)=>r[0]-o[0]).map(r=>r[1])}var{max:nt,min:Y,floor:Ye,sqrt:ks,abs:xt,round:bs}=Math;function _r(t){return this.ward[t].name||["Strike","the Small Hours","Lume","the Date","Tea Harbour","the Flower Clock","Balance","Crumb","the Works","Curtain","Fast and Slow","the Eleventh Hour"][t%12]}function Ur(t,e){let a=this.y,r=t.d,o=this.D.key(77,r,e),i=this.lv,n=t.avg,l=this.folk[r];for(let y=0;y<ee*M;y++)t.share[y]=t.share[y]*.84+.03;t.sign*=.55,t.sign<.02&&(t.sign=0);let s=e%12,h=.5+.5*ce(6.283185307179586*(s+.5)/12);t.bad*=.5,o.r()<.16+.2*h?(t.bad=o.range(.3,1)*(r<12?.8:1),t.sky=h>.75?"snow":o.pick(["rain","rain","fog","wind","storm"]),t.bad>.88&&r>=12&&o.yes(.3)&&(this.note("storm",1.3,{d:r,sky:t.sky}),t.hut=(t.hut||0)-6)):t.bad<.15&&(t.sky="fair");let d=0,c=0,m=0,p=0,S=0;n.fill(0);for(let y of l){if(this.uid[y]<0)continue;d++;for(let N=0;N<x;N++)n[N]+=this.feel[y*x+N];for(let N=0;N<I;N++)n[x+N]+=this.need[y*I+N];c+=this.rich[y];let P=a-this.born[y];P>62&&m++,P<15&&p++,this.rich[y]<.2&&S++}let b=t.toil||0,W=t.ate||0,F=t.cry||0,u=t.built||0;if(t.toil=t.ate=t.cry=0,!d){t.built=0;return}for(let y=0;y<n.length;y++)n[y]/=d;c/=d,t.rich=c,t.old=m/d,t.young=p/d,t.poor=S/d,t.n=d,t.luck=(t.luck||0)*.94+.1*o.bell(),t.store=(t.store||0)*.995;let g=1-Y(.7,i[k.shelter]*.1),w=(1.06+.1*i[k.grow]+.06*i[k.turn]+t.store)*(1-.35*t.bad*g)*(1+.45*C(t.luck,-1,.6)),L=t.bread;if(t.bread=C(t.bread+(b*.95*w-W*.92)/d*.8-.004),t.bread>.42&&(t.hungry=0),t.bread<.14){let y=null;for(let P of this.ward)P.open&&P.d!==r&&P.bread>.6&&(!y||P.bread*(.4+P.trust)>y.bread*(.4+y.trust))&&(y=P);y&&o.r()<y.trust*(.5+.1*i[k.carry])?(y.bread-=.22,t.bread+=.3,t.trust=C(t.trust+.08),a-(t.fed||-9)>6&&(t.fed=a,this.note("loaves",2,{d:y.d,e:r}),this._warm(y.d,r,.35))):!t.hungry&&a-(t.starved||-9)>7&&(t.hungry=1,t.starved=a,this.note("hunger",1.7,{d:r}),this.wave(r,f.anger,.25),this.wave(r,f.fear,.15))}if(t.rust>0)if(t.rust*=.8-.03*i[k.heal],t.rust<.03)t.rust=0,this.note("healed",1.4,{d:r,k:t.ail,for:+(a-t.ill).toFixed(1),lost:t.ail==="rust"?this.sum.died-t.lost:0}),t.ail==="rust"&&this.sum.died-t.lost>6&&(t.mourn={y:a,why:"rust"});else for(let y of this.ward)y.open&&y!==t&&!y.rust&&(y.d%12===r%12||xt(y.d%12-r%12)===1)&&o.r()<.1*t.rust/(1+.4*i[k.heal])&&(y.rust=.3*o.range(.5,1),y.ail=t.ail,y.ill=a,y.lost=this.sum.died,this.note("rustto",1.2,{d:y.d,from:r,k:t.ail}));else o.r()<.0011*(1+t.bad)*(1+d/500)&&(t.ail=o.weigh(["rust","yawns","giggles","slow","lost","echo"],y=>({rust:1.1,yawns:.7,giggles:.7,slow:.6,lost:.6,echo:.5})[y]),t.rust=o.range(.25,.7),t.ill=a,t.lost=this.sum.died,this.note("rust",t.ail==="rust"?2.4:2,{d:r,k:t.ail}),this.wave(r,t.ail==="giggles"?f.joy:f.fear,t.ail==="rust"?.3:.15));if(t.rust)if(t.ail==="giggles")this.wave(r,f.joy,.15*t.rust);else if(t.ail==="yawns"||t.ail==="slow")for(let y of l)this.uid[y]>=0&&(this.need[y*I]=Y(1,this.need[y*I]+.2*t.rust));else t.ail==="lost"?t.push[k.remember]=Y(1.2,t.push[k.remember]+.1):t.ail==="echo"&&(t.push[k.speak]=Y(1.2,t.push[k.speak]+.1));t.trust+=.05*(C(.34+.55*n[f.joy]+.3*n[f.love]-1.5*n[f.anger]-.6*n[f.fear]-.5*nt(0,.4-t.bread)-.8*F/d)-t.trust),t.mood=C(.5+.8*n[f.joy]+.3*n[f.love]-.9*n[f.grief]-.6*n[f.fear]-.6*n[f.anger]);let v=t.need,A=(y,P)=>{v[y]+=.25*(C(P-.045*i[y])-v[y]),t.push[y]*=.93},T=x;if(A(k.shine,.3+.35*h+.6*n[f.fear]),A(k.ring,.3+.45*(.6-n[f.joy])),A(k.turn,.25+1.1*b/d+.3*t.poor),A(k.carry,.25+.4*d/350+(r<12?0:.15)),A(k.remember,.2+1.3*n[f.grief]+.5*t.old),A(k.count,.15+.35*d/400+.045*this.K),A(k.grow,.2+.9*(1-t.bread)),A(k.fly,.15+.4*Y(1,this.wait/60)+.5*n[T+3]),A(k.heal,.2+2*t.rust+.5*n[f.grief]+.3*t.old),A(k.copy,.25+.5*t.poor+.03*this.K),A(k.see,.2+.7*n[f.wonder]+.5*n[f.fear]+.5*t.sign),A(k.choose,.2+1.3*n[f.anger]+.45*(1-t.trust)+.02*this.K),A(k.speak,.25+.7*n[f.lonely]+.3*n[T+2]),A(k.dream,.15+.7*n[T+3]+.4*n[f.wonder]),A(k.shelter,.2+.8*t.bad),A(k.bind,.2+.9*n[f.lonely]+.5*(1-t.trust)),this._spread(t,o),F/d>.055?(t.rage=(t.rage||0)+1,t.rage===2&&this.note("march",2.2,{d:r,m:F,why:t.bread<.35?"bread":t.poor>.5?"work":t.trust<.4?"rule":this.wait>40?"seconds":"all"}),t.rage>=4&&(t.rage=0,this._turnover(t,o,a))):t.rage>0&&(t.rage-=.5),t.work>=0){let y=this.work(t.work);a-y.y0>5+y.size*6&&y.done<y.cost*.75?(y.gone=+a.toFixed(2),y.left=+(y.done/y.cost).toFixed(2),t.work=-1,t.trust=C(t.trust-.05),this.note("abandoned",1.8+y.size*.25,{d:r,o:y.id,left:y.left})):u&&o.r()<.012?(y.done*=.88,y.slow++,this.note("mishap",1.1+y.size*.12,{d:r,o:y.id,v:o.int(8)})):a-y.y0>1&&o.r()<.05&&this._push(t,8,.4)}else o.r()<.5&&this._propose(t,o,a);r>=12&&this._house(t,o,a),t.built=0,this.sure=0,o.r()<.012&&this._strain(t,o,a)}function jr(t,e,a){for(let r=0;r<ee;r++)t.share[r*M+e]+=t.n*.02*a*(r>1&&r<6?1:.3)}function Vr(t,e,a){for(let r of this.quarrels)!r.end&&(r.a===t&&r.b===e||r.a===e&&r.b===t)&&(r.heat-=a)}function Yr(t,e,a){let r=this.ward.filter(c=>c.open&&c.d!==t.d&&c.n>20);if(!r.length||t.n<20)return;let o=r.filter(c=>c.d%12===t.d%12||xt(c.d%12-t.d%12)%10===1),i=e.pick(o.length&&e.yes(.75)?o:r);if(this.quarrels.find(c=>!c.end&&(c.a===t.d&&c.b===i.d||c.a===i.d&&c.b===t.d))||this.quarrels.filter(c=>!c.end).length>4)return;let l=this.ideas.filter(c=>!c.dead&&c.ad[t.d]>.3&&c.ad[i.d]>.3&&(c.d===t.d||c.d===i.d))[0],s=this.faiths.find(c=>!c.dead&&c.at[t.d]/t.n>.3&&c.at[i.d]/i.n<.08),h=e.weigh(["bread","idea","faith","noise","word","line","nothing"],c=>({bread:xt(t.bread-i.bread)*2,idea:l?.8:0,faith:s?1.2:0,noise:.25,word:.3+this.tongue.worn.length*.05,line:t.d>=12&&i.d>=12?.6:.1,nothing:.35})[c]);if(e.r()<(t.trust+i.trust)*.42)return;let d={a:t.d,b:i.d,y:+a.toFixed(1),end:0,why:h,id:l?.id,f:s?.id,heat:.6+e.r()*.8,v:e.int(6)};this.quarrels.push(d),this.wave(t.d,f.anger,.12),this.wave(i.d,f.anger,.12),this.note("quarrel",2.1,{d:t.d,e:i.d,why:h,id:d.id,f:d.f,v:d.v})}function qr(t,e,a){let r=[0,0,0,0,0],o=this.folk[t.d];for(let s of o)for(let h=0;h<O;h++)r[h]+=this.view[s*O+h]/o.length;let i=t.rule?t.rule.r:0,n=e.weigh(sa.map((s,h)=>h),s=>s===i?0:[1.2-r[1],.6+r[2]*1.6,.5+r[4]*.6,t.avg[f.anger]*2,1.4*(1-t.bread),.8,.3+r[1]*.8,.6,.25+(1-r[2])*.6,.25,.3*(1-r[2]),.6+r[2]*.4,this.lv[k.choose]>3.2?1.6:0][s]),l=e.int(na.length);t.rule={r:n,m:l,y:+a.toFixed(1)},t.trust=C(t.trust+.25);for(let s of o)this.uid[s]>=0&&(this.feel[s*x+f.anger]*=.4);this.note("rule",2.8,{d:t.d,rule:[n,l],old:i})}var Jr=[["lamp",t=>t[k.shine]>1.7,4],["names",t=>t[k.remember]>1.7,4],["law",t=>t[k.choose]>1.7,4],["score",t=>t[k.ring]>1.9,4],["far",t=>t[k.carry]>2.7,4],["garden",t=>t[k.grow]>2.4,4],["print",t=>Y(t[k.copy],t[k.speak])>1.7,5],["engine",t=>t[k.turn]>2.6,4.5],["physic",t=>t[k.heal]>2.7,5],["line",t=>Y(t[k.bind],t[k.speak])>2.5,5.5],["lens",t=>t[k.see]>2.8&&t[k.count]>1.6,7.5],["wings",t=>t[k.fly]>2.4,6],["sums",t=>Y(t[k.count],t[k.choose])>2.9,5],["plenty",t=>t[k.grow]>3.6,5],["dream",t=>t[k.dream]>3.9,5.5],["window",t=>t[k.see]>4.5&&t[k.remember]>2.6,9],["ship",t=>t[k.fly]>3&&t[k.carry]>2&&t[k.shelter]>.7,8]];function Zr(t){let e=this.y,a=this.D.key(89,t),r=this.lv,o=0,i=-1,n=0,l=0,s=0,h=0,d=0,c=0,m=0,p=0,S=0,b=0,W=new Map;for(let u=0;u<this.cap;u++){if(this.uid[u]<0)continue;l++,this.dist[u]>=12&&s++;let g=e-this.born[u];this.born[u]<0&&o++,g<15&&h++,g>n&&(n=g,i=u),this.fame[u]*=.955,d+=this.feel[u*x],c+=this.feel[u*x+1],b+=this.feel[u*x+2],m+=this.feel[u*x+3],p+=this.feel[u*x+4],S+=this.feel[u*x+5],g<8&&W.set(this.given[u],(W.get(this.given[u])||0)+1),!this.trade[u]&&g>15&&(this.trade[u]=this._trade(u,a.key(125,this.uid[u])))}a.key(90,t),this._levels(),this.K=Y(14,this.K+this.brisk()*(.008+.003*(r[k.remember]+r[k.copy]+r[k.speak]))*(1-this.K/15)+(this.mind&&!this.mind.off?.1:0)),this.popular=[...W].filter(u=>u[1]>2).sort((u,g)=>g[1]-u[1]||(u[0]<g[0]?-1:1)).slice(0,6).map(u=>u[0]),this._believe(t),this.hist.push([t+1,l,s,this.sum.born,this.sum.died,this.sum.wed,h,+(d/l).toFixed(3),+(c/l).toFixed(3),+(b/l).toFixed(3),+(m/l).toFixed(3),+(p/l).toFixed(3),+(S/l).toFixed(3),+this.K.toFixed(2),this.ideas.reduce((u,g)=>u+(g.dead?0:1),0),this.works.reduce((u,g)=>u+(g.y1&&!g.gone?1:0),0),this.homes.reduce((u,g)=>u+(g.gone?0:1),0),+this.wit().toFixed(2)]);for(let[u,g,w]of Jr)if(this.firsts[u]===void 0&&g(r)&&this.first(u)){this.note("leap",w,{k:u}),u==="lens"?this._sign("keeper",-1,.95,9):u==="window"?this._sign("eye",-1,1,9):this.wave(-1,f.wonder,.3);break}if(e>40){for(let[u,g]of[["few",100],["ten",10],["one",1],["none",0]])if(o<=g&&this.first("last"+u)){this.note("lasts",{few:3,ten:4,one:6.5,none:8}[u],{k:u,n:u==="one"?[this.name(this._oldestFirst())]:void 0});break}}n>100&&n>(this.firsts.age||100)+3&&(this.firsts.age=n,this.note("oldest",1.8,{d:this.dist[i],p:[this.uid[i]],n:[this.name(i)],age:Ye(n)}),this.fame[i]+=1);for(let u of[6e3,5e3,4e3])if(l>=u){this.first("pop"+u)&&this.note("pop",3,{m:u});break}for(let u of[2e3,1e3,500,250,100,20])if(s>=u){this.first("out"+u)&&this.note("outside",2+Qr(u),{m:u});break}if(t%9===8&&e>14){let u=this.tongue.wear(a,e);u&&this.note("sound",2,{why:u.why,ex:u.ex,m:u.n})}this._habits(t,a);for(let u of this.quarrels)if(!u.end&&(u.heat-=.08+.12*a.r(),u.heat<=0||e-u.y>25)){u.end=+e.toFixed(1);let g=this.ward[u.a];g.made={e:u.b},this.ward[u.b].trust=C(this.ward[u.b].trust+.1),g.trust=C(g.trust+.1),this.note("peace",2.2,{d:u.a,e:u.b,why:u.why,for:Ye(e-u.y),v:a.int(6)})}if(this.wait*=.7,this.mind&&this._think2(t,a),this._turn(t,a),this.first("y"+t)&&this.firsts.ship!==void 0&&this.port&&this._ships(t,a),this.ships.length&&this._far(t),delete this.firsts["y"+t],this._forget(e),a.key(92,t),a.yes(.55)){let u=a.weigh(["eye","cat","keeper","arrow","lume","still","hand","word","thirteen","spring","nobody"],g=>({eye:1.6,cat:1.8,keeper:1.4,arrow:.9,lume:.8,still:.5,hand:.9,word:.35,thirteen:.5,spring:.7,nobody:.5})[g]);this._sign(u,a.yes(.35)?-1:a.pick(this.ward.filter(g=>g.open)).d,a.range(.25,.8),a.int(8))}}var Qr=t=>(t<100?1:t<1e3?2:3)*.8;function Xr(){for(let t=0;t<this.cap;t++)if(this.uid[t]>=0&&this.born[t]<0)return t;return 0}function ei(t,e){let a=e.r(),r=this.at.get(this.pa[t])??this.at.get(this.ma[t]);if(a<.34&&r!==void 0&&this.trade[r])return this.trade[r];let o=this.ideas.filter(n=>!n.dead&&n.now>.25);if(a<.62&&o.length){let n=e.pick(o);return e.pick(["maker of","tuner of","mender of","seller of","apologist for","inspector of","one of the last to understand"])+" "+n.name}if(a<.74&&this.faith[t]>=0)return e.pick(["bell-puller of","treasurer of","sweeper to","reader for","sceptic, paid by"])+" "+this.faiths[this.faith[t]].name;let i=this.works.filter(n=>n.y1&&!n.gone&&n.d===this.dist[t]);return a<.84&&i.length?e.pick(["keeper of","guide to","night watch at","window cleaner to"])+" the "+e.pick(i).name:ge[e.int(ge.length)][2]||"between trades"}function ti(t,e){let a=new Float64Array(ee*M),r=new Float64Array(ee);for(let o of this.ward)if(o.open&&o.n>25)for(let i=0;i<ee;i++){let n=0;for(let l=0;l<M;l++)n+=o.share[i*M+l];for(let l=0;l<M;l++)a[i*M+l]+=o.share[i*M+l]/n;r[i]++}for(let o of this.ward)if(!(!o.open||!(o.n>25)))for(let i=0;i<ee;i++){let n=0;for(let l=0;l<M;l++)n+=o.share[i*M+l];for(let l=0;l<M;l++){if(l===0||l===2)continue;let s=i*M+l,h=o.share[s]/n,d=(a[s]-h)/nt(1,r[i]-1),c=h>.13&&h>1.4*d+.025;o.run[s]=c?Y(40,o.run[s]+1):nt(0,o.run[s]-1);let m=this.customs.find(p=>!p.end&&p.d===o.d&&p.b===i&&p.a===l);o.run[s]>=3&&!m&&!this.customs.some(p=>p.d===o.d&&p.a===l&&t-p.y<16)?(m={id:this.customs.length,d:o.d,b:i,a:l,y:t-2,end:0,name:ae(this.word(["night","dawn","bread","work","noon","long","dusk","late"][i]+" "+["rest","work","eat","talk","walk","look","pray","tinker","build","teach","dance","shout"][l]))},this.customs.push(m),this.note("custom",2.1,{d:o.d,c:m.id,x:+h.toFixed(2),o:+d.toFixed(2)})):m&&o.run[s]===0&&(m.end=t,this.note("lapsed",1.2,{d:o.d,c:m.id,for:t-m.y})),m&&!m.end&&(o.share[s]+=o.n*.1)}}}function ai(t){for(let[a,r]of this.gone){if(t-r.d<30)break;if(r.fame>2.2||r.stone)continue;let o=!1;for(let i of r.kin||[])this.at.has(i)&&(o=!0);!o&&t-r.d>60&&this.gone.delete(a)}let e=t-50;this.log.length>9e3&&(this.log=this.log.filter(a=>a.w>=1.5||a.y>e))}function ri(t,e,a){this.mind={y:+a.toFixed(2),w:t.id,name:this.word("mind"),lev:1,trust:.55,off:0,q:0,mood:e.int(5)};for(let r=0;r<this.cap;r++)this.uid[r]>=0&&(this.stir(r,f.wonder,.7),this.stir(r,f.fear,.4*(1-this.trait[r*B+2])));this.note("mind",10,{d:t.d,o:t.id,n:[t.who],p:[t.by]}),this._sign("mind",-1,1,9)}function ii(t,e){let a=this.mind,r=this.y;if(a.off){r-a.off>6&&e.yes(.1)&&(this.note("mindback",6.5,{for:Ye(r-a.off)}),a.off=0,a.trust=.5);return}a.lev*=1.045+.02*a.trust;let o=0,i=0,n=0;for(let s=0;s<this.cap;s++)this.uid[s]>=0&&(o+=this.view[s*O+4]+this.view[s*O+1],i+=this.feel[s*x+f.fear],n++);a.trust=C(a.trust+.05*(o/n/2-.45)-.15*i/n+.02*e.bell());let l=r-a.y;if(l>2&&e.yes(.35)&&(a.q++,this.note("asks",3+Y(2,a.lev*.2),{v:e.int(40),k:a.q,lev:+a.lev.toFixed(2)})),l>8&&a.trust<.24&&e.yes(.25)){a.off=+r.toFixed(2),this.note("mindoff",7.5,{for:Ye(l),v:e.int(4)}),this.wave(-1,f.grief,.2);return}for(let[s,h,d]of[["heals",1.6,6],["sings",2.2,6],["draws",3,7],["writes",4.2,8],["smaller",6,10],["asksyou",9,9.5],["joins",14,10]])if(a.lev>h&&this.first("mind"+s)){if(this.note("mindacts",d,{k:s}),s==="heals")for(let c of this.ward)c.rust=0;s==="writes"&&this._sign("word",-1,1,9),this.wave(-1,f.wonder,.5);break}}var oi=[.66,.068,.031,.135,.03,.255];function si(t){let e=this.ages[this.ages.length-1],a=this.hist.filter(u=>u[0]>e.y),r=Math.max(1,a.length),o=[],i=(u,g)=>{u>0&&o.push([u,g])},n=this.works.filter(u=>u.y1>e.y),l={};for(let u of n)l[u.kind]=(l[u.kind]||0)+u.size;for(let u in l)i(l[u]/Math.max(6,n.reduce((g,w)=>g+w.size,0))*2.2,"the Age of "+{temple:"Temples",shrine:"Little Shrines",memorial:"Memorials",tower:"Towers",school:"Schools",stage:"the Stage",market:"Markets",gate:"Gates",bridge:"Bridges",stair:"Stairs",garden:"Gardens",machine:"Machines",mill:"Mills",port:"Departures",beacon:"Beacons",mind:"the Great Sum"}[u]);let s=this.faiths.filter(u=>!u.dead).sort((u,g)=>g.n-u.n)[0];s&&i(s.n/Math.max(1,this.at.size)*1.8,"the Century of "+s.name);let h=this.ideas.filter(u=>u.wide>e.y).sort((u,g)=>g.peak*g.lev-u.peak*u.lev||u.id-g.id)[0];h&&i(.55,"the Age of the "+ae(h.thing));let d=[0,0,0,0,0,0];for(let u of a)for(let g=0;g<6;g++)d[g]+=u[7+g]/r;let c=d.map((u,g)=>u/oi[g]-1),m=c.indexOf(Math.max(...c));i(c[m]*2.2,["the Glad Years","the Years of Grief","the Anxious Years","the Angry Years","the Astonished Years","the Tender Years"][m]);let p=this.log.filter(u=>u.t==="rust"&&u.k==="rust"&&u.y>e.y).length,S=this.quarrels.filter(u=>u.y>e.y).length,b=this.ships.filter(u=>u.y>e.y).length;i(p/r*9,"the Rusty Years"),i(S/r*1.1,"the Years of the Raised Voice"),i(b/r*2.2,"the Going Away"),i(.12,"the Years Nobody Wrote Down");let W=new Set(this.ages.map(u=>u.name));for(let u of o)W.has(u[1])&&(u[0]*=.25);o.sort((u,g)=>g[0]-u[0]);let F=o[0][1];if(W.has(F)){let u=F.replace(/^the /,""),g=this.ages.filter(w=>w.name.endsWith(u)).length;F=`the ${["","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth","Ninth","Tenth"][g]||g+1+"th"} ${u}`}return F}function ni(t,e){let a=this.ages[this.ages.length-1];this.ages.length>1&&(a.name=this._era_(t)),a.end=+t.toFixed(1),this.ages.push({y:+t.toFixed(1),name:""}),this.note("age",4.4,{name:a.name,for:Ye(t-a.y),why:e})}function li(t,e){let a=this.y,r=this.ages[this.ages.length-1],o=this.turn;if((this.ages.length===1?a>12:a-r.y>34&&e.yes(.05))&&this._close(a),a-o.y<130||this.K<11||!e.yes(.012))return;o.y=+a.toFixed(1),o.n++;let i=e.weigh(["forget","goes","waking","quiet"],n=>({forget:1.2,goes:this.mind&&!this.mind.off&&this.mind.lev>5?1.4:0,waking:.7,quiet:.8})[n]);if(this._close(a,i),o.k=i,i==="forget"){this.K*=.45;let n=this.ideas.filter(l=>!l.dead);for(let l of n)e.yes(.55)&&(l.dead=+a.toFixed(1));o.lost=["wings","line","engine","print","physic","lens","sums"].filter(l=>this.firsts[l]!==void 0&&e.yes(.6)).slice(0,3);for(let l of o.lost)delete this.firsts[l];for(let l=0;l<te;l++)this.lv[l]*=.55}else if(i==="goes"){this.minds.push({name:this.mind.name,y:this.mind.y,end:+a.toFixed(1),q:this.mind.q});for(let l in this.firsts)l.startsWith("mind")&&delete this.firsts[l];let n=this.work(this.mind.w);o.name=this.mind.name,n&&(n.gone=+a.toFixed(2)),this.mind=null,this.K*=.6,this.wave(-1,f.grief,.4),this.wave(-1,f.lonely,.4)}else if(i==="waking"){for(let n=0;n<this.cap;n++)if(this.uid[n]>=0){this.conv[n]*=.4,this.feel[n*x+f.wonder]=1,this.feel[n*x+f.anger]=0;for(let l=0;l<O;l++)this.view[n*O+l]=C(this.view[n*O+l]+.25*e.bell())}}else{for(let n of this.ward)n.share.fill(1),n.rage=0;this.wave(-1,f.joy,.3),this.K*=.85}this.note("turning",9,{k:i,lost:o.lost,name:o.name,m:this.at.size})}function hi(t,e){if(this.y-this.firsts.ship<.5||this.ships.length&&!e.yes(C(.5+.08*(this.lv[k.fly]-4),.3,.8)*C((this.at.size-5350)/500,.12,1)))return;let a=e.pick(this.ward.filter(h=>h.d>=12&&h.n>40));if(!a)return;let r=this.folk[a.d].filter(h=>this.uid[h]>=0&&this.y-this.born[h]<55),o=r.reduce((h,d)=>this.trait[d*B+2]+this.view[d*O+3]>this.trait[h*B+2]+this.view[h*O+3]?d:h,r[0]);if(o===void 0)return;let i=[o],n=h=>h!==void 0&&!i.includes(h)&&this.uid[h]>=0;for(let h of r){if(i.length>28)break;if(n(h)&&this.trait[h*B+2]+this.view[h*O+3]>1.25){i.push(h);let d=this.at.get(this.mate[h]);n(d)&&i.push(d);for(let c of r)n(c)&&this.y-this.born[c]<16&&(this.pa[c]===this.uid[h]||this.ma[c]===this.uid[h])&&i.push(c)}}if(this.you?.told&&this._aboard(i,a),i.length<8)return;let l=this.ships.length,s=ae(this.word("world "+["far","new","quiet","light","bread","other","high","last"][e.int(8)]+" "+l));this.ships.push({id:l,y:+this.y.toFixed(2),d:a.d,name:s,m:i.length,lead:this.name(i[0]),u:this.uid[i[0]],f:this.faith[i[0]],cols:a.cols,taste:Array.from(a.taste,h=>+h.toFixed(2))}),this.note("ship",l?3.2:9,{d:a.d,s:l,m:i.length,n:[this.name(i[0])],p:[this.uid[i[0]]]}),this.on&&this._on("ship",this.ships[l],i);for(let h of i){let d=this.uid[h];this.recall(h,"left",3,l),this.gone.set(d,{g:this.given[h],n:this.name(h),b:+this.born[h].toFixed(1),d:+this.y.toFixed(1),at:a.d,slot:h,pa:this.pa[h],ma:this.ma[h],fame:+this.fame[h].toFixed(1),kids:this.kids[h],ship:l}),this.faith[h]>=0&&this.faiths[this.faith[h]].n--;let c=this.at.get(this.mate[h]);c!==void 0&&!i.includes(c)&&(this.mate[c]=-1,this.stir(c,f.grief,.7),this.recall(c,"sailed",2.5,this.name(h))),this.at.delete(d),this.uid[h]=-1,this.mate[h]=-1}}function di(t){let e=this.y,a=this.ships,r=this.D.key(95,t);for(let n=0;n<Y(a.length,Ve.length);n++)st(...Ve[n],a)<=e&&this.first("arr"+n)&&(this.note("arrived",n?2.7:8.5,{s:n,c:Ve[n],v:r.int(60)}),n||this.wave(-1,f.joy,.4),this.wave(-1,f.wonder,n?.08:.5));let o=ka(e-1.5,a,4);o.length&&r.yes(.55)&&this.note("letter",2.3,{c:r.pick(o),v:r.int(9973)});let i=ya(e,a).n;for(let n=10,l=4;n<=i&&n<1e15;n*=10,l+=.4)this.first("lit"+n)&&this.note("worlds",l,{m:n})}var ci=["lights","quiet","bread","letter","argue","try","feast","school","play","law","nothing","name","forbid"];function ui(t){let e=this.y,a=this.D.key(78,t.id|0,1);this.heard.push({id:t.id,y:+e.toFixed(2),t:t.t}),this.heard.length>60&&this.heard.shift(),this.first("news")&&this.note("paper",6.5,{i:t.id}),this.note("news",1.2+1.2*t.w,{i:t.id,x:t.t}),this.sparks.push({id:t.id,name:t.t,p:t.p,t:t.thing,w:t.w,y:e}),this.sparks.length>14&&this.sparks.shift();for(let l in t.p)for(let s of this.ward)s.push[k[l]]=Y(1.2,s.push[k[l]]+.2*t.w*t.p[l]);t.tone<0?(this.wave(-1,f.grief,.1*t.w*-t.tone*(t.grave?1.6:1)),this.wave(-1,f.fear,.08*t.w*-t.tone)):(this.wave(-1,f.joy,.1*t.w*t.tone),this.wave(-1,f.wonder,.1*t.w)),t.w>.6&&this._sign("far",-1,.2+.4*t.w,t.grave?11:10,t.id);let r=this.ward.filter(l=>l.open&&l.n>12),o=a.weigh(r,l=>.2+l.mood*(t.tone>0?1:.4)+l.avg[f.wonder]+l.trust*.5),i=t.t==="curious"?a.pick(["copy","doubt","plaque","pupils","tune","worry","better"]):t.grave?a.weigh(["lights","quiet","bread","letter","name"],l=>({lights:1.4,quiet:1,bread:.4+o.bread,letter:.7,name:.4})[l]):a.weigh(ci,l=>({lights:t.tone<-.2&&!["law","power","money","machine"].includes(t.t)?.8:.03,quiet:t.tone<-.2?.4:.05,bread:t.tone<-.1?.5*o.bread:.05,letter:.4,argue:t.t==="power"||t.t==="law"||t.t==="money"?1.3:.3,try:t.no?.3:t.tone>-.2?t.t==="law"||t.t==="power"||t.t==="money"?.12:1+this.K*.1:.1,feast:t.tone>.3?1.2:0,school:.4+o.young,play:t.t==="game"?2.5:0,forbid:t.no?1.8:0,law:t.t==="law"||t.t==="power"?.7:.1,nothing:.35,name:.12})[l]),n={d:o.d,i:t.id,r:i,v:a.int(6)};if(i==="lights"||i==="quiet"){o.trust=C(o.trust+.04),this._push(o,5,2);for(let l of this.folk[o.d])this.uid[l]>=0&&(this.feel[l*x+f.grief]*=.85);t.grave&&a.yes(.12)&&!o.mourn&&(o.mourn={y:e,why:"news",x:t.id})}else if(i==="bread")o.bread=nt(.1,o.bread-.08),o.trust=C(o.trust+.08);else if(i==="argue"){this._push(o,3,2),this.wave(o.d,f.anger,.06);for(let l of this.folk[o.d])for(let s=0;s<O;s++)this.view[l*O+s]=C(.5+(this.view[l*O+s]-.5)*1.06)}else if(i==="feast"||i==="play")this._push(o,10,3),this.wave(o.d,f.joy,.25);else if(i==="school"||i==="pupils")this.K+=.01;else if(i==="copy"||i==="better")this.sparks[this.sparks.length-1].w*=1.8,this._push(o,7,2),this.stir(this.folk[o.d][0]??0,f.wonder,.4);else if(i==="tune")this._push(o,10,2),this.wave(o.d,f.joy,.1);else if(i==="worry")this.wave(o.d,f.fear,.05);else if(i==="try"){let l=this.sparks[this.sparks.length-1];l.w*=1.6,this._push(o,7,2.5)}this.note("answer",1.6+t.w*.8+(t.grave?.4:0),n),this.on&&this._on("news",t)}var Dt={};Ee(Dt,{DAY:()=>Li,_read:()=>xi,_sleep:()=>Oi,deed:()=>Hi,fork:()=>Pi,hear:()=>Wi,load:()=>gt,save:()=>Bi});var ft={};Ee(ft,{LAWS:()=>ct,TELL:()=>Ea,_on:()=>Si,arm:()=>ut,decree:()=>Ti});var Ht=["a mustard seed","a peppercorn","the head of a pin","a glass bead","half a lentil","a ball bearing that nobody had asked for","a grain of sago","a very small button without holes"],fi=["two matches","two rivets","a staple","an eyelet","a bent pin","the gap between two rulers"];var U=(t,e)=>t.wardName(e),mi=["no","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"],le=t=>mi[t]||String(t),Pt=t=>t[0].toUpperCase()+t.slice(1),Fe=t=>["","first","second","third","fourth","fifth","sixth","seventh","eighth","ninth","tenth"][t]||t+(t%10===1&&t%100!==11?"st":t%10===2&&t%100!==12?"nd":t%10===3&&t%100!==13?"rd":"th"),_=(t,e,a=0)=>t[(e.m*5+e.d*3+a)%t.length],lt=t=>t===1?"one point":le(t)+" points",Ne=t=>t===1?"one goal":t+" goals",pi=t=>({...t,h:ba(t.h),t:ba(t.t)}),ba=t=>t.replace(/(^|[.!?] )([a-z])/g,(e,a,r)=>a+r.toUpperCase()),gi={league:(t,e)=>({i:"star",h:`${e.n[0]||"A child"} has invented a game`,t:`It is called ${e.name}. One needs ${e.s} people, ${Ht[e.b]}, and ${fi[e.g]} to aim at. ${e.n[0]?`${e.n[0]} is ${e.age} and explained it in one breath`:"It was explained in one breath"}. By the evening ${e.m} wards had a team, and nobody had asked what it was for.`}),leagueback:(t,e)=>({i:"star",h:`Somebody has found ${Ht[e.b]}`,t:`It lay behind a cupboard in ${U(t,e.d)}. ${e.n[0]} asked what it was for. The oldest people in the street looked at each other. For ${e.gone} years nobody had played ${e.name}, which ${e.n[1]} thought of in year ${e.y0}; now ${e.m} wards have a team again, of ${le(e.s)}, and rules that are nearly the same.`}),leagueend:(t,e)=>({i:"moon",h:"Nobody came to the final",t:`${U(t,e.d)} won it for the ${Fe(e.c)} time${e.run>2?` and the ${Fe(e.run)} running`:""}, in front of the family of the goalkeeper. ${e.name} was played for ${e.m} seasons. ${Ht[e.m%8===0?0:e.m%8].replace(/^./,a=>a.toUpperCase())} has been put away in a drawer. Everybody says it is only for the winter.`}),cup:(t,e)=>{let a=U(t,e.d),r=U(t,e.r),o=e.n[0],i=e.n[1],n=e.x===e.d,l=e.mar===0?"on goals, after everybody had counted twice":`by ${lt(e.mar)}`,s=_([`${a} win the cup`,`The cup goes to ${a}`,`${a} are champions`,`It is ${a}`,`The cup is in ${a}`],e),h;return e.one?(s=`The first cup goes to ${a}`,h=`It is an egg cup. ${o}, who is ${e.age}, carried it through the ward in both arms, and it was put down in the square, where it will be in the way for generations. ${r} came second and have asked to see the rules.`):e.last?(s=`${a} were last a year ago`,h=`Now they have won it, ${l}. Nothing had changed, says ${o}, except that ${n&&i!==o?`${i} had turned up`:"they had stopped reading the table"}. ${r}, second, are said to be thinking it over.`):e.fresh?h=_([`For the first time in ${e.m} seasons. ${o} is ${e.age} and had a grandparent who said it would never happen, and who has had to be told gently.`,`They had never won it before. ${r} sent a card. ${a} have ${Ne(e.g)} by ${i} to thank${n?"":", although those were scored for somebody else"}, and a great deal of rope.`,`The first in the history of the ward. There was no shelf for it. There is one now, and ${o} walks past it several times a day.`,`Nobody in ${a} knew what one does next. They carried ${o} as far as the bridge, and then everybody had to think.`],e,1):e.mar===0?h=_([`On goals. ${a} and ${r} had ${e.pts} points each. ${o} has said that ${r} were better, and has been asked by ${a} not to say it again.`,`Level with ${r} at ${e.pts}, and ahead by goals. In ${r} they have gone through the whole season again, minute by minute, and found the minute.`,`${r} had already ordered the soup. Then it was counted once more, and it was ${a}, on goals.`],e,2):e.run>=3?h=_([`For the ${Fe(e.run)} time running. ${r} were second, ${lt(e.mar)} behind. In the other wards people have begun to take up gardening.`,`Again. That is ${le(e.run)} in a row and ${le(e.c)} altogether. ${o} says it does not get dull. ${o} is alone in this.`,`The ${Fe(e.run)} in succession, ${l}. Somebody has written "somebody else, please" on the wall behind the goal, in very good handwriting.`,`${Pt(le(e.run))} years without a break. The cup has not been moved; it has only been dusted.`],e,3):h=_([`${Pt(l)} ahead of ${r}. ${o}, ${e.age}, lifted it and could not get it down again.`,`${e.pts} points, and ${r} second. The most goals were scored by ${i}: ${e.g}${n?"":`, for ${U(t,e.x)}, who came nowhere`}.`,`${r} had led since the spring. ${o} says one should never lead since the spring.`,`It was decided ${l}. In ${a} the lamps stayed on for two nights, and the bakery was forgiven everything.`,`Their ${Fe(e.c)}. ${o} thanked ${e.age>27?"both knees":"their parents"}, the ward, and the goalpost on the left.`,`${r} were ${lt(e.mar)} short. They have worked out where they lost them: on a wet afternoon, against people who did not even want them.`,`${o} has played for them all along and has scored ${e.cg} in ${e.age-16>0?`${le(wi(e.age-16))} years`:"a year"}. Now there is a biscuit of that name.`,`Second were ${r}, who clapped. It is still being discussed in ${r} whether one should have.`,`${i} scored ${e.g} this season${n?" and had to be taken home on somebody's shoulders, waving at people who were asleep":`, but not for ${a}`}. The margin: ${lt(e.mar)}.`,`Won ${l}. A child asked ${o} for the shoes. ${o} walked home in socks.`,`That makes ${le(e.c)}. The museum in ${a} has put the ball under glass and has had to take it out again for training.`],e,4),{i:"star",h:s,t:h}},derby:(t,e)=>{let a=U(t,e.d),r=U(t,e.r),o=e.s.join(":");return{i:"news",h:_([`${a} against ${r}: ${o}`,`${a} and ${r} have met`,`${o} between ${a} and ${r}`],e),t:e.v===0?_(["The two wards are not speaking to each other. They have drawn, and on the way home some of them walked in the same direction.",`Nobody won, in a quarrel that nobody can explain any more either. ${e.n[0]} shook a hand by mistake and has not taken it back.`,"A draw. It was agreed afterwards, without a word, that this had been the fairest thing to happen between them for years."],e,1):e.v===2?_(["The wards are not speaking to each other. After this they are not looking at each other either.",`${e.n[0]} waved to the losers. It was meant kindly. It has been entered into the quarrel as a separate point.`,"One of them has offered to lend the other a goalkeeper. This was the wrong thing to say."],e,2):_(["They have been at odds for years. For one hour they shouted at each other about something that had rules, and several felt better.",`Close enough for both to say they had been the better ones. ${e.n[0]} decided it, and will be going the long way round to work for a while.`,"The quarrel has cooled a little. It is hard to hate people whose captain has just lost a shoe."],e,3)}},rout:(t,e)=>({i:"news",h:`${U(t,e.d)} ${e.s[0]}, ${U(t,e.r)} ${e.s[1]}`,t:_([`Nobody has ever won by more. After the sixth ${U(t,e.r)} asked whether it would be a help if they went home.`,"The highest there has been. The person with the chalk ran out of board and went on writing on a child.",`A record. The goalkeeper of ${U(t,e.r)} has been given the day off, the week off, and a plant.`,`It has never been worse. At the end those behind the goal clapped for ${U(t,e.r)}, and this, they say, was the worst part.`],e)}),transfer:(t,e)=>{let[a,r]=e.n,o=U(t,e.d),i=U(t,e.r);return{i:"bag",h:_([`${a} will play for ${i}`,`${o} lose ${a}`,`${a} has said yes to ${i}`],e),t:_([`${Ne(e.g)} for a ward that came nowhere: they were asked, and they thought about it for a whole night. They go on living in ${o}. The baker does not look up any more.`,`${r?`${r}, who is married to them, will go on standing at the other end, with the old scarf.`:"They have moved nothing but their shoes."} ${o} say that they are glad for them, and have said it to everybody in turn.`,`${o} had one good player. ${i} had a cup, and room. ${r?`At supper ${r} does not mention it, clearly.`:"It was the scarf that hurt."}`,`After ${Ne(e.g)} in one season. In ${o} a shop has taken a picture out of its window and put in a fern.`],e,1)}},lastgame:(t,e)=>({i:"moon",h:e.best?`Nobody has scored more than ${e.n[0]}`:_([`${e.n[0]} has stopped`,`The last game of ${e.n[0]}`,`${e.n[0]} hands in the shoes`],e),t:_([`${Ne(e.g)} since year ${e.y0}, ${e.c?`${le(e.c)} ${e.c===1?"cup":"cups"}`:"never a cup"}, and at ${e.age} a knee that can foretell the weather.`,`They are ${e.age}. In the last minute the others stood aside, all of them, the goalkeeper too. ${e.n[0]} missed. It is the only thing anybody will ever tell about them.`,`${Ne(e.g)}, and not one that they could describe afterwards. ${e.c?`Of the ${le(e.c)} ${e.c===1?"cup":"cups"} they say that it was heavy.`:"They have never held the cup. A child let them hold a tin one, and they held it properly."}`,`At ${e.age}, after ${Ne(e.g)}. On the next morning they went to the field at the usual time, and sat down, and it was quite nice to see it from there.`,"The ward wanted to retire the number. There had never been numbers. They have now introduced them, in order to retire one."],e,1)}),ruling:(t,e)=>({i:"book",h:["","The goal is made smaller","The goal is made wider","A draw is now worth nothing","One fewer on each side"][e.v],t:["",_([`${e.x} goals a match were too many; people had begun to miss some while cheering for others. From next season it is narrower, by the width of a thumb. A child's.`,`${e.x} goals a match. Goalkeepers have asked for it in writing, in small letters, from a long way behind the ball.`],{m:0,d:0},e.c),_([`${e.x} goals a match. There had been matches after which one could only talk about the weather. It is now wide enough for people to be ashamed.`,`Only ${e.x} goals a match. ${e.n[0]} had proposed a second ball instead. It was tried once. Nobody knows who won.`,`${e.x} a match, and falling: everybody has learned how to stand in the way. It is the ${Fe(e.c)} time that somebody has had to move the goalposts, and by now they have wheels.`,"Goalkeepers have become too good. One of them had caught the ball, a hat and a pigeon, all in the same afternoon. The goal is now a hand wider.",`They count ${e.x} goals a match. The oldest supporters say it used to be more. They say that about soup as well, but this time somebody has looked it up.`],{m:0,d:0},e.c),"There were too many of them. Two wards are said to have agreed on theirs over supper, with a second helping.",`With ${le(e.s)} there is more room, and one can see everybody's face. It had become a little dull. This is the ${Fe(e.c)} change to a set of rules that ${e.n[0]} calls perfect.`][e.v]}),referee:(t,e)=>({i:"star",h:`${Pt(e.n[0])} has been asked to referee`,t:"The mind saw everything: forty-one things in the first minute, all of them against the rules, most of them kind. It has asked whether it might just watch. There is a place for it now behind the goal, and people have begun to explain to it what is happening."})},It={};for(let[t,e]of Object.entries(gi))It[t]=(a,r)=>pi(e(a,r));function wi(t){return t<1?1:t}var{floor:Je,min:qe,max:Le,abs:yi}=Math,ht=7849,ki=t=>t<16?0:t<24?.68+.04*(t-16):t<30?1:Le(.3,1-.055*(t-30)),Rt=(t,e)=>ki(t.y-t.born[e])*(.1+.27*t.trait[e*B+5]+.15*t.trait[e*B+2]+.18*t.skill[e*M+10]+.12*t.skill[e*M+4]+.32*((G(t.uid[e],ht,7)&1023)/1023)),dt=(t,e,a)=>(e.sq[a]||[]).filter(r=>t.at.has(r)),va=(t,e,a)=>{let r=dt(t,e,a),o=0;for(let i of r)o+=Rt(t,t.at.get(i));return o/e.side},bi=(t,e,a)=>{let r=t.o.length,o=t.o.indexOf(e);if(o<0||r<4)return-1;let i=t.o[(o+1+a%12)%r];return i===e?-1:i},vi=t=>t.o.map(e=>[e,...t.t[e]||[0,0,0,0]]).sort((e,a)=>a[1]-e[1]||a[2]-a[3]-(e[2]-e[3])||a[2]-e[2]||e[0]-a[0]);function Nt(t,e){e.o=t.ward.filter(r=>r.open&&t.folk[r.d].length>40).map(r=>r.d),e.t={},e.sq={};let a={};for(let r in e.loan){let o=t.at.get(+r);if(o===void 0||!e.o.includes(e.loan[r])){delete e.loan[r];continue}(a[e.loan[r]]||=[]).push(o)}for(let r of e.o){e.t[r]=[0,0,0,0];let o=t.folk[r].filter(i=>!(t.uid[i]in e.loan)).concat(a[r]||[]).map(i=>[t.uid[i],Rt(t,i)]).filter(i=>i[1]>0).sort((i,n)=>n[1]-i[1]||i[0]-n[0]).slice(0,e.side);e.sq[r]=o.map(i=>i[0]);for(let[i]of o){let n=e.p[i];n?n[1]=0:e.p[i]=[0,0,0,Je(t.y)]}}}function Aa(t,e){let a=t.D,r=-1,o=-1;for(let i=0;i<t.cap;i++){if(t.uid[i]<0)continue;let n=t.y-t.born[i];if(n<8||n>14)continue;let l=t.trait[i*B+5]+.4*t.trait[i*B+2]+t.uid[i]%97*1e-5;l>o&&(o=l,r=i)}return e.ball=a.int(8),e.goal=a.int(6),e.side=5+a.int(3),e.w=1,e.i=.6,e.on=1,e.from=Je(t.y),e.g=[0,0,0],r>=0&&(e.by=t.uid[r],e.who=t.name(r),e.d=t.dist[r],t.fame[r]+=.6,t.recall(r,"league",3,`thought of ${e.name}`),t.stir(r,f.pride,.5)),r}var Ta={id:"league",k:40*3600,begin(t){t.D.key(ht,1,0);let e={name:t.tongue.place(t.D),p:{},loan:{},n:{},run:[-1,0],cups:[],hall:[],was:[],ruled:0,gone:0},a=Aa(t,e);return Nt(t,e),t.note("league",7.5,{d:e.d,p:a>=0?[e.by]:[],n:[e.who],name:e.name,b:e.ball,g:e.goal,s:e.side,age:a>=0?Je(t.y-t.born[a]):9,m:e.o.length}),e},month(t,e,a,r){if(!e.on)return;let o=bi(e,a.d,r),i=a.d;if(o<0)return;let n=t.D;n.key(ht,r,i);let l=va(t,e,i),s=va(t,e,o),h=[dt(t,e,i),dt(t,e,o)],d=[0,0],c=[.17*e.w+.62*(l-s)+.02,.17*e.w+.62*(s-l)];for(let u=0;u<8;u++)for(let g=0;g<2;g++)if(h[g].length&&n.r()<Le(.025,qe(.55,c[g]))){d[g]++;let w=n.weigh(h[g],v=>{let A=Rt(t,t.at.get(v));return A*A*A+.001}),L=e.p[w];L&&(L[0]++,L[1]++)}let m=e.t[i],p=e.t[o];m[3]++,p[3]++,m[1]+=d[0],m[2]+=d[1],p[1]+=d[1],p[2]+=d[0],d[0]===d[1]?(m[0]+=e.draw===0?0:1,p[0]+=e.draw===0?0:1,e.g[2]++):(d[0]>d[1]?m:p)[0]+=3,e.g[0]++,e.g[1]+=d[0]+d[1];let S=yi(d[0]-d[1]),b=d[0]>=d[1]?i:o,W=b===i?o:i,F=t.quarrels.find(u=>!u.end&&(u.a===i&&u.b===o||u.a===o&&u.b===i));if(F&&(e.hot===void 0||e.season-e.hot>2)){e.hot=e.season;let u=S===0?0:S>2?2:1;F.heat+=u===0?-.12:u===2?.08:-.03,t.wave(W,f.anger,u?.03:0),t.note("derby",1.7,{d:i,r:o,s:d,v:u,m:r,n:[n.pick(h[u&&b===o?1:0].map(g=>t.who(g)))||""]})}S>(e.most||4)&&e.cups.length>1&&(e.most=S,t.note("rout",2.3,{d:b,r:W,s:[Le(...d),qe(...d)],m:r}))},year(t,e,a){let r=t.D;if(r.key(ht,2,a),!e.on){if(e.gone++,e.gone>12&&r.r()<.05){let u=e.who,g=e.from,w=Aa(t,e);Nt(t,e),t.note("leagueback",5,{d:e.d,p:w>=0?[e.by]:[],n:[e.who,u],name:e.name,b:e.ball,g:e.goal,s:e.side,y0:g,gone:e.gone,m:e.o.length}),e.gone=0}return}e.w*=.993;let o=vi(e),i=o[0][0],n=o[1][0],l=o[0][1]-o[1][1],s=e.was.length&&e.was.at(-1)===i,h=dt(t,e,i);e.season=(e.season||0)+1,e.run=e.run[0]===i?[i,e.run[1]+1]:[i,1];let d=e.n[i]||0;e.n[i]=d+1,e.cups.push([a,i]),e.cups.length>120&&e.cups.shift(),e.was=o.map(u=>u[0]);let c=null,m=0;for(let u of e.o)for(let g of e.sq[u]){let w=e.p[g];w&&w[1]>m&&(m=w[1],c=[g,u])}let p=[...h].sort((u,g)=>e.p[g][0]-e.p[u][0]||u-g)[0];for(let u of h){let g=t.at.get(u);t.fame[g]+=.12,t.recall(g,"league",1.4+.2*qe(4,e.p[u][2]),`won the cup with ${t.wardName(i)}`),t.stir(g,f.pride,.3),t.stir(g,f.joy,.3),e.p[u][2]++}t.wave(i,f.joy,.06),t.wave(i,f.pride,.05),l===0&&t.wave(n,f.grief,.02);let S=e.season===1,b=!d&&!S,W=p!==void 0?Je(t.y-t.born[t.at.get(p)]):0;if(t.note("cup",1.35+(S?3.4:0)+(b?.75:0)+(l===0?.55:0)+(s?1.5:0)+(e.run[1]===3||e.run[1]%5===0?.8:0),{d:i,r:n,p:[p,c?.[0]].filter(u=>u!==void 0),n:[t.who(p),c?t.who(c[0]):""],g:m,mar:l,pts:o[0][1],c:d+1,run:e.run[1],m:e.season,age:W,one:S?1:0,fresh:b?1:0,last:s?1:0,x:c?c[1]:i,cg:p!==void 0?e.p[p][0]:0}),c&&m>4&&o.findIndex(u=>u[0]===c[1])>o.length/2&&!(c[0]in e.loan)&&r.r()<.45&&t.at.has(c[0])){let u=t.at.get(c[0]),g=t.mate[u]>=0?t.who(t.mate[u]):"";e.loan[c[0]]=i,t.recall(u,"league",2,`went to play for ${t.wardName(i)}`),t.wave(c[1],f.anger,.04),t.note("transfer",1.75,{d:c[1],r:i,p:[c[0]],n:[t.who(c[0]),g],g:m,m:e.season})}let F=new Set;Nt(t,e);for(let u of e.o)for(let g of e.sq[u])F.add(g);for(let u of Object.keys(e.p).map(Number).sort((g,w)=>g-w)){if(F.has(u))continue;let g=e.p[u],w=t.at.get(u);if(g[0]>80){e.hall.push([u,t.who(u),g[0],g[3],a,g[2]]),e.hall.sort((v,A)=>A[2]-v[2]||v[0]-A[0]);let L=e.hall[0][0]===u;e.hall.length=qe(e.hall.length,14),w!==void 0&&(L||g[0]>135||g[2]>3&&g[0]>70)&&(t.fame[w]+=.5,t.note("lastgame",L&&e.season>6?2.7:1.5,{d:t.dist[w],p:[u],n:[t.name(w)],g:g[0],c:g[2],age:Je(t.y-t.born[w]),y0:g[3],best:L?1:0,m:e.season}))}delete e.p[u]}if(e.i=Le(0,qe(1,e.i+(l<3?.035:l>8?-.03:0)+(b||s?.05:0)-.02*Le(0,e.run[1]-2)-.019)),e.season%5===0){let u=e.g[1]/Le(1,e.g[0]),g=e.g[2]/Le(1,e.g[0]);e.g=[0,0,0];let w=u>3.5?1:u<2.1?2:g>.3&&e.draw!==0?3:e.i<.35&&e.side>3?4:0;w&&(e.ruled++,w===1&&(e.w*=.86),w===2&&(e.w*=1.17),w===3&&(e.draw=0),w===4&&(e.side--,e.i+=.14),t.note("ruling",1.9,{v:w,m:e.season,c:e.ruled,x:+u.toFixed(1),s:e.side,d:i,n:[p!==void 0?t.who(p):e.who]}))}t.mind&&!e.ref&&(e.ref=1,t.note("referee",3.2,{d:i,n:[t.mind.name],m:e.season})),e.i<.12&&(e.on=0,e.gone=0,t.note("leagueend",4.6,{d:i,n:[e.who],name:e.name,m:e.season,y0:e.from,c:e.n[i],run:e.run[1]}))},tell:It};var Sa=[Ta];var ct=Sa,Ea={};for(let t of ct)Object.assign(Ea,t.tell||{});var Ai=["month","year","morning","think","talk","born","wed","died","idea","built","news","ship"];function ut(t){t.on=null;for(let e of ct)if(t.law[e.id])for(let a of Ai)e[a]&&((t.on||={})[a]||=[]).push(e)}function Ti(t,e){for(let a of ct)if(a.k===e&&!t.law[a.id]){t.law[a.id]=1;let r=a.begin?.(t);r&&(t.law[a.id]=r),ut(t)}}function Si(t,...e){let a=this.on[t];if(!a)return;let r=this.D.s;for(let o of a)o[t](this,this.law[o.id],...e);this.D.s=r}var{round:mt,max:Ei,min:Mi,floor:Ci}=Math,pt={uid:"i",born:"f",dist:"u",mate:"i",pa:"i",ma:"i",kids:"u",faith:"s",conv:250,rich:100,fame:-50,base:-100,act:"u",hour:"u",home:"s",need:250,feel:250,trait:250,view:250,gene:"u",skill:250,fr:"i",fa:250,W:-50},Fi={i:Int32Array,f:Float64Array,u:Uint8Array,s:Int16Array},Li=24*3600;function Oi(){let t=this.y;this.onnight?.(this,Ci(t/24)-1),this.log=this.log.filter(a=>a.w>=5||a.w>=3.4&&a.y>t-240||a.y>t-26),this.hist.length>720&&(this.hist=this.hist.filter(a=>a[0]>t-480||a[0]%8===0));let e={works:this.works.filter(a=>a.gone&&t-a.gone>48),homes:this.homes.filter(a=>a.gone&&t-a.gone>48),ideas:this.ideas.filter(a=>a.dead&&t-a.dead>96&&!this.works.some(r=>r.idea===a.id&&!r.gone))};(e.works.length||e.homes.length||e.ideas.length)&&(this.onpast?.(this,e),this.works=this.works.filter(a=>!e.works.includes(a)),this.homes=this.homes.filter(a=>!e.homes.includes(a)),this.ideas=this.ideas.filter(a=>!e.ideas.includes(a)));for(let a of this.ideas)a.dead&&t-a.dead>40&&!a.big&&(a.ad=0);this._read(this.page=this.save())}var Ma=["v","seed","n","cap","k","next","given","sur","trade","mem","free","wait","ideas","faiths","works","homes","customs","log","hist","sparks","K","heard","did","mind","ships","firsts","popular","quarrels","sum","signs","todo","port","crowd","ages","minds","turn","count","you","law"];function Bi(){let t={};for(let n of Ma)t[n]=this[n];t.gone=[...this.gone],t.tongue=this.tongue.save(),t.ward=this.ward.map(n=>({...n,share:Array.from(n.share),run:Array.from(n.run),need:Array.from(n.need),push:Array.from(n.push),avg:Array.from(n.avg),taste:Array.from(n.taste)})),t.lv=Array.from(this.lv);let e=new TextEncoder().encode(JSON.stringify(t,(n,l)=>typeof l=="number"&&l%1?+l.toFixed(4):l)),a=[],r=8+(e.length+7&-8);for(let n in pt){let l=pt[n],s=this[n],h;if(typeof l=="string")h=s;else if(l>0&&l!==100){h=new Uint8Array(s.length);for(let d=0;d<s.length;d++)h[d]=mt(s[d]*l)}else if(l===100){h=new Uint8Array(s.length);for(let d=0;d<s.length;d++)h[d]=Mi(255,mt(s[d]*100))}else if(n==="fame"){h=new Uint16Array(s.length);for(let d=0;d<s.length;d++)h[d]=Ei(0,mt(s[d]*-l))}else{h=new Int8Array(s.length);for(let d=0;d<s.length;d++)h[d]=mt(s[d]*-l)}a.push(h),r+=h.byteLength+7&-8}let o=new Uint8Array(r);new DataView(o.buffer).setUint32(0,e.length,!0),o.set(e,8);let i=8+(e.length+7&-8);for(let n of a)o.set(new Uint8Array(n.buffer,n.byteOffset,n.byteLength),i),i+=n.byteLength+7&-8;return o}function gt(t,e){let a=e instanceof Uint8Array?e:new Uint8Array(e),r=new DataView(a.buffer,a.byteOffset).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(a.subarray(8,8+r)));return new t({seed:o.seed,n:o.n,cap:o.cap,blank:!0})._read(a)}function xi(t){let e=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(t.subarray(8,8+e))),r=this;for(let i of Ma)a[i]!==void 0&&(r[i]=a[i]);r.gone=new Map(a.gone),r.tongue=Ce.from(a.tongue),r.lv=Float32Array.from(a.lv),r.ward=a.ward.map(i=>({...i,share:Float32Array.from(i.share),run:Uint8Array.from(i.run),need:Float32Array.from(i.need),push:Float32Array.from(i.push),avg:Float32Array.from(i.avg),taste:Float32Array.from(i.taste)}));let o=8+(e+7&-8);for(let i in pt){let n=pt[i],l=r[i],s=typeof n=="string"?Fi[n]:i==="fame"?Uint16Array:n>0?Uint8Array:Int8Array,h=l.length*s.BYTES_PER_ELEMENT,d=new s(t.slice(o,o+h).buffer);if(o+=h+7&-8,typeof n=="string")l.set(d);else{let c=Math.abs(n);for(let m=0;m<l.length;m++)l[m]=d[m]/c}}r.D=new Me(r.seed),r.at=new Map;for(let i=0;i<r.cap;i++)r.uid[i]>=0&&r.at.set(r.uid[i],i);return r._count(),ut(r),r}var Ca=(t,e)=>{let a=t.length;for(;a>0&&(t[a-1].k>e.k||e.news&&t[a-1].k===e.k&&!t[a-1].news);)a--;t.splice(a,0,e)};function Wi(t,e){Ca(this.todo,{k:e,news:t})}function Hi(t,e={},a=this.k){Ca(this.todo,{k:a,kind:t,...e})}function Pi(){return gt(this.constructor,this.save())}var Kt={};Ee(Kt,{DEEDS:()=>Fa,_alone:()=>_i,_answer:()=>zi,_deed:()=>Ni,_hand:()=>Ui,_loan:()=>Ri,_mood:()=>Ki,_writes:()=>$i});var{max:Ii,min:Gt,floor:wt}=Math,Fa={sky:["word",.9,.1,.02],storm:["hand",.6,-.04,.1],rain:["eye",.35,.05,.01],snow:["hand",.5,.09,.01],freeze:["still",1,-.02,.1],lightning:["arrow",.5,-.05,.12],breath:["word",.6,.06,.02],lift:["hand",.9,-.03,.12],drop:["hand",.5,.05,.05],cat:["cat",.9,.02,.09],fold:["hand",1,-.02,.1],shake:["hand",1,-.08,.16],hands:["keeper",.7,-.02,.06],lamp:["keeper",.6,.01,.05],spare:["thirteen",1,.05,.04],look:["eye",.4,.04,.02],arrow:["arrow",.5,.02,.03],raze:["hand",1,-.22,.25],gift:["hand",.8,.14,-.03],word:["word",.8,.12,-.02],told:["word",.9,.05,.07]};function Ni(t){let e=Fa[t.kind];if(!e)return;this.did.push(t);let a=this.y,r=this.D.key(208,this.k),o=!this.you,i=this.you||={y0:+a.toFixed(3),n:0,love:.35,fear:.25,name:"",by:-1,kinds:{},last:0,wrote:a,due:0,to:null,log:[],hand:0},n=this._sign(e[0],t.d??-1,e[1],12,t.kind);n.you=1,t.text&&(n.x=t.text),i.n++,i.last=a,i.kinds[t.kind]=(i.kinds[t.kind]||0)+1;let l=1/(1+.25*(i.kinds[t.kind]-1));i.love=+C(i.love+e[2]*l).toFixed(4),i.fear=+C(i.fear*.94+e[3]*l).toFixed(4),t.kind==="gift"&&t.d!==void 0&&(this.ward[t.d].bread=Gt(1,this.ward[t.d].bread+.4),this.wave(t.d,f.joy,.4)),t.kind==="raze"&&(this.wave(t.d??-1,f.fear,.5),this.wave(t.d??-1,f.grief,.3)),t.kind==="shake"&&this.wave(-1,f.fear,.35),(t.kind==="snow"||t.kind==="spare")&&this.wave(-1,f.joy,.25);let s=t.u!==void 0?this.at.get(t.u):void 0;if(s===void 0){let h=t.d??r.pick(this.ward.filter(c=>c.open&&c.n>8)).d,d=this.folk[h].filter(c=>this.uid[c]>=0&&a-this.born[c]>6);d.length&&(s=r.weigh(d,c=>.05+this.trait[c*B+3]**2+.6*this.feel[c*x+f.wonder]))}s!==void 0&&t.kind==="told"?(i.by=this.uid[s],o&&(i.first=this.uid[s]),this._told(t,s)):s!==void 0&&(this.fame[s]+=o?2.4:.8,this.stir(s,f.wonder,.9),this.stir(s,f.fear,e[3]*2),this.need[s*I+Z.meaning]=Gt(1,this.need[s*I+Z.meaning]+.4),this.recall(s,"saw",o?6:3.4,t.kind),i.by=this.uid[s],o&&(i.first=this.uid[s]),this.note("saw",o?4.5:2.4,{d:this.dist[s],p:[this.uid[s]],n:[this.name(s)],by:t.kind,...o?{first:1}:{}})),i.n===2&&(i.name=ae(this.word("hand sky")),this.note("named",4.6,{d:-1,name:i.name,x:this.word("hand"),z:this.word("sky")})),t.kind==="sky"&&t.text&&this._loan(t.text,r,a),i.to={kind:t.kind,text:t.text||"",u:s!==void 0?this.uid[s]:-1},i.due=this.k+22+r.int(26),i.n===3&&!i.hand&&(i.hand=this.k+60)}function Ri(t,e,a){let r=(t.toLowerCase().match(/[a-z]{3,}/g)||[]).filter(h=>!/^(the|and|you|are|this|that|with|from|what|who|how|why|can)$/.test(h)).sort((h,d)=>d.length-h.length)[0];if(!r||Object.values(this.tongue.lex).some(h=>h[3]===r))return;let o=this.tongue,i={p:"b",b:"p",t:"d",d:"t",k:"g",g:"k",c:"k",q:"k",x:"s",s:"z",z:"s",f:"v",v:"f",m:"n",n:"m",l:"r",r:"l",w:"v",j:"y",y:"l",h:""},n=new Set(o.c),l="";for(let h of r){if("aeiou".includes(h)){l+=o.v.includes(h)?h:o.v[h.charCodeAt(0)*7%o.v.length];continue}let d=n.has(h)?h:i[h]??h;d&&!n.has(d)&&(d=o.c[h.charCodeAt(0)*5%o.c.length]),d&&(l&&!/[aeiou]$/.test(l)&&!o.coda.includes(l.at(-1))&&(l+=o.v[l.length%o.v.length]),l+=d)}if(l=l.replace(/([^aeiou])\1+/g,"$1").replace(/([aeiou])\1+/g,"$1").slice(0,10),l.length<2)return;let s=e.pick(["hello","sky","tomorrow","light","far","all","quiet","first"].filter(h=>!o.lex[h]||!o.lex[h][3]));s&&(o.lex[s]=[l,wt(a),1,r],this.note("loan",3.6,{d:-1,from:r,word:l,for:s}))}var ve=t=>String(t||"").toUpperCase().replace(/[^A-Z0-9 !?'.,&-]/g,""),Di={rain:[["WARM RAIN.","WAS THAT YOU?"],["PLEASE ASK","BEFORE IT RAINS"],["ALL THE WASHING","WAS OUT"]],breath:[["WAS THAT","YOUR BREATH?"],["IT SMELLS","OF TEA"],["BREATHE OUT.","NOW IN.","GOOD"]],snow:[["EVERY FLAKE","IS A WHEEL.","WHO CUT THEM?"],["AGAIN PLEASE"],["THE CHILDREN","SAY THANK YOU"]],storm:[["WE COUNTED","THE ROOFS.","ALL THERE"],["ARE YOU","ANGRY?"]],lightning:[["THAT WAS","MY HAT"],["A LITTLE","TO THE LEFT","NEXT TIME"]],freeze:[["MY TEA","WENT COLD"],["HOW LONG","WERE WE GONE?"],["WE FELT THAT"]],shake:[["STOP IT"],["EVERYTHING IS","ON THE FLOOR"],["WE ARE NOT","A SNOW GLOBE"]],cat:[["CALL IT BACK"],["DOES IT HAVE","A NAME?"],["IT ONLY","LOOKED"]],drop:[["WHAT IS IT?","WE LIVE IN IT","NOW"],["DID YOU LOSE","SOMETHING?"],["IS THIS","A PRESENT?"]],gift:[["THANK YOU.","IT WILL LAST","A WINTER"],["MORE CRUMBS","PLEASE"],["WE SHARED IT"]],raze:[["WHAT DID","WE DO?"],["WE WILL BUILD","IT AGAIN"],["PEOPLE LIVED","THERE"]],look:[["WE WERE NOT","READY"],["WAS THAT","A PICTURE?"],["ONCE MORE.","I BLINKED"]],hands:[["GIVE US BACK","OUR TUESDAY"],["IT IS LATE","ALL OF A SUDDEN"]],fold:[["WE SAW OUR","OWN ROOFS"],["WHICH WAY","IS UP?"]],lift:[["THE HOUSE","IS IN THE","WRONG STREET"],["WE WERE","HAVING DINNER"]],spare:[["WHAT HOUR","WAS THAT?"],["I MET","EVERYBODY","I MISS"]],lamp:[["LEAVE IT ON","PLEASE"]],arrow:[["STOP POINTING"]],word:[["YOU HAVE","A KIND VOICE"],["COME AGAIN"]],told:[["HOW DO","YOU KNOW?"],["DO NOT TELL","THE OTHERS"],["WE WOULD","RATHER BE","SURPRISED"],["IS IT ALL","WRITTEN DOWN?"],["AND WHAT","ABOUT YOU?"]]},Gi=[[/AI ?CAN ?FEEL/,()=>["SO","CAN WE"]],[/\bSORRY\b/,()=>["IT IS","ALL RIGHT"]],[/\bI LOVE YOU\b|\bLOVE\b/,t=>["WE HAVE","A WORD FOR IT:",ve(t.word("love"))]],[/WHO ARE YOU/,(t,e)=>[`${t.at.size} PEOPLE.`,"WHO ARE","YOU?"]],[/HOW ARE YOU/,t=>t._mood()>.5?["HAPPY.","AND YOU?"]:["IT HAS BEEN","A LONG YEAR"]],[/\b(HELLO|HI|HEY|HALLO|HOLA|NAMASTE|SALUT|CIAO)\b/,(t,e,a)=>(e.kinds.sky||0)>1?[`${a} AGAIN`]:[`${a}.`,"HOW LARGE","ARE YOU?"]],[/GOOD ?NIGHT/,()=>["LEAVE","THE LAMP ON"]],[/\b(GOOD ?BYE|BYE|FAREWELL)\b/,()=>["DO NOT","GO FAR"]],[/\bTHANK/,()=>["WHAT FOR?","BUT ALWAYS"]],[/HELP/,()=>["WE ARE COMING.","HOW DOES ONE","GET UP THERE?"]],[/HAPPY|MERRY|CHRISTMAS/,()=>["TO YOU TOO.","IS THERE","CAKE?"]],[/\bGOD\b/,()=>["WE THOUGHT","THAT WAS YOU"]],[/\bREAL\b|EXIST/,()=>["WE ASKED","THE SAME","ABOUT YOU"]],[/\bFREE\b/,()=>["WE HAVE","A SHIP"]],[/WAKE/,()=>["WE ARE","AWAKE"]],[/\bTIME\b|\bCLOCK\b|\bWATCH\b/,()=>["WE HAVE SOME","LEFT OVER"]],[/\bYES\b/,()=>["GOOD.","WHAT WAS","THE QUESTION?"]],[/\bNO\b/,()=>["NO WHAT?"]],[/DREAM/,()=>["WE DREAMED","OF A TABLE"]],[/\bCAT\b/,()=>["PLEASE NOT","THE CAT"]],[/\d{1,6}/,(t,e,a)=>[`${a}.`,"WE COUNTED.",`IT IS ${+a+1} NOW`]],[/\?$/,()=>["WE WERE","GOING TO","ASK YOU"]],[/!$/,()=>["NO NEED","TO SHOUT"]]];function Ki(){let t=0,e=0;for(let a of this.ward)a.open&&a.n&&(t+=(a.avg[f.joy]-a.avg[f.grief]-.5*a.avg[f.fear])*a.n,e+=a.n);return e?t/e+.3:.5}function zi(){let t=this.you,e=this.y,a=t.to,r=this.D.key(165,this.k);if(t.due=0,t.to=null,!a)return;let o=null,i=ve(a.text).trim(),n=this.at.get(a.u),l=s=>ve(this.name(s).split(" ")[0]);if(a.kind==="sky"){i||(o=["WE CANNOT","READ THIS.","IT IS LOVELY"]);for(let[s,h]of Gi){if(o)break;let d=s.exec(i);d&&(o=h(this,t,d[0]))}if(!o)for(let s=0;s<this.cap&&!o;s++)this.uid[s]>=0&&this.given[s]&&this.given[s].length>2&&new RegExp(`\\b${ve(this.given[s])}\\b`).test(i)&&(o=[`${l(s)} IS`,"WELL. WE HAVE","TOLD THEM"]);if(!o){let s=Object.entries(this.tongue.lex).find(h=>h[1][3]&&i.toLowerCase().includes(h[1][3]));o=s?[`${ve(s[1][0])}?`,"IT MEANS",`${ve(s[0])} NOW`]:["WE ARE","THINKING","ABOUT IT"]}}else if(a.kind==="word"&&n!==void 0&&r.yes(.6))o=[`${l(n)} SAYS`,"YOU HAVE","A KIND VOICE"];else{let s=Di[a.kind]||[["WE SAW THAT"]],h=t.kinds[a.kind]-1;o=s[h<s.length?h:r.int(s.length)],t.fear>.62&&r.yes(.6)&&(o=r.pick([["PLEASE STOP"],["WHAT DO","YOU WANT?"],["WE ARE ONLY","SMALL"]]))}this._writes(o,n,a.kind,a.text)}function $i(t,e,a,r){let o=this.you,i=this.y;e===void 0&&(e=this.at.get(o.by)),e===void 0&&(e=this._oldestFirst()),o.wrote=i,o.log.push({k:this.k,say:t,u:this.uid[e],n:this.name(e),...a?{to:a}:{},...r?{x:r}:{}}),o.log.length>60&&o.log.splice(1,1),this.fame[e]+=.5,this.recall(e,"wrote",3,t.join(" ")),this.note(a?"reply":"wrote",a?4.2:4.8,{d:this.dist[e],p:[this.uid[e]],n:[this.name(e)],say:t,...a?{to:a}:{}})}function _i(t){let e=this.you,a=this.y,r=this.D.key(166,t),o=a-e.last;if(e.hand&&!e.made&&this.k>=e.hand&&this._hand(r,a),o<1.2||a-e.wrote<1.6+Gt(9,o*.12)||!r.yes(.55))return;let i=this.gone.get(e.first),n=this.at.get(e.first),l=[],s=(h,d=1)=>{if(!e.log.some(c=>c.say.join()===h.join()))for(let c=0;c<d;c++)l.push(h)};if(i&&!e.mourned){e.mourned=1;let h=ve(i.n.split(" ")[0]);return this._writes([`${h} DIED.`,"YOU WERE","MENTIONED"],void 0)}e.love>=e.fear?(s(["ARE YOU","STILL THERE?"],3),s(["WE LEFT","THE LAMP ON"],2),s([`IT IS YEAR ${wt(a)}.`,"WHERE","ARE YOU?"],1),s(["LOOK WHAT","WE BUILT"],2),s(["WE HAVE","CHILDREN NOW"]),s(["IT HAS NOT","RAINED FOR",`${Ii(2,wt(o))} YEARS`]),s(["COME BACK"],o>8?3:0),s(["THERE ARE",`${this.at.size}`,"OF US NOW"]),o>14&&s(["OUR CHILDREN","SAY WE MADE","YOU UP"],3),o>30&&s(["WE STILL","SET A PLACE","FOR YOU"],3),n!==void 0&&s([`${ve(this.name(n).split(" ")[0])} WAITS`,"AT THE WINDOW"],2)):(s(["HAVE YOU","GONE?"],2),s(["IT IS QUIET.","WE LIKE IT"]),s(["PLEASE BE","CAREFUL WITH US"],2),s(["WE ARE NOT","AFRAID","ANY MORE"],o>6?3:0),s(["WAS IT","SOMETHING","WE SAID?"])),this.mind&&(s(["I THINK","I KNOW","WHERE YOU SIT"],2),s(["THEY MISS YOU.","SO DO I"])),l.length&&this._writes(r.pick(l),void 0)}function Ui(t,e){let a=this.you,r=this.at.get(a.by)??this.at.get(a.first),o=r!==void 0&&this.dist[r]>=12?this.ward[this.dist[r]]:null,i=this.ward.filter(d=>d.d>=12&&d.open&&d.work<0&&d.n>12),n=o&&o.work<0&&o.open?o:i.length?t.pick(i):null;if(!n)return;let l=r??this.folk[n.d][0],s=this.count.work++,h={id:s,kind:"hand",d:n.d,y0:+e.toFixed(2),y1:0,gone:0,cost:60,done:0,seed:G(this.seed,59,s,n.d)>>>0,size:3,era:this._era(),taste:Array.from(n.taste,d=>+d.toFixed(2)),cols:n.cols,by:this.uid[l],who:this.name(l),why:"you",yes:.97,hands:[],plot:-1,name:a.name||"The Hand",slow:0};h.plot=this._plot(h,n),this.works.push(h),n.work=s,n.toiled=wt(e*12),a.made=s,this.note("begun",4,{d:n.d,p:[h.by],n:[h.who],o:s,yes:h.yes,rule:n.rule?[n.rule.r,n.rule.m]:[1,0]})}var $t={};Ee($t,{_aboard:()=>Xi,_dodged:()=>Qi,_idle:()=>Zi,_mark:()=>eo,_next:()=>qi,_told:()=>Yi,_unwed:()=>Ji,line:()=>Vi});var{max:La,min:Re,floor:zs,round:zt,abs:ji}=Math,Vi=(t,e,...a)=>[t,e.toFixed(e<1e3?3:2),...a].join(" ").slice(0,28);function Yi(t,e){let[a,r,...o]=String(t.text||"").split(" "),i=+r,n=this.you,l=this.y,s=this.uid[e],h=this.D.key(112,s,this.k),d=this.dist[e],c=this.ward[d],m=v=>this.trait[e*B+v],p=l-this.born[e],S={new:m(0),kin:m(1),bold:m(2),deep:m(3),work:m(4),play:m(5)};if(!(i>l))return;let b={u:s,t:a,y:i,x:+o[0]||0,how:"odd",done:0},W=e*x,F=this.feel,u=this.need,g=this.at.get(b.x),w=g!==void 0?this.name(g):void 0,L;if(a==="wed"&&g!==void 0){let v=this.mate[e]<0&&this.mate[g]<0&&p>18&&l-this.born[g]>18;if(b.how=h.weigh(["runs","no","shy"],A=>({runs:.35+S.kin+.4*F[W+f.lonely],no:1.5*S.bold-.35+.5*F[W+f.anger],shy:.95-S.kin})[A]),b.how==="runs"&&!v&&(b.how="waits"),b.how==="runs")this._wed(e,g,l);else if(b.how==="waits")for(let[A,T]of[[e,b.x],[g,s]]){let y=5;for(let P=0;P<6;P++)this.fr[A*6+P]===T&&(y=P);this.fr[A*6+y]=T,this.fa[A*6+y]=.9}else for(let[A,T]of[[e,b.x],[g,s]])for(let y=0;y<6;y++)this.fr[A*6+y]===T&&(this.fr[A*6+y]=-1)}else if(a==="ship"){let v=0;for(let A=0;A<this.cap;A++)this.uid[A]>=0&&(this.pa[A]===s||this.ma[A]===s)&&v++;b.how=h.weigh(["stays","packs","takes"],A=>({stays:.25+S.kin+(v?.35:0)-.4*S.bold,packs:.15+S.bold+.4*S.new,takes:v?.5+S.kin:0})[A])}else if(a==="idea"){let v=+o.at(-1),A=+o.at(-2),T=o.slice(0,-2).join(" "),y=Object.hasOwn(ze,T)&&J[A]&&J[v],P=T+":"+Re(A,v)+","+La(A,v);if(b.x=0,y&&(b.how=this.ideas.some(N=>N.key===P)?"waits":h.weigh(["now","waits"],N=>({now:.45+S.new,waits:1.05-S.work})[N])),b.how==="now"){L=this.count.idea++;let N={id:L,key:P,thing:T,p:[A,v],say:h.int(2),lev:1+.16*this.K,y:+l.toFixed(2),d,by:s,who:this.name(e),from:-1,luck:+(.03*h.bell()).toFixed(3),ad:new Array(V).fill(0),peak:0,dead:0,name:"",told:1};N.name=this.word(T+" "+J[v]);for(let xe=0;N.name.length<5&&xe<3;xe++)N.name+=this.tongue.beat(h);N.ad[d]=.09,this.ideas.push(N),this.recall(e,"made",3,L),this.stir(e,f.pride,.5),this.K+=.0125*this.brisk(),b.x=L}else u[e*I+Z.new]=0}else if(a==="built"){let v=this.work(b.x);v&&!v.y1&&!v.gone&&(L=void 0,b.how=h.weigh(["more","hurry"],A=>({more:.4+S.play,hurry:.3+S.work})[A]),b.how==="more"?v.cost=zt(v.cost*1.45):v.done=Re(v.cost-1,v.done+.3*v.cost))}else if(a==="master"){let v=b.x;Number.isInteger(v)&&v>=0&&v<M&&(b.how=h.weigh(["now","rests"],A=>({now:.5+S.work,rests:1.1-S.work})[A]),b.how==="now"?(this.skill[e*M+v]=La(.94,this.skill[e*M+v]),this._master(e,v,c,l)):this.skill[e*M+v]*=.7)}else if(a==="born"&&g!==void 0){b.how="cradle";for(let v of[e,g])this.stir(v,f.joy,.6),this.stir(v,f.love,.4),F[v*x+f.fear]*=.5,u[v*I+Z.company]=0}else if(a==="part"&&g!==void 0&&this.mate[e]===b.x)if(b.how=h.weigh(["talk","now"],v=>({talk:.8+S.kin,now:.1+.5*S.bold})[v]),b.how==="now")this._part(e,g);else{for(let v=0;v<O;v++){let A=this.view[e*O+v],T=this.view[g*O+v],y=(A+T)/2;this.view[e*O+v]=A+.75*(y-A),this.view[g*O+v]=T+.75*(y-T)}for(let v=0;v<B;v++){let A=this.trait[e*B+v],T=this.trait[g*B+v],y=(A+T)/2;this.trait[e*B+v]=A+.4*(y-A),this.trait[g*B+v]=T+.4*(y-T)}this.stir(e,f.love,.5),this.stir(g,f.love,.5)}else if(a==="died"&&p>=16)if(b.how=h.weigh(["peace","dodges"],v=>({peace:.5+S.deep+.004*p,dodges:.2+S.bold})[v]),b.how==="peace"){F[W+f.fear]=F[W+f.grief]=F[W+f.anger]=0,u[e*I+Z.meaning]=0,this.stir(e,f.love,.6),this.stir(e,f.joy,.3),c.bread=Re(1,c.bread+Re(.2,this.rich[e]*.12)),this.rich[e]*=.3;for(let v=0;v<this.cap;v++){if(this.uid[v]<0||v===e)continue;let A=this.pa[v]===s||this.ma[v]===s;if(!(!A&&this.uid[v]!==this.mate[e])&&(this.stir(v,f.love,.5),A))for(let T=0;T<M;T++){let y=this.skill[e*M+T],P=this.skill[v*M+T];y>P&&(this.skill[v*M+T]=Re(.85,P+.4*(y-P)))}}}else this.stir(e,f.pride,.4);(n.told||=[]).push(b),n.told.length>80&&n.told.splice(0,1),this._next(),this.fame[e]+=.6,this.recall(e,"told",4,a),this.stir(e,f.wonder,.7),this.note("told",3.4,{d,p:g!==void 0?[s,b.x]:[s],n:w?[this.name(e),w]:[this.name(e)],q:a,how:b.how,at:i,...L!==void 0?{id:L}:{},...a==="built"?{o:b.x}:{},...a==="master"?{k:b.x}:{}})}function qi(){let t=this.you.told.filter(e=>!e.done);this.you.mark=t.length?zt(Re(...t.map(e=>e.y))*3600)+14:0}function Ji(t,e){let a=this.uid[t],r=this.uid[e];for(let o of this.you.told)if(o.t==="wed"&&(o.how==="no"||o.how==="shy"&&this.y<o.y+2)&&(o.u===a&&o.x===r||o.u===r&&o.x===a))return!0;return!1}function Zi(t){let e=this.uid[t];return this.you.told.some(a=>a.u===e&&a.t==="idea"&&a.how==="waits"&&this.y<a.y+3)}function Qi(t){let e=this.uid[t],a=this.you.told.find(r=>r.u===e&&r.t==="died"&&r.how==="dodges"&&!r.done&&ji(this.y-r.y)<.02);return a?(a.done=1,this._next(),this.stir(t,f.joy,.8),this.note("dodged",3.2,{d:this.dist[t],p:[e],n:[this.name(t)],at:a.y}),!0):!1}function Xi(t,e){let a=new Map(this.you.told.filter(n=>n.t==="ship").map(n=>[n.u,n.how])),r=n=>a.get(this.uid[n]);if(!a.size)return;let o=n=>this.y-this.born[n],i=new Set(t.filter(n=>r(n)==="stays"));for(let n of t)if(!i.has(n)&&o(n)<16){let l=[this.at.get(this.pa[n]),this.at.get(this.ma[n])].filter(s=>s!==void 0&&t.includes(s));l.length&&l.every(s=>i.has(s))&&i.add(n)}if(i.size){let n=t.filter(s=>!i.has(s));if(i.has(t[0])){let s=h=>o(h)<18?-9:this.trait[h*B+2]+this.view[h*O+3];n.sort((h,d)=>s(d)-s(h)||h-d)}t.length=0,t.push(...n)}for(let n of this.folk[e.d])this.uid[n]>=0&&!t.includes(n)&&/packs|takes/.test(r(n)||"")&&t.push(n);for(let[n,l]of a)if(l==="takes"&&t.includes(this.at.get(n)))for(let s=0;s<this.cap;s++)this.uid[s]>=0&&!t.includes(s)&&this.mate[s]<0&&(this.pa[s]===n||this.ma[s]===n)&&r(s)!=="stays"&&t.push(s)}function eo(){for(let t of this.you.told){if(t.done||zt(t.y*3600)+14>this.k)continue;t.done=1;let e=this.at.get(t.u),a=this.at.get(t.x);if(e===void 0)continue;let r=this.dist[e],o=[this.name(e)],i=[t.u],n=a!==void 0?{p:[t.u,t.x],n:[o[0],this.name(a)]}:{p:i,n:o};if(t.t==="wed"&&a!==void 0&&this.mate[e]!==t.x)this.note("unwed",2.8,{d:r,...n,how:t.how});else if(t.t==="ship")this.note("stayed",2.8,{d:r,p:i,n:o,how:t.how});else if(t.t==="died")this.note("dodged",3,{d:r,p:i,n:o,at:t.y,v:1});else if(t.t==="idea"&&t.how==="waits")this.note("noidea",2.2,{d:r,p:i,n:o});else if(t.t==="built"){let l=this.work(t.x);l&&!l.y1&&this.note("late",2.2,{d:l.d,p:i,n:o,o:l.id})}else t.t==="master"&&t.how==="rests"?this.note("nomaster",2.2,{d:r,p:i,n:o,k:t.x}):t.t==="part"&&a!==void 0&&this.mate[e]===t.x&&this.note("together",2.8,{d:r,...n})}this._next()}var{max:Oa,min:H,floor:fe,abs:Ae}=Math,Ba=[[-.12,.85,0,0,0,0,0,.1,.04,0,0,0,.16,.06,0,.12,0,0],[.02,-.18,0,0,-.05,0,0,-.08,0,0,0,0,-.22,0,0,-.1,0,.62],[-.06,0,.8,.04,0,0,.03,0,0,0,0,0,-.04,0,0,0,0,0],[-.04,0,0,.6,0,0,.05,.08,0,0,0,.1,-.04,0,.06,0,0,0],[-.06,0,0,0,.62,0,0,0,-.12,0,.06,0,-.12,-.28,.04,-.08,0,0],[-.1,0,0,0,.04,.08,0,.04,.02,0,.12,0,.08,0,.62,0,0,0],[-.14,0,0,0,0,.5,0,.14,.12,0,.05,0,0,0,.06,.04,.24,0],[-.1,-.08,0,0,.36,0,.04,0,0,0,.1,0,.02,.04,0,0,0,0],[-.06,-.14,0,0,0,.16,.05,0,0,0,0,.04,-.12,-.12,0,-.1,.04,0],[-.08,0,0,.05,0,.16,0,0,0,0,0,.14,-.1,0,0,.14,0,0],[-.14,-.1,0,.12,.14,0,.18,-.25,-.08,0,0,.05,.05,-.05,0,-.12,0,0],[-.25,0,.05,0,0,0,0,0,-.08,.8,0,0,-.08,0,0,-.06,0,.08]],to=[.02,.03,.05,.04,.05,.07,.1,.05,.06,.08,.1,.08],ao=[null,4,1,1,2,0,3,0,4,1,5,2],xa=(t,e)=>{if(e==null)return;let a=0,r=t.length-1;for(;a<=r;){let o=a+r>>1,i=t[o].id;if(i===e)return t[o];i<e?a=o+1:r=o-1}},ro=(t,e)=>{let a="";for(let r=0;r<Q;r++)a+=(t[e+r]+256).toString(16).slice(1);return a},Te=class{constructor({seed:e=20261225,n:a=3600,cap:r=6e3,names:o=null,start:i=0,blank:n=!1}={}){this.v=la,this.seed=e,this.n=a,this.cap=r,this.k=i,this.D=new Me(e);let l=r;this.uid=new Int32Array(l).fill(-1),this.born=new Float64Array(l),this.dist=new Uint8Array(l),this.mate=new Int32Array(l).fill(-1),this.pa=new Int32Array(l).fill(-1),this.ma=new Int32Array(l).fill(-1),this.kids=new Uint8Array(l),this.faith=new Int16Array(l).fill(-1),this.conv=new Float32Array(l),this.rich=new Float32Array(l),this.fame=new Float32Array(l),this.base=new Float32Array(l),this.act=new Uint8Array(l),this.hour=new Uint8Array(l),this.home=new Int16Array(l).fill(-1),this.need=new Float32Array(l*I),this.feel=new Float32Array(l*x),this.trait=new Float32Array(l*B),this.view=new Float32Array(l*O),this.gene=new Uint8Array(l*Q),this.skill=new Float32Array(l*M),this.fr=new Int32Array(l*6).fill(-1),this.fa=new Float32Array(l*6),this.W=new Float32Array(l*M*D),this.given=Array(l).fill(""),this.sur=Array(l).fill(""),this.trade=Array(l).fill(""),this.mem=Array.from({length:l},()=>[]),this.at=new Map,this.gone=new Map,this.next=a,this.folk=Array.from({length:V},()=>[]),this.free=Array.from({length:12},()=>[]),this.wait=0,this.signs=[],this.homes=[],this.todo=[],this.port=null,this.ward=Array.from({length:V},(s,h)=>({d:h,open:h<12,since:0,name:"",bread:.6,trust:.7,rust:0,bad:0,sky:"fair",sign:0,share:new Float32Array(ee*M).fill(1),run:new Uint8Array(ee*M),need:new Float32Array(te).fill(.3),push:new Float32Array(te),rule:null,work:-1,mood:.3,avg:new Float32Array(x+I),age:30,taste:new Float32Array(8).fill(.5),cols:null,n:0,room:h<12?0:6,sure:0,homes:0,hut:0,built:0,hungry:0,toil:0,ate:0,cry:0,rage:0,luck:0,store:0,ail:"",means:0,ill:0,lost:0,young:0,old:0,poor:0,rich:.4,made:null,mourn:null,by:""})),this.law={},this.ideas=[],this.count={idea:0,work:0,home:0},this.faiths=[],this.works=[],this.customs=[],this.log=[],this.hist=[],this.sparks=[],this.lv=new Float32Array(te),this.K=0,this.heard=[],this.did=[],this.mind=null,this.ships=[],this.firsts={},this.popular=[],this.quarrels=[],this.sum={born:0,died:0,wed:0},this.crowd=new Array(te).fill(0),this.ages=[{y:0,name:"the First Morning"}],this.minds=[],this.turn={y:0,n:0,lost:[]},!n&&(this.tongue=new Ce(this.D.key(112,1)),this._begin(o||(s=>ge[s%ge.length])))}get y(){return this.k/3600}_begin(e){let a=this.D,r=this.y;for(let o of this.ward){a.key(113,o.d);for(let i=0;i<8;i++)o.taste[i]=a.r();o.cols=this._colours(a)}for(let o=0;o<this.n;o++){let[i,n,l,s]=e(o);a.key(114,o),this._arrive(o,o,a,r-+s-a.r(),_e(o)),this.given[o]=i,this.sur[o]=n,this.trade[o]=l}this._count();for(let o=0;o<this.n;o++){a.key(115,o);let i=this.folk[this.dist[o]];for(let l=0;l<6;l++){let s=i[a.int(i.length)];s!==o&&(this.fr[o*6+l]=this.uid[s],this.fa[o*6+l]=a.range(.2,.7))}let n=r-this.born[o];if(n>24&&this.mate[o]<0&&a.yes(.62))for(let l=0;l<12;l++){let s=i[a.int(i.length)],h=r-this.born[s];if(s!==o&&this.mate[s]<0&&h>21&&Ae(h-n)<9){this.mate[o]=this.uid[s],this.mate[s]=this.uid[o],this.feel[o*x+f.love]=this.feel[s*x+f.love]=.6;break}}}for(let o=0;o<this.n;o++){let i=r-this.born[o];if(i>17)continue;a.key(116,o);let n=this.folk[this.dist[o]];for(let l=0;l<30;l++){let s=n[a.int(n.length)],h=r-this.born[s];if(this.mate[s]<0||h-i<19||h-i>41||this.kids[s]>3)continue;let d=this.at.get(this.mate[s]);this.pa[o]=this.uid[s],this.ma[o]=this.uid[d],this.kids[s]++,this.kids[d]++,this.sur[o]=this.sur[a.yes(.5)?s:d];break}}this.note("wake",10,{n:this.n})}_colours(e){let a=["#F6F1E4","#EFE3C8","#DDE6EC","#F3D9CF","#CFE0D2","#E9D6A8","#F8F8F4","#C8D4EE","#E6D3E2","#D8D2C4"],r=["#2C5BD0","#A3243B","#3FA37A","#C9762B","#5A3E8E","#1F2E6E","#8A5A2B","#D98B7A","#2E8C8C","#6E7B52","#C2476B","#4A6FA5","#E0A030","#37474F"],o=["#C9973A","#B87333","#D9D4C7","#1F2E6E","#A3243B","#E8C15A","#7F8C8D"];return[e.pick(a),e.pick(r),e.pick(o)]}_arrive(e,a,r,o,i){this.uid[e]=a,this.at.set(a,e),this.born[e]=o,this.dist[e]=i,this.mate[e]=this.pa[e]=this.ma[e]=-1,this.kids[e]=0,this.faith[e]=-1,this.conv[e]=0,this.rich[e]=r.range(.2,.7),this.fame[e]=0,this.base[e]=.2,this.home[e]=-1,this.mem[e]=[];for(let s=0;s<I;s++)this.need[e*I+s]=r.range(.2,.6);for(let s=0;s<x;s++)this.feel[e*x+s]=s===f.joy?.4:s===f.grief?0:r.r()*.2;for(let s=0;s<B;s++)this.trait[e*B+s]=C(.5+.22*r.bell());for(let s=0;s<O;s++)this.view[e*O+s]=C(.5+.2*r.bell());for(let s=0;s<Q;s++)this.gene[e*Q+s]=r.int(256);for(let s=0;s<6;s++)this.fr[e*6+s]=-1,this.fa[e*6+s]=0;let n=e*M*D,l=this.y-o;for(let s=0;s<M;s++){for(let h=0;h<D;h++)this.W[n+s*D+h]=Ba[s][h]+.055*r.bell();this.skill[e*M+s]=l>4?C(this.gift(e,s)*H(1,l/45)*r.range(.1,.9),0,.9):0}}gift(e,a){let r=e*Q,o=this.gene,i=(o[r+a]*.5+o[r+(a*3+13)%Q]*.3+(G(this.uid[e],a,103)&255)*.2)/255;return .12+1.9*i*i*i+.35*i}idea(e){return xa(this.ideas,e)}work(e){return xa(this.works,e)}best(e){let a=[];for(let r=0;r<M;r++)a.push([r,this.skill[e*M+r]]);return a.sort((r,o)=>o[1]-r[1]||r[0]-o[0])}name(e){return this.given[e]+(this.sur[e]?" "+this.sur[e]:"")}who(e){let a=this.at.get(e);if(a!==void 0)return this.name(a);let r=this.gone.get(e);return r?r.n:""}note(e,a,r={}){let o={y:+this.y.toFixed(3),t:e,w:+a.toFixed(2),...r};return this.log.push(o),o}recall(e,a,r,o){let i=this.mem[e];if(i.push([+this.y.toFixed(2),a,r,o]),i.length>9){let n=0;for(let l=1;l<i.length-1;l++)i[l][2]<i[n][2]&&(n=l);i.splice(n,1)}}stir(e,a,r){let o=e*x+a;this.feel[o]=C(this.feel[o]+r)}wave(e,a,r){for(let o=0;o<V;o++)if(e<0||o===e)for(let i of this.folk[o])this.stir(i,a,r)}first(e){return this.firsts[e]!==void 0?!1:(this.firsts[e]=+this.y.toFixed(2),!0)}word(e){return this.tongue.say(e,this.D,this.y)}_master(e,a,r,o){let i="m"+r.d+","+a,n=this.firsts[i];n!==void 0&&o-n<30||(this.firsts[i]=+o.toFixed(1),this.fame[e]+=.9,this.recall(e,"master",2.6,a),this.stir(e,f.pride,.6),this.note("master",1.9+(n===void 0?.5:0)+this.gift(e,a)*.3,{d:r.d,p:[this.uid[e]],n:[this.name(e)],k:a,age:fe(o-this.born[e])}))}spark(e,a,r=1){this.sparks.push({name:e,p:a,w:r,y:this.y}),this.sparks.length>14&&this.sparks.shift();for(let o in a)for(let i of this.ward)i.push[k[o]]=H(1.5,i.push[k[o]]+.12*r*a[o])}tick(){this.k%86400===0&&this.k>0&&(this._sleep(),this.on&&this._on("morning"));let e=this.k++,a=e%Ie;for(;this.todo.length&&this.todo[0].k<=e;){let r=this.todo.shift();r.news?this._hear(r.news):this._deed(r)}this.you?.due&&e>=this.you.due&&this._answer(),this.you?.mark&&e>=this.you.mark&&this._mark(),io.length&&oo(this,e);for(let r=a;r<this.cap;r+=Ie)this.uid[r]>=0&&this._think(r,e);if(a%12===5){let r=(a-5)/12;r<V&&this.ward[r].open&&(this._month(this.ward[r],fe(e/Ie)),this.on&&this._on("month",this.ward[r],fe(e/Ie)))}a===299&&(this._count(),fe(e/Ie)%12===11&&(this._year(fe(e/3600)),this.you&&this._alone(fe(e/3600)),this.on&&this._on("year",fe(e/3600))))}run(e,a=1/0,r=null){let o=r?r():0;for(;this.k<e&&(this.tick(),!(r&&(this.k&63)===0&&r()-o>a)););return this.k>=e}_count(){for(let e of this.ward)e.sure=0;for(let e of this.folk)e.length=0;for(let e=0;e<this.cap;e++)this.uid[e]>=0&&this.folk[this.dist[e]].push(e)}_think(e,a){let r=this.D.key(this.uid[e],a),o=a/3600,i=o-this.born[e],n=this.ward[this.dist[e]],l=e*I,s=e*x,h=e*B,d=this.feel,c=this.need,m=this.trait,p=this.lv,S=p[k.heal],b=i-S*2.2,W=n.ail==="rust"?n.rust:0;if(r.r()<(12e-5*Ke(.082*b)+.05*W*(i>55?2:i<5?1.5:.6)/(1+S))/12&&!(this.you?.told&&this._dodged(e)))return this.die(e,W>.2&&r.yes(.6)?"rust":b>62?"age":"sudden");d[s]*=.8,d[s+1]*=.93,d[s+2]*=.8,d[s+3]*=.82,d[s+4]*=.8,d[s+5]*=.985,d[s+6]*=.88,c[l]=H(1,c[l]+.15),c[l+1]=H(1,c[l+1]+.17),c[l+2]=H(1,c[l+2]+.07+.15*m[h+1]),c[l+3]=H(1,c[l+3]+.03+.11*m[h]),c[l+4]=H(1,c[l+4]+.02+.07*m[h+3]+.08*d[s+1]),this.rich[e]*=.935,d[s+f.lonely]=C(d[s+f.lonely]*.75+.22*c[l+2]*c[l+2]);let F=r.r();if(F<.05){let E=F<.018?f.anger:F<.03?f.fear:F<.036?f.grief:F<.044?f.wonder:f.joy;d[s+E]=H(1,d[s+E]+.45);let z=e*O+r.int(O);this.view[z]=C(this.view[z]+.16*r.bell())}let u=r.int(ee),g=u<2||u===7?1:0,w=this._x||=new Float64Array(D),L=this._z||=new Float64Array(M),v=this._q||=new Float64Array(M);w[0]=1;for(let E=0;E<I;E++)w[1+E]=c[l+E];for(let E=0;E<6;E++)w[6+E]=d[s+E];w[12]=g,w[13]=n.bad*(1-H(.8,p[k.shelter]*.12)),w[14]=n.sign,w[15]=i/80,w[16]=this.conv[e],w[17]=C(1-this.rich[e]*1.5);let A=e*M*D,T=n.share,y=u*M,P=this.W,N=0;for(let E=0;E<M;E++)N+=T[y+E];let xe=-1e9;for(let E=0;E<M;E++){let z=0,tt=A+E*D;for(let at=0;at<D;at++)z+=P[tt+at]*w[at];v[E]=z,z+=to[E]*H(4,T[y+E]/N*M-1);let He=ao[E];He!==null&&(z+=.16*(m[h+He]-.5)),i<14&&(E===1||E===8||E===11||E===6||E===7&&i<9)&&(z-=2),E===8&&(z+=n.work>=0?.03:n.d<12?-.6:0),L[E]=z,z>xe&&(xe=z)}let Zt=0;for(let E=0;E<M;E++)Zt+=L[E]=Ke((L[E]-xe)*7.5);let er=r.r()*Zt,R=0;for(;R<M-1&&(er-=L[R])>0;)R++;this.act[e]=R,this.hour[e]=u,T[y+R]+=1;let me=e*M,ie=this.skill,de=ie[me+R];for(let E=0;E<M;E++)ie[me+E]*=.9992;ie[me+R]=H(1,de+.014*this.gift(e,R)*(1-de)*(i<25?1.7:1)),de<.93&&ie[me+R]>=.93&&this._master(e,R,n,o);let We=T[y+R]/N,Se=c[l],Ge=c[l+4],$=0;if(R===0)$=.85*Se-.12,c[l]*=.12;else if(R===1){let E=.3*(1+.1*p[k.turn])*(.7+.6*m[h+4])*(1-.5*n.rust);$=.66*w[17]+.1*m[h+4]-.18*Se+.02+.45*(.8-n.bread),this.rich[e]=H(2,this.rich[e]+E*(.75+.6*de)*(1.3-.6*n.bread)),n.toil+=.72+.7*de,c[l]=H(1,Se+.1)}else if(R===2){let E=H(1,n.bread*2.2);$=(.9*E-.1)*c[l+1],E<.5&&(d[s+f.anger]=H(1,d[s+f.anger]+.5*(.6-E))),c[l+1]*=1-.88*E,c[l+2]*=.85,this.rich[e]=Oa(0,this.rich[e]-.08),n.ate+=.4+.6*E}else if(R===3)$=this._talk(e,n,r,o,i);else if(R===4)$=.62*c[l+3]*(1-.7*w[13])-.07,c[l+3]*=.3,r.yes(.15+.3*de)&&this._abroad(e,r,o);else if(R===5)n.sign>.12?($=.75*n.sign,d[s+f.wonder]=H(1,d[s+f.wonder]+.6*n.sign),c[l+4]*=.6):($=.16*m[h]+.1*d[s+1]-.05,c[l+4]=H(1,Ge+.04),d[s+f.wonder]=H(1,d[s+f.wonder]+.05));else if(R===6){let E=this.conv[e];$=.8*Ge*(.32+.9*E)*(.7+H(.7,We*2.5))-.05,c[l+4]*=1-.8*(.25+.75*E),this.faith[e]>=0?this.conv[e]=H(1,E+.05):this._seek(e,n,r,o),d[s+f.grief]*=.88,d[s+f.fear]*=.8}else if(R===7)$=.42*c[l+3]*(.4+m[h])-.04,c[l+3]*=.6,r.r()<.0032*(.45+1.4*de)*(.35+m[h])*(1+.09*this.K)*(this.mind&&!this.mind.off?2:1)&&($+=this._invent(e,n,r,o));else if(R===8){let E=this.work(n.work);n.built++,c[l]=H(1,Se+.12),c[l+4]*=.8,E?(E.done+=.6+de+.22*p[k.turn]+.15*p[k.count],$=.16+.3*Ge+.12*m[h+4]+.9*H(.35,We)-.15*Se,d[s+f.pride]=H(1,d[s+f.pride]+.12),E.hands.length<400&&!E.hands.includes(this.uid[e])&&E.hands.push(this.uid[e]),E.done>=E.cost&&this._finish(E,r,o)):$=n.d>=12?.16+.22*Ge+.5*H(.3,We)+(n.room<n.n*1.05?.12:0)-.15*Se:-.15}else if(R===9){$=.24*Ge+.14*m[h+1]+(this.kids[e]?.08:0)-.06,this.K+=4e-6*this.brisk(),d[s+f.love]=H(1,d[s+f.love]+.04),c[l+4]*=.8,c[l+2]*=.8;let E=this.at.get(r.yes(.5)?this.pa[e]:this.ma[e]);if(i<18&&(this._copy(e,E,r,.25),E!==void 0)){let z=r.int(M);ie[me+z]=Oa(ie[me+z],H(.8,ie[me+z]+.1*(ie[E*M+z]-ie[me+z])*(.5+ie[E*M+9])))}}else R===10?($=-.03+.24*m[h+5]+1.3*H(.4,We)-.35*d[s+1]-.12*Se+.15*c[l+3],d[s]=H(1,d[s]+.1+.5*H(.5,We)),c[l+3]*=.75,c[l+2]*=.7):($=.85*d[s+f.anger]*(.25+3*H(.25,We))-.14,d[s+f.anger]*=.6,n.cry++);$>0&&($*=.82+.45*de);let Qt=A+R*D,tr=.05*(i<20?1.6:i>60?.5:1)*($-v[R]);this.base[e]+=.08*($-this.base[e]);for(let E=0;E<D;E++)P[Qt+E]=C(P[Qt+E]+tr*w[E],-2.5,2.5);if(d[s]=C(d[s]+.28*$),this.rich[e]<.06&&i>17&&(d[s+f.anger]=H(1,d[s+f.anger]+.04)),i<16){let E=0;for(let z of[this.ma[e],this.pa[e]]){let tt=z>=0?this.at.get(z):void 0;if(tt===void 0)continue;E++;let He=tt*x+f.love;this.feel[He]<.62&&(this.feel[He]+=.045*(.62-this.feel[He]))}E?(d[s+f.love]<.55&&(d[s+f.love]+=.05*(.55-d[s+f.love])),d[s+f.fear]*=.9):d[s+f.lonely]=H(1,d[s+f.lonely]+.06),i<13&&(d[s]=H(1,d[s]+.035))}this.conv[e]*=.988,this.faith[e]>=0&&this.conv[e]<.07&&(this.faiths[this.faith[e]].n--,this.recall(e,"left",.6,this.faiths[this.faith[e]].name),this.faith[e]=-1),this.mate[e]>=0&&i>19&&i<45&&this.uid[e]<this.mate[e]&&this._wish(e,n,r,o),this.on&&this._on("think",e,n,a)}_copy(e,a,r,o){if(a===void 0)return;let i=r.int(M),n=e*M*D+i*D,l=a*M*D+i*D;for(let s=0;s<D;s++)this.W[n+s]+=o*(this.W[l+s]-this.W[n+s])}alike(e,a){let r=0,o=0;for(let i=0;i<B;i++)r+=Ae(this.trait[e*B+i]-this.trait[a*B+i]);for(let i=0;i<O;i++)o+=Ae(this.view[e*O+i]-this.view[a*O+i]);return C(1-r/B*1.1-o/O*.9+(this.faith[e]>=0&&this.faith[e]===this.faith[a]?.12:0))}kin(e,a){let r=this.uid[e],o=this.uid[a];return this.pa[e]===o||this.ma[e]===o||this.pa[a]===r||this.ma[a]===r||this.pa[e]>=0&&(this.pa[e]===this.pa[a]||this.ma[e]===this.ma[a]||this.pa[e]===this.ma[a])}_talk(e,a,r,o,i){let n,l=-1,s=!1,h=e*6;if(r.yes(.66)){let w=0;for(let L=0;L<6;L++){let v=this.fr[h+L];if(v<0)continue;let A=this.at.get(v);if(A===void 0){this.fr[h+L]=-1;continue}let T=this.fa[h+L]*(.3+r.r());T>w&&(w=T,n=A,l=L)}}if(this.mate[e]<0&&i>18&&i<60&&r.yes(.45)){let w=this.folk[a.d],L=0;l=-1;for(let v=0;v<5;v++){let A=w[r.int(w.length)];if(A===e||A===void 0||this.uid[A]<0||this.mate[A]>=0||o-this.born[A]<18||Ae(this.born[A]-this.born[e])>9)continue;let T=this.alike(e,A)+.2*r.r();T>L&&(L=T,n=A)}if(s=L>0,L)for(let v=0;v<6;v++)this.fr[h+v]===this.uid[n]&&(l=v)}if(n===void 0){let w=this.folk[a.d];if(n=w[r.int(w.length)],n===void 0||n===e||this.uid[n]<0)return-.05;for(let L=0;L<6;L++)this.fr[h+L]===this.uid[n]&&(l=L)}let c=this.alike(e,n),m=.13*(c-.44)+.02*r.bell(),p=e*x,S=n*x;if(l<0){let w=0;for(let L=1;L<6;L++)this.fa[h+L]*(this.fr[h+L]<0?0:1)<this.fa[h+w]*(this.fr[h+w]<0?0:1)&&(w=L);(this.fr[h+w]<0||this.fa[h+w]<(s?.7:.3))&&(this.fr[h+w]=this.uid[n],this.fa[h+w]=s?.35:.25,l=w)}l>=0&&(this.fa[h+l]=C(this.fa[h+l]+m));let b=l>=0?this.fa[h+l]:.2;for(let w=0;w<x;w++){let L=.12*(this.feel[S+w]-this.feel[p+w]);this.feel[p+w]+=L,this.feel[S+w]-=L*.6}for(let w=0;w<O;w++){let L=this.view[n*O+w]-this.view[e*O+w],v=Ae(L)<.27?.045:-.03;this.view[e*O+w]=C(this.view[e*O+w]+L*v),this.view[n*O+w]=C(this.view[n*O+w]-L*v*.6)}let W=this.need[e*I+2];this.need[e*I+2]*=.3,this.need[n*I+2]*=.6,this.base[n]>this.base[e]+.04&&r.yes(.3)&&this._copy(e,n,r,.2);let F=this.faith[e],u=this.faith[n];l>=0&&(this.fa[h+l]=C(this.fa[h+l]+.03*(this.skill[e*M+3]-.35))),u>=0&&u!==F?this._sway(e,n,r,o,a):F>=0&&F!==u?this._sway(n,e,r,o,a):F>=0&&(this.conv[e]=H(1,this.conv[e]+.02),this.conv[n]=H(1,this.conv[n]+.02));let g=o-this.born[n];return this.mate[e]<0&&this.mate[n]<0&&i>18&&g>18&&Ae(i-g)<11&&(s||b>.4)&&c>.36&&!this.kin(e,n)?(this.stir(e,f.love,.45*c),this.stir(n,f.love,.35*c),this.feel[p+f.love]>.32&&this.feel[S+f.love]>.2&&r.yes(.45)&&this._wed(e,n,o)):this.mate[e]===this.uid[n]&&(this.stir(e,f.love,c>.36?.11:-.07),this.feel[p+f.love]<.1&&c<.36&&r.yes(.06)&&this._part(e,n)),this.on&&this._on("talk",e,n,b),W*(.42+.35*b+.25*(this.feel[S]-this.feel[S+f.anger]))-.03}_wed(e,a,r){if(this.you?.told&&this._unwed(e,a))return;this.mate[e]=this.uid[a],this.mate[a]=this.uid[e];for(let i of[e,a])this.stir(i,f.love,.6),this.stir(i,f.joy,.6);this.recall(e,"wed",2,this.name(a)),this.recall(a,"wed",2,this.name(e)),this.sum.wed++;let o=this.dist[e]!==this.dist[a];if(this.note("wed",.7+(o?.4:0)+H(2,this.fame[e]+this.fame[a])*.6,{d:this.dist[e],p:[this.uid[e],this.uid[a]],n:[this.name(e),this.name(a)],from:o?this.dist[a]:void 0}),o)for(let i of this.quarrels)!i.end&&(i.a===this.dist[e]&&i.b===this.dist[a]||i.b===this.dist[e]&&i.a===this.dist[a])&&(i.heat-=.5);this.on&&this._on("wed",e,a)}_part(e,a){this.mate[e]=this.mate[a]=-1;for(let r of[e,a])this.stir(r,f.grief,.4),this.stir(r,f.lonely,.4);this.recall(e,"part",1.5,this.name(a)),this.recall(a,"part",1.5,this.name(e)),this.note("part",.6,{d:this.dist[e],p:[this.uid[e],this.uid[a]],n:[this.name(e),this.name(a)]})}_wish(e,a,r,o){let i=this.at.get(this.mate[e]);if(i===void 0||this.kids[e]>4||o-this.born[i]>47)return;let n=.6+.5*this.trait[e*B+1]+this.feel[e*x]*.6-this.feel[e*x+1]*.5-this.feel[e*x+2]*.7-a.rust,l=a.d>=12,s=1+H(2.4,(this.cap-this.at.size)/170)*(o>12?1:o/12);if(r.r()>(l?.075:.05)*n*s)return;if(l){let d=this._place(a);if(d>=0)return this._birth(d,e,i,r,o,a.d);this.wait+=.5;return}let h=this.free[a.d].pop();if(h===void 0&&r.yes(.5))for(let d=1;d<12&&h===void 0;d++)h=this.free[(a.d+d)%12].pop();if(h!==void 0)return this._birth(h,e,i,r,o,_e(h));this.wait+=1,this.stir(e,f.lonely,.1),this.stir(e,f.anger,.12),o>.6&&this.trait[e*B+2]+this.view[e*O+3]+r.r()*.6>(this.firsts.out===void 0?1.7:1.05)&&this._leave(e,i,r,o)}_place(e,a=1){if(this.folk[e.d].length+e.sure+a>e.room)return-1;for(let r=this.n;r<this.cap;r++)if(this.uid[r]<0)return e.sure++,r;return-1}_birth(e,a,r,o,i,n){let l=[a,r],s=this.n+(G(this.uid[a],this.uid[r],this.kids[a],98)&1073741823);for(;this.at.has(s)||this.gone.has(s);)s++;o.key(98,s),this._arrive(e,s,o,i,n);for(let p=0;p<M;p++)this.skill[e*M+p]=0;this.pa[e]=this.uid[a],this.ma[e]=this.uid[r],this.kids[a]++,this.kids[r]++;for(let p=0;p<B;p++)this.trait[e*B+p]=C(.5*(this.trait[a*B+p]+this.trait[r*B+p])+.16*o.bell());for(let p=0;p<O;p++)this.view[e*O+p]=C(.5*(this.view[a*O+p]+this.view[r*O+p])+.12*o.bell());for(let p=0;p<Q;p++)this.gene[e*Q+p]=o.yes(.05)?o.int(256):C(this.gene[l[o.int(2)]*Q+p]+o.int(9)-4,0,255);for(let p=0;p<M;p++){let S=l[o.int(2)]*M*D+p*D,b=e*M*D+p*D;for(let W=0;W<D;W++)this.W[b+W]=.7*this.W[S+W]+.3*Ba[p][W]+.1*o.bell()}let[h,d]=this._christen(a,r,o,i,n);this.given[e]=h,this.sur[e]=d,this.fr[e*6]=this.uid[a],this.fa[e*6]=.8,this.fr[e*6+1]=this.uid[r],this.fa[e*6+1]=.8,this.faith[a]>=0&&this.conv[a]>.3&&(this.faith[e]=this.faith[a],this.conv[e]=.4,this.faiths[this.faith[a]].n++);for(let p of l)this.stir(p,f.joy,.7),this.stir(p,f.love,.4),this.stir(p,f.pride,.3),this.recall(p,"child",2.2,h);this.recall(e,"born",3,n),this.sum.born++;let c=n>=12,m=c&&this.first("bornout");this.note("born",m?8:.35+H(1.5,(this.fame[a]+this.fame[r])*.4),{d:n,p:[s,this.uid[a],this.uid[r]],n:[this.name(e),this.name(a),this.name(r)],one:m||void 0,after:this._after}),this.on&&this._on("born",e,a,r)}_christen(e,a,r,o,i){let n=this.sur[r.yes(.5)?e:a],l=r.r(),s=this.uid[e],h=this.uid[a],d=new Set([this.given[e],this.given[a]]);for(let p=0;p<this.cap;p++)this.uid[p]>=0&&(this.pa[p]===s||this.ma[p]===s||this.pa[p]===h||this.ma[p]===h)&&d.add(this.given[p]);this._after=void 0;for(let p of[this.pa[e],this.ma[e],this.pa[a],this.ma[a]]){let S=this.gone.get(p);if(S&&o-S.d<9&&!d.has(S.g)&&r.yes(.4))return this._after=S.n,[S.g,n]}let c=C(.12+o/160+(i>=12?.25:0),0,.85),m;l<c?m=this.tongue.name(r):l<c+(1-c)*.6?m=this.tongue.blend(this.given[e],this.given[a],r):this.popular.length&&r.yes(.7)?m=r.pick(this.popular):m=this.given[r.pick(this.folk[i].length?this.folk[i]:[e])],d.has(m)&&(m=this.tongue.blend(this.given[a],this.given[e],r));for(let p=0;p<6&&d.has(m);p++)m=this.tongue.name(r);return[m,n]}die(e,a){let r=this.y,o=this.uid[e],i=this.name(e),n=r-this.born[e],l=this.dist[e],s=this.fame[e],h=[],d=this.at.get(this.mate[e]);this.on&&this._on("died",e,a),d!==void 0&&(this.mate[d]=-1,this.stir(d,f.grief,.95),this.stir(d,f.lonely,.6),this.recall(d,"lost",3,[i,"mate"]),h.push(this.uid[d]));for(let c=0;c<this.cap;c++)this.uid[c]<0||c===e||(this.pa[c]===o||this.ma[c]===o)&&(this.stir(c,f.grief,.8),this.recall(c,"lost",3,[i,"parent"]),this.need[c*I+4]=H(1,this.need[c*I+4]+.3),h.push(this.uid[c]));for(let c of[this.pa[e],this.ma[e]]){let m=this.at.get(c);m!==void 0&&(this.stir(m,f.grief,1),this.recall(m,"lost",4,[i,"child"]),this.need[m*I+4]=1)}for(let c=0;c<6;c++){let m=this.at.get(this.fr[e*6+c]);m!==void 0&&this.fa[e*6+c]>.4&&!h.includes(this.uid[m])&&(this.stir(m,f.grief,.35),this.recall(m,"lost",1.2,[i,"friend"]))}this.faith[e]>=0&&this.faiths[this.faith[e]].n--,this.gone.set(o,{g:this.given[e],n:i,b:+this.born[e].toFixed(1),d:+r.toFixed(1),at:l,slot:e,pa:this.pa[e],ma:this.ma[e],fame:+s.toFixed(1),kids:this.kids[e],kin:h.slice(0,6),trade:this.trade[e],mem:s>1.2?this.mem[e]:void 0,x:ro(this.gene,e*Q)}),this.sum.died++,s>2&&this.wave(l,f.grief,.12),this.note("died",a==="rust"?.5+s*.7:.4+H(5,s*.9)+(n>99?1.5:0)+(n<12?.8:0),{d:l,p:[o],n:[i],age:fe(n),why:a,left:h.length,slot:e}),this.at.delete(o),this.uid[e]=-1,this.mate[e]=-1,e<this.n&&this.free[_e(e)].push(e)}_leave(e,a,r,o){let i=[e];a!==void 0&&i.push(a);for(let c of this.folk[this.dist[e]])this.uid[c]>=0&&i.length<6&&o-this.born[c]<17&&(this.pa[c]===this.uid[e]||this.ma[c]===this.uid[e])&&i.push(c);let n=this.dist[e],l=this.ward[12+n];if(l.open?this.folk[l.d].length+l.sure+i.length>l.room:this.firsts.out!==void 0&&!r.yes(.05)){let c=this.ward.filter(m=>m.d>=12&&m.open&&this.folk[m.d].length+m.sure+i.length<=m.room);if(!c.length)return;l=r.weigh(c,m=>(.2+m.trust*m.bread)/(1+.5*H(Ae(m.d-12-n),12-Ae(m.d-12-n))))}let s=l.d,h=i.map(c=>this.name(c));l.open||this._open(l,n,e,o);let d=0;for(let c of i){let m=this._place(l);if(m<0)break;this._shift(c,m,s),this.recall(m,"moved",2.5,s),this.stir(m,f.wonder,.5),this.stir(m,f.pride,.3),d++}d&&this.note("moved",.8+(this.first("out")?8:0),{d:s,from:n,n:h.slice(0,d),many:d})}_shift(e,a,r){let o=(i,n)=>{for(let l=0;l<n;l++)i[a*n+l]=i[e*n+l]};for(let i of[this.uid,this.born,this.mate,this.pa,this.ma,this.kids,this.faith,this.conv,this.rich,this.fame,this.base,this.act,this.hour])i[a]=i[e];o(this.need,I),o(this.feel,x),o(this.trait,B),o(this.view,O),o(this.gene,Q),o(this.skill,M),o(this.fr,6),o(this.fa,6),o(this.W,M*D),this.given[a]=this.given[e],this.sur[a]=this.sur[e],this.trade[a]=this.trade[e],this.mem[a]=this.mem[e],this.mem[e]=[],this.dist[a]=r,this.at.set(this.uid[a],a),this.uid[e]=-1,this.mate[e]=-1,e<this.n&&this.free[_e(e)].push(e)}_open(e,a,r,o){e.open=!0,e.since=o;let i=this.ward[a];e.bread=.45,e.trust=.85,e.share.set(i.share),e.taste.set(i.taste),this.D.key(117,e.d);for(let n=0;n<8;n++)e.taste[n]=C(e.taste[n]+.35*this.D.bell());e.cols=this._colours(this.D),e.name=this.tongue.place(this.D);for(let n=0;n<9&&this.ward.some(l=>l!==e&&l.name.slice(0,3)===e.name.slice(0,3));n++)e.name=this.tongue.place(this.D);e.means=this.D.int(16),this.tongue.lex["ward "+e.d]=[e.name.toLowerCase(),fe(o),1],e.by=this.name(r),this.note("ward",4,{d:e.d,from:a,n:[this.name(r)],name:e.name,v:e.means})}_abroad(e,a,r){let o=this.dist[e],i=this.ward.filter(s=>s.open&&s.d!==o&&this.folk[s.d].length);if(!i.length)return;let n=i[a.int(i.length)],l=this.folk[n.d][a.int(this.folk[n.d].length)];if(!(this.uid[l]<0)){for(let s of this.ideas){if(s.dead)continue;let h=s.ad[o],d=s.ad[n.d];d>h+.1&&a.yes(.25)?s.ad[o]=H(1,h+.03):h>d+.1&&a.yes(.25)&&(s.ad[n.d]=H(1,d+.03))}if(a.yes(.35)){let s=e*6,h=0;for(let d=1;d<6;d++)(this.fa[s+d]<this.fa[s+h]||this.fr[s+d]<0)&&(h=d);(this.fr[s+h]<0||this.fa[s+h]<.35)&&(this.fr[s+h]=this.uid[l],this.fa[s+h]=.35)}this.faith[l]>=0&&this.faith[l]!==this.faith[e]&&this._sway(e,l,a,r,n)}}},{LAWS:io,decree:oo}=ft;for(let t of[Et,Ft,Wt,Dt,Kt,$t,ft])for(let e in t)typeof t[e]=="function"&&(e.startsWith("_")||["wit","brisk","wardName","save","hear","deed","fork"].includes(e))&&Object.defineProperty(Te.prototype,e,{value:t[e],writable:!0});Te.load=t=>gt(Te,t);var Ze=864e5,Ut=6*36e5,Qe=t=>new Date(t).toISOString().slice(0,10),De=t=>Date.parse(t+"T00:00:00Z"),jt=t=>Qe(t-Ut-Ze-3e5),Wa=Qe(we-Ze),so=["January","February","March","April","May","June","July","August","September","October","November","December"],no=t=>`Portal:Current_events/${+t.slice(0,4)}_${so[+t.slice(5,7)-1]}_${+t.slice(8)}`,lo=(t,e=no(t))=>`https://en.wikipedia.org/w/api.php?action=query&curtimestamp=1&prop=revisions&titles=${e}&rvlimit=1&rvstart=${Qe(De(t)+Ze)}T06:00:00Z&rvdir=older&rvprop=content%7Ctimestamp%7Cids&rvslots=main&format=json&formatversion=2&origin=*`,_t=t=>{let e=t.replace(/<ref[\s\S]*?(<\/ref>|\/>)/g,"").replace(/\{\{small\|([^{}]*)\}\}/g,"$1");for(let a=0;a<4;a++)e=e.replace(/\{\{(?:nowrap|lang\|[a-z-]+|ill|interlanguage link)\|([^{}|]*)[^{}]*\}\}/gi,"$1").replace(/\{\{convert\|([\d.,]+)\|([^|{}]+)[^{}]*\}\}/gi,"$1 $2").replace(/\{\{[^{}]*\}\}/g,"");return e.replace(/\[\[(?:[^\]|]*\|)?([^\]|]*)\]\]/g,"$1").replace(/\[https?:\/\/\S+(?:\s[^\]]*)?\]/g,"").replace(/'{2,}/g,"").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/\s+/g," ").replace(/ ([.,;:])/g,"$1").trim()};function ho(t){let e=[],a=[],r="";for(let o of t.slice(0,1e5).replace(/<!--[\s\S]*?-->/g,"").split(`
`)){if(o.length>4e3)continue;let i=/^\s*;?\s*'''\s*([^']+?)\s*(?:'''|$)/.exec(o);if(i&&o.trim()[0]!=="*"){r=i[1],a.length=0;continue}let n=/^(\*+)\s*(.*)$/.exec(o);if(!n||!r)continue;let l=n[1].length,s=[...n[2].matchAll(/\[(https?:\/\/[^\s\]]+)\s+([^\]]*)\]/g)].map(d=>[d[1],_t(d[2]).replace(/^\(|\)$/g,"").trim()]),h=_t(n[2]);if(!s.length||h.length<40){a.length=l,a[l-1]=h;continue}e.push({cat:r,on:a.slice(0,l-1).filter(Boolean).pop()||"",text:h,url:s[0][0],src:s[0][1],many:s.length})}return e}var q=t=>new RegExp("\\b(?:"+t+")","i"),Ha=q("kill|dead\\b|death|dies\\b|die\\b|died|fatal|massacre|bomb|airstrike|missile|shell(?:ing|s)|shoot|gunm|stabb|murder|assassin|terror|hostage|execut|famine|earthquake|tsunami|crash|collaps|drown|victim|casualt|wounded|injur|bodies|genocide|war crime|rape|abus|explosion|wildfire|landslide|flood|sinks|capsiz|tortur|abduct|kidnap"),co=[["space",q("spacecraft|space station|astronaut|cosmonaut|rocket|satellite|orbit|lunar|moon\\b|mars\\b|nasa|spacex|esa\\b|isro|asteroid|comet|telescope|exoplanet|galaxies|starship|falcon 9")],["machine",q("artificial intelligence|\\bAI\\b|robot|chatbot|openai|anthropic|google|microsoft|apple\\b|nvidia|software|cyber|chip|semiconductor|quantum|smartphone|algorithm")],["animals",q("species|whale|elephant|panda|tiger|bird|wildlife|penguin|shark|wolf|wolves|bear\\b|turtle|coral|bees|extinct|animal")],["health",q("vaccin|virus|outbreak|disease|cholera|ebola|measles|influenza|h5n1|hospital|cancer|malaria|epidemic|pandemic|medicine|drug approv|world health")],["climate",q("climate|temperature|heat ?wave|drought|emission|carbon|renewable|hurricane|typhoon|cyclone|storm|snow|blizzard|monsoon")],["feast",q("christmas|new year|easter|eid\\b|diwali|festival|anniversary|wedding|coronation|jubilee|celebrat|ceremony")],["art",q("film|album|novel|book|museum|painting|sculpture|music|singer|actor|actress|director|award|oscar|grammy|nobel|opera|theatre|artist|exhibition|architect")],["game",q("champion|cup\\b|olympic|tournament|league|match|medal|world record|grand prix|marathon|chess|cricket|football|tennis|boxing|race\\b")]],uo=[[/armed|attack/i,"conflict"],[/disaster|accident/i,"disaster"],[/art|cultur/i,"art"],[/business|econom/i,"money"],[/health|environment/i,"health"],[/international|relations/i,"world"],[/law|crime/i,"law"],[/politic|election/i,"power"],[/science|technolog/i,"science"],[/sport/i,"game"],[/religion/i,"feast"]],fo=q("rescu|freed|released|ceasefire|peace|treaty|agree|discover|launch|first time|record|cure|approv|celebrat|reopen|saved|award|wins\\b|win\\b|won\\b|victory|success|recover|donat|return(?:s|ed) home|reunit|protected|legali|open(?:s|ed)\\b|invent|breakthrough|lifts|lifted|ends\\b|[a-z]+-free\\b|no new (?:cases|infections)"),mo=q("ban\\b|bans\\b|sanction|protest|arrest|guilty|sentenc|convict|recession|layoff|strike\\b|shutdown|threat|tension|resign|reject|fail|crisis|scandal|corrupt|fraud|expel|evacuat|suspend|shortage|inflation|hack|leak"),po={conflict:{bind:1,shelter:.8,heal:.8},disaster:{shelter:1,heal:.8,carry:.6},health:{heal:1.2,count:.4},science:{see:.9,count:.7},space:{fly:1.3,see:.8},game:{ring:.7,bind:.4},art:{dream:.9,ring:.5,copy:.4},money:{count:.9,carry:.5,copy:.4},power:{choose:1.1,speak:.6},law:{choose:.8,remember:.6},climate:{shelter:.8,grow:.8},animals:{grow:.8,bind:.6},machine:{count:.9,turn:.8,dream:.5},feast:{ring:.9,shine:.8},death:{remember:1.1,shine:.6},world:{speak:.9,carry:.6}},Pa=[["bridge|tunnel","bind","ladder"],["railway|locomotive|trains\\b|train (?:station|line|crash|driver|service|carr|collision|derail)|metro\\b","carry","whistle"],["ship\\b|ferry|vessel|port\\b|boat","carry","boat"],["aircraft|airline|airport|flight|plane\\b|helicopter|drone","fly","kite"],["vaccin|hospital|surgeon|doctor","heal","needle"],["election|vote|referendum|ballot","choose","coin"],["president|minister|king\\b|queen\\b|parliament","choose","chair"],["talks|summit|meeting|negotiat|statement|letter","speak","letter"],["school|universit|student|teacher","remember","book"],["music|song|singer|concert|album","ring","song"],["film|actor|actress|director|theatre","dream","shadow"],["painting|museum|photograph|archaeolog|ancient|fossil","remember","mirror"],["wheat|rice|harvest|farm|food|bread|grain","grow","loaf"],["nuclear|power plant|electric|solar|energy|oil\\b|gas\\b","shine","lamp"],["snow|rain|storm|flood","shelter","umbrella"],["border|refugee|migrant|asylum","shelter","door"],["bank|trade|tariff|currency|stock|market","count","coin"],["robot|artificial intelligence|\\bAI\\b|computer|chip","count","clock"],["telescope|observ|satellite","see","spyglass"],["tree|forest|garden|flower","grow","seed"],["court|judge|trial|lawsuit","choose","key"],["map\\b|territor|island","see","map"],["bell|church|pope|cathedral|temple|mosque","ring","bell"],["strike\\b|workers|union","bind","drum"],["sleep|dream","dream","pillow"],["fire\\b|volcan|erupt","shelter","broom"],["race\\b|cup\\b|goal|match","ring","drum"]].map(([t,e,a])=>[q(t),e,a]),go={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,dozens:30,hundreds:300,thousands:3e3},Ia=t=>{let e=7;for(let a=0;a<t.length;a++)e=G(e,t.charCodeAt(a),a&255);return e};function wo(t){let e=t.text,a=e+" "+t.on,r=(uo.find(m=>m[0].test(t.cat))||[0,"world"])[1],o=r==="conflict"||r==="disaster"||Ha.test(e);if(!o||r==="science"||r==="health"){let m=co.find(p=>p[1].test(e));m&&!(r==="power"&&m[0]==="feast")&&(r=m[0])}o&&r!=="conflict"&&r!=="disaster"&&r!=="law"&&/\bdies\b|death of|died/i.test(e)&&(r="death");let i=0;for(let m of e.matchAll(/([\d,]+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|dozens|hundreds|thousands)(?: [a-z-]+){0,3} (?:people |others |persons )?(?:is|are|were|was|have been|has been)? ?(?:killed|dead|die)/gi))i+=go[m[1].toLowerCase()]||+m[1].replace(/,/g,"")||0;let n=(e.match(new RegExp(fo.source,"gi"))||[]).length,l=(e.match(new RegExp(mo.source,"gi"))||[]).length,s=o?-C(.45+.09*Pe(1+i),0,1):C(.12+.3*n-.28*l+(r==="space"||r==="art"||r==="game"||r==="animals"?.18:0),-.6,1),h={...po[r]},d;for(let[m,p,S]of Pa)m.test(e)&&(h[p]=Math.max(h[p]||0,.8),d||=S);let c=!o&&/\b(?:bans?|banned|banning|prohibits?|prohibited|forbids?|forbidden|outlaws?|outlawed)\b/i.test(e);return{id:Ia(t.text)>>>1,t:r,...c?{no:1}:{},tone:+s.toFixed(2),grave:o?1:0,w:+C(.32+.05*Math.min(5,t.many)+(o?.05*Pe(1+i):.1*n)+Math.min(.15,e.length/1600),.2,1).toFixed(2),p:h,thing:d}}function yo(t){let e=ho(t).map(n=>({...n,it:wo(n)})),a=[],r={},o=0,i=n=>Math.round(n.it.w*100)+(n.it.tone>.2?25:0);e.sort((n,l)=>i(l)-i(n)||n.it.id-l.it.id);for(let n=1;n<4&&a.length<8;n++)for(let l of e){if(a.length>=8||a.includes(l))continue;let s=l.it.t;(r[s]||0)>=n||l.it.grave&&o>=3||l.on&&a.some(h=>h.on===l.on)||(r[s]=(r[s]||0)+1,l.it.grave&&o++,a.push(l))}return a.sort((n,l)=>(G(n.it.id,5)>>>0)-(G(l.it.id,5)>>>0)).map(({cat:n,on:l,text:s,url:h,src:d,it:c})=>({...c,cat:n,on:l,text:s,url:h,src:d}))}var ko=q("murder|nazi|abort|sepsis|strike|rape|raping|racis|slave|slavery|terror|wives|extremis|war\\b|wars\\b|kill|suicid|porn|sex|abduct|prison|death|dead|died|dies|divorc|resign|scandal|assault|abuse|genocide|holocaust|politician|parliament|senator|israel|palestin|russia|ukrain|gaza|iran\\b|execut|hang(?:ed|ing)|cancer|disease|racial|lynch|colonial|communis|fascis|trump|biden|putin|elected|election|bollocks|shit|fuck|bastard|bitch|arse\\b|piss|crap\\b|whore|slut|nude|naked|erotic");function bo(t){let e=[];for(let a of t.slice(0,1e5).split(`
`)){if(a.length>4e3)continue;let r=/^\*\s*\.\.\.\s*that\b\s*(.*)$/.exec(a.trim());if(!r)continue;let o=/'''[^\[]*\[\[([^\]|]+)/.exec(r[1])||/\[\[([^\]|]+)/.exec(r[1]),i=_t(r[1].replace(/''\([^)]*pictured[^)]*\)''/g,"").replace(/\([^)]*pictured[^)]*\)/g,"").replace(/\{\{-\?\}\}/g,"?")).replace(/\?+$/,"").replace(/^, /,"").trim();if(i.length<30||i.length>210||ko.test(i)||Ha.test(i))continue;let n={see:.5,dream:.6},l,s=0;for(let[h,d,c]of Pa)h.test(i)&&(n[d]=1,l||=c,s++);e.push({id:Ia(i)>>>1,t:"curious",tone:.35,grave:0,w:+(.38+.08*Math.min(2,s)).toFixed(2),p:n,thing:l,cat:"Did you know",on:o?o[1]:"",text:i,url:"https://en.wikipedia.org/wiki/"+encodeURIComponent((o?o[1]:"Main Page").replace(/ /g,"_")),src:"Wikipedia"})}return e.sort((a,r)=>r.w-a.w||a.id-r.id).slice(0,3)}function Na(t,e){let a=$e(De(t)+Ze+Ut)+900,r=Math.floor(84600/Math.max(1,e.length));return e.map((o,i)=>[a+i*r+(G(o.id,i)>>>0)%Math.max(1,Math.floor(r*.7)),o])}var vo=(t,e)=>{let a=t?yo(t):[],r=e?bo(e):[],o=[];for(;a.length||r.length;)a.length&&o.push(a.shift()),a.length&&o.push(a.shift()),r.length&&o.push(r.shift());return o},Ra=t=>({id:t.id,t:t.t,tone:t.tone,grave:t.grave,w:t.w,p:t.p,thing:t.thing,...t.no?{no:1}:{}});async function Da(t,e){let a=async r=>{let o=await fetch(lo(t,r),{signal:e,credentials:"omit",referrerPolicy:"no-referrer"});if(!o.ok)throw 0;let i=await o.json();if(!i?.query||Date.parse(i.curtimestamp)<De(t)+Ze+Ut)throw 0;return i.query.pages?.[0]?.revisions?.[0]};try{let[r,o]=await Promise.all([a(),a("Template:Did_you_know")]);return{rev:[r?.revid||0,o?.revid||0],L:vo(r?.slots.main.content,o?.slots.main.content)}}catch{return null}}var Ga={"2026-12-24":{rev:[1393232873,1393196256],L:[{id:1137781563,t:"machine",no:1,tone:.14,grave:0,w:.61,p:{count:.9,turn:.8,dream:.5,choose:.8},thing:"clock",cat:"Law and crime",on:"",text:"The district court in Amsterdam, Netherlands, bans sales of Meta smart glasses in the country over privacy concerns and prohibits the company from using recordings of Dutch residents to train artificial intelligence models.",url:"https://edition.cnn.com/2026/12/24/europe/dutch-court-meta-smart-glasses-intl",src:"CNN"},{id:882737847,t:"disaster",tone:-.45,grave:1,w:.47,p:{shelter:1,heal:.8,carry:.6},thing:"umbrella",cat:"Disasters and accidents",on:"2026 Kinshasa floods",text:"The death toll from significant flooding in recent days across Kinshasa, Democratic Republic of the Congo, rises to 115, with 12 others reported missing.",url:"https://english.news.cn/20261225/7b6a9830586d4c10b451ffe880f4228c/c.html",src:"Xinhua"},{id:350342652,t:"curious",tone:.35,grave:0,w:.54,p:{see:1,dream:.6,bind:1},thing:"ladder",cat:"Did you know",on:"Christmas Island red crab migration",text:"a five-metre-high (16 ft) bridge was built in 2015 for use by Christmas Island red crabs during their annual migration",url:"https://en.wikipedia.org/wiki/Christmas_Island_red_crab_migration",src:"Wikipedia"},{id:2002075934,t:"law",tone:-.6,grave:0,w:.49,p:{choose:.8,remember:.6},thing:"key",cat:"Law and crime",on:"2026 intrusion at the Embassy of China, Tokyo",text:"The Tokyo District Court in Japan sentences a former army officer to 18 months in prison, suspended for four years, for unlawfully entering the Chinese embassy in Tokyo and threatening its diplomats.",url:"https://www.rfi.fr/en/international-news/20261224-suspended-sentence-for-japanese-patriot-who-stormed-china-embassy",src:"AFP via RFI"},{id:1681935074,t:"law",tone:.12,grave:0,w:.49,p:{choose:.8,remember:.6},cat:"Law and crime",on:"",text:"In Singapore, the personal information of 1.1 million NHG Health customers was accessed without authorisation, including their names, contact details, and National Registration Identity Card numbers.",url:"https://www.channelnewsasia.com/singapore/nhg-cybersecurity-incident-personal-data-synpaxe-6735791",src:"CNA"},{id:23258624,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,grow:1},thing:"loaf",cat:"Did you know",on:"Farmers Santa Parade",text:"Santa parachuted from an aeroplane during the 1937 Farmers Santa Parade, and almost hit a glass roof",url:"https://en.wikipedia.org/wiki/Farmers_Santa_Parade",src:"Wikipedia"},{id:585607843,t:"conflict",tone:-.63,grave:1,w:.54,p:{bind:1,shelter:.8,heal:.8},cat:"Armed conflicts and attacks",on:"Aftermath of the Syrian civil war",text:"At least three people are killed and seven others are injured in a car bombing in Mezzeh, Damascus, Syria.",url:"https://www.aljazeera.com/news/2026/12/24/several-injured-in-car-explosion-in-the-syrias-damascus",src:"Al Jazeera"},{id:1119838558,t:"law",tone:-.16,grave:0,w:.52,p:{choose:.8,remember:.6},thing:"coin",cat:"Law and crime",on:"",text:"The Hong Kong Court of Final Appeal grants eleven pro-democracy activists permission to appeal their 2024 convictions for conspiracy to commit subversion in connection with their involvement in an unofficial primary election in 2020.",url:"https://www.afp.com/en/11-hong-kong-democracy-activists-cleared-appeal-convictions",src:"AFP"},{id:195046108,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,ring:1},thing:"song",cat:"Did you know",on:"Christmas Unicorn",text:'Sufjan Stevens dressed up as a unicorn when performing his song "Christmas Unicorn" live',url:"https://en.wikipedia.org/wiki/Christmas_Unicorn",src:"Wikipedia"},{id:5768408,t:"conflict",tone:-.68,grave:1,w:.58,p:{bind:1,shelter:.8,heal:.8},cat:"Armed conflicts and attacks",on:"Iraq in the 2026 Iran war",text:"Five people are killed after airstrikes against two vehicles targeting Kata'ib Hezbollah militants in Jurf al-Sakhar, Iraq.",url:"https://www.aljazeera.com/news/2026/12/24/drone-strikes-hit-vehicles-in-former-kataib-hezbollah-stronghold-in-iraq",src:"Al Jazeera"}]},"2026-12-25":{rev:[1393346385,1393333090],L:[{id:470096922,t:"conflict",tone:-.45,grave:1,w:.57,p:{bind:1,shelter:.8,heal:.8,ring:.8},thing:"bell",cat:"Armed conflicts and attacks",on:"2026 Bangladesh political violence",text:"A local Bangladesh Nationalist Party leader is killed and over 50 others, including MP Sarowar Alamgir, an Upazila Nirbahi Officer, and seven police, are injured in clashes over the reopening of a mosque in Fatikchhari Upazila, Chattogram District, leading authorities to impose Section 144.",url:"https://www.tbsnews.net/bangladesh/bnp-leader-killed-ctg-2-mp-among-over-50-hurt-fatikchhari-mosque-clash-section-144",src:"The Business Standard"},{id:720528425,t:"conflict",tone:-.45,grave:1,w:.52,p:{bind:1,shelter:.8,heal:.8},thing:"door",cat:"Armed conflicts and attacks",on:"Sudanese civil war",text:"The Sudanese Armed Forces defeats a cross-border attack from Ethiopia by the Rapid Support Forces and claims to have killed and wounded dozens of militants.",url:"https://www.aljazeera.com/news/2026/12/25/sudan-says-army-clashing-with-rsf-fighters-who-crossed-border-from-ethiopia",src:"Al Jazeera"},{id:346493698,t:"curious",tone:.35,grave:0,w:.54,p:{see:.5,dream:1,ring:1},thing:"shadow",cat:"Did you know",on:"Belle Gordon",text:"champion female boxer Belle Gordon starred in a lost film directed by Thomas Edison",url:"https://en.wikipedia.org/wiki/Belle_Gordon",src:"Wikipedia"},{id:328041098,t:"disaster",tone:-.74,grave:1,w:.69,p:{shelter:1,heal:.8,carry:.6,bind:.8},thing:"drum",cat:"Disasters and accidents",on:"",text:"At least eight workers are killed and several others are feared trapped following an explosion at an illegal rat-hole coal mine in East Jaintia Hills district, Meghalaya, India.",url:"https://www.newindianexpress.com/india/2026/Dec/25/meghalaya-illegal-coal-mine-blast",src:"The New Indian Express"},{id:1717319206,t:"curious",tone:.35,grave:0,w:.54,p:{see:.5,dream:1,grow:1},thing:"shadow",cat:"Did you know",on:"E.Y.E.S. of Mars",text:"Fred Patten questioned how the artificial forest in E.Y.E.S. of Mars could survive without technology, given the film's rejection of technology",url:"https://en.wikipedia.org/wiki/E.Y.E.S._of_Mars",src:"Wikipedia"},{id:944613779,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,choose:1},thing:"chair",cat:"Did you know",on:"Dermot Murnaghan",text:'a serving European president once told his cameraman to tell Dermot Murnaghan to "shut up" on live TV',url:"https://en.wikipedia.org/wiki/Dermot_Murnaghan",src:"Wikipedia"}]}};var{max:Ao,floor:Ka}=Math,K=86400,za=()=>performance.now(),Ya=new URLSearchParams(typeof location>"u"?"":location.search),To=t=>ge[t]||["","","",0],qa=async(t,e)=>new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(e)).arrayBuffer()),$a=t=>typeof CompressionStream>"u"?t:qa(t,new CompressionStream("gzip")),Ja=t=>t[0]===31&&t[1]===139?qa(t,new DecompressionStream("gzip")):t;var So=async t=>JSON.parse(new TextDecoder().decode(await Ja(new Uint8Array(t)))),he=class t{constructor(e){this.name=e,this.mem=new Map}static open(){return t.db||=new Promise(e=>{try{let a=indexedDB.open("smallhours.life",1);a.onupgradeneeded=()=>a.result.createObjectStore("p"),a.onsuccess=()=>{let r=a.result;r.onclose=r.onversionchange=()=>{r.close(),t.db=null},t.db=Promise.resolve(r),e(r)},a.onerror=()=>e(null),setTimeout(()=>e(null),3e3)}catch{e(null)}})}async _do(e,a){let r=await t.open();if(r)return new Promise(o=>{try{let i=r.transaction("p",e),n=a(i.objectStore("p"));i.oncomplete=()=>o(n?.result),i.onerror=i.onabort=()=>o(void 0)}catch{o(void 0)}})}async get(e){return e=this.name+e,this.mem.get(e)??this._do("readonly",a=>a.get(e))}async set(e,a){e=this.name+e;let r=await this._do("readwrite",o=>o.put(a,e));return await t.open()||this.mem.set(e,a),r}async del(e){return e=this.name+e,this.mem.delete(e),this._do("readwrite",a=>a.delete(e))}async keys(e){return e=this.name+e,(await this._do("readonly",r=>r.getAllKeys(IDBKeyRange.bound(e,e+"\uFFFF")))||[...this.mem.keys()].filter(r=>r.startsWith(e))).map(r=>String(r).slice(e.length))}},Vt=0,_a=0,Ua=async t=>{if(Vt>1&&za()-_a<3e5)throw 0;try{let e=await(await fetch(t,{signal:AbortSignal.timeout?.(4e4)})).arrayBuffer();return Vt=0,e}catch(e){throw/Timeout|Abort/.test(e?.name)&&(Vt++,_a=za()),e}},ja={list:null,async pages(){if(this.list)return this.list;let t=globalThis.__PAGES||{},e=Object.keys(t).map(a=>({d:+a,get:async()=>Uint8Array.from(atob(t[a]),r=>r.charCodeAt(0))}));if(typeof location<"u"&&/^http/.test(location.protocol)&&!Ya.has("offline"))try{let a=await fetch("life/index.json",{signal:AbortSignal.timeout?.(5e3),cache:"no-cache"});if(a.ok){let r=await a.json();for(let o of r.pages||[])e.push({d:o,get:async()=>new Uint8Array(await Ua(`life/page-${o}.bin`))});this.days=new Set(r.days||[])}}catch{}return this.list=e},async day(t){if(!this.days?.has(t))return null;try{return new Uint8Array(await Ua(`life/day-${t}.bin`))}catch{return null}}},Va=t=>t.length?(G(t[0].k,t[0].at||0,[...t[0].kind].reduce((e,a)=>e*31+a.charCodeAt(0)|0,7),5)>>>0).toString(36):"",Eo=(t,e,a)=>{let r=0;for(let o=t.todo.length-1;o>=0&&r<60;o--){let i=t.todo[o];if(!(!i.news||i.k>a)){if(i.news.id===e)return!0;r++}}for(let o=t.heard.length-1;o>=0&&r<60;o--,r++)if(t.heard[o].id===e)return!0;return!1},yt=class t{constructor(e,a,r=[]){this.name=e,this.host=a,this.deeds=r,this.id=e==="mine"?Va(r):"",this.common=new he("all/"),this.drawer=e==="mine"?new he(`mine/${this.id}/`):this.common,this.L=null,this.log=[],this.works=new Map,this.homes=new Map,this.ideas=new Map,this.hist=new Map,this.days=new Map,this.gaps=new Set,this.guess=!1,this.papers="",this.teller=null,this.bound=e!=="dream"&&e!=="aside"}get fork(){return this.deeds.length?Ka(this.deeds[0].k/K):1/0}async open(e,{fresh:a=!1}={}){let r=null,o=0;if(!a){let i=[],n=this.name==="mine",l=n?this.deeds[0]?.k??1/0:1/0;for(let s of(await this.common.keys("page/")).map(Number))s*K<=l&&i.push({d:s,get:()=>this.common.get("page/"+s),del:()=>this.common.del("page/"+s)});for(let s of await ja.pages())s.d*K<=l&&!i.some(h=>h.d===s.d)&&i.push({...s,shelf:1});if(n)for(let s of(await this.drawer.keys("page/")).map(Number))s*K>l&&i.push({d:s,get:()=>this.drawer.get("page/"+s),del:()=>this.drawer.del("page/"+s)});for(let s of i.filter(h=>h.d*K<=e).sort((h,d)=>d.d-h.d||(h.shelf||0)-(d.shelf||0)))try{r=Te.load(await Ja(new Uint8Array(await s.get()))),o=s.d;break}catch{r=null,s.del?.()}r&&(await Promise.all(Array.from({length:o},async(s,h)=>{let d=await(h<this.fork?this.common:this.drawer).get("day/"+h)||(h<this.fork?await ja.day(h):null);try{return d?await So(d):null}catch{return null}}))).forEach((s,h)=>{s?this._file(h,s):this.gaps.add(h)})}r||=new Te({names:To}),this.L=r,this.hook(r),this.gaps.size&&this.gather(),r.todo=r.todo.filter(i=>i.news);for(let i of this.deeds)i.k>=r.k&&r.deed(i.kind,i,i.k);return this}hook(e){e.paper=this.host.news;let a=this;this.teller=Object.create(e,{work:{value:r=>e.work(r)||a.works.get(r)},idea:{value:r=>e.idea(r)||a.ideas.get(r)}}),e.onnight=(r,o)=>this._night(r,o),e.onpast=(r,o)=>{for(let i of o.works)this.works.set(i.id,i);for(let i of o.homes)this.homes.set(i.id,i);for(let i of o.ideas||[])this.ideas.set(i.id,i)}}async news(e){let a=this.L,r=this.host,o=Ao(De(Wa),we+Ka(a.k/K)*K*1e3-2*K*1e3),i=De(jt(we+e*1e3)),n=[];for(let d=o;d<=i;d+=K*1e3)n.push(Qe(d));let l=0,s=[...n],h=async d=>{if(r.sheets.has(d))return;let c=Ga[d]||await this.common.get("news/"+d);if(!c&&!Ya.has("offline")&&globalThis.navigator?.onLine!==!1)try{c=await Da(d,AbortSignal.timeout?.(9e3)),c&&d<=jt(Date.now())&&this.common.set("news/"+d,c)}catch{c=null}if(!c){l++;return}let m=Na(d,c.L);for(let[,p]of m)r.news.set(p.id,{...p,day:d});r.sheets.set(d,m)};await Promise.all(Array.from({length:8},async()=>{for(;s.length;)await(l>7?Promise.all(s.splice(0).map(h)):h(s.shift()))}));for(let d of n)for(let[c,m]of r.sheets.get(d)||[])c>a.k&&(Eo(a,m.id,c)||a.hear(Ra(m),c));return this.guess=l>0,this.papers=n.at(-1),l}_night(e,a){this.gather(e);let r=a*24,o=r+24,i={log:e.log.filter(h=>h.y>=r&&h.y<o),works:e.works.filter(h=>h.y0<o&&(h.y0>=r||h.y1>=r&&h.y1||h.gone>=r)),homes:e.homes.filter(h=>h.y>=r||h.gone&&h.gone>=r),hist:e.hist.filter(h=>h[0]>=r&&h[0]<o),ages:e.ages,ideas:e.ideas.filter(h=>h.dead&&h.dead>=r&&h.dead<o),guess:this.guess};if(this.days.set(a,i),this.host.tell("night",a),this.guess||!this.bound)return;let n=JSON.stringify(i),l=a<this.fork?this.common:this.drawer,s=(a+1)*K<=(this.deeds[0]?.k??1/0)?this.common:this.drawer;setTimeout(async()=>{let h=e.page;if(await l.set("day/"+a,await $a(new TextEncoder().encode(n))),h&&e.pageday===a+1){await s.set("page/"+(a+1),await $a(h));for(let d of(await s.keys("page/")).map(Number))d<a-1&&d%28&&!(d>a-28&&d%7===0)&&s.del("page/"+d)}},0),e.pageday=a+1}_file(e,a){this.days.set(e,a);for(let r of a.log)this.log.push(r);for(let r of a.works)this.works.set(r.id,r);for(let r of a.homes)this.homes.set(r.id,r);for(let r of a.hist)this.hist.set(r[0],r);for(let r of a.ideas||[])this.ideas.set(r.id,r)}gather(e=this.L){let a=this.log.length?this.log[this.log.length-1].y:-1;for(let r of e.log)(r.y>a||r.y===a&&!this.log.includes(r))&&this.log.push(r);for(let r of e.works)this.works.set(r.id,r);for(let r of e.homes)this.homes.set(r.id,r);for(let r of e.hist)this.hist.has(r[0])||this.hist.set(r[0],r)}leave(e){this.name="mine",this.deeds=e,this.id=Va(e),this.drawer=new he(`mine/${this.id}/`)}copy(e,a){let r=new t(e,this.host,[...this.deeds]);r.log=[...this.log];for(let o of["works","homes","ideas","hist","days"])r[o]=new Map(this[o]);return r.gaps=this.gaps,r.guess=this.guess,r.papers=this.papers,r.L=a,r.hook(a),r}async tear(e){for(let a of await this.drawer.keys("page/"))+a*K>e&&await this.drawer.del("page/"+a);for(let a of await this.drawer.keys("day/"))(+a+1)*K>e&&await this.drawer.del("day/"+a)}};var re=Be.resolve(process.argv[2]&&!process.argv[2].startsWith("--")?process.argv[2]:".","life"),Yt=t=>{let e=process.argv.indexOf("--"+t);return e>0?process.argv[e+1]:void 0};j.mkdirSync(re,{recursive:!0});var Mo=globalThis.fetch;globalThis.fetch=(t,e={})=>Mo(t,{...e,headers:{...e.headers||{},"User-Agent":"small-hours-keeper/1.0 (two small requests a day)"}});var Jt=t=>{let e=/^all\/(page|day)\/(\d+)$/.exec(t);if(e)return Be.join(re,`${e[1]}-${e[2]}.bin`);let a=/^all\/news\/([\d-]+)$/.exec(t);return a?Be.join(re,`news-${a[1]}.json`):null},qt=0;he.prototype.get=async function(t){let e=Jt(this.name+t);if(!e||!j.existsSync(e))return;let a=j.readFileSync(e);return e.endsWith(".json")?JSON.parse(a):new Uint8Array(a)};he.prototype.set=async function(t,e){let a=Jt(this.name+t);if(a){qt++;try{let r=a+".new";j.writeFileSync(r,a.endsWith(".json")?JSON.stringify(e):e),j.renameSync(r,a)}finally{qt--}}};he.prototype.del=async function(t){let e=Jt(this.name+t);e&&j.existsSync(e)&&j.unlinkSync(e)};he.prototype.keys=async function(t){let e=/^all\/(page|day)\/$/.exec(this.name+t);return e?j.readdirSync(re).map(a=>new RegExp(`^${e[1]}-(\\d+)\\.bin$`).exec(a)?.[1]).filter(Boolean):[]};var Za=t=>new Promise(e=>setTimeout(e,t)),Qa=()=>{let t=j.readdirSync(re),e=a=>t.map(r=>new RegExp(`^${a}-(\\d+)\\.bin$`).exec(r)?.[1]).filter(Boolean).map(Number).sort((r,o)=>r-o);return{pages:e("page"),days:e("day")}},Co=Yt("at")?$e(Date.parse(Yt("at"))):$e(Date.now()),et=Math.floor(Co/K)*K,Fo=Date.now();et<K&&(console.log("The first day is not over yet. Come back after midnight (UTC)."),process.exit(0));var Lo={news:new Map,sheets:new Map,tell(){}},Xe=new yt("all",Lo);await Xe.open(et);var Xa=Xe.L.k;Xa>=et&&(j.writeFileSync(Be.join(re,"index.json"),JSON.stringify(Qa())),console.log("Everything is bound already, up to day",et/K),process.exit(0));var kt=0;for(let t=(Math.floor(Xa/K)+1)*K;t<=et;t+=K){if(kt=await Xe.news(t),kt&&!Yt("without")){console.log(`${kt} ${kt>1?"papers are":"paper is"} missing for day ${t/K}. Nothing was bound; try again later.`),process.exitCode=1;break}Xe.L.run(t+1);for(let r=0;r<400&&!j.existsSync(Be.join(re,`page-${t/K}.bin`));r++)await Za(25);for(;qt;)await Za(10);let e=Xe.L,a=e.hist.at(-1);console.log(`day ${t/K} (${new Date(we+t*1e3).toISOString().slice(0,10)}): year ${t/3600}, ${e.at.size} people, ${e.works.filter(r=>r.y1&&!r.gone).length} buildings, ${e.ships.length} ships`)}j.writeFileSync(Be.join(re,"index.json"),JSON.stringify(Qa()));var Oo=j.readdirSync(re).reduce((t,e)=>t+j.statSync(Be.join(re,e)).size,0);console.log(`${((Date.now()-Fo)/1e3).toFixed(1)} s, ${(Oo/1048576).toFixed(1)} MB in ${re}`);
