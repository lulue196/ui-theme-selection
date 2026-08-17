import { useSettings } from "../context/SettingsContext";

function SettingsPanel() {
  const {
    theme,
    language,
    setTheme,
    setLanguage,
    resetSettings,
  } = useSettings();

  return (
    <div>
      <h2>Settings</h2>

      <h3>Theme</h3>

      <button
        onClick={() => setTheme("light")}
        disabled={theme === "light"}
      >
        Light
      </button>

      <button
        onClick={() => setTheme("dark")}
        disabled={theme === "dark"}
      >
        Dark
      </button>

      <h3>Language</h3>

      <button
        onClick={() => setLanguage("en")}
        disabled={language === "en"}
      >
        English
      </button>

      <button
        onClick={() => setLanguage("th")}
        disabled={language === "th"}
      >
        Thai
      </button>

      <br />
      <br />

      <button onClick={resetSettings}>
        Reset
      </button>
    </div>
  );
}

export default SettingsPanel;