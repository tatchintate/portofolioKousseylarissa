import { createContext, useContext } from "react";

export const PreferencesContext = createContext(null);

/** Langue, thème et textes (`t`) dans la langue choisie. */
export const usePreferences = () => useContext(PreferencesContext);
