export type Language = "en" | "si";

export interface TranslationDict {
  [key: string]: string;
}

export interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, defaults?: string) => string;
}