import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(
    () => localStorage.getItem("agri-language") || "ta"
  );

  useEffect(() => {
    localStorage.setItem("agri-language", language);
    document.documentElement.lang = language;
  }, [language]);

  const changeLanguage = (value) => setLanguage(value);

  return (
    <LanguageContext.Provider value={{ language, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}