
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import pt from "../locales/pt.json";
import es from "../locales/es.json";
import en from "../locales/en.json";

const LanguageContext = createContext();

const translations = {
  pt,
  es,
  en,
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem("language");

    return ["pt", "es", "en"].includes(savedLanguage)
      ? savedLanguage
      : "pt";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.lang = language;
  }, [language]);

  const t = (key) => {
    return translations[language]?.[key] ?? translations.pt[key] ?? key;
  };

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  return useContext(LanguageContext);
};
