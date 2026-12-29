export type SecretKind = "Kändis" | "Djur" | "Sak" | "Stad";

export interface SecretCard {
  id: number;
  kind: SecretKind;
  name: string;
  hint: string;
}

export interface EstimateCard {
  id: number;
  question: string;
  answer: number;
  unit: string;
  note: string;
}

export interface TruthCard {
  id: number;
  topic: string;
  statements: [string, string, string];
  lieIndex: 0 | 1 | 2;
}

export interface OddCard {
  id: number;
  group: string;
  items: [string, string, string, string];
  oddIndex: 0 | 1 | 2 | 3;
  reason: string;
}

export const SECRET_CARDS: SecretCard[] = [
  { id: 1, kind: "Kändis", name: "Zlatan Ibrahimović", hint: "Svensk fotbollsspelare, känd för mål och stora ord." },
  { id: 2, kind: "Kändis", name: "Astrid Lindgren", hint: "Författare. Skrev bland annat Pippi Långstrump." },
  { id: 3, kind: "Kändis", name: "ABBA", hint: "Svensk popgrupp med fyra medlemmar." },
  { id: 4, kind: "Kändis", name: "Greta Thunberg", hint: "Svensk klimataktivist." },
  { id: 5, kind: "Kändis", name: "Alfred Nobel", hint: "Svensk uppfinnare. Instiftade Nobelpriset." },
  { id: 6, kind: "Djur", name: "Älg", hint: "Stort skogsdjur med horn. Kallas ofta skogens konung." },
  { id: 7, kind: "Djur", name: "Pingvin", hint: "Fågel som inte kan flyga och lever där det är kallt." },
  { id: 8, kind: "Djur", name: "Blåval", hint: "Världens största djur. Lever i havet." },
  { id: 9, kind: "Djur", name: "Igelkott", hint: "Litet djur med taggar som rullar ihop sig." },
  { id: 10, kind: "Djur", name: "Kameleont", hint: "Ödla som kan byta färg." },
  { id: 11, kind: "Sak", name: "Paraply", hint: "Tas fram när det regnar." },
  { id: 12, kind: "Sak", name: "Kompass", hint: "Visar väderstrecken." },
  { id: 13, kind: "Sak", name: "Termos", hint: "Håller drycken varm eller kall." },
  { id: 14, kind: "Sak", name: "Säkerhetsbälte", hint: "Ska sitta på i bilen." },
  { id: 15, kind: "Sak", name: "Reflex", hint: "Syns i billyktor när det är mörkt." },
  { id: 16, kind: "Stad", name: "Kiruna", hint: "Nordlig stad i Sverige, känd för gruvan." },
  { id: 17, kind: "Stad", name: "Visby", hint: "Stad på Gotland med ringmur." },
  { id: 18, kind: "Stad", name: "Paris", hint: "Frankrikes huvudstad. Här står Eiffeltornet." },
  { id: 19, kind: "Stad", name: "Tokyo", hint: "Japans huvudstad." },
  { id: 20, kind: "Sak", name: "Ishockeypuck", hint: "Svart och platt. Används på isen." },
];

export const ESTIMATE_CARDS: EstimateCard[] = [
  {
    id: 1,
    question: "Hur många liter rymmer ett vanligt badkar?",
    answer: 150,
    unit: "liter",
    note: "Riktvärde för ett vanligt badkar.",
  },
  {
    id: 2,
    question: "Hur högt är Eiffeltornet med antenn?",
    answer: 330,
    unit: "meter",
    note: "Totalhöjd inklusive antenn.",
  },
  {
    id: 3,
    question: "Hur många invånare hade Göteborgs kommun den 31 december 2025?",
    answer: 613278,
    unit: "invånare",
    note: "SCB, folkmängd 31 december 2025.",
  },
  {
    id: 4,
    question: "Hur högt är Kebnekaises nordtopp?",
    answer: 2097,
    unit: "meter",
    note: "Avrundat från 2 096,8 meter över havet.",
  },
  {
    id: 5,
    question: "Hur många tangenter har ett vanligt piano?",
    answer: 88,
    unit: "tangenter",
    note: "52 vita och 36 svarta.",
  },
  {
    id: 6,
    question: "Hur långt är ett maratonlopp?",
    answer: 42195,
    unit: "meter",
    note: "Officiell maratonsträcka.",
  },
  {
    id: 7,
    question: "Hur många ben har en vuxen människa?",
    answer: 206,
    unit: "ben",
    note: "Antal ben i en vuxen kropp.",
  },
  {
    id: 8,
    question: "Hur många minuter har ett dygn?",
    answer: 1440,
    unit: "minuter",
    note: "24 timmar gånger 60 minuter.",
  },
  {
    id: 9,
    question: "Hur många kilometer är Sverige från norr till söder?",
    answer: 1572,
    unit: "kilometer",
    note: "Vanligt angivet avstånd från Treriksröset till Smygehuk.",
  },
  {
    id: 10,
    question: "Hur stor yta har Vänern?",
    answer: 5648,
    unit: "kvadratkilometer",
    note: "Sveriges största sjö.",
  },
  {
    id: 11,
    question: "Hur många invånare hade Stockholms kommun den 31 december 2025?",
    answer: 999239,
    unit: "invånare",
    note: "SCB, folkmängd 31 december 2025.",
  },
  {
    id: 12,
    question: "Hur många lag spelar i fotbolls-VM 2026?",
    answer: 48,
    unit: "lag",
    note: "VM 2026 spelas med 48 lag.",
  },
  {
    id: 13,
    question: "Hur många planeter finns i solsystemet?",
    answer: 8,
    unit: "planeter",
    note: "Pluto räknas som dvärgplanet.",
  },
  {
    id: 14,
    question: "Hur många tänder har en vuxen människa om visdomständerna är kvar?",
    answer: 32,
    unit: "tänder",
    note: "inklusive de fyra visdomständerna.",
  },
  {
    id: 15,
    question: "Hur högt är Turning Torso i Malmö?",
    answer: 190,
    unit: "meter",
    note: "Byggnadens höjd.",
  },
  {
    id: 16,
    question: "Hur lång är Öresundsbron?",
    answer: 7845,
    unit: "meter",
    note: "Brons längd över sundet.",
  },
  {
    id: 17,
    question: "Hur många grader är en rät vinkel?",
    answer: 90,
    unit: "grader",
    note: "En rät vinkel.",
  },
  {
    id: 18,
    question: "Hur många sidor har en klassisk fotboll?",
    answer: 32,
    unit: "sidor",
    note: "12 femhörningar och 20 sexhörningar.",
  },
  {
    id: 19,
    question: "Hur många län har Sverige?",
    answer: 21,
    unit: "län",
    note: "Sveriges 21 län.",
  },
  {
    id: 20,
    question: "Hur många ledamöter sitter i Sveriges riksdag?",
    answer: 349,
    unit: "ledamöter",
    note: "Riksdagens mandat.",
  },
];

export const TRUTH_CARDS: TruthCard[] = [
  {
    id: 1,
    topic: "Sverige",
    statements: [
      "Stockholm är Sveriges huvudstad.",
      "Sverige har 21 län.",
      "Sverige gränsar till Danmark på land.",
    ],
    lieIndex: 2,
  },
  {
    id: 2,
    topic: "Ishockey",
    statements: [
      "En ishockeymatch har tre perioder.",
      "Pucken är svart.",
      "Laget har elva utespelare på isen samtidigt.",
    ],
    lieIndex: 2,
  },
  {
    id: 3,
    topic: "Månen",
    statements: [
      "Månen är jordens enda naturliga satellit.",
      "Från jorden ser vi alltid samma sida av månen.",
      "Månen lyser med eget ljus.",
    ],
    lieIndex: 2,
  },
  {
    id: 4,
    topic: "Trafik",
    statements: [
      "Säkerhetsbälte ska användas i bilen.",
      "Rött ljus betyder stopp.",
      "Högerregeln gäller aldrig i Sverige.",
    ],
    lieIndex: 2,
  },
  {
    id: 5,
    topic: "Vatten",
    statements: [
      "Vatten fryser vid noll grader.",
      "Vatten kokar vid hundra grader vid havsnivå.",
      "Is är tyngre än flytande vatten.",
    ],
    lieIndex: 2,
  },
  {
    id: 6,
    topic: "Kroppen",
    statements: [
      "En vuxen människa har 206 ben.",
      "Hjärtat pumpar blod.",
      "Människan har tre lungor.",
    ],
    lieIndex: 2,
  },
  {
    id: 7,
    topic: "Fotboll",
    statements: [
      "Ett fotbollslag har elva spelare på planen.",
      "Fotbolls-VM spelas vart fjärde år.",
      "En fotbollsmatch har fyra halvlekar.",
    ],
    lieIndex: 2,
  },
  {
    id: 8,
    topic: "Djur i Sverige",
    statements: [
      "Älgen finns vild i Sverige.",
      "Rödhaken är en fågel.",
      "Isbjörnen lever vilt i svenska skogar.",
    ],
    lieIndex: 2,
  },
  {
    id: 9,
    topic: "Rymden",
    statements: [
      "Jorden kretsar runt solen.",
      "Solen är en stjärna.",
      "Mars ligger närmare solen än Venus.",
    ],
    lieIndex: 2,
  },
  {
    id: 10,
    topic: "Mat",
    statements: [
      "Bananen är en frukt.",
      "Koksalt heter natriumklorid.",
      "Socker utvinns ur kött.",
    ],
    lieIndex: 2,
  },
  {
    id: 11,
    topic: "Musik",
    statements: [
      "Ett piano har 88 tangenter.",
      "En vanlig gitarr har sex strängar.",
      "En vanlig gitarr har tolv strängar.",
    ],
    lieIndex: 2,
  },
  {
    id: 12,
    topic: "Världen",
    statements: [
      "Nilen rinner i Afrika.",
      "Sahara är en öken.",
      "Amazonfloden ligger i Europa.",
    ],
    lieIndex: 2,
  },
  {
    id: 13,
    topic: "Historia",
    statements: [
      "Titanic sjönk år 1912.",
      "Andra världskriget slutade år 1945.",
      "Berlinmuren föll år 1999.",
    ],
    lieIndex: 2,
  },
  {
    id: 14,
    topic: "Andning",
    statements: [
      "Blodet är rött.",
      "Människan andas med lungorna.",
      "Hjärnan sitter i magen.",
    ],
    lieIndex: 2,
  },
  {
    id: 15,
    topic: "Väder",
    statements: [
      "Snö är fruset vatten.",
      "Åska kommer ofta tillsammans med blixt.",
      "En regnbåge har bara två färger.",
    ],
    lieIndex: 2,
  },
  {
    id: 16,
    topic: "Djur",
    statements: [
      "En spindel har åtta ben.",
      "En insekt har sex ben.",
      "En ko lägger ägg.",
    ],
    lieIndex: 2,
  },
  {
    id: 17,
    topic: "Svenska städer",
    statements: [
      "Göteborg ligger vid västkusten.",
      "Malmö ligger i Skåne.",
      "Kiruna ligger i Skåne.",
    ],
    lieIndex: 2,
  },
  {
    id: 18,
    topic: "Tid",
    statements: [
      "En vecka har sju dagar.",
      "Ett skottår har 366 dagar.",
      "Februari har alltid 30 dagar.",
    ],
    lieIndex: 2,
  },
  {
    id: 19,
    topic: "Saker",
    statements: [
      "En mobil kan användas för att surfa.",
      "En kompass visar norr.",
      "En termos fryser alltid drycken till is.",
    ],
    lieIndex: 2,
  },
  {
    id: 20,
    topic: "Sport",
    statements: [
      "I tennis spelar man med racket.",
      "Ett maraton är längre än 40 kilometer.",
      "I golf vinner den som tar flest slag.",
    ],
    lieIndex: 2,
  },
];

export const ODD_CARDS: OddCard[] = [
  {
    id: 1,
    group: "Städer",
    items: ["Stockholm", "Göteborg", "Malmö", "Oslo"],
    oddIndex: 3,
    reason: "Oslo är huvudstad i Norge. De andra ligger i Sverige.",
  },
  {
    id: 2,
    group: "Ämnen",
    items: ["Syre", "Järn", "Guld", "Vatten"],
    oddIndex: 3,
    reason: "Vatten är en kemisk förening. De andra är grundämnen.",
  },
  {
    id: 3,
    group: "Lag",
    items: ["Frölunda", "Färjestad", "Skellefteå", "Malmö FF"],
    oddIndex: 3,
    reason: "Malmö FF är ett fotbollslag. De andra är ishockeylag.",
  },
  {
    id: 4,
    group: "Saker",
    items: ["Hund", "Katt", "Häst", "Stol"],
    oddIndex: 3,
    reason: "Stolen är ett föremål. De andra är djur.",
  },
  {
    id: 5,
    group: "Mat",
    items: ["Äpple", "Banan", "Päron", "Morot"],
    oddIndex: 3,
    reason: "Moroten är en grönsak. De andra är frukter.",
  },
  {
    id: 6,
    group: "Former",
    items: ["Röd", "Blå", "Grön", "Triangel"],
    oddIndex: 3,
    reason: "Triangeln är en form. De andra är färger.",
  },
  {
    id: 7,
    group: "Platser",
    items: ["Sverige", "Norge", "Finland", "Paris"],
    oddIndex: 3,
    reason: "Paris är en stad. De andra är länder.",
  },
  {
    id: 8,
    group: "Fordon",
    items: ["Bil", "Buss", "Cykel", "Äpple"],
    oddIndex: 3,
    reason: "Äpplet är en frukt. De andra är fordon.",
  },
  {
    id: 9,
    group: "Instrument",
    items: ["Gitarr", "Piano", "Trumma", "Mikrofon"],
    oddIndex: 3,
    reason: "Mikrofonen tar upp ljud. De andra är musikinstrument.",
  },
  {
    id: 10,
    group: "Rymden",
    items: ["Mars", "Venus", "Jupiter", "Månen"],
    oddIndex: 3,
    reason: "Månen är en måne. De andra är planeter.",
  },
  {
    id: 11,
    group: "Tid",
    items: ["Måndag", "Tisdag", "Fredag", "Januari"],
    oddIndex: 3,
    reason: "Januari är en månad. De andra är veckodagar.",
  },
  {
    id: 12,
    group: "Vatten",
    items: ["Östersjön", "Nordsjön", "Medelhavet", "Vänern"],
    oddIndex: 3,
    reason: "Vänern är en sjö. De andra är hav.",
  },
  {
    id: 13,
    group: "Städer",
    items: ["Oslo", "Helsingfors", "Köpenhamn", "Göteborg"],
    oddIndex: 3,
    reason: "Göteborg är inte huvudstad. De andra är huvudstäder.",
  },
  {
    id: 14,
    group: "Årstider",
    items: ["Vår", "Sommar", "Höst", "Måndag"],
    oddIndex: 3,
    reason: "Måndag är en veckodag. De andra är årstider.",
  },
  {
    id: 15,
    group: "Tal",
    items: ["2", "4", "8", "9"],
    oddIndex: 3,
    reason: "9 är udda. De andra är jämna tal.",
  },
  {
    id: 16,
    group: "Sverige",
    items: ["Skåne", "Dalarna", "Lappland", "Stockholm"],
    oddIndex: 3,
    reason: "Stockholm är en stad och ett län. De andra är landskap.",
  },
  {
    id: 17,
    group: "Dryck",
    items: ["Mjölk", "Vatten", "Juice", "Bröd"],
    oddIndex: 3,
    reason: "Bröd äts. De andra dricks.",
  },
  {
    id: 18,
    group: "Sport",
    items: ["Skidor", "Skridskor", "Ishockey", "Fotboll"],
    oddIndex: 3,
    reason: "Fotboll spelas oftast på gräs. De andra hör till vinter och is.",
  },
  {
    id: 19,
    group: "Djur",
    items: ["Örn", "Kråka", "Svala", "Lax"],
    oddIndex: 3,
    reason: "Laxen är en fisk. De andra är fåglar.",
  },
  {
    id: 20,
    group: "Flaggor",
    items: ["Sverige", "Norge", "Danmark", "Japan"],
    oddIndex: 3,
    reason: "Japans flagga har en röd cirkel. De andra är korsflaggor.",
  },
];
