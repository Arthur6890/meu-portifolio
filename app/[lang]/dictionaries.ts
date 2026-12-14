import { en } from "./dictionaries/en";
import { pt } from "./dictionaries/pt";

const dictionaries = { en, pt };

export type Locale = keyof typeof dictionaries;
export const locales = Object.keys(dictionaries) as Locale[];
export const hasLocale = (locale: string): locale is Locale => locale in dictionaries;
export const getDictionary = (locale: Locale) => dictionaries[locale];
