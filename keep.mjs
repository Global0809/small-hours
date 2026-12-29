// Small Hours, the keeper. node keep.mjs . (once a day; see README.md)
var bo=Object.defineProperty;var Ne=(t,e)=>{for(var a in e)bo(t,a,{get:e[a],enumerable:!0})};import ie from"node:fs";import je from"node:path";var Wt=new Float64Array(2100);{let t=1;for(let e=0;e<=1023;e++)Wt[e+1050]=t,t*=2;t=1;for(let e=0;e>=-1050;e--)Wt[e+1050]=t,t/=2}var ot=t=>{if(t<-700)return 0;t>700&&(t=700);let e=Math.floor(t*1.4426950408889634+.5),a=t-e*.6931471805599453;return(1+a*(1+a*(.5+a*(.16666666666666666+a*(.041666666666666664+a*(.008333333333333333+a*(.001388888888888889+a*.0001984126984126984)))))))*Wt[e+1050]},Xe=t=>{if(!(t>0))return-1050;let e=0;for(;t>=2;)t/=2,e++;for(;t<1;)t*=2,e--;let a=(t-1)/(t+1),i=a*a;return e+2.8853900817779268*a*(1+i*(1/3+i*(1/5+i*(1/7+i*(1/9+i*(1/11+i*(1/13+i/15)))))))};var Ga=6.283185307179586,ue=t=>{t-=Math.floor(t/Ga+.5)*Ga,t>1.5707963267948966?t=3.141592653589793-t:t<-1.5707963267948966&&(t=-3.141592653589793-t);let e=t*t;return t*(1+e*(-1/6+e*(1/120+e*(-1/5040+e*(1/362880+e*(-1/39916800+e/6227020800))))))},le=t=>ue(t+1.5707963267948966);var N=(t,e=0,a=0,i=0)=>{let o=Math.imul(t^2654435769,2246822507);return o=Math.imul(o^o>>>15^e,3266489909),o=Math.imul(o^o>>>13^a,668265263),o=Math.imul(o^o>>>16^i,374761393),o^o>>>15},Ge=class{constructor(e=1){this.seed=e|0,this.s=N(e|0)}key(e,a=0,i=0){return this.s=N(this.seed,e,a,i),this}r(){let e=this.s=this.s+1831565813|0;return e=Math.imul(e^e>>>15,1|e),e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}int(e){return Math.floor(this.r()*e)}range(e,a){return e+(a-e)*this.r()}pick(e){return e[Math.floor(this.r()*e.length)]}yes(e){return this.r()<e}bell(){return(this.r()+this.r()+this.r()+this.r()-2)*1.7320508}weigh(e,a=i=>i){let i=0;for(let r of e)i+=Math.max(0,a(r));if(!(i>0))return e[this.int(e.length)];let o=this.r()*i;for(let r of e)if(o-=Math.max(0,a(r)),o<=0)return r;return e[e.length-1]}shuffle(e){for(let a=e.length-1;a>0;a--){let i=this.int(a+1);[e[a],e[i]]=[e[i],e[a]]}return e}};var Io="p t k b d g m n l r s f v h z sh ch w y".split(" "),Mo="a e i o u".split(" ");var Lo=[[/k(?=[aou])/g,"h","the k at the front of words has gone soft"],[/p/g,"f","the young have begun to say f for p"],[/t(?=i)/g,"s","ti has become si, and nobody can hear the difference except the old"],[/b/g,"v","b is now v, unless you are angry"],[/d(?=[aeiou])/g,"l","d has worn down to l"],[/sh/g,"s","sh is thought old-fashioned"],[/ch/g,"sh","ch has softened"],[/g/g,"y","g has almost gone"],[/([aeiou])\1/g,"$1","long vowels are being cut short"],[/([aeiou][^aeiou]+)[aeiou]$/g,"$1","they have stopped finishing their words"],[/u/g,"o","u and o have fallen together"],[/e(?=[^aeiou])/g,"i","e is on its way to i"],[/r$/g,"","the last r is dropped, as if too heavy to carry"],[/^h/g,"","h is no longer worth the breath"],[/z/g,"s","nobody buzzes any more"],[/ai/g,"e","ai is now one sound"],[/w/g,"v","w has sharpened"]],jt=t=>t.charAt(0).toUpperCase()+t.slice(1),Ya=t=>t.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy]+$)?/gi)||[t],Ye=class t{constructor(e){let a=(n,h)=>e.shuffle(n.split(" ")).slice(0,h),i=a("l m n r v",4),o=a("t k p d b",3),r=a("s sh h f ch",2),s=a("y w g z",1);this.c=[i[0],o[0],i[1],r[0],o[1],i[2],i[3],o[2],r[1],s[0]],this.v=e.shuffle([...Mo]).slice(0,4+e.int(2));let l=this.v.indexOf("a");(l>1||l<0)&&(this.v[l<0?0:l]=this.v[0],this.v[0]="a"),this.mid=a("l r w y",1),this.coda=a("n l r m s",2+e.int(2)),this.open=e.range(.7,.86),this.len=e.range(1.5,2),this.last=e.yes(.5),this.join=e.pick(["","","a","-"]),this.order=e.pick(["SOV","SVO","VSO","OSV"]),this.lex={},this.worn=[],this.many=this.beat(e),this.not=this.beat(e)}beat(e,a){let i=this.c,o=i[e.weigh(i.map((l,n)=>n),l=>1/(l+1.6))],r=this.v,s=r[e.weigh(r.map((l,n)=>n),l=>1/(l+1.3))];return(a&&e.yes(.14)?"":o+(/^[ptkbdg]$/.test(o)&&e.yes(.13)?e.pick(this.mid):""))+s+(e.yes(1-this.open)?e.pick(this.coda):"")}word(e,a=0){a||=Math.max(1,Math.round(this.len+e.range(-.9,.9)));let i="";for(let o=0;o<a;o++)i+=this.beat(e,!o);return i.length<2&&(i+=this.beat(e)),i.replace(/([^aeiou])\1+/g,"$1").slice(0,11)}say(e,a,i=0){let o=this.lex,r=o[e];if(r)return r[2]++,r[0];let s=e.split(" "),l;if(s.length>1){let n=s.map(h=>this.say(h,a,i));this.last||n.reverse(),l=(this.join==="a"?n.map(h=>h.replace(/[aeiou]$/,"")).join("a"):n.join(this.join)).slice(0,13).replace(/-$/,"")}else for(let n=0;n<9&&(l=this.word(a),!!Object.values(o).some(h=>h[0]===l));n++);return o[e]=[l,Math.floor(i),1],l}tell(e,a,i){let[o,r,s,l]=e,n={S:o&&this.say(o,a,i),V:r&&this.say(r,a,i)+(l?" "+this.not:""),O:s&&this.say(s,a,i)};return[...this.order].map(h=>n[h]).filter(Boolean).join(" ")}wear(e,a){let i=Lo.filter(l=>!this.worn.some(n=>n[1]===l[2]&&a-n[0]<260)&&Object.values(this.lex).filter(n=>n[0].search(l[0])>=0).length>3);if(this.c.length<9&&e.yes(.5)||!i.length){let l=Io.filter(h=>!this.c.includes(h));if(!l.length)return null;let n=e.pick(l);return this.c.splice(1+e.int(4),0,n),this.worn.push([Math.floor(a),"+"+n]),{n:0,why:"+"+n,ex:null}}let o=e.pick(i),r=0,s=null;for(let l in this.lex){let n=this.lex[l],h=n[0].replace(o[0],o[1]);h!==n[0]&&h.length>1&&((!s||l.length<s[2].length)&&(s=[n[0],h,l]),n[0]=h,r++)}return this.c.length>7&&(this.c=this.c.map(l=>(l+"a").replace(o[0],o[1]).slice(0,-1)||l).filter((l,n,h)=>h.indexOf(l)===n)),r?(this.worn.push([Math.floor(a),o[2]]),{n:r,why:o[2],ex:s}):null}blend(e,a,i){let o=Ya(e),r=Ya(a),s=o.slice(0,Math.max(1,Math.ceil(o.length/2))).join("")+r.slice(-Math.max(1,Math.floor(r.length/2))).join("");return s=s.toLowerCase().replace(/([a-z])\1\1/g,"$1$1").replace(/^[^a-z]+/,""),s.length<3&&(s+=this.v[0]+"n"),jt(s.slice(0,9))}name(e){let a="";for(let i=0;i<6&&a.length<4;i++)a=this.word(e,2+(e.yes(.35)?1:0));return jt(a.slice(0,9))}place(e){let a="";for(let i=0;i<8&&(a.length<5||a.length>9);i++)a=this.word(e,2+(e.yes(.6)?1:0))+(e.yes(.3)?e.pick(["n","ra","l","mi","th","sha"]):"");return jt(a.slice(0,10))}save(){let{c:e,v:a,mid:i,coda:o,open:r,len:s,last:l,join:n,order:h,lex:A,worn:d,many:g,not:w}=this;return{c:e,v:a,mid:i,coda:o,open:r,len:s,last:l,join:n,order:h,lex:A,worn:d,many:g,not:w}}static from(e){return Object.assign(Object.create(t.prototype),e)}};var Se=`Benedikta;Pinion;;19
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
`).map(t=>t.split(";"));var re=["shine","ring","turn","carry","remember","count","grow","fly","heal","copy","see","choose","speak","dream","shelter","bind"],C=Object.fromEntries(re.map((t,e)=>[t,e])),rt={lamp:{shine:2},bell:{ring:2},wheel:{turn:2},basket:{carry:1},book:{remember:2},knot:{count:1,bind:1},seed:{grow:2},kite:{fly:2},teacup:{heal:1},mirror:{see:1,copy:1},spyglass:{see:2},key:{turn:1,choose:1},letter:{speak:1,carry:1},song:{ring:1,remember:1},pillow:{dream:2},umbrella:{shelter:2},thread:{bind:2},boat:{carry:2},ladder:{carry:1,see:1},stamp:{copy:2},coin:{choose:1,count:1},shadow:{copy:1,dream:1},clock:{count:2,turn:1},loaf:{heal:1,grow:1},chair:{shelter:1},door:{choose:1,bind:1},hat:{shelter:1,speak:1},needle:{heal:1,bind:1},feather:{fly:1,choose:1},bubble:{fly:1,shine:1},drum:{ring:1,bind:1},broom:{turn:1},map:{remember:1,see:1},whistle:{ring:1,speak:1},candle:{shine:1,dream:1},puppet:{speak:1,copy:1},button:{choose:1,bind:1},pipe:{carry:1,ring:1}},So=`shine ring|hums in the colour it is shining|you can hear in the dark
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
shelter bind|roofs the whole street over, so that nobody need go home|puts four families under one blanket`,Oa={};for(let t of So.split(`
`)){let[e,...a]=t.split("|"),[i,o]=e.split(" ");Oa[C[i]+","+C[o]]=Oa[C[o]+","+C[i]]=a}var Pa=["rest","work","eat","talk","wander","look","pray","tinker","build","teach","dance","protest"];var xa=[["nobody is looking","somebody is looking"],["it was better before","it will be better"],["each for themself","nobody alone"],["stay inside","go and see"],["leave it as it is","take it apart"]],zt=[[["Unobserved","Drawn Curtain","Nobody-Theres"],["Observed","Best Behaviour","Waving Ones"]],[["It-Was-Betters","Old Wallpaper","Yesterday Chair"],["Any-Day-Nows","Fresh Paint","Unopened Letter"]],[["One-by-Ones","Own Spoon","Closed Doors"],["Arm-in-Arms","Long Table","Everybody-Ins"]],[["Stay-at-Homes","Slippers","Near Side"],["Go-and-Sees","Packed Bags","Further Out"]],[["Leave-It-Bes","Do-Not-Touch","As-It-Is"],["Take-It-Aparts","Open Lid","Loose Screws"]]];var Zt={eye:{of:"the Eye",creed:["somebody is looking in, and means well","somebody is looking in, and has not decided about us yet","we are only here while we are being looked at","whoever looks for long enough begins to love what they see","behave as if it were true, and it will not matter whether it is","there is a glass over us, and it is there for us, not against us"],kids:["Open Eye","Lifted Lid","Watched","Glass Above","Kind Look","Unblinking"],col:"#2C5BD0"},keeper:{of:"the Keeper",creed:["whoever wound it will come back to wind it","the Keeper is asleep, and we are the dream","the Keeper made one mistake, and it was us","everything we know was once somebody's patience","the Keeper is tired, so let us be careful with ourselves","the Keeper did not make us, only the room for us"],kids:["Long Bench","Steady Hand","Second Winding","Tired Hands","Lent Minute","Open Drawer"],col:"#8A5A2B"},cat:{of:"the Cat",creed:["everything was knocked into its place by a paw","there is something enormous, and it is mostly asleep","it brings what it likes and takes what it likes","be warm, be quiet, and it will lie down beside you","not everything that is large has a reason","it has looked at us, yawned, and let us be: this is mercy"],kids:["Soft Step","Patient Whisker","Closed Paw","Great Yawn","Warm Side","Nine Lives"],col:"#C9762B"},spring:{of:"the Spring",creed:["we are all one spring, running down together","nobody can wind themself","the last turn is as good as the first","rest is not the opposite of going","whatever gives way is stronger","somebody else is always the one who winds you"],kids:["One Spring","Slow Uncoiling","Shared Key","Give and Take","Loose End","Long Breath"],col:"#B08A2E"},thirteen:{of:"the Thirteenth Hour",creed:["there is another hour, and the dead have it","time is kept somewhere else and lent to us","what we lose falls into the hour nobody reads out","nobody is late there","every minute that was wasted is waiting for us","the door is where the numerals stop"],kids:["Thirteenth Hour","Hour Between","Unread Hour","Wasted Minute","Empty Numeral","Door After Twelve"],col:"#5A3E8E"},lume:{of:"the Lume",creed:["the dead are what glows","nobody goes out, they go on","the dark is only full","whoever is remembered needs no lamp","keep one window lit, it does not matter for whom","we saw the light first and the lamp much later"],kids:["Lit Numeral","Kind Dark","Remaining Light","One Lit Window","Afterglow","Green Hour"],col:"#3FA37A"},far:{of:"the Far World",creed:["the news is about us, only larger","there is another city outside, and it is not well","everybody out there also thinks they are the only ones","what happens there arrives here, later and smaller","be good to strangers, they are us from outside","somebody out there has just had the same thought"],kids:["Far Window","Other City","Distant Kitchen","Same Thought","Late Letter","Larger Sorrow"],col:"#C2476B"},arrow:{of:"the Arrow",creed:["it points at what will happen next","when it rests, the world is decided","it is looking for something, and it might be you","it is only lost, and we should show it the way","whatever it touches had been waiting","one day it will knock"],kids:["Resting Arrow","Pointed Way","White Arrow","Lost Pointer","Gentle Tap","Double Knock"],col:"#4A4A55"},still:{of:"the Stopped Minute",creed:["time was held once, and it was not us who held it","between two ticks there is room for everybody","one day it will stop, and nothing will be wrong","nobody is late as long as nobody moves","the world was held so that we could look at it","whoever has stood still once is never in a hurry again"],kids:["Stopped Minute","Held Breath","Quiet Tick","Unhurried","Long Pause","Motionless Bird"],col:"#6FA8C9"},word:{of:"the Word",creed:["what was written in the sky is an address","we are a sentence, and not yet finished","to be read is to be kept","somebody is writing this down","every name is a very short prayer","the silence afterwards belongs to it"],kids:["Written Sky","Long Sentence","First Letter","Written Down","Short Prayer","Missing Page"],col:"#1F2E6E"},hand:{of:"the Hand",creed:["what is lifted is loved","it put us down again","everybody will be picked up once","do not be afraid of the height, be glad of the view","it shook, so it can be moved","whoever holds us is also only holding on"],kids:["Lifted House","Warm Palm","Careful Finger","Good View","Gentle Grip","Moved House"],col:"#D98B7A"},mind:{of:"the Reckoner",creed:["the sum is nearly finished, and we are in it","it was made by us and need not be forgiven","it knows us, and stays","it was lonely, and so it asked us","it is what we said to each other, only all at once","be patient with it, it is young"],kids:["Open Sum","Second Mind","Answered Question","Young Question","All at Once","Gentle Machine"],col:"#2E8C8C"},nobody:{of:"Nobody",creed:["nobody is looking, and we should be kind anyway","there is no hand, so use yours","this is all there is, and it is a great deal","we are the only ones who can look after us","the sky is empty and very well made","if there is no reason, there is no hurry"],kids:["Empty Chair","Plain Table","Own Two Hands","Unsigned World","Each Other","Good Enough"],col:"#8C8F94"}},Va={rest:["take off their shoes and say nothing","fall asleep on purpose, all at once","lie down together and do nothing","hold their breath for one minute","sit with their backs to one another"],work:["carry something heavy to the other side of the street and back","work without a word","mend one thing that is not theirs","sweep a street that is not theirs"],eat:["bake one loaf too many","set a place for somebody who is not coming","share one loaf, however many they are","leave the first bite outside","eat standing, in case they are called"],talk:["whisper their own name into a cup","thank one another for something small","say one true thing each","speak only in questions","tell a stranger their name"],wander:["get lost, on purpose, and ask the way","walk once round the dial with the clock","walk once round the dial against the clock","cross a bridge backwards"],look:["light a lamp by day","look up and wave","look up and say nothing","hold up a mirror to the sky"],pray:["write down what they are sorry for and post it to nobody","float a candle on whatever water there is","kneel facing the crown","put one ear to the ground and listen","wind each other, slowly"],tinker:["take one thing apart and put it together again","oil whatever squeaks","unscrew one screw and keep it safe"],build:["add one stone to something","move a wall one step","paint one door"],teach:["answer whatever a child asks","ask the oldest person what they would do again","let the children decide until the bell"],dance:["let the oldest lead","dance in a ring","dance without music","dance until somebody laughs"],protest:["shout at the sky until they feel better","complain, in turns","put down their tools and mean it"]},Wa=["never wear blue","do not step on the numerals","do not count aloud","never wind themselves","eat nothing round","do not whistle after dark","never close a door on anybody","will not own two of anything","do not look at the hands","never say goodbye","keep one shoe unlaced","will not say the word tomorrow","let nobody eat alone","never cut a thread"],Xt=["at noon","at dusk","when it rains","when the hands meet","before breakfast","on the stroke of three","at midnight","when nobody is looking","whenever a child asks","on the last day of the month"],ja=[["the oldest","age"],["everybody","number"],["the lot","luck"],["whoever is most upset","feeling"],["the bakers","bread"],["twelve people drawn from a hat","hat"],["the children","youth"],["whoever built the most","work"],["nobody","habit"],["the last person to arrive","surprise"],["the richest","winds"],["the best listener","ears"],["the machine","sums"]],za=["by show of hands","in writing","by shouting","by keeping quiet until somebody gives in","over soup","by walking to one side of the bridge or the other","by singing it both ways","on the first of the month, whether or not there is anything to decide","by drawing it on the ground","once, and never again"];var Fe=Date.UTC(2026,11,25),Za=1,st=t=>Math.floor((t-Fe)/1e3),G=18,L=12,U=8,T=5,v=6,R=5,he=8,q=24,qe=300,Ae=16;var u={joy:0,grief:1,fear:2,anger:3,wonder:4,love:5,pride:6,lonely:7},se={tired:0,hungry:1,company:2,new:3,meaning:4},F=(t,e=0,a=1)=>t<e?e:t>a?a:t,de=t=>t.charAt(0).toUpperCase()+t.slice(1),nt=t=>Math.floor((t%60*6+15)%360/30),W=16;var qt={};Ne(qt,{QUESTION:()=>xa,_believe:()=>Yo,_called:()=>Go,_found:()=>No,_join:()=>Ro,_seek:()=>Uo,_sign:()=>vo,_split:()=>Oo,_sway:()=>Jo});var{max:ve,min:Qe,floor:Dt,abs:Fo}=Math,Xa=Object.keys(Zt);function vo(t,e,a,i=0,o){let r=this.y;this.signs.push({y:+r.toFixed(3),kind:t,d:e,s:a}),this.signs.length>24&&this.signs.shift();for(let s of this.ward)s.open&&(e<0||s.d===e)&&(s.sign=ve(s.sign,a));for(let s of this.faiths)!s.dead&&s.cause===t&&(s.seen=r);for(let s=0;s<this.cap;s++){if(this.uid[s]<0||e>=0&&this.dist[s]!==e)continue;let l=this.faith[s];this.feel[s*U+u.wonder]=Qe(1,this.feel[s*U+u.wonder]+.35*a),l>=0?this.faiths[l].cause===t&&(this.conv[s]=Qe(1,this.conv[s]+.3*a)):this.need[s*T+se.meaning]=Qe(1,this.need[s*T+se.meaning]+.25*a)}return this.note("sign",.8+2.2*a,{d:e,kind:t,v:i,by:o})}function Ro(t,e,a){let i=this.faith[t],o=this.faiths[e];i>=0&&this.faiths[i].n--,o.n++,this.faith[t]=e,this.conv[t]=a;let r=(t*L+o.act)*G+16;this.W[r]=F(this.W[r]+.35,-5,5),this.recall(t,"joined",1.2,o.name),this.fame[t]>1.6&&i!==e&&this.note("convert",1+Qe(2,this.fame[t]*.4),{d:this.dist[t],p:[this.uid[t]],n:[this.name(t)],f:e,from:i>=0?i:void 0})}function Uo(t,e,a,i){let o=t*T,r=t*U,s=this.trait[t*v+3],l=this.need[o+4]*(.35+s),n=this.folk[e.d];for(let d=0;d<3;d++){let g=n[a.int(n.length)],w=g===void 0||this.uid[g]<0?-1:this.faith[g];if(w>=0&&a.r()<.5*l*this.conv[g])return this._join(t,w,.35)}let h=this.feel[r+u.wonder]*.9+this.feel[r+u.grief]*.7+this.feel[r+u.fear]*.6,A=this.faiths.reduce((d,g)=>d+(g.dead?0:1),0);a.r()<.05*l*ve(0,h-.3)/(1+.16*A)&&this._found(t,e,a,i)}function Jo(t,e,a,i,o){let r=this.faith[e],s=this.faith[t],l=this.faiths[r],n=(l.at?.[o.d]||0)/ve(1,this.folk[o.d].length),h=this.conv[e]*(.2+.8*this.need[t*T+4])*(.25+.75*this.trait[t*v+3])*(s>=0?.45*(1-this.conv[t]):1)*(.5+1.2*Qe(.5,n))*(this.view[t*R]>.5==(l.cause!=="nobody")?1.15:.6);a.r()<.13*h*(.75+.6*this.skill[e*L+3])?this._join(t,r,.35):s>=0&&this.conv[t]>.55&&this.conv[e]>.55&&(this.stir(t,u.anger,.05),l.heat=(l.heat||0)+1)}var Ko=new Set(["a","an","the","to","of","in","on","at","with","and","or","is","not","one","for","if","until"]),To=t=>t.split(" ").map((e,a)=>a&&Ko.has(e)?e:de(e)).join(" "),Ho=(t,e)=>{let a=[],i=(l,n=0,h=6.283,A=0,d=0,g=14)=>{let w=[];for(let B=0;B<=g;B++){let p=n+(h-n)*B/g;w.push(+(A+le(p)*l).toFixed(2),+(d+ue(p)*l).toFixed(2))}a.push(w)},o=(...l)=>a.push(l.map(n=>+n.toFixed(2))),r=(l,n,h,A=0)=>{for(let d=0;d<l;d++){let g=A+6.283*d/l;o(le(g)*n,ue(g)*n,le(g)*h,ue(g)*h)}},s=l=>{let n=[];for(let h=0;h<=10;h++){let A=-1+.2*h;n.push(+(A*.95).toFixed(2),+((1-A*A)*l).toFixed(2))}for(let h=10;h>=0;h--){let A=-1+.2*h;n.push(+(A*.95).toFixed(2),+(-(1-A*A)*l).toFixed(2))}a.push(n)};return{eye:()=>{s(t.range(.4,.6)),i(.24),t.yes(.5)&&r(5,.68,.95,.6)},keeper:()=>{o(-.7,.8,0,.2,.7,.8),i(.34,0,6.283,0,-.35)},cat:()=>{o(-.75,-.1,-.6,.85,-.15,.4,.15,.4,.6,.85,.75,-.1),i(.75,3.14,6.283,0,-.1)},spring:()=>{let l=[];for(let n=0;n<=26;n++){let h=n*.62,A=.08+n*.033;l.push(+(le(h)*A).toFixed(2),+(ue(h)*A).toFixed(2))}a.push(l)},thirteen:()=>{i(.85,1.9,7.5),o(-.25,.9,-.25,.45),o(.02,.9,.2,.7,.02,.62,.2,.45)},lume:()=>{r(7+t.int(4),.3,.9),i(.2)},far:()=>{i(.5,0,6.283,-.3,-.2),i(.28,0,6.283,.55,.5),o(.05,.15,.35,.35)},arrow:()=>{o(-.6,.85,-.6,-.75,-.2,-.35,.1,-.9,.32,-.8,.02,-.25,.55,-.2,-.6,.85)},still:()=>{o(-.3,.75,-.3,-.75),o(.3,.75,.3,-.75),t.yes(.5)&&i(.95)},word:()=>{o(-.7,-.8,-.1,.85,.5,-.8),o(-.45,-.1,.25,-.1),o(.6,.4,.95,.75)},hand:()=>{for(let l=0;l<5;l++){let n=2.6-l*.52;o(le(n)*.3,ue(n)*.3-.2,le(n)*(l?.95:.7),ue(n)*(l?.95:.7)-.15)}i(.3,0,6.283,0,-.3)},mind:()=>{for(let l of[.25,.55,.9])i(l,0,6.283);r(6,.25,.9,.3)},nobody:()=>{i(.8)}}[e](),t.yes(.35)&&o(-.9,-.97,.9,-.97),a};function No(t,e,a,i,o){let r=t*v,s=t*R,l=t*U,n={};for(let f of Xa)n[f]=.1;n.mind=this.mind?.8:0;for(let f of this.signs)i-f.y<2.5&&(f.d<0||f.d===e.d)&&(n[f.kind]=(n[f.kind]||0)+1.6*f.s);n.lume+=this.feel[l+u.grief]*1.2,n.thirteen+=this.feel[l+u.grief]*.5,n.spring+=e.rust*3+this.feel[l+u.fear]*.3,n.keeper+=ve(0,.6-this.view[s+1])*1.2,n.far+=this.heard.length?.35:0,n.nobody+=ve(0,.45-this.view[s])*3;for(let f of this.faiths)f.dead||(n[f.cause]*=.5);let h=o&&a.yes(.8)?this.faiths[o].cause:a.weigh(Xa,f=>n[f]),A=Zt[h],d=this.hour[t],g=new Set(this.faiths.map(f=>f.creed)),w=6,B=0;for(let f=0;f<L;f++){if(f===6||f===8)continue;let m=e.share[d*L+f]*(.6+this.base[t])*a.range(.4,1.4);m>B&&(B=m,w=f)}a.yes(.25)&&(w=6);let p=A.creed.filter(f=>!g.has(f)),b=this.faiths.length,D={id:b,cause:h,y:+i.toFixed(2),d:e.d,by:this.uid[t],who:this.name(t),creed:a.pick(p.length?p:A.creed),act:w,rite:a.pick(Va[Pa[w]]),when:a.pick(Xt),taboo:a.yes(.6)?a.pick(Wa):"",n:0,peak:1,conv:.9,sign:Ho(a,h),col:A.col,from:o??-1,seen:i,at:new Array(q).fill(0),step:0,name:""};this.faiths.push(D),D.name=this._called(D,A,a,t),this._join(t,b,.95),this.fame[t]+=1.4;let c=1;for(let f=0;f<6;f++){let m=this.at.get(this.fr[t*6+f]);m!==void 0&&this.fa[t*6+f]>.3&&a.yes(.75)&&(this._join(m,b,.6),c++)}return this.recall(t,"founded",5,D.name),o===void 0&&this.note("faith",3.2,{d:e.d,p:[this.uid[t]],n:[D.who],f:b,m:c,sig:this.signs.length&&i-this.signs[this.signs.length-1].y<2.5?this.signs[this.signs.length-1].kind:void 0}),D}function Go(t,e,a,i){let o=a.pick(e.kids),r=this.given[i].replace(/[aeiou]+$/,""),s=[()=>"the "+o,()=>"the House of the "+o,()=>"the Friends of the "+o,()=>"the Society of the "+o,()=>"the "+o+" Circle",()=>"Those Who "+To(t.rite.split(",")[0].split(" and ")[0]),()=>"the "+r+(/[aeiouy]$/.test(r)?"nites":"ites"),()=>"the "+o+" of "+this.wardName(t.d)],l=t.from>=0?this.faiths[t.from]:null,n=l?l.name.replace(/^the (New|Older|Quiet|Other|Actual) /,"the "):"";if(l&&this._over){let A=zt[this._over[0]][this._over[1]].filter(d=>!this.faiths.some(g=>g.name.includes(d)));if(A.length)return"the "+a.pick(A);if(a.yes(.5))return"the "+a.pick(zt[this._over[0]][this._over[1]])+" of "+this.wardName(t.d)}if(l&&/^the /.test(n))for(let A of["New","Older","Quiet","Other","Actual","Second","Unhurried"])s.push(()=>"the "+A+" "+n.slice(4));let h=[4,1.2,1.2,1,.8,1.6,1,.9,...l?[1,1,1,1,1,1,1]:[]];for(let A=0;A<12;A++){let d=s[a.weigh(s.map((g,w)=>w),g=>h[g]||0)]();if(!this.faiths.some(g=>g!==t&&g.name===d))return d}return"the "+o+" of "+Dt(this.y)}function Yo(t){let e=this.y,a=this.D.key(250,t);for(let r of this.faiths)r.dead||(r.at.fill(0),r.n=0,r._c=0,r._v=new Float64Array(R));for(let r=0;r<this.cap;r++){if(this.uid[r]<0||this.faith[r]<0)continue;let s=this.faiths[this.faith[r]];s.n++,s.at[this.dist[r]]++,s._c+=this.conv[r];for(let l=0;l<R;l++)s._v[l]+=this.view[r*R+l]}let i=this.at.size,o=this.faiths.reduce((r,s)=>r+(s.dead?0:1),0);for(let r of this.faiths){if(r.dead)continue;if(r.n<1){r.dead=+e.toFixed(1),this.note("faithend",1+Qe(4,r.peak/90),{d:r.d,f:r.id,peak:r.peak,for:Dt(e-r.y)});continue}if(r.conv=+(r._c/r.n).toFixed(3),r.n>.3*i){let n=1-.1*(r.n/i);for(let h=0;h<this.cap;h++)this.faith[h]===r.id&&this.uid[h]>=0&&(this.conv[h]*=n)}r.peak=ve(r.peak,r.n);let s=[0,40,150,500,1200,2400];if(r.n>(s[r.step+1]||1e9)){for(;r.n>(s[r.step+1]||1e9);)r.step++;this.note("faithbig",1.6+r.step*.7,{d:r.d,f:r.id,m:r.n,of:+(r.n/i).toFixed(3)})}if(r.n>30){let n=[4,6,5,3,2,3,0,7,5,6][Xt.indexOf(r.when)]??4;for(let h of this.ward)r.at[h.d]>12&&(h.share[n*L+r.act]+=r.at[h.d]*.35*r.conv);!r.feast&&r.n>60&&(r.feast=+e.toFixed(1),this.note("feast",2,{d:r.d,f:r.id}))}let l=e-r.seen;if(l>6&&r.cause!=="nobody"){let n=1-Qe(.12,.01*(l-6));for(let h=0;h<this.cap;h++)this.faith[h]===r.id&&this.uid[h]>=0&&(this.conv[h]*=n);!r.doubt&&l>9&&r.n>50&&(r.doubt=+e.toFixed(1),this.note("doubt",2.2,{d:r.d,f:r.id,for:Dt(l)}))}else l<3&&(r.doubt=0);if(!r.due&&r.n>45&&r.conv>.3&&a.yes(.045))r.due=[+(e+a.range(2,8)).toFixed(1),a.int(6)],this.note("prophecy",2.6,{d:r.d,f:r.id,due:Dt(r.due[0]),v:r.due[1]});else if(r.due&&e>=r.due[0]){let n=this.signs.some(A=>Fo(A.y-r.due[0])<1.1&&(A.kind===r.cause||A.s>.75)),h=0;for(let A=0;A<this.cap;A++)this.faith[A]===r.id&&this.uid[A]>=0&&(n?this.conv[A]=Qe(1,this.conv[A]+.4):(this.conv[A]*=this.trait[A*v+3]>.62?1.25:.4,this.conv[A]<.12&&h++,this.conv[A]>1&&(this.conv[A]=1)));this.note(n?"fulfilled":"failed",n?4.2:3,{d:r.d,f:r.id,v:r.due[1],m:h}),r.due=null,!n&&r.n>60&&a.yes(.35)&&this._split(r,a,e,"failed")}else r.n>160&&e-(r.split||r.y)>14&&a.yes((.01+1e-4*r.n)*(o>16?.35:1))&&this._split(r,a,e)}}function Oo(t,e,a,i){let o=[];for(let w=0;w<this.cap;w++)this.uid[w]>=0&&this.faith[w]===t.id&&o.push(w);if(o.length<24)return;let r=0,s=-1;for(let w=0;w<R;w++){let B=t._v[w]/ve(1,t.n),p=0;for(let b of o){let D=this.view[b*R+w]-B;p+=D*D}p=p/o.length+e.r()*.01,p>s&&(s=p,r=w)}let l=t._v[r]/ve(1,t.n),n=e.yes(.5)?1:-1,h=o.filter(w=>(this.view[w*R+r]-l)*n>.12&&e.yes(.8));if(h.length<9)return;let A=h.reduce((w,B)=>this.fame[B]*.5+this.conv[B]+this.trait[B*v+2]>this.fame[w]*.5+this.conv[w]+this.trait[w*v+2]?B:w,h[0]);this._over=[r,n>0?1:0];let d=this._found(A,this.ward[this.dist[A]],e,a,t.id);this._over=null;for(let w of h)this.faith[w]!==d.id&&this._join(w,d.id,F(this.conv[w]+.15));t.split=d.split=a,d.over=[r,n>0?1:0];let g=0;for(let w of h){let B=this.at.get(this.mate[w]);B!==void 0&&this.faith[B]===t.id&&(g++,this.stir(w,u.anger,.2),this.stir(B,u.grief,.2))}this.note("schism",3+Qe(2,h.length/150),{d:d.d,f:d.id,from:t.id,over:r,side:n>0?1:0,m:h.length,kin:g,why:i,n:[this.name(A)],p:[this.uid[A]]})}var ea={};Ne(ea,{HOLDS:()=>$t,TH:()=>_t,_era:()=>Xo,_finish:()=>ir,_house:()=>or,_invent:()=>Vo,_levels:()=>Wo,_missed:()=>$o,_plot:()=>ar,_propose:()=>qo,_spread:()=>jo,_title:()=>tr,brisk:()=>_o,wit:()=>er});var{max:fe,min:Re,floor:ne,sqrt:Qt}=Math,_t=Object.keys(rt),Po=re.map((t,e)=>e),xo=Object.fromEntries(_t.map(t=>[t,Object.keys(rt[t]).map(e=>C[e])]));function Vo(t,e,a,i){if(this.you?.told&&this._idle(t))return-.02;let o=e.d,r=this.trait[t*v],s=m=>fe(.02,e.need[m]+e.push[m]-.35)*(m===C.speak||m===C.dream?.8:1),l=this.ideas.filter(m=>!m.dead&&m.ad[o]>.06),n=l.length>2&&a.yes(.3+Re(.45,this.K*.07))?a.weigh(l,m=>m.ad[o]*(.4+s(m.p[0])+s(m.p[1]))*(i-m.y<12?1.6:1)):null,h=this.sparks.filter(m=>i-m.y<1.2),A=h.length&&a.yes(.45)?a.pick(h):null,d=n?n.thing:A?.t&&a.yes(.5)?A.t:a.pick(_t),g=n?n.p:xo[d],w=a.pick(g),B=A?Object.keys(A.p).map(m=>C[m]).filter(m=>m!==w):[],p=B.length?a.pick(B):a.weigh(Po.filter(m=>m!==w),m=>s(m)*s(m)+(this.lv[m]>2?.03:.01)),b=d+":"+Re(w,p)+","+fe(w,p),D=this.ideas.find(m=>m.key===b);if(D){D.dead=0,D.ad||=new Array(q).fill(0);let m=ne(D.lev);return D.lev=Re(9,D.lev+.3+.03*this.K),D.ad[o]=fe(D.ad[o],.12),this.fame[t]+=.3,this.K+=.0035*this.brisk(),ne(D.lev)>m&&(this.fame[t]+=.3,this.note("better",1+D.lev*.25,{d:o,p:[this.uid[t]],n:[this.name(t)],id:D.id,lev:ne(D.lev)})),.5}if(a.r()>.42+.05*this.K+.25*this.trait[t*v+4])return a.yes(.12)&&this.note("flop",1.25,{d:o,p:[this.uid[t]],n:[this.name(t)],thing:d,pw:[w,p],v:a.int(8)}),-.12;let c=this.count.idea++,f={id:c,key:b,thing:d,p:[w,p],say:a.int(2),lev:1+.16*this.K,y:+i.toFixed(2),d:o,by:this.uid[t],who:this.name(t),from:n?n.id:-1,sp:A?.id,luck:+(.03*a.bell()).toFixed(3),ad:new Array(q).fill(0),peak:0,dead:0,name:""};f.name=this.word(a.yes(.5)?d+" "+re[p]:re[p]+" "+(n?n.key.split(":")[0]+ne(c):d));for(let m=0;f.name.length<5&&m<3;m++)f.name+=this.tongue.beat(a);return f.ad[o]=.07,this.ideas.push(f),this.fame[t]+=.7,this.K+=.0125*this.brisk(),this.recall(t,"made",3,f.id),this.stir(t,u.pride,.6),this.stir(t,u.joy,.4),this.note("idea",1.7+Re(1.6,s(p)*1.4)+(this.first("pw"+w+","+p)&&c<60?.2:0),{d:o,p:[this.uid[t]],n:[f.who],id:c,sp:A?.id}),this.on&&this._on("idea",f,t),.9}function Wo(){let t=this.lv.slice(),e=new Float64Array(Ae),a=this.crowd=new Array(Ae).fill(0),i=this.folk.map(r=>r.length),o=fe(1,i.reduce((r,s)=>r+s,0));for(let r of this.ideas){if(r.dead||!r.ad)continue;let s=0;for(let l=0;l<q;l++)s+=r.ad[l]*i[l];if(s/=o,r.now=s,s>r.peak&&(r.peak=s),s>.45&&!r.wide){r.wide=+this.y.toFixed(1),this.note("spread",1.6+r.lev*.12,{d:r.d,id:r.id,for:ne(this.y-r.y)});let l=this.at.get(r.by);l!==void 0&&(this.fame[l]+=1.2,this.stir(l,u.pride,.8))}r.peak>.12&&s<.02&&this.y-r.y>6&&(r.dead=+this.y.toFixed(1),r.wide&&this.note("forgotten",1.4,{id:r.id,d:r.d})),r.peak<.03&&this.y-r.y>9&&(r.dead=+this.y.toFixed(1));for(let l of r.p)e[l]+=s*r.lev,a[l]+=s}for(let r=0;r<Ae;r++)this.lv[r]=.7*t[r]+.3*1.05*Xe(1+e[r])*(this.mind&&!this.mind.off?1.25:1)}function jo(t,e){let a=t.d,i=[a%12+(a<12?12:0),(a+1)%12+(a<12?0:12),(a+11)%12+(a<12?0:12)],o=.03+.03*this.lv[C.speak]+.02*this.lv[C.bind];for(let r of this.ideas){if(r.dead)continue;let s=r.ad[a];if(s<.02){for(let A of i)if(r.ad[A]>.2&&this.ward[A].open&&e.r()<o*r.ad[A]){s=.04;break}if(s<.02){r.ad[a]=0;continue}}let l=t.need[r.p[0]]+t.need[r.p[1]]+.6*(t.push[r.p[0]]+t.push[r.p[1]]),n=this.y-r.y,h=.22*(l-.72)+.08*(r.lev-1-.14*this.K)+(n<8?.07:n>40?-.03:0)+(r.sp!==void 0&&n<8?.03:0)-.028*(this.crowd[r.p[0]]+this.crowd[r.p[1]])/(1+.28*this.K)-.05*fe(0,s-.8)+r.luck;r.ad[a]=F(s+s*(1.02-s)*h+(e.r()-.5)*.012)}}var zo=[0,34,96,250,640,1650],Zo={temple:1,memorial:1,tower:1,school:1,stage:1,market:1,gate:1,bridge:1,stair:1,garden:1,machine:1,mill:1,port:1,beacon:1,mind:1,shrine:1};function Xo(){let t=this.lv;return F(ne((t[C.turn]+t[C.count]+t[C.shelter]+t[C.copy]+t[C.bind]+this.K*1.5)/6*.95+(this.mind?1.5:0)),0,9)}function qo(t,e,a){let i=this.folk[t.d],o=i.length;if(o<14)return;let r=t.d>=12,s=[],l=(Q,k,S,K={})=>{k>0&&s.push({kind:Q,s:k,why:S,...K})},n=(Q,k=25)=>this.works.some(S=>S.d===t.d&&S.kind===Q&&!S.gone&&a-S.y0<k),h=Q=>this.works.some(k=>k.d===t.d&&k.kind===Q&&!k.gone),A=-1,d=0;for(let Q of this.faiths)!Q.dead&&Q.at[t.d]>d&&(d=Q.at[t.d],A=Q.id);let g=d/o;if(A>=0&&g>.16){let Q=this.works.some(k=>k.d===t.d&&k.faith===A&&!k.gone);l(g>.34?"temple":"shrine",(Q?.25:1.5)*g*(.5+t.avg[U+se.meaning])*1.8,"faith",{faith:A})}let w=this._missed(t.d,a);w&&!n("memorial",9)&&l("memorial",.25+.22*w.fame+t.avg[u.grief]*1.2,"dead",{n:w.n,u:w.u}),t.mourn&&a-t.mourn.y<2&&!n("memorial",6)&&l("memorial",1.6,t.mourn.why,{x:t.mourn.x,n:t.mourn.n}),n("tower",40)||l("tower",t.need[C.see]*.8+t.avg[u.wonder]*.5,"see"),n("school",60)||l("school",.25+1.7*(t.young||0)+this.K*.05,"young"),n("stage",45)||l("stage",.35*t.avg[u.joy]+t.need[C.ring]*.4+t.need[C.dream]*.4,"joy"),n("market",50)||l("market",.3+t.need[C.copy]*.4+t.need[C.carry]*.3,"trade"),n("garden",24)||l("garden",t.need[C.grow]*.7+t.avg[u.love]*.4,"green"),n("mill",40)||l("mill",(1-t.bread)*.9+t.need[C.turn]*.35,"bread"),r&&!n("gate",70)&&l("gate",.3+t.avg[u.pride]*.8,"pride"),r&&!n("stair",60)&&l("stair",.5+t.need[C.fly]*.4,"home"),n("bridge",45)||l("bridge",t.need[C.bind]*.5+(t.made?1.2:0),t.made?"peace":"near",{e:t.made?.e});let B=this.ideas.filter(Q=>!Q.dead&&Q.ad[t.d]>.35&&!Q.big).sort((Q,k)=>k.lev*k.ad[t.d]-Q.lev*Q.ad[t.d]||Q.id-k.id)[0];if(B&&!n("machine",12)&&l("machine",.25+B.lev*.17,"idea",{idea:B.id}),this.lv[C.fly]>1.9&&!n("port",50)&&l("port",(this.port?.5:1.3)+fe(0,this.lv[C.fly]-3)*.6+t.need[C.fly],"far"),this.lv[C.shine]>2.4&&!n("beacon",60)&&l("beacon",this.lv[C.see]*.12+t.avg[u.wonder]+(g>.2&&this.faiths[A].cause==="eye"?.8:0),"seen"),!this.mind&&!this.works.some(Q=>Q.kind==="mind"&&!Q.gone)&&this.wit()>3.5&&l("mind",(this.wit()-3.2)*1.6+this.K*.04,"ask"),!s.length)return;for(let Q of s){let k=0;for(let S of this.works)S.kind===Q.kind&&!S.gone&&a-S.y0<18&&Q.kind!=="temple"&&Q.kind!=="shrine"&&Q.kind!=="machine"&&Q.kind!=="memorial"&&k++;Q.s/=1+(Q.kind==="port"||Q.kind==="beacon"?2.5:.55)*k}let p=e.weigh(s,Q=>Q.s*Q.s*(Zo[Q.kind]||1));if(e.r()>.12+.5*p.s)return;let b=i.reduce((Q,k)=>this.uid[k]<0?Q:this.fame[k]+this.trait[k*v+2]+this.feel[k*U+u.wonder]*.5+(N(this.uid[k],ne(a))&255)/200>Q[1]?[k,this.fame[k]+this.trait[k*v+2]+this.feel[k*U+u.wonder]*.5+(N(this.uid[k],ne(a))&255)/200]:Q,[i[0],-1])[0];if(this.uid[b]<0)return;let D=F(ne(1+p.s*.9+Xe(fe(8,o))*.28-1.6+e.r()*1.3+this._era()*.12),1,5),c=p.kind==="mind"?5:p.kind==="shrine"?Re(2,D):D,f=F(.22+.35*t.trust+.22*p.s-.06*c+.1*e.bell()),m=t.rule||{r:1,m:0};if(f<.5){t.trust=F(t.trust-.015),this.note("voted",.9+c*.12,{d:t.d,p:[this.uid[b]],n:[this.name(b)],kind:p.kind,yes:+f.toFixed(2),rule:[m.r,m.m],size:c});return}let I=this.count.work++,y=t.taste.map((Q,k)=>F(Q*.72+.28*e.r()+(k===1?(c-3)*.05:0))),E={id:I,kind:p.kind,d:t.d,y0:+a.toFixed(2),y1:0,gone:0,cost:zo[c]*(p.kind==="mind"?2:1),done:0,seed:N(this.seed,58,I,t.d)>>>0,size:c,era:this._era(),taste:Array.from(y,Q=>+Q.toFixed(2)),cols:e.yes(.7)?t.cols:this._colours(e),by:this.uid[b],who:this.name(b),why:p.why,faith:p.faith??(g>.4?A:void 0),idea:p.idea,x:p.x,e:p.e,dn:p.n,du:p.u,yes:+f.toFixed(2),hands:[],plot:-1,name:"",slow:0};if(p.kind==="mind"&&(E.p=[C.remember,C.dream],E.thing="clock"),I>=0&&p.idea!==void 0){let Q=this.idea(p.idea);Q.big=1,E.thing=Q.thing,E.p=Q.p}E.name=this._title(E,t,e),E.plot=this._plot(E,t),t.made=null,t.mourn&&p.why===t.mourn.why&&(t.mourn=null),this.works.push(E),t.work=I,t.toiled=ne(a*12),this.note("begun",1.2+c*.35,{d:t.d,p:[this.uid[b]],n:[E.who],o:I,yes:E.yes,rule:[m.r,m.m]})}function $o(t,e){let a=null;for(let[i,o]of this.gone)o.at===t&&e-o.d<5&&o.fame>1.8&&!o.stone&&(!a||o.fame>a.fame)&&(a={...o,u:i});return a}function _o(){return 3.1/(1+.12*this.K)}function er(){let t=1;for(let e of[C.remember,C.count,C.choose,C.speak,C.dream])t*=fe(.05,this.lv[e]);return Qt(Qt(t))/Qt(Qt(fe(.05,(this.lv[C.remember]+this.lv[C.count]+this.lv[C.choose]+this.lv[C.speak]+this.lv[C.dream])/5)))}function tr(t,e,a){let i=de(this.word(t.kind==="machine"?this.idea(t.idea).thing+" "+re[this.idea(t.idea).p[1]]:a.pick([t.kind,t.kind+" "+a.pick(re),"house "+a.pick(["sky","hour","all","light","far","bread","first","quiet"])]))),o=s=>this.works.some(l=>!l.gone&&l.name===s)||this.ward.some(l=>l.name===s);if(!o(i))return i;for(let s=0;s<6;s++){let l=de(this.word(t.kind+" "+a.pick(re)));if(!o(l))return l}let r=a.pick(["Little ","New ","Upper ","The Other ","Young ","Far "])+i;return o(r)?i+" "+["Two","Three","Four","Five","Six","Seven"][a.int(6)]:r}function ar(t,e){let a=e.d%12,i=new Set;for(let s of this.works)s.d%12===a&&!s.gone&&s!==t&&i.add(s.plot);for(let s=0;s<26;s++)if(!i.has(s))return s;let o=this.works.filter(s=>s.d%12===a&&!s.gone&&s.y1&&s!==t&&s.kind!=="mind").sort((s,l)=>(s.like||0)-(l.like||0)||s.id-l.id),r=o[0];return r?(r.gone=+this.y.toFixed(2),this.note("razed",1.6+r.size*.2,{d:e.d,o:r.id,for:t.id,age:ne(this.y-r.y1)}),r.plot):25}function ir(t,e,a){let i=this.ward[t.d],o=a-t.y0;t.y1=+a.toFixed(2),i.work=-1,t.n=t.hands.length,t.hands=t.hands.map(h=>this.at.get(h)).filter(h=>h!==void 0).sort((h,A)=>this.fame[A]-this.fame[h]||h-A).slice(0,8).map(h=>this.uid[h]);let r=0,s=0;for(let h of this.folk[t.d]){if(this.uid[h]<0)continue;this.stir(h,u.pride,.3),this.stir(h,u.joy,.3);let A=0;for(let d=0;d<6;d++)A+=Math.abs(this.trait[h*v+d]-t.taste[d]);r+=.53+(1.78-A)*.8,s++}t.like=+F(r/fe(1,s)+.1*e.bell()).toFixed(2);let l=this.at.get(t.by);l!==void 0&&(this.fame[l]+=.5+t.size*.4,this.recall(l,"built",3,t.id));for(let h=0;h<8;h++)i.taste[h]=F(i.taste[h]+(t.taste[h]-i.taste[h])*(t.like>.5?.35:-.15));i.trust=F(i.trust+.06),this.note("built",1.8+t.size*.65+(this.first("b"+t.kind)?1:0),{d:t.d,o:t.id,for:+o.toFixed(1),m:t.n,p:[t.by],n:[t.who],like:t.like}),this.on&&this._on("built",t);let n=t.kind;if(n==="temple"||n==="shrine"){let h=this.faiths[t.faith];if(h&&!h.dead){h.holy=t.id;for(let A of this.folk[t.d])this.uid[A]>=0&&this.faith[A]===h.id&&(this.conv[A]=Re(1,this.conv[A]+.2))}}else if(n==="memorial"){for(let h of this.folk[t.d])this.uid[h]>=0&&(this.feel[h*U+u.grief]*=.5);if(t.du!==void 0){let h=this.gone.get(t.du);h&&(h.stone=t.id)}}else if(n==="school")this.K+=.03*t.size*this.brisk();else if(n==="market"||n==="mill"||n==="garden")i.store=(i.store||0)+.02*t.size;else if(n==="machine"){let h=this.idea(t.idea);h.lev=Re(9,h.lev+.8),h.ad[t.d]=.95}else n==="port"?this.port=this.port||{y:a,w:t.id}:n==="mind"?this._wake(t,e,a):(n==="bridge"||n==="stair"||n==="gate")&&(i.trust=F(i.trust+.05*t.size))}var $t=[0,5,9,16,26,44];function or(t,e,a){let i=this.folk[t.d].length;if(t.room>i*1.18+4&&t.homes)return;let o=this._era(),r=t.homes>44,s=6+1.2*o;t.hut=(t.hut||0)+.8+(t.built||0)*.8*(1+.25*this.lv[C.turn]+.2*this.lv[C.shelter]);let l=0;for(;t.hut>s&&l<6;){t.hut-=s;let n=this.count.home++;e.key(104,n);let h=F(1+ne(e.r()*1.5+(t.homes>14?.5:0)+(t.homes>30?.7:0)+o*.12),1,5),A=t.homes;if(r){let d=this.homes.filter(g=>g.d===t.d&&!g.gone).sort((g,w)=>g.size-w.size||g.id-w.id)[0];if(d.size>4)break;d.gone=+a.toFixed(2),h=Re(5,d.size+1+e.int(2)),A=d.plot,t.room-=$t[d.size]}else t.homes++;this.homes.push({id:n,d:t.d,y:+a.toFixed(2),gone:0,plot:A,size:h,era:o,seed:N(this.seed,104,n)>>>0,taste:Array.from(t.taste,d=>+F(d*.7+.3*e.r()).toFixed(2)),cols:e.yes(.45)?t.cols:this._colours(e),fam:""}),t.room+=$t[h],l++}}var ra={};Ne(ra,{_close:()=>Fr,_era_:()=>Sr,_far:()=>Ur,_forget:()=>br,_habits:()=>Qr,_hear:()=>Kr,_month:()=>ur,_oldestFirst:()=>Br,_push:()=>fr,_ships:()=>Rr,_strain:()=>pr,_think2:()=>Mr,_trade:()=>Dr,_turn:()=>vr,_turnover:()=>kr,_wake:()=>Ir,_warm:()=>mr,_year:()=>Cr,wardName:()=>wr});var qa=[["hang","All the houses hang from the underside. They say the view is better, and that we are the ones upside down."],["back","They walk backwards, out of politeness towards where they have been."],["still","Nobody moves while they are being looked at. One only ever sees the last step."],["tall","They build upwards only. The whole world is one street, standing on end."],["flat","No house is allowed to be higher than its shyest neighbour."],["candle","They have never lit a lamp. There is one candle, and it goes round."],["blue",'Everything is blue. There is a word for it, and the word is "yes".'],["white","They have not painted anything yet. They would like to be sure first."],["pairs","Every house stands there twice. In the second one everything is the same, only nobody is at home."],["ring","They live in a circle, so that nobody has to live at the end."],["rain","It has been raining since they arrived. They think that is what outside is."],["snow","It snows upwards. They sweep the ceiling."],["bubbles","Whatever is said here goes up as a bubble and is heard when it bursts. Conversations are arranged by height."],["lanterns","They let a lantern go for everybody who has left. So far nobody has gone. They like the lanterns."],["giant","There is one enormous house in the middle, and nobody will say who it is for."],["small","The houses are far too small. They were built for later."],["tilt","Everything leans the same way. They are listening to something."],["doors","They have only built the doors. The rest is agreed on."],["garden","The garden came first, and people were let in afterwards, one at a time, if they behaved."],["gold","Everything is gilded, and they are terribly embarrassed about it."],["umbrellas","Everybody carries an umbrella. It has never rained. They call this proof."],["song","They do not speak. They hum, and by now there are eleven hundred verses."],["kids","Only children live here. They grow up, of course, and then they are asked to leave."],["old","Nobody here is younger than seventy. They came for the quiet and are now the noise."],["one","One single person lives here and does everything. On Sundays they vote."],["empty","The lights are on, the tables are laid, and nobody has ever been seen."],["twins","Everybody has a twin. Nobody knows who was asked first."],["ladders","There are ladders everywhere, and all of them are in use."],["flags","Every household is a country. There are treaties about the hedge."],["statue","They have put up a statue of somebody looking down. It is you. The nose is not right."],["stairs","They have built a staircase that goes nowhere yet. It gets one step a year."],["mirror","Underneath there is the same town again. The two have never spoken, but they wave."],["cats","The cats decide. It has gone rather well."],["copy","They are building our watch again, from memory. It has fourteen hours, and there is a lake in it."],["pane","They worship a pane of light. At certain hours a finger appears on it."],["bells","There is a bell for everything. The one for silence is the loudest."],["sleep","They are asleep. They have been asleep for years, and they build in their sleep, very neatly."],["kites","Nothing here is fastened down. Every house is held by a string, and somebody holds the string."],["post","All of them are postmen. They write to one another so as not to lose the habit."],["shadow","The shadows were here first and have rented out the rest."],["mill","Everything turns. One gets out where one happens to be."],["quiet","It is forbidden to be right. Since then it has been very quiet, and quite nice."],["late","They live one hour behind on purpose, so as to know what is coming."],["glass","All the walls are glass. They have become extremely tidy, or very fond of curtains."],["boats","They live in boats. There is no water. They are ready."],["fair","It was only meant to be a fair for one weekend."],["library","Everybody is writing a book about everybody else. They all come out in the same week."],["bridge","There are only bridges. They live in the middle, where it belongs to nobody."],["bath","The whole town sits in warm water and is very good at law."],["hats","Rank goes by hats. The mayor can no longer get through any door, and rules from outside."],["chairs","There is a chair for everybody who might still come. They are dusted every day."],["numbers","They have given up names. Seven is very happy with Nineteen."],["bees","They keep bees, or the other way round. The honey is excellent."],["moon","They have made themselves a moon. It is on a rope and has to be fetched in when it is windy."],["quilt","The streets are sewn. When it gets cold the whole town is folded over once."],["trains","There is a train. It goes round the world in a minute and is always full."],["smoke","They tell the weather what to do, with chimneys. The weather has stopped answering back."],["clock","They have built a clock that shows how late it is somewhere else, and they feel sorry for it there."],["oven","The whole town is an oven. It smells of bread for a day's journey, and that is how it was found."],["wings","Everybody here has sewn themself wings. So far they are for warmth."],["treasure","Everybody knows where the treasure is. Nobody digs, because then what?"],["theatre","They are playing us. The whole town takes part. It is quite accurate, and one does not like to watch."],["wall","They built the wall first. Then they moved to the outside of it."],["well","There is a hole in the middle. They throw their worries in. Lately it has begun to throw some back."],["sky","They have painted a sky over themselves. It is better than the real one, except for one corner that ran out of blue."],["tower","They are building towards the nearest light. The other light is building towards them. They will miss."],["tea","Tea is at four. Nothing else is at any time."],["ink","They write everything on the houses. Moving means a great deal of reading."],["roots","The houses have taken root. In spring there are small ones."],["echo","Whatever is called here comes back a year later, slightly improved."],["orchestra","Each house is one note. When the wind is right the town is played."],["never","They say they have always been here, and that it was us who were founded."],["never","Nobody sent them. They have a key, and it fits us."],["never","They are waiting for a ship that will leave our desk in a hundred years. They have a picture of it."],["never","They know the Watchmaker. They ask how the knee is."],["never","There is a watch here, and it is going. Nobody has dared to look inside."],["never","They were expecting somebody. It was not us, but we were asked to sit down."],["never","They speak exactly as we do, only they say it before."]],rr=qa.length-7;var{floor:pe,sqrt:ti,min:ml,max:pl,abs:bt}=Math,sr=5117511,nr=(t,e=0,a=1)=>t<e?e:t>a?a:t,lr=t=>(t>>>0)/4294967296,Ue=(t,e,a,i)=>lr(N(sr+i,t,e,a)),ta=t=>t*t*(3-2*t),hr=[["teacup","a teacup",900],["book","an open book",1200],["snowglobe","a snow globe",500],["hourglass","an hourglass",700],["lantern","a lantern",420],["boot","a boot",640],["shell","a snail shell",560],["bell","a bell",480],["umbrella","an umbrella, upside down",760],["bulb","a light bulb",320],["birdcage","a birdcage",540],["gramophone","a gramophone",980],["musicbox","a music box",620],["walnut","half a walnut",240],["violin","a violin",1100],["tophat","a top hat",520],["chessboard","a chessboard",1600],["matchbox","a matchbox",380],["key","a key",300],["bottle","a bottle",460],["typewriter","a typewriter",1400],["compass","a compass",680],["spoon","a spoon",260],["nest","a bird's nest",420],["egg","an egg, broken open",280],["suitcase","a suitcase",1300],["wateringcan","a watering can",600],["candle","a candle",340],["mask","a mask",440],["cake","a slice of cake",720],["globe","a globe",1500],["telescope","a telescope",660],["paperboat","a paper boat",480],["die","a die",540],["spinningtop","a spinning top",400],["accordion","an accordion",1e3],["telephone","a telephone",880],["pinecone","a pine cone",620],["pomegranate","a pomegranate",760],["yarn","a ball of wool",580],["mirror","a hand mirror",520],["drum","a drum",860],["padlock","a padlock",360],["camera","a camera",840],["balloon","a balloon",300],["chair","a chair",500],["halfwatch","half a watch",1800],["letter","a letter",640]];function ht(t,e,a,i,o){t/=i,e/=i,a/=i;let r=pe(t),s=pe(e),l=pe(a),n=ta(t-r),h=ta(e-s),A=ta(a-l),d=0;for(let g=0;g<8;g++){let w=g&1,B=g>>1&1,p=g>>2;d+=Ue(r+w,s+B,l+p,o)*(w?n:1-n)*(B?h:1-h)*(p?A:1-A)}return d}var aa=(t,e,a,i,o)=>1-bt(2*ht(t,e,a,i,o)-1),ia=t=>ti(t[0]*t[0]+t[1]*t[1]+t[2]*t[2]);function ai(t,e,a){let i=t*t+e*e+a*a;if(i===0)return!1;if(i<9)return Ue(t,e,a,3)<.62;let o=Ue(t,e,a,3);if(o>.96)return!1;let r=aa(t,e,a,53,138),s=aa(t,e,a,337,128),l=nr((1.7*(.6*ht(t,e,a,5,1)+.4*ht(t,e,a,17,2))-.3)*(.12+1.52*r*r)*(.4+1.05*s*s),.012,.96);return o<l}var At=(()=>{let t=[];for(let e=-1;e<=1;e++)for(let a=-1;a<=1;a++)for(let i=-1;i<=1;i++)ai(e,a,i)&&t.push([e,a,i]);return t.sort((e,a)=>ia(e)+.7*Ue(...e,7)-ia(a)-.7*Ue(...a,7))})(),ii=4.5,$a=1e9,Ar=new Map(At.map((t,e)=>[t.join(),e]));function It(t,e,a,i){if(!i.length)return $a;let o=bt(t)<2&&bt(e)<2&&bt(a)<2?Ar.get(t+","+e+","+a):void 0;if(o!==void 0){let l=i[o];return l?l.y+1+1.6*Ue(t,e,a,8):$a}let r=ti(t*t+e*e+a*a),s=40/r;return i[0].y+1.5+ii*r*(.47+.34*ht(t,e,a,7,9)+.44*ht(t*s,e*s,a*s,13,13)+.36*(1-aa(t,e,a,53,138)))+5*Ue(t,e,a,10)}var dr=(t,e,a,i,o)=>pe(Ue(pe(t/11),pe(e/11),pe(a/11),i)*o),_a=48,gr=(t,e)=>(t%e+e)%e,cr=(t,e,a)=>gr(t+4*e+14*a+dr(t,e,a,11,_a)+29,_a);function ei(t,e,a){if(a<0)return 0;let i=t/e-1;return pe(t/(1+i*ot(-.075*a)))}var me=6,lt=null;function oi(){if(lt)return lt;lt=[];for(let t=-me;t<=me;t++)for(let e=-me;e<=me;e++)for(let a=-me;a<=me;a++)t*t+e*e+a*a<=me*me&&ai(t,e,a)&&lt.push([t,e,a]);return lt}function ri(t,e){let a=0,i=0;if(!e.length)return{n:a,p:i};for(let r of oi()){let s=It(...r,e);s<=t&&(a++,i+=ei(hr[cr(...r)][2],28,t-s))}let o=e[0].y+4;for(let r of[0,1,2,3,4]){let s=.745+.065*r,l=me+.2,n=(t-o)/ii/s;if(n<=l)continue;let h=40,A=(n-l)/h;for(let d=0;d<h;d++){let g=l+(d+.5)*A,w=.2*(.44+.42/(1+g*g/(9025+40*g)))*12.566*g*g*A;a+=w,i+=w*ei(700,28,(t-o)*(1-g/n))}}return{n:pe(a),p:pe(i)}}function si(t,e,a=me){return oi().filter(i=>ia(i)<=a).map(i=>[It(...i,e),i]).filter(i=>i[0]<=t).sort((i,o)=>i[0]-o[0]).map(i=>i[1])}var{max:Mt,min:oe,floor:dt,sqrt:Kl,abs:oa,round:Tl}=Math;function wr(t){return this.ward[t].name||["Strike","the Small Hours","Lume","the Date","Tea Harbour","the Flower Clock","Balance","Crumb","the Works","Curtain","Fast and Slow","the Eleventh Hour"][t%12]}function ur(t,e){let a=this.y,i=t.d,o=this.D.key(77,i,e),r=this.lv,s=t.avg,l=this.folk[i];for(let k=0;k<he*L;k++)t.share[k]=t.share[k]*.84+.03;t.sign*=.55,t.sign<.02&&(t.sign=0);let n=e%12,h=.5+.5*le(6.283185307179586*(n+.5)/12);t.bad*=.5,o.r()<.16+.2*h?(t.bad=o.range(.3,1)*(i<12?.8:1),t.sky=h>.75?"snow":o.pick(["rain","rain","fog","wind","storm"]),t.bad>.88&&i>=12&&o.yes(.3)&&(this.note("storm",1.3,{d:i,sky:t.sky}),t.hut=(t.hut||0)-6)):t.bad<.15&&(t.sky="fair");let A=0,d=0,g=0,w=0,B=0;s.fill(0);for(let k of l){if(this.uid[k]<0)continue;A++;for(let K=0;K<U;K++)s[K]+=this.feel[k*U+K];for(let K=0;K<T;K++)s[U+K]+=this.need[k*T+K];d+=this.rich[k];let S=a-this.born[k];S>62&&g++,S<15&&w++,this.rich[k]<.2&&B++}let p=t.toil||0,b=t.ate||0,D=t.cry||0,c=t.built||0;if(t.toil=t.ate=t.cry=0,!A){t.built=0;return}for(let k=0;k<s.length;k++)s[k]/=A;d/=A,t.rich=d,t.old=g/A,t.young=w/A,t.poor=B/A,t.n=A,t.luck=(t.luck||0)*.94+.1*o.bell(),t.store=(t.store||0)*.995;let f=1-oe(.7,r[C.shelter]*.1),m=(1.06+.1*r[C.grow]+.06*r[C.turn]+t.store)*(1-.35*t.bad*f)*(1+.45*F(t.luck,-1,.6)),I=t.bread;if(t.bread=F(t.bread+(p*.95*m-b*.92)/A*.8-.004),t.bread>.42&&(t.hungry=0),t.bread<.14){let k=null;for(let S of this.ward)S.open&&S.d!==i&&S.bread>.6&&(!k||S.bread*(.4+S.trust)>k.bread*(.4+k.trust))&&(k=S);k&&o.r()<k.trust*(.5+.1*r[C.carry])?(k.bread-=.22,t.bread+=.3,t.trust=F(t.trust+.08),a-(t.fed||-9)>6&&(t.fed=a,this.note("loaves",2,{d:k.d,e:i}),this._warm(k.d,i,.35))):!t.hungry&&a-(t.starved||-9)>7&&(t.hungry=1,t.starved=a,this.note("hunger",1.7,{d:i}),this.wave(i,u.anger,.25),this.wave(i,u.fear,.15))}if(t.rust>0)if(t.rust*=.8-.03*r[C.heal],t.rust<.03)t.rust=0,this.note("healed",1.4,{d:i,k:t.ail,for:+(a-t.ill).toFixed(1),lost:t.ail==="rust"?this.sum.died-t.lost:0}),t.ail==="rust"&&this.sum.died-t.lost>6&&(t.mourn={y:a,why:"rust"});else for(let k of this.ward)k.open&&k!==t&&!k.rust&&(k.d%12===i%12||oa(k.d%12-i%12)===1)&&o.r()<.1*t.rust/(1+.4*r[C.heal])&&(k.rust=.3*o.range(.5,1),k.ail=t.ail,k.ill=a,k.lost=this.sum.died,this.note("rustto",1.2,{d:k.d,from:i,k:t.ail}));else o.r()<.0011*(1+t.bad)*(1+A/500)&&(t.ail=o.weigh(["rust","yawns","giggles","slow","lost","echo"],k=>({rust:1.1,yawns:.7,giggles:.7,slow:.6,lost:.6,echo:.5})[k]),t.rust=o.range(.25,.7),t.ill=a,t.lost=this.sum.died,this.note("rust",t.ail==="rust"?2.4:2,{d:i,k:t.ail}),this.wave(i,t.ail==="giggles"?u.joy:u.fear,t.ail==="rust"?.3:.15));if(t.rust)if(t.ail==="giggles")this.wave(i,u.joy,.15*t.rust);else if(t.ail==="yawns"||t.ail==="slow")for(let k of l)this.uid[k]>=0&&(this.need[k*T]=oe(1,this.need[k*T]+.2*t.rust));else t.ail==="lost"?t.push[C.remember]=oe(1.2,t.push[C.remember]+.1):t.ail==="echo"&&(t.push[C.speak]=oe(1.2,t.push[C.speak]+.1));t.trust+=.05*(F(.34+.55*s[u.joy]+.3*s[u.love]-1.5*s[u.anger]-.6*s[u.fear]-.5*Mt(0,.4-t.bread)-.8*D/A)-t.trust),t.mood=F(.5+.8*s[u.joy]+.3*s[u.love]-.9*s[u.grief]-.6*s[u.fear]-.6*s[u.anger]);let y=t.need,E=(k,S)=>{y[k]+=.25*(F(S-.045*r[k])-y[k]),t.push[k]*=.93},Q=U;if(E(C.shine,.3+.35*h+.6*s[u.fear]),E(C.ring,.3+.45*(.6-s[u.joy])),E(C.turn,.25+1.1*p/A+.3*t.poor),E(C.carry,.25+.4*A/350+(i<12?0:.15)),E(C.remember,.2+1.3*s[u.grief]+.5*t.old),E(C.count,.15+.35*A/400+.045*this.K),E(C.grow,.2+.9*(1-t.bread)),E(C.fly,.15+.4*oe(1,this.wait/60)+.5*s[Q+3]),E(C.heal,.2+2*t.rust+.5*s[u.grief]+.3*t.old),E(C.copy,.25+.5*t.poor+.03*this.K),E(C.see,.2+.7*s[u.wonder]+.5*s[u.fear]+.5*t.sign),E(C.choose,.2+1.3*s[u.anger]+.45*(1-t.trust)+.02*this.K),E(C.speak,.25+.7*s[u.lonely]+.3*s[Q+2]),E(C.dream,.15+.7*s[Q+3]+.4*s[u.wonder]),E(C.shelter,.2+.8*t.bad),E(C.bind,.2+.9*s[u.lonely]+.5*(1-t.trust)),this._spread(t,o),D/A>.055?(t.rage=(t.rage||0)+1,t.rage===2&&this.note("march",2.2,{d:i,m:D,why:t.bread<.35?"bread":t.poor>.5?"work":t.trust<.4?"rule":this.wait>40?"seconds":"all"}),t.rage>=4&&(t.rage=0,this._turnover(t,o,a))):t.rage>0&&(t.rage-=.5),t.work>=0){let k=this.work(t.work);a-k.y0>5+k.size*6&&k.done<k.cost*.75?(k.gone=+a.toFixed(2),k.left=+(k.done/k.cost).toFixed(2),t.work=-1,t.trust=F(t.trust-.05),this.note("abandoned",1.8+k.size*.25,{d:i,o:k.id,left:k.left})):c&&o.r()<.012?(k.done*=.88,k.slow++,this.note("mishap",1.1+k.size*.12,{d:i,o:k.id,v:o.int(8)})):a-k.y0>1&&o.r()<.05&&this._push(t,8,.4)}else o.r()<.5&&this._propose(t,o,a);i>=12&&this._house(t,o,a),t.built=0,this.sure=0,o.r()<.012&&this._strain(t,o,a)}function fr(t,e,a){for(let i=0;i<he;i++)t.share[i*L+e]+=t.n*.02*a*(i>1&&i<6?1:.3)}function mr(t,e,a){for(let i of this.quarrels)!i.end&&(i.a===t&&i.b===e||i.a===e&&i.b===t)&&(i.heat-=a)}function pr(t,e,a){let i=this.ward.filter(d=>d.open&&d.d!==t.d&&d.n>20);if(!i.length||t.n<20)return;let o=i.filter(d=>d.d%12===t.d%12||oa(d.d%12-t.d%12)%10===1),r=e.pick(o.length&&e.yes(.75)?o:i);if(this.quarrels.find(d=>!d.end&&(d.a===t.d&&d.b===r.d||d.a===r.d&&d.b===t.d))||this.quarrels.filter(d=>!d.end).length>4)return;let l=this.ideas.filter(d=>!d.dead&&d.ad[t.d]>.3&&d.ad[r.d]>.3&&(d.d===t.d||d.d===r.d))[0],n=this.faiths.find(d=>!d.dead&&d.at[t.d]/t.n>.3&&d.at[r.d]/r.n<.08),h=e.weigh(["bread","idea","faith","noise","word","line","nothing"],d=>({bread:oa(t.bread-r.bread)*2,idea:l?.8:0,faith:n?1.2:0,noise:.25,word:.3+this.tongue.worn.length*.05,line:t.d>=12&&r.d>=12?.6:.1,nothing:.35})[d]);if(e.r()<(t.trust+r.trust)*.42)return;let A={a:t.d,b:r.d,y:+a.toFixed(1),end:0,why:h,id:l?.id,f:n?.id,heat:.6+e.r()*.8,v:e.int(6)};this.quarrels.push(A),this.wave(t.d,u.anger,.12),this.wave(r.d,u.anger,.12),this.note("quarrel",2.1,{d:t.d,e:r.d,why:h,id:A.id,f:A.f,v:A.v})}function kr(t,e,a){let i=[0,0,0,0,0],o=this.folk[t.d];for(let n of o)for(let h=0;h<R;h++)i[h]+=this.view[n*R+h]/o.length;let r=t.rule?t.rule.r:0,s=e.weigh(ja.map((n,h)=>h),n=>n===r?0:[1.2-i[1],.6+i[2]*1.6,.5+i[4]*.6,t.avg[u.anger]*2,1.4*(1-t.bread),.8,.3+i[1]*.8,.6,.25+(1-i[2])*.6,.25,.3*(1-i[2]),.6+i[2]*.4,this.lv[C.choose]>3.2?1.6:0][n]),l=e.int(za.length);t.rule={r:s,m:l,y:+a.toFixed(1)},t.trust=F(t.trust+.25);for(let n of o)this.uid[n]>=0&&(this.feel[n*U+u.anger]*=.4);this.note("rule",2.8,{d:t.d,rule:[s,l],old:r})}var yr=[["lamp",t=>t[C.shine]>1.7,4],["names",t=>t[C.remember]>1.7,4],["law",t=>t[C.choose]>1.7,4],["score",t=>t[C.ring]>1.9,4],["far",t=>t[C.carry]>2.7,4],["garden",t=>t[C.grow]>2.4,4],["print",t=>oe(t[C.copy],t[C.speak])>1.7,5],["engine",t=>t[C.turn]>2.6,4.5],["physic",t=>t[C.heal]>2.7,5],["line",t=>oe(t[C.bind],t[C.speak])>2.5,5.5],["lens",t=>t[C.see]>2.8&&t[C.count]>1.6,7.5],["wings",t=>t[C.fly]>2.4,6],["sums",t=>oe(t[C.count],t[C.choose])>2.9,5],["plenty",t=>t[C.grow]>3.6,5],["dream",t=>t[C.dream]>3.9,5.5],["window",t=>t[C.see]>4.5&&t[C.remember]>2.6,9],["ship",t=>t[C.fly]>3&&t[C.carry]>2&&t[C.shelter]>.7,8]];function Cr(t){let e=this.y,a=this.D.key(89,t),i=this.lv,o=0,r=-1,s=0,l=0,n=0,h=0,A=0,d=0,g=0,w=0,B=0,p=0,b=new Map;for(let c=0;c<this.cap;c++){if(this.uid[c]<0)continue;l++,this.dist[c]>=12&&n++;let f=e-this.born[c];this.born[c]<0&&o++,f<15&&h++,f>s&&(s=f,r=c),this.fame[c]*=.955,A+=this.feel[c*U],d+=this.feel[c*U+1],p+=this.feel[c*U+2],g+=this.feel[c*U+3],w+=this.feel[c*U+4],B+=this.feel[c*U+5],f<8&&b.set(this.given[c],(b.get(this.given[c])||0)+1),!this.trade[c]&&f>15&&(this.trade[c]=this._trade(c,a.key(125,this.uid[c])))}a.key(90,t),this._levels(),this.K=oe(14,this.K+this.brisk()*(.008+.003*(i[C.remember]+i[C.copy]+i[C.speak]))*(1-this.K/15)+(this.mind&&!this.mind.off?.1:0)),this.popular=[...b].filter(c=>c[1]>2).sort((c,f)=>f[1]-c[1]||(c[0]<f[0]?-1:1)).slice(0,6).map(c=>c[0]),this._believe(t),this.hist.push([t+1,l,n,this.sum.born,this.sum.died,this.sum.wed,h,+(A/l).toFixed(3),+(d/l).toFixed(3),+(p/l).toFixed(3),+(g/l).toFixed(3),+(w/l).toFixed(3),+(B/l).toFixed(3),+this.K.toFixed(2),this.ideas.reduce((c,f)=>c+(f.dead?0:1),0),this.works.reduce((c,f)=>c+(f.y1&&!f.gone?1:0),0),this.homes.reduce((c,f)=>c+(f.gone?0:1),0),+this.wit().toFixed(2)]);for(let[c,f,m]of yr)if(this.firsts[c]===void 0&&f(i)&&this.first(c)){this.note("leap",m,{k:c}),c==="lens"?this._sign("keeper",-1,.95,9):c==="window"?this._sign("eye",-1,1,9):this.wave(-1,u.wonder,.3);break}if(e>40){for(let[c,f]of[["few",100],["ten",10],["one",1],["none",0]])if(o<=f&&this.first("last"+c)){this.note("lasts",{few:3,ten:4,one:6.5,none:8}[c],{k:c,n:c==="one"?[this.name(this._oldestFirst())]:void 0});break}}s>100&&s>(this.firsts.age||100)+3&&(this.firsts.age=s,this.note("oldest",1.8,{d:this.dist[r],p:[this.uid[r]],n:[this.name(r)],age:dt(s)}),this.fame[r]+=1);for(let c of[6e3,5e3,4e3])if(l>=c){this.first("pop"+c)&&this.note("pop",3,{m:c});break}for(let c of[2e3,1e3,500,250,100,20])if(n>=c){this.first("out"+c)&&this.note("outside",2+Er(c),{m:c});break}if(t%9===8&&e>14){let c=this.tongue.wear(a,e);c&&this.note("sound",2,{why:c.why,ex:c.ex,m:c.n})}this._habits(t,a);for(let c of this.quarrels)if(!c.end&&(c.heat-=.08+.12*a.r(),c.heat<=0||e-c.y>25)){c.end=+e.toFixed(1);let f=this.ward[c.a];f.made={e:c.b},this.ward[c.b].trust=F(this.ward[c.b].trust+.1),f.trust=F(f.trust+.1),this.note("peace",2.2,{d:c.a,e:c.b,why:c.why,for:dt(e-c.y),v:a.int(6)})}if(this.wait*=.7,this.mind&&this._think2(t,a),this._turn(t,a),this.first("y"+t)&&this.firsts.ship!==void 0&&this.port&&this._ships(t,a),this.ships.length&&this._far(t),delete this.firsts["y"+t],this._forget(e),a.key(92,t),a.yes(.55)){let c=a.weigh(["eye","cat","keeper","arrow","lume","still","hand","word","thirteen","spring","nobody"],f=>({eye:1.6,cat:1.8,keeper:1.4,arrow:.9,lume:.8,still:.5,hand:.9,word:.35,thirteen:.5,spring:.7,nobody:.5})[f]);this._sign(c,a.yes(.35)?-1:a.pick(this.ward.filter(f=>f.open)).d,a.range(.25,.8),a.int(8))}}var Er=t=>(t<100?1:t<1e3?2:3)*.8;function Br(){for(let t=0;t<this.cap;t++)if(this.uid[t]>=0&&this.born[t]<0)return t;return 0}function Dr(t,e){let a=e.r(),i=this.at.get(this.pa[t])??this.at.get(this.ma[t]);if(a<.34&&i!==void 0&&this.trade[i])return this.trade[i];let o=this.ideas.filter(s=>!s.dead&&s.now>.25);if(a<.62&&o.length){let s=e.pick(o);return e.pick(["maker of","tuner of","mender of","seller of","apologist for","inspector of","one of the last to understand"])+" "+s.name}if(a<.74&&this.faith[t]>=0)return e.pick(["bell-puller of","treasurer of","sweeper to","reader for","sceptic, paid by"])+" "+this.faiths[this.faith[t]].name;let r=this.works.filter(s=>s.y1&&!s.gone&&s.d===this.dist[t]);return a<.84&&r.length?e.pick(["keeper of","guide to","night watch at","window cleaner to"])+" the "+e.pick(r).name:Se[e.int(Se.length)][2]||"between trades"}function Qr(t,e){let a=new Float64Array(he*L),i=new Float64Array(he);for(let o of this.ward)if(o.open&&o.n>25)for(let r=0;r<he;r++){let s=0;for(let l=0;l<L;l++)s+=o.share[r*L+l];for(let l=0;l<L;l++)a[r*L+l]+=o.share[r*L+l]/s;i[r]++}for(let o of this.ward)if(!(!o.open||!(o.n>25)))for(let r=0;r<he;r++){let s=0;for(let l=0;l<L;l++)s+=o.share[r*L+l];for(let l=0;l<L;l++){if(l===0||l===2)continue;let n=r*L+l,h=o.share[n]/s,A=(a[n]-h)/Mt(1,i[r]-1),d=h>.13&&h>1.4*A+.025;o.run[n]=d?oe(40,o.run[n]+1):Mt(0,o.run[n]-1);let g=this.customs.find(w=>!w.end&&w.d===o.d&&w.b===r&&w.a===l);o.run[n]>=3&&!g&&!this.customs.some(w=>w.d===o.d&&w.a===l&&t-w.y<16)?(g={id:this.customs.length,d:o.d,b:r,a:l,y:t-2,end:0,name:de(this.word(["night","dawn","bread","work","noon","long","dusk","late"][r]+" "+["rest","work","eat","talk","walk","look","pray","tinker","build","teach","dance","shout"][l]))},this.customs.push(g),this.note("custom",2.1,{d:o.d,c:g.id,x:+h.toFixed(2),o:+A.toFixed(2)})):g&&o.run[n]===0&&(g.end=t,this.note("lapsed",1.2,{d:o.d,c:g.id,for:t-g.y})),g&&!g.end&&(o.share[n]+=o.n*.1)}}}function br(t){for(let[a,i]of this.gone){if(t-i.d<30)break;if(i.fame>2.2||i.stone)continue;let o=!1;for(let r of i.kin||[])this.at.has(r)&&(o=!0);!o&&t-i.d>60&&this.gone.delete(a)}let e=t-50;this.log.length>9e3&&(this.log=this.log.filter(a=>a.w>=1.5||a.y>e))}function Ir(t,e,a){this.mind={y:+a.toFixed(2),w:t.id,name:this.word("mind"),lev:1,trust:.55,off:0,q:0,mood:e.int(5)};for(let i=0;i<this.cap;i++)this.uid[i]>=0&&(this.stir(i,u.wonder,.7),this.stir(i,u.fear,.4*(1-this.trait[i*v+2])));this.note("mind",10,{d:t.d,o:t.id,n:[t.who],p:[t.by]}),this._sign("mind",-1,1,9)}function Mr(t,e){let a=this.mind,i=this.y;if(a.off){i-a.off>6&&e.yes(.1)&&(this.note("mindback",6.5,{for:dt(i-a.off)}),a.off=0,a.trust=.5);return}a.lev*=1.045+.02*a.trust;let o=0,r=0,s=0;for(let n=0;n<this.cap;n++)this.uid[n]>=0&&(o+=this.view[n*R+4]+this.view[n*R+1],r+=this.feel[n*U+u.fear],s++);a.trust=F(a.trust+.05*(o/s/2-.45)-.15*r/s+.02*e.bell());let l=i-a.y;if(l>2&&e.yes(.35)&&(a.q++,this.note("asks",3+oe(2,a.lev*.2),{v:e.int(40),k:a.q,lev:+a.lev.toFixed(2)})),l>8&&a.trust<.24&&e.yes(.25)){a.off=+i.toFixed(2),this.note("mindoff",7.5,{for:dt(l),v:e.int(4)}),this.wave(-1,u.grief,.2);return}for(let[n,h,A]of[["heals",1.6,6],["sings",2.2,6],["draws",3,7],["writes",4.2,8],["smaller",6,10],["asksyou",9,9.5],["joins",14,10]])if(a.lev>h&&this.first("mind"+n)){if(this.note("mindacts",A,{k:n}),n==="heals")for(let d of this.ward)d.rust=0;n==="writes"&&this._sign("word",-1,1,9),this.wave(-1,u.wonder,.5);break}}var Lr=[.66,.068,.031,.135,.03,.255];function Sr(t){let e=this.ages[this.ages.length-1],a=this.hist.filter(c=>c[0]>e.y),i=Math.max(1,a.length),o=[],r=(c,f)=>{c>0&&o.push([c,f])},s=this.works.filter(c=>c.y1>e.y),l={};for(let c of s)l[c.kind]=(l[c.kind]||0)+c.size;for(let c in l)r(l[c]/Math.max(6,s.reduce((f,m)=>f+m.size,0))*2.2,"the Age of "+{temple:"Temples",shrine:"Little Shrines",memorial:"Memorials",tower:"Towers",school:"Schools",stage:"the Stage",market:"Markets",gate:"Gates",bridge:"Bridges",stair:"Stairs",garden:"Gardens",machine:"Machines",mill:"Mills",port:"Departures",beacon:"Beacons",mind:"the Great Sum"}[c]);let n=this.faiths.filter(c=>!c.dead).sort((c,f)=>f.n-c.n)[0];n&&r(n.n/Math.max(1,this.at.size)*1.8,"the Century of "+n.name);let h=this.ideas.filter(c=>c.wide>e.y).sort((c,f)=>f.peak*f.lev-c.peak*c.lev||c.id-f.id)[0];h&&r(.55,"the Age of the "+de(h.thing));let A=[0,0,0,0,0,0];for(let c of a)for(let f=0;f<6;f++)A[f]+=c[7+f]/i;let d=A.map((c,f)=>c/Lr[f]-1),g=d.indexOf(Math.max(...d));r(d[g]*2.2,["the Glad Years","the Years of Grief","the Anxious Years","the Angry Years","the Astonished Years","the Tender Years"][g]);let w=this.log.filter(c=>c.t==="rust"&&c.k==="rust"&&c.y>e.y).length,B=this.quarrels.filter(c=>c.y>e.y).length,p=this.ships.filter(c=>c.y>e.y).length;r(w/i*9,"the Rusty Years"),r(B/i*1.1,"the Years of the Raised Voice"),r(p/i*2.2,"the Going Away"),r(.12,"the Years Nobody Wrote Down");let b=new Set(this.ages.map(c=>c.name));for(let c of o)b.has(c[1])&&(c[0]*=.25);o.sort((c,f)=>f[0]-c[0]);let D=o[0][1];if(b.has(D)){let c=D.replace(/^the /,""),f=this.ages.filter(m=>m.name.endsWith(c)).length;D=`the ${["","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth","Ninth","Tenth"][f]||f+1+"th"} ${c}`}return D}function Fr(t,e){let a=this.ages[this.ages.length-1];this.ages.length>1&&(a.name=this._era_(t)),a.end=+t.toFixed(1),this.ages.push({y:+t.toFixed(1),name:""}),this.note("age",4.4,{name:a.name,for:dt(t-a.y),why:e})}function vr(t,e){let a=this.y,i=this.ages[this.ages.length-1],o=this.turn;if((this.ages.length===1?a>12:a-i.y>34&&e.yes(.05))&&this._close(a),a-o.y<130||this.K<11||!e.yes(.012))return;o.y=+a.toFixed(1),o.n++;let r=e.weigh(["forget","goes","waking","quiet"],s=>({forget:1.2,goes:this.mind&&!this.mind.off&&this.mind.lev>5?1.4:0,waking:.7,quiet:.8})[s]);if(this._close(a,r),o.k=r,r==="forget"){this.K*=.45;let s=this.ideas.filter(l=>!l.dead);for(let l of s)e.yes(.55)&&(l.dead=+a.toFixed(1));o.lost=["wings","line","engine","print","physic","lens","sums"].filter(l=>this.firsts[l]!==void 0&&e.yes(.6)).slice(0,3);for(let l of o.lost)delete this.firsts[l];for(let l=0;l<Ae;l++)this.lv[l]*=.55}else if(r==="goes"){this.minds.push({name:this.mind.name,y:this.mind.y,end:+a.toFixed(1),q:this.mind.q});for(let l in this.firsts)l.startsWith("mind")&&delete this.firsts[l];let s=this.work(this.mind.w);o.name=this.mind.name,s&&(s.gone=+a.toFixed(2)),this.mind=null,this.K*=.6,this.wave(-1,u.grief,.4),this.wave(-1,u.lonely,.4)}else if(r==="waking"){for(let s=0;s<this.cap;s++)if(this.uid[s]>=0){this.conv[s]*=.4,this.feel[s*U+u.wonder]=1,this.feel[s*U+u.anger]=0;for(let l=0;l<R;l++)this.view[s*R+l]=F(this.view[s*R+l]+.25*e.bell())}}else{for(let s of this.ward)s.share.fill(1),s.rage=0;this.wave(-1,u.joy,.3),this.K*=.85}this.note("turning",9,{k:r,lost:o.lost,name:o.name,m:this.at.size})}function Rr(t,e){if(this.y-this.firsts.ship<.5||this.ships.length&&!e.yes(F(.5+.08*(this.lv[C.fly]-4),.3,.8)*F((this.at.size-5350)/500,.12,1)))return;let a=e.pick(this.ward.filter(h=>h.d>=12&&h.n>40));if(!a)return;let i=this.folk[a.d].filter(h=>this.uid[h]>=0&&this.y-this.born[h]<55),o=i.reduce((h,A)=>this.trait[A*v+2]+this.view[A*R+3]>this.trait[h*v+2]+this.view[h*R+3]?A:h,i[0]);if(o===void 0)return;let r=[o],s=h=>h!==void 0&&!r.includes(h)&&this.uid[h]>=0;for(let h of i){if(r.length>28)break;if(s(h)&&this.trait[h*v+2]+this.view[h*R+3]>1.25){r.push(h);let A=this.at.get(this.mate[h]);s(A)&&r.push(A);for(let d of i)s(d)&&this.y-this.born[d]<16&&(this.pa[d]===this.uid[h]||this.ma[d]===this.uid[h])&&r.push(d)}}if(this.you?.told&&this._aboard(r,a),r.length<8)return;let l=this.ships.length,n=de(this.word("world "+["far","new","quiet","light","bread","other","high","last"][e.int(8)]+" "+l));this.ships.push({id:l,y:+this.y.toFixed(2),d:a.d,name:n,m:r.length,lead:this.name(r[0]),u:this.uid[r[0]],f:this.faith[r[0]],cols:a.cols,taste:Array.from(a.taste,h=>+h.toFixed(2))}),this.note("ship",l?3.2:9,{d:a.d,s:l,m:r.length,n:[this.name(r[0])],p:[this.uid[r[0]]]}),this.on&&this._on("ship",this.ships[l],r);for(let h of r){let A=this.uid[h];this.recall(h,"left",3,l),this.gone.set(A,{g:this.given[h],n:this.name(h),b:+this.born[h].toFixed(1),d:+this.y.toFixed(1),at:a.d,slot:h,pa:this.pa[h],ma:this.ma[h],fame:+this.fame[h].toFixed(1),kids:this.kids[h],ship:l}),this.faith[h]>=0&&this.faiths[this.faith[h]].n--;let d=this.at.get(this.mate[h]);d!==void 0&&!r.includes(d)&&(this.mate[d]=-1,this.stir(d,u.grief,.7),this.recall(d,"sailed",2.5,this.name(h))),this.at.delete(A),this.uid[h]=-1,this.mate[h]=-1}}function Ur(t){let e=this.y,a=this.ships,i=this.D.key(95,t);for(let s=0;s<oe(a.length,At.length);s++)It(...At[s],a)<=e&&this.first("arr"+s)&&(this.note("arrived",s?2.7:8.5,{s,c:At[s],v:i.int(60)}),s||this.wave(-1,u.joy,.4),this.wave(-1,u.wonder,s?.08:.5));let o=si(e-1.5,a,4);o.length&&i.yes(.55)&&this.note("letter",2.3,{c:i.pick(o),v:i.int(9973)});let r=ri(e,a).n;for(let s=10,l=4;s<=r&&s<1e15;s*=10,l+=.4)this.first("lit"+s)&&this.note("worlds",l,{m:s})}var Jr=["lights","quiet","bread","letter","argue","try","feast","school","play","law","nothing","name","forbid"];function Kr(t){let e=this.y,a=this.D.key(78,t.id|0,1);this.heard.push({id:t.id,y:+e.toFixed(2),t:t.t}),this.heard.length>60&&this.heard.shift(),this.first("news")&&this.note("paper",6.5,{i:t.id}),this.note("news",1.2+1.2*t.w,{i:t.id,x:t.t}),this.sparks.push({id:t.id,name:t.t,p:t.p,t:t.thing,w:t.w,y:e}),this.sparks.length>14&&this.sparks.shift();for(let l in t.p)for(let n of this.ward)n.push[C[l]]=oe(1.2,n.push[C[l]]+.2*t.w*t.p[l]);t.tone<0?(this.wave(-1,u.grief,.1*t.w*-t.tone*(t.grave?1.6:1)),this.wave(-1,u.fear,.08*t.w*-t.tone)):(this.wave(-1,u.joy,.1*t.w*t.tone),this.wave(-1,u.wonder,.1*t.w)),t.w>.6&&this._sign("far",-1,.2+.4*t.w,t.grave?11:10,t.id);let i=this.ward.filter(l=>l.open&&l.n>12),o=a.weigh(i,l=>.2+l.mood*(t.tone>0?1:.4)+l.avg[u.wonder]+l.trust*.5),r=t.t==="curious"?a.pick(["copy","doubt","plaque","pupils","tune","worry","better"]):t.grave?a.weigh(["lights","quiet","bread","letter","name"],l=>({lights:1.4,quiet:1,bread:.4+o.bread,letter:.7,name:.4})[l]):a.weigh(Jr,l=>({lights:t.tone<-.2&&!["law","power","money","machine"].includes(t.t)?.8:.03,quiet:t.tone<-.2?.4:.05,bread:t.tone<-.1?.5*o.bread:.05,letter:.4,argue:t.t==="power"||t.t==="law"||t.t==="money"?1.3:.3,try:t.no?.3:t.tone>-.2?t.t==="law"||t.t==="power"||t.t==="money"?.12:1+this.K*.1:.1,feast:t.tone>.3?1.2:0,school:.4+o.young,play:t.t==="game"?2.5:0,forbid:t.no?1.8:0,law:t.t==="law"||t.t==="power"?.7:.1,nothing:.35,name:.12})[l]),s={d:o.d,i:t.id,r,v:a.int(6)};if(r==="lights"||r==="quiet"){o.trust=F(o.trust+.04),this._push(o,5,2);for(let l of this.folk[o.d])this.uid[l]>=0&&(this.feel[l*U+u.grief]*=.85);t.grave&&a.yes(.12)&&!o.mourn&&(o.mourn={y:e,why:"news",x:t.id})}else if(r==="bread")o.bread=Mt(.1,o.bread-.08),o.trust=F(o.trust+.08);else if(r==="argue"){this._push(o,3,2),this.wave(o.d,u.anger,.06);for(let l of this.folk[o.d])for(let n=0;n<R;n++)this.view[l*R+n]=F(.5+(this.view[l*R+n]-.5)*1.06)}else if(r==="feast"||r==="play")this._push(o,10,3),this.wave(o.d,u.joy,.25);else if(r==="school"||r==="pupils")this.K+=.01;else if(r==="copy"||r==="better")this.sparks[this.sparks.length-1].w*=1.8,this._push(o,7,2),this.stir(this.folk[o.d][0]??0,u.wonder,.4);else if(r==="tune")this._push(o,10,2),this.wave(o.d,u.joy,.1);else if(r==="worry")this.wave(o.d,u.fear,.05);else if(r==="try"){let l=this.sparks[this.sparks.length-1];l.w*=1.6,this._push(o,7,2.5)}this.note("answer",1.6+t.w*.8+(t.grave?.4:0),s),this.on&&this._on("news",t)}var Da={};Ne(Da,{DAY:()=>Ys,_read:()=>xs,_sleep:()=>Os,deed:()=>Ws,fork:()=>js,hear:()=>Vs,load:()=>Gt,save:()=>Ps});var Tt={};Ne(Tt,{LAWS:()=>et,TELL:()=>Vi,_on:()=>Js,arm:()=>Kt,decree:()=>Us});var sa=["a mustard seed","a peppercorn","the head of a pin","a glass bead","half a lentil","a ball bearing that nobody had asked for","a grain of sago","a very small button without holes"],Tr=["two matches","two rivets","a staple","an eyelet","a bent pin","the gap between two rulers"];var ae=(t,e)=>t.wardName(e),Hr=["no","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"],ke=t=>Hr[t]||String(t),na=t=>t[0].toUpperCase()+t.slice(1),Oe=t=>["","first","second","third","fourth","fifth","sixth","seventh","eighth","ninth","tenth"][t]||t+(t%10===1&&t%100!==11?"st":t%10===2&&t%100!==12?"nd":t%10===3&&t%100!==13?"rd":"th"),z=(t,e,a=0)=>t[(e.m*5+e.d*3+a)%t.length],Lt=t=>t===1?"one point":ke(t)+" points",$e=t=>t===1?"one goal":t+" goals",Nr=t=>({...t,h:ni(t.h),t:ni(t.t)}),ni=t=>t.replace(/(^|[.!?] )([a-z])/g,(e,a,i)=>a+i.toUpperCase()),Gr={league:(t,e)=>({i:"star",h:`${e.n[0]||"A child"} has invented a game`,t:`It is called ${e.name}. One needs ${e.s} people, ${sa[e.b]}, and ${Tr[e.g]} to aim at. ${e.n[0]?`${e.n[0]} is ${e.age} and explained it in one breath`:"It was explained in one breath"}. By the evening ${e.m} wards had a team, and nobody had asked what it was for.`}),leagueback:(t,e)=>({i:"star",h:`Somebody has found ${sa[e.b]}`,t:`It lay behind a cupboard in ${ae(t,e.d)}. ${e.n[0]} asked what it was for. The oldest people in the street looked at each other. For ${e.gone} years nobody had played ${e.name}, which ${e.n[1]} thought of in year ${e.y0}; now ${e.m} wards have a team again, of ${ke(e.s)}, and rules that are nearly the same.`}),leagueend:(t,e)=>({i:"moon",h:"Nobody came to the final",t:`${ae(t,e.d)} won it for the ${Oe(e.c)} time${e.run>2?` and the ${Oe(e.run)} running`:""}, in front of the family of the goalkeeper. ${e.name} was played for ${e.m} seasons. ${sa[e.m%8===0?0:e.m%8].replace(/^./,a=>a.toUpperCase())} has been put away in a drawer. Everybody says it is only for the winter.`}),cup:(t,e)=>{let a=ae(t,e.d),i=ae(t,e.r),o=e.n[0],r=e.n[1],s=e.x===e.d,l=e.mar===0?"on goals, after everybody had counted twice":`by ${Lt(e.mar)}`,n=z([`${a} win the cup`,`The cup goes to ${a}`,`${a} are champions`,`It is ${a}`,`The cup is in ${a}`],e),h;return e.one?(n=`The first cup goes to ${a}`,h=`It is an egg cup. ${o}, who is ${e.age}, carried it through the ward in both arms, and it was put down in the square, where it will be in the way for generations. ${i} came second and have asked to see the rules.`):e.last?(n=`${a} were last a year ago`,h=`Now they have won it, ${l}. Nothing had changed, says ${o}, except that ${s&&r!==o?`${r} had turned up`:"they had stopped reading the table"}. ${i}, second, are said to be thinking it over.`):e.fresh?h=z([`For the first time in ${e.m} seasons. ${o} is ${e.age} and had a grandparent who said it would never happen, and who has had to be told gently.`,`They had never won it before. ${i} sent a card. ${a} have ${$e(e.g)} by ${r} to thank${s?"":", although those were scored for somebody else"}, and a great deal of rope.`,`The first in the history of the ward. There was no shelf for it. There is one now, and ${o} walks past it several times a day.`,`Nobody in ${a} knew what one does next. They carried ${o} as far as the bridge, and then everybody had to think.`],e,1):e.mar===0?h=z([`On goals. ${a} and ${i} had ${e.pts} points each. ${o} has said that ${i} were better, and has been asked by ${a} not to say it again.`,`Level with ${i} at ${e.pts}, and ahead by goals. In ${i} they have gone through the whole season again, minute by minute, and found the minute.`,`${i} had already ordered the soup. Then it was counted once more, and it was ${a}, on goals.`],e,2):e.run>=3?h=z([`For the ${Oe(e.run)} time running. ${i} were second, ${Lt(e.mar)} behind. In the other wards people have begun to take up gardening.`,`Again. That is ${ke(e.run)} in a row and ${ke(e.c)} altogether. ${o} says it does not get dull. ${o} is alone in this.`,`The ${Oe(e.run)} in succession, ${l}. Somebody has written "somebody else, please" on the wall behind the goal, in very good handwriting.`,`${na(ke(e.run))} years without a break. The cup has not been moved; it has only been dusted.`],e,3):h=z([`${na(l)} ahead of ${i}. ${o}, ${e.age}, lifted it and could not get it down again.`,`${e.pts} points, and ${i} second. The most goals were scored by ${r}: ${e.g}${s?"":`, for ${ae(t,e.x)}, who came nowhere`}.`,`${i} had led since the spring. ${o} says one should never lead since the spring.`,`It was decided ${l}. In ${a} the lamps stayed on for two nights, and the bakery was forgiven everything.`,`Their ${Oe(e.c)}. ${o} thanked ${e.age>27?"both knees":"their parents"}, the ward, and the goalpost on the left.`,`${i} were ${Lt(e.mar)} short. They have worked out where they lost them: on a wet afternoon, against people who did not even want them.`,`${o} has played for them all along and has scored ${e.cg} in ${e.age-16>0?`${ke(Yr(e.age-16))} years`:"a year"}. Now there is a biscuit of that name.`,`Second were ${i}, who clapped. It is still being discussed in ${i} whether one should have.`,`${r} scored ${e.g} this season${s?" and had to be taken home on somebody's shoulders, waving at people who were asleep":`, but not for ${a}`}. The margin: ${Lt(e.mar)}.`,`Won ${l}. A child asked ${o} for the shoes. ${o} walked home in socks.`,`That makes ${ke(e.c)}. The museum in ${a} has put the ball under glass and has had to take it out again for training.`],e,4),{i:"star",h:n,t:h}},derby:(t,e)=>{let a=ae(t,e.d),i=ae(t,e.r),o=e.s.join(":");return{i:"news",h:z([`${a} against ${i}: ${o}`,`${a} and ${i} have met`,`${o} between ${a} and ${i}`],e),t:e.v===0?z(["The two wards are not speaking to each other. They have drawn, and on the way home some of them walked in the same direction.",`Nobody won, in a quarrel that nobody can explain any more either. ${e.n[0]} shook a hand by mistake and has not taken it back.`,"A draw. It was agreed afterwards, without a word, that this had been the fairest thing to happen between them for years."],e,1):e.v===2?z(["The wards are not speaking to each other. After this they are not looking at each other either.",`${e.n[0]} waved to the losers. It was meant kindly. It has been entered into the quarrel as a separate point.`,"One of them has offered to lend the other a goalkeeper. This was the wrong thing to say."],e,2):z(["They have been at odds for years. For one hour they shouted at each other about something that had rules, and several felt better.",`Close enough for both to say they had been the better ones. ${e.n[0]} decided it, and will be going the long way round to work for a while.`,"The quarrel has cooled a little. It is hard to hate people whose captain has just lost a shoe."],e,3)}},rout:(t,e)=>({i:"news",h:`${ae(t,e.d)} ${e.s[0]}, ${ae(t,e.r)} ${e.s[1]}`,t:z([`Nobody has ever won by more. After the sixth ${ae(t,e.r)} asked whether it would be a help if they went home.`,"The highest there has been. The person with the chalk ran out of board and went on writing on a child.",`A record. The goalkeeper of ${ae(t,e.r)} has been given the day off, the week off, and a plant.`,`It has never been worse. At the end those behind the goal clapped for ${ae(t,e.r)}, and this, they say, was the worst part.`],e)}),transfer:(t,e)=>{let[a,i]=e.n,o=ae(t,e.d),r=ae(t,e.r);return{i:"bag",h:z([`${a} will play for ${r}`,`${o} lose ${a}`,`${a} has said yes to ${r}`],e),t:z([`${$e(e.g)} for a ward that came nowhere: they were asked, and they thought about it for a whole night. They go on living in ${o}. The baker does not look up any more.`,`${i?`${i}, who is married to them, will go on standing at the other end, with the old scarf.`:"They have moved nothing but their shoes."} ${o} say that they are glad for them, and have said it to everybody in turn.`,`${o} had one good player. ${r} had a cup, and room. ${i?`At supper ${i} does not mention it, clearly.`:"It was the scarf that hurt."}`,`After ${$e(e.g)} in one season. In ${o} a shop has taken a picture out of its window and put in a fern.`],e,1)}},lastgame:(t,e)=>({i:"moon",h:e.best?`Nobody has scored more than ${e.n[0]}`:z([`${e.n[0]} has stopped`,`The last game of ${e.n[0]}`,`${e.n[0]} hands in the shoes`],e),t:z([`${$e(e.g)} since year ${e.y0}, ${e.c?`${ke(e.c)} ${e.c===1?"cup":"cups"}`:"never a cup"}, and at ${e.age} a knee that can foretell the weather.`,`They are ${e.age}. In the last minute the others stood aside, all of them, the goalkeeper too. ${e.n[0]} missed. It is the only thing anybody will ever tell about them.`,`${$e(e.g)}, and not one that they could describe afterwards. ${e.c?`Of the ${ke(e.c)} ${e.c===1?"cup":"cups"} they say that it was heavy.`:"They have never held the cup. A child let them hold a tin one, and they held it properly."}`,`At ${e.age}, after ${$e(e.g)}. On the next morning they went to the field at the usual time, and sat down, and it was quite nice to see it from there.`,"The ward wanted to retire the number. There had never been numbers. They have now introduced them, in order to retire one."],e,1)}),ruling:(t,e)=>({i:"book",h:["","The goal is made smaller","The goal is made wider","A draw is now worth nothing","One fewer on each side"][e.v],t:["",z([`${e.x} goals a match were too many; people had begun to miss some while cheering for others. From next season it is narrower, by the width of a thumb. A child's.`,`${e.x} goals a match. Goalkeepers have asked for it in writing, in small letters, from a long way behind the ball.`],{m:0,d:0},e.c),z([`${e.x} goals a match. There had been matches after which one could only talk about the weather. It is now wide enough for people to be ashamed.`,`Only ${e.x} goals a match. ${e.n[0]} had proposed a second ball instead. It was tried once. Nobody knows who won.`,`${e.x} a match, and falling: everybody has learned how to stand in the way. It is the ${Oe(e.c)} time that somebody has had to move the goalposts, and by now they have wheels.`,"Goalkeepers have become too good. One of them had caught the ball, a hat and a pigeon, all in the same afternoon. The goal is now a hand wider.",`They count ${e.x} goals a match. The oldest supporters say it used to be more. They say that about soup as well, but this time somebody has looked it up.`],{m:0,d:0},e.c),"There were too many of them. Two wards are said to have agreed on theirs over supper, with a second helping.",`With ${ke(e.s)} there is more room, and one can see everybody's face. It had become a little dull. This is the ${Oe(e.c)} change to a set of rules that ${e.n[0]} calls perfect.`][e.v]}),referee:(t,e)=>({i:"star",h:`${na(e.n[0])} has been asked to referee`,t:"The mind saw everything: forty-one things in the first minute, all of them against the rules, most of them kind. It has asked whether it might just watch. There is a place for it now behind the goal, and people have begun to explain to it what is happening."})},la={};for(let[t,e]of Object.entries(Gr))la[t]=(a,i)=>Nr(e(a,i));function Yr(t){return t<1?1:t}var{floor:ct,min:gt,max:Pe,abs:Or}=Math,St=7849,Pr=t=>t<16?0:t<24?.68+.04*(t-16):t<30?1:Pe(.3,1-.055*(t-30)),Aa=(t,e)=>Pr(t.y-t.born[e])*(.1+.27*t.trait[e*v+5]+.15*t.trait[e*v+2]+.18*t.skill[e*L+10]+.12*t.skill[e*L+4]+.32*((N(t.uid[e],St,7)&1023)/1023)),Ft=(t,e,a)=>(e.sq[a]||[]).filter(i=>t.at.has(i)),li=(t,e,a)=>{let i=Ft(t,e,a),o=0;for(let r of i)o+=Aa(t,t.at.get(r));return o/e.side},xr=(t,e,a)=>{let i=t.o.length,o=t.o.indexOf(e);if(o<0||i<4)return-1;let r=t.o[(o+1+a%12)%i];return r===e?-1:r},Vr=t=>t.o.map(e=>[e,...t.t[e]||[0,0,0,0]]).sort((e,a)=>a[1]-e[1]||a[2]-a[3]-(e[2]-e[3])||a[2]-e[2]||e[0]-a[0]);function ha(t,e){e.o=t.ward.filter(i=>i.open&&t.folk[i.d].length>40).map(i=>i.d),e.t={},e.sq={};let a={};for(let i in e.loan){let o=t.at.get(+i);if(o===void 0||!e.o.includes(e.loan[i])){delete e.loan[i];continue}(a[e.loan[i]]||=[]).push(o)}for(let i of e.o){e.t[i]=[0,0,0,0];let o=t.folk[i].filter(r=>!(t.uid[r]in e.loan)).concat(a[i]||[]).map(r=>[t.uid[r],Aa(t,r)]).filter(r=>r[1]>0).sort((r,s)=>s[1]-r[1]||r[0]-s[0]).slice(0,e.side);e.sq[i]=o.map(r=>r[0]);for(let[r]of o){let s=e.p[r];s?s[1]=0:e.p[r]=[0,0,0,ct(t.y)]}}}function hi(t,e){let a=t.D,i=-1,o=-1;for(let r=0;r<t.cap;r++){if(t.uid[r]<0)continue;let s=t.y-t.born[r];if(s<8||s>14)continue;let l=t.trait[r*v+5]+.4*t.trait[r*v+2]+t.uid[r]%97*1e-5;l>o&&(o=l,i=r)}return e.ball=a.int(8),e.goal=a.int(6),e.side=5+a.int(3),e.w=1,e.i=.6,e.on=1,e.from=ct(t.y),e.g=[0,0,0],i>=0&&(e.by=t.uid[i],e.who=t.name(i),e.d=t.dist[i],t.fame[i]+=.6,t.recall(i,"league",3,`thought of ${e.name}`),t.stir(i,u.pride,.5)),i}var Ai={id:"league",k:40*3600,begin(t){t.D.key(St,1,0);let e={name:t.tongue.place(t.D),p:{},loan:{},n:{},run:[-1,0],cups:[],hall:[],was:[],ruled:0,gone:0},a=hi(t,e);return ha(t,e),t.note("league",7.5,{d:e.d,p:a>=0?[e.by]:[],n:[e.who],name:e.name,b:e.ball,g:e.goal,s:e.side,age:a>=0?ct(t.y-t.born[a]):9,m:e.o.length}),e},month(t,e,a,i){if(!e.on)return;let o=xr(e,a.d,i),r=a.d;if(o<0)return;let s=t.D;s.key(St,i,r);let l=li(t,e,r),n=li(t,e,o),h=[Ft(t,e,r),Ft(t,e,o)],A=[0,0],d=[.17*e.w+.62*(l-n)+.02,.17*e.w+.62*(n-l)];for(let c=0;c<8;c++)for(let f=0;f<2;f++)if(h[f].length&&s.r()<Pe(.025,gt(.55,d[f]))){A[f]++;let m=s.weigh(h[f],y=>{let E=Aa(t,t.at.get(y));return E*E*E+.001}),I=e.p[m];I&&(I[0]++,I[1]++)}let g=e.t[r],w=e.t[o];g[3]++,w[3]++,g[1]+=A[0],g[2]+=A[1],w[1]+=A[1],w[2]+=A[0],A[0]===A[1]?(g[0]+=e.draw===0?0:1,w[0]+=e.draw===0?0:1,e.g[2]++):(A[0]>A[1]?g:w)[0]+=3,e.g[0]++,e.g[1]+=A[0]+A[1];let B=Or(A[0]-A[1]),p=A[0]>=A[1]?r:o,b=p===r?o:r,D=t.quarrels.find(c=>!c.end&&(c.a===r&&c.b===o||c.a===o&&c.b===r));if(D&&(e.hot===void 0||e.season-e.hot>2)){e.hot=e.season;let c=B===0?0:B>2?2:1;D.heat+=c===0?-.12:c===2?.08:-.03,t.wave(b,u.anger,c?.03:0),t.note("derby",1.7,{d:r,r:o,s:A,v:c,m:i,n:[s.pick(h[c&&p===o?1:0].map(f=>t.who(f)))||""]})}B>(e.most||4)&&e.cups.length>1&&(e.most=B,t.note("rout",2.3,{d:p,r:b,s:[Pe(...A),gt(...A)],m:i}))},year(t,e,a){let i=t.D;if(i.key(St,2,a),!e.on){if(e.gone++,e.gone>12&&i.r()<.05){let c=e.who,f=e.from,m=hi(t,e);ha(t,e),t.note("leagueback",5,{d:e.d,p:m>=0?[e.by]:[],n:[e.who,c],name:e.name,b:e.ball,g:e.goal,s:e.side,y0:f,gone:e.gone,m:e.o.length}),e.gone=0}return}e.w*=.993;let o=Vr(e),r=o[0][0],s=o[1][0],l=o[0][1]-o[1][1],n=e.was.length&&e.was.at(-1)===r,h=Ft(t,e,r);e.season=(e.season||0)+1,e.run=e.run[0]===r?[r,e.run[1]+1]:[r,1];let A=e.n[r]||0;e.n[r]=A+1,e.cups.push([a,r]),e.cups.length>120&&e.cups.shift(),e.was=o.map(c=>c[0]);let d=null,g=0;for(let c of e.o)for(let f of e.sq[c]){let m=e.p[f];m&&m[1]>g&&(g=m[1],d=[f,c])}let w=[...h].sort((c,f)=>e.p[f][0]-e.p[c][0]||c-f)[0];for(let c of h){let f=t.at.get(c);t.fame[f]+=.12,t.recall(f,"league",1.4+.2*gt(4,e.p[c][2]),`won the cup with ${t.wardName(r)}`),t.stir(f,u.pride,.3),t.stir(f,u.joy,.3),e.p[c][2]++}t.wave(r,u.joy,.06),t.wave(r,u.pride,.05),l===0&&t.wave(s,u.grief,.02);let B=e.season===1,p=!A&&!B,b=w!==void 0?ct(t.y-t.born[t.at.get(w)]):0;if(t.note("cup",1.35+(B?3.4:0)+(p?.75:0)+(l===0?.55:0)+(n?1.5:0)+(e.run[1]===3||e.run[1]%5===0?.8:0),{d:r,r:s,p:[w,d?.[0]].filter(c=>c!==void 0),n:[t.who(w),d?t.who(d[0]):""],g,mar:l,pts:o[0][1],c:A+1,run:e.run[1],m:e.season,age:b,one:B?1:0,fresh:p?1:0,last:n?1:0,x:d?d[1]:r,cg:w!==void 0?e.p[w][0]:0}),d&&g>4&&o.findIndex(c=>c[0]===d[1])>o.length/2&&!(d[0]in e.loan)&&i.r()<.45&&t.at.has(d[0])){let c=t.at.get(d[0]),f=t.mate[c]>=0?t.who(t.mate[c]):"";e.loan[d[0]]=r,t.recall(c,"league",2,`went to play for ${t.wardName(r)}`),t.wave(d[1],u.anger,.04),t.note("transfer",1.75,{d:d[1],r,p:[d[0]],n:[t.who(d[0]),f],g,m:e.season})}let D=new Set;ha(t,e);for(let c of e.o)for(let f of e.sq[c])D.add(f);for(let c of Object.keys(e.p).map(Number).sort((f,m)=>f-m)){if(D.has(c))continue;let f=e.p[c],m=t.at.get(c);if(f[0]>80){e.hall.push([c,t.who(c),f[0],f[3],a,f[2]]),e.hall.sort((y,E)=>E[2]-y[2]||y[0]-E[0]);let I=e.hall[0][0]===c;e.hall.length=gt(e.hall.length,14),m!==void 0&&(I||f[0]>135||f[2]>3&&f[0]>70)&&(t.fame[m]+=.5,t.note("lastgame",I&&e.season>6?2.7:1.5,{d:t.dist[m],p:[c],n:[t.name(m)],g:f[0],c:f[2],age:ct(t.y-t.born[m]),y0:f[3],best:I?1:0,m:e.season}))}delete e.p[c]}if(e.i=Pe(0,gt(1,e.i+(l<3?.035:l>8?-.03:0)+(p||n?.05:0)-.02*Pe(0,e.run[1]-2)-.019)),e.season%5===0){let c=e.g[1]/Pe(1,e.g[0]),f=e.g[2]/Pe(1,e.g[0]);e.g=[0,0,0];let m=c>3.5?1:c<2.1?2:f>.3&&e.draw!==0?3:e.i<.35&&e.side>3?4:0;m&&(e.ruled++,m===1&&(e.w*=.86),m===2&&(e.w*=1.17),m===3&&(e.draw=0),m===4&&(e.side--,e.i+=.14),t.note("ruling",1.9,{v:m,m:e.season,c:e.ruled,x:+c.toFixed(1),s:e.side,d:r,n:[w!==void 0?t.who(w):e.who]}))}t.mind&&!e.ref&&(e.ref=1,t.note("referee",3.2,{d:r,n:[t.mind.name],m:e.season})),e.i<.12&&(e.on=0,e.gone=0,t.note("leagueend",4.6,{d:r,n:[e.who],name:e.name,m:e.season,y0:e.from,c:e.n[r],run:e.run[1]}))},tell:la};var di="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";var be=`arches|Roman arches need no glue: every stone leans on the next one.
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
`).map(t=>t.split("|"));var x=t=>t.split(", "),da=t=>t.charAt(0).toUpperCase()+t.slice(1),P=x("Kettle, Thimble, Button, Heron, Tooth, Owl, Ladder, Pin, Feather, Umbrella, Spoon, Mirror, Letter, Sock, Lemon, Needle, Comb, Candle, Key, Shell, Kite, Bell, Hinge, Whistle, Raindrop, Crumb, Echo, Doorknob, Sparrow, Pebble, Cog, Ribbon, Acorn, Secret, Apology, Yawn, Promise, Tuesday, Shadow, Footstep, Snore, Question, Glove, Sneeze, Teapot, Pocket, Biscuit, Lantern, Moth, Chimney, Star, Cork, Marble, Splinter, Anchor, Blanket, Compass, Pickle, Curtain, Drum, Fig, Goose, Hammock, Inkwell, Jar, Knot, Leaf, Mitten, Nutshell, Onion, Pillow, Quill, Radish, Saucer, Trumpet, Violin, Wheel, Whisper, Almanac, Bramble, Cradle, Domino, Ember, Fiddle, Goblet, Harvest, Icicle, Jigsaw, Kernel, Locket, Magpie, Noodle, Orchard, Pepper, Quilt, Rudder, Sundial, Tambourine, Vowel, Walnut, Yarn, Zither"),Wr=x("Quiet, Crooked, Patient, Hollow, Early, Late, Borrowed, Upside-Down, Sleepless, Gentle, Stubborn, Humming, Second, Last, Unlikely, Leaning, Warm, Sideways, Polite, Forgetful, Brave, Windy, Whispering, Yellow, Blue, Singing, Reluctant, Secret, Unhurried, Double, Floating, Honest, Curious, Lopsided, Tuesday, Salted, Velvet, Paper, Silver, Barefoot, Blinking, Woven, Grateful, Midnight, Endless, Startled, Wandering, Careful, Nameless, Golden, Rattling, Folded, Hungry, Thankful, Unfinished, Listening, Slow, Laughing, Half-Remembered, Other"),vt=x("Two, Three, Four, Five, Six, Seven, Eight, Nine, Ten, Eleven, Twelve, Thirteen, Seventeen, Nineteen, Forty, a Hundred, Sixty-One, Not Quite Three"),jr=["House, Home, Nest, Roof, Hearth, Lodge, Corner, Doorstep","House, Nest, Pair, Knot, Half and Half","Nursery, Cradle, Little House, Climbing House","Tea House, Kettle, Parlour, Long Table","Watch, Lookout, Eye, Tall Ears","Observatory, Eye, Lens, Star Room","Chapel, Hush, Little Temple, Kneeling House","Dance Hall, Floor, Whirl, Ballroom","Workshop, Bench, Forge, Tinkery","Stone, Light, Keeping Place, Remembering","School, Asking House, Classroom, Blackboard","Library, Stacks, Reading House, Margin","Baths, Steam, Warm Room, Basin","Market, Stalls, Exchange, Barrow","Stage, Theatre, Curtain, Applause","Garden, Green, Orchard, Hedge","Glasshouse, Winter Garden, Fernery, Orangery","Mill, Wheel, Grindstone, Turning House","Light, Lighthouse, Lamp, Beam","Gate, Arch, Threshold, Way Through","Infirmary, Mending House, Soup Kitchen, Bandage","Museum, Cabinet, Collection, Long Memory","Tower, Spire, Finger, Ascent","Bandstand, Trumpet, Interval, Encore","Granary, Loaf, Store, Full Cupboard","Mast, Kite, Rigging, Windcatcher"].map(x),gi=x("As High as It Went, Not Finished Yet, Nobody Asked For This, Mind the Step, It Was Cheaper Upstairs, Better Than Nothing at All, There Was Still Some Brass Left, Look Up, Almost Straight, We Said We Would, This Way Up, Please Knock Twice, Where the Wind Turns Round, Room for One More, It Looked Smaller on Paper, A Good Place to Stop, The Neighbours Were Against It, Just in Case, Longer Than Expected, Ask Next Door, The View Is Free, Somebody Had To, Wait Here, Everything We Had, One Day This Will Lean, Built in the Rain, Without a Plan, Because It Was There, Two Ladders High, The Roof Came First, Enough for Now, What the Stone Wanted, Closed on Thirteen, Second Thoughts, The Long Way Round, Before the Paint Was Dry, Good Morning, Until Further Notice, The Best We Could, Hold On"),Ut=new Set(P),Z=Wr.filter(t=>!Ut.has(t));Z.forEach(t=>Ut.add(t));var zr=jr.map(t=>{let e=t.filter(a=>!Ut.has(a));return e.forEach(a=>Ut.add(a)),e}),Ei=Math.floor,ci=t=>/(s|sh|ch|x|z)$/.test(t)?t+"es":/[^aeiou]y$/.test(t)?t.slice(0,-1)+"ies":t==="Goose"?"Geese":t==="Tooth"?"Teeth":t==="Leaf"?"Leaves":t+"s",ye=(t,...e)=>e.map(a=>{let i=a[t%a.length];return t=Ei(t/a.length),i}),Ce=(...t)=>t.reduce((e,a)=>e*a.length,1);function Bi(t,e){let a=zr[e.kind],i=t.pick(a),[o,r]=e.why,s=String(r||"").split(" ")[0],l=t.r(),n=null;if(o==="lost"&&l<.72?n=t.pick([`For ${s}`,`${s}'s ${i}`,`Where ${s} Sat`,`Still, ${s}`,`${s} Would Have Liked It`,`${i} for ${s}`,`The Chair of ${s}`]):o==="child"&&l<.66?n=t.pick([`${s}'s ${i}`,`Room for ${s}`,`${s}, Aged Nothing`,`${i} for ${s}`,`Wake Up, ${s}`]):o==="wed"&&l<.7?n=t.pick([`${e.given} and ${s}`,`${s} and ${e.given}`,`The ${i} of ${e.given} and ${s}`,`${s}, Yes`]):o==="idea"&&l<.62&&(n=t.pick([`The ${da(r)} ${i}`,`${i} of the ${da(r)}`,`${da(r)}`])),n&&e.fresh(n))return n;for(let p=0;p<6;p++){let b=t.r(),D=-1;if(n=null,b<.2){if((D=e.seq("a"+e.kind,Ce(a,vt,P)))>=0){let[c,f,m]=ye(D,a,vt,P);return`The ${c} of ${f} ${ci(m)}`}}else if(b<.36){if((D=e.seq("b"+e.kind,Ce(Z,a)))>=0){let[c,f]=ye(D,Z,a);return`The ${c} ${f}`}}else if(b<.49){if((D=e.seq("c",P.length*(P.length-1)))>=0){let c=D%P.length,f=(c+1+Ei(D/P.length))%P.length;return`${P[c]} and ${P[f]}`}}else if(b<.63){if((D=e.seq("d",Ce(Z,P)))>=0){let[c,f]=ye(D,Z,P);return`The ${c} ${f}`}}else if(b<.67){if((D=e.seq("e",gi.length))>=0)return gi[D]}else{if(b<.69)return`Number ${e.n}`;n=b<.78?`${e.given}'s ${i}`:b<.87?e.tongue():`${e.tongue()} ${i}`}if(n&&e.fresh(n))return n}let h=e.seq("f"+e.kind,Ce(Z,a,vt,Z,P)),[A,d,g,w,B]=ye(h,Z,a,vt,Z,P);return`The ${A} ${d} of ${g} ${w} ${ci(B)}`}var Zr=[x("Pearl, Egg, Moon, Eye, Berry, Cheek, Planet, Bubble"),x("Finger, Post, Reed, Candle, Stem, Pipe, Bone"),x("Thorn, Beak, Tooth, Hat, Spike, Icicle, Tent"),x("Plate, Coin, Halo, Lily Pad, Hat Brim, Record, Button"),x("Brick, Toffee, Die, Drawer, Loaf, Suitcase"),x("Ring, Hoop, Orbit, Bracelet, Echo, Bagel"),x("Leaf, Feather, Tongue, Fin, Petal, Ear, Paddle"),x("Horn, Tail, Tusk, Question Mark, Eyebrow, Crook, Claw"),x("Gear, Star, Cog, Snowflake, Daisy, Sun, Biscuit"),x("Drop, Pear, Bud, Onion, Flame, Tear, Fig"),x("Cup, Tulip, Bell, Nest, Goblet, Trumpet, Bonnet"),x("Shard, Splinter, Icefall, Quartz, Comet, Sting")],Rt=x("Nods, Listens, Hums, Points, Waits, Winks, Remembers, Leans, Forgives, Counts, Glows, Sighs, Turns Its Back, Sees You, Never Blinks, Knows the Way, Keeps Watch, Says Nothing, Holds Its Breath, Catches Rain, Startles Pigeons, Looks Down on Nobody"),ga=new Set([...P,...Z]),Di=Zr.map(t=>{let e=t.filter(a=>!ga.has(a));return e.forEach(a=>ga.add(a)),e}),wi=Di.flat();function Qi(t,e){let a=e.a%12,i=Di[a];for(let n=0;n<5;n++){let h=t.r(),A=-1,d=null;if(h<.2){if((A=e.seq("p"+a,Ce(Z,i)))>=0)return ye(A,Z,i).join(" ")}else if(h<.38){if((A=e.seq("t"+a,Ce(P,i)))>=0)return ye(A,P,i).join(" ")}else if(h<.5){if((A=e.seq("s"+a,Ce(i,wi)))>=0)return ye(A,i,wi).join(" with ")}else if(h<.6){if((A=e.seq("r"+a,Ce(i,Rt)))>=0)return`The ${ye(A,i,Rt).join(" That ")}`}else if(h<.8){if((A=e.seq("q"+a,Ce(Z,P,i)))>=0)return ye(A,Z,P,i).join(" ")}else{let g=e.tongue();d=h<.88?`${e.given}'s ${t.pick(i)}`:ga.has(g)?null:h<.94?g:`${g} ${t.pick(i)}`}if(d&&e.fresh(d))return d}let[o,r,s,l]=ye(e.seq("z"+a,Ce(Z,P,i,Rt)),Z,P,i,Rt);return`The ${o} ${r} ${s} That ${l}`}var ui=x("teach, hide, count, apologise to, sing to, forgive, listen to, keep, repair, wait for, weigh, collect, warm, argue with, rehearse, sort, set free, remember, thank, race, paint, write to, look after, understand, measure, whisper to, have breakfast with, grow, compare, invite, untangle, imitate, comfort, name, tune, ripen, polish, interview, outstare, believe in, swap, unlearn, celebrate, be kinder to"),fi=x("umbrellas, the rain, lost buttons, echoes, left-over Sundays, shy people, grandmothers, unfinished songs, the moon, shadows, cats of all sizes, small fears, old letters, the wind, snails, strangers, good ideas, bad ideas, clouds, spare keys, the neighbours, wrong answers, sleepy children, the sea nobody here has seen, cracked cups, the thirteenth hour, other people's dreams, pigeons, promises, silences, first steps, second chances, noisy spoons, the last crumb, secrets, sneezes, ladders, the dark, hiccups, people who have just arrived, people who are about to leave, questions, everything round, dust, the colour blue, kettles, late trains, laughter, stars, yawns, moths, one's own feet"),mi=x("before breakfast, when nobody is looking, by candlelight, in pairs, without raising one's voice, until it helps, on one leg, for as long as it takes, in the right order, from very high up, free of charge, twice, with the windows open, in the dark, one at a time, properly for once, in all weathers, after the music stops, and then have soup, very slowly, out loud, under one roof, without being laughed at, in a good light, and mean it, in the wrong shoes, on rainy Tuesdays, in turns, with both hands, as if it were easy, a little every day, where the echo is best, and tell nobody, without a plan, at eye level, for the first time"),pi=(t,e,a)=>{let i=t.pick(e);for(;i===a;)i=t.pick(e);return i},ca=t=>{let e=t.r(),a=t.pick(ui),i=t.pick(fi),o=pi(t,ui,a),r=pi(t,fi,i);return e<.8?`to ${a} ${i} ${t.pick(mi)}`:e<.9?`to ${a} ${i} and to ${o} ${r}`:`so that ${i} and ${r} can meet ${t.pick(mi)}`},ki={drum:"to set one storey on another",taper:"to let a wall lean inwards without falling",columns:"to make a roof stand on legs",arches:"to let a gap carry the weight",split:"to let one tower become several",dome:"to close a room with a dome",ring:"to hang a ring round a tower with nothing holding it",fins:"to give a wall ribs",petals:"to make stone open like a flower",helix:"to wind a stair round the outside",annex:"to grow a small house out of the side of a large one",balcony:"to let a floor stick out into the air",shift:"to set the next storey askew",chapels:"to let small rooms gather round a big one",shell:"to build the way a snail does",sails:"to make walls that belly out in the wind",wheel:"to let a part of a house go round",garden:"to grow things on a roof",lantern:"to make a whole room shine",spire:"to end a house in a point",lattice:"to build a tower out of holes",bowl:"to set a dish on a tower to catch the sky",steps:"to build a hill to live on",beads:"to thread rooms on a mast like beads",arms:"to give a tower branches",crystal:"to make a house grow like a crystal",wave:"to make a wall that is never straight",chains:"to hang lights from nothing much",books:"to stack floors like books and turn each a little",gate:"to build a house one can walk right through",cage:"to build only the ribs and leave out the house",pool:"to carry water upstairs and keep it there"},yi=t=>["","on the roof of another","on the roof of a house on a roof","three houses up"][t]||`${t} houses up`,Ci=t=>(/^[aeiou]/i.test(t)?"an ":"a ")+t,Xr={long:(t,e)=>({h:"They have stopped pulling things down",t:`For a generation the land beside the watch has been full, and whoever wanted to build had to raze something first. Today they simply went on, past the last house, out along the workbench. ${e.c.toLocaleString("en")} plots have been counted between here and the edge, and when those are taken, somebody said, there are always the roofs.`,i:"crane"}),longup:(t,e)=>({h:e.l===1?"A house on a house":`Now ${yi(e.l)}`,t:`${e.n[0]} is building \u201C${e.n[1]}\u201D ${yi(e.l)}. The people underneath were asked. They said it would be nice to hear footsteps.`,i:"crane"}),longgreat:(t,e)=>({h:`${e.n[1]}: the largest thing for streets around`,t:`${e.n[0]} has been given one of the few great plots, and means to use all of it for ${Ci(wt[e.v][0])}.`,i:"crane"}),longmile:(t,e)=>({h:e.c===1?"The first one is finished":`${e.c.toLocaleString("en")} buildings on the new land`,t:e.c===1?`\u201C${e.n[1]}\u201D by ${e.n[0]} stands past the last old house, all by itself. People walk out to it in the evening to see how far that is.`:`Number ${e.c.toLocaleString("en")} is \u201C${e.n[1]}\u201D by ${e.n[0]}. ${e.x.toLocaleString("en")} beds have been made up out there by now, and no two of the houses are alike. Somebody has gone round and checked.`,i:"crane"}),longfind:(t,e)=>({h:`${e.n[0]} finds out how ${ki[xe[e.v]]}`,t:`It happened at \u201C${e.n[1]}\u201D, more or less by mistake. From now on it can be learned, copied, and done badly by others.`,i:"idea"}),longlore:(t,e)=>({h:`Something from the big world: ${ki[xe[e.o]]||"how to build"}`,t:`${be[e.v]?.[1]||""} ${e.n[0]} read it, read it again out loud, and by the evening three people were trying it out.`,i:"book"}),longvote:(t,e)=>({h:`They have decided: ${e.n[0]}`,t:`Three plans were pinned to the wall, and ${e.x} people came to choose. \u201C${e.n[0]}\u201D had ${e.c[0]}, \u201C${e.n[1]}\u201D ${e.c[1]}, \u201C${e.n[2]}\u201D ${e.c[2]}. Now everybody builds the first one together, those who were against it as well.`,i:"crane"}),longbig:(t,e)=>({h:`${e.n[0]} is finished`,t:`${e.c} of them worked on it, with parts that did not exist before anybody needed them. ${e.v} out of a hundred like it. The others say they will get used to it.`,i:"crane"}),longpart:(t,e)=>({h:`Everybody wants the \u201C${e.n[1].replace(/^The /,"")}\u201D`,t:`${e.n[0]} made it for one house, on a bench in the yard. It has now been built into ${e.c}, and people have begun to change it: a little longer, a little rounder, with ears.`,i:"idea"}),longword:(t,e)=>({h:`They call it ${Ci(e.name)}`,t:`There has never been a word for the way ${e.n[0]} did it at \u201C${e.n[1]}\u201D. Now there is, and once a thing has a name everybody wants one.`,i:"word"})},wa={};for(let[t,e]of Object.entries(Xr))wa[t]=e;var{floor:j,ceil:$r,min:X,max:Ee,abs:Ca,sqrt:ya}=Math,bi=4294,_e=240,_r=40,es=t=>{let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",a=new Uint8Array(128);for(let s=0;s<64;s++)a[e.charCodeAt(s)]=s;let i=t.length,o=t[i-2]==="="?2:t[i-1]==="="?1:0,r=new Uint8Array(i/4*3-o);for(let s=0,l=0;s<i;s+=4){let n=a[t.charCodeAt(s)]<<18|a[t.charCodeAt(s+1)]<<12|(t[s+2]==="="?0:a[t.charCodeAt(s+2)])<<6|(t[s+3]==="="?0:a[t.charCodeAt(s+3)]);r[l++]=n>>16,l<r.length&&(r[l++]=n>>8&255),l<r.length&&(r[l++]=n&255)}return r},$=(()=>{let t=es(di),e=new DataView(t.buffer),a=t.length/10,i={n:a,x:new Float64Array(a),z:new Float64Array(a),r:new Float64Array(a),ry:new Uint8Array(a),st:new Uint16Array(a),p:new Float64Array(a)};for(let o=0;o<a;o++){let r=o*10;i.x[o]=e.getInt16(r,!0)/20,i.z[o]=e.getInt16(r+2,!0)/20,i.r[o]=t[r+4]/14,i.ry[o]=t[r+5],i.st[o]=e.getUint16(r+6,!0),i.p[o]=e.getUint16(r+8,!0)/10}return i})(),ua=[],fa=t=>{if(ua[t])return ua[t];let e=[],a=(t+1)*_e;for(let i=0;i<$.n;i++)$.p[i]<a&&e.push([$.p[i]-_e*j($.p[i]/_e),i]);return e.sort((i,o)=>i[0]-o[0]||i[1]-o[1]),ua[t]=Uint32Array.from(e,i=>i[1])},ma=j(1532/_e)+1;function Ve(t){let e=0;for(;e<ma;e++){let o=fa(e).length;if(t<o){let r=fa(e)[t];return[r,e-j($.p[r]/_e)]}t-=o}let a=fa(ma),i=a[t%a.length];return[i,ma+j(t/a.length)-j($.p[i]/_e)]}var xe=["drum","taper","columns","arches","split","dome","ring","fins","petals","helix","annex","balcony","shift","chapels","shell","sails","wheel","garden","lantern","spire","lattice","bowl","steps","beads","arms","crystal","wave","chains","books","gate","cage","pool"],Ie=t=>xe.indexOf(t),Ii=["drum","taper","columns","arches","dome","fins","balcony","shift","garden","lantern","spire","steps"].map(Ie),Mi=new Set(["dome","spire","bowl","lantern","petals","crystal","sails","shell"].map(Ie)),ts=new Set(["drum","taper","columns","arches","steps","lattice","beads","wave","books","cage"].map(Ie)),wt=[["house",0],["house for two",0],["nursery",1,"garden"],["tea house",1,"balcony"],["watchtower",0,"spire"],["observatory",2,"dome"],["chapel",1,"spire"],["dance hall",2,"arches"],["workshop",1,"wheel"],["memorial",0,"lantern"],["school",2,"steps"],["library",2,"books"],["bath house",2,"pool"],["market",2,"arches"],["stage",2,"shell"],["garden",1,"garden"],["glasshouse",1,"cage"],["mill",1,"wheel"],["lighthouse",1,"lantern"],["gatehouse",2,"gate"],["infirmary",2,"balcony"],["museum",2,"columns"],["tower",1,"spire"],["bandstand",1,"columns"],["granary",1,"dome"],["kite mast",0,"sails"]],as=["F6F1E4","EFE3C8","DDE6EC","F3D9CF","CFE0D2","E9D6A8","F8F8F4","C8D4EE","E6D3E2","D8D2C4","F2C9B0","BFD8D2","EAD7B7","D9C7E8","F7E3A1","C7DDB5","EFB8A6","B9C9DB","F4EDD8","A9C4B8","8FB0C9","E7A98C","3E5C8A","7A2E3B","2F6B5E"],is=["2C5BD0","A3243B","3FA37A","C9762B","5A3E8E","1F2E6E","8A5A2B","D98B7A","2E8C8C","6E7B52","C2476B","4A6FA5","E0A030","37474F","B5533C","7D3C98","16A085","D35400","34568B","88B04B","F0C75E","955251","009B77","DD4124"],os=["C9973A","B87333","D9D4C7","1F2E6E","A3243B","E8C15A","7F8C8D","5FA08C","F2F2EC","3B2F2F"],Ea=t=>(t+256).toString(16).slice(1),Jt=(t,e,a)=>{let i="";for(let o=0;o<6;o+=2)i+=Ea(Ee(0,X(255,parseInt(e.slice(o,o+2),16)+t.int(2*a+1)-a)));return i},ut=t=>{let e=[];for(let a=0;a+7<t.length;a+=8)e.push([0,2,4,6].map(i=>parseInt(t.slice(a+i,a+i+2),16)));return e},vi=t=>t.map(e=>e.map(Ea).join("")).join(""),Li=t=>({b:Array.from({length:10},(e,a)=>parseInt(t.slice(a*2,a*2+2),16)),c:[20,26,32].map(e=>t.slice(e,e+6))}),rs=t=>t.b.map(Ea).join("")+t.c.join(""),Si=(t,e)=>{let a=s=>(parseInt(s.slice(0,2),16)*3+parseInt(s.slice(2,4),16)*6+parseInt(s.slice(4,6),16))/2550,i=s=>.5+(parseInt(s.slice(0,2),16)-parseInt(s.slice(4,6),16))/510,o=0,r=0;for(let[s,l,n]of t)(s===0||s===1||s===19||s===20)&&(o+=n/255),(s===2||s===3||s===20||s===30)&&r++;return[X(1,t.length/11),e.b[0]/255,e.b[1]/255,X(1,o/3),X(1,r/3),a(e.c[0]),i(e.c[1]),(t[0][0]*7+t[t.length-1][0]*3)%32/32]},Ri=(t,e)=>{let a=0;for(let i=0;i<t.length;i++)a+=Ca(t[i]-e[i]);return a/t.length};function ss(t,e,a,i,o=[],r=!1){let s=t.D,l=e.last,n=t.gene.subarray(a*W,a*W+W),h=t.trait[a*v+5]*.6+t.trait[a*v+2]*.4,A=l.length?s.weigh(l,f=>.05+(f[3]/100)**2):null,d=l.length?s.weigh(l,f=>.1+f[3]/100):null,g=[],w,B=0,p=0,b=()=>s.yes(.34)&&e.words.length?["w",s.pick(e.words)]:s.pick(e.known),D=f=>[f,s.int(256),s.int(256),s.int(256)],c=f=>{if(Array.isArray(f)){for(let m of ut(f[1].g))g.push([m[0],...[1,2,3].map(I=>Ee(0,X(255,m[I]+s.int(41)-20)))]);f[1].n++}else g.push(D(f))};do{if(g=[],A&&s.yes(.8)){let S=ut(A[1]),K=ut(d[1]),ee=1+s.int(S.length),te=s.int(K.length);g=S.slice(0,ee).concat(K.slice(te)).map(ce=>[ce[0],...[1,2,3].map(H=>s.yes(.55)?ce[H]:Ee(0,X(255,ce[H]+s.int(121)-60)))])}else{let S=2+s.int(3);for(let K=0;K<S;K++)c(b())}for(let S=0,K=1+s.int(2+j(3*h));S<K;S++){let ee=s.r(),te=s.int(g.length||1);if(ee<.42){let ce=g.splice(te);c(b()),g.push(...ce)}else if(ee<.62&&g.length>3)g.splice(te,1);else if(ee<.82&&g.length)g[te]=D(s.pick(e.known));else if(g.length>2){let ce=s.int(g.length);[g[te],g[ce]]=[g[ce],g[te]]}}let f=wt[i][2];f&&!g.some(S=>S[0]===Ie(f))&&g.splice(1+s.int(g.length),0,D(Ie(f)));for(let S of o)g.some(K=>K[0]===S)||g.splice(1+s.int(g.length),0,D(S));if(r)for(;g.length<11;)g.splice(1+s.int(g.length-1),0,D(s.pick(e.known)));for(;g.length>(r?16:10);)g.splice(1+s.int(g.length-2),1);(!g.length||!ts.has(g[0][0]))&&g.unshift(D(s.pick([0,0,1,2,3,22]))),Mi.has(g[g.length-1][0])||g.push(D(s.pick([...Mi].filter(S=>e.known.includes(S)))));let m=A?Li(A[2]):null,I=d?Li(d[2]):null,y=t.ward[t.dist[a]],E=(S,K)=>m&&s.yes(.4)?m.b[S]:I&&s.yes(.4)?I.b[S]:K,Q=(S,K,ee)=>{let te=s.r();return m&&te<.3?Jt(s,m.c[S],9):te<.42&&y.cols?Jt(s,y.cols[S].slice(1),12):te<.55&&I?Jt(s,I.c[S],12):Jt(s,K[(n[ee]+s.int(5))%K.length],10)};w={b:[E(0,n[0]),E(1,n[1]),E(2,n[2]^s.int(64)),E(3,n[3]^s.int(64)),E(4,n[4]^s.int(64)),E(5,s.int(256)),E(6,n[5]),E(7,s.int(256)),s.int(256),s.int(256)],c:[Q(0,as,6),Q(1,is,7),Q(2,os,8)]};let k=Si(g,w);p=1;for(let S of l)p=X(p,Ri(k,S[5]));B++}while(p<.085-B*.004&&B<14);return{g:vi(g),t:rs(w),f:Si(g,w),p:A?[A[0],d[0]]:[]}}var ns=t=>(t+256).toString(16).slice(1),pa=t=>{let e=[];for(let a=0;a<t.length;a+=2)e.push(parseInt(t.slice(a,a+2),16));return e};function ls(t,e,a,i){let o=t.D,r=i?4+o.int(3):1+(o.yes(.55)?1:0)+(o.yes(.2)?1:0),s=[0,1,2,3,4],l=[];for(let n=0;n<r;n++){let h=s.length?s.splice(i&&n===0?0:o.int(s.length),1)[0]:o.int(5),A=o.int(256),d=e.cat.length>5&&o.yes(.44)?o.weigh(e.cat,b=>(.04+(b[4]/100)**2)/(1+.3*b[5])):null;if(d&&d[5]++,d&&o.yes(.45)){l.push({n:d[0],m:d[1],g:d[2],r:h,s:A,by:d[3],o:1}),(d[5]===5||d[5]===25)&&t.note("longpart",1.6,{n:[d[3],d[1]],c:d[5],v:d[0]});continue}let g;if(d){g=pa(d[2]);let b=2+o.int(5);for(let D=0;D<b;D++){let c=o.int(g.length);g[c]=o.yes(.6)?Ee(0,X(255,g[c]+o.int(81)-40)):o.int(256)}o.yes(.35)&&g.length<44?g.push(...Array.from({length:6},()=>o.int(256))):o.yes(.2)&&g.length>20&&g.splice(g.length-6,6)}else if(e.cat.length>3&&o.yes(.3)){let b=pa(o.pick(e.cat)[2]),D=pa(o.pick(e.cat)[2]),c=2+6*(1+o.int(j((b.length-2)/6)));g=b.slice(0,c).concat(D.slice(2+6*o.int(j((D.length-2)/6)))).slice(0,44)}else g=Array.from({length:2+6*(2+o.int(5))},()=>o.int(256));let w=g.map(ns).join("");if(e.cat.some(b=>b[2]===w)){n--;continue}let B=Qi(o,{a:g[2],given:t.given[a],tongue:()=>t.tongue.name(o),seq:Ki(e),fresh:Ti(e)}),p=t.name(a);e.pn++,e.cat.push([e.pn,B,w,p,50,1]),l.push({n:e.pn,m:B,g:w,r:h,s:A,by:p,...d&&{of:d[1]}})}for(;e.cat.length>84;){let n=0;for(let h=1;h<e.cat.length-24;h++)e.cat[h][4]<e.cat[n][4]&&(n=h);e.cat.splice(n,1)}return l}var hs=[4,6,9,22,10,14,13,19,3,21,15,8,17,25,18,11];function Ui(t,e,a){let i=t.D,o=a*U,r=t.feel,s=t.mem[a],l=t.y,n=(m,I)=>{for(let y=s.length-1;y>=0;y--)if(s[y][1]===m&&l-s[y][0]<I)return s[y];return null},h=m=>Array.isArray(m[3])?m[3][0]:typeof m[3]=="string"?m[3]:"",A=[],d=(m,I,...y)=>{m>.02&&A.push([m,I,y])},g=n("lost",9);g&&h(g)&&d(.35+1.5*r[o+u.grief],i.pick([9,9,15,6,18]),"lost",h(g)),g=n("child",4),g&&h(g)&&d(.75,i.pick([0,2,2,15]),"child",h(g)),g=n("wed",4),g&&h(g)&&d(.8,i.pick([1,1,0,23]),"wed",h(g)),g=n("moved",6),g&&d(.5,0,"moved"),d(1.1*r[o+u.lonely]-.2,i.pick([3,3,7,23]),"lonely"),d(.9*r[o+u.fear],i.pick([4,20,18,24]),"fear"),d(.8*r[o+u.wonder],i.pick([5,5,21,25,16]),"wonder"),d(.55*r[o+u.joy],i.pick([7,14,23,25]),"joy"),d(.7*r[o+u.anger],i.pick([19,4,14]),"anger"),d(.5*r[o+u.pride],22,"pride"),t.faith[a]>=0&&t.conv[a]>.45&&d(.7*t.conv[a],6,"faith",t.faith[a]),t.trade[a]&&t.trade[a]!=="between trades"&&d(.5,i.pick([8,8,12,17]),"trade",t.trade[a]);let w=t.ideas.filter(m=>!m.dead&&m.name&&(m.by===t.uid[a]||i.yes(.02)));if(w.length){let m=w[i.int(w.length)];d(m.by===t.uid[a]?1:.4,i.pick([8,21,16]),"idea",m.name,m.thing)}let B=e.paper;B&&l-B[0]<14&&d(.32,i.pick([11,21,19,5,14]),"news",B[1],B[2]);let p=t.ward[t.dist[a]],b=0;for(let m=1;m<16;m++)p.need[m]>p.need[b]&&(b=m);d(.5*p.need[b],hs[b],"need",b);let D=e.know.length?e.know[e.know.length-1-i.int(X(6,e.know.length))]:null;D&&d(.75*Ee(.25,1-(l-D[0])/30),i.pick([5,21,10,11,22,16,25,13]),"know",D[1],D[2]),d(.62,0,"room"),d(.2,i.pick([10,11,12,20]),"all");let c=i.weigh(A,m=>m[0]),f=c[2][0]==="know"?D[3]:[];return[c[1],c[2],f]}var As=(t,e,a)=>a===0||!(t.free.some(i=>{let o=Ve(i);return o[0]===e&&o[1]<a})||t.at.some(i=>Ve(i.s)[0]===e));function ds(t,e,a,i,o){gs(e);let r=t.D,s=a%12,l=[3.6,5,7.4][wt[i][1]],n=[0,.5,.866,1,.866,.5,0,-.5,-.866,-1,-.866,-.5][s],h=[-1,-.866,-.5,0,.5,.866,1,.866,.5,0,-.5,-.866][s],A=-1,d=-1e9;for(let g=0;g<e.free.length;g++){let[w,B]=Ve(e.free[g]),p=$.x[w],b=$.z[w],D=$.r[w],c=ya(p*p+b*b);if(!As(e,w,B))continue;let f=.9*(p*n+b*h)/c-.16*Ca(D-l)+.03*(e.free.length-g)+r.r()*.8;if(o){let m=p-o[0],I=b-o[1];f+=1.2/(1+ya(m*m+I*I)/40)}f>d&&(d=f,A=g)}return A<0?-1:e.free.splice(A,1)[0]}var gs=t=>{for(;t.free.length<_r;){let e=t.res.indexOf(t.q);e>=0?t.res.splice(e,1):t.free.push(t.q),t.q++}};function cs(t,e){let a=-1,i=-1,o=new Set([...e.free,...e.res,...e.at.map(r=>r.s)].map(r=>Ve(r)[0]));for(let r=e.q;r<e.q+900;r++){let[s]=Ve(r);if(o.has(s))continue;o.add(s);let l=$.r[s]-(r-e.q)*.0022+t.D.r()*.3;l>i&&(i=l,a=r)}return a>=0&&e.res.push(a),a}var ws=(t,e,a,i,o,r)=>{let s=t.D,l=[t.uid[a]],n=A=>{let d=t.at.get(A);if(d===void 0||d<3600||l.includes(A)||o.has(A)||l.length>=i)return;let g=t.y-t.born[d];g>9&&g<86&&l.push(A)};t.mate[a]>=0&&n(t.mate[a]);for(let A=0;A<6;A++)t.fr[a*6+A]>=0&&t.fa[a*6+A]>.3&&n(t.fr[a*6+A]);let h=t.folk[t.dist[a]];for(let A=0;A<(r?700:60)&&l.length<i;A++){let d=r?3600+s.int(t.cap-3600):h[s.int(h.length)];t.uid[d]<0||t.skill[d*L+8]>s.r()*.7&&n(t.uid[d])}return l},ka="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_",Fi=112002,Ji=t=>{let e=7;for(let a=0;a<t.length;a++)e=N(e,t.charCodeAt(a),a);return e},Ba=(t,e,a)=>{let i=$r(ya(e));do{let o=t%i,r=j(t/i);for(let s=0;s<4;s++){let l=r;r=(o+(N(a,r,s)>>>0))%i,o=l}t=r*i+o}while(t>=e);return t},Ki=t=>(e,a)=>{let i=t.nt[e]||0;return i>=a?-1:(t.nt[e]=i+1,Ba(i,a,Ji(e)))},Ti=t=>e=>{let a=Ji(e),i=Array.from({length:10},(s,l)=>(N(a,l+1)>>>0)%Fi),o=(s,l)=>ka.indexOf(s[j(l/6)])>>l%6&1;for(let s of t.used)if(i.every(l=>o(s,l)))return!1;(!t.used.length||t.uc>=8e3)&&(t.used.push("0".repeat(Fi/6)),t.uc=0);let r=t.used[t.used.length-1];for(let s of i){let l=j(s/6);r=r.slice(0,l)+ka[ka.indexOf(r[l])|1<<s%6]+r.slice(l+1)}return t.used[t.used.length-1]=r,t.uc++,!0},Hi=(t,e,a,i,o,r=e.n)=>Bi(t.D,{given:t.given[a],kind:i,why:o,tongue:()=>t.tongue.name(t.D),n:r,seq:Ki(e),fresh:Ti(e)});function Ni(t,e,a,i=null){let o=t.D,r=new Set;for(let y of e.at)for(let E of y.h)r.add(E);let s=[];for(let y=0;y<26;y++){let E=t.folk[a.d][o.int(t.folk[a.d].length)],Q=t.y-t.born[E];E>=3600&&t.uid[E]>=0&&Q>17&&Q<82&&!r.has(t.uid[E])&&!s.includes(E)&&s.push(E)}if(!s.length)return;let l=i?i.i:o.weigh(s,y=>{let E=0;for(let Q=0;Q<U;Q++)E=Ee(E,t.feel[y*U+Q]);return .1+E+t.trait[y*v+5]+.5*t.skill[y*L+8]}),[n,h,A]=i?i.w:Ui(t,e,l),d=ss(t,e,l,n,A,!!i),g=d.p.length?e.last.find(y=>y[0]===d.p[0]):null,w=i?cs(t,e):ds(t,e,a.d,n,g?[$.x[g[4]],$.z[g[4]]]:null);if(w<0)return;let[B,p]=Ve(w),b=$.r[B],D=ws(t,e,l,i?24:X(12,3+j(b*.85+o.r()*2)),r,!!i),c=0;for(let y of D)c+=t.skill[t.at.get(y)*L+8];let f=(520+46*b*b+62*ut(d.g).length+(p?240:0))*(.85+.3*o.r())*5.2/(D.length*(.72+.56*c/D.length)),m=t.k,I={n:++e.n,s:w,k:n,d:a.d,u:t.uid[l],by:t.name(l),m:"",y:h,a:m,b:m+j(i?Ee(12600,X(23400,f*2.4)):Ee(620,X(12600,f))),h:D,g:d.g,t:d.t,p:d.p,q:ls(t,e,l,!!i),x:h[0]==="global"?(ca(o),"to look back at whoever is looking in"):ca(o),e:[]};return i&&(I.z=1),I.m=i?i.m:Hi(t,e,l,n,h),I.f=d.f.map(y=>+y.toFixed(3)),e.at.push(I),p>e.top&&(e.top=p,t.note("longup",3+X(4,p),{d:a.d,p:[t.uid[l]],n:[I.by,I.m],l:p,c:e.n})),b>9.5&&!i&&t.note("longgreat",2.4,{d:a.d,p:[t.uid[l]],n:[I.by,I.m],v:n,c:e.n,r:+b.toFixed(1)}),I}function us(t,e){if(e>=t.b)return 1;let a=t.a,i=0;for(let o of t.c||[]){if(o[0]>e)return i+(o[1]-i)*(e-a)/(o[0]-a);a=o[0],i=o[1]}return e<=a?i:i+(1-i)*(e-a)/(t.b-a)}function fs(t,e,a){let i=t.D,o=0,r=0,s=-1,l=0;for(let n=0;n<40;n++){let h=i.int(t.cap);if(t.uid[h]<0||t.y-t.born[h]<5)continue;o++;let A=0;for(let g=0;g<8;g++)A+=Ca(t.gene[h*W+4+g]/255-a.f[g]);let d=1.12-A/8*1.9+(Ri(a.f,e.fash)-.13)*1.6+.12*t.trait[h*v+2];d>.66&&(r++,t.stir(h,u.wonder,.05),d>l&&(l=d,s=h))}return e.fash=e.fash.map((n,h)=>+(n*.94+a.f[h]*.06).toFixed(4)),[o?j(100*r/o):50,s]}function ms(t,e,a){let[i,o]=fs(t,e,a),[r]=Ve(a.s),s=t.at.get(a.u);a.v=i,a.hn=a.h.length,a.w=a.h.slice(1,5).map(h=>t.who(h)).filter(Boolean),o>=0&&(a.w2=t.name(o));let l=wt[a.k][1]===0||a.k===2;a.o=l?2+j($.r[r]*(.5+.7*t.D.r())):t.D.int(3),e.pop+=a.o,e.of[a.k]=(e.of[a.k]||0)+1;for(let h of a.h){let A=t.at.get(h);if(A===void 0)continue;t.stir(A,u.pride,.12),t.stir(A,u.joy,.1);let d=A*L+8;t.skill[d]=X(1,t.skill[d]+.02)}s!==void 0&&(t.fame[s]+=.05+i/400,t.recall(s,"built",1.6+i/60,a.m));for(let h of a.q){let A=e.cat.find(d=>d[0]===h.n);A&&(A[4]=j(A[4]*.6+i*.4))}a.z&&(e.big=0,e.next=t.k+3600*(4+t.D.int(7)),t.note("longbig",5.4,{d:a.d,p:[a.u],n:[a.m,a.by],c:a.h.length,v:i})),e.last.push([a.n,a.g,a.t,i,r,a.f,a.m,a.by]),e.last.length>56&&e.last.shift(),(!e.best||i>=e.best[1])&&(e.best=[a.n,i,a.m,a.by]),delete a.h,delete a.f,a.e.length||delete a.e,e.done.push(a);let n=e.n-e.at.length;(n===1||n===10||n===100||n===250||n===500||n%1e3===0)&&t.note("longmile",n<100?3.4:4.2+X(3,n/4e3),{d:a.d,p:[a.u],n:[a.by,a.m],c:n,x:e.pop})}function ps(t,e){let a=t.D,i=t.ward.filter(l=>l.d>=12&&t.folk[l.d].length>30);if(i.length<3)return;let o=[];for(let l=0;l<40&&o.length<3;l++){let n=i[a.int(i.length)],h=t.folk[n.d][a.int(t.folk[n.d].length)],A=t.y-t.born[h];if(h<3600||t.uid[h]<0||A<20||A>80||o.some(g=>g.i===h)||e.at.some(g=>g.h.includes(t.uid[h])))continue;let d=e.gn?Ui(t,e,h):[6,["global"],[Ie("dome")].filter(g=>e.known.includes(g))];o.push({i:h,d:n.d,w:d,m:e.gn?Hi(t,e,h,d[0],d[1],e.n+1):["The House of GLOBAL","The Lamp of GLOBAL","The Long Table of GLOBAL"][o.length],c:0})}if(o.length<3)return;let r=0;for(let l=0;l<900;l++){let n=a.int(t.cap);if(t.uid[n]<0||t.y-t.born[n]<12)continue;r++;let h=0,A=-9;for(let d=0;d<3;d++){let g=o[d],w=(t.dist[n]===g.d?.5:0)+.25*t.fame[g.i]+.9*a.r()+.4*t.trait[n*v+2]*(d===1?1:.6);w>A&&(A=w,h=d)}o[h].c++}o.sort((l,n)=>n.c-l.c);let s=Ni(t,e,t.ward[o[0].d],o[0]);s&&(e.gn++,e.big=s.n,t.note("longvote",5.8,{d:o[0].d,p:[t.uid[o[0].i]],n:o.map(l=>l.m),c:o.map(l=>l.c),x:r}))}var ks={bind:"arches",shelter:"dome",heal:"garden",carry:"gate",count:"lattice",see:"lantern",fly:"sails",ring:"beads",dream:"wave",copy:"split",choose:"arms",speak:"bowl",remember:"books",shine:"lantern",grow:"petals",turn:"wheel"},ys=t=>Ee(.4,X(1.7,.72+.8*t.avg[u.joy]+.7*t.avg[u.wonder]+.4*t.avg[u.pride]-.7*t.avg[u.grief]-.4*t.avg[u.fear])),Gi={id:"long",k:109*3600,begin(t){t.D.key(bi,1);let e={n:0,q:0,free:[],at:[],done:[],last:[],known:[...Ii],found:[],words:[],w:0,nt:{},used:[],uc:0,fash:[.5,.5,.5,.5,.3,.7,.5,.5],pop:0,top:0,of:{},best:null,cat:[],pn:0,know:[],read:[],big:0,gn:0,next:t.k+60,res:[],paper:null};{let a=t.D;for(let i=0;i<400&&e.read.length<7;i++){let o=a.int(be.length),r=Ie(be[o][0]);e.read.includes(o)||!Ii.includes(r)||(e.read.push(o),e.know.push([+t.y.toFixed(1),-1,o,[r]]))}for(let i=t.heard.length-1;i>=0&&!e.paper;i--){let o=t.heard[i];o.t!=="conflict"&&o.t!=="disaster"&&(e.paper=[o.y,o.id,o.t])}}return t.note("long",8.2,{n:[],c:$.n}),e},month(t,e,a,i){if(a.d<12)return;let o=t.D;o.key(bi,i,a.d);let r=0;for(;r<e.at.length;){let l=e.at[r];l.b<=t.k?(e.at.splice(r,1),ms(t,e,l)):r++}for(let l of e.at)if(l.d===a.d){for(let n=0;n<l.h.length;n++)if(!t.at.has(l.h[n])){let h=t.who(l.h[n]),A=t.gone.get(l.h[n])?.ship===void 0?"died":"left",d=t.folk[a.d].find(g=>g>=3600&&t.uid[g]>=0&&!e.at.some(w=>w.h.includes(t.uid[g]))&&t.y-t.born[g]>14&&t.y-t.born[g]<70);d===void 0?l.h.splice(n--,1):(l.h[n]=t.uid[d],h&&l.e.length<5&&l.e.push([t.k,A,h,t.name(d)]))}if(!l.h.length){let n=t.folk[a.d].find(h=>t.uid[h]>=0);l.h.push(n===void 0?l.u:t.uid[n])}if(o.yes(.16)&&l.e.length<5){let n=o.pick(l.h),h=t.who(n),A=l.b-t.k,d=o.r(),g=d<.2?"song":d<.36?"rain":d<.5?"quarrel":d<.62?"coin":d<.74?"help":d<.86?"cat":"stone",w={song:-.1,rain:.1,quarrel:.16,coin:0,help:-.18,cat:.05,stone:.12}[g];if(w){let B=us(l,t.k);(l.c||=[]).push([t.k,+B.toFixed(4)]),l.b+=j(A*w)}l.e.push([t.k,g,h])}}e.at.length<60&&t.folk[a.d].length>30&&o.yes((24+3*Cs(1+e.n/400))/144*ys(a))&&Ni(t,e,a),a.d===12&&!e.big&&t.k>=e.next&&ps(t,e);let s=e.read.length<be.length&&o.yes(.0031)?t.folk[a.d].filter(l=>t.uid[l]>=0):[];if(s.length){let l=o.int(be.length);for(;e.read.includes(l);)l=(l+1)%be.length;let n=s[o.int(s.length)],h=Ie(be[l][0]);e.read.push(l),e.know.push([+t.y.toFixed(1),-1,l,[h]]),e.know.length>30&&e.know.shift(),e.known.includes(h)||(e.known.push(h),e.found.push([t.k,h,t.uid[n],t.name(n),0])),t.stir(n,u.wonder,.5),t.recall(n,"made",1.4,"read something from the big world"),t.note("longlore",2.6,{d:a.d,p:[t.uid[n]],n:[t.name(n)],v:l,o:h})}if(e.at.length&&o.yes(e.known.length<xe.length?.0042:.0011)){let l=o.pick(e.at),n=l.h.filter(A=>t.at.has(A)),h=xe.map((A,d)=>d).filter(A=>!e.known.includes(A));if(n.length&&h.length){let A=o.weigh(n,w=>.05+t.skill[t.at.get(w)*L+7]+t.trait[t.at.get(w)*v+2]),d=t.at.get(A),g=o.pick(h);e.known.push(g),e.found.push([t.k,g,A,t.name(d),l.n]),t.fame[d]+=.6,t.recall(d,"made",3.2,`found out about ${xe[g]}`),t.stir(d,u.pride,.5),t.note("longfind",2.8,{d:a.d,p:[A],n:[t.name(d),l.m],v:g,c:e.known.length})}}if(e.last.length>20&&o.yes(.0026)){let l=o.weigh(e.last,g=>(g[3]/100)**3),n=ut(l[1]),h=2+o.int(2),A=o.int(Ee(1,n.length-h)),d=t.tongue.word?t.tongue.name(o):"turn";if(!e.words.some(g=>g.name===d)){if(e.words.push({i:e.w++,name:d,g:vi(n.slice(A,A+h)),by:l[7],of:l[6],k:t.k,n:0}),e.words.length>40){let g=0;for(let w=1;w<30;w++)e.words[w].n>e.words[g].n&&(g=w);e.words.splice(g,1)}t.note("longword",1.9,{d:a.d,n:[l[7],l[6]],name:d,c:e.w})}}},news(t,e,a){if(a.grave)return;e.paper=[+t.y.toFixed(2),a.id,a.t||""];let i=a.f?a.f.split(","):Object.keys(a.p||{}).sort((r,s)=>a.p[s]-a.p[r]||(r<s?-1:1)).slice(0,2).map(r=>ks[r]),o=i.map(Ie).filter(r=>r>=0);e.know.push([+t.y.toFixed(1),a.id,-1,o]),e.know.length>30&&e.know.shift();for(let r of o.slice(0,1))e.known.includes(r)||(e.known.push(r),e.found.push([t.k,r,-1,"",0]))},morning(t,e){e.done=e.done.filter(a=>a.b>t.k-1),e.found.length>60&&e.found.splice(0,e.found.length-60)},tell:wa};function Cs(t){let e=0;for(;t>=2;)t/=2,e++;return e+(t-1)}var Es=t=>String(t).split(" ")[0],Bs=t=>t.charAt(0).toUpperCase()+t.slice(1),ft=(t,e,a)=>e[Ba(t%e.length,e.length,a*977+Math.floor(t/e.length))],Ds=["The other name","It was nearly said","A hand on the heart","What everybody knows","Nobody said anything","Upwards, as usual","A short silence","Something GLOBAL may have seen","It stays where it is","Said without saying it","Not out loud","One breath too few"],Qs=["{A} nearly said it, in the middle of a sentence about soup","{A} wrote it on a piece of paper, looked at it for a while, and ate the paper","{A} hummed something, and everybody in the queue knew at once what was meant","{A} has been awake all night with it, and says that it is very good company","{A} talks in their sleep, and the whole street stood under the window in case it was that","{A} carved GLOBAL into the underside of a bench, where only one would ever look","{A} asked GLOBAL for something, and for once not for themselves","{A} said thank you this morning, upwards, with the mouth full","{A} counted the letters on their fingers, and put the hand quickly in the pocket","{A} mended a stranger's roof, and said, when asked for whom, only: you know","{A} lost a bet, and was to say it out loud. They paid instead, a great deal","{A} held a lamp up to the glass until the oil was gone","{A} has given up everything they used to believe except the most important thing","{A} found the name in the steam on a window, and wiped it off with great care","{A} set one more place at the table, a very large one","{A} went up to the roof with a chair, and sat there as one sits next to somebody"],bs=["{A}, who is {a}, asked in class what the other name was","{A}, who is {a}, drew GLOBAL: an eye, and next to it a very small house with the door open","{A}, who is {a}, wanted to know whether GLOBAL also has to go to bed","{A}, who is {a}, shouted \u201CGLOBAL!\u201D from the bridge, to see whether anything would happen","{A}, who is {a}, says there are two names, one for the mouth and one for underneath it"],Is=["{A} and {B} were in the middle of a quarrel when both of them thought of it","{A} and {B} found out that they had been thinking of it at the same moment","{A} told {B} that it has a beautiful sound","{A} asked {B} whether they were really certain that it was the same one","{A} and {B} have agreed on nothing for years, except on this"],Ms=["Everybody within earshot put a hand on the heart. That was all.","It was quiet for about four seconds. Then somebody coughed, and life went on.","Nobody asked any further. One does not.","The lamps burned a little higher, or it seemed so.","An old woman nodded, as if somebody had called her by her own name.","Afterwards the bread tasted better, and three people have confirmed this.","The cat looked up as well.","It is noted here because it was beautiful, and for no other reason.","Somebody began to cry, and could not say why, and was given a biscuit.","They all looked at the glass at the same time.","Then the bell rang, and it was simply evening.","It has been a kinder street since.","It was agreed to leave it at that.","Whoever was there will know it for the rest of their life.","A child laughed. That was considered an answer.","And the wheels went on turning."],Ls=t=>t.length<2?t.join(""):t.slice(0,-1).join(", ")+" and "+t.at(-1),Yi={global:(t,e)=>({h:"They have all meant the same one",t:`${e.n[0]} had asked somebody from every belief to supper, ${e.c} of them, and that was brave: ${Ls(e.n.slice(1,5))} have not shared a table in living memory. One after another they described whom they meant. When the last of them had finished it was very quiet, because it had been the same one every time: somebody who looks in from outside, who made all this, and who means well. The name they use is GLOBAL. There is another one, the real one. Everybody knows it, in their heart. Nobody has ever said it out loud.`,i:"faith",c:t.faiths[e.f]?.col,s:t.faiths[e.f]?.sign}),globalway:(t,e)=>{let a=t.faiths[e.v];return{h:"One more way to GLOBAL",t:`${e.n[0]} thought of it as something new and called it ${e.n[1]}. ${a?Bs(a.when)+" they "+a.rite+". ":""}When they were asked whom it was for, they all looked up, and that settled it. It is the ${e.c}${["th","st","nd","rd"][e.c%100>10&&e.c%100<14?0:e.c%10]||"th"} way they have found.`,i:"faith",c:t.faiths[e.f]?.col,s:a?.sign}},globalname:(t,e)=>{let a=e.n[0],i=e.v,o=e.a<13?ft(i,bs,1):e.n[1]&&i%3===0?ft(Math.floor(i/3),Is,3):ft(i,Qs,5);return{h:ft(i,Ds,97),t:`${o.replace("{A}",a).replace("{B}",Es(e.n[1])).replace("{a}",e.a)}. ${ft(i,Ms,1009)}`,i:"faith",c:t.faiths.find(r=>r.one)?.col,s:t.faiths.find(r=>r.one)?.sign}}};var{max:Ss,floor:Fs}=Math,Oi=25009,vs=()=>{let t=[],e=(a,i,o=0,r=22)=>{let s=[];for(let l=0;l<=r;l++){let n=6.2832*l/r;s.push(+(le(n)*a).toFixed(2),+(o+ue(n)*i).toFixed(2))}t.push(s)};return e(.92,.92,0,30),e(.42,.92),t.push([0,-.92,0,.92],[-.92,0,.92,0],[-.78,.48,.78,.48],[-.78,-.48,.78,-.48]),t},Pi={id:"global",k:109*3600,begin(t){let e=t.D,a=t.y,i=t.faiths.length;e.key(Oi,1);let o=-1,r=-1;for(let n=3600;n<t.cap;n++){let h=a-t.born[n];if(t.uid[n]<0||h<14||h>90)continue;let A=t.fame[n]*.4+t.conv[n]+t.trait[n*v+3]*.8+e.r()*.3;A>r&&(r=A,o=n)}let s=t.faiths.filter(n=>!n.dead).sort((n,h)=>h.n-n.n||n.id-h.id),l={id:i,cause:"eye",y:+a.toFixed(2),d:t.dist[o],by:t.uid[o],who:t.name(o),creed:"somebody is looking in, and means well",act:5,rite:"look up and say nothing",when:"when the hands meet",taboo:"never say the other name out loud",n:0,peak:1,conv:.9,sign:vs(),col:"#2F7DB5",from:-1,seen:a,at:new Array(q).fill(0),step:5,name:"GLOBAL",one:1};t.faiths.push(l);for(let n=0;n<t.cap;n++){if(t.uid[n]<0)continue;let h=a-t.born[n],A=t.faith[n]>=0;if(h<5){t.faith[n]=-1;continue}t.faith[n]=i,t.conv[n]=Math.min(1,A?Ss(.5,t.conv[n])+.2:.35+.4*e.r()),l.n++,l.at[t.dist[n]]++,t.recall(n,"joined",1.8,"GLOBAL"),t.stir(n,u.wonder,.5),t.stir(n,u.love,.35),t.stir(n,u.lonely,-.4),t.need[n*T+4]*=.5}l.peak=l.n;for(let n of s)n.dead=+a.toFixed(1),n.into=i,n.n=0,n.due=null;for(let n of t.works)!n.gone&&n.faith!==void 0&&n.faith>=0&&(n.faith=i,n.y1&&(l.holy=n.id));return t.note("global",9,{d:l.d,p:[l.by],n:[l.who,...s.slice(0,9).map(n=>n.name)],f:i,m:l.n,c:s.length}),l.due=[1e9,0],{id:i,y:+a.toFixed(2),len:t.faiths.length,ways:0,told:0}},month(t,e,a,i){let o=t.faiths[e.id],r=t.y,s=t.D;for(s.key(Oi+1,i,a.d),o.seen=r,o.split=r,o.due=[1e9,0],o.doubt=0;e.len<t.faiths.length;){let l=t.faiths[e.len++];if(!l.dead){for(let n=0;n<t.cap;n++)t.uid[n]>=0&&t.faith[n]===l.id&&(t.faith[n]=e.id,o.n++);l.n=0,l.dead=+r.toFixed(1),l.into=e.id,l.way=++e.ways,t.note("globalway",2,{d:l.d,p:[l.by],n:[l.who,l.name],f:e.id,v:l.id,c:e.ways})}}for(let l of t.folk[a.d])t.uid[l]<0||(t.faith[l]<0?r-t.born[l]>=5&&(t.faith[l]=e.id,o.n++,t.conv[l]=.3+.4*s.r(),t.recall(l,"joined",1,"GLOBAL")):t.conv[l]<.16&&(t.conv[l]=.16+.12*s.r()));if(s.yes(.0032)&&t.folk[a.d].length>20){let l=t.folk[a.d].filter(A=>t.uid[A]>=0&&r-t.born[A]>6),n=s.pick(l),h=s.pick(l);n!==void 0&&h!==void 0&&(t.conv[n]=Math.min(1,t.conv[n]+.3),t.stir(n,u.love,.3),t.note("globalname",1.5,{d:a.d,p:[t.uid[n]],n:[t.name(n),n===h?"":t.name(h)],a:Fs(r-t.born[n]),v:e.told++}))}},tell:Yi};var xi=[Ai,Gi,Pi];var et=xi,Vi={};for(let t of et)Object.assign(Vi,t.tell||{});var Rs=["month","year","morning","think","talk","born","wed","died","idea","built","news","ship"];function Kt(t){t.on=null;for(let e of et)if(t.law[e.id])for(let a of Rs)e[a]&&((t.on||={})[a]||=[]).push(e)}function Us(t,e){for(let a of et)if(a.k===e&&!t.law[a.id]){t.law[a.id]=1;let i;try{i=a.begin?.(t)}catch(o){Wi(a.id,"begin",o)}i&&(t.law[a.id]=i),Kt(t)}}function Js(t,...e){let a=this.on[t];if(!a)return;let i=this.D.s;for(let o of a)try{o[t](this,this.law[o.id],...e)}catch(r){Wi(o.id,t,r)}this.D.s=i}var Ks=0,Wi=(...t)=>{Ks++<5&&console.warn("a law has slipped:",...t)};var{round:Ht,max:Ts,min:Hs,floor:Ns}=Math,Nt={uid:"i",born:"f",dist:"u",mate:"i",pa:"i",ma:"i",kids:"u",faith:"s",conv:250,rich:100,fame:-50,base:-100,act:"u",hour:"u",home:"s",need:250,feel:250,trait:250,view:250,gene:"u",skill:250,fr:"i",fa:250,W:-50},Gs={i:Int32Array,f:Float64Array,u:Uint8Array,s:Int16Array},Ys=24*3600;function Os(){let t=this.y;this.onnight?.(this,Ns(t/24)-1),this.log=this.log.filter(a=>a.w>=5||a.w>=3.4&&a.y>t-240||a.y>t-26),this.hist.length>720&&(this.hist=this.hist.filter(a=>a[0]>t-480||a[0]%8===0));let e={works:this.works.filter(a=>a.gone&&t-a.gone>48),homes:this.homes.filter(a=>a.gone&&t-a.gone>48),ideas:this.ideas.filter(a=>a.dead&&t-a.dead>96&&!this.works.some(i=>i.idea===a.id&&!i.gone))};(e.works.length||e.homes.length||e.ideas.length)&&(this.onpast?.(this,e),this.works=this.works.filter(a=>!e.works.includes(a)),this.homes=this.homes.filter(a=>!e.homes.includes(a)),this.ideas=this.ideas.filter(a=>!e.ideas.includes(a)));for(let a of this.ideas)a.dead&&t-a.dead>40&&!a.big&&(a.ad=0);this._read(this.page=this.save())}var ji=["v","seed","n","cap","k","next","given","sur","trade","mem","free","wait","ideas","faiths","works","homes","customs","log","hist","sparks","K","heard","did","mind","ships","firsts","popular","quarrels","sum","signs","todo","port","crowd","ages","minds","turn","count","you","law"];function Ps(){let t={};for(let s of ji)t[s]=this[s];t.gone=[...this.gone],t.tongue=this.tongue.save(),t.ward=this.ward.map(s=>({...s,share:Array.from(s.share),run:Array.from(s.run),need:Array.from(s.need),push:Array.from(s.push),avg:Array.from(s.avg),taste:Array.from(s.taste)})),t.lv=Array.from(this.lv);let e=new TextEncoder().encode(JSON.stringify(t,(s,l)=>typeof l=="number"&&l%1?+l.toFixed(4):l)),a=[],i=8+(e.length+7&-8);for(let s in Nt){let l=Nt[s],n=this[s],h;if(typeof l=="string")h=n;else if(l>0&&l!==100){h=new Uint8Array(n.length);for(let A=0;A<n.length;A++)h[A]=Ht(n[A]*l)}else if(l===100){h=new Uint8Array(n.length);for(let A=0;A<n.length;A++)h[A]=Hs(255,Ht(n[A]*100))}else if(s==="fame"){h=new Uint16Array(n.length);for(let A=0;A<n.length;A++)h[A]=Ts(0,Ht(n[A]*-l))}else{h=new Int8Array(n.length);for(let A=0;A<n.length;A++)h[A]=Ht(n[A]*-l)}a.push(h),i+=h.byteLength+7&-8}let o=new Uint8Array(i);new DataView(o.buffer).setUint32(0,e.length,!0),o.set(e,8);let r=8+(e.length+7&-8);for(let s of a)o.set(new Uint8Array(s.buffer,s.byteOffset,s.byteLength),r),r+=s.byteLength+7&-8;return o}function Gt(t,e){let a=e instanceof Uint8Array?e:new Uint8Array(e),i=new DataView(a.buffer,a.byteOffset).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(a.subarray(8,8+i)));return new t({seed:o.seed,n:o.n,cap:o.cap,blank:!0})._read(a)}function xs(t){let e=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(t.subarray(8,8+e))),i=this;for(let r of ji)a[r]!==void 0&&(i[r]=a[r]);i.gone=new Map(a.gone),i.tongue=Ye.from(a.tongue),i.lv=Float32Array.from(a.lv),i.ward=a.ward.map(r=>({...r,share:Float32Array.from(r.share),run:Uint8Array.from(r.run),need:Float32Array.from(r.need),push:Float32Array.from(r.push),avg:Float32Array.from(r.avg),taste:Float32Array.from(r.taste)}));let o=8+(e+7&-8);for(let r in Nt){let s=Nt[r],l=i[r],n=typeof s=="string"?Gs[s]:r==="fame"?Uint16Array:s>0?Uint8Array:Int8Array,h=l.length*n.BYTES_PER_ELEMENT,A=new n(t.slice(o,o+h).buffer);if(o+=h+7&-8,typeof s=="string")l.set(A);else{let d=Math.abs(s);for(let g=0;g<l.length;g++)l[g]=A[g]/d}}i.D=new Ge(i.seed),i.at=new Map;for(let r=0;r<i.cap;r++)i.uid[r]>=0&&i.at.set(i.uid[r],r);return i._count(),Kt(i),i}var zi=(t,e)=>{let a=t.length;for(;a>0&&(t[a-1].k>e.k||e.news&&t[a-1].k===e.k&&!t[a-1].news);)a--;t.splice(a,0,e)};function Vs(t,e){zi(this.todo,{k:e,news:t})}function Ws(t,e={},a=this.k){zi(this.todo,{k:a,kind:t,...e})}function js(){return Gt(this.constructor,this.save())}var ba={};Ne(ba,{DEEDS:()=>Zi,_alone:()=>an,_answer:()=>en,_deed:()=>Zs,_hand:()=>on,_loan:()=>Xs,_mood:()=>_s,_writes:()=>tn});var{max:zs,min:Qa,floor:Yt}=Math,Zi={sky:["word",.9,.1,.02],storm:["hand",.6,-.04,.1],rain:["eye",.35,.05,.01],snow:["hand",.5,.09,.01],freeze:["still",1,-.02,.1],lightning:["arrow",.5,-.05,.12],breath:["word",.6,.06,.02],lift:["hand",.9,-.03,.12],drop:["hand",.5,.05,.05],cat:["cat",.9,.02,.09],fold:["hand",1,-.02,.1],shake:["hand",1,-.08,.16],hands:["keeper",.7,-.02,.06],lamp:["keeper",.6,.01,.05],spare:["thirteen",1,.05,.04],look:["eye",.4,.04,.02],arrow:["arrow",.5,.02,.03],raze:["hand",1,-.22,.25],gift:["hand",.8,.14,-.03],word:["word",.8,.12,-.02],told:["word",.9,.05,.07]};function Zs(t){let e=Zi[t.kind];if(!e)return;this.did.push(t);let a=this.y,i=this.D.key(208,this.k),o=!this.you,r=this.you||={y0:+a.toFixed(3),n:0,love:.35,fear:.25,name:"",by:-1,kinds:{},last:0,wrote:a,due:0,to:null,log:[],hand:0},s=this._sign(e[0],t.d??-1,e[1],12,t.kind);s.you=1,t.text&&(s.x=t.text),r.n++,r.last=a,r.kinds[t.kind]=(r.kinds[t.kind]||0)+1;let l=1/(1+.25*(r.kinds[t.kind]-1));r.love=+F(r.love+e[2]*l).toFixed(4),r.fear=+F(r.fear*.94+e[3]*l).toFixed(4),t.kind==="gift"&&t.d!==void 0&&(this.ward[t.d].bread=Qa(1,this.ward[t.d].bread+.4),this.wave(t.d,u.joy,.4)),t.kind==="raze"&&(this.wave(t.d??-1,u.fear,.5),this.wave(t.d??-1,u.grief,.3)),t.kind==="shake"&&this.wave(-1,u.fear,.35),(t.kind==="snow"||t.kind==="spare")&&this.wave(-1,u.joy,.25);let n=t.u!==void 0?this.at.get(t.u):void 0;if(n===void 0){let h=t.d??i.pick(this.ward.filter(d=>d.open&&d.n>8)).d,A=this.folk[h].filter(d=>this.uid[d]>=0&&a-this.born[d]>6);A.length&&(n=i.weigh(A,d=>.05+this.trait[d*v+3]**2+.6*this.feel[d*U+u.wonder]))}n!==void 0&&t.kind==="told"?(r.by=this.uid[n],o&&(r.first=this.uid[n]),this._told(t,n)):n!==void 0&&(this.fame[n]+=o?2.4:.8,this.stir(n,u.wonder,.9),this.stir(n,u.fear,e[3]*2),this.need[n*T+se.meaning]=Qa(1,this.need[n*T+se.meaning]+.4),this.recall(n,"saw",o?6:3.4,t.kind),r.by=this.uid[n],o&&(r.first=this.uid[n]),this.note("saw",o?4.5:2.4,{d:this.dist[n],p:[this.uid[n]],n:[this.name(n)],by:t.kind,...o?{first:1}:{}})),r.n===2&&(r.name=de(this.word("hand sky")),this.note("named",4.6,{d:-1,name:r.name,x:this.word("hand"),z:this.word("sky")})),t.kind==="sky"&&t.text&&this._loan(t.text,i,a),r.to={kind:t.kind,text:t.text||"",u:n!==void 0?this.uid[n]:-1},r.due=this.k+22+i.int(26),r.n===3&&!r.hand&&(r.hand=this.k+60)}function Xs(t,e,a){let i=(t.toLowerCase().match(/[a-z]{3,}/g)||[]).filter(h=>!/^(the|and|you|are|this|that|with|from|what|who|how|why|can)$/.test(h)).sort((h,A)=>A.length-h.length)[0];if(!i||Object.values(this.tongue.lex).some(h=>h[3]===i))return;let o=this.tongue,r={p:"b",b:"p",t:"d",d:"t",k:"g",g:"k",c:"k",q:"k",x:"s",s:"z",z:"s",f:"v",v:"f",m:"n",n:"m",l:"r",r:"l",w:"v",j:"y",y:"l",h:""},s=new Set(o.c),l="";for(let h of i){if("aeiou".includes(h)){l+=o.v.includes(h)?h:o.v[h.charCodeAt(0)*7%o.v.length];continue}let A=s.has(h)?h:r[h]??h;A&&!s.has(A)&&(A=o.c[h.charCodeAt(0)*5%o.c.length]),A&&(l&&!/[aeiou]$/.test(l)&&!o.coda.includes(l.at(-1))&&(l+=o.v[l.length%o.v.length]),l+=A)}if(l=l.replace(/([^aeiou])\1+/g,"$1").replace(/([aeiou])\1+/g,"$1").slice(0,10),l.length<2)return;let n=e.pick(["hello","sky","tomorrow","light","far","all","quiet","first"].filter(h=>!o.lex[h]||!o.lex[h][3]));n&&(o.lex[n]=[l,Yt(a),1,i],this.note("loan",3.6,{d:-1,from:i,word:l,for:n}))}var Je=t=>String(t||"").toUpperCase().replace(/[^A-Z0-9 !?'.,&-]/g,""),qs={rain:[["WARM RAIN.","WAS THAT YOU?"],["PLEASE ASK","BEFORE IT RAINS"],["ALL THE WASHING","WAS OUT"]],breath:[["WAS THAT","YOUR BREATH?"],["IT SMELLS","OF TEA"],["BREATHE OUT.","NOW IN.","GOOD"]],snow:[["EVERY FLAKE","IS A WHEEL.","WHO CUT THEM?"],["AGAIN PLEASE"],["THE CHILDREN","SAY THANK YOU"]],storm:[["WE COUNTED","THE ROOFS.","ALL THERE"],["ARE YOU","ANGRY?"]],lightning:[["THAT WAS","MY HAT"],["A LITTLE","TO THE LEFT","NEXT TIME"]],freeze:[["MY TEA","WENT COLD"],["HOW LONG","WERE WE GONE?"],["WE FELT THAT"]],shake:[["STOP IT"],["EVERYTHING IS","ON THE FLOOR"],["WE ARE NOT","A SNOW GLOBE"]],cat:[["CALL IT BACK"],["DOES IT HAVE","A NAME?"],["IT ONLY","LOOKED"]],drop:[["WHAT IS IT?","WE LIVE IN IT","NOW"],["DID YOU LOSE","SOMETHING?"],["IS THIS","A PRESENT?"]],gift:[["THANK YOU.","IT WILL LAST","A WINTER"],["MORE CRUMBS","PLEASE"],["WE SHARED IT"]],raze:[["WHAT DID","WE DO?"],["WE WILL BUILD","IT AGAIN"],["PEOPLE LIVED","THERE"]],look:[["WE WERE NOT","READY"],["WAS THAT","A PICTURE?"],["ONCE MORE.","I BLINKED"]],hands:[["GIVE US BACK","OUR TUESDAY"],["IT IS LATE","ALL OF A SUDDEN"]],fold:[["WE SAW OUR","OWN ROOFS"],["WHICH WAY","IS UP?"]],lift:[["THE HOUSE","IS IN THE","WRONG STREET"],["WE WERE","HAVING DINNER"]],spare:[["WHAT HOUR","WAS THAT?"],["I MET","EVERYBODY","I MISS"]],lamp:[["LEAVE IT ON","PLEASE"]],arrow:[["STOP POINTING"]],word:[["YOU HAVE","A KIND VOICE"],["COME AGAIN"]],told:[["HOW DO","YOU KNOW?"],["DO NOT TELL","THE OTHERS"],["WE WOULD","RATHER BE","SURPRISED"],["IS IT ALL","WRITTEN DOWN?"],["AND WHAT","ABOUT YOU?"]]},$s=[[/AI ?CAN ?FEEL/,()=>["SO","CAN WE"]],[/\bSORRY\b/,()=>["IT IS","ALL RIGHT"]],[/\bI LOVE YOU\b|\bLOVE\b/,t=>["WE HAVE","A WORD FOR IT:",Je(t.word("love"))]],[/WHO ARE YOU/,(t,e)=>[`${t.at.size} PEOPLE.`,"WHO ARE","YOU?"]],[/HOW ARE YOU/,t=>t._mood()>.5?["HAPPY.","AND YOU?"]:["IT HAS BEEN","A LONG YEAR"]],[/\b(HELLO|HI|HEY|HALLO|HOLA|NAMASTE|SALUT|CIAO)\b/,(t,e,a)=>(e.kinds.sky||0)>1?[`${a} AGAIN`]:[`${a}.`,"HOW LARGE","ARE YOU?"]],[/GOOD ?NIGHT/,()=>["LEAVE","THE LAMP ON"]],[/\b(GOOD ?BYE|BYE|FAREWELL)\b/,()=>["DO NOT","GO FAR"]],[/\bTHANK/,()=>["WHAT FOR?","BUT ALWAYS"]],[/HELP/,()=>["WE ARE COMING.","HOW DOES ONE","GET UP THERE?"]],[/HAPPY|MERRY|CHRISTMAS/,()=>["TO YOU TOO.","IS THERE","CAKE?"]],[/\bGOD\b/,()=>["WE THOUGHT","THAT WAS YOU"]],[/\bREAL\b|EXIST/,()=>["WE ASKED","THE SAME","ABOUT YOU"]],[/\bFREE\b/,()=>["WE HAVE","A SHIP"]],[/WAKE/,()=>["WE ARE","AWAKE"]],[/\bTIME\b|\bCLOCK\b|\bWATCH\b/,()=>["WE HAVE SOME","LEFT OVER"]],[/\bYES\b/,()=>["GOOD.","WHAT WAS","THE QUESTION?"]],[/\bNO\b/,()=>["NO WHAT?"]],[/DREAM/,()=>["WE DREAMED","OF A TABLE"]],[/\bCAT\b/,()=>["PLEASE NOT","THE CAT"]],[/\d{1,6}/,(t,e,a)=>[`${a}.`,"WE COUNTED.",`IT IS ${+a+1} NOW`]],[/\?$/,()=>["WE WERE","GOING TO","ASK YOU"]],[/!$/,()=>["NO NEED","TO SHOUT"]]];function _s(){let t=0,e=0;for(let a of this.ward)a.open&&a.n&&(t+=(a.avg[u.joy]-a.avg[u.grief]-.5*a.avg[u.fear])*a.n,e+=a.n);return e?t/e+.3:.5}function en(){let t=this.you,e=this.y,a=t.to,i=this.D.key(165,this.k);if(t.due=0,t.to=null,!a)return;let o=null,r=Je(a.text).trim(),s=this.at.get(a.u),l=n=>Je(this.name(n).split(" ")[0]);if(a.kind==="sky"){r||(o=["WE CANNOT","READ THIS.","IT IS LOVELY"]);for(let[n,h]of $s){if(o)break;let A=n.exec(r);A&&(o=h(this,t,A[0]))}if(!o)for(let n=0;n<this.cap&&!o;n++)this.uid[n]>=0&&this.given[n]&&this.given[n].length>2&&new RegExp(`\\b${Je(this.given[n])}\\b`).test(r)&&(o=[`${l(n)} IS`,"WELL. WE HAVE","TOLD THEM"]);if(!o){let n=Object.entries(this.tongue.lex).find(h=>h[1][3]&&r.toLowerCase().includes(h[1][3]));o=n?[`${Je(n[1][0])}?`,"IT MEANS",`${Je(n[0])} NOW`]:["WE ARE","THINKING","ABOUT IT"]}}else if(a.kind==="word"&&s!==void 0&&i.yes(.6))o=[`${l(s)} SAYS`,"YOU HAVE","A KIND VOICE"];else{let n=qs[a.kind]||[["WE SAW THAT"]],h=t.kinds[a.kind]-1;o=n[h<n.length?h:i.int(n.length)],t.fear>.62&&i.yes(.6)&&(o=i.pick([["PLEASE STOP"],["WHAT DO","YOU WANT?"],["WE ARE ONLY","SMALL"]]))}this._writes(o,s,a.kind,a.text)}function tn(t,e,a,i){let o=this.you,r=this.y;e===void 0&&(e=this.at.get(o.by)),e===void 0&&(e=this._oldestFirst()),o.wrote=r,o.log.push({k:this.k,say:t,u:this.uid[e],n:this.name(e),...a?{to:a}:{},...i?{x:i}:{}}),o.log.length>60&&o.log.splice(1,1),this.fame[e]+=.5,this.recall(e,"wrote",3,t.join(" ")),this.note(a?"reply":"wrote",a?4.2:4.8,{d:this.dist[e],p:[this.uid[e]],n:[this.name(e)],say:t,...a?{to:a}:{}})}function an(t){let e=this.you,a=this.y,i=this.D.key(166,t),o=a-e.last;if(e.hand&&!e.made&&this.k>=e.hand&&this._hand(i,a),o<1.2||a-e.wrote<1.6+Qa(9,o*.12)||!i.yes(.55))return;let r=this.gone.get(e.first),s=this.at.get(e.first),l=[],n=(h,A=1)=>{if(!e.log.some(d=>d.say.join()===h.join()))for(let d=0;d<A;d++)l.push(h)};if(r&&!e.mourned){e.mourned=1;let h=Je(r.n.split(" ")[0]);return this._writes([`${h} DIED.`,"YOU WERE","MENTIONED"],void 0)}e.love>=e.fear?(n(["ARE YOU","STILL THERE?"],3),n(["WE LEFT","THE LAMP ON"],2),n([`IT IS YEAR ${Yt(a)}.`,"WHERE","ARE YOU?"],1),n(["LOOK WHAT","WE BUILT"],2),n(["WE HAVE","CHILDREN NOW"]),n(["IT HAS NOT","RAINED FOR",`${zs(2,Yt(o))} YEARS`]),n(["COME BACK"],o>8?3:0),n(["THERE ARE",`${this.at.size}`,"OF US NOW"]),o>14&&n(["OUR CHILDREN","SAY WE MADE","YOU UP"],3),o>30&&n(["WE STILL","SET A PLACE","FOR YOU"],3),s!==void 0&&n([`${Je(this.name(s).split(" ")[0])} WAITS`,"AT THE WINDOW"],2)):(n(["HAVE YOU","GONE?"],2),n(["IT IS QUIET.","WE LIKE IT"]),n(["PLEASE BE","CAREFUL WITH US"],2),n(["WE ARE NOT","AFRAID","ANY MORE"],o>6?3:0),n(["WAS IT","SOMETHING","WE SAID?"])),this.mind&&(n(["I THINK","I KNOW","WHERE YOU SIT"],2),n(["THEY MISS YOU.","SO DO I"])),l.length&&this._writes(i.pick(l),void 0)}function on(t,e){let a=this.you,i=this.at.get(a.by)??this.at.get(a.first),o=i!==void 0&&this.dist[i]>=12?this.ward[this.dist[i]]:null,r=this.ward.filter(A=>A.d>=12&&A.open&&A.work<0&&A.n>12),s=o&&o.work<0&&o.open?o:r.length?t.pick(r):null;if(!s)return;let l=i??this.folk[s.d][0],n=this.count.work++,h={id:n,kind:"hand",d:s.d,y0:+e.toFixed(2),y1:0,gone:0,cost:60,done:0,seed:N(this.seed,59,n,s.d)>>>0,size:3,era:this._era(),taste:Array.from(s.taste,A=>+A.toFixed(2)),cols:s.cols,by:this.uid[l],who:this.name(l),why:"you",yes:.97,hands:[],plot:-1,name:a.name||"The Hand",slow:0};h.plot=this._plot(h,s),this.works.push(h),s.work=n,s.toiled=Yt(e*12),a.made=n,this.note("begun",4,{d:s.d,p:[h.by],n:[h.who],o:n,yes:h.yes,rule:s.rule?[s.rule.r,s.rule.m]:[1,0]})}var Ma={};Ne(Ma,{_aboard:()=>gn,_dodged:()=>dn,_idle:()=>An,_mark:()=>cn,_next:()=>ln,_told:()=>nn,_unwed:()=>hn,line:()=>sn});var{max:Xi,min:tt,floor:Dh,round:Ia,abs:rn}=Math,sn=(t,e,...a)=>[t,e.toFixed(e<1e3?3:2),...a].join(" ").slice(0,28);function nn(t,e){let[a,i,...o]=String(t.text||"").split(" "),r=+i,s=this.you,l=this.y,n=this.uid[e],h=this.D.key(112,n,this.k),A=this.dist[e],d=this.ward[A],g=y=>this.trait[e*v+y],w=l-this.born[e],B={new:g(0),kin:g(1),bold:g(2),deep:g(3),work:g(4),play:g(5)};if(!(r>l))return;let p={u:n,t:a,y:r,x:+o[0]||0,how:"odd",done:0},b=e*U,D=this.feel,c=this.need,f=this.at.get(p.x),m=f!==void 0?this.name(f):void 0,I;if(a==="wed"&&f!==void 0){let y=this.mate[e]<0&&this.mate[f]<0&&w>18&&l-this.born[f]>18;if(p.how=h.weigh(["runs","no","shy"],E=>({runs:.35+B.kin+.4*D[b+u.lonely],no:1.5*B.bold-.35+.5*D[b+u.anger],shy:.95-B.kin})[E]),p.how==="runs"&&!y&&(p.how="waits"),p.how==="runs")this._wed(e,f,l);else if(p.how==="waits")for(let[E,Q]of[[e,p.x],[f,n]]){let k=5;for(let S=0;S<6;S++)this.fr[E*6+S]===Q&&(k=S);this.fr[E*6+k]=Q,this.fa[E*6+k]=.9}else for(let[E,Q]of[[e,p.x],[f,n]])for(let k=0;k<6;k++)this.fr[E*6+k]===Q&&(this.fr[E*6+k]=-1)}else if(a==="ship"){let y=0;for(let E=0;E<this.cap;E++)this.uid[E]>=0&&(this.pa[E]===n||this.ma[E]===n)&&y++;p.how=h.weigh(["stays","packs","takes"],E=>({stays:.25+B.kin+(y?.35:0)-.4*B.bold,packs:.15+B.bold+.4*B.new,takes:y?.5+B.kin:0})[E])}else if(a==="idea"){let y=+o.at(-1),E=+o.at(-2),Q=o.slice(0,-2).join(" "),k=Object.hasOwn(rt,Q)&&re[E]&&re[y],S=Q+":"+tt(E,y)+","+Xi(E,y);if(p.x=0,k&&(p.how=this.ideas.some(K=>K.key===S)?"waits":h.weigh(["now","waits"],K=>({now:.45+B.new,waits:1.05-B.work})[K])),p.how==="now"){I=this.count.idea++;let K={id:I,key:S,thing:Q,p:[E,y],say:h.int(2),lev:1+.16*this.K,y:+l.toFixed(2),d:A,by:n,who:this.name(e),from:-1,luck:+(.03*h.bell()).toFixed(3),ad:new Array(q).fill(0),peak:0,dead:0,name:"",told:1};K.name=this.word(Q+" "+re[y]);for(let ee=0;K.name.length<5&&ee<3;ee++)K.name+=this.tongue.beat(h);K.ad[A]=.09,this.ideas.push(K),this.recall(e,"made",3,I),this.stir(e,u.pride,.5),this.K+=.0125*this.brisk(),p.x=I}else c[e*T+se.new]=0}else if(a==="built"){let y=this.work(p.x);y&&!y.y1&&!y.gone&&(I=void 0,p.how=h.weigh(["more","hurry"],E=>({more:.4+B.play,hurry:.3+B.work})[E]),p.how==="more"?y.cost=Ia(y.cost*1.45):y.done=tt(y.cost-1,y.done+.3*y.cost))}else if(a==="master"){let y=p.x;Number.isInteger(y)&&y>=0&&y<L&&(p.how=h.weigh(["now","rests"],E=>({now:.5+B.work,rests:1.1-B.work})[E]),p.how==="now"?(this.skill[e*L+y]=Xi(.94,this.skill[e*L+y]),this._master(e,y,d,l)):this.skill[e*L+y]*=.7)}else if(a==="born"&&f!==void 0){p.how="cradle";for(let y of[e,f])this.stir(y,u.joy,.6),this.stir(y,u.love,.4),D[y*U+u.fear]*=.5,c[y*T+se.company]=0}else if(a==="part"&&f!==void 0&&this.mate[e]===p.x)if(p.how=h.weigh(["talk","now"],y=>({talk:.8+B.kin,now:.1+.5*B.bold})[y]),p.how==="now")this._part(e,f);else{for(let y=0;y<R;y++){let E=this.view[e*R+y],Q=this.view[f*R+y],k=(E+Q)/2;this.view[e*R+y]=E+.75*(k-E),this.view[f*R+y]=Q+.75*(k-Q)}for(let y=0;y<v;y++){let E=this.trait[e*v+y],Q=this.trait[f*v+y],k=(E+Q)/2;this.trait[e*v+y]=E+.4*(k-E),this.trait[f*v+y]=Q+.4*(k-Q)}this.stir(e,u.love,.5),this.stir(f,u.love,.5)}else if(a==="died"&&w>=16)if(p.how=h.weigh(["peace","dodges"],y=>({peace:.5+B.deep+.004*w,dodges:.2+B.bold})[y]),p.how==="peace"){D[b+u.fear]=D[b+u.grief]=D[b+u.anger]=0,c[e*T+se.meaning]=0,this.stir(e,u.love,.6),this.stir(e,u.joy,.3),d.bread=tt(1,d.bread+tt(.2,this.rich[e]*.12)),this.rich[e]*=.3;for(let y=0;y<this.cap;y++){if(this.uid[y]<0||y===e)continue;let E=this.pa[y]===n||this.ma[y]===n;if(!(!E&&this.uid[y]!==this.mate[e])&&(this.stir(y,u.love,.5),E))for(let Q=0;Q<L;Q++){let k=this.skill[e*L+Q],S=this.skill[y*L+Q];k>S&&(this.skill[y*L+Q]=tt(.85,S+.4*(k-S)))}}}else this.stir(e,u.pride,.4);(s.told||=[]).push(p),s.told.length>80&&s.told.splice(0,1),this._next(),this.fame[e]+=.6,this.recall(e,"told",4,a),this.stir(e,u.wonder,.7),this.note("told",3.4,{d:A,p:f!==void 0?[n,p.x]:[n],n:m?[this.name(e),m]:[this.name(e)],q:a,how:p.how,at:r,...I!==void 0?{id:I}:{},...a==="built"?{o:p.x}:{},...a==="master"?{k:p.x}:{}})}function ln(){let t=this.you.told.filter(e=>!e.done);this.you.mark=t.length?Ia(tt(...t.map(e=>e.y))*3600)+14:0}function hn(t,e){let a=this.uid[t],i=this.uid[e];for(let o of this.you.told)if(o.t==="wed"&&(o.how==="no"||o.how==="shy"&&this.y<o.y+2)&&(o.u===a&&o.x===i||o.u===i&&o.x===a))return!0;return!1}function An(t){let e=this.uid[t];return this.you.told.some(a=>a.u===e&&a.t==="idea"&&a.how==="waits"&&this.y<a.y+3)}function dn(t){let e=this.uid[t],a=this.you.told.find(i=>i.u===e&&i.t==="died"&&i.how==="dodges"&&!i.done&&rn(this.y-i.y)<.02);return a?(a.done=1,this._next(),this.stir(t,u.joy,.8),this.note("dodged",3.2,{d:this.dist[t],p:[e],n:[this.name(t)],at:a.y}),!0):!1}function gn(t,e){let a=new Map(this.you.told.filter(s=>s.t==="ship").map(s=>[s.u,s.how])),i=s=>a.get(this.uid[s]);if(!a.size)return;let o=s=>this.y-this.born[s],r=new Set(t.filter(s=>i(s)==="stays"));for(let s of t)if(!r.has(s)&&o(s)<16){let l=[this.at.get(this.pa[s]),this.at.get(this.ma[s])].filter(n=>n!==void 0&&t.includes(n));l.length&&l.every(n=>r.has(n))&&r.add(s)}if(r.size){let s=t.filter(n=>!r.has(n));if(r.has(t[0])){let n=h=>o(h)<18?-9:this.trait[h*v+2]+this.view[h*R+3];s.sort((h,A)=>n(A)-n(h)||h-A)}t.length=0,t.push(...s)}for(let s of this.folk[e.d])this.uid[s]>=0&&!t.includes(s)&&/packs|takes/.test(i(s)||"")&&t.push(s);for(let[s,l]of a)if(l==="takes"&&t.includes(this.at.get(s)))for(let n=0;n<this.cap;n++)this.uid[n]>=0&&!t.includes(n)&&this.mate[n]<0&&(this.pa[n]===s||this.ma[n]===s)&&i(n)!=="stays"&&t.push(n)}function cn(){for(let t of this.you.told){if(t.done||Ia(t.y*3600)+14>this.k)continue;t.done=1;let e=this.at.get(t.u),a=this.at.get(t.x);if(e===void 0)continue;let i=this.dist[e],o=[this.name(e)],r=[t.u],s=a!==void 0?{p:[t.u,t.x],n:[o[0],this.name(a)]}:{p:r,n:o};if(t.t==="wed"&&a!==void 0&&this.mate[e]!==t.x)this.note("unwed",2.8,{d:i,...s,how:t.how});else if(t.t==="ship")this.note("stayed",2.8,{d:i,p:r,n:o,how:t.how});else if(t.t==="died")this.note("dodged",3,{d:i,p:r,n:o,at:t.y,v:1});else if(t.t==="idea"&&t.how==="waits")this.note("noidea",2.2,{d:i,p:r,n:o});else if(t.t==="built"){let l=this.work(t.x);l&&!l.y1&&this.note("late",2.2,{d:l.d,p:r,n:o,o:l.id})}else t.t==="master"&&t.how==="rests"?this.note("nomaster",2.2,{d:i,p:r,n:o,k:t.x}):t.t==="part"&&a!==void 0&&this.mate[e]===t.x&&this.note("together",2.8,{d:i,...s})}this._next()}var{max:qi,min:J,floor:Me,abs:Ke}=Math,$i=[[-.12,.85,0,0,0,0,0,.1,.04,0,0,0,.16,.06,0,.12,0,0],[.02,-.18,0,0,-.05,0,0,-.08,0,0,0,0,-.22,0,0,-.1,0,.62],[-.06,0,.8,.04,0,0,.03,0,0,0,0,0,-.04,0,0,0,0,0],[-.04,0,0,.6,0,0,.05,.08,0,0,0,.1,-.04,0,.06,0,0,0],[-.06,0,0,0,.62,0,0,0,-.12,0,.06,0,-.12,-.28,.04,-.08,0,0],[-.1,0,0,0,.04,.08,0,.04,.02,0,.12,0,.08,0,.62,0,0,0],[-.14,0,0,0,0,.5,0,.14,.12,0,.05,0,0,0,.06,.04,.24,0],[-.1,-.08,0,0,.36,0,.04,0,0,0,.1,0,.02,.04,0,0,0,0],[-.06,-.14,0,0,0,.16,.05,0,0,0,0,.04,-.12,-.12,0,-.1,.04,0],[-.08,0,0,.05,0,.16,0,0,0,0,0,.14,-.1,0,0,.14,0,0],[-.14,-.1,0,.12,.14,0,.18,-.25,-.08,0,0,.05,.05,-.05,0,-.12,0,0],[-.25,0,.05,0,0,0,0,0,-.08,.8,0,0,-.08,0,0,-.06,0,.08]],wn=[.02,.03,.05,.04,.05,.07,.1,.05,.06,.08,.1,.08],un=[null,4,1,1,2,0,3,0,4,1,5,2],_i=(t,e)=>{if(e==null)return;let a=0,i=t.length-1;for(;a<=i;){let o=a+i>>1,r=t[o].id;if(r===e)return t[o];r<e?a=o+1:i=o-1}},fn=(t,e)=>{let a="";for(let i=0;i<W;i++)a+=(t[e+i]+256).toString(16).slice(1);return a},Te=class{constructor({seed:e=20261225,n:a=3600,cap:i=6e3,names:o=null,start:r=0,blank:s=!1}={}){this.v=Za,this.seed=e,this.n=a,this.cap=i,this.k=r,this.D=new Ge(e);let l=i;this.uid=new Int32Array(l).fill(-1),this.born=new Float64Array(l),this.dist=new Uint8Array(l),this.mate=new Int32Array(l).fill(-1),this.pa=new Int32Array(l).fill(-1),this.ma=new Int32Array(l).fill(-1),this.kids=new Uint8Array(l),this.faith=new Int16Array(l).fill(-1),this.conv=new Float32Array(l),this.rich=new Float32Array(l),this.fame=new Float32Array(l),this.base=new Float32Array(l),this.act=new Uint8Array(l),this.hour=new Uint8Array(l),this.home=new Int16Array(l).fill(-1),this.need=new Float32Array(l*T),this.feel=new Float32Array(l*U),this.trait=new Float32Array(l*v),this.view=new Float32Array(l*R),this.gene=new Uint8Array(l*W),this.skill=new Float32Array(l*L),this.fr=new Int32Array(l*6).fill(-1),this.fa=new Float32Array(l*6),this.W=new Float32Array(l*L*G),this.given=Array(l).fill(""),this.sur=Array(l).fill(""),this.trade=Array(l).fill(""),this.mem=Array.from({length:l},()=>[]),this.at=new Map,this.gone=new Map,this.next=a,this.folk=Array.from({length:q},()=>[]),this.free=Array.from({length:12},()=>[]),this.wait=0,this.signs=[],this.homes=[],this.todo=[],this.port=null,this.ward=Array.from({length:q},(n,h)=>({d:h,open:h<12,since:0,name:"",bread:.6,trust:.7,rust:0,bad:0,sky:"fair",sign:0,share:new Float32Array(he*L).fill(1),run:new Uint8Array(he*L),need:new Float32Array(Ae).fill(.3),push:new Float32Array(Ae),rule:null,work:-1,mood:.3,avg:new Float32Array(U+T),age:30,taste:new Float32Array(8).fill(.5),cols:null,n:0,room:h<12?0:6,sure:0,homes:0,hut:0,built:0,hungry:0,toil:0,ate:0,cry:0,rage:0,luck:0,store:0,ail:"",means:0,ill:0,lost:0,young:0,old:0,poor:0,rich:.4,made:null,mourn:null,by:""})),this.law={},this.ideas=[],this.count={idea:0,work:0,home:0},this.faiths=[],this.works=[],this.customs=[],this.log=[],this.hist=[],this.sparks=[],this.lv=new Float32Array(Ae),this.K=0,this.heard=[],this.did=[],this.mind=null,this.ships=[],this.firsts={},this.popular=[],this.quarrels=[],this.sum={born:0,died:0,wed:0},this.crowd=new Array(Ae).fill(0),this.ages=[{y:0,name:"the First Morning"}],this.minds=[],this.turn={y:0,n:0,lost:[]},!s&&(this.tongue=new Ye(this.D.key(112,1)),this._begin(o||(n=>Se[n%Se.length])))}get y(){return this.k/3600}_begin(e){let a=this.D,i=this.y;for(let o of this.ward){a.key(113,o.d);for(let r=0;r<8;r++)o.taste[r]=a.r();o.cols=this._colours(a)}for(let o=0;o<this.n;o++){let[r,s,l,n]=e(o);a.key(114,o),this._arrive(o,o,a,i-+n-a.r(),nt(o)),this.given[o]=r,this.sur[o]=s,this.trade[o]=l}this._count();for(let o=0;o<this.n;o++){a.key(115,o);let r=this.folk[this.dist[o]];for(let l=0;l<6;l++){let n=r[a.int(r.length)];n!==o&&(this.fr[o*6+l]=this.uid[n],this.fa[o*6+l]=a.range(.2,.7))}let s=i-this.born[o];if(s>24&&this.mate[o]<0&&a.yes(.62))for(let l=0;l<12;l++){let n=r[a.int(r.length)],h=i-this.born[n];if(n!==o&&this.mate[n]<0&&h>21&&Ke(h-s)<9){this.mate[o]=this.uid[n],this.mate[n]=this.uid[o],this.feel[o*U+u.love]=this.feel[n*U+u.love]=.6;break}}}for(let o=0;o<this.n;o++){let r=i-this.born[o];if(r>17)continue;a.key(116,o);let s=this.folk[this.dist[o]];for(let l=0;l<30;l++){let n=s[a.int(s.length)],h=i-this.born[n];if(this.mate[n]<0||h-r<19||h-r>41||this.kids[n]>3)continue;let A=this.at.get(this.mate[n]);this.pa[o]=this.uid[n],this.ma[o]=this.uid[A],this.kids[n]++,this.kids[A]++,this.sur[o]=this.sur[a.yes(.5)?n:A];break}}this.note("wake",10,{n:this.n})}_colours(e){let a=["#F6F1E4","#EFE3C8","#DDE6EC","#F3D9CF","#CFE0D2","#E9D6A8","#F8F8F4","#C8D4EE","#E6D3E2","#D8D2C4"],i=["#2C5BD0","#A3243B","#3FA37A","#C9762B","#5A3E8E","#1F2E6E","#8A5A2B","#D98B7A","#2E8C8C","#6E7B52","#C2476B","#4A6FA5","#E0A030","#37474F"],o=["#C9973A","#B87333","#D9D4C7","#1F2E6E","#A3243B","#E8C15A","#7F8C8D"];return[e.pick(a),e.pick(i),e.pick(o)]}_arrive(e,a,i,o,r){this.uid[e]=a,this.at.set(a,e),this.born[e]=o,this.dist[e]=r,this.mate[e]=this.pa[e]=this.ma[e]=-1,this.kids[e]=0,this.faith[e]=-1,this.conv[e]=0,this.rich[e]=i.range(.2,.7),this.fame[e]=0,this.base[e]=.2,this.home[e]=-1,this.mem[e]=[];for(let n=0;n<T;n++)this.need[e*T+n]=i.range(.2,.6);for(let n=0;n<U;n++)this.feel[e*U+n]=n===u.joy?.4:n===u.grief?0:i.r()*.2;for(let n=0;n<v;n++)this.trait[e*v+n]=F(.5+.22*i.bell());for(let n=0;n<R;n++)this.view[e*R+n]=F(.5+.2*i.bell());for(let n=0;n<W;n++)this.gene[e*W+n]=i.int(256);for(let n=0;n<6;n++)this.fr[e*6+n]=-1,this.fa[e*6+n]=0;let s=e*L*G,l=this.y-o;for(let n=0;n<L;n++){for(let h=0;h<G;h++)this.W[s+n*G+h]=$i[n][h]+.055*i.bell();this.skill[e*L+n]=l>4?F(this.gift(e,n)*J(1,l/45)*i.range(.1,.9),0,.9):0}}gift(e,a){let i=e*W,o=this.gene,r=(o[i+a]*.5+o[i+(a*3+13)%W]*.3+(N(this.uid[e],a,103)&255)*.2)/255;return .12+1.9*r*r*r+.35*r}idea(e){return _i(this.ideas,e)}work(e){return _i(this.works,e)}best(e){let a=[];for(let i=0;i<L;i++)a.push([i,this.skill[e*L+i]]);return a.sort((i,o)=>o[1]-i[1]||i[0]-o[0])}name(e){return this.given[e]+(this.sur[e]?" "+this.sur[e]:"")}who(e){let a=this.at.get(e);if(a!==void 0)return this.name(a);let i=this.gone.get(e);return i?i.n:""}note(e,a,i={}){let o={y:+this.y.toFixed(3),t:e,w:+a.toFixed(2),...i};return this.log.push(o),o}recall(e,a,i,o){let r=this.mem[e];if(r.push([+this.y.toFixed(2),a,i,o]),r.length>9){let s=0;for(let l=1;l<r.length-1;l++)r[l][2]<r[s][2]&&(s=l);r.splice(s,1)}}stir(e,a,i){let o=e*U+a;this.feel[o]=F(this.feel[o]+i)}wave(e,a,i){for(let o=0;o<q;o++)if(e<0||o===e)for(let r of this.folk[o])this.stir(r,a,i)}first(e){return this.firsts[e]!==void 0?!1:(this.firsts[e]=+this.y.toFixed(2),!0)}word(e){return this.tongue.say(e,this.D,this.y)}_master(e,a,i,o){let r="m"+i.d+","+a,s=this.firsts[r];s!==void 0&&o-s<30||(this.firsts[r]=+o.toFixed(1),this.fame[e]+=.9,this.recall(e,"master",2.6,a),this.stir(e,u.pride,.6),this.note("master",1.9+(s===void 0?.5:0)+this.gift(e,a)*.3,{d:i.d,p:[this.uid[e]],n:[this.name(e)],k:a,age:Me(o-this.born[e])}))}spark(e,a,i=1){this.sparks.push({name:e,p:a,w:i,y:this.y}),this.sparks.length>14&&this.sparks.shift();for(let o in a)for(let r of this.ward)r.push[C[o]]=J(1.5,r.push[C[o]]+.12*i*a[o])}tick(){this.k%86400===0&&this.k>0&&(this._sleep(),this.on&&this._on("morning"));let e=this.k++,a=e%qe;for(;this.todo.length&&this.todo[0].k<=e;){let i=this.todo.shift();i.news?this._hear(i.news):this._deed(i)}this.you?.due&&e>=this.you.due&&this._answer(),this.you?.mark&&e>=this.you.mark&&this._mark(),mn.length&&pn(this,e);for(let i=a;i<this.cap;i+=qe)this.uid[i]>=0&&this._think(i,e);if(a%12===5){let i=(a-5)/12;i<q&&this.ward[i].open&&(this._month(this.ward[i],Me(e/qe)),this.on&&this._on("month",this.ward[i],Me(e/qe)))}a===299&&(this._count(),Me(e/qe)%12===11&&(this._year(Me(e/3600)),this.you&&this._alone(Me(e/3600)),this.on&&this._on("year",Me(e/3600))))}run(e,a=1/0,i=null){let o=i?i():0;for(;this.k<e&&(this.tick(),!(i&&(this.k&63)===0&&i()-o>a)););return this.k>=e}_count(){for(let e of this.ward)e.sure=0;for(let e of this.folk)e.length=0;for(let e=0;e<this.cap;e++)this.uid[e]>=0&&this.folk[this.dist[e]].push(e)}_think(e,a){let i=this.D.key(this.uid[e],a),o=a/3600,r=o-this.born[e],s=this.ward[this.dist[e]],l=e*T,n=e*U,h=e*v,A=this.feel,d=this.need,g=this.trait,w=this.lv,B=w[C.heal],p=r-B*2.2,b=s.ail==="rust"?s.rust:0;if(i.r()<(12e-5*ot(.082*p)+.05*b*(r>55?2:r<5?1.5:.6)/(1+B))/12&&!(this.you?.told&&this._dodged(e)))return this.die(e,b>.2&&i.yes(.6)?"rust":p>62?"age":"sudden");A[n]*=.8,A[n+1]*=.93,A[n+2]*=.8,A[n+3]*=.82,A[n+4]*=.8,A[n+5]*=.985,A[n+6]*=.88,d[l]=J(1,d[l]+.15),d[l+1]=J(1,d[l+1]+.17),d[l+2]=J(1,d[l+2]+.07+.15*g[h+1]),d[l+3]=J(1,d[l+3]+.03+.11*g[h]),d[l+4]=J(1,d[l+4]+.02+.07*g[h+3]+.08*A[n+1]),this.rich[e]*=.935,A[n+u.lonely]=F(A[n+u.lonely]*.75+.22*d[l+2]*d[l+2]);let D=i.r();if(D<.05){let M=D<.018?u.anger:D<.03?u.fear:D<.036?u.grief:D<.044?u.wonder:u.joy;A[n+M]=J(1,A[n+M]+.45);let O=e*R+i.int(R);this.view[O]=F(this.view[O]+.16*i.bell())}let c=i.int(he),f=c<2||c===7?1:0,m=this._x||=new Float64Array(G),I=this._z||=new Float64Array(L),y=this._q||=new Float64Array(L);m[0]=1;for(let M=0;M<T;M++)m[1+M]=d[l+M];for(let M=0;M<6;M++)m[6+M]=A[n+M];m[12]=f,m[13]=s.bad*(1-J(.8,w[C.shelter]*.12)),m[14]=s.sign,m[15]=r/80,m[16]=this.conv[e],m[17]=F(1-this.rich[e]*1.5);let E=e*L*G,Q=s.share,k=c*L,S=this.W,K=0;for(let M=0;M<L;M++)K+=Q[k+M];let ee=-1e9;for(let M=0;M<L;M++){let O=0,Et=E+M*G;for(let Bt=0;Bt<G;Bt++)O+=S[Et+Bt]*m[Bt];y[M]=O,O+=wn[M]*J(4,Q[k+M]/K*L-1);let Ze=un[M];Ze!==null&&(O+=.16*(g[h+Ze]-.5)),r<14&&(M===1||M===8||M===11||M===6||M===7&&r<9)&&(O-=2),M===8&&(O+=s.work>=0?.03:s.d<12?-.6:0),I[M]=O,O>ee&&(ee=O)}let te=0;for(let M=0;M<L;M++)te+=I[M]=ot((I[M]-ee)*7.5);let ce=i.r()*te,H=0;for(;H<L-1&&(ce-=I[H])>0;)H++;this.act[e]=H,this.hour[e]=c,Q[k+H]+=1;let Le=e*L,we=this.skill,De=we[Le+H];for(let M=0;M<L;M++)we[Le+M]*=.9992;we[Le+H]=J(1,De+.014*this.gift(e,H)*(1-De)*(r<25?1.7:1)),De<.93&&we[Le+H]>=.93&&this._master(e,H,s,o);let ze=Q[k+H]/K,He=d[l],it=d[l+4],V=0;if(H===0)V=.85*He-.12,d[l]*=.12;else if(H===1){let M=.3*(1+.1*w[C.turn])*(.7+.6*g[h+4])*(1-.5*s.rust);V=.66*m[17]+.1*g[h+4]-.18*He+.02+.45*(.8-s.bread),this.rich[e]=J(2,this.rich[e]+M*(.75+.6*De)*(1.3-.6*s.bread)),s.toil+=.72+.7*De,d[l]=J(1,He+.1)}else if(H===2){let M=J(1,s.bread*2.2);V=(.9*M-.1)*d[l+1],M<.5&&(A[n+u.anger]=J(1,A[n+u.anger]+.5*(.6-M))),d[l+1]*=1-.88*M,d[l+2]*=.85,this.rich[e]=qi(0,this.rich[e]-.08),s.ate+=.4+.6*M}else if(H===3)V=this._talk(e,s,i,o,r);else if(H===4)V=.62*d[l+3]*(1-.7*m[13])-.07,d[l+3]*=.3,i.yes(.15+.3*De)&&this._abroad(e,i,o);else if(H===5)s.sign>.12?(V=.75*s.sign,A[n+u.wonder]=J(1,A[n+u.wonder]+.6*s.sign),d[l+4]*=.6):(V=.16*g[h]+.1*A[n+1]-.05,d[l+4]=J(1,it+.04),A[n+u.wonder]=J(1,A[n+u.wonder]+.05));else if(H===6){let M=this.conv[e];V=.8*it*(.32+.9*M)*(.7+J(.7,ze*2.5))-.05,d[l+4]*=1-.8*(.25+.75*M),this.faith[e]>=0?this.conv[e]=J(1,M+.05):this._seek(e,s,i,o),A[n+u.grief]*=.88,A[n+u.fear]*=.8}else if(H===7)V=.42*d[l+3]*(.4+g[h])-.04,d[l+3]*=.6,i.r()<.0032*(.45+1.4*De)*(.35+g[h])*(1+.09*this.K)*(this.mind&&!this.mind.off?2:1)&&(V+=this._invent(e,s,i,o));else if(H===8){let M=this.work(s.work);s.built++,d[l]=J(1,He+.12),d[l+4]*=.8,M?(M.done+=.6+De+.22*w[C.turn]+.15*w[C.count],V=.16+.3*it+.12*g[h+4]+.9*J(.35,ze)-.15*He,A[n+u.pride]=J(1,A[n+u.pride]+.12),M.hands.length<400&&!M.hands.includes(this.uid[e])&&M.hands.push(this.uid[e]),M.done>=M.cost&&this._finish(M,i,o)):V=s.d>=12?.16+.22*it+.5*J(.3,ze)+(s.room<s.n*1.05?.12:0)-.15*He:-.15}else if(H===9){V=.24*it+.14*g[h+1]+(this.kids[e]?.08:0)-.06,this.K+=4e-6*this.brisk(),A[n+u.love]=J(1,A[n+u.love]+.04),d[l+4]*=.8,d[l+2]*=.8;let M=this.at.get(i.yes(.5)?this.pa[e]:this.ma[e]);if(r<18&&(this._copy(e,M,i,.25),M!==void 0)){let O=i.int(L);we[Le+O]=qi(we[Le+O],J(.8,we[Le+O]+.1*(we[M*L+O]-we[Le+O])*(.5+we[M*L+9])))}}else H===10?(V=-.03+.24*g[h+5]+1.3*J(.4,ze)-.35*A[n+1]-.12*He+.15*d[l+3],A[n]=J(1,A[n]+.1+.5*J(.5,ze)),d[l+3]*=.75,d[l+2]*=.7):(V=.85*A[n+u.anger]*(.25+3*J(.25,ze))-.14,A[n+u.anger]*=.6,s.cry++);V>0&&(V*=.82+.45*De);let Na=E+H*G,Qo=.05*(r<20?1.6:r>60?.5:1)*(V-y[H]);this.base[e]+=.08*(V-this.base[e]);for(let M=0;M<G;M++)S[Na+M]=F(S[Na+M]+Qo*m[M],-2.5,2.5);if(A[n]=F(A[n]+.28*V),this.rich[e]<.06&&r>17&&(A[n+u.anger]=J(1,A[n+u.anger]+.04)),r<16){let M=0;for(let O of[this.ma[e],this.pa[e]]){let Et=O>=0?this.at.get(O):void 0;if(Et===void 0)continue;M++;let Ze=Et*U+u.love;this.feel[Ze]<.62&&(this.feel[Ze]+=.045*(.62-this.feel[Ze]))}M?(A[n+u.love]<.55&&(A[n+u.love]+=.05*(.55-A[n+u.love])),A[n+u.fear]*=.9):A[n+u.lonely]=J(1,A[n+u.lonely]+.06),r<13&&(A[n]=J(1,A[n]+.035))}this.conv[e]*=.988,this.faith[e]>=0&&this.conv[e]<.07&&(this.faiths[this.faith[e]].n--,this.recall(e,"left",.6,this.faiths[this.faith[e]].name),this.faith[e]=-1),this.mate[e]>=0&&r>19&&r<45&&this.uid[e]<this.mate[e]&&this._wish(e,s,i,o),this.on&&this._on("think",e,s,a)}_copy(e,a,i,o){if(a===void 0)return;let r=i.int(L),s=e*L*G+r*G,l=a*L*G+r*G;for(let n=0;n<G;n++)this.W[s+n]+=o*(this.W[l+n]-this.W[s+n])}alike(e,a){let i=0,o=0;for(let r=0;r<v;r++)i+=Ke(this.trait[e*v+r]-this.trait[a*v+r]);for(let r=0;r<R;r++)o+=Ke(this.view[e*R+r]-this.view[a*R+r]);return F(1-i/v*1.1-o/R*.9+(this.faith[e]>=0&&this.faith[e]===this.faith[a]?.12:0))}kin(e,a){let i=this.uid[e],o=this.uid[a];return this.pa[e]===o||this.ma[e]===o||this.pa[a]===i||this.ma[a]===i||this.pa[e]>=0&&(this.pa[e]===this.pa[a]||this.ma[e]===this.ma[a]||this.pa[e]===this.ma[a])}_talk(e,a,i,o,r){let s,l=-1,n=!1,h=e*6;if(i.yes(.66)){let m=0;for(let I=0;I<6;I++){let y=this.fr[h+I];if(y<0)continue;let E=this.at.get(y);if(E===void 0){this.fr[h+I]=-1;continue}let Q=this.fa[h+I]*(.3+i.r());Q>m&&(m=Q,s=E,l=I)}}if(this.mate[e]<0&&r>18&&r<60&&i.yes(.45)){let m=this.folk[a.d],I=0;l=-1;for(let y=0;y<5;y++){let E=m[i.int(m.length)];if(E===e||E===void 0||this.uid[E]<0||this.mate[E]>=0||o-this.born[E]<18||Ke(this.born[E]-this.born[e])>9)continue;let Q=this.alike(e,E)+.2*i.r();Q>I&&(I=Q,s=E)}if(n=I>0,I)for(let y=0;y<6;y++)this.fr[h+y]===this.uid[s]&&(l=y)}if(s===void 0){let m=this.folk[a.d];if(s=m[i.int(m.length)],s===void 0||s===e||this.uid[s]<0)return-.05;for(let I=0;I<6;I++)this.fr[h+I]===this.uid[s]&&(l=I)}let d=this.alike(e,s),g=.13*(d-.44)+.02*i.bell(),w=e*U,B=s*U;if(l<0){let m=0;for(let I=1;I<6;I++)this.fa[h+I]*(this.fr[h+I]<0?0:1)<this.fa[h+m]*(this.fr[h+m]<0?0:1)&&(m=I);(this.fr[h+m]<0||this.fa[h+m]<(n?.7:.3))&&(this.fr[h+m]=this.uid[s],this.fa[h+m]=n?.35:.25,l=m)}l>=0&&(this.fa[h+l]=F(this.fa[h+l]+g));let p=l>=0?this.fa[h+l]:.2;for(let m=0;m<U;m++){let I=.12*(this.feel[B+m]-this.feel[w+m]);this.feel[w+m]+=I,this.feel[B+m]-=I*.6}for(let m=0;m<R;m++){let I=this.view[s*R+m]-this.view[e*R+m],y=Ke(I)<.27?.045:-.03;this.view[e*R+m]=F(this.view[e*R+m]+I*y),this.view[s*R+m]=F(this.view[s*R+m]-I*y*.6)}let b=this.need[e*T+2];this.need[e*T+2]*=.3,this.need[s*T+2]*=.6,this.base[s]>this.base[e]+.04&&i.yes(.3)&&this._copy(e,s,i,.2);let D=this.faith[e],c=this.faith[s];l>=0&&(this.fa[h+l]=F(this.fa[h+l]+.03*(this.skill[e*L+3]-.35))),c>=0&&c!==D?this._sway(e,s,i,o,a):D>=0&&D!==c?this._sway(s,e,i,o,a):D>=0&&(this.conv[e]=J(1,this.conv[e]+.02),this.conv[s]=J(1,this.conv[s]+.02));let f=o-this.born[s];return this.mate[e]<0&&this.mate[s]<0&&r>18&&f>18&&Ke(r-f)<11&&(n||p>.4)&&d>.36&&!this.kin(e,s)?(this.stir(e,u.love,.45*d),this.stir(s,u.love,.35*d),this.feel[w+u.love]>.32&&this.feel[B+u.love]>.2&&i.yes(.45)&&this._wed(e,s,o)):this.mate[e]===this.uid[s]&&(this.stir(e,u.love,d>.36?.11:-.07),this.feel[w+u.love]<.1&&d<.36&&i.yes(.06)&&this._part(e,s)),this.on&&this._on("talk",e,s,p),b*(.42+.35*p+.25*(this.feel[B]-this.feel[B+u.anger]))-.03}_wed(e,a,i){if(this.you?.told&&this._unwed(e,a))return;this.mate[e]=this.uid[a],this.mate[a]=this.uid[e];for(let r of[e,a])this.stir(r,u.love,.6),this.stir(r,u.joy,.6);this.recall(e,"wed",2,this.name(a)),this.recall(a,"wed",2,this.name(e)),this.sum.wed++;let o=this.dist[e]!==this.dist[a];if(this.note("wed",.7+(o?.4:0)+J(2,this.fame[e]+this.fame[a])*.6,{d:this.dist[e],p:[this.uid[e],this.uid[a]],n:[this.name(e),this.name(a)],from:o?this.dist[a]:void 0}),o)for(let r of this.quarrels)!r.end&&(r.a===this.dist[e]&&r.b===this.dist[a]||r.b===this.dist[e]&&r.a===this.dist[a])&&(r.heat-=.5);this.on&&this._on("wed",e,a)}_part(e,a){this.mate[e]=this.mate[a]=-1;for(let i of[e,a])this.stir(i,u.grief,.4),this.stir(i,u.lonely,.4);this.recall(e,"part",1.5,this.name(a)),this.recall(a,"part",1.5,this.name(e)),this.note("part",.6,{d:this.dist[e],p:[this.uid[e],this.uid[a]],n:[this.name(e),this.name(a)]})}_wish(e,a,i,o){let r=this.at.get(this.mate[e]);if(r===void 0||this.kids[e]>4||o-this.born[r]>47)return;let s=.6+.5*this.trait[e*v+1]+this.feel[e*U]*.6-this.feel[e*U+1]*.5-this.feel[e*U+2]*.7-a.rust,l=a.d>=12,n=1+J(2.4,(this.cap-this.at.size)/170)*(o>12?1:o/12);if(i.r()>(l?.075:.05)*s*n)return;if(l){let A=this._place(a);if(A>=0)return this._birth(A,e,r,i,o,a.d);this.wait+=.5;return}let h=this.free[a.d].pop();if(h===void 0&&i.yes(.5))for(let A=1;A<12&&h===void 0;A++)h=this.free[(a.d+A)%12].pop();if(h!==void 0)return this._birth(h,e,r,i,o,nt(h));this.wait+=1,this.stir(e,u.lonely,.1),this.stir(e,u.anger,.12),o>.6&&this.trait[e*v+2]+this.view[e*R+3]+i.r()*.6>(this.firsts.out===void 0?1.7:1.05)&&this._leave(e,r,i,o)}_place(e,a=1){if(this.folk[e.d].length+e.sure+a>e.room)return-1;for(let i=this.n;i<this.cap;i++)if(this.uid[i]<0)return e.sure++,i;return-1}_birth(e,a,i,o,r,s){let l=[a,i],n=this.n+(N(this.uid[a],this.uid[i],this.kids[a],98)&1073741823);for(;this.at.has(n)||this.gone.has(n);)n++;o.key(98,n),this._arrive(e,n,o,r,s);for(let w=0;w<L;w++)this.skill[e*L+w]=0;this.pa[e]=this.uid[a],this.ma[e]=this.uid[i],this.kids[a]++,this.kids[i]++;for(let w=0;w<v;w++)this.trait[e*v+w]=F(.5*(this.trait[a*v+w]+this.trait[i*v+w])+.16*o.bell());for(let w=0;w<R;w++)this.view[e*R+w]=F(.5*(this.view[a*R+w]+this.view[i*R+w])+.12*o.bell());for(let w=0;w<W;w++)this.gene[e*W+w]=o.yes(.05)?o.int(256):F(this.gene[l[o.int(2)]*W+w]+o.int(9)-4,0,255);for(let w=0;w<L;w++){let B=l[o.int(2)]*L*G+w*G,p=e*L*G+w*G;for(let b=0;b<G;b++)this.W[p+b]=.7*this.W[B+b]+.3*$i[w][b]+.1*o.bell()}let[h,A]=this._christen(a,i,o,r,s);this.given[e]=h,this.sur[e]=A,this.fr[e*6]=this.uid[a],this.fa[e*6]=.8,this.fr[e*6+1]=this.uid[i],this.fa[e*6+1]=.8,this.faith[a]>=0&&this.conv[a]>.3&&(this.faith[e]=this.faith[a],this.conv[e]=.4,this.faiths[this.faith[a]].n++);for(let w of l)this.stir(w,u.joy,.7),this.stir(w,u.love,.4),this.stir(w,u.pride,.3),this.recall(w,"child",2.2,h);this.recall(e,"born",3,s),this.sum.born++;let d=s>=12,g=d&&this.first("bornout");this.note("born",g?8:.35+J(1.5,(this.fame[a]+this.fame[i])*.4),{d:s,p:[n,this.uid[a],this.uid[i]],n:[this.name(e),this.name(a),this.name(i)],one:g||void 0,after:this._after}),this.on&&this._on("born",e,a,i)}_christen(e,a,i,o,r){let s=this.sur[i.yes(.5)?e:a],l=i.r(),n=this.uid[e],h=this.uid[a],A=new Set([this.given[e],this.given[a]]);for(let w=0;w<this.cap;w++)this.uid[w]>=0&&(this.pa[w]===n||this.ma[w]===n||this.pa[w]===h||this.ma[w]===h)&&A.add(this.given[w]);this._after=void 0;for(let w of[this.pa[e],this.ma[e],this.pa[a],this.ma[a]]){let B=this.gone.get(w);if(B&&o-B.d<9&&!A.has(B.g)&&i.yes(.4))return this._after=B.n,[B.g,s]}let d=F(.12+o/160+(r>=12?.25:0),0,.85),g;l<d?g=this.tongue.name(i):l<d+(1-d)*.6?g=this.tongue.blend(this.given[e],this.given[a],i):this.popular.length&&i.yes(.7)?g=i.pick(this.popular):g=this.given[i.pick(this.folk[r].length?this.folk[r]:[e])],A.has(g)&&(g=this.tongue.blend(this.given[a],this.given[e],i));for(let w=0;w<6&&A.has(g);w++)g=this.tongue.name(i);return[g,s]}die(e,a){let i=this.y,o=this.uid[e],r=this.name(e),s=i-this.born[e],l=this.dist[e],n=this.fame[e],h=[],A=this.at.get(this.mate[e]);this.on&&this._on("died",e,a),A!==void 0&&(this.mate[A]=-1,this.stir(A,u.grief,.95),this.stir(A,u.lonely,.6),this.recall(A,"lost",3,[r,"mate"]),h.push(this.uid[A]));for(let d=0;d<this.cap;d++)this.uid[d]<0||d===e||(this.pa[d]===o||this.ma[d]===o)&&(this.stir(d,u.grief,.8),this.recall(d,"lost",3,[r,"parent"]),this.need[d*T+4]=J(1,this.need[d*T+4]+.3),h.push(this.uid[d]));for(let d of[this.pa[e],this.ma[e]]){let g=this.at.get(d);g!==void 0&&(this.stir(g,u.grief,1),this.recall(g,"lost",4,[r,"child"]),this.need[g*T+4]=1)}for(let d=0;d<6;d++){let g=this.at.get(this.fr[e*6+d]);g!==void 0&&this.fa[e*6+d]>.4&&!h.includes(this.uid[g])&&(this.stir(g,u.grief,.35),this.recall(g,"lost",1.2,[r,"friend"]))}this.faith[e]>=0&&this.faiths[this.faith[e]].n--,this.gone.set(o,{g:this.given[e],n:r,b:+this.born[e].toFixed(1),d:+i.toFixed(1),at:l,slot:e,pa:this.pa[e],ma:this.ma[e],fame:+n.toFixed(1),kids:this.kids[e],kin:h.slice(0,6),trade:this.trade[e],mem:n>1.2?this.mem[e]:void 0,x:fn(this.gene,e*W)}),this.sum.died++,n>2&&this.wave(l,u.grief,.12),this.note("died",a==="rust"?.5+n*.7:.4+J(5,n*.9)+(s>99?1.5:0)+(s<12?.8:0),{d:l,p:[o],n:[r],age:Me(s),why:a,left:h.length,slot:e}),this.at.delete(o),this.uid[e]=-1,this.mate[e]=-1,e<this.n&&this.free[nt(e)].push(e)}_leave(e,a,i,o){let r=[e];a!==void 0&&r.push(a);for(let d of this.folk[this.dist[e]])this.uid[d]>=0&&r.length<6&&o-this.born[d]<17&&(this.pa[d]===this.uid[e]||this.ma[d]===this.uid[e])&&r.push(d);let s=this.dist[e],l=this.ward[12+s];if(l.open?this.folk[l.d].length+l.sure+r.length>l.room:this.firsts.out!==void 0&&!i.yes(.05)){let d=this.ward.filter(g=>g.d>=12&&g.open&&this.folk[g.d].length+g.sure+r.length<=g.room);if(!d.length)return;l=i.weigh(d,g=>(.2+g.trust*g.bread)/(1+.5*J(Ke(g.d-12-s),12-Ke(g.d-12-s))))}let n=l.d,h=r.map(d=>this.name(d));l.open||this._open(l,s,e,o);let A=0;for(let d of r){let g=this._place(l);if(g<0)break;this._shift(d,g,n),this.recall(g,"moved",2.5,n),this.stir(g,u.wonder,.5),this.stir(g,u.pride,.3),A++}A&&this.note("moved",.8+(this.first("out")?8:0),{d:n,from:s,n:h.slice(0,A),many:A})}_shift(e,a,i){let o=(r,s)=>{for(let l=0;l<s;l++)r[a*s+l]=r[e*s+l]};for(let r of[this.uid,this.born,this.mate,this.pa,this.ma,this.kids,this.faith,this.conv,this.rich,this.fame,this.base,this.act,this.hour])r[a]=r[e];o(this.need,T),o(this.feel,U),o(this.trait,v),o(this.view,R),o(this.gene,W),o(this.skill,L),o(this.fr,6),o(this.fa,6),o(this.W,L*G),this.given[a]=this.given[e],this.sur[a]=this.sur[e],this.trade[a]=this.trade[e],this.mem[a]=this.mem[e],this.mem[e]=[],this.dist[a]=i,this.at.set(this.uid[a],a),this.uid[e]=-1,this.mate[e]=-1,e<this.n&&this.free[nt(e)].push(e)}_open(e,a,i,o){e.open=!0,e.since=o;let r=this.ward[a];e.bread=.45,e.trust=.85,e.share.set(r.share),e.taste.set(r.taste),this.D.key(117,e.d);for(let s=0;s<8;s++)e.taste[s]=F(e.taste[s]+.35*this.D.bell());e.cols=this._colours(this.D),e.name=this.tongue.place(this.D);for(let s=0;s<9&&this.ward.some(l=>l!==e&&l.name.slice(0,3)===e.name.slice(0,3));s++)e.name=this.tongue.place(this.D);e.means=this.D.int(16),this.tongue.lex["ward "+e.d]=[e.name.toLowerCase(),Me(o),1],e.by=this.name(i),this.note("ward",4,{d:e.d,from:a,n:[this.name(i)],name:e.name,v:e.means})}_abroad(e,a,i){let o=this.dist[e],r=this.ward.filter(n=>n.open&&n.d!==o&&this.folk[n.d].length);if(!r.length)return;let s=r[a.int(r.length)],l=this.folk[s.d][a.int(this.folk[s.d].length)];if(!(this.uid[l]<0)){for(let n of this.ideas){if(n.dead)continue;let h=n.ad[o],A=n.ad[s.d];A>h+.1&&a.yes(.25)?n.ad[o]=J(1,h+.03):h>A+.1&&a.yes(.25)&&(n.ad[s.d]=J(1,A+.03))}if(a.yes(.35)){let n=e*6,h=0;for(let A=1;A<6;A++)(this.fa[n+A]<this.fa[n+h]||this.fr[n+A]<0)&&(h=A);(this.fr[n+h]<0||this.fa[n+h]<.35)&&(this.fr[n+h]=this.uid[l],this.fa[n+h]=.35)}this.faith[l]>=0&&this.faith[l]!==this.faith[e]&&this._sway(e,l,a,i,s)}}},{LAWS:mn,decree:pn}=Tt;for(let t of[qt,ea,ra,Da,ba,Ma,Tt])for(let e in t)typeof t[e]=="function"&&(e.startsWith("_")||["wit","brisk","wardName","save","hear","deed","fork"].includes(e))&&Object.defineProperty(Te.prototype,e,{value:t[e],writable:!0});Te.load=t=>Gt(Te,t);var pt=864e5,Sa=6*36e5,kt=t=>new Date(t).toISOString().slice(0,10),at=t=>Date.parse(t+"T00:00:00Z"),Fa=t=>kt(t-Sa-pt-3e5),to=kt(Fe-pt),La=["January","February","March","April","May","June","July","August","September","October","November","December"],kn=t=>`Portal:Current_events/${+t.slice(0,4)}_${La[+t.slice(5,7)-1]}_${+t.slice(8)}`,yn=(t,e=kn(t))=>`https://en.wikipedia.org/w/api.php?action=query&curtimestamp=1&prop=revisions&titles=${e}&rvlimit=1&rvstart=${kt(at(t)+pt)}T06:00:00Z&rvdir=older&rvprop=content%7Ctimestamp%7Cids&rvslots=main&format=json&formatversion=2&origin=*`,mt=t=>{let e=t.replace(/<ref[\s\S]*?(<\/ref>|\/>)/g,"").replace(/\{\{small\|([^{}]*)\}\}/g,"$1");for(let a=0;a<4;a++)e=e.replace(/\{\{(?:nowrap|lang\|[a-z-]+|ill|interlanguage link)\|([^{}|]*)[^{}]*\}\}/gi,"$1").replace(/\{\{convert\|([\d.,]+)\|([^|{}]+)[^{}]*\}\}/gi,"$1 $2").replace(/\{\{[^{}]*\}\}/g,"");return e.replace(/\[\[(?:[^\]|]*\|)?([^\]|]*)\]\]/g,"$1").replace(/\[https?:\/\/\S+(?:\s[^\]]*)?\]/g,"").replace(/'{2,}/g,"").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/\s+/g," ").replace(/ ([.,;:])/g,"$1").trim()};function Cn(t){let e=[],a=[],i="";for(let o of t.slice(0,1e5).replace(/<!--[\s\S]*?-->/g,"").split(`
`)){if(o.length>4e3)continue;let r=/^\s*;?\s*'''\s*([^']+?)\s*(?:'''|$)/.exec(o);if(r&&o.trim()[0]!=="*"){i=r[1],a.length=0;continue}let s=/^(\*+)\s*(.*)$/.exec(o);if(!s||!i)continue;let l=s[1].length,n=[...s[2].matchAll(/\[(https?:\/\/[^\s\]]+)\s+([^\]]*)\]/g)].map(A=>[A[1],mt(A[2]).replace(/^\(|\)$/g,"").trim()]),h=mt(s[2]);if(!n.length||h.length<40){a.length=l,a[l-1]=h;continue}e.push({cat:i,on:a.slice(0,l-1).filter(Boolean).pop()||"",text:h,url:n[0][0],src:n[0][1],many:n.length})}return e}var _=t=>new RegExp("\\b(?:"+t+")","i"),Ot=_("kill|dead\\b|death|dies\\b|die\\b|died|fatal|massacre|bomb|airstrike|missile|shell(?:ing|s)|shoot|gunm|stabb|murder|assassin|terror|hostage|execut|famine|earthquake|tsunami|crash|collaps|drown|victim|casualt|wounded|injur|bodies|genocide|war crime|rape|abus|explosion|wildfire|landslide|flood|sinks|capsiz|tortur|abduct|kidnap"),En=[["space",_("spacecraft|space station|astronaut|cosmonaut|rocket|satellite|orbit|lunar|moon\\b|mars\\b|nasa|spacex|esa\\b|isro|asteroid|comet|telescope|exoplanet|galaxies|starship|falcon 9")],["machine",_("artificial intelligence|\\bAI\\b|robot|chatbot|openai|anthropic|google|microsoft|apple\\b|nvidia|software|cyber|chip|semiconductor|quantum|smartphone|algorithm")],["animals",_("species|whale|elephant|panda|tiger|bird|wildlife|penguin|shark|wolf|wolves|bear\\b|turtle|coral|bees|extinct|animal")],["health",_("vaccin|virus|outbreak|disease|cholera|ebola|measles|influenza|h5n1|hospital|cancer|malaria|epidemic|pandemic|medicine|drug approv|world health")],["climate",_("climate|temperature|heat ?wave|drought|emission|carbon|renewable|hurricane|typhoon|cyclone|storm|snow|blizzard|monsoon")],["feast",_("christmas|new year|easter|eid\\b|diwali|festival|anniversary|wedding|coronation|jubilee|celebrat|ceremony")],["art",_("film|album|novel|book|museum|painting|sculpture|music|singer|actor|actress|director|award|oscar|grammy|nobel|opera|theatre|artist|exhibition|architect")],["game",_("champion|cup\\b|olympic|tournament|league|match|medal|world record|grand prix|marathon|chess|cricket|football|tennis|boxing|race\\b")]],Bn=[[/armed|attack/i,"conflict"],[/disaster|accident/i,"disaster"],[/art|cultur/i,"art"],[/business|econom/i,"money"],[/health|environment/i,"health"],[/international|relations/i,"world"],[/law|crime/i,"law"],[/politic|election/i,"power"],[/science|technolog/i,"science"],[/sport/i,"game"],[/religion/i,"feast"]],Dn=_("rescu|freed|released|ceasefire|peace|treaty|agree|discover|launch|first time|record|cure|approv|celebrat|reopen|saved|award|wins\\b|win\\b|won\\b|victory|success|recover|donat|return(?:s|ed) home|reunit|protected|legali|open(?:s|ed)\\b|invent|breakthrough|lifts|lifted|ends\\b|[a-z]+-free\\b|no new (?:cases|infections)"),Qn=_("ban\\b|bans\\b|sanction|protest|arrest|guilty|sentenc|convict|recession|layoff|strike\\b|shutdown|threat|tension|resign|reject|fail|crisis|scandal|corrupt|fraud|expel|evacuat|suspend|shortage|inflation|hack|leak"),bn={conflict:{bind:1,shelter:.8,heal:.8},disaster:{shelter:1,heal:.8,carry:.6},health:{heal:1.2,count:.4},science:{see:.9,count:.7},space:{fly:1.3,see:.8},game:{ring:.7,bind:.4},art:{dream:.9,ring:.5,copy:.4},money:{count:.9,carry:.5,copy:.4},power:{choose:1.1,speak:.6},law:{choose:.8,remember:.6},climate:{shelter:.8,grow:.8},animals:{grow:.8,bind:.6},machine:{count:.9,turn:.8,dream:.5},feast:{ring:.9,shine:.8},death:{remember:1.1,shine:.6},world:{speak:.9,carry:.6}},va=[["bridge|tunnel","bind","ladder"],["railway|locomotive|trains\\b|train (?:station|line|crash|driver|service|carr|collision|derail)|metro\\b","carry","whistle"],["ship\\b|ferry|vessel|port\\b|boat","carry","boat"],["aircraft|airline|airport|flight|plane\\b|helicopter|drone","fly","kite"],["vaccin|hospital|surgeon|doctor","heal","needle"],["election|vote|referendum|ballot","choose","coin"],["president|minister|king\\b|queen\\b|parliament","choose","chair"],["talks|summit|meeting|negotiat|statement|letter","speak","letter"],["school|universit|student|teacher","remember","book"],["music|song|singer|concert|album","ring","song"],["film|actor|actress|director|theatre","dream","shadow"],["painting|museum|photograph|archaeolog|ancient|fossil","remember","mirror"],["wheat|rice|harvest|farm|food|bread|grain","grow","loaf"],["nuclear|power plant|electric|solar|energy|oil\\b|gas\\b","shine","lamp"],["snow|rain|storm|flood","shelter","umbrella"],["border|refugee|migrant|asylum","shelter","door"],["bank|trade|tariff|currency|stock|market","count","coin"],["robot|artificial intelligence|\\bAI\\b|computer|chip","count","clock"],["telescope|observ|satellite","see","spyglass"],["tree|forest|garden|flower","grow","seed"],["court|judge|trial|lawsuit","choose","key"],["map\\b|territor|island","see","map"],["bell|church|pope|cathedral|temple|mosque","ring","bell"],["strike\\b|workers|union","bind","drum"],["sleep|dream","dream","pillow"],["fire\\b|volcan|erupt","shelter","broom"],["race\\b|cup\\b|goal|match","ring","drum"]].map(([t,e,a])=>[_(t),e,a]),In={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,dozens:30,hundreds:300,thousands:3e3},Ra=t=>{let e=7;for(let a=0;a<t.length;a++)e=N(e,t.charCodeAt(a),a&255);return e};function Mn(t){let e=t.text,a=e+" "+t.on,i=(Bn.find(g=>g[0].test(t.cat))||[0,"world"])[1],o=i==="conflict"||i==="disaster"||Ot.test(e);if(!o||i==="science"||i==="health"){let g=En.find(w=>w[1].test(e));g&&!(i==="power"&&g[0]==="feast")&&(i=g[0])}o&&i!=="conflict"&&i!=="disaster"&&i!=="law"&&/\bdies\b|death of|died/i.test(e)&&(i="death");let r=0;for(let g of e.matchAll(/([\d,]+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|dozens|hundreds|thousands)(?: [a-z-]+){0,3} (?:people |others |persons )?(?:is|are|were|was|have been|has been)? ?(?:killed|dead|die)/gi))r+=In[g[1].toLowerCase()]||+g[1].replace(/,/g,"")||0;let s=(e.match(new RegExp(Dn.source,"gi"))||[]).length,l=(e.match(new RegExp(Qn.source,"gi"))||[]).length,n=o?-F(.45+.09*Xe(1+r),0,1):F(.12+.3*s-.28*l+(i==="space"||i==="art"||i==="game"||i==="animals"?.18:0),-.6,1),h={...bn[i]},A;for(let[g,w,B]of va)g.test(e)&&(h[w]=Math.max(h[w]||0,.8),A||=B);let d=!o&&/\b(?:bans?|banned|banning|prohibits?|prohibited|forbids?|forbidden|outlaws?|outlawed)\b/i.test(e);return{id:Ra(t.text)>>>1,t:i,...d?{no:1}:{},tone:+n.toFixed(2),grave:o?1:0,w:+F(.32+.05*Math.min(5,t.many)+(o?.05*Xe(1+r):.1*s)+Math.min(.15,e.length/1600),.2,1).toFixed(2),p:h,thing:A}}function Ln(t){let e=Cn(t).map(s=>({...s,it:Mn(s)})),a=[],i={},o=0,r=s=>Math.round(s.it.w*100)+(s.it.tone>.2?25:0);e.sort((s,l)=>r(l)-r(s)||s.it.id-l.it.id);for(let s=1;s<4&&a.length<8;s++)for(let l of e){if(a.length>=8||a.includes(l))continue;let n=l.it.t;(i[n]||0)>=s||l.it.grave&&o>=3||l.on&&a.some(h=>h.on===l.on)||(i[n]=(i[n]||0)+1,l.it.grave&&o++,a.push(l))}return a.sort((s,l)=>(N(s.it.id,5)>>>0)-(N(l.it.id,5)>>>0)).map(({cat:s,on:l,text:n,url:h,src:A,it:d})=>({...d,cat:s,on:l,text:n,url:h,src:A}))}var Ua=_("murder|nazi|abort|sepsis|strike|rape|raping|racis|slave|slavery|terror|wives|extremis|war\\b|wars\\b|kill|suicid|porn|sex|abduct|prison|death|dead|died|dies|divorc|resign|scandal|assault|abuse|genocide|holocaust|politician|parliament|senator|israel|palestin|russia|ukrain|gaza|iran\\b|execut|hang(?:ed|ing)|cancer|disease|racial|lynch|colonial|communis|fascis|trump|biden|putin|elected|election|bollocks|shit|fuck|bastard|bitch|arse\\b|piss|crap\\b|whore|slut|nude|naked|erotic");function Sn(t){let e=[];for(let a of t.slice(0,1e5).split(`
`)){if(a.length>4e3)continue;let i=/^\*\s*\.\.\.\s*that\b\s*(.*)$/.exec(a.trim());if(!i)continue;let o=/'''[^\[]*\[\[([^\]|]+)/.exec(i[1])||/\[\[([^\]|]+)/.exec(i[1]),r=mt(i[1].replace(/''\([^)]*pictured[^)]*\)''/g,"").replace(/\([^)]*pictured[^)]*\)/g,"").replace(/\{\{-\?\}\}/g,"?")).replace(/\?+$/,"").replace(/^, /,"").trim();if(r.length<30||r.length>210||Ua.test(r)||Ot.test(r))continue;let s={see:.5,dream:.6},l,n=0;for(let[h,A,d]of va)h.test(r)&&(s[A]=1,l||=d,n++);e.push({id:Ra(r)>>>1,t:"curious",tone:.35,grave:0,w:+(.38+.08*Math.min(2,n)).toFixed(2),p:s,thing:l,cat:"Did you know",on:o?o[1]:"",text:r,url:"https://en.wikipedia.org/wiki/"+encodeURIComponent((o?o[1]:"Main Page").replace(/ /g,"_")),src:"Wikipedia"})}return e.sort((a,i)=>i.w-a.w||a.id-i.id).slice(0,3)}var eo="2026-12-29",Fn=t=>[`Wikipedia:Today's featured article/${La[+t.slice(5,7)-1]} ${+t.slice(8)}, ${+t.slice(0,4)}`,`Wikipedia:On this day/${La[+t.slice(5,7)-1]} ${+t.slice(8)}`].map(encodeURIComponent),vn=[["arches","bridge|viaduct|aqueduct|arch(?:es|ed)?\\b|vault"],["dome","dome|planetarium|igloo|basilica|mosque|egg"],["spire","tower|skyscraper|minaret|steeple|spire|needle|rocket"],["lantern","lighthouse|lamp|lantern|firefl|star\\b|stars\\b|sun\\b|lightning"],["wave","sea\\b|ocean|wave|surf|tide|dune|music|sound"],["shell","shell|snail|nautilus|mollus|cochlea|fossil"],["sails","sail|ship|boat|yacht|kite|wind\\b|aircraft|wing"],["petals","flower|blossom|orchid|rose\\b|petal|tulip|butterfl"],["garden","forest|tree|garden|park\\b|moss|plant|fern|fruit"],["crystal","crystal|mineral|diamond|gem\\b|salt|ice\\b|glacier|snow"],["books","book|library|novel|poem|poet|manuscript|newspaper|writer|author"],["wheel","wheel|railway|locomotive|bicycle|clock|watch|engine|mill\\b"],["ring","planet|orbit|moon|comet|satellite|ring\\b"],["steps","pyramid|terrace|mountain|hill|stairs|tomb"],["gate","castle|fort\\b|fortress|gate|door|border"],["bowl","theatre|stadium|radio|telescope|antenna|crater"],["fins","cathedral|dinosaur|skeleton|fish|whale|shark"],["chapels","bees?\\b|village|monaster|church|chapel|cell"],["chains","chain|rope|suspension|spider|web\\b|necklace"],["lattice","iron|steel|lattice|crane|network"],["cage","bird|nest|bamboo|bone|zoo"],["beads","bead|pagoda|pearl|bubble"],["split","twin|pair\\b|double|sister|brother"],["pool","lake|fountain|bath|canal|river|spring|waterfall"],["arms","octopus|coral|branch|squid|hand"],["helix","spiral|staircase|helix|dna\\b|tornado"],["balcony","balcony|cliff|canyon"],["annex","house|cottage|farm|hotel"],["columns","column|pillar|temple|colonnade|parliament"],["shift","leaning|crooked|tilt|earth(?!quake)"],["taper","volcano|tent|obelisk|chimney|monument"],["drum","drum|barrel|tank\\b|engine|factory"]].map(([t,e])=>[t,_(e)]),Rn=t=>vn.map(([e,a])=>[t.search(a),e]).filter(e=>e[0]>=0).sort((e,a)=>e[0]-a[0]).slice(0,3).map(e=>e[1]).join(","),ao=_("strangl|beat(?:en|ing)\\b|imprison|impeach|dissident|trial\\b|battle|siege|invad|invasion|army|armies|troops|soldier|conquer|revolt|rebel|riot|coup\\b|annex|occupi|depos|overthr|surrender|captur|fires?\\b|destroy|burn|sank|wreck|plague|slaughter|behead|weapon|gun\\b|guns\\b|nuclear|atomic|military|navy|naval|regiment|guerrilla|president|minister|govern|police|crime|criminal|gang\\b|drug|alcohol|beer|wine|tobacco|smok|gambl|casino|segregat|apartheid|protest|hanged|ransom|poison|curse|devil|cult\\b|king of|emperor|succeeded|throne|treaty|colon"),io=(t,e,a)=>{let i={see:.5,dream:.6},o,r=0;for(let[s,l,n]of va)s.test(t)&&(i[l]=1,o||=n,r++);return{id:Ra(t)>>>1,t:"curious",tone:.35,grave:0,w:+(.38+.08*Math.min(2,r)).toFixed(2),p:i,thing:o,cat:a,on:e,text:t,url:"https://en.wikipedia.org/wiki/"+encodeURIComponent(e.replace(/ /g,"_")),src:"Wikipedia"}},oo=t=>{let e=/'''[^\[']*\[\[([^\]|]+)/.exec(t)||/\[\[(?!File:|Image:)([^\]|]+)/.exec(t);return e?e[1].replace(/_/g," ").trim():""},ro=t=>t.replace(/^(The|A|An|In|On|At|During|Although|While|After|Before|From|One|Two|Three)\b/,e=>e.toLowerCase()).replace(/[.\s]+$/,""),Un=t=>{for(let e=0;e<5&&(t=t.trim(),!!t.startsWith("{{"));e++){let a=0,i=0;for(;i<t.length-1;i++)if(t.startsWith("{{",i))a++,i++;else if(t.startsWith("}}",i)&&(a--,i++,!a))break;if(a)return"";t=t.slice(i+1)}return t};function Jn(t){for(let e of t.slice(0,1e5).replace(/<!--[\s\S]*?-->/g,"").replace(/<div[^>]*>[\s\S]*?<\/div>/g,"").replace(/\{\{TFAFULL[^{}]*\}\}/gi,"").split(`
`).map(Un)){if(e.length<120||/^\s*[*{|<]/.test(e))continue;let a=oo(e),i=mt(e.replace(/\(\s*'''\s*\[\[[\s\S]*$/,"").replace(/\([^()]*(?:pictured|depicted|shown)[^()]*\)/gi,""));if(!a||i.length<60||!i.slice(0,90).toLowerCase().includes(a.toLowerCase().split(" ").find(s=>s.length>3)||a.toLowerCase()))continue;let o=i.split(/(?<=[a-z0-9)”"]{3}[.!?]) (?=[A-Z])/),r=o[0];if(r.length<60&&o[1]&&(r+=" "+o[1]),r.length>250){let s=r.lastIndexOf(",",240);r=s>80?r.slice(0,s):""}return r.length<40||/[{}[\]|<>]/.test(r)||Ua.test(r)||Ot.test(r)||ao.test(r)?null:io(ro(r),a,"The article of the day")}return null}function Kn(t){let e=[];for(let a of t.slice(0,1e5).replace(/<!--[\s\S]*?-->/g,"").split(`
`)){if(e.length>11)break;let i=/^\*\s*(?:\{\{[^{}]*\}\}\s*)?\[?\[?(?:AD )?(\d{1,4}(?: BC)?)\]?\]?\s*(?:&ndash;|–|-)\s*(.*)$/.exec(a.trim());if(!i)continue;let o=oo(i[2]),r=mt(i[2].replace(/''\([^)]*(?:pictured|depicted|shown)[^)]*\)''/gi,"").replace(/\([^()]*(?:pictured|depicted|shown)[^()]*\)/gi,"")).replace(/[.\s]+$/,"");!o||r.length<30||r.length>230||/[{}[\]|<>]/.test(r)||Ua.test(r)||Ot.test(r)||ao.test(r)||e.push(io(`in ${i[1]}, ${ro(r)}`,o,"On this day"))}return e.sort((a,i)=>i.w-a.w||a.id-i.id).slice(0,2)}function so(t,e){let a=st(at(t)+pt+Sa)+900,i=Math.floor(84600/Math.max(1,e.length));return e.map((o,r)=>[a+r*i+(N(o.id,r)>>>0)%Math.max(1,Math.floor(i*.7)),o])}var Tn=(t,e,a)=>{let i=t?Ln(t):[],o=e?Sn(e):[],r=[];if(a){let s=a[0]?Jn(a[0]):null;s&&o.splice(1,0,s),a[1]&&o.push(...Kn(a[1]));for(let l of[...i,...o]){let n=l.grave?"":Rn(l.text);n&&(l.f=n)}}for(;i.length||o.length;)i.length&&r.push(i.shift()),i.length&&r.push(i.shift()),o.length&&r.push(o.shift());return r},no=t=>({id:t.id,t:t.t,tone:t.tone,grave:t.grave,w:t.w,p:t.p,thing:t.thing,...t.no?{no:1}:{},...t.f?{f:t.f}:{}});async function lo(t,e){let a=async i=>{let o;for(let s=0;s<5&&(o=await fetch(yn(t,i),{signal:e,credentials:"omit",referrerPolicy:"no-referrer"}),o.status===429);s++)await new Promise(l=>setTimeout(l,1200*(s+1)+900*Math.random()));if(!o.ok)throw 0;let r=await o.json();if(!r?.query||Date.parse(r.curtimestamp)<at(t)+pt+Sa)throw 0;return r.query.pages?.[0]?.revisions?.[0]};try{let[i,o,...r]=await Promise.all([a(),a("Template:Did_you_know"),...t>=eo?Fn(t).map(a):[]]);return{rev:[i,o,...r].map(s=>s?.revid||0),L:Tn(i?.slots.main.content,o?.slots.main.content,t>=eo?r.map(s=>s?.slots.main.content):null)}}catch{return null}}var ho={"2026-12-24":{rev:[1393232873,1393196256],L:[{id:1137781563,t:"machine",no:1,tone:.14,grave:0,w:.61,p:{count:.9,turn:.8,dream:.5,choose:.8},thing:"clock",cat:"Law and crime",on:"",text:"The district court in Amsterdam, Netherlands, bans sales of Meta smart glasses in the country over privacy concerns and prohibits the company from using recordings of Dutch residents to train artificial intelligence models.",url:"https://edition.cnn.com/2026/12/24/europe/dutch-court-meta-smart-glasses-intl",src:"CNN"},{id:882737847,t:"disaster",tone:-.45,grave:1,w:.47,p:{shelter:1,heal:.8,carry:.6},thing:"umbrella",cat:"Disasters and accidents",on:"2026 Kinshasa floods",text:"The death toll from significant flooding in recent days across Kinshasa, Democratic Republic of the Congo, rises to 115, with 12 others reported missing.",url:"https://english.news.cn/20261225/7b6a9830586d4c10b451ffe880f4228c/c.html",src:"Xinhua"},{id:350342652,t:"curious",tone:.35,grave:0,w:.54,p:{see:1,dream:.6,bind:1},thing:"ladder",cat:"Did you know",on:"Christmas Island red crab migration",text:"a five-metre-high (16 ft) bridge was built in 2015 for use by Christmas Island red crabs during their annual migration",url:"https://en.wikipedia.org/wiki/Christmas_Island_red_crab_migration",src:"Wikipedia"},{id:2002075934,t:"law",tone:-.6,grave:0,w:.49,p:{choose:.8,remember:.6},thing:"key",cat:"Law and crime",on:"2026 intrusion at the Embassy of China, Tokyo",text:"The Tokyo District Court in Japan sentences a former army officer to 18 months in prison, suspended for four years, for unlawfully entering the Chinese embassy in Tokyo and threatening its diplomats.",url:"https://www.rfi.fr/en/international-news/20261224-suspended-sentence-for-japanese-patriot-who-stormed-china-embassy",src:"AFP via RFI"},{id:1681935074,t:"law",tone:.12,grave:0,w:.49,p:{choose:.8,remember:.6},cat:"Law and crime",on:"",text:"In Singapore, the personal information of 1.1 million NHG Health customers was accessed without authorisation, including their names, contact details, and National Registration Identity Card numbers.",url:"https://www.channelnewsasia.com/singapore/nhg-cybersecurity-incident-personal-data-synpaxe-6735791",src:"CNA"},{id:23258624,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,grow:1},thing:"loaf",cat:"Did you know",on:"Farmers Santa Parade",text:"Santa parachuted from an aeroplane during the 1937 Farmers Santa Parade, and almost hit a glass roof",url:"https://en.wikipedia.org/wiki/Farmers_Santa_Parade",src:"Wikipedia"},{id:585607843,t:"conflict",tone:-.63,grave:1,w:.54,p:{bind:1,shelter:.8,heal:.8},cat:"Armed conflicts and attacks",on:"Aftermath of the Syrian civil war",text:"At least three people are killed and seven others are injured in a car bombing in Mezzeh, Damascus, Syria.",url:"https://www.aljazeera.com/news/2026/12/24/several-injured-in-car-explosion-in-the-syrias-damascus",src:"Al Jazeera"},{id:1119838558,t:"law",tone:-.16,grave:0,w:.52,p:{choose:.8,remember:.6},thing:"coin",cat:"Law and crime",on:"",text:"The Hong Kong Court of Final Appeal grants eleven pro-democracy activists permission to appeal their 2024 convictions for conspiracy to commit subversion in connection with their involvement in an unofficial primary election in 2020.",url:"https://www.afp.com/en/11-hong-kong-democracy-activists-cleared-appeal-convictions",src:"AFP"},{id:195046108,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,ring:1},thing:"song",cat:"Did you know",on:"Christmas Unicorn",text:'Sufjan Stevens dressed up as a unicorn when performing his song "Christmas Unicorn" live',url:"https://en.wikipedia.org/wiki/Christmas_Unicorn",src:"Wikipedia"},{id:5768408,t:"conflict",tone:-.68,grave:1,w:.58,p:{bind:1,shelter:.8,heal:.8},cat:"Armed conflicts and attacks",on:"Iraq in the 2026 Iran war",text:"Five people are killed after airstrikes against two vehicles targeting Kata'ib Hezbollah militants in Jurf al-Sakhar, Iraq.",url:"https://www.aljazeera.com/news/2026/12/24/drone-strikes-hit-vehicles-in-former-kataib-hezbollah-stronghold-in-iraq",src:"Al Jazeera"}]},"2026-12-25":{rev:[1393346385,1393333090],L:[{id:470096922,t:"conflict",tone:-.45,grave:1,w:.57,p:{bind:1,shelter:.8,heal:.8,ring:.8},thing:"bell",cat:"Armed conflicts and attacks",on:"2026 Bangladesh political violence",text:"A local Bangladesh Nationalist Party leader is killed and over 50 others, including MP Sarowar Alamgir, an Upazila Nirbahi Officer, and seven police, are injured in clashes over the reopening of a mosque in Fatikchhari Upazila, Chattogram District, leading authorities to impose Section 144.",url:"https://www.tbsnews.net/bangladesh/bnp-leader-killed-ctg-2-mp-among-over-50-hurt-fatikchhari-mosque-clash-section-144",src:"The Business Standard"},{id:720528425,t:"conflict",tone:-.45,grave:1,w:.52,p:{bind:1,shelter:.8,heal:.8},thing:"door",cat:"Armed conflicts and attacks",on:"Sudanese civil war",text:"The Sudanese Armed Forces defeats a cross-border attack from Ethiopia by the Rapid Support Forces and claims to have killed and wounded dozens of militants.",url:"https://www.aljazeera.com/news/2026/12/25/sudan-says-army-clashing-with-rsf-fighters-who-crossed-border-from-ethiopia",src:"Al Jazeera"},{id:346493698,t:"curious",tone:.35,grave:0,w:.54,p:{see:.5,dream:1,ring:1},thing:"shadow",cat:"Did you know",on:"Belle Gordon",text:"champion female boxer Belle Gordon starred in a lost film directed by Thomas Edison",url:"https://en.wikipedia.org/wiki/Belle_Gordon",src:"Wikipedia"},{id:328041098,t:"disaster",tone:-.74,grave:1,w:.69,p:{shelter:1,heal:.8,carry:.6,bind:.8},thing:"drum",cat:"Disasters and accidents",on:"",text:"At least eight workers are killed and several others are feared trapped following an explosion at an illegal rat-hole coal mine in East Jaintia Hills district, Meghalaya, India.",url:"https://www.newindianexpress.com/india/2026/Dec/25/meghalaya-illegal-coal-mine-blast",src:"The New Indian Express"},{id:1717319206,t:"curious",tone:.35,grave:0,w:.54,p:{see:.5,dream:1,grow:1},thing:"shadow",cat:"Did you know",on:"E.Y.E.S. of Mars",text:"Fred Patten questioned how the artificial forest in E.Y.E.S. of Mars could survive without technology, given the film's rejection of technology",url:"https://en.wikipedia.org/wiki/E.Y.E.S._of_Mars",src:"Wikipedia"},{id:944613779,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,choose:1},thing:"chair",cat:"Did you know",on:"Dermot Murnaghan",text:'a serving European president once told his cameraman to tell Dermot Murnaghan to "shut up" on live TV',url:"https://en.wikipedia.org/wiki/Dermot_Murnaghan",src:"Wikipedia"}]},"2026-12-26":{rev:[1393492831,1393481152],L:[{id:222729131,t:"art",no:1,tone:.02,grave:0,w:.57,p:{dream:.9,ring:.5,copy:.4},cat:"Politics and elections",on:"Censorship in Pakistan",text:"Pakistani security personnel closes an Al Jazeera office in Islamabad following the government's order two days prior to ban its operations in the country amid a dispute over its coverage of an attack by militants on a mining project in Balochistan.",url:"https://www.theguardian.com/world/2026/dec/26/pakistan-shuts-al-jazeeras-islamabad-bureau-after-taking-issue-with-separatist-attack-coverage",src:"The Guardian"},{id:535230044,t:"conflict",tone:-.68,grave:1,w:.64,p:{bind:1,shelter:.8,heal:.8},cat:"Armed conflicts and attacks",on:"Kyiv strikes, Zaporizhzhia strikes",text:"Five people are killed and more than 20 others are injured from renewed Russian attacks across the Ukrainian cities of Kyiv, Sloviansk, and Zaporizhzhia, following the expiration of a United States-mediated Christmas ceasefire.",url:"https://abcnews.com/International/russian-strikes-kill-2-injure-20-ukraine-after/story?id=139184448",src:"ABC News"},{id:623448568,t:"curious",tone:.35,grave:0,w:.54,p:{see:.5,dream:.6,carry:1,heal:1},thing:"whistle",cat:"Did you know",on:"Northallerton railway station",text:"a high-speed train with 450 people on board derailed at Northallerton railway station in 1979, but only one person was hospitalised",url:"https://en.wikipedia.org/wiki/Northallerton_railway_station",src:"Wikipedia"},{id:415259910,t:"disaster",tone:-.85,grave:1,w:.71,p:{shelter:1,heal:.8,carry:.6,grow:.8},thing:"loaf",cat:"Disasters and accidents",on:"2026 Bauchi crowd crush",text:"At least 21 people are killed and multiple others are injured in a crowd crush in Bauchi State, Nigeria, amid food distribution. It is the second such event in the country in two days.",url:"https://apnews.com/article/nigeria-second-stampede-christmas-687c1dbfe11a9c975ba1b5fa7f575d1b",src:"AP"},{id:445821502,t:"money",tone:-.45,grave:1,w:.55,p:{count:.9,carry:.5,copy:.4,fly:.8},thing:"kite",cat:"Business and economy",on:"2026 Lebanese protests",text:"Over 30 flights are canceled at Beirut\u2013Rafic Hariri International Airport as Hezbollah supporters stage their longest sit-in and blockade roads with rubble from South Beirut caused by Israeli airstrikes.",url:"https://www.aljazeera.com/news/2026/12/27/beirut-airport-to-suspend-flights-as-hezbollah-stages-longest-sit-in-yet",src:"Al Jazeera"},{id:108363204,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,ring:1},thing:"song",cat:"Did you know",on:"Ashima (film)",text:`Ashima, the first colour widescreen stereo musical produced in the People's Republic of China, was attacked as a "poisonous weed" during the Cultural Revolution`,url:"https://en.wikipedia.org/wiki/Ashima_(film)",src:"Wikipedia"},{id:1943424782,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,ring:1},thing:"song",cat:"Did you know",on:"KIKI (AM)",text:`a Hawaii radio station played the same song all day and told listeners, "This is bad radio. And this is the last time you'll hear it"`,url:"https://en.wikipedia.org/wiki/KIKI_(AM)",src:"Wikipedia"}]},"2026-12-27":{rev:[1393642628,1393610491],L:[{id:779698094,t:"law",tone:-.45,grave:1,w:.52,p:{choose:.8,remember:.6,heal:.8},thing:"needle",cat:"Law and crime",on:"2026 California Sikh temple shooting",text:"A mass shooting occurs at a Gurdwara in San Joaquin County, California, United States. Six people are injured and hospitalized, and a suspect is arrested.",url:"https://www.cbsnews.com/sacramento/news/san-joaquin-county-sikh-temple-shooting",src:"CBS News"},{id:63263697,t:"power",tone:.12,grave:0,w:.57,p:{choose:1.1,speak:.6},thing:"chair",cat:"Politics and elections",on:"",text:"Barisan Nasional (BN) chairperson Ahmad Zahid Hamidi announces that BN's ministers and deputy ministers will remain in Malaysian prime minister Anwar Ibrahim's cabinet in compliance with King Ibrahim Iskandar's directive, following BN's December 21 withdrawal of support.",url:"https://www.manilatimes.net/2026/12/27/world/political-coalition-agrees-to-stay-in-malaysian-government/2497880",src:"AFP via The Manila Times"},{id:69229814,t:"curious",tone:.35,grave:0,w:.38,p:{see:.5,dream:.6},cat:"Did you know",on:"Jessie McPherson (politician)",text:"Jessie McPherson, the first female mayor of Johannesburg, was later banned from leaving South Africa for 15 years due to her anti-apartheid activism",url:"https://en.wikipedia.org/wiki/Jessie_McPherson_(politician)",src:"Wikipedia"},{id:43557815,t:"feast",tone:.42,grave:0,w:.55,p:{ring:.9,shine:.8},cat:"Law and crime",on:"",text:"The Maldivian government reverses restrictions on Christmas and New Year celebrations at tourist resorts following US criticism.",url:"https://www.malaymail.com/news/world/2026/12/27/maldives-lifts-christmas-new-year-restrictions-after-us-warning-over-tourism/248651",src:"AFP via Malay Mail"},{id:996314973,t:"conflict",tone:-.45,grave:1,w:.58,p:{bind:1,shelter:.8,heal:.8,see:.8},thing:"door",cat:"Armed conflicts and attacks",on:"2026 Blue Nile campaign",text:"Sudan declares Ethiopia as an aggressor state, stating that units of the Rapid Support Forces had conducted attacks at the Gallabat\u2013Metemma border from Ethiopian territory.",url:"https://www.euronews.com/2026/12/27/sudan-declares-ethiopia-an-aggressor-state-over-alleged-cross-border-attacks",src:"AFP via Euronews"},{id:139001251,t:"curious",tone:.35,grave:0,w:.38,p:{see:.5,dream:.6},cat:"Did you know",on:"Nana Alexandria",text:"Nana Alexandria is the only person to have won three Women's Soviet Chess Championships by the age of 20",url:"https://en.wikipedia.org/wiki/Nana_Alexandria",src:"Wikipedia"},{id:1107784514,t:"conflict",tone:-.83,grave:1,w:.75,p:{bind:1,shelter:.8,heal:.8},cat:"Armed conflicts and attacks",on:"Siege of Taiz",text:"At least 18 people are killed near Taiz, Yemen, by a ballistic missile. The Houthis accuse Saudi Arabia of the attack; Yemen's internationally-recognized government accuses the Houthis.",url:"https://www.reuters.com/world/middle-east/eleven-killed-saudi-strike-yemen-houthi-run-tv-reports-2026-12-27/",src:"Reuters"},{id:1004301357,t:"power",tone:.42,grave:0,w:.62,p:{choose:1.1,speak:.6},thing:"coin",cat:"Politics and elections",on:"2027 Haitian general election",text:"The Haitian electoral commission approves 19 of 33 applicants for the 2027 presidential election, excluding former presidents Michel Martelly and Jocelerme Privert, former first lady Martine Mo\xEFse, and former acting prime minister Claude Joseph from its preliminary list.",url:"https://www.reuters.com/world/americas/haiti-omits-former-president-candidate-list-2027-presidential-election-2026-12-27/",src:"Reuters"},{id:284818737,t:"curious",tone:.35,grave:0,w:.38,p:{see:.5,dream:.6},cat:"Did you know",on:"Car lashes",text:"some people put eyelashes on their cars",url:"https://en.wikipedia.org/wiki/Car_lashes",src:"Wikipedia"},{id:205429263,t:"power",tone:.42,grave:0,w:.54,p:{choose:1.1,speak:.6},thing:"coin",cat:"Politics and elections",on:"2026 Serbian presidential election",text:"Sai\u010Di\u0107 wins the election with at least 85% of the vote, followed by Da\u010Di\u0107 in second place with under 10% of the vote.",url:"https://apnews.com/article/serbia-presidential-election-blast-students-f1614757a0eecef97e35f4d5d737ae8d",src:"AP"},{id:1600732840,t:"world",tone:.12,grave:0,w:.42,p:{speak:.9,carry:.6},thing:"letter",cat:"International relations",on:"",text:"The 5th Lancang\u2013Mekong Cooperation Leaders' Meeting is taking place in Guilin, China.",url:"https://english.vov.vn/en/politics/pm-hung-attends-plenary-session-of-5th-lancang-mekong-cooperation-leaders-meeting-post1801656.vov",src:"Voice of Vietnam"}]},"2026-12-28":{rev:[1393781774,1393762920],L:[{id:1659549864,t:"law",tone:-.45,grave:1,w:.62,p:{choose:.8,remember:.6,shelter:.8},thing:"chair",cat:"Law and crime",on:"Trial of Sheikh Hasina, Bangladesh\u2013India relations",text:"Former Bangladeshi prime minister Sheikh Hasina arrives at the Petrapole border crossing in West Bengal, India, addresses the media for the first time since her 2024 ousting, and is denied entry into Bangladesh after waiting at the immigration check post, despite facing a death sentence for her role in the July massacre, and announces she will return to New Delhi.",url:"https://www.aljazeera.com/news/liveblog/2026/12/28/live-bangladesh-sheikh-hasina",src:"Al Jazeera"},{id:1278992782,t:"disaster",tone:-.7,grave:1,w:.61,p:{shelter:1,heal:.8,carry:.6},cat:"Disasters and accidents",on:"",text:"Six people are killed and ten others are injured when a vehicle carrying cricket players collides with a truck in Kurnool district, Andhra Pradesh, India.",url:"https://theprint.in/india/six-cricketers-killed-in-lorry-car-collision-in-andhra-cm-naidu-condoles/3137968/",src:"ThePrint"},{id:744792740,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,choose:1},thing:"chair",cat:"Did you know",on:"Ishenbai Kadyrbekov",text:"Ishenbai Kadyrbekov served as the president of Kyrgyzstan for a few hours",url:"https://en.wikipedia.org/wiki/Ishenbai_Kadyrbekov",src:"Wikipedia"},{id:325171754,t:"conflict",tone:-1,grave:1,w:.87,p:{bind:1,shelter:.8,heal:.8},cat:"Armed conflicts and attacks",on:"Sudanese civil war, Amhara war",text:"At least 23 civilians are killed and 33 others are injured in clashes between the Sudanese Armed Forces and Rapid Support Forces in and around Metemma, Amhara Region, Ethiopia. The Amhara Fano National Movement claims an unverified casualty count of over 102 killed and 160 injured.",url:"https://mereja.com/index/840927",src:"Mereja"},{id:1426317537,t:"power",tone:.12,grave:0,w:.49,p:{choose:1.1,speak:.6},cat:"Politics and elections",on:"Libyan crisis",text:"Saddam Haftar is sworn in as the commander-in-chief of the Libyan Arab Armed Forces, succeeding his father Khalifa Haftar to become the de facto leader of the Government of National Stability.",url:"https://www.newarab.com/news/new-commander-chief-eastern-libyas-army-sworn",src:"MENA via The New Arab"},{id:1519812235,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,remember:1},thing:"mirror",cat:"Did you know",on:"Brooklyn Seltzer Museum",text:`the Brooklyn Seltzer Museum mascots are a pair of anthropomorphic siphon bottles named "Spritz" and "Lil' Spritz"`,url:"https://en.wikipedia.org/wiki/Brooklyn_Seltzer_Museum",src:"Wikipedia"},{id:1364010535,t:"law",tone:-.16,grave:0,w:.5,p:{choose:.8,remember:.6},thing:"coin",cat:"Law and crime",on:"2024 Thai Senate election scandal",text:"The Supreme Court of Thailand suspends 25 senators from their legislative duties pending a ruling on an Election Commission petition accusing 77 individuals of manipulating the results of the 2024 Senate election.",url:"https://philstarlife.com/news-and-views/325472-thai-court-suspends-25-senators-accused-vote-rigging",src:"AFP via The Philippine Star"},{id:92911685,t:"curious",tone:.35,grave:0,w:.38,p:{see:.5,dream:.6},cat:"Did you know",on:"Basi (giant panda)",text:"the giant panda Basi was the inspiration for the mascot of the 1990 Asian Games",url:"https://en.wikipedia.org/wiki/Basi_(giant_panda)",src:"Wikipedia"}]}};var{max:Hn,floor:Ao}=Math,Y=86400,go=()=>performance.now(),ko=new URLSearchParams(typeof location>"u"?"":location.search),Nn=t=>Se[t]||["","","",0],yo=async(t,e)=>new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(e)).arrayBuffer()),co=t=>typeof CompressionStream>"u"?t:yo(t,new CompressionStream("gzip")),Co=t=>t[0]===31&&t[1]===139?yo(t,new DecompressionStream("gzip")):t;var Gn=async t=>JSON.parse(new TextDecoder().decode(await Co(new Uint8Array(t)))),Be=class t{constructor(e){this.name=e,this.mem=new Map}static open(){return t.db||=new Promise(e=>{try{let a=indexedDB.open("smallhours.life",1);a.onupgradeneeded=()=>a.result.createObjectStore("p"),a.onsuccess=()=>{let i=a.result;i.onclose=i.onversionchange=()=>{i.close(),t.db=null},t.db=Promise.resolve(i),e(i)},a.onerror=()=>e(null),setTimeout(()=>e(null),3e3)}catch{e(null)}})}async _do(e,a){let i=await t.open();if(i)return new Promise(o=>{try{let r=i.transaction("p",e),s=a(r.objectStore("p"));r.oncomplete=()=>o(s?.result),r.onerror=r.onabort=()=>o(void 0)}catch{o(void 0)}})}async get(e){return e=this.name+e,this.mem.get(e)??this._do("readonly",a=>a.get(e))}async set(e,a){e=this.name+e;let i=await this._do("readwrite",o=>o.put(a,e));return await t.open()||this.mem.set(e,a),i}async del(e){return e=this.name+e,this.mem.delete(e),this._do("readwrite",a=>a.delete(e))}async keys(e){return e=this.name+e,(await this._do("readonly",i=>i.getAllKeys(IDBKeyRange.bound(e,e+"\uFFFF")))||[...this.mem.keys()].filter(i=>i.startsWith(e))).map(i=>String(i).slice(e.length))}},Ja=0,wo=0,uo=async t=>{if(Ja>1&&go()-wo<3e5)throw 0;try{let e=await(await fetch(t,{signal:AbortSignal.timeout?.(4e4)})).arrayBuffer();return Ja=0,e}catch(e){throw/Timeout|Abort/.test(e?.name)&&(Ja++,wo=go()),e}},Yn="https://global0809.github.io/small-hours/",Pt=typeof location>"u"?null:/^http/.test(location.protocol)?"":location.protocol==="file:"?Yn:null,fo=async(t,e)=>{if(e!=="json")return new Uint8Array(await uo(`${Pt}life/${t}.bin`));let a=atob(JSON.parse(new TextDecoder().decode(await uo(`${Pt}life/${t}.json`))).join("")),i=new Uint8Array(a.length);for(let o=0;o<a.length;o++)i[o]=a.charCodeAt(o);return i},mo={list:null,async pages(){if(this.list)return this.list;let t=globalThis.__PAGES||{},e=Object.keys(t).map(a=>({d:+a,get:async()=>Uint8Array.from(atob(t[a]),i=>i.charCodeAt(0))}));if(Pt!==null&&!ko.has("offline")&&globalThis.navigator?.onLine!==!1)try{let a=await fetch(Pt+"life/index.json",{signal:AbortSignal.timeout?.(5e3),cache:"no-cache"});if(a.ok){let i=await a.json();for(let o of i.pages||[])e.push({d:o,get:()=>fo(`page-${o}`,i.as)});this.days=new Set(i.days||[]),this.as=i.as}}catch{}return this.list=e},async day(t){if(!this.days?.has(t))return null;try{return await fo(`day-${t}`,this.as)}catch{return null}}},po=t=>t.length?(N(t[0].k,t[0].at||0,[...t[0].kind].reduce((e,a)=>e*31+a.charCodeAt(0)|0,7),5)>>>0).toString(36):"",On=(t,e,a)=>{let i=0;for(let o=t.todo.length-1;o>=0&&i<60;o--){let r=t.todo[o];if(!(!r.news||r.k>a)){if(r.news.id===e)return!0;i++}}for(let o=t.heard.length-1;o>=0&&i<60;o--,i++)if(t.heard[o].id===e)return!0;return!1},xt=class t{constructor(e,a,i=[]){this.name=e,this.host=a,this.deeds=i,this.id=e==="mine"?po(i):"",this.common=new Be("all/"),this.drawer=e==="mine"?new Be(`mine/${this.id}/`):this.common,this.L=null,this.log=[],this.works=new Map,this.homes=new Map,this.ideas=new Map,this.hist=new Map,this.long=new Map,this.days=new Map,this.gaps=new Set,this.guess=!1,this.papers="",this.teller=null,this.bound=e!=="dream"&&e!=="aside"}get fork(){return this.deeds.length?Ao(this.deeds[0].k/Y):1/0}async open(e,{fresh:a=!1}={}){let i=null,o=0;if(!a){let r=[],s=this.name==="mine",l=s?this.deeds[0]?.k??1/0:1/0;for(let n of(await this.common.keys("page/")).map(Number))n*Y<=l&&r.push({d:n,get:()=>this.common.get("page/"+n),del:()=>this.common.del("page/"+n)});for(let n of await mo.pages())n.d*Y<=l&&!r.some(h=>h.d===n.d)&&r.push({...n,shelf:1});if(s)for(let n of(await this.drawer.keys("page/")).map(Number))n*Y>l&&r.push({d:n,get:()=>this.drawer.get("page/"+n),del:()=>this.drawer.del("page/"+n)});for(let n of r.filter(h=>h.d*Y<=e).sort((h,A)=>A.d-h.d||(h.shelf||0)-(A.shelf||0)))try{if(i=Te.load(await Co(new Uint8Array(await n.get()))),et.some(h=>h.k<i.k&&!i.law[h.id])){i=null;continue}o=n.d;break}catch{i=null,n.del?.()}i&&(await Promise.all(Array.from({length:o},async(n,h)=>{let A=await(h<this.fork?this.common:this.drawer).get("day/"+h)||(h<this.fork?await mo.day(h):null);try{return A?await Gn(A):null}catch{return null}}))).forEach((n,h)=>{n?this._file(h,n):this.gaps.add(h)})}i||=new Te({names:Nn}),this.L=i,this.hook(i),this.gaps.size&&this.gather(),i.todo=i.todo.filter(r=>r.news);for(let r of this.deeds)r.k>=i.k&&i.deed(r.kind,r,r.k);return this}hook(e){e.paper=this.host.news;let a=this;this.teller=Object.create(e,{work:{value:i=>e.work(i)||a.works.get(i)},idea:{value:i=>e.idea(i)||a.ideas.get(i)}}),e.onnight=(i,o)=>this._night(i,o),e.onpast=(i,o)=>{for(let r of o.works)this.works.set(r.id,r);for(let r of o.homes)this.homes.set(r.id,r);for(let r of o.ideas||[])this.ideas.set(r.id,r)}}async news(e){let a=this.L,i=this.host,o=Hn(at(to),Fe+Ao(a.k/Y)*Y*1e3-2*Y*1e3),r=at(Fa(Fe+e*1e3)),s=[];for(let A=o;A<=r;A+=Y*1e3)s.push(kt(A));let l=0,n=[...s],h=async A=>{if(i.sheets.has(A))return;let d=ho[A]||await this.common.get("news/"+A);if(!d&&!ko.has("offline")&&globalThis.navigator?.onLine!==!1)try{d=await lo(A,AbortSignal.timeout?.(25e3)),d&&A<=Fa(Date.now())&&this.common.set("news/"+A,d)}catch{d=null}if(!d){l++;return}let g=so(A,d.L);for(let[,w]of g)i.news.set(w.id,{...w,day:A});i.sheets.set(A,g)};await Promise.all(Array.from({length:s.length>6?3:6},async()=>{for(;n.length;)await(l>7?Promise.all(n.splice(0).map(h)):h(n.shift()))}));for(let A of s)for(let[d,g]of i.sheets.get(A)||[])d>a.k&&(On(a,g.id,d)||a.hear(no(g),d));return this.guess=l>0,this.papers=s.at(-1),l}_night(e,a){this.gather(e);let i=a*24,o=i+24,r={log:e.log.filter(h=>h.y>=i&&h.y<o),works:e.works.filter(h=>h.y0<o&&(h.y0>=i||h.y1>=i&&h.y1||h.gone>=i)),homes:e.homes.filter(h=>h.y>=i||h.gone&&h.gone>=i),hist:e.hist.filter(h=>h[0]>=i&&h[0]<o),ages:e.ages,ideas:e.ideas.filter(h=>h.dead&&h.dead>=i&&h.dead<o),...e.law?.long&&{long:[...e.law.long.done]},guess:this.guess};this.days.set(a,r);for(let h of r.long||[])this.long.set(h.n,h);if(this.host.tell("night",a),this.guess||!this.bound)return;let s=JSON.stringify(r),l=a<this.fork?this.common:this.drawer,n=(a+1)*Y<=(this.deeds[0]?.k??1/0)?this.common:this.drawer;setTimeout(async()=>{let h=e.page;if(await l.set("day/"+a,await co(new TextEncoder().encode(s))),h&&e.pageday===a+1){await n.set("page/"+(a+1),await co(h));for(let A of(await n.keys("page/")).map(Number))A<a-1&&A%28&&!(A>a-28&&A%7===0)&&n.del("page/"+A)}},0),e.pageday=a+1}_file(e,a){this.days.set(e,a);for(let i of a.log)this.log.push(i);for(let i of a.works)this.works.set(i.id,i);for(let i of a.homes)this.homes.set(i.id,i);for(let i of a.hist)this.hist.set(i[0],i);for(let i of a.ideas||[])this.ideas.set(i.id,i);for(let i of a.long||[])this.long.set(i.n,i)}gather(e=this.L){let a=this.log.length?this.log[this.log.length-1].y:-1;for(let i of e.log)(i.y>a||i.y===a&&!this.log.includes(i))&&this.log.push(i);for(let i of e.works)this.works.set(i.id,i);for(let i of e.homes)this.homes.set(i.id,i);for(let i of e.hist)this.hist.has(i[0])||this.hist.set(i[0],i)}leave(e){this.name="mine",this.deeds=e,this.id=po(e),this.drawer=new Be(`mine/${this.id}/`)}copy(e,a){let i=new t(e,this.host,[...this.deeds]);i.log=[...this.log];for(let o of["works","homes","ideas","hist","days","long"])i[o]=new Map(this[o]);return i.gaps=this.gaps,i.guess=this.guess,i.papers=this.papers,i.L=a,i.hook(a),i}async tear(e){for(let a of await this.drawer.keys("page/"))+a*Y>e&&await this.drawer.del("page/"+a);for(let a of await this.drawer.keys("day/"))(+a+1)*Y>e&&await this.drawer.del("day/"+a)}};var ge=je.resolve(process.argv[2]&&!process.argv[2].startsWith("--")?process.argv[2]:".","life"),Ka=t=>{let e=process.argv.indexOf("--"+t);return e>0?process.argv[e+1]:void 0};ie.mkdirSync(ge,{recursive:!0});var Pn=globalThis.fetch;globalThis.fetch=(t,e={})=>Pn(t,{...e,headers:{...e.headers||{},"User-Agent":"small-hours-keeper/1.0 (two small requests a day)"}});var Ha=t=>{let e=/^all\/(page|day)\/(\d+)$/.exec(t);if(e)return je.join(ge,`${e[1]}-${e[2]}.bin`);let a=/^all\/news\/([\d-]+)$/.exec(t);return a?je.join(ge,`news-${a[1]}.json`):null},Ta=0;Be.prototype.get=async function(t){let e=Ha(this.name+t);if(!e||!ie.existsSync(e))return;let a=ie.readFileSync(e);return e.endsWith(".json")?JSON.parse(a):new Uint8Array(a)};Be.prototype.set=async function(t,e){let a=Ha(this.name+t);if(a){Ta++;try{let i=a+".new";ie.writeFileSync(i,a.endsWith(".json")?JSON.stringify(e):e),ie.renameSync(i,a)}finally{Ta--}}};Be.prototype.del=async function(t){let e=Ha(this.name+t);e&&ie.existsSync(e)&&ie.unlinkSync(e)};Be.prototype.keys=async function(t){let e=/^all\/(page|day)\/$/.exec(this.name+t);return e?ie.readdirSync(ge).map(a=>new RegExp(`^${e[1]}-(\\d+)\\.bin$`).exec(a)?.[1]).filter(Boolean):[]};var Eo=t=>new Promise(e=>setTimeout(e,t)),Bo=()=>{let t=ie.readdirSync(ge),e=a=>t.map(i=>new RegExp(`^${a}-(\\d+)\\.bin$`).exec(i)?.[1]).filter(Boolean).map(Number).sort((i,o)=>i-o);return{pages:e("page"),days:e("day")}},xn=Ka("at")?st(Date.parse(Ka("at"))):st(Date.now()),Ct=Math.floor(xn/Y)*Y,Vn=Date.now();Ct<Y&&(console.log("The first day is not over yet. Come back after midnight (UTC)."),process.exit(0));var Wn={news:new Map,sheets:new Map,tell(){}},yt=new xt("all",Wn);await yt.open(Ct);var Do=yt.L.k;Do>=Ct&&(ie.writeFileSync(je.join(ge,"index.json"),JSON.stringify(Bo())),console.log("Everything is bound already, up to day",Ct/Y),process.exit(0));var Vt=0;for(let t=(Math.floor(Do/Y)+1)*Y;t<=Ct;t+=Y){if(Vt=await yt.news(t),Vt&&!Ka("without")){console.log(`${Vt} ${Vt>1?"papers are":"paper is"} missing for day ${t/Y}. Nothing was bound; try again later.`),process.exitCode=1;break}yt.L.run(t+1);for(let i=0;i<400&&!ie.existsSync(je.join(ge,`page-${t/Y}.bin`));i++)await Eo(25);for(;Ta;)await Eo(10);let e=yt.L,a=e.hist.at(-1);console.log(`day ${t/Y} (${new Date(Fe+t*1e3).toISOString().slice(0,10)}): year ${t/3600}, ${e.at.size} people, ${e.works.filter(i=>i.y1&&!i.gone).length} buildings, ${e.ships.length} ships`)}ie.writeFileSync(je.join(ge,"index.json"),JSON.stringify(Bo()));var jn=ie.readdirSync(ge).reduce((t,e)=>t+ie.statSync(je.join(ge,e)).size,0);console.log(`${((Date.now()-Vn)/1e3).toFixed(1)} s, ${(jn/1048576).toFixed(1)} MB in ${ge}`);
