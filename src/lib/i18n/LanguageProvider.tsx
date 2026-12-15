"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Language, TranslationDict, LanguageContextValue } from "./i18n-types";
import en from "./en.json";
import si from "./si.json";

// Load the user's saved language preference from localStorage
const savedLanguage = localStorage.getItem("biozone-language") as Language | null;

const defaultLanguage: Language = savedLanguage === "si" ? "si" : "en";

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(defaultLanguage);

  useEffect(() => {
    // Sync with localStorage on change
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "biozone-language") {
        setLanguageState(e.newValue as Language);
      }
    };
    window.addEventListener("storage", handleStorageChange);
    // Initialize from localStorage if not already set
    if (!savedLanguage) {
      localStorage.setItem("biozone-language", language);
    }
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [language, setLanguageState]);

  const t = (key: string, defaults?: string): string => {
    const translations: TranslationDict = language === "si" ? si : en;
    return translations[key] || defaults || key;
  };

  const changeLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("biozone-language", lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextValue => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};