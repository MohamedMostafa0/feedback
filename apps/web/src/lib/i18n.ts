import ar from "../dictionaries/ar.json";
import en from "../dictionaries/en.json";
import type { Locale } from "./locales";

const dictionaries = { ar, en };

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
