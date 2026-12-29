export interface MigCategory {
  id: string;
  name: string;
  group: string;
  spokenName: string;
}

export type { Difficulty, MigQuestion } from "./migQuestions";
import { MIG_QUESTIONS, type Difficulty } from "./migQuestions";

export { MIG_QUESTIONS };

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

export function questionsForCategory(categoryId: string, difficulty?: Difficulty) {
  return MIG_QUESTIONS.filter((question) => {
    if (question.categoryId !== categoryId) return false;
    if (difficulty && question.difficulty !== difficulty) return false;
    return true;
  });
}

export function categoryById(id: string) {
  return MIG_CATEGORIES.find((category) => category.id === id);
}
