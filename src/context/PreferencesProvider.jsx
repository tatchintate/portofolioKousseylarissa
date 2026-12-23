import { useEffect, useMemo, useState } from "react";
import { texts } from "../data/index.js";
import { PreferencesContext } from "./preferences.js";

function read(key, allowed) {
  try {
    const value = localStorage.getItem(key);
    return allowed.includes(value) ? value : allowed[0];
  } catch {
    return allowed[0];
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Stockage bloqué par le navigateur : le choix vaut pour cette visite.
  }
}

export default function PreferencesProvider({ children }) {
  const [lang, setLang] = useState(() => read("lang", ["fr", "en"]));
  const [mode, setMode] = useState(() => read("mode", ["dark", "light"]));

  useEffect(() => {
    document.documentElement.lang = lang;
    save("lang", lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
    save("mode", mode);
  }, [mode]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      mode,
      toggleMode: () => setMode((m) => (m === "dark" ? "light" : "dark")),
      t: texts[lang],
    }),
    [lang, mode],
  );

  return <PreferencesContext value={value}>{children}</PreferencesContext>;
}
