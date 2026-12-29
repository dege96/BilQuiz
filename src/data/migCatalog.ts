export interface MigCategory {
  id: string;
  name: string;
  group: string;
  spokenName: string;
}

export interface MigQuestion {
  id: number;
  categoryId: string;
  question: string;
  answer: string;
}

export const MIG_CATEGORIES: MigCategory[] = [
  { id: "nu-da", name: "Nu & Då", group: "Standard", spokenName: "Nu och Då" },
  { id: "noje-kultur", name: "Nöje & Kultur", group: "Standard", spokenName: "Nöje och Kultur" },
  { id: "nar-fjarran", name: "När & Fjärran", group: "Standard", spokenName: "När och Fjärran" },
  { id: "sport-blandat", name: "Sport & Blandat", group: "Standard", spokenName: "Sport och Blandat" },
  { id: "natur-teknik", name: "Natur & Teknik", group: "Standard", spokenName: "Natur och Teknik" },
  { id: "mat-dryck", name: "Mat & Dryck", group: "Vardag & Livsstil", spokenName: "Mat och Dryck" },
  { id: "hem-prylar", name: "Hem & Prylar", group: "Vardag & Livsstil", spokenName: "Hem och Prylar" },
  { id: "kropp-halsa", name: "Kropp & Hälsa", group: "Vardag & Livsstil", spokenName: "Kropp och Hälsa" },
  { id: "mode-design", name: "Mode & Design", group: "Vardag & Livsstil", spokenName: "Mode och Design" },
  { id: "sprak-uttryck", name: "Språk & Uttryck", group: "Vardag & Livsstil", spokenName: "Språk och Uttryck" },
  { id: "film-serier", name: "Film & Serier", group: "Popkultur & Nostalgi", spokenName: "Film och Serier" },
  { id: "musik-hits", name: "Musik & Hits", group: "Popkultur & Nostalgi", spokenName: "Musik och Hits" },
  { id: "spel-internet", name: "Spel & Internet", group: "Popkultur & Nostalgi", spokenName: "Spel och Internet" },
  { id: "attonio-nittio", name: "80- & 90-tal", group: "Popkultur & Nostalgi", spokenName: "åttiotal och nittiotal" },
  { id: "kandis", name: "Kändisar & Skvaller", group: "Popkultur & Nostalgi", spokenName: "Kändisar och skvaller" },
  { id: "lander-flaggor", name: "Länder & Flaggor", group: "Världen & Samhället", spokenName: "Länder och flaggor" },
  { id: "traditioner", name: "Traditioner & Högtider", group: "Världen & Samhället", spokenName: "Traditioner och högtider" },
  { id: "ekonomi", name: "Ekonomi & Företag", group: "Världen & Samhället", spokenName: "Ekonomi och företag" },
  { id: "politik-historia", name: "Politik & Historia", group: "Världen & Samhället", spokenName: "Politik och historia" },
  { id: "sverige", name: "Sverige Special", group: "Världen & Samhället", spokenName: "Sverige special" },
  { id: "ord", name: "Vad betyder ordet?", group: "Snabbt & Klurigt", spokenName: "Vad betyder ordet" },
  { id: "vem-ar-jag", name: "Vem är jag?", group: "Snabbt & Klurigt", spokenName: "Vem är jag" },
  { id: "siffror", name: "Siffror & Rekord", group: "Snabbt & Klurigt", spokenName: "Siffror och rekord" },
  { id: "udda", name: "Udda lagar & fakta", group: "Snabbt & Klurigt", spokenName: "Udda lagar och fakta" },
  { id: "rymden", name: "Rymden & Universum", group: "Vetenskap & Mysterier", spokenName: "Rymden och universum" },
  { id: "djur-rekord", name: "Djur & Rekord", group: "Vetenskap & Mysterier", spokenName: "Djur och rekord" },
  { id: "mysterier", name: "Mysterier & Gåtor", group: "Vetenskap & Mysterier", spokenName: "Mysterier och gåtor" },
  { id: "psykologi", name: "Psykologi & Hjärnan", group: "Vetenskap & Mysterier", spokenName: "Psykologi och hjärnan" },
  { id: "teknik-framtid", name: "Teknik & Framtid", group: "Vetenskap & Mysterier", spokenName: "Teknik och framtid" },
];

export const STANDARD_CATEGORY_IDS = ["nu-da", "noje-kultur", "nar-fjarran", "sport-blandat", "natur-teknik"];

function q(id: number, categoryId: string, question: string, answer: string): MigQuestion {
  return { id, categoryId, question, answer };
}

export const MIG_QUESTIONS: MigQuestion[] = [
  q(1, "djur-rekord", "Vilket djur har flest hjärtan?", "Bläckfisk"),
  q(2, "rymden", "Vilken planet har flest månar?", "Saturnus"),
  q(3, "djur-rekord", "Vilket djur kan ändra kön under sitt liv?", "Clownfisk"),
  q(4, "nar-fjarran", "Vilken stad brukar räknas som världens högst belägna huvudstad?", "La Paz"),
  q(5, "natur-teknik", "Vilket metalliskt grundämne används mest i elektronik?", "Koppar"),
  q(6, "djur-rekord", "Vilken fågel kan flyga längst utan rast?", "Albatross"),
  q(7, "djur-rekord", "Vilket djur har det kraftigaste bettet?", "Krokodil"),
  q(8, "nar-fjarran", "Vilken är världens största regnskog efter yta?", "Amazonas"),
  q(9, "djur-rekord", "Vilken är världens minsta fågel?", "Kolibri"),
  q(11, "natur-teknik", "Vilket djur kan gå i dvala och sova länge?", "Snigel"),
  q(12, "lander-flaggor", "Vilket land har flest officiella språk?", "Sydafrika"),
  q(13, "nar-fjarran", "Vilken är världens största ö?", "Grönland"),
  q(14, "sverige", "Vilket land brukar anges ha flest öar?", "Sverige"),
  q(15, "nar-fjarran", "Vilken är världens största ögrupp?", "Indonesien"),
  q(16, "nu-da", "Vilket år började andra världskriget?", "1939"),
  q(18, "natur-teknik", "Vilken sorts ödla kan springa på vatten?", "Basilisködla"),
  q(20, "noje-kultur", "Vilken är den mest sålda boken genom tiderna?", "Bibeln"),
  q(21, "nar-fjarran", "Vilken huvudstad nämns ofta för extremt hög befolkningstäthet?", "Manila"),
  q(22, "natur-teknik", "Vilket ämne används i starka magneter och har namn efter en svensk gruva?", "Neodym"),
  q(23, "siffror", "Vilken amerikansk stad räknas som världens största till ytan?", "Sitka i Alaska"),
  q(25, "djur-rekord", "Vilket är världens snabbaste landlevande djur?", "Gepard"),
  q(27, "nar-fjarran", "Vilken ö har flest invånare?", "Java"),
  q(29, "nar-fjarran", "Vilket land har flest vulkaner?", "Indonesien"),
  q(30, "natur-teknik", "Vilket djur är känt för att använda verktyg i naturen?", "Schimpans"),
  q(31, "nar-fjarran", "Vilken är världens största insjö till ytan?", "Kaspiska havet"),
  q(32, "djur-rekord", "Vilket däggdjur har längst dräktighet?", "Elefant"),
  q(33, "nar-fjarran", "Vilket land har världens största areal?", "Ryssland"),
  q(34, "natur-teknik", "Vilket litet djur kan överleva uttorkning och kallas vattenbjörn?", "Tardigrad"),
  q(35, "nar-fjarran", "Vilket berg är högst om man mäter från basen på havsbottnen?", "Mauna Kea"),
  q(36, "djur-rekord", "Vilket havsdjur kan snabbt ändra färg för kamouflage?", "Bläckfisk"),
  q(38, "lander-flaggor", "Vilket land kallas landet med tusen sjöar?", "Finland"),
  q(40, "nar-fjarran", "Vilket land har flest tidszoner när utomeuropeiska områden räknas?", "Frankrike"),
  q(43, "djur-rekord", "Vilket är världens största landlevande rovdjur?", "Isbjörn"),
  q(44, "nar-fjarran", "Vilket land har mest regnskog?", "Brasilien"),
  q(46, "natur-teknik", "Vilket är världens största korallrev?", "Stora barriärrevet"),
  q(49, "djur-rekord", "Vilket djur kan återbilda stora delar av kroppen?", "Sjöstjärna"),
  q(50, "natur-teknik", "Vilket djur kan sova stående?", "Häst"),
  q(51, "natur-teknik", "Vilken metall har den kemiska beteckningen Au?", "Guld"),
  q(52, "djur-rekord", "Vilken fågel är snabbast i dykning?", "Pilgrimsfalk"),
  q(53, "djur-rekord", "Vilket är världens största däggdjur?", "Blåval"),
  q(54, "sprak-uttryck", "Vilket språk har flest modersmålstalare?", "Mandarin"),
  q(55, "djur-rekord", "Vilket är det enda däggdjuret som kan flyga aktivt?", "Fladdermus"),
  q(56, "lander-flaggor", "Vilket land kallas ofta soluppgångens land?", "Japan"),
  q(57, "kropp-halsa", "Vilken gas andas kroppen ut som avfallsprodukt?", "Koldioxid"),
  q(58, "natur-teknik", "Vilken fågel förknippas med att hålla ihop med samma partner länge?", "Svan"),
  q(59, "rymden", "Vilken är den största planeten i solsystemet?", "Jupiter"),
  q(60, "mat-dryck", "Vilket land producerar mest kaffe?", "Brasilien"),

  q(1001, "nu-da", "Vilket år landade Apollo 11 på månen?", "1969"),
  q(1002, "nu-da", "Vilket år föll Berlinmuren?", "1989"),
  q(1003, "nu-da", "Vad hette regalskeppet som sjönk i Stockholm 1628?", "Vasa"),
  q(1004, "nu-da", "Vilken sjukdom orsakade en världsomfattande pandemi från 2020?", "Covid-19"),
  q(1005, "nu-da", "Vem var Sveriges statsminister när landet gick med i EU 1995?", "Ingvar Carlsson"),
  q(1006, "nu-da", "Vilket år gick Sverige med i Nato?", "2024"),

  q(1101, "noje-kultur", "Vem skrev böckerna om Pippi Långstrump?", "Astrid Lindgren"),
  q(1102, "noje-kultur", "Hur många tangenter har ett vanligt piano?", "88"),
  q(1103, "noje-kultur", "Vilken målning av Leonardo da Vinci visar en kvinna med ett känt leende?", "Mona Lisa"),
  q(1104, "noje-kultur", "Vilken svensk grupp vann Eurovision 1974?", "ABBA"),
  q(1105, "noje-kultur", "Vem skrev dramat Hamlet?", "William Shakespeare"),
  q(1106, "noje-kultur", "Vad kallas en scenföreställning där handlingen till stor del sjungs?", "Musikal"),

  q(1201, "nar-fjarran", "Vilken flod rinner genom Egypten?", "Nilen"),
  q(1202, "nar-fjarran", "Vad heter världens högsta berg över havet?", "Mount Everest"),
  q(1203, "nar-fjarran", "Vilket hav ligger väster om Sverige?", "Nordsjön, via Skagerrak och Kattegatt"),

  q(1301, "sport-blandat", "Hur många spelare har ett fotbollslag på planen från start?", "11"),
  q(1302, "sport-blandat", "I vilken sport spelar man med klubba och puck?", "Ishockey"),
  q(1303, "sport-blandat", "Vilket land arrangerade sommar-OS 2016?", "Brasilien"),
  q(1304, "sport-blandat", "Vilken färg har ledartröjan i Tour de France?", "Gul"),
  q(1305, "sport-blandat", "I vilken sport försöker man slå en strike?", "Bowling"),
  q(1306, "sport-blandat", "Hur många poäng ger ett mål i basket om skottet tas innanför trepoängslinjen?", "2"),
  q(1307, "sport-blandat", "Vilket land vann fotbolls-VM för herrar 1994?", "Brasilien"),

  q(1401, "natur-teknik", "Vilken gas tar växter upp vid fotosyntesen?", "Koldioxid"),
  q(1402, "natur-teknik", "Vad kallas det när vatten blir till vattenånga?", "Avdunstning"),
  q(1403, "natur-teknik", "Vilken planet kallas den röda planeten?", "Mars"),

  q(1501, "mat-dryck", "Vilken frukt är basen i guacamole?", "Avokado"),
  q(1502, "mat-dryck", "Vilken dryck görs på rostade och malda bönor?", "Kaffe"),
  q(1503, "mat-dryck", "Vilken frukt torkas till russin?", "Vindruva"),
  q(1504, "mat-dryck", "Vilken ost används klassiskt på pizza Margherita?", "Mozzarella"),
  q(1505, "mat-dryck", "Vad heter den svenska klassikern med köttbullar, potatis och lingon?", "Köttbullar"),
  q(1506, "mat-dryck", "Vilket sädesslag är basen i vanlig pasta?", "Vete"),

  q(1601, "hem-prylar", "Vilken vitvara håller maten kall?", "Kylskåp"),
  q(1602, "hem-prylar", "Vad använder man för att mäta feber?", "Termometer"),
  q(1603, "hem-prylar", "Vad kallas skivan man skär grönsaker på?", "Skärbräda"),
  q(1604, "hem-prylar", "Vilken apparat suger upp damm från golvet?", "Dammsugare"),
  q(1605, "hem-prylar", "Vad sitter man ofta i framför tv:n?", "Soffa"),
  q(1606, "hem-prylar", "Vilket föremål på väggen visar vad klockan är?", "Väggklocka"),

  q(1701, "kropp-halsa", "Vilket organ pumpar blod?", "Hjärtat"),
  q(1702, "kropp-halsa", "Vad heter kroppens största organ?", "Huden"),
  q(1703, "kropp-halsa", "Hur många tänder har en vuxen normalt om visdomständerna räknas?", "32"),
  q(1704, "kropp-halsa", "Vilken vitamin bildas i huden med hjälp av solljus?", "Vitamin D"),
  q(1705, "kropp-halsa", "Ungefär hur många ben har en vuxen människa?", "206"),
  q(1706, "kropp-halsa", "Vad heter den del av kroppen som styr tankar och rörelser?", "Hjärnan"),

  q(1801, "mode-design", "Vilket svenskt företag är känt för möbler i platta paket?", "IKEA"),
  q(1802, "mode-design", "Vem grundade modehuset Chanel?", "Coco Chanel"),
  q(1803, "mode-design", "Vad heter tyget som jeans oftast sys av?", "Denim"),
  q(1804, "mode-design", "Vilket plagg knyts i halsen till skjorta?", "Slips"),
  q(1805, "mode-design", "Vad kallas en väska som bärs på ryggen?", "Ryggsäck"),
  q(1806, "mode-design", "Vilket plagg har man på fötterna i skor?", "Strumpor"),

  q(1901, "sprak-uttryck", "Vad betyder det att ha is i magen?", "Att vara lugn"),
  q(1902, "sprak-uttryck", "Vilket språk talas i Brasilien?", "Portugisiska"),
  q(1903, "sprak-uttryck", "Vad betyder hej på spanska?", "Hola"),
  q(1904, "sprak-uttryck", "Vad menas med att kasta ett öga på något?", "Att titta snabbt"),
  q(1905, "sprak-uttryck", "Hur många bokstäver har det svenska alfabetet?", "29"),
  q(1906, "sprak-uttryck", "Vad betyder tack på finska?", "Kiitos"),

  q(2001, "film-serier", "Vem regisserade filmen Titanic från 1997?", "James Cameron"),
  q(2002, "film-serier", "Vad heter lejonungen i Lejonkungen?", "Simba"),
  q(2003, "film-serier", "Vilken animerade familj bor i Springfield?", "Familjen Simpson"),
  q(2004, "film-serier", "Vem spelade Jack i Titanic?", "Leonardo DiCaprio"),
  q(2005, "film-serier", "Vad heter pojken med ärret i Harry Potter-filmerna?", "Harry Potter"),
  q(2006, "film-serier", "Vilken drottning har iskrafter i Frost?", "Elsa"),

  q(2101, "musik-hits", "Vilket band sjöng Dancing Queen?", "ABBA"),
  q(2102, "musik-hits", "Vem sjöng låten Thriller?", "Michael Jackson"),
  q(2103, "musik-hits", "Vilket instrument spelar man genom att knäppa på strängar och ofta har sex strängar?", "Gitarr"),
  q(2104, "musik-hits", "Vilken artist kallas ibland The King of Pop?", "Michael Jackson"),
  q(2105, "musik-hits", "Vilken svensk artist vann Eurovision 2012 med Euphoria?", "Loreen"),
  q(2106, "musik-hits", "Vad heter Beatles trummis?", "Ringo Starr"),

  q(2201, "spel-internet", "Vilket blockspel handlar om att bygga och gräva i en fyrkantig värld?", "Minecraft"),
  q(2202, "spel-internet", "Vad står www för?", "World Wide Web"),
  q(2203, "spel-internet", "Vilket företag grundades av Mark Zuckerberg?", "Facebook, nu Meta"),
  q(2204, "spel-internet", "I vilket spel ska man placera fallande klossar i rader?", "Tetris"),
  q(2205, "spel-internet", "Vilken symbol används ofta för att börja ett sökord på sociala medier?", "Brädgårdstecken, hashtag"),
  q(2206, "spel-internet", "Vad kallas oönskad reklam i e-post?", "Skräppost, spam"),

  q(2301, "attonio-nittio", "Vilken spelkonsol från Nintendo släpptes 1985 och hade Super Mario?", "NES, Nintendo Entertainment System"),
  q(2302, "attonio-nittio", "Vilken artist slog igenom stort på 80-talet med Like a Virgin?", "Madonna"),
  q(2303, "attonio-nittio", "Vilket år hölls fotbolls-VM i USA och finalen spelades i Los Angeles?", "1994"),
  q(2304, "attonio-nittio", "Vad hette den gula spelkaraktären som åt prickar i ett labyrintspel?", "Pac-Man"),
  q(2305, "attonio-nittio", "Vilken tv-serie med sex vänner utspelade sig i New York på 90-talet?", "Vänner"),
  q(2306, "attonio-nittio", "Vilket band från Seattle förknippas med grunge och låten Smells Like Teen Spirit?", "Nirvana"),

  q(2401, "kandis", "Vilken artist är känd som Queen B och gift med Jay-Z?", "Beyoncé"),
  q(2402, "kandis", "Vem spelade Lisbeth Salander i de svenska Millennium-filmerna?", "Noomi Rapace"),
  q(2403, "kandis", "Vem är kung i Storbritannien sedan 2022?", "Kung Charles"),
  q(2404, "kandis", "Vilken programledare ledde Melodifestivalen i många år och kallas Mr Melodifestivalen?", "Christer Björkman"),
  q(2405, "kandis", "Vilken skådespelare är känd som Iron Man i Marvel-filmerna?", "Robert Downey Jr"),
  q(2406, "kandis", "Vilken sångerska kallas ofta bara Madonna?", "Madonna"),

  q(2501, "lander-flaggor", "Vilka färger har Sveriges flagga?", "Blå och gul"),
  q(2502, "lander-flaggor", "Vilket land har en flagga med en röd cirkel på vit botten?", "Japan"),
  q(2503, "lander-flaggor", "Vilket land har formen av en stövel på kartan?", "Italien"),
  q(2504, "lander-flaggor", "Vad heter huvudstaden i Norge?", "Oslo"),
  q(2505, "lander-flaggor", "Vilket land ligger både i Europa och Asien och har Istanbul som största stad?", "Turkiet"),
  q(2506, "lander-flaggor", "Vilket land har en lönn i flaggan?", "Kanada"),

  q(2601, "traditioner", "Vilken högtid firas i Sverige med julgran och klappar den 24 december?", "Jul"),
  q(2602, "traditioner", "Vad äter många i Sverige på torsdagar som husmanskost?", "Ärtsoppa och pannkakor"),
  q(2603, "traditioner", "Vilken högtid firas med majbrasor sista april?", "Valborg"),
  q(2604, "traditioner", "Vad letar barn efter i påskägget?", "Godis"),
  q(2605, "traditioner", "Vilken dag tänder man ljus för Lucia?", "13 december"),
  q(2606, "traditioner", "Vad kallas festen dagen före ett bröllop ibland i Sverige?", "Svensexa eller möhippa"),

  q(2701, "ekonomi", "Vad kallas priset man betalar för att låna pengar?", "Ränta"),
  q(2702, "ekonomi", "Vilken valuta används i Sverige?", "Svensk krona"),
  q(2703, "ekonomi", "Vad heter Sveriges riksbank i vardagligt tal när man menar centralbanken?", "Riksbanken"),
  q(2704, "ekonomi", "Vilket företag grundades av Ingvar Kamprad?", "IKEA"),
  q(2705, "ekonomi", "Vad kallas en plats där aktier köps och säljs?", "Börs"),
  q(2706, "ekonomi", "Vilken valuta används i de flesta EU-länder?", "Euro"),

  q(2801, "politik-historia", "Vad heter Sveriges parlament?", "Riksdagen"),
  q(2802, "politik-historia", "Vem var Sveriges statsminister under stora delar av 1970- och 80-talet och mördades 1986?", "Olof Palme"),
  q(2803, "politik-historia", "Vilket år fick kvinnor rösträtt i svenska riksdagsval?", "1921"),
  q(2804, "politik-historia", "Vad kallas den som leder en regering i Sverige?", "Statsminister"),
  q(2805, "politik-historia", "Vilken mur delade en tysk stad fram till 1989?", "Berlinmuren"),
  q(2806, "politik-historia", "Hur många ledamöter har Sveriges riksdag?", "349"),

  q(2901, "sverige", "Vad heter Sveriges huvudstad?", "Stockholm"),
  q(2902, "sverige", "Vilket är Sveriges största sjö?", "Vänern"),
  q(2903, "sverige", "Vad heter landskapet längst i söder?", "Skåne"),
  q(2904, "sverige", "Vilken dag firas Sveriges nationaldag?", "6 juni"),
  q(2905, "sverige", "Vad heter kungahusets slott mitt i Stockholm?", "Stockholms slott"),
  q(2906, "sverige", "Vilket fjäll är Sveriges högsta?", "Kebnekaise"),

  q(3001, "ord", "Vad betyder ordet transparent?", "Genomskinlig"),
  q(3002, "ord", "Vad betyder ordet temporär?", "Tillfällig"),
  q(3003, "ord", "Vad betyder ordet kuriositet?", "Något ovanligt eller märkligt"),
  q(3004, "ord", "Vad betyder ordet anonym?", "Utan känt namn"),
  q(3005, "ord", "Vad betyder ordet vegetera?", "Att leva ett passivt liv, eller om växter: att växa"),
  q(3006, "ord", "Vad betyder ordet maraton i vardagligt tal, utöver loppet?", "Något som tar mycket lång tid"),

  q(3101, "vem-ar-jag", "Jag målade Mona Lisa. Vem är jag?", "Leonardo da Vinci"),
  q(3102, "vem-ar-jag", "Jag var Sveriges kung och kallas ibland hjältekungen. Jag dog 1632. Vem är jag?", "Gustav II Adolf"),
  q(3103, "vem-ar-jag", "Jag upptäckte penicillin. Vem är jag?", "Alexander Fleming"),
  q(3104, "vem-ar-jag", "Jag skrev Pippi Långstrump. Vem är jag?", "Astrid Lindgren"),
  q(3105, "vem-ar-jag", "Jag var den första kvinnan i rymden. Vem är jag?", "Valentina Teresjkova"),
  q(3106, "vem-ar-jag", "Jag är en grekisk gud och kastar åskviggar. Vem är jag?", "Zeus"),

  q(3201, "siffror", "Hur många minuter har en timme?", "60"),
  q(3202, "siffror", "Hur många grader är en rät vinkel?", "90"),
  q(3203, "siffror", "Hur många dagar har ett skottår?", "366"),
  q(3204, "siffror", "Hur många nollor har en miljon?", "6"),
  q(3205, "siffror", "Hur många spelare finns på plan samtidigt i ett volleybollag?", "6"),
  q(3206, "siffror", "Vilket är det högsta talet på en vanlig tärning?", "6"),

  q(3301, "udda", "Vilken svensk myndighet prövar om ett förnamn får användas?", "Skatteverket"),
  q(3302, "udda", "Vilket djur kan inte hoppa?", "Elefant"),
  q(3303, "udda", "Hur många hjärtan har en bläckfisk?", "Tre"),
  q(3304, "udda", "Vilken frukt flyter i vatten, till skillnad från många andra frukter?", "Äpple"),
  q(3305, "udda", "Vad kallas rädsla för långa ord, på skämt?", "Hippopotomonstrosesquipedaliofobi"),
  q(3306, "udda", "Vilket land har länge haft förbud mot tv-reklam riktad till barn?", "Sverige"),

  q(3401, "rymden", "Vad heter jordens måne i vardagligt tal?", "Månen"),
  q(3402, "rymden", "Vilken planet ligger närmast solen?", "Merkurius"),
  q(3403, "rymden", "Vad kallas en stjärna som exploderar?", "Supernova"),
  q(3404, "rymden", "Vilken galax lever vi i?", "Vintergatan"),
  q(3405, "rymden", "Vad heter den första människan i rymden?", "Jurij Gagarin"),
  q(3406, "rymden", "Vilken planet har tydliga ringar?", "Saturnus"),

  q(3501, "djur-rekord", "Vilket är världens högsta landdjur?", "Giraff"),
  q(3502, "djur-rekord", "Hur många ben har en spindel?", "8"),
  q(3503, "djur-rekord", "Vilket svenskt rovdjur sover i ide på vintern?", "Björn"),
  q(3504, "djur-rekord", "Vilken fågel kan inte flyga och lever i Antarktis?", "Pingvin"),
  q(3505, "djur-rekord", "Vad kallas en grupp lejon?", "Flock"),
  q(3506, "djur-rekord", "Vilket djur är störst på land?", "Afrikansk elefant"),

  q(3601, "mysterier", "Vad kallas ett olöst fall där någon försvinner spårlöst?", "Försvinnande"),
  q(3602, "mysterier", "Vilket skepp sjönk 1912 efter att ha krockat med ett isberg?", "Titanic"),
  q(3603, "mysterier", "Vad heter den påhittade detektiven på Baker Street?", "Sherlock Holmes"),
  q(3604, "mysterier", "Vilken svensk stad förknippas med ett berömt bankrån 1973 som gav namn åt ett psykologiskt begrepp?", "Stockholm"),
  q(3605, "mysterier", "Vad kallas en gåta där svaret är ett ord man ska lista ut från ledtrådar?", "Gåta"),
  q(3606, "mysterier", "Vilket hav förknippas med försvunna fartyg i Bermudatriangeln?", "Atlanten"),

  q(3701, "psykologi", "Vad kallas rädsla för trånga utrymmen?", "Klaustrofobi"),
  q(3702, "psykologi", "Vilken del av hjärnan förknippas mest med minne och känslor?", "Limbiska systemet, bland annat hippocampus"),
  q(3703, "psykologi", "Vad betyder déjà vu?", "Känslan av att ha upplevt något förut"),
  q(3704, "psykologi", "Hur många grundsmaker brukar man räkna med, inklusive umami?", "5"),
  q(3705, "psykologi", "Vad kallas det när man sover och drömmer livligt i en viss sömnfas?", "REM-sömn"),
  q(3706, "psykologi", "Vilket sinne sitter främst i näsan?", "Lukt"),

  q(3801, "teknik-framtid", "Vad står AI för?", "Artificiell intelligens"),
  q(3802, "teknik-framtid", "Vilket företag gjorde telefonen iPhone känd?", "Apple"),
  q(3803, "teknik-framtid", "Vad kallas bilar som kan köra utan förare?", "Självkörande bilar"),
  q(3804, "teknik-framtid", "Vilken uppfinning gjorde det möjligt att prata med någon långt bort utan sladd?", "Mobiltelefon, eller radio"),
  q(3805, "teknik-framtid", "Vad lagrar solceller inte själva, men kan omvandla till el?", "Solljus"),
  q(3806, "teknik-framtid", "Vad heter den trådlösa tekniken som kopplar hörlurar till mobilen på kort avstånd?", "Bluetooth"),
];

export function questionsForCategory(categoryId: string) {
  return MIG_QUESTIONS.filter((question) => question.categoryId === categoryId);
}

export function categoryById(id: string) {
  return MIG_CATEGORIES.find((category) => category.id === id);
}
