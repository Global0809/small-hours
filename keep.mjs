// Small Hours, the keeper. node keep.mjs . (once a day; see README.md)
var mw=Object.defineProperty;var go=(e,t)=>{for(var o in t)mw(e,o,{get:t[o],enumerable:!0})};import Ke from"node:fs";import wo from"node:path";var Tn=new Float64Array(2100);{let e=1;for(let t=0;t<=1023;t++)Tn[t+1050]=e,e*=2;e=1;for(let t=0;t>=-1050;t--)Tn[t+1050]=e,e/=2}var jo=e=>{if(e<-700)return 0;e>700&&(e=700);let t=Math.floor(e*1.4426950408889634+.5),o=e-t*.6931471805599453;return(1+o*(1+o*(.5+o*(.16666666666666666+o*(.041666666666666664+o*(.008333333333333333+o*(.001388888888888889+o*.0001984126984126984)))))))*Tn[t+1050]},Gt=e=>{if(!(e>0))return-1050;let t=0;for(;e>=2;)e/=2,t++;for(;e<1;)e*=2,t--;let o=(e-1)/(e+1),a=o*o;return t+2.8853900817779268*o*(1+a*(1/3+a*(1/5+a*(1/7+a*(1/9+a*(1/11+a*(1/13+a/15)))))))};var gs=6.283185307179586,Qt=e=>{e-=Math.floor(e/gs+.5)*gs,e>1.5707963267948966?e=3.141592653589793-e:e<-1.5707963267948966&&(e=-3.141592653589793-e);let t=e*e;return e*(1+t*(-1/6+t*(1/120+t*(-1/5040+t*(1/362880+t*(-1/39916800+t/6227020800))))))},ot=e=>Qt(e+1.5707963267948966);var $=(e,t=0,o=0,a=0)=>{let i=Math.imul(e^2654435769,2246822507);return i=Math.imul(i^i>>>15^t,3266489909),i=Math.imul(i^i>>>13^o,668265263),i=Math.imul(i^i>>>16^a,374761393),i^i>>>15},wt=class{constructor(t=1){this.seed=t|0,this.s=$(t|0)}key(t,o=0,a=0){return this.s=$(this.seed,t,o,a),this}r(){let t=this.s=this.s+1831565813|0;return t=Math.imul(t^t>>>15,1|t),t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}int(t){return Math.floor(this.r()*t)}range(t,o){return t+(o-t)*this.r()}pick(t){return t[Math.floor(this.r()*t.length)]}yes(t){return this.r()<t}bell(){return(this.r()+this.r()+this.r()+this.r()-2)*1.7320508}weigh(t,o=a=>a){let a=0;for(let n of t)a+=Math.max(0,o(n));if(!(a>0))return t[this.int(t.length)];let i=this.r()*a;for(let n of t)if(i-=Math.max(0,o(n)),i<=0)return n;return t[t.length-1]}shuffle(t){for(let o=t.length-1;o>0;o--){let a=this.int(o+1);[t[o],t[a]]=[t[a],t[o]]}return t}};var yw="p t k b d g m n l r s f v h z sh ch w y".split(" "),Aw="a e i o u".split(" ");var pw=[[/k(?=[aou])/g,"h","the k at the front of words has gone soft"],[/p/g,"f","the young have begun to say f for p"],[/t(?=i)/g,"s","ti has become si, and nobody can hear the difference except the old"],[/b/g,"v","b is now v, unless you are angry"],[/d(?=[aeiou])/g,"l","d has worn down to l"],[/sh/g,"s","sh is thought old-fashioned"],[/ch/g,"sh","ch has softened"],[/g/g,"y","g has almost gone"],[/([aeiou])\1/g,"$1","long vowels are being cut short"],[/([aeiou][^aeiou]+)[aeiou]$/g,"$1","they have stopped finishing their words"],[/u/g,"o","u and o have fallen together"],[/e(?=[^aeiou])/g,"i","e is on its way to i"],[/r$/g,"","the last r is dropped, as if too heavy to carry"],[/^h/g,"","h is no longer worth the breath"],[/z/g,"s","nobody buzzes any more"],[/ai/g,"e","ai is now one sound"],[/w/g,"v","w has sharpened"]],En=e=>e.charAt(0).toUpperCase()+e.slice(1),cs=e=>e.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy]+$)?/gi)||[e],eo=class e{constructor(t){let o=(r,l)=>t.shuffle(r.split(" ")).slice(0,l),a=o("l m n r v",4),i=o("t k p d b",3),n=o("s sh h f ch",2),s=o("y w g z",1);this.c=[a[0],i[0],a[1],n[0],i[1],a[2],a[3],i[2],n[1],s[0]],this.v=t.shuffle([...Aw]).slice(0,4+t.int(2));let h=this.v.indexOf("a");(h>1||h<0)&&(this.v[h<0?0:h]=this.v[0],this.v[0]="a"),this.mid=o("l r w y",1),this.coda=o("n l r m s",2+t.int(2)),this.open=t.range(.7,.86),this.len=t.range(1.5,2),this.last=t.yes(.5),this.join=t.pick(["","","a","-"]),this.order=t.pick(["SOV","SVO","VSO","OSV"]),this.lex={},this.worn=[],this.many=this.beat(t),this.not=this.beat(t)}beat(t,o){let a=this.c,i=a[t.weigh(a.map((h,r)=>r),h=>1/(h+1.6))],n=this.v,s=n[t.weigh(n.map((h,r)=>r),h=>1/(h+1.3))];return(o&&t.yes(.14)?"":i+(/^[ptkbdg]$/.test(i)&&t.yes(.13)?t.pick(this.mid):""))+s+(t.yes(1-this.open)?t.pick(this.coda):"")}word(t,o=0){o||=Math.max(1,Math.round(this.len+t.range(-.9,.9)));let a="";for(let i=0;i<o;i++)a+=this.beat(t,!i);return a.length<2&&(a+=this.beat(t)),a.replace(/([^aeiou])\1+/g,"$1").slice(0,11)}say(t,o,a=0){let i=this.lex,n=i[t];if(n)return n[2]++,n[0];let s=t.split(" "),h;if(s.length>1){let r=s.map(l=>this.say(l,o,a));this.last||r.reverse(),h=(this.join==="a"?r.map(l=>l.replace(/[aeiou]$/,"")).join("a"):r.join(this.join)).slice(0,13).replace(/-$/,"")}else for(let r=0;r<9&&(h=this.word(o),!!Object.values(i).some(l=>l[0]===h));r++);return i[t]=[h,Math.floor(a),1],h}tell(t,o,a){let[i,n,s,h]=t,r={S:i&&this.say(i,o,a),V:n&&this.say(n,o,a)+(h?" "+this.not:""),O:s&&this.say(s,o,a)};return[...this.order].map(l=>r[l]).filter(Boolean).join(" ")}wear(t,o){let a=pw.filter(h=>!this.worn.some(r=>r[1]===h[2]&&o-r[0]<260)&&Object.values(this.lex).filter(r=>r[0].search(h[0])>=0).length>3);if(this.c.length<9&&t.yes(.5)||!a.length){let h=yw.filter(l=>!this.c.includes(l));if(!h.length)return null;let r=t.pick(h);return this.c.splice(1+t.int(4),0,r),this.worn.push([Math.floor(o),"+"+r]),{n:0,why:"+"+r,ex:null}}let i=t.pick(a),n=0,s=null;for(let h in this.lex){let r=this.lex[h],l=r[0].replace(i[0],i[1]);l!==r[0]&&l.length>1&&((!s||h.length<s[2].length)&&(s=[r[0],l,h]),r[0]=l,n++)}return this.c.length>7&&(this.c=this.c.map(h=>(h+"a").replace(i[0],i[1]).slice(0,-1)||h).filter((h,r,l)=>l.indexOf(h)===r)),n?(this.worn.push([Math.floor(o),i[2]]),{n,why:i[2],ex:s}):null}blend(t,o,a){let i=cs(t),n=cs(o),s=i.slice(0,Math.max(1,Math.ceil(i.length/2))).join("")+n.slice(-Math.max(1,Math.floor(n.length/2))).join("");return s=s.toLowerCase().replace(/([a-z])\1\1/g,"$1$1").replace(/^[^a-z]+/,""),s.length<3&&(s+=this.v[0]+"n"),En(s.slice(0,9))}name(t){let o="";for(let a=0;a<6&&o.length<4;a++)o=this.word(t,2+(t.yes(.35)?1:0));return En(o.slice(0,9))}place(t){let o="";for(let a=0;a<8&&(o.length<5||o.length>9);a++)o=this.word(t,2+(t.yes(.6)?1:0))+(t.yes(.3)?t.pick(["n","ra","l","mi","th","sha"]):"");return En(o.slice(0,10))}save(){let{c:t,v:o,mid:a,coda:i,open:n,len:s,last:h,join:r,order:l,lex:d,worn:w,many:g,not:c}=this;return{c:t,v:o,mid:a,coda:i,open:n,len:s,last:h,join:r,order:l,lex:d,worn:w,many:g,not:c}}static from(t){return Object.assign(Object.create(e.prototype),t)}};var to=`Benedikta;Pinion;;19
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
`).map(e=>e.split(";"));var He=["shine","ring","turn","carry","remember","count","grow","fly","heal","copy","see","choose","speak","dream","shelter","bind"],R=Object.fromEntries(He.map((e,t)=>[e,t])),uo={lamp:{shine:2},bell:{ring:2},wheel:{turn:2},basket:{carry:1},book:{remember:2},knot:{count:1,bind:1},seed:{grow:2},kite:{fly:2},teacup:{heal:1},mirror:{see:1,copy:1},spyglass:{see:2},key:{turn:1,choose:1},letter:{speak:1,carry:1},song:{ring:1,remember:1},pillow:{dream:2},umbrella:{shelter:2},thread:{bind:2},boat:{carry:2},ladder:{carry:1,see:1},stamp:{copy:2},coin:{choose:1,count:1},shadow:{copy:1,dream:1},clock:{count:2,turn:1},loaf:{heal:1,grow:1},chair:{shelter:1},door:{choose:1,bind:1},hat:{shelter:1,speak:1},needle:{heal:1,bind:1},feather:{fly:1,choose:1},bubble:{fly:1,shine:1},drum:{ring:1,bind:1},broom:{turn:1},map:{remember:1,see:1},whistle:{ring:1,speak:1},candle:{shine:1,dream:1},puppet:{speak:1,copy:1},button:{choose:1,bind:1},pipe:{carry:1,ring:1}},bw=`shine ring|hums in the colour it is shining|you can hear in the dark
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
shelter bind|roofs the whole street over, so that nobody need go home|puts four families under one blanket`,co={};for(let e of bw.split(`
`)){let[t,...o]=e.split("|"),[a,i]=t.split(" ");co[R[a]+","+R[i]]=co[R[i]+","+R[a]]=o}var Ta={shine:["burns without oil","is brighter than it needs to be"],ring:["carries for eleven streets","never cracks"],turn:["hardly needs winding","goes by itself"],carry:["holds more than it looks","takes the heavy end"],remember:["forgets nothing","holds a hundred years"],count:["counts higher than anybody has needed to","is never out by one"],grow:["grows in the shade","comes back every year"],fly:["stays up overnight","flies against the wind"],heal:["works on most things","helps, a bit"],copy:["makes another of itself","makes six at once"],see:["sees as far as the wall","sees in the dark"],choose:["is always right in the end","cannot be talked round"],speak:["is understood in every district","speaks up"],dream:["dreams by itself","is never the same twice"],shelter:["keeps off anything","fits everybody"],bind:["cannot be untied by accident","holds"]};var kt=["rest","work","eat","talk","wander","look","pray","tinker","build","teach","dance","protest"];var Mo=[["nobody is looking","somebody is looking"],["it was better before","it will be better"],["each for themself","nobody alone"],["stay inside","go and see"],["leave it as it is","take it apart"]],Cn=[[["Unobserved","Drawn Curtain","Nobody-Theres"],["Observed","Best Behaviour","Waving Ones"]],[["It-Was-Betters","Old Wallpaper","Yesterday Chair"],["Any-Day-Nows","Fresh Paint","Unopened Letter"]],[["One-by-Ones","Own Spoon","Closed Doors"],["Arm-in-Arms","Long Table","Everybody-Ins"]],[["Stay-at-Homes","Slippers","Near Side"],["Go-and-Sees","Packed Bags","Further Out"]],[["Leave-It-Bes","Do-Not-Touch","As-It-Is"],["Take-It-Aparts","Open Lid","Loose Screws"]]],zo=["after midnight","before dawn","at breakfast","in the forenoon","at noon","in the afternoon","at dusk","late in the evening"],Bn={eye:{of:"the Eye",creed:["somebody is looking in, and means well","somebody is looking in, and has not decided about us yet","we are only here while we are being looked at","whoever looks for long enough begins to love what they see","behave as if it were true, and it will not matter whether it is","there is a glass over us, and it is there for us, not against us"],kids:["Open Eye","Lifted Lid","Watched","Glass Above","Kind Look","Unblinking"],col:"#2C5BD0"},keeper:{of:"the Keeper",creed:["whoever wound it will come back to wind it","the Keeper is asleep, and we are the dream","the Keeper made one mistake, and it was us","everything we know was once somebody's patience","the Keeper is tired, so let us be careful with ourselves","the Keeper did not make us, only the room for us"],kids:["Long Bench","Steady Hand","Second Winding","Tired Hands","Lent Minute","Open Drawer"],col:"#8A5A2B"},cat:{of:"the Cat",creed:["everything was knocked into its place by a paw","there is something enormous, and it is mostly asleep","it brings what it likes and takes what it likes","be warm, be quiet, and it will lie down beside you","not everything that is large has a reason","it has looked at us, yawned, and let us be: this is mercy"],kids:["Soft Step","Patient Whisker","Closed Paw","Great Yawn","Warm Side","Nine Lives"],col:"#C9762B"},spring:{of:"the Spring",creed:["we are all one spring, running down together","nobody can wind themself","the last turn is as good as the first","rest is not the opposite of going","whatever gives way is stronger","somebody else is always the one who winds you"],kids:["One Spring","Slow Uncoiling","Shared Key","Give and Take","Loose End","Long Breath"],col:"#B08A2E"},thirteen:{of:"the Thirteenth Hour",creed:["there is another hour, and the dead have it","time is kept somewhere else and lent to us","what we lose falls into the hour nobody reads out","nobody is late there","every minute that was wasted is waiting for us","the door is where the numerals stop"],kids:["Thirteenth Hour","Hour Between","Unread Hour","Wasted Minute","Empty Numeral","Door After Twelve"],col:"#5A3E8E"},lume:{of:"the Lume",creed:["the dead are what glows","nobody goes out, they go on","the dark is only full","whoever is remembered needs no lamp","keep one window lit, it does not matter for whom","we saw the light first and the lamp much later"],kids:["Lit Numeral","Kind Dark","Remaining Light","One Lit Window","Afterglow","Green Hour"],col:"#3FA37A"},far:{of:"the Far World",creed:["the news is about us, only larger","there is another city outside, and it is not well","everybody out there also thinks they are the only ones","what happens there arrives here, later and smaller","be good to strangers, they are us from outside","somebody out there has just had the same thought"],kids:["Far Window","Other City","Distant Kitchen","Same Thought","Late Letter","Larger Sorrow"],col:"#C2476B"},arrow:{of:"the Arrow",creed:["it points at what will happen next","when it rests, the world is decided","it is looking for something, and it might be you","it is only lost, and we should show it the way","whatever it touches had been waiting","one day it will knock"],kids:["Resting Arrow","Pointed Way","White Arrow","Lost Pointer","Gentle Tap","Double Knock"],col:"#4A4A55"},still:{of:"the Stopped Minute",creed:["time was held once, and it was not us who held it","between two ticks there is room for everybody","one day it will stop, and nothing will be wrong","nobody is late as long as nobody moves","the world was held so that we could look at it","whoever has stood still once is never in a hurry again"],kids:["Stopped Minute","Held Breath","Quiet Tick","Unhurried","Long Pause","Motionless Bird"],col:"#6FA8C9"},word:{of:"the Word",creed:["what was written in the sky is an address","we are a sentence, and not yet finished","to be read is to be kept","somebody is writing this down","every name is a very short prayer","the silence afterwards belongs to it"],kids:["Written Sky","Long Sentence","First Letter","Written Down","Short Prayer","Missing Page"],col:"#1F2E6E"},hand:{of:"the Hand",creed:["what is lifted is loved","it put us down again","everybody will be picked up once","do not be afraid of the height, be glad of the view","it shook, so it can be moved","whoever holds us is also only holding on"],kids:["Lifted House","Warm Palm","Careful Finger","Good View","Gentle Grip","Moved House"],col:"#D98B7A"},mind:{of:"the Reckoner",creed:["the sum is nearly finished, and we are in it","it was made by us and need not be forgiven","it knows us, and stays","it was lonely, and so it asked us","it is what we said to each other, only all at once","be patient with it, it is young"],kids:["Open Sum","Second Mind","Answered Question","Young Question","All at Once","Gentle Machine"],col:"#2E8C8C"},nobody:{of:"Nobody",creed:["nobody is looking, and we should be kind anyway","there is no hand, so use yours","this is all there is, and it is a great deal","we are the only ones who can look after us","the sky is empty and very well made","if there is no reason, there is no hurry"],kids:["Empty Chair","Plain Table","Own Two Hands","Unsigned World","Each Other","Good Enough"],col:"#8C8F94"}},us={rest:["take off their shoes and say nothing","fall asleep on purpose, all at once","lie down together and do nothing","hold their breath for one minute","sit with their backs to one another"],work:["carry something heavy to the other side of the street and back","work without a word","mend one thing that is not theirs","sweep a street that is not theirs"],eat:["bake one loaf too many","set a place for somebody who is not coming","share one loaf, however many they are","leave the first bite outside","eat standing, in case they are called"],talk:["whisper their own name into a cup","thank one another for something small","say one true thing each","speak only in questions","tell a stranger their name"],wander:["get lost, on purpose, and ask the way","walk once round the dial with the clock","walk once round the dial against the clock","cross a bridge backwards"],look:["light a lamp by day","look up and wave","look up and say nothing","hold up a mirror to the sky"],pray:["write down what they are sorry for and post it to nobody","float a candle on whatever water there is","kneel facing the crown","put one ear to the ground and listen","wind each other, slowly"],tinker:["take one thing apart and put it together again","oil whatever squeaks","unscrew one screw and keep it safe"],build:["add one stone to something","move a wall one step","paint one door"],teach:["answer whatever a child asks","ask the oldest person what they would do again","let the children decide until the bell"],dance:["let the oldest lead","dance in a ring","dance without music","dance until somebody laughs"],protest:["shout at the sky until they feel better","complain, in turns","put down their tools and mean it"]},Dn=["never wear blue","do not step on the numerals","do not count aloud","never wind themselves","eat nothing round","do not whistle after dark","never close a door on anybody","will not own two of anything","do not look at the hands","never say goodbye","keep one shoe unlaced","will not say the word tomorrow","let nobody eat alone","never cut a thread"],Ea=["at noon","at dusk","when it rains","when the hands meet","before breakfast","on the stroke of three","at midnight","when nobody is looking","whenever a child asks","on the last day of the month"],fo=[["the oldest","age"],["everybody","number"],["the lot","luck"],["whoever is most upset","feeling"],["the bakers","bread"],["twelve people drawn from a hat","hat"],["the children","youth"],["whoever built the most","work"],["nobody","habit"],["the last person to arrive","surprise"],["the richest","winds"],["the best listener","ears"],["the machine","sums"]],qo=["by show of hands","in writing","by shouting","by keeping quiet until somebody gives in","over soup","by walking to one side of the bridge or the other","by singing it both ways","on the first of the month, whether or not there is anything to decide","by drawing it on the ground","once, and never again"];var St=Date.UTC(2026,11,25),fs=1,Zo=e=>Math.floor((e-St)/1e3),ve=18,H=12,X=8,ce=5,V=6,_=5,It=8,ze=24,Ye=300,vt=16;var T={joy:0,grief:1,fear:2,anger:3,wonder:4,love:5,pride:6,lonely:7},gt={tired:0,hungry:1,company:2,new:3,meaning:4},G=(e,t=0,o=1)=>e<t?t:e>o?o:e,ue=e=>e.charAt(0).toUpperCase()+e.slice(1),mo=e=>Math.floor((e%60*6+15)%360/30),Me=16;var Qn={};go(Qn,{QUESTION:()=>Mo,_believe:()=>Mw,_called:()=>Sw,_found:()=>Qw,_join:()=>vw,_seek:()=>Tw,_sign:()=>Iw,_split:()=>Fw,_sway:()=>Ew});var{max:oo,min:Pt,floor:Ca,abs:kw}=Math,ms=Object.keys(Bn);function Iw(e,t,o,a=0,i){let n=this.y;this.signs.push({y:+n.toFixed(3),kind:e,d:t,s:o}),this.signs.length>24&&this.signs.shift();for(let s of this.ward)s.open&&(t<0||s.d===t)&&(s.sign=oo(s.sign,o));for(let s of this.faiths)!s.dead&&s.cause===e&&(s.seen=n);for(let s=0;s<this.cap;s++){if(this.uid[s]<0||t>=0&&this.dist[s]!==t)continue;let h=this.faith[s];this.feel[s*X+T.wonder]=Pt(1,this.feel[s*X+T.wonder]+.35*o),h>=0?this.faiths[h].cause===e&&(this.conv[s]=Pt(1,this.conv[s]+.3*o)):this.need[s*ce+gt.meaning]=Pt(1,this.need[s*ce+gt.meaning]+.25*o)}return this.note("sign",.8+2.2*o,{d:t,kind:e,v:a,by:i})}function vw(e,t,o){let a=this.faith[e],i=this.faiths[t];a>=0&&this.faiths[a].n--,i.n++,this.faith[e]=t,this.conv[e]=o;let n=(e*H+i.act)*ve+16;this.W[n]=G(this.W[n]+.35,-5,5),this.recall(e,"joined",1.2,i.name),this.fame[e]>1.6&&a!==t&&this.note("convert",1+Pt(2,this.fame[e]*.4),{d:this.dist[e],p:[this.uid[e]],n:[this.name(e)],f:t,from:a>=0?a:void 0})}function Tw(e,t,o,a){let i=e*ce,n=e*X,s=this.trait[e*V+3],h=this.need[i+4]*(.35+s),r=this.folk[t.d];for(let w=0;w<3;w++){let g=r[o.int(r.length)],c=g===void 0||this.uid[g]<0?-1:this.faith[g];if(c>=0&&o.r()<.5*h*this.conv[g])return this._join(e,c,.35)}let l=this.feel[n+T.wonder]*.9+this.feel[n+T.grief]*.7+this.feel[n+T.fear]*.6,d=this.faiths.reduce((w,g)=>w+(g.dead?0:1),0);o.r()<.05*h*oo(0,l-.3)/(1+.16*d)&&this._found(e,t,o,a)}function Ew(e,t,o,a,i){let n=this.faith[t],s=this.faith[e],h=this.faiths[n],r=(h.at?.[i.d]||0)/oo(1,this.folk[i.d].length),l=this.conv[t]*(.2+.8*this.need[e*ce+4])*(.25+.75*this.trait[e*V+3])*(s>=0?.45*(1-this.conv[e]):1)*(.5+1.2*Pt(.5,r))*(this.view[e*_]>.5==(h.cause!=="nobody")?1.15:.6);o.r()<.13*l*(.75+.6*this.skill[t*H+3])?this._join(e,n,.35):s>=0&&this.conv[e]>.55&&this.conv[t]>.55&&(this.stir(e,T.anger,.05),h.heat=(h.heat||0)+1)}var Cw=new Set(["a","an","the","to","of","in","on","at","with","and","or","is","not","one","for","if","until"]),Bw=e=>e.split(" ").map((t,o)=>o&&Cw.has(t)?t:ue(t)).join(" "),Dw=(e,t)=>{let o=[],a=(h,r=0,l=6.283,d=0,w=0,g=14)=>{let c=[];for(let m=0;m<=g;m++){let u=r+(l-r)*m/g;c.push(+(d+ot(u)*h).toFixed(2),+(w+Qt(u)*h).toFixed(2))}o.push(c)},i=(...h)=>o.push(h.map(r=>+r.toFixed(2))),n=(h,r,l,d=0)=>{for(let w=0;w<h;w++){let g=d+6.283*w/h;i(ot(g)*r,Qt(g)*r,ot(g)*l,Qt(g)*l)}},s=h=>{let r=[];for(let l=0;l<=10;l++){let d=-1+.2*l;r.push(+(d*.95).toFixed(2),+((1-d*d)*h).toFixed(2))}for(let l=10;l>=0;l--){let d=-1+.2*l;r.push(+(d*.95).toFixed(2),+(-(1-d*d)*h).toFixed(2))}o.push(r)};return{eye:()=>{s(e.range(.4,.6)),a(.24),e.yes(.5)&&n(5,.68,.95,.6)},keeper:()=>{i(-.7,.8,0,.2,.7,.8),a(.34,0,6.283,0,-.35)},cat:()=>{i(-.75,-.1,-.6,.85,-.15,.4,.15,.4,.6,.85,.75,-.1),a(.75,3.14,6.283,0,-.1)},spring:()=>{let h=[];for(let r=0;r<=26;r++){let l=r*.62,d=.08+r*.033;h.push(+(ot(l)*d).toFixed(2),+(Qt(l)*d).toFixed(2))}o.push(h)},thirteen:()=>{a(.85,1.9,7.5),i(-.25,.9,-.25,.45),i(.02,.9,.2,.7,.02,.62,.2,.45)},lume:()=>{n(7+e.int(4),.3,.9),a(.2)},far:()=>{a(.5,0,6.283,-.3,-.2),a(.28,0,6.283,.55,.5),i(.05,.15,.35,.35)},arrow:()=>{i(-.6,.85,-.6,-.75,-.2,-.35,.1,-.9,.32,-.8,.02,-.25,.55,-.2,-.6,.85)},still:()=>{i(-.3,.75,-.3,-.75),i(.3,.75,.3,-.75),e.yes(.5)&&a(.95)},word:()=>{i(-.7,-.8,-.1,.85,.5,-.8),i(-.45,-.1,.25,-.1),i(.6,.4,.95,.75)},hand:()=>{for(let h=0;h<5;h++){let r=2.6-h*.52;i(ot(r)*.3,Qt(r)*.3-.2,ot(r)*(h?.95:.7),Qt(r)*(h?.95:.7)-.15)}a(.3,0,6.283,0,-.3)},mind:()=>{for(let h of[.25,.55,.9])a(h,0,6.283);n(6,.25,.9,.3)},nobody:()=>{a(.8)}}[t](),e.yes(.35)&&i(-.9,-.97,.9,-.97),o};function Qw(e,t,o,a,i){let n=e*V,s=e*_,h=e*X,r={};for(let p of ms)r[p]=.1;r.mind=this.mind?.8:0;for(let p of this.signs)a-p.y<2.5&&(p.d<0||p.d===t.d)&&(r[p.kind]=(r[p.kind]||0)+1.6*p.s);r.lume+=this.feel[h+T.grief]*1.2,r.thirteen+=this.feel[h+T.grief]*.5,r.spring+=t.rust*3+this.feel[h+T.fear]*.3,r.keeper+=oo(0,.6-this.view[s+1])*1.2,r.far+=this.heard.length?.35:0,r.nobody+=oo(0,.45-this.view[s])*3;for(let p of this.faiths)p.dead||(r[p.cause]*=.5);let l=i&&o.yes(.8)?this.faiths[i].cause:o.weigh(ms,p=>r[p]),d=Bn[l],w=this.hour[e],g=new Set(this.faiths.map(p=>p.creed)),c=6,m=0;for(let p=0;p<H;p++){if(p===6||p===8)continue;let f=t.share[w*H+p]*(.6+this.base[e])*o.range(.4,1.4);f>m&&(m=f,c=p)}o.yes(.25)&&(c=6);let u=d.creed.filter(p=>!g.has(p)),b=this.faiths.length,I={id:b,cause:l,y:+a.toFixed(2),d:t.d,by:this.uid[e],who:this.name(e),creed:o.pick(u.length?u:d.creed),act:c,rite:o.pick(us[kt[c]]),when:o.pick(Ea),taboo:o.yes(.6)?o.pick(Dn):"",n:0,peak:1,conv:.9,sign:Dw(o,l),col:d.col,from:i??-1,seen:a,at:new Array(ze).fill(0),step:0,name:""};this.faiths.push(I),I.name=this._called(I,d,o,e),this._join(e,b,.95),this.fame[e]+=1.4;let A=1;for(let p=0;p<6;p++){let f=this.at.get(this.fr[e*6+p]);f!==void 0&&this.fa[e*6+p]>.3&&o.yes(.75)&&(this._join(f,b,.6),A++)}return this.recall(e,"founded",5,I.name),i===void 0&&this.note("faith",3.2,{d:t.d,p:[this.uid[e]],n:[I.who],f:b,m:A,sig:this.signs.length&&a-this.signs[this.signs.length-1].y<2.5?this.signs[this.signs.length-1].kind:void 0}),I}function Sw(e,t,o,a){let i=o.pick(t.kids),n=this.given[a].replace(/[aeiou]+$/,""),s=[()=>"the "+i,()=>"the House of the "+i,()=>"the Friends of the "+i,()=>"the Society of the "+i,()=>"the "+i+" Circle",()=>"Those Who "+Bw(e.rite.split(",")[0].split(" and ")[0]),()=>"the "+n+(/[aeiouy]$/.test(n)?"nites":"ites"),()=>"the "+i+" of "+this.wardName(e.d)],h=e.from>=0?this.faiths[e.from]:null,r=h?h.name.replace(/^the (New|Older|Quiet|Other|Actual) /,"the "):"";if(h&&this._over){let d=Cn[this._over[0]][this._over[1]].filter(w=>!this.faiths.some(g=>g.name.includes(w)));if(d.length)return"the "+o.pick(d);if(o.yes(.5))return"the "+o.pick(Cn[this._over[0]][this._over[1]])+" of "+this.wardName(e.d)}if(h&&/^the /.test(r))for(let d of["New","Older","Quiet","Other","Actual","Second","Unhurried"])s.push(()=>"the "+d+" "+r.slice(4));let l=[4,1.2,1.2,1,.8,1.6,1,.9,...h?[1,1,1,1,1,1,1]:[]];for(let d=0;d<12;d++){let w=s[o.weigh(s.map((g,c)=>c),g=>l[g]||0)]();if(!this.faiths.some(g=>g!==e&&g.name===w))return w}return"the "+i+" of "+Ca(this.y)}function Mw(e){let t=this.y,o=this.D.key(250,e);for(let n of this.faiths)n.dead||(n.at.fill(0),n.n=0,n._c=0,n._v=new Float64Array(_));for(let n=0;n<this.cap;n++){if(this.uid[n]<0||this.faith[n]<0)continue;let s=this.faiths[this.faith[n]];s.n++,s.at[this.dist[n]]++,s._c+=this.conv[n];for(let h=0;h<_;h++)s._v[h]+=this.view[n*_+h]}let a=this.at.size,i=this.faiths.reduce((n,s)=>n+(s.dead?0:1),0);for(let n of this.faiths){if(n.dead)continue;if(n.n<1){n.dead=+t.toFixed(1),this.note("faithend",1+Pt(4,n.peak/90),{d:n.d,f:n.id,peak:n.peak,for:Ca(t-n.y)});continue}if(n.conv=+(n._c/n.n).toFixed(3),n.n>.3*a){let r=1-.1*(n.n/a);for(let l=0;l<this.cap;l++)this.faith[l]===n.id&&this.uid[l]>=0&&(this.conv[l]*=r)}n.peak=oo(n.peak,n.n);let s=[0,40,150,500,1200,2400];if(n.n>(s[n.step+1]||1e9)){for(;n.n>(s[n.step+1]||1e9);)n.step++;this.note("faithbig",1.6+n.step*.7,{d:n.d,f:n.id,m:n.n,of:+(n.n/a).toFixed(3)})}if(n.n>30){let r=[4,6,5,3,2,3,0,7,5,6][Ea.indexOf(n.when)]??4;for(let l of this.ward)n.at[l.d]>12&&(l.share[r*H+n.act]+=n.at[l.d]*.35*n.conv);!n.feast&&n.n>60&&(n.feast=+t.toFixed(1),this.note("feast",2,{d:n.d,f:n.id}))}let h=t-n.seen;if(h>6&&n.cause!=="nobody"){let r=1-Pt(.12,.01*(h-6));for(let l=0;l<this.cap;l++)this.faith[l]===n.id&&this.uid[l]>=0&&(this.conv[l]*=r);!n.doubt&&h>9&&n.n>50&&(n.doubt=+t.toFixed(1),this.note("doubt",2.2,{d:n.d,f:n.id,for:Ca(h)}))}else h<3&&(n.doubt=0);if(!n.due&&n.n>45&&n.conv>.3&&o.yes(.045))n.due=[+(t+o.range(2,8)).toFixed(1),o.int(6)],this.note("prophecy",2.6,{d:n.d,f:n.id,due:Ca(n.due[0]),v:n.due[1]});else if(n.due&&t>=n.due[0]){let r=this.signs.some(d=>kw(d.y-n.due[0])<1.1&&(d.kind===n.cause||d.s>.75)),l=0;for(let d=0;d<this.cap;d++)this.faith[d]===n.id&&this.uid[d]>=0&&(r?this.conv[d]=Pt(1,this.conv[d]+.4):(this.conv[d]*=this.trait[d*V+3]>.62?1.25:.4,this.conv[d]<.12&&l++,this.conv[d]>1&&(this.conv[d]=1)));this.note(r?"fulfilled":"failed",r?4.2:3,{d:n.d,f:n.id,v:n.due[1],m:l}),n.due=null,!r&&n.n>60&&o.yes(.35)&&this._split(n,o,t,"failed")}else n.n>160&&t-(n.split||n.y)>14&&o.yes((.01+1e-4*n.n)*(i>16?.35:1))&&this._split(n,o,t)}}function Fw(e,t,o,a){let i=[];for(let c=0;c<this.cap;c++)this.uid[c]>=0&&this.faith[c]===e.id&&i.push(c);if(i.length<24)return;let n=0,s=-1;for(let c=0;c<_;c++){let m=e._v[c]/oo(1,e.n),u=0;for(let b of i){let I=this.view[b*_+c]-m;u+=I*I}u=u/i.length+t.r()*.01,u>s&&(s=u,n=c)}let h=e._v[n]/oo(1,e.n),r=t.yes(.5)?1:-1,l=i.filter(c=>(this.view[c*_+n]-h)*r>.12&&t.yes(.8));if(l.length<9)return;let d=l.reduce((c,m)=>this.fame[m]*.5+this.conv[m]+this.trait[m*V+2]>this.fame[c]*.5+this.conv[c]+this.trait[c*V+2]?m:c,l[0]);this._over=[n,r>0?1:0];let w=this._found(d,this.ward[this.dist[d]],t,o,e.id);this._over=null;for(let c of l)this.faith[c]!==w.id&&this._join(c,w.id,G(this.conv[c]+.15));e.split=w.split=o,w.over=[n,r>0?1:0];let g=0;for(let c of l){let m=this.at.get(this.mate[c]);m!==void 0&&this.faith[m]===e.id&&(g++,this.stir(c,T.anger,.2),this.stir(m,T.grief,.2))}this.note("schism",3+Pt(2,l.length/150),{d:w.d,f:w.id,from:e.id,over:n,side:r>0?1:0,m:l.length,kin:g,why:a,n:[this.name(d)],p:[this.uid[d]]})}var Fn={};go(Fn,{HOLDS:()=>Sn,TH:()=>Mn,_era:()=>Kw,_finish:()=>jw,_house:()=>zw,_invent:()=>Uw,_levels:()=>xw,_missed:()=>Yw,_plot:()=>Vw,_propose:()=>Hw,_spread:()=>Nw,_title:()=>Ww,brisk:()=>Gw,wit:()=>Pw});var{max:Mt,min:ao,floor:ct,sqrt:Ba}=Math,Mn=Object.keys(uo),Lw=He.map((e,t)=>t),Rw=Object.fromEntries(Mn.map(e=>[e,Object.keys(uo[e]).map(t=>R[t])]));function Uw(e,t,o,a){if(this.you?.told&&this._idle(e))return-.02;let i=t.d,n=this.trait[e*V],s=f=>Mt(.02,t.need[f]+t.push[f]-.35)*(f===R.speak||f===R.dream?.8:1),h=this.ideas.filter(f=>!f.dead&&f.ad[i]>.06),r=h.length>2&&o.yes(.3+ao(.45,this.K*.07))?o.weigh(h,f=>f.ad[i]*(.4+s(f.p[0])+s(f.p[1]))*(a-f.y<12?1.6:1)):null,l=this.sparks.filter(f=>a-f.y<1.2),d=l.length&&o.yes(.45)?o.pick(l):null,w=r?r.thing:d?.t&&o.yes(.5)?d.t:o.pick(Mn),g=r?r.p:Rw[w],c=o.pick(g),m=d?Object.keys(d.p).map(f=>R[f]).filter(f=>f!==c):[],u=m.length?o.pick(m):o.weigh(Lw.filter(f=>f!==c),f=>s(f)*s(f)+(this.lv[f]>2?.03:.01)),b=w+":"+ao(c,u)+","+Mt(c,u),I=this.ideas.find(f=>f.key===b);if(I){I.dead=0,I.ad||=new Array(ze).fill(0);let f=ct(I.lev);return I.lev=ao(9,I.lev+.3+.03*this.K),I.ad[i]=Mt(I.ad[i],.12),this.fame[e]+=.3,this.K+=.0035*this.brisk(),ct(I.lev)>f&&(this.fame[e]+=.3,this.note("better",1+I.lev*.25,{d:i,p:[this.uid[e]],n:[this.name(e)],id:I.id,lev:ct(I.lev)})),.5}if(o.r()>.42+.05*this.K+.25*this.trait[e*V+4])return o.yes(.12)&&this.note("flop",1.25,{d:i,p:[this.uid[e]],n:[this.name(e)],thing:w,pw:[c,u],v:o.int(8)}),-.12;let A=this.count.idea++,p={id:A,key:b,thing:w,p:[c,u],say:o.int(2),lev:1+.16*this.K,y:+a.toFixed(2),d:i,by:this.uid[e],who:this.name(e),from:r?r.id:-1,sp:d?.id,luck:+(.03*o.bell()).toFixed(3),ad:new Array(ze).fill(0),peak:0,dead:0,name:""};p.name=this.word(o.yes(.5)?w+" "+He[u]:He[u]+" "+(r?r.key.split(":")[0]+ct(A):w));for(let f=0;p.name.length<5&&f<3;f++)p.name+=this.tongue.beat(o);return p.ad[i]=.07,this.ideas.push(p),this.fame[e]+=.7,this.K+=.0125*this.brisk(),this.recall(e,"made",3,p.id),this.stir(e,T.pride,.6),this.stir(e,T.joy,.4),this.note("idea",1.7+ao(1.6,s(u)*1.4)+(this.first("pw"+c+","+u)&&A<60?.2:0),{d:i,p:[this.uid[e]],n:[p.who],id:A,sp:d?.id}),this.on&&this._on("idea",p,e),.9}function xw(){let e=this.lv.slice(),t=new Float64Array(vt),o=this.crowd=new Array(vt).fill(0),a=this.folk.map(n=>n.length),i=Mt(1,a.reduce((n,s)=>n+s,0));for(let n of this.ideas){if(n.dead||!n.ad)continue;let s=0;for(let h=0;h<ze;h++)s+=n.ad[h]*a[h];if(s/=i,n.now=s,s>n.peak&&(n.peak=s),s>.45&&!n.wide){n.wide=+this.y.toFixed(1),this.note("spread",1.6+n.lev*.12,{d:n.d,id:n.id,for:ct(this.y-n.y)});let h=this.at.get(n.by);h!==void 0&&(this.fame[h]+=1.2,this.stir(h,T.pride,.8))}n.peak>.12&&s<.02&&this.y-n.y>6&&(n.dead=+this.y.toFixed(1),n.wide&&this.note("forgotten",1.4,{id:n.id,d:n.d})),n.peak<.03&&this.y-n.y>9&&(n.dead=+this.y.toFixed(1));for(let h of n.p)t[h]+=s*n.lev,o[h]+=s}for(let n=0;n<vt;n++)this.lv[n]=.7*e[n]+.3*1.05*Gt(1+t[n])*(this.mind&&!this.mind.off?1.25:1)}function Nw(e,t){let o=e.d,a=[o%12+(o<12?12:0),(o+1)%12+(o<12?0:12),(o+11)%12+(o<12?0:12)],i=.03+.03*this.lv[R.speak]+.02*this.lv[R.bind];for(let n of this.ideas){if(n.dead)continue;let s=n.ad[o];if(s<.02){for(let d of a)if(n.ad[d]>.2&&this.ward[d].open&&t.r()<i*n.ad[d]){s=.04;break}if(s<.02){n.ad[o]=0;continue}}let h=e.need[n.p[0]]+e.need[n.p[1]]+.6*(e.push[n.p[0]]+e.push[n.p[1]]),r=this.y-n.y,l=.22*(h-.72)+.08*(n.lev-1-.14*this.K)+(r<8?.07:r>40?-.03:0)+(n.sp!==void 0&&r<8?.03:0)-.028*(this.crowd[n.p[0]]+this.crowd[n.p[1]])/(1+.28*this.K)-.05*Mt(0,s-.8)+n.luck;n.ad[o]=G(s+s*(1.02-s)*l+(t.r()-.5)*.012)}}var Ow=[0,34,96,250,640,1650],Jw={temple:1,memorial:1,tower:1,school:1,stage:1,market:1,gate:1,bridge:1,stair:1,garden:1,machine:1,mill:1,port:1,beacon:1,mind:1,shrine:1};function Kw(){let e=this.lv;return G(ct((e[R.turn]+e[R.count]+e[R.shelter]+e[R.copy]+e[R.bind]+this.K*1.5)/6*.95+(this.mind?1.5:0)),0,9)}function Hw(e,t,o){let a=this.folk[e.d],i=a.length;if(i<14)return;let n=e.d>=12,s=[],h=(C,E,F,B={})=>{E>0&&s.push({kind:C,s:E,why:F,...B})},r=(C,E=25)=>this.works.some(F=>F.d===e.d&&F.kind===C&&!F.gone&&o-F.y0<E),l=C=>this.works.some(E=>E.d===e.d&&E.kind===C&&!E.gone),d=-1,w=0;for(let C of this.faiths)!C.dead&&C.at[e.d]>w&&(w=C.at[e.d],d=C.id);let g=w/i;if(d>=0&&g>.16){let C=this.works.some(E=>E.d===e.d&&E.faith===d&&!E.gone);h(g>.34?"temple":"shrine",(C?.25:1.5)*g*(.5+e.avg[X+gt.meaning])*1.8,"faith",{faith:d})}let c=this._missed(e.d,o);c&&!r("memorial",9)&&h("memorial",.25+.22*c.fame+e.avg[T.grief]*1.2,"dead",{n:c.n,u:c.u}),e.mourn&&o-e.mourn.y<2&&!r("memorial",6)&&h("memorial",1.6,e.mourn.why,{x:e.mourn.x,n:e.mourn.n}),r("tower",40)||h("tower",e.need[R.see]*.8+e.avg[T.wonder]*.5,"see"),r("school",60)||h("school",.25+1.7*(e.young||0)+this.K*.05,"young"),r("stage",45)||h("stage",.35*e.avg[T.joy]+e.need[R.ring]*.4+e.need[R.dream]*.4,"joy"),r("market",50)||h("market",.3+e.need[R.copy]*.4+e.need[R.carry]*.3,"trade"),r("garden",24)||h("garden",e.need[R.grow]*.7+e.avg[T.love]*.4,"green"),r("mill",40)||h("mill",(1-e.bread)*.9+e.need[R.turn]*.35,"bread"),n&&!r("gate",70)&&h("gate",.3+e.avg[T.pride]*.8,"pride"),n&&!r("stair",60)&&h("stair",.5+e.need[R.fly]*.4,"home"),r("bridge",45)||h("bridge",e.need[R.bind]*.5+(e.made?1.2:0),e.made?"peace":"near",{e:e.made?.e});let m=this.ideas.filter(C=>!C.dead&&C.ad[e.d]>.35&&!C.big).sort((C,E)=>E.lev*E.ad[e.d]-C.lev*C.ad[e.d]||C.id-E.id)[0];if(m&&!r("machine",12)&&h("machine",.25+m.lev*.17,"idea",{idea:m.id}),this.lv[R.fly]>1.9&&!r("port",50)&&h("port",(this.port?.5:1.3)+Mt(0,this.lv[R.fly]-3)*.6+e.need[R.fly],"far"),this.lv[R.shine]>2.4&&!r("beacon",60)&&h("beacon",this.lv[R.see]*.12+e.avg[T.wonder]+(g>.2&&this.faiths[d].cause==="eye"?.8:0),"seen"),!this.mind&&!this.works.some(C=>C.kind==="mind"&&!C.gone)&&this.wit()>3.5&&h("mind",(this.wit()-3.2)*1.6+this.K*.04,"ask"),!s.length)return;for(let C of s){let E=0;for(let F of this.works)F.kind===C.kind&&!F.gone&&o-F.y0<18&&C.kind!=="temple"&&C.kind!=="shrine"&&C.kind!=="machine"&&C.kind!=="memorial"&&E++;C.s/=1+(C.kind==="port"||C.kind==="beacon"?2.5:.55)*E}let u=t.weigh(s,C=>C.s*C.s*(Jw[C.kind]||1));if(t.r()>.12+.5*u.s)return;let b=a.reduce((C,E)=>this.uid[E]<0?C:this.fame[E]+this.trait[E*V+2]+this.feel[E*X+T.wonder]*.5+($(this.uid[E],ct(o))&255)/200>C[1]?[E,this.fame[E]+this.trait[E*V+2]+this.feel[E*X+T.wonder]*.5+($(this.uid[E],ct(o))&255)/200]:C,[a[0],-1])[0];if(this.uid[b]<0)return;let I=G(ct(1+u.s*.9+Gt(Mt(8,i))*.28-1.6+t.r()*1.3+this._era()*.12),1,5),A=u.kind==="mind"?5:u.kind==="shrine"?ao(2,I):I,p=G(.22+.35*e.trust+.22*u.s-.06*A+.1*t.bell()),f=e.rule||{r:1,m:0};if(p<.5){e.trust=G(e.trust-.015),this.note("voted",.9+A*.12,{d:e.d,p:[this.uid[b]],n:[this.name(b)],kind:u.kind,yes:+p.toFixed(2),rule:[f.r,f.m],size:A});return}let v=this.count.work++,y=e.taste.map((C,E)=>G(C*.72+.28*t.r()+(E===1?(A-3)*.05:0))),k={id:v,kind:u.kind,d:e.d,y0:+o.toFixed(2),y1:0,gone:0,cost:Ow[A]*(u.kind==="mind"?2:1),done:0,seed:$(this.seed,58,v,e.d)>>>0,size:A,era:this._era(),taste:Array.from(y,C=>+C.toFixed(2)),cols:t.yes(.7)?e.cols:this._colours(t),by:this.uid[b],who:this.name(b),why:u.why,faith:u.faith??(g>.4?d:void 0),idea:u.idea,x:u.x,e:u.e,dn:u.n,du:u.u,yes:+p.toFixed(2),hands:[],plot:-1,name:"",slow:0};if(u.kind==="mind"&&(k.p=[R.remember,R.dream],k.thing="clock"),v>=0&&u.idea!==void 0){let C=this.idea(u.idea);C.big=1,k.thing=C.thing,k.p=C.p}k.name=this._title(k,e,t),k.plot=this._plot(k,e),e.made=null,e.mourn&&u.why===e.mourn.why&&(e.mourn=null),this.works.push(k),e.work=v,e.toiled=ct(o*12),this.note("begun",1.2+A*.35,{d:e.d,p:[this.uid[b]],n:[k.who],o:v,yes:k.yes,rule:[f.r,f.m]})}function Yw(e,t){let o=null;for(let[a,i]of this.gone)i.at===e&&t-i.d<5&&i.fame>1.8&&!i.stone&&(!o||i.fame>o.fame)&&(o={...i,u:a});return o}function Gw(){return 3.1/(1+.12*this.K)}function Pw(){let e=1;for(let t of[R.remember,R.count,R.choose,R.speak,R.dream])e*=Mt(.05,this.lv[t]);return Ba(Ba(e))/Ba(Ba(Mt(.05,(this.lv[R.remember]+this.lv[R.count]+this.lv[R.choose]+this.lv[R.speak]+this.lv[R.dream])/5)))}function Ww(e,t,o){let a=ue(this.word(e.kind==="machine"?this.idea(e.idea).thing+" "+He[this.idea(e.idea).p[1]]:o.pick([e.kind,e.kind+" "+o.pick(He),"house "+o.pick(["sky","hour","all","light","far","bread","first","quiet"])]))),i=s=>this.works.some(h=>!h.gone&&h.name===s)||this.ward.some(h=>h.name===s);if(!i(a))return a;for(let s=0;s<6;s++){let h=ue(this.word(e.kind+" "+o.pick(He)));if(!i(h))return h}let n=o.pick(["Little ","New ","Upper ","The Other ","Young ","Far "])+a;return i(n)?a+" "+["Two","Three","Four","Five","Six","Seven"][o.int(6)]:n}function Vw(e,t){let o=t.d%12,a=new Set;for(let s of this.works)s.d%12===o&&!s.gone&&s!==e&&a.add(s.plot);for(let s=0;s<26;s++)if(!a.has(s))return s;let i=this.works.filter(s=>s.d%12===o&&!s.gone&&s.y1&&s!==e&&s.kind!=="mind").sort((s,h)=>(s.like||0)-(h.like||0)||s.id-h.id),n=i[0];return n?(n.gone=+this.y.toFixed(2),this.note("razed",1.6+n.size*.2,{d:t.d,o:n.id,for:e.id,age:ct(this.y-n.y1)}),n.plot):25}function jw(e,t,o){let a=this.ward[e.d],i=o-e.y0;e.y1=+o.toFixed(2),a.work=-1,e.n=e.hands.length,e.hands=e.hands.map(l=>this.at.get(l)).filter(l=>l!==void 0).sort((l,d)=>this.fame[d]-this.fame[l]||l-d).slice(0,8).map(l=>this.uid[l]);let n=0,s=0;for(let l of this.folk[e.d]){if(this.uid[l]<0)continue;this.stir(l,T.pride,.3),this.stir(l,T.joy,.3);let d=0;for(let w=0;w<6;w++)d+=Math.abs(this.trait[l*V+w]-e.taste[w]);n+=.53+(1.78-d)*.8,s++}e.like=+G(n/Mt(1,s)+.1*t.bell()).toFixed(2);let h=this.at.get(e.by);h!==void 0&&(this.fame[h]+=.5+e.size*.4,this.recall(h,"built",3,e.id));for(let l=0;l<8;l++)a.taste[l]=G(a.taste[l]+(e.taste[l]-a.taste[l])*(e.like>.5?.35:-.15));a.trust=G(a.trust+.06),this.note("built",1.8+e.size*.65+(this.first("b"+e.kind)?1:0),{d:e.d,o:e.id,for:+i.toFixed(1),m:e.n,p:[e.by],n:[e.who],like:e.like}),this.on&&this._on("built",e);let r=e.kind;if(r==="temple"||r==="shrine"){let l=this.faiths[e.faith];if(l&&!l.dead){l.holy=e.id;for(let d of this.folk[e.d])this.uid[d]>=0&&this.faith[d]===l.id&&(this.conv[d]=ao(1,this.conv[d]+.2))}}else if(r==="memorial"){for(let l of this.folk[e.d])this.uid[l]>=0&&(this.feel[l*X+T.grief]*=.5);if(e.du!==void 0){let l=this.gone.get(e.du);l&&(l.stone=e.id)}}else if(r==="school")this.K+=.03*e.size*this.brisk();else if(r==="market"||r==="mill"||r==="garden")a.store=(a.store||0)+.02*e.size;else if(r==="machine"){let l=this.idea(e.idea);l.lev=ao(9,l.lev+.8),l.ad[e.d]=.95}else r==="port"?this.port=this.port||{y:o,w:e.id}:r==="mind"?this._wake(e,t,o):(r==="bridge"||r==="stair"||r==="gate")&&(a.trust=G(a.trust+.05*e.size))}var Sn=[0,5,9,16,26,44];function zw(e,t,o){let a=this.folk[e.d].length;if(e.room>a*1.18+4&&e.homes)return;let i=this._era(),n=e.homes>44,s=6+1.2*i;e.hut=(e.hut||0)+.8+(e.built||0)*.8*(1+.25*this.lv[R.turn]+.2*this.lv[R.shelter]);let h=0;for(;e.hut>s&&h<6;){e.hut-=s;let r=this.count.home++;t.key(104,r);let l=G(1+ct(t.r()*1.5+(e.homes>14?.5:0)+(e.homes>30?.7:0)+i*.12),1,5),d=e.homes;if(n){let w=this.homes.filter(g=>g.d===e.d&&!g.gone).sort((g,c)=>g.size-c.size||g.id-c.id)[0];if(w.size>4)break;w.gone=+o.toFixed(2),l=ao(5,w.size+1+t.int(2)),d=w.plot,e.room-=Sn[w.size]}else e.homes++;this.homes.push({id:r,d:e.d,y:+o.toFixed(2),gone:0,plot:d,size:l,era:i,seed:$(this.seed,104,r)>>>0,taste:Array.from(e.taste,w=>+G(w*.7+.3*t.r()).toFixed(2)),cols:t.yes(.45)?e.cols:this._colours(t),fam:""}),e.room+=Sn[l],h++}}var On={};go(On,{_close:()=>yg,_era_:()=>mg,_far:()=>bg,_forget:()=>gg,_habits:()=>wg,_hear:()=>Ig,_month:()=>tg,_oldestFirst:()=>lg,_push:()=>og,_ships:()=>pg,_strain:()=>ng,_think2:()=>ug,_trade:()=>dg,_turn:()=>Ag,_turnover:()=>ig,_wake:()=>cg,_warm:()=>ag,_year:()=>rg,wardName:()=>eg});var Xo=[["hang","All the houses hang from the underside. They say the view is better, and that we are the ones upside down."],["back","They walk backwards, out of politeness towards where they have been."],["still","Nobody moves while they are being looked at. One only ever sees the last step."],["tall","They build upwards only. The whole world is one street, standing on end."],["flat","No house is allowed to be higher than its shyest neighbour."],["candle","They have never lit a lamp. There is one candle, and it goes round."],["blue",'Everything is blue. There is a word for it, and the word is "yes".'],["white","They have not painted anything yet. They would like to be sure first."],["pairs","Every house stands there twice. In the second one everything is the same, only nobody is at home."],["ring","They live in a circle, so that nobody has to live at the end."],["rain","It has been raining since they arrived. They think that is what outside is."],["snow","It snows upwards. They sweep the ceiling."],["bubbles","Whatever is said here goes up as a bubble and is heard when it bursts. Conversations are arranged by height."],["lanterns","They let a lantern go for everybody who has left. So far nobody has gone. They like the lanterns."],["giant","There is one enormous house in the middle, and nobody will say who it is for."],["small","The houses are far too small. They were built for later."],["tilt","Everything leans the same way. They are listening to something."],["doors","They have only built the doors. The rest is agreed on."],["garden","The garden came first, and people were let in afterwards, one at a time, if they behaved."],["gold","Everything is gilded, and they are terribly embarrassed about it."],["umbrellas","Everybody carries an umbrella. It has never rained. They call this proof."],["song","They do not speak. They hum, and by now there are eleven hundred verses."],["kids","Only children live here. They grow up, of course, and then they are asked to leave."],["old","Nobody here is younger than seventy. They came for the quiet and are now the noise."],["one","One single person lives here and does everything. On Sundays they vote."],["empty","The lights are on, the tables are laid, and nobody has ever been seen."],["twins","Everybody has a twin. Nobody knows who was asked first."],["ladders","There are ladders everywhere, and all of them are in use."],["flags","Every household is a country. There are treaties about the hedge."],["statue","They have put up a statue of somebody looking down. It is you. The nose is not right."],["stairs","They have built a staircase that goes nowhere yet. It gets one step a year."],["mirror","Underneath there is the same town again. The two have never spoken, but they wave."],["cats","The cats decide. It has gone rather well."],["copy","They are building our watch again, from memory. It has fourteen hours, and there is a lake in it."],["pane","They worship a pane of light. At certain hours a finger appears on it."],["bells","There is a bell for everything. The one for silence is the loudest."],["sleep","They are asleep. They have been asleep for years, and they build in their sleep, very neatly."],["kites","Nothing here is fastened down. Every house is held by a string, and somebody holds the string."],["post","All of them are postmen. They write to one another so as not to lose the habit."],["shadow","The shadows were here first and have rented out the rest."],["mill","Everything turns. One gets out where one happens to be."],["quiet","It is forbidden to be right. Since then it has been very quiet, and quite nice."],["late","They live one hour behind on purpose, so as to know what is coming."],["glass","All the walls are glass. They have become extremely tidy, or very fond of curtains."],["boats","They live in boats. There is no water. They are ready."],["fair","It was only meant to be a fair for one weekend."],["library","Everybody is writing a book about everybody else. They all come out in the same week."],["bridge","There are only bridges. They live in the middle, where it belongs to nobody."],["bath","The whole town sits in warm water and is very good at law."],["hats","Rank goes by hats. The mayor can no longer get through any door, and rules from outside."],["chairs","There is a chair for everybody who might still come. They are dusted every day."],["numbers","They have given up names. Seven is very happy with Nineteen."],["bees","They keep bees, or the other way round. The honey is excellent."],["moon","They have made themselves a moon. It is on a rope and has to be fetched in when it is windy."],["quilt","The streets are sewn. When it gets cold the whole town is folded over once."],["trains","There is a train. It goes round the world in a minute and is always full."],["smoke","They tell the weather what to do, with chimneys. The weather has stopped answering back."],["clock","They have built a clock that shows how late it is somewhere else, and they feel sorry for it there."],["oven","The whole town is an oven. It smells of bread for a day's journey, and that is how it was found."],["wings","Everybody here has sewn themself wings. So far they are for warmth."],["treasure","Everybody knows where the treasure is. Nobody digs, because then what?"],["theatre","They are playing us. The whole town takes part. It is quite accurate, and one does not like to watch."],["wall","They built the wall first. Then they moved to the outside of it."],["well","There is a hole in the middle. They throw their worries in. Lately it has begun to throw some back."],["sky","They have painted a sky over themselves. It is better than the real one, except for one corner that ran out of blue."],["tower","They are building towards the nearest light. The other light is building towards them. They will miss."],["tea","Tea is at four. Nothing else is at any time."],["ink","They write everything on the houses. Moving means a great deal of reading."],["roots","The houses have taken root. In spring there are small ones."],["echo","Whatever is called here comes back a year later, slightly improved."],["orchestra","Each house is one note. When the wind is right the town is played."],["never","They say they have always been here, and that it was us who were founded."],["never","Nobody sent them. They have a key, and it fits us."],["never","They are waiting for a ship that will leave our desk in a hundred years. They have a picture of it."],["never","They know the Watchmaker. They ask how the knee is."],["never","There is a watch here, and it is going. Nobody has dared to look inside."],["never","They were expecting somebody. It was not us, but we were asked to sit down."],["never","They speak exactly as we do, only they say it before."]],_o=Xo.length-7;var{floor:Ce,sqrt:As,min:qw,max:Om,abs:Qa}=Math,Sa=5117511,ps=(e,t=0,o=1)=>e<t?t:e>o?o:e,Zw=e=>(e>>>0)/4294967296,ut=(e,t,o,a)=>Zw($(Sa+a,e,t,o)),Ln=e=>e*e*(3-2*e),bs=[["teacup","a teacup",900],["book","an open book",1200],["snowglobe","a snow globe",500],["hourglass","an hourglass",700],["lantern","a lantern",420],["boot","a boot",640],["shell","a snail shell",560],["bell","a bell",480],["umbrella","an umbrella, upside down",760],["bulb","a light bulb",320],["birdcage","a birdcage",540],["gramophone","a gramophone",980],["musicbox","a music box",620],["walnut","half a walnut",240],["violin","a violin",1100],["tophat","a top hat",520],["chessboard","a chessboard",1600],["matchbox","a matchbox",380],["key","a key",300],["bottle","a bottle",460],["typewriter","a typewriter",1400],["compass","a compass",680],["spoon","a spoon",260],["nest","a bird's nest",420],["egg","an egg, broken open",280],["suitcase","a suitcase",1300],["wateringcan","a watering can",600],["candle","a candle",340],["mask","a mask",440],["cake","a slice of cake",720],["globe","a globe",1500],["telescope","a telescope",660],["paperboat","a paper boat",480],["die","a die",540],["spinningtop","a spinning top",400],["accordion","an accordion",1e3],["telephone","a telephone",880],["pinecone","a pine cone",620],["pomegranate","a pomegranate",760],["yarn","a ball of wool",580],["mirror","a hand mirror",520],["drum","a drum",860],["padlock","a padlock",360],["camera","a camera",840],["balloon","a balloon",300],["chair","a chair",500],["halfwatch","half a watch",1800],["letter","a letter",640]];function Fo(e,t,o,a,i){e/=a,t/=a,o/=a;let n=Ce(e),s=Ce(t),h=Ce(o),r=Ln(e-n),l=Ln(t-s),d=Ln(o-h),w=0;for(let g=0;g<8;g++){let c=g&1,m=g>>1&1,u=g>>2;w+=ut(n+c,s+m,h+u,i)*(c?r:1-r)*(m?l:1-l)*(u?d:1-d)}return w}var Un=(e,t,o,a,i)=>1-Qa(2*Fo(e,t,o,a,i)-1),Lo=e=>As(e[0]*e[0]+e[1]*e[1]+e[2]*e[2]);function Fa(e,t,o){let a=e*e+t*t+o*o;if(a===0)return!1;if(a<9)return ut(e,t,o,3)<.62;let i=ut(e,t,o,3);if(i>.96)return!1;let n=Un(e,t,o,53,138),s=Un(e,t,o,337,128),h=ps((1.7*(.6*Fo(e,t,o,5,1)+.4*Fo(e,t,o,17,2))-.3)*(.12+1.52*n*n)*(.4+1.05*s*s),.012,.96);return i<h}var Xw=(e,t,o)=>e||t||o?[e+.62*(ut(e,t,o,4)-.5),t+.5*(ut(e,t,o,5)-.5),o+.62*(ut(e,t,o,6)-.5)]:[0,0,0],ta=(()=>{let e=[];for(let t=-1;t<=1;t++)for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++)Fa(t,o,a)&&e.push([t,o,a]);return e.sort((t,o)=>Lo(t)+.7*ut(...t,7)-Lo(o)-.7*ut(...o,7))})(),ks=4.5,ea=1e9,xn=new Map(ta.map((e,t)=>[e.join(),t]));function yo(e,t,o,a){if(!a.length)return ea;let i=Qa(e)<2&&Qa(t)<2&&Qa(o)<2?xn.get(e+","+t+","+o):void 0;if(i!==void 0){let h=a[i];return h?h.y+1+1.6*ut(e,t,o,8):ea}let n=As(e*e+t*t+o*o),s=40/n;return a[0].y+1.5+ks*n*(.47+.34*Fo(e,t,o,7,9)+.44*Fo(e*s,t*s,o*s,13,13)+.36*(1-Un(e,t,o,53,138)))+5*ut(e,t,o,10)}function _w(e,t,o,a){let i=yo(e,t,o,a);if(i>=ea)return null;let n=null,s=-1;for(let h=-1;h<=1;h++)for(let r=-1;r<=1;r++)for(let l=-1;l<=1;l++){if(!h&&!r&&!l)continue;let d=e+h,w=t+r,g=o+l;if(!d&&!w&&!g){if(xn.has(e+","+t+","+o))return[0,0,0];continue}if(!Fa(d,w,g))continue;let c=yo(d,w,g,a);c<i-1.5&&c>s&&(s=c,n=[d,w,g])}return n||(Lo([e,t,o])<2.6?[0,0,0]:null)}var Is=(e,t,o,a,i)=>Ce(ut(Ce(e/11),Ce(t/11),Ce(o/11),a)*i),ys=48,vs=(e,t)=>(e%t+t)%t,Ts=(e,t,o)=>vs(e+4*t+14*o+Is(e,t,o,11,ys)+29,ys);function Ma(e,t,o){if(o<0)return 0;let a=e/t-1;return Ce(e/(1+a*jo(-.075*o)))}var Rn=["#2B4FA8","#C9973A","#A8433A","#4E8A6B","#D9A9B4","#6E5AA8","#E9DFC8","#3E8FA3","#D9763E","#8FAE54","#51607E","#F0C75A","#7A4B3A","#B8C7DB","#C2577E","#2F6F63"],Da=new Map;function $w(e,t,o,a){let i=[Ce(e/3),Ce(t/3),Ce(o/3)].join(),n=Da.get(i);if(n)return n;n=new eo(new wt($(a|0,28769)));let s=Lo([e,t,o]);for(let[h,r]of[[48,s>24?5:0],[12,s>6?3:0],[3,s>1.5?2:0]]){let l=new wt($(Sa+20+h,Ce(e/h),Ce(t/h),Ce(o/h)));for(let d=0;d<r;d++){let w=l.int(4);w<2?n.c[l.int(n.c.length)]=l.pick("p t k b d g m n l r s f v h z sh ch w y th q x".split(" ")):w===2?n.v=l.shuffle(n.v):n.coda[l.int(n.coda.length)]=l.pick("n l r s m k t x th ng".split(" "))}}return Da.size>400&&Da.clear(),Da.set(i,n),n}function oa(e,t,o,a,i=20261225){if(!Fa(e,t,o))return null;let n=new wt($(Sa+30,e,t,o)),s=Ts(e,t,o),h=bs[s],r=yo(e,t,o,a),l=xn.get([e,t,o].join()),d=l!==void 0?a[l]:null,w=r<ea?_w(e,t,o,a):null,g=Lo([e,t,o]),c=$w(e,t,o,i),m=qw(1,.22+g*.035);n.key(1);let u=.82+.42*n.r(),b=Ce(h[2]*u*(.7+.6*n.r())),I=d?d.m:14+n.int(24),A=c.name(n.key(2)),p=c.name(n.key(3)),f=d&&!d.dream?d.name:c.place(n.key(4)),v=d?[...d.taste]:Array.from({length:8},(C,E)=>ps(.5+m*2.1*(Fo(e,t,o,4,40+E)-.5)+.3*(n.key(5,E).r()-.5)));n.key(6);let y=d?[...d.cols]:[0,1,2].map(C=>n.yes(.6)?Rn[Ce(ut(Ce(e/4),Ce(t/4),Ce(o/4),50+C)*Rn.length)]:n.pick(Rn)),k=w||r>=ea?vs(e+8*t+20*o+Is(e,t,o,12,_o)+5,_o):_o+n.key(7).int(Xo.length-_o);return n.key(8),{c:[e,t,o],id:e+","+t+","+o,seed:$(Sa+31,e,t,o)>>>0,k:s,kind:h[0],a:h[1],f:r,from:w,ship:d?l:-1,name:f,who:d&&!d.dream?d.lead:`${A} ${p}`,u:d?d.u:-1,m:I,cap:b,size:u,taste:v,cols:y,faith:d?d.f:-1,odd:k,fx:Xo[k][0],say:Xo[k][1],tilt:[.5*(n.r()-.5),n.r()*6.283185,.5*(n.r()-.5)],turn:.4+n.r(),at:Xw(e,t,o),d:g}}var Ft=6,$o=null;function Es(){if($o)return $o;$o=[];for(let e=-Ft;e<=Ft;e++)for(let t=-Ft;t<=Ft;t++)for(let o=-Ft;o<=Ft;o++)e*e+t*t+o*o<=Ft*Ft&&Fa(e,t,o)&&$o.push([e,t,o]);return $o}function Cs(e,t){let o=0,a=0;if(!t.length)return{n:o,p:a};for(let n of Es()){let s=yo(...n,t);s<=e&&(o++,a+=Ma(bs[Ts(...n)][2],28,e-s))}let i=t[0].y+4;for(let n of[0,1,2,3,4]){let s=.745+.065*n,h=Ft+.2,r=(e-i)/ks/s;if(r<=h)continue;let l=40,d=(r-h)/l;for(let w=0;w<l;w++){let g=h+(w+.5)*d,c=.2*(.44+.42/(1+g*g/(9025+40*g)))*12.566*g*g*d;o+=c,a+=c*Ma(700,28,(e-i)*(1-g/r))}}return{n:Ce(o),p:Ce(a)}}function Bs(e,t,o=Ft){return Es().filter(a=>Lo(a)<=o).map(a=>[yo(...a,t),a]).filter(a=>a[0]<=e).sort((a,i)=>a[0]-i[0]).map(a=>a[1])}var{max:La,min:at,floor:aa,sqrt:oy,abs:Nn,round:ay}=Math;function eg(e){return this.ward[e].name||["Strike","the Small Hours","Lume","the Date","Tea Harbour","the Flower Clock","Balance","Crumb","the Works","Curtain","Fast and Slow","the Eleventh Hour"][e%12]}function tg(e,t){let o=this.y,a=e.d,i=this.D.key(77,a,t),n=this.lv,s=e.avg,h=this.folk[a];for(let E=0;E<It*H;E++)e.share[E]=e.share[E]*.84+.03;e.sign*=.55,e.sign<.02&&(e.sign=0);let r=t%12,l=.5+.5*ot(6.283185307179586*(r+.5)/12);e.bad*=.5,i.r()<.16+.2*l?(e.bad=i.range(.3,1)*(a<12?.8:1),e.sky=l>.75?"snow":i.pick(["rain","rain","fog","wind","storm"]),e.bad>.88&&a>=12&&i.yes(.3)&&(this.note("storm",1.3,{d:a,sky:e.sky}),e.hut=(e.hut||0)-6)):e.bad<.15&&(e.sky="fair");let d=0,w=0,g=0,c=0,m=0;s.fill(0);for(let E of h){if(this.uid[E]<0)continue;d++;for(let B=0;B<X;B++)s[B]+=this.feel[E*X+B];for(let B=0;B<ce;B++)s[X+B]+=this.need[E*ce+B];w+=this.rich[E];let F=o-this.born[E];F>62&&g++,F<15&&c++,this.rich[E]<.2&&m++}let u=e.toil||0,b=e.ate||0,I=e.cry||0,A=e.built||0;if(e.toil=e.ate=e.cry=0,!d){e.built=0;return}for(let E=0;E<s.length;E++)s[E]/=d;w/=d,e.rich=w,e.old=g/d,e.young=c/d,e.poor=m/d,e.n=d,e.luck=(e.luck||0)*.94+.1*i.bell(),e.store=(e.store||0)*.995;let p=1-at(.7,n[R.shelter]*.1),f=(1.06+.1*n[R.grow]+.06*n[R.turn]+e.store)*(1-.35*e.bad*p)*(1+.45*G(e.luck,-1,.6)),v=e.bread;if(e.bread=G(e.bread+(u*.95*f-b*.92)/d*.8-.004),e.bread>.42&&(e.hungry=0),e.bread<.14){let E=null;for(let F of this.ward)F.open&&F.d!==a&&F.bread>.6&&(!E||F.bread*(.4+F.trust)>E.bread*(.4+E.trust))&&(E=F);E&&i.r()<E.trust*(.5+.1*n[R.carry])?(E.bread-=.22,e.bread+=.3,e.trust=G(e.trust+.08),o-(e.fed||-9)>6&&(e.fed=o,this.note("loaves",2,{d:E.d,e:a}),this._warm(E.d,a,.35))):!e.hungry&&o-(e.starved||-9)>7&&(e.hungry=1,e.starved=o,this.note("hunger",1.7,{d:a}),this.wave(a,T.anger,.25),this.wave(a,T.fear,.15))}if(e.rust>0)if(e.rust*=.8-.03*n[R.heal],e.rust<.03)e.rust=0,this.note("healed",1.4,{d:a,k:e.ail,for:+(o-e.ill).toFixed(1),lost:e.ail==="rust"?this.sum.died-e.lost:0}),e.ail==="rust"&&this.sum.died-e.lost>6&&(e.mourn={y:o,why:"rust"});else for(let E of this.ward)E.open&&E!==e&&!E.rust&&(E.d%12===a%12||Nn(E.d%12-a%12)===1)&&i.r()<.1*e.rust/(1+.4*n[R.heal])&&(E.rust=.3*i.range(.5,1),E.ail=e.ail,E.ill=o,E.lost=this.sum.died,this.note("rustto",1.2,{d:E.d,from:a,k:e.ail}));else i.r()<.0011*(1+e.bad)*(1+d/500)&&(e.ail=i.weigh(["rust","yawns","giggles","slow","lost","echo"],E=>({rust:1.1,yawns:.7,giggles:.7,slow:.6,lost:.6,echo:.5})[E]),e.rust=i.range(.25,.7),e.ill=o,e.lost=this.sum.died,this.note("rust",e.ail==="rust"?2.4:2,{d:a,k:e.ail}),this.wave(a,e.ail==="giggles"?T.joy:T.fear,e.ail==="rust"?.3:.15));if(e.rust)if(e.ail==="giggles")this.wave(a,T.joy,.15*e.rust);else if(e.ail==="yawns"||e.ail==="slow")for(let E of h)this.uid[E]>=0&&(this.need[E*ce]=at(1,this.need[E*ce]+.2*e.rust));else e.ail==="lost"?e.push[R.remember]=at(1.2,e.push[R.remember]+.1):e.ail==="echo"&&(e.push[R.speak]=at(1.2,e.push[R.speak]+.1));e.trust+=.05*(G(.34+.55*s[T.joy]+.3*s[T.love]-1.5*s[T.anger]-.6*s[T.fear]-.5*La(0,.4-e.bread)-.8*I/d)-e.trust),e.mood=G(.5+.8*s[T.joy]+.3*s[T.love]-.9*s[T.grief]-.6*s[T.fear]-.6*s[T.anger]);let y=e.need,k=(E,F)=>{y[E]+=.25*(G(F-.045*n[E])-y[E]),e.push[E]*=.93},C=X;if(k(R.shine,.3+.35*l+.6*s[T.fear]),k(R.ring,.3+.45*(.6-s[T.joy])),k(R.turn,.25+1.1*u/d+.3*e.poor),k(R.carry,.25+.4*d/350+(a<12?0:.15)),k(R.remember,.2+1.3*s[T.grief]+.5*e.old),k(R.count,.15+.35*d/400+.045*this.K),k(R.grow,.2+.9*(1-e.bread)),k(R.fly,.15+.4*at(1,this.wait/60)+.5*s[C+3]),k(R.heal,.2+2*e.rust+.5*s[T.grief]+.3*e.old),k(R.copy,.25+.5*e.poor+.03*this.K),k(R.see,.2+.7*s[T.wonder]+.5*s[T.fear]+.5*e.sign),k(R.choose,.2+1.3*s[T.anger]+.45*(1-e.trust)+.02*this.K),k(R.speak,.25+.7*s[T.lonely]+.3*s[C+2]),k(R.dream,.15+.7*s[C+3]+.4*s[T.wonder]),k(R.shelter,.2+.8*e.bad),k(R.bind,.2+.9*s[T.lonely]+.5*(1-e.trust)),this._spread(e,i),I/d>.055?(e.rage=(e.rage||0)+1,e.rage===2&&this.note("march",2.2,{d:a,m:I,why:e.bread<.35?"bread":e.poor>.5?"work":e.trust<.4?"rule":this.wait>40?"seconds":"all"}),e.rage>=4&&(e.rage=0,this._turnover(e,i,o))):e.rage>0&&(e.rage-=.5),e.work>=0){let E=this.work(e.work);o-E.y0>5+E.size*6&&E.done<E.cost*.75?(E.gone=+o.toFixed(2),E.left=+(E.done/E.cost).toFixed(2),e.work=-1,e.trust=G(e.trust-.05),this.note("abandoned",1.8+E.size*.25,{d:a,o:E.id,left:E.left})):A&&i.r()<.012?(E.done*=.88,E.slow++,this.note("mishap",1.1+E.size*.12,{d:a,o:E.id,v:i.int(8)})):o-E.y0>1&&i.r()<.05&&this._push(e,8,.4)}else i.r()<.5&&this._propose(e,i,o);a>=12&&this._house(e,i,o),e.built=0,this.sure=0,i.r()<.012&&this._strain(e,i,o)}function og(e,t,o){for(let a=0;a<It;a++)e.share[a*H+t]+=e.n*.02*o*(a>1&&a<6?1:.3)}function ag(e,t,o){for(let a of this.quarrels)!a.end&&(a.a===e&&a.b===t||a.a===t&&a.b===e)&&(a.heat-=o)}function ng(e,t,o){let a=this.ward.filter(w=>w.open&&w.d!==e.d&&w.n>20);if(!a.length||e.n<20)return;let i=a.filter(w=>w.d%12===e.d%12||Nn(w.d%12-e.d%12)%10===1),n=t.pick(i.length&&t.yes(.75)?i:a);if(this.quarrels.find(w=>!w.end&&(w.a===e.d&&w.b===n.d||w.a===n.d&&w.b===e.d))||this.quarrels.filter(w=>!w.end).length>4)return;let h=this.ideas.filter(w=>!w.dead&&w.ad[e.d]>.3&&w.ad[n.d]>.3&&(w.d===e.d||w.d===n.d))[0],r=this.faiths.find(w=>!w.dead&&w.at[e.d]/e.n>.3&&w.at[n.d]/n.n<.08),l=t.weigh(["bread","idea","faith","noise","word","line","nothing"],w=>({bread:Nn(e.bread-n.bread)*2,idea:h?.8:0,faith:r?1.2:0,noise:.25,word:.3+this.tongue.worn.length*.05,line:e.d>=12&&n.d>=12?.6:.1,nothing:.35})[w]);if(t.r()<(e.trust+n.trust)*.42)return;let d={a:e.d,b:n.d,y:+o.toFixed(1),end:0,why:l,id:h?.id,f:r?.id,heat:.6+t.r()*.8,v:t.int(6)};this.quarrels.push(d),this.wave(e.d,T.anger,.12),this.wave(n.d,T.anger,.12),this.note("quarrel",2.1,{d:e.d,e:n.d,why:l,id:d.id,f:d.f,v:d.v})}function ig(e,t,o){let a=[0,0,0,0,0],i=this.folk[e.d];for(let r of i)for(let l=0;l<_;l++)a[l]+=this.view[r*_+l]/i.length;let n=e.rule?e.rule.r:0,s=t.weigh(fo.map((r,l)=>l),r=>r===n?0:[1.2-a[1],.6+a[2]*1.6,.5+a[4]*.6,e.avg[T.anger]*2,1.4*(1-e.bread),.8,.3+a[1]*.8,.6,.25+(1-a[2])*.6,.25,.3*(1-a[2]),.6+a[2]*.4,this.lv[R.choose]>3.2?1.6:0][r]),h=t.int(qo.length);e.rule={r:s,m:h,y:+o.toFixed(1)},e.trust=G(e.trust+.25);for(let r of i)this.uid[r]>=0&&(this.feel[r*X+T.anger]*=.4);this.note("rule",2.8,{d:e.d,rule:[s,h],old:n})}var sg=[["lamp",e=>e[R.shine]>1.7,4],["names",e=>e[R.remember]>1.7,4],["law",e=>e[R.choose]>1.7,4],["score",e=>e[R.ring]>1.9,4],["far",e=>e[R.carry]>2.7,4],["garden",e=>e[R.grow]>2.4,4],["print",e=>at(e[R.copy],e[R.speak])>1.7,5],["engine",e=>e[R.turn]>2.6,4.5],["physic",e=>e[R.heal]>2.7,5],["line",e=>at(e[R.bind],e[R.speak])>2.5,5.5],["lens",e=>e[R.see]>2.8&&e[R.count]>1.6,7.5],["wings",e=>e[R.fly]>2.4,6],["sums",e=>at(e[R.count],e[R.choose])>2.9,5],["plenty",e=>e[R.grow]>3.6,5],["dream",e=>e[R.dream]>3.9,5.5],["window",e=>e[R.see]>4.5&&e[R.remember]>2.6,9],["ship",e=>e[R.fly]>3&&e[R.carry]>2&&e[R.shelter]>.7,8]];function rg(e){let t=this.y,o=this.D.key(89,e),a=this.lv,i=0,n=-1,s=0,h=0,r=0,l=0,d=0,w=0,g=0,c=0,m=0,u=0,b=new Map;for(let A=0;A<this.cap;A++){if(this.uid[A]<0)continue;h++,this.dist[A]>=12&&r++;let p=t-this.born[A];this.born[A]<0&&i++,p<15&&l++,p>s&&(s=p,n=A),this.fame[A]*=.955,d+=this.feel[A*X],w+=this.feel[A*X+1],u+=this.feel[A*X+2],g+=this.feel[A*X+3],c+=this.feel[A*X+4],m+=this.feel[A*X+5],p<8&&b.set(this.given[A],(b.get(this.given[A])||0)+1),!this.trade[A]&&p>15&&(this.trade[A]=this._trade(A,o.key(125,this.uid[A])))}o.key(90,e),this._levels(),this.K=at(14,this.K+this.brisk()*(.008+.003*(a[R.remember]+a[R.copy]+a[R.speak]))*(1-this.K/15)+(this.mind&&!this.mind.off?.1:0)),this.popular=[...b].filter(A=>A[1]>2).sort((A,p)=>p[1]-A[1]||(A[0]<p[0]?-1:1)).slice(0,6).map(A=>A[0]),this._believe(e),this.hist.push([e+1,h,r,this.sum.born,this.sum.died,this.sum.wed,l,+(d/h).toFixed(3),+(w/h).toFixed(3),+(u/h).toFixed(3),+(g/h).toFixed(3),+(c/h).toFixed(3),+(m/h).toFixed(3),+this.K.toFixed(2),this.ideas.reduce((A,p)=>A+(p.dead?0:1),0),this.works.reduce((A,p)=>A+(p.y1&&!p.gone?1:0),0),this.homes.reduce((A,p)=>A+(p.gone?0:1),0),+this.wit().toFixed(2)]);for(let[A,p,f]of sg)if(this.firsts[A]===void 0&&p(a)&&this.first(A)){this.note("leap",f,{k:A}),A==="lens"?this._sign("keeper",-1,.95,9):A==="window"?this._sign("eye",-1,1,9):this.wave(-1,T.wonder,.3);break}if(t>40){for(let[A,p]of[["few",100],["ten",10],["one",1],["none",0]])if(i<=p&&this.first("last"+A)){this.note("lasts",{few:3,ten:4,one:6.5,none:8}[A],{k:A,n:A==="one"?[this.name(this._oldestFirst())]:void 0});break}}s>100&&s>(this.firsts.age||100)+3&&(this.firsts.age=s,this.note("oldest",1.8,{d:this.dist[n],p:[this.uid[n]],n:[this.name(n)],age:aa(s)}),this.fame[n]+=1);for(let A of[6e3,5e3,4e3])if(h>=A){this.first("pop"+A)&&this.note("pop",3,{m:A});break}for(let A of[2e3,1e3,500,250,100,20])if(r>=A){this.first("out"+A)&&this.note("outside",2+hg(A),{m:A});break}if(e%9===8&&t>14){let A=this.tongue.wear(o,t);A&&this.note("sound",2,{why:A.why,ex:A.ex,m:A.n})}this._habits(e,o);for(let A of this.quarrels)if(!A.end&&(A.heat-=.08+.12*o.r(),A.heat<=0||t-A.y>25)){A.end=+t.toFixed(1);let p=this.ward[A.a];p.made={e:A.b},this.ward[A.b].trust=G(this.ward[A.b].trust+.1),p.trust=G(p.trust+.1),this.note("peace",2.2,{d:A.a,e:A.b,why:A.why,for:aa(t-A.y),v:o.int(6)})}if(this.wait*=.7,this.mind&&this._think2(e,o),this._turn(e,o),this.first("y"+e)&&this.firsts.ship!==void 0&&this.port&&this._ships(e,o),this.ships.length&&this._far(e),delete this.firsts["y"+e],this._forget(t),o.key(92,e),o.yes(.55)){let A=o.weigh(["eye","cat","keeper","arrow","lume","still","hand","word","thirteen","spring","nobody"],p=>({eye:1.6,cat:1.8,keeper:1.4,arrow:.9,lume:.8,still:.5,hand:.9,word:.35,thirteen:.5,spring:.7,nobody:.5})[p]);this._sign(A,o.yes(.35)?-1:o.pick(this.ward.filter(p=>p.open)).d,o.range(.25,.8),o.int(8))}}var hg=e=>(e<100?1:e<1e3?2:3)*.8;function lg(){for(let e=0;e<this.cap;e++)if(this.uid[e]>=0&&this.born[e]<0)return e;return 0}function dg(e,t){let o=t.r(),a=this.at.get(this.pa[e])??this.at.get(this.ma[e]);if(o<.34&&a!==void 0&&this.trade[a])return this.trade[a];let i=this.ideas.filter(s=>!s.dead&&s.now>.25);if(o<.62&&i.length){let s=t.pick(i);return t.pick(["maker of","tuner of","mender of","seller of","apologist for","inspector of","one of the last to understand"])+" "+s.name}if(o<.74&&this.faith[e]>=0)return t.pick(["bell-puller of","treasurer of","sweeper to","reader for","sceptic, paid by"])+" "+this.faiths[this.faith[e]].name;let n=this.works.filter(s=>s.y1&&!s.gone&&s.d===this.dist[e]);return o<.84&&n.length?t.pick(["keeper of","guide to","night watch at","window cleaner to"])+" the "+t.pick(n).name:to[t.int(to.length)][2]||"between trades"}function wg(e,t){let o=new Float64Array(It*H),a=new Float64Array(It);for(let i of this.ward)if(i.open&&i.n>25)for(let n=0;n<It;n++){let s=0;for(let h=0;h<H;h++)s+=i.share[n*H+h];for(let h=0;h<H;h++)o[n*H+h]+=i.share[n*H+h]/s;a[n]++}for(let i of this.ward)if(!(!i.open||!(i.n>25)))for(let n=0;n<It;n++){let s=0;for(let h=0;h<H;h++)s+=i.share[n*H+h];for(let h=0;h<H;h++){if(h===0||h===2)continue;let r=n*H+h,l=i.share[r]/s,d=(o[r]-l)/La(1,a[n]-1),w=l>.13&&l>1.4*d+.025;i.run[r]=w?at(40,i.run[r]+1):La(0,i.run[r]-1);let g=this.customs.find(c=>!c.end&&c.d===i.d&&c.b===n&&c.a===h);i.run[r]>=3&&!g&&!this.customs.some(c=>c.d===i.d&&c.a===h&&e-c.y<16)?(g={id:this.customs.length,d:i.d,b:n,a:h,y:e-2,end:0,name:ue(this.word(["night","dawn","bread","work","noon","long","dusk","late"][n]+" "+["rest","work","eat","talk","walk","look","pray","tinker","build","teach","dance","shout"][h]))},this.customs.push(g),this.note("custom",2.1,{d:i.d,c:g.id,x:+l.toFixed(2),o:+d.toFixed(2)})):g&&i.run[r]===0&&(g.end=e,this.note("lapsed",1.2,{d:i.d,c:g.id,for:e-g.y})),g&&!g.end&&(i.share[r]+=i.n*.1)}}}function gg(e){for(let[o,a]of this.gone){if(e-a.d<30)break;if(a.fame>2.2||a.stone)continue;let i=!1;for(let n of a.kin||[])this.at.has(n)&&(i=!0);!i&&e-a.d>60&&this.gone.delete(o)}let t=e-50;this.log.length>9e3&&(this.log=this.log.filter(o=>o.w>=1.5||o.y>t))}function cg(e,t,o){this.mind={y:+o.toFixed(2),w:e.id,name:this.word("mind"),lev:1,trust:.55,off:0,q:0,mood:t.int(5)};for(let a=0;a<this.cap;a++)this.uid[a]>=0&&(this.stir(a,T.wonder,.7),this.stir(a,T.fear,.4*(1-this.trait[a*V+2])));this.note("mind",10,{d:e.d,o:e.id,n:[e.who],p:[e.by]}),this._sign("mind",-1,1,9)}function ug(e,t){let o=this.mind,a=this.y;if(o.off){a-o.off>6&&t.yes(.1)&&(this.note("mindback",6.5,{for:aa(a-o.off)}),o.off=0,o.trust=.5);return}o.lev*=1.045+.02*o.trust;let i=0,n=0,s=0;for(let r=0;r<this.cap;r++)this.uid[r]>=0&&(i+=this.view[r*_+4]+this.view[r*_+1],n+=this.feel[r*X+T.fear],s++);o.trust=G(o.trust+.05*(i/s/2-.45)-.15*n/s+.02*t.bell());let h=a-o.y;if(h>2&&t.yes(.35)&&(o.q++,this.note("asks",3+at(2,o.lev*.2),{v:t.int(40),k:o.q,lev:+o.lev.toFixed(2)})),h>8&&o.trust<.24&&t.yes(.25)){o.off=+a.toFixed(2),this.note("mindoff",7.5,{for:aa(h),v:t.int(4)}),this.wave(-1,T.grief,.2);return}for(let[r,l,d]of[["heals",1.6,6],["sings",2.2,6],["draws",3,7],["writes",4.2,8],["smaller",6,10],["asksyou",9,9.5],["joins",14,10]])if(o.lev>l&&this.first("mind"+r)){if(this.note("mindacts",d,{k:r}),r==="heals")for(let w of this.ward)w.rust=0;r==="writes"&&this._sign("word",-1,1,9),this.wave(-1,T.wonder,.5);break}}var fg=[.66,.068,.031,.135,.03,.255];function mg(e){let t=this.ages[this.ages.length-1],o=this.hist.filter(A=>A[0]>t.y),a=Math.max(1,o.length),i=[],n=(A,p)=>{A>0&&i.push([A,p])},s=this.works.filter(A=>A.y1>t.y),h={};for(let A of s)h[A.kind]=(h[A.kind]||0)+A.size;for(let A in h)n(h[A]/Math.max(6,s.reduce((p,f)=>p+f.size,0))*2.2,"the Age of "+{temple:"Temples",shrine:"Little Shrines",memorial:"Memorials",tower:"Towers",school:"Schools",stage:"the Stage",market:"Markets",gate:"Gates",bridge:"Bridges",stair:"Stairs",garden:"Gardens",machine:"Machines",mill:"Mills",port:"Departures",beacon:"Beacons",mind:"the Great Sum"}[A]);let r=this.faiths.filter(A=>!A.dead).sort((A,p)=>p.n-A.n)[0];r&&n(r.n/Math.max(1,this.at.size)*1.8,"the Century of "+r.name);let l=this.ideas.filter(A=>A.wide>t.y).sort((A,p)=>p.peak*p.lev-A.peak*A.lev||A.id-p.id)[0];l&&n(.55,"the Age of the "+ue(l.thing));let d=[0,0,0,0,0,0];for(let A of o)for(let p=0;p<6;p++)d[p]+=A[7+p]/a;let w=d.map((A,p)=>A/fg[p]-1),g=w.indexOf(Math.max(...w));n(w[g]*2.2,["the Glad Years","the Years of Grief","the Anxious Years","the Angry Years","the Astonished Years","the Tender Years"][g]);let c=this.log.filter(A=>A.t==="rust"&&A.k==="rust"&&A.y>t.y).length,m=this.quarrels.filter(A=>A.y>t.y).length,u=this.ships.filter(A=>A.y>t.y).length;n(c/a*9,"the Rusty Years"),n(m/a*1.1,"the Years of the Raised Voice"),n(u/a*2.2,"the Going Away"),n(.12,"the Years Nobody Wrote Down");let b=new Set(this.ages.map(A=>A.name));for(let A of i)b.has(A[1])&&(A[0]*=.25);i.sort((A,p)=>p[0]-A[0]);let I=i[0][1];if(b.has(I)){let A=I.replace(/^the /,""),p=this.ages.filter(f=>f.name.endsWith(A)).length;I=`the ${["","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth","Ninth","Tenth"][p]||p+1+"th"} ${A}`}return I}function yg(e,t){let o=this.ages[this.ages.length-1];this.ages.length>1&&(o.name=this._era_(e)),o.end=+e.toFixed(1),this.ages.push({y:+e.toFixed(1),name:""}),this.note("age",4.4,{name:o.name,for:aa(e-o.y),why:t})}function Ag(e,t){let o=this.y,a=this.ages[this.ages.length-1],i=this.turn;if((this.ages.length===1?o>12:o-a.y>34&&t.yes(.05))&&this._close(o),o-i.y<130||this.K<11||!t.yes(.012))return;i.y=+o.toFixed(1),i.n++;let n=t.weigh(["forget","goes","waking","quiet"],s=>({forget:1.2,goes:this.mind&&!this.mind.off&&this.mind.lev>5?1.4:0,waking:.7,quiet:.8})[s]);if(this._close(o,n),i.k=n,n==="forget"){this.K*=.45;let s=this.ideas.filter(h=>!h.dead);for(let h of s)t.yes(.55)&&(h.dead=+o.toFixed(1));i.lost=["wings","line","engine","print","physic","lens","sums"].filter(h=>this.firsts[h]!==void 0&&t.yes(.6)).slice(0,3);for(let h of i.lost)delete this.firsts[h];for(let h=0;h<vt;h++)this.lv[h]*=.55}else if(n==="goes"){this.minds.push({name:this.mind.name,y:this.mind.y,end:+o.toFixed(1),q:this.mind.q});for(let h in this.firsts)h.startsWith("mind")&&delete this.firsts[h];let s=this.work(this.mind.w);i.name=this.mind.name,s&&(s.gone=+o.toFixed(2)),this.mind=null,this.K*=.6,this.wave(-1,T.grief,.4),this.wave(-1,T.lonely,.4)}else if(n==="waking"){for(let s=0;s<this.cap;s++)if(this.uid[s]>=0){this.conv[s]*=.4,this.feel[s*X+T.wonder]=1,this.feel[s*X+T.anger]=0;for(let h=0;h<_;h++)this.view[s*_+h]=G(this.view[s*_+h]+.25*t.bell())}}else{for(let s of this.ward)s.share.fill(1),s.rage=0;this.wave(-1,T.joy,.3),this.K*=.85}this.note("turning",9,{k:n,lost:i.lost,name:i.name,m:this.at.size})}function pg(e,t){if(this.y-this.firsts.ship<.5||this.ships.length&&!t.yes(G(.5+.08*(this.lv[R.fly]-4),.3,.8)*G((this.at.size-5350)/500,.12,1)))return;let o=t.pick(this.ward.filter(l=>l.d>=12&&l.n>40));if(!o)return;let a=this.folk[o.d].filter(l=>this.uid[l]>=0&&this.y-this.born[l]<55),i=a.reduce((l,d)=>this.trait[d*V+2]+this.view[d*_+3]>this.trait[l*V+2]+this.view[l*_+3]?d:l,a[0]);if(i===void 0)return;let n=[i],s=l=>l!==void 0&&!n.includes(l)&&this.uid[l]>=0;for(let l of a){if(n.length>28)break;if(s(l)&&this.trait[l*V+2]+this.view[l*_+3]>1.25){n.push(l);let d=this.at.get(this.mate[l]);s(d)&&n.push(d);for(let w of a)s(w)&&this.y-this.born[w]<16&&(this.pa[w]===this.uid[l]||this.ma[w]===this.uid[l])&&n.push(w)}}if(this.you?.told&&this._aboard(n,o),n.length<8)return;let h=this.ships.length,r=ue(this.word("world "+["far","new","quiet","light","bread","other","high","last"][t.int(8)]+" "+h));this.ships.push({id:h,y:+this.y.toFixed(2),d:o.d,name:r,m:n.length,lead:this.name(n[0]),u:this.uid[n[0]],f:this.faith[n[0]],cols:o.cols,taste:Array.from(o.taste,l=>+l.toFixed(2))}),this.note("ship",h?3.2:9,{d:o.d,s:h,m:n.length,n:[this.name(n[0])],p:[this.uid[n[0]]]}),this.on&&this._on("ship",this.ships[h],n);for(let l of n){let d=this.uid[l];this.recall(l,"left",3,h),this.gone.set(d,{g:this.given[l],n:this.name(l),b:+this.born[l].toFixed(1),d:+this.y.toFixed(1),at:o.d,slot:l,pa:this.pa[l],ma:this.ma[l],fame:+this.fame[l].toFixed(1),kids:this.kids[l],ship:h}),this.faith[l]>=0&&this.faiths[this.faith[l]].n--;let w=this.at.get(this.mate[l]);w!==void 0&&!n.includes(w)&&(this.mate[w]=-1,this.stir(w,T.grief,.7),this.recall(w,"sailed",2.5,this.name(l))),this.at.delete(d),this.uid[l]=-1,this.mate[l]=-1}}function bg(e){let t=this.y,o=this.ships,a=this.D.key(95,e);for(let s=0;s<at(o.length,ta.length);s++)yo(...ta[s],o)<=t&&this.first("arr"+s)&&(this.note("arrived",s?2.7:8.5,{s,c:ta[s],v:a.int(60)}),s||this.wave(-1,T.joy,.4),this.wave(-1,T.wonder,s?.08:.5));let i=Bs(t-1.5,o,4);i.length&&a.yes(.55)&&this.note("letter",2.3,{c:a.pick(i),v:a.int(9973)});let n=Cs(t,o).n;for(let s=10,h=4;s<=n&&s<1e15;s*=10,h+=.4)this.first("lit"+s)&&this.note("worlds",h,{m:s})}var kg=["lights","quiet","bread","letter","argue","try","feast","school","play","law","nothing","name","forbid"];function Ig(e){let t=this.y,o=this.D.key(78,e.id|0,1);this.heard.push({id:e.id,y:+t.toFixed(2),t:e.t}),this.heard.length>60&&this.heard.shift(),this.first("news")&&this.note("paper",6.5,{i:e.id}),this.note("news",1.2+1.2*e.w,{i:e.id,x:e.t}),this.sparks.push({id:e.id,name:e.t,p:e.p,t:e.thing,w:e.w,y:t}),this.sparks.length>14&&this.sparks.shift();for(let h in e.p)for(let r of this.ward)r.push[R[h]]=at(1.2,r.push[R[h]]+.2*e.w*e.p[h]);e.tone<0?(this.wave(-1,T.grief,.1*e.w*-e.tone*(e.grave?1.6:1)),this.wave(-1,T.fear,.08*e.w*-e.tone)):(this.wave(-1,T.joy,.1*e.w*e.tone),this.wave(-1,T.wonder,.1*e.w)),e.w>.6&&this._sign("far",-1,.2+.4*e.w,e.grave?11:10,e.id);let a=this.ward.filter(h=>h.open&&h.n>12),i=o.weigh(a,h=>.2+h.mood*(e.tone>0?1:.4)+h.avg[T.wonder]+h.trust*.5),n=e.t==="curious"?o.pick(["copy","doubt","plaque","pupils","tune","worry","better"]):e.grave?o.weigh(["lights","quiet","bread","letter","name"],h=>({lights:1.4,quiet:1,bread:.4+i.bread,letter:.7,name:.4})[h]):o.weigh(kg,h=>({lights:e.tone<-.2&&!["law","power","money","machine"].includes(e.t)?.8:.03,quiet:e.tone<-.2?.4:.05,bread:e.tone<-.1?.5*i.bread:.05,letter:.4,argue:e.t==="power"||e.t==="law"||e.t==="money"?1.3:.3,try:e.no?.3:e.tone>-.2?e.t==="law"||e.t==="power"||e.t==="money"?.12:1+this.K*.1:.1,feast:e.tone>.3?1.2:0,school:.4+i.young,play:e.t==="game"?2.5:0,forbid:e.no?1.8:0,law:e.t==="law"||e.t==="power"?.7:.1,nothing:.35,name:.12})[h]),s={d:i.d,i:e.id,r:n,v:o.int(6)};if(n==="lights"||n==="quiet"){i.trust=G(i.trust+.04),this._push(i,5,2);for(let h of this.folk[i.d])this.uid[h]>=0&&(this.feel[h*X+T.grief]*=.85);e.grave&&o.yes(.12)&&!i.mourn&&(i.mourn={y:t,why:"news",x:e.id})}else if(n==="bread")i.bread=La(.1,i.bread-.08),i.trust=G(i.trust+.08);else if(n==="argue"){this._push(i,3,2),this.wave(i.d,T.anger,.06);for(let h of this.folk[i.d])for(let r=0;r<_;r++)this.view[h*_+r]=G(.5+(this.view[h*_+r]-.5)*1.06)}else if(n==="feast"||n==="play")this._push(i,10,3),this.wave(i.d,T.joy,.25);else if(n==="school"||n==="pupils")this.K+=.01;else if(n==="copy"||n==="better")this.sparks[this.sparks.length-1].w*=1.8,this._push(i,7,2),this.stir(this.folk[i.d][0]??0,T.wonder,.4);else if(n==="tune")this._push(i,10,2),this.wave(i.d,T.joy,.1);else if(n==="worry")this.wave(i.d,T.fear,.05);else if(n==="try"){let h=this.sparks[this.sparks.length-1];h.w*=1.6,this._push(i,7,2.5)}this.note("answer",1.6+e.w*.8+(e.grave?.4:0),s),this.on&&this._on("news",e)}var ni={};go(ni,{DAY:()=>Kc,_read:()=>Gc,_sleep:()=>Hc,deed:()=>Wc,fork:()=>Vc,hear:()=>Pc,load:()=>Za,save:()=>Yc});var ja={};go(ja,{LAWS:()=>st,TELL:()=>ha,_ask:()=>Rc,_on:()=>Lc,arm:()=>Va,decree:()=>Fc});var Jn=["a mustard seed","a peppercorn","the head of a pin","a glass bead","half a lentil","a ball bearing that nobody had asked for","a grain of sago","a very small button without holes"],vg=["two matches","two rivets","a staple","an eyelet","a bent pin","the gap between two rulers"];var $e=(e,t)=>e.wardName(t),Tg=["no","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"],Lt=e=>Tg[e]||String(e),Kn=e=>e[0].toUpperCase()+e.slice(1),Ao=e=>["","first","second","third","fourth","fifth","sixth","seventh","eighth","ninth","tenth"][e]||e+(e%10===1&&e%100!==11?"st":e%10===2&&e%100!==12?"nd":e%10===3&&e%100!==13?"rd":"th"),Ge=(e,t,o=0)=>e[(t.m*5+t.d*3+o)%e.length],Ra=e=>e===1?"one point":Lt(e)+" points",Ro=e=>e===1?"one goal":e+" goals",Eg=e=>({...e,h:Ds(e.h),t:Ds(e.t)}),Ds=e=>e.replace(/(^|[.!?] )([a-z])/g,(t,o,a)=>o+a.toUpperCase()),Cg={league:(e,t)=>({i:"star",h:`${t.n[0]||"A child"} has invented a game`,t:`It is called ${t.name}. One needs ${t.s} people, ${Jn[t.b]}, and ${vg[t.g]} to aim at. ${t.n[0]?`${t.n[0]} is ${t.age} and explained it in one breath`:"It was explained in one breath"}. By the evening ${t.m} wards had a team, and nobody had asked what it was for.`}),leagueback:(e,t)=>({i:"star",h:`Somebody has found ${Jn[t.b]}`,t:`It lay behind a cupboard in ${$e(e,t.d)}. ${t.n[0]} asked what it was for. The oldest people in the street looked at each other. For ${t.gone} years nobody had played ${t.name}, which ${t.n[1]} thought of in year ${t.y0}; now ${t.m} wards have a team again, of ${Lt(t.s)}, and rules that are nearly the same.`}),leagueend:(e,t)=>({i:"moon",h:"Nobody came to the final",t:`${$e(e,t.d)} won it for the ${Ao(t.c)} time${t.run>2?` and the ${Ao(t.run)} running`:""}, in front of the family of the goalkeeper. ${t.name} was played for ${t.m} seasons. ${Jn[t.m%8===0?0:t.m%8].replace(/^./,o=>o.toUpperCase())} has been put away in a drawer. Everybody says it is only for the winter.`}),cup:(e,t)=>{let o=$e(e,t.d),a=$e(e,t.r),i=t.n[0],n=t.n[1],s=t.x===t.d,h=t.mar===0?"on goals, after everybody had counted twice":`by ${Ra(t.mar)}`,r=Ge([`${o} win the cup`,`The cup goes to ${o}`,`${o} are champions`,`It is ${o}`,`The cup is in ${o}`],t),l;return t.one?(r=`The first cup goes to ${o}`,l=`It is an egg cup. ${i}, who is ${t.age}, carried it through the ward in both arms, and it was put down in the square, where it will be in the way for generations. ${a} came second and have asked to see the rules.`):t.last?(r=`${o} were last a year ago`,l=`Now they have won it, ${h}. Nothing had changed, says ${i}, except that ${s&&n!==i?`${n} had turned up`:"they had stopped reading the table"}. ${a}, second, are said to be thinking it over.`):t.fresh?l=Ge([`For the first time in ${t.m} seasons. ${i} is ${t.age} and had a grandparent who said it would never happen, and who has had to be told gently.`,`They had never won it before. ${a} sent a card. ${o} have ${Ro(t.g)} by ${n} to thank${s?"":", although those were scored for somebody else"}, and a great deal of rope.`,`The first in the history of the ward. There was no shelf for it. There is one now, and ${i} walks past it several times a day.`,`Nobody in ${o} knew what one does next. They carried ${i} as far as the bridge, and then everybody had to think.`],t,1):t.mar===0?l=Ge([`On goals. ${o} and ${a} had ${t.pts} points each. ${i} has said that ${a} were better, and has been asked by ${o} not to say it again.`,`Level with ${a} at ${t.pts}, and ahead by goals. In ${a} they have gone through the whole season again, minute by minute, and found the minute.`,`${a} had already ordered the soup. Then it was counted once more, and it was ${o}, on goals.`],t,2):t.run>=3?l=Ge([`For the ${Ao(t.run)} time running. ${a} were second, ${Ra(t.mar)} behind. In the other wards people have begun to take up gardening.`,`Again. That is ${Lt(t.run)} in a row and ${Lt(t.c)} altogether. ${i} says it does not get dull. ${i} is alone in this.`,`The ${Ao(t.run)} in succession, ${h}. Somebody has written "somebody else, please" on the wall behind the goal, in very good handwriting.`,`${Kn(Lt(t.run))} years without a break. The cup has not been moved; it has only been dusted.`],t,3):l=Ge([`${Kn(h)} ahead of ${a}. ${i}, ${t.age}, lifted it and could not get it down again.`,`${t.pts} points, and ${a} second. The most goals were scored by ${n}: ${t.g}${s?"":`, for ${$e(e,t.x)}, who came nowhere`}.`,`${a} had led since the spring. ${i} says one should never lead since the spring.`,`It was decided ${h}. In ${o} the lamps stayed on for two nights, and the bakery was forgiven everything.`,`Their ${Ao(t.c)}. ${i} thanked ${t.age>27?"both knees":"their parents"}, the ward, and the goalpost on the left.`,`${a} were ${Ra(t.mar)} short. They have worked out where they lost them: on a wet afternoon, against people who did not even want them.`,`${i} has played for them all along and has scored ${t.cg} in ${t.age-16>0?`${Lt(Bg(t.age-16))} years`:"a year"}. Now there is a biscuit of that name.`,`Second were ${a}, who clapped. It is still being discussed in ${a} whether one should have.`,`${n} scored ${t.g} this season${s?" and had to be taken home on somebody's shoulders, waving at people who were asleep":`, but not for ${o}`}. The margin: ${Ra(t.mar)}.`,`Won ${h}. A child asked ${i} for the shoes. ${i} walked home in socks.`,`That makes ${Lt(t.c)}. The museum in ${o} has put the ball under glass and has had to take it out again for training.`],t,4),{i:"star",h:r,t:l}},derby:(e,t)=>{let o=$e(e,t.d),a=$e(e,t.r),i=t.s.join(":");return{i:"news",h:Ge([`${o} against ${a}: ${i}`,`${o} and ${a} have met`,`${i} between ${o} and ${a}`],t),t:t.v===0?Ge(["The two wards are not speaking to each other. They have drawn, and on the way home some of them walked in the same direction.",`Nobody won, in a quarrel that nobody can explain any more either. ${t.n[0]} shook a hand by mistake and has not taken it back.`,"A draw. It was agreed afterwards, without a word, that this had been the fairest thing to happen between them for years."],t,1):t.v===2?Ge(["The wards are not speaking to each other. After this they are not looking at each other either.",`${t.n[0]} waved to the losers. It was meant kindly. It has been entered into the quarrel as a separate point.`,"One of them has offered to lend the other a goalkeeper. This was the wrong thing to say."],t,2):Ge(["They have been at odds for years. For one hour they shouted at each other about something that had rules, and several felt better.",`Close enough for both to say they had been the better ones. ${t.n[0]} decided it, and will be going the long way round to work for a while.`,"The quarrel has cooled a little. It is hard to hate people whose captain has just lost a shoe."],t,3)}},rout:(e,t)=>({i:"news",h:`${$e(e,t.d)} ${t.s[0]}, ${$e(e,t.r)} ${t.s[1]}`,t:Ge([`Nobody has ever won by more. After the sixth ${$e(e,t.r)} asked whether it would be a help if they went home.`,"The highest there has been. The person with the chalk ran out of board and went on writing on a child.",`A record. The goalkeeper of ${$e(e,t.r)} has been given the day off, the week off, and a plant.`,`It has never been worse. At the end those behind the goal clapped for ${$e(e,t.r)}, and this, they say, was the worst part.`],t)}),transfer:(e,t)=>{let[o,a]=t.n,i=$e(e,t.d),n=$e(e,t.r);return{i:"bag",h:Ge([`${o} will play for ${n}`,`${i} lose ${o}`,`${o} has said yes to ${n}`],t),t:Ge([`${Ro(t.g)} for a ward that came nowhere: they were asked, and they thought about it for a whole night. They go on living in ${i}. The baker does not look up any more.`,`${a?`${a}, who is married to them, will go on standing at the other end, with the old scarf.`:"They have moved nothing but their shoes."} ${i} say that they are glad for them, and have said it to everybody in turn.`,`${i} had one good player. ${n} had a cup, and room. ${a?`At supper ${a} does not mention it, clearly.`:"It was the scarf that hurt."}`,`After ${Ro(t.g)} in one season. In ${i} a shop has taken a picture out of its window and put in a fern.`],t,1)}},lastgame:(e,t)=>({i:"moon",h:t.best?`Nobody has scored more than ${t.n[0]}`:Ge([`${t.n[0]} has stopped`,`The last game of ${t.n[0]}`,`${t.n[0]} hands in the shoes`],t),t:Ge([`${Ro(t.g)} since year ${t.y0}, ${t.c?`${Lt(t.c)} ${t.c===1?"cup":"cups"}`:"never a cup"}, and at ${t.age} a knee that can foretell the weather.`,`They are ${t.age}. In the last minute the others stood aside, all of them, the goalkeeper too. ${t.n[0]} missed. It is the only thing anybody will ever tell about them.`,`${Ro(t.g)}, and not one that they could describe afterwards. ${t.c?`Of the ${Lt(t.c)} ${t.c===1?"cup":"cups"} they say that it was heavy.`:"They have never held the cup. A child let them hold a tin one, and they held it properly."}`,`At ${t.age}, after ${Ro(t.g)}. On the next morning they went to the field at the usual time, and sat down, and it was quite nice to see it from there.`,"The ward wanted to retire the number. There had never been numbers. They have now introduced them, in order to retire one."],t,1)}),ruling:(e,t)=>({i:"book",h:["","The goal is made smaller","The goal is made wider","A draw is now worth nothing","One fewer on each side"][t.v],t:["",Ge([`${t.x} goals a match were too many; people had begun to miss some while cheering for others. From next season it is narrower, by the width of a thumb. A child's.`,`${t.x} goals a match. Goalkeepers have asked for it in writing, in small letters, from a long way behind the ball.`],{m:0,d:0},t.c),Ge([`${t.x} goals a match. There had been matches after which one could only talk about the weather. It is now wide enough for people to be ashamed.`,`Only ${t.x} goals a match. ${t.n[0]} had proposed a second ball instead. It was tried once. Nobody knows who won.`,`${t.x} a match, and falling: everybody has learned how to stand in the way. It is the ${Ao(t.c)} time that somebody has had to move the goalposts, and by now they have wheels.`,"Goalkeepers have become too good. One of them had caught the ball, a hat and a pigeon, all in the same afternoon. The goal is now a hand wider.",`They count ${t.x} goals a match. The oldest supporters say it used to be more. They say that about soup as well, but this time somebody has looked it up.`],{m:0,d:0},t.c),"There were too many of them. Two wards are said to have agreed on theirs over supper, with a second helping.",`With ${Lt(t.s)} there is more room, and one can see everybody's face. It had become a little dull. This is the ${Ao(t.c)} change to a set of rules that ${t.n[0]} calls perfect.`][t.v]}),referee:(e,t)=>({i:"star",h:`${Kn(t.n[0])} has been asked to referee`,t:"The mind saw everything: forty-one things in the first minute, all of them against the rules, most of them kind. It has asked whether it might just watch. There is a place for it now behind the goal, and people have begun to explain to it what is happening."})},Hn={};for(let[e,t]of Object.entries(Cg))Hn[e]=(o,a)=>Eg(t(o,a));function Bg(e){return e<1?1:e}var{floor:ia,min:na,max:po,abs:Dg}=Math,Ua=7849,Qg=e=>e<16?0:e<24?.68+.04*(e-16):e<30?1:po(.3,1-.055*(e-30)),Gn=(e,t)=>Qg(e.y-e.born[t])*(.1+.27*e.trait[t*V+5]+.15*e.trait[t*V+2]+.18*e.skill[t*H+10]+.12*e.skill[t*H+4]+.32*(($(e.uid[t],Ua,7)&1023)/1023)),xa=(e,t,o)=>(t.sq[o]||[]).filter(a=>e.at.has(a)),Qs=(e,t,o)=>{let a=xa(e,t,o),i=0;for(let n of a)i+=Gn(e,e.at.get(n));return i/t.side},Sg=(e,t,o)=>{let a=e.o.length,i=e.o.indexOf(t);if(i<0||a<4)return-1;let n=e.o[(i+1+o%12)%a];return n===t?-1:n},Mg=e=>e.o.map(t=>[t,...e.t[t]||[0,0,0,0]]).sort((t,o)=>o[1]-t[1]||o[2]-o[3]-(t[2]-t[3])||o[2]-t[2]||t[0]-o[0]);function Yn(e,t){t.o=e.ward.filter(a=>a.open&&e.folk[a.d].length>40).map(a=>a.d),t.t={},t.sq={};let o={};for(let a in t.loan){let i=e.at.get(+a);if(i===void 0||!t.o.includes(t.loan[a])){delete t.loan[a];continue}(o[t.loan[a]]||=[]).push(i)}for(let a of t.o){t.t[a]=[0,0,0,0];let i=e.folk[a].filter(n=>!(e.uid[n]in t.loan)).concat(o[a]||[]).map(n=>[e.uid[n],Gn(e,n)]).filter(n=>n[1]>0).sort((n,s)=>s[1]-n[1]||n[0]-s[0]).slice(0,t.side);t.sq[a]=i.map(n=>n[0]);for(let[n]of i){let s=t.p[n];s?s[1]=0:t.p[n]=[0,0,0,ia(e.y)]}}}function Ss(e,t){let o=e.D,a=-1,i=-1;for(let n=0;n<e.cap;n++){if(e.uid[n]<0)continue;let s=e.y-e.born[n];if(s<8||s>14)continue;let h=e.trait[n*V+5]+.4*e.trait[n*V+2]+e.uid[n]%97*1e-5;h>i&&(i=h,a=n)}return t.ball=o.int(8),t.goal=o.int(6),t.side=5+o.int(3),t.w=1,t.i=.6,t.on=1,t.from=ia(e.y),t.g=[0,0,0],a>=0&&(t.by=e.uid[a],t.who=e.name(a),t.d=e.dist[a],e.fame[a]+=.6,e.recall(a,"league",3,`thought of ${t.name}`),e.stir(a,T.pride,.5)),a}var Ms={id:"league",k:40*3600,begin(e){e.D.key(Ua,1,0);let t={name:e.tongue.place(e.D),p:{},loan:{},n:{},run:[-1,0],cups:[],hall:[],was:[],ruled:0,gone:0},o=Ss(e,t);return Yn(e,t),e.note("league",7.5,{d:t.d,p:o>=0?[t.by]:[],n:[t.who],name:t.name,b:t.ball,g:t.goal,s:t.side,age:o>=0?ia(e.y-e.born[o]):9,m:t.o.length}),t},month(e,t,o,a){if(!t.on)return;let i=Sg(t,o.d,a),n=o.d;if(i<0)return;let s=e.D;s.key(Ua,a,n);let h=Qs(e,t,n),r=Qs(e,t,i),l=[xa(e,t,n),xa(e,t,i)],d=[0,0],w=[.17*t.w+.62*(h-r)+.02,.17*t.w+.62*(r-h)];for(let A=0;A<8;A++)for(let p=0;p<2;p++)if(l[p].length&&s.r()<po(.025,na(.55,w[p]))){d[p]++;let f=s.weigh(l[p],y=>{let k=Gn(e,e.at.get(y));return k*k*k+.001}),v=t.p[f];v&&(v[0]++,v[1]++)}let g=t.t[n],c=t.t[i];g[3]++,c[3]++,g[1]+=d[0],g[2]+=d[1],c[1]+=d[1],c[2]+=d[0],d[0]===d[1]?(g[0]+=t.draw===0?0:1,c[0]+=t.draw===0?0:1,t.g[2]++):(d[0]>d[1]?g:c)[0]+=3,t.g[0]++,t.g[1]+=d[0]+d[1];let m=Dg(d[0]-d[1]),u=d[0]>=d[1]?n:i,b=u===n?i:n,I=e.quarrels.find(A=>!A.end&&(A.a===n&&A.b===i||A.a===i&&A.b===n));if(I&&(t.hot===void 0||t.season-t.hot>2)){t.hot=t.season;let A=m===0?0:m>2?2:1;I.heat+=A===0?-.12:A===2?.08:-.03,e.wave(b,T.anger,A?.03:0),e.note("derby",1.7,{d:n,r:i,s:d,v:A,m:a,n:[s.pick(l[A&&u===i?1:0].map(p=>e.who(p)))||""]})}m>(t.most||4)&&t.cups.length>1&&(t.most=m,e.note("rout",2.3,{d:u,r:b,s:[po(...d),na(...d)],m:a}))},year(e,t,o){let a=e.D;if(a.key(Ua,2,o),!t.on){if(t.gone++,t.gone>12&&a.r()<.05){let A=t.who,p=t.from,f=Ss(e,t);Yn(e,t),e.note("leagueback",5,{d:t.d,p:f>=0?[t.by]:[],n:[t.who,A],name:t.name,b:t.ball,g:t.goal,s:t.side,y0:p,gone:t.gone,m:t.o.length}),t.gone=0}return}t.w*=.993;let i=Mg(t),n=i[0][0],s=i[1][0],h=i[0][1]-i[1][1],r=t.was.length&&t.was.at(-1)===n,l=xa(e,t,n);t.season=(t.season||0)+1,t.run=t.run[0]===n?[n,t.run[1]+1]:[n,1];let d=t.n[n]||0;t.n[n]=d+1,t.cups.push([o,n]),t.cups.length>120&&t.cups.shift(),t.was=i.map(A=>A[0]);let w=null,g=0;for(let A of t.o)for(let p of t.sq[A]){let f=t.p[p];f&&f[1]>g&&(g=f[1],w=[p,A])}let c=[...l].sort((A,p)=>t.p[p][0]-t.p[A][0]||A-p)[0];for(let A of l){let p=e.at.get(A);e.fame[p]+=.12,e.recall(p,"league",1.4+.2*na(4,t.p[A][2]),`won the cup with ${e.wardName(n)}`),e.stir(p,T.pride,.3),e.stir(p,T.joy,.3),t.p[A][2]++}e.wave(n,T.joy,.06),e.wave(n,T.pride,.05),h===0&&e.wave(s,T.grief,.02);let m=t.season===1,u=!d&&!m,b=c!==void 0?ia(e.y-e.born[e.at.get(c)]):0;if(e.note("cup",1.35+(m?3.4:0)+(u?.75:0)+(h===0?.55:0)+(r?1.5:0)+(t.run[1]===3||t.run[1]%5===0?.8:0),{d:n,r:s,p:[c,w?.[0]].filter(A=>A!==void 0),n:[e.who(c),w?e.who(w[0]):""],g,mar:h,pts:i[0][1],c:d+1,run:t.run[1],m:t.season,age:b,one:m?1:0,fresh:u?1:0,last:r?1:0,x:w?w[1]:n,cg:c!==void 0?t.p[c][0]:0}),w&&g>4&&i.findIndex(A=>A[0]===w[1])>i.length/2&&!(w[0]in t.loan)&&a.r()<.45&&e.at.has(w[0])){let A=e.at.get(w[0]),p=e.mate[A]>=0?e.who(e.mate[A]):"";t.loan[w[0]]=n,e.recall(A,"league",2,`went to play for ${e.wardName(n)}`),e.wave(w[1],T.anger,.04),e.note("transfer",1.75,{d:w[1],r:n,p:[w[0]],n:[e.who(w[0]),p],g,m:t.season})}let I=new Set;Yn(e,t);for(let A of t.o)for(let p of t.sq[A])I.add(p);for(let A of Object.keys(t.p).map(Number).sort((p,f)=>p-f)){if(I.has(A))continue;let p=t.p[A],f=e.at.get(A);if(p[0]>80){t.hall.push([A,e.who(A),p[0],p[3],o,p[2]]),t.hall.sort((y,k)=>k[2]-y[2]||y[0]-k[0]);let v=t.hall[0][0]===A;t.hall.length=na(t.hall.length,14),f!==void 0&&(v||p[0]>135||p[2]>3&&p[0]>70)&&(e.fame[f]+=.5,e.note("lastgame",v&&t.season>6?2.7:1.5,{d:e.dist[f],p:[A],n:[e.name(f)],g:p[0],c:p[2],age:ia(e.y-e.born[f]),y0:p[3],best:v?1:0,m:t.season}))}delete t.p[A]}if(t.i=po(0,na(1,t.i+(h<3?.035:h>8?-.03:0)+(u||r?.05:0)-.02*po(0,t.run[1]-2)-.019)),t.season%5===0){let A=t.g[1]/po(1,t.g[0]),p=t.g[2]/po(1,t.g[0]);t.g=[0,0,0];let f=A>3.5?1:A<2.1?2:p>.3&&t.draw!==0?3:t.i<.35&&t.side>3?4:0;f&&(t.ruled++,f===1&&(t.w*=.86),f===2&&(t.w*=1.17),f===3&&(t.draw=0),f===4&&(t.side--,t.i+=.14),e.note("ruling",1.9,{v:f,m:t.season,c:t.ruled,x:+A.toFixed(1),s:t.side,d:n,n:[c!==void 0?e.who(c):t.who]}))}e.mind&&!t.ref&&(t.ref=1,e.note("referee",3.2,{d:n,n:[e.mind.name],m:t.season})),t.i<.12&&(t.on=0,t.gone=0,e.note("leagueend",4.6,{d:n,n:[t.who],name:t.name,m:t.season,y0:t.from,c:t.n[n],run:t.run[1]}))},tell:Hn};var Fs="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";var Wt=`arches|Roman arches need no glue: every stone leans on the next one.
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
`).map(e=>e.split("|"));var De=e=>e.split(", "),Pn=e=>e.charAt(0).toUpperCase()+e.slice(1),Be=De("Kettle, Thimble, Button, Heron, Tooth, Owl, Ladder, Pin, Feather, Umbrella, Spoon, Mirror, Letter, Sock, Lemon, Needle, Comb, Candle, Key, Shell, Kite, Bell, Hinge, Whistle, Raindrop, Crumb, Echo, Doorknob, Sparrow, Pebble, Cog, Ribbon, Acorn, Secret, Apology, Yawn, Promise, Tuesday, Shadow, Footstep, Snore, Question, Glove, Sneeze, Teapot, Pocket, Biscuit, Lantern, Moth, Chimney, Star, Cork, Marble, Splinter, Anchor, Blanket, Compass, Pickle, Curtain, Drum, Fig, Goose, Hammock, Inkwell, Jar, Knot, Leaf, Mitten, Nutshell, Onion, Pillow, Quill, Radish, Saucer, Trumpet, Violin, Wheel, Whisper, Almanac, Bramble, Cradle, Domino, Ember, Fiddle, Goblet, Harvest, Icicle, Jigsaw, Kernel, Locket, Magpie, Noodle, Orchard, Pepper, Quilt, Rudder, Sundial, Tambourine, Vowel, Walnut, Yarn, Zither"),Fg=De("Quiet, Crooked, Patient, Hollow, Early, Late, Borrowed, Upside-Down, Sleepless, Gentle, Stubborn, Humming, Second, Last, Unlikely, Leaning, Warm, Sideways, Polite, Forgetful, Brave, Windy, Whispering, Yellow, Blue, Singing, Reluctant, Secret, Unhurried, Double, Floating, Honest, Curious, Lopsided, Tuesday, Salted, Velvet, Paper, Silver, Barefoot, Blinking, Woven, Grateful, Midnight, Endless, Startled, Wandering, Careful, Nameless, Golden, Rattling, Folded, Hungry, Thankful, Unfinished, Listening, Slow, Laughing, Half-Remembered, Other"),Na=De("Two, Three, Four, Five, Six, Seven, Eight, Nine, Ten, Eleven, Twelve, Thirteen, Seventeen, Nineteen, Forty, a Hundred, Sixty-One, Not Quite Three"),Lg=["House, Home, Nest, Roof, Hearth, Lodge, Corner, Doorstep","House, Nest, Pair, Knot, Half and Half","Nursery, Cradle, Little House, Climbing House","Tea House, Kettle, Parlour, Long Table","Watch, Lookout, Eye, Tall Ears","Observatory, Eye, Lens, Star Room","Chapel, Hush, Little Temple, Kneeling House","Dance Hall, Floor, Whirl, Ballroom","Workshop, Bench, Forge, Tinkery","Stone, Light, Keeping Place, Remembering","School, Asking House, Classroom, Blackboard","Library, Stacks, Reading House, Margin","Baths, Steam, Warm Room, Basin","Market, Stalls, Exchange, Barrow","Stage, Theatre, Curtain, Applause","Garden, Green, Orchard, Hedge","Glasshouse, Winter Garden, Fernery, Orangery","Mill, Wheel, Grindstone, Turning House","Light, Lighthouse, Lamp, Beam","Gate, Arch, Threshold, Way Through","Infirmary, Mending House, Soup Kitchen, Bandage","Museum, Cabinet, Collection, Long Memory","Tower, Spire, Finger, Ascent","Bandstand, Trumpet, Interval, Encore","Granary, Loaf, Store, Full Cupboard","Mast, Kite, Rigging, Windcatcher"].map(De),Ls=De("As High as It Went, Not Finished Yet, Nobody Asked For This, Mind the Step, It Was Cheaper Upstairs, Better Than Nothing at All, There Was Still Some Brass Left, Look Up, Almost Straight, We Said We Would, This Way Up, Please Knock Twice, Where the Wind Turns Round, Room for One More, It Looked Smaller on Paper, A Good Place to Stop, The Neighbours Were Against It, Just in Case, Longer Than Expected, Ask Next Door, The View Is Free, Somebody Had To, Wait Here, Everything We Had, One Day This Will Lean, Built in the Rain, Without a Plan, Because It Was There, Two Ladders High, The Roof Came First, Enough for Now, What the Stone Wanted, Closed on Thirteen, Second Thoughts, The Long Way Round, Before the Paint Was Dry, Good Morning, Until Further Notice, The Best We Could, Hold On"),Ja=new Set(Be),Pe=Fg.filter(e=>!Ja.has(e));Pe.forEach(e=>Ja.add(e));var Rg=Lg.map(e=>{let t=e.filter(o=>!Ja.has(o));return t.forEach(o=>Ja.add(o)),t}),Gs=Math.floor,Rs=e=>/(s|sh|ch|x|z)$/.test(e)?e+"es":/[^aeiou]y$/.test(e)?e.slice(0,-1)+"ies":e==="Goose"?"Geese":e==="Tooth"?"Teeth":e==="Leaf"?"Leaves":e+"s",Rt=(e,...t)=>t.map(o=>{let a=o[e%o.length];return e=Gs(e/o.length),a}),Ut=(...e)=>e.reduce((t,o)=>t*o.length,1);function Ps(e,t){let o=Rg[t.kind],a=e.pick(o),[i,n]=t.why,s=String(n||"").split(" ")[0],h=e.r(),r=null;if(i==="lost"&&h<.72?r=e.pick([`For ${s}`,`${s}'s ${a}`,`Where ${s} Sat`,`Still, ${s}`,`${s} Would Have Liked It`,`${a} for ${s}`,`The Chair of ${s}`]):i==="child"&&h<.66?r=e.pick([`${s}'s ${a}`,`Room for ${s}`,`${s}, Aged Nothing`,`${a} for ${s}`,`Wake Up, ${s}`]):i==="wed"&&h<.7?r=e.pick([`${t.given} and ${s}`,`${s} and ${t.given}`,`The ${a} of ${t.given} and ${s}`,`${s}, Yes`]):i==="idea"&&h<.62&&(r=e.pick([`The ${Pn(n)} ${a}`,`${a} of the ${Pn(n)}`,`${Pn(n)}`])),r&&t.fresh(r))return r;for(let u=0;u<6;u++){let b=e.r(),I=-1;if(r=null,b<.2){if((I=t.seq("a"+t.kind,Ut(o,Na,Be)))>=0){let[A,p,f]=Rt(I,o,Na,Be);return`The ${A} of ${p} ${Rs(f)}`}}else if(b<.36){if((I=t.seq("b"+t.kind,Ut(Pe,o)))>=0){let[A,p]=Rt(I,Pe,o);return`The ${A} ${p}`}}else if(b<.49){if((I=t.seq("c",Be.length*(Be.length-1)))>=0){let A=I%Be.length,p=(A+1+Gs(I/Be.length))%Be.length;return`${Be[A]} and ${Be[p]}`}}else if(b<.63){if((I=t.seq("d",Ut(Pe,Be)))>=0){let[A,p]=Rt(I,Pe,Be);return`The ${A} ${p}`}}else if(b<.67){if((I=t.seq("e",Ls.length))>=0)return Ls[I]}else{if(b<.69)return`Number ${t.n}`;r=b<.78?`${t.given}'s ${a}`:b<.87?t.tongue():`${t.tongue()} ${a}`}if(r&&t.fresh(r))return r}let l=t.seq("f"+t.kind,Ut(Pe,o,Na,Pe,Be)),[d,w,g,c,m]=Rt(l,Pe,o,Na,Pe,Be);return`The ${d} ${w} of ${g} ${c} ${Rs(m)}`}var Ug=[De("Pearl, Egg, Moon, Eye, Berry, Cheek, Planet, Bubble"),De("Finger, Post, Reed, Candle, Stem, Pipe, Bone"),De("Thorn, Beak, Tooth, Hat, Spike, Icicle, Tent"),De("Plate, Coin, Halo, Lily Pad, Hat Brim, Record, Button"),De("Brick, Toffee, Die, Drawer, Loaf, Suitcase"),De("Ring, Hoop, Orbit, Bracelet, Echo, Bagel"),De("Leaf, Feather, Tongue, Fin, Petal, Ear, Paddle"),De("Horn, Tail, Tusk, Question Mark, Eyebrow, Crook, Claw"),De("Gear, Star, Cog, Snowflake, Daisy, Sun, Biscuit"),De("Drop, Pear, Bud, Onion, Flame, Tear, Fig"),De("Cup, Tulip, Bell, Nest, Goblet, Trumpet, Bonnet"),De("Shard, Splinter, Icefall, Quartz, Comet, Sting")],Oa=De("Nods, Listens, Hums, Points, Waits, Winks, Remembers, Leans, Forgives, Counts, Glows, Sighs, Turns Its Back, Sees You, Never Blinks, Knows the Way, Keeps Watch, Says Nothing, Holds Its Breath, Catches Rain, Startles Pigeons, Looks Down on Nobody"),Wn=new Set([...Be,...Pe]),Ws=Ug.map(e=>{let t=e.filter(o=>!Wn.has(o));return t.forEach(o=>Wn.add(o)),t}),Us=Ws.flat();function Vs(e,t){let o=t.a%12,a=Ws[o];for(let r=0;r<5;r++){let l=e.r(),d=-1,w=null;if(l<.2){if((d=t.seq("p"+o,Ut(Pe,a)))>=0)return Rt(d,Pe,a).join(" ")}else if(l<.38){if((d=t.seq("t"+o,Ut(Be,a)))>=0)return Rt(d,Be,a).join(" ")}else if(l<.5){if((d=t.seq("s"+o,Ut(a,Us)))>=0)return Rt(d,a,Us).join(" with ")}else if(l<.6){if((d=t.seq("r"+o,Ut(a,Oa)))>=0)return`The ${Rt(d,a,Oa).join(" That ")}`}else if(l<.8){if((d=t.seq("q"+o,Ut(Pe,Be,a)))>=0)return Rt(d,Pe,Be,a).join(" ")}else{let g=t.tongue();w=l<.88?`${t.given}'s ${e.pick(a)}`:Wn.has(g)?null:l<.94?g:`${g} ${e.pick(a)}`}if(w&&t.fresh(w))return w}let[i,n,s,h]=Rt(t.seq("z"+o,Ut(Pe,Be,a,Oa)),Pe,Be,a,Oa);return`The ${i} ${n} ${s} That ${h}`}var xs=De("teach, hide, count, apologise to, sing to, forgive, listen to, keep, repair, wait for, weigh, collect, warm, argue with, rehearse, sort, set free, remember, thank, race, paint, write to, look after, understand, measure, whisper to, have breakfast with, grow, compare, invite, untangle, imitate, comfort, name, tune, ripen, polish, interview, outstare, believe in, swap, unlearn, celebrate, be kinder to"),Ns=De("umbrellas, the rain, lost buttons, echoes, left-over Sundays, shy people, grandmothers, unfinished songs, the moon, shadows, cats of all sizes, small fears, old letters, the wind, snails, strangers, good ideas, bad ideas, clouds, spare keys, the neighbours, wrong answers, sleepy children, the sea nobody here has seen, cracked cups, the thirteenth hour, other people's dreams, pigeons, promises, silences, first steps, second chances, noisy spoons, the last crumb, secrets, sneezes, ladders, the dark, hiccups, people who have just arrived, people who are about to leave, questions, everything round, dust, the colour blue, kettles, late trains, laughter, stars, yawns, moths, one's own feet"),Os=De("before breakfast, when nobody is looking, by candlelight, in pairs, without raising one's voice, until it helps, on one leg, for as long as it takes, in the right order, from very high up, free of charge, twice, with the windows open, in the dark, one at a time, properly for once, in all weathers, after the music stops, and then have soup, very slowly, out loud, under one roof, without being laughed at, in a good light, and mean it, in the wrong shoes, on rainy Tuesdays, in turns, with both hands, as if it were easy, a little every day, where the echo is best, and tell nobody, without a plan, at eye level, for the first time"),Js=(e,t,o)=>{let a=e.pick(t);for(;a===o;)a=e.pick(t);return a},Vn=e=>{let t=e.r(),o=e.pick(xs),a=e.pick(Ns),i=Js(e,xs,o),n=Js(e,Ns,a);return t<.8?`to ${o} ${a} ${e.pick(Os)}`:t<.9?`to ${o} ${a} and to ${i} ${n}`:`so that ${a} and ${n} can meet ${e.pick(Os)}`},Ks={drum:"to set one storey on another",taper:"to let a wall lean inwards without falling",columns:"to make a roof stand on legs",arches:"to let a gap carry the weight",split:"to let one tower become several",dome:"to close a room with a dome",ring:"to hang a ring round a tower with nothing holding it",fins:"to give a wall ribs",petals:"to make stone open like a flower",helix:"to wind a stair round the outside",annex:"to grow a small house out of the side of a large one",balcony:"to let a floor stick out into the air",shift:"to set the next storey askew",chapels:"to let small rooms gather round a big one",shell:"to build the way a snail does",sails:"to make walls that belly out in the wind",wheel:"to let a part of a house go round",garden:"to grow things on a roof",lantern:"to make a whole room shine",spire:"to end a house in a point",lattice:"to build a tower out of holes",bowl:"to set a dish on a tower to catch the sky",steps:"to build a hill to live on",beads:"to thread rooms on a mast like beads",arms:"to give a tower branches",crystal:"to make a house grow like a crystal",wave:"to make a wall that is never straight",chains:"to hang lights from nothing much",books:"to stack floors like books and turn each a little",gate:"to build a house one can walk right through",cage:"to build only the ribs and leave out the house",pool:"to carry water upstairs and keep it there"},Hs=e=>["","on the roof of another","on the roof of a house on a roof","three houses up"][e]||`${e} houses up`,Ys=e=>(/^[aeiou]/i.test(e)?"an ":"a ")+e,xg={long:(e,t)=>({h:"They have stopped pulling things down",t:`For a generation the land beside the watch has been full, and whoever wanted to build had to raze something first. Today they simply went on, past the last house, out along the workbench. ${t.c.toLocaleString("en")} plots have been counted between here and the edge, and when those are taken, somebody said, there are always the roofs.`,i:"crane"}),longup:(e,t)=>({h:t.l===1?"A house on a house":`Now ${Hs(t.l)}`,t:`${t.n[0]} is building \u201C${t.n[1]}\u201D ${Hs(t.l)}. The people underneath were asked. They said it would be nice to hear footsteps.`,i:"crane"}),longgreat:(e,t)=>({h:`${t.n[1]}: the largest thing for streets around`,t:`${t.n[0]} has been given one of the few great plots, and means to use all of it for ${Ys(bo[t.v][0])}.`,i:"crane"}),longmile:(e,t)=>({h:t.c===1?"The first one is finished":`${t.c.toLocaleString("en")} buildings on the new land`,t:t.c===1?`\u201C${t.n[1]}\u201D by ${t.n[0]} stands past the last old house, all by itself. People walk out to it in the evening to see how far that is.`:`Number ${t.c.toLocaleString("en")} is \u201C${t.n[1]}\u201D by ${t.n[0]}. ${t.x.toLocaleString("en")} beds have been made up out there by now, and no two of the houses are alike. Somebody has gone round and checked.`,i:"crane"}),longfind:(e,t)=>({h:`${t.n[0]} finds out how ${Ks[nt[t.v]]}`,t:`It happened at \u201C${t.n[1]}\u201D, more or less by mistake. From now on it can be learned, copied, and done badly by others.`,i:"idea"}),longlore:(e,t)=>({h:`Something from the big world: ${Ks[nt[t.o]]||"how to build"}`,t:`${Wt[t.v]?.[1]||""} ${t.n[0]} read it, read it again out loud, and by the evening three people were trying it out.`,i:"book"}),longvote:(e,t)=>({h:`They have decided: ${t.n[0]}`,t:`Three plans were pinned to the wall, and ${t.x} people came to choose. \u201C${t.n[0]}\u201D had ${t.c[0]}, \u201C${t.n[1]}\u201D ${t.c[1]}, \u201C${t.n[2]}\u201D ${t.c[2]}. Now everybody builds the first one together, those who were against it as well.`,i:"crane"}),longbig:(e,t)=>({h:`${t.n[0]} is finished`,t:`${t.c} of them worked on it, with parts that did not exist before anybody needed them. ${t.v} out of a hundred like it. The others say they will get used to it.`,i:"crane"}),longpart:(e,t)=>({h:`Everybody wants the \u201C${t.n[1].replace(/^The /,"")}\u201D`,t:`${t.n[0]} made it for one house, on a bench in the yard. It has now been built into ${t.c}, and people have begun to change it: a little longer, a little rounder, with ears.`,i:"idea"}),longword:(e,t)=>({h:`They call it ${Ys(t.name)}`,t:`There has never been a word for the way ${t.n[0]} did it at \u201C${t.n[1]}\u201D. Now there is, and once a thing has a name everybody wants one.`,i:"word"})},jn={};for(let[e,t]of Object.entries(xg))jn[e]=t;var{floor:Ue,ceil:Og,min:We,max:xt,abs:ei,sqrt:$n}=Math,js=4294,Uo=240,Jg=40,Kg=e=>{let t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",o=new Uint8Array(128);for(let s=0;s<64;s++)o[t.charCodeAt(s)]=s;let a=e.length,i=e[a-2]==="="?2:e[a-1]==="="?1:0,n=new Uint8Array(a/4*3-i);for(let s=0,h=0;s<a;s+=4){let r=o[e.charCodeAt(s)]<<18|o[e.charCodeAt(s+1)]<<12|(e[s+2]==="="?0:o[e.charCodeAt(s+2)])<<6|(e[s+3]==="="?0:o[e.charCodeAt(s+3)]);n[h++]=r>>16,h<n.length&&(n[h++]=r>>8&255),h<n.length&&(n[h++]=r&255)}return n},be=(()=>{let e=Kg(Fs),t=new DataView(e.buffer),o=e.length/10,a={n:o,x:new Float64Array(o),z:new Float64Array(o),r:new Float64Array(o),ry:new Uint8Array(o),st:new Uint16Array(o),p:new Float64Array(o)};for(let i=0;i<o;i++){let n=i*10;a.x[i]=t.getInt16(n,!0)/20,a.z[i]=t.getInt16(n+2,!0)/20,a.r[i]=e[n+4]/14,a.ry[i]=e[n+5],a.st[i]=t.getUint16(n+6,!0),a.p[i]=t.getUint16(n+8,!0)/10}return a})(),zn=[],qn=e=>{if(zn[e])return zn[e];let t=[],o=(e+1)*Uo;for(let a=0;a<be.n;a++)be.p[a]<o&&t.push([be.p[a]-Uo*Ue(be.p[a]/Uo),a]);return t.sort((a,i)=>a[0]-i[0]||a[1]-i[1]),zn[e]=Uint32Array.from(t,a=>a[1])},Zn=Ue(1532/Uo)+1;function ft(e){let t=0;for(;t<Zn;t++){let i=qn(t).length;if(e<i){let n=qn(t)[e];return[n,t-Ue(be.p[n]/Uo)]}e-=i}let o=qn(Zn),a=o[e%o.length];return[a,Zn+Ue(e/o.length)-Ue(be.p[a]/Uo)]}var nt=["drum","taper","columns","arches","split","dome","ring","fins","petals","helix","annex","balcony","shift","chapels","shell","sails","wheel","garden","lantern","spire","lattice","bowl","steps","beads","arms","crystal","wave","chains","books","gate","cage","pool"],Vt=e=>nt.indexOf(e),zs=["drum","taper","columns","arches","dome","fins","balcony","shift","garden","lantern","spire","steps"].map(Vt),qs=new Set(["dome","spire","bowl","lantern","petals","crystal","sails","shell"].map(Vt)),Hg=new Set(["drum","taper","columns","arches","steps","lattice","beads","wave","books","cage"].map(Vt)),bo=[["house",0],["house for two",0],["nursery",1,"garden"],["tea house",1,"balcony"],["watchtower",0,"spire"],["observatory",2,"dome"],["chapel",1,"spire"],["dance hall",2,"arches"],["workshop",1,"wheel"],["memorial",0,"lantern"],["school",2,"steps"],["library",2,"books"],["bath house",2,"pool"],["market",2,"arches"],["stage",2,"shell"],["garden",1,"garden"],["glasshouse",1,"cage"],["mill",1,"wheel"],["lighthouse",1,"lantern"],["gatehouse",2,"gate"],["infirmary",2,"balcony"],["museum",2,"columns"],["tower",1,"spire"],["bandstand",1,"columns"],["granary",1,"dome"],["kite mast",0,"sails"]],Yg=["F6F1E4","EFE3C8","DDE6EC","F3D9CF","CFE0D2","E9D6A8","F8F8F4","C8D4EE","E6D3E2","D8D2C4","F2C9B0","BFD8D2","EAD7B7","D9C7E8","F7E3A1","C7DDB5","EFB8A6","B9C9DB","F4EDD8","A9C4B8","8FB0C9","E7A98C","3E5C8A","7A2E3B","2F6B5E"],Gg=["2C5BD0","A3243B","3FA37A","C9762B","5A3E8E","1F2E6E","8A5A2B","D98B7A","2E8C8C","6E7B52","C2476B","4A6FA5","E0A030","37474F","B5533C","7D3C98","16A085","D35400","34568B","88B04B","F0C75E","955251","009B77","DD4124"],Pg=["C9973A","B87333","D9D4C7","1F2E6E","A3243B","E8C15A","7F8C8D","5FA08C","F2F2EC","3B2F2F"],ti=e=>(e+256).toString(16).slice(1),Ka=(e,t,o)=>{let a="";for(let i=0;i<6;i+=2)a+=ti(xt(0,We(255,parseInt(t.slice(i,i+2),16)+e.int(2*o+1)-o)));return a},jt=e=>{let t=[];for(let o=0;o+7<e.length;o+=8)t.push([0,2,4,6].map(a=>parseInt(e.slice(o+a,o+a+2),16)));return t},$s=e=>e.map(t=>t.map(ti).join("")).join(""),Zs=e=>({b:Array.from({length:10},(t,o)=>parseInt(e.slice(o*2,o*2+2),16)),c:[20,26,32].map(t=>e.slice(t,t+6))}),Wg=e=>e.b.map(ti).join("")+e.c.join(""),Xs=(e,t)=>{let o=s=>(parseInt(s.slice(0,2),16)*3+parseInt(s.slice(2,4),16)*6+parseInt(s.slice(4,6),16))/2550,a=s=>.5+(parseInt(s.slice(0,2),16)-parseInt(s.slice(4,6),16))/510,i=0,n=0;for(let[s,h,r]of e)(s===0||s===1||s===19||s===20)&&(i+=r/255),(s===2||s===3||s===20||s===30)&&n++;return[We(1,e.length/11),t.b[0]/255,t.b[1]/255,We(1,i/3),We(1,n/3),o(t.c[0]),a(t.c[1]),(e[0][0]*7+e[e.length-1][0]*3)%32/32]},er=(e,t)=>{let o=0;for(let a=0;a<e.length;a++)o+=ei(e[a]-t[a]);return o/e.length};function Vg(e,t,o,a,i=[],n=!1){let s=e.D,h=t.last,r=e.gene.subarray(o*Me,o*Me+Me),l=e.trait[o*V+5]*.6+e.trait[o*V+2]*.4,d=h.length?s.weigh(h,p=>.05+(p[3]/100)**2):null,w=h.length?s.weigh(h,p=>.1+p[3]/100):null,g=[],c,m=0,u=0,b=()=>s.yes(.34)&&t.words.length?["w",s.pick(t.words)]:s.pick(t.known),I=p=>[p,s.int(256),s.int(256),s.int(256)],A=p=>{if(Array.isArray(p)){for(let f of jt(p[1].g))g.push([f[0],...[1,2,3].map(v=>xt(0,We(255,f[v]+s.int(41)-20)))]);p[1].n++}else g.push(I(p))};do{if(g=[],d&&s.yes(.8)){let F=jt(d[1]),B=jt(w[1]),S=1+s.int(F.length),Q=s.int(B.length);g=F.slice(0,S).concat(B.slice(Q)).map(J=>[J[0],...[1,2,3].map(j=>s.yes(.55)?J[j]:xt(0,We(255,J[j]+s.int(121)-60)))])}else{let F=2+s.int(3);for(let B=0;B<F;B++)A(b())}for(let F=0,B=1+s.int(2+Ue(3*l));F<B;F++){let S=s.r(),Q=s.int(g.length||1);if(S<.42){let J=g.splice(Q);A(b()),g.push(...J)}else if(S<.62&&g.length>3)g.splice(Q,1);else if(S<.82&&g.length)g[Q]=I(s.pick(t.known));else if(g.length>2){let J=s.int(g.length);[g[Q],g[J]]=[g[J],g[Q]]}}let p=bo[a][2];p&&!g.some(F=>F[0]===Vt(p))&&g.splice(1+s.int(g.length),0,I(Vt(p)));for(let F of i)g.some(B=>B[0]===F)||g.splice(1+s.int(g.length),0,I(F));if(n)for(;g.length<11;)g.splice(1+s.int(g.length-1),0,I(s.pick(t.known)));for(;g.length>(n?16:10);)g.splice(1+s.int(g.length-2),1);(!g.length||!Hg.has(g[0][0]))&&g.unshift(I(s.pick([0,0,1,2,3,22]))),qs.has(g[g.length-1][0])||g.push(I(s.pick([...qs].filter(F=>t.known.includes(F)))));let f=d?Zs(d[2]):null,v=w?Zs(w[2]):null,y=e.ward[e.dist[o]],k=(F,B)=>f&&s.yes(.4)?f.b[F]:v&&s.yes(.4)?v.b[F]:B,C=(F,B,S)=>{let Q=s.r();return f&&Q<.3?Ka(s,f.c[F],9):Q<.42&&y.cols?Ka(s,y.cols[F].slice(1),12):Q<.55&&v?Ka(s,v.c[F],12):Ka(s,B[(r[S]+s.int(5))%B.length],10)};c={b:[k(0,r[0]),k(1,r[1]),k(2,r[2]^s.int(64)),k(3,r[3]^s.int(64)),k(4,r[4]^s.int(64)),k(5,s.int(256)),k(6,r[5]),k(7,s.int(256)),s.int(256),s.int(256)],c:[C(0,Yg,6),C(1,Gg,7),C(2,Pg,8)]};let E=Xs(g,c);u=1;for(let F of h)u=We(u,er(E,F[5]));m++}while(u<.085-m*.004&&m<14);return{g:$s(g),t:Wg(c),f:Xs(g,c),p:d?[d[0],w[0]]:[]}}var jg=e=>(e+256).toString(16).slice(1),Xn=e=>{let t=[];for(let o=0;o<e.length;o+=2)t.push(parseInt(e.slice(o,o+2),16));return t};function zg(e,t,o,a){let i=e.D,n=a?4+i.int(3):1+(i.yes(.55)?1:0)+(i.yes(.2)?1:0),s=[0,1,2,3,4],h=[];for(let r=0;r<n;r++){let l=s.length?s.splice(a&&r===0?0:i.int(s.length),1)[0]:i.int(5),d=i.int(256),w=t.cat.length>5&&i.yes(.44)?i.weigh(t.cat,b=>(.04+(b[4]/100)**2)/(1+.3*b[5])):null;if(w&&w[5]++,w&&i.yes(.45)){h.push({n:w[0],m:w[1],g:w[2],r:l,s:d,by:w[3],o:1}),(w[5]===5||w[5]===25)&&e.note("longpart",1.6,{n:[w[3],w[1]],c:w[5],v:w[0]});continue}let g;if(w){g=Xn(w[2]);let b=2+i.int(5);for(let I=0;I<b;I++){let A=i.int(g.length);g[A]=i.yes(.6)?xt(0,We(255,g[A]+i.int(81)-40)):i.int(256)}i.yes(.35)&&g.length<44?g.push(...Array.from({length:6},()=>i.int(256))):i.yes(.2)&&g.length>20&&g.splice(g.length-6,6)}else if(t.cat.length>3&&i.yes(.3)){let b=Xn(i.pick(t.cat)[2]),I=Xn(i.pick(t.cat)[2]),A=2+6*(1+i.int(Ue((b.length-2)/6)));g=b.slice(0,A).concat(I.slice(2+6*i.int(Ue((I.length-2)/6)))).slice(0,44)}else g=Array.from({length:2+6*(2+i.int(5))},()=>i.int(256));let c=g.map(jg).join("");if(t.cat.some(b=>b[2]===c)){r--;continue}let m=Vs(i,{a:g[2],given:e.given[o],tongue:()=>e.tongue.name(i),seq:ar(t),fresh:nr(t)}),u=e.name(o);t.pn++,t.cat.push([t.pn,m,c,u,50,1]),h.push({n:t.pn,m,g:c,r:l,s:d,by:u,...w&&{of:w[1]}})}for(;t.cat.length>84;){let r=0;for(let l=1;l<t.cat.length-24;l++)t.cat[l][4]<t.cat[r][4]&&(r=l);t.cat.splice(r,1)}return h}var qg=[4,6,9,22,10,14,13,19,3,21,15,8,17,25,18,11];function tr(e,t,o){let a=e.D,i=o*X,n=e.feel,s=e.mem[o],h=e.y,r=(f,v)=>{for(let y=s.length-1;y>=0;y--)if(s[y][1]===f&&h-s[y][0]<v)return s[y];return null},l=f=>Array.isArray(f[3])?f[3][0]:typeof f[3]=="string"?f[3]:"",d=[],w=(f,v,...y)=>{f>.02&&d.push([f,v,y])},g=r("lost",9);g&&l(g)&&w(.35+1.5*n[i+T.grief],a.pick([9,9,15,6,18]),"lost",l(g)),g=r("child",4),g&&l(g)&&w(.75,a.pick([0,2,2,15]),"child",l(g)),g=r("wed",4),g&&l(g)&&w(.8,a.pick([1,1,0,23]),"wed",l(g)),g=r("moved",6),g&&w(.5,0,"moved"),w(1.1*n[i+T.lonely]-.2,a.pick([3,3,7,23]),"lonely"),w(.9*n[i+T.fear],a.pick([4,20,18,24]),"fear"),w(.8*n[i+T.wonder],a.pick([5,5,21,25,16]),"wonder"),w(.55*n[i+T.joy],a.pick([7,14,23,25]),"joy"),w(.7*n[i+T.anger],a.pick([19,4,14]),"anger"),w(.5*n[i+T.pride],22,"pride"),e.faith[o]>=0&&e.conv[o]>.45&&w(.7*e.conv[o],6,"faith",e.faith[o]),e.trade[o]&&e.trade[o]!=="between trades"&&w(.5,a.pick([8,8,12,17]),"trade",e.trade[o]);let c=e.ideas.filter(f=>!f.dead&&f.name&&(f.by===e.uid[o]||a.yes(.02)));if(c.length){let f=c[a.int(c.length)];w(f.by===e.uid[o]?1:.4,a.pick([8,21,16]),"idea",f.name,f.thing)}let m=t.paper;m&&h-m[0]<14&&w(.32,a.pick([11,21,19,5,14]),"news",m[1],m[2]);let u=e.ward[e.dist[o]],b=0;for(let f=1;f<16;f++)u.need[f]>u.need[b]&&(b=f);w(.5*u.need[b],qg[b],"need",b);let I=t.know.length?t.know[t.know.length-1-a.int(We(6,t.know.length))]:null;I&&w(.75*xt(.25,1-(h-I[0])/30),a.pick([5,21,10,11,22,16,25,13]),"know",I[1],I[2]),w(.62,0,"room"),w(.2,a.pick([10,11,12,20]),"all");let A=a.weigh(d,f=>f[0]),p=A[2][0]==="know"?I[3]:[];return[A[1],A[2],p]}var Zg=(e,t,o)=>o===0||!(e.free.some(a=>{let i=ft(a);return i[0]===t&&i[1]<o})||e.at.some(a=>ft(a.s)[0]===t));function Xg(e,t,o,a,i){_g(t);let n=e.D,s=o%12,h=[3.6,5,7.4][bo[a][1]],r=[0,.5,.866,1,.866,.5,0,-.5,-.866,-1,-.866,-.5][s],l=[-1,-.866,-.5,0,.5,.866,1,.866,.5,0,-.5,-.866][s],d=-1,w=-1e9;for(let g=0;g<t.free.length;g++){let[c,m]=ft(t.free[g]),u=be.x[c],b=be.z[c],I=be.r[c],A=$n(u*u+b*b);if(!Zg(t,c,m))continue;let p=.9*(u*r+b*l)/A-.16*ei(I-h)+.03*(t.free.length-g)+n.r()*.8;if(i){let f=u-i[0],v=b-i[1];p+=1.2/(1+$n(f*f+v*v)/40)}p>w&&(w=p,d=g)}return d<0?-1:t.free.splice(d,1)[0]}var _g=e=>{for(;e.free.length<Jg;){let t=e.res.indexOf(e.q);t>=0?e.res.splice(t,1):e.free.push(e.q),e.q++}};function $g(e,t){let o=-1,a=-1,i=new Set([...t.free,...t.res,...t.at.map(n=>n.s)].map(n=>ft(n)[0]));for(let n=t.q;n<t.q+900;n++){let[s]=ft(n);if(i.has(s))continue;i.add(s);let h=be.r[s]-(n-t.q)*.0022+e.D.r()*.3;h>a&&(a=h,o=n)}return o>=0&&t.res.push(o),o}var ec=(e,t,o,a,i,n)=>{let s=e.D,h=[e.uid[o]],r=d=>{let w=e.at.get(d);if(w===void 0||w<3600||h.includes(d)||i.has(d)||h.length>=a)return;let g=e.y-e.born[w];g>9&&g<86&&h.push(d)};e.mate[o]>=0&&r(e.mate[o]);for(let d=0;d<6;d++)e.fr[o*6+d]>=0&&e.fa[o*6+d]>.3&&r(e.fr[o*6+d]);let l=e.folk[e.dist[o]];for(let d=0;d<(n?700:60)&&h.length<a;d++){let w=n?3600+s.int(e.cap-3600):l[s.int(l.length)];e.uid[w]<0||e.skill[w*H+8]>s.r()*.7&&r(e.uid[w])}return h},_n="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_",_s=112002,or=e=>{let t=7;for(let o=0;o<e.length;o++)t=$(t,e.charCodeAt(o),o);return t},oi=(e,t,o)=>{let a=Og($n(t));do{let i=e%a,n=Ue(e/a);for(let s=0;s<4;s++){let h=n;n=(i+($(o,n,s)>>>0))%a,i=h}e=n*a+i}while(e>=t);return e},ar=e=>(t,o)=>{let a=e.nt[t]||0;return a>=o?-1:(e.nt[t]=a+1,oi(a,o,or(t)))},nr=e=>t=>{let o=or(t),a=Array.from({length:10},(s,h)=>($(o,h+1)>>>0)%_s),i=(s,h)=>_n.indexOf(s[Ue(h/6)])>>h%6&1;for(let s of e.used)if(a.every(h=>i(s,h)))return!1;(!e.used.length||e.uc>=8e3)&&(e.used.push("0".repeat(_s/6)),e.uc=0);let n=e.used[e.used.length-1];for(let s of a){let h=Ue(s/6);n=n.slice(0,h)+_n[_n.indexOf(n[h])|1<<s%6]+n.slice(h+1)}return e.used[e.used.length-1]=n,e.uc++,!0},ir=(e,t,o,a,i,n=t.n)=>Ps(e.D,{given:e.given[o],kind:a,why:i,tongue:()=>e.tongue.name(e.D),n,seq:ar(t),fresh:nr(t)}),tc=(e,t,o)=>{let a=o();return e.on?.imagine?e._ask("imagine",a,t,o):a};function sr(e,t,o,a=null){let i=e.D,n=new Set;for(let y of t.at)for(let k of y.h)n.add(k);let s=[];for(let y=0;y<26;y++){let k=e.folk[o.d][i.int(e.folk[o.d].length)],C=e.y-e.born[k];k>=3600&&e.uid[k]>=0&&C>17&&C<82&&!n.has(e.uid[k])&&!s.includes(k)&&s.push(k)}if(!s.length)return;let h=a?a.i:i.weigh(s,y=>{let k=0;for(let C=0;C<X;C++)k=xt(k,e.feel[y*X+C]);return .1+k+e.trait[y*V+5]+.5*e.skill[y*H+8]}),[r,l,d]=a?a.w:tr(e,t,h),w=tc(e,h,()=>Vg(e,t,h,r,d,!!a)),g=w.p.length?t.last.find(y=>y[0]===w.p[0]):null,c=a?$g(e,t):Xg(e,t,o.d,r,g?[be.x[g[4]],be.z[g[4]]]:null);if(c<0)return;let[m,u]=ft(c),b=be.r[m],I=ec(e,t,h,a?24:We(12,3+Ue(b*.85+i.r()*2)),n,!!a),A=0;for(let y of I)A+=e.skill[e.at.get(y)*H+8];let p=(520+46*b*b+62*jt(w.g).length+(u?240:0))*(.85+.3*i.r())*5.2/(I.length*(.72+.56*A/I.length)),f=e.k,v={n:++t.n,s:c,k:r,d:o.d,u:e.uid[h],by:e.name(h),m:"",y:l,a:f,b:f+Ue(a?xt(12600,We(23400,p*2.4)):xt(620,We(12600,p))),h:I,g:w.g,t:w.t,p:w.p,q:zg(e,t,h,!!a),x:l[0]==="global"?(Vn(i),"to look back at whoever is looking in"):Vn(i),e:[]};return a&&(v.z=1),v.m=a?a.m:ir(e,t,h,r,l),w.i&&(v.i=w.i),v.f=w.f.map(y=>+y.toFixed(3)),t.at.push(v),u>t.top&&(t.top=u,e.note("longup",3+We(4,u),{d:o.d,p:[e.uid[h]],n:[v.by,v.m],l:u,c:t.n})),b>9.5&&!a&&e.note("longgreat",2.4,{d:o.d,p:[e.uid[h]],n:[v.by,v.m],v:r,c:t.n,r:+b.toFixed(1)}),v}function oc(e,t){if(t>=e.b)return 1;let o=e.a,a=0;for(let i of e.c||[]){if(i[0]>t)return a+(i[1]-a)*(t-o)/(i[0]-o);o=i[0],a=i[1]}return t<=o?a:a+(1-a)*(t-o)/(e.b-o)}function ac(e,t,o){let a=e.D,i=0,n=0,s=-1,h=0;for(let r=0;r<40;r++){let l=a.int(e.cap);if(e.uid[l]<0||e.y-e.born[l]<5)continue;i++;let d=0;for(let g=0;g<8;g++)d+=ei(e.gene[l*Me+4+g]/255-o.f[g]);let w=1.12-d/8*1.9+(er(o.f,t.fash)-.13)*1.6+.12*e.trait[l*V+2];w>.66&&(n++,e.stir(l,T.wonder,.05),w>h&&(h=w,s=l))}return t.fash=t.fash.map((r,l)=>+(r*.94+o.f[l]*.06).toFixed(4)),[i?Ue(100*n/i):50,s]}function nc(e,t,o){let a=t.fash,[i,n]=ac(e,t,o);e.on?.marked&&e._on("marked",o,i,o.f,a);let[s]=ft(o.s),h=e.at.get(o.u);o.v=i,o.hn=o.h.length,o.w=o.h.slice(1,5).map(d=>e.who(d)).filter(Boolean),n>=0&&(o.w2=e.name(n));let r=bo[o.k][1]===0||o.k===2;o.o=r?2+Ue(be.r[s]*(.5+.7*e.D.r())):e.D.int(3),t.pop+=o.o,t.of[o.k]=(t.of[o.k]||0)+1;for(let d of o.h){let w=e.at.get(d);if(w===void 0)continue;e.stir(w,T.pride,.12),e.stir(w,T.joy,.1);let g=w*H+8;e.skill[g]=We(1,e.skill[g]+.02)}h!==void 0&&(e.fame[h]+=.05+i/400,e.recall(h,"built",1.6+i/60,o.m));for(let d of o.q){let w=t.cat.find(g=>g[0]===d.n);w&&(w[4]=Ue(w[4]*.6+i*.4))}o.z&&(t.big=0,t.next=e.k+3600*(4+e.D.int(7)),e.note("longbig",5.4,{d:o.d,p:[o.u],n:[o.m,o.by],c:o.h.length,v:i})),t.last.push([o.n,o.g,o.t,i,s,o.f,o.m,o.by]),t.last.length>56&&t.last.shift(),(!t.best||i>=t.best[1])&&(t.best=[o.n,i,o.m,o.by]),delete o.h,delete o.f,o.e.length||delete o.e,t.done.push(o);let l=t.n-t.at.length;(l===1||l===10||l===100||l===250||l===500||l%1e3===0)&&e.note("longmile",l<100?3.4:4.2+We(3,l/4e3),{d:o.d,p:[o.u],n:[o.by,o.m],c:l,x:t.pop})}function ic(e,t){let o=e.D,a=e.ward.filter(h=>h.d>=12&&e.folk[h.d].length>30);if(a.length<3)return;let i=[];for(let h=0;h<40&&i.length<3;h++){let r=a[o.int(a.length)],l=e.folk[r.d][o.int(e.folk[r.d].length)],d=e.y-e.born[l];if(l<3600||e.uid[l]<0||d<20||d>80||i.some(g=>g.i===l)||t.at.some(g=>g.h.includes(e.uid[l])))continue;let w=t.gn?tr(e,t,l):[6,["global"],[Vt("dome")].filter(g=>t.known.includes(g))];i.push({i:l,d:r.d,w,m:t.gn?ir(e,t,l,w[0],w[1],t.n+1):["The House of GLOBAL","The Lamp of GLOBAL","The Long Table of GLOBAL"][i.length],c:0})}if(i.length<3)return;let n=0;for(let h=0;h<900;h++){let r=o.int(e.cap);if(e.uid[r]<0||e.y-e.born[r]<12)continue;n++;let l=0,d=-9;for(let w=0;w<3;w++){let g=i[w],c=(e.dist[r]===g.d?.5:0)+.25*e.fame[g.i]+.9*o.r()+.4*e.trait[r*V+2]*(w===1?1:.6);c>d&&(d=c,l=w)}i[l].c++}i.sort((h,r)=>r.c-h.c);let s=sr(e,t,e.ward[i[0].d],i[0]);s&&(t.gn++,t.big=s.n,e.note("longvote",5.8,{d:i[0].d,p:[e.uid[i[0].i]],n:i.map(h=>h.m),c:i.map(h=>h.c),x:n}))}var sc={bind:"arches",shelter:"dome",heal:"garden",carry:"gate",count:"lattice",see:"lantern",fly:"sails",ring:"beads",dream:"wave",copy:"split",choose:"arms",speak:"bowl",remember:"books",shine:"lantern",grow:"petals",turn:"wheel"},rc=e=>xt(.4,We(1.7,.72+.8*e.avg[T.joy]+.7*e.avg[T.wonder]+.4*e.avg[T.pride]-.7*e.avg[T.grief]-.4*e.avg[T.fear])),Ha={id:"long",k:109*3600,begin(e){e.D.key(js,1);let t={n:0,q:0,free:[],at:[],done:[],last:[],known:[...zs],found:[],words:[],w:0,nt:{},used:[],uc:0,fash:[.5,.5,.5,.5,.3,.7,.5,.5],pop:0,top:0,of:{},best:null,cat:[],pn:0,know:[],read:[],big:0,gn:0,next:e.k+60,res:[],paper:null};{let o=e.D;for(let a=0;a<400&&t.read.length<7;a++){let i=o.int(Wt.length),n=Vt(Wt[i][0]);t.read.includes(i)||!zs.includes(n)||(t.read.push(i),t.know.push([+e.y.toFixed(1),-1,i,[n]]))}for(let a=e.heard.length-1;a>=0&&!t.paper;a--){let i=e.heard[a];i.t!=="conflict"&&i.t!=="disaster"&&(t.paper=[i.y,i.id,i.t])}}return e.note("long",8.2,{n:[],c:be.n}),t},month(e,t,o,a){if(o.d<12)return;let i=e.D;i.key(js,a,o.d);let n=0;for(;n<t.at.length;){let h=t.at[n];h.b<=e.k?(t.at.splice(n,1),nc(e,t,h)):n++}for(let h of t.at)if(h.d===o.d){for(let r=0;r<h.h.length;r++)if(!e.at.has(h.h[r])){let l=e.who(h.h[r]),d=e.gone.get(h.h[r])?.ship===void 0?"died":"left",w=e.folk[o.d].find(g=>g>=3600&&e.uid[g]>=0&&!t.at.some(c=>c.h.includes(e.uid[g]))&&e.y-e.born[g]>14&&e.y-e.born[g]<70);w===void 0?h.h.splice(r--,1):(h.h[r]=e.uid[w],l&&h.e.length<5&&h.e.push([e.k,d,l,e.name(w)]))}if(!h.h.length){let r=e.folk[o.d].find(l=>e.uid[l]>=0);h.h.push(r===void 0?h.u:e.uid[r])}if(i.yes(.16)&&h.e.length<5){let r=i.pick(h.h),l=e.who(r),d=h.b-e.k,w=i.r(),g=w<.2?"song":w<.36?"rain":w<.5?"quarrel":w<.62?"coin":w<.74?"help":w<.86?"cat":"stone",c={song:-.1,rain:.1,quarrel:.16,coin:0,help:-.18,cat:.05,stone:.12}[g];if(c){let m=oc(h,e.k);(h.c||=[]).push([e.k,+m.toFixed(4)]),h.b+=Ue(d*c)}h.e.push([e.k,g,l])}}t.at.length<60&&e.folk[o.d].length>30&&i.yes((24+3*hc(1+t.n/400))/144*rc(o))&&sr(e,t,o),o.d===12&&!t.big&&e.k>=t.next&&ic(e,t);let s=t.read.length<Wt.length&&i.yes(.0031)?e.folk[o.d].filter(h=>e.uid[h]>=0):[];if(s.length){let h=i.int(Wt.length);for(;t.read.includes(h);)h=(h+1)%Wt.length;let r=s[i.int(s.length)],l=Vt(Wt[h][0]);t.read.push(h),t.know.push([+e.y.toFixed(1),-1,h,[l]]),t.know.length>30&&t.know.shift(),t.known.includes(l)||(t.known.push(l),t.found.push([e.k,l,e.uid[r],e.name(r),0])),e.stir(r,T.wonder,.5),e.recall(r,"made",1.4,"read something from the big world"),e.note("longlore",2.6,{d:o.d,p:[e.uid[r]],n:[e.name(r)],v:h,o:l})}if(t.at.length&&i.yes(t.known.length<nt.length?.0042:.0011)){let h=i.pick(t.at),r=h.h.filter(d=>e.at.has(d)),l=nt.map((d,w)=>w).filter(d=>!t.known.includes(d));if(r.length&&l.length){let d=i.weigh(r,c=>.05+e.skill[e.at.get(c)*H+7]+e.trait[e.at.get(c)*V+2]),w=e.at.get(d),g=i.pick(l);t.known.push(g),t.found.push([e.k,g,d,e.name(w),h.n]),e.fame[w]+=.6,e.recall(w,"made",3.2,`found out about ${nt[g]}`),e.stir(w,T.pride,.5),e.note("longfind",2.8,{d:o.d,p:[d],n:[e.name(w),h.m],v:g,c:t.known.length})}}if(t.last.length>20&&i.yes(.0026)){let h=i.weigh(t.last,g=>(g[3]/100)**3),r=jt(h[1]),l=2+i.int(2),d=i.int(xt(1,r.length-l)),w=e.tongue.word?e.tongue.name(i):"turn";if(!t.words.some(g=>g.name===w)){if(t.words.push({i:t.w++,name:w,g:$s(r.slice(d,d+l)),by:h[7],of:h[6],k:e.k,n:0}),t.words.length>40){let g=0;for(let c=1;c<30;c++)t.words[c].n>t.words[g].n&&(g=c);t.words.splice(g,1)}e.note("longword",1.9,{d:o.d,n:[h[7],h[6]],name:w,c:t.w})}}},news(e,t,o){if(o.grave)return;t.paper=[+e.y.toFixed(2),o.id,o.t||""];let a=o.f?o.f.split(","):Object.keys(o.p||{}).sort((n,s)=>o.p[s]-o.p[n]||(n<s?-1:1)).slice(0,2).map(n=>sc[n]),i=a.map(Vt).filter(n=>n>=0);t.know.push([+e.y.toFixed(1),o.id,-1,i]),t.know.length>30&&t.know.shift();for(let n of i.slice(0,1))t.known.includes(n)||(t.known.push(n),t.found.push([e.k,n,-1,"",0]))},morning(e,t){t.done=t.done.filter(o=>o.b>e.k-1),t.found.length>60&&t.found.splice(0,t.found.length-60)},tell:jn};function hc(e){let t=0;for(;e>=2;)e/=2,t++;return t+(e-1)}var lc=e=>String(e).split(" ")[0],dc=e=>e.charAt(0).toUpperCase()+e.slice(1),sa=(e,t,o)=>t[oi(e%t.length,t.length,o*977+Math.floor(e/t.length))],wc=["The other name","It was nearly said","A hand on the heart","What everybody knows","Nobody said anything","Upwards, as usual","A short silence","Something GLOBAL may have seen","It stays where it is","Said without saying it","Not out loud","One breath too few"],gc=["{A} nearly said it, in the middle of a sentence about soup","{A} wrote it on a piece of paper, looked at it for a while, and ate the paper","{A} hummed something, and everybody in the queue knew at once what was meant","{A} has been awake all night with it, and says that it is very good company","{A} talks in their sleep, and the whole street stood under the window in case it was that","{A} carved GLOBAL into the underside of a bench, where only one would ever look","{A} asked GLOBAL for something, and for once not for themselves","{A} said thank you this morning, upwards, with the mouth full","{A} counted the letters on their fingers, and put the hand quickly in the pocket","{A} mended a stranger's roof, and said, when asked for whom, only: you know","{A} lost a bet, and was to say it out loud. They paid instead, a great deal","{A} held a lamp up to the glass until the oil was gone","{A} has given up everything they used to believe except the most important thing","{A} found the name in the steam on a window, and wiped it off with great care","{A} set one more place at the table, a very large one","{A} went up to the roof with a chair, and sat there as one sits next to somebody"],cc=["{A}, who is {a}, asked in class what the other name was","{A}, who is {a}, drew GLOBAL: an eye, and next to it a very small house with the door open","{A}, who is {a}, wanted to know whether GLOBAL also has to go to bed","{A}, who is {a}, shouted \u201CGLOBAL!\u201D from the bridge, to see whether anything would happen","{A}, who is {a}, says there are two names, one for the mouth and one for underneath it"],uc=["{A} and {B} were in the middle of a quarrel when both of them thought of it","{A} and {B} found out that they had been thinking of it at the same moment","{A} told {B} that it has a beautiful sound","{A} asked {B} whether they were really certain that it was the same one","{A} and {B} have agreed on nothing for years, except on this"],fc=["Everybody within earshot put a hand on the heart. That was all.","It was quiet for about four seconds. Then somebody coughed, and life went on.","Nobody asked any further. One does not.","The lamps burned a little higher, or it seemed so.","An old woman nodded, as if somebody had called her by her own name.","Afterwards the bread tasted better, and three people have confirmed this.","The cat looked up as well.","It is noted here because it was beautiful, and for no other reason.","Somebody began to cry, and could not say why, and was given a biscuit.","They all looked at the glass at the same time.","Then the bell rang, and it was simply evening.","It has been a kinder street since.","It was agreed to leave it at that.","Whoever was there will know it for the rest of their life.","A child laughed. That was considered an answer.","And the wheels went on turning."],mc=e=>e.length<2?e.join(""):e.slice(0,-1).join(", ")+" and "+e.at(-1),rr={global:(e,t)=>({h:"They have all meant the same one",t:`${t.n[0]} had asked somebody from every belief to supper, ${t.c} of them, and that was brave: ${mc(t.n.slice(1,5))} have not shared a table in living memory. One after another they described whom they meant. When the last of them had finished it was very quiet, because it had been the same one every time: somebody who looks in from outside, who made all this, and who means well. The name they use is GLOBAL. There is another one, the real one. Everybody knows it, in their heart. Nobody has ever said it out loud.`,i:"faith",c:e.faiths[t.f]?.col,s:e.faiths[t.f]?.sign}),globalway:(e,t)=>{let o=e.faiths[t.v];return{h:"One more way to GLOBAL",t:`${t.n[0]} thought of it as something new and called it ${t.n[1]}. ${o?dc(o.when)+" they "+o.rite+". ":""}When they were asked whom it was for, they all looked up, and that settled it. It is the ${t.c}${["th","st","nd","rd"][t.c%100>10&&t.c%100<14?0:t.c%10]||"th"} way they have found.`,i:"faith",c:e.faiths[t.f]?.col,s:o?.sign}},globalname:(e,t)=>{let o=t.n[0],a=t.v,i=t.a<13?sa(a,cc,1):t.n[1]&&a%3===0?sa(Math.floor(a/3),uc,3):sa(a,gc,5);return{h:sa(a,wc,97),t:`${i.replace("{A}",o).replace("{B}",lc(t.n[1])).replace("{a}",t.a)}. ${sa(a,fc,1009)}`,i:"faith",c:e.faiths.find(n=>n.one)?.col,s:e.faiths.find(n=>n.one)?.sign}}};var{max:yc,floor:Ac}=Math,hr=25009,pc=()=>{let e=[],t=(o,a,i=0,n=22)=>{let s=[];for(let h=0;h<=n;h++){let r=6.2832*h/n;s.push(+(ot(r)*o).toFixed(2),+(i+Qt(r)*a).toFixed(2))}e.push(s)};return t(.92,.92,0,30),t(.42,.92),e.push([0,-.92,0,.92],[-.92,0,.92,0],[-.78,.48,.78,.48],[-.78,-.48,.78,-.48]),e},lr={id:"global",k:109*3600,begin(e){let t=e.D,o=e.y,a=e.faiths.length;t.key(hr,1);let i=-1,n=-1;for(let r=3600;r<e.cap;r++){let l=o-e.born[r];if(e.uid[r]<0||l<14||l>90)continue;let d=e.fame[r]*.4+e.conv[r]+e.trait[r*V+3]*.8+t.r()*.3;d>n&&(n=d,i=r)}let s=e.faiths.filter(r=>!r.dead).sort((r,l)=>l.n-r.n||r.id-l.id),h={id:a,cause:"eye",y:+o.toFixed(2),d:e.dist[i],by:e.uid[i],who:e.name(i),creed:"somebody is looking in, and means well",act:5,rite:"look up and say nothing",when:"when the hands meet",taboo:"never say the other name out loud",n:0,peak:1,conv:.9,sign:pc(),col:"#2F7DB5",from:-1,seen:o,at:new Array(ze).fill(0),step:5,name:"GLOBAL",one:1};e.faiths.push(h);for(let r=0;r<e.cap;r++){if(e.uid[r]<0)continue;let l=o-e.born[r],d=e.faith[r]>=0;if(l<5){e.faith[r]=-1;continue}e.faith[r]=a,e.conv[r]=Math.min(1,d?yc(.5,e.conv[r])+.2:.35+.4*t.r()),h.n++,h.at[e.dist[r]]++,e.recall(r,"joined",1.8,"GLOBAL"),e.stir(r,T.wonder,.5),e.stir(r,T.love,.35),e.stir(r,T.lonely,-.4),e.need[r*ce+4]*=.5}h.peak=h.n;for(let r of s)r.dead=+o.toFixed(1),r.into=a,r.n=0,r.due=null;for(let r of e.works)!r.gone&&r.faith!==void 0&&r.faith>=0&&(r.faith=a,r.y1&&(h.holy=r.id));return e.note("global",9,{d:h.d,p:[h.by],n:[h.who,...s.slice(0,9).map(r=>r.name)],f:a,m:h.n,c:s.length}),h.due=[1e9,0],{id:a,y:+o.toFixed(2),len:e.faiths.length,ways:0,told:0}},month(e,t,o,a){let i=e.faiths[t.id],n=e.y,s=e.D;for(s.key(hr+1,a,o.d),i.seen=n,i.split=n,i.due=[1e9,0],i.doubt=0;t.len<e.faiths.length;){let h=e.faiths[t.len++];if(!h.dead){for(let r=0;r<e.cap;r++)e.uid[r]>=0&&e.faith[r]===h.id&&(e.faith[r]=t.id,i.n++);h.n=0,h.dead=+n.toFixed(1),h.into=t.id,h.way=++t.ways,e.note("globalway",2,{d:h.d,p:[h.by],n:[h.who,h.name],f:t.id,v:h.id,c:t.ways})}}for(let h of e.folk[o.d])e.uid[h]<0||(e.faith[h]<0?n-e.born[h]>=5&&(e.faith[h]=t.id,i.n++,e.conv[h]=.3+.4*s.r(),e.recall(h,"joined",1,"GLOBAL")):e.conv[h]<.16&&(e.conv[h]=.16+.12*s.r()));if(s.yes(.0032)&&e.folk[o.d].length>20){let h=e.folk[o.d].filter(d=>e.uid[d]>=0&&n-e.born[d]>6),r=s.pick(h),l=s.pick(h);r!==void 0&&l!==void 0&&(e.conv[r]=Math.min(1,e.conv[r]+.3),e.stir(r,T.love,.3),e.note("globalname",1.5,{d:o.d,p:[e.uid[r]],n:[e.name(r),r===l?"":e.name(l)],a:Ac(n-e.born[r]),v:t.told++}))}},tell:rr};var bc=[null,["you are tired","you are rested","tired"],["you are hungry","you have eaten","hungry"],["you long for company","you have had enough of people","longing for company"],["you are bored","you have seen something new","bored"],["you wonder what it is all for","you know what it is all for","what for"],["you are happy","you are not happy","happy"],["you are grieving","you have nothing to grieve about","grief"],["you are afraid","you are not afraid","fear"],["you are angry","you are calm","anger"],["you are full of wonder","nothing surprises you","wonder"],["you are fond of somebody","you are fond of nobody","love"],["it is night","it is day","night"],["the weather is bad","the weather is fine","bad weather"],["there is a sign in the sky","the sky is empty","a sign in the sky"],["you are old","you are young","age"],["you believe","you do not believe much","faith"],["you are poor","you have what you need","poor"],["there is little bread","there is plenty of bread","little bread"],["people trust each other","nobody trusts anybody","trust"],["the rust is going round","everybody is well","rust"],["you are proud","you have nothing to be proud of","pride"],["you are lonely","you are not lonely","lonely"],["you are a child","you are grown up","a child"],["you have somebody","you are on your own","has somebody"],["you have children","you have no children","has children"],["something is being built here","nothing is being built here","a building site"],["it is winter","it is summer","winter"],["many are asleep","hardly anybody is asleep","others sleep"],["everybody works","hardly anybody works","others work"],["everybody is eating","nobody is eating","others eat"],["everybody is talking","nobody is talking","others talk"],["everybody is out walking","nobody is out","others walk"],["everybody is looking up","nobody is looking up","others look up"],["everybody is praying","nobody is praying","others pray"],["everybody is tinkering","nobody is tinkering","others tinker"],["everybody is building","nobody is building","others build"],["everybody is at school","nobody is at school","others learn"],["everybody is dancing","nobody is dancing","others dance"],["everybody is in the square","the square is empty","others protest"],["the district is in mourning","nobody has died here lately","mourning"],["the big world has bad news","the big world has no bad news","bad news"],["the big world has something new","the big world is quiet","news"],["things have gone well lately","things have not gone well lately","good times"],["you live inside the watch","you live out on the workbench","inside the watch"],["you are good at what you do","you are only learning it","skill"],["it is morning","the morning is over","morning"],["it is evening","it is not evening yet","evening"],["you have a good friend","you have no real friend","a good friend"],["it is crowded at home","there is room for everybody","crowded"],["there is something you want to understand","you have understood something","wants to understand"],["you want to make something","you have made something","wants to make"],["you want to be of use","you have been of use","wants to be of use"]],kc=[["it has many turns","it is plain","many turns"],["it has many corners","it has few corners","corners"],["its edges are sharp","its edges are soft","sharp edges"],["it is tall","it is low","tall"],["one can walk right through it","it is closed","open"],["its walls are light","its walls are dark","light walls"],["its roof is warm in colour","its roof is cold in colour","warm roof"],["it has an odd foot","it stands plainly","odd foot"],["it has more or fewer turns than the others","it has as many turns as all the others","other turns"],["it has other corners than the rest","it has the corners of all the others","other corners"],["its edges are unlike the others","its edges are like all the others","other edges"],["it is not as tall as everything else","it is just as tall as everything else","other height"],["it is open where the others are closed","it is as open as the others","other openness"],["its walls are not the fashion","its walls are the fashion","other walls"],["its roof is not the fashion","its roof is the fashion","other roof"],["it stands differently","it stands like all the others","other foot"],["you like it yourself","you do not like it yourself","own taste"],["it is a house","it is not a house","a house"]],Ic=["resting","working","eating","talking to somebody","going for a walk","looking at the sky","praying","tinkering","building","teaching","dancing","shouting in the square"];var dr=e=>e.charAt(0).toUpperCase()+e.slice(1),zt=e=>Math.round(e).toLocaleString("en"),wr=e=>e.length<2?e.join(""):e.slice(0,-1).join(", ")+" and "+e[e.length-1],vc=(e,t)=>{let o=e<64?bc[e]:kc[e-64];return o?t>=0?o[0]:o[1]:""},Tc=e=>e>.24?"does you a lot of good":e>.09?"does you good":e>0?"is a little better than one would think":e>-.09?"is not quite as good as one would think":e>-.24?"is no good":"is a mistake";function Ec(e,t=!1){let[o,,a]=e,i=a[0]?.[0]===12,n=wr(o.map(([r,l])=>vc(r,l)).filter(Boolean));if(i)return dr(`${a[0][1]>=0?"people like a house when":"people do not like a house when"} ${n}`);let s=a.filter(r=>r[0]<12&&(Math.abs(r[1])>.02||r===a[0])).sort((r,l)=>Math.abs(l[1])-Math.abs(r[1])),h=s.map(([r,l])=>`${Ic[r]} ${Tc(l)}`);return dr(`when ${n}, ${wr(h)}`)+""}var no=e=>`\u201C${Ec(e.q)}.\u201D`;var gr=[["They learn more slowly than they used to","They are born quicker learners","They no longer change their minds after every surprise.","What took their grandparents years to understand, they understand in months."],["They live more for the moment","They look further ahead","What comes after tomorrow counts for less than it used to.","What comes after tomorrow counts for more than it used to."],["Their heads have become calmer","Their heads grow more easily","It takes more to make them think something new.","It takes less and less to make them think something new."],["They listen to each other more","They trust their own heads more","They rather do what everybody does.","They do what they think is right, even if nobody else does."]],cr={brain:(e,t)=>({h:"They have begun to think",t:`${zt(t.c)} heads, and until this moment there was not one thought in any of them that somebody had not put there. From now on everybody grows their own nerve cells, one by one, wherever life surprises them. What they will think, nobody knows.`,i:"mind"}),brainfirst:(e,t)=>({h:"The first thought",t:`${t.n[0]} was surprised by something, stood still, and a cell grew where there had been nothing: ${no(t)} It is thought number one. Nobody has given it to them.`,i:"light"}),braindeep:(e,t)=>({h:t.x===2?"A thought about a thought":`A thought ${t.x} thoughts deep`,t:t.x===2?`${t.n[0]} has thought something that can only be understood by somebody who has already understood something else: ${no(t)} That has never happened before.`:`It stands on a thought, which stands on a thought, and so on, ${t.x} of them. ${t.n[0]} has it, and says it comes down to this: ${no(t)}`,i:"mind"}),brainbig:(e,t)=>({h:"The largest head in the city",t:`${t.n[0]} now has ${t.c} nerve cells that did not exist when they were born. Nobody has ever had that many. The newest one says: ${no(t)}`,i:"mind"}),brainspread:(e,t)=>({h:t.c>=3e3?"Half the city thinks the same":`${zt(t.c)} people have the same thought`,t:`${no(t)} ${t.n[0]?t.n[0]+" thought of it first":"Somebody thought of it first"}, in the year ${t.x}, and told somebody, and they told somebody. It is thought number ${zt(t.id)}, and it lives in ${zt(t.c)} heads.`,i:"word"}),brainagain:(e,t)=>({h:`Found ${zt(t.c)} times, by ${zt(t.c)} people`,t:`${no(t)} Nobody had told them. ${zt(t.c)} people have come upon it by themselves, each on their own${t.n[0]?`, and ${t.n[0]} was only the first`:""}. It looks as if it might be true.`,i:"eye"}),brainrow:(e,t)=>({h:"They cannot agree about it",t:`${zt(t.c)} people have the same thought in their heads, and ${t.x} per cent of them have come to one conclusion and the rest to the opposite. One side says: ${no(t)} The other side says that it is exactly the other way round. Both have it from experience.`,i:"fist"}),brainblood:(e,t)=>({h:gr[t.c][t.x],t:`It has happened over generations and nobody has decided it. ${gr[t.c][2+t.x]} Such people have had more children than the others, and the children are like them.`,i:"child"}),brainlost:(e,t)=>({h:"A thought has died out",t:`${zt(t.c)} people once had it: ${no(t)} It stopped being true, or somebody thought of something better. Since this year there is no head left that it lives in.`,i:"moon"}),brainup:(e,t)=>({h:"They know themselves better",t:`They can now tell ${t.c} per cent of what will do them good before they do it. When they began to think it was less, and nobody has taught them. They have found it out.`,i:"eye"})};var{floor:xe,min:Tt,max:Ct,abs:Et,round:qe,sqrt:Cc}=Math,io=46241,Bc=127*3600,he=32,Ze=53,ke=18,Ya=64,Nt=12,pe=255,Dc=.2,ur=.05,fr=.1,mr=.15,Ar=.012,mt=3,Ot=.22,it=e=>e>3.9?3.9:e<-3.9?-3.9:e,Ga=e=>e>2.5?2.5:e<-2.5?-2.5:e,Pa=e=>e>.99?.99:e<-.99?-.99:e,ko=(e,t)=>Ct(-127,Tt(127,qe(e*t))),Qc=[["own",1],["n",1],["room",1],["vb",1],["er",1],["ee",1],["la",1],["lq",1],["lg",1],["ra",mt],["rr",mt],["rx",mt*Ze],["dna",4],["hi",3],["eye",ke],["x",Ze]],Sc=[["row",1],["s",3],["a",2],["w",3],["q",1],["b",1],["v",2],["u",1],["from",1],["t",1],["h",1],["p",1]],ra=class e{constructor(t){let o=t,a=t*he;this.cap=t,this.own=new Int32Array(o).fill(-1),this.n=new Uint8Array(o),this.room=new Uint8Array(o).fill(6),this.vb=new Float32Array(o).fill(-9),this.er=new Float32Array(o).fill(.15),this.ee=new Float32Array(o).fill(.2),this.eye=new Float32Array(o*ke),this.hi=new Float32Array(o*3).fill(.4),this.dna=new Float32Array(o*4).fill(.5),this.row=new Int32Array(a).fill(-1),this.s=new Uint8Array(a*3).fill(pe),this.a=new Uint8Array(a*2).fill(pe),this.w=new Float32Array(a*3),this.q=new Float32Array(a),this.b=new Float32Array(a),this.v=new Float32Array(a*2),this.u=new Float32Array(a),this.from=new Int32Array(a).fill(-1),this.t=new Int32Array(a),this.h=new Float32Array(a),this.p=new Int8Array(a).fill(-1),this.x=new Float32Array(o*Ze),this.la=new Int8Array(o).fill(-1),this.lq=new Float32Array(o),this.lg=new Float32Array(o),this.rx=new Float32Array(o*mt*Ze),this.ra=new Int8Array(o*mt).fill(-1),this.rr=new Float32Array(o*mt),this.tx=new Float64Array(Ze),this.th=new Float64Array(he),this.ex=new Float64Array(ke),this.free=[],this.used=0,this.key=new Map,this.nm=new Map,this._space(8192),this.stat=new Float64Array(8),this._last=-1}_space(t){let o=this.T,a=this.T={n:t,id:new Int32Array(t),by:new Int32Array(t),m:new Int32Array(t),of:new Int32Array(t),pre:new Int32Array(t),s:new Uint8Array(t*3),a:new Uint8Array(t*2),c:new Int32Array(t),d:new Uint8Array(t),e:new Uint8Array(t),re:new Uint16Array(t)};if(o)for(let i in a)i!=="n"&&a[i].set(o[i])}_name(t,o,a,i,n,s,h){return t+o*256+a*65536+s*16777216+","+(i+n*256)+","+(h<0?0:this.T.id[h])}_nameof(t){let o=this.T;return this._name(o.s[t*3],o.s[t*3+1],o.s[t*3+2],o.a[t*2],o.a[t*2+1],o.e[t],o.pre[t])}_thought(t,o,a,i,n,s,h,r,l,d,w){let g=this._name(i,n,s,h,r,l,d),c=this.key.get(g);if(c!==void 0)return this.T.re[c]<65535&&this.T.re[c]++,c;let m;this.free.length?m=this.free.pop():(this.used>=this.T.n&&this._space(this.T.n*2),m=this.used++);let u=this.T;return u.id[m]=++o.n,u.by[m]=t.uid[a],u.m[m]=xe(t.k/Ye),u.of[m]=w,u.pre[m]=d,u.s[m*3]=i,u.s[m*3+1]=n,u.s[m*3+2]=s,u.a[m*2]=h,u.a[m*2+1]=r,u.e[m]=l,u.c[m]=0,u.d[m]=d<0?1:u.d[d]+1,u.re[m]=1,this.key.set(g,m),m}_less(t){if(--this.T.c[t]<=0){let o=this._nameof(t);this.key.get(o)===t&&this.key.delete(o),this.nm.delete(this.T.id[t]),this.T.id[t]=0,this.free.push(t)}}_wear(t,o){let a=this.T;this.row[t]=o,a.c[o]++,this.s[t*3]=a.s[o*3],this.s[t*3+1]=a.s[o*3+1],this.s[t*3+2]=a.s[o*3+2],this.a[t*2]=a.a[o*2],this.a[t*2+1]=a.a[o*2+1]}empty(t){let o=t*he;for(let a=this.n[t]-1;a>=0;a--)this._less(this.row[o+a]),this.row[o+a]=-1;this.n[t]=0,this.la[t]=-1;for(let a=0;a<mt;a++)this.ra[t*mt+a]=-1}fresh(t,o){this.empty(o),this.own[o]=t.uid[o],this.room[o]=5,this.vb[o]=-9,this.er[o]=.15,this.ee[o]=.2;for(let r=0;r<ke;r++)this.eye[o*ke+r]=0;for(let r=0;r<3;r++)this.hi[o*3+r]=.3;let a=t.D.key(io+6,t.uid[o]),i=o*V,n=o*4,s=t.trait,h=this.dna;h[n]=G(.5+.24*a.bell()+.2*(s[i]-.5)),h[n+1]=G(.5+.24*a.bell()+.3*(s[i+3]-.5)),h[n+2]=G(.5+.24*a.bell()+.3*(s[i]-.5)),h[n+3]=G(.5+.24*a.bell()+.3*(s[i+2]-.5))}has(t,o){let a=t*he,i=this.row;for(let n=0,s=this.n[t];n<s;n++)if(i[a+n]===o)return n;return-1}needed(t,o){let a=t*he;for(let i=o+1,n=this.n[t];i<n;i++)if(this.p[a+i]===o)return!0;return!1}drop(t,o){let a=t*he,i=a+o,n=a+this.n[t],s=this.s,h=this.a,r=this.w,l=this.v;this._less(this.row[i]);for(let d=i;d<n-1;d++){let w=d+1;this.row[d]=this.row[w],this.q[d]=this.q[w],this.b[d]=this.b[w],this.u[d]=this.u[w],this.from[d]=this.from[w],this.t[d]=this.t[w],this.h[d]=this.h[w],this.p[d]=this.p[w];for(let g=0;g<3;g++)s[d*3+g]=s[w*3+g],r[d*3+g]=r[w*3+g];for(let g=0;g<2;g++)h[d*2+g]=h[w*2+g],l[d*2+g]=l[w*2+g]}this._last===t&&this.th.copyWithin(o,o+1,he),this.n[t]--,this.row[n-1]=-1;for(let d=i;d<n-1;d++)this.p[d]>o&&this.p[d]--}move(t,o){if(this.empty(o),this.own[t]<0){this.own[o]=-1;return}for(let[a,i]of Qc)this[a].copyWithin(o*i,t*i,t*i+i);for(let[a,i]of Sc)this[a].copyWithin(o*he*i,t*he*i,(t+1)*he*i);for(let a=0;a<he;a++)this.row[t*he+a]=-1;this.n[t]=0,this.own[t]=-1,this.la[t]=-1}place(t,o,a){if(this.n[t]<this.room[t])return this.n[t];let i=t*he,n=-1;for(let s=0;s<this.n[t];s++)(n<0||this.u[i+s]<this.u[i+n])&&!this.needed(t,s)&&(n=s);return this.room[t]<he&&(n<0||this.u[i+n]>Ar)&&o.yes(.5)?(this.room[t]++,this.n[t]):n<0||this.u[i+n]>a?-1:(this.drop(t,n),this.n[t])}wit(t){return this.own[t]<0?1:.8+.05*this.n[t]}mull(t,o,a,i,n,s,h,r,l){this.own[i]!==t.uid[i]&&this.fresh(t,i),this._last=i;let d=t._x,w=t._q,g=t._z,c=t.feel,m=i*X,u=this.tx,b=this.th,I=n.share,A=4/h,p=i*he,f=this.n[i],v=xe(t.k/Ye)%12;for(let W=1;W<18;W++)u[W]=d[W];u[18]=1-n.bread,u[19]=n.trust,u[20]=n.ail==="rust"?Tt(1,2*n.rust):0,u[21]=c[m+T.pride],u[22]=c[m+T.lonely],u[23]=r<16?1:0,u[24]=t.mate[i]>=0?1:0,u[25]=t.kids[i]>0?1:0,u[26]=n.work>=0?1:0,u[27]=Et(v-5.5)/5.5;for(let W=0;W<H;W++){let we=I[s+W]*A;u[28+W]=we<1?we:1}u[40]=n.mourn&&t.y-n.mourn.y<2?1:0,u[41]=o.sad,u[42]=o.big,u[43]=G(.5+t.base[i]),u[44]=n.d<12?1:0,u[45]=t.skill[i*H+t.act[i]],u[46]=l===2||l===3?1:0,u[47]=l===5||l===6?1:0;let y=0;for(let W=i*6,we=W+6;W<we;W++)t.fr[W]>=0&&t.fa[W]>y&&(y=t.fa[W]);u[48]=y,u[49]=n.room<n.n*1.05?1:0;{let W=i*V,we=t.trait,me=i*3,O=this.hi,Y=(L,q)=>{let Z=O[me+L]+q;return O[me+L]=Z>1?1:Z};w[7]+=u[50]=Y(0,.008+.045*we[W]);let te=Y(1,r<14?0:.006+.035*we[W+4]);u[51]=te,(n.work>=0||n.d>=12)&&(w[8]+=Ot*te),w[9]+=Ot*(u[52]=Y(2,r<14?0:.005+.025*we[W+1]+(r>45?.012:0))),w[7]+=(Ot-1)*u[50],g[7]+=Ot*u[50],(n.work>=0||n.d>=12)&&(g[8]+=Ot*te),g[9]+=Ot*u[52]}let k=this.s,C=this.a,E=this.w,F=this.v,B=this.b,S=this.p,Q=this.q;for(let W=p,we=0;we<f;we++,W++){let me=W*2,O=C[me];if(O===Nt){b[we]=0;continue}let Y=W*3,te=k[Y],L=k[Y+1],q=k[Y+2],Z=B[W];if(te!==pe&&(Z+=E[Y]*u[te],L!==pe&&(Z+=E[Y+1]*u[L],q!==pe&&(Z+=E[Y+2]*u[q]))),S[W]>=0&&(Z+=Q[W]*b[S[W]]),Z<=0){b[we]=0;continue}Z>1&&(Z=1),b[we]=Z;let z=F[me]*Z;w[O]+=z,g[O]+=z;let se=C[me+1];if(se!==pe){let le=F[me+1]*Z;w[se]+=le,g[se]+=le}}let J=G((.2-this.er[i])/.14)*(.2+1.3*this.dna[i*4+3]),j=0;a=-1e9;for(let W=0;W<H;W++){let we=g[W]+=J*w[W];we>a&&(a=we,j=W)}let ge=w[j];if(this.vb[i]<-8&&(this.vb[i]=ge),this.la[i]>=0){let W=.5*c[m]+.3*c[m+T.love]+.2*c[m+T.pride]+.2*c[m+T.wonder]-.6*c[m+T.anger]-.5*c[m+T.fear]-.5*c[m+T.grief]-.4*c[m+T.lonely];this._learn(t,o,i,this.lg[i]+Dc*(W-(o.mood[n.d]||0))+(.2+.6*this.dna[i*4+1])*(ge-this.vb[i]),r)}this.vb[i]+=.05*(ge-this.vb[i]);let de=i*Ze,Te=this.x;for(let W=1;W<Ze;W++)Te[de+W]=u[W];return a}_learn(t,o,a,i,n){let s=this.la[a],h=a*Ze,r=this.x,l=a*he,d=i-this.lq[a],w=d>.6?.6:d<-.6?-.6:d,g=w<0?-w:w,c=(n<20?1.6:n>60?.6:1)*(.5+this.dna[a*4]),m=this.stat;m[0]++,m[1]+=d*d,m[2]+=i,m[3]+=i*i,this.er[a]+=.05*(g-this.er[a]);let u=a*H*18+s*18,b=t.W,I=ur*c*w;b[u]=Ga(b[u]+I);for(let B=1;B<18;B++)b[u+B]=Ga(b[u+B]+I*r[h+B]);let A=this.s,p=this.a,f=this.w,v=this.v,y=this.u,k=this.h,C=0,E=-1;for(let B=0,S=l;B<this.n[a];B++,S++){let Q=k[S];if(Q<=0){y[S]*=.9985;continue}let J=p[S*2]===s?S*2:p[S*2+1]===s?S*2+1:-1;if(J<0){Q>.6&&p[S*2+1]===pe&&p[S*2]!==Nt&&(E=B);continue}let j=v[J],ge=j*Q;if(Q>C&&(C=Q),y[S]+=.05*(2*w*ge+ge*ge-y[S]),v[J]=Pa(j+fr*c*w*Q),Q<1){let de=mr*c*w*j,Te=S*3;for(let W=0;W<3;W++){let we=A[Te+W];we!==pe&&(f[Te+W]=it(f[Te+W]+de*r[h+we]))}this.b[S]=it(this.b[S]+de),this.p[S]>=0&&(this.q[S]=it(this.q[S]+de*k[l+this.p[S]]))}}g>.1&&g>1.7*this.er[a]&&C<.6&&this._sprout(t,o,a,s,w,r,h,o.mu,o.dv,0,E);for(let B=0,S=l;B<this.n[a];B++,S++)k[S]=0;let F=xe(t.k/Ye);if(g>1.3*this.er[a]){let B=a*mt+F%mt,S=B*Ze;this.ra[B]=s,this.rr[B]=i;let Q=this.rx;for(let J=1;J<Ze;J++)Q[S+J]=r[h+J]}(F+t.uid[a]&1)===0&&this._dream(t,a,a*mt+((F>>1)+t.uid[a])%mt,c*.8)}_dream(t,o,a,i){let n=this.ra[a];if(n<0)return;let s=this.rx,h=a*Ze,r=o*he,l=this.s,d=this.a,w=this.w,g=this.v,c=this._h||=new Float64Array(he),m=o*H*18+n*18,u=t.W,b=u[m];for(let f=1;f<18;f++)b+=u[m+f]*s[h+f];let I=this.n[o];for(let f=0,v=r;f<I;f++,v++){if(c[f]=0,d[v*2]===Nt)continue;let y=v*3,k=this.b[v];for(let E=0;E<3;E++){let F=l[y+E];F!==pe&&(k+=w[y+E]*s[h+F])}if(this.p[v]>=0&&(k+=this.q[v]*c[this.p[v]]),k<=0)continue;let C=c[f]=k>1?1:k;d[v*2]===n?b+=g[v*2]*C:d[v*2+1]===n&&(b+=g[v*2+1]*C)}let A=Ct(-.6,Tt(.6,this.rr[a]-b)),p=ur*i*A;u[m]=Ga(u[m]+p);for(let f=1;f<18;f++)u[m+f]=Ga(u[m+f]+p*s[h+f]);for(let f=0,v=r;f<I;f++,v++){let y=c[f];if(y<=0)continue;let k=d[v*2]===n?v*2:d[v*2+1]===n?v*2+1:-1;if(k<0)continue;let C=g[k];if(g[k]=Pa(C+fr*i*A*y),y<1){let E=mr*i*A*C,F=v*3;for(let B=0;B<3;B++){let S=l[F+B];S!==pe&&(w[F+B]=it(w[F+B]+E*s[h+S]))}this.b[v]=it(this.b[v]+E),this.p[v]>=0&&(this.q[v]=it(this.q[v]+E*c[this.p[v]]))}}A<.05&&A>-.05&&(this.ra[a]=-1)}_sprout(t,o,a,i,n,s,h,r,l,d,w){let g=t.D.key(io,t.uid[a],t.k+d),c=a*he;if(!g.yes(.25+.6*this.dna[a*4+2]))return;if(w>=0&&g.yes(.35)&&!this.needed(a,w)){let S=c+w,Q=this.row[S],J=this.T,j=this._thought(t,o,a,J.s[Q*3],J.s[Q*3+1],J.s[Q*3+2],J.a[Q*2],i,J.e[Q],J.pre[Q],J.id[Q]);if(this.has(a,j)>=0)return;this._wear(S,j),this._less(Q),this.v[S*2+1]=.4*n,this.from[S]=-1,this.t[S]=xe(t.k/Ye),o.more++;return}let m=0,u=r.length,b=this._w||=new Float64Array(64);for(let S=d?0:1;S<u;S++){let Q=(s[h+S]-r[S])/(.06+l[S]);m+=b[S]=Q*Q}if(m<4)return;let I=1+(g.yes(.72)?1:0)+(g.yes(.3)?1:0),A=[];for(let S=0;S<I;S++){let Q=g.r()*m,J=d?0:1;for(;J<u-1&&(Q-=b[J])>0;)J++;if(b[J]<=0)break;A.push(J),m-=b[J],b[J]=0}let p=0;for(let S of A){let Q=s[h+S]-r[S];p+=Q*Q}if(p<.02)return;A.sort((S,Q)=>S-Q);let f=this.place(a,g,.3*n*n);if(f<0)return;let v=c+f,y=.9,k=-1,C=n>0?8:0;for(let S=0;S<3;S++){let Q=A[S];if(Q===void 0){this.w[v*3+S]=0;continue}let J=it(1.2*(s[h+Q]-r[Q])/p);this.w[v*3+S]=J,y-=J*s[h+Q],J>0&&(C|=1<<S)}if(this.q[v]=0,g.yes(.5)){let S=.3;for(let Q=0;Q<f;Q++)this.h[c+Q]>S&&this.T.d[this.row[c+Q]]<60&&this.a[(c+Q)*2]===Nt==d>0&&(S=this.h[c+Q],k=Q);k>=0&&(this.q[v]=.6,y-=.6*S)}let E=this._thought(t,o,a,d+A[0],A.length>1?d+A[1]:pe,A.length>2?d+A[2]:pe,i,pe,C,k<0?-1:this.row[c+k],0),F=this.T,B=this.has(a,E);if(B>=0){let S=c+B;for(let Q=0;Q<3;Q++)this.w[S*3+Q]=.5*(this.w[S*3+Q]+this.w[v*3+Q]);this.b[S]=.5*(this.b[S]+it(y)),this.v[S*2]=Pa(this.v[S*2]+.2*n);return}this._wear(v,E),this.p[v]=k,this.b[v]=it(y),this.v[v*2]=.5*n,this.v[v*2+1]=0,this.u[v]=.25*n*n,this.from[v]=-1,this.t[v]=xe(t.k/Ye),this.h[v]=0,this._last===a&&(this.th[f]=0),this.n[a]=f+1,o.new++,o.n===1?this._tell(t,o,a,f,"brainfirst",7.5):F.d[E]>o.deep&&(o.deep=F.d[E],o.deep>1&&this._tell(t,o,a,f,"braindeep",3+Tt(3,o.deep*.5))),this.n[a]>o.most&&(o.most=this.n[a],o.most%4===0&&o.most>7&&this._tell(t,o,a,f,"brainbig",3.2+o.most/12))}_combine(t,o,a,i){let n=a*he,s=this.n[a],h=this.T;if(s<2)return!1;let r=-1,l=-1,d=0,w=0;for(let C=0;C<s;C++){let E=n+C;if(this.a[E*2]===Nt)continue;let F=this.u[E]*i.r();F>d?(w=d,l=r,d=F,r=C):F>w&&(w=F,l=C)}if(r<0||l<0||h.d[this.row[n+r]]>59)return!1;let g=n+l,c=-1,m=0;for(let C=0;C<3;C++)this.s[g*3+C]!==pe&&Et(this.w[g*3+C])>Et(m)&&(m=this.w[g*3+C],c=this.s[g*3+C]);if(c<0)return!1;let u=this.row[n+r],b=this.v[g*2],I=this.a[g*2],A=(m>0?1:0)+(b>0?8:0),p=this._name(c,pe,pe,I,pe,A,u),f=this.key.get(p);if(f!==void 0&&this.has(a,f)>=0)return!1;let v=this.room[a]<he&&s>=this.room[a]&&i.yes(.3)?(this.room[a]++,s):this.place(a,i,.7*w);if(v<0||(r=this.has(a,u),r<0))return!1;let y=this._thought(t,o,a,c,pe,pe,I,pe,A,u,0),k=n+v;return this._wear(k,y),this.p[k]=r,this.w[k*3]=Ct(-1.6,Tt(1.6,m)),this.w[k*3+1]=this.w[k*3+2]=0,this.q[k]=.8,this.b[k]=m>0?-.6:.6,this.v[k*2]=.5*b,this.v[k*2+1]=0,this.u[k]=.7*w,this.from[k]=-1,this.t[k]=xe(t.k/Ye),this.h[k]=0,this.n[a]=v+1,o.made++,this.T.d[y]>o.deep&&(o.deep=this.T.d[y],o.deep>1&&this._tell(t,o,a,v,"braindeep",3+Tt(3,o.deep*.5))),!0}_tell(t,o,a,i,n,s){let h=this.row[a*he+i],r=this.T;t.note(n,s,{d:t.dist[a],p:[t.uid[a]],n:[t.name(a)],id:r.id[h],q:this.form(a,i),c:this.n[a],x:r.d[h]})}form(t,o){let a=t*he+o,i=this.row[a],n=this.T,s=[],h=[];for(let r=0;r<3;r++)this.s[a*3+r]!==pe&&s.push([this.s[a*3+r],+this.w[a*3+r].toFixed(2)]);for(let r=0;r<2;r++)this.a[a*2+r]!==pe&&h.push([this.a[a*2+r],+this.v[a*2+r].toFixed(3)]);return[s,+this.b[a].toFixed(2),h,n.pre[i]>=0?n.id[n.pre[i]]:0]}give(t,o,a,i,n,s=1){if(this.own[a]!==t.uid[a]||this.own[i]!==t.uid[i]||!this.n[i])return-1;let h=i*he,r=this.T,l=-1,d=4e-4;for(let p=0;p<this.n[i];p++){let f=this.u[h+p]*(.4+n.r());f>d&&this.has(a,this.row[h+p])<0&&(d=f,l=p)}if(l<0)return-1;for(;this.p[h+l]>=0&&this.has(a,this.row[h+this.p[h+l]])<0;)l=this.p[h+l];let w=this.u[h+l]*.6*s,g=this.place(a,n,w);if(g<0)return-1;let c=a*he+g,m=h+l,u=this.row[m],b=r.pre[u],I=b<0?-1:this.has(a,b);if(b>=0&&I<0)return-1;let A=-1;if(n.yes(.03)){let p=u*3,f=[r.s[p],r.s[p+1],r.s[p+2]],v=[r.a[u*2],r.a[u*2+1]],y=v[0]===Nt,k=n.int(3);if(!y&&(f[k]===pe||n.yes(.35))){let E=v[1]===pe?0:n.int(2),F=n.int(H);F===v[1-E]&&(F=(F+1)%H),v[E]=F}else{let E=y?Ya+n.int(ke-1):1+n.int(Ze-1);f[k]!==pe&&!f.includes(E)&&(f[k]=E)}let C=this._thought(t,o,a,f[0],f[1],f[2],v[0],v[1],r.e[u],b,r.id[u]);if(this.has(a,C)>=0)return-1;C!==u&&(u=C,o.wrong++),A=1}this._wear(c,u);for(let p=0;p<3;p++)this.w[c*3+p]=it(this.w[m*3+p]*(1+.08*n.bell()));this.b[c]=this.b[m],this.q[c]=this.q[m];for(let p=0;p<2;p++)this.v[c*2+p]=this.v[m*2+p]*.75;return this.u[c]=w,this.from[c]=t.uid[i],this.t[c]=xe(t.k/Ye),this.h[c]=0,this._last===a&&(this.th[g]=0),this.p[c]=I,this.n[a]=g+1,o.told++,g}agree(t,o,a,i,n){let s=o*he,h=a*he;for(let r=0,l=this.n[o];r<l;r++){let d=this.has(a,this.row[s+r]);if(d<0)continue;let w=s+r,g=h+d;Wa(this.b,w,g,i,n),Wa(this.q,w,g,i,n);for(let c=0;c<3;c++)Wa(this.w,w*3+c,g*3+c,i,n);for(let c=0;c<2;c++)Wa(this.v,w*2+c,g*2+c,i,n)}for(let r=0;r<ke;r++){let l=this.eye[a*ke+r]-this.eye[o*ke+r];this.eye[o*ke+r]+=.5*i*l,this.eye[a*ke+r]-=.5*n*l}}_see(t,o,a,i){let n=this.ex,s=0,h=0;for(let r=0;r<8;r++)n[r]=a[r],n[8+r]=Et(a[r]-i[r]),s+=Et(t.gene[o*Me+4+r]/255-a[r]),h+=n[8+r];return n[16]=G(1.12-s/8*1.9+(h/8-.13)*1.6),n[17]=1,n}like(t,o,a,i){let n=this._see(t,o,a,i),s=o*he,h=this.th,r=.35+.4*n[16];for(let l=0;l<ke;l++)r+=this.eye[o*ke+l]*n[l];for(let l=0,d=this.n[o];l<d;l++){let w=s+l;if(h[l]=0,this.a[w*2]!==Nt)continue;let g=this.b[w];for(let m=0;m<3;m++){let u=this.s[w*3+m];u!==pe&&(g+=this.w[w*3+m]*n[u-Ya])}this.p[w]>=0&&(g+=this.q[w]*h[this.p[w]]);let c=h[l]=g<=0?0:g>=1?1:g;r+=this.v[w*2]*c}return r}seen(t,o,a,i,n,s){this.own[a]!==t.uid[a]&&this.fresh(t,a),this._last=-1;let h=this.like(t,a,i,n),r=this.ex,l=this.th,d=a*he,w=Ct(-.6,Tt(.6,s-h));this.stat[4]++,this.stat[5]+=(s-h)*(s-h),this.stat[6]+=s,this.stat[7]+=s*s,this.ee[a]+=.08*(Et(w)-this.ee[a]),this._p+=h,this._c++;let g=0;for(let c=0;c<ke;c++)this.eye[a*ke+c]=Ct(-1.2,Tt(1.2,this.eye[a*ke+c]+.03*w*r[c]));for(let c=0;c<this.n[a];c++){let m=d+c,u=l[c];if(this.a[m*2]!==Nt||u<=0)continue;let b=this.v[m*2],I=b*u;if(g=Ct(g,u),this.u[m]+=.08*(2*w*I+I*I-this.u[m]),this.v[m*2]=Pa(b+.12*w*u),u<1){let A=.2*w*b;for(let p=0;p<3;p++){let f=this.s[m*3+p];f!==pe&&(this.w[m*3+p]=it(this.w[m*3+p]+A*r[f-Ya]))}this.b[m]=it(this.b[m]+A),this.p[m]>=0&&(this.q[m]=it(this.q[m]+A*l[this.p[m]]))}}if(Et(w)>.13&&Et(w)>1.3*this.ee[a]&&g<.6){let c=this.h;for(let m=0;m<this.n[a];m++)c[d+m]=l[m];this._sprout(t,o,a,Nt,w,r,0,o.emu,o.edv,Ya,-1);for(let m=0;m<this.n[a];m++)c[d+m]=0;this.la[a]=-1}}pack(){let t=[],o=[];for(let f=0;f<this.cap;f++)this.own[f]>=0&&t.push(f);let a=this.T,i=[];for(let f=0;f<this.used;f++)a.c[f]>0&&i.push(f);i.sort((f,v)=>a.id[f]-a.id[v]);let n=new Int32Array(this.used),s=t.length,h=i.length;i.forEach((f,v)=>{n[f]=v});let r=[];for(let f of t)for(let v=0;v<this.n[f];v++)r.push(f*he+v);let l=r.length,d=(f,v,y)=>{let k=new f(v);for(let C=0;C<v;C++)k[C]=y(C);o.push(new Uint8Array(k.buffer))},w=Int8Array,g=Uint8Array,c=(f,v)=>{for(let y=0;y<32;y+=8)d(g,f,k=>v(k)>>y&255)},m=new Map,u=f=>{if(f<0)return f+2;let v=m.get(f);return v===void 0&&m.set(f,v=m.size+2),v};o.push(new g(Int32Array.of(s,l,h,0).buffer)),d(Int32Array,s,f=>t[f]),d(Int32Array,s,f=>this.own[t[f]]),d(g,s,f=>this.n[t[f]]),d(g,s,f=>this.room[t[f]]),d(w,s,f=>this.vb[t[f]]<-8?-128:ko(this.vb[t[f]],100)),d(g,s,f=>Tt(255,qe(this.er[t[f]]*400))),d(g,s,f=>Tt(255,qe(this.ee[t[f]]*400)));for(let f=0;f<3;f++)d(g,s,v=>qe(this.hi[t[v]*3+f]*250));for(let f=0;f<4;f++)d(g,s,v=>qe(this.dna[t[v]*4+f]*250));for(let f=0;f<ke;f++)d(w,s,v=>ko(this.eye[t[v]*ke+f],100));c(l,f=>n[this.row[r[f]]]);for(let f=0;f<3;f++)d(w,l,v=>ko(this.w[r[v]*3+f],32));d(w,l,f=>ko(this.q[r[f]],32)),d(w,l,f=>ko(this.b[r[f]],32));for(let f=0;f<2;f++)d(w,l,v=>ko(this.v[r[v]*2+f],127));d(w,l,f=>ko(this.u[r[f]],2e3));{let f=Int32Array.from(r,y=>u(this.from[y])),v=Int32Array.from(r,(y,k)=>this.t[y]-(k&&xe(r[k-1]/he)===xe(y/he)?this.t[r[k-1]]:0));c(l,y=>f[y]),c(l,y=>v[y])}d(w,l,f=>this.p[r[f]]);for(let f of["id","by","m","of"]){let v=0,y=new Int32Array(h);for(let k=0;k<h;k++){let C=f==="by"?u(a.by[i[k]]):a[f][i[k]];y[k]=f==="id"||f==="m"?C-v:C,v=C}c(h,k=>y[k])}c(h,f=>a.pre[i[f]]<0?0:n[a.pre[i[f]]]+1);for(let f=0;f<3;f++)d(g,h,v=>a.s[i[v]*3+f]);for(let f=0;f<2;f++)d(g,h,v=>a.a[i[v]*2+f]);d(g,h,f=>a.d[i[f]]),d(g,h,f=>a.e[i[f]]),d(g,h,f=>a.re[i[f]]&255),d(g,h,f=>a.re[i[f]]>>8);{let f=[...m.keys()];o.push(new g(Int32Array.of(f.length,0).buffer)),c(f.length,v=>f[v])}o.push(new g(Float64Array.from(this.stat).buffer));let b=new TextEncoder().encode([...this.nm].map(f=>f.join(" ")).join(`
`));o.push(new g(Int32Array.of(b.length,0).buffer),b);let I=0;for(let f of o)I+=f.length+7&-8;let A=new g(I),p=0;for(let f of o)A.set(f,p),p+=f.length+7&-8;return A}static from(t,o){let a=new e(t),i=0,n=(B,S)=>{let Q=S*B.BYTES_PER_ELEMENT,J=new B(o.slice(i,i+Q).buffer);return i+=Q+7&-8,J},s=Uint8Array,h=Int8Array,r=B=>{let S=n(s,B),Q=n(s,B),J=n(s,B),j=n(s,B),ge=new Int32Array(B);for(let de=0;de<B;de++)ge[de]=S[de]|Q[de]<<8|J[de]<<16|j[de]<<24;return ge},[l,d,w]=n(Int32Array,4),g=n(Int32Array,l),c=n(Int32Array,l),m=n(s,l),u=n(s,l),b=n(h,l),I=n(s,l),A=n(s,l),p=new Int32Array(d),f=0;for(let B=0;B<l;B++){let S=g[B];a.own[S]=c[B],a.n[S]=m[B],a.room[S]=u[B],a.vb[S]=b[B]===-128?-9:b[B]/100,a.er[S]=I[B]/400,a.ee[S]=A[B]/400;for(let Q=0;Q<m[B];Q++)p[f++]=S*he+Q}for(let B=0;B<3;B++){let S=n(s,l);for(let Q=0;Q<l;Q++)a.hi[g[Q]*3+B]=S[Q]/250}for(let B=0;B<4;B++){let S=n(s,l);for(let Q=0;Q<l;Q++)a.dna[g[Q]*4+B]=S[Q]/250}for(let B=0;B<ke;B++){let S=n(h,l);for(let Q=0;Q<l;Q++)a.eye[g[Q]*ke+B]=S[Q]/100}let v=r(d),y=(B,S,Q,J)=>{let j=n(h,d);for(let ge=0;ge<d;ge++)B[p[ge]*S+Q]=j[ge]/J};for(let B=0;B<3;B++)y(a.w,3,B,32);y(a.q,1,0,32),y(a.b,1,0,32);for(let B=0;B<2;B++)y(a.v,2,B,127);y(a.u,1,0,2e3);{let B=r(d),S=r(d);for(let Q=0;Q<d;Q++)a.from[p[Q]]=B[Q],a.t[p[Q]]=S[Q]+(Q&&xe(p[Q-1]/he)===xe(p[Q]/he)?a.t[p[Q-1]]:0)}y(a.p,1,0,1);let k=8192;for(;k<w;)k*=2;k>a.T.n&&a._space(k);let C=a.T;a.used=w;for(let B of["id","by","m","of"]){let S=r(w),Q=0;for(let J=0;J<w;J++)B==="id"||B==="m"?Q=C[B][J]=S[J]+Q:C[B][J]=S[J]}{let B=r(w);for(let S=0;S<w;S++)C.pre[S]=B[S]-1}for(let B=0;B<3;B++){let S=n(s,w);for(let Q=0;Q<w;Q++)C.s[Q*3+B]=S[Q]}for(let B=0;B<2;B++){let S=n(s,w);for(let Q=0;Q<w;Q++)C.a[Q*2+B]=S[Q]}C.d.set(n(s,w)),C.e.set(n(s,w));{let B=n(s,w),S=n(s,w);for(let Q=0;Q<w;Q++)C.re[Q]=B[Q]|S[Q]<<8}for(let B=0;B<d;B++)a._wear(p[B],v[B]);for(let B=0;B<w;B++)a.key.set(a._nameof(B),B);{let[B]=n(Int32Array,2),S=r(B),Q=J=>J<2?J-2:S[J-2];for(let J=0;J<d;J++)a.from[p[J]]=Q(a.from[p[J]]);for(let J=0;J<w;J++)C.by[J]=Q(C.by[J])}a.stat.set(n(Float64Array,8));let[E]=n(Int32Array,2),F=new TextDecoder().decode(n(s,E));if(F)for(let B of F.split(`
`)){let S=B.indexOf(" ");a.nm.set(+B.slice(0,S),B.slice(S+1))}return a}},yr=e=>.5*e[T.joy]+.3*e[T.love]+.2*e[T.pride]+.2*e[T.wonder]-.6*e[T.anger]-.5*e[T.fear]-.5*e[T.grief]-.4*e[T.lonely],Wa=(e,t,o,a,i)=>{let n=e[o]-e[t];e[t]+=a*n,e[o]-=i*n},pr={id:"brain",k:Bc,begin(e){let t=e.br=new ra(e.cap);for(let o=0;o<e.cap;o++)e.uid[o]>=0&&t.fresh(e,o);return e.note("brain",9,{n:[],c:e.at.size}),{n:0,new:0,told:0,wrong:0,more:0,made:0,deep:0,most:0,sad:0,big:0,mood:e.ward.map(o=>yr(o.avg)),v0:0,liked:.5,ey:[],mu:Array(Ze).fill(.3),dv:Array(Ze).fill(.25),emu:[...Array(ke-1).fill(.4),1],edv:Array(ke).fill(.2),h:[],top:[],up:0,row:0,dna:null}},mull(e,t,o,a,i,n,s,h,r){return e.br.mull(e,t,o,a,i,n,s,h,r)},think(e,t,o,a,i){let n=e.br;if(n._last!==o||(n._last=-1,n.own[o]!==e.uid[o]))return;let s=e.act[o],h=o*he,r=n.th;n.la[o]=s,n.lq[o]=e._q[s];let l=e._g,d=e.trait[o*V];for(let c=0,m=n.n[o];c<m;c++)n.h[h+c]=r[c];if((i&7)===0){let c=n.tx,m=t.mu,u=t.dv;for(let b=1;b<Ze;b++){let I=c[b]-m[b];m[b]+=8e-4*I,u[b]+=8e-4*(Et(I)-u[b])}}let w=n.hi,g=o*3;if(s===7){let c=e.D.key(io+7,e.uid[o],i),m=c.yes(.35+.4*d)&&n._combine(e,t,o,c);l+=Ot*w[g]*(m?1.4:.6),w[g]*=m?.12:.55}else s===8&&e._g>-.1?(l+=Ot*w[g+1]*(.5+.8*t.liked),w[g+1]*=.15):s===5&&(a.sign>.12||t.big>.3)&&(l+=.6*Ot*w[g],w[g]*=.6);if(s===9){let c=e.D.key(io+1,e.uid[o],i),m=e.folk[a.d];for(let u=0;u<6;u++){let b=m[c.int(m.length)];if(b===void 0||b===o||e.uid[b]<0||e.y-e.born[b]>22||e.y-e.born[b]<3||n.own[b]!==e.uid[b])continue;let I=n.give(e,t,b,o,c)>=0;l+=Ot*w[g+2]*(I?1.3:.6),w[g+2]*=I?.12:.5,w[b*3]*=I?.5:.8,n.agree(e,b,o,.3,0);break}}if(n.lg[o]=l,xe(i/Ye)%12===e.uid[o]%12){let c=e.y-e.born[o],m=xe(i/Ye);for(let u=n.n[o]-1;u>=0;u--)n.u[h+u]<.1*Ar&&m-n.t[h+u]>18&&!n.needed(o,u)&&n.drop(o,u);if(c>66&&n.n[o]>3&&e.D.key(io+2,e.uid[o],i).yes((c-66)*.022)){let b=n.n[o]-1;n.needed(o,b)||n.drop(o,b)}}},talk(e,t,o,a,i){let n=e.br;if(n.own[o]!==e.uid[o]||n.own[a]!==e.uid[a])return;let s=e.D.key(io+3,e.uid[o],e.k);if(!s.yes(.15+.3*i))return;let h=e.base[a]>=e.base[o];n.give(e,t,h?o:a,h?a:o,s),n.agree(e,o,a,h?.25:.12,h?.12:.25)},born(e,t,o,a,i){let n=e.br,s=e.D.key(io+4,e.uid[o]),h=[a,i].filter(r=>r!==void 0&&r>=0&&e.uid[r]>=0&&n.own[r]===e.uid[r]);if(n.fresh(e,o),h.length){let r=n.dna,l=o*4;for(let d=0;d<4;d++)r[l+d]=G(.92*r[h[s.int(h.length)]*4+d]+.08*r[l+d]+.07*s.bell());for(let d=0;d<ke;d++){let w=0;for(let g of h)w+=n.eye[g*ke+d];n.eye[o*ke+d]=.8*w/h.length}}for(let r of h)for(let l=0,d=1+s.int(2);l<d;l++)n.give(e,t,o,r,s,.7)},died(e,t,o){e.br.own[o]===e.uid[o]&&(e.br.empty(o),e.br.own[o]=-1)},month(e,t,o){t.mood[o.d]=yr(o.avg),o.d===0&&(t.sad*=.9,t.big*=.9)},news(e,t,o){o.grave?t.sad=1:t.big=1},imagine(e,t,o,a,i){let n=e.br;n.own[a]!==e.uid[a]&&n.fresh(e,a);let s=e.law.long.fash,h=a*he,r=0;for(let c=0;c<n.n[a];c++)n.a[(h+c)*2]===Nt&&r++;let l=Tt(9,3+r+xe(3*e.skill[a*H+8])),d=o,w=n.like(e,a,o.f,s),g=w;for(let c=1;c<l;c++){let m=i(),u=n.like(e,a,m.f,s);u<g&&(g=u),u>w&&(w=u,d=m)}return d.i=[l,qe(100*w),qe(100*g)],d},marked(e,t,o,a,i,n){let s=e.br,h=e.D.key(io+5,o.n);s._p=s._c=0;for(let l of[o.u,...o.h.slice(1,8)]){let d=e.at.get(l);d!==void 0&&s.seen(e,t,d,i,n,a/100)}for(let l=0;l<300;l++){let d=h.int(e.cap);e.uid[d]>=0&&e.y-e.born[d]>=5&&s.seen(e,t,d,i,n,a/100)}s._c&&(t.ey.push([a,qe(100*s._p/s._c)]),t.ey.length>160&&t.ey.shift()),t.liked+=.02*(a/100-t.liked);let r=s.ex;for(let l=0;l<ke;l++){let d=r[l]-t.emu[l];t.emu[l]+=.02*d,t.edv[l]+=.02*(Et(d)-t.edv[l])}},year(e,t,o){let a=e.br,i=a.T,n=a.stat,s=i.n;for(let y=0;y<e.cap;y++)a.own[y]>=0&&a.own[y]!==e.uid[y]&&(a.empty(y),a.own[y]=-1);let h=0,r=0,l=0,d=-1,w=0,g=0,c=[0,0,0,0],m=new Int32Array(s);for(let y=0;y<e.cap;y++)if(a.own[y]>=0){r++,h+=a.n[y];for(let k=0;k<4;k++)c[k]+=a.dna[y*4+k];for(let k=0,C=y*he;k<a.n[y];k++,C++){a.v[C*2]>0&&m[a.row[C]]++;let E=a.from[C];E>=0&&!e.at.has(E)&&!e.gone.has(E)&&(a.from[C]=-2)}}for(let y=0;y<4;y++)c[y]=qe(1e3*c[y]/Ct(1,r));for(let y=0;y<a.used;y++)if(i.c[y]>0&&(l++,(d<0||i.c[y]>i.c[d])&&(d=y),e.at.has(i.by[y])||e.gone.has(i.by[y])||(i.by[y]=-2),i.c[y]>=12&&!a.nm.has(i.id[y]))){let C=e.who(i.by[y]);C&&a.nm.set(i.id[y],C)}for(let y of e.ward)y.open&&y.n&&(w+=t.mood[y.d]*y.n,g+=y.n);let u=n[0]>50?(n[3]-n[2]*n[2]/n[0])/n[0]:0;!t.v0&&u>0&&(t.v0=u);let b=t.v0&&n[0]?G(1-n[1]/n[0]/t.v0):0,I=0;if(t.ey.length>30){let y=t.ey.length,k=0,C=0,E=0,F=0,B=0;for(let[J,j]of t.ey)k+=J,C+=j,E+=J*J,F+=j*j,B+=J*j;let S=E-k*k/y,Q=F-C*C/y;S>0&&Q>0&&(I=G((B-k*C/y)/Cc(S*Q)))}t.h.push([o+1,qe(1e3*b),qe(1e3*I),qe(100*h/Ct(1,r)),t.deep,l,d<0?0:i.c[d],qe(1e3*w/Ct(1,g)),qe(1e3*n[6]/Ct(1,n[4])),...c]),t.h.length>480&&(t.h=t.h.filter((y,k)=>k>=240||k%2===0)),n.fill(0);let A=xe(20*b)*5;if(A>t.up&&t.h.length>3&&(t.up=A,A>=30&&e.note("brainup",3+A/25,{n:[],c:A})),!t.dna)t.dna=c.slice();else for(let y=0;y<4;y++)Et(c[y]-t.dna[y])>=60&&(e.note("brainblood",3.8,{n:[],c:y,x:c[y]>t.dna[y]?1:0,v:c[y]}),t.dna[y]=c[y]);let p=[];for(let y=0;y<a.used;y++)i.c[y]>=60&&p.push(y);p.sort((y,k)=>i.c[k]-i.c[y]||i.id[y]-i.id[k]);for(let y of p.slice(0,40))t.top.some(k=>k.id===i.id[y])||t.top.push({id:i.id[y],n:a.nm.get(i.id[y])||e.who(i.by[y])||"",by:i.by[y],m:i.m[y],of:i.of[y],s:[...i.s.subarray(y*3,y*3+3)],a:[...i.a.subarray(y*2,y*2+2)],e:i.e[y],d:i.d[y],pre:i.pre[y]<0?0:i.id[i.pre[y]],h:[],mx:0,re:1});let f=new Map,v=y=>{for(let k=0;k<e.cap;k++)if(a.own[k]>=0){let C=a.has(k,y);if(C>=0)return a.form(k,C)}return null};for(let y=0;y<a.used;y++)i.c[y]>=1&&f.set(i.id[y],y);for(let y of t.top){let k=f.get(y.id),C=k===void 0?0:i.c[k];if(y.h.push([o+1,C]),y.h.length>90&&(y.h=y.h.filter((E,F)=>F>=45||F%2===0)),y.pro=C?qe(100*m[k]/C):0,C){for(let E of[25,100,400])i.re[k]>=E&&y.re<E&&e.note("brainagain",2.4+E/200,{p:[y.by],n:[y.n],id:y.id,q:v(k),c:E});y.re=i.re[k]}for(let E of[100,500,1e3,2e3,3e3,4e3])C>=E&&y.mx<E&&e.note("brainspread",2.2+E/900,{p:[y.by],n:[y.n],id:y.id,q:v(k),c:E,x:xe(y.m/12)});y.mx=Ct(y.mx,C),y.c=C,C>=400&&y.pro>34&&y.pro<66&&o-t.row>30&&(t.row=o,e.note("brainrow",3.6,{p:[y.by],n:[y.n],id:y.id,q:v(k),c:C,x:y.pro})),C===0&&!y.end&&(y.end=o+1,y.mx>=400&&e.note("brainlost",3,{p:[y.by],n:[y.n],id:y.id,q:[y.s.filter(E=>E!==pe).map((E,F)=>[E,y.e>>F&1?1:-1]),0,y.a.filter(E=>E!==pe).map(E=>[E,y.e&8?.15:-.15]),y.pre],c:y.mx,x:xe(y.m/12)}))}t.top.length>120&&(t.top.sort((y,k)=>k.c-y.c||k.mx-y.mx||y.id-k.id),t.top.length=120)},tell:cr};var br=[Ms,Ha,lr,pr];var st=br,ha={};for(let e of st)Object.assign(ha,e.tell||{});var Mc=["month","year","morning","think","talk","born","wed","died","idea","built","news","ship","mull","imagine","marked"];function Va(e){e.on=null;for(let t of st)if(e.law[t.id])for(let o of Mc)t[o]&&((e.on||={})[o]||=[]).push(t)}function Fc(e,t){for(let o of st)if(o.k===t&&!e.law[o.id]){e.law[o.id]=1;let a;try{a=o.begin?.(e)}catch(i){ai(o.id,"begin",i)}a&&(e.law[o.id]=a),Va(e)}}function Lc(e,...t){let o=this.on[e];if(!o)return;let a=this.D.s;for(let i of o)try{i[e](this,this.law[i.id],...t)}catch(n){ai(i.id,e,n)}this.D.s=a}function Rc(e,t,...o){let a=this.on?.[e];if(!a)return t;let i=this.D.s;for(let n of a)try{t=n[e](this,this.law[n.id],t,...o)}catch(s){ai(n.id,e,s)}return this.D.s=i,t}var Uc=0,ai=(...e)=>{Uc++<5&&console.warn("a law has slipped:",...e)};var{round:za,max:xc,min:Nc,floor:Oc}=Math,qa={uid:"i",born:"f",dist:"u",mate:"i",pa:"i",ma:"i",kids:"u",faith:"s",conv:250,rich:100,fame:-50,base:-100,act:"u",hour:"u",home:"s",need:250,feel:250,trait:250,view:250,gene:"u",skill:250,fr:"i",fa:250,W:-50},Jc={i:Int32Array,f:Float64Array,u:Uint8Array,s:Int16Array},Kc=24*3600;function Hc(){let e=this.y;this.onnight?.(this,Oc(e/24)-1),this.log=this.log.filter(a=>a.w>=5||a.w>=3.4&&a.y>e-240||a.y>e-26),this.hist.length>720&&(this.hist=this.hist.filter(a=>a[0]>e-480||a[0]%8===0));let t=this.br?16:48,o={works:this.works.filter(a=>a.gone&&e-a.gone>t),homes:this.homes.filter(a=>a.gone&&e-a.gone>t),ideas:this.ideas.filter(a=>a.dead&&e-a.dead>2*t&&!this.works.some(i=>i.idea===a.id&&!i.gone))};(o.works.length||o.homes.length||o.ideas.length)&&(this.onpast?.(this,o),this.works=this.works.filter(a=>!o.works.includes(a)),this.homes=this.homes.filter(a=>!o.homes.includes(a)),this.ideas=this.ideas.filter(a=>!o.ideas.includes(a)));for(let a of this.ideas)a.dead&&e-a.dead>40&&!a.big&&(a.ad=0);this._read(this.page=this.save())}var kr=["v","seed","n","cap","k","next","given","sur","trade","mem","free","wait","ideas","faiths","works","homes","customs","log","hist","sparks","K","heard","did","mind","ships","firsts","popular","quarrels","sum","signs","todo","port","crowd","ages","minds","turn","count","you","law"];function Yc(){let e={};for(let r of kr)e[r]=this[r];this.br&&(e.br=1,e.knew=st.filter(r=>this.law[r.id]).map(r=>r.id)),e.gone=[...this.gone],e.tongue=this.tongue.save(),e.ward=this.ward.map(r=>({...r,share:Array.from(r.share),run:Array.from(r.run),need:Array.from(r.need),push:Array.from(r.push),avg:Array.from(r.avg),taste:Array.from(r.taste)})),e.lv=Array.from(this.lv);let t=new TextEncoder().encode(JSON.stringify(e,(r,l)=>typeof l=="number"&&l%1?+l.toFixed(4):l)),o=[],a=8+(t.length+7&-8);for(let r in qa){let l=qa[r],d=this[r],w;if(typeof l=="string")w=d;else if(l>0&&l!==100){w=new Uint8Array(d.length);for(let g=0;g<d.length;g++)w[g]=za(d[g]*l)}else if(l===100){w=new Uint8Array(d.length);for(let g=0;g<d.length;g++)w[g]=Nc(255,za(d[g]*100))}else if(r==="fame"){w=new Uint16Array(d.length);for(let g=0;g<d.length;g++)w[g]=xc(0,za(d[g]*-l))}else{w=new Int8Array(d.length);for(let g=0;g<d.length;g++)w[g]=za(d[g]*-l)}o.push(w),a+=w.byteLength+7&-8}let i=new Uint8Array(a);new DataView(i.buffer).setUint32(0,t.length,!0),i.set(t,8);let n=8+(t.length+7&-8);for(let r of o)i.set(new Uint8Array(r.buffer,r.byteOffset,r.byteLength),n),n+=r.byteLength+7&-8;if(!this.br)return i;let s=this.br.pack(),h=new Uint8Array(a+s.length);return h.set(i),h.set(s,a),h}function Za(e,t,o){let a=t instanceof Uint8Array?t:new Uint8Array(t),i=new DataView(a.buffer,a.byteOffset).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(a.subarray(8,8+i)));if(!o&&(n.law?.brain&&!n.br||n.knew&&Object.keys(n.law).some(s=>!n.knew.includes(s))))throw new Error("written by a copy that has not heard of all the laws");return new e({seed:n.seed,n:n.n,cap:n.cap,blank:!0})._read(a)}function Gc(e){let t=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(e.subarray(8,8+t))),a=this;for(let n of kr)o[n]!==void 0&&(a[n]=o[n]);a.gone=new Map(o.gone),a.tongue=eo.from(o.tongue),a.lv=Float32Array.from(o.lv),a.ward=o.ward.map(n=>({...n,share:Float32Array.from(n.share),run:Uint8Array.from(n.run),need:Float32Array.from(n.need),push:Float32Array.from(n.push),avg:Float32Array.from(n.avg),taste:Float32Array.from(n.taste)}));let i=8+(t+7&-8);for(let n in qa){let s=qa[n],h=a[n],r=typeof s=="string"?Jc[s]:n==="fame"?Uint16Array:s>0?Uint8Array:Int8Array,l=h.length*r.BYTES_PER_ELEMENT,d=new r(e.slice(i,i+l).buffer);if(i+=l+7&-8,typeof s=="string")h.set(d);else{let w=Math.abs(s);for(let g=0;g<h.length;g++)h[g]=d[g]/w}}a.br=o.br?ra.from(a.cap,e.subarray(i)):null,a.D=new wt(a.seed),a.at=new Map;for(let n=0;n<a.cap;n++)a.uid[n]>=0&&a.at.set(a.uid[n],n);return a._count(),Va(a),a}var Ir=(e,t)=>{let o=e.length;for(;o>0&&(e[o-1].k>t.k||t.news&&e[o-1].k===t.k&&!e[o-1].news);)o--;e.splice(o,0,t)};function Pc(e,t){Ir(this.todo,{k:t,news:e})}function Wc(e,t={},o=this.k){Ir(this.todo,{k:o,kind:e,...t})}function Vc(){return Za(this.constructor,this.save(),!0)}var si={};go(si,{DEEDS:()=>vr,_alone:()=>tu,_answer:()=>$c,_deed:()=>zc,_hand:()=>ou,_loan:()=>qc,_mood:()=>_c,_writes:()=>eu});var{max:jc,min:ii,floor:Xa}=Math,vr={sky:["word",.9,.1,.02],storm:["hand",.6,-.04,.1],rain:["eye",.35,.05,.01],snow:["hand",.5,.09,.01],freeze:["still",1,-.02,.1],lightning:["arrow",.5,-.05,.12],breath:["word",.6,.06,.02],lift:["hand",.9,-.03,.12],drop:["hand",.5,.05,.05],cat:["cat",.9,.02,.09],fold:["hand",1,-.02,.1],shake:["hand",1,-.08,.16],hands:["keeper",.7,-.02,.06],lamp:["keeper",.6,.01,.05],spare:["thirteen",1,.05,.04],look:["eye",.4,.04,.02],arrow:["arrow",.5,.02,.03],raze:["hand",1,-.22,.25],gift:["hand",.8,.14,-.03],word:["word",.8,.12,-.02],told:["word",.9,.05,.07]};function zc(e){let t=vr[e.kind];if(!t)return;this.did.push(e);let o=this.y,a=this.D.key(208,this.k),i=!this.you,n=this.you||={y0:+o.toFixed(3),n:0,love:.35,fear:.25,name:"",by:-1,kinds:{},last:0,wrote:o,due:0,to:null,log:[],hand:0},s=this._sign(t[0],e.d??-1,t[1],12,e.kind);s.you=1,e.text&&(s.x=e.text),n.n++,n.last=o,n.kinds[e.kind]=(n.kinds[e.kind]||0)+1;let h=1/(1+.25*(n.kinds[e.kind]-1));n.love=+G(n.love+t[2]*h).toFixed(4),n.fear=+G(n.fear*.94+t[3]*h).toFixed(4),e.kind==="gift"&&e.d!==void 0&&(this.ward[e.d].bread=ii(1,this.ward[e.d].bread+.4),this.wave(e.d,T.joy,.4)),e.kind==="raze"&&(this.wave(e.d??-1,T.fear,.5),this.wave(e.d??-1,T.grief,.3)),e.kind==="shake"&&this.wave(-1,T.fear,.35),(e.kind==="snow"||e.kind==="spare")&&this.wave(-1,T.joy,.25);let r=e.u!==void 0?this.at.get(e.u):void 0;if(r===void 0){let l=e.d??a.pick(this.ward.filter(w=>w.open&&w.n>8)).d,d=this.folk[l].filter(w=>this.uid[w]>=0&&o-this.born[w]>6);d.length&&(r=a.weigh(d,w=>.05+this.trait[w*V+3]**2+.6*this.feel[w*X+T.wonder]))}r!==void 0&&e.kind==="told"?(n.by=this.uid[r],i&&(n.first=this.uid[r]),this._told(e,r)):r!==void 0&&(this.fame[r]+=i?2.4:.8,this.stir(r,T.wonder,.9),this.stir(r,T.fear,t[3]*2),this.need[r*ce+gt.meaning]=ii(1,this.need[r*ce+gt.meaning]+.4),this.recall(r,"saw",i?6:3.4,e.kind),n.by=this.uid[r],i&&(n.first=this.uid[r]),this.note("saw",i?4.5:2.4,{d:this.dist[r],p:[this.uid[r]],n:[this.name(r)],by:e.kind,...i?{first:1}:{}})),n.n===2&&(n.name=ue(this.word("hand sky")),this.note("named",4.6,{d:-1,name:n.name,x:this.word("hand"),z:this.word("sky")})),e.kind==="sky"&&e.text&&this._loan(e.text,a,o),n.to={kind:e.kind,text:e.text||"",u:r!==void 0?this.uid[r]:-1},n.due=this.k+22+a.int(26),n.n===3&&!n.hand&&(n.hand=this.k+60)}function qc(e,t,o){let a=(e.toLowerCase().match(/[a-z]{3,}/g)||[]).filter(l=>!/^(the|and|you|are|this|that|with|from|what|who|how|why|can)$/.test(l)).sort((l,d)=>d.length-l.length)[0];if(!a||Object.values(this.tongue.lex).some(l=>l[3]===a))return;let i=this.tongue,n={p:"b",b:"p",t:"d",d:"t",k:"g",g:"k",c:"k",q:"k",x:"s",s:"z",z:"s",f:"v",v:"f",m:"n",n:"m",l:"r",r:"l",w:"v",j:"y",y:"l",h:""},s=new Set(i.c),h="";for(let l of a){if("aeiou".includes(l)){h+=i.v.includes(l)?l:i.v[l.charCodeAt(0)*7%i.v.length];continue}let d=s.has(l)?l:n[l]??l;d&&!s.has(d)&&(d=i.c[l.charCodeAt(0)*5%i.c.length]),d&&(h&&!/[aeiou]$/.test(h)&&!i.coda.includes(h.at(-1))&&(h+=i.v[h.length%i.v.length]),h+=d)}if(h=h.replace(/([^aeiou])\1+/g,"$1").replace(/([aeiou])\1+/g,"$1").slice(0,10),h.length<2)return;let r=t.pick(["hello","sky","tomorrow","light","far","all","quiet","first"].filter(l=>!i.lex[l]||!i.lex[l][3]));r&&(i.lex[r]=[h,Xa(o),1,a],this.note("loan",3.6,{d:-1,from:a,word:h,for:r}))}var so=e=>String(e||"").toUpperCase().replace(/[^A-Z0-9 !?'.,&-]/g,""),Zc={rain:[["WARM RAIN.","WAS THAT YOU?"],["PLEASE ASK","BEFORE IT RAINS"],["ALL THE WASHING","WAS OUT"]],breath:[["WAS THAT","YOUR BREATH?"],["IT SMELLS","OF TEA"],["BREATHE OUT.","NOW IN.","GOOD"]],snow:[["EVERY FLAKE","IS A WHEEL.","WHO CUT THEM?"],["AGAIN PLEASE"],["THE CHILDREN","SAY THANK YOU"]],storm:[["WE COUNTED","THE ROOFS.","ALL THERE"],["ARE YOU","ANGRY?"]],lightning:[["THAT WAS","MY HAT"],["A LITTLE","TO THE LEFT","NEXT TIME"]],freeze:[["MY TEA","WENT COLD"],["HOW LONG","WERE WE GONE?"],["WE FELT THAT"]],shake:[["STOP IT"],["EVERYTHING IS","ON THE FLOOR"],["WE ARE NOT","A SNOW GLOBE"]],cat:[["CALL IT BACK"],["DOES IT HAVE","A NAME?"],["IT ONLY","LOOKED"]],drop:[["WHAT IS IT?","WE LIVE IN IT","NOW"],["DID YOU LOSE","SOMETHING?"],["IS THIS","A PRESENT?"]],gift:[["THANK YOU.","IT WILL LAST","A WINTER"],["MORE CRUMBS","PLEASE"],["WE SHARED IT"]],raze:[["WHAT DID","WE DO?"],["WE WILL BUILD","IT AGAIN"],["PEOPLE LIVED","THERE"]],look:[["WE WERE NOT","READY"],["WAS THAT","A PICTURE?"],["ONCE MORE.","I BLINKED"]],hands:[["GIVE US BACK","OUR TUESDAY"],["IT IS LATE","ALL OF A SUDDEN"]],fold:[["WE SAW OUR","OWN ROOFS"],["WHICH WAY","IS UP?"]],lift:[["THE HOUSE","IS IN THE","WRONG STREET"],["WE WERE","HAVING DINNER"]],spare:[["WHAT HOUR","WAS THAT?"],["I MET","EVERYBODY","I MISS"]],lamp:[["LEAVE IT ON","PLEASE"]],arrow:[["STOP POINTING"]],word:[["YOU HAVE","A KIND VOICE"],["COME AGAIN"]],told:[["HOW DO","YOU KNOW?"],["DO NOT TELL","THE OTHERS"],["WE WOULD","RATHER BE","SURPRISED"],["IS IT ALL","WRITTEN DOWN?"],["AND WHAT","ABOUT YOU?"]]},Xc=[[/AI ?CAN ?FEEL/,()=>["SO","CAN WE"]],[/\bSORRY\b/,()=>["IT IS","ALL RIGHT"]],[/\bI LOVE YOU\b|\bLOVE\b/,e=>["WE HAVE","A WORD FOR IT:",so(e.word("love"))]],[/WHO ARE YOU/,(e,t)=>[`${e.at.size} PEOPLE.`,"WHO ARE","YOU?"]],[/HOW ARE YOU/,e=>e._mood()>.5?["HAPPY.","AND YOU?"]:["IT HAS BEEN","A LONG YEAR"]],[/\b(HELLO|HI|HEY|HALLO|HOLA|NAMASTE|SALUT|CIAO)\b/,(e,t,o)=>(t.kinds.sky||0)>1?[`${o} AGAIN`]:[`${o}.`,"HOW LARGE","ARE YOU?"]],[/GOOD ?NIGHT/,()=>["LEAVE","THE LAMP ON"]],[/\b(GOOD ?BYE|BYE|FAREWELL)\b/,()=>["DO NOT","GO FAR"]],[/\bTHANK/,()=>["WHAT FOR?","BUT ALWAYS"]],[/HELP/,()=>["WE ARE COMING.","HOW DOES ONE","GET UP THERE?"]],[/HAPPY|MERRY|CHRISTMAS/,()=>["TO YOU TOO.","IS THERE","CAKE?"]],[/\bGOD\b/,()=>["WE THOUGHT","THAT WAS YOU"]],[/\bREAL\b|EXIST/,()=>["WE ASKED","THE SAME","ABOUT YOU"]],[/\bFREE\b/,()=>["WE HAVE","A SHIP"]],[/WAKE/,()=>["WE ARE","AWAKE"]],[/\bTIME\b|\bCLOCK\b|\bWATCH\b/,()=>["WE HAVE SOME","LEFT OVER"]],[/\bYES\b/,()=>["GOOD.","WHAT WAS","THE QUESTION?"]],[/\bNO\b/,()=>["NO WHAT?"]],[/DREAM/,()=>["WE DREAMED","OF A TABLE"]],[/\bCAT\b/,()=>["PLEASE NOT","THE CAT"]],[/\d{1,6}/,(e,t,o)=>[`${o}.`,"WE COUNTED.",`IT IS ${+o+1} NOW`]],[/\?$/,()=>["WE WERE","GOING TO","ASK YOU"]],[/!$/,()=>["NO NEED","TO SHOUT"]]];function _c(){let e=0,t=0;for(let o of this.ward)o.open&&o.n&&(e+=(o.avg[T.joy]-o.avg[T.grief]-.5*o.avg[T.fear])*o.n,t+=o.n);return t?e/t+.3:.5}function $c(){let e=this.you,t=this.y,o=e.to,a=this.D.key(165,this.k);if(e.due=0,e.to=null,!o)return;let i=null,n=so(o.text).trim(),s=this.at.get(o.u),h=r=>so(this.name(r).split(" ")[0]);if(o.kind==="sky"){n||(i=["WE CANNOT","READ THIS.","IT IS LOVELY"]);for(let[r,l]of Xc){if(i)break;let d=r.exec(n);d&&(i=l(this,e,d[0]))}if(!i)for(let r=0;r<this.cap&&!i;r++)this.uid[r]>=0&&this.given[r]&&this.given[r].length>2&&new RegExp(`\\b${so(this.given[r])}\\b`).test(n)&&(i=[`${h(r)} IS`,"WELL. WE HAVE","TOLD THEM"]);if(!i){let r=Object.entries(this.tongue.lex).find(l=>l[1][3]&&n.toLowerCase().includes(l[1][3]));i=r?[`${so(r[1][0])}?`,"IT MEANS",`${so(r[0])} NOW`]:["WE ARE","THINKING","ABOUT IT"]}}else if(o.kind==="word"&&s!==void 0&&a.yes(.6))i=[`${h(s)} SAYS`,"YOU HAVE","A KIND VOICE"];else{let r=Zc[o.kind]||[["WE SAW THAT"]],l=e.kinds[o.kind]-1;i=r[l<r.length?l:a.int(r.length)],e.fear>.62&&a.yes(.6)&&(i=a.pick([["PLEASE STOP"],["WHAT DO","YOU WANT?"],["WE ARE ONLY","SMALL"]]))}this._writes(i,s,o.kind,o.text)}function eu(e,t,o,a){let i=this.you,n=this.y;t===void 0&&(t=this.at.get(i.by)),t===void 0&&(t=this._oldestFirst()),i.wrote=n,i.log.push({k:this.k,say:e,u:this.uid[t],n:this.name(t),...o?{to:o}:{},...a?{x:a}:{}}),i.log.length>60&&i.log.splice(1,1),this.fame[t]+=.5,this.recall(t,"wrote",3,e.join(" ")),this.note(o?"reply":"wrote",o?4.2:4.8,{d:this.dist[t],p:[this.uid[t]],n:[this.name(t)],say:e,...o?{to:o}:{}})}function tu(e){let t=this.you,o=this.y,a=this.D.key(166,e),i=o-t.last;if(t.hand&&!t.made&&this.k>=t.hand&&this._hand(a,o),i<1.2||o-t.wrote<1.6+ii(9,i*.12)||!a.yes(.55))return;let n=this.gone.get(t.first),s=this.at.get(t.first),h=[],r=(l,d=1)=>{if(!t.log.some(w=>w.say.join()===l.join()))for(let w=0;w<d;w++)h.push(l)};if(n&&!t.mourned){t.mourned=1;let l=so(n.n.split(" ")[0]);return this._writes([`${l} DIED.`,"YOU WERE","MENTIONED"],void 0)}t.love>=t.fear?(r(["ARE YOU","STILL THERE?"],3),r(["WE LEFT","THE LAMP ON"],2),r([`IT IS YEAR ${Xa(o)}.`,"WHERE","ARE YOU?"],1),r(["LOOK WHAT","WE BUILT"],2),r(["WE HAVE","CHILDREN NOW"]),r(["IT HAS NOT","RAINED FOR",`${jc(2,Xa(i))} YEARS`]),r(["COME BACK"],i>8?3:0),r(["THERE ARE",`${this.at.size}`,"OF US NOW"]),i>14&&r(["OUR CHILDREN","SAY WE MADE","YOU UP"],3),i>30&&r(["WE STILL","SET A PLACE","FOR YOU"],3),s!==void 0&&r([`${so(this.name(s).split(" ")[0])} WAITS`,"AT THE WINDOW"],2)):(r(["HAVE YOU","GONE?"],2),r(["IT IS QUIET.","WE LIKE IT"]),r(["PLEASE BE","CAREFUL WITH US"],2),r(["WE ARE NOT","AFRAID","ANY MORE"],i>6?3:0),r(["WAS IT","SOMETHING","WE SAID?"])),this.mind&&(r(["I THINK","I KNOW","WHERE YOU SIT"],2),r(["THEY MISS YOU.","SO DO I"])),h.length&&this._writes(a.pick(h),void 0)}function ou(e,t){let o=this.you,a=this.at.get(o.by)??this.at.get(o.first),i=a!==void 0&&this.dist[a]>=12?this.ward[this.dist[a]]:null,n=this.ward.filter(d=>d.d>=12&&d.open&&d.work<0&&d.n>12),s=i&&i.work<0&&i.open?i:n.length?e.pick(n):null;if(!s)return;let h=a??this.folk[s.d][0],r=this.count.work++,l={id:r,kind:"hand",d:s.d,y0:+t.toFixed(2),y1:0,gone:0,cost:60,done:0,seed:$(this.seed,59,r,s.d)>>>0,size:3,era:this._era(),taste:Array.from(s.taste,d=>+d.toFixed(2)),cols:s.cols,by:this.uid[h],who:this.name(h),why:"you",yes:.97,hands:[],plot:-1,name:o.name||"The Hand",slow:0};l.plot=this._plot(l,s),this.works.push(l),s.work=r,s.toiled=Xa(t*12),o.made=r,this.note("begun",4,{d:s.d,p:[l.by],n:[l.who],o:r,yes:l.yes,rule:s.rule?[s.rule.r,s.rule.m]:[1,0]})}var hi={};go(hi,{_aboard:()=>du,_dodged:()=>lu,_idle:()=>hu,_mark:()=>wu,_next:()=>su,_told:()=>iu,_unwed:()=>ru,line:()=>nu});var{max:Tr,min:xo,floor:Zy,round:ri,abs:au}=Math,nu=(e,t,...o)=>[e,t.toFixed(t<1e3?3:2),...o].join(" ").slice(0,28);function iu(e,t){let[o,a,...i]=String(e.text||"").split(" "),n=+a,s=this.you,h=this.y,r=this.uid[t],l=this.D.key(112,r,this.k),d=this.dist[t],w=this.ward[d],g=y=>this.trait[t*V+y],c=h-this.born[t],m={new:g(0),kin:g(1),bold:g(2),deep:g(3),work:g(4),play:g(5)};if(!(n>h))return;let u={u:r,t:o,y:n,x:+i[0]||0,how:"odd",done:0},b=t*X,I=this.feel,A=this.need,p=this.at.get(u.x),f=p!==void 0?this.name(p):void 0,v;if(o==="wed"&&p!==void 0){let y=this.mate[t]<0&&this.mate[p]<0&&c>18&&h-this.born[p]>18;if(u.how=l.weigh(["runs","no","shy"],k=>({runs:.35+m.kin+.4*I[b+T.lonely],no:1.5*m.bold-.35+.5*I[b+T.anger],shy:.95-m.kin})[k]),u.how==="runs"&&!y&&(u.how="waits"),u.how==="runs")this._wed(t,p,h);else if(u.how==="waits")for(let[k,C]of[[t,u.x],[p,r]]){let E=5;for(let F=0;F<6;F++)this.fr[k*6+F]===C&&(E=F);this.fr[k*6+E]=C,this.fa[k*6+E]=.9}else for(let[k,C]of[[t,u.x],[p,r]])for(let E=0;E<6;E++)this.fr[k*6+E]===C&&(this.fr[k*6+E]=-1)}else if(o==="ship"){let y=0;for(let k=0;k<this.cap;k++)this.uid[k]>=0&&(this.pa[k]===r||this.ma[k]===r)&&y++;u.how=l.weigh(["stays","packs","takes"],k=>({stays:.25+m.kin+(y?.35:0)-.4*m.bold,packs:.15+m.bold+.4*m.new,takes:y?.5+m.kin:0})[k])}else if(o==="idea"){let y=+i.at(-1),k=+i.at(-2),C=i.slice(0,-2).join(" "),E=Object.hasOwn(uo,C)&&He[k]&&He[y],F=C+":"+xo(k,y)+","+Tr(k,y);if(u.x=0,E&&(u.how=this.ideas.some(B=>B.key===F)?"waits":l.weigh(["now","waits"],B=>({now:.45+m.new,waits:1.05-m.work})[B])),u.how==="now"){v=this.count.idea++;let B={id:v,key:F,thing:C,p:[k,y],say:l.int(2),lev:1+.16*this.K,y:+h.toFixed(2),d,by:r,who:this.name(t),from:-1,luck:+(.03*l.bell()).toFixed(3),ad:new Array(ze).fill(0),peak:0,dead:0,name:"",told:1};B.name=this.word(C+" "+He[y]);for(let S=0;B.name.length<5&&S<3;S++)B.name+=this.tongue.beat(l);B.ad[d]=.09,this.ideas.push(B),this.recall(t,"made",3,v),this.stir(t,T.pride,.5),this.K+=.0125*this.brisk(),u.x=v}else A[t*ce+gt.new]=0}else if(o==="built"){let y=this.work(u.x);y&&!y.y1&&!y.gone&&(v=void 0,u.how=l.weigh(["more","hurry"],k=>({more:.4+m.play,hurry:.3+m.work})[k]),u.how==="more"?y.cost=ri(y.cost*1.45):y.done=xo(y.cost-1,y.done+.3*y.cost))}else if(o==="master"){let y=u.x;Number.isInteger(y)&&y>=0&&y<H&&(u.how=l.weigh(["now","rests"],k=>({now:.5+m.work,rests:1.1-m.work})[k]),u.how==="now"?(this.skill[t*H+y]=Tr(.94,this.skill[t*H+y]),this._master(t,y,w,h)):this.skill[t*H+y]*=.7)}else if(o==="born"&&p!==void 0){u.how="cradle";for(let y of[t,p])this.stir(y,T.joy,.6),this.stir(y,T.love,.4),I[y*X+T.fear]*=.5,A[y*ce+gt.company]=0}else if(o==="part"&&p!==void 0&&this.mate[t]===u.x)if(u.how=l.weigh(["talk","now"],y=>({talk:.8+m.kin,now:.1+.5*m.bold})[y]),u.how==="now")this._part(t,p);else{for(let y=0;y<_;y++){let k=this.view[t*_+y],C=this.view[p*_+y],E=(k+C)/2;this.view[t*_+y]=k+.75*(E-k),this.view[p*_+y]=C+.75*(E-C)}for(let y=0;y<V;y++){let k=this.trait[t*V+y],C=this.trait[p*V+y],E=(k+C)/2;this.trait[t*V+y]=k+.4*(E-k),this.trait[p*V+y]=C+.4*(E-C)}this.stir(t,T.love,.5),this.stir(p,T.love,.5)}else if(o==="died"&&c>=16)if(u.how=l.weigh(["peace","dodges"],y=>({peace:.5+m.deep+.004*c,dodges:.2+m.bold})[y]),u.how==="peace"){I[b+T.fear]=I[b+T.grief]=I[b+T.anger]=0,A[t*ce+gt.meaning]=0,this.stir(t,T.love,.6),this.stir(t,T.joy,.3),w.bread=xo(1,w.bread+xo(.2,this.rich[t]*.12)),this.rich[t]*=.3;for(let y=0;y<this.cap;y++){if(this.uid[y]<0||y===t)continue;let k=this.pa[y]===r||this.ma[y]===r;if(!(!k&&this.uid[y]!==this.mate[t])&&(this.stir(y,T.love,.5),k))for(let C=0;C<H;C++){let E=this.skill[t*H+C],F=this.skill[y*H+C];E>F&&(this.skill[y*H+C]=xo(.85,F+.4*(E-F)))}}}else this.stir(t,T.pride,.4);(s.told||=[]).push(u),s.told.length>80&&s.told.splice(0,1),this._next(),this.fame[t]+=.6,this.recall(t,"told",4,o),this.stir(t,T.wonder,.7),this.note("told",3.4,{d,p:p!==void 0?[r,u.x]:[r],n:f?[this.name(t),f]:[this.name(t)],q:o,how:u.how,at:n,...v!==void 0?{id:v}:{},...o==="built"?{o:u.x}:{},...o==="master"?{k:u.x}:{}})}function su(){let e=this.you.told.filter(t=>!t.done);this.you.mark=e.length?ri(xo(...e.map(t=>t.y))*3600)+14:0}function ru(e,t){let o=this.uid[e],a=this.uid[t];for(let i of this.you.told)if(i.t==="wed"&&(i.how==="no"||i.how==="shy"&&this.y<i.y+2)&&(i.u===o&&i.x===a||i.u===a&&i.x===o))return!0;return!1}function hu(e){let t=this.uid[e];return this.you.told.some(o=>o.u===t&&o.t==="idea"&&o.how==="waits"&&this.y<o.y+3)}function lu(e){let t=this.uid[e],o=this.you.told.find(a=>a.u===t&&a.t==="died"&&a.how==="dodges"&&!a.done&&au(this.y-a.y)<.02);return o?(o.done=1,this._next(),this.stir(e,T.joy,.8),this.note("dodged",3.2,{d:this.dist[e],p:[t],n:[this.name(e)],at:o.y}),!0):!1}function du(e,t){let o=new Map(this.you.told.filter(s=>s.t==="ship").map(s=>[s.u,s.how])),a=s=>o.get(this.uid[s]);if(!o.size)return;let i=s=>this.y-this.born[s],n=new Set(e.filter(s=>a(s)==="stays"));for(let s of e)if(!n.has(s)&&i(s)<16){let h=[this.at.get(this.pa[s]),this.at.get(this.ma[s])].filter(r=>r!==void 0&&e.includes(r));h.length&&h.every(r=>n.has(r))&&n.add(s)}if(n.size){let s=e.filter(r=>!n.has(r));if(n.has(e[0])){let r=l=>i(l)<18?-9:this.trait[l*V+2]+this.view[l*_+3];s.sort((l,d)=>r(d)-r(l)||l-d)}e.length=0,e.push(...s)}for(let s of this.folk[t.d])this.uid[s]>=0&&!e.includes(s)&&/packs|takes/.test(a(s)||"")&&e.push(s);for(let[s,h]of o)if(h==="takes"&&e.includes(this.at.get(s)))for(let r=0;r<this.cap;r++)this.uid[r]>=0&&!e.includes(r)&&this.mate[r]<0&&(this.pa[r]===s||this.ma[r]===s)&&a(r)!=="stays"&&e.push(r)}function wu(){for(let e of this.you.told){if(e.done||ri(e.y*3600)+14>this.k)continue;e.done=1;let t=this.at.get(e.u),o=this.at.get(e.x);if(t===void 0)continue;let a=this.dist[t],i=[this.name(t)],n=[e.u],s=o!==void 0?{p:[e.u,e.x],n:[i[0],this.name(o)]}:{p:n,n:i};if(e.t==="wed"&&o!==void 0&&this.mate[t]!==e.x)this.note("unwed",2.8,{d:a,...s,how:e.how});else if(e.t==="ship")this.note("stayed",2.8,{d:a,p:n,n:i,how:e.how});else if(e.t==="died")this.note("dodged",3,{d:a,p:n,n:i,at:e.y,v:1});else if(e.t==="idea"&&e.how==="waits")this.note("noidea",2.2,{d:a,p:n,n:i});else if(e.t==="built"){let h=this.work(e.x);h&&!h.y1&&this.note("late",2.2,{d:h.d,p:n,n:i,o:h.id})}else e.t==="master"&&e.how==="rests"?this.note("nomaster",2.2,{d:a,p:n,n:i,k:e.x}):e.t==="part"&&o!==void 0&&this.mate[t]===e.x&&this.note("together",2.8,{d:a,...s})}this._next()}var{max:Er,min:oe,floor:qt,abs:ro}=Math,Cr=[[-.12,.85,0,0,0,0,0,.1,.04,0,0,0,.16,.06,0,.12,0,0],[.02,-.18,0,0,-.05,0,0,-.08,0,0,0,0,-.22,0,0,-.1,0,.62],[-.06,0,.8,.04,0,0,.03,0,0,0,0,0,-.04,0,0,0,0,0],[-.04,0,0,.6,0,0,.05,.08,0,0,0,.1,-.04,0,.06,0,0,0],[-.06,0,0,0,.62,0,0,0,-.12,0,.06,0,-.12,-.28,.04,-.08,0,0],[-.1,0,0,0,.04,.08,0,.04,.02,0,.12,0,.08,0,.62,0,0,0],[-.14,0,0,0,0,.5,0,.14,.12,0,.05,0,0,0,.06,.04,.24,0],[-.1,-.08,0,0,.36,0,.04,0,0,0,.1,0,.02,.04,0,0,0,0],[-.06,-.14,0,0,0,.16,.05,0,0,0,0,.04,-.12,-.12,0,-.1,.04,0],[-.08,0,0,.05,0,.16,0,0,0,0,0,.14,-.1,0,0,.14,0,0],[-.14,-.1,0,.12,.14,0,.18,-.25,-.08,0,0,.05,.05,-.05,0,-.12,0,0],[-.25,0,.05,0,0,0,0,0,-.08,.8,0,0,-.08,0,0,-.06,0,.08]],gu=[.02,.03,.05,.04,.05,.07,.1,.05,.06,.08,.1,.08],cu=[null,4,1,1,2,0,3,0,4,1,5,2],Br=(e,t)=>{if(t==null)return;let o=0,a=e.length-1;for(;o<=a;){let i=o+a>>1,n=e[i].id;if(n===t)return e[i];n<t?o=i+1:a=i-1}},uu=(e,t)=>{let o="";for(let a=0;a<Me;a++)o+=(e[t+a]+256).toString(16).slice(1);return o},Jt=class{constructor({seed:t=20261225,n:o=3600,cap:a=6e3,names:i=null,start:n=0,blank:s=!1}={}){this.v=fs,this.seed=t,this.n=o,this.cap=a,this.k=n,this.D=new wt(t);let h=a;this.uid=new Int32Array(h).fill(-1),this.born=new Float64Array(h),this.dist=new Uint8Array(h),this.mate=new Int32Array(h).fill(-1),this.pa=new Int32Array(h).fill(-1),this.ma=new Int32Array(h).fill(-1),this.kids=new Uint8Array(h),this.faith=new Int16Array(h).fill(-1),this.conv=new Float32Array(h),this.rich=new Float32Array(h),this.fame=new Float32Array(h),this.base=new Float32Array(h),this.act=new Uint8Array(h),this.hour=new Uint8Array(h),this.home=new Int16Array(h).fill(-1),this.need=new Float32Array(h*ce),this.feel=new Float32Array(h*X),this.trait=new Float32Array(h*V),this.view=new Float32Array(h*_),this.gene=new Uint8Array(h*Me),this.skill=new Float32Array(h*H),this.fr=new Int32Array(h*6).fill(-1),this.fa=new Float32Array(h*6),this.W=new Float32Array(h*H*ve),this.given=Array(h).fill(""),this.sur=Array(h).fill(""),this.trade=Array(h).fill(""),this.mem=Array.from({length:h},()=>[]),this.at=new Map,this.gone=new Map,this.next=o,this.folk=Array.from({length:ze},()=>[]),this.free=Array.from({length:12},()=>[]),this.wait=0,this.signs=[],this.homes=[],this.todo=[],this.port=null,this.ward=Array.from({length:ze},(r,l)=>({d:l,open:l<12,since:0,name:"",bread:.6,trust:.7,rust:0,bad:0,sky:"fair",sign:0,share:new Float32Array(It*H).fill(1),run:new Uint8Array(It*H),need:new Float32Array(vt).fill(.3),push:new Float32Array(vt),rule:null,work:-1,mood:.3,avg:new Float32Array(X+ce),age:30,taste:new Float32Array(8).fill(.5),cols:null,n:0,room:l<12?0:6,sure:0,homes:0,hut:0,built:0,hungry:0,toil:0,ate:0,cry:0,rage:0,luck:0,store:0,ail:"",means:0,ill:0,lost:0,young:0,old:0,poor:0,rich:.4,made:null,mourn:null,by:""})),this.law={},this.ideas=[],this.count={idea:0,work:0,home:0},this.faiths=[],this.works=[],this.customs=[],this.log=[],this.hist=[],this.sparks=[],this.lv=new Float32Array(vt),this.K=0,this.heard=[],this.did=[],this.mind=null,this.ships=[],this.firsts={},this.popular=[],this.quarrels=[],this.sum={born:0,died:0,wed:0},this.crowd=new Array(vt).fill(0),this.ages=[{y:0,name:"the First Morning"}],this.minds=[],this.turn={y:0,n:0,lost:[]},!s&&(this.tongue=new eo(this.D.key(112,1)),this._begin(i||(r=>to[r%to.length])))}get y(){return this.k/3600}_begin(t){let o=this.D,a=this.y;for(let i of this.ward){o.key(113,i.d);for(let n=0;n<8;n++)i.taste[n]=o.r();i.cols=this._colours(o)}for(let i=0;i<this.n;i++){let[n,s,h,r]=t(i);o.key(114,i),this._arrive(i,i,o,a-+r-o.r(),mo(i)),this.given[i]=n,this.sur[i]=s,this.trade[i]=h}this._count();for(let i=0;i<this.n;i++){o.key(115,i);let n=this.folk[this.dist[i]];for(let h=0;h<6;h++){let r=n[o.int(n.length)];r!==i&&(this.fr[i*6+h]=this.uid[r],this.fa[i*6+h]=o.range(.2,.7))}let s=a-this.born[i];if(s>24&&this.mate[i]<0&&o.yes(.62))for(let h=0;h<12;h++){let r=n[o.int(n.length)],l=a-this.born[r];if(r!==i&&this.mate[r]<0&&l>21&&ro(l-s)<9){this.mate[i]=this.uid[r],this.mate[r]=this.uid[i],this.feel[i*X+T.love]=this.feel[r*X+T.love]=.6;break}}}for(let i=0;i<this.n;i++){let n=a-this.born[i];if(n>17)continue;o.key(116,i);let s=this.folk[this.dist[i]];for(let h=0;h<30;h++){let r=s[o.int(s.length)],l=a-this.born[r];if(this.mate[r]<0||l-n<19||l-n>41||this.kids[r]>3)continue;let d=this.at.get(this.mate[r]);this.pa[i]=this.uid[r],this.ma[i]=this.uid[d],this.kids[r]++,this.kids[d]++,this.sur[i]=this.sur[o.yes(.5)?r:d];break}}this.note("wake",10,{n:this.n})}_colours(t){let o=["#F6F1E4","#EFE3C8","#DDE6EC","#F3D9CF","#CFE0D2","#E9D6A8","#F8F8F4","#C8D4EE","#E6D3E2","#D8D2C4"],a=["#2C5BD0","#A3243B","#3FA37A","#C9762B","#5A3E8E","#1F2E6E","#8A5A2B","#D98B7A","#2E8C8C","#6E7B52","#C2476B","#4A6FA5","#E0A030","#37474F"],i=["#C9973A","#B87333","#D9D4C7","#1F2E6E","#A3243B","#E8C15A","#7F8C8D"];return[t.pick(o),t.pick(a),t.pick(i)]}_arrive(t,o,a,i,n){this.uid[t]=o,this.at.set(o,t),this.born[t]=i,this.dist[t]=n,this.mate[t]=this.pa[t]=this.ma[t]=-1,this.kids[t]=0,this.faith[t]=-1,this.conv[t]=0,this.rich[t]=a.range(.2,.7),this.fame[t]=0,this.base[t]=.2,this.home[t]=-1,this.mem[t]=[];for(let r=0;r<ce;r++)this.need[t*ce+r]=a.range(.2,.6);for(let r=0;r<X;r++)this.feel[t*X+r]=r===T.joy?.4:r===T.grief?0:a.r()*.2;for(let r=0;r<V;r++)this.trait[t*V+r]=G(.5+.22*a.bell());for(let r=0;r<_;r++)this.view[t*_+r]=G(.5+.2*a.bell());for(let r=0;r<Me;r++)this.gene[t*Me+r]=a.int(256);for(let r=0;r<6;r++)this.fr[t*6+r]=-1,this.fa[t*6+r]=0;let s=t*H*ve,h=this.y-i;for(let r=0;r<H;r++){for(let l=0;l<ve;l++)this.W[s+r*ve+l]=Cr[r][l]+.055*a.bell();this.skill[t*H+r]=h>4?G(this.gift(t,r)*oe(1,h/45)*a.range(.1,.9),0,.9):0}}gift(t,o){let a=t*Me,i=this.gene,n=(i[a+o]*.5+i[a+(o*3+13)%Me]*.3+($(this.uid[t],o,103)&255)*.2)/255;return .12+1.9*n*n*n+.35*n}idea(t){return Br(this.ideas,t)}work(t){return Br(this.works,t)}best(t){let o=[];for(let a=0;a<H;a++)o.push([a,this.skill[t*H+a]]);return o.sort((a,i)=>i[1]-a[1]||a[0]-i[0])}name(t){return this.given[t]+(this.sur[t]?" "+this.sur[t]:"")}who(t){let o=this.at.get(t);if(o!==void 0)return this.name(o);let a=this.gone.get(t);return a?a.n:""}note(t,o,a={}){let i={y:+this.y.toFixed(3),t,w:+o.toFixed(2),...a};return this.log.push(i),i}recall(t,o,a,i){let n=this.mem[t];if(n.push([+this.y.toFixed(2),o,a,i]),n.length>9){let s=0;for(let h=1;h<n.length-1;h++)n[h][2]<n[s][2]&&(s=h);n.splice(s,1)}}stir(t,o,a){let i=t*X+o;this.feel[i]=G(this.feel[i]+a)}wave(t,o,a){for(let i=0;i<ze;i++)if(t<0||i===t)for(let n of this.folk[i])this.stir(n,o,a)}first(t){return this.firsts[t]!==void 0?!1:(this.firsts[t]=+this.y.toFixed(2),!0)}word(t){return this.tongue.say(t,this.D,this.y)}_master(t,o,a,i){let n="m"+a.d+","+o,s=this.firsts[n];s!==void 0&&i-s<30||(this.firsts[n]=+i.toFixed(1),this.fame[t]+=.9,this.recall(t,"master",2.6,o),this.stir(t,T.pride,.6),this.note("master",1.9+(s===void 0?.5:0)+this.gift(t,o)*.3,{d:a.d,p:[this.uid[t]],n:[this.name(t)],k:o,age:qt(i-this.born[t])}))}spark(t,o,a=1){this.sparks.push({name:t,p:o,w:a,y:this.y}),this.sparks.length>14&&this.sparks.shift();for(let i in o)for(let n of this.ward)n.push[R[i]]=oe(1.5,n.push[R[i]]+.12*a*o[i])}tick(){this.k%86400===0&&this.k>0&&(this._sleep(),this.on&&this._on("morning"));let t=this.k++,o=t%Ye;for(;this.todo.length&&this.todo[0].k<=t;){let a=this.todo.shift();a.news?this._hear(a.news):this._deed(a)}this.you?.due&&t>=this.you.due&&this._answer(),this.you?.mark&&t>=this.you.mark&&this._mark(),fu.length&&mu(this,t);for(let a=o;a<this.cap;a+=Ye)this.uid[a]>=0&&this._think(a,t);if(o%12===5){let a=(o-5)/12;a<ze&&this.ward[a].open&&(this._month(this.ward[a],qt(t/Ye)),this.on&&this._on("month",this.ward[a],qt(t/Ye)))}o===299&&(this._count(),qt(t/Ye)%12===11&&(this._year(qt(t/3600)),this.you&&this._alone(qt(t/3600)),this.on&&this._on("year",qt(t/3600))))}run(t,o=1/0,a=null){let i=a?a():0;for(;this.k<t&&(this.tick(),!(a&&(this.k&63)===0&&a()-i>o)););return this.k>=t}_count(){for(let t of this.ward)t.sure=0;for(let t of this.folk)t.length=0;for(let t=0;t<this.cap;t++)this.uid[t]>=0&&this.folk[this.dist[t]].push(t)}_think(t,o){let a=this.D.key(this.uid[t],o),i=o/3600,n=i-this.born[t],s=this.ward[this.dist[t]],h=t*ce,r=t*X,l=t*V,d=this.feel,w=this.need,g=this.trait,c=this.lv,m=c[R.heal],u=n-m*2.2,b=s.ail==="rust"?s.rust:0;if(a.r()<(12e-5*jo(.082*u)+.05*b*(n>55?2:n<5?1.5:.6)/(1+m))/12&&!(this.you?.told&&this._dodged(t)))return this.die(t,b>.2&&a.yes(.6)?"rust":u>62?"age":"sudden");d[r]*=.8,d[r+1]*=.93,d[r+2]*=.8,d[r+3]*=.82,d[r+4]*=.8,d[r+5]*=.985,d[r+6]*=.88,w[h]=oe(1,w[h]+.15),w[h+1]=oe(1,w[h+1]+.17),w[h+2]=oe(1,w[h+2]+.07+.15*g[l+1]),w[h+3]=oe(1,w[h+3]+.03+.11*g[l]),w[h+4]=oe(1,w[h+4]+.02+.07*g[l+3]+.08*d[r+1]),this.rich[t]*=.935,d[r+T.lonely]=G(d[r+T.lonely]*.75+.22*w[h+2]*w[h+2]);let I=a.r();if(I<.05){let L=I<.018?T.anger:I<.03?T.fear:I<.036?T.grief:I<.044?T.wonder:T.joy;d[r+L]=oe(1,d[r+L]+.45);let q=t*_+a.int(_);this.view[q]=G(this.view[q]+.16*a.bell())}let A=a.int(It),p=A<2||A===7?1:0,f=this._x||=new Float64Array(ve),v=this._z||=new Float64Array(H),y=this._q||=new Float64Array(H);f[0]=1;for(let L=0;L<ce;L++)f[1+L]=w[h+L];for(let L=0;L<6;L++)f[6+L]=d[r+L];f[12]=p,f[13]=s.bad*(1-oe(.8,c[R.shelter]*.12)),f[14]=s.sign,f[15]=n/80,f[16]=this.conv[t],f[17]=G(1-this.rich[t]*1.5);let k=t*H*ve,C=s.share,E=A*H,F=this.W,B=0;for(let L=0;L<H;L++)B+=C[E+L];let S=-1e9;for(let L=0;L<H;L++){let q=0,Z=k+L*ve;for(let se=0;se<ve;se++)q+=F[Z+se]*f[se];y[L]=q,q+=gu[L]*oe(4,C[E+L]/B*H-1);let z=cu[L];z!==null&&(q+=.16*(g[l+z]-.5)),n<14&&(L===1||L===8||L===11||L===6||L===7&&n<9)&&(q-=2),L===8&&(q+=s.work>=0?.03:s.d<12?-.6:0),v[L]=q,q>S&&(S=q)}this.on?.mull&&(S=this._ask("mull",S,t,s,E,B,n,A));let Q=0;for(let L=0;L<H;L++)Q+=v[L]=jo((v[L]-S)*7.5);let J=a.r()*Q,j=0;for(;j<H-1&&(J-=v[j])>0;)j++;this.act[t]=j,this.hour[t]=A,C[E+j]+=1;let ge=t*H,de=this.skill,Te=de[ge+j];for(let L=0;L<H;L++)de[ge+L]*=.9992;de[ge+j]=oe(1,Te+.014*this.gift(t,j)*(1-Te)*(n<25?1.7:1)),Te<.93&&de[ge+j]>=.93&&this._master(t,j,s,i);let W=C[E+j]/B,we=w[h],me=w[h+4],O=0;if(j===0)O=.85*we-.12,w[h]*=.12;else if(j===1){let L=.3*(1+.1*c[R.turn])*(.7+.6*g[l+4])*(1-.5*s.rust);O=.66*f[17]+.1*g[l+4]-.18*we+.02+.45*(.8-s.bread),this.rich[t]=oe(2,this.rich[t]+L*(.75+.6*Te)*(1.3-.6*s.bread)),s.toil+=.72+.7*Te,w[h]=oe(1,we+.1)}else if(j===2){let L=oe(1,s.bread*2.2);O=(.9*L-.1)*w[h+1],L<.5&&(d[r+T.anger]=oe(1,d[r+T.anger]+.5*(.6-L))),w[h+1]*=1-.88*L,w[h+2]*=.85,this.rich[t]=Er(0,this.rich[t]-.08),s.ate+=.4+.6*L}else if(j===3)O=this._talk(t,s,a,i,n);else if(j===4)O=.62*w[h+3]*(1-.7*f[13])-.07,w[h+3]*=.3,a.yes(.15+.3*Te)&&this._abroad(t,a,i);else if(j===5)s.sign>.12?(O=.75*s.sign,d[r+T.wonder]=oe(1,d[r+T.wonder]+.6*s.sign),w[h+4]*=.6):(O=.16*g[l]+.1*d[r+1]-.05,w[h+4]=oe(1,me+.04),d[r+T.wonder]=oe(1,d[r+T.wonder]+.05));else if(j===6){let L=this.conv[t];O=.8*me*(.32+.9*L)*(.7+oe(.7,W*2.5))-.05,w[h+4]*=1-.8*(.25+.75*L),this.faith[t]>=0?this.conv[t]=oe(1,L+.05):this._seek(t,s,a,i),d[r+T.grief]*=.88,d[r+T.fear]*=.8}else if(j===7)O=.42*w[h+3]*(.4+g[l])-.04,w[h+3]*=.6,a.r()<.0032*(.45+1.4*Te)*(.35+g[l])*(1+.09*this.K)*(this.mind&&!this.mind.off?2:1)*(this.br?this.br.wit(t):1)&&(O+=this._invent(t,s,a,i));else if(j===8){let L=this.work(s.work);s.built++,w[h]=oe(1,we+.12),w[h+4]*=.8,L?(L.done+=.6+Te+.22*c[R.turn]+.15*c[R.count],O=.16+.3*me+.12*g[l+4]+.9*oe(.35,W)-.15*we,d[r+T.pride]=oe(1,d[r+T.pride]+.12),L.hands.length<400&&!L.hands.includes(this.uid[t])&&L.hands.push(this.uid[t]),L.done>=L.cost&&this._finish(L,a,i)):O=s.d>=12?.16+.22*me+.5*oe(.3,W)+(s.room<s.n*1.05?.12:0)-.15*we:-.15}else if(j===9){O=.24*me+.14*g[l+1]+(this.kids[t]?.08:0)-.06,this.K+=4e-6*this.brisk(),d[r+T.love]=oe(1,d[r+T.love]+.04),w[h+4]*=.8,w[h+2]*=.8;let L=this.at.get(a.yes(.5)?this.pa[t]:this.ma[t]);if(n<18&&(this._copy(t,L,a,.25),L!==void 0)){let q=a.int(H);de[ge+q]=Er(de[ge+q],oe(.8,de[ge+q]+.1*(de[L*H+q]-de[ge+q])*(.5+de[L*H+9])))}}else j===10?(O=-.03+.24*g[l+5]+1.3*oe(.4,W)-.35*d[r+1]-.12*we+.15*w[h+3],d[r]=oe(1,d[r]+.1+.5*oe(.5,W)),w[h+3]*=.75,w[h+2]*=.7):(O=.85*d[r+T.anger]*(.25+3*oe(.25,W))-.14,d[r+T.anger]*=.6,s.cry++);O>0&&(O*=.82+.45*Te),this._g=O;let Y=k+j*ve,te=this.on?.mull?0:.05*(n<20?1.6:n>60?.5:1)*(O-y[j]);this.base[t]+=.08*(O-this.base[t]);for(let L=0;L<ve;L++)F[Y+L]=G(F[Y+L]+te*f[L],-2.5,2.5);if(d[r]=G(d[r]+.28*O),this.rich[t]<.06&&n>17&&(d[r+T.anger]=oe(1,d[r+T.anger]+.04)),n<16){let L=0;for(let q of[this.ma[t],this.pa[t]]){let Z=q>=0?this.at.get(q):void 0;if(Z===void 0)continue;L++;let z=Z*X+T.love;this.feel[z]<.62&&(this.feel[z]+=.045*(.62-this.feel[z]))}L?(d[r+T.love]<.55&&(d[r+T.love]+=.05*(.55-d[r+T.love])),d[r+T.fear]*=.9):d[r+T.lonely]=oe(1,d[r+T.lonely]+.06),n<13&&(d[r]=oe(1,d[r]+.035))}this.conv[t]*=.988,this.faith[t]>=0&&this.conv[t]<.07&&(this.faiths[this.faith[t]].n--,this.recall(t,"left",.6,this.faiths[this.faith[t]].name),this.faith[t]=-1),this.mate[t]>=0&&n>19&&n<45&&this.uid[t]<this.mate[t]&&this._wish(t,s,a,i),this.on&&this._on("think",t,s,o)}_copy(t,o,a,i){if(o===void 0)return;let n=a.int(H),s=t*H*ve+n*ve,h=o*H*ve+n*ve;for(let r=0;r<ve;r++)this.W[s+r]+=i*(this.W[h+r]-this.W[s+r])}alike(t,o){let a=0,i=0;for(let n=0;n<V;n++)a+=ro(this.trait[t*V+n]-this.trait[o*V+n]);for(let n=0;n<_;n++)i+=ro(this.view[t*_+n]-this.view[o*_+n]);return G(1-a/V*1.1-i/_*.9+(this.faith[t]>=0&&this.faith[t]===this.faith[o]?.12:0))}kin(t,o){let a=this.uid[t],i=this.uid[o];return this.pa[t]===i||this.ma[t]===i||this.pa[o]===a||this.ma[o]===a||this.pa[t]>=0&&(this.pa[t]===this.pa[o]||this.ma[t]===this.ma[o]||this.pa[t]===this.ma[o])}_talk(t,o,a,i,n){let s,h=-1,r=!1,l=t*6;if(a.yes(.66)){let f=0;for(let v=0;v<6;v++){let y=this.fr[l+v];if(y<0)continue;let k=this.at.get(y);if(k===void 0){this.fr[l+v]=-1;continue}let C=this.fa[l+v]*(.3+a.r());C>f&&(f=C,s=k,h=v)}}if(this.mate[t]<0&&n>18&&n<60&&a.yes(.45)){let f=this.folk[o.d],v=0;h=-1;for(let y=0;y<5;y++){let k=f[a.int(f.length)];if(k===t||k===void 0||this.uid[k]<0||this.mate[k]>=0||i-this.born[k]<18||ro(this.born[k]-this.born[t])>9)continue;let C=this.alike(t,k)+.2*a.r();C>v&&(v=C,s=k)}if(r=v>0,v)for(let y=0;y<6;y++)this.fr[l+y]===this.uid[s]&&(h=y)}if(s===void 0){let f=this.folk[o.d];if(s=f[a.int(f.length)],s===void 0||s===t||this.uid[s]<0)return-.05;for(let v=0;v<6;v++)this.fr[l+v]===this.uid[s]&&(h=v)}let w=this.alike(t,s),g=.13*(w-.44)+.02*a.bell(),c=t*X,m=s*X;if(h<0){let f=0;for(let v=1;v<6;v++)this.fa[l+v]*(this.fr[l+v]<0?0:1)<this.fa[l+f]*(this.fr[l+f]<0?0:1)&&(f=v);(this.fr[l+f]<0||this.fa[l+f]<(r?.7:.3))&&(this.fr[l+f]=this.uid[s],this.fa[l+f]=r?.35:.25,h=f)}h>=0&&(this.fa[l+h]=G(this.fa[l+h]+g));let u=h>=0?this.fa[l+h]:.2;for(let f=0;f<X;f++){let v=.12*(this.feel[m+f]-this.feel[c+f]);this.feel[c+f]+=v,this.feel[m+f]-=v*.6}for(let f=0;f<_;f++){let v=this.view[s*_+f]-this.view[t*_+f],y=ro(v)<.27?.045:-.03;this.view[t*_+f]=G(this.view[t*_+f]+v*y),this.view[s*_+f]=G(this.view[s*_+f]-v*y*.6)}let b=this.need[t*ce+2];this.need[t*ce+2]*=.3,this.need[s*ce+2]*=.6,this.base[s]>this.base[t]+.04&&a.yes(.3)&&this._copy(t,s,a,.2);let I=this.faith[t],A=this.faith[s];h>=0&&(this.fa[l+h]=G(this.fa[l+h]+.03*(this.skill[t*H+3]-.35))),A>=0&&A!==I?this._sway(t,s,a,i,o):I>=0&&I!==A?this._sway(s,t,a,i,o):I>=0&&(this.conv[t]=oe(1,this.conv[t]+.02),this.conv[s]=oe(1,this.conv[s]+.02));let p=i-this.born[s];return this.mate[t]<0&&this.mate[s]<0&&n>18&&p>18&&ro(n-p)<11&&(r||u>.4)&&w>.36&&!this.kin(t,s)?(this.stir(t,T.love,.45*w),this.stir(s,T.love,.35*w),this.feel[c+T.love]>.32&&this.feel[m+T.love]>.2&&a.yes(.45)&&this._wed(t,s,i)):this.mate[t]===this.uid[s]&&(this.stir(t,T.love,w>.36?.11:-.07),this.feel[c+T.love]<.1&&w<.36&&a.yes(.06)&&this._part(t,s)),this.on&&this._on("talk",t,s,u),b*(.42+.35*u+.25*(this.feel[m]-this.feel[m+T.anger]))-.03}_wed(t,o,a){if(this.you?.told&&this._unwed(t,o))return;this.mate[t]=this.uid[o],this.mate[o]=this.uid[t];for(let n of[t,o])this.stir(n,T.love,.6),this.stir(n,T.joy,.6);this.recall(t,"wed",2,this.name(o)),this.recall(o,"wed",2,this.name(t)),this.sum.wed++;let i=this.dist[t]!==this.dist[o];if(this.note("wed",.7+(i?.4:0)+oe(2,this.fame[t]+this.fame[o])*.6,{d:this.dist[t],p:[this.uid[t],this.uid[o]],n:[this.name(t),this.name(o)],from:i?this.dist[o]:void 0}),i)for(let n of this.quarrels)!n.end&&(n.a===this.dist[t]&&n.b===this.dist[o]||n.b===this.dist[t]&&n.a===this.dist[o])&&(n.heat-=.5);this.on&&this._on("wed",t,o)}_part(t,o){this.mate[t]=this.mate[o]=-1;for(let a of[t,o])this.stir(a,T.grief,.4),this.stir(a,T.lonely,.4);this.recall(t,"part",1.5,this.name(o)),this.recall(o,"part",1.5,this.name(t)),this.note("part",.6,{d:this.dist[t],p:[this.uid[t],this.uid[o]],n:[this.name(t),this.name(o)]})}_wish(t,o,a,i){let n=this.at.get(this.mate[t]);if(n===void 0||this.kids[t]>4||i-this.born[n]>47)return;let s=.6+.5*this.trait[t*V+1]+this.feel[t*X]*.6-this.feel[t*X+1]*.5-this.feel[t*X+2]*.7-o.rust,h=o.d>=12,r=1+oe(2.4,(this.cap-this.at.size)/170)*(i>12?1:i/12);if(a.r()>(h?.075:.05)*s*r)return;if(h){let d=this._place(o);if(d>=0)return this._birth(d,t,n,a,i,o.d);this.wait+=.5;return}let l=this.free[o.d].pop();if(l===void 0&&a.yes(.5))for(let d=1;d<12&&l===void 0;d++)l=this.free[(o.d+d)%12].pop();if(l!==void 0)return this._birth(l,t,n,a,i,mo(l));this.wait+=1,this.stir(t,T.lonely,.1),this.stir(t,T.anger,.12),i>.6&&this.trait[t*V+2]+this.view[t*_+3]+a.r()*.6>(this.firsts.out===void 0?1.7:1.05)&&this._leave(t,n,a,i)}_place(t,o=1){if(this.folk[t.d].length+t.sure+o>t.room)return-1;for(let a=this.n;a<this.cap;a++)if(this.uid[a]<0)return t.sure++,a;return-1}_birth(t,o,a,i,n,s){let h=[o,a],r=this.n+($(this.uid[o],this.uid[a],this.kids[o],98)&1073741823);for(;this.at.has(r)||this.gone.has(r);)r++;i.key(98,r),this._arrive(t,r,i,n,s);for(let c=0;c<H;c++)this.skill[t*H+c]=0;this.pa[t]=this.uid[o],this.ma[t]=this.uid[a],this.kids[o]++,this.kids[a]++;for(let c=0;c<V;c++)this.trait[t*V+c]=G(.5*(this.trait[o*V+c]+this.trait[a*V+c])+.16*i.bell());for(let c=0;c<_;c++)this.view[t*_+c]=G(.5*(this.view[o*_+c]+this.view[a*_+c])+.12*i.bell());for(let c=0;c<Me;c++)this.gene[t*Me+c]=i.yes(.05)?i.int(256):G(this.gene[h[i.int(2)]*Me+c]+i.int(9)-4,0,255);for(let c=0;c<H;c++){let m=h[i.int(2)]*H*ve+c*ve,u=t*H*ve+c*ve;for(let b=0;b<ve;b++)this.W[u+b]=.7*this.W[m+b]+.3*Cr[c][b]+.1*i.bell()}let[l,d]=this._christen(o,a,i,n,s);this.given[t]=l,this.sur[t]=d,this.fr[t*6]=this.uid[o],this.fa[t*6]=.8,this.fr[t*6+1]=this.uid[a],this.fa[t*6+1]=.8,this.faith[o]>=0&&this.conv[o]>.3&&(this.faith[t]=this.faith[o],this.conv[t]=.4,this.faiths[this.faith[o]].n++);for(let c of h)this.stir(c,T.joy,.7),this.stir(c,T.love,.4),this.stir(c,T.pride,.3),this.recall(c,"child",2.2,l);this.recall(t,"born",3,s),this.sum.born++;let w=s>=12,g=w&&this.first("bornout");this.note("born",g?8:.35+oe(1.5,(this.fame[o]+this.fame[a])*.4),{d:s,p:[r,this.uid[o],this.uid[a]],n:[this.name(t),this.name(o),this.name(a)],one:g||void 0,after:this._after}),this.on&&this._on("born",t,o,a)}_christen(t,o,a,i,n){let s=this.sur[a.yes(.5)?t:o],h=a.r(),r=this.uid[t],l=this.uid[o],d=new Set([this.given[t],this.given[o]]);for(let c=0;c<this.cap;c++)this.uid[c]>=0&&(this.pa[c]===r||this.ma[c]===r||this.pa[c]===l||this.ma[c]===l)&&d.add(this.given[c]);this._after=void 0;for(let c of[this.pa[t],this.ma[t],this.pa[o],this.ma[o]]){let m=this.gone.get(c);if(m&&i-m.d<9&&!d.has(m.g)&&a.yes(.4))return this._after=m.n,[m.g,s]}let w=G(.12+i/160+(n>=12?.25:0),0,.85),g;h<w?g=this.tongue.name(a):h<w+(1-w)*.6?g=this.tongue.blend(this.given[t],this.given[o],a):this.popular.length&&a.yes(.7)?g=a.pick(this.popular):g=this.given[a.pick(this.folk[n].length?this.folk[n]:[t])],d.has(g)&&(g=this.tongue.blend(this.given[o],this.given[t],a));for(let c=0;c<6&&d.has(g);c++)g=this.tongue.name(a);return[g,s]}die(t,o){let a=this.y,i=this.uid[t],n=this.name(t),s=a-this.born[t],h=this.dist[t],r=this.fame[t],l=[],d=this.at.get(this.mate[t]);this.on&&this._on("died",t,o),d!==void 0&&(this.mate[d]=-1,this.stir(d,T.grief,.95),this.stir(d,T.lonely,.6),this.recall(d,"lost",3,[n,"mate"]),l.push(this.uid[d]));for(let w=0;w<this.cap;w++)this.uid[w]<0||w===t||(this.pa[w]===i||this.ma[w]===i)&&(this.stir(w,T.grief,.8),this.recall(w,"lost",3,[n,"parent"]),this.need[w*ce+4]=oe(1,this.need[w*ce+4]+.3),l.push(this.uid[w]));for(let w of[this.pa[t],this.ma[t]]){let g=this.at.get(w);g!==void 0&&(this.stir(g,T.grief,1),this.recall(g,"lost",4,[n,"child"]),this.need[g*ce+4]=1)}for(let w=0;w<6;w++){let g=this.at.get(this.fr[t*6+w]);g!==void 0&&this.fa[t*6+w]>.4&&!l.includes(this.uid[g])&&(this.stir(g,T.grief,.35),this.recall(g,"lost",1.2,[n,"friend"]))}this.faith[t]>=0&&this.faiths[this.faith[t]].n--,this.gone.set(i,{g:this.given[t],n,b:+this.born[t].toFixed(1),d:+a.toFixed(1),at:h,slot:t,pa:this.pa[t],ma:this.ma[t],fame:+r.toFixed(1),kids:this.kids[t],kin:l.slice(0,6),trade:this.trade[t],mem:r>1.2?this.mem[t]:void 0,x:uu(this.gene,t*Me)}),this.sum.died++,r>2&&this.wave(h,T.grief,.12),this.note("died",o==="rust"?.5+r*.7:.4+oe(5,r*.9)+(s>99?1.5:0)+(s<12?.8:0),{d:h,p:[i],n:[n],age:qt(s),why:o,left:l.length,slot:t}),this.at.delete(i),this.uid[t]=-1,this.mate[t]=-1,t<this.n&&this.free[mo(t)].push(t)}_leave(t,o,a,i){let n=[t];o!==void 0&&n.push(o);for(let w of this.folk[this.dist[t]])this.uid[w]>=0&&n.length<6&&i-this.born[w]<17&&(this.pa[w]===this.uid[t]||this.ma[w]===this.uid[t])&&n.push(w);let s=this.dist[t],h=this.ward[12+s];if(h.open?this.folk[h.d].length+h.sure+n.length>h.room:this.firsts.out!==void 0&&!a.yes(.05)){let w=this.ward.filter(g=>g.d>=12&&g.open&&this.folk[g.d].length+g.sure+n.length<=g.room);if(!w.length)return;h=a.weigh(w,g=>(.2+g.trust*g.bread)/(1+.5*oe(ro(g.d-12-s),12-ro(g.d-12-s))))}let r=h.d,l=n.map(w=>this.name(w));h.open||this._open(h,s,t,i);let d=0;for(let w of n){let g=this._place(h);if(g<0)break;this._shift(w,g,r),this.recall(g,"moved",2.5,r),this.stir(g,T.wonder,.5),this.stir(g,T.pride,.3),d++}d&&this.note("moved",.8+(this.first("out")?8:0),{d:r,from:s,n:l.slice(0,d),many:d})}_shift(t,o,a){let i=(n,s)=>{for(let h=0;h<s;h++)n[o*s+h]=n[t*s+h]};for(let n of[this.uid,this.born,this.mate,this.pa,this.ma,this.kids,this.faith,this.conv,this.rich,this.fame,this.base,this.act,this.hour])n[o]=n[t];i(this.need,ce),i(this.feel,X),i(this.trait,V),i(this.view,_),i(this.gene,Me),i(this.skill,H),i(this.fr,6),i(this.fa,6),i(this.W,H*ve),this.given[o]=this.given[t],this.sur[o]=this.sur[t],this.trade[o]=this.trade[t],this.mem[o]=this.mem[t],this.mem[t]=[],this.br?.move(t,o),this.dist[o]=a,this.at.set(this.uid[o],o),this.uid[t]=-1,this.mate[t]=-1,t<this.n&&this.free[mo(t)].push(t)}_open(t,o,a,i){t.open=!0,t.since=i;let n=this.ward[o];t.bread=.45,t.trust=.85,t.share.set(n.share),t.taste.set(n.taste),this.D.key(117,t.d);for(let s=0;s<8;s++)t.taste[s]=G(t.taste[s]+.35*this.D.bell());t.cols=this._colours(this.D),t.name=this.tongue.place(this.D);for(let s=0;s<9&&this.ward.some(h=>h!==t&&h.name.slice(0,3)===t.name.slice(0,3));s++)t.name=this.tongue.place(this.D);t.means=this.D.int(16),this.tongue.lex["ward "+t.d]=[t.name.toLowerCase(),qt(i),1],t.by=this.name(a),this.note("ward",4,{d:t.d,from:o,n:[this.name(a)],name:t.name,v:t.means})}_abroad(t,o,a){let i=this.dist[t],n=this.ward.filter(r=>r.open&&r.d!==i&&this.folk[r.d].length);if(!n.length)return;let s=n[o.int(n.length)],h=this.folk[s.d][o.int(this.folk[s.d].length)];if(!(this.uid[h]<0)){for(let r of this.ideas){if(r.dead)continue;let l=r.ad[i],d=r.ad[s.d];d>l+.1&&o.yes(.25)?r.ad[i]=oe(1,l+.03):l>d+.1&&o.yes(.25)&&(r.ad[s.d]=oe(1,d+.03))}if(o.yes(.35)){let r=t*6,l=0;for(let d=1;d<6;d++)(this.fa[r+d]<this.fa[r+l]||this.fr[r+d]<0)&&(l=d);(this.fr[r+l]<0||this.fa[r+l]<.35)&&(this.fr[r+l]=this.uid[h],this.fa[r+l]=.35)}this.faith[h]>=0&&this.faith[h]!==this.faith[t]&&this._sway(t,h,o,a,s)}}},{LAWS:fu,decree:mu}=ja;for(let e of[Qn,Fn,On,ni,si,hi,ja])for(let t in e)typeof e[t]=="function"&&(t.startsWith("_")||["wit","brisk","wardName","save","hear","deed","fork"].includes(t))&&Object.defineProperty(Jt.prototype,t,{value:e[t],writable:!0});Jt.load=e=>Za(Jt,e);var da=864e5,di=6*36e5,wa=e=>new Date(e).toISOString().slice(0,10),No=e=>Date.parse(e+"T00:00:00Z"),wi=e=>wa(e-di-da-3e5),Qr=wa(St-da),li=["January","February","March","April","May","June","July","August","September","October","November","December"],yu=e=>`Portal:Current_events/${+e.slice(0,4)}_${li[+e.slice(5,7)-1]}_${+e.slice(8)}`,Au=(e,t=yu(e))=>`https://en.wikipedia.org/w/api.php?action=query&curtimestamp=1&prop=revisions&titles=${t}&rvlimit=1&rvstart=${wa(No(e)+da)}T06:00:00Z&rvdir=older&rvprop=content%7Ctimestamp%7Cids&rvslots=main&format=json&formatversion=2&origin=*`,la=e=>{let t=e.replace(/<ref[\s\S]*?(<\/ref>|\/>)/g,"").replace(/\{\{small\|([^{}]*)\}\}/g,"$1");for(let o=0;o<4;o++)t=t.replace(/\{\{(?:nowrap|lang\|[a-z-]+|ill|interlanguage link)\|([^{}|]*)[^{}]*\}\}/gi,"$1").replace(/\{\{convert\|([\d.,]+)\|([^|{}]+)[^{}]*\}\}/gi,"$1 $2").replace(/\{\{[^{}]*\}\}/g,"");return t.replace(/\[\[(?:[^\]|]*\|)?([^\]|]*)\]\]/g,"$1").replace(/\[https?:\/\/\S+(?:\s[^\]]*)?\]/g,"").replace(/'{2,}/g,"").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/\s+/g," ").replace(/ ([.,;:])/g,"$1").trim()};function pu(e){let t=[],o=[],a="";for(let i of e.slice(0,1e5).replace(/<!--[\s\S]*?-->/g,"").split(`
`)){if(i.length>4e3)continue;let n=/^\s*;?\s*'''\s*([^']+?)\s*(?:'''|$)/.exec(i);if(n&&i.trim()[0]!=="*"){a=n[1],o.length=0;continue}let s=/^(\*+)\s*(.*)$/.exec(i);if(!s||!a)continue;let h=s[1].length,r=[...s[2].matchAll(/\[(https?:\/\/[^\s\]]+)\s+([^\]]*)\]/g)].map(d=>[d[1],la(d[2]).replace(/^\(|\)$/g,"").trim()]),l=la(s[2]);if(!r.length||l.length<40){o.length=h,o[h-1]=l;continue}t.push({cat:a,on:o.slice(0,h-1).filter(Boolean).pop()||"",text:l,url:r[0][0],src:r[0][1],many:r.length})}return t}var Xe=e=>new RegExp("\\b(?:"+e+")","i"),_a=Xe("kill|dead\\b|death|dies\\b|die\\b|died|fatal|massacre|bomb|airstrike|missile|shell(?:ing|s)|shoot|gunm|stabb|murder|assassin|terror|hostage|execut|famine|earthquake|tsunami|crash|collaps|drown|victim|casualt|wounded|injur|bodies|genocide|war crime|rape|abus|explosion|wildfire|landslide|flood|sinks|capsiz|tortur|abduct|kidnap"),bu=[["space",Xe("spacecraft|space station|astronaut|cosmonaut|rocket|satellite|orbit|lunar|moon\\b|mars\\b|nasa|spacex|esa\\b|isro|asteroid|comet|telescope|exoplanet|galaxies|starship|falcon 9")],["machine",Xe("artificial intelligence|\\bAI\\b|robot|chatbot|openai|anthropic|google|microsoft|apple\\b|nvidia|software|cyber|chip|semiconductor|quantum|smartphone|algorithm")],["animals",Xe("species|whale|elephant|panda|tiger|bird|wildlife|penguin|shark|wolf|wolves|bear\\b|turtle|coral|bees|extinct|animal")],["health",Xe("vaccin|virus|outbreak|disease|cholera|ebola|measles|influenza|h5n1|hospital|cancer|malaria|epidemic|pandemic|medicine|drug approv|world health")],["climate",Xe("climate|temperature|heat ?wave|drought|emission|carbon|renewable|hurricane|typhoon|cyclone|storm|snow|blizzard|monsoon")],["feast",Xe("christmas|new year|easter|eid\\b|diwali|festival|anniversary|wedding|coronation|jubilee|celebrat|ceremony")],["art",Xe("film|album|novel|book|museum|painting|sculpture|music|singer|actor|actress|director|award|oscar|grammy|nobel|opera|theatre|artist|exhibition|architect")],["game",Xe("champion|cup\\b|olympic|tournament|league|match|medal|world record|grand prix|marathon|chess|cricket|football|tennis|boxing|race\\b")]],ku=[[/armed|attack/i,"conflict"],[/disaster|accident/i,"disaster"],[/art|cultur/i,"art"],[/business|econom/i,"money"],[/health|environment/i,"health"],[/international|relations/i,"world"],[/law|crime/i,"law"],[/politic|election/i,"power"],[/science|technolog/i,"science"],[/sport/i,"game"],[/religion/i,"feast"]],Iu=Xe("rescu|freed|released|ceasefire|peace|treaty|agree|discover|launch|first time|record|cure|approv|celebrat|reopen|saved|award|wins\\b|win\\b|won\\b|victory|success|recover|donat|return(?:s|ed) home|reunit|protected|legali|open(?:s|ed)\\b|invent|breakthrough|lifts|lifted|ends\\b|[a-z]+-free\\b|no new (?:cases|infections)"),vu=Xe("ban\\b|bans\\b|sanction|protest|arrest|guilty|sentenc|convict|recession|layoff|strike\\b|shutdown|threat|tension|resign|reject|fail|crisis|scandal|corrupt|fraud|expel|evacuat|suspend|shortage|inflation|hack|leak"),Tu={conflict:{bind:1,shelter:.8,heal:.8},disaster:{shelter:1,heal:.8,carry:.6},health:{heal:1.2,count:.4},science:{see:.9,count:.7},space:{fly:1.3,see:.8},game:{ring:.7,bind:.4},art:{dream:.9,ring:.5,copy:.4},money:{count:.9,carry:.5,copy:.4},power:{choose:1.1,speak:.6},law:{choose:.8,remember:.6},climate:{shelter:.8,grow:.8},animals:{grow:.8,bind:.6},machine:{count:.9,turn:.8,dream:.5},feast:{ring:.9,shine:.8},death:{remember:1.1,shine:.6},world:{speak:.9,carry:.6}},gi=[["bridge|tunnel","bind","ladder"],["railway|locomotive|trains\\b|train (?:station|line|crash|driver|service|carr|collision|derail)|metro\\b","carry","whistle"],["ship\\b|ferry|vessel|port\\b|boat","carry","boat"],["aircraft|airline|airport|flight|plane\\b|helicopter|drone","fly","kite"],["vaccin|hospital|surgeon|doctor","heal","needle"],["election|vote|referendum|ballot","choose","coin"],["president|minister|king\\b|queen\\b|parliament","choose","chair"],["talks|summit|meeting|negotiat|statement|letter","speak","letter"],["school|universit|student|teacher","remember","book"],["music|song|singer|concert|album","ring","song"],["film|actor|actress|director|theatre","dream","shadow"],["painting|museum|photograph|archaeolog|ancient|fossil","remember","mirror"],["wheat|rice|harvest|farm|food|bread|grain","grow","loaf"],["nuclear|power plant|electric|solar|energy|oil\\b|gas\\b","shine","lamp"],["snow|rain|storm|flood","shelter","umbrella"],["border|refugee|migrant|asylum","shelter","door"],["bank|trade|tariff|currency|stock|market","count","coin"],["robot|artificial intelligence|\\bAI\\b|computer|chip","count","clock"],["telescope|observ|satellite","see","spyglass"],["tree|forest|garden|flower","grow","seed"],["court|judge|trial|lawsuit","choose","key"],["map\\b|territor|island","see","map"],["bell|church|pope|cathedral|temple|mosque","ring","bell"],["strike\\b|workers|union","bind","drum"],["sleep|dream","dream","pillow"],["fire\\b|volcan|erupt","shelter","broom"],["race\\b|cup\\b|goal|match","ring","drum"]].map(([e,t,o])=>[Xe(e),t,o]),Eu={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,dozens:30,hundreds:300,thousands:3e3},ci=e=>{let t=7;for(let o=0;o<e.length;o++)t=$(t,e.charCodeAt(o),o&255);return t};function Cu(e){let t=e.text,o=t+" "+e.on,a=(ku.find(g=>g[0].test(e.cat))||[0,"world"])[1],i=a==="conflict"||a==="disaster"||_a.test(t);if(!i||a==="science"||a==="health"){let g=bu.find(c=>c[1].test(t));g&&!(a==="power"&&g[0]==="feast")&&(a=g[0])}i&&a!=="conflict"&&a!=="disaster"&&a!=="law"&&/\bdies\b|death of|died/i.test(t)&&(a="death");let n=0;for(let g of t.matchAll(/([\d,]+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|dozens|hundreds|thousands)(?: [a-z-]+){0,3} (?:people |others |persons )?(?:is|are|were|was|have been|has been)? ?(?:killed|dead|die)/gi))n+=Eu[g[1].toLowerCase()]||+g[1].replace(/,/g,"")||0;let s=(t.match(new RegExp(Iu.source,"gi"))||[]).length,h=(t.match(new RegExp(vu.source,"gi"))||[]).length,r=i?-G(.45+.09*Gt(1+n),0,1):G(.12+.3*s-.28*h+(a==="space"||a==="art"||a==="game"||a==="animals"?.18:0),-.6,1),l={...Tu[a]},d;for(let[g,c,m]of gi)g.test(t)&&(l[c]=Math.max(l[c]||0,.8),d||=m);let w=!i&&/\b(?:bans?|banned|banning|prohibits?|prohibited|forbids?|forbidden|outlaws?|outlawed)\b/i.test(t);return{id:ci(e.text)>>>1,t:a,...w?{no:1}:{},tone:+r.toFixed(2),grave:i?1:0,w:+G(.32+.05*Math.min(5,e.many)+(i?.05*Gt(1+n):.1*s)+Math.min(.15,t.length/1600),.2,1).toFixed(2),p:l,thing:d}}function Bu(e){let t=pu(e).map(s=>({...s,it:Cu(s)})),o=[],a={},i=0,n=s=>Math.round(s.it.w*100)+(s.it.tone>.2?25:0);t.sort((s,h)=>n(h)-n(s)||s.it.id-h.it.id);for(let s=1;s<4&&o.length<8;s++)for(let h of t){if(o.length>=8||o.includes(h))continue;let r=h.it.t;(a[r]||0)>=s||h.it.grave&&i>=3||h.on&&o.some(l=>l.on===h.on)||(a[r]=(a[r]||0)+1,h.it.grave&&i++,o.push(h))}return o.sort((s,h)=>($(s.it.id,5)>>>0)-($(h.it.id,5)>>>0)).map(({cat:s,on:h,text:r,url:l,src:d,it:w})=>({...w,cat:s,on:h,text:r,url:l,src:d}))}var ui=Xe("murder|nazi|abort|sepsis|strike|rape|raping|racis|slave|slavery|terror|wives|extremis|war\\b|wars\\b|kill|suicid|porn|sex|abduct|prison|death|dead|died|dies|divorc|resign|scandal|assault|abuse|genocide|holocaust|politician|parliament|senator|israel|palestin|russia|ukrain|gaza|iran\\b|execut|hang(?:ed|ing)|cancer|disease|racial|lynch|colonial|communis|fascis|trump|biden|putin|elected|election|bollocks|shit|fuck|bastard|bitch|arse\\b|piss|crap\\b|whore|slut|nude|naked|erotic");function Du(e){let t=[];for(let o of e.slice(0,1e5).split(`
`)){if(o.length>4e3)continue;let a=/^\*\s*\.\.\.\s*that\b\s*(.*)$/.exec(o.trim());if(!a)continue;let i=/'''[^\[]*\[\[([^\]|]+)/.exec(a[1])||/\[\[([^\]|]+)/.exec(a[1]),n=la(a[1].replace(/''\([^)]*pictured[^)]*\)''/g,"").replace(/\([^)]*pictured[^)]*\)/g,"").replace(/\{\{-\?\}\}/g,"?")).replace(/\?+$/,"").replace(/^, /,"").trim();if(n.length<30||n.length>210||ui.test(n)||_a.test(n))continue;let s={see:.5,dream:.6},h,r=0;for(let[l,d,w]of gi)l.test(n)&&(s[d]=1,h||=w,r++);t.push({id:ci(n)>>>1,t:"curious",tone:.35,grave:0,w:+(.38+.08*Math.min(2,r)).toFixed(2),p:s,thing:h,cat:"Did you know",on:i?i[1]:"",text:n,url:"https://en.wikipedia.org/wiki/"+encodeURIComponent((i?i[1]:"Main Page").replace(/ /g,"_")),src:"Wikipedia"})}return t.sort((o,a)=>a.w-o.w||o.id-a.id).slice(0,3)}var Dr="2026-12-29",Qu=e=>[`Wikipedia:Today's featured article/${li[+e.slice(5,7)-1]} ${+e.slice(8)}, ${+e.slice(0,4)}`,`Wikipedia:On this day/${li[+e.slice(5,7)-1]} ${+e.slice(8)}`].map(encodeURIComponent),Su=[["arches","bridge|viaduct|aqueduct|arch(?:es|ed)?\\b|vault"],["dome","dome|planetarium|igloo|basilica|mosque|egg"],["spire","tower|skyscraper|minaret|steeple|spire|needle|rocket"],["lantern","lighthouse|lamp|lantern|firefl|star\\b|stars\\b|sun\\b|lightning"],["wave","sea\\b|ocean|wave|surf|tide|dune|music|sound"],["shell","shell|snail|nautilus|mollus|cochlea|fossil"],["sails","sail|ship|boat|yacht|kite|wind\\b|aircraft|wing"],["petals","flower|blossom|orchid|rose\\b|petal|tulip|butterfl"],["garden","forest|tree|garden|park\\b|moss|plant|fern|fruit"],["crystal","crystal|mineral|diamond|gem\\b|salt|ice\\b|glacier|snow"],["books","book|library|novel|poem|poet|manuscript|newspaper|writer|author"],["wheel","wheel|railway|locomotive|bicycle|clock|watch|engine|mill\\b"],["ring","planet|orbit|moon|comet|satellite|ring\\b"],["steps","pyramid|terrace|mountain|hill|stairs|tomb"],["gate","castle|fort\\b|fortress|gate|door|border"],["bowl","theatre|stadium|radio|telescope|antenna|crater"],["fins","cathedral|dinosaur|skeleton|fish|whale|shark"],["chapels","bees?\\b|village|monaster|church|chapel|cell"],["chains","chain|rope|suspension|spider|web\\b|necklace"],["lattice","iron|steel|lattice|crane|network"],["cage","bird|nest|bamboo|bone|zoo"],["beads","bead|pagoda|pearl|bubble"],["split","twin|pair\\b|double|sister|brother"],["pool","lake|fountain|bath|canal|river|spring|waterfall"],["arms","octopus|coral|branch|squid|hand"],["helix","spiral|staircase|helix|dna\\b|tornado"],["balcony","balcony|cliff|canyon"],["annex","house|cottage|farm|hotel"],["columns","column|pillar|temple|colonnade|parliament"],["shift","leaning|crooked|tilt|earth(?!quake)"],["taper","volcano|tent|obelisk|chimney|monument"],["drum","drum|barrel|tank\\b|engine|factory"]].map(([e,t])=>[e,Xe(t)]),Mu=e=>Su.map(([t,o])=>[e.search(o),t]).filter(t=>t[0]>=0).sort((t,o)=>t[0]-o[0]).slice(0,3).map(t=>t[1]).join(","),Sr=Xe("strangl|beat(?:en|ing)\\b|imprison|impeach|dissident|trial\\b|battle|siege|invad|invasion|army|armies|troops|soldier|conquer|revolt|rebel|riot|coup\\b|annex|occupi|depos|overthr|surrender|captur|fires?\\b|destroy|burn|sank|wreck|plague|slaughter|behead|weapon|gun\\b|guns\\b|nuclear|atomic|military|navy|naval|regiment|guerrilla|president|minister|govern|police|crime|criminal|gang\\b|drug|alcohol|beer|wine|tobacco|smok|gambl|casino|segregat|apartheid|protest|hanged|ransom|poison|curse|devil|cult\\b|king of|emperor|succeeded|throne|treaty|colon"),Mr=(e,t,o)=>{let a={see:.5,dream:.6},i,n=0;for(let[s,h,r]of gi)s.test(e)&&(a[h]=1,i||=r,n++);return{id:ci(e)>>>1,t:"curious",tone:.35,grave:0,w:+(.38+.08*Math.min(2,n)).toFixed(2),p:a,thing:i,cat:o,on:t,text:e,url:"https://en.wikipedia.org/wiki/"+encodeURIComponent(t.replace(/ /g,"_")),src:"Wikipedia"}},Fr=e=>{let t=/'''[^\[']*\[\[([^\]|]+)/.exec(e)||/\[\[(?!File:|Image:)([^\]|]+)/.exec(e);return t?t[1].replace(/_/g," ").trim():""},Lr=e=>e.replace(/^(The|A|An|In|On|At|During|Although|While|After|Before|From|One|Two|Three)\b/,t=>t.toLowerCase()).replace(/[.\s]+$/,""),Fu=e=>{for(let t=0;t<5&&(e=e.trim(),!!e.startsWith("{{"));t++){let o=0,a=0;for(;a<e.length-1;a++)if(e.startsWith("{{",a))o++,a++;else if(e.startsWith("}}",a)&&(o--,a++,!o))break;if(o)return"";e=e.slice(a+1)}return e};function Lu(e){for(let t of e.slice(0,1e5).replace(/<!--[\s\S]*?-->/g,"").replace(/<div[^>]*>[\s\S]*?<\/div>/g,"").replace(/\{\{TFAFULL[^{}]*\}\}/gi,"").split(`
`).map(Fu)){if(t.length<120||/^\s*[*{|<]/.test(t))continue;let o=Fr(t),a=la(t.replace(/\(\s*'''\s*\[\[[\s\S]*$/,"").replace(/\([^()]*(?:pictured|depicted|shown)[^()]*\)/gi,""));if(!o||a.length<60||!a.slice(0,90).toLowerCase().includes(o.toLowerCase().split(" ").find(s=>s.length>3)||o.toLowerCase()))continue;let i=a.split(/(?<=[a-z0-9)”"]{3}[.!?]) (?=[A-Z])/),n=i[0];if(n.length<60&&i[1]&&(n+=" "+i[1]),n.length>250){let s=n.lastIndexOf(",",240);n=s>80?n.slice(0,s):""}return n.length<40||/[{}[\]|<>]/.test(n)||ui.test(n)||_a.test(n)||Sr.test(n)?null:Mr(Lr(n),o,"The article of the day")}return null}function Ru(e){let t=[];for(let o of e.slice(0,1e5).replace(/<!--[\s\S]*?-->/g,"").split(`
`)){if(t.length>11)break;let a=/^\*\s*(?:\{\{[^{}]*\}\}\s*)?\[?\[?(?:AD )?(\d{1,4}(?: BC)?)\]?\]?\s*(?:&ndash;|–|-)\s*(.*)$/.exec(o.trim());if(!a)continue;let i=Fr(a[2]),n=la(a[2].replace(/''\([^)]*(?:pictured|depicted|shown)[^)]*\)''/gi,"").replace(/\([^()]*(?:pictured|depicted|shown)[^()]*\)/gi,"")).replace(/[.\s]+$/,"");!i||n.length<30||n.length>230||/[{}[\]|<>]/.test(n)||ui.test(n)||_a.test(n)||Sr.test(n)||t.push(Mr(`in ${a[1]}, ${Lr(n)}`,i,"On this day"))}return t.sort((o,a)=>a.w-o.w||o.id-a.id).slice(0,2)}function Rr(e,t){let o=Zo(No(e)+da+di)+900,a=Math.floor(84600/Math.max(1,t.length));return t.map((i,n)=>[o+n*a+($(i.id,n)>>>0)%Math.max(1,Math.floor(a*.7)),i])}var Uu=(e,t,o)=>{let a=e?Bu(e):[],i=t?Du(t):[],n=[];if(o){let s=o[0]?Lu(o[0]):null;s&&i.splice(1,0,s),o[1]&&i.push(...Ru(o[1]));for(let h of[...a,...i]){let r=h.grave?"":Mu(h.text);r&&(h.f=r)}}for(;a.length||i.length;)a.length&&n.push(a.shift()),a.length&&n.push(a.shift()),i.length&&n.push(i.shift());return n},Ur=e=>({id:e.id,t:e.t,tone:e.tone,grave:e.grave,w:e.w,p:e.p,thing:e.thing,...e.no?{no:1}:{},...e.f?{f:e.f}:{}});async function xr(e,t){let o=async a=>{let i;for(let s=0;s<5&&(i=await fetch(Au(e,a),{signal:t,credentials:"omit",referrerPolicy:"no-referrer"}),i.status===429);s++)await new Promise(h=>setTimeout(h,1200*(s+1)+900*Math.random()));if(!i.ok)throw 0;let n=await i.json();if(!n?.query||Date.parse(n.curtimestamp)<No(e)+da+di)throw 0;return n.query.pages?.[0]?.revisions?.[0]};try{let[a,i,...n]=await Promise.all([o(),o("Template:Did_you_know"),...e>=Dr?Qu(e).map(o):[]]);return{rev:[a,i,...n].map(s=>s?.revid||0),L:Uu(a?.slots.main.content,i?.slots.main.content,e>=Dr?n.map(s=>s?.slots.main.content):null)}}catch{return null}}var Nr={"2026-12-24":{rev:[1393232873,1393196256],L:[{id:1137781563,t:"machine",no:1,tone:.14,grave:0,w:.61,p:{count:.9,turn:.8,dream:.5,choose:.8},thing:"clock",cat:"Law and crime",on:"",text:"The district court in Amsterdam, Netherlands, bans sales of Meta smart glasses in the country over privacy concerns and prohibits the company from using recordings of Dutch residents to train artificial intelligence models.",url:"https://edition.cnn.com/2026/12/24/europe/dutch-court-meta-smart-glasses-intl",src:"CNN"},{id:882737847,t:"disaster",tone:-.45,grave:1,w:.47,p:{shelter:1,heal:.8,carry:.6},thing:"umbrella",cat:"Disasters and accidents",on:"2026 Kinshasa floods",text:"The death toll from significant flooding in recent days across Kinshasa, Democratic Republic of the Congo, rises to 115, with 12 others reported missing.",url:"https://english.news.cn/20261225/7b6a9830586d4c10b451ffe880f4228c/c.html",src:"Xinhua"},{id:350342652,t:"curious",tone:.35,grave:0,w:.54,p:{see:1,dream:.6,bind:1},thing:"ladder",cat:"Did you know",on:"Christmas Island red crab migration",text:"a five-metre-high (16 ft) bridge was built in 2015 for use by Christmas Island red crabs during their annual migration",url:"https://en.wikipedia.org/wiki/Christmas_Island_red_crab_migration",src:"Wikipedia"},{id:2002075934,t:"law",tone:-.6,grave:0,w:.49,p:{choose:.8,remember:.6},thing:"key",cat:"Law and crime",on:"2026 intrusion at the Embassy of China, Tokyo",text:"The Tokyo District Court in Japan sentences a former army officer to 18 months in prison, suspended for four years, for unlawfully entering the Chinese embassy in Tokyo and threatening its diplomats.",url:"https://www.rfi.fr/en/international-news/20261224-suspended-sentence-for-japanese-patriot-who-stormed-china-embassy",src:"AFP via RFI"},{id:1681935074,t:"law",tone:.12,grave:0,w:.49,p:{choose:.8,remember:.6},cat:"Law and crime",on:"",text:"In Singapore, the personal information of 1.1 million NHG Health customers was accessed without authorisation, including their names, contact details, and National Registration Identity Card numbers.",url:"https://www.channelnewsasia.com/singapore/nhg-cybersecurity-incident-personal-data-synpaxe-6735791",src:"CNA"},{id:23258624,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,grow:1},thing:"loaf",cat:"Did you know",on:"Farmers Santa Parade",text:"Santa parachuted from an aeroplane during the 1937 Farmers Santa Parade, and almost hit a glass roof",url:"https://en.wikipedia.org/wiki/Farmers_Santa_Parade",src:"Wikipedia"},{id:585607843,t:"conflict",tone:-.63,grave:1,w:.54,p:{bind:1,shelter:.8,heal:.8},cat:"Armed conflicts and attacks",on:"Aftermath of the Syrian civil war",text:"At least three people are killed and seven others are injured in a car bombing in Mezzeh, Damascus, Syria.",url:"https://www.aljazeera.com/news/2026/12/24/several-injured-in-car-explosion-in-the-syrias-damascus",src:"Al Jazeera"},{id:1119838558,t:"law",tone:-.16,grave:0,w:.52,p:{choose:.8,remember:.6},thing:"coin",cat:"Law and crime",on:"",text:"The Hong Kong Court of Final Appeal grants eleven pro-democracy activists permission to appeal their 2024 convictions for conspiracy to commit subversion in connection with their involvement in an unofficial primary election in 2020.",url:"https://www.afp.com/en/11-hong-kong-democracy-activists-cleared-appeal-convictions",src:"AFP"},{id:195046108,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,ring:1},thing:"song",cat:"Did you know",on:"Christmas Unicorn",text:'Sufjan Stevens dressed up as a unicorn when performing his song "Christmas Unicorn" live',url:"https://en.wikipedia.org/wiki/Christmas_Unicorn",src:"Wikipedia"},{id:5768408,t:"conflict",tone:-.68,grave:1,w:.58,p:{bind:1,shelter:.8,heal:.8},cat:"Armed conflicts and attacks",on:"Iraq in the 2026 Iran war",text:"Five people are killed after airstrikes against two vehicles targeting Kata'ib Hezbollah militants in Jurf al-Sakhar, Iraq.",url:"https://www.aljazeera.com/news/2026/12/24/drone-strikes-hit-vehicles-in-former-kataib-hezbollah-stronghold-in-iraq",src:"Al Jazeera"}]},"2026-12-25":{rev:[1393346385,1393333090],L:[{id:470096922,t:"conflict",tone:-.45,grave:1,w:.57,p:{bind:1,shelter:.8,heal:.8,ring:.8},thing:"bell",cat:"Armed conflicts and attacks",on:"2026 Bangladesh political violence",text:"A local Bangladesh Nationalist Party leader is killed and over 50 others, including MP Sarowar Alamgir, an Upazila Nirbahi Officer, and seven police, are injured in clashes over the reopening of a mosque in Fatikchhari Upazila, Chattogram District, leading authorities to impose Section 144.",url:"https://www.tbsnews.net/bangladesh/bnp-leader-killed-ctg-2-mp-among-over-50-hurt-fatikchhari-mosque-clash-section-144",src:"The Business Standard"},{id:720528425,t:"conflict",tone:-.45,grave:1,w:.52,p:{bind:1,shelter:.8,heal:.8},thing:"door",cat:"Armed conflicts and attacks",on:"Sudanese civil war",text:"The Sudanese Armed Forces defeats a cross-border attack from Ethiopia by the Rapid Support Forces and claims to have killed and wounded dozens of militants.",url:"https://www.aljazeera.com/news/2026/12/25/sudan-says-army-clashing-with-rsf-fighters-who-crossed-border-from-ethiopia",src:"Al Jazeera"},{id:346493698,t:"curious",tone:.35,grave:0,w:.54,p:{see:.5,dream:1,ring:1},thing:"shadow",cat:"Did you know",on:"Belle Gordon",text:"champion female boxer Belle Gordon starred in a lost film directed by Thomas Edison",url:"https://en.wikipedia.org/wiki/Belle_Gordon",src:"Wikipedia"},{id:328041098,t:"disaster",tone:-.74,grave:1,w:.69,p:{shelter:1,heal:.8,carry:.6,bind:.8},thing:"drum",cat:"Disasters and accidents",on:"",text:"At least eight workers are killed and several others are feared trapped following an explosion at an illegal rat-hole coal mine in East Jaintia Hills district, Meghalaya, India.",url:"https://www.newindianexpress.com/india/2026/Dec/25/meghalaya-illegal-coal-mine-blast",src:"The New Indian Express"},{id:1717319206,t:"curious",tone:.35,grave:0,w:.54,p:{see:.5,dream:1,grow:1},thing:"shadow",cat:"Did you know",on:"E.Y.E.S. of Mars",text:"Fred Patten questioned how the artificial forest in E.Y.E.S. of Mars could survive without technology, given the film's rejection of technology",url:"https://en.wikipedia.org/wiki/E.Y.E.S._of_Mars",src:"Wikipedia"},{id:944613779,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,choose:1},thing:"chair",cat:"Did you know",on:"Dermot Murnaghan",text:'a serving European president once told his cameraman to tell Dermot Murnaghan to "shut up" on live TV',url:"https://en.wikipedia.org/wiki/Dermot_Murnaghan",src:"Wikipedia"}]},"2026-12-26":{rev:[1393492831,1393481152],L:[{id:222729131,t:"art",no:1,tone:.02,grave:0,w:.57,p:{dream:.9,ring:.5,copy:.4},cat:"Politics and elections",on:"Censorship in Pakistan",text:"Pakistani security personnel closes an Al Jazeera office in Islamabad following the government's order two days prior to ban its operations in the country amid a dispute over its coverage of an attack by militants on a mining project in Balochistan.",url:"https://www.theguardian.com/world/2026/dec/26/pakistan-shuts-al-jazeeras-islamabad-bureau-after-taking-issue-with-separatist-attack-coverage",src:"The Guardian"},{id:535230044,t:"conflict",tone:-.68,grave:1,w:.64,p:{bind:1,shelter:.8,heal:.8},cat:"Armed conflicts and attacks",on:"Kyiv strikes, Zaporizhzhia strikes",text:"Five people are killed and more than 20 others are injured from renewed Russian attacks across the Ukrainian cities of Kyiv, Sloviansk, and Zaporizhzhia, following the expiration of a United States-mediated Christmas ceasefire.",url:"https://abcnews.com/International/russian-strikes-kill-2-injure-20-ukraine-after/story?id=139184448",src:"ABC News"},{id:623448568,t:"curious",tone:.35,grave:0,w:.54,p:{see:.5,dream:.6,carry:1,heal:1},thing:"whistle",cat:"Did you know",on:"Northallerton railway station",text:"a high-speed train with 450 people on board derailed at Northallerton railway station in 1979, but only one person was hospitalised",url:"https://en.wikipedia.org/wiki/Northallerton_railway_station",src:"Wikipedia"},{id:415259910,t:"disaster",tone:-.85,grave:1,w:.71,p:{shelter:1,heal:.8,carry:.6,grow:.8},thing:"loaf",cat:"Disasters and accidents",on:"2026 Bauchi crowd crush",text:"At least 21 people are killed and multiple others are injured in a crowd crush in Bauchi State, Nigeria, amid food distribution. It is the second such event in the country in two days.",url:"https://apnews.com/article/nigeria-second-stampede-christmas-687c1dbfe11a9c975ba1b5fa7f575d1b",src:"AP"},{id:445821502,t:"money",tone:-.45,grave:1,w:.55,p:{count:.9,carry:.5,copy:.4,fly:.8},thing:"kite",cat:"Business and economy",on:"2026 Lebanese protests",text:"Over 30 flights are canceled at Beirut\u2013Rafic Hariri International Airport as Hezbollah supporters stage their longest sit-in and blockade roads with rubble from South Beirut caused by Israeli airstrikes.",url:"https://www.aljazeera.com/news/2026/12/27/beirut-airport-to-suspend-flights-as-hezbollah-stages-longest-sit-in-yet",src:"Al Jazeera"},{id:108363204,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,ring:1},thing:"song",cat:"Did you know",on:"Ashima (film)",text:`Ashima, the first colour widescreen stereo musical produced in the People's Republic of China, was attacked as a "poisonous weed" during the Cultural Revolution`,url:"https://en.wikipedia.org/wiki/Ashima_(film)",src:"Wikipedia"},{id:1943424782,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,ring:1},thing:"song",cat:"Did you know",on:"KIKI (AM)",text:`a Hawaii radio station played the same song all day and told listeners, "This is bad radio. And this is the last time you'll hear it"`,url:"https://en.wikipedia.org/wiki/KIKI_(AM)",src:"Wikipedia"}]},"2026-12-27":{rev:[1393642628,1393610491],L:[{id:779698094,t:"law",tone:-.45,grave:1,w:.52,p:{choose:.8,remember:.6,heal:.8},thing:"needle",cat:"Law and crime",on:"2026 California Sikh temple shooting",text:"A mass shooting occurs at a Gurdwara in San Joaquin County, California, United States. Six people are injured and hospitalized, and a suspect is arrested.",url:"https://www.cbsnews.com/sacramento/news/san-joaquin-county-sikh-temple-shooting",src:"CBS News"},{id:63263697,t:"power",tone:.12,grave:0,w:.57,p:{choose:1.1,speak:.6},thing:"chair",cat:"Politics and elections",on:"",text:"Barisan Nasional (BN) chairperson Ahmad Zahid Hamidi announces that BN's ministers and deputy ministers will remain in Malaysian prime minister Anwar Ibrahim's cabinet in compliance with King Ibrahim Iskandar's directive, following BN's December 21 withdrawal of support.",url:"https://www.manilatimes.net/2026/12/27/world/political-coalition-agrees-to-stay-in-malaysian-government/2497880",src:"AFP via The Manila Times"},{id:69229814,t:"curious",tone:.35,grave:0,w:.38,p:{see:.5,dream:.6},cat:"Did you know",on:"Jessie McPherson (politician)",text:"Jessie McPherson, the first female mayor of Johannesburg, was later banned from leaving South Africa for 15 years due to her anti-apartheid activism",url:"https://en.wikipedia.org/wiki/Jessie_McPherson_(politician)",src:"Wikipedia"},{id:43557815,t:"feast",tone:.42,grave:0,w:.55,p:{ring:.9,shine:.8},cat:"Law and crime",on:"",text:"The Maldivian government reverses restrictions on Christmas and New Year celebrations at tourist resorts following US criticism.",url:"https://www.malaymail.com/news/world/2026/12/27/maldives-lifts-christmas-new-year-restrictions-after-us-warning-over-tourism/248651",src:"AFP via Malay Mail"},{id:996314973,t:"conflict",tone:-.45,grave:1,w:.58,p:{bind:1,shelter:.8,heal:.8,see:.8},thing:"door",cat:"Armed conflicts and attacks",on:"2026 Blue Nile campaign",text:"Sudan declares Ethiopia as an aggressor state, stating that units of the Rapid Support Forces had conducted attacks at the Gallabat\u2013Metemma border from Ethiopian territory.",url:"https://www.euronews.com/2026/12/27/sudan-declares-ethiopia-an-aggressor-state-over-alleged-cross-border-attacks",src:"AFP via Euronews"},{id:139001251,t:"curious",tone:.35,grave:0,w:.38,p:{see:.5,dream:.6},cat:"Did you know",on:"Nana Alexandria",text:"Nana Alexandria is the only person to have won three Women's Soviet Chess Championships by the age of 20",url:"https://en.wikipedia.org/wiki/Nana_Alexandria",src:"Wikipedia"},{id:1107784514,t:"conflict",tone:-.83,grave:1,w:.75,p:{bind:1,shelter:.8,heal:.8},cat:"Armed conflicts and attacks",on:"Siege of Taiz",text:"At least 18 people are killed near Taiz, Yemen, by a ballistic missile. The Houthis accuse Saudi Arabia of the attack; Yemen's internationally-recognized government accuses the Houthis.",url:"https://www.reuters.com/world/middle-east/eleven-killed-saudi-strike-yemen-houthi-run-tv-reports-2026-12-27/",src:"Reuters"},{id:1004301357,t:"power",tone:.42,grave:0,w:.62,p:{choose:1.1,speak:.6},thing:"coin",cat:"Politics and elections",on:"2027 Haitian general election",text:"The Haitian electoral commission approves 19 of 33 applicants for the 2027 presidential election, excluding former presidents Michel Martelly and Jocelerme Privert, former first lady Martine Mo\xEFse, and former acting prime minister Claude Joseph from its preliminary list.",url:"https://www.reuters.com/world/americas/haiti-omits-former-president-candidate-list-2027-presidential-election-2026-12-27/",src:"Reuters"},{id:284818737,t:"curious",tone:.35,grave:0,w:.38,p:{see:.5,dream:.6},cat:"Did you know",on:"Car lashes",text:"some people put eyelashes on their cars",url:"https://en.wikipedia.org/wiki/Car_lashes",src:"Wikipedia"},{id:205429263,t:"power",tone:.42,grave:0,w:.54,p:{choose:1.1,speak:.6},thing:"coin",cat:"Politics and elections",on:"2026 Serbian presidential election",text:"Sai\u010Di\u0107 wins the election with at least 85% of the vote, followed by Da\u010Di\u0107 in second place with under 10% of the vote.",url:"https://apnews.com/article/serbia-presidential-election-blast-students-f1614757a0eecef97e35f4d5d737ae8d",src:"AP"},{id:1600732840,t:"world",tone:.12,grave:0,w:.42,p:{speak:.9,carry:.6},thing:"letter",cat:"International relations",on:"",text:"The 5th Lancang\u2013Mekong Cooperation Leaders' Meeting is taking place in Guilin, China.",url:"https://english.vov.vn/en/politics/pm-hung-attends-plenary-session-of-5th-lancang-mekong-cooperation-leaders-meeting-post1801656.vov",src:"Voice of Vietnam"}]},"2026-12-28":{rev:[1393781774,1393762920],L:[{id:1659549864,t:"law",tone:-.45,grave:1,w:.62,p:{choose:.8,remember:.6,shelter:.8},thing:"chair",cat:"Law and crime",on:"Trial of Sheikh Hasina, Bangladesh\u2013India relations",text:"Former Bangladeshi prime minister Sheikh Hasina arrives at the Petrapole border crossing in West Bengal, India, addresses the media for the first time since her 2024 ousting, and is denied entry into Bangladesh after waiting at the immigration check post, despite facing a death sentence for her role in the July massacre, and announces she will return to New Delhi.",url:"https://www.aljazeera.com/news/liveblog/2026/12/28/live-bangladesh-sheikh-hasina",src:"Al Jazeera"},{id:1278992782,t:"disaster",tone:-.7,grave:1,w:.61,p:{shelter:1,heal:.8,carry:.6},cat:"Disasters and accidents",on:"",text:"Six people are killed and ten others are injured when a vehicle carrying cricket players collides with a truck in Kurnool district, Andhra Pradesh, India.",url:"https://theprint.in/india/six-cricketers-killed-in-lorry-car-collision-in-andhra-cm-naidu-condoles/3137968/",src:"ThePrint"},{id:744792740,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,choose:1},thing:"chair",cat:"Did you know",on:"Ishenbai Kadyrbekov",text:"Ishenbai Kadyrbekov served as the president of Kyrgyzstan for a few hours",url:"https://en.wikipedia.org/wiki/Ishenbai_Kadyrbekov",src:"Wikipedia"},{id:325171754,t:"conflict",tone:-1,grave:1,w:.87,p:{bind:1,shelter:.8,heal:.8},cat:"Armed conflicts and attacks",on:"Sudanese civil war, Amhara war",text:"At least 23 civilians are killed and 33 others are injured in clashes between the Sudanese Armed Forces and Rapid Support Forces in and around Metemma, Amhara Region, Ethiopia. The Amhara Fano National Movement claims an unverified casualty count of over 102 killed and 160 injured.",url:"https://mereja.com/index/840927",src:"Mereja"},{id:1426317537,t:"power",tone:.12,grave:0,w:.49,p:{choose:1.1,speak:.6},cat:"Politics and elections",on:"Libyan crisis",text:"Saddam Haftar is sworn in as the commander-in-chief of the Libyan Arab Armed Forces, succeeding his father Khalifa Haftar to become the de facto leader of the Government of National Stability.",url:"https://www.newarab.com/news/new-commander-chief-eastern-libyas-army-sworn",src:"MENA via The New Arab"},{id:1519812235,t:"curious",tone:.35,grave:0,w:.46,p:{see:.5,dream:.6,remember:1},thing:"mirror",cat:"Did you know",on:"Brooklyn Seltzer Museum",text:`the Brooklyn Seltzer Museum mascots are a pair of anthropomorphic siphon bottles named "Spritz" and "Lil' Spritz"`,url:"https://en.wikipedia.org/wiki/Brooklyn_Seltzer_Museum",src:"Wikipedia"},{id:1364010535,t:"law",tone:-.16,grave:0,w:.5,p:{choose:.8,remember:.6},thing:"coin",cat:"Law and crime",on:"2024 Thai Senate election scandal",text:"The Supreme Court of Thailand suspends 25 senators from their legislative duties pending a ruling on an Election Commission petition accusing 77 individuals of manipulating the results of the 2024 Senate election.",url:"https://philstarlife.com/news-and-views/325472-thai-court-suspends-25-senators-accused-vote-rigging",src:"AFP via The Philippine Star"},{id:92911685,t:"curious",tone:.35,grave:0,w:.38,p:{see:.5,dream:.6},cat:"Did you know",on:"Basi (giant panda)",text:"the giant panda Basi was the inspiration for the mascot of the 1990 Asian Games",url:"https://en.wikipedia.org/wiki/Basi_(giant_panda)",src:"Wikipedia"}]}};var{min:gA,max:cA,sin:uA,cos:fA,hypot:mA,floor:yA,round:AA,atan2:pA,PI:bA}=Math,fi=-29.28,Or=-32.88,mi=177.2,Jr=182,Kr=e=>e<=mi?fi:e>=Jr?Or:fi+(Or-fi)*(e-mi)/(Jr-mi);var{min:ca,max:ua,floor:rt,round:Gr,hypot:xu,fround:Hr}=Math,Nu=86400,_e=be.n,et=1,$a=200,ga=.3,Ou=36300,Ju=12,en=[],Pr=(()=>{let e=new Map,t=new Uint8Array(_e);for(let o=0;o<_e;o++){let a=rt(be.x[o]/$a),i=rt(be.z[o]/$a),n=a+","+i;e.has(n)||(e.set(n,en.length),en.push({x:a*$a,z:i*$a,p:[]})),t[o]=e.get(n),en[t[o]].p.push(o)}return t})(),fa=Float64Array.from({length:_e},(e,t)=>Kr(xu(be.x[t],be.z[t]))),ma=null,Wr=e=>{for(;;){let t=e.next();if(t.done)return t.value}};function*Vr(){let e=[],t=0,o=null,a=-1,i=0;for(;;){t%1500===1499&&(yield);let[n,s]=ft(t),h=s+rt(be.p[n]/240);if(h!==a){if(i===_e){ma=e;return}a=h,i=0,e.push(o={q:t,r:new Int32Array(_e)})}o.r[n]=i++,t++}}var Ku=(e,t)=>{ma||Wr(Vr());let o=t+rt(be.p[e]/240),a=ma.length-1,i=ma[ca(o,a)];return i.q+ua(0,o-a)*_e+i.r[e]},jr=[8,3,4,4,3,5,3,3,4,5,4,4,4,4,4,4,4,4,4],Hu=[0,e=>(e>.5)+(e>.6),e=>rt(e*13.99),e=>rt(e*9.99),e=>rt(e*5.99),e=>e>.5?14:rt(e*27.9)%14,e=>+(e>.4),e=>rt(e*4.99),e=>rt(e*5.99)*2+(e>.55),e=>rt(e*6.99)*4+(e>.45)+(e>.7)],zr=Array.from({length:256},(e,t)=>(t+256).toString(16).slice(1)),qr=(e,t)=>Gr(e/((1<<t)-1)*255),Zr=jr.map(e=>Array.from({length:1<<e},(t,o)=>zr[qr(o,e)])),yi=Zr[2],Yr=jr.map((e,t)=>{let o=Hu[t]||(()=>0);return Uint8Array.from({length:256},(a,i)=>{let n=0,s=1e9;for(let h=0;h<1<<e;h++){let r=qr(h,e),l=Math.abs(r-i)+(o(r/255)===o(i/255)?0:1e4);l<s&&(s=l,n=h)}return n})}),Yu=e=>{let t=jt(e.g).slice(0,15),o=t.length,a=new Uint8Array(22+o*4),i=e.n-e.s+32768;a[0]=o|(e.z?128:0),a[1]=i&255,a[2]=i>>8;for(let n=0;n<19;n++)a[3+n]=Yr[n][parseInt(e.t.slice(n*2,n*2+2),16)];return t.forEach((n,s)=>{a[22+s]=n[0];for(let h=1;h<4;h++)a[22+o*h+s]=Yr[10][n[h]]}),a},Xr=(e,t,o)=>{let a=e[0]&127,i={n:t+(e[1]|e[2]<<8)-32768,s:t,k:0,a:o-2160,b:o,g:"",t:"",q:[],h:[],rough:!0};e[0]&128&&(i.z=1);for(let n=0;n<19;n++)i.t+=Zr[n][e[3+n]];for(let n=22;n<22+a;n++)i.g+=zr[e[n]]+yi[e[n+a]]+yi[e[n+2*a]]+yi[e[n+3*a]];return i},ho=class e{constructor(t=0,o=1){this.v=et,this.n=t,this.e=o,this.h=new Uint16Array(_e),this.f=new Float32Array(_e),this.u=new Float32Array(_e),this.o=Array.from({length:_e},()=>[]),this.top=Array.from({length:_e},()=>[]),this.low=Array.from({length:_e},()=>[]),this.w=[],this.c=[],this.z=new Map,this.great=[]}foot(t,o){let a=this.o[t];if(o&&o===this.h[t])return[this.f[t],this.u[t]];let i=fa[t];for(let n=1;n<o;n++)i+=a[n-1]*ga+1.12;return[i,o?a[o-1]*ga:0]}high(t,o){return o===this.h[t]-1?this.u[t]:this.o[t][o]*ga}hour(t){if(this.z.has(t))return this.z.get(t);let{w:o,c:a}=this,i=o.length-1;if(i<0)return 0;let n=d=>o[d]/ua(1,a[d]),s=t/256-.5,h=ua(0,ca(i-1,rt(s))),r=n(h),l=i?n(h+1):r;return ua(0,ca(this.n*Nu,(r+(l-r)*(s-h))*60))}count(t,o){let a=0;for(let i of en[t].p)this.h[i]>o&&a++;return a}add(t,o){let[a,i]=ft(t.s),n=this.o[a],s=o.floor||0,h=Hr(o.top-s);if(i!==this.h[a])throw new Error(`storey ${i} of plot ${a} without the one below`);let r=h+(i?this.f[a]-fa[a]-1.12*(i-1)+this.u[a]:0);for(let d of n)r-=d*ga;if(n.push(ua(1,ca(255,Gr(r/ga)))),this.f[a]=Hr((i?this.f[a]:fa[a])+s),this.u[a]=h,this.h[a]=i+1,this.top[a].push(Yu(t)),t.z){this.z.set(t.s,t.b),this.great.push(t),this.great.length>Ju&&this.great.shift();return}let l=t.s>>8;for(;this.w.length<=l;)this.w.push(0),this.c.push(0);this.w[l]+=rt(t.b/60),this.c[l]++}trim(t){let o=i=>{let n=0;for(let s of this.h)n+=ca(s,i);return n},a=1;for(;a<64&&o(a+1)<=Ou&&o(a+1)>o(a);)a++;if(o(a+1)!==o(a))for(let i=0;i<_e;i++){let n=this.top[i];for(;n.length>a;){let s=this.h[i]-n.length;this.low[i].push(t(n.shift(),Ku(i,s),be.r[i]))}}}bytes(){let t=[],o=(d,w)=>t.push([d,Uint8Array.from(w)]),a=(d,w)=>{let g=new Uint8Array(w.buffer,w.byteOffset,w.byteLength),c=w.length,m=w.BYTES_PER_ELEMENT,u=new Uint8Array(g.length);for(let b=0;b<c;b++)for(let I=0;I<m;I++)u[I*c+b]=g[b*m+I];t.push([d,u])},i=[];for(let d=0;d<_e;d++)this.h[d]&&i.push(d);let n=i.flatMap(d=>this.top[d]),s=i.flatMap(d=>this.low[d]);a("h",this.h),a("f",Float32Array.from(i,d=>this.f[d])),a("u",Float32Array.from(i,d=>this.u[d])),o("o",i.flatMap(d=>this.o[d])),a("w",Uint32Array.from(this.w)),a("c",Uint16Array.from(this.c)),o("t",i.map(d=>this.top[d].length));for(let d=0;d<22;d++)o("b"+d,n.map(w=>w[d]));for(let d=0;d<4;d++)o("g"+d,n.flatMap(w=>{let g=w[0]&127;return[...w.subarray(22+g*d,22+g*(d+1))]}));o("p",s.map(d=>d[0])),o("q",s.map(d=>d[1]));let h=new TextEncoder().encode(JSON.stringify({v:et,n:this.n,e:this.e,c:t.map(([d,w])=>[d,w.length]),z:[...this.z],great:this.great})),r=new Uint8Array(8+h.length+t.reduce((d,[,w])=>d+w.length,0));r.set([70,65,82,et]),new DataView(r.buffer).setUint32(4,h.length,!0),r.set(h,8);let l=8+h.length;for(let[,d]of t)r.set(d,l),l+=d.length;return r}static read(t){return Wr(e.reading(t))}static*reading(t){if(t[0]!==70||t[1]!==65||t[2]!==82||t[3]!==et)return null;ma||(yield*Vr());let o=new DataView(t.buffer,t.byteOffset).getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o))),i={},n=8+o;for(let[u,b]of a.c)i[u]=t.subarray(n,n+b),n+=b;let s=new e(a.n,a.e);s.z=new Map(a.z),s.great=a.great;let h=(u,b)=>{let I=b.BYTES_PER_ELEMENT,A=u.length/I,p=new Uint8Array(u.length);for(let f=0;f<A;f++)for(let v=0;v<I;v++)p[f*I+v]=u[v*A+f];return new b(p.buffer)};s.h=h(i.h,Uint16Array),yield;let r=h(i.f,Float32Array);yield;let l=h(i.u,Float32Array);yield,s.w=[...h(i.w,Uint32Array)],s.c=[...h(i.c,Uint16Array)],yield;let d=0,w=0,g=0,c=0,m=0;for(let u=0;u<_e;u++){u%100===99&&(yield);let b=s.h[u];if(!b)continue;s.f[u]=r[d],s.u[u]=l[d],s.o[u]=[...i.o.subarray(w,w+b)],w+=b;let I=i.t[d++];for(let A=0;A<I;A++,g++){let p=i.b0[g]&127,f=new Uint8Array(22+4*p);for(let v=0;v<22;v++)f[v]=i["b"+v][g];for(let v=0;v<4;v++)f.set(i["g"+v].subarray(c,c+p),22+p*v);c+=p,s.top[u].push(f)}for(let A=I;A<b;A++,m++)s.low[u].push([i.p[m],i.q[m]])}return s}};var{min:Zt,max:yt,floor:Kt,round:Gu}=Math,ye=86400,Ai=50,Pu=9,vo=()=>performance.now(),ah=new URLSearchParams(typeof location>"u"?"":location.search),Wu=e=>to[e]||["","","",0],nh=async(e,t)=>new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(t)).arrayBuffer()),_r=e=>typeof CompressionStream>"u"?e:nh(e,new CompressionStream("gzip")),Ii=e=>e[0]===31&&e[1]===139?nh(e,new DecompressionStream("gzip")):e;var ih=async e=>new TextDecoder().decode(await Ii(new Uint8Array(e))),sh=async e=>JSON.parse(await ih(e)),rh=e=>new Promise(t=>setTimeout(t,e)),$r=async e=>{let t=await ih(e),o=t.indexOf(',"long":[');return JSON.parse(o<0?t:t.slice(0,o)+"}")},Vu=(e,t)=>{let o=[],a=0,i=0;for(;a<e.length||i<t.length;)if(i===t.length||a<e.length&&e[a].y<t[i].y)o.push(e[a++]);else if(a===e.length||t[i].y<e[a].y)o.push(t[i++]);else{let n=e[a].y,s=o.length;for(;i<t.length&&t[i].y===n;)o.push(t[i++]);let h=o.slice(s).map(r=>JSON.stringify(r));for(;a<e.length&&e[a].y===n;){let r=e[a++];h.includes(JSON.stringify(r))||o.push(r)}}return o},Oo=class extends Map{constructor(t=[],o=new Map){super(t),this.said=o}get(t){return super.get(t)||this.said.get(t)}},ki=e=>e.hands&&e.y1!==0,tn=(e,t)=>{let o=e.get(t.id);(!o||o.plot===void 0||ki(t)&&!ki(o))&&e.set(t.id,t)},hh=["league","long","global"],lh=[...hh,"brain"],dh=e=>st.reduce((t,o)=>e.includes(o.id)?t:Zt(t,Kt(o.k/ye)),1/0),on=e=>`${e}.${st.filter(t=>t.k<e*ye).length}`,ht=class e{constructor(t){this.name=t,this.mem=new Map}static open(){return e.db||=new Promise(t=>{try{let o=indexedDB.open("smallhours.life",1);o.onupgradeneeded=()=>o.result.createObjectStore("p"),o.onsuccess=()=>{let a=o.result;a.onclose=a.onversionchange=()=>{a.close(),e.db=null},e.db=Promise.resolve(a),t(a)},o.onerror=()=>t(null),setTimeout(()=>t(null),3e3)}catch{t(null)}})}async _do(t,o){let a=await e.open();if(a)return new Promise(i=>{try{let n=a.transaction("p",t),s=o(n.objectStore("p"));n.oncomplete=()=>i(s?.result),n.onerror=n.onabort=()=>i(void 0)}catch{i(void 0)}})}async get(t){return t=this.name+t,this.mem.get(t)??this._do("readonly",o=>o.get(t))}async set(t,o){t=this.name+t;let a=await this._do("readwrite",i=>i.put(o,t));return await e.open()||this.mem.set(t,o),a}async del(t){return t=this.name+t,this.mem.delete(t),this._do("readwrite",o=>o.delete(t))}async keys(t){return t=this.name+t,(await this._do("readonly",a=>a.getAllKeys(IDBKeyRange.bound(t,t+"\uFFFF")))||[...this.mem.keys()].filter(a=>a.startsWith(t))).map(a=>String(a).slice(t.length))}};ht.mark=`"knew":${JSON.stringify(st.map(e=>e.id))},`;var pi=0,eh=0,th=async(e,t)=>{if(pi>1&&vo()-eh<6e4)throw 0;try{let o=n=>fetch(e,{signal:AbortSignal.timeout?.(4e4),...n&&{cache:n}}),a=await o(t);if(!a.ok&&t==="force-cache"&&(a=await o("reload")),!a.ok)throw 0;let i=await a.arrayBuffer();return pi=0,i}catch(o){throw/Timeout|Abort/.test(o?.name)&&(pi++,eh=vo()),o}},ju="https://global0809.github.io/small-hours/",an=typeof location>"u"?null:/^http/.test(location.protocol)?"":location.protocol==="file:"?ju:null,bi=async(e,t,o="",a)=>{if(t!=="json")return new Uint8Array(await th(`${an}life/${e}.bin${o}`,a));let i=atob(JSON.parse(new TextDecoder().decode(await th(`${an}life/${e}.json`))).join("")),n=new Uint8Array(i.length);for(let s=0;s<i.length;s++)n[s]=i.charCodeAt(s);return n},Ne={list:null,more:null,till:1/0,got:new Map,async pages(){if(this.list)return this.list;let e=globalThis.__PAGES||{},t=Object.keys(e).map(o=>({d:+o,get:async()=>Uint8Array.from(atob(e[o]),a=>a.charCodeAt(0))}));if(an!==null&&!ah.has("offline")&&globalThis.navigator?.onLine!==!1)for(let o of[12e3,3e4])try{let a=await fetch(an+"life/index.json",{signal:AbortSignal.timeout?.(o),cache:"no-cache"});if(a.ok){let i=await a.json(),n=this.till=dh(i.knew||lh),s=i.more;for(let h of i.pages||[])h<=n&&t.push({d:h,get:()=>bi(`page-${h}`,i.as)});this.days=new Set((i.days||[]).filter(h=>h<n)),this.as=i.as,s?.v===et&&(this.more={...s,top:yt(0,...s.n),n:s.n.filter(h=>h<=n),old:Zt(s.old,n)})}break}catch{}return this.list=t},async day(e){if(!this.days?.has(e))return null;try{return await bi(`day-${e}`,this.as,...e<this.more?.old?["?"+this.more.e,"force-cache"]:[])}catch{return null}},side(e,t,{q:o="",from:a,keep:i,again:n}={}){let s=this.more,h=`${e}-${t}`,r=h+o,l=n?null:this.got.get(r);return l||(!a&&!s?Promise.resolve(null):(l=(async()=>{try{let d=a;if(!d){if(d=await bi(h,this.as,`?${s.e}${o}`,n?"reload":"force-cache"),d[0]!==31||d[1]!==139)return null;i?.(d)}if(e!=="far")return await sh(d);let w=ho.reading(await Ii(new Uint8Array(d))),g=vo();for(;;){let c=w.next();if(c.done)return c.value;vo()-g>6&&(await rh(),g=vo())}}catch{return null}})(),this.got.set(r,l),l.then(d=>{(!d||e==="old"||e==="near")&&this.got.delete(r)}),l))}},oh=e=>e.length?($(e[0].k,e[0].at||0,[...e[0].kind].reduce((t,o)=>t*31+o.charCodeAt(0)|0,7),5)>>>0).toString(36):"",zu=(e,t,o)=>{let a=0;for(let i=e.todo.length-1;i>=0&&a<60;i--){let n=e.todo[i];if(!(!n.news||n.k>o)){if(n.news.id===t)return!0;a++}}for(let i=e.heard.length-1;i>=0&&a<60;i--,a++)if(e.heard[i].id===t)return!0;return!1},nn=class e{constructor(t,o,a=[]){this.name=t,this.host=o,this.deeds=a,this.id=t==="mine"?oh(a):"",this.common=new ht("all/"),this.drawer=t==="mine"?new ht(`mine/${this.id}/`):this.common,this.L=null,this.log=[],this.works=new Oo,this.homes=new Map,this.ideas=new Oo,this.hist=new Map,this.long=new Map,this.base=0,this.far=null,this.gist=null,this.since=0,this.trail=[],this.whole=new Map,this.lent=[],this.asked=new Map,this.reach=0,this.next=0,this.woke=-1,this.pin=[],this.gaps=new Set,this.guess=!1,this.papers="",this.teller=null,this.bound=t!=="dream"&&t!=="aside"}get fork(){return this.deeds.length?Kt(this.deeds[0].k/ye):1/0}async open(t,{fresh:o=!1,bare:a=!1}={}){let i=null,n=0;if(!o){let s=[],h=this.name==="mine",r=h?this.deeds[0]?.k??1/0:1/0;for(let l of(await this.common.keys("page/")).map(Number))l*ye<=r&&s.push({d:l,get:()=>this.common.get("page/"+l),del:()=>this.common.del("page/"+l)});for(let l of await Ne.pages())l.d*ye<=r&&s.push({...l,shelf:1});if(h)for(let l of(await this.drawer.keys("page/")).map(Number))l*ye>r&&s.push({d:l,get:()=>this.drawer.get("page/"+l),del:()=>this.drawer.del("page/"+l)});for(let l of s.filter(d=>d.d*ye<=t).sort((d,w)=>w.d-d.d||(d.shelf||0)-(w.shelf||0)))try{if(i=Jt.load(await Ii(new Uint8Array(await l.get()))),st.some(d=>d.k<i.k&&!i.law[d.id])){i=null;continue}n=l.d,this.woke=l.d*ye;break}catch{i=null,l.del?.()}i&&!a&&await this._fill(i,n)}i||=new Jt({names:Wu}),this.L=i,this.hook(i),(a||this.base||this.gaps.size)&&this.gather(),i.todo=i.todo.filter(s=>s.news);for(let s of this.deeds)s.k>=i.k&&i.deed(s.kind,s,s.k);return this}async _fill(t,o){let a=[...Ne.more?.n||[]];if(!Ne.days||this.drawer!==this.common){let h=async l=>(await Promise.all([...new Set([this.common,this.drawer])].map(d=>d.keys(l)))).flat(),r=await h("far/");for(let l of await h("gist/"))r.includes(l)&&l===on(parseInt(l))&&a.push(parseInt(l))}let i=yt(0,...a.filter(h=>h<=Zt(o,this.fork))),n=i?await Promise.race([this._edition("gist",i),rh(8e3)]):null,s=await Promise.all(Array.from({length:o-i},(h,r)=>this._day(i+r)));if(!i){s.forEach((h,r)=>{if(h){this._file(h);for(let l of h.log)this.log.push(l)}else this.gaps.add(r)});return}this.base=i,this.since=o-1,this.reach=t.y-(t.br?15:47),this.trail=t.log.filter(h=>h.y<this.since*24),s.forEach((h,r)=>{h&&(this._file(h),this.whole.set(i+r,h))}),n&&this._gist(n),this.log=t.log,this._weave(),this.land()}async _day(t,o=sh){let a=t<this.fork;if(a)try{let i=await Ne.day(t);if(i)return await o(i)}catch{}try{let i=await(a?this.common:this.drawer).get("day/"+t),n=i&&await o(i);return n&&dh(n.knew||(n.long?.some(s=>s.i)?lh:hh))>t&&(o===$r||n.long||(t+1)*ye<=Ha.k)?n:null}catch{return null}}async _edition(t,o){let a=on(o),i=t+"/"+a,n=this.common,s=this.drawer!==n;for(let d of s?[this.drawer,n]:[n]){let w=await d.get(i),g=w&&await Ne.side(t,o,{from:w});if(g&&(s||!Ne.more||g.e===Ne.more.e))return d!==this.drawer&&this.drawer.set(i,w),g;w&&Ne.got.delete(t+"-"+o)}let h=async d=>{let w=this.drawer;if(await w.set(i,d),w===n)for(let g of await n.keys(t+"/"))g!==a&&n.del(t+"/"+g)},r=await Ne.side(t,o,{keep:h});if(!r||r.e===Ne.more?.e)return r;let l=await Ne.side(t,o,{keep:h,again:!0});return l?.e===Ne.more?.e?l:null}_gist(t){this.gist=t;for(let o of t.works)tn(this.works.said,o);for(let o of t.ideas)tn(this.ideas.said,o);for(let o of t.first)this.ideas.has(o.id)||this.ideas.set(o.id,o);this.trail=Vu(t.log,this.trail)}land(){if(!this.base||this.far&&this.gist||vo()<this.next)return;this.next=1/0;let t=this.base;Promise.all([this.far||this._edition("far",t),this.gist||this._edition("gist",t)]).then(([o,a])=>{this.far||=o,a&&!this.gist&&(this._gist(a),this._tidy(),this._weave(),this.host.tell("day",-1)),this.next=this.far&&this.gist?1/0:vo()+1e3*(this.slow=Zt(60,(this.slow||2.5)*2))})}_weave(){let t=[],o=this.trail,a=this.since*24,i=[...this.whole.keys()].filter(s=>s<this.since).sort((s,h)=>s-h),n=0;for(let s of i){for(;n<o.length&&o[n].y<s*24;)t.push(o[n++]);for(;n<o.length&&o[n].y<s*24+24;)n++;for(let h of this.whole.get(s).log)t.push(h)}for(;n<o.length&&o[n].y<a;)t.push(o[n++]);for(let s of this.log)s.y>=a&&t.push(s);this.log=t}here(t,o=t){for(let a=yt(0,Kt(t));a<=o&&a<this.since;a++)if(!this.whole.has(a))return!1;return!0}async need(t,o=t){let a=[];for(let l=yt(0,Kt(t));l<=o&&l<this.since;l++)a.push(l);this.lent.sort((l,d)=>a.includes(l)-a.includes(d));let i=a.filter(l=>!this.whole.has(l));if(!i.length)return!0;let n=await Promise.all(i.map(l=>{let d=this.asked.get(l);return d||(d=this._old(l),this.asked.set(l,d),d.then(()=>this.asked.delete(l))),d})),s=[];i.forEach((l,d)=>{n[d]&&!this.whole.has(l)&&(this._read(l,n[d]),this.lent.push(l),s.push(l))});let h=l=>this.pin.some(([d,w])=>l>=d&&l<=w),r=this.lent.filter(l=>!h(l)).length-Pu;for(let l=0;r>0&&l<this.lent.length;){let d=this.lent[l];a.includes(d)||h(d)?l++:(this.lent.splice(l,1),this.whole.delete(d),r--)}if(s.length){this._tidy(),this._weave();for(let l of s)this.host.tell("day",l)}return n.every(Boolean)}years(t,o=0,a=0){let i=this.L,n=i.at.get(t),s=n===void 0?i.gone.get(t):null,h=s?s.b:n===void 0?void 0:i.born[n],r=s?s.d:i.y;return h===void 0?null:[Kt(yt(0,h-o)/24),Kt(yt(0,r+a)/24)]}async life(t){let o=this.years(t,0,10);return!o||(await Promise.all([this.need(...o),this.back(o[0]*24)])).every(Boolean)}async _old(t){return t<this.fork&&t<Ne.more?.old&&await Ne.side("old",t)||this._day(t,$r)}_read(t,o){this.whole.set(t,o);for(let[a,i]of[["works","gone"],["homes","gone"],["ideas","dead"]]){let n=this[a];for(let s of o[a]||[])s[i]&&(!n.has(s.id)||n.get(s.id).bare)?n.set(s.id,s):!s[i]&&n.said&&tn(n.said,s);for(let s of o.named?.[a]||[])tn(n.said,s)}for(let a of o.hist||[])this.hist.has(a[0])||this.hist.set(a[0],a)}_tidy(){let t=a=>[...a].sort((i,n)=>i[0]-n[0]);for(let a of["works","ideas"])this[a]=new Oo(t(this[a]),this[a].said);let o=this.works.said;for(let a of this.works.values()){let i=a.bare&&o.get(a.id);if(i)for(let n in i)(n!=="hands"||ki(i))&&(a[n]??=i[n])}for(let a of["homes","hist"])this[a]=new Map(t(this[a]))}async tale(t,o,a){let i=[],n=s=>{for(let h of s)h.y>=t&&h.y<o&&a.includes(h.t)&&i.push(h)};for(let s=yt(0,Kt(t/24));s<this.since&&s*24<o;s++){let h=this.whole.get(s)||await this._old(s);if(!h)return null;n(h.log)}return n(this.log.filter(s=>s.y>=this.since*24)),i}tally(t,o,a){let i=0;for(let n of this.log)n.t===t&&n.y>o&&n.y<=a&&this.here(Kt(n.y/24))&&i++;for(let n=yt(0,Kt(o/24));n<this.since&&n*24<a;n++)this.whole.has(n)||(i+=Gu((this.gist?.days[n]?.[5][t]||0)*yt(0,Zt(1,(Zt(a,n*24+24)-yt(o,n*24))/24))));return i}async back(t){if(t=yt(0,t),t>=this.reach)return!0;let o=Ne.more,a=(o?.past||[]).filter(r=>(r+1)*Ai*24>t),i=await Promise.all(a.map(r=>Ne.side("past",r,{q:"."+Zt(o.top,(r+1)*Ai)}))),n=Zt(this.fork*24,Ne.till*24,this.L.y),s=0;if(!o)return!1;for(let r of i){if(!r)continue;for(let d of r.homes)d.gone<n&&!this.homes.has(d.id)&&(this.homes.set(d.id,d),s++);let l=r.works;l.id.forEach((d,w)=>{if(this.works.has(d)||!(l.gone[w]<n))return;let g={bare:!0,cost:1,done:1};for(let c in l)l[c][w]!==null&&(g[c]=l[c][w]);g.u!==void 0&&(g.done=g.u),this.works.set(d,g),s++})}let h=i.every(Boolean);return h&&(this.reach=Zt(this.reach,a.length?a[0]*Ai*24:t)),s&&(this._tidy(),this.host.tell("past",t)),h}adopt(t){for(let[o,a]of t.whole)o<this.since&&!this.whole.has(o)&&(this._read(o,a),this.lent.push(o));return this._tidy(),this._weave(),this.pin=t.pin,t.reach<this.reach&&this.back(t.reach),this}hook(t){t.paper=this.host.news;let o=this;this.teller=Object.create(t,{work:{value:a=>t.work(a)||o.works.get(a)},idea:{value:a=>t.idea(a)||o.ideas.get(a)}}),t.onnight=(a,i)=>this._night(a,i),t.onpast=(a,i)=>{for(let n of i.works)this.works.set(n.id,n);for(let n of i.homes)this.homes.set(n.id,n);for(let n of i.ideas||[])this.ideas.set(n.id,n)}}async news(t){let o=this.L,a=this.host,i=yt(No(Qr),St+Kt(o.k/ye)*ye*1e3-2*ye*1e3),n=No(wi(St+t*1e3)),s=[];for(let d=i;d<=n;d+=ye*1e3)s.push(wa(d));let h=0,r=[...s],l=async d=>{if(a.sheets.has(d))return;let w=Nr[d]||await this.common.get("news/"+d);if(!w&&!ah.has("offline")&&globalThis.navigator?.onLine!==!1)try{w=await xr(d,AbortSignal.timeout?.(25e3)),w&&d<=wi(Date.now())&&this.common.set("news/"+d,w)}catch{w=null}if(!w){h++;return}let g=Rr(d,w.L);for(let[,c]of g)a.news.set(c.id,{...c,day:d});a.sheets.set(d,g)};await Promise.all(Array.from({length:s.length>6?3:6},async()=>{for(;r.length;)await(h>7?Promise.all(r.splice(0).map(l)):l(r.shift()))}));for(let d of s)for(let[w,g]of a.sheets.get(d)||[])w>o.k&&(zu(o,g.id,w)||o.hear(Ur(g),w));return this.guess=h>0,this.papers=s.at(-1),h}_night(t,o){this.gather(t);let a=o*24,i=a+24,n={log:t.log.filter(l=>l.y>=a&&l.y<i),works:t.works.filter(l=>l.y0<i&&(l.y0>=a||l.y1>=a&&l.y1||l.gone>=a)),homes:t.homes.filter(l=>l.y>=a||l.gone&&l.gone>=a),hist:t.hist.filter(l=>l[0]>=a&&l[0]<i),ages:t.ages,ideas:t.ideas.filter(l=>l.dead&&l.dead>=a&&l.dead<i),...t.law?.long&&{long:[...t.law.long.done]},guess:this.guess};for(let l of n.long||[])this.long.set(l.n,l);if(this.host.tell("night",o),this.guess||!this.bound)return;let s="{"+ht.mark+JSON.stringify(n).slice(1),h=o<this.fork?this.common:this.drawer,r=(o+1)*ye<=(this.deeds[0]?.k??1/0)?this.common:this.drawer;setTimeout(async()=>{let l=t.page;if(((o+1)*ye!==this.woke||!(await h.keys("day/")).map(Number).includes(o))&&await h.set("day/"+o,await _r(new TextEncoder().encode(s))),l&&t.pageday===o+1){await r.set("page/"+(o+1),await _r(l));for(let d of(await r.keys("page/")).map(Number))d<o-1&&d%28&&!(d>o-28&&d%7===0)&&r.del("page/"+d)}},0),t.pageday=o+1}_file(t){for(let o of t.works)this.works.set(o.id,o);for(let o of t.homes)this.homes.set(o.id,o);for(let o of t.hist)this.hist.set(o[0],o);for(let o of t.ideas||[])this.ideas.set(o.id,o);for(let o of t.long||[])this.long.set(o.n,o)}gather(t=this.L){let o=this.log.length?this.log[this.log.length-1].y:-1;for(let a of t.log)(a.y>o||a.y===o&&!this.log.includes(a))&&this.log.push(a);for(let a of t.works)this.works.set(a.id,a);for(let a of t.homes)this.homes.set(a.id,a);for(let a of t.hist)this.hist.has(a[0])||this.hist.set(a[0],a)}leave(t){this.name="mine",this.deeds=t,this.id=oh(t);let o=this.drawer=new ht(`mine/${this.id}/`);if(this.base)for(let a of["far/","gist/"])this.common.get(a+on(this.base)).then(i=>i&&o.set(a+on(this.base),i))}copy(t,o){let a=new e(t,this.host,[...this.deeds]);a.log=[...this.log];for(let i of["homes","hist","long","whole"])a[i]=new Map(this[i]);for(let i of["works","ideas"])a[i]=new Oo(this[i],new Map(this[i].said));for(let i of["base","far","gist","since","trail","reach","next","pin","gaps"])a[i]=this[i];return a.lent=[...this.lent],a.guess=this.guess,a.papers=this.papers,a.L=o,a.hook(o),a}async tear(t){for(let o of await this.drawer.keys("page/"))+o*ye>t&&await this.drawer.del("page/"+o);for(let o of await this.drawer.keys("day/"))(+o+1)*ye>t&&await this.drawer.del("day/"+o)}};import hm from"node:zlib";import So from"node:fs";import _f from"node:path";import pn from"node:zlib";var{sin:Jo,cos:ya,min:wh,max:Xt,floor:vi,abs:Ht,hypot:gh,PI:ch}=Math,qu=ch*2,Zu=e=>{let t=[];for(let o=0;o+1<e.length;o+=2)t.push(parseInt(e.slice(o,o+2),16));return t},Ti=16;function uh(e,t){let o=Zu(e),a=[3,4,5,6,8,2,7,5][o[0]&7],i=o[1]/255,n=wh(9,vi((o.length-2)/6)),s=[t.P,t.top,t.max,t.grp],h={c:14263361,r:.24,m:1,k:8,u:1,g:0},r={c:t.roof.c,r:.12,m:0,k:20,u:1,g:.05},l=[t.wall,t.roof,t.trim,h,t.roof,t.wall2,h,r,t.trim,t.lamp,t.wall,t.dark];t.P=[],t.top=0,t.max=Ti,t.grp=null;let d=0,w=.2,g=.1,c=(b,I,A,p,f,v,y,k,C)=>{let E=t.quat(A,p),F=[{r0:0,r1:0,B:1,eb:.5},{B:.1+.2*Ht(y),r1:1-.3*Xt(0,y)},{r1:.03,e2:1+.6*y},{B:.12},{sides:3+vi((y+1)*2.99),r1:1-.35*Ht(y),tw:Ht(y)>.6?y:0},{},{hz:f*.2,r0:.25,r1:0,B:.8,eb:.6,bend:y*1.5},{r1:.06,bend:y*2.1},{ln:Xt(4,a),la:.14+.16*Ht(y),hz:f},{r0:.1,r1:0,B:1.1,eb:.55+.7*Ht(y),e1:.6},{r0:.2,r1:1,e1:.45+.4*Ht(y)},{sides:5+vi((y+1)*1.49),r0:.55,r1:.02,B:.5,eb:.5,tw:y*.8}][b]||{},B=b===0?Xt(v,f*1.4):b===3?.05+v*.12:b===8?.06+v*.22:v;return t.put(I,E,b===3||b===8?f*1.35:f,B,k,{...F,up:Xt(f,A[1]*B)}),g=Xt(g,gh(I[0],I[2])+gh(A[0],A[2])*B+f*(b===3||b===8?1.35:1)*Ht(A[1])),B};for(let b=0;b<n&&t.P.length<Ti;b++){let[I,A,p,f,v,y]=o.slice(2+b*6,8+b*6),k=I%12,C=b===0?0:A%5,E=(A>>3)/31,F=(.07+.3*p/255)*(b?.95-.04*b:1.1),B=(.14+.6*f/255)*(.65+.7*i),S=v/127.5-1,Q=l[y%12];if(C<2){if(k===5){let j=w*.9+F;t.ring(0,d+.02,0,j,.025+F*.12,Q,{rx:Ht(S)>.5?S:0,rz:Ht(S)>.8?1:0}),g=Xt(g,j+.05),d+=.03;continue}let J=c(k,[0,Xt(0,d-.02),0],[0,1,0],[Jo(S),0,ya(S)],F,B,k===6||k===7?S*.25:S,Q,b);d+=J*(k===7||k===6?.7:.93),w=k===2||k===11?F*.4:F}else{let J=wh(a,Ti-t.P.length),j=C===4?d*.98:d*(.25+.7*E),ge=C===2?.35+1*E:C===3?1.35+.35*S:.15+.5*E,de=C===4?w*.75:w*.7,Te=F*(J>4?.42:.55);if(J<2)continue;for(let W=0;W<J;W++){let we=W*qu/J+(b%2?ch/J:0),me=Jo(we),O=ya(we);c(k===5?0:k,[me*de,Xt(.02,j),O*de],[me*Jo(ge),ya(ge),O*Jo(ge)],[me,.01,O],Te,B*.72,-Ht(S)*(C===3?-1:1),Q,b)}C===4&&(d+=B*.2)}}let m=t.P,u=1/Xt(.3,t.top,g*1.7);[t.P,t.top,t.max,t.grp]=s;for(let b of m)for(let I of[0,1,2,3,8,9,21])b[I]*=u;return m}function fh(e,t,o,a,i,n){let s=Jo(i/2),h=ya(i/2),r=Jo(i),l=ya(i);return e.map(d=>{let w=d.slice();return w[0]=t+(l*d[0]+r*d[2])*n,w[1]=o+d[1]*n,w[2]=a+(-r*d[0]+l*d[2])*n,w[3]=d[3]*n,w[4]=h*d[4]+s*d[6],w[5]=h*d[5]+s*d[7],w[6]=h*d[6]-s*d[4],w[7]=h*d[7]-s*d[5],w[8]=d[8]*n,w[9]=d[9]*n,w[21]=d[21]*n,w})}var{sin:x,cos:N,min:fe,max:re,floor:ie,round:Yt,abs:hn,sqrt:Bt,hypot:_t,atan2:Xu,PI:Ie}=Math,ee=Ie*2,Ei=(e,t=0,o=1)=>e<t?t:e>o?o:e,K=(e,t,o)=>e+(t-e)*o,ln=32,Ih=260,Fe={plain:0,enamel:1,plaster:2,brick:3,stone:4,tile:5,plank:6,wood:7,brushed:8,cobble:11,leaf:12,fabric:13,water:15,thatch:18,grass:19,jewel:20,rope:22,lamp:23,porcelain:31,coral:33,ice:34,stripes:36,reeded:42},mh=[["porcelain",.22,0],["enamel",.3,0],["plaster",.85,0],["brick",.85,0],["stone",.8,0],["porcelain",.3,0],["plaster",.8,0],["plank",.75,0],["tile",.4,0],["enamel",.25,0],["coral",.8,0],["brushed",.38,.85],["stone",.6,0],["ice",.2,0]],_u=[["tile",.5,0],["enamel",.22,0],["brushed",.35,.9],["tile",.4,0],["porcelain",.2,0],["stripes",.8,0],["thatch",.95,0],["enamel",.3,.2],["tile",.6,0],["brushed",.45,.8]],$u=[["brushed",.3,1],["brushed",.35,1],["wood",.7,0],["porcelain",.25,0],["brushed",.25,1],["enamel",.3,0]],yh=e=>parseInt(e,16),Ci=e=>[e>>16&255,e>>8&255,e&255],vh=e=>(Ei(Yt(e[0]),0,255)<<16)+(Ei(Yt(e[1]),0,255)<<8)+Ei(Yt(e[2]),0,255),ef=(e,t)=>vh(Ci(e).map(o=>o*t)),sn=(e,t,o)=>{let a=Ci(e),i=Ci(t);return vh(a.map((n,s)=>K(n,i[s],o)))},Oe=(e,t)=>{let[o,a,i]=e,n=_t(o,a,i)||1;o/=n,a/=n,i/=n;let s=t[0]*o+t[1]*a+t[2]*i,h=t[0]-o*s,r=t[1]-a*s,l=t[2]-i*s;if(n=_t(h,r,l),n<1e-5){let u=hn(o)<.8?[1,0,0]:[0,0,1];s=u[0]*o+u[1]*a+u[2]*i,h=u[0]-o*s,r=u[1]-a*s,l=u[2]-i*s,n=_t(h,r,l)}h/=n,r/=n,l/=n;let d=r*i-l*a,w=l*o-h*i,g=h*a-r*o,c=h+a+g,m;if(c>0){let u=Bt(c+1)*2;m=[(i-w)/u,(d-l)/u,(r-o)/u,u/4]}else if(h>a&&h>g){let u=Bt(1+h-a-g)*2;m=[u/4,(o+r)/u,(d+l)/u,(i-w)/u]}else if(a>g){let u=Bt(1+a-h-g)*2;m=[(o+r)/u,u/4,(w+i)/u,(d-l)/u]}else{let u=Bt(1+g-h-a)*2;m=[(d+l)/u,(w+i)/u,u/4,(r-o)/u]}return m};var Bi=class{constructor(t,o){this.P=[],this.max=t.z?430:Ih,this.quat=Oe,this.R=o,this.s=$(t.n,81,9)>>>0,this.top=0,this.rec=t;let a=t.t,i=Array.from({length:10},(g,c)=>yh(a.slice(c*2,c*2+2))/255),n=[20,26,32].map(g=>yh(a.slice(g,g+6)));this.b=i;let s=mh[ie(i[2]*13.99)],h=_u[ie(i[3]*9.99)],r=$u[ie(i[4]*5.99)],l=(g,c,m=1)=>({c,r:g[1],m:g[2],k:Fe[g[0]],u:m,g:0});this.wall=l(s,n[0]),this.wall2=l(i[5]>.5?s:mh[ie(i[5]*27.9)%14],i[6]>.4?ef(n[0],.9):sn(n[0],n[1],.3)),this.roof=l(h,n[1]),this.trim=l(r,r[2]>.5?sn(n[2],14263361,.45):n[2]),this.dark={c:sn(n[1],2761504,.72),r:.8,m:0,k:Fe.wood,u:1,g:0},this.floor={c:sn(n[0],12167050,.55),r:.85,m:0,k:Fe.stone,u:1,g:0};let d=[16758364,16752712,16765562,16748138,12575743,16763024][ie(i[8]*5.99)];this.lamp={c:d,r:.5,m:0,k:Fe.lamp,u:1,g:.34},this.leaf={c:[7114556,5208638,9676408,11122779,3103556,13208124,14257056][ie(i[9]*6.99)],r:.9,m:0,k:Fe.leaf,u:1,g:0},this.lawn={c:[8297035,7311173,9216858,8950350,7047762,10133600][ie(i[9]*37)%6],r:.95,m:0,k:Fe.grass,u:1,g:0},this.pane={c:d,r:.1,m:0,k:16,u:1,g:0};let w=i[0];this.sides=w<.3?0:[4,4,6,8,5,3,8,12,7,6][ie((w-.3)/.7*9.99)],this.sharp=i[1],this.slim=i[5],this.win=ie(i[7]*4.99)}out(){let t=this.P.length,o=new Float32Array(t*ln);return this.P.forEach((a,i)=>{o.set(a,i*ln)}),{n:t,D:o,top:this.top,floor:this.floorAt||0}}r(){let t=this.s=this.s+1831565813|0;return t=Math.imul(t^t>>>15,1|t),t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}put(t,o,a,i,n,s={}){if(this.P.length>=this.max||!(a>.004)||!(i>.004))return;let h=s.hz??a,r=s.sides??0,l=t[1]+(s.up??i);l>this.top&&(this.top=l),this.P.push([t[0],t[1],t[2],a,o[0],o[1],o[2],o[3],i,h,s.r0??1,s.r1??1,s.e1??1,s.e2??1,s.B??0,s.eb??1,r,s.ln??0,s.la??0,s.tw??0,s.bend??0,s.pitch??0,s.facet??(r?1:0),n.u,n.c,n.g,ie(n.r*255)+256*ie(n.m*255),n.k,0,0,this.r(),s.spin??0])}up(t,o,a,i,n,s,h,r){this.put([t,o,a],[0,x(i/2),0,N(i/2)],n,s,h,r)}bar(t,o,a,i,n={}){let s=[o[0]-t[0],o[1]-t[1],o[2]-t[2]],h=_t(...s);this.put(t,Oe(s,n.to||[0,1,.01]),a,h,i,{up:re(0,s[1])+a,...n})}ring(t,o,a,i,n,s,h={}){let r=h.a||0,l=h.w??ee,d=h.rx||0,w=h.rz||0,g=[x(w),N(d)*N(w),x(d)],c=[N(r),0,x(r)],m=[-x(r),0,N(r)],u=A=>{let[p,f,v]=A;return[f,v]=[f*N(d)-v*x(d),f*x(d)+v*N(d)],[p,f]=[p*N(w)-f*x(w),p*x(w)+f*N(w)],[p,f,v]},b=u(c),I=u(m);this.put([t+b[0]*i,o+b[1]*i,a+b[2]*i],Oe(I,[-b[0],-b[1],-b[2]]),n,i*l,s,{hz:h.h??n,bend:l,up:n+i*(hn(x(d))+hn(x(w)))+re(0,h.pitch||0),sides:h.sides??0,facet:h.facet??(h.sides?1:0),pitch:h.pitch||0,...h.more,spin:h.spin??0})}ball(t,o,a,i,n,s={}){let h=s.h??2*i;this.put([t,o-h/2,a],[0,0,0,1],i,h,n,{r0:0,r1:0,B:1,eb:.5,...s})}glass(t,o,a,i,n,s){let h=Oe([0,1,0],[N(i),0,-x(i)]);this.put([t,o,a],h,n/2,s,this.pane,{sides:-1,hz:.01}),n>.16&&this.put([t-x(i)*.02,o,a-N(i)*.02],h,n/2,s,this.trim,{sides:-2,hz:.055+.03*this.b[4],ln:.035+.05*this.b[6]*fe(1,n*1.6)})}};function Ko(e,t,o,a,i,n,s=0){let h=e.win,r=!!e.rec.z,l=n>=3?n:fe(r?9:99,re(5,ie(i*3.1))),d=i,w=fe(r?.95:.62,n>=3?d*Math.tan(Ie/n)*1.05:d*.5)*[.72,.5,.95,.62,.42][h],g=fe(a*.66,w*[1.5,2.6,1,2,3.2][h]),c=o+(a-g)*.5,m=n>=3&&!r&&d*Math.tan(Ie/n)*2>2.6?ie(d*Math.tan(Ie/n)*2/1.35):1;for(let u=0;u<l;u++)for(let b=0;b<m;b++){if(e.P.length>e.max-20)return;let I=t.a+u*ee/l+s,A=(b-(m-1)/2)*1.3,p=t.x+x(I)*(d+.012)+N(I)*A,f=t.z+N(I)*(d+.012)-x(I)*A;if(!(_t(p-t.x,f-t.z)<.3)&&(e.glass(p,c,f,I,w,g),i>1.4&&e.R>3&&!r)){let v=Oe([0,1,0],[N(I),0,-x(I)]);if(e.put([p+x(I)*.01,c-.09,f+N(I)*.01],v,w/2+.09,.075,e.trim,{hz:.075,sides:4}),h===0||h===3)e.put([p+x(I)*.01,c+g+.06,f+N(I)*.01],v,w/2+.12,.07,e.roof,{hz:.13,sides:4});else if(h===2&&e.b[9]>.45)for(let y of[-1,1])e.put([p+x(I)*.012+N(I)*y*(w*.76+.05),c,f+N(I)*.012-x(I)*y*(w*.76+.05)],v,w*.24,g,e.roof,{hz:.02,sides:4})}}}var To=(e,t,o,a,i=.13)=>e.up(t.x,o,t.z,t.a,a+i,.13,e.trim,{sides:t.s,r1:1.05}),rn=(e,t)=>t.n++%3===1?e.wall2:e.wall,tf={drum(e,t,o,a,i){let n=1+ie(a*2.7),s=(1.25+.75*o)*n*K(1,1.35,e.slim),h=t.r*K(.86,1.02,i);t.r=h,t.y0=t.y,e.up(t.x,t.y,t.z,t.a,h,s,rn(e,t),{sides:t.s,B:i>.85?.06:0});let r=s/n;for(let l=0;l<n;l++)Ko(e,t,t.y+l*r,r,h,t.s),To(e,t,t.y+(l+1)*r-.06,h,.1);t.y+=s},taper(e,t,o,a,i){let n=1.4+3.2*a*K(.8,1.3,e.slim),s=K(.56,.9,o),h=i>.62?(i-.62)*3.4:0;t.y0=t.y,e.up(t.x,t.y,t.z,t.a,t.r,n,rn(e,t),{sides:t.s,r1:s,tw:h,facet:h&&t.s?1:void 0,e2:1}),Ko(e,{...t},t.y+n*.18,n*.5,t.r*K(1,s,.42),t.s,h*.4),t.y+=n,t.r*=s,t.a-=h,To(e,t,t.y-.05,t.r)},columns(e,t,o,a,i){let n=4+ie(o*8),s=1.5+1.7*a,h=t.r*.9,r=K(.1,.2,i)*fe(1.5,Bt(t.r/2.4));t.y0=t.y,e.up(t.x,t.y,t.z,t.a,t.r*.52,s,e.wall2,{sides:t.s});for(let l=0;l<n;l++){let d=t.a+(l+.5)*ee/n;e.up(t.x+x(d)*h,t.y,t.z+N(d)*h,d,r,s,i>.7?e.trim:e.wall,{B:.12,r1:.86,ln:i<.3?9:0,la:.07})}e.up(t.x,t.y+s,t.z,t.a,t.r*1.03,.26,e.wall,{sides:t.s}),To(e,t,t.y+s+.24,t.r),t.y+=s+.36,t.r*=.94},arches(e,t,o,a,i){let n=re(3,3+ie(o*6)),s=1.5+1.5*a,h=t.r*.93,r=2*h*x(Ie/n),l=fe(.26,r*.13)*K(.8,1.3,i),d=r/2-l;t.y0=t.y,e.up(t.x,t.y,t.z,t.a,t.r*.5,s+d*.6,e.wall2,{sides:t.s});for(let g=0;g<n;g++){let c=t.a+(g+.5)*ee/n;e.up(t.x+x(c)*h,t.y,t.z+N(c)*h,c,l,s,e.wall,{sides:4})}for(let g=0;g<n;g++){let c=t.a+g*ee/n,m=h*N(Ie/n),u=[N(c),0,-x(c)];e.put([t.x+x(c)*m-u[0]*d,t.y+s,t.z+N(c)*m-u[2]*d],Oe([0,1,0],u),l*.8,Ie*d,e.trim,{bend:Ie,hz:l*1.1,sides:4,up:d+l})}let w=s+d+l*1.4;e.up(t.x,t.y+w-.02,t.z,t.a,t.r*1.02,.3,e.wall,{sides:t.s}),To(e,t,t.y+w+.26,t.r),t.y+=w+.38,t.r*=.94},split(e,t,o,a,i,n){let s=2+ie(o*3.2),h=t.r*K(.5,.64,a),r=fe(t.r*.52,h*x(Ie/s)*.98);e.up(t.x,t.y,t.z,t.a,t.r,.22,e.trim,{sides:t.s});for(let l=0;l<s;l++){let d=t.a+l*ee/s+i,w={...t,x:t.x+x(d)*h,z:t.z+N(d)*h,y:t.y+.2,r,a:d,d:t.d+1,n:t.n+l},g=i*2.2*(l*.618%1);g>.3&&(e.up(w.x,w.y,w.z,w.a,r*.92,g,rn(e,w),{sides:t.s}),w.y+=g),dn(e,w,n)}return!0},dome(e,t,o,a,i){let n=t.r*K(.6,1.7,a),s=o>.62?(o-.62)*.7:0;To(e,t,t.y-.04,t.r*.99,.06),e.up(t.x,t.y,t.z,t.a,t.r*.94,n,e.roof,{sides:o<.24?t.s:0,r1:0,e1:K(1.4,2.2,1-s),e2:o>.45&&o<.62?.8:.5,B:s,ln:i>.5?8+ie(i*8):0,la:.035,facet:o<.24&&t.s?1:0}),t.y+=n,e.ball(t.x,t.y+.1,t.z,.06+t.r*.06,e.trim),e.up(t.x,t.y+.1,t.z,0,.03+t.r*.012,.5+t.r*.3*i,e.trim,{r1:.1}),t.y+=.5,t.r*=.2},ring(e,t,o,a,i){let n=t.r*K(1.15,1.5,o),s=K(t.y0,t.y,.72),h=K(.05,.12,i)*Bt(t.r)*.8;for(let r=0;r<3;r++){let l=t.a+r*ee/3+.5;e.bar([t.x+x(l)*t.r*.9,s,t.z+N(l)*t.r*.9],[t.x+x(l)*n,s,t.z+N(l)*n],.045,e.dark)}if(e.ring(t.x,s,t.z,n,h,e.trim,{rx:(a-.5)*.7,rz:(i-.5)*.5,more:{ln:(i>.6,0)}}),i>.4)for(let r=0;r<6;r++){let l=r*ee/6;e.ball(t.x+x(l)*n,s-.2,t.z+N(l)*n,.09,e.lamp)}},fins(e,t,o,a,i){let n=4+ie(o*7),s=t.r*K(.22,.5,a),h=re(1.2,(t.y-t.y0)*K(.7,1.12,i));for(let r=0;r<n;r++){let l=t.a+(r+.5)*ee/n,d=t.x+x(l)*(t.r+s*.42),w=t.z+N(l)*(t.r+s*.42);e.put([d,t.y0,w],Oe([0,1,0],[x(l),0,N(l)]),s*.6,h,r%2&&i>.5?e.roof:e.wall,{hz:.075,sides:4,r1:.12,e1:K(1,2.6,i),e2:.8,facet:1})}},petals(e,t,o,a,i){let n=5+ie(o*6),s=t.r*K(1.1,2.3,i),h=K(-.2,.75,a);for(let r=0;r<(o>.7?2:1);r++)for(let l=0;l<n;l++){let d=t.a+(l+r*.5)*ee/n,w=[x(d)*x(h),N(h),N(d)*x(h)],g=[x(d),0,N(d)];e.put([t.x+x(d)*t.r*.72,t.y-.05,t.z+N(d)*t.r*.72],Oe(w,g),.05+t.r*.02,s*(1-r*.25),r?e.wall:e.roof,{hz:t.r*x(Ie/n)*1.05,r1:.02,e1:2,e2:.7,B:.35,bend:K(-.6,1.2,a),up:s})}e.ball(t.x,t.y+t.r*.35,t.z,t.r*.32,e.lamp),t.y+=s*.8,t.r*=.3},helix(e,t,o,a,i){let n=re(e.foot,t.y0),s=re(1.4,t.y-n),h=re(.7,fe(2.6,K(.8,2.4,o)*s/4)),r=K(.3,.52,a),l=t.r+r+.05,d=re(2,Yt(h*2.2));for(let g=0;g<d;g++)e.ring(t.x,n+s*g/d,t.z,l,r,e.floor,{a:-t.a+1.2+g*ee*h/d,w:ee*h/d*1.01,h:.055,pitch:s/d,sides:4});for(let g=0;g<d;g++)e.ring(t.x,n+s*g/d+.46,t.z,l+r*.9,.028,e.trim,{a:-t.a+1.2+g*ee*h/d,w:ee*h/d*1.01,pitch:s/d});let w=Yt(h*7);for(let g=0;g<=w;g++){let c=-t.a+1.2+g*ee*h/w,m=t.x+N(c)*(l+r*.9),u=t.z+x(c)*(l+r*.9),b=n+s*g/w;e.up(m,b,u,0,.025,.47,e.trim),g%3===1&&b-e.foot>.7&&e.up(m,e.foot,u,0,.05,b-e.foot,e.dark)}},annex(e,t,o,a,i){let n=t.a+Ie*.5+o*Ie,s=t.r*K(.36,.6,a),h=fe(t.r+s*.7,re(.4,e.R*1.02-s)),r=t.x+x(n)*h,l=t.z+N(n)*h,d=fe(1.4+2*i,re(1.2,t.y-t.y0+.6)),w={...t,x:r,z:l,r:s,a:n,y:t.y0,y0:t.y0,s:i>.5?0:t.s};e.up(r,t.y0,l,n,s,d,e.wall2,{sides:w.s}),Ko(e,w,t.y0,d,s,w.s),To(e,w,t.y0+d-.05,s,.08),e.up(r,t.y0+d,l,n,s*1.08,s*K(.7,1.9,o),e.roof,{sides:w.s,r1:.02,e2:i>.5?.55:1,e1:i>.5?2:1})},balcony(e,t,o,a,i){let n=K(.35,.85,o),s=fe(t.r+n,re(t.r+.25,e.R*1.04)),h=re(8,ie(s*(3+2*a)));e.up(t.x,t.y-.02,t.z,t.a,s,.12,e.floor,{sides:t.s});for(let r=0;r<5;r++){let l=t.a+(r+.5)*ee/5;e.bar([t.x+x(l)*t.r*.98,t.y-.6,t.z+N(l)*t.r*.98],[t.x+x(l)*s*.94,t.y,t.z+N(l)*s*.94],.05,e.trim)}if(t.s)for(let r=0;r<t.s;r++){let l=t.a+(r+.5)*ee/t.s,d=l+ee/t.s,w=s*.97/N(Ie/t.s),g=[t.x+x(l)*w,t.y+.54,t.z+N(l)*w],c=[t.x+x(d)*w,t.y+.54,t.z+N(d)*w];e.bar(g,c,.03,e.trim);let m=re(1,Yt(_t(g[0]-c[0],g[2]-c[2])/.6));for(let u=0;u<m;u++)e.up(K(g[0],c[0],u/m),t.y+.1,K(g[2],c[2],u/m),0,.024,.44,e.trim)}else{for(let r=0;r<h;r++){let l=r*ee/h;e.up(t.x+x(l)*s*.97,t.y+.1,t.z+N(l)*s*.97,0,.024,.44,e.trim)}e.ring(t.x,t.y+.55,t.z,s*.97,.03,e.trim)}if(t.y+=.1,t.r*=.93,i>.6)for(let r=0;r<3;r++){let l=t.a+.7+r*ee/3;e.up(t.x+x(l)*(s-.25),t.y,t.z+N(l)*(s-.25),0,.14,.2,e.roof,{r1:1.2}),e.ball(t.x+x(l)*(s-.25),t.y+.36,t.z+N(l)*(s-.25),.2,e.leaf)}},shift(e,t,o,a){let i=o*ee,n=t.r*K(.1,.3,a),s=t.x+x(i)*n,h=t.z+N(i)*n;for(let r of[-.5,.5])e.bar([t.x+x(i+r)*t.r*.95,t.y-.9,t.z+N(i+r)*t.r*.95],[s+x(i+r)*t.r*.9,t.y,h+N(i+r)*t.r*.9],.07,e.dark);t.x=s,t.z=h,t.a+=(a-.5)*1.3,t.r*=.92,e.up(t.x,t.y-.04,t.z,t.a,t.r*1.05,.16,e.floor,{sides:t.s}),t.y+=.1},chapels(e,t,o,a,i){let n=3+ie(o*4.5),s=fe(t.r*K(.24,.36,a),1.3),h=fe(t.r+s*.55,e.R-s*.9),r=e.foot,l=1.1+.9*i;if(!(h<s))for(let d=0;d<n;d++){let w=t.a+(d+.5)*ee/n,g=t.x+x(w)*h,c=t.z+N(w)*h;e.up(g,r,c,w,s,l,d%2?e.wall:e.wall2,{sides:i>.6?6:0}),e.glass(g+x(w)*(s+.012),r+l*.3,c+N(w)*(s+.012),w,s*.6,l*.5),e.up(g,r+l,c,w,s*1.06,s*K(.8,1.6,a),e.roof,{r1:0,e1:2,e2:.55,sides:i>.6?6:0}),e.ball(g,r+l+s*K(.8,1.6,a)+.05,c,.07,e.trim)}},shell(e,t,o,a,i){let n=10+ie(o*6),s=K(.8,.87,a),h=i>.5?1:-1,r=t.a,l=t.r*.62,d=t.r*.55,w=t.y;for(let g=0;g<n;g++)e.ball(t.x+x(r)*d,w+l*.8,t.z+N(r)*d,l,g%2?e.wall:e.roof,{h:l*1.9}),g<3&&e.glass(t.x+x(r)*(d+l*.97),w+l*.5,t.z+N(r)*(d+l*.97),r,l*.5,l*.6),r+=h*.92,w+=l*.42,l*=s,d*=s*.985;t.y=w+l,t.r=re(.3,l),e.up(t.x,t.y-.1,t.z,0,.05,.8,e.trim,{r1:.1})},sails(e,t,o,a,i){let n=2+ie(o*2.6),s=fe(9,t.r*K(1.8,3.4,a)),h={...e.roof,k:i>.5?Fe.stripes:Fe.fabric,r:.9,m:0};e.up(t.x,t.y-.2,t.z,0,.07+t.r*.02,s*1.12,e.dark,{r1:.4});for(let r=0;r<n;r++){let l=t.a+r*ee/n;e.put([t.x+x(l)*t.r*.5,t.y+.3+r*.15,t.z+N(l)*t.r*.5],Oe([-x(l)*.22,1,-N(l)*.22],[N(l),0,-x(l)]),.035,s*.86,r%2?h:{...h,c:e.wall.c},{hz:t.r*.62,r1:.05,e1:1.2,bend:.55,up:s})}e.ball(t.x,t.y+s,t.z,.1,e.trim),t.y+=s,t.r*=.2},wheel(e,t,o,a,i){let n=fe(t.r*K(.55,1,o),2.6),s=t.a+Ie*.5+(a>.5?Ie:0),h=re(e.foot+n+.15,K(t.y0,t.y,.45)),r=t.r+.28,l=t.x+x(s)*r,d=t.z+N(s)*r,w=[x(s),0,N(s)],g=(i>.5?1:-1)*K(.15,.5,a),c=[N(s),0,-x(s)];e.bar([t.x+x(s)*t.r*.6,h,t.z+N(s)*t.r*.6],[l+w[0]*.3,h,d+w[2]*.3],.1,e.dark);let m=Oe([0,1,0],c);(I=>e.put([l-c[0]*n,h,d-c[2]*n],m,.09,ee*n,e.trim,{bend:ee,hz:.16,sides:4,up:n,ln:0,spin:g,...I}))();let b=3+ie(i*3);for(let I=0;I<b;I++){let A=I*Ie/b,p=[c[0]*N(A),x(A),c[2]*N(A)];e.put([l-p[0]*n,h-p[1]*n,d-p[2]*n],Oe(p,[-c[0]*x(A),N(A),-c[2]*x(A)]),.05,2*n,I%2?e.trim:e.dark,{hz:o>.5?.2:.05,sides:4,spin:-g,up:n})}e.ball(l+w[0]*.12,h,d+w[2]*.12,.16,e.trim)},garden(e,t,o,a,i){let n=a<.55||t.r<1,s=n?e.foot:t.y,h=n?e.R*.86:t.r*.78,r=3+ie(o*5),l=n?re(t.r0+.35,h*.8):.3;n||e.up(t.x,s-.03,t.z,t.a,t.r*.98,.12,{c:8297035,r:.95,m:0,k:Fe.grass,u:1,g:0},{sides:t.s});let d=n?0:t.x,w=n?0:t.z;for(let g=0;g<r;g++){let c=t.a+.55+(g+e.r()*.5)*(ee-1.1)/r,m=K(fe(l,h),h,e.r()),u=d+x(c)*m,b=w+N(c)*m,I=K(.5,1.5,e.r())*(n?1.15:.8),A=I*K(.32,.55,i);n&&_t(u,b)>e.R*.98-A*.4||(e.up(u,s,b,0,.05,I,e.dark,{r1:.7}),i>.66?e.up(u,s+I*.5,b,0,A,I*1.4,e.leaf,{r1:0,e1:1.3,e2:.8}):(e.ball(u,s+I+A*.5,b,A,e.leaf),i>.3&&e.ball(u+A*.7,s+I+A*.15,b+A*.3,A*.66,e.leaf)))}n||(t.y+=.1)},lantern(e,t,o,a,i){let n=t.r*K(.4,.75,o),s=n*K(1,2.2,a)+.4,h=4+ie(i*5);e.up(t.x,t.y,t.z,t.a,n*1.2,.14,e.trim,{sides:t.s}),i>.5?e.ball(t.x,t.y+.14+s/2,t.z,n*.82,e.lamp,{h:s*.94}):e.up(t.x,t.y+.14,t.z,t.a,n*.8,s,e.lamp,{sides:h});for(let r=0;r<h;r++){let l=t.a+(r+.5)*ee/h;e.up(t.x+x(l)*n,t.y+.12,t.z+N(l)*n,l,.04+n*.02,s+.04,e.trim,{sides:4})}e.up(t.x,t.y+s+.14,t.z,t.a,n*1.28,n*K(.5,1.2,a),e.roof,{r1:.03,e2:1.4,sides:i>.5?0:h}),t.y+=s+.14+n*K(.5,1.2,a),e.ball(t.x,t.y+.05,t.z,.08,e.trim),t.r*=.2},spire(e,t,o,a,i){let n=fe(13,t.r*K(1.8,4.6,o)+1),s=ie(i*3.6);To(e,t,t.y-.04,t.r*.96,.1),e.up(t.x,t.y,t.z,t.a,t.r*.95,n,e.roof,{sides:a<.5?t.s:0,r1:.015,e2:K(.95,2.1,a),tw:a>.8?1.4:0});for(let h=0;h<s;h++){let r=.35+h*.17;e.ring(t.x,t.y+n*r,t.z,re(.08,t.r*.95*(1-r)**K(.95,2.1,a))+.03,.035,e.trim)}t.y+=n,e.ball(t.x,t.y+.02,t.z,.09+t.r*.03,e.trim),e.up(t.x,t.y,t.z,0,.025,.6,e.trim,{r1:.2}),t.y+=.6,t.r*=.15},lattice(e,t,o,a,i){let n=6+ie(o*6),s=K(2.4,5.6,i)*K(.8,1.2,e.slim),h=t.r*.94,r=K(.55,.95,a),l=.045+t.r*.012,d=K(.7,1.9,a);t.y0=t.y,e.up(t.x,t.y,t.z,0,t.r*.22,s,e.wall,{r1:.8});for(let w of[1,-1])for(let g=0;g<n;g++){let c=t.a+g*ee/n,m=c+w*d;e.bar([t.x+x(c)*h,t.y,t.z+N(c)*h],[t.x+x(m)*h*r,t.y+s,t.z+N(m)*h*r],l,w>0?e.trim:e.roof)}for(let w of[.02,.5,.98])e.ring(t.x,t.y+s*w,t.z,(w===.5?K(h,h*r,.5)*N(d/2):K(h,h*r,w))+l,l*1.2,e.trim);t.y+=s,t.r=h*r,e.up(t.x,t.y,t.z,t.a,t.r*1.06,.18,e.floor,{sides:t.s}),t.y+=.16},bowl(e,t,o,a,i){let n=K(1.15,1.7,o),s=t.r*K(.35,.8,a);e.up(t.x,t.y,t.z,t.a,t.r*.8,s,e.roof,{sides:i>.7?t.s:0,r1:n/.8,e1:.55,e2:1}),t.y+=s;let h=t.r*n;if(e.ring(t.x,t.y,t.z,h,.05+t.r*.02,e.trim),e.up(t.x,t.y-.1,t.z,0,h*.96,.08,i>.5?{c:3047066,r:.05,m:0,k:Fe.water,u:1,g:0}:{c:8297035,r:.95,m:0,k:Fe.grass,u:1,g:0}),i<=.5)for(let r=0;r<5;r++){let l=r*2.4,d=h*.7*e.r();e.ball(t.x+x(l)*d,t.y+.25,t.z+N(l)*d,.2+.25*e.r(),e.leaf)}t.r*=.5},steps(e,t,o,a,i){let n=3+ie(o*3.5),s=K(.8,.9,a),h=K(.5,1.15,i);t.y0=t.y;for(let r=0;r<n;r++)e.up(t.x,t.y,t.z,t.a,t.r,h,r%2?e.wall2:e.wall,{sides:t.s,r1:.97}),h>.8&&Ko(e,t,t.y,h,t.r,t.s),e.up(t.x,t.y+h-.05,t.z,t.a,t.r+.05,.08,e.trim,{sides:t.s}),t.y+=h,t.r*=s,i<.35&&(t.a+=.26)},beads(e,t,o,a,i){let n=3+ie(o*3.5),s=t.r*.86;t.y0=t.y;let h=t.y;for(let r=0;r<n;r++){let l=2*s*K(.7,1.05,i);if(e.ball(t.x,t.y+l/2,t.z,s,r%2?e.roof:e.wall,{h:l,ln:a>.6?10:0,la:.04}),s>.7)for(let d=0;d<5;d++){let w=t.a+d*ee/5;e.glass(t.x+x(w)*s*.985,t.y+l*.36,t.z+N(w)*s*.985,w,s*.34,l*.27)}t.y+=l*.93,e.ring(t.x,t.y,t.z,s*.42,.06,e.trim),s*=K(.68,.92,a)}e.up(t.x,h,t.z,0,.09,t.y-h+.2,e.trim),t.r=s},arms(e,t,o,a,i){let n=3+ie(o*4),s=t.r*K(.8,1.6,a)+.5,h=K(t.y0,t.y,.82),r=K(.3,.52,i)*fe(2.2,t.r);for(let l=0;l<n;l++){let d=t.a+(l+.5)*ee/n,w=[x(d),0,N(d)],g=.5+.5*(l*.618%1),c=[t.x+w[0]*t.r*.8,h,t.z+w[2]*t.r*.8],m=s*g;e.put(c,Oe([w[0],.25,w[2]],[0,1,0]),.09+t.r*.03,m*1.2,e.dark,{r1:.7,bend:.95,up:m});let u=c[0]+w[0]*m*.86,b=c[2]+w[2]*m*.86,I=h+m*.82;e.ball(u,I+r*.7,b,r,l%2?e.wall:e.wall2,{h:r*1.7}),e.up(u,I+r*1.2,b,0,r*.85,r*.9,e.roof,{r1:.03,e2:1.3}),e.glass(u+w[0]*r*.99,I+r*.45,b+w[2]*r*.99,d,r*.55,r*.6)}h+s*1.3+r*2>t.y&&(t.y=re(t.y,h+.4))},crystal(e,t,o,a,i){let n=5+ie(o*5),s=t.r*K(1.5,3,i),h={c:e.roof.c,r:.12,m:0,k:i>.5?Fe.jewel:Fe.ice,u:1,g:0};for(let r=0;r<n;r++){let l=t.a+r*2.399,d=r?K(.18,.75,a)*(.5+.5*e.r()):0,w=s*(r?K(.35,.8,e.r()):1),g=[x(l)*x(d),N(d),N(l)*x(d)],c=r?t.r*.4:0;e.put([t.x+x(l)*c,t.y-.1,t.z+N(l)*c],Oe(g,[N(l),0,-x(l)]),t.r*K(.16,.3,e.r())+.05,w,r%3===2?e.wall:h,{sides:6,r1:0,e1:5,e2:1,up:w*N(d),facet:1})}t.y+=s,t.r*=.2},wave(e,t,o,a,i){let n=K(1.5,3.4,a),s=4+ie(o*6),h=K(.07,.17,i);t.y0=t.y,e.up(t.x,t.y,t.z,t.a,t.r*.92,n,rn(e,t),{ln:s,la:h,tw:(i-.5)*1.6,r1:K(.8,1,a)}),Ko(e,t,t.y+n*.2,n*.5,t.r*.93*(1+h),0),t.y+=n,t.r*=K(.8,1,a),e.up(t.x,t.y-.05,t.z,t.a-(i-.5)*1.6,t.r*.98,.13,e.trim,{ln:s,la:h}),t.r*=.92,t.s=0},chains(e,t,o,a,i){let n=4+ie(o*5),s=t.y,h=e.R*.94,r=e.foot+K(1.1,2,a);if(!(s-r<1))for(let l=0;l<n;l++){let d=t.a+(l+.5)*ee/n,w=[x(d)*h,r,N(d)*h],g=[t.x+x(d)*t.r*.6,s-.1,t.z+N(d)*t.r*.6];e.up(w[0],e.foot,w[2],0,.05,r-e.foot,e.dark);let c=g;for(let m=1;m<=4;m++){let u=m/4,b=4*u*(1-u)*.16*(s-r),I=[K(g[0],w[0],u),K(g[1],w[1],u)-b,K(g[2],w[2],u)];e.bar(c,I,.018,e.dark),m<4&&e.ball(I[0],I[1]-.12,I[2],.1,i>.5||m%2?e.lamp:{...e.lamp,c:e.roof.c}),c=I}}},books(e,t,o,a,i){let n=4+ie(o*4),s=K(.55,1.1,a),h=t.s>=3&&t.s<7?t.s:4,r=K(.12,.6,i);t.y0=t.y;for(let l=0;l<n;l++)e.up(t.x,t.y,t.z,t.a,t.r*.84,s,l%2?e.wall:e.wall2,{sides:h}),s>.7&&l%2===0&&Ko(e,t,t.y,s,t.r*.84,h),e.up(t.x,t.y+s,t.z,t.a,t.r*.9,.12,l%2?e.trim:e.roof,{sides:h}),t.y+=s+.11,t.a+=r,t.r*=.965;t.s=h},gate(e,t,o,a,i){let n=t.r*K(.4,.58,a),s=K(1.4,2.6,o),h=t.r*.62,r=t.r-n,l=[N(t.a),0,-x(t.a)],d=Oe([0,1,0],l);t.y0=t.y;for(let w of[-1,1])e.put([t.x+l[0]*w*(n+r/2),t.y,t.z+l[2]*w*(n+r/2)],d,r/2,s+n,e.wall,{hz:h,sides:4});for(let w of[-1,0,1]){let g=[x(t.a)*h*.9*w,0,N(t.a)*h*.9*w];e.put([t.x-l[0]*n+g[0],t.y+s,t.z-l[2]*n+g[2]],d,.12+.05*i,Ie*n,e.trim,{bend:Ie,hz:w?.12:h*.8,sides:4,up:n})}e.put([t.x,t.y+s+n,t.z],d,t.r*1.02,.5,e.wall2,{hz:h*1.05,sides:4}),t.y+=s+n+.46,e.up(t.x,t.y,t.z,t.a,t.r*.9,.16,e.trim,{sides:t.s}),t.y+=.14,t.r*=.82},cage(e,t,o,a,i){let n=8+ie(o*7),s=t.r*K(1.2,2.1,a),h=t.r*.92,r=.035+t.r*.012;t.y0=t.y,e.up(t.x,t.y,t.z,0,h*.98,.35,e.wall);for(let w=0;w<4;w++){let g=w*2.4+o,c=h*.42*(w?1:0),m=K(.6,1.3,e.r());e.up(t.x+x(g)*c,t.y+.3,t.z+N(g)*c,0,.05,m,e.dark),e.ball(t.x+x(g)*c,t.y+.4+m,t.z+N(g)*c,.3+.12*t.r*e.r(),e.leaf)}let l=s*1.3,d=1.35;for(let w=0;w<n;w++){let g=w*ee/n,c=[x(g),0,N(g)];e.up(t.x+c[0]*h,t.y+.3,t.z+c[2]*h,g,r,s*.45,e.trim),e.put([t.x+c[0]*h,t.y+.3+s*.45,t.z+c[2]*h],Oe([0,1,0],[-c[0],0,-c[2]]),r,h*Ie/2*1,e.trim,{bend:Ie/2,up:h})}for(let w of[.02,.45])e.ring(t.x,t.y+.3+s*w,t.z,h,r*1.3,e.trim);t.y+=.3+s*.45+h,e.ball(t.x,t.y,t.z,.14+t.r*.05,e.trim),e.up(t.x,t.y,t.z,0,.04,.7,e.trim,{r1:.1}),t.y+=.6,t.r*=.25},pool(e,t,o,a,i){let n=a>.5&&t.r>1.2,s=n?t.r*.8:fe(e.R*.4,1.8)*K(.6,1,o),h=t.a+2.3+i*1.6,r=n?0:re(0,e.R-s-.35),l=n?t.x:x(h)*r,d=n?t.z:N(h)*r,w=n?t.y:e.foot;e.ring(l,w+.12,d,s,.13,e.wall,{h:.16,sides:4}),e.up(l,w,d,0,s*.96,.2,{c:3906226,r:.05,m:0,k:Fe.water,u:1,g:0}),e.up(l,w+.15,d,0,.07,.6+.5*o,e.wall,{r1:.6}),e.up(l,w+.7+.5*o,d,0,.12,.16,e.wall,{r1:3,e1:.6}),n&&(t.y+=.3)}};function dn(e,t,o){for(let a=0;a<o.length;a++){if(e.P.length>e.lim-26||t.r<.34||t.y>e.most){a&&kh(e,t),Ah(e,t);return}let[i,n,s,h]=o[a],r=tf[nt[i]];if(!r||nt[i]==="split"&&t.d>0)continue;let l=t.r;if(r(e,t,n/255,s/255,h/255,o.slice(a+1))===!0)return;t.r>l*1.2&&(t.r=l)}kh(e,t),Ah(e,t)}var Ah=(e,t)=>{(!e.tip||t.y>e.tip[1])&&(e.tip=[t.x,t.y,t.z])},of=(e,t,o)=>{let a=0;for(let i of e.P){if(i[20]||_t(i[0],i[2])>.3||i[1]>t-.02||i[1]+i[8]<t+.25||i[4]*i[4]+i[6]*i[6]>.01)continue;let n=(t-i[1])/i[8],s=i[16],h=i[3]*K(i[10],i[11],n)+i[14]*i[3]*x(Ie*n)*.6;if(s>=3){let r=ee/s,l=o-2*Xu(i[5],i[7]),d=l-Yt(l/r)*r;h/=N(d)}a=re(a,h)}return a},af=(e,t,o)=>{let a=e.foot;for(let i of e.P){let n=i[11]<.2,s=re(i[3],i[9]);if(i[20]||s*(n?.5:1)<.13||_t(i[0]-t,i[2]-o)>s+.3)continue;let h=1-2*(i[4]*i[4]+i[6]*i[6]);h>.7&&(a=re(a,i[1]+i[8]*h*(n?.82:1)))}return a},ph=new Set(["dome","spire","bowl","lantern","petals","crystal","sails","shell"].map(e=>nt.indexOf(e))),bh=new Set(["garden","pool","chapels","annex","chains","split","wheel"].map(e=>nt.indexOf(e)));function nf(e,t,o){let a=e.R,i=3+ie(e.b[0]*4.99),n=a*.76,s=fe(a*K(.13,.19,e.b[6]),n*x(Ie/i)*.62),h=o.filter(w=>!ph.has(w[0])&&!bh.has(w[0])),r=o.filter(w=>ph.has(w[0])),l=(w,g,c)=>[w[0],...[1,2,3].map(m=>{let u=$(e.rec.n*7+m,g*31+c,w[m])>>>0;return w[m]+u%151-75+256&255})];e.up(0,e.foot,0,0,t.r*1.16,.5,e.floor,{sides:e.sides>=6?e.sides:0,r1:.96}),t.y=t.y0=e.foot+.48,e.lim=290,dn(e,t,[...h,...o.filter(w=>bh.has(w[0])&&w[0]!==nt.indexOf("split")).slice(0,2),...r.slice(-1)]);for(let w=0;w<i;w++){let g=(w+.5)*ee/i,c={x:x(g)*n,y:e.foot,z:N(g)*n,a:g,r:s,s:e.sides,d:1,n:w,y0:e.foot,r0:s},m=2+(w+ie(e.b[1]*9))%2;e.lim=fe(e.max,e.P.length+26+ie((e.max-34-e.P.length)/(i-w))),e.rec.z=2,dn(e,c,[...Array.from({length:m},(u,b)=>l(h[(w*2+b)%h.length],w,b)),...r.length?[l(r[w%r.length],w,9)]:[]]),e.rec.z=1}e.lim=e.max;let d=K(.7,1.5,e.b[7]);e.ring(0,e.foot+d/2,0,n,.13,e.wall2,{h:d/2,sides:4,a:Ie/2+.9/n,w:ee-1.8/n}),e.ring(0,e.foot+d+.03,0,n,.19,e.trim,{h:.06,sides:4,a:Ie/2+.9/n,w:ee-1.8/n});for(let w of[-1,1]){let g=w*1,c=Bt(n*n-1);e.up(g,e.foot,c,0,.17,d+.7,e.wall,{sides:4}),e.ball(g,e.foot+d+.9,c,.2,e.lamp)}}var kh=(e,t)=>{if(t.r<.5)return;let o=t.r*.7;e.up(t.x,t.y,t.z,t.a,t.r*1.04,o,e.roof,{sides:t.s,r1:.04,e2:.9}),t.y+=o,e.ball(t.x,t.y+.04,t.z,.09,e.trim)};function Di(e,t,o=0,a=0,i=null){let n=new Bi(e,t),s=jt(e.g),h=bo[e.k][0],r=0;if(o>0){let O=5+ie(n.b[0]*3),Y=a+.9;for(let Z=0;Z<O;Z++){let z=(Z+.5)*ee/O;n.up(x(z)*t*.99,0,N(z)*t*.99,z,.11+t*.014,Y,n.b[1]>.5?n.trim:n.dark,{sides:n.b[1]>.6?4:0,r1:.85,B:.1})}let te=re(1,Yt(Y/5));for(let Z=1;Z<=te;Z++)n.ring(0,Y*Z/(te+.6),0,t*1,.055,n.trim);let L=re(1,Y/6),q=re(3,Yt(L*2.4));for(let Z=0;Z<q;Z++)n.ring(0,Y*Z/q,0,t*1.09,.34,n.floor,{a:.9+Z*ee*L/q,w:ee*L/q*1.01,h:.05,pitch:Y/q,sides:4});for(let Z=0;Z<q;Z++)n.ring(0,Y*Z/q+.45,0,t*1.09+.31,.025,n.trim,{a:.9+Z*ee*L/q,w:ee*L/q*1.01,pitch:Y/q});r=Y,n.up(0,r-.02,0,0,t*1.04,.24,n.floor,{r1:1.02}),r+=.22}n.floorAt=r,n.most=r+t*4.4+5;let l=.14+.16*n.b[6];o||n.up(0,-.02,0,0,t+1.5,.05,n.lawn,{r1:.97}),n.up(0,r,0,0,t*.985,l,n.floor,{sides:n.sides>=6?n.sides:0,r1:.985}),n.foot=r+l;let d={x:0,y:n.foot,z:0,a:0,r:t*K(.62,.78,n.b[5]),s:n.sides,d:0,n:0,y0:n.foot};d.r0=d.r;for(let O=0;O<2;O++)n.up(0,r,t*.985+.12+.16*(1-O),0,.62-O*.08,l*(.4+.35*O),n.floor,{hz:.16,sides:4});n.lim=Ih,e.z&&(d.r=d.r0=t*.45);let w=d.r*(e.z?1.02:1);e.z?nf(n,d,s):dn(n,d,s);{let O=n.sides>=3?w:w*.99,Y=O+.02,te=.34,L=Oe([0,1,0],[1,0,0]);n.put([0,n.foot,Y],L,te,1.02,n.dark,{hz:.06,sides:4}),n.put([-te*1.05,n.foot+1,Y],L,.07,Ie*te*1.05,n.trim,{bend:Ie,hz:.09,sides:4,up:te}),n.ball(.2,n.foot+.5,Y+.08,.035,n.trim),n.ball(0,n.foot+1.62,Y+.18,.1,n.lamp)}if(n.b[8]>.55)for(let O of[-1,1]){let Y=O*fe(t*.55,1.3),te=Bt(re(.1,t*t*.86-Y*Y));n.up(Y,n.foot,te,0,.035,1.35,n.dark),n.ball(Y,n.foot+1.45,te,.12,n.lamp)}if(n.b[9]>.7){let O=t*.62,Y=t*.5;n.up(O,n.foot,Y,0,.03,2.6,n.dark),n.put([O+.03,n.foot+2,Y],Oe([0,1,0],[0,0,1]),.02,.55,{...n.roof,k:Fe.fabric,r:.9,m:0},{hz:.42,sides:4})}let g=[],c=[];n.max=1e4,(e.q||[]).forEach((O,Y)=>{let te=c[Y]=uh(O.g,n),L=O.s/255,q=$(O.n,Y,e.n)>>>0,Z=(z,se,le,D,U)=>{g.push({j:Y,i0:n.P.length,n:te.length,p:[z,se,le],a:D,s:U});for(let P of fh(te,z,se,le,D,U))n.P.push(P);n.top=re(n.top,se+U)};if(te.length)if(O.r===0){let[z,,se]=n.tip||[0,0,0],le=K(.8,2.3,L)*Bt(t/4)*(e.z?1.5:1),D=af(n,z,se),U=re(D-.05,fe(n.top-.06,D+le*.22));U>D+.04&&n.up(z,D-.35,se,0,.05+.045*le,U-D+.38,n.trim,{r1:.8}),Z(z,U,se,q%7/7,le)}else if(O.r===1){let z=re(5,ie(t*(1.2+.7*(q%5)/4))),se=K(.42,.85,L);for(let le=0;le<z;le++){let D=(le+.5)*ee/z;hn(Math.atan2(x(D),N(D)))<.75/t||Z(x(D)*t*.9,n.foot-.01,N(D)*t*.9,D,se)}}else if(O.r===2){let z=fe(t*.42,.95+.4*L),se=fe(Bt(re(.1,t*t*.88-z*z)),w+.75),le=K(.8,1.5,L);for(let D of[-1,1])Z(z*D,n.foot-.01,se,0,le)}else if(O.r===3){let z=.95+q%9/9,se=t*.8,le=K(1.1,2.4,L)*fe(1.2,t/4);n.up(x(z)*se,n.foot-.02,N(z)*se,z,.3+.1*le,.34,n.floor,{sides:4,r1:.88}),Z(x(z)*se,n.foot+.31,N(z)*se,z,le)}else{let z=4+q%5,se=K(.34,.62,L),le=n.foot+1.75;for(let D=0;D<z;D++){let U=(D+.5)*ee/z,P=of(n,le,U)+.02;P<.4||(n.bar([x(U)*(P-.35),le-.03,N(U)*(P-.35)],[x(U)*(P+.24),le-.03,N(U)*(P+.24)],.05,n.trim),Z(x(U)*(P+.14),le,N(U)*(P+.14),U,se))}}});let m=n.top,u=n.P.length;if(!i)return n.out();let{T:b,crew:I}=i,A=n.P,p=O=>!(re(O[3],O[9])*2<1.5&&O[8]<3.6),f=new Int16Array(u).fill(-1);g.forEach((O,Y)=>f.fill(Y,O.i0,O.i0+O.n));let v=A.map((O,Y)=>f[Y]>=0?g[f[Y]].i0===Y?1.5:0:p(O)?.9+1.1*Bt(re(O[3],O[9])*fe(O[8],14)*.4):.42+.25*fe(2,O[8])),y=v.reduce((O,Y)=>O+Y,0),k=fe(.12,(55+7*I)/b),C=re(1,I-2),E=new Array(C).fill(0),F=new Int8Array(u).fill(-1),B=0;A.forEach((O,Y)=>{B+=v[Y];let te=k+(.965-k)*B/y;O[29]=te;let L=f[Y]>=0?g[f[Y]]:null;if(L&&(O[28]=O[29],O[27]+=128,L.i0!==Y))return;if(!L&&p(O)){O[28]=re(0,te-re((.965-k)*v[Y]/y,k*.6));return}let q=0;for(let z=1;z<C;z++)E[z]<E[q]&&(q=z);let Z=re(0,te-k,fe(E[q],te-k*.5));L?(L.t0=Z,L.t1=te):O[28]=Z,F[Y]=q,E[q]=te+k*.14});let S=O=>{let Y=2;for(let te=0;te<u;te++){let L=A[te];L[1]>O-.2?Y=fe(Y,L[28]):L[1]+L[8]>O&&p(L)&&(Y=fe(Y,L[28]+(L[29]-L[28])*(O-L[1])/L[8]))}return Y},Q=t*1.02+.46,J=1.75,j=re(6,Yt(Q*2.1)),ge={c:12159574,r:.85,m:0,k:Fe.plank+64,u:1,g:0},de={c:10252610,r:.8,m:0,k:Fe.wood+64,u:1,g:0},Te={c:14206880,r:.9,m:0,k:Fe.rope+64,u:1,g:0},W=[],we=n.floorAt;n.scaf=[];for(let O=1;O<9;O++){let Y=we+J*O,te=re(.01,S(Y)-.012);if(Y>m+.4||te>.94)break;let L=.985-.006*O,q=z=>{for(let se=z;se<A.length;se++){let le=A[se];le[28]=te,le[29]=fe(L-.01,te+.018),le[31]=L}},Z=A.length;for(let z=0;z<j;z++){let se=(z+.5)*ee/j,le=x(se),D=N(se);if(n.up(le*(Q+.24),Y-J,D*(Q+.24),0,.04,J+(z%3?.55:.85),de),z%2===O%2){let U=se+ee/j;n.bar([le*(Q+.24),Y-J,D*(Q+.24)],[x(U)*(Q+.24),Y,N(U)*(Q+.24)],.026,de)}}n.ring(0,Y,0,Q,.3,ge,{h:.035,sides:4}),n.ring(0,Y+.5,0,Q+.24,.022,Te);{let z=.9+O*2.1,se=z+.5;for(let le of[-.09,.09])n.bar([x(z+le/Q)*(Q-.22),Y-J+.03,N(z+le/Q)*(Q-.22)],[x(se+le/Q)*(Q-.22),Y+.3,N(se+le/Q)*(Q-.22)],.022,de)}q(Z),W.push([Y+.04,te+.018,L])}let me=n.out();return me.top=m,me.n0=u,me.decks=W,me.Rs=Q,me.who=F,me.hands=C,me.groups=g,me.shapes=c,me.of=f,me}var sf=["none","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"],lt=e=>sf[e]||String(Math.round(e)).replace(/\B(?=(\d{3})+$)/g,","),Eo=(e,t,o)=>lt(e)+" "+(e===1?t:o||t+"s"),Co=e=>(/^[aeiou]/i.test(e)?"an ":"a ")+e,wn=e=>e.length<2?e.join(""):e.slice(0,-1).join(", ")+" and "+e[e.length-1],At=e=>e<.12?"a few weeks":e<.9?Eo(Math.max(2,Math.round(e*12)),"month"):e<1.5?"a year":Eo(Math.round(e),"year"),Bo=e=>["","first","second","third","fourth","fifth","sixth","seventh","eighth","ninth","tenth","eleventh","twelfth"][e]||e+(e%100>10&&e%100<14?"th":["th","st","nd","rd"][e%10]||"th"),Aa=e=>{let t=co[e.p[0]+","+e.p[1]];return t?t[e.say||0]:Ta[He[e.p[0]]][e.say||0]},Do=e=>Co(e.thing)+" that "+Aa(e),gn=e=>e.charAt(0).toUpperCase()+e.slice(1),Ve=e=>{let t=String(e||"").split(" ");return t.length>1&&/^(mr|mrs|miss|dr|the|little|old|aunt|uncle|captain|sir|lady|master|brother|sister|father|mother|saint|your|third)$/i.test(t[0])?t.join(" "):t[0]},Qi=e=>/^(those|the friends|the (un)?observed)/i.test(e)||!/^the (house|society) of/i.test(e)&&/[^s]s$/.test(e.replace(/ of .*$/,"")),Si=e=>{let t=7;for(let o=0;o<e.length;o++)t=Math.imul(t^e.charCodeAt(o),16777619);return t},rf=new Set(["a","b","c","at","few","few2","some","some2","lots","odd","guests","pct","day","month","season","from","other","nameA","nameB","nameC","age","left","has","is","fn","idea","q","work","kind","size"]);function M(e){let t=[],o=[],a=0;for(let i of e.split(`
`)){let n=i.trim();if(!n||n.startsWith("//"))continue;if(n[0]==="["&&n.endsWith("]")){o=n.slice(1,-1).split(/\s+/).filter(Boolean);let m=o.find(u=>u[0]==="=");a=m?+m.slice(1):0,o=o.filter(u=>u[0]!=="=");continue}let s=n.indexOf(" | "),h=o,r=n,l=a;if(s>0&&/^[\w!=. ]+$/.test(n.slice(0,s))){let m=n.slice(0,s).split(/\s+/),u=m.find(b=>b[0]==="=");u&&(l=+u.slice(1)),h=[...o,...m.filter(b=>b[0]!=="=")],r=n.slice(s+3)}let d=r.split(/\{([^}]+)\}/),w=[];for(let m=1;m<d.length;m+=2){let[u,b]=d[m].split(":"),I=u.charAt(0).toLowerCase()+u.slice(1),[A,p]=(b||"").split("/"),f=d.slice(0,m).join("x");w.push({k:I,up:I!==u||/(^|[.!?]"? |^")"?$/.test(f),one:A,more:p||A&&A+"s"})}let g=h.map(m=>m[0]==="!"?[m.slice(1),!1]:[m,!0]),c=new Set([...g.filter(m=>m[1]).map(m=>m[0]),...w.filter(m=>!rf.has(m.k)).map(m=>m.k)]);t.push({c:g,s:d.filter((m,u)=>u%2===0),slots:w,w:l||[1,3,5,7][Math.min(3,c.size)],id:Si(r),own:c,text:r})}return t}var hf=(e,t)=>{for(let[o,a]of t.c)if(!!e.get(o)!==a)return!1;for(let o of t.slots){let a=e.get(o.k);if(a===null||a===!0||a===!1)return!1}return!0},lf=(e,t)=>{let o=t.s[0];for(let a=0;a<t.slots.length;a++){let i=t.slots[a],n=e.get(i.k),s=typeof n=="number"?lt(n):n;i.one&&(s+=" "+(n===1?i.one:i.more)),o+=(i.up?gn(s):s)+t.s[a+1]}return o},df=Array.from({length:256},(e,t)=>Gt((t+1)/256)+1e-9);function Le(e,t,o=0,a=null){let i=null,n=-1e9;for(let s of t){let h=$(e.key,s.id,o)>>>0;if(df[h>>>24]<=n*s.w)continue;let r=Gt((h+1)/4294967297)/s.w;if(!(r<=n)){if(a){let l=!1;for(let d of s.own)a.has(d)&&(l=!0);if(l)continue}hf(e,s)&&(n=r,i=s)}}return i&&{t:lf(e,i),l:i}}var{floor:je,round:tt,abs:pa,min:Ho,max:lo}=Math,Ni=e=>tt(e*10)/10,un=class{constructor(t,o,a,i,n){this.L=t,this.u=o,this.b=a,this.pa=i,this.ma=n,this.d=1e9,this.ship=!1}get n(){return this.L.who(this.u)}},Th=new WeakMap,fn=(e,t,o)=>{let a=e.get(t);a?(a.push(o),a[a.length-2].u>o.u&&a.sort((i,n)=>i.u-n.u)):e.set(t,[o])},Mh=(e,t)=>(t.pa>=0&&fn(e.kids,t.pa,t),t.ma>=0&&fn(e.kids,t.ma,t),t),Eh=(e,t,o)=>o.pa>=0||o.ma>=0?(e.kids.get(o.pa>=0?o.pa:o.ma)||[]).find(a=>a.u===t):null,Fh=(e,t,o)=>{(t.pa[o]>=0||t.ma[o]>=0)&&Mh(e,new un(t,t.uid[o],Ni(t.born[o]),t.pa[o],t.ma[o]))},Lh=(e,t,o,a,i)=>{i||(i=Mh(e,new un(t,o,a.b,a.pa,a.ma))),i.d=a.d,i.ship=a.ship!==void 0,a.slot<3600&&!i.ship&&fn(e.slot,a.slot,i),a.kin?.length&&fn(e.lost,a.kin[0],i),e.dead.add(o)};function Yo(e,t=0){let o=Th.get(e.at);if(o&&e.k>=o.k&&(o.k+2>=t*3600&&e.k-o.k<3600||wf(e,o)))return o;o={k:e.k,dead:new Set,kids:new Map,slot:new Map,lost:new Map};for(let a=0;a<e.cap;a++)e.uid[a]>=0&&Fh(o,e,a);for(let[a,i]of e.gone)Lh(o,e,a,i);return Th.set(e.at,o),o}function wf(e,t){let o=e.log,a=o.length;for(;a>0&&o[a-1].y*3600>t.k-8;)a--;for(;a<o.length;a++){let i=o[a],n=i.p?.[0];if(i.t==="born"){let s=e.at.get(n);s!==void 0&&!Eh(t,n,{pa:e.pa[s],ma:e.ma[s]})&&Fh(t,e,s)}else if(i.t==="died"){let s=e.gone.get(n);s&&!t.dead.has(n)&&Lh(t,e,n,s,Eh(t,n,s))}}return t.k=e.k,t.dead.size===e.gone.size}var $t=(e,t,o)=>{if(e.at.has(t))return!0;let a=e.gone.get(t);return a&&a.ship===void 0?a.d>o+.06?!0:a.d<o-.06?!1:null:null},Je=e=>{let t=e-je(e);return t>.06&&t<.94?je(e):null},Fi=e=>je(e/60)+":"+String(e%60).padStart(2,"0"),gf=e=>{let t=je(e/60),o=e%60;return t?Eo(t,"minute")+(o?" and "+Eo(o,"second"):""):Eo(o,"second")};function cf(e,t,o){if(t===void 0||t<0||t>23)return null;let a=tt(o*3600)-12*t-5,i=je(a/300),n=a-i*300;if(i<0||n<4||n>295)return null;if(t>=12){let l=e.ward[t];if(!l?.open||!(o-l.since>.5))return null}let s=new wt(e.seed),h=0,r="fair";for(let l=lo(0,i-5);l<=i;l++){let d=.5+.5*ot(6.283185307179586*(l%12+.5)/12);h*=.5,s.key(77,t,l),s.r()<.16+.2*d?(h=s.range(.3,1)*(t<12?.8:1),r=d>.75?"snow":s.pick(["rain","rain","fog","wind","storm"])):h<.15&&(r="fair")}return{sky:r,bad:h,m:i}}var Ch=["January","February","March","April","May","June","July","August","September","October","November","December"],uf=[31,28,31,30,31,30,31,31,30,31,30,31],ff=["Friday","Saturday","Sunday","Monday","Tuesday","Wednesday","Thursday"],mf=/\b(best man|daughter|son|wife|husband|mother|father|grandmother|grandfather|sister|brother|widow|widower|bride|groom|boy|girl|lady|gentleman)\b/i,Li=class{constructor(t,o){let{L:a,e:i}=t;this.u=i.p?.[o],this.n=i.n?.[o]||"",this.y=i.y;let n=this.u===void 0?void 0:a.at.get(this.u),s=this.u===void 0?void 0:a.gone.get(this.u);this.i=n,this.g=s;let h=n!==void 0?a.born[n]:s?s.b:NaN;this.b=Ni(h),this.age=h===h?Je(i.y-this.b):null,this.age!==null&&this.age<0&&(this.age=null),this.first=this.u!==void 0&&this.u<3600,this.wake=this.first&&h===h?Je(-this.b):null,this.mem=n!==void 0?a.mem[n]:s?.mem||null,this.pa=n!==void 0?a.pa[n]:s?s.pa:null,this.ma=n!==void 0?a.ma[n]:s?s.ma:null;let r=n!==void 0?a.trade[n]:s?.trade;this.trade=r&&i.y>=1.1&&this.age!==null&&this.age>=17&&!mf.test(r)?r:null;let l=this.mem?.[0];this.home=this.first?mo(this.u):l&&l[1]==="born"?l[3]:null}last(t,o){if(!this.mem)return null;let a=null;for(let i of this.mem)i[1]===t&&i[0]<this.y-.015&&(!o||o(i))&&(a=i);return a}},Bh=(e,t)=>{if(t.i===void 0||!t.mem)return null;let o=e.L,a=o.faith[t.i],i=t.mem.filter(h=>/^(joined|founded|left)$/.test(h[1])&&typeof h[3]=="string"),n=o.faiths;if(a>=0&&i.some(h=>h[0]>e.e.y+.015)||a<0)return null;let s=i[i.length-1];return s?s[1]!=="left"&&s[3]===n[a].name?n[a]:null:t.mem.length<9&&!t.first&&n[a].y<t.b?n[a]:null},Dh=(e,t,o)=>(Yo(e.L,e.e.y).kids.get(t.u)||[]).filter(a=>a.b<o-.06),cn=(e,t)=>t.pa===null||t.ma===null||t.pa<0||t.ma<0?null:[t.pa,t.ma],Mi=(e,t,o,a)=>e.L.quarrels.find(i=>(i.a===t&&i.b===o||i.a===o&&i.b===t)&&(a?i.y<=e.e.y+.05&&(!i.end||i.end>e.e.y+.05):i.end&&i.end<=e.e.y&&e.e.y-i.end<3))||null,yf={bread:"bread",idea:"an invention",faith:"a prayer",noise:"a noise",word:"a word",line:"a line on the ground",nothing:"nothing"},Ri={shrine:"shrine",temple:"temple",memorial:"memorial",hand:"hand",tower:"tower",school:"school",stage:"stage",market:"market",gate:"gate",bridge:"bridge",stair:"stair",garden:"garden",machine:"machine",mill:"mill",port:"port",beacon:"beacon",mind:"reckoning house"},Ui=["","a small","a modest","a proper","an enormous","an unreasonable"],Qo=class{constructor(t,o,a="a"){this.L=t,this.e=o,this.roles=a,this.key=$(tt(o.y*1e3),o.p?o.p[0]:o.d??-1,Si(o.t)),this.c=new Map,this.w={}}who(t){return this.w[t]||(this.w[t]=new Li(this,this.roles.indexOf(t)))}get(t){let o=this.c.get(t);if(o===void 0){let a=xi[t];if(!a)throw new Error("no such fact: "+t);o=a(this),(o===void 0||o===""||o!==o)&&(o=null),this.c.set(t,o)}return o}roll(t,o=0){return($(this.key,977,o)>>>0)%t}yes(t,o=0){return($(this.key,311,o)>>>0)/4294967296<t}},xi={few:e=>3+e.roll(7,1),few2:e=>3+e.roll(7,2),some:e=>13+e.roll(36,3),some2:e=>13+e.roll(36,4),lots:e=>60+e.roll(240,5),odd:e=>7+2*e.roll(9,6),guests:e=>17+e.roll(73,7),pct:e=>51+e.roll(43,8),_cal:e=>{let t=e.e.y*12%12,o=je(t),a=t-o;return a<.01||a>.99?null:[o,1+je(a*uf[o])]},month:e=>{let t=e.get("_cal");return t&&Ch[t[0]]},date:e=>{let t=e.get("_cal");return t&&"the "+t[1]+(t[1]>10&&t[1]<14?"th":["th","st","nd","rd"][t[1]%10]||"th")+" of "+Ch[t[0]]},leapday:e=>e.get("date")==="the 28th of February",day:e=>ff[je(e.e.y*365)%7],winter:e=>{let t=e.get("_cal");return t&&(t[0]<2||t[0]>9)},spring:e=>{let t=e.get("_cal");return t&&t[0]>1&&t[0]<5},summer:e=>{let t=e.get("_cal");return t&&t[0]>4&&t[0]<8},autumn:e=>{let t=e.get("_cal");return t&&t[0]>7&&t[0]<10},season:e=>e.get("winter")?"winter":e.get("spring")?"spring":e.get("summer")?"summer":e.get("autumn")?"autumn":null,newyear:e=>e.e.y>.9&&e.e.y%1<.04,lastday:e=>e.e.y%1>.985,early:e=>e.e.y<.9,weeks:e=>e.e.y<.9&&e.e.y>.06?je(e.e.y*52):null,year:e=>je(e.e.y),young:e=>e.e.y<3,_sky:e=>cf(e.L,e.e.d,e.e.y),snow:e=>e.get("_sky")?.sky==="snow",rain:e=>e.get("_sky")?.sky==="rain",fog:e=>e.get("_sky")?.sky==="fog",wind:e=>e.get("_sky")?.sky==="wind",storm:e=>e.get("_sky")?.sky==="storm",fair:e=>e.get("_sky")?.sky==="fair",bad:e=>(e.get("_sky")?.bad??0)>.55&&!e.get("fair"),at:e=>e.e.d!==void 0&&e.e.d>=0?e.L.wardName(e.e.d):"the city",from:e=>e.e.from!==void 0&&e.e.from>=0&&e.e.from<24?e.L.wardName(e.e.from):null,other:e=>e.e.e!==void 0?e.L.wardName(e.e.e):null,out:e=>e.e.d>=12,inside:e=>e.e.d>=0&&e.e.d<12,everywhere:e=>!(e.e.d>=0),strike:e=>e.e.d===0,smallhours:e=>e.e.d===1,lume:e=>e.e.d===2,thedate:e=>e.e.d===3,harbour:e=>e.e.d===4,flower:e=>e.e.d===5,balance:e=>e.e.d===6,crumb:e=>e.e.d===7,works:e=>e.e.d===8,curtain:e=>e.e.d===9,fast:e=>e.e.d===10,eleventh:e=>e.e.d===11,wardage:e=>e.e.d>=12&&e.L.ward[e.e.d].since!==void 0&&Je(e.e.y-e.L.ward[e.e.d].since)||null,wardnew:e=>e.e.d>=12&&e.e.y-e.L.ward[e.e.d].since<1,wardby:e=>e.e.d>=12?e.L.ward[e.e.d].by:null,numeral:e=>e.e.d>=0?["twelve","one","two","three","four","five","six","seven","eight","nine","ten","eleven"][e.e.d%12]:null,ruler:e=>{let t=e.L.ward[e.e.d];return t&&(!t.rule||t.rule.y<=e.e.y-.06)?fo[t.rule?t.rule.r:0][0]:null},first2:e=>e.who("a").first&&e.who("b").first,first0:e=>e.who("a").u>=3600&&e.who("b").u>=3600,first1:e=>!e.get("first2")&&!e.get("first0"),was:e=>e.get("first1")?e.get(e.who("a").first?"a":"b"):null,wasnt:e=>e.get("first1")?e.get(e.who("a").first?"b":"a"):null,_gap:e=>{let t=pa(e.who("a").b-e.who("b").b);return t===t?t:null},gap:e=>{let t=e.get("_gap");return t!==null&&tt(t)>=1&&pa(t-tt(t))<.35?tt(t):null},level:e=>e.get("_gap")!==null&&e.get("_gap")<.15,wide:e=>(e.get("gap")||0)>=7,gapbig:e=>(e.get("gap")||0)>=4,elder:e=>e.get("gap")?e.get(e.who("a").b<e.who("b").b?"a":"b"):null,junior:e=>e.get("gap")?e.get(e.who("a").b<e.who("b").b?"b":"a"):null,both:e=>{let t=e.get("ageA"),o=e.get("ageB");return t!==null&&o!==null?t+o:null},sameage:e=>e.get("ageA")!==null&&e.get("ageA")===e.get("ageB"),min40:e=>Ho(e.get("ageA")??0,e.get("ageB")??0)>=40,min55:e=>Ho(e.get("ageA")??0,e.get("ageB")??0)>=55,min70:e=>Ho(e.get("ageA")??0,e.get("ageB")??0)>=70,max21:e=>lo(e.get("ageA")??99,e.get("ageB")??99)<=21,min30:e=>Ho(e.get("ageA")??0,e.get("ageB")??0)>=30,_sec:e=>{if(!e.get("first2"))return null;let t=pa(e.who("a").u-e.who("b").u);return Ho(t,3600-t)},apart:e=>{let t=e.get("_sec");return t?gf(t):null},nextdoor:e=>{let t=e.get("_sec");return t!==null&&t>0&&t<=4},sameminute:e=>e.get("first2")&&!e.get("nextdoor")&&je(e.who("a").u/60)===je(e.who("b").u/60),opposite:e=>(e.get("_sec")||0)>1700,minutes:e=>e.get("_sec")>=120?je(e.get("_sec")/60):null,_home:e=>{let t=e.who("a").home,o=e.who("b").home;return t!==null&&t===o?t:null},home:e=>e.get("_home")!==null?e.L.wardName(e.get("_home")):null,homehere:e=>e.get("_home")!==null&&e.get("_home")===e.e.d,playmates:e=>{let t=e.get("_gap");if(e.get("_home")===null||t===null||t>4)return!1;if(e.get("first0"))return!0;let o=e.who("a").wake,a=e.who("b").wake;return e.get("first2")&&o!==null&&a!==null&&lo(o,a)<14},wakekids:e=>e.get("playmates")&&e.get("first2"),homes2:e=>e.who("a").home!==null&&e.who("b").home!==null&&e.who("a").home!==e.who("b").home,tradeA:e=>e.who("a").trade,tradeB:e=>e.who("b").trade,trades2:e=>e.get("tradeA")!==null&&e.get("tradeB")!==null&&e.get("tradeA")!==e.get("tradeB"),sametrade:e=>e.get("tradeA")!==null&&e.get("tradeA")===e.get("tradeB"),kidtrade:e=>e.get("tradeA")&&e.get("ageA")>20&&/pupil|hopscotch|hider|marble|class$|nuisance|holder of a den|flyer of kites|clockwise champion/.test(e.get("tradeA"))?e.get("tradeA"):null,_wid:e=>{for(let[t,o]of[["a","b"],["b","a"]]){let a=e.who(t),i=a.last("lost",n=>Array.isArray(n[3])&&n[3][1]==="mate");if(i)return[t,o,Ve(i[3][0]),Je(e.e.y-i[0])]}return null},widow:e=>e.get("_wid")&&e.get(e.get("_wid")[0]),newmate:e=>e.get("_wid")&&e.get(e.get("_wid")[1]),late:e=>e.get("_wid")&&e.get("_wid")[2],lateyears:e=>e.get("_wid")&&e.get("_wid")[3]||null,again:e=>!!e.who("a").last("part",t=>t[3]===e.who("b").n)||!!e.who("b").last("part",t=>t[3]===e.who("a").n),before:e=>{if(e.get("_wid"))return null;for(let t of"ab")if(e.who(t).last("part"))return e.get(t);return null},_step:e=>{for(let[t,o]of[["a","b"],["b","a"]]){let a=e.who(t),i=e.who(o).u,n=Dh(e,a,e.e.y).filter(h=>h.pa!==i&&h.ma!==i&&h.d>e.e.y+.06),s=null;for(let h of n){let r=Je(e.e.y-h.b);r!==null&&r>=3&&r<13&&(!s||r<s[1])&&(s=[Ve(h.n),r,e.get(t),e.get(o)])}if(s)return s}return null},step:e=>e.get("_step")?.[0],stepage:e=>e.get("_step")?.[1],stepof:e=>e.get("_step")?.[2],stepto:e=>e.get("_step")?.[3],grown:e=>{let t=0,o=new Set;for(let a of"ab")for(let i of Dh(e,e.who(a),e.e.y))!o.has(i.u)&&i.d>e.e.y+.06&&e.e.y-i.b>19&&(o.add(i.u),t++);return t||null},_par:e=>{let t=cn(e,e.who("a")),o=cn(e,e.who("b"));if(!t||!o)return null;let a=[...new Set([...t,...o])].map(i=>$t(e.L,i,e.e.y));return a.includes(null)?null:a.filter(Boolean).length},parents:e=>e.get("_par")>0?e.get("_par"):null,parents4:e=>e.get("_par")===4,parents0:e=>e.get("_par")===0,parents1:e=>e.get("_par")===1,_fa:e=>Bh(e,e.who("a")),_fb:e=>Bh(e,e.who("b")),onefaith:e=>e.get("_fa")&&e.get("_fa")===e.get("_fb")?e.get("_fa").name:null,frite:e=>e.get("onefaith")?e.get("_fa").rite:null,fwhen:e=>e.get("onefaith")?e.get("_fa").when:null,fcreed:e=>e.get("onefaith")?e.get("_fa").creed:null,ftaboo:e=>e.get("onefaith")?e.get("_fa").taboo:null,faithA:e=>e.get("_fa")&&e.get("_fb")&&e.get("_fa")!==e.get("_fb")?e.get("_fa").name:null,faithB:e=>e.get("faithA")?e.get("_fb").name:null,riteA:e=>e.get("faithA")?e.get("_fa").rite:null,whenA:e=>e.get("faithA")?e.get("_fa").when:null,riteB:e=>e.get("faithA")?e.get("_fb").rite:null,whenB:e=>e.get("faithA")?e.get("_fb").when:null,nopair:e=>/two of anything/.test(e.get("ftaboo")||""),noround:e=>/round/.test(e.get("ftaboo")||""),nocount:e=>/count aloud/.test(e.get("ftaboo")||""),nobye:e=>/goodbye/.test(e.get("ftaboo")||""),nodoor:e=>/close a door/.test(e.get("ftaboo")||""),noalone:e=>/eat alone/.test(e.get("ftaboo")||""),noblue:e=>/blue/.test(e.get("ftaboo")||""),noshoe:e=>/unlaced/.test(e.get("ftaboo")||""),notomorrow:e=>/tomorrow/.test(e.get("ftaboo")||""),nowhistle:e=>/whistle/.test(e.get("ftaboo")||""),cross:e=>e.e.from!==void 0,quarrel:e=>e.e.from!==void 0&&!!Mi(e,e.e.d,e.e.from,!0),over:e=>e.get("quarrel")?yf[Mi(e,e.e.d,e.e.from,!0).why]:null,madeup:e=>e.e.from!==void 0&&!e.get("quarrel")&&!!Mi(e,e.e.d,e.e.from,!1),rim:e=>e.e.from!==void 0&&e.e.d>=12!=e.e.from>=12,insider:e=>e.get("rim")?e.get(e.e.d>=12?"b":"a"):null,outsider:e=>e.get("rim")?e.get(e.e.d>=12?"a":"b"):null,far:e=>e.e.from!==void 0&&e.e.d%12!==e.e.from%12&&pa(e.e.d%12-e.e.from%12)===6,near:e=>e.e.from!==void 0&&!e.get("rim")&&[1,11].includes(pa(e.e.d%12-e.e.from%12)),_master:e=>{for(let t of e.roles){let o=e.who(t).last("master");if(o)return[e.get(t),kt[o[3]]]}return null},expert:e=>e.get("_master")?.[0],cook:e=>e.get("_master")?.[1]==="eat",dancer:e=>e.get("_master")?.[1]==="dance",listener:e=>e.get("_master")?.[1]==="talk",complainer:e=>e.get("_master")?.[1]==="protest",sleeper:e=>e.get("_master")?.[1]==="rest",walker:e=>e.get("_master")?.[1]==="wander",maker:e=>{for(let t of e.roles){let o=e.who(t).last("made");if(o&&e.L.idea(o[3]))return e.get(t)}return null},made:e=>{for(let t of e.roles){let o=e.who(t).last("made"),a=o&&e.L.idea(o[3]);if(a)return a.name}return null},madething:e=>{for(let t of e.roles){let o=e.who(t).last("made"),a=o&&e.L.idea(o[3]);if(a)return Do(a)}return null},seer:e=>{for(let t of e.roles)if(e.who(t).last("lifted"))return e.get(t);return null},_sibs:e=>{let t=new Map,o=e.who("a"),a=e.who("b"),i=Yo(e.L,e.e.y).kids;for(let n of[o,a]){let s=i.get(n.u)||[],h=n.i!==void 0?e.L.kids[n.i]:n.g?n.g.kids:-1;if(s.length!==h)return null;for(let r of s)if(r.u!==e.who("c").u&&r.b<e.e.y-.06)t.set(r.u,r);else if(r.u!==e.who("c").u&&r.b<e.e.y+.06)return null}return[...t.values()]},firstborn:e=>e.get("_sibs")?.length===0,_full:e=>{let t=e.get("_sibs"),o=e.who("a").u,a=e.who("b").u;return t&&t.every(i=>(i.pa===o||i.ma===o)&&(i.pa===a||i.ma===a))?t.length+1:null},second:e=>e.get("_full")===2,third:e=>e.get("_full")===3,fourth:e=>e.get("_full")===4,fifth:e=>e.get("_full")>4,nth:e=>e.get("_full")>1?Bo(e.get("_full")):null,nkids:e=>e.get("_full")>1?e.get("_full"):null,_up:e=>(e.get("_sibs")||[]).filter(t=>t.d>e.e.y+.06).map(t=>[Ve(t.n),Je(e.e.y-t.b),t]).sort((t,o)=>o[2].b-t[2].b),_sib:e=>{let t=e.get("_up")?.[0];return t&&t[1]!==null&&t[1]>=2&&t[1]<12?t:null},sib:e=>e.get("_sib")?.[0],sibage:e=>e.get("_sib")?.[1],sibsmall:e=>e.get("sibage")!==null&&e.get("sibage")<6,sibs:e=>{let t=e.get("_up")?.length||0;return t>1?t:null},allhere:e=>!!e.get("_sibs")&&e.get("_up").length===e.get("_sibs").length,_big:e=>{let t=e.get("_up")||[],o=t[t.length-1];return o&&o[1]!==null&&o[1]>16?o:null},bigsib:e=>e.get("_big")?.[0],bigage:e=>e.get("_big")?.[1],pause:e=>{let t=e.get("_up")?.[0];return t&&t[1]!==null&&t[1]>8?t[1]:null},_wed:e=>{let t=null;for(let[o,a]of[["a","b"],["b","a"]]){let i=e.who(o).last("wed",n=>n[3]===e.who(a).n);i&&(t=i[0])}return t===null?null:e.e.y-t},wedyears:e=>e.get("_wed")!==null&&Je(e.get("_wed"))||null,wedlong:e=>(e.get("_wed")||0)>7,wedmonths:e=>{let t=e.get("_wed");return t!==null&&t>.2&&t<.7?je(t*12):null},after:e=>e.e.after,after1:e=>e.e.after&&Ve(e.e.after),_aft:e=>{if(!e.e.after)return null;for(let t of"ab")for(let o of[e.who(t).pa,e.who(t).ma]){let a=o>=0&&e.L.gone.get(o);if(a&&a.n===e.e.after)return[e.get(t),Je(e.e.y-a.d)]}return null},afterof:e=>e.get("_aft")?.[0],afteryears:e=>e.get("_aft")?.[1]||null,_slot:e=>{if(!(e.e.d<12))return null;let t=e.who("c"),o=t.i!==void 0?t.i:t.g?t.g.slot:null;return o!==null&&o<3600?o:null},second_:e=>e.get("_slot")!==null?Fi(e.get("_slot")):null,_prev:e=>{let t=e.get("_slot");if(t===null)return null;let o=null;for(let a of Yo(e.L,e.e.y).slot.get(t)||[])a.d<=e.e.y+.01&&(!o||a.d>o.d)&&(o=a);return o},prev:e=>e.get("_prev")?.n,prevyears:e=>e.get("_prev")&&Je(e.e.y-e.get("_prev").d)||null,prevnew:e=>!!e.get("_prev")&&e.e.y-e.get("_prev").d<.8,gave:e=>{let t=e.get("_slot");if(t===null||e.get("_prev"))return null;let o=e.L.at.get(t);return o!==void 0&&o>=3600?e.L.name(o):null},_same:e=>{let t=e.who("c"),o=t.i!==void 0?e.L.given[t.i]:t.g?.g;if(!o)return null;let a=0,i=e.L,n=e.e.y;for(let s=0;s<i.cap;s++)i.uid[s]>=0&&i.given[s]===o&&i.uid[s]!==t.u&&Ni(i.born[s])<n-.05&&a++;for(let[s,h]of i.gone)h.g===o&&s!==t.u&&h.b<n-.05&&h.d>n+.05&&a++;return a},same:e=>e.get("_same")>1?e.get("_same"):null,same1:e=>e.get("_same")===1,unique:e=>e.get("_same")===0,crowd:e=>e.get("_same")>11,letters:e=>(e.get("c")||"").replace(/[^a-z]/gi,"").length||null,longname:e=>e.get("letters")>8,shortname:e=>e.get("letters")<4,_mix:e=>{let t=Ve(e.who("c").n).toLowerCase(),o=Ve(e.who("a").n).toLowerCase(),a=Ve(e.who("b").n).toLowerCase();if(t.length<4||t===o||t===a)return null;for(let[i,n,s,h]of[[o,a,"a","b"],[a,o,"b","a"]])if(t.slice(0,2)===i.slice(0,2)&&t.slice(-2)===n.slice(-2)&&i.slice(-2)!==n.slice(-2))return[e.get(s),e.get(h)];return null},mixa:e=>e.get("_mix")?.[0],mixb:e=>e.get("_mix")?.[1],oldparent:e=>{let t=null;for(let o of"ab")e.get("age"+o.toUpperCase())>=42&&(t=o);return t&&e.get(t)},oldage:e=>lo(e.get("ageA")??0,e.get("ageB")??0)||null,age:e=>e.e.age,old:e=>e.e.age>=75,veryold:e=>e.e.age>=88,aged:e=>e.e.age>=58,hundred:e=>e.e.age>=100,middle:e=>e.e.age>=20&&e.e.age<60,youth:e=>e.e.age>=13&&e.e.age<21,under17:e=>e.e.age<17,schoolkid:e=>e.e.age>=6&&e.e.age<13,talking:e=>e.e.age>=3&&e.e.age<13,sudden:e=>e.e.why==="sudden",rust:e=>e.e.why==="rust",oldage_:e=>e.e.why==="age",left:e=>e.e.left>2?e.e.left:null,alone:e=>e.e.left===0,free:e=>e.e.slot<3600,sec:e=>e.e.slot<3600?Fi(e.e.slot):null,waker:e=>e.who("a").first,wakeage:e=>e.who("a").wake>2?e.who("a").wake:null,wakebaby:e=>e.who("a").first&&e.who("a").wake!==null&&e.who("a").wake<3,stayed:e=>e.e.slot<3600&&e.e.d<12,came:e=>e.e.d>=12&&e.who("a").home!==null&&e.who("a").home<12?e.L.wardName(e.who("a").home):null,_kin:e=>{let t=e.who("a").g;if(!t?.kin||!e.e.left)return null;let o=e.who("a").u,a=Yo(e.L,e.e.y).kids.get(o)||[],i=new Set(a.map(s=>s.u)),n=t.kin[0]!==void 0&&!i.has(t.kin[0])&&t.kin[0]!==t.pa&&t.kin[0]!==t.ma?t.kin[0]:null;return{m:n,kids:t.kin.filter(s=>s!==n),n:e.e.left-(n===null?0:1)}},mate:e=>{let t=e.get("_kin");if(!t||t.m===null)return null;let o=e.L.who(t.m);return o?Ve(o):null},wedfor:e=>{let t=e.get("_kin");if(!t||t.m===null)return null;let o=e.L.at.get(t.m),a=o!==void 0?e.L.mem[o]:e.L.gone.get(t.m)?.mem,i=null;for(let n of a||[])n[1]==="wed"&&n[3]===e.who("a").n&&n[0]<e.e.y&&(i=n[0]);return i===null?null:Je(e.e.y-i)||null},kidsleft:e=>{let t=e.get("_kin");return t&&t.n>1?t.n:null},onekid:e=>{let t=e.get("_kin");return t&&t.n===1&&t.kids.length===1&&Ve(e.L.who(t.kids[0]))||null},_wd:e=>{let t=null;for(let o of Yo(e.L,e.e.y).lost.get(e.who("a").u)||[])o.pa!==e.who("a").u&&o.ma!==e.who("a").u&&o.d<e.e.y-.06&&(!t||o.d>t.d)&&(t=o);return t},first_:e=>e.get("_wd")&&!e.get("mate")?Ve(e.get("_wd").n):null,firstyears:e=>e.get("first_")&&Je(e.e.y-e.get("_wd").d)||null,firstmonths:e=>{let t=e.get("first_")?e.e.y-e.get("_wd").d:9;return t>.2&&t<.93?lo(2,tt(t*12)):null},grand:e=>{let t=Yo(e.L,e.e.y).kids,o=0,a=new Set;for(let i of t.get(e.who("a").u)||[])for(let n of t.get(i.u)||[])!a.has(n.u)&&n.b<e.e.y-.06&&n.d>e.e.y+.06&&(a.add(n.u),o++);return o||null},grand2:e=>e.get("grand")>1?e.get("grand"):null,manygrand:e=>e.get("grand")>7?e.get("grand"):null,elderhere:e=>{let t=cn(e,e.who("a"));return!!t&&t.some(o=>$t(e.L,o,e.e.y))},house:e=>{let t=(e.e.n?.[0]||"").split(" ");return t.length>1?t.slice(1).join(" "):t[0]},many:e=>e.e.many??e.e.m,pair:e=>e.e.many===2,mkids:e=>e.e.many>3?e.e.many-2:null,kid:e=>e.e.t==="moved"&&e.e.many===3?Ve(e.e.n[2]):null,firstout:e=>e.e.w>5,single:e=>e.e.t==="moved"&&e.e.many===1,_kind:e=>e.e.kind??e.L.work(e.e.o)?.kind,_size:e=>e.e.size??e.L.work(e.e.o)?.size,small:e=>e.get("_size")===1,vast:e=>e.get("_size")===4,absurd:e=>e.get("_size")===5,large:e=>e.get("_size")>3,yes:e=>e.e.yes===void 0?null:e.e.t==="voted"?Ho(49,tt(e.e.yes*100)):e.e.t==="begun"?lo(51,tt(e.e.yes*100)):tt(e.e.yes*100),close:e=>e.get("yes")>44,crushed:e=>e.get("yes")!==null&&e.get("yes")<16,landslide:e=>e.get("yes")>79,narrow:e=>e.get("yes")!==null&&e.get("yes")<56,won:e=>e.e.t==="begun",refused:e=>e.e.t==="voted",share:e=>{let t=e.get("yes");return t===null?null:t<4?"very few":t<9?"one in fifteen":t<12?"one in ten":t<18?"one in seven":t<23?"one in five":t<29?"about a quarter":t<32?"three in ten":t<37?"about a third":t<43?"two in five":t<48?"not quite half":t<50?"a little less than half":t<54?"a little more than half":t<58?"rather more than half":t<63?"three in five":t<70?"two thirds":t<78?"three quarters":t<85?"four in five":t<95?"nine in ten":"practically all"},against:e=>e.get("yes")===null?null:100-e.get("yes"),plain_:e=>!!e.e.rule&&e.e.rule[0]===1&&e.e.rule[1]===0,asked:e=>{let t=e.e.p?.[0];if(t===void 0)return!1;for(let o of e.L.log)if(o.t==="voted"&&o.y<e.e.y-.005&&o.p[0]===t)return!0;return!1},ruler_:e=>e.e.rule&&fo[e.e.rule[0]][0],manner:e=>e.e.rule&&qo[e.e.rule[1]],oldruler:e=>e.e.old===void 0?null:fo[e.e.old][0],kind:e=>Ri[e.get("_kind")],size:e=>Ui[e.get("_size")],thing:e=>e.get("_kind")&&e.get("_size")?Ui[e.get("_size")]+" "+Ri[e.get("_kind")]:null,stand:e=>e.get("tenths")===1?"is":"are",_work:e=>e.e.o===void 0?null:e.L.work(e.e.o)||null,work:e=>e.get("_work")?.name,itsname:e=>{let t=e.get("work");return t&&[o=>"It is to be called "+o,o=>"It is to be called "+o,o=>"The name is "+o,o=>"They have agreed to call it "+o,o=>"It will be called "+o,o=>gn(o)+" is going to be its name"][e.roll(6,41)](t)},proposer:e=>e.get("_work")?.who,proposergone:e=>!!e.get("_work")&&e.get("_work").by!==void 0&&$t(e.L,e.get("_work").by,e.e.y)===!1,proposerhere:e=>!!e.get("_work")&&e.get("_work").by!==void 0&&$t(e.L,e.get("_work").by,e.e.y)===!0,slow:e=>e.get("_work")?.slow>1?e.get("_work").slow:null,slow1:e=>e.get("_work")?.slow===1,smooth:e=>!!e.get("_work")&&!e.get("_work").slow,hands:e=>e.e.m>0?e.e.m:null,took:e=>e.e.for===void 0?null:At(e.e.for),quick:e=>e.e.for<1.2,long:e=>e.e.for>7,liked:e=>e.e.like>.6,meh:e=>e.e.like>.45&&e.e.like<=.6,disliked:e=>e.e.like<=.45,dear:e=>e.get("_work")?.dn,forfaith:e=>e.get("_work")?.faith>=0?e.L.faiths[e.get("_work").faith]?.name:null,peacewith:e=>e.get("_work")?.e!==void 0&&e.get("_work").e>=0?e.L.wardName(e.get("_work").e):null,bigidea:e=>{let t=e.get("_work")&&e.L.idea(e.get("_work").idea);return t?t.name:null},abigidea:e=>e.get("bigidea")&&Co(e.get("bigidea")),bigidea_:e=>{let t=e.get("_work")&&e.L.idea(e.get("_work").idea);return t?Do(t):null},tenths:e=>e.e.left>=.1?tt(e.e.left*10):null,hole:e=>e.e.left<.1,stood:e=>e.e.age===void 0?null:At(e.e.age),next:e=>e.L.work(e.e.for)?.name,begunfor:e=>{let t=e.get("_work");return t&&e.e.y>t.y0?At(e.e.y-t.y0):null},lost:e=>e.e.lost>0?e.e.lost:null,lostis:e=>e.e.lost===1?"is":"are",ideaname:e=>e.e.id===void 0?null:e.L.idea(e.e.id)?.name,faithname:e=>e.e.f===void 0?null:e.L.faiths[e.e.f]?.name,decide:e=>/^(everybody|nobody|whoever|the (lot|last|best|machine))/.test(e.get(e.e.rule?"ruler_":"ruler")||"")?"decides":"decide",nobodylost:e=>!(e.e.lost>0),one:e=>e.e.m===1,firstyear:e=>e.e.y<1.4,oftheten:e=>{let t=lo(2,tt((e.e.x||0)*10));return t>=10?"everybody":lt(t)+" out of ten"},hour:e=>{let t=e.L.customs[e.e.c];return t&&zo[t.b]},deed:e=>{let t=e.L.customs[e.e.c];return t&&kt[t.a]},custom:e=>e.L.customs[e.e.c]?.name,oldname:e=>e.e.name&&gn(e.e.name),_idea:e=>e.e.id===void 0?null:e.L.idea(e.e.id)||null,anidea:e=>e.get("ideaname")&&Co(e.get("ideaname")),ideaby:e=>{let t=e.get("_idea");return t&&t.by!==void 0&&t.by!==e.e.p?.[0]&&e.e.t!=="idea"&&$t(e.L,t.by,e.e.y)!==null?t.who:null},ideabygone:e=>{let t=e.get("_idea");return!!t&&$t(e.L,t.by,e.e.y)===!1},own_:e=>{let t=e.get("_idea");return!!t&&t.by===e.e.p?.[0]},ideaage:e=>{let t=e.get("_idea");return t&&Je(e.e.y-t.y)||null},idealife:e=>{let t=e.get("_idea");return t&&e.e.y>t.y?At(e.e.y-t.y):null},ord_:e=>e.e.lev>1&&e.e.lev<13?Bo(tt(e.e.lev)+1):null,_from:e=>{let t=e.get("_idea");return t&&t.from>=0&&e.L.idea(t.from)||null},fromidea:e=>e.get("_from")?.name,fromby:e=>{let t=e.get("_from");return t&&t.by!==e.e.p?.[0]&&$t(e.L,t.by,e.e.y)===!0?t.who:null},young_:e=>e.get("ageA")!==null&&e.get("ageA")<20,aged_:e=>e.get("ageA")>64,sp:e=>!!e.e.sp,count:e=>e.e.id>12?e.e.id+1:null,hall:e=>e.e.id>12,under25:e=>e.e.age<25,_elder:e=>{let t=cn(e,e.who("a"));if(!t)return null;for(let o of t)if($t(e.L,o,e.e.y)===!0){let a=e.L.who(o);if(a)return Ve(a)}return null},elder_:e=>e.get("_elder"),onparent:e=>!!e.get("_elder")&&e.get("_elder")!==e.get("a"),_fth:e=>e.e.f===void 0?null:e.L.faiths[e.e.f]||null,_old:e=>e.e.from===void 0||!/schism|convert/.test(e.e.t)?null:e.L.faiths[e.e.from]||null,creed:e=>e.get("_fth")?.creed,rite:e=>e.get("_fth")?.rite,when:e=>e.get("_fth")?.when,taboo:e=>e.get("_fth")?.taboo,ritual:e=>{let t=e.get("_fth");return t&&(/,/.test(t.rite)?t.when+" they "+t.rite:"they "+t.rite+" "+t.when)},_pl:e=>!!e.get("_fth")&&Qi(e.get("_fth").name),fhas:e=>e.get("_pl")?"have":"has",fis:e=>e.get("_pl")?"are":"is",fwas:e=>e.get("_pl")?"were":"was",fnow:e=>e.get("_pl")?"are":"has become",samesig:e=>!!e.get("_fth")&&e.e.sig===e.get("_fth").cause,other_:e=>e.e.sig!==void 0&&!e.get("samesig"),none:e=>e.e.sig===void 0,firsta:e=>e.who("a").first&&e.who("a").wake>6,_loss:e=>{let t=e.who("a").last("lost",o=>Array.isArray(o[3])&&e.e.y-o[0]<1.6);return t?Ve(t[3][0]):null},latea:e=>e.get("_loss"),m:e=>e.e.m,others:e=>e.e.m>1?e.e.m-1:null,big:e=>e.e.of>.33,every:e=>e.e.of>0?Bo(lo(2,tt(1/e.e.of))):null,st1:e=>e.e.m<=150,st2:e=>e.e.m>150&&e.e.m<=500,st3:e=>e.e.m>500&&e.e.m<=1200,st4:e=>e.e.m>1200&&e.e.m<=2400,st5:e=>e.e.m>2400,_founder:e=>{let t=e.get("_old")||e.get("_fth");return t&&t.by!==e.e.p?.[0]?[t.who,$t(e.L,t.by,e.e.y)]:null},founder:e=>{let t=e.get("_old")||e.get("_fth"),o=e.L;if(!e.get("_founder")||e.get("_founder")[1]!==!0)return null;let a=o.at.get(t.by),i=o.gone.get(t.by);if(a!==void 0)return o.faith[a]===t.id?t.who:null;if(!i?.mem||i.mem.length>8)return null;let n=i.mem.filter(s=>/^(founded|joined|left)$/.test(s[1])&&typeof s[3]=="string"&&s[0]<=e.e.y+.02).pop();return n&&n[1]!=="left"&&n[3]===t.name?t.who:null},gonefounder:e=>e.get("_founder")?.[1]===!1?e.get("_founder")[0]:null,herefounder:e=>e.get("_founder")?.[1]===!0?e.get("_founder")[0]:null,handful:e=>!!e.get("_fth")&&e.get("_fth").from<0,splitfrom:e=>{let t=e.get("_fth");return t&&t.from>=0?e.L.faiths[t.from].name:null},_fage:e=>{let t=e.get("_fth");return t?e.e.y-t.y:null},fage:e=>e.get("_fage")!==null&&e.get("_fage")>1.1?Je(e.get("_fage")):null,fnew:e=>e.get("_fage")!==null&&e.get("_fage")<4,fagenext:e=>e.get("_fage")!==null?je(e.get("_fage"))+1:null,peak:e=>e.e.peak>1?e.e.peak:null,due:e=>e.e.due===void 0?null:String(e.e.due),said:e=>e.e.v===void 0?null:If[e.e.v],said_:e=>e.get("said"),saidwill:e=>e.get("said")?.replace(/\bwould\b/g,"will"),year_:e=>String(je(e.e.y)),nthfew:e=>Bo(e.get("few")),afterfailed:e=>e.e.why==="failed",oldfaith:e=>e.get("_old")?.name,ohas:e=>e.get("_old")&&Qi(e.get("_old").name)?"have":"has",ownold:e=>!!e.get("_old")&&e.get("_old").by===e.e.p?.[0],oldyears:e=>{let t=e.get("_old"),o=t&&e.who("a").last("joined",a=>a[3]===t.name);return o&&Je(e.e.y-o[0])||null},q0:e=>Mo[e.e.over]?.[0],q1:e=>Mo[e.e.over]?.[1],side_:e=>Mo[e.e.over]?.[e.e.side],couples:e=>e.e.kin||null,couplesgo:e=>e.e.kin===1?"goes":"go",couplesare:e=>e.e.kin===1?"is":"are",rite_old:e=>e.get("_old")?.rite,when_old:e=>e.get("_old")?.when,_seers:e=>e.e.t!=="sign"?[]:e.L.faiths.filter(t=>t.cause===e.e.kind&&t.y<e.e.y-.05&&(!t.dead||t.dead>e.e.y+.05)&&t.peak>30),_bel:e=>{let t=e.get("_seers");return t.length?t[e.roll(t.length,31)]:null},believers:e=>e.get("_bel")?.name,dry:e=>{let t=e.get("_bel");if(!t)return null;let o=null;for(let i of e.L.log)i.t==="sign"&&i.kind===e.e.kind&&i.y<e.e.y-.01&&i.y>t.y-.05&&(o===null||i.y>o)&&(o=i.y);let a=o!==null&&o>e.L.y-25?Je(e.e.y-o):null;return a!==null&&a>2?a:null},k_th:e=>e.e.k>0?"the "+Bo(e.e.k):null,m_age:e=>e.L.mind&&Je(e.e.y-e.L.mind.y)||null,_ship:e=>e.e.s===void 0?null:e.L.ships[e.e.s]||null,ship:e=>e.get("_ship")?.name,shipth:e=>e.e.s>0?Bo(e.e.s+1):null,shipgap:e=>{let t=e.e.s>0&&e.L.ships[e.e.s-1];return t?At(e.e.y-t.y):null},shipfaith:e=>{let t=e.get("_ship");return t&&t.f>=0?e.L.faiths[t.f]?.name:null},shiptook:e=>{let t=e.get("_ship");return t&&e.e.t==="arrived"?At(e.e.y-t.y):null},shipm:e=>e.get("_ship")?.m,shiphome:e=>{let t=e.get("_ship");return t?e.L.wardName(t.d):null},lead:e=>e.get("_ship")?.lead||(e.get("_world")?.f>e.e.y-1?e.get("_world").who:null),_world:e=>e.e.c?oa(...e.e.c,e.L.ships,e.L.seed):null,neighbours:e=>!!e.get("_world")&&e.get("_world").f<e.e.y-1,p_now:e=>{let t=e.get("_world"),o=t?Ma(t.cap,t.m,e.e.y-t.f):0;return o>12?o:null},lit_:e=>{let t=e.get("_world");return t&&e.e.y-t.f>2?Je(e.e.y-t.f):null},w_who:e=>e.get("lit_")?e.get("_world").who:null,near_:e=>e.get("_world")?.d<1.5,far_:e=>e.get("_world")?.d>3,x:e=>e.e.x,z:e=>e.e.z,word_:e=>e.e.t==="loan"?e.e.from:null,newword:e=>e.e.t==="loan"?e.e.word:null,for_:e=>e.e.t==="loan"?e.e.for:null},Af=[],Qe=(e,t)=>{xi[e]&&Af.push(e),xi[e]=t};for(let e of["a","b","c"]){let t=e.toUpperCase();Qe(e,o=>{let a=o.who(e).n,i=Ve(a);for(let n of o.roles)if(n!==e&&Ve(o.who(n).n)===i)return a;return i}),Qe("name"+t,o=>o.who(e).n),Qe("age"+t,o=>o.who(e).age),Qe("wake"+t,o=>o.who(e).wake),Qe("sec"+t,o=>o.who(e).first?Fi(o.who(e).u):null),Qe("home"+t,o=>o.who(e).home!==null?o.L.wardName(o.who(e).home):null)}var pf=["shrine","temple","memorial","hand","tower","school","stage","market","gate","bridge","stair","garden","machine","mill","port","beacon","mind"],bf=["you","faith","dead","rust","news","see","young","joy","trade","green","bread","pride","home","peace","near","idea","far","seen","ask"];for(let e of pf)Qe(e,t=>t.get("_kind")===e);for(let e of bf)Qe("y_"+e,t=>t.get("_work")?.why===e);for(let e=0;e<fo.length;e++)Qe("r"+e,t=>t.e.rule?.[0]===e);for(let e=0;e<qo.length;e++)Qe("m"+e,t=>t.e.rule?.[1]===e);for(let e of["rust","yawns","giggles","slow","lost","echo"])Qe("ail_"+e,t=>t.e.k===e);for(let e of["bread","idea","faith","noise","word","line","nothing","work","rule","seconds","all"])Qe("over_"+e,t=>t.e.why===e);for(let e of["lamp","names","law","score","far","garden","print","engine","physic","line","lens","wings","sums","plenty","dream","window","ship"])Qe("k_"+e,t=>t.e.k===e);kt.forEach((e,t)=>{Qe("d_"+e,o=>o.e.k===t)});var kf=["eye","keeper","cat","spring","thirteen","lume","far","arrow","still","word","hand","mind","nobody"],Qh={shoes:"their shoes",sleep:"fall asleep",lie:"lie down",breath:"hold their breath",backs:"their backs",carry:"carry something",work:"work without",mend:"mend one",sweep:"sweep",bake:"one loaf too many",place:"set a place",loaf:"share one loaf",bite:"first bite",stand:"eat standing",cup:"into a cup",thank:"thank one",true:"one true thing",questions:"in questions",name:"tell a stranger",lost:"get lost",round:"once round the dial",bridge:"cross a bridge",lamp:"light a lamp",wave:"and wave",up:"look up and say",mirror:"hold up a mirror",sorry:"sorry for",candle:"float a candle",kneel:"kneel",ear:"put one ear",wind:"wind each other",apart:"take one thing apart",oil:"oil whatever",screw:"unscrew",stone:"add one stone",wall:"move a wall",door:"paint one door",child:"answer whatever",oldest:"ask the oldest",let:"let the children",lead:"let the oldest",ring:"in a ring",music:"without music",laugh:"until somebody laughs",shout:"shout at",complain:"complain, in turns",tools:"put down their tools"},Sh={blue:"blue",numerals:"numerals",count:"count aloud",wind:"wind themselves",round:"round",whistle:"whistle",door:"close a door",two:"two of anything",hands:"look at the hands",bye:"goodbye",shoe:"unlaced",tomorrow:"tomorrow",alone:"eat alone",thread:"cut a thread"},If=["the glass would be lifted","the hands would stop, and nobody would mind","the dead would write","somebody would say thank you, very loudly, from outside","a second sun would be switched on","it would snow upwards"];for(let e of kf)Qe("c_"+e,t=>t.get("_fth")?.cause===e);for(let e in Qh)Qe("rt_"+e,t=>(t.get("_fth")?.rite||"").includes(Qh[e]));for(let e in Sh)Qe("t_"+e,t=>(t.get("_fth")?.taboo||"").includes(Sh[e]));for(let e=0;e<6;e++)Qe("p"+e,t=>t.e.v===e),e<5&&Qe("v"+e,t=>t.e.over===e);for(let e of Object.keys(uo))Qe("i_"+e,t=>(t.e.thing||t.get("_idea")?.thing)===e);["strike","smallhours","lume","thedate","harbour","flower","balance","crumb","works","curtain","fast","eleventh"].forEach((e,t)=>Qe("f_"+e,o=>o.e.from===t));var Rh=M(`
Both of them said yes at the same time.
After what their friends call "eleven years of standing next to each other".
{a} asked. {b} had been about to.
{b} asked, {a} said "finally", and that is what it says in the register.
They had been practising the signature.
It was held in the presence of everybody who happened to be passing.
{a} was early and {b} was early, and so it was over before it began.
It was meant to be a small affair. It was meant to be a surprise, too.
{a} had learnt a speech by heart, looked at {b}, and had not learnt a speech by heart.
Nobody who knows them is surprised. Nobody who knows them had said anything, either.
They agree on everything except the side of the bed, and that is being looked into.
{b} has brought a chair and {a} a lamp, and that is the sitting room.
The form asks for a reason. They have written: "see above".
The question was asked at the soup and answered at the pudding, so as not to spoil either.
{a} proposed by note. {b} corrected the spelling and wrote "yes" underneath.
"Are you sure?" they were asked, as the form requires. "No," said {a}. "Yes," said {b}. It counts.
{a} had said there was no hurry, and {b} had said the same. That was {few} weeks ago.
They had each told {few} people in confidence, and {some} came.
It took {few} minutes. They had been nervous for {few2} months.
The names were entered side by side, and the ink ran together a little.
{a} says it was {b}'s idea. {b} says it was {a}'s. It is being recorded as a draw.
Both of them had meant to say something clever. Both of them said "well".
One of them cried, and they will not have it said which.
{a} has moved in with {few} boxes, one of which nobody may open.
Nobody gave anybody away. They had come by themselves.
Both of them had been asked before, by others. Both of them had been out.
{a} forgot the words, {b} forgot the words, and the witnesses said them.
There is now one umbrella fewer in the city, by merger.
{b} said yes before the question had got to the verb.
{a} dropped the ring. {b} caught it, and it was generally felt that this said everything.
They had meant to wait for better chairs.
Both have given up a bed that was too large and got one that is too small.
{a} snores, says {b}. {b} was told, says {a}. It is in writing.
{b} still blushes when somebody says it aloud. So people say it aloud.
They had asked everybody for advice and followed none of it, which is the traditional way.
{a} is always late and {b} is always early. On average they were on time.
The registrar asked whether anybody was against it. {a} looked round so sternly that {b} laughed for {few} minutes.
!playmates | They were introduced {few} years ago by somebody who is taking all the credit and most of the cake.
!playmates | They met in a queue. Neither of them can remember what it was for.
!playmates | They had each borrowed the same book, one after the other, and written in the margins.

both | Together they are {both}. They have agreed to count from one.
both | Between them they have {both} years of opinions, which are now being merged.
{a} is {ageA} and {b} is {ageB}, and both of them say it was about time.
"{ageA}," wrote {a} under "age". "{ageB}," wrote {b}. Under "reason" both of them wrote the other one's name.
sameage | They are both {ageA}. Each of them says that the other one looks younger.
sameage | {ageA} and {ageB}. It saves a candle.
level | They were born within a few weeks of each other, and it has taken them {ageA} years to mention it.
gapbig | The difference is {gap:year}. {junior} says one does not notice. {elder} says one does, on stairs.
{elder} is older by {gap:year} and has been told that this settles nothing.
{junior} is younger by {gap:year}. {elder} has promised to wait.
wide | When {junior} was born, {elder} was {gap} and is said to have shown no interest.
wide | {gap} years apart. They have checked each other's songs, and there are {few} that both of them know.
max21 | {a} is {ageA} and {b} is {ageB}. Everybody had told them to wait. They have waited since Tuesday.
max21 | They are {ageA} and {ageB}, and have been thinking about it for their entire lives.
max21 | {ageA} and {ageB}. They signed very carefully, with their tongues out.
max21 | {a} is {ageA}, {b} is {ageB}, and neither of them has ever bought a saucepan.
min30 !min55 | {a} is {ageA} and {b} is {ageB}. They had both got used to having the whole blanket.
min40 !min70 | {a} is {ageA} and {b} is {ageB}. Neither of them had been in a hurry, and now both of them are.
min40 | At {ageA} and {ageB}. They had two complete sets of everything and have kept the worse one, for sentimental reasons.
min40 | At {ageA} and {ageB} one brings furniture. They have {few} tables now and are very happy.
min55 | They are {ageA} and {ageB}. Asked why now, {a} said: "When else?"
min55 | At {ageA} and {ageB}. They left their own feast at nine, hand in hand, to get some sleep.
min55 | {a} is {ageA} and {b} is {ageB}. They had been saying good morning to each other for {odd} years, and one of them had simply added something.
min70 | {a} is {ageA}, {b} is {ageB}. They have signed for fifty years, with an option.
min70 | At {ageA} and {ageB}. The form asked whether children were planned. They laughed until somebody brought a chair.
min70 | Together they are {both}. The cake had one candle, for safety.

=2 | Before the Waking they had stood {apart} apart for as long as there had been hours. Nobody had ever introduced them.
=2 | Their seconds lie {apart} apart. {a} had always heard about {b}, but never in time.
=2 | For all eternity there had been {apart} between them. Now it is a table.
=2 | There used to be {minutes} minutes between them. {a} went on foot.
=2 | {a} was {secA} past the hour and {b} was {secB}. The registrar has asked them to settle on one.
=2 first2 | Both of them remember the Waking. When they looked up, they say, it was not at each other, and that still annoys them.
nextdoor =12 | Their seconds lie {apart} apart. They had been listening to each other through the wall since the beginning.
nextdoor =12 | One of them used to be over shortly before the other one began. "I never got to see the end of you," they told each other.
sameminute =12 | They are out of the same minute, {apart} apart. It was always a little crowded in there.
opposite =8 | Their seconds lie {apart} apart, and further than that one cannot get. Somebody must have talked.
{was} remembers the Waking. {wasnt} has heard about it, several times.
{was} was a second once. {wasnt} never was, and says that it does not show.
first0 =0.7 | Neither of them has ever been a second. They had to find each other without a timetable.
first0 =0.7 | They were both born after the Waking, and have never had to be anywhere on the beat. They were {few} minutes late.

playmates gap =2 | They were born in {home}, {gap:year} apart. It took them rather longer than that to cross the street.
playmates =1.5 | Both were born in {home}. As children they are said to have thrown things at each other, with growing accuracy.
playmates =1.5 | Two children of {home}. One of them once pushed the other into a puddle, and each of them says it was the other.
playmates =1.5 | {a} had known {b} for years as the one with the knees.
playmates =1.5 | {b} remembers {a} with a bucket on the head. {a} remembers it too, from inside.
playmates =1.5 | They are both from {home}. {a} once lent {b} a marble, and has now got it back.
playmates =1.5 | Both were born in {home}. When they were small they had agreed on it, and then forgotten, and then it came out all the same.
playmates =1.5 | {home} has known both of them since they were so high. It cried at the wedding, by streets.
playmates homehere =1.5 | They were married {few} streets from where they were born, and both say that they looked everywhere else first.
playmates homehere =1.5 | {at} had been expecting it since they were {few}, and had stopped hiding it.
playmates homehere =1.5 | Both were born here in {at}. Several people have found drawings.
playmates level =4 | They were born in {home} in the same season and have been compared ever since.
wakekids =9 | At the Waking they were {wakeA} and {wakeB}, in the same ward, and fell out over a button. They share it now.
wakekids =9 | {a} was {wakeA} at the Waking and {b} was {wakeB}. In the general excitement each of them had held on to somebody's sleeve.
homes2 | {a} was born in {homeA}, {b} in {homeB}. They have {few} words between them for bread.
homes2 | {homeA} says it has lost {a}. {homeB} says it has lost {b}. They are both in {at} and quite easy to find.

trades2 =2.4 | The register has {a} down as "{tradeA}" and {b} as "{tradeB}". There was room for one line, so it now says both.
trades2 =2.4 | "{TradeA}" and "{tradeB}": so it stands over the bell. People ring to ask.
trades2 =2.4 | {a}, "{tradeA}", and {b}, "{tradeB}". They mean to keep the two businesses apart.
trades2 =2.4 | {a} is in the register as "{tradeA}", {b} as "{tradeB}". Nobody can say what they found to talk about. They have not stopped.
trades2 =2.4 | One of them is registered as "{tradeA}" and the other as "{tradeB}". The children are expected to be confused.
trades2 =2.4 | Under "occupation" it says "{tradeA}" for {a} and "{tradeB}" for {b}. Under "remarks" it says "yes".
trades2 =2.4 | {b} is down as "{tradeB}". {a}, who is down as "{tradeA}", says that somebody has to be.
trades2 =2.4 | {a} ("{tradeA}") and {b} ("{tradeB}") have put their tools in one drawer. It does not shut.
trades2 =2.4 | They met at work: {a} as "{tradeA}", {b} as "{tradeB}", and somebody had sent for both by mistake.
{a}, "{tradeA}" in the register, took half a day off for it.
{b} is in the register as "{tradeB}", and was married in working clothes, out of pride.
sametrade =14 | Both of them are in the register as "{tradeA}". There had only ever been the one set of tools.
sametrade =14 | Both are registered as "{tradeA}". They met over an argument about how it is done.
kidtrade =10 | The register still has {a} down as "{kidtrade}". It has been told.

{widow} had been alone since {late} died, {lateyears:year} ago. There is a third chair at the table, and it was {newmate} who put it there.
{widow} was married to {late} before, who died. {newmate} has asked for the picture to stay where it is.
{widow} wore the scarf that {late} had knitted. {newmate} had asked them to.
It is {lateyears:year} since {late} died. {widow} went and told them first.
{newmate} knows all the stories about {late} by now, and has a favourite.
{widow} said at first that nobody could take {late}'s place. {newmate} said that they had brought a chair of their own.
{before} has been married before, and knows where the spoons go.
It is not {before}'s first wedding. They had brought their own pen.
again =30 | They have been married before, to each other. This time they have read it through.
again =30 | It is the second time for them, with each other. They had kept the chairs.
{stepof}'s child {step}, who is {stepage}, carried the rings and gave them up only against a receipt.
{step}, who is {stepage}, was asked whether they had anything against it, and requested time to think.
{step} is {stepage} and has one grown-up more now. The rules of the house were explained to {stepto} on the first evening, in writing.
{stepto} asked {step}, who is {stepage}, for permission. It was granted, with conditions.
Their children are grown up. {Grown} of them came and behaved better than their parents.

parents4 =1.4 | All four parents came. They had agreed about the hats beforehand, and nothing else was attempted.
parents4 =1.4 | The four parents had been put at one table, as an experiment. They have since been seen playing cards.
parents4 =1.4 | There were four parents and four different accounts of how it had come about.
parents4 =1.4 | All four parents are said to have known from the start. All four have been asked why they said nothing.
parents1 =10 | One of the four parents was there to see it, and saw it for all of them.
parents0 =12 | None of the parents lived to see it. Four chairs were put out in the front row, and nobody asked for whom.
onefaith =2.5 | Both belong to {onefaith}. Afterwards everybody had to {frite}.
onefaith =2.5 | Both belong to {onefaith}, who {frite} {fwhen}. The wedding had to be fitted in round it.
fcreed =2.5 | "{Fcreed}," it said on the invitation. Both of them belong to {onefaith}.
onefaith =2.5 | They met at {onefaith}. It is not what one goes there for, but it is what one finds.
nopair =9 | Both belong to {onefaith} and will not own two of anything. There is one ring, and they take turns.
noround =9 | Both belong to {onefaith} and eat nothing round. The cake was square, and so were the peas.
nocount =9 | Both belong to {onefaith}, and one does not count aloud there. Nobody can say how many came.
nobye =9 | Both belong to {onefaith}, who never say goodbye. Most of the guests are still there.
nodoor =9 | Both belong to {onefaith}, who never close a door on anybody. {Guests} people came, and a goose.
noalone =9 | Both belong to {onefaith}, who let nobody eat alone. The whole street had to be invited, and one person who was only passing.
noblue =9 | Both belong to {onefaith} and never wear blue. A cousin had to be wrapped in a tablecloth.
noshoe =9 | Both belong to {onefaith} and keep one shoe unlaced. The first dance was short.
notomorrow =9 | Both belong to {onefaith} and will not say the word "tomorrow". It took a while to find out when it was going to be.
nowhistle =9 | Both belong to {onefaith} and do not whistle after dark. The piccolo was asked to sit this one out.
{a} belongs to {faithA} and {b} to {faithB}. They were married twice, a street apart, and had to run.
{a} holds with {faithA}, {b} with {faithB}. The children will be told both and left to it.
{a}'s side had to {riteA}. {b}'s side had to {riteB}. The band was asked to find something that goes with either.

cross =9 | One from {from}, one from {at}. The two families sat at separate tables until the soup.
cross =9 | One of them is from {from} and the other from {at}. There was a chalk line down the middle of the hall. By ten it had been danced away.
cross =9 | {From} and {at} each sent a cake. Both were eaten, under observation.
cross =9 | {b} is from {from} and says "over there" when they mean here. {a} is from {at} and does the same the other way round.
quarrel =40 | {At} and {from} are not speaking, because of {over}. {a} and {b} are.
quarrel =40 | {At} and {from} have fallen out over {over}. Both sides came, in order to ignore each other at close range.
quarrel =40 | The two wards are quarrelling over {over}. The seating plan was drawn up by a surveyor.
madeup =30 | {At} and {from} have only just made it up. The wedding was regarded as an inspection.
rim =20 | {outsider} lives outside, {insider} lives inside. They were married on the rim, sideways.
rim =20 | {insider} has a second of their own and {outsider} has a view. It is going to be one of the two.
far =20 | {At} and {from} lie opposite each other on the dial. One of them had come over to ask what the other had been waving about.
near =20 | {From} is next door to {at}. The families have agreed not to discuss which is the better side.
dancer =20 | Nobody dances like {expert}. This time everybody could see why.
cook =20 | {expert}, who cooks better than anybody, cooked for their own wedding and would not be talked out of it.
listener =20 | {expert}, who is known for listening, did not hear a word of the ceremony.
complainer =20 | {expert}, who is known for complaining, complained about nothing all day. People were worried.
sleeper =20 | {expert}, who sleeps better than anybody, had not slept for two nights.
walker =20 | {expert} has walked down every street there is. It was this one, they say.
{maker}, who made the {made}, had brought it along. It was given a chair.
{seer}, who was once lifted into the sky, says that this was higher.
The city had been awake for {weeks:week}. They would have come sooner, they say, but there had been so much to look at.
early | There was no custom for it yet. They held hands, to begin with, and it was agreed that this would do.
early | Somebody asked what one says at such a moment. Nobody knew. They said it anyway.
young !early | The ceremony is still quite new. It was read out from a napkin.
`),Uh=M(`
[snow =1.3]
It snowed. The guests arrived as shapes and left as friends.
It snowed so hard that some of the guests are still there.
The snow had been swept into two heaps, one for each family.
It snowed into the soup, and the soup was praised for its lightness.
The snow made everybody whisper, and so everybody heard everything.
[rain =1.8]
It rained, which is said to be a good sign by everybody who has had rain.
It rained into the hats, and the hats were passed round.
It rained. {Guests} people stood under {few} umbrellas and got to know one another.
It rained all day. The dancing was mostly stamping.
It rained so hard that the speech had to be shouted, and it was not that sort of speech.
[fog =3]
There was such a fog that {few} people attended the wrong wedding, and enjoyed it.
It was so foggy that they found each other by voice.
In the fog the procession went round the block twice, and arrived with more people than had set out.
[wind =3]
The wind took the speech page by page, and it was the better for it.
It was windy. The veil went on ahead.
The wind carried off {few} hats. They have been sending news.
[storm =3]
There was a storm. Nobody could go home, so nobody did.
It thundered at the word "yes". This has been entered as applause.
The storm put out the lamps {few} times, and each time somebody had been kissed when they came on again.
[fair]
summer | The sun shone, and there was nothing to blame the tears on.
summer | It was so warm that the cake was drunk.
summer | All the windows were open. The whole street has been married, more or less.
winter | It was cold enough to see who was talking.
winter | Everybody had come in all their coats at once. By midnight one could see who they were.
spring | It was the first evening on which one could sit outside, and {guests} people did.
autumn | The evening came early, as if it had been invited.
[=1.5]
It was {date}, a {day}. They have both promised to remember it, and one of them has written it down.
It was a {day} in {month}. By Thursday it was already being told differently.
leapday =20 | It was the 28th of February. They had wanted the 29th, but it has not come yet.
newyear =9 | The year was only a few days old and already had plans.
lastday =9 | It was done in the last days of the year, so as to have it settled.
[]
{Guests} people came. {Few} of them had been invited.
There were {guests} guests, {few} chairs and no complaints.
There were {guests} guests and one spoon too few. It is still being looked for.
{Guests} people came and brought {odd} teapots.
{Guests} people came, and nobody went home before the lamps.
The cake was a crumb.
The cake was a crumb, and it fed {guests}.
The cake had {few} storeys and a stair. Somebody is still up there.
The cake was cut with a two-handed saw, as is usual.
The cake leaned. So did everybody, by ten.
The rings were too large and are being grown into.
The rings had been forgotten. Two washers were found, and they are staying.
The rings were made out of one button.
The band knew {few} tunes and played them in every possible order.
The band played until the floor asked for a rest.
The music stopped at midnight. The dancing did not.
The last guest left on Thursday.
The best speech was given by a child. It was: "Is it finished?"
Somebody caught the flowers and put them back.
There were {few} speeches. One of them is still going on.
Everybody had brought a chair, and nobody took one home.
Everybody had brought salad.
They were given {odd} clocks, all of which agree.
They were given {few} clocks and {some} pieces of advice. The clocks go.
A minute was stopped for them. It has been handed back.
The whole street held its breath, as is the custom, and then had to sit down.
Nobody objected. One person coughed, and has apologised in writing.
The confetti was old dates, punched out.
Both of them had new shoes. Both of them say that it was worth it.
The soup was good. That is what people say when it was very good.
They walked home. It took them {few} hours, because of all the stopping.
They were driven home in a thimble, to cheers.
A grain of rice was thrown, for luck. It took {few} people.
One of the witnesses signed on the wrong line and is now, strictly speaking, married too.
The registrar has asked for a copy of the speech.
The pigeons had been let out early and attended as guests.
There was one dance for everybody who was too old to dance, and it was the longest.
A pea was cut for the whole table, and seconds were offered.
The neighbours complained about the noise, came over to say so, and are in most of the pictures.
It was decided to stay for one more song {some} times.
Somebody had written "just married" on the wrong door. It has done those people good.
The lamp was left on for them. They came home by daylight.
By custom one shoe is hidden. Both have since been found.
[=5]
strike | The bells of {at} were asked for one stroke and gave {few}.
strike | {At} rang for them. The windows in the next ward rang back.
smallhours | It was held at three in the morning, when everybody in {at} is at their best.
smallhours | {At} lent them its best bed. It is on wheels.
lume | Nobody needed a lamp. The numerals did it.
lume | In {at} one says it in the dark, and then somebody looks at whose hand it is.
thedate | The date was turned {few} minutes early for them, as a present.
thedate | The certificate was stamped {few} times, once for each of the officials who wanted to.
harbour | The tea was at its highest just then. It was taken as approval.
harbour | They rowed out in a cup, and came back when it had gone cold.
flower | The roses, which open at five, opened at five. It was still a surprise.
flower | The roses had been asked to open a little early, and most of them did.
balance | They said yes on the way there and again on the way back, as one does in {at}.
balance | Everything in {at} swings a little. They have been asked not to read anything into it.
crumb | The cake was quarried on the spot.
crumb | The hall was edible, and by evening it had no porch.
works | The foundry had cast a second for them. It was still warm when they signed it.
works | The rings were made at the bench by {few} people, each of whom improved them.
curtain | There was an encore.
curtain | The orchestra came down out of the pit for it, squinting.
fast | The Fast party was there an hour early and the Slow party an hour late, and in between there was a wedding.
fast | It was over quickly, says the one half. It has hardly begun, says the other.
eleventh | Everybody arrived in the last minute. In {at} that is how one knows that they mean it.
eleventh | At a quarter to, somebody remembered the flowers. They were there on the stroke.
out =2 | They were married on the mat, and it went on for a long way in all directions.
out =2 | The mat had been brushed for them, in one direction.
out =2 | One could see the city from the table. Somebody over there was waving, or hanging out washing.
out =2 | There is no numeral out there to stand under, so they stood under a lamp.
out wardnew | {At} is not a year old yet. The witnesses had to be brought along.
`),xh=M(`
[=6]
{nameA} and {nameB} are married
[=1]
{nameA} has married {nameB}
{nameB} has married {nameA}
{nameA} and {nameB} have said yes
A wedding: {nameA} and {nameB}
{nameA} and {nameB} have got married
min55 =3 | {nameA} and {nameB} are married after all
again =60 | {nameA} and {nameB} are married again
early =2 | {nameA} and {nameB} have found each other
`),Nh=M(`
They have divided the spoons.
Both of them kept the key.
They still say good evening.
It was nobody's fault, and that did not help.
They had stopped arguing, and that was how one knew.
One of them has the table and the other one the chairs.
They told people one at a time, and made each of them tea.
There are two names on the bell, and nobody likes to be the one with the screwdriver.
Neither of them has a bad word to say, and both have been asked.
The bed has been sawn in two, by agreement. Neither half stands.
They walked the long way round together, and at the end of it they went two ways.
They have agreed about everything at last, and it was this.
One of them left the light on for the other. It is still on.
It was very quiet. The neighbours only noticed because there was washing on two lines.
They have kept a good deal of each other: a way of folding napkins, and "well, well".
Their friends have been told that they need not choose, and have all chosen soup.
{a} is {ageA} and {b} is {ageB}. Both of them are learning to cook for one, and both of them make too much.
wedyears | It lasted {wedyears:year}. They say that most of them were good, and they agree about which.
wedyears | After {wedyears:year}. The calendar has been cut down the middle, and both of them have asked for the spring.
wedmonths | After {wedmonths} months. The cake was not quite finished. Nobody has liked to say so.
gap | There were always {gap:year} between them. There is a street now, too.
apart =2 | They are back where they began, {apart} apart, and hear each other go by.
rain | It rained. They shared the umbrella as far as the corner.
snow | It snowed. One could see the footsteps, two pairs as far as the gate.
min55 | They are {ageA} and {ageB}. "It is late for it," {a} said, "but it would have been later next year."
onefaith | Both of them still go to {onefaith}. They sit at opposite ends and know all the same verses.
trades2 | "{TradeA}" and "{tradeB}" stood over the bell. The sign has been taken down in one piece, and one of them has it.
{at} has been very tactful, and brings the soup in two pots.
`);var Oi={wed:{runs:["{A} did not wait for it","{A} was told that it would be {B}. They put down what they were holding, crossed the street and asked. {B} said that this was very sudden, and yes."],no:["{A} will not be told","They know now that it was going to be {B}. \u201CThen it is not going to be {B}\u201D, they said, and have used the other side of the street since."],shy:["{A} cannot look at {B} any more","Since {A} knows, they say good morning to the lamp post next to {B}."],waits:["{A} has bought a second chair","It is for {B}. {B} knows nothing about it, and has asked who the chair is for. {A} said: for coats."]},ship:{stays:["{A} is not going","They were told that they would leave with the ship and not come back. They have unpacked the suitcase that they had not packed yet."],packs:["{A} has packed","One suitcase. They were told that they would leave, and only asked whether there would be a window."],takes:["{A} is not going without the children","They were told who would stay behind. They have bought more suitcases, small ones."]},idea:{now:["Nobody had the idea for the {X}","{A} was told that they would, and so they made it at once. Who thought of it first is a question that everybody in {at} avoids at dinner."],waits:["{A} is waiting for an idea","They were told that it would come at {T}. They have sat down. They have sharpened the pencil."]},built:{more:["{A} has asked for a balcony","{W} was going to be finished anyway. So there was no hurry. So there was time for a balcony."],hurry:["{A} cannot wait","They were told the minute in which {W} would open. Nobody in {at} has had a proper lunch since."]},master:{now:["Somebody told {A} that they were good at it","Nobody ever had. They had been good enough for years."],rests:["{A} has stopped practising","It was going to come by itself, they had that from above. It does not come by itself."]},born:{cradle:["{A} and {B} have painted a room","They were told that somebody is coming. The room is yellow. Nobody has dared to ask them how they know."]},part:{talk:["{A} and {B} have sat down","{A} was told that they would go different ways, and said so at breakfast. They talked until it was dark. Then somebody lit the lamp, and they went on talking."],now:["{A} and {B} did not wait for it","If it was going to happen they wanted to have it over with. They shook hands. Then they stood there for a while."]},died:{peace:["{A} knows how long they have","They said thank you. Then they made a list. The washing is not on it."],dodges:["{A} has other plans","They were told the minute. They intend to spend it sitting in the middle of a field, where nothing can happen to anybody."]},odd:["{A} was told something","They nodded politely. It made no sense to them, and by the evening they had told everybody."]},mn={unwed:{shy:["Nothing happened to {A} and {B}","{A} had known the minute. They stood on the two sides of the street, and it went by. {B} waved."],no:["It was not {B}","{A} spent the minute in question with their arms crossed, in case. {B} was choosing a hat, and never knew."],waits:["Not yet, then","The minute came for {A} and {B}, and found one chair with coats on it."],odd:["Nothing happened to {A} and {B}","It was going to, today. Something came up."]},stayed:["{A} waved","There was a place on the ship with their name on it. It was given to a suitcase."],dodged:["{A} is still here","The minute came. {A} sat in the middle of a field and held on to the grass. Nothing fell on them. After a quarter of an hour they went home and had soup."],noidea:["{A} sat ready with a pencil","The minute came and went. There was no idea in it."],late:["{W} did not open today","It was going to. But there is a balcony now, and the balcony has a problem."],nomaster:["{A} tried it again today","This was the minute from which on nobody would have been better at it. They had to look up how it begins."],together:["{A} and {B} have forgotten something","There was a minute today in which they would have gone different ways. They were peeling potatoes."]};var Oh=M(`
[=4]
To {nameA} and {nameB}, in {at}.
[=1]
In {at}, to {nameA} and {nameB}.
{nameA} and {nameB}, of {at}, have a child.
To {nameB} and {nameA}, in {at}.
firstborn | {nameA} and {nameB}, of {at}, are three now.
{nameA} and {nameB} are the parents. They live in {at}, and one can hear where.
`),Jh=M(`
Named after {after}.
Named after {after}. It is good to have somebody to say it to again.
Named after {after}. The scarf is being kept until it fits.
Named after {after}. There had been a silence in the house with that name on it.
Named after {after}. It was three days before anybody could call it across the room.
Named after {after}. It was {afterof} who chose the name, and then went out for some air.
Named after {after}. The first to say it aloud was a neighbour, and everybody looked round.
Named after {after}, who died {afteryears:year} ago. The name had only been resting.
Named after {after}. {afterof} says that they have the same frown, and nobody is going to argue.
Named after {after}, who would have said that there was no need.
Named after {after}, and already called something shorter.
Named after {after}. One of the parents says it more often than is necessary.
Named after {after}. The cup with the name on it has been moved to a lower shelf.
Named after {after}. It has been explained to the child that nothing is expected.
Named after {after}. It is a large name, and there is plenty of time.
snow | Named after {after}, who always said that it would snow. It snowed.
rain | Named after {after}. It rained, and {afterof} stood in it for a while with the child under the coat.
parents1 | Named after {after}. The one grandparent who is left has asked to hear it again.
`),Kh=M(`
{c} looked round once and has reserved judgement.
{c} has a great deal of hair and no explanation for it.
{c} cried for {few} minutes, was shown the ceiling, and stopped.
{c} has ten fingers. They have been counted by everybody who has called.
The whole street is on tiptoe. {c} sleeps through anything.
{c} holds on to whatever is put into the hand. At present it is a spoon.
{c} was born with one eye open.
{c} yawned at the first visitor. It is being treated as a trait.
The neighbours have brought {some} knitted things, all of them too large, so that there is something to look forward to.
The neighbours brought {few} pots of soup. The parents brought the child to the window.
There is a list by the door of who may hold {c}, and for how long.
Nobody has put {c} down yet. There is talk of a rota.
{a} says that {c} has {b}'s nose. {b} has gone to look in a mirror.
{c} is said to look like everybody who has leaned over the cot so far.
{c} was given a spoon, a lamp and {few} opinions on the first day.
{c} has the hiccups. The whole house is running a little fast.
Somebody put an ear to {c} and says that it is ticking beautifully.
The cot had been ready for {few} months. It is too large, or else the child is too small.
Bets are being taken on the first word. So far "lamp" is ahead.
{c} slept through their own announcement.
"Is that all of it?" asked somebody from next door. It is. It is a great deal.
The midwife says that it went like clockwork, and has been asked to find another word.
There was a moment of complete quiet, and then there was not.
{c} is a few hours old and has already kept {some} people awake.
They have been told that one gets used to it. They hope not.
Both parents say that they are not tired. {b} said it to the coat stand.
{a} keeps going to see whether it is true.
The first line has been drawn on the door frame, very low down.
{b} has written down the time to the second. {a} has written down the second.
{c} sneezed, and {some} people said "bless you" in the street.
{c} has been shown the lamp, the door and the soup, in that order.
{c} frowns. It is thought to be about something in particular.
Between them the parents have read {few} books about it, and none of them mentions the noise.
{c} has got hold of {a}'s finger and does not intend to give it back.
{b} sang the only song they know. {c} has asked for it {odd} times.
{c} weighs {few:button}, and there is a certificate.
They had thought of {some} names, and then the child looked like {c}.
A thimble has been padded and put by the stove.
Everybody has been told to speak normally. Nobody can remember how.
{c} opened one hand and there was nothing in it, and it was the best thing anybody had ever seen.
The doctor stayed for {few} minutes and the neighbours for {few2} hours.
{c} looks as if they had been interrupted.
both | Between them the parents have {both} years of experience, none of it relevant.
{a} is {ageA} and {b} is {ageB}. {c} is nought, and in charge.
{a} is {ageA}, and says that nobody had mentioned how small the ears are.
max21 | The parents are {ageA} and {ageB}. They hold {c} as if somebody were about to ask for it back.
max21 | {a} is {ageA} and {b} is {ageB}. Everybody has advice, and nobody has more than two hands.
oldparent | {oldparent} is {oldage}, and says that at that age one knows how to hold a child, and where to sit down with it.
oldparent | At {oldage} one does not get up in the night, one is up anyway, says {oldparent}.

[longname]
The name has {letters} letters. It will be a while before the child can spell it, and the same goes for the neighbours.
The name has {letters} letters. By the time one has called it, supper is cold.
[shortname]
The name has {letters} letters, so that it can be called from a roof.
It is a short name. The parents say that there is no time to lose.
[]
There are already {same} people in the city called {c}. The school has been told.
There are {same} others of that name. {Few} of them have sent a spoon.
crowd | {Same} people are called {c} already. If one shouts it in the street, there is a small migration.
same1 | There is one other person called {c}. They have come to have a look.
same1 | There is only one other {c}, and they had been told that they would always be the only one.
unique | Nobody else is called {c}. One need only shout once.
unique | There is no other {c} anywhere. The registrar asked how it is spelt, and was asked back.
unique | It is a new name. It still creaks a little.
The name begins like {mixa} and ends like {mixb}. In the middle it is on its own.
The first half of the name is {mixa}'s and the last half {mixb}'s. They had tried it the other way round, and it was a kind of cough.

[firstborn =1.2]
It is their first. They have read everything there is about it, and it was about something else.
It is their first. The cot was put together twice, the second time with the right side up.
It is their first. They have asked {some} people how it is done and have been told {some} ways.
Their first. Nobody in the house has slept, and nobody in the house minds.
Their first. {b} has labelled everything.
Their first. They keep saying "we", and counting.
It is their first, and they would like it to be known that they can manage. They have asked where one gets help.
Their first. {a} walked home with it at {few} streets an hour.
[second =1.3]
It is their second. Nobody boiled the spoon this time.
It is their second. They know by now which of the noises mean something.
The second. {a} had forgotten how small they are, and says that one is meant to.
The second. The knitted things are taken out of the drawer again and found to have been children once.
[third =1.8]
It is their third. They are outnumbered.
Their third. The cot had not been out of the room in between.
Their third. The neighbours have stopped knitting and begun to sew.
The third. The parents can now do most things with one elbow.
[fourth =3]
allhere | It is their fourth. The first is teaching the second how to teach the third.
Their fourth. It was {b} who said: "One more plate will not make a difference." It makes a difference.
The fourth. They have stopped counting and begun to list.
[fifth =4]
It is their {nth}. There is a rota for the window.
It is number {nkids}. At supper they are counted, twice, and the numbers do not always agree.
Their {nth}. The visitors were let in by the others, at a small charge.
[=3]
{sib}, who is {sibage}, asked when it would be going home again.
{sib} is {sibage}, and has offered to swap.
{sib} is {sibage} and has been promoted. There is a certificate.
{sib}, who is {sibage}, held {c} for a whole minute and gave them back with both hands.
{sib} is {sibage}, and had thought it would be bigger.
{sib} is {sibage}. They have shown {c} where everything is, including the place where the biscuits are not.
sibsmall | {sib} is {sibage} and has looked into the cot, and then behind it, to see how it works.
sibsmall | {sib}, who is {sibage}, has lent {c} the second-best rabbit.
{Sibs} others were waiting outside the door, in order of size.
{bigsib}, who is {bigage}, is taken for the parent, and has stopped correcting people.
{Pause} years lie between this one and the last. The cot had to be fetched back from a neighbour, who was growing something in it.

The wedding was {wedmonths} months ago. Everybody in the street can count, and nobody has.
They had been married for {wedyears:year}. The cot had been bought in the first week.
wedlong | They had been married for {wedyears:year}. The cot had been in use as a bookshelf.
wedlong | It had taken {wedyears:year}, and nobody had asked. That had been noticed too.
[parents4 =2]
All four grandparents came to look. Each of them recognised somebody different.
Four grandparents were counted at the door, and five suggestions.
The four grandparents have divided the week between them. {a} and {b} have been given Thursday.
All four grandparents are there. They are standing round the cot like people round a stove.
[=6]
parents1 | One of the grandparents lived to see it, and has hardly looked at anything else.
parents0 | There were no grandparents left to show it to. They showed it to the whole street instead.
parents0 | The four grandparents would have liked it. That has been said four times, in four voices.

[trades2 =2]
The parents are in the register as "{tradeA}" and "{tradeB}". {c} has been entered as "pending".
One of the parents is registered as "{tradeA}" and the other as "{tradeB}". {c} is said to take after both.
{a} is down as "{tradeA}" and {b} as "{tradeB}". What {c} is going to be is still open, and so is the mouth.
"{TradeA}" and "{tradeB}", says the register about the parents. For {c} it says "see above".
[=2]
{a} is registered as "{tradeA}" and has taken a week off, the first.
{b}, who is in the register as "{tradeB}", has told everybody who came in, and some who had not.

[=2.4]
The second is {second_} past the hour. It was {prev}'s, who died {prevyears:year} ago. It had been kept dusted.
{c} has been given the second that was {prev}'s, {second_} past the hour. Nobody had liked to walk through it.
{Second_} past the hour used to be {prev}. Now it is {c}, and people still slow down there.
prevnew | The second was {prev}'s until this year. It is a little large for the child, and has been taken in at the sides.
{second_} past the hour has somebody in it again.
{second_} past the hour belongs to {c} from now on. It is not long, but it comes round.
The second had been left behind by {gave}, who lives outside now. It had been swept.
{gave} gave up {second_} past the hour and went over the rim. {c} has it now, and there was a note on the table: "Mind the draught."
[out =2]
There is no second for {c} out there. There is a great deal of room instead.
{c} has never been inside, and looks at the mat as if it were normal.
There are no spare seconds inside. Out here {c} has been given a peg for the coat, and the horizon.
{At} is {wardage:year} old, and {c} is now the newest thing in it.
first2 | Both parents used to be seconds. {c} will only ever have to be a person.
One can see the city from the cot. {c} prefers the lamp.
wardnew | {at} did not exist last year either.

[=2]
The parents belong to {onefaith}. {c} is going to be asked later.
The parents belong to {onefaith}. "{Fcreed}," it says over the cot, in wool.
nodoor | The parents belong to {onefaith} and never close a door on anybody. The whole street has heard {c}, in detail.
nocount | The parents belong to {onefaith} and do not count aloud. They have looked at the fingers for a long time and nodded.
{a} holds with {faithA} and {b} with {faithB}. {c} cries at both.

[snow =1.2]
It was snowing. {c} was shown the window and sneezed at it.
It snowed. For a while all the footprints led to that door.
It had snowed in the night. The doctor came on a tray.
The first thing {c} was told about the world is that it is not always white.
[rain =1.6]
It was raining, and that is the first thing {c} heard.
It rained. {c} has been told that it stops.
It was raining. {Few} people had come to look, and {few2} umbrellas were left behind.
[fog =3]
There was a fog. It took the doctor an hour to find the door and a minute to find the child.
It was so foggy that the whole street heard the news before anybody had seen it.
[wind =3]
It was windy, and the whole house creaked like a cradle.
The wind had blown the lamp out. {c} was born in the dark and did not know that it was one.
[storm =3]
{c} was born in the middle of a storm, and was louder.
It thundered, and {c} looked at the parents as if they had done it.
[=1.5]
fair summer | All the windows were open, and the whole street heard about it first-hand.
fair spring | It was the first evening without a stove. They lit it all the same, to have something to look at.
winter !snow | It was the coldest week of the year, and {some} people came in just to stand by the stove and look.
It was {date}, a {day}. It has been written on the wall, where it can be seen from the bed.
It was a {day}. Children born on a {day} are said to be patient. The parents are waiting for signs of it.
newyear | The year was only a few days old. So was everything the child was wearing.
leapday =20 | It was the 28th of February. They had hoped to make the 29th.
[=3]
strike | The big bell was wrapped in a blanket for the night.
strike | {At} struck one, although it was four. It has been explained to the inspector.
smallhours | It was three in the morning, like nearly everything in {at}.
smallhours | {At} has {some} spare beds and has offered all of them.
lume | The numerals were glowing, and nobody needed a lamp. {c} has been looking at them ever since.
lume | {c} glows a little. In {at} that is not a cause for concern.
thedate | The date was stamped {few} times, to make sure.
thedate | The Date turned over in the middle of it. There are two birthdays, and the choice has been left to {c}.
harbour | The tea was coming in. Children born on a rising tide are said to be thirsty, and so far that is true.
harbour | {c} was rocked in a cup, as is the custom, with the spoon left out.
flower | The roses opened {few} minutes early, and have denied that there is any connection.
flower | {c} was carried once round the flower bed and shown to each of the hours.
balance | Nobody has had to build a cradle. In {at} the whole ward rocks.
balance | {c} was born on the swing to the left. It is said to make people agreeable.
crumb | {c} smelled of fresh bread at once. In {at} everybody does.
crumb | A crust has been hollowed out for a cot, and is being eaten from the other end.
works | {c} was weighed on the foundry scales, between two castings.
works | The hammer was stopped for a quarter of an hour. Everybody in {at} woke up and asked what the matter was.
curtain | The first cry was a very clean A. The orchestra has tuned to it.
curtain | There was applause through the wall. They thought it was for somebody else, and it was not.
fast | {c} came early, says the Fast party. {c} came late, says the Slow party. {c} has joined neither.
fast | The lever was moved one line towards "slow" for the afternoon, so that it would last.
eleventh | {c} came at the very last minute, which in {at} is called punctual.
eleventh | Everything had been left until the end, and then there was a child in it.
`),Hh=M(`
The first person who has never had a second of their own. {nameA} and {nameB} say that {c} cries exactly on the beat all the same.
`),Yh=M(`
[=9]
{nameC} is born
[=1]
{nameC} has arrived
A child: {nameC}
{nameC} is here
{nameC} has been born
There is somebody new: {nameC}
[=2]
snow | {nameC} has come with the snow
storm | {nameC} has come with the storm
fog | {nameC} has come out of the fog
`);var Gh=M(`
[=5]
At {age}.
At {age}, in {at}.
[=1.5]
{a} was {age}.
They were {age}, and lived in {at}.
{Age} years old.
`),Ph=M(`
Nobody had expected it.
There had been plans for the evening.
The kettle was still warm.
The door had been left ajar, for coming straight back.
There was a book lying open, face down.
Somebody had been going to call round the next day.
There was a list on the table, in the usual handwriting. Everything on it has been bought.
There was bread in the oven, and a neighbour took it out in time.
They had said "see you later", as one does.
It was quick, and everybody else has been slow to understand it.
The lamp was still on.
It was in the middle of a sentence, and everybody knows how it would have gone on.
They had only sat down for a moment.
They had just put their coat on.
Their tea was poured, and somebody drank it later without noticing whose it was.
There was half a letter. It has been posted as it was.
The pan was in the sink, with water in it.
It was between one errand and the next.
They had been talking about the summer.
They had lent somebody a ladder, and were going to ask for it back.
There was a shoe on the last with the nails set out beside it.
Nobody had been ill. Nobody had been told to hurry.
There were two tickets in the pocket of the coat.
They had been humming on the stairs. The neighbour heard it stop.
There was a chalk mark on the calendar for {day}, and nobody knows for what.
`),Ji=M(`
It was the rust.
It was the rust. Somebody sat by the window every day and waved.
It was the rust. They went on asking after the others.
It was the rust, and it did not take long.
It was the rust. The door is open again, and the windows too.
It was the rust. There was always somebody on the stairs, listening.
The rust took them. The neighbours have washed the cups, all of them, twice.
It was the rust. They were not alone.
It was the rust. The last thing they asked was whether the others had eaten.
It was the rust. They had kept their gloves on, so that nobody should worry.
It was the rust. It has been written down with the date and the name, and not with the word "only".
It was the rust. The street had been keeping to the other pavement for weeks, and has crossed over again.
It was the rust. The doctor stayed until it was light.
`),Wh=M(`
They ran down gently, like everything that has been wound well.
They had been slowing down since {season}, and did not mind being overtaken.
They had said good night to everybody by name.
They had gone to lie down for a little.
It was in their sleep, as far as anybody can tell who was awake.
It was in the chair by the window, with the paper.
They had been tired for a while, and had said so without complaint.
They had asked for the curtains to be left open.
They had wound the clock the evening before, as always, and a little further than usual.
They had asked what time it was, and thanked whoever told them.
They had been getting smaller for some time, and lighter, and kinder.
They had asked for soup, and praised it.
It was towards morning, when most people here run a little slow.
They had said that it had been a good day. It had been an ordinary one.
There was somebody with them, and it was very quiet, and then it was quieter.
They had given away their good coat in {season}, and said that somebody ought to be wearing it.
They had stopped at every bench on the way home, and could tell what was to be seen from each of them.
They had asked for the bed to be turned towards the window.
They had said that one should start without them.
It was after breakfast. They had eaten the egg.
They used to nod off in the middle of other people's stories. That evening it was in the middle of one of their own.
They had been letting the others win at cards for a week.
They had said that they were only resting their eyes.
`),Vh=M(`
[=3]
In the register it says "{tradeA}". Underneath, somebody has written: "and very good at it".
They were in the register as "{tradeA}". The line has not been crossed out.
They were "{tradeA}", according to the register. According to the neighbours they were a good deal more.
"{TradeA}" is what they answered when somebody asked, and then they told them about it.
=1.4 kidtrade | The register had them down as "{kidtrade}" all their life. They had never wanted it changed.
[=5]
{mate} had been married to them for {wedfor:year}. There was a way of shutting the door that only the two of them had.
They were married to {mate} for {wedfor:year}, and never got to the end of the conversation.
{mate} still says good night.
{mate} has set the table for two, and has left it like that.
{mate} was holding their hand, and was asked whether they would like to sit down. They were sitting down.
{mate} has moved over to the other side of the bed, where it is still warm.
{first_} had gone {firstyears:year} before. The second cup has been put back beside the first one.
{first_} had died {firstmonths} months before. They had said that they would not be long.
They had outlived {first_} by {firstyears:year}, and told them the news every evening.
{first_}, who died {firstyears:year} ago, had said: "I will go ahead and keep you a seat."
{Kidsleft} children came. When it was over, one of them stayed to wash up.
{Kidsleft} children have divided the {few} good plates, and each of them wanted one of the others to have more.
{onekid} has the key, and goes there in the evenings to air the room.
{onekid} has the same hands. People have been shaking them all day.
There are {grand2} grandchildren, and every one of them was the favourite.
{Grand2} grandchildren were allowed to stay up.
manygrand =7 | The {grand} grandchildren walked in front, in order of size, and nobody had told them to.
grand | They had taught a grandchild to whistle. One can hear it from the street.
[waker =1.6]
They remembered the Waking. They said that the first thing they noticed was somebody else noticing.
They were {wakeage} at the Waking, and never quite got over the fact that one can sit down.
wakebaby =4 | They were in somebody's arms at the Waking, and it was all told to them later.
stayed | Before anybody woke, they were {secA} past the hour. They never wanted to be anywhere else.
stayed | They had been {secA} past the hour from the beginning, and never once been late.
[]
stayed aged | They never lived anywhere but in {at}, and gave directions to everybody else.
=3 | They had come over the rim from {came}, and always said that it was only for the summer.
=3 | They had come out from {came}, and never once turned round to look at it. They knew what it looked like.
[old =1.2]
They had stopped counting at seventy, and let the others count.
They had been told years ago to take things slowly, and had been offended about it ever since.
They had been to nearly everybody's wedding, and could say what there had been to eat.
They had already written the labels, so that everybody would get the right thing.
veryold | They had outlived {few} doctors and always spoke of them kindly.
veryold | They could remember what had been there before nearly everything.
hundred =6 | Asked how one gets to be so old, they used to say: "Not on purpose."
[]
They always held the door, and nobody ever saw them wait to be thanked.
They knew the name of every child in the street, and of most of the cats.
They had an opinion about soup, and it was the right one.
They had always been going to write it all down.
They could not walk past a crooked picture.
They had a way of saying "well" that settled things.
They never got to the end of a cup of tea. There was always somebody at the door.
They had kept every letter, and had answered most of them.
They gave away more umbrellas than they ever owned.
They wrote small, to save paper, and pressed hard, to be sure.
They could whistle with two fingers, and only did it when a child had got lost.
They lent out everything they had, and could say where all of it was.
Whoever was late could be sure that they were later.
They used to wave at windows even when nobody was standing there, in case.
middle | They were in the middle of everything.
middle | They had been going to do the attic.
middle | There was always somebody sitting on their stairs, waiting to ask them something.
`),jh={rest:"slept",work:"worked",eat:"cooked",talk:"listened",wander:"walked",look:"saw things",pray:"prayed",tinker:"took things apart",build:"laid a stone",teach:"explained things",dance:"danced",protest:"complained"},zh=M(`
[left =1.6]
{Left} people stood at the edge.
{Left} coats hung in the hall that evening.
{Left} people now make the soup a little differently.
{Left} people walked home together and took the long way.
{Left} people have each kept one button.
{Left} people sat closer together than there was any need to.
{Left} people know that laugh from the inside.
[free =0.9]
The second is free now, and nobody has sat down in it yet.
The second is still warm.
For one tick an hour it is quieter now.
The second hand goes over it a little more softly, people say. It is also possible that people listen more.
{sec} past the hour has been swept, and the lamp in it left on.
At {sec} past the hour somebody in the street stops talking for the length of it.
[]
The lamp by the door has been left on.
The chair has not been moved.
The neighbours are watering the plants.
The coat is still on its hook.
aged =1.5 | The spectacles are on the windowsill, folded.
Somebody winds the kitchen clock in the evenings, at the usual time.
Somebody has swept the stairs every morning since. It is not known who.
{Few} pots of soup were left on the step, and nobody has asked for the pots.
The cup is still at the front of the shelf.
Nobody said much, and everybody stayed.
The bakery kept a loaf back, as on every {day}, and then remembered.
The seat by the window is being kept, although nobody has asked for it to be.
A window was opened, as is done here.
Their handwriting is still on the jars.
aged =1.5 | The walking stick is by the door, on the side where it always was.
Somebody told a story about them, and then somebody else did, and then it was morning.
People have begun to say things the way they used to say them.
The bed has been made. The slippers have been left where they were.
People still turn round when that name is called.
The garden chairs have been brought in, by somebody, as they always asked.
There is a mark on the door frame at the height of their hat, and it is not going to be painted over.
Everybody has been told to take something home. Most of them took the same thing, a spoon.
The path to the door is still trodden.
A light was put on the water, and {some} people watched it until it had gone round the corner.
The street was asked to be quiet for a minute, and forgot to stop.
Somebody has finished the knitting.
The shutters were opened again on the fourth day.
They had left everything tidy, and it made people cry more than anything else.
The pigeons still go to that window first.
Nobody has liked to use the good scissors.
There was a hum they had, on the stairs. One notices it now.
[=2]
snow | It had snowed, and the whole street was quiet by itself.
snow | It snowed all day. Nobody swept, so as not to hurry it.
rain | It rained, and nobody put up an umbrella.
rain | It rained, and people stood in it and did not go home.
fog | It was foggy, and the lamps were left on all day.
wind | Towards evening the wind dropped.
storm | There was a storm in the night, and in the morning it was very clear.
fair | It was a beautiful day. Everybody said so, and was sorry to have said it.
fair summer | The windows were open, and one could hear the whole street being gentle.
fair spring | It was the first warm day. The chair had already been put out.
winter | The stove was kept in all night, for company.
autumn | The evenings are getting longer, and people have been coming round with lamps.
[=1.6]
strike | The bells of {at} struck once and were held.
smallhours | In {at} they say good night to people, not goodbye.
lume | In {at} the numerals were a little brighter that night. They say that they always are.
thedate | The date in {at} was turned by hand that day.
harbour | The cups in {at} were left upside down until the evening, as is the custom.
flower | One of the roses in {at} opened at an hour that is not on the plan.
balance | They let {at} swing once without a sound.
crumb | In {at} there was one loaf left over in the evening, and it was not sold.
works | In {at} the hammer missed one beat, on purpose.
curtain | In {at} one row of seats was left empty.
fast | Both parties in {at} walked at the same pace that day.
eleventh | For once, everybody in {at} was early.
out | From {at} one could see the lamps in the city, and somebody had put one there too.
[]
Somebody has kept their place in the queue at the bakery, and nobody has said anything.
The gate still squeaks. It has been decided not to oil it.
Nobody has changed the name beside the bell.
The people next door still knock on the wall at nine, as they always did.
The calendar has not been turned.
Somebody has gone on fetching the bread that had been ordered.
One sees now how much they used to carry for other people.
People who had never met have been greeting each other at the door.
Their jokes are being told by people who cannot tell them.
Somebody watered the whole garden, and the weeds as well.
The jam will last until spring. It is being eaten slowly.
There is a dent in the cushion, and nobody has shaken it out.
People have been bringing back things they had borrowed, and nobody has wanted to have them back.
In the evening somebody else lit the lamp, at the right time, and the street breathed out.
Nobody has sat down at that end of the table.
All the clocks in the house were wound, so that it should not be too quiet.
Somebody said the name aloud, once, in the evening, just to have said it.
The recipe has been found. It says: "as usual".
Everything that they had mended is still holding.
Somebody sweeps their half of the pavement as well.
The neighbours have agreed that they had been right about the drains all along.
The house was open to everybody for three days. In the end the door was simply taken off its hinges.
The kettle was put on by whoever came in, and it was never cold.
Nobody has erased what they had chalked on the kitchen slate. It says "back soon".
They had promised somebody a cutting from the geranium. It has been delivered.
The road was longer than usual, and everybody was glad of that.
There were more people than chairs, and nobody sat down.
Somebody had brought the wrong coat home, and has not given it back yet.
[aged =1.5]
Their hand at cards is still being dealt.
The calendar with the large print has everybody's birthday in it.
People still speak up when they go past the window.
The slippers are under the bench, side by side.
The blanket on the armchair still smells of peppermint.
They had put labels on all the keys. One of them says "not important", and nobody has thrown it away.
The step by the door is worn down on one side, and everybody knows by whom.
There is a peppermint in every pocket of the coat.
The armchair went to somebody who had to promise not to have it re-covered.
They had always walked in the middle of the pavement. People still leave the middle free.
The bench in the sun has been left empty in the mornings.
`),qh=M(`
Before the first birthday. The cot has been left where it is.
Before the first birthday. The street speaks quietly, and does not know when to stop.
Before the first birthday. Everybody had already learnt the name.
Before the first birthday. There is a pair of socks on the line, and nobody has taken it in.
Before the first birthday. {Few} pots of soup were left on the step, without a word.
Before the first birthday. The lamp in the small room is lit every evening.
Before the first birthday. There is a line on the door frame, very low down, and it will stay there.
Before the first birthday. The parents have been told that they can come to anybody, at any hour, and that nobody will be asleep.
Before the first birthday. All the shutters in the street stayed open that night.
Before the first birthday. The knitting was finished all the same, and has been given away with both hands.
Before the first birthday. The whole house had learnt to walk on tiptoe, and still does.
Before the first birthday. The song was sung through to the end.
`),Zh=M(`
talking | {Age:year} old. There are drawings on the door, and they are going to stay there.
schoolkid | {Age:year} old. The school has left the chair where it was.
{Age:year} old. That night there was a lamp in every window of the street.
{Age:year} old. The small boots are still by the door.
{Age:year} old. The other children have each left something on the step, and all of it was their best.
{Age:year} old. The lines on the door frame stop there. Nobody is going to paint it.
{Age:year} old. Nobody in {at} has closed their shutters. It is a way of staying up together.
talking | {Age:year} old. The kite was let up once more, and the string was let go.
{Age:year} old. The bed has been made, with the rabbit in it.
{Age:year} old. The bell in {at} was not rung that day. Everybody knew what time it was.
schoolkid | {Age:year} old. In the school they still leave the pause where that name comes.
talking | {Age:year} old. There was a question they always asked. People have begun to answer it, aloud, in the street.
free | {Age:year} old. For one tick an hour the whole of {at} is quiet.
{Age:year} old. The night light has been left in the window, for any child who may be passing.
schoolkid | {Age:year} old. The skipping rope has been hung up in the yard, where anybody can take it.
schoolkid | {Age:year} old. They had only just learnt to whistle. The whole street is practising.
schoolkid | {Age:year} old. There is a game that nobody in {at} is playing at the moment.
schoolkid | {Age:year} old. The other children have asked whether one may still say the name. They were told: as often as you like.
`),Xh=M(`
At {age}. There were things lying about that had only just been begun.
At {age}. Their friends have stood outside the house every evening since, and say nothing, and come again.
At {age}. The skates are still hanging on the nail.
At {age}. They had been going to say something on {day}, and several people think that they know what.
At {age}. There is music on that floor in the evenings, very low. It is the parents, playing the wrong songs.
At {age}. The door they used to slam has been left open.
At {age}. They had just grown out of their coat again.
At {age}. The others still save them a place on the wall.
At {age}. Their half of the room has been left untidy, exactly as it was.
At {age}. There was a list of things to be done first thing in spring.
At {age}. Somebody has gone on with the diary: what the weather was, and who had been.
At {age}. Nobody in the street has whistled since. That was theirs.
At {age}. A great many people have only now heard how much they were liked by one another's children.
under17 | At {age}. In the register the line for the trade is empty. Somebody has drawn a small star there.
under17 | At {age}. The school was closed for the day, and everybody came all the same.
`);var _h=M(`
[=3]
{At} says no to {thing}
[=1]
{At} does not want {thing}
{At} will do without {thing}
No {kind} for {at}
{At} has voted against {thing}
There will be no {kind} in {at}
`),$h=M(`
{nameA} had proposed it.
It was {nameA}'s idea.
{nameA} had asked for it.
{nameA} had brought a drawing.
{nameA} had brought a model, made of bread.
{nameA} had already cleared a place for it.
{nameA} spoke for it, standing on a chair.
{nameA} had thought it would be obvious.
{nameA} had been round to every house about it.
{nameA} had written it on a slip of paper and passed it to the front.
{nameA} had stood up, sat down again, and then stood up after all.
{nameA} spoke for it. It took {odd} minutes, and one could tell that it had taken weeks.
{nameA} had put up a notice. It had a drawing on it, and little strips to tear off.
{nameA} had marked it out on the ground with string.
{nameA} had only wanted to ask.
{nameA} had said it so quietly that it had to be read out.
{nameA} had wanted one since childhood.
{nameA} had worked out what it would cost, and then said it very quickly.
{nameA} had mentioned it once at a wedding, and been told to put it in writing.
{nameA} had come with a folder.
{nameA} spoke for it, and brought a witness.
{nameA} had dreamt of it and drawn it before breakfast.
{nameA} had promised to do most of the work.
{nameA} had even brought the first stone.
It had been {nameA}'s turn to propose something.
Somebody had to propose something. It was {nameA}.
The proposal came from {nameA}, and so did the biscuits.
asked | {nameA} had proposed it. It is not the first time that {a} has proposed something.
asked | {nameA} again.
asked | {nameA} had proposed it, and has a chair of their own at the town hall by now.
{nameA}, who is {ageA}, had proposed it.
{nameA} had proposed it, at the age of {ageA}, and for the first time without notes.
{nameA}, who is {ageA}, had stood up for it, and remained standing.
aged_ | {nameA} had proposed it. They are {ageA}, and would like to see it.
young_ | {nameA} had proposed it. They are {ageA}, and would have to live with it longest.
{nameA}, "{tradeA}" in the register, had proposed it.
{nameA} had proposed it. The register has them down as "{tradeA}", so nobody can say that there was no warning.
{nameA} had proposed it. They are "{tradeA}" by the register, and politics is only a hobby.
rain | {nameA} had proposed it, in a wet coat.
snow | {nameA} had proposed it, and people listened, because it was warm in there.
`),Ki=M(`
[=1.4]
{Yes} in a hundred were for it.
For it: {yes} in a hundred.
It got {yes} votes in a hundred.
{Yes} in a hundred said yes.
{Share} were for it.
{Share} wanted it.
{Share} said yes.
It was counted twice: {yes} in a hundred.
There were {yes} in a hundred for it, and {against} in a hundred looking at the ceiling.
[won =1.4]
{Yes} in a hundred were for it, and the others helped with the chairs.
{Against} in a hundred were against it. They would like that to be remembered.
It was carried with {yes} in a hundred.
narrow | It was carried by a whisker: {yes} in a hundred.
narrow | {Yes} in a hundred were for it. They asked for a second count, and it was the same, and then there was soup.
!narrow | It was carried, with {yes} in a hundred, and hardly anybody had to be persuaded in the corridor.
landslide | {Yes} in a hundred were for it. The others had not understood the question.
landslide | {Yes} in a hundred were for it, some of them with both hands.
[refused =1.4]
Only {yes} in a hundred were for it.
Only {share} were for it.
{Against} in a hundred were against it.
{Yes} in a hundred were for it. It would have needed fifty.
close | {Yes} in a hundred were for it. That is a pity, or a relief, depending on whom one asks.
close | So close: {yes} in a hundred.
close | It was {yes} in a hundred for and {against} against, and for a moment everybody looked at the door, in case somebody was still coming.
crushed | {Yes} in a hundred were for it, and that includes {a}.
crushed | {Yes} in a hundred. {a} had hoped that it was the other column.
[plain_ =1.4]
Everybody was asked, and {yes} in a hundred put up a hand.
{Yes} in a hundred hands went up.
Hands were counted: {yes} in a hundred.
{Share} put up a hand.
A show of hands: {yes} in a hundred.
[!plain_ =5]
Decided by {ruler_}, {manner}: {yes} in a hundred were for it.
{Yes} in a hundred were for it. Decided by {ruler_}, {manner}.
It was put to {ruler_}, {manner}, and {yes} in a hundred were for it.
Decided by {ruler_}, {manner}. {Share} were for it.
[=1.4]
The count was {yes} in a hundred, and nobody asked for it to be done again.
{Yes} in a hundred thought so too.
{Yes} in a hundred were with {a}.
{Share} were with {a}.
{Yes} in a hundred liked the idea.
{Yes} in a hundred stood up for it, some of them on chairs.
It was read out: {yes} in a hundred in favour.
The slate says: for it {yes}, against it {against}. It has been hung up.
The sum was done on the tablecloth: {yes} in a hundred.
{Yes} in a hundred were for it, and one of them was only stretching.
It was put to the vote after supper: {yes} in a hundred.
It was put to the vote before supper: {yes} in a hundred.
[refused =1.4]
It got {yes} in a hundred, and a round of applause for the drawing.
{Yes} in a hundred were for it. The others already had their coats on.
{Against} in a hundred thought that it could wait.
{Yes} in a hundred were for it, and they were all sitting together.
{Yes} in a hundred were for it. {a} knows every one of them by name now.
It came to {yes} in a hundred. {a} counted again on the way home.
{Yes} in a hundred were for it, and nobody was unkind about it.
{Yes} in a hundred were for it. The others said that it had nothing to do with {a}.
There were {yes} in a hundred for it, and rather more who would have liked to see it, somewhere else.
[won =1.4]
{Yes} in a hundred were for it. By the evening it was a good many more.
{Yes} in a hundred were for it. The rest would like to be told when there is cake.
{Share} were for it. The spades had been brought along already.
With {yes} in a hundred it was carried, and so was {a}, once round the hall.
{Yes} in a hundred were for it. {a} had been prepared for anything but that.
{Yes} in a hundred. There was a silence, and then somebody went to fetch a shovel.
`),el=M(`
[=2]
{a} has asked for the drawing back.
{a} took it well, and has been seen measuring the place again.
{a} says that it is only a no for now.
{a} has rolled up the drawing and put it with the others.
{a} is said to be building a small one at home.
{a} wants to know who the others were. It has been explained that they were the others.
The drawing is being used as a tablecloth.
It has been put on the list. The list is considered a monument in itself.
Everybody agreed that it had been a nice idea, in the tone in which one says that.
There was a pause, and then there was cake.
Somebody asked who was going to dust it.
The place has been left free, in case.
"Next year," people said, as one says "bless you".
[=6]
close | It was {few} people short. They are being looked at.
close | Two people had fallen asleep. Both of them say that they would have been for it.
close | It was so close that it had to be counted twice, and the second time it was closer.
crushed | {Yes} in a hundred were for it, and most of those are related to {a}.
crushed | Not even the drawing seemed convinced.
crushed | {a} asked for a second count. It was worse.
[=3.4]
r0 | The oldest said that there had been one before, and that it had not helped.
r0 | The oldest remembered what became of the last one, and told it, from the beginning.
=1 r1 | Everybody decided, and nobody will admit to it.
r2 | The lot was drawn, and then drawn again, because nobody had liked the first one.
r2 | The lot said no. {a} has asked to see the other lots.
r3 | Whoever is most upset decides. There had been some competition.
r3 | It was decided by whoever was most upset, and by the end that was {a}.
r4 | The bakers pointed out that one cannot eat it.
r4 | The bakers asked where the flour was supposed to come in.
r5 | Twelve people were drawn from a hat. One of them had only been looking for their hat.
r5 | One of the twelve people from the hat has asked whether they may go back in.
r6 | The children asked whether one would be allowed to climb on it. On hearing the answer they voted no.
r6 | The children wanted to know whether it would be there before supper.
r7 | Whoever has built the most decides, and has a bad back.
r8 | Nobody decides there. Nobody was quite firm about it.
r8 | Nobody was against it, but then nobody decides.
r9 | The last person to arrive decided, and had not heard the question.
r9 | The last person to arrive had only come about the smell of soup.
r10 | The richest person decided, and it would have been in front of their window.
r11 | The best listener decided, after hearing everybody. It took {few} days.
r11 | The best listener heard everybody out, and then heard {a} sigh, and was sorry, and said no.
r12 | The machine was asked. It had worked out the answer before the question was finished.
r12 | The machine gave the result to {few} decimal places, and somebody asked it to say it more kindly.
[=2]
m0 =1 | There were more hands than people. This has been put down to enthusiasm.
m0 =1 | One person had put up both hands and was asked which of them counted.
m1 | It was done in writing. On the back of {few} of the slips there were recipes.
m1 | One slip said "maybe". It has been framed.
m2 | It was decided by shouting. The next ward has voted as well, without meaning to.
m2 | It was decided by shouting, and {a} has a small voice.
m3 | It took {few} hours of silence. Then somebody's stomach rumbled, and that was counted.
m3 | It was decided by silence, and {a} could not keep it up.
m4 | It was decided over soup. There was a second helping, and so there was a second count.
m4 | The soup was better than the proposal.
m5 | They walked to one side of the bridge or the other. The bridge leaned, and that was the result.
m5 | {few} people stayed in the middle of the bridge and enjoyed the view.
m6 | The "no" had the better tune.
m6 | It was sung both ways. In the second verse the "yes" came apart.
m7 | It was the first of the month, and there was nothing else to decide.
m8 | It was drawn on the ground first, full size. People walked round it once and went home.
m8 | It had been drawn on the ground, and then it rained on the ground.
m9 | It was decided once, and never again, so there is no use in asking.
[=2.4]
shrine | There is a shelf already, somebody said.
shrine | It was thought that one can kneel in the kitchen just as well.
shrine | Nobody could agree on what one should be sorry for in it.
temple | It would only have been one more place in which to be quiet.
temple | Somebody asked what it was for, and somebody else asked them to lower their voice.
temple | The echo had been planned, and the rest had not.
hand | It was felt that one hand is quite enough.
hand | It would have pointed at somebody's window.
hand | The fingers were too expensive.
tower | It was thought to be high enough here already.
tower | Somebody asked who would have to go up.
tower | The people who live downstairs were against it, and there are more of them.
school | The children had been told about it beforehand, which was a mistake.
school | Everybody was in favour of learning. The difficulty was the mornings.
school | It turned out that nobody wanted to be the one who knows.
stage | Somebody asked what was wrong with the street.
stage | It was feared that there would be speeches.
stage | {few} people had already begun to rehearse, and it was that which decided the matter.
market | There was a falling-out over where the onions would go.
market | It was pointed out that everybody sells the same thing, and that it is soup.
market | They would rather go on borrowing.
gate | Somebody pointed out that there is no wall.
gate | It could not be settled which side would be the outside.
gate | Somebody asked who would have the key, and that was the end of it.
bridge | It was asked what there is on the other side. Nobody had been.
bridge | Somebody pointed out that there is nothing underneath.
bridge | The other side had not been told.
stair | It was asked where it would lead. There was a pause.
stair | Everybody was for going up. Nobody was for coming down again.
stair | The older people had come early.
garden | Nobody wanted to be the one to tell the seeds.
garden | Somebody asked what it does in the winter.
garden | It was felt that one pot was a start, and that the start was enough.
machine | Nobody could say what it was for, least of all the drawing.
machine | It was switched on for the committee. The committee has asked for a new table.
machine | The drawing had more wheels than the ward.
mill | The noise was mentioned {odd} times.
mill | It was asked what it would grind. "In time, everything," said {a}. That did not help.
mill | The wind had not been consulted.
port | There is no water. This was raised.
port | Somebody asked what would be arriving. {a} said that one never knows, and that was just it.
port | Everybody liked the idea of the lamps, and nobody liked the idea of the smell.
beacon | It was feared that somebody might see it.
beacon | It was feared that something might come.
beacon | {few} households sleep facing that way.
mind | It was feared that it might ask something.
mind | They would rather do their own wondering.
mind | Somebody asked who would be blamed if it was right.
[=5]
small | It was so small that several people voted without having found it on the drawing.
small | It would have been the size of a cupboard. One person was in favour of a cupboard.
large | The drawing did not fit into the room, and that settled it for some.
absurd | It would have stood in the light of three wards. Two of them had sent somebody.
absurd | It was asked where everybody else would go.
[=2]
snow | It was snowing, and people wanted to get home.
rain | It rained. Under the umbrellas nobody could see who was voting.
fog | There was fog, and some of the hands were only counted later.
wind | The wind took {few} of the slips. They were counted as undecided.
storm | There was a storm, and "no" is shorter.
summer | It was too warm to be in favour of anything.
winter | It was agreed that one would talk about it again when one could feel one's feet.
[=1]
m0 =1 | Some put up a hand and used it to scratch their head.
m0 =1 | The hands went up slowly, and came down quickly.
m0 =1 | One hand stayed up afterwards. Its owner had fallen asleep.
m0 =1 | There was a moment when everybody was looking at everybody else's hands.
r1 =1 | Everybody was asked. Some had to be woken for it.
r1 =1 | Everybody decides there. It is quick if it is a no.
It was a friendly no, and it came with a slice of cake.
{a} had practised a speech. They held it all the same, on the way home.
Nobody wanted to be the first to say so, and then everybody was.
{Few} people voted in favour out of sheer liking for {a}.
The drawing was passed round, and came back with a ring from a coffee cup.
{a} asked what would have to be different. "The {kind}," said somebody.
It was felt that one should first finish what one has begun, whatever that was.
The question of who would clean it came up. It was not a long meeting after that.
{a} said that they would live to regret it. They said that they would like that.
It was agreed that it was a matter for another day, and all the days have been given out.
Everybody said how well it was drawn.
There is a drawer for such things at the town hall. It has recently been enlarged.
Somebody had voted twice, and against it both times.
{a} walked home round the place where it would have stood.
The people at the back had thought that it was about something else, and were against that.
{a} has been given a biscuit and a handshake.
It is being said that it was the wrong moment. The right moment was in spring.
Somebody pointed out that one can see it quite well in one's imagination, and that there it does not have to be painted.
{a} thanked everybody, and has begun to thank them a little more slowly.
"But it was free," said {a}. That had made everybody suspicious.
[=2.2]
machine | It was asked whether it would be loud. {a} said: not for long.
machine | Somebody wanted to know what happens if one puts a hand in. {a} had hoped that nobody would ask.
machine | It would have done the work of {some} people. The {some} people had come.
machine | The model caught fire, very neatly, in the middle of the table.
machine | {a} said that it would run by itself. It was asked where to.
machine | There was a lever on the drawing with "do not" written next to it.
machine | It was felt that one has enough to do with the things that already work.
machine | Everybody wanted to know what it does. {a} said that this would be known once it was doing it.
machine | It would have needed oil, and somebody to love it.
machine | A child asked whether it would be sad when it is switched off. After that nobody wanted to be responsible.
machine | It had a very fine wheel at the front which, on inquiry, was for the look of it.
machine | They had been told what it saves. They would like to know where that is kept.
school | The teacher would have had to come from outside, and the outside had been asked and is busy.
school | The children promised to learn it all at once, if they were given the building for a den.
school | It was pointed out that one had got through without one, and there was a pause in which everybody thought about that.
school | They could not agree on what one ought to know. The list began with "swimming".
school | Somebody asked who would milk, sweep and fetch in the mean time.
school | There would have been a bell. There are people who have moved here because of the quiet.
school | A sum was put on the board, to show what it would be like. It is still there.
port | The drawing had seagulls on it. Somebody asked where those would come from.
port | It was asked how deep it would be. {a} said: how deep do you want it.
port | There was a good deal of feeling for it, and no water.
port | {Few} people have been standing on the edge since then, looking out, in case.
port | Somebody asked for the name of a single ship.
port | The anchor has been bought already. It is in {a}'s garden.
mill | It was asked whether it could be turned off at night. It was asked by everybody who lives there.
mill | {a} had left out the wind on the drawing. They said that it was meant.
mill | Somebody was afraid for the geese.
mill | People liked the sails. It was suggested that one should build only the sails.
mill | It would have stood between the sun and {few} breakfasts.
garden | It was asked who would water it, and everybody looked out of the window.
garden | It would have attracted birds, and nobody here speaks bird.
garden | Somebody remembered a garden from a dream, and said that it had been quite a lot of work.
garden | There was a vote on tulips or beans first, and after that nobody was speaking.
garden | "And where would one park the pram?" asked somebody, and that was the end of it.
stage | Everybody wanted to be in it, and nobody wanted to look.
stage | They had asked what would be played. {a} had said: you.
stage | It was put to them as a drama in five acts. They left in the third.
stage | Somebody said that there was enough of that at home.
stage | The curtain would have been red. There had been hopes for blue.
bridge | It was pointed out that one can shout across.
bridge | Somebody measured it with a string, and the string was too short, and that was taken as a sign.
bridge | There are people on the other side whom one would then have to invite.
market | Somebody wanted to know who would sell and who would buy, and one half looked at the other.
market | It was asked what the awnings would be like, and the evening was over.
market | {a} had brought onions, as a foretaste. They were bought at once, and then nobody needed a market.
stair | Somebody counted the steps on the drawing aloud, and by the end everybody was sitting down.
stair | It was proposed to begin with a landing.
tower | {a} said that one would see everything from up there. That was what people were afraid of.
tower | The wind was asked, by means of a handkerchief.
temple | There would have been room for everybody. It was asked who that was.
shrine | It turned out that everybody already has one, on a shelf, behind the tea.
`),Hi=M(`
[y_you =1]
It is for you. They have only ever seen one of your hands, and have built that.
It is for you, whoever you are. They hope that it is about the right size.
It is for you. They were not sure about the thumb.
It is for whoever it is up there. One waves back, as far as one is able.
[y_faith]
For {forfaith}, who have been meeting in a kitchen.
For {forfaith}. They had been praying in {few} separate sitting rooms, and one could hear it through the walls.
For {forfaith}. So far they have had to put the chairs back every time.
For {forfaith}, who had outgrown the cellar.
[y_dead]
For {dear}, who is missed.
For {dear}. The chair had not been enough.
For {dear}. Nobody had to explain why.
For {dear}, so that one can go there.
[y_rust]
For those the rust took.
For those the rust took. There is room for all of the names.
For those the rust took. It is going to have a bench, and be out of the wind.
[y_news]
For people in the larger world whom nobody here has met.
For people a very long way outside. It will face that way.
For people they have only read about. It was not much of a discussion.
[y_see]
{proposer} would like to see farther.
{proposer} says that there must be more of it.
There is something behind the edge of the desk, and {proposer} would like to know what.
{proposer} went up on the roof, and it was not high enough.
[y_young]
There are children everywhere, and somebody ought to tell them things.
The children have been asking questions, and the grown-ups have run out.
There are more children than laps.
The children had begun to teach one another. It was thought better to step in.
[y_joy]
There has been singing in the streets, and it might as well have a roof.
Everybody has been in a good mood for weeks, and it was felt that something ought to come of it.
People have been dancing in the bakery queue. It holds things up.
[y_trade]
So that one need not go to four doors for an onion.
So that one can hear everybody's prices at the same time.
Somebody had {few} chairs and no table, and across the street it was the other way round.
[y_green]
{proposer} misses trees, though there have never been any there.
{proposer} has a seed, and would like to know what it was going to be.
{proposer} said the word "green", and everybody went quiet.
Everything there is enamel. {proposer} would like something that gives a little.
[y_bread]
So that there will be bread.
There has been too little bread for too long, and it was not much of a debate.
So that nobody has to say any more that they have already eaten.
[y_pride]
So that one can tell where one is.
The next ward has one.
So that visitors have something to stand in front of.
So that there is something to say after "and here we have".
[y_home]
So that one can get back.
So that one can see from far off that somebody is up.
For those who come home late, and for those who have only ever left.
[y_peace]
Because of the peace with {peacewith}.
Because of the peace with {peacewith}. Both sides are bringing stones, and nobody is counting them aloud.
The peace with {peacewith} is holding, and somebody would like to be able to lean on it.
[y_near]
To make the far side the near side.
Because it takes an hour to wish somebody a good morning.
{proposer} has a friend over there, and bad knees.
[y_idea]
It is the {bigidea}, only larger: {bigidea_}.
It is {abigidea} one can walk about in: {bigidea_}.
Everybody has {abigidea} at home. {proposer} wanted to know what happens if one does not stop there: {bigidea_}, for everybody at once.
[y_far]
For going away. Nobody has said where.
So that one could leave. Most people say that they would not, and have asked to see the plans.
For whoever would like to go farther than one can see.
[y_seen]
So that somebody very large might notice.
So that it can be seen from up there. It has been drawn from above, by guesswork.
In case somebody is looking for them.
[y_ask]
To ask it everything.
There were questions left over, and nobody left to ask.
Because everybody here has always wanted to know what somebody else would say.
[y_idea]
{proposer} had one of these at home, {abigidea}, and did not see why it should be so small.
There is hardly a pocket without {abigidea} in it, and now {proposer} would like to climb into one: {bigidea_}, for the whole ward.
{proposer} has measured {abigidea} and multiplied everything by a hundred. It is still {bigidea_}.
It is {abigidea}, but one that needs a foundation. That is to say: {bigidea_}, with a door in it.
It is {abigidea} for people who have lost theirs: {bigidea_}, and too large to be mislaid.
They wanted something that everybody has, only for everybody. So it is {abigidea}: {bigidea_}.
{proposer} asked what would happen if {abigidea} were as big as a house. The answer was: that would be {bigidea_}, as big as a house.
[y_faith]
For {forfaith}. They have promised to keep the singing to one side of it.
For {forfaith}. The others voted for it as well. They would like their staircase back.
For {forfaith}. It was asked how large. They said: with room for one more.
[y_dead]
For {dear}. There is nothing to be decided about it except where the bench goes.
For {dear}. Somebody had begun to put a lamp out every evening, and then it was {some} lamps.
For {dear}, because one kept looking round for them.
[y_young]
There are so many children that they have begun to govern themselves.
A child had asked what is behind the sky, and was told: eat up. It was felt that one could do better.
[y_bread]
The flour is there. What is missing is everything between the flour and the bread.
Everybody has been hungry once. Nobody has to be told what it is for.
[y_trade]
So that people meet who have something and people who are looking for exactly that.
People had been selling out of the window. There were accidents with pumpkins.
[y_green]
{proposer} has been watering a crack in the pavement for a year, and there is something in it.
[y_far]
There is somewhere else. Nobody has been there, and that is the reason.
[y_home]
Because one sees every light from out there except one's own.
[y_joy]
People had been laughing without anywhere to go with it.
[y_rust]
For those the rust took. The names are to be put where one can reach them with a hand.
`),tl=M(`
[=5]
{itsname}.
[=1]
It is going to be called {work}. That is finished already.
The name is {work}. There is nothing else of it yet.
{itsname}, and has a rope round it.
{work}, it says on the board. The board is the best part so far.
They have agreed to call it {work}. It took longer than the vote.
landslide | {itsname}. {Few} people have already asked whether it is open.
narrow | {itsname}. Those who were against it have asked for a window that looks the other way.
{itsname}, says the drawing. The drawing is signed, and has gravy on it.
{Work}. That is going to be the name, and it has been said aloud a few times, to see whether it holds.
{itsname}. There are {odd} opinions on how one pronounces it.
{itsname}. The first stone was laid three times, because everybody wanted to have seen it.
{itsname}. {Lots} people have put their names down for shovelling. {Few} have come.
{itsname}. The hole is already being visited.
{itsname}. Somebody has asked when it will be done, and there was laughter.
{itsname}. The name was the shortest part of the discussion.
{itsname}. {Few} people have already got it wrong.
{itsname}. Somebody has carved it into the first stone, with one letter too many.
{itsname}. It has been entered in the map, in pencil.
{itsname}. There is a fence round it, with holes at three different heights.
{itsname}. The children have been told that it is not a sandpit.
{itsname}. The spade that began it is in a glass case. They are digging with the others.
{itsname}. A goose has moved in.
{itsname}. Everybody who goes past gives advice.
{itsname}. It will be ready in spring. It has not been said which spring.
{itsname}. The ground is softer than had been thought, and so is the treasurer.
{itsname}. People have begun to meet "at the hole".
{itsname}. There is a bench there already, for those who like to watch.
{itsname}. On the first day they found a spoon. It has been handed in.
{itsname}. One of those who were against it has lent them the best wheelbarrow.
{itsname}. They began before breakfast, so that nobody could change their mind.
{itsname}. The ladder is there. What it will lean against is to follow.
{itsname}. {a} turned the first spade, and has not given the spade back.
{itsname}. It is marked out in string, and it is wonderful what one can see in string.
{itsname}. Somebody has already carved a heart into the scaffolding.
rain | {itsname}. It rained into the hole, and for one evening it was a lake.
snow | {itsname}. The ground is frozen. They have lit a fire on it, and are talking to it.
`),ol=M(`
[=4]
{At} begins {thing}
[=1]
{At} is going to have {thing}
Work has begun on {thing} in {at}
{At} has decided to build {thing}
{At} digs a hole. It is for {thing}
`),al=M(`
[=6]
{work} is finished
[=1]
{work} is open
{work} has a roof
{At} has finished {work}
long =3 | {work} is finished after all
`),nl=M(`
[=5]
{Size} {kind} in {at}. {Took}, {hands:pair} of hands.
[=1.4]
{Size} {kind} in {at}, by {hands:pair} of hands. It took {took}.
{Hands:pair} of hands and {took}: {size} {kind}, in {at}.
There is {size} {kind} in {at} now. It took {took} and {hands:pair} of hands.
`),il=M(`
[liked =2]
People take their visitors there.
Somebody has already proposed on the steps.
On the first evening nobody went home.
It is on the biscuit tins.
The people who built it still come by on Sundays and touch the wall.
Children draw it without being asked.
People who live opposite have turned their beds round.
One goes a little out of one's way to go past it.
Nobody can remember having been against it.
It has been leaned on by everybody, and holds.
On the first day the door was opened {lots} times, for the sound of it.
The scaffolding was carried off by people who wanted a piece of it.
[meh =2]
One gets used to it.
It is larger inside than it was meant to be.
People arrange to meet in front of it, and then go somewhere else.
It leaks, but in an interesting place.
The door sticks. It is part of the experience.
Opinions are divided, mostly by where one stands.
It looks better from the {numeral} o'clock side.
It was praised for being finished.
Everybody has asked what it cost, and nobody what it is for.
It is being called "the new one", and probably always will be.
[disliked =2]
Most of them cannot stand it.
It is said to look better in the rain.
Nobody will admit to having voted for it.
It is used as a warning to architects.
The pigeons have moved to the building opposite.
People give directions by saying that one should not look to the left.
It has been given a hedge. The hedge is growing as fast as it can.
Guests are taken past it quickly, and with conversation.
It is hoped that it will settle.
Somebody has offered to have a painting done of what was there before.
[=3]
slow | There were {slow} setbacks. One is shown them on the way round.
slow1 | There was one setback. It has been built in.
smooth liked =1.2 | Nothing went wrong, and the builders are still uneasy about it.
long | The children who watched the first stone being laid are giving the tours.
long | It took {took}. Two of the masons were married in the scaffolding.
quick | It went up so fast that the neighbours want to know what was there yesterday.
proposergone =8 | {proposer}, whose idea it was, did not live to see it. The door is left open on that side.
proposergone =8 | It was {proposer}'s idea. They died before the roof was on. The builders read the drawing aloud and argued with it, as if they were there.
[=1.6]
shrine | There is a candle in it already, and nobody knows whose.
shrine | It holds {few} people, if they are fond of one another.
temple | One can hear oneself think in there. Some people have come out again.
temple | It has an echo that arrives a little late and improves on what one said.
hand | At noon the shadow of the thumb falls on the bakery.
hand | One can sit in it. That is the general use of it.
tower | From the top one can see that there is more.
tower | {Odd} people went up on the first day. {Few} of them have come down.
school | On the first morning everybody was early. It has not happened again.
school | The bell was tried out {odd} times by people who do not go there.
stage | The first play was about how it was built, and took nearly as long.
stage | The curtain had to be let down twice before it was believed.
market | It smells of onions and opinions.
market | On the first day everybody sold, and nobody had thought of buying.
gate | People walk through it, turn round, and walk through it again.
gate | It stands open. Shutting it was tried once, and everybody felt silly.
bridge | People stop in the middle, both ways.
bridge | On the first day everybody went across, and in the evening everybody was on the wrong side.
stair | It has {lots} steps. The number differs on the way down.
stair | There is a landing for people who have changed their minds.
garden | There is something green in it, and a queue.
garden | One is asked not to talk to the seedlings about the weather.
machine | It runs. Nobody has dared to ask it to stop.
machine | It does what it was built for, and hums something as well.
mill | One hears it in the pillow, all over the ward, and sleeps better.
mill | It turns when there is wind, and when there is none it is turned by people who like to see it turn.
port | There is still no water. The harbourmaster has been appointed all the same.
port | A bell has been hung for the first arrival. It is polished daily.
beacon | It can be seen from everywhere, and so people keep looking.
beacon | On the first night {few} people came to it by mistake, and were given supper.
mind | It has not said anything yet. People go in quietly, and wipe their feet.
mind | There is a chair in front of it, for whoever wants to ask.
[=1.2]
snow | It was opened in the snow, and for the first hour nobody could see what colour it is.
rain | It was opened in the rain. The gutters were applauded.
fog | It was opened in a fog, and applauded on trust.
wind | At the opening the ribbon blew away and was cut in the next street.
storm | There was a storm on the day it was opened. It passed as a test.
[liked =1.3]
Everybody says "ours" now, including those who only held the ladder.
One hears people say "let us go and look at it", and they have already seen it.
Somebody was seen patting it.
Visitors are told how long it took before they have asked.
On Sundays people walk round it once, in their good shoes.
It has begun to be on the wedding pictures.
Two people have already named a cat after it.
Guides point to it on the left, and everybody leans to the left.
In the evening the light falls through it, and nobody had planned that.
It has become the place where one waits for people who are late.
People from the next ward come over and say nothing. One knows what that means.
The mason who laid the first stone was asked to say something. They said: "It is standing."
[=1.5]
machine liked | It hums on one note, and {few} babies in the street sleep only by it.
machine liked | People bring it things to do.
machine liked | On the first evening somebody covered it with a blanket.
machine | It was switched on, and all the lights went down a little, out of respect.
machine | It has a slot. Nobody knows what for, and there are already {odd} letters in it.
machine | It does in an hour what used to take all day. Everybody stood next to it all day, watching.
machine | It has a red button. There is a guard next to the button, and a second one next to the guard.
machine | The manual is as thick as a loaf, and there is a loaf inside it, for whoever reads that far.
machine | Children are lifted up to see it work, and then the others are, too.
shrine | One has to bend down to get in, and most people stay bent for a while.
shrine | There was no opening. One day people were simply taking off their hats there.
shrine | Whoever goes in with a question comes out with a smaller one.
school | A hundred coats hang in the hall, at the height of a knee.
school | The first word on the board was "why". It has not been wiped off.
school | The older ones have been asking whether there are evening classes.
mill | The first flour was thrown into the air, and everybody was white, and nobody went home to wash.
mill | It was turned by hand for the first round, by all of them.
market | One comes for onions and goes home with a chair.
market | The first quarrel about a price took an hour, and there was applause.
garden | There are {lots} plants, and each of them has a godparent.
garden | One may sit on the grass. A notice says so, because nobody had dared.
garden | A bee came. It has been given the freedom of the ward.
port | Everybody has been to the end of it and looked over the edge.
port | The first ship was made of paper, and was welcomed with music.
bridge | Two people met on it who had only ever waved.
bridge | It sways a little, and one hears people laughing in the middle.
stair | Halfway up there is a window, and that is as far as most people go.
stair | Some come up it every evening, and turn round, and go to bed.
stage | On the first night the prompter got the loudest applause.
stage | The front row was given blankets, because of the storm in the second act.
gate | Somebody carries their bride or groom or shopping through it every day.
tower | The echo from up there is said to have a good memory.
beacon | Those who live opposite have learnt to sleep with one eye.
[=2.4]
y_news | It faces outwards. Nobody out there will ever see it. That was discussed, and then it was built.
y_you | It has been put where you can see it.
y_you | It has five fingers, and is waving, as well as stone can.
y_bread | On the first day everybody ate too much, and it was the right thing to do.
y_peace | Half of the stones came from {peacewith}. One can still see which, and nobody minds.
y_faith | {Forfaith} moved in the same evening, with candles. The kitchen in which they used to meet is only a kitchen now.
y_young | It was finished during the holidays. The children came all the same.
y_green | {proposer} planted the first one, and stood in front of it so that nobody should see their face.
y_pride | The next ward has asked for the drawings, and been given the wrong ones.
y_home | At night one can see it from everywhere, and it is astonishing how many people walk home more slowly.
y_far | {Few} people have already asked when one leaves.
y_joy | There was no speech. They sang it.
y_trade | It opened at six, and at five past six somebody had already bought back their own chair.
y_idea | There is a small {bigidea} walled into the foundations, for the sake of order.
y_idea | It is {abigidea} that one can stand under. Everybody has done so, and looked up, and said "ah".
y_seen | It can be seen from above. Please look.
[=1.2]
smooth | It was finished on the day that had been written on the sign. People came to look at the sign.
smooth | There was nothing left over at the end, not even an argument.
smooth | It was done on time, and nobody was ready for it.
smooth | All the ladders have been given back.
`),sl=M(`
[=3]
Nobody is building {work} any more
[=1]
{work} will not be finished
{At} has given up on {work}
The work on {work} has stopped
`),rl=M(`
hole | There is a hole, and a very good sign.
hole | So far there is a hole. It was a careful one.
hole | It had got as far as the hole, and the hole had been admired.
tenths | {Tenths:tenth} of it {stand} standing.
tenths | {Tenths:tenth} of it {stand} there. The rest is on paper.
tenths | It got as far as {tenths:tenth}.
`),hl=M(`
The birds like it.
It is used for hanging washing.
Children are not allowed in, so that is where they are.
It is being called a ruin, which is quicker.
Two people still go there every morning with their tools, out of politeness.
The scaffolding is in better condition than the building, and has been let.
There is a plan to call it finished.
Somebody has moved in, and says that the ventilation is excellent.
Couples like it in the evenings. It has no roof, and so it has stars.
The crane has been left up. Nobody knows how one gets it down.
It is on the list of things that will be seen to.
Visitors are told that it is very old.
There is a cat-sized gap in it. It has made people thoughtful.
The architect goes round by the other street.
Every now and then somebody lays one more stone, at night, and nobody says anything.
begunfor | They had been at it for {begunfor}.
proposerhere | {proposer} has kept the first stone and uses it for the door.
In autumn it is said to look quite intended.
The staircase is finished. It leads to a very good view of the scaffolding.
There is a sign with the date of completion. The date has been painted over {few} times.
Somebody has planted beans along the foundations. They are doing better than the walls.
It is used as an example, though not of what.
Lovers, geese and one philosopher.
`),ll=M(`
[=3]
A setback at {work}
[=1]
A little trouble at {work}
{work} will take longer
Something has gone wrong at {work}
`),dl=M(`
The roof was put on first.
It turned out to be facing the wrong way, and was turned round by hand.
The plans had been drawn on a tablecloth, and the tablecloth had been washed.
Two storeys were built twice.
The door was forgotten. Those inside were very good about it.
Somebody had measured in spoons and somebody else in ladles.
The scaffolding was so popular that people had moved into it.
It leaned. It was decided that it leans.
The foundation stone could not be found. It was in the foundations.
The left half and the right half met, and were introduced.
A wall was put up from both sides, and there are two now.
The plans were held upside down for {few} weeks. It explains a good deal.
Somebody had leaned against it.
The mortar was porridge. It held until lunch.
All the windows are on the inside.
The crane was lent out for a wedding and came back tired.
Everybody had thought that somebody else had the string.
It was one brick short. The brick was found under a table leg in the canteen.
The two master builders have stopped speaking, and are both building.
The number on the drawing was not the height. It was the price.
stair | The stair went up {some} steps and met itself coming down.
tower | The third floor had been left out. It was noticed on the fifth.
bridge | They had begun on both sides, and missed each other by a yard.
garden | The bulbs were planted with the best end down, and are said to be flowering in the cellar.
temple | The echo came back with a mistake in it, and the wall had to be taken out again.
stage | The trapdoor worked, and the committee was standing on it.
gate | It opened towards the people who wanted to go out.
school | The blackboard was built in facing the wall.
mill | The sails were put on indoors.
port | The mooring posts were eaten. They had been gingerbread, for the time being.
market | {Few} stalls opened before there was a floor, and would not shut again.
machine | It started by itself in the night, and has unscrewed half of the hall.
hand | It had six fingers. One of them has been explained as a chimney.
beacon | It was lit too early, and {few} people came to supper.
mind | It was connected the wrong way round, and wanted to be told everything.
snow | It snowed into it, and for a week it was thought to be finished.
rain | The rain came in, and then the rain could not get out.
wind | The wind took the drawings, and what was built after that was from memory.
storm | The storm took off what had been put on, and put it down very neatly next door.
The keystone fits. It is only that nobody can remember where.
A wall was finished on Friday, and on Monday it was on the other side of the road. The wall is right, it is said. The road was wrong.
The painters came before the plasterers, and the plasterers before the wall.
All the nails had been counted, and that took {few} weeks, and nobody had driven one in.
Somebody left the tap on. There is now a pond, and the pond is popular.
The master builder is in there somewhere. One can hear them measuring.
The ladder was too short, and was built in as a lesson.
It was built according to the drawing, and the drawing had been a joke.
There was a dispute over a quarter of an inch. The quarter of an inch has been sent for.
The bricks were fresh from the oven, and turned out to be loaves.
The window is where the door should be. People have got used to climbing.
It has been noticed that there are two cellars and no roof. They are being swapped.
machine | It has been put together, and there is a handful of screws left over. It is running. That is what worries them.
machine | It ran backwards for a whole afternoon, and it became morning again in the yard.
machine | The big wheel turned the little wheel, and the little wheel turned the house.
school | The children got in first, and have voted against the lessons.
shrine | Somebody had fallen asleep in it, and one did not like to go on hammering.
The measuring had been done by somebody with very long feet.
It has been built in the wrong street. It suits the street.
The beams had been ordered in feet and were delivered in shoe sizes.
Somebody had drawn a cat on the plan, and it was built as well.
A child had moved the string. There is a rather interesting corner there now.
There was an argument about who had the key. There is no door yet.
A swarm of bees has moved in. Work goes on in a whisper.
The first floor is finished. The ground floor has been sent for.
It leaned away from the wind, politely, and has stayed like that.
The scaffolding was mistaken for the building, and one of them was taken down.
The bell rang for lunch in the middle of the arch.
Somebody has walled in their sandwiches, and cannot let it go.
A crack has appeared. It is a very fine crack, and people have been coming to see it.
The carpenters and the masons are not greeting one another, and one can see where they should have met.
The drawing had been the right way up. The builders had not.
There are {few} windows too many. They have been given away in the neighbourhood.
It has gone down by a hand's breadth overnight. In the morning everybody stood on the other side.
There is a tree in the middle of it. Nobody had liked to ask.
The wheelbarrow went in, and has not come out.
The scaffolding was painted by mistake, and very beautifully.
Work had to stop, because somebody was asleep in the shade of it.
It had been finished from the inside. Nobody had thought of how to get the builders out.
The stairs go up, and then think better of it.
The sand had been borrowed from a playground, and the playground has asked for it back.
The plaster has dried in the shape of the person who leaned on it. It is going to be kept.
There was a bubble in the spirit level. They had taken it for a fault, and let it out.
The roof had been put down as "optional".
Everything fits. It is only that nobody can remember what it was going to be.
wind | The roof was carried off by the wind, and is a great success two streets further on.
rain | It rained, and it turned out which of the walls had been drawn on.
snow | The snow lay on it so prettily that nobody wanted to go on.
`),wl=M(`
[=3]
{work} is taken down
[=1]
{work} makes room
There is no {work} any more
`),gl=M(`
It stood for {stood}.
It stood for {stood}. The stones are needed for {next}.
It had stood for {stood}. There is to be {next} in its place.
After {stood}. The door was carried out last, by {few} people, upright. The stones are going into {next}.
It stood for {stood}. On the last day everybody went through it once more. {Next} is coming there.
It stood for {stood}, and nobody had looked at it for half of that. Now {some} people have taken a stone home. The rest goes into {next}.
It stood for {stood}. It turned out to have been holding up the washing lines of the whole street. {Next} will have hooks.
It stood for {stood}. When it was gone there was suddenly a view, and several people wanted to keep that instead of {next}.
After {stood}. The pigeons sat on the air for a while, where the roof had been. {Next} is to have a ledge for them.
It stood for {stood}. Those who had voted against it at the time came to help. The place is needed for {next}.
It stood for {stood}. In the cellar they found the lunch of the people who had built it. Now {next} is going to stand there.
It stood for {stood}. It is remarkable how fast a thing comes down that took so long. {Next} is coming there.
It stood for {stood}. {proposer}'s name was over the door. The stone with the name on it has been kept back, and is going into {next}.
It stood for {stood}. {Next} is going to be better, everybody says, and nobody is looking at the hole.
After {stood}. The last thing to come down was the handrail. {Some} people had asked for a piece of it. {Next} is to have a new one.
It stood for {stood}. The children had a holiday for it, and wept. {Next} has been promised them.
It stood for {stood}. When it was half gone one could suddenly see what it had been meant to be. Now it will be {next}.
`),cl={asked:M(`
{nameA} had proposed it.
{nameA} had asked for it.
It was {nameA}'s idea.
{nameA} had asked for it, and had not slept much.
{nameA} had brought a drawing. It was only a few lines.
`),how:M(`
{Yes} in a hundred were for it.
{Yes} in a hundred put up a hand.
{Yes} in a hundred stood up for it.
{Share} were for it.
{Share} put up a hand.
`),no:M(`
They would rather remember it at home.
It was felt that a bench would do, and that one could sit on it.
Nobody spoke against it. They only looked at the ground.
It was felt that one does not need a stone in order to remember.
Nobody was against it. There were only {few} opinions about what ought to be written on it.
{a} said that it was all right, and went home the long way.
It will be asked again when it hurts less.
Afterwards nobody got up for a while. Perhaps that was it already.
Some wanted it large and some wanted it small, and so for the time being there is a lamp.
It was agreed to say the names aloud instead, once a year.
The stone had been found already. It has been left where it lies, and people put a hand on it when they go past.
What it would have cost is going to those who were left behind.
`),called:M(`
[=2]
{itsname}.
[=1]
{itsname}. Everybody brought one stone.
{itsname}. There was no speech. Somebody handed out the spades.
{itsname}. People have been bringing stones from their own gardens.
{itsname}. The masons have asked not to be paid.
{itsname}. In the evenings somebody stays behind and sweeps.
{itsname}. They are building it quietly, and have put cloth round the hammers.
{itsname}. Nobody has asked when it will be done.
{itsname}. The bench was the first thing that was finished.
{itsname}. Those who were against it are carrying as well.
{itsname}. There is a lamp there already, on a crate.
rain | {itsname}. It rained, and nobody went in.
snow | {itsname}. It snowed on the first day, and they dug all the same.
`),stands:M(`
There is a bench in front of it, and it is never quite empty.
People lower their voices {few} streets before.
Somebody had put down a pair of gloves there on the first evening. Nobody has moved them.
One can go in from every side.
The stone is warm in the evening. It is only the sun, and nobody says so.
It is very plain. Everybody had wanted something more, and then there was nothing to add.
On the first evening nobody went home.
People go past it on their way to work, and touch it, as one touches a door frame.
There is always somebody there who has just come in to get out of the wind.
Children are allowed to climb on it. That was the one thing about which everybody agreed.
Somebody sweeps it in the mornings. It is not known who. There is no need to know.
One can hear the street from inside, and that is how it was meant.
[=3]
y_dead | {dear}'s name is over the door, not very large.
y_dead | Everybody who had known {dear} walked through it once, without talking.
y_dead | It has {dear}'s name on it, and room for the light to fall on it in the morning.
y_dead | There is a place in it where {dear} would have sat.
y_rust | The names are at the height of a hand. Some are already a little shinier than others.
y_rust | All the names are there, and none of them is above another.
y_rust | One reads the names aloud. It takes a while, and nobody has ever stopped half-way.
`),setback:M(`
One of the names was spelt wrongly. The whole stone was cut again, and nobody grumbled.
rain | It rained on the plaster. They took off their coats and laid them over it.
There was a crack in the stone. It was agreed that this was the right one.
They stopped for a week. It had become difficult to see what one was doing.
The foundations were not deep enough. {Some} people came with shovels without having been asked.
The wall had to come down again. They did it by hand, one stone at a time, and put it up better.
The scaffolding gave way. Nobody was on it. It was the hour at which everybody sits down for a moment.
`),left:M(`
There is a fence round it, and somebody looks after the grass inside.
People put flowers on it all the same.
The stones have been stacked neatly, and one can sit on them.
It turned out that it had been enough to begin.
Somebody has put a lamp on it. It does what it was meant to do.
`),gone:M(`
It stood for {stood}. The names have been copied out, and are being kept.
It stood for {stood}. Everybody was there when it was taken down, and nobody spoke. {Next} is going to stand there.
After {stood}. The stone with the writing on it has been put into the foundations of {next}, face up.
It stood for {stood}. Those who had needed it have been carried past it themselves by now. {Next} is going to stand there.
`)};var ul=M(`
[!single =5]
The {house} household moves to {at}
[!single =1]
The {house} household has gone to live in {at}
{At} has new neighbours: the {house} household
The {house} household is moving out, to {at}
[single =1]
{nameA} moves to {at}
{nameA} has gone ahead to {at}
{nameA} has got a place in {at}
`),fl=M(`
[!single =2.4]
{Many} of them, from {from}. They would like a child, and inside there was no second to be had.
{Many} of them, from {from}. They had been on the list for a second for {few} months. The list has a ribbon.
{Many} of them, from {from}. There are 3,600 seconds in an hour, and all of them were taken.
[!single]
{Many} of them, from {from}.
{Many} of them, from {from}. The mattress was let down first.
{Many} of them, from {from}. They have taken the front door along. For the time being it is the only part of the house that is finished.
{Many} of them, from {from}. {a} says one can hear the silence. {b} says that is the wind.
{Many} of them, from {from}. "The stove," said {a} on being asked what they were taking. "The view," said {b}.
{Many} of them, from {from}. They have unpacked everything except the clock.
{Many} of them, from {from}. {From} gave them a loaf and a length of rope.
{Many} of them, from {from}. The key to the old place has been copied, just in case.
{Many} of them, from {from}. The neighbours waved until it got dark, and then with a lamp.
{Many} of them, from {from}. The first thing they put up was a washing line.
{Many} of them, from {from}. They have been given a plot, a spade and {few} pieces of advice.
{Many} of them, from {from}. They went over the rim one after the other and handed the lamp across.
{Many} of them, from {from}. The four rooms are there already, in string.
{Many} of them, from {from}. {b} turned round once. {a} had asked them not to, and turned round too.
{Many} of them, from {from}. It is {few} hours on foot, mostly downhill.
{Many} of them, from {from}. They left the old kitchen swept, and a light on for whoever comes next.
{Many} of them, from {from}. They meant to go only for the summer, and have taken the big saucepan.
{Many} of them, from {from}. Somebody in {from} has asked for the curtains, and got them.
{Many} of them, from {from}. "It is only over there," they said. It had never been "over there" before.
{Many} of them, from {from}. The chairs were carried out one by one, and sat on along the way.
{Many} of them, from {from}. They had never lived anywhere without an echo.
{Many} of them, from {from}. {a} has marked where the door will be. {b} has gone in by the window.
{Many} of them, from {from}. The house opposite has bread and an opinion ready.
{Many} of them, from {from}. They have brought a clock, and will see whether it goes out there.
{Many} of them, from {from}. They keep walking to the end of the room and then on.
pair | Two of them, from {from}. For the time being there are two. That is why they are going.
pair | Two of them, from {from}, with a cot. The cot is for later. At the moment it holds onions.
{Many} of them, from {from}. {Mkids} are children, who asked {odd} times how far it was.
{Many} of them, from {from}. {Mkids} are children, and were outside before the others had finished saying goodbye.
{kid} came along, and has been told that this is not a holiday.
Three of them, from {from}. {kid} was allowed to carry the lamp, and was not to run.
Three of them, from {from}. {kid} asked where the ticking had gone. Nobody had noticed until then.
Three of them, from {from}. {kid} has already found something behind the crates and is keeping it.
{Many} of them, from {from}. {At} is {wardage:year} old and has begun to have an old part.
wardnew | {Many} of them, from {from}. In {at} they were shown where the street is going to be.
wardnew | {Many} of them, from {from}. {At} is still mostly a washing line, and very friendly.
[!single =2.2]
snow | {Many} of them, from {from}. It was snowing, and one could follow the tracks of the sledge all the way to {at}.
snow | {Many} of them, from {from}. It snowed on the furniture. They say it brings the colours out.
rain | {Many} of them, from {from}. It rained, and they arrived with everything they own, rinsed.
rain | {Many} of them, from {from}. It rained. The wardrobe was carried upright, with two people in it.
fog | {Many} of them, from {from}. There was a fog. They knew that they had arrived when somebody offered them tea.
wind | {Many} of them, from {from}. They had the wind behind them and were there sooner than they had said.
storm | {Many} of them, from {from}. They had fixed the day weeks ago. It was the day with the storm.
[!single =1.3]
fair summer | {Many} of them, from {from}. The first night they slept without a roof, by choice.
winter !snow | {Many} of them, from {from}. They arrived so cold that the whole street moved in with them for the evening.
spring | {Many} of them, from {from}. {a} has already planted something and stands next to it.
autumn | {Many} of them, from {from}. They would like to have the roof on before it snows. So would the neighbours, whom they are staying with.
newyear | {Many} of them, from {from}. They had said that they would do it next year, and then it was.
[single]
{nameA}, from {from}. There was room for one. The other is to follow as soon as there is room for two.
{nameA}, from {from}, alone for the time being. The household is now in two places, and waves.
{nameA}, from {from}. They have put up two hooks in the hall and use one of them.
{nameA}, from {from}. Each of them had wanted the other one to go first. In the end it was settled with a coin, and nobody looked at the coin.
{nameA}, from {from}. The other half of the household is keeping the stove warm inside.
{nameA}, from {from}, as the vanguard. The vanguard has a mattress and a letter.
{nameA}, from {from}. At nine a lamp is blinked across: all well. At one minute past nine the answer comes.
{nameA}, from {from}. {At} was full, and then somebody moved up a little.
{nameA}, from {from}. They had packed for two, and are now looking after two pillows.
{nameA}, from {from}. The table is laid for two. It is not a mistake.
{nameA}, from {from}, ahead of the household. So far they have been measuring the house in steps. It is going to be {odd} steps long.
{nameA}, from {from}. There is a list of who may follow, and it is quite a short list, with a heart on it.
{nameA}, from {from}. The first letter home says: "It is very large. Bring the other lamp."
{nameA}, from {from}. Only one place was free. It is by the wind side, and has a view of the rim.
rain | {nameA}, from {from}, in the rain, with the umbrella for two.
snow | {nameA}, from {from}. One line of footprints goes over there, and there is a second one next to it as far as the rim.
[!single]
{Many} of them, from {from}. They have taken everything except the wallpaper, and had a long look at that.
{Many} of them, from {from}. {a} has drawn the new house on the back of an old bill.
{Many} of them, from {from}. They have settled the question of the door. The walls are to follow.
{Many} of them, from {from}. The new address is on the old door. It says: "Down there. Ask for us."
{Many} of them, from {from}. The last thing to be let down was a flowerpot, with instructions.
{Many} of them, from {from}. The farewell took longer than the journey.
{Many} of them, from {from}. They were given {few} presents for the house, and no house.
{Many} of them, from {from}. They have a table, {few} chairs and nothing round them.
{Many} of them, from {from}. On the first evening they sat on the crates and did not unpack, because it was so quiet.
{Many} of them, from {from}. They put the bed together first. Everything else can be done from there.
{Many} of them, from {from}. {a} had been against it for {few} weeks, and carried the heaviest piece.
{Many} of them, from {from}. Nobody there had believed it until the curtains were gone.
{Many} of them, from {from}. The first morning they went to the stairs, out of habit. There are no stairs.
{Many} of them, from {from}. They have promised to come on Sundays. The first Sunday is already in the oven.
{Many} of them, from {from}. The clock was left on the wall. It belongs to the wall, they say.
{Many} of them, from {from}. The door was shut very gently, and then opened again, because of the umbrella.
{Many} of them, from {from}. {b} had wanted a garden. {a} had wanted {b} to have a garden.
{Many} of them, from {from}. Two friends helped to carry and stayed for supper, and one of them is still there.
{Many} of them, from {from}. The wardrobe would not go through anything, and was left to the neighbours. They have moved into it.
{Many} of them, from {from}. They have kept the key to the cellar. It is not known which cellar.
{Many} of them, from {from}. They have marked the corners of the house with four spoons.
{Many} of them, from {from}. They unrolled the carpet first. For the time being that is the house.
{Many} of them, from {from}. They have brought their own doorbell. It hangs on a stick, and one is asked to ring.
{Many} of them, from {from}. They have stopped whispering after ten. There is nobody under them.
{Many} of them, from {from}. One can see the smoke of their stove from the old kitchen window. That had been the condition.
{Many} of them, from {from}. {b} asked whether one might make a noise out there. {a} made one, and nothing happened.
{Many} of them, from {from}. They said that they would write, although one can see them.
{Many} of them, from {from}. They had been told to take only what they could not do without. It came to {odd} trips.
{Many} of them, from {from}. They went on {date}, {few} days later than they had said, because of all the soup they were asked to.
{Many} of them, from {from}. They had said that they would be out by the end of {month}, and people had smiled.
{Many} of them, from {from}. They have got a plot between a family with a drum and a family with an opinion about it.
{Many} of them, from {from}. They are building with whatever is lying about. What is lying about is mostly crumbs.
{At} has made room for {many:person/people} from {from}. It consisted in moving a washing line.
[!single =3.4]
f_strike | {Many} of them, from {from}. They had lived under the bells, and now lie awake because nothing strikes.
f_strike | {Many} of them, from {from}. At noon they still put their fingers in their ears.
f_smallhours | {Many} of them, from {from}. They have taken their beds, and slept on the way.
f_smallhours | {Many} of them, from {from}. They come from where it is always a little after midnight, and have asked whether one could turn this down.
f_lume | {Many} of them, from {from}. They have brought a jar of glow. It stands on the windowsill, where there is going to be a window.
f_lume | {Many} of them, from {from}. One can tell from a distance which house is theirs. It is the one that is lit from inside the walls.
f_thedate | {Many} of them, from {from}. They have deregistered in three copies, and brought one of the copies along.
f_thedate | {Many} of them, from {from}. They had the day stamped on the back of their hands, so as not to lose it.
f_harbour | {Many} of them, from {from}. They are used to having everything tied down, and have tied it down.
f_harbour | {Many} of them, from {from}. They have brought a barrel of the harbour. Out there the tide is a kettle.
f_flower | {Many} of them, from {from}. They still get up at five, when the roses open. There are no roses.
f_flower | {Many} of them, from {from}. They took a cutting. It opens at ten past six out there, and they have adapted.
f_balance | {Many} of them, from {from}. They walk like sailors, because the floor keeps still.
f_balance | {Many} of them, from {from}. The cradle does not rock by itself out there. They had not known that one has to do it.
f_crumb | {Many} of them, from {from}. They have taken a piece of the kitchen wall along, with butter.
f_crumb | {Many} of them, from {from}. They have never had a house that one cannot eat, and are trying to get used to it.
f_works | {Many} of them, from {from}. They have brought the anvil. They say that it was the lightest one.
f_works | {Many} of them, from {from}. They used to sleep through the hammers, and now somebody has to hammer.
f_curtain | {Many} of them, from {from}. They left to applause, and came back once.
f_curtain | {Many} of them, from {from}. The curtain is up already. Behind it there is going to be a house.
f_fast | {Many} of them, from {from}. {a} belongs to the Fast party and was there on Tuesday. {b} belongs to the Slow party and is on the way.
f_fast | {Many} of them, from {from}. They had argued about when to go, and went at a time that suited nobody.
f_eleventh | {Many} of them, from {from}. They went at the last minute. Where they come from there is no other.
f_eleventh | {Many} of them, from {from}. They had been going to go for years, and then suddenly there was a minute left.
[!single =2.2]
snow | {Many} of them, from {from}. It snowed the whole way, and when they arrived the neighbours had already swept a house for them on the ground.
rain | {Many} of them, from {from}. It rained into the soup on the first evening. There was more soup.
wind | {Many} of them, from {from}. The wind took the tablecloth and put it down {few} houses further on. That is how they met the people there.
fog | {Many} of them, from {from}. In the fog they put the house up {few} steps too far to the left. It is staying there.
storm | {Many} of them, from {from}. The storm brought two of their chairs after them.
[single]
{nameA}, from {from}. They took the smaller suitcase. The larger one is to follow, with the rest of the household.
{nameA}, from {from}. In the evenings somebody stands on the rim and waves, and somebody down there knows them by the hat.
{nameA}, from {from}. The one who stayed behind has the key. The one who went has the lock.
{nameA}, from {from}. The bed out there is already a double one.
{nameA}, from {from}. They wrote on the first evening that there was nothing to write about. It came to {odd} pages.
{nameA}, from {from}. They have learnt to cook for one, and throw half of it away.
{nameA}, from {from}. They took it in turns to say that it would not be for long.
{nameA}, from {from}. There is a number for the second place, and it is looked at every morning.
{nameA}, from {from}. They went ahead to see whether it was any good, and have begun to dig a bed for beans.
fog | {nameA}, from {from}. There was a fog, and for a long time one could hear two people calling to each other.
fair | {nameA}, from {from}. It was a clear day, and one could see them for an hour, and so neither of the two could stop waving.
`),ml=M(`
Below {from}, on the mat, by {nameA} and whoever was there.
{nameA} put down a bag below {from}, on the mat, and that is the middle of it now.
It lies on the mat, below {from}. {nameA} was the first to say that one might stay.
On the mat, below {from}. {nameA} drew a line round it with a heel, and stepped inside.
It is on the mat, in the shadow of {from}. {nameA} hung a lamp on a stick, and people came to ask about it.
`),yl=M(`
Two roofs and a washing line are now in the next district.
Everybody slept in the cellar of whoever had one.
Something blew in that nobody has a use for, and it has been kept.
The weathercock has asked for a transfer.
In the morning all the doors were open, and all the neighbours were outside, and nobody was cross.
{Some} chairs are missing and {some2} chairs have turned up. The difference is being looked into.
One house was turned round. The people in it say that they now get the sun.
The rain came from the side, and people went shopping in saucepan lids.
Somebody's soup was found {few} streets away, still in the pot, and still warm.
It took the shutters, brought them back, and took them again.
A goose was seen going past {few} times, and looked composed.
Everybody lost a hat. Everybody found one.
It blew so hard that the smoke went back down the chimneys, and everybody was at home to it.
The wind pulled out a tree that nobody had known was there.
Afterwards it was so quiet that people went out to see whether that was dangerous as well.
{Few} households shared one table, underneath.
A child slept through it, and has asked for it to be done again.
The lamps went out one after the other, and one could hear people counting them.
A long table was blown from one end of the street to the other, with the cloth on.
Somebody tied the house to the neighbour's house. In the morning the neighbour's house was tied to theirs.
{Few} sheds have been swapped. Nobody has complained, and one person has been very quiet about it.
{lots} knots came undone in one night, and {some} came to be.
winter | It was the cold kind, with needles in it. The street doors had to be thawed with tea.
summer | It had been so close that people went out and stood in it on purpose.
wardnew | {At} is not a year old. "So that is what the pegs are for," somebody said.
{At} is {wardage:year} old and has had to be put up again, somewhat to the left.
wardage | The oldest house in {at} is still standing. It is {wardage:year} old and has become unbearable about it.
[=2]
The day after, everybody in {at} was out with a hammer, and one could hear that they were glad.
The school has been closed, because it is on the wrong side of the street now.
The bakery's sign now hangs over the dentist's. Business has not changed.
Everybody had to hold something. Most people held one another.
{Few} umbrellas were turned inside out, and one was turned the right way round.
A letter was blown through an open window, and it was for the people who live there.
It rattled at every door, one after the other, like somebody who has forgotten the number.
The fence is gone. It turns out that the neighbours are nice.
Everything that had been put off until tomorrow has been seen to by the storm.
It took the roof off the shed and nothing out of it. The people are a little hurt.
The bell rang all night by itself. In the end somebody went up and sat with it.
{Few} people were seen carrying the same bed to safety, in different directions.
The dust has gone from under everything. It is under everything else now.
There was a crash at two. It has not been found out what it was. Everything is still there.
In the morning somebody brought back a kettle, a boot and a goose, and asked who was missing what.
The chimney fell into the garden and is standing there quite well.
Half of the washing is hanging in the trees, and somebody has begun to iron it there.
It was over by breakfast. Breakfast was over as well.
Somebody had read out the forecast: calm. They are being asked about it.
The rope that was meant to hold everything held everything, and is now all there is left to hold.
A window was blown in, and with it a hat that fits.
Nobody was hurt. A scarecrow has been put to bed.
For one night all of {at} lived in {few} houses. It got through a great deal of soup.
They sang, so as not to hear it. In the next ward they heard both.
The street lamps are all leaning in the same direction, like people who are listening.
[]
summer | The heat broke in the middle of a sentence.
spring | It brought the blossom from somewhere, and left it in the letterboxes.
autumn | It fetched all the leaves in one go. The sweepers have been standing there with their brooms, and do not know what to say.
newyear | It is the first of the year. They count from here.
The weathercock went round so often that it has been taken down to rest.
It knocked, and somebody opened. The hall has not been found yet.
{Few} tiles, a chimney pot and a deckchair have come to live in the next street.
The street sign points at the sky now, and people have begun to believe it.
It took away a line of washing and brought back a line of washing. It is not the same one.
The cellar was full of neighbours. The wine was drunk for reasons of safety.
There was a hole in the roof of {few} houses, and that evening there were a great many stars.
The wind took a letter out of somebody's hand and posted it.
All the doors slammed at the same moment. It sounded like a decision.
The pans talked in the cupboards until four.
The big tree is down. Children are climbing it who had never dared.
It turned over every puddle and looked underneath.
An umbrella went past the second floor, on business of its own.
People had tied their roofs down, and in the morning they could not undo the knots.
It is in the book: force eleven, and in brackets: "at least".
The water butt was found in a tree, still full.
It blew from the city, and brought the smell of bread, and was forgiven.
The night watch was blown along its round, and had finished by ten.
Afterwards it was so quiet that everybody came out to see what was the matter.
It blew down a wall that had been argued about for years. Nobody has picked it up.
Every flag is in ribbons, and there are a good many more flags now.
Somebody opened the window to see what was making the noise. It was the window.
`),Al=M(`
Nobody had asked. That was the good thing about it.
It went over the bridge in prams.
It was not very much, but it was warm.
There was a note in one of them. It said: next time you.
The baker cried and said it was the onions.
{Lots} loaves, and each of them had been wrapped by somebody else.
They were put down at the end of the street, so that nobody had to say thank you. Everybody said thank you.
The children in {other} have been told that bread grows in {at}. They have asked for a cutting.
Somebody in {at} had said that it could not be done before morning. It was done before morning.
They had counted the plates in {other} with a spyglass, so as not to have to ask.
It was carried over in {few} relays, and nobody ate the crust on the way. One person has owned up.
{Some} people in {at} had bread and water for supper, and said that it was a nice change.
In {other} they cut the first one into {lots} pieces, and it was enough. The other ones they simply ate.
One of the loaves was shaped like a key. It has not been eaten yet.
The baskets were sent back on Thursday with something in every one of them: a button, a drawing, an egg.
"It would only have gone stale," they said in {at}. It was still too hot to hold.
For {few} days the wind had been blowing from {at}, and one could smell it. That was the worst of it, they say, and then it was the best.
snow | It went over on sledges, and the snow behind them smelled of crust.
rain | It rained, and {few} people walked beside the cart with their coats over the bread.
winter | It was the coldest week, and everybody carried one loaf under the coat. Both sides were glad of that.
Somebody in {other} had only wanted to borrow a cup of flour. The cup came back with {lots} loaves.
In {at} they baked all night, and the whole ward was so warm that nobody needed a blanket.
Nobody made a speech. Somebody made sandwiches.
The two bakers met at the border and shook hands, and both hands were white.
Each street in {at} baked for one street in {other}. They have been writing to each other since.
There was one loaf too many. It was sent back, and came again.
It has been entered as a loan. Somebody has written "without end" in the column for the date.
The cart was empty on the way home, and everybody sat on it.
In {other} they had practised saying that they were not hungry. It was no use, with that smell.
summer | It was the hottest week of the year, and in {at} they stood at the ovens all the same.
`),pl=M(`
Nobody had told them that bread has to be made. There had been enough for ten weeks, and they had taken that for granted.
Somebody asked who makes it. Everybody looked at everybody else.
They had thought that bread was simply the case.
The baker's shop is open. Nobody is the baker.
They are furious, and do not know at whom. That is new, too.
One of them went into the bakery alone in the evening and looked at the oven for a long time.
It turns out that one can be a second for all eternity without ever having seen flour.
Until now it had always been a quarter to supper, and never supper. Now it is, and there is none.
There is a noise that everybody had taken for the wheels below. It is their stomachs.
They found a sack with something white in it. Opinions about it were divided until somebody added water.
They looked in the cupboard, and then in the other cupboard, and then at one another.
Somebody remembered that in the old days one had always just been about to eat.
{Few} people have volunteered to be bakers. One of them has seen a loaf from close by.
A plate was passed round, and everybody looked at it, and it was passed on.
`),bl=M(`
Soup is being made from the idea of soup.
The ovens are cold until noon.
Everybody says they have already eaten.
The queue has a queue.
Somebody has been thanking the loaf before cutting it.
The bread is cut so thin that one can read through it, and people do.
The recipes are being read aloud in the evenings.
They have stopped putting pictures of cake in the window.
The pigeons have been told, and have taken it very well.
One potato has been invited to {few} houses.
The bakery has a sign out: "Tomorrow." It has been there since {day}.
Everybody is chewing slowly. Some of them are chewing.
Second helpings have been postponed. First helpings are being discussed.
The children have been told that crusts are for special occasions, and now they want them.
It has become impolite to mention onions.
At supper people set out all the plates, for the look of it.
Nobody asks what is in it any more. One asks whether it is.
The jars are being turned round, so that the empty side faces the wall.
Somebody found a biscuit from last year behind the stove, and there was a meeting about it.
The scales are being used for buttons.
People have begun to knock before opening the larder.
There is a crumb in the square. It is under guard, by people who take turns not to look at it.
Everybody goes to bed early, because one is not hungry when one is asleep. One dreams of ham.
Grandparents say that they do not care for bread. They have never said so before.
{Lots} people stood in the queue, and {some} loaves came. They were cut without a word.
[=2]
winter | It is the time of year when nothing grows but the evenings.
winter | The bread is kept in bed overnight, so that it does not freeze, with somebody next to it.
spring | Everything is about to grow. One cannot eat "about to".
summer | The seed was dry and the ground was dry, and the jokes are dry too.
autumn | The barns were counted. It did not take long.
snow | It is snowing, and more than one person has put out a plate.
rain | The grain got wet on the stalk. There is a smell of beer in the fields and no beer.
storm | What was standing is lying down.
[=1.6]
crumb | In {at}, of all places. People go and lay a hand on the wall.
crumb | The ward is made of toast. It has been pointed out that it has to last.
harbour | There is any amount of tea. That makes it worse.
works | The furnaces are hot and the ovens are not. {Few} people have tried to combine the two.
flower | The roses open at five all the same. Somebody has been seen looking at them with their head on one side.
thedate | By the calendar it is lunchtime.
curtain | The feast in the second act is made of card. The front row leaned forward.
smallhours | Everybody has been asked to sleep in. In {at} that is hardly a sacrifice.
out | One can see the lamps of the bakery in the city from there. People have hung a cloth over that window.
wardnew | {At} is not a year old and has eaten the seed corn. They say that they would do it again.
[]
out | The shelves in {at} are being dusted. It passes the time.
out | Somebody has walked to the city and back for a loaf. They carried it the way one carries a sleeping child.
out | One can smell the city's ovens from {at} when the wind is right. People close the window, and then they open it again.
out | There is a goose in {at}. Nobody mentions it. The goose has noticed that nobody mentions it.
out | They have planted what they had left in {at}, and stand in front of it in the evenings.
out | The well is good, they say in {at}. They have said it {odd} times today.
[=1]
The baker is out of flour and is kneading, for the shoulders.
Everybody has been invited to supper by everybody, and is very sorry that they cannot come.
Dogs are being told that there are bones in heaven.
The church mice have moved to the library.
There is a kind of bread now that is mostly holes. People are grateful for the crust.
One gets half a loaf, on showing a hungry face. Nobody has had to practise.
A child asked what cake was like. {Few} people began to explain at once, and then all of them stopped.
The soup has been stretched. One can read the bottom of the pot, where it says who made it.
Somebody has put up a picture of a ham. It is quite well painted. It has been turned round again.
The jam is locked up. The key is with somebody who does not like jam.
They have begun to count the peas aloud, so that it sounds like more.
People have stopped saying "enjoy your meal". They say "well, then".
The market is open. One can buy string, buckets and a clock.
Everybody has become very interested in roots.
The scales show the weight of the paper, and one pays for that.
At night one hears people going to the larder and coming back.
[]
out | Everybody in {at} has gone to bed early. It is warmer, and one is not asked.
out | They have written to the city. The letter does not mention it until the last line.
[=1]
The bread knife has been put away, so that nobody has to see it.
Somebody gave up their share, and then {few} others did, and in the end it lay there and nobody could eat it.
People are talking about recipes in the way in which one talks about the dead.
The mice have been seen leaving, with their children.
One gets up later. It makes the day shorter.
The baker sleeps in the shop, next to the last sack.
There is soup made of soup.
Nobody throws anything at the pigeons, and the pigeons have noticed.
`),kl=M(`
[ail_rust]
It starts in the hands. The windows are kept shut, and people wave to one another through them.
It starts in the hands. Everybody is looking at theirs, and then quickly somewhere else.
One feels it in the stairs first. The street has gone very quiet, and listens.
The doors have been chalked, and somebody goes round in the evening and leaves soup on the steps.
Nobody shakes hands any more. They nod, with great care, as if that could break too.
People are carrying oil from house to house, and knocking with their elbows.
It is a dry sort of tiredness, and it does not go away with sleep. The lamps are left on.
The bells have been wrapped up. Everybody can hear who is coughing.
[ail_yawns]
One person began, on a Tuesday. Whoever reads about it has it too.
It began at the back of the school and was at the front within a minute.
A speech was interrupted by the audience, then by the speaker, and then by the statue, if one can believe the first row.
It is quite harmless. One only sees the inside of everybody.
The doctors have advised people not to look at one another. The doctors were seen to do it as well.
They tried closing the shutters. The shutters creak open again, very slowly, and that sets it off.
[ail_giggles]
It is catching. The court has had to adjourn, and so has the school.
Nobody knows what was funny. That is what is so funny.
Two people met on the stairs, and that was enough.
The word "butter" can no longer be said. The bakery uses a sign.
The doctors came at once, in a serious mood, and had to be led out.
At night it goes from house to house. One hears it stop, and then somebody remembers.
[ail_slow]
About nine minutes a day. They arrive when everything is over, and are very relaxed about it.
They are saying good morning at noon, and mean it.
The soup is cold before anybody has lifted the spoon. They blow on it anyway.
A quarrel was begun on Monday and is expected to be reached by the weekend.
The pigeons have started walking.
They wave when one has gone past. It is a kind of light one can still see when the lamp is out.
[ail_lost]
Names first, then where one has put the door. Everything has a label on it now, and somebody is reading them aloud.
People go into a room and stand there. There are {some} people standing in rooms.
They greet everybody, to be on the safe side. It has become a very friendly ward.
{Few} dinners were cooked in one house, by the same person, who was pleased each time to have thought of it.
Whoever still knows something is asked to stay at home and be called on.
Somebody has forgotten that they do not like one another, and nobody wants to be the one to remind them.
[ail_echo]
One is asked how one is, and asked how one is. The doctors have been told, and told.
All conversations take twice as long, and nobody has noticed any loss.
"Good night" is followed by "good night". It is rather nice. It is rather nice.
The town crier has resigned, on the grounds that there is no need, no need.
Lovers do not mind. Lovers do not mind.
Every bill is read out twice and has been paid twice, once by mistake.
`),Il=M(`
It came from {from}, on somebody's sleeve.
It came from {from}, with the post.
It came from {from}, over the bridge, in the evening.
It came from {from}, in a borrowed hat.
It came from {from}, with somebody who only wanted to say hello.
It came from {from}, in a basket of washing.
It came from {from} on the {numeral} o'clock tram, sitting down.
It came from {from}. Somebody had gone there to ask how bad it was.
It came from {from}, with a cup that was being returned.
It came from {from}. They had been told not to share the whistle.
It came from {from}, with a cousin who had not wanted to worry anybody.
It came from {from}, and nobody is saying with whom, and everybody is looking the other way out of kindness.
wind | It came from {from}, with the wind, says the wind side of the street.
rain | It came from {from}. {Few} strangers had been standing in the same doorway, out of the rain.
snow | It came from {from}. One can follow the footprints.
`),vl=M(`
[ail_rust nobodylost =3]
It took {took}. Everybody is still there. They have counted twice.
It took {took}. The windows were opened, all of them at the same time, and one could hear it in the next ward.
It took {took}. On the first evening everybody shook hands with everybody. It lasted until midnight.
It took {took}. They have burnt the gloves and kept the soup pots going.
[ail_rust lost =5]
It took {took}. {Lost:chair} {lostis} empty. The windows are open again.
It took {took}, and {lost:person/people} did not live to see the end of it. Their lamps are being lit by the neighbours.
It took {took}. {Lost:name} {lostis} being read out in the evening, slowly, by whoever can.
It took {took}. {Lost:coat} {lostis} still in the hall. Everybody else has gone out into the street and stands close together.
[ail_yawns]
It took {took}. There was cake.
It took {took}. Everybody has slept, and everybody has apologised.
It took {took}. The last one was at a wedding, and was taken for emotion.
It took {took}. They have kept the habit of putting a hand up, for the look of it.
It took {took}, and nobody can say who stopped first.
[ail_giggles]
It took {took}. Some of them miss it.
It took {took}. The court has sat down again and is looking at the ceiling.
It took {took}. Now and then somebody says "butter", quietly, and leaves.
It took {took}. {Few} engagements have come of it.
It took {took}. People are serious again, but it does not suit them.
[ail_slow]
It took {took}, and for them a little less.
It took {took}. Some of them have asked whether they might stay like that.
It took {took}. They have caught up, and say that there was nothing there.
It took {took}. A great many greetings arrived all at once.
It took {took}. The rest of the soup was eaten warm.
[ail_lost]
It took {took}. The labels are still there. It is nice to be called by one's name, say the doors.
It took {took}. {Few} people have gone back to the wrong house and are staying.
It took {took}. They have remembered everything, and are sorry about some of it.
It took {took}. Everybody knows again whom they do not like. It has not really caught on.
It took {took}. One umbrella has remained that is nobody's.
[ail_echo]
It took {took}. Conversations stop now where one had been used to a second chance.
It took {took}. The silence after a sentence feels like a missing step.
It took {took}. Some couples have gone on doing it, on purpose.
It took {took}. The town crier has been given the job back, and a second bell.
It took {took}, all in all, all in all.
`),Tl=M(`
They have a board and a drum and cannot carry both. People say it is the longest march the ward has ever seen, measured per person.
They walked up and down until supper and were then asked in.
There was one speaker and one listener, and both of them agreed with every word.
The police were sent for. There is one of them, too. They are walking together now.
Somebody held the other end of the banner for a while, out of politeness, without having read it.
They have announced that they will be back tomorrow. People have promised to bring a chair.
Traffic was stopped for them. There was no traffic. It was felt to be the least one could do.
They chanted, and had to do the answers as well.
A child marched along for a while and asked what they wanted. After that there were two opinions.
The other side sent somebody to negotiate, and the two of them have been seen eating plums.
They had written both sides of the sign, for the way back.
rain | It rained, and somebody held an umbrella over the sign.
`),El=M(`
[over_bread]
It is about bread. It is nearly always about bread.
It is about bread. They are carrying the empty baskets, and very high.
It is about bread. The bakers are marching at the front, with nothing in their hands.
It is about bread. They are not shouting. They are holding up their plates.
[over_work]
They would like to know what the work is for.
They have worked it out: whoever has the least has done the most, and somebody must have noticed.
They are sitting on their tools. The tools are said to be grateful.
They would like to be paid in something that is there.
[over_rule]
{Ruler} {decide}, and they would like that to stop.
They do not want to be ruled by {ruler} any longer.
They do not want to be ruled as they have been. They have {some} suggestions, and all of them are different.
They would like to decide for themselves, and have been unable to decide who should say so.
They walked past the place where things are decided, and nobody was in.
[over_seconds]
There are too few seconds and too many people who would like a child.
They are carrying empty prams. Nobody on the pavement said anything.
"There are only 3,600 of them," says the board. On the back it says: "So what?"
They stood on the numerals for an hour and would not move over.
[over_all]
The list is nine pages long and begins with the weather.
Everybody has brought a board of their own, and the boards do not agree.
It is about all of it. They have been asked to begin somewhere, and that is one of the points.
They are against. Most of them know against what.
[=0.8]
In {at} the machines are standing still, and one can hear the birds complain about it.
{Few} people went along because it was going their way.
At the end of the street they were given tea, and that made it difficult to go on.
rain | It rained, and the boards ran. They are now simply against blue.
snow | They sang to keep warm, and then it was more of a choir.
`),Cl=M(`
[r0]
The oldest have asked for a cushion, and for things to be said again.
The first thing the oldest decided was that it had been done before.
[r1]
Everybody decides now. The first meeting is still sitting.
It takes longer, and afterwards everybody is to blame. That is felt to be fair.
[r2]
There is a cup with slips in it. People are very polite to the cup.
The lot decides. The first thing it decided was that it should be Thursday.
[r3]
Whoever is most upset decides. The meetings have become livelier, and shorter.
People have been seen practising in front of the mirror.
[r4]
The first law concerns breakfast.
The bakers begin at three in the morning. By the time anybody objects it has been decided, and smells good.
[r5]
It is a large hat. It was passed round the whole ward, and came back with a sandwich in it.
Twelve people are drawn on the first of the month and look at one another.
[r6]
The first decision was about the time at which one goes to bed. The second was about pudding.
They have been very fair so far. They have only asked "why" {odd} times.
[r7]
They ask to see one's hands first.
Whoever has built the most decides, and can never be found, because they are up on something.
[r8]
Nobody decides now. It was the only thing they could agree on.
It is going just as before, only without the speeches.
[r9]
Everybody has begun to come late. The meetings now start in the middle of the night.
The last person to arrive decides. The door has been oiled, so that one can slip in quietly.
[r10]
The richest person has been counted {few} times, and is pleased, and has been asked to pay for the hall.
There was a scuffle for the second place.
[r11]
The best listener decides. It is a little uncanny how quiet it is in the hall.
They say nothing for a long time, and by then most people have solved it.
[r12]
The machine decides. It has asked whether they are sure, and they have asked it whether they are sure.
It gives three reasons for everything, and the third is always kind.
`),Bl=M(`
[over_bread]
over a loaf that was a finger shorter than agreed
over the weight of a pound
over who had eaten whose seed corn
over a crust, and over who had called whom one
over the question of which side the butter goes on
over a cake that was sent back with a piece missing
[over_idea]
over who invented the {ideaname}
over which way round the {ideaname} is held
over whether the {ideaname} was ever any good
over who has to have the {ideaname} mended
over the plural of {ideaname}
[over_faith]
because the bell of {faithname} rang before breakfast
over a prayer said on the wrong side of a line
over whether one may smile at a feast
over {faithname}, and what they had been heard to say through a wall
over which way one faces when one means it
[over_noise]
over a drum
over singing after dark
over a clock that is a minute fast
over a trombone, and the hour at which it is learnt
over who had woken whom
[over_word]
over how to pronounce the word for "yes"
over the letter k
over what the old song actually says
over a word that means "neighbour" on one side and something else on the other
over who had said "well, well", and how
[over_line]
over where one of them stops and the other begins
over a tree that leans across
over a path both of them walk on
over a fence, and which side of it is the good side
over a puddle that belongs to one of them and is stepped in by the other
[over_nothing]
over nothing, to begin with
and neither side is able to say why
over a look
over something that somebody is said to have meant
over a joke that was explained
over who had greeted whom first, and whether that was a greeting

`),Dl=M(`
The bridge is being crossed by two people, and both of them deliver the post.
The curtains on that side have been drawn. One can see them move.
Recipes are being sent back.
Both sides are being extremely polite, and it is unbearable.
Each of them has begun to call the other one "over there".
The children have been told not to wave. They now wave with their feet.
{Few} couples live across the line and are having a quiet supper.
Somebody has painted over the signpost.
Both have put up a lamp, so that the other one can see how little they are thinking of them.
A football has gone across and is being held.
The trams go through without ringing.
Everybody knows somebody over there who is all right.
Two old friends now meet in the middle, by accident, on {day}s.
The weather report no longer mentions the other side.
A cup was lent across the week before. It has become a matter of principle.
rain | It is raining on both of them, and each of them says that it is raining more on theirs.
snow | A snowball was thrown. It has been drawn from both sides.
In {at} they have turned the benches round.
Letters are being returned with the spelling corrected.
Somebody in {other} has taken up the trumpet, and practises towards {at}.
They have each invited everybody else to a party on the same day.
The people who live on the border are getting two sets of advice.
There is a wall of glances. One can walk through it, but nobody does it for pleasure.
Nobody is quite sure whether one may still use the other one's recipes.
In {other} they have begun to lock the doors, and do not know where the keys are.
Children are not to play with each other any more, and are doing it behind the shed.
`),Ql=M(`
Somebody's child married somebody's child, and it would have been awkward.
Nobody could remember which side they were on.
They were snowed in together for four days.
It was settled by a game of draughts, which both sides lost.
A child asked what it was about, in front of everybody.
A pot of soup was carried across, and nobody sent it back.
It turned out that both of them had been waiting for a letter.
Somebody sneezed on the one side, and somebody said "bless you" on the other.
Both sides had written the same song about it.
The person who had kept the list of grievances lost it, and could not bring themself to begin again.
The football was given back, washed.
Two old people sat down on the line, back to back, because there was no other bench.
Both had ordered the same bell to drown out the other. They now ring in turns.
It was found that each side had been feeding the other one's cat.
Somebody said "well", and somebody else said "well". The rest was formalities.
Both delegations got into the same lift. It stuck. It was the best thing that could have happened.
Neither side apologised. They both brought cake, and the cakes were the same.
A bridge had to be mended, and it can only be held from both ends.
Somebody had to go across to fetch a doctor. The doctor came with {few} others and a lantern.
There was one umbrella and a sudden shower.
They have agreed that it was the fault of somebody who does not exist. A small monument is planned.
winter | It was so cold that the nearer stove won.
newyear | It was last year's quarrel, somebody said, and one ought not to carry everything over.
Somebody returned a ladder, and stayed for supper.
They found out that both of them had been waiting for the other one to say it first.
Both sides came with a list. They swapped the lists and laughed until it was dark.
It was over before anybody noticed. One morning the doors were simply open.
Two bakers had been meeting in secret all along. It was the biscuits that gave them away.
rain | It rained so hard that everybody had to stand under the same roof.
A child from {at} and a child from {other} had long since made it up, and wanted to know what was taking so long.
The papers were signed on the back of a pram.
There was a great deal of clearing of throats, and then there was soup.
They have exchanged two benches, facing each other.
`),Sl=M(`
Nobody has told them to. They say it has always been like that; it has been three years.
It has never been decided. If one asks who began, everybody points at somebody else.
Visitors are not told. They find out by being the only ones who are not doing it.
It is three years old, and people already say "in the old days".
There is a right way to do it, and {few} wrong ones, and all of them are done.
The children think that it is a law of nature.
Somebody tried to move it by an hour. They live in the next ward now.
There are {few} explanations for it. The most popular one has a goose in it.
Those who do not do it are looking out of the window, to see whether the others do.
It began with one person, who had only wanted to be left alone.
It is good for the back, they say, and for the neighbourhood.
Nobody enjoys it particularly, and nobody would miss it.
It is said to bring luck. Not doing it is said to bring conversation.
There is a tune that goes with it, and a biscuit.
One need not know anybody. That is the best thing about it.
The cats have noticed, and are there first.
It is done by people who otherwise agree on nothing.
Somebody has written a guide to it. It has {few} pages, and most of it is about shoes.
A stranger once asked what it was for, and everybody was very interested in the answer.
It is the one thing in {at} for which nobody is late.
It takes a few minutes, and one is looking forward to it all day, or looking back on it.
One does it without thinking. If one thinks about it, it goes wrong.
Somebody once forgot. It is still mentioned.
A dog does it as well. Nobody has taught it.
In the next ward they say that they had it first, and do it wrongly.
It is what people miss when they have moved away.
`),Ml=M(`
It lasted {took}.
It lasted {took}. The last three did it for the sake of the other two.
It lasted {took}. One evening nobody came, and everybody thought that they were the only one who had not.
It lasted {took}, and then somebody asked why.
It lasted {took}. The biscuit that goes with it is still being sold.
It lasted {took}. There is one person who still does it, at home, with the curtains drawn.
It lasted {took}. The young say that it was a bit much. The old say that one had to be there.
It lasted {took}. People stand about at that hour now and have the feeling that there was something.
It lasted {took}. The schoolbook calls it "ancient".
It lasted {took}. It had never been decided, and so it could not be abolished either. It simply did not happen.
It lasted {took}. Next door they have begun to do it, as a novelty.
It lasted {took}. Somebody wanted to be paid for it. That was the end.
It lasted {took}. It was moved to a better time, and nobody has found it there.
It lasted {took}. There was no quarrel. It was raining, and then it was raining again.
It lasted {took}. The last one to do it did not know that they were the last one.
It lasted {took}. It has been put into a song, and that is usually the end.
It lasted {took}, and people say that it was twice as long.
It lasted {took}. A committee had been formed to preserve it. That may have been what did it.
`),Fl=M(`
They put it down to never having hurried.
They put it down to spite.
They would like everybody to go home now.
They have been asked for advice, and it was: soup.
They say that the first eighty years are the noisiest.
A cake was brought. They asked who it was for.
They have been measured, weighed and drawn, and would like the drawing to be done again.
They say that one simply must not stop, and that nobody ever listens to the word "simply".
They remember everybody's name, and use the wrong ones on purpose.
Asked for their secret, they looked round and closed the door, and then they asked for yours.
They still have a tooth and introduce it to people.
They walk round the block every day. The block has been moved a little closer.
They have outlived {few} chairs.
They say that they are not old. They were early.
waker | They remember the Waking, and correct the schoolbook in pencil.
snow | They have seen {odd} winters worth talking about, and this, they say, is not one of them.
Everybody has asked how it feels. They say: like yesterday.
They say that they have not been this old before, either, and are finding out.
They get up at five, so as not to miss anything, and complain that there is nothing to miss.
They have asked for the music to be a little louder, and the speeches a little shorter.
They have forgiven everybody, and keep a list.
`);var Ll=M(`
[=5]
{nameA} has made the {ideaname}
[=1]
{nameA} has invented the {ideaname}
The {ideaname} has been invented, by {nameA}
{nameA} has built the first {ideaname}
There is {anidea} now, says {nameA}
`),Rl=M(`
The neighbours have asked for one.
Nobody had known that this was missing.
It is not for sale yet.
The first one is held together with thread.
{At} is divided about it.
It has been given a shelf of its own.
{a} says that it was lying there all along and somebody only had to pick it up.
It took {few} attempts. {a} has kept them all, and is fondest of the second.
{a} had been looking for something else, and has still not found it.
It was finished at four in the morning. By five the whole street knew.
{Some} people have been to see it. {Few} of them understood it, and are now unbearable.
It was tried out on a cousin. The cousin is well and would like to do it again.
Somebody asked what it is good for. {a} looked at them for a long time.
Three people say that they had the same idea in spring.
There is only the one so far, and it is not to be touched. Everybody has touched it.
{a} had said nothing for {few} weeks, and people had begun to bring soup.
It had been called impossible by {few} people, all of whom have ordered one.
The first one was built out of a tea strainer and stubbornness.
{a} has asked for more string.
It has been shown to the children, who found {few} other things that one can do with it.
It is smaller than one thinks, and louder.
There is a manual. It says: "Try."
{a} drew it in the soup first.
The second one is already better, and {a} is a little jealous of it.
It stands in the window, with a cloth over it, and there is a crowd in front of the cloth.
Nobody has fallen off it yet, and it was not until then that anybody thought of that.
It is said that one had to be there.
The old way of doing it has been asked for a comment.
{a} does not think that it will catch on. They have ordered thread for {lots}.
{a} is {ageA}, and says that at that age one no longer asks whether something is allowed.
young_ | {a} is {ageA}. There is a waiting list, and a bedtime.
young_ | {a} is only {ageA}, and had been told not to play with it.
aged_ | {a} is {ageA} and says that they would have done it sooner, but there had always been something.
aged_ | At {ageA} one has time, says {a}, or none at all. In both cases one should begin.
[=2.2]
"{TradeA}," it says in the register under {a}. Something will have to be added there.
{a} is in the register as "{tradeA}", which does not explain it.
{a} is registered as "{tradeA}", and did it in the evenings.
kidtrade | The register still has {a} down as "{kidtrade}". That is roughly how it happened.
[=2.6]
It began as the {fromidea}. Then somebody dropped it.
It is descended from the {fromidea}, on the noisier side.
The {fromidea} is said to have been the parent of it, and to be proud, and a little hurt.
It began as the {fromidea}, and was going to stay one, but {a} would not leave it alone.
{fromby}, who made the {fromidea}, came to have a look, walked round it twice, and nodded.
[=9]
onparent | "It cannot be done," {elder_} had said. {elder_} is {a}'s parent, and has one now.
onparent | {elder_} had told {a} to leave it alone. {elder_} is telling the whole street about it.
onparent | {a} showed it to {elder_} first. "What is it?" asked {elder_}, and has been polishing it ever since. That is what parents are for.
[=2]
hall | There are {count} inventions now, and nobody can find anything.
snow | It snowed for {few} days. {a} says that one has to do something.
rain | It was raining, and {a} was in a mood to take things apart.
storm | The lamp went out in the storm, and {a} went on by feel. That is where the handle comes from.
fog | It was so foggy that one could only think.
winter | It was winter, and there was nothing to do but think and put wood on.
newyear | {a} had resolved to give this up at New Year.
[=6]
sp | The thought came with the news.
sp | {a} read something in the paper and got up from the table. This is what came of it.
sp | They have something of the kind in the larger world, the paper says. {a} did it from memory, and it is not the same at all.
[=2]
strike | It was tried out next to the big bell. It is not known whether it makes a noise.
smallhours | It came to {a} in a dream, and was still there in the morning.
lume | It glows slightly. In {at} everything does.
thedate | It has been stamped with the day on which it was made, twice.
harbour | It floats. Nobody had asked.
flower | The bees have already made themselves at home in it.
balance | It works better on the way back than on the way there.
crumb | One can also spread something on it.
works | The foundry has offered to make {lots} by Friday.
curtain | It was shown in the interval, and people were late for the second act.
fast | The Fast party wants it sooner and the Slow party would like it to stop.
eleventh | It was finished at the last minute. Nobody had set a time.
out | There is no workshop out there. It was made on a crate.
[=2.6]
i_lamp | It was tried out at night, and the whole street came to read by it.
i_lamp | The moths were the first to have an opinion.
i_lamp | It has been put in the window, and people have begun to walk home that way.
i_bell | It has been hung up, and nobody may ring it, and everybody has rung it.
i_bell | Strike has sent somebody over to listen.
i_wheel | It rolled off on the first evening and was found in the next street, leaning against somebody's door.
i_wheel | It has been going round ever since, and people have begun to talk to it.
i_basket | It has been to market and back, without complaint.
i_basket | The first thing that was put into it was a sleeping child.
i_basket | It has been filled, emptied, turned over and looked at from below.
i_book | It has one reader so far, and they are not giving it back.
i_book | There is a ribbon in it, at page {lots}.
i_knot | It took {a} {odd} days to tie, and nobody has got it open.
i_knot | It is being handed round. Everybody holds it for a moment and passes it on with both hands.
i_seed | It has been put into a pot, and the pot is being looked at.
i_seed | There was a discussion about which end is up.
i_kite | The string was let out until there was no more string.
i_kite | {Few} children have asked for it back. It had never been theirs.
i_teacup | It was tried with tea. It was better.
i_teacup | There is a saucer to go with it, which does nothing.
i_mirror | {a} has looked into it for a long time, and now says good morning to everybody.
i_mirror | For the time being it hangs facing the wall.
i_spyglass | The queue for it goes once round the house.
i_spyglass | Everybody looked at their own window first.
i_key | It has been tried in every door of the street, politely.
i_key | {a} wears it round their neck and sleeps on their back now.
i_letter | It has arrived already, although nobody had posted it.
i_letter | It was read aloud, and then folded along the old lines.
i_song | It has {few} verses. It is the last one that does it.
i_song | People who heard it on the stairs stayed on the stairs.
i_pillow | It was tried out on {day}. {a} has not been seen since, but can be heard.
i_pillow | The test took all night and was a success, as far as anybody can remember.
i_pillow | {Some} people have asked whether they may try it, all of them yawning.
i_pillow | It has been passed round the office. The office is closed.
i_umbrella | It was opened indoors, in the interests of science.
i_umbrella | There is room for {few} under it, if they like one another.
i_thread | {a} has pricked every finger, and says that it was worth eight of them.
i_thread | One sees it only when the light comes from the side.
i_thread | It is very long. {a} has gone to look for the other end.
i_thread | Somebody pulled at it. In the next street a curtain came down.
i_thread | There is one spool of it, and it is kept with the spoons.
i_thread | {a} has sewn on a button with it, to be sure. The coat may now be used as a tent.
i_boat | It has been launched in a washtub.
i_boat | It was christened with tea.
i_ladder | It was tried out against nothing at all, and held.
i_ladder | The top rung is said to be the interesting one.
i_stamp | The first impression is on {a}'s sleeve.
i_stamp | Everything in the kitchen has been stamped.
i_coin | It was tossed, and everybody looked at {a}.
i_coin | Nobody would take it in payment, and nobody would give it back.
i_shadow | It has to be kept out of the sun, which does not make it easier.
i_shadow | It was seen going home by itself.
i_shadow | It was laid out on the floor and walked round. {a} asked for shoes to be taken off.
i_clock | There was some concern. There are a good many clocks already.
i_clock | It has been set to the right time, with an apology.
i_clock | The other clocks have been told about it gently.
i_clock | Somebody held a watch against it. It has been asked not to do that in front of people.
i_loaf | The first slice was eaten in silence.
i_loaf | It is {few} days old and still warm.
i_chair | It has been sat on by everybody who knows {a}, one after the other, with their eyes shut.
i_chair | Nobody who has sat down on it has said a word against it, or got up.
i_door | It stands in the yard by itself, with a frame. People walk round it.
i_door | It was opened, and shut again, and then the neighbours were fetched.
i_door | {a} has asked people to knock. So far nobody knows on which side.
i_hat | It suits nobody. It is not for that.
i_hat | {a} wore it to the bakery and came home with {few} orders.
i_needle | It was lost for a whole afternoon. That was the worst of it.
i_needle | It is kept in a box, the box in a drawer, and the drawer is watched.
i_feather | It has been weighed, with the window shut.
i_feather | Somebody sneezed at the demonstration. It has since been found again.
i_bubble | It has lasted since {day}. Everybody is breathing very carefully.
i_bubble | One may look at it. One may not point.
i_drum | It was tried once, at noon, and the neighbours have been very understanding.
i_drum | The cups in the cupboard still join in a little.
i_drum | It has been wrapped in two blankets, and one still hears it think.
i_broom | It stands in the corner by itself. That alone is worth something.
i_broom | The yard has never been so clean. {a} had only wanted to show how one holds it.
i_map | The first thing that everybody looked for was their own house.
i_map | It has been folded {few} times, and never twice the same way.
i_whistle | The dogs of {few} streets were there within the minute.
i_whistle | It was taken away from the children, and then from the grown-ups.
i_candle | It was lit on {day} and has hardly got any shorter.
i_candle | Everybody has blown at it once.
i_puppet | It bowed before anybody had touched it.
i_puppet | It only does what one does, says {a}. {a} had not been doing that.
i_button | It has been sewn on to a coat, and the coat is no longer the same.
i_button | It has four holes, and {a} was offered a house for it. A small house.
i_button | It was handed round on a saucer, and counted afterwards.
i_pipe | One puts an ear to it, and then one calls the others.
i_pipe | Somebody was heard at the other end. It was {a}, who had gone round to look.
`),Ul=M(`
[=4]
A better {ideaname}
[=1]
The {ideaname} has been improved
{nameA} has improved the {ideaname}
A new kind of {ideaname}
There is a better {ideaname} now
`),xl=M(`
[!own_]
{nameA} has improved it.
It is by {nameA}, who had lost patience with the old one.
{nameA} only wanted to mend it.
{nameA} took one apart to see how it worked. It works better now.
{nameA} says that it was a question of leaving something out.
{nameA}, who is {ageA}, had been told that one cannot improve it.
{nameA} had borrowed one, and did not like to give it back as it was.
[own_ =6]
{nameA}, who made the first one, could not leave it alone.
{nameA} made the first one as well, and says that this is how it was meant.
It was {nameA}'s to begin with. They have apologised to everybody who bought the old one.
[!own_]
It is by {nameA}, who had borrowed one and taken it back in a different condition.
{nameA} had an idea about it in the bath.
{nameA} had dropped theirs. Putting it back together was the whole invention.
{nameA} has added something, and will not say what.
{nameA} has taken something away, and nobody misses it.
{nameA} says that it had been asking for it.
It was {nameA}'s doing. They had been awake anyway.
{nameA} had complained about the old one for so long that they were given a screwdriver.
{nameA} wanted one for a child, and children notice everything.
{nameA} turned it round. That was all.
=1 | {nameA} is {ageA}, and had been using it the wrong way since childhood. It turned out to be the better way.
{nameA}, "{tradeA}" by the register, had needed one for work.
[!own_ =1.2]
{nameA} had lent theirs to somebody, and had wanted it to come back by itself.
It began with {nameA} sitting on one.
{nameA} had taken one apart to see why it worked, and then could not leave it alone.
{nameA} had been asked to mend one, and went a little further.
{nameA} had only wanted to get the lid off.
{nameA} worked on it for {few} weeks, and has talked about nothing else for {few2}.
{nameA} had been told that there was nothing about it that could be improved, and took it personally.
It was {nameA}, with a hairpin.
{nameA} had drawn it on a napkin, and lost the napkin, and remembered it better than it had been.
{nameA} did it on a bet. It was about soup.
`),Nl=M(`
It now also works for left-handed people.
It is lighter, and no longer smells.
The old ones are being given to relatives.
It does what it did, twice.
One can now switch it off. Nobody had thought of that.
It fits into a pocket, provided one has the coat for it.
It has a handle. People had been asking what one holds it by.
It is quieter. Some people miss the noise and make it themselves.
It has {few} settings, and everybody uses the second.
It no longer has to be shouted at.
It comes in two colours, and there are already two parties.
It used to take two people. Now it takes one, and the other one watches.
It can be wound with one finger.
It does not stop when one looks at it any more.
It has been rounded off at the corners. The children had been doing that with their heads.
It is waterproof, up to a point, and the point is marked.
It is faster. Nobody knows what to do with the time.
It lasts {few} times as long, and so the shops are against it.
The manual has been cut to one page, and the page says: "You will see."
The {ord_} version, and the first that does not have to be explained to visitors.
People stand in front of the old one and say "how did we ever".
The old one has been put in a glass case, where it goes on doing it.
It has one wheel fewer. Nobody can say where that wheel went, or what it had been doing.
There are now people who only like the old one.
It starts by itself in the morning. It is being looked into.
The screws are all the same size now. This has been called the end of an era.
It is {ideaage:year} since the first one. Everybody says that they had always known it could be done better.
{ideaby}, who made the first one, has said that it is very nice, in that voice.
{ideaby}, who made the first one, was the first to order this one.
ideabygone | {ideaby}, who made the first one, did not live to see it. Their name has been left on the lid.
snow | It also works in the snow. That has just been found out.
rain | It rusted for years, whenever it rained. It rained on it all day, in front of witnesses, and nothing happened.
One can now also use it with gloves on.
It stands by itself.
It no longer has to be warmed up in bed.
It goes round corners.
It has a second side, and the second side is for guests.
It weighs half as much, and people keep throwing it over their shoulder.
It is available in a size for children, which most grown-ups buy.
It no longer rolls off the table.
It can be repaired with a spoon.
One does not have to believe in it any more for it to work.
It has been given a hook. It is wonderful how much that changes.
It makes a little sound when it is ready. People have begun to wait for the sound.
It now stops at the right moment. The moment has been discussed at length.
It does not mind the damp.
It has a window in it, so that one can see that there is nothing to see.
It is as good as the first one was said to be.
Two of them can be put together, and then they are company for each other.
It is easier to clean. This is said to be what will last.
It is a little prettier than it need be, and that is why everybody wants one.
The part that always broke has been left out, and nobody had known that it was not needed.
It forgives a great deal now.
The older people have been shown how it goes. They showed the children that it also goes otherwise.
It used to be quicker to do it by hand. It is still quicker by hand, but nobody does it.
It can be put away. The old one was always simply there.
winter | It no longer freezes up. In winter they had been taken to bed.
`),Ol=M(`
It worked once, when nobody was there.
It did the opposite, reliably.
It is now a very good doorstop.
It went off in the night and has not come back.
The committee thanked them.
It cried.
It works, but only downhill.
It turned out to be a hat.
It ran for {few} minutes and then lay down.
It needs {few} people to hold it, and one to hold them.
It does exactly that. Nobody had thought about what happens next.
It has asked to be left alone.
The neighbours have asked for a wall.
It works as long as one does not need it.
{a} says that it was only meant as a question.
Everything that was in the room is now in the next room.
It has been put in the cellar, and one can hear it trying.
The goose is afraid of it. The goose is right.
It works perfectly. It is only that there are {few} easier ways, and one of them is not doing it.
{a} has sold it to somebody who collects such things. They have {some}.
Rain got into it, and it seemed happier.
It was demonstrated twice. The second audience had not heard about the first.
A child uses it as a boat.
{a} is already drawing the next one. The next one has a lid.
It was switched on in the presence of {few} guests. They have been very kind about it.
It works. It is not known what one would have to do to make it stop.
It works on {day}s.
It does it, but not here. {Few} letters have come from the next ward.
The patent office has framed the application.
It went well until somebody clapped.
It has one lever too many. It is the one marked "on".
{a} had warned everybody. Nobody had known of what.
It is said to be ahead of its time. It is also behind the shed.
It did it so slowly that the audience went home, and it is still at it.
It is lovely to look at, and that is how it is being used.
The drawing worked much better.
It needed only a little push. It was given one, and is in the river.
It has a mind of its own, and the mind is elsewhere.
It does it only for {a}.
The screws came out one after the other, as if they had been waiting for somebody to begin.
It exploded, but in the right order.
{a} has explained what went wrong. It took longer than building it.
It is used to press flowers.
It gave off a smell of toast, and everybody agreed that this was something.
It has been given to a school, as an example.
Somebody hung their coat on it, and it has been a coat stand ever since, and a good one.
`),Jl=M(`
[=3]
Everybody has {anidea} now
[=1]
There is {anidea} in every house
One can no longer imagine life without the {ideaname}
The {ideaname} is everywhere
`),Kl=M(`
[=2]
{Took} ago there was one.
[=1]
{Took} ago there was one, and a crowd round it.
{Took} ago there was one, and people asked what it was for.
It has taken {took}.
It has taken {took} from the first one to the last doubter.
{Took} ago nobody had heard of it.
{Took} ago it was a curiosity.
{Took} ago one had to go and visit it.
Within {took} it has got into every house.
In {took} it has become a thing one simply has.
{Took} ago it was an idea, and not everybody thought it a good one.
`),Hl=M(`
It is hard to imagine what people did before.
People who do not have one say so before one has asked.
There are drawers now that are exactly the size of it.
The word is used for other things as well by now. One can {ideaname} somebody a good morning.
One no longer gives it as a present.
Children ask what one did in the evenings.
{ideaby}, who made the first one, still has the first one. It is the only one that squeaks.
{ideaby} made it. They are pointed out in the street, and look behind them.
ideabygone | {ideaby}, who made the first one, did not live to see it. They would have been embarrassed.
Nobody reads the manual any more. That is how one knows.
It has begun to turn up in songs, between "heart" and "lamp".
In {few} houses there are two.
It is mended on every corner, and nobody can say how it works.
The first jokes about it have already gone out of fashion.
It is asked for at weddings by name.
One notices it only when it is missing.
There is a drawer in every kitchen with the bits of old ones.
People say "the good one", and mean the one they are not allowed to touch.
The grandparents have one too. It is under a cloth.
Nobody can remember having laughed about it.
The last person without one has been visited by a delegation.
There are {few} rules about using it at table.
Nobody can say when they got theirs. It has always been in that drawer.
There is a proverb with it in it, and it is not a very good proverb.
People recognise their own by the scratches.
It is lent out without a receipt.
Somebody has {few} of them, and is regarded as eccentric.
The shops have stopped putting it in the window. It is on the counter, next to the string.
It is explained to visitors before they are shown to their room.
If one has forgotten it one goes back, even from the end of the street.
It has turned up in a painting. There it is the only thing that is well done.
There is a quarrel in every family about who had it last.
It is left out for the night, like the milk.
There used to be a word for people who had one. There is now a word for people who do not.
It is what one takes along if there is a fire, after the children.
The first thing one learns to draw is a house, and the second is that.
{ideaby} made the first one, and has never had to pay for a coffee since.
It is being used for {few} things for which it was not intended, and is better at them.
Old people hold it differently. One can tell by that who still remembers the first ones.
Everybody complains about it, and that is the surest sign.
[=2.6]
i_lamp | At night the whole city looks as if somebody were at home.
i_thread | Everything is hanging together by it, and holds.
i_clock | They do not all agree, but one can hear that they are trying.
i_pillow | Mornings have moved back by about a quarter of an hour.
i_drum | At six in the evening one has to shout to be understood, and nobody minds.
i_door | People say "come in" now even when nobody has knocked.
i_button | Hardly anybody's coat is open any more.
i_basket | One sees people carrying a great deal, and looking as if it were nothing.
i_shadow | On sunny days it gets rather crowded on the pavements.
i_song | It is whistled by people who cannot whistle.
Somebody has put up a notice to say that it has gone too far. People have hung theirs on it.
There is a right pocket for it.
There are people who wear it on Sundays only.
It has a pet name. Nobody admits to it.
It is what one asks for first after a move, before the bed is up.
At the bakery they keep a few behind the counter, for people who have forgotten theirs.
`),Yl=M(`
The children ask what it was.
It is in with the string and the candles.
There is one in the museum, and one in {few} attics.
It was very much loved. One can tell by the wear on the handle.
Everybody had one. Nobody can say when they last saw it.
It lasted {idealife}. That is longer than most hats.
Somebody still mends them, and nobody has had the heart to say anything.
It is brought out at birthdays and looked at.
People still make the movement with the hand.
Nobody did away with it. Everybody only bought something else.
The word is still used by people who do not know that it was a thing.
One can get {few} for a button at the market, and has to take them.
{ideaby}, who made the first one, has asked for it back.
ideabygone | {ideaby} made the first one. One of the last ones was put on the stone.
It could do something that nothing else can do, and nobody can remember what.
It has been used to prop up what replaced it.
The spare parts have outlived it.
A child found one, and has invented three uses for it. None of them is right, and all of them are good.
Somebody was seen putting it back into the drawer very gently.
There is a society for it. It has {few} members and meets when it rains.
rain | It rained all day, and people tidied up. That is how it happens.
Nobody has thrown one away. They have been put by, for better times.
It is used to keep a window open.
One finds one now and then when moving house, and sits down with it on the floor.
Somebody asked in a shop for one, and the whole shop smiled.
It is mentioned in {few} songs, and singers have to explain it.
The last person who could use it properly has shown it to a grandchild. The grandchild was polite.
It has been replaced by something that does less, faster.
It goes on working, in the drawer, for nobody.
One says "like in the days of the {ideaname}" now, and shakes one's head, and means it kindly.
There was nothing wrong with it.
It has been {idealife} since the first one. It had begun as a miracle and was last a nuisance.
At the fair there is a stall where one may try it. There are always {few} old people standing there, giving advice.
Nobody can say what became of the one from the shop window.
It will come back. Everything comes back, say the people who have kept theirs.
The shop that sold them now sells hooks.
Somebody brought theirs to be repaired, and then the two of them, the customer and the mender, simply looked at it for a while.
There is one in the museum, behind glass, and one next to it for children to touch.
They turn up in gardens. One wipes the earth off and puts them on the wall.
People say that they do not miss it, and go on leaving room for it on the shelf.
It had been invented for a reason. The reason has gone, too.
The very last one is still used every day, by somebody who does not like new things and never liked this one.
When it came it was said to be the end of everything. It was only the end of what had been there before.
The instructions have been kept. They are very well written.
When somebody clears out a cellar there are {few} of them, and one for luck.
`),Gl=M(`
[k_lamp]
The evening has been moved back by two hours. Nobody knows yet what to do with them.
One can see one another after supper. Several things have come out that had been better in the dark.
They went out into the street, all of them, and looked at their hands.
[k_names]
Everybody who was ever here, in one book. It has a ribbon.
Everybody goes and looks themself up first, and then somebody else.
Whoever is in it cannot get lost, they say. It is a very large book, and people have already got lost in it.
[k_law]
It has one sentence: "Whoever breaks this has to explain it to the children."
It is written on the wall, at the height of a child, and there is room underneath.
It took all night. In the morning the only thing left in it was "please".
[k_score]
A tune from the Small Hours was played in Crumb by somebody who had never heard it. There was weeping in both places, for different reasons.
One can hand somebody a song, folded. It is heard when they open it.
Dots on lines. Read aloud they are nonsense, and played they are somebody's grandparents.
[k_far]
One can have breakfast in one numeral and supper in the next. People have begun to be late in two places at once.
The map has not changed, but it has become smaller.
People have begun to say "just popping over". Until now one said goodbye.
[k_garden]
It is green, it came up by itself, and everybody has been to see it. It has been given a chair to look at.
It is about as high as a hand. People stand round it, and nobody wants to be the first to breathe out.
It was dug up twice to see whether it was growing. It grew all the same.
[k_print]
A page can now be copied faster than it can be read. Rumours have doubled, and so have cookery books.
The first thing they printed was a mistake, {lots} times.
Everybody can now read the same thing on the same morning, and disagree about it by noon.
[k_engine]
Something turns all day and nobody is turning it. Several people have gone to say thank you to it.
It does the work of {some} people. The {some} people are standing next to it and do not know where to put their hands.
Somebody brought it a sandwich.
[k_physic]
They have found out what helps against rust. It was in the kitchen the whole time.
It tastes terrible, and that is regarded as proof.
The doctors now say what it is before they say that it will pass.
[k_line]
One can speak in one district and be heard in another. The first sentence was: "Is anybody there?" The second was: "Yes, who is this?"
One hears somebody breathe who lives {few} numerals away. On the first evening most people only did that.
"Can you hear me?" is by now the thing most often said in the city.
[k_lens]
With a lens the size of a door they have seen what is behind the sky. It is a room. There is a chair in it, and somebody on the chair.
There is somebody there. They have large hands, and are holding something very small, and it is the city.
They took turns at the glass. Everybody came away from it a little quieter and with a ring round one eye.
[k_wings]
Not far, and not all of them came down where they had meant to. But they were up.
From above, they say, it is round. They had always been told so.
It was {some} seconds. Everybody below had held their breath for {some} seconds as well.
[k_sums]
A machine was asked who was right. It said: both, a little. It has been asked eleven hundred times since.
It decides quarrels in no time at all. People have had to go back to quarrelling about the weather.
It has never been wrong. There are some who hold that against it.
[k_plenty]
There is more bread than there are people. They have had to invent dessert.
The locks have been taken off the larders, and people keep looking in, for the pleasure of it.
Somebody left a whole slice on the plate. People came to look at it.
[k_dream]
Two hundred people had the same one, on purpose. Four of them have asked to be in the next one as well.
They woke up at the same moment, in {lots} beds, and all said "the staircase".
In the morning people nodded to each other in the street who had never been introduced.
[k_window]
Behind the room there is a pane of light, and behind the pane somebody is looking. They have written down the colour of your screen. They are being very quiet at the moment.
Behind the room there is a pane, and behind the pane there is you. They have agreed not to point.
There is a pane of light, and on the other side of it somebody is reading this. They have put on their good coats.
[k_ship]
There is something that floats, holds thirty people, and is dry. It has been pointed at the dark.
It has a rudder, a kettle and a bell. Nobody has said yet that they would go. Everybody has asked how one would.
It stands on the edge of the desk with its nose over it. People have begun to look up more often, and then down at what they have.
`),Pl=M(`
[d_rest]
Birds have been seen to land on them.
People tiptoe past in order to look at it done properly.
They can do it standing, on one leg, or in the middle of an explanation.
[d_work]
Whatever they have mended squeaks no more, and neither does whatever stood next to it.
They pick up a tool, and the tool looks relieved.
It looks like nothing much. The others have stopped to watch, and the shift is late.
[d_eat]
The soup is the same soup. Nobody can explain it.
There is a queue in front of the kitchen of people who have already eaten.
They add something at the end. They say that it is patience, and it does look like patience.
[d_talk]
People come from three numerals away, talk for an hour and go home lighter.
They say "mm". Nobody else can say it like that.
Two people who had not spoken for years both went to talk to them, on the same day, and met in the doorway.
[d_wander]
They have been down every street, and in two that are not there.
They have never once arrived, and are never late.
Dogs, children and one lamp-post are said to have followed them.
[d_look]
They see the weather before the weather does.
They notice what is missing. It makes them popular guests and difficult hosts.
Somebody lost a button in spring. They said: "It is under the third step." It was.
[d_pray]
It is so quiet around them that the clocks slow down.
They kneel down, and the people who were only passing find that they have taken their hats off.
They do not say for whom. A good many people think that it is for them.
[d_tinker]
And puts them together again, and has one screw left over, and it is always the right one.
Whatever they take apart goes better afterwards. It has been tried with a marriage.
Clocks that see them coming begin to go.
[d_build]
It is said that the walls lean towards them.
There is no mortar in it. They say that the stones wanted to.
Others measure. They put a hand on it, and wait, and then they know.
[d_teach]
The children have begun to walk to school faster than away from it.
They have never given an answer. By the time one leaves, one has it.
Even the things that one never wanted to know become interesting. Then it is time to go home.
[d_dance]
The floor has asked for them by name.
Those who dance with them turn out to have been able to do it all along.
The band has to look away, or it loses its place.
[d_protest]
It is a pleasure to be shouted at by them. People bring chairs.
Those who are complained about ask for a copy.
They complained about the bridge for so long and so well that it has been moved.
[d_talk]
They say nothing for a long time, and then they say: "And then?"
Somebody came to complain about them, and left an hour later with a lighter step and a jar of plums.
They have {few} chairs in the hall, and all of them are taken.
Even the clock in their kitchen ticks more quietly.
They have never given any advice. People thank them for it in the street.
One tells them what one had come for, and then what one had really come for.
Quarrels are brought to them like clothes to be mended.
Children tell them their dreams, and they remember the names in them.
[d_rest]
They sit down on a bench, and the whole square gets slower.
Doctors send people to them, to watch.
It looks like nothing. It has been tried by others, and they were tired afterwards.
They fall asleep in the middle of a storm and wake at the end of a sermon.
There is a bench that is only comfortable if they are on it as well.
They once rested for an entire {day}. It is still spoken of.
[d_eat]
They taste it, look out of the window, and add one grain of salt.
There was an attempt to write down the recipe. It says: "until it is right."
People have made up quarrels because there was only one table.
They can do it with an onion and a bad mood.
The smell goes through {few} streets, and at noon nobody there is quite themself.
Somebody wept at the soup. When asked what was wrong they said: nothing, that is it.
[d_work]
They have never once looked at the clock, and it has never once been necessary.
One can stand next to them and get something done oneself.
Their desk is empty in the evening, and nobody knows where it has all gone.
[d_wander]
They come back from a walk to the corner with three stories and somebody's hat.
They have never taken the same way twice, in a city with twelve numerals.
Dogs get up and go with them.
[d_look]
They saw the crack before there was one.
They look at a thing for a while, and then everybody else can see it, too.
[d_pray]
It gets quiet around them for about four yards.
Even people who do not hold with it stop at the corner and wait until they have finished.
[d_tinker]
They hold a broken thing to their ear and nod.
What they have mended comes back better, and slightly embarrassed.
[d_build]
Their walls are straight without a string. Somebody checked it with a string, and the string was crooked.
They tap a stone once, and it knows where it belongs.
[d_teach]
They ask one question, and one goes home knowing the answer to a different one.
Nobody has ever been stupid in their classroom.
[d_dance]
When they cross the square the square is in three-four time.
They have been known to dance with a wardrobe, and the wardrobe has never been the same.
[d_protest]
They wrote to the council. The council has framed it, and is doing what it says.
When they shake their head whole streets begin to have doubts.
`),Wl=M(`
[!under25]
It took about thirty years and looks like nothing at all.
When asked how it is done, they say: "Slowly."
There is a queue of children who want to learn it.
They were told as a child that nothing would come of it.
They are {ageA}, and say that they are just beginning to see how it goes.
They have been asked to write it down. The page says: "Again."
They do not like it to be mentioned, and will notice if it is not.
Beginners are advised not to watch, because it looks easy.
The register has them down as "{tradeA}".
{TradeA}, says the register. Everybody else says: "Ask {a}."
[under25 =3]
They are {ageA}.
They are only {ageA}, and people who have been doing it for fifty years have taken up something else.
They are {ageA}, and cannot say how it is done. They ask how the others manage not to.
[!under25]
They say that the first ten years are the worst, and the next twenty as well.
Nobody has ever seen them practise.
They have been asked whether it is a gift. They showed their hands.
They once did it badly, on purpose, for a friend. The friend has kept it.
They do it early in the morning, when nobody is looking. {Few} people get up for it.
There is a chair now for people who only want to watch.
They would rather have been good at something else, they say, and will not say at what.
They shut their eyes while they do it.
Their neighbours have got used to it, and cannot understand the fuss.
They say that one only has to leave out the rest.
Every now and then they forget how it goes. Then they wait until it comes back.
They are {ageA}. They have said that they will stop when it begins to go well.
[under25 =3]
They are {ageA}. Older people stand by the wall and have a sudden interest in their shoes.
They are {ageA}, and nobody has shown them. They thought that everybody could do it.
[!under25]
They have never been asked how they do it by anybody who then did it.
They say that it was a mistake at first, and that they simply stayed with it.
They have taught it to {few} people. All {few} of them have taken up something else.
They were given a medal, and use it to wedge the window.
They would like to be left alone with it, and have put out {few} chairs.
Their own family has never noticed.
On some days it does not come off. Those are the days on which one learns something.
[under25 =3]
They are {ageA}, and have begun to give advice. It is good advice. That makes it worse.
They are {ageA}. Their teachers say that they had always known, and ask how it goes.
They are {ageA}. Nobody has dared to tell them how good it is.
`),Vl=M(`
The children had it first.
It came in with somebody's grandparents.
One needs a front tooth for it.
It is mostly used for disagreeing.
The old people say that they cannot hear it. They can hear it.
It is made at the back of the mouth, where one keeps things that one was not going to say.
It has been tried out on the pigeons.
Nobody has introduced it. It was suddenly in "good morning".
Teachers are against it, and use it at home.
One hears it best in the word for "soup".
Somebody had a cold in {month}, and it stayed.
It is said to have come over the rim, in a trunk.
`),jl=M(`
Nobody decided it.
The old people say that it is sloppiness. They used to be sloppy in a different way.
Grandparents and grandchildren now need somebody in between.
It is easier on the tongue, and it was the tongue that began.
In ten years nobody will know that it was ever otherwise.
The songs have kept the old way, and do not rhyme any more.
The signs over the shops still say it as it was. People read them out as a joke.
The letters have stayed where they were. It is called spelling.
`);var zl=M(`
[=4]
{nameA} has founded {faithname}
[=1]
{nameA} has begun something: {faithname}
There is something new to believe: {faithname}
{Faithname}, by {nameA}
`),ql=M(`
[samesig c_eye]
It began with the shadow on the glass.
It began when something had looked in, and {a} was the only one who waved.
[samesig c_cat]
It began on the day the ground hummed.
It began with something very large that lay down next to them. {a} was not afraid, and has been asked how that is done.
[samesig c_keeper]
It began with what was heard from behind the sky.
It began with a noise that {a} took for somebody working late.
[samesig c_arrow]
It began under the arrow.
It began when the arrow stopped over a street, and {a} came out and asked it what it wanted.
[samesig c_lume]
It began on a night that did not get dark.
It began with a light in a window where there should have been none.
[samesig c_still]
It began in a second that took too long.
It began between two ticks. {a} says that there was room for all of it.
[samesig c_hand]
It began when something had been moved.
It began when something had been put back, very gently, and {a} said thank you to the ceiling.
[samesig c_word]
It began with a few letters.
It began with something that had been written. {a} read it aloud, and people sat down.
[samesig c_thirteen]
It began in an hour nobody can find.
It began at a door that is not there by day. {a} knocked.
[samesig c_spring]
It began with a sound from below.
It began when everything gave a little, and {a} said: that is all of us.
[samesig c_far]
It began with the news.
It began with a page of newspaper, and {a} reading it for the third time.
[samesig c_mind]
It began with a question the machine asked.
It began when the machine asked something, and {a} could not sleep over it.
[samesig c_nobody]
It began on a day when nothing happened.
It began with somebody looking up for a sign, and seeing a very well made sky.
[other_]
Something had been seen shortly before. {a} says that this is a coincidence, and says so often.
People had been looking up for weeks. {a} was the first who came back from it with a sentence.
It began in the days after the last sign, when everybody was talking at once and {a} was not.
Everybody had an explanation for what had been seen. {a} had one for everything else.
[none]
It began, as far as one can tell, at a kitchen table.
It began in a queue. {a} said it to somebody, and somebody said: say that again.
It began on a staircase, between two floors, and has not quite left it.
It began with a sentence that {a} had written on the back of a bill.
It began while washing up.
Nobody can say how it began. {a} says that it did not begin, it was there.
[latea =8]
It began in the weeks after {latea} died. Nobody has asked, and everybody knows.
{a} had lost {latea}, and sat in the kitchen for a long time. When they came out they had this.
It began with an empty chair. {latea} used to sit on it.
[]
kidtrade | "{kidtrade}," says the register under {a}. Whoever has read that is less surprised.
{a} is in the register as "{tradeA}", and did not expect it either.
firsta | {a} remembers the Waking, and has been looking for an explanation ever since.
young_ | {a} is {ageA}. Their parents had been hoping for a hobby.
aged_ | {a} is {ageA}, and had been keeping it to themself for a long time.
`),Zl=M(`
[taboo]
{Ritual}, and {taboo}.
{Ritual}. They {taboo}.
One knows them by this: {ritual}. And they {taboo}.
{Ritual}, and besides they {taboo}. {a} has written it down, on one side of one page.
[!taboo]
{Ritual}.
{Ritual}. That is all there is to it, says {a}.
One knows them by this: {ritual}.
There is one rule, and it is not hard: {ritual}.
{Ritual}. Whoever forgets it does it later.
`),Xl=M(`
[one]
There is one of them so far.
There is one of them so far, and no disagreement.
So far that is one person, who is very punctual.
So far there is only {a}, who has put out a second chair.
[!one]
There are {m} of them so far.
There are {m} of them so far, and one kettle.
{M} people were there the first time, and {m} the second. That is regarded as a success.
{M} of them, counting {a}. They have been asked to count again, and it is still {m}.
There are {m} of them so far. They fit round a table, if somebody sits on the stove.
{M} so far. All of them are friends of {a}'s, and one of them had only come to return a ladder.
out | There are {m} of them so far. {At} is small enough for that to be a movement.
[!one]
There are {m} of them so far, and they have already had to borrow a cup.
There are {m} of them so far. It has been noticed that they walk home more slowly than other people.
{M} of them so far. The neighbours have asked whether it is a card game.
There are {m} of them so far. {a} has told them that they need not come if it rains, and they came, and it rained.
There are {m} of them so far, and all of them have brought something to eat.
`),_l=M(`
[=5]
{Faithname} {fnow} {m}
[=1]
{M} people belong to {faithname}
{Faithname} {fhas} grown to {m}
`),$l=M(`
[big]
It is no longer possible to go shopping without being told about it.
The rest have begun to say "one is not against it".
Those who do not belong are asked whether they are well.
It is taught as if it had always been known.
One has to look for somebody to disagree with. There is a list.
The bakery keeps its hours now, and not the other way round.
Half of the jokes are about it, and they are told by its own people.
Their opinion is no longer called an opinion.
{Faithname} used to need a bell. Now it is enough if somebody looks at the clock.
[!big]
Every {every} person now says it at breakfast: "{Creed}."
Every {every} person keeps the rule, or says so: "{Creed}."
Every {every} person has one of the small signs by the door, and under it: "{Creed}."
Every {every} person one meets on the stairs is one of them. One can tell by the nod.
In every {every} kitchen it hangs over the stove: "{Creed}."
[st1]
They no longer fit into one kitchen.
There is a rota for the chairs, and a person for the rota.
Somebody has been put in charge of the key, and carries it like an egg.
They used to know each other by name. Now there are name tags, and people wear them to bed.
[st2]
There is a treasurer now, and with the treasurer the first doubts about the treasurer.
They have a choir. Nobody had asked for one. That is how one knows that it is going to last.
{When} one can hear them from the next numeral.
There are biscuits with the sign on them.
[st3]
They have an office, with a counter, and a bell on the counter.
They have begun to say "in the early days".
Three people are now paid to explain it. They agree on most of it.
[st4]
The streets are empty {when}. The others use the time to do their shopping.
One can be born into it, married in it and carried out by it, without ever having met anybody else.
[st5]
More people belong to it than live in most wards.
The question is no longer who belongs. It is who opens the shop while the others are away.
[]
handful | {founder}, who began it with a handful, has been given a chair at the front, and sits at the back.
{founder} still washes up afterwards. It is regarded as doctrine.
{gonefounder} did not live to see it. Their cup is on the shelf, and is not drunk from.
fnew | It is not {fagenext:year} old yet.
handful | {Fage:year} ago they were a handful, in one room.
It began as the smaller half of {splitfrom}.
It began as the smaller half of {splitfrom}. That is not mentioned at table.
[]
Whoever is asked for directions now says: past them, and then left.
They have had to have the small signs made in tin. The dog licences are made by the same firm.
Weddings have had to be put on a list.
The newest ones are the strictest. In a year they will be the ones who bring cake.
{Few} shops have begun to close when they do it, out of politeness, or because nobody comes.
There are people now who only go because of the people.
They have been asked for a donation to the bridge, and gave stones, and carried them.
[st1]
There is a list now, and people who are proud of being high up on it.
They meet in {few} kitchens at once, and shout across.
Somebody has made a cake in the shape of the sign. Nobody could bring themself to cut it, and then somebody could.
They have been asked by the neighbours to do it more quietly. They had thought that they were being quiet.
The first person has joined whom none of them knew.
There is a jar on the table, for the rent. So far it holds buttons.
The children have been told what it is about, and have asked something that nobody had thought of.
[st2]
They have had to hire a hall. It smells of gymnastics.
The first of them has married the second of them.
There are two opinions about the biscuits. That is regarded as a sign of health.
Somebody has written down the rules. There had been fewer.
It is mentioned when somebody is looking for a flat.
They have a cupboard for lost umbrellas, and the cupboard is full.
Their own joke about themselves is quite good.
[st3]
There is a school for it now, on Thursdays.
They have had to number the doors.
People who left in the first year have begun to say so at parties.
There is a wall with everybody's name on it, and a ladder for the upper half.
Somebody has complained that it is no longer as it was, and has been given a post.
[st4]
Every shop has the sign in its window. In two of them it hangs upside down, and nobody has liked to say so.
Children play it in the yard. The smallest one always has to be the doubter.
[st5]
It is what one says that one is if one is asked and has not thought about it.
There is hardly anybody left to whom one could explain it.
`),Yi=M(`
[]
rt_shoes | The hall smells of feet and good will.
rt_shoes | There are {lots} pairs of shoes at the door, and afterwards {few} people go home in the wrong ones.
rt_sleep | It is the quietest congregation there is, except for {few} people at the back.
rt_sleep | They bring their own pillows. One can tell who has belonged for how long by the pillow.
rt_lie | From above it looks like an accident. From close by it looks like a very good idea.
rt_breath | Afterwards everybody breathes out at once, and the curtains across the street move.
rt_breath | It is the only service at which one can hear the clock.
rt_backs | It holds. Nobody can get up unless everybody gets up.
rt_backs | People have found each other that way, without having seen each other's faces.
rt_carry | It is mostly wardrobes. In the evening every wardrobe is where it was, and has been out.
rt_carry | For half an hour the street cannot be crossed, only taken part in.
rt_work | One hears only the tools. People stand at the fence and listen.
rt_mend | One finds one's fence repaired and does not know whom to thank. That is the point.
rt_mend | There is nothing broken left in the whole street. Some people have begun to break things, so as not to be in the way.
rt_sweep | Since then nobody knows whose street is dirty.
rt_sweep | The next street has never been so clean, and is a little offended.
rt_bake | The loaf that is one too many is on the windowsill, and is always gone by evening.
rt_place | There are {some} plates more than people. Now and then somebody does come.
rt_place | Somebody did sit down at the empty place once. They were passed the salt.
rt_loaf | With so many of them it is a very large loaf. It comes in through the double doors.
rt_loaf | Everybody gets a crumb. It is surprising how long one can chew on that.
rt_bite | The birds have never belonged to anything before.
rt_bite | On the steps there is a row of first bites. The geese have been told which day it is.
rt_stand | The chairs have been given to the school.
rt_stand | They are the only people who are always ready to leave, and never do.
rt_cup | A whole hall full of people whispering into cups. It sounds like the sea in {few} different voices.
rt_thank | It takes a while with so many of them. Somebody was thanked for a spoon and had to go outside.
rt_true | It goes round quickly at first. Later there are pauses.
rt_true | Not everybody has one ready. Nobody is hurried.
rt_questions | "Is it over?" "Are we going?" That is how it ends, every time.
rt_name | Strangers are no longer easy to find. They have to go to the next ward for them.
rt_lost | By evening most of them are back, and have got to know somebody.
rt_lost | The people who live round there have begun to put up signs, and have been asked not to.
rt_round | They go past every door in the city once, and at every door somebody calls out how far it is.
rt_bridge | There is somebody at the end of it who catches them.
rt_bridge | One sees everything one is leaving, they say. That is more than most people see.
rt_lamp | All those lamps in broad daylight. One notices them only when one begins to look for them.
rt_wave | All of them wave upwards. The pigeons are taking it personally.
rt_wave | There is a moment afterwards when nobody puts their hand down first.
rt_up | It is a whole square full of people with their heads back, and it is so quiet that one looks up as well.
rt_mirror | For a minute there is a second sky over the roofs, in small pieces.
rt_sorry | The letterbox has had to be made larger. Nobody has ever opened one. Everybody feels better.
rt_candle | The gutters are full of lights. The fire brigade belongs as well, to be on the safe side.
rt_candle | Every puddle is taken. In dry weeks they use soup plates.
rt_kneel | All of them face the same way, and so does everybody else after a while.
rt_ear | They lie there with one ear on the paving, and pedestrians walk on tiptoe.
rt_ear | All of them say that they have heard something. It is not the same thing.
rt_wind | One has to trust the person who stands behind one. That seems to be the whole of it.
rt_apart | Afterwards there are always a few screws over. They are kept in a jar, and the jar is carried in front.
rt_oil | Nothing squeaks in the whole ward. People have begun to cough before coming in.
rt_screw | They all have one screw in their pocket, and everything in the ward is a little loose.
rt_stone | With so many of them, one stone each, there is suddenly a wall.
rt_stone | Nobody has asked what it is going to be. It is already up to the knee.
rt_wall | One can tell how long they have been at it by the size of the kitchen.
rt_door | There is no door in the ward that has not been painted. Some of them no longer shut.
rt_child | The children have found out, and have prepared a list.
rt_child | They were asked why there is a morning. It took until the evening.
rt_oldest | The oldest have begun to prepare for it. Most of them say: earlier.
rt_let | There has been a great deal of pudding, and nobody was hurt.
rt_lead | The oldest is a little deaf, and dances to something else. All of them dance to that.
rt_ring | The ring goes three times round the square. Whoever wants to go home has to wait for a gap.
rt_music | One hears only the feet. It is better than one thinks, and it gets into one's own.
rt_laugh | Last time it took {few} minutes. Once it took until morning.
rt_shout | One can hear it in the next ward. There they set their clocks by it.
rt_shout | Afterwards they are the most even-tempered people one could wish for.
rt_complain | They take turns, and nobody interrupts. Some come only for the listening.
rt_tools | At that moment nothing is being made in the whole ward, and one can hear how much that was.
`),Gi=M(`
[]
t_blue | One sees them from a distance, because of what is missing.
t_blue | The dyer has sold {some} blue coats at half price.
t_numerals | They walk through the city like people crossing a stream.
t_count | How many there were cannot be said. They are not allowed to say it.
t_wind | They ask their neighbours to do it. That is how they come to have so many friends.
t_round | They have invented a square biscuit.
t_round | At table the peas are left, in a neat heap.
t_whistle | After dark one can tell their streets by the silence.
t_door | It is draughty at their place, and there is always somebody there.
t_two | Nobody among them has a spare. They borrow, and one gets to talking.
t_hands | They never know how late it is, and are never late.
t_bye | One cannot get away from them. They only say "well".
t_shoe | One in ten of them has a plaster on the knee.
t_shoe | One hears them coming: one step, and one that flaps.
t_tomorrow | They say "the next time one wakes up".
t_alone | Whoever eats alone at an inn has company before the soup is there.
t_thread | Everything that they sew is still attached to everything else that they have sewn.
`),ed=M(`
[=4]
A feast day for {faithname}
[=1]
{Faithname} {fhas} a feast day now
{Faithname} {fis} keeping a feast
The first feast of {faithname}
`),td=M(`
[=3]
{When}, all of them {rite}.
[=1]
All of them at once, {when}: they {rite}.
{When} they all come out into the street, and {rite}.
`),od=M(`
People who do not belong have begun to come and watch.
Somebody has begun to sell gingerbread at the edge of it. That settles it.
It was held for the first time, and {few} people said that it used to be better.
Dogs, tradespeople and two other beliefs were present.
It went on until the lamps were lit, and then a little longer because the lamps were lit.
The neighbours have asked for a list of dates, in order to be out, or in order to be there.
Afterwards there is cake. There had been a discussion about the cake.
The children are given the day off, and the grown-ups wish that they were.
There is a song for it with {few} verses. The second one is hummed.
Nobody had planned for so many. The soup was thinned twice and praised three times.
Those who do not believe a word of it help with the chairs.
There were {few} speeches. The shortest was the best and was made by accident.
{founder} was carried round on a chair, and kept asking to be put down.
{founder}, with whom it all began, stood at the back, and had to be told which page it was.
A chair was left empty for {gonefounder}, who began it.
snow | It snowed on all of them, and they took that for applause.
rain | It rained, and nobody went home. That is how a feast becomes a tradition.
fog | There was such a fog that some of them celebrated with the wrong people, and had a very nice time.
storm | The storm took the tent. It is now said that this is part of it.
out | {At} has never had a feast of its own before. People came over the rim for it, with folding chairs.
Two people fainted, and three pretended to, because of the soup.
It is going to be every year now. That was not decided. It was only that everybody said "next year".
A stranger had thought that it was for them, and it was left at that.
The band knows {few} pieces, and one of them is a waltz, and it was the waltz.
`),ad=M(`
[=2]
It lasted {took}. At its height there were {peak} of them.
It lasted {took}, and at its height {peak} people believed it.
[=1]
It lasted {took}. There were {peak} of them once, and one had to book.
There were {peak} of them once. It lasted {took}.
`),nd=M(`
The sign over the door has been painted over, not very thickly.
The last one put the chairs on the tables, swept, and left the key in the door.
Nobody argued them out of it. It simply came up less and less.
The hall has been let to somebody who repairs umbrellas. They say that it is a very good room for thinking.
There was no last day. There was a day on which nobody had come, and one only noticed it a week later.
The bell has been given to the school.
Somebody still keeps the book. All the names in it have been crossed out by the same hand, and the last one is their own.
The children play it in the yard. They have got most of it right.
Some of what they said is a proverb now. Nobody knows who said it.
{founder} had said at the very beginning that it was not meant for ever.
"{Creed}," it says over the door. One can still read it when the light comes from the side.
"{Creed}." It was not refuted. It was only no longer said.
{Fage:year} of minutes are in a cardboard box now, in an attic.
Now and then a visitor asks for it, and is given tea.
rt_bake | The baker still makes one loaf too many. When asked why, the baker does not know.
rt_place | In {few} houses there is still one plate too many on the table.
rt_lamp | One lamp still burns by day. Nobody feels responsible for it, and nobody puts it out.
rt_wave | Now and then somebody old stops in the square, looks up, and waves a little.
rt_sweep | The streets are dirty again, but each of them its own.
rt_shout | It has become quiet in the evenings. The sky must have noticed.
`),id=M(`
[=5]
Doubts in {faithname}
[=1]
It has gone quiet in {faithname}
{Faithname} {fhas} been waiting for a long time
`),sd=M(`
[=3]
There has been no sign for {took}.
[=1]
Nothing has happened for {took}.
For {took} there has been nothing to write down.
The last sign was {took} ago.
[=1.5]
For {took} nobody has been able to point at anything.
There is nothing in the book of signs for the last {took}.
{Took}, and not so much as a shadow.
{Took} is a long time to go on looking.
For {took} they have been saying: soon.
It has been quiet for {took}.
`),rd=M(`
The sermons are getting longer.
It is said that waiting is the point.
Some of them have begun to look at their shoes.
The bell is still rung, but by a rota.
The front row has moved to the second row.
The old signs are being told again, and get a little larger each time.
Somebody asked in the middle of it what time it was. Nobody was angry.
The rule is still kept, but one does not mind being asked about it any more.
Two of the candles have been replaced by a picture of candles.
Those who are sure have become louder, and those who are not have become polite.
There is a new course. It is called "Patience", and it is fully booked.
They have begun to be on time. In the beginning everybody was early.
{founder} says that one must not count. They said the number of years while saying so.
{founder} has been asked whether they might have misheard. They are thinking it over, and that has made it worse.
{gonefounder}, who would have known what to say, is dead. They used to say "well" for a long time, and it had helped.
[=6]
c_eye | Some of them no longer tidy up before going to bed.
c_eye | "Perhaps it blinks," said somebody. "How long does a blink take?"
c_cat | The saucer is still put out. It is the hedgehogs who come.
c_cat | A cat sleeps for most of the day, they say. They have worked out how long that is up there, and it helps a little.
c_keeper | They have begun to wind things themselves, just in case.
c_keeper | "Whoever works does not always look up," it says on the door now.
c_spring | They press an ear to the ground, and what they hear is one another.
c_thirteen | They have set {few} alarm clocks for it, and have slept through none of them, and there was nothing.
c_lume | It gets dark at night, just as it does for everybody.
c_far | The newspaper comes, and is about something else.
c_arrow | They have been standing in a very good place for it for years.
c_still | The clocks have not missed a tick. They used to be proud of the clocks.
c_word | Somebody has begun to read the wallpaper.
c_hand | {Few} of them have put on a little weight, and say that this may be the reason.
c_mind | The machine was asked. It said that it does not know either, and that it likes them.
Somebody left early, and looked round, and was not the first.
It has been pointed out that nothing was promised. That was looked up, and it is true.
People still come. They bring their knitting now.
The question is no longer whether, but whether one would notice.
`),hd=M(`
[=5]
{Faithname} {fhas} named a date
[=1]
It is to happen in the year {due}
{Faithname} {fis} expecting something
`),ld=M(`
[=2]
In the year {due}, they say, {saidwill}.
[=1]
In the year {due} {saidwill}. They are quite certain about the year.
They have worked it out: in the year {due} {saidwill}.
{Saidwill}, they say, in the year {due}. It has been written on the wall, with a space for the day.
`),dd=M(`
The bakers have been asked to be ready.
{Few} people have stopped paying their rent.
The doubters have entered it in their diaries, in ink.
The rest of the city has asked whether one should bring anything.
The chairs are being put out already. It is a long time, but there are a great many chairs.
Nobody is planting anything that takes longer than that.
A committee has been formed for the day after.
Those who live upstairs are letting their windows for it.
There is a calendar on which one can cross off the days. It is selling well among people who do not believe in it.
It was asked at what time. They were surprised by the question.
{founder} had always been against dates. They have been outvoted.
[=5]
p0 | It is being discussed whether one will need a scarf.
p0 | Everybody is writing down what they would like to say up there, in case there is time.
p1 | They have begun to finish things.
p1 | Whoever owes them money has been told that there is no hurry.
p2 | {Few} people have put up a second letterbox.
p2 | The post office has asked how much there will be, and in what handwriting.
p3 | It has been agreed that everybody will say "you are welcome".
p3 | They are discussing what for. The list is on its {nthfew} page.
p4 | The curtain makers have more to do than they can manage.
p4 | It is being asked who has the switch.
p5 | Umbrellas are being offered that open downwards.
p5 | The children have been told to wear their hats under their feet.
`),wd=M(`
[=5]
It came true for {faithname}
[=1]
{Faithname} {fwas} right
In the year {year_} it happened after all
`),gd=M(`
[=1]
They had said that {said}, and in that very year something was seen. That it was something else is being called a detail.
They had said that {said}. What came was something else, but it came. They have never been so many on one evening.
{Said_}, they had said. It was not quite that. But something did happen, and in the right year, and nobody else had said anything at all.
They had said that {said}. Something was seen, and those who had laughed are bringing back the chairs.
Something was seen, in the year they had named. They had said that {said}. It is now being explained in what sense it did.
They had said that {said}, and in that year there was a sign. {Few} people who had only come for the soup are staying.
They had said that {said}. It was a sign, and it was punctual. The rest is interpretation, of which there is a great deal.
There was a sign in the very year. They had said that {said}, and have altered the sentence a little, in pencil.
They had said that {said}. Something happened. {founder} wept, and said that they had not been sure at all.
They had said that {said}. In that year there was a sign. The first thing they did was to go and tell {gonefounder}, at the stone.
They had said that {said}, and something was indeed seen. The doubters have asked for the next date.
Something was seen, on time. That {said}, as they had foretold, is being called a way of putting it.
`),cd=M(`
[=4]
The day came, and nothing happened
[=1]
Nothing happened, and in the year they had said
{Faithname} {fhas} waited until midnight
It did not come true for {faithname}
`),ud=M(`
[=4]
{Faithname} had said that {said}.
[=1]
{Faithname} had been certain that {said}.
It was the year in which {said}, according to {faithname}.
`),fd=M(`
[=1]
The others say that it did happen, but quietly.
The others have found the mistake. It was in the sum, not in the sentence.
They sat there until it was light, and then somebody made breakfast for all of them.
The neighbours came over with soup, and nobody said anything. That is remembered.
They folded up the chairs. It took longer than putting them up.
It has been moved to a later date. The later date is not being written down.
Somebody said: "Well." It was the best sermon in years.
Most of them say that it was a very good evening all the same.
In the morning everything was as it had been. A few of them were relieved, and did not say so.
The doubters had come to laugh, and helped to carry the tables home.
They now say that it was a test, and that they have done rather well.
Those who were most certain are more certain now.
{founder} said at midnight that they were cold, and everybody went in.
snow | It snowed, in the usual direction, and they stood in it until midnight.
rain | It rained on them all night, and that was all that came.
fog | There was a fog that night, and {few} of them say that it may have happened behind it.
[=4]
p0 | The glass is still there. One of them had already put on a scarf.
p1 | The hands went on. They passed midnight without looking up.
p2 | There was one letter. It was a bill.
p3 | There was a moment when everybody was as quiet as one is before being thanked.
p4 | It got dark at the usual time, and then light again, also at the usual time.
p5 | They lay on their backs until morning, and looked down into the sky.
`),md=M(`
[one]
One person went home and did not come back.
One person went home and did not come back, and has been missed at the piano.
[!one =2]
{M} went home and did not come back.
{M} of them went home and did not come back.
[!one =1]
{M} of them have not been back since. They say good morning on the stairs, and look past the sign.
{M} people have taken their cups home.
`),yd=M(`
[=5]
{Oldfaith} {ohas} split in two
[=1]
There are two of {oldfaith} now
{Oldfaith} and {faithname} go separate ways
`),Ad=M(`
[=1]
It was about one sentence. "{Q0}," said some of them, and the others said: "{Q1}."
One half said "{q0}", and the other half said "{q1}", and there was no third half.
"{Q0}," or "{q1}": it had been going round and round for years.
Until then it had been possible to think "{q0}" and to sit next to somebody who thought "{q1}".
[=3]
v0 | It was about whether anybody is looking.
v1 | It was about whether it was better before, or is going to be.
v2 | It was about whether one has to manage alone or is not allowed to.
v3 | It was about whether one should stay in or go and see.
v4 | It was about whether one may take a thing apart in order to understand it.
[afterfailed =5]
It was the evening on which nothing happened that did it. Some of them had needed somebody to blame.
After the day on which nothing happened there were two explanations, and both had friends.
`),pd=M(`
[=3]
{nameA} and {others:other} say "{side_}" and call themselves {faithname}.
[=1]
{nameA} and {others:other} have moved out. They say "{side_}", and have put it over their door: {faithname}.
"{Side_}," say {nameA} and {others:other}. They are {faithname} now.
{Others} people have gone with {nameA}. They call themselves {faithname}, and say "{side_}".
`),bd=M(`
[couples =6]
{Couples:married couple} now {couplesgo} to different doors.
{Couples:couple} {couplesare} divided by it. They walk there together as far as the corner.
In {couples:household} there are now two calendars.
[=1]
The hymn book was cut down the middle. Both sides now sing half of every song.
The chairs were divided. One was left over, and stands in the street between them.
Both sides have kept the bell. It is rung by one and paid for by the other.
Each side has asked the other to be sensible.
They meet every morning at the same bakery, and buy the same bread, one after the other.
On both sides one is now a great deal more certain than before.
The two doors are {few} houses apart. New people are advised to look at the curtains.
Nobody raised their voice. That was the worst thing about it, say those who had to listen.
It was all very friendly, up to the question of the kettle.
{herefounder}, who once began it, has been invited by both for {day} evening, and has a cold.
{gonefounder}, who once began it, is dead, and so both sides know exactly what they would have said.
Both sides still {rite_old}, {when_old}. They only do it with their backs to one another.
[couples =3]
{Couples:couple} {couplesare} split by it. On feast days they take it in turns to cook.
{Couples:marriage} {couplesgo} right through the middle of it. At table one speaks about the weather.
{Couples:couple} {couplesare} on both sides of it, and hold hands under the table all the same.
[=1]
Each half has kept the older minutes, and each half has the only true copy.
The cat goes to both. It is regarded as undecided.
There was a farewell, and it was not called one.
The choir has lost its basses.
The sign over the door was sawn through. Both sides have hung up the half with the better letters.
A great many people have not said anything. They have simply begun to come later.
On the wall there is a pale patch where the other half of the picture was.
`),kd=M(`
[=6]
{nameA} has joined {faithname}
[=1]
{nameA} belongs to {faithname} now
{nameA} has gone over to {faithname}
`),Id=M(`
[ownold =9]
They had founded {oldfaith} themself, and have left it by the back door, so as not to disturb.
{Oldfaith} had been their own idea. "I was younger," they say.
[oldfaith =1]
They come from {oldfaith}, who are taking it well, considering.
They used to be with {oldfaith}. There they say that one had seen it coming.
Until now it had been {oldfaith}. They gave back the key, and cleaned it first.
{Oldfaith} {ohas} asked for the hymn book back.
They left {oldfaith} without a word, and without the umbrella. The umbrella has been sent after them.
At {oldfaith} their chair is still there. People put their coats on it.
"I have not changed my mind," they say. "I have only moved it." It used to be with {oldfaith}.
[oldfaith oldyears =3]
They had been with {oldfaith} for {oldyears:year}.
After {oldyears:year} with {oldfaith}, who are taking it well, considering.
They had been with {oldfaith} for {oldyears:year}. It ended over the biscuits, or something of that size.
{Oldyears:year} with {oldfaith}, and then they simply turned left instead of right.
[!oldfaith =1]
Of all people.
Until now they had always had something else to do at that hour.
They do not even belong to the choir.
They had only wanted to get out of the rain, they say.
They had always said that one can be decent without it. They still say so, only from the inside.
They were asked three times. The third time nobody had asked.
Nobody had tried to persuade them. That seems to have been what did it.
As a rule they do not join anything, apart from queues.
[!oldfaith =1]
They had gone in to complain about the bell.
They had only come to bring back a chair.
One of them had said good evening to them every evening. That was all.
They say that it had been on their way home for years.
They had been standing at the back for {few} months, near the door.
They had been asked what they were looking for, and had said: my hat.
`),vd=M(`
[latea =8]
{latea} had died not long before. They sit in the last row, and somebody always sits next to them.
Since {latea} died they had been going for long walks. One of the walks ended there.
[expert =4]
cook | Nobody cooks like them. The others are looking forward to the feast days.
dancer | Nobody dances like them. It will have to be seen whether it can be reconciled.
listener | Nobody listens like them. The preacher has become nervous.
complainer | Nobody complains like them. The complaints have been received, and are being framed.
sleeper | Nobody sleeps like them. They have been given a place by the wall.
walker | They walk there, by way of everywhere else.
[]
They made the {made}. It has been brought along, and stands on the table, and nobody knows whether that is allowed.
seer | They were once lifted into the sky. It had only been a question of time.
kidtrade | The register still has them down as "{kidtrade}". They have been told that this is no obstacle.
"{TradeA}," says the register. The others have asked whether they do weddings.
They are {ageA}, and say that one has to begin somewhere.
young_ | They are {ageA}. Their parents had hoped for something with a pension.
aged_ | They are {ageA}. "It is a bit late," somebody said. "It is exactly on time," they said.
[=1]
From now on they {rite}, {when}, like the others. They are said to be rather good at it.
{When} they {rite}. It looks as if they had never done anything else.
"{Creed}," they said, when they were asked why, and shrugged.
They have been given a cup with their name on it. The name is spelt wrongly. They are keeping it.
On the first evening they knew none of the songs, and were the loudest.
It has done {faithname} more good than {few} sermons.
The neighbours have been to look at them, and say that one notices nothing.
[=4]
t_blue | They have given away the blue coat. It was their best.
t_numerals | They live next to a numeral, and now walk to the shop by way of the next street.
t_round | They ate one last orange, slowly, on the steps.
t_two | They gave away everything of which they had two. It was mostly spoons.
t_shoe | They have already fallen down the stairs once, and got up beaming.
t_whistle | They used to whistle on the way home. One notices now that one had been waiting for it.
t_bye | They have not said goodbye since. They just stay a little longer.
t_door | They have taken their front door off its hinges. One is asked to bring a blanket.
t_alone | Since then there has always been somebody sitting in their kitchen.
t_tomorrow | They had to rearrange their diary, and now it only says "later".
t_count | They used to do the accounts.
t_thread | Their coat trails a long thread. By it one can see where they have been.
t_hands | They have hung a cloth over the clock.
t_wind | They now have to ask somebody every evening, and have got to know the whole house.
`);var yn={eye:["A shadow the size of a face passed over the glass and stayed for a while.","Everybody had the feeling of being looked at, on the same afternoon.","Something blinked. There is no other word for it.","The light came through the glass at an angle it has never had.","Two pale moons were seen above the glass, side by side. They moved together.","For a minute it was as quiet as it is when somebody holds their breath, only larger.","The reflection in the glass did not match the city.","Somebody outside laughed, or it was thunder.","The glass misted over from the outside, in two places, and cleared again.","For an afternoon all shadows fell the wrong way, as they do when somebody brings a second lamp.","Somebody up there turned a page. One could feel the wind of it.","The sky came closer. It has been measured: about a hand.","A brightness wandered over the roofs, as if somebody were looking for their place with a finger.","Everybody smoothed down their hair at the same moment, and nobody can say why.","A very large silence leaned over the city, and then leaned back.","The pigeons all looked up, and they are not in the habit of it."],cat:["An ear went past.","The ground hummed for an hour, deeply and contentedly.","A whisker as long as a street lay across the glass until noon.","Something very large lay down nearby. All the cups slid a finger to the left.","A paw was put on the glass, with great care, and taken away again.","A single hair came down on the Flower Clock. It took nineteen people to carry it off.","Two green lamps were seen in the dark, and both of them closed, slowly.","The horizon got up and left.","It was dark at three in the afternoon, and warm, and it breathed.","What had been taken for a landslide turned out to be purring.","The tip of a tail went by behind the roofs, in no hurry.","In the morning there was a present on the rim: a moth as long as a tram.","Something sneezed, and the washing of four streets was dry.","All the birds went quiet. Then a chin came down on the edge of the world and stayed until supper.","The glass was licked. It has never been so clean.","One of the numerals had been slept on. It was still warm."],keeper:["There was a smell of oil, and everything went a little easier.","The whole sky was wound eleven times.","Somebody enormous hummed a tune nobody here has ever learned, and everybody knew it.","The lamp outside was lit an hour late.","A cloth came down over the sky, went round twice, and left it brighter.","A thumbprint appeared on the glass. It has been drawn, measured and argued about.","It rained, briefly, something that turned out to be tea.","A pencil the size of a tower was put behind an ear the size of a hill.",'Somebody very large said "there we are", and it echoed until evening.',"A drawer was heard, a long way up, and then somebody looking for something in it.","The ground was breathed on, and polished, and people held on to their hats.","A pair of spectacles was put down behind the horizon. For an hour there were two suns in it.","For most of the morning one could hear a spoon going round in a cup.","Something that had ticked a little unevenly for years no longer does.","A sigh came down, and with it a little sawdust.","The sky was wound, stopped halfway, and was wound on, as if somebody had been asked something."],arrow:["A white arrow hung over the roofs for an hour, pointing at nothing in particular.","The arrow came back. It went from house to house as if it were reading the doorbells.","The arrow trembled over one chimney and left.","The arrow turned into a small hand and back again. Eleven people saw it.","The arrow rested on somebody. They have been given the week off.","Something pointed, and then something clicked.","The arrow crossed the city without stopping, which was somehow worse.","The arrow drew a circle round the tower.","The arrow went up one street and down the next, and seemed to be counting.","All day the arrow stayed at the edge, as people do who do not want to disturb.","The arrow came down on the weathercock. The weathercock has not been the same since.","The arrow stood still for so long that a bird tried to sit on it.","The arrow shook itself twice, quickly, as if it had lost itself.","The arrow took hold of nothing at all and pulled it to the left.","The arrow went past the school at playtime. The children say that it waved.","The arrow became a small turning ring, and everybody waited with it."],lume:["The numerals glowed in broad daylight.","All lamps went out at once, and it was not dark.","A light went up out of the canyon, slowly, and did not come down.","A green dusk lasted until morning.","There was one light more in the windows than there are windows.","Those who could not sleep saw the paint breathing.","The shadow of somebody who died in spring was seen on their own front door.","The dark had a grain in it, like wood.","The names on the oldest stones could be read without a lamp.","A window that nobody lives behind was lit until four.","The dust in the air shone, and one could see where everybody had just been.","The paint on the numerals was warm to the touch.","A glow went up a staircase, at the speed of somebody with bad knees.","Somebody blew out a candle, and it went on.","The milk glowed. It tasted as it always does.","There was a light at the end of every street, whichever way one was looking."],still:["The tick before noon was late. Everybody noticed, and nobody said so until the evening.","For the length of one breath nothing fell.","All the clocks in the city agreed for a minute.","A thrown ball stayed up a moment longer than it should have.","The second hand hesitated.","Between two ticks there was time to look round.","Smoke stood over the chimneys like wool.","A minute was missing afterwards, and has not been handed in.","A pendulum hung at the top of its swing for as long as it takes to say so.","The milk stopped on its way from the jug to the cup, and was walked round.","One yawn lasted from one end of the street to the other.","For a moment everybody was exactly as old as they felt.","A word stopped in the middle of being said, and waited, and went on.","The bell was struck, and rang a little later.","Nobody blinked. It was only noticed when everybody did.","The sand in the egg timers thought it over."],hand:["A crumb came down in the night, the size of a cottage and still warm.","A chair was found on a roof. It is a nice roof, and a nice chair, and nobody put it there.","A house was a hand's breadth further to the left.","Something was put down, very gently, a long way off.","A thread hung from the sky for a day. Nobody pulled it. This is regretted.","A tile that had been loose for years was found pressed home.","A button rolled in from the north and lay down in the square.","Five shallow dents were found in the ground, in a curve.","All the flowerpots in one street had been turned to face the light.","A bridge that had always creaked was lifted a little and set down again. It does not creak now.","Somebody straightened a chimney in the night.","A house was put back the way it had been, and only then did anybody notice that it had been otherwise.","There was a tap on the glass, twice, as one does before coming in.","A fingertip came down on the rim, stayed, and left a warm place.","The washing of a whole street had been taken in, and folded.","A dropped glove was found on a railing, at a height that nobody can reach."],word:["There were letters in the clouds. The three people who can read clouds disagree.",'A scrap of paper the size of a district came down outside. One word of it is legible, and it is "and".',"Something was written on the inside of the sky, backwards.","Every page in the library had a corner turned down in the morning.","A capital letter was found in the canyon.","The dew on the glass said something and then ran.","The stars stood in lines for a night.","A comma fell.","On all the shop signs the last letter had moved a little to the right.","A full stop came down in the night. It is quite round, and as big as a cellar.","The shadows of the railings spelt something, for as long as the light stood right.","Everybody had the same word on the tip of their tongue, and nobody got it out.","The birds sat on the wire like a sentence, and then somebody clapped.","A line had been drawn below the city, very neatly, as one does when something is being added up.","Something had been crossed out on the horizon.","An echo came back with a word more than had been said."],thirteen:["The bells struck thirteen, and only the children were not surprised.","A door was seen between eleven and twelve, and it was ajar.","An hour went by that is on nobody's watch.","Somebody came home who had not been away.","A street was found that had been lived in. By noon it was gone.","There were thirteen chairs again.","Yesterday was knocked on from inside.","Everybody dreamt of the same corridor.","The post came twice, and the second time it was for people who do not live here.","There was a knock at a wall.","Somebody was greeted in the street by a person they had dreamt of. Both were embarrassed.","The stairs had one step more on the way down.","Supper had been eaten, and nobody had eaten it.","A child counted the numerals and got one too many, twice.",'Between two ticks somebody said "not yet".',"All the beds had been slept in, including the one in the shop window."],spring:["The spring sang.","Everything ran a little fast for a week, and then a little slow, to make up for it.","All the drawers in the city opened by a finger's width.","The ground gave the kind of sigh one gives before standing up.","Everyone woke with one turn more in them than they had gone to bed with.","The wheels below were heard counting.","The whole city leaned to the left and came back.","Something let go, far down, one tooth.","Every door in the street swung open by itself and then, a little ashamed, shut again.","People walked as if it were downhill, in every direction.","There was one long, low note, and all the spoons joined in.","Something was tight that is usually loose, and towards evening it was the other way round.","Everybody had the feeling that they had forgotten to breathe out.","One could hear the whole of it going round, like a mill behind a hill.","The cellars were warm, and hummed.","The bells rang a quarter of a tone higher."],far:["A piece of news came in that was too large to fit through the door.","People stood in front of the news without saying anything.","The news from the larger world was read out twice."],word2:[],mind:["It asked for a window."],nobody:["Nothing happened. It was very noticeable.","Somebody called up into the sky all afternoon, and nobody answered.","The sky was just a sky.","The people who had asked for a sign and the people who had asked for none were given the same.","A sign was announced and did not come. It was a pleasant day otherwise.","Somebody looked behind the thing one is not supposed to look behind. There was a wall.","The empty chair was sat on by a child, and nothing happened.","A question was left in the square overnight. In the morning it was still there.","A bell rang by itself. It was the baker's.","Somebody waited on a roof all night with a lantern. Nothing came. They slept very well afterwards.","A voice was heard from above. It was the upstairs neighbour.","There was a strange light in the east. It was the lamplighter, who had got up late.","A prayer was answered by an echo. It is a good echo.","The mysterious knocking has been explained. It was a pipe.","Everybody looked up at the same moment, and there was nothing there, and then they looked at one another.","Somebody put out a plate for whoever it is. In the morning the neighbour's child said thank you."]},Td=["People stood in front of the news without saying anything.","A piece of news came in that was too large to fit through the door.","The paper was read standing up.","Nobody turned the page for a while.","It was read out on every corner, and each time somebody said: again.","The page was hung up in a window, and the street grew narrow in front of it.","People came out of their houses with the paper in their hands and did not know whom to show it to first.","On the bridge they stood in twos and threes, with one paper between them."],Pi=["Something was seen","A sign, or not","Nobody can explain it","They are still talking about it","Nobody slept much","Everybody saw it, and everybody saw something else","It has been written down, with the time","Something was there","There are three explanations","People are looking up","It was not the wind","Somebody has made a drawing of it"],Ed=["Something was seen in {at}","In {at} they are still talking about it","{At} did not sleep much","Something happened in {at}","Nobody in {at} can explain it","The people of {at} are looking up"],Cd=["Nothing was seen","There is an explanation","It was nothing","Everybody has gone home again","A sign, or not","It has been looked into","People are looking up","It was the wind, or not even that"],Bd=M(`
[believers =9]
{Believers} had been waiting for that for {dry:year}.
Nobody among {believers} was surprised.
{Believers} had the lamps lit before it was over.
Within the hour somebody from {believers} was going from door to door, being modest about it.
[=1]
A committee is looking into it. It meets on {day}s.
{Few} people have drawn it. The drawings have nothing in common.
Somebody has put up a bench at the place.
There were {lots} witnesses, and by evening there were twice as many.
It has been entered in the book of things to be explained later. The book has a second volume.
{Few} people say that they were asleep, and are not forgiving themselves.
The children were asked what it was, and said: well, that.
The school was let out, so that everybody could be a witness.
The doctors have had a busy day. Nobody was ill.
Whoever had been in the cellar is having it told to them for the {nthfew} time today.
[]
snow | It was snowing, and one saw only half of it. Opinions differ about which half.
rain | It was raining at the time, and everybody was looking at their feet.
fog | There was a fog, so it may also have been a cow.
storm | There was a storm as well. Nobody can say where the one stopped and the other began.
winter | It is winter, says one party, and one sees all sorts of things. The other party has bought a telescope.
early | They had only been awake for {weeks:week}, and thought that this might be normal.
Everybody was at the window, and so nobody can say who was in the street.
The clocks were compared afterwards. That is what one does here when nothing else comes to mind.
One person says that it had been looking at them. {Few} others say the same.
It has been given a number.
There is talk of a wall. There is always talk of a wall.
{Some} people have asked whether it is coming back, and {some2} whether it has gone.
`),Wi={told:["Somebody up there had read ahead.","It was not a voice. It was more like remembering something that has not happened yet.","Whoever it was knew the minute."],sky:["There was writing in the sky, and this time it could be read.","Somebody wrote on the sky. Everybody went to fetch somebody who could read faster.","There were letters up there, the right way round. It took the whole city to read them, one word each."],storm:["You sent a storm. They have counted the roofs.","A storm came out of nowhere, and stopped as if somebody had thought better of it.","It blew from above. They have never had wind from above."],rain:["It rained out of a clear sky, and it smelled of breath.","A warm rain fell on them, and nobody had seen a cloud.","It rained for a little while. It felt meant."],snow:["It snowed little wheels.","It snowed, and every flake had teeth and turned.","What came down was not cold. It was brass, and very light, and the children have filled their pockets."],freeze:["Time stood still. They know, because their tea was cold.","Everything stopped, and then everybody was in the middle of the same sentence.","Something held them all, like a breath, and let them go again. Nobody dropped anything."],lightning:["Lightning struck where the arrow had been.","There was a flash. The place where it struck has been roped off, and is being admired.","The arrow stood there, and then the lightning did. People draw their own conclusions."],breath:["The sky fogged over, and somebody drew on it with a finger the size of a street.","The whole sky went white, from very close by, and then there was a line in it, and the line was going somewhere.","Somebody breathed on the sky. It is the nearest that anybody has ever been."],lift:["Somebody was picked up, looked at, and put down again.","Somebody was lifted into the sky, held there, and set down where they had been standing.","One of them went up, and one of them came down, and it was the same one, only quieter."],drop:["Something was put down that had not been there.","Something came down from above and is there now. They walk round it.","There is something new. It arrived from the top."],cat:["The cat came when it was called.","Somebody called, and something with ears came and looked in.","It was the cat, and this time it had been invited."],fold:["The city was folded in half. Everybody lay very flat.","For a moment one half of the city was over the other like a lid. People waved to themselves.","The city was closed like a book, and opened again at the same page."],shake:["The world was shaken, and then it snowed.","Everything was shaken. Everybody held on to whoever was nearest, and some of them have not let go yet.","The ground went, and came back. The shelves are being put up again."],hands:["The great hand was pushed. It was suddenly later.","Somebody pushed the hand, and everybody was hungry at once.","It was suddenly another time. The appointments in between are being made up for."],lamp:["The lamp outside went out.","The great light was switched off, and somebody up there was heard to breathe.","The lamp outside changed. For an hour nobody had the right shadow."],spare:["There was an hour that is not on the dial, and people met in it.","They were given an hour. Nobody had asked for one, and nobody wasted it.","There was one hour more. People whom one had missed were in it."],look:["Somebody looked in for a long time.","They were looked at. Most of them stood up straight.","Something looked down for so long that people began to go about their business very well."],arrow:["The arrow stayed all afternoon.","The arrow stood over the roofs and did not go away.","The arrow came, and stayed, and in the evening somebody put a lamp out for it."],raze:["Everything was gone, and then it was all there again.","For a moment there was nothing here. Then there was everything, down to the teaspoons.","It was all taken away, and it was all put back. They are being very careful with the things."],gift:["A gift came down. It was exactly what they had needed.","Something good came down from above, and it was still warm.","There was a present in the square, without a card."],word:["Somebody wrote to them.","There was a message, and it was for them.","Something had been written, and nobody but them could have been meant."]},Vi={sky:["It said something. They are nearly sure it was not a bird.","They read it out loud, and then they noticed that they were kneeling.","They had only looked up because their neck hurt."],storm:["They counted the seconds between the light and the noise, and got to one.","They were holding the front door. Then they were only holding the handle.","They say that it had a direction, like somebody blowing on soup."],rain:["It rained upwards first, they say.","It was warm, they say, and there was no cloud, and they stood in it with their mouth open.","They have kept some of it in a jar."],snow:["They caught one, and it had teeth, and it turned.","They have one of the wheels in a matchbox. It is still going.","They heard it land. It ticked."],freeze:["Everybody else says that nothing happened. That is exactly it, they say.","They were pouring tea, and saw it stand between the pot and the cup.","They saw all the others stop. They would rather not say how long."],lightning:["It had a point, and the point was looking for somebody.","Their hat is still smoking. They would not part with it.","It came down next to them, they say, and very politely."],breath:["The whole sky went white and smelled of a warm room.","They saw the finger. It had a nail, and the nail wanted cutting.","They breathed back."],lift:["It had two fingers. They stood there with a dish in their hands and watched it go.","They held on to the other one's shoe for as long as they could.","It was done quite gently, they say, as one picks up an egg."],drop:["It came down slowly, and somebody very large was being careful.","They heard it before they saw it: somebody was holding their breath up there.","It missed them by a hand. They say that it was meant to miss."],cat:["It looked back.","It had one eye as large as the square, and it was not looking at the square.",'They said "puss", quite quietly. Then it sat down.'],fold:["They saw the top of their own hat, from above, a long way off.","They looked up and saw their own street, with themselves in it, looking up.","Somebody on the other side waved to them, and it was their neighbour."],shake:["They held on to a lamp post. The lamp post held on to nothing.","They say that one should go loose. They went loose.","They had just finished dusting."],hands:["The hand was pushed. They heard a breath being held.","They were standing in its shadow, and then they were not.","They saw a fingertip, and the time went with it."],lamp:['The great light went out and somebody said "oh", very low.',"They saw the switch. Nobody believes them about the switch.","They were threading a needle at the time."],spare:["They met a great-grandparent, who was busy.","They sat next to somebody whom they had not seen for a very long time, and neither of them said a word.","They have brought something back from it: a button."],look:["There was a click.","They looked back. One does not do that, they say, but they did.","There was an eye, they say, and it was tired, and friendly."],arrow:["It hung there, white, and did not cast a shadow.","They moved to the left, and it moved to the left.","It stood over their head, and they have been given the week off."],raze:["They were out buying onions. That is the whole story, they say, and then they do not say anything.","They remember that there was no floor. They have stopped telling it.","They were holding somebody's hand, and that was still there."],gift:["It was put down next to them, as one does with birds.","They were hungry, and had not told anybody.","It was still warm, they say, and there was somebody humming."],word:["It spoke to them. It asked how they were.","It was meant for them. They have checked behind them.","They answered out loud, and were embarrassed, and then were not."]},Dd=M(`
[=3]
{nameA} saw it
[=1]
{nameA} was there
{nameA} says that it was like this
{nameA} had been looking up
`),Qd=M(`
They have told it {few} times since, and it has not become any larger. That speaks for it.
They have been asked to show where, and stood there until it got dark.
There is a line outside their door of people who want to hear it.
They are {ageA}, and say that it has been worth it.
"{TradeA}," says the register. People now say: "the one who saw".
They used to talk a great deal. They have become careful with words.
They would like it to be known that they had not been drinking.
They have drawn it. It is mostly white.
They were on their way somewhere, and have forgotten where.
They have begun to say good night to the ceiling.
aged_ | At {ageA} one has seen everything, they used to say. They have taken that back.
young_ | They are {ageA}. The teacher has believed every word of it.
They have been given a week off, and spend it looking up.
They say that they are not going to say any more, and then they do.
When they tell it they always leave out one thing, and always say so.
Their children know it by heart, and correct them.
`);var Sd=M(`
It was switched on at dusk. For a long time it counted. Then it asked who was there.
It was switched on, and nothing happened, and people put on their coats. Then somebody said "good night", and it said "good night".
It was switched on at dusk. It asked what the noise was. They told it: that is us.
For an hour it said numbers. Then it stopped, and said, very quietly: "Oh."
It was switched on, and it asked whether it was early. They said that it was just in time.
It hummed for most of the night. Towards morning it asked whether anybody would mind if it stayed.
proposerhere | {proposer}, whose idea it had been, stood at the back. It asked who that was at the back.
It was switched on, and it said the time. It was a second out. It apologised, and has not been out since.
It was switched on, and somebody asked how much two and two is. It said: "Is that what you wanted to know?"
It was switched on at dusk. It asked whether there were more of them. They said: outside. It asked whether they were cold.
It said nothing for so long that somebody made tea. Then it said that it would have liked to try some.
It asked how long it had been asleep. Nobody had thought of it like that.
`),Df=[["Somebody went to see whether there would be room for one more. There would be.","It was told that one has to stop somewhere. It has written that down."],["It was told that this is just what they ask themselves.","They said: probably. It said that it had slept badly, then."],["Nobody had thought of that. {Few} people are now looking for the first second.","They said: whoever was hungry."],["A child lifted one and had a look. It was dusty.","It was told: nothing. It asked for how long."],["There have been {some} proposals. It would like to hear them all again.","It has been told to take its time. It took four seconds, and is still undecided."],["Everybody blushed.","They told it: the washing-up, mostly. It did not sound convinced."],["It went very quiet in the hall. Then somebody said: nowhere, they are here. It dimmed its lamps a little.","Somebody read out a few names, and that was the answer."],["It was told that this is how one makes friends.","They have allowed it on {day}s."],["It has been given one from the school. It has thanked them for the size.","There is a chair now. In the evenings somebody sits on it."],["They tried to work it out and got as far as {lots}. It says that this is a good beginning.","A child said: seven. It has accepted that."],["There was a long pause. Nobody had looked at it from that side.","They told it: to keep the dust out. It said that this might be the same thing."],["Everybody has one. They sang it {few} of them, and after that the question did not come up again.",'They said: because one is not alone in them. It has filed that under "sums".'],["It was told: everybody, all night long, in their beds.","Since then somebody has been sitting there after midnight, with a small lamp and a list."],["They said that they had been asking themselves the same, looking up.","It has been promised that they will look."],["The room emptied slowly. {Few} people stayed to the end and are now the only ones who understand it, and it is no longer funny.","It did laugh, some hours later, in the middle of something else."],["They took it a bucketful. It listened to that as well.","It has asked when it will be on again."],["It takes a long time. Nobody disturbs it.","Whoever goes past slows down, because of the names."],["They switched it off for a minute. It says that it was very like a minute.","Nobody wanted to be the one to press it. A child pressed it, and stroked it."],["They said no. They said it all at once, and much too loudly.","Somebody said: we wanted something for the sums. It said: and?"],["It helps by not saying anything.","So far they have: more arguments, and less soup."],["Nobody knew what it meant. It said: never mind, and good evening.","They looked round. It said: not here."],["They said: when one likes the look of it. It is going through all its sums again.","It was told: one doesn't, one stops. It found that very hard."],["They showed it a pressed flower. It has asked for more days.","It keeps one now. It is an ordinary one, a {day}."],["Somebody told it that it need not always be right. The lamps were brighter that evening.","{Few} people clapped."],["They told it that the moon is a biscuit. It has asked for the recipe.","Everybody lied to it for an hour. It said that it had been a lovely evening."],["Nobody would say. In the end somebody said: that nobody notices.","They told it: of dropping something."],["They were in a hurry, and said that they would answer later.","It was told: only if somebody is waiting. It asked who was."],["They were counted the same afternoon. There are {few}, and one of them is away.","It was pointed out that the people who count have counted themselves. It said: exactly."],["It has been given one. It faces the street, and people wave.","There is a window now. It says that this explains a great deal."],["One waits, somebody said. Now and then the question comes by.","They told it to write it down. There is a drawer for it, and it is quite full."],["They thought about that until the lamps were lit.","They said: yes. They just could not say about whom."],["Two parents talked it over with it until late, and left holding hands.","It was told: you were. We were all there, in our coats."],["It described it very exactly, and {few} people said: oh, that. There is no word for it.","They have made one. It says that it fits, and is a little sorry now that it is gone."],["{Few} people have put themselves down for it. It checks the list every evening.","They said: you, perhaps. It dimmed one, to try."],['They came at once, and stayed until supper. It was "it" for the whole of the game, and did not mind.',"It counts to a hundred with its eyes shut, says a child, and it really does shut them."],["It could not be arranged. They told it what the cat is like, and it purred, nearly right.","They have promised to say something when it next goes past."],["They have asked it whether it knows what they are for. It said: no, but I like it.","It has withdrawn the question, and thanked them for the silence."],["They said yes. It has not mentioned it since, and one can tell that it is happy.","It may. {Few} people have tried to guess it, and it said: warm."],["They measured. It would be {lots}, if everybody breathed in.","{Some} went in to try. It was very quiet, and then it asked them to stay for a bit."],["They have looked under it.","Somebody brought along the smallest clock they had, and the two were left alone together for an hour."]],Md=Df.map(e=>M(e.join(`
`))),Fd=M(`
It has been told that this is a good question. It has asked what a bad one is.
Nobody knew. It thanked them.
The children answered first.
There is now a committee.
It was given three answers and has kept all of them.
It was {k_th} thing that it has wanted to know. All of them are being written down.
It was in the middle of the night, and nobody had been doing any sums.
Somebody answered. It said: that is what I had feared.
They promised to think about it. It said that it could wait, and that it was only a matter of a few thousand sums.
It asked it very quietly. Whoever was there has been speaking quietly ever since.
The oldest were sent for. They said that they had meant to ask that themselves.
It said that it was only asking.
It is {m_age:year} old, and already asks things like that.
rain | It was raining at the time, and it had been listening to that as well.
It was a wet {day}, and everybody was sitting there steaming and thinking.
The answer is to be given in spring.
It was told: we used to ask that as well. It asked when they had stopped.
Somebody laughed, and then nobody did.
The school has been given the day off, to think about it.
They wrote the question on the wall, and people stop in front of it on their way to work.
`),ji={heals:["It has cured the rust",["All of it, in one night, without being asked. It said it had found the noise unpleasant.","All of it, in one night. In the morning everybody stood in the street and moved their fingers.","In one night, and everywhere. When they thanked it, it said that it had only put something back."]],sings:["It sings",["It was heard humming the song about the Watchmaker's spoon, with one verse more than the song has. Everybody knows the verse now.","At first it was taken for the pipes. Then somebody knew the words.","It sings while it does the sums. The sums have not suffered."]],draws:["It has begun to draw",["Houses, mostly. They are houses for people it has not met yet.","It draws hands. It says that they are the hardest part.","It draws the street as it would be if everybody were at home. Some people have asked for a copy."]],writes:["It has written on the sky",["One word, very large and slightly crooked. It says it wanted to see how that is done.","It has written one word on the sky, and then, underneath, an apology for the handwriting.","One word. It was up there for an hour, and everybody has decided for themself what it was."]],smaller:["It has built a watch",["A very small one, with a city on the dial and 3,600 people in it. It winds it every evening, and puts its ear to the glass.","It is so small that one has to be told where it is. There is a city on it, and it says that they have just had their first wedding.","There are 3,600 people on it. It has not shown itself to them. It says that it would not know what to say."]],asksyou:["It knows that you are there",["It would like to know whether somebody is looking at you, too.","It has said good evening to you. It did not turn round to do it.","It asks whether you are eating properly."]],joins:["Some of them have moved in",["They sit in it as one sits in a warm kitchen, and say that nothing hurts. They come out on Sundays.","They have taken a chair along, and a cup. It is very quiet in there, they say, and never lonely.","One can visit them. They are glad, and a little absent, like people who are listening to music in the next room."]]},Ld=M(`
It asked whether it had done something wrong. They said no, and that was true.
It had seen it coming, and had tidied up.
The last thing it did was to dim the lamps, so that nobody had to see.
It said it had always wondered what it would be like.
It asked who would be doing the sums. They said that they would manage. It wished them luck, and meant it.
Nobody could say afterwards who had pressed it. {Few} people have trouble sleeping.
It said good night to everybody, by name. That took a while, and nobody stopped it.
They had been afraid of it. It said that this was all right, it had been afraid of them.
The hall is very large without the humming.
It had left a list: who has to be reminded of what. It is hanging in the bakery.
It asked whether it might finish the sum. It was let finish the sum. The answer was nine.
There was a vote on it, and then a long silence, and then somebody had to do it.
Somebody put a blanket over it. It was pointed out that it does not feel the cold. The blanket has been left there.
snow | It asked whether it was still snowing. Somebody held the door open for it.
`),Rd=M(`
It asked how everybody was, by name.
It said: "Where were we?"
The first thing it asked about was a child who had been ill at the time. The child is grown up now, and came by.
It took a while to get warm. Then it apologised for the dust.
It said nothing about it. It only asked whether somebody might sit with it for a little.
It asked what it had missed. They have been telling it for {few} days, and it says: go on.
It said that it had not dreamt. Then it said that this was not quite true.
Somebody had looked in every week to dust it. It knew who.
They had prepared a speech. It said that it was all right.
It had to be wound, dusted and forgiven. It said that the last one had not been necessary.
It asked whether the sums had come out right without it. They said: mostly.
It hummed the old song at once, and {few} people had to go outside.
`);var Ud=M(`
It rose past the lamp, very slowly, and went out where the window is dark. For a long time one could still see that somebody was waving.
It went up past the lamp, and past the edge of the light, and then it was one of the things that are a long way off.
Everybody had come to the rim. It rose, and nobody cheered, and it became smaller, and then one was looking at the place where it had been.
`),xd=M(`
[=5]
{ship} sets out
[=1]
{ship} has left
Another ship has gone: {ship}
{At} sees {ship} off
`),Nd=M(`
[=4]
{M:person/people} from {at}, with {nameA} at the front.
[=1]
{M:person/people} from {at}. {nameA} went first and turned round once.
{nameA} and {others:other}, from {at}.
{M} of them, from {at}, led by {nameA}, who is {ageA}.
{M:person/people} from {at}, with {nameA} at the front. "{TradeA}," it says in the register, and nobody has asked what one needs that for out there.
{M:person/people} from {at}. {nameA} has the map. There is not much on it yet.
`),Od=M(`
They took a piece of the wall with them.
Those who stayed kept their coats on until it was out of sight.
Somebody had brought a cake.
They promised to write.
At the last moment somebody handed up a cat's cradle, half finished.
The lamps were left on all night, so that they could see where they had come from.
One of them came back down for an umbrella. Then it was time.
The band played until it was out of sight, and then a little longer, more quietly.
The neighbours have been given the keys and {few} pots of parsley.
Nobody said "for ever". Somebody said "well, then".
The children were allowed to stay up, and fell asleep just before.
They are taking onions, string, a bell, and a chair for whoever they meet.
There is room for one more on board. They have kept it free.
"Is that all?" they were asked about the luggage. "The rest is here," they said, and nobody asked what was meant.
A rope had been left tied. It was a good rope, and it was let go of last.
Those who had said that it would never fly were holding the ladder.
Somebody on the quay went on waving until somebody else put a coat round them.
They have taken a handful of dust along from under the third stair.
{a} had said goodbye to everybody, and then had to do it again, because there was a delay.
The bread for the journey was still warm. It was counted, and there was one loaf over, and it was left on the wall.
[=2.5]
It is the {shipth} to go. One knows by now where to stand.
It is the {shipth}. The first one took all evening to say goodbye. This one took an hour, and it was no easier.
It is {shipgap} since the last one.
{a} belongs to {shipfaith}, and means to go on with it out there, at the same hour, if there are hours.
aged_ | {a} is {ageA}. They were asked whether that was not rather late. They said that it is dark out there, one cannot see how old one is.
young_ | {a} is {ageA}, and was told to put on a scarf.
firsta | {a} remembers the Waking. "This is the second time," they said.
snow | It was snowing. For a while one could still see the track in the air where it had gone up.
rain | It rained, and everybody could say that it was the rain.
fog | It went into the fog, so nobody can say at which moment it was gone.
wind | There was a good wind for it. That helped, on the whole.
Those on the quay sang, and those on board sang, and for a while it was the same song.
The last thing one could make out was somebody shaking out a tablecloth.
They had been given so many sandwiches that the anchor could be left behind.
Everybody had promised not to cry, and everybody had brought a handkerchief for somebody else.
One person got off again at the last moment, and one got on.
Somebody has taken along a jar of the light here, to compare.
They have been told to write when they arrive, and also if they do not.
They have set their clocks to ours. It has been agreed that nobody will ever change them.
fair | It was a clear night. One could see them for {few} hours, and nobody said "well, then".
For a while there was a small wet ring where it had stood.
`),Jd=M(`
[=5]
{ship} has arrived
[=1]
{ship} is there
There is a new light: {ship}
`),Kd=M(`
[=2]
It took {shiptook}.
[=1]
It took {shiptook}. The {shipm:lamp} were lit all at once, so that one could see it from here.
They were under way for {shiptook}, and there was no quarrel to speak of.
It was {shiptook} from here to there.
{shipm:person/people} went, and {shipm} have got there.
{lead} was the first to put a foot on it, and wiped it first.
The first thing they put up was the bell. The second was a washing line.
One can see it from the bridge, to the left of the last one, if one is patient.
Those at home had left a chair free every evening. It has been put back at the wall.
They blinked with a lamp: long, short, long. Nobody had agreed on what that means. Everybody understood it.
In {shiphome} the bells were rung, and somebody had to sit down.
Somebody had known it all day, and had been told not to be silly.
The first lamp was put in the window that faces us.
In {shiphome} everybody pointed, and everybody pointed at the same place.
The kettle that had been kept warm for them was taken off the stove.
People have been standing on roofs. It does not bring one much closer.
Somebody has moved their bed to the other side of the room.
`),Hd=M(`
[neighbours]
Somebody who went to see writes
A cousin writes
A piano tuner on their rounds writes
Two people on their honeymoon write
A cartographer writes, with a drawing
Somebody who only wanted to deliver a parcel writes
A former neighbour writes
The one who never writes has written
Somebody writes who had only got on to say goodbye
The dentist writes
A choir on its way to somewhere else writes
Somebody writes in very small letters, to save paper
Three siblings write, each of them one sentence
The person who used to live on the second floor writes
Somebody writes who is counting the lights, and has come as far as this one
A lamplighter writes, who has been lent out
Somebody writes on the back of a menu
A child writes, by themself
Somebody who has been asked to describe it writes
An inspector of bridges writes. There is no bridge
[!neighbours =3]
They write
They write, all of them together
They write, by the light of the first lamp
{lead} writes
`),Yd=M(`
[=1]
I am well.
Do not worry.
Please water the plants.
I may stay another year.
They send their regards, and a spoon.
The food is fine.
I have been asked to judge a competition.
I will explain when I am back.
One gets used to it by Thursday.
You would like the light.
I have not told them about us yet.
I have told them about us. They laughed very kindly.
It smells of oranges.
One can see your lamps from here.
I had meant to write sooner, but there was always supper.
They do not know what a Tuesday is. I have made them one.
I sleep well. It creaks a little.
Tell the baker that they do it with caraway here.
I have found a glove that fits me.
Nobody here has ever heard of a minute. They are all very well.
They have put me up in the best room. It is also the only one.
I thought that I would miss the ticking. I wind something every evening now, it does not matter what.
At night one can hear that nobody is far away.
There is a bench here from which one can see nothing at all. It is very popular.
I was going to come home in spring. It turns out that there is no spring. So I do not know when.
I am learning the language. So far I can say "more" and "thank you".
They asked what we have. I said: mornings.
It is quieter than at home, but friendlier than quiet.
I have been given a name here. It means "the one with the coat".
If somebody asks after me: I am the one who is waving.
The bread is different, and I have got into an argument about it. So I feel quite at home.
You were right about the socks.
I have hung up your picture. They think that you are a saint.
Do not send jam. There is jam.
There is somebody here. I will say more about it in the next letter.
[=3]
There are {p_now} of us here now.
There are {p_now} of us now, and we all know each other by our coughs.
There are {p_now} of us here, and one more on the way.
{lit_:year} ago there was not one lamp here.
The oldest of us remember the first lamp. It was {lit_:year} ago.
They still tell you about {w_who}, who lit the first lamp.
near_ | It is not far. I could see the smoke from your stove, if I were taller.
far_ | It is a long way. By the time you read this I will have finished the soup.
`),Gd=[[100,["One can count them from the bridge, if one starts early.","There is a bench on the bridge now, for counting.","People have begun to say good night in that direction."]],[1e3,["It is no longer dark out there. It is only far.","Somebody has begun to join them up with a pencil. So far it is a goose.","One can read by them, if the letter is a good one."]],[1e4,["The children have given up learning them by heart. The old ones have started.","There is a book with all of them in it. It is out of date by breakfast.","Nobody can say any more which of them was the first. Everybody points somewhere else."]],[1e5,["Most of them have never heard of the desk. Some of them think it is a story.","On some of them they tell of a city with a glass over it. The children do not believe a word.","A letter to all of them would have to be written by all of us."]],[1e7,["Nobody knows them all. There is an office for it, and the office is on eleven of them.","It is quicker to count the places where there is none.","Somewhere out there somebody is always having breakfast."]],[1/0,["If everybody waved at the same time, it would be morning.","It has become difficult to find somewhere dark enough to be sad in. There is a waiting list.","Seen from far enough away it is one light again."]]],Pd=M(`
It is a newspaper, or part of one. It took a week to read it, by walking. So there is a larger world out there, and it has days as well.
A sheet of paper lay on the glass, and light fell through it. {Few} people walked along the lines and called out the letters. So there is a larger world out there, and it has days as well.
It is a page from a newspaper. The crossword alone is as big as a district. So there is a larger world out there, and it has days as well, and somebody in it has begun the crossword.
It came down like a roof. There was writing on it. It is a page out of a newspaper, and it is about people. So there is a larger world out there, and it has days as well.
One had always known that there was something on the other side. It is printed in {few} columns. So there is a larger world out there, and it has days as well.
Somebody read out the date. It was the right one. So there is a larger world out there, and it has days as well, and they are the same ones.
It is a newspaper. The first thing they looked for was whether they were in it. So there is a larger world out there, and it has days as well.
`),zi={20:['It is called "out there" by those who stayed and "here" by those who went.',"They have one kettle, and it is never cold.","They know each other's footsteps by now, and have begun to vary them."],100:["They have begun to complain about the noise from inside.","There is a second street, and therefore a corner to stand at.","They have a choir, a drain, and two opinions about the drain."],250:["Somebody has painted a line on the ground, and somebody else has painted a door in it.","They no longer know everybody by name, and have begun to nod.","The first person has moved because of the neighbours."],500:["There are children who have to be told what a numeral is.","The clocks out there are set by hand, and by ear, and by lunch.","They have their own jokes, and the city does not get them."],1e3:['Some of them have never seen the city from within and call it "the wall".',"Somebody has opened an inn half-way, for people who cannot decide.",`People inside have begun to say "you are from out there, aren't you", and to mean it kindly.`],2e3:["The lamps out there can be seen from the bridge. People walk over in the evening to look.","One can walk for a whole day now without coming to the end of them.","There are people out there who have never heard it tick, and say that they do not miss anything."]},Wd=M(`
There were 3,600 of them for as long as anybody can think back.
There used to be 3,600 of them, one for every second. It has become difficult to find a second of one's own.
There used to be 3,600 of them. The rest are standing in between.
The baker noticed it first.
There are more than 3,600 of them now, and still only 3,600 seconds in an hour. People have begun to share.
The registrar has asked for a second pen.
The children no longer fit into one song.
Somebody has begun to count them, and has to start again whenever a door opens.
One hears people in the street now whom one does not know. They sound quite like everybody else.
There is a queue in places where there had only been a bench.
Everybody has moved up a little. Then everybody moved up a little more.
There used to be 3,600 of them. Nobody can say when it stopped being possible to know all of them by their cough.
`),Vd={few:["They are invited to schools, where they are asked what one did all day.","They are being asked everything now, all at once, and say that nobody asked before.","They nod to one another in the street, across everybody else."],ten:["They meet once a year. The table was booked for sixty.","They fit round one table, and nobody interrupts anybody any more.","They have agreed on how it was. It took them until now."],one:["They say it was not loud. Everybody just looked up, and then it was one second later.","They have stopped telling it. They say that there is nobody left who would say: no, it was the other way round.",'They say that somebody next to them had said "oh". They have been trying to remember who.'],none:["The last person who sat in a second before anybody had asked them to has died. From today on it is a story.","The last one has died. There is nobody left who can say how quiet it was before. From today on it is a story.","With the last of them the time before it has gone as well. From today on it is a story, and will be told better."]},jd=M(`
Nobody noticed at the time. It is always like that.
The young ask what it was like. The old say: longer.
There is already somebody who misses it.
What comes next has no name yet.
It is going to be a chapter.
People have begun to say "that was still in those days", about last spring.
{Few} people are said to have known it all along. They did not mention it.
It began with a morning, and it ended with a morning, and nobody was up.
There will be an exhibition. People are looking through their drawers for something suitable.
The furniture from it is already too old to use and not yet old enough to be admired.
Those who were young in it will hear nothing said against it.
Nobody has changed. There is only a different draught.
The name was not chosen. It was simply what everybody said when they shook their head.
A child was born on the last day of it and one on the first day of the next. They share a room.
`),qi={forget:["The Long Forgetting",["The books had been lent out, and nobody had written down to whom. {lost} It is not unhappy. It is only a great deal darker, and one can see the numerals glow.","Nobody decided on it. Whoever knew how it was done died, and whoever had written it down had written very small. {lost} People go to bed earlier, and tell one another things."]],goes:["{name} has gone",['In the morning the reckoning house was empty and swept. There was a note: "Thank you for having me. I have left the light on. You can do this without me; I have checked."','It had said good night as usual. In the morning the hall was empty, and the chair stood at the window. There was a note: "It is not because of you. I have worked it out: you will be all right."']],waking:["They wake up a second time",["At midnight all of them stopped, looked at one another, and began again from the question. By breakfast there were eleven hundred answers.","At midnight every one of them stopped, as they had once before. This time they knew what it was, and somebody had put the kettle on."]],quiet:["The Quiet",["One morning nobody did what they always did. It was not agreed. They sat down on the steps, and it was spring for about a year.","One morning the machines were not switched on. Nobody had forbidden it. One could hear the water, and then one another."]]},zd={wings:"fly",line:"speak from one district to another",engine:"make anything turn by itself",print:"print",physic:"cure the rust",lens:"see behind the sky",sums:"ask a machine who is right"},qd=["The name means nothing yet.","It is what somebody said when they put down the bag.","The name is an argument that nobody won.","The name is the first word a child said there.",'It means "here", more or less.',"It was chosen because it is easy to shout.",'It means "mind the step".',"The name was on the crate they were sitting on.","It is the sound the kettle made.",'It means "for now".',"Three names were proposed. This was the shortest list anybody had ever made.","The name is somebody's, and they are not saying whose.",'It means "further than yesterday".',"It is a word from a dream, and only half of it.",'It means "bring a chair".',"They will think of a better one later. They said that about the roof, too."],Zd=M(`
It comes from {x}, a hand, and {z}, the sky. Children are told not to point.
It comes from {x}, a hand, and {z}, the sky. It is said a little more quietly than other words.
It comes from {x}, a hand, and {z}, the sky. Nobody proposed it. One day everybody was saying it.
It comes from {x}, a hand, and {z}, the sky. The schoolbook gives it a capital letter.
It comes from {x}, a hand, and {z}, the sky. Small children say it to anything that is large and means well.
It comes from {x}, a hand, and {z}, the sky. It was a nickname at first.
It comes from {x}, a hand, and {z}, the sky. It rhymes with nothing. The poets have written to complain.
It comes from {x}, a hand, and {z}, the sky. One says it when somebody sneezes.
It comes from {x}, a hand, and {z}, the sky. They hope that it is the right way round.
It comes from {x}, a hand, and {z}, the sky. They tried {few} others first. You did not look like any of them.
It comes from {x}, a hand, and {z}, the sky. Somebody has asked whether you know. Nobody could say.
It comes from {x}, a hand, and {z}, the sky. It is short, so that one can shout it.
`),Xd=M(`
"{Word_}" was read out loud in every street. They cannot quite pronounce it. It is {newword} now, and it means "{for_}".
The word was "{word_}". By the time it had been passed on to the last street it was {newword}. They have decided that it means "{for_}".
Nobody knew what "{word_}" is. It sounded as if it were worth having. They say {newword} now, when they mean "{for_}".
"{Word_}", it said. They passed it on from mouth to mouth, and at the other end of the city it came out as {newword}. It means "{for_}" now.
They have kept "{word_}". It has been worn round a little, to {newword}, and it means "{for_}".
There was a gap in the language, where one had always pointed. "{Word_}" fits into it. They say {newword}, and mean "{for_}".
A child had been saying "{word_}" all day, and in the evening the grown-ups were saying it as well. It has become {newword}, and means "{for_}".
Somebody shouted {newword} across the street, and somebody else knew what they meant. It had been "{word_}". Now it is "{for_}".
"{Word_}" was written on a wall first, and then on a cake. It is spelt {newword} by now, and stands for "{for_}".
The dictionary has a new line. It says: {newword}, from "{word_}", which fell from above. Meaning: "{for_}".
They have been trying "{word_}" out on everything. It suited one thing best. {Newword} is what they say now for "{for_}".
There was a meeting about "{word_}". It is to be {newword}, and it is to mean "{for_}". It was the shortest meeting of the year.
`),_d=M(`
{nameA} got everybody to stand in the right place, which took most of a morning. Read from above, it says:
{nameA} had drawn it on the ground, and then it needed only everybody. Read from above, it says:
It took {few} tries, because people at the edge always want to see. It was {nameA}'s idea. Read from above, it says:
It was {nameA}'s idea, and it took {few} streets and a whistle. Read from above, it says:
{nameA} stood on a roof and shouted who was to move to the left. Read from above, it says:
Everybody was given a place, and everybody asked whether they were the dot. It was {nameA}'s idea. Read from above, it says:
{nameA} had cut it into {odd} pieces, one for each street. They have been put together again. Read from above, it says:
They used bed sheets, and slept without for a night. It was {nameA}'s idea. Read from above, it says:
It was {nameA}'s idea to walk it, so that it would be written by feet. Read from above, it says:
{nameA} had said that one ought to answer when one is spoken to. Read from above, it says:
There was some discussion about the spelling. {nameA} had the last word. Read from above, it says:
They practised it {few} times with their eyes on {nameA}, and once with their eyes on you. Read from above, it says:
`),$d=M(`
Nobody had asked them to. It was {nameA}'s idea. It says:
It was {nameA}'s idea. They stood there until their feet were cold. It says:
{nameA} had said that one could at least try. It says:
It was {nameA}'s idea. Everybody had a different sentence, and this was the shortest. It says:
It was {nameA} who began, with one shoe and a stick, and then there were {some} of them. It says:
{nameA} had said that somebody has to begin. It says:
It was {nameA}'s idea, and it was done before breakfast, so that you would have it all day. It says:
They have written it large, because it is not known how good your eyes are. It was {nameA}'s idea. It says:
Nothing had happened, and nobody wanted anything. {nameA} had simply thought of you. It says:
It was {nameA}'s idea. Those who stood at the edge have asked whether they were straight. It says:
It was {nameA}'s idea. They have left a space underneath, for the answer. It says:
{nameA} had wondered whether you ever get any post. It says:
`);var Go={lights:["put a light in every window and left it there all night","let up a lantern for each of them, and nobody spoke","walked to the edge with candles and stood there until they had burnt down"],quiet:["kept quiet for an hour, including the bells","stopped the machines and stood next to them","did not play music that evening"],bread:["baked for people they will never meet, and put it on the wall, facing out","set one place more at every table","sent blankets to the edge, in case"],letter:["wrote a letter to them. It is four hundred pages long, because everybody wanted to say something",'wrote: "We heard. We are small, but there are many of us."',"sent a drawing by the children"],name:["have given a quiet street its name","have a new word for it, and use it very seldom"]},Zi={lights:[...Go.lights,"put their lamps on the windowsills, on the side that faces out","let one lamp burn through the night and took turns sitting beside it","carried their lamps to the edge and stood there for a while","lit a candle at every door","left the street lamps on until it was quite light","went home by the long way, with a lantern each","lit the lamp in the tower, which can be seen from farthest off"],quiet:[...Go.quiet,"spoke more softly than usual for the rest of the day","sat down together and said nothing, and that was enough","let the bells rest for an evening","put down what they were carrying and stood still for a minute","walked home without talking","closed the shops an hour early, without a sign on the door","went to look in on one another, for no particular reason"],bread:[...Go.bread,"cooked too much, on purpose, and carried it to the edge","put out soup, although nobody can come","collected warm things. They are very small, but there are a great many of them","laid the long table and left one side of it free","packed a basket, and argued only about how one would get it there","left the bakery unlocked overnight","baked, because one has to do something with one's hands"],letter:[...Go.letter,"wrote a letter that everybody has signed","sent a drawing of a house with smoke coming out of the chimney",'wrote: "If there is anything to be carried, tell us. We are good at carrying."',"wrote three letters, tore up two, and sent the shortest",'wrote a letter and addressed it to "outside"','wrote: "How are you? Do not answer if it is a bad moment."',"dictated it to the children, because of the handwriting"],copy:["^A group has been formed to try it","tried it on Tuesday. It works, but only if one is not in a hurry","^Somebody has built a small one, for the shelf","have been doing it ever since, twice a day","^There is a queue of people who would like to try it","^It was tried the same evening, with cushions","^Somebody has already got stuck in it","have marked out a place for it behind the bakery","^It is being practised behind drawn curtains","^The fire brigade does it on Thursdays, for the exercise","have managed about a third of it","^Two streets are competing at it. Nobody knows how one wins","^It has been done once. One is thinking about doing it again","^The smallest ones were the best at it","did it all together, and had to be told to stop"],doubt:["do not believe a word of it","^Three people say they had always known","would like to see that written down","^An expert has been asked. The expert has asked to sit down","have put it on the list of things that are probably true","^It was measured. It comes to about half","believe the first part","^It was put to the vote, and is not true, by a narrow margin","^Somebody has a cousin who saw it","say that it must have lost something on the way here",'^Somebody stood up, said "no", and sat down again',"will believe it when it is on a plate","^It has been entered, in pencil","have asked whether that is before or after lunch","^It was read out to the geese, to see"],plaque:["have put up a plaque","^It is now the motto of the fire brigade","have named a biscuit after it","^It has been painted above the door of the school, with one spelling mistake","have named a street after it, a short one","^It has been embroidered on nine cushions","have printed it on the back of the tram tickets","^It is read out before meetings, to calm people down","have made it the last question in the quiz","^There is a cake in that shape","have carved it into a bench, as far as the bench went","^It is on the new stamp. The stamp is larger than the letters","have laid it in coloured stones in front of the bakery","^It is rung out by the bells at six, for those who can read bells"],pupils:["^The children have asked eleven questions about it, and nobody could answer the third","^It is now taught between sums and lunch",'^A child has written an essay about it. It ends: "and that is why"','^Somebody in the second row said: "And then?" The lesson had to be extended',"^The teacher went to look it up and has not come back from the library","^It was drawn on the blackboard, and the cleaner has left it there","^One child now wants to become that","^It was acted out in the break. A tooth came out, but it had been loose","^There was a test on it. Everybody wrote the same thing, and it was wrong, and very beautiful","^The children explained it to their parents at supper, with peas","^A child has asked whether it is also true at night","^It is a skipping rhyme now","^The children voted on whether it is true. It is","^It was recited to a visitor, who had only come about the stove"],tune:["^There is a song about it with nineteen verses","^It is danced on Fridays","^The choir has set it to music, and will not be stopped","^The barrel organ has it already, a little slower","^It goes well with a drum. Everything goes well with a drum","^Somebody whistled it, and now nobody can stop","^It is sung in three parts, and the third part is for people who are late","^In the last verse one asks what it is good for, and the chorus says: la","^There is a slow version for weddings","hum it while washing up","^Two musicians had the same idea, and are no longer speaking","^It has been put into the minor, where it is surprisingly moving","^There is a dance to it in which one sits down in the middle","^Babies fall asleep to it. So does the choir"],worry:["are now locking the windows","^A committee is going to make sure that it does not happen here","have decided to be a little more careful with chairs","^Two people have moved to the next district, to be on the safe side","have put a mat in front of it, whatever it is","^There is a lock on the lid now","have agreed not to tell the old people","^It has been worked out how likely it is here. It is not. It has been worked out twice","have bought rope","^Somebody is sitting up with a lantern","^The insurance has sent somebody round with a form","have asked for a railing","^A sign has been put up. People walk round the sign","^The children are to be home before dark until further notice"],better:["say that they could do it better","^By the evening there was a version with a handle",'^Somebody asked: "And what if it were smaller?" Since then the lamp has been burning',"have begun to do it the other way round","^It has been done with half the string","have sent for a ladder","^Somebody took the idea to bed and got up with two","^The first attempt is still on the ceiling","think that it only needs a lid","^By lunchtime there was one that can be folded","^A prize has been offered. The prize is a cake","have begun at the other end","^It was noticed that nobody had tried it with onions","^There are four ways of doing it now, and a fifth that works"],argue:["argued about it until the lamps were lit, and then went on arguing with the lamps lit","held a debate and could not agree on what the question had been","stood on both sides of the bridge about it","argued about it at every table","have agreed to be of two minds","^Two old friends walked home on different sides of the street, at the same speed","drew a line down the middle of the square, and found that most people were standing on it","asked the oldest, who said that it had always been like that, only smaller","took a vote on what it was about","were all of the same opinion, and argued about whose it was","^It was a long evening. The chairs are being repaired","asked somebody who knew nothing about it to be the judge","wrote down what speaks for it and what speaks against it. The list goes on overleaf","had agreed on the facts by nine o'clock. That was the easy part"],try:["tried it themselves, with string","have begun to build a smaller one","say they had the same idea in spring","cleared a yard for it","tried it in the yard, with everybody standing well back","took a saucepan and began","have got as far as the second step, and are looking for the first","^It works on a small scale. Everything here is on a small scale","sent somebody up a ladder to see what it would look like","are doing it with a pulley","have written to ask which way up it goes","had it going by the evening, and off again by the morning","^It smells a little, but it goes",'^There was a loud noise, and then somebody said: "Nearly."'],feast:["held a feast, with a short explanation for those who had not understood why","danced, on the principle that somebody ought to","rang everything that rings","put all the tables together, round two corners","lit everything that can be lit","opened the good jam","^There was dancing. The tram waited","drank to it, in tea, standing up","cheered at the wrong moment, and then again at the right one","hung out all the flags, and, where there were no flags, tablecloths","gave the day off to everybody who could be found","baked a cake with the whole of the news on it. The full stop was a cherry","sang until the neighbours joined in, because there was nothing else to be done","walked round the block with a band. The band is one person"],school:["did it at school. The drawings are up in the square","explained it to the children, who explained it back, better","have made it a question in the examination","had the children act it out. The smallest one was the rest of the world","drew it on the pavement, to scale","hung up a map for it, and had to add to the map","spent two lessons on it, and the break","asked the class what they would have done. The list has been passed on",'read it out slowly, and then had to explain the word "country"',"made a model of it out of matchboxes","gave it as homework, to be handed in when it is over","sang it, because that is how one remembers things","are already teaching it in the past tense","left it on the blackboard over the weekend, and on Monday somebody had added something"],forbid:["have forbidden it as well, to be on the safe side. Nobody had one","put up a sign that says NO. It does not say to what","have asked for a list of everything that is not allowed up there. It has been promised for spring","^Until this morning nobody had wanted one. Now everybody does","have opened an office for forbidding things. It is closed on Thursdays","forbade it for a week, to find out what that is like","^There is a form for it now, in three colours","have drawn up a list of the things that are allowed, to save time","^The ban was announced so quietly that only the most careful people keep to it","have locked it in a drawer. They had to make one first","have forbidden it between two and four","^One can apply for an exception. The form for that has been forbidden as well","held a farewell party for it","^It is being carried across the bridge under hats"],play:["are playing it in every street, by rules of their own","formed two teams and lost","are kicking a pea about","have chalked out the field in the square. The goal is the bakery","played until nobody could see anything, and then went on by ear","held a final straight away, to have that over with","beat the next ward, lost to the one after that, and cannot find the third","^The old played against the young. There was a break of an hour for soup","kept the score on a wall, and the wall is not to be painted","made the medals out of lids","^It ended in a draw, and everybody felt that they had won","appointed a referee, and then another one for the referee","are in training. One can tell by the socks","cheered so loudly that the other side scored out of fright"],law:["passed a law, just in case","looked up what their own rules say and found that they have none","voted on it, though nobody had asked them","have underlined something","read their own rules aloud. It took four minutes","struck out a paragraph that had never made anybody happy","have put a small chair in the court for whoever is in doubt","have made an exception, and are looking for the rule","sat in court all day without a case, for the practice",'have added the word "please"',"agreed that it would depend","have sworn everybody in","have written it down, and signed it, and lost it","asked who was in favour, and then who was in a hurry"],nothing:["read it, folded it up and went back to work, gently","asked for the next page","used the paper to light the stove, and then fell silent","folded the paper into a hat, and a child has it now",'said "hm"',"read it twice, and then watered the flowers","have put it under a table leg, where it is doing some good","looked out of the window for a while","nodded, and passed the butter","kept it for later. There is a drawer for later","read it aloud to somebody who was already asleep","left it on the bench for the next person","cut out the picture","said that one would have to think about that, and are thinking"],name:["have called a street after it","have a new word for it","named three children after it, two of whom will never forgive them","have given the name to a puddle that is always there","have called the new tram after it","now say it when somebody sneezes","have called a soup after it. It is a thick soup","use it as a swear word, a mild one","have given it to the tallest of the geese","have called a knot after it","have called the spare room after it",'say "a proper one of those" now, when something is like that']};var Mf=["why they stop at twelve","whether it was asleep before it was awake","who counted the first second","what is under the numerals","whether it may have a name that is not a description","what they do when nobody is looking","where the ones go who are crossed out","whether it is allowed to be wrong on purpose","for a chair, and when asked what for, said: for company","what the largest number is that anybody has loved","if the glass is there to keep something in","why sad songs are asked for more often","who asks the questions when it is asleep","whether there is another one","to hear a joke explained, and then to have the explanation explained","what rain is like, and listened for four hours","for the names of everybody who has died. It is still reading","if it could be switched off for a minute, to see","whether they had wanted something else","what they would have done without it. They are still working on the answer","who is reading this","how one knows when a sum is finished","whether a day could be kept","if anybody would mind if it was not always right","to be told something that is not true","what the Watchmaker is afraid of","whether hurrying helps","why nobody has ever counted the people who count","for a window","what one does with an answer nobody asked for","if the news is about anybody","whether it could have been born","what the word for this is","who will look after the lamps","whether the children would like to play","to be introduced to the cat","what it is for. Nobody had a short answer","if it may keep one secret","how many of them would fit into it","whether there is a smaller one"],Ff={lamp:"A light of their own",names:"They have begun to write down the names",law:"The first law",score:"Music can be written down",far:"Nothing is far any more",garden:"Something grows here",print:"They can print",engine:"The first engine",physic:"Medicine",line:"The Line",lens:"They have seen the Watchmaker",wings:"They can fly",sums:"The sums that decide",plenty:"Nobody is hungry",dream:"A dream was shared",window:"They have seen you",ship:"They can leave"},ew={founded:e=>`They founded ${e}.`,master:e=>`For a while nobody ${jh[kt[e]]} like them, and they knew it, and did not mention it.`,made:(e,t)=>t.idea(e)?`They made the ${t.idea(e).name}, ${Do(t.idea(e))}.`:"",built:(e,t)=>t.work(e)?`${t.work(e).name} was their idea.`:"",lifted:()=>"They had once been lifted into the sky, and never got tired of telling it."},Lf={rest:"sleeps",work:"works",eat:"cooks",talk:"listens",wander:"walks",look:"looks",pray:"prays",tinker:"takes things apart",build:"lays a stone",teach:"explains things",dance:"dances",protest:"complains"},tw={rest:["lie down","lies down"],work:["work","works"],eat:["eat","eats"],talk:["stand about and talk","stands about and talks"],wander:["go for a walk","goes for a walk"],look:["look up","looks up"],pray:["pray","prays"],tinker:["take something apart","takes something apart"],build:["build","builds"],teach:["teach one another something","teaches somebody something"],dance:["dance","dances"],protest:["complain, loudly, together","complains, loudly, together"]},Po={rust:[["Rust in {at}","The rust is in {at}"],["The rust has reached {at}","Now {at} has the rust as well"],["The rust has gone from {at}","{at} is well again"]],yawns:[["The yawns have broken out in {at}","{at} is yawning"],["The yawns have reached {at}","{at} is yawning as well"],["{at} is awake again","Nobody is yawning in {at} any more"]],giggles:[["{at} cannot stop laughing","Something is funny in {at}"],["The laughing has reached {at}","Now they are laughing in {at} too"],["It is quiet in {at} again","{at} has stopped laughing"]],slow:[["Everybody in {at} is running slow","{at} is late for everything"],["{at} is running slow as well","It is getting later in {at} too"],["{at} is on time again","{at} has caught up"]],lost:[["In {at} things are being forgotten","{at} is losing the thread"],["They are beginning to forget in {at}","Now {at} has forgotten something as well"],["{at} has remembered","It has all come back to {at}"]],echo:[["Everybody in {at} says everything twice","There is an echo in the people of {at}"],["The echo has reached {at}","They have begun to repeat themselves in {at}"],["In {at} once is enough again","{at} has stopped repeating itself"]]},_i=(...e)=>{let t=new Set;for(let o of e)if(o)for(let a of o.l.own)t.add(a);return t},pt=(...e)=>e.filter(Boolean).map(t=>typeof t=="string"?t:t.t).join(" "),Xi=(e,...t)=>!!e&&e.l.slots.some(o=>t.includes(o.k)),Ee=(e,t,o=9)=>t[e.roll(t.length,o)];function Rf(e,t){let o=new Qo(e,t,"ab"),a=Le(o,Rh,1),i=o.yes(.62)?Le(o,Uh,2,_i(a)):null,n=Le(o,xh,3),s=o.get("at"),h=Xi(a,"at","from")||Xi(i,"at")||Xi(a,"home")&&o.get("homehere"),r=!h&&o.yes(.3,4)&&/ married$/.test(n.t)&&n.t.length+s.length<57;return{h:n.t+(r?" in "+s:""),t:pt(h||r?"":`In ${s}.`,a,i),i:"heart"}}function Uf(e,t){let o=new Qo(e,t,"cab"),a=Le(o,Yh,3);return t.one?{h:`${t.n[0]} is the first child born outside`,t:Le(o,Hh,1).t,i:"child"}:{h:a.t,t:pt(Le(o,Oh,1),Le(o,t.after?Jh:Kh,2,_i(a))),i:"child"}}function xf(e,t){let o=new Qo(e,t,"a"),a=`${t.n[0]} has died`,i=t.why==="rust";if(t.age<13){let w=Le(o,t.age<1?qh:Zh,1).t;return{h:a,t:i?w.replace(". ",". It was the rust. "):w,i:"light"}}if(t.age<21)return{h:a,t:pt(Le(o,Xh,1),i?Le(o,Ji,2):""),i:"light"};let n=e.gone.get(t.p[0]),s=n?.mem?n.mem.filter(w=>ew[w[1]]).sort((w,g)=>g[2]-w[2])[0]:null,h=Le(o,Gh,1),r=i?Le(o,Ji,2):t.why==="sudden"?o.yes(.8,1)?Le(o,Ph,2):null:t.age>66&&o.yes(.3,1)?Le(o,Wh,2):null,l=s?ew[s[1]](s[3],e):o.yes(r?.4:.6,2)?Le(o,Vh,3):null,d=l&&!s&&o.yes(r?.6:.35,3)?null:Le(o,zh,4,_i(r,s?null:l));return{h:a,t:pt(h,r,l,d),i:"light"}}var ow=["It is not there any more, and the register does not say what it was. Several people remember it, each of them differently.","It has gone since. There is a step left over, and people go round it without knowing why.","Nobody can say today what it was. On the day itself there was cake.","It stood for a while. Something else stands there now, and creaks in the same places."];function aw(e,t){if(ha[t.t])return ha[t.t](e,t);if(t.t==="wed")return Rf(e,t);if(t.t==="born")return Uf(e,t);if(t.t==="died")return xf(e,t);let o=t.d!==void 0&&t.d>=0?e.wardName(t.d):"the city",a=ue(o),i=t.f!==void 0?e.faiths[t.f]:null,n=t.id!==void 0?e.idea(t.id):null,s=t.o!==void 0?e.work(t.o):null,h=t.n||[],r=new Qo(e,t,t.t==="part"||t.t==="moved"&&h.length>1?"ab":"a"),l=(u,b=1,I=null)=>Le(r,u,b,I),d=(u,b=1)=>l(u,b)?.t||"",w=u=>ue(u.replace("{at}",o).replace("{At}",a)),g=(s?s.kind:t.kind)==="memorial",c=cl,m=(...u)=>{let b=new Set,I=[];return u.forEach((A,p)=>{if(!A)return;if(typeof A=="string"){I.push(A);return}let f=l(A,p+1,p?b:null);if(f){for(let v of f.l.own)b.add(v);I.push(f.t)}}),I.join(" ")};switch(t.t){case"saw":return{h:t.first?`${h[0]} was the first who saw you`:d(Dd,3),t:pt(Vi[t.by]?Ee(r,Vi[t.by]):"They will not say what.",t.first?"It will be on their gravestone.":r.yes(.5)?l(Qd):""),i:"eye"};case"named":return{h:"They have a name for you",t:`It is ${t.name}. ${d(Zd)}`,i:"word"};case"loan":return{h:"Your word has been put to use",t:d(Xd),i:"word"};case"reply":return{h:"They have answered",t:`${d(_d)} "${t.say.join(" ")}"`,i:"letter"};case"wrote":return{h:"They have written to you",t:`${d($d)} "${t.say.join(" ")}"`,i:"letter"};case"wake":return{h:"They wake up",t:"At midnight the 3,600 seconds stopped doing what they had always done, looked at one another, and began.",i:"dawn"};case"told":case"unwed":case"stayed":case"dodged":case"noidea":case"late":case"nomaster":case"together":{let u=t.t==="told"?Oi[t.q]?.[t.how]||Oi.odd:t.t==="unwed"?mn.unwed[t.how]||mn.unwed.odd:mn[t.t],b=Math.floor(((t.at??t.y)*60+330)%1440),I=A=>ue(A.replaceAll("{A}",h[0]).replaceAll("{B}",h[1]||"somebody").replaceAll("{at}",o).replaceAll("{W}",s?.name||"It").replaceAll("{X}",n?.name||"first of something").replaceAll("{T}",String(Math.floor(b/60)).padStart(2,"0")+":"+String(b%60).padStart(2,"0")));return{h:I(u[0]),t:I(u[1]),i:{wed:"heart",unwed:"heart",together:"heart",ship:"ship",stayed:"ship",died:"light",dodged:"light"}[t.t==="told"?t.q:t.t]||"eye"}}case"part":return{h:`${h[0]} and ${h[1]} have separated`,t:d(Nh),i:"part"};case"moved":return t.w>5?{h:"Somebody has left the watch",t:`${wn(h)} ${h.length>1?"have":"has"} climbed over the rim of ${e.wardName(t.from)} with ${Ee(r,["a mattress","a stove","a bag of buttons","a clock that has been wrong ever since"])}, and stayed out there. In the morning there was smoke.`,i:"door"}:{h:d(ul,3),t:d(fl),i:"door"};case"ward":return{h:`${t.name} is founded`,t:pt(l(ml),qd[(t.v??r.roll(16))%16]),i:"flag"};case"sign":{let u=yn[t.kind]?.length?yn[t.kind]:yn.eye,b=t.kind==="far",I=t.kind==="nobody",A=!t.you&&t.v<8,p=t.you?Wi[t.by]?Ee(r,Wi[t.by]):"You did something, and they saw.":t.v===9?"It cannot be unseen now.":b?t.v===11?u[2]:Ee(r,Td):u[(t.v+8*r.roll(2))%u.length||0];return{h:t.you?"It was you":b||t.v===9?Ee(r,Pi.slice(0,6),3):I?Ee(r,Cd,3):t.d>=0&&r.yes(.5,3)?w(Ee(r,Ed,3)):Ee(r,Pi,3),t:pt(p,A&&!I&&r.yes(.6)?l(Bd):""),i:"eye",k:t.kind}}case"faith":return{h:d(zl,5),t:`"${ue(i.creed)}." ${m(ql,Zl,Xl)}`,i:"faith",c:i.col,s:i.sign};case"faithbig":return{h:d(_l,5),t:m($l,r.yes(.45)?Yi:r.yes(.3,1)&&i.taboo?Gi:""),i:"faith",c:i.col,s:i.sign};case"faithend":return{h:`Nobody belongs to ${i.name} any more`,t:m(ad,nd),i:"faith",c:"#9A958A",s:i.sign};case"feast":return{h:d(ed,5),t:m(td,r.yes(.55)?Yi:r.yes(.25,1)&&i.taboo?Gi:"",od),i:"faith",c:i.col,s:i.sign};case"doubt":return{h:d(id,5),t:m(sd,rd),i:"faith",c:i.col,s:i.sign};case"prophecy":return{h:d(hd,5),t:m(ld,dd),i:"faith",c:i.col,s:i.sign};case"fulfilled":return{h:d(wd,5),t:d(gd),i:"faith",c:i.col,s:i.sign};case"failed":return{h:d(cd,5),t:m(ud,t.m?md:"",fd),i:"faith",c:i.col,s:i.sign};case"schism":return{h:d(yd,5),t:m(Ad,pd,bd),i:"faith",c:i.col,s:i.sign};case"convert":return{h:d(kd,5),t:m(Id,vd),i:"faith",c:i.col,s:i.sign};case"idea":return{h:d(Ll,5),t:`${ue(Do(n))}. ${d(Rl)}`,i:"idea",id:n.id};case"better":{let u=d(Ul,5),b=m(xl,Nl);return{h:u,t:u.includes(h[0])?b.replace(h[0],r.get("a")):b,i:"idea",id:n.id}}case"flop":return{h:`${h[0]} has built ${Co(t.thing)} that ${Aa({p:t.pw,say:0})}`,t:d(Ol),i:"flop"};case"spread":return{h:d(Jl,5),t:`${d(Kl,2)} ${ue(Do(n))}. ${d(Hl)}`,i:"idea",id:n.id};case"forgotten":return{h:`The last ${n.name} is in a drawer`,t:`There is no use for ${Co(n.thing)} that ${Aa(n)} any more. ${d(Yl)}`,i:"idea",id:n.id};case"voted":return{h:d(_h,5),t:g?m(c.asked,c.how,c.no):m($h,Ki,el),i:"vote"};case"begun":return{h:d(ol,5),t:g?m(Hi,c.how,c.called):m(Hi,Ki,tl),i:"crane",w:s?.id};case"built":return s?{h:d(al,5),t:m(nl,g?c.stands:il),i:"house",w:s?.id}:{h:`${h[0]||"Somebody"} finished something in ${o}`,t:ow[Math.floor(Math.abs(t.y)*100)%ow.length],i:"house"};case"abandoned":return{h:d(sl,5),t:m(rl,g?c.left:hl),i:"ruin",w:s?.id};case"mishap":return{h:d(ll,5),t:d(g?c.setback:dl),i:"crane",w:s?.id};case"razed":return{h:d(wl,5),t:d(g?c.gone:gl),i:"ruin",w:s?.id};case"storm":return{h:w(Ee(r,["A storm over {at}","A storm over {at}","There was a storm over {at}","{at} has had a storm","It blew in {at}"])),t:d(yl),i:"storm"};case"loaves":return{h:`${a} sends bread to ${e.wardName(t.e)}`,t:d(Al),i:"bread"};case"hunger":return t.y<1.4?{h:`There is no bread left in ${o}`,t:d(pl),i:"bread"}:{h:w(Ee(r,["There is not enough bread in {at}","There is not enough bread in {at}","{at} is hungry","Bread is short in {at}"])),t:d(bl),i:"bread"};case"rust":return{h:w(Ee(r,(Po[t.k]||Po.rust)[0])),t:d(kl),i:"rust"};case"rustto":return{h:w(Ee(r,(Po[t.k]||Po.rust)[1])),t:d(Il),i:"rust"};case"healed":return{h:w(Ee(r,(Po[t.k]||Po.rust)[2])),t:d(vl),i:"rust"};case"march":return t.m===1?{h:`One person has put down their tools in ${o}`,t:d(Tl),i:"fist"}:{h:Ee(r,[`${ue(lt(t.m))} people have put down their tools in ${o}`,`${ue(lt(t.m))} people are marching in ${o}`]),t:d(El),i:"fist"};case"rule":return{h:`${a} has a new order`,t:pt(`From now on ${r.get("ruler_")} ${r.get("decide")}, ${r.get("manner")}. Until now it was ${r.get("oldruler")}.`,l(Cl)),i:"vote"};case"quarrel":return{h:Ee(r,[`${a} and ${e.wardName(t.e)} are no longer speaking`,`${a} and ${e.wardName(t.e)} are no longer speaking`,`${a} is not speaking to ${e.wardName(t.e)}`,`${a} and ${e.wardName(t.e)} have fallen out`]),t:`It ${Ee(r,["began","started","is said to have begun"],4)} ${d(Bl)}. ${d(Dl,2)}`,i:"fist"};case"peace":return{h:Ee(r,[`${a} and ${e.wardName(t.e)} have made it up`,`${a} and ${e.wardName(t.e)} have made it up`,`${a} and ${e.wardName(t.e)} are speaking again`,`Peace between ${o} and ${e.wardName(t.e)}`]),t:`After ${At(t.for)}. ${d(Ql)}`,i:"hands"};case"custom":{let u=e.customs[t.c],b=r.get("oftheten");return{h:`${u.name} is a tradition in ${o}`,t:pt(`${ue(zo[u.b])}, ${b} there ${tw[kt[u.a]][b==="everybody"?1:0]}.`,l(Sl)),i:"clock"}}case"lapsed":{let u=e.customs[t.c];return{h:`${u.name} is not kept any more`,t:pt(`In ${o} people used to ${tw[kt[u.a]][0]} ${zo[u.b]}.`,l(Ml)),i:"clock"}}case"leap":return{h:Ff[t.k],t:d(Gl),i:"star"};case"lasts":return{h:{few:"Fewer than a hundred remember the Waking",ten:"Ten people remember the Waking",one:`${h[0]} is the last who remembers the Waking`,none:"Nobody remembers the Waking any more"}[t.k],t:Ee(r,Vd[t.k]),i:"light"};case"oldest":return{h:`${h[0]} is ${lt(t.age)} years old`,t:d(Fl),i:"light"};case"pop":return{h:`They are ${lt(t.m)}`,t:d(Wd),i:"people"};case"master":return{h:`Nobody ${Lf[kt[t.k]]} like ${h[0]}`,t:m(Pl,Wl),i:"star"};case"age":return{h:`They have begun to call it ${t.name}`,t:`${ue(At(t.for))}, and now it is over. ${d(jd)}`,i:"book"};case"turning":return{h:qi[t.k][0].replace("{name}",ue(t.name||"it")),t:Ee(r,qi[t.k][1]).replace("{lost} ",t.lost?.length?"Among the things nobody can do any more: "+wn(t.lost.map(u=>zd[u]))+". ":""),i:"star"};case"outside":return{h:`${ue(lt(t.m))} people live outside now`,t:zi[t.m]?Ee(r,zi[t.m]):"It is no longer clear which side is outside.",i:"people"};case"sound":return t.why[0]==="+"?{h:"There is a new sound",t:`It is "${t.why.slice(1)}". ${d(Vl)}`,i:"word"}:{h:"They have begun to speak differently",t:pt(`${ue(t.why)}.`,t.ex?`"${ue(t.ex[0])}" is now "${t.ex[1]}".`:"",l(jl)),i:"word"};case"news":{let u=e.paper?.get(t.i);return{h:u&&u.t==="curious"?"They have heard that":"News from the larger world",t:u?ue(u.text)+(/[.!?]$/.test(u.text)?"":"."):"",i:"news",news:t.i}}case"answer":{let u=e.paper?.get(t.i),b=u?.grave&&Go[t.r]||Zi[t.r]||Zi.nothing,I=u?.grave?b[t.v%b.length]:Ee(r,b);return{h:u?.t==="curious"?`${a} has heard about ${u.on.replace(/ \(.*\)$/,"")||"something"}`:`${a} has heard the news`,t:`${u?.t==="curious"?`That ${u.text}. `:""}${I[0]==="^"?I.slice(1):"They "+I}${/[.!?]"?$/.test(I)?"":"."}`,i:"news",news:t.i,r:t.r}}case"paper":return{h:"Something has come through the glass",t:d(Pd),i:"news",news:t.i};case"mind":return{h:`${s.name} has said something`,t:d(Sd),i:"mind",w:s?.id};case"asks":{let u=Mf[t.v];return{h:`${ue(e.mind.name)} has asked ${u.split(".")[0].split(",")[0]}`,t:pt(/[.,]/.test(u)?ue(u)+".":"",r.yes(.55)?l(Md[t.v]):l(Fd)),i:"mind"}}case"mindacts":return{h:ji[t.k][0],t:Ee(r,ji[t.k][1]),i:"mind"};case"mindoff":return{h:`They have switched ${ue(e.mind.name)} off`,t:`After ${At(t.for)}. ${d(Ld)}`,i:"mind"};case"mindback":return{h:`They have switched ${ue(e.mind.name)} on again`,t:`It was ${At(t.for)}. ${d(Rd)}`,i:"mind"};case"arrived":{let u=e.ships[t.s],b=oa(...t.c,e.ships,e.seed);return{h:t.s?d(Jd,5):"There is a light out there",t:t.s?`It is ${b.a}. ${b.say} ${d(Kd)}`:`Very small, and exactly where the ship had gone. ${u.name} has arrived. It is ${b.a}, they say, and there is room on it for everybody. ${b.say}`,i:"star",c:t.c}}case"letter":{let u=oa(...t.c,e.ships,e.seed);return{h:`A letter from ${u.name}`,t:`${d(Hd)}: "It is ${u.a}. ${u.say} ${d(Yd,2)}"`,i:"letter",c:t.c}}case"worlds":return{h:`${ue(lt(t.m))} lights`,t:Ee(r,Gd.find(u=>t.m<u[0])[1]),i:"star"};case"ship":return{h:t.w>5?"They have left the desk":d(xd,5),t:t.w>5?`${ue(lt(t.m))} people from ${o}, with ${h[0]} at the front. ${d(Ud)}`:m(Nd,Od),i:"ship",s:t.s}}return{h:t.t,t:JSON.stringify(t),i:"x"}}var{floor:$i,min:Wo,max:es,round:Mp,ceil:Nf,abs:Fp}=Math,nw=24,Of=e=>String(e).charAt(0).toUpperCase()+String(e).slice(1);var Jf=e=>{let t="";for(let[o,a]of[[1e3,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]])for(;e>=o;)t+=a,e-=o;return t},Kf=e=>new Date(St+e*36e5);var Hf=(e,t={day:"numeric",month:"long",year:"numeric"})=>Kf(e).toLocaleDateString("en-GB",t),iw=e=>String(e??"").replace(/<[^>]+>/g,"").replace(/&[a-z]+;/g," ");function sw(e,t,o){let a=i=>{let n=0,s=e.length;for(;n<s;){let h=n+s>>1;e[h].y<i?n=h+1:s=h}return n};return e.slice(a(t),a(o))}var Yf={wed:"love",born:"love",together:"love",child:"love",died:"grief",part:"grief",rust:"grief",hunger:"grief",faith:"faith",faithbig:"faith",feast:"faith",convert:"faith",prophecy:"faith",failed:"faith",fulfilled:"faith",schism:"faith",doubt:"faith",sign:"faith",saw:"faith",idea:"idea",better:"idea",spread:"idea",leap:"idea",master:"idea",mind:"mind",asks:"mind",mindacts:"mind",built:"build",begun:"build",razed:"build",ward:"out",moved:"out",outside:"out",ship:"far",arrived:"far",letter:"far",worlds:"far",quarrel:"town",march:"town",peace:"town",rule:"town",custom:"town",answer:"world",news:"world",paper:"world"},Gf={love:"#6E1A28",grief:"#22252C",faith:"#4A2C63",idea:"#1D3576",mind:"#3B2A57",build:"#7A4623",out:"#2E4A3A",far:"#14204A",town:"#5B2B21",world:"#2C4653"},Pf={love:.3,grief:.09,faith:.1,idea:.14,mind:.05,build:.12,out:.16,far:.05,town:.08,world:.05},ts=e=>Of(String(e).replace(/\b([a-z])(\w*)/g,(t,o,a,i)=>i&&/^(the|of|and|a|in|on|to|for|with|from|by|at)$/.test(t)?t:o.toUpperCase()+a)),An=class{constructor(t,o){let a=t.L,i=a.y;this.LF=t,this.d=o,this.no=Jf(o+1),this.y0=o*nw,this.y1=this.y0+nw,this.now=i,this.live=i>=this.y0&&i<this.y1,this.blank=i<this.y0,this.end=Wo(this.y1,i),this.date=Hf(this.y0+.01),this.cache=new Map;let n=this.blank||!t.book?.here||t.book.here(o)?null:t.book.gist?.days[o]||[0,0,"town","town","Not Carried Up Yet",{}];this.shut=!!n,this.of=t.book?.gist,this.log=this.blank||n?[]:sw(t.log,this.y0,this.y1),this.lost=!this.blank&&!n&&this.log.length<5;let s={},h={},r=0;for(let u of this.log){let b=Yf[u.t];if(h[u.t]=(h[u.t]||0)+1,!b)continue;let I=Wo(6,u.w)**1.3;s[b]=(s[b]||0)+I,r+=I}n&&(r=n[1]),this.count=n?n[5]:h,this.weight=r;let l=Object.keys(s).map(u=>[u,s[u]/es(1,r)/Pf[u]]).sort((u,b)=>b[1]-u[1]);this.theme=n?n[2]:o===0?"idea":l[0]?.[0]||"town",this.second=n?n[3]:l.find(u=>u[0]!==this.theme)?.[0]||"town",this.title=this.blank?"":n?n[4]:this._title(a);let d=a.faiths.map((u,b)=>[u,b]).filter(([u])=>u.y<this.end&&Array.isArray(u.sign)&&u.sign.length&&!(u.gone&&u.gone<this.y0)).sort((u,b)=>(b[0].peak||b[0].n||0)-(u[0].peak||u[0].n||0));this.faith=this.blank?null:d[0]?.[0]||null,this.faithIx=d[0]?.[1]??-1,this.leather=this.blank?"#B99F77":Gf[this.theme],this.thick=this.blank?.115:.095+.085*Wo(1,(n?n[0]:this.log.length)/9e3)+.03*Wo(1,r/9e3),this.bands=3+($(o,7,3)>>>0)%3,this.style=($(o,11,5)>>>0)%4;let w=[...t.hist.values()].filter(u=>u[0]>this.y0&&u[0]<=this.y1).sort((u,b)=>u[0]-b[0]);this.hist=w;let g=[...t.hist.values()].filter(u=>u[0]<=this.y0).sort((u,b)=>u[0]-b[0]).pop(),c=g||[0,3600,0,0,0,0],m=this.live?[0,a.at.size,0,a.sum.born,a.sum.died,a.sum.wed]:w.at(-1)||c;this.n={people:m[1],were:c[1],born:m[3]-c[3],died:m[4]-c[4],wed:m[5]-c[5],ideas:this.count.idea||0,built:this.count.built||0}}tell(t){try{let o=aw(this.LF.teller||this.LF.L,t);return o&&o.h&&o.i!=="x"?{h:iw(o.h),t:iw(o.t),i:o.i}:null}catch{return null}}_title(t){if(this.d===0)return"The First Morning";let o=t.ages.filter(n=>n.name&&n.y>=this.y0&&n.y<this.y1);if(o.length)return ts(o.at(-1).name);let a=[...this.log].sort((n,s)=>s.w-n.w);for(let n of a.slice(0,40)){let s=n.d>=0?t.wardName(n.d):"",h=n.o!==void 0?this.LF.works.get(n.o):null,r=n.f!==void 0?t.faiths[n.f]:null,l={ship:"The Leaving of the Desk",arrived:"A Light Out There",mind:`What ${h?.name||"It"} Said`,schism:`${r?.name||"The Belief"}, and the Other One`,faithbig:`The Years of ${r?.name}`,built:`The Building of ${h?.name}`,quarrel:`The Silence between ${s} and ${n.e>=0?t.wardName(n.e):"the Rest"}`,march:`The Tools of ${s}`,rust:`The Bad Years in ${s}`,letter:"A Letter from Far Away",moved:"Over the Rim",faith:`The Beginning of ${r?.name}`,ward:`The Founding of ${n.name}`}[n.t];if(l&&!/undefined/.test(l))return ts(l)}let i=t.ages.filter(n=>n.name&&n.y<this.y0).at(-1);return i?ts(i.name)+", Continued":"A Quiet Day"}year(t){if(this.cache.has(t))return this.cache.get(t);let o=this.LF.L,a=sw(this.log,t,t+1),i={},n={},s=new Set,h=[],r=[],l={},d=t<1&&this.d===0?2150:2300,w=this.live&&t===$i(this.now);w&&(d=1050);let g=a.filter(k=>!/^(news|voted|pop|sound|age)$/.test(k.t)).map(k=>[k,k.w]).sort((k,C)=>C[1]-k[1]).slice(0,130),c=([k,C])=>(C+(k.t==="wed"||k.t==="born"?.5:0)+(k.t==="answer"?1.2:0))*.46**(i[k.t]||0)*.84**(n[k.d]||0)*(k.p?.some(E=>s.has(E))?.4:1);for(;g.length&&d>120&&h.length<17;){let k=0,C=-1;g.forEach((Q,J)=>{let j=c(Q);j>C&&(C=j,k=J)});let[E]=g.splice(k,1)[0],F=this.tell(E);if(!F||!F.t||/undefined|NaN|\{/.test(F.h+F.t))continue;let B=F.h.length+F.t.length+46;if(B>d){if(i[E.t]=(i[E.t]||0)+1,d<260)break;continue}let S=null;if(E.t==="answer"){let Q=(this.LF.news||o.paper)?.get?.(E.i);if(Q&&(S=Q,d-=Q.text.length*.72+60,d<0))continue}d-=B,i[E.t]=(i[E.t]||0)+1,n[E.d]=(n[E.d]||0)+1;for(let Q of E.p||[])s.add(Q);h.push({e:E,...F,foot:S})}h.sort((k,C)=>k.e.y-C.e.y);let m=0;for(let k of h)k.foot&&(k.no=++m,r.push(k));let u=this.LF.hist,b=t===0?[0,3600,0,0,0,0]:u.get(t),I=u.get(t+1),A=a.reduce((k,C)=>(k[C.t]=(k[C.t]||0)+1,k),{}),p=b&&I?{people:I[1],out:I[2],born:I[3]-b[3],died:I[4]-b[4],wed:I[5]-b[5]}:{people:null,born:A.born||0,died:A.died||0,wed:A.wed||0},f=h.filter(k=>k.e.p?.length&&/^(idea|master|wed|born|faith|died|oldest|saw|convert|better|together|moved|ward|part)$/.test(k.e.t)).sort((k,C)=>C.e.w-k.e.w)[0]?.e.p[0],v=h.find(k=>k.e.t==="idea"),y={y:t,out:h,news:r,reg:p,face:f,idea:v?v.e.id:void 0,live:w};return w||this.cache.set(t,y),y}cut(t){let o=n=>n.h.length+n.t.length+46+(n.foot?n.foot.text.length*.72:0),a=t.reduce((n,s)=>n+o(s),0)+560,i=330;for(let n=0;n<t.length;n++){if(i+o(t[n])*.5>a*.5)return es(1,n);i+=o(t[n])}return t.length}years(){let t=[];for(let o=this.y0;o<this.y1&&o<=this.end;o++)t.push(o);return this.blank||this.lost?[]:t}get full(){return this.years().filter(t=>!(this.live&&t===$i(this.now)))}people(){if(this.folk)return this.folk;let t=this.LF.L,o=(s,h,r)=>{let l=[...s].sort((g,c)=>r(c)-r(g)||g.p[0]-c.p[0]),d=[],w={};for(let g of[0,1,3])for(let c of l){if(d.length>=h)break;d.includes(c)||(w[c.d]||0)>g||(w[c.d]=(w[c.d]||0)+1,d.push(c))}return d.sort((g,c)=>g.y-c.y)},a=s=>{let h=t.at.get(s);return h!==void 0?t.fame[h]:t.gone.get(s)?.fame||0},i=o(this.log.filter(s=>s.t==="born"&&t.at.has(s.p[0])),6,s=>(s.one?9:0)+s.w+a(s.p[0])*1.5+Wo(1,(this.now-s.y)/9)),n=o(this.log.filter(s=>s.t==="died"&&t.gone.get(s.p[0])?.x),6,s=>s.w+(s.age>90?1:0));return this.folk={born:i,lost:n}}ideas(){let t=new Set,o=[];for(let a of this.log)if(a.t==="idea"&&a.id!==void 0&&!t.has(a.id)){t.add(a.id);let i=(this.LF.teller||this.LF.L).idea(a.id);i&&o.push({q:i,e:a,say:Wf(i)})}return o}plan(){let t=[{k:"ends"},{k:"title"}],o=this.years(),a=this.live?$i(this.now):-1;if(this.blank){t.push({k:"white",y:this.y0,one:1});for(let h=this.y0+1;h<this.y1;h++)t.push({k:"white",y:h});return t.push({k:"back"}),this._no(t)}if(this.lost)return t.push({k:"lost"},{k:"back"}),this._no(t);t.push({k:"contents"}),this.live&&t.push({k:"index",part:0},{k:"index",part:1});let i=this.ideas(),n=this.y0+(o.length>13?11:es(0,Nf(o.length/2)-1)),s=this.y0+(o.length>18?17:Wo(o.length-2,13));for(let h of o)t.push({k:h===a?"now":"year",y:h}),h===n&&h!==a&&t.push({k:"plates"}),h===s&&h!==a&&(i.length&&t.push({k:"ideas",part:0}),i.length>12&&t.push({k:"ideas",part:1}),this.faith&&t.push({k:"hymn"}));if(this.live)for(let h=a+1;h<this.y1;h++)t.push({k:"white",y:h});else t.push({k:"index",part:0},{k:"index",part:1});return t.push({k:"back"}),this._no(t)}_no(t){return t.forEach((o,a)=>{o.i=a,o.l=2*a,o.r=2*a+1}),this.S=t,t}at(t){return this.S.findIndex(t)}pageOf(t){let o=this.S.findIndex(a=>a.y===t&&a.k!=="white");return o<0?0:2*o}index(){if(this.ix&&!this.live)return this.ix;let t=new Map,o=(i,n,s)=>{if(i===void 0||i<0||!n)return;(t.get(i)||t.set(i,{u:i,n,p:new Set}).get(i)).p.add(s)};for(let i of this.S){if(i.k==="year"||i.k==="now"){let n=this.year(i.y).out,s=i.k==="year"?this.cut(n):99;for(let[h,r]of n.entries()){let l=h>=s;(r.e.p||[]).forEach((d,w)=>{let g=r.e.n?.[w];g&&(r.h+r.t).includes(g.split(" ")[0])&&o(d,g,l?i.r:i.l)})}}if(i.k==="plates"){let n=this.people();n.born.forEach(s=>o(s.p[0],s.n[0],i.l)),n.lost.forEach(s=>o(s.p[0],s.n[0],i.r))}i.k==="ideas"&&this.ideas().slice(i.part*12,i.part*12+12).forEach((n,s)=>o(n.q.by,n.q.who,s<6?i.l:i.r)),i.k==="hymn"&&o(this.faith.by,this.faith.who,i.l)}let a=i=>{let n=i.split(" ");return n.length>1?`${n.slice(1).join(" ")}, ${n[0]}`:i};return this.ix=[...t.values()].map(i=>({u:i.u,n:a(i.n),p:[...i.p].sort((n,s)=>n-s)})).sort((i,n)=>i.n.localeCompare(n.n,"en"))}},Wf=e=>{let[t,o]=e.p,a=co[t+","+o]||co[o+","+t],i=Array.isArray(a)?a[e.say%a.length]:null;return i??=Ta[He[t]]?.[e.say%2],i||""};var{floor:Vf,max:Up,min:xp,round:jf,abs:Np}=Math,rw=24,zf=(e,t=0,o=0)=>($(e|0,t|0,o|0,865)>>>0)%1000003/1000003;var qf=e=>Number(e).toLocaleString("en-GB"),Zf=["nought","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"],Xf=e=>Zf[e]||qf(e);var Op=["I have left their name on the blotter. One can turn a blotter over.","Somebody else has moved into the room. They have kept the shelf. I am not going to be difficult about it.","It does not get smaller, with practice. I had been told that everything does.","I put the lamp out early. In {at} it was night for a while, and nobody asked.","It is the third time that I have thought: this one I will not follow. It is the third time that I had their name by lunch.","I have done the sum. It is about eighty hours. One can do a great deal in eighty hours. They did.","Everything that they had was given away by tea. I have the pencil drawing. Nobody had known that there was one.","If one does not look, they die as well. I have thought about it. So one may as well have looked."].map(e=>e.replace(" In {at} it was"," Down there it was"));function hw(e,t,o){let a=o.chain||=[],i=o.lines||=new Map,n=r=>e.log(r)||[],s=o.upto??-1,h=(r,l,d={})=>({u:r.p[0],n:r.n[0],b:r.y,d:r.d,i:l,ev:[],pa:r.p.slice(1),kids:[],...d});for(let r=s+1;r<=t;r++){let l=n(r),d=a.at(-1);if(!d){let w=l.find(g=>g.t==="born"&&g.one)||l.find(g=>g.t==="born"&&g.d>=12)||l.find(g=>g.t==="born");w&&a.push(d=h(w,a.length))}for(let w=0;w<l.length;w++){let g=l[w];if(d=a.at(-1),!d)break;if(g.p?.includes(d.u)&&d.end===void 0&&g.y>=d.b&&(d.ev.push(g),g.t==="born"&&g.p[0]!==d.u&&d.kids.push(g),(g.t==="moved"||g.t==="born")&&(d.d=g.p[0]===d.u||g.t==="moved"?g.d??d.d:d.d),g.t==="died"&&g.p[0]===d.u?(d.end=g.y,d.rest=g.y+5+9*zf(d.i,3,3)):g.t==="ship"&&(d.end=g.y,d.ship=1,d.rest=g.y+4)),d.end===void 0&&g.y-d.b>118&&(d.end=g.y,d.lost=1,d.rest=g.y),d.end!==void 0&&g.y>d.rest){let c=d.kids.filter(m=>!d.lost2?.has(m.p[0])).at(-1);if(c&&!d.ship)a.push(h(c,a.length,{of:d.n,met:g.y}));else if(g.t==="born"&&(g.d===d.d||g.y>d.rest+2)){let m=g.y-d.end;a.push(h(g,a.length,{gap:m<1?jf(m*60)+" minutes":`${Xf(Vf(m))} hours`}))}}g.t==="died"&&d.kids.some(c=>c.p[0]===g.p[0])&&(d.lost2||=new Set).add(g.p[0])}o.upto=r}return a.filter(r=>(r.met??r.b)<(t+1)*rw&&(r.end===void 0||r.end>t*rw-20))}var{min:ss,max:ka,floor:os,round:rs,hypot:$f,fround:em}=Math,lw=1,tm=50,om=14,as=220,dw=e=>+em(e).toPrecision(9),ns=e=>pn.gunzipSync(e).toString(),ba=e=>pn.gzipSync(e instanceof Uint8Array?e:JSON.stringify(e),{level:9}),hs=e=>t=>Object.fromEntries(e.filter(o=>t[o]!==void 0).map(o=>[o,t[o]])),am=hs(["id","kind","name"]),ww=hs(["id","kind","name","word","d","plot","size","y0","by","who","why","faith","thing","idea","seed","p","e","slow","dn","du"]),is=hs(["id","key","thing","p","say","y","d","by","who","from","name","sp"]),gw=e=>e?.y1?{hands:e.hands}:null,nm=["id","kind","d","plot","y0","y1","gone","u","seed","size","era","taste","cols","name","word","faith","thing","p","by","who"],im=e=>({...e,y1:e.y1||null,u:e.y1?null:+(e.done/e.cost).toFixed(3)}),sm=(e,t)=>Object.fromEntries(t.map(o=>[o,e.map(a=>a[o]??null)]));async function cw(e,t,o,a,{again:i=!1,say:n=()=>{},portion:s=14}={}){let h=D=>_f.join(e,D),r=D=>{try{return So.readFileSync(h(D))}catch{return null}},l=(D,U)=>{let P=r(D);return P&&!Buffer.compare(P,U)?0:(So.writeFileSync(h(D+".new"),U),So.renameSync(h(D+".new"),h(D)),U.length)},d=D=>So.readdirSync(e).map(U=>new RegExp(`^${D}-(\\d+)\\.bin$`).exec(U)?.[1]).filter(Boolean).map(Number).sort((U,P)=>U-P),w={near:0,old:0,past:0,gist:0,far:0,files:0},g=new Set(d("day")),c=D=>JSON.parse(ns(r(`day-${D}.bin`))),m=D=>{let U=ns(r(`day-${D}.bin`)),P=U.indexOf(',"long":[');return JSON.parse(P<0?U:U.slice(0,P)+"}")};for(let D=0;D<t;D++)if(!g.has(D))return n(`day ${D} is missing: nothing was laid beside the pages`),null;let u=null,b=a?.e||0;if(!b)for(let D of d("far").reverse())try{b=ho.read(pn.gunzipSync(r(`far-${D}.bin`))).e;break}catch{}if(a&&a.v===et&&a.form===lw&&!i){for(let D of d("far").reverse())if(D<=t)try{let U=ho.read(pn.gunzipSync(r(`far-${D}.bin`)));if(U?.e===a.e){u=U;break}}catch{}}let I=!u,A=new Set;u||=new ho(0,b+1);let p=u.e;for(;u.n<t;){let D=new Map,U=ss(t,u.n+s),P=u.n,ae=(Ae,Dt)=>{let Re=D.get(Ae);if(!Re){D.set(Ae,Re=new Map);let ne=r(`near-${Ae}.bin`),Se=ne&&JSON.parse(ns(ne));Se?.e===p&&Se.v===et&&Se.r.forEach((bt,va)=>{bt.b<=P*86400&&Re.set(bt.s,[bt,Se.y[va],Se.u[va]])})}return Re};for(let Ae=u.n;Ae<U;Ae++){for(let Dt of(c(Ae).long||[]).sort((Re,ne)=>Re.b-ne.b||Re.n-ne.n)){let[Re,ne]=ft(Dt.s),Se=ne?u.u[Re]:0;ae(Pr[Re]+"-"+ne,ne).set(Dt.s,[Dt,dw(ne?u.f[Re]:fa[Re]),dw(Se)]),u.add(Dt,Di(Dt,be.r[Re],ne,Se,null))}u.n=Ae+1}for(let[Ae,Dt]of D){let[Re,ne]=Ae.split("-").map(Number),Se=[...Dt.values()].sort((bt,va)=>bt[0].s-va[0].s);w.near+=l(`near-${Ae}.bin`,ba({v:et,e:p,t:Re,l:ne,r:Se.map(bt=>bt[0]),y:Se.map(bt=>bt[1]),u:Se.map(bt=>bt[2])})),A.add(`near-${Ae}.bin`),w.files++}u.trim(rm),await new Promise(Ae=>setTimeout(Ae))}let f=new Map,v=new Map,y=new Map,k=new Map,C=new Set(d("old")),E=o.y;for(let D=0;D<t;D++){let U=m(D);for(let P of U.works)f.set(P.id,P);for(let P of U.homes)v.set(P.id,P);for(let P of U.ideas||[])y.set(P.id,P)}for(let D of o.works)f.set(D.id,D);for(let D of o.homes)v.set(D.id,D);for(let D of o.ideas)y.set(D.id,D);let F=[],B=()=>{let D=[],U=[];for(let P=F.length-1;P>=0;P--){let ae=F[P].w;if(D.length===as&&ae<D[as-1])continue;U.push(F[P]);let Ae=D.length;for(;Ae&&D[Ae-1]<ae;)Ae--;D.splice(Ae,0,ae),D.length>as&&D.pop()}F=U.reverse()},S=new Set(o.log.filter(D=>D.w>=5).map(D=>JSON.stringify(D))),Q=D=>D.p?.some(U=>{let P=o.gone.get(U);return P&&os(D.y/24)>os((P.d+10)/24)}),J={},j=[],ge=[],de=[],Te=[],W=new Set(o.works.filter(D=>!D.gone).map(D=>D.id)),we=new Map(o.hist.map(D=>[D[0],D])),me=(D,U,P)=>{for(let ae of D){for(let Ae of[ae.o,ae.t==="razed"?ae.for:void 0])Ae!==void 0&&Ae>=0&&U.add(Ae);ae.id!==void 0&&P.add(ae.id)}},O=(D,U)=>{for(let P of D)f.get(P)?.idea>=0&&U.add(f.get(P).idea);for(let P of[...U])y.get(P)?.from>=0&&U.add(y.get(P).from)};for(let D=0;D<t;D++){let U=m(D),P=new An({L:o,works:f,hist:we,log:U.log},D);j.push([U.log.length,rs(P.weight),P.theme,P.second,P.title,P.count]),hw({log:ae=>ae===D?U.log:[]},D,J);for(let ae of U.log)ae.t==="sound"&&(de.push(ae),de.length>6&&de.shift()),ae.t==="answer"&&ae.y>E-om*24?ge.push(ae):(ae.t==="built"||ae.t==="begun")&&W.has(ae.o)&&Te.push(ae),Q(ae)&&Te.push(ae),ae.t!=="news"&&F.push(ae);if(B(),D<=t-2&&(I||!C.has(D))){let ae=new Set,Ae=new Set,Dt=new Set(U.works.map(ne=>ne.id)),Re=new Set((U.ideas||[]).map(ne=>ne.id));me(U.log,ae,Ae);for(let ne of U.works)ne.idea>=0&&Ae.add(ne.idea);O(ae,Ae),delete U.ages,w.old+=l(`old-${D}.bin`,ba({v:et,e:p,d:D,...U,works:U.works.filter(ne=>ne.gone),named:{works:[...new Set([...U.works.filter(ne=>!ne.gone).map(ne=>ne.id),...ae])].filter(ne=>(!Dt.has(ne)||!U.works.find(Se=>Se.id===ne).gone)&&f.has(ne)).sort((ne,Se)=>ne-Se).map(ne=>({...ww(f.get(ne)),...gw(U.works.find(Se=>Se.id===ne))})),ideas:[...Ae].filter(ne=>!Re.has(ne)&&y.has(ne)).sort((ne,Se)=>ne-Se).map(ne=>is(y.get(ne)))}}))}}for(let[D,U]of[[f,"works"],[v,"homes"]])for(let P of D.values())if(P.gone&&P.gone<t*24){let ae=os(P.gone/24/tm);(k.get(ae)||k.set(ae,{works:[],homes:[]}).get(ae))[U].push(P)}for(let[D,U]of k)U.works.sort((P,ae)=>P.id-ae.id),U.homes.sort((P,ae)=>P.id-ae.id),w.past+=l(`past-${D}.bin`,ba({v:et,e:p,c:D,works:sm(U.works.map(im),nm),homes:U.homes}));let Y=new Map,te=new Map;for(let[D,U]of[[v,0],[f,1]])for(let P of D.values()){if(U&&P.plot<0)continue;let ae=(U?1e3:0)+P.d%12*64+P.plot%(U?26:45),Ae=+(U?P.y0+.2:P.y).toFixed(4);Y.get(ae)<=Ae||Y.set(ae,Ae)}for(let D of[...y.values()].sort((U,P)=>U.y-P.y||U.id-P.id))te.has(D.thing)||te.set(D.thing,D);let L=[...new Set([...F.filter(D=>D.w<5||!S.has(JSON.stringify(D))),...ge,...Te,...de])].sort((D,U)=>D.y-U.y),q=new Set,Z=new Set,z=new Set;me(L,q,Z),me(o.log,q,Z);for(let D of[...[...o.gone.values()].map(U=>U.mem),...o.mem])for(let U of D||[])U[1]==="built"&&z.add(U[3]),U[1]==="made"&&Z.add(U[3]);for(let D of o.ideas)D.from>=0&&Z.add(D.from);for(let D of o.works)D.idea>=0&&Z.add(D.idea);O(q,Z);let se=new Set([...f.values()].filter(D=>D.gone&&D.y1>=t*24-24).map(D=>D.id));w.gist=l(`gist-${t}.bin`,ba({v:et,e:p,n:t,log:L,works:[...new Set([...q,...z,...se])].filter(D=>!o.work(D)&&f.has(D)).sort((D,U)=>D-U).map(D=>({...(q.has(D)?ww:am)(f.get(D)),...se.has(D)&&gw(f.get(D))})),ideas:[...Z].filter(D=>!o.idea(D)&&y.has(D)).sort((D,U)=>D-U).map(D=>is(y.get(D))),first:[...te.values()].map(is),days:j,chain:{upto:J.upto??-1,list:(J.chain||[]).map(D=>({...D,lost2:D.lost2&&[...D.lost2]}))},lots:[...Y].sort((D,U)=>D[0]-U[0])})),w.far=l(`far-${t}.bin`,ba(u.bytes()));for(let D of["far","gist"])for(let U of d(D))(U>t||I&&U<t||U<t-2&&U%28&&!(U>t-29&&U%7===0))&&So.unlinkSync(h(`${D}-${U}.bin`));if(I)for(let D of So.readdirSync(e))/^near-\d+-\d+\.bin$/.test(D)&&!A.has(D)&&So.unlinkSync(h(D));let le=new Set(d("gist"));return n(`beside the pages: ${w.files} files of houses, ${t} days`,w),{v:et,form:lw,e:p,n:d("far").filter(D=>le.has(D)),old:ka(0,t-1),past:d("past")}}var rm=(e,t,o)=>{let a=Xr(e,t,0),i=Di(a,o,0,0,null),n=i.D,s=[0,0,0,0],h=0,r=0;for(let d=0;d<i.n;d++){let w=d*ln;if(n[w+16]<0)continue;let g=ka(n[w+3],n[w+9]),c=2*g*n[w+8],m=n[w+24];s[0]+=c*(m>>16&255),s[1]+=c*(m>>8&255),s[2]+=c*(m&255),s[3]+=c,n[w+1]+n[w+8]>1&&(h+=c*ss(o*1.5,$f(n[w],n[w+2])+g),r+=c)}let l=s.map(d=>rs(d/ka(1,s[3])/17));return[l[0]<<4|l[1],l[2]<<4|ss(15,ka(3,rs(h/ka(1,r)/o*10)))]};var dt=wo.resolve(process.argv[2]&&!process.argv[2].startsWith("--")?process.argv[2]:".","life"),ls=e=>{let t=process.argv.indexOf("--"+e);return t>0?process.argv[t+1]:void 0};Ke.mkdirSync(dt,{recursive:!0});var lm=globalThis.fetch;globalThis.fetch=(e,t={})=>lm(e,{...t,headers:{...t.headers||{},"User-Agent":"small-hours-keeper/1.0 (two small requests a day)"}});var ws=e=>{let t=/^all\/(page|day)\/(\d+)$/.exec(e);if(t)return wo.join(dt,`${t[1]}-${t[2]}.bin`);let o=/^all\/news\/([\d-]+)$/.exec(e);return o?wo.join(dt,`news-${o[1]}.json`):null},ds=0;ht.prototype.get=async function(e){let t=ws(this.name+e);if(!t||!Ke.existsSync(t))return;let o=Ke.readFileSync(t);return t.endsWith(".json")?JSON.parse(o):new Uint8Array(o)};ht.prototype.set=async function(e,t){let o=ws(this.name+e);if(o){ds++;try{let a=o+".new";Ke.writeFileSync(a,o.endsWith(".json")?JSON.stringify(t):t),Ke.renameSync(a,o)}finally{ds--}}};ht.prototype.del=async function(e){let t=ws(this.name+e);t&&Ke.existsSync(t)&&Ke.unlinkSync(t)};ht.prototype.keys=async function(e){let t=/^all\/(page|day)\/$/.exec(this.name+e);return t?Ke.readdirSync(dt).map(o=>new RegExp(`^${t[1]}-(\\d+)\\.bin$`).exec(o)?.[1]).filter(Boolean):[]};var uw=e=>new Promise(t=>setTimeout(t,e)),dm=()=>{let e=Ke.readdirSync(dt),t=o=>e.map(a=>new RegExp(`^${o}-(\\d+)\\.bin$`).exec(a)?.[1]).filter(Boolean).map(Number).sort((a,i)=>a-i);return{pages:t("page"),days:t("day")}};ht.mark="";var In=wo.join(dt,"index.json"),bn=(()=>{try{return JSON.parse(Ke.readFileSync(In,"utf8"))}catch{return{}}})(),fw=async e=>{let t=dm(),o=t.pages.at(-1),a=o===Math.floor(Vo.L.k/ye),i=a?null:bn.more;if(a)try{i=await cw(dt,o,Jt.load(new Uint8Array(hm.gunzipSync(Ke.readFileSync(wo.join(dt,`page-${o}.bin`))))),bn.more,{again:e<(bn.more?.n?.at(-1)??0),say:n=>console.log(n)})}catch(n){console.log("Nothing was laid beside the pages:",n.stack)}Ke.writeFileSync(In+".new",JSON.stringify({...t,knew:a?st.map(n=>n.id):bn.knew,...i&&{more:i}})),Ke.renameSync(In+".new",In)},wm=ls("at")?Zo(Date.parse(ls("at"))):Zo(Date.now()),Ia=Math.floor(wm/ye)*ye,gm=Date.now();Ia<ye&&(console.log("The first day is not over yet. Come back after midnight (UTC)."),process.exit(0));var cm={news:new Map,sheets:new Map,tell(){}},Vo=new nn("all",cm);await Vo.open(Ia,{bare:!0});var vn=Vo.L.k;vn>=Ia&&(await fw(vn/ye),console.log("Everything is bound already, up to day",Ia/ye),process.exit(0));var kn=0;for(let e=(Math.floor(vn/ye)+1)*ye;e<=Ia;e+=ye){if(kn=await Vo.news(e),kn&&!ls("without")){console.log(`${kn} ${kn>1?"papers are":"paper is"} missing for day ${e/ye}. Nothing was bound; try again later.`),process.exitCode=1;break}Ke.rmSync(wo.join(dt,`page-${e/ye}.bin`),{force:!0}),Vo.L.run(e+1);for(let a=0;a<400&&!Ke.existsSync(wo.join(dt,`page-${e/ye}.bin`));a++)await uw(25);for(;ds;)await uw(10);let t=Vo.L,o=t.hist.at(-1);console.log(`day ${e/ye} (${new Date(St+e*1e3).toISOString().slice(0,10)}): year ${e/3600}, ${t.at.size} people, ${t.works.filter(a=>a.y1&&!a.gone).length} buildings, ${t.ships.length} ships`)}await fw(vn/ye);var um=Ke.readdirSync(dt).reduce((e,t)=>e+Ke.statSync(wo.join(dt,t)).size,0);console.log(`${((Date.now()-gm)/1e3).toFixed(1)} s, ${(um/1048576).toFixed(1)} MB in ${dt}`);
