import { createContext, useContext, useEffect, useState } from "react";

const SettingsContext = createContext();

export function SettingsProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("en");

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("app-settings");

    if (saved) {
      const settings = JSON.parse(saved);
      setTheme(settings.theme);
      setLanguage(settings.language);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(
      "app-settings",
      JSON.stringify({
        theme,
        language,
      })
    );
  }, [theme, language]);

  function resetSettings() {
    setTheme("light");
    setLanguage("en");
  }

  return (
    <SettingsContext.Provider
      value={{
        theme,
        language,
        setTheme,
        setLanguage,
        resetSettings,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}